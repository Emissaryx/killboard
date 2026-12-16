import {
  type FigleafArtSwitch,
  type FigleafDyePart,
  resolveFigleafPartDecals,
} from './gearPreviewDyes';
import { type FiguresIndex, itemPart } from './wartool/npcAssets';

export const hasArmorMesh = (
  figures: FiguresIndex,
  part: string | undefined,
  body: string,
) => {
  if (!part) return false;
  if (figures.parts[part]?.includes(body)) return true;
  return (
    part.endsWith('_body') &&
    figures.parts[`${part.slice(0, -5)}_pants`]?.includes(body)
  );
};

type Sources = {
  parts: Record<string, FigleafDyePart>;
  switches: Record<string, FigleafArtSwitch>;
};

// A mesh for another rig, or a decal for a separate mesh atlas, is not evidence
// of a body appearance. Only identify a decal when its body layer resolves.
export const armorPreviewKind = (
  figures: FiguresIndex,
  modelId: number | null,
  careerId: string | undefined,
  body: string,
  sources: Sources | undefined,
  strings: Record<string, string>,
) => {
  if (modelId == null) return 'missing';
  const part = itemPart(figures, modelId, careerId);
  if (!part) return 'missing';
  if (hasArmorMesh(figures, part, body)) return 'mesh';
  if (!sources) return 'pending';
  const source = sources.parts[`${part}.figpart`];
  const rig = figures.bodies[body];
  if (!source || !rig) return 'missing';
  const painted = resolveFigleafPartDecals(source, sources.switches, rig).some(
    ({ atlas, mask, diffuse }) =>
      atlas === 0 &&
      mask != null &&
      diffuse != null &&
      strings[mask] &&
      strings[diffuse]?.startsWith(`${body}_`),
  );
  return painted ? 'decal' : 'missing';
};
