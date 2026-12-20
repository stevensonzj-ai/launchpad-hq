# 2026-12-20 — Claude — Overview rollout batch 17

## What was decided
- Continued the Overview + Getting Started rollout by category, eight guides per PR (Zach's choice of 2026-12-18).
- Batch 17 finishes text-conversational-ai (Aleph Alpha, Pictory, Trinka) and starts document-pdf-processing (Acrobat AI Assistant, ChatPDF, Docsumo, Glasp, Julius).

## What changed
Each guide gained `firstSteps`, `privacySummary` and `planAdvice`, read live in Chrome on 2026-12-20. `lastReviewedAt` was not moved. Corrections to existing text:

- **Aleph Alpha**: the open-weight model is now named Bienenelfe (Kolibri addresses on Hugging Face and aleph-alpha.com redirect). Guide title, links and `changelogUrl` updated; the old name is mentioned once. Added the request-only API route and that no Cohere closing announcement is on the newsroom.
- **Pictory**: pricing moved to one shared credit pool; trial branding is now explicit on the pricing table; terms now promise no training on customer content; Melodie clearance code explained. The help centre and pricing page disagree on premium voices for Starter and on whether the ElevenLabs quota is separate, so both are named.
- **Trinka**: added the one-year retention of free-plan text from the terms.
- **Acrobat AI Assistant**: added the AI Assistant Plus add-on, complimentary requests, file limits, the 12-hour deletion and Azure OpenAI lines from Adobe's security post, and the content-analysis setting for personal accounts.
- **ChatPDF**: named ChatPDF Plus and the side tools; the rest of the guide still matches the site.
- **Docsumo**: the 14-day trial and quote-only pricing are gone. Now Pay As You Go with free credits, then Team, Business and Enterprise. The privacy policy of 19 October 2026 says customer data is not used to train shared or third-party models, so the old January 2024 quote was replaced.
- **Glasp**: private highlights are on every plan, so the "pay for privacy" framing was removed; defaults are now stated consistently by Glasp (public by default).
- **Julius**: terms (20 October 2026) and privacy policy (21 October 2026) now allow sharing prompts, files and outputs with AI technology providers to improve their models, with an email opt-out. The guide's old "not used to train any models" quote was removed and the security section rewritten. Memory figures and the paperclip step were also out of date.

Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (199 pages), `npm test` 1824 of 1824.

## Still open
- Catalog rows and fact files were not touched. Likely stale and worth a catalog SQL or fact-file pass: Aleph Alpha (features text says Kolibri 1.1; audit-38 test pins it), Docsumo (trial and pricing), Julius (privacy reasoning and privacy level), Glasp (free plan now includes private highlights), Pictory (credit model).
- Lines kept from the older guides without a fresh read: Glasp's list of export integrations, Pictory's PowerPoint conversion, ChatPDF's App Store price mention was removed rather than re-read.

## For Zach to decide
- Whether Julius's catalog `privacyLevel` should drop now that its terms allow sharing uploads with AI providers by default.
- Whether to rename the Aleph Alpha catalog entry text from Kolibri to Bienenelfe (needs the audit-38 test updated).
