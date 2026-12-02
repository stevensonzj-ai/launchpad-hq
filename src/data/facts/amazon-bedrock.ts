import type { ToolFacts } from "./types";

/**
 * Amazon Bedrock: first fact file, stale-facts batch 4 (catalog audit 20),
 * 2026-10-29. Read twice, blind, on aws.amazon.com and docs.aws.amazon.com.
 * Both readers agree: no Bedrock free tier of its own. New AWS accounts on the
 * AWS Free plan get $100 in credits plus up to $100 more for exploring services
 * (up to $200), valid for 6 months (the plan closes when the credit runs out or
 * after 6 months), and Bedrock is available on it. The row's "limited model
 * usage for first 2 months" is gone. Pay as you go per token with On-Demand
 * Standard, Flex (50% discount) and Priority (75% premium) tiers, Batch about
 * 50% lower, and hourly Provisioned Throughput. Anthropic per-token prices were
 * not visible, and the last 18k characters of the pricing page were unread.
 * Model providers cannot see prompts or completions (data-protection docs). The
 * explicit "content is not used to improve base models" line is from the
 * Bedrock FAQ, read by one reader only.
 *
 * Catalog audit 21 (Research Analyst browser check, 2026-10-29): the Bedrock
 * pricing page states no free tier (the only $0 items are managed Knowledge
 * Base parsing, embeddings and reranking, and the regex and word Guardrails
 * filters), and aws.amazon.com/free lists Bedrock under "Get started for free
 * with up to $200 in credits". Those credits are the general new-account
 * ones, not a Bedrock allowance. Cost tier stays PAID.
 */
export default {
  slug: "amazon-bedrock",
  lifecycle: "active",
  freeTier: {
    value: {
      available: false,
      summary: "No Bedrock free tier of its own: new AWS accounts on the AWS Free plan get $100 in credits plus up to $100 more for exploring services (up to $200), valid for 6 months, and Bedrock is available on that plan."
    },
    sourceUrl: "https://aws.amazon.com/free/",
    sourceKind: "plans-page",
    checkedAt: "2026-11-20",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified"
  },
  plans: {
    value: [
      {
        name: "On-Demand",
        price: "Pay per token",
        period: "",
        limits: "Standard, Flex (50% discount) and Priority (75% premium) tiers"
      },
      {
        name: "Batch",
        price: "About 50% lower than On-Demand",
        period: "",
        limits: "Select models"
      },
      {
        name: "Provisioned Throughput",
        price: "Hourly per model unit",
        period: "",
        limits: "No commitment, 1-month or 6-month terms; a Reserved tier is priced through the account team"
      }
    ],
    note: "As of 2026-10-29. Guardrails, Knowledge Bases and Model Evaluation are billed by unit.",
    sourceUrl: "https://aws.amazon.com/bedrock/pricing/",
    sourceKind: "plans-page",
    checkedAt: "2026-11-20",
    gatheredBy: "research-analyst",
    verifiedBy: "ra-recheck",
    verifiedAt: "2026-11-20",
    status: "verified"
  },
  apiPricing: {
    value: "Per 1M tokens, input / output, US On-Demand Standard: Mistral Large 3 $0.50 / $1.50; DeepSeek v3.2 $0.62 / $1.85; Gemma 4 31B $0.14 / $0.40. Anthropic and Amazon Nova prices were not visible in the text read.",
    sourceUrl: "https://aws.amazon.com/bedrock/pricing/",
    sourceKind: "plans-page",
    checkedAt: "2026-11-20",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified"
  },
  models: {
    value: [
      "Amazon Ergo-1.0 (foundation model ID amazon.ergo-1.0; inference profiles global.amazon.ergo-1.0 and us.amazon.ergo-1.0). Text in, text out. The model card says in-region inference is not supported."
    ],
    note: "Added 2026-12-01 from the Ergo model card. This does not re-check the rest of the Bedrock model list.",
    sourceUrl: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html",
    checkedAt: "2026-12-01",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-01",
    status: "verified"
  },
  features: {
    value: [
      "Amazon Ergo-1.0 is on Bedrock as of 2026-12-01. The Ergo pricing page lists Global cross-region inference at $1.00 input, $3.00 output, $0.03 cache read, and $1.25 cache write (30-minute TTL) per 1M tokens, and US cross-region inference at $1.10, $3.30, $0.033, and $1.375. For this model, Standard, Flex, and Batch are the same rate. That does not change the service-wide Flex discount already recorded on the On-Demand plan."
    ],
    note: "Ergo-specific rates from the Ergo pricing page and the Ergo model card. The general Bedrock pricing page was not re-read on 2026-12-01. Do not apply the On-Demand Flex 50% discount to Amazon Ergo-1.0.",
    sourceUrl: "https://aws.amazon.com/products/ergo/pricing/",
    sourceKind: "plans-page",
    checkedAt: "2026-12-01",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-01",
    status: "verified"
  },
  privacy: {
    value: {
      policyUrl: "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html"
    },
    note: "Model providers \"don't have access to Amazon Bedrock logs or to customer prompts and completions.\" You choose the AWS Region where content is stored (AWS data privacy FAQ). One reader also quotes the Bedrock FAQ: \"your content is not used to improve the base models and is not shared with any model providers\"; the other did not read that page, so that line is not treated as verified. Abuse-detection, retention and cross-region pages were not read.",
    sourceUrl: "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    checkedAt: "2026-10-29",
    gatheredBy: "research-analyst",
    verifiedBy: "claude-recheck",
    verifiedAt: "2026-10-29",
    status: "verified"
  },
  changelog: [
    {
      date: "2026-12-01",
      field: "features",
      summary: "Amazon Ergo-1.0 added, with Global and US token rates from the Ergo pricing page. For Ergo, Flex and Batch match Standard.",
      updatesSummary: "Amazon Ergo-1.0 rates added. Flex matches Standard for Ergo."
    },
    {
      date: "2026-10-29",
      field: "freeTier",
      summary: "Browser check (audit 21): confirmed no Bedrock-specific free tier; the only credits are the general new-AWS-account ones. Cost tier stays PAID."
    },
    {
      date: "2026-10-29",
      field: "freeTier",
      summary: "First fact file: no Bedrock free tier; AWS Free plan credits (up to $200 over 6 months) replace \"first 2 months\"; pay per token."
    }
  ],
} satisfies ToolFacts;
