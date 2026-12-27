# 2026-12-27 — cursor — Klap mobile apps

**Decided:** Draft only. Do not merge. Do not run the SQL. Official Klap iOS and Android apps exist (checked live 2026-12-27 on klap.app/app/ios, klap.app/app/android, the App Store listing, and Google Play). Same account and plan as klap.app. Web affiliate offer stays 30% off the first payment; mobile apps use Redeem code on the plans screen for 10% off any monthly or yearly plan while subscribed. Klap stays one curated /deals entry.

**Changed:** Fact file `src/data/facts/klap.ts` (platforms + apps, checkedAt 2026-12-27; no promo codes). Guide `whatItIs` now names the iPhone/iPad and Android apps. `src/data/deals.ts` and `src/data/affiliates.ts` distinguish the web and mobile offers. Guarded SQL `scripts/sql/catalog-klap-mobile-apps-20261227.sql` (1 UPDATE, not run). Tests updated. Production read-only check: platformType `["web","api"]`, hasMobileApp false, store URLs null.

**Open / Zach:** Apply the SQL through the Guarded SQL workflow. On the 2026-12-27 row, statement 1 updates 1 row; a second run updates 0. Preview-check `/platform/klap`, `/platform/klap/guide`, and `/deals`.

**Tests:** `npx tsc --noEmit` passed. `npm run audit:tutorials` clean (197 pages). `npm test` 1845 passed.
