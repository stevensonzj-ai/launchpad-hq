import type { ToolFacts } from "./types";

export default {
  slug: "doximity-gpt",
  lifecycle: "active",
  displayName: {
    value: "Doximity Ask",
    sourceUrl: "https://www.doximity.com/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  company: {
    value: "Doximity, Inc.",
    note: "Footer: © 2026 Doximity, Inc.",
    sourceUrl: "https://www.doximity.com/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  freeTier: {
    value: {
      available: true,
      summary: "Free for users with a verified Doximity account.",
    },
    note: "The Doximity Ask FAQ says Ask is free for all users with a verified Doximity account. Enterprise licenses exist; no enterprise price is stated.",
    sourceUrl: "https://support.doximity.com/hc/en-us/articles/55381817186195-Doximity-Ask-FAQs",
    sourceKind: "product-page",
    checkedAt: "2026-11-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-14",
    status: "verified",
  },
  platforms: {
    value: ["Mobile app", "Desktop app"],
    note: "Named in site navigation. Store URLs were not in the HTML.",
    sourceUrl: "https://www.doximity.com/",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-11-14",
      field: "freeTier",
      summary: "Doximity Ask FAQ: free for users with a verified Doximity account.",
    },
    {
      date: "2026-10-14",
      field: "displayName",
      summary:
        "RA: displayName is Doximity Ask only. Dropped formerly Doximity GPT (not on the page). Slug stays doximity-gpt.",
    },
  ],
} satisfies ToolFacts;
