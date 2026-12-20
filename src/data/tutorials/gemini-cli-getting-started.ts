import type { PlatformTutorialData } from "./types";

export const geminiCliTutorial: PlatformTutorialData = {
  slug: "gemini-cli-getting-started",
  platformSlug: "gemini-cli",
  title: "Getting Started with Gemini CLI",
  tagline:
    "Google's terminal coding agent — still shipping, but since June 2026 it no longer opens to a free Google account.",
  archetype: "prompts",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://geminicli.com/docs/changelogs/",
  accessTier: "FREE",

  howItWorks:
    "You open a text window on your computer, start it inside a project folder, and type what you want in plain English. It reads the files itself, proposes edits, runs commands to check its work, and asks before changing anything. You read what it did and say what to fix.",

  // geminicli.com/docs/get-started/installation/ and /authentication/ (banner: replaced by Antigravity CLI on June 18th, 2026), live in Chrome, read on 2026-12-20.
  firstSteps: {
    steps: [
      "Check what you hold before you install: a Gemini API key with billing switched on, Vertex AI access through a Google Cloud project, or a Gemini Code Assist Standard or Enterprise licence from an organisation. If you have none of these, install Antigravity CLI instead.",
      "Check your computer. Google's install page asks for Node.js 20 or later and a recent macOS, Windows or Ubuntu.",
      "Install it with npm install -g @google/gemini-cli, or with Homebrew on macOS or Linux.",
      "Open a terminal in a project folder and type gemini.",
      "When it asks how to sign in, choose the route you hold, such as Use Gemini API Key. The Sign in with Google option the docs still recommend is the one Google's banner says no longer serves unpaid and Google One accounts.",
    ],
    sourceUrl: "https://geminicli.com/docs/get-started/installation/",
  },

  whatItIs: [
    "Gemini CLI is Google's coding **agent** — AI that takes actions on its own rather than only answering — driven from a **terminal**, the text window where you type instructions instead of clicking. It works on a whole project at once, not one file.",
    "Since 18 June 2026 it no longer serves free personal Google accounts, or Google AI Pro and Ultra subscribers. Google moved individuals to a separate tool, Antigravity CLI, which is where a beginner should now start.",
    "The software is alive: the code is public and releases ship most weeks. It just answers only to a paid Gemini **API key** — a password that identifies your app and spends your money — to Google Cloud's Vertex AI, or to an organisation's Gemini Code Assist Standard or Enterprise licence.",
  ],

  beforeYouStart: [
    "Settle access before you install. A personal Google account no longer works; the live routes are a paid Gemini API key, a Google Cloud project using Vertex AI, or a Gemini Code Assist Standard or Enterprise licence bought per seat by an organisation. Without one it installs fine and then refuses to answer.",
    "There is no monthly price for an individual — a paid key bills you for what you use, so a heavy week has no ceiling until you set a budget yourself.",
    "Expect Google's documentation to lag Google's product: the quota page still lists a free daily allowance, and the sign-in page still recommends a personal account. The banner above them is current; the pages beneath are not.",
    "You need code on your own disk and enough comfort with a terminal to install a package. If not yet, Google's Gemini assistant in a browser writes and explains code with nothing to install.",
  ],

  gettingSetUpSafely: {
    officialSource: "Google's official Gemini CLI documentation",
    body: [
      "Install from Google's own listing only — `npx @google/gemini-cli`, a global `npm install -g @google/gemini-cli`, or `brew install gemini-cli`. Lookalikes exist and third-party instructions run a version behind.",
      "Keep it to one project folder whose changes are tracked. It edits real files and runs real programs.",
    ],
    vendorDocsUrl: "https://geminicli.com/docs/",
  },

  security: [
    {
      kind: "text",
      text: "Nothing runs on your own hardware. Every request leaves your machine for Google's models, so a codebase you are barred from sharing is barred from this too.",
    },
    {
      kind: "list",
      label: "Which door you came in decides your data terms",
      items: [
        "On a paid Gemini API key, Google's terms say it does not use your prompts or responses to improve its products. The Gemini API's unpaid terms say the opposite, and that human reviewers may read them — so confirm billing is switched on for your key before you point it at real code.",
        "It also sends usage statistics by default — which tools ran, which model, how long, though Google states not the content of your prompts. One setting turns that off: `privacy.usageStatisticsEnabled: false` in `~/.gemini/settings.json`.",
      ],
    },
  ],

  // geminicli.com/docs/resources/tos-privacy/ live in Chrome, read on 2026-12-20. Gemini API terms at ai.google.dev/gemini-api/terms could not be opened live (redirects to AI Studio); read as a stored copy, page dated 2026-04-28.
  privacySummary:
    `Nothing runs on your own machine: every request goes to Google. Which terms apply depends on how you sign in, and Google's Gemini CLI terms page lists them route by route. With a Gemini API key, the Gemini API terms say Google does not use prompts or responses from paid services to improve its products, while on unpaid services it does, and human reviewers may read them. Through Vertex AI or a Code Assist Standard or Enterprise licence, Google Cloud's terms and privacy notice apply. Separately, the CLI sends usage statistics to Google unless you opt out in its settings.`,

  // geminicli.com/docs/resources/quota-and-pricing/ and the banner on geminicli.com/docs, live in Chrome, read on 2026-12-20.
  planAdvice:
    `There is no plan for one person to pick here. Google's banner on the Gemini CLI docs says unpaid and Google One users were moved to Antigravity CLI on 18 June 2026, so a beginner should start there. Gemini CLI makes sense only if you already pay Google another way: a Gemini API key with billing on, which charges for what you use with no monthly ceiling until you set a budget, or a Code Assist Standard or Enterprise licence your organisation bought. If you use a paid key, set that budget before your first long session.`,

  triad: {
    bestAt: [
      "Reading a project you did not write and explaining how it fits together",
      "Changes that touch several files and must stay consistent",
      "Working from a picture — app-from-an-image-or-PDF is Google's own headline claim",
    ],
    okayAt: [
      "Costing what you expect, since the bill tracks how long a session stays open, not the size of the task",
      "Being learnable from what is written about it, since most guides predate the June change",
    ],
    avoid: [
      "Its own setup pages, which still recommend the sign-in Google switched off in June",
      "Depending on a free Google developer tier; this one ended a month after it was announced",
    ],
  },

  starterActions: [
    {
      title: "Work out which door is open to you, before you install",
      whatItDoes:
        "Checks whether you hold a Gemini API key with billing switched on, Vertex AI access through a Google Cloud project, or a Gemini Code Assist Standard or Enterprise licence; if none of those, installs Antigravity CLI instead.",
      whyHere:
        "Claude Code's entry check is one question — is your plan paid. Here the sign-in Google's own docs recommend is still there and still fails, so the only check that holds is what you own: a key with billing on, Vertex AI access, or a Code Assist licence. If it is neither, Antigravity CLI is where Google now sends you.",
    },
    {
      title: "Hand it a picture instead of a description",
      prompt:
        "@mockup.png Build a single plain HTML and CSS page matching this layout, then list the three things you had to guess.",
      whyHere:
        "The `@` prefix pastes a file straight into the prompt with no upload step, and app-from-an-image is the line Google leads with — not where Claude Code or Cursor put their emphasis.",
    },
    {
      title: "Write a `GEMINI.md` in the project root",
      prompt:
        "Read this project and draft a GEMINI.md: what it is, how to run its tests, the conventions you can infer, and three things never to change without asking me.",
      whyHere:
        "Context files load in a hierarchy — home folder, then workspace, then more as it touches directories — so a project file applies every session, and the filename setting takes a list, so a conventions file you already have can be reused.",
      tweak: "Keep it short. Every session pays for it whether it needs it or not.",
    },
  ],

  pitfalls: [
    "Nearly every Gemini CLI guide online opens with the free personal-account login it no longer has.",
    "A Google AI Pro or Ultra subscription does not cover it — it did until 18 June 2026, and the CLI simply stopped answering it.",
  ],

  whereToNext: [
    { label: "Antigravity CLI, Google's free route for individuals", href: "/platform/antigravity-cli" },
    { label: "Other AI coding tools", categorySlug: "ai-coding-development" },
    { label: "Google's assistant in a browser", categorySlug: "text-conversational-ai" },
    { label: "Build with an API directly", categorySlug: "ai-apis-developer-services" },
  ],
};
