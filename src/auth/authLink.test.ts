import { ApolloClient, ApolloLink, InMemoryCache, gql } from '@apollo/client';
import { of } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { createAuthLink } from './authLink';

const QUERY = gql`
  query Test {
    __typename
  }
`;

const sentHeaders = async (
  token: string | null,
  context?: Record<string, unknown>,
): Promise<Record<string, string> | undefined> => {
  let headers: Record<string, string> | undefined;
  const capture = new ApolloLink((operation) => {
    headers = operation.getContext().headers as Record<string, string>;
    return of({ data: { __typename: 'Query' } });
  });
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: ApolloLink.from([createAuthLink(() => token), capture]),
  });
  await client.query({ query: QUERY, context, fetchPolicy: 'no-cache' });
  return headers;
};

describe('createAuthLink', () => {
  it('sends the token with operations that ask for it', async () => {
    expect(await sentHeaders('token-1', { auth: true })).toEqual({
      authorization: 'Bearer token-1',
    });
  });

  it('keeps public queries anonymous', async () => {
    const headers = await sentHeaders('token-1');
    expect(headers?.authorization).toBeUndefined();
  });

  it('sends nothing when signed out', async () => {
    const headers = await sentHeaders(null, { auth: true });
    expect(headers?.authorization).toBeUndefined();
  });
});
