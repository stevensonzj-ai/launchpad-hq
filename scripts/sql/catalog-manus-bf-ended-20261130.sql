-- Manus Black Friday 2026 offer end-date wording (Launchpad HQ), 2026-11-30
-- Guarded SQL only. Platforms table. One idempotent UPDATE. No new slugs.
-- Rewrites the Note (2026-11-26) Black Friday sentence block on `manus` so it stays accurate after the end time. The historical fact (dates, tiers, prices) is kept; the regular
-- plan prices earlier in the description are not touched.
-- Source re-read 2026-11-30 ~8:00 AM CT:
--   https://help.manus.im/en/articles/18542127-how-does-the-manus-black-friday-2026-offer-work
--   "The offer is available until 30 November 2026 at 23:59:59, Eastern Time (UTC-5)."
-- Offer end = 2026-12-01 04:59:59 UTC = 2026-11-30 10:59:59 PM CT.
-- Wording stays true both before and after the end time: available until
-- that timestamp; after that time it is no longer available.
-- Guard: only rows that still contain the exact 2026-11-26 note and do not
-- already contain the new "no longer available" wording. Second run updates 0 rows.
-- Not run from here.

UPDATE platforms SET description = replace(
  description,
  $xw$Note (2026-11-26): Manus's help article on the Black Friday 2026 offer says the discount is time-limited and is not the regular price. It ends on 30 November 2026 at 23:59:59 Eastern Time (UTC-5). It applies to the first billing period only, the first month on monthly billing or the first year on annual billing. On the web, the Pro $100 tier is $90 for the first month or $900 for the first year, and the Max $200 tier is $160 for the first month or $1,600 for the first year. Pro tiers at $20, $40, $60, and $80 are not included. Max tiers above $200 get the same 20 percent off their regular price for that first period. Team plans are not included. In the iOS and Android apps the offer is listed for the Pro $100 and Max $200 tiers, and the store sets the price in local currency, so it can differ from these USD web examples. After the first period the subscription renews at the regular price shown at checkout. Prices earlier in this description are the earlier help-center list, not this offer.$xw$,
  $xw$Note (2026-11-26, updated 2026-11-30): Manus's help article says the Black Friday 2026 offer is available until 30 November 2026 at 23:59:59 Eastern Time (UTC-5). After that time it is no longer available. It is a time-limited discount on the first billing period only, not the regular price. On the web, the Pro $100 tier is $90 for the first month or $900 for the first year, and the Max $200 tier is $160 for the first month or $1,600 for the first year. Max tiers above $200 get the same 20 percent off their regular price for that first period. Pro tiers at $20, $40, $60, and $80 are not included. Team plans are not included. In the iOS and Android apps the offer is listed for the Pro $100 and Max $200 tiers, and the store sets the price in local currency, so it can differ from these USD web examples. After the first period the subscription renews at the regular price shown at checkout. Prices earlier in this description are the earlier help-center list, not this offer.$xw$
), "updatedAt" = now()
WHERE slug = $xw$manus$xw$
  AND COALESCE(description, $xw$$xw$) LIKE $xw$%Black Friday 2026 offer says the discount is time-limited and is not the regular price. It ends on 30 November 2026%$xw$
  AND COALESCE(description, $xw$$xw$) NOT LIKE $xw$%After that time it is no longer available%$xw$;

-- Post-check (read-only):
-- SELECT slug, "updatedAt",
--   description LIKE '%After that time it is no longer available%' AS marked_until,
--   description LIKE '%It ends on 30 November 2026%' AS old_present_tense
-- FROM platforms WHERE slug = 'manus';
-- Expect marked_until = true, old_present_tense = false.
