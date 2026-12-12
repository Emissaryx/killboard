import { describe, expect, it } from 'vitest';
import { Career } from '@/__generated__/graphql';
import imageIndex from '@/data/armorSetPreviewImages.json';
import variants from '@/data/armorSetVariants.json';
import { sovereignSets } from './sovereign';
import catalogueGaps from '../../../public/armor-set-previews/catalogue-gaps.json';

describe('armor set preview index', () => {
  it('resolves only career-relative hosted paths and shares specialization artwork', () => {
    for (const career of Object.values(Career)) {
      const { main, off } = sovereignSets[career];
      const models = variants[career];
      expect(Object.keys(models).length).toBeGreaterThan(0);
      for (const [gender, entries] of Object.entries(models)) {
        const images: Record<string, string> = entries;
        expect(images[main]).toBeTruthy();
        expect(images[off]).toEqual(images[main]);
        for (const path of Object.values(images)) {
          const [slug, ...parts] = path.split('/');
          expect(slug).toBe(career.toLowerCase().replaceAll('_', '-'));
          expect(parts.pop()).toMatch(/^\d+\.png$/);
          if (parts.length) expect(parts).toEqual([gender.toLowerCase()]);
        }
      }
    }
  });
  it('contains 35 valid image paths for every career', () => {
    expect(Object.keys(imageIndex).toSorted()).toEqual(
      Object.values(Career).toSorted(),
    );
    for (const [career, images] of Object.entries(imageIndex)) {
      expect(Object.keys(images), career).toHaveLength(35);
      expect(
        Object.values(images).every((image) =>
          /^\/armor-set-previews\/[a-z-]+\/\d+\.png$/.test(image),
        ),
        career,
      ).toBe(true);
    }
    const allPaths = Object.values(imageIndex).flatMap((images) =>
      Object.values(images),
    );
    expect(allPaths).toHaveLength(840);
    expect(new Set(allPaths).size).toBe(700);
  });

  it('records catalogue rows whose item IDs are not exposed by production API', () => {
    expect(catalogueGaps.rows).toHaveLength(72);
    expect(catalogueGaps.unavailableModels).toEqual([]);
    expect(new Set(catalogueGaps.rows.map(({ career }) => career)).size).toBe(
      24,
    );
  });
});
