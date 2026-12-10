import {
  CombinedGraphQLErrors,
  type DocumentNode,
  type OperationVariables,
  type TypedDocumentNode,
} from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { useEffect } from 'react';
import { reloadSession } from './auth';
import { useAuth } from './useAuth';

export const errorCode = (error: unknown): unknown =>
  CombinedGraphQLErrors.is(error)
    ? error.errors[0]?.extensions?.code
    : undefined;

// The API turned the token down: it ran out, or it lacks a scope the query
// needs (one granted before the killboard asked for it). Signing in again
// fixes either.
export const isAuthError = (code: unknown): boolean =>
  code === 'AUTH_NOT_AUTHENTICATED' || code === 'AUTH_NOT_AUTHORIZED';

/**
 * A query of the signed-in user's own data (`me`): sent with their token,
 * never answered from the cache (so one user's data is never shown to the
 * next one signing in here), skipped while signed out. Signs out when the API
 * no longer accepts the token, and as soon as the token runs out.
 */
export const useSignedInQuery = <
  TData,
  TVariables extends OperationVariables = OperationVariables,
>(
  query: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options: {
    variables?: TVariables;
    skip?: boolean;
    fetchPolicy?: useQuery.Options<TData, TVariables>['fetchPolicy'];
  } = {},
) => {
  const auth = useAuth();
  const { session, signOut } = auth;

  const result = useQuery<TData, TVariables>(query, {
    variables: options.variables,
    skip: session == null || options.skip === true,
    context: { auth: true },
    fetchPolicy: options.fetchPolicy ?? 'network-only',
    // useQuery's overloads can't tell whether a generic TVariables is required.
  } as useQuery.Options<TData, TVariables>);

  const code = errorCode(result.error);

  useEffect(() => {
    if (isAuthError(code)) {
      signOut();
    }
  }, [code, signOut]);

  useEffect(() => {
    if (session == null) {
      return undefined;
    }
    const timer = setTimeout(
      reloadSession,
      Math.max(0, session.expiresAt - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [session]);

  return { ...auth, ...result, code };
};
