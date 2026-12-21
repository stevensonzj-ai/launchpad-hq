import type { PlatformTutorialData } from "./types";

export const slackAiTutorial: PlatformTutorialData = {
  slug: "slack-ai-getting-started",
  platformSlug: "slack-ai",
  title: "Getting Started with Slack AI",
  tagline:
    "The AI that already knows what your team said last week — because it lives inside Slack.",
  archetype: "recipes",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://slack.com/release-notes",
  accessTier: "PREMIUM",

  howItWorks:
    "Slack AI isn't a separate app you sign into — it sits inside the Slack you already use for work. You ask a question in the search bar, or pick a summary from a conversation's menu, and it answers in sentences about your own projects rather than the internet.",

  // Slack help centre, "Guide to AI features in Slack", read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Find out which plan your workspace is on and whether an admin has switched AI on. What you see depends on your plan, your role and any limits your admins have set.",
      "Open a busy channel on desktop.",
      "Click the three dots icon at the top of the conversation and select Summarize channel.",
      "Choose what to summarise: your unread messages, the last seven days, or a custom date range.",
      "Click the More details icon on the summary to see the messages it was built from.",
      "On Business+ or above, type a question into the search bar and press Enter. The AI answer appears above the results with citations.",
    ],
    sourceUrl: "https://slack.com/help/articles/25076892548883-Guide-to-AI-features-in-Slack",
  },

  whatItIs: [
    "A set of AI features built into Slack itself: channel and thread summaries, a daily recap, a search that answers in sentences instead of listing messages, notes from huddles (Slack's quick audio calls), and Slackbot as a personal assistant.",
    "It's for people who live in Slack and lose real time scrolling — back from holiday, joining late, or in twenty channels they can't keep up with.",
    `Why this rather than pasting messages into a general chatbot: it searches your workspace's own archive, which no outside tool can see — and only the part you could already read: its features "only use Slack data that members have access to at the time of request."`,
  ],

  beforeYouStart: [
    "**The Free plan has no AI features, and Pro has only a few.** On December 21, 2026 Slack's pricing comparison showed every AI row as not included on Free. Pro includes conversation summaries, and Slack's help centre adds huddle notes and automatic search filters. **Business+** and above get the rest: search answers, recaps, file summaries, translations, workflow generation and Slackbot, Slack's AI assistant. Enterprise search is Enterprise+ only. Slack's help centre says Free and Pro customers may get Slackbot through a limited preview.",
    "You almost certainly can't switch it on yourself: AI is controlled by workspace and organisation Admins, so an ordinary member's first step is asking whoever administers the workspace whether it's on.",
    `You won't be paying personally; your employer does. Slack has withdrawn the old per-seat AI add-on — it "is no longer available to purchase on the Slack website" — and moved existing customers onto plan tiers at their first renewal after August 2025. It also notes that the price "won't change if you turn all AI features off." **Pro** and **Business+** are priced per user per month and cost less on annual billing; Enterprise+ is priced by sales.`,
    "First step once it's on: open a busy channel, click the three-dots icon at the top, choose **Summarize channel**. Not there? Your plan or your admin hasn't enabled it.",
  ],

  security: [
    {
      kind: "text",
      text: "Slack's help centre states that \"customer data never leaves Slack-controlled infrastructure and is never used to train large language models (LLMs)\" — **LLMs** being the kind of AI that reads and writes text. It says the outside models Slack uses are hosted within its own cloud infrastructure and do not retain information once a request has been processed. Its security FAQ is blunter: \"Customer data is never used to train third-party LLMs.\"",
    },
    {
      kind: "list",
      label: "Worth knowing before you rely on it",
      items: [
        "Permissions cut both ways: a recap can hand you a tidy digest of a sensitive channel you were added to months ago and forgot.",
        "Outputs aren't all temporary — summaries and search answers are currently ephemeral, recaps persist around 90 days, and workflow-generated summaries follow your organisation's retention policy.",
        "Your admin can switch AI off, or restrict who gets it, at any time.",
      ],
    },
    {
      kind: "text",
      text: "Slack is owned by Salesforce, which sells separate AI products that plug into Slack; this page covers only the AI inside Slack.",
    },
  ],

  // Slack help centre, "Security for AI features in Slack", read live on 2026-12-21.
  privacySummary:
    `Slack's help centre says customer data never leaves Slack-controlled infrastructure and is never used to train large language models. The outside models it uses are hosted inside Slack's own cloud, and Slack says they do not keep information once a request has been processed. AI features only use what you could already see: nothing from private channels or direct messages you are not in. Summaries and search answers are temporary and are not stored. Recap data is kept for 90 days. A channel summary made by a workflow is different: it is posted as a message or saved in a canvas and kept under your organisation's retention settings. Owners and admins decide which AI features members can use.`,

  // Slack pricing page comparison table and Slack help centre "Guide to AI features in Slack", read live on 2026-12-21.
  planAdvice:
    `Your employer picks the plan, so the useful question is what yours includes. Free has no AI features. Pro includes conversation summaries, huddle notes and automatic search filters, which is enough to catch up on a busy channel. Business+ is where most of Slack's AI starts: search answers, daily recaps, file summaries, translations, workflow generation and Slackbot. Enterprise+ adds enterprise search across other connected tools. If your team is choosing between Pro and Business+ for the AI, recaps and search answers are the two features most people would notice.`,

  triad: {
    bestAt: [
      "Catching you up after time off — a long thread compressed into a minute's reading",
      `Answering "where was this decided?" and pointing at the source messages`,
      "Turning a huddle into written notes nobody had to take",
    ],
    okayAt: [
      "Summarising disagreement — it captures what was said, flattens who was pushing back",
      "Translating between languages; fine for gist, not for anything contractual",
      "Explaining internal jargon it has seen used in context",
    ],
    avoid: [
      "Treating a summary as the record of what was agreed",
      "Anything living in a channel or DM you're not a member of",
      "Assuming it caught the sarcasm, or the reversal three messages later",
    ],
  },

  starterActions: [
    {
      title: "Catch up on one busy channel after time away",
      whatItDoes:
        "Opens the channel, clicks the three-dots icon at the top and chooses Summarize channel.",
      whyHere:
        "Its summaries link back to the messages they were built from, so one works as an index into two weeks of scrollback rather than a replacement for it.",
      tweak: "Start with your busiest channel, then open the threads it flagged.",
    },
    {
      title: "Ask where a decision was made",
      whatItDoes:
        "Type a plain question into the Slack search bar and get an answer in sentences, with the messages it drew from.",
      whyHere:
        "Ordinary search hands you a list; this hands you the answer plus its evidence. Slack lists search answers from Business+ up, so on Free or Pro you will only get the ordinary results.",
      tweak: "Click through to the source messages it cites, every time.",
    },
    {
      title: "Turn on notes for your next huddle",
      whatItDoes:
        "Starts a huddle from the channel and turns on notes.",
      whyHere:
        "The notes are posted back into the channel that led to the call, so the decision and its context stay together rather than scattering into someone's notes app.",
      tweak: "Say at the start that notes are being taken — it changes what people say.",
    },
    {
      title: "Summarise a file someone dropped in a thread",
      whatItDoes:
        "Opens a file that has already been shared in a thread and asks Slack AI to summarise it from there.",
      whyHere:
        "It reads a file already in your workspace, so nothing is downloaded or uploaded to an outside tool — for internal documents that's often the difference between allowed and not.",
      tweak: "Use it to triage, never as your only read of anything you'll sign.",
    },
  ],

  pitfalls: [
    "**Trusting a summary of a nuanced discussion.** Summaries capture what was talked about, not how strongly people felt — twenty messages of quiet disagreement compress into one confident sentence.",
    "**Treating silence as evidence.** It can't see private channels or DMs you aren't in, so \"Slack AI didn't mention it\" never means it didn't happen.",
    "**Quoting an AI answer as if it were the source.** \"Slack AI said the deadline was the 14th\" is not a citation. Click through and quote the message.",
  ],

  whereToNext: [
    { label: "More AI inside the business software you already use", categorySlug: "ai-plugins-business-software" },
    { label: "Tools that capture and summarise meetings", categorySlug: "meetings-notes" },
  ],
};
