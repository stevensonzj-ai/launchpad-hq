import type { PlatformTutorialData } from "./types";

export const researchRabbitTutorial: PlatformTutorialData = {
  slug: "research-rabbit-getting-started",
  platformSlug: "research-rabbit",
  title: "Getting Started with ResearchRabbit",
  tagline:
    "Start from one paper you trust and let the citation trail lead you to the rest.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-09-15",
  changelogUrl: "https://www.researchrabbit.ai/releases",
  accessTier: "FREE",

  howItWorks:
    "You look up a paper you already trust and add it as a Seed, then click Grow. ResearchRabbit fans out from it, showing related papers as a list beside a map of dots and connecting lines. You skim, add the best ones as new Seeds, and the map rebuilds, so each round widens the net.",

  // ResearchRabbit help centre, "How to use ResearchRabbit: a step-by-step guide" and "Sign up for ResearchRabbit", read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to researchrabbit.ai and click \"Sign Up\". Sign up with Google, or with an email address and password, and stick to one: the help centre says the two create separate accounts.",
      "Verify your email with the code ResearchRabbit sends, then name your first project.",
      "Click \"Start a new Search\" and add one or two papers you trust as Seeds, by title or by DOI.",
      "Click \"Grow\". Recommended papers appear as a list and as dots on a map.",
      "Add a relevant paper as a new Seed and watch the map update, then save what you want to keep to a Collection.",
    ],
    sourceUrl: "https://learn.researchrabbit.ai/en/articles/12439939-how-to-use-researchrabbit-a-step-by-step-guide",
  },

  whatItIs: [
    "ResearchRabbit is a discovery tool for academic literature. You give it a few papers you already know are relevant, and it recommends more by following **citations** (the earlier work a paper refers to, and the later work that refers back to it) across a database it currently describes as more than 320 million articles — a figure that has moved upward since its 2025 relaunch, so treat it as approximate.",
    "It is not a chatbot. There is no box to ask a question in, and it does not summarise papers or write anything for you — the vendor's help centre says ResearchRabbit \"does not use large language models to power its core recommendation algorithms.\" What it does instead is arithmetic on a citation network.",
    "Since May 2025 it has been owned by Litmaps, the New Zealand company behind the literature-mapping tool of the same name; ResearchRabbit's own site now carries a \"© 2026 Litmap Ltd\" footer. The product was rebuilt and relaunched in October 2025, and its paid tier arrived with that relaunch.",
  ],

  beforeYouStart: [
    "Free to use after a sign-up at researchrabbit.ai, with no card required. The pricing page currently lists the free plan as free forever, and the help centre explains the arrangement in the vendor's own words: \"Our small team operates thanks to the income we receive from RR+ subscriptions.\" That is the company's own current wording for its commitment, not a guarantee anyone else is making. It is funded by paying users rather than by advertising.",
    "**The free-tier ceiling that will actually stop you is the cap on seed articles**, seed articles being the papers you hand the tool to search out from. The free cap is generous for finding your way into a topic and tight for a full systematic review. ResearchRabbit+ (billed annually or month to month, with discount codes offered for many countries, so what you pay may differ) raises that cap several times over and adds filters, alerts, two-way Zotero sync, risk flags on papers, as many projects as you need and a search history with no time limit. The help centre's comparison says the free plan covers a single project and keeps only your recent search history.",
    "Bring one paper you already trust — a title, or the link to it. The tool is only as good as what you seed it with, and starting from a bare keyword gives it far less to work from than starting from a paper.",
    "It only knows what its sources know. By the vendor's own account the catalogue comes from Semantic Scholar, Crossref and OpenAlex, reached through parent company Litmaps; a university library evaluation names a slightly different set and says the provenance of further sources is unclear. Either way it is strong on journal articles and conference papers, and thin on books, theses, government reports and other work that was never indexed as a journal article.",
  ],

  security: [
    {
      kind: "text",
      text: "ResearchRabbit sits at the gentler end of the AI-privacy spectrum, and for a structural reason rather than a promise: you are not pasting text into it. What it holds is a record of which published papers you saved, how you grouped them, and any notes you wrote — not your manuscript, not your data, not your unpublished work.",
    },
    {
      kind: "list",
      label: "What it does hold about you",
      items: [
        "Your account email, and the papers in your library and collections",
        "Your notes, labels and colours — yours to write, but stored on their servers",
        "Whatever you imported from Zotero: the reference records, not the attached PDFs",
        "Any collection you share by link — a public link means exactly that, anyone holding it can read the collection",
      ],
    },
    {
      kind: "text",
      text: "Two honest caveats. Your collection is a map of what you are working on, which is more revealing than it first looks; if the topic itself is confidential, keep it out of a shared collection. And the vendor's two documents say different things about AI. Its help centre says \"We don't train AI models using your articles or notes\" and that it does not sell or expose them to third parties. Its Privacy Notice, last updated November 7, 2025 and written for parent company Litmap Limited, says it offers AI features through outside providers including Databricks and OpenAI, and that your input, output and personal information are shared with and processed by them. The notice also says its servers are in the United States. Both can be true, since sharing data for processing is not the same as training on it, but read the notice before you put sensitive notes in.",
    },
  ],

  // ResearchRabbit help centre article "How ResearchRabbit uses your Data" and the Privacy Notice on researchrabbit.ai (last updated November 7, 2025), read live on 2026-12-20.
  privacySummary:
    `You do not paste text into ResearchRabbit, so what it holds is your account, your saved papers and your notes. Its help centre says it does not train AI models on your articles or notes and does not sell or expose them to third parties. Its Privacy Notice (last updated November 7, 2025) says it provides AI features through outside providers including Databricks and OpenAI, which process your input and personal information, and that its servers are in the United States. A collection shared by public link can be viewed by anyone who has the link.`,

  // ResearchRabbit pricing page and help centre article "ResearchRabbit Free vs RR+", read live on 2026-12-20.
  planAdvice:
    `Start on the free plan. ResearchRabbit calls it free forever, and it includes search across the whole database, the live map, collections, notes, sharing and the Zotero importer. The limits you will feel are a cap on Seeds, a single project and a short search history. ResearchRabbit+ raises the Seed cap several times over and adds filters, alerts, two-way Zotero sync and risk flags on papers. Pay if you are doing a large literature review. If your university has a licence, signing up with your university email gives you ResearchRabbit+ automatically.`,

  triad: {
    bestAt: [
      "Finding papers a keyword search misses, by following citations outward from one you already have",
      "Getting oriented in an unfamiliar field quickly — the map shows which papers everything else hangs off",
      "Working backwards from a recent paper to the foundational ones it rests on",
      "Keeping a growing reading list organised in collections, with notes and a Reading List for what you mean to read next",
      "Handing a reading list to a supervisor or co-author as a shared link",
    ],
    okayAt: [
      "Starting from keywords alone — it will do it, but it is built to start from papers",
      "Author-based discovery — a route through authors exists, though a reviewer who tested the rebuilt tool rated it the least useful of the recommendation types",
      "Telling you whether a paper is any good — it shows you how connected a paper is, which is not the same thing as how sound it is",
    ],
    avoid: [
      "Systematic reviews that need a reproducible, documented search. A university library evaluation found results can differ depending on whether you search by title or by identifier, and that you cannot search across all its underlying sources at once — both are problems for a method section you have to defend.",
      "The map's vertical axis is not a quality ranking. It plots citation count, which is partly just an age effect: old and fashionable papers ride high, and a strong 2026 paper sits at the bottom because nobody has had time to cite it.",
      "Using it as your only search. Following citations works outward from what is already connected, so a genuinely isolated or brand-new paper is precisely the kind it will not surface.",
    ],
  },

  starterActions: [
    {
      title: "Seed it with one paper you already trust",
      whatItDoes:
        "Click \"Start a new Search\", look up a paper by its exact title or its DOI, add it as a Seed, then click Grow. You get a list of recommendations down one side and a map beside it, where the horizontal axis is publication date, oldest to newest, and the vertical axis is citation count. Recommended papers show as hollow dots, and papers you have already saved take a colour.",
      whyHere:
        "Connected Papers builds one graph per origin paper and hands it to you finished. ResearchRabbit rebuilds the map each time you add or remove a Seed, so the first Seeds you pick shape every round after them.",
      tweak:
        "Add two or three seeds rather than one. The recommendations tighten noticeably once the tool can see what your papers have in common.",
    },
    {
      title: "Walk backwards, then forwards, from the same paper",
      whatItDoes:
        "In the Grow tab, add the best-connected **Refs** of your Seeds to see what they were built on, then the best-connected **Cites** to see what came after. For a single paper, open a Rabbit-hole and choose Refs or Cites; your base map stays where you left it, and you can merge what you find back in as Seeds.",
      whyHere:
        "The ranking behind these views is arithmetic, not taste: the vendor's help centre says \"Influence comes from both the number and the quality of citations.\" That makes a well-cited older paper's Cites the fastest honest way to find out whether its conclusion actually survived, something a similarity-based map like Connected Papers, which does not separate direction at all, cannot tell you.",
      tweak:
        "An empty Cites list usually means the paper is too recent to have been cited yet, not that it was ignored.",
    },
    {
      title: "Use Similar Work when the citation trail goes cold",
      whatItDoes:
        "Open a paper and click **Similar**. The help centre says this shows papers that often appear in the same reference lists as the one you are looking at, so they are likely to cover the same topic even if they do not cite each other. The results open as a Rabbit-hole, and you can merge the useful ones back into your map as Seeds.",
      whyHere:
        "Knowing which view follows direct citations and which follows shared reference lists is the difference between using ResearchRabbit and clicking around it. It keeps Similar, Cites and Refs on separate buttons and makes you pick one, which is more work and more control over what you are actually asking for.",
      tweak:
        "If Refs and Cites keep returning the same clique of papers, that is the signal to switch to Similar.",
    },
    {
      title: "Pull your Zotero library in",
      whatItDoes:
        "Under Profile, then Account Settings, then Preferences, choose Link Zotero and accept the default permissions on Zotero's screen. Then use the Zotero button on the Library page to choose a Zotero collection, pick which articles come across, and say which ResearchRabbit collection they land in. This free importer is a manual import you re-run when you want it, and it runs one way. To get papers back out to Zotero you export a BibTeX or RIS file from ResearchRabbit and import it on the Zotero side.",
      whyHere:
        "Two-way sync now exists, but it is part of ResearchRabbit+. On the free importer nothing syncs back, so whichever side you last edited is the side that is correct, and nothing tells you which that was.",
      tweak:
        "Import one narrow Zotero collection rather than your whole library — the help centre warns that large Zotero libraries take a while to load.",
    },
    {
      title: "Save a collection and share the link",
      whatItDoes:
        "Group what you have found into a collection, then share it, either by inviting named people as viewers or editors or with a public link that anyone holding it can view but not change. The pricing page lists unlimited collections and collaboration on the free tier.",
      whyHere:
        "Sharing a collection is a different thing from emailing a bibliography: people you invite as editors can add to it. And unlike the seed ceiling, collections are a part of the product the free plan does not meter.",
    },
  ],

  pitfalls: [
    "Seeding with a review article floods you. Reviews cite hundreds of papers, so Earlier Work comes back enormous and undifferentiated. Seed with primary research papers and let the reviews surface as recommendations instead.",
    "It is very easy to keep exploring and never start reading. Every paper opens three more routes, and the design rewards that. Decide how many rounds you will do before you open it.",
    "The catalogue lags publication. A paper that came out last month may not be in there yet, and the citations to it certainly will not be — so recency is the one thing you should not trust it on.",
    "A paper appearing in the map is not a paper you can read. ResearchRabbit surfaces the record; it does not tell you whether the full text is open, paywalled, or behind a subscription your institution lacks.",
    "\"Recently Found\" is a holding pen, not a collection. Saved papers land there by default, and if you never move them into real collections you end up with one long undifferentiated list — which defeats the organising that is half of what the tool is for.",
  ],

  whereToNext: [
    { label: "More research tools", categorySlug: "research-academic-tools" },
    { label: "Working with PDFs", categorySlug: "document-pdf-processing" },
    { label: "AI chatbots", categorySlug: "text-conversational-ai" },
  ],
};
