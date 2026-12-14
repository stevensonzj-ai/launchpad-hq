# 2026-12-14 cto: Sarvam 105B introductory price

**Decided:** Sarvam's API pricing page, read 2026-12-14, shows Sarvam 105B as introductory pricing at ₹10.00 / ₹0.25 / ₹25.00 per 1M tokens (input / cached input / output). The row has no regular price, no strikethrough, and no end date. The fact file now says that. Draft PR #230: https://github.com/stevensonzj-ai/launchpad-hq/pull/230. Do not merge.

**Changed:** `src/data/facts/sarvam-ai.ts` `apiPricing` only (value, note, checkedAt, verifiedAt, verifiedBy `cto-recheck`, updatedAt, changelog). sourceUrl stays `https://www.sarvam.ai/api-pricing`. Bulbul, speech-to-text, plan fees, and the ₹100 credit sentence were left as last written; those figures still matched the same page. No catalog-audit pin covered the old ₹15 / ₹5 / ₹60 rates. `audit-35.test.ts` still matches ₹1.60, which is the Business Bulbul rate and is still in the paragraph.

**Checks:** `npm run typecheck` passed. `npm test` — 1810 pass, 0 fail. No dev server.

**Open:** Production `platforms` row for `sarvam-ai` does not store the old 105B rates (currentPricing, description, and freeTierFeatures omit 105B). No SQL was written. `src/data/models` has no Sarvam file. Zach does not need to decide anything for this price. Merge stays his call.
