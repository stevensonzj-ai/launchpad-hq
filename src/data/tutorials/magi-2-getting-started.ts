import type { PlatformTutorialData } from "./types";

export const magi2Tutorial: PlatformTutorialData = {
  slug: "magi-2-getting-started",
  platformSlug: "magi-2",
  title: "Getting Started with MAGI-2",
  tagline:
    "Sand AI's video model for a short clip with the sound included, up to 30 seconds at 1080p.",
  archetype: "prompts",
  lastReviewedAt: "2026-11-26",
  changelogUrl: "https://sand.ai/blog/magi-2/",
  accessTier: "FREE",

  howItWorks:
    "You describe a scene, and you can attach pictures, video or audio as references. MAGI-2 returns a short clip with the sound made in the same pass. The research post caps that clip at 30 seconds, 1080p, and 25 frames a second.",

  // platform.sand.ai/docs/get-started (stored copy dated 2026-12-18) read on 2026-12-18.
  firstSteps: {
    steps: [
      "This route is for developers. Sign in to Sand AI's Open Platform Console and create an API key on the keys page.",
      "Store the key as SAND_API_KEY on your own computer. Keep it secret.",
      "Add funds on the Top up page, because generations are paid from your balance.",
      "Send one short request to the generations address shown in the quickstart, with a plain one-subject description.",
      "Check the job every 10 seconds, as the quickstart does, until it finishes.",
      "Download the finished clip from the video link in the reply.",
    ],
    sourceUrl: "https://platform.sand.ai/docs/get-started",
  },

  whatItIs: [
    "MAGI-2 is a video model from Sand AI. The homepage and the research post dated 24 November 2026 both say it can make up to 30 seconds of 1080p video with native audio in one pass. The post also says 25 frames a second, about 480 billion parameters in total and about 28 billion active, and references across images, video and audio (up to 20 items).",
    "A playground is linked at platform.sand.ai/app/playground/. On 26 November 2026 that page returned only a loading shell, so this guide does not describe the buttons inside it. What the model can make is taken from the homepage and the research post, not from a screen we clicked through.",
    "The research post says open-source releases will follow. That is a promise. The pages read today did not publish the weights.",
  ],

  beforeYouStart: [
    "The model pricing page lists magi-2 at 1080p, billed per second, with one rate for real-time requests and a lower one for batch requests. It does not state a free tier or an end date for those rates. The figure is on this tool's Launchpad page. This guide does not type it.",
    "**You pay from a balance you top up.** The balance and billing page describes opening Top up, choosing a preset or custom amount and paying online, with Stripe on the global site and Alipay or bank transfer on the China site. An earlier version of the pricing page said \"Top-up is not supported for the time being.\" That line was gone when the page was read on 18 December 2026.",
    "There is no consumer plan price on those pages. If a salesperson quotes one, it was not on the pages this guide used.",
  ],

  security: [
    {
      kind: "text",
      text: "Sand AI's privacy policy is at sand.ai/privacy-policy/. Read on 18 December 2026, it says Sand AI uses the information it collects to improve its services, including training its artificial intelligence models, and names no opt-out. Read it before you upload a face, a client's footage, or anything you would not post. A reference image is still your file, sent to their service.",
    },
    {
      kind: "list",
      label: "Two billing facts to read before you pay",
      items: [
        "The pricing page lists two per-second rates for the same model: one for real-time requests and a lower one for batch requests.",
        "The billing page walks through Top up, a preset or custom amount, and an online payment. Neither page mentions free credits.",
      ],
    },
  ],

  // sand.ai/privacy-policy (marked "Last updated [April 21st]" with no year) read on 2026-12-18.
  privacySummary:
    `Sand AI's privacy policy names SandAI Pte. Limited in Singapore as the company. It says Sand AI uses the information it collects to improve its services, including training its artificial intelligence models, and it describes no way to opt out. Biometric data can be kept for up to three years after you delete your account. The service is not for anyone under 16. Do not upload a face or a client's footage you would not want used that way.`,

  // platform.sand.ai/docs/model-pricing (read live in Chrome) and platform.sand.ai/docs/credits (stored copy dated 2026-12-18) read on 2026-12-18.
  planAdvice:
    `There is no monthly plan on the developer platform. You top up a balance and pay per second of video, with a lower rate for batch requests than for real-time ones. The pricing and billing pages mention no free credits. Add a small amount first and test with short clips. Sand AI also runs a separate consumer site whose FAQ describes free credits and subscriptions; this guide has not checked which model that site uses.`,

  triad: {
    bestAt: [
      "A short clip with picture and sound generated together, up to the 30-second 1080p limit the research post states.",
      "Keeping a character or a place steady by attaching references. The post says up to 20 media items on a native request.",
    ],
    okayAt: [
      "Directing every cut yourself. The post describes timeline and shot-cut control. This guide did not open the playground, so the control names on screen are not listed here.",
    ],
    avoid: [
      "A film longer than 30 seconds, or a master above 1080p. That is the ceiling the homepage and the research post describe.",
      "Counting on free credits on the developer platform. The pricing and billing pages read on 18 December 2026 mention none.",
      "Waiting on a download. Open-sourcing is described as something that will follow, not as a file you can get today.",
    ],
  },

  starterActions: [
    {
      title: "One subject, one camera move",
      prompt:
        "A ceramic coffee mug on a wooden table beside a rainy window, steam rising, soft morning light, one slow push-in, no cuts, quiet room tone.",
      whyHere:
        "The homepage says one pass can be up to 30 seconds of 1080p with native audio. A single subject and a single camera move is the smallest test of that claim. The playground's own buttons were not visible when this page was written, so if a control is named differently, follow the label on screen.",
      tweak: "Change only the camera move — a static wide shot, then a slow orbit — and compare.",
    },
    {
      title: "Read both billing pages before you pay",
      whatItDoes:
        "Open the model pricing page and the balance and billing page and read them before your first top-up.",
      whyHere:
        "You pay from a balance, per second of 1080p video, and batch requests cost less per second than real-time ones. The Launchpad page shows the current figures.",
    },
    {
      title: "Check the promise about the weights",
      whatItDoes:
        "On the research post, find the sentence that says open-source releases will follow.",
      whyHere:
        "That sentence is a plan. It is not a download link. If a file appears later, its licence will be on that release, not in this sentence.",
    },
  ],

  pitfalls: [
    "**Check which rate you are paying before a long clip.** Real-time and batch requests are billed at different per-second rates, so the same clip costs more when you want it straight away.",
    "**30 seconds is the long end, not a default you should start with.** A short clip tells you whether the description worked before you spend several seconds of the per-second rate.",
    "**The playground page did not show its controls on 26 November 2026.** If a button you expected is missing, that is a gap in this guide, not a sign you did the prompt wrong.",
  ],

  whereToNext: [
    { label: "Video Creation & Editing", categorySlug: "video-creation-editing" },
    { label: "AI APIs and developer services", categorySlug: "ai-apis-developer-services" },
  ],
};
