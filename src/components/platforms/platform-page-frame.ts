import { usesRedesignV1, type ToolFacts } from "@/data/facts/types";

/** Classic platform page column. Every slug except the redesign opt-in. */
export const CLASSIC_PLATFORM_PAGE_CLASS = "mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10";

/** Gemini trial: use most of the viewport, with padding. */
export const REDESIGN_PLATFORM_PAGE_CLASS =
  "mx-auto max-w-screen-2xl px-5 py-8 sm:px-8 lg:px-12 sm:py-10";

export function platformPageFrameClass(facts: ToolFacts | undefined): string {
  return usesRedesignV1(facts) ? REDESIGN_PLATFORM_PAGE_CLASS : CLASSIC_PLATFORM_PAGE_CLASS;
}
