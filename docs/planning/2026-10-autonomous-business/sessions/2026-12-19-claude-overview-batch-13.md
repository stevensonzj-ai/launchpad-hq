# 2026-12-19 · Claude · Overview rollout batch 13

## What was decided
- Batch 13 follows Zach's 2026-12-18 choice: by category, 8 guides per PR. This batch finishes the image category and starts workflow automation.

## What changed
Eight guides gained `firstSteps`, `privacySummary` and `planAdvice`, each with a code comment naming the vendor page and read date: Microsoft Designer, Nano Banana, Napkin AI, Scenario, Topaz Labs, Activepieces, Hermes Agent, Lindy.

Corrections found while reading the vendor pages on 2026-12-19:
- **Activepieces**: the free cloud credits now refresh monthly, not daily (pricing page and FAQ, read live). Tagline, beforeYouStart, triad, two starter cards and a pitfall updated. Integration count changed to "more than 700". The docs no longer mark Chat as Beta.
- **Topaz Labs**: the guide said the privacy policy was silent on training. The policy at app.topazlabs.com/privacy-policy (last updated 2025-09-15) says no training on your media without prior consent. The old topazlabs.com/privacy-policy address now redirects to the home page.
- **Scenario**: the Free plan has daily credits and needs a saved payment method (not charged); work is private by default; Free outputs are personal and evaluation use only (help FAQ).
- **Lindy**: the quickstart starts in the web app, not Slack; privacy notice is dated 2026-09-28 and terms 2026-11-03; the changelog is current again, so that "avoid" line was replaced.
- **Hermes Agent**: site and docs moved to hermesagent.com (old address redirects); Portal privacy policy date is 2026-11-10; deletion takes effect seven days after a request.
- **Nano Banana**: Privacy Hub date is 2026-12-14. **Napkin AI**: privacy policy date is 2026-10-15.

`lastReviewedAt` was not moved on any guide, because only the touched lines were re-read.

Checks: `npx tsc --noEmit` clean, `npm run audit:tutorials` clean (199 pages), `npm test` 1821 of 1821 pass.

## Still open
- 94 guides done after this batch. Next: make, manus, microsoft-power-automate, n8n, pabbly-connect, relevance-ai, tray-ai, workato.
- Microsoft Designer: the older "Welcome to Microsoft Designer" support article quoted in the guide was not re-read.

## For Zach to decide
- Catalog SQL for Sakana, Bloomberg, Ideogram and Magnific; running the Replit SQL from PR 236; Runway security rewrite; the pinned MAGI-2 test.
- Activepieces catalog entry: check whether its free-tier text still says credits refresh daily.
