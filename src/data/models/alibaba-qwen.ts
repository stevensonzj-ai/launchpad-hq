import type { PlatformModelFamily } from "./types";

const PRICING = "https://www.alibabacloud.com/help/en/model-studio/model-pricing";
const QWEN4 = "https://www.alibabacloud.com/help/en/model-studio/qwen4-max";
const QWEN4_PRICE = "https://docs.qwencloud.com/developer-guides/getting-started/pricing";
const MAX = "https://www.alibabacloud.com/help/en/model-studio/qwen3-8-max";
const FLASH = "https://www.alibabacloud.com/help/en/model-studio/qwen3-8-flash";
const QWEN4_35B = "https://huggingface.co/Qwen/Qwen4-35B-A3B";
const QWEN4_35B_LICENSE = "https://huggingface.co/Qwen/Qwen4-35B-A3B/blob/main/LICENSE";
const QWEN4_BLOG = "https://huggingface.co/blog/qwen4";
const QWEN4_35B_FP8 = "https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8";
const QWEN4_35B_GGUF = "https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF";
const OLLAMA_QWEN4 = "https://ollama.com/library/qwen4/tags";
const UNSLOTH_QWEN4 = "https://unsloth.ai/docs/models/qwen4";

export const alibabaQwen: PlatformModelFamily = {
  familySlug: "qwen",
  displayName: "Qwen",
  vendor: "Alibaba (Qwen / Tongyi)",
  platformSlugs: ["qwen"],
  lastVerifiedAt: "2026-12-04",
  whichToUse: [
    "Qwen4-35B-A3B is the open-weights download read on 2026-12-04. The model card and the Hugging Face blog do not share one parameter total; this file quotes the card. Hosted prices below were not re-read that day.",
    "Qwen4-Max (qwen4-max) is the production flagship as of 2026-11-16. Singapore and the other listed regions do not share one rate. qwen3.8-max prices below were not re-read that day.",
    "qwen3.8-flash is the cheap current multimodal model at $0.15 / $0.47 per 1M (International).",
    "qwen3.7-max is the previous Max, still listed at $2.50 / $7.50 (International).",
    "Qwen Chat being free with no subscription is stated in our catalog seed; exact chat limits remain unverified on Model Studio docs.",
  ],
  sources: [
    { label: "Qwen4-35B-A3B model card", url: QWEN4_35B },
    { label: "Qwen4-35B-A3B LICENSE", url: QWEN4_35B_LICENSE },
    { label: "Hugging Face Qwen4 blog", url: QWEN4_BLOG },
    { label: "Qwen4-35B-A3B-FP8", url: QWEN4_35B_FP8 },
    { label: "ggml-org GGUF", url: QWEN4_35B_GGUF },
    { label: "Ollama qwen4 tags", url: OLLAMA_QWEN4 },
    { label: "Unsloth Qwen4 docs", url: UNSLOTH_QWEN4 },
    { label: "Qwen4-Max", url: QWEN4 },
    { label: "QwenCloud pricing", url: QWEN4_PRICE },
    { label: "Model Studio pricing", url: PRICING },
    { label: "qwen3.8-max", url: MAX },
    { label: "qwen3.8-flash", url: FLASH },
  ],
  versions: [
    {
      id: "qwen4-max",
      name: "Qwen4-Max",
      apiId: "qwen4-max",
      releaseDate: null,
      releaseDateVerified: false,
      status: "current",
      role: "flagship",
      contextWindow: { tokens: 1_000_000, verified: true, note: "The model page lists context length as 1,000,000 tokens." },
      maxOutput: {
        tokens: 131_072,
        verified: true,
        note: "Non-thinking maximum output. Thinking mode's combined thinking-plus-answer cap is 262,144 tokens.",
      },
      apiPriceInput: {
        usdPerMillion: 1.5,
        verified: true,
        note: "International (Singapore). Beijing and Global regions list $1.413. Cache read is $0.075 in Singapore and $0.071 elsewhere on the pricing page.",
      },
      apiPriceOutput: {
        usdPerMillion: 4.5,
        verified: true,
        note: "International (Singapore), thinking plus answer. Beijing and Global regions list $4.24.",
      },
      consumerAccess: {
        summary:
          "Model Studio pay-as-you-go. The free-quota page, re-read 2026-11-20, says Singapore typically has 1,000,000 tokens for 90 days from account activation or from the model release date. Other regions have no free quota. Qwen Chat limits were not on these pages.",
        verified: false,
      },
      strengths: [
        "Production Qwen4-Max, replacing the preview that retires at 24:00 on 2026-11-25 (UTC+8).",
        "Text, image, and video in; text out. 1,000,000-token context.",
      ],
      bestFor: "Current Qwen API work after you pick a region, because the price is not the same everywhere.",
      caveats: [
        "The model page was last updated 2026-11-16. It does not print a separate release date.",
        "The model page says batch inference is not supported.",
        "Qwen4-Max-Preview is Token Plan only until 24:00 on 2026-11-25 (UTC+8). The preview page, re-read 2026-11-20, says production Qwen4-Max is available and recommended.",
      ],
      sourceUrls: [
        { label: "Qwen4-Max", url: QWEN4 },
        { label: "Pricing", url: QWEN4_PRICE },
      ],
      verified: { specs: true, apiPricing: true, consumerAccess: false },
    },
    {
      id: "qwen4-35b-a3b",
      name: "Qwen4-35B-A3B",
      releaseDate: null,
      releaseDateVerified: false,
      status: "current",
      role: "balanced",
      contextWindow: {
        tokens: 1_048_576,
        verified: true,
        note: "Model card: context length 1,048,576 natively.",
      },
      maxOutput: {
        tokens: null,
        verified: false,
        note: "No single maximum output was copied from the model card on 2026-12-04.",
      },
      apiPriceInput: {
        usdPerMillion: null,
        verified: false,
        note: "These are downloadable weights. No API list price was read for them on 2026-12-04.",
      },
      apiPriceOutput: {
        usdPerMillion: null,
        verified: false,
        note: "These are downloadable weights. No API list price was read for them on 2026-12-04.",
      },
      consumerAccess: {
        summary:
          "Open weights on Hugging Face under the repo LICENSE file (Apache 2.0). Ollama tag qwen4:35b-a3b is the same as qwen4 and qwen4:latest, listed as 36 GB to 37 GB. Qwen Chat limits were not re-read.",
        verified: false,
      },
      strengths: [
        'Model card: "35B with 3B activated, plus 20B n-gram embedding and 2B MTP". Native context 1,048,576 tokens.',
        "Apache 2.0 weights. The Qwen Research License on this family's Qwen-Image-2.1 note does not apply to this repo.",
      ],
      bestFor: "Downloading the open weights and running them locally, including with Ollama.",
      caveats: [
        "Released in December 2026. The Hugging Face blog is dated December 4, 2026. This row does not assign a single calendar day.",
        "The blog gives different totals: about 35B main parameters, about 3.8B active per token, about 20.5B per-layer n-gram embedding, and about 56B total. Those figures are not averaged with the model card.",
        "Official Qwen checkpoints are BF16 (about 114 GB) and FP8 (about 60 GB) only. No official AWQ and no Qwen-org GGUF were on the Qwen author listing read 2026-12-04.",
        "Community GGUF ggml-org/Qwen4-35B-A3B-GGUF: Q2_K about 28 GB, Q4_K_M about 33 GB, Q8_0 about 49 GB.",
        "Unsloth: start with UD-IQ4_XS on a 24 GB setup. 3-bit GGUFs run on 18 GB of RAM with about 20 GB of engram kept on SSD. For 18 GB of total memory, try UD-IQ3_XXS with a short context.",
        "Ollama also lists qwen4:35b-a3b-q4_K_M at 37 GB and BF16 tags at 114 GB.",
      ],
      sourceUrls: [
        { label: "Model card", url: QWEN4_35B },
        { label: "LICENSE", url: QWEN4_35B_LICENSE },
        { label: "Hugging Face blog", url: QWEN4_BLOG },
        { label: "FP8 repo", url: QWEN4_35B_FP8 },
        { label: "ggml-org GGUF", url: QWEN4_35B_GGUF },
        { label: "Ollama tags", url: OLLAMA_QWEN4 },
        { label: "Unsloth docs", url: UNSLOTH_QWEN4 },
      ],
      verified: { specs: true, apiPricing: false, consumerAccess: false },
    },
    {
      id: "qwen3.8-max",
      name: "Qwen3.8-Max",
      apiId: "qwen3.8-max",
      releaseDate: null,
      releaseDateVerified: false,
      status: "current",
      role: "flagship",
      contextWindow: { tokens: 1_000_000, verified: true },
      maxOutput: { tokens: 131_072, verified: true },
      apiPriceInput: {
        usdPerMillion: 2,
        verified: true,
        note: "International (Singapore) list price. China (Beijing) / some Global regions list $1.65 / $4.951.",
      },
      apiPriceOutput: {
        usdPerMillion: 6,
        verified: true,
        note: "International (Singapore) list price.",
      },
      consumerAccess: {
        summary: "Model Studio is pay-as-you-go with a listed 1M-token free quota on some rows. Qwen Chat limits unverified.",
        verified: false,
      },
      strengths: [
        "Previous flagship on Model Studio. Qwen4-Max is newer as of 2026-11-16; this row's price was not re-read that day.",
        "1M context window and 131,072 max output.",
        "Image, text, and video in; text out.",
      ],
      bestFor: "Hard Qwen API jobs — long coding and office-style work — after you pick a region.",
      caveats: [
        "Prices differ by region (International vs China vs Global).",
        "Hosted Qwen is Alibaba-operated; local open weights are the private path.",
      ],
      sourceUrls: [
        { label: "qwen3.8-max", url: MAX },
        { label: "Pricing", url: PRICING },
      ],
      verified: { specs: true, apiPricing: true, consumerAccess: false },
    },
    {
      id: "qwen3.8-flash",
      name: "Qwen3.8-Flash",
      apiId: "qwen3.8-flash",
      releaseDate: null,
      releaseDateVerified: false,
      status: "current",
      role: "budget",
      contextWindow: { tokens: 1_000_000, verified: true },
      maxOutput: { tokens: 131_072, verified: true },
      apiPriceInput: {
        usdPerMillion: 0.15,
        verified: true,
        note: "International (Singapore). China / some Global regions list $0.113 / $0.382.",
      },
      apiPriceOutput: {
        usdPerMillion: 0.47,
        verified: true,
        note: "International (Singapore).",
      },
      consumerAccess: {
        summary: "Model Studio is pay-as-you-go. Qwen Chat limits unverified.",
        verified: false,
      },
      strengths: [
        "Same 1M context as Max at a much lower International list price.",
        "Multimodal; docs mention OpenAI- and Anthropic-compatible APIs.",
      ],
      bestFor: "Everyday Qwen API use and high-volume jobs.",
      caveats: ["Region prices differ. Consumer chat limits unverified."],
      sourceUrls: [
        { label: "qwen3.8-flash", url: FLASH },
        { label: "Pricing", url: PRICING },
      ],
      verified: { specs: true, apiPricing: true, consumerAccess: false },
    },
    {
      id: "qwen3.7-max",
      name: "Qwen3.7-Max",
      apiId: "qwen3.7-max",
      releaseDate: null,
      releaseDateVerified: false,
      status: "legacy",
      role: "prior",
      contextWindow: { tokens: 1_000_000, verified: true, note: "Pricing table bills 0 < tokens ≤ 1M." },
      maxOutput: { tokens: null, verified: false },
      apiPriceInput: {
        usdPerMillion: 2.5,
        verified: true,
        note: "International list price on the Model Studio pricing page.",
      },
      apiPriceOutput: {
        usdPerMillion: 7.5,
        verified: true,
        note: "International list price.",
      },
      consumerAccess: {
        summary: "Qwen Chat mapping for 3.7-Max was not confirmed on Model Studio docs.",
        verified: false,
      },
      strengths: ["Previous Max still listed on the official pricing table."],
      bestFor: "Existing 3.7-Max callers.",
      caveats: ["Qwen4-Max is the newer flagship as of 2026-11-16. This row's price was not re-read that day. Max output unverified on the pricing table."],
      sourceUrls: [{ label: "Pricing", url: PRICING }],
      verified: { specs: true, apiPricing: true, consumerAccess: false },
    },
  ],
};
