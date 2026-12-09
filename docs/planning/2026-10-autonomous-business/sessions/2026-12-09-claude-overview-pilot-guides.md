# 2026-12-09 — Overview pilot: guide-side content for five tools

## Changed
ChatGPT, Midjourney, Zapier, Ollama and Grok Build (Cursor) guides each gain `firstSteps`, `privacySummary` and `planAdvice`, so their Overview pages show "Privacy" and "Which plan?" and their guides show "Your first five minutes".

Corrections found while checking vendor pages:
- ChatGPT: training is on by default on personal accounts, free or paid; thumbs up/down can send a chat to training even when opted out; the unverified "deleted chats kept 30 days" claim is removed.
- Midjourney: Stealth does not hide old images automatically, but they can be made private by hand; the terms grant a permanent licence and do not use the word "training", so the guide no longer states training as fact; large companies need Pro or Mega to own their images.
- Zapier: removed unverified "no card" and "held and re-run" claims.

## Not done
- No fact files touched. Verdicts, pros and cons need a second checker; proposed wording is in the PR description.
- `lastReviewedAt` unchanged on all five: only the sections named above were re-checked.
- OpenAI and Midjourney help pages refuse the container's fetcher; they were read in Zach's Chrome. Ollama pages were stored copies from late October.

## For Zach
- Decide how the Grok bot's second read is recorded (checker name) so verdicts can ship.

## Content pass, later on 2026-12-09
Each pilot guide was re-read against the vendor's own pages and `lastReviewedAt` moved to 2026-12-09 where that held.
- Gemini: buying credits is for Google AI Pro and Ultra only; the free plan can lose heavier features at busy times; live voice is in the mobile app.
- ChatGPT: the "new chat is a blank slate" pitfall was out of date. Memory can carry details between chats.
- Midjourney: plans re-read; it now also makes video (one line added).
- Zapier: there are now Classic and Next Gen Zaps; the guide says it covers Classic. Dropped the unconfirmed "chatbots, free versions included".
- Ollama: quickstart, FAQ and pricing re-read live. Open point: Ollama's docs no longer describe the desktop app's chat window, so that claim is not confirmed today.
- Cursor: date NOT moved (still 2026-12-03). Its pricing page now lives on grok.com and the Privacy Mode and spending-cap quotes could not be re-read there. Needs its own rewrite.

## Catalog wording to fix by SQL file (needs Zach's approval)
- "Everyone:" at the start of Best-for lists (ChatGPT, Grammarly, Canva).
- Grok Bot chip "not the Grok chatbot".
- Cursor's description is only a dated news note, so it has no plain "what it is" sentence.
