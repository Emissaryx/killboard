import { describe, expect, it } from 'vitest';
import { Archetype } from '@/__generated__/graphql';
import { encounterArchetypeCounts } from './InstanceEncounterRun';

describe('instance encounter archetype summary', () => {
  it('uses recorded roles even when damage and healing suggest another role', () => {
    const entries = [
      { archetype: Archetype.Healer, damage: 1000, healing: 1 },
      { archetype: Archetype.MeleeDps, damage: 1, healing: 1000 },
      { archetype: Archetype.RangedDps, damage: 0, healing: 0 },
      { archetype: Archetype.Tank, damage: 1, healing: 500 },
    ];
    expect(encounterArchetypeCounts(entries)).toEqual({
      numTanks: 1,
      numHealers: 1,
      numDPS: 2,
    });
  });

  it('handles empty encounters', () => {
    expect(encounterArchetypeCounts([])).toEqual({
      numTanks: 0,
      numHealers: 0,
      numDPS: 0,
    });
  });
});
