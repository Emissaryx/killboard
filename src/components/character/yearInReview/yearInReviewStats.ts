import type { Career } from '@/__generated__/graphql';
import {
  getInstanceRunFamily,
  isLostValeComplete,
} from '@/components/instance_run/instanceRunFamilies';
import { scenarioCareerRoles } from '@/components/scenario/scenarioRoles';
import { isListedZone } from '@/components/zone/zoneList';

/** The API pages scenarios and dungeon runs 50 at a time. */
export const YEAR_IN_REVIEW_PAGE_SIZE = 50;

/**
 * The year the review covers. Earlier years lack the battle totals, dungeon
 * runs and kill counts the review is built on.
 */
export const YEAR_IN_REVIEW_YEAR = 2026;

export type YearInReviewCharacterRef = {
  id: string;
  name: string;
  career: Career;
};

export type YearInReviewGuildRef = {
  id: string;
  name: string;
};

export type YearInReviewScenarioEntry = {
  team: number;
  kills: number;
  deaths: number;
  deathBlows: number;
  damage: number;
  healing: number;
  healingOthers: number;
  healingSelf: number;
  protection: number;
  protectionOthers: number;
  damageReceived: number;
  resurrectionsDone: number;
  medals: number;
  character: YearInReviewCharacterRef;
};

/** The scenario scores weighed against both sides. */
export const sidedScores = [
  'damage',
  'healingOthers',
  'protectionOthers',
  'deathBlows',
] as const;
export type SidedScore = (typeof sidedScores)[number];

/** A score on a scenario's scoreboard, as the character's side and the enemy had it. */
export type ScenarioSide = {
  /** The character's side added up, them included. */
  teamTotal: number;
  /** The most of the character's teammates, them left out. */
  teamBest: number;
  /** The most on the other side. */
  enemyBest: number;
};

/** One of the character's scenarios: their own scoreboard row, and how both sides did. */
export type YearInReviewScenario = {
  id: string;
  /** Which scenario it was, as the game numbers them. */
  scenarioId: string | null;
  name: string;
  startTime: string;
  endTime: string | null;
  winner: number | null;
  entry: YearInReviewScenarioEntry;
  sides: Record<SidedScore, ScenarioSide>;
};

export type Ranked<T> = { item: T; count: number };

/**
 * HotChocolate offset cursors are the base64 encoded index of the last
 * element on the previous page. Building them lets us jump straight to any
 * page of a connection instead of walking it.
 */
export const offsetCursor = (pageIndex: number): string | undefined =>
  pageIndex <= 0
    ? undefined
    : btoa(String(pageIndex * YEAR_IN_REVIEW_PAGE_SIZE - 1));

/**
 * Picks which pages of a connection to fetch. Returns every page when the
 * connection fits within `maxPages`, otherwise `maxPages` pages spread evenly
 * across the whole year so that the sample is not biased towards one month.
 */
export const samplePageIndexes = (
  totalCount: number,
  maxPages: number,
): number[] => {
  const pageCount = Math.ceil(totalCount / YEAR_IN_REVIEW_PAGE_SIZE);
  if (pageCount <= maxPages) {
    return Array.from({ length: pageCount }, (_, i) => i);
  }
  return Array.from({ length: maxPages }, (_, i) =>
    Math.floor((i * pageCount) / maxPages),
  );
};

export const rankBy = <T>(
  items: Iterable<T>,
  key: (item: T) => string | null | undefined,
  limit: number,
): Ranked<T>[] => {
  const counts = new Map<string, Ranked<T>>();
  for (const item of items) {
    const k = key(item);
    if (k == null) continue;
    const existing = counts.get(k);
    if (existing) existing.count += 1;
    else counts.set(k, { item, count: 1 });
  }
  return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, limit);
};

/** What the server counted over all of the character's kills in the year. */
export type KillStats = {
  topVictims: Ranked<YearInReviewCharacterRef>[];
  topVictimCareers: Ranked<Career>[];
  topVictimGuilds: Ranked<YearInReviewGuildRef>[];
  /** Every zone the character killed in, most kills first. */
  topZones: Ranked<number>[];
  /** Every zone the character died in, most deaths first. */
  deathZones: Ranked<number>[];
  /** Kills and deaths per local hour of day, index 0–23. */
  hours: number[];
  /** Kills and deaths per local weekday, index 0 (Sunday) – 6. */
  weekdays: number[];
};

/** Who the character killed with and who killed the character. */
export type AttackerStats = {
  companions: Ranked<YearInReviewCharacterRef>[];
  nemeses: Ranked<YearInReviewCharacterRef>[];
  topKillerCareers: Ranked<Career>[];
};

/** The hour of day and weekday (0 = Sunday) of a moment, in some time zone. */
export type ToLocalTime = (date: Date) => { hour: number; day: number };

const browserLocalTime: ToLocalTime = (date) => ({
  hour: date.getHours(),
  day: date.getDay(),
});

/** A zone of the campaign, with the kills and deaths there. */
export type Battlefield = { zone: number; kills: number; deaths: number };

/**
 * The campaign's zones (those on the zones index: its tiers, fortresses and
 * capitals) where the most kills and deaths were, most first. Scenarios
 * and dungeons are left out.
 */
export const rvrBattlefields = (
  kills: readonly Ranked<number>[],
  deaths: readonly Ranked<number>[],
  limit = 3,
): Battlefield[] => {
  const zones = new Map<number, Battlefield>();
  const at = (zone: number) => {
    let entry = zones.get(zone);
    if (!entry) {
      entry = { zone, kills: 0, deaths: 0 };
      zones.set(zone, entry);
    }
    return entry;
  };
  for (const { item, count } of kills) at(item).kills += count;
  for (const { item, count } of deaths) at(item).deaths += count;
  return [...zones.values()]
    .filter((entry) => isListedZone(entry.zone))
    .sort(
      (a, b) => b.kills + b.deaths - (a.kills + a.deaths) || b.kills - a.kills,
    )
    .slice(0, limit);
};

/** Adds hour-of-week counts together, hour by hour. */
export const addHourOfWeek = (
  ...histograms: readonly (readonly number[])[]
): number[] =>
  Array.from({ length: 168 }, (_, hour) =>
    histograms.reduce((sum, counts) => sum + (counts[hour] ?? 0), 0),
  );

/**
 * Turns hour-of-week counts in UTC (index `day * 24 + hour`, Sunday first)
 * into counts per local hour and weekday. Every hour is shifted by the time
 * zone's offset in July of `year`, so with daylight saving the winter months
 * land one hour off.
 */
export const localHoursFromHourOfWeek = (
  histogram: readonly number[],
  year: number,
  toLocal: ToLocalTime = browserLocalTime,
): { hours: number[]; weekdays: number[] } => {
  const hours = Array.from({ length: 24 }, () => 0);
  const weekdays = Array.from({ length: 7 }, () => 0);
  const julyFirst = new Date(Date.UTC(year, 6, 1));
  const sunday = Date.UTC(year, 6, 1 + ((7 - julyFirst.getUTCDay()) % 7));
  histogram.forEach((count, index) => {
    if (count <= 0) return;
    const { hour, day } = toLocal(new Date(sunday + index * 3_600_000));
    hours[hour] += count;
    weekdays[day] += count;
  });
  return { hours, weekdays };
};

/** The scoreboard numbers that show what each role contributes. */
export const roleMetrics = [
  'damage',
  'healingOthers',
  'protectionOthers',
] as const;
export type RoleMetric = (typeof roleMetrics)[number];

/** How a character's share of something compares with both sides'. */
export type SideStats = {
  /** Scenarios counted. */
  played: number;
  total: number;
  /** The character's whole side, the character included. */
  teamTotal: number;
  /** Scenarios where nobody on the character's side did more. */
  topOnTeam: number;
  /** Scenarios where the other side recorded any of this. */
  contested: number;
  /** Contested scenarios where the character beat the other side's best. */
  beatEnemyBest: number;
};

export const emptySideStats = (): SideStats => ({
  played: 0,
  total: 0,
  teamTotal: 0,
  topOnTeam: 0,
  contested: 0,
  beatEnemyBest: 0,
});

/**
 * Adds one scenario to `stats`: the character's `mine` measured against
 * their side and the enemy's.
 */
export const addScenarioSide = (
  stats: SideStats,
  { teamTotal, teamBest, enemyBest }: ScenarioSide,
  mine: number,
): void => {
  stats.played += 1;
  stats.total += mine;
  stats.teamTotal += teamTotal;
  if (mine > 0 && mine >= teamBest) stats.topOnTeam += 1;
  if (enemyBest > 0) {
    stats.contested += 1;
    if (mine > enemyBest) stats.beatEnemyBest += 1;
  }
};

export type RoleMetricStats = SideStats & {
  best: { scenario: YearInReviewScenario; value: number } | null;
};

const emptyRoleMetric = (): RoleMetricStats => ({
  ...emptySideStats(),
  best: null,
});

export type ScenarioStats = {
  /** The career on the character's own scoreboard rows. */
  career: Career | null;
  played: number;
  /** Scenarios with a recorded winner. */
  decided: number;
  won: number;
  secondsPlayed: number;
  kills: number;
  deathBlows: number;
  deaths: number;
  damage: number;
  healing: number;
  healingSelf: number;
  protection: number;
  damageReceived: number;
  resurrections: number;
  medals: number;
  roles: Record<RoleMetric, RoleMetricStats>;
  /** Scenarios started per local hour of day, index 0–23. */
  hours: number[];
  /** Scenarios started per local weekday, index 0 (Sunday) – 6. */
  weekdays: number[];
  /** The most played scenarios, by name: the ranked versions count too. */
  favourite: Ranked<{ id: string | null; name: string }>[];
  topAllies: Ranked<YearInReviewCharacterRef>[];
};

/**
 * The character's scenarios added up; `allies` are the teammates they played
 * with most, as the server counted them over every scenario.
 */
export const summarizeScenarios = (
  scenarios: readonly YearInReviewScenario[],
  allies: readonly Ranked<YearInReviewCharacterRef>[] = [],
): ScenarioStats => {
  const stats: ScenarioStats = {
    career: null,
    played: 0,
    decided: 0,
    won: 0,
    secondsPlayed: 0,
    kills: 0,
    deathBlows: 0,
    deaths: 0,
    damage: 0,
    healing: 0,
    healingSelf: 0,
    protection: 0,
    damageReceived: 0,
    resurrections: 0,
    medals: 0,
    roles: {
      damage: emptyRoleMetric(),
      healingOthers: emptyRoleMetric(),
      protectionOthers: emptyRoleMetric(),
    },
    hours: Array.from({ length: 24 }, () => 0),
    weekdays: Array.from({ length: 7 }, () => 0),
    favourite: [],
    topAllies: allies.slice(0, 5),
  };

  for (const scenario of scenarios) {
    const { entry } = scenario;
    stats.played += 1;
    stats.career = entry.character.career;
    const start = new Date(scenario.startTime);
    if (!Number.isNaN(start.getTime())) {
      stats.hours[start.getHours()] += 1;
      stats.weekdays[start.getDay()] += 1;
    }
    if (scenario.winner === 0 || scenario.winner === 1) {
      stats.decided += 1;
      if (scenario.winner === entry.team) stats.won += 1;
    }
    if (scenario.endTime) {
      const seconds =
        (Date.parse(scenario.endTime) - Date.parse(scenario.startTime)) / 1000;
      if (Number.isFinite(seconds) && seconds > 0) {
        stats.secondsPlayed += seconds;
      }
    }
    stats.kills += entry.kills;
    stats.deathBlows += entry.deathBlows;
    stats.deaths += entry.deaths;
    stats.damage += entry.damage;
    stats.healing += entry.healing;
    stats.healingSelf += entry.healingSelf;
    stats.protection += entry.protection;
    stats.damageReceived += entry.damageReceived;
    stats.resurrections += entry.resurrectionsDone;
    stats.medals += entry.medals;

    for (const metric of roleMetrics) {
      const role = stats.roles[metric];
      const mine = entry[metric];
      addScenarioSide(role, scenario.sides[metric], mine);
      if (mine > 0 && (!role.best || mine > role.best.value)) {
        role.best = { scenario, value: mine };
      }
    }
  }

  stats.favourite = rankBy(
    scenarios.map((s) => ({ id: s.scenarioId, name: s.name })),
    (s) => s.name,
    3,
  );
  return stats;
};

export type RoleFocus = 'healer' | 'tank' | 'damage';

/**
 * What the character mostly did in scenarios. Healer and tank careers that
 * spent the year in a damage spec are treated as damage dealers.
 */
/**
 * What a character of a career mostly did, by their damage, healing and
 * protection: a healer or tank only if that came to more than their damage.
 */
export const roleFocusOf = (
  career: Career | null | undefined,
  totals: Pick<RoleTotals, RoleMetric>,
): RoleFocus => {
  if (!career) return 'damage';
  const role = scenarioCareerRoles[career];
  const { damage, healingOthers, protectionOthers } = totals;
  if (role === 'Healer' && healingOthers > damage) return 'healer';
  if (role === 'Tank' && protectionOthers > damage) return 'tank';
  return 'damage';
};

export const roleFocus = (stats: ScenarioStats): RoleFocus =>
  roleFocusOf(stats.career, roleTotalsFromScenarios(stats));

export const roleFocusMetric: Record<RoleFocus, RoleMetric> = {
  healer: 'healingOthers',
  tank: 'protectionOthers',
  damage: 'damage',
};

export const peakIndex = (values: number[]): number | null => {
  let best: number | null = null;
  values.forEach((value, index) => {
    if (value > 0 && (best == null || value > values[best])) best = index;
  });
  return best;
};

/**
 * Scales a count from a sample back up to the exact total, so sampled numbers
 * read as estimates.
 */
export const scaleToTotal = (
  count: number,
  sampled: number,
  total: number,
): number => (sampled <= 0 ? 0 : Math.round((count / sampled) * total));

/** A character's own scoreboard numbers added up over many skirmishes. */
export type YearInReviewBattleTotals = {
  skirmishes: number;
  kills: number;
  deathBlows: number;
  deaths: number;
  damage: number;
  healingSelf: number;
  healingOthers: number;
  protectionOthers: number;
  damageReceived: number;
  resurrectionsDone: number;
};

export const emptyBattleTotals = (): YearInReviewBattleTotals => ({
  skirmishes: 0,
  kills: 0,
  deathBlows: 0,
  deaths: 0,
  damage: 0,
  healingSelf: 0,
  healingOthers: 0,
  protectionOthers: 0,
  damageReceived: 0,
  resurrectionsDone: 0,
});

/** The year split between open RvR and scenarios. */
export type YearInReviewBattleSplit = {
  rvr: YearInReviewBattleTotals;
  scenarios: YearInReviewBattleTotals;
};

export const addBattleTotals = (
  a: YearInReviewBattleTotals,
  b: YearInReviewBattleTotals,
): YearInReviewBattleTotals => {
  const sum = emptyBattleTotals();
  for (const key of Object.keys(sum) as (keyof YearInReviewBattleTotals)[]) {
    sum[key] = a[key] + b[key];
  }
  return sum;
};

/** The numbers a role card leads with, whichever source they come from. */
export type RoleTotals = Pick<
  YearInReviewBattleTotals,
  | RoleMetric
  | 'kills'
  | 'deathBlows'
  | 'deaths'
  | 'healingSelf'
  | 'damageReceived'
  | 'resurrectionsDone'
>;

export const roleTotalsFromScenarios = (stats: ScenarioStats): RoleTotals => ({
  damage: stats.roles.damage.total,
  healingOthers: stats.roles.healingOthers.total,
  protectionOthers: stats.roles.protectionOthers.total,
  kills: stats.kills,
  deathBlows: stats.deathBlows,
  deaths: stats.deaths,
  healingSelf: stats.healingSelf,
  damageReceived: stats.damageReceived,
  resurrectionsDone: stats.resurrections,
});

export type YearInReviewInstanceRun = {
  id: string;
  instanceId: string;
  instanceName: string;
  start: string;
  end: string;
  completed: boolean;
  encounters: {
    encounterId: string;
    name: string | null;
    completed: boolean;
  }[];
  /** The character's own deaths in the run. */
  deaths: number;
};

export type YearInReviewDungeon = { id: string; name: string };

/**
 * One trip into a dungeon. Dungeons the server splits into wings are joined
 * back into one visit, as the instance runs list does.
 */
export type DungeonVisit = {
  dungeon: YearInReviewDungeon;
  /** The run to link to: the dungeon's main instance when it has one. */
  run: YearInReviewInstanceRun;
  segments: YearInReviewInstanceRun[];
  cleared: boolean;
  seconds: number;
};

/** Runs of one dungeon this far apart are separate visits. */
const VISIT_GAP_MS = 60 * 60 * 1000;

const dungeonOf = (run: YearInReviewInstanceRun): YearInReviewDungeon => {
  const family = getInstanceRunFamily(run.instanceId);
  return family
    ? { id: family.key, name: family.name }
    : { id: run.instanceId, name: run.instanceName };
};

const runCleared = (run: YearInReviewInstanceRun): boolean =>
  run.completed ||
  isLostValeComplete(
    run.instanceId,
    run.encounters
      .filter((e) => e.completed)
      .map((e) => ({ completed: true, encounter: { name: e.name } })),
  );

const visitCleared = (segments: YearInReviewInstanceRun[]): boolean => {
  const family = getInstanceRunFamily(segments[0].instanceId);
  if (!family) return segments.some(runCleared);
  return family.clearIds.every((id) =>
    segments.some((run) => run.instanceId === id && runCleared(run)),
  );
};

const spanSeconds = (segments: YearInReviewInstanceRun[]): number => {
  const start = Math.min(...segments.map((run) => Date.parse(run.start)));
  const end = Math.max(...segments.map((run) => Date.parse(run.end)));
  const seconds = (end - start) / 1000;
  return Number.isFinite(seconds) && seconds > 0 ? seconds : 0;
};

/**
 * Joins the wings of one dungeon into visits. The runs are all one
 * character's, so wings of the same dungeon close together in time belong
 * to the same visit, until the whole dungeon has been cleared.
 */
export const groupDungeonVisits = (
  runs: YearInReviewInstanceRun[],
): DungeonVisit[] => {
  const open = new Map<string, YearInReviewInstanceRun[]>();
  const groups: YearInReviewInstanceRun[][] = [];

  for (const run of [...runs].sort(
    (a, b) => Date.parse(a.start) - Date.parse(b.start),
  )) {
    const family = getInstanceRunFamily(run.instanceId);
    if (!family) {
      groups.push([run]);
      continue;
    }
    const current = open.get(family.key);
    const currentEnd = current
      ? Math.max(...current.map((segment) => Date.parse(segment.end)))
      : 0;
    if (
      current &&
      !visitCleared(current) &&
      Date.parse(run.start) - currentEnd <= VISIT_GAP_MS
    ) {
      current.push(run);
    } else {
      const next = [run];
      open.set(family.key, next);
      groups.push(next);
    }
  }

  return groups.map((segments) => {
    const family = getInstanceRunFamily(segments[0].instanceId);
    return {
      dungeon: dungeonOf(segments[0]),
      run:
        segments.find((run) => run.instanceId === family?.ids[0]) ??
        segments[0],
      segments,
      cleared: visitCleared(segments),
      seconds: spanSeconds(segments),
    };
  });
};

export type DungeonStats = {
  /** Visits, with a dungeon split into wings counted once. */
  runs: number;
  cleared: number;
  bossesDefeated: number;
  distinctBosses: number;
  secondsInside: number;
  deaths: number;
  favourite: Ranked<YearInReviewDungeon>[];
  topBosses: Ranked<string>[];
  /** The quickest full clear of each dungeon, most cleared dungeon first. */
  fastestClears: DungeonVisit[];
};

/** Sums up a character's dungeon runs, whole dungeons at a time. */
export const summarizeInstanceRuns = (
  runs: YearInReviewInstanceRun[],
): DungeonStats => summarizeDungeonRuns([runs]);

/**
 * Sums up several characters' dungeon runs, whole dungeons at a time. Each
 * character's wings are joined into visits on their own.
 */
export const summarizeDungeonRuns = (
  runsByCharacter: readonly YearInReviewInstanceRun[][],
): DungeonStats => {
  const runs = runsByCharacter.flat();
  const visits = runsByCharacter.flatMap(groupDungeonVisits);
  const bosses: string[] = [];
  const bossIds = new Set<string>();
  let bossesDefeated = 0;
  for (const run of runs) {
    for (const encounter of run.encounters) {
      if (!encounter.completed) continue;
      bossesDefeated += 1;
      bossIds.add(encounter.encounterId);
      if (encounter.name) bosses.push(encounter.name);
    }
  }

  const cleared = visits.filter((visit) => visit.cleared && visit.seconds > 0);
  const fastest = new Map<string, DungeonVisit>();
  for (const visit of cleared) {
    const best = fastest.get(visit.dungeon.id);
    if (!best || visit.seconds < best.seconds) {
      fastest.set(visit.dungeon.id, visit);
    }
  }
  const clearsByDungeon = rankBy(
    cleared.map((visit) => visit.dungeon),
    (dungeon) => dungeon.id,
    Number.POSITIVE_INFINITY,
  );

  return {
    runs: visits.length,
    cleared: visits.filter((visit) => visit.cleared).length,
    bossesDefeated,
    distinctBosses: bossIds.size,
    secondsInside: visits.reduce((sum, visit) => sum + visit.seconds, 0),
    deaths: runs.reduce((sum, run) => sum + run.deaths, 0),
    favourite: rankBy(
      visits.map((visit) => visit.dungeon),
      (dungeon) => dungeon.id,
      3,
    ),
    topBosses: rankBy(bosses, (name) => name, 3),
    fastestClears: clearsByDungeon.flatMap(({ item }) => {
      const visit = fastest.get(item.id);
      return visit ? [visit] : [];
    }),
  };
};
