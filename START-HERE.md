# START HERE

**Finish this entire file before you open anything else — including the source code, including `CLAUDE.md`, including the git log.** This repository contains documents that are confident, complete and wrong, a working tree that looks catastrophically modified but isn't, and a destructive script that runs live by default. Every one of those will mislead you inside ten minutes if you start reading elsewhere. This file exists to inoculate you against them.

> **Written:** 2026-09-07 · **Written for:** any engineer or autonomous agent taking over LaunchpadHQ · **Owner:** Zach Stevenson (sole developer and operator)

---

## 1. What this project is

**LaunchpadHQ** is a curated AI-platform discovery site for beginners and budget-conscious users, live at **launchpadhq.io**. Its thesis is that the AI world is bigger than ChatGPT and Claude — that there are ~170 real, catalogued options across writing, image, video, audio, code, research and automation, many with genuinely usable free tiers or local open-source alternatives. The product is a guided discovery experience: browse the directory, take a matching quiz, read honest per-platform getting-started guides, save favourites, and discuss. The differentiator is *editorial honesty* — the site tells users what a tool is bad at, what its free tier actually limits, and what its privacy posture really is. That editorial work is the moat; it is hard to fake at scale, which is the entire defence against AI-generated competitor directories.

**Current status.** Live in production and functional, but **not publicly launched and not monetized**. Indexing is controlled by `SITE_IS_PUBLIC` in `src/lib/site.ts` (PR #37, `144cfea`) — that flag drives both the root metadata `robots` noindex/nofollow and `robots.txt` `Disallow: /`. It is **currently `true`** (verified 2026-10-20: `src/lib/site.ts`, and live `robots.txt` serves `Allow: /` with a sitemap) — the catalog is indexable. It was `false` (friends-and-family) when this file was written; see 4.25. There is no paywall enforcement; payment plumbing exists but is not switched on. It is a solo side project executed with professional discipline: the owner does not depend on it for income, and the operating constraint that governs every architectural decision is that it must stay **low-cost and low-maintenance**. Features requiring constant human attention are disqualified unless they directly drive revenue.

The tutorial content pipeline has produced **183 registered per-platform guides** (count as of 2026-10-20; see 4.15 and 4.26).

---

## 2. Naming history

You will hit these within minutes. Nothing here is a bug; all of it is history.

| What you'll see | What it actually is |
|---|---|
| `ai-launchpad` | The `name` field in `package.json`. An early name, never used anywhere else. Ignore it. |
| `launchpad-hq` | The GitHub repository (`stevensonzj-ai/launchpad-hq`), the Vercel project, and the Sentry organisation. |
| `launchpadhq` | The local working directory on the owner's machine (`C:\Users\Zach\Projects\launchpadhq`). |
| `LaunchpadHQ` / `LaunchPad HQ` | The product. `LaunchpadHQ` is the correct product spelling; `LaunchPad HQ` is the name of the Claude project the archives came from. |
| `javascript-nextjs` | The Sentry **project** name. A setup-wizard default that was never renamed. It is this app. |
| `middleware.ts` | Does **not exist and must never be created.** Next.js 16 renamed middleware to `src/proxy.ts`. Creating `middleware.ts` will conflict with it. Every prior session records this rule; it is the single most repeated instruction in the project. |
| `tutorialTier` | An earlier name for what is now `accessTier`. Only `accessTier` exists in code. |
| `Tutorial`, `UserProgress` | Prisma models in `prisma/schema.prisma`. **Dead scaffolding, intentionally unwired.** `prisma.tutorial` appears nowhere in `src/`. Live tutorials are static TypeScript. Do not "finish wiring" them — see § 4. |
| `industry-specific-ai`, `audio-music-voice-ai`, `browser-extensions-productivi` | Category slugs **deleted** in the May 2026 taxonomy restructure. 301/308 redirects for them live in `next.config.ts` and `src/proxy.ts`. |
| `ai-plugins-for-business-softwar` | A truncated slug caused by an Excel import bug. Renamed by migration to `ai-plugins-business-software`; the redirect is retained. |
| `import-platforms-legacy.ts` | Was `import-platforms.ts`. Renamed and guarded behind a `--force-legacy-import` flag so it can't be run by accident. Kept for the historical record only. |
| `Prompt.author` (String?) | A legacy column that coexists with the modern `user` relation. Some old rows have one and not the other; the API projection falls back `user.name → author → "Anonymous"`. |
| `dev-local` / `ep-hidden-truth-aj8wfxc2` | The Neon **development** database branch. Local development points here. |
| `ep-odd-mud-ajdk8f99` | The Neon **production** compute. If you see this hostname in a local `DATABASE_URL`, stop — see gate **G1**. |
| `make-integromat`, `otter-ai`, `perplexity-ai`, `canva-ai-magic-studio`, `adobe-acrobat-ai-assistant` | Real database platform slugs whose tutorial **filenames** are shorter (`make-`, `otter-`, `perplexity-`, `canva-ai-`, `acrobat-ai-`). Six of the 183 tutorial files diverge this way (`tldv-` → `tl-dv` is the sixth). `CLAUDE.md` describes the convention incorrectly — see § 4. |
| `github-copilot` ≠ `microsoft-copilot` | Two separate catalog rows. Cross-wiring them is an easy mistake. |
| `runway` ≠ `runway-for-education` | Same — two separate rows. |
| `canva-ai-magic-studio` ≠ `canva-magic-studio` | Same — two rows. The second is deliberately left unwired to any tutorial. |
| `runway-ml`, `eleven-labs` | **Not real slugs.** They appear as guesses in older notes. Ignore them. |
| `Fable` / `Fable 5` | A Claude model used for exactly one autonomous coding sprint in June 2026, which produced six branches. Not a service, not a dependency, not part of the running system. |
| `Cowork` | The Claude desktop assistant, used by the owner for content drafting. Evaluated for the tutorial pipeline and declined. Not part of the app. |
| `OpenClaw` | Earlier exploratory scaffolding, long abandoned. Its leftovers are the dormant `Tutorial` model and the original static tutorial file. The standing rule is *"OpenClaw output is input, not ground truth."* |

---

## 3. Reading order and what is authoritative

Read in this order. Stop at each and take it at the weight given.

1. **This file (`START-HERE.md`)** — governs everything below it. Where it contradicts another document, this file wins, because it was written last and written specifically to reconcile them. Written on 2026-09-07, partly by an agent working through a Linux mount of a Windows machine. Four of its claims about the local environment were wrong on first writing and were corrected the same day — see gate G18. Treat its environment-specific statements as verifiable rather than authoritative, and check them where they matter.
2. **`CLAUDE.md`** (repo root, ~480 lines) — the standing engineering briefing. **The primary authority on conventions, coding rules, architecture and the moderation policy.** It is substantially accurate and genuinely good. Its header claims `Last updated: 2026-04-24`; that is wrong — it was materially rewritten in June 2026. It has five known errors, all listed in § 4. Trust everything in it *except* those five.
3. **`AGENTS.md`** (repo root, 5 lines) — one rule, still current: this is Next.js **16**, whose APIs and file conventions differ from what a model trained earlier will assume. Read the relevant guide in `node_modules/next/dist/docs/` before writing framework code.
4. **The code itself** — `prisma/schema.prisma` is the canonical data model. `src/data/tutorials/types.ts` is the compile-time contract for tutorial content. **Where any document disagrees with the code, the code wins and the document should be corrected.** This is a standing instruction from the owner, not a suggestion.
5. **`docs/handoffs/*`** — the most recent session handoffs, written to be current rather than archived. **This is where you find out what happened most recently and what was left open.** Newest file wins where two disagree. It still sits below the code in this ordering: a handoff describes what was true on the day it was written, and where it disagrees with `prisma/schema.prisma` or `src/data/tutorials/types.ts`, the code wins. Check the newest file's date against `git log` — if commits are newer than the handoff, work has happened that nobody wrote up. Do not confuse this directory with `docs/history/`, which is the opposite thing.
6. **`docs/history/README.md`** — the index to the archived project record, with a warning about how to read it.
7. **`docs/history/*`** — 24 archived documents. **Historical record, not instructions.** Read § 4 of this file before you act on anything in there.
8. **`docs/archive/*`** — four pre-2026 planning documents that predate the authentication and payments integration entirely. `CLAUDE.md` correctly warns that following their instructions would revert real progress. Read only to understand how the project got here. All four are readable UTF-8 as of 2026-09-07 — `IMPLEMENTATION_TASKS.md` was UTF-16 LE until then and was converted — so if you encounter one that is unreadable, that is a new problem rather than a longstanding one. One pre-existing oddity remains in `IMPLEMENTATION_TASKS.md`: a stray U+0008 control character at line 72 has mangled a code fence, which is why `file(1)` reports "with overstriking" on that file. It is original to the document — present in the pre-conversion blob — and was left in place deliberately so the UTF-8 conversion could assert that content was unchanged. It is harmless; the file is history, not instructions.

### What is authoritative on what has actually been *tested*

Read this paragraph carefully, because the honest answer is uncomfortable.

**There is no test suite.** No unit tests, no integration tests, no end-to-end tests, no CI test job. `CLAUDE.md` states this plainly and calls it a deliberate deprioritisation for the current phase. The only automated gates are `npm run typecheck` (`tsc --noEmit`) and `npm run build`.

Consequently there is **no single document that authoritatively records what has been verified.** The nearest thing, and the one you should treat as the verification record, is **`docs/history/session-22-handoff.md`** — the most recent handoff. Each handoff's opening block states the production deployment that was verified live against a specific commit sha, and its body records what was checked by hand on a Vercel preview. Older handoffs are authoritative *for the state at their date only*.

`docs/session-4-manual-test.md` is a genuine manual test checklist for the prompts and discussions flow. It is thorough and still broadly valid for those surfaces, but it is a one-off from an early session, was never generalised, and covers perhaps a tenth of the app.

**Practical consequence for you:** "it compiles" means very little here. A merge in Session 12 passed both typecheck and build with a dropped React prop that broke a badge on the highest-traffic page. Human preview verification is the real gate. See gate **G11**.

---

## 4. Superseded claims

This is the most valuable section of this document. Every entry is a claim that appears somewhere in this repository, is stated confidently, and is **false**. They are ordered by how much damage acting on them would do.

### Critical — acting on these would break or revert real work

**4.1 — "Payments use Clerk Billing."**
*Where:* `docs/history/business-strategy-reference.md`, § "Payments architecture (decided)", stated as a locked decision with supporting rationale, cost analysis and free-trial mechanics.
*Truth:* Billing is the **raw Stripe SDK**. Three hand-rolled routes at `src/app/api/stripe/{checkout,portal,webhook}/route.ts`, a shared client at `src/lib/stripe.ts`, `STRIPE_PRICE_ID` read directly. There is **zero Clerk Billing in the codebase**. Clerk is **authentication only**. This was established by direct code inspection in Session 18 and the reference doc was never updated. *Implication:* the Clerk development→production migration and the Stripe production wiring are two independent tracks, not one integration.

**4.2 — "Tutorials are greenfield / zero work done."**
*Where:* `docs/history/product-roadmap-reference.md`, feature inventory table.
*Truth:* **183 tutorial pages are registered** (as of 2026-10-20). Each renders at its own `/platform/{slug}/guide` URL (see 4.27). This claim is roughly four months and three shipped batches out of date.

**4.3 — "Tutorials are database-backed; a three-column migration adds `lastReviewedAt`, `changelogUrl` and an `accessTier` enum to the tutorial table."**
*Where:* `docs/history/tutorial-template-spec.md` § 9, and `docs/history/session-14-handoff.md`, both stating it as a locked decision.
*Truth:* **Reversed in Session 15 and the migration was cancelled, not deferred.** Tutorials are static TypeScript files in `src/data/tutorials/`, one per platform, validated at compile time by `src/data/tutorials/types.ts`. `accessTier` is a TypeScript union (`'FREE' | 'PREMIUM'`), **not** a Prisma enum. The Prisma `Tutorial` and `UserProgress` models exist but are dormant and deliberately unwired.
*Why this one is dangerous:* "wire the tutorials through the database" is exactly the instinct a competent engineer will have on seeing an unused `Tutorial` model. It is the wrong path, and both `CLAUDE.md` and Session 15 say so explicitly. **Do not route tutorials through the database.**

**4.4 — "`scripts/dedupe-jasper-platforms.ts` should be run to clean up duplicate Jasper rows."**
**[Corrected in CLAUDE.md on 2026-09-07.]** 
*Where:* `CLAUDE.md`, § "Data conventions" and § "Priority roadmap → P0", stated without qualification.
*Truth:* The instruction is correct but **materially incomplete in a way that can destroy production data.** The script **defaults to LIVE writes**, not dry-run, cushioned only by a five-second countdown. It must be run with `--dry-run` explicitly, against a Neon branch, first. See gate **G2**. Every handoff from Session 13 onward flags this; `CLAUDE.md` does not.

**4.5 — "The archetype is derivable from the platform's category and does not need its own field."**
*Where:* `docs/history/tutorial-template-spec.md` § 6.
*Truth:* `archetype` is a **required field** on `PlatformTutorialData` and is an editorial judgement, not a derivation. It selects the heading shown above the starter cards via an exhaustive `Record` in `src/components/tutorials/platform-tutorials.tsx`. In Session 22 two pages were briefed as `recipes` and had to be corrected to `pick-and-setup` because the rendered heading would have read "Starter automations to try" above cards that described no automations. **The check that catches this is reading the archetype's heading string against the actual card titles**, not reasoning about which archetype a tool "feels like."

### Significant — these will send you to redo finished work or chase fixed bugs

**4.6 — "The `CLAUDE.md` audit is outstanding."**
*Where:* `docs/history/claude-md-audit-deferred.md`, presented as an open to-do list across three tiers.
*Truth:* Tiers 1 and 2 were executed in Session 18 (two documentation-only pull requests) and verified by literal-string grep. Only the **Tier 3 structural lean-down** remains open, and it gates nothing.

**4.7 — "Two quiz feature branches are unmerged; read this first."**
*Where:* `docs/history/product-roadmap-reference.md`, top section, explicitly labelled "read this first."
*Truth:* Both merged in June 2026, along with four other branches. The section's framing makes it the first thing a reader trusts and the first thing that misleads them.

**4.8 — "The Discover difficulty and free-tier filters are still to build."**
*Where:* `docs/history/product-roadmap-reference.md` and `docs/history/business-strategy-reference.md`.
*Truth:* Shipped, then the entire Discover filter UI was redesigned and re-shipped in July 2026 as a compact bar of native `<select>` dropdowns with removable filter pills and a reactive result count.

**4.9 — "The Discover filter redesign should be a 'Filters' button opening a popover on desktop and a slide-up sheet on mobile."**
*Where:* `docs/history/session-13-handoff.md`, design notes.
*Truth:* **Explicitly rejected** in Session 21 on published usability-research grounds (hiding critical filters behind a single button is an anti-pattern for a small facet count) and because building it would have meant hand-rolling the project's first popover primitive. Shipped as four visible native dropdowns instead. If a dropdown ever needs to become a custom control, the sanctioned upgrade path is Radix — **not** a hand-rolled popover.

**4.10 — "Remove duplicated content between the platform detail sidebar and main column (P0 bug)."**
**[Corrected in CLAUDE.md on 2026-09-07.]** 
*Where:* `CLAUDE.md`, § "Priority roadmap → P0", item 2.
*Truth:* **The bug does not exist.** A field-by-field audit in June 2026 confirmed the platform detail page is single-column and an earlier redesign had already fixed it. `CLAUDE.md` still lists it, hedged as "unverified."

**4.11 — "Tutorial files are named `{platformSlug}-getting-started.ts`."**
**[Corrected in CLAUDE.md on 2026-09-07.]** 
*Where:* `CLAUDE.md`, § "Tutorials".
*Truth:* The filename stem is the tutorial's own **`slug`**, which differs from `platformSlug` on six of the 183 files: `acrobat-ai-`, `canva-ai-`, `make-`, `otter-`, `perplexity-`, `tldv-`. Registration and lookup are by `platformSlug`, which must exactly match a real `Platform` row — **verify it against the database, never assume it.**

**4.12 — "`getPlatformCount()` rounds down to the nearest ten."**
**[Corrected in CLAUDE.md on 2026-09-07.]** 
*Where:* `CLAUDE.md`, § "Data conventions".
*Truth:* `getPlatformCount()` in `src/lib/platforms.ts` returns the **exact** count. The rounding is a separate exported helper, `roundDownToTen()`, in the same file. The underlying rule — never hardcode a platform count anywhere — is correct and still binding.

**4.13 — "Resend is scoped to the `send.` subdomain; verify the sender matches or mail won't send."**
*Where:* `docs/history/session-9-handoff.md`, `docs/history/claude-fable-5-session-handoff.md`, `docs/history/session-10-handoff.md`, repeated as an open risk.
*Truth:* The root domain `launchpadhq.io` **is** verified in Resend, and moderation email was confirmed delivering in production in Session 14. The warning is retired.

**4.14 — "Pilot tutorial pages stay in documents and are not indexed until the quality bar is confirmed."**
*Where:* `docs/history/tutorial-template-spec.md` § 10.
*Truth:* All registered pages are live in production. Indexing is governed by `SITE_IS_PUBLIC` in `src/lib/site.ts` (PR #37, `144cfea`), not a per-page tutorial hold — and that flag is now `true` (4.25).

### Time-rotted — harmless once you know, confusing until you do

**4.15 — Tutorial page counts.** Handoffs state 4, 5, 9, 19 and 29 live pages at their respective dates. **183 is current as of 2026-10-20** (`ls src/data/tutorials/*.ts` minus `types.ts` and `index.ts`; it matches the `index.ts` registry). Re-count rather than trusting this number.

**4.16 — "main is at `<sha>`."** Every handoff opens with one. All are superseded; several are *below* the current HEAD. See § 8 for the real state — which is itself untidy.

**4.17 — "Zach is starting paternity leave soon."** **[Corrected in CLAUDE.md on 2026-09-07; still present in the archived Session 8 and 9 handoffs, correctly, as historical record.]** Appears in `CLAUDE.md` § "Current context (as of April 2026)" and in Sessions 8 and 9. **Stale.** The child was born in late April 2026 and Session 10 explicitly retires the framing. There is no absence cliff and no deadline pressure. The real constraint is fragmented time, which makes small well-reviewed increments *more* important, not less.

**4.18 — `CLAUDE.md`'s header date, `2026-04-24`.** **[Corrected in CLAUDE.md on 2026-09-07.]** Understates the file's currency by two months and invites you to distrust the whole document. Those five claims were corrected on 2026-09-07; their entries above are retained as record.

**4.19 — `CLAUDE.md`'s "Step 0 — Full feature audit (the next task)" and the P0/P1/P2/P3 roadmap beneath it.** That audit never happened and the P-band sequence does not describe what has actually been worked on since April, which was the tutorial content pipeline almost exclusively. Treat the roadmap as a menu of unstarted ideas, not as a plan in progress.

**4.20 — The tutorial reference prose in `docs/history/tutorial-reference-pages.md`.** Use it for voice, structure and depth. **Do not use it for facts.** Session 15 found that the "validated" ChatGPT draft named a model that had been retired and omitted two capabilities that had since become core — within weeks of being written. That discovery is the origin of the standing research rule, gate **G16**.

### Not superseded — an open defect, recorded here so it isn't lost

**4.21 — Sora 2 is in the live catalog and the product is discontinued.**
Discovered by accident in Session 22. OpenAI ended the web and app experiences on 2026-04-26. A user can currently find, filter to, and click through to a platform that no longer exists. The same row also carries an incorrect `costTier` of `ENTERPRISE`. **This has not been fixed.** It reframes a larger question nobody has answered: nothing in the system detects whether a catalogued platform still exists, and with ~170 rows Sora is unlikely to be the only one. See § 8.

### Added after the initial handoff

**4.22 — The free/paid split is stated two incompatible ways.**
*Where:* `CLAUDE.md` § "Free vs. paid feature split" listed the prompt library and community discussions as **Paid**, while `docs/history/business-strategy-reference.md` lists both as free to view with a free account to post — and notes that opening them shifted them "from 'paid pillar' toward 'free funnel'," which is why the paid tier's weight moved onto news, deep tutorials and personalization.
*Truth:* The strategy doc is correct and **the code agrees with it** — a Session 10 recon confirmed both surfaces already implement public `GET` with `401` on `POST`, and that was re-verified by direct code inspection on 2026-09-07. `CLAUDE.md`'s table was the older decision and was corrected on 2026-09-07. The archived strategy doc is right on this point; treat `CLAUDE.md`'s current access-model section as authoritative.
*Found by:* an external reviewer reading the repo cold — which is what this ledger is for.

---

### Added during the 2026-10-15 design refresh

**4.23 — "There is no test suite."**
*Where:* § 3 and the standing-debt/autonomy summaries below, plus `CLAUDE.md`.
*Truth:* Current `origin/main` includes `npm test`, with 44 passing tests before this design work, covering quiz mapping/scoring, platform display, overview field uniqueness, sponsor ordering, and fact-file audits. The design branch adds five checks for Discover search/filter URLs and card fact precedence/quiz signals. This does not establish full end-to-end coverage or change the autonomy level. Follow current `package.json` for the test command.

**4.24 — The small palette is no longer the entire visual brief.**
The owner explicitly approved additional violet, coral, cyan, and mint accents for discovery in the 2026-10-15 design conversation. The final direction retains the original headline and rocket, uses faint stars without nebula clouds, preserves the four colorful goal cards and two workflow previews, and uses charcoal/white/orange/gold for the matching banner and guide surfaces. This is a scoped, owner-approved design evolution, not permission to add arbitrary colors elsewhere.

### Added 2026-10-20 (tutorial guide URLs)

**4.25 — "`SITE_IS_PUBLIC` is `false`; the site is friends-and-family noindex."**
*Where:* § 1, 4.14, § 9 (Google Search Console), § 10 (launch chain, demand evidence), and the `robots.ts` header comment.
*Truth:* `SITE_IS_PUBLIC` in `src/lib/site.ts` is **`true`**. Verified 2026-10-20 against the code and against live `https://www.launchpadhq.io/robots.txt` (`Allow: /`, sitemap advertised). It was flipped on 2026-10-14 in `47f0e2e5` ("Go-public flip: index the catalog and open /advertise", #50). Paywall enforcement is a separate switch (`PRO_PLAN_ENABLED`, currently `false`).

**4.26 — "29 tutorial pages."**
*Where:* §§ 1, 2, 4.2, 4.11, 4.14, 4.15, 8, 9, 11 — corrected in place.
*Truth:* **183 registered tutorials** as of 2026-10-20. `accessTier` splits them **152 `FREE` / 31 `PREMIUM`, but that split is data only**: nothing renders the field or gates on it (4.27).

**4.27 — "Tutorials render as a Tutorials tab; deep tutorials are a paid feature."**
*Where:* § 9 source map, § 10 access levels, and `CLAUDE.md` § "Access model" (corrected there on 2026-10-20).
*Truth:* Owner decision 2026-10-20: **tutorials are free and public, all of them.** Each has its own indexable page at `/platform/{slug}/guide` (own title, self-canonical, Article JSON-LD); `/platform/{slug}?tab=tutorials` 308s there when a tutorial exists; `/tutorials` is a real index; the sitemap lists one guide URL per tutorial whose `Platform` row exists. The reader-facing "Tutorial · FREE/PREMIUM" label was removed; the `accessTier` field was left in place.

**4.28 — The `dev-local` Neon branch is missing Platform rows that exist in production.**
*Not superseded — an environment gap, recorded so it isn't mistaken for a bug.* On 2026-10-20, 19 registered tutorials had no `Platform` row in `dev-local` (`capcut`, `captions`, `deepl`, `deepseek`, `freepik-ai`, `gamma`, `hedra`, `higgsfield`, `kimi`, `kling-ai`, `krea`, `meta-ai`, `napkin-ai`, `perplexity-comet`, `poe`, `quillbot`, `qwen`, `speechify`, `veed` — the two "Manual batch, 2026-10-15" groups in `src/data/tutorials/index.ts`), while all 19 overview pages return 200 in production. Locally their `/guide` pages 404 and they drop out of the sitemap and `/tutorials`, by design. Bringing `dev-local` level with production is an operator step (G3).
*Resolved 2026-10-20 (operator-approved, `dev-local` only, hostname-gated to `ep-hidden-truth-…`):* ran `scripts/seed-phase1-batch1-platforms.ts`, `scripts/seed-batch2-platforms.ts` and `scripts/seed-batch3-platforms.ts` with `--apply`. The dry-runs showed creates only; the live runs reported `created=18/14/19 updated=0`. Besides the 19 tutorial slugs, this also added `fathom`, `fireflies-ai`, `granola` and the other 29 batch rows. Afterwards the dev sitemap listed 183 `/guide` URLs, `/tutorials` linked 183 guides, and there were 0 orphans. The scripts' `update:` branch overwrites content fields on rows that already exist. Re-running them is safe only while the seed data still matches the database, so dry-run first.

**4.29 — Batch seed scripts overwrite existing rows when re-run.**
*Not superseded — an open tooling gap, logged 2026-10-20, not acted on.* `scripts/seed-phase1-batch1-platforms.ts`, `seed-batch2-platforms.ts` and `seed-batch3-platforms.ts` write via `prisma.platform.upsert`, whose `update:` branch rewrites every content field (description, pricing, tagline, …) on a row that already exists; only the curated arrays and `featured` are create-only. Re-running one after a row has been edited in Prisma Studio or by a later catalog-audit script silently reverts that edit. Candidate fix: make create-only the default and put updates behind an explicit flag. Until then, always run `--dry-run` first and treat any `~ would update` line as a stop.

**4.30 — `scripts/` is excluded from typecheck.**
*Not superseded — an open tooling gap, logged 2026-10-20, not acted on.* `tsconfig.json` has `"exclude": ["node_modules", "scripts"]`, so `npm run typecheck` never sees the operator scripts, and tsx runs them without type-checking. A one-off check on 2026-10-20 found the only errors were 22 pre-existing ones in `scripts/import-platforms-legacy.ts`, a pre-2026-05-taxonomy importer that refuses to run without `--force-legacy-import`. Candidates: delete that script, then add a `typecheck:scripts` gate.

**4.31 — The Stripe webhook returns 503 before the Pro guard when `STRIPE_WEBHOOK_SECRET` is unset.**
*Not superseded — an open gap, logged 2026-10-20, not acted on.* Since #80, `src/app/api/stripe/webhook/route.ts` acknowledges verified events with a 200 no-op while `PRO_PLAN_ENABLED` is false. The guard runs after signature verification, though, which needs the secret. Without the secret the route returns 503 first, so registering an endpoint in the Stripe dashboard before setting the secret in Vercel would send Stripe into retries. Set the secret before registering any endpoint. Confirmed 2026-10-20: production returns 503 to an unsigned POST, so the secret is unset.

**4.32 — The Clerk `*_AFTER_SIGN_IN_URL` / `*_AFTER_SIGN_UP_URL` env vars are ignored.**
Clerk *_AFTER_SIGN_IN/UP_URL names are ignored by @clerk/nextjs 7. Production reaches /onboarding correctly anyway (confirmed by a live sign-up), so routing comes from newer env names in Vercel or the Clerk dashboard paths. Only local .env.local uses the old names; optional local fix: rename to NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL / _SIGN_UP_FALLBACK_REDIRECT_URL. /onboarding is a one-time welcome page (quiz / Discover choice) that sets onboardingComplete on first visit, so the Session 26 loop concern is resolved. No action needed.

**4.33 — Moderation emails from preview builds link to the preview host.**
*By design, logged 2026-10-20.* `getAppBaseUrl()` (`src/lib/app-url.ts`) returns `https://${VERCEL_URL}` when `VERCEL_ENV=preview`, so Approve/Reject links in emails from a preview submission point at that `*.vercel.app` deployment, behind Vercel SSO. Production links always use `SITE_URL`.

**4.34 — "Every Platform row is public; the sitemap, Discover and the detail page apply no visibility gate."**
*Where:* the old comment in `src/app/sitemap.ts`, and the "same catalog visibility" assumption in § 9.
*Truth (2026-10-20, catalog accuracy cleanup PR):* fact files can now set `visibility: "hidden"`, and `src/lib/catalog-redirects.ts` lists duplicate rows that 301 elsewhere. `hiddenPlatformSlugs()` (`src/lib/catalog-visibility.ts`) drops both from the sitemap, Discover, search, recommendations, `/api/platforms` and same-category related links; hidden pages stay reachable by URL but are noindexed. Fact files also gained `status` (a sourced "what happened" notice), `officialUrl` (overrides `website`) and the lifecycle values `acquired` / `renamed`. A `discontinued` product with a status gets a "What Happened to X?" title and drops its pricing, apps and guide link. `scripts/update-catalog-audit-3.ts` (operator-only, dry-run by default) syncs the renamed rows' `name` / `website` / `company` into the database; until it runs, the overlay already shows the corrected values on platform and guide pages, but Discover cards and search still use the old database names.

### Added 2026-11-12 (quiz default picks, #169)

**4.35 — "The quiz ranks results purely by keyword score, and each card shows a '% match'."**
*Where:* § 8 "What is shipped and live" (quiz bullet, corrected in place below), and any handoff before 2026-11-12.
*Truth:* Since #169 (`10713146`, live 2026-11-12):
- Hand-set **default picks** per goal and experience level lead the results whenever they pass the budget and visibility filters. They live in `src/data/quiz-defaults.ts`, each with one sourced "why" sentence, and no affiliate slug can be a default.
- Below them, a tool must match a goal keyword **and** sit in a category that goal allows. The allow-list is `GOAL_CATEGORIES`. `ai-apis-developer-services` is allowed for coding at intermediate/advanced only, and four specialist categories are never allowed.
- With `runtime=local`, a goal that has local picks shows only `local-open-source-ai` tools. Video, audio and automation show a one-line notice, then their normal cloud defaults.
- The "% match" badge is gone: the score is a raw sum, not a percentage.
- `/quiz/results` now lives in the `(app)` route group. The URL is unchanged.
- `scorePlatform` and `rankScoredPlatforms` are unchanged, and MCP does not use `src/lib/quiz-ranking.ts`.

**4.36 — The catalog's free-tier flag is wrong for four platforms.**
*Not superseded — an open data gap, logged 2026-11-12, not acted on.* `invideo-ai`, `julius-ai`, `notion-ai` and `khan-academy-khanmigo` are all FREEMIUM in the catalog, so they pass a "Free only" quiz budget. On 2026-11-12 the vendor pages showed something narrower:
- invideo.io/pricing listed no free plan.
- Julius's pricing page (seen as a search snippet; the site returned 403) put analysis under paid tiers.
- Notion's free plan includes only a trial of Notion AI.
- Khanmigo is free for teachers only; learners pay.

#169 removed all four from the quiz default picks, but they can still appear as ordinary results. They need a catalog recheck through the numbered catalog-audit process.

**4.37 — `src/lib/mcp/catalog-snapshot.json` is behind production.**
*Not superseded — an open gap, logged 2026-11-12, not acted on.* The snapshot is an offline reconstruction used only by tests, and it has drifted from production in more than one place. Example: it has `opus-clip` in `gaming-creative-ai`, while the live `/data/v1` feed has it in `video-creation-editing`. Tests built on the snapshot (the quiz goldens, MCP goldens) can pass against a catalog that production no longer has. Regenerate it from a real `/data/v1` pull, as its own `note` field says.

**4.38 — Several API platforms are marked `BEGINNER` in the catalog.**
*Not superseded — an open data gap, logged 2026-11-12, not acted on.* In the catalog snapshot, 12 of the 19 rows in `ai-apis-developer-services` carry `difficultyLevel: BEGINNER`, among them `openai-api`, `anthropic-api`, `amazon-bedrock`, `azure-openai-service` and `pinecone`. That isn't true for a first-time user of a cloud API console. #169 works around it: `EXPERIENCED_ONLY_CATEGORIES` keeps that category out of beginner coding results. The data itself is unchanged and still feeds Discover's difficulty filter.

**4.39 — The local Windows production build crashes in "Collecting page data".**
*Not superseded — an open environment defect, logged 2026-11-12, not acted on.* On the owner's machine, `npm run build` compiled and passed TypeScript, then a page-data worker died with exit code `3221226505` (`0xC0000409`, `STATUS_STACK_BUFFER_OVERRUN`). It logged no "heap out of memory" message, and it ran with 11 workers. It was not retried. The Vercel build of the same commit passed. Until this is diagnosed, the Vercel preview build is the build gate for changes made on Windows. Do not read a local crash as a code fault without checking Vercel.

**4.40 — Below the default picks, quiz results are still ordered by keyword count.**
*Fixed in part 2026-11-19 (branch `fix/quiz-scorer-word-match`): `scorePlatform` now adds 10 per chosen goal with at least one keyword match, not 10 per keyword, so keyword-dense copy no longer outranks terse copy. Equal scores now break by primary category (`PRIMARY_GOAL_CATEGORIES` in `src/data/quiz-defaults.ts`, specialists first), then position in `src/data/discover-popular.ts`, then name. Structured-signal ordering (outbound-click data) is still not built; the difficulty penalty and the priority points still decide most score gaps. The entry as logged on 2026-11-12 follows.* The category guard decides *which* tools may appear. Their *order* still comes from `scorePlatform`, which rewards matching more goal keywords. A tool with keyword-dense copy outranks a better fit with terse copy. Structured signals (outbound-click data was the plan) are the intended replacement. See also 4.41, and the rejected idea of enriching descriptions in § 11.

**4.41 — Quiz keyword matching is substring matching: "ide" fires inside "guide" and "video".**
*Fixed 2026-11-19 (branch `fix/quiz-scorer-word-match`): `keywordMatches` in `src/lib/recommendations-score.ts` matches a keyword of three characters or fewer as a whole word and a longer keyword at the start of a word, case-insensitive. `ides` was added to the coding keywords so "JetBrains IDEs" still matches. Both examples below no longer match coding, and the coding + video / local golden was re-baselined. The entry as logged on 2026-11-12 follows. It extends the "keyword substring false-positives" entries in § 8 and § 11.* Two live examples from #169:
- The coding keyword `ide` matched `gemini-notebook` through "Study gu**ide** creation". That let a notebook tool into a coding result on the preview.
- The same keyword matched `comfyui` through "image and v**ide**o generation". As of 2026-11-12, production's coding / beginner / free / local result lists ComfyUI fourth.

The fix is word-boundary matching in `scorePlatform`. That changes the scorer, so it needs its own PR and re-baselined quiz goldens. `text-conversational-ai` stays allowed for coding (owner decision, 2026-11-12).

**4.42 — Any page without its own dark wrapper renders white for light-mode visitors.**
*Fixed 2026-11-14 (branch `fix/quiz-local-category-and-body-bg`): the `body` rule now sits in `@layer base`, so the `bg-gray-950 text-white` classes on `<body>` win. The error pages followed on 2026-11-19 (branch `feat/front-door-cleanup`): `src/app/global-error.tsx` now imports `globals.css` and carries inline dark styles as a fallback, and `src/app/not-found.tsx` exists, rendering the header and a fixed-dark body. Both are unit-tested; neither was checked in a browser before the Vercel preview. The entry as logged on 2026-11-12 follows.* `src/app/globals.css` has an unlayered `body { background: var(--background); color: var(--foreground) }`, with `--background: #ffffff` outside `prefers-color-scheme: dark`. Unlayered CSS beats Tailwind's layered utilities, so the `bg-gray-950 text-white` classes on `<body>` in `src/app/layout.tsx` lose. Pages inside `(app)` are hidden from this by `<main className="bg-gray-950">`. `/quiz/results` sat outside the group and rendered white, with an invisible heading, until #169 moved it. Fix at the root (remove the rule or put it in a layer), then check the pages outside `(app)`: sign-in, sign-up, the error pages.

**4.43 — With `runtime=local`, video/audio/automation results can include a local tool under a notice that says "these results are cloud tools".**
*Fixed 2026-11-14 (branch `fix/quiz-local-category-and-body-bg`), on both sides. Rule: `allowedCategories` now adds `local-open-source-ai` only when at least one chosen goal has local picks, so video, audio and automation on their own return cloud tools only. Wording: when the answer mixes goals with and without local picks (coding + video), local picks lead the list, so the notice ends "…so the {names} picks below are cloud tools." (owner-approved 2026-11-14); with no local-pick goal the 2026-11-12 sentence is unchanged. The entry as logged on 2026-11-12 follows.* Goals without local picks keep `local-open-source-ai` in their allowed categories. On production on 2026-11-12, video / beginner / free / local listed ComfyUI twelfth. The owner-approved notice ("…so these results are cloud tools") is then slightly untrue. Fix either side: drop the local category for those goals, or reword the notice.

### Added 2026-11-19 (front-door cleanup)

**4.44 — An unknown URL sends a signed-out browser to sign-in, not to a 404.** *Fixed 2026-11-21 by #183: `src/proxy.ts` now protects an explicit list of private routes (`src/lib/protected-routes.ts`) instead of allow-listing public ones, so unknown paths reach `src/app/not-found.tsx`. The entry as logged on 2026-11-19 follows.*
Any path that is not on the public list in `src/proxy.ts` goes through Clerk's `auth.protect()`, and Clerk redirects browser page requests to `/sign-in` (non-browser clients get a 404). Confirmed on production on 2026-11-19: `www.launchpadhq.io/zz-nope-404-check` returned a 307 to `/sign-in?redirect_url=…` with `X-Clerk-Auth-Status: signed-out`. Previews behave the same. The new `src/app/not-found.tsx` therefore only shows for unknown paths under a public prefix (for example `/platform/nope`) and for `notFound()` calls. The fix is a middleware change (for example, protect an explicit list of private routes instead of allow-listing public ones), so it needs its own reviewed PR.

### Added 2026-12-24 (quiz coverage)

**4.45 — "Below the default picks, a tool must match a goal keyword", and "the quiz shows at most twelve results".**
*Where:* 4.35 above, § 8 "What is shipped and live" (quiz bullet), and any handoff before 2026-12-24.
*Truth:* A check against the live catalog on 2026-12-24 (228 listed rows, 226 recommendable) found that 85 tools could never appear in the first twelve results for any of the 4,800 answer combinations: 35 in categories no goal allows, 23 whose `primaryUse` / `primaryUseCases` copy held no goal keyword, and 27 that qualified but never ranked in the top twelve. The owner chose the code-only fixes; the category guard is unchanged. Since this change:
- A tool matches a goal by a keyword **or** by sitting in one of that goal's match categories (`GOAL_MATCH_CATEGORIES` in `src/data/quiz-defaults.ts`, read by `matchCategoriesForGoal` in `src/lib/quiz-ranking.ts`). The list is the primary categories minus `research-academic-tools` under writing and data; developer APIs match coding for intermediate/advanced only; with `runtime=local` a goal that has local picks has no match categories. `scorePlatform` takes the category check as an optional third argument, so MCP and `rankScoredPlatforms` are unchanged. This is the "category-aware matching" that § 8 and § 11 describe as scoped and never implemented, applied to goal matching.
- `coding` and `meeting` were added to the coding and business keywords.
- `/api/recommendations` accepts an optional `limit` (default 12, clamped to 120) and returns `totalMatches`. `/quiz/results` and `/for-you` show "Show more matches", twelve at a time (`src/components/quiz/quiz-matches-with-more.tsx`). The first twelve are still the head of the same list.
- `src/lib/quiz-coverage.test.ts` fails when a recommendable tool in the snapshot is reachable by no answers and is not a named exception in `src/lib/quiz-coverage.ts`. `npm run audit:quiz-coverage` runs the same check read-only against the live `/api/platforms` list, because the snapshot lags production (4.37).
- After the change, on the same live rows: 187 of 226 reachable, 164 within the first twelve. The 39 left are the five blocked categories (35) plus `character-ai`, `inworld-ai`, `open-webui` and `vllm`, each with its reason in `UNREACHABLE_SLUGS`.

*Not superseded — open, logged 2026-12-24, not acted on.* Whether to open the blocked categories selectively (Qwen, DeepSeek, Kimi and DeepL are free consumer tools inside `international-regional-ai`; the three `career-job-search` tools are free and beginner-level; no goal leads to either) is the owner's call. "Business & productivity" draws from six categories, so its first twelve are decided mostly by the tie-break; splitting that goal is a quiz-design decision, also open.

**4.46 — "Nothing in International & Regional AI can appear in the quiz."**
*Where:* 4.35 and 4.45 above, and the comment on `GOAL_CATEGORIES` in `src/data/quiz-defaults.ts`.
*Truth:* Since 2026-12-24 four tools from that category are in the quiz: Qwen, DeepSeek, Kimi and DeepL. `QUIZ_CATEGORY_OVERRIDES` in `src/data/quiz-defaults.ts` files each under `text-conversational-ai` for the guard, goal matching and the tie-break only (`quizCategory` in `src/lib/quiz-ranking.ts`). The catalog rows and the category shown on cards are unchanged, and the other five tools in the category stay out.
- The owner considered a fifth quiz question ("are you comfortable with tools from companies based in China?") and chose a factual line on the card instead. Reasons recorded: `CLAUDE.md` says include with disclosure and not to sort by country; a fair question would have to cover every such tool already in results (CapCut, Kling) and several are arguable (MiniMax, Z.ai and Sand AI operate through Singapore companies; Manus was bought by Meta).
- The lines are `QUIZ_CARD_NOTES`, shown where a default pick's "why" sentence goes. Each says who runs the service and where its privacy policy says data is stored, with the policy date, and lists its sources and `checkedAt`. Read on 2026-12-24: DeepSeek's policy (updated Feb 10, 2026) names Hangzhou DeepSeek Artificial Intelligence Co., Ltd. and storage in the People's Republic of China. Qwen's (effective Dec 17, 2026) names NTH POWER GLOBAL TECH SINGAPORE PTE. LTD. and storage in Singapore. Kimi has two: kimi.com's (Beijing Moonshot Technology Co., Ltd., storage in the People's Republic of China) applies to users in mainland China and points everyone else to kimi.ai, whose policy (updated Nov 25, 2026) names NOVASCENT PRIVATE LIMITED and no storage country.
- These lines are statements of fact on the site and rot like any other. Re-read the sources when a policy date moves. They have had no second reader.
- Qwen was lifted on 2027-01-01 at the owner's request: `QUIZ_ORDER_AFTER` in `src/data/quiz-defaults.ts` sorts it right after Grok among equal scores, for the quiz only (Discover's Popular list is unchanged). On the live rows of 2026-12-24 that puts Qwen 10th for a beginner choosing Writing & content, and moves QuillBot and DeepL down one place each, so DeepL is in the first 12 less often. The exact position is Claude's proposal. Kimi is still reachable only through "Show more matches" (best position 16th).

## 4b. Credentials

**A full scan of every file added by this handoff, and of every file tracked in git, found no live credentials.** Specifically checked for: Stripe live and test keys, Stripe webhook secrets, Resend API keys, Postgres connection strings containing a password, AWS access key IDs, GitHub personal access tokens, and PEM private key blocks.

Two findings, neither actionable:

- `docs/archive/CURSOR_IMPLEMENTATION_PROMPT.md` contains two inert literal placeholders in an example block: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...` on line 33 and `CLERK_SECRET_KEY=sk_test_...` on line 34. Both end in a literal ellipsis and carry no key material, so a secret scan keyed on `sk_test_[A-Za-z0-9]{8,}` will not match either — do not read a clean scan as evidence they were removed.
- The Sentry DSN is hardcoded in `sentry.server.config.ts`, `sentry.edge.config.ts` and `src/instrumentation-client.ts`. This is **correct and intentional** — a DSN is a public client identifier that ships in the browser bundle regardless. It is not a secret and was a deliberate decision.

### The rule

**Credentials are not in this repository and must never be.** `.env*` is gitignored and no environment file is tracked. Real secrets live in three places only: Vercel's environment variable store, the owner's local `.env` and `.env.local`, and the individual service dashboards.

**You must never read, write, edit or print the contents of `.env`, `.env.local`, `.env.local.utf16.bak`, `.env.sentry-build-plugin`, `.env.vercel.production`, or anything under `.clerk/`.** This is not a soft preference — see gate **G10** for what happened the last time that file was mishandled. If a value needs to change, ask the owner to change it himself.

### What an operator must provide before specific work is possible

| Variable | Needed for | Note |
|---|---|---|
| `DATABASE_URL` | Anything touching Postgres | Lives in `.env`, **not** `.env.local`. Must point at the Neon `dev-local` branch for local work — see **G1**. |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Any authenticated route | Currently a Clerk **Development** instance. A production instance does not exist yet and is a pre-paywall prerequisite. |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_ID` | Checkout, portal, webhook routes | Test-mode. A production Stripe account requires the LLC and business bank account first — see § 10. |
| `RESEND_API_KEY`, `MODERATION_NOTIFICATION_EMAIL`, `MODERATION_SECRET` | Moderation email flow | `MODERATION_SECRET` is generated, not issued: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. |
| `NEXT_PUBLIC_APP_URL` | Absolute links in outbound email | Falls back sensibly but should be set. |
| `SENTRY_AUTH_TOKEN` | Source-map upload at build time | Runtime error capture works without it. Vercel-side only. |

Access to the Vercel, Neon, Clerk, Stripe, Resend, Sentry, Cloudflare and Google dashboards is the owner's alone. Any task requiring one of them is an **operator step** and you must stop and ask.

---

## 5. The failure history, written as hard gates

Every rule below is here because something specific went wrong. The reasoning is attached deliberately: a gate without its story gets rationalised away by a sufficiently confident agent at 2am. Read the *because* clause before deciding a gate doesn't apply to you.

**G1 — Confirm the database target before any write. Every time.**
Run `node -e "console.log(new URL(process.env.DATABASE_URL).hostname)"` — no credentials printed — and read the result. It must be `ep-hidden-truth-aj8wfxc2` (the Neon `dev-local` branch). If it is `ep-odd-mud-ajdk8f99`, you are pointed at **production**; stop.
*Because* on 2026-06-19 exactly that check revealed local development had been running against the production Neon compute for an unknown length of time. Everyday local work — any stray migration, seed or script — had been one command away from corrupting live data with no undo. It was found by running the check, not by anything failing.

**G2 — Never run `scripts/dedupe-jasper-platforms.ts` without `--dry-run`, and never against production first.**
The order is: Neon branch → `--dry-run` → read the logged duplicate JSON → confirm the canonical row → live on the branch → verify in the Neon SQL editor → only then production.
*Because* the script **defaults to LIVE writes**, cushioned only by a five-second countdown. It has sat merged and deliberately unrun since June 2026 across nine consecutive sessions for this reason alone. It is otherwise well built — idempotent, single atomic transaction, recovery logging — which is precisely what makes the default dangerous: everything about it invites confidence.

**G3 — Never execute a Prisma migration or a data script. Write them; do not run them.**
Create migration files only (`--create-only` or hand-written). The operator applies them manually, Neon branch first, verified in the SQL editor before production.
*Because* this discipline is why the May 2026 category restructure — two migrations, 45 platform reassignments, three category deletions — landed with zero rollbacks. It is also why the safety-guarded `DO $$` block in the deletion migration aborted correctly rather than orphaning rows.

**G4 — A credential that touches a transcript is a dead credential. Rotate it the same day.**
*Because* on 2026-06-19 a production-format Neon `DATABASE_URL` including the `neondb_owner` password was pasted into a planning conversation. **Neon roles span branches**, so what looked like a development credential was a production credential. It was rotated in Vercel and locally within the hour. Never paste a connection string anywhere, ever — print the hostname alone when you need to check.

**G5 — Never run `git clean -f`. Run `git clean -n` and read it.**
If an untracked file has a real-looking name, move it aside or commit it to a scratch branch before deleting anything.
*Because* in June 2026 a `git clean -f scripts/ src/lib/` intended as tidying permanently destroyed two untracked work-in-progress files. Nothing was ultimately lost only because they were later rebuilt from scratch. **`git clean -f` is the one git operation with no undo.**

**G6 — Never trust `git branch --merged` in this repository.**
Verify patch-equivalence with `git cherry` against the merge base, then delete with `git branch -D` — not `-d`, which reuses the same broken logic.
*Because* everything here merges by **squash**. A squashed commit has a different sha from the branch tip, so `--merged` reports "not merged" for content that is fully in main. Believing it will make you re-merge work that already shipped, or refuse to clean up branches that are genuinely done.

**G7 — "Merged" does not mean "deployed." Verify against the Vercel API.**
After any merge, poll for a deployment with `target: "production"` whose `githubCommitSha` matches main's HEAD, at state `READY` with `aliasError: null` and the apex and www aliases bound. Only then is it live.
**Until an agent has Vercel access, the operator performs this check and reports the result. An agent must not claim a deployment is live on the basis of a successful merge.**
*Because* in June 2026 a merge to main produced **no deployment at all** — the commit was clean on GitHub, GitHub reported "successfully deployed" (pointing at an old preview), and launchpadhq.io kept serving the previous build. The GitHub→Vercel webhook silently dropped. The recovery is an empty commit (`git commit --allow-empty`) to re-trigger. This happened more than once and is why deployment verification is a permanent part of the merge ritual rather than an optional check.

**G8 — Every serverless handler that reports to Sentry must `await Sentry.flush(2000)` before returning.**
*Because* on Vercel the function can freeze the instant the response returns, dropping the in-flight Sentry HTTP request. This cost most of a session in June 2026 chasing "Sentry isn't capturing" when Sentry was working the whole time and events were simply being discarded at the edge. The moderation route already does this in the `finally` of both its GET and POST handlers — match that pattern.

**G9 — Vercel environment variables are case-sensitive, cannot be renamed, and cannot be revealed after creation.**
*Because* `Sentry_auth_token` and `Resend_API_Key` were created with wrong casing and were silently inert — no error, no warning, just features that quietly didn't work. The only fix is delete-and-recreate, and since the value can never be read back out you must save it at creation time.

**G10 — Never touch `.env`, `.env.local`, or any file containing secrets. Ask the owner.**
*Because* `.env.local` was once UTF-16 LE — almost certainly created by a PowerShell `>` redirect, which defaults to UTF-16 — and Next.js/Turbopack read **none of it**. That single encoding fault presented as two unrelated bugs at once: a 500 on the moderation route (its secret was undefined) and a local authentication failure (Clerk fell back to a keyless throwaway instance). It had been latent for weeks because no local code path had needed that file until then. It is UTF-8 now. A careless rewrite puts it back.

**G11 — Verify on a Vercel preview before merging, and test the signed-out path.**
*Because* in June 2026 a branch passed `typecheck` and `build` completely clean and the preview caught a dropped React prop that broke the "Advanced" badge on `/quiz/results`. The signed-in page was correctly wired; the bug existed **only on the anonymous path**, which is the higher-traffic one. Compiling is not working, and the signed-in happy path is not the path most users take.

**G12 — Merge one branch at a time, against real post-merge main.**
Merge current main *into* the branch first, so the preview reflects the actual post-merge state rather than a stale base.
*Because* bulk-reviewing a stack means reviewing branch N blind to merges 1 through N−1. Doing it one at a time is what let Session 12 verify that two branches' edits to the same scoring file were genuinely orthogonal rather than assuming it.

**G13 — Never inline a multi-line body into a `gh` command from PowerShell.**
Use `gh pr create --fill`, then `gh pr merge <n> --squash --subject "..."`. For commit messages, `git commit -F <file>`.
*Because* PowerShell here-strings containing quotes or backticks break the parse. This bit twice in one session before the convention was locked.

**G14 — `Remove-Item Env:DATABASE_URL` between branch-targeted and production-targeted commands.**
*Because* `$env:DATABASE_URL='...'` persists for the entire PowerShell session, not just the next command. A restructure step in May 2026 ran against the wrong target because the variable was still set. It was caught only by reading the datasource line in Prisma's output.

**G15 — Interactive CLIs cannot run through an agent shell. Hand them to the operator.**
*Because* the Sentry setup wizard needs a real TTY; run non-interactively it installed the SDK and then exited **without writing any configuration**, leaving a half-finished state that looked like success. Run those in a standalone terminal and hand the resulting diff back for review.

**G16 — Research every volatile fact live, at authoring time, on the day you write it — then stamp that date.**
The pass covers model lineup, current capabilities, free-tier shape, pricing bands, recent additions **and deprecations**. Write to durable *mechanism*, never to a version number. `lastReviewedAt` means "volatile facts web-verified on this date" — no research pass, no fresh date.
*Because* in Session 22 live research found that a platform on the build slate had been **discontinued three months earlier**; without the pass, a tutorial would have shipped for a product that no longer existed. And in Session 15 the "validated" reference page named a retired model and omitted two capabilities that had become core — within weeks of being written. Deferring a page does not help; the facts move regardless. The research pass is not quality polish on a known-good plan. It is what establishes whether the plan is valid at all.

**G17 — Do not fabricate content when a source is unavailable. Stop and report the blocker.**
*Because* in Session 22 an agent handed an unresolvable file path correctly recognised that the only way to produce the requested files was to author them from its own knowledge — and stopped, ran the recon it could complete, and reported cleanly. Fabricated content presented as sourced transcription is the worst available outcome on a site whose entire value proposition is accuracy. The constraint held under pressure rather than degrading into helpfulness. Hold it.

**G18 — An observation made from a different environment than the one that owns the repository can be locally correct and globally wrong. Establish your position before you report a state finding.**
Check where you are standing — `git config --show-origin --get core.autocrlf`, `uname -a` — and prefer a differential test against a known-good control file over trusting a single absolute result.
*Because* twice in one session an agent inspecting this repository through a Linux mount reported problems that do not exist on the owner's Windows machine. First: `core.autocrlf` reads as unset from the mount but is `true` on Windows — set in the **system** config shipped by the Git for Windows installer, not in anyone's personal global config, so it applies to every default Windows checkout — and the same commit showed 110 modified files with 23,654 phantom lines from one side and a clean tree from the other. Second: `grep -c $'\r'` behaves correctly under Linux but returns a false positive on every line of a pure-LF file under Git Bash on Windows, which would have condemned 29 correct files. Both readings were accurate where they were taken; neither described the repository. The habit that catches this is cheap: before trusting a tool's absolute output, run it against a control whose answer you already know.

---

## 6. Invariants and non-negotiables

The full text of most of these is in `CLAUDE.md`; this is the summary you should carry in working memory.

- **Middleware lives at `src/proxy.ts`. Never create `middleware.ts`.**
- **Never touch `.env`, `.env.local`, or any secrets file.** (G10)
- **Never add a dependency without flagging it first.** The stack is deliberately constrained — the entire `src/components/ui/` directory is one hand-rolled tooltip. There is no Radix, no shadcn, no Headless UI, no toast library.
- **Never introduce a new colour value without discussing it.** The palette is deliberately small: deep navy/near-black, one warm orange accent, white and muted grey text.
- **Do not route tutorials through the database.** They are static TypeScript. (4.3)
- **Never hardcode a platform count.** Read it from the database.
- **Moderation action-route policy, applied to every new action endpoint:** rate and vote routes must filter target lookups to `APPROVED` and return a generic 404 that does not distinguish "not found" from "not approved" — engagement signals must not accumulate on unapproved content, and the indistinguishable 404 prevents information disclosure. **Report routes deliberately do not filter**, because a report on pending content is a valid moderation signal.
- **Default moderation status is `PENDING`,** set by the schema. Submission routes rely on that default and must not set status explicitly. Public list endpoints filter to `APPROVED`.
- **No AI moderation.** Humans only. If automated flagging is ever added, it may flag for human review — never auto-publish, never auto-remove.
- **Never publish an exclusion or a platform criticism as a judgement.** State observable, date-stamped, primary-source-linked facts. `privacyLevel` is a factual signal, not a brand — `LOW` is informative, not disapproval, and must not be inflated to be polite. The full editorial standard is in `CLAUDE.md`.
- **Don't over-engineer.** The bar for added complexity is: does this pay for itself within six months.
- **Prefer incremental over aggressive refactors.** Small verifiable changes committed often.
- **Read before proposing changes** — both what you are editing and what consumes it. Re-read rather than relying on memory of an earlier read.
- **Flag contradictions rather than silently picking a side.** If this file, `CLAUDE.md`, the code, or a request disagree with each other, trust the code and say so.
- **Never create a file in this repository with a PowerShell `>` redirect.** It writes UTF-16 LE, which Next.js, git and most tooling read as binary or garbage. It has silently broken two files here: `.env.local`, which cost most of a session to diagnose because it presented as two unrelated bugs (gate G10), and `docs/archive/IMPLEMENTATION_TASKS.md`, which sat unreadable in the repository until 2026-09-07. Use `Set-Content -Encoding utf8`, or write the file from an editor.
- **Push freely, merge deliberately.** Pushing a branch is backup. Merging to main is the live gate and the only consequential action.

---

## 7. How work actually gets done here

There is one person. He is both the developer and the sole operator, and his review capacity — not model capability, not compute — is the binding constraint on everything. Every process rule below exists to protect it.

**The loop:**

1. **Plan in conversation.** Decisions, architecture, pushback and prompt-drafting happen in discussion with an assistant, not at the keyboard. The owner explicitly values *pushback before execution over efficiency*: if a plan is flawed, say so and wait rather than silently executing it.
2. **Recon read-only, first, always.** Before any edit: read the target files and their consumers, state what you found, and only then propose. This has repeatedly overturned the premise of a task — the tutorial architecture reversal, a "bug" that didn't exist, a config "fix" whose premise was inverted. Recon that changes the plan is the system working.
3. **Implement on a branch.** One branch per unit of work. `feature/`, `fix/`, `chore/`, `docs/` or `tutorials/` prefix. Commit after every meaningful change with a specific message.
4. **Gate locally:** `npm run typecheck` then `npm run build`. Both must pass. Tutorial-page changes also run `npm run audit:tutorials` (structural checks tsc cannot make — see `CLAUDE.md` ## Tutorials).
5. **Open a pull request and stop.** `gh pr create --fill`. (G13)
6. **The owner reviews the Vercel preview by hand.** This is the real quality gate, not the automated one. (G11) He reviews screenshots and clicks through the affected flows, including signed-out.
7. **On his approval, squash-merge:** `gh pr merge <n> --squash --delete-branch=false`. Branches are retired deliberately in later sweeps, not at merge time.
8. **Verify the deployment against the Vercel API** before claiming anything is live. (G7) The executing agent owns this step, not the human.
9. **Write a handoff** capturing state, decisions, what was deliberately *not* done, and carry-forward items. This is why 15 sessions of context survive at all.

**Who verifies what:** automated gates verify that it compiles. The owner verifies that it works. Nothing else does. An agent must never claim a visual, browser or manual check it did not and could not perform — anything requiring one goes on an explicit "requires owner verification" list.

**On content work specifically:** the research pass and the review sitting are per-page and do not compress. Batching speeds only the middle step — mechanical transcription from a locked brief into TypeScript. The proven method is that all editorial judgement is resolved *upstream*, in a rigid brief where every field is final content with sources and a research date attached, so the building step decides nothing. When a brief is ambiguous, the correct behaviour is to stop, not to improvise. (G17)

---

## 8. Current state

Verified on the owner's machine on **2026-09-07**.

### Repository

Work happens on `main`. Before anything else, establish where you are and whether you are current: `git log --oneline -1`, `git status`, `git fetch origin --prune`, and confirm `main` matches `origin/main`.

Do not trust a commit sha written in any document in this repository, including this one. They are snapshots taken on a particular day and they rot. The same applies to any sentence describing sync status, branch position, or what is "behind" or "current" — re-run the git commands rather than believing the prose, because those claims rot exactly as fast as shas do. The repository is the only authority on its own state.

Roughly thirty local branches exist. Most are merged feature branches awaiting a hygiene sweep, including `tutorials/session-22-batch`, whose commits are patch-equivalent to a squash already on `main`. Per gate G6, `git branch --merged` gives false negatives on squash-merges here — verify with `git cherry` against the merge base before deleting anything, and use `git branch -D` only after independent confirmation. Six `backup/*` refs are deliberate safety nets; leave them alone.

### Line endings

The repository stores LF. `.gitattributes` declares `* text=auto eol=lf`, so every checkout — Windows, Linux, CI, container — gets LF. Line endings are a property of this repository, not of whoever's machine is looking at it.

That was not always true, and the failure mode is worth recognising. Before 2026-09-07 there was no `.gitattributes`, so behaviour depended entirely on each contributor's local `core.autocrlf`. On a Windows machine with `core.autocrlf=true` — which is the **system-level default shipped by the Git for Windows installer**, at `C:/Program Files/Git/etc/gitconfig`, not something anyone opted into — git normalised transparently and `git status` was clean. On a Linux checkout of the same commit — a container, a CI runner, WSL, or an agent working through a mounted volume — git compared raw bytes and reported 110 files modified with 23,654 insertions and 23,654 deletions and zero content change. Same repository, same commit, two completely different pictures, and the one you saw depended on where you were standing. The mechanism is visible in this repository's own history: the 26 files added by the handoff commit were authored as LF and committed as LF, and the very next checkout wrote all 26 back to disk as CRLF.

If you ever see a large diff that `git diff --ignore-cr-at-eol --stat` reports as empty, that is what you are looking at. It is not a change. Committing it would bury real changes in noise. `.gitattributes` is what prevents it — do not remove it.

Binary files are exempt and must stay that way. `text=auto` means *detect*, so git's own binary detection already spares them, and `.gitattributes` additionally declares `*.xlsx`, `*.ico` and `docs/archive/IMPLEMENTATION_TASKS.md` as `binary` so the exemption survives anyone later simplifying the first line. That last one is a `.md` file that is **UTF-16 LE with a BOM** — the same encoding fault as the `.env.local` incident behind G10 — so it reads as binary to git. Note that `.svg` is text and is correctly not listed.

Every file written to this repository uses LF.

Do not verify that with `grep -c $'\r' <file>`. Under Git Bash on Windows that command reports a false positive on every line of a pure-LF file; it works correctly under Linux, which is exactly the kind of environment-dependent result that produced the confusion this section documents. Use `tr -dc '\r' < <file> | wc -c` (expect `0`), or `file(1)`, or simply rely on `.gitattributes` to normalise at commit time.

The working tree carries no untracked items beyond the handoff documents themselves. `.claude/`, which holds local editor settings, is invisible here only because of a **machine-local** rule: git falls back to `~/.config/git/ignore` when `core.excludesFile` is unset, and on the owner's machine that file contains the single pattern `**/.claude/settings.local.json`. That rule is not in this repository. On a fresh checkout elsewhere — a container, a CI runner, another contributor — `.claude/settings.local.json` will show up as untracked. Note also that `.claude/` itself is not ignored; it disappears from `git status` only because that one file is currently its only member.

### What is shipped and live

- 170-platform catalog (operator-confirmed; not verifiable from this repository — the database is not here and `data/ai_platforms_enhanced_metadata.xlsx` is import history, not a current export) across a 20-category taxonomy, with a Discover page whose filters are a compact native-`<select>` bar with removable pills and a reactive count.
- Platform detail pages with Overview, Tutorials, Prompts and Discussions tabs.
- **183 tutorial pages** (as of 2026-10-20), static TypeScript in `src/data/tutorials/`, across three archetypes, each at `/platform/{slug}/guide`, indexed from `/tutorials`.
- A four-question matching quiz with a public results page for signed-out users. Hand-set default picks lead, a goal-to-category guard filters the rest, and tools above the chosen level sit under "Above your selected level". *(Corrected in place 2026-11-12; see 4.35.) Twelve results show first, with "Show more matches" for the rest. *(Added 2026-12-24; see 4.45.)*
- Workflows, favourites, a For You page, account and pricing pages.
- Authentication via Clerk (development instance), payments plumbing via raw Stripe, both fully wired.
- A moderation pipeline: submissions default to `PENDING`, an email fires with HMAC-signed magic links, the link renders a confirmation page, and a button POST commits the decision. Replays are idempotent.
- Sentry error monitoring, Vercel Analytics and Speed Insights, Google Search Console.

### What is verified

Production was confirmed live against `7615a1f3` on 2026-07-27 — deployment `READY`, `aliasError: null`, apex and www bound. Everything above was verified by hand on a Vercel preview before its merge. **Nothing has been verified since 2026-07-27.** Given six weeks of drift in the AI platform market, assume tutorial content facts have decayed.

### What is owed

1. **A catalog liveness audit.** The highest-priority open item. Nothing detects whether a catalogued platform still exists; one confirmed-dead entry has already been found by accident.
2. **The maintenance cadence layer.** Specified in the batch playbook and gated on "20+ deep pages exist." There are 183. Overdue.
3. **The Jasper deduplication run.** Script merged and reviewed; only the operator run is owed. (G2)
4. **Clerk development→production migration.** A pre-paywall prerequisite. The DNS and OAuth reconfiguration has sharp edges; recon it before touching it.
5. **Two dated re-check triggers that have now passed** without anyone checking: a promotional API rate that expired 2026-08-31 and is stated explicitly on a live page, and a branding change on another platform expected within roughly two months of late July.
6. **A `CLAUDE.md` Tier 3 lean-down** — convert duplicated strategy prose into pointers. Gates nothing.
7. **Branch hygiene.** Roughly 30 local branches, including six deliberate `backup/*` safety refs (leave those alone) and many merged feature branches. (G6)
8. **Stripe webhook product-scoping.** The production Stripe account will serve both LaunchpadHQ and a second product. `src/app/api/stripe/webhook/route.ts` was written when one account meant one product, and will receive the other product's events once the account is shared. Confirm the handler filters by product or price ID before acting, and returns cleanly on events it doesn't own. Cheap to design for now; expensive to retrofit once real money is moving. **Not yet investigated.**
9. **Switch `DATABASE_URL` to `sslmode=verify-full`** in local `.env`, then Vercel Preview, then Production — operator step; verify a database-backed page loads at each stage. See the SSL entry under Known and accepted defects.

### Known and accepted defects

- **Sora 2 is live in the catalog and is a discontinued product**, with an incorrect `costTier`. Known since 2026-07-27, unfixed. (4.21)
- **Overview-card metadata across the catalog is stale** in a way tutorial pages deliberately are not — it contains volatile version numbers that rot. A separate workstream, never started.
- **`/pricing` prerendering can exhaust Neon connection permits at build time.** One local build failed this way; a clean retry passed. Vercel prerenders identically, so production deploys can fail intermittently on a database limit unrelated to the code being shipped, and it worsens as page count grows.
- **Two tutorial pages carry a prompt-string gap** — the heading promises starter prompts but only one of four cards on each carries an actual prompt. Merged deliberately as a polish item.
- **A double-submit race in the moderation route.** Two POSTs between read and write could both pass the pending gate. Harmless at single-moderator scale; documented rather than fixed.
- **Quiz keyword buckets contain substring false-positives** with no word-boundary check — a finance keyword fires inside "first", a healthcare keyword inside "keystroke". Diagnosed, scoped (the fix is category-aware matching, since the four verticals map 1:1 to category slugs), never implemented.
- **`LoggedOutLanding` in `src/app/(app)/for-you/page.tsx` is dead code** — middleware auth-gates that route, so the signed-out branch is unreachable.
- **No admin moderation UI.** Status is flipped by hand in Prisma Studio.
- **No rate limiting** on any submission or vote endpoint.
- **15 pre-existing npm vulnerabilities** in the `xlsx` dependency, long acknowledged.
- **`tracesSampleRate` is 1 (100%)** in all three Sentry configs. Intentional at zero traffic; should drop to ~0.1 before public launch.
- **`changelogUrl` is set on many tutorial pages but never rendered.** This is deliberate — it feeds the future maintenance detection layer. **Do not "clean it up."**

---

## 9. Where everything lives

### Repository map

```
START-HERE.md              ← this file
CLAUDE.md                  ← the standing engineering briefing (authoritative on conventions)
AGENTS.md                  ← one rule: this is Next.js 16, read its docs before writing framework code
README.md                  ← stock create-next-app boilerplate; carries no project information
.gitattributes             ← `* text=auto eol=lf`, plus explicit binary exemptions (§ 8)
package.json               ← scripts: dev, build, start, lint, typecheck, audit:tutorials, db:*
next.config.ts             ← Sentry wrapper + category redirects (many-to-one only)
prisma.config.ts
eslint.config.mjs, postcss.config.mjs, tsconfig.json
sentry.server.config.ts, sentry.edge.config.ts
data/                      ← ai_platforms_enhanced_metadata.xlsx (original import source)
docs/
  archive/                 ← 4 pre-Clerk/Stripe planning docs. Do NOT follow their instructions.
  history/                 ← 24 archived Claude-project documents (see its README.md)
  session-4-manual-test.md ← the only manual test checklist in the repo
prisma/
  schema.prisma            ← canonical data model
  migrations/              ← 4 migrations
public/
scripts/                   ← operator-run scripts. Next.js never imports this directory.
src/
```

### Source map

| Path | What lives there |
|---|---|
| `src/proxy.ts` | **Middleware.** Clerk auth gating, plus the one-to-many category redirects that cannot live in `next.config.ts`. |
| `src/app/(app)/` | The authenticated app surface: `discover`, `platform/[slug]` (+ `prompts`, `discussions`), `workflows`, `quiz`, `for-you`, `account`, `pricing`, `onboarding`, `tutorials`. |
| `src/app/(app)/tutorials/page.tsx` | The public tutorial index: every guide, grouped by its platform's category. Each tutorial renders at `src/app/(app)/platform/[slug]/guide/page.tsx`; `?tab=tutorials` 308s there. |
| `src/app/(app)/quiz/results/` | The **public** quiz results page for signed-out users. Inside the `(app)` group since #169 (the URL is unchanged). Historically where bugs hide, because it is the anonymous path. |
| `src/app/api/` | Route handlers: platforms, categories, search, recommendations, user/quiz, prompts (rate/report), discussions (replies/vote/report), moderation, and the three Stripe routes. |
| `src/components/tutorials/platform-tutorials.tsx` | **The shared tutorial renderer.** One change here benefits every tutorial page — which is the only justification for touching it. Per-page visual divergence is the trap. |
| `src/components/platforms/`, `prompts/`, `discussions/`, `workflows/`, `layout/`, `ui/` | Feature-grouped components. `ui/` contains exactly one hand-rolled tooltip. |
| `src/data/tutorials/types.ts` | **The compile-time contract for all tutorial content.** Author new pages straight against it. |
| `src/data/tutorials/index.ts` | The registry. Adding a page is **two manual steps**: create the file *and* add its import plus `[x.platformSlug]: x` here. |
| `src/data/tutorials/*-getting-started.ts` | 183 tutorial pages (2026-10-20). Canonical references: `chatgpt` (prompts), `midjourney` (prompts/image), `zapier` (recipes), `ollama` (pick-and-setup, the only one with a setup section). |
| `src/data/workflows/`, `src/data/research/` | Static workflow definitions and one research document. |
| `src/lib/` | `platforms.ts` (counts), `discover-filters.ts` (the Discover URL contract and its enum whitelists — the security-relevant one), `recommendations-core.ts` (quiz scoring), `quiz-map.ts`, `auth-db.ts` (Clerk↔Prisma bridge), `stripe.ts`, `email.ts`, `moderation-token.ts` (HMAC), `labels.ts`, `platform-slugs.ts`. |
| `scripts/restructure-categories-2026-05.ts` | Contains `FINAL_CATEGORIES`, **the authoritative category name↔slug map.** Pull category slugs from here, never from memory. |
| `scripts/dedupe-jasper-platforms.ts` | See **G2** before you so much as open it. |

### External systems

| System | What is in it | Who can reach it |
|---|---|---|
| **GitHub** — `stevensonzj-ai/launchpad-hq` | Source, pull requests, ~30 branches. The `gh` CLI is installed and authenticated on the owner's machine. | Owner |
| **Vercel** — project `launchpad-hq` | Hosting, production and preview deployments, **all runtime environment variables**, Analytics, Speed Insights. Auto-deploys on merge to `main` and on every PR branch. | Owner |
| **Neon** — Postgres | **The production database.** Branch `dev-local` (`ep-hidden-truth-aj8wfxc2`) for local work; production on `ep-odd-mud-ajdk8f99`. The Neon SQL Editor is the de facto admin tool. Roles span branches (G4). | Owner |
| **Clerk** | Authentication. **Development instance only** — no production instance exists. Verification is 6-digit in-page codes, not magic links; a fix in the quiz flow depends on that, so if it ever changes to magic links, that flow breaks. | Owner |
| **Stripe** | Payments. Test mode. No production account yet — it requires the LLC and business bank account first. | Owner |
| **Cloudflare** | DNS for `launchpadhq.io`. Vercel A/CNAME, Google MX and SPF and DKIM, Resend `send.` MX and DKIM, DMARC. | Owner |
| **Resend** | Transactional email. Root domain verified. Send-only API key. | Owner |
| **Sentry** — org `launchpad-hq`, project `javascript-nextjs` | Error monitoring and tracing. DSN hardcoded (correctly). | Owner |
| **Google Workspace** | `zach@launchpadhq.io`. Owned by a dedicated Google account, not the personal one, for reasons documented in the Session 9 archive. | Owner |
| **Google Search Console** | Domain property, Cloudflare-DNS verified. **Shows zero query data and will continue to** until pages index. `SITE_IS_PUBLIC` in `src/lib/site.ts` is now `true` (4.25), so data can start to accrue — expect weeks to months before it is meaningful. | Owner |
| **IndexNow** (Bing, Yandex, Seznam, Naver, …) | Free public ping, no account or credentials. Key `dfc92150…` lives in `src/lib/indexnow.ts` and in the static key file `public/dfc92150f97e7a592dd3592b61d09450.txt` (content is exactly the key; a unit test keeps them equal). The proxy matcher skips `*.txt`, so Clerk never touches the file, and the sitemap does not list it. `scripts/indexnow-submit.ts` reads the live sitemap, diffs against a state file outside the repo (default `/workspace/launchpad-indexnow/state.json`; pass `--state` on Windows) and POSTs new/changed URLs. Dry run by default. On the box: `cd <box checkout> && npx tsx scripts/indexnow-submit.ts --submit` (changed URLs) or `--all --submit` (everything). | Owner |
| **Claude project "LaunchPad HQ"** | Where all 24 archived documents came from. **You cannot see it.** It may still be receiving updates that never reach this repository. | Owner |

### What is explicitly NOT in this repository

- **Every credential.** (§ 4b)
- **Vercel environment variable values.** The names are documented in § 4b; the values exist only in Vercel and on the owner's machine.
- **Any database content.** ~170 platform rows (operator-confirmed; not verifiable from here), 20 categories, users, prompts, discussions — none of it is in git. `data/ai_platforms_enhanced_metadata.xlsx` is the original import source, not a current export. `scripts/export-platforms.ts` exists if you need a snapshot, and running it is an operator step.
- **DNS configuration.** Cloudflare only.
- **Any test suite, CI test job, or coverage report.** None exist.
- **Deployment configuration beyond `next.config.ts`.** Build settings, environment scoping and domain bindings live in Vercel.
- **The excluded-platforms holding document.** Deliberately unpublished pending legal review; it lives in the Claude project.
- **Design assets, brand files, or a design system document.** The design system exists only as conventions described in `CLAUDE.md` and as the code itself.

---

## 10. The business picture

Everything here is drawn from the archived documents. Where they establish nothing, the gap is marked rather than filled.

### Model

- **Price: $9/month**, deliberately set below the $10 threshold at which users start scrutinising a subscription. Positioning is "subscribe and forget."
- **Free trial:** one week, no credit card. *(Note: this shape came from the abandoned Clerk Billing plan — see 4.1. Whether raw Stripe is configured the same way is unverified. `TODO(Zach)`: confirm the trial mechanics that actually exist in the Stripe configuration.)*
- **Gating philosophy, locked:** gate interaction, personalization and depth — **never** the catalog's existence or browsability. A full-site gate was explicitly considered and rejected because it would destroy the organic search funnel, present maximum friction to the lowest-confidence users, and delete top-of-funnel rather than convert it.
- **Three access levels:** read freely with no account (catalog, filters, quiz, platform pages, **all tutorials** — see 4.27) → free account to contribute (save results, favourite, post) → paid (the For You news feed, favourites-driven personalization).
- **The monetization-ready bar** — the definition of "ready to charge," and all three must be true: the For You **news feed** works; tutorials have a real first batch live; personalization is solid. Two of the three now arguably hold. **The news feed is the entire retention mechanism** — it is the only feature giving anyone a reason to return next week, and it has zero work done.
- **Launch prerequisites, in dependency order:** the **LLC has been applied for and is pending as of 2026-09-06** (Texas, ~$300); from here the chain is EIN → business bank account → production Stripe account → Clerk production migration → run the Jasper dedup → ~~flip `SITE_IS_PUBLIC` to `true`~~ (already `true` as of 2026-10-20 — 4.25) → enforce the paywall. Almost all coding work sits *off* this critical path. **The production Stripe account will be shared with a second product, Camerata** — see the webhook product-scoping item in § 8.

### Market and competition

- **Target user:** an AI-curious beginner, probably not technical, possibly paying for one AI tool already, price-sensitive, who wants help deciding what else is worth their time and money.
- **Named competitors** (monitored via a planned monthly manual scan): Futurepedia, There's An AI For That, Toolify, AlternativeTo, Future Tools, Coda One.
- **The stated differentiator:** curation and editorial reasoning. There are 15,000+ AI tools listed across the aggregators; being a "real platform" is not enough to be included here.
- **The named strategic risk:** Google's March 2026 core update made scaled content abuse — many thin, templated pages — a top enforcement target, and a flag hits the *whole domain* including catalog rankings already earned. Every rule in the tutorial specification exists to make each page defensibly substantive. This is why `SITE_IS_PUBLIC` stays `false` (noindex + robots disallow) while the catalog fills in, and why page production is deliberately staged rather than dumped.

### What is unknown

- `TODO(Zach)`: **Traffic and audience.** Analytics have run since June 2026, but no archived document records actual numbers beyond a single early data point. Unknown: current monthly visitors, top entry pages, sources.
- `TODO(Zach)`: **Demand evidence.** No search demand data exists yet; `SITE_IS_PUBLIC` is now `true`, so it can begin to accrue. Page-production ordering has been driven by editorial judgement alone.
- `TODO(Zach)`: **Willingness to pay.** No pricing validation, no user interviews, no waitlist, no signal that anyone will pay $9/month. The price was reasoned to, not tested.
- `TODO(Zach)`: **User count.** Clerk holds it; no document records it.
- `TODO(Zach)`: **Cost to run.** Every service is on a free tier except Google Workspace (~$8.40/month) and the domain. Total monthly cost is not written down anywhere.
- `TODO(Zach)`: **Competitive position.** Competitors are named but never analysed — no feature comparison, no assessment of their traffic, monetization or vulnerability.
- `TODO(Zach)`: **What success looks like.** Explicitly a hobby project not depended on for income, with no revenue target, no user target, and no stated point at which it would be judged a failure or wound down.
- `TODO(Zach)`: **Legal.** A small-business attorney review is planned for the excluded-platforms page and single-member LLC treatment. Not done.

> [!IMPORTANT]
> **Terms of service and privacy policy — no document in the archive mentions either existing.**
> This site takes accounts, payments and user-generated content. Verify whether both exist before
> public launch. This is a launch-path item, not archival trivia.

---

## 11. Future ideas, rejections, and standing debt

### Backlog, with rough cost

| Item | Rough cost | Note |
|---|---|---|
| Catalog liveness audit | 1 session + operator DB step | The top priority. Also needs a decision: remove dead platforms, or mark them discontinued? The latter is better content but needs a schema field and a render treatment, making it a feature rather than a data fix. |
| Maintenance cadence layer | 1–2 sessions | Weekly cron detects staleness → a re-research pass produces a review brief → the owner adjudicates. Overdue. **Its make-or-break property is trust:** a brief that cries wolf or misses real changes collapses the system. |
| Next tutorial batch (10–15 pages) | 1 research session + 1 build + 1 review sitting | Deferred candidates already identified. Should follow the liveness audit, not precede it. |
| Admin moderation queue | 1 session | Replaces flipping status by hand in Prisma Studio. |
| Full onboarding flow | 1–2 sessions | Currently a placeholder page. |
| For You news feed | Its own design session, then a build | The retention keystone. Gates the paywall. **Full automation is off the table as a brand requirement** — unsupervised AI publishing AI-platform news will hallucinate updates and prices, poisoning the credibility the catalog earns. AI gathers and drafts; a human reviews and publishes. |
| Rate limiting on submissions | Small | Lands before contribution is actively marketed. |
| Platform comparison tool | Unscoped | Named as a paid feature; may not exist at all. |
| Subscription tracker with cost alerts | Unscoped | Same. |
| Excluded Platforms page | Blocked | Needs a 200–300 word legal boilerplate, ideally attorney-reviewed, before anything is published. |
| Glossary | Small, form undecided | Static page vs. content collection vs. table. Only bites once pages carry un-glossed long-tail terms. |
| Weekly digest email | Unscoped | Paid feature. |

### Explicitly rejected — do not resurrect without new evidence

- **A browser extension overlaying tutorials onto vendor sites.** Cut. Browser security prevents the iframe approach, and an extension is a separate product with its own maintenance burden.
- **An API sandbox ("try it here").** Cut from v1. Attractive, but creates real operational exposure — abuse, runaway API costs, moderation liability, provider schema changes — that directly contradicts the low-cost, hands-off operating principle. Revisit only if traffic ever justifies it.
- **A multi-agent "AI Ops" system** with scheduled research, content, quality, data and moderation agents behind an admin dashboard. Cut as over-engineered, and as resting on a misunderstanding of what agent parallelism actually provides.
- **RSS scraping with AI summarization.** Cut — that is a second product, not a feature of this one.
- **Mobile apps.** Responsive web is sufficient.
- **A full-site paywall.** Rejected on funnel grounds. (§ 10)
- **AI auto-moderation.** Right architecture, wrong time — build it when manual review becomes a chore, using real submission data to design against. If built: aggressive auto-approve, conservative auto-reject, escalate the middle, keep an audit log, and place it *in front of* the existing email flow rather than replacing it.
- **A hand-rolled popover primitive** for the Discover filters. Rejected; Radix is the sanctioned upgrade if native controls ever prove insufficient. (4.9)
- **Enriching platform descriptions to improve quiz matching.** Rejected — it worsens over-matching and amounts to keyword stuffing. Structured metadata scales; free-text substring matching degrades as buckets grow.

### Standing technical debt

- **No test suite.**
- **Legacy `Prompt.author` column** coexisting with the `user` relation; needs a backfill then a drop migration.
- **`LoggedOutLanding`** dead code.
- **Quiz keyword substring false-positives** with no word-boundary check.
- **Dormant Prisma `Tutorial` and `UserProgress` models.** Documented dead scaffolding. Leave them; removal is its own destructive-migration task and is not worth bundling into anything.
- **`react-query` is installed** — decide whether to adopt it consistently or remove it.
- **Unbounded `favoriteIds` queries** and a hardcoded `take: 200` on Discover.
- **Cross-tab favourites desync.**
- **Misplaced Sentry build options** in `next.config.ts` — `automaticVercelMonitors` and `treeshake` are nested under a `webpack:` key where they are silently ignored. No runtime impact.
- **`sslmode=require` in `DATABASE_URL` should be `verify-full`.** On `pg` 8 the two behave identically — `require` is currently an alias for full certificate and hostname verification — so changing it today is a functional no-op. On `pg` 9 (and `pg-connection-string` 3) `require` reverts to libpq semantics: encryption with **no certificate or hostname verification**, which is a man-in-the-middle exposure on the production database connection. The change is silent: no error, no test failure, and the deprecation warning *stops firing*, because the behaviour finally matches the name it was warning about. **Fix this before the next `pg` major bump, not during it.** Operator step — `DATABASE_URL` lives in `.env` and in Vercel; see gates G9 and G10. Neon recommends `verify-full` for production. The warning currently fires roughly 40 times a day in production, which is just serverless cold starts re-parsing the connection string, not a symptom.
- **Build time trend.** Roughly 50–70 seconds historically, ~146 seconds on the last large batch deploy. Logged as a baseline, not chased. If it climbs toward a timeout, that trend started here.
- **Two string styles across the tutorial files** — earlier files use double-quoted strings with escapes, later ones use template literals. The template-literal style is better (apostrophes and quotes transcribe with zero escaping) and should be the convention. Do not introduce a third.

---

## 12. If you are an autonomous agent

The owner's stated intent is **eventual full autonomy, reached by starting small and working up.** That is the right instinct, and this section is how to get there without a catastrophe on the way. What follows is a ladder, not a permission slip. **You are currently on Level 1.** Do not self-promote.

### Level 1 — where you are now

**You may:** read anything except secrets files; run `git status`, `git log`, `git diff`, `git branch`; create branches; write and edit code and documentation on a branch; run `npm run typecheck`, `npm run build`, `npm run lint`, `npm run dev`; run read-only recon; open a pull request; write handoffs. **Those npm commands require dependencies installed, and a fresh clone has none.** `npm install` is an operator step — ask rather than assuming the commands will run.

**You may not:** merge to `main`; push to `main`; run any database command, migration, seed or data script; read, write or print any `.env*` file or anything under `.clerk/`; add a dependency without explicit approval; run `git clean -f`, `git push --force`, or any history rewrite; execute `scripts/dedupe-jasper-platforms.ts` under any circumstances; change environment variables anywhere; publish content.

**Before your first write, always:** run `git status` and record a clean baseline. **Create the branch before writing any file.** If git or the shell is unavailable, **do not** write files as a fallback — writing without a branch contaminates whatever is checked out, which in this repository is currently an already-merged branch. This exact failure has happened here before.

### Stop and ask — no exceptions

- Anything touching the database: schema, migration, seed, data script, or a query that writes.
- Anything touching authentication, payments, or money.
- Anything touching secrets or environment variables.
- Merging to `main`, or any action that would deploy to production.
- Adding a dependency, or introducing a new colour value.
- Publishing user-facing content, or any change to what the site asserts as fact.
- A change that would cross the boundary of the task you were given — for example, a bug fix that turns out to require touching the auth flow.
- Any request that contradicts this file, `CLAUDE.md`, or the code. Name the contradiction; do not pick a side silently.
- Anything you were told to do that you can see is wrong. The owner has said explicitly and repeatedly that he would rather re-plan than unwind a commit.
- Discovering that a document you were relying on is false. Add it to § 4 rather than working around it.

### Never do these alone, at any level

1. **Never run the Jasper deduplication script.** (G2)
2. **Never execute a migration or data script against any database.** Write it; the operator runs it, Neon branch first. (G3)
3. **Never touch `.env`, `.env.local`, or any secrets file.** (G10)
4. **Never `git clean -f`.** (G5)
5. **Never force-push or rewrite history** without a backup ref, and never `--force` where `--force-with-lease` will do.
6. **Never publish content you have not verified against a live primary source that day.** (G16)
7. **Never fabricate content to satisfy a request.** Stop and report the blocker — a clean early stop beats a burned session, and fabricated facts are the worst possible outcome on an accuracy-is-the-product site. (G17)
8. **Never claim a visual, browser or manual verification you did not perform.** Put it on a "requires owner verification" list instead.
9. **Never create `middleware.ts`.**
10. **Never destroy or overwrite work you cannot account for.** Preserve, then flag.

### Working rules that make autonomy safe here

- **Recon before action, always.** State what you found before writing code. Recon has overturned the premise of a task more than once in this project — that is the process working, not a delay.
- **One branch per unit of work, committed as you go.** This is what makes an interrupted session safe: finished work is on disk, only the in-progress piece is incomplete, and it is isolated.
- **"Blocked" is a valid success state.** A task that is honestly documented as blocked, with the reason and the unblock steps, is a *complete* outcome. Never grind against an unsatisfiable goal — that is how an agent starts eroding real work to make a checker pass.
- **Circuit-break.** The same operation failing three times means stop and mark it blocked. Systemic failures across multiple tasks mean stop the whole session, write the handoff, and end.
- **Reconcile against the goal after each task.** Confirm branches and commits actually match what you believe you did. Correct drift before carrying it forward.
- **Self-correct with disclosure, never silently.** Investigate read-only, document the finding, correct only if non-destructive and clearly safe, flag anything uncertain.
- **Write the handoff.** State what you completed, what is blocked and how to unblock it, backup refs created, environment variables needed (names and generation commands — **never values**), suggested merge order, what requires owner verification, and an honest self-assessment including what this document got wrong. Fifteen sessions of context survive only because someone wrote them down each time.

### The ladder to full autonomy

Each level is earned by evidence, not elapsed time. The gate for each is stated so it can actually be checked.

**Level 2 — merge documentation-only changes.** *Gate:* ten or more pull requests reviewed and merged by the owner with no correction required, and a demonstrated instance of correctly stopping to ask rather than proceeding.

**Level 3 — merge code changes to `main` and verify the deployment.** *Gate:* Level 2, plus **a real test suite covering at least the quiz scoring, the Discover filter URL contract with its enum whitelists, and the moderation token and route policy.** Human preview review is currently the only thing catching bugs that typecheck and build both pass (G11). Removing the human without replacing that gate leaves nothing. **A test suite is the hard prerequisite for this level and it does not exist.**

**Level 4 — operate against the database.** *Gate:* Level 3, plus a documented and enforced Neon-branch-first workflow, plus a verified rollback path (the `.gitattributes` requirement — so a destructive change is never buried in 23,000 lines of line-ending noise — is now satisfied). Even then: production writes stay operator-gated. The failure history in § 5 is disproportionately database incidents.

**Level 5 — full autonomy including releases.** *Gate:* everything above, running clean for a sustained period, plus monitoring that would actually catch a bad release — which today means Sentry alerting, since there is no synthetic checking and no uptime monitor.

**The honest assessment:** this repository is not currently safe for autonomous operation above Level 1, and the reason is not the agent — it is that the human review step is the *only* correctness gate that exists. Build the tests and fix the Jasper script's default before raising the ceiling. Those two changes are worth more toward autonomy than any amount of agent capability.

---

*Written 2026-09-07 from the repository as it stood on that date and from 24 documents exported out of the Claude project the same day. Where this file disagrees with the code, the code wins — and this file should be corrected.*
