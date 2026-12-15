import { describe, expect, it, vi } from 'vitest';
import {
  indexedVariantPage,
  restoreDyeSelections,
  variantDetails,
  writeEquipmentShare,
} from './gearPreviewVariants';

describe('helmet and cloak choices', () => {
  const candidates = Array.from({ length: 1139 }, (_, i) => ({
    id: String(i),
    name: `Cloak ${i}`,
  }));
  it('finds the last match without requesting earlier pages and reuses details', async () => {
    const fetchRows = vi.fn(async (ids: string[]) =>
      ids.map((id) => ({ id })).reverse(),
    );
    const details = variantDetails(fetchRows);
    expect(
      await indexedVariantPage(candidates, ' CLOAK 1138 ', null, details),
    ).toEqual({ rows: [{ id: '1138' }], next: null });
    expect(fetchRows).toHaveBeenCalledWith(['1138']);
    expect(await details(['1138'])).toEqual([{ id: '1138' }]);
    expect(fetchRows).toHaveBeenCalledTimes(1);
  });
  it.each([378, 1139])(
    'can reach all %i entries without prefetching',
    async (count) => {
      const fetchRows = vi.fn(async (ids: string[]) =>
        ids.map((id) => ({ id })).reverse(),
      );
      const details = variantDetails(fetchRows);
      const rows = candidates.slice(0, count);
      let cursor: string | null = null;
      const seen: string[] = [];
      do {
        const page: { rows: { id: string }[]; next: string | null } =
          await indexedVariantPage(rows, '', cursor, details);
        seen.push(...page.rows.map((row) => row.id));
        cursor = page.next;
        expect(fetchRows).toHaveBeenCalledTimes(Math.ceil(seen.length / 50));
      } while (cursor);
      expect(seen).toEqual(rows.map((row) => row.id));
      expect(fetchRows.mock.calls.every(([ids]) => ids.length <= 50)).toBe(
        true,
      );
    },
  );
  it('does not cache failed loads or return an unrelated item', async () => {
    const fetchRows = vi
      .fn(async () => [{ id: 'extra' }, { id: '1' }])
      .mockRejectedValueOnce(new Error('offline'));
    const details = variantDetails(fetchRows);
    await expect(details(['1'])).rejects.toThrow('offline');
    expect(await details(['1'])).toEqual([{ id: '1' }]);
    await expect(details(candidates.map((row) => row.id))).rejects.toThrow(
      'Oversized',
    );
  });
  it.each(['BACK', 'HELM'])(
    'keeps %s equipped identity, visual identity, hidden state and both dye channels separate',
    (slot) => {
      const hash = new URLSearchParams();
      writeEquipmentShare(
        hash,
        { [slot]: { id: '100' } },
        { [slot]: { id: '200' } },
        { [slot]: { primary: 4, secondary: 7 } },
        [slot],
      );
      const restored = new URLSearchParams(hash.toString());
      expect(restored.get(`item_${slot}`)).toBe('100');
      expect(restored.get(`appearance_${slot}`)).toBe('200');
      expect(restored.get('hidden')).toBe(slot);
      expect(restoreDyeSelections(restored)).toEqual({
        [slot]: { primary: 4, secondary: 7 },
      });
      const reset = new URLSearchParams();
      writeEquipmentShare(
        reset,
        { [slot]: { id: '100' } },
        { [slot]: null },
        {},
        [],
      );
      expect(reset.get(`appearance_${slot}`)).toBe('0');
      expect(reset.has('hidden')).toBe(false);
      expect(restoreDyeSelections(reset)).toEqual({});
    },
  );
});

it('keeps set-cleared profile appearances cleared unless explicitly replaced', () => {
  const hash = new URLSearchParams();
  const profile = [
    { equipSlot: 'BODY', alternateAppearance: { id: '434713' } },
    { equipSlot: 'HELM', alternateAppearance: { id: '435121' } },
    { equipSlot: 'BACK' },
  ];
  writeEquipmentShare(
    hash,
    { BODY: { id: '435313' } },
    { HELM: { id: '434821' } },
    {},
    [],
    profile,
  );
  expect(hash.get('appearance_BODY')).toBe('0');
  expect(hash.get('appearance_HELM')).toBe('434821');
  expect(hash.has('appearance_BACK')).toBe(false);
  const original = new URLSearchParams();
  writeEquipmentShare(original, {}, {}, {}, []);
  expect(original.has('appearance_BODY')).toBe(false);
});
