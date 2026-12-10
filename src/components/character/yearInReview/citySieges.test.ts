import type { ApolloClient } from '@apollo/client';
import { describe, expect, it, vi } from 'vitest';
import { Career } from '@/__generated__/graphql';
import { type SiegeRecord, citySiegeYear, loadCitySieges } from './citySieges';

const entry = (
  id: string,
  team: number,
  deeds: { kills?: number; damage?: number; healing?: number } = {},
) => ({
  team,
  kills: deeds.kills ?? 0,
  deaths: 1,
  damage: deeds.damage ?? 0,
  healing: deeds.healing ?? 0,
  protection: 0,
  character: { id, name: `Player ${id}`, career: Career.Archmage },
});

const siege = (
  id: string,
  city: string,
  winner: number,
  entries: SiegeRecord['scoreboardEntries'],
): SiegeRecord => ({
  id,
  startTime: '2026-12-06T20:00:00Z',
  winner,
  scenario: { name: city },
  scoreboardEntries: entries,
});

describe('citySiegeYear', () => {
  it('counts the sieges fought, won and lost, and in which cities', () => {
    const year = citySiegeYear(
      [
        siege('a', 'Altdorf', 0, [entry('me', 0, { damage: 5 })]),
        siege('b', 'The Inevitable City', 0, [entry('me', 1, { damage: 5 })]),
        siege('c', 'Altdorf', 1, [entry('me', 1, { damage: 5 })]),
      ],
      ['me'],
    );

    expect(year).toMatchObject({
      fought: 3,
      won: 2,
      lost: 1,
      cities: [
        { name: 'Altdorf', count: 2 },
        { name: 'The Inevitable City', count: 1 },
      ],
    });
  });

  it('finds the siege they placed best on their side in, by any deed', () => {
    const year = citySiegeYear(
      [
        // Second for damage, in a defeat too.
        siege('a', 'Altdorf', 1, [
          entry('me', 0, { damage: 50 }),
          entry('x', 0, { damage: 90 }),
        ]),
        // Top healer on their side; the other side's healer doesn't count.
        siege('b', 'The Inevitable City', 1, [
          entry('me', 0, { healing: 40, kills: 7 }),
          entry('y', 0, { healing: 10 }),
          entry('z', 1, { healing: 900 }),
        ]),
      ],
      ['me'],
    );

    expect(year?.finest).toMatchObject({
      id: 'b',
      city: 'The Inevitable City',
      won: false,
      deed: 'healing',
      value: 40,
      rank: 1,
      side: 2,
      kills: 7,
    });
  });

  it('prefers a victory to a better place in a defeat', () => {
    const year = citySiegeYear(
      [
        // Top for damage, but lost.
        siege('a', 'Altdorf', 1, [
          entry('me', 0, { damage: 90 }),
          entry('x', 0, { damage: 10 }),
        ]),
        // Only second for damage, but won.
        siege('b', 'Altdorf', 0, [
          entry('me', 0, { damage: 50 }),
          entry('x', 0, { damage: 70 }),
        ]),
      ],
      ['me'],
    );

    expect(year?.finest).toMatchObject({ id: 'b', won: true, rank: 2 });
  });

  it('gives nothing for a year without a siege', () => {
    expect(
      citySiegeYear([siege('a', 'Altdorf', 0, [entry('x', 0)])], ['me']),
    ).toBeNull();
  });
});

describe('loadCitySieges', () => {
  it('asks only for city sieges in that year with the characters in them, page by page', async () => {
    const query = vi
      .fn()
      .mockResolvedValueOnce({
        data: {
          scenarios: {
            pageInfo: { hasNextPage: true, endCursor: 'next' },
            nodes: [siege('a', 'Altdorf', 0, [entry('me', 0)])],
          },
        },
      })
      .mockResolvedValueOnce({
        data: {
          scenarios: {
            pageInfo: { hasNextPage: false, endCursor: null },
            nodes: [siege('b', 'Altdorf', 1, [entry('me', 0)])],
          },
        },
      });
    const client = { query } as unknown as ApolloClient;

    const year = await loadCitySieges(client, 2026, ['me']);

    expect(year?.fought).toBe(2);
    expect(query).toHaveBeenCalledTimes(2);
    expect(query.mock.calls[0][0].variables.where).toEqual({
      queueType: { eq: 4 },
      startTime: {
        gte: '2026-01-01T00:00:00.000Z',
        lt: '2027-01-01T00:00:00.000Z',
      },
      scoreboardEntries: { some: { characterId: { in: ['me'] } } },
    });
    expect(query.mock.calls[1][0].variables.after).toBe('next');
  });
});
