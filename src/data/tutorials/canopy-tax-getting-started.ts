import type { PlatformTutorialData } from "./types";

export const canopyTaxTutorial: PlatformTutorialData = {
  slug: "canopy-tax-getting-started",
  platformSlug: "canopy-tax",
  title: "Getting Started with Canopy",
  tagline:
    "Firm software for US accounting and tax practices — and the AI now doing work inside it.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://www.getcanopy.com/blog/?blog_tag=canopy-updates",
  accessTier: "FREE",

  howItWorks:
    "Canopy is a website your firm logs into. You click into a client's file and, in its AI thread, type what you want done — a **prompt** is just the message you type.",

  // Canopy pricing page FAQ and Coworker page, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to getcanopy.com and click \"Get a Demo\". Canopy's pricing FAQ says a trial is set up by scheduling a demo and talking with a sales representative.",
      "Once your firm has an account, click \"Log In\" and sign in with the user your firm's administrator created for you.",
      "Open Coworker and describe the outcome you want in plain words, such as drafting an engagement letter for one client.",
      "Read the plan Coworker builds before it acts.",
      "Check the approvals that appear in the Coworker sidebar, and review any AI-drafted item before it goes to a client.",
    ],
    sourceUrl: "https://www.getcanopy.com/coworker/",
  },

  whatItIs: [
    "Canopy is practice-management software for US accounting and tax firms — one website holding the client records, documents, e-signatures, client portal, messages, task lists, time tracking and invoices that a firm otherwise scatters across five tools. It is a firm's filing cabinet and to-do list, not a chatbot you visit.",
    "The AI is layered on top of that filing cabinet, and that is the whole point of it. Canopy Coworker — the AI you would actually use — is an **agent** (AI that takes actions on its own rather than only answering), and because it sits inside the system that already holds your clients, documents and deadlines, \"chase everyone who hasn't sent their paperwork yet\" is a sentence it has something real to act on.",
  ],

  beforeYouStart: [
    "There is no price-and-buy button. Canopy's site offers a demo, a look at the product and a login: the buttons currently read \"Get a Demo\", \"See How It Works\" and \"Log In\". Canopy's own pricing FAQ says a trial is arranged by scheduling a demo and talking with a sales representative. The realistic first step is either working at a firm that already pays for it, or requesting a demo from getcanopy.com/pricing.",
    "It costs money on day one and there is no free tier. Canopy publishes per-user monthly prices for its Standard, Plus and Premium plans, with monthly or annual billing and annual the cheaper of the two; the largest firms get a custom Enterprise quote. Canopy's terms of service, last updated 7 December 2026, say fees are non-cancelable and non-refundable except where the agreement says otherwise, and that a subscription renews for another twelve months unless notice is given at least thirty days before the term ends.",
    "It is built for US firms. Its tools are built around US tax work such as IRS transcripts and individual 1040 returns, and its own feature table lists multi-currency and regional compliance as still to come. If your practice is outside the US, this is not your tool yet.",
    "Some of the AI runs on an allowance, and the allowances behave differently. In Canopy's plan-comparison table, the AI meeting notetaker (marked beta) shows an hours allowance on each plan, larger on each step up, footnoted \"Hours per user/per month\", so that one refills monthly. Smart Intake shows a small number of credits on every plan, footnoted \"Included credits, renewed each subscription term\", and Canopy's FAQ says a credit is used the first time you run Smart Intake for a client and then covers that client for the rest of the subscription. Coworker has its own monthly AI credits per user. **Credits** are the platform's unit of spend: each thing you run costs some.",
    "The AI you would sign up for is still labelled a beta. Canopy's pricing page marks Canopy Coworker \"Open Beta\" and Smart Tax Prep \"New\". Coworker is included in every plan with monthly AI credits for each user, and more can be added; that page does not say how many credits a user gets or what extra ones cost. If your firm is weighing Canopy for the AI, get both in writing from the salesperson.",
  ],

  security: [
    {
      kind: "text",
      text: "The sensitive data here isn't yours — it's your clients'. Tax returns, bank statements, Social Security numbers, things people hand an accountant and nobody else. That changes the question from \"what should I avoid typing in\" to \"what did the firm agree to on every client's behalf when it signed?\" Two Canopy documents answer that, and they do not obviously agree.",
    },
    {
      kind: "list",
      label: "What each document says, and the date on it",
      items: [
        "Canopy's AI governance page says: \"We never use your data for training or testing AI models unless you explicitly opt in,\" and separately that \"Your data is never used to train general-purpose models built by vendors like OpenAI or Anthropic.\" Opting in is a choice between testing-only and testing-and-training.",
        "Canopy's terms of service (last updated 7 December 2026) give it a licence to process client content to provide the service and to \"maintain, support, secure, and improve\" it, and say that any use beyond providing the service or keeping it secure is limited to aggregated or de-identified data. That is client material with identities removed and pooled, used to improve the product, and it is not described as needing a separate opt-in.",
        "The terms are the binding document; the governance page is not. Both statements can be true at once if \"training AI models\" and \"improving the Service\" are meant as different things — but Canopy has not published where that line falls. It is a fair thing to make a salesperson answer before a firm signs.",
      ],
    },
    {
      kind: "list",
      label: "Three more things worth knowing before a firm signs",
      items: [
        "Canopy's AI governance page says it builds its own AI tools and also partners with providers such as OpenAI and Anthropic. Its AI supplemental terms (last updated 7 December 2026) make the firm responsible for getting any permissions needed for Canopy and those providers to process client data through AI.",
        "Canopy says personal details are removed \"using industry-standard techniques, unless it's essential to completing a specific task.\" In tax work it often is essential — a document request naming the wrong person is useless — so read that exception as doing real work.",
        "Canopy says it holds an independent audit of how it handles customer data (it calls this SOC 2).",
      ],
    },
    {
      kind: "text",
      text: "None of this is unusual for firm software, and none of it means Canopy is careless.",
    },
  ],

  // Canopy AI governance page, Terms of Service, AI Supplemental Terms and Privacy Policy (each last updated December 7, 2026), read live on 2026-12-20.
  privacySummary:
    `The data here is your clients' tax and financial records, so what the firm agrees to matters. Canopy's AI governance page says it never uses your data to train or test AI models unless you opt in, and never to train general-purpose models from vendors such as OpenAI or Anthropic, which it partners with. Its terms (last updated December 7, 2026) still let it use aggregated or de-identified client content to improve its products. Its AI supplemental terms make the firm responsible for client permissions and for human review of AI output. Canopy says it is SOC 2 certified.`,

  // Canopy pricing page and its FAQ, read live on 2026-12-20.
  planAdvice:
    `Canopy has no free plan; a trial is arranged through a demo with sales. Its FAQ suggests Standard for a firm that is getting organised: it has client management, documents, the client portal, workflows and billing, and Coworker is included in every plan. Move to Plus when you need user roles and access controls, capacity planning or custom reporting, and to Premium for advanced automation and billing. Smart Intake, month-end close and tax resolution tools are metered add-ons on top, so ask what your firm's client count would cost before signing.`,

  triad: {
    bestAt: [
      "Acting on the firm's own records — its AI can see the clients, documents, tasks and deadlines already inside Canopy.",
      "Turning an inbox-shaped job into a tracked one: chasing missing paperwork, onboarding a new client, auditing a folder of files that nobody has looked at since March.",
      "Meetings — it joins, records, transcribes and writes up a summary with action items in language that assumes an accounting context.",
      "Naming and filing documents automatically.",
    ],
    okayAt: [
      "General AI help. Canopy describes its AI as an execution layer inside the firm's own system; it is not somewhere to ask questions, draft unrelated writing or make images, and no seat you buy includes any of that.",
      "Firms that have only half-moved in. The AI works from what is already in Canopy, so a practice still keeping half its documents in email inboxes gets noticeably less out of it than any demo suggests.",
    ],
    avoid: [
      "Expecting Smart Prep to come with your plan. Canopy's Smart Prep page says it works through partner tools (Filed, Byron and Juno), that each partner needs its own separate subscription, and describes it for 1040 returns.",
      "Letting anything the AI drafted reach a client unread. Canopy's AI supplemental terms say AI output may be incorrect, biased or inaccurate, and make the firm responsible for meaningful human review.",
    ],
  },

  starterActions: [
    {
      title: "Chase the clients who haven't sent anything in",
      prompt:
        "Find every individual tax client for tax year 2025 who has uploaded nothing in the last 14 days. Draft a short, friendly reminder to each one naming the specific documents still missing from their intake checklist. Show me the full list to approve before anything sends.",
      whyHere:
        "It leans on the checklist Smart Intake built for that client rather than on anything you paste in. Canopy's Coworker page describes a \"Plan, Act, Review\" loop in which Coworker builds a plan from the outcome you describe and staff approve AI-drafted items before they go out, which is what makes an instruction this sweeping safe to type at all.",
      tweak:
        "Change 14 days to 3 and you have a pre-deadline sweep; name a single client instead and you have a much smaller first thing to try.",
    },
    {
      title: "Ask where a job actually stands",
      prompt:
        "Summarise this client's file for me: what we're engaged to do, what's outstanding, who on my team touched it last, and anything that's been sitting waiting on someone for more than a week.",
      whyHere:
        "Canopy's Coworker page describes tracking live multi-step jobs and \"Needs Attention\" items inside the same conversation thread you typed into, so the answer and the follow-up work stay in one place.",
      tweak:
        "Swap \"this client\" for \"my whole client list\" to get a standing-position view, then ask it to turn any line you care about into an assigned task.",
    },
    {
      title: "Let the notetaker sit in your next client call",
      whatItDoes:
        "It joins the meeting, records and transcribes it, and afterwards produces a written summary with action items, filed against that client's record.",
      whyHere:
        "The write-up lands inside the same system holding that client's documents and tasks, so its action items become work you can assign to someone, rather than a transcript sitting in a separate notes app that nobody reopens.",
      tweak:
        "Try it on an internal meeting first. Recording a client without saying so is a conversation to have before the tool makes it easy.",
    },
    {
      title: "Send one client a Smart Intake questionnaire",
      whatItDoes:
        "The client answers a short set of questions, Canopy builds a document checklist from their particular answers.",
      whyHere:
        "The checklist comes from that client's own answers rather than one fixed form the whole practice gets, which is exactly what gives the chasing prompt above something specific to name when it writes the reminder.",
      tweak:
        "Run it on a client whose paperwork is always late — that is where an answer-driven checklist earns its keep.",
    },
    {
      title: "Drop a pile of client documents in and let it name them",
      whatItDoes:
        "It reads uploaded files and renames and sorts them into the right client folders, instead of leaving \"scan_0012.pdf\" wherever the client dropped it.",
      whyHere:
        "Canopy's plan-comparison table lists AI Document Renaming without a beta label, unlike Coworker, the notetaker and smart e-signature fields, which makes it the piece a firm can lean on today.",
      tweak:
        "Feed it a messy backlog rather than one tidy file; the value shows up at volume.",
    },
  ],

  pitfalls: [
    "You can't check what changed from outside. Canopy's detailed product updates moved into Canopy Community, which needs a Canopy login to read — so \"what happened to the AI last month\" is not a question you can answer before you are a customer.",
    "Buying the entry plan and finding the thing you wanted one tier up. Canopy's comparison table puts custom reporting, capacity planning, advanced task views and user roles and access controls above the entry plan. That last one is the one that bites, because it decides who at the firm can see which clients.",
    "Mistaking the tour for your firm. The self-guided tour on Canopy's site asks for an email address and then plays a canned demo — it shows the product working on sample data, not your data and not your plan's feature set.",
    "Landing on the wrong Canopy. The company renamed from Canopy Tax and its site moved from canopytax.com to getcanopy.com, and there are unrelated products called Canopy — check the address bar before you send anyone a link.",
    "Reading \"coming soon\" as soon. Canopy's own table marks SAML single sign-on, multi-office and entity management, multi-currency and automatic engagement renewals as coming soon, with no date attached to any of them.",
  ],

  whereToNext: [
    { label: "Meetings & Notes", categorySlug: "meetings-notes" },
    { label: "Workflow & Automation", categorySlug: "workflow-automation" },
    { label: "Text & Conversational AI", categorySlug: "text-conversational-ai" },
  ],
};
