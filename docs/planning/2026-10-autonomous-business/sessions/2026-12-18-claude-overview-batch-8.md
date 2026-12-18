# 2026-12-18 — Claude — Overview rollout, batch 8 (developer API tools) and Replit catalog SQL

## What was decided
- Batch 8: Together AI, OpenRouter, Anthropic API, Fireworks AI, Gemini Enterprise Agent Platform, Scale AI, MiniMax, OpenAI API.
- Zach said yes (2026-12-18) to updating Replit's catalog entry so it no longer presents a free plan new accounts cannot get.
- No `lastReviewedAt` dates moved.

## What changed
- All eight guides gain `firstSteps`, `privacySummary` and `planAdvice`.
- MiniMax: the API privacy policy was readable today (effective 2 December 2026). The security text now says who operates it, where data is stored and what the policy says about training and de-identified data.
- Gemini Enterprise Agent Platform: Search grounding now stores queries for up to three days and Maps grounding stores prompt and answer for 30 days (zero data retention page). The old line said Search kept data 30 days. Express mode's no-cost offer is limited to eligible new @gmail.com accounts.
- Fireworks AI: removed a leftover reference to a starting "grant"; the pricing page states no free credit.
- OpenAI API: the free-credit line now follows the quickstart (no starting credit mentioned; eligible ChatGPT subscribers can claim API credits).
- New `scripts/sql/catalog-replit-starter-20261218.sql` with a test, registered in `package.json`. Three guarded updates to the replit-agent row: free-tier sentence, usage-limits sentence, cost tier. Not run.
- Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean, `npm test` passes with the three new tests.

## Still open
- Stored copies, not live reads: Together quickstart (2026-10-27), OpenRouter FAQ (2026-11-05), Fireworks quickstart (2026-11-16) and data handling page (2026-11-18).
- Fireworks: the pricing page lists new Nexus plans (Pro, Team, Enterprise) that were not read in detail; the guide's "roughly ten requests a minute" line was not re-checked.
- OpenAI: the "free tokens for data sharing" program was not on the page read today and was left as written.
- OpenRouter: the default position of the model-training switch is not stated in the FAQ.
- Replit `usageLimits` in production was not readable; statement 2 matches the snapshot text and changes nothing if production differs.
- Next batch: local and open-source tools (13 guides, first eight).

## For Zach
- The Replit SQL's third statement moves the row from FREEMIUM to PAID, which takes it out of "free only" results. Delete that statement before running to keep FREEMIUM.
- Catalog SQL for Sakana and Bloomberg (asked 2026-12-14) is still waiting on a yes or no.
