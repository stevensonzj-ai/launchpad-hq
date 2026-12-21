import type { PlatformTutorialData } from "./types";

export const upstageSolarTutorial: PlatformTutorialData = {
  slug: "upstage-solar-getting-started",
  platformSlug: "upstage-solar",
  title: "Getting Started with Upstage",
  tagline:
    "Turns messy PDFs and scans into text that software can read — priced by the page, and built for people who write code.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  accessTier: "FREE",

  howItWorks:
    "You sign in to Upstage's console in a browser and, by Upstage's own description, drop a PDF or scan into its playground and press run. What returns is the same document as structured text, with headings, tables and paragraphs marked up. Adjust an option, run it once more, then download what comes back.",

  // Upstage console docs (Getting started), FAQ and sign-in page, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "To try it without an account, open the Playground at console.upstage.ai/playground. Upstage's FAQ says it is free with no login, and that inputs may be used for model improvement, so use a document that is not sensitive.",
      "To use the API, open console.upstage.ai/docs/getting-started and click \"Log in\" at the top right, then sign in with Google or create an account with an email and password.",
      "Click \"Create new key\" to get an API key.",
      "Pick a capability, such as Document parsing, and run the example code shown for it. Python, cURL and JavaScript versions are provided.",
      "When you move past testing, choose how to pay: \"Pay-as-you-go\", which charges your card each month, or \"Prepaid credits\".",
    ],
    sourceUrl: "https://console.upstage.ai/docs/getting-started",
  },

  whatItIs: [
    "**Two products share one name here.** Solar is Upstage's family of **models** — the AI \"brains\" that do the actual thinking — and it is not the part of Upstage that reads your documents. That work belongs to separate products called Document Parse, Document OCR and Information Extract, which take a PDF, a photographed form or a slide deck and hand back clean structured text.",
    "Upstage is a Korean company, now one of Korea's larger AI firms, and it sells both halves the same way: as an **API** — a way for programs to talk to each other without a person clicking — charged per page for documents and per chunk of text for Solar. There is no consumer app: you pay as you go, or take a prepaid commitment plan if you use it heavily.",
    "It also publishes some of its models as files anyone can download and run on their own hardware, under a licence Upstage wrote itself. The document engines are not published that way; those you rent.",
    "A layer called Upstage Studio sits on top, where you assemble the document steps into a workflow from a template rather than by writing code.",
  ],

  beforeYouStart: [
    "Upstage is sold to developers, and you will get further with it if you have someone who can call an API. That is a fact about the product, not about you — if what you actually want is to ask questions of one PDF and read the answers in a browser, Adobe's Acrobat AI Assistant on this site does that, and does not involve an account with a spending balance.",
    "Signup is self-serve — no sales call, no demo booking. The sign-in page offers Google or an email and password. When read on 20 December 2026, neither that page, the pricing page nor the FAQ advertised free credit for new accounts, so do not count on any. What is free is the Playground, which the FAQ says needs no login or payment method, and Studio's Free plan, which has a daily usage allowance and needs no payment details. Schools, hospitals and non-profits can apply for up to a year of free access through a separate programme.",
    "Beyond that you pay for what you use, either monthly on a registered card or from prepaid **credits** (the platform's unit of spend, drawn down as you go). Document Parse is priced per page with a Standard and a dearer Enhanced setting, plus an Auto mode that picks between them page by page; plain text extraction is cheaper still, and pulling named fields out of a form costs more. Prepaid commitment tiers add bonus credits and higher rate limits.",
    "The console, the documentation, the pricing page and the help centre are all in English and prices are quoted in US dollars. No regional restriction on signup is stated on any public page — though that is an absence of a rule rather than a published promise.",
  ],

  security: [
    {
      kind: "text",
      text: "Every document you send leaves your machine and is processed on Upstage's infrastructure. What happens to it next depends on which side of a line you are on. Upstage's terms of service, last revised 23 November 2026 and in force from 30 November 2026, say in Article 22 that the company does not store your inputs and outputs beyond what running the service needs, and will not use them for service improvement or AI model training without separate consent. Two cases are carved out: services provided free of charge, and services used with the \"Data Usage Permission Option\". Data from those may be used for service improvement and for AI research and development, training included, and the terms tell users of those services not to input personal data at all.",
    },
    {
      kind: "list",
      label: "Practical rules",
      items: [
        "Work out which side of that line you are on before you upload anything sensitive. The free Playground is on the free side: Upstage's FAQ says it needs no login and that any input may be used for model improvement. The terms exclude services \"temporarily provided free of charge for promotional purposes\" from the free-service rule, which leaves some doubt about promotional offers.",
        "Contributor mode is the paid, opt-in version of the same trade. Upstage's docs say it is off by default and chosen per request, by calling a model whose name ends in -contributor: those calls cost less, and their prompts and responses are stored with personal information masked and used for evaluation and training. Standard model calls are not stored or used for training, and opting out deletes the stored originals within five days.",
        "The Solar Chat demo is separate and says so: the privacy policy, last revised 23 November 2026, states that demo inputs and outputs are kept for three months with personal information masked and may be used for AI model training. Do not treat it as a private scratchpad.",
        "Article 22 also confirms the useful half — you keep ownership of what you put in and what comes out.",
      ],
    },
  ],

  // Upstage terms of service and privacy policy (both last revised November 23, 2026), Contributor mode doc and FAQ, read live on 2026-12-20.
  privacySummary:
    `Upstage's docs say it does not store or reuse data sent to its APIs unless you opt in to Contributor mode, a lower-priced version of some models where prompts and responses are stored, with personal information masked, and used for training. Its terms, in force from 30 November 2026, say paid data is not used for service improvement or training without consent, but data from free services may be, and they tell you not to put personal data into those. The free Playground and the Solar Chat demo are on the free side: the FAQ and privacy policy say inputs there may be used for model improvement. You keep ownership of your inputs and outputs.`,

  // Upstage API pricing page, Studio pricing page and FAQ, read live on 2026-12-20.
  planAdvice:
    `There are two separate price lists. The API is pay as you go: you are charged per page for the document tools and per amount of text for the Solar models, either monthly on a card or from prepaid credits. The prepaid commitment tiers (Explore, Build, Scale and Enterprise) add bonus credits, higher rate limits and faster support. Studio, the no-code layer, has its own plans: Free with a daily allowance, then Small and Large per seat, then Enterprise. Start with the Playground or Studio Free. The FAQ says unused credits and Studio subscriptions can be refunded within seven days of payment, and that bonus credits expire with the commitment period.`,

  triad: {
    bestAt: [
      "Turning documents software normally chokes on — scans, forms, slide decks, tables that run across a page break — into structured text with the layout preserved",
      "Volume: Upstage's published figure is about 0.6 seconds a page, or a hundred pages in under a minute",
      "Korean paperwork specifically — it reads `.hwp` and `.hwpx`, the Korean word-processor formats almost nothing outside Korea handles",
      "Giving you an exit: the downloadable Solar Open models move the language half of the stack onto your own hardware",
    ],
    okayAt: [
      "Being explored without code — Studio and the playground exist and Upstage says they are for non-developers too, but everything around them is shaped for engineers",
      "Everyday chatting — Solar Chat exists as a demo rather than a product, and this is not a chatbot company",
      "Single documents — the account, the balance and the per-page pricing are built for thousands of pages, not one PDF",
    ],
    avoid: [
      "Putting anything you'd mind being learned from through a free endpoint — the terms treat free-service data differently from paid (see Security)",
      "Using what it returns to build or improve a competing document model — the terms prohibit that outright, including indirectly through a third party",
      "Hardcoding a Solar version and walking away — Upstage has shipped Solar Pro 2, 3 and 4 inside roughly a year, and the older ones sit in the price table at different rates",
    ],
  },

  starterActions: [
    {
      title: "Run your worst scan through it first",
      prompt:
        "Upload a crooked phone photo of a printed form or receipt with a stamp across it, then compare the table it returns against the original page.",
      whyHere:
        "Document Parse ships against exactly these cases: Upstage's published fix list names 90 and 180 degree rotations, tilted scans, and tables that continue across a page break merged back into one.",
    },
    {
      title: "Parse the same page twice — standard, then enhanced",
      prompt:
        "Send a page thick with tables through the standard setting, then the same page through the enhanced setting, and put the two outputs side by side.",
      whyHere:
        "Upstage prices Enhanced well above Standard and now offers an Auto mode that chooses per page, so a few cents spent on your own documents tells you whether the dearer setting earns its price before you run ten thousand pages.",
      tweak:
        "Do it again on a plain page of body text. If the two outputs are identical there, you've learned the setting only matters for a subset of your documents.",
    },
    {
      title: "Compare plain text extraction against full parsing",
      prompt:
        "Run one scanned page through Document OCR, then the same page through Document Parse, and read both outputs.",
      whyHere:
        "Upstage prices Document OCR well below Document Parse because one returns the words and the other returns the words plus where they sat. Most people over-buy here.",
      tweak:
        "Use a page whose meaning lives in its layout — an invoice, a lab result, a timetable. That is where the cheap option falls down.",
    },
    {
      title: "Try a document workflow in Studio",
      prompt:
        "Open Upstage Studio on its Free plan, build or pick a document workflow that matches your document type, and run it against a few of your own pages.",
      whyHere:
        "Studio's Free plan needs no payment details and has a daily usage allowance with no feature limit, so it is a part of the platform you can judge before a card exists anywhere. When the allowance runs out, new jobs wait for the next day's refill.",
      tweak:
        "Note which steps the workflow chained together. That list is the shape of the job you would otherwise be writing code to do.",
    },
    {
      title: "Send the parsed text somewhere else and question it",
      prompt:
        "Take the structured output from a parsed invoice, paste it into the chat AI you already use, and ask it for the total, the due date and the vendor's tax number.",
      whyHere:
        "Document Parse's stated output formats are HTML and Markdown, chosen specifically so a language model can read them, and pasting the result somewhere neutral is the fastest test of that claim. Because the models and the parser are sold separately, it also tells you whether you need Upstage's models at all.",
      tweak:
        "Ask a question whose answer lives inside a table cell rather than a sentence. That is where a bad parse shows up.",
    },
  ],

  pitfalls: [
    "**The prepaid balance is not a spending cap.** Upstage's pricing page states that when your credits run out, usage is not interrupted — the charges go to your registered payment method instead. The FAQ describes a monthly postpaid billing limit that the organisation's Owner can set under Manage organization > Payment; set it before you run anything large.",
    "**A single setting can multiply your bill.** Standard and enhanced parsing live at the same endpoint, as do the two field-extraction tiers, and nothing warns you which one a script is using.",
    "**Every speed and accuracy number on Upstage's site is Upstage's own.** The 0.6-seconds-a-page figure, the \"5-10x faster than competitors\" claim and the published table-recognition scores are vendor benchmarks, not independent tests. Your documents are the only benchmark that binds.",
    "**The terms keep changing.** The version in force from 30 November 2026 replaced one that ran from 21 September to 29 November 2026, so if you read Upstage's data terms earlier this year, you did not read these.",
    "**Two names, two documentation trees.** The document engines are documented separately from Solar.",
  ],

  whereToNext: [
    { label: "Other tools that read documents for you", categorySlug: "document-pdf-processing" },
    { label: "More developer services like this one", categorySlug: "ai-apis-developer-services" },
    { label: "Running open models on your own machine", categorySlug: "local-open-source-ai" },
  ],
};
