# 2026-12-28 — cursor — catalog watch

**Decided:** Draft only. Do not merge. Do not run the SQL. Record the 2026-12-28 verified watch items on existing slugs. Hedra stays out. Dropped unverified items stay out: Perplexity DeepSeek/Ergo promo, OpenRouter Mistral 5 50%-off end date, HeyGen Seedance 2.6 pricing, a Dec 24 date on OpenRouter 3D Generation, and a Dec 23 date on OpenAI Agents API prebuilt agents. No promo codes or affiliate links in fact files or MCP.

**Changed:** Fact files for anthropic-api, claude, mistral-vibe, openai-api, kimi, z-ai, aleph-alpha-luminous, cohere, hermes-agent, openrouter, and windsurf. Claude model registry gained Opus 5.6 and Sonnet 5.6 so the anthropic-api plan prices still match. `/deals` gained two time-limited discounts: OpenRouter Inworld TTS-2 realtime free variants through 2026-12-31, and Devin Free with ChatGPT redeemable by 2027-01-03. Guarded SQL `scripts/sql/catalog-watch-20261228.sql` (13 UPDATEs, not run). Tests updated, including `src/data/catalog-audits/watch-20261228.test.ts`.

**Open / Zach:** Apply the SQL through the Guarded SQL workflow. On the 2026-12-28 production values, each statement updates 1 row; a second run updates 0. Preview-check the touched platform pages and `/deals`.

**Tests:** `npx tsc --noEmit` passed. `npm run audit:tutorials` clean (197 pages). `npm test` 1850 passed, 0 failed.
