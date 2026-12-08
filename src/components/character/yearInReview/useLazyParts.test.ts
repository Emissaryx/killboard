import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { type PartLoaders, useLazyParts } from './useLazyParts';

type Parts = { cover: number; pages: string; broken: number };

const loadersFor = () => {
  const loaders = {
    cover: vi.fn(({ expect: expectSteps, tick }) => {
      expectSteps(1);
      tick();
      return Promise.resolve(3);
    }),
    // A part can wait on another.
    pages: vi.fn(async ({ get }) => `${await get('cover')} pages`),
    broken: vi.fn(() => Promise.reject(new Error('Timed out'))),
  } satisfies PartLoaders<Parts>;
  return loaders;
};

describe('useLazyParts', () => {
  it('loads only the first parts until more are asked for', async () => {
    const loaders = loadersFor();
    const { result } = renderHook(() => useLazyParts(loaders, ['cover']));

    await waitFor(() => expect(result.current.parts.cover).toBe(3));
    expect(result.current.progress).toEqual({ done: 1, total: 1 });
    expect(loaders.pages).not.toHaveBeenCalled();

    act(() => result.current.request(['pages']));
    await waitFor(() => expect(result.current.parts.pages).toBe('3 pages'));
  });

  it('loads each part once, however often it is asked for', async () => {
    const loaders = loadersFor();
    const { result } = renderHook(() => useLazyParts(loaders, ['cover']));

    act(() => result.current.request(['pages', 'cover']));
    act(() => result.current.request(['pages']));
    await waitFor(() => expect(result.current.parts.pages).toBe('3 pages'));
    expect(loaders.cover).toHaveBeenCalledTimes(1);
    expect(loaders.pages).toHaveBeenCalledTimes(1);
  });

  it('keeps why a part failed', async () => {
    const loaders = loadersFor();
    const { result } = renderHook(() => useLazyParts(loaders, ['broken']));

    await waitFor(() =>
      expect(result.current.failed.broken?.message).toBe('Timed out'),
    );
    expect(result.current.parts.broken).toBeUndefined();
  });
});
