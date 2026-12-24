-- Rollout follow-ups 2026-12-24 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new rows. No new slugs. No schema change.
-- Do not run this from an agent. Zach runs it, if at all.
--
-- Why: the Overview rollout (PRs 251 to 257) found three catalog rows that no
-- longer match the vendors' own pages. Zach asked on 2026-12-24 for the open
-- items to be researched, decided and implemented. Every page below was read
-- live on 2026-12-24.
--
-- invideo AI (statements 1 to 4)
--   https://invideo.io/privacy-policy/ ("Effective 19 November 2026"),
--   section 3, "Model Training and Research": "We and our Affiliates may use
--   your User Data ... to research, train, fine-tune, evaluate and otherwise
--   develop and improve artificial intelligence and machine-learning models",
--   and may make it "available to third parties, including ... developers of
--   artificial intelligence or machine-learning models". In the EEA and UK
--   this happens only if you turn model training on; "Everywhere else, you
--   can stop these uses at any time by turning off model training in your
--   privacy settings". Training on by default, shared with outside model
--   developers, is LOW under the catalog's own definition (CLAUDE.md).
--   https://invideo.io/pricing lists Starter, Plus and Max and no free plan;
--   the old free-tier and limits text (unlimited watermarked videos) is not
--   on the page.
--
-- Wix AI (statement 5)
--   https://support.wix.com/en/article/wixs-generative-ai-policy ("Effective
--   Date: January 1, 2026") lists "User-generated content (such as images and
--   page layouts)" as a data source for its AI models under the licence in
--   the Terms of Use, and describes no opt-out. src/data/facts/wix-ai.ts has
--   held this as a verified fact (trainsOnData: true) since 2026-10-29, while
--   the row still says HIGH.
--
-- Beatoven.ai (statements 6 to 8)
--   The co-founder's LinkedIn post "Life Update: The Next Chapter for
--   Beatoven.ai" says: "Last month, we officially discontinued Beatoven.ai's
--   B2C service." RouteNote (2026-09-28) and Analytics India Magazine
--   (2026-09-15) date that to August 2026. beatoven.ai has no sign-up link
--   and /pricing returns Page Not Found. src/data/facts/beatoven-ai.ts marks
--   it discontinued and the guide is retired.
--
-- Apollo.io needs no statement: its row already says LOW.
--
-- Each WHERE holds the value in src/lib/mcp/catalog-snapshot.json, so a
-- statement updates 0 rows if production differs.
--
-- Fields changed: "privacyLevel", "costTier", "freeTierFeatures",
-- "currentPricing", "usageLimits", "updatedAt".
-- Not changed: names, slugs, websites, descriptions, invideo's
-- "currentPricing" (prices are held in its fact file), Beatoven's "costTier"
-- (stays PAID) and whether the Beatoven page stays listed.
--
-- Expected rows on the first run: 1 each. Second run: 0 each.

-- Statement 1. invideo privacy level.
UPDATE platforms SET "privacyLevel" = 'LOW', "updatedAt" = now()
WHERE slug = $rs$invideo-ai$rs$ AND "privacyLevel" = 'MEDIUM';

-- Statement 2. invideo free-tier sentence.
UPDATE platforms SET
  "freeTierFeatures" = $rs$No free plan is listed. The pricing page shows three paid plans, Starter, Plus and Max. Sign-up is open, but the page does not say what a new account gets without paying (https://invideo.io/pricing, as of 2026-12-24)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$invideo-ai$rs$
  AND "freeTierFeatures" = $rs$Unlimited AI video generation; watermarked; 10 min max; iStock media$rs$;

-- Statement 3. invideo usage-limits sentence.
UPDATE platforms SET
  "usageLimits" = $rs$Plans are metered in credits per seat each month, and the allowance rises from Starter to Plus to Max. No free allowance is listed (https://invideo.io/pricing, as of 2026-12-24)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$invideo-ai$rs$
  AND "usageLimits" = $rs$Free: unlimited watermarked videos; Plus: 50 exports/mo no watermark; Max: unlimited exports$rs$;

-- Statement 4. invideo cost tier: no free plan is listed.
UPDATE platforms SET "costTier" = 'PAID', "updatedAt" = now()
WHERE slug = $rs$invideo-ai$rs$ AND "costTier" = 'FREEMIUM';

-- Statement 5. Wix privacy level.
UPDATE platforms SET "privacyLevel" = 'LOW', "updatedAt" = now()
WHERE slug = $rs$wix-ai$rs$ AND "privacyLevel" = 'HIGH';

-- Statement 6. Beatoven free-tier sentence.
UPDATE platforms SET
  "freeTierFeatures" = $rs$Not available. Beatoven.ai has discontinued its consumer service, and its website has no sign-up link (https://www.beatoven.ai/, as of 2026-12-24)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$beatoven-ai$rs$
  AND "freeTierFeatures" = $rs$A free start is listed in the site's data (5 generations) but not confirmed; downloads are bought per track or with a subscription (as of 2026-10-29)$rs$;

-- Statement 7. Beatoven pricing sentence.
UPDATE platforms SET
  "currentPricing" = $rs$No plans on sale. Beatoven.ai has discontinued its consumer service and its pricing page returns Page Not Found. The company says it now licenses its music model to businesses (https://www.beatoven.ai/, as of 2026-12-24)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$beatoven-ai$rs$
  AND "currentPricing" = $rs$Pay per track or subscribe for monthly download minutes; plan prices not confirmed (the pricing page returns 404) (as of 2026-10-29)$rs$;

-- Statement 8. Beatoven usage-limits sentence.
UPDATE platforms SET
  "usageLimits" = $rs$Not available: the consumer service has been discontinued (https://www.beatoven.ai/, as of 2026-12-24)$rs$,
  "updatedAt" = now()
WHERE slug = $rs$beatoven-ai$rs$
  AND "usageLimits" = $rs$Subscriptions are metered in download minutes a month; per-plan amounts not confirmed (as of 2026-10-29)$rs$;
