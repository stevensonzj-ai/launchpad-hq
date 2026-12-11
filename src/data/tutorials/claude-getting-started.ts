import type { PlatformTutorialData } from "./types";

export const claudeTutorial: PlatformTutorialData = {
  slug: "claude-getting-started",
  platformSlug: "claude",
  title: "Getting Started with Claude",
  tagline: `A chat assistant with a genuinely capable free tier — and a training default worth knowing about before you start.`,
  archetype: "prompts",
  lastReviewedAt: "2026-12-09",
  changelogUrl: "https://claude.com/blog",
  accessTier: "FREE",

  howItWorks:
    `You type in plain language and Claude responds, holding the thread of a long conversation rather than treating each message as a fresh start. Attach a file, ask a follow-up, or push back on an answer and it carries on from there. There are no commands to learn; the skill is giving it enough context up front.`,

  // Steps follow support.claude.com article 8114491 ("Get started with Claude");
  // the privacy step follows privacy.claude.com article 12109829. Read 2026-12-09.
  firstSteps: {
    steps: [
      "Go to **claude.ai** in your browser, or install the Claude app on your phone or computer, and create a free account.",
      "Before your first real chat, open **Settings**, then **Privacy**, and decide whether to leave \"Help improve our AI models\" switched on.",
      "Type a question in the chat box in a full sentence, the way you would ask a person, and send it.",
      "Reply in the same chat to ask a follow-up or say what to change. You do not need to start over.",
      "Click the **+** button next to the chat box to see what else you can add. Claude tells you when you reach the usage limit, which resets every five hours on the free plan.",
    ],
    sourceUrl: "https://support.claude.com/en/articles/8114491-get-started-with-claude",
  },

  whatItIs: [
    `A general-purpose chat assistant you use through a browser, a desktop app, or a phone app.`,
    `Strongest on long documents, careful writing, and problems where you want reasoning shown rather than a bare answer.`,
    `Free to use with no card required. Paid tiers buy more usage, the strongest models and some extra features.`,
    `The same brand covers several products — the chat assistant, a coding tool, and a developer API — which are governed by **different terms and have different privacy defaults**.`,
  ],

  beforeYouStart: [
    `The free plan covers web, iOS, Android, and desktop. Claude's pricing page lists web search, memory across conversations, creating files, running code and a handful of projects on it. It is not a stripped demo. You must be 18 or over and in a supported country.`,
    `Pro can be billed monthly or a year up front; Claude's pricing FAQ says Max and Ultra are billed monthly. Pro adds the strongest models and the coding tool, and the tiers above it mostly buy more usage.`,
    `On Free, Pro and Max, usage resets on a rolling five-hour window, and the paid plans add a weekly ceiling. Ultra, for a verified account, has no five-hour limit and a higher weekly ceiling. Claude's pricing page lists all four as personal plans. There is no published message count — how far you get depends on conversation length, model, and which features you use.`,
    `**Set your training preference before your first real conversation.** On free and paid personal plans, training is on by default. See the security section.`,
  ],

  security: [
    {
      kind: "text",
      text: `The thing worth understanding here is not a setting, it's a contract. Anthropic sells access to the same models under two different agreements, and they have **opposite privacy defaults**. Personal chat plans — Free, Pro, Max, and Ultra — are opt-out for model training: unless you turn it off, new and resumed conversations are used to improve Anthropic's models. Claude's pricing comparison marks model training as opt-out on all four, and as none by default on Team and Enterprise. Direct API access runs under commercial terms, where no training happens by default at all.`,
    },
    {
      kind: "list",
      label: "The numbers behind the toggle",
      items: [
        `Training left on: conversations can be retained for up to **five years**.`,
        `Training turned off: your chats are not used in future training. Data already used in a training run that has started is not removed.`,
        `The toggle sits in your privacy settings and can be changed at any time, though changing it is not retroactive for data already processed.`,
        `Conversations you delete are not used for future training, and leave Anthropic's back-end storage within thirty days.`,
        `Incognito conversations are excluded regardless of the setting.`,
        `Conversations flagged by safety systems are the exception — they can be kept for up to two years whatever your preference.`,
        `Feedback you send, such as a thumbs up or down, is kept for five years.`,
      ],
    },
    {
      kind: "text",
      text: `That five-year figure is the part to carry away. Retention on assistant products is usually measured in weeks, and leaving this one at its default stretches it to years — a difference of scale rather than degree. Because the same company offers the same models under stricter terms elsewhere, **which door you walked through decides your default**, not how careful you are once you are inside. Paying more does not change it; changing product does.`,
    },
  ],

  // Read on privacy.claude.com articles 10023548 (retention) and 12109829
  // (settings) and on claude.com/pricing on 2026-12-09.
  privacySummary:
    `On personal plans, free or paid, your chats are used to train Anthropic's models unless you opt out. Switch off "Help improve our AI models" under Settings, Privacy. Left on, chats can be kept for up to five years. Incognito chats are not used for training. Paying does not change the default; Team and Enterprise plans do.`,

  // Read on claude.com/pricing on 2026-12-09.
  planAdvice:
    `Start on Free. It includes web search, memory and a few projects. Move to Pro when you keep hitting the usage limit or want the strongest models. Max and Ultra are for people who use Claude heavily every day; they mostly buy more usage.`,

  triad: {
    bestAt: [
      `Working through long documents you upload and answering questions grounded in them`,
      `Drafting and revising prose where tone and structure matter`,
      `Explaining reasoning step by step instead of asserting a conclusion`,
      `Sustained back-and-forth on one problem across a long conversation`,
    ],
    okayAt: [
      `Current events, where it depends on web search rather than its own knowledge`,
      `Arithmetic and data work, which is reliable when it writes code and shakier when it does not`,
      `Image understanding, which is competent but not its focus`,
    ],
    avoid: [
      `Anything requiring certainty about very recent events without checking sources`,
      `Legal, medical, or financial decisions taken on its word alone`,
      `Confidential material on a personal plan with training left on`,
    ],
  },

  starterActions: [
    {
      title: "Give it a document and interrogate it",
      prompt: `I've attached a document. Before you summarise anything, tell me what kind of document it is and what it's for. Then give me the three things in it most likely to matter to someone who has to act on it.`,
      whyHere: `The single highest-value thing a beginner can do, and the thing generic chatbot advice never mentions.`,
      tweak: `Ask it to quote the exact passage behind each point, so you can check it rather than trust it.`,
    },
    {
      title: "Ask it to argue against itself",
      prompt: `Here's a decision I'm leaning towards: [describe it]. Give me the strongest case against it. Don't soften it, and don't finish by agreeing with me.`,
      whyHere: `Assistants agree too readily. Forcing the opposing case is the cheapest way to get past that.`,
      tweak: `Follow with "which of those objections is the one I'm most likely to dismiss unfairly?"`,
    },
    {
      title: "Make it ask you questions first",
      prompt: `I want help with [task]. Before you produce anything, ask me the three questions whose answers would most change what you write.`,
      whyHere: `Most disappointing answers come from insufficient context, not insufficient capability.`,
      tweak: `If the questions are obvious, your brief was already clear — skip ahead.`,
    },
    {
      title: "Set up a project for recurring work",
      whatItDoes: `Keeps a set of files and instructions attached to every conversation in that project.`,
      whyHere: `Stops you re-pasting the same background every time. The free plan includes a few projects; unlimited projects are a paid feature.`,
      tweak: `Put your standing preferences — tone, format, what to skip — in the project instructions rather than repeating them.`,
    },
  ],

  pitfalls: [
    `**The training default is on.** The reputation for privacy applies to business plans. On a personal plan, your conversations train the model unless you go into Settings, then Privacy, and switch off "Help improve our AI models". Left on, chats can be kept for up to five years.`,
    `**Confident and wrong looks exactly like confident and right.** Fluent prose is not evidence. For anything that matters, ask for the source passage and check it yourself.`,
    `**Long conversations drift.** After many turns it may be working from an early version of your requirements. Restate the current goal periodically, or start fresh.`,
    `**Usage is shared across everything.** Chat, desktop, mobile, and the coding tool all draw from one pool. A heavy coding session eats the same allowance as your writing.`,
    `**Paying is mostly about usage.** The free plan runs capable models; Pro adds the strongest ones and more headroom. If quality is your problem, better prompting usually fixes more than upgrading does.`,
  ],

  whereToNext: [
    { label: "Other chat assistants", categorySlug: "text-conversational-ai" },
    { label: "Build with an API instead", categorySlug: "ai-apis-developer-services" },
  ],
};
