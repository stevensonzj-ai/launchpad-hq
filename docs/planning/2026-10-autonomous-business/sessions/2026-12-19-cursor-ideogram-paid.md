# 2026-12-19 — Ideogram paid-only for new accounts

**Decided:** Treat Ideogram as PAID for new accounts after Nov 26, 2026 03:30 UTC. Tutorial `accessTier` uses `PREMIUM` (the only paid value in `types.ts`; there is no `PAID`). Yearly Plus/Pro/Team rates stay as the 2026-11-20 plans-doc figures; Max has no yearly rate because the 2026-12-19 pricing page did not list one.

**Changed:** Draft PR on `cursor/catalog-ideogram-paid-20261219-88b4`. New guarded SQL `scripts/sql/catalog-ideogram-paid-20261219.sql` (not run) plus matching catalog-audit test. Fact file, MCP snapshot labels, deals free-count, golden A05/E10/G50, and stress A05 updated so free-budget search no longer ranks Ideogram as free.

**Open:** Zach still needs to run the guarded SQL against production if he wants the DB row to match. Do not merge until reviewed.

**Zach still needs to decide:** Whether to run the SQL on production (or a Neon branch first).
