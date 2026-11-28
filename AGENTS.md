# Agent instructions — Gear Preview only

These instructions apply only to Gear Preview development, its related assets, scripts and continuity documents. Existing repository conventions in CLAUDE.md, README.md and CONTRIBUTING.md still apply. Do not apply feature-specific rules to unrelated worktrees.

## Scope and authority

- Codex writes only in its designated Emissaryx Gear Preview worktree. Checkpoint commits go only to Emissaryx/killboard codex/gear-preview. ChatGPT contributes independently on review/gear-preview; selectively integrate relevant commits, never overwrite that branch or merge it wholesale.
- Dalen upstream, Wartool, client data and ScryTome are read-only references. No main-branch changes, upstream PRs, deployments, remote changes or production API changes without explicit approval.
- Reuse first: adapt authorised Wartool rendering/loadout/appearance/material/dye implementations and tests; reuse native Killboard items/icons/tooltips. No privileged dependencies, external renderer runtime or unauthorised source/data redistribution.
- Preserve golden default backdrop and stone platform, British English, and the unlisted developer-preview route. Work on functional milestones first, targeted desktop verification, broad matrices later. Only one project browser at a time; use established runner and cleanup.

## Continuity: read before acting

1. Read this file and GEAR_PREVIEW_CURRENT_TASK.md on start/resume/compaction.
2. Read the relevant portions of GEAR_PREVIEW_HANDOFF.md for source paths, established technical facts, failed approaches and test commands. Read GEAR_PREVIEW_WORKLOAD.md for acceptance criteria and verified status. Do not re-read or re-audit the entire project routinely.
3. Resume the exact next implementation action. Do not repeat a discovery or verification unless changed code or new evidence invalidates it.
4. The user's newest explicit instruction overrides stale notes. Update the canonical documents to remove conflicts; historical evidence must be clearly labelled historical, not active guidance.

## Documentation must reach GitHub on every meaningful update

- Repository-root GEAR_PREVIEW_WORKLOAD.md (acceptance criteria and counted verified completion), GEAR_PREVIEW_HANDOFF.md (durable discoveries and architecture), and GEAR_PREVIEW_CURRENT_TASK.md (short current task and next action) are the authoritative copies. Local mirrors must agree; never maintain independent divergent instructions.
- When any project Markdown file is meaningfully changed, commit and push that update to the authorised feature branch promptly, before starting another task or manual compaction. Do not wait for the normal 30–60 minute code checkpoint. Group related Markdown changes into one commit; no commits for transient keystrokes or unchanged content.
- A docs-only checkpoint is allowed even if implementation is unfinished. Stage only the intended Markdown files, check staged diff/whitespace, identify pending local code explicitly, and report the resulting remote SHA. Do not accidentally commit unfinished code, generated noise, unrelated work or private/internal information. For code checkpoints, retain the existing typecheck and scoped verification.
- Confirm destination and remote head. In a detached worktree, use the already established explicit origin HEAD-to-feature refspec. Do not force-push, overwrite other sessions, or move their local branch pointers. If a push fails or diverges, report the failure and preserve the local commit; do not claim GitHub is current.
- Before compaction, save concise current task, completed steps, exact next action, blockers, verified evidence and latest published checkpoint. Push if changed. After resuming, compare local docs with the latest authorised branch; do not overwrite newer work with stale copies.
- Do not expose credentials, private account/player data, privileged API details or unapproved internal source in public Markdown. Keep public handoffs sanitised.
- Do not increase tracker completion unless its acceptance criterion is verified. Keep status totals mechanically consistent. Remove superseded claims from active sections; avoid repeating full command logs.

## Immediate correctness rules

- Source-confirmed career, race, item slot/type and actual handedness determine eligibility. Great weapons cannot pair with a shield. Public ItemType.Sword alone does not establish handedness; use authorised item metadata. Reject unknown/unsupported pairings rather than guessing.
- Use canonical short gear-set labels (e.g. Vale-Walker, Bloodlord), retain stable item/set IDs. Source-backed career-specific appearance options, labels and helm coverage must be respected; no cross-career stale state.
- Keep equipment replacement atomic, ranged-only selection local to its slot, and optional missing assets isolated. Never silently substitute unrelated assets.
- Keep current-task notes short enough to read on each resume; update rather than append repetitive narrative.
