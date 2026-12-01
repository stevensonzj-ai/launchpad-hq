# 2026-12-01 cursor: Gemini 4 Carbon and Argon regular API prices

**Decided:** Today is the first day of the regular list price. Carbon and Argon input/output rates in the model registry move from the introductory $2 / $10 to $4 / $20 per 1M tokens. Carbon keeps the availability post's caveat that this later price applies to the Carbon model intended for public access only. Argon was read on its own pages and was not copied from Carbon. Hydrogen's `checkedAt` stays 2026-11-16.

**Changed:** `src/data/models/google-gemini.ts`, `src/data/facts/gemini.ts`, and the two tests that pinned the old rates. No SQL, no database write, no rankings, no MCP snapshot.

**Sources read 2026-12-01:**
- https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/
- https://ai.google.dev/gemini-api/docs/pricing
- https://ai.google.dev/gemini-api/docs/models/gemini-4-argon

**Left out:** Context-caching rates on the pricing page ($0.20 per 1M from 2026-12-01 for Carbon and Argon). Those are not fields on the model rows. Hydrogen Batch and Flex dollar amounts were not restated on the Hydrogen table. Audit 12 and the audit 36 skip note stay as dated records. `scripts/sql` was not edited.

**Open:** Zach reviews the PR. Nothing here updates the live database description until a later guarded SQL, which this session did not write.
