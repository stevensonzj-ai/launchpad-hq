import type { PlatformTutorialData } from "./types";

export const googleVeo31Tutorial: PlatformTutorialData = {
  slug: "google-veo-3-1-getting-started",
  platformSlug: "google-veo-3-1",
  title: "Getting Started with Google Veo",
  tagline:
    "Describe a shot, get a few seconds of video with the sound already in it.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://ai.google.dev/gemini-api/docs/changelog",
  accessTier: "FREE",

  howItWorks:
    "You describe a shot — what's in frame, how the camera moves, what you hear — and the **model** (the AI \"brain\" doing the work) returns a few seconds of video with its own sound. Each attempt is a fresh roll, not an edit, so you steer by rewriting and going again.",

  // support.google.com/flow/answer/16353333 (stored copy dated 2026-12-17) and answer/17025472 (read live in Chrome) read on 2026-12-18.
  firstSteps: {
    steps: [
      "Check that you are 18 or over and in a region Flow supports. Google asks you to verify your age.",
      "On a desktop computer, open Flow at labs.google/fx/tools/flow in Chrome or another Chromium-based browser such as Edge. Google's help says other browsers and phones may have bugs.",
      "Sign in with your Google account. Flow's Get started article says you do not need a subscription for basic video generation and editing, and you get a daily allotment of credits.",
      "Start a project, pick the cheapest model on offer and describe one shot.",
      "Watch your credits. Each generation spends some, and the amount depends on the model, the resolution and the length.",
      "If you do not want your work used to improve Google's products, click More at the top of Flow and turn off Help improve Google Flow.",
    ],
    sourceUrl: "https://support.google.com/flow/answer/16353333",
  },

  whatItIs: [
    "A text-to-video tool from Google DeepMind, reached through Google's own apps — a Google account is the only login you need.",
    "It makes picture and sound in one pass — Google's docs list native audio as always on, where most rivals in this class hand you silent video you score yourself.",
    "That, a daily allowance Google's own pages describe as free, and no new account or card is why you'd pick it over Runway, Pika or the Sora-class tools. It lives in Google Flow, a studio with projects and a timeline rather than a bare text box.",
  ],

  beforeYouStart: [
    "**Start in Google Flow** (`flow.google.com`), not the Gemini chat app — video there currently needs a paid Google AI plan.",
    "The free allowance is small and spent per attempt. Flow's \"Get started\" article and its credits help article (both read on 18 December 2026) say a signed-in Google account gets basic generation and editing and a small daily allowance of Flow **credits**, the unit of spend, with no subscription. Omni Flash 1.2 costs 1 credit per second at 360p and 3 per second at 720p; Veo 3.1 Lite costs 10 for a 4, 6 or 8 second 720p video, or 5 for Ultra subscribers, so a daily allowance covers a few short clips. Credits don't roll over, and mush costs the same as your hero shot.",
    "You'll pay past the experimenting stage, because ten attempts at one shot is a normal session. Paid Google AI plans run from a low-cost entry tier through a mainstream tier to expensive top tiers; check the plan page, these move.",
    "**First step:** sign in, pick the cheapest model, and run one description several times. How much a single wording varies is day one's real lesson. You must be 18 or over and in a supported country.",
  ],

  security: [
    {
      kind: "text",
      text: "Flow runs on your Google account and has its own privacy notice. Google's \"Manage your data in Google Flow\" help page (read on 18 December 2026) says that while the Help improve Google Flow setting is on, Google may use your interactions, uploads and generated output to improve and develop its products and machine-learning technologies. It says interactions are reviewed by trained reviewers once automated tools have removed identifying details, and kept for up to 18 months separately from your Google Account. You can turn the setting off under More at the top of Flow. Assume a person could read what you type.",
    },
    {
      kind: "list",
      label: "Watermarks, and what you may not generate",
      items: [
        "Every video from Google's video models carries SynthID, an invisible **watermark** — a mark identifying output as AI-made. You can't turn it off, and Google's own detector reads it: disclose rather than be caught not disclosing.",
        "A visible watermark is a separate toggle in Flow's profile menu, applied automatically for users in India, South Korea and Vietnam.",
        "Google's Generative AI Prohibited Use Policy bans impersonating a person, living or dead, without explicit disclosure in order to deceive; non-consensual intimate imagery; and using personal data or biometrics without legally required consent. So don't animate a photo of a real colleague or public figure — expect refusals, and occasional false ones on invented characters that merely look real.",
      ],
    },
  ],

  // support.google.com/flow/answer/17025472, Manage your data in Google Flow (read live in Chrome) read on 2026-12-18.
  privacySummary:
    `Flow has its own privacy notice. Google's help page says that while the Help improve Google Flow setting is on, Google may use what you type, upload and generate to improve and develop its products and machine-learning technologies. It also says interactions are reviewed by trained reviewers after automated tools remove details such as email addresses and phone numbers, and are kept for up to 18 months, separately from your Google Account. You can turn the setting off under More. Do not enter anything you would not want a reviewer to see.`,

  // support.google.com/flow/answer/16353333 and answer/16526234 (stored copies dated 2026-12-17 and 2026-12-18) read on 2026-12-18.
  planAdvice:
    `Start without a subscription. Flow's help pages say a signed-in Google account gets daily credits for basic generation and editing, and that the Google AI Plus, Pro and Ultra plans add a larger monthly pool. Neither daily nor monthly credits roll over. Pay only when a normal session keeps running out before the shot is right.`,

  triad: {
    bestAt: [
      "Short establishing shots and B-roll where nobody speaks",
      "Atmosphere — weather, light, texture, room tone, ambient sound",
      "Animating a still image you already like",
    ],
    okayAt: [
      "Dialogue and lip-sync — it'll try; results vary shot to shot",
      "Continuing a clip you liked — on some Flow model options, not others",
      "On-screen text, signage, product and logo accuracy",
    ],
    avoid: [
      "Surgical edits to a clip you already have — a generator, not an editor",
      "Client work signed off without a human watching every frame",
    ],
  },

  starterActions: [
    {
      title: "Write like a camera operator, not a customer",
      prompt:
        "Handheld medium shot, shallow depth of field: a woman in a yellow raincoat steps off a bus into heavy rain, rain drumming on her hood, bus doors hissing shut behind her.",
      whyHere:
        "Veo's controls are built around camera movement and framing, so film-set words work as instruction: handheld means the camera is carried rather than fixed, shallow depth of field means only the woman is sharp. The rain and the hiss arrive as sound in the same pass.",
      tweak: "Swap handheld for a locked-off tripod. Same story, colder temperature.",
    },
    {
      title: "Animate a photo you own",
      prompt:
        "Animate this still: the camera drifts slowly to the right, steam rises from the mug, soft morning room tone with faint birdsong outside the window.",
      whyHere:
        "Image-to-video is core to the Veo family, and because audio is native, a silent photograph comes back with a soundscape.",
      tweak: "Ask for a push in instead of a drift right.",
    },
    {
      title: "Bridge a first frame and a last frame",
      prompt:
        "Move from the first frame to the last frame in one continuous handheld take with no cuts, keeping the ambient street sound running throughout.",
      whyHere:
        "First-and-last-frame control is a documented Veo capability — you fix where the shot starts and ends, and it solves only the middle.",
      tweak: "Use two near-identical frames with one moving object.",
    },
  ],

  pitfalls: [
    "**A \"video\" here is a handful of seconds.** Flow's Veo options currently produce roughly four, six or eight seconds, the newer companion model about ten. Anything longer is you assembling clips, and continuity between them is the real work.",
    "**The model names change faster than any tutorial.** Google ships new video versions constantly and is rolling out a successor, Gemini Omni, which replaces Veo in the Gemini app while both stay selectable in Flow. Trust the in-product menu over any guide, including this one.",
    "**Consistency across clips stays hard.** The same character generated twice gives two similar-ish people; reference images improve the odds, not guarantee a match.",
  ],

  whereToNext: [
    { label: "More video tools to compare it against", categorySlug: "video-creation-editing" },
    { label: "Make the still images you feed it", categorySlug: "image-generation-editing" },
  ],
};
