import { ApolloLink } from '@apollo/client';
import { getAccessToken } from './auth';

// Sends the signed-in user's access token, but only with operations that ask
// for it (`context: { auth: true }`): public queries stay anonymous, so they
// remain cacheable and work the same for everyone.
export const createAuthLink = (
  accessToken: () => string | null = getAccessToken,
): ApolloLink =>
  new ApolloLink((operation, forward) => {
    if (operation.getContext().auth === true) {
      const token = accessToken();
      if (token != null) {
        operation.setContext(
          ({ headers }: { headers?: Record<string, string> }) => ({
            headers: { ...headers, authorization: `Bearer ${token}` },
          }),
        );
      }
    }
    return forward(operation);
  });
