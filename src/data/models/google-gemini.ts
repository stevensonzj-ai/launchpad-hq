import type { PlatformModelFamily } from "./types";

const MODELS = "https://ai.google.dev/gemini-api/docs/models";
const PRICING = "https://ai.google.dev/gemini-api/docs/pricing";
const PLANS = "https://ai.google.dev/gemini-api/docs/google-ai-plans";
const CARBON = "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/";
const HYDROGEN = "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/";
const ARGON = "https://ai.google.dev/gemini-api/docs/models/gemini-4-argon";
const FLASH = "https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash";

export const googleGemini: PlatformModelFamily = {
  familySlug: "gemini",
  displayName: "Gemini",
  vendor: "Google",
  platformSlugs: ["gemini"],
  lastVerifiedAt: "2026-11-16",
  whichToUse: [
    "Gemini 4 Hydrogen, checked 2026-11-16, is the everyday model. Its Standard paid price is flat across a 1 million-token context. Batch and Flex are half the Standard rate. The Standard free tier lists it as free of charge.",
    "Argon's Standard price on the Gemini API pricing page, re-read 2026-12-01, is $4 per 1M input tokens and $20 per 1M output tokens from 2026-12-01. The introductory $2 / $10 ended 2026-11-30.",
    "Exact Gemini-app picker for 3.8 Flash is unverified on Google's plan pages.",
    "Gemini 4 Argon was deprecated on 2026-12-15: it can no longer be selected in Google AI Studio, and API requests to gemini-4-argon route to Gemini 4 Carbon at Carbon rates. The Gemini API pricing page, re-read 2026-12-17, no longer lists Argon and describes Carbon as Google's most capable reasoning model for complex software engineering and multi-step agents, and Hydrogen as the model for everyday coding and agentic workflows.",
    "Carbon is available via the Gemini API to all paying developers and enterprises, and is rolling out to Google AI Ultra subscribers in the Gemini app, Google Antigravity, and AI Mode in Search.",
    "For the Gemini API, use 3.8 Flash for most production work (it is on the API free tier). Argon's list price was re-read on 2026-12-01. Flash paid Standard prices on that same pricing page still match the rows below.",
    "3.6 Flash is the previous Flash generation at the same listed paid price as 3.8 Flash through 2026 — Google still documents it as previous-generation.",
  ],
  sources: [
    { label: "Gemini 4 Hydrogen", url: HYDROGEN },
    { label: "Gemini 4 Carbon availability", url: CARBON },
    { label: "Gemini models", url: MODELS },
    { label: "API pricing", url: PRICING },
    { label: "Google AI plans", url: PLANS },
  ],
  versions: [
    {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      apiId: "gemini-4-hydrogen",
      releaseDate: "2026-11-12",
      releaseDateVerified: true,
      status: "current",
      role: "balanced",
      contextWindow: {
        tokens: 1_000_000,
        verified: true,
        note: "The launch post says the Standard price is flat across the entire 1 million-token context window. The pricing page says a unified 1M-token context window.",
      },
      maxOutput: {
        tokens: 1_000_000,
        verified: true,
        note: "The pricing page says long-decode generation up to 1M tokens. A separate default synchronous max output was not stated.",
      },
      apiPriceInput: {
        usdPerMillion: 1.5,
        verified: true,
        note: "Standard paid tier. Batch and Flex are $0.75. Context caching is $0.075 per 1M tokens, implicit only. The Standard free tier lists input as free of charge.",
      },
      apiPriceOutput: {
        usdPerMillion: 7.5,
        verified: true,
        note: "Standard paid tier, including thinking tokens. Batch and Flex are $3.75. The Standard free tier lists output as free of charge.",
      },
      consumerAccess: {
        summary:
          "The launch post says Hydrogen is in all tiers of Google AI Studio, the Gemini API, Gemini for business, the Gemini app, and Google Search, and for paid Google AI Pro and Ultra subscribers in Google Antigravity. In the Gemini app, free users get it through auto model selection when it is the appropriate model. GitHub's supported-models page lists it as GA in GitHub Copilot on Copilot Pro, Pro+, Max, Business, and Enterprise.",
        verified: true,
      },
      strengths: [
        "Priced flat across the whole 1 million-token context window.",
        "On the Gemini API Standard free tier as well as the paid tier.",
      ],
      bestFor: "Everyday coding and agent work when Carbon or Argon is more than the task needs.",
      caveats: [
        "The launch post does not state the cache, Batch, or Flex prices. Those are from the API pricing page.",
        "Explicit caching is not supported.",
      ],
      sourceUrls: [
        { label: "Gemini 4 Hydrogen", url: HYDROGEN },
        { label: "API pricing", url: PRICING },
      ],
      verified: { specs: true, apiPricing: true, consumerAccess: true },
    },
    {
      id: "gemini-4-carbon",
      name: "Gemini 4 Carbon",
      releaseDate: "2026-11-10",
      releaseDateVerified: true,
      status: "current",
      role: "flagship",
      contextWindow: { tokens: null, verified: false, note: "The 2026-11-10 availability post does not state a context window." },
      maxOutput: { tokens: null, verified: false, note: "The 2026-11-10 availability post does not state a max output." },
      apiPriceInput: {
        usdPerMillion: 4,
        verified: true,
        note: "Regular price $4 per 1M input tokens from 2026-12-01; the introductory $2 ended 2026-11-30. The availability post says this price applies to the Carbon model intended for public access only. The Gemini API pricing page lists the same $4.00 starting December 1, 2026.",
      },
      apiPriceOutput: {
        usdPerMillion: 20,
        verified: true,
        note: "Regular price $20 per 1M output tokens from 2026-12-01; the introductory $10 ended 2026-11-30. The availability post says this price applies to the Carbon model intended for public access only. The Gemini API pricing page lists the same $20.00 starting December 1, 2026.",
      },
      consumerAccess: {
        summary:
          "Available via the Gemini API in Google AI Studio and Gemini for business to all paying developers and enterprises. Rolling out to Google AI Ultra subscribers in the Gemini app, Google Antigravity, and AI Mode in Search.",
        verified: true,
      },
      strengths: [
        "Google's 2026-11-10 wider release of Carbon, after an earlier Fairwind release to some cybersecurity defenders.",
        "The post positions it for the hardest multi-step coding, research, and long-horizon agent work.",
      ],
      bestFor: "Paid API work and Google AI Ultra subscribers who need the strongest Gemini the post describes.",
      caveats: [
        "Regular price $4 / $20 per 1M tokens from 2026-12-01; the introductory $2 / $10 ended 2026-11-30.",
        "The post does not state a context window, and it does not use the words generally available.",
        "The later list price is limited, on the post, to the Carbon model intended for public access.",
      ],
      sourceUrls: [
        { label: "Gemini 4 Carbon availability", url: CARBON },
        { label: "API pricing", url: PRICING },
      ],
      verified: { specs: false, apiPricing: true, consumerAccess: true },
    },
    {
      id: "gemini-4-argon",
      name: "Gemini 4 Argon",
      apiId: "gemini-4-argon",
      releaseDate: null,
      releaseDateVerified: false,
      status: "legacy",
      role: "flagship",
      contextWindow: { tokens: 1_048_576, verified: true, note: "Unified input and output token limit." },
      maxOutput: {
        tokens: 65_536,
        verified: true,
        note: "Default synchronous max output is 65,536. Long decode can go up to 1,048,576.",
      },
      apiPriceInput: {
        usdPerMillion: 4,
        verified: true,
        note: "Regular price $4.00 per 1M input tokens from 2026-12-01; the introductory $2.00 ended 2026-11-30.",
      },
      apiPriceOutput: {
        usdPerMillion: 20,
        verified: true,
        note: "Regular price $20.00 per 1M output tokens from 2026-12-01; the introductory $10.00 ended 2026-11-30. Includes thinking tokens.",
      },
      consumerAccess: {
        summary: "Gemini app: needs Google AI Pro or Ultra; Ultra gets the highest access (Google's plans page, checked 2026-10-24).",
        verified: true,
      },
      strengths: [
        "Deprecated 2026-12-15; API requests route to Gemini 4 Carbon.",
        "Unified 1M-token context; long decode up to 1M tokens.",
        "Text, image, video, audio, and PDF in; text out.",
      ],
      bestFor: "Hard coding, math, science, and long agent jobs.",
      caveats: [],
      sourceUrls: [
        { label: "Gemini 4 Argon", url: ARGON },
        { label: "Pricing", url: PRICING },
        { label: "Google AI plans", url: PLANS },
        { label: "Gemini subscriptions", url: "https://gemini.google/us/subscriptions/" },
      ],
      verified: { specs: true, apiPricing: true, consumerAccess: true },
    },
    {
      id: "gemini-3.8-flash",
      name: "Gemini 3.8 Flash",
      apiId: "gemini-3.8-flash",
      releaseDate: null,
      releaseDateVerified: false,
      status: "current",
      role: "balanced",
      contextWindow: { tokens: 1_048_576, verified: true, note: "Input token limit on the model page." },
      maxOutput: { tokens: 65_536, verified: true },
      apiPriceInput: {
        usdPerMillion: 0.75,
        verified: true,
        note: "Paid Standard through 31 Dec 2026; $1.50 per 1M from 1 Jan 2027. API free tier is listed as free of charge.",
      },
      apiPriceOutput: {
        usdPerMillion: 3.75,
        verified: true,
        note: "Paid Standard through 31 Dec 2026; $7.50 per 1M from 1 Jan 2027. Includes thinking tokens.",
      },
      consumerAccess: {
        summary: "API free tier is listed as free of charge. Which Gemini consumer-app plans include 3.8 Flash was not named on the Google AI plans page checked.",
        verified: false,
      },
      strengths: [
        "Google’s current Flash workhorse for agents and software work.",
        "On the Gemini API free tier (with limits).",
        "1M input tokens and 65k output.",
      ],
      bestFor: "Most Gemini API projects, and everyday Gemini use if your app plan includes it.",
      caveats: [
        "Paid API price doubles on 1 January 2027.",
        "Consumer Gemini-app plan mapping is unverified.",
      ],
      sourceUrls: [
        { label: "Gemini 3.8 Flash", url: FLASH },
        { label: "Pricing", url: PRICING },
      ],
      verified: { specs: true, apiPricing: true, consumerAccess: false },
    },
    {
      id: "gemini-3.6-flash",
      name: "Gemini 3.6 Flash",
      apiId: "gemini-3.6-flash",
      releaseDate: null,
      releaseDateVerified: false,
      status: "legacy",
      role: "prior",
      contextWindow: { tokens: null, verified: false, note: "Context window was not listed on the models index page checked." },
      maxOutput: { tokens: null, verified: false },
      apiPriceInput: {
        usdPerMillion: 0.75,
        verified: true,
        note: "Paid Standard through 31 Dec 2026; $1.50 per 1M from 1 Jan 2027. API free tier is listed as free of charge.",
      },
      apiPriceOutput: {
        usdPerMillion: 3.75,
        verified: true,
        note: "Paid Standard through 31 Dec 2026; $7.50 per 1M from 1 Jan 2027.",
      },
      consumerAccess: {
        summary: "Consumer Gemini-app access for 3.6 Flash was not confirmed on the pages checked.",
        verified: false,
      },
      strengths: [
        "Documented as the previous-generation Flash model.",
        "Same listed paid Standard price as 3.8 Flash through 2026.",
      ],
      bestFor: "Existing apps that already call gemini-3.6-flash.",
      caveats: [
        "Google describes 3.8 Flash as the current Flash model for new work.",
        "Context and max-output figures were not on the models index; left unverified.",
      ],
      sourceUrls: [
        { label: "Gemini models", url: MODELS },
        { label: "Pricing", url: PRICING },
      ],
      verified: { specs: false, apiPricing: true, consumerAccess: false },
    },
  ],
};
