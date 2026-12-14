import type { ToolFacts } from "./types";

export default {
  slug: "sarvam-ai",
  lifecycle: "active",
  company: {
    value: "Axonwise Private Limited",
    note: "Footer: © 2026 Axonwise Private Limited. The page does not say how Sarvam and Axonwise are related.",
    sourceUrl: "https://www.sarvam.ai/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary: "₹100 of free credits on signup. Credits do not expire, and there is no monthly commitment.",
    },
    sourceUrl: "https://www.sarvam.ai/api-pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  apiPricing: {
    value:
      "INR. Signup includes ₹100 of free credits; credits do not expire. Plan fees: pay as you go ₹0/month, Pro ₹9,999/month, Growth ₹49,999/month, Business ₹1,99,999/month, Enterprise custom. Bulbul V4 Flash text-to-speech: ₹2.00 / ₹1.85 / ₹1.70 / ₹1.60 per 1,000 characters (pay as you go / Pro / Growth / Business). Bulbul V3: ₹3.00 / ₹2.85 / ₹2.70 / ₹2.60 per 1,000 characters. Speech-to-text real-time and batch: ₹0.49 / ₹0.45 / ₹0.41 / ₹0.38 per minute; batch with diarization ₹0.59 / ₹0.54 / ₹0.50 / ₹0.47 per minute. Sarvam 105B: introductory pricing ₹10.00 / ₹0.25 / ₹25.00 per 1M tokens (input / cached input / output). The pricing page labels this introductory pricing and does not state an end date or a regular price. Voice agents as low as ₹3 a minute.",
    note: "No USD conversion. Rates are pay as you go, then Pro, Growth, and Business. Third-party LLMs on the same page are not listed under models. Sarvam 105B is labeled introductory pricing, with no stated end date and no regular price (re-read 2026-12-14).",
    sourceUrl: "https://www.sarvam.ai/api-pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
    updatedAt: "2026-12-14",
  },
  platforms: {
    value: ["API", "Cloud platform"],
    note: "Consumer apps unpublished.",
    sourceUrl: "https://www.sarvam.ai/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  models: {
    value: [
      "Sarvam 105B (in-house)",
      "Bulbul V4 Flash (in-house, text-to-speech)",
      "Bulbul V3 (in-house, text-to-speech)",
    ],
    note: "Sarvam 105B, Bulbul V4 Flash, and Bulbul V3 are named on /api-pricing, read 2026-12-14. Saaras V4 was named on the homepage on 2026-10-14 but is not on the homepage or /api-pricing now, so it was removed. The pricing page lists speech-to-text without a model name.",
    sourceUrl: "https://www.sarvam.ai/api-pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-14",
      field: "apiPricing",
      summary:
        "Sarvam 105B is introductory pricing at ₹10.00 / ₹0.25 / ₹25.00 per 1M tokens (input / cached input / output). The page states no end date and no regular price.",
    },
    {
      date: "2026-12-14",
      field: "models",
      summary:
        "Removed Saaras V4. Neither the homepage nor /api-pricing names it any more. Sarvam 105B, Bulbul V4 Flash and Bulbul V3 are still named on /api-pricing.",
    },
    {
      date: "2026-11-14",
      field: "plans",
      summary: "Signup credits are ₹100. Bulbul and speech-to-text rates now list Pro and a lower Business tier.",
    },
    {
      date: "2026-10-14",
      field: "apiPricing",
      summary:
        "RA: models sourceUrl is https://www.sarvam.ai/api-pricing for Sarvam 105B and Bulbul. Third-party LLMs noted on apiPricing, not in models.",
    },
  ],
} satisfies ToolFacts;
