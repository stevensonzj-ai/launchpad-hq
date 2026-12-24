/**
 * Which tools the quiz can reach, over every possible set of answers. Shared
 * by quiz-coverage.test.ts (catalog snapshot) and
 * scripts/quiz-coverage/check-live.ts (live site). Pure: no Prisma, no React.
 */
import { NEVER_ALLOWED_CATEGORIES } from "@/data/quiz-defaults";
import { quizToRecommendationInput } from "./quiz-map";
import {
  QUIZ_BUDGET_OPTIONS,
  QUIZ_EXPERIENCE_OPTIONS,
  QUIZ_GOAL_OPTIONS,
  QUIZ_RUNTIME_OPTIONS,
} from "./quiz-options";
import { QUIZ_RESULT_LIMIT, rankAllQuizRecommendations, type RankableCandidate } from "./quiz-ranking";
import { costTiersForBudget, type RecommendationInput } from "./recommendations-score";

/**
 * Categories the quiz deliberately never recommends from (Zach, 2026-11-12):
 * the four specialist categories no goal allows, plus International &
 * Regional AI, which no goal lists because of its mix of enterprise and API
 * products. Tools here are found through Discover, not the quiz, except the
 * few the quiz files elsewhere (QUIZ_CATEGORY_OVERRIDES).
 */
export const UNREACHABLE_CATEGORIES: readonly string[] = [...NEVER_ALLOWED_CATEGORIES, "international-regional-ai"];

/**
 * Tools in allowed categories that no answers reach, each with the reason.
 * Keep this short: a tool belongs here only when the miss is understood and
 * accepted, never to quiet the test.
 */
export const UNREACHABLE_SLUGS: Readonly<Record<string, string>> = {
  "character-ai":
    "Companion chatbot filed under gaming-creative-ai, which only the image and video goals allow; it is neither.",
  "inworld-ai":
    "Game-character (NPC) platform under gaming-creative-ai; matches no image or video keyword and is not a beginner image or video tool.",
  "open-webui":
    "Local chat interface; with runtime=local a tool still needs a goal keyword, and its copy has none. Needs a catalog copy fix, not a quiz rule.",
  vllm: "Model-serving engine for engineers; local-only and matches no goal keyword.",
};

/** Every answer set the quiz UI can produce: one goal or an ordered pair, then the three single-choice questions. */
export function allQuizAnswerSets(): RecommendationInput[] {
  const goals = QUIZ_GOAL_OPTIONS.map((o) => o.id as string);
  const goalSets: string[][] = [];
  for (const g of goals) {
    goalSets.push([g]);
    for (const h of goals) if (h !== g) goalSets.push([g, h]);
  }
  const out: RecommendationInput[] = [];
  for (const gs of goalSets)
    for (const e of QUIZ_EXPERIENCE_OPTIONS)
      for (const b of QUIZ_BUDGET_OPTIONS)
        for (const rt of QUIZ_RUNTIME_OPTIONS)
          out.push(
            quizToRecommendationInput({ goal: gs[0]!, goals: gs, experience: e.id, budget: b.id, runtime: rt.id }),
          );
  return out;
}

export type QuizCoverage = {
  /** Recommendable tools checked. */
  total: number;
  /** Slugs present in the full list for at least one answer set. */
  reachable: string[];
  /** Slugs present in the first 12 for at least one answer set. */
  reachableInFirstPage: string[];
  /** Unreachable and covered by UNREACHABLE_CATEGORIES or UNREACHABLE_SLUGS. */
  expectedUnreachable: string[];
  /** Unreachable with no exception: the failure the test exists to catch. */
  unexpectedlyUnreachable: string[];
  /** In UNREACHABLE_SLUGS but actually reachable (or in an excepted category already). */
  staleExceptions: string[];
  longestList: number;
};

/** `candidates` is the recommendable pool: listed, not discontinued, every cost tier. */
export function quizCoverage(candidates: readonly RankableCandidate[]): QuizCoverage {
  const reachable = new Set<string>();
  const firstPage = new Set<string>();
  let longestList = 0;
  const byTiers = new Map<string, RankableCandidate[]>();
  for (const input of allQuizAnswerSets()) {
    const tiers = costTiersForBudget(input.budget);
    const key = tiers.join(",");
    let pool = byTiers.get(key);
    if (!pool) byTiers.set(key, (pool = candidates.filter((c) => (tiers as string[]).includes(c.costTier))));
    const list = rankAllQuizRecommendations(pool, input);
    longestList = Math.max(longestList, list.length);
    list.forEach((r, i) => {
      reachable.add(r.slug);
      if (i < QUIZ_RESULT_LIMIT) firstPage.add(r.slug);
    });
  }

  const excepted = (c: RankableCandidate) =>
    UNREACHABLE_CATEGORIES.includes(c.category.slug) || c.slug in UNREACHABLE_SLUGS;
  const unreachable = candidates.filter((c) => !reachable.has(c.slug));
  const present = new Map(candidates.map((c) => [c.slug, c]));
  const staleExceptions = Object.keys(UNREACHABLE_SLUGS).filter((slug) => {
    const c = present.get(slug);
    return c !== undefined && (reachable.has(slug) || UNREACHABLE_CATEGORIES.includes(c.category.slug));
  });

  return {
    total: candidates.length,
    reachable: [...reachable].sort(),
    reachableInFirstPage: [...firstPage].sort(),
    expectedUnreachable: unreachable.filter(excepted).map((c) => c.slug).sort(),
    unexpectedlyUnreachable: unreachable.filter((c) => !excepted(c)).map((c) => c.slug).sort(),
    staleExceptions: staleExceptions.sort(),
    longestList,
  };
}
