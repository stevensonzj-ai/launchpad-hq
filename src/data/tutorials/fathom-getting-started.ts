import type { PlatformTutorialData } from "./types";

export const fathomTutorial: PlatformTutorialData = {
  slug: "fathom-getting-started",
  platformSlug: "fathom",
  title: "Getting Started with Fathom",
  tagline:
    "A free AI note-taker for Zoom, Google Meet and Teams that records, transcribes and summarises your calls — generous on the free plan, with sharing defaults worth changing.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-10-24",
  changelogUrl: "https://help.fathom.video/en/articles/6220097",
  accessTier: "FREE",

  howItWorks:
    "You connect your Google or Microsoft calendar and install Fathom's desktop app. When a Zoom, Meet or Teams call starts, Fathom records it — usually with a visible \"Fathom Notetaker\" bot — then gives you a transcript, an AI summary and highlights you can clip and share. On a Mac there's also a newer bot-free mode.",

  // Fathom help centre, "Quick Start Guide" (articles/276608), read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Go to fathom.ai and sign up with your Google or Microsoft account.",
      "Connect your Google or Microsoft calendar when asked. With a personal address such as Gmail, Fathom's quick-start guide says you need a meeting with a Zoom, Meet or Teams link on your calendar in the next seven days.",
      "Download the desktop app for Windows or Mac, open it and log in.",
      "In Settings, connect the meeting platforms you use and choose whether Fathom records and shares automatically. Leave automatic sharing off until you have seen what a recap contains.",
      "Join your next meeting, or a test call, and check that the recording and summary appear in Fathom afterwards.",
    ],
    sourceUrl: "https://help.fathom.video/en/articles/276608",
  },

  whatItIs: [
    "Fathom is an AI meeting assistant. Its homepage describes it as an AI notetaker that summarizes your meetings so you can focus on the conversation. It works with Zoom, Google Meet and Microsoft Teams, and its free plan includes unlimited recordings, storage and transcription, per its help centre.",
    "Most people meet Fathom as a bot: a participant called \"Fathom Notetaker\" joins the call and records. There is also a bot-free mode. Fathom's pricing page lists bot-free capture as a beta on Mac, and its Microsoft Teams help page (edited December 16, 2026) says eligible users of the newer desktop app can capture Teams meetings without a bot on a supported Windows or Mac device, depending on account, device and capture mode. Expect the bot wherever bot-free capture isn't offered to you.",
    "After the call you get a transcript in English or one of 38 other languages, an AI summary using a meeting template, and highlights you can turn into short clips. **Ask Fathom** is a chat that answers questions about your calls. On Free, Fathom's plan comparison (edited December 17, 2026) says questions about a single call work on your first few recorded calls each month, while questions across all your calls aren't capped. Premium removes the single-call cap and adds AI action items and follow-up emails. An iPhone app records in-person conversations.",
  ],

  beforeYouStart: [
    "**You need a Google or Microsoft account.** Fathom's help centre says it only supports Google- or Microsoft-based email addresses. Signing up with a personal address like Gmail has an extra hurdle: Fathom's quick-start guide says you need a Zoom, Meet or Teams meeting on your calendar in the next seven days to finish sign-up.",
    "**The free plan is genuinely useful.** Fathom's help centre lists unlimited recordings, storage and transcription on Free, with its advanced AI summaries for a limited number of calls each month and a simpler summary after that. New accounts also get a 30-day free preview of the paid Premium features.",
    "**Paid plans are per person.** Premium, Team and Business are each billed per user, with a discount for paying annually; current prices are on its Launchpad page. Team and Business need at least two users. Fathom's pricing page shows both monthly and annual prices as \"/month\", so check the Monthly/Annually toggle before you buy.",
  ],

  gettingSetUpSafely: {
    officialSource:
      "Sign up at fathom.ai and download the desktop app from fathom.video/download. Fathom's help centre warns about impostors posing as Fathom, so don't install anything from a link in an unexpected email.",
    body: [
      "**Turn on consent requests.** Fathom's opt-in setting, Auto Request Recording Consent, emails the external attendees of scheduled calendar meetings, generally about 24 hours ahead. Its help centre (edited December 14, 2026) says that on Zoom the email only goes out if you are the host, that on Meet and Teams it can go out even when you are not, and that impromptu calls get none. If one attendee declines, auto-capture is switched off for that meeting, but if nobody replies, Fathom can still capture it.",
      "**Check who gets the notes.** Fathom's sharing guide says that if auto-share is turned on, notes go to everyone on the calendar invite, including people who didn't attend. Leave it off, or limit it, until you know what a recap contains.",
      "**Lock down links.** On Free and individual plans, recording links default to \"Anyone with the link can view\". Restrict sensitive recordings one by one, and remember a share can't be unsent, only revoked.",
      "**Run a test call.** Start a meeting on your own and confirm a recording and summary appear in Fathom afterwards.",
    ],
    vendorDocsUrl: "https://help.fathom.video/en/articles/276608",
  },

  security: [
    {
      kind: "text",
      text: "Recording a meeting records other people. Fathom's help centre says you can't record without asking, and that getting consent is your responsibility. With the bot, people can see it in the participant list, and Zoom shows a recording banner. With bot-free capture nothing visible joins, so the notice depends on settings you or your admin turn on, such as the consent email or a message in the meeting chat. Telling people at the start of the call is still on you.",
    },
    {
      kind: "list",
      label: "What Fathom does with your recordings:",
      items: [
        "Fathom's privacy policy (updated August 16, 2026) says its outside AI providers, such as OpenAI, Anthropic and Google, may not train on your data — but Fathom may use de-identified meeting data to train its own models unless you opt out in your settings.",
        "Fathom says it is SOC 2 Type II, GDPR and HIPAA compliant, and stores data in the US. Its pricing page lists HIPAA compliance with a standard business associate agreement on Team and Business, and a custom one on Enterprise.",
        "Deleting a call can't be undone. Automatic retention policies are Enterprise-only.",
      ],
    },
  ],

  // Fathom Privacy Policy (last updated August 16, 2026) and help centre "Is Fathom secure" and "Recording Notices and Consent" (edited December 14, 2026), read live on 2026-12-21.
  privacySummary:
    `Fathom's privacy policy (last updated August 16, 2026) says the outside AI providers it uses may not train on your data. Fathom itself may use de-identified customer data to improve its own models, and its help centre says you can opt out at any time in My Settings, with team admins able to opt out everyone in Organization Settings. Fathom says all data is stored in the United States and that it does not sell it. When you delete your account, its help centre says your recordings are removed, and backups follow a week later. Other people are in your recordings too, and Fathom says getting their consent is your responsibility.`,

  // Fathom pricing page and help centre "Free vs. Premium for Individuals" (edited December 17, 2026), read live on 2026-12-21.
  planAdvice:
    `Start on Free, which Fathom's pricing page calls free forever. Recordings, storage and transcription aren't capped there; the monthly limits fall on the richer AI summaries and on questions about a single call. New accounts get a preview of Premium for the first 30 days, then drop back to Free unless you pay. Premium is for one person who wants every call summarised with any template, plus AI action items and follow-up emails. Team and Business are for two or more people, with a shared workspace on Team and CRM field sync and coaching on Business. Enterprise is billed annually only. Check the Monthly and Annually toggle before comparing.`,

  triad: {
    bestAt: [
      "Recording and summarising lots of video calls for free, with no cap on recordings.",
      "Turning a long call into short clips you can share with people who weren't there.",
      "Mac users who'd rather not have a bot in the call, via the bot-free mode as it rolls out.",
    ],
    okayAt: [
      "Asking questions of a single call on Free. That works only on your first few calls each month; Premium removes the cap.",
      "Platforms beyond the big three. Fathom's help centre lists Chromebooks, Linux, iPads, webinars and breakout rooms as unsupported.",
    ],
    avoid: [
      "Keeping the default sharing settings for sensitive meetings.",
      "Assuming silence means consent — no reply to a consent email still means Fathom records.",
    ],
  },

  starterActions: [
    {
      title: "Set sharing before your first call",
      whatItDoes:
        "In your settings, check whether auto-share is on and, if it is, limit who receives notes; then switch recording links away from the \"Anyone with the link\" default.",
      whyHere:
        "If auto-share is on, Fathom sends notes to everyone on the invite, and on Free and individual plans recording links default to anyone-with-the-link. Checking both first means nothing leaves your account by surprise.",
    },
    {
      title: "Record a test call",
      whatItDoes:
        "Start a Zoom, Meet or Teams call with yourself (or a friend who's agreed), talk for a few minutes, then end it and open the recording in Fathom.",
      whyHere:
        "It confirms your calendar and platform are connected properly before a real meeting depends on it.",
    },
    {
      title: "Clip the moment that matters",
      whatItDoes:
        "In a finished recording, highlight a key exchange and turn it into a clip to share.",
      whyHere:
        "Clips are where Fathom saves other people time: a 90-second clip beats sending someone an hour-long recording.",
    },
    {
      title: "Ask your call a question",
      prompt: "What did we agree on next steps, and who owns each one?",
      whyHere:
        "Try this in Ask Fathom during your 30-day Premium preview. It shows whether the paid chat features are worth it before the preview ends.",
    },
  ],

  pitfalls: [
    "**The Meet link has to be in the right place.** Fathom's help centre says Google Meet links must be in the event's Location field, on your primary calendar.",
    "**The bot gets stuck in the lobby.** On Zoom and Teams you may need to admit Fathom from the waiting room, and Teams meetings with end-to-end encryption can't be recorded.",
    "**Free summaries step down after a monthly allowance.** The advanced summaries cover only your first few calls each month.",
    "**A blocked Gmail sign-up is final.** If sign-up with a personal email is blocked, Fathom says you can't make another free account with that email.",
  ],

  whereToNext: [
    { label: "More meeting & note tools", categorySlug: "meetings-notes" },
    { label: "Voice & speech tools", categorySlug: "voice-speech" },
    { label: "Sales tools that use call notes", categorySlug: "sales-marketing-seo-ai" },
  ],
};
