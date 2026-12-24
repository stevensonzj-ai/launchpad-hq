import type { ToolFacts } from "./types";

/**
 * Mem: shutting down. Added 2026-12-21 after Zach chose "Retire Mem in its
 * own PR" on a decision card that day.
 *
 * Sources, all read live on 2026-12-21:
 * - https://get.mem.ai/blog/mem-is-shutting-down (the announcement): "Mem will
 *   shut down on January 15, 2027", "December 18, 2026: notes become
 *   read-only", "You won't be charged again. All charging has been paused."
 * - https://get.mem.ai/pricing: "We're no longer offering new paid
 *   subscriptions."
 * - https://help.mem.ai/migration: Settings, Exports, "Start new export",
 *   "My Computer", download the ZIP.
 *
 * The page stays listed until the shutdown date so people who search for Mem
 * find the notice; hiding it afterwards is a separate call. The guide is
 * retired (src/data/tutorials/retired/, RETIRED_GUIDE_SLUGS). The catalog
 * row's pricing text is handled by scripts/sql/catalog-mem-shutdown-20261221.sql.
 *
 * Provenance: gathered by Claude and not yet second-read, so the status is
 * "unverified" until a second reader checks the three pages and records it.
 */
export default {
  slug: "mem",
  lifecycle: "discontinued",
  status: {
    value: {
      headline:
        "Mem has announced that it will shut down on January 15, 2027. Notes became read-only on December 18, 2026.",
      details: [
        "Mem says you can still sign in, read and export your existing notes until the shutdown date, and that you won't be able to access Mem after it.",
        "Mem's pricing page says it is no longer offering new paid subscriptions and that all charging has been paused.",
      ],
      whatToDo:
        "Save a copy of your notes before January 15, 2027. Mem's migration guide says to open Settings, then Exports, in Mem on your computer, click \"Start new export\", choose \"My Computer\" and download the ZIP. The guide also walks through moving notes into other apps, including Notion.",
      alternatives: [
        { slug: "notion-ai", name: "Notion AI" },
        { slug: "granola", name: "Granola" },
      ],
      additionalSources: ["https://get.mem.ai/pricing", "https://help.mem.ai/migration"],
    },
    sourceUrl: "https://get.mem.ai/blog/mem-is-shutting-down",
    checkedAt: "2026-12-21",
    gatheredBy: "claude",
    verifiedBy: "pending",
    status: "unverified",
  },
  changelog: [
    {
      date: "2026-12-21",
      field: "lifecycle",
      summary:
        "Marked discontinued: Mem announced a January 15, 2027 shutdown, notes read-only since December 18, 2026, no new paid subscriptions. Guide retired.",
    },
  ],
} satisfies ToolFacts;
