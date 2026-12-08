# 2026-12-08 — Overview layout: finishing items

## Changed
- Guides can carry `planAdvice` (which plan to start with; plan names only, no prices). It shows under the plan cards as "Which plan?". Gemini has the first one.
- Overview dates read "Dec 3, 2026" (prices checked, Updates list).
- The Models row no longer repeats its heading inside the row.
- Public feed schema 1.4: guides gain nullable `first_steps`, `privacy_summary`, `plan_advice`; Markdown and llms-full carry the same text. Feed changelog entry added, tool schema snapshot regenerated.
- `search-p13.test.ts` no longer pins the schema version to exactly 1.3.

## Still open
- Phone-width check of the finished template (the CTO bot covered 13 pages on PR 214).
- "Best for" values starting "Everyone:" need a catalog SQL fix (ChatGPT, Grammarly, Canva).
- Pilot content pass: ChatGPT, Midjourney, Zapier, Ollama, Cursor.

## For Zach
- Gemini's plan advice is new editorial wording; read it on the preview.
