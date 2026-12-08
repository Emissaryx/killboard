import { InMemoryCache } from '@apollo/client';

/**
 * The client's cache. The signed-in user (`me`) has no id, so without a
 * merge Apollo replaces it whenever a query asks for other parts of it: a
 * page watching `me { characters }` then lost them to a query for
 * `me { character(id) }`, fetched them again and showed it loading. There is
 * only ever one signed-in user, and signing out evicts `me`.
 */
export const createCache = (): InMemoryCache =>
  new InMemoryCache({
    typePolicies: {
      Viewer: { merge: true },
    },
  });
