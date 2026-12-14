import type { ToolFacts } from "./types";

export default {
  slug: "krea",
  lifecycle: "active",
  company: {
    value: "Krea",
    note: "Footer: © 2026 Krea (no legal suffix).",
    sourceUrl: "https://www.krea.ai/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary: "100 units/day, $0/month.",
    },
    sourceUrl: "https://www.krea.ai/pricing",
    checkedAt: "2026-11-20",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  plans: {
    value: [
      {
        name: "Basic",
        price: "$9",
        period: "month",
        limits: "$5/mo billed yearly; 5,000 units/mo",
      },
      {
        name: "Pro",
        price: "$42",
        period: "month",
        limits: "$21/mo billed yearly ($252/year); 20,000 units/mo",
      },
      {
        name: "Max",
        price: "$140",
        period: "month",
        limits: "$42/mo billed yearly ($504/year); 60,000 units/mo",
      },
      {
        name: "Business",
        price: "$200",
        period: "month",
        limits: "$96/mo billed yearly; 80,000 units/mo",
      },
    ],
    note: "USD, read 2026-11-20 on krea.ai/pricing. The lower figure on each card is the yearly price per month (Save compared to monthly). Basic $9*12 minus $5*12 is the $48 the card says you save. The percent-off labels are that yearly difference, and the page does not give them an end date. Business is under For Teams and Enterprises. Per-user status and API prices unpublished.",
    sourceUrl: "https://www.krea.ai/pricing",
    checkedAt: "2026-11-20",
    gatheredBy: "claude-subagent",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  platforms: {
    value: ["Web", "iOS"],
    note: "Browser-verified 2026-10-14: Download iOS is in the navigation. No apps.apple.com URL recorded. iOS also confirmed 2026-12-14: krea.ai/download opens the App Store listing from developer Krea AI (iPhone, iPad).",
    sourceUrl: "https://www.krea.ai/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  models: {
    value: [
      "Nano Banana 3 (third-party)",
      "Nano Banana 2.1 (third-party)",
      "Seedance 2.5 (third-party)",
      "Kling Image 4.0 (third-party)",
      "Krea 3 (in-house)",
    ],
    note: "Examples on the pricing page, read 2026-12-14. Krea 3 is listed there as the in-house model; other in-house models are unpublished.",
    sourceUrl: "https://www.krea.ai/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  features: {
    value: [
      "Krea Motion is live, per Krea's changelog entry dated 27 November 2026: templates, a zoomable canvas, MP4 and keyframe exports, and Edit in Claude for templates. Through the Krea MCP server you can run up to 5 Motion exports at once. The changelog does not say which plans can export.",
      "Kling 4.0 on Krea now outputs native 4K and 10-bit HDR video (same changelog entry).",
      "Claude Opus 4.5 is removed from the Krea Agent (same changelog entry, under Retired).",
    ],
    note: "Read 2026-11-30 on Krea's changelog. A press claim that Motion exports need a paid plan was not found on Krea's changelog, pricing page, or docs index, so it is not recorded.",
    sourceUrl: "https://www.krea.ai/docs/changelog",
    sourceKind: "announcement",
    checkedAt: "2026-11-30",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-30",
    status: "verified",
  },
  usageLimits: {
    value: {
      creditsExpire:
        "Unused units expire at the end of each billing cycle. One-time compute packs are valid for 90 days (added instantly, expire after 90 days).",
      rollover:
        "Basic, Pro and Max: compute units do not roll over. Business and Enterprise: unused compute credits may roll over to the next billing period with customizable rollover periods.",
      commercialUse:
        "Basic, Pro, Max, Business and Enterprise include a commercial license for generated content (marketing, products, client work). Free-plan commercial use: UNCONFIRMED — see report note.",
    },
    sourceUrl: "https://www.krea.ai/pricing",
    note: "FLAG: vendor self-conflict on Free commercial license (pricing page vs FAQ). This Fact stays paid-only (Basic/Pro/Max/Business/Enterprise). Do not state Free commercial terms either way until Krea clarifies.",
    checkedAt: "2026-10-17",
    gatheredBy: "research-analyst",
    verifiedBy: "ra",
    verifiedAt: "2026-10-17",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-14",
      field: "models",
      summary:
        "The pricing page now lists Nano Banana 3, Nano Banana 2.1, Seedance 2.5, Kling Image 4.0 and Krea 3. Nano Banana 2 and Seedance 2.0 are no longer shown. Updated the example list.",
    },
    {
      date: "2026-11-30",
      field: "features",
      summary:
        "X-watch: changelog dated 2026-11-27 read. Krea Motion live (templates, MP4 and keyframe export, Edit in Claude, up to 5 MCP exports at once). Kling 4.0 on Krea outputs native 4K and 10-bit HDR. Claude Opus 4.5 removed from the Agent. Paid-plan export claim not confirmed, not recorded.",
    },
    {
      date: "2026-11-20",
      field: "plans",
      summary:
        "Pricing page re-read: Basic stays $9/mo or $5/mo yearly. Pro is $42/mo or $21/mo yearly. Max is $140/mo or $42/mo yearly. Business stays $200/mo and is $96/mo yearly. The percent-off labels are the yearly price versus monthly.",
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
        "RA: Business is 80k units/month under For Teams and Enterprises. Models labeled third-party. Per-user unpublished.",
    },
    {
      date: "2026-10-17",
      field: "usageLimits",
      summary:
        "Basic added to commercial license coverage and to no-rollover wording per Krea pricing FAQ re-check 2026-10-17; no prices changed; Free commercial use still unconfirmed.",
    },
  ],
} satisfies ToolFacts;
