# 2027-01-02 — cursor — catalog watch

**Decided:** Draft only. Do not merge. Do not run the SQL. Record Grok 5 Beta on the Grok model registry and `grok` facts (list prices, beta discount, no consumer-plan claim). Fix Qwen 2026-12-31 changelog and features note wording in place. Draft guarded SQL for the Qwen trailing sentence and the Kimi membership sentence. No deals, guides, ranking, MCP, or affiliates changes.

**Changed:** `src/data/models/xai-grok.ts`, `src/data/facts/grok.ts`, `src/data/facts/qwen.ts`. Guarded SQL `scripts/sql/catalog-watch-20270101.sql` (2 UPDATEs, not run). New test `src/data/catalog-audits/watch-20270101.test.ts`. Pin updated in `catalog-qwen4-35b-a3b-20261204.test.ts` because the latest Qwen changelog no longer contains “Not a new row.”

**Open / Zach:** Apply the SQL through the Guarded SQL workflow. Preview-check the Grok models section and the Qwen/Kimi platform descriptions after the SQL is applied.

**Tests:** `npx tsc --noEmit` passed. `npm run audit:tutorials` clean (197 pages). `npm test` 1868 passed, 0 failed.
