# 2026-12-19 — Ideogram paid-only for new accounts

**Decided:** Treat Ideogram as PAID for new accounts after Nov 26, 2026 03:30 UTC. Tutorial `accessTier` uses `PREMIUM` (the only paid value in `types.ts`; there is no `PAID`). Yearly rates on the live pricing page FAQ (2026-12-19) are Plus $16/mo ($192/yr), Pro $48/mo ($576/yr), Max $99/mo ($1,188/yr), Team $24/user/mo ($288/user/yr) — not the older plans-doc $15/$42/$20. Plus, Pro, Max, Team, and Enterprise include private generations; the pricing page and docs disagree on pay-as-you-go credit-pack privacy.

**Changed:** Draft PR #241 on `cursor/catalog-ideogram-paid-20261219-88b4`. Guarded SQL `scripts/sql/catalog-ideogram-paid-20261219.sql` (not run) plus matching catalog-audit test. Fact file, MCP snapshot labels, deals free-count, golden A05/E10/G50, and stress A05 updated so free-budget search no longer ranks Ideogram as free. Follow-up commit applies CTO yearly-rate and privacy-wording fixes.

**Open:** Zach still needs to run the guarded SQL against production if he wants the DB row to match. Keep the PR draft.

**Zach still needs to decide:** Whether to run the SQL on production (or a Neon branch first).
