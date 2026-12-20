# 2026-12-20 · Claude · Overview rollout batch 15

## What was decided
- Batch 15 follows Zach's 2026-12-18 choice: by category, 8 guides per PR. It picks up eight guides missed in categories already covered (image, video, coding).

## What changed
Eight guides gained `firstSteps`, `privacySummary` and `planAdvice`, each with a code comment naming the vendor page and read date: Flux, Leonardo AI, Recraft, Photoroom, Higgsfield, Captions, Gemini CLI, Kiro.

Corrections found while reading the vendor pages live on 2026-12-20:
- **Leonardo AI**: the guide said everything made on the free plan is public. The help centre now says anyone can generate privately, free users included, and that Private Mode is on at the start of each session; the pricing page still lists Free creations as Public. The guide names both. Ownership now follows the pricing FAQ (free daily tokens: Leonardo owns the image and licenses it to you; paid tokens or an active subscription: yours). Plan names Essential, Premium, Ultimate added.
- **Captions**: the product is now described as a personal agent (chat, plan and credit range to approve, then export). Signing out no longer deletes projects (they sync to the account). The pricing page says free credits are a one-time batch and export needs a subscription, while the help centre says a free account can export basic-tool projects; the guide names both. Lines no longer found in the help centre were replaced (10-minute editor limit, three-minute AI Edit limit, per-message chat pricing, the avatar "one flowing scene description" quote, web in English only, the Enterprise "Training data exclusion" line).
- **Kiro**: the data protection page (updated 2026-11-23) treats individual paid subscribers like free users unless they opt out, and the opt-out is now two tick boxes. Kiro also ships a VS Code extension, CLI, web and mobile apps. Fixed model multiplier figures were replaced with a pointer to the models page.
- **Higgsfield**: terms and privacy policy are now dated 2026-12-16 (substance unchanged). The help article no longer names Sora 2, and the Supercomputer article names no model, so both lines were rewritten. Soul ID needs a paid plan.
- **Recraft**: free plan is now "limited free credits" with a few generations per style a day. The privacy policy (2026-10-20) says Recraft trains its own models on your content unless you opt out in profile settings.
- **Photoroom**: pricing page now offers monthly as well as yearly billing.
- **Flux**: FLUX 3 is now described as the latest family covering image, video and audio.
- `src/lib/catalog/discontinued-names.test.ts`: removed the allowlist entry for the Higgsfield Sora 2 sentence, because the sentence is gone and the test fails on unused entries.

`lastReviewedAt` was not moved on any guide.

Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (199 pages), `npm test` 1823 of 1824 on the first run; the one failure was the stale allowlist entry above, fixed and re-run alone (9 of 9 pass).

## Still open
- 110 guides done after this batch. Next: text-conversational, then document-pdf, research, meetings-notes and the rest.
- Gemini API terms (ai.google.dev/gemini-api/terms) could not be opened live; the tab redirects to AI Studio. The paid versus unpaid line in the Gemini CLI guide rests on a stored copy of that page dated 2026-04-28.

## For Zach to decide
- Leonardo catalog entry: it says free-plan content is used for training and rates privacy LOW on that basis. Leonardo's help centre now says free users can generate privately. `audit-20.test.ts` pins the phrase "free content feeds model training" in the guide; the guide keeps the phrase as history. A catalog SQL file and test update would be needed to change the catalog.
- Captions catalog entry: free tier text may still describe the old free plan.
- Earlier open items: catalog SQL for Sakana, Bloomberg, Ideogram, Magnific and Tray.ai; running the Replit SQL from PR 236; Runway security rewrite; the pinned MAGI-2 test.
