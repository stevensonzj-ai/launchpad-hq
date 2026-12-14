import type { ToolFacts } from "./types";

/**
 * Genspark: hidden in catalog audit 28 (2026-11-01) because
 * genspark.ai/pricing redirected to a login page. Unhidden 2026-12-03.
 * The pricing page still showed a sign-in form that day, so consumer plan
 * prices stay omitted. The Router facts below are from the public Router
 * pages only. No database flag hides this row.
 */
export default {
  slug: "genspark",
  lifecycle: "active",
  company: {
    value: "Genspark Inc.",
    note: 'Browser-verified 2026-10-14: "© 2026 Genspark Inc." Pricing page requires sign-in, so prices and free tier are omitted.',
    sourceUrl: "https://www.genspark.ai/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  apps: {
    value: {
      ios: "https://apps.apple.com/us/app/genspark-ai-workspace/id6739554054",
      android: "https://play.google.com/store/apps/details?id=ai.mainfunc.genspark",
    },
    note: "Browser-verified 2026-10-14. iOS final URL genspark-ai-workspace/id6739554054; Play ai.mainfunc.genspark. Company matches the site footer “Genspark Inc.” (App Store seller is “genspark inc”).",
    sourceUrl: "https://www.genspark.ai/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  models: {
    value: [
      "GPT Image 2 (third-party)",
      "Claude Sonnet 5 (third-party)",
      "Grok 4.7 (third-party)",
      "Seedance 2.5 (third-party)",
    ],
    note: "Browser-verified 2026-10-14. Footer model list is third-party names. Ellipsis in the source not expanded.",
    sourceUrl: "https://www.genspark.ai/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  apiPricing: {
    value:
      "Genspark Router is one API key. Text uses an OpenAI-compatible endpoint. Image, video, audio, and 3D use a queue API. Charges come from a separate prepaid API wallet. Membership credits cannot pay for API calls. The Router homepage says OpenAI, Anthropic, and Google models, and most media models, are Enterprise-only, and that other organizations get open models only. Until Feb 28, 2027, 11:59 PM PT, the same page says every API call on every model is billed at 50% off list price on each organization's first 1,000,000 credits of list-price usage ($2,000 at list).",
    note: "Read 2026-12-03 on https://www.gensparkrouter.ai/ and https://www.genspark.ai/helpcenter/genspark-router. Both pages say the wallet is separate from membership credits. The homepage states the Feb 28, 2027 promo. The help center page does not. It says charges are at list price and that promotions in other Genspark products do not apply. Neither page says 100+ models. https://www.genspark.ai/pricing still showed a sign-in page, so consumer plan prices stay omitted. The help center describes Enterprise-only models as three providers on Explore plus most media models, and it does not name OpenAI, Anthropic, and Google in the text fetched that day.",
    sourceUrl: "https://www.gensparkrouter.ai/",
    sourceKind: "product-page",
    checkedAt: "2026-12-03",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-03",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-14",
      field: "models",
      summary:
        "The footer model list now names Grok 4.7 (it said Grok 4.5). The other three names are unchanged.",
    },
    {
      date: "2026-12-03",
      field: "visibility",
      summary:
        "Unhidden. Router pages are public. Consumer pricing at genspark.ai/pricing still required sign-in, so those plan prices stay omitted. The guide stays retired.",
    },
    {
      date: "2026-11-01",
      field: "visibility",
      summary:
        "Hidden (catalog audit 28): genspark.ai/pricing redirects to a login page, so no plan or free-tier fact can be verified. /platform/genspark 301s to /platform/manus; the guide moved to src/data/tutorials/retired/.",
    },
    {
      date: "2026-10-14",
      field: "company",
      summary:
        "RA: iOS store URL is the final App Store path. Company kept as site footer Genspark Inc.",
    },
  ],
} satisfies ToolFacts;
