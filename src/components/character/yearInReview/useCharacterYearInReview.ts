import { type ApolloClient, CombinedGraphQLErrors, gql } from '@apollo/client';
import { useApolloClient } from '@apollo/client/react';
import { useCallback, useMemo } from 'react';
import type {
  GetCharacterYearInReviewAttackersQuery,
  GetCharacterYearInReviewBattleTotalsQuery,
  GetCharacterYearInReviewInstanceRunPageQuery,
  GetCharacterYearInReviewKillCountsQuery,
  GetCharacterYearInReviewMonthQuery,
  GetCharacterYearInReviewRunCountQuery,
  GetCharacterYearInReviewScenarioPageQuery,
  KillFilterInput,
  ScenarioRecordFilterInput,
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
    $skirmishes: SkirmishFilterInput!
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
    skirmishes: skirmishes(where: $skirmishes, first: 0) {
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

export const YEAR_IN_REVIEW_SCENARIO_PAGE = gql`
  query GetCharacterYearInReviewScenarioPage(
    $where: ScenarioRecordFilterInput!
    $after: String
  ) {
    scenarios(where: $where, first: 50, after: $after) {
      nodes {
        id
        startTime
        endTime
        winner
        scenario {
          id
          name
        }
        scoreboardEntries {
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

export const YEAR_IN_REVIEW_BATTLE_TOTALS = gql`
  ${YEAR_IN_REVIEW_BATTLE_TOTALS_FRAGMENT}
  query GetCharacterYearInReviewBattleTotals(
    $characterId: ID!
    $rvr: SkirmishFilterInput!
    $scenarios: SkirmishFilterInput!
  ) {
    character(id: $characterId) {
      id
      rvr: skirmishTotals(where: $rvr) {
        ...YearInReviewBattleTotals
      }
      scenarios: skirmishTotals(where: $scenarios) {
        ...YearInReviewBattleTotals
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
const MAX_SCENARIO_PAGES = 40;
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
  scenarios: { games: YearInReviewScenario[]; sampled: boolean };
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
  /** How each deed went in the scenarios loaded. */
  deeds: ScenarioDeeds;
  scenariosSampled: boolean;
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

/**
 * Whether every error in a partial result is on the top-level field `field`,
 * so the rest of the result can be trusted.
 */
export const onlyFieldFailed = (error: unknown, field: string): boolean =>
  CombinedGraphQLErrors.is(error) &&
  error.errors.length > 0 &&
  error.errors.every(({ path }) => path?.[0] === field);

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

type ScenarioNode = NonNullable<
  NonNullable<GetCharacterYearInReviewScenarioPageQuery['scenarios']>['nodes']
>[number];

export const toYearInReviewScenario = (
  node: ScenarioNode,
): YearInReviewScenario => ({
  id: node.id,
  scenarioId: node.scenario?.id ?? null,
  name: node.scenario?.name ?? '',
  startTime: node.startTime,
  endTime: node.endTime ?? null,
  winner: node.winner ?? null,
  entries: node.scoreboardEntries.map((e) => ({
    team: e.team,
    kills: e.kills,
    deaths: e.deaths,
    deathBlows: e.deathBlows,
    damage: e.damage,
    healing: e.healing,
    healingOthers: e.healingOthers,
    healingSelf: e.healingSelf,
    protection: e.protection,
    protectionOthers: e.protectionOthers,
    damageReceived: e.damageReceived,
    resurrectionsDone: e.resurrectionsDone,
    medals: e.medals,
    character: e.character,
  })),
});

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
  const inScenario: ScenarioRecordFilterInput['scoreboardEntries'] = {
    some: { characterId: { eq: characterId } },
  };
  const scenarioWhere: ScenarioRecordFilterInput = {
    startTime: time,
    scoreboardEntries: inScenario,
  };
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
      expect(13);
      const runCount = loadRunCount().then((value) => {
        tick();
        return value;
      });
      const months = await runLimited(
        Array.from({ length: 12 }, (_, month) => async () => {
          const monthTime = yearRange(year, month);
          const { data: result, error: monthError } =
            await client.query<GetCharacterYearInReviewMonthQuery>({
              query: YEAR_IN_REVIEW_MONTH,
              // The skirmish count can time out for a busy character in a
              // month they sat out; the other counts are still good then.
              errorPolicy: 'all',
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
                skirmishes: {
                  startTime: monthTime,
                  scoreboardEntries: inScenario,
                },
              },
            });
          if (monthError && !onlyFieldFailed(monthError, 'skirmishes')) {
            throw monthError;
          }
          return {
            kills: result?.kills?.totalCount ?? 0,
            soloKills: result?.soloKills?.totalCount ?? 0,
            deaths: result?.deaths?.totalCount ?? 0,
            scenarios: result?.scenarios?.totalCount ?? 0,
            skirmishes: monthError
              ? null
              : (result?.skirmishes?.totalCount ?? 0),
          };
        }),
        tick,
      );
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
        withRetry(() =>
          client.query<GetCharacterYearInReviewBattleTotalsQuery>({
            query: YEAR_IN_REVIEW_BATTLE_TOTALS,
            variables: {
              characterId,
              rvr: { startTime: time, scenarioId: { eq: '0' } },
              scenarios: { startTime: time, scenarioId: { neq: '0' } },
            },
          }),
        ).then(({ data: result }) => {
          const character = result?.character;
          if (character == null) {
            throw new Error('Battle totals are not available');
          }
          return {
            rvr: toBattleTotals(character.rvr),
            scenarios: toBattleTotals(character.scenarios),
          };
        }),
      ),

    scenarios: async ({ get, tick, expect }) => {
      const { totals } = await get('cover');
      const pages = samplePageIndexes(totals.scenarios, MAX_SCENARIO_PAGES);
      expect(pages.length);
      const chunks = await runLimited(
        pages.map(
          (page) => () =>
            client
              .query<GetCharacterYearInReviewScenarioPageQuery>({
                query: YEAR_IN_REVIEW_SCENARIO_PAGE,
                variables: { where: scenarioWhere, after: offsetCursor(page) },
              })
              .then(({ data: result }) =>
                (result?.scenarios?.nodes ?? []).map(toYearInReviewScenario),
              ),
        ),
        tick,
      );
      return {
        games: chunks.flat(),
        sampled: pages.length < Math.ceil(totals.scenarios / 50),
      };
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
      scenarios: summarizeScenarios(games, characterId),
      deeds: scenarioDeeds(games, characterId),
      scenariosSampled: parts.scenarios?.sampled ?? false,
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
