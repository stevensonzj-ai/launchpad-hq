import type { PlatformTutorialData } from "./types";

export const tldvTutorial: PlatformTutorialData = {
  slug: "tldv-getting-started",
  platformSlug: "tl-dv",
  title: "Getting Started with tl;dv",
  tagline: "Sends a bot to your video calls so you can stop typing notes and actually listen.",
  archetype: "recipes",
  lastReviewedAt: "2026-09-07",
  accessTier: "FREE",

  howItWorks:
    "You connect your calendar and your video-call app, and tl;dv sends a small bot that joins the meeting and records it. When the call ends you get a recording, a searchable transcript, and AI-written notes you can skim in a minute instead of rewatching an hour.",

  // tl;dv help centre, "Auto-record" and "Calendar integration and why it matters", plus the pricing page, read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Go to tldv.io and choose \"Start for Free\".",
      "Connect your Google or Outlook calendar.",
      "Open your personal preferences and, under Automations, find \"Auto-record calendar events\". Choose \"All meetings\", \"Selected meetings\" or \"No meetings\".",
      "With \"Selected meetings\" you can limit recording to internal meetings, meetings you join, or titles and people you name. tl;dv says the internal and external condition isn't available to public email addresses such as Gmail.",
      "Record one meeting with people who have agreed, then open it in your library to read the transcript and AI notes.",
    ],
    sourceUrl: "https://support.tldv.io/en/articles/14441473",
  },

  whatItIs: [
    "An AI meeting notetaker for Zoom, Google Meet and Microsoft Teams: it records the call, writes up what was said, and lets you search every meeting you have recorded — or ask its AI a question across a whole set of them. For people who sit in a lot of calls and lose the details.",
    "**Why this over Otter,** also on this site: Otter is strongest on straight transcription, tl;dv leans on the *video* — clip a 60-second moment and send it, though free plans allow only a handful — and its free tier has no monthly minutes budget.",
    "**Why this over Zoom's or Teams' own notetaker:** those cover only their own platform. tl;dv sits across all three, so meetings from different apps land in one library. Its desktop app can also record without a bot from your computer's audio on any platform, though tl;dv's help centre says that mode captures audio only.",
  ],

  beforeYouStart: [
    "**Free to start, no card:** sign up, connect Google Calendar or Outlook, and choose which meetings get recorded. The calendar connection is the one to think about.",
    "**The free tier's shape matters more than its numbers.** Recording and transcription are generous; what is rationed is the *AI*: your first handful of meetings get full AI notes, then automatic notes cover only the opening minutes, and cross-meeting questions have a small allowance. Recordings age out — archived after days, deleted after months.",
    "Record a couple of calls a week and want only the notes, and you won't pay. You hit the wall wanting full AI notes on *every* meeting, recordings kept long-term, or them pushed into a **CRM**, the system a sales team keeps its customer records in. Paid plans are priced per person and are cheaper billed annually; current prices are on its Launchpad page.",
    "**First step:** connect your calendar, set auto-record to \"Selected meetings\" limited to internal meetings, and record one with your own team. tl;dv's help centre says the internal condition can't be used with a public address such as Gmail; in that case choose \"No meetings\" and add the bot by hand. Don't point a bot at a customer on day one.",
  ],

  security: [
    {
      kind: "text",
      text: "**Recording other people is a legal act, not a settings toggle.** Consent rules vary by where each person sits: some places need only one person on the call to agree (that can be you), others need *everyone* to agree first. Mixed country or US state on the call? Assume the strictest rule applies. Practically: say out loud at the start that you're recording and why, let people object, and don't record anything sensitive — HR issues, medical or legal matters, someone's pay — without written agreement. None of this is legal advice; if the stakes are real, ask someone qualified.",
    },
    {
      kind: "list",
      label: "What connecting your calendar actually hands over",
      items: [
        "Every event on your calendar — titles, times and the email addresses of everyone invited, including meetings tl;dv never records.",
        "Enough to auto-record meetings you don't even attend, if that setting is on — plus write access to edit your invites, if you turn on the consent flow.",
        "Attendee emails can be matched to contacts in a connected CRM, quietly turning your calendar into sales data.",
      ],
    },
    {
      kind: "list",
      label: "Where your meetings live afterwards",
      items: [
        "tl;dv's pricing page shows GDPR and **SOC 2** badges (SOC 2 is an audit of how a company handles customer data). Its privacy policy says it does not use customer content, including recordings and transcripts, to train or improve generative AI models, that outside AI providers may not either, and that it hosts on Google Cloud and Amazon Web Services.",
        "Deleting a meeting in the app is described as a permanent wipe, not a hide.",
        "**Sharing rules can automatically make recordings visible to your team or whole organisation** based on things like the meeting title. Check those rules before you record anything you'd rather keep to yourself — a badly worded rule is how a 1:1 ends up org-wide.",
        "Free recordings are kept for a few months. tl;dv's help centre says you're told four weeks before deletion and can download them only in that window, so get a call you care about out while you can.",
      ],
    },
  ],

  // tl;dv Privacy Policy and help centre articles "Auto-record", "Consent Collection" (September 24, 2026) and "What are the limits of the Free plan?", read live on 2026-12-21.
  privacySummary:
    `tl;dv's privacy policy says it does not use customer content, including recordings and transcripts, to train or improve generative AI models, and that the outside AI providers it uses may not either. Connecting a calendar shares every event's title, time and attendee emails, and with auto-record set to all meetings the bot joins calls even when you don't attend. Without a paid plan, the policy says recordings are kept for a few months only. Everyone on a call is recorded; tl;dv's Consent Collection setting can ask participants before the bot joins, and one decline blocks recording for that meeting.`,

  // tl;dv pricing page and help centre "What are the limits of the Free plan?", read live on 2026-12-21.
  planAdvice:
    `Start on Free. tl;dv's pricing page lists unlimited recordings and transcription there, with the limits falling on the AI: full AI notes for only your first several meetings, a small number of AI questions, and recordings kept for a few months. Pro removes the AI limits for one person's meetings and adds downloads, custom note templates and integrations. Business is for teams that want AI reports across many meetings and coaching features, and Enterprise adds single sign-on and admin controls. Stay on Free if you only need recordings and transcripts; pay when you want AI notes on every meeting or need to keep recordings.`,

  triad: {
    bestAt: [
      "Recurring internal meetings where nobody wants to be the notetaker",
      "Sales calls where you need to remember exactly what was promised",
      "User research and interviews, where the exact words matter",
    ],
    okayAt: [
      "Very large webinars — transcripts get long and speaker labels get muddled",
      "Being your only system of record; it captures what was said, not what was decided",
    ],
    avoid: [
      "Any call where you haven't told people you're recording",
      "Anything covered by medical, legal or financial confidentiality",
      "Genuinely private one-on-ones, especially with org-wide sharing rules on",
    ],
  },

  starterActions: [
    {
      title: "Record one internal meeting first",
      whatItDoes:
        "Sets the auto-record preference to internal meetings only, then lets the bot join one call with your own team.",
      whyHere:
        "tl;dv's auto-record preference splits meetings by email domain, so \"internal\" means everyone on the invite shares your company domain — a safe sandbox where you learn what the bot looks like, how long processing takes and how good the notes are.",
    },
    {
      title: "Turn on consent collection before your first external call",
      whatItDoes:
        "Enables consent collection in tl;dv's settings and limits it to external meetings.",
      whyHere:
        "tl;dv builds this in: it can rewrite the meeting link in your calendar invite so consent is asked before anyone joins, and you can scope it to external meetings.",
      tweak: "Test it with a friend first. A declined consent can't be undone for that meeting.",
    },
    {
      title: "Build a meeting template",
      whatItDoes:
        "Creates a notes template for one meeting type and assigns it, so that type's write-ups follow your structure rather than the default.",
      whyHere:
        "tl;dv saves templates and applies them per meeting type, so your standup and your sales calls get written up differently — decisions, action items, objections rather than a generic summary. Most beginners skip it.",
    },
  ],

  pitfalls: [
    "**Auto-record on \"all meetings\" is a firehose you'll regret** — a library of five-minute check-ins, and a bot showing up somewhere awkward. Start narrow.",
    "**\"Internal only\" is decided by email domain, not by vibes.** A contractor, an agency or a co-founder on a personal Gmail counts as external, so your \"safe\" setting can still put a bot in front of an outsider.",
    "**Sharing rules are set once and forgotten.** A rule written to share \"all sales calls\" will happily share the one a customer assumed was private. Re-read them after a month.",
  ],

  whereToNext: [
    { label: "More meeting and note-taking tools", categorySlug: "meetings-notes" },
    { label: "Connect your notes to your other tools", categorySlug: "workflow-automation" },
  ],
};
