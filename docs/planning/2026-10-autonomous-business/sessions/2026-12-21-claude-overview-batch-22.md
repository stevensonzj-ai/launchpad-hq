# 2026-12-21 Claude: Overview rollout batch 22 (legal tools, HubSpot, Slack)

## What was decided
- Zach asked me to stop opening thomsonreuters.com because Chrome asked him to
  approve every action there. The CoCounsel guide was written from the four
  pages already read; the rest is listed below as not re-read.
- The Grok bot is still paused, so this batch has had no second reader. It is
  listed in `2026-12-grok-pause-improvement-record.md`.

## What changed
Eight guides gained `firstSteps`, `privacySummary` and `planAdvice`, all read
in a browser on 2026-12-21 unless noted. `lastReviewedAt` was not moved.

- casetext-cocounsel: tagline, pricing line, plans line (three plans), US-only
  line and the "no account" pitfall rewritten. Sources: product page, plans
  page, online pricing page for law firms, free-trial page.
- clio-manage: Clio icon (was gem icon), naming, administrator switch, where
  requests are processed, document analysis moved to Clio Work (two "okay at"
  lines, one starter, two pitfalls), Suggested actions widget. Sources: Clio
  help centre articles dated Nov 5 to Dec 20, 2026, US pricing page, terms of
  service effective August 4, 2026.
- harvey-ai: date of the "no pricing page" check, Harvey Academy quote.
  Sources: harvey.ai, security page, Platform Agreement and Evaluation Terms
  (January 9, 2026), help centre login, getting started and Academy articles.
- kira-systems: "on request" added to the thirty-day access line. Sources:
  Litera Review page, store, demo page; GenAI terms (April 2026) and Kira cloud
  terms (May 2026) from PDF copies stored the same day.
- luminance: evaluation terms, version counting, LumiToken caveat, instance
  wording, and the four "clause to read" items rewritten for the October 2026
  Master Agreement and Subprocessors page.
- spellbook: trial and pricing wording, security page description, where data
  goes, terms date (December 1, 2026), Spellbook's own data use.
- hubspot-ai: how the assistant opens, plan availability line. Sources: four
  Knowledge Base articles and the Product and Services Catalog.
- slack-ai: plan line (no AI on Free), training statement, one starter.
  Sources: AI guide and AI security help articles, pricing comparison table.

## Lines not re-read
- CoCounsel: availability outside the US, the security list (outside AI
  providers, Outlook notes), the Claude connector starter, Tabular Analysis
  limits beyond the product page, and the "avoid" line that says Essentials
  carries no KeyCite flags (the full plan's pricing page lists "Add KeyCite
  Flags" among Essentials features, so this needs a check).
- Clio: regional plan differences outside the US, subprocessor list, billing
  cadence details, MyCase, PracticePanther and Smokeball comparisons.
- Harvey: regional source list, Intapp sync, retention article, Law School
  Program page, customer count beyond "3,500+ legal organizations".
- Kira: subprocessor list, per-project generative switch, language coverage.
- Luminance: LumiToken metering, backups, retention period length, university
  programme, Word behaviour, on-premises option, Genie AI comparison.
- Spellbook: Word install article, Marketplace listing, Ask three-day
  deletion, trial-expiry article, Google Docs add-in.
- HubSpot: free plan user and contact limits, credits by tier, agent builder
  tiers and onboarding fee, name history, AI trust page quotes.
- Slack: the withdrawn add-on quotes, per-seat pricing shape.

## Still open for Zach
- Catalog: Slack free-tier text (no AI on Free now) and CoCounsel pricing text
  (prices are public for small firms, short free trial). Any change needs a
  catalog SQL file that only Zach runs.
- Whether to allow thomsonreuters.com in the Claude Chrome extension so the
  CoCounsel lines above can be re-read.
