import type { ApolloClient } from '@apollo/client';
import { describe, expect, it, vi } from 'vitest';
import { Career } from '@/__generated__/graphql';
import {
  loadBattleMonths,
  loadScenarioGames,
  withDeadline,
  withRetry,
} from './useCharacterYearInReview';

describe('withRetry', () => {
  it('tries a failed query again', async () => {
    const task = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error('Unexpected Execution Error'))
      .mockResolvedValueOnce('page');
    await expect(withRetry(task)).resolves.toBe('page');
    expect(task).toHaveBeenCalledTimes(2);
  });

  it('gives up after the last attempt', async () => {
    const task = vi
      .fn<() => Promise<string>>()
      .mockRejectedValue(new Error('timeout'));
    await expect(withRetry(task)).rejects.toThrow('timeout');
    expect(task).toHaveBeenCalledTimes(2);
  });
});

describe('withDeadline', () => {
  it('passes the value on when it comes in time', async () => {
    await expect(withDeadline(Promise.resolve('totals'), 1000)).resolves.toBe(
      'totals',
    );
  });

  it('gives null for a failure', async () => {
    await expect(
      withDeadline(Promise.reject(new Error('timeout')), 1000),
    ).resolves.toBeNull();
  });

  it('gives null once the deadline passes', async () => {
    vi.useFakeTimers();
    try {
      const late = withDeadline(new Promise<string>(() => {}), 1000);
      vi.advanceTimersByTime(1000);
      await expect(late).resolves.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});

const clientAnswering = (data: unknown) => {
  const query = vi.fn().mockResolvedValue({ data });
  return { client: { query } as unknown as ApolloClient, query };
};

const totals = (skirmishes: number, damage: number) => ({
  skirmishes,
  kills: 1,
  deathBlows: 0,
  deaths: 0,
  damage,
  healingSelf: 0,
  healingOthers: 0,
  protectionOthers: 0,
  damageReceived: 0,
  resurrectionsDone: 0,
});

describe('loadBattleMonths', () => {
  it('adds the months up, and counts the battles joined in each', async () => {
    const { client, query } = clientAnswering({
      character: {
        id: '1',
        skirmishMonths: [
          {
            month: '2026-01-01T00:00:00Z',
            rvr: totals(3, 100),
            scenarios: totals(2, 50),
          },
          {
            month: '2026-12-01T00:00:00Z',
            rvr: totals(1, 10),
            scenarios: totals(0, 0),
          },
        ],
      },
    });

    const { battle, months } = await loadBattleMonths(client, '1', 2026);

    expect(query.mock.calls[0][0].variables).toEqual({
      characterId: '1',
      from: '2026-01-01T00:00:00.000Z',
      to: '2027-01-01T00:00:00.000Z',
    });
    expect(months).toEqual([5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]);
    expect(battle.rvr).toMatchObject({ skirmishes: 4, kills: 2, damage: 110 });
    expect(battle.scenarios).toMatchObject({ skirmishes: 2, damage: 50 });
  });

  it('has no battles for a year without any', async () => {
    const { client } = clientAnswering({
      character: { id: '1', skirmishMonths: [] },
    });

    const { battle, months } = await loadBattleMonths(client, '1', 2026);

    expect(months.every((count) => count === 0)).toBe(true);
    expect(battle.rvr.skirmishes).toBe(0);
  });

  it('fails when the character is not found', async () => {
    const { client } = clientAnswering({ character: null });
    await expect(loadBattleMonths(client, '1', 2026)).rejects.toThrow();
  });
});

describe('loadScenarioGames', () => {
  const me = { id: '1', name: 'Me', career: Career.Zealot };
  const side = { teamTotal: 300, teamBest: 200, enemyBest: 250 };

  it('gives each game the character’s own row and how both sides did', async () => {
    const { client } = clientAnswering({
      character: {
        id: '1',
        scenarioGames: {
          games: [
            {
              scenario: {
                id: 'g1',
                startTime: '2026-05-01T18:00:00Z',
                endTime: '2026-05-01T18:15:00Z',
                winner: 0,
                scenario: { id: '2000', name: 'Gates of Ekrund' },
              },
              entry: {
                team: 0,
                kills: 4,
                deaths: 1,
                deathBlows: 2,
                damage: 100,
                healing: 900,
                healingOthers: 800,
                healingSelf: 100,
                protection: 0,
                protectionOthers: 0,
                damageReceived: 50,
                resurrectionsDone: 1,
                medals: 3,
                character: me,
              },
              damage: side,
              healingOthers: side,
              protectionOthers: side,
              deathBlows: side,
            },
          ],
          allies: [
            {
              count: 2,
              character: { id: '2', name: 'Friend', career: Career.Magus },
            },
            // Deleted since.
            { count: 1, character: null },
          ],
        },
      },
    });

    const { games, allies } = await loadScenarioGames(client, '1', 2026);

    expect(games).toEqual([
      {
        id: 'g1',
        scenarioId: '2000',
        name: 'Gates of Ekrund',
        startTime: '2026-05-01T18:00:00Z',
        endTime: '2026-05-01T18:15:00Z',
        winner: 0,
        entry: expect.objectContaining({
          team: 0,
          healingOthers: 800,
          medals: 3,
          character: me,
        }),
        sides: {
          damage: side,
          healingOthers: side,
          protectionOthers: side,
          deathBlows: side,
        },
      },
    ]);
    expect(allies).toEqual([
      { item: { id: '2', name: 'Friend', career: Career.Magus }, count: 2 },
    ]);
  });
});
