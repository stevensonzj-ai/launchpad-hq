import type { PlatformTutorialData } from "./types";

export const gptImage15DallESuccessorTutorial: PlatformTutorialData = {
  slug: "gpt-image-1-5-dall-e-successor-getting-started",
  platformSlug: "gpt-image-1-5-dall-e-successor",
  title: "Getting Started with Image Generation in ChatGPT",
  tagline:
    "Describe a picture in the same box you'd ask a question, and keep talking until it's right.",
  archetype: "prompts",
  lastReviewedAt: "2026-11-26",
  accessTier: "FREE",

  howItWorks:
    "You type a description of a picture into the same message box you'd use for a question, and a few moments later the image appears in the conversation. If something's off, you say so in plain words — smaller, warmer, move the sign left — and a new version appears underneath. You keep going until it's right.",

  // help.openai.com article 11084440, Images in ChatGPT (read live in Chrome) read on 2026-12-19.
  firstSteps: {
    steps: [
      "Go to chatgpt.com and sign in, or create a free account.",
      "Describe the picture you want in a chat. You can also open Images in the sidebar and type there. If you do not see Images, look under Explore.",
      "Choose an aspect ratio from the menu, or describe the shape you want in your message.",
      "Wait. OpenAI says an image may take a few minutes, and you can keep using ChatGPT while it is made.",
      "To change one detail on the web, open the image, select Comment, click the spot you mean, describe the change and select Send.",
      "To keep the picture, open it and select Download.",
    ],
    sourceUrl: "https://help.openai.com/en/articles/11084440-images-in-chatgpt",
  },

  whatItIs: [
    "This is OpenAI's image generator, the one that replaced DALL·E. It doesn't have a separate app or website: it lives inside ChatGPT.",
    "The **model** (the AI \"brain\" that does the actual thinking) behind the pictures in ChatGPT is Images 2.6. OpenAI's post dated 4 November 2026 says Images 2.6 is in ChatGPT, Codex, and the API, on every subscription tier. In ChatGPT you do not pick a model name. On the API, the same post says developers choose GPT Image 2.6 Flare or GPT Image 2.6 Sunburst.",
    "It's a good first image generator because there is nothing to learn before you start — no settings, no codes appended to your request, no separate account. The trade is that you get less precise control than tools built only for image work.",
  ],

  beforeYouStart: [
    "Ignore older model names in ChatGPT. You can't pick \"GPT Image 1.5\" or ask for \"DALL·E\". OpenAI's release notes, dated 31 July 2026, say the official DALL·E GPT was retired on 30 August 2026. OpenAI's API deprecations page, as of 26 November 2026, lists 1 December 2026 as the shutdown date for the API model gpt-image-1.5. That date is about the developer API, not a switch you will see inside ChatGPT. Any guide telling you to select DALL·E or GPT Image 1.5 in the app is out of date.",
    "Go to chatgpt.com and sign up free with an email, Google or Apple account. Image generation is included on the free plan, so you can make pictures on day one without a card. ChatGPT isn't offered in every country, and OpenAI warns that getting around that can cost you the account.",
    "You probably won't need to pay to try this, but you'll notice the ceiling quickly: OpenAI describes free image generation as limited and slower, and the cap on images is counted separately from the cap on chat messages — you can run out of pictures while text still works. The paid options are Plus and a cheaper Go plan beneath it, with prices varying by country.",
    "One capability is genuinely behind the paywall rather than just rationed: OpenAI's help pages state that \"Images with thinking\" — where the model works through a complicated instruction before drawing — is available on Plus, Pro and Business. On the free plan, a request with several fussy requirements in it will come back partly wrong, and rephrasing won't fix it.",
  ],

  security: [
    {
      kind: "text",
      text: "This generator's distinguishing privacy fact is not how OpenAI handles your data but what it stamps into the pictures themselves. OpenAI puts two provenance marks on images made in ChatGPT: an invisible **watermark** (a mark on generated output identifying it as AI-made) and a data label the industry calls Content Credentials. OpenAI's own guidance is honest about the limits of both: the data label \"can sometimes be removed by platforms, editing tools, or file conversions,\" and the invisible watermark degrades under compression, cropping and format changes. So it is evidence, not proof, in either direction.",
    },
    {
      kind: "text",
      text: "On the ownership question OpenAI is unusually generous, and the generosity has one string attached. Its Terms of Use, in force since 1 January 2026, say you \"own the Output\" and assign OpenAI's rights in it to you — but the same terms forbid you to \"represent that Output was human-generated when it was not.\" You can sell the picture; you can't pass it off as hand-made.",
    },
    {
      kind: "list",
      label: "Worth knowing before you upload a reference photo",
      items: [
        "Photos you upload go to OpenAI's servers, and on the personal plans content is used to train its models by default until you turn that off under Settings → Data Controls → \"Improve the model for everyone\"",
        "OpenAI's page on training doesn't state plainly whether uploaded and generated images are covered by that setting the same way conversations are — assume they are and opt out if it matters",
        "OpenAI's usage policies, effective 29 October 2025, bar using someone's likeness without their consent in ways that could confuse authenticity — which covers most of what people want to do with a friend's photo as a joke",
      ],
    },
  ],

  // help.openai.com article 5722486, How your data is used to improve model performance (stored copy, undated) and article 11084440 (read live in Chrome) read on 2026-12-19.
  privacySummary:
    `OpenAI's help centre says that on its services for individuals it may use your content to train its models unless you opt out, which you can do in Data Controls or through its privacy portal. Content from its business plans is not used for training. The page does not say whether pictures you upload are treated differently, so assume they are covered. Deleting a chat also removes the images made in it from your Images page.`,

  // help.openai.com article 11084440 (read live in Chrome) and article 9275245, ChatGPT Free Tier FAQ (stored copy, undated) read on 2026-12-19.
  planAdvice:
    `Start on the free plan. OpenAI's help centre says every ChatGPT plan includes image creation and that how many images you can make depends on your plan. When you reach the limit, ChatGPT shows when you can try again. Images with thinking, which handles complicated instructions better, is on Plus, Pro and Business. Pay if you keep hitting the limit or need that feature.`,

  triad: {
    bestAt: [
      "Getting a usable picture out of a plain-English description",
      "Fixing what's wrong by replying in the same conversation instead of rewriting the request",
      "Signs, posters, packaging and mock-ups where the words have to come out legible",
      "Cut-out assets like logos and stickers, because it can return a genuinely transparent background rather than a white square",
      "Keeping one invented character recognisable across several pictures in the same thread",
    ],
    okayAt: [
      "Real typography and page layout — the letters are legible now, but you can't specify a typeface or hold a grid",
      "Exact brand colours and repeatable spec work; ask twice and you'll get two near-misses",
      "Retouching your own photograph — it re-draws the picture rather than editing the pixels you gave it, so faces and hands drift",
    ],
    avoid: [
      "Anything that must not be traceable to AI. Every image carries the two marks described above.",
      "Recognisable living people, especially photorealistically. The refusals you'll hit are not negotiable — you cannot argue the model into it, and repeated attempts are an account-safety question, not a prompting one.",
    ],
  },

  starterActions: [
    {
      title: "Put the words on the poster",
      prompt:
        "Make a poster for a neighbourhood plant swap. The poster must read exactly: \"PLANT SWAP — Saturday 10am — Corner of 4th and Pine — bring a cutting, take a cutting\". Warm hand-drawn style, portrait orientation, plenty of empty space at the bottom.",
      whyHere:
        "Legible text inside the picture is a reason to quote the exact wording in your request, rather than adding the words afterwards in another program. OpenAI's 4 November 2026 post says Images 2.6 is the model ChatGPT uses for this.",
    },
    {
      title: "Ask for a cut-out, not a picture of one",
      prompt:
        "A single ripe fig with one leaf, flat illustration style, thick clean outlines, on a fully transparent background. No shadow, no ground, no frame.",
      whyHere:
        "ChatGPT can return an actually transparent background — OpenAI documents making backgrounds transparent in the image editor and shipped transparent PNG and WebP output to its developer service on 20 August 2026 — so the fig drops onto any colour.",
    },
    {
      title: "Keep the same character in shot two",
      prompt:
        "Same character, exactly as-is — same face, same hair, same jacket, same art style. Now show them sitting on a bus at night, looking out of the window. Wide shot.",
      whyHere:
        "OpenAI's 4 November 2026 post says Images 2.6 is built to keep a character, product or brand consistent across edits, so the instruction that works here is a plain follow-up in the running thread rather than anything appended to a fresh request.",
      tweak:
        "Send this as a reply inside the same conversation, after you've already made a character you like.",
    },
    {
      title: "Start from a template instead of a blank box",
      whatItDoes:
        "Open the sidebar, choose Images, then click Templates. Pick a category, pick a template, fill in the details it asks for and send. ChatGPT may come back with a couple of follow-up questions before it draws anything.",
      whyHere:
        "OpenAI's help pages describe a browsable Templates library inside the Images sidebar, with formats like posters and merchandise already set up — which means the hardest part for a first-timer, writing the request, is handed to you filled in and you edit it rather than invent it. That is the documentation's description rather than a screen we watched, so expect the labels to have moved.",
    },
    {
      title: "Look at what the file is carrying before you post it",
      whatItDoes:
        "Download an image you've made, then run it through OpenAI's public verification page before you put it anywhere that matters. It will tell you whether the two marks OpenAI applies are still intact in that particular file.",
      whyHere:
        "OpenAI publishes a tool to read those marks back, so this is the one image generator where you can check for yourself what a file discloses about its origin before you hand it to a client.",
    },
  ],

  pitfalls: [
    "Following any guide that tells you to choose DALL·E or GPT Image 1.5 inside ChatGPT. OpenAI's current name for the pictures in the app is Images 2.6.",
    "Re-describing an edit instead of pointing at it. OpenAI's help page describes an editor you open by clicking the image. On the web you select Comment, click the spot you mean and describe the change; in the mobile app you select Edit. It warns that edits may extend beyond the area you select, so check the rest of the picture afterwards.",
    "Resending because nothing's happening. OpenAI says a picture can take a few minutes. A second attempt doesn't speed anything up; it spends another image from your cap.",
    "Hunting for the sketch tool on a laptop. Drawing a rough layout and having ChatGPT render it is a mobile-app feature — you type \"@\" in the message box, choose Sketch, draw, then tap the checkmark and describe what it should become. It isn't in the desktop browser, and people conclude it doesn't exist.",
  ],

  whereToNext: [
    { label: "Other image generators", categorySlug: "image-generation-editing" },
    { label: "Text & Conversational AI", categorySlug: "text-conversational-ai" },
  ],
};
