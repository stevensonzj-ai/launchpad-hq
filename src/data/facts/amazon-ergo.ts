import type { ToolFacts } from "./types";

const PRODUCT_URL = "https://aws.amazon.com/products/ergo/";
const PRICING_URL = "https://aws.amazon.com/products/ergo/pricing/";
const MODEL_CARD_URL = "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html";
const CODING_TOOLS_URL = "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-coding-tools.html";
const LICENSE_URL = "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html";
const ANNOUNCEMENT_URL = "https://www.aboutamazon.com/amazon-ergo";
const BLOG_URL = "https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/";
const HF_URL = "https://huggingface.co/Amazon-FMR/Ergo";
const WHATS_NEW_URL = "https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/";

const CHECKED_AT = "2026-12-01";

/**
 * Amazon Ergo (new catalog row).
 * Re-read 2026-12-01 (America/Chicago) from the Bedrock model card, the
 * coding-tools guide, the license page, the AWS product and pricing pages,
 * the aboutamazon announcement, the AWS News Blog post, the What's New post,
 * and the Hugging Face model card plus its API (`private: false`, `gated: false`).
 *
 * Checked again the same day this file was written. The Bedrock pricing page
 * at aws.amazon.com/bedrock/pricing/ still did not expose usable numbers in a
 * static fetch, so token rates come from the Ergo pricing page and the model card.
 */
const provenance = {
  checkedAt: CHECKED_AT,
  gatheredBy: "cursor",
  verifiedBy: "cursor-recheck",
  verifiedAt: CHECKED_AT,
  status: "verified" as const,
};

export default {
  slug: "amazon-ergo",
  lifecycle: "active",
  officialUrl: {
    value: PRODUCT_URL,
    note: "AWS product page. The announcement is https://www.aboutamazon.com/amazon-ergo and the AWS News Blog post is https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/ (01 DEC 2026).",
    sourceUrl: PRODUCT_URL,
    ...provenance,
  },
  displayName: {
    value: "Amazon Ergo",
    note: "Bedrock model name Amazon Ergo-1.0. Not ErgoAI (joinergo.com), which no official Ergo page mentions.",
    sourceUrl: PRODUCT_URL,
    ...provenance,
  },
  company: {
    value: "Amazon",
    note: "The announcement byline is Amazon Frontier Model Research (FMR). Hosted inference is Amazon Bedrock.",
    sourceUrl: ANNOUNCEMENT_URL,
    sourceKind: "announcement",
    ...provenance,
  },
  verdict: {
    value:
      "Amazon Ergo (Ergo-1.0) is an open-weights agentic reasoning model for software engineering and agent work, from Amazon Frontier Model Research. It is a model, not a chat app, and the product page does not list an Ergo subscription. On Amazon Bedrock the product page states $1 per million input tokens, $3 per million output tokens, and $0.03 per million cached input tokens (as of 2026-12-01). That headline is the Global cross-region rate. The US rate is higher, and cache write is a separate line, both on the Ergo pricing page. The weights are free to download under the Amazon Ergo Open-Weights License. Not the same product as ErgoAI (joinergo.com).",
    sourceUrl: PRODUCT_URL,
    sourceKind: "product-page",
    ...provenance,
  },
  freeTier: {
    value: {
      available: false,
      summary:
        "The Ergo pricing page lists per-token rates and does not list an Ergo subscription or an Ergo-specific free allowance. The weights are free to download under the Amazon Ergo Open-Weights License, but the default MXFP4 checkpoint is 626 GB, so the download is not a free tier of use.",
    },
    note: "The product page and the model card were also read on 2026-12-01 and also do not list a subscription or an Ergo-specific allowance. Whether general AWS account credits cover Ergo was not stated on the Ergo pages read that day, so this file does not claim they do. Download size is from the Hugging Face model card.",
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  plans: {
    value: [
      {
        name: "Global cross-region inference",
        price: "$1.00 input / $3.00 output per 1M tokens",
        period: "",
        limits:
          "Standard tier on the Ergo pricing page. Cache read $0.03 per 1M tokens. Cache write (30-minute TTL) $1.25 per 1M tokens. Flex and Batch are the same rate for this model. This is the headline rate.",
      },
      {
        name: "US cross-region inference",
        price: "$1.10 input / $3.30 output per 1M tokens",
        period: "",
        limits:
          "Standard tier on the Ergo pricing page. Cache read $0.033 per 1M tokens. Cache write (30-minute TTL) $1.375 per 1M tokens. Flex and Batch are the same rate for this model.",
      },
    ],
    note: "Same figures on the Bedrock model card (Global CRIS and US CRIS, Standard tier) and on the Ergo pricing page (Standard, Flex, and Batch tables). Turbo is not a priced row. There is no consumer subscription to name.",
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  apiPricing: {
    value:
      "Per 1M tokens, as of 2026-12-01. Global cross-region inference, Standard: input $1.00, output $3.00, cache read $0.03, cache write (30-minute TTL) $1.25. US cross-region inference, Standard: input $1.10, output $3.30, cache read $0.033, cache write $1.375. The Ergo pricing page repeats those four numbers for Flex and for Batch. The headline $1 / $3 / $0.03 rate is Global, not US, and the $0.03 figure is cache read, not cache write. Turbo mode is a limited preview. The announcement and the Hugging Face card say its price will be announced later. The product page states the 2,200 output tokens per second preview and does not state a Turbo price.",
    note: `Read on ${PRICING_URL} and the model card. The service-wide Bedrock Flex discount does not apply to this model: Ergo's own pages price Flex the same as Standard.`,
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  platforms: {
    value: ["Amazon Bedrock API", "Downloadable weights on Hugging Face (Amazon-FMR/Ergo)"],
    note: "Not a consumer chat app. Self-hosting is a weights download (default MXFP4 checkpoint 626 GB), not a laptop install, so this file does not list a local or offline platform.",
    sourceUrl: PRODUCT_URL,
    sourceKind: "product-page",
    ...provenance,
  },
  models: {
    value: [
      "Amazon Ergo-1.0. Foundation model ID amazon.ergo-1.0. The model card says it is available through US Geo cross-region inference (us.amazon.ergo-1.0) and Global cross-region inference (global.amazon.ergo-1.0) only, and that in-region inference is not supported. Sample code on the model card uses those profile IDs.",
    ],
    sourceUrl: MODEL_CARD_URL,
    ...provenance,
  },
  features: {
    value: [
      "Open-weights mixture-of-experts model from Amazon Frontier Model Research. The model card says 1.1 trillion total parameters, 55 billion active per token, a 1M-token context window, and a 128K max output (131,072). Input and output are text. Launch date December 1, 2026. Lifecycle Active, with at least a 45-day end-of-life notice.",
      "The Hugging Face card adds 256 routed experts (8 active per token) plus 1 shared expert, and download sizes of 626 GB for MXFP4 (Amazon-FMR/Ergo), 1.17 TB for MXFP8, and 2.22 TB for BF16. The model API reports private false and gated false.",
      "Official sources disagree on the knowledge cutoff. The Bedrock model card says May 2026. The Hugging Face card says June 2026. The announcement does not state a month. This file does not pick one.",
      "The coding-tools guide says Amazon Ergo-1.0 always reasons, that a reasoning effort of none returns HTTP 400, and that the output limit should be at least 8,192 tokens.",
      "The model card says over 400 output tokens per second on Bedrock. The product page's fast-task line says 400. Turbo mode is a limited preview at 2,200 output tokens per second on Trainium3SR. The announcement says Turbo pricing will be announced later.",
      "Availability is US Geo and Global cross-region inference only. What's New says Amazon Ergo is not available in China. On the model card's regional table, ap-east-1 (Hong Kong), me-central-1 (UAE), me-central-2 (Saudi Arabia), and me-south-1 (Bahrain) show neither In-Region, Geo, nor Global. US Geo source regions on that table are us-east-1, us-east-2, us-west-1, and us-west-2.",
      "The model card lists Responses, Chat Completions, Converse, and InvokeModel on bedrock-runtime, plus streaming, prompt caching, client-side tool use, server-side web search, structured outputs, system prompts, invocation logs, Guardrails, summarized reasoning, batch inference, and application inference profiles. It lists Knowledge Bases, intelligent prompt routing, count tokens, and watermarking as not supported.",
      "Official docs list Claude Code (needs a LiteLLM proxy), Codex CLI, Kiro, and OpenCode. The announcement says SGLang and vLLM support the weights from day one, and that fine-tuning and hosting on SageMaker AI use ready-made recipes.",
      "The license document is titled Amazon Ergo Open-Weights License, effective December 1, 2026. It is free of charge and allows running, fine-tuning, modifying, redistributing, and commercial products, subject to the Acceptable Use Policy. A Model-as-a-Service business over US$20 million in combined gross revenue in any consecutive 12 months needs a separate written agreement before offering the model or a custom version as a service. The AWS product-page FAQ writes the name as Amazon Ergo Open Weight License. Hugging Face tags it license:other and license_name amazon-ergo-open-weight-license. This listing says open-weights.",
      "Amazon reports that Ergo ranks first among U.S. open-weights models on all seven coding benchmarks in the December 1, 2026 announcement. On that page DeepSWE is 74.2 and second among the models shown, AutomationBench-AA is 70.0 and marked as an independently run public leaderboard, Terminal-Bench Science 0.1 is 21.3 and fourth among the models shown, and FMR-Bench AI SWE is 65.4 against Opus 5.5 at 85.3 and GPT-6 Astra at 80.8 on Amazon's held-out eval. Unmarked scores are Amazon's own runs.",
      "On Bedrock the model card says zero data retention and zero operator access, and that data is not used to train models. What's New adds that this is subject to automated abuse detection, and that AWS offers IP indemnity for outputs of generally available Amazon models, including Ergo, on Bedrock. The announcement says customers who fine-tune or self-host are responsible for evaluating and safeguarding their own deployments.",
    ],
    note: `Model card, coding-tools guide (${CODING_TOOLS_URL}), license (${LICENSE_URL}), announcement (${ANNOUNCEMENT_URL}), AWS News Blog (${BLOG_URL}), What's New (${WHATS_NEW_URL}), product page, and ${HF_URL}, all read ${CHECKED_AT}. Benchmark lines are Amazon's claims, including the scores Amazon marks as independently run.`,
    sourceUrl: MODEL_CARD_URL,
    ...provenance,
  },
  privacy: {
    value: {
      trainsOnData: false,
      retention:
        "On Amazon Bedrock, the model card says zero data retention and zero operator access, and that your data is never accessed or used to train models. What's New says this is subject to automated abuse detection.",
      policyUrl: MODEL_CARD_URL,
    },
    note: "trainsOnData false is the Bedrock path only. The announcement says customers who fine-tune or self-host Ergo are responsible for evaluating and safeguarding their own deployments. AWS IP indemnity for Ergo outputs on Bedrock is on the What's New post, not a promise about a self-hosted copy.",
    sourceUrl: MODEL_CARD_URL,
    ...provenance,
  },
  usageLimits: {
    value: {
      commercialUse:
        "The Amazon Ergo Open-Weights License, effective December 1, 2026, is free of charge. It allows running, fine-tuning, modifying, redistributing, and building the model into commercial products, subject to the Acceptable Use Policy. A Model-as-a-Service business whose combined gross revenue exceeds US$20 million in any consecutive 12 months needs a separate written agreement with Amazon before offering the model or a custom version as a service. The license forbids using Ergo to reverse engineer or reconstruct its training data.",
      other: [
        "Context window 1M tokens. Maximum output 128K tokens (131,072).",
        "Text in and text out. The Hugging Face card says this release cannot read images, screenshots, or diagrams.",
        "Always reasons. The coding-tools guide says a reasoning effort of none returns HTTP 400, and says to set an output limit of at least 8,192 tokens.",
        "In-region inference is not supported. Profiles on the model card are global.amazon.ergo-1.0 and us.amazon.ergo-1.0.",
        "Official sources disagree on the knowledge cutoff: the Bedrock model card says May 2026 and the Hugging Face card says June 2026. The announcement does not state a month.",
        "Default MXFP4 weights at Amazon-FMR/Ergo are 626 GB. MXFP8 is 1.17 TB. BF16 is 2.22 TB.",
        "Turbo mode is a limited preview at 2,200 output tokens per second. The announcement says its price will be announced later.",
      ],
    },
    note: `License text: ${LICENSE_URL}. Context, modalities, and profiles: model card. Reasoning floor: ${CODING_TOOLS_URL}. Download sizes and the June 2026 cutoff: ${HF_URL}.`,
    sourceUrl: LICENSE_URL,
    ...provenance,
  },
  changelog: [
    {
      date: CHECKED_AT,
      field: "apiPricing",
      summary:
        "First fact file. Open-weights model on Bedrock, billed per token. Global and US rates include cache read and cache write. Flex and Batch match Standard for this model. Turbo price was not announced. No Ergo subscription was listed. The default weights download is 626 GB.",
      updatesSummary: "First Ergo rates. Flex matches Standard. Turbo price not announced.",
    },
  ],
} satisfies ToolFacts;
