import type { PlatformTutorialData } from "./types";

export const canvaAiTutorial: PlatformTutorialData = {
  slug: "canva-ai-getting-started",
  platformSlug: "canva-ai-magic-studio",
  title: "Getting Started with Canva AI",
  tagline:
    "Canva's built-in AI toolkit, Magic Studio — generate images, write copy, design layouts, and edit photos without leaving your design.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://www.canva.com/newsroom/",
  accessTier: "FREE",

  howItWorks:
    "You work in Canva as usual, and the AI tools sit inside the editor — type a description to get an image, describe a layout and get a template you can edit, or select part of a photo and describe the change. The result lands on your canvas, where you keep editing it by hand.",

  // canva.com/canva-ai and canva.com/help/ai-access (stored copies dated 2026-12-18 or undated) read on 2026-12-19.
  firstSteps: {
    steps: [
      "Sign in at canva.com. A free account is enough to start.",
      "Open the AI assistant from the Canva home page. Canva is renaming it Cora and rolling the change out gradually, so yours may still be called Canva AI. Inside the editor it is the button at the top left.",
      "Describe what you want to make in plain words.",
      "If you are offered a choice of mode, start with Standard. Canva's help page says it uses the least of your monthly allowance.",
      "Ask for changes in the chat, or edit the result by hand as you would any Canva design.",
      "Before you upload anything sensitive, open your privacy settings and check your AI training preference.",
    ],
    sourceUrl: "https://www.canva.com/help/ai-access/",
  },

  whatItIs: [
    "Canva AI is the AI layer inside **Canva**, the drag-and-drop design tool millions of non-designers already use. Branded **Magic Studio**, it's a bundle of tools woven into the editor: **Magic Design** (describe a design, get an editable layout), **Dream Lab / Magic Media** (text-to-image and video), **Magic Write** (copy), plus **Magic Eraser**, **Magic Expand**, background remover, and a newer conversational \"just tell it what you want\" mode. It's for anyone making social posts, presentations, or marketing graphics who wants AI help without learning a pro design tool.",
  ],

  beforeYouStart: [
    "The free plan is a real design tool (huge template library, collaboration) with a **small monthly AI allowance** — enough to try Magic Studio, not to lean on it. **Pro** is for one person and multiplies that allowance several times over; **Business** now covers both individuals and teams (Canva no longer sells a separate Teams plan) and doubles Pro's allowance again. Both can be paid monthly or yearly, and the prices on Canva's page exclude tax.",
    "Every AI tool draws on **one shared allowance**, with heavier tools using it up faster — so heavy image, video and copy use burns through it quickly. When it runs out, Pro and Business users can buy **AI Pass**, a pricey monthly add-on with Canva's largest allowance; Business can also buy smaller one-off top-ups. Free users wait for the monthly reset or upgrade.",
    "One setting to check on day one: your AI training preference (see security).",
  ],

  security: [
    {
      kind: "text",
      text: "Good news on rights: **you own both what you put in and what you create** — Canva makes no copyright claim over your inputs or outputs — and AI-generated designs can be used **commercially on every plan, including Free.**",
    },
    {
      kind: "list",
      label: "Two things to set and know",
      items: [
        "**Check your AI training setting.** Canva's privacy policy (last updated 11 December 2026) says it may use your content to train its AI, and that you control this on the privacy controls page in your settings. Canva's pages read on 19 December 2026 do not state the default for a personal account, so look at the setting yourself. Canva says content from Business, team, Enterprise and Education accounts is not used to improve AI. If your designs are sensitive, turn it off first.",
        "Canva's **IP indemnity (Canva Shield) is Enterprise-only** — so a Pro or Business user carries the residual legal risk themselves. Keep commercial prompts clean and generic.",
        "The usual generator caveats apply: AI images can occasionally resemble existing work, and a pure AI image may not be copyrightable — review outputs before high-stakes commercial use.",
      ],
    },
    {
      kind: "text",
      text: "There are no built-in approval controls on individual plans — anyone with access can generate and publish — so if you're producing for a brand or client, put your own review step in front of anything that goes public.",
    },
  ],

  // canva.com/policies/privacy-policy (last updated December 11, 2026; stored copy dated 2026-12-18) and canva.com/trust/privacy (stored copy dated 2026-12-19) read on 2026-12-19.
  privacySummary:
    `Canva's privacy policy says it may use your activity, content and uploads to train its AI, and that you manage this on the privacy controls page in your settings. Canva's trust page says content from Business, team, Enterprise and Education accounts is not used to improve AI. Neither page states the default for a personal account, so check the setting yourself. Canva stores data in the United States and is not directed at children under 13.`,

  // canva.com/help/ai-access (stored copy, build dated 20261218) read on 2026-12-19.
  planAdvice:
    `Start on Free. Canva's help page says every AI tool draws on one shared monthly allowance, and that Free and Pro Lite have a limited one. Pro has a high allowance and Business a much higher one for each member. When you run out you wait for the monthly reset, move up a plan or buy an add-on: AI Pass on Pro, and AI Pass or a smaller top-up on Business.`,

  triad: {
    bestAt: [
      "Turning a prompt into a finished, editable design fast",
      "One-place workflow: generate, write, edit, lay out, export",
      "Social posts, presentations, and marketing graphics for non-designers",
      "Quick photo edits — background removal, object erase, expand",
    ],
    okayAt: [
      "Best-in-class image quality (Midjourney/Firefly lead) or long-form copy (dedicated writers lead)",
      "High-resolution / print output (AI images default to lower res)",
      "Brand consistency without setting up a Brand Kit first",
    ],
    avoid: [
      "Assuming your designs aren't used for AI training (check the setting on Free/Pro)",
      "High-stakes commercial work without a review step (no indemnity below Enterprise)",
      "Prompts built on real brands, characters, or people",
    ],
  },

  starterActions: [
    {
      title: "Design from a description",
      prompt:
        "Make an Instagram post announcing a weekend coffee-shop sale: warm, cozy, hand-lettered feel, space for a short headline.",
      whyHere:
        "Magic Design turning a plain description into an editable layout is the fastest \"wow\" and the most useful everyday move.",
      tweak: "Add your brand colors in the prompt, or set up a Brand Kit first for on-brand results.",
    },
    {
      title: "Generate an image inside your design",
      prompt:
        "A friendly illustration of a steaming coffee cup with little hearts rising from it, flat modern style, warm colors.",
      whyHere:
        "Shows Dream Lab dropping a generated image straight into your canvas — no downloading and re-uploading.",
      tweak: "Regenerate a few times; each attempt uses credits, so refine the prompt before spamming generate.",
    },
    {
      title: "Fix a photo in seconds",
      whatItDoes:
        "Upload a photo, then use Magic Eraser to remove an unwanted object or Magic Expand to widen the frame.",
      whyHere:
        "These edits used to need Photoshop skills; doing them by describing the change is Canva AI's real time-saver.",
      tweak: "Works best on clean, well-lit photos with clear backgrounds.",
    },
  ],

  pitfalls: [
    "**The AI training setting is yours to check.** Canva may use a personal account's content to train its AI unless your privacy settings say otherwise, so look at the setting before you upload anything sensitive.",
    "**The AI allowance is shared and burns fast.** Images, copy, and edits all draw from one pool; only Business can buy small top-ups, and AI Pass is an expensive monthly add-on.",
    "**Indemnity is Enterprise-only.** A Pro user owns both the design and the residual legal risk — keep prompts clean.",
  ],

  whereToNext: [
    { label: "Image Generation & Editing", categorySlug: "image-generation-editing" },
    { label: "Video Creation & Editing", categorySlug: "video-creation-editing" },
  ],
};
