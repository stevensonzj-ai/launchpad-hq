import type { ToolFacts } from "./types";

export default {
  slug: "openrouter",
  lifecycle: "active",
  company: {
    value: "OpenRouter, Inc",
    note: "Footer: © 2026 OpenRouter, Inc",
    sourceUrl: "https://openrouter.ai/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary:
        "25+ free models; free-model rate limits are 50 requests/day, rising to 1,000/day once you've bought at least $10 of credits.",
    },
    sourceUrl: "https://openrouter.ai/pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  plans: {
    value: [
      {
        name: "Standard",
        price: "5.5% fee on credit purchases",
        period: "",
        limits: "Never on individual requests",
      },
      {
        name: "Business",
        price: "8% fee on credit purchases",
        period: "",
        limits: "Never on individual requests",
      },
      {
        name: "BYOK",
        price: "No fee up to $25,000 of list-price inference per month, then 5%",
        period: "",
        limits: "",
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        limits: "",
      },
    ],
    note: 'Fee on credit purchases: "5.5% on Standard and 8% on Business, never on individual requests".',
    sourceUrl: "https://openrouter.ai/pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  platforms: {
    value: ["Web", "API"],
    sourceUrl: "https://openrouter.ai/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  models: {
    value: ["Third-party models (aggregator)"],
    note: "All models are third-party, via an aggregator.",
    sourceUrl: "https://openrouter.ai/models",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  features: {
    value: [
      "OpenRouter's model page lists stealth/tinsel-alpha, a free anonymous stealth model with a 1,048,576-token context for high-volume coding and tool-use tasks, released 2026-12-04 per that page. The page says OpenRouter is not the model's developer or provider and that prompts and completions may be retained by the provider but are not used for training. Stealth/crouton-alpha, noted on this row on 2026-11-05, no longer appears in OpenRouter's public models list as of 2026-12-07. Stealth models can be renamed or removed without notice, so this is not a separate catalog row. https://openrouter.ai/stealth/tinsel-alpha",
      "OpenRouter's 2026-08-19 post says it is joining Stripe. That post says the name, product, mission, roadmap, and existing integrations stay the same, and that the transaction was still subject to customary closing conditions. Checked 2026-11-12: the post does not say the deal has closed. https://openrouter.ai/blog/announcements/openrouter-is-joining-stripe/",
      "The Extractions API is in alpha (announced 2026-11-10). It pulls typed fields out of text, images, and PDFs, and launched with models from Cloudflare, Inception, and ScaleDown. It is a feature of OpenRouter, not a separate catalog row. https://openrouter.ai/blog/announcements/extractions-api/",
    ],
    note: "Tinsel line from https://openrouter.ai/stealth/tinsel-alpha, checked 2026-12-07. The public models list at https://openrouter.ai/api/v1/models no longer includes stealth/crouton-alpha as of that date. Stripe and Extractions lines from OpenRouter's posts, checked 2026-11-12, and were not re-read on 2026-12-07. The Stripe post still describes an unclosed transaction.",
    sourceUrl: "https://openrouter.ai/stealth/tinsel-alpha",
    sourceKind: "announcement",
    checkedAt: "2026-12-07",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-07",
    status: "verified",
    updatedAt: "2026-12-07",
  },
  changelog: [
    {
      date: "2026-12-07",
      field: "features",
      summary:
        "OpenRouter lists stealth/tinsel-alpha, a free anonymous stealth model released 2026-12-04, and stealth/crouton-alpha no longer appears in the public models list.",
    },
    {
      date: "2026-11-14",
      field: "freeTier",
      summary: "Rechecked the official pricing page on 2026-11-14. The recorded prices still match.",
    },
    {
      date: "2026-11-12",
      field: "features",
      summary:
        "X-watch: noted the Extractions API (alpha, 2026-11-10) and the 2026-08-19 Stripe announcement. The Stripe post does not say the deal has closed. Neither item is a new catalog row.",
    },
    { date: "2026-11-05", field: "features", summary: "X-watch: noted the free stealth model stealth/crouton-alpha (may be withdrawn); not a separate catalog row." },
    {
      date: "2026-10-14",
      field: "plans",
      summary: "Credit-purchase fees, BYOK, and Enterprise. All models third-party.",
    },
  ],
} satisfies ToolFacts;
