# 2027-01-02 — cursor — Grok apiPricing note

**Decided:** Follow-up to merged PR #267. Remove the internal sentence from `grok.apiPricing.note` because it renders on `/platform/grok`. Keep the rest of the note. Do not merge. Do not touch SQL, deals, MCP, or rankings.

**Changed:** `src/data/facts/grok.ts` (`apiPricing.note` only). `src/data/catalog-audits/watch-20270101.test.ts` now asserts the removed sentence is gone.

**Open / Zach:** Review the follow-up PR. The 2027-01-01 guarded SQL is still unrun.

**Tests:** `npx tsc --noEmit` passed. `npm test` 1868 passed, 0 failed.
