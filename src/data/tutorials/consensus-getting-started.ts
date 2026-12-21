import type { PlatformTutorialData } from "./types";

export const consensusTutorial: PlatformTutorialData = {
  slug: "consensus-getting-started",
  platformSlug: "consensus",
  title: "Getting Started with Consensus",
  tagline:
    "Ask a research question in plain English and get an answer built only from published papers — including the catch buried in the word \"published.\"",
  archetype: "prompts",
  lastReviewedAt: "2026-09-15",
  changelogUrl:
    "https://help.consensus.app/en/articles/11954907-consensus-product-changelog",
  accessTier: "FREE",

  howItWorks:
    "You type a research question into one search box in plain English, the way you'd ask a colleague. You get back a written answer with a citation attached to each claim and the papers listed underneath. Hover or click a citation to see the passage it came from, then ask a follow-up to narrow it.",

  // Consensus help centre: How to Create an Account, Understanding Effort Levels and The Consensus Meter, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to consensus.app and click \"Sign up\".",
      "Sign up with your email address (the name field is optional) or with Google, then enter the six-digit code Consensus emails you. It sends a new code each time you sign in.",
      "Type a research question in plain English into the search bar. Phrase it as a yes-or-no question if you want the Consensus Meter.",
      "Leave the effort selector next to the send button on Standard for a first search.",
      "Open the citations in the answer to check the passage behind each claim.",
    ],
    sourceUrl: "https://help.consensus.app/en/articles/10042637-how-to-create-an-account",
  },

  whatItIs: [
    "Consensus is a search engine for published science. It answers a question by finding papers and quoting them, rather than by writing from whatever it absorbed in training, and most of what it draws on has been **peer-reviewed** (checked by other scientists before a journal publishes it).",
    "It searches a collection that Consensus now puts at over 400 million papers, assembled from Semantic Scholar, OpenAlex, its own crawl of the scholarly web and publisher partnerships, and refreshed weekly. Some of its older help pages still give a figure half that size, so read the number as an approximate scale rather than a count.",
    "Ask a yes-or-no question and it adds the Consensus Meter: a tally of how the top papers it read came down — Yes, No, Possibly or Mixed — with the paper count behind each.",
    "It is deliberately narrow. It has nothing useful to say about news, markets, company documents, or any question whose evidence has not been published in a journal.",
  ],

  beforeYouStart: [
    "Free to use once you create an account: you sign up with an email address or Google and confirm a six-digit code sent to your inbox. Every plan has one monthly usage allowance shared across everything you do, including the research agent, paper search and data extraction. Consensus's help centre says a plain paper search uses the least of it, a Standard-effort answer more, and High effort more again; Max effort is for paid plans only. You can see what is left, and when it resets, under Settings > Usage.",
    "The plans are Free, Pro and Deep for individuals, with Teams and Enterprise above them. They differ in how much usage you get, not in which features exist, and Pro and Deep let you switch on extra paid usage past the limit with a spending cap you set. Students and faculty with a school email, and US clinicians, can claim a discount.",
    "Paying is for people running literature reviews week after week. A student settling an argument or anyone checking a health claim they read online will rarely reach the monthly ceiling.",
    "It runs in a browser, and Consensus's privacy policy also covers its own mobile apps for iOS and Android and its browser extensions. You can also use Consensus from inside other AI tools: its help centre has setup guides for ChatGPT, Claude and Microsoft 365 Copilot.",
  ],

  security: [
    {
      kind: "text",
      text: "Two Consensus documents say different things about what happens to material you upload. Its help centre says uploads are private and only accessible to you unless you share a Collection that includes them, and its privacy policy (last updated 9 December 2026) says your queries, content and uploaded files are never used to train AI models, whether its own or a third party's. Its terms of service (last updated 25 June 2025) separately grant Consensus an \"irrevocable, non-exclusive, royalty-free, fully-paid, transferable, sub-licensable, perpetual\" licence to use \"User Materials.\" The terms are the binding document, so that licence is what you are agreeing to, whatever the friendlier page says.",
    },
    {
      kind: "text",
      text: "The privacy policy is unusually specific about where your text actually goes: to produce results, Consensus sends your queries and your uploaded documents to models operated by OpenAI, Anthropic, Google and Baseten, which act as its service providers. It says it attaches no name, email or account identifier to that content, and that those providers may run their own safety checks and keep content briefly under their own terms. That is ordinary for a product of this kind, and it is worth knowing before you paste in anything you have not published.",
    },
  ],

  // Consensus privacy policy (last updated December 9, 2026), terms of service (last updated June 25, 2025) and help centre upload article, read live on 2026-12-20.
  privacySummary:
    `Consensus's privacy policy, last updated 9 December 2026, says your queries, content and uploaded files are never used to train AI models, its own or anyone else's. To produce answers it sends your questions and uploads to models run by OpenAI, Anthropic, Google and Baseten, without your name, email or account identifier attached. Uploads are private unless you share a Collection that includes them. The terms of service are broader than those pages: they grant Consensus a perpetual, sub-licensable licence over User Materials, so keep unpublished work out unless you accept that.`,

  // Consensus pricing page and help centre: Subscription Plans, Understanding Effort Levels and FAQs, read live on 2026-12-20.
  planAdvice:
    `Start on Free: every feature is there with limited monthly usage, which is enough to settle the occasional question. Usage is one shared allowance and deeper effort levels spend it faster, so most people run short only when they use High effort often. Pro expands the allowance for everyday research, and Deep gives the most for frequent literature reviews; both include Max effort and optional paid usage past the limit. Annual billing costs less than monthly. Students and faculty with a school email, and US clinicians, can claim a discount, and a university may already provide access, so check before paying. Refunds depend on your plan and location and are limited to a short window.`,

  triad: {
    bestAt: [
      "Settling a yes-or-no question about the evidence — \"does X help with Y\" — and seeing which way the papers actually went",
      "Finding the research behind a health or nutrition claim you saw somewhere else",
      "Getting oriented in a literature you have never read, in language you can follow",
      "Working across fields at once, since the index spans all scientific disciplines rather than one",
    ],
    okayAt: [
      "Very recent work — the index refreshes weekly, but journals and the aggregators it draws on lag publication themselves",
      "Languages other than English — Settings has a language dropdown for AI answers and summaries; test a search in your own language before relying on it",
    ],
    avoid: [
      "Treating the Consensus Meter as a verdict. Consensus's own help pages say the meter is \"not a perfect reflection of all the science on a topic,\" that it \"will occasionally incorrectly classify results,\" and that it \"does not always account for details included in the original question.\"",
      "Reading a blank or thin meter as \"there is no evidence.\" The meter needs at least five relevant papers among the top twenty before it displays at all, so its absence tells you about your search, not about the science.",
    ],
  },

  starterActions: [
    {
      title: "Ask it the yes-or-no way",
      prompt:
        "Does creatine supplementation improve cognitive performance in healthy adults?",
      whyHere:
        "The Consensus Meter only appears when your search is phrased as a yes-or-no question — the same topic typed as the keywords `creatine cognition` returns papers but no tally at all. Elicit, the closest comparison, treats both phrasings the same way and has no equivalent readout.",
      tweak:
        "Swap in any claim you have seen repeated online. The closer your wording gets to something a single study could actually test, the tighter the tally.",
    },
    {
      title: "Read the answer by its citations, not its prose",
      whatItDoes:
        "Hover or click each citation in the written answer to open the passage in the paper it came from, then check that the passage really says what the sentence claims.",
      whyHere:
        "Consensus's own limitations page says \"AI can misinterpret research\" — and a misreading looks exactly like a correct summary until you open the passage behind the link, which is one click away.",
    },
    {
      title: "Spend one high-effort search deliberately",
      whatItDoes:
        "Use the effort selector next to the send button to switch from Standard to High, then ask a question with two or three parts to it.",
      whyHere:
        "Effort levels are the same search box with a different budget behind them. Consensus's help centre says High runs multiple targeted searches and reads more full text than Standard, and that it uses more of your monthly allowance. It is the setting that finds the paper your first phrasing missed, at a cost you can watch under Settings > Usage.",
      tweak:
        "Ask the same question at both levels back to back and compare which papers only High surfaced.",
    },
    {
      title: "Filter by study design and re-run it",
      whatItDoes:
        "Click the Filter button, open the study design filters, choose Include or Exclude for the kinds of study you care about, click \"Apply filter\" and run your question again.",
      whyHere:
        "Consensus's filters cover publication year, open access, journal rank, citation count and study design, so one pass shows you how much of an answer rests on weaker kinds of study.",
      tweak:
        "Try the open-access filter too if you want papers you can read in full.",
    },
    {
      title: "Ask it what it cannot see",
      prompt:
        "What are the main gaps and unanswered questions in the research on [your topic], and which studies argue the evidence is still unsettled?",
      whyHere:
        "Consensus can only answer out of papers it retrieved, so it reports a gap only where some paper says there is one — it has no way to tell you about a question nobody has published on. Asking directly is where that limit becomes visible.",
      tweak: "Follow it with \"which of these findings failed to replicate?\"",
    },
  ],

  pitfalls: [
    "**A tally of published papers is not a tally of the evidence.** Studies that find nothing are far less likely to be published in the first place, so a meter reading \"Yes — 9 of 11 papers\" is counting what reached a journal, not measuring what is true. Consensus's limitations page admits its coverage is incomplete, but it never names this particular gap, so holding it in mind is your job rather than the product's.",
    "**Full text is uneven, and that shapes the answer.** Consensus has complete text for open-access papers and for publishers it has partnerships with — Wiley, Taylor & Francis, Sage, Oxford University Press and BMJ Group among them — and only the abstract and indexed details for everything else. An answer can lean on an abstract's headline finding while the caveats that qualify it sit behind a paywall.",
    "**Retracted papers — work a journal has formally withdrawn — are flagged, not hidden.** Consensus says papers identified as retracted are flagged and excluded from AI-generated analyses. If you are browsing a list of papers rather than reading the written answer, check for the flag before you cite anything.",
    "**\"Not enough evidence\" is a real answer here, and easy to misread.** Consensus says it will tell you when it cannot find sufficient relevant research rather than inventing a bridge, which is a genuine strength. But a beginner reads that as \"science has not looked at this\" when it usually means \"this phrasing did not retrieve it.\" Try the question a second way before you conclude anything.",
    "**Medical Mode is a different, much smaller collection.** Choosing it in the sources dropdown narrows you from the full index to roughly 8 million papers plus around 50,000 clinical guidelines from leading medical journals. That is the right trade for a clinical question and the wrong one for everything else — and it is easy to leave switched on by accident.",
  ],

  whereToNext: [
    { label: "More research tools", categorySlug: "research-academic-tools" },
    { label: "Working with documents and PDFs", categorySlug: "document-pdf-processing" },
    { label: "Learning and study tools", categorySlug: "education-learning-ai" },
  ],
};
