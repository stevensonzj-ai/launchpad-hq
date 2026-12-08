# 2026-12-08 — claude — Gemini overview layout fixes

## Decided

Zach asked for a review of the overview pages with Gemini as the reference, then said OK to the layout fixes on the Gemini page only. No fact files, database rows, prices, or guides were edited.

## Changed

`platform-redesign-overview.tsx`, `platform-plan-cards.tsx`, and their test. Redesign layout only (Gemini):

- Pricing shows the first three plan cards. The rest, and the plans research note, open under "Show N more plans".
- The getting-started link now sits directly under pricing, above Alternatives and Compare.
- API pricing, Models, and Features are one clickable row each. The heading is the control.
- The changelog shows once, as Updates at the bottom. The collapsed "What changed" block is gone.
- The leftover Quick facts row (Platforms, Company) is gone. Company is in the header and platforms are under Get it.

Later the same day, after Zach asked whether the overview plus the guide are enough for a beginner:

- Free-tier list trimmed from eight lines to six (`src/data/facts/gemini.ts`, with Zach's OK).
- The overview shows the guide's "How it works" paragraph under the verdict, and a short privacy summary above pricing that links to the guide. Both come from the guide file (`howItWorks`, new optional `privacySummary`), not the fact file.
- The guide has a new optional `firstSteps` section, "Your first five minutes", filled in for Gemini from Google's help page.
- Guide correction: with History off, chats are saved for around two months (was "72 hours"), read on the Gemini Apps Privacy Hub on 2026-12-08. `lastReviewedAt` was not bumped because the rest of the guide was not re-checked.

- Guide privacy section rewritten after a re-read of the Gemini Apps Privacy Hub on 2026-12-08 (Zach's go-ahead): there is now a training setting in Gemini History, human review continues whatever the settings, History auto-deletes after 18 months by default, and the "no card" claim is gone because Google's page does not state it. `lastReviewedAt` stays 2026-10-14 because only the privacy facts were re-checked.

## Open

The rest of the Gemini guide (large-input claims, the free-versus-paid model pitfall) still needs its own web check before `lastReviewedAt` can move. 
`firstSteps` and `privacySummary` are on the guide page and overview only, not yet in the JSON feed, Markdown, or llms-full.


Review findings not done here: short verdicts for other tools (ChatGPT's is 503 words, Midjourney's 8), trimming Gemini's free-tier list, a plain privacy sentence near the top, the stale "Upgrade when" text, the "upscaling available)" chip on Midjourney, friendlier date format, and the duplicate Models heading inside the Models row. Mobile was not checked.

## Zach

Say whether verdict and free-tier copy in `src/data/facts/` may be edited, and whether this layout should become the default for every tool.
