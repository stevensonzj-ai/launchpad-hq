import type { PlatformTutorialData } from "./types";

export const geminiTutorial: PlatformTutorialData = {
  slug: "gemini-getting-started",
  platformSlug: "gemini",
  title: "Getting Started with Gemini",
  tagline: `Google's assistant, free and genuinely capable — with a training switch you can turn off and human review you cannot.`,
  archetype: "prompts",
  lastReviewedAt: "2026-12-09",
  changelogUrl: "https://gemini.google/release-notes/",
  accessTier: "FREE",

  howItWorks:
    `You open Gemini in a browser or its app, signed in with your Google account, and ask in plain language. It answers, and you keep going — attach a file, ask a follow-up, ask it to try again — in one running conversation. The same assistant also appears inside Google's other products, working on whatever you have open there.`,

  whatItIs: [
    `A general-purpose assistant with an unusually capable free tier — chat, image generation and editing, deep research, and live voice conversation at no cost.`,
    `Tied into the Google account you already have, with paid tiers bundling cloud storage and other Google subscriptions alongside higher usage.`,
    `Strong on very long inputs, with paid tiers accepting document sets far larger than most assistants handle.`,
    `You can stop your chats being used to train Google's AI, but some chats are still read by human reviewers whatever your settings.`,
  ],

  beforeYouStart: [
    `The free tier needs only a Google account. It includes chat, image generation and editing, deep research, live voice in the mobile app, and the notebook research tool.`,
    `Paid tiers are now named Google AI Plus (2× Free usage), Google AI Pro (4×), and Google AI Ultra, the top tier; current prices are on its Launchpad page. Do not use the retired “Gemini Advanced” name.`,
    `Limits are compute-based rather than message-counted, and refresh on a five-hour cycle against a weekly ceiling. On Google AI Pro and Ultra you can extend them by buying credits.`,
    `**Decide what you are willing to have a human read before you start typing.** See the security section — this is the part that differs most from its competitors.`,
  ],

  firstSteps: {
    steps: [
      `Go to **gemini.google.com** in your browser, or install the Gemini app on your phone. Sign in with a Google account. The one you use for Gmail works.`,
      `Type a question in the text box at the bottom, the way you would ask a person, then send it. A good first one: "What can you help me with? Give me five everyday examples."`,
      `Read the answer, then reply in the same chat to ask a follow-up or say what to change. You do not need to start over.`,
      `For anything private, click **Temporary chat** next to **New chat** before you type. Google says temporary chats are not used to train its AI. They are still kept for around two months. This needs a personal Google account.`,
      `Click **New chat** when you move to a different topic, so each conversation stays about one thing.`,
    ],
    sourceUrl: "https://support.google.com/gemini/answer/13275745",
  },

  // Security section re-read against the Gemini Apps Privacy Hub
  // (https://support.google.com/gemini/answer/13594961) on 2026-12-08.
  security: [
    {
      kind: "text",
      text: `Gemini has a training switch: in **Gemini History** you can stop Google using your future chats to train its AI models. That switch does not stop **human review**. Google says a subset of chats is read by human reviewers, including its trained service providers, whatever your settings. Its own guidance is direct: do not enter confidential information you would not want a reviewer to see.`,
    },
    {
      kind: "list",
      label: "What the settings do and do not do",
      items: [
        `Chats are disconnected from your account before they go to reviewers. Reviewed chats are kept for up to three years.`,
        `Deleting your history does not delete reviewed chats. Turning the training setting off later does not either.`,
        `The training setting covers future chats only, and a chat you send feedback on can still be used.`,
        `With History on, chats are deleted automatically after 18 months unless you change that period.`,
        `Turning History off still leaves a floor — future chats are saved for around two months.`,
        `Temporary chats are not used to train Google's AI models, and are kept for around two months.`,
        `Instructions you give a custom assistant and files you upload are treated like anything else you type.`,
        `A work or school Google account may follow different data terms, set by that organisation's agreement with Google.`,
      ],
    },
    {
      kind: "text",
      text: `So there are two controls worth using and one limit neither removes. Turn off training in Gemini History if you do not want your chats used that way, and use a temporary chat for anything sensitive. **Neither gets you to zero retention or rules out human review**, so the dependable control is still what you choose to type.`,
    },
  ],

  // Read on https://support.google.com/gemini/answer/13594961 on 2026-12-08.
  privacySummary:
    `Some chats are read by human reviewers, whatever your settings. Reviewed chats are kept for up to three years, even if you delete your history. You can turn off AI training on your chats in Gemini History. Google says not to enter confidential information you would not want a reviewer to see.`,

  // Checked on 2026-12-08 against gemini.google/subscriptions (Plus names Gmail,
  // Pro adds Docs), support.google.com/docs/answer/13952129 (Docs, Sheets and
  // Drive list Pro and Ultra, not Plus) and support.google.com/mail/answer/16831098.
  planAdvice:
    `Start on the free plan. It is enough to find out whether Gemini suits you. Move to a paid plan if you keep hitting the usage limit. Google AI Plus adds more Gemini in Gmail; Gemini inside Google Docs, Sheets and Drive needs Google AI Pro or higher.`,

  triad: {
    bestAt: [
      `Very large document sets, where its context capacity outclasses most assistants`,
      `Multi-source research reports assembled in one pass`,
      `Work that touches Gmail, Docs, or Drive, where it is already inside the tools`,
      `Image generation and editing without leaving the conversation`,
    ],
    okayAt: [
      `Hard multi-step reasoning, where it is competent but not the category leader`,
      `Consistency across long sessions, which varies more than its rivals`,
      `Code, which it handles but is not the reason to pick it`,
    ],
    avoid: [
      `Confidential, regulated, or client material on a personal account`,
      `Any workflow where you need a guarantee that deleting means deleted`,
      `Treating its answers about its own settings as current, since the product's interface changes frequently`,
    ],
  },

  starterActions: [
    {
      title: "Hand it more material than feels reasonable",
      prompt: `I'm attaching several documents. Read all of them, then tell me where they disagree with each other. I care more about the contradictions than the summary.`,
      whyHere: `Its capacity for large inputs is the clearest advantage it has, and almost nobody uses it.`,
      tweak: `Ask which document is the outlier and why — that surfaces the assumption the set is built on.`,
    },
    {
      title: "Run a deep research report before you commit to a direction",
      whatItDoes: `Searches across many sources and returns a structured report rather than a chat answer.`,
      whyHere: `Available on the free tier when demand allows, and it is a different tool from ordinary chat — worth learning as its own thing.`,
      tweak: `Give it the decision you are trying to make, not the topic. "Should I do X or Y, and what would change my mind" beats "tell me about X".`,
    },
    {
      title: "Use a temporary chat for anything sensitive",
      prompt: `[Click Temporary chat next to New chat, then ask your question as normal.]`,
      whyHere: `A concrete control that reduces exposure: temporary chats are not used to train Google's AI.`,
      tweak: `Make it a habit tied to content, not to mood — anything with a name, a number, or an employer in it.`,
    },
    {
      title: "Ask it to show its sources and then check one",
      prompt: `Answer the question, then list the specific sources you used and which part of the answer each one supports.`,
      whyHere: `Builds the verification reflex early, while the stakes are low.`,
      tweak: `Pick the claim that most surprised you and check that one. Surprise is a good relevance filter.`,
    },
  ],

  pitfalls: [
    `**Deleting your history does not delete everything.** Conversations that went to human review are kept separately for up to three years and survive your deletion. Deletion manages your history, not Google's review pipeline.`,
    `**There is no zero-retention setting.** Even with History off, chats are saved for around two months. The real control is what you type, not what you toggle.`,
    `**The free plan is first to be cut back at busy times.** Google says people without a paid plan can lose heavier features such as deep research when demand is high, and have their limits reduced before subscribers do. Something that worked yesterday may not be available today.`,
    `**Third-party pricing articles are frequently wrong.** Plan prices were restructured in 2026 and stale figures are widespread online. Check the official subscriptions page rather than a comparison post.`,
    `**Interface details move faster than any guide.** Setting names and menu locations change often. If a setting is not where you expect, it was probably renamed rather than removed.`,
  ],

  whereToNext: [
    { label: "Other chat assistants", categorySlug: "text-conversational-ai" },
    { label: "Research and academic tools", categorySlug: "research-academic-tools" },
  ],
};
