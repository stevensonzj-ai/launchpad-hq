# 2026-12-09 cursor: Cursor opener and Nano Banana 3

**Decided:** Apply the supplied patch unchanged. Update-only SQL on the existing `cursor` and `nano-banana` rows. No new slugs. SQL is not run from this session. No redeploy.

**Changed:** `scripts/sql/catalog-cursor-nb3-20261209.sql` (four guarded idempotent `UPDATE`s on `platforms`: `cursor` description opener; `nano-banana` description, `currentPricing`, and `freeTierFeatures` for Nano Banana 3). Test `src/data/catalog-audits/catalog-cursor-nb3-20261209.test.ts` is on the `npm test` list. Applied with `git am` onto `ed45957` (`origin/main`). Draft PR #219: https://github.com/stevensonzj-ai/launchpad-hq/pull/219

**Checks:** `npm ci` completed. `npm test` 1781 pass, 0 fail. `npx tsc --noEmit` passed. No dev server. No `.env` files. No production database. The Neon test-branch apply named in the patch (`test-audit-cursor-nb3-1209`, first apply 1 row per statement, second apply 0 rows) was already done before this session and was not repeated here.

**Open:** Zach reviews the draft and runs the guarded SQL only after a yes that names `scripts/sql/catalog-cursor-nb3-20261209.sql`. Not run on production. No redeploy needed.
