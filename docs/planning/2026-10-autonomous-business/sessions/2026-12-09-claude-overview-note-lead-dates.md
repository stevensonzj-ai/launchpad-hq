# 2026-12-09 · claude · Overview: note-led lead, friendly source dates

## Decided
- Zach asked for three small fixes before the pilot content pass (PR 216 waits for them).
- A description made only of dated notes now leads with the first note's opening sentence, without the "Note (date):" label and with dates written out. If that sentence carries a price or runs past 60 words, the box still falls back to the short label.

## Changed
- `platform-redesign-overview.tsx`: `noteLead` behind `descriptionLead`; retired heading reads "What it did".
- Friendly dates ("Oct 15, 2026") on source lines: discover cards, the status notice, the Sources tooltip and the info-icon tooltip (`factCiteTitle`).
- Tests updated in `platform-tool-overview.test.ts` and `platform-card.test.ts`.

## Still open
- Cursor's description is a single long news note, so its box will open on the rename news. A proper "what it is" sentence for Cursor needs a catalog SQL file with Zach's approval.
- Pilot content pass (PR 216) after this and PR 217 land.
