import type { PlatformTutorialData } from "./types";

export const anthropicApiTutorial: PlatformTutorialData = {
  slug: "anthropic-api-getting-started",
  platformSlug: "anthropic-api",
  title: "Getting Started with the Anthropic API",
  tagline: `The same models as the chat assistant, billed per token — and under a contract with the opposite privacy default.`,
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://platform.claude.com/docs",
  accessTier: "PREMIUM",

  howItWorks:
    `Your own code sends text to Anthropic's models and gets a response back, instead of you typing into a chat window. You create an account on the developer console, generate a key, and your program sends requests with that key attached. You read what comes back, change the request, and send it again.`,

  // platform.claude.com/docs/en/get-started read on 2026-12-18.
  firstSteps: {
    steps: [
      "Go to platform.claude.com and create a Claude Console account. It is separate from a Claude chat subscription.",
      "Choose how to sign in from your code. Anthropic's guide recommends its command-line tool for work on your own computer: install it and run ant auth login, which opens your browser.",
      "Or create an API key in the Console and save it as an environment variable called ANTHROPIC_API_KEY.",
      "Run the first example from the guide. It sends one message and prints the reply.",
    ],
    sourceUrl: "https://platform.claude.com/docs/en/get-started",
  },

  whatItIs: [
    `A pay-per-use interface to the same model family behind the Claude chat assistant.`,
    `Aimed at people building something — a tool, a script, a product feature — rather than at people who want to chat.`,
    `Billed by usage with no subscription floor, which means near-zero cost while you experiment and real cost at volume.`,
    `Governed by **commercial terms**, which have a different and stricter privacy default than the consumer chat product.`,
  ],

  beforeYouStart: [
    `You need to write or run code. There is no interface here — the console has a testing workbench, but the product is the endpoint.`,
    `Pricing is per million tokens and differs sharply by model: the largest models cost many times what the smallest do, and the text a model writes back costs more than the text you send it. Anthropic's pricing page lists the current rate for each model, including older ones.`,
    `Batch processing halves the cost in both directions for work that does not need an immediate answer. If your job can wait, this is the single largest saving available.`,
    `Set a spending limit in the console before your first real run. Runaway loops are the most common way beginners get an unpleasant bill.`,
  ],

  gettingSetUpSafely: {
    officialSource: "Anthropic developer documentation",
    vendorDocsUrl: "https://platform.claude.com/docs",
    body: [
      `Create an account on the developer console — this is separate from any chat subscription you may already pay for, and one does not include the other.`,
      `Generate an API key and **treat it like a password**. Anyone holding it can spend your money.`,
      `Store the key in an environment variable, never inside your code. Keys committed to a public repository are found and abused within minutes.`,
      `Set an organisation spend limit before writing anything that runs in a loop.`,
      `Start with the cheapest model that could plausibly work. Moving up is easy; discovering you overpaid for a month is not.`,
    ],
  },

  security: [
    {
      kind: "text",
      text: `This is the same company as the Claude chat assistant and **the default is reversed**. API traffic falls under commercial terms, which means it is not used to train models by default, and inputs and outputs are deleted from backend systems within about thirty days. The consumer chat product trains on personal-plan conversations unless you opt out; the API does not train on them at all.`,
    },
    {
      kind: "list",
      label: "Practical implications",
      items: [
        `Routing work through the API rather than a personal chat account changes the contract you are operating under, not just the interface.`,
        `Submitting feedback is the material exception to the no-training baseline — feedback you send can be retained and used.`,
        `Zero-retention arrangements exist for qualifying organisations, but they are arranged through sales rather than switched on in a dashboard.`,
        `Content flagged for policy violations is retained longer regardless of your configuration.`,
      ],
    },
    {
      kind: "text",
      text: `The transferable lesson: **which door you walk through determines which contract you are under.** Two interfaces to the same underlying model can have opposite data defaults, and neither one advertises this at the moment you paste something sensitive.`,
    },
  ],

  // Anthropic privacy center articles on API data retention and training, and its zero data retention docs, read on 2026-12-18.
  privacySummary:
    `Anthropic's privacy pages say API inputs and outputs are deleted within 30 days by default and are never used to train models without your express permission. The stated exceptions are files you upload to keep, content flagged for breaking the usage policy, which can be held for up to two years, and feedback you choose to send. Zero data retention is arranged through Anthropic's sales team, not a setting.`,

  // Anthropic help article on API billing and prepaid credits read on 2026-12-18.
  planAdvice:
    `There are no plans to choose between. Anthropic's billing help says you buy credits in advance, calls stop when they run out, and purchased credits expire a year after purchase and cannot be refunded. Some Claude Max, Ultra, and Team plans include monthly API credits. Buy a small amount first, and leave auto-reload off on the Billing page until you know your usual spend.`,

  triad: {
    bestAt: [
      `Building the same operation into a repeatable pipeline`,
      `Processing many items in bulk, especially where batch pricing applies`,
      `Embedding assistant behaviour inside a product you are building`,
      `Work where a stricter data contract is a requirement rather than a preference`,
    ],
    okayAt: [
      `One-off tasks, where the chat interface is faster and cheaper`,
      `Cost prediction, which is straightforward per call and surprising in aggregate`,
    ],
    avoid: [
      `Casual use — a subscription is cheaper for conversation`,
      `Any project without a spending cap configured`,
      `Shipping a key in client-side code, ever`,
    ],
  },

  starterActions: [
    {
      title: "Make one call from the console before writing any code",
      whatItDoes:
        "Uses the console's testing workbench to send one message to a model and read the reply, with no program involved.",
      whyHere: `Confirms your key, your account, and your billing work, without a debugging session in the way.`,
      tweak: `Send something deliberately trivial. You are testing the plumbing, not the model.`,
    },
    {
      title: "Price your actual job before you build it",
      whatItDoes: `Runs one representative item, then multiplies by your real volume.`,
      whyHere: `Per-call costs look negligible and per-month costs frequently do not. Do this arithmetic while it is still cheap to change your mind.`,
      tweak: `Price it against the cheapest model too. The difference is often larger than the quality gap.`,
    },
    {
      title: "Move a bulk job to batch processing",
      whatItDoes:
        "Submits a set of requests together for processing later at half the per-token rate, instead of sending each one and waiting for its answer.",
      whyHere: `Half price in both directions is the biggest lever available, and it costs nothing but patience.`,
      tweak: `If you find yourself waiting on results interactively, the job was not a batch job.`,
    },
    {
      title: "Put the key in an environment variable on day one",
      whatItDoes:
        "Stores the key in your system's settings, where your program reads it at run time, so it never appears in the code itself.",
      whyHere: `Every leaked-key story starts with "I was going to fix that later".`,
      tweak: `Add the environment file to your ignore list in the same commit, not the next one.`,
    },
  ],

  pitfalls: [
    `**A chat subscription does not include API credit.** They are separate products with separate billing. Paying for one buys you nothing on the other.`,
    `**Check the current rate for your exact model.** Prices differ between models and model generations, and Anthropic has changed announced pricing before, so read the pricing page for the exact model name you put in your code rather than budgeting from memory.`,
    `**Loops are how people get surprised bills.** A retry that does not stop, or a batch larger than you thought, runs up cost quickly. Set the spend limit first, not after.`,
    `**Keys in public repositories are found within minutes.** Automated scanners watch for them continuously. Environment variables are not a best practice here, they are the minimum.`,
    `**The most capable model is rarely the right first choice.** Start cheap and move up only when a specific failure justifies it. The price gap between tiers is far larger than the quality gap for most tasks.`,
  ],

  whereToNext: [
    { label: "Other developer APIs", categorySlug: "ai-apis-developer-services" },
    { label: "Run models locally instead", categorySlug: "local-open-source-ai" },
  ],
};
