import type { PlatformTutorialData } from "./types";

export const alephAlphaLuminousTutorial: PlatformTutorialData = {
  slug: "aleph-alpha-luminous-getting-started",
  platformSlug: "aleph-alpha-luminous",
  title: "Getting Started with Aleph Alpha (Bienenelfe)",
  tagline:
    "A German company's open-weight language model you can download, plus an installed product sold to governments and large businesses.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-11-26",
  changelogUrl: "https://aleph-alpha.com/en/news/bienenelfe-1-1-release/",
  accessTier: "PREMIUM",

  howItWorks:
    "Bienenelfe is a language model (the AI \"brain\") you download and run yourself. Aleph Alpha's installed product, PhariaAI, is the other door: staff at a buying organisation open an internal chat and type a question there.",

  // Bienenelfe 1.1 model card on Hugging Face (redirected from the Kolibri-1.1 address), read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Open huggingface.co/Aleph-Alpha/Bienenelfe-1.1, the model card published by the Aleph-Alpha organisation, and read its hardware and licence sections first.",
      "Check your hardware against the card: about 77.6 GB of memory, and at least two H100s, two H200s, one B200 or one B300.",
      "Install vLLM with Aleph Alpha's aleph-alpha-inference package (the card offers a container or a pip install), then start the server with: vllm serve Aleph-Alpha/Bienenelfe-1.1",
      "Send a first prompt, in German or English, to the OpenAI-compatible address the server opens.",
      "If you would rather use llama.cpp, the card links GGUF files for it, and says its published test results only hold for the unquantized model on vLLM.",
    ],
    sourceUrl: "https://huggingface.co/Aleph-Alpha/Bienenelfe-1.1",
  },

  whatItIs: [
    "Aleph Alpha is a Heidelberg company. Its current open-weight model is Bienenelfe 1.1, released 23 November 2026, seven weeks after version 1.0. The model was first published under the name Kolibri; the Hugging Face page and the announcement now carry the name Bienenelfe, the old Kolibri addresses redirect to them, and Aleph Alpha's pages give no reason for the change. The announcement says the weights are on Hugging Face under the Apache 2.0 licence, with 75 billion parameters in total and 3 billion active, and a context window it describes as 1 million tokens. The same post says the model can run on a GPU with 24 GB of memory. That is the announcement's claim, not the hardware requirement on the model card.",
    "The model card is the requirement to follow. It says the memory footprint is about 77.6 GB, and the minimum hardware is two H100s, two H200s, one B200, or one B300. It counts 3.44 billion active parameters. The native context is 262,144 tokens, extendable to 1,048,576, and it recommends staying at or under 262,144 for complex tasks. The Apache 2.0 grant covers the weights and configuration files in that repository, not Aleph Alpha's training code or the model architecture.",
    "PhariaAI is the installed stack for organisations. The company's developer docs still use that name and describe a chat that lives at the customer's own address, not on a public website anyone can sign up to. The platform page on aleph-alpha.com no longer uses the PhariaAI name; it describes a platform deployed on the customer's premises, air-gapped, or as sovereign hosted software. Luminous is the older model line this listing was first written about. The 23 November 2026 announcement is about Bienenelfe, not a new Luminous release.",
    "On 16 September 2026 Cohere announced a definitive agreement to combine with Aleph Alpha. That announcement says the deal still needs regulatory approvals and was expected to close later in 2026. As of 20 December 2026 Aleph Alpha's newsroom carries no announcement that the deal has closed, and nothing there says what happens to PhariaAI afterwards.",
  ],

  beforeYouStart: [
    "The Bienenelfe download is the part you can start without a salesperson. The weights are published by Aleph Alpha at huggingface.co/Aleph-Alpha/Bienenelfe-1.1. The card's instructions use vLLM with Aleph Alpha's own plugin, and also point to GGUF files for llama.cpp, so this is a setup for someone who can follow a developer guide, not a chat box you open in a browser.",
    "The installed product is the other way in, and it is not self-serve. The announcement describes Bienenelfe as built for enterprises and public institutions. Aleph Alpha's homepage now also offers the model through an API, but that link leads to a request-access form answered by its sales team, not to a key you can create yourself.",
    "If what you wanted was an assistant you can open and type into today, the chat category on this site lists ones that are open to anyone.",
  ],

  gettingSetUpSafely: {
    officialSource: "The Bienenelfe 1.1 model card on Hugging Face (huggingface.co/Aleph-Alpha/Bienenelfe-1.1)",
    body: [
      "Download only from the Aleph-Alpha organisation. The card names Aleph-Alpha/Bienenelfe-1.1. A re-upload under another account is not the publisher, and a model file is code your computer will run.",
      "Read the licence section on that card before you build anything on the weights. It is Apache 2.0 for the files in the repository, and the card says that grant stops there.",
      "Follow Aleph Alpha's own getting-started notes on the card. Plan for the card's hardware line: about 77.6 GB of memory, and at least two H100s, two H200s, one B200, or one B300. The news post's 24 GB sentence is a separate claim.",
    ],
    vendorDocsUrl: "https://huggingface.co/Aleph-Alpha/Bienenelfe-1.1",
  },

  security: [
    {
      kind: "text",
      text: "Two different products sit under this name, and they handle your text differently. Bienenelfe's weights run on a machine you control, so a prompt stays there unless you send it on. PhariaAI, as Aleph Alpha describes it, is installed inside the buying organisation. The privacy notice on aleph-alpha.com is about the website. The binding rules for an installation are the customer's contract.",
    },
    {
      kind: "list",
      label: "Before you treat the download as 'open source, do anything'",
      items: [
        "The model card says Apache 2.0 applies to the weights and configuration files in the repository.",
        "The same paragraph says the licence does not extend to underlying code, the architecture, parameter settings, or the training method.",
        "Read that paragraph on the card. A blog summary is not the licence.",
      ],
    },
  ],

  // Model card, aleph-alpha.com homepage, API request page and privacy notice, read live on 2026-12-20.
  privacySummary:
    `The downloaded weights run on hardware you control, so your prompts stay on that machine unless you send them somewhere else. The hosted API and the installed platform are sold by contract, and the privacy notice on aleph-alpha.com is about the website, not those services, so the data rules that bind them are in the customer's own agreement.`,

  // Model card licence section, bienenelfe-1-1-release news post and the API request page, read live on 2026-12-20.
  planAdvice:
    `There are no plans to choose between. The download is free of charge under Apache 2.0, which covers the weights and configuration files, and the real cost is the hardware on the model card. API access and the installed platform are arranged with Aleph Alpha's sales team and have no public price. If you cannot host a model yourself, an assistant from the chat category on this site is the practical way to get work done today.`,

  triad: {
    bestAt: [
      "German and English work. The model card says those are the languages it focuses on.",
      "A team that can host the weights. The model card, not the news post, is the hardware list: about 77.6 GB of memory, minimum two H100s, two H200s, one B200, or one B300.",
      "An organisation that wants a vendor installing software inside its own systems, which is the PhariaAI pitch rather than the download.",
    ],
    okayAt: [
      "Very long documents. The announcement says a 1-million-token window. The model card says quality on complex tasks may fall off past the native 262,144 tokens, and it recommends staying under that.",
    ],
    avoid: [
      "Planning around Luminous pages that are still online. The current announcement is Bienenelfe 1.1.",
      "Assuming the Cohere combination has already changed what you can download. The 16 September 2026 announcement still describes the deal as waiting on approvals.",
    ],
  },

  starterActions: [
    {
      title: "Read the licence on the model card",
      whatItDoes:
        "Open huggingface.co/Aleph-Alpha/Bienenelfe-1.1 and read the Licence and terms section before you download anything.",
      whyHere:
        "The announcement says Apache 2.0. The card then limits what that grant covers. Reading the card is the difference between 'I may use the weights' and 'I may copy the whole training setup'.",
    },
    {
      title: "Match the context you need to the card, not the headline",
      whatItDoes:
        "If your document is long, check the model card's context row before you assume a 1-million-token window will hold the quality.",
      whyHere:
        "The news post and the model card do not use the same number. The post says 1 million tokens. The card says 262,144 native, up to 1,048,576, and recommends the shorter length for complex tasks.",
    },
    {
      title: "Check the Cohere announcement before you bet on a roadmap",
      whatItDoes:
        "Open Cohere's 16 September 2026 post and read the sentence about regulatory approvals.",
      whyHere:
        "That post is still the public status of the combination. It says approvals are outstanding. It does not describe a finished merger or a new product line.",
    },
  ],

  pitfalls: [
    "Searching for Luminous and landing on old posts that look current. This listing started as a Luminous page. The model Aleph Alpha announced on 23 November 2026 is Bienenelfe 1.1.",
    "Quoting '1 million tokens' as if the model card agreed without a caveat. It documents a shorter native length and a recommendation to stay there for complex work.",
    "Treating the download as the installed product. The weights are public. PhariaAI is still described as software an organisation installs, not a site you sign up to.",
  ],

  whereToNext: [
    { label: "AI chat assistants you can open today", categorySlug: "text-conversational-ai" },
    { label: "Local and open-source AI", categorySlug: "local-open-source-ai" },
    { label: "AI APIs and developer services", categorySlug: "ai-apis-developer-services" },
  ],
};
