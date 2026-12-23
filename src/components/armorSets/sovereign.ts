import type { Career } from '@/__generated__/graphql';
import type { ArmorSetItemSet, ArmorSetRow } from './armorSetSummary';

export const sovereignSets = {
  ARCHMAGE: { main: '4491', off: '4683', item: '436443' },
  BLACK_GUARD: { main: '4500', off: '4692', item: '436536' },
  BLACK_ORC: { main: '4492', off: '4684', item: '436528' },
  BRIGHT_WIZARD: { main: '4486', off: '4678', item: '436438' },
  CHOPPA: { main: '4493', off: '4685', item: '436529' },
  CHOSEN: { main: '4496', off: '4688', item: '436532' },
  DISCIPLE_OF_KHAINE: { main: '4502', off: '4694', item: '436538' },
  ENGINEER: { main: '4483', off: '4675', item: '436435' },
  IRON_BREAKER: { main: '4480', off: '4672', item: '436432' },
  KNIGHT_OF_THE_BLAZING_SUN: { main: '4485', off: '4677', item: '436437' },
  MAGUS: { main: '4499', off: '4691', item: '436535' },
  MARAUDER: { main: '4497', off: '4689', item: '436533' },
  RUNE_PRIEST: { main: '4482', off: '4674', item: '436434' },
  SHADOW_WARRIOR: { main: '4489', off: '4681', item: '436441' },
  SHAMAN: { main: '4494', off: '4686', item: '436530' },
  SLAYER: { main: '4481', off: '4673', item: '436433' },
  SORCERER: { main: '4503', off: '4695', item: '436539' },
  SQUIG_HERDER: { main: '4495', off: '4687', item: '436531' },
  SWORD_MASTER: { main: '4488', off: '4680', item: '436440' },
  WARRIOR_PRIEST: { main: '4487', off: '4679', item: '436439' },
  WHITE_LION: { main: '4490', off: '4682', item: '436442' },
  WITCH_ELF: { main: '4501', off: '4693', item: '436537' },
  WITCH_HUNTER: { main: '4484', off: '4676', item: '436436' },
  ZEALOT: { main: '4498', off: '4690', item: '436534' },
} satisfies Record<Career, { main: string; off: string; item: string }>;

export const withSecondarySovereign = (
  rows: readonly ArmorSetRow[],
  career: Career,
  secondary?: ArmorSetItemSet | null,
): readonly ArmorSetRow[] => {
  const { main, off, item } = sovereignSets[career];
  if (
    secondary?.id !== off ||
    !secondary.items.some(
      (piece) => piece.id === item && piece.careerRestriction.includes(career),
    )
  )
    return rows;
  if (rows.some((row) => row.itemSets.some((set) => set.id === off)))
    return rows;
  const primary = rows.find((row) =>
    row.itemSets.some((set) => set.id === main),
  );
  if (!primary) return rows;
  return [...rows, { id: '42', tier: primary.tier, itemSets: [secondary] }];
};
