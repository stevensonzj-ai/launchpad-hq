# 2026-12-14 — grok — merge main into xwatch-20261214

**Decided:** Fast-forward is not possible (the branch has its own commit). Bring PR #225 up to date with `origin/main` `7dc87a9` by a normal merge commit. No rebase, no force-push, no new PR, no merge to main. Do not edit `scripts/sql/catalog-xwatch-20261214.sql`.

**Changed:** Merge commit `8beb16a` on `xwatch-20261214` (parents `0231c9a` and `7dc87a9`), PR #225. The only conflict was `package.json` `test`. Kept main's script, including `src/data/facts/staleness.test.ts`, and appended this branch's `src/data/catalog-audits/catalog-xwatch-20261214.test.ts`. `gemini.ts`, `deepseek.ts`, and `src/data/models/deepseek.ts` were not touched on main, so the branch versions stayed. Catalog-audit pins from #222 (`audit-20`, `audit-21`, `catalog-xwatch-20261203b`) and the #227 staleness move came in cleanly as main's versions.

**Open / Zach:** Review and squash-merge PR #225 when ready. The SQL file is still operator-run only; this session did not touch the database.

**Tests:** `npm ci` (node_modules was absent). `npm run typecheck` passed. `npm test` — 1810 passed, 0 failed, 394 suites. No dev server.
