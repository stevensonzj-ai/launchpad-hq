# 2027-01-01, Claude: PR 260 merged, Qwen moved up in the quiz

## Decided
- Zach said "Yeah go ahead" to merging PR 260 and to moving Qwen up.

## Changed
- PR 260 squash-merged at head c200278 (main 86e7362). Before merging, main
  (four newer PRs) was trial-merged locally: typecheck clean, 1,860 of 1,860
  tests pass.
- New PR: `QUIZ_ORDER_AFTER` in `src/data/quiz-defaults.ts` sorts Qwen right
  after Grok among equal scores, quiz only. Tests in
  `src/lib/quiz-ranking.test.ts`. START-HERE 4.46 updated.

## Still open
- The Qwen PR waits for Zach's review and merge go-ahead.
- Numbers come from the live rows saved 2026-12-24, not re-fetched.
- `/for-you` signed in has never been checked in a browser.

## For Zach to decide
- Whether "after Grok" is the right place for Qwen. It costs DeepL its
  first-12 place in 20 of 480 single-goal answer sets.
- Kimi still only shows under "Show more matches".
- The three card lines have had no second reader.
