import type { WorkflowRecipe } from "../recipe-types";

export const shortVideoRecipe: WorkflowRecipe = {
  kind: "recipe",
  slug: "video-editing",
  title: "How to make a short vertical video with AI help, and what the free plans give you",
  shortTitle: "Short vertical video",
  description:
    "Have a chat assistant write the script and shot list, film the shots on your phone, then put them together in a free editor. Tested on free plans: the script step works, and free AI video generation returned a silent GIF.",
  goal: "video",
  tags: ["video", "social media", "script"],
  audience: "Anyone who wants a short clip for social media and has a phone but no editing experience.",
  timeEstimate: "About an hour for a video of 20 to 30 seconds",
  minutes: 60,
  needs: [
    "An idea, and three or four facts or tips you want to get across",
    "A free Google account, for Gemini",
    "A phone that records video",
    "A free CapCut account",
  ],
  result: "A vertical video with text on screen and a voiceover, ready to post.",
  example: {
    input: "Three tips for composting in a small apartment, as a 20-second vertical video.",
    output:
      "A four-row shot list with timings, on-screen text and a voiceover of under 50 words. Filming and editing were not run for this example.",
  },
  steps: [
    {
      role: "Script",
      label: "Write the script and the shot list",
      toolSlug: "gemini",
      name: "Google Gemini",
      freePlan: true,
      startWith: "Your idea and the facts you want in the video.",
      action:
        "Ask Gemini for a table with one row per shot. Give it your facts and tell it to use only those, so nothing is invented. Read the voiceover aloud with a timer and ask for a shorter version if it runs long.",
      prompt:
        "Write a script for a [LENGTH]-second vertical video with [NUMBER] tips about [TOPIC]. Give me a table with columns: Seconds, What we see (one shot I can film on a phone), Words on screen (7 words or fewer), Voiceover. Keep the voiceover under [WORD COUNT] words in total. Use only these facts: [YOUR FACTS].",
      youGet: "A shot list table: timings, what to film, the words on screen and the voiceover.",
      check:
        "The voiceover fits the length when you read it aloud, and every claim in it is one you supplied.",
      swaps: [
        {
          kind: "free",
          toolSlug: "chatgpt",
          name: "ChatGPT",
          why: "Another chat assistant with a free plan. The same prompt works.",
        },
      ],
      handoff: {
        connection: "copy-paste",
        carries: "The shot list table",
        how: "Copy the table into a note on your phone. You film one clip for each row.",
      },
    },
    {
      role: "Shoot",
      label: "Film one clip per row",
      name: "Your phone camera",
      freePlan: true,
      startWith: "The shot list on your phone.",
      action:
        "Hold the phone upright and film one clip for each row. Let each clip run a few seconds longer than the row says, so there is room to trim.",
      youGet: "One vertical clip per row of the table.",
      check: "Each clip is upright, in focus, and shows what its row describes.",
      swaps: [
        {
          kind: "free",
          toolSlug: "gemini",
          name: "Google Gemini",
          why: "You can ask Gemini to generate a shot. On the Free plan it answered that videos are not available and returned a silent GIF instead, which works for a simple cutaway and nothing more.",
        },
        {
          kind: "upgrade",
          toolSlug: "google-veo-3-1",
          name: "Google Veo, through a paid Google AI plan",
          why: "Gemini's own message during the test said that upgrading unlocks videos with audio. Use it when a shot cannot be filmed.",
        },
      ],
      handoff: {
        connection: "file",
        carries: "Your video clips",
        how: "Open CapCut, start a new video and upload the clips in the order of your table.",
      },
    },
    {
      role: "Edit",
      label: "Trim, add the words, and export",
      toolSlug: "capcut",
      name: "CapCut",
      freePlan: true,
      startWith: "Your clips and the shot list.",
      action:
        "Trim each clip to its row's length, add the \"Words on screen\" text from your table, and record the voiceover or add music. Then export the video. If a button asks you to upgrade or spend credits, that tool is not part of the free plan, and you can skip it.",
      youGet: "A finished vertical video file.",
      check:
        "Watch it once with the sound off. The words on screen should carry the message on their own.",
    },
  ],
  pitfalls: [
    "Free AI video generation is thin. On the test date, Gemini's Free plan returned a silent GIF and said videos need a paid plan. Plan to film the shots yourself.",
    "CapCut's pricing page lists free templates and basic editing tools on the Free plan, and puts access to AI features on its paid plans. Expect some buttons to ask for an upgrade.",
    "Read CapCut's terms before you upload your face or your voice. Its Launchpad guide explains the licence you grant when you submit a video.",
    "An assistant will invent statistics for a script if you let it. Supply the facts yourself and tell it to use only those.",
    "Gemini's page says that chats are reviewed and used to train its models, and links to your choices.",
  ],
  faq: [
    {
      question: "Can AI make the whole video for me for free",
      answer:
        "Not on the plans tested here. Gemini's Free plan returned a silent GIF in place of a video, and CapCut's pricing page puts its AI features on paid plans. The free route is an AI-written script, your own footage and a free editor.",
    },
    {
      question: "Do I need to appear on camera",
      answer:
        "No. The shot list in the example is hands and objects only, with the voiceover recorded separately.",
    },
    {
      question: "What does it cost to have AI generate the clips",
      answer:
        "That needs a paid plan. The current price of each tool is listed next to it on this page, taken from the Launchpad catalog.",
    },
  ],
  lastCheckedAt: "2027-01-01",
  sources: [
    { label: "Gemini web app, signed in on the Free plan", url: "https://gemini.google.com/app", checkedAt: "2027-01-01" },
    { label: "CapCut pricing page", url: "https://www.capcut.com/pricing", checkedAt: "2027-01-01" },
  ],
  test: {
    status: "partly-tested",
    date: "2027-01-01",
    summary:
      "Step 1 was run on Gemini's Free plan and returned the shot list in the example. Asking Gemini's Free plan to generate one shot returned a silent GIF. Filming and the CapCut edit were not run. CapCut's free plan was read on its pricing page.",
    outputs: [
      {
        label: "Step 1, one row of the shot list Gemini returned",
        text: "3–9 | Hand placing a container of vegetable scraps into a freezer drawer. | Freeze your scraps | First, freeze your food scraps to stop smells and fruit flies.",
      },
      {
        label: "Step 2 swap, Gemini's answer on the Free plan when asked to generate a video",
        text: "Here's your GIF! Videos aren't available on a free plan, so I generated a GIF instead. Upgrade anytime to create videos with audio.",
      },
    ],
  },
};
