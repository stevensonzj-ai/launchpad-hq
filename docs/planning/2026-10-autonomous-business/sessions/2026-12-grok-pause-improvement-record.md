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

## PR 252: Mem retirement (merged 2026-12-24)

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

## PR 253: Overview rollout batch 22, legal tools plus HubSpot and Slack (merged 2026-12-24)

Guides: casetext-cocounsel, clio-manage, harvey-ai, kira-systems, luminance,
spellbook, hubspot-ai, slack-ai. Each gained `firstSteps`, `privacySummary` and
`planAdvice`. Detail: `2026-12-21-claude-overview-batch-22.md`.

Facts worth a second look:
- CoCounsel Legal: Thomson Reuters now posts prices online with a checkout for
  small firms, lists three plans (not four), and offers a very short free trial
  by form with no card. The guide said no public price and no self-serve route.
  Only four Thomson Reuters pages were read: the site raised a browser
  permission prompt for Zach on every action, so he asked me to stop. Not
  re-read: US-only availability, the outside AI providers, the Claude
  connector, and whether Essentials alone shows KeyCite flags.
- Clio: the AI panel opens from the Clio icon (was a gem icon); one firm-wide
  switch turns AI off; document analysis is now documented under Clio Work, a
  separate add-on; the help page dated Dec 17, 2026 says outside AI providers
  work under zero data retention.
- Slack: the pricing comparison shows no AI features on Free and only
  conversation summaries on Pro. The guide said every plan, Free included.
  The help centre now says customer data is never used to train LLMs, with no
  opt-in wording.
- Spellbook: Terms of Service updated Dec 1, 2026 (zero retention by outside
  AI providers, usage data, a preference memory). The security page is now only
  badges and a Trust Center link. The trial is arranged through its team.
- Luminance: legal documents restructured in October 2026 (Master Agreement
  Oct 6, AI Systems Terms, Proof of Value Terms, Subprocessors Oct 1). OpenAI
  receives customer inputs through its API in the US; other models run inside
  Luminance's cloud. LumiTokens no longer appear in the Master Agreement.
- HubSpot: help centre lists Breeze Assistant for all products and plans and
  says it uses no credits; model training on customer data is on by default
  and an opt-out is not retroactive.
- Harvey: no change found; Platform Agreement still dated Jan 9, 2026.
- Kira: terms confirmed from PDF copies stored the same day, not a live read;
  Lito is now included for Kira customers.

Left for Zach (not changed): catalog text and free-tier fields for Slack and
CoCounsel; CoCounsel guide `accessTier`. Lines not re-read are listed in the
session note.

## PR 254: Overview rollout batch 23, website builders and sales tools (merged 2026-12-24)

Guides: salesforce-agentforce, squarespace-ai, wix-ai, wordpress-ai-jetpack-ai,
apollo-io, clay, mailchimp-ai, outreach. Each gained `firstSteps`,
`privacySummary` and `planAdvice`. Detail: `2026-12-21-claude-overview-batch-23.md`.

Facts worth a second look:
- Apollo: the help article on the Living Contributor Network (updated Dec 20,
  2026) says connecting a mailbox, calendar or CRM, or uploading a CSV, makes
  the customer a data contributor to Apollo's database, and that Free, Basic
  and Professional cannot opt out unless otherwise agreed. The guide did not
  mention this before; it is now the lead of the privacy summary. The catalog
  `privacyLevel` for Apollo may deserve a look.
- Wix: Generative AI Policy (effective Jan 1, 2026) says Wix trains its models
  on user-generated content such as images and page layouts, with no opt-out
  described. Fourteen outside AI providers are listed.
- Salesforce: Free Suite page says two user licences, no card, no expiry with
  a log-in every 60 days, and click-based AI (summaries, email drafts).
  Starter Suite lists "Assistive AI with Agentforce Coworker". The Agentforce
  Privacy FAQ PDF (June 2025: no training on Customer Data "currently", data
  masking disabled for Agentforce) was read from a stored copy only; the help
  page "Agents and Data Usage" was read live (zero-data retention; global
  models with opt-out, not applied to Agentforce).
- Squarespace: AI credit rules (help page updated Dec 8, 2026): Basic gets
  only one-time starter credits; Core, Plus and Advanced get monthly credits.
  AI partners named: OpenAI, Anthropic, Google.
- Jetpack: free requests per site do not renew; Jetpack now lets an outside AI
  agent connect to any Jetpack site for free (Jetpack 16.5, Dec 11, 2026).
- Mailchimp: Write with AI is still a beta for a small share of users in four
  countries, Standard plan or higher; Additional Terms (Aug 26, 2024) allow
  machine learning on inputs and outputs with an opt-out in account settings.
- Outreach: pricing page shows Amplify Essentials or Amplify Core as an
  either-or entry level, then Amplify Plus and Amplify Pro, all on request.
  The privacy statement's only training sentence covers Google Workspace data.
- Clay: no change found; the guide matched the pricing FAQ and the AI docs.

Left for Zach (not changed): Apollo and Wix catalog `privacyLevel`. Lines not
re-read are listed in the session note.

## PR 255: Overview rollout batch 24, healthcare and music guides (merged 2026-12-24)

Guides: healthee, openevidence, pathai, viz-ai, aiva, beatoven-ai, soundraw,
udio. Each gained `firstSteps`, `privacySummary` and `planAdvice`. Detail:
`2026-12-21-claude-overview-batch-24.md`.

Facts worth a second look:
- Beatoven: on Dec 21, 2026 there was still no way to sign up. The homepage
  has no sign-up link, /pricing and /blog return Page Not Found, and
  sync.beatoven.ai does not resolve. The guide's date was moved from September
  to December. The homepage also shows leftover template text. Whether the
  catalog should still list it as an active tool is Zach's call.
- Healthee: privacy policy now "Last modified: December 3rd, 2026" (the guide
  said 27 March 2026); the two quoted lines are still in it. The FAQ page is no
  longer at /faq/, so the two FAQ quotes in the security section could not be
  re-read.
- PathAI: homepage still says it has agreed to be acquired by Roche; no
  closing announcement found. Newest press release is July 28, 2026.
- OpenEvidence: policies still dated September 17, 2026. New Dialer feature
  (call, fax and message patients) appears in the user guide; the guide page
  does not cover it beyond one sentence in the privacy summary.
- Viz.ai, AIVA, Soundraw, Udio: no change found in the pages read. Udio's
  terms are still those of November 12, 2025 (no downloads, personal use).
  Soundraw's pricing page no longer shows the FAQ the guide quotes.

Left for Zach (not changed): Beatoven's catalog status. Lines not re-read are
listed in the session note.

## PR 256: Overview rollout batch 25, Shopify, finance, education and game tools (merged 2026-12-24)

Guides: shopify-sidekick, ramp-intelligence, restb-ai, zillow-ai-zestimate,
duolingo-max, magicschool, ludo-ai, meshy. Each gained `firstSteps`,
`privacySummary` and `planAdvice`. Detail: `2026-12-21-claude-overview-batch-25.md`.

Facts worth a second look:
- Shopify: the help centre's AI section was restructured ("AI-powered tools").
  The name Shopify Magic no longer appears on the pages read, and the old
  Shopify Magic address redirects. Sidekick is now listed for desktop, mobile
  browser and the Shopify app on phones and tablets (the guide said parts were
  desktop-only). The help page describes a "Sidekick field", not a purple
  glasses icon. New: a daily usage limit per store, based on plan and shared
  by all staff; a memory page (conversations kept about three months, saved
  memory does not expire). The guide's security quotes about merchant data,
  staff permissions and watermarks were not found on the new pages and were
  left as they were. The guide's title and catalog name may deserve a look.
- Meshy: Terms of Service now "Last Updated: December 4, 2026". Section 2.9
  still allows training on non-Enterprise inputs and outputs but adds an
  opt-out by emailing support. The guide said only Enterprise could switch it
  off.
- Ramp: help page now says Ramp Checking can be applied for without an
  existing business bank account, and ties the cash requirement to the card
  with 30-day repayment. The privacy policy (Oct 27, 2026) is now readable in
  a browser; the guide said the legal pages could not be read.
- Zillow: published median error on Dec 16, 2026 is 1.80% on-market and 7.24%
  off-market, for 120+ million homes. The guide's rounded figures still fit.
- Restb.ai, Duolingo Max, MagicSchool, Ludo.ai: no change found in the pages
  read. Duolingo's help centre moved to duolingo.com/help.

Left for Zach (not changed): whether the Shopify entry should drop "Magic"
from its name. Lines not re-read are listed in the session note.

## PR 257: Overview rollout batch 26, the last eight guides (merged 2026-12-24)

Guides: deepl, kimi, amazon-ergo, pipecat, jasper, semrush-ai, surfer-seo,
writesonic-chatsonic. Each gained `firstSteps`, `privacySummary` and
`planAdvice`. With batches 21 to 25 and the Mem retirement, this is the last
batch of the rollout. Detail: `2026-12-21-claude-overview-batch-26.md`.

Facts worth a second look:
- Writesonic: the site could not be opened in the browser, so the pricing page
  was read from a copy stored on Dec 20, 2026. That copy lists Essentials, Pro,
  Scale and Enterprise (the guide named Starter, Basic and Growth), each
  tracking any three AI assistants on the lower plans. Three guide lines were
  rewritten from it. This needs a live read.
- Pipecat: the docs site could not be opened in the browser either; the
  quickstart was checked against a fetched copy with no date. No news was
  found that Deepgram's purchase of Daily has closed.
- Semrush: the pricing page now sells AI search tracking inside plans named
  SEO, Starter, Pro+ and Advanced, plus Free and Enterprise. The standalone AI
  Visibility Toolkit was not on that page.
- Surfer: six plans now (AI Search Analytics, Standard, Pro, Peace of Mind,
  Discovery, Enterprise). Trial and cancellation answers were collapsed and
  not read.
- DeepL: plans page now offers monthly as well as annual billing, a free trial
  on Individual and Team, and Write Pro as an add-on (included in Business).
- Amazon Ergo: the Bedrock model card now says knowledge cutoff June 2026 (it
  said May 2026 on Dec 1).
- Kimi, Jasper: no change found in the pricing pages read. Their terms and
  privacy policies were not re-read; the privacy summaries say so.

Left for Zach (not changed): nothing new. Lines not re-read are listed in the
session note.

## PR 258: Rollout follow-ups (opened 2026-12-24)

Zach asked Claude to research the items left open by PRs 251 to 257, decide
and implement. Detail: `2026-12-24-claude-rollout-followups.md`. Every page was
read on 2026-12-24.

What changed:
- Beatoven.ai is marked discontinued and its guide retired. The co-founder's
  LinkedIn post says "Last month, we officially discontinued Beatoven.ai's B2C
  service"; RouteNote and Analytics India Magazine date that to August 2026.
  The site has no sign-up link, `/pricing` is Page Not Found, and the app
  address behind the API page's button does not resolve. The status fact in
  `src/data/facts/beatoven-ai.ts` is `unverified`, so the notice waits for a
  second reader. Side effect: the tool-search results no longer suggest
  Beatoven (`src/lib/mcp/golden-top5.json` updated for four queries).
- Catalog SQL drafted, not run: `scripts/sql/catalog-rollout-followups-20261224.sql`.
  invideo privacy level MEDIUM to LOW, free-tier and limits text, cost tier
  FREEMIUM to PAID; Wix privacy level HIGH to LOW; Beatoven pricing text.
- Pipecat guide: quickstart address moved to `/pipecat/get-started/quickstart`;
  Python requirement is now "3.11 to 3.14"; commands re-read and unchanged.
- Writesonic guide: plan lines now rest on a copy of the pricing page fetched
  on 2026-12-24; the assistant count is thirteen.

Facts worth a second look:
- Beatoven: the LinkedIn post and the three site checks above.
- invideo: privacy policy "Effective 19 November 2026", section 3; pricing page
  lists Starter, Plus and Max and no free plan. Whether a new account gets any
  free credits could not be checked without signing up, which is why the cost
  tier change (statement 4) is its own statement.
- Wix: Generative AI Policy, "Effective Date: January 1, 2026"; no opt-out is
  described on that page. A Wix privacy setting elsewhere was not looked for.
- Mem (PR 252): the pricing page was read again and still says the same.
- Writesonic: the site does not open in the browser used for checks, so the
  read is a fetched copy, not a browser read.

Decided with no change:
- Apollo: its catalog row already says LOW.
- Shopify: the catalog name is already "Shopify Sidekick"; the guide title keeps
  "(formerly Shopify Magic)" because people still search for that name and the
  guide explains the change.

Left for Zach: running the SQL (this file and the Mem one); a second reader for
the Mem and Beatoven status facts; whether the Beatoven page should be hidden
later.

## PR 259: Quiz coverage fixes (opened 2026-12-24)

No tool facts, prices or guide text changed. This PR changes how the quiz picks
tools, so the second look is at results, not sources.

What changed:
- A tool now matches a quiz goal by a keyword or by sitting in one of the
  goal's own categories (`GOAL_MATCH_CATEGORIES` in `src/data/quiz-defaults.ts`).
  `coding` and `meeting` were added as keywords.
- "Show more matches" under the first twelve results, on `/quiz/results` and
  `/for-you`.
- A coverage test (`src/lib/quiz-coverage.test.ts`) and a read-only live check
  (`npm run audit:quiz-coverage`).

Worth a second look:
- The `GOAL_MATCH_CATEGORIES` list is Claude's proposal, not an owner-approved
  list like the guard. It is the primary list minus research tools under
  writing and data.
- First-page results changed for 184 of the 480 single-goal answer sets on the
  live catalog rows of 2026-12-24. Business changed most: meeting tools
  (Fireflies, Granola, Read AI) and Mailchimp, Figma AI and Photoroom now sit in
  the first twelve for beginner / free / cloud, and Notion AI, Zapier, Tactiq,
  tl;dv and Clay moved to "Show more".
- Four tools are named exceptions in `src/lib/quiz-coverage.ts`: Character.AI,
  Inworld AI, Open WebUI, vLLM.

Left for Zach: whether the five blocked categories should open selectively
(START-HERE 4.45); whether "Business & productivity" should be split.

## PR 260: Quiz, Qwen, DeepSeek, Kimi and DeepL join, with a fact line on three cards (merged 2027-01-01)

What changed:
- `QUIZ_CATEGORY_OVERRIDES` in `src/data/quiz-defaults.ts` lets these four
  tools into the quiz as chat assistants. Catalog rows are untouched.
- `QUIZ_CARD_NOTES` puts one factual line on the quiz card for DeepSeek, Kimi
  and Qwen. Zach chose this over a quiz question about country.

Facts worth a second look (all read 2026-12-24, no second reader):
- DeepSeek: privacy policy "Last Update: Feb 10, 2026" at
  cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html. Controller
  Hangzhou DeepSeek Artificial Intelligence Co., Ltd.; "we directly collect,
  process and store your Personal Data in People's Republic of China".
- Qwen: qwen.ai/privacypolicy, "Effective Date: December 17, 2026". Operated
  by NTH POWER GLOBAL TECH SINGAPORE PTE. LTD.; "We collect, process, and
  store your personal data in Singapore". Read in a browser. "Alibaba's Qwen
  models" rests on the existing company fact ("Powered by Alibaba Cloud").
- Kimi: kimi.com policy (effective December 24, 2026) names Beijing Moonshot
  Technology Co., Ltd., stores data in the People's Republic of China, and
  says it applies to mainland China users; others are sent to kimi.ai. The
  kimi.ai policy (platform.kimi.ai/docs/agreement/userprivacy.md, "Last
  Updated: November 25, 2026") names NOVASCENT PRIVATE LIMITED and no storage
  country. That second page was read through a fetch tool, not a browser. The
  card line reports the kimi.ai policy, since site visitors are mostly
  outside China.

Left for Zach: Qwen and Kimi only show under "Show more matches"; whether to
lift them. The resume tools are still out of the quiz.

## PR 265: Quiz, Qwen moved up (opened 2027-01-01)

Zach asked for Qwen to be moved up in the quiz results on 2027-01-01.

- `QUIZ_ORDER_AFTER` in `src/data/quiz-defaults.ts` sorts Qwen right after
  Grok among tools with equal scores, for the quiz only. Discover's Popular
  list is untouched, and no score changes.
- Checked on the live catalog rows saved 2026-12-24 (not re-fetched): for a
  beginner choosing Writing & content, Qwen goes from 19th to 10th. It is in
  the first 12 for 60 of 4,800 answer sets, up from 0.
- Cost: QuillBot and DeepL each move down one place. Of the 480 single-goal
  answer sets, 28 change their first 12; DeepL leaves the first 12 in 20 of
  them and QuillBot in 8.

Worth a second look: the position (after Grok) is Claude's proposal, not a
list Zach set. Kimi still only shows under "Show more matches".
