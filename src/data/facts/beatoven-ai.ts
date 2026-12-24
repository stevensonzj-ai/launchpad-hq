import type { ToolFacts } from "./types";

/**
 * Beatoven.ai: first fact file, stale-facts batch 3 (catalog audit 19),
 * 2026-10-29. Read twice, blind, on the vendor's own pages.
 * The pricing page returns 404 (the site's own menu links to it). Both
 * readers saw the homepage line "Pay per track or subscribe for
 * additional download minutes", so the row's FREE tier is wrong; it
 * moves to FREEMIUM. One reader read plan data from the homepage's
 * structured data (Free: 5 generations; Creator $6 / 15 min, Visionary
 * $10 / 30 min, $20 / 60 min of downloads a month), so plans and the
 * free tier stay unverified (Browser-check list).
 *
 * 2026-12-24: marked discontinued. Zach asked Claude to research the open
 * rollout items, decide and implement. Sources read live that day:
 * - The co-founder's LinkedIn post "Life Update: The Next Chapter for
 *   Beatoven.ai": "Last month, we officially discontinued Beatoven.ai's B2C
 *   service"; the core team "has been absorbed by Rusk Media"; the core
 *   intellectual property "remains with Beatoven Private Limited"; "We are
 *   actively licensing our proprietary Maestro model". LinkedIn showed the
 *   post as three months old.
 * - beatoven.ai: no sign-up or log-in link; /pricing returns Page Not Found;
 *   the API page's "Get started" button points to sync.beatoven.ai, which did
 *   not resolve.
 * - Secondary, for the month: Analytics India Magazine (15 Sep 2026) and
 *   RouteNote (28 Sep 2026) both report the consumer service ended in
 *   August 2026.
 * The page stays listed so people who search for Beatoven find the notice.
 * The guide is retired (src/data/tutorials/retired/, RETIRED_GUIDE_SLUGS).
 * Catalog wording: scripts/sql/catalog-rollout-followups-20261224.sql.
 *
 * Provenance: the status was gathered by Claude and not yet second-read, so
 * it is "unverified" until a second reader checks the post and the site.
 */
export default {
  slug: "beatoven-ai",
  lifecycle: "discontinued",
  status: {
    value: {
      headline:
        "Beatoven.ai has discontinued its consumer music service. Its co-founder announced this on LinkedIn, and reports date the closure to August 2026.",
      details: [
        "On December 24, 2026 the Beatoven.ai website was still online but had no sign-up or log-in link, and its pricing page returned Page Not Found.",
        "The co-founder's post says the core team has joined Rusk Media, that the company keeps its technology, and that it now licenses its Maestro music model to businesses.",
      ],
      whatToDo:
        "There is nothing to sign up for. If you downloaded tracks before the closure, keep your copies and any licence emails or receipts. Beatoven has not published what happens to existing accounts or licences, so we cannot say more than that.",
      alternatives: [
        { slug: "soundraw", name: "Soundraw" },
        { slug: "aiva", name: "AIVA" },
        { slug: "suno", name: "Suno" },
      ],
      additionalSources: [
        "https://www.beatoven.ai/",
        "https://routenote.com/radar/beatoven-ai-shuts-consumer-ai-music-service-as-core-team-joins-rusk-media/",
        "https://analyticsindiamag.com/ai-news/ai-music-startup-beatovenai-shuts-down-b2c-service-as-core-team-moves-to-rusk-media",
      ],
    },
    sourceUrl:
      "https://www.linkedin.com/posts/mansoorkhansitar_life-update-the-next-chapter-for-beatovenai-activity-7505495872986734592-HZ43",
    checkedAt: "2026-12-24",
    gatheredBy: "claude",
    verifiedBy: "pending",
    status: "unverified",
  },
  company: {
    value: "Beatoven Private Limited",
    sourceUrl: "https://www.beatoven.ai/",
    checkedAt: "2026-10-29",
    gatheredBy: "research-analyst",
    verifiedBy: "claude-recheck",
    verifiedAt: "2026-10-29",
    status: "verified",
  },
  freeTier: {
    value: {
      available: false,
      summary: "Download in MP3 or WAV formats. Pay per track or subscribe for additional download minutes. The pricing page currently returns Page Not Found, and no public page mentions a free plan.",
    },
    note: "Homepage, read 2026-11-20. https://www.beatoven.ai/pricing returns Page Not Found. No public page mentions a free plan.",
    sourceUrl: "https://www.beatoven.ai/",
    sourceKind: "product-page",
    checkedAt: "2026-11-20",
    gatheredBy: "research-analyst",
    verifiedBy: "ra-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  features: {
    value: [
      "Downloads are paid: \"Pay per track or subscribe for additional download minutes.\"",
      "Downloaded tracks come with a royalty-free, perpetual, non-exclusive licence; Beatoven keeps ownership of the tracks.",
      "An API is offered (create a key from the API page); no API prices are published.",
    ],
    sourceUrl: "https://www.beatoven.ai/",
    checkedAt: "2026-10-29",
    gatheredBy: "research-analyst",
    verifiedBy: "claude-recheck",
    verifiedAt: "2026-10-29",
    status: "verified",
  },
  changelog: [
    {
      date: "2026-12-24",
      field: "lifecycle",
      summary:
        "Marked discontinued: the co-founder's LinkedIn post says the consumer service was officially discontinued (reported as August 2026); no sign-up route on the site. Guide retired.",
    },
    {
      date: "2026-10-29",
      field: "features",
      summary: "First fact file: downloads are paid per track or by monthly minutes (FREE -> FREEMIUM); pricing page 404.",
    },
  ],
} satisfies ToolFacts;
