import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  USER_KEY,
  beginSignIn,
  completeSignIn,
  getAccessToken,
  getSession,
  renewSession,
  safeReturnTo,
  signOut,
} from './auth';
import { AUTH_CLIENT_ID, redirectUri } from './authConfig';
import { storeTestUser } from './testUser';

const base64Url = (bytes: Uint8Array | string) =>
  btoa(typeof bytes === 'string' ? bytes : String.fromCodePoint(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');

const sha256 = async (value: string) =>
  base64Url(
    new Uint8Array(
      await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)),
    ),
  );

// An unsigned ID token: the client reads its claims, the API checks tokens.
const idToken = (claims: Record<string, unknown>) =>
  `${base64Url('{"alg":"none"}')}.${base64Url(
    JSON.stringify({
      iss: 'https://oauth.returnofreckoning.com',
      aud: AUTH_CLIENT_ID,
      sub: 'user-1',
      iat: 0,
      exp: 0,
      ...claims,
    }),
  )}.`;

const stubTokenEndpoint = (body: unknown, status = 200) => {
  const fetchMock = vi.fn<typeof fetch>(async () =>
    Response.json(body, { status }),
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};

const tokenRequest = (fetchMock: ReturnType<typeof stubTokenEndpoint>) => {
  const [endpoint, init] = fetchMock.mock.calls[0];
  return { endpoint, body: new URLSearchParams(init?.body as string) };
};

// Starts a sign-in and returns the address of the sign-in page.
const startSignIn = async (returnTo = '/kills?page=2'): Promise<URL> => {
  let url = '';
  await beginSignIn(returnTo, (target) => {
    url = target;
  });
  return new URL(url);
};

// The address the sign-in page sends the user back to.
const callback = (params: Record<string, string>) =>
  `${redirectUri()}?${new URLSearchParams(params).toString()}`;

const signedInTokens = (signIn: URL, accessToken = 'token-1') => ({
  access_token: accessToken,
  refresh_token: 'refresh-1',
  token_type: 'Bearer',
  expires_in: 600,
  scope: 'openid offline_access game_accounts:read character_data:read',
  id_token: idToken({ nonce: signIn.searchParams.get('nonce') ?? undefined }),
});

describe('signing in', () => {
  beforeEach(() => {
    localStorage.clear();
    signOut();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('sends the user to the sign-in page with PKCE, asking for a refresh token', async () => {
    const url = await startSignIn();

    expect(url.origin + url.pathname).toBe(
      'https://oauth.returnofreckoning.com/oauth/authorize',
    );
    expect(url.searchParams.get('client_id')).toBe(AUTH_CLIENT_ID);
    expect(url.searchParams.get('response_type')).toBe('code');
    expect(url.searchParams.get('scope')).toBe(
      'openid offline_access game_accounts:read character_data:read',
    );
    expect(url.searchParams.get('code_challenge_method')).toBe('S256');
    expect(url.searchParams.get('redirect_uri')).toBe(redirectUri());
    expect(url.searchParams.get('state')).not.toBeNull();
  });

  it('builds the callback address from the site origin', () => {
    expect(redirectUri('https://killboard.returnofreckoning.com', '/')).toBe(
      'https://killboard.returnofreckoning.com/auth/callback',
    );
    expect(redirectUri('http://localhost:3000', '/')).toBe(
      'http://localhost:3000/auth/callback',
    );
  });

  it('builds the callback under the canonical Killboard mount', () => {
    expect(redirectUri('https://theemissary.dev', '/killboard')).toBe(
      'https://theemissary.dev/killboard/auth/callback',
    );
  });

  it('trades the code for tokens and returns where the user came from', async () => {
    vi.useFakeTimers({ now: 1_000_000, toFake: ['Date'] });
    const url = await startSignIn('/kills?page=2');
    const fetchMock = stubTokenEndpoint(signedInTokens(url));

    const returnTo = await completeSignIn(
      callback({ code: 'code-1', state: url.searchParams.get('state')! }),
    );

    expect(returnTo).toBe('/kills?page=2');
    expect(getSession()).toEqual({
      accessToken: 'token-1',
      expiresAt: 1_600_000,
    });

    const { endpoint, body } = tokenRequest(fetchMock);
    expect(endpoint).toBe('https://oauth.returnofreckoning.com/oauth/token');
    expect(body.get('grant_type')).toBe('authorization_code');
    expect(body.get('code')).toBe('code-1');
    expect(body.get('client_id')).toBe(AUTH_CLIENT_ID);
    expect(await sha256(body.get('code_verifier')!)).toBe(
      url.searchParams.get('code_challenge'),
    );
  });

  it('trades a code only once', async () => {
    const url = await startSignIn();
    const fetchMock = stubTokenEndpoint(signedInTokens(url));
    const answer = callback({
      code: 'code-2',
      state: url.searchParams.get('state')!,
    });

    await Promise.all([completeSignIn(answer), completeSignIn(answer)]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('refuses an answer to another sign-in', async () => {
    await startSignIn();
    const fetchMock = stubTokenEndpoint({ access_token: 'token-1' });

    await expect(
      completeSignIn(callback({ code: 'code-3', state: 'forged' })),
    ).rejects.toMatchObject({ reason: 'expired' });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(getAccessToken()).toBeNull();
  });

  it('reports a cancelled sign-in', async () => {
    const url = await startSignIn();

    await expect(
      completeSignIn(
        callback({
          error: 'access_denied',
          state: url.searchParams.get('state')!,
        }),
      ),
    ).rejects.toMatchObject({ name: 'SignInError', reason: 'denied' });
  });

  it('reports a refused token request', async () => {
    const url = await startSignIn();
    stubTokenEndpoint({ error: 'invalid_grant' }, 400);

    await expect(
      completeSignIn(
        callback({ code: 'code-4', state: url.searchParams.get('state')! }),
      ),
    ).rejects.toMatchObject({ reason: 'failed' });
    expect(getAccessToken()).toBeNull();
  });

  it('forgets an expired token and a signed-out one', () => {
    vi.useFakeTimers({ now: 0, toFake: ['Date'] });
    storeTestUser({ accessToken: 'token-5', expiresIn: 600 });

    expect(getSession(500_000)?.accessToken).toBe('token-5');
    expect(getSession(600_000)).toBeNull();

    signOut();
    expect(getSession(0)).toBeNull();
    expect(localStorage.getItem(USER_KEY)).toBeNull();
  });

  it('only returns to paths on this site', () => {
    expect(safeReturnTo('/character/1')).toBe('/character/1');
    expect(safeReturnTo('//evil.example')).toBe('/');
    expect(safeReturnTo('https://evil.example')).toBe('/');
    expect(safeReturnTo(null)).toBe('/');
  });
});

describe('renewing the session', () => {
  beforeEach(() => {
    localStorage.clear();
    signOut();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const renewed = {
    access_token: 'token-2',
    refresh_token: 'refresh-2',
    token_type: 'Bearer',
    expires_in: 3600,
  };

  it('trades the refresh token shortly before the access token runs out', async () => {
    storeTestUser({
      accessToken: 'token-1',
      refreshToken: 'refresh-1',
      expiresIn: 45,
    });
    const fetchMock = stubTokenEndpoint(renewed);

    await renewSession();

    const { body } = tokenRequest(fetchMock);
    expect(body.get('grant_type')).toBe('refresh_token');
    expect(body.get('refresh_token')).toBe('refresh-1');
    expect(getAccessToken()).toBe('token-2');
  });

  it('renews a token that ran out while the site was closed', async () => {
    storeTestUser({
      accessToken: 'token-1',
      refreshToken: 'refresh-1',
      expiresIn: -3600,
    });
    expect(getAccessToken()).toBeNull();
    stubTokenEndpoint(renewed);

    await renewSession();

    expect(getAccessToken()).toBe('token-2');
  });

  it('leaves a token with time left alone', async () => {
    storeTestUser({
      accessToken: 'token-1',
      refreshToken: 'refresh-1',
      expiresIn: 600,
    });
    const fetchMock = stubTokenEndpoint(renewed);

    await renewSession();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(getAccessToken()).toBe('token-1');
  });

  it('spends a refresh token once, however many ask', async () => {
    storeTestUser({
      accessToken: 'token-1',
      refreshToken: 'refresh-1',
      expiresIn: 10,
    });
    const fetchMock = stubTokenEndpoint(renewed);

    await Promise.all([renewSession(), renewSession()]);
    // Another tab's turn, after this one renewed.
    await renewSession();

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('signs out when the refresh token is refused', async () => {
    storeTestUser({
      accessToken: 'token-1',
      refreshToken: 'refresh-1',
      expiresIn: 45,
    });
    stubTokenEndpoint({ error: 'invalid_grant' }, 400);

    await renewSession();

    expect(getAccessToken()).toBeNull();
    expect(localStorage.getItem(USER_KEY)).toBeNull();
  });

  it('keeps the session when the sign-in server cannot be reached', async () => {
    storeTestUser({
      accessToken: 'token-1',
      refreshToken: 'refresh-1',
      expiresIn: 45,
    });
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('Failed to fetch');
      }),
    );

    await renewSession();

    expect(getAccessToken()).toBe('token-1');
  });
});
