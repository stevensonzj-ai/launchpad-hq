import type { ToolFacts } from "./types";

const BLOG_URL = "https://fish.audio/blog/fish-audio-s3-pro/";
const DOCS_URL = "https://docs.fish.audio/developer-guide/models-pricing/models/s3-pro";
const API_PRICING_URL = "https://docs.fish.audio/developer-guide/models-pricing/pricing-and-rate-limits";
const PLAN_URL = "https://fish.audio/plan/";
const PRIVACY_URL = "https://fish.audio/privacy";
const CHECKED_AT = "2026-12-03";

const provenance = {
  checkedAt: CHECKED_AT,
  gatheredBy: "cursor",
  verifiedBy: "cursor-recheck",
  verifiedAt: CHECKED_AT,
  status: "verified" as const,
};

/**
 * Fish Audio. New catalog row, Voice & Speech (the category that holds
 * ElevenLabs and Speechify). Pages re-read 2026-12-03.
 * Consumer prices are the English plan page only. Regular annual prices are
 * Plus $132/yr and Pro $900/yr. The Black Friday first-year annual discount
 * ends Dec 4, 2026, 11:59 PM PT.
 */
export default {
  slug: "fish-audio",
  lifecycle: "active",
  officialUrl: {
    value: "https://fish.audio/",
    sourceUrl: BLOG_URL,
    sourceKind: "announcement",
    ...provenance,
  },
  displayName: {
    value: "Fish Audio",
    sourceUrl: BLOG_URL,
    sourceKind: "announcement",
    ...provenance,
  },
  company: {
    value: "Fish Audio",
    note: "The plan page footer says © 2026 Hanabi AI Inc. The privacy policy (effective August 28, 2024) does not print that name. Its contact block lists 1111B S Governors Ave STE 48109, Dover, DE 19904, United States, and support@fish.audio.",
    sourceUrl: PRIVACY_URL,
    ...provenance,
  },
  verdict: {
    value:
      "Fish Audio is a text-to-speech app and API. The Dec 2, 2026 post says S3 Pro (s3-pro) is $15.00 per million UTF-8 bytes, and that s3-pro-free is the same model at no cost without the latency and guarantee features. The docs say s3-pro-free is $0 under fair-use limits and that low latency is not available on it.",
    sourceUrl: BLOG_URL,
    sourceKind: "announcement",
    ...provenance,
  },
  freeTier: {
    value: {
      available: true,
      summary:
        "The English plan page lists a free tier at $0 a month with 8,000 credits a month. The API model s3-pro-free is $0 under fair-use limits. The docs do not publish an end date for that free model.",
    },
    note: "Fair-use limits are the vendor's words. No numeric cap for s3-pro-free was on the model card. The plan page's free tier is a separate monthly credit allowance.",
    sourceUrl: DOCS_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  plans: {
    value: [
      {
        name: "Free",
        price: "$0",
        period: "month",
        limits:
          "8,000 credits monthly, up to 7 minutes of generation, up to 500 characters per generation, and 3 public voice slots. The free card strikes through Commercial use. The FAQ says free-plan output is personal and non-commercial only.",
      },
      {
        name: "Plus",
        price: "$15",
        period: "month",
        limits:
          "250,000 credits monthly and up to 15,000 characters per generation. Regular annual price is $132 a year. Black Friday is 50% off the first year of annual plans, $66, and ends Dec 4, 2026, 11:59 PM PT.",
      },
      {
        name: "Pro",
        price: "$100",
        period: "month",
        limits:
          "2,000,000 credits monthly, up to 1,620 minutes, 3 team seats, up to 30,000 characters per generation, and a 7-day money-back line. Regular annual price is $900 a year. Black Friday is 50% off the first year of annual plans, $450, and ends Dec 4, 2026, 11:59 PM PT.",
      },
      {
        name: "API pay as you go",
        price: "$0",
        period: "month",
        limits: "5 concurrent requests. The monthly fee is $0. TTS usage is still billed per model.",
      },
      {
        name: "API Starter",
        price: "$20",
        period: "month",
        limits: "10 concurrent requests. The monthly fee becomes subscription credit of the same amount.",
      },
      {
        name: "API Growth",
        price: "$100",
        period: "month",
        limits: "15 concurrent requests.",
      },
      {
        name: "API Scale",
        price: "$500",
        period: "month",
        limits: "50 concurrent requests.",
      },
    ],
    note: "Consumer rows are https://fish.audio/plan/ re-read on 2026-12-03. Regular annual prices are Plus $132 and Pro $900. The page copy is \"Get 50% off your first year on annual plans\" and \"Black Friday: 50% off your first year on annual plans,\" with ends_at 2026-12-05T07:59:00Z (Dec 4, 2026, 11:59 PM PT). That sale is Plus $66 and Pro $450 for the first year. API concurrency rows are the docs pricing page the same day. The plan FAQ says the API is billed separately and does not require a subscription.",
    sourceUrl: PLAN_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  apiPricing: {
    value:
      "s3-pro is $15.00 per million UTF-8 bytes. s3-pro-free is $0 under fair-use limits, for testing, prototyping, and development. The docs say latency low is not available on s3-pro-free. No end date is published for that free model. The Dec 2, 2026 post says the same model is in Text to Speech on fish.audio, in the Fish Audio app, and in the API.",
    sourceUrl: API_PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  models: {
    value: [
      "s3-pro. The model card says 68 languages, and that the question Is S3 Pro open-weight? is answered No. The Dec 2, 2026 post says server-side time to first audio is about 40 ms with latency set to low, and about 60 ms on the default balanced setting.",
    ],
    note: "Both latency figures are Fish Audio's own measurement at its inference service, one request at a time, excluding network time.",
    sourceUrl: DOCS_URL,
    ...provenance,
  },
  features: {
    value: [
      "Fish Audio says S3 Pro is not open-weight. It is available through the Fish Audio API.",
      "The model card says s3-pro-free is the same model at $0 under fair-use limits, and that low latency is not available on the free model.",
    ],
    sourceUrl: DOCS_URL,
    ...provenance,
  },
  privacy: {
    value: {
      retention:
        "The privacy policy, effective August 28, 2024, describes account, content, and payment data and lists a Dover, Delaware mailing address. It does not state a country where audio requests are stored.",
      policyUrl: PRIVACY_URL,
    },
    note: "The S3 Pro docs say zero-data-retention guarantees are available for s3-pro under an enterprise agreement, and that those guarantees do not apply to s3-pro-free.",
    sourceUrl: PRIVACY_URL,
    ...provenance,
  },
  usageLimits: {
    value: {
      commercialUse:
        "The free card lists Commercial use and strikes it through. The FAQ on the same page says premium subscribers can use verified voices they own for commercial purposes, and that free-plan users can only use generated content for personal, non-commercial projects. Those two lines conflict if the struck-through bullet is read as a feature. This file does not treat the free tier as commercial use.",
      other: [
        "s3-pro is $15.00 per million UTF-8 bytes. s3-pro-free is $0 under fair-use limits, with no end date published.",
        "Low latency is not available on s3-pro-free.",
        "68 languages, in four tiers, on the model card.",
      ],
    },
    sourceUrl: DOCS_URL,
    ...provenance,
  },
  changelog: [
    {
      date: CHECKED_AT,
      field: "apiPricing",
      summary:
        "First fact file. s3-pro is $15.00 per million UTF-8 bytes. s3-pro-free is $0 under fair-use limits, with no end date. The English plan page lists a $0 tier.",
      updatesSummary: "First Fish Audio rates. Free model has no end date.",
    },
  ],
} satisfies ToolFacts;
