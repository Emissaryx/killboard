import { type ApolloClient, gql } from '@apollo/client';
import { useApolloClient } from '@apollo/client/react';
import { useCallback, useMemo } from 'react';
import type {
  GetAccountYearInReviewCharacterQuery,
  GetAccountYearInReviewFoesQuery,
  GetAccountYearInReviewMonthsQuery,
  GetCharacterYearInReviewBattleTotalsQuery,
  GetCharacterYearInReviewInstanceRunPageQuery,
  GetCharacterYearInReviewScenarioPageQuery,
  InstanceRunFilterInput,
  ScenarioRecordFilterInput,
  SkirmishFilterInput,
} from '@/__generated__/graphql';
import {
  type AccountCharacter,
  type AccountCharacterYear,
  type AccountDungeonRuns,
  type AccountFoes,
  type AccountScenarioGames,
  type AccountYearSummary,
  FOES_LISTED,
  KILLER_CAREERS_LISTED,
  summarizeAccountYear,
} from './accountYearInReviewStats';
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
import {
  MAX_INSTANCE_RUN_PAGES,
  YEAR_IN_REVIEW_BATTLE_TOTALS,
  YEAR_IN_REVIEW_BATTLE_TOTALS_FRAGMENT,
  YEAR_IN_REVIEW_INSTANCE_RUN_PAGE,
  YEAR_IN_REVIEW_SCENARIO_PAGE,
  rankCharacters,
  toYearInReviewInstanceRun,
  toYearInReviewScenario,
  withDeadline,
  withRetry,
} from './useCharacterYearInReview';
import {
  type YearInReviewBattleTotals,
  addHourOfWeek,
  emptyBattleTotals,
  offsetCursor,
  samplePageIndexes,
} from './yearInReviewStats';

// Careers and zones are few enough that 50 entries hold every one a
// character killed, so adding them up over characters stays exact.
const ACCOUNT_YEAR_IN_REVIEW_CHARACTER = gql`
  ${YEAR_IN_REVIEW_BATTLE_TOTALS_FRAGMENT}
  query GetAccountYearInReviewCharacter(
    $characterId: ID!
    $kills: KillFilterInput!
    $soloKills: KillFilterInput!
    $deaths: KillFilterInput!
    $scenarios: ScenarioRecordFilterInput!
    $rvr: SkirmishFilterInput!
    $scenarioBattles: SkirmishFilterInput!
  ) {
    kills: kills(where: $kills, first: 0) {
      totalCount
      topVictimCareers(first: 50) {
        career
        count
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
    soloKills: kills(where: $soloKills, first: 0) {
      totalCount
    }
    deaths: kills(where: $deaths, first: 0) {
      totalCount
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
    scenarios: scenarios(where: $scenarios, first: 0) {
      totalCount
    }
    character(id: $characterId) {
      id
      rvr: skirmishTotals(where: $rvr) {
        ...YearInReviewBattleTotals
      }
      scenarioBattles: skirmishTotals(where: $scenarioBattles) {
        ...YearInReviewBattleTotals
      }
    }
  }
`;

const ACCOUNT_YEAR_IN_REVIEW_MONTHS = gql`
  query GetAccountYearInReviewMonths(
    $m0: SkirmishFilterInput!
    $m1: SkirmishFilterInput!
    $m2: SkirmishFilterInput!
    $m3: SkirmishFilterInput!
    $m4: SkirmishFilterInput!
    $m5: SkirmishFilterInput!
    $m6: SkirmishFilterInput!
    $m7: SkirmishFilterInput!
    $m8: SkirmishFilterInput!
    $m9: SkirmishFilterInput!
    $m10: SkirmishFilterInput!
    $m11: SkirmishFilterInput!
  ) {
    m0: skirmishes(where: $m0, first: 0) {
      totalCount
    }
    m1: skirmishes(where: $m1, first: 0) {
      totalCount
    }
    m2: skirmishes(where: $m2, first: 0) {
      totalCount
    }
    m3: skirmishes(where: $m3, first: 0) {
      totalCount
    }
    m4: skirmishes(where: $m4, first: 0) {
      totalCount
    }
    m5: skirmishes(where: $m5, first: 0) {
      totalCount
    }
    m6: skirmishes(where: $m6, first: 0) {
      totalCount
    }
    m7: skirmishes(where: $m7, first: 0) {
      totalCount
    }
    m8: skirmishes(where: $m8, first: 0) {
      totalCount
    }
    m9: skirmishes(where: $m9, first: 0) {
      totalCount
    }
    m10: skirmishes(where: $m10, first: 0) {
      totalCount
    }
    m11: skirmishes(where: $m11, first: 0) {
      totalCount
    }
  }
`;

// Counted on its own: the server reads every kill's assists for it, which
// takes longest. Over all the account's characters at once, so a player
// killed by several of them is counted exactly.
const ACCOUNT_YEAR_IN_REVIEW_FOES = gql`
  query GetAccountYearInReviewFoes(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
    $players: Int!
    $careers: Int!
  ) {
    kills: kills(where: $kills, first: 0) {
      topVictims(first: $players) {
        count
        character {
          id
          name
          career
        }
      }
    }
    deaths: kills(where: $deaths, first: 0) {
      topAttackerCareers(first: $careers) {
        career
        count
      }
      topAttackers(first: $players) {
        count
        character {
          id
          name
          career
        }
      }
    }
  }
`;

const CONCURRENCY = 4;
/** Scenario pages, dungeon run pages and killers fetched at once. */
const QUEUE_CONCURRENCY = 4;
/** Pages fetched at most per character, so very active ones get a sample. */
const MAX_SCENARIO_PAGES = 40;
/**
 * How long the page waits for one character's scenarios, dungeon runs or
 * killers, queueing included.
 */
const QUEUED_DEADLINE_MS = 90_000;

/** Runs tasks given to it no more than `limit` at a time. */
const limiter = (limit: number) => {
  let running = 0;
  const waiting: (() => void)[] = [];
  return async <T>(task: () => Promise<T>): Promise<T> => {
    if (running >= limit) {
      await new Promise<void>((resolve) => waiting.push(resolve));
    }
    running += 1;
    try {
      return await task();
    } finally {
      running -= 1;
      waiting.shift()?.();
    }
  };
};
/** How long the page waits for one character's battles per month. */
const MONTHS_DEADLINE_MS = 35_000;

const yearRange = (year: number, month?: number) => {
  const start = new Date(Date.UTC(year, month ?? 0, 1));
  const end = new Date(Date.UTC(year, month == null ? 12 : month + 1, 1));
  return { gte: start.toISOString(), lt: end.toISOString() };
};

const toBattleTotals = (
  totals: YearInReviewBattleTotals | null | undefined,
): YearInReviewBattleTotals => ({ ...emptyBattleTotals(), ...totals });

/** A character's year as their one query counts it. */
type AccountCharacterBase = Omit<
  AccountCharacterYear,
  'monthlyBattles' | 'scenarioGames' | 'dungeonRuns'
> & {
  zoneNames: Record<string, string>;
};

/**
 * The account's year in parts, each loaded once a section of the book
 * needs it. The months, scenarios and dungeons hold one entry per
 * character, in order, null when that character's failed or was too slow;
 * the foes and the war story are over all of them, null when they failed.
 */
export type AccountYearParts = {
  base: AccountCharacterBase[];
  months: (number[] | null)[];
  scenarios: (AccountScenarioGames | null)[];
  /** Over all the characters at once. */
  foes: AccountFoes | null;
  dungeons: (AccountDungeonRuns | null)[];
  warStory: WarStory | null;
  /** The whole server's year, null when it failed. */
  server: ServerYear | null;
  /** The year's live events, with each character's part in them. */
  liveEvents: LiveEventsYear | null;
  /** The city sieges any of the characters fought; null if none. */
  sieges: CitySiegeYear | null;
};

export type AccountYearPart = keyof AccountYearParts;

/**
 * The year as far as it has loaded: parts not loaded yet read as missing,
 * so check `settled` before showing them.
 */
export type AccountYearInReview = AccountYearSummary & {
  zoneNames: Record<string, string>;
  /** The year's firsts over every character; null if they failed to load. */
  warStory: WarStory | null;
  /** The whole server's year; null when it could not be counted. */
  server: ServerYear | null;
  /** The year's live events, each character's part in them in their order; null when they could not be loaded. */
  liveEvents: LiveEventsYear | null;
  /** The city sieges the characters fought; null when none were, or they could not be loaded. */
  sieges: CitySiegeYear | null;
};

/** Runs `load` for each character, a few at a time, in their order. */
const eachCharacter = async <T>(
  characters: readonly AccountCharacter[],
  load: (character: AccountCharacter, index: number) => Promise<T>,
): Promise<T[]> => {
  const results: T[] = Array.from({ length: characters.length });
  let next = 0;
  const worker = async () => {
    while (next < characters.length) {
      const index = next++;
      results[index] = await load(characters[index], index);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, characters.length) }, worker),
  );
  return results;
};

const inScenario = (characterId: string) => ({
  some: { characterId: { eq: characterId } },
});

/** Loads each part of the account's year, once asked for. */
const accountYearLoaders = (
  client: ApolloClient,
  characters: readonly AccountCharacter[],
  year: number,
): PartLoaders<AccountYearParts> => {
  const time = yearRange(year);
  const queue = limiter(QUEUE_CONCURRENCY);

  // Asked again on their own, as the character's book asks for them, when
  // they failed with the rest of the character's year: a busy server can
  // time out on a character with a long year, and the deeds would then
  // leave them out.
  const loadBattle = (
    characterId: string,
  ): Promise<AccountCharacterBase['battle']> =>
    withRetry(() =>
      client.query<GetCharacterYearInReviewBattleTotalsQuery>({
        query: YEAR_IN_REVIEW_BATTLE_TOTALS,
        variables: {
          characterId,
          rvr: { startTime: time, scenarioId: { eq: '0' } },
          scenarios: { startTime: time, scenarioId: { neq: '0' } },
        },
      }),
    ).then(
      ({ data: result }) => {
        const totals = result?.character;
        return totals
          ? {
              rvr: toBattleTotals(totals.rvr),
              scenarios: toBattleTotals(totals.scenarios),
            }
          : null;
      },
      () => null,
    );

  const loadBase = async (
    character: AccountCharacter,
  ): Promise<AccountCharacterBase> => {
    const characterId = character.id;
    const { data: result } = await withRetry(() =>
      client.query<GetAccountYearInReviewCharacterQuery>({
        query: ACCOUNT_YEAR_IN_REVIEW_CHARACTER,
        // A character's battle totals can time out on a busy server; the
        // rest of their year still counts then.
        errorPolicy: 'all',
        variables: {
          characterId,
          kills: { killerCharacterId: { eq: characterId }, time },
          soloKills: {
            killerCharacterId: { eq: characterId },
            time,
            damagePercent: { eq: 100 },
          },
          deaths: { victimCharacterId: { eq: characterId }, time },
          scenarios: {
            startTime: time,
            scoreboardEntries: inScenario(characterId),
          },
          rvr: { startTime: time, scenarioId: { eq: '0' } },
          scenarioBattles: { startTime: time, scenarioId: { neq: '0' } },
        },
      }),
    );
    if (result?.kills == null || result.deaths == null) {
      throw new Error(`The year of ${character.name} could not be counted`);
    }
    const zoneNames: Record<string, string> = {};
    for (const zone of [
      ...(result.kills.topZones ?? []),
      ...(result.deaths.topZones ?? []),
    ]) {
      if (zone.zone) zoneNames[zone.zoneId] = zone.zone.name;
    }
    const rvr = result.character?.rvr;
    const scenarioBattles = result.character?.scenarioBattles;
    return {
      character,
      zoneNames,
      kills: result.kills.totalCount,
      soloKills: result.soloKills?.totalCount ?? 0,
      deaths: result.deaths.totalCount,
      scenarios: result.scenarios?.totalCount ?? 0,
      battle:
        rvr && scenarioBattles
          ? {
              rvr: toBattleTotals(rvr),
              scenarios: toBattleTotals(scenarioBattles),
            }
          : await loadBattle(characterId),
      victimCareers: (result.kills.topVictimCareers ?? []).map((c) => ({
        item: c.career,
        count: c.count,
      })),
      zones: (result.kills.topZones ?? []).map((z) => ({
        item: Number(z.zoneId),
        count: z.count,
      })),
      deathZones: (result.deaths.topZones ?? []).map((z) => ({
        item: Number(z.zoneId),
        count: z.count,
      })),
      hourOfWeek: addHourOfWeek(
        result.kills.hourOfWeekHistogram ?? [],
        result.deaths.hourOfWeekHistogram ?? [],
      ),
    };
  };

  const loadMonths = async (characterId: string) => {
    const variables: Record<string, SkirmishFilterInput> = {};
    for (let month = 0; month < 12; month += 1) {
      variables[`m${month}`] = {
        startTime: yearRange(year, month),
        scoreboardEntries: inScenario(characterId),
      };
    }
    const { data: result } =
      await client.query<GetAccountYearInReviewMonthsQuery>({
        query: ACCOUNT_YEAR_IN_REVIEW_MONTHS,
        variables,
      });
    if (!result) throw new Error('Battles per month were not counted');
    return Array.from(
      { length: 12 },
      (_, month) =>
        result[`m${month}` as keyof GetAccountYearInReviewMonthsQuery]
          ?.totalCount ?? 0,
    );
  };

  const loadScenarioGames = async (
    { expect, tick }: PartContext<AccountYearParts>,
    characterId: string,
    played: number,
  ): Promise<AccountScenarioGames> => {
    const where: ScenarioRecordFilterInput = {
      startTime: time,
      scoreboardEntries: inScenario(characterId),
    };
    const pages = samplePageIndexes(played, MAX_SCENARIO_PAGES);
    expect(pages.length);
    const chunks = await Promise.all(
      pages.map((page) =>
        queue(() =>
          withRetry(() =>
            client.query<GetCharacterYearInReviewScenarioPageQuery>({
              query: YEAR_IN_REVIEW_SCENARIO_PAGE,
              variables: { where, after: offsetCursor(page) },
            }),
          ),
        ).then(({ data: result }) => {
          tick();
          return (result?.scenarios?.nodes ?? []).map(toYearInReviewScenario);
        }),
      ),
    );
    return {
      games: chunks.flat(),
      sampled: pages.length < Math.ceil(played / 50),
    };
  };

  const runWhere: InstanceRunFilterInput = { start: time };
  const loadDungeonRuns = async (
    { expect, tick }: PartContext<AccountYearParts>,
    characterId: string,
  ): Promise<AccountDungeonRuns> => {
    const fetchPage = (page: number) =>
      queue(() =>
        withRetry(() =>
          client.query<GetCharacterYearInReviewInstanceRunPageQuery>({
            query: YEAR_IN_REVIEW_INSTANCE_RUN_PAGE,
            variables: {
              characterId,
              where: runWhere,
              after: offsetCursor(page),
            },
          }),
        ),
      ).then(({ data: result }) => {
        tick();
        return result?.instanceRuns;
      });
    expect(1);
    const first = await fetchPage(0);
    const totalRuns = first?.totalCount ?? 0;
    const rest = samplePageIndexes(totalRuns, MAX_INSTANCE_RUN_PAGES).filter(
      (page) => page > 0,
    );
    expect(rest.length);
    const others = await Promise.all(rest.map(fetchPage));
    return {
      runs: [first, ...others].flatMap((connection) =>
        (connection?.nodes ?? []).map((node) =>
          toYearInReviewInstanceRun(node, characterId),
        ),
      ),
      totalRuns,
    };
  };

  // Not retried: when the server times out on these, asking again would
  // only keep the page waiting.
  const loadFoes = async (
    { expect, tick }: PartContext<AccountYearParts>,
    characterIds: string[],
  ): Promise<AccountFoes> => {
    if (characterIds.length === 0) {
      return { victims: [], killers: [], killerCareers: [] };
    }
    expect(1);
    const ids = { in: characterIds };
    const { data: result } =
      await client.query<GetAccountYearInReviewFoesQuery>({
        query: ACCOUNT_YEAR_IN_REVIEW_FOES,
        variables: {
          kills: { killerCharacterId: ids, time },
          deaths: { victimCharacterId: ids, time },
          players: FOES_LISTED,
          careers: KILLER_CAREERS_LISTED,
        },
      });
    tick();
    const victims = result?.kills?.topVictims;
    const careers = result?.deaths?.topAttackerCareers;
    const killers = result?.deaths?.topAttackers;
    if (!victims || !careers || !killers) {
      throw new Error('Foes were not counted');
    }
    return {
      victims: rankCharacters(victims),
      killers: rankCharacters(killers),
      killerCareers: careers.map((c) => ({ item: c.career, count: c.count })),
    };
  };

  return {
    base: ({ expect, tick }) => {
      expect(characters.length);
      return eachCharacter(characters, (character) =>
        loadBase(character).then((base) => {
          tick();
          return base;
        }),
      );
    },
    months: ({ expect, tick }) => {
      expect(characters.length);
      return eachCharacter(characters, (character) =>
        withDeadline(
          withRetry(() => loadMonths(character.id)),
          MONTHS_DEADLINE_MS,
        ).then((months) => {
          tick();
          return months;
        }),
      );
    },
    scenarios: async (context) => {
      const base = await context.get('base');
      return Promise.all(
        base.map((entry) =>
          withDeadline(
            loadScenarioGames(context, entry.character.id, entry.scenarios),
            QUEUED_DEADLINE_MS,
          ),
        ),
      );
    },
    // The server takes up to 100 characters at once; with more it fails,
    // and the foes are left out.
    foes: async (context) => {
      const base = await context.get('base');
      return withDeadline(
        loadFoes(
          context,
          base
            .filter((entry) => entry.kills + entry.deaths > 0)
            .map((entry) => entry.character.id),
        ),
        QUEUED_DEADLINE_MS,
      );
    },
    dungeons: (context) =>
      Promise.all(
        characters.map((character) =>
          withDeadline(
            loadDungeonRuns(context, character.id),
            QUEUED_DEADLINE_MS,
          ),
        ),
      ),
    warStory: ({ expect, tick }) => {
      expect(1);
      return withDeadline(
        loadWarStory(
          client,
          characters.map((character) => character.id),
          year,
        ),
        QUEUED_DEADLINE_MS,
      ).then((story) => {
        tick();
        return story;
      });
    },
    server: ({ expect, tick }) => {
      expect(1);
      return withDeadline(
        loadServerYear(client, year),
        QUEUED_DEADLINE_MS,
      ).then((server) => {
        tick();
        return server;
      });
    },
    liveEvents: ({ expect, tick }) => {
      expect(1);
      return withDeadline(
        loadLiveEvents(
          client,
          year,
          characters.map((character) => character.id),
        ),
        QUEUED_DEADLINE_MS,
      ).then((events) => {
        tick();
        return events;
      });
    },
    sieges: ({ expect, tick }) => {
      expect(1);
      return withDeadline(
        loadCitySieges(
          client,
          year,
          characters.map((character) => character.id),
        ),
        QUEUED_DEADLINE_MS,
      ).then((sieges) => {
        tick();
        return sieges;
      });
    },
  };
};

/**
 * The year of all the account's characters, loaded a part at a time: the
 * title page's first, then each part once `request` asks for it. Pass a
 * stable array: the year loads again whenever it changes.
 */
export const useAccountYearInReview = (
  characters: readonly AccountCharacter[],
  year: number,
): Omit<LazyParts<AccountYearParts>, 'parts'> & {
  /** Null until the title page's part has loaded. */
  data: AccountYearInReview | null;
  /** Whether a part has loaded, or failed to. */
  settled: (part: AccountYearPart) => boolean;
} => {
  const client = useApolloClient();
  const loaders = useMemo(
    () => accountYearLoaders(client, characters, year),
    [client, characters, year],
  );
  const { parts, failed, progress, request } = useLazyParts(loaders, [
    'base',
    'months',
  ]);

  const data = useMemo((): AccountYearInReview | null => {
    const { base } = parts;
    if (!base) return null;
    const years: AccountCharacterYear[] = base.map(
      ({ zoneNames: _zones, ...entry }, i) => ({
        ...entry,
        monthlyBattles: parts.months?.[i] ?? null,
        scenarioGames: parts.scenarios?.[i] ?? null,
        dungeonRuns: parts.dungeons?.[i] ?? null,
      }),
    );
    return {
      ...summarizeAccountYear(years, year, parts.foes ?? null),
      zoneNames: Object.assign({}, ...base.map((y) => y.zoneNames)),
      warStory: parts.warStory ?? null,
      server: parts.server ?? null,
      liveEvents: parts.liveEvents ?? null,
      sieges: parts.sieges ?? null,
    };
  }, [parts, year]);

  const settled = useCallback(
    (part: AccountYearPart) => part in parts || part in failed,
    [parts, failed],
  );

  return { data, failed, progress, request, settled };
};
