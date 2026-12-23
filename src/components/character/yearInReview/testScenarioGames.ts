import {
  type ScenarioSide,
  type SidedScore,
  type YearInReviewScenario,
  type YearInReviewScenarioEntry,
  sidedScores,
} from './yearInReviewStats';

/**
 * For tests: one of a character's scenarios worked out from its whole
 * scoreboard, as the server works it out for `scenarioGames`.
 */
export const gameFromScoreboard = (
  scenario: Omit<YearInReviewScenario, 'entry' | 'sides'>,
  entries: readonly YearInReviewScenarioEntry[],
  characterId: string,
): YearInReviewScenario => {
  const entry = entries.find((e) => e.character.id === characterId);
  if (!entry) throw new Error(`${characterId} is not on the scoreboard`);
  const side = (score: SidedScore): ScenarioSide => {
    const sided = { teamTotal: 0, teamBest: 0, enemyBest: 0 };
    for (const other of entries) {
      if (other.team === entry.team) {
        sided.teamTotal += other[score];
        if (other !== entry) {
          sided.teamBest = Math.max(sided.teamBest, other[score]);
        }
      } else {
        sided.enemyBest = Math.max(sided.enemyBest, other[score]);
      }
    }
    return sided;
  };
  return {
    ...scenario,
    entry,
    sides: Object.fromEntries(
      sidedScores.map((score) => [score, side(score)]),
    ) as Record<SidedScore, ScenarioSide>,
  };
};
