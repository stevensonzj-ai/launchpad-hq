# 2026-12-09 — claude — guide review dates (Cursor, Antigravity CLI, Granola)

## Decided
- Zach fact-checked the batch 1 guides (PR 220) live and approved moving three `lastReviewedAt` dates to 2026-12-09.
- Zach approved editing the two pinned assertions in `src/data/catalog-audits/` for this date move only.

## Changed
- `lastReviewedAt` set to 2026-12-09 in `cursor-`, `antigravity-cli-` and `granola-getting-started.ts`.
- `catalog-xwatch-20261203b.test.ts` (Cursor) and `audit-20.test.ts` (Antigravity CLI) now pin 2026-12-09. `audit-21.test.ts` pinned the Antigravity CLI date too (not in Zach's list), so the same one-line change was made there.
- Granola first step no longer says "Without system audio it hears only you": the setup guide it links does not say that. The troubleshooting-guide attribution in "Before you start" is unchanged.

## Still open
- Qwen's privacy pages would not load for Zach; he checked a copy of the official text. Re-read live when they load.
- PR 221 (batch 2) awaits review and merge.
