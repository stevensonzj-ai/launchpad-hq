import type { ToolFacts } from "./types";

export default {
  slug: "deepseek",
  lifecycle: "active",
  company: {
    value: "DeepSeek",
    note: "© 2026 DeepSeek; site lists a Zhejiang, China ICP registration.",
    sourceUrl: "https://www.deepseek.com/en",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  apiPricing: {
    value:
      "Per 1M tokens at peak rate (off-peak is half). Flash: input $0.30 (cache miss) / $0.006 (cache hit); output $1.20. V4-Pro: input $1.32 (cache miss) / $0.044 (cache hit); output $3.96. Context window 1M. Search and Fetch tool APIs (added 2026-10-17): $0.75 per 1,000 successful requests each.",
    note: "Search API guide: https://api-docs.deepseek.com/guides/search/",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing",
    checkedAt: "2026-11-20",
    gatheredBy: "claude-subagent",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  platforms: {
    value: ["Web", "Mobile", "Harness Desktop"],
    sourceUrl: "https://www.deepseek.com/en",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  models: {
    value: ["DeepSeek-V4.1-Flash-1214", "DeepSeek-V4-Pro-0813"],
    note: "DeepSeek-V4-Pro-0813 is named on the API pricing page, not on deepseek.com/en. DeepSeek-V4.1-Flash-1214 replaced V4.1-Flash-1017 behind deepseek-flash on 2026-12-14 (API changelog read that day); calling method and pricing unchanged.",
    sourceUrl: "https://api-docs.deepseek.com/updates",
    checkedAt: "2026-12-14",
    gatheredBy: "cto-bot",
    verifiedBy: "cto-bot-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
    updatedAt: "2026-12-14",
  },
  features: {
    value: [
      "The 2026-11-13 API news says deepseek-flash supports built-in web search, file input, URL reading, and safety checks across Messages, Responses, and Chat Completions. Search, Fetch, OCR, ASR, and TTS are also standalone APIs. Public-facing apps must enable safety checks. The post says these capabilities add tool usage fees and does not restate the dollar amounts.",
    ],
    note: "DeepSeek API news, checked 2026-11-16. Token prices above were not re-read.",
    sourceUrl: "https://api-docs.deepseek.com/news/news261113/",
    sourceKind: "announcement",
    checkedAt: "2026-11-16",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-16",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-14",
      field: "models",
      summary:
        "X-watch: V4.1 Flash updated to DeepSeek-V4.1-Flash-1214 (API changelog 2026-12-14, https://api-docs.deepseek.com/updates), live on web, app, and API; API id deepseek-flash, calling method, and pricing unchanged.",
    },
    {
      date: "2026-11-16",
      field: "features",
      summary:
        "X-watch: deepseek-flash gains built-in web search, file input, URL reading, and safety checks, plus standalone Search, Fetch, OCR, ASR, and TTS APIs. Prices were not restated.",
    },
    {
      date: "2026-10-17",
      field: "models",
      summary:
        "V4.1 Flash upgraded to DeepSeek-V4.1-Flash-1017 (api-docs changelog 2026-10-17); API id deepseek-flash and pricing unchanged.",
    },
    {
      date: "2026-10-14",
      field: "models",
      summary:
        "V4-Pro sourced from API pricing. Dropped inferred consumer-app free tier.",
    },
  ],
} satisfies ToolFacts;
