import type { PlatformTutorialData } from "./types";

export const openaiApiTutorial: PlatformTutorialData = {
  slug: "openai-api-getting-started",
  platformSlug: "openai-api",
  title: "Getting Started with the OpenAI API",
  tagline:
    "The developer doorway to OpenAI's models — build your own apps on the same AI behind ChatGPT, billed by usage.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-11-26",
  changelogUrl: "https://developers.openai.com/api/docs/changelog",
  accessTier: "PREMIUM",

  howItWorks:
    "You create an account, generate an **API key** (a secret credential that identifies your account), and your code sends a request to OpenAI's servers with that key attached. The model's response comes back to your program, which does whatever you wrote it to do with it. You adjust the request and send it again.",

  // developers.openai.com/api/docs/quickstart read on 2026-12-18.
  firstSteps: {
    steps: [
      "Sign in at platform.openai.com and open the API keys page. OpenAI asks you to verify a phone number before you can create a key.",
      "Create an API key and save it as an environment variable called OPENAI_API_KEY.",
      "Check that your account has credits. The quickstart says eligible ChatGPT subscribers can claim API credits, and that otherwise you add paid credits.",
      "Install OpenAI's SDK for your language.",
      "Run the quickstart's first request and read the reply.",
    ],
    sourceUrl: "https://developers.openai.com/api/docs/quickstart",
  },

  whatItIs: [
    "The OpenAI API is how **developers build their own software** on OpenAI's models (text, images, speech-to-text, text-to-speech, embeddings) — the same underlying models as ChatGPT, but called from your own code instead of a chat window. It's for people writing applications: a chatbot, a summarizer, a coding tool. It is **not** the ChatGPT app, and a ChatGPT subscription does **not** include API access — they're separate products with separate billing.",
  ],

  beforeYouStart: [
    "**There's no real free tier for building.** OpenAI's quickstart, read on 18 December 2026, mentions no free starting credit for new accounts. It says eligible ChatGPT subscribers can claim API credits and that otherwise you add paid credits. From there it's pay-as-you-go, billed **per token** — for the text going in and the text coming out, at a per-model rate, with output usually costing more than input. (There's a fringe \"free daily tokens in exchange for sharing your traffic for training\" program — skip it for anything real; see security.)",
    "**Set a hard spend limit in the billing dashboard before your first project.** Agent-style or high-volume usage can run up a bill fast; a monthly cap is your safety net.",
    "You'll write (or paste) a little code to make your first call — this page assumes you're comfortable with that. If you're not coding yet, start with the ChatGPT app instead.",
  ],

  security: [
    {
      kind: "list",
      label: "Your API key is a password — treat it like one",
      items: [
        "Anyone with your key can spend your money. **Never** commit it to a public repo, paste it into a webpage, or share it in a screenshot.",
        "Store it in an environment variable or a secrets manager, not in your code.",
        "If a key leaks, revoke it immediately in the dashboard and issue a new one.",
      ],
    },
    {
      kind: "text",
      text: "The important data point most beginners get wrong: **standard API traffic is NOT used to train OpenAI's models by default** (unlike the consumer free ChatGPT). The one exception is the opt-in \"free tokens for data-sharing\" program — that route **does** use your inputs and outputs for training, so don't use it for anything sensitive or proprietary.",
    },
    {
      kind: "text",
      text: "You are responsible for what your app produces and for the data you send. Don't send other people's personal or confidential information through the API without the right to do so, and add your own checks on model output before showing it to users.",
    },
    {
      kind: "text",
      text: "A healthcare model configuration does not by itself let you send patient data. OpenAI's help article says these configurations are available to API organisations, that you do not need a ChatGPT for Healthcare workspace to call one, and that processing protected health information requires an applicable Business Associate Agreement.",
    },
  ],

  // OpenAI platform docs page on your data read on 2026-12-18.
  privacySummary:
    `OpenAI's data page says what you send through the API is not used to train its models unless you opt in. It says logs kept to check for abuse can be held for up to 30 days. Keeping nothing at all, which OpenAI calls zero data retention, needs OpenAI's approval and is not a setting you can switch on yourself.`,

  // developers.openai.com/api/docs/quickstart read on 2026-12-18.
  planAdvice:
    `API use is billed to your organization and is separate from any ChatGPT subscription, so paying for ChatGPT does not cover it. The quickstart says eligible ChatGPT subscribers can claim some API credits, so look for that before you pay. Otherwise add a small amount of credit and set a monthly spending limit before your first project.`,

  triad: {
    bestAt: [
      "Building custom apps on OpenAI's models from your own code",
      "Access to a broad toolkit in one place — text, images, speech, embeddings",
      "High-volume or automated tasks where a chat window won't scale",
      "Fine-grained cost control by routing simple work to cheaper models",
    ],
    okayAt: [
      "Predictable flat cost (it's usage-based, so bills vary with traffic)",
      "Beginners who don't code (the ChatGPT app is the better entry point)",
      "A ready-made interface (you build the UI; the API is just the engine)",
    ],
    avoid: [
      "Exposing your API key anywhere public",
      "Running with no spend limit set",
      "The 'free tokens' data-sharing route for anything sensitive",
    ],
  },

  starterActions: [
    {
      title: "Create a key and set a budget",
      whatItDoes:
        "Sign up, generate an API key, and set a monthly hard spend limit in the billing dashboard before you write any code.",
      whyHere: "The budget cap is the single thing that prevents a surprise bill; do it first.",
      tweak: "Also set a lower \"soft\" alert so you get an email before you hit the ceiling.",
    },
    {
      title: "Store the key safely",
      whatItDoes:
        "Put your key in an environment variable (not in your code), so it never ends up in a repo or a screenshot.",
      whyHere: "A leaked key is someone spending your money; this is the habit that prevents it.",
      tweak: "Using GitHub? Add your env file to `.gitignore` immediately.",
    },
    {
      title: "Pick a cheap model to start",
      whatItDoes:
        "For learning and testing, choose one of OpenAI's smaller, low-cost models rather than the flagship — it's plenty for a first project and keeps costs near zero.",
      whyHere:
        "Most simple tasks don't need the most expensive model; starting cheap builds good cost instincts.",
      tweak: "Move up to a bigger model only when a task actually needs it.",
    },
    {
      title: "Your first call",
      prompt:
        "Send a request that asks the model to summarize a short paragraph of text into one sentence, and print the response.",
      whyHere:
        "A single round-trip shows the whole loop — key, request, tokens billed, response — with almost no cost.",
      tweak: "Swap the summarize task for something from a project you have in mind.",
    },
  ],

  pitfalls: [
    "**The API and ChatGPT are separate products.** Your ChatGPT Plus subscription does not include API usage; the API is billed on its own.",
    "**No spend limit = a real risk.** Agent loops and high volume can rack up charges quickly; set a hard cap first.",
    "**\"Free\" here has a catch.** The only ongoing free route trades your data for model training — fine for throwaway tests, wrong for anything sensitive.",
  ],

  whereToNext: [
    { label: "AI APIs & Developer Services", categorySlug: "ai-apis-developer-services" },
    { label: "AI Coding & Development", categorySlug: "ai-coding-development" },
  ],
};
