import type { ToolFacts } from "./types";

const IDEOGRAM_VECTOR_URL = "https://ideogram.ai/models/vector/";
const IDEOGRAM_PRICING_URL = "https://ideogram.ai/pricing";
// Ideogram's own help docs. ideogram.ai/pricing returned 403 to both fetchers on
// 2026-10-26; docs.ideogram.ai/plans-and-pricing/available-plans redirects here.
const IDEOGRAM_PLANS_URL = "https://docs.ideogram.ai/plans-and-billing/available-plans";

export default {
  slug: "ideogram",
  lifecycle: "active",
  freeTier: {
    value: {
      available: false,
      summary:
        "No free plan or free credits for accounts created since Nov 26, 2026 03:30 UTC. Eligible accounts created before that cutoff keep 30 weekly free credits.",
    },
    note: `Pricing page re-read 2026-12-19 at ${IDEOGRAM_PRICING_URL}. New accounts get no free plan. Legacy weekly credits for eligible pre-cutoff accounts remain the 2026-11-23 plans-doc split on ${IDEOGRAM_PLANS_URL} (Google or Apple sign-up; Microsoft and email-and-password accounts get none unless a Google or Apple sign-in with the same verified email is linked later).`,
    sourceUrl: IDEOGRAM_PRICING_URL,
    checkedAt: "2026-12-19",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-19",
    status: "verified",
  },
  plans: {
    value: [
      {
        name: "Pay as you go",
        price: "$10",
        period: "",
        limits: "Credit packs from $10 to $1,000 at 1 cent/credit; unused credits roll over for a year; 1 running + queued generation; no relaxed/slow queue; Ideogram's pricing page and docs disagree on whether generations are private or public",
      },
      {
        name: "Plus",
        price: "$20",
        period: "month",
        limits:
          "$16/month billed yearly ($192 a year); $24 in credits/mo (2,400 priority credits/mo); unlimited Ideogram in the relaxed/slow queue; 8 running + queued generations",
      },
      {
        name: "Pro",
        price: "$60",
        period: "month",
        limits:
          "$48/month billed yearly ($576 a year); $75 in credits/mo (7,500 priority credits/mo); unlimited Ideogram in the relaxed/slow queue; 32 running + queued generations; batch generation; limited custom model training",
      },
      {
        name: "Max",
        price: "$125",
        period: "month",
        limits:
          "$99/month billed yearly ($1,188 a year); $160 in credits/mo (16,000 priority credits/mo); unlimited Ideogram in the relaxed/slow queue; 32 running + queued generations; batch generation; limited custom model training",
      },
      {
        name: "Team pay as you go",
        price: "$10",
        period: "",
        limits: "Credit packs from $10 to $1,000; no subscription or seat fees; one shared team balance; unused credits roll over for a year",
      },
      {
        name: "Team",
        price: "$30",
        period: "user/month",
        limits:
          "$24 per user/month billed yearly ($288 per user a year); $36 in credits/user/mo; unlimited Ideogram in the relaxed queue for every member; at least 2 users",
      },
      { name: "Enterprise", price: "Custom", period: "", limits: "Custom credit amount / custom enterprise contract" },
    ],
    note: "USD before tax, from https://ideogram.ai/pricing (FAQ on that page) as of 2026-12-19. Yearly rates are Plus $16/mo ($192/yr), Pro $48/mo ($576/yr), Max $99/mo ($1,188/yr), Team $24/user/mo ($288/user/yr). The older plans help page still lists yearly Plus $15 / Pro $42 / Team $20. Unused monthly subscription credits don't roll over; unused credit-pack credits roll over for a year. The Basic plan is no longer sold. Plus, Pro, Max, Team, and Enterprise include private generations and full-quality export. Ideogram's pricing page and docs disagree on whether pay-as-you-go credit-pack images are private or public. All listed plans include access to image and video models, MCP/CLI/Batch and all apps, API with credit-based usage, unlimited character consistency, and credit top-ups.",
    sourceUrl: IDEOGRAM_PRICING_URL,
    checkedAt: "2026-12-19",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-19",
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
      date: "2026-12-19",
      field: "freeTier",
      summary:
        "New accounts created since Nov 26, 2026 03:30 UTC get no free plan or free credits. Eligible older accounts keep 30 weekly free credits.",
    },
    {
      date: "2026-12-19",
      field: "plans",
      summary:
        "Pricing page re-read. Pay as you go from $10, Plus $20 or $16/mo yearly, Pro $60 or $48/mo yearly, Max $125 or $99/mo yearly, Team $30/user or $24/user/mo yearly.",
    },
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
