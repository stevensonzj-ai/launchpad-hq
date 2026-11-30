import type { ToolFacts } from "./types";

export default {
  slug: "qwen",
  lifecycle: "active",
  company: {
    value: "Powered by Alibaba Cloud",
    sourceUrl: "https://qwen.ai/",
    checkedAt: "2026-10-14",
    gatheredBy: "research-analyst",
    verifiedBy: "ra",
    verifiedAt: "2026-10-14",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary: "free to use, open to all",
    },
    note: "Recheck 2026-11-14: qwen.ai/ visible text did not state that the product is free to use or open to all. This line stays as last recorded on 2026-10-14.",
    sourceUrl: "https://qwen.ai/",
    sourceKind: "product-page",
    checkedAt: "2026-10-14",
    gatheredBy: "research-analyst",
    status: "unverified",
  },
  platforms: {
    value: ["Web", "iOS", "Android", "macOS", "Windows"],
    note: 'From the footer "Try Qwen" list.',
    sourceUrl: "https://qwen.ai/",
    checkedAt: "2026-10-14",
    gatheredBy: "research-analyst",
    verifiedBy: "ra",
    verifiedAt: "2026-10-14",
    status: "verified",
  },
  apiPricing: {
    value:
      "Qwen4-Max (qwen4-max), per 1M tokens, same price in thinking and non-thinking modes, with no input-length tiers. International (Singapore): $1.50 input and $4.50 output; cache read $0.075. Beijing and Global (Frankfurt, Hong Kong, Tokyo, and US Virginia): $1.413 input and $4.24 output; cache read $0.071. Free quota is Singapore only. The free-quota page says each model typically has 1,000,000 tokens, valid for 90 days from account activation when the model was already listed, or from the model's release date when it is released later. The pricing page says other regions have no free quota.",
    note: "QwenCloud pricing page and the free-quota page, both read 2026-11-20. The model page agrees on the $1.50 / $4.50 and $1.413 / $4.24 rates and says batch inference is not supported. Cache-write prices on the same table were not copied here. The earlier 'application approval' start date was not on the free-quota page.",
    sourceUrl: "https://docs.qwencloud.com/developer-guides/getting-started/pricing",
    checkedAt: "2026-11-20",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  features: {
    value: [
      "Qwen4-Max (model id qwen4-max) is the production model. The preview page, re-read 2026-11-20, says production Qwen4-Max is available and recommended. Context length is 1,000,000 tokens. Input is text, image, and video; output is text. The model page says batch inference is not supported. Recorded on this row, not as a new row.",
      "Qwen4-Max-Preview (model id qwen4-max-preview) ran from 10:00 on 2026-11-11 and ends at 24:00 on 2026-11-25 (UTC+8). It is Token Plan only. Pay-as-you-go is not supported. The preview page says the model is retired after that window. Context length is 1M tokens. Maximum output is 393,216 tokens, shared by thinking and the final answer. Recorded here, not as a new row, because the preview ends. Use production Qwen4-Max.",
      "Qwen-Image-2.1 weights were released on 2026-09-20, on Hugging Face and ModelScope, per the Qwen-Image-2.1 repository read on 2026-11-23. The Qwen Research License Agreement, release date 2026-09-20, says non-commercial means research or evaluation, grants those rights for non-commercial purposes, and says commercial use needs a separate license. This is not a 2026-11-23 release. Recorded on this row, not as a new row.",
      "Qwen-Audio-3.1-Live (model id qwen-audio-3.1-live) is a real-time, full-duplex voice model on Alibaba Cloud Model Studio, per its model page (last updated 2026-11-23, read 2026-11-30). Input and output are text and audio. It supports function calling. In Client mode your application handles tasks; in Responses mode Model Studio calls a backend model you specify, which is billed separately on its own token usage. Billing is per second of session time, with a 3-second minimum per session: $0.000710 per second in Singapore and $0.000471 per second in China (Beijing). Up to 5 WebSocket connections at once. System instructions plus function configuration are limited to 65,536 tokens. The page does not state an end date for these rates. Recorded on this row, not as a new row.",
    ],
    note: "The preview page was re-read 2026-11-23 at https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview. It still says the preview ends at 24:00 on 2026-11-25 (UTC+8) and that the model is retired after that window. It does not publish a post-preview price. Production Qwen4-Max rates were not re-read, and they stay on apiPricing with checkedAt 2026-11-20. Qwen-Image-2.1 was read at https://github.com/QwenLM/Qwen-Image-2.1 and https://github.com/QwenLM/Qwen-Image-2.1/blob/main/LICENSE. Qwen-Audio-3.1-Live was read 2026-11-30 at https://www.alibabacloud.com/help/en/model-studio/qwen-audio-3-1-live; the Qwen4-Max and Qwen-Image-2.1 bullets were not re-read on 2026-11-30.",
    sourceUrl: "https://www.alibabacloud.com/help/en/model-studio/qwen-audio-3-1-live",
    sourceKind: "announcement",
    checkedAt: "2026-11-30",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-30",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-11-30",
      field: "features",
      summary:
        "X-watch: Qwen-Audio-3.1-Live model page read. Full-duplex real-time voice on Model Studio, Client and Responses modes, function calling, $0.000710/s Singapore and $0.000471/s Beijing, 3-second minimum per session. Not a new row.",
    },
    {
      date: "2026-11-23",
      field: "features",
      summary:
        "Preview page re-read: Qwen4-Max-Preview still ends at 24:00 on 2026-11-25 (UTC+8) and is retired after that window. No post-preview price is published. Qwen-Image-2.1 weights were released on 2026-09-20 under the Qwen Research License. Commercial use needs a separate license. Not a new row.",
    },
    {
      date: "2026-11-20",
      field: "features",
      summary:
        "Preview page re-read: Qwen4-Max-Preview is Token Plan only from 2026-11-11 10:00 through 2026-11-25 24:00 (UTC+8), then retired. Production Qwen4-Max is available and recommended. Singapore and other-region rates were re-read and unchanged.",
    },
    {
      date: "2026-11-16",
      field: "apiPricing",
      summary:
        "X-watch: Qwen4-Max is the production model. Singapore $1.50 / $4.50 per 1M, other listed regions $1.413 / $4.24, cache read $0.075 or $0.071. Preview still retires at 24:00 on 2026-11-25 (UTC+8).",
    },
    {
      date: "2026-11-12",
      field: "features",
      summary:
        "X-watch: Qwen4-Max-Preview is Token Plan only from 2026-11-11 10:00 through 2026-11-25 24:00 (UTC+8), then retired. Noted on this row instead of a new row.",
    },
    {
      date: "2026-10-14",
      field: "company",
      summary: 'Quoted footer "Powered by Alibaba Cloud". Dropped inferred Qwen Cloud API pricing.',
    },
  ],
} satisfies ToolFacts;
