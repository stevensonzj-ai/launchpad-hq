# Record of improvements made while the Grok bot is paused

Started 2026-12-21. Zach paused the Grok bot (weekly usage used up) and asked
for a running record of every improvement made meanwhile, so the CTO bot can
double-check the work when Grok is back. Kept by Claude; one section per pull
request, newest last. Nothing listed here has had a second reader yet unless
the section says so.

How to check an entry: each section names the session note that lists every
changed line with the vendor page it was read from and the date it was read.
All vendor pages were read live in a browser on the date shown, not from
stored copies.

## PR 249: Overview rollout batch 19 (opened 2026-12-21)

Guides: alphasense, elicit, gemini-notebook, research-rabbit, scispace, scite,
semantic-scholar, canopy-tax. Each gained `firstSteps`, `privacySummary` and
`planAdvice`. Detail: `2026-12-21-claude-overview-batch-19.md`.

Facts worth a second look:
- SciSpace: the pricing page no longer shows a free card, and the privacy
  policy dated Nov 23, 2026 lists data brokers among recipients.
- Canopy: Coworker is included in every plan, Premium is live, the legal pages
  are all dated Dec 7, 2026, and the pricing page was served as an A/B variant.
- Scite: coverage figures and publisher count changed.
- ResearchRabbit: two-way Zotero sync is part of RR+.

Left for Zach (not changed): catalog privacy level for SciSpace; catalog text
for SciSpace, Canopy, Scite and ResearchRabbit.

## PR 250: Overview rollout batch 20, meetings and notes guides (merged 2026-12-21)

Guides: fathom, fireflies-ai, gong, otter, read-ai, tactiq, tldv,
zoom-ai-companion. Each gained `firstSteps`, `privacySummary` and `planAdvice`.
Detail: `2026-12-21-claude-overview-batch-20.md`.

Facts worth a second look:
- Otter: the privacy policy dated June 16, 2026 says Otter trains its own AI on
  de-identified audio and transcripts.
- Fireflies: free unlimited transcription needs auto-join for all meetings and
  recaps sent to everyone. The privacy policy is dated Sept 28, 2026.
- Gong: the trust page says customer data is never used to train generative
  models, while the terms (June 2026) are silent. The guide names both.
- Fathom: consent email rules come from a help page dated Dec 14, 2026.
- Tactiq: there is now a desktop app for Mac and Windows.
- tl;dv: internal-only auto-record is unavailable for public email addresses.
  The sign-up page would not load, so sign-in methods are not stated.
- Zoom: AI is now sold as ZoomMate (free ZoomMate Basic plus a paid licence).
  The data-handling page is dated Dec 17, 2026.
- Read AI: HIPAA support is on Enterprise+ only.

Left for Zach (not changed): Otter's catalog privacy level; catalog text for
Fireflies, Tactiq and Zoom. Lines not re-read are listed in the session note.

## PR 251: Overview rollout batch 21, voice and speech guides (merged 2026-12-24)

Guides: descript, dragon-medical-one, invideo-ai, inworld-ai, murf-ai,
speak-language-ai, speechify, wispr-flow. Each gained `firstSteps`,
`privacySummary` and `planAdvice`. Detail, including lines not re-read:
`2026-12-21-claude-overview-batch-21.md`.

Facts worth a second look:
- invideo: privacy policy effective 19 November 2026, section 3 "Model Training
  and Research". Content may train invideo's models and be shared with outside
  model developers; on by default outside the EEA and UK; off switch in privacy
  settings. This reverses what the guide said. Also: no free plan, weekly
  credits or watermark is described on the pricing page or help centre now.
- Inworld: Zero Data Retention is on Developer, Growth and Enterprise per the
  docs and pricing page (the guide said Enterprise only).
- Speechify: privacy policy updated November 5, 2026 names outside AI providers
  and says none may train on your content; Free now lists voice typing.
- Wispr Flow: Linux and iPad are supported; model improvement is on by default
  on Free and Pro and locked off on Growth and Enterprise; two help pages
  disagree on what Dictation cloud storage does.
- Descript: web editor exists; voice clone needs only the consent statement.
- Dragon Medical One: Mac only through a virtual app or Windows VM; no public
  data-retention page found.
- Speak: account deletion path is in the app (help article of Nov 7, 2025).
- Murf: no corrections, new fields only.

Left for Zach (not changed): invideo's catalog privacy level, free-tier text and
the guide's access tier; catalog text for Inworld, Wispr Flow, Speechify and
Descript.

## Mem retirement (committed 2026-12-21, PR to follow)

Zach chose to retire Mem. Detail: `2026-12-21-claude-mem-retirement.md`.

- New fact file `src/data/facts/mem.ts` marks Mem discontinued, with export
  steps and two alternatives. Its status fact is `unverified`, so the site
  shows no shutdown notice until a second reader verifies it. This is the main
  thing waiting on a checker.
- Guide moved to `src/data/tutorials/retired/`; `/platform/mem/guide` redirects.
- Catalog SQL drafted in `scripts/sql/catalog-mem-shutdown-20261221.sql`, not
  run.

Facts to check, all on https://get.mem.ai/pricing as read on 2026-12-21:
shutdown on January 15, 2027; notes read-only from December 18, 2026; no new
paid subscriptions; all charging paused. Export steps are from
https://help.mem.ai/migration.
