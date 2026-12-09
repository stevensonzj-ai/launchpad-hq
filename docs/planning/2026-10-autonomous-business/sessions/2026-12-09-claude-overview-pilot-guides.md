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
