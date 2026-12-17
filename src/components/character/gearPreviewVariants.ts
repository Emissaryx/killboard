import type { ApolloClient } from '@apollo/client';
import { filter, firstValueFrom, fromEvent, takeUntil } from 'rxjs';
import { useEffect, useState } from 'react';

// Unsubscribe only this consumer. Apollo owns the shared HTTP request and
// aborts it when the last subscriber leaves.
export const previewQuery = async <T>(
  client: ApolloClient,
  signal: AbortSignal | undefined,
  options: Pick<ApolloClient.WatchQueryOptions<T>, 'query' | 'variables'> & {
    fetchPolicy: 'network-only' | 'no-cache';
  },
) => {
  if (!signal) return client.query<T>(options);
  signal.throwIfAborted();
  const result = await firstValueFrom(
    client.watchQuery<T>(options).pipe(
      filter((value) => !value.loading),
      takeUntil(fromEvent(signal, 'abort')),
    ),
  );
  if (result.dataState === 'partial')
    throw new Error('Incomplete preview data');
  if (result.error) throw result.error;
  return result;
};

export const variantPageSize = 50;

export const matchingVariants = <T extends { name: string }>(
  rows: readonly T[],
  query: string,
) => {
  const term = query.trim().toLocaleLowerCase();
  return term
    ? rows.filter((row) => row.name.toLocaleLowerCase().includes(term))
    : rows;
};

// Only fetch the details a user actually opens. Keep the cache local to this preview.
export const variantDetails = <T extends { id: string }>(
  fetchRows: (ids: string[], signal?: AbortSignal) => Promise<T[]>,
) => {
  const cache = new Map<string, T>();
  return async (ids: string[], signal?: AbortSignal) => {
    const missing = [...new Set(ids)].filter((id) => !cache.has(id));
    if (missing.length > variantPageSize)
      throw new Error('Oversized variant request');
    if (missing.length) {
      const rows = await (signal
        ? fetchRows(missing, signal)
        : fetchRows(missing));
      for (const row of rows)
        if (missing.includes(row.id)) cache.set(row.id, row);
    }
    return ids.flatMap((id) => cache.get(id) ?? []);
  };
};

type Page<T> = { rows: T[]; next: string | null };
export const useVariantPages = <T extends { id: string }>(
  key: string | null,
  load: (cursor: string | null, signal: AbortSignal) => Promise<Page<T>>,
) => {
  const [state, setState] = useState<{
    key: string;
    rows: T[];
    next: string | null;
    error: boolean;
    pending: boolean;
    attempt: number;
  }>();
  const current = state?.key === key ? state : undefined;
  const attempt = current?.attempt ?? 0;
  useEffect(() => {
    if (!key) {
      setState(undefined);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      void load(current?.next ?? null, controller.signal)
        .then((page) => {
          if (controller.signal.aborted) return;
          const rows = [
            ...new Map(
              [...(current?.rows ?? []), ...page.rows].map((row) => [
                row.id,
                row,
              ]),
            ).values(),
          ];
          setState({
            key,
            rows,
            next: page.next,
            pending: false,
            error: false,
            attempt,
          });
        })
        .catch(() => {
          if (!controller.signal.aborted)
            setState({
              key,
              rows: current?.rows ?? [],
              next: current?.next ?? null,
              pending: false,
              error: true,
              attempt,
            });
        });
    }, 180);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
    // The key describes all query inputs. A page or retry is explicitly requested.
  }, [key, attempt, load]);
  return {
    rows: current?.rows ?? [],
    loading: Boolean(key && (!current || current.pending)),
    error: current?.error,
    more: Boolean(current?.next),
    advance: () => {
      if (current && !current.pending)
        setState({
          ...current,
          pending: true,
          error: false,
          attempt: attempt + 1,
        });
    },
  };
};

export const restoreDyeSelections = (hash: URLSearchParams) => {
  const selections: Record<string, { primary?: number; secondary?: number }> =
    {};
  for (const [key, value] of hash) {
    const match = /^dye_(primary|secondary)_([A-Z_0-9]+)$/.exec(key);
    if (match && /^\d+$/.test(value)) {
      const [, channel, slot] = match;
      selections[slot] = { ...selections[slot], [channel]: Number(value) };
    }
  }
  return selections;
};

export const indexedVariantPage = async <
  T extends { id: string; name: string },
  R,
>(
  candidates: readonly T[],
  query: string,
  cursor: string | null,
  details: (ids: string[]) => Promise<R[]>,
) => {
  const matches = matchingVariants(candidates, query);
  const offset = Number(cursor ?? 0);
  const end = offset + variantPageSize;
  return {
    rows: await details(matches.slice(offset, end).map((row) => row.id)),
    next: end < matches.length ? String(end) : null,
  };
};

export const writeEquipmentShare = (
  hash: URLSearchParams,
  overrides: Record<string, { id: string }>,
  appearanceOverrides: Record<string, { id: string } | null>,
  manualDyeSelections: Record<string, { primary?: number; secondary?: number }>,
  hidden: readonly string[],
  clearedProfile?: readonly {
    equipSlot: string;
    alternateAppearance?: unknown;
  }[],
) => {
  if (hidden.length) hash.set('hidden', hidden.join(','));
  for (const [slot, selection] of Object.entries(manualDyeSelections)) {
    if (selection.primary != null)
      hash.set(`dye_primary_${slot}`, String(selection.primary));
    if (selection.secondary != null)
      hash.set(`dye_secondary_${slot}`, String(selection.secondary));
  }
  for (const [slot, item] of Object.entries(overrides))
    hash.set(`item_${slot}`, item.id);
  // An omitted appearance imports the profile again on reload. Record the
  // existing explicit reset value first so a later manual appearance wins.
  for (const entry of clearedProfile ?? [])
    if (entry.alternateAppearance)
      hash.set(`appearance_${entry.equipSlot}`, '0');
  for (const [slot, item] of Object.entries(appearanceOverrides))
    hash.set(`appearance_${slot}`, item?.id ?? '0');
};
