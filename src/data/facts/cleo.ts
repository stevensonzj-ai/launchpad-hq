import type { ToolFacts } from "./types";

export default {
  slug: "cleo",
  lifecycle: "active",
  company: {
    value: "Cleo AI Ltd.",
    note: "Footer: © Cleo AI Ltd. 2026. All Rights Reserved.",
    sourceUrl: "https://web.meetcleo.com/products/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  plans: {
    value: [
      {
        name: "Plus",
        price: "$5.99",
        period: "month",
        limits: "Cash advances up to $250, subject to eligibility",
      },
      {
        name: "Pro",
        price: "$8.99",
        period: "month",
        limits: "Cash advances up to $250, subject to eligibility",
      },
      {
        name: "Builder",
        price: "$14.99",
        period: "month",
        limits: "Cash advances up to $500, subject to eligibility",
      },
    ],
    note: "USD per month. There is no free plan. “Without subscribing” refers only to requesting a cash advance, not a free tier. Express fees $4.49–$14.99. Builder $14.99/mo is browser-verified 2026-10-14 on web.meetcleo.com/products/pricing (Plus $5.99 and Pro $8.99 also shown there).",
    sourceUrl: "https://web.meetcleo.com/products/pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  platforms: {
    value: ["iOS", "Android"],
    note: "The pricing page does not name the platforms. Confirmed on 2026-12-14 from the App Store listing (this source) and the Google Play listing (https://play.google.com/store/apps/details?id=com.meetcleo.cleo).",
    sourceUrl: "https://apps.apple.com/us/app/cleo-ai-budget-cash-advance/id1447274646",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  apps: {
    value: {
      ios: "https://apps.apple.com/us/app/cleo-ai-budget-cash-advance/id1447274646",
      android: "https://play.google.com/store/apps/details?id=com.meetcleo.cleo",
    },
    note: "Direct store URLs on the pricing page. A cleo.onelink.me redirect on the page is omitted.",
    sourceUrl: "https://web.meetcleo.com/products/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-11-14",
      field: "plans",
      summary: "Rechecked the official pricing page on 2026-11-14. The recorded prices still match.",
    },
    {
      date: "2026-10-14",
      field: "freeTier",
      summary:
        "RA: no free plan. Removed freeTier. “Without subscribing” refers only to the cash advance.",
    },
  ],
} satisfies ToolFacts;
