import type { ToolFacts } from "./types";

export default {
  slug: "claude-code",
  lifecycle: "active",
  features: {
    value: [
      "Auto mode is the default for new Claude Code sessions on Pro, Max and Team plans. Anthropic announced the switch on 2026-08-07 for new sessions starting 2026-08-14. A classifier reviews each tool call: safe actions go ahead, risky ones (irreversible, destructive or aimed outside your environment) are blocked. Shift+Tab in the CLI, or the mode menu in the desktop app, switches modes.",
      "Auto mode stays opt-in for Claude Enterprise, the Claude API and cloud platforms for now (as of 2026-10-26).",
      "Claude Ship is a set of agents for GitHub pull requests: Code Review, PR Steward, and Claude Approvals. Anthropic's docs, read 2026-11-30, say it is for organizations on Team and Enterprise plans. Code Review is generally available; PR Steward and Claude Approvals are in public beta. Each agent is billed on token usage through the organization's usage credits, separately from the plan's included usage. The agents are not available to organizations with Zero Data Retention, the HIPAA configuration, or customer-managed encryption keys.",
    ],
    sourceUrl: "https://code.claude.com/docs/en/claude-ship",
    sourceKind: "announcement",
    note: "Claude Ship was read 2026-11-30 at https://code.claude.com/docs/en/claude-ship, https://code.claude.com/docs/en/pr-steward, https://code.claude.com/docs/en/approvals, and https://code.claude.com/docs/en/approvals-setup. The auto-mode bullets come from https://claude.com/resources/articles/auto-mode-default-in-claude-code, checked 2026-10-26, and were not re-read.",
    checkedAt: "2026-11-30",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-30",
    status: "verified",
  },
  plans: {
    value: [
      { name: "Pro", price: "$20", period: "month", limits: "Includes Claude Code; $17/month billed annually ($200 up front)" },
      { name: "Max", price: "$100", period: "month", limits: "Includes Claude Code" },
      { name: "Ultra", price: "$200", period: "month", limits: "Includes Claude Code" },
      { name: "Team standard seat", price: "$25", period: "seat_month", limits: "$20/seat/month billed annually" },
      { name: "Team premium seat", price: "$125", period: "seat_month", limits: "$100/seat/month billed annually" },
    ],
    note: "USD. Claude Code is not included on the Free plan. As of 2026-10-30.",
    sourceUrl: "https://claude.com/pricing",
    sourceKind: "plans-page",
    checkedAt: "2026-11-20",
    gatheredBy: "claude-sonnet",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-11-30",
      field: "features",
      summary:
        "X-watch: Claude Ship (Code Review GA; PR Steward and Claude Approvals public beta) added from Anthropic's docs. Team and Enterprise plans only, billed through usage credits. Not available with ZDR, HIPAA configuration, or customer-managed keys.",
    },
    { date: "2026-10-30", field: "plans", summary: "Source-verification batch (audit 25): plans read on https://claude.com/pricing and price facts added with source and date." },
    {
      date: "2026-10-26",
      field: "features",
      summary: "Added the auto-mode default (new sessions on Pro, Max and Team from 2026-08-14) from Anthropic's article.",
    },
  ],
} satisfies ToolFacts;
