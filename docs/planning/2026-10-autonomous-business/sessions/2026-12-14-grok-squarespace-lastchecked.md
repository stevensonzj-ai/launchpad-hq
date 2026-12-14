# 2026-12-14 — grok — Squarespace GIMME10 lastChecked

**Decided:** Re-date only the Squarespace code offer. The coupons page still says "Take 10% off an annual website plan" and "Discount valid for your first purchase only," with no end date. Do not merge. Do not touch other offers, rankings, the connector, affiliates, or the database.

**Changed:** PR #226 (https://github.com/stevensonzj-ai/launchpad-hq/pull/226) on `cursor/deals-squarespace-recheck-fc46`. `src/data/deals.ts`: `squarespace-ai` / `offerType: "code"` / `GIMME10` `lastChecked` `2026-12-07` → `2026-12-14`. Model: Grok 4.7.

**Open / Zach:** Merge when ready. CI `npm test` will fail on `keeps the registered catalog clean against the real current date` because fact files checked 2026-10-14 are 61 days old (limit 60). That failure is on main today and is outside this PR.

**Tests:** `npm run typecheck` passed. `npm test` — 1788 passed, 1 failed (catalog freshness, not this offer). The Squarespace deals tests passed, including the GIMME10 check.
