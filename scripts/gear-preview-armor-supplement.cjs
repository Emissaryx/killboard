const fs = require('node:fs');
const path = require('node:path');
const {
  ARMOR_SET_CAREERS,
  loadArmorSetCatalogue,
} = require('./armor-set-catalogue.cjs');

// Only supplement sets missing from the client index. Reuse the existing
// snapshot rows and keep the original client export and its revision intact.
async function main() {
  const { sets } = await loadArmorSetCatalogue();
  const additions = {};
  for (const career of ARMOR_SET_CAREERS) {
    const snapshot = require(
      `../public/gear-preview/catalogues/v1/${career}.json`,
    );
    const known = new Set([
      ...snapshot.indexedArmourCandidateIds,
      ...snapshot.indexedArmourRelatedMemberIds,
    ]);
    const members = new Set(sets.flatMap((set) => set.itemIdsByCareer[career]));
    const ids = [...members].filter((id) => !known.has(id)).sort();
    const available = new Map(snapshot.armor.map((row) => [row.id, row]));
    for (const id of ids) {
      const set = available.get(id)?.itemSet;
      if (
        !set ||
        !set.items.every(
          (item) => members.has(item.id) && available.has(item.id),
        )
      )
        throw new Error(`Incomplete snapshot for ${career} item ${id}`);
    }
    additions[career] = ids;
  }
  const file = path.join(
    __dirname,
    '../src/data/gearPreviewAdditionalArmorIds.json',
  );
  if (process.argv.includes('--write')) {
    fs.writeFileSync(file, JSON.stringify(additions, null, 2) + '\n');
  } else {
    require('node:assert/strict').deepEqual(require(file), additions);
  }
}
main();
