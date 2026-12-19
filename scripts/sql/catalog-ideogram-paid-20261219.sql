-- Ideogram paid-only for new accounts 2026-12-19 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new rows. No new slugs. No schema change.
-- Do not run this from an agent. Zach runs it, if at all.
--
-- Why: Ideogram removed free weekly credits for new accounts. The live
-- production row still describes a Free $0 plan with 30 credits a week,
-- FREEMIUM, and stale free-tier quotas. New accounts cannot get that plan.
--
-- Source: https://ideogram.ai/pricing, read live on 2026-12-19 (FAQ on that
-- page). Pay as you go credit packs from $10 to $1,000 at 1c/credit (no
-- subscription; unused credits roll over for a year; 1 running + queued
-- generation; no slow queue). Plus $20/mo or $16/mo billed yearly ($192/yr);
-- Pro $60/mo or $48/mo billed yearly ($576/yr); Max $125/mo or $99/mo billed
-- yearly ($1,188/yr); Team pay as you go from $10; Team $30/user/mo or
-- $24/user/mo billed yearly ($288/user/yr), 2+ users; Enterprise custom.
-- The older plans help page still shows yearly Plus $15 / Pro $42 / Team $20;
-- this file uses the live pricing-page yearly rates. Plus, Pro, Max, Team,
-- and Enterprise include private generations and full-quality export.
-- Ideogram's pricing page and docs disagree on whether pay-as-you-go
-- credit-pack images are private or public.
--
-- The Nov 26, 2026 03:30 UTC cutoff is the date Ideogram stopped giving new
-- accounts a free plan or free credits. Eligible accounts created before
-- that cutoff keep 30 weekly free credits.
--
-- Read-only check on 2026-12-19 (Neon production branch br-purple-band-ajks38xk):
-- slug ideogram, id cmnxhffr5000h88svup12yiq8, costTier FREEMIUM. The WHERE
-- clauses below are that day's stored text.
--
-- Fields changed: "currentPricing", "freeTierFeatures", "usageLimits",
-- "qualityRestrictions", "upgradeTriggers", "costTier", "updatedAt".
--
-- Expected rows on the first run: 1, 1, 1, 1, 1, 1. Second run: 0, 0, 0, 0, 0, 0.

-- Statement 1. Official prices: drop Free $0 weekly credits; add credit packs and Max.
UPDATE platforms SET
  "currentPricing" = $ig$Pay as you go from $10 (1c/credit, packs to $1,000); Plus $20/mo or $16/mo billed yearly; Pro $60/mo or $48/mo billed yearly; Max $125/mo or $99/mo billed yearly; Team pay as you go from $10; Team $30/user/mo or $24/user/mo billed yearly, 2+ users; Enterprise custom (official, as of 2026-12-19)$ig$,
  "updatedAt" = now()
WHERE slug = $ig$ideogram$ig$
  AND "currentPricing" = $ig$Free $0 (30 credits a week); Plus $20/mo or $15/mo billed yearly; Pro $60/mo or $42/mo billed yearly; Team $30/user/mo or $20/user/mo billed yearly, 2+ users; Enterprise custom (official, as of 2026-10-26)$ig$;

-- Statement 2. Free-tier sentence.
UPDATE platforms SET
  "freeTierFeatures" = $ig$No free plan or free credits for accounts created since Nov 26, 2026 03:30 UTC. Eligible accounts created before that cutoff keep 30 weekly free credits (https://ideogram.ai/pricing, as of 2026-12-19)$ig$,
  "updatedAt" = now()
WHERE slug = $ig$ideogram$ig$
  AND "freeTierFeatures" = $ig$30 credits a week for accounts that signed up with Google or Apple. Microsoft and email-and-password accounts get no free credits, unless a Google or Apple sign-in with the same verified email is linked later. Credits reset every Saturday at 00:00 UTC. Everything generated on the free plan is public (as of 2026-11-23)$ig$;

-- Statement 3. Usage-limits sentence.
UPDATE platforms SET
  "usageLimits" = $ig$Pay as you go: 1 running + queued generation, no relaxed/slow queue. Plus: 2,400 priority credits/mo, 8 concurrent, unlimited relaxed/slow queue. Pro: 7,500 priority credits/mo, 32 concurrent, batch generation, unlimited relaxed/slow queue. Max: 16,000 priority credits/mo, 32 concurrent, batch generation, unlimited relaxed/slow queue. Team: 3,600 credits/user/mo plus unlimited relaxed queue per member. Unused pay-as-you-go and team credit-pack credits roll over for a year (https://ideogram.ai/pricing, as of 2026-12-19)$ig$,
  "updatedAt" = now()
WHERE slug = $ig$ideogram$ig$
  AND "usageLimits" = $ig$Free: 10/day (40 images via 4 per prompt); Plus: 400 fast/mo; Pro: 1000 fast/mo + unlimited slow$ig$;

-- Statement 4. Quality restrictions. Plus/Pro/Max/Team/Enterprise include
-- private generations; pricing page and docs disagree on pay-as-you-go.
UPDATE platforms SET
  "qualityRestrictions" = $ig$Pay as you go: 1 running + queued generation; no relaxed/slow queue. Plus: 8 concurrent. Pro and Max: 32 concurrent, batch generation, limited custom model training. Plus, Pro, Max, Team, and Enterprise include private generations and full-quality export. Ideogram's pricing page and docs disagree on whether pay-as-you-go credit-pack images are private or public (https://ideogram.ai/pricing, as of 2026-12-19)$ig$,
  "updatedAt" = now()
WHERE slug = $ig$ideogram$ig$
  AND "qualityRestrictions" = $ig$Free: public images only; slower generation; lower priority; no private mode$ig$;

-- Statement 5. Upgrade triggers.
UPDATE platforms SET
  "upgradeTriggers" = $ig$Higher monthly priority credits; unlimited relaxed/slow queue; more concurrent or queued generations; batch generation; team billing or a shared credit balance; enterprise SSO, volume credit discounts, or custom model training (as of 2026-12-19)$ig$,
  "updatedAt" = now()
WHERE slug = $ig$ideogram$ig$
  AND "upgradeTriggers" = $ig$Needing private images; more generations; priority access; API; higher resolution$ig$;

-- Statement 6. Cost tier. New accounts cannot get a free plan.
UPDATE platforms SET "costTier" = 'PAID', "updatedAt" = now()
WHERE slug = $ig$ideogram$ig$ AND "costTier" = 'FREEMIUM';
