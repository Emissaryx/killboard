import {
  ErrorResponse,
  type INavigator,
  type StateStore,
  User,
  UserManager,
  WebStorageStateStore,
} from 'oidc-client-ts';
import {
  AUTHORIZE_ENDPOINT,
  AUTH_CLIENT_ID,
  AUTH_ISSUER,
  AUTH_SCOPE,
  TOKEN_ENDPOINT,
  redirectUri,
} from './authConfig';

// Signing in through oidc-client-ts (as wartool2 does). The signed-in user,
// with its access and refresh tokens, lives in localStorage, shared by the
// site's tabs. Shortly before the access token runs out, one tab trades the
// refresh token for a new one; the user signs in again only once the refresh
// token is refused.
export const USER_KEY = 'killboard.auth.user';
// Where sessions were kept before refresh tokens; they can't be renewed.
const LEGACY_SESSION_KEY = 'killboard.auth.session';
const RENEW_LOCK = 'killboard.auth.renew';

// Treat a token as expired a little early, so a request isn't sent with one
// that runs out on the way.
const EXPIRY_MARGIN_MS = 30_000;
// Renew this long before the token runs out (before EXPIRY_MARGIN_MS, so a
// renewed session never looks signed out).
const RENEW_BEFORE_SECONDS = 60;
// A renewal that fails without an answer (offline, server down) is retried.
const RENEW_RETRY_MS = 30_000;
const RENEW_RETRIES = 10;

export type AuthSession = {
  accessToken: string;
  expiresAt: number;
};

// Only paths on this site, so a crafted sign-in can't send the user elsewhere.
export const safeReturnTo = (returnTo: unknown): string =>
  typeof returnTo === 'string' &&
  returnTo.startsWith('/') &&
  !returnTo.startsWith('//')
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
export const reloadSession = (): void => notify();

// The user store only ever holds the signed-in user, so it keeps it under one
// fixed key: the session can then be read synchronously (getSession), and
// other tabs' changes recognised in storage events.
const userStore: StateStore = {
  set: async (_key, value) => {
    localStorage.setItem(USER_KEY, value);
    notify();
  },
  get: async () => localStorage.getItem(USER_KEY),
  remove: async () => {
    const value = localStorage.getItem(USER_KEY);
    localStorage.removeItem(USER_KEY);
    notify();
    return value;
  },
  getAllKeys: async () => [],
};

// Sign-ins in progress (state and PKCE verifier), until their answer comes.
const stateStore = new WebStorageStateStore({
  prefix: 'killboard.auth.signin.',
  store: localStorage,
});

let navigateTo = (url: string): void => globalThis.location.assign(url);

// Leaves for the sign-in page. Unlike the library's own redirect, never stops
// the page when something fails, which leaves Firefox on a blank page.
const redirectNavigator: INavigator = {
  prepare: async () => ({
    navigate: async ({ url }) => {
      navigateTo(url);
      return { url };
    },
    close: () => undefined,
  }),
  callback: async () => undefined,
};

let manager: UserManager | undefined;

const userManager = (): UserManager => {
  manager ??= new UserManager(
    {
      authority: AUTH_ISSUER,
      // Known endpoints, so nothing waits on fetching the discovery document.
      metadata: {
        issuer: AUTH_ISSUER,
        authorization_endpoint: AUTHORIZE_ENDPOINT,
        token_endpoint: TOKEN_ENDPOINT,
      },
      client_id: AUTH_CLIENT_ID,
      redirect_uri: redirectUri(),
      response_type: 'code',
      scope: AUTH_SCOPE,
      userStore,
      stateStore,
      accessTokenExpiringNotificationTimeInSeconds: RENEW_BEFORE_SECONDS,
      // Renewed by renewSession, one tab at a time. The sign-in server can't
      // be shown in a frame, so only a refresh token can renew a session.
      automaticSilentRenew: false,
    },
    redirectNavigator,
  );
  return manager;
};

const onStorage = (event: StorageEvent) => {
  if (event.key === USER_KEY) {
    notify();
  }
};

export const subscribeToSession = (listener: () => void): (() => void) => {
  // A sign-in, renewal or sign-out in another tab.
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

const readUser = (): User | null => {
  try {
    const stored = localStorage.getItem(USER_KEY);
    return stored == null ? null : User.fromStorageString(stored);
  } catch {
    return null;
  }
};

const readSession = (now: number): AuthSession | null => {
  const user = readUser();
  if (
    user == null ||
    typeof user.access_token !== 'string' ||
    typeof user.expires_at !== 'number'
  ) {
    return null;
  }
  const expiresAt = user.expires_at * 1000;
  return expiresAt - EXPIRY_MARGIN_MS > now
    ? { accessToken: user.access_token, expiresAt }
    : null;
};

// The current session, or null when signed out or expired. Returns the same
// object until it changes, as useSyncExternalStore needs.
export const getSession = (now: number = Date.now()): AuthSession | null => {
  if (
    cachedSession !== undefined &&
    (cachedSession == null || cachedSession.expiresAt - EXPIRY_MARGIN_MS > now)
  ) {
    return cachedSession;
  }
  cachedSession = readSession(now);
  return cachedSession;
};

export const getAccessToken = (): string | null =>
  getSession()?.accessToken ?? null;

let retryTimer: ReturnType<typeof setTimeout> | undefined;
let retries = 0;

export const signOut = (): void => {
  clearTimeout(retryTimer);
  retries = 0;
  localStorage.removeItem(USER_KEY);
  notify();
  // Also stops the expiry timers.
  void userManager().removeUser();
};

const withRenewLock = (renew: () => Promise<void>): Promise<void> =>
  typeof navigator !== 'undefined' && navigator.locks != null
    ? navigator.locks.request(RENEW_LOCK, renew)
    : renew();

let renewing: Promise<void> | undefined;

/**
 * Trades the refresh token for a new access token when the stored one runs
 * out within a minute (or already has). Tabs take turns, so a refresh token is
 * only spent once: a tab that waited finds the token another one renewed.
 * Signs out when the sign-in server refuses the refresh token.
 */
export const renewSession = (): Promise<void> => {
  renewing ??= withRenewLock(async () => {
    clearTimeout(retryTimer);
    // Also restarts the expiry timers from the stored token, perhaps renewed
    // by another tab.
    const user = await userManager().getUser();
    if (
      user?.refresh_token == null ||
      (user.expires_in ?? 0) > RENEW_BEFORE_SECONDS
    ) {
      return;
    }
    try {
      await userManager().signinSilent();
      retries = 0;
    } catch (error) {
      if (error instanceof ErrorResponse) {
        // Expired or revoked: only signing in again helps.
        signOut();
      } else if (retries < RENEW_RETRIES) {
        retries += 1;
        retryTimer = setTimeout(() => void renewSession(), RENEW_RETRY_MS);
      }
    }
  }).finally(() => {
    renewing = undefined;
  });
  return renewing;
};

let renewalStarted = false;

// Keeps the session renewed while the site is open, and renews one that ran
// out while it was closed (or the computer slept) right away.
export const startSessionRenewal = (): void => {
  if (renewalStarted) {
    return;
  }
  renewalStarted = true;
  localStorage.removeItem(LEGACY_SESSION_KEY);

  const events = userManager().events;
  events.addAccessTokenExpiring(() => void renewSession());
  // Not renewed in time: show the user as signed out.
  events.addAccessTokenExpired(notify);
  globalThis.addEventListener('storage', (event) => {
    if (event.key === USER_KEY) {
      // Restart the expiry timers from another tab's sign-in or renewal.
      void userManager().getUser();
    }
  });
  void renewSession();
};

let redirecting: Promise<void> | undefined;

// Starts a sign-in: remembers where to come back to and leaves for the
// sign-in page. Calls made meanwhile share the one redirect.
export const beginSignIn = (
  returnTo: string,
  navigate: (url: string) => void = (url) => globalThis.location.assign(url),
): Promise<void> => {
  navigateTo = navigate;
  redirecting ??= (async () => {
    await userManager().clearStaleState();
    await userManager().signinRedirect({
      state: { returnTo: safeReturnTo(returnTo) },
    });
  })().finally(() => {
    redirecting = undefined;
  });
  return redirecting;
};

export class SignInError extends Error {
  readonly reason: 'denied' | 'expired' | 'failed';

  constructor(reason: 'denied' | 'expired' | 'failed', message: string) {
    super(message);
    this.name = 'SignInError';
    this.reason = reason;
  }
}

const finishSignIn = async (url: string): Promise<string> => {
  const state = new URL(url).searchParams.get('state');
  if (state == null || (await stateStore.get(state)) == null) {
    // Opened from an old link or another browser: start again.
    throw new SignInError('expired', 'No sign-in in progress for this answer');
  }
  try {
    const user = await userManager().signinRedirectCallback(url);
    return safeReturnTo(
      (user.state as { returnTo?: unknown } | null)?.returnTo,
    );
  } catch (error) {
    if (error instanceof ErrorResponse) {
      throw new SignInError(
        error.error === 'access_denied' ? 'denied' : 'failed',
        error.error_description ?? error.message,
      );
    }
    throw new SignInError(
      'failed',
      error instanceof Error ? error.message : String(error),
    );
  }
};

const inProgress = new Map<string, Promise<string>>();

// Finishes a sign-in on the callback page: checks the state, trades the code
// for tokens and stores them. Returns the path to go back to. The same answer
// is only traded once, however often this is called with it (StrictMode runs
// effects twice).
export const completeSignIn = (url: string): Promise<string> => {
  let result = inProgress.get(url);
  if (result == null) {
    result = finishSignIn(url);
    inProgress.set(url, result);
  }
  return result;
};
