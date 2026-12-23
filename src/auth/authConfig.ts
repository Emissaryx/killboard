// Signing in with a Return of Reckoning account (WarAccounts), as a public
// OAuth client: authorization code with PKCE, no client secret.
import { appBasePath } from '../appBasePath';

export const AUTH_ISSUER = 'https://oauth.returnofreckoning.com';
export const AUTHORIZE_ENDPOINT = `${AUTH_ISSUER}/oauth/authorize`;
export const TOKEN_ENDPOINT = `${AUTH_ISSUER}/oauth/token`;

export const AUTH_CLIENT_ID = '01a25241-a821-72a7-9099-534e6e8ada23';

// offline_access asks for a refresh token, which keeps the user signed in;
// game_accounts:read lets the API list the characters of the user's accounts;
// character_data:read what only their owner sees (money, items, quests…).
export const AUTH_SCOPE =
  'openid offline_access game_accounts:read character_data:read';

export const AUTH_CALLBACK_PATH = '/auth/callback';

// Registered with WarAccounts for https://killboard.returnofreckoning.com and
// http://localhost:3000; must match exactly.
export const redirectUri = (
  origin: string = globalThis.location.origin,
  baseUrl: string = appBasePath(globalThis.location.pathname),
): string => `${origin}${baseUrl.replace(/\/$/, '')}${AUTH_CALLBACK_PATH}`;
