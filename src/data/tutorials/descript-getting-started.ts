import type { PlatformTutorialData } from "./types";

export const descriptTutorial: PlatformTutorialData = {
  slug: "descript-getting-started",
  platformSlug: "descript",
  title: "Getting Started with Descript",
  tagline: `Edit audio and video by editing the transcript — powerful, intuitive, and easier to misuse than it looks.`,
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-10-14",
  changelogUrl: "https://feedback.descript.com/changelog",
  accessTier: "FREE",

  howItWorks:
    `Descript transcribes your recording and then lets you edit the media by editing the text. Delete a sentence from the transcript and it disappears from the audio and video; rearrange a paragraph and the footage follows. For anything dialogue-driven, that collapses a timeline-editing skill into a word-processing one. You play it back, cut more, play it again.`,

  // Descript help centre, "Sign in to Descript", "Descript for web" and "Get started with Descript", read live on 2026-12-21.
  firstSteps: {
    steps: [
      "Go to web.descript.com and sign in with Google, a Claude account, an emailed one-time passcode, or an email address and password.",
      "During onboarding Descript asks whether to share your data to help improve the app. Choose then; you can change it later in App Settings, on the Profile tab.",
      "Stay in the browser, or download the desktop app for Mac or Windows. Descript's help centre says the web editor works best in Chrome, Edge or Opera, and that recording in the browser is not available in Firefox.",
      "Start a project by recording, or by dragging in an audio or video file. Descript transcribes it automatically.",
      "Edit the transcript like a document: delete a few words, then play it back to hear them gone.",
    ],
    sourceUrl: "https://help.descript.com/getting-started/sign-in",
  },

  whatItIs: [
    `An audio and video editor built around transcript editing rather than a timeline.`,
    `Aimed at spoken-word content — podcasts, interviews, tutorials — rather than at cinematic video work.`,
    `Metered on **two separate things at once**: how much media you bring in, and how much AI you use on it.`,
    `Distinct from voice-generation tools: this edits recordings of real people rather than synthesising new speech, though it can do both.`,
  ],

  beforeYouStart: [
    `The free plan gives a small monthly allowance of media, a one-time grant of AI credits, watermarked exports at 720p, and a single seat. It is a real trial, not a demo.`,
    `Paid plans step up from Hobbyist through Creator to Business, all priced per person; see current plans on the tool page. Monthly billing costs more than annual.`,
    `**Media minutes and AI credits are different meters.** Manual transcript cuts barely touch credits; leaning on the AI assistant exhausts them first. Which limit you hit depends on how you work, not how much you work.`,
    "Descript runs in a browser tab or as a desktop app for Mac and Windows. Its help centre says it is not designed for small mobile screens or tablets.",
    "Cloning a voice requires the speaker to record or upload a spoken consent statement, in English, by design.",
  ],

  security: [
    {
      kind: "text",
      text: "Voice cloning here is gated: creating a voice clone requires the speaker to record or upload Descript's spoken consent statement, which is a deliberate barrier against cloning someone who has not agreed. Descript's help centre says it cannot clone a deceased person, a non-consenting person, or audio from an AI source. That gate is real and worth respecting rather than working around.",
    },
    {
      kind: "text",
      text: `The more distinctive risk is one no consent gate addresses. **Transcript editing makes misrepresentation trivially easy.** Deleting one word from a guest's sentence — a "not", a qualifier, a hedge — changes what they said, and the edit is seamless and invisible in the finished audio. Nothing warns you, because the tool cannot tell a tightening edit from a distorting one.`,
    },
    {
      kind: "list",
      label: "Working with other people's recordings",
      items: [
        `Get consent to record before you record, and be explicit that the recording will be edited.`,
        `Draw your own line between removing filler and changing meaning, and hold it when a cut would be convenient.`,
        `Send the edit to the person for review when their words carry any weight — a claim, a commitment, an opinion attributed to them.`,
        `Treat voice cloning of anyone but yourself as needing express, specific permission, whatever the tool permits.`,
      ],
    },
    {
      kind: "text",
      text: `Recordings are processed in the cloud, so interviews containing confidential or personal material are leaving your machine. Worth deciding before you upload, not after.`,
    },
  ],

  // Descript help centre "Account data and privacy" and "Create a custom voice clone", read live on 2026-12-21.
  privacySummary:
    `Descript's help centre says the AI models it runs in production today use no customer data, and that its research models learn only from users who opted in to data sharing. You are asked about data sharing during onboarding, and you can switch it off later in App Settings, on the Profile tab, under Share data with Descript. Enterprise drives have sharing off, with no switch. Descript says outside providers such as OpenAI work under agreements not to train on your data. Recordings are still uploaded and processed in the cloud. To clone a voice, the speaker must record or upload Descript's consent statement in English.`,

  // Descript pricing page, read live on 2026-12-21.
  planAdvice:
    `Start on Free. It is a real trial: a small monthly allowance of media, a one-time batch of AI credits, watermarked exports at a lower resolution, and one seat. Hobbyist is for one person who wants watermark-free exports and a monthly AI allowance. Creator raises both allowances and the export resolution, lets a small team join, and is the first plan where Descript's pricing page lists top-ups for more media hours and AI credits. Business adds translation and dubbing with proofreading, custom avatars and a larger team. Enterprise is sold through sales. Check the Monthly and Annual toggle before comparing, because annual billing is cheaper per month.`,

  triad: {
    bestAt: [
      `Cutting dialogue-driven audio and video quickly`,
      `Removing filler words and false starts in bulk`,
      `Producing transcripts, captions, and short clips from one recording`,
      `Making editing approachable for people who have never opened a timeline editor`,
    ],
    okayAt: [
      `Multi-camera and heavily layered video, which it handles but is not built for`,
      `Music and sound design, which are outside its focus`,
      `Collaborative editing, which works but is not its strength`,
    ],
    avoid: [
      `Colour grading, compositing, and finishing work — use a real video editor`,
      `Editing anyone else's words without a clear line on what you will and will not change`,
      `Heavy AI use on a small plan, where credits disappear faster than you expect`,
    ],
  },

  starterActions: [
    {
      title: "Edit something by deleting words",
      whatItDoes:
        "Imports a short recording, waits for the transcript, then selects a few words in the text and deletes them — and plays the result back to hear them gone from the audio.",
      whyHere: `The core idea sounds abstract and becomes obvious the moment you do it once.`,
      tweak: `Use a recording of yourself. The first edits are always clumsy and you will not mind.`,
    },
    {
      title: "Remove filler words in one pass",
      whatItDoes: `Finds and strips hesitations across the whole recording at once.`,
      whyHere: `The single biggest time saving the tool offers, and the clearest demonstration of why transcript editing works.`,
      tweak: `Listen back afterwards. Removing every hesitation can make speech sound unnaturally clipped — put a few back.`,
    },
    {
      title: "Watch your two meters for one project",
      whatItDoes:
        "Checks the media-minutes and AI-credits balances in your account before and after one project, to see which one moved more.",
      whyHere: `Discovering which limit you hit first tells you which plan you actually need, and prevents the bill surprise this platform is known for.`,
      tweak: `Do one project mostly manually and one mostly with the AI assistant. The difference in credit use is stark.`,
    },
    {
      title: "Set your own editing line before you edit a guest",
      whatItDoes:
        "Decides, before opening a guest's transcript, which cuts you will make to their words — fillers, false starts — and which you will not.",
      whyHere: `Deciding what you will not change is much easier before you are staring at a cut that would make the episode better.`,
      tweak: `Write it down. "Filler and false starts yes, meaning no" is a rule you can actually apply under time pressure.`,
    },
  ],

  pitfalls: [
    `**Two meters, not one.** Media minutes and AI credits run out independently. Heavy AI users hit credits first; heavy importers hit minutes. Size your plan by which one you will exhaust.`,
    `**Seamless edits can change meaning.** Cutting one qualifier from someone's sentence is invisible in the output and misrepresents them. The tool will not warn you, so the judgement is entirely yours.`,
    `**Bill shock is the most common complaint.** Costs climb fast once a team exceeds included limits. Watch the meters during your first month rather than at the end of it.`,
    `**It is not a full video editor.** Colour work, compositing, and advanced effects belong elsewhere. Descript is for cutting dialogue, and it is excellent at that.`,
    `**Everything uploads.** Recordings are processed in the cloud. If an interview contains confidential material, that decision needs making before the upload, not after.`,
  ],

  whereToNext: [
    { label: "Voice and speech tools", categorySlug: "voice-speech" },
    { label: "Video creation and editing", categorySlug: "video-creation-editing" },
  ],
};
