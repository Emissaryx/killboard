import { describe, expect, it, vi } from 'vitest';
import type { PartContext, PartLoaders } from './useLazyParts';
import {
  KEEP_PARTS_MS,
  type KeptPart,
  type PartStore,
  keptLoaders,
} from './yearInReviewCache';

type Parts = {
  cover: { kills: number };
  months: (number[] | null)[];
  story: { at: Date } | null;
};

const memoryStore = () => {
  const parts = new Map<string, KeptPart>();
  const store: PartStore = {
    get: (key) => Promise.resolve(parts.get(key)),
    set: (key, part) => {
      parts.set(key, part);
      return Promise.resolve();
    },
  };
  return { parts, store };
};

const context = {
  get: () => Promise.reject(new Error('Not used')),
  expect: () => undefined,
  tick: () => undefined,
} as PartContext<Parts>;

const loadersOf = (months: (number[] | null)[]) => {
  const loaders = {
    cover: vi.fn(() => Promise.resolve({ kills: 3 })),
    months: vi.fn(() => Promise.resolve(months)),
    story: vi.fn(() => Promise.resolve(null)),
  };
  return loaders as typeof loaders & PartLoaders<Parts>;
};

describe('keptLoaders', () => {
  it('reads a part kept recently instead of loading it again', async () => {
    const { store } = memoryStore();
    let time = 1_000;
    const now = () => time;
    const first = loadersOf([[1, 2]]);
    expect(
      await keptLoaders(first, { key: 'a', store, now }).cover(context),
    ).toEqual({ kills: 3 });

    time += KEEP_PARTS_MS - 1;
    const second = loadersOf([[1, 2]]);
    expect(
      await keptLoaders(second, { key: 'a', store, now }).cover(context),
    ).toEqual({ kills: 3 });
    expect(second.cover).not.toHaveBeenCalled();
  });

  it('loads a part again once it is old', async () => {
    const { store } = memoryStore();
    let time = 1_000;
    const now = () => time;
    await keptLoaders(loadersOf([]), { key: 'a', store, now }).cover(context);

    time += KEEP_PARTS_MS;
    const later = loadersOf([]);
    await keptLoaders(later, { key: 'a', store, now }).cover(context);
    expect(later.cover).toHaveBeenCalledOnce();
  });

  it('keeps each book apart', async () => {
    const { store } = memoryStore();
    await keptLoaders(loadersOf([]), { key: 'a', store }).cover(context);

    const other = loadersOf([]);
    await keptLoaders(other, { key: 'b', store }).cover(context);
    expect(other.cover).toHaveBeenCalledOnce();
  });

  it('keeps only parts loaded in full', async () => {
    const { parts, store } = memoryStore();
    const loaders = keptLoaders(loadersOf([[1], null]), { key: 'a', store });
    await loaders.months(context);
    await loaders.story(context);
    expect(parts.size).toBe(0);

    await keptLoaders(loadersOf([[1], [2]]), { key: 'a', store }).months(
      context,
    );
    expect(parts.size).toBe(1);
  });

  it('asks the book whether a part is complete', async () => {
    const { parts, store } = memoryStore();
    await keptLoaders(loadersOf([]), {
      key: 'a',
      store,
      complete: { cover: (cover) => cover.kills > 5 },
    }).cover(context);
    expect(parts.size).toBe(0);
  });

  it('loads every part where nothing can be kept', async () => {
    const loaders = loadersOf([]);
    // jsdom has no IndexedDB, as some private windows do not.
    const kept = keptLoaders(loaders, { key: 'a' });
    await kept.cover(context);
    await kept.cover(context);
    expect(loaders.cover).toHaveBeenCalledTimes(2);
  });
});
