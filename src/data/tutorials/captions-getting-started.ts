import type { PlatformTutorialData } from "./types";

export const captionsTutorial: PlatformTutorialData = {
  slug: "captions-getting-started",
  platformSlug: "captions",
  title: "Getting Started with Captions",
  tagline: "Turn a phone video of yourself talking into a captioned, edited clip ready to post.",
  archetype: "prompts",
  lastReviewedAt: "2026-11-26",
  changelogUrl: "https://captions.ai/help/whats-new",
  accessTier: "FREE",

  howItWorks:
    "You open the app on an iPhone or in a web browser, start a chat, attach a clip of yourself talking and say what you want to end up with. Captions shows a plan and a credit cost, you approve it, and it edits the video for you. You then ask for changes or fix things by hand, and export.",

  // captions.ai/help/docs/intro and captions.ai/help/docs/signup-signin, live in Chrome, read on 2026-12-20.
  firstSteps: {
    steps: [
      "Create an account on iPhone or at captions.ai with Google, Apple, email or phone. Remember which one you used: a different sign-in method creates a separate, empty account.",
      "Start a chat and say what you want to end up with, not the steps to get there. Attach your footage as it is.",
      "Read the plan Captions shows you, with its credit range, and approve it or ask for a change. Nothing is made until you say yes.",
      "Let it work. Captions keeps going with the app closed and tells you when the project is ready.",
      "Ask for changes in the same chat, or open the project and edit it by hand, then export. The pricing page says exporting needs a subscription.",
    ],
    sourceUrl: "https://captions.ai/help/docs/intro",
  },

  whatItIs: [
    "Captions is a video tool built around one kind of footage: a person talking to the camera. Its help centre now describes it as a personal agent for creative work: you hand over footage and say what you want, and it does the cuts, captions, music and format. Every project still opens in an editor, where you can add captions and trim by hand. The help centre says new accounts get the agent today and that it is still rolling out to existing accounts, so an older account may look different.",
    "The agent runs on iPhone and on the web. On Android there is a lighter app, Captions Lite, for manual editing, captions and dubbing.",
    "Its other half is AI-generated people. You can pick a ready-made avatar (a computer-generated presenter who speaks a script you type), describe one in words, or build an \"AI twin\" of yourself from a short recording, then have it deliver lines you never filmed.",
    "The company behind the app is NOCAP, Inc. d/b/a Captions.",
  ],

  beforeYouStart: [
    "You need to be 18 or over: Captions' terms bar anyone younger from using it beyond viewing the website. Sign up at captions.ai or in the iPhone app with Google, Apple, an email address or a phone number, and always sign back in the same way — the help centre warns that using a different sign-in method creates a separate, empty account.",
    "You can start without paying, and Captions' own pages describe that start two ways. The pricing page, read on 20 December 2026, says you sign up without a card, get a one-time batch of credits (the platform's unit of spend — each thing you make costs some) that does not renew, and need a subscription to export. The help centre on the same day says a free account can export projects that use only basic tools such as captions, trim and zoom, with a single caption template, and asks you to upgrade once a project uses anything else. Plan on paying before you can post what the AI makes. The pricing page lists Max at {{price:captions:Max}} and Frontier at {{price:captions:Frontier}} and says those are its monthly iPhone prices; the help centre also describes a smaller Basic plan.",
    "Captions shows a credit range before each job and waits for you to approve it; its help centre says the second number in the range is the most the job can cost. Credits are spent when the AI does the work, not when you export, so a draft you throw away still costs what it cost. You can check what you have left under Account Settings, and on iPhone a credits history shows where each one went.",
    "Some features are documented for iPhone only, the built-in camera with a scrolling script to read from among them, so check that what you need is on the web before you subscribe for desktop work.",
  ],

  security: [
    { kind: 'text', text: "Captions' privacy section is mostly about your face and voice, because that is what you feed it. Its privacy policy (effective 10 November 2025, now published on the site of its parent company, Mirage) says it uses what it collects to \"train our artificial intelligence/machine learning models\", that it may generate information from your face or voice for some features, and that it may disclose information to third parties \"for their own business and commercial purposes, including … training their algorithms.\" The policy we read does not describe a way for an ordinary account to switch training off." },
    { kind: 'list', label: 'What the terms say about your face and voice (Captions Terms, effective 4 September 2025)', items: [
      "You own what you upload and what you make, but you give Captions a licence to store, change and use both \"to improve the Services, and to develop new services and products\". That licence continues after you leave.",
      "The one specific promise is about your voice: Captions \"will not commercialize your voice on a standalone basis without your written permission.\" The terms make no matching promise about your face.",
      "You must have the written consent of every identifiable person in what you upload to use their name, likeness or voice. An AI twin of a friend or partner needs their written OK, not just a nod.",
      "The usage policy (effective 4 September 2025) forbids presenting AI-made content as made \"solely by a human\", impersonating anyone, and making anything that relates to or appears to represent people under 18.",
    ] },
    { kind: 'text', text: "Captions' privacy policy says it deletes face and voice measurements once their purpose is served, or three years after your last interaction with it, whichever comes first, and that your information may be transferred to and stored in the United States." },
    { kind: 'text', text: "One contradiction to know about if you'll use it for business: the help centre says you \"retain full rights\" to generated videos, but the terms (section 3.1) bar \"making any commercial use of the Services including the Mirage Content\" without written consent \"except as authorized hereunder\". The terms are the binding document. If you plan to run paid ads with it, read that section yourself first." },
  ],

  // mirage.app/legal/privacy-policy (Effective November 10, 2025; linked from the captions.ai footer), live in Chrome, read on 2026-12-20.
  privacySummary:
    `Captions' privacy policy, effective 10 November 2025 and published on the site of its parent company, Mirage, says it uses what it collects to train its AI models, and that it may disclose information to third parties for their own purposes, including training their algorithms. It says it may generate biometric information from your face or voice for some features. The policy does not describe a switch for an ordinary account to turn training off. Treat anything you upload, your face and voice included, as material Captions may learn from.`,

  // captions.ai/pricing (plan cards and FAQ), captions.ai/help/docs/subscriptions, ai-usage and how-to-cancel, live in Chrome, read on 2026-12-20.
  planAdvice:
    `Try it without paying first: the pricing page says no card is needed and that the starting credits do not renew. Expect to need a subscription to export what the agent makes. The pricing page aims Max at someone editing a video every week and Frontier at daily work or a small team, with more credits and seats. Unused subscription credits roll over up to a cap, but the help centre says any credits left are lost when a subscription ends. Monthly plans are not refundable, and if you subscribe inside the iPhone app you cancel through Apple, not Captions.`,

  triad: {
    bestAt: [
      "Captioning a talking-to-camera clip from your phone, with styling, and translating those captions into other languages.",
      "Cleaning up a casual recording: cutting pauses and filler words, removing background noise, and making your eyes look at the lens.",
      "Short vertical videos for TikTok, Reels and Shorts, where one person talks and the edit does the rest.",
    ],
    okayAt: [
      "Longer videos. The help centre says longer footage and higher effort levels use more credits, so a full episode costs far more than a short clip.",
      "Hands-on timeline editing. Every project opens in an editor, but the product is now built around asking for what you want, not dragging clips.",
      "Working on a computer. Captions' own feature table lists many tools as iPhone-only, so check that what you need is in the browser version before you subscribe for desktop work.",
    ],
    avoid: [
      "Anything featuring your children, or anyone who looks under 18 — the usage-policy ban in Security, which the app's marketing doesn't mention.",
      "Promoting a bar, a vape shop, a gun range, a dating service or anything involving gambling. The usage policy bars output containing alcohol, tobacco, nicotine, firearms, gambling, dating services and similar goods, so a local business in those trades can't use it for ads.",
    ],
  },

  starterActions: [
    {
      title: "Caption a clip you already have",
      whatItDoes:
        "Import a 30-to-60-second phone video of you talking, choose the language being spoken, and let Captions put the words on screen. Then tap any word it misheard and correct it.",
      whyHere:
        "The help centre lists captions among the basic tools a free account can use and export, so captioning and correcting a clip you already shot is the cheapest test before you spend anything. If the transcription is good on your voice and accent, the rest of the app is worth trying.",
      tweak: "Record in a quiet room and compare how much less you need to correct.",
    },
    {
      title: "Ask the chat editor for several changes at once",
      prompt:
        "Cut out the long pauses and the ums, add calm background music quietly under my voice, and make the captions bigger and yellow.",
      whyHere:
        "Captions' help centre says you can chain several requests in one message, or keep refining with follow-ups like \"make it softer\". Asking for everything at once gives you one job to approve, not three.",
      tweak: "Once it's done, reply with one follow-up, such as \"music a bit louder\", and look at your credit balance before and after.",
    },
    {
      title: "Let AI Edit cut a raw clip for you",
      whatItDoes:
        "Upload an untouched clip of one person talking, pick an editing style, and Captions cuts it, adds captions, music and extra footage, and hands it back for you to adjust.",
      whyHere:
        "Captions' help centre says AI Edit works best with raw footage, and that you pick an effort level, from Quick up to Ultra, which sets how many credits the edit uses. Start on Quick: it costs the least.",
      tweak: "Run it twice on the same clip with two different styles and keep the one that fits how you talk.",
    },
    {
      title: "Describe an avatar before you make one of yourself",
      prompt:
        "A woman in her forties with short grey hair and a navy blazer, facing the camera and smiling slightly, standing in a bright kitchen with soft morning light, medium close-up.",
      whyHere:
        "Captions' help centre says to tap New avatar, choose Describe a new avatar, type a description and regenerate until you like the result, then save it to your library. Starting with a made-up person lets you see how avatars look and move before you decide whether to record your own face for an AI twin.",
      tweak: "Change one thing — the setting, or the age — and regenerate to see what moves.",
    },
    {
      title: "Read a script, then fix where you were looking",
      whatItDoes:
        "On iPhone, record with Captions' camera while your script scrolls on screen, then run Eye Contact so your gaze looks as if it is on the lens rather than on the words.",
      whyHere:
        "Captions puts a scrolling script and an eye-direction fix in the same app, so you can read your lines and still appear to be talking to the viewer.",
      tweak: "Record the same 20 seconds with and without the fix and watch them side by side.",
    },
  ],

  pitfalls: [
    "A missing project usually means the wrong account. Captions' help centre says projects sync to your account across iPhone and web and that signing out does not delete them. A deleted project cannot be recovered, so export anything you want to keep before you delete it.",
    "Signing in a different way from last time. The second, free account it creates can make it look as though your subscription has vanished.",
    "Deleting the app, or even your account, does not cancel a subscription. Cancel where you paid — Apple's subscriptions page if you bought on iPhone, Captions' billing portal if you bought on the web — at least 24 hours before it renews. Monthly plans are non-refundable.",
    "Cancelling also forfeits your credits. Whatever you have left disappears at the end of the billing period, so use them before the date, not after.",
  ],

  whereToNext: [
    { label: 'Video creation & editing tools', categorySlug: 'video-creation-editing' },
    { label: 'Voice & speech tools', categorySlug: 'voice-speech' },
    { label: 'Image generators', categorySlug: 'image-generation-editing' },
  ],
};
