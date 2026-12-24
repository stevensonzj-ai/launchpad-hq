# 2026-12-21 Claude: Mem retirement

## Decided
- Zach chose "Retire Mem in its own PR" on 2026-12-21. Mem has announced that
  it shuts down on January 15, 2027; notes became read-only on December 18, 2026.

## Changed
- New `src/data/facts/mem.ts`: `lifecycle: "discontinued"`, a status notice with
  export steps and two alternatives (Notion AI, Granola), registered in
  `src/data/facts/registry.ts`. The page stays listed.
- Guide moved to `src/data/tutorials/retired/mem-getting-started.ts`, taken out
  of `src/data/tutorials/index.ts`, and `"mem"` added to `RETIRED_GUIDE_SLUGS`
  in `src/lib/catalog-redirects.ts` so `/platform/mem/guide` redirects to the
  platform page.
- `mem` added to the discontinued name table in
  `src/lib/catalog/discontinued-names.test.ts`. No live copy named Mem.
- New `scripts/sql/catalog-mem-shutdown-20261221.sql` (three guarded updates to
  the mem row: free-tier, pricing and usage-limits sentences) and its test
  `src/data/catalog-audits/catalog-mem-shutdown-20261221.test.ts`, added to the
  `test` script. Not run. Zach runs it.
- Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (198 pages),
  `npm test` 1826 pass, 0 fail.

## Sources (read live 2026-12-21)
- https://get.mem.ai/pricing
- https://get.mem.ai/blog/mem-is-shutting-down
- https://help.mem.ai/migration

## Still open
- The status fact is `unverified` (`verifiedBy: "pending"`). The site only
  shows a status notice once a second reader verifies it, and the writer cannot
  be that reader. Until then the Mem page shows no shutdown notice.
- The SQL has to be run by Zach for the catalog row to stop listing old plans.

## For Zach to decide
- Whether `costTier` should stay FREEMIUM for a closing product.
- Whether to hide the Mem page after January 15, 2027 (`visibility: "hidden"`).
