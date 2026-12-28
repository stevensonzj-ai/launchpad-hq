import type { ToolFacts } from "./types";

const PRICING_URL = "https://docs.z.ai/guides/overview/pricing";
const MODEL_URL = "https://docs.z.ai/guides/llm/glm-5.4";
const PLAN_URL = "https://docs.z.ai/devpack/overview";
const PRIVACY_URL = "https://docs.z.ai/legal-agreement/privacy-policy";
const CHECKED_AT = "2026-12-03";

const provenance = {
  checkedAt: CHECKED_AT,
  gatheredBy: "cursor",
  verifiedBy: "cursor-recheck",
  verifiedAt: CHECKED_AT,
  status: "verified" as const,
};

/**
 * Z.ai (GLM). New catalog row. Pages re-read 2026-12-03.
 * The Z.ai privacy policy names a Singapore controller and says personal data
 * is generally processed in Singapore. A Beijing company appears on the
 * AutoClaw privacy page, which is a different product, so it is not used here.
 */
export default {
  slug: "z-ai",
  lifecycle: "active",
  officialUrl: {
    value: "https://z.ai",
    note: "API docs live at docs.z.ai. The GLM-5.4 page is the model source.",
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  displayName: {
    value: "Z.ai (GLM)",
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  company: {
    value: "Jingsheng Hengxing Technology Pte. Ltd.",
    note: "The Z.ai privacy policy (last update September 29, 2025) names JINGSHENG HENGXING TECHNOLOGY PTE.LTD, registered at 10 Anson Road, #26-03, International Plaza, Singapore 0759903, as the controller, and says personal data is generally processed in Singapore. The AutoClaw privacy page names 北京智谱华章科技股份有限公司 in Beijing. That page is for AutoClaw, not this API listing, so the company field follows the Z.ai policy.",
    sourceUrl: PRIVACY_URL,
    ...provenance,
  },
  verdict: {
    value:
      "Z.ai (GLM) is an API plus a GLM Coding Plan. The pricing page lists GLM-5.4 at $1.40 input, $0.26 cached input, and $4.40 output per 1M tokens, and it lists some older Flash models as Free. The coding-plan overview says plans start at 18 USD per month.",
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  freeTier: {
    value: {
      available: true,
      summary:
        "The API pricing page lists GLM-4.7-Flash, GLM-4.5-Flash, and GLM-4.6V-Flash as Free for input, cached input, storage, and output. A consumer chat free tier was not on the pages read.",
    },
    note: "GLM-5.4 itself is a paid per-token model. The free lines are the older Flash models on the same pricing page.",
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  plans: {
    value: [
      {
        name: "Free API models",
        price: "$0",
        period: "",
        limits: "GLM-4.7-Flash, GLM-4.5-Flash, and GLM-4.6V-Flash are listed as Free on the API pricing page.",
      },
      {
        name: "GLM Coding Plan",
        price: "From $18",
        period: "month",
        limits:
          "The overview says plans start at 18 USD per month and names Lite, Pro, and Max. That page lists credit allowances and does not list a dollar price for each tier. A current per-tier price table was not on the pages read, so those tier prices are omitted.",
      },
    ],
    note: "The April 2026 migration notice shows example Lite, Pro, and Max prices and labels them for reference only. The July 2026 plan notice points readers to a subscription page for current prices. That table was not the page read on 2026-12-03, so it is not copied here.",
    sourceUrl: PLAN_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  apiPricing: {
    value:
      "Per 1M tokens, as of 2026-12-03. GLM-5.4 and GLM-5.3: input $1.40, cached input $0.26, output $4.40. GLM-5.3-Flash: input $0.15, cached input $0.03, output $0.50. GLM-5.3-FlashX: input $0.37, cached input $0.075, output $1.25. Cached-input storage is labelled Limited-time Free. The pricing page does not publish an end date for that label, so it is not folded into the token price.",
    sourceUrl: PRICING_URL,
    sourceKind: "plans-page",
    ...provenance,
  },
  models: {
    value: [
      "glm-5.4. The model page lists video, image, text, and file input, text output, a 1M context, and a 128K maximum output. It says the GLM Coding Plan includes GLM-5.4, and that weekly-quota plans get 1.5 times the GLM-5.3 weekly quota.",
    ],
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  features: {
    value: [
      "Z.ai says GLM-5.4 is its first flagship on a Loop Transformer that reuses 28 layers of the GLM-5 base, and that it reaches intelligence levels comparable to 2T–3T parameter models. Those are Z.ai's own comparisons, not a single parameter count for the model.",
      "The coding-plan overview says that from November 24 to December 24, GLM-5.3-Flash usage is charged at 50% of the original quota rate. The page does not print a year.",
      "Hugging Face lists GLM-5.4 weights at https://huggingface.co/zai-org/GLM-5.4, last modified 2026-12-23, under the GLM-5.4 License. The license grants MIT-style permission and requires a Model-as-a-Service business whose aggregate revenue exceeds 1 billion US dollars over any consecutive 12 months to pass Z.AI's security review before commercial use. License: https://huggingface.co/zai-org/GLM-5.4/raw/main/LICENSE",
    ],
    note: `The GLM-5.4 Hugging Face weights and license were checked 2026-12-28. Model page ${MODEL_URL}. Coding-plan overview ${PLAN_URL}. Those two pages were last read ${CHECKED_AT}. API prices were not changed.`,
    sourceUrl: "https://huggingface.co/zai-org/GLM-5.4",
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
  },
  privacy: {
    value: {
      trainsOnData: true,
      retention:
        "The Z.ai privacy policy says personal data is generally processed in Singapore, and that the company may use information it collects to train and improve its models. API customers are pointed at a separate data-processing addendum.",
      policyUrl: PRIVACY_URL,
    },
    note: "trainsOnData follows the consumer privacy policy's improve-and-develop purpose. It is not a reading of the API addendum's customer-data terms.",
    sourceUrl: PRIVACY_URL,
    ...provenance,
  },
  usageLimits: {
    value: {
      other: [
        "GLM-5.4 context window 1M tokens. Maximum output 128K tokens.",
        "Input is video, image, text, and file. Output is text.",
        "Cached-input storage is labelled Limited-time Free, with no end date on the pricing page.",
      ],
    },
    sourceUrl: MODEL_URL,
    ...provenance,
  },
  changelog: [
    {
      date: "2026-12-28",
      field: "features",
      summary:
        "Catalog watch: GLM-5.4 weights are on Hugging Face under the GLM-5.4 License. Model-as-a-Service businesses above $1B USD revenue must pass Z.AI's security review. API prices unchanged.",
    },
    {
      date: CHECKED_AT,
      field: "apiPricing",
      summary:
        "First fact file. GLM-5.4 is $1.40 / $0.26 / $4.40 per 1M tokens. Cached-input storage stays Limited-time Free with no end date. Coding plans start at 18 USD per month on the overview.",
      updatesSummary: "First GLM-5.4 rates. Coding plans start at $18.",
    },
  ],
} satisfies ToolFacts;
