/** Which kind of content a search covers. `all` uses the unified search. */
export type SearchScope = 'all' | 'players' | 'guilds';

export const SEARCH_SCOPES: readonly SearchScope[] = [
  'all',
  'players',
  'guilds',
];

/** Reads the `scope` search parameter, falling back to all content. */
export const parseSearchScope = (value: string | null): SearchScope =>
  value === 'players' || value === 'guilds' ? value : 'all';

/** The results route for a query; all-content searches carry no `scope`. */
export const searchPath = (query: string, scope: SearchScope): string => {
  const path = `/search/${encodeURIComponent(query)}`;
  return scope === 'all' ? path : `${path}?scope=${scope}`;
};
