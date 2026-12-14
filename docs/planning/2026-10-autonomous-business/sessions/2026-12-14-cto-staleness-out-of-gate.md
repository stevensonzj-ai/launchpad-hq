# 2026-12-14 cto: staleness out of the merge gate

**Decided:** Zach chose to move the real-date freshness check out of the merge gate into a weekly report (Dec 14, 2026). Limits stay 60 days, 30 for price fields (`plans`, `freeTier`, `apiPricing`), 90 for `usageLimits` on video and image tools. Audit 35 rows are no longer a gate exemption. The report lists them with every other stale field.

**Changed:** Draft PR #227: https://github.com/stevensonzj-ai/launchpad-hq/pull/227. Removed `keeps the registered catalog clean against the real current date` from `src/data/facts/facts.test.ts`. That test called `auditToolFactsList(..., new Date())`. In its place, `keeps the registered catalog free of non-date fact issues` runs the same audit at `1970-01-01`, so missing sources, bad dates, retired terms, and contradictions still fail `npm test` and age cannot. The fixed-date staleness tests in that file are unchanged. Age classification for the report is `collectStaleness` in `src/data/facts/staleness.ts`. `src/data/facts/staleness.test.ts` passes a fixed `now` and is on `npm test`. `scripts/facts-staleness-report.ts` is `npm run facts:staleness`. `src/data/facts/filenames.ts` skips the two new files so they are not catalog slugs. Comment-only update in `src/data/catalog-audits/audit-35.ts`. `.github/workflows/ci.yml` was not edited. CI runs `npm test` from `package.json`.

**How to run:** `npm run facts:staleness` prints Markdown to stdout and exits 0. `npm run facts:staleness -- --fail-on-stale` exits 1 when any field is already stale. Approaching rows do not fail that flag.

**Checks:** `npm test` — 1801 pass, 0 fail. `npm run typecheck` (`tsc --noEmit`) passed. Report as of 2026-12-14T15:47:10Z: 123 stale (16 price, 107 other), 356 going stale within 7 days (326 price, 30 other). Default exit 0. `--fail-on-stale` exit 1. No dev server.

**Open:** Nothing for Zach to decide. The weekly run is manual until it is scheduled.
