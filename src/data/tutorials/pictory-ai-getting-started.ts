import type { PlatformTutorialData } from "./types";

export const pictoryAiTutorial: PlatformTutorialData = {
  slug: "pictory-ai-getting-started",
  platformSlug: "pictory-ai",
  title: "Getting Started with Pictory",
  tagline: "Turn writing you already have into a narrated video, without opening a video editor.",
  archetype: "prompts",
  lastReviewedAt: "2026-09-17",
  changelogUrl: "https://kb.pictory.ai/en/articles/8468770-pictory-release-notes",
  accessTier: "PREMIUM",

  howItWorks:
    "You paste a script or point it at something you have already written, and it splits the text into scenes, finds matching clips for each one, reads the words aloud in a chosen voice and puts captions on screen. You then work down the scene list swapping any clip or line you do not like, and download the finished video.",

  // Pictory help centre, 'How to turn your ideas or script into a video with Pictory', and pictory.ai home page, read live on 2026-12-20.
  firstSteps: {
    steps: [
      "Start the trial at pictory.ai. The home page says no credit card is required.",
      "On the app's home page choose 'Text to video'.",
      "Paste your script, or pick 'Start with an idea' and let Pictory draft one.",
      "Set the format and, if you have one, your brand kit, then select 'Generate video'.",
      "Work down the storyboard Pictory builds, swap any clip, line or voice you do not like, then download the video.",
    ],
    sourceUrl: "https://kb.pictory.ai/en/articles/10971729-how-to-turn-your-ideas-or-script-into-a-video-with-pictory",
  },

  whatItIs: [
    "Pictory is a browser tool that turns writing you already have — a script, a blog post, a PDF, a slide deck — into a narrated video with captions and matching footage.",
    "It does not film or draw anything original by default — the clips are ready-made and the voice is synthetic. Pictory's help centre names Storyblocks and Getty Images as the sources of the visuals and Melodie as the source of the background music.",
    "It also works in the other direction: upload a webinar, a Zoom recording or a podcast episode and Pictory writes out everything said, so you can shorten the video by deleting sentences from the text.",
    "A newer layer, AI Studio, generates visuals from scratch (images, short AI video and computer-generated presenters) rather than pulling them from the library. Pictory's pricing page says all of it draws on one pool of credits shared across every AI feature.",
  ],

  beforeYouStart: [
    "There is no free tier. Pictory gives you a 14-day trial with a small number of video projects, a small pot of credits and a shorter maximum video length, and its home page says no credit card is required. After that it is a paid product: Starter, Professional, Teams (for three or more users) and Enterprise, billed monthly or annually.",
    "**Trial exports carry Pictory's branding.** The plan-comparison table on the pricing page lists Pictory branding as included on the free trial and not included on the paid plans.",
    "Usage is counted in **credits** (the platform's unit of spend: each thing you make costs some). The pricing page describes one common pool for everything you create, shows each plan's credits next to the video minutes they are worth, and says annual plans receive the whole year's credits up front. Pictory's help article on AI credits says unused credits roll over while you stay subscribed, that extra credit packs are for paid plans only, and that the ElevenLabs voice quota stays separate. That last line does not match the pricing page's single pool, so check the usage meter in your account to see how premium voices are counted for you.",
    "The language you narrate in decides which voice pool you draw from. Pictory's help centre lists English plus six other languages for its standard voices, and 29 languages for the premium voices it licenses from ElevenLabs. The two pages disagree about who gets premium voices: the help article says the Starter plan has no access to them, while the pricing page lists ElevenLabs voices under Starter. Check the voice picker in your own account before you plan a narration around a premium voice.",
  ],

  security: [
    {
      kind: "text",
      text: "Everything you put into Pictory goes to its cloud and stays there. Pictory's terms of service say it will not use your content, or the videos you make from it, to train or fine-tune its general AI models unless you agree in writing. Its privacy policy extends California-style privacy rights to all users and names AWS, Azure and Google Cloud as hosts; it does not mention AI training, so the terms are where that promise lives. Neither page showed a last-updated date when it was read on 20 December 2026.",
    },
    {
      kind: "list",
      label: "Think twice before uploading",
      items: [
        "Internal recordings — all-hands, strategy calls, anything nobody cleared for a third-party vendor",
        "Client footage covered by a contract or an **NDA** (a signed agreement not to share someone's confidential information)",
        "Unreleased product material",
        "Recordings of other people's faces and voices, where they have not agreed to a vendor processing them",
      ],
    },
    {
      kind: "text",
      text: "Your text does not stay inside one company: the premium voices are ElevenLabs', and the generated visuals come from an assortment of outside image and video models that Pictory names on its pricing page. Pictory's privacy policy names its cloud hosts but does not list these AI suppliers individually, so you cannot tell from the public documents exactly whose servers a given generated shot passed through.",
    },
  ],

  // pictory.ai/terms-of-service, pictory.ai/privacy-policy and pricing FAQ, read live on 2026-12-20.
  privacySummary:
    `Your scripts, uploads and finished videos are stored on Pictory's cloud. Its terms of service say Pictory will not use your content to train or fine-tune its general AI models unless you agree in writing. Premium voices and generated visuals are made by outside AI companies, so text you send to those features leaves Pictory. Projects are deleted when you cancel, so download what you want to keep first.`,

  // pictory.ai/pricing plan cards, comparison table and FAQ, read live on 2026-12-20.
  planAdvice:
    `Use the 14-day trial to make one real video first; its exports carry Pictory's branding. Every paid plan has the same video tools, and the pricing page says plans differ in credits, users, brand kits and storage. Start on Starter, and move to Professional only if you need voice clones, cloned avatars, custom fonts or more credits. Annual plans hand over the year's credits at once and payments are not refunded, so try a month before committing to a year.`,

  triad: {
    bestAt: [
      "Getting captions onto footage without hand-timing a single one",
      "Volume: the tenth version of an explainer costs about what the first did",
    ],
    okayAt: [
      "Clip choice. A concrete sentence gets a usable shot; an abstract one gets a generic office corridor you will want to swap",
      "Voice performance. The standard voices read cleanly but flatly; the ones that sound genuinely human come out of the premium pool",
      "Slide decks. It converts PowerPoint, but the result is a narrated slideshow rather than a redesign",
    ],
    avoid: [
      "Publishing anything with Pictory's background music to YouTube without its clearance code. Pictory's help centre says that from 1 September 2026 you must paste a single-use clearance code, which Pictory provides for the video when you generate it for download, into the YouTube description before publishing, or the track's owner can claim your video. The code clears one video and expires seven days after it is generated; a separate legacy code covers earlier uploads.",
      "Lifting a clip or a music bed out of a finished Pictory video to use on its own. Pictory's terms of service licence that third-party material only together with your own content, not on its own, and separately bar using any of it to train an AI system.",
      "Expecting the footage to be about you. A video about your product shows somebody else's product unless you upload your own material, which is a slower workflow than the one Pictory is fast at.",
    ],
  },

  starterActions: [
    {
      title: "Paste a mixed script and watch what it picks",
      prompt:
        "Most people think saving money is about willpower. It is not. It is about order of operations. First, work out what leaves your account automatically every month. Second, move the savings transfer to the day you get paid, before anything else goes out. Third, leave the rest alone. Nothing here requires you to spend less on coffee. It requires you to spend after you have saved, not before. Try it for one pay cycle and look at the balance.",
      whyHere: `Pictory chooses footage sentence by sentence on keywords, so a script mixing concrete nouns with abstractions shows you both outcomes in one pass — the bank-account lines get usable shots, "order of operations" gets a stock boardroom. invideo AI starts instead from footage you upload and an edit you describe, so it never makes this guess.`,
      tweak:
        "Run the same script twice with two different themes to see how much of the result is the theme rather than the writing.",
    },
    {
      title: "Cut a long recording by deleting sentences",
      whatItDoes:
        "Upload a webinar, Zoom call or podcast episode, wait for Pictory to write out everything said, then delete the filler sentences from that text and watch the matching video go with them.",
      whyHere:
        "Descript does transcript-based cutting too, and does it on a permanent free plan with a monthly cap on how much media you can work with. What Pictory adds on the same file is offering to pick the summary sentences for you and rebuild the recording as a short — Descript leaves every choice to you.",
    },
    {
      title: "Export once, change something, export again",
      whatItDoes:
        "Download your first finished video, then go back into the same project, swap a clip or fix a caption, and download it a second time.",
      whyHere:
        "Pictory's pricing FAQ says exporting several versions of a project still counts as one project, so finishing inside one project is cheaper than starting a fresh one each time you change your mind. That matters most on the trial, where the number of projects is the tightest limit.",
    },
    {
      title: "Spend a few credits on one deliberate generated shot",
      prompt:
        "A slow overhead shot of a wooden desk at dawn, one open notebook and a cooling cup of coffee, warm low light, no people, no text on screen.",
      whyHere:
        "Pictory shows what a generation will cost before you commit: its help article on AI credits says the credit cost appears under the prompt box in AI Studio. One deliberate shot is a cheap way to learn what generated footage costs you before a whole video is built from it.",
      tweak:
        "Run the same description on the cheapest and the dearest model in the list and decide whether you can see the difference at the size you publish.",
    },
    {
      title: "Find out which voice pool your language falls in",
      whatItDoes:
        "Before writing anything long, open the voice picker and check whether the language you need is in the seven standard-voice languages or only in the premium set.",
      whyHere:
        "The two pools are not offered on the same terms. The pricing page lists unlimited standard voices on Professional, and Pictory's pages disagree on whether Starter includes the premium ElevenLabs voices at all (see Before you start), so the language you write in can decide which plan you need.",
    },
  ],

  pitfalls: [
    `The first pass's clip choices are the weakest thing about the output — "our team has grown" reliably returns a stranger's open-plan office. Budget time to swap shots; publishing pass one is how Pictory videos come to look like Pictory videos.`,
    "Download your videos before you cancel. Pictory's pricing FAQ says projects are deleted when a subscription is cancelled, and that payments are not refunded.",
    "The trial clock runs on days, not on use — it expires whether or not you make anything, so start it on a day you already have a script ready.",
    "Annual and monthly plans hand out the same credits on different schedules. The pricing page says annual plans grant all credits up front, so the large number on an annual plan is the whole year's supply, not a bigger pot.",
    "A video made from a script or a web page is capped at 30 minutes on the paid plans, and the trial's cap is shorter. A long recording has to be cut down or split first, which is what the transcript editor is for.",
  ],

  whereToNext: [
    { label: "Write the script first", categorySlug: "text-conversational-ai" },
    { label: "Voice and speech tools", categorySlug: "voice-speech" },
    { label: "Other video tools", categorySlug: "video-creation-editing" },
  ],
};
