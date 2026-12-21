import type { PlatformTutorialData } from "./types";

export const scispaceTutorial: PlatformTutorialData = {
  slug: "scispace-getting-started",
  platformSlug: "scispace",
  title: "Getting Started with SciSpace",
  tagline:
    "Upload a research paper, ask it questions, and get answers that point back at the page.",
  archetype: "prompts",
  lastReviewedAt: "2026-09-15",
  accessTier: "FREE",

  howItWorks:
    "You upload a paper as a PDF, or search for one, and a chat box appears alongside it. You type a question about the paper and the answer comes back with small numbered links you click to jump to the sentence it came from. Highlight any passage to get a plainer version of it.",

  // SciSpace Chat with PDF page and its FAQ, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to scispace.com and click \"Sign up for free\".",
      "Open Chat with PDF and click \"Upload PDFs\", or pick \"Try a sample pdf\". Files can be up to 100 MB each.",
      "Type a question about the paper in the chat box and press Enter.",
      "Click a citation in the answer to jump to the passage it came from.",
      "Highlight a confusing passage in the PDF to get a plainer explanation of it.",
    ],
    sourceUrl: "https://scispace.com/chat-pdf",
  },

  whatItIs: [
    "SciSpace is an AI research assistant built around reading papers. You either point it at a PDF you already have and ask questions about it, or search its index of published papers and pull what each one found into a side-by-side table.",
    "You will meet two old names. It was **Typeset.io** until 2022 — typeset.io still redirects here — and its in-paper reading assistant was called **Copilot** before it became **Chat with PDF**. Tutorials and reviews written even a year ago use menu names that no longer exist, so check a walkthrough's date before you conclude a feature was removed.",
    "It is run by PubGenius Inc., and it sits alongside your library rather than in place of it.",
  ],

  beforeYouStart: [
    "Signing up is free. SciSpace's credit guide calls the free tier **Basic**, though the pricing page now shows only the paid plans.",
    "The free ceiling is worth understanding before you invest an afternoon in it. Basic includes **a small monthly credit allowance** for SciSpace Agent tasks. *Credits* are the platform's unit of spend, each thing you run costs some, and the pricing FAQ says monthly credits reset at the start of each billing cycle rather than rolling over. An **agent** here means AI that goes off and takes actions on its own rather than only answering. SciSpace's credit guide says stand-alone tools outside the Agent do not consume credits, and its Chat with PDF page says that tool is free to use. SciSpace does not publish where the free limits on its other stand-alone tools sit, so you will most likely find out by reaching one.",
    "**Check what you can take out before you build anything big.** The pricing page lists unlimited file downloads as a Premium feature, and SciSpace does not publish what the free tier allows. Test one export early, before you spend an hour on a comparison table you may not be able to download.",
    "The paid plans are **Premium**, **Advanced** and **Max**, each cheaper billed yearly, plus Enterprise for organisations. Premium's card lists unlimited use of the stand-alone tools on the lighter model, with Deep Research and systematic review access. Advanced adds the stronger models, citation-verified reports and agent-made slides and figures. Max adds the top model and the most parallel agent chats. The pricing page offers a full refund only within the first 24 hours.",
  ],

  security: [
    {
      kind: "text",
      text: "Read the feature page and the binding policy in that order, because they do not say the same thing. SciSpace's Chat with PDF pages promise that uploaded files are encrypted at rest, travel over an encrypted connection, are \"never used for model training\", stay private to your account, are auto-purged after 30 days of inactivity, and can be deleted from your dashboard on demand. That is more than most tools in this category commit to in writing.",
    },
    {
      kind: "text",
      text: "The policy says less. SciSpace's privacy policy, effective **23 November 2026**, does not carry that no-training promise for the platform as a whole. Its only no-training sentence covers content sent through the SciSpace API. It lists AI model providers that process prompts and content to generate results, describes using recordings to \"research, develop and improve our AI models\" in the context of its synthetic audio and video features, and names advertising partners and data brokers among the categories of party it shares personal data with. We could not find anywhere SciSpace reconciles the two, and where a feature page and a policy differ the policy is the one you would be held to, so read the no-training line as scoped to Chat with PDF specifically rather than to your whole account.",
    },
    {
      kind: "list",
      label: "Worth deciding before you upload",
      items: [
        "Whether you actually hold the rights to the PDF — a paper licensed to you through your institution is not always yours to put on a third party's server",
        "Whether unpublished work belongs here at all: manuscripts under review, grant drafts and anything covered by a confidentiality agreement are a conversation with your supervisor or research office first",
        "Deleting files when you are done with them, rather than letting the 30-day inactivity purge do it, since \"inactivity\" restarts every time you open the file",
      ],
    },
    {
      kind: "text",
      text: "For a published, open-access paper none of this is a real risk. The care is entirely for work that is not yours or not out yet.",
    },
  ],

  // SciSpace Chat with PDF page and privacy policy (effective 23 November 2026), read live on 2026-12-20.
  privacySummary:
    `SciSpace's Chat with PDF page says uploaded files are encrypted, never used for model training, private to your account, purged after 30 days of inactivity and deletable at any time. Its privacy policy, effective 23 November 2026, is narrower: the only no-training sentence covers content sent through its API, and the policy lists AI model providers, advertising partners and data brokers among the parties it shares personal data with. Treat the no-training promise as covering Chat with PDF only, and keep unpublished manuscripts out.`,

  // SciSpace pricing page, pricing FAQ and credit guide, read live on 2026-12-20.
  planAdvice:
    `Start on the free tier, which SciSpace's credit guide calls Basic: Chat with PDF is free to use, and you get a small monthly credit allowance for the Agent. Premium is the step for regular use, with unlimited use of the stand-alone tools on the lighter model plus Deep Research. Advanced adds the stronger models and citation-verified reports, and Max is for heavy parallel agent work. Pay when you keep hitting free limits, and note the refund window is only the first 24 hours.`,

  triad: {
    bestAt: [
      "Getting oriented fast in a paper you did not choose — what it did, what it found, and what it quietly did not test",
      "Explaining one specific paragraph, equation, table or figure in plainer words without leaving the PDF",
      "Turning a research question into a first list of candidate papers, then into a table of what each one says",
      "Working in a language you do not read well — SciSpace supports asking and answering in 75+ languages",
    ],
    okayAt: [
      "Scanned and photocopied PDFs. It has to read the text off the image first, and SciSpace puts that at 90%+ accuracy, rising to 98% on clean high-resolution scans — its own figures, which we found no independent test of, and which still leave a real margin on an old scan",
      "The Agent on the free tier. The example requests in SciSpace's own credit guide each cost a sizeable share of the Basic allowance, so the free allowance covers only a handful of runs",
      "Writing. There is an AI Writer and a paraphraser, but this is where the tool and your institution's rules on AI-assisted work meet, and the rules win",
    ],
    avoid: [
      "Taking a number out of an extracted comparison table as though it were the paper's number. A units error or a pulled-from-the-wrong-row error looks identical to a correct answer, so check the value against the paper",
      "Using the AI detector to establish that someone used AI. Detectors flag human writing too, and a flag is not evidence",
      "Assuming its search is complete. Nothing on the SciSpace pages read for this guide says it finds everything, and a review you will have to defend still needs a database search behind it",
    ],
  },

  starterActions: [
    {
      title: "Ask the paper the question you actually have",
      prompt:
        "What did this paper actually measure, how many participants or samples, and what was the single main result? Quote the sentence each part of your answer comes from.",
      whyHere:
        "SciSpace's Chat with PDF page says there are no token limits and that longer PDFs are chunked automatically. Aim, not length, is what you control: a question pointed at one thing matches one passage, while \"summarise this\" matches everything and averages it.",
      tweak:
        "Ask the same question again with \"and what did it not test?\" appended. The gaps are usually in the limitations section nobody reads.",
    },
    {
      title: "Highlight the paragraph that lost you",
      whatItDoes:
        "Select any confusing passage inside the PDF with your cursor. Alongside the plainer wording, SciSpace offers papers related to what you highlighted.",
      whyHere:
        "Highlighting a method you have never met is also how you find the paper that introduced it, because those recommendations come out of SciSpace's own index of published papers rather than out of the PDF in front of you — which is the half a standalone PDF chat tool cannot do.",
      tweak:
        "Highlight a method name rather than a conclusion. Conclusions are where you already know what you think.",
    },
    {
      title: "Make it read the table and the equation",
      prompt:
        "Explain the main results table row by row in plain language. For each row, say what was compared, what the number means, and whether the difference is one the authors themselves call significant.",
      whyHere:
        "SciSpace's Chat with PDF page lists explanations for maths, equations, tables and figures among its features, not just prose.",
      tweak:
        "Then open the table yourself and check two rows against what it said. Two is enough to tell you how much to trust the rest.",
    },
    {
      title: "Search the literature as a question, not as keywords",
      prompt:
        "Does intermittent fasting improve blood pressure in adults with hypertension?",
      whyHere:
        "SciSpace's Literature Review page gives a documented instruction most people never read: if you are asking a question, put a question mark on the end and the results improve. It is the rare search tip that comes from the vendor rather than from a blog guessing.",
      tweak:
        "Swap in your own question. Keep it to one comparison — a question with two \"ands\" in it returns a worse list than two separate searches.",
    },
    {
      title: "Build the comparison table, then notice where it stops",
      whatItDoes:
        "From a set of results or your own uploaded PDFs, add columns for the things you care about — sample size, method, outcome, limitations — and let it fill the grid across every paper at once.",
      whyHere:
        "A handful of columns is enough to learn whether the extraction is trustworthy on your topic, which is a useful thing to discover in twenty minutes rather than at the end. SciSpace does not publish how many columns the free tier allows, so start small.",
      tweak:
        "Make one column \"page number for this claim\". It costs you a column and turns the table into something you can check.",
    },
  ],

  pitfalls: [
    "PDFs only, 100 MB each. SciSpace says Word, PowerPoint and video support is planned but not here, so a slide deck or a `.docx` has to be converted before it will go in.",
    "It answers from the document in front of it, not from the field. Ask about a section your paper does not have and you can still get back something that reads like an answer.",
    "Credits drain faster than the allowance sounds. The example requests in SciSpace's credit guide each cost a sizeable share of the free allowance, and when credits run out mid-task the work pauses and asks you to upgrade. So the Agent is the thing to spend deliberately; the credit guide says stand-alone tools outside the Agent do not consume credits.",
    "Model quality is tied to the plan. The pricing page puts the Lite model on Premium and the Pro and Expert models on Advanced, so if an answer feels shallower than the paper deserves, the plan is a likelier cause than the paper.",
    "Refunds are a one-day window. The pricing page offers a full refund only in the first 24 hours after you pay, and its FAQ says credits are not refundable.",
  ],

  whereToNext: [
    { label: "Research and academic tools", categorySlug: "research-academic-tools" },
    { label: "Document and PDF tools", categorySlug: "document-pdf-processing" },
    { label: "Learning with AI", categorySlug: "education-learning-ai" },
  ],
};
