# 2026-12-20 · Claude · Overview rollout batch 16 (chat and writing tools)

## What was decided
- Batch 16 covers eight guides whose first category is text and conversational AI: Copy.ai, Grok, Meta AI, Mistral Vibe, Notion AI, Perplexity Comet, Poe, QuillBot.
- Every vendor page was read live in Zach's Chrome on 2026-12-20. No stored copies were used.
- `lastReviewedAt` was not moved on any guide, because only the lines listed below were re-read, not each whole guide.

## What changed
Each guide gained `firstSteps`, `privacySummary` and `planAdvice`, each with a code comment naming the vendor page and read date. Corrections to existing text:
- **Copy.ai**: the help centre moved to support.fullcast.com/copy-ai and says the free plan was retired. Plan names are now Chat and Agents (the old "Growth" name is gone from the guide). Removed the line about free-tier data retention and the unverified data-agreement claim. The privacy notice (November 27, 2023) is silent on training; the help centre makes the no-training statement, and both are named.
- **Grok**: the maker is now SpaceX Super Intelligence LLC (x.ai redirects to spacexsi.com), which its FAQ calls a separate company from X Corp. Sign-in methods updated.
- **Meta AI**: sign-in needs a Meta account (Facebook, Instagram, email or phone) and a public Meta AI username. Incognito chat steps added. Meta One Core and Premium (limited testing) described without prices.
- **Notion AI**: "Ask Notion" renamed to Notion Agent throughout. The "~20-response" trial figure removed (the help page gives no count). Business now carries Standard and Select credits. Training wording now says "by default".
- **Perplexity Comet**: the pricing table ticks the Comet Assistant on every plan and reserves advanced assistant models for Max. An account is optional per one help article and a setup step per another; both named. Added the AI data retention default (on for Free, Pro, Max) and where to switch it off. "Temporary threads" corrected to "Temporary Session".
- **Poe**: privacy policy date is now Dec 10, 2026; the developer-training quote no longer says "anonymized"; group-chat exception added; subscription line rewritten from the help centre.
- **QuillBot**: the plans page does show a monthly price once "Pay annually" is unticked, and the help centre lists monthly, quarterly and annual billing.
- **Mistral Vibe**: no corrections needed; the new sections add the thumbs-feedback caveat.

Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (199 pages), `npm test` 1824 of 1824.

## Still open
- 110 guides done once PR 244 merges; 118 once this batch merges.
- Next: the last three text guides (aleph-alpha-luminous, pictory-ai, trinka-ai), then document-pdf, research and meetings-notes.

## For Zach to decide
- `src/data/facts/quillbot.ts` says the monthly-billed price is unpublished. It is now shown on quillbot.com/premium behind the "Pay annually" toggle. Worth a fact-file update by the research analyst.
- Grok's catalog entry and `changelogUrl` still point at x.ai, which now redirects to spacexsi.com. The company name in the catalog may need SQL.
- Copy.ai's catalog plan names may still say Growth.
- Not re-read: Grok's privacy policy date, and Copy.ai's enterprise plan names.
