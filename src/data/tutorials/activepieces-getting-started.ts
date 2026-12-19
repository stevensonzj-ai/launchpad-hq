import type { PlatformTutorialData } from "./types";

export const activepiecesTutorial: PlatformTutorialData = {
  slug: "activepieces-getting-started",
  platformSlug: "activepieces",
  title: "Getting Started with Activepieces",
  tagline:
    "Automation built from public code — more than 700 integrations anyone can read, and a free cloud plan whose credits refresh every month.",
  archetype: "recipes",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://github.com/activepieces/activepieces/releases",
  accessTier: "FREE",

  howItWorks:
    "You work on a canvas in your browser. You pick a **trigger** — the \"when,\" the event that starts an automation, like a form being filled in — then add steps under it, choosing an app and what it should do. You run the whole thing once with real data and read what each step received before switching it on.",

  // activepieces.com/docs/flows pages: building-flows, template-library, publishing-flows, debugging-runs (stored copies, newest 2026-12-15) read on 2026-12-19.
  firstSteps: {
    steps: [
      "Sign up at activepieces.com with Start for free. The free cloud plan needs no card.",
      "Open the Explore tab, click a template to read what it does, and click Use template. Or start a new flow.",
      "Set the trigger, the step that starts the flow. Then click the + under it and pick a piece to add an action.",
      "Fill in each step. A step with a required field left empty shows Incomplete, and Publish stays disabled until you fill it in.",
      "Click Publish in the bar above the canvas. Publishing also turns the flow on.",
      "Open Runs to see each run. Click a step to read its input and output.",
    ],
    sourceUrl: "https://www.activepieces.com/docs/flows/building-flows",
  },

  whatItIs: [
    "An automation tool: you build flows that connect apps you already use — Gmail, Slack, Sheets, Notion and more than 700 others. Activepieces calls each of those integrations a **piece**, and the code for every one of them is published for anyone to read.",
    "The thing that separates it from Zapier or Make is its licence. The main body of Activepieces is released under the MIT licence, about as permissive as software gets: you may run it, change it and build on it. One \"enterprise\" folder inside the same code is carved out of that and governed by a commercial licence instead. So self-hosting it (running it on your own computer or server rather than the company's) is genuinely free, but not every part of the product comes with you.",
    "Cloud billing counts runs, not steps: one flow firing is one credit — the platform's unit of spend — however many steps it contains. AI steps are the exception and cost extra on top.",
    "It has grown past plumbing. The same workspace now carries AI agents, spreadsheet-style tables, and a chat box that drafts a flow from a plain description.",
  ],

  beforeYouStart: [
    "**The free cloud plan is a plan, not a trial.** No card, no time limit, unlimited flows, a small team of users, and a fresh set of credits every month. Activepieces' pricing FAQ says that if you use them all, you wait until the next month.",
    "Run out and nothing breaks, but you wait. The pricing page says your flows stay switched on and runs past the quota do not go through until your credits refresh next month. A mistake on the Free plan can cost you the rest of the month, so test with a few runs before you schedule anything frequent.",
    "You would start paying when the free monthly allowance stops being enough, or when your team outgrows the small-team user limit. Plus and Team are flat monthly plans with much larger credit allowances, and runs beyond the allowance are billed per credit. AI steps cost more credits the more capable the model is, and a paid plan lets you plug in your own AI account to bring every AI step back down to the cost of an ordinary run.",
    "Worth checking before you commit anything real: the Activepieces cloud runs by default in a European region (Frankfurt, Germany), with other regions available on request. If your work has to sit somewhere else, running it yourself is the answer rather than the cloud.",
    "**First step:** sign up at activepieces.com, open the template library rather than a blank canvas, and run somebody else's finished flow once before building your own.",
  ],

  security: [
    {
      kind: "text",
      text: "Where your connected logins physically sit is a decision you actually get to make here, and it is worth making on purpose. Its security docs say credentials are held under 256-bit encryption with no interface to read them back out, and that sensitive values are stripped out of run logs. Choose to run it on your own machine instead and every one of those protections becomes something you are responsible for.",
    },
    {
      kind: "list",
      label: "Worth knowing before you switch a flow on",
      items: [
        "The free plan takes a small team, so invite colleagues as their own users rather than sharing your login.",
        "Templates and pieces are written in the open by a lot of different contributors. That is exactly why the library is so wide, and exactly why you read what a template's steps do before you connect a real account to it.",
        "If you self-host, a new version ships every Monday. Installing it is now your job, not theirs.",
      ],
    },
  ],

  // activepieces.com/privacy (last updated 2026-01-19) and pricing FAQ, both read live in Chrome, and docs security practices page (stored copy, undated) read on 2026-12-19.
  privacySummary:
    `Activepieces' security docs say your connected logins are stored with 256-bit encryption with no way to read them back, and that sensitive values are censored in logs. Its pricing FAQ says data is encrypted in transit and at rest and that you choose where it lives: the EU cloud in Frankfurt, another region on request, or your own servers. Its privacy policy, last updated 19 January 2026, says personal data and content that is no longer needed is deleted within 12 months after your account ends, and that it does not knowingly collect data from children under 16. The policy's only statement about AI training covers Google Workspace data, which it says is not used to train general AI models. It says nothing about training on other flow content. AI steps send their input to a model provider.`,

  // activepieces.com/pricing (plan cards and FAQ), read live in Chrome, read on 2026-12-19.
  planAdvice:
    `Start on Free. The pricing page says it has no card and no time limit, with unlimited flows and a fresh set of credits every month. A run costs one credit however many steps it has, and AI steps cost extra. When Free credits run out, runs stop going through until next month. Plus gives a larger allowance, bills extra runs per credit so they keep going, and lets you connect your own AI provider keys. Team adds more users and single sign-on, and Ultimate is custom. Upgrades start at once, and downgrades apply at the end of the billing period. Self-hosting the Community Edition is free.`,

  triad: {
    bestAt: [
      "Flows with a lot of steps, since the credit cost does not move with the step count",
      "Reaching an app through a piece somebody outside the company wrote and published",
      "Keeping an automation running on hardware you own, indefinitely, without asking anyone's permission",
    ],
    okayAt: [
      "Working as a team on the free plan, which allows a few users but no separate projects",
      "Cloud work under a data-location requirement outside Europe, unless you ask Activepieces about another region",
      "Staying entirely clear of technical vocabulary — the cloud side is click-based, but the self-hosting half of the story is written for people comfortable running a server",
    ],
    avoid: [
      "Frontier-model AI steps on the free plan — each one costs many times an ordinary run, so a handful of runs can use up much of the month's allowance",
      "Treating the free allowance as capacity for a backlog: once the month's credits are gone, runs stop going through until next month, so a few hundred queued items may not clear",
      "Hosting Activepieces for other people out of the enterprise folder — that part's licence forbids copying, distributing, sublicensing or selling it, and production use needs a paid seat count",
    ],
  },

  starterActions: [
    {
      title: "When a form is submitted → then file it and tell you about it",
      whatItDoes:
        "Activepieces hosts the form itself, drops each response into a table or a spreadsheet, and sends you a message about it.",
      whyHere:
        "Three steps, one credit. On Zapier that same flow spends a separate task per step out of a small monthly allowance; n8n prices by the run too, but has no permanent free cloud plan to do it on.",
      tweak:
        "Point it at a test spreadsheet and fire it by hand a few times first. The run view shows what each step received.",
    },
    {
      title: "Every weekday at 8am → then have an AI step summarise yesterday and post it",
      whatItDoes:
        "A scheduled trigger gathers yesterday's messages or rows, an AI step condenses them, and the summary lands in your chat app or inbox.",
      whyHere:
        "Activepieces posts what an AI step will cost before you run it, so you can weigh a daily habit against the monthly allowance in your head. Zapier sells its AI features as separate products with their own plans, and n8n expects you to bring your own model account rather than quoting you a rate.",
      tweak:
        "Start on the fast model. If the summary is good enough there, you have just bought yourself ten times the runs.",
    },
    {
      title: "When the free monthly allowance stops being enough → then move the same flow onto your own machine",
      whatItDoes:
        "One install command brings up the free Community Edition on a server you control, where runs and users are unlimited and there is no credit system at all.",
      whyHere:
        "Because the core is MIT-licensed, running it yourself is permitted even for paying clients or inside something you sell. n8n's self-hosted edition is free too, but its licence specifically forbids hosting it commercially for other people; Zapier has no self-hosted edition to move to at all.",
      tweak:
        "It wants a machine that stays on and Docker Compose. Do this after the cloud version has taught you what a flow is, not before.",
    },
    {
      title: "When a niche app you use does something → then start an automation from it",
      whatItDoes:
        "Search the piece library for the app before assuming you are stuck; if a piece exists, its events work as a trigger like any other.",
      whyHere:
        "Each piece is MIT-licensed and published as its own package, most of them written by people outside the company. On Zapier a missing integration is a request you file with a company; n8n is open too, but ships its own connectors under a licence that stops you reusing them freely.",
      tweak:
        "If the piece you want does not exist, the framework for writing one is public — a project rather than an afternoon, but not a closed door.",
    },
  ],

  pitfalls: [
    "**What you self-host is the automation core, not the cloud product minus the bill.** Community Edition leaves out projects, single sign-on, audit logs and Git Sync, and those last two sit in the paid part on cloud too. For one person automating their own work that is no loss; for a company it is the entire reason the paid tiers exist.",
    "**AI steps are the only thing that breaks the one-credit-per-run rule.** Price a single run before you schedule it hourly.",
    "**The free allowance has changed before.** When this guide was first written the pricing table described a daily refresh; the page now says credits refresh monthly. Treat today's allowance as a snapshot rather than a promise, and check the pricing page.",
    "**The chat box drafts a flow; it does not check it.** The docs say its output is a normal flow you can edit in the builder, so read every step it wrote before you publish.",
  ],

  whereToNext: [
    { label: "More ways to connect your apps together", categorySlug: "workflow-automation" },
    { label: "Other tools you can run on your own machine", categorySlug: "local-open-source-ai" },
  ],
};
