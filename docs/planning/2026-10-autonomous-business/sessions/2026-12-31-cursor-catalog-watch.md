# 2026-12-31 — cursor — catalog watch

**Decided:** Draft only. Do not merge. Do not run the SQL. Record the 2026-12-31 verified watch items on existing slugs: Qwen-Audio-4 series and Qwen-Image-3.5 on `qwen` (keep Qwen-Audio-3.1-Live), Kimi K3.2 Flash API availability and Life Science Plugin on `kimi`, Codex Cloud iPhone/iPad browser preview on `openai-codex-cli`, and Luma Build on `luma-dream-machine-ray3`. Hedra stays out. Manus is unchanged. No deals, guides, ranking, MCP, affiliates, or model-registry changes.

**Changed:** Fact files for `qwen`, `kimi`, `openai-codex-cli`, and `luma-dream-machine-ray3`. Guarded SQL `scripts/sql/catalog-watch-20261231.sql` (5 UPDATEs, not run). New test `src/data/catalog-audits/watch-20261231.test.ts`. Pins updated in `catalog-qwen4-35b-a3b-20261204.test.ts`, `audit-39.test.ts`, `audit-18.test.ts`, and `audit-19.test.ts`.

**Open / Zach:** Apply the SQL through the Guarded SQL workflow. The 2026-12-28 Kimi SQL is not assumed applied; statement 2 only rewrites the old "coming weeks" sentence if it is present. Preview-check the four platform pages.

**Tests:** `npx tsc --noEmit` passed. `npm run audit:tutorials` clean (197 pages). `npm test` 1854 passed, 0 failed.
