# Gear Preview renderer parity: integration decision and first vertical slice

Reviewed against published Killboard 71ce78a4cfc8c4f66a6936352eea055dd1fdb781 and authorised private reference 4a930b481c64ba166e7923a71333c95953192fad. Codex has newer local work; do not reset or overwrite it. This is a targeted architectural review, not a new master goal or a completed rendering milestone.

## Decision

Prototype the original ScryTome viewer behind a small native Killboard viewport adapter in an isolated local worktree, before deciding whether to migrate the current renderer. Keep the native UI, GraphQL, identity/import/restore, set selectors, golden backdrop, stone platform and existing route. Keep the current renderer selectable until the replacement passes visual and functional acceptance. Do not change camera framing/zoom in this phase.

The viewer is framework-independent and owns its WebGL canvas, scene, orbit controls, loop and disposal. Killboard uses Three 0.187, React Three Fiber and Drei. Integration is feasible at the canvas boundary, but the viewer is not a drop-in for the existing asset exporter. Do not transplant the entire ScryTome application UI or replace Killboard's source of item identity.

## Evidence and migration boundaries

Consult the extracted original source in the authorised private reference repository, not repeated web reverse engineering:
- viewer-Ck-ze-jg/000-viewer.ts: PartSpec and BaseLooks (126–242), ViewerOptions and Viewer interface (556–728), render setup (752–819), part loading (1621–1701), hair selection (2398–2422).
- main-D7Qrm2Av/015-main.ts: baseLooksFor around 3369–3400, gear application near 916.
- weapons-B070SCD5/001-tint.ts; dye-worker-zUbdDSG8/002-dye-atlas.ts; assets-DmPxXZJc/002-index-store.ts.
- Private reference base/orm/manifest.json and parts/or_helm_bo_06/orm/manifest.json demonstrate exporter schema and original layer recipes.

Current published Killboard GearPreview.tsx uses assets.warol.net/live NPC GLBs, art/figures, equipment and animations. Mesh coverage uses war_mesh_id, rebinding to NPC bones, and Wartool-derived atlas composition. gearPreviewGameMaterial.ts converts standard/physical material to a custom Phong shader. The scene at line 2160 uses a strong hemisphere light and two directional lights. The reference viewer instead retains PBR material semantics, a prefiltered room environment, ACES tone mapping, warm key/cool fill/rim, MSAA and shadows. Merely changing light intensities will not guarantee parity.

The reference asset schema supplies pre-exported part-specific GLBs, part_id mesh region metadata, skeleton and clips, per-state hair geometry, figure/weapon scale, held/stowed offsets and dye manifests referencing original inputs. Its exporter Python sources are not established as archived. The two pipelines may differ in coordinate system, geometry, bind matrices, surfaces, textures, IDs and dye source format; a name or region number match is insufficient. Use offline comparison before converting. Do not infer state geometry from a decal bit alone.

Hair resolution has four states: full, hat, helm, none. Equipment-derived overrides are applied in slot order body, belt, boots, gloves, back, shoulders, helm; absent override retains the prior state, and hidden equipment does not contribute. The reference selects the same hairstyle's exported variant, omits for none, and does not substitute full when explicit state metadata exists without a matching variant. This is separate from coverage. Keep selected hairstyle independent of displayed geometry.

## First vertical slice (not a production migration)

1. Preserve Codex's current helm work and publish its current checkpoint. No additional broad source audits.
2. In the local authorised workspace, assemble original viewer dependencies from embedded source (including worker, dye curve/atlas, index-store, looks, creator, tint, cutout sides, careers and helper modules). Resolve import names and verify Three version/API; use source-map originals rather than reconstructed minified code. Confirm reuse/redistribution scope before publishing original code: Killboard fork is public and the reference is private. A private local prototype is appropriate; do not vendor or publish the private archive into the public branch without permission covering that distribution.
3. Prepare one bounded, local asset fixture for male KotBS: skeleton, head/body, Hair 3 full/helm/none states, Beard 1/None, City-Watch and Ruin helms, Sovereign worn pieces and one held weapon. Use authorised local assets and manifests; no production runtime dependency on ScryTome, external service token or bulk binary crawl. If a reference export is needed, collect only the exact permitted fixture locally. Compare each corresponding GLB with scripts/gear-preview-compare-glb.cjs. Record unmapped extras, skeleton names, scale/orientation, materials, clips and actual bind-pose comparison. The script is diagnostic, not a converter.
4. Host the reference viewer in a separate opt-in canvas component. Mount once with a stable ref; dispose once on unmount, including observer/worker/controls/renderer, pending async loads and listeners. Do not mount two render loops in one canvas; sequential A/B screenshots are preferred. Existing UI remains the single source of truth. Map career/race-sex and model IDs explicitly, resolve worn slots and appearance from the same immutable snapshot, apply base and equipment atomically where possible, preserve generation guards across import/career switches, and report unsupported/missing resources rather than silently substituting.
5. First use the matching reference-format fixture to establish that its viewer renders correctly locally. Then substitute Wartool assets through an explicit adapter or regenerate compatible assets from authorised source. If baked atlases or state-specific GLBs cannot be reconstructed faithfully, document the missing exporter requirement before migration. Keep fixture and existing renderer independent; never require private GitHub access or ScryTome hotlinks at runtime.
6. Capture same character, selection, dyes, equipment, pose, viewport and front/rear angle on reference and prototype. Compare face/beard skin, hair helm behavior, material/metal reflections, cutouts, normal/specular details, weapon positions. Use matching background for diagnostic comparisons, then restore golden background and platform. Automated pixel differences alone are not a pass. Test clear, hide/restore, career change, stale request isolation, screenshot export, no failed requests or WebGL errors, disposal and current native controls.
7. Decide migrate-versus-adapt based on the fixture. If migration is feasible, expand one system at a time and leave a reversible fallback until acceptance. If asset incompatibility makes it substantially more expensive, integrate proven lighting/PBR and dye/variant handling into the existing renderer instead. No camera or zoom detour; no restart of equipment or import work.

## Local diagnostic

`node scripts/gear-preview-compare-glb.cjs --self-test`

`node scripts/gear-preview-compare-glb.cjs path/to/wartool.glb path/to/reference.glb > comparison.json`

The diagnostic independently inventories raw glTF extras, roots, joints, materials and clips and compares names/region IDs; it does not establish runtime loader semantics, inverse bind matrix values, image equivalence, or visual correctness. Ten synthetic checks of the inspect/compare functions passed in the review execution environment. The Node GLB CLI and real fixture files have not been executed there.

## Status

Source compatibility review complete for the first slice. Full engine substitution not implemented or visually verified. The reference archive's original source is available, but its pending configuration queue and intentionally excluded binaries mean there is no self-contained reference asset package yet. No new workload rows marked complete. Do not merge main, deploy, or overwrite the active Codex worktree. Selectively take the diagnostic and this decision note from the independent review branch.


## First native lighting/PBR experiment (review branch)

Implementation commits ad648e57, c8d2015f and fd0d6ec5 add and wire GearPreviewLighting.tsx into the historical review branch. They use existing Three/R3F and game assets. No private source files, new assets or dependencies were added. The active Codex branch is untouched; transplant the small changes onto current GearPreview.tsx, retaining all newer coverage/appearance work.

Three modes, selected once at page mount with the URL query parameter before the share hash:
- No gpRenderer parameter (or invalid value): unchanged legacy lighting and Wartool material conversion.
- ?gpRenderer=studio: neutral studio lighting, generated PMREM environment, ACES and sRGB; retain existing game material conversion.
- ?gpRenderer=studio-pbr: same studio lighting, retain loaded GLB PBR materials on worn and held pieces instead of converting them to Phong. Existing skin/dye atlases remain in place. Native specular handling depends on actual GLB material type; do not claim parity if a material lacks the expected map. This is a diagnostic mode only.

The local background and camera code are unchanged. The environment texture and renderer state are restored when the experiment unmounts. Ground/contact shadows and bias calibration are deliberately not introduced until the actual model scale and receiver geometry are established. The original ScryTome engine, its worker dye pipeline and exported hair-state meshes are not integrated by this patch.

Local verification: compile the transplanted patch with npx tsc --noEmit, then load three sequential screenshots of the same KotBS configuration with animation disabled, changing only gpRenderer before the hash. Compare front/rear, skin, beard, hair, metal, normal/specular response and alpha cutouts. Check dye changes, weapon stow, repeated navigation and teardown; no WebGL errors, network failures or leaked contexts. Do not change the default renderer until the user approves the result. This review environment lacks the project dependencies and Windows WebGL runtime, so compilation and real rendered verification remain pending. The review branch is based on older code; do not replace the active file wholesale or merge this branch wholesale.

Prefer existing authorised DevAPI, Wartool and original client data for every asset and identity mapping. The private archive is a technical reference, not a production runtime source.
