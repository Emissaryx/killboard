import {
  type Career,
  EquipSlot,
  type ItemRarity,
  Stat,
} from '@/__generated__/graphql';
import { isPercentage } from '@/utils';
import { sovereignSets } from './sovereign';
import { playerAccessibleItemOffers } from '@/utils/publicItemCosts';

export type ArmorSetStatLine = {
  stat: Stat;
  value: number;
  percentage: boolean;
};

export type ArmorSetBonus = {
  itemsRequired: number;
  bonus:
    | { __typename: 'ItemStat'; stat: Stat; value: number; percentage: boolean }
    | { __typename: 'Ability'; description?: string | null };
};

export type ArmorSetCost = {
  price: number;
  requiredItems: readonly {
    count: number;
    item: { id: string; name: string; iconUrl: string };
  }[];
};

export type ArmorSetPiece = {
  id: string;
  modelId?: string | null;
  basePrimaryDye?: { id: string } | null;
  baseSecondaryDye?: { id: string } | null;
  name: string;
  iconUrl: string;
  slot: EquipSlot;
  rarity: ItemRarity;
  armor: number;
  levelRequirement: number;
  renownRankRequirement: number;
  careerRestriction: readonly Career[];
  stats: readonly ArmorSetStatLine[];
  soldByVendors?: {
    nodes?: readonly ArmorSetCost[] | null;
  } | null;
};

/** An item set in the armor set catalogue, with its pieces. */
export type ArmorSetItemSet<Item extends ArmorSetMember = ArmorSetPiece> = {
  id: string;
  name: string;
  level: number;
  items: readonly Item[];
  bonuses: readonly ArmorSetBonus[];
};

/** An armor set catalogue entry: one tier and the item sets it covers. */
export type ArmorSetRow<
  Set extends { items: readonly ArmorSetMember[] } = ArmorSetItemSet,
> = {
  id: string;
  tier: number;
  itemSets: readonly Set[];
};

type ArmorSetMember = { careerRestriction: readonly Career[] };

export type ArmorSetTotals = {
  armor: number;
  stats: Map<Stat, number>;
  otherStats: ArmorSetStatLine[];
  price: number;
  currencies: { id: string; name: string; iconUrl: string; count: number }[];
  /** True when at least one piece has no known vendor cost. */
  costIncomplete: boolean;
};

export type ArmorSetSummary = {
  backOptions: ArmorSetPiece[];
  id: string;
  name: string;
  /** The item set's own level, used to order sets within a tier. */
  level: number;
  tier: number;
  levelRequirement: number;
  renownRankRequirement: number;
  pieces: ArmorSetPiece[];
  bonuses: readonly ArmorSetBonus[];
  /** Flat attribute columns shown for this set, in display order. */
  statColumns: Stat[];
  totals: ArmorSetTotals;
};

export type ArmorSetTier = {
  tier: number;
  sets: ArmorSetSummary[];
};

const appearanceKey = (pieces: readonly ArmorSetPiece[]) => {
  if (
    !pieces.length ||
    pieces.some(
      (piece) =>
        !piece.modelId ||
        piece.modelId === '0' ||
        piece.basePrimaryDye === undefined ||
        piece.baseSecondaryDye === undefined,
    )
  )
    return;
  if (new Set(pieces.map((piece) => piece.slot)).size !== pieces.length) return;
  return pieces
    .map((piece) =>
      [
        piece.slot,
        piece.modelId,
        piece.basePrimaryDye?.id,
        piece.baseSecondaryDye?.id,
      ].join(':'),
    )
    .sort()
    .join('|');
};

export const armorSetImages = (
  sets: readonly ArmorSetSummary[],
  career: Career,
  index: Record<string, string> = {},
) => {
  const { main, off } = sovereignSets[career];
  const images = new Map<string, string>();
  const byAppearance = new Map<string, string>();
  for (const set of sets) {
    const path = index[set.id === off ? main : set.id];
    if (!path) continue;
    const relative = path.replace(/^\/armor-set-previews\//, '');
    const url = `https://images.returnofreckoning.com/killboard/armor-sets/${relative}`;
    images.set(set.id, url);
    const key = appearanceKey(set.pieces);
    if (key) byAppearance.set(key, url);
  }
  for (const set of sets) {
    if (images.has(set.id)) continue;
    const key = appearanceKey(set.pieces);
    const matching = key && byAppearance.get(key);
    if (matching) images.set(set.id, matching);
  }
  return images;
};

/** Flat stats that get their own column, in the order they are shown. */
export const ARMOR_SET_STAT_COLUMNS: readonly Stat[] = [
  Stat.Strength,
  Stat.BallisticSkill,
  Stat.Intelligence,
  Stat.Willpower,
  Stat.Toughness,
  Stat.Wounds,
  Stat.Initiative,
  Stat.WeaponSkill,
  Stat.SpiritResistance,
  Stat.ElementalResistance,
  Stat.CorporealResistance,
];

const SLOT_ORDER: readonly EquipSlot[] = [
  EquipSlot.Helm,
  EquipSlot.Shoulder,
  EquipSlot.Back,
  EquipSlot.Body,
  EquipSlot.Gloves,
  EquipSlot.Belt,
  EquipSlot.Boots,
  EquipSlot.Jewellery1,
  EquipSlot.Jewellery2,
  EquipSlot.Jewellery3,
  EquipSlot.Jewellery4,
  EquipSlot.MainHand,
  EquipSlot.OffHand,
  EquipSlot.EitherHand,
  EquipSlot.RangedWeapon,
];

const slotRank = (slot: EquipSlot): number => {
  const index = SLOT_ORDER.indexOf(slot);
  return index === -1 ? SLOT_ORDER.length : index;
};

export const usableByCareer = (
  restrictions: readonly Career[],
  career: Career,
): boolean => restrictions.length === 0 || restrictions.includes(career);

/** Displays a stat as a percentage when the API flags it or the stat is always a percentage. */
export const isPercentStat = (line: {
  stat: Stat;
  percentage: boolean;
}): boolean => line.percentage || isPercentage(line.stat) === '%';

/**
 * Whether an item set belongs to a career. Sets made for another career can
 * still contain unrestricted jewellery, so at least one piece must name the
 * career unless no piece is restricted at all.
 */
const isCareerItemSet = (
  items: readonly ArmorSetMember[],
  career: Career,
): boolean =>
  items.some((item) => item.careerRestriction.includes(career)) ||
  (items.length > 0 &&
    items.every((item) => item.careerRestriction.length === 0));

export type CareerItemSet<Set extends { items: readonly ArmorSetMember[] }> = {
  armorSetId: string;
  tier: number;
  itemSet: Set;
  /** The set's pieces usable by the career. */
  items: Set['items'][number][];
};

/**
 * The catalogue's item sets for a career, each listed once under its lowest
 * tier and with only the pieces the career can use.
 */
export const armorSetsForCareer = <
  Set extends { id: string; items: readonly ArmorSetMember[] },
>(
  armorSets: readonly ArmorSetRow<Set>[],
  career: Career,
): CareerItemSet<Set>[] => {
  const byItemSet = new Map<string, CareerItemSet<Set>>();
  for (const armorSet of armorSets) {
    for (const itemSet of armorSet.itemSets) {
      if (!isCareerItemSet(itemSet.items, career)) continue;
      const existing = byItemSet.get(itemSet.id);
      if (existing && existing.tier <= armorSet.tier) continue;
      byItemSet.set(itemSet.id, {
        armorSetId: armorSet.id,
        tier: armorSet.tier,
        itemSet,
        items: itemSet.items.filter((item) =>
          usableByCareer(item.careerRestriction, career),
        ),
      });
    }
  }
  return [...byItemSet.values()];
};

export const sumTotals = (
  pieces: readonly ArmorSetPiece[],
  statColumns: readonly Stat[],
): ArmorSetTotals => {
  const stats = new Map<Stat, number>();
  const other = new Map<string, ArmorSetStatLine>();
  const currencies = new Map<
    string,
    { id: string; name: string; iconUrl: string; count: number }
  >();
  let armor = 0;
  let price = 0;
  let costIncomplete = false;

  for (const piece of pieces) {
    armor += piece.armor;
    for (const line of piece.stats) {
      if (statColumns.includes(line.stat) && !isPercentStat(line)) {
        stats.set(line.stat, (stats.get(line.stat) ?? 0) + line.value);
      } else {
        const key = `${line.stat}:${isPercentStat(line)}`;
        const existing = other.get(key);
        other.set(key, {
          stat: line.stat,
          percentage: isPercentStat(line),
          value: (existing?.value ?? 0) + line.value,
        });
      }
    }
    const cost = playerAccessibleItemOffers(piece.soldByVendors?.nodes)[0];
    if (!cost) {
      costIncomplete = true;
      continue;
    }
    price += cost.price;
    for (const required of cost.requiredItems) {
      const existing = currencies.get(required.item.id);
      currencies.set(required.item.id, {
        ...required.item,
        count: (existing?.count ?? 0) + required.count,
      });
    }
  }

  return {
    armor,
    stats,
    otherStats: [...other.values()],
    price,
    currencies: [...currencies.values()],
    costIncomplete,
  };
};

/**
 * A career's armor sets grouped by catalogue tier, ordered within a tier by
 * renown, item set level, level requirement and name.
 */
export const summarizeArmorSets = (
  armorSets: readonly ArmorSetRow[],
  career: Career,
): ArmorSetTier[] => {
  const sets: ArmorSetSummary[] = [];
  for (const { tier, itemSet, items } of armorSetsForCareer(
    armorSets,
    career,
  )) {
    if (items.length === 0) continue;
    const pieces = items.toSorted(
      (left, right) =>
        slotRank(left.slot) - slotRank(right.slot) ||
        left.name.localeCompare(right.name),
    );
    const statColumns = ARMOR_SET_STAT_COLUMNS.filter((stat) =>
      pieces.some((piece) =>
        piece.stats.some((line) => line.stat === stat && !isPercentStat(line)),
      ),
    );

    const backOptions = pieces.filter((piece) => piece.slot === EquipSlot.Back);
    const equipped = pieces.filter(
      (piece) => piece.slot !== EquipSlot.Back || piece === backOptions[0],
    );
    sets.push({
      backOptions,
      id: itemSet.id,
      name: itemSet.name,
      level: itemSet.level,
      tier,
      levelRequirement: Math.max(
        ...pieces.map((piece) => piece.levelRequirement),
      ),
      renownRankRequirement: Math.max(
        ...pieces.map((piece) => piece.renownRankRequirement),
      ),
      pieces,
      bonuses: itemSet.bonuses.toSorted(
        (left, right) => left.itemsRequired - right.itemsRequired,
      ),
      statColumns,
      totals: sumTotals(equipped, statColumns),
    });
  }

  const tiers = new Map<number, ArmorSetSummary[]>();
  for (const set of sets) {
    const tierSets = tiers.get(set.tier) ?? [];
    tierSets.push(set);
    tiers.set(set.tier, tierSets);
  }

  return [...tiers.entries()]
    .toSorted(([left], [right]) => left - right)
    .map(([tier, tierSets]) => ({
      tier,
      sets: tierSets.toSorted(
        (left, right) =>
          left.renownRankRequirement - right.renownRankRequirement ||
          left.level - right.level ||
          left.levelRequirement - right.levelRequirement ||
          left.name.localeCompare(right.name),
      ),
    }));
};

export type ArmorSetTableLayout = {
  statColumns: Stat[];
  showRenown: boolean;
  showArmor: boolean;
  showOther: boolean;
  showCost: boolean;
};

export type ArmorSetTableColumnWidths = {
  piece: number;
  number: number;
  armor: number;
  other: number;
  cost: number;
};

/** Percentages share the available table width without forcing desktop overflow. */
export const armorSetTableColumnWidths = (
  layout: ArmorSetTableLayout,
): ArmorSetTableColumnWidths => {
  const widths = {
    piece: 24,
    armor: layout.showArmor ? 6 : 0,
    other: layout.showOther ? 12 : 0,
    cost: layout.showCost ? 13 : 0,
  };
  const numberColumns =
    1 + Number(layout.showRenown) + layout.statColumns.length;
  const number =
    (100 - widths.piece - widths.armor - widths.other - widths.cost) /
    numberColumns;
  return { ...widths, number };
};

/** Columns shared by all set tables on a page, so the tables line up. */
export const armorSetTableLayout = (
  sets: readonly ArmorSetSummary[],
): ArmorSetTableLayout => ({
  statColumns: ARMOR_SET_STAT_COLUMNS.filter((stat) =>
    sets.some((set) => set.statColumns.includes(stat)),
  ),
  showRenown: sets.some((set) => set.renownRankRequirement > 0),
  showArmor: sets.some((set) => set.totals.armor > 0),
  showOther: sets.some((set) => set.totals.otherStats.length > 0),
  showCost: sets.some((set) =>
    set.pieces.some((piece) => (piece.soldByVendors?.nodes?.length ?? 0) > 0),
  ),
});
