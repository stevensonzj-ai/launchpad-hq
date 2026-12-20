import type { PlatformTutorialData } from "./types";

export const reductoTutorial: PlatformTutorialData = {
  slug: "reducto-getting-started",
  platformSlug: "reducto",
  title: "Getting Started with Reducto",
  tagline:
    "Turns a messy PDF or scan into tidy, labelled text and tables for other software to use — a building block, not an app you chat to.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-09-09",
  accessTier: "FREE",

  howItWorks:
    "You sign in to Reducto's browser workspace, drag a document in, and wait a moment. Back comes the same document rewritten as tidy, labelled data — headings, paragraphs, table cells — shown beside the original page. Change a setting, run it again, and put the two results side by side to see where they differ.",

  // Reducto docs, Studio quickstart, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to studio.reducto.ai and sign up or log in. If you are the first person from your organization, you are asked to name it.",
      "On the Studio home screen, drop a document onto the Parse bar, or click \"Try a sample\" if you have nothing ready.",
      "Compare the parsed output with the original page.",
      "To pull out specific fields, click \"Create pipeline\", choose Extract, and add a file by dragging it in or clicking \"Browse files\".",
      "Under Schema, click \"Generate\" and describe what you want extracted.",
    ],
    sourceUrl: "https://docs.reducto.ai/studio-quickstart",
  },

  whatItIs: [
    "Reducto is a document parser: it reads a PDF, a scan, a spreadsheet or a Word file and hands back what was on the page as text, tables and figures with their positions marked, in a shape another program can read.",
    "It is a building block rather than a finished product. It will not chat with you about your document, summarise it, or keep a library of your files — it produces the clean input that a chatbot, a search tool or an automated workflow needs in order to be accurate.",
    "The company sells this to teams putting large document piles into AI systems, and says it has processed over a billion pages. Its browser workspace, called Studio, exists so you can watch what it produces before anyone writes a line of code.",
  ],

  beforeYouStart: [
    "**Reducto is built for people writing software, and its site assumes it.** That is a fact about the product rather than about you: it emits data for other programs to consume, not answers for a person to read. If what you want is to ask questions of a PDF and get a readable reply back, **ChatPDF** is the tool for that job and this site has a page on it.",
    "There is no sales gate on the entry plan. Reducto's pricing page lists a self-serve Standard plan that starts you with a pot of **free usage**, after which standard rates apply. Its Studio page says \"No setup, no install.\" The trade for that easy start is in the terms: content uploaded on Standard, free usage included, is used to train Reducto's models (see Security below).",
    "The two plans above Standard, Growth and Enterprise, are quoted by sales rather than published — and several of the data protections described under Security below start on those plans rather than the free one.",
    "Have a genuinely awkward document ready before you sign in. The reason anyone goes looking for a parser is a scanned invoice, a financial statement whose table runs over a page break, or a form somebody filled in by hand.",
  ],

  security: [
    {
      kind: "text",
      text: "Every tool in this category uploads your document; what differs with Reducto is what your plan lets it do next. Its terms of service, last updated November 23, 2026, open with a notice that on the Standard plan, including any free usage, Reducto uses the content you upload to train and evaluate its AI models and to improve its services for all of its customers. The no-code Studio a beginner would try first sits on that plan.",
    },
    {
      kind: "list",
      label: "What Reducto's own documents say",
      items: [
        "The terms say Reducto's team reviews content and selects it for training and evaluation, so its staff can see what you upload on the Standard plan. They also say the terms do not treat Standard-plan content as confidential.",
        "The licence you grant on Standard is described as worldwide, royalty-free, perpetual and irrevocable. The terms say it does not apply to content submitted under a Growth Plan Agreement or another signed agreement, and the pricing page lists a Zero Data Retention Agreement, a Business Associate Agreement for health records, and EU or Australian data residency from Growth upward.",
        "There is no general right to deletion on Standard. The terms say that if you upload something by mistake you can email a request with the subject line \"Deletion Request\", and Reducto will make commercially reasonable efforts to remove it, including from training sets, within 30 days, though copies may remain in backups.",
        "The retention windows in Reducto's docs are about API jobs: job IDs generally expire after 12 hours, and under its zero data retention policy processing artifacts are typically purged within 24 hours for the Growth and Enterprise tiers. The docs' security page now points to the Trust Center at trust.reducto.ai for current details. The terms add that Reducto configures third-party AI model providers for zero data retention.",
      ],
    },
    {
      kind: "text",
      text: "Practical version: on the Standard plan, test only with documents you would not mind Reducto's staff reading and its models learning from. Anything confidential needs a Growth or Enterprise agreement first.",
    },
  ],

  // Reducto terms of service (last updated November 23, 2026), pricing page and docs, read live on 2026-12-20.
  privacySummary:
    `Read this before uploading anything real. Reducto's terms, last updated November 23, 2026, say that on the Standard plan, including any free usage, it uses the content you upload to train and evaluate its AI models, and that its staff review content to select it for training. The terms give no general right to have content deleted; for a mistaken upload you email a deletion request and Reducto says it will make reasonable efforts within 30 days. That licence does not apply under a Growth Plan Agreement or another signed agreement, where zero data retention and health-record agreements are offered. Reducto says it configures outside AI model providers for zero data retention.`,

  // Reducto pricing page and terms, read live on 2026-12-20.
  planAdvice:
    `Standard is the self-serve plan: it starts with free usage, then charges standard rates per page, and includes Studio seats for a small team. The deep variants of each endpoint cost more, so start with the plain ones. Move to Growth, which is arranged with sales, when your documents are confidential: the terms' training licence does not apply under a Growth agreement, and that is where zero data retention, health-record agreements and regional data residency are offered. Enterprise adds private deployment and single sign-on.`,

  triad: {
    bestAt: [
      "Complicated tables — merged cells, nested headers, rows that continue after a page break — which is the specific failure that sends people looking for a parser in the first place",
      "Scans and photographs of pages, where the text has to be recognised off the image before anything else can happen",
      "Showing its working: results link back to the exact region of the page a value came from, so you can check a number instead of trusting it",
      "Feeding other software — 30+ file types in, one consistent shape of data out, so a spreadsheet, a slide deck and a scanned form all arrive looking the same",
    ],
    okayAt: [
      "Being explored without code. Studio is real and included on the free plan, but it is built for people who will eventually write some",
      "Handwriting and less common languages. Reducto claims broad support; that is a claim to test on your own worst page",
      "One-off jobs. Nothing stops you parsing a single PDF, but you are wiring up an industrial machine to open one envelope",
    ],
    avoid: [
      "Asking questions about a document — it hands the contents to something that can",
      "Being the finished workflow. There is no inbox to forward invoices to and no approval queue for a person to sign off in; Reducto stops at producing the data and assumes your system takes it from there",
      "Trusting published head-to-head benchmarks, Reducto's own included. It publishes comparisons against named rivals on its site; treat those as a hypothesis to test on your documents, not a result",
    ],
  },

  starterActions: [
    {
      title: "Feed it your worst table",
      whatItDoes:
        "You upload a financial statement or invoice whose largest table spans a page break, then check whether the rows after the break stayed in the right columns.",
      whyHere:
        "Tables are the reason this category exists, and when a number lands in the wrong column the marked cell positions let you see where it came from rather than guessing. A parser that returns only text gives you no way to tell a misread character from a broken layout.",
      tweak:
        "Run the same file twice with one setting changed. Where the two runs disagree is where the document is genuinely ambiguous.",
    },
    {
      title: "Photograph a page and parse the photo",
      whatItDoes:
        "You photograph one page of a printed form with your phone, upload it, and compare the result against the same page exported as a PDF.",
      whyHere:
        "Reducto takes JPEG, PNG, HEIC and TIFF alongside PDFs, so one pipeline handles a phone snap and a born-digital file. That is the case that separates a parser from a text extractor: a clean PDF already contains its text and almost anything can read it.",
      tweak:
        "Then photograph the same page badly on purpose, at an angle and half in shadow, and find where it stops coping. Knowing the boundary is worth more than knowing the best case.",
    },
    {
      title: "Ask for four fields instead of the whole document",
      whatItDoes:
        "You list the four values you would otherwise type into a spreadsheet from the document, then ask for exactly those four and nothing else.",
      whyHere:
        "Parse and extract are separate products here with separate prices, because they are separate jobs: parse hands you the whole document, extract hands you the four values you were going to copy out of it anyway. Choosing the wrong one is the commonest way to overpay in this category.",
      tweak:
        "Ask for a field that genuinely is not in the document. How a tool behaves when the answer is absent tells you more than how it behaves when it is there.",
    },
    {
      title: "Price your real workload before you decide you like it",
      whatItDoes:
        "You multiply your monthly page count by the published rate for the endpoint you need, then check that total against the free balance you start with.",
      whyHere:
        "Reducto publishes a per-endpoint rate card — parse, extract, deep extract, split, deep split, classify and edit each priced separately — so you can cost a project off the pricing page without a sales call. Most vendors in this category quote by conversation, which makes the arithmetic somebody else's.",
      tweak:
        "Do it twice, once for the pages you have today and once for ten times that. The second number is what decides whether this becomes infrastructure or stays an experiment.",
    },
  ],

  pitfalls: [
    "**The free usage is a balance, not a monthly allowance.** The pricing page says standard rates apply after it, which reads as one pot you spend down rather than something that resets. Bulk-parsing a back catalogue is exactly how you would burn through it without noticing.",
    "The endpoint names **are** the pricing, and the \"deep\" variants currently cost roughly double their plain counterparts on the published rate card. Reaching for the strongest option by reflex is the expensive habit here.",
    "Upload limits depend on how you send the file, not on the file. Direct upload is currently capped at 100MB, a presigned upload at 5GB, and passing a link has no stated cap — so \"too big\" usually means you used the wrong door rather than that the document is unsupported.",
    "**This company is moving fast.** Its terms were rewritten on November 23, 2026 to state that Standard-plan content trains its models, and its docs have moved security details to a separate Trust Center. Product names, endpoints, prices and data terms are worth re-checking against its own pages before you build anything on them.",
  ],

  whereToNext: [
    {
      label: "Other ways to get answers out of documents",
      categorySlug: "document-pdf-processing",
    },
    {
      label: "More developer services like this one",
      categorySlug: "ai-apis-developer-services",
    },
    {
      label: "Reading long documents rather than parsing them",
      categorySlug: "research-academic-tools",
    },
  ],
};
