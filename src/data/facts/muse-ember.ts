import type { ToolFacts } from "./types";

const POST_URL = "https://dev.meta.ai/resources/blog/build-with-muse-ember";
const PRICING_URL = "https://dev.meta.ai/docs/pricing-rate-limits";

/**
 * Muse Ember (new catalog row, X-watch 2026-11-12).
 * Gathered 2026-11-12 from Meta's launch post. Prices and the free window
 * were re-read 2026-12-10 on Meta's Model API pricing page.
 *
 * Pricing is the `apiPricing` block below. Muse Ember 1.0's $0.10 / $0.50
 * rate is only the tier for prompts up to 200,000 input tokens. Muse Ember
 * 1.1 is a flat rate at any context length. `freeTier.available` stays false:
 * the 1.1 Model API window is time-limited, not an ongoing free API tier.
 */
export default {
  slug: "muse-ember",
  lifecycle: "active",
  officialUrl: {
    value: POST_URL,
    note: "Launch post, which includes the API price, the model id muse-ember-1.0, and the OpenAI-compatible base URL https://api.meta.ai/v1. API keys are created at dev.meta.ai.",
    sourceUrl: POST_URL,
    checkedAt: "2026-11-12",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-12",
    status: "verified",
  },
  company: {
    value: "Meta",
    sourceUrl: POST_URL,
    checkedAt: "2026-11-12",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-12",
    status: "verified",
  },
  freeTier: {
    value: {
      available: false,
      summary:
        "Muse Ember 1.1 (muse-ember-1.1) is free on Meta Model API from December 8 until 11:59pm PT on December 15, 2026, rate limited to 150 requests/min and 3,000,000 tokens/min; after that end date, paid per-token rates apply. No ongoing free API tier is listed. Included in all Muse Code subscription plans (plan prices not stated on that page).",
    },
    note: "Meta's Model API pricing page, checked 2026-12-10. available stays false because the page lists a dated promo window, not an ongoing free API tier.",
    sourceUrl: PRICING_URL,
    checkedAt: "2026-12-10",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-10",
    status: "verified",
    updatedAt: "2026-12-10",
  },
  apiPricing: {
    value:
      "Muse Ember 1.1 (muse-ember-1.1), per 1M tokens at any context length: $0.07 input, $0.35 output, and $0.002 cached input (free on Model API until 11:59pm PT on December 15, 2026, then those rates apply). Muse Ember 1.0 (muse-ember-1.0), per 1M tokens: $0.10 input and $0.50 output for up to 200,000 input tokens, and $0.30 input and $1.50 output when the prompt is above 200,000 input tokens, with cached input $0.004 up to 200,000 input tokens and $0.012 above. Both are Standard mode only (content is not used to train Meta models).",
    note: "Meta's Model API pricing page, checked 2026-12-10. Muse Ember 1.0's $0.10 / $0.50 rate is the tier up to 200,000 input tokens, not a cap on context. Muse Ember 1.1 has no long-context rate on that page.",
    sourceUrl: PRICING_URL,
    checkedAt: "2026-12-10",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-10",
    status: "verified",
    updatedAt: "2026-12-10",
  },
  platforms: {
    value: ["Muse Code", "API (Meta Model API, muse-ember-1.1 and muse-ember-1.0)"],
    note: "OpenAI-compatible base URL https://api.meta.ai/v1. Model ids from the Model API pricing page, checked 2026-12-10.",
    sourceUrl: PRICING_URL,
    checkedAt: "2026-12-10",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-10",
    status: "verified",
    updatedAt: "2026-12-10",
  },
  features: {
    value: [
      "Smallest Muse model on the post, for high-volume coding subtasks, tool calls, and document summarization and extraction.",
      "Accepts text, image, audio, and video.",
      "The post says to pair it with Muse Wonder or Muse Spark when a workflow needs deeper planning.",
    ],
    note: "Meta's launch post, checked 2026-11-12.",
    sourceUrl: POST_URL,
    sourceKind: "announcement",
    checkedAt: "2026-11-12",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-12",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-10",
      field: "apiPricing",
      summary:
        "X-watch: Muse Ember 1.1 (muse-ember-1.1) is $0.07 input, $0.35 output, $0.002 cached input per 1M tokens at any context length, free on Model API until 11:59pm PT on December 15, 2026 (150 RPM / 3,000,000 TPM), then those rates apply. Muse Ember 1.0 keeps $0.10 / $0.50 / $0.004 up to 200,000 input tokens and $0.30 / $1.50 / $0.012 above. Both Standard mode only. No ongoing free API tier. Included in all Muse Code subscription plans (plan prices not on that page).",
      updatesSummary:
        "Ember 1.1 rates and a free Model API window through December 15, 2026.",
    },
    {
      date: "2026-11-12",
      field: "apiPricing",
      summary:
        "First fact file (new catalog row, X-watch 2026-11-12). $0.10 / $0.50 per 1M up to 200,000 input tokens, and $0.30 / $1.50 above that. No free API tier stated.",
    },
  ],
} satisfies ToolFacts;
