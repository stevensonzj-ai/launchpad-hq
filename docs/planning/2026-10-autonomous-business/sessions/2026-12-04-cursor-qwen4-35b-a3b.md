# 2026-12-04 cursor: Qwen4-35B-A3B catalog note

**Decided:** Update-only note on the existing `qwen` row. No new slug. SQL is not run. `currentPricing` is not changed. Release line is "December 2026"; the Hugging Face blog date is December 4, 2026. The Hub `createdAt` of 2026-12-03 is not written into the catalog.

**Changed:** `scripts/sql/catalog-qwen4-35b-a3b-20261204.sql` (one idempotent `UPDATE` on `platforms`, slug `qwen`). `src/data/facts/qwen.ts` and `src/data/models/alibaba-qwen.ts` record the same sourced facts. Audit 39's test now expects the features fact on the model card, dated 2026-12-04. Draft PR #210: https://github.com/stevensonzj-ai/launchpad-hq/pull/210

**Checks:** `npm test` 1759 pass, 0 fail. `npx tsc --noEmit` passed. No dev server. No SQL. No production database.

**Open:** Zach runs the SQL only after a yes that names `scripts/sql/catalog-qwen4-35b-a3b-20261204.sql`, on a Neon branch first. Live pages were slightly more specific than the brief (Ollama 36–37 GB, Unsloth's 20 GB engram and UD-IQ3_XXS, the blog's four parameter figures). Those live figures are what the note uses.
