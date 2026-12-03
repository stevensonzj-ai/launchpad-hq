import type { ToolFacts } from "./types";

const PRICING_URL = "https://platform.stepfun.ai/docs/en/guides/pricing/details";
const MODEL_URL = "https://platform.stepfun.ai/docs/en/guides/models/step-5";
const PREVIEW_URL = "https://www.stepfun.com/step-5-preview";
const PRIVACY_ZH_URL = "https://platform.stepfun.com/docs/zh/agreement/userprivacy";
const PRIVACY_EN_URL = "https://platform.stepfun.ai/legal/privacy-policy-en.html";
const CHECKED_AT = "2026-12-03";

const provenance = {
  checkedAt: CHECKED_AT,
  gatheredBy: "cursor",
  verifiedBy: "cursor-recheck",
  verifiedAt: CHECKED_AT,
  status: "verified" as const,
};

/**
 * StepFun (Step 5). New catalog row. Pages re-read 2026-12-03.
 * The Chinese open-platform privacy policy and the English privacy policy
 * name different controllers. Both are recorded. Parameter counts are quoted
 * only for Step 5 Preview, which is the page that states them.
 */
export default {
  slug: "stepfun",
  lifecycle: "active",
  officialUrl: {
    value: "https://platform.stepfun.ai/",
    note: "Open platform. The Step 5 model page is the English docs URL in sourceUrl.",
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  displayName: {
    value: "StepFun (Step 5)",
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  company: {
    value: "StepFun",
    note: "The Chinese open-platform privacy policy (effective 2026-09-28) names 上海阶跃星辰智能科技股份有限公司, registered at 上海市徐汇区云锦路701号30层, and says personal information collected during domestic operations is stored in mainland China and is not currently sent abroad. The English privacy policy (effective 28/11/2025) names SPARKLING AI PTE. LTD. as the controller and does not repeat that storage sentence.",
    sourceUrl: PRIVACY_ZH_URL,
    ...provenance,
  },
  verdict: {
    value:
      "StepFun (Step 5) is an API model, not a chat app with a listed free plan. The model page lists id step-5, a 1M-token context, text, image, and video input, text output, and a 64K maximum output. The pricing page lists step-5 at $1.00 input on a cache miss, $0.10 on a cache hit, and $2.70 output per 1M tokens, and it says the same rates apply to step-5-preview.",
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  freeTier: {
    value: {
      available: false,
      summary:
        "The pricing page lists per-token rates and account tiers that start from a cash top-up. It does not list a zero-dollar token allowance.",
    },
    note: "Individual accounts must complete identity verification. The lowest listed tier is a cumulative top-up under $15. That is still a paid balance, not a free allowance.",
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  plans: {
    value: [
      {
        name: "step-5",
        price: "$1.00 input / $0.10 cached input / $2.70 output per 1M tokens",
        period: "",
        limits:
          "Cache-miss input price includes writing new content to the cache. Output tokens include reasoning tokens and the final answer. step-5-preview is the same three rates.",
      },
    ],
    note: "USD per 1M tokens, from the pricing details page. No end date is published for these rates.",
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  apiPricing: {
    value:
      "Per 1M tokens, as of 2026-12-03: step-5 input $1.00 on a cache miss, $0.10 on a cache hit, output $2.70. step-5-preview uses the same three rates. The pricing page says the cache-miss price includes the cache write, and that output tokens include the model's reasoning process and the final answer.",
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  models: {
    value: [
      "step-5. The model page lists a 1M-token context, text, image, and video input, text output, a 64K maximum output, and reasoning effort low, medium, high, xhigh, and max. It supports the Chat Completions, Messages, and Responses APIs.",
    ],
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  features: {
    value: [
      "StepFun's Step 5 Preview page, which is about Step 5 Preview and not the step-5 model id, says that preview is a sparse mixture-of-experts model with 600B total parameters and 27B active per token, a 1M-token context, and vision input.",
      "The same page says the model will be released with open weights on October 15. It does not print a year. On 2026-12-03 the sentence was still in the future tense, so this file does not say the weights are already up.",
    ],
    note: `Parameter counts and the open-weights sentence are from ${PREVIEW_URL}, read ${CHECKED_AT}. They are not copied onto the step-5 model id.`,
    sourceUrl: PREVIEW_URL,
    sourceKind: "product-page",
    ...provenance,
  },
  privacy: {
    value: {
      retention:
        "The Chinese open-platform privacy policy says personal information collected during domestic operations is stored in mainland China, and that it is not currently transferred abroad. The English privacy policy names a different controller, SPARKLING AI PTE. LTD., and does not repeat that storage sentence.",
      policyUrl: PRIVACY_ZH_URL,
    },
    note: `Chinese policy: ${PRIVACY_ZH_URL}. English policy: ${PRIVACY_EN_URL}. Both read ${CHECKED_AT}.`,
    sourceUrl: PRIVACY_ZH_URL,
    ...provenance,
  },
  usageLimits: {
    value: {
      other: [
        "Context window 1M tokens. Maximum output 64K tokens.",
        "Input is text, image, and video. Output is text.",
        "Reasoning effort values on the model page: low, medium, high, xhigh, max.",
      ],
    },
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  changelog: [
    {
      date: CHECKED_AT,
      field: "apiPricing",
      summary:
        "First fact file. step-5 is $1.00 / $0.10 / $2.70 per 1M tokens. No zero-dollar allowance was listed. Step 5 Preview's parameter counts stay on the preview page.",
      updatesSummary: "First Step 5 API rates. No free token allowance listed.",
    },
  ],
} satisfies ToolFacts;
