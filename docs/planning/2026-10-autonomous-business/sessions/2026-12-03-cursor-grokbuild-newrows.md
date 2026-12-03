# 2026-12-03 — cursor — Grok Build name, three new rows, Genspark unhide

**Decided:** Visible name is exactly "Grok Build (Cursor)". Slug stays `cursor`. Company stays Anysphere. StepFun and Z.ai go in `ai-apis-developer-services`. Fish Audio goes in `voice-speech` (ElevenLabs and Speechify). Genspark is listed again. No guide for the new rows. No logos. SQL is not run.

**Changed:** Draft PR on `cursor/grokbuild-catalog-rows-675b`. SQL file `scripts/sql/catalog-xwatch-20261203b-grokbuild-newrows.sql`. Fact files `stepfun`, `z-ai`, `fish-audio`, plus cursor display name and genspark unhide. `npm test` 1755 pass. `npx tsc --noEmit` pass. `npm run audit:tutorials` clean.

**Open:** Zach's yes must name that SQL file, plus Approve on the guarded-sql-production gate. Neon branch first. New slugs 404 until a redeploy after the SQL. Genspark's guide stays in `tutorials/retired/`. Consumer Genspark prices still need a signed-in page.

**Zach:** Nothing else to decide before review. Do not mark the PR ready and do not merge from here.
