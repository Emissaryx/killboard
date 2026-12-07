import {
  AUTHORIZE_ENDPOINT,
  AUTH_CLIENT_ID,
  AUTH_SCOPE,
  TOKEN_ENDPOINT,
  redirectUri,
} from './authConfig';

// The signed-in session lives in localStorage (shared by the site's tabs) until
// its access token expires; there is no refresh token, so the user signs in
// again then. A sign-in in progress lives in sessionStorage, in the tab that
// started it.
const SESSION_KEY = 'killboard.auth.session';
const PENDING_KEY = 'killboard.auth.pending';

// Treat a token as expired a little early, so a request isn't sent with one
// that runs out on the way.
const EXPIRY_MARGIN_MS = 30_000;

export type AuthSession = {
  accessToken: string;
  expiresAt: number;
};

type PendingSignIn = {
  state: string;
  codeVerifier: string;
  returnTo: string;
};

const base64Url = (bytes: Uint8Array): string =>
  btoa(String.fromCodePoint(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');

export const randomToken = (byteCount = 32): string =>
  base64Url(crypto.getRandomValues(new Uint8Array(byteCount)));

export const codeChallenge = async (codeVerifier: string): Promise<string> =>
  base64Url(
    new Uint8Array(
      await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(codeVerifier),
      ),
    ),
  );

// Only paths on this site, so a crafted sign-in can't send the user elsewhere.
export const safeReturnTo = (returnTo: string | null | undefined): string =>
  returnTo != null && returnTo.startsWith('/') && !returnTo.startsWith('//')
    ? returnTo
    : '/';

const listeners = new Set<() => void>();
let cachedSession: AuthSession | null | undefined;

const notify = () => {
  cachedSession = undefined;
  for (const listener of listeners) {
    listener();
  }
};

// Re-reads the session, e.g. when its token has just expired.
export const refreshSession = (): void => notify();

const onStorage = (event: StorageEvent) => {
  if (event.key === SESSION_KEY) {
    notify();
  }
};

export const subscribeToSession = (listener: () => void): (() => void) => {
  // A sign-in or sign-out in another tab.
  if (listeners.size === 0) {
    globalThis.addEventListener('storage', onStorage);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      globalThis.removeEventListener('storage', onStorage);
    }
  };
};

const readSession = (now: number): AuthSession | null => {
  try {
    const stored = localStorage.getItem(SESSION_KEY);
    if (stored == null) {
      return null;
    }
    const session = JSON.parse(stored) as Partial<AuthSession>;
    if (
      typeof session.accessToken !== 'string' ||
      typeof session.expiresAt !== 'number' ||
      session.expiresAt - EXPIRY_MARGIN_MS <= now
    ) {
      return null;
    }
    return { accessToken: session.accessToken, expiresAt: session.expiresAt };
  } catch {
    return null;
  }
};

// The current session, or null when signed out or expired. Returns the same
// object until it changes, as useSyncExternalStore needs.
export const getSession = (now: number = Date.now()): AuthSession | null => {
  if (cachedSession !== undefined) {
    if (
      cachedSession == null ||
      cachedSession.expiresAt - EXPIRY_MARGIN_MS > now
    ) {
      return cachedSession;
    }
  }
  cachedSession = readSession(now);
  return cachedSession;
};

export const getAccessToken = (): string | null =>
  getSession()?.accessToken ?? null;

export const signOut = (): void => {
  localStorage.removeItem(SESSION_KEY);
  notify();
};

export const buildAuthorizeUrl = (
  state: string,
  challenge: string,
  redirect: string = redirectUri(),
): string => {
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: AUTH_CLIENT_ID,
    redirect_uri: redirect,
    scope: AUTH_SCOPE,
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
  });
  return `${AUTHORIZE_ENDPOINT}?${params.toString()}`;
};

// Starts a sign-in: remembers where to come back to and leaves for the
// sign-in page.
export const beginSignIn = async (
  returnTo: string,
  navigate: (url: string) => void = (url) => globalThis.location.assign(url),
): Promise<void> => {
  const pending: PendingSignIn = {
    state: randomToken(),
    codeVerifier: randomToken(48),
    returnTo: safeReturnTo(returnTo),
  };
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
  navigate(
    buildAuthorizeUrl(pending.state, await codeChallenge(pending.codeVerifier)),
  );
};

export class SignInError extends Error {
  readonly reason: 'denied' | 'expired' | 'failed';

  constructor(reason: 'denied' | 'expired' | 'failed', message: string) {
    super(message);
    this.name = 'SignInError';
    this.reason = reason;
  }
}

const inProgress = new Map<string, Promise<string>>();

// Finishes a sign-in on the callback page: checks the state, trades the code
// for an access token and stores it. Returns the path to go back to. The same
// code is only traded once, however often this is called with it.
export const completeSignIn = (
  search: URLSearchParams,
  fetchImpl: typeof fetch = fetch,
  now: () => number = Date.now,
): Promise<string> => {
  const key = search.get('code') ?? search.get('error') ?? '';
  const running = inProgress.get(key);
  if (running != null) {
    return running;
  }
  const result = exchangeCode(search, fetchImpl, now);
  inProgress.set(key, result);
  return result;
};

const exchangeCode = async (
  search: URLSearchParams,
  fetchImpl: typeof fetch,
  now: () => number,
): Promise<string> => {
  const stored = sessionStorage.getItem(PENDING_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  const pending = stored == null ? null : (JSON.parse(stored) as PendingSignIn);

  const error = search.get('error');
  if (error != null) {
    throw new SignInError(
      error === 'access_denied' ? 'denied' : 'failed',
      search.get('error_description') ?? error,
    );
  }

  const code = search.get('code');
  if (
    pending == null ||
    code == null ||
    search.get('state') !== pending.state
  ) {
    // Opened from an old link or another tab: start again.
    throw new SignInError('expired', 'No sign-in in progress for this answer');
  }

  const response = await fetchImpl(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri(),
      client_id: AUTH_CLIENT_ID,
      code_verifier: pending.codeVerifier,
    }),
  });
  if (!response.ok) {
    throw new SignInError(
      'failed',
      `Token request answered ${response.status}`,
    );
  }

  const body = (await response.json()) as {
    access_token?: unknown;
    expires_in?: unknown;
  };
  if (typeof body.access_token !== 'string') {
    throw new SignInError('failed', 'No access token in the answer');
  }
  const expiresIn =
    typeof body.expires_in === 'number' ? body.expires_in : 3600;

  const session: AuthSession = {
    accessToken: body.access_token,
    expiresAt: now() + expiresIn * 1000,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  notify();
  return pending.returnTo;
};
