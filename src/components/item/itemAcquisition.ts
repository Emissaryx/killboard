/** Reusable acquisition categories for item pages and catalogs. */
export const itemAcquisitionCategoryLabels = {
  questReward: 'Quest reward',
  liveEvent: 'Live event reward',
  tomeUnlock: 'Tome of Knowledge unlock',
  dungeonBossReward: 'Dungeon or boss reward',
  publicQuestReward: 'Public Quest reward',
  rvrScenarioReward: 'RvR or Scenario reward',
  vendorOffer: 'Vendor offer',
  worldDrop: 'World drop',
  chapterInfluence: 'Chapter influence reward',
  creatureDropUnclassified: 'Creature drop (location unclassified)',
  gameObjectDropUnclassified: 'Game-object drop (location unclassified)',
  catalogueOrigin: 'Catalogue origin',
  unknown: 'Unknown acquisition source',
} as const;

export type ItemAcquisitionCategory =
  keyof typeof itemAcquisitionCategoryLabels;
export type ItemAcquisitionEvidence = 'api' | 'catalogue';
export type ItemAcquisitionRole =
  | 'verified-reward'
  | 'additional-offer'
  | 'unclassified'
  | 'catalogue-classification';

export type ItemAcquisitionSource = {
  category: ItemAcquisitionCategory;
  evidence: ItemAcquisitionEvidence;
  label: string;
  role: ItemAcquisitionRole;
  href?: string;
  qualifiers?: string[];
};

const roleOrder: Record<ItemAcquisitionRole, number> = {
  'verified-reward': 0,
  'additional-offer': 1,
  unclassified: 2,
  'catalogue-classification': 3,
};

const categoryOrder: Record<ItemAcquisitionCategory, number> = {
  questReward: 0,
  liveEvent: 1,
  tomeUnlock: 2,
  dungeonBossReward: 3,
  publicQuestReward: 4,
  rvrScenarioReward: 5,
  chapterInfluence: 6,
  vendorOffer: 7,
  worldDrop: 8,
  creatureDropUnclassified: 9,
  gameObjectDropUnclassified: 10,
  catalogueOrigin: 11,
  unknown: 12,
};

/** Keep recorded rewards ahead of later offer/drop records and curated labels. */
export const orderItemAcquisitionSources = <T extends ItemAcquisitionSource>(
  sources: readonly T[],
): T[] =>
  [...sources].sort(
    (left, right) =>
      roleOrder[left.role] - roleOrder[right.role] ||
      categoryOrder[left.category] - categoryOrder[right.category] ||
      left.label.localeCompare(right.label, undefined, { sensitivity: 'base' }),
  );
