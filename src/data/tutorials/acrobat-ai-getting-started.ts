import type { PlatformTutorialData } from "./types";

export const acrobatAiTutorial: PlatformTutorialData = {
  slug: "acrobat-ai-getting-started",
  platformSlug: "adobe-acrobat-ai-assistant",
  title: "Getting Started with Acrobat AI Assistant",
  tagline: `Ask questions of a long PDF and get cited answers — inside the reader you probably already have.`,
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://helpx.adobe.com/acrobat/using/whats-new.html",
  accessTier: "PREMIUM",

  howItWorks:
    `Open a document in Acrobat or Reader and ask about it in plain language. It answers, with citations pointing to the passage each answer came from; you click a citation to check it, then ask the next question.`,

  // Adobe help, 'Use AI Assistant to get answers in your PDF' (updated Oct 22, 2026), read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Open a PDF in Acrobat, signed in with your Adobe account.",
      "Select AI Assistant.",
      "Pick one of the suggested questions or type your own in the message field, then select Submit.",
      "Select a source number in the answer to jump to the passage it came from, and read that passage.",
      "To ask across several files, select Add files to create a PDF Space.",
    ],
    sourceUrl: "https://helpx.adobe.com/acrobat/desktop/use-acrobat-ai/generative-ai-features/ai-get-answers.html",
  },

  whatItIs: [
    `A question-and-answer layer over PDFs and other documents, built into software most people already have installed.`,
    "Included in Adobe's paid Acrobat Studio plan, not in Acrobat Standard or Pro. Adobe also sells an add-on, Acrobat AI Assistant Plus, which its help page says works with free and paid individual Acrobat plans, and Acrobat Express is marketed as AI-powered. Without one of those, Adobe's usage policy says you may get a limited number of complimentary requests to try it.",
    `Grounded in your documents, with citations back to source passages rather than free-form generation.`,
    `Able to work across multiple documents at once, which is where it beats reading them individually.`,
  ],

  beforeYouStart: [
    "**This is paid for regular use.** When this guide was first checked, Adobe's plans page said Acrobat Studio \"includes everything in Acrobat Pro, plus AI Assistant\"; on 20 December 2026 its comparison table still ticks the AI rows for Studio only, so Standard and Pro do not have it. The other route is the Acrobat AI Assistant Plus add-on, which Adobe's help page says works with free and paid individual plans and is bought from your Adobe account under Plans, then Add-ons. Signed-in Reader users can see the AI tools, and Adobe's usage policy says a limited number of complimentary requests may be offered to try them. Acrobat Express is marketed as AI-powered document insights; check what your plan names before you rely on it.",
    `Pricing has changed since launch and is bundled differently across several Adobe tiers. **Check Adobe's current plans page for the figure that applies to you** rather than relying on a quoted price from an article.`,
    `It works on scanned documents by running text recognition first, but quality drops on poor scans. A bad photograph of a page produces bad answers.`,
    `It answers about your documents, not about the world. It is not a general assistant and does not try to be.`,
  ],

  security: [
    {
      kind: "text",
      text: "This is the reassuring page in a category where most are not. Adobe's security post for AI Assistant says it does not use customer data to train or fine-tune language models, and that the Microsoft Azure OpenAI service it uses is contractually prohibited from training on that data or reviewing it by hand. The same post says the uploaded document, your prompts and the answers are deleted from Adobe's cloud after 12 hours, apart from chat history you keep and anything you report.",
    },
    {
      kind: "list",
      label: "What that does and does not mean",
      items: [
        `Your documents are still transmitted for processing — "not used for training" is not the same as "never leaves your device".`,
        "On a personal account, Adobe may still analyse content stored on its servers to improve its products (not to train generative AI) unless you switch off content analysis in your account preferences. Business and school accounts are opted out automatically.",
        "Adobe publishes guidance for users and organisations on turning the generative AI features off.",
        `Genuinely regulated material still deserves an explicit policy decision rather than an assumption.`,
      ],
    },
    {
      kind: "text",
      text: `Worth noticing why this page reads calmer than its neighbours: the vendor made a **narrow, checkable commitment** and stated it plainly. That is what a good data posture looks like written down, and it is a useful benchmark to hold other tools against when their answer is longer and less specific.`,
    },
  ],

  // Adobe AI Assistant Plus help page, Content Analysis FAQ (Jun 4, 2026) and business.adobe.com security post for AI Assistant, read live on 2026-12-20.
  privacySummary:
    `Adobe says it never uses your documents to train AI models, and its security post for AI Assistant says the outside model service it uses is contractually barred from training on them. Documents are processed in Adobe's cloud; the same post says the document, prompts and answers are deleted after 12 hours, apart from chat history you keep and content you report. On a personal account, Adobe may analyse content stored on its servers to improve its products unless you turn off content analysis in your account preferences.`,

  // adobe.com/acrobat/plans.html and the AI Assistant Plus help page (Aug 18, 2026), read live on 2026-12-20.
  planAdvice:
    `AI Assistant comes with Acrobat Studio, or as the Acrobat AI Assistant Plus add-on to a free or paid individual Acrobat plan; Standard and Pro on their own do not include it. Studio shows a free trial on Adobe's plans page, so start there. Watch the billing term: plans are sold monthly, annually billed monthly, or annually prepaid, and Adobe charges a fee for cancelling an annual commitment after the first 14 days.`,

  triad: {
    bestAt: [
      `Finding specific information in a long document quickly`,
      `Summarising a dense report before deciding whether to read it`,
      `Comparing several documents that cover the same ground`,
      `Answering with citations you can jump to and verify`,
    ],
    okayAt: [
      `Poor-quality scans, where text recognition limits everything downstream`,
      `Complex tables and figures, which it reads inconsistently`,
      `Documents in languages outside its supported set`,
    ],
    avoid: [
      `Relying on a summary of a contract or legal document without reading the relevant clauses yourself`,
      `Treating it as a general assistant — it answers about your files, nothing else`,
      `Extremely long documents where an important detail could sit outside what it weighted`,
    ],
  },

  starterActions: [
    {
      title: "Ask what a document is before asking what it says",
      prompt: `What kind of document is this, who produced it, and who is it addressed to? Then tell me what it's trying to get the reader to do.`,
      whyHere: `Orientation questions produce better follow-ups than summary requests, and the answer tells you whether it understood the document at all.`,
      tweak: `If it misidentifies the document type, treat everything after that with suspicion.`,
    },
    {
      title: "Ask a question you already know the answer to",
      whatItDoes:
        "Asks the assistant for one fact you can already see in the document, then compares its answer and citation against the page.",
      whyHere: `The fastest calibration available. You learn whether to trust it on this document in about thirty seconds.`,
      tweak: `Choose something specific and checkable — a date, a number, a named party.`,
    },
    {
      title: "Follow one citation to its source",
      whatItDoes:
        "Clicks the citation attached to an answer to jump to the passage it was drawn from, and reads that passage in full rather than the excerpt.",
      whyHere: `Citations are the feature that makes this checkable rather than merely convenient. Following one turns the habit on.`,
      tweak: `Follow the citation behind the claim you found most useful. Useful and wrong is the expensive combination.`,
    },
    {
      title: "Compare two documents on the same question",
      whatItDoes: "Select Add files to create a PDF Space, then ask one question across everything in it.",
      whyHere: `The multi-document case is where it saves the most time and where people least expect it to work.`,
      tweak: `Ask specifically where the documents disagree. Agreement is easy; contradictions are what you needed to find.`,
    },
  ],

  pitfalls: [
    "**It is paid, and the plan matters.** Adobe includes it in Acrobat Studio rather than Standard or Pro, or sells it as the AI Assistant Plus add-on. Without either, expect at most a few complimentary requests. Check what your plan actually covers before assuming you have access.",
    `**Scan quality caps everything.** Text recognition runs before the AI does, so a poor scan produces poor answers with no warning that the input was the problem.`,
    `**Do not accept a summary of a contract.** Summarisation is a starting point for legal or financial documents, never a substitute for reading the clauses that bind you.`,
    `**Not used for training is not the same as never leaves your device.** Documents are still transmitted for processing. For genuinely regulated material, that needs a deliberate decision.`,
    "**There are file limits.** Adobe's requirements page says a file must be under 100 MB and no more than 600 pages, cannot be password-protected, and that the assistant does not read images or complex vector graphics.",
    "**Ask in the document's language if you want citations.** Adobe's disclosures page says that when your question is in a different language from the document, the answer comes without clickable citations.",
    `**Tables and figures are read inconsistently.** Numbers pulled from complex layouts are the most likely thing to be wrong. Verify any figure you intend to act on.`,
  ],

  whereToNext: [
    { label: "Other document and PDF tools", categorySlug: "document-pdf-processing" },
    { label: "Research and academic tools", categorySlug: "research-academic-tools" },
  ],
};
