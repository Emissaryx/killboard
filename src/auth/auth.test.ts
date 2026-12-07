import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  SignInError,
  beginSignIn,
  buildAuthorizeUrl,
  codeChallenge,
  completeSignIn,
  getAccessToken,
  getSession,
  safeReturnTo,
  signOut,
} from './auth';
import { AUTH_CLIENT_ID, redirectUri } from './authConfig';

const tokenResponse = (body: unknown, status = 200) =>
  vi.fn<typeof fetch>(async () => Response.json(body, { status }));

// Starts a sign-in and returns the state it sent, as the sign-in page would
// echo it back.
const startSignIn = async (returnTo = '/kills?page=2'): Promise<URL> => {
  let url = '';
  await beginSignIn(returnTo, (target) => {
    url = target;
  });
  return new URL(url);
};

const callback = (params: Record<string, string>) =>
  new URLSearchParams(params);

describe('signing in', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    signOut();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('derives the S256 code challenge: SHA-256, base64url, no padding', async () => {
    // Expected value from Node: createHash('sha256').update(v).digest('base64url').
    expect(
      await codeChallenge('dBjftJeZ4CK-qBOQpTMOuNYOkgzOmTbkXzkXMRK9BuK'),
    ).toBe('mkzMCVtFZfh4NCAhycYfykhlQXGyUlJd9K33tfWyW3w');
  });

  it('sends the user to the sign-in page with PKCE', async () => {
    const url = await startSignIn();

    expect(url.origin + url.pathname).toBe(
      'https://oauth.returnofreckoning.com/oauth/authorize',
    );
    expect(url.searchParams.get('client_id')).toBe(AUTH_CLIENT_ID);
    expect(url.searchParams.get('response_type')).toBe('code');
    expect(url.searchParams.get('scope')).toBe(
      'openid game_accounts:read character_data:read',
    );
    expect(url.searchParams.get('code_challenge_method')).toBe('S256');
    expect(url.searchParams.get('redirect_uri')).toBe(redirectUri());
    expect(url.searchParams.get('state')).toMatch(/^[\w-]{43}$/);
  });

  it('builds the callback address from the site origin', () => {
    expect(redirectUri('https://killboard.returnofreckoning.com', '/')).toBe(
      'https://killboard.returnofreckoning.com/auth/callback',
    );
    expect(redirectUri('http://localhost:3000', '/')).toBe(
      'http://localhost:3000/auth/callback',
    );
    expect(
      buildAuthorizeUrl('s', 'c', 'http://localhost:3000/auth/callback'),
    ).toContain('redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fauth%2Fcallback');
  });

  it('trades the code for a token and returns where the user came from', async () => {
    const url = await startSignIn('/kills?page=2');
    const fetchMock = tokenResponse({
      access_token: 'token-1',
      expires_in: 600,
    });

    const returnTo = await completeSignIn(
      callback({ code: 'code-1', state: url.searchParams.get('state')! }),
      fetchMock,
      () => 1_000_000,
    );

    expect(returnTo).toBe('/kills?page=2');
    expect(getSession(1_000_000)).toEqual({
      accessToken: 'token-1',
      expiresAt: 1_600_000,
    });

    const [endpoint, init] = fetchMock.mock.calls[0];
    expect(endpoint).toBe('https://oauth.returnofreckoning.com/oauth/token');
    const body = init?.body as URLSearchParams;
    expect(body.get('grant_type')).toBe('authorization_code');
    expect(body.get('code')).toBe('code-1');
    expect(body.get('client_id')).toBe(AUTH_CLIENT_ID);
    expect(await codeChallenge(body.get('code_verifier')!)).toBe(
      url.searchParams.get('code_challenge'),
    );
  });

  it('trades a code only once', async () => {
    const url = await startSignIn();
    const fetchMock = tokenResponse({
      access_token: 'token-1',
      expires_in: 600,
    });
    const answer = callback({
      code: 'code-2',
      state: url.searchParams.get('state')!,
    });

    await Promise.all([
      completeSignIn(answer, fetchMock),
      completeSignIn(answer, fetchMock),
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('refuses an answer to another sign-in', async () => {
    await startSignIn();
    const fetchMock = tokenResponse({ access_token: 'token-1' });

    await expect(
      completeSignIn(callback({ code: 'code-3', state: 'forged' }), fetchMock),
    ).rejects.toMatchObject({ reason: 'expired' });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(getAccessToken()).toBeNull();
  });

  it('reports a cancelled sign-in', async () => {
    await startSignIn();

    const result = completeSignIn(
      callback({ error: 'access_denied', state: 'x' }),
      tokenResponse({}),
    );

    await expect(result).rejects.toBeInstanceOf(SignInError);
    await expect(result).rejects.toMatchObject({ reason: 'denied' });
  });

  it('reports a refused token request', async () => {
    const url = await startSignIn();

    await expect(
      completeSignIn(
        callback({ code: 'code-4', state: url.searchParams.get('state')! }),
        tokenResponse({ error: 'invalid_grant' }, 400),
      ),
    ).rejects.toMatchObject({ reason: 'failed' });
    expect(getAccessToken()).toBeNull();
  });

  it('forgets an expired token and a signed-out one', async () => {
    const url = await startSignIn();
    await completeSignIn(
      callback({ code: 'code-5', state: url.searchParams.get('state')! }),
      tokenResponse({ access_token: 'token-5', expires_in: 600 }),
      () => 0,
    );

    expect(getSession(500_000)?.accessToken).toBe('token-5');
    expect(getSession(600_000)).toBeNull();

    signOut();
    expect(getSession(0)).toBeNull();
  });

  it('only returns to paths on this site', () => {
    expect(safeReturnTo('/character/1')).toBe('/character/1');
    expect(safeReturnTo('//evil.example')).toBe('/');
    expect(safeReturnTo('https://evil.example')).toBe('/');
    expect(safeReturnTo(null)).toBe('/');
  });
});
