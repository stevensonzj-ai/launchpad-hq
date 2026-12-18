# 2026-12-18 — Claude — Overview rollout, batch 5

## What was decided
- Batch 5 of the Overview + Getting Started rollout: Litmaps, Luma, OpenAI Codex CLI, Figma AI, Wondershare PDFelement AI.
- No `lastReviewedAt` dates moved. Only the new sections and the corrections below were re-read, not the whole guides.

## What changed
- All five guides gain `firstSteps`, `privacySummary` and `planAdvice`, each with a comment naming the vendor page and read date.
- Litmaps: noted that the pricing page now contradicts itself on free maps ("2 Litmaps, 100 articles per Map" and "1 Litmap, 100 articles total").
- Codex CLI: `vendorDocsUrl` now points at learn.chatgpt.com/docs/codex/cli (the old address forwards there).
- Figma AI: the agent left beta on 6 October 2026 and now uses credits; Starter gets the agent in Figma Design, Figma Make (with limits) and the image tools. Two stale pitfalls rewritten.
- PDFelement: added that the AI help page says the AI is "supported by Microsoft", next to the older "powered by ChatGPT" line.
- Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean, `npm test` 1818/1818.

## Still open
- Luma publishes no current step-by-step for the new app. The first steps are built from its homepage, llm-info page and the existing guide; the sign-in methods and button names need a live check by a second reader.
- Codex: the pricing page describes the Free plan as the desktop app "subject to rollout". Whether Free and Go still include the CLI could not be read (the plan table was cut off). The guide's existing sentence was left alone and `planAdvice` is hedged.
- PDFelement: the Chat with PDF guide page does not say which app version it describes.
- Vendor pages were read through stored copies dated 2026-12-18 where a date was given; the Figma "our approach" copy had no date.

## For Zach
- Catalog SQL for Sakana and Bloomberg (asked 2026-12-14) is still waiting on a yes or no.
