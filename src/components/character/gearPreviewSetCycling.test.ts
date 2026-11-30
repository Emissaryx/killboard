import { describe, expect, it } from 'vitest';
import { adjacentGearSet } from './gearPreviewSetCycling';

const sets = [
  { id: 'first', aliases: ['first-alias'] },
  { id: 'middle' },
  { id: 'last', aliases: ['last-alias'] },
] as const;

describe('adjacentGearSet', () => {
  it('wraps next and previous selection at both ends', () => {
    expect(adjacentGearSet(sets, 'last', 1)?.id).toBe('first');
    expect(adjacentGearSet(sets, 'first', -1)?.id).toBe('last');
  });

  it('cycles from an aliased visual set as its canonical option', () => {
    expect(adjacentGearSet(sets, 'first-alias', 1)?.id).toBe('middle');
    expect(adjacentGearSet(sets, 'last-alias', -1)?.id).toBe('middle');
  });

  it('starts at the appropriate boundary when selection is unknown', () => {
    expect(adjacentGearSet(sets, 'missing', 1)?.id).toBe('first');
    expect(adjacentGearSet(sets, 'missing', -1)?.id).toBe('last');
  });

  it('returns no selection for an empty catalogue', () => {
    expect(adjacentGearSet([], 'missing', 1)).toBeUndefined();
    expect(adjacentGearSet([], 'missing', -1)).toBeUndefined();
  });

  it('keeps a single-set catalogue stable when cycling either direction', () => {
    const onlySet = [{ id: 'only' }];
    expect(adjacentGearSet(onlySet, 'only', 1)).toBe(onlySet[0]);
    expect(adjacentGearSet(onlySet, 'only', -1)).toBe(onlySet[0]);
  });
});
