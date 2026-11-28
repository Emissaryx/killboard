# Gear Preview — Current task

Replace this snapshot at each meaningful task change; do not append a command log.

## Published baseline

- Active branch: Emissaryx/killboard `codex/gear-preview`.
- Independently reviewed baseline: `0cb13a949a5b0beeb13798c786f7e3283217a5de`.
- At that baseline, the workload contains 18 verified criteria out of 64 (28.1%). Recount against the latest tracker before updating.
- This is a review-branch starter, not a claim about Codex's current uncommitted work. Reconcile with the local worktree and remote feature branch before integrating.

## Current milestone

Reliable career-specific equipment selection and appearance/career switching, with a usable desktop preview.

## Latest instructions / exact next action

- Inspect the local changes first. Finish actual item handedness filtering in the existing Wartool-derived weapon configuration code if not already done. The reviewed `itemMatchesKind` checks type and slot but not the spec's `twoHanded` flag. The public generated Item schema lacks a separate handedness field; use authorised item metadata, not names or stance guesses. Reject undefined/unmapped matrix pairings.
- Verify KotBS only receives eligible items and a great weapon cannot pair with a shield. Preserve ranged-only equipment updates and atomic set hydration.
- Use short canonical armour set labels without losing item/set identity. Reconcile KotBS appearance labels/options with source-backed game data and the ScryTome benchmark.
- User-reported Slayer switch issue: stale prior-career appearance/equipment while switching and an unpublished hair asset. Local fixes were reported but are not independently verified at the reviewed checkpoint. Check current changes before repeating investigation. Higher-layer mesh coverage controls lower-layer hair visibility; don't invent a separate flag.
- Retain the golden default backdrop, independent renderer, and existing release restrictions.

## Established evidence / do not rediscover

- Authorised Old World Armory index exists; distinguish missing candidate IDs from selected-set hydration failures. Reconcile old pagination statistics with the indexed armour path.
- Shadow Warrior ranged-only selection preserved melee slots; an empty selected-set detail response preserved existing armour; source-backed ranged/melee pose switching was reported verified in the published handoff. Do not repeat unchanged tests.
- The committed handoff records imported appearance API limitations and the established one-browser verification runner.
- ChatGPT catalogue generator and weapon-pose contributions have been integrated at the reviewed baseline. Check the review branch at meaningful milestones.

## Before resuming or compacting

Read AGENTS.md, then this file and relevant handoff/workload sections. Update stale documentation, push changed Markdown to the authorised feature branch promptly, and resume the next implementation action. Do not claim local code is published until the push succeeds.
