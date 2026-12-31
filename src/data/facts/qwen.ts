import type { ToolFacts } from "./types";

export default {
  slug: "qwen",
  lifecycle: "active",
  company: {
    value: "Powered by Alibaba Cloud",
    sourceUrl: "https://qwen.ai/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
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
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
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
      "Qwen4-35B-A3B (Hugging Face repo Qwen/Qwen4-35B-A3B) was released in December 2026; the Hugging Face blog is dated December 4, 2026. The repo LICENSE file is Apache 2.0, unlike the Qwen Research License noted on this row for Qwen-Image-2.1. The model card says \"35B with 3B activated, plus 20B n-gram embedding and 2B MTP\" and a native context of 1,048,576 tokens; that blog gives different totals (about 35B main parameters, about 3.8B active per token, about 20.5B per-layer n-gram embedding, about 56B total). Official Qwen checkpoints are BF16 (about 114 GB) and FP8 (about 60 GB, repo Qwen/Qwen4-35B-A3B-FP8) only, with no official AWQ and no Qwen-org GGUF; community GGUF ggml-org/Qwen4-35B-A3B-GGUF has Q2_K (about 28 GB), Q4_K_M (about 33 GB), and Q8_0 (about 49 GB). Unsloth's Qwen4 docs say to start with UD-IQ4_XS on a 24 GB setup, and that 3-bit GGUFs run on 18 GB of RAM with about 20 GB of engram kept on SSD (try 3-bit UD-IQ3_XXS with a short context when total memory is 18 GB); on Ollama, ollama run qwen4:35b-a3b is the same as qwen4 and qwen4:latest (listed as 36 GB to 37 GB), qwen4:35b-a3b-q4_K_M is 37 GB, and the BF16 tags are 114 GB. Recorded on this row, not as a new row.",
      "The Qwen-Audio-4 series was released 2026-12-30, per Alibaba Cloud Model Studio's newly released models page. qwen-audio-4-live is a next-generation, natively full-duplex speech interaction model service, billed at $0.00065 per active second and $0.000325 per standby second. qwen-audio-4-asr does speaker-diarized transcription at $0.00003 per second of audio; a qwen-audio-4-asr-streaming variant is also listed. qwen-audio-4-tts is $0.2 per 10,000 characters and is multilingual. Recorded on this row, not as a new row. Sources: https://www.alibabacloud.com/help/en/model-studio/newly-released-models, https://www.qwencloud.com/models/qwen-audio-4-live, https://www.qwencloud.com/models/qwen-audio-4-asr, and https://www.qwencloud.com/models/qwen-audio-4-tts",
      "Qwen-Image-3.5 was released 2026-12-30. It does image generation and editing, accepts up to 10 reference images in a single request, and can output four-channel RGBA (transparent) images. International price per image: $0.008 input, $0.012 output at 1K, and $0.024 output at 2K. Beijing/Global CNY: 0.05 input, 0.08 output at 1K, and 0.16 output at 2K. Recorded on this row, not as a new row. Sources: https://help.aliyun.com/en/model-studio/qwen-image-3-5 and https://docs.qwencloud.com/developer-guides/getting-started/model-prices",
    ],
    note: "The Qwen-Audio-4 series and Qwen-Image-3.5 were checked 2026-12-31. Qwen-Audio-3.1-Live stays on this row; it was not re-read on 2026-12-31 and is not described as replaced or retired. The preview page was re-read 2026-11-23 at https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview. It still says the preview ends at 24:00 on 2026-11-25 (UTC+8) and that the model is retired after that window. It does not publish a post-preview price. Production Qwen4-Max rates were not re-read, and they stay on apiPricing with checkedAt 2026-11-20. Qwen-Image-2.1 was read at https://github.com/QwenLM/Qwen-Image-2.1 and https://github.com/QwenLM/Qwen-Image-2.1/blob/main/LICENSE. Qwen-Audio-3.1-Live was read 2026-11-30 at https://www.alibabacloud.com/help/en/model-studio/qwen-audio-3-1-live. Qwen4-35B-A3B was read 2026-12-04 at https://huggingface.co/Qwen/Qwen4-35B-A3B, https://huggingface.co/Qwen/Qwen4-35B-A3B/blob/main/LICENSE, https://huggingface.co/blog/qwen4, https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8, https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF, https://ollama.com/library/qwen4/tags, and https://unsloth.ai/docs/models/qwen4. The Qwen4-Max, Qwen-Image-2.1, Qwen-Audio-3.1-Live, and Qwen4-35B-A3B bullets were not re-read on 2026-12-31.",
    sourceUrl: "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
    sourceKind: "announcement",
    checkedAt: "2026-12-31",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-31",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-31",
      field: "features",
      summary:
        "Catalog watch: Qwen-Audio-4 series (live, ASR, TTS) and Qwen-Image-3.5 released 2026-12-30. Qwen-Audio-3.1-Live stays on this row. Not a new row.",
    },
    {
      date: "2026-12-04",
      field: "features",
      summary:
        "Qwen4-35B-A3B open weights noted on this row. Model card says 35B with 3B activated, plus 20B n-gram embedding and 2B MTP. Apache 2.0. Released in December 2026. Not a new row.",
    },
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
