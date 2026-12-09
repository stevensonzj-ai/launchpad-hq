import type { PlatformTutorialData } from "./types";

export const chatgptTutorial: PlatformTutorialData = {
  slug: "chatgpt-getting-started",
  platformSlug: "chatgpt",
  title: "Getting Started with ChatGPT",
  tagline: "A beginner's first 20 minutes with the most popular AI chatbot.",
  archetype: "prompts",
  lastReviewedAt: "2026-12-09",
  accessTier: "FREE",

  howItWorks:
    "You type a message (this is called a **prompt** — the instruction you give the AI), it types back in plain language, and you can keep the conversation going, including telling it to redo or improve an answer.",

  // Read on https://help.openai.com/en/articles/9125172-the-chatgpt-home-page on 2026-12-09.
  firstSteps: {
    steps: [
      "Go to chatgpt.com. In many countries you can type in the text box straight away, before you make an account.",
      "Ask one real question in a full sentence, the way you would ask a person, and read the answer.",
      "Reply in the same chat to improve it: \"shorter\", \"simpler\", or \"give me an example\".",
      "Create a free account so your chats are saved. Signed-out chats are gone when you close the session. Use an email address you own, not a work one.",
      "Open Settings, then Data controls, and decide whether to leave \"Improve the model for everyone\" switched on.",
    ],
    sourceUrl: "https://help.openai.com/en/articles/9125172-the-chatgpt-home-page",
  },

  whatItIs: [
    "ChatGPT is OpenAI's general-purpose AI assistant — the one most people mean when they say \"AI.\"",
    "It's the best default starting point for a beginner because it does a little of everything competently — answering questions, writing and editing, making images from a description, and helping with code — before you graduate to specialized tools.",
    "For coding specifically, OpenAI also offers a separate, more advanced tool called Codex that can take on a programming task and work through it for you. It's built for developers, not first-timers — but it's there if you grow into building software.",
  ],

  beforeYouStart: [
    "Free to use with a sign-up (email, Google, or Apple) — no card required. First step: go to chatgpt.com, sign up free, and you're in.",
    "Will you need to pay? The free tier is plenty for casual use — learning, drafting, brainstorming. You'd only pay (Plus, currently {{price:chatgpt:Plus}}) if you want OpenAI's advanced reasoning models or keep running into the limits on uploads, images and other tools. Paying buys better models and bigger allowances, not more privacy.",
    "Everyday text chat on the free tier is unlimited. OpenAI's pricing page lists \"Unlimited text chats\" on Free, and its help center says that is \"subject to abuse-prevention safeguards\" — so ordinary back-and-forth won't run out. Free uses OpenAI's lighter everyday **model** (the AI \"brain\" doing the work — there are smarter-but-slower and faster-but-simpler ones); the advanced reasoning models are on paid plans, and free replies can be slower when OpenAI is busy.",
    "What *is* limited is everything around the chat. File and image uploads, making images, voice, data analysis and deep research each have their own allowance, separate from text. You can run out of pictures while chatting still works fine — ChatGPT tells you when you hit a limit and when it resets. OpenAI's help center also says ads may appear on the free tier in some countries.",
  ],

  security: [
    { kind: 'text', text: "ChatGPT is mainstream and reasonably well-run, but it's a cloud service. On personal accounts, free or paid, OpenAI's help center says sharing your conversations for model training is switched on by default, and that it reviews conversations for safety. Good rule for any AI chatbot: treat everything you type as if a stranger might eventually read it." },
    { kind: 'list', label: 'Never paste in', items: [
      'Passwords, bank or card numbers, Social Security numbers',
      'Medical records tied to your name',
      "Other people's private information",
      'Confidential or proprietary work material — several companies have banned employees from doing exactly this',
    ] },
    { kind: 'list', label: 'Two settings worth knowing day one', items: [
      'Turn off training under Settings → Data Controls → "Improve the model for everyone" — paying for Plus does not do this for you',
      'Use Temporary Chat for one-off sensitive questions. It is not saved to your history or used for training, but "temporary" is not instant: OpenAI may keep it for up to 30 days for safety',
      'Memory can carry personal details you share into later chats. See and delete what it has kept under Settings → Personalization → Memory',
      'Rating an answer with thumbs up or down can send that whole conversation to training, even with training turned off',
    ] },
    { kind: 'text', text: "None of this makes normal use unsafe — the box just isn't a vault." },
  ],

  // Read on help.openai.com articles 6783457 ("What is ChatGPT?": conversation
  // review and training), 7730893 (data controls) and 5722486 (model
  // improvement) on 2026-12-09.
  privacySummary:
    `OpenAI may use chats on personal accounts to train its models, and it reviews conversations for safety. Training is on by default; you can turn it off under Settings, Data controls, "Improve the model for everyone". Paying does not turn it off. Temporary chats are not used for training and may be kept for up to 30 days.`,

  // Read on chatgpt.com/pricing (stored copy of 2026-12-08) and
  // help.openai.com article 20001047 (ads) on 2026-12-09.
  planAdvice:
    `Start on Free: everyday text chat is not capped. Go raises the allowances for uploads, images and voice, but may still show ads. Plus is the first plan with the advanced reasoning models, and it has no ads. Pay only when a limit you keep hitting is the thing in your way.`,

  triad: {
    bestAt: [
      "Brainstorming and getting unstuck",
      "Rewriting and reshaping text",
      "Explaining things at your level (\"explain X like I'm new to it\")",
      "Drafting first versions you then refine",
      "Making images just by describing them — easy and conversational",
    ],
    okayAt: [
      "Math and precise logic — check the numbers",
      "Current events — it can search the web, but check the sources it shows rather than assuming it knows this week's news",
      "Coding — competent for small tasks and learning, but dedicated tools do better",
    ],
    avoid: [
      "Anything where being wrong has real consequences — legal, medical, financial; it sounds equally confident when wrong",
      "Facts you can't verify, especially sources and citations — it invents plausible ones",
      "Truly current or niche information you haven't checked against the sources it cites",
    ],
  },

  starterActions: [
    {
      title: "The explainer (its best trick)",
      prompt:
        "Explain how compound interest works to someone who's never heard of it. Use a simple real-life example, keep it under 150 words, and end with one thing people most often get wrong about it.",
      whyHere:
        "ChatGPT is strongest when you give it topic + audience + length + focus all at once — this prompt does all four.",
      tweak: "Swap in any topic you want to learn.",
    },
    {
      title: "The rewriter (format control)",
      prompt:
        "Here's a rough message to my landlord about a broken heater: '[paste].' Rewrite it three ways — polite, firm, urgent — each under four sentences.",
      whyHere:
        "\"Give me options\" works for almost any writing task and lets you pick the tone instead of settling for the first draft.",
    },
    {
      title: "The thinking partner (back-and-forth)",
      prompt:
        "I'm deciding between [two options]. Ask me five questions one at a time to help me think it through — don't give your opinion yet. Wait for each answer.",
      whyHere: "Turning it into a back-and-forth is where a chatbot beats a search engine.",
    },
    {
      title: "The role-player (practice)",
      prompt:
        "Act as a friendly interviewer for a [retail job]. Ask one common question, wait for my answer, give brief feedback, then continue until I say stop.",
      whyHere: "The same pattern works for language practice or rehearsing any tricky conversation.",
    },
    {
      title: "The organizer (structure from mess)",
      prompt:
        "Turn this brain-dump into a clean weekly plan as a table, grouped by day, with a 'must-do' and 'nice-to-have' each: '[dump].'",
      whyHere: "It's good at imposing structure on chaos — turning a messy list into something usable.",
    },
  ],

  pitfalls: [
    "It sounds confident even when wrong — a made-up answer reads as smoothly as a correct one. Verify anything factual.",
    "It invents sources, quotes, and citations — search for the real thing yourself.",
    "Hitting a tool limit isn't running out of ChatGPT. On free, uploads, images and voice each have their own allowance; text chat keeps working when one runs out, and ChatGPT shows when that allowance resets.",
    // Memory read on help.openai.com article 8590148 on 2026-12-09.
    "Its memory is partial — with Memory switched on it can carry some preferences and details into new chats, but OpenAI says it does not keep every detail, and very long threads still \"forget\" the top. One task, one conversation.",
    "Taking the first answer — the whole point is the follow-up: \"shorter,\" \"more casual,\" \"you missed X.\" Tries two and three are where it gets good.",
  ],

  whereToNext: [
    { label: 'Image generators', categorySlug: 'image-generation-editing' },
    { label: 'AI coding tools', categorySlug: 'ai-coding-development' },
    { label: 'Research tools', categorySlug: 'research-academic-tools' },
  ],
};
