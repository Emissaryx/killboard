import type { Career } from '@/__generated__/graphql';
import type { CharacterYearInReview } from './useCharacterYearInReview';
import {
  type RoleFocus,
  type RoleTotals,
  addBattleTotals,
  peakIndex,
  roleFocusOf,
  roleTotalsFromScenarios,
} from './yearInReviewStats';

/** Below this, rankings of victims, companions and zones say little. */
export const MIN_KILLS_FOR_KILL_CARDS = 10;

export type MonthMetric = 'kills' | 'skirmishes' | 'scenarios';

/** What a character's review leads with, worked out once for the page and its share card. */
export type CharacterYearFacts = {
  focus: RoleFocus;
  /** Healers and tanks are measured by the fights they join, not their kills. */
  leadsWithRole: boolean;
  /** Enough kills for rankings of victims, companions and zones to say something. */
  hasKills: boolean;
  monthMetric: MonthMetric;
  monthValues: number[];
  peakMonth: number | null;
  /**
   * Damage, healing and protection over every skirmish of the year when the
   * server could add them up, otherwise over the scenarios.
   */
  roleTotals: RoleTotals;
  kdr: number | null;
};

/**
 * What the character mostly did comes from their battle totals, or from
 * their scenarios when the totals are missing; check that whichever is used
 * has loaded.
 */
export const characterYearFacts = (
  data: CharacterYearInReview,
  career: Career,
): CharacterYearFacts => {
  const { totals, scenarios } = data;
  const roleTotals = data.battle
    ? addBattleTotals(data.battle.rvr, data.battle.scenarios)
    : roleTotalsFromScenarios(scenarios);
  const focus = roleFocusOf(career, roleTotals);
  const leadsWithRole = focus !== 'damage';
  const skirmishesByMonth = data.months.every((m) => m.skirmishes != null);
  const monthMetric: MonthMetric = !leadsWithRole
    ? 'kills'
    : skirmishesByMonth && (totals.skirmishes ?? 0) > 0
      ? 'skirmishes'
      : 'scenarios';
  const monthValues = data.months.map((m) => m[monthMetric] ?? 0);

  return {
    focus,
    leadsWithRole,
    hasKills: totals.kills >= MIN_KILLS_FOR_KILL_CARDS,
    monthMetric,
    monthValues,
    peakMonth: peakIndex(monthValues),
    roleTotals,
    kdr: totals.deaths > 0 ? totals.kills / totals.deaths : null,
  };
};
