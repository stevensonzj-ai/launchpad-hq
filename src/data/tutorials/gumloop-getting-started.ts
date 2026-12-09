import type { PlatformTutorialData } from "./types";

export const gumloopTutorial: PlatformTutorialData = {
  slug: "gumloop-getting-started",
  platformSlug: "gumloop",
  title: "Getting Started with Gumloop",
  tagline:
    "Build AI agents that work across your apps — you describe the job, connect the accounts, and check the result.",
  archetype: "recipes",
  lastReviewedAt: "2026-12-09",
  changelogUrl: "https://www.gumloop.com/changelog",
  accessTier: "PREMIUM",

  // Gumloop's docs now call it "an AI agent platform"; its pricing page lists
  // "Workflows (Legacy)". Read on docs.gumloop.com and gumloop.com/pricing on 2026-12-09.
  howItWorks: `You create an **agent** — an AI helper with a job description. You say what it should take care of, connect the apps it needs, such as Gmail or Slack, then give it tasks in a chat. It picks which app to use, does the work, and shows you the result.`,

  // Steps follow docs.gumloop.com/core-concepts/agents, read on 2026-12-09.
  firstSteps: {
    steps: [
      "Sign up at gumloop.com and start the Pro trial. It needs a card.",
      "Select **Create Agent**. Under \"What should this agent take care of?\", describe one job in a sentence, or pick a template.",
      "In the agent's settings, add two or three **Connectors**: the apps you would open to do this job by hand.",
      "Give it one real task in the chat and read what it did at each step.",
      "When a run goes well, ask the agent to update its instructions so it always works that way, then press **Save**.",
    ],
    sourceUrl: "https://docs.gumloop.com/core-concepts/agents",
  },

  whatItIs: [
    "An AI agent platform. You connect your accounts once — Gmail, Slack, Drive, a CRM and many others — then build agents that use those apps to do a job while you do something else.",
    "An agent is more than a chat window. It has written **instructions**, a set of **connectors** (the apps it may use), optional **skills** (saved know-how for a specific kind of work) and **triggers** that start it on a schedule or when something happens in an app. You can talk to it on the web, in Slack, or by emailing its own address.",
    `Gumloop began as a drag-and-drop workflow builder, and its pricing page now lists workflows as "Legacy". If you have read older reviews about dragging boxes onto a canvas, that is the earlier product. For plain "when this, then that" plumbing, Zapier is still easier and has a free plan.`,
  ],

  beforeYouStart: [
    "**There is no free plan.** The pricing page lists Pro and Enterprise, plus a 14-day Pro trial. Gumloop's help pages say the trial needs a card and rolls into a paid Pro subscription when it ends unless you cancel first. Current prices are on its Launchpad page.",
    "So the real question is what the trial can show you. Bring one job worth handing over — a weekly report you assemble by hand, a pile of invoices to read — and start from a template rather than a blank agent.",
    "You pay in **credits**, the platform's unit of spend. Gumloop's docs say agents use credits for the AI model, for each tool they call, for compute time and for an orchestration fee. A long chat costs more than a short one, because the agent re-reads the conversation each time. You can open any task and see its credit breakdown.",
  ],

  security: [
    {
      kind: "text",
      text: "Building the agent is the half you can see. The half you can't is the standing permission that runs it: connect your Gmail or Drive and the agent can open, read and write in that account on a schedule, at three in the morning, without asking you again.",
    },
    {
      kind: "list",
      label: "Sensible habits when connecting accounts",
      items: [
        "Use **Tool Management** to set risky tools, such as sending or deleting, to \"Ask each time\" so the agent checks with you first.",
        "Connect only the two or three apps the job needs, and point early agents at one test folder or label, not your whole inbox.",
        "Every few months, disconnect apps no live agent uses.",
      ],
    },
    {
      kind: "text",
      text: "What you give an agent goes out to third-party AI providers to be processed. Gumloop's own training rule depends on your tier, not on whether you pay. Section 21 of its privacy policy (effective 10/07/2026) says it may use content from the **self-serve tier** — which it defines as the Pro plan, Pro trials and free accounts — to develop, train and improve its AI models; Enterprise content is not used unless the customer asks in writing. The policy gives self-serve users no opt-out. Separately, Gumloop says OpenAI and Anthropic have agreed not to train on data sent through it. So on Pro, assume what you give an agent can feed Gumloop's models, and keep confidential material out unless you are on Enterprise.",
    },
  ],

  // Read on gumloop.com/privacy-policy (sections 2 and 21) on 2026-12-09.
  privacySummary:
    `On the Pro plan and on trials, Gumloop's privacy policy says it may use your content to train its own AI models, with no opt-out. Only Enterprise content is excluded. Gumloop says OpenAI and Anthropic do not train on data sent through it. Keep confidential documents out unless you are on Enterprise.`,

  // Read on gumloop.com/pricing and the cancel-plan help page on 2026-12-09.
  planAdvice:
    `There is no free plan, so start with the Pro trial and one real job. The trial needs a card and becomes a paid Pro subscription unless you cancel before it ends. Enterprise is for organisations that need their content kept out of AI training and want a contract.`,

  triad: {
    bestAt: [
      "Jobs that span several apps — look something up in one, write it up, send it through another",
      "Reading a batch of documents — PDFs, contracts, invoices — and pulling the same fields from each",
      "Recurring research and reporting: gather, condense, deliver on a schedule",
    ],
    okayAt: [
      "Plain two-step plumbing with no thinking in the middle — more tool than you need",
      "Predictable cost: a task's credits depend on the model, the tools it calls and how long the chat runs",
      "Being learned from a blank agent rather than a template",
    ],
    avoid: [
      "Free-forever tinkering — there is no free plan, only a trial that needs a card",
      "Letting an agent send, delete or overwrite without \"Ask each time\" switched on while you are still learning how it behaves",
      "Confidential material on a Pro or trial account — Gumloop's policy lets it train its own models on self-serve content; only Enterprise is excluded",
    ],
  },

  starterActions: [
    {
      title: "A report agent: ask a question, get the answer by email",
      whatItDoes:
        "Connect the app that holds your data and your email. Ask in chat for a summary, then ask for it as a report sent to you. The agent chooses the tools and does both steps.",
      whyHere:
        "This is the example Gumloop's own first-agent lesson uses, and it shows the core idea: one request, several apps, no steps for you to wire together.",
      tweak: "Add a line to its instructions about tone and length so every report comes back the same shape.",
    },
    {
      title: "An inbox agent: forward it an invoice, get the totals in a spreadsheet",
      whatItDoes:
        "Each agent has its own email address. Forward a PDF invoice to it and it reads the attachment, pulls supplier, date and amount, and adds a row to your sheet.",
      whyHere:
        "Reading a document and filing what it says is where an AI step earns its cost, and email is the easiest way to hand it work.",
      tweak: "Tell it to flag anything over a threshold in Slack instead of filing it silently.",
    },
    {
      title: "A scheduled agent: the weekly round-up you assemble by hand",
      whatItDoes:
        "Add a **Scheduled Trigger** so the agent runs every week, gathers what changed across your connected apps, and posts a short summary where your team will see it.",
      whyHere:
        "Triggers turn a chat helper into something that works while you are away, which is the reason to pay for this kind of tool.",
      tweak: "Run it by hand a few times first and check the credits each run used.",
    },
  ],

  pitfalls: [
    "**Credits go on the thinking, the tools and the length of the chat.** Run one task, open its credit breakdown, then multiply before you schedule it.",
    "**The trial becomes a subscription.** It needs a card and rolls into paid Pro unless you cancel first. Set a reminder on day one.",
    "**Test on a single item before you add a trigger.** An agent on a schedule doesn't make one mistake, it makes the same one every run.",
    "**Don't start from a blank agent.** Open a template, run it, change it — most people who bounce off this kind of tool bounced off an empty screen.",
  ],

  whereToNext: [
    { label: "More ways to connect your apps together", categorySlug: "workflow-automation" },
    { label: "Tools built for documents and PDFs", categorySlug: "document-pdf-processing" },
  ],
};
