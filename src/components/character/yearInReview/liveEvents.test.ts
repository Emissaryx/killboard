import type { ApolloClient } from '@apollo/client';
import { describe, expect, it, vi } from 'vitest';
import { loadLiveEvents } from './liveEvents';

const event = (id: string, startTime: string, endTime: string) => ({
  id,
  name: `Event ${id}`,
  startTime,
  endTime,
});

const EVENTS = [
  event('31', '2026-10-30T00:00:00Z', '2026-11-09T00:00:00Z'),
  event('59', '2026-01-16T00:00:00Z', '2026-01-26T00:00:00Z'),
  // A Weekend Warfront.
  event('10', '2026-06-05T00:00:00Z', '2026-06-08T00:00:00Z'),
  // A weekly event, numbered from 200.
  event('201', '2026-03-02T00:00:00Z', '2026-03-09T00:00:00Z'),
  // Started the year before.
  event('68', '2025-12-20T00:00:00Z', '2026-01-04T00:00:00Z'),
];

type Entry = {
  liveEvent: { id: string };
  lastProgressedAt: string | null;
  stages: { reached: boolean }[];
};

const stages = (...reached: boolean[]) => reached.map((r) => ({ reached: r }));

const fakeClient = (characters: Record<string, Entry[]>) => {
  const query = vi.fn(
    ({ variables }: { variables: { id?: string; from?: string } }) =>
      Promise.resolve({
        data:
          variables.id == null
            ? { liveEvents: EVENTS }
            : {
                me: {
                  character: { liveEvents: characters[variables.id] ?? [] },
                },
              },
      }),
  );
  return { client: { query } as unknown as ApolloClient, query };
};

describe('loadLiveEvents', () => {
  it("lists only the year's own live events, earliest first, without the Weekend Warfronts", async () => {
    const { client, query } = fakeClient({ a: [] });
    const year = await loadLiveEvents(client, 2026, ['a']);

    expect(year.map(({ event: e }) => e.id)).toEqual(['59', '31']);
    expect(query.mock.calls[0][0].variables).toEqual({
      from: '2026-01-01T00:00:00.000Z',
      to: '2027-01-01T00:00:00.000Z',
    });
  });

  it('counts an event completed when its last stage was reached', async () => {
    const { client } = fakeClient({
      a: [
        {
          liveEvent: { id: '59' },
          lastProgressedAt: '2026-01-20T12:00:00Z',
          stages: stages(true, true, true),
        },
        {
          liveEvent: { id: '31' },
          lastProgressedAt: '2026-11-01T12:00:00Z',
          stages: stages(true, false, false),
        },
      ],
      b: [],
    });
    const year = await loadLiveEvents(client, 2026, ['a', 'b']);

    expect(year.map(({ progress }) => progress)).toEqual([
      [{ reached: 3, stages: 3, completed: true }, null],
      [{ reached: 1, stages: 3, completed: false }, null],
    ]);
  });

  it("leaves out progress made in another year's run", async () => {
    const { client } = fakeClient({
      a: [
        {
          liveEvent: { id: '59' },
          lastProgressedAt: '2027-01-18T12:00:00Z',
          stages: stages(true, true),
        },
        {
          liveEvent: { id: '31' },
          lastProgressedAt: null,
          stages: stages(false),
        },
      ],
    });
    const year = await loadLiveEvents(client, 2026, ['a']);

    expect(year.map(({ progress }) => progress)).toEqual([[null], [null]]);
  });

  it('asks about every character, a few at a time', async () => {
    const ids = ['a', 'b', 'c', 'd', 'e', 'f'];
    const { client, query } = fakeClient({});
    const year = await loadLiveEvents(client, 2026, ids);

    expect(query).toHaveBeenCalledTimes(1 + ids.length);
    expect(year[0].progress).toHaveLength(ids.length);
  });
});
