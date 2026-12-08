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

## Open

Review findings not done here: short verdicts for other tools (ChatGPT's is 503 words, Midjourney's 8), trimming Gemini's free-tier list, a plain privacy sentence near the top, the stale "Upgrade when" text, the "upscaling available)" chip on Midjourney, friendlier date format, and the duplicate Models heading inside the Models row. Mobile was not checked.

## Zach

Say whether verdict and free-tier copy in `src/data/facts/` may be edited, and whether this layout should become the default for every tool.
