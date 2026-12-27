-- Klap iOS and Android apps 2026-12-27 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new rows. No new slugs. No snapshot or branch statements.
-- Do not run this from an agent against production.
--
-- Source: https://klap.app/app/ios and https://klap.app/app/android, plus the
-- App Store listing https://apps.apple.com/app/klap-ai-video-clipping/id6839262398
-- ("Klap - AI video clipping", published by ZIGG, iPhone and iPad, iOS/iPadOS
-- 15.0 or later, free to download) and the Google Play listing
-- https://play.google.com/store/apps/details?id=app.klap ("Klap - AI video
-- clipping", published by Klap Labs, Android 11 or later, free to download).
-- Checked live on 2026-12-27. The apps use the same account, projects and
-- paid plan as klap.app.
--
-- Read-only check on 2026-12-27: platforms row for slug klap had
-- platformType ["web", "api"], hasMobileApp false, iosAppUrl null,
-- androidAppUrl null, mobileWebFriendly true.
--
-- Fields changed: "platformType", "hasMobileApp", "iosAppUrl",
-- "androidAppUrl" and "updatedAt" only.
-- Not changed: mobileWebFriendly, currentPricing, usageLimits,
-- freeTierFeatures, description. No other slug is named.
--
-- Run the file in order. On the row read on 2026-12-27, statement 1 updates
-- 1 row. A second run updates 0 rows.
--
-- The catalog statement guard treats the word after FROM as a table name, so
-- the platformType check uses the equivalent '{web,mobile,api}'::text[]
-- literal rather than ARRAY['web', 'mobile', 'api']::text[].

-- Statement 1. Record the official iOS and Android apps. Expected rows: 1
-- on the 2026-12-27 production values. Expected rows: 0 if this statement
-- has already run, or if the four fields already match the values below.
UPDATE platforms SET
  "platformType" = ARRAY['web', 'mobile', 'api']::text[],
  "hasMobileApp" = true,
  "iosAppUrl" = $k$https://apps.apple.com/app/klap-ai-video-clipping/id6839262398$k$,
  "androidAppUrl" = $k$https://play.google.com/store/apps/details?id=app.klap$k$,
  "updatedAt" = now()
WHERE slug = $k$klap$k$
  AND (
    "hasMobileApp" IS DISTINCT FROM true
    OR "iosAppUrl" IS DISTINCT FROM $k$https://apps.apple.com/app/klap-ai-video-clipping/id6839262398$k$
    OR "androidAppUrl" IS DISTINCT FROM $k$https://play.google.com/store/apps/details?id=app.klap$k$
    OR "platformType" IS DISTINCT FROM $k${web,mobile,api}$k$::text[]
  );
