import type { PlatformTutorialData } from "./types";

export const notionAiTutorial: PlatformTutorialData = {
  slug: "notion-ai-getting-started",
  platformSlug: "notion-ai",
  title: "Getting Started with Notion AI",
  tagline:
    "AI built into the Notion workspace — draft and summarize in your docs, and ask questions across everything you've written.",
  archetype: "prompts",
  lastReviewedAt: "2026-07-13",
  changelogUrl: "https://www.notion.com/releases",
  accessTier: "PREMIUM",

  howItWorks:
    "You trigger the AI inside a page — a keyboard shortcut or a menu — and tell it to write, edit, or summarise what's there, then accept, redo, or discard what it produces. Or you ask a question of your whole workspace and get an answer with links back to the pages it drew on.",

  // Notion help: Notion Agent; Try Notion AI on Free and Plus plans. Read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Sign up at notion.com and create a workspace. Free and Plus workspaces get a limited trial of Notion AI.",
      "Open a page that has some content in it. Notion AI works from what is in your workspace, so an empty one gives it little to use.",
      "Click the face icon at the bottom of Notion to open a chat with Notion Agent.",
      "Pick one of the suggested actions or type a request. By default it uses the page you are on; type @ to point it at another page.",
      "Leave the model on Auto and read what comes back. Every response counts against the trial, and so does each Try again.",
      "When the trial runs out, Notion shows a message saying the Business or Enterprise plan is needed to keep using AI.",
    ],
    sourceUrl: "https://www.notion.com/help/notion-agent",
  },

  whatItIs: [
    "Notion AI is the AI woven into **Notion**, the all-in-one workspace for notes, docs, wikis, and databases. Rather than a separate chatbot, it lives **inside your pages**: it drafts and rewrites text where you're working, summarizes and translates, autofills databases, and — the standout — **Notion Agent** answers questions using **your entire workspace** (and connected apps) as the source, and carries out multi-step tasks such as creating and editing pages and databases. It's for people who already keep their work in Notion and want AI grounded in **their** content. Under the hood it uses models from several AI labs, with an auto mode that picks one per task.",
  ],

  beforeYouStart: [
    "**The big change to know:** Notion **removed the standalone AI add-on.** Full Notion AI (Notion Agent, Custom Agents, the AI Notetaker) now comes only with the **Business plan** or Enterprise, priced per seat with a monthly allowance of AI credits. The **Free and Plus plans include just a small trial** of AI — not a usable free tier. So while Notion-the-workspace has a great free plan, Notion-**AI** is effectively a paid feature.",
    "If you don't already live in Notion, the AI's main advantage (grounding in your own workspace) only shows up once you've got content in there.",
    "Try the free trial responses first to see if it fits before committing to Business.",
  ],

  security: [
    {
      kind: "text",
      text: "On privacy, Notion is strong: by default it **does not use your workspace content to train AI models** (its pricing FAQ says that changes only if you opt in to a request to share data), and its AI providers are contractually barred from training on your data. Your content stays yours.",
    },
    {
      kind: "list",
      label: "How it handles your workspace",
      items: [
        "**Permission-aware:** the AI can only see content **you already have access to** — it respects your existing page and database permissions, which matters a lot on a shared team workspace.",
        "**Grounded in your docs:** Notion Agent answers from your actual content with links back, so it's far less prone to inventing facts than an open chatbot — but it can still misread, so check the source page.",
        "**Data retention varies by plan:** Enterprise gets zero retention with the AI providers on most models; on other plans the providers hold data for 30 days or fewer before deleting it.",
      ],
    },
    {
      kind: "text",
      text: "Because it can read across your whole workspace, be mindful of what you put in Notion in the first place — the AI is only as private as the workspace it's grounded in.",
    },
  ],

  // Notion help: Notion AI security & privacy practices; Notion Agent; pricing page FAQ. Read live on 2026-12-20.
  privacySummary:
    `Notion's AI security page says that by default neither Notion nor its AI providers use your content to train models, and that its contracts forbid the providers from doing so. The pricing FAQ adds that this changes only if you opt in to a request to share your data. Notion Agent has the same permissions you do, so it cannot read pages you cannot. On Free, Plus and Business, AI providers keep your data for 30 days or fewer and then delete it; Enterprise gets zero retention on most models. Connecting Slack lets the agent read what you can see there and post as you, so connect only what you need.`,

  // notion.com/pricing (FAQ updated 2026-12-18) and help page Try Notion AI on Free and Plus plans. Read live on 2026-12-20.
  planAdvice:
    `Free and Plus include only a limited trial of Notion AI; when it runs out you are asked to move to Business or Enterprise. Business is the plan that lists Notion Agent, Custom Agents, the Notetaker and Enterprise Search, with two monthly credit allowances per seat: Standard credits for work where Notion picks the model, and Select credits for when you pick it yourself. Admins can buy more credits. If you use Notion alone for notes, spend the trial finding out whether the AI earns a Business seat before you pay, because Plus does not unlock it. Only a workspace owner can upgrade; Notion's trial help page says to do it on desktop, while its upgrade help page says desktop or web.`,

  triad: {
    bestAt: [
      "Drafting, summarizing, and rewriting right inside your docs",
      "Answering questions from your own workspace (Notion Agent), with links",
      "Turning plain-English requests into database formulas and autofills",
      "AI grounded in your content rather than the open web",
    ],
    okayAt: [
      "Value if you don't already use Notion (the grounding needs your content)",
      "Cost for solo users (full AI now means the Business plan)",
      "Absolute factual reliability (grounded, but still verify against the source page)",
    ],
    avoid: [
      "Expecting real AI on the free/Plus tiers (it's a small trial now)",
      "Assuming answers are infallible (check the linked source)",
      "Putting content in Notion you wouldn't want the workspace AI able to read",
    ],
  },

  starterActions: [
    {
      title: "Draft inside a doc",
      prompt:
        "Write a short, friendly project kickoff note for a team of five, covering the goal, the timeline, and who to contact with questions.",
      whyHere:
        "Writing where you already work — no copy-paste from a separate chatbot — is Notion AI's most immediate everyday win.",
      tweak: "Then highlight the draft and ask it to \"make this more concise\" or \"change the tone to more formal.\"",
    },
    {
      title: "Summarize a long page",
      prompt:
        "Summarize this page into five bullet points and pull out any action items with who owns them.",
      whyHere: "Turning a wall of meeting notes into a usable summary is the task people reach for most.",
      tweak: "Works on any long doc — paste in notes first, then summarize.",
    },
    {
      title: "Ask your workspace a question",
      whatItDoes:
        "Open the Notion Agent chat and ask something only your own notes would know, like \"what did we decide about the launch date?\"",
      whyHere:
        "This is the feature that makes Notion AI different — a grounded answer from **your** content, with links to where it came from.",
      tweak: "It only knows what's in your workspace, so it works better the more you keep there.",
    },
  ],

  pitfalls: [
    "**Real Notion AI now means the Business plan.** The standalone add-on is gone; Free and Plus give only a limited trial, and Notion's help page gives no count for it.",
    "**It's grounded, not infallible.** Notion Agent links its sources — click through and confirm before relying on an answer.",
    "**Its value scales with your content.** The workspace-grounding advantage only appears once your work actually lives in Notion.",
  ],

  whereToNext: [
    { label: "Text & Conversational AI", categorySlug: "text-conversational-ai" },
    { label: "AI Plugins for Business Software", categorySlug: "ai-plugins-business-software" },
  ],
};
