const GRAPHQL_REQUEST_TIMEOUT_MS = 30_000;

/** Preserve Apollo cancellation while bounding stalled GraphQL requests. */
export const graphqlFetch: typeof fetch = (input, init) => {
  const timeoutSignal = AbortSignal.timeout(GRAPHQL_REQUEST_TIMEOUT_MS);
  const signal = init?.signal
    ? AbortSignal.any([init.signal, timeoutSignal])
    : timeoutSignal;
  return fetch(input, { ...init, signal });
};
