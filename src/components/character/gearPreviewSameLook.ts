import type { Career } from '@/__generated__/graphql';

export type SameLookGroup = {
  slot: string;
  lookGroup: string;
  modelId: number | null;
  itemIds: number[];
};

export type SameLookMatch = {
  kind: 'lookGroup' | 'modelId';
  value: string | number;
  itemIds: number[];
};

export const filterSameLookItemsByCareer = <
  Item extends { careerRestriction: readonly Career[] },
>(
  items: readonly Item[],
  career: Career,
): Item[] =>
  items.filter(
    (item) =>
      item.careerRestriction.length === 0 ||
      item.careerRestriction.includes(career),
  );

export const findSameLookMatch = (
  groups: SameLookGroup[],
  searchSlots: string | string[],
  itemId: string,
  modelId: number,
): SameLookMatch => {
  const slots = Array.isArray(searchSlots) ? searchSlots : [searchSlots];
  const id = Number(itemId);
  const sameGroup = groups.find(
    (group) => slots.includes(group.slot) && group.itemIds.includes(id),
  );
  if (sameGroup) {
    const itemIds = [
      ...new Set(
        groups
          .filter(
            (group) =>
              slots.includes(group.slot) &&
              group.lookGroup === sameGroup.lookGroup,
          )
          .flatMap((group) => group.itemIds),
      ),
    ];
    return { kind: 'lookGroup', value: sameGroup.lookGroup, itemIds };
  }

  const sameModel = [
    ...new Set(
      groups
        .filter(
          (group) => slots.includes(group.slot) && group.modelId === modelId,
        )
        .flatMap((group) => group.itemIds),
    ),
  ];
  return { kind: 'modelId', value: modelId, itemIds: sameModel };
};
