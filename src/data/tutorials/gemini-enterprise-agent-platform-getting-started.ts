import type { PlatformTutorialData } from "./types";

export const geminiEnterpriseAgentPlatformTutorial: PlatformTutorialData = {
  slug: "gemini-enterprise-agent-platform-getting-started",
  platformSlug: "gemini-enterprise-agent-platform",
  title: "Getting Started with Gemini Enterprise Agent Platform (formerly Vertex AI)",
  tagline:
    "Google Cloud's platform for building with AI rather than chatting with it — the new name for Vertex AI, and free to try for 90 days without a card for eligible new users with a @gmail.com account.",
  archetype: "pick-and-setup",
  lastReviewedAt: "2026-10-29",
  changelogUrl:
    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
  accessTier: "FREE",

  howItWorks:
    "You sign in with your Google account, pick a model (the AI \"brain\" that does the actual thinking) from a list in your browser, type an instruction, and read the reply in the same window. You change a setting, try again, and when you like the result you copy code that calls that model from your own program.",

  // Google Cloud docs: express mode overview (stored copy dated 2026-12-17) and the Studio in express mode tutorial read on 2026-12-18.
  firstSteps: {
    steps: [
      "Sign up for express mode with a Google account. Google's overview says eligible new users with an @gmail.com account can try it at no cost for up to 90 days, with no billing details.",
      "In the Google Cloud console, go to the Studio page.",
      "Click Gallery, then Text, and open a sample card to see a ready-made prompt run.",
      "To write your own, click New, then Chat. Type how the assistant should behave in the System instructions field.",
      "Type a message in the Prompt field and submit it.",
    ],
    sourceUrl: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/studio-express-mode-quickstart",
  },

  whatItIs: [
    "Gemini Enterprise Agent Platform — Vertex AI until April 2026 — is where Google Cloud lets you build with AI instead of only talking to it: a workspace in your browser, plus the plumbing to call the same models from your own software. \"Agent\" means AI that takes actions on its own rather than only answering. Google's own pages now shorten it to \"Agent Platform\" or, on the product page, \"Gemini platform\", and the old name is still everywhere.",
    "It is built for people making software or wiring AI into a company's systems. If you mainly want to ask an AI questions, the Gemini app or Google AI Studio gets you there in a minute.",
  ],

  beforeYouStart: [
    "**The name changed and the internet has not caught up.** Google's release notes for 22 April 2026 say \"Vertex AI is now part of Gemini Enterprise Agent Platform\", with a table mapping each old name to its new one (Vertex AI Studio became Agent Studio, for example). Old links to the Vertex AI product page now land on the new one. Guides you find elsewhere — and some of Google's own pages — still say Vertex AI, and usually still describe the right thing.",
    "There is a free way in that most write-ups skip: express mode signs you up with nothing but a Google account. Google's overview, read on 18 December 2026, limits the no-cost offer to eligible new users with an @gmail.com account. Google's product page sums it up as \"Free for 90 days, no credit card needed\", within set usage limits. A window, not an ongoing free plan.",
    "The better-known offer wants a card: a Welcome credit across a 90-day trial, spendable on all of Google Cloud, so anything else you leave running draws down the same pot. After both windows close it is metered by the amount of text going in and coming back, with no permanent free allowance.",
  ],

  security: [
    {
      kind: "text",
      text: "The reason a company picks this over the free consumer tools is in the documentation: Google's data governance page says it \"won't use your data to train ... models without your prior permission or instruction.\" Google's own free developer tier says the opposite — there, content is \"used to improve our products.\"",
    },
    {
      kind: "list",
      label: "Two things to know before you send anything real:",
      items: [
        "An **API key** (a password that identifies your app, and that spends your money) is the one secret here. Anyone holding it can bill your project.",
        "Letting the model check Google Search or Google Maps before it answers is the exception to that promise. Google's zero data retention page, read on 18 December 2026, says Search grounding stores the search queries drawn from your prompt for up to three days, and Maps grounding stores your prompt and the answer for 30 days, with no way to turn either off.",
      ],
    },
  ],

  // Google Cloud docs: zero data retention page (page dated 2026-12-17, stored copy of 2026-12-18) read on 2026-12-18.
  privacySummary:
    `Google's docs say it won't use your data to train or fine-tune models without your permission or instruction. By default its Gemini models keep a short-lived copy of what you send to speed up replies, deleted within 24 hours, and Google may log prompts to check for abuse. Letting the model check Google Search or Google Maps stores some data for longer, and that cannot be switched off.`,

  // Google Cloud docs: express mode overview (stored copy dated 2026-12-17) read on 2026-12-18.
  planAdvice:
    `Start in express mode. Google's overview says eligible new users with a @gmail.com Google account need no billing details and that it lasts up to 90 days within set limits, and that you lose access after that unless you turn on Cloud Billing. Google labels express mode a preview. Turn on billing only when you have something that needs it, and set a budget alert first.`,

  triad: {
    bestAt: [
      "Reaching many companies' models from one account — Model Garden advertises 200+, from Google's own Gemini to Meta's Llama and Anthropic's Claude",
      "Letting a model check Google Search before it answers, with a monthly allowance of checks at no charge",
      "Keeping company data out of model training, stated in writing rather than implied",
    ],
    okayAt: [
      "Being somewhere to simply talk to Gemini — it works, but you set up a cloud project to get there",
      "Guiding a newcomer — the documentation is written for engineers, and it is currently mid-rename",
    ],
    avoid: [
      "Parking anything you want to keep in an express mode project — Google's own FAQ says that without billing, access ends after 90 days and \"30 days after that, your data will be marked for deletion\"",
      "Trusting any one Google page on naming — the documentation says Gemini Enterprise Agent Platform, the product page says \"Gemini platform\", and some pages, including the data governance page, still say \"Vertex AI\"",
      "Assuming what you learned on Google AI Studio carries over — separate product, different data terms",
    ],
  },

  starterActions: [
    {
      title: "Sign up in express mode before you set up a billing account",
      whatItDoes:
        "Signs in with an eligible new @gmail.com Google account and chooses express mode, which skips the billing setup for 90 days.",
      whyHere:
        "Google's FAQ states that no payment information is required to try express mode for 90 days, and the overview limits that offer to eligible new users with a @gmail.com Google account. Amazon Bedrock, the closest equivalent, has no such door — an AWS account with a payment method comes first. It also leaves the trial credit unspent until you need it.",
      tweak:
        "Write down the date. Express projects stop at 90 days; deletion follows 30 days later.",
    },
    {
      title: "Ask about something that happened this week, with Search checking behind it",
      whatItDoes:
        "Turns on the setting that lets the model check Google Search, then asks it about an event from the past few days and reads the sources it returns.",
      whyHere:
        "Google is selling the one asset its rivals cannot license: the pricing page currently includes a monthly allowance of such checks at no charge, then bills for the rest. Azure AI Foundry can check Bing, not Google Search.",
      tweak:
        "Ask again with the check switched off. The gap between the answers is what you pay for.",
    },
    {
      title: "Send one instruction to a Google model and to a non-Google one",
      whatItDoes:
        "Opens Model Garden, picks a Gemini model and an Anthropic or Meta one, and sends each the same instruction from the same project.",
      whyHere:
        "Model Garden puts Anthropic's and Meta's models under the same project, terms and invoice as Google's own, so the comparison costs no second signup and no second vendor relationship. Google AI Studio, the free door most beginners find first, serves Google's models only.",
      tweak:
        "Use something with a right answer — differences show up most clearly when one model is wrong.",
    },
  ],

  pitfalls: [
    "Enabling billing without setting a budget alert. Charges land on the whole project's Google Cloud bill, mixed in with storage and computing, not on a standalone AI invoice with a prepaid balance.",
    "Expecting express mode to cover everything. Some services are capped to small usage limits there, and some need a billing account before you can deploy.",
  ],

  whereToNext: [
    { label: "AI APIs & Developer Services", categorySlug: "ai-apis-developer-services" },
    { label: "AI Coding & Development", categorySlug: "ai-coding-development" },
    { label: "Text & Conversational AI", categorySlug: "text-conversational-ai" },
  ],
};
