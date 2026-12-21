import type { PlatformTutorialData } from "./types";

export const firefliesAiTutorial: PlatformTutorialData = {
  slug: "fireflies-ai-getting-started",
  platformSlug: "fireflies-ai",
  title: "Getting Started with Fireflies.ai",
  tagline:
    "An AI note-taker that joins your video calls, transcribes them and sends summaries — once you've told it which meetings to join and who should get the notes.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-10-23",
  accessTier: "FREE",

  howItWorks:
    "You connect your Google or Outlook calendar. Fireflies' note-taker, **Fred**, then joins your video meetings as a participant, records and transcribes them, and afterwards sends a summary with action items. You can search transcripts or ask **AskFred**, its chat assistant, questions about one meeting or many.",

  // Fireflies help centre, "How to create a Fireflies account", read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Go to fireflies.ai, click \"Get started\" and choose \"Continue with Google\" or \"Continue with Microsoft\".",
      "Tick the box that lets Fireflies see your calendar, then click Continue.",
      "On the meeting settings screen, set \"Meetings Fireflies will join\" and \"Send meeting recaps to\". The defaults are every calendar meeting with a web-conference link and everyone on the invite.",
      "Answer the questions about your role and the tools you use. Inviting coworkers is optional, and each one who accepts becomes a paid seat if you upgrade.",
      "Skip the optional free trial of the Business plan unless you want it. Fireflies says it needs a credit card.",
    ],
    sourceUrl: "https://guide.fireflies.ai/articles/9016807101-how-to-create-a-fireflies-account",
  },

  whatItIs: [
    "Fireflies.ai is a meeting assistant built around a bot. Its help centre describes Fred as Fireflies' bot, which joins calls as fred@fireflies.ai on Zoom, Google Meet, Microsoft Teams and other platforms, then produces a transcript, summary and action items. The pricing page lists transcription in more than 100 languages.",
    "If you don't want a bot on the call, there are other ways in. The desktop app can capture your computer's audio with no bot joining — Fireflies says that mode keeps only the transcript and summary, not audio or video. The Chrome extension can record Google Meet calls without a bot joining — audio only, and only for Google Meet in Chrome. The iPhone and Android apps record in-person meetings, and you can upload audio or video files.",
    "After the meeting, **AskFred** answers questions about what was said, inside one meeting or across past meetings and connected apps. You can also clip short **soundbites** of key moments, and send notes automatically to tools like Slack, Notion or a CRM. The pricing table marks integrations as included on every plan, while the FAQ on the same page says app and CRM integrations come with the paid tiers, so check the one you need.",
  ],

  beforeYouStart: [
    "**Sign-up connects your calendar.** On the web you sign in with Google or Microsoft (Outlook) and grant calendar access. Fireflies' account guide says the desktop app also offers Apple sign-in, which does not connect a calendar. Fireflies supports one calendar per account. During setup it asks two important questions: which meetings Fred should join, and who should get the recap emails.",
    "**Change the defaults before your first meeting.** Fireflies' account-setup guide says the defaults are to join every calendar meeting with a video link and to send recaps to everyone on the invite — including outside guests. Most beginners want \"Only meetings that I own\" or \"Only when I invite fred@fireflies.ai\", and recaps sent only to themselves at first.",
    "**Free has catches.** Fireflies' free plan has limited storage shared by the team, a length limit per recording and a one-time batch of AI credits. Its help centre says unlimited transcription on Free only applies while auto-join is set to all meetings with a web-conference link **and** recaps go to everyone on the invite. With any narrower choice, accounts created since September 1, 2026 get only a few meeting transcriptions. Downloading transcripts needs a paid plan.",
    "**Paid plans are per seat.** Pro is {{price:fireflies-ai:Pro}}, with Business and Enterprise above it; annual billing costs less, and Enterprise is annual only. Separately, **AI credits** pay for extra AI features. Fireflies' help centre says that when a paid credits package runs out, it moves you up to the next credit tier automatically unless you switch off Auto upgrade.",
  ],

  gettingSetUpSafely: {
    officialSource:
      "Sign up at fireflies.ai and install the desktop app, mobile apps or Chrome extension only from links on fireflies.ai or the official app stores. Fireflies asks for calendar access, so review the permission screen to make sure it's the real thing.",
    body: [
      "**Set who Fred records.** In Settings → Recording & Privacy, choose your auto-join option. \"Only when I invite fred@fireflies.ai\" gives you the most control; on the Free plan, Fireflies' help centre says it also caps how many meetings get transcribed.",
      "**Set who gets the notes.** In the same area, change recap emails from \"Everyone on the invite\" to \"Only me\", or to your team, until you're sure what a recap contains. On the Free plan, Fireflies' help centre says that choice also ends unlimited transcription.",
      "**Check sharing.** Fireflies' help centre says meeting privacy defaults to \"Teammates & Anyone with Link\", meaning anyone with a forwarded link can view it. Tighten it if your meetings are sensitive; Fireflies offers to apply the change to past meetings too.",
    ],
    vendorDocsUrl: "https://guide.fireflies.ai/articles/9016807101-how-to-create-a-fireflies-account",
  },

  security: [
    {
      kind: "text",
      text: "A bot that joins meetings records other people, so consent is the first thing to manage. Fireflies' consent guide says it follows your meeting platform's recording rules, and most meetings are opt-out — the bot joins, and people have to remove it. Recording-consent laws vary by place, so tell people up front. Fireflies has two settings you switch on yourself: an email to attendees an hour before with a link to decline recording, and a message pinned in the meeting chat.",
    },
    {
      kind: "list",
      label: "Handy controls:",
      items: [
        "Type `/ff pause` or `/ff leave` in the meeting chat to pause or remove Fred. Fireflies' consent guide says these commands work on Google Meet, Microsoft Teams and Zoom.",
        "Recording Rules can stop Fred joining meetings that match a keyword, email or domain — useful for HR or medical calls.",
        "Only a meeting's owner can delete it, and deletion is permanent.",
      ],
    },
    {
      kind: "text",
      text: "Fireflies' privacy policy (last updated September 28, 2026) says personal information isn't used to train AI models and that its AI vendors keep no meeting content after processing. Its pricing page lists SOC 2 Type II and GDPR compliance; HIPAA agreements require Enterprise.",
    },
  ],

  // Fireflies Privacy Policy (last updated September 28, 2026) and help centre articles on recap privacy and recording consent, read live on 2026-12-21.
  privacySummary:
    `Fireflies' privacy policy (last updated September 28, 2026) says it does not use personal information to train AI models, bars its vendors from doing so by contract, and says meeting content is not kept by those vendors after processing. The bigger exposure is sharing. By default Fireflies joins every calendar meeting with a video link, emails the recap to everyone on the invite, and sets each meeting to "Teammates & Anyone with the link". The other people on your calls are recorded too, and Fireflies' consent guide leaves telling them to you, with an optional email notice and chat message you switch on yourself.`,

  // Fireflies pricing page and help centre "Unlock Unlimited Transcriptions on the Fireflies Free Plan", read live on 2026-12-21.
  planAdvice:
    `Start on Free to test the transcript quality. Fireflies' help centre says Free only stays unlimited while the notetaker joins every meeting and recaps go to everyone on the invite; with narrower settings a new account gets only a few transcribed meetings. If you want the private settings and regular use, that is the reason to pay for Pro, which also adds video recording and downloads. Business adds unlimited storage and team analytics. Enterprise is billed annually only and is where the HIPAA agreement, single sign-on and custom retention sit. The optional trial at sign-up is of Business and asks for a card.`,

  triad: {
    bestAt: [
      "Recording and summarising lots of video calls without anyone taking notes.",
      "Finding what was said across weeks of meetings by search or by asking AskFred.",
      "Pushing meeting notes into Slack, Notion or a CRM automatically.",
    ],
    okayAt: [
      "Accuracy in hard conditions. Fireflies' own guide says background noise, accents, people talking over each other and poor connections all reduce it.",
      "Meetings where a visible bot feels awkward — use the desktop app's no-bot mode instead.",
    ],
    avoid: [
      "Leaving the defaults on: every meeting recorded, recaps to every guest, links viewable by anyone.",
      "Recording people who haven't been told.",
    ],
  },

  starterActions: [
    {
      title: "Lock down the defaults",
      whatItDoes:
        "In Settings → Recording & Privacy, set auto-join to \"Only meetings that I own\", send recaps only to yourself, and set meeting privacy to teammates only.",
      whyHere:
        "Fireflies' defaults record every meeting with a video link and email notes to every guest. Starting narrow means nothing goes out that you haven't seen. On the Free plan the narrow settings limit you to a few transcribed meetings, so decide which matters more to you.",
    },
    {
      title: "Ask about one meeting",
      prompt: "What were the key decisions in this meeting, and who agreed to do what by when?",
      whyHere:
        "Open a processed meeting and ask AskFred. Fireflies' help centre recommends specific questions like this, and checking the answer against the transcript before you act on it.",
    },
    {
      title: "Ask across meetings",
      prompt: "List my action items from this week's meetings.",
      whyHere:
        "This is one of Fireflies' own example questions for AskFred across meetings (Ctrl/Cmd+J). It's the best way to see why a searchable meeting history is useful.",
    },
    {
      title: "Try it without a bot",
      whatItDoes:
        "Install the desktop app and record your next call from your computer's audio instead of inviting Fred.",
      whyHere:
        "Fireflies says this mode keeps only the transcript and summary, with no audio or video saved — a gentler option for small or sensitive meetings.",
    },
    {
      title: "Turn on the courtesy notices",
      whatItDoes:
        "Enable the pre-meeting email that lets attendees decline recording, and the pinned chat message announcing that the meeting is being recorded.",
      whyHere:
        "Fireflies' consent guide treats both as settings you switch on yourself. Turning them on makes telling people the default rather than an afterthought.",
    },
  ],

  pitfalls: [
    "**Fred turning up uninvited.** If it joins a meeting it shouldn't, check your auto-join setting — and remember it follows your calendar, not your intentions.",
    "**Outsiders getting your recaps.** Recap emails go to everyone on the invite by default, including people without a Fireflies account.",
    "**Running out of Free storage.** The free plan's storage cap doesn't reset monthly; you'll need to delete old meetings to open new ones.",
    "**Surprise AI-credit charges.** On paid plans, Fireflies' help centre says a credits package that runs out is upgraded to the next tier automatically. Switch off Auto upgrade in your AI credits settings if you don't want that.",
  ],

  whereToNext: [
    { label: "More meeting & note tools", categorySlug: "meetings-notes" },
    { label: "Voice & speech tools", categorySlug: "voice-speech" },
    { label: "Automate what happens after the call", categorySlug: "workflow-automation" },
  ],
};
