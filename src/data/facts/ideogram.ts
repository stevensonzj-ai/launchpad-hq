import type { ToolFacts } from "./types";

const IDEOGRAM_VECTOR_URL = "https://ideogram.ai/models/vector/";
// Ideogram's own help docs. ideogram.ai/pricing returned 403 to both fetchers on
// 2026-10-26; docs.ideogram.ai/plans-and-pricing/available-plans redirects here.
const IDEOGRAM_PLANS_URL = "https://docs.ideogram.ai/plans-and-billing/available-plans";

export default {
  slug: "ideogram",
  lifecycle: "active",
  freeTier: {
    value: {
      available: true,
      summary:
        "30 credits a week for accounts that signed up with Google or Apple (Microsoft and email-and-password accounts get no free credits, unless you later link a Google or Apple sign-in that uses the same verified email). Credits reset every Saturday at 00:00 UTC. Everything generated on the free plan is public.",
    },
    note: "Plans doc re-read 2026-11-23. The same split is on https://docs.ideogram.ai/get-started/signup-and-registration and https://docs.ideogram.ai/help/frequently-asked-questions. The ideogram.ai/pricing FAQ still says weekly credits for Google, Apple, or Microsoft, and the amount may vary. The plans doc is the verified wording. The quick-start doc contradicts itself on Microsoft.",
    sourceUrl: IDEOGRAM_PLANS_URL,
    checkedAt: "2026-11-23",
    gatheredBy: "claude",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-23",
    status: "verified",
  },
  plans: {
    value: [
      { name: "Free", price: "$0", period: "month", limits: "30 credits a week" },
      { name: "Plus", price: "$20", period: "month", limits: "$15/month billed yearly ($180 a year); 2,400 credits a month" },
      { name: "Pro", price: "$60", period: "month", limits: "$42/month billed yearly ($504 a year); 7,500 credits a month" },
      {
        name: "Team",
        price: "$30",
        period: "user/month",
        limits: "$20 per user/month billed yearly ($240 per user a year); 3,600 credits per user; at least 2 users",
      },
      { name: "Enterprise", price: "Custom", period: "", limits: "" },
    ],
    note: "USD before tax, from Ideogram's help docs (page marked \"Last verified: October 15, 2026\"), as of 2026-10-26. Unused monthly credits don't roll over. The Basic plan is no longer sold.",
    sourceUrl: IDEOGRAM_PLANS_URL,
    checkedAt: "2026-11-20",
    gatheredBy: "claude",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  apiPricing: {
    value:
      "Ideogram Vector API (ideogram-vector-1), USD per SVG. Text to vector: Low $0.13; Medium $0.16; High $0.20 from a prompt alone, $0.32 with reference images (Low and Medium cost the same with references). Image to vector (vectorize an image): $0.10 per image.",
    note: "Vector prices only, from the Ideogram Vector model page.",
    sourceUrl: IDEOGRAM_VECTOR_URL,
    sourceKind: "product-page",
    checkedAt: "2026-11-20",
    gatheredBy: "claude",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  features: {
    value: [
      "Ideogram Vector makes scalable, editable SVG files, either from a text prompt or by converting an existing image (as of 2026-10-26).",
      "Ideogram's Illustrator page and its Adobe Exchange listing (version 0.0.1, published 2026-11-30) say the free plugin works in Adobe Illustrator 2022 (version 26.0) or later on macOS and Windows, needs an Ideogram account but no API key, and offers image generation (Ideogram 4.5, 4.0, or 3.0), Generate Vector, Vectorizer (image to SVG paths), and Precise Edit, each of which uses credits from the Ideogram workspace chosen at sign-in, and Ideogram says it builds and supports the plugin and that it is not an Adobe product.",
    ],
    note: "Illustrator plugin checked 2026-12-07 at https://ideogram.ai/features/adobe-illustrator/ and https://exchange.adobe.com/apps/cc/206258/ideogram-plugin-for-adobe-illustrator. The Vector line was checked 2026-10-26 and was not re-read on 2026-12-07.",
    sourceUrl: "https://ideogram.ai/features/adobe-illustrator/",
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
        "Ideogram's free Illustrator plugin (Adobe Exchange listing version 0.0.1, published 2026-11-30) uses workspace credits and is not an Adobe product.",
    },
    {
      date: "2026-11-23",
      field: "freeTier",
      summary:
        "Plans doc re-read. Free weekly credits stay limited to Google or Apple sign-up. Microsoft and email-and-password accounts get none unless a Google or Apple sign-in with the same verified email is linked later. The pricing FAQ still names Microsoft.",
    },
    {
      date: "2026-10-26",
      field: "plans",
      summary: "Added the free tier (30 credits a week) and Free/Plus/Pro/Team/Enterprise subscription prices from Ideogram's plans help page.",
    },
    {
      date: "2026-10-26",
      field: "features",
      summary: "Added Ideogram Vector (editable SVG output) and its API prices from the Vector model page.",
    },
  ],
} satisfies ToolFacts;
