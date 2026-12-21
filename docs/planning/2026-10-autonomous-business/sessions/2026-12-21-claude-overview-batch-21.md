# 2026-12-21 Claude: Overview rollout batch 21 (voice and speech)

## Decided
- Continued by category, 8 guides per PR. This batch is all of voice-speech.
- The Grok bot is paused, so nothing here has had a second reader. Entries are
  also in `2026-12-grok-pause-improvement-record.md`.

## Changed
Each guide gained `firstSteps`, `privacySummary` and `planAdvice`, read live on
2026-12-21. `lastReviewedAt` not moved (not every line was re-read).

- descript: runs in the browser as well as on desktop; sign-in methods; voice
  clone needs only the English consent statement (no long sample); data-sharing
  choice at onboarding.
- dragon-medical-one: Mac only through a virtual app or Windows VM; first steps
  from Microsoft Support; no public data-retention page found.
- invideo-ai: **privacy policy reversed on 19 November 2026** (content may now
  train invideo's models and be shared with outside model developers, on by
  default outside the EEA and UK). Free plan, weekly credits and watermark lines
  removed: neither the pricing page nor the rewritten help centre describes
  them. Deletion window now about 30 days. Stock sources and credit rules
  updated.
- inworld-ai: Zero Data Retention is now on Developer and above (was Enterprise
  only); header buttons; docs no longer behind a login.
- murf-ai: new fields only; pricing page now has API, Dub and Studio tabs.
- speak-language-ai: account deletion path from the help centre.
- speechify: privacy policy updated 5 November 2026 (named outside AI providers,
  permission screen, no training by them); Free now includes voice typing and a
  file cap; yearly price is shown.
- wispr-flow: now on Linux and iPad; Notetaker and Growth plan exist; screenshot
  option (off by default); HIPAA agreement signed by an admin on Growth and
  Enterprise; trial rules; two help pages disagree on what Dictation cloud
  storage does (both named).

Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (198 pages),
`npm test` 1826 pass, 0 fail.

## Lines not re-read today
- descript: two-meter and bill-shock pitfalls; starter cards.
- dragon-medical-one: supported record systems list; compliance page, marketplace
  agreement and Dragon Copilot FAQ lines in the security section; the
  "capture extraneous dictation" quote (today's page says "unwanted audio").
- invideo-ai: Agent Two "project memory" wording; iStock counted at download;
  sub-processor list address.
- inworld-ai: homepage self-description quote; history of the character studio;
  acceptable use policy quotes; June 2026 price-cut pitfall.
- murf-ai: voice counts; carry-over of unused time; YouTube codes; cloning
  languages; delivery controls per tier were re-read, the rest of the pitfalls
  were not.
- speak-language-ai: language list; refund rules; terms quotes; store ratings.
- speechify: refund policy; cancel steps; About page; trial length was re-read.
- wispr-flow: Smart Formatting, snippets, styles, Command Mode; shortcuts in
  pitfalls.

## For Zach to decide
- invideo: catalog `privacyLevel` and free-tier text, and the guide's
  `accessTier: "FREE"`, now that no free plan is documented and training is on
  by default.
- Catalog text that may be stale: Inworld (Zero Data Retention tier), Wispr Flow
  (platforms, plans), Speechify (free plan contents), Descript (web editor).
