import type { Career } from '@/__generated__/graphql';
import { scenarioCareerRoles } from '@/components/scenario/scenarioRoles';
import type { YearInReviewDungeons } from './useCharacterYearInReview';
import {
  type Battlefield,
  type Ranked,
  type SideStats,
  type YearInReviewBattleSplit,
  type YearInReviewCharacterRef,
  type YearInReviewInstanceRun,
  type YearInReviewScenario,
  addBattleTotals,
  addHourOfWeek,
  addScenarioSide,
  emptyBattleTotals,
  emptySideStats,
  localHoursFromHourOfWeek,
  rankBy,
  roleFocusOf,
  rvrBattlefields,
  summarizeDungeonRuns,
  summarizeScenarios,
} from './yearInReviewStats';

/** One of the signed-in player's characters. */
export type AccountCharacter = {
  id: string;
  name: string;
  career: Career;
  level: number;
  renownRank: number;
};

/** What the server counted for one character over the year. */
export type AccountCharacterYear = {
  character: AccountCharacter;
  kills: number;
  soloKills: number;
  deaths: number;
  /** Scenario games played. */
  scenarios: number;
  /** Null when the server could not add up the character's battles. */
  battle: YearInReviewBattleSplit | null;
  /** Battles joined in each month, or null when they could not be counted. */
  monthlyBattles: number[] | null;
  /** Every career the character killed, most killed first. */
  victimCareers: Ranked<Career>[];
  /** The zones the character killed in, most kills first. */
  zones: Ranked<number>[];
  /** The zones the character died in, most deaths first. */
  deathZones: Ranked<number>[];
  /**
   * Kills and deaths per UTC hour of the week, as the server counts them
   * (168 values).
   */
  hourOfWeek: number[];
  /**
   * The character's scenarios with their whole scoreboards, or null when
   * they could not be loaded.
   */
  scenarioGames: AccountScenarioGames | null;
  /** The character's dungeon runs, or null when they could not be loaded. */
  dungeonRuns: AccountDungeonRuns | null;
};

/**
 * Who the account's characters killed and who killed them, counted by the
 * server over all of them at once, most first.
 */
export type AccountFoes = {
  /** The players the characters killed most. */
  victims: Ranked<YearInReviewCharacterRef>[];
  /** The players who killed the characters most. */
  killers: Ranked<YearInReviewCharacterRef>[];
  /** The careers that killed the characters most. */
  killerCareers: Ranked<Career>[];
};

/** A character's scenarios, which may be a sample of them all. */
export type AccountScenarioGames = {
  games: YearInReviewScenario[];
  /** Whether these are a sample of the character's scenarios. */
  sampled: boolean;
};

/** The characters' scenarios added up. */
export type AccountScenarioStats = {
  /** Scenarios counted, which may be a sample. */
  played: number;
  /** Scenarios with a recorded winner. */
  decided: number;
  won: number;
  secondsPlayed: number;
  medals: number;
  /** Whether any character's scenarios are a sample of them. */
  sampled: boolean;
  /** The most played scenarios, by name: the ranked versions count too. */
  favourite: Ranked<{ id: string | null; name: string }>[];
  /** Those who fought on the characters' side most, not counting theirs. */
  topAllies: Ranked<YearInReviewCharacterRef>[];
};

/** A character's dungeon runs, which may be a sample of them all. */
export type AccountDungeonRuns = {
  runs: YearInReviewInstanceRun[];
  /** Every run of the year, counting each wing of a dungeon. */
  totalRuns: number;
};

/**
 * How each deed went against both sides over some scenarios. Healing counts
 * only the scenarios a healer career spent healing, more than damaging, so
 * games on other characters or in a damage spec don't count against it.
 * Protection counts only tank careers' scenarios: they always tank. Damage
 * counts the other careers' scenarios, a healer's only those spent damaging.
 */
export type ScenarioSides = {
  /** Scenarios counted, for any deed. */
  played: number;
  deeds: Record<AccountDeed, SideStats>;
};

/** One row of a scenario's scoreboard, with the deeds counted on it. */
export type SideEntry = {
  team: number;
  characterId: string;
  career: Career | null;
} & Record<AccountDeed, number>;

/** Whether the character's own scoreboard row counts towards a deed. */
const countsFor = (deed: AccountDeed, entry: SideEntry): boolean => {
  switch (deed) {
    case 'healingOthers':
      return roleFocusOf(entry.career, entry) === 'healer';
    case 'protectionOthers':
      return (
        entry.career != null && scenarioCareerRoles[entry.career] === 'Tank'
      );
    case 'damage':
      return (
        entry.career != null &&
        scenarioCareerRoles[entry.career] !== 'Tank' &&
        roleFocusOf(entry.career, entry) === 'damage'
      );
    default:
      return true;
  }
};

const emptyScenarioSides = (): ScenarioSides => ({
  played: 0,
  deeds: {
    damage: emptySideStats(),
    healingOthers: emptySideStats(),
    protectionOthers: emptySideStats(),
    deathBlows: emptySideStats(),
  },
});

/** How each deed went against both sides in the character's scenarios. */
export const scenarioSides = (
  scoreboards: readonly (readonly SideEntry[])[],
  characterId: string,
): ScenarioSides => {
  const sides = emptyScenarioSides();
  for (const entries of scoreboards) {
    const entry = entries.find((e) => e.characterId === characterId);
    if (!entry) continue;
    sides.played += 1;
    for (const deed of accountDeeds) {
      if (countsFor(deed, entry)) {
        addScenarioSide(sides.deeds[deed], entries, entry, (e) => e[deed]);
      }
    }
  }
  return sides;
};

/** Adds up characters' scenario sides. */
export const addScenarioSides = (
  list: readonly ScenarioSides[],
): ScenarioSides => {
  const sum = emptyScenarioSides();
  for (const sides of list) {
    sum.played += sides.played;
    for (const deed of accountDeeds) {
      const into = sum.deeds[deed];
      const from = sides.deeds[deed];
      into.played += from.played;
      into.total += from.total;
      into.teamTotal += from.teamTotal;
      into.topOnTeam += from.topOnTeam;
      into.contested += from.contested;
      into.beatEnemyBest += from.beatEnemyBest;
    }
  }
  return sum;
};

/** A character and how much of a deed they did. */
export type AccountLeader = { year: AccountCharacterYear; value: number };

export type AccountYearSummary = {
  /** Characters who fought, most battles first. */
  active: AccountCharacterYear[];
  /** How many characters did not fight at all. */
  idle: number;
  kills: number;
  soloKills: number;
  deaths: number;
  scenarios: number;
  /** Null when no character's battles could be added up. */
  battles: number | null;
  /** The battle totals of every character whose totals loaded. */
  battle: YearInReviewBattleSplit | null;
  /** Battles per month over all characters, or null if any month is unknown. */
  monthlyBattles: number[] | null;
  victimCareers: Ranked<Career>[];
  /** The campaign's zones with the most kills and deaths over all characters. */
  battlefields: Battlefield[];
  /** Kills and deaths per local hour of day, index 0–23. */
  hours: number[];
  /** Kills and deaths per local weekday, index 0 (Sunday) – 6. */
  weekdays: number[];
  /**
   * How each deed went against both sides over every character's scenarios,
   * or null if any character's scenarios could not be loaded.
   */
  scenarioSides: ScenarioSides | null;
  /**
   * Every character's scenarios added up, or null if any character's could
   * not be loaded.
   */
  scenarioStats: AccountScenarioStats | null;
  /**
   * The careers that killed the characters most, adding up each character's
   * killers, or null if any character's could not be counted.
   */
  killerCareers: Ranked<Career>[] | null;
  /**
   * The players the characters killed most, adding up each character's
   * victims, or null if any character's could not be counted.
   */
  prey: Ranked<YearInReviewCharacterRef>[] | null;
  /**
   * The players who killed the characters most, or null if any character's
   * killers could not be counted.
   */
  nemeses: Ranked<YearInReviewCharacterRef>[] | null;
  /**
   * Every character's dungeon runs together, or null if any character's
   * could not be loaded.
   */
  dungeons: YearInReviewDungeons | null;
};

/** The deeds the account's Deeds of war ranks its characters by. */
export const accountDeeds = [
  'damage',
  'healingOthers',
  'protectionOthers',
  'deathBlows',
] as const;
export type AccountDeed = (typeof accountDeeds)[number];

/** The account's characters by a deed over all their skirmishes, most first. */
export const deedRanking = (
  active: readonly AccountCharacterYear[],
  deed: AccountDeed,
): AccountLeader[] =>
  active
    .flatMap((year) =>
      year.battle
        ? [{ year, value: year.battle.rvr[deed] + year.battle.scenarios[deed] }]
        : [],
    )
    .filter(({ value }) => value > 0)
    .sort((a, b) => b.value - a.value);

/**
 * The characters who fought but whose battle totals could not be loaded,
 * so the deeds can't count them.
 */
export const uncountedDeeds = (
  active: readonly AccountCharacterYear[],
): AccountCharacterYear[] => active.filter((year) => year.battle == null);

/**
 * The character's skirmishes in the year: from their battle totals, or added
 * up from the months when the totals are missing; null when neither loaded.
 */
export const characterBattles = (year: AccountCharacterYear): number | null => {
  if (year.battle) {
    return year.battle.rvr.skirmishes + year.battle.scenarios.skirmishes;
  }
  return year.monthlyBattles
    ? year.monthlyBattles.reduce((sum, count) => sum + count, 0)
    : null;
};

const hasFought = (year: AccountCharacterYear): boolean =>
  year.kills + year.deaths + year.scenarios > 0 ||
  (characterBattles(year) ?? 0) > 0;

/**
 * Adds rankings up by each item's key, most first; ties keep the first one
 * seen.
 */
export const mergeRankedBy = <T>(
  lists: readonly (readonly Ranked<T>[])[],
  key: (item: T) => string | number,
  limit: number,
): Ranked<T>[] => {
  const counts = new Map<string | number, Ranked<T>>();
  for (const list of lists) {
    for (const { item, count } of list) {
      const seen = counts.get(key(item));
      if (seen) seen.count += count;
      else counts.set(key(item), { item, count });
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, limit);
};

/** Adds rankings up by item, most first; ties keep the first one seen. */
export const mergeRanked = <T extends string | number>(
  lists: readonly (readonly Ranked<T>[])[],
  limit: number,
): Ranked<T>[] => mergeRankedBy(lists, (item) => item, limit);

/** How many players the account's prey and nemeses list, a page each. */
export const FOES_LISTED = 10;
/** How many careers the account's nemesis careers list. */
export const KILLER_CAREERS_LISTED = 4;

/** A scenario's scoreboard, with the deeds counted on each row. */
export const sideEntries = (game: YearInReviewScenario): SideEntry[] =>
  game.entries.map((e) => ({
    team: e.team,
    characterId: e.character.id,
    career: e.character.career ?? null,
    damage: e.damage,
    healingOthers: e.healingOthers,
    protectionOthers: e.protectionOthers,
    deathBlows: e.deathBlows,
  }));

/** One of a character's scenarios and how much of a deed they did in it. */
export type DeedGame = {
  scenario: Pick<YearInReviewScenario, 'id' | 'name'>;
  value: number;
};

/** How many of a character's best games each deed lists. */
export const DEED_GAMES = 8;

/** How each deed went in a character's scenarios. */
export type ScenarioDeeds = {
  sides: ScenarioSides;
  /** The character's games with the most of each deed, most first. */
  best: Record<AccountDeed, DeedGame[]>;
};

export const scenarioDeeds = (
  games: readonly YearInReviewScenario[],
  characterId: string,
): ScenarioDeeds => {
  const scoreboards = games.map(sideEntries);
  const bestBy = (deed: AccountDeed): DeedGame[] =>
    games
      .flatMap((game, index) => {
        const value =
          scoreboards[index].find((e) => e.characterId === characterId)?.[
            deed
          ] ?? 0;
        return value > 0
          ? [{ scenario: { id: game.id, name: game.name }, value }]
          : [];
      })
      .sort((a, b) => b.value - a.value)
      .slice(0, DEED_GAMES);
  return {
    sides: scenarioSides(scoreboards, characterId),
    best: {
      damage: bestBy('damage'),
      healingOthers: bestBy('healingOthers'),
      protectionOthers: bestBy('protectionOthers'),
      deathBlows: bestBy('deathBlows'),
    },
  };
};

/**
 * Every character's scenarios added up, and how each deed went against both
 * sides in them; both null if any character's scenarios could not be loaded.
 */
export const accountScenarios = (
  years: readonly AccountCharacterYear[],
): {
  scenarioSides: ScenarioSides | null;
  scenarioStats: AccountScenarioStats | null;
} => {
  const loaded = years.flatMap((y) =>
    y.scenarioGames ? [{ id: y.character.id, ...y.scenarioGames }] : [],
  );
  if (loaded.length < years.length) {
    return { scenarioSides: null, scenarioStats: null };
  }
  const own = new Set(years.map((y) => y.character.id));
  const stats = loaded.map(({ id, games }) => summarizeScenarios(games, id));
  const sum = (pick: (s: (typeof stats)[number]) => number) =>
    stats.reduce((total, s) => total + pick(s), 0);
  const played = loaded.flatMap(({ id, games }) =>
    games.flatMap((game) => {
      const entry = game.entries.find((e) => e.character.id === id);
      return entry ? [{ game, entry }] : [];
    }),
  );
  return {
    scenarioSides: addScenarioSides(
      loaded.map(({ id, games }) => scenarioSides(games.map(sideEntries), id)),
    ),
    scenarioStats: {
      played: sum((s) => s.played),
      decided: sum((s) => s.decided),
      won: sum((s) => s.won),
      secondsPlayed: sum((s) => s.secondsPlayed),
      medals: sum((s) => s.medals),
      sampled: loaded.some((l) => l.sampled),
      favourite: rankBy(
        played.map(({ game }) => ({ id: game.scenarioId, name: game.name })),
        (s) => s.name,
        3,
      ),
      topAllies: rankBy(
        played.flatMap(({ game, entry }) =>
          game.entries
            .filter((e) => e.team === entry.team && !own.has(e.character.id))
            .map((e) => e.character),
        ),
        (a) => a.id,
        5,
      ),
    },
  };
};

/** Every character's dungeon runs together, or null if any failed. */
export const accountDungeons = (
  years: readonly AccountCharacterYear[],
): YearInReviewDungeons | null => {
  const loaded = years.flatMap((y) => (y.dungeonRuns ? [y.dungeonRuns] : []));
  if (loaded.length < years.length) return null;
  const runsFetched = loaded.reduce((sum, d) => sum + d.runs.length, 0);
  const totalRuns = loaded.reduce((sum, d) => sum + d.totalRuns, 0);
  return {
    ...summarizeDungeonRuns(loaded.map((d) => d.runs)),
    runsFetched,
    totalRuns,
    sampled: runsFetched < totalRuns,
  };
};

/**
 * The account's year from each character's, with who they killed and who
 * killed them counted over all of them: null when that could not be.
 */
export const summarizeAccountYear = (
  years: readonly AccountCharacterYear[],
  year: number,
  foes: AccountFoes | null = null,
): AccountYearSummary => {
  const active = years
    .filter(hasFought)
    .toSorted(
      (a, b) =>
        (characterBattles(b) ?? 0) - (characterBattles(a) ?? 0) ||
        b.kills - a.kills,
    );

  const splits = active.flatMap((y) => (y.battle ? [y.battle] : []));
  const battle: YearInReviewBattleSplit | null =
    splits.length > 0
      ? splits.reduce<YearInReviewBattleSplit>(
          (total, split) => ({
            rvr: addBattleTotals(total.rvr, split.rvr),
            scenarios: addBattleTotals(total.scenarios, split.scenarios),
          }),
          { rvr: emptyBattleTotals(), scenarios: emptyBattleTotals() },
        )
      : null;
  const battleCounts = active.map(characterBattles);
  const battles = battleCounts.some((count) => count != null)
    ? battleCounts.reduce<number>((sum, count) => sum + (count ?? 0), 0)
    : null;

  const monthlyBattles = active.every((y) => y.monthlyBattles != null)
    ? Array.from({ length: 12 }, (_, month) =>
        active.reduce((sum, y) => sum + (y.monthlyBattles?.[month] ?? 0), 0),
      )
    : null;

  const hourOfWeek = addHourOfWeek(...active.map((y) => y.hourOfWeek));

  const sum = (pick: (y: AccountCharacterYear) => number) =>
    active.reduce((total, y) => total + pick(y), 0);

  return {
    active,
    idle: years.length - active.length,
    kills: sum((y) => y.kills),
    soloKills: sum((y) => y.soloKills),
    deaths: sum((y) => y.deaths),
    scenarios: sum((y) => y.scenarios),
    battles,
    battle,
    monthlyBattles,
    victimCareers: mergeRanked(
      active.map((y) => y.victimCareers),
      4,
    ),
    battlefields: rvrBattlefields(
      mergeRanked(
        active.map((y) => y.zones),
        Infinity,
      ),
      mergeRanked(
        active.map((y) => y.deathZones),
        Infinity,
      ),
    ),
    ...localHoursFromHourOfWeek(hourOfWeek, year),
    killerCareers: foes?.killerCareers ?? null,
    prey: foes?.victims ?? null,
    nemeses: foes?.killers ?? null,
    // Dungeon runs aren't fighting, so characters who only ran dungeons
    // count too.
    dungeons: accountDungeons(years),
    ...accountScenarios(years),
  };
};
