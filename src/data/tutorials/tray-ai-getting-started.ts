import type { PlatformTutorialData } from "./types";

export const trayAiTutorial: PlatformTutorialData = {
  slug: "tray-ai-getting-started",
  platformSlug: "tray-ai",
  title: "Getting Started with Tray.ai",
  tagline:
    "Enterprise-grade automation with a free plan you can start on your own, and usage-based pricing above it.",
  archetype: "recipes",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://tray.ai/documentation/releases",
  accessTier: "FREE",

  howItWorks:
    'Tray\'s own walkthrough describes a browser canvas. You pick a **trigger** (the "when" — the event that starts an automation), then add steps underneath it, each one an app you have been given permission to use. You run the whole chain by hand and read what each step received, before you let it run on its own.',

  // tray.ai/signup, read live in Chrome, and tray.ai/documentation/platform/introduction/getting-started/quickstart read on 2026-12-19.
  firstSteps: {
    steps: [
      "Go to tray.ai and click Start for free.",
      "Enter your first name, last name and email. No credit card is needed.",
      "Open the invite email, which Tray says arrives in a minute or two, and set up your workspace.",
      "Follow Tray's Quickstart: install and run its template, which adds Typeform survey responses to Google Sheets.",
      "Read what each step received before you build your own workflow.",
    ],
    sourceUrl: "https://tray.ai/documentation/platform/introduction/getting-started/quickstart",
  },

  whatItIs: [
    "Tray.ai is the automation platform a company buys, not the one a person signs up for. It connects the systems a business runs on — Salesforce, NetSuite, Workday, Slack, a data warehouse — and keeps data moving between them without anyone copying it across by hand.",
    "Tray now has a free plan you start yourself. Its pricing page lists Tray Free, Tray Pro, Tray Team and Tray Enterprise. Tray Free has no time limit and needs no credit card, and it comes with a starter credit granted once, not a monthly allowance. Pro has a published monthly price, Team is bought through sales, and Enterprise is priced with Tray's team. Usage is one balance that pays for Tasks (one step a workflow runs), AI-built apps and document AI pages. If all you want is a small personal automation, Zapier, Make or n8n in the same category on this site are simpler places to start.",
    "The company renamed itself from Tray.io to Tray.ai in July 2024 and rebuilt its story around AI. Alongside the classic automation builder it now sells **Merlin** for building AI **agents** (AI that takes actions on its own rather than only answering). The platform is actively maintained — its public release notes show updates through 9 September 2026.",
    "Tray's sign-up page says it reaches \"12,000+ apps, databases, APIs, and services\". Counts like this depend on how they are counted, so check the connector directory for the systems you need.",
  ],

  beforeYouStart: [
    "**You can start for free yourself; the bigger plans still go through sales.** Tray Free and Tray Pro start from the sign-up page. Team is bought through sales, and Enterprise is priced with Tray's team.",
    "Signing up takes a first name, a last name and an email address. Tray's sign-up page says your invite arrives in a minute or two, with your own workspace and no credit card. The starter credit is granted once. Tray's pricing FAQ says that when it is used up you buy a top-up or move to Pro, and that usage is capped at what you are entitled to, so nothing runs past it.",
    "Read the contract before a sales-bought plan. Tray links its Master Subscription Agreement from the pricing page. Ask what term and renewal a Team or Enterprise order commits you to before anyone signs.",
    "If you are here to learn automation and not to buy it for an employer, the concepts transfer completely: triggers, steps, testing a run before switching it on. Tray Free lets you practise them, but its starter credit does not refill, so a simpler tool in our Workflow & Automation category may suit a long learning period better.",
    "Tray's documentation and connector directory are public and need no account, so you can read exactly what a given integration does before you ever speak to anyone.",
  ],

  security: [
    {
      kind: "text",
      text: 'On Tray you are usually not the account owner, and that changes the whole shape of the risk. An IT or platform team stands up your workspace, decides which connectors and stored connections you are allowed to touch — Tray\'s governance controls are per-workspace, per-connector, per-connection and per-tool — and reads the log afterwards. Every workflow run and agent action is recorded with who triggered it, what ran and what came back, and those logs can be streamed to the company\'s own monitoring system. The question to ask on day one is not "what should I connect?" but "what am I permitted to connect, and who reviews it?"',
    },
    {
      kind: "list",
      label: "Three things worth knowing before you build anything real:",
      items: [
        "**Ask which environment you are in.** Tray separates development, staging and production behind approval gates, so the version of your automation that touches live customer records is one somebody signed off. Find out early whether you have that sign-off or need to request it.",
        "**Masking happens in the workflow, not after it.** Tray can strip or mask personal and health data as it flows through a workflow. Whether it is switched on for your workspace is an admin's decision, so ask rather than assume.",
        "**Know where the AI steps send your data.** Tray's documentation says its built-in Merlin features run on foundation models hosted on AWS Bedrock from providers including Anthropic and Amazon, that the models do not retain customer data after processing, and that OpenAI powers Merlin Chat and Build as an opt-in sub-processor restricted from training on your data. Admins can disable Merlin features entirely. That is Tray's own account of it, worth confirming against your employer's policy.",
      ],
    },
  ],

  // tray.ai/trust and tray.ai/legal/privacy-policy (last updated 2024-10-08, read live in Chrome) and tray.ai/pricing, read live in Chrome, read on 2026-12-19.
  privacySummary:
    `Tray's trust page says "Tray never trains on your data" and that AI providers do not retain prompts or responses after processing. It says all data is encrypted at rest and in transit, and that log retention can be set from 30 days down to 24 hours or turned off. The pricing page lists a choice of data residency in the US, EU or APAC, and HIPAA, on the Enterprise plan. Tray's privacy policy was last updated on 8 October 2024. In a company workspace, an administrator decides which connectors you may use and can read the logs.`,

  // tray.ai/pricing (plan cards and FAQ), read live in Chrome, read on 2026-12-19.
  planAdvice:
    `Tray's pricing page lists Tray Free, Tray Pro, Tray Team and Tray Enterprise. Tray Free has no time limit and needs no credit card. It comes with a starter credit that is granted once, and when that is used up you buy a top-up or move to Pro. Pro has a published monthly price with usage included each month. Team is bought through sales and adds single sign-on, log streaming and log masking. Enterprise is priced with Tray's team. Tray's FAQ says usage is capped at what you are entitled to, so there is no surprise bill. Start on Tray Free and note how many Tasks your own workflow uses before you pay.`,

  triad: {
    bestAt: [
      "Connecting the systems a company actually runs on — the CRM, the finance system, the HR system, the data warehouse — where the integration has to survive staff turnover and an audit.",
      "Letting several teams build their own automations inside boundaries one central team sets, rather than everyone wiring up their own accounts.",
      "Reshaping messy data mid-flow, without a separate step to do it in.",
    ],
    okayAt: [
      "A single person automating their own work. It will do it, but you are paying for governance machinery you have no use for.",
      "Getting started quickly. Tray Free is minutes away, but the product assumes workspaces, environments and approvals, so a first build takes longer than on a consumer tool.",
    ],
    avoid: [
      "Learning slowly on a credit that never refills. Tray Free's starter credit is granted once, and every test run draws on it.",
      "Assuming the compliance features come with every plan. Tray's pricing page puts single sign-on, log streaming and log masking on Team, and data residency in the US, EU or APAC and HIPAA on Enterprise.",
      "Leaving something important running on Tray Free. The pricing page gives it only 24 hours of history, and when the starter credit is used up nothing more runs until you top up or move to Pro.",
    ],
  },

  starterActions: [
    {
      title:
        "When a deal closes in Salesforce → then create the customer everywhere else it needs to exist",
      whatItDoes:
        "One closed-won record sets off the whole chain: the customer account in the finance system, the onboarding project in Jira, the channel in Slack, the row in the warehouse.",
      whyHere:
        "The account IDs and field mappings this needs live in a **project config** — one place every workflow in the project reads from — instead of being retyped into each step. That is what keeps the build standing the day someone renames a Salesforce field.",
      tweak:
        "Ask what happens on failure before you ask what happens on success — Tray's own first-workflow walkthrough adds error handling as a step of its own.",
    },
    {
      title:
        "When a support email arrives → then read it, look up the account, and route it",
      whatItDoes:
        "The workflow pulls the message, fetches that customer's contract terms from the system of record, has an AI step summarise and classify it, and sends it to the right queue.",
      whyHere:
        "This is where Tray's masking earns its keep: personal and health data can be stripped before it ever reaches the AI step — a control set above the person building the flow rather than inside it.",
    },
    {
      title:
        "Every night at a set time → then pull records, reshape them, and load them somewhere else",
      whatItDoes:
        "A schedule fires, the workflow reads from a database, rearranges the fields into the shape the destination expects, and writes them across.",
      whyHere:
        "Reshaping is the step that breaks most automations. Tray added inline expression queries in September 2026, so a transform can run directly in a step's input field rather than needing a separate transformer step of its own — fewer boxes, and fewer places for a mapping to rot.",
      tweak:
        "Run it by hand against one night's real data and read the execution log for every step before you put it on a schedule.",
    },
    {
      title:
        "When an AI agent needs to touch a real system → then it goes through a governed tool, not the system itself",
      whatItDoes:
        "Instead of handing an agent direct credentials, the agent calls a tool Tray exposes on its behalf, with a rule about which tool, which credential and which data it may reach.",
      whyHere:
        "The agent never holds the credential, and each tool it may call is permissioned separately. Note that Tray's pricing page lists the MCP Gateway on Team and Enterprise, not on Free or Pro, so it is a plan decision, not a switch you flip.",
    },
  ],

  pitfalls: [
    "**Use Tray Free to measure, not just to explore.** Tray's pricing FAQ says it lets you run your own workflows before you buy. Build the automation you actually mean to pay for, run it on realistic volumes, and note how many Tasks it uses.",
    "**Team and Enterprise are sales conversations.** Go in with the shape of your usage already written down (which systems, how many people building, how often things run), or the quote will be built from someone else's assumptions.",
    '**You will probably not be the person who owns the connections.** In most Tray installations an admin creates and holds the credentials, so "connect my Gmail" is a request you file rather than a button you press. Find out who that person is on day one.',
    "**History is shorter than you would guess.** The pricing page lists 24 hours of history on Tray Free, 7 days on Pro, 90 days on Team and 180 days on Enterprise. If your automation fails quietly and nobody looks for three weeks, on the lower plans the evidence is already gone.",
    "**Don't judge it against Zapier on first impressions.** Tray asks more of you up front — expression queries, environments, approvals — and pays it back on the kind of integration that has to survive an audit. On a two-app automation that trade is simply a bad deal.",
  ],

  whereToNext: [
    { label: "Workflow & Automation", categorySlug: "workflow-automation" },
    { label: "AI Plugins for Business Software", categorySlug: "ai-plugins-business-software" },
    { label: "Sales, Marketing & SEO", categorySlug: "sales-marketing-seo-ai" },
  ],
};
