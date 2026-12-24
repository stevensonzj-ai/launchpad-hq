import { prismaRead as prisma } from "@/lib/db";
import { cachedCatalogRead } from "@/lib/catalog-cache";
import { recommendablePlatformWhere } from "@/lib/catalog-visibility";
import { localRuntimeNotice, rankAllQuizRecommendations } from "./quiz-ranking";
import { QUIZ_RESULT_LIMIT } from "./quiz-result-limits";
import {
  costTiersForBudget,
  type RecommendationInput,
} from "./recommendations-score";

export {
  costTiersForBudget,
  goalKeywords,
  rankScoredPlatforms,
  scorePlatform,
} from "./recommendations-score";
export type {
  MatchReason,
  RecommendationInput,
  ScoreablePlatform,
} from "./recommendations-score";

// Keyed by the cost tiers only: the candidate pool is the same public rows
// for every quiz taker. Scoring against the answers happens after, uncached.
const readCandidates = cachedCatalogRead(
  "recommendation-candidates",
  (costFilter: ReturnType<typeof costTiersForBudget>) =>
    prisma.platform.findMany({
      where: {
        ...recommendablePlatformWhere(),
        costTier: { in: costFilter },
      },
      include: { category: true },
    }),
);

/**
 * `limit` is how many results to return (default 12). `totalMatches` is how
 * many these answers can show in all, so a caller can offer "show more".
 */
export async function computeRecommendations(body: RecommendationInput, limit = QUIZ_RESULT_LIMIT) {
  const costFilter = costTiersForBudget(body.budget);

  const candidates = await readCandidates(costFilter);

  // Default picks first, then guard-approved tools by score (name breaks ties).
  const all = rankAllQuizRecommendations(candidates, body);
  const recommendations = all.slice(0, limit);

  const byCategory: Record<string, typeof recommendations> = {};
  for (const rec of recommendations) {
    const cat = rec.category.name;
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push(rec);
  }

  return {
    recommendations,
    /** runtime=local only: one line shown above the results, else null. */
    notice: localRuntimeNotice(body),
    byCategory,
    totalMatches: all.length,
    totalCandidates: candidates.length,
    totalScored: candidates.length,
  };
}
