import type { ToolFacts } from "./types";

/**
 * luma-dream-machine-ray3: first fact file, source-verification batch (catalog audit 25),
 * 2026-10-30. Plans read on the vendor's own pricing page that day and
 * spot-checked against the page HTML.
 */
export default {
  slug: "luma-dream-machine-ray3",
  lifecycle: "active",
  plans: {
    value: [
      { name: "Plus", price: "$30", period: "month", limits: "$25/month billed yearly ($300)" },
      { name: "Pro", price: "$90", period: "month", limits: "$75/month billed yearly ($900)" },
      { name: "Ultra", price: "$300", period: "month", limits: "$250/month billed yearly ($3,000)" },
      { name: "Team / Enterprise", price: "Custom", period: "", limits: "Contact sales" },
    ],
    note: "USD. No free plan listed. As of 2026-10-30.",
    sourceUrl: "https://lumalabs.ai/pricing",
    sourceKind: "plans-page",
    checkedAt: "2026-11-20",
    gatheredBy: "claude-sonnet",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  features: {
    value: [
      "On December 21, 2026, Luma launched Luma Build, an app store inside Luma where creatives find, remix, build and share their own tools. Early access started that day and widens in waves. It uses Luma credits and is in beta for enterprise workspaces. Source: https://lumalabs.ai/news/introducing-luma-build",
    ],
    note: "Luma Build was checked 2026-12-31 on Luma's announcement. Plan prices were not re-read.",
    sourceUrl: "https://lumalabs.ai/news/introducing-luma-build",
    sourceKind: "announcement",
    checkedAt: "2026-12-31",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-31",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-31",
      field: "features",
      summary:
        "Catalog watch: Luma Build launched December 21, 2026. Early access started that day and widens in waves; uses Luma credits; beta for enterprise workspaces.",
    },
    { date: "2026-10-30", field: "plans", summary: "Source-verification batch (audit 25): plans read on https://lumalabs.ai/pricing and price facts added with source and date." },
  ],
} satisfies ToolFacts;
