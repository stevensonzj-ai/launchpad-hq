# 2026-12-24 Claude: rollout follow-ups

Zach's ask (2026-12-24): for the items left open after the rollout, "do the
research and let me know what you'd like to do and implement it".

## Decided and done (PR 258)

- **Beatoven.ai: retired.** Co-founder's LinkedIn post (read live): "Last month,
  we officially discontinued Beatoven.ai's B2C service." Team joined Rusk Media;
  the company keeps its technology and licenses the Maestro model to businesses.
  RouteNote (28 Sep 2026) and Analytics India Magazine (15 Sep 2026) date the
  closure to August 2026. Site: no sign-up link, `/pricing` 404,
  `sync.beatoven.ai` does not resolve. Changes: fact file lifecycle
  `discontinued` with an `unverified` status fact; guide moved to
  `src/data/tutorials/retired/`; slug in `RETIRED_GUIDE_SLUGS`; names in
  `DISCONTINUED_NAMES`; `audit-19.test.ts` allows the new status date;
  `golden-top5.json` updated because search no longer suggests it.
- **Catalog SQL drafted** (`scripts/sql/catalog-rollout-followups-20261224.sql`,
  test added to the `test` script): invideo privacy LOW, free-tier and limits
  text, cost tier PAID; Wix privacy LOW; Beatoven pricing text. Not run.
- **Pipecat guide**: read the quickstart source in `github.com/pipecat-ai/docs`
  (the docs site is blocked in the browser used for checks). New address,
  Python "3.11 to 3.14", commands unchanged.
- **Writesonic guide**: pricing page copy fetched 2026-12-24: Essentials, Pro,
  Scale, Enterprise; seven-day trial; three assistants on the first three
  plans, all thirteen on Enterprise.

## Decided, no change

- Apollo: row is already LOW.
- Shopify: catalog name is already Shopify Sidekick; guide title kept.

## Still open for Zach

- Run the two SQL files (this one and `catalog-mem-shutdown-20261221.sql`).
- A second reader for the Mem and Beatoven status facts. Claude wrote both, so
  it cannot verify them. Mem's pricing page was re-read on 2026-12-24 and is
  unchanged.
- Whether to hide the Beatoven page later, and the Mem page after January 15, 2027.
- invideo: whether a new account gets free credits (not checked; needs a sign-up).
