import type { PlatformTutorialData } from "./types";

export const kiroTutorial: PlatformTutorialData = {
  slug: "kiro-getting-started",
  platformSlug: "kiro",
  title: "Getting Started with Kiro",
  tagline: "AWS's code editor that writes the plan down before it writes any code.",
  archetype: "prompts",
  lastReviewedAt: "2026-09-08",
  changelogUrl: "https://kiro.dev/changelog/",
  accessTier: "FREE",

  howItWorks:
    "You open Kiro on your computer, type what you want built in a side panel, and instead of writing code straight away it writes back a short plan you read and approve. Once you approve it, Kiro edits the files in your project itself, one step at a time, and you check each change.",

  // kiro.dev/docs/getting-started/installation/ and /first-project/, live in Chrome, read on 2026-12-20.
  firstSteps: {
    steps: [
      "Go to kiro.dev and download the installer for macOS, Windows or Linux. On Windows, Kiro's docs say most people want the User Installer.",
      "Run the installer, open Kiro and sign in with Google, GitHub or an AWS Builder ID.",
      "Import your VS Code settings if you have them, or skip that step and pick a theme.",
      "Before opening real work, open Settings, switch to the User sub-tab, choose Application, then Telemetry and Content, and untick Content Collection for Service Improvement if you do not want your code used that way.",
      "From the welcome page, open a scratch project folder. The chat pane opens by default.",
      "Click the Spec button in the chat, describe a small feature in plain words, and read the requirements Kiro writes before you let it go further.",
    ],
    sourceUrl: "https://kiro.dev/docs/getting-started/installation/",
  },

  whatItIs: [
    "Kiro is a code editor from AWS, Amazon's cloud division, with an AI **agent** (AI that takes actions on its own rather than only answering) built into it.",
    "Its distinguishing idea is that the agent writes the plan down first. Ask for a feature and Kiro produces three plain Markdown files — requirements, design, and a task list — inside a `.kiro/specs/` folder in your project. AWS calls this spec-driven development.",
    "It launched in preview in July 2025 and became generally available in November 2025, so there is no waitlist. It's built on Code OSS, the open code underneath VS Code, so a VS Code user can import their settings, themes and most add-ons the first time they open it.",
  ],

  beforeYouStart: [
    "Kiro is for people who already write code, or are actively learning to. It works on a project folder that already exists on your computer, and what it produces is code you are responsible for reading. If you want to build something with AI without that background, a browser-based tool like Lovable is a gentler place to start.",
    "Getting in is free and quick: download from kiro.dev, sign in with GitHub, Google or an AWS Builder ID, and no card is asked for.",
    "The free plan gives you a small monthly allowance of **credits** (the platform's unit of spend — each thing you make costs some). They reset at the start of each billing month, don't roll over, and can't be topped up on the free plan. A simple question can cost a fraction of a credit; running a spec task usually costs several — so the free allowance is an evening of experimenting, not a month of work. Paid plans come with much larger allowances; current prices are on its Launchpad page.",
    "Which AI does the work changes how fast that runs out. The free plan includes a Claude Sonnet model, with limits, plus several cheaper open-weight **models** (the AI \"brain\" that does the actual thinking). Kiro also comes as an extension for VS Code, a command-line version, a mobile app and a web app; its docs say the web app is not available on the free tier.",
  ],

  gettingSetUpSafely: {
    officialSource:
      "Download only from kiro.dev/downloads. A code editor gets access to everything in the project folders you open with it, so this is not the software to take from a search ad, a mirror site, or a link someone sent you.",
    body: [
      "Check there's a build for your machine: Kiro's install page lists macOS on Intel and Apple Silicon, Windows 10 and 11 on x64 or ARM64, and several Linux versions, Ubuntu 24 and later among them.",
      "Change the data setting before your first real project, not after — see below.",
      "Point it at a scratch project first. Kiro edits files itself, so let the first spec run somewhere nothing is lost if it goes wrong.",
    ],
    vendorDocsUrl: "https://kiro.dev/downloads/",
  },

  security: [
    { kind: 'text', text: "The question to settle before your first project isn't whether Kiro sees your code; it has to. It's what AWS is allowed to keep. On the free plan, and on a paid plan you signed into with GitHub, Google or an AWS Builder ID, the default is that your prompts, Kiro's replies and the code it generates may be used for service improvement, including model training. To stop it, open Settings, switch to the User sub-tab, choose Application, then Telemetry and Content, and untick Content Collection for Service Improvement. A second box there, Usage Analytics And Performance Metrics, controls usage data." },
    { kind: 'list', label: 'Before you point it at anything real', items: [
      "Paying does not exempt you by itself. Kiro's data protection page, updated 23 November 2026, says individual paid subscribers are treated like free users here unless they opt out. Only enterprise users, and people who reach Kiro through an AWS account with an Amazon Q Developer Pro subscription, are left out automatically.",
      'Agent hooks fire on their own when files are saved or created. They\'re useful, and they spend credits without you typing anything.',
    ] },
  ],

  // kiro.dev/docs/privacy-and-security/data-protection/ (Page updated: November 23, 2026), live in Chrome, read on 2026-12-20.
  privacySummary:
    `Kiro's data protection page, updated 23 November 2026, says content from free users and from individual paid subscribers may be used for service improvement, including model training, unless you opt out. That content is your questions, other inputs, and the responses and code Kiro generates. You opt out in Settings, under the User sub-tab, Application, then Telemetry and Content. Enterprise users are opted out automatically. For free and individual accounts, the page says prompts and responses are stored in AWS's US East (N. Virginia) region. It also says that for free users, opting out does not stop inputs being stored for abuse detection.`,

  // kiro.dev/pricing/ (plan cards and Common Questions) and kiro.dev/docs/web/setup/, live in Chrome, read on 2026-12-20.
  planAdvice:
    `Start on Kiro Free: it needs no card, and its monthly credits are enough to try a spec or two. Paid plans for one person are Pro, Pro+, Pro Max and Power, each with a larger monthly credit allowance and the option to buy add-on credits. Kiro's pricing page says the first upgrade to Pro comes with the rest of that month free and a batch of trial credits, so Pro is the natural next step if the free allowance keeps running out. The web app needs Pro or higher. Paying does not change the data default, so opt out yourself on any individual plan.`,

  triad: {
    bestAt: [
      "Turning a vague feature idea into a written plan you can argue with before any code exists",
      "Working through a multi-step change one approved task at a time",
      "Coming back to a project later — the spec files are ordinary Markdown left in your folder, so the reasoning is still there",
    ],
    okayAt: [
      "Small one-line edits — you can chat to it without a spec, but the ceremony is the point of the tool, and a plain chat assistant is faster for a typo",
      "Large existing codebases — it will take them on, but the review burden scales with everything it touches",
    ],
    avoid: [
      "Assuming privacy is the default. Content collection is on unless you turn it off, and paying as an individual does not switch it off for you.",
      "Treating the approval gates as a safety net you can't lose. Quick Spec generates requirements, design and tasks in one go with no review step between them, and it sits one click from the normal flow.",
    ],
  },

  starterActions: [
    {
      title: "Your first spec",
      prompt:
        "Create a spec for a small to-do list app I can run from my own machine: add a task, list tasks, mark one done, saved to a local file. Stop after the requirements and wait for me to approve them.",
      whyHere:
        "The \"stop and wait\" is the mechanism, not politeness — Kiro writes `requirements.md`, `design.md` and `tasks.md` into `.kiro/specs/` and pauses between each, so you rewrite the plan while it still costs a credit instead of a whole implementation.",
      tweak: "Swap in a feature for a project you already have open.",
    },
    {
      title: "Set the model before you spend anything",
      whatItDoes:
        "In the chat panel's model picker, move off the default Auto to one of the cheap open-weight options for routine work.",
      whyHere:
        "Kiro gives every model a credit multiplier, listed on its Available models page, and the gap between the cheapest and the dearest is large. On the free plan's small allowance the picker, not the prompt, is what decides how long you last.",
    },
    {
      title: "Write your conventions down once",
      prompt:
        "Read this project and generate steering files for it — product, tech and structure — then show me what you inferred so I can correct it.",
      whyHere:
        "Kiro keeps these as three separate files — `product.md`, `tech.md`, `structure.md` — in `.kiro/steering/`, and you can keep a global set in `~/.kiro/steering/` that applies to every project, so a correction you make once outlives the chat you made it in.",
      tweak: "Correct the generated files by hand; they're plain Markdown.",
    },
    {
      title: "Give it a check that runs on its own work",
      prompt:
        "Add a hook that runs my linter whenever you save a TypeScript file, then tell me what it caught.",
      whyHere:
        "Kiro's file hooks fire on the agent's saves rather than yours, so the check lands on machine-written code.",
    },
  ],

  pitfalls: [
    "The free credits go faster than you'd expect. Spec refinement, task execution and hook runs all come out of the same monthly pool, and they don't carry over.",
    "Approving a task list is not reading the code. The plan can be right and the implementation still wrong.",
    "The desktop app is a whole editor, not a plugin. Kiro now also offers an extension for VS Code if you would rather not switch; if you do switch, the editor can import your VS Code settings.",
    "The docs carry older names in places: the data protection page still has a note about Amazon Q Developer Pro subscriptions, a name from before today's plan list. Check anything you're relying on inside the app.",
  ],

  whereToNext: [
    { label: 'AI coding tools', categorySlug: 'ai-coding-development' },
    { label: 'APIs and developer services', categorySlug: 'ai-apis-developer-services' },
    { label: 'Run AI on your own machine', categorySlug: 'local-open-source-ai' },
  ],
};
