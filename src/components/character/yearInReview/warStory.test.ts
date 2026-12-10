import { describe, expect, it } from 'vitest';
import { Career, type WarStoryKillFragment } from '@/__generated__/graphql';
import { mapPoint, scoreOf, toStoryKill } from './warStory';

const bounds = {
  nwCornerX: 1000,
  nwCornerY: 2000,
  seCornerX: 3000,
  seCornerY: 6000,
};

const character = (id: string, career = Career.Zealot) => ({
  id,
  name: `C${id}`,
  career,
});

const attacker = (id: string, damagePercent: number) => ({
  damagePercent,
  level: 40,
  renownRank: 80,
  character: character(id),
  guild: null,
});

const kill = (
  overrides: Partial<WarStoryKillFragment> = {},
): WarStoryKillFragment => ({
  id: '7',
  time: '2026-01-09T21:27:50Z',
  position: {
    zoneId: '34',
    x: 2000,
    y: 3000,
    zone: { name: 'Thunder Valley' },
    mapSetup: bounds,
  },
  scenario: { id: '2005', name: 'Thunder Valley' },
  victim: {
    level: 38,
    renownRank: 60,
    character: character('9', Career.Magus),
    guild: { id: '5', name: 'Prey' },
  },
  attackers: [attacker('2', 30), attacker('1', 60), attacker('3', 10)],
  deathblow: { id: '3' },
  damageSources: [
    {
      __typename: 'PlayerKillDamage',
      attacker: { id: '1' },
      abilities: [
        { damageAmount: 100, ability: { name: 'Small', iconUrl: 's.png' } },
        { damageAmount: 900, ability: { name: 'Big', iconUrl: 'b.png' } },
      ],
    },
    {
      __typename: 'PlayerKillDamage',
      attacker: { id: '3' },
      abilities: [{ damageAmount: 50, ability: null }],
    },
  ],
  ...overrides,
});

describe('mapPoint', () => {
  it('places a position on its zone map, from the top left', () => {
    expect(mapPoint(2000, 3000, bounds)).toEqual({ left: 50, top: 25 });
  });

  it('leaves out positions off the map, or a map without size', () => {
    expect(mapPoint(500, 3000, bounds)).toBeNull();
    expect(
      mapPoint(1, 1, {
        nwCornerX: 0,
        nwCornerY: 0,
        seCornerX: 0,
        seCornerY: 0,
      }),
    ).toBeNull();
  });
});

describe('toStoryKill', () => {
  it("tells a kill from the account's character's side", () => {
    const story = toStoryKill(kill(), ['1', '42'], 'kill');

    expect(story.time).toEqual(new Date('2026-01-09T21:27:50Z'));
    expect(story.place).toEqual({
      zoneId: '34',
      zoneName: 'Thunder Valley',
      point: { left: 50, top: 25 },
    });
    expect(story.victim.character.id).toBe('9');
    expect(story.attacker?.character.id).toBe('1');
    // Their most damaging ability, not the first listed.
    expect(story.ability).toEqual({ name: 'Big', iconUrl: 'b.png' });
    expect(story.others.map((c) => c.id)).toEqual(['2', '3']);
  });

  it('names whoever struck the killing blow for a death', () => {
    const story = toStoryKill(kill(), ['9'], 'death');

    expect(story.attacker?.character.id).toBe('3');
    // Auto attack has no ability.
    expect(story.ability).toBeNull();
    expect(story.others.map((c) => c.id)).toEqual(['1', '2']);
  });

  it('falls back to the most damaging attacker without a killing blow', () => {
    const story = toStoryKill(kill({ deathblow: null }), ['9'], 'death');

    expect(story.attacker?.character.id).toBe('1');
  });
});

describe('scoreOf', () => {
  it("puts the character's side first", () => {
    expect(scoreOf([500, 120], 0)).toEqual({ ours: 500, theirs: 120 });
    expect(scoreOf([500, 120], 1)).toEqual({ ours: 120, theirs: 500 });
  });

  it('has no score without both sides', () => {
    expect(scoreOf(null, 0)).toBeNull();
    expect(scoreOf([500], 0)).toBeNull();
    expect(scoreOf([500, 120], null)).toBeNull();
  });
});
