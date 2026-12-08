import { usesClassicOverview, type ToolFacts } from "@/data/facts/types";

/** Classic platform page column. Only fact files that set `overviewLayout: "classic"`. */
export const CLASSIC_PLATFORM_PAGE_CLASS = "mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10";

/** Default: use most of the viewport, with padding. */
export const REDESIGN_PLATFORM_PAGE_CLASS =
  "mx-auto max-w-screen-2xl px-5 py-8 sm:px-8 lg:px-12 sm:py-10";

export function platformPageFrameClass(facts: ToolFacts | undefined): string {
  return usesClassicOverview(facts) ? CLASSIC_PLATFORM_PAGE_CLASS : REDESIGN_PLATFORM_PAGE_CLASS;
}
