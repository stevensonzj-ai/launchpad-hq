# 2026-12-01 — cursor — Amazon Ergo catalog draft

## Decided

List Amazon Ergo as slug `amazon-ergo` in AI APIs & Developer Services. It is an open-weights model on Bedrock, not a chat app and not a `/models/ergo` page. `costTier` in the SQL is `PAID`. The guide ships in the same draft. No affiliate edit. `/platform/ergo` redirects to `amazon-ergo`.

Facts were re-read on 2026-12-01 (America/Chicago) from the Bedrock model card, coding-tools guide, license, product page, Ergo pricing page, announcement, AWS News Blog, What's New, and the Hugging Face card. `checkedAt` is that date. The knowledge-cutoff month is recorded as a disagreement (model card May 2026, Hugging Face June 2026), not picked. AWS Free Tier credits are not claimed for Ergo. The default weights file is 626 GB.

## Changed

Draft PR on `cursor/amazon-ergo-catalog-6bd8`. New facts, guide, logo (AWS smile from the product page's apple-touch icon; no Ergo wordmark), Guarded SQL `scripts/sql/catalog-amazon-ergo-20261201.sql` (not run), Bedrock models/features, Kiro features bullet, `ergo` redirect. SQL was not executed. No database connection.

## Checks

`npm test` 1742 pass, 0 fail. `npx tsc --noEmit` passed. `npm run audit:tutorials` clean (199 pages). No dev server.

## Open

Zach's yes must name `scripts/sql/catalog-amazon-ergo-20261201.sql` before Guarded SQL. Neon branch first, then production, then a redeploy. Do not open `/platform/amazon-ergo` before the row exists.

## For Zach

`PAID` is the recommendation. `FREEMIUM` is defensible only with the 626 GB caveat. The logo is the shared AWS smile, not an Ergo mark.
