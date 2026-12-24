/**
 * How many quiz results a request returns. Its own tiny module so the
 * client "Show more matches" control can import it without pulling the
 * ranking data (src/data/quiz-defaults.ts) into the browser bundle.
 * Pure: no React, no Prisma.
 */

/** Results shown first, and returned when a request names no limit. */
export const QUIZ_RESULT_LIMIT = 12;
/** How many more results one "Show more matches" press asks for. */
export const QUIZ_RESULT_STEP = 12;
/** The most results one request may ask for. Above the longest list any answer set produces. */
export const QUIZ_RESULT_MAX = 120;

/** A requested result count, clamped to [QUIZ_RESULT_LIMIT, QUIZ_RESULT_MAX]; garbage gives the default. */
export function clampResultLimit(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return QUIZ_RESULT_LIMIT;
  return Math.min(QUIZ_RESULT_MAX, Math.max(QUIZ_RESULT_LIMIT, Math.floor(value)));
}
