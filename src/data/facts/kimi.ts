import type { ToolFacts } from "./types";

const KIMI_API_PRICING_URL = "https://platform.kimi.ai/docs/pricing/chat";
const KIMI_PLANS_URL = "https://www.kimi.ai/resources/kimi-k3-1-pro-pricing";
const KIMI_K3_2_PRICING_URL = "https://www.kimi.ai/resources/kimi-k3-2-flash-pricing";
const KIMI_K3_1_BLOG_URL = "https://www.kimi.ai/blog/kimi-k3-1-pro";

export default {
  slug: "kimi",
  lifecycle: "active",
  company: {
    value: "Moonshot AI",
    note: 'Browser-verified 2026-10-14: footer "© 2026 Moonshot AI".',
    sourceUrl: "https://www.kimi.com/",
    checkedAt: "2026-10-14",
    gatheredBy: "research-analyst",
    verifiedBy: "ra",
    verifiedAt: "2026-10-14",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary:
        "Free plan: limited use of K3.1 Pro on the web and in Kimi Work, basic agent credits, 1 agent task at a time, 2 scheduled tasks, 2 projects with 500MB storage. No K3.1 Pro Highspeed or Kimi Code.",
    },
    note: "Membership table on Kimi's K3.1 Pro pricing page. Exact message counts are not published.",
    sourceUrl: KIMI_PLANS_URL,
    checkedAt: "2026-11-20",
    gatheredBy: "claude",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  plans: {
    value: [
      { name: "Free", price: "$0", period: "", limits: "Limited K3.1 Pro use; basic agent credits" },
      { name: "Plus", price: "$15", period: "month, billed annually", limits: "Monthly billing $19/month" },
      { name: "Pro", price: "$31", period: "month, billed annually", limits: "Monthly billing $39/month" },
      { name: "Max", price: "$79", period: "month, billed annually", limits: "Monthly billing $99/month" },
      { name: "Ultra", price: "$159", period: "month, billed annually", limits: "Monthly billing $199/month" },
    ],
    note: "Kimi membership prices read 2026-12-28 on the K3.2 Flash pricing page (updated 2026-12-22). Annual effective monthly prices stay $15 / $31 / $79 / $159. Monthly billing is $19 / $39 / $99 / $199.",
    sourceUrl: KIMI_K3_2_PRICING_URL,
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
  },
  apiPricing: {
    value:
      "Pay-as-you-go, USD per 1M tokens, input / output. kimi-k3.2-flash: $0.30 / $1.20, cached input $0.006. kimi-k3.1-pro: $2 / $10, cached input $0.20. kimi-k3.1-pro-highspeed: $4 / $20, cached input $0.20. kimi-k3: $3 / $15, cached input $0.30. kimi-k2.7-code: $0.95 / $4, cached input $0.19. kimi-k2.7-code-highspeed: $1.90 / $8, cached input $0.38. kimi-k2.6: $0.95 / $4, cached input $0.16. K3 series context 1,048,576 tokens; K2 series 262,144 tokens. K2 series: closed to newly registered users from 2026-10-31 (existing users not affected); Kimi plans to retire all K2 models by the end of December 2026 (stated plan, as of 2026-10-26).",
    note: "kimi-k3.2-flash rates checked 2026-12-31 on the K3.2 Flash pricing page. Other listed rates were last re-checked 2026-10-26 on platform.kimi.ai/docs/pricing/chat and were not re-read on 2026-12-31. K3 series cache writes are billed separately by TTL (5 minutes / 1 hour). platform.moonshot.ai redirects here. No subscription.",
    sourceUrl: KIMI_K3_2_PRICING_URL,
    checkedAt: "2026-12-31",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-31",
    status: "verified",
  },
  models: {
    value: [
      "Kimi K3.1 Pro (in-house)",
      "Kimi K3.1 Pro Highspeed (in-house)",
      "Kimi K3 (in-house)",
      "Kimi K2.7 Code (in-house; K2 series, retiring by end of December 2026)",
      "Kimi K2.7 Code highspeed (in-house; K2 series, retiring by end of December 2026)",
      "Kimi K2.6 (in-house; K2 series, retiring by end of December 2026)",
    ],
    note: "Models on the Kimi API pricing page, 2026-10-26.",
    sourceUrl: KIMI_API_PRICING_URL,
    checkedAt: "2026-10-26",
    gatheredBy: "claude",
    verifiedBy: "claude-recheck",
    verifiedAt: "2026-10-26",
    status: "verified",
  },
  features: {
    value: [
      "K3.1 Pro and K3.1 Pro Highspeed are available on Kimi.ai and the Kimi API (as of 2026-10-26). Kimi says Highspeed runs 2-3x faster than K3.1 Pro.",
      "K3.1 Pro has a 1-million-token context window.",
      "Kimi says the full K3.1 Pro model weights will be released by 2026-11-04 (stated plan, as of 2026-10-26).",
      "Kimi Enterprise: K3.1 Pro is off by default at launch; administrators can enable it.",
      "Kimi K3.1 Pro open weights are on Hugging Face (moonshotai/Kimi-K3.1-Pro), about 2.8T-parameter mixture-of-experts with about 104B active, 1M-token context (as of 2026-11-05). The API model is kimi-k3.1-pro on platform.kimi.ai.",
      "The weights use the \"Kimi K3.1 Pro License\", which is not a standard open-source license. Per its LICENSE (as of 2026-11-05), Model-as-a-Service organizations with more than US$20 million aggregate revenue over any consecutive 12 months need a separate agreement with Moonshot before commercial use, and products with more than 100M monthly active users or more than US$20 million monthly revenue must display \"Kimi K3.1-Pro\" prominently. Read the LICENSE: https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE",
      "Kimi 3D Make is Kimi's AI 3D creation product, powered by K3.1 Pro (kimi.com, as of 2026-11-02). It uses the same unified membership quota as the rest of Kimi. Modes: 3D Web, 3D Modeling and 3D Printing; 3D Printing produces print-ready files and does not control printers.",
      "Kimi K3.2 Flash, dated 2026-12-22, has a 1M-token context window and native image and video input. It is available on Kimi membership plans through Kimi Web, Kimi Work, Kimi Code, and Kimi App. Kimi K3.2 Flash is now available through the Kimi API Platform as kimi-k3.2-flash: $0.30 input, $1.20 output, and $0.006 cached input per 1M tokens. Source: https://www.kimi.ai/resources/kimi-k3-2-flash-pricing",
      "Kimi Life Science Plugin (2026-12-30) is an early-release plugin with 20 scientific skills and connectors to 10+ biomedical databases, available in Kimi Work and on Kimi.ai, and on Kimi Hosted Agents (KHA) with access via the Kimi API. Source: https://www.kimi.ai/news/open-model-for-science",
    ],
    note: "The K3.2 Flash API line and the Life Science Plugin were checked 2026-12-31. Membership-plan facts on the K3.2 Flash line were last checked 2026-12-28. Earlier feature lines were not re-read.",
    sourceUrl: KIMI_K3_2_PRICING_URL,
    checkedAt: "2026-12-31",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-31",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-31",
      field: "features",
      summary:
        "Catalog watch: Kimi K3.2 Flash is available on the Kimi API as kimi-k3.2-flash at $0.30 / $1.20 / $0.006 cached per 1M tokens. Life Science Plugin early release noted.",
    },
    {
      date: "2026-12-31",
      field: "apiPricing",
      summary:
        "Catalog watch: kimi-k3.2-flash is live on the Kimi API Platform at $0.30 input, $1.20 output, and $0.006 cached input per 1M tokens.",
    },
    {
      date: "2026-12-28",
      field: "plans",
      summary:
        "Catalog watch: K3.2 Flash is on membership plans. Monthly billing is Plus $19, Pro $39, Max $99, Ultra $199; annual effective monthly stays $15 / $31 / $79 / $159. Scheduled API rates recorded as expected, not live.",
    },
    {
      date: "2026-11-26",
      field: "plans",
      summary:
        "Guide refresh: pricing page (updated 2026-11-18) re-read. Free, Plus, Pro, Max and Ultra are still listed. No subscription-pause notice on that page.",
    },
    {
      date: "2026-11-05",
      field: "features",
      summary: "X-watch: K3.1 Pro open weights now on Hugging Face under the Kimi K3.1 Pro License (not standard open source; Model-as-a-Service and large-product terms apply). The earlier \"weights due by 2026-11-04\" plan note is superseded.",
    },
    {
      date: "2026-11-02",
      field: "features",
      summary: "Catalog audit 31: added Kimi 3D Make (3D web pages, 3D models and print-ready files), powered by K3.1 Pro and using the unified membership quota.",
    },
    {
      date: "2026-10-26",
      field: "plans",
      summary:
        "Added Kimi membership plans (Free, Plus, Pro, Max, Ultra; annual-billing monthly prices) and the Free plan's limits from Kimi's K3.1 Pro pricing page.",
    },
    {
      date: "2026-10-26",
      field: "apiPricing",
      summary:
        "Added K3.1 Pro and K3.1 Pro Highspeed API prices and the K2 retirement plan (new sign-ups lose K2 from 2026-10-31; all K2 models retired by end of December 2026); re-checked the other API prices.",
    },
    {
      date: "2026-10-26",
      field: "features",
      summary: "Added K3.1 Pro launch notes: 1M-token context; full weights due by 2026-11-04 per Kimi.",
    },
    {
      date: "2026-10-14",
      field: "apiPricing",
      summary:
        "API pay-as-you-go token prices from platform.kimi.ai (browser-verified). Company Moonshot AI. Consumer plans unpublished.",
    },
  ],
} satisfies ToolFacts;
