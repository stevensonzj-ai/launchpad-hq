import type { ToolFacts } from "./types";

/**
 * Mistral Vibe, formerly Le Chat. Rename confirmed on mistral.ai on
 * 2026-10-25 ("Le Chat is now Vibe"). The catalog slug moves from
 * mistral-ai-le-chat (301 in src/lib/catalog-redirects.ts; DB row renamed
 * by scripts/update-catalog-audit-6.ts).
 */
export default {
  slug: "mistral-vibe",
  lifecycle: "renamed",
  status: {
    value: {
      headline: "Mistral renamed its Le Chat assistant to Vibe. Mistral says all conversations, settings and plans carry over.",
      formerName: "Le Chat",
      whatToDo: "Nothing to do. Existing accounts keep working under the new name.",
    },
    sourceUrl: "https://mistral.ai/products/le-chat",
    checkedAt: "2026-10-25",
    gatheredBy: "claude",
    verifiedBy: "claude-recheck",
    verifiedAt: "2026-10-26",
    status: "verified",
  },
  displayName: {
    value: "Mistral Vibe",
    sourceUrl: "https://mistral.ai/products/le-chat",
    checkedAt: "2026-10-25",
    gatheredBy: "claude",
    verifiedBy: "claude-recheck",
    verifiedAt: "2026-10-26",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary: "Free plan with limited messages, web searches and coding sessions.",
    },
    sourceUrl: "https://mistral.ai/pricing",
    checkedAt: "2026-11-20",
    gatheredBy: "claude",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  plans: {
    value: [
      { name: "Free", price: "$0", period: "", limits: "Limited messages and web searches" },
      { name: "Pro", price: "$14.99", period: "month", limits: "Excluding taxes; verified students $5.99/month for up to 12 months" },
      { name: "Max", price: "$74.99", period: "month", limits: "Excluding taxes; 5x Pro usage in Vibe (CLI, IDE, or web)" },
      { name: "Team", price: "$24.99", period: "user/month", limits: "Excluding taxes" },
      { name: "Enterprise", price: "Custom", period: "", limits: "Contact sales" },
    ],
    note: "USD as shown on mistral.ai/pricing (EUR also selectable). Max $74.99/mo excluding taxes and 5x Pro usage in Vibe were read on 2026-12-28. Pro stays $14.99/mo and Team stays $24.99/user/mo.",
    sourceUrl: "https://mistral.ai/pricing",
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
  },
  features: {
    value: [
      "Mistral 5 Nano and Mistral 5 Flash were previewed on 2026-12-17 under the Mistral Ecosystem Open-Weight 5 license, a modified MIT license, and are available to paid users in Mistral Vibe. Flash is $0.21 input, $0.025 cached input, and $0.60 output per 1M tokens; Nano is $0.105 input, $0.0125 cached input, and $0.30 output per 1M tokens. Source: https://mistral.ai/news/mistral-5/",
      "The Voxtral 3.1 audio family entered Public Preview on 2026-12-21 on the Mistral API and AI Studio: Mini Transcribe 3.1 $0.0035/min, Mini Transcribe Realtime 3.1 $0.008/min, Small Transcribe 3.1 $0.004/min, and Mini TTS 3.1 $13/M characters. Source: https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family",
    ],
    note: "Mistral 5 Nano/Flash and Voxtral 3.1 were checked 2026-12-28 on the cited Mistral pages.",
    sourceUrl: "https://mistral.ai/news/mistral-5/",
    sourceKind: "announcement",
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-28",
      field: "plans",
      summary:
        "Catalog watch: Max is $74.99/mo excluding taxes with 5x Pro usage in Vibe. Added Mistral 5 Nano/Flash preview rates and the Voxtral 3.1 Public Preview rates.",
    },
    {
      date: "2026-10-25",
      field: "displayName",
      summary: "Le Chat renamed Vibe (official product page). Slug moved from mistral-ai-le-chat to mistral-vibe.",
    },
  ],
} satisfies ToolFacts;
