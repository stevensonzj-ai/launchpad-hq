# 2026-12-08 — New overview layout becomes the default

## Decided
- Zach chose "Switch all tools at once": every tool page uses the Gemini-style overview now, instead of opting in tool by tool.
- Second read on facts: Zach's Grok bot. Zach's CTO bot reviews each preview branch.

## Changed
- `src/data/facts/types.ts`: `overviewLayout` accepts `"classic"` as a per-tool opt-out; new `usesClassicOverview()`.
- `platform-page-frame.ts`, `platform-tool-overview.tsx`, `page.tsx`: the new layout is the default; classic only when a fact file asks for it.
- `platform-redesign-overview.tsx`: works without a fact file. With no written verdict it shows a "What it is" box (catalog description, folded when long) and "Common uses" chips, and never labels catalog text as "The Launchpad take".
- Tests updated and two added. No fact files or guides were edited.

## Still open
- Plan recommendation line under pricing, friendlier dates, duplicate Models heading, mobile check.
- Publish `firstSteps` and `privacySummary` in the JSON feed, Markdown and llms-full.
- Pilot content pass: ChatGPT, Midjourney, Zapier, Ollama, Cursor.

## For Zach
- Review the preview on a few tools before merging.
- `npm run lint` reports one error in `src/components/prompts/platform-prompts.tsx` that predates this work.

## Review round (CTO bot, same day)
- Shut-down tools keep Alternatives and Compare.
- "What it is" leads with the description's first sentence or two instead of the label-style primary-use line; dated "Note (date):" entries never lead.
- Common uses shows for every tool, including tools with a verdict.
- Left for later, by catalog SQL: "Best for" values that start "Everyone:" (ChatGPT, Grammarly, Canva).
