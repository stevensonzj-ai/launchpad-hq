# 2026-12-21 · Claude · Overview rollout batch 19

## What was decided
- Carried on with Zach's standing instruction (by category, 8 guides per PR). Batch 19 finishes research and academic tools and starts meetings and notes.
- Nothing new was decided by Zach in this session.

## What changed
Eight guides gained `firstSteps`, `privacySummary` and `planAdvice`, each read against the vendor's own pages on 2026-12-20:
alphasense, elicit, gemini-notebook, research-rabbit, scispace, scite, semantic-scholar, canopy-tax.

Corrections made while reading:
- AlphaSense: plans are now Market Intelligence and Enterprise Suite; SuperAnalyst chat (beta) is the default home page; terms last updated December 8, 2026; the credit dashboard shows usage by user.
- Elicit: Find Papers, Extract Data and Chat with Papers were folded into the Research Agent on 30 September 2026; plans are Basic, Plus (Academic), Pro, Scale, Enterprise; usage is one shared monthly pool; privacy policy and terms date from September 12, 2023 and have no AI-training sentence.
- Gemini Notebook: training wording now matches the help centre (no direct training unless you send feedback, which humans can review); a notebook can search the web to suggest sources.
- ResearchRabbit: rewritten for the November 5, 2026 release (Seeds, Grow, Rabbit-holes, Refs, Cites, Similar); two-way Zotero sync shipped in ResearchRabbit+; the privacy notice (November 7, 2025) names Databricks and OpenAI as AI providers, while the help centre says it does not train on your articles or notes. Both are named.
- SciSpace: pricing page now shows Premium, Advanced, Max and Enterprise (no free card; the credit guide still calls the free tier Basic); privacy policy effective 23 November 2026; lines about a published plan table (export wall, column caps, Deep Review tier) removed because that table is gone.
- Scite: coverage is 323M+ articles, 50M+ full text, 44 publishers (September 2026); terms restrict competing with the licensing publishers, not with Scite; pay-as-you-go and a Team option added.
- Semantic Scholar: Ai2 Privacy Notice last updated December 1, 2026 (effective January 1, 2027); sign-up options; research feed wording; index figures.
- Canopy: plans Standard, Plus, Premium, Enterprise with monthly or annual billing; Coworker is included in every plan with monthly AI credits (open beta); terms, AI supplemental terms and privacy policy all last updated December 7, 2026.

`lastReviewedAt` was not moved on any guide.

Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (199 pages), `npm test` 1824 of 1824 pass.

## Still open
- Lines not re-read this session: AlphaSense BamSEC paragraph, Harvard and Stanford library listings, third-party terms page, operator quick-reference, "Ask in Doc" and "All Sources" names; Elicit 2025 independent sensitivity study; ResearchRabbit university library evaluation and reviewer remarks; Semantic Scholar publisher count and Asta launch date; Scite Reference Check plan and the public report page; Canopy tour and Community login lines; Gemini Notebook enterprise version lines.
- Canopy's pricing page was served as a test variant (address ended in pricing-b), so another visitor may see a different layout.

## For Zach to decide
- Catalog text for SciSpace (free tier no longer on the pricing page), Canopy (Coworker now included in every plan; Premium live), Scite (coverage figures) and ResearchRabbit (two-way Zotero sync) may be stale. Catalog SQL is your call.
- SciSpace privacy level: the November 2026 policy lists data brokers and advertising partners and limits its no-training sentence to API content.
