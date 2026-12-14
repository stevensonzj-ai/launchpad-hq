import type { ToolFacts } from "./types";

export default {
  slug: "wispr-flow",
  lifecycle: "active",
  freeTier: {
    value: {
      available: true,
      summary: "2,000 words/week on desktop, 1,000/week on mobile.",
    },
    note: "Free word limits confirmed by fetch 2026-10-14. Dollar prices omitted: fetch and browser toggles conflict. Recheck 2026-11-14: wisprflow.ai/pricing did not state 2,000 or 1,000 words per week. Those limits stay as last recorded on 2026-10-14.",
    sourceUrl: "https://wisprflow.ai/pricing",
    checkedAt: "2026-10-14",
    gatheredBy: "research-analyst",
    status: "unverified",
  },
  platforms: {
    value: [
      "Flow Dictation: Mac, Windows, iOS, and Android",
      "Notetaker: Mac, Windows, and iOS",
    ],
    note: "Notetaker runs on iPhone now; the pricing page says more platforms are coming soon (read 2026-12-14). Direct store URLs unpublished (onelink only: wisprflow.onelink.me). wisprflow.ai/download redirects to /get-started.",
    sourceUrl: "https://wisprflow.ai/pricing",
    checkedAt: "2026-12-14",
    gatheredBy: "research-analyst",
    verifiedBy: "cto-recheck",
    verifiedAt: "2026-12-14",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-14",
      field: "platforms",
      summary:
        "The pricing page now says Notetaker runs on Mac, Windows and iPhone, with more platforms coming. Added iOS to the Notetaker line. Dictation platforms are unchanged.",
    },
    {
      date: "2026-10-14",
      field: "freeTier",
      summary:
        "Recorded free word limits only. Omitted all prices (fetch vs browser conflict) and company (footer year is a template placeholder; legal entity unpublished).",
    },
  ],
} satisfies ToolFacts;
