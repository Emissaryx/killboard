# Armor Set preview catalogue

The original capture manifests cover 35 item sets per career. The current gallery covers 39 per career across 24 careers. Renders use the shared Gear Preview/Wartool renderer, a solid `#252525` background and normalized 640×760 framing.

The production API supplies set membership and item IDs. The capture pipeline selects only career-eligible members and verifies that the renderer loads them. It records the character, race, career, gender, model IDs, framing, source commit, and image metadata in each career's `public/armor-set-previews/<career>/manifest.json`.

Run `npm run armor-previews:capture` to fill or resume the cache. Completed PNGs are validated and reused; each finished set and career is checkpointed. The browser uses `GEAR_PREVIEW_BASE_URL` (default `http://127.0.0.1:4186` for the bulk job) and production API calls are throttled. The runner caps concurrent Playwright browsers at four.

The gallery resolves career, gender and item set IDs from `src/data/armorSetVariants.json` against `https://images.returnofreckoning.com/killboard/armor-sets/`. Publish the indexed PNGs before releasing an updated index. The selector appears when a career has both model collections. Keep the PNG cache outside the release build. Set `ARMOR_PREVIEW_CACHE` to the original local directory containing the career folders and run `npm run armor-previews:verify` to check the original index, manifests, PNG signatures and 640×760 dimensions. Use `npm run armor-previews:index` only in a capture checkout with a complete cache. Identical files share one path.

While the catalogue omits the secondary Sovereign specialization, the gallery requests one known item per career in the same operation. Its item set supplies the secondary membership, bonuses and stats. The fallback verifies the secondary set ID and career and uses the primary tier. A published catalogue entry takes priority. After the API exposes all 24 secondary sets in row 42, remove the secondary item lookup and fallback. Retain the shared artwork and distinct specialization labels.

`public/armor-set-previews/catalogue-gaps.json` records gaps at capture time. Current membership comes from the career-filtered armorSets query. New sets can reuse an indexed preview from the same career when every slot, model and both base dyes match. Missing models and ambiguous slots prevent reuse. Other sets retain their item tables with an unavailable preview.
