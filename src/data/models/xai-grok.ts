import type { PlatformModelFamily } from "./types";

const MODELS = "https://docs.x.ai/developers/models";
const GROK47 = "https://docs.x.ai/developers/models/grok-4.7";
const PRICING = "https://docs.x.ai/developers/pricing";
const GROK5_NEWS = "https://spacexsi.com/news/grok-5";
const GROK5_NEWS_XAI = "https://x.ai/news/grok-5";
const GROK5_MODELS = "https://x.ai/docs/developers/models.md";
const GROK5_PAGE = "https://x.ai/docs/developers/models/grok-5-beta.md";

export const xaiGrok: PlatformModelFamily = {
  familySlug: "grok",
  displayName: "Grok",
  vendor: "xAI",
  platformSlugs: ["grok"],
  lastVerifiedAt: "2027-01-01",
  whichToUse: [
    "SpaceXSI announced Grok 5 in beta on Dec 31, 2026 (grok-5-beta, 576k context). API access is limited to selected enterprise teams during the beta. API list price is $2 input and $6 output per 1M tokens for prompts under 256k; during the beta it is 50% off, at $1 and $3. No calendar end date is stated for the discount.",
    "For text, reasoning, and code, use Grok 4.7, or Grok 5 Beta if your team has beta access.",
    "Grok 4.3 is the cheaper text model in the current pricing table ($1.25 / $2.50 per 1M below 200k prompt tokens) with a larger 1M context window.",
    "Grok 4.6 is still listed at the same token price as 4.7 — treat it as the previous 4.x snapshot, not the one xAI tells you to pick.",
  ],
  sources: [
    { label: "Grok 5 announcement", url: GROK5_NEWS },
    { label: "Grok 5 announcement (x.ai)", url: GROK5_NEWS_XAI },
    { label: "Grok models", url: GROK5_MODELS },
    { label: "Grok 5 Beta", url: GROK5_PAGE },
    { label: "Grok models (docs.x.ai)", url: MODELS },
    { label: "Grok 4.7", url: GROK47 },
    { label: "API pricing", url: PRICING },
  ],
  versions: [
    {
      id: "grok-5-beta",
      name: "Grok 5 Beta",
      apiId: "grok-5-beta",
      releaseDate: "2026-12-31",
      releaseDateVerified: true,
      status: "current",
      role: "flagship",
      contextWindow: {
        tokens: 576_000,
        verified: true,
        note: "Context window: 576,000 tokens, covering input and output.",
      },
      maxOutput: { tokens: null, verified: false },
      apiPriceInput: {
        usdPerMillion: 2,
        verified: true,
        note: "List price for prompts under 256k tokens. Cached input list price is $0.20 / 1M. For prompts at or above 256k tokens, the whole request is billed at the $4 / 1M list input rate. During the beta, promotional pricing is 50% off list ($1.00 input and $0.10 cached input under 256k; $2.00 input and $0.20 cached input at or above 256k). No calendar end date is stated for the discount.",
      },
      apiPriceOutput: {
        usdPerMillion: 6,
        verified: true,
        note: "List price for prompts under 256k tokens. For prompts at or above 256k tokens, the whole request is billed at the $12 / 1M list output rate. During the beta, promotional pricing is 50% off list ($3.00 output under 256k; $6.00 output at or above 256k). No calendar end date is stated for the discount.",
      },
      consumerAccess: {
        summary:
          "Consumer app availability and plans for Grok 5 are not confirmed. API access is limited to selected enterprise teams during the beta.",
        verified: false,
      },
      strengths: [
        "SpaceXSI’s new frontier model for coding, engineering, and knowledge work, launched in beta on Dec 31, 2026.",
        "576,000 token context window, covering input and output.",
      ],
      bestFor: "Selected enterprise teams with Grok 5 Beta API access.",
      caveats: [
        "API access is limited to selected enterprise teams during the beta. Teams without access won't see the model.",
        "Max output tokens were not listed on the Grok 5 Beta page checked.",
        "Consumer app availability and plans for Grok 5 are not confirmed.",
        "Prompts at or above 256k tokens are billed at the long-context list rates for the whole request.",
      ],
      sourceUrls: [
        { label: "Grok 5 announcement", url: GROK5_NEWS },
        { label: "Grok 5 announcement (x.ai)", url: GROK5_NEWS_XAI },
        { label: "Grok models", url: GROK5_MODELS },
        { label: "Grok 5 Beta", url: GROK5_PAGE },
      ],
      verified: { specs: true, apiPricing: true, consumerAccess: false },
    },
    {
      id: "grok-4.7",
      name: "Grok 4.7",
      apiId: "grok-4.7",
      releaseDate: "2026-09-21",
      releaseDateVerified: true,
      status: "current",
      role: "flagship",
      contextWindow: { tokens: 500_000, verified: true },
      maxOutput: { tokens: null, verified: false },
      apiPriceInput: {
        usdPerMillion: 2,
        verified: true,
        note: "Prompts under 200k tokens. At or above 200k, input is $4 / 1M for the whole request.",
      },
      apiPriceOutput: {
        usdPerMillion: 6,
        verified: true,
        note: "Prompts under 200k tokens. At or above 200k, output is $12 / 1M for the whole request.",
      },
      consumerAccess: {
        summary:
          "In the Grok apps, new customers sign up through The X Subscription (since 12 Oct 2026); existing SuperGrok plans continue for current subscribers. xAI doesn't say which consumer plan uses which API model.",
        verified: true,
      },
      strengths: [
        "xAI’s stated pick for code and everything else text-related.",
        "500k token context window.",
        "Configurable reasoning (low, medium, high, xhigh); high is the default.",
      ],
      bestFor: "Grok users and API callers who want the current flagship for coding and chat.",
      caveats: [
        "Max output tokens were not listed on the Grok 4.7 page checked.",
        "No realtime knowledge unless you turn on search tools.",
        "Prompts at or above 200k tokens cost double.",
      ],
      sourceUrls: [
        { label: "Grok 4.7", url: GROK47 },
        { label: "Grok 4.7 announcement", url: "https://x.ai/news/grok-4-7" },
        { label: "The X Subscription", url: "https://x.ai/news/x-subscription" },
        { label: "Models & pricing", url: MODELS },
      ],
      verified: { specs: true, apiPricing: true, consumerAccess: true },
    },
    {
      id: "grok-4.3",
      name: "Grok 4.3",
      apiId: "grok-4.3",
      releaseDate: null,
      releaseDateVerified: false,
      status: "current",
      role: "budget",
      contextWindow: { tokens: 1_000_000, verified: true },
      maxOutput: { tokens: null, verified: false },
      apiPriceInput: {
        usdPerMillion: 1.25,
        verified: true,
        note: "Prompts under 200k tokens. At or above 200k, input is $2.50 / 1M.",
      },
      apiPriceOutput: {
        usdPerMillion: 2.5,
        verified: true,
        note: "Prompts under 200k tokens. At or above 200k, output is $5 / 1M.",
      },
      consumerAccess: {
        summary: "Consumer app access for Grok 4.3 was not listed on the xAI models page checked.",
        verified: false,
      },
      strengths: [
        "Cheaper than Grok 4.7 on the published API table.",
        "1M token context window — larger than 4.7’s 500k.",
      ],
      bestFor: "Longer documents on a budget, when you do not need 4.7’s flagship quality.",
      caveats: [
        "xAI’s “which model” guide still points new work at 4.7.",
        "Max output unverified.",
      ],
      sourceUrls: [{ label: "Models & pricing", url: MODELS }],
      verified: { specs: true, apiPricing: true, consumerAccess: false },
    },
    {
      id: "grok-4.6",
      name: "Grok 4.6",
      apiId: "grok-4.6",
      releaseDate: null,
      releaseDateVerified: false,
      status: "legacy",
      role: "prior",
      contextWindow: { tokens: 500_000, verified: true },
      maxOutput: { tokens: null, verified: false },
      apiPriceInput: {
        usdPerMillion: 2,
        verified: true,
        note: "Prompts under 200k tokens. At or above 200k, input is $4 / 1M.",
      },
      apiPriceOutput: {
        usdPerMillion: 6,
        verified: true,
        note: "Prompts under 200k tokens. At or above 200k, output is $12 / 1M.",
      },
      consumerAccess: {
        summary: "Consumer app access for Grok 4.6 was not listed on the xAI models page checked.",
        verified: false,
      },
      strengths: ["Still listed on the official pricing table at the same short-context rate as 4.7."],
      bestFor: "Existing callers that have not moved to 4.7.",
      caveats: ["xAI recommends Grok 4.7 for new code and chat work."],
      sourceUrls: [{ label: "Models & pricing", url: MODELS }],
      verified: { specs: true, apiPricing: true, consumerAccess: false },
    },
  ],
};
