-- Mem shutdown wording 2026-12-21 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new rows. No new slugs. No schema change.
-- Do not run this from an agent. Zach runs it, if at all.
--
-- Why: Mem has announced that it will shut down. Zach chose on 2026-12-21 to
-- retire it: src/data/facts/mem.ts marks it discontinued and its guide moved
-- to src/data/tutorials/retired/. The catalog row still lists the old plans,
-- prices and monthly allowances, which nobody can buy any more.
--
-- Source: https://get.mem.ai/pricing, read live on 2026-12-21. The page says:
-- "Mem is shutting down on January 15, 2027", that Mem is "no longer offering
-- new paid subscriptions", "Notes become read-only on December 18, 2026" and
-- "You won't be charged again. All charging has been paused." The shutdown
-- post is https://get.mem.ai/blog/mem-is-shutting-down and the export steps
-- are at https://help.mem.ai/migration (both read the same day).
--
-- Each WHERE holds the text in src/lib/mcp/catalog-snapshot.json (row last
-- updated 2026-11-01), so a statement updates 0 rows if production differs.
--
-- Fields changed: "freeTierFeatures", "currentPricing", "usageLimits",
-- "updatedAt".
-- Not changed: description (empty), "costTier" (stays FREEMIUM; whether a
-- closing product should keep a cost tier at all is Zach's call), website,
-- and whether the page stays listed after January 15, 2027.
--
-- Expected rows on the first run: 1, 1, 1. Second run: 0, 0, 0.

-- Statement 1. Free-tier sentence.
UPDATE platforms SET
  "freeTierFeatures" = $rs$Mem is shutting down on January 15, 2027. Notes became read-only on December 18, 2026. Until the shutdown, existing accounts can still read and export their notes (https://get.mem.ai/pricing, as of 2026-12-21)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$mem$rs$
  AND "freeTierFeatures" = $rs$Free $0: 25 messages to Mem and 25 new notes per month, 15 open tasks, 3 hours of Voice Mode (as of 2026-11-01)$rs$;

-- Statement 2. Pricing sentence.
UPDATE platforms SET
  "currentPricing" = $rs$No plans on sale. Mem says it is no longer offering new paid subscriptions and that all charging has been paused ahead of its shutdown on January 15, 2027 (https://get.mem.ai/pricing, as of 2026-12-21)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$mem$rs$
  AND "currentPricing" = $rs$Free $0; Mem Plus $9/mo; Mem Pro $29/mo; Pro 2× $49; Pro 5× $99; Pro 10× $149; Pro 20× $199; Extra Usage +$50 on Pro 20× (as of 2026-11-01)$rs$;

-- Statement 3. Usage-limits sentence.
UPDATE platforms SET
  "usageLimits" = $rs$Read-only since December 18, 2026: no new notes can be created. The service shuts down on January 15, 2027 (https://get.mem.ai/pricing, as of 2026-12-21)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$mem$rs$
  AND "usageLimits" = $rs$Messages to Mem and new notes per month: Free 25, Plus 50, Pro 100, Pro 2× 200, Pro 5× 500, Pro 10× 1,000, Pro 20× 2,000 (+500 extra); open tasks: 15 / 25 / 50 / 100 / 250 / 500 / 1,000 in the same order; custom routines and connections: Pro 1, 2× 2, 5× 5, 10× 10, 20× 20, none on Free or Plus; Voice Mode: Free 3 hours, Plus 10 hours (as of 2026-11-01)$rs$;
