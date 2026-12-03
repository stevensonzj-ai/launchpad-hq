import type { ToolFacts } from "./types";

/**
 * cursor: first fact file, source-verification batch (catalog audit 25),
 * 2026-10-30. Plans read on the vendor's own pricing page that day and
 * spot-checked against the page HTML.
 */
export default {
  slug: "cursor",
  lifecycle: "renamed",
  status: {
    value: {
      headline:
        "Grok's news post dated 2026-11-30 says the desktop app formerly called Cursor is now Grok Build.",
      formerName: "Cursor",
      whatToDo:
        "Nothing to move. The same app is listed here as Grok Build (Cursor). The getting-started guide still says Cursor where that name is the one people remember.",
    },
    note: "The post also says that in August SpaceX completed its acquisition of Cursor, and that from December 7 @Build replaces @Cursor for Slack, GitHub, Linear, and Jira mentions. The company field on the catalog row is unchanged: the post does not give a single contracting-party name to replace Anysphere.",
    sourceUrl: "https://grok.com/news/cursor-is-now-grok-build",
    sourceKind: "announcement",
    checkedAt: "2026-12-03",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-03",
    status: "verified",
  },
  displayName: {
    value: "Grok Build (Cursor)",
    note: "Visible name keeps Cursor in parentheses so a search for the old name still lands here. The slug stays cursor.",
    sourceUrl: "https://grok.com/news/cursor-is-now-grok-build",
    sourceKind: "announcement",
    checkedAt: "2026-12-03",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-03",
    status: "verified",
  },
  plans: {
    value: [
      { name: "Free", price: "$0", period: "month", limits: "Limited AI usage" },
      { name: "Plus", price: "$8", period: "month", limits: "Grok models only" },
      { name: "Premium", price: "$30", period: "month", limits: "4x Plus usage" },
      { name: "Super", price: "$100", period: "month", limits: "15x Plus usage" },
      { name: "Ultra", price: "$200", period: "month", limits: "50x Plus usage" },
      { name: "Teams Premium", price: "$30", period: "seat_month", limits: "Per user per month" },
      { name: "Teams Super", price: "$100", period: "seat_month", limits: "Per user per month" },
      { name: "Teams Ultra", price: "$200", period: "seat_month", limits: "Per user per month" },
      { name: "Enterprise", price: "Custom", period: "", limits: "" },
    ],
    note: "USD, monthly. Re-read 2026-12-03 at https://grok.com/pricing, which https://cursor.com/pricing redirects to: new-customer tiers, taxes excluded, are Free $0, Plus $8 (Grok models only), Premium $30, Super $100, and Ultra $200. Teams seats, read the same day at https://docs.grok.com/build/agents-window/account/teams/pricing, are Premium $30, Super $100, and Ultra $200 per user per month. Plus is not available for Teams. The earlier single Teams row (From $30) is replaced by those three seats. Weekly usage refresh, separate billing for third-party models, sale through X Subscription Corp, the 4x / 15x / 50x limits, and the Enterprise row were not re-read on 2026-12-03 and stay as last recorded on 2026-11-20.",
    sourceUrl: "https://grok.com/pricing",
    sourceKind: "plans-page",
    checkedAt: "2026-12-03",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-03",
    status: "verified",
    updatedAt: "2026-12-03",
  },
  changelog: [
    {
      date: "2026-12-03",
      field: "displayName",
      summary:
        "Grok's news post dated 2026-11-30 says Cursor is now Grok Build. The catalog name is Grok Build (Cursor). The slug stays cursor. The company field is unchanged.",
    },
    {
      date: "2026-12-03",
      field: "plans",
      summary:
        "X-watch: pricing source is now https://grok.com/pricing. New-customer prices re-read: Free $0, Plus $8, Premium $30, Super $100, Ultra $200, taxes excluded, Plus is Grok models only. Teams seats are Premium $30, Super $100, and Ultra $200 per user per month. Plus is not available for Teams. The From $30 Teams row is replaced by those three seats.",
    },
    { date: "2026-10-30", field: "plans", summary: "Source-verification batch (audit 25): plans read on https://cursor.com/pricing and price facts added with source and date." },
  ],
} satisfies ToolFacts;
