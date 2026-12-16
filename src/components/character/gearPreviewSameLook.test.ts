import { describe, expect, it } from 'vitest';
import {
  type SameLookGroup,
  filterSameLookItemsByCareer,
  findSameLookMatch,
} from './gearPreviewSameLook';
import { Career } from '@/__generated__/graphql';

const groups: SameLookGroup[] = [
  {
    slot: 'BACK',
    lookGroup: 'cloak:8298:gold',
    modelId: 8298,
    itemIds: [207813, 12983183],
  },
  {
    slot: 'BACK',
    lookGroup: 'cloak:8299:silver',
    modelId: 8299,
    itemIds: [207814, 12983184],
  },
  {
    slot: 'HELM',
    lookGroup: 'helm:8298:gold',
    modelId: 8298,
    itemIds: [308813],
  },
];

describe('findSameLookMatch', () => {
  it('returns all item identities in the selected look group', () => {
    expect(findSameLookMatch(groups, 'BACK', '207813', 8298)).toEqual({
      kind: 'lookGroup',
      value: 'cloak:8298:gold',
      itemIds: [207813, 12983183],
    });
  });

  it('uses exact slot and model identity when no look-group item is indexed', () => {
    expect(findSameLookMatch(groups, 'SHOULDER', '500', 8298)).toEqual({
      kind: 'modelId',
      value: 8298,
      itemIds: [],
    });
  });

  it('does not match look groups across equipment slots', () => {
    expect(findSameLookMatch(groups, 'HELM', '207813', 8298)).toEqual({
      kind: 'modelId',
      value: 8298,
      itemIds: [308813],
    });
  });

  it('unions a look group across the accepted slot aliases', () => {
    const aliases = [
      ...groups,
      {
        slot: 'EITHER_HAND',
        lookGroup: 'weapon:9000:gold',
        modelId: 9000,
        itemIds: [600, 601],
      },
    ];
    const result = findSameLookMatch(
      aliases,
      ['MAIN_HAND', 'EITHER_HAND'],
      '600',
      9000,
    );
    expect(result.itemIds).toEqual([600, 601]);
  });
});

describe('filterSameLookItemsByCareer', () => {
  const items = [
    { id: 'same-career', careerRestriction: [Career.KnightOfTheBlazingSun] },
    { id: 'unrestricted', careerRestriction: [] },
    { id: 'wrong-career', careerRestriction: [Career.Archmage] },
  ];

  it('keeps same-career and unrestricted items while excluding other careers', () => {
    expect(
      filterSameLookItemsByCareer(items, Career.KnightOfTheBlazingSun).map(
        (item) => item.id,
      ),
    ).toEqual(['same-career', 'unrestricted']);
  });

  it('returns an empty result when no item is usable by the career', () => {
    expect(
      filterSameLookItemsByCareer(
        [{ id: 'wrong-career', careerRestriction: [Career.Archmage] }],
        Career.KnightOfTheBlazingSun,
      ),
    ).toEqual([]);
  });

  it('keeps unrestricted items when they are the only matches', () => {
    expect(
      filterSameLookItemsByCareer(
        [{ id: 'unrestricted', careerRestriction: [] }],
        Career.KnightOfTheBlazingSun,
      ),
    ).toEqual([{ id: 'unrestricted', careerRestriction: [] }]);
  });
});
