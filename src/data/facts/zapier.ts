import type { ToolFacts } from "./types";

/**
 * zapier: first fact file, source-verification batch (catalog audit 25),
 * 2026-10-30. Plans read on the vendor's own pricing page that day and
 * spot-checked against the page HTML.
 */
export default {
  slug: "zapier",
  lifecycle: "active",
  plans: {
    value: [
      { name: "Free", price: "$0", period: "month", limits: "100 tasks a month" },
      { name: "Professional", price: "$19.99", period: "month", limits: "Billed annually; 750 tasks" },
      { name: "Team", price: "$69", period: "month", limits: "Billed annually; 2,000 tasks; 25 users" },
      { name: "Enterprise", price: "Custom", period: "", limits: "" },
    ],
    note: "USD, annual billing; monthly-billing prices were not confirmed. As of 2026-10-30.",
    sourceUrl: "https://zapier.com/pricing",
    sourceKind: "plans-page",
    checkedAt: "2026-11-20",
    gatheredBy: "claude-sonnet",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  features: {
    value: [
      "Zapier MCP runs on your existing Zapier plan's task allowance, with no separate MCP billing. From 23 November 2026 at 12 pm ET until 5 January 2027 at 12 pm ET, successful MCP tool calls use 0 tasks. Failed tool calls never use tasks. After 5 January 2027 at 12 pm ET, successful tool calls use tasks from the plan allowance again.",
    ],
    note: "Read 2026-11-30 on Zapier's MCP usage and billing doc. Time-limited: ends 5 January 2027 at 12 pm ET.",
    sourceUrl: "https://docs.zapier.com/mcp/overview/usage",
    sourceKind: "announcement",
    checkedAt: "2026-11-30",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-30",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-11-30",
      field: "features",
      summary:
        "X-watch: Zapier MCP free period recorded. Successful tool calls use 0 tasks from 23 November 2026 12 pm ET until 5 January 2027 12 pm ET, then count against the plan allowance again.",
    },
    { date: "2026-10-30", field: "plans", summary: "Source-verification batch (audit 25): plans read on https://zapier.com/pricing and price facts added with source and date." },
  ],
} satisfies ToolFacts;
