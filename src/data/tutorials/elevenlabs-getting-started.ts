import type { PlatformTutorialData } from "./types";

export const elevenlabsTutorial: PlatformTutorialData = {
  slug: "elevenlabs-getting-started",
  platformSlug: "elevenlabs",
  title: "Getting Started with ElevenLabs",
  tagline:
    "Turn text into remarkably natural speech — and, with permission, clone a specific voice — across dozens of languages.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-30",
  changelogUrl: "https://elevenlabs.io/changelog",
  accessTier: "FREE",

  howItWorks:
    "You paste text, choose a voice — a stock one, a community one, or one you've cloned from a sample — and it generates the audio. You listen, adjust the text or pick a different voice, and generate again until it sounds right, then keep the take you like.",

  // The privacy step follows ElevenLabs' help article "Is my data used to improve
  // ElevenLabs' AI models?", read on 2026-12-09.
  firstSteps: {
    steps: [
      "Go to elevenlabs.io and create a free account.",
      "Open Text to Speech and paste a sentence or two.",
      "Pick one of the built-in voices and generate the audio, then listen.",
      "Change the text or try a different voice, and generate again until it sounds right.",
      "Click your profile icon, open **Terms and privacy**, then **Data use**, and decide whether to leave **Improve the models for everyone** switched on.",
    ],
    sourceUrl: "https://elevenlabs.io/docs/help-center/legal/is-my-data-used-to-improve-eleven-labs-ai-models",
  },

  whatItIs: [
    "ElevenLabs is an **AI voice platform**. Its core is text-to-speech that sounds convincingly human; it also does voice **cloning** (making a synthetic version of a specific voice from a sample), dubbing, and sound effects. It's used for audiobooks, video narration, podcasts, and voice agents. You mostly drive it by typing the text you want spoken and picking a voice.",
  ],

  beforeYouStart: [
    "The **free tier** gives a monthly credit allowance and lets you try text-to-speech — but its output is **non-commercial and must credit ElevenLabs**. Commercial use and instant voice cloning both start on the cheapest paid plan, **Starter** (official pricing page, 2026-12-09); Creator, Pro, Scale and Business add more credits and features.",
    "**If you're going to clone a voice, sort out consent first** — this is the single most important thing about the platform (below).",
    "Credits are metered by characters of text and reset each billing cycle. On paid plans unused credits roll over for up to two months; on Free they don't.",
  ],

  security: [
    {
      kind: "list",
      label: "Voice cloning: consent is the rule, not a formality",
      items: [
        "You may only clone a voice you **own** (your own) or one you have **explicit, documented permission** to use. Instant cloning asks you to confirm you have that right; professional cloning adds a **verification step** before it will train.",
        "Cloning a **public figure or any third party without consent** is both against ElevenLabs' terms (accounts get suspended) and, increasingly, **against the law**: a dozen-plus US states have voice-likeness laws (Tennessee's ELVIS Act among them), and the EU requires AI-generated media to be labeled.",
        "For anything client-facing, commercial, or persuasive, **keep written consent on file.** Treat a cloned voice like licensed talent, not a free asset.",
      ],
    },
    {
      kind: "text",
      text: "When you upload a voice sample or generate audio, ElevenLabs keeps a broad, long-running license to **use your voice data and content to improve its models.** It commits not to commercialize your voice on its own without permission, but the training use is the default — factor that in before uploading a sensitive or valuable voice. You can opt out for new data: click your profile icon, open **Terms and privacy**, then **Data use**, and switch off **Improve the models for everyone**. Enterprise data is not used for training by default.",
    },
    {
      kind: "text",
      text: "On the **free tier**, output is **non-commercial and must attribute ElevenLabs**; commercial rights begin on the paid plans (and persist for audio you already generated, even if you later cancel). Don't build a paid project on free-tier audio.",
    },
  ],

  // Read on the same help article and on elevenlabs.io/pricing on 2026-12-09.
  privacySummary:
    `ElevenLabs uses what you upload and generate to improve its models unless you opt out. Switch off "Improve the models for everyone" under your profile, Terms and privacy, Data use. That only covers new data. Only clone a voice that is yours, or one you have written permission to use.`,

  // Read on elevenlabs.io/pricing on 2026-12-09.
  planAdvice:
    `Start on Free to hear the voices. Move to Starter as soon as you want to clone your own voice or use the audio in anything commercial, because both start there. Creator adds professional voice cloning and more credits. The plans above that are for teams and heavy production.`,

  triad: {
    bestAt: [
      "Natural-sounding narration for videos, audiobooks, and e-learning",
      "Cloning your own voice to scale narration you'd otherwise record by hand",
      "Multilingual speech and dubbing across dozens of languages",
    ],
    okayAt: [
      "Highly emotional or performance-heavy delivery (very good, occasionally uncanny)",
      "Real-time/low-latency voice agents (a specific model/plan territory)",
      "Fine control over pacing and emphasis (improving)",
    ],
    avoid: [
      "Cloning anyone's voice without documented consent",
      "Impersonation, fraud, or anything deceptive (prohibited and often illegal)",
      "Commercial use of free-tier output, which requires attribution and isn't licensed for it",
    ],
  },

  starterActions: [
    {
      title: "Hear a stock voice read your words",
      prompt:
        "Welcome to the show. Today we are talking about something small that changed everything: the humble paperclip.",
      whyHere:
        "The fastest way to judge the quality — pick a built-in voice, paste text, generate, and listen. No cloning, no consent questions.",
      tweak: "Try the same line in two different voices to hear how much the voice choice matters.",
    },
    {
      title: "Clone your OWN voice (needs a paid plan)",
      prompt:
        "[Record or upload a clean sample of your own voice reading a paragraph, then generate this line in your cloned voice:] Thanks for listening - I recorded this without touching a microphone twice.",
      whyHere:
        "Cloning your own voice is the standout feature and the one clone you can make with zero consent worries.",
      tweak: "Use a quiet room and a minute or two of clear audio for a noticeably better clone.",
    },
    {
      title: "Try a short dub",
      prompt:
        "Translate and speak this in Spanish, keeping a warm, friendly tone: \"Hi everyone, thanks so much for being here today.\"",
      whyHere:
        "Shows the multilingual side that makes ElevenLabs useful beyond English narration.",
      tweak: "Swap in a language your audience actually uses.",
    },
  ],

  pitfalls: [
    "**Consent isn't a checkbox to click past.** Cloning someone else's voice without documented permission is a terms violation and, in many places, illegal.",
    "**Free output is watermarked-by-attribution and non-commercial.** You can't quietly ship it in a paid project.",
    "**Credits are character-metered.** Long scripts eat the monthly allowance faster than the \"minutes\" framing suggests.",
  ],

  whereToNext: [
    { label: "Voice & Speech", categorySlug: "voice-speech" },
    { label: "Video Creation & Editing", categorySlug: "video-creation-editing" },
  ],
};
