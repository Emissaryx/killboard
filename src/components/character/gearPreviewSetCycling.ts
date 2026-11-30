export type GearSetCycleOption = {
  id: string;
  aliases?: readonly string[];
};

/** Returns the adjacent set, wrapping at either end of the available catalogue. */
export const adjacentGearSet = <T extends GearSetCycleOption>(
  sets: readonly T[],
  selectedId: string,
  direction: -1 | 1,
): T | undefined => {
  if (!sets.length) return undefined;

  const currentIndex = sets.findIndex((set) => set.id === selectedId || set.aliases?.includes(selectedId));
  const nextIndex = currentIndex < 0
    ? direction > 0 ? 0 : sets.length - 1
    : (currentIndex + direction + sets.length) % sets.length;

  return sets[nextIndex];
};
