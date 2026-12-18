# 2026-12-18 · Claude · Overview rollout batch 11 (video tools)

## What was decided
- Nothing new. Continued on Zach's standing choice: by category, eight guides per PR.

## What changed
- Eight guides gained `firstSteps`, `privacySummary` and `planAdvice`: Google Veo, Klap, MAGI-2, Mubert, OpusClip, Pika, Synthesia, VEED.
- Stale lines corrected from pages read today:
  - Google Veo: Flow's Get started article no longer lists a paid plan as required; the security text now follows Flow's own "Manage your data" page (Help improve Google Flow setting, reviewers, 18 months) and no longer the Gemini activity wording.
  - Klap: privacy policy date (10/12/2026), deletion and backup periods, languages (99+).
  - MAGI-2: the pricing page no longer says top-up is unsupported and now lists real-time and batch rates; privacy policy summarised.
  - Mubert: privacy policy was rewritten (last revised 12 November 2026) and now covers prompts and uploads; top plan is Ultra; Creator is listed as non-commercial.
  - Pika: FAQ privacy answer changed; sign-in is Google or Apple; the Pikaffects first step removed.
  - Synthesia: free allowance is counted in credits.
  - VEED: privacy policy date (November 2026) and the mobile-app exclusion.
- No `lastReviewedAt` moved, because no guide was re-read end to end.

## Still open
- `src/data/catalog-audits/new-guides-20261126.test.ts` pins the old MAGI-2 quote "Top-up is not supported for the time being". The guide keeps that quote as history so the test passes untouched. Zach may want the test updated.
- Not verified today: Synthesia's "no card" and "doesn't roll over" lines, the Veo "ten times" cost ratio, Klap's policy date format (10/12/2026 could be 10 December or 12 October), which model Sand AI's consumer site runs.
- Remaining video guide: Wonder Studio. Then image tools.

## For Zach
- Review and merge the batch 11 PR after the CTO bot and Grok bot have read it.
- Still waiting: catalog SQL go-ahead for Sakana and Bloomberg; running the Replit SQL from PR 236.
