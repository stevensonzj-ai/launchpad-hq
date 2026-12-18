# 2026-12-18 — Claude — Overview rollout, batch 6 (coding tools)

## What was decided
- Zach chose (decision card, 2026-12-18) to order the rest of the rollout by category, 8 guides per PR, starting with coding tools. The plan's seven-day traffic table was used up by batch 5.
- Batch 6: Lovable, Claude Code, Aider, Amazon Q Developer, Bolt.new, v0, GitHub Copilot, Cline.
- No `lastReviewedAt` dates moved.

## What changed
- All eight guides gain `firstSteps`, `privacySummary` and `planAdvice`.
- Amazon Q Developer: the console chat is now called "the AWS assistant" and is opened from an icon in the top bar; the "hexagonal Q icon" wording is replaced. Added AWS's 30 April 2027 end-of-support date for the editor add-ons.
- Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean, `npm test` 1818/1818.

## Still open
- Privacy summaries in this batch restate each guide's existing security section. Only v0's training opt-out row was re-read today; the other vendors' privacy pages were not.
- Lovable: the pricing page now lists "invite-only publishing" on Free and does not mention public or private projects. The guide's older lines on unlimited public projects and private projects on Pro were left alone and need a second read.
- v0: the pricing page lists a daily message limit on Free and no credits; the guide still says Free has a small monthly credit allowance.
- GitHub Copilot: the editor steps (sign up for Copilot Free, sign in inside VS Code) come from GitHub's set-up page, which does not spell out the VS Code clicks.
- Remaining coding guides for the next batch: Replit Agent, Windsurf.

## For Zach
- Catalog SQL for Sakana and Bloomberg (asked 2026-12-14) is still waiting on a yes or no.
