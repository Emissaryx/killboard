// The Old World Armory catalogue, read from the production API's armorSets
// query in the shape the armor set preview scripts use:
// { sets: [{ id, tier, itemIdsByCareer: { CAREER: [itemId, ...] } }] }.

const apiUrl =
  process.env.KILLBOARD_API_URL ?? 'https://production-api.waremu.com/graphql';

/** Playable careers, in the order the preview scripts process them. */
const ARMOR_SET_CAREERS = [
  'WARRIOR_PRIEST',
  'BRIGHT_WIZARD',
  'WITCH_HUNTER',
  'SLAYER',
  'BLACK_GUARD',
  'CHOSEN',
  'SHADOW_WARRIOR',
  'CHOPPA',
  'ENGINEER',
  'RUNE_PRIEST',
  'IRON_BREAKER',
  'WHITE_LION',
  'WITCH_ELF',
  'BLACK_ORC',
  'SWORD_MASTER',
  'SORCERER',
  'MARAUDER',
  'SHAMAN',
  'SQUIG_HERDER',
  'ARCHMAGE',
  'ZEALOT',
  'MAGUS',
  'KNIGHT_OF_THE_BLAZING_SUN',
  'DISCIPLE_OF_KHAINE',
];

const usableBy = (item, career) =>
  item.careerRestriction.length === 0 ||
  item.careerRestriction.includes(career);

// Matches isCareerItemSet in src/components/armorSets/armorSetSummary.ts:
// sets made for another career can still hold unrestricted jewellery.
const isCareerItemSet = (items, career) =>
  items.some((item) => item.careerRestriction.includes(career)) ||
  (items.length > 0 &&
    items.every((item) => item.careerRestriction.length === 0));

const loadArmorSetCatalogue = async () => {
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      query:
        '{ armorSets { id tier itemSets { items { id careerRestriction } } } }',
    }),
  });
  if (!response.ok)
    throw new Error(`Production API returned HTTP ${response.status}`);
  const payload = await response.json();
  if (payload.errors?.length)
    throw new Error(payload.errors.map((error) => error.message).join('; '));

  return {
    sets: payload.data.armorSets
      .map((armorSet) => ({
        id: Number(armorSet.id),
        tier: armorSet.tier,
        itemIdsByCareer: Object.fromEntries(
          ARMOR_SET_CAREERS.map((career) => [
            career,
            armorSet.itemSets
              .filter((itemSet) => isCareerItemSet(itemSet.items, career))
              .flatMap((itemSet) =>
                itemSet.items
                  .filter((item) => usableBy(item, career))
                  .map((item) => item.id),
              ),
          ]),
        ),
      }))
      .toSorted((left, right) => left.id - right.id),
  };
};

module.exports = { ARMOR_SET_CAREERS, loadArmorSetCatalogue };
