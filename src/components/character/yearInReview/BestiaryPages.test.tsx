import { describe, expect, it } from 'vitest';
import { Career } from '@/__generated__/graphql';
import {
  bestiaryOf,
  bestiaryPages,
  loreRoom,
  splitLore,
} from './BestiaryPages';
import { careerBestiary } from './careerBestiary';

describe('splitLore', () => {
  it('flows the lore on word by word, mid-sentence', () => {
    expect(splitLore(['One two three. Four five six.'], 12)).toEqual([
      ['One two'],
      ['three. Four five six.'],
    ]);
  });

  it('keeps later paragraphs whole on the facing page', () => {
    expect(splitLore(['One two three.', 'Four five.', 'Six.'], 20)).toEqual([
      ['One two three.'],
      ['Four five.', 'Six.'],
    ]);
  });

  it('keeps it all under the portrait when it fits', () => {
    expect(splitLore(['Short.'], 100)).toEqual([['Short.'], []]);
  });

  it('gives a name on two lines less room', () => {
    expect(loreRoom('Empire, Knight of the Blazing Sun')).toBeLessThan(
      loreRoom('Chaos, Chosen'),
    );
  });
});

describe('bestiaryPages', () => {
  const careers = [
    { item: Career.WarriorPriest, count: 9 },
    { item: Career.Marauder, count: 5 },
    { item: Career.Engineer, count: 2 },
    { item: Career.WitchHunter, count: 1 },
  ];

  it('opens on the most hunted career, with the rest of the lore and the next three facing it', () => {
    const bestiary = bestiaryOf(careers);
    expect(bestiary?.species).toBe(careerBestiary[Career.WarriorPriest]);
    expect(bestiary?.others.map((c) => c.item)).toEqual([
      Career.Marauder,
      Career.Engineer,
      Career.WitchHunter,
    ]);
    expect(
      bestiaryPages(bestiary!, 'Most hunted').map((page) => page.id),
    ).toEqual(['hunted', 'hunted-lore']);
  });

  it('gives the next most hunted a page of their own when the lore fills the facing page', () => {
    const bestiary = bestiaryOf([
      { item: Career.ShadowWarrior, count: 3 },
      ...careers,
    ]);
    expect(
      bestiaryPages(bestiary!, 'Most hunted').map((page) => page.id),
    ).toEqual(['hunted', 'hunted-lore', 'hunted-more']);
  });

  it('lays the nemesis out the same way, under its own page ids', () => {
    const bestiary = bestiaryOf(careers);
    expect(
      bestiaryPages(bestiary!, 'Your nemesis', 'nemesis').map(
        (page) => page.id,
      ),
    ).toEqual(['nemesis', 'nemesis-lore']);
  });

  it('has no entry when no career was hunted', () => {
    expect(bestiaryOf([])).toBeNull();
  });

  it('has an entry, with lore, for every career', () => {
    for (const career of Object.values(Career)) {
      expect(careerBestiary[career].lore.length).toBeGreaterThan(0);
    }
  });
});
