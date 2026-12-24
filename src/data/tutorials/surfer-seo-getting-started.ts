import type { PlatformTutorialData } from "./types";

export const surferSeoTutorial: PlatformTutorialData = {
  slug: "surfer-seo-getting-started",
  platformSlug: "surfer-seo",
  title: "Getting Started with Surfer",
  tagline: "The tool that tells you what the pages already ranking cover — and what your draft is missing.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  accessTier: "PREMIUM",

  howItWorks:
    "You type the search phrase you want to be found for, and Surfer reads the pages already winning on Google for it. It opens a writing document with a checklist down one side — words to include, how long to go, how many headings — and a score that moves up or down as you write or paste text.",

  // Surfer pricing page, read live on 2026-12-21. The help centre was not re-read that day.
  firstSteps: {
    steps: [
      "Decide first whether you want to pay. Surfer has no free plan, and the guide below explains that its trial asks for billing details.",
      "Go to surfer.ai, pick a plan and choose Start for Free.",
      "Type the search phrase you want to be found for.",
      "Write or paste your draft into the document that opens, and watch the score and the checklist beside it.",
      "Cancel before the trial ends if it is not for you, and export your documents first.",
    ],
    sourceUrl: "https://surfer.ai/pricing/",
  },

  whatItIs: [
    "Surfer is a writing tool for people trying to get found in search: it compares what you are writing against the pages already ranking for your phrase and shows what they cover that you do not.",
    "Since being bought by Positive Group — announced in October 2025 — it describes itself as an \"AI visibility platform\" rather than an SEO tool. Its newer half watches whether ChatGPT, Gemini and Perplexity mention your brand when someone asks them about your field; you supply the prompts (the messages a person would type into those assistants) you want checked.",
    "It will also draft the whole article for you from a phrase and some instructions. Whether you write it yourself or let it draft, the same scoring panel sits beside you.",
    "One cosmetic note: the parent company's rename shows up in browser tabs as \"Positive Surfer.\" The product is still called Surfer; its website has moved from surferseo.com to surfer.ai, and the old address redirects.",
  ],

  beforeYouStart: [
    "**There is no free plan.** Surfer's help centre says new accounts get a 7-day trial of its Pro plan, but you enter billing details at checkout to start it, and on day 7 it converts to whatever plan you picked and charges the card. It does not lapse quietly. Paid plans start at Discovery and step up through larger tiers, with a custom-priced Enterprise tier above that; current prices are on its Launchpad page.",
    "Two pieces of Surfer cost nothing and want no subscription. Keyword Surfer, a browser extension Surfer's own page calls \"100% free. Forever.\", shows search volumes inside your normal Google results; the Chrome Web Store lists it as last updated January 2026 with around 600,000 users. The AI Humanizer rewrites a short passage with no account, and a longer one once you register without a plan — English only, as the vendor states it today.",
    "The trial runs once: Surfer's help centre says it is for new accounts only, and a card already registered with Surfer makes you ineligible, so you cannot restart it under a new email with the same card.",
    "Annual billing saves up to about 17%, but Surfer's Regulations say a cancelled prepaid annual subscription is not refundable, with only a proportional recalculation available on request. Monthly costs more per month and risks less.",
  ],

  security: [
    { kind: 'text', text: "Surfer is run by Surfer sp. z o.o., a company in Wrocław, Poland, so its customer privacy policy — last updated 23 January 2026 — is written to European privacy law. Most of what you put in is marketing copy about your own business, which makes this lower-stakes than a general chatbot." },
    { kind: 'list', label: 'Worth knowing before you paste your site into it', items: [
      'That policy names roughly 23 outside services that touch customer data, split between European and American processing.',
      'It does not say either way whether your documents are used to train AI models. If that matters to you, ask support rather than assuming the answer you would prefer.',
      'Customer data is kept for the length of your contract plus around 30 days, which Surfer attributes to backup integrity.',
      "Surfer's help centre warns that after you cancel, the account expires and stored data goes with it — export before your last paid day, to plain text, HTML or Markdown.",
    ] },
  ],

  // Surfer pricing page, read live on 2026-12-21. Surfer's privacy policy was not re-read that day.
  privacySummary:
    `What goes into Surfer is your drafts, your search phrases and the questions you want checked in AI assistants. The security section below gives what its privacy policy says: many outside services process customer data, and the policy does not say either way whether your documents are used to train AI models. We did not re-read the policy on December 21, 2026. If that matters, ask Surfer's support before you paste unpublished work. Export your documents before you cancel, because stored data goes when the account expires.`,

  // Surfer pricing page, read live on 2026-12-21.
  planAdvice:
    `Surfer's pricing page now lists six plans. AI Search Analytics only tracks how AI assistants mention your brand. Standard, Pro and Peace of Mind combine that tracking with the writing and optimising tools, and each step up tracks more prompts and allows more documents. Discovery is the small plan the page suggests for testing Surfer, and Enterprise is custom. If you want the writing score, start with Discovery. If you only want AI tracking, AI Search Analytics is the plan to look at. Monthly billing costs more per month and risks less. Current prices are on its Launchpad page.`,

  triad: {
    bestAt: [
      "Telling you what the pages currently ranking for your phrase cover that your draft does not",
      "Giving a long article a shape — how many headings, roughly how long, which subtopics — before you write a word",
      "Getting a competent first draft out of a single phrase when the blank page is the problem",
    ],
    okayAt: [
      "Prose quality. The score rewards coverage, not writing. You still edit.",
      "Small sites. A lot of what separates the plans is tracked pages and tracked prompts, which you may not have enough of yet to use.",
    ],
    avoid: [
      "Reading the Content Score as a forecast. Surfer's own Regulations state that its analyses \"are not meant to serve as clues or recommendations,\" and that acting on them is voluntary and at your own risk. The score says you resemble the pages that rank, which is not the same as beating them.",
      "The article generator in Arabic, Hebrew or Maltese. Those are the only three languages Surfer's help centre lists as unsupported for AI article generation, out of roughly 29 it does support — while describing the analysis side as working in all languages. Check yours is on the list before you plan work around it.",
      "Treating the AI Humanizer as permission. Surfer markets it as helping text \"pass most of AI detection tools\" — a claim about detectors, not about whether your client, publisher or institution allows AI-written text in the first place.",
    ],
  },

  starterActions: [
    {
      title: "Look at Surfer's data before you look at Surfer",
      whatItDoes:
        "Add the Keyword Surfer extension to Chrome or another Chromium browser, then search Google for the phrase you would want to be found for. Search volumes and related phrases appear inside the results page you were already reading.",
      whyHere:
        "The guidelines Surfer builds inside its paid editor rest on this same search-volume layer, and this is the one place you can inspect it without a login. Tested against Semrush, whose keyword numbers live inside a dashboard you have to go to: here you judge the data first, in a page you already trust.",
    },
    {
      title: "Overrule the average before it drafts anything",
      prompt:
        "Write for the owner of a small independent [bike repair shop] who has never optimized a page before. Keep sentences under 25 words. Use British spelling. Do not claim we are cheapest — we compete on turnaround time. Treat these as the source of truth about us: [your about page URL], [your services page URL].",
      whyHere:
        "This goes in the \"context & instructions\" box on the Content Editor's setup screen, before \"Generate content.\" Surfer builds its guidelines from the pages currently ranking, so left alone it drafts toward your competitors' average; its own documentation says this box takes free-text instructions plus up to five source URLs, and it is the only point before generation where you can contradict that average. Tested against ChatGPT, which has not read the ten pages ranking for your phrase: there is no average for your instructions to push against.",
      tweak:
        "Replace the bracketed business with your own, and use your two strongest existing pages as the source URLs.",
    },
    {
      title: "Fix one paragraph without leaving the score",
      prompt:
        "Rewrite this paragraph to use [term from the guidelines panel] naturally, keep it to three sentences, and cut anything that reads like marketing.",
      whyHere:
        "You select a paragraph in a Surfer document and click \"Ask Surfy.\" Surfy exists only on selected text, and Surfer's docs say it runs on its own separate pool of credits (Surfer's documentation calls them tokens) rather than the allowance a full article generation spends, so small fixes are metered apart from big ones. Tested against ChatGPT: the same rewrite there means pasting back to find out whether the score moved.",
    },
    {
      title: "Ask the question your customer would actually ask an AI",
      prompt:
        "What's the best way to [the thing your business does] in [your city]?",
      whyHere:
        "Add this as a tracked prompt in the AI Tracker; Surfer's docs say tracked prompts refresh daily. Surfer reports two different things about that answer — whether your brand was named, and whether your page was among the sources the model read — and its documentation flags that these often disagree. Tested against a conventional rank tracker: a Google result either lists your page or it does not; an AI answer can cite you without naming you, or name you without citing you. The entry-level plan currently tracks zero prompts, so this one needs Standard or above.",
    },
    {
      title: "Spend a document on a page you already published",
      whatItDoes:
        "Open a new document for a phrase one of your existing pages **should** be winning, paste that page in, and read the gap list without writing anything new.",
      whyHere:
        "Surfer counts this against the same monthly \"documents\" allowance as a fresh article, so auditing an old page costs what creating a new one does; check your best pages first, while the allowance is full. Tested against Google Search Console, free and already in most people's hands: it tells you a page lost position, not which subtopics the pages that overtook you cover.",
    },
  ],

  pitfalls: [
    "The pages Surfer compared you to can move, so a score is a reading from one day rather than a standing.",
    "Writing to the term list mechanically shows: the panel gives a suggested count range for each term, and hitting the top of every range is how Surfer-written pages come to read like Surfer-written pages. Treat it as subjects to cover, not a quota.",
    "Unused limits do not roll over. Surfer's help centre says monthly limits reset rather than accumulate, so a quiet month is money spent, not money banked.",
    "Surfer's own AI page calls its generated articles \"ready-to-rank.\" They are drafted from competitor pages, not from your business, so every factual claim about you in that draft is a guess until you check it.",
    "The interface itself is available in English, Polish and French only, which is separate from which languages it can analyse or write in.",
    "Surfer's plan names are still settling after the acquisition: its own August 2026 changelog refers to tiers the live pricing page no longer lists. Every price and limit here is the published position on the day it was checked.",
  ],

  whereToNext: [
    { label: 'Other sales & marketing AI tools', categorySlug: 'sales-marketing-seo-ai' },
    { label: 'Text & chat assistants', categorySlug: 'text-conversational-ai' },
    { label: 'Workflow automation', categorySlug: 'workflow-automation' },
  ],
};
