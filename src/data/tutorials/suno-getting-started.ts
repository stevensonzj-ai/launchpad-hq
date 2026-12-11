import type { PlatformTutorialData } from "./types";

export const sunoTutorial: PlatformTutorialData = {
  slug: "suno-getting-started",
  platformSlug: "suno",
  title: "Getting Started with Suno",
  tagline:
    "Describe a song in words and Suno generates a full track — vocals, lyrics, and instruments — in about a minute.",
  archetype: "prompts",
  lastReviewedAt: "2026-12-09",
  changelogUrl: "https://suno.com/blog",
  accessTier: "FREE",

  howItWorks:
    "You describe the song you want — a genre, a mood, a subject — the way you'd type a message to a chatbot, and what comes back is a complete track with vocals that you play in the browser. You listen, change the description, and generate again until one lands.",

  // Rights wording follows Suno's help centre (articles 2425729 and 2746945) and
  // terms of service, read on 2026-12-09.
  firstSteps: {
    steps: [
      "Go to suno.com and create a free account.",
      "Describe the song you want in a sentence: a genre, a mood and a subject.",
      "Generate it and listen to the versions that come back.",
      "Change the description, or add a few lines of your own lyrics, and generate again.",
      "Before you make anything you might sell or publish, switch to a paid plan. Songs made on the free plan stay non-commercial.",
    ],
    sourceUrl: "https://help.suno.com/en/articles/2425729",
  },

  whatItIs: [
    "Suno is an **AI music generator**. You type a description (a style, a mood, a topic — and optionally your own lyrics) and it produces a complete song with vocals and instrumentation. It's aimed at anyone who wants original music without playing an instrument: content creators needing a soundtrack, hobbyists, people making a birthday song. No musical training required.",
  ],

  beforeYouStart: [
    "The **free plan** gives you a bucket of credits that **refills daily** (enough for a handful of songs a day); credits don't roll over. Paid plans (**Pro**, then Premier and Platinum above it) add far more credits, stronger models, song downloads, and — crucially — commercial rights.",
    "**The rights situation is the thing to understand before you make anything you care about** (below). In short: free-tier songs are for personal use only, and that can't be undone later by upgrading.",
    "Expect to generate several versions before one lands — that's normal, and it's what the credits are for.",
  ],

  security: [
    {
      kind: "list",
      label: "Free vs paid changes what you can do with the song",
      items: [
        "Songs you make on the **free plan are for personal, non-commercial use only** — you can't sell them, put them on Spotify, or use them in monetized videos.",
        "**Upgrading later does not retroactively unlock** the songs you already made on the free plan. Suno's help centre says it may offer retroactive rights for specific songs, but that this is not guaranteed. If you might want to use a track commercially, make it on a paid plan from the start.",
        "Paid plans grant **commercial-use rights** for songs made while your subscription is active — and those rights persist for already-generated tracks even if you later cancel.",
      ],
    },
    {
      kind: "text",
      text: "Even on a paid plan, read the fine print on ownership. Suno's terms (effective 3 September 2026) assign paid subscribers whatever rights Suno holds in a song, and its help centre says paid users own their songs while Suno owns songs made on the free plan. But the same terms say Suno makes no promise that any copyright exists in the output, and the help centre says fully AI-made music may not qualify for copyright protection. For casual use this doesn't matter; for anything you're building a business on, it does — and this is a legal question, not one an AI tool can answer for you.",
    },
    {
      kind: "text",
      text: "Anything you submit — your prompts, and especially any **audio or lyrics you upload** — may be used to train and improve Suno's models under its terms, which describe no opt-out. Don't feed it confidential lyrics, an unreleased melody, or a client's material you don't have the rights to.",
    },
  ],

  // Read on suno.com/terms and help.suno.com articles 2425729 and 2746945 on 2026-12-09.
  privacySummary:
    `Suno's terms let it use what you submit, including lyrics and audio you upload, to train and improve its models, and they describe no opt-out. Songs made on the free plan are for personal, non-commercial use, and upgrading later does not change that by default. Do not upload material you do not have the rights to.`,

  // Read on suno.com/pricing on 2026-12-09.
  planAdvice:
    `Start on Free to learn how prompts shape a song. Move to Pro before you make anything you want to sell, publish or use in monetised videos, because commercial rights only cover songs made while you subscribe. Premier and Platinum add the studio editor and more credits for heavy use.`,

  triad: {
    bestAt: [
      "Generating a full, original song with vocals from a text description",
      "Background music and jingles for videos, podcasts, and social posts",
      "Fast iteration — trying ten directions in the time it'd take to write one",
    ],
    okayAt: [
      "Matching a very specific reference track (it gets the vibe, rarely the exact thing)",
      "Precise lyrical or structural control (better than it was, still imperfect)",
      "Long-form or multi-section compositions",
    ],
    avoid: [
      "Commercial releases made on the free tier (personal use only)",
      "Cloning a real artist's voice or copying a specific copyrighted song",
      "Uploading confidential or client-owned material as input",
    ],
  },

  starterActions: [
    {
      title: "A simple first song",
      prompt:
        "An upbeat acoustic folk song about a road trip with friends, warm male vocals, claps and a catchy chorus, feel-good and bright.",
      whyHere:
        "Genre + mood + instruments + vocal + energy is the recipe for a usable result on the first try.",
      tweak: "Swap the genre and vocal to hear how much they change the whole song.",
    },
    {
      title: "Bring your own lyrics",
      prompt:
        "Lo-fi chill beat, soft female vocals, mellow and late-night. Use these lyrics: [paste two or three lines of your own here]",
      whyHere:
        "Shows the biggest lever most people miss — you can write the words and let Suno handle the music.",
      tweak: "Keep the lyrics short at first; a couple of lines is enough to hear the treatment.",
    },
    {
      title: "Nail a specific use",
      prompt:
        "A 30-second cheerful ukulele instrumental for a cooking video intro, no vocals, light and bouncy, loops cleanly.",
      whyHere:
        "Most real uses are short and functional; specifying length, \"no vocals,\" and the purpose gets you something you can actually drop into a project.",
      tweak: "Change the instrument and tempo to match the mood of your content.",
    },
  ],

  pitfalls: [
    "**Free credits reset daily and don't stockpile.** You can't save up a week of credits for one big session.",
    "**The free/paid commercial line is permanent per song.** A track made free stays non-commercial forever, even after you upgrade.",
    "**\"Commercial rights\" is not the same as \"copyright ownership.\"** Fine for casual use; get real advice before building a business on AI-generated tracks.",
  ],

  whereToNext: [
    { label: "Music Generation", categorySlug: "music-generation" },
    { label: "Video Creation & Editing", categorySlug: "video-creation-editing" },
  ],
};
