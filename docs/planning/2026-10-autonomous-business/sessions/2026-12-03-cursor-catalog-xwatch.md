# 2026-12-03 cursor: Catalog X-watch

**Decided:** Update-only notes on eight existing rows. No new slugs. SQL is not run. Cursor's platform `name` and company stay Cursor / Anysphere. No `displayName` of Grok Build. The full rename is a separate decision (Phase B). Gemini stays the only `redesign-v1` overview. Zapier's note does not restate the unrun 2026-11-30 MCP free-period dates, so either file can run first.

**Changed:** `scripts/sql/catalog-xwatch-20261203.sql` (eight idempotent `UPDATE`s: `cursor`, `gemini`, `chatgpt`, `notion-ai`, `zapier`, `heygen`, `claude`, `mistral-vibe`). `src/data/facts/cursor.ts` plan source is now `https://grok.com/pricing`, with Teams Premium $30, Super $100, and Ultra $200 seats replacing the single "From $30" row. `src/data/facts/gemini.ts` appends Gemini 4 Live, Live Translate, and Tasks to `apiPricing`. `checkedAt` on that fact stays 2026-11-16 because Carbon, Hydrogen, and Genie 4 were not re-read, matching the Genie 4 precedent and the audit 36/37 locks. Audit 25's test allows Cursor's new check date and source. The new test is on the `npm test` list.

**Checks:** `npm test` 1748 pass, 0 fail. `npx tsc --noEmit` passed. No dev server. No SQL. No production database.

**Open:** Zach runs Guarded SQL only after a yes that names `scripts/sql/catalog-xwatch-20261203.sql`, plus Approve on the guarded-sql-production gate. Dry-run on the Neon test target first. Phase B is the Cursor name and company rename, still undecided. Not in this file: Amazon Ergo, StepFun, Z.ai/GLM, Fish Audio, Genspark, GPT-6.2 Cyber, Nemotron 4, MolmoWeb 2, Clipstral, and any Pika claim.
