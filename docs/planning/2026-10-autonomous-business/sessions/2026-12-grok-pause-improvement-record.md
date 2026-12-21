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

## Batch 20: meetings and notes guides (committed 2026-12-21, PR to follow)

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
