import type { PlatformTutorialData } from "./types";

export const nanoBananaTutorial: PlatformTutorialData = {
  slug: "nano-banana-getting-started",
  platformSlug: "nano-banana",
  title: "Getting Started with Nano Banana (formerly Google Imagen)",
  tagline:
    "Google's image generator, which replaced Imagen — here's where it actually lives, and what you get without paying.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://gemini.google/release-notes/",
  accessTier: "FREE",

  howItWorks:
    "You open Google's Gemini app in a browser or on your phone, pick the image tool, and type a description of the picture you want. Pictures come back a few seconds later. Then you talk to it — \"make the sky darker,\" \"lose the hat\" — and it redraws, keeping the parts you liked.",

  // support.google.com/gemini/answer/14286560 (stored copy 2026-12-12) read on 2026-12-19.
  firstSteps: {
    steps: [
      "Go to gemini.google.com, or open the Gemini app, and sign in with your Google Account.",
      "Open the sidebar and choose Images.",
      "Pick a template, or type a description of the picture you want, and send it.",
      "To edit a picture later, open Library, click the image, describe the change and submit it. Google's help page puts editing at 18 and over.",
      "Download the picture. Google's help page says it downloads at 1K resolution unless you have a Google AI plan.",
    ],
    sourceUrl: "https://support.google.com/gemini/answer/14286560",
  },

  whatItIs: [
    "Nano Banana is a family of **models** — the AI \"brain\" that does the actual thinking — not an app you sign into. You reach it through Google's own products, chiefly the Gemini app, and the model underneath can be swapped for a newer one without your being asked. \"Nano Banana\" is its real name, not a nickname; the Gemini app puts a banana on the button.",
    "It replaced Google's earlier image models, called Imagen. Google's developer documentation now says plainly: \"Imagen models are shut down. Use Nano Banana for image generation.\" The family has several members — Google's pages currently name a free default, a newer one offered as an upgrade, and a Pro version for paid plans — and the lineup changes often, so this page describes how it works rather than which version number you'll see.",
    "For a beginner that is good news: Nano Banana lives inside the free Gemini app and needs only a Google Account. This page covers that surface — gemini.google.com and the Gemini phone app — not the developer API or Google Cloud's Gemini Enterprise Agent Platform (formerly Vertex AI), which assume code and, for the cloud, billing.",
  ],

  beforeYouStart: [
    "**There is no separate Nano Banana website, app or download.** Go to gemini.google.com, or install the Gemini app, and sign in with a free Google Account — that is the entire setup. Searching for the old Imagen name lands people in developer documentation for a model that has been shut down, or on lookalike sites with nothing to do with Google.",
    "You can make pictures without paying. Google's plan comparison lists \"image generation and editing\" on the free plan, alongside several paid plans. Its two plan pages disagree — the Google One version lists image access only on the paid rows — so assume the free allowance is real but modest.",
    "The clearest free-versus-paid line is the download: Google's help page says images download at 1K resolution without a Google AI plan and 2K with one. 1K is fine for a screen or a slide; small once you want to print or crop in hard.",
    "The limits are not counted in pictures. Google describes usage as compute-based across everything you do in the app, refreshing every five hours until a weekly ceiling — so a long chat earlier in the day eats into the images you were saving. Subscribers who hit it drop to a lighter, faster model; Google does not say what a free account gets there, so treat running out as \"come back in a few hours\".",
    "Google's help page puts generating images at 13 and over, or the applicable age in your country, and editing at 18 and over. Availability follows the Gemini app's supported countries and languages, and school accounts may be restricted further.",
  ],

  security: [
    {
      kind: "text",
      text: "The unusual thing here is not what you type in, it's what comes out. Every picture carries a **watermark** — a mark on generated output identifying it as AI-made — and here there are two: an invisible one Google calls SynthID, designed to survive cropping, filters and compression, plus a visible Gemini mark on the free plan. What to weigh before pressing send is where the picture ends up, and whether anyone downstream needs to know a machine drew it.",
    },
    {
      kind: "list",
      label: "Which rules actually govern your pictures",
      items: [
        "The standalone Generative AI Additional Terms stopped applying on 22 May 2024, when Google folded AI into its main Terms of Service. The governing document today is the Google Terms of Service, version effective 30 July 2026 — read that, not the friendlier help pages.",
        "They say your content stays yours: you keep whatever intellectual-property rights you have, while granting Google a broad licence to host, reproduce and use it to operate and improve its services.",
        "Google's Gemini Apps privacy hub, last updated 14 December 2026, asks you to get permission before using someone's face or voice in Gemini — guidance rather than a licence term, but the closest thing Google publishes to a plain rule about other people.",
        "Google may remove images when its systems detect a possible violation of the Terms of Service, including the Prohibited Use Policy — a picture appearing is not the same as one allowed to stay.",
      ],
    },
  ],

  // support.google.com/gemini/answer/13594961 Gemini Apps Privacy Hub (stored copy 2026-12-19) read on 2026-12-19.
  privacySummary:
    `Google's Gemini Apps Privacy Hub, last updated 14 December 2026, says your chats are used to improve Google's services, including training its models, when the activity setting is on. By default your history is deleted automatically after 18 months, and chats that human reviewers look at are kept for up to three years. The hub asks you to get permission before you use other people's faces or voices in Gemini. Google's help page puts generating images at 13 and over, and editing them at 18 and over. Every picture carries Google's invisible SynthID watermark.`,

  // support.google.com/gemini/answer/16275805 (stored copy 2026-12-19) and answer/14286560 (stored copy 2026-12-12) read on 2026-12-19.
  planAdvice:
    `Start without a plan. Google's limits page lists image generation for accounts with no plan. It describes usage as compute-based across everything you do in the app, refreshing every five hours until a weekly limit, so a long chat leaves less room for pictures. The paid tiers are Google AI Plus, Pro and Ultra. They raise those limits and give 2K downloads, and Pro and Ultra can return more images for one prompt. Pay when you keep hitting the limit or need bigger files. You do not need a plan to make pictures.`,

  triad: {
    bestAt: [
      "Changing one thing in an existing picture by saying what to change.",
      "Words inside the picture: signs, posters, labels. Google's product page leads on spelling and typography — the traditional weak spot of image generators, and the easiest claim to test.",
      "Keeping the same character recognisable across pictures — Google's documentation claims this for the current model.",
      "Starting cold: a free Google Account is the whole setup — no card, no waitlist, nothing to install.",
    ],
    okayAt: [
      "Precise control. You steer by describing the change in words, not by masking or brushing a region — \"a bit further left\" is a negotiation, not a setting.",
      "Matching something outside the chat — an exact brand colour, a real product's shape. It gets close and confidently misses.",
    ],
    avoid: [
      "Anything that has to pass as human-made. Between the marking above and Google's Terms of Service, which forbid misleading others into thinking generative-AI content was created by a human, this is the use the platform is built to defeat.",
      "Putting a recognisable person into a situation they were never in. Google's Generative AI Prohibited Use Policy — the version in force when this page was checked was dated 17 December 2024 — bans impersonating an individual \"living or dead\" without explicit disclosure to deceive, and separately bans non-consensual intimate imagery.",
      "Feeding the output into training your own image model. Google's Terms of Service prohibit using AI-generated content from its services to develop machine learning models or related AI technology.",
    ],
  },

  starterActions: [
    {
      title: "The spelling test",
      prompt:
        "A vertical poster for a neighbourhood plant swap. The words on the poster read exactly: PLANT SWAP — SATURDAY 10AM — BRING ONE, TAKE ONE. Hand-lettered chalk style on dark green, one large monstera leaf in the corner. No other text anywhere.",
      whyHere:
        "Send it once, then switch the app's model setting from Fast to Thinking and send the same words again — the Gemini app offers that choice next to the description, so one **prompt** (the message you type) buys two results. Miscounted letters are the one error you can judge without any taste.",
      tweak:
        "Change only the words in capitals; that isolates the lettering from everything else.",
    },
    {
      title: "The one-thing-at-a-time edit",
      prompt:
        "A photo-realistic cat sitting on a windowsill at sunset, shot on a 50mm lens, warm light, shallow depth of field.",
      whyHere:
        "Editing is another sentence in the same conversation, so the picture has to still be in that thread — and it is the feature Google gates at 18 and over while generating opens at 13.",
      tweak:
        "Stay in the same chat, one change per message: \"Keep everything identical but make it raining outside the window.\" Two changes at once is where the picture drifts.",
    },
    {
      title: "The same character twice",
      prompt:
        "A friendly cartoon fox wearing a red scarf and round glasses, flat vector style, plain cream background, front view, full body.",
      whyHere:
        "Its reference is the picture sitting in your chat history, not a set of images you upload and train a style on — so testing Google's consistency claim costs one more message.",
      tweak:
        "In the same chat: \"Same fox, same scarf and glasses, now at a desk writing a letter.\" Judge the claim on a third scene rather than the second.",
    },
    {
      title: "Same words, two Google boxes",
      whatItDoes:
        "Send a description you already like twice: once in the Gemini app, once in Google Search's AI Mode. Note which gave the better picture, and whether either interrupted you to suggest an upgrade.",
      whyHere:
        "Google's subscription page sells \"more access to Nano Banana in Search\" as something a paid plan buys, while the free plan's own line item is image generation outright — so the same sentence can be free in one Google box and gated in another.",
    },
    {
      title: "Ask it whether it made the picture",
      whatItDoes:
        "Save one of your generated images, open a new chat, upload it and ask whether Google AI created it. Do the same with a photo you took yourself, and compare.",
      whyHere:
        "Google states you can upload an image and ask the app whether Google AI made or altered it, reading back the invisible marking above — the detector is something you already have, not a promise to take on trust.",
    },
  ],

  pitfalls: [
    "Following a guide written for Imagen. The buttons, the model picker and the results all moved on when those models were retired, so a step-by-step accurate last year will not match your screen.",
    "Opening a new chat to make a change. Editing works on the picture in the conversation you are in; start fresh and you are describing it from scratch, with no way to say \"the same one, but.\"",
    "Expecting a named real person to come out right. Between the age gate on editing and the policy limits on impersonation, this is where refusals cluster and results go generic.",
  ],

  whereToNext: [
    { label: "Image generators", categorySlug: "image-generation-editing" },
    { label: "Text & Conversational AI", categorySlug: "text-conversational-ai" },
    { label: "Video creation and editing", categorySlug: "video-creation-editing" },
  ],
};
