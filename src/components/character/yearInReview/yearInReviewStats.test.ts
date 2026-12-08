import { describe, expect, it } from 'vitest';
import { Career } from '@/__generated__/graphql';
import {
  type YearInReviewInstanceRun,
  type YearInReviewScenario,
  type YearInReviewScenarioEntry,
  addBattleTotals,
  addHourOfWeek,
  emptyBattleTotals,
  groupDungeonVisits,
  localHoursFromHourOfWeek,
  offsetCursor,
  peakIndex,
  rankBy,
  roleFocus,
  roleFocusOf,
  samplePageIndexes,
  scaleToTotal,
  summarizeInstanceRuns,
  summarizeScenarios,
} from './yearInReviewStats';

const me = { id: '1', name: 'Me', career: Career.Choppa };
const buddy = { id: '2', name: 'Buddy', career: Career.Shaman };
const foeA = { id: '10', name: 'Foe A', career: Career.Slayer };

describe('offsetCursor', () => {
  it('has no cursor for the first page', () => {
    expect(offsetCursor(0)).toBeUndefined();
  });

  it('encodes the index of the last element on the previous page', () => {
    expect(atob(offsetCursor(1) ?? '')).toBe('49');
    expect(atob(offsetCursor(3) ?? '')).toBe('149');
  });
});

describe('samplePageIndexes', () => {
  it('returns every page when within the limit', () => {
    expect(samplePageIndexes(120, 10)).toEqual([0, 1, 2]);
    expect(samplePageIndexes(0, 10)).toEqual([]);
  });

  it('spreads a limited number of pages evenly over the list', () => {
    const pages = samplePageIndexes(50 * 100, 4);
    expect(pages).toEqual([0, 25, 50, 75]);
  });
});

describe('rankBy', () => {
  it('counts by key, sorts descending and limits the result', () => {
    const ranked = rankBy(['a', 'b', 'a', 'c', 'a', 'b'], (x) => x, 2);
    expect(ranked).toEqual([
      { item: 'a', count: 3 },
      { item: 'b', count: 2 },
    ]);
  });

  it('skips missing keys', () => {
    expect(rankBy([null, 'a'], (x) => x, 5)).toEqual([{ item: 'a', count: 1 }]);
  });
});

const utc = (date: Date) => ({
  hour: date.getUTCHours(),
  day: date.getUTCDay(),
});

const twoHoursEast = (date: Date) =>
  utc(new Date(date.getTime() + 2 * 3_600_000));

describe('addHourOfWeek', () => {
  it('adds kills and deaths hour by hour over the whole week', () => {
    const kills = [2, 0, 1];
    const deaths = [1, 3];
    const total = addHourOfWeek(kills, deaths);
    expect(total).toHaveLength(168);
    expect(total.slice(0, 4)).toEqual([3, 3, 1, 0]);
  });
});

describe('localHoursFromHourOfWeek', () => {
  it('reads index day * 24 + hour with Sunday first', () => {
    const histogram = Array.from({ length: 168 }, () => 0);
    histogram[20] = 3;
    histogram[2 * 24 + 5] = 2;
    const { hours, weekdays } = localHoursFromHourOfWeek(histogram, 2026, utc);
    expect(hours[20]).toBe(3);
    expect(hours[5]).toBe(2);
    expect(weekdays).toEqual([3, 0, 2, 0, 0, 0, 0]);
  });

  it('moves late hours into the next local day', () => {
    const histogram = Array.from({ length: 168 }, () => 0);
    histogram[23] = 1;
    histogram[6 * 24 + 23] = 4;
    const { hours, weekdays } = localHoursFromHourOfWeek(
      histogram,
      2026,
      twoHoursEast,
    );
    expect(hours[1]).toBe(5);
    // Sunday 23:00 UTC is Monday; Saturday 23:00 UTC is Sunday
    expect(weekdays).toEqual([4, 1, 0, 0, 0, 0, 0]);
  });
});

const scoreboardEntry = (
  character: typeof me,
  team: number,
  kills: number,
  role: {
    damage?: number;
    healingOthers?: number;
    protectionOthers?: number;
  } = {},
): YearInReviewScenarioEntry => ({
  team,
  kills,
  deaths: 1,
  deathBlows: 1,
  damage: role.damage ?? 1000,
  healing: 10,
  healingOthers: role.healingOthers ?? 0,
  healingSelf: 10,
  protection: 5,
  protectionOthers: role.protectionOthers ?? 0,
  damageReceived: 500,
  resurrectionsDone: 1,
  medals: 2,
  character,
});

const scenario = (
  id: string,
  name: string,
  winner: number | null,
  myKills: number,
): YearInReviewScenario => ({
  id,
  scenarioId: name === 'Gates of Ekrund' ? '2000' : null,
  name,
  startTime: '2026-05-01T10:00:00Z',
  endTime: '2026-05-01T10:15:00Z',
  winner,
  entries: [
    scoreboardEntry(me, 1, myKills),
    scoreboardEntry(buddy, 1, 3),
    scoreboardEntry(foeA, 0, 4),
  ],
});

describe('summarizeScenarios', () => {
  it('totals personal scoreboard numbers and win rate', () => {
    const stats = summarizeScenarios(
      [
        scenario('a', 'Gates of Ekrund', 1, 10),
        scenario('b', 'Gates of Ekrund', 0, 25),
        scenario('c', 'Mourkain Temple', null, 5),
      ],
      me.id,
    );
    expect(stats.played).toBe(3);
    expect(stats.decided).toBe(2);
    expect(stats.won).toBe(1);
    expect(stats.kills).toBe(40);
    expect(stats.damage).toBe(3000);
    expect(stats.medals).toBe(6);
    expect(stats.secondsPlayed).toBe(45 * 60);
    expect(stats.hours.reduce((a, b) => a + b, 0)).toBe(3);
    expect(stats.weekdays.reduce((a, b) => a + b, 0)).toBe(3);
    expect(stats.favourite[0]).toEqual({
      item: { id: '2000', name: 'Gates of Ekrund' },
      count: 2,
    });
    expect(stats.topAllies).toEqual([{ item: buddy, count: 3 }]);
  });

  it('ignores scenarios the character was not in', () => {
    const other: YearInReviewScenario = {
      ...scenario('x', 'Other', 0, 1),
      entries: [scoreboardEntry(buddy, 0, 1)],
    };
    expect(summarizeScenarios([other], me.id).played).toBe(0);
  });
});

describe('role statistics', () => {
  const healer = { id: '1', name: 'Me', career: Career.RunePriest };
  const ally = { id: '2', name: 'Ally', career: Career.WarriorPriest };
  const enemy = { id: '10', name: 'Enemy', career: Career.Shaman };
  const game = (
    id: string,
    mine: number,
    allyHealing: number,
    enemyHealing: number,
  ): YearInReviewScenario => ({
    id,
    scenarioId: '2106',
    name: 'Battle for Praag',
    startTime: '2026-05-01T10:00:00Z',
    endTime: '2026-05-01T10:15:00Z',
    winner: 0,
    entries: [
      scoreboardEntry(healer, 0, 0, { damage: 100, healingOthers: mine }),
      scoreboardEntry(ally, 0, 0, { damage: 100, healingOthers: allyHealing }),
      scoreboardEntry(enemy, 1, 0, {
        damage: 100,
        healingOthers: enemyHealing,
      }),
    ],
  });

  it('compares the character with their own side and the best enemy', () => {
    const stats = summarizeScenarios(
      [game('a', 300, 100, 200), game('b', 100, 300, 50), game('c', 50, 0, 0)],
      healer.id,
    );
    const healing = stats.roles.healingOthers;
    expect(healing.total).toBe(450);
    expect(healing.teamTotal).toBe(850);
    expect(healing.topOnTeam).toBe(2);
    expect(healing.contested).toBe(2);
    expect(healing.beatEnemyBest).toBe(2);
    expect(healing.best?.scenario.id).toBe('a');
    expect(stats.resurrections).toBe(3);
  });

  it('reads what a character mostly did from any totals, such as the whole year', () => {
    const totals = { damage: 100, healingOthers: 300, protectionOthers: 0 };
    expect(roleFocusOf(Career.RunePriest, totals)).toBe('healer');
    expect(roleFocusOf(Career.Sorcerer, totals)).toBe('damage');
    expect(
      roleFocusOf(Career.IronBreaker, { ...totals, protectionOthers: 200 }),
    ).toBe('tank');
    expect(
      roleFocusOf(Career.RunePriest, { ...totals, healingOthers: 50 }),
    ).toBe('damage');
    expect(roleFocusOf(null, totals)).toBe('damage');
  });

  it('only treats healers and tanks as such when their numbers show it', () => {
    const healing = summarizeScenarios([game('a', 300, 0, 0)], healer.id);
    expect(healing.career).toBe(Career.RunePriest);
    expect(roleFocus(healing)).toBe('healer');

    const damageSpec = summarizeScenarios([game('a', 50, 0, 0)], healer.id);
    expect(roleFocus(damageSpec)).toBe('damage');

    expect(roleFocus({ ...healing, career: Career.Choppa })).toBe('damage');
    expect(roleFocus({ ...healing, career: null })).toBe('damage');

    const guarding = summarizeScenarios(
      [
        {
          ...game('t', 0, 0, 0),
          entries: [
            scoreboardEntry(healer, 0, 0, {
              damage: 100,
              protectionOthers: 400,
            }),
          ],
        },
      ],
      healer.id,
    );
    expect(roleFocus({ ...guarding, career: Career.BlackOrc })).toBe('tank');
    expect(roleFocus({ ...damageSpec, career: Career.BlackOrc })).toBe(
      'damage',
    );
  });
});

describe('peakIndex', () => {
  it('returns the index of the largest non-zero value', () => {
    expect(peakIndex([0, 3, 7, 7, 1])).toBe(2);
    expect(peakIndex([0, 0])).toBeNull();
  });
});

describe('scaleToTotal', () => {
  it('scales a sampled count back up to the full total', () => {
    expect(scaleToTotal(10, 100, 1000)).toBe(100);
    expect(scaleToTotal(1, 0, 1000)).toBe(0);
  });
});

describe('addBattleTotals', () => {
  it('adds RvR and scenario totals field by field', () => {
    const rvr = { ...emptyBattleTotals(), skirmishes: 3, damage: 100 };
    const scenarios = { ...emptyBattleTotals(), skirmishes: 2, damage: 50 };
    expect(addBattleTotals(rvr, scenarios)).toMatchObject({
      skirmishes: 5,
      damage: 150,
      healingOthers: 0,
    });
  });
});

const instanceRun = (
  overrides: Partial<YearInReviewInstanceRun>,
): YearInReviewInstanceRun => ({
  id: 'run',
  instanceId: '196',
  instanceName: 'A dungeon',
  start: '2026-03-01T20:00:00Z',
  end: '2026-03-01T20:30:00Z',
  completed: false,
  encounters: [],
  deaths: 0,
  ...overrides,
});

const boss = (encounterId: string, name: string, completed = true) => ({
  encounterId,
  name,
  completed,
});

/** Minutes after 20:00 on the day the test runs happen. */
const at = (minutes: number) =>
  new Date(Date.UTC(2026, 2, 1, 20, minutes)).toISOString();

/** One wing of a dungeon, `minutes` after 20:00 for `length` minutes. */
const wing = (
  id: string,
  instanceId: string,
  minutes: number,
  length: number,
  completed = true,
): YearInReviewInstanceRun =>
  instanceRun({
    id,
    instanceId,
    instanceName: `Instance ${instanceId}`,
    start: at(minutes),
    end: at(minutes + length),
    completed,
  });

describe('summarizeInstanceRuns', () => {
  it('counts clears, bosses, time inside and deaths', () => {
    const stats = summarizeInstanceRuns([
      instanceRun({
        id: 'a',
        completed: true,
        encounters: [boss('1', 'Borzar'), boss('2', 'Ghalmar')],
        deaths: 2,
      }),
      instanceRun({
        id: 'b',
        encounters: [boss('1', 'Borzar'), boss('2', 'Ghalmar', false)],
        deaths: 1,
      }),
    ]);
    expect(stats).toMatchObject({
      runs: 2,
      cleared: 1,
      bossesDefeated: 3,
      distinctBosses: 2,
      secondsInside: 3600,
      deaths: 3,
    });
    expect(stats.topBosses[0]).toEqual({ item: 'Borzar', count: 2 });
    expect(stats.fastestClears.map((visit) => visit.run.id)).toEqual(['a']);
  });

  it('joins the wings of one dungeon into a single visit', () => {
    const stats = summarizeInstanceRuns([
      wing('s1', '155', 0, 10),
      wing('s2', '156', 6, 10),
      wing('s3', '173', 12, 11),
    ]);
    expect(stats).toMatchObject({
      runs: 1,
      cleared: 1,
      secondsInside: 23 * 60,
    });
    expect(stats.favourite[0]).toEqual({
      item: { id: 'sacellum', name: 'Sacellum' },
      count: 1,
    });
    expect(stats.fastestClears[0]).toMatchObject({
      dungeon: { name: 'Sacellum' },
      seconds: 23 * 60,
    });
  });

  it('only counts a whole dungeon as cleared once every wing is', () => {
    const stats = summarizeInstanceRuns([
      // The Gunbad wing alone is no full clear.
      wing('g65', '65', 0, 2),
      // The Bastion Stair spans its boss rooms and never completes itself.
      wing('b160', '160', 100, 150, false),
      wing('b163', '163', 110, 5),
      wing('b164', '164', 140, 20),
      wing('b166', '166', 170, 10),
      wing('b165', '165', 190, 5),
    ]);
    expect(stats).toMatchObject({ runs: 2, cleared: 1 });
    expect(stats.fastestClears).toHaveLength(1);
    expect(stats.fastestClears[0]).toMatchObject({
      dungeon: { name: 'Bastion Stair' },
      run: { id: 'b160' },
      seconds: 150 * 60,
    });
  });

  it('starts a new visit after a full clear or a long break', () => {
    const visits = groupDungeonVisits([
      wing('a1', '155', 0, 10),
      wing('a2', '156', 10, 10),
      wing('a3', '173', 20, 10),
      wing('b1', '155', 35, 10),
      wing('c1', '156', 200, 10),
    ]);
    expect(visits.map((visit) => visit.segments.map((r) => r.id))).toEqual([
      ['a1', 'a2', 'a3'],
      ['b1'],
      ['c1'],
    ]);
  });

  it('keeps the fastest clear of each dungeon, most cleared first', () => {
    const stats = summarizeInstanceRuns([
      instanceRun({ id: 'slow', completed: true }),
      instanceRun({
        id: 'quick',
        completed: true,
        start: '2026-03-02T20:00:00Z',
        end: '2026-03-02T20:10:00Z',
      }),
      wing('s1', '155', 0, 10),
      wing('s2', '156', 10, 10),
      wing('s3', '173', 20, 10),
    ]);
    expect(
      stats.fastestClears.map((visit) => [visit.run.id, visit.seconds]),
    ).toEqual([
      ['quick', 600],
      ['s1', 1800],
    ]);
  });

  it("counts the Lost Vale as cleared once N'Kari falls", () => {
    const stats = summarizeInstanceRuns([
      instanceRun({ instanceId: '260', encounters: [boss('7', "N'Kari")] }),
      instanceRun({ instanceId: '260', encounters: [boss('5', 'Sarthain')] }),
    ]);
    expect(stats.cleared).toBe(1);
  });
});
