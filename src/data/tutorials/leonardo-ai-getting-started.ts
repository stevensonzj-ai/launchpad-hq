import type { PlatformTutorialData } from "./types";

export const leonardoAiTutorial: PlatformTutorialData = {
  slug: "leonardo-ai-getting-started",
  platformSlug: "leonardo-ai",
  title: "Getting Started with Leonardo.Ai",
  tagline:
    "An image generator with a free allowance that refills every day — built for characters, worlds and concept art.",
  archetype: "prompts",
  lastReviewedAt: "2026-09-07",
  changelogUrl:
    "https://intercom.help/leonardo-ai/en/collections/5295455-feature-releases",
  accessTier: "FREE",

  howItWorks:
    "You type a description of the picture you want — that description is a **prompt**, the message you type — and Leonardo draws it in seconds. You look at what came back, change a few words, and go again, each attempt spending from a balance on screen.",

  // intercom.help/leonardo-ai/en/articles/8942360-how-to-generate-images-with-leonardo-ai and app.leonardo.ai/auth/login, live in Chrome, read on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to app.leonardo.ai and sign up with Canva, Apple, Google, Microsoft or an email address.",
      "On the home page, click the prompt box, type one plain sentence describing a picture, and click Generate. Leonardo picks the model for you.",
      "Before you make anything you care about, find the Private Mode switch on the generation page and check which way it is set.",
      "Read the token cost on the Generate button. Leonardo shows it there before you commit.",
      "Hover over an image you like to download, upscale or edit it. Everything you make is also kept in your Library.",
    ],
    sourceUrl: "https://intercom.help/leonardo-ai/en/articles/8942360-how-to-generate-images-with-leonardo-ai",
  },

  whatItIs: [
    "A browser tool at `app.leonardo.ai` — nothing to install, no card to start.",
    "The free plan is why beginners land here: a daily allowance of credits (Leonardo calls them tokens), with a standard image among the cheapest things to make. Midjourney has no free tier. Leonardo's allowance refills every day.",
    "It leans toward game art and character work, and the controls show it — reference-image slots, character consistency, trainable styles. There are also **Blueprints**: prebuilt setups where you fill in a field or two instead of writing a prompt.",
  ],

  beforeYouStart: [
    "You need an email address and a browser, plus a reference image if you already have a character in mind.",
    "**Free credits reset every 24 hours and do not carry over**, so you cannot save up for something big. Paid plans swap that for a monthly allowance that banks what you don't spend. Costs vary by feature and are shown before you commit.",
    "Learning costs nothing. What pushes people to pay is choice of model, ownership and video. Leonardo's help centre says free daily tokens work only with its Auto Image and Auto Video settings, and other models need paid tokens. Paid plans for one person are Essential, Premium and Ultimate, cheaper billed annually; current prices are on its Launchpad page.",
    "First step: sign up, open the image generator, type one plain sentence describing a scene, and generate. Don't touch a setting yet.",
  ],

  security: [
    {
      kind: "text",
      text: "Understand this before your first generation: Leonardo has a Private Mode switch on the generation page, and what you leave public is treated very differently from what you keep private. Its help centre, read on 20 December 2026, says anyone can generate privately, including free users, and that Private Mode is on at the start of each session. Its pricing page on the same day still lists the Free plan's creations as Public and private generations as a paid feature. Until the two agree, check the switch yourself before every session.",
    },
    {
      kind: "list",
      label: "What that means in practice",
      items: [
        "Anything left public can be seen and used by other users, can show up in search engines, and can be used by Leonardo to train its AI models. Making it private later stops new use but does not undo what already happened.",
        "Reference images you upload are content submitted to the service — treat other people's work with public-site caution.",
        "Ownership depends on tokens, not on privacy. Leonardo's pricing FAQ says an image made with only free daily tokens, and no paid subscription, is owned by Leonardo, and you get a licence to use it, including commercially.",
        "The same FAQ says an image made with any paid tokens, or while you have an active paid subscription, is yours.",
      ],
    },
  ],

  // leonardo.ai/privacy-policy (Last updated: 4 December 2026), help article 8044029-private-public-images and leonardo.ai/pricing, live in Chrome, read on 2026-12-20.
  privacySummary:
    `Leonardo is a Canva brand. Its privacy policy, last updated 4 December 2026, says it may use your content to train its models, that private content is not used for model training, and that you should set content to private if you do not want it used for machine learning. Its help centre says public content can be seen and used by other users, indexed by search engines and used to train AI models, and that making it private later does not undo what already happened. The help centre says anyone can generate privately, free users included, while the pricing page still lists the Free plan's creations as public. Until the two agree, check the Private Mode switch every session.`,

  // leonardo.ai/pricing (plan cards, comparison table and FAQ) and help article 8942360, live in Chrome, read on 2026-12-20.
  planAdvice:
    `Stay on Free while you learn to prompt: the daily tokens refill, and the help centre says they work with the Auto Image and Auto Video settings only. Pay when you need to choose a specific model, own what you make, or make video regularly. The paid plans for one person are Essential, Premium and Ultimate. Each has a monthly token allowance, and unused tokens roll into a bank with a cap. The pricing page lists relaxed-pace unlimited image generation from Premium and relaxed-pace video on Ultimate, for selected models only. Start at Essential and move up only if you keep running out.`,

  triad: {
    bestAt: [
      "Characters, creatures and concept art — what the platform was built around",
      "Stylised illustration, fantasy and sci-fi, painterly game-art looks",
      "Cheap, high-volume iteration without watching a meter",
      "Getting a usable result with no prompt-writing skill, via Blueprints",
    ],
    okayAt: [
      "Photorealistic product shots — good, not always best in class",
      "Readable text in an image — newer models are far better, but check every character",
      "Short video clips from a still — capable, but expensive on a free allowance",
    ],
    avoid: [
      "Confidential or client work with Private Mode off — public images can be seen, reused and trained on",
      "Expecting to own what you make on free tokens: Leonardo owns those images and licenses them to you",
      "Video on the free daily refill; one clip can swallow the lot",
      "Layout-critical design — logos, exact typography, brand fonts",
    ],
  },

  starterActions: [
    {
      title: "Generate one image with no settings touched",
      prompt:
        "A weathered brass diving helmet on a wooden dock at sunrise, salt crust on the metal, background softly out of focus, low warm light from one side",
      whyHere:
        "Leonardo picks a **model** — the AI \"brain\" doing the drawing — when you don't, so you get a competent result before you know what a model is. A plain image costs very little of a daily allowance that refills, so you can run it dozens of times for nothing.",
      tweak:
        "Change only the last clause — swap the warm side light for flat overcast light. One variable at a time is how you learn which words do work.",
    },
    {
      title: "Run a Blueprint instead of writing a prompt",
      whatItDoes:
        "Opens a Blueprint, fills in the one or two fields it asks for, checks the credit cost it shows, and generates.",
      whyHere:
        "Blueprints are Leonardo's answer to the blank prompt box, and each shows its credit cost before you generate — which matters here, because some cost more than a free user's whole daily allowance.",
    },
    {
      title: "Make a character concept sheet",
      prompt:
        "Character concept sheet for a swamp ranger, front view and side view, muted green leather armour, oversized canvas satchel, weathered boots, flat neutral grey background, painted concept art style",
      whyHere:
        "This is the work Leonardo was shaped around: its models are built and sold for game and concept art rather than photography, which is why the concept-sheet convention — several views, neutral background, painted finish — is the thing to ask it for.",
    },
    {
      title: "Hold one character steady across several images",
      whatItDoes:
        "Uploads a picture of your character into the character-reference slot in the generation panel, then generates new scenes with the reference in place.",
      whyHere:
        "Character reference sits in the generation panel as a plain image upload, not behind prompt syntax you must memorise. That is what turns a pile of nice pictures into a set.",
    },
  ],

  pitfalls: [
    "**Check Private Mode before you generate.** Public images can be viewed and used by other users and used to train Leonardo's models. The older advice that free content feeds model training now applies, by the help centre's account, only to what you leave public.",
    "**Free credits don't roll over.** Unused ones vanish at reset, so a little most days beats planning a marathon.",
    "**Costs vary enormously by feature.** A plain image costs very little; video and heavy workflows many times that. Read the number first.",
    "**Much of the advice online points at legacy features.** Alchemy, PhotoReal and Elements still work but are no longer core — if a guide leads with those, check its date.",
  ],

  whereToNext: [
    {
      label: "Compare it with other image tools",
      categorySlug: "image-generation-editing",
    },
    {
      label: "Turn your images into motion",
      categorySlug: "video-creation-editing",
    },
  ],
};
