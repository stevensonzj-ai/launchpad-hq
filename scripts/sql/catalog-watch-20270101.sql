-- Catalog watch 2027-01-01 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new rows. No new slugs. Do not run this from an agent against production.
--
-- Sources checked on 2027-01-01:
--   grok (repo only; grok description is null, so no Grok statement):
--     https://spacexsi.com/news/grok-5 (same announcement at https://x.ai/news/grok-5),
--     https://x.ai/docs/developers/models.md,
--     https://x.ai/docs/developers/models/grok-5-beta.md
--   qwen wording: remove the trailing Qwen-Audio-3.1-Live sentence left by
--     the 2026-12-31 catalog watch note.
--   kimi wording: membership sentence already matches src/data/facts/kimi.ts
--     plans and prod currentPricing; this file only rewrites the description.
--
-- Left out: Grok 5 consumer app availability and plans are not confirmed.
-- No Grok UPDATE. grok-4.7 stays current in the repo registry.
--
-- The 2026-12-31 Qwen SQL is not assumed to be applied. Statement 1
-- replace()s the trailing " Qwen-Audio-3.1-Live stays on this row." only
-- when that exact trailing sentence is present. Statement 2 replace()s
-- the old Kimi membership sentence only when that sentence is present.
--
-- Fields changed: description and "updatedAt" only.
-- Run the file in order. On the 2027-01-01 production values, each
-- statement updates 1 row only if the guarded sentence is present,
-- otherwise 0. A second run updates 0 rows.

-- Statement 1. qwen description: remove the trailing 3.1-Live sentence.
UPDATE platforms SET
  description = replace(
    description,
    $w$ Qwen-Audio-3.1-Live stays on this row.$w$,
    $w$$w$
  ),
  "updatedAt" = now()
WHERE slug = $w$qwen$w$
  AND description LIKE $w$% Qwen-Audio-3.1-Live stays on this row.%$w$;

-- Statement 2. kimi description: membership prices with monthly billing.
UPDATE platforms SET
  description = replace(
    description,
    $w$Membership (official pricing page, as of 2026-10-26): Free $0; Plus $15/mo, Pro $31/mo, Max $79/mo, Ultra $159/mo, billed annually; monthly-billing prices not shown.$w$,
    $w$Membership (as of 2026-12-28): Free $0; Plus $15/mo billed annually or $19/mo billed monthly; Pro $31/mo billed annually or $39/mo billed monthly; Max $79/mo billed annually or $99/mo billed monthly; Ultra $159/mo billed annually or $199/mo billed monthly.$w$
  ),
  "updatedAt" = now()
WHERE slug = $w$kimi$w$
  AND description LIKE $w$%Membership (official pricing page, as of 2026-10-26): Free $0; Plus $15/mo, Pro $31/mo, Max $79/mo, Ultra $159/mo, billed annually; monthly-billing prices not shown.%$w$;
