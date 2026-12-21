import type { PlatformTutorialData } from "./types";

export const otterTutorial: PlatformTutorialData = {
  slug: "otter-getting-started",
  platformSlug: "otter-ai",
  title: "Getting Started with Otter AI",
  tagline:
    "An AI notetaker that joins your meetings, transcribes them live, and hands you a searchable summary afterward.",
  archetype: "recipes",
  lastReviewedAt: "2026-11-26",
  changelogUrl: "https://otter.ai/blog",
  accessTier: "FREE",

  howItWorks:
    "Otter works by **connecting once and then running on its own**. You link your calendar and grant access to your meeting tool; from then on its bot shows up as a participant in your scheduled calls, captures the audio, and turns it into a live transcript with speakers labelled. Afterwards you get a summary and a searchable record.",

  // Otter help centre, "Otter Quick Start Guide", "Otter Notetaker Overview" and "Manage auto-share settings", read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Sign up at otter.ai. Otter's quick start guide recommends a work email, which unlocks its Workspace features.",
      "Verify your email with the link Otter sends. You can't use Otter until you do.",
      "Connect your Google or Microsoft calendar so Otter Notetaker can see your meetings.",
      "On the home page, open the AI Notetaker settings and choose which meetings it joins. \"Meetings I manually select\" keeps it out of calls you didn't pick.",
      "Check your auto-share setting before the first meeting. \"All event guests\" sends notes to everyone invited; \"Don't share\" keeps them private.",
      "Optional: install the mobile app, or the desktop app for Mac and Windows, which records without a bot joining the call.",
    ],
    sourceUrl: "https://help.otter.ai/hc/en-us/articles/360049722894",
  },

  whatItIs: [
    "Otter is a **meeting assistant**. You connect it to your calendar, and its bot joins your Zoom, Microsoft Teams, or Google Meet calls, transcribes everyone in real time, and produces a summary with action items you can search later. It's aimed at people who sit in a lot of meetings — students in lectures, salespeople on calls, anyone who'd rather pay attention than scramble to take notes.",
    "If you searched for what Otter is, or how it works: it is a transcription and notes tool, not a chatbot you paste a question into. You connect it once. From then on it joins the call, writes the transcript while people talk, and leaves you a summary you can search. Otter's pricing page lists Zoom, Microsoft Teams, and Google Meet as the meetings it joins.",
  ],

  beforeYouStart: [
    "The **free Basic plan** gives you a limited monthly allowance of transcription minutes, a cap on how long any one conversation can be, and only a **handful of file uploads ever** (lifetime, not monthly). Otter's pricing page also limits Basic to your most recent conversations. It's enough to test the quality and the meeting integration, but a couple of long meetings will exhaust it. **Pro**, a paid monthly plan that is cheaper billed annually, gives you a much larger allowance.",
    "The single most important thing: **an AI bot joining a call to record it affects everyone on the call, not just you.** Handle consent before you turn it on (more below).",
    "Set up the calendar and meeting-tool connection first — that's the \"recipe\" that makes Otter run on its own.",
  ],

  gettingSetUpSafely: {
    officialSource: "Otter's pricing page, which is also the list of what each plan includes.",
    body: [
      "Create an account at otter.ai. The Basic plan is the free way in, and Otter's pricing page does not ask for a card to start there.",
      "Connect the calendar and the meeting app you actually use. The notetaker joins Zoom, Microsoft Teams, and Google Meet, then writes a live transcript with speaker names.",
      "Run one low-stakes meeting. When it ends, open the transcript, search a phrase you remember, and read the summary before you trust it on a call that matters.",
      "The free plan caps how many minutes you get and how long one conversation can be, and it caps file imports for the life of the account rather than each month. Current prices, and the shape of those caps, are on the Otter page on Launchpad ({{from:otter-ai}}).",
    ],
    vendorDocsUrl: "https://otter.ai/pricing",
  },

  security: [
    {
      kind: "text",
      text: "Otter's whole model is that a bot **joins your meeting and records everyone in it.** In many places, recording a conversation requires the other participants' knowledge or consent — and it's simply good practice regardless of the law. Tell people the notetaker is on, or let the visible bot do that for you, before the real conversation starts.",
    },
    {
      kind: "list",
      label: "Where your meetings go",
      items: [
        "Every recording and transcript is **uploaded to and stored in Otter's cloud**; its help centre says data is held on Amazon Web Services in the United States. The mobile and desktop apps can keep recording audio while you're offline, but the transcript is only made once the recording uploads.",
        "That means **don't** run it on conversations covered by confidentiality, legal privilege, HR sensitivity, or health information unless you've confirmed it's allowed. (HIPAA-grade handling is an enterprise-only add-on.)",
        "Anyone you share a transcript with can read everything that was said — check before forwarding.",
        "Otter's privacy policy (effective June 16, 2026) says it trains its own AI on de-identified audio recordings and on transcriptions, which it notes may contain personal information.",
      ],
    },
    {
      kind: "text",
      text: "Google Meet can show a \"Potential risk\" warning when Otter Notetaker asks to join. Otter's help centre (October 29, 2026) says this is how Google now handles third-party notetakers in general, and that the host may have to admit Otter by hand. If your workplace runs a locked-down Meet, test that Otter can actually join before you rely on it.",
    },
  ],

  // Otter Privacy Policy (effective June 16, 2026), help centre "Manage auto-share settings" (November 4, 2026) and pricing page, read live on 2026-12-21.
  privacySummary:
    `Otter's privacy policy (effective June 16, 2026) says it uses de-identified audio recordings, and transcriptions that may contain personal information, to train its own AI, and that it shares data with data-labelling providers for that work. Recordings are stored in Otter's cloud on Amazon Web Services in the United States. Check the auto-share setting too: "All event guests" sends your notes to everyone on the calendar invite. Everyone on a call is recorded, so tell them, and keep confidential, legal, HR or health conversations out unless you have clearance. HIPAA compliance is an Enterprise add-on.`,

  // Otter pricing page, read live on 2026-12-21.
  planAdvice:
    `Start on Basic, which Otter's pricing page calls free forever. It has a monthly cap on transcription minutes, a short limit per conversation, a lifetime cap on file imports, and it shows only your most recent conversations. Move to Pro when one of those caps bites, usually the per-conversation limit; Pro also adds more minutes, monthly imports and advanced search and export. Business is for teams that want unlimited meetings and longer recordings. Enterprise is sold through a demo and is where single sign-on and the HIPAA add-on sit. Annual billing is cheaper than monthly.`,

  triad: {
    bestAt: [
      "Capturing lectures, interviews, and recurring meetings hands-free",
      "Turning a long call into a searchable summary with action items",
      "Letting you stay present in a conversation instead of typing notes",
    ],
    okayAt: [
      "Accuracy on crosstalk, heavy accents, or noisy audio (good, not perfect)",
      "Non-English meetings (a limited set of languages is supported)",
      "Bulk transcription of uploaded files (the free tier's import limit is tiny)",
    ],
    avoid: [
      "Confidential, privileged, or HR-sensitive conversations without clearance",
      "Recording people who haven't been told",
      "Relying on the summary verbatim for anything high-stakes without checking the transcript",
    ],
  },

  starterActions: [
    {
      title: "Connect your calendar and meeting tool",
      whatItDoes:
        "Link Otter to your calendar and grant access to Zoom, Teams, or Google Meet so its bot can auto-join scheduled calls.",
      whyHere:
        "This is the setup that makes everything else automatic; without it you're uploading files by hand.",
      tweak: "Only want it on some meetings? You can control which calls the bot joins.",
    },
    {
      title: "Turn on a consent habit",
      whatItDoes:
        "Decide how you'll let participants know they're being recorded — a note in the invite, a verbal heads-up, or relying on the visible bot — and make it your default.",
      whyHere:
        "It's the difference between a useful tool and an awkward (or non-compliant) surprise.",
      tweak: "For external calls, put the disclosure in the meeting invite so it's on record.",
    },
    {
      title: "Run one real meeting, then read the summary",
      whatItDoes:
        "Let Otter capture a low-stakes internal meeting, then open the transcript, try the search, and ask its chat \"what were the action items?\"",
      whyHere:
        "One real run shows you the accuracy and whether the summary is trustworthy for your use.",
      tweak:
        "Compare the summary against your own memory of the call to calibrate how much to trust it.",
    },
  ],

  pitfalls: [
    "**The free tier's caps bite fast.** The monthly minutes, the per-conversation limit and the lifetime upload limit all run out quickly — a single all-hands can blow the per-meeting cap.",
    "**Minutes don't roll over and there's no pay-as-you-go.** Hit the cap and Otter simply stops until the cycle resets or you upgrade.",
    "**The bot is visible to everyone.** That's a feature for consent, but plan for the reaction on external calls.",
  ],

  whereToNext: [
    { label: "Free Otter alternatives", href: "/alternatives/free-otter-ai-alternatives" },
    { label: "Meetings & Notes", categorySlug: "meetings-notes" },
    { label: "Workflow & Automation", categorySlug: "workflow-automation" },
  ],
};
