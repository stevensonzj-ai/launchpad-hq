# 2026-12-19 · Claude · Overview rollout batch 12 (Wonder Studio and image tools)

## What was decided
- Nothing new. Batch 11 (PR 239) merged this morning; continued on Zach's standing choice of eight guides per PR by category.

## What changed
- Eight guides gained `firstSteps`, `privacySummary` and `planAdvice`: Autodesk Flow Studio (Wonder Studio), Adobe Firefly, Canva AI, Magnific (Freepik), Gamma, Images in ChatGPT, Ideogram, Krea. Video is now finished.
- Stale lines corrected from pages read today:
  - Ideogram: new accounts get no free weekly credits since 26 November 2026; new images are private until published; the privacy policy does list model training. The price-guard allowlist entry for the removed "30 credits each week" line was deleted because the test rejects unused entries.
  - Krea: the pricing FAQ now names Basic among the plans with a commercial licence.
  - Canva: the "on by default" training claim could not be confirmed on Canva's pages today, so the guide now says to check the setting; Business is added to the accounts whose content is not used.
  - Magnific: document dates (AI terms November 2026, privacy policy December 2026), sign-in methods, Premium+ renamed Plus.
  - Images in ChatGPT: the editor pitfall now describes Comment, not the old Select tool.
  - Flow Studio: Autodesk General Terms date (11 November 2026).
- No `lastReviewedAt` moved.

## Still open
- Ideogram's guide still has `accessTier: "FREE"` (data only) and the catalog row may still call it freemium. Catalog SQL would be needed.
- Magnific's fact-file plan names (Premium+, Pro Starter) no longer match the vendor's (Plus, Pro). Tokens were left alone.
- Canva was signed out in Chrome, so the training default could not be read from the settings page.
- Next image guides: Microsoft Designer, Nano Banana, Napkin AI, Scenario, Topaz Labs, then other categories.

## For Zach
- Review and merge the batch 12 PR after the CTO bot and Grok bot have read it.
- Decide whether to update the catalog for Ideogram (no free credits for new accounts) and Magnific plan names.
- Still waiting: Sakana and Bloomberg catalog SQL go-ahead; running the Replit SQL from PR 236; the MAGI-2 pinned test.
