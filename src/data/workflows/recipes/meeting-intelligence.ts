import type { WorkflowRecipe } from "../recipe-types";

export const meetingFollowUpRecipe: WorkflowRecipe = {
  kind: "recipe",
  slug: "meeting-intelligence",
  title: "How to turn a meeting into a follow-up email and a task list with AI, for free",
  shortTitle: "Meeting to follow-up email and tasks",
  description:
    "Let a free note-taker record and transcribe the call, then have a chat assistant turn the transcript into a follow-up email and a task list that only says what was said.",
  goal: "meetings",
  tags: ["meetings", "email", "tasks"],
  audience: "Anyone who runs or joins online meetings and is the one who has to send the recap.",
  timeEstimate: "About 10 minutes after the meeting ends",
  minutes: 10,
  needs: [
    "An online meeting, and the agreement of the people in it to be recorded",
    "A free Fathom account",
    "A free ChatGPT account",
  ],
  result:
    "A short follow-up email ready to send, a task table with owners and dates, and a list of what was left undecided.",
  example: {
    input: "A short project check-in between three people about a website launch.",
    output:
      "A follow-up email of under 150 words, six tasks with their owners, three of them marked \"not stated\" for the due date, and three open questions.",
  },
  steps: [
    {
      role: "Record",
      label: "Record and transcribe the call",
      toolSlug: "fathom",
      name: "Fathom",
      freePlan: true,
      startWith: "An online meeting you are hosting or attending.",
      action:
        "Sign up for Fathom's free plan and let it capture your next call. Tell everyone at the start that the call is being recorded and transcribed. After the call, open the recording and press Copy Transcript, the button above the transcript.",
      youGet: "The full transcript on your clipboard, and Fathom's own summary on the call page.",
      check:
        "Paste the transcript into any document and skim it. The names and decisions you remember should be there.",
      swaps: [
        {
          kind: "free",
          toolSlug: "granola",
          name: "Granola",
          why: "Listens through your computer instead of sending a bot into the call. Its free plan only shows your recent notes.",
        },
        {
          kind: "upgrade",
          toolSlug: "fathom",
          name: "Fathom Premium",
          why: "Fathom's pricing page lists AI-generated action items on its paid Premium plan, which would cover the task list without step 2.",
        },
      ],
      handoff: {
        connection: "copy-paste",
        carries: "The meeting transcript",
        how: "Fathom's help centre says transcripts cannot be downloaded, only copied. Press Copy Transcript, then paste into a new ChatGPT chat under the prompt in step 2.",
        source: {
          label: "Fathom help centre: Get a copy of your transcript",
          url: "https://help.fathom.video/en/articles/296000",
          checkedAt: "2027-01-01",
        },
      },
    },
    {
      role: "Write up",
      label: "Draft the follow-up email and the task list",
      toolSlug: "chatgpt",
      name: "ChatGPT",
      freePlan: true,
      startWith: "The transcript, copied from Fathom.",
      action:
        "Paste the prompt, then the transcript. Read the result against what you remember, fill in anything marked \"not stated\", then copy the email into your own mail app and send it yourself.",
      prompt:
        "Below is a meeting transcript. Using only what was said, write (1) a follow-up email to the attendees in under 150 words, and (2) a task list as a table with columns Task, Owner, Due date. If an owner or a date was not said out loud, write \"not stated\" instead of guessing. Then list anything that was discussed but not decided.\n\nTRANSCRIPT:\n[PASTE TRANSCRIPT]",
      youGet: "A follow-up email, a task table, and a list of open questions.",
      check:
        "Every owner and every date in the table was said out loud in the meeting. Everything else reads \"not stated\".",
      swaps: [
        {
          kind: "free",
          toolSlug: "gemini",
          name: "Google Gemini",
          why: "Another chat assistant with a free plan. The same prompt works.",
        },
        {
          kind: "private",
          toolSlug: "ollama",
          name: "Ollama",
          why: "Runs a model on your own computer, so the transcript stays on it. It needs a setup step and a reasonably recent computer.",
        },
      ],
    },
  ],
  pitfalls: [
    "Rules on recording calls differ from place to place. Tell everyone at the start that the call is being recorded and transcribed, and stop if anyone objects.",
    "Transcripts mishear names and numbers. Check every name, date and amount before you send the email.",
    "A transcript can hold private or confidential details, and pasting it into a chat assistant shares it with that company. Read the assistant's data settings first, or use the more private choice in step 2.",
    "The assistant only knows what was said. In the test it wrote \"not stated\" for three tasks where nobody gave a date. Fill those in yourself instead of letting a tool guess.",
    "ChatGPT's free plan showed an ad under the answer during the test. The ad is separate from the answer.",
  ],
  faq: [
    {
      question: "Does the free note-taker not write the follow-up itself",
      answer:
        "Fathom's free plan includes a call summary. Its pricing page lists AI-generated action items on the paid Premium plan. Step 2 gets you the email and the task list without upgrading.",
    },
    {
      question: "Can I use this for an in-person meeting",
      answer:
        "This recipe was checked for online calls only. Granola, the free swap in step 1, is described in its Launchpad guide as working for in-person conversations too.",
    },
    {
      question: "Is it safe to paste a work meeting into a chat assistant",
      answer:
        "That depends on your employer's rules and the assistant's data settings. If the meeting is confidential, ask first, or use the more private choice in step 2.",
    },
  ],
  lastCheckedAt: "2027-01-01",
  sources: [
    { label: "Fathom pricing page", url: "https://www.fathom.ai/pricing", checkedAt: "2027-01-01" },
    {
      label: "Fathom help centre: Get a copy of your transcript",
      url: "https://help.fathom.video/en/articles/296000",
      checkedAt: "2027-01-01",
    },
    { label: "ChatGPT, signed in on the Free plan", url: "https://chatgpt.com/", checkedAt: "2027-01-01" },
  ],
  test: {
    status: "partly-tested",
    date: "2027-01-01",
    summary:
      "Step 2 was run on ChatGPT's Free plan with a short sample transcript written for the test. Step 1 was not run, because it needs a live call. Fathom's free plan and its Copy Transcript button were read on Fathom's pricing page and help centre instead.",
    outputs: [
      {
        label: "Step 2, three rows of the task table ChatGPT returned",
        text: "Connect plot sign-up form to shared spreadsheet | Jordan | Thursday\nRequest garden rules from the board | Maya | not stated\nDraft the welcome page | Jordan | not stated",
      },
      {
        label: "Step 2, one of the items it listed as discussed but not decided",
        text: "Website launch date: Whether to launch on the 15th or wait for the spring open day. Decision postponed until next week, after the form is connected.",
      },
    ],
  },
};
