import { gql } from '@apollo/client';
import type { GetCharacterAppearanceRecordsQuery } from '@/__generated__/graphql';
import type {
  WartoolAppearanceSnapshot,
  WartoolDyeSnapshot,
  WartoolTintSet,
} from './wartool/sourceData';

/** The art records one character is drawn with: its body and equipped items. */
export const CHARACTER_APPEARANCE_RECORDS = gql`
  query GetCharacterAppearanceRecords($id: ID!) {
    character(id: $id) {
      id
      appearanceModel {
        figureParts {
          ...FigurePartRecords
        }
      }
      items {
        figurePart {
          ...FigurePartRecords
        }
      }
    }
  }

  fragment FigurePartRecords on ModelFigurePart {
    id
    name
    record
    artSwitches
    textures {
      id
      name
    }
    tintSets
  }
`;

type AppearanceRecords = Pick<
  NonNullable<GetCharacterAppearanceRecordsQuery['character']>,
  'appearanceModel' | 'items'
>;
type FigurePartRecord = WartoolAppearanceSnapshot['parts'][string] & {
  sourceIndex: number;
};
type ArtSwitchRecord = WartoolAppearanceSnapshot['switches'][string] & {
  id: number;
};

/** Arrange the API's per-part records as the tables the shared renderer reads. */
export const appearanceSourcesFromRecords = ({
  appearanceModel,
  items,
}: AppearanceRecords): {
  appearance: WartoolAppearanceSnapshot;
  dyes: WartoolDyeSnapshot;
  strings: Record<string, string>;
} => {
  const parts: WartoolAppearanceSnapshot['parts'] = {};
  const switches: WartoolAppearanceSnapshot['switches'] = {};
  const strings: Record<string, string> = {};
  const tintSets = new Map<string, WartoolTintSet>();

  for (const figurePart of [
    ...appearanceModel.figureParts,
    ...items.map((item) => item.figurePart),
  ]) {
    if (!figurePart?.name) continue;
    const record = figurePart.record as FigurePartRecord;
    // The renderer finds a part by its file name, through the name's string id.
    const fileName = figurePart.name.toLowerCase();
    parts[fileName] = record;
    strings[record.sourceIndex] = fileName;
    for (const { id, name } of figurePart.textures) strings[id] = name;
    for (const artSwitch of figurePart.artSwitches as ArtSwitchRecord[])
      switches[artSwitch.id] = artSwitch;
    for (const tintSet of figurePart.tintSets as WartoolTintSet[])
      tintSets.set(
        `${tintSet.maskSourceIndex},${tintSet.colorSourceIndex},${tintSet.tintSourceIndex}`,
        tintSet,
      );
  }

  return {
    appearance: { parts, switches },
    dyes: { tintSets: [...tintSets.values()] },
    strings,
  };
};
