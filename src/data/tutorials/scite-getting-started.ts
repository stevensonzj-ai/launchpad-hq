import type { PlatformTutorialData } from "./types";

export const sciteTutorial: PlatformTutorialData = {
  slug: "scite-getting-started",
  platformSlug: "scite",
  title: "Getting Started with Scite",
  tagline:
    "Checking whether a scientific paper has been backed up or shot down by the research that came after it.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  accessTier: "PREMIUM",

  howItWorks:
    "You type a paper's title or a research question into Scite's search box. Back comes the paper plus a breakdown of how later papers cited it, with the actual sentences quoted. You click a sentence to jump to the paper it came from, filter down to just the disagreements, and search again from there.",

  // Scite pricing page FAQ and Research Solutions help centre article "How can I find a citation?", read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to scite.ai/pricing, pick Basic or Pro and click \"Start free trial\". You create an account, and the plan you pick is the one you are enrolled in when the trial ends.",
      "Search for a paper you already know by its title to open its report.",
      "Read how many later papers support, contrast or simply mention it, then read the quoted sentences.",
      "Try a citation statement search: type a topic or a sentence and see what other researchers cited when writing about it.",
      "If you are only testing, cancel under Subscription before the trial ends to avoid being charged.",
    ],
    sourceUrl: "https://help.researchsolutions.com/hc/en-us/articles/31949288197396",
  },

  whatItIs: [
    "Scite is a search tool for scientific papers that does one unusual thing: rather than only counting how many times a paper has been cited, it reads the sentence around each citation and sorts it into **supporting**, **contrasting** or **mentioning**.",
    "Scite calls these Smart Citations. A paper with 400 citations that are nearly all passing mentions is a different animal from one with 40 citations where six later studies contradicted it — and a raw citation count hides that difference completely.",
    "It also has Scite Assistant, a chat box where you ask a research question in plain English and get an answer with links to the papers it drew from.",
    "Scite was bought by Research Solutions in November 2023 and now trades as \"Scite, LLC, a Research Solutions Company.\" It is still sold directly to individuals; the acquisition did not move it behind an institution-only door.",
  ],

  beforeYouStart: [
    "This is not free in the way most things on this site are: **Scite has no free plan.** Its pricing page lists Basic and Pro, each billed a year at a time, a way to put a whole team on Pro with one bill, and Enterprise through a sales team. Both Basic and Pro start with a 7-day free trial, you create an account to start it, and when the trial ends you are automatically enrolled in the plan you picked, so set a reminder on day one if you are only testing.",
    "Pro adds bigger collections, patent, clinical trial and grant data, and access to Scite's **API** (the route other software uses to pull Scite data). Both paid plans include a monthly allowance of **MCP credits**, the units spent when an AI assistant such as ChatGPT, Claude or Gemini pulls Scite data through its connector, with Pro's allowance far larger. When credits run out, the pricing FAQ says Basic, Pro and Team accounts can keep going on pay-as-you-go billing, which you switch on from the Subscription page with a monthly spending limit. The page shows only yearly billing and prints no month-to-month price.",
    "Before paying, check whether your university or employer already subscribes. Scite sells institutional plans through a sales team, and library access is how many people get in. Scite's pricing FAQ also offers students and academics a discount code if they recommend Scite to their institution by email and copy Scite in.",
    "**The coverage gap matters more than the price.** Scite's data-coverage page says it indexes over 323 million articles but holds only about 50 million of them in full text, and a Smart Citation can only be pulled from full text it holds. Its published partner list, 44 publishers and last updated September 2026, includes Wiley, SAGE, Cambridge University Press and the Royal Society of Chemistry, but does not name Elsevier, Springer Nature, Taylor & Francis, IEEE or Oxford University Press. Whole fields will look thinner on Scite than they are. Scite says it adds partners over time, so a publisher missing today may be covered later; check the coverage page rather than trusting a list you read once.",
    "The browser extension is a separate thing. Scite's extension page calls it a free extension; you may need to sign in once it is installed, which is worth checking on the day.",
  ],

  security: [
    {
      kind: "text",
      text: "Scite's privacy policy, effective 26 March 2026, says in so many words that Scite does \"not use Customer Data to train, fine-tune, retrain, or otherwise improve\" its AI systems, and its terms repeat the promise. For a tool where your searches reveal what you are working on before you publish it, that is worth more than it sounds.",
    },
    {
      kind: "list",
      label: "What still applies",
      items: [
        "Your searches, Assistant conversations and any documents you upload sit on Scite's servers, not your machine",
        "The same policy says account data is kept for up to 10 years after you close the account",
        "The policy says you can view, amend or delete your account information when signed in, and that Scite will delete retained data on request",
      ],
    },
    {
      kind: "text",
      text: "Scite's terms also limit what you may do with its classifications: you may not create derivative works from its Classifier Results, and you may not use or distribute them in a way that competes with or substitutes for the products of the publishers that license articles to Scite. The terms apply the same limits to AI answers and to data reached through the API or an AI assistant. If you were planning to bulk-export supporting and contrasting counts into a database or a paper of your own, read that clause first, noting that those terms carried no visible effective or last-updated date when read on 20 December 2026, so which version governs is not something the public page will tell you.",
    },
  ],

  // Scite Privacy Policy (effective March 26, 2026) and Terms of Service, read live on 2026-12-20.
  privacySummary:
    `Scite's privacy policy, effective March 26, 2026, says it does not use Customer Data to train, fine-tune, retrain or otherwise improve any AI system, and its terms repeat that for your inputs, outputs and queries. Your searches and Assistant conversations still sit on Scite's servers, and the policy says account information is kept for as long as you have an account and for 10 years after that, though it will delete data on request. Scite is owned by Research Solutions.`,

  // Scite pricing page and its FAQ, read live on 2026-12-20.
  planAdvice:
    `There is no free plan, so first check whether your university or employer already has Scite. If not, start the 7-day trial on Basic: it covers the Assistant, search, Smart Citation reports, collections and alerts, which is everything a beginner needs. Pro is for people who need API access, larger collections or patent, clinical trial and grant data. Both are billed yearly and the trial rolls into the plan you picked, so cancel before it ends if you are only testing.`,

  triad: {
    bestAt: [
      "Sanity-checking a paper you are about to build on — one glance at whether anything contrasts it",
      "Finding where a literature disagrees with itself, by filtering one paper's citations down to contrasting only",
      "Catching retractions (a journal formally withdrawing a paper) and editorial notices on work you have already collected",
    ],
    okayAt: [
      "General literature searching — it works, but the coverage gap above shapes what comes back",
      "Papers published in the last few months — nothing has cited them yet, so there is nothing for Smart Citations to classify",
    ],
    avoid: [
      "Treating \"contrasting: 0\" as a clean bill of health. Far more often it means nobody has cited that paper inside the full text Scite holds — which, for the publishers named above as missing, is a great many papers.",
      "Reading the supporting and contrasting labels as verdicts. A machine learning **model** (the AI \"brain\" doing the work) assigns them from a single sentence, and Scite's own help documentation describes a route for users to flag a misclassification for two experts to review. That route exists because the labels are sometimes wrong.",
    ],
  },

  starterActions: [
    {
      title: "Start with a paper you already half-trust",
      whatItDoes:
        "Search Scite for a paper you have cited before or are about to cite, and read the supporting, mentioning and contrasting split at the top of its report before you read anything else on the page.",
      whyHere:
        "Reading the split before the abstract inverts the usual order — you find out whether later work pushed back before you have formed a view of the paper. A Google Scholar count cannot answer that question at any point in the process.",
      tweak:
        "Try it on a paper you already know is contested and see whether the split matches what you know.",
    },
    {
      title: "Filter down to just the contrasting citations",
      whatItDoes:
        "On any report, set the classification filter to contrasting only, then read the quoted sentences that remain.",
      whyHere:
        "Contrasting is usually by far the smallest of the three buckets, so this one filter turns thousands of citations into a readable handful.",
    },
    {
      title: "Ask the Assistant a question instead of typing keywords",
      prompt:
        "What is the current evidence on whether intermittent fasting improves insulin sensitivity in adults without diabetes? Give me the strongest supporting studies, and any studies that contradict them, with citations.",
      whyHere:
        "Scite Assistant answers out of papers it holds in full text, including paywalled ones covered by its publisher deals, so asking for both sides at once is asking it to do the single thing its index is built for.",
      tweak:
        "Swap in your own question. The clause worth keeping is \"and any studies that contradict them.\"",
    },
    {
      title: "Put the badges on the search you already use",
      whatItDoes:
        "Install the Scite browser extension, then run a normal PubMed or Google Scholar search; Scite's badges appear alongside the results, and a panel appears at the side when you open a paper.",
      whyHere:
        "It injects Scite's classification into PubMed and Google Scholar results — pages Scite does not own — so the split reaches you inside the search tool you already use, with no second lookup.",
    },
    {
      title: "Run a finished reference list through Reference Check",
      whatItDoes:
        "Upload a manuscript PDF to Reference Check; Scite reports how each reference in it has been cited by others, flagging any that have been retracted or picked up editorial notices.",
      whyHere:
        "A retraction is the failure nobody catches by rereading their own bibliography, because the entry still looks fine; this checks the list you already wrote rather than helping you build a new one.",
      tweak:
        "Scite's feature pages describe Reference Check but its pricing table does not say which plan includes it, so expect to need the trial or a paid plan.",
    },
  ],

  pitfalls: [
    "Mistaking the Assistant for the citation data. They are two different things on one site: the Assistant writes you an answer, while Smart Citations hand you raw classified sentences. The second is what Scite is actually distinctive for, and it is the one people skip.",
    "Assuming \"supporting\" means somebody replicated the original. Scite's help centre describes supporting citations as generally reflecting \"successful replications or evidence otherwise consistent with the theory\", so the label covers more than strict replications.",
    "Reading Scite's headline figures as coverage. Its pages quote different totals: the pricing page says 300M+ scholarly sources, a machine-readable summary on its site says 315 million articles and 41 million full-text sources, and the data-coverage page says 323 million and 50 million. The coverage page is dated and the most specific; trust it.",
    "Judging the paid product by a public report page. One currently opens to anyone with the three counts visible, but the pricing table lists article Smart Citation reports as a Basic-plan feature — so how much of a report you can read without paying may already have narrowed and may narrow further. Treat the public page as a preview rather than the product.",
  ],

  whereToNext: [
    { label: "More research tools", categorySlug: "research-academic-tools" },
    { label: "AI chat assistants", categorySlug: "text-conversational-ai" },
  ],
};
