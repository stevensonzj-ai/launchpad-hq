import type { PlatformTutorialData } from "./types";

export const semanticScholarTutorial: PlatformTutorialData = {
  slug: "semantic-scholar-getting-started",
  platformSlug: "semantic-scholar",
  title: "Getting Started with Semantic Scholar",
  tagline:
    "A free, non-profit academic search engine — with AI features that cover far less than the search does.",
  archetype: "prompts",
  lastReviewedAt: "2026-09-15",
  accessTier: "FREE",

  howItWorks:
    "You type a research topic or a paper title into a search box and get a ranked list of papers. Open one and you see its summary, who cited it, and what it cited. Follow those links outward, save what matters, and the connections between papers become the thing you are actually browsing.",

  // Semantic Scholar tutorials page and FAQ, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to semanticscholar.org and type a topic or a paper title into the search box. You do not need an account.",
      "Narrow the results with the filters, such as Field of Study, a date range or \"This Year\".",
      "Open a paper and read its summary, then scroll to its citations and references.",
      "Filter the citing papers by how they cite it: Cites Results, Cites Methods or Cites Background.",
      "To save papers and get alerts, select \"Create Free Account\" in the top right corner.",
    ],
    sourceUrl: "https://www.semanticscholar.org/product/tutorials",
  },

  whatItIs: [
    "Semantic Scholar is a free academic search engine run by Ai2, the Seattle non-profit AI research institute founded in 2014 by the late Microsoft co-founder Paul Allen. Semantic Scholar itself launched in 2015.",
    "Its index spans all fields of science, assembled from partnerships with 50-plus publishers and scholarly societies, from data providers such as PubMed, arXiv and Springer Nature, and from papers found on the open web.",
    "The AI in it is not a chatbot. It ranks results by meaning rather than exact keyword matches, writes one-sentence paper summaries, classifies why one paper cited another, and recommends new papers based on what you save.",
    "It is mature rather than fast-moving. Its own release-notes page carries no entry newer than early 2024 — and the dates on that page are internally inconsistent, so read that as approximate rather than exact — while Ai2's newer research-agent work went into a separate product, Asta, launched in August 2025 and built on Semantic Scholar's own data. Nothing public says whether Ai2 intends to keep developing both. There is no shutdown notice and the service runs normally, so the honest position is that Semantic Scholar is stable and well-maintained rather than actively growing.",
  ],

  beforeYouStart: [
    "Nothing here costs money and nothing is being sold to you. Ai2 is a non-profit, and Semantic Scholar has no paid tier, no credits and no card field anywhere, so the will-I-need-to-pay question has a one-word answer, which is no. The funding comes from Ai2 rather than from you.",
    "You can search, open papers and read summaries without signing in at all. A free account, created with your institutional email, Google, Facebook or an email and password, adds three things: saved library folders, email alerts, and the research feed. If your university subscribes to journals, signing in through your institution (Semantic Scholar uses OpenAthens for this) also surfaces full text you already have access to.",
    "**The AI extras cover far less of the index than the search does.** The one-sentence summaries Semantic Scholar calls TLDRs are currently limited to computer science and biomedical papers; topic pages to computer science; and Semantic Reader, its in-browser paper reader, to papers from arXiv (a free site where physics, maths and computer-science papers are posted, often before formal publication). Search everything; expect the extras on a slice of it.",
    "**Ask This Paper**, the one place on the site where you type a question instead of keywords, is described in Semantic Scholar's FAQ as an experimental system that has only been tested on English-language papers and is available on a subset of them. Treat it as something to look for on the paper you open rather than something guaranteed to be there.",
  ],

  security: [
    {
      kind: "text",
      text: "This is one of the least worrying tools on this site. Ai2 is a non-profit, there is no card on file, and Semantic Scholar's FAQ states it does not collect sign-in information such as your username or password. Ai2's Privacy Notice, last updated 1 December 2026 with an effective date of 1 January 2027, is the document that governs. It covers Semantic Scholar and Ai2's other services together, says what you type into a prompt can be collected and used for research and development, and carries no promise specific to Semantic Scholar about AI training.",
    },
    {
      kind: "text",
      text: "The disclosure worth knowing is that two features send text to a third party. Semantic Scholar's FAQ says Ask This Paper queries OpenAI's API with the paper's content alongside your question, and that the on-click term definitions in Semantic Reader ask ChatGPT. The specific model named on that FAQ page looks out of date, so the durable fact is that your question leaves Ai2 for OpenAI rather than anything about which system answers it. Those are the two places it happens and nowhere else on the site.",
    },
    {
      kind: "list",
      label: "Two things to know about your own trail here",
      items: [
        "Author pages are built from publicly listed paper details whether or not you ever create an account — yours may already exist.",
        "The research feed is trained on what you save, so your library folders are a standing record of your interests held on Ai2's servers.",
      ],
    },
    {
      kind: "text",
      text: "Reading here exposes far less than pasting an unpublished manuscript into a chatbot. The papers and the citations between them are already public; that is the whole premise of the site.",
    },
  ],

  // Semantic Scholar FAQ and Ai2 Privacy Notice (last updated December 1, 2026, effective January 1, 2027), read live on 2026-12-20.
  privacySummary:
    `You can search and read without an account, and Semantic Scholar's FAQ says it does not collect sign-in information such as your username or password. Two features send text to OpenAI: Ask This Paper sends the paper's content with your question, and the term definitions in Semantic Reader ask ChatGPT. Ai2's Privacy Notice (last updated December 1, 2026) covers all its services together, says what you type or upload can be collected and used for research and development, and makes no promise specific to Semantic Scholar about AI training. Your saved library is held on Ai2's servers.`,

  // Semantic Scholar FAQ and About page, read live on 2026-12-20.
  planAdvice:
    `There is nothing to buy. Semantic Scholar is free and run by Ai2, a non-profit research institute, with no paid tier. Search and reading work without an account. Create a free account only when you want library folders, email alerts or research feeds, and sign in through your institution if your library subscribes to journals.`,

  triad: {
    bestAt: [
      "Following a citation trail in both directions — forward to who cited a paper, backward to what it cited",
      "Finding the paper you half-remember from a fragment of its title",
      "Judging whether a paper mattered, using citation counts and its \"highly influential citations\" flag",
      "Standing up a recurring email alert on an author, a paper or a topic",
    ],
    okayAt: [
      "Precise lookups — it ranks by meaning, which helps when you don't know the right keywords and gets in the way when you know the exact phrase you want",
      "The newest papers, where indexing and paper details catch up after publication",
    ],
    avoid: [
      "Systematic-review-grade searching. Semantic Scholar's FAQ states its search supports quoted phrases but not the `AND`/`OR`/wildcard syntax (it calls these boolean operators and wildcards) that a reproducible search strategy is written in.",
      "Any literature that lives in books. The same FAQ says book coverage is very limited and patents are not included, so a search here under-represents fields that publish as monographs rather than as journal articles. Semantic Scholar publishes no figure for how completely arts, humanities and law are represented either way, so run one search here against a subject database you already trust before relying on it for those.",
      "Reusing data pulled through the free API commercially without reading the licence. Ai2's API License Agreement, last updated 17 May 2023 and in force today, says the underlying data carries its own licences such as CC BY-NC, which excludes commercial use.",
    ],
  },

  starterActions: [
    {
      title: "Ask one paper a question in its own words",
      prompt:
        "What are the key results of this paper, and what did the authors say their method could not do?",
      whyHere:
        "Unlike Elicit, which answers from a pile of papers at once, this is scoped to the single paper on screen and returns supporting sentences lifted from that paper's own text — so the answer arrives with the evidence for checking it attached.",
      tweak:
        "Semantic Scholar offers starter questions like \"What is the baseline condition?\" — try one of those first to see the shape of a question it handles well.",
    },
    {
      title: "Walk the citation graph both ways",
      whatItDoes:
        "Open any paper and move between its references — what it cited — and its citations — who cited it. Then filter the citing papers by whether Semantic Scholar classified the citation as background, method, or result extension.",
      whyHere:
        "Google Scholar will tell you a paper was cited 4,000 times and stop there. Semantic Scholar labels the intent behind each citation, so you can skip the 3,900 that mention it in passing and go to the ones that built on the method.",
      tweak:
        "Sort the citing papers by most influential to find where this paper was central rather than a footnote.",
    },
    {
      title: "Teach the research feed in one sitting",
      whatItDoes:
        "Save five papers you consider relevant into a single library folder, toggle the Research Feed on for that folder, then rate what it suggests with More Like This and Less Like This.",
      whyHere:
        "Those numbers are Semantic Scholar's own: its FAQ says email alerts for a feed start once you have rated five relevant papers and three non-relevant ones. The feed recommends the latest research, which makes it a current-awareness tool rather than a search.",
      tweak:
        "Come back tomorrow. A newly created feed produces nothing on the day you make it, and refreshes daily after that.",
    },
    {
      title: "Read an arXiv paper in Semantic Reader",
      whatItDoes:
        "Open a paper hosted on arXiv and choose Semantic Reader instead of the plain PDF. Citations become cards you open in place instead of scrolling to the reference list, and terms with a dotted underline expand into a definition.",
      whyHere:
        "Semantic Reader is reading the same citation index as the search engine rather than only the file in front of it, so a cited paper's own one-sentence summary appears in the margin without you leaving the page.",
      tweak:
        "The skimming highlights are AI-drawn Goal, Method and Result overlays. Semantic Scholar's Reader page says they are available on desktop once you have at least one paper in your library.",
    },
    {
      title: "Notice what else is running on this data",
      whatItDoes:
        "Semantic Scholar offers its data to developers through an **API** (a way for programs to talk to each other without a person clicking). Its API page says most endpoints are open to the public without signing in, with rate limits, and that you can request a key. ResearchRabbit, for one, names Semantic Scholar among its data sources.",
      whyHere:
        "Scopus and Web of Science sell access to exactly this kind of data; Ai2 gives it away, which is why Semantic Scholar turns up under other products' hoods rather than only at its own address.",
      tweak:
        "If you are not building anything, the useful takeaway is that several tools you already use are reading this same index — and inherit its gaps.",
    },
  ],

  pitfalls: [
    "**The size of the index depends which page you read.** The search box on the home page currently says about 243 million papers, the search box on the FAQ page says 214 million, and the About page says \"over 200 million\". Treat any single figure as approximate.",
    "**Indexed does not mean readable.** Semantic Scholar links out to publishers. If a paper is paywalled you may land on a page asking you to buy it, and for some entries there is no link at all — just the title and its details.",
    "**The generated text is wrong in quiet ways.** Semantic Scholar's own FAQ warns that errors in its AI-generated features will mostly be subtle rather than obvious. Read the abstract before you cite the summary.",
    "**Author pages assemble themselves.** Papers get attached to the wrong person and one researcher can end up split across several pages. Claiming your page is how that gets fixed.",
    "**Its metrics are not the same as anyone else's.** Citation counts here differ from other sites because the index differs, and Semantic Scholar explicitly says its h-index should be treated as a single indicator and not used for comparative analysis or research assessment.",
  ],

  whereToNext: [
    { label: "Other research and academic tools", categorySlug: "research-academic-tools" },
    { label: "Working with PDFs and documents", categorySlug: "document-pdf-processing" },
    { label: "AI chatbots for general questions", categorySlug: "text-conversational-ai" },
  ],
};
