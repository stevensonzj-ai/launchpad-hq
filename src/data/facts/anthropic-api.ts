import type { ToolFacts } from "./types";

export default {
  slug: "anthropic-api",
  lifecycle: "active",
  company: {
    value: "Anthropic PBC",
    note: "© 2026 Anthropic PBC. anthropic.com/pricing redirects to claude.com/pricing.",
    sourceUrl: "https://claude.com/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  freeTier: {
    value: {
      available: false,
      summary:
        "No ongoing free API tier: you pay per token used. Anthropic's pricing docs say new users receive a small amount of free credits to test the API. The free Claude chat plan is a separate product (see the Claude listing).",
    },
    note: "Free-credits line from the pricing FAQ (\"Are there free tiers or trials?\") on platform.claude.com, as of 2026-10-26. claude.com/pricing lists no monthly API credits on the Free consumer plan.",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-11-20",
    gatheredBy: "claude-recheck",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  plans: {
    value: [
      { name: "Claude Haiku 5.5", price: "$0.10 input / $0.50 output per million tokens", period: "", limits: "For prompts up to 100,000 tokens. Prompts over 100,000 tokens: $0.50 input / $2.50 output per million tokens" },
      { name: "Claude Sonnet 5.6", price: "$2 input / $10 output per million tokens", period: "", limits: "API ID claude-sonnet-5-6. 1M context. Same per-token price as Sonnet 5.5" },
      { name: "Claude Sonnet 5.5", price: "$2 input / $10 output per million tokens", period: "", limits: "" },
      { name: "Claude Opus 5.6", price: "$4 input / $20 output per million tokens", period: "", limits: "API ID claude-opus-5-6. 1M context. Same per-token price as Opus 5.5" },
      { name: "Claude Opus 5.5", price: "$4 input / $20 output per million tokens", period: "", limits: "Fast mode is 2x standard pricing" },
      { name: "Claude Fable 5.2", price: "$8 input / $40 output per million tokens", period: "", limits: "Optional fast mode: $16 input / $80 output per million tokens, on Claude Code, the Claude Platform, Claude Models on Google Cloud, and Microsoft Foundry (Anthropic hosted)" },
      { name: "Claude Mythos 5.2", price: "$8 input / $40 output per million tokens", period: "", limits: "Same underlying model as Fable 5.2. Access is through the Life Sciences and Cyber Verification Programs. Fast mode for Mythos is only for organizations in those programs" },
    ],
    note: "Opus 5.6 and Sonnet 5.6 rates, API IDs, and 1M context were read on 2026-12-28 on the official API pricing page and the models overview. Anthropic's 2026-12-21 launch post says both models launched at the same per-token prices as 5.5. Haiku 5.5, Fable 5.2, and Mythos 5.2 rates were last re-read on 2026-12-14. Consumer Claude plans belong to the Claude listing, not this one.",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
  },
  apiPricing: {
    value:
      "USD per million tokens, input / output. Claude Fable 5.2: $8 / $40. Claude Mythos 5.2: $8 / $40. Claude Opus 5.6: $4 / $20. Claude Opus 5.5: $4 / $20. Claude Sonnet 5.6: $2 / $10. Claude Sonnet 5.5: $2 / $10. Claude Haiku 5.5: $0.10 / $0.50 for prompts up to 100,000 tokens; $0.50 / $2.50 for prompts over 100,000 tokens. Fable 5.2 and Mythos 5.2 optional fast mode: $16 / $80.",
    note: "Opus 5.6 ($4 / $20) and Sonnet 5.6 ($2 / $10) were read on 2026-12-28 on platform.claude.com/docs/en/about-claude/pricing, at the same per-token prices as 5.5. Haiku 5.5, Fable 5.2, and Mythos 5.2 rates were last re-read on 2026-12-14.",
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
  },
  platforms: {
    value: ["API", "Web", "Desktop", "Mobile"],
    note: "API; Claude chat on web, desktop and mobile.",
    sourceUrl: "https://claude.com/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  models: {
    value: [
      "Claude Fable 5.2 (in-house)",
      "Claude Mythos 5.2 (in-house; Life Sciences and Cyber Verification Programs)",
      "Claude Opus 5.6 (in-house)",
      "Claude Sonnet 5.6 (in-house)",
      "Claude Opus 5.5 (in-house)",
      "Claude Sonnet 5.5 (in-house)",
      "Claude Haiku 5.5 (in-house)",
    ],
    note: "Opus 5.6 (claude-opus-5-6) and Sonnet 5.6 (claude-sonnet-5-6) were read on 2026-12-28 on the models overview and Anthropic's 2026-12-21 launch post. Fable 5.2 and Mythos 5.2 remain from the 2026-11-09 launch post. Opus 5.5, Sonnet 5.5, and Haiku 5.5 remain listed.",
    sourceUrl: "https://platform.claude.com/docs/en/models/overview",
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
  },
  features: {
    value: [
      "Claude Models on Google Cloud (Anthropic managed) is generally available as of 2026-10-22: Anthropic operates the service and acts as the data processor, billing goes on a single Google Cloud invoice, and usage draws down an existing Google Cloud commitment. Source for this item: https://claude.com/resources/articles/claude-models-on-google-cloud-anthropic-managed",
      "Claude Fable 5.2 (released 2026-11-09, API id claude-fable-5-2) is on the Claude Platform, AWS, Google Cloud, and Microsoft Azure. Claude Mythos 5.2 is the same underlying model, with access through the Life Sciences and Cyber Verification Programs.",
      "Claude Opus 5.6 (API ID claude-opus-5-6) and Claude Sonnet 5.6 (API ID claude-sonnet-5-6, 1M context) launched on 2026-12-21 at the same per-token prices as Opus 5.5 and Sonnet 5.5: Opus 5.6 $4 input / $20 output per million tokens, Sonnet 5.6 $2 / $10. Source for this item: https://www.anthropic.com/news/claude-opus-5-6",
    ],
    note: "The Opus 5.6 and Sonnet 5.6 line is from Anthropic's 2026-12-21 launch post, the Sonnet 5.6 page, and the API pricing page, checked 2026-12-28. The Google Cloud line and the Fable 5.2 / Mythos 5.2 line were not re-read on 2026-12-28.",
    sourceUrl: "https://www.anthropic.com/news/claude-opus-5-6",
    sourceKind: "announcement",
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-28",
      field: "plans",
      summary:
        "Catalog watch: Opus 5.6 ($4 / $20) and Sonnet 5.6 ($2 / $10, API ID claude-sonnet-5-6, 1M context) launched 2026-12-21 at the same per-token prices as 5.5. 5.5 rates kept.",
    },
    {
      date: "2026-11-12",
      field: "plans",
      summary:
        "X-watch: Fable 5.2 and Mythos 5.2 are $8 input / $40 output per 1M tokens on the 2026-11-09 launch post (fast mode $16 / $80). Mythos access is through the Life Sciences and Cyber Verification Programs. Fable 5.1's continued price was not restated.",
    },
    {
      date: "2026-10-26",
      field: "freeTier",
      summary: "Free tier now notes the small amount of free credits new API users receive, per Anthropic's pricing docs.",
    },
    {
      date: "2026-10-26",
      field: "features",
      summary: "Added Claude Models on Google Cloud (Anthropic managed), generally available 2026-10-22, as a place to run Claude.",
    },
    {
      date: "2026-10-25",
      field: "plans",
      summary: "Re-checked every API price against the model pricing table on platform.claude.com/docs/en/about-claude/pricing; values unchanged, Haiku 5.5 tier wording now matches the docs (prompts up to / over 100,000 tokens).",
    },
    {
      date: "2026-10-25",
      field: "plans",
      summary: "Replaced consumer Claude plans (wrong listing) with per-token API prices from the API section of claude.com/pricing; no free API tier.",
    },
    {
      date: "2026-10-14",
      field: "apiPricing",
      summary:
        "RA: added Batch API: 50% off. No cache or multiplier details. Consumer plans from claude.com/pricing.",
    },
  ],
} satisfies ToolFacts;
