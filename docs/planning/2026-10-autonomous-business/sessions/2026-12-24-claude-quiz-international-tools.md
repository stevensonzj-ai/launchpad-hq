# 2026-12-24 - Claude - Qwen, DeepSeek, Kimi and DeepL join the quiz

## What was decided
- Zach: include the China-company assistants in the quiz. He asked whether to
  add a quiz question about Chinese models; Claude recommended against, and
  Zach chose "Include them, fact line on the card".
- Zach said "sure" to adding DeepL as a normal match.
- The resume tools are still undecided and still out.

## What changed (PR 260, branch claude/project-thread-g30z2x)
- `src/data/quiz-defaults.ts`: `QUIZ_CATEGORY_OVERRIDES` (qwen, deepseek, kimi,
  deepl treated as chat assistants by the quiz) and `QUIZ_CARD_NOTES` (one
  sourced line each for deepseek, kimi, qwen).
- `src/lib/quiz-ranking.ts`: `quizCategory`; the note rides on `why`.
- Tests in `src/lib/quiz-ranking.test.ts`; `START-HERE.md` 4.46; the
  Grok-pause record; the quiz note in the public data feed.
- No catalog rows, fact files or SQL changed.

## Sources read on 2026-12-24
- DeepSeek privacy policy (updated Feb 10, 2026): stores data in the PRC.
- Qwen privacy policy (effective Dec 17, 2026): Singapore operator, data in
  Singapore.
- Kimi: kimi.com policy (mainland China users) and kimi.ai policy (everyone
  else, updated Nov 25, 2026, no storage country named).

## Still open, for Zach
- Review the wording of the three card lines.
- Qwen and Kimi appear only under "Show more matches". DeepSeek reaches the
  first 12 for many answers; DeepL for some Writing answers.
- A second reader for the three policy reads.
- Resume tools; splitting "Business & productivity".
