import type { PlatformTutorialData } from "./types";

export const copyAiTutorial: PlatformTutorialData = {
  slug: "copy-ai-getting-started",
  platformSlug: "copy-ai",
  title: "Getting Started with Copy.ai",
  tagline:
    "An AI writing assistant for marketing copy — ads, emails, social posts, and blog drafts from a prompt or a template.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-14",
  changelogUrl: "https://www.copy.ai/blog",
  accessTier: "FREE",

  howItWorks:
    "You either pick a template — fill in a product and an audience, get several variations back — or chat with it like a general assistant to draft and refine. Either way you read what comes back, ask for another pass or a different angle, and then edit the result yourself before it goes anywhere.",

  // Copy.ai help centre (now at support.fullcast.com/copy-ai), Getting Started With Chat and Pricing articles, plus login.copy.ai. Read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to copy.ai and sign up or log in. The login page offers email, Google or Microsoft. Copy.ai's help centre says there is no longer a free plan, so expect to choose a paid plan.",
      "Inside your Teamspace (Copy.ai's name for your workspace), click the + button in the left bar or New chat on the home page. This opens a chat project, which keeps that conversation's history.",
      "Name the project at the top left so you can find it again under Projects.",
      "Pick a language model from the dropdown at the top right, or leave the default. You can change it during the conversation.",
      "Type your request and press Enter. To start from a ready-made request, click Prompts at the bottom left.",
      "Read the draft, ask for another pass, then edit it yourself before you use it anywhere.",
    ],
    sourceUrl: "https://support.fullcast.com/copy-ai/docs/getting-started-with-chat",
  },

  whatItIs: [
    "Copy.ai is an **AI writing tool** built for marketing content. At its core is a chat interface plus a big library of **templates** — ad copy, email subject lines, social captions, product descriptions, blog outlines — and a **Brand Voice** feature that learns your style. (It's since grown into a broader \"go-to-market\" platform with multi-step workflows, but for getting started, it's the chat-and-templates writing assistant.) It runs on **multiple underlying AI models**, which you can switch between depending on the task, and is aimed at marketers, small businesses, and creators who produce a lot of short-form copy.",
  ],

  beforeYouStart: [
    "Copy.ai's public pricing page (copy.ai/prices, read 2026-12-20) lists no free plan, and its help centre says the free plan was retired. The self-serve plan is called Chat, cheaper billed annually; the pricing page also lists larger plans such as Growth, while the help centre lists an Agents plan instead. Treat any claim of a free word allowance elsewhere as stale.",
    "It writes text only — no images, no publishing/scheduling — so it's one piece of a content stack, not the whole thing.",
    "Go in expecting to **edit** everything it produces; the getting-started skill is prompting well and then rewriting, not publishing raw output.",
  ],

  security: [
    {
      kind: "text",
      text: "On data, Copy.ai's help centre says Chat uses its AI models **without any of your data being used to train those models**, and that the company is SOC 2 Type 2 compliant. Its privacy notice (last updated November 27, 2023) does not mention model training either way.",
    },
    {
      kind: "list",
      label: "The real caution is the output, not the data",
      items: [
        "AI copy can be **generic, off-tone, or factually wrong** — and long-form drafts especially can read as obviously AI-written. **Edit and fact-check everything** before it goes out.",
        "Generated text can sometimes echo published material closely enough to **trip a plagiarism checker** — run originality checks on anything you'll publish under your name.",
        "As with any AI writing, a purely AI-generated piece may not be copyrightable — your edits and creative direction are what make it yours.",
      ],
    },
    {
      kind: "text",
      text: "Don't paste confidential client data, unreleased plans, or personal information into prompts you don't have the rights to use — good practice with any cloud AI tool.",
    },
  ],

  // Copy.ai help centre (Chat article and Getting Started With Chat), privacy notice dated November 27, 2023. Read live on 2026-12-20.
  privacySummary:
    `Copy.ai's help centre says Chat uses outside AI models "without any of your data being used to train those models" and that the company is SOC 2 Type 2 compliant. Its privacy notice, last updated November 27, 2023, says nothing either way about model training, and says data is stored in the US and the EU. A file you attach in Chat is saved to your Teamspace's Infobase, where the AI can draw on it in later chats as well, so attach only what the whole workspace should be able to use.`,

  // copy.ai/prices, help centre Pricing article, terms dated October 12th 2023. Read live on 2026-12-20.
  planAdvice:
    `There is no free plan to try it on: Copy.ai's help centre says the free plan was retired. The self-serve plan on copy.ai/prices is called Chat, sold monthly or annually with a handful of seats. The help centre also lists an Agents plan that adds workflow credits. Larger plans appear on the pricing page, and some of them go through sales. For short marketing drafts, Chat is the one to look at, and monthly billing is the safer first step: the terms (last updated October 12th 2023) allow a refund only within five calendar days of the first purchase.`,

  triad: {
    bestAt: [
      "Fast first drafts of short marketing copy — ads, emails, captions",
      "Beating the blank page and generating lots of variations to pick from",
      "Keeping a consistent brand voice across channels once it's trained",
      "Non-writers producing usable marketing content quickly",
    ],
    okayAt: [
      "Long-form articles (drafts can feel generic; need real editing)",
      "Factual accuracy (it can confidently state wrong things — verify)",
      "Originality out of the box (check for plagiarism on published work)",
    ],
    avoid: [
      "Publishing first-draft output without editing and fact-checking",
      "Treating it as a research source (it isn't grounded — verify claims)",
      "Pasting confidential or client-owned material into prompts",
    ],
  },

  starterActions: [
    {
      title: "Generate ad variations",
      prompt:
        "Write 5 short Facebook ad captions for a local yoga studio's beginner class. Warm, welcoming tone, each under 25 words, with a clear call to action.",
      whyHere:
        "Short-form marketing copy in volume is exactly what Copy.ai is fastest and most useful at.",
      tweak: "Swap in your own product and audience; generate, then pick the one closest and rewrite it.",
    },
    {
      title: "Train your brand voice",
      whatItDoes:
        "Paste a few samples of your existing writing so Copy.ai learns your tone, then have it draft in that voice.",
      whyHere:
        "Brand Voice is what stops the output sounding like generic AISpeak — it's the feature worth setting up early.",
      tweak: "Feed it your best-written examples, not your quickest ones.",
    },
    {
      title: "Draft, then edit hard",
      prompt:
        "Write a 150-word intro for a blog post about saving time with meal prep, friendly and practical.",
      whyHere: "Shows the real workflow — a fast draft you then cut, correct, and make human.",
      tweak: "After it drafts, ask it to \"make it more specific and less generic,\" then do a human pass.",
    },
  ],

  pitfalls: [
    "**It's a draft engine, not a publish button.** Edit and fact-check everything; raw output reads as AI-written.",
    "**Watch for accidental plagiarism.** Run originality checks on anything you'll publish under your name.",
    "**Pricing has been restructured and ranges widely.** Confirm the current individual writing tier before you assume a number.",
  ],

  whereToNext: [
    { label: "Text & Conversational AI", categorySlug: "text-conversational-ai" },
    { label: "Workflow & Automation", categorySlug: "workflow-automation" },
  ],
};
