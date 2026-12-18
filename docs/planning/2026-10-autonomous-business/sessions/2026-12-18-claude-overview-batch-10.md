# 2026-12-18 — Claude — Overview rollout, batch 10 (last local tools, first video tools)

## What was decided
- Batch 10: AI21 Labs Jamba, LocalAI, Stability AI, text-generation-webui, vLLM, CapCut, HeyGen, Runway. This finishes the local and open-source category and starts video.
- After the batch 9 review, pages that came back as old stored copies were re-read live in Zach's Chrome (CapCut pricing, sign-in and privacy policy; AI21's sign-up address).
- No `lastReviewedAt` dates moved. No existing guide text was changed.

## What changed
- All eight guides gain `firstSteps`, `privacySummary` and `planAdvice`.
- Runway: the privacy summary states that the terms of use (updated 23 October 2026) allow inputs and outputs to be used for training.
- vLLM: the privacy summary states that anonymous usage data is collected by default and how to switch it off.
- AI21: the sign-up address still redirects to the marketing homepage (checked live).
- Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean, `npm test` 1821/1821.

## Still open
- Runway: the guide's security section calls Runway creator-friendly on rights and does not mention training. It was left as written; the new privacy summary carries the training fact. Commercial rights on the Free plan were not re-checked.
- LocalAI: the home page now describes version 5 with per-person logins on a team server. The guide's warning that sign-in protection is off by default was not re-checked against version 5.
- CapCut: first steps 3 to 5 describe ordinary editing and are not taken from a help article.
- HeyGen: first steps rest on a short FAQ answer; the privacy policy itself was not read.
- AI21: the privacy policy was not re-read; the summary covers local use only.
- Stored copies: HeyGen pricing and FAQ, Runway help pages, vLLM usage stats (all 17 or 18 December 2026), text-generation-webui README (13 December 2026).
- Next: the remaining video guides.

## For Zach
- The Replit catalog SQL from PR 236 is merged but not run.
- Catalog SQL for Sakana and Bloomberg (asked 2026-12-14) is still waiting on a yes or no.
