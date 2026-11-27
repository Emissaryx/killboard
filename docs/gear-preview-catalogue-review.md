# Gear Preview catalogue review

Reviewed checkpoint 5d8f152399cfa984e88c0576cdae9c239c096b11. Independent review; do not merge this branch wholesale into active development.

## Findings
- GearPreview.tsx lines 1206–1287: two cursor streams, 50 rows per page, network-only. Handoff reports 78–79 armour and 16–31 weapon pages per career. This is 94–110 requests on a cold career load, or 2,256–2,640 across 24 careers if observed ranges hold. Parallel streams reduce latency but not request volume.
- sessionStorage is tab-scoped and quota-limited; write errors are silently ignored. It is not a durable shared catalogue.
- The generated ItemFilterInput has no itemSet filter and Query has no itemSets root. Do not invent either in a client query.
- The loader waits for both streams via Promise.all; one failure prevents both from becoming usable. The 100-page cap explicitly fails rather than silently truncating, which is desirable.
- Lines 1780–1783: cloak and helm queries request only the first 50 results, with no pagination. Their lists cannot be assumed complete. The plain cloak/helm checkbox currently changes the hidden-slot state, not a distinct plain-cloak appearance.
- Lines 1289–1301: inferred selected set is based on the most common set in original profile equipment, not necessarily an exact match to current editable equipment. Avoid displaying a full-set label for a mixed or cleared outfit.
- Lines 1424–1437: weapon options have an explicit derived cache; armour options are recomputed during render. Profile before changing this.

## Recommended architecture
Generate a versioned, compact catalogue from authorised game data or a bounded maintainer-side API export, not on every visitor's browser. Keep existing rich item hydration and compatibility checks. Do not copy ScryTome's unlicensed catalogue. Start with armour; weapon presets need explicit source-backed group membership or maintainers' curated rules, not arbitrary combinations.

Suggested format: schemaVersion, generatedAt, sourceRevision, career, sets containing stable ID, label, progression level, aliases and exact slot/item/model triples. Preserve distinct gameplay sets even when their appearance signatures match. Include explicit source provenance for weapon groups. Publish only authorised public item data, no credentials or local paths.

Generator should use deterministic ordering, deduplicate IDs, validate slot and career compatibility, reject incomplete pagination, preserve sparse legitimate sets, and emit counts and checksums. Use conservative request pacing, resumable checkpoints, and maintainer-approved API usage. Prefer local authorised export over bulk public API crawling. Never run a full 24-career crawl from the player browser. A versioned per-career static JSON file can be lazy-loaded and HTTP-cached; rich details remain fetched on selection. Keep current live loader as a development-only fallback until generated coverage is validated. Do not silently fall back to hundreds of production requests.

## Proposed API request to Dalen
Expose a paginated itemSets query filterable by usableByCareer, returning id, name, level and compatible members (id, slot, modelId, career/race restrictions). Alternatively expose an item filter for non-null itemSet membership. A separate curated weapon group catalogue is needed if weapons lack itemSet relationships. Confirm server cost and cache policy before implementation.

## Acceptance
Cold career selection should require one compact catalogue request (or a small bounded number), plus selected-item hydration; no bulk item scan. Test Knight, Ironbreaker, Witch Elf, sparse Braggart membership, two-handed clearing, aliases, mixed outfit labels, missing-model fallback, rapid career switching, retry and cached revisit. Keep existing developer-preview gate. No local rendering or build was performed by this review; findings are static inspection only.
