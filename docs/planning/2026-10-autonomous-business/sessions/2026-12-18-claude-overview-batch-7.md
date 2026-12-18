# 2026-12-18 — Claude — Overview rollout, batch 7 (coding and developer API tools)

## What was decided
- Batch 7: Replit Agent, Windsurf (Devin Desktop), Groq, Amazon Bedrock, AssemblyAI, Cohere, Deepgram, Pinecone.
- After batch 6, each tool's privacy or data page and pricing page was read today before writing, instead of restating the guide's old security section.
- No `lastReviewedAt` dates moved.

## What changed
- All eight guides gain `firstSteps`, `privacySummary` and `planAdvice`.
- Replit Agent: Starter is closed to new builders as of November 2026 and new accounts get a 3-day Core trial that needs a payment method (plan docs). Pro users now have a Model Improvement switch (model-improvement page). Both existing lines corrected.
- Amazon Bedrock: the Anthropic use-case form now applies only to Anthropic's older models (model-access page).
- Deepgram: the main address may process outside the US after 31 January 2027; regional addresses stay in region (data page).
- Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean, `npm test` 1818/1818.

## Still open
- Replit: the guide's other Starter lines (Lite build, one published app that expires) now describe a plan new readers cannot get. They were left in place for existing Starter users and need a decision on a fuller rewrite. The guide was last reviewed 2026-11-26, the same month the plan closed.
- Groq: the pricing page named no plans today, so `planAdvice` avoids plan names; the guide's "paid-plan only" spend-cap line was not re-checked.
- Bedrock: the pricing page and new-account credit were not re-read.
- Cohere: the privacy policy came from a stored copy dated 2026-11-11.
- Pinecone: first steps follow the code quickstart; the console steps for Assistant could not be read.
- Next batch: the remaining developer API guides (Together AI, OpenRouter, Anthropic API, Fireworks AI, Gemini Enterprise Agent Platform, Scale AI, MiniMax, OpenAI API).

## For Zach
- Catalog SQL for Sakana and Bloomberg (asked 2026-12-14) is still waiting on a yes or no.
- Replit's catalog entry and fact file may still describe Starter as the free plan; that would be a catalog SQL or fact-file change, not part of this PR.
