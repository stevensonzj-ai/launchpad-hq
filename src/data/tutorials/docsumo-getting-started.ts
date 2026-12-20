import type { PlatformTutorialData } from "./types";

export const docsumoTutorial: PlatformTutorialData = {
  slug: "docsumo-getting-started",
  platformSlug: "docsumo",
  title: "Getting Started with Docsumo",
  tagline:
    "Pull the numbers out of stacks of business paperwork — and see exactly where each one came from.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-09-09",
  accessTier: "FREE",

  howItWorks:
    "You sign in, pick the kind of document you are handling, and upload a file. Docsumo reads it and shows you the values it found next to the page it found them on. You click through each one, fix anything wrong, approve it, and the finished data goes out to a spreadsheet or another system.",

  // Docsumo knowledge base, 'How to Use Docsumo: Explained in 2 Minutes', and docsumo.com/pricing, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Sign up at docsumo.com. The Pay As You Go plan needs no card.",
      "After you log in you land on the Document Types page. Select 'Add Document Type' and choose a pre-trained type that matches your paperwork, or create a custom one.",
      "Name the type and upload your first document.",
      "Review the list of fields Docsumo suggests, add or remove fields, then select 'Run Test' and 'Save'.",
      "Open the processed document, check each extracted value against the page, correct anything wrong and approve it.",
    ],
    sourceUrl: "https://support.docsumo.com/docs/how-to-use-docsumo-explained-in-2-minutes",
  },

  whatItIs: [
    "Docsumo is a business tool for pulling structured data out of large numbers of documents — invoices, bank statements, utility bills, pay slips, ACORD insurance forms, W-9s, bills of lading — and pushing that data into whatever system needs it next.",
    "It is aimed at teams handling the same document type over and over; lending and banking, insurance, healthcare, logistics and accounts payable are the sectors Docsumo names on its own solution pages.",
    "What separates it from a chat-with-your-PDF reader is what it hands back: not an answer in a conversation, but a table of fields, each one carrying a confidence score (how sure the software is that it read that field correctly) and a link to the exact spot on the page it was read from.",
    "That review-and-approve step is the actual product — the reading is the easy half.",
  ],

  beforeYouStart: [
    "You can start without talking to anyone. Docsumo's pricing page now opens with a Pay As You Go plan: no card, no subscription, one user, and a starting batch of free credits that expire after about a month.",
    "Usage is counted in **credits** (the platform's unit of spend). Each page processed uses credits, and so do the AI and code steps in a workflow; human review and building workflows are free. A page uses the same number of credits on every plan, and the plan sets what a credit costs. The paid plans are Team, Business and Enterprise: Team and Business publish a monthly price and take a card, and Enterprise is priced with sales. If you are one person with a stack of PDFs rather than a team with a repeating process, **Acrobat AI Assistant** on this site is the gentler starting point.",
    "Bring the documents you actually receive, not a tidy sample: a clean demo invoice tells you nothing about your scans, your layouts and your suppliers' formatting.",
    "Extraction stops after the first 20 pages of a file on the documented upload routes (browser, email and programmatic). Longer files still upload and process; only the first 20 pages get read. Files are capped at around 25 MB, and spreadsheet uploads are accepted only for a few financial document types.",
    "It expects a repeated shape. More than 50 common document types come pre-trained; for anything else you create a custom type, and Docsumo's knowledge base says its automatic training starts once ten documents have been uploaded and annotated.",
  ],

  security: [
    {
      kind: "text",
      text: "The documents you put into Docsumo are usually not yours. They are your borrowers', your patients', your policyholders', your suppliers' — which changes the question from \"am I comfortable with this\" to \"am I allowed to do this.\"",
    },
    {
      kind: "list",
      label: "What Docsumo says it holds",
      items: [
        "SOC 2 Type 2 (an audit of how a company handles customer data) and ISO/IEC 27001:2022. Docsumo's security page says it received its first SOC 2 report in 2021 and was first ISO-certified in July 2023.",
        "GDPR (European privacy law governing what companies may do with your data): the security page says Docsumo acts as the processor for the documents you upload, runs on AWS and Google Cloud, and can keep data in the EU (Frankfurt) or the UK (London). The pricing page lists the choice of data region under Enterprise.",
      ],
    },
    {
      kind: "text",
      text: "The training position has changed, and for the better. The privacy policy dated 19 October 2026 says customer data is not used to train shared or third-party models. It replaces the January 2024 wording this guide used to quote, which allowed uploaded documents to be kept for research and AI training. The one kind of learning that remains is inside your own account: the service can learn from your reviewers' corrections to improve results for you, and the policy says you can pause that automatic training at any time.",
    },
    {
      kind: "text",
      text: "Docsumo's security page names Anthropic and OpenAI as the AI model providers that read your documents, alongside AWS and Google Cloud for hosting, so document content does leave Docsumo's own systems; the page says each provider is bound by confidentiality and data protection terms. You can delete documents in the app or through the API at any time, a written request to Docsumo's privacy address is actioned within 30 days, and the policy says customer data is deleted automatically when your agreement ends, with account data removed or anonymised within 60 days of the account closing.",
    },
  ],

  // docsumo.com/privacy-policy (last updated 19 October 2026) and docsumo.com/security (last reviewed September 25, 2026), read live on 2026-12-20.
  privacySummary:
    `Docsumo's privacy policy, dated 19 October 2026, says the documents you upload are not used to train shared or third-party AI models. They are read by AI models from outside providers that Docsumo names on its security page, under data protection terms. The service can learn from your own reviewers' corrections inside your account, and you can pause that. You can delete documents in the app at any time, and everything is deleted when your agreement ends.`,

  // docsumo.com/pricing plan cards, rate card and comparison table, read live on 2026-12-20.
  planAdvice:
    `Start on Pay As You Go: it needs no card, and its free credits are enough to test your own documents. Move to Team when a workflow is going live and you need validation rules, integrations and more than one user, and to Business when several documents in one file have to agree with each other. Enterprise adds single sign-on, a HIPAA agreement and a choice of data region. Work out your monthly page count first, because every plan charges by the page.`,

  triad: {
    bestAt: [
      "High-volume, repetitive paperwork where the same handful of fields matter every single time.",
      "Producing data another system can swallow: spreadsheet and JSON downloads, an API and webhooks on every plan, and pre-built integrations from the Team plan up.",
      "Work where a person has to be accountable for the numbers — the click-to-source check turns verifying a value into a glance instead of a re-read.",
      "Document types it already knows, so common paperwork works on day one.",
    ],
    okayAt: [
      "Document types Docsumo has never seen, until you have taught it one from your own samples.",
      "Poor scans. It straightens page orientation for you and says higher-resolution images extract more accurately, which is a polite way of saying a phone photo of a creased receipt is the hard case.",
      "Spreadsheets and other already-digital files: spreadsheet uploads are accepted only for a few financial document types (profit and loss, rent roll, balance sheet), and the platform's centre of gravity is clearly scanned paperwork.",
    ],
    avoid: [
      "Treating a high confidence score as a signature. It is the software's own estimate of its own reading — a prompt to look, never a substitute for looking.",
      "One-off documents you only need to understand once. The output is a table of fields you defined in advance, not an answer to a question, so a document whose shape you will never meet again has nowhere to land.",
      "Assuming a pre-trained document type fits your issuer. \"Bank statement\" covers a great many banks; Docsumo's own setup flow expects you to test it, correct it and retrain against your actual forms — the pre-trained version is where the work starts, not where it ends.",
    ],
  },

  starterActions: [
    {
      title: "Run your worst document first",
      whatItDoes:
        "You upload the worst-quality document you genuinely receive rather than a clean sample, then check every extracted field against the page before approving anything.",
      whyHere:
        "The free credits are a fixed batch that expires, so what you spend them on decides what you learn — and because extraction quality tracks scan quality here, a clean sample answers a question you never had.",
      tweak:
        "Then run the same document type at its best quality and note the gap. That gap is your review workload, forever.",
    },
    {
      title: "Click a field and watch the page light up",
      whatItDoes:
        "Opening a processed document and clicking each extracted field in turn highlights the region of the page it was read from, so you can confirm that region really holds the number you wanted.",
      whyHere:
        "Docsumo's product pages are where the click-to-highlight behaviour is documented, and verification being one click rather than a hunt through the original is the specific thing a trial exists to test.",
      tweak:
        "Deliberately choose a document with two similar numbers on it — a subtotal and a total, a due date and an invoice date — and see which one it grabbed.",
    },
    {
      title: "Teach it one document type it does not know",
      whatItDoes:
        "You pick one form Docsumo has no pre-trained type for, gather a first batch of real examples of it (the knowledge base starts automatic training at ten annotated documents), and train a custom type on them before deciding whether the tool fits.",
      whyHere:
        "A small batch of examples is the cheapest test of whether your non-standard paperwork is reachable at all — and if you cannot find that many, you have learned something about whether it is worth automating.",
      tweak:
        "Do this early. Test runs and re-runs use credits like live runs, so you want the correcting to happen while the free credits last.",
    },
    {
      title: "Send the output somewhere real",
      whatItDoes:
        "You process ten documents and approve them, then export the results in the format your team would really use and check that the columns line up with what the receiving system expects.",
      whyHere:
        "Extraction accuracy is the half everyone tests; the export shape is the half that breaks integrations later, and the API and webhooks are on the Pay As You Go plan, so this is checkable before you pay for anything.",
      tweak:
        "On the Team plan, try the email route too. Docsumo accepts documents as email attachments, with a total email size limit of around 25 MB.",
    },
    {
      title: "Price your real month before you pick a plan",
      whatItDoes:
        "Count the pages you process in a normal month (a three-page invoice is three pages) and put that number into the estimator on Docsumo's pricing page, choosing standard or advanced extraction.",
      whyHere:
        "The estimator picks the cheapest plan that has the features you need from your page count, which turns a credit price into a monthly figure you can compare with what the work costs you now.",
    },
  ],

  pitfalls: [
    "The accuracy headline is a vendor claim. Docsumo's knowledge base talks about reaching 95 percent and above, and that is a target you tune toward on your own documents, not a starting point. The missing percent is not spread evenly, either: it clusters on your worst scans and your oddest layouts.",
    "Unreviewed output is the expensive failure mode. The design routes low-confidence items to a person and lets the rest flow, which means a value the software was confident about and wrong about goes straight through — into a spreadsheet, an underwriting file, a payment run — with nobody having looked at it.",
    "Setup is front-loaded and easy to under-budget. You define a document type, choose or auto-detect its fields, run a test, correct the results, save, and only then process at volume. Test runs use credits too, so it is possible to spend the free batch building and never reach the accuracy question you started with.",
    "Credits on Pay As You Go do not keep. The pricing page says both the free starting credits and any you buy expire about a month after you get them, so buy for the month ahead, not for the year.",
    "Seats are split into builders and reviewers on the paid plans, and Pay As You Go is a single user. Docsumo's privacy policy describes the service learning from reviewer corrections, so the people you invite are also the people shaping how it reads your documents. Decide who is allowed to approve before you invite anyone.",
  ],

  whereToNext: [
    { label: "Other document and PDF tools", categorySlug: "document-pdf-processing" },
    { label: "AI inside business software", categorySlug: "ai-plugins-business-software" },
    { label: "Workflow automation", categorySlug: "workflow-automation" },
  ],
};
