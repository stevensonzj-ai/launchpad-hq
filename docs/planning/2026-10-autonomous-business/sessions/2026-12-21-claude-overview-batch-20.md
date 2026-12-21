# 2026-12-21 · Claude · Overview rollout batch 20 (meetings and notes)

## What was decided
- Batch 20 covers eight meetings tools: Fathom, Fireflies.ai, Gong, Otter, Read AI, Tactiq, tl;dv and Zoom's built-in AI.
- Mem was left out. Its pricing page says Mem shuts down on January 15, 2027, notes became read-only on December 18, 2026, and no new paid plans are sold. A decision card asks Zach whether to retire the guide.

## What changed
Each of the eight guides gained `firstSteps`, `privacySummary` and `planAdvice`, read live in Chrome on 2026-12-21. Corrections found while reading:
- **Fathom**: bot-free capture now covers Teams for eligible desktop-app users; consent email rules rewritten from the help page of December 14, 2026; standard HIPAA agreement is on Team and Business, not Enterprise only; Ask Fathom limits on Free restated.
- **Fireflies**: unlimited free transcription now needs both auto-join on all meetings and recaps to everyone on the invite; Apple sign-in in the desktop app; AI credits auto-upgrade wording; integrations conflict between pricing table and FAQ named; privacy policy date (September 28, 2026).
- **Gong**: add-on names differ between the welcome page (December 9, 2026) and the plans page; trust page says data is never used to train generative models while the terms are silent; 30-day retrieval window after contract end.
- **Otter**: privacy policy (June 16, 2026) says de-identified audio and transcripts train Otter's own AI; offline recording; Google Meet "Potential risk" warning; Basic shows only recent conversations.
- **Read AI**: Android app; live option labels at sign-up; privacy policy (June 29, 2026) wording on Google data; HIPAA only on Enterprise+.
- **Tactiq**: desktop app for Mac and Windows now covers Zoom, Teams and Slack desktop apps; language count; sign-in methods.
- **tl;dv**: internal-only auto-record is unavailable to public email addresses; bot-free desktop recording; privacy policy training statement; hosting wording; download window for free recordings.
- **Zoom**: ZoomMate is now the AI brand with a free ZoomMate Basic and a paid licence with AI credits; Zoom AI icon steps; data-handling page of December 17, 2026.

`lastReviewedAt` was not moved on any guide.

## Checks
`npx tsc --noEmit` clean, `npm run audit:tutorials` clean (199 pages), `npm test` 1824 pass, 0 fail.

## Still open
- Lines kept from the old guides and not re-read today: Fathom auto-share and link defaults, Meet link Location field, lobby and encryption pitfalls; Fireflies one calendar per account, Recording Rules, deletion; Gong consent profile list, language support, stale-page remarks; Otter "no pay-as-you-go"; Read AI Readouts 14 days, settings paths, Zoom connection rule; Tactiq upload size, troubleshooting quotes; tl;dv templates, sharing rules, SOC 2 type; Zoom terms section 7, region choice, transcript retention settings, third-party meetings.
- tl;dv's sign-up page would not load, so the sign-in methods are not stated.

## For Zach to decide
- Mem: retire the guide and mark the tool discontinued, add a shutdown notice, or leave it to him.
- Catalog text may be stale for Fireflies (free transcription rule), Tactiq (desktop app), Zoom (ZoomMate naming) and Otter (privacy level, given the training statement).
