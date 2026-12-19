import type { PlatformTutorialData } from "./types";

export const pikaTutorial: PlatformTutorialData = {
  slug: "pika-getting-started",
  platformSlug: "pika",
  title: "Getting Started with Pika",
  tagline:
    "Turn one photo into a five-second video that squishes, melts or explodes — usually in a couple of taps.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://pika.art/blog",
  accessTier: "FREE",

  howItWorks:
    "You upload a photo, type a description, or hand it a video you already have, and Pika gives back a clip a few seconds long. Adjust and run again if it isn't right — each run spends some of your **credits**, the platform's unit of spend.",

  // pika.art/faq (read live in Chrome) read on 2026-12-18.
  firstSteps: {
    steps: [
      "Sign in at pika.art. Pika's FAQ says Google and Apple sign-ins can lead to separate accounts even with the same email address, so use the same one every time.",
      "Get some credits. The Free plan includes no monthly credits, so you buy a credit pack or pick a paid plan before you can generate.",
      "Choose an app for what you want to make, such as a video from a photo.",
      "Add a prompt or your own picture and choose your settings.",
      "Read the estimated credit cost the app shows before you generate. Longer or sharper videos cost more.",
      "Generate, watch the result and download it. Downloads on current plans have no watermark.",
    ],
    sourceUrl: "https://pika.art/faq",
  },

  whatItIs: [
    "A short-form AI video generator from Mellis, Inc., on the web and in an iOS app. Pika calls what it makes \"social-first content\" and its homepage offers \"a reality-bending video with just one tap\": the tap is real, the reality-bending is five seconds long and often takes three goes.",
    "It is built around **Pikaffects**, a menu of pre-made effects: instead of describing what should happen you upload a picture and pick \"melt\", \"squish\" or \"cake-ify\". Runway is the stronger craft tool for building shots; Pika is the faster toy, with a free plan where you buy credit packs rather than getting monthly credits. Veo leads on realism and sound but needs a Google subscription; Pika is cheaper and more fun, not more realistic.",
    "Its video model is currently at version 2.5; 2026's releases have been audio tools, agents and a storefront reselling other labs' models rather than a new flagship. Alive and shipping, just not racing on raw quality.",
  ],

  beforeYouStart: [
    "Pika's pricing compare table (pika.art/pricing, as of 2026-10-14) lists the Free plan with **no monthly credits** included (you buy credit packs instead) and no watermark on downloads.",
    "Paid monthly credits reset; unused ones vanish and only purchased top-ups carry over. Starter, Creator and Fancy are monthly plans with growing credit allowances, cheaper billed annually; current prices are on its Launchpad page.",
    "Free is a look, not a workflow — you buy a pack or subscribe before you make anything regularly. Bring a Google or Apple sign-in, the two Pika's FAQ names, and a photo; image-to-video is where Pika is strongest. Start with a clear photo of one object on a plain background.",
  ],

  security: [
    {
      kind: "text",
      text: "Your generations are not fully private, and Pika says so. Asked \"Are my creations private?\", its FAQ (read on 18 December 2026) answers that Pika may use your uploads and creations to operate and improve its services, including its models, and that a third-party model's own data practices may also apply.",
    },
    {
      kind: "list",
      label: "Faces, likenesses and licensing",
      items: [
        "Pika's privacy policy says it collects \"Biometric information, such as scans of facial features or voice data\" for features driven by a face or voice. A selfie is not a picture of a teacup.",
        "AI Trendmaker and its like are built around your likeness — a selfie plus a sound becomes a video of you. Uploading images or likenesses of other people without consent is explicitly prohibited by Pika's terms: friends, colleagues, celebrities, strangers.",
        "Where law permits or you consent, Pika may use your inputs and outputs to improve its models. It does not claim ownership — you keep them — but you grant a broad licence to use, reproduce and display what you upload while stored.",
      ],
    },
    {
      kind: "list",
      label: "Commercial use — check before you rely on it",
      items: [
        "The pricing page currently lists a commercial license on the paid plans (Starter, Creator and Fancy) but not on Free. Pika's terms defer to that page, so check it again before you rely on it.",
        "If money depends on the answer, email support@pika.art and get it in writing first.",
      ],
    },
  ],

  // pika.art/faq (read live in Chrome) and pika.art privacy policy (last updated 11/25/2026, stored copy dated 2026-12-17) read on 2026-12-18.
  privacySummary:
    `Pika's FAQ says it may use your uploads and creations to operate and improve its services, including its models, and that when you use another company's model that company's data practices may also apply. Its privacy policy describes no way to opt out of this. The policy says Pika may collect face or voice scans for features built on your likeness and keep them for at most three years after you delete your account. Pika is not for anyone under 18.`,

  // pika.art/pricing (stored copy dated 2026-12-17) and pika.art/faq (read live in Chrome) read on 2026-12-18.
  planAdvice:
    `Free is for looking around: it has no monthly credits and no commercial use, even when you buy credit packs. Buy one small pack to test before you subscribe. Starter, Creator and Fancy each include monthly credits and commercial use. Monthly credits do not carry over, pack credits last 365 days, and Pika says payments are not refundable.`,

  triad: {
    bestAt: [
      "One-photo party tricks: Pikaffects on a single clear subject — melting, squishing, cake-ifying",
      "Short social clips where the effect is the idea",
      "Swapping one object inside footage you already have, via Pikadditions and Pikaswaps — free at 480p, for a modest credit cost",
    ],
    okayAt: [
      "Stitching a first frame to a last frame with Pikaframes, currently around 20–25 seconds",
    ],
    avoid: [
      "Anything needing a long, continuous shot — the default generation is five seconds",
      "Faces, hands and readable text held steady across a clip — these still drift",
      "Real people who have not agreed to it — prohibited by Pika's terms",
    ],
  },

  starterActions: [
    {
      title: "Melt one object with Pikaffects",
      whatItDoes:
        "Uploads a photo of one object on a plain background, opens Pikaffects, picks Melt, and generates.",
      whyHere:
        "Pikaffects is on the free plan for image-to-video at a low credit cost, your cheapest finished result and no writing at all. Use one clear subject on a plain background — clutter confuses the effect.",
    },
    {
      title: "Add a camera move to a still photo",
      prompt:
        "Slow dolly push in toward the mug on the table, steam rising, warm morning light, everything else still",
      whyHere:
        "Pika's own FAQ names the camera words it responds to — bullet time, vertigo, timelapse, dolly down. Unusually direct guidance from a vendor, and a move named on that list is a safer bet than a cinematic adjective the FAQ never mentions.",
      tweak: "Swap `dolly push in` for `vertigo` and run it again. Same photo, completely different feeling.",
    },
    {
      title: "Swap one thing inside real footage",
      prompt:
        "Replace the coffee cup on the desk with a small potted cactus, keep everything else exactly the same",
      whyHere:
        "Pikaswaps modifies one region while preserving the original footage and its sound — a genuinely different skill from generating from scratch.",
    },
  ],

  pitfalls: [
    "**Burning your month on re-rolls.** AI video is a slot machine. Running the same idea five times because the third nearly worked is how people hit zero by Tuesday.",
    "**Writing like a novelist.** Paragraphs of mood and adjectives produce mush. One subject, one action, one camera instruction.",
  ],

  whereToNext: [
    { label: "More AI video tools", categorySlug: "video-creation-editing" },
    { label: "Make the images you feed it", categorySlug: "image-generation-editing" },
  ],
};
