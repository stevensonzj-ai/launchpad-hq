import type { PlatformTutorialData } from "./types";

export const elicitTutorial: PlatformTutorialData = {
  slug: "elicit-getting-started",
  platformSlug: "elicit",
  title: "Getting Started with Elicit",
  tagline: `Searches and extracts from academic literature at speed — with a published accuracy gap you need to know about.`,
  archetype: "prompts",
  lastReviewedAt: "2026-07-27",
  changelogUrl: "https://support.elicit.com/en/",
  accessTier: "FREE",

  howItWorks:
    "You start a Research Agent session and type a research question in plain language, not a keyword string. Elicit searches the academic literature, reads what it finds and answers with links back to the papers. You can ask it to pull values such as sample size, method and outcome out of each paper, and upload your own PDFs to include.",

  // Elicit help centre, "Getting started with Elicit: Which workflow should I use", plus the sign-in page, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to elicit.com and create an account. The sign-in page offers GitHub, Google, an email and password, or single sign-on.",
      "On the home page, start a Research Agent session. Elicit's help centre says it is available on all plans.",
      "Type your research question in plain language. The agent searches Elicit's paper corpus and can also reach the wider web.",
      "Upload your own PDFs if you want them included, then ask the agent to pull out the details you need from each paper.",
      "Open the source behind any claim you plan to use and check it against the paper.",
    ],
    sourceUrl: "https://support.elicit.com/en/articles/14757543-getting-started-with-elicit-which-workflow-should-i-use",
  },

  whatItIs: [
    `A research assistant for academic literature, searching well over a hundred million papers.`,
    `Built for finding relevant work and extracting comparable data across many papers at once.`,
    "Built around published academic literature. Elicit's help centre says the Research Agent can also reach the wider web, but the paper corpus is the reason to use it, and it is a poor fit for current events or industry topics.",
    `Transparent by design: every extracted claim links back to its source passage.`,
  ],

  beforeYouStart: [
    "The free plan is called Basic. Elicit's pricing page describes it as unlimited paper search plus limited usage for the Research Agent and Research Reports. Every feature draws on one shared monthly usage pool rather than a fixed count per action, so **check what you have left under \"Usage & billing\" in Account Settings** rather than trusting a comparison article, including this one.",
    "The paid plans are Plus (offered under Academic pricing only), Pro for systematic reviews, Scale for collaboration, and Enterprise. The pricing page has an Industry and Academic switch and a Monthly and Yearly switch, so check which one you are looking at before comparing.",
    `It searches published literature. If your question is about the last six months of anything, this is the wrong tool.`,
    `**It is an accelerator, not a replacement for a proper search.** See the security section — this is the single most important thing on this page.`,
  ],

  security: [
    {
      kind: "text",
      text: `The risk on this page is not privacy — it is **trusting the output too much**. The vendor's own benchmark reports very high screening sensitivity, tested against a large set of established systematic reviews. An independent study published in 2025 found that sensitivity dropped dramatically, to under 40 percent, when queries followed the search strategies real systematic reviews actually use.`,
    },
    {
      kind: "text",
      text: `Both numbers can be true. Benchmarks measure controlled conditions; the independent test measured field conditions. The gap between them is the thing to internalise: **this tool performs far better on tidy questions than on the messy ones you will actually bring it.** A search that feels comprehensive may have missed most of the relevant literature without telling you.`,
    },
    {
      kind: "list",
      label: "How to use it responsibly",
      items: [
        `Treat it as one search among several, never the only one. Run your database searches too.`,
        `Verify extracted data against the source passage before you cite it. The link is provided precisely so you will.`,
        `Be especially careful with anything approaching clinical, safety, or policy conclusions, where a missed paper has consequences.`,
        `Record what you searched and how, so the gap in your method is documented rather than invisible.`,
      ],
    },
    {
      kind: "text",
      text: "On privacy, the written commitments are thin. Elicit's privacy policy and terms both say they were last updated on September 12, 2023, and the policy has no sentence about AI training. Its help centre says PDFs you upload are encrypted and stay private to your account until you delete them. The only training statement on the pricing page is on the Enterprise card, which says \"No training on your data by default\" and says nothing either way about the other plans.",
    },
  ],

  // Elicit privacy policy and terms (both last updated September 12, 2023), pricing page and help centre article on uploaded papers, read live on 2026-12-20.
  privacySummary:
    `Elicit's privacy policy and terms were both last updated on September 12, 2023, and the policy has no sentence about AI training. Its help centre says PDFs you upload are encrypted, stay private to your account until you delete them, and are not added to its paper corpus. The only training statement on the pricing page is on the Enterprise card, which says there is no training on your data by default; it says nothing either way for the other plans. Keep unpublished manuscripts out unless your institution has agreed terms with Elicit.`,

  // Elicit pricing page and help centre article on usage limits, read live on 2026-12-20.
  planAdvice:
    `Start on Basic, the free plan: paper search is unlimited and you get limited use of the Research Agent and Research Reports. All features share one monthly usage pool, and when it runs out you can still search for papers until it resets. Plus, under Academic pricing, adds exports and more usage. Pro is the plan with the Systematic Review workflow, and Scale adds team collaboration. Pay when you keep running out of usage or need to export, and check the Academic switch on the pricing page first.`,

  triad: {
    bestAt: [
      `Finding relevant papers on a niche topic where keyword search fails`,
      `Pulling comparable data out of many papers into one table`,
      `Getting oriented in an unfamiliar literature quickly`,
      "Writing a first-pass Research Report that you can export and then check",
    ],
    okayAt: [
      `Comprehensive recall, which is exactly where the independent testing found it weakest`,
      `Very recent publications, where indexing lags`,
      `Interdisciplinary questions spanning academic and non-academic evidence`,
    ],
    avoid: [
      `Being your only literature search for anything that must be complete`,
      `Clinical or policy conclusions without full expert review`,
      `Questions whose evidence base is news, industry reporting, or anything unpublished`,
    ],
  },

  starterActions: [
    {
      title: "Ask a real research question in plain language",
      prompt: `What does the evidence say about [your specific question]? I want the strongest findings on both sides, not a consensus summary.`,
      whyHere: `The semantic search is the genuine advantage over keyword databases, and it only shows up when you stop writing keyword strings.`,
      tweak: `Compare the results against the same question in a keyword database. The overlap, and the gap, are both instructive.`,
    },
    {
      title: "Build one extraction table",
      whatItDoes: "Asks the Research Agent to pull named fields, such as sample size, method and outcome, out of every paper it found. Elicit's help centre says the separate Find Papers, Extract Data and Chat with Papers tools were folded into the Research Agent on 30 September 2026, so older walkthroughs show screens that no longer exist.",
      whyHere: `This is the time saving that justifies the tool, and it is the feature people discover last.`,
      tweak: `Start with three columns you would have written down by hand anyway. Ambitious tables are harder to verify.`,
    },
    {
      title: "Verify five cells against their sources",
      whatItDoes:
        "Clicks the link behind five cells in your extraction table and reads the passage each was taken from, checking the value matches.",
      whyHere: `The single most important habit to build with this tool, and the reason the citation links exist.`,
      tweak: `Pick the five that matter most to your argument, not five at random.`,
    },
    {
      title: "Run the same question in a database search and compare",
      whatItDoes:
        "Puts the same question, as a keyword search, into a conventional academic database and compares the two result lists side by side.",
      whyHere: `Directly exposes the recall gap the independent research identified, on your own topic.`,
      tweak: `Count what the other search found that this one missed. That number is your calibration.`,
    },
  ],

  pitfalls: [
    `**Vendor benchmarks and field performance diverge sharply.** Independent 2025 testing found screening sensitivity far below the vendor's reported figure when using realistic systematic review search strategies. Do not treat a search here as comprehensive.`,
    `**It is a supplement, never a substitute.** Run your proper database searches alongside it. Using this alone for anything that must be complete is a methodological error, not a shortcut.`,
    `**Extraction is fast and still needs checking.** Every cell links to its source passage because that link is meant to be followed. Cite what you verified, not what appeared in the table.`,
    "**It is built on published academic literature.** The Research Agent can reach the wider web, but current events, industry trends and unpublished work are a poor fit. It will not tell you that your question was a bad fit.",
    "**Usage is one shared pool, not a count per action.** Elicit's help centre says all features draw on the same monthly usage, and that once it runs out every plan can still use the Find Papers skill in the Research Agent until the pool resets. Pro and Scale can switch on extra usage with a monthly spending limit.",
  ],

  whereToNext: [
    { label: "Other research tools", categorySlug: "research-academic-tools" },
    { label: "Working with documents and PDFs", categorySlug: "document-pdf-processing" },
  ],
};
