# 2026-12-07 cursor: Catalog X-watch

**Decided:** Update-only notes on six existing rows. No new slugs. SQL is not run. `flux` cost tier stays FREEMIUM. M4 weights are promised, not published. The Ideogram plugin listing date is 2026-11-30. Claude Personal Finance stays a gradual beta. No open-ended promo prices.

**Changed:** `scripts/sql/catalog-xwatch-20261207.sql` (eight idempotent `UPDATE`s: `minimax` description, `minimax` currentPricing, `flux` description, `flux` currentPricing, `ideogram`, `claude`, `hugging-face`, `openrouter`). Fact overlays in `src/data/facts/{minimax,flux,ideogram,claude,hugging-face,openrouter}.ts`. Audit pins that locked old check dates or sources were opened for `flux` (audit 25), `claude` features (audit 36 and the 2026-10-26 batch/search tests), `minimax` sources (audit 9), `ideogram` features (those same batch/search tests), and `hugging-face` features (audit 17). The new test is on the `npm test` list. Draft PR #211: https://github.com/stevensonzj-ai/launchpad-hq/pull/211

**Checks:** `npm test` 1768 pass, 0 fail. `npx tsc --noEmit` passed. No dev server. No SQL. No production database. Part B on the Neon test branch was not run: this task's hard rule is files only.

**Open:** Zach runs Guarded SQL only after a yes that names `scripts/sql/catalog-xwatch-20261207.sql`, plus Approve on the guarded-sql-production gate. The CTO runs part B on `launchpad-test` first (`test-audit-xwatch-1207` off `br-long-wave-ben0yoxy`), then a second apply that must change 0 rows. No redeploy. Cache revalidation after the production run. Not in this file: Anything, AWS Ops Agent, MAI Transcribe 2.5, MedGemma 2, Pillowfort, Devin Security Bot, Crashtral, Tripo H3.5, and the Qwen note already in `catalog-qwen4-35b-a3b-20261204.sql`.
