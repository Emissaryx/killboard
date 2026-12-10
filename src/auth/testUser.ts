import { User } from 'oidc-client-ts';
import { USER_KEY, reloadSession } from './auth';

// For tests: stores a signed-in user as a sign-in would.
export const storeTestUser = ({
  accessToken,
  refreshToken,
  expiresIn = 3600,
}: {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
}): void => {
  const user = new User({
    access_token: accessToken,
    refresh_token: refreshToken,
    token_type: 'Bearer',
    scope: 'openid offline_access',
    profile: {
      sub: 'user-1',
      iss: 'https://oauth.returnofreckoning.com',
      aud: 'killboard',
      exp: 0,
      iat: 0,
    },
    expires_at: Math.floor(Date.now() / 1000) + expiresIn,
  });
  localStorage.setItem(USER_KEY, user.toStorageString());
  reloadSession();
};
