import { describe, expect, it } from 'vitest';
import { appearanceSourcesFromRecords } from './armoryAppearanceRecords';

const tintSet = {
  maskSourceIndex: 6153,
  colorSourceIndex: 6153,
  tintSourceIndex: 6155,
  dye1Red: 92,
};
const body = {
  id: '1',
  name: 'base_body_01.figpart',
  record: { id: 1, sourceIndex: 27540, requestedVariants: 0, decals: [] },
  artSwitches: [{ id: 0, decalValues: { darkElfFemale: 4558 }, colors: null }],
  textures: [{ id: '4558', name: 'def_base_body_01.png' }],
  tintSets: [],
};
const gloves = {
  id: '900',
  name: 'DE_Armor_SO_06_Gloves.figpart',
  record: { id: 900, sourceIndex: 6150, requestedVariants: 8, decals: [] },
  artSwitches: [],
  textures: [{ id: '6153', name: 'def_armor_so_06_gloves.png' }],
  tintSets: [tintSet],
};

describe('appearanceSourcesFromRecords', () => {
  const sources = appearanceSourcesFromRecords({
    appearanceModel: { figureParts: [body] },
    items: [
      { figurePart: gloves },
      { figurePart: null },
      { figurePart: { ...gloves, id: '901', name: 'belt.figpart' } },
    ],
  });

  it('keys body and item parts by lower-case file name, records unchanged', () => {
    expect(Object.keys(sources.appearance.parts)).toEqual([
      'base_body_01.figpart',
      'de_armor_so_06_gloves.figpart',
      'belt.figpart',
    ]);
    expect(sources.appearance.parts['base_body_01.figpart']).toBe(body.record);
  });

  it('keeps art switch 0', () => {
    expect(sources.appearance.switches['0']).toBe(body.artSwitches[0]);
  });

  it('names textures, and parts by the string id the renderer finds them with', () => {
    expect(sources.strings).toMatchObject({
      '4558': 'def_base_body_01.png',
      '6153': 'def_armor_so_06_gloves.png',
      '27540': 'base_body_01.figpart',
    });
  });

  it('lists a tint set shared by two parts once', () => {
    expect(sources.dyes.tintSets).toEqual([tintSet]);
  });
});
