# 2026-12-19 · Claude · Overview rollout batch 14

## What was decided
- Batch 14 follows Zach's 2026-12-18 choice: by category, 8 guides per PR. This batch finishes workflow automation.

## What changed
Eight guides gained `firstSteps`, `privacySummary` and `planAdvice`, each with a code comment naming the vendor page and read date: Make, Manus, n8n, Pabbly Connect, Microsoft Power Automate, Relevance AI, Tray.ai, Workato.

Corrections found while reading the vendor pages on 2026-12-19:
- **Tray.ai**: the guide said there was no free plan, only a 30-day trial with a work email. The pricing and sign-up pages (read live) now list Tray Free (no time limit, no card, a starter credit granted once), Pro with a published monthly price, Team through sales and Enterprise. Tagline, whatItIs, beforeYouStart, triad and pitfalls rewritten; `accessTier` changed from PREMIUM to FREE.
- **Relevance AI**: the docs line "The Free plan is retired and closed to new signups" is gone. The pricing page still shows only Enterprise, while the docs quick start says "sign up for free" and the billing page describes Pro and Team. The guide now names both.
- **Pabbly Connect**: privacy policy is dated 2026-10-28 and names AWS (US) and HighInbox (India), not Hetzner.
- **Manus**: pricing page lists three tasks at once and two automations on Free, and paid plans Pro and Max; the trial line was dropped.

`lastReviewedAt` was not moved on any guide.

Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (199 pages), `npm test` 1824 of 1824 pass.

## Still open
- 102 guides done after this batch. Next categories: text-conversational, document-pdf, research, meetings-notes and the rest.
- Power Automate: the "create a cloud flow using Copilot" Learn page now redirects to a different article, so firstSteps uses the home page article.

## For Zach to decide
- Tray.ai catalog entry: it likely still says there is no free plan. A catalog SQL file would be needed.
- Earlier open items: catalog SQL for Sakana, Bloomberg, Ideogram and Magnific; running the Replit SQL from PR 236; Runway security rewrite; the pinned MAGI-2 test.
