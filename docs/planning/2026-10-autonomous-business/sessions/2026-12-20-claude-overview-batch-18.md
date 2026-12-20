# 2026-12-20 — Claude — Overview rollout batch 18

## What was decided
- Continued the Overview + Getting Started rollout by category, eight guides per PR (Zach's choice of 2026-12-18).
- Batch 18 finishes document-pdf-processing (Nanonets, Paperpal, Reducto, Scholarcy, Unriddle, Upstage) and starts research-academic-tools (Connected Papers, Consensus).

## What changed
Each guide gained `firstSteps`, `privacySummary` and `planAdvice`, read live in Chrome on 2026-12-20. `lastReviewedAt` was not moved. Corrections to existing text:

- **Nanonets**: the privacy policy (July 22, 2026) names servers in the US, the EU and India while the security policy page still says all data is in the USA; both are now named.
- **Paperpal**: prices are public without signing in; the plan table's new rows are named (Agents, Illustrate, AI Peer Review); Translate works between any supported pair.
- **Reducto**: security section rewritten. The terms of November 23, 2026 say Standard-plan content, free usage included, is used to train and evaluate Reducto's models and is reviewed by staff, with no general right to deletion. The old policy-page quotes (24-hour expiry, Growth-tier sentence) are no longer on the docs security page, which now points to the Trust Center. The SOC 2 line and the funding history line were removed rather than carried over unread.
- **Scholarcy**: terms now name Everway Opco Limited as operator; the privacy policy is unchanged and still has no AI-training statement (the sentence pinned by audit-21 is kept and extended).
- **Unriddle (Anara)**: SOC 2 Type II is "in progress", not certified (ISO 27001 is); the security page no longer carries a never-train promise and the privacy policy lists model training among its purposes, so the security section was rewritten. Usage wording now follows the docs (daily on Free, weekly on paid).
- **Upstage**: terms now in force from 30 November 2026; Contributor mode (opt-in, cheaper, stored and trained on) added; Studio has its own plans from 21 September 2026, so the "ten free runs per agent" lines were replaced; no free sign-up credit is advertised now; a monthly postpaid billing limit exists.
- **Connected Papers**: sign-in methods, the Academic Library plan, PayPro Global and the refund rule added. Lines about a smaller no-account allowance, the reset date and per-country prices were removed because no vendor page states them now.
- **Consensus**: large update. Database figure is now over 400 million; Pro and Deep search modes are replaced by Standard, High and Max effort levels on one shared usage allowance; the "Premium" plan conflict is gone; official iOS and Android apps exist; privacy policy updated 9 December 2026; publisher list and retracted-paper wording brought in line with the help centre.

Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (199 pages), `npm test` 1824 of 1824.

## Still open
- Catalog rows and fact files were not touched. Likely stale: Reducto (privacy reasoning, given the training terms), Unriddle (SOC 2 claim and training wording if present), Consensus (database size, plan and mode names), Upstage (free credit and Studio wording).
- Lines kept from the older guides without a fresh read: Upstage's speed figures and Solar Open download licence, Consensus's Elicit comparison and the publication-bias pitfall, Unriddle's academic-integrity pitfall, Nanonets' confidence percentages, Paperpal's Elsevier policy line and word limits.

## For Zach to decide
- Whether Reducto's catalog `privacyLevel` should drop now that its terms train on Standard-plan uploads by default.
- Whether Unriddle's catalog entry should be reworded now that Anara's pages no longer promise no training.
