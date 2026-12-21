import type { PlatformTutorialData } from "./types";

export const clioManageTutorial: PlatformTutorialData = {
  slug: "clio-manage-getting-started",
  platformSlug: "clio-manage",
  title: "Getting Started with Clio Manage AI",
  tagline:
    "The assistant built into your firm's case files — it drafts, bills and schedules from work already logged there.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  accessTier: "PREMIUM",

  howItWorks:
    "You're inside your firm's case-management system, looking at one client's case file. The Clio icon at the top right of the screen opens a panel where you type a question in plain English. It answers using the files, notes and time entries already in that file, and you edit or discard what comes back before anything is sent.",

  // Clio help centre, "Set Up Clio Manage" (updated 2026-11-05) and "AI Features in Clio" (updated 2026-12-10), read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Go to clio.com, click Try Clio For Free, enter your details and click Start Trial. If your firm already uses Clio, skip this and ask your administrator for a login.",
      "Open the confirmation email from Clio and click the link in it.",
      "Sign in at account.clio.com by choosing Sign In to Clio Manage.",
      "Add or open a matter, so the AI has a file to read.",
      "Click the Clio icon in the top right header bar. A panel opens on the right.",
      "Type what you want in plain language, such as a summary of where this matter stands, and check the answer against the file before you use it.",
    ],
    sourceUrl: "https://help.clio.com/hc/en-us/articles/9290346939547",
  },

  whatItIs: [
    "Clio Manage is the software a law firm runs its day on — every client's case file, or **matter** (the law firm's word for one client's case and everything filed under it), lives in it, along with the time entries, documents and calendar dates attached to that matter.",
    "Manage AI is the assistant Clio built on top of that pile. Because it can only see what your firm has already put into Clio, it is less a chatbot you consult and more a colleague who has read the file: you ask it where a matter stands, or hand it a court notice, and it works from your own records rather than from the open internet.",
    "Clio launched it as Clio Duo and renamed it Manage AI in late 2025. Its help centre now mostly says just \"Clio's AI\" or \"AI features in Clio\", so all three names turn up across Clio's pages and in older write-ups.",
    "Clio sells Manage AI in every region it operates in, and it publishes no list of supported languages.",
  ],

  beforeYouStart: [
    "This is not a tool you try for free and keep. Clio Manage is a paid, per-user subscription with no free plan. Clio publishes only the entry price for each region, including the US and the UK, and quotes the rest on request, so check Clio's own pricing page for your region. You can see it without paying: Clio offers a 7-day trial at clio.com/signup with, in its words, no credit card required, and Clio's support pages say the trial cancels itself if you never add one. Realistically, though, you will pay — this is a firm's system of record, not a weekend experiment.",
    "**Check which plan you are on before you assume you have the AI, and check it for your own country.** Clio's plan tables differ by region. On the US, UK and Australian pricing pages the AI is bundled and Clio's own FAQ says it comes \"on Core and above … as part of the plan rather than as a separate add-on\" — the cheapest plan (Starter in the US, EasyStart in Australia) is marked No on every AI row. On the Canadian pricing page there is no AI section at all and Manage AI is listed as a paid add-on quoted by a sales rep, with no public price for it anywhere. Clio's help centre adds a third set of plan names again (Standard, Premium, Pro and Suite). Clio's feature pages, meanwhile, describe Manage AI as simply built into Clio Manage. Those sources genuinely disagree, so treat the comparison table for your own country as the answer and confirm against your account rather than against anything marketing says. Separately, Clio Work — Clio's legal AI for research, analysis and drafting — is sold as an add-on with no public price on the US pricing page (checked 29 October 2026), and Vincent is book-a-demo.",
    "An administrator controls whether you have it. Clio's help centre (updated 17 December 2026) describes one firm-wide switch, Firm-level AI access, that only administrators can change and that covers every AI feature in Clio Manage and Clio Grow at once. The same page says that if your firm's licence includes AI features the switch stays on, and to contact Clio's support team about your options. If the Clio icon does nothing for you, your first step is a conversation with whoever administers your firm's Clio, not a click. Firm-performance reporting is gated higher again — Clio's current table shows it only from Signature upward.",
    "It is worth exactly as much as your firm's data hygiene. If your firm keeps half its time in a notebook, the assistant has half a file to read.",
    "Where this page describes a screen, it is describing what Clio's own help documentation says the screen does — no account was opened to write it. The exact wording you meet once you are signed in may have moved.",
  ],

  security: [
    {
      kind: "text",
      text: "Clio's AI reads a store your firm has already filled: privileged client material, indexed and searchable, years of it. Clio's terms of service (effective 4 August 2026, under its legal name Themis Solutions) state that using the AI services \"does not grant Themis the right to use any of Subscriber's Confidential Information for the purpose of training generalized LLMs\" — no general-purpose **model** (the AI \"brain\" that does the actual thinking) is being trained on your clients. The same section reserves a narrower right you should read: Clio \"may de-identify and aggregate the Content submitted to, and Output received from, AI Services\" to improve those services. That is a meaningfully different promise from \"your data is never touched,\" and it is the sentence to put in front of whoever signs off on this at your firm. Clio's US pricing-page FAQ puts the short version this way: your firm's data stays in Clio and is never used for AI training or any other external purpose; read it next to the terms, not instead of them.",
    },
    {
      kind: "list",
      label: "Three things worth confirming before a client's file goes through it:",
      items: [
        "**Where the query is processed.** Clio's help centre (updated 17 December 2026) says your firm's data is stored in your firm's Clio region, and that where an AI request is processed depends on whether the models it uses are hosted there. For US firms it says requests are processed in the United States. For Canadian firms it says Clio \"cannot assure that AI requests are processed in Canada\" and that they may be processed elsewhere, such as in the United States. Storage location and processing location are two answers, so check both for your region.",
        "**Who the third parties are.** Clio's published subprocessor list (last updated 20 August 2026) names OpenAI, Anthropic, Microsoft (Azure Foundry), Google (Vertex AI) and Amazon (AWS Bedrock) as AI processors, with processing regions listed per vendor — Anthropic showing US only. If your engagement letters or your regulator require you to name who touches client material, that list is the document you need.",
        "**Who inside the firm sees the output.** Clio states that the AI features follow your existing Clio Manage permissions, and drafted client communications are visible and sendable only to the matter's responsible staff member or responsible attorney. That is a genuine control, but it inherits whatever your matter permissions already are — which for many small firms is everyone.",
      ],
    },
  ],

  // Clio help centre, "Understand AI Data Security and Compliance" (updated 2026-12-17), and Clio's North American Terms of Service (effective August 4, 2026), read live on 2026-12-21.
  privacySummary:
    `Clio's help centre says your firm's data is never used to train external AI models, and that the outside AI providers it uses work under zero data retention terms, so a request is processed and not kept by them. Its terms of service still let Clio de-identify and aggregate AI content to improve its own services. AI features follow your existing Clio permissions. Your data is stored in your firm's Clio region, but AI requests are not always processed there: Clio says it cannot assure processing in Canada for Canadian firms. Every action the AI takes is recorded in the firm's Audit Log, which administrators can read on select plans. Administrators can switch AI off for the whole firm, though Clio says the switch stays on if the firm's licence includes AI. Clio Work sits outside that switch. Clio says compliance with your local rules is your firm's responsibility.`,

  // Clio US pricing page and Clio help centre, "Set Up and Manage Clio Work Access" (updated 2026-09-03), read live on 2026-12-21.
  planAdvice:
    `On Clio's US pricing page the plans are Starter, Core, Signature and Elite. AI is included from Core up, so Starter is the one to skip if the AI is why you are here. Firm performance reports start at Signature. Use the free trial to test the AI on your own matters before you commit. Clio Work, the research and document analysis add-on, is priced on request and has trials of its own. Read its trial terms first: Clio's help centre says that when the opt-in Clio Work trial ends, users who still hold a Clio Work licence are converted to paid automatically. Plan names and what they include differ by country, so use the pricing page for your own region.`,

  triad: {
    bestAt: [
      "Reconstructing where a matter stands from the file itself — the documents, notes and activity already logged — with citations you can click back to the source document.",
      "Turning work you have already recorded into finished admin: draft bills with cleaned-up narratives, calendar entries pulled out of a court notice, tasks and notes off the back of a stage change.",
      "Getting a first draft of a routine client update written from matter activity, rather than from you remembering what happened.",
    ],
    okayAt: [
      "Reading at volume. The built-in date-extraction flow takes one document at a time, currently up to about 20 pages or 10MB. Analysing a set of documents is now documented under Clio Work, the separately sold add-on, rather than as part of the AI built into Clio Manage.",
      "Firm-performance questions. The free-text reporting works, but it sits a tier above the rest of the AI.",
      "Deep document analysis. Analysing a contract, a complaint or a deposition is the job of Clio Work and its assistant, Vincent, which needs its own licence or trial.",
    ],
    avoid: [
      "**Calculating a filing deadline and trusting the number.** Clio's help centre says it plainly and its marketing does not: \"AI Scheduling does not currently apply local court rules for counting days when calculating dates. Always check calculated deadlines against official court rules.\" Extracted dates marked \"Calculated\" were derived from other dates, not read off the page.",
      "**Legal research.** It reads your firm's records. It is not a source for what the law says, and asking it to be one confuses a file clerk with a library.",
      "**Sending anything it wrote without reading it.** Clio's terms say outright that it \"does not review Output for accuracy or completeness\" and puts the review obligation on you — including on the billing narratives it rewrote, which are highlighted precisely because they changed.",
    ],
  },

  starterActions: [
    {
      title: "Find out where a matter stands before the client calls",
      prompt:
        "Summarise everything that has happened on this matter in the last 60 days — documents filed, tasks completed, money billed and anything still outstanding.",
      whyHere:
        "Because the assistant is reading the matter record itself rather than a document you pasted in, the summary comes back with in-text citations that open the source document in the file. MyCase will summarise text too; what it does not have is Clio's matter-scoped document store returning a clickable citation trail inside the same matter.",
    },
    {
      title: "Ask one long document a specific question",
      prompt:
        "In this agreement, what are the termination provisions, what notice period applies to each, and which party bears the cost on early termination?",
      whyHere:
        "Clio's help centre now routes document analysis through Clio Work: from Clio Manage you click Work in the left navigation, add the document, and its assistant Vincent suggests analysis tasks suited to that document and matter. Clio Work is an add-on, so this one needs that licence or one of its trials. Clio says results can be saved back to the matter in Clio Manage, and that every Vincent output needs review by a qualified legal professional before it is used.",
    },
    {
      title: "Let it build the week's draft bills, then check the blue",
      whatItDoes:
        "On a weekly or monthly cadence you set, a scheduled job converts the time and expense entries already logged against hourly, flat-fee and contingency matters into draft invoices, rewrites the entry descriptions for clarity, highlights every line it touched in blue, and routes the draft to your named approvers rather than to the client.",
      whyHere:
        "The mechanism is polish-and-route, not capture: Clio is not watching you work to invent the time entry, it is taking what is already recorded. Smokeball's pitch is automatic time capture, which is a different stage of the billing pipeline altogether.",
    },
    {
      title: "Turn a court notice into calendar entries you approve one by one",
      whatItDoes:
        "You pick the matter, confirm the document type and upload a single document — a court notice, a scheduling order, even handwritten notes. It pulls out the actionable dates, labels any it worked out from another date as \"Calculated,\" and presents the whole set for you to edit, delete or add to before you press Create events.",
      whyHere:
        "The propose-then-confirm step is the mechanism, and it exists because of a limit Clio publishes rather than hides: a screen that makes you approve each date individually is doing real work. Nothing in MyCase pairs a one-document extraction with a \"Calculated\" label on derived dates and a confirmation gate.",
    },
    {
      title: "Deal with the client update it noticed you owe",
      whatItDoes:
        "Without being asked, it watches matter activity — completed tasks, uploaded documents, a change of stage — and drops a suggested client update into the Suggested actions widget on the matter dashboard. You open it, adjust the tone or the content, and send.",
      whyHere:
        "This one is on a clock in both directions: the card appears off the back of a specific logged event, and the draft currently expires about a day later, so an unopened suggestion disappears rather than queuing up — an event-triggered draft with an expiry that PracticePanther does not offer.",
    },
  ],

  pitfalls: [
    "**The AI can only see what is in Clio.** A PDF sitting in your inbox or on your desktop is invisible to it until it is uploaded into the matter — which for a beginner reads as the AI failing when it is really the filing that hasn't happened yet.",
    "**Automated billing bills what is logged when it runs, not what you meant to log.** Clio's own guidance is that everyone finalises their time and expense entries before the end of the previous business day; time entered the morning after simply isn't in that bill.",
    "**Two products, one account.** Document analysis and legal research belong to Clio Work and its assistant Vincent, which is licensed separately from the AI built into Clio Manage. Clio's help centre says the firm-wide AI switch does not cover Clio Work. Note which one answered you.",
  ],

  whereToNext: [
    { label: "Legal AI tools", categorySlug: "legal-ai" },
    { label: "Workflow & Automation", categorySlug: "workflow-automation" },
    { label: "Meetings & Notes", categorySlug: "meetings-notes" },
  ],
};
