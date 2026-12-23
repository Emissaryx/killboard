import { describe, expect, it } from 'vitest';
import { Career } from '@/__generated__/graphql';
import {
  type AccountCharacterYear,
  accountDungeons,
  deedRanking,
  mergeRanked,
  scenarioDeeds,
  scenarioSides,
  summarizeAccountYear,
  uncountedDeeds,
} from './accountYearInReviewStats';
import {
  type YearInReviewInstanceRun,
  type YearInReviewScenario,
  type YearInReviewScenarioEntry,
  emptyBattleTotals,
} from './yearInReviewStats';
import { gameFromScoreboard } from './testScenarioGames';

const year = (
  id: string,
  overrides: Partial<Omit<AccountCharacterYear, 'character'>> & {
    rvrSkirmishes?: number;
    scenarioSkirmishes?: number;
    damage?: number;
    healing?: number;
  } = {},
): AccountCharacterYear => {
  const {
    rvrSkirmishes = 0,
    scenarioSkirmishes = 0,
    damage = 0,
    healing = 0,
    ...rest
  } = overrides;
  return {
    character: {
      id,
      name: `C${id}`,
      career: Career.Sorcerer,
      level: 40,
      renownRank: 80,
    },
    kills: 0,
    soloKills: 0,
    deaths: 0,
    scenarios: 0,
    battle: {
      rvr: {
        ...emptyBattleTotals(),
        skirmishes: rvrSkirmishes,
        damage,
        healingOthers: healing,
      },
      scenarios: { ...emptyBattleTotals(), skirmishes: scenarioSkirmishes },
    },
    monthlyBattles: Array.from({ length: 12 }, () => 0),
    victimCareers: [],
    zones: [],
    deathZones: [],
    hourOfWeek: [],
    scenarioGames: { games: [], allies: [] },
    dungeonRuns: { runs: [], totalRuns: 0 },
    ...rest,
  };
};

const months = (value: number) => Array.from({ length: 12 }, () => value);

const hours = (at: number) =>
  Array.from({ length: 168 }, (_, i) => (i === at ? 2 : 0));

describe('deedRanking', () => {
  it('ranks the characters by a deed over RvR and scenarios, leaving out those without it', () => {
    const busy = year('1', { healing: 100 });
    const healer = year('2', { healing: 50 });
    if (healer.battle) healer.battle.scenarios.healingOthers = 200;
    const none = year('3');
    const unknown = year('4', { battle: null });
    expect(
      deedRanking([busy, healer, none, unknown], 'healingOthers').map(
        ({ year: entry, value }) => [entry.character.id, value],
      ),
    ).toEqual([
      ['2', 250],
      ['1', 100],
    ]);
  });
});

describe('uncountedDeeds', () => {
  it('names the characters whose battles could not be counted', () => {
    const counted = year('1', { healing: 100 });
    const unknown = year('2', { battle: null });
    expect(
      uncountedDeeds([counted, unknown]).map(({ character }) => character.id),
    ).toEqual(['2']);
  });
});

const row = (
  characterId: string,
  team: number,
  healingOthers: number,
  { career = Career.Zealot, damage = 0, protection = 0 } = {},
): YearInReviewScenarioEntry => ({
  team,
  kills: 0,
  deaths: 0,
  deathBlows: 0,
  damage,
  healing: healingOthers,
  healingOthers,
  healingSelf: 0,
  protection,
  protectionOthers: protection,
  damageReceived: 0,
  resurrectionsDone: 0,
  medals: 0,
  character: { id: characterId, name: characterId, career },
});

/** One of the character's scenarios, from its whole scoreboard. */
const game = (
  id: string,
  name: string,
  winner: number | null,
  entries: YearInReviewScenarioEntry[],
  characterId = 'me',
): YearInReviewScenario =>
  gameFromScoreboard(
    {
      id,
      scenarioId: null,
      name,
      startTime: '2026-05-01T18:00:00Z',
      endTime: '2026-05-01T18:15:00Z',
      winner,
    },
    entries,
    characterId,
  );

/** The character's games, from their whole scoreboards. */
const games = (...scoreboards: YearInReviewScenarioEntry[][]) =>
  scoreboards.map((entries, index) =>
    game(String(index), 'Gates of Ekrund', 0, entries),
  );

/** A scoreboard where the character damaged the most, and healed some. */
const damaging = (career: Career): YearInReviewScenarioEntry[] => [
  row('me', 0, 100, { career, damage: 900 }),
  row('a', 0, 0, { damage: 500 }),
];

/** A scoreboard where the character guarded the most, but damaged more. */
const guarding = (career: Career): YearInReviewScenarioEntry[] => [
  row('me', 0, 0, { career, protection: 500, damage: 900 }),
  row('a', 0, 0, { protection: 100 }),
];

const entry = (id: string, team: number, healingOthers: number) =>
  row(id, team, healingOthers);

describe('scenarioDeeds', () => {
  it('lists the character’s best games for each deed, most first', () => {
    const deeds = scenarioDeeds([
      game('1', 'Gates of Ekrund', 0, [
        entry('me', 0, 200),
        entry('a', 1, 900),
      ]),
      game('2', 'Mourkain Temple', 0, [entry('me', 0, 0), entry('a', 1, 50)]),
      game('3', 'Battle for Praag', 1, [
        entry('me', 1, 500),
        entry('a', 0, 10),
      ]),
    ]);
    expect(deeds.sides.played).toBe(3);
    expect(deeds.best.healingOthers).toEqual([
      { scenario: { id: '3', name: 'Battle for Praag' }, value: 500 },
      { scenario: { id: '1', name: 'Gates of Ekrund' }, value: 200 },
    ]);
    expect(deeds.best.damage).toEqual([]);
  });
});

describe('scenarioSides', () => {
  it('counts how each deed went against both sides', () => {
    const sides = scenarioSides(
      games(
        // Top healer on their side, out-healing the other side's best.
        [row('me', 0, 300), row('a', 0, 100), row('b', 1, 200)],
        // Second on their side, and out-healed.
        [row('me', 1, 100), row('a', 1, 400), row('b', 0, 500)],
      ),
    );
    expect(sides.played).toBe(2);
    expect(sides.deeds.healingOthers).toEqual({
      played: 2,
      total: 400,
      teamTotal: 900,
      topOnTeam: 1,
      contested: 2,
      beatEnemyBest: 1,
    });
    expect(sides.deeds.damage.topOnTeam).toBe(0);
  });

  it('counts healing only from a healer career’s games spent healing', () => {
    const healer = scenarioSides(
      games(
        // Healing.
        [row('me', 0, 300, { damage: 100 }), row('a', 0, 100)],
        // In a damage spec: top healer on the side, but not healing.
        [row('me', 0, 200, { damage: 900 }), row('a', 0, 100)],
      ),
    );
    expect(healer.played).toBe(2);
    expect(healer.deeds.healingOthers).toMatchObject({
      played: 1,
      total: 300,
      topOnTeam: 1,
    });
    expect(healer.deeds.damage.played).toBe(1);

    // A damage career out-healing their side doesn't count either.
    const witchHunter = scenarioSides(
      games([
        row('me', 0, 300, { career: Career.WitchHunter }),
        row('a', 0, 100),
      ]),
    );
    expect(witchHunter.deeds.healingOthers.played).toBe(0);
    expect(witchHunter.deeds.damage.played).toBe(1);
  });

  it('counts protection only from tank careers’ games', () => {
    // A tank always tanks, whatever they did most.
    const tank = scenarioSides(games(guarding(Career.IronBreaker)));
    expect(tank.deeds.protectionOthers).toMatchObject({
      played: 1,
      total: 500,
      topOnTeam: 1,
    });
    // Anyone else guarding their side doesn't count.
    const zealot = scenarioSides(games(guarding(Career.Zealot)));
    expect(zealot.deeds.protectionOthers.played).toBe(0);
    expect(zealot.deeds.damage.played).toBe(1);
  });

  it('counts damage only from games spent damaging, never a tank’s', () => {
    // Damage careers, and healers in a damage spec.
    const witchHunter = scenarioSides(games(damaging(Career.WitchHunter)));
    expect(witchHunter.deeds.damage).toMatchObject({
      played: 1,
      total: 900,
      topOnTeam: 1,
    });
    const zealot = scenarioSides(games(damaging(Career.Zealot)));
    expect(zealot.deeds.damage.played).toBe(1);
    // A tank out-damaging their side still tanked.
    const tank = scenarioSides(games(damaging(Career.IronBreaker)));
    expect(tank.deeds.damage.played).toBe(0);
    expect(tank.played).toBe(1);
  });

  it('adds up every character’s, unless one’s scenarios did not load', () => {
    const ally = entry('ally', 0, 0).character;
    const mine = {
      games: [
        game(
          'g1',
          'Mourkain Temple',
          0,
          [entry('1', 0, 300), entry('ally', 0, 50), entry('b', 1, 200)],
          '1',
        ),
      ],
      allies: [{ item: ally, count: 1 }],
    };
    const theirs = {
      games: [
        game(
          'g2',
          'Mourkain Temple',
          1,
          [entry('2', 0, 100), entry('ally', 0, 200), entry('1', 0, 0)],
          '2',
        ),
        game('g3', 'Nordenwatch', null, [entry('2', 1, 10)], '2'),
      ],
      // The account's own characters aren't their allies.
      allies: [
        { item: ally, count: 1 },
        { item: entry('1', 0, 0).character, count: 1 },
      ],
    };
    const loaded = summarizeAccountYear(
      [
        year('1', { scenarios: 1, scenarioGames: mine }),
        year('2', { scenarios: 2, scenarioGames: theirs }),
      ],
      2026,
    );
    expect(loaded.scenarioSides?.played).toBe(3);
    expect(loaded.scenarioSides?.deeds.healingOthers).toMatchObject({
      total: 410,
      topOnTeam: 2,
    });
    expect(loaded.scenarioStats).toMatchObject({
      played: 3,
      decided: 2,
      won: 1,
    });
    expect(loaded.scenarioStats?.favourite[0]).toMatchObject({
      item: { name: 'Mourkain Temple' },
      count: 2,
    });
    expect(loaded.scenarioStats?.topAllies).toEqual([{ item: ally, count: 2 }]);
    expect(
      summarizeAccountYear(
        [
          year('1', { scenarios: 1, scenarioGames: mine }),
          year('2', { scenarios: 1, scenarioGames: null }),
        ],
        2026,
      ).scenarioSides,
    ).toBeNull();
  });
});

const run = (
  id: string,
  start: string,
  minutes: number,
  deaths = 0,
): YearInReviewInstanceRun => ({
  id,
  instanceId: '176',
  instanceName: 'Sigmar Crypts',
  start,
  end: new Date(Date.parse(start) + minutes * 60_000).toISOString(),
  completed: true,
  encounters: [],
  deaths,
});

describe('accountDungeons', () => {
  it('adds up every character’s runs, the fastest clear over all of them', () => {
    const dungeons = accountDungeons([
      year('1', {
        dungeonRuns: {
          runs: [run('a', '2026-03-01T10:00:00Z', 40, 2)],
          totalRuns: 1,
        },
      }),
      year('2', {
        dungeonRuns: {
          runs: [
            run('b', '2026-03-01T10:00:00Z', 30, 1),
            run('c', '2026-04-01T10:00:00Z', 50),
          ],
          totalRuns: 4,
        },
      }),
    ]);
    expect(dungeons).toMatchObject({
      runs: 3,
      cleared: 3,
      deaths: 3,
      runsFetched: 3,
      totalRuns: 5,
      sampled: true,
    });
    expect(dungeons?.fastestClears[0].run.id).toBe('b');
  });

  it('is unknown if any character’s runs did not load', () => {
    expect(accountDungeons([year('1'), year('2', { dungeonRuns: null })])).toBe(
      null,
    );
  });
});

describe('mergeRanked', () => {
  it('adds counts of the same item and keeps the largest', () => {
    expect(
      mergeRanked(
        [
          [
            { item: 'a', count: 3 },
            { item: 'b', count: 1 },
          ],
          [
            { item: 'b', count: 4 },
            { item: 'c', count: 2 },
          ],
        ],
        2,
      ),
    ).toEqual([
      { item: 'b', count: 5 },
      { item: 'a', count: 3 },
    ]);
  });
});

const killed = (careers: [Career, number][]) =>
  careers.map(([item, count]) => ({ item, count }));

const player = (id: string, count: number) => ({
  item: { id, name: id, career: Career.Chosen },
  count,
});

describe('summarizeAccountYear', () => {
  it('takes who the characters killed and who killed them as counted over all of them, unless unknown', () => {
    const characters = [year('1', { deaths: 5 }), year('2', { deaths: 4 })];
    const foes = {
      killerCareers: killed([
        [Career.Zealot, 6],
        [Career.Chosen, 3],
      ]),
      killers: [player('b', 6), player('a', 3)],
      victims: [player('x', 3), player('y', 3)],
    };
    const summary = summarizeAccountYear(characters, 2026, foes);
    expect(summary.killerCareers).toEqual(foes.killerCareers);
    expect(summary.nemeses).toEqual(foes.killers);
    expect(summary.prey).toEqual(foes.victims);

    const unknown = summarizeAccountYear(characters, 2026, null);
    expect(unknown.killerCareers).toBeNull();
    expect(unknown.prey).toBeNull();
    expect(unknown.nemeses).toBeNull();
  });

  it('adds up the characters who fought, busiest first', () => {
    const summary = summarizeAccountYear(
      [
        year('1', {
          kills: 10,
          soloKills: 2,
          deaths: 5,
          scenarios: 3,
          rvrSkirmishes: 4,
          scenarioSkirmishes: 6,
          damage: 1000,
          victimCareers: [{ item: Career.WitchHunter, count: 6 }],
          zones: [{ item: 100, count: 10 }],
          deathZones: [
            { item: 2100, count: 9 },
            { item: 105, count: 4 },
          ],
        }),
        year('2'),
        year('3', {
          kills: 30,
          deaths: 1,
          rvrSkirmishes: 20,
          healing: 500,
          victimCareers: [
            { item: Career.Zealot, count: 20 },
            { item: Career.WitchHunter, count: 10 },
          ],
          zones: [{ item: 100, count: 30 }],
        }),
      ],
      2026,
    );

    expect(summary.active.map((y) => y.character.id)).toEqual(['3', '1']);
    expect(summary.idle).toBe(1);
    expect(summary.kills).toBe(40);
    expect(summary.soloKills).toBe(2);
    expect(summary.deaths).toBe(6);
    expect(summary.scenarios).toBe(3);
    expect(summary.battles).toBe(30);
    expect(summary.battle?.rvr.skirmishes).toBe(24);
    expect(summary.battle?.scenarios.skirmishes).toBe(6);
    expect(summary.victimCareers).toEqual([
      { item: Career.Zealot, count: 20 },
      { item: Career.WitchHunter, count: 16 },
    ]);
    // Kills and deaths in the campaign's zones; scenarios left out.
    expect(summary.battlefields).toEqual([
      { zone: 100, kills: 40, deaths: 0 },
      { zone: 105, kills: 0, deaths: 4 },
    ]);
  });

  it('adds up battles per month, unless a character’s months are unknown', () => {
    const a = year('1', { kills: 1, monthlyBattles: months(1) });
    const b = year('2', { kills: 1, monthlyBattles: months(2) });

    expect(summarizeAccountYear([a, b], 2026).monthlyBattles).toEqual(
      months(3),
    );
    expect(
      summarizeAccountYear([a, { ...b, monthlyBattles: null }], 2026)
        .monthlyBattles,
    ).toBeNull();
  });

  it('leaves the battles unknown only when no character’s totals loaded', () => {
    const a = year('1', { kills: 1, rvrSkirmishes: 5 });
    const b = {
      ...year('2', { kills: 1 }),
      battle: null,
      monthlyBattles: null,
    };

    expect(summarizeAccountYear([a, b], 2026).battles).toBe(5);
    expect(summarizeAccountYear([b], 2026).battles).toBeNull();
    expect(summarizeAccountYear([b], 2026).battle).toBeNull();
  });

  it('counts battles from the months when the totals are missing', () => {
    const a = { ...year('1', { kills: 1 }), battle: null };
    const b = year('2', {
      kills: 1,
      rvrSkirmishes: 5,
      monthlyBattles: months(9),
    });

    expect(summarizeAccountYear([a, b], 2026).battles).toBe(5);
    expect(
      summarizeAccountYear([{ ...a, monthlyBattles: months(2) }, b], 2026)
        .battles,
    ).toBe(24 + 5);
  });

  it('adds the kill hours of the week together', () => {
    const summary = summarizeAccountYear(
      [
        year('1', { kills: 2, hourOfWeek: hours(5) }),
        year('2', { kills: 2, hourOfWeek: hours(5) }),
      ],
      2026,
    );

    expect(summary.hours.reduce((sum, n) => sum + n, 0)).toBe(4);
    expect(summary.weekdays.reduce((sum, n) => sum + n, 0)).toBe(4);
  });
});
