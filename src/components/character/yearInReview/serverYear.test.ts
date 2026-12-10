import type { ApolloClient } from '@apollo/client';
import { describe, expect, it, vi } from 'vitest';
import { loadServerYear } from './serverYear';

type Range = { gte: string; lt: string };
type Variables = Record<string, unknown> & { from?: string; to?: string };

const fakeClient = () => {
  const query = vi.fn(({ variables }: { variables: Variables }) =>
    Promise.resolve({
      data: variables.from
        ? { killsSeries: [{ total: 600 }, { total: 400 }] }
        : {
            scenarios: { totalCount: 30 },
            instanceRuns: { totalCount: 7 },
          },
    }),
  );
  return { client: { query } as unknown as ApolloClient, query };
};

describe('loadServerYear', () => {
  it('adds up the kills of each hour of each month, with the scenarios and dungeon runs', async () => {
    const { client } = fakeClient();

    expect(await loadServerYear(client, 2026)).toEqual({
      kills: 12_000,
      scenarios: 30,
      dungeonRuns: 7,
    });
  });

  it('counts only that year, however long after it is read', async () => {
    const { client, query } = fakeClient();
    await loadServerYear(client, 2026);

    const months: Range[] = query.mock.calls.flatMap(([{ variables }]) =>
      variables.from && variables.to
        ? [{ gte: variables.from, lt: variables.to }]
        : [],
    );
    const ranges: Range[] = query.mock.calls.flatMap(([{ variables }]) =>
      variables.from
        ? []
        : [
            (variables.scenarios as { startTime: Range }).startTime,
            (variables.runs as { start: Range }).start,
          ],
    );
    expect(months).toHaveLength(12);
    expect(ranges).toHaveLength(2);
    for (const { gte, lt } of [...months, ...ranges]) {
      expect(gte >= '2026-01-01T00:00:00.000Z').toBe(true);
      expect(lt <= '2027-01-01T00:00:00.000Z').toBe(true);
    }
    // The months cover the whole year, end to end.
    expect(months[0].gte).toBe('2026-01-01T00:00:00.000Z');
    expect(months[11].lt).toBe('2027-01-01T00:00:00.000Z');
    for (let i = 1; i < 12; i += 1) {
      expect(months[i].gte).toBe(months[i - 1].lt);
    }
  });

  it('leaves the parts of a dungeon out of the dungeon runs', async () => {
    const { client, query } = fakeClient();
    await loadServerYear(client, 2026);

    type Runs = { completed: unknown; instanceId: { nin: string[] } };
    const runs = query.mock.calls.flatMap(([{ variables }]) =>
      variables.runs ? [variables.runs as unknown as Runs] : [],
    );
    expect(runs).toHaveLength(1);
    expect(runs[0].completed).toEqual({ eq: true });
    // Gunbad's Squig Boss and Barracks, Bastion Stair's Thar'Ignan, and the
    // earlier Altdorf Sewers and Sacellum wings.
    for (const id of ['65', '66', '163', '152', '153', '155', '156']) {
      expect(runs[0].instanceId.nin).toContain(id);
    }
    // Gunbad, Bastion Stair, and the last Altdorf Sewers and Sacellum wings.
    for (const id of ['60', '160', '169', '173']) {
      expect(runs[0].instanceId.nin).not.toContain(id);
    }
  });
});
