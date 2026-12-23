import { describe, expect, it } from 'vitest';
import { Career, EquipSlot, ItemRarity, Stat } from '@/__generated__/graphql';
import {
  type ArmorSetItemSet,
  type ArmorSetPiece,
  type ArmorSetRow,
  armorSetImages,
  armorSetTableColumnWidths,
  armorSetTableLayout,
  armorSetsForCareer,
  summarizeArmorSets,
} from './armorSetSummary';

const warCrest = { id: '208470', name: 'War Crest', iconUrl: 'crest.png' };

const piece = (overrides: Partial<ArmorSetPiece>): ArmorSetPiece => ({
  id: '1',
  name: 'Piece',
  iconUrl: 'icon.png',
  slot: EquipSlot.Body,
  rarity: ItemRarity.VeryRare,
  armor: 100,
  levelRequirement: 10,
  renownRankRequirement: 0,
  careerRestriction: [Career.SwordMaster],
  stats: [],
  soldByVendors: { nodes: [] },
  ...overrides,
});

const itemSet = (
  id: string,
  name: string,
  items: ArmorSetPiece[],
  level = 10,
): ArmorSetItemSet => ({
  id,
  name,
  level,
  items,
  bonuses: [
    {
      itemsRequired: 3,
      bonus: {
        __typename: 'Ability',
        description: 'On Hit: something happens.',
      },
    },
    {
      itemsRequired: 2,
      bonus: {
        __typename: 'ItemStat',
        stat: Stat.Toughness,
        value: 47,
        percentage: false,
      },
    },
  ],
});

describe('armorSetsForCareer', () => {
  const swordMasterKit = itemSet('500', 'Kit', [
    piece({ id: '10' }),
    piece({ id: '11', careerRestriction: [Career.WhiteLion] }),
    piece({ id: '12', careerRestriction: [] }),
  ]);
  // A Zealot set that only matches through its unrestricted jewellery.
  const zealotKit = itemSet('501', 'Devotee Kit', [
    piece({ id: '20', careerRestriction: [Career.Zealot] }),
    piece({ id: '21', careerRestriction: [] }),
  ]);
  const jewellery = itemSet('502', 'Jewels', [
    piece({ id: '30', careerRestriction: [] }),
  ]);

  it('keeps career sets and their usable pieces', () => {
    const sets = armorSetsForCareer(
      [{ id: '1', tier: 2, itemSets: [swordMasterKit, zealotKit, jewellery] }],
      Career.SwordMaster,
    );
    expect(
      sets.map((set) => [set.itemSet.id, set.items.map((item) => item.id)]),
    ).toEqual([
      ['500', ['10', '12']],
      ['502', ['30']],
    ]);
  });

  it('lists an item set once, under its lowest tier', () => {
    const sets = armorSetsForCareer(
      [
        { id: '7', tier: 3, itemSets: [swordMasterKit] },
        { id: '2', tier: 1, itemSets: [swordMasterKit] },
        { id: '9', tier: 4, itemSets: [swordMasterKit] },
      ],
      Career.SwordMaster,
    );
    expect(sets.map((set) => [set.armorSetId, set.tier])).toEqual([['2', 1]]);
  });
});

describe('summarizeArmorSets', () => {
  const devastator = itemSet('500', "Devastator Defender's Kit", [
    piece({
      id: '10',
      name: 'Devastator Platecoat',
      slot: EquipSlot.Body,
      armor: 571,
      levelRequirement: 29,
      renownRankRequirement: 29,
      stats: [
        { stat: Stat.Toughness, value: 26, percentage: false },
        { stat: Stat.Block, value: 1, percentage: false },
      ],
      soldByVendors: {
        nodes: [{ price: 0, requiredItems: [{ count: 61, item: warCrest }] }],
      },
    }),
    piece({
      id: '11',
      name: 'Devastator Taen',
      slot: EquipSlot.Helm,
      armor: 488,
      levelRequirement: 28,
      renownRankRequirement: 28,
      stats: [
        { stat: Stat.Toughness, value: 25, percentage: false },
        { stat: Stat.Wounds, value: 13, percentage: false },
        { stat: Stat.Block, value: 2, percentage: false },
      ],
      soldByVendors: {
        nodes: [{ price: 500, requiredItems: [{ count: 50, item: warCrest }] }],
      },
    }),
    piece({
      id: '12',
      name: 'Devastator Girdment',
      slot: EquipSlot.Belt,
      armor: 0,
      levelRequirement: 27,
    }),
    // A piece the career cannot use is left out.
    piece({ id: '13', careerRestriction: [Career.WhiteLion] }),
  ]);

  const armorSets: ArmorSetRow[] = [
    { id: '3', tier: 3, itemSets: [devastator] },
    {
      id: '1',
      tier: 1,
      itemSets: [
        itemSet('700', "Braggart's Defender Kit", [
          piece({ id: '30', levelRequirement: 8 }),
        ]),
      ],
    },
    // A tier with no sets for the career is not shown.
    { id: '4', tier: 4, itemSets: [] },
  ];

  const tiers = summarizeArmorSets(armorSets, Career.SwordMaster);

  it('groups sets by catalogue tier in ascending order', () => {
    expect(
      tiers.map(({ tier, sets }) => [tier, sets.map((set) => set.id)]),
    ).toEqual([
      [1, ['700']],
      [3, ['500']],
    ]);
  });

  it('orders pieces by paper-doll slot and summarises the set', () => {
    const set = tiers[1].sets[0];
    expect(set.name).toBe("Devastator Defender's Kit");
    expect(set.pieces.map((entry) => entry.id)).toEqual(['11', '10', '12']);
    expect(set.levelRequirement).toBe(29);
    expect(set.renownRankRequirement).toBe(29);
    expect(set.bonuses.map((bonus) => bonus.itemsRequired)).toEqual([2, 3]);
  });

  it('totals stat columns, other stats, armor and costs', () => {
    const set = tiers[1].sets[0];
    expect(set.statColumns).toEqual([Stat.Toughness, Stat.Wounds]);
    expect(set.totals.armor).toBe(1059);
    expect(Object.fromEntries(set.totals.stats)).toEqual({
      [Stat.Toughness]: 51,
      [Stat.Wounds]: 13,
    });
    expect(set.totals.otherStats).toEqual([
      { stat: Stat.Block, value: 3, percentage: true },
    ]);
    expect(set.totals.price).toBe(500);
    expect(set.totals.currencies).toEqual([{ ...warCrest, count: 111 }]);
    expect(set.totals.costIncomplete).toBe(true);
  });

  it('shares one column layout across all sets', () => {
    const layout = armorSetTableLayout(tiers.flatMap(({ sets }) => sets));
    expect(layout).toEqual({
      statColumns: [Stat.Toughness, Stat.Wounds],
      showRenown: true,
      showArmor: true,
      showOther: true,
      showCost: true,
    });
  });

  it('fits the shared columns into the available table width', () => {
    const layout = armorSetTableLayout(tiers.flatMap(({ sets }) => sets));
    const widths = armorSetTableColumnWidths(layout);
    const numberColumns =
      1 + Number(layout.showRenown) + layout.statColumns.length;
    expect(
      widths.piece +
        widths.armor +
        widths.other +
        widths.cost +
        widths.number * numberColumns,
    ).toBeCloseTo(100);
    expect(widths.piece).toBeGreaterThan(0);
    expect(widths.number).toBeGreaterThan(0);
  });
});

const tierFour = (sets: ArmorSetItemSet[]): ArmorSetRow[] => [
  { id: '1', tier: 4, itemSets: sets },
];

const named = (
  id: string,
  name: string,
  level: number,
  renownRankRequirement: number,
): ArmorSetItemSet =>
  itemSet(id, name, [piece({ id, renownRankRequirement })], level);

describe('summarizeArmorSets ordering', () => {
  it('counts only one cloak while retaining both options', () => {
    const [tier] = summarizeArmorSets(
      tierFour([
        itemSet('1', 'Beastlord', [
          piece({ id: '1', slot: EquipSlot.Back }),
          piece({ id: '2', slot: EquipSlot.Back }),
          piece({ id: '3' }),
        ]),
      ]),
      Career.SwordMaster,
    );
    expect(tier.sets[0].backOptions).toHaveLength(2);
    expect(tier.sets[0].totals.armor).toBe(200);
  });

  it('reuses a hosted preview only for identical models, slots and dyes', () => {
    const base = piece({
      modelId: '10',
      basePrimaryDye: null,
      baseSecondaryDye: null,
    });
    const [tier] = summarizeArmorSets(
      tierFour([
        itemSet('1', 'Original', [base]),
        itemSet('2', 'Equivalent', [{ ...base, id: '2' }]),
        itemSet('3', 'Dyed', [{ ...base, basePrimaryDye: { id: '12' } }]),
        itemSet('4', 'Other slot', [{ ...base, slot: EquipSlot.Back }]),
        itemSet('5', 'Unknown', [{ ...base, modelId: null }]),
      ]),
      Career.SwordMaster,
    );
    const images = armorSetImages(tier.sets, Career.SwordMaster, {
      '1': 'sword-master/1.png',
    });
    expect(images.size).toBe(2);
    expect(images.get('2')).toBe(
      'https://images.returnofreckoning.com/killboard/armor-sets/sword-master/1.png',
    );
  });
  it('orders lower renown requirements before higher requirements', () => {
    const sets = summarizeArmorSets(
      tierFour([
        named('a', 'Warlord', 80, 73),
        named('b', 'Sovereign', 70, 78),
      ]),
      Career.SwordMaster,
    );
    expect(
      sets[0].sets.map((set) => [
        set.name,
        set.level,
        set.renownRankRequirement,
      ]),
    ).toEqual([
      ['Warlord', 80, 73],
      ['Sovereign', 70, 78],
    ]);
  });

  it('preserves item set level ordering when renown requirements tie', () => {
    const sets = summarizeArmorSets(
      tierFour([
        named('a', 'Sovereign', 70, 78),
        named('b', 'Conqueror', 50, 78),
        named('c', 'Ruin', 55, 78),
      ]),
      Career.SwordMaster,
    );
    expect(sets[0].sets.map((set) => set.name)).toEqual([
      'Conqueror',
      'Ruin',
      'Sovereign',
    ]);
  });
});
