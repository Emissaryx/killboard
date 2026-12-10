import { useCallback, useEffect, useRef, useState } from 'react';

export type YearInReviewProgress = { done: number; total: number };

/** What a part's loader can do besides its own queries. */
export type PartContext<P> = {
  /** Another part, loading it if nothing has asked for it yet. */
  get: <K extends keyof P>(key: K) => Promise<P[K]>;
  /** Counts more steps of work toward the progress shown. */
  expect: (steps: number) => void;
  /** Counts a step of work done. */
  tick: () => void;
};

export type PartLoaders<P> = {
  [K in keyof P]: (context: PartContext<P>) => Promise<P[K]>;
};

type LazyState<P> = {
  loaders: PartLoaders<P>;
  parts: Partial<P>;
  failed: Partial<Record<keyof P, Error>>;
  progress: YearInReviewProgress;
};

type Session<P> = {
  loaders: PartLoaders<P>;
  active: boolean;
  promises: Map<keyof P, Promise<unknown>>;
  done: number;
  total: number;
  context: PartContext<P>;
};

const toError = (err: unknown): Error =>
  err instanceof Error ? err : new Error(String(err));

const emptyState = <P>(loaders: PartLoaders<P>): LazyState<P> => ({
  loaders,
  parts: {},
  failed: {},
  progress: { done: 0, total: 0 },
});

export type LazyParts<P> = {
  /** The parts loaded so far. */
  parts: Partial<P>;
  /** The parts that failed to load, with why. */
  failed: Partial<Record<keyof P, Error>>;
  /** Work done and known of, over every part asked for. */
  progress: YearInReviewProgress;
  /** Starts loading the parts not asked for yet. */
  request: (keys: readonly (keyof P)[]) => void;
};

/**
 * Loads parts of a page's data only once something asks for them, so a
 * page can load what it shows first and the rest as it is reached. Each
 * part loads once; a part can wait on another with `get`. Pass loaders
 * that stay the same object while their inputs do: new loaders start over.
 */
export const useLazyParts = <P extends object>(
  loaders: PartLoaders<P>,
  initial: readonly (keyof P)[],
): LazyParts<P> => {
  const [state, setState] = useState<LazyState<P>>(() => emptyState(loaders));
  const session = useRef<Session<P> | null>(null);

  const request = useCallback(
    (keys: readonly (keyof P)[]) => {
      let current = session.current;
      if (current == null || current.loaders !== loaders) {
        if (current) current.active = false;
        const fresh: Session<P> = {
          loaders,
          active: true,
          promises: new Map(),
          done: 0,
          total: 0,
          context: {
            get: (key) => get(key),
            expect: (steps) => {
              fresh.total += steps;
              showProgress();
            },
            tick: () => {
              fresh.done += 1;
              showProgress();
            },
          },
        };
        const update = (change: (prev: LazyState<P>) => LazyState<P>) => {
          if (!fresh.active) return;
          setState((prev) => (prev.loaders === loaders ? change(prev) : prev));
        };
        const showProgress = () =>
          update((prev) => ({
            ...prev,
            progress: { done: fresh.done, total: fresh.total },
          }));
        const get = <K extends keyof P>(key: K): Promise<P[K]> => {
          const known = fresh.promises.get(key) as Promise<P[K]> | undefined;
          if (known) return known;
          const promise = loaders[key](fresh.context);
          fresh.promises.set(key, promise);
          promise.then(
            (value) =>
              update((prev) => ({
                ...prev,
                parts: { ...prev.parts, [key]: value },
              })),
            (err: unknown) =>
              update((prev) => ({
                ...prev,
                failed: { ...prev.failed, [key]: toError(err) },
              })),
          );
          return promise;
        };
        current = fresh;
        session.current = fresh;
        setState((prev) =>
          prev.loaders === loaders ? prev : emptyState(loaders),
        );
      }
      for (const key of keys) {
        // A failure is kept in the state; nothing else waits on it here.
        current.context.get(key).catch(() => undefined);
      }
    },
    [loaders],
  );

  const initialKey = initial.join(',');
  useEffect(() => {
    request(initialKey.split(',') as (keyof P)[]);
  }, [request, initialKey]);

  useEffect(
    () => () => {
      if (session.current) session.current.active = false;
      session.current = null;
    },
    [],
  );

  const current = state.loaders === loaders ? state : emptyState(loaders);
  return {
    parts: current.parts,
    failed: current.failed,
    progress: current.progress,
    request,
  };
};

/**
 * Asks for the parts the open sections of a book need, as the book says
 * which are open. Returns what to give the book as its `onOpen`.
 */
export const useOpenSections = <Part extends string>(
  needs: (section: string) => readonly Part[],
  request: (parts: readonly Part[]) => void,
): ((sectionIds: string[]) => void) => {
  const [open, setOpen] = useState<readonly string[]>([]);
  const onOpen = useCallback((ids: string[]) => {
    setOpen((prev) => {
      const added = ids.filter((id) => !prev.includes(id));
      return added.length > 0 ? [...prev, ...added] : prev;
    });
  }, []);
  // As parts load, a section can find it needs another.
  const wanted = [...new Set(open.flatMap(needs))].join(',');
  useEffect(() => {
    if (wanted) request(wanted.split(',') as Part[]);
  }, [wanted, request]);
  return onOpen;
};
