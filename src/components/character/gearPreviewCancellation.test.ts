import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { act, renderHook } from '@testing-library/react';
import { parse } from 'graphql';
import { useCallback } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { previewQuery, useVariantPages } from './gearPreviewVariants';

const query = parse('query Items($term:String!){items(term:$term){id}}');
type Items = { items: { id: string }[] };
const fixture = () => {
  vi.useFakeTimers();
  const started: string[] = [],
    aborted: string[] = [],
    completed: string[] = [];
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      fetch: async (_, init) => {
        if (typeof init?.body !== 'string') throw new Error('Expected JSON');
        const { term } = JSON.parse(init.body).variables as {
          term: string;
        };
        started.push(term);
        await new Promise<void>((resolve, reject) => {
          const timer = setTimeout(() => {
            init?.signal?.removeEventListener('abort', abort);
            resolve();
          }, 600);
          const abort = () => {
            clearTimeout(timer);
            aborted.push(term);
            reject(init.signal?.reason);
          };
          init?.signal?.addEventListener('abort', abort, { once: true });
        });
        if (term === 'retry' && !completed.length) {
          completed.push(term);
          return Response.json({ errors: [{ message: 'fixture error' }] });
        }
        completed.push(term);
        return Response.json({ data: { items: [{ id: term }] } });
      },
    }),
  });
  const useSearch = (term: string | null) =>
    useVariantPages(
      term,
      useCallback(
        async (_cursor: string | null, signal: AbortSignal) => {
          const result = await previewQuery<Items>(client, signal, {
            query,
            variables: { term },
            fetchPolicy: 'no-cache',
          });
          return { rows: result.data!.items, next: null };
        },
        [term],
      ),
    );
  return { client, useSearch, started, aborted, completed };
};
afterEach(() => {
  vi.useRealTimers();
});
const tick = async (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
it('releases stale searches, changed filters and the last unmounted request', async () => {
  const { client, useSearch, started, aborted, completed } = fixture();
  const hook = renderHook(useSearch, { initialProps: 'ru' });
  await tick(50);
  hook.rerender('rui');
  await tick(200);
  hook.rerender('ruin');
  await tick(200);
  hook.rerender('ruin:back');
  await tick(850);
  expect(hook.result.current).toMatchObject({
    loading: false,
    error: false,
    rows: [{ id: 'ruin:back' }],
  });
  hook.rerender('last');
  await tick(200);
  hook.unmount();
  await tick(800);

  expect(started).toEqual(['rui', 'ruin', 'ruin:back', 'last']);
  expect(completed).toEqual(['ruin:back']);
  expect(aborted).toEqual(['rui', 'ruin', 'last']);
  client.stop();
});
it('keeps a shared fetch alive until the remaining observer receives its result', async () => {
  const { client, useSearch, started, aborted } = fixture();
  const a = renderHook(() => useSearch('shared'));
  const b = renderHook(() => useSearch('shared'));
  await tick(220);
  a.unmount();
  await tick(800);
  expect(started).toEqual(['shared']);
  expect(aborted).toEqual([]);
  expect(b.result.current).toMatchObject({
    loading: false,
    error: false,
    rows: [{ id: 'shared' }],
  });
  b.unmount();
  client.stop();
});
it('clears loading on close and allows retry after a genuine error', async () => {
  const { client, useSearch, aborted } = fixture();
  const hook = renderHook<ReturnType<typeof useSearch>, string | null>(
    useSearch,
    { initialProps: 'close' },
  );
  await tick(220);
  hook.rerender(null);
  await tick(10);
  expect(aborted).toEqual(['close']);
  expect(hook.result.current.loading).toBe(false);
  expect(hook.result.current.error).toBeFalsy();
  hook.rerender('retry');
  await tick(850);
  expect(hook.result.current).toMatchObject({ loading: false, error: true });
  act(() => hook.result.current.advance());
  await tick(850);
  expect(hook.result.current).toMatchObject({
    loading: false,
    error: false,
    rows: [{ id: 'retry' }],
  });
  hook.unmount();
  client.stop();
});
it('releases a catalogue observer without cancelling a shared client.query or losing the cache', async () => {
  const { client, started, aborted } = fixture();
  const options = {
    query,
    variables: { term: 'catalogue' },
    fetchPolicy: 'network-only' as const,
  };
  const controller = new AbortController();
  const observer = previewQuery<Items>(client, controller.signal, options);
  const shared = client.query<Items>(options);
  await tick(20);
  const cancelled = expect(observer).rejects.toBeDefined();
  controller.abort();
  await cancelled;
  await tick(800);
  const response = await shared;
  expect(response.data?.items).toEqual([{ id: 'catalogue' }]);
  expect(
    client.readQuery<Items>({ query, variables: options.variables })?.items,
  ).toEqual([{ id: 'catalogue' }]);
  expect(started).toEqual(['catalogue']);
  expect(aborted).toEqual([]);
  client.stop();
});
