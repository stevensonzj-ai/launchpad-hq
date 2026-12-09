import type { PlatformTutorialData } from "./types";

export const grammarlyTutorial: PlatformTutorialData = {
  slug: "grammarly-getting-started",
  platformSlug: "grammarly",
  title: "Getting Started with Grammarly",
  tagline: `A writing assistant that follows you across every app — which is both the point and the thing to think about.`,
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-12-09",
  changelogUrl: "https://www.grammarly.com/blog/product/",
  accessTier: "FREE",

  howItWorks:
    `Grammarly installs as a browser extension or desktop app and watches what you type wherever you type it — email, documents, forms, chat. It underlines what it would change as you go; you click a suggestion to accept it, or dismiss it and keep writing.`,

  // The privacy step follows Grammarly's "Product Improvement and Training
  // Control" help article, read on 2026-12-09.
  firstSteps: {
    steps: [
      "Go to grammarly.com and create a free account.",
      "Install the browser extension or the desktop app when it offers them.",
      "In your Grammarly account, open the privacy settings and decide whether to leave Product Improvement and Training Control switched on.",
      "Write something where Grammarly is enabled, such as an email. Click an underlined word to see the suggestion, then accept or dismiss it.",
      "Turn Grammarly off on banking, medical and work sites you would rather it did not read.",
    ],
    sourceUrl: "https://support.grammarly.com/hc/en-us/articles/25555503115277-Product-Improvement-and-Training-Control",
  },

  whatItIs: [
    `A writing assistant that works inside the applications you already use rather than in its own window.`,
    `Free for spelling, grammar, and basic tone; paid for rewrites, tone adjustment, and detection features.`,
    `Now one product within a company that renamed itself **Superhuman** — the writing tool is still called Grammarly.`,
    `Best understood as an always-on layer, not a tool you open.`,
  ],

  beforeYouStart: [
    `**The company is now called Superhuman.** It renamed itself on 2025-10-29, uniting the writing tool with an email client and a workspace product. You will see Superhuman branding and prompts for other products. The writing assistant you came for is still Grammarly.`,
    `The free plan covers spelling, grammar, and tone signals plus a limited monthly allowance of AI prompts — roughly a hundred.`,
    `The paid tier for individuals is called **Pro**. It is priced per person and raises the AI prompt allowance many times over, and it adds full-sentence rewrites, tone adjustment, and plagiarism and AI-text detection. The plans page lists no top-up if you exhaust the allowance.`,
    `**Decide where it runs before you install it.** The extension can see what you type on the sites it is enabled for, and that choice is more consequential than any setting inside the product.`,
  ],

  security: [
    {
      kind: "text",
      text: `The company states it does not sell user content or use it to train third-party models, holds recognised security certifications, and performs basic checks on your device rather than in the cloud. Taken on its own that is a reassuring posture, and there is no reason to doubt it.`,
    },
    {
      kind: "text",
      text: `The exposure is a different shape: **surface area**. This is software with read access to text as you type it, across whatever sites and apps you enable. That is not a claim about misuse — it is a description of what the product is. The relevant question is not whether the vendor is trustworthy, but whether you want any third party positioned to read everything typed into your banking portal, your medical records, or your employer's internal systems.`,
    },
    {
      kind: "list",
      label: "Worth doing at install time",
      items: [
        `Decide about training. Grammarly's help centre says its **Product Improvement and Training Control** is on by default for individual accounts, which lets Grammarly use your content to train its own models. You can switch it off in your account's privacy settings at any time.`,
        `Disable it on financial, medical, and government sites explicitly rather than assuming it is off there.`,
        `Check with your employer before installing it on a work machine. Many organisations have a position on this, and some have a policy.`,
        `Review what the newer assistant features connect to — email, calendar, files — and enable only what you need.`,
        `Revisit the enabled-sites list occasionally. It grows quietly as you accept prompts.`,
      ],
    },
  ],

  // Read on support.grammarly.com article 25555503115277 on 2026-12-09.
  privacySummary:
    `Grammarly can read what you type on the sites and apps where it is switched on. On individual accounts, free or paid, it may use your content to train its own models unless you turn off Product Improvement and Training Control in your account's privacy settings. Turn it off on banking, medical and work sites.`,

  // Read on grammarly.com/plans on 2026-12-09.
  planAdvice:
    `Start on Free. It covers spelling, grammar and tone signals, with a small monthly allowance of AI prompts. Move to Pro if you want one-click rewrites, tone adjustment or plagiarism checks, or if you keep running out of prompts. Enterprise is for organisations.`,

  triad: {
    bestAt: [
      `Catching mistakes in the moment, before you send`,
      `Consistency across everything you write, without switching tools`,
      `Tone checks on messages where the stakes are social rather than grammatical`,
      `Non-native writers wanting continuous, low-friction correction`,
    ],
    okayAt: [
      `Long-form structural editing, where a dedicated assistant does more`,
      `Style and voice, where it tends to flatten toward neutral professional prose`,
      `Technical or specialist writing, where it flags correct jargon as errors`,
    ],
    avoid: [
      `Sites handling money, health, or credentials`,
      `Work systems without your employer's agreement`,
      `Accepting every suggestion, which produces bland and slightly generic writing`,
    ],
  },

  starterActions: [
    {
      title: "Turn it off somewhere before you turn it on everywhere",
      whatItDoes: `Restricts the extension to the sites where you actually want help.`,
      whyHere: `The default is broad. Narrowing it deliberately is the highest-value five minutes you will spend with this tool.`,
      tweak: `Start with banking, health, and work systems disabled, then add exceptions as you find you want them.`,
    },
    {
      title: "Run one important email through the tone check before sending",
      whatItDoes:
        "Drafts the email somewhere Grammarly is enabled and reads the tone reading it shows before you press send.",
      whyHere: `Tone detection is more useful than grammar checking for most adults, and almost nobody uses it deliberately.`,
      tweak: `If the tone reading surprises you, that is the point. Rewrite before you send, not after they reply.`,
    },
    {
      title: "Reject a suggestion on purpose",
      whatItDoes:
        "Dismisses a suggestion you disagree with instead of accepting it, and keeps your original wording.",
      whyHere: `Builds the habit of treating suggestions as opinions rather than corrections, which is what keeps your writing sounding like you.`,
      tweak: `Pay attention to how often it wants to remove a deliberate stylistic choice. Those are the ones to keep.`,
    },
    {
      title: "Watch your monthly AI allowance for one cycle",
      whatItDoes:
        "Keeps track of how many AI prompts you use in a month against the free plan's small allowance, without changing how you write.",
      whyHere: `Free and paid tiers differ mostly in this number, so knowing your real usage tells you whether upgrading would change anything.`,
      tweak: `If you never approach the free limit, the paid tier is buying you features rather than capacity — decide on that basis.`,
    },
  ],

  pitfalls: [
    `**The company renamed itself; the product did not.** Superhuman is the company, Grammarly is still the writing assistant. Expect unfamiliar branding and prompts for products you did not ask for.`,
    `**It sees what you type where you enable it.** That includes forms, portals, and internal systems. Disable it on anything financial, medical, or confidential, and check your employer's policy before installing at work.`,
    `**Accepting everything flattens your writing.** Suggestions optimise for correct and neutral. Applied uncritically, they strip the voice out of anything with personality.`,
    `**It flags correct specialist language as wrong.** Technical terms, names, and domain jargon get marked routinely. In specialist writing you will override it constantly.`,
    `**The AI allowance is capped with no top-up.** Exhaust the monthly prompt limit and you wait for the cycle to reset or move up a tier. There is no published option to buy more.`,
  ],

  whereToNext: [
    { label: "Research and academic tools", categorySlug: "research-academic-tools" },
    { label: "Assistants for longer writing", categorySlug: "text-conversational-ai" },
  ],
};
