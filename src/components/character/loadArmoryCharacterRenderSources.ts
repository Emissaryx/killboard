import type { ApolloClient } from '@apollo/client';
import type {
  GetCharacterAppearanceRecordsQuery,
  GetCharacterAppearanceRecordsQueryVariables,
} from '@/__generated__/graphql';
import {
  CHARACTER_APPEARANCE_RECORDS,
  appearanceSourcesFromRecords,
} from './armoryAppearanceRecords';
import type { ArmoryRenderSources } from './armoryCharacterRenderPreparation';
import { parseAnimMatrix } from './wartool/npcAssets';
import type { AnimSet } from './wartool/npcAssets';
import type { MiscHeldMotionRow } from './gearPreviewHeldMotion';
import { clientAssetsUrl as GAME_ASSET_ROOT } from './wartool/npcAssets';
import {
  readCharacterSourceJson as fetchJson,
  readCharacterSourceText as fetchText,
} from './wartool/characterSourceRequests';

/** Load one character's art records, for its race and gender.
 * They stay out of the Apollo cache: a figure part's textures depend on the
 * character, and its items would replace those of the Armory's own query.
 */
const loadAppearanceSources = async (
  client: ApolloClient,
  characterId: string,
  signal: AbortSignal,
) => {
  const { data } = await client.query<
    GetCharacterAppearanceRecordsQuery,
    GetCharacterAppearanceRecordsQueryVariables
  >({
    query: CHARACTER_APPEARANCE_RECORDS,
    variables: { id: characterId },
    fetchPolicy: 'no-cache',
    // Without this, a reload could join the request its predecessor aborted.
    context: { fetchOptions: { signal }, queryDeduplication: false },
  });
  if (!data?.character)
    throw new Error(`No appearance records for character ${characterId}`);
  return appearanceSourcesFromRecords(data.character);
};

/** Load the character's art records and the published files shared by every character. */
export const loadArmoryCharacterRenderSources = async (
  client: ApolloClient,
  characterId: string,
  characterModelId: number,
  signal: AbortSignal,
): Promise<ArmoryRenderSources> => {
  const [
    appearanceSources,
    figures,
    npcIndex,
    heldModels,
    weaponScaleIndex,
    artCatalog,
    creatorFeatures,
    paletteCatalog,
    partLocations,
    figurePartVariants,
    animMatrixText,
    heldMotionIndex,
  ] = await Promise.all([
    loadAppearanceSources(client, characterId, signal),
    fetchJson<ArmoryRenderSources['figures']>(
      `${GAME_ASSET_ROOT}/art/figures/index.json`,
      signal,
    ),
    fetchJson<ArmoryRenderSources['npcIndex']>(
      `${GAME_ASSET_ROOT}/npcs/index.json`,
      signal,
    ),
    fetchJson<{ models: ArmoryRenderSources['heldModels'] }>(
      '/gear-preview/held-models.json',
      signal,
    ),
    fetchJson<ArmoryRenderSources['weaponScaleIndex']>(
      '/gear-preview/weapon-scales.v1.json',
      signal,
    ),
    fetchJson<ArmoryRenderSources['artCatalog']>(
      '/gear-preview/looks.json',
      signal,
    ),
    fetchJson<ArmoryRenderSources['creatorFeatures']>(
      '/gear-preview/character-features.v1.json',
      signal,
    ),
    fetchJson<ArmoryRenderSources['paletteCatalog']>(
      '/gear-preview/appearance-palettes.json',
      signal,
    ),
    fetchJson<{ parts: ArmoryRenderSources['partLocations'] }>(
      '/gear-preview/figure-part-locations.v1.json',
      signal,
    ),
    fetchJson<{ parts: ArmoryRenderSources['figurePartVariants'] }>(
      '/gear-preview/figure-part-variants.v1.json',
      signal,
    ),
    fetchText(`${GAME_ASSET_ROOT}/data/gamedata/anim_matrix.csv`, signal),
    fetchJson<{ schema: string; rows: MiscHeldMotionRow[] }>(
      '/gear-preview/held-motion-events.v1.json',
      signal,
    ),
  ]);
  const characterModel = npcIndex[String(characterModelId)];
  const basePlayerModel = Object.entries(npcIndex).find(
    ([id, npc]) =>
      /^10(?:0[1-9]|1[0-3])$/.test(id) &&
      npc.skeleton === characterModel?.skeleton,
  )?.[1];
  // Gear Preview uses the original CMM player animation set and the matching base player
  // model's set for other rigs. Keep Armory on that same player animation source.
  const animationSetId =
    characterModel?.skeleton === 'cmm_skeleton'
      ? 11
      : (basePlayerModel?.set ?? characterModel?.set);
  const animationSet =
    animationSetId == null
      ? null
      : await fetchJson<AnimSet>(
          `${GAME_ASSET_ROOT}/animsets/${animationSetId}.json`,
          signal,
        ).then((set) => ({ ...set, set: animationSetId }));

  return {
    ...appearanceSources,
    figures,
    npcIndex,
    heldModels: heldModels.models,
    weaponScaleIndex,
    animationSet,
    animMatrix: parseAnimMatrix(animMatrixText),
    heldMotionRows:
      heldMotionIndex.schema === 'emissaryx/gear-preview/held-motion-events/1'
        ? heldMotionIndex.rows
        : [],
    artCatalog,
    creatorFeatures,
    paletteCatalog,
    partLocations: partLocations.parts,
    figurePartVariants: figurePartVariants.parts,
  };
};
