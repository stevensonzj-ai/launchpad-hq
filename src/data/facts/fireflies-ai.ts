import type { ToolFacts } from "./types";

export default {
  slug: "fireflies-ai",
  lifecycle: "active",
  company: {
    value: "Fireflies.ai Corp.",
    note: "Footer: © 2026 Fireflies.ai Corp.",
    sourceUrl: "https://fireflies.ai/pricing",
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
        "$0. Unlimited transcription*, limited AI summaries, 400 mins of storage per team, and 20 AI credits.",
    },
    sourceUrl: "https://fireflies.ai/pricing",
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
        period: "",
        limits:
          "Unlimited transcription*, limited AI summaries, 400 mins of storage per team, 20 AI credits",
      },
      {
        name: "Pro",
        price: "$18",
        period: "seat/month",
        limits: "$10 billed annually",
      },
      {
        name: "Business",
        price: "$29",
        period: "seat/month",
        limits: "$19 annually",
      },
      {
        name: "Enterprise",
        price: "$39",
        period: "seat, annual only",
        limits: "",
      },
    ],
    note: "USD per seat per month except Enterprise, which is annual only. API access is listed as a feature; no separate API price is published.",
    sourceUrl: "https://fireflies.ai/pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  platforms: {
    value: ["Desktop App", "iOS App", "Android App", "Chrome Extension"],
    note: "Joins Zoom, Google Meet and Teams.",
    sourceUrl: "https://fireflies.ai/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  apps: {
    value: {
      ios: "https://apps.apple.com/us/app/fireflies-ai-notetaker/id6463164203",
      android: "https://play.google.com/store/apps/details?id=ai.fireflies.mobile",
    },
    sourceUrl: "https://fireflies.ai/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-11-14",
      field: "freeTier",
      summary: "Rechecked the official pricing page on 2026-11-14. The recorded prices still match.",
    },
    {
      date: "2026-10-14",
      field: "plans",
      summary: "Recorded per-seat USD list prices and store links from the pricing page.",
    },
  ],
} satisfies ToolFacts;
