import { describe, expect, it } from 'vitest';
import { armorPreviewKind } from './gearPreviewArmorFeedback';
import type { FiguresIndex } from './wartool/npcAssets';

const figures: FiguresIndex = {
  bodies: {
    emm: { race: 2, gender: 1, skeleton: 'emm_skeleton' },
    emf: { race: 2, gender: 2, skeleton: 'emf_skeleton' },
  },
  items: {
    5944: { part: 'armor_mcast_03_b_belt' },
    1: { part: 'robe_body' },
    2: { part: 'cloak', careers: { '9': 'robe_body' } },
  },
  parts: {
    armor_mcast_03_b_belt: ['cmm'],
    robe_pants: ['emm'],
    cloak: ['emf'],
  },
};
const source = {
  textureAtlasId: 0,
  alphaBits: 0,
  variants: 0xffffffff,
  maskArtSwitch: 4281,
  diffuseArtSwitch: 4281,
};
const strings = { 537714: 'emm_acces_mcast_03_b_belt.png' };
const resolve = (
  decal = source,
  body = 'emm',
  names: Record<string, string> = strings,
) =>
  armorPreviewKind(
    figures,
    5944,
    undefined,
    body,
    {
      parts: {
        'armor_mcast_03_b_belt.figpart': {
          requestedVariants: 0,
          decals: [decal],
        },
      },
      switches: {
        4281: { decalValues: { humanMale: 537714, humanFemale: 537715 } },
      },
    },
    names,
  );
describe('armor preview feedback', () => {
  it('recognizes a body decal despite meshes for other rigs', () => {
    expect(resolve()).toBe('decal');
    expect(
      armorPreviewKind(figures, 5944, undefined, 'emm', undefined, {}),
    ).toBe('pending');
  });
  it('requires the selected body, variant, mask and diffuse source', () => {
    expect(resolve(source, 'emf')).toBe('missing');
    expect(resolve(source, 'emm', { 537714: 'dwm_armor.png' })).toBe('missing');
    expect(resolve({ ...source, variants: 0 })).toBe('missing');
    expect(resolve({ ...source, maskArtSwitch: 999 })).toBe('missing');
    expect(resolve({ ...source, diffuseArtSwitch: 999 })).toBe('missing');
  });
  it('does not mistake a missing helm or cloak mesh for body paint', () => {
    for (const textureAtlasId of [1, 2])
      expect(resolve({ ...source, textureAtlasId })).toBe('missing');
  });
  it('preserves career overrides, pants fallback, and missing mappings', () => {
    for (const [id, career, expected] of [
      [1, undefined, 'mesh'],
      [2, '9', 'mesh'],
      [2, undefined, 'missing'],
      [null, undefined, 'missing'],
      [99, undefined, 'missing'],
    ] as const)
      expect(
        armorPreviewKind(
          figures,
          id,
          career,
          'emm',
          { parts: {}, switches: {} },
          {},
        ),
      ).toBe(expected);
  });
});
