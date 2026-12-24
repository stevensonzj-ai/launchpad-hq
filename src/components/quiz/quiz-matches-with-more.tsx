"use client";

import { useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { QUIZ_RESULT_MAX, QUIZ_RESULT_STEP } from "@/lib/quiz-result-limits";
import type { RecommendationInput } from "@/lib/recommendations-score";
import { QuizMatchSections, type QuizMatchRec } from "./quiz-match-sections";

/**
 * The quiz match sections plus a "Show more matches" control. The first
 * results arrive as props (12 by default); each press asks
 * /api/recommendations for the same answers with a higher limit and swaps
 * the list in, so the order is always the server's. Used by the public
 * results page and the signed-in For You page.
 */
export function QuizMatchesWithMore({
  input,
  initialRecs,
  totalMatches,
  goals,
  favoriteIds,
  isSignedIn,
}: {
  input: RecommendationInput;
  initialRecs: QuizMatchRec[];
  /** How many tools these answers can show in all. */
  totalMatches: number;
  goals: string[];
  /** Platform ids, as an array so a server page can pass it. */
  favoriteIds?: string[];
  isSignedIn?: boolean;
}) {
  const [recs, setRecs] = useState(initialRecs);
  const [total, setTotal] = useState(totalMatches);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const favoriteSet = useMemo(() => (favoriteIds ? new Set(favoriteIds) : undefined), [favoriteIds]);

  const canShowMore = recs.length < total && recs.length < QUIZ_RESULT_MAX;

  async function showMore() {
    setLoading(true);
    setFailed(false);
    try {
      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, limit: recs.length + QUIZ_RESULT_STEP }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const next: QuizMatchRec[] = data.recommendations ?? [];
      // Never shrink the list the visitor is already reading.
      if (next.length > recs.length) setRecs(next);
      if (typeof data.totalMatches === "number") setTotal(data.totalMatches);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <QuizMatchSections recs={recs} goals={goals} favoriteIds={favoriteSet} isSignedIn={isSignedIn} />

      {total > initialRecs.length && (
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-gray-400" aria-live="polite">
            Showing {recs.length} of {total} matches.
          </p>
          {canShowMore && (
            <button
              type="button"
              onClick={showMore}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-700 bg-gray-900 px-6 py-3 font-semibold text-gray-300 hover:border-gray-600 hover:text-white disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              Show more matches
            </button>
          )}
          {failed && (
            <p role="alert" className="text-sm text-red-400">
              Couldn&apos;t load more matches. Try again.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
