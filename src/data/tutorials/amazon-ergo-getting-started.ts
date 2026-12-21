import type { PlatformTutorialData } from "./types";

export const amazonErgoTutorial: PlatformTutorialData = {
  slug: "amazon-ergo-getting-started",
  platformSlug: "amazon-ergo",
  title: "Getting Started with Amazon Ergo",
  tagline:
    "An open-weights model for coding and agent work on Amazon Bedrock. Not a chat app, and not ErgoAI.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-12-01",
  changelogUrl: "https://www.aboutamazon.com/amazon-ergo",
  accessTier: "FREE",

  howItWorks:
    "Amazon Ergo is a model you call from Amazon Bedrock, not a chat app you sign up for. You send text to an inference profile and get text back. It always reasons before it answers. The weights can be downloaded, and the default checkpoint is 626 GB.",

  // Amazon Bedrock model card for Amazon Ergo-1.0, read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Know what this is first: a model you call from code through Amazon Bedrock. There is no chat app to sign up for.",
      "Sign in to an AWS account, or create one.",
      "Open the Bedrock model card for Amazon Ergo-1.0 and copy the inference profile you will use, Global or US.",
      "Send a short text request from your code or coding tool, with a generous output limit, because the model always reasons before it answers.",
      "If you plan to point it at a code repository, give it a copy of the project, not the only copy.",
    ],
    sourceUrl: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html",
  },

  whatItIs: [
    "Amazon Ergo (Ergo-1.0) is an open-weights model from Amazon Frontier Model Research for software engineering and agent work. Hosted use goes through Amazon Bedrock. There is no Ergo chat account. A different product, ErgoAI at joinergo.com, is a sales tool. Nothing on the Amazon pages read for this guide mentions it.",
    "The Bedrock model card says Ergo is available through two inference profiles only: global.amazon.ergo-1.0 (Global) and us.amazon.ergo-1.0 (US Geo). It also lists the foundation model ID amazon.ergo-1.0, and it says in-region inference is not supported. Sample code on that page uses the profile IDs. The card says the model takes text in and returns text. It cannot read a screenshot.",
    "The weights are on Hugging Face under Amazon-FMR/Ergo. The card there lists the default MXFP4 download at 626 GB, with larger MXFP8 and BF16 files. The license document is the Amazon Ergo Open-Weights License. The AWS product-page FAQ writes that name without the hyphen and the final s. It is a custom license. Commercial use is allowed under an acceptable-use policy, and a large Model-as-a-Service business needs a separate Amazon agreement. The revenue figure is on this tool's Launchpad page.",
  ],

  beforeYouStart: [
    "You need an AWS account. Ergo does not have its own signup or its own subscription. Token rates for Global and US cross-region inference are {{price:amazon-ergo:Global cross-region inference}} and {{price:amazon-ergo:US cross-region inference}}. Cache read, cache write, and the note that Flex and Batch match Standard for this model are on the Launchpad page, not typed here.",
    "Do not budget a Turbo rate. Amazon's announcement says Turbo is a limited preview and that its price will be announced later. Do not assume AWS Free Tier credits cover Ergo. The Ergo pages read on 2026-12-01 do not say that they do.",
    "Official sources have not always agreed on the knowledge cutoff. On 1 December 2026 the Bedrock model card said May 2026 and the Hugging Face card said June 2026. The Bedrock model card read on 21 December 2026 says June 2026. The announcement does not state a month.",
  ],

  gettingSetUpSafely: {
    officialSource: "The Bedrock model card for Amazon Ergo-1.0, and the coding-tools guide linked from it.",
    vendorDocsUrl: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html",
    body: [
      "Open the model card and copy the profile you mean to use: global.amazon.ergo-1.0 or us.amazon.ergo-1.0. The card says those are the two ways in, and that in-region inference is not supported. What's New says Ergo is not available in China. The card's regional table also leaves Hong Kong and three Middle East regions without a Geo or Global mark.",
      "The coding-tools guide says Ergo always reasons. A reasoning effort of none returns an HTTP 400. Set the output limit to at least 8,192 tokens, because some of that limit is the reasoning before the answer.",
      "The same guide is the setup page for Kiro, Codex CLI, OpenCode, and Claude Code. Claude Code needs a LiteLLM proxy. Follow that page for the permission it shows. This guide does not retype it.",
    ],
  },

  security: [
    {
      kind: "text",
      text: "On Bedrock, the model card says zero data retention and zero operator access, and that your data is not used to train models. What's New adds that this is subject to automated abuse detection, and that AWS offers intellectual-property indemnity for outputs of generally available Amazon models, including Ergo, on Bedrock. If you download the weights and run them yourself, the announcement says you are responsible for evaluating and safeguarding that deployment. A Bedrock promise does not travel with the file.",
    },
    {
      kind: "list",
      label: "Two checks before you point an agent at a repository",
      items: [
        "Confirm the product is Amazon Ergo on Bedrock or Hugging Face, not ErgoAI.",
        "Amazon's announcement says an agent that can run commands can also delete files or expose credentials. Give it a copy of the project, not the only copy.",
      ],
    },
  ],

  // Amazon Bedrock model card for Amazon Ergo-1.0, read live on 2026-12-21.
  privacySummary:
    `On Amazon Bedrock, the model card says Ergo runs with zero data retention and zero operator access, so your data is never accessed or used to train models. Your use is covered by your existing AWS agreement. That promise applies to Bedrock only. If you download the open weights and run them yourself, how the data is handled depends entirely on your own setup.`,

  // Amazon Bedrock model card for Amazon Ergo-1.0, read live on 2026-12-21.
  planAdvice:
    `There is no subscription. You pay AWS for the tokens you use. The model card lists two ways in, a Global profile and a US profile, and the US one costs slightly more. It says the Standard, Flex and Batch service tiers are charged at the same rate for this model. Start with the Global profile unless you need processing kept in the United States. Running the downloaded weights yourself avoids token charges but needs data-centre hardware. Current rates are on its Launchpad page.`,

  triad: {
    bestAt: [
      "A long coding or agent task sent as text to a Bedrock inference profile, when you already have an AWS account.",
      "Reading the license before you ship a product that includes the weights. The acceptable-use policy and the Model-as-a-Service clause are on the license page.",
    ],
    okayAt: [
      "Calling it from Kiro, Codex CLI, or OpenCode, using the steps on the Bedrock coding-tools guide. Claude Code is on that list and needs a LiteLLM proxy.",
    ],
    avoid: [
      "A chat signup. There isn't one. Searching for Ergo and landing on ErgoAI is a different product.",
      "A laptop install. The default checkpoint is 626 GB, and the other two files are larger.",
      "Pictures, screenshots, or diagrams. This release is text in and text out.",
      "Assuming Flex is half off. For this model the model card says Standard, Flex, and Batch are the same rate. Bedrock's own page still describes Flex as a discount for the service as a whole.",
    ],
  },

  starterActions: [
    {
      title: "Check the name before you create an account",
      whatItDoes:
        "Search the exact name Amazon Ergo, and open aws.amazon.com/products/ergo. If the page is about a sales or CRM agent, you are on a different product.",
      whyHere:
        "ErgoAI (joinergo.com) is a separate company. The slug on Launchpad is amazon-ergo so the two are not stored as one tool.",
    },
    {
      title: "Pick a profile, not a chat box",
      whatItDoes:
        "On the model card, choose global.amazon.ergo-1.0 or us.amazon.ergo-1.0. Read the line that says in-region inference is not supported.",
      whyHere:
        "The card says those profiles are how Ergo is offered. The Global rate and the higher US rate are both on the Launchpad page. Global is the headline.",
    },
    {
      title: "Set an output limit before the first request",
      whatItDoes:
        "In the sample for the API you are using, set the output limit to at least 8,192 tokens, and do not set reasoning effort to none.",
      whyHere:
        "The coding-tools guide says Ergo always reasons, that none returns HTTP 400, and that part of the output limit is used before the answer starts.",
    },
    {
      title: "Read the download size before you self-host",
      whatItDoes:
        "On the Hugging Face card for Amazon-FMR/Ergo, read the MXFP4, MXFP8, and BF16 sizes, then decide whether you have the disk and the machine.",
      whyHere:
        "The default file is 626 GB. SGLang and vLLM are supported from day one, per the announcement. That is a server project. It is not a local beginner install.",
    },
  ],

  pitfalls: [
    "**The cutoff month is not settled.** The Bedrock model card says May 2026 and the Hugging Face card says June 2026. Quoting one of them as the cutoff overclaims what Amazon has aligned.",
    "**Flex is not the cheap tier for this model.** The model card prices Standard, Flex, and Batch the same. A Bedrock page that describes Flex as a service-wide discount is not the Ergo rate.",
    "**Turbo has no price yet.** The announcement says the preview price will be announced later. A speed number is not a rate.",
    "**Self-hosting moves the privacy duty to you.** Zero data retention on Bedrock does not apply to a copy you run.",
  ],

  whereToNext: [
    { label: "Amazon Bedrock, where Ergo is hosted", href: "/platform/amazon-bedrock" },
    { label: "Kiro, listed in the Bedrock coding-tools guide", href: "/platform/kiro" },
    { label: "AI APIs and developer services", categorySlug: "ai-apis-developer-services" },
    { label: "AI coding tools", categorySlug: "ai-coding-development" },
  ],
};
