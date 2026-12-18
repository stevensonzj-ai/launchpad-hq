# 2026-12-18 — Claude — Overview rollout, batch 9 (local and open-source tools)

## What was decided
- Batch 9: LM Studio, Jan, GPT4All, Open WebUI, ComfyUI, Hugging Face, DeepSeek, llama.cpp. These are the first eight of the 13 local and open-source guides.
- No `lastReviewedAt` dates moved. No existing guide text was changed in this batch.

## What changed
- All eight guides gain `firstSteps`, `privacySummary` and `planAdvice`.
- LM Studio: plan advice names the three plans now on its pricing page (Free, Bionic+, Pro).
- ComfyUI: privacy summary notes that Comfy Desktop's usage-data sharing is ticked by default at first launch.
- DeepSeek: sign-in methods were read live (email, Google, Apple).
- Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean, `npm test` 1821/1821.

## Still open
- Most pages came back as stored copies, nearly all dated 17 or 18 December 2026. Older ones: Comfy Desktop overview (2026-10-26), Hugging Face billing (2026-10-06), and Nomic's GPT4All page (no date).
- ComfyUI: Comfy's first-image tutorial now builds the workflow from a blank canvas. The guide's older line that a default workflow loads at launch was not re-checked and was left alone.
- Jan: the privacy page does not say whether usage tracking starts on or off, and no pricing page was found.
- Hugging Face: the privacy policy itself was not read, only the terms of service (dated 2022).
- DeepSeek: whether the chat app has a paid plan was not confirmed beyond the sign-in page.
- Remaining in this category: AI21 Labs Jamba, LocalAI, Stability AI, text-generation-webui, vLLM. Next batch takes those five plus three from video.

## For Zach
- The Replit catalog SQL from PR 236 is merged but not run.
- Catalog SQL for Sakana and Bloomberg (asked 2026-12-14) is still waiting on a yes or no.
