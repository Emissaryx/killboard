# Gear Preview Continuation Handoff — 2026-11-30

This handoff supersedes older branch/release/status statements in the dated task and recovery notes. Older evidence remains historical and valid for the run it describes. Do not restart completed investigations from those snapshots.

## Current release and repository state

- Repository: `Emissaryx/killboard` (`origin`); upstream: `dalen/killboard` (`upstream`).
- Authorized worktree: `C:\Users\Trevor\.codex\worktrees\gear-preview-tattoo-colour-2026-11-29\killboard-emissaryx`.
- Current local branch at handoff creation: `codex/gear-preview-skin-slayer-fixes`, release commit `6758e32e449f4534f3dfcebead4471321ab3baa0`.
- Latest Dalen `main`: merge commit `627701313ae101e6fcb2167e0c78e74d461333c4` (verified with `git ls-remote upstream refs/heads/main`). It merges PR [#1128](https://github.com/dalen/killboard/pull/1128), which adds the full-body skin tint correction and missing-Slayer-hair fallback. The existing consolidated developer preview PR [#1119](https://github.com/dalen/killboard/pull/1119) is also in main's history.
- PR #1128 checks passed: CI run [46505724536](https://github.com/dalen/killboard/actions/runs/46505724536), Node.js CI run [46505724824](https://github.com/dalen/killboard/actions/runs/46505724824), and Netlify preview. Main CI run [46506070131](https://github.com/dalen/killboard/actions/runs/46506070131) and Build and Deploy run [46506070124](https://github.com/dalen/killboard/actions/runs/46506070124) both completed successfully for `627701313ae101e6fcb2167e0c78e74d461333c4`.
- The deployed route remains `https://killboard.returnofreckoning.com/character/645193/gear-preview`. It remains unlinked from public navigation and carries `noindex,nofollow,noarchive`; it is unlisted, **not authenticated**. Normal Killboard navigation was unchanged. The existing Pages workflow deploys on a merge to `main`; that consequence was acknowledged by the owner for PR #1119. Do not add a new preview site or expose the preview to general navigation.
- Protected EmissaryX recovery branch: `origin/codex/gear-preview` at `5a0804974d74d624846f94ecdc69f18564324ba4`. One-time recovery bundle and manifest are already preserved under `.codex/recovery/`; do not regenerate them.
- The Dalen feature branch `upstream/codex/gear-preview-skin-slayer-fixes` remains at `6758e32e449f4534f3dfcebead4471321ab3baa0`. The current working tree also contains unfinished requirement #30 changes in `src/components/character/GearPreview.tsx` and new `gearPreviewSetCycling.ts` / `gearPreviewSetCycling.test.ts`. A local handoff checkpoint commit will preserve these and this document; it must not be pushed as part of this handoff.

## Release verification and newest owner feedback

PR #1128 was deliberately limited to the appearance corrections. Its full local pipeline passed before publication: TypeScript, 17 Vitest files / 91 tests, Vite production build and Oxlint. The PR and post-merge main CI/deployment runs listed above passed.

Actual production browser verification after deployment showed the selected Dwarf skin palette tint changing face and full body together (torso, arms and legs) with equipment cleared. This closes the reported full-body skin defect for that tested case. No additional appearance matrix was run.

**Slayer Hair 1 remains visually unresolved.** After the owner’s newest message and screenshot (“hair 1 is still messed up”), do not call the Slayer visual defect fixed. The merged fallback prevents an unavailable Hair 1 mesh from leaving a bald character, but owner acceptance was withheld. In the production browser pass before the new report, clearing equipment selected `dw_base_hair_sl_01` / Hair 13 (CONV); the earlier local verifier had reported Hair 2 as fallback. This mismatch is a focused lead, not a known root cause. The new owner image is current negative evidence; prior Hair 2 Mohawk acceptance remains valid and must not be reopened. Preserve the screenshot as user-provided evidence in this handoff/register; do not copy it into Git.

## Current Gear Preview goal and workload

Master goal: one maintainable, restricted Gear Preview integrated into Dalen’s Killboard, with the extracted WarTool renderer as the sole renderer; finish the 65-item Gear Preview workload, preserving shared Killboard behavior and developer-only/unlisted access. Make small, focused, visually verified PRs into Dalen `main` to reduce divergence. Do not accumulate another large integration branch.

The workload header states **35/65 (53.8%)**. A mechanical count of the current table finds 34 rows marked `Verified and Complete`; reconcile this bookkeeping discrepancy at the next meaningful workload update without repeating accepted rendering checks. #30 remains **In Development**. The exact live row acceptance and evidence remain in `GEAR_PREVIEW_WORKLOAD.md`.

- In Development: #3, #4, #8, #10, #16, #18, #19, #27, #29, #30, #33, #34, #35, #53, #55, #56, #64, #65.
- API-blocked: #6 (authoritative race/sex/body identity), #7 (saved face/hair/trait identity), #23 (equipped dye IDs/metadata); #20 is separately marked `Blocked — API dependency` for its API-dependent appearance scope.
- Implemented, awaiting verification: #13 and #50. Not started: #14, #24, #39, #42, #43. #44 is researching. Preserve those exact workload labels until evidence/status changes.
- #30 already includes the state-aware Download Item List feature (equipped identity separate from visual override, hidden-slot annotation); `scripts/gear-preview-verify-item-list-export.cjs` passed for character 645193 with 18 occupied items through the runtime-marked WarTool renderer. The independent 4104→6009 set cycling timeout is only an unverified scenario, not a confirmed renderer defect.
- Unpublished local #30 work refactors Previous/Next set cycling to a pure `adjacentGearSet()` helper using React-selected state rather than reading a DOM select value, with focused Vitest coverage. Preserve it in the local checkpoint; it is not part of PR #1128 and was not pushed.

## Current appearance status: preserve versus resume

Previously owner-accepted and not to be reopened without a fresh demonstrated regression:

- Knight 6009 direct equip/remove body composition.
- Zealot/Magus CMM body composition; Marauder/Chosen CWM skin/tattoo isolation.
- Male and female Dwarf skin consistency; the deployed full-body skin correction also passed the focused production check described above.
- Slayer Hair 2 Mohawk and tattoo/color behavior from the earlier approved run. The new Hair 1 complaint is distinct.
- Choppa white Tattoo 1 / None armored and unarmored front/rear appearance.
- Previously accepted hair hide/restore transitions for the tested mask-2/mask-8 equipment cases.

Current open appearance defects/dependencies:

1. **Slayer Hair 1 visual quality/fallback** — owner currently says it remains wrong; investigate only this Hair 1 option and the production-vs-local fallback selection discrepancy. Do not reopen tattoos or Hair 2.
2. **Knight of the Blazing Sun Hair 1 through Protector’s Casque** — confirmed behind-helmet protrusion for male Emissary, Protector’s set, Protector’s Casque. Restoration after removing the helmet had worked in the focused test. Do not introduce helmet-specific hiding rules.
3. **Asset regeneration status** — Dalen confirmed his WarLib hair correction was merged but has not confirmed rebuilding/regenerating the extracted assets. Existing local hair GLB has only the full region-23 mesh; it does not preserve the per-state geometry variants/masks required for the documented helmet state. No renderer workaround should compensate for missing source geometry. Determine the authoritative WarLib change/build and regenerate only when the corrected extraction is available.
4. **Hair state extraction** — user-supplied FigurePart research is preserved in `WARTOOL_TECHNICAL_HANDOFF.md`; current extracted assets need the documented geometry state variants before the Knight defect can be resolved. Hair decals also need matching state selection.

## Wholdar’s FigurePart research: implementation contract

The full first-hand explanation is preserved verbatim in `WARTOOL_TECHNICAL_HANDOFF.md`, together with a later technical expansion. Treat it as client research, not proof of the cause of every previously reported defect. The durable contract is:

- FigurePart header `+0x14` is a full 32-bit eight-nibble field. Begin effective state at `0x11111111`; zero nibble means no override, and a nonzero override replaces that nibble. Hair is the low nibble: 1 full, 2 hat, 4 helm, 8 none. Underwear is the next nibble: 1 both, 2 no top, 4 no bottom, 8 none. Preserve all other nibbles even though their meaning is unknown. Never flatten to `-1/0` or combine overrides with OR.
- Rebuild from base FigureParts on every equipment/appearance transition, applying the selected FigureParts in fixed order and helmet last. Removing an item must recompute from base plus remaining parts; stale state/decal contributions cannot survive.
- Geometry rows are 16 bytes: region at `+0x08`, full 32-bit eligibility mask at `+0x0c`. Decals use their 32-bit state mask at `+0x5c`. A row is eligible when `(mask & state) == state`. Hair masks: `0xfffffff1` full, `...f2` hat, `...f4` helm, `...f8` none (no mesh). Geometry and matching hair paint must change together.
- Two helmet paths are valid: a helmet may override the hair nibble, or leave it zero while supplying its own region-23 geometry. Helmet ownership must be derived from actual submeshes and per-region FigurePart ownership, not a global “hide hair if helmet equipped” workaround.
- Shared canvas 0 is composed from skin, underwear and selected decals from all equipped FigureParts. Shared canvas 1 is composed from skin, hair, beard and helmet/head-part decals; hair has no independent texture. Base and armor meshes sample the shared body canvas. Armor replaces a body region only if it supplies the relevant submesh; it may paint trousers over retained base legs. Equipment removal removes that decal contribution and recomposes the atlas.
- Compare against Dalen’s WarLib correction before any implementation change; establish whether the asset extractor/GLBs were regenerated and whether the full masks/variants now exist. Add targeted tests for eligibility, per-nibble reconstruction, equipment order, geometry ownership and stale decal removal, then visual verification on the affected cases only.

## Upstream/API integration status

DEV-02 established production schema/runtime evidence for Dalen’s newer API work, but no development GraphQL endpoint is configured. Production has Character gender/appearance traits/visibility fields; nullable alternate item appearance/dyes (null in sampled gear); detailed heraldry relations/colors; item eligibility filtering (sampled usable); keep objective links (sampled objective null); and Keep realm/currentRealm. Do not assume nullable fields are populated for every character/item, do not regenerate types from a guessed dev schema, and do not mark dependent workload complete from schema presence alone. Follow `DALEN_API_REQUESTS.md`, including unknown item-eligibility semantics tracked by issue #1115. DEV-02’s production check is documented in that file; no further API investigation blocks the focused renderer work.

Preserve Dalen improvements already in the shared baseline: PRs #1088 (React Router 8), #1089 (generated GraphQL types), #1090 (Vitest/Testing Library), #1091 (daily peak activity chart), #1092 (gap-free tabs), #1094 (schema-generated types), #1098 (map UX), #1100 (unified search), #1118 (deprecated API field migration), #1119 (Gear Preview consolidation), and #1128 (skin/Slayer fix). Do not overwrite generated types or unrelated Killboard changes.

## Verification assets and project records

- `GEAR_PREVIEW_WORKLOAD.md` — row-level acceptance and completion source.
- `GEAR_PREVIEW_REGRESSIONS.md` — durable regression history and reproducible procedures; newest Slayer Hair 1 report was appended on 2026-11-30.
- `GEAR_PREVIEW_HANDOFF.md` and `GEAR_PREVIEW_CURRENT_TASK.md` — historical task context; older release states in them are superseded by this handoff and current `main`.
- `.codex/recovery/GEAR_PREVIEW_RECOVERY_CHECKPOINT.md`, `.codex/recovery/` manifest and one-time bundle — protected recovery inventory; do not recreate archives.
- `WARTOOL_TECHNICAL_HANDOFF.md`, `SCRYTOME_TECHNICAL_HANDOFF.md` — source/rendering contracts and asset limitations; exact Wholdar research is in the former.
- `DALEN_API_REQUESTS.md` — API dependency tracker and DEV-02 boundary evidence.
- `GEAR_PREVIEW_ROLLBACK.md` — deployed changes and rollback instructions.
- Screenshot standards: `verification/current` for a fresh run, `verification/approved` for owner-approved evidence, `verification/archive` for essential history. Do not regenerate accepted appearance images. Clear `current` only before a new authorized verification run after preserving necessary evidence. Keep disposable captures out of Git.
- Reuse existing focused scripts: `scripts/gear-preview-verify-item-list-export.cjs`, `scripts/gear-preview-verify-set-cycling.cjs`, `scripts/gear-preview-verify-set-cycle-hair-restore.cjs`, `scripts/gear-preview-verify-hair-mask2-selector.cjs`, `scripts/gear-preview-verify-figurepart-variants.cjs`, `scripts/gear-preview-verify-slayer-hair-fallback.cjs`, `scripts/gear-preview-verify-head-assembly.cjs`, `scripts/gear-preview-verify-equipment-dyes.cjs`. Inspect the script’s renderer/route assumptions before use; old scripts may target legacy or omit explicit WarTool mode.
- PR #1128 ran 17 Vitest files / 91 tests plus TypeScript, build and Oxlint. Keep Dalen’s Vitest 5/Testing Library setup, add focused tests for reproduced defects, and pair automated tests with actual browser verification.

## Lessons and permanent development rules

1. Keep screenshots provenance-bound: record worktree, revision, local server/origin, disabled cache, active runtime renderer (`data-renderer="wartool"`), exact character/configuration and capture time. Only fresh captures establish current behavior.
2. Read regression records and recovery commits before investigating; distinguish previously approved cases, new evidence and hypotheses. A new report warrants the smallest relevant reproduction, not a comprehensive audit.
3. Do not treat a loaded asset/build/test as visual acceptance. For a newly reproduced appearance defect, verify only the affected states and angles requested; retain existing accepted evidence.
4. Keep source data authoritative. Do not fabricate unmatched records, invent mappings or mask absent assets with career/item-specific renderer workarounds.
5. Merge smaller, focused, tested Gear Preview batches into Dalen `main` regularly. Preserve dependency updates, generated GraphQL artifacts, testing framework and unrelated Killboard work; compare branch changes and verify the affected features.
6. Follow the owner’s authorization and existing repository protections. Do not invent extra approval requirements from Dalen or Max. Maintain a recoverable branch/rollback path; ordinary disagreements can be addressed in a follow-up revision or revert.
7. Do not push, merge, deploy or remove functionality outside the scope of the authorization for that action. The PR #1128 authorization is complete; the local handoff checkpoint below is not authorized for push.
8. Do not let API/source audits or verification tooling block independent development indefinitely; record the narrow unresolved dependency and move on unless it directly explains a demonstrated rendering defect.

## Exact next task

Resume with the newest owner-reported **Slayer Hair 1 still looks wrong** case, not another broad hair/appearance audit. On current production/shared-main source, use the exact current Gear Preview route and runtime WarTool marker, compare Hair 1’s source mapping and unavailable-asset fallback with the actual selected Hair option (especially Hair 13 CONV vs the earlier Hair 2 test), reproduce the owner’s selected character/body/configuration, and capture only that case. Decide whether the merged fallback selected the wrong option or whether a source-backed Hair 1 asset/extraction is still needed. Preserve the approved Hair 2 Mohawk and tattoo evidence. Then move to the already-confirmed Knight Protector’s Casque Hair 1 state/mask/asset-rebuild dependency; do not restart the original audit or add helmet-specific workarounds. Continue small, verified PRs into Dalen main and resume #30 once these focused corrections are handled.

## Copyable startup prompt

```text
Continue Gear Preview only in C:\Users\Trevor\.codex\worktrees\gear-preview-tattoo-colour-2026-11-29\killboard-emissaryx. Read AGENTS.md, GEAR_PREVIEW_CONTINUATION_2026-11-30.md, GEAR_PREVIEW_REGRESSIONS.md, GEAR_PREVIEW_WORKLOAD.md, the recovery checkpoint, and WARTOOL_TECHNICAL_HANDOFF.md before acting. Current Dalen main is 627701313ae101e6fcb2167e0c78e74d461333c4; PR #1128 (6758e32e449f4534f3dfcebead4471321ab3baa0) is merged and deployed. Protected EmissaryX recovery is origin/codex/gear-preview at 5a0804974d74d624846f94ecdc69f18564324ba4. Preserve the local #30 set-cycling changes and handoff commit; do not push them. The owner’s newest report says Slayer Hair 1 still looks wrong: keep it unresolved and do a narrowly scoped fresh reproduction, reconciling production's Hair 13 CONV selection with the earlier Hair 2 fallback test. Do not reopen approved Hair 2/tattoo checks. Then resume the confirmed male Knight Protector’s Casque Hair 1 protrusion, first establishing whether Dalen’s merged WarLib correction has been applied to the asset extractor and whether assets were regenerated; the current hair GLB lacks state variants, so do not add a helmet-specific workaround. Use Wholdar’s FigurePart/canvas/state contract in WARTOOL_TECHNICAL_HANDOFF.md. After those focused corrections, continue requirement #30 and other actionable rows. Keep developer preview unlinked/noindex, use Vitest plus targeted actual-browser verification, make smaller frequent PRs into Dalen main, preserve unrelated Killboard changes, and follow owner authorization and existing repository protections without adding approval gates. Do not repeat source audits or approved appearance verification.
```
