import type { ToolFacts } from "./types";

export default {
  slug: "retell-ai",
  lifecycle: "active",
  company: {
    value: "Retell AI",
    note: "Footer: © 2026 Retell AI.",
    sourceUrl: "https://www.retellai.com/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary: "$10 in free credits; 20 free concurrent calls",
    },
    sourceUrl: "https://www.retellai.com/pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  plans: {
    value: [
      {
        name: "Pay as you go",
        price: "$0.07–$0.31/min",
        period: "",
        limits: "AI voice agents; AI chat agents $0.002+/msg",
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        limits: "",
      },
    ],
    sourceUrl: "https://www.retellai.com/pricing",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  platforms: {
    value: ["Web platform", "API/webhooks"],
    note: "No apps listed.",
    sourceUrl: "https://www.retellai.com/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  models: {
    value: [
      "Tell-1 (in-house, recommended LLM)",
      "OpenAI GPT, 21 models (third-party)",
      "Anthropic Claude, 8 models (third-party)",
      "Google Gemini, 9 models (third-party)",
    ],
    note: "The pricing page lists Retell's own Tell-1 as the recommended LLM (retellai.com/tell-1) and these third-party LLM families with model counts, and says the default analysis model is GPT 5.6 Terra, read 2026-12-14. It no longer names version ranges. Whether Retell Platform Voices are in-house is unpublished.",
    sourceUrl: "https://www.retellai.com/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-14",
      field: "models",
      summary:
        "The pricing page now lists OpenAI GPT (21 models), Anthropic Claude (8) and Google Gemini (9) and no longer names version ranges. Replaced the version ranges (GPT 5.x/4.1, Claude 4.5/4.6, Gemini 3.x/2.5) with the family counts and added Retell's own Tell-1, which the page lists as the recommended LLM.",
    },
    {
      date: "2026-11-14",
      field: "freeTier",
      summary: "Rechecked the official pricing page on 2026-11-14. The recorded prices still match.",
    },
    {
      date: "2026-10-14",
      field: "plans",
      summary: "Recorded pay-as-you-go voice/chat rates. Third-party LLMs labeled as such.",
    },
  ],
} satisfies ToolFacts;
