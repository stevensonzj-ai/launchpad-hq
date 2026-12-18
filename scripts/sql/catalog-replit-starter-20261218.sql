-- Replit Starter plan wording 2026-12-18 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new rows. No new slugs. No schema change.
-- Do not run this from an agent. Zach runs it, if at all.
--
-- Why: Zach asked on 2026-12-18 for the replit-agent catalog entry to stop
-- presenting a free plan that new accounts cannot get.
--
-- Source: https://docs.replit.com/help/pricing-and-plans, read live on
-- 2026-12-18. The page says: "Starter is no longer available to new builders
-- as of November 2026. Existing Starter builders keep a limited Free Mode
-- allowance and limited monthly cloud credits. If you're eligible, new
-- builders can try Replit with a 3-day free trial of Core." and, under the
-- free trial question, "A payment method is required to start the trial."
--
-- Read-only check on 2026-12-18 (Launchpad HQ pricing lookup): cost tier was
-- FREEMIUM and the free-tier sentence was the one in statement 1's WHERE.
-- "usageLimits" was not readable that day. Statement 2's WHERE is the text in
-- src/lib/mcp/catalog-snapshot.json, so it updates 0 rows if production
-- differs.
--
-- Fields changed: "freeTierFeatures", "usageLimits", "costTier", "updatedAt".
-- Not changed: description, "currentPricing", src/data/facts/replit-agent.ts.
--
-- Statement 3 is a judgment call for Zach: it moves the row from FREEMIUM to
-- PAID, because a new account can no longer get a free plan. That takes
-- Replit Agent out of "free only" results. Delete statement 3 before running
-- to keep FREEMIUM.
--
-- Expected rows on the first run: 1, 1 (or 0, see above), 1. Second run: 0, 0, 0.

-- Statement 1. Free-tier sentence.
UPDATE platforms SET
  "freeTierFeatures" = $rs$No free plan for new accounts. Replit's docs say Starter is no longer available to new builders as of November 2026. Eligible new builders can try a 3-day free trial of Core, which requires a payment method. Existing Starter builders keep a limited Free Mode allowance and limited monthly cloud credits (https://docs.replit.com/help/pricing-and-plans, as of 2026-12-18)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$replit-agent$rs$
  AND "freeTierFeatures" = $rs$Free Replit account with limited compute; Agent available on paid plans$rs$;

-- Statement 2. Usage-limits sentence.
UPDATE platforms SET
  "usageLimits" = $rs$Starter (existing builders only): a limited Free Mode allowance and limited monthly cloud credits. Core: monthly credits, 1 parallel task, up to 5 collaborators. Pro: more Free Mode usage, up to 10 parallel tasks, up to 15 builders (https://docs.replit.com/help/pricing-and-plans, as of 2026-12-18)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$replit-agent$rs$
  AND "usageLimits" = $rs$Free: limited compute + storage; Core: Agent access + higher compute; Teams: collaboration$rs$;

-- Statement 3. Cost tier. Optional, see the header.
UPDATE platforms SET "costTier" = 'PAID', "updatedAt" = now()
WHERE slug = $rs$replit-agent$rs$ AND "costTier" = 'FREEMIUM';
