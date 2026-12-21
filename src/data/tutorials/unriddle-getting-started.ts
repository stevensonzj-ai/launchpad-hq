import type { PlatformTutorialData } from "./types";

export const unriddleTutorial: PlatformTutorialData = {
  slug: "unriddle-getting-started",
  platformSlug: "unriddle",
  title: "Getting Started with Unriddle (now Anara)",
  tagline:
    "Read a stack of research papers by asking them questions — and click straight to the passage each answer came from.",
  archetype: "prompts",
  lastReviewedAt: "2026-09-09",
  accessTier: "FREE",

  howItWorks:
    "You upload your PDFs into a folder, then type a question in a panel beside them. The answer comes back with small numbered markers in it, each pointing at the source behind it. You go on asking, add more files, and write your own notes in the same window.",

  // Anara docs, Quickstart, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to anara.com and sign up with Google, Apple, Microsoft or your email address. Anara creates a workspace for you automatically.",
      "In the sidebar click \"Create\", then \"Upload file\", or drag a file into the window, and wait while Anara extracts the text.",
      "Open the file, type a question in the chat on the right and press Enter.",
      "Click a numbered citation in the answer to jump to the passage it came from.",
      "Put related papers in a folder and ask your question from the folder to search across all of them.",
    ],
    sourceUrl: "https://docs.anara.com/guides/quickstart",
  },

  whatItIs: [
    "Unriddle is a research workspace for reading papers. The company renamed it **Anara** in 2025 — unriddle.ai now redirects to anara.com — so the name on the site will not match the name that brought you here.",
    "The real alternative is attaching a PDF to a general chatbot, and the difference is that this keeps a library. Your papers stay uploaded between sessions, and a question can be aimed at a whole folder rather than one file.",
    "Those citation numbers are the point of the tool. Anara's help centre says clicking one opens the source document and scrolls to the exact passage the answer used, so checking a claim is meant to take a click rather than a re-read.",
    "There is also a writing editor in the same window, so a draft and the sources it rests on sit side by side instead of in two applications.",
  ],

  beforeYouStart: [
    "The free plan needs no card, and its allowance refreshes **daily** rather than monthly: Anara's docs say Free has a daily allowance and paid plans a weekly one. That makes the free tier usable for a reading week rather than a one-time trial.",
    "**One cap will decide whether this works for you: a single upload on the free plan is limited to 20MB or 120 pages.** A journal article fits with room to spare. A thesis, a textbook chapter set, or a scanned course reader often will not, and the limit is per file rather than per month, so it does not go away by waiting.",
    "Free connects to Zotero and Mendeley — the reference managers most students already keep their PDFs in — so an existing library can come across without re-uploading anything. The academic-database connectors start on the Plus plan, and cloud-storage connectors on the higher Pro plan. Most people reading this will not need either.",
    "When you run out, the tool stops rather than getting quietly worse: Anara's docs say new AI requests and imports can be blocked while your saved work stays accessible, and that the notice tells you whether waiting for the reset will restore access. Buying extra credits (the platform's unit of spend) is a paid-plan option only; free workspaces have to upgrade first.",
  ],

  security: [
    {
      kind: "text",
      text: "Anara's security page is specific for a product this size: encryption in transit and at rest, certification to ISO/IEC 27001:2022, and a statement that it sends only the passages relevant to your question to the AI provider, under zero-data-retention terms. It also says its SOC 2 Type II examination (an audit of how a company handles customer data) is in progress, not finished, and that uploaded files are stored in the United States.",
    },
    {
      kind: "text",
      text: "What the pages do not say matters as much. When read on 20 December 2026 the security page had no sentence promising that your documents or chats are never used to train AI. The binding privacy policy lists \"internal quality control and model training purposes\" among its uses of personal information, and its one explicit no-training sentence is scoped to data that comes from Google Workspace connections. If the answer matters to a supervisor or an institution, ask Anara in writing before you build a library.",
    },
    {
      kind: "list",
      label: "Where the stakes actually are",
      items: [
        "Unpublished work — a draft manuscript, a thesis chapter, a paper someone sent you before publication. Published papers are already public; those are not, and they are what a research tool ends up full of.",
        "If your work is funded, ethics-approved or otherwise regulated, check your institution's rules on cloud processing before the library gets large. Moving four hundred files later is a worse day than starting somewhere else.",
      ],
    },
  ],

  // Anara security page, privacy policy and terms, read live on 2026-12-20.
  privacySummary:
    `Anara's security page says it is certified to ISO/IEC 27001:2022 and that its SOC 2 Type II examination is still in progress. It says only the passages relevant to your question go to the AI provider, under zero-data-retention terms, and that files are stored in the United States. Read the privacy policy before uploading unpublished work: it lists internal quality control and model training among the purposes personal information may be used for, and its explicit no-training sentence covers only data from Google Workspace connections. The security page read on 20 December 2026 carries no blanket promise that your documents are never used for training. You can delete files or a whole workspace in settings.`,

  // Anara pricing page, usage and billing docs, and terms, read live on 2026-12-20.
  planAdvice:
    `Free is enough to test it on real papers: it has a daily allowance, a per-file size cap and the Zotero and Mendeley connectors. Plus moves you to a larger weekly allowance, bigger files, science-database connectors, folder collaborators and the option to buy credits. Pro is the step for scanned documents, since text recognition and figure understanding start there, along with cloud-storage connectors and a choice of models. The two Max plans multiply Pro's usage and add Deep Search, and Enterprise is where the health-records agreement and single sign-on sit. Yearly billing costs less per month. The terms say fees are non-refundable, though the docs say support can review a charge.`,

  triad: {
    bestAt: [
      "Finding which of your forty PDFs actually contains the thing you half-remember reading",
      "Pulling the same detail out of many papers at once — sample sizes, dates, effect sizes — into one table you can scan",
      "Getting a plain-language read on a paper from outside your field",
      "Keeping a library that persists, so next week's question does not start with re-uploading everything",
    ],
    okayAt: [
      "Questions about the open web — it can search, but a general chatbot handles anything not in your library better",
      "Scanned pages and figures — text recognition and image understanding start on the Pro tier, so a photographed page can upload fine and then behave as though it is nearly blank",
      "Writing prose. The editor is real and it cites as it goes, but this is a reading tool before it is a writing tool",
    ],
    avoid: [
      "Patient-identifiable or clinical material on any plan below Enterprise. The security page offers HIPAA support on request, and the agreement that actually covers patient records is available to Enterprise customers only.",
      "Routinely uploading paywalled PDFs from a university library subscription. The terms make you warrant you have the right to provide anything you upload, and a site licence to read a journal is not obviously a right to hand it to a third-party service.",
      "Group work on the free plan. Folder collaborators are listed from Plus upward and the free tier's description does not mention them, so a shared folder is not something to build a group project on without checking first.",
    ],
  },

  starterActions: [
    {
      title: "Ask one paper what it cannot show",
      prompt:
        "Read this paper and tell me three things in plain language: the question it set out to answer, what it actually found, and what the authors themselves say the study cannot show. Cite the passage for each of the three.",
      whyHere:
        "Because Anara's help centre says a citation click lands you on the passage the answer used, the third part is checkable in a way a summary is not: a limitation you cannot land on in the source is a limitation to distrust.",
      tweak:
        "Add \"and quote the sentence where they say it\" to make the check faster still.",
    },
    {
      title: "Turn five papers into one table",
      prompt:
        "Across every paper in this folder, build a table with one row per paper and these columns: authors and year, sample size, population studied, main outcome measured, headline result, and one line on the study's biggest limitation. Leave a cell blank rather than guessing, and cite each row.",
      whyHere:
        "Anara can create and edit spreadsheets from data in your documents and run small calculations on what it pulls out — so the comparison ends as a file you can sort, not a paragraph you have to re-read.",
      tweak:
        "Ask it to add a column for study design, then sort by it — the odd one out is usually the interesting one.",
    },
    {
      title: "Bring in the library you already have",
      prompt:
        "Across my whole library, which papers disagree with each other about their main finding? For each disagreement, name the two papers, state each one's position in a sentence, and cite the passage where each says it.",
      whyHere:
        "Those connectors being on the free plan is what makes a first session useful with a hundred papers in it rather than one.",
      tweak:
        "Run it again in a month; the same question over a bigger library is a different answer.",
    },
    {
      title: "Draft a paragraph where the citations come with it",
      prompt:
        "Using only the papers in this folder, draft one paragraph of about 150 words summarising what this literature agrees on and where it is unsettled. Attach a citation to every claim, and do not make a claim you cannot cite.",
      whyHere:
        "Anara lets you pick a citation format from a searchable catalog of styles and journals. Its own docs also say a citation beside a sentence does not by itself establish that the sentence is correct, so take that literally and open each one.",
      tweak:
        "Set your citation style in preferences before you start rather than reformatting afterwards.",
    },
    {
      title: "Look for what you have not read yet",
      prompt:
        "Based on what is already in this folder, what important work am I missing on this topic? List up to eight papers I do not have, with one sentence each on why it matters and how it relates to what I already have. Say clearly which ones you could not verify.",
      whyHere:
        "Anara searches published literature from inside the same window as your own files, so a new paper lands in the library it will later be questioned in — the specialist database connectors, though, start on the paid tiers.",
      tweak:
        "Ask for the five most-cited and the three most recent separately; they are rarely the same papers.",
    },
  ],

  pitfalls: [
    "A summary can read as complete and still have skipped the limitations section. The retrieval decides the answer: a passage that was never fetched is simply not in it, and nothing marks the hole. A confident three-line summary of a paper's findings that never mentions the small sample, the single site, or the funding source is the most common way this tool misleads a careful person.",
    "A citation being real is not the same as the citation supporting the sentence it is attached to. The format will be correct and the paper will exist. Whether that passage says what the claim says is the part only you can check.",
    "The rename catches people out in a specific way: a great many tutorials, reviews and course guides still say Unriddle and describe an older interface. If a walkthrough you find never mentions Anara, treat its screenshots and its stated limits as out of date.",
    "Your department's rule is the one that binds you, and nothing in the product signals where the line is. Anara publishes no position on acceptable academic use — no honest-use policy, no statement about coursework — and its terms contain no academic-integrity clause at all, while assigning you the rights to whatever it produces. Reading and searching with it rarely raises an eyebrow anywhere. Text its editor drafted, and citations it chose for you, are precisely what disclosure policies are written about, and those policies are usually set per course rather than centrally. Check the rule for the specific module before, not after.",
  ],

  whereToNext: [
    { label: "More PDF and document tools", categorySlug: "document-pdf-processing" },
    { label: "Research and academic tools", categorySlug: "research-academic-tools" },
    { label: "General AI chatbots", categorySlug: "text-conversational-ai" },
  ],
};
