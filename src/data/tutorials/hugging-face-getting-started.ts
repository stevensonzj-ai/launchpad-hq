import type { PlatformTutorialData } from "./types";

export const huggingFaceTutorial: PlatformTutorialData = {
  slug: "hugging-face-getting-started",
  platformSlug: "hugging-face",
  title: "Getting Started with Hugging Face",
  tagline: `The place every open model actually lives — and an orientation to it before you try to use it.`,
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-07-27",
  changelogUrl: "https://huggingface.co/blog",
  accessTier: "FREE",

  howItWorks:
    `You arrive at a model's page — usually because a tutorial or another tool sent you there — read its documentation, and either download the files to use in a different tool or try a small hosted demo in your browser. There is no chat box; you browse, read, and fetch.`,

  // huggingface.co/docs/hub models-downloading and security-tokens pages (stored copies dated 2026-12-17 and 2026-12-15) read on 2026-12-18.
  firstSteps: {
    steps: [
      "Browse first. Open any model page on huggingface.co and read its model card. You do not need an account to look.",
      "Create a free account at huggingface.co/join when a tool or a model asks you to sign in.",
      "On a model page, click the Use in library button to see the few lines of code that load that model.",
      "If a tool asks for a token, go to your Settings, open the Access Tokens tab and click New token.",
      "Give the token a name, choose the read role unless you are uploading, and create it.",
    ],
    sourceUrl: "https://huggingface.co/docs/hub/security-tokens",
  },

  whatItIs: [
    `A public repository of openly available AI models and datasets, free to browse and download without an account.`,
    `The place other tools point at when they fetch a model — including local runners like Ollama and LM Studio.`,
    `A host for small interactive demos, so you can try a model in a browser before installing anything.`,
    `**Not a chat assistant.** If you want something to talk to, this is the wrong page — this is where the components live.`,
  ],

  beforeYouStart: [
    `This platform is marked Advanced in our catalogue and that is honest. Getting real value from it generally means writing some Python. Browsing and trying demos does not.`,
    `A free account costs nothing and needs no card. It covers unrestricted access to public models and datasets, private storage, basic demo hosting, and a small daily allowance of shared GPU time.`,
    `The individual paid tier is a low monthly fee and mostly buys a larger GPU allowance and more storage. Team and enterprise tiers are per seat.`,
    `**The subscription is not the bill.** Compute — hosted demos on upgraded hardware, and dedicated model deployments — is billed separately by the hour on top of any plan.`,
    `Most beginners should arrive here to fetch a model for a different tool, not to run one here.`,
  ],

  gettingSetUpSafely: {
    officialSource: "Hugging Face documentation",
    vendorDocsUrl: "https://huggingface.co/docs",
    body: [
      `Browse without an account first. You do not need to sign up to look at a model page or read its documentation.`,
      `When you do create an account, generate an access token only if a tool asks for one, and scope it to read access unless you are uploading.`,
      `Before spinning up any paid hardware, find where the pause control is. Knowing how to stop the meter matters more than knowing how to start it.`,
      `Read a model's licence before using its output for anything real. "Openly available" and "free to use commercially" are not the same claim.`,
    ],
  },

  security: [
    {
      kind: "text",
      text: `The risk here is not a vendor training on your conversations — it is that this is a **public repository anyone can upload to**. Models and datasets arrive from companies, research labs, and anonymous individuals alike, and the platform hosts them rather than vetting each one. Popularity and download counts are social signals, not safety guarantees.`,
    },
    {
      kind: "list",
      label: "What to check before you trust a model",
      items: [
        `Who published it — an established organisation, or an account with no history.`,
        `Whether the model card actually documents training data and intended use, or is empty boilerplate.`,
        `The licence, which governs commercial use and is frequently more restrictive than people assume.`,
        `Whether you are downloading something that executes code on load, as opposed to plain weights.`,
      ],
    },
    {
      kind: "text",
      text: `The billing risk deserves equal weight. **Idle compute still bills.** A dedicated deployment left running charges by the hour regardless of whether it served a single request, and the most common expensive mistake here is forgetting something is switched on rather than using it too much.`,
    },
  ],

  // huggingface.co/terms-of-service (effective September 15, 2022; stored copy dated 2026-12-17) read on 2026-12-18.
  privacySummary:
    `Most things on Hugging Face are public, so anything you upload is visible to everyone unless you make the repository private. Its terms say it will use reasonable measures to keep private content confidential. They also say Hugging Face may aggregate, anonymize or otherwise learn from data about how you use the service. You must be at least 13 to open an account.`,

  // huggingface.co/pricing and docs/hub/billing (stored copies dated 2026-12-18 and 2026-10-06) read on 2026-12-18.
  planAdvice:
    `The free account is enough to browse, download models and try demos. PRO adds more storage, a monthly amount of compute credit and a larger share of the free GPU time. Rented hardware is charged separately as you use it and needs a card, and the terms say all fees are non-refundable, so switch off anything you start.`,

  triad: {
    bestAt: [
      `Finding and downloading open models for use in other tools`,
      `Trying a model in a browser demo before committing to a local install`,
      `Reading documentation about what a model was trained on and intended for`,
      `Finding datasets for a specific task`,
    ],
    okayAt: [
      `Serving as a general-purpose entry point, since it assumes more background than most beginners have`,
      `Running things directly, which works but costs real money at any scale`,
    ],
    avoid: [
      `Treating any uploaded model as vetted or safe by default`,
      `Leaving paid hardware running between sessions`,
      `Expecting a chat interface — that is not what this is`,
    ],
  },

  starterActions: [
    {
      title: "Try a model in a browser demo before installing anything",
      whatItDoes: `Runs a small hosted demo of a model on the platform's own hardware.`,
      whyHere: `You find out whether a model does what you need without a download, an install, or a bill.`,
      tweak: `If the demo is slow or queued, that is shared free capacity, not the model's real speed.`,
    },
    {
      title: "Read one model card end to end",
      whatItDoes:
        "Opens a model's page and reads its card — the description the publisher wrote — from top to bottom, including the licence section.",
      whyHere: `Model cards are where training data, limitations, and licence live. Learning to read one is the actual skill this platform teaches.`,
      tweak: `Compare a well-documented card against a sparse one. The difference tells you a lot about what you are about to run.`,
    },
    {
      title: "Find the model a tutorial told you to download",
      whatItDoes:
        "Types the exact model name from the tutorial into the site's search, opens the page under the matching publisher, and finds its files or download instructions.",
      whyHere: `This is how most people genuinely use the site, and doing it deliberately once removes the mystery.`,
      tweak: `Note the exact model name including the publisher prefix. Similarly-named models from different publishers are not interchangeable.`,
    },
    {
      title: "Check a licence before you rely on an output",
      whatItDoes:
        "Finds the licence named on the model's page and reads what it says about commercial use before using anything the model produced.",
      whyHere: `Open weights routinely carry conditions on commercial use, and discovering that after you have shipped is expensive.`,
      tweak: `If the licence is not plainly stated, treat that as a finding rather than an oversight.`,
    },
  ],

  pitfalls: [
    `**Anyone can upload.** This is a public repository, not a curated store. Check the publisher, the model card, and the licence before running anything, and be sceptical of models with no documented provenance.`,
    `**Idle compute bills anyway.** Dedicated deployments and upgraded demo hardware charge by the hour whether or not they are used. Pausing is not the same as scaling down — find the pause control before you start.`,
    `**The plan price is a fraction of the real cost.** Subscription tiers cover your account, not the compute. Anything you actually run is billed separately.`,
    `**Open does not mean commercially free.** Licences vary widely and some prohibit commercial use outright. Read it before you build on it.`,
    `**It is not an assistant.** Arriving here expecting something to chat with means you wanted a different tool. This is the parts department.`,
  ],

  whereToNext: [
    { label: "Run models on your own machine", categorySlug: "local-open-source-ai" },
    { label: "Hosted APIs instead", categorySlug: "ai-apis-developer-services" },
  ],
};
