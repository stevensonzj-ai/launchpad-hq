import type { ToolFacts } from "./types";

export default {
  slug: "grok",
  lifecycle: "active",
  company: {
    value: "SpaceX Super Intelligence LLC",
    note: 'Footer on x.ai/grok: "© 2026 SpaceX Super Intelligence LLC". The pages and the App Store listing also call the company SpaceXSI.',
    sourceUrl: "https://x.ai/grok",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  platforms: {
    value: ["Web", "iOS", "Android", "Grok on X"],
    sourceUrl: "https://x.ai/grok",
    checkedAt: "2026-10-14",
    gatheredBy: "research-analyst",
    verifiedBy: "ra",
    verifiedAt: "2026-10-14",
    status: "verified",
  },
  apps: {
    value: {
      ios: "https://apps.apple.com/app/grok/id6670324846",
      android: "https://play.google.com/store/apps/details?id=ai.x.grok",
    },
    sourceUrl: "https://x.ai/grok",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  models: {
    value: ["grok-5-beta", "grok-4.7"],
    label: "Flagship API model",
    note: "grok-5-beta is Grok 5 in beta (576k context). API access is limited to selected enterprise teams during the beta. grok-4.7 stays listed (500k context). Consumer app availability and plans for Grok 5 are not confirmed.",
    sourceUrl: "https://x.ai/docs/developers/models.md",
    checkedAt: "2027-01-01",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2027-01-01",
    status: "verified",
  },
  apiPricing: {
    value:
      "grok-5-beta list price, per 1M tokens, prompts under 256k: $2 input, $6 output, $0.20 cached input. For prompts at or above 256k tokens, the whole request is $4 input and $12 output list ($0.40 cached input). During the beta, promotional pricing is 50% off list: $1.00 input, $3.00 output, and $0.10 cached input under 256k; $2.00 input, $6.00 output, and $0.20 cached input at or above 256k. No calendar end date is stated for the discount. API access is limited to selected enterprise teams during the beta. grok-4.7 remains $2 input / $6 output per 1M under 200k prompt tokens.",
    note: "List prices are stored so the beta discount is not recorded as the standing rate. SpaceXSI announced Grok 5 in beta on Dec 31, 2026 (https://spacexsi.com/news/grok-5; same announcement at https://x.ai/news/grok-5). Rates and the beta-access limit were read on https://x.ai/docs/developers/models.md and https://x.ai/docs/developers/models/grok-5-beta.md. Consumer app availability and plans for Grok 5 are not confirmed.",
    sourceUrl: "https://x.ai/docs/developers/models.md",
    sourceKind: "announcement",
    checkedAt: "2027-01-01",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2027-01-01",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary: "limited, exact limit not published",
    },
    sourceUrl: "https://docs.x.ai/x-subscription/pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  plans: {
    value: [
      {
        name: "Free",
        price: "$0",
        period: "month",
        limits: "limited, exact limit not published",
      },
      {
        name: "Plus",
        price: "$8",
        period: "month",
        limits: "$80/yr, base usage",
      },
      {
        name: "Premium",
        price: "$30",
        period: "month",
        limits: "$300/yr, 4x",
      },
      {
        name: "Super",
        price: "$100",
        period: "month",
        limits: "$1,000/yr, 15x",
      },
      {
        name: "Ultra",
        price: "$200",
        period: "month",
        limits: "$2,000/yr, 50x",
      },
    ],
    sourceUrl: "https://docs.x.ai/x-subscription/pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  changelog: [
    {
      date: "2027-01-01",
      field: "models",
      summary:
        "Catalog watch: SpaceXSI announced Grok 5 in beta on Dec 31, 2026 (grok-5-beta, 576k context). grok-4.7 stays listed. API access is limited to selected enterprise teams during the beta. Consumer app availability and plans for Grok 5 are not confirmed.",
    },
    {
      date: "2027-01-01",
      field: "apiPricing",
      summary:
        "Catalog watch: grok-5-beta list price is $2 input, $6 output, and $0.20 cached input per 1M tokens for prompts under 256k. During the beta it is 50% off, at $1, $3, and $0.10. No calendar end date is stated for the discount.",
    },
    {
      date: "2026-12-14",
      field: "company",
      summary:
        "The x.ai/grok footer now reads © 2026 SpaceX Super Intelligence LLC. Replaced SpaceXAI with that name.",
    },
    {
      date: "2026-11-14",
      field: "freeTier",
      summary: "Rechecked the official pricing page on 2026-11-14. The recorded prices still match.",
    },
    {
      date: "2026-10-14",
      field: "plans",
      summary:
        "Paid path is The X Subscription Plus, Premium, Super, and Ultra. Removed the retired paid-path label.",
    },
    {
      date: "2026-10-14",
      field: "models",
      summary: "Added company, platforms, store links, and grok-4.7 as the flagship API model. Left subscription plans unchanged.",
    },
  ],
} satisfies ToolFacts;
