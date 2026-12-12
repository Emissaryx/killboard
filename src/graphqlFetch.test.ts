import { describe, expect, it, vi } from 'vitest';
import { graphqlFetch } from './graphqlFetch';

describe('graphqlFetch', () => {
  it('composes Apollo cancellation with its timeout signal', async () => {
    const controller = new AbortController();
    const mockFetch = vi.fn().mockResolvedValue(new Response('{}'));
    vi.stubGlobal('fetch', mockFetch);

    await graphqlFetch('/api/graphql', { signal: controller.signal });

    const requestSignal = mockFetch.mock.calls[0][1].signal as AbortSignal;
    expect(requestSignal).not.toBe(controller.signal);
    expect(requestSignal.aborted).toBe(false);
    controller.abort();
    expect(requestSignal.aborted).toBe(true);
    vi.unstubAllGlobals();
  });
});
