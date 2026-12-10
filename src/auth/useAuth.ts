import { useCallback, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router';
import {
  type AuthSession,
  beginSignIn,
  getSession,
  signOut,
  subscribeToSession,
} from './auth';

export const useAuth = (): {
  session: AuthSession | null;
  signIn: () => void;
  signOut: () => void;
} => {
  const session = useSyncExternalStore(
    subscribeToSession,
    () => getSession(),
    () => null,
  );
  const location = useLocation();
  const signIn = useCallback(() => {
    void beginSignIn(`${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);

  return { session, signIn, signOut };
};
