# 2026-12-24 - Claude - Quiz coverage check and fixes

## What was decided
- Zach asked whether the quiz still addresses the whole catalog. A check on the
  live site found it could show 141 of 226 active tools; 85 never appeared
  (35 in blocked categories, 23 with no goal keyword, 27 never in the top 12).
- Zach chose "Code-only fixes (1, 2 and 4)": category counts as a goal match,
  "Show more matches" past 12, and a coverage test. The blocked categories
  stay as they are.

## What changed (one PR, branch claude/project-thread-g30z2x)
- `src/lib/recommendations-score.ts`: optional category check in `scorePlatform`;
  keywords `coding` and `meeting`.
- `src/data/quiz-defaults.ts`: `GOAL_MATCH_CATEGORIES`.
- `src/lib/quiz-ranking.ts`: `matchCategoriesForGoal`, `rankAllQuizRecommendations`.
- `src/lib/quiz-result-limits.ts`, `src/lib/recommendations-core.ts`,
  `src/app/api/recommendations/route.ts`: optional `limit`, `totalMatches`.
- `src/components/quiz/quiz-matches-with-more.tsx`, used by `/quiz/results` and
  `/for-you`.
- `src/lib/quiz-coverage.ts` and its test; `scripts/quiz-coverage/check-live.ts`
  (`npm run audit:quiz-coverage`).
- `START-HERE.md` 4.45; the Grok-pause record.
- Result on the live rows: 187 of 226 reachable, 164 within the first twelve.

## Checks
- `npm run typecheck` clean; `npm test` 1,841 of 1,841 pass.
- `npm run build` compiled and type-checked, then stopped at prerender because
  the cloud workspace has no database. The Vercel preview is the real build.
- Not checked in a browser from the workspace (no database or Clerk keys).

## Still open, for Zach
- Review the preview, signed out and signed in: `/quiz/results` and `/for-you`.
- The `GOAL_MATCH_CATEGORIES` list is a proposal; say if any goal should differ.
- Blocked categories: Qwen, DeepSeek, Kimi, DeepL and the resume tools are
  still unreachable. Whether to open them selectively.
- Whether to split "Business & productivity" into narrower goals.
- Report: Claude Doc "Quiz coverage check: which tools the quiz can reach".
