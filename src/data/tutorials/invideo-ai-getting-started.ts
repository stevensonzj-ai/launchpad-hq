import type { PlatformTutorialData } from "./types";

export const invideoAiTutorial: PlatformTutorialData = {
  slug: "invideo-ai-getting-started",
  platformSlug: "invideo-ai",
  title: "Getting Started with invideo AI",
  tagline: "Describe a video in a sentence, get a finished cut back, then edit it by typing.",
  archetype: "prompts",
  lastReviewedAt: "2026-09-17",
  accessTier: "FREE",

  howItWorks:
    "You open its prompt page and type what you want the video to be — a **prompt** (the message you type) can be one line, a rough concept, or a finished script. Back comes a full cut with visuals, voiceover and music. Below it sits a second box where you type changes in plain English, and it re-cuts.",

  // invideo help centre, "How to log in to my invideo account", "How to get started with invideo Editor" and the agent approval article, plus invideo.io/signup, read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Go to invideo.io and select Sign up. Create the account with Google, Apple or your email address; with email, invideo sends a short code instead of asking for a password.",
      "Find the model training switch in your privacy settings and decide whether to leave it on before you upload anything (see the privacy note below).",
      "Type what you want the video to be in the prompt box, or select Timeline Editor below it to start a blank timeline with your own footage.",
      "If the agent asks for approval before it generates, the Approve popup shows the prompt, model, duration and aspect ratio. Check them before you confirm, because generation is what spends credits.",
      "Adjust the cut on the timeline and export. invideo's help centre says edits and exports are free.",
    ],
    sourceUrl: "https://help.invideo.io/account-and-workspaces/how-to-log-in-to-my-invideo-ai-account",
  },

  whatItIs: [
    "invideo is a video maker you drive by describing what you want, rather than by dragging clips along a timeline — though there is a timeline underneath if you want it.",
    "It writes the script as well. The footage comes from stock libraries: invideo's help centre says an active plan includes standard stock from Storyblocks, Shutterstock, Pexels and Pixabay, plus a monthly allowance of iStock licences. It can also generate shots outright.",
    `During 2026 invideo repositioned itself around "Agent Two", marketed as an agentic video editor for serious creatives, with project memory that carries characters and tone between sessions. The simple on-ramp — describe a video, get a cut — is still there and is still the right way in.`,
  ],

  beforeYouStart: [
    "Signing up takes an email address, a Google account or an Apple account, and invideo emails a short code instead of asking for a password. The sign-up form itself asks for nothing else. What a new account can do before paying is not spelled out on any public page we read on December 21, 2026.",
    "Do not count on a free plan. invideo's pricing page lists only paid tiers (Starter, Plus and Max), and its rewritten help centre no longer describes a free plan, weekly free credits or watermarked free exports, all of which earlier versions of this guide reported. What the help centre does say is that edits on the timeline and exports are free, while generation, transcripts, paid stock and the agent's work use **credits** (the platform's unit of spend).",
    "Before you invest an afternoon, check what your new account can actually generate. If the app asks you to pay while you create, the help centre says that means your credits ran low.",
    "Credits are spent on *creating*, never on downloading, and different models cost very different amounts; the pricing page lists a credit cost per model. Plan credits reset every month on the date and time your plan started, and unused ones are lost. Extra credits you buy separately expire after a set period or when your plan ends, whichever comes first.",
    "Premium iStock footage is a second, separate meter from credits, and it behaves backwards from them: it is counted when you download, not when you generate.",
  ],

  security: [
    {
      kind: "text",
      text: "invideo's position on training reversed in late 2026. Its privacy policy effective 8 June 2026 said, \"We do not use your User Content, Inputs, Output or Designs to train or fine-tune our proprietary artificial intelligence or machine-learning models.\" The policy effective 19 November 2026 says instead that invideo and its affiliates \"may use your User Data\" to \"research, train, fine-tune, evaluate and otherwise develop and improve\" AI models, and may make it available to outside model developers after taking steps to remove or de-identify personal data. Outside the European Economic Area and the UK this is on until you turn off model training in your privacy settings.",
    },
    {
      kind: "list",
      label: "The catch is the models it rents",
      items: [
        `The same policy sorts third-party AI providers into two tiers. Standard Tier providers are "contractually prohibited from using your content for their own purposes, including model training."`,
        `Experimental Tier providers are defined as those "that have not committed to refraining from training on Customer Personal Data, or do not hold complete independent security certifications."`,
        "The policy directs you to invideo's sub-processor list at trust.invideo.io/subprocessors to see which provider is in which tier. It does not say the product labels that tier at the moment you choose a model, and we could not confirm from public pages whether it does — so if a shot matters, check before you generate it.",
      ],
    },
    {
      kind: "text",
      text: "Delete your account and invideo's policy says content leaves active production systems within approximately 30 days, with backups overwritten on normal rotation; it also says data already used for model training is not recalled. Ordinary marketing footage is fine here; unreleased client material is the case worth a second thought, both for the model-training switch and for a model whose tier you have not checked.",
    },
  ],

  // invideo Privacy Policy (effective 19 November 2026), section 3 "Model Training and Research" and the retention table, read live on 2026-12-21.
  privacySummary:
    `invideo changed its privacy policy on 19 November 2026. The earlier version said your content was not used to train invideo's own models. The current one says invideo and its affiliates may use your content to train and improve AI models, and may share it with outside partners who build their own models, after taking steps to remove or de-identify personal data; that sharing covers content you add on or after that date. In the European Economic Area and the UK this happens only if you turn model training on. Everywhere else it is on until you turn it off in your privacy settings or delete your account, and the policy says data already used is not recalled. Recordings for custom avatars, voice clones, payment data, and Business and Enterprise workspaces (unless the owner consents) are excluded. Set that switch before uploading client or unreleased footage.`,

  // invideo pricing page and help centre (credits and plans), read live on 2026-12-21.
  planAdvice:
    `invideo's pricing page lists three paid plans, Starter, Plus and Max, priced per seat. Neither that page nor the help centre describes a plan that costs nothing, so do not count on free credits; what the help centre does say is that timeline edits and exports cost nothing and that generation, transcripts, paid stock and the agent's work use credits. Starter is the place to begin: it has the full timeline editor, but only the Lite agent and a selection of models. Plus and Max open every model and the stronger agents and add guest seats, with Max giving the lowest cost per credit. Plan credits and the iStock allowance reset each month and unused ones are lost. The page often runs sales, so compare the Monthly and Annual views before paying.`,

  triad: {
    bestAt: [
      "Turning a written idea, or a script you already have, into a complete first cut — subtitles included",
      "Faceless social video, where licensed stock carries the visuals and the voiceover carries the story",
      "Producing the same video in another language — invideo lists 50+ and names 11 as fully tested: Japanese, German, French, Russian, Spanish, Brazilian Portuguese, Italian, Dutch, Korean, Polish and Hindi",
    ],
    okayAt: [
      "Frame-level precision work. The timeline exists, but you are working against what the tool is good at",
      "Subtitles in right-to-left and several Asian scripts — invideo's help centre lists Arabic, Urdu, Hebrew, Chinese (Simplified), Tamil, Marathi, Maori, Farsi, Thai and Hindi as languages where subtitles are not yet supported, which includes one language on its own fully-tested list",
      "Planning a fixed cost per video, because the credit charge moves with the model, the resolution and whether audio is generated",
    ],
    avoid: [
      "Client work where the chain of title on music and footage has to be unimpeachable. invideo's own support article concedes that YouTube sometimes issues incorrect Content ID claims against its royalty-free library, and that the fix is for you to dispute them.",
      `Acting on invideo's support article that says you have "complete rights to all the videos that you make" and can use them "anywhere, anytime and for any purpose you see fit." The terms updated 8 July 2026 are narrower: you own outputs "subject always to these Terms, applicable law and third-party rights," and "Your rights to use Licensed Content are limited to the scope of those third-party licences." Where the two disagree, the terms are the binding document.`,
      "Video whose script has to be factually right on the first pass — the agent writes it from your description and will fill the gaps it does not know with plausible invention.",
    ],
  },

  starterActions: [
    {
      title: "Your first video, in one sentence",
      prompt:
        "Make a 60-second video explaining why sourdough bread takes so long to rise. Friendly, curious tone, aimed at someone who has never baked. Use real footage where you can, and end on a single practical tip.",
      whyHere:
        "The prompt page runs Agent mode by default and takes a one-line concept, a loose treatment or a finished script in the same field.",
      tweak: "Swap the topic for anything you would otherwise explain in a blog post.",
    },
    {
      title: "Steer the stock before it costs you",
      prompt: "settings: no iStock media",
      whyHere:
        "iStock is the one capped library, and invideo documents a `settings:` directive inside the prompt that caps or removes it; anything removed is replaced automatically from its Storyblocks and Shutterstock libraries, which are uncapped.",
      tweak: "`settings: max 3 iStock media` caps it rather than cutting it.",
    },
    {
      title: "Edit the finished cut by typing at it",
      prompt:
        "Change the narrator voice to an Australian accent, make scene #4 funnier, and increase the background music to 80%.",
      whyHere:
        "Magic Box sits under the rendered video rather than in a project panel, and it accepts media, audio, text and tone commands in the same sentence — including scene numbers.",
      tweak: `"Remove iStock media" and "Replace all iStock media" work here too, after the fact.`,
    },
    {
      title: "Make the same video in another language",
      prompt: "Make this video in Brazilian Portuguese, keeping the same visuals and pacing.",
      whyHere:
        "Brazilian Portuguese is one of the 11 fully tested languages, and the language request goes in the prompt itself, so translation is a re-run of the same job rather than a separate export-and-dub pipeline.",
      tweak: "Check the subtitle list above first — several supported languages do not yet get subtitles.",
    },
    {
      title: "Price the generation before you run it",
      whatItDoes: `Enter your prompt and, before confirming, read the credit figure invideo displays alongside the generate control; open the dropdown and choose "Learn more" for a per-model breakdown, then pick a cheaper model if the job does not need the expensive one.`,
      whyHere:
        "The credit cost is shown before the generation runs rather than billed after it, and the per-model gap is wide enough to change which model you pick.",
    },
  ],

  pitfalls: [
    "Older tutorials no longer match the product. invideo rewrote its help centre in late 2026, and articles or videos that mention a free plan, weekly credits or \"video minutes\" describe an earlier version; believe the pricing page and the credit figure shown in the product.",
    `Every "try again" spends credits; exporting does not. The expensive habit is regenerating, not downloading.`,
    "A charge at download is about stock, not credits. invideo's help centre says that if you are asked to pay when you download, the video likely uses more iStock than your plan includes.",
    "It writes the script unless you give it one. If names, dates or numbers matter, paste your own script into the prompt rather than describing the topic and hoping.",
  ],

  whereToNext: [
    { label: "Voice and speech tools", categorySlug: "voice-speech" },
    { label: "Image generators", categorySlug: "image-generation-editing" },
    { label: "Other video tools", categorySlug: "video-creation-editing" },
  ],
};
