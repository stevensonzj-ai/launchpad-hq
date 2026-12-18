import type { PlatformTutorialData } from "./types";

export const openaiCodexCliTutorial: PlatformTutorialData = {
  slug: "openai-codex-cli-getting-started",
  platformSlug: "openai-codex-cli",
  title: "Getting Started with OpenAI Codex CLI",
  tagline:
    "OpenAI's coding assistant for the command line: your machine, one project folder, paid for by your ChatGPT sign-in.",
  archetype: "prompts",
  lastReviewedAt: "2026-11-26",
  changelogUrl: "https://github.com/openai/codex/releases",
  accessTier: "FREE",

  howItWorks:
    "You open a project folder on your computer and start Codex in a **terminal** (a text window where you type instructions instead of clicking). Describe the change you want in plain English. It reads the files, shows you the edits and commands it proposes, and waits for your approval. You read the result and say what to fix.",

  // learn.chatgpt.com/docs/codex/cli read on 2026-12-18.
  firstSteps: {
    steps: [
      "Open OpenAI's Codex CLI page and copy the install command for your computer.",
      "Paste the command into a terminal and let it finish.",
      "In the terminal, move into a project folder and type codex.",
      "Choose Sign in with ChatGPT the first time and finish the sign-in in your browser.",
      "Ask a question that changes nothing, such as: Tell me about this project.",
    ],
    sourceUrl: "https://learn.chatgpt.com/docs/codex/cli",
  },

  whatItIs: [
    "Codex CLI is OpenAI's coding **agent** — AI that takes actions on its own rather than only answering — running on your own machine: it opens your real files and runs commands rather than handing you code to paste.",
    "It is one front door onto one product: Codex also lives in the ChatGPT app, a VS Code extension and a desktop app. The CLI is the one you drive where the code sits.",
    "The name is recycled, so older search results mislead: the 2021 \"Codex\" was a model OpenAI sold through its API and retired in March 2023. Today's is a different thing, a coding agent from 2025.",
  ],

  beforeYouStart: [
    "The entry requirement is code already on your disk and comfort opening a command line. Never used one? A browser-based coding assistant is the better first step; this will still be here.",
    "You do not buy Codex; you sign in with a ChatGPT account and your plan pays for it. Codex is included in ChatGPT plans, with usage limits that depend on the plan. The free and Go plans include the CLI too, within their usage limits; what they leave out is Codex cloud, the version that runs tasks on OpenAI's servers, which starts at Plus ({{price:chatgpt:Plus}}). Billing your own OpenAI developer account per use is the other route.",
    "Usage runs as rolling five-hour and weekly windows rather than a balance you can watch, and Plus and Pro can buy extra credits instead of upgrading.",
  ],

  gettingSetUpSafely: {
    officialSource: "OpenAI's Codex CLI documentation, read 26 November 2026. The page has since moved to learn.chatgpt.com; the old address forwards there.",
    body: [
      "Install from that page, not from a copied command on a blog. On macOS and Linux the command OpenAI publishes is `curl -fsSL https://chatgpt.com/codex/install.sh | sh`. The same page also offers a Windows installer, an npm package, and a Homebrew cask.",
      "Open a project folder in the terminal and run `codex`. The first time, sign in with ChatGPT. That sign-in is what a ChatGPT plan pays for; current plan prices are on the ChatGPT page on Launchpad ({{from:chatgpt}}).",
      "Ask it something that does not change files yet, such as \"Tell me about this project.\" Make a git checkpoint before you let it edit, so you can undo the result.",
      "`/permissions` chooses what this run may change. `/init` writes an AGENTS.md file Codex reads before later work. `/review` looks at changes without editing them.",
    ],
    vendorDocsUrl: "https://learn.chatgpt.com/docs/codex/cli",
  },

  security: [
    { kind: 'text', text: "Your code goes to OpenAI's servers to be worked on — the mechanism, not a leak, but the line to check before a client's private project." },
    { kind: 'list', label: 'The setting most people miss', items: [
      "On personal ChatGPT plans OpenAI may train on your Codex content, and its own data-controls FAQ says the opt-out in ChatGPT's settings does not affect Codex's. You turn that off inside Codex.",
      "Everything it reads is input, including text other people wrote: a README can be phrased to steer the agent rather than inform you. The approval prompts are the check on that.",
    ] },
  ],

  // Restates the security section below (OpenAI's data-controls FAQ, read 2026-11-26).
  privacySummary:
    `Codex sends the code it works on to OpenAI's servers. On personal ChatGPT plans OpenAI may use that content for training, and the training switch in ChatGPT's settings does not cover Codex, so turn it off inside Codex too. Do not run it on code you are not allowed to send off your computer.`,

  // learn.chatgpt.com/docs/pricing read on 2026-12-18.
  planAdvice:
    `Codex comes with your ChatGPT plan, so start with the plan you already have. OpenAI's pricing page lists Codex on every plan, Free and Go included, but describes the Free one narrowly, so check that page for what your plan covers today. If you keep hitting limits on Plus, you can add credits without moving up a plan.`,

  triad: {
    bestAt: [
      "A change spanning several files, watched and approved step by step",
      "Getting oriented in a project whose build and test commands nobody wrote down",
      "Chores you can describe precisely: tidying, dependency bumps, filling in missing tests",
    ],
    okayAt: [
      "Predicting your spend, since usage runs as rolling windows rather than a visible balance",
      "Unattended runs: `codex exec` works inside a script, but nobody is approving anything",
    ],
    avoid: [
      "Depending on a particular Codex model staying put — OpenAI shut off its gpt-5-codex and gpt-5.1-codex variants in July 2026",
      "Code you are not permitted to send off your machine",
    ],
  },

  starterActions: [
    {
      title: "Start read-only and make it explain the project back to you",
      prompt:
        "Before changing anything: list the commands this project uses to build, test and run, and name the files you would touch to add one new setting. Do not edit anything.",
      whyHere:
        "Codex picks its opening permissions by checking whether the folder is under version control, so your first session may already be allowed to write. Asking a question with `/permissions` on read-only shows which preset you landed in.",
    },
    {
      title: "Have it write the project's AGENTS.md, then fix the file by hand",
      prompt: "/init",
      whyHere:
        "Codex reads AGENTS.md before doing any work, merging a global one in `~/.codex` with the project's. It is a shared convention with a published spec, not a Codex-only file, so rules you write once travel to other agents.",
      tweak: "It writes a draft — add your exact test command and anything it must never touch.",
    },
    {
      title: "Give it a build task while the internet is still switched off",
      prompt:
        "Add [the feature] using only what is already in this project — do not add a dependency. If you need something that is not here, stop and tell me what and why.",
      whyHere:
        "Codex's fence has network access turned off by default, so this matches what it can actually do: a package it cannot download becomes a question, not an install you find later.",
    },
  ],

  pitfalls: [
    "Following instructions written for a different Codex: the CLI, the ChatGPT app and the editor extension are three front doors onto one product, and anything from before 2025 describes the retired model.",
    "Turning off model training in ChatGPT and believing Codex is covered. It keeps its own setting.",
  ],

  whereToNext: [
    { label: "Other coding agents and assistants", categorySlug: "ai-coding-development" },
    { label: "Developer APIs and services", categorySlug: "ai-apis-developer-services" },
    { label: "Run models on your own machine", categorySlug: "local-open-source-ai" },
  ],
};
