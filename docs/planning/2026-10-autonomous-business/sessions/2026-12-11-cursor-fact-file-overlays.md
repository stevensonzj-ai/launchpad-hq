# 2026-12-11 cursor: Fact-file overlays hiding 12-10 catalog notes

**Decided:** The 2026-12-10 catalog SQL for Muse Ember and Gemini was already in the DB, but live pages still showed the old fact-file overlay. Update `src/data/facts/muse-ember.ts` and `src/data/facts/gemini.ts` only. Keep `verdict` on Gemini (no prices/dates/model names). Keep Muse Ember `freeTier.available` false: the Model API window is dated, not an ongoing free API tier. Do not edit catalog-audits pins.

**Changed:** Muse Ember `freeTier`, `apiPricing`, `platforms`, and a 2026-12-10 changelog from https://dev.meta.ai/docs/pricing-rate-limits. Gemini `features` gains the Ultra coding-agent pilot (renders in the Features disclosure on `/platform/gemini`); a 2026-12-10 changelog line is present. `src/lib/public-data/search-1026-facts.test.ts` special-cases Gemini the same way Claude and Ideogram already special-case a moved features source.

**Checks:** `npm test` 1789 pass, 0 fail. `npx tsc --noEmit` pass. Catalog-audits pins were not edited.

**Open:** CTO OK: `catalog-xwatch-20261203.test.ts` now matches `/Gemini 4 Live/` across joined changelog summaries (same pattern as the Cursor overlay in that file). Gemini's 2026-12-10 entry is at `changelog[0]`. Nothing else open from this session.
