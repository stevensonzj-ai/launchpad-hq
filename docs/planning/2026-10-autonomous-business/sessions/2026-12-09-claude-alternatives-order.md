# 2026-12-09 — Alternatives follow the catalog's order

## Changed
- `listedRelatedRows` (src/lib/public-data/serialize.ts) takes the catalog's own name list and puts the database rows back into that order before the cut to four. The platform page passes `directAlternatives` and `complementaryTools`.
- The page-matches-feed test now compares order, with the rows deliberately shuffled, instead of sorting both sides.

## Why
The database returns name matches in no fixed order, so a catalog update could quietly change which four alternatives a page showed. The JSON feed already kept catalog order.

## Still open
- `/api/platforms/[slug]` has its own alternatives query and was not changed.
