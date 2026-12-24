import { NextRequest, NextResponse } from "next/server";
import { computeRecommendations } from "@/lib/recommendations-core";
import { clampResultLimit } from "@/lib/quiz-result-limits";
import { apiError, methodsNotAllowed, withApiErrors } from "@/lib/api-error";

/**
 * Recommendation engine — returns personalized platform suggestions
 * based on user preferences from onboarding survey or quiz.
 *
 * POST body: { goals, budget, experienceLevel, priorities, runtime?, limit? }
 * `runtime` is optional; when it is missing the ordering behaves as cloud.
 * `limit` is optional (default 12, clamped): the results page raises it for
 * "Show more matches". `totalMatches` in the response is the full count.
 * Each recommendation includes matchReasons chips derived from score parts,
 * plus `defaultPick` and `why` for hand-set default picks.
 */
export function POST(request: NextRequest) {
  return withApiErrors("api/recommendations", async () => {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return apiError("bad_request", { message: "Send a JSON object body: { goals, budget, experienceLevel, priorities }." });
    }
    const { goals, budget, experienceLevel, priorities, runtime, limit } = body;

    const result = await computeRecommendations({
      goals: goals || [],
      budget,
      experienceLevel,
      priorities: priorities || [],
      ...(typeof runtime === "string" && runtime ? { runtime } : {}),
    }, clampResultLimit(limit));

    return NextResponse.json(result);
  });
}

export const { GET, PUT, PATCH, DELETE } = methodsNotAllowed(["POST"]);
