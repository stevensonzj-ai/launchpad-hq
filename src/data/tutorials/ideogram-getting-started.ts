import type { PlatformTutorialData } from "./types";

export const ideogramTutorial: PlatformTutorialData = {
  slug: "ideogram-getting-started",
  platformSlug: "ideogram",
  title: "Getting Started with Ideogram",
  tagline:
    "The AI image generator that can actually spell — built for posters, logos, and anything with words in it.",
  archetype: "prompts",
  lastReviewedAt: "2026-12-19",
  changelogUrl: "https://docs.ideogram.ai/about-ideogram/blog-posts",
  // Tutorials use FREE | PREMIUM (types.ts). PREMIUM is the paid-catalog equivalent of platforms.costTier PAID.
  accessTier: "PREMIUM",

  howItWorks:
    "You type a description of the picture you want — your **prompt**, the message you give the AI — into a box and press go; a few seconds later a set of images comes back. If one is close but not right, change the wording or edit the image directly and run it again.",

  // docs.ideogram.ai plans and FAQ pages (stored copies dated 2026-12-18) and ideogram.ai/pricing (read live in Chrome) read on 2026-12-19.
  firstSteps: {
    steps: [
      "Sign in at ideogram.ai with Google, Apple, Microsoft or email. Each method creates its own separate account, so pick one and keep to it.",
      "Get some credits. New accounts no longer start with free ones, so buy a small credit pack or choose a monthly plan.",
      "Type a description of the image, including any words you want written in it.",
      "Generate, then pick the best result. Ideogram says failed or timed-out generations are not charged.",
      "Check whether the image is public or private. Ideogram's pay-as-you-go docs and pricing page disagree, and any published image is public next to your username.",
    ],
    sourceUrl: "https://docs.ideogram.ai/plans-and-billing/available-plans",
  },

  whatItIs: [
    "A text-to-image generator: you describe a picture in plain words and it draws one, in your browser, with nothing to install. It's built for things that have words on them — posters, flyers, logo concepts, book covers, social posts, product mockups.",
    "The reason to pick this over Midjourney, ChatGPT Images or Firefly is **legible text**. Most image generators turn lettering into convincing-looking gibberish; Ideogram is built around spelling words correctly and setting them as real-looking type. If your image needs to **say** something, start here. OpenAI has retired the official DALL·E GPT in ChatGPT (its release notes dated that retirement 30 August 2026), so a guide that still names DALL·E as the alternative is out of date.",
  ],

  beforeYouStart: [
    "**New accounts no longer get free weekly credits.** Ideogram's plans page, read on 19 December 2026, says accounts created since 26 November 2026 start with none, whichever sign-in you use. Older accounts that already had the weekly credits keep them. Each sign-in method makes its own account, so choose one and stick with it. Your username cannot be changed later either.",
    "You pay with **credits** — the unit of spend, each image costing some. Without a subscription you buy a credit pack and use it as you go, and credits you buy carry over. Ideogram says failed or timed-out generations are not charged.",
    "There is no free way in for a new account. For the odd graphic, a credit pack is enough. A monthly plan suits regular use; current prices are on its Launchpad page.",
  ],

  security: [
    {
      kind: "text",
      text: "**Ideogram's own pages disagree on pay-as-you-go privacy.** Its pricing page, read on 19 December 2026, lists private generation on credit packs and on every paid plan, while its plans page, FAQ and publishing docs say pay-as-you-go generations are public — so check an image's privacy status before you rely on it. Older free accounts that still use weekly free credits generate publicly. Publishing puts the image on the site next to your handle, where others can find and remix it.",
    },
    {
      kind: "list",
      label: "If you upload a reference image",
      items: [
        "Ideogram's docs say uploaded images are private and live in your Library, not published.",
        "Anything you **generate** from that upload follows the publishing rule above.",
        "Its terms give Ideogram a broad licence to store and process your content to run and improve the service, and its privacy policy (last revised 15 January 2025) lists training the models behind its services among its uses of what you submit, with no opt-out — so don't upload other people's photos or copyrighted artwork.",
      ],
    },
    {
      kind: "text",
      text: "**Commercial use is allowed.** Ideogram says it doesn't claim ownership of your images and you may use them for any purpose, with no separate licence to buy. The risk stays yours: what you make must not infringe someone's trademark or copyright.",
    },
  ],

  // ideogram.ai/legal/privacy (last revised January 15, 2025; stored copy undated) and ideogram.ai/pricing (read live in Chrome) read on 2026-12-19.
  privacySummary:
    `Ideogram's privacy policy lists training the models behind its services among its uses of what you submit, and it describes no way to opt out. Published images appear publicly with your handle and profile picture. Ideogram's pricing page lists private generation on credit packs and paid plans, while its docs still say pay-as-you-go generations are public — check an image's privacy status before relying on it. The policy says the service is not intended for children.`,

  // docs.ideogram.ai/plans-and-billing/available-plans (stored copy dated 2026-12-18) and ideogram.ai/pricing (read live in Chrome) read on 2026-12-19.
  planAdvice:
    `There is no free plan for a new account. Ideogram's plans page says accounts created since 26 November 2026 start with no free credits. Begin with a credit pack: there is no subscription, and credits you buy carry over. Plus, Pro and Max are monthly plans whose credits do not carry over; when they run out, your jobs move to a slower queue. Choose a monthly plan only once you generate regularly.`,

  triad: {
    bestAt: [
      "Short text rendered legibly inside an image",
      "Posters, flyers and social graphics",
      "Logo and wordmark concepts",
      "Text on real objects — signage, packaging, book covers, apparel",
    ],
    okayAt: [
      "Photorealistic people and scenes",
      "General illustration and painting styles",
      "Matching the look of a reference image you supply",
      "Enlarging an image, or removing and replacing a background",
    ],
    avoid: [
      "Text-heavy layouts — its own docs say it isn't designed for complete documents",
      "Non-Latin alphabets and accented characters, which the docs flag as unreliable",
      "Exact brand fidelity — a real logo, a specific licensed font, an exact hex colour",
      "Anything confidential on an older free account, where images are public",
    ],
  },

  starterActions: [
    {
      title: "Turn a business name into a logo concept",
      prompt:
        "A simple flat logo for a coffee shop called \"Third Hour\", rounded sans-serif wordmark with a coffee bean above the text, black on white, generous empty space",
      whyHere:
        "A wordmark is pure spelling, exactly what Ideogram is built for. Its prompting guide says to put the words you want in quotation marks and place them early, and to describe a font's properties — soft and rounded here — rather than name a typeface. Two short words is the least you can ask it to spell, so a wrong letter there tells you something a paragraph of prompt never would.",
      tweak:
        "Ask instead for narrow, upright capitals with small strokes on the ends. Same name, different feel.",
    },
    {
      title: "Switch Magic Prompt off when the wording matters",
      prompt:
        "A hand-lettered chalkboard sign outside a bakery that reads \"OPEN EARLY, SOLD OUT BY NOON\", warm morning light, soft blurred background",
      whyHere:
        "Magic Prompt is a setting, on by default, that quietly rewrites and expands your description — often helpful, but it can wander from the words you asked for. Longer text is where Ideogram is most fragile, so run this once with it on and once off, and compare.",
    },
    {
      title: "Fix a misspelled word instead of starting over",
      whatItDoes:
        "Open a generated image in the Editor, paint over just the broken word, and regenerate that patch.",
      whyHere:
        "This is Ideogram's own recommended fix for text errors, and it matters here: when 90% of a poster is right and one letter is mangled, re-rolling wastes credits and changes the parts you liked.",
    },
  ],

  pitfalls: [
    "**Cramming a paragraph into the picture.** Spelling accuracy falls off as text gets longer. Keep it to a few words and add long copy afterwards in any editor.",
    "**Publishing by accident.** A published image is public next to your username, and older free accounts still generate publicly. Check before you publish anything you wouldn't post.",
    "**Naming a specific font or brand.** \"Make it in Helvetica\" or \"use the Nike logo\" won't work reliably and may not be legally yours. Describe the look instead — bold, narrow, curly handwriting.",
  ],

  whereToNext: [
    { label: "More image generation and editing tools", categorySlug: "image-generation-editing" },
    { label: "Turn your graphics into marketing", categorySlug: "sales-marketing-seo-ai" },
  ],
};
