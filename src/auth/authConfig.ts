// Signing in with a Return of Reckoning account (WarAccounts), as a public
// OAuth client: authorization code with PKCE, no client secret.

export const AUTH_ISSUER = 'https://oauth.returnofreckoning.com';
export const AUTHORIZE_ENDPOINT = `${AUTH_ISSUER}/oauth/authorize`;
export const TOKEN_ENDPOINT = `${AUTH_ISSUER}/oauth/token`;

export const AUTH_CLIENT_ID = '01a25208-c6d8-7102-946e-368568f06f9f';

// game_accounts:read lets the API list the characters of the user's accounts.
export const AUTH_SCOPE = 'openid game_accounts:read';

export const AUTH_CALLBACK_PATH = '/auth/callback';

// Registered with WarAccounts for https://killboard.returnofreckoning.com and
// http://localhost:3000; must match exactly.
export const redirectUri = (
  origin: string = globalThis.location.origin,
  baseUrl: string = import.meta.env.BASE_URL,
): string => `${origin}${baseUrl.replace(/\/$/, '')}${AUTH_CALLBACK_PATH}`;
