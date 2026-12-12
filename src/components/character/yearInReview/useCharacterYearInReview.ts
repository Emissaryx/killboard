import { type ApolloClient, gql } from '@apollo/client';
import { useApolloClient } from '@apollo/client/react';
import { useCallback, useMemo } from 'react';
import type {
  GetCharacterYearInReviewAttackersQuery,
  GetCharacterYearInReviewBattleMonthsQuery,
  GetCharacterYearInReviewInstanceRunPageQuery,
  GetCharacterYearInReviewKillCountsQuery,
  GetCharacterYearInReviewMonthQuery,
  GetCharacterYearInReviewRunCountQuery,
  GetCharacterYearInReviewScenarioGamesQuery,
  KillFilterInput,
} from '@/__generated__/graphql';
import {
  type LazyParts,
  type PartContext,
  type PartLoaders,
  useLazyParts,
} from './useLazyParts';
import { type CitySiegeYear, loadCitySieges } from './citySieges';
import { type LiveEventsYear, loadLiveEvents } from './liveEvents';
import { type ServerYear, loadServerYear } from './serverYear';
import { type WarStory, loadWarStory } from './warStory';
import { keptLoaders } from './yearInReviewCache';
import { type ScenarioDeeds, scenarioDeeds } from './accountYearInReviewStats';
import {
  type AttackerStats,
  type DungeonStats,
  type KillStats,
  type Ranked,
  type ScenarioStats,
  type YearInReviewBattleSplit,
  type YearInReviewBattleTotals,
  type YearInReviewCharacterRef,
  type YearInReviewInstanceRun,
  type YearInReviewScenario,
  addBattleTotals,
  addHourOfWeek,
  emptyBattleTotals,
  localHoursFromHourOfWeek,
  offsetCursor,
  samplePageIndexes,
  summarizeInstanceRuns,
  summarizeScenarios,
} from './yearInReviewStats';

const YEAR_IN_REVIEW_MONTH = gql`
  query GetCharacterYearInReviewMonth(
    $kills: KillFilterInput!
    $soloKills: KillFilterInput!
    $deaths: KillFilterInput!
    $scenarios: ScenarioRecordFilterInput!
  ) {
    kills: kills(where: $kills, first: 0) {
      totalCount
    }
    soloKills: kills(where: $soloKills, first: 0) {
      totalCount
    }
    deaths: kills(where: $deaths, first: 0) {
      totalCount
    }
    scenarios: scenarios(where: $scenarios, first: 0) {
      totalCount
    }
  }
`;

const YEAR_IN_REVIEW_KILL_COUNTS = gql`
  query GetCharacterYearInReviewKillCounts(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
  ) {
    kills(where: $kills, first: 0) {
      topVictims(first: 10) {
        count
        character {
          id
          name
          career
        }
      }
      topVictimCareers(first: 4) {
        career
        count
      }
      topVictimGuilds(first: 3) {
        count
        guild {
          id
          name
        }
      }
      topZones(first: 50) {
        zoneId
        count
        zone {
          id
          name
        }
      }
      hourOfWeekHistogram
    }
    deaths: kills(where: $deaths, first: 0) {
      topZones(first: 50) {
        zoneId
        count
        zone {
          id
          name
        }
      }
      hourOfWeekHistogram
    }
  }
`;

// Counted separately: the server reads every kill's assists for these, which
// takes longest.
const YEAR_IN_REVIEW_ATTACKERS = gql`
  query GetCharacterYearInReviewAttackers(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
  ) {
    kills(where: $kills, first: 0) {
      topAttackers(first: 6) {
        count
        character {
          id
          name
          career
        }
      }
    }
    deaths: kills(where: $deaths, first: 0) {
      topAttackers(first: 10) {
        count
        character {
          id
          name
          career
        }
      }
      topAttackerCareers(first: 4) {
        career
        count
      }
    }
  }
`;

const YEAR_IN_REVIEW_SCENARIO_SIDE_FRAGMENT = gql`
  fragment YearInReviewScenarioSide on ScenarioSide {
    teamTotal
    teamBest
    enemyBest
  }
`;

/** How many of the teammates a character played with most are listed. */
const ALLIES_LISTED = 10;

// Every scenario of the period, each with the character's own scoreboard
// row and how both sides did, as the server works them out.
export const YEAR_IN_REVIEW_SCENARIO_GAMES = gql`
  ${YEAR_IN_REVIEW_SCENARIO_SIDE_FRAGMENT}
  query GetCharacterYearInReviewScenarioGames(
    $characterId: ID!
    $from: DateTime!
    $to: DateTime!
    $allies: Int!
  ) {
    character(id: $characterId) {
      id
      scenarioGames(from: $from, to: $to) {
        games {
          scenario {
            id
            startTime
            endTime
            winner
            scenario {
              id
              name
            }
          }
          entry {
            team
            kills
            deaths
            deathBlows
            damage
            healing
            healingOthers
            healingSelf
            protection
            protectionOthers
            damageReceived
            resurrectionsDone
            medals
            character {
              id
              name
              career
            }
          }
          damage {
            ...YearInReviewScenarioSide
          }
          healingOthers {
            ...YearInReviewScenarioSide
          }
          protectionOthers {
            ...YearInReviewScenarioSide
          }
          deathBlows {
            ...YearInReviewScenarioSide
          }
        }
        allies(first: $allies) {
          count
          character {
            id
            name
            career
          }
        }
      }
    }
  }
`;

export const YEAR_IN_REVIEW_BATTLE_TOTALS_FRAGMENT = gql`
  fragment YearInReviewBattleTotals on SkirmishScoreboardTotals {
    skirmishes
    kills
    deathBlows
    deaths
    damage
    healingSelf
    healingOthers
    protectionOthers
    damageReceived
    resurrectionsDone
  }
`;

// The server keeps each character's battles added up a day at a time.
const YEAR_IN_REVIEW_BATTLE_MONTHS = gql`
  ${YEAR_IN_REVIEW_BATTLE_TOTALS_FRAGMENT}
  query GetCharacterYearInReviewBattleMonths(
    $characterId: ID!
    $from: DateTime!
    $to: DateTime!
  ) {
    character(id: $characterId) {
      id
      skirmishMonths(from: $from, to: $to) {
        month
        rvr {
          ...YearInReviewBattleTotals
        }
        scenarios {
          ...YearInReviewBattleTotals
        }
      }
    }
  }
`;

export const YEAR_IN_REVIEW_INSTANCE_RUN_PAGE = gql`
  query GetCharacterYearInReviewInstanceRunPage(
    $characterId: ID!
    $where: InstanceRunFilterInput!
    $after: String
  ) {
    instanceRuns(
      characterId: $characterId
      where: $where
      first: 50
      after: $after
      order: { start: ASC }
    ) {
      totalCount
      nodes {
        id
        instanceId
        start
        end
        completed
        instance {
          id
          name
        }
        encounters {
          encounterId
          completed
          encounter {
            name
          }
        }
        scoreboardEntries {
          character {
            id
          }
          deaths
        }
      }
    }
  }
`;

const YEAR_IN_REVIEW_RUN_COUNT = gql`
  query GetCharacterYearInReviewRunCount(
    $characterId: ID!
    $runs: InstanceRunFilterInput!
  ) {
    runs: instanceRuns(characterId: $characterId, where: $runs, first: 0) {
      totalCount
    }
  }
`;

/** Pages fetched at most per list, so very active characters get a sample. */
export const MAX_INSTANCE_RUN_PAGES = 20;
const CONCURRENCY = 4;
/**
 * How long the page waits for one of its optional parts. The server gives up
 * on a query after 30 seconds, so this leaves room for one slow answer but not
 * for a retry after it.
 */
const OPTIONAL_DEADLINE_MS = 35_000;

export type YearInReviewMonth = {
  kills: number;
  soloKills: number;
  deaths: number;
  scenarios: number;
  /** Null when the server could not count them. */
  skirmishes: number | null;
};

/** What the title page shows, loaded first. */
export type CharacterYearCover = {
  months: YearInReviewMonth[];
  totals: YearInReviewMonth;
  /** Every dungeon run of the year; null when the server could not count them. */
  dungeonRuns: number | null;
};

/**
 * A character's year in parts, each loaded once a section of the book
 * needs it. The optional ones are null when they fail or are too slow.
 */
export type CharacterYearParts = {
  cover: CharacterYearCover;
  kills: { stats: KillStats; zoneNames: Record<string, string> };
  attackers: AttackerStats | null;
  battle: YearInReviewBattleSplit | null;
  scenarios: {
    games: YearInReviewScenario[];
    allies: Ranked<YearInReviewCharacterRef>[];
  };
  dungeons: YearInReviewDungeons | null;
  warStory: WarStory | null;
  server: ServerYear | null;
  liveEvents: LiveEventsYear | null;
  sieges: CitySiegeYear | null;
};

export type CharacterYearPart = keyof CharacterYearParts;

/**
 * The year as far as it has loaded: parts not loaded yet read as empty, so
 * check `loaded` before showing them.
 */
export type CharacterYearInReview = CharacterYearCover & {
  year: number;
  kills: KillStats;
  /** Null when the server could not count them. */
  attackers: AttackerStats | null;
  scenarios: ScenarioStats;
  /** How each deed went in the scenarios. */
  deeds: ScenarioDeeds;
  /** Null when the totals could not be loaded. */
  battle: YearInReviewBattleSplit | null;
  /** Null when the dungeon runs could not be loaded. */
  dungeons: YearInReviewDungeons | null;
  /** Null when the year's firsts could not be loaded. */
  warStory: WarStory | null;
  /** The whole server's year; null when it could not be counted. */
  server: ServerYear | null;
  /** The year's live events and the character's part in them; null when they could not be loaded. */
  liveEvents: LiveEventsYear | null;
  /** The year's city sieges; null when none were fought or they could not be loaded. */
  sieges: CitySiegeYear | null;
  zoneNames: Record<string, string>;
};

export type YearInReviewDungeons = DungeonStats & {
  /** Runs fetched, counting each wing of a dungeon. */
  runsFetched: number;
  /** Every run of the year, counting each wing of a dungeon. */
  totalRuns: number;
  sampled: boolean;
};

export type { YearInReviewProgress } from './useLazyParts';

/**
 * Runs a query again if it fails. The server sometimes gives up on a query
 * while busy, and one lost page should not lose the whole year.
 */
export const withRetry = async <T>(
  task: () => Promise<T>,
  attempts = 2,
): Promise<T> => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await task();
    } catch (err) {
      if (attempt >= attempts) throw err;
    }
  }
};

/**
 * Settles with the promise's value, or with null if it fails or takes longer
 * than `ms`. The work itself is not cancelled; its result is ignored.
 */
export const withDeadline = <T>(
  promise: Promise<T>,
  ms: number,
): Promise<T | null> =>
  new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      () => {
        clearTimeout(timer);
        resolve(null);
      },
    );
  });

const runLimited = async <T>(
  tasks: (() => Promise<T>)[],
  onDone: () => void,
): Promise<T[]> => {
  const results: T[] = Array.from({ length: tasks.length });
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const index = next++;
      results[index] = await withRetry(tasks[index]);
      onDone();
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, tasks.length) }, worker),
  );
  return results;
};

const yearRange = (year: number, month?: number) => {
  const start = new Date(Date.UTC(year, month ?? 0, 1));
  const end = new Date(Date.UTC(year, month == null ? 12 : month + 1, 1));
  return { gte: start.toISOString(), lt: end.toISOString() };
};

/** Character counts as rankings, leaving out deleted characters. */
export const rankCharacters = (
  counts: readonly {
    count: number;
    character?: YearInReviewCharacterRef | null;
  }[],
  skipId?: string,
): Ranked<YearInReviewCharacterRef>[] =>
  counts.flatMap(({ count, character }) =>
    character && character.id !== skipId ? [{ item: character, count }] : [],
  );

type ScenarioGamesNode = NonNullable<
  GetCharacterYearInReviewScenarioGamesQuery['character']
>['scenarioGames'];

/** A character's scenarios of the year, and the teammates they played with most. */
export type YearInReviewScenarioGames = {
  games: YearInReviewScenario[];
  allies: Ranked<YearInReviewCharacterRef>[];
};

export const toYearInReviewScenarioGames = ({
  games,
  allies,
}: ScenarioGamesNode): YearInReviewScenarioGames => ({
  games: games.map(({ scenario, entry, ...sides }) => ({
    id: scenario.id,
    scenarioId: scenario.scenario?.id ?? null,
    name: scenario.scenario?.name ?? '',
    startTime: scenario.startTime,
    endTime: scenario.endTime ?? null,
    winner: scenario.winner ?? null,
    entry: {
      team: entry.team,
      kills: entry.kills,
      deaths: entry.deaths,
      deathBlows: entry.deathBlows,
      damage: entry.damage,
      healing: entry.healing,
      healingOthers: entry.healingOthers,
      healingSelf: entry.healingSelf,
      protection: entry.protection,
      protectionOthers: entry.protectionOthers,
      damageReceived: entry.damageReceived,
      resurrectionsDone: entry.resurrectionsDone,
      medals: entry.medals,
      character: entry.character,
    },
    sides: {
      damage: sides.damage,
      healingOthers: sides.healingOthers,
      protectionOthers: sides.protectionOthers,
      deathBlows: sides.deathBlows,
    },
  })),
  allies: rankCharacters(allies),
});

/** Loads a character's scenarios of the year. */
export const loadScenarioGames = async (
  client: ApolloClient,
  characterId: string,
  year: number,
): Promise<YearInReviewScenarioGames> => {
  const { gte, lt } = yearRange(year);
  const { data: result } = await withRetry(() =>
    client.query<GetCharacterYearInReviewScenarioGamesQuery>({
      query: YEAR_IN_REVIEW_SCENARIO_GAMES,
      variables: { characterId, from: gte, to: lt, allies: ALLIES_LISTED },
    }),
  );
  const games = result?.character?.scenarioGames;
  if (!games) throw new Error('Scenarios are not available');
  return toYearInReviewScenarioGames(games);
};

/** A character's battles of the year: added up, and joined each month. */
export type YearInReviewBattleMonths = {
  battle: YearInReviewBattleSplit;
  /** Battles joined each month, January first. */
  months: number[];
};

/**
 * Loads a character's battles of the year. Asked for again, the answer comes
 * from Apollo's cache, so the parts that need it can each ask.
 */
export const loadBattleMonths = async (
  client: ApolloClient,
  characterId: string,
  year: number,
): Promise<YearInReviewBattleMonths> => {
  const { gte, lt } = yearRange(year);
  const { data: result } = await withRetry(() =>
    client.query<GetCharacterYearInReviewBattleMonthsQuery>({
      query: YEAR_IN_REVIEW_BATTLE_MONTHS,
      variables: { characterId, from: gte, to: lt },
    }),
  );
  const character = result?.character;
  if (!character) throw new Error('Battles are not available');
  const months = Array.from({ length: 12 }, () => 0);
  let rvr = emptyBattleTotals();
  let scenarios = emptyBattleTotals();
  for (const month of character.skirmishMonths) {
    const index = new Date(month.month).getUTCMonth();
    months[index] += month.rvr.skirmishes + month.scenarios.skirmishes;
    rvr = addBattleTotals(rvr, toBattleTotals(month.rvr));
    scenarios = addBattleTotals(scenarios, toBattleTotals(month.scenarios));
  }
  return { battle: { rvr, scenarios }, months };
};

type InstanceRunNode = NonNullable<
  NonNullable<
    GetCharacterYearInReviewInstanceRunPageQuery['instanceRuns']
  >['nodes']
>[number];

export const toYearInReviewInstanceRun = (
  node: InstanceRunNode,
  characterId: string,
): YearInReviewInstanceRun => ({
  id: node.id,
  instanceId: node.instanceId,
  instanceName: node.instance.name,
  start: node.start,
  end: node.end,
  completed: node.completed,
  encounters: node.encounters.map((e) => ({
    encounterId: e.encounterId,
    name: e.encounter?.name ?? null,
    completed: e.completed,
  })),
  deaths:
    node.scoreboardEntries.find((e) => e.character.id === characterId)
      ?.deaths ?? 0,
});

const toBattleTotals = (
  totals: YearInReviewBattleTotals | null | undefined,
): YearInReviewBattleTotals => ({ ...emptyBattleTotals(), ...totals });

const emptyKillStats = (year: number): KillStats => ({
  topVictims: [],
  topVictimCareers: [],
  topVictimGuilds: [],
  topZones: [],
  deathZones: [],
  ...localHoursFromHourOfWeek([], year),
});

/** Loads each part of a character's year, once asked for. */
const characterYearLoaders = (
  client: ApolloClient,
  characterId: string,
  year: number,
): PartLoaders<CharacterYearParts> => {
  const time = yearRange(year);
  const killWhere: KillFilterInput = {
    killerCharacterId: { eq: characterId },
    time,
  };
  const deathWhere: KillFilterInput = {
    victimCharacterId: { eq: characterId },
    time,
  };
  const inScenario = { some: { characterId: { eq: characterId } } };
  // These come from newer parts of the API; the rest of the year still
  // shows if any of them fails or is too slow.
  const optional = <T>(
    { tick, expect }: PartContext<CharacterYearParts>,
    promise: Promise<T>,
  ): Promise<T | null> => {
    expect(1);
    return withDeadline(promise, OPTIONAL_DEADLINE_MS).then((value) => {
      tick();
      return value;
    });
  };

  // Whether the year had any dungeon runs, for a year with no fighting.
  const loadRunCount = async (): Promise<
    Pick<CharacterYearCover, 'dungeonRuns'>
  > => {
    const { data: result } = await withRetry(() =>
      client.query<GetCharacterYearInReviewRunCountQuery>({
        query: YEAR_IN_REVIEW_RUN_COUNT,
        errorPolicy: 'all',
        variables: { characterId, runs: { start: time } },
      }),
    );
    return { dungeonRuns: result?.runs?.totalCount ?? null };
  };

  const fetchRunPage = (page: number) =>
    client
      .query<GetCharacterYearInReviewInstanceRunPageQuery>({
        query: YEAR_IN_REVIEW_INSTANCE_RUN_PAGE,
        variables: {
          characterId,
          where: { start: time },
          after: offsetCursor(page),
        },
      })
      .then(({ data: result }) => result?.instanceRuns);

  return {
    cover: async ({ tick, expect }) => {
      expect(14);
      const runCount = loadRunCount().then((value) => {
        tick();
        return value;
      });
      // Null when they could not be counted; the rest of the cover still shows.
      const battleMonths = loadBattleMonths(client, characterId, year).then(
        (value) => {
          tick();
          return value.months;
        },
        () => {
          tick();
          return null;
        },
      );
      const counts = await runLimited(
        Array.from({ length: 12 }, (_, month) => async () => {
          const monthTime = yearRange(year, month);
          const { data: result } =
            await client.query<GetCharacterYearInReviewMonthQuery>({
              query: YEAR_IN_REVIEW_MONTH,
              variables: {
                kills: {
                  killerCharacterId: { eq: characterId },
                  time: monthTime,
                },
                soloKills: {
                  killerCharacterId: { eq: characterId },
                  time: monthTime,
                  damagePercent: { eq: 100 },
                },
                deaths: {
                  victimCharacterId: { eq: characterId },
                  time: monthTime,
                },
                scenarios: {
                  startTime: monthTime,
                  scoreboardEntries: inScenario,
                },
              },
            });
          return {
            kills: result?.kills?.totalCount ?? 0,
            soloKills: result?.soloKills?.totalCount ?? 0,
            deaths: result?.deaths?.totalCount ?? 0,
            scenarios: result?.scenarios?.totalCount ?? 0,
          };
        }),
        tick,
      );
      const battles = await battleMonths;
      const months = counts.map((month, index) => ({
        ...month,
        skirmishes: battles ? battles[index] : null,
      }));
      const totals = months.reduce<YearInReviewMonth>(
        (sum, m) => ({
          kills: sum.kills + m.kills,
          soloKills: sum.soloKills + m.soloKills,
          deaths: sum.deaths + m.deaths,
          scenarios: sum.scenarios + m.scenarios,
          skirmishes:
            sum.skirmishes == null || m.skirmishes == null
              ? null
              : sum.skirmishes + m.skirmishes,
        }),
        { kills: 0, soloKills: 0, deaths: 0, scenarios: 0, skirmishes: 0 },
      );
      return { months, totals, ...(await runCount) };
    },

    kills: async ({ tick, expect }) => {
      expect(1);
      const { data: result } = await withRetry(() =>
        client.query<GetCharacterYearInReviewKillCountsQuery>({
          query: YEAR_IN_REVIEW_KILL_COUNTS,
          variables: { kills: killWhere, deaths: deathWhere },
        }),
      );
      tick();
      const counts = result?.kills;
      const deathZones = result?.deaths?.topZones ?? [];
      const zoneNames: Record<string, string> = {};
      for (const zone of [...(counts?.topZones ?? []), ...deathZones]) {
        if (zone.zone) zoneNames[zone.zoneId] = zone.zone.name;
      }
      return {
        zoneNames,
        stats: {
          topVictims: rankCharacters(counts?.topVictims ?? []),
          topVictimCareers: (counts?.topVictimCareers ?? []).map((c) => ({
            item: c.career,
            count: c.count,
          })),
          topVictimGuilds: (counts?.topVictimGuilds ?? []).flatMap((g) =>
            g.guild ? [{ item: g.guild, count: g.count }] : [],
          ),
          topZones: (counts?.topZones ?? []).map((z) => ({
            item: Number(z.zoneId),
            count: z.count,
          })),
          deathZones: deathZones.map((z) => ({
            item: Number(z.zoneId),
            count: z.count,
          })),
          // The hours of war: when the character killed or was killed.
          ...localHoursFromHourOfWeek(
            addHourOfWeek(
              counts?.hourOfWeekHistogram ?? [],
              result?.deaths?.hourOfWeekHistogram ?? [],
            ),
            year,
          ),
        },
      };
    },

    // Not retried: when the server times out on these, asking again would
    // only keep the page waiting.
    attackers: (context) =>
      optional(
        context,
        client
          .query<GetCharacterYearInReviewAttackersQuery>({
            query: YEAR_IN_REVIEW_ATTACKERS,
            variables: { kills: killWhere, deaths: deathWhere },
          })
          .then(({ data: result }) => {
            if (!result?.kills?.topAttackers || !result.deaths?.topAttackers) {
              throw new Error('Attackers were not counted');
            }
            return {
              companions: rankCharacters(
                result.kills.topAttackers,
                characterId,
              ).slice(0, 5),
              nemeses: rankCharacters(result.deaths.topAttackers),
              topKillerCareers: (result.deaths.topAttackerCareers ?? []).map(
                (c) => ({ item: c.career, count: c.count }),
              ),
            };
          }),
      ),

    battle: (context) =>
      optional(
        context,
        loadBattleMonths(client, characterId, year).then(
          ({ battle }) => battle,
        ),
      ),

    scenarios: async ({ get, tick, expect }) => {
      const { totals } = await get('cover');
      if (totals.scenarios === 0) return { games: [], allies: [] };
      expect(1);
      const games = await loadScenarioGames(client, characterId, year);
      tick();
      return games;
    },

    dungeons: (context) => {
      const load = async (): Promise<YearInReviewDungeons> => {
        const first = await withRetry(() => fetchRunPage(0));
        const totalRuns = first?.totalCount ?? 0;
        const rest = samplePageIndexes(
          totalRuns,
          MAX_INSTANCE_RUN_PAGES,
        ).filter((page) => page > 0);
        context.expect(rest.length);
        const others = await runLimited(
          rest.map((page) => () => fetchRunPage(page)),
          context.tick,
        );
        const runs = [first, ...others].flatMap((connection) =>
          (connection?.nodes ?? []).map((node) =>
            toYearInReviewInstanceRun(node, characterId),
          ),
        );
        return {
          ...summarizeInstanceRuns(runs),
          runsFetched: runs.length,
          totalRuns,
          sampled: runs.length < totalRuns,
        };
      };
      return optional(context, load());
    },

    warStory: (context) =>
      optional(context, loadWarStory(client, [characterId], year)),

    server: (context) => optional(context, loadServerYear(client, year)),
    liveEvents: (context) =>
      optional(context, loadLiveEvents(client, year, [characterId])),
    sieges: (context) =>
      optional(context, loadCitySieges(client, year, [characterId])),
  };
};

/**
 * A character's year, loaded a part at a time: the title page's first,
 * then each part once `request` asks for it.
 */
export const useCharacterYearInReview = (
  characterId: string,
  year: number,
): Omit<LazyParts<CharacterYearParts>, 'parts'> & {
  /** Null until the title page's part has loaded. */
  data: CharacterYearInReview | null;
  /** Whether a part has loaded, or failed to. */
  settled: (part: CharacterYearPart) => boolean;
} => {
  const client = useApolloClient();
  const loaders = useMemo(
    () =>
      keptLoaders(characterYearLoaders(client, characterId, year), {
        key: `character:${year}:${characterId}`,
      }),
    [client, characterId, year],
  );
  const { parts, failed, progress, request } = useLazyParts(loaders, ['cover']);

  const data = useMemo((): CharacterYearInReview | null => {
    if (!parts.cover) return null;
    const games = parts.scenarios?.games ?? [];
    return {
      ...parts.cover,
      year,
      kills: parts.kills?.stats ?? emptyKillStats(year),
      attackers: parts.attackers ?? null,
      scenarios: summarizeScenarios(games, parts.scenarios?.allies),
      deeds: scenarioDeeds(games),
      battle: parts.battle ?? null,
      dungeons: parts.dungeons ?? null,
      warStory: parts.warStory ?? null,
      server: parts.server ?? null,
      liveEvents: parts.liveEvents ?? null,
      sieges: parts.sieges ?? null,
      zoneNames: parts.kills?.zoneNames ?? {},
    };
  }, [parts, characterId, year]);

  const settled = useCallback(
    (part: CharacterYearPart) => part in parts || part in failed,
    [parts, failed],
  );

  return { data, failed, progress, request, settled };
};
