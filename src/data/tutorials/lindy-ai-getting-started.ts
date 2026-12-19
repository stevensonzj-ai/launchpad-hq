import type { PlatformTutorialData } from "./types";

export const lindyAiTutorial: PlatformTutorialData = {
  slug: "lindy-ai-getting-started",
  platformSlug: "lindy-ai",
  title: "Getting Started with Lindy",
  tagline:
    "Give it your inbox and calendar, and it handles the admin around them — on a schedule, without being asked.",
  archetype: "recipes",
  lastReviewedAt: "2026-10-14",
  changelogUrl: "https://www.lindy.ai/changelog",
  accessTier: "PREMIUM",

  howItWorks:
    "You message Lindy the way you'd message a colleague and it comes back with the work done. For jobs you want repeated, you describe one in a box in plain English, and Lindy runs it on a schedule or on a **trigger** (the \"when\" — the event that starts an automation).",

  // docs.lindy.ai/start-here/quickstart (stored copy 2026-12-18) read on 2026-12-19.
  firstSteps: {
    steps: [
      "Open the Lindy web app at chat.lindy.ai and sign up. Lindy's pricing page says the free credits need no card.",
      "Open Integrations and connect the tools you want Lindy to work with.",
      "Open Home, then pick a suggestion or describe the job in plain words.",
      "Review the result. Ask for changes, or ask Lindy to make it a routine.",
      "Add Slack, text messages or email and calendar later if you want them. The quickstart treats them as optional.",
    ],
    sourceUrl: "https://docs.lindy.ai/start-here/quickstart",
  },

  whatItIs: [
    "Lindy sells itself as an AI employee rather than an automation builder. Its own documentation opens: \"Lindy is an AI employee. It lives in your Slack, connects to your tools, and comes back with the work done.\" You give it standing access to your mailbox and calendar, and it works from those continuously rather than from one form submission at a time.",
    "The work it is built around is the admin layer of a job: labelling and archiving incoming mail, drafting replies in your phrasing, joining Meet, Zoom and Teams calls to record and write them up, prepping you before a meeting, chasing emails that got no reply, and scheduling. Those ship as built-in routines you switch on, not as flows you assemble.",
    "It also takes one-off requests — \"what's on my calendar today\", \"draft a reply to this one\" — and Lindy's docs say it connects to 1,000+ other tools through a sign-in or an access key, so a routine can reach into Notion, HubSpot or Linear as well as your inbox.",
    "Worth knowing before you go looking for help: Lindy used to be a visual builder where you wired steps together on a canvas, and most of the tutorial material still online describes that product. The company has since replaced it with this teammate model — its founder announced the change publicly as retiring the word \"agent\" — and the current documentation no longer covers the old builder.",
  ],

  beforeYouStart: [
    "**There is no ongoing free plan.** You start with free credits that last 7 days, no credit card. After that, Team is billed monthly for every active user, with a pooled credit allowance, and you can buy top-ups when it runs low. Direct signups are billed right away; a 7-day seat trial still applies to teammates who join through Slack.",
    "Setup starts by connecting your Google or Microsoft account so Lindy can, in its own words, \"run your inbox, prep and take notes on meetings, and handle scheduling.\" That is your live mailbox and your live calendar, not a copy. If the account belongs to an employer, expect a second obstacle: Google lets Workspace administrators decide which third-party apps may reach Workspace data, so on a locked-down work account the connection can be refused until an admin allows it. Lindy publishes nothing about this either way, so check with whoever runs your email before you plan around it.",
    "Usage is metered in **credits** (the platform's unit of spend — each thing you make costs some). Lindy's pricing page shows everyday asks costing the fewest credits, research-grade work more, and big builds the most. Credits pool across everyone on the workspace and do not roll over. Run out and, per the same FAQ, \"Lindy pauses credit-using actions until your credits reset\" — nothing breaks and you are not billed extra.",
    "You do not need Slack to start. Lindy's quickstart begins in the web app: connect your tools under Integrations, then describe a job on Home. Slack, text messages and email and calendar are optional extras. If you do add Slack, installing the Lindy app there is normally an administrator's job.",
  ],

  security: [
    {
      kind: "text",
      text: "Lindy draws its safety line at the edge of your account, not at the edge of your inbox. Its pricing FAQ answers the question \"Will Lindy do anything without my approval?\" with \"No. Anything with outside impact waits for approval such as sending an email, updating a ticket, posting to another channel, publishing a doc.\" But read what it covers. Work inside your own mailbox is not outside impact: the built-in email labelling routine, in Lindy's own description, \"reads every incoming email and labels it, archiving what you don't need to see and keeping what matters visible,\" and it does that on its own once switched on. Nothing you did not approve leaves your account; a fair amount happens inside it.",
    },
    {
      kind: "list",
      label: "Four things worth settling before you connect a mailbox:",
      items: [
        "**Decide whose mail this really is.** If your inbox carries other people's confidential correspondence, that is the fact to weigh, and it is a different question from whether you trust the drafts it writes.",
        "**Treat archiving as the setting to watch.** A label is visible and reversible; archiving moves mail out of your inbox before you have seen it.",
        "**Read the privacy notice, not only the security page.** Lindy's security page says your data is \"never sold, never shared, never used to train models\" and lists an independent **SOC 2** Type II audit (an audit of how a company handles customer data) alongside GDPR and HIPAA. Its privacy notice, last updated 28 September 2026, commits that Google-sourced data will not be used \"for any artificial intelligence model training or evaluation purposes.\"",
        "**Know both ways to revoke.** Lindy stores connection secrets write-only — its docs say \"You cannot read the value back: not in the app, not through the API, not by asking Lindy\" — and offers a Revoke action. Access granted through a Google or Microsoft sign-in can also be withdrawn from that account's own security settings, which is the end that still works if you lose access to Lindy.",
      ],
    },
  ],

  // lindy.ai/privacy (last updated 2026-09-28), lindy.ai/terms-of-service (last updated 2026-11-03) and lindy.ai/pricing FAQ, read live in Chrome, and docs security page read on 2026-12-19.
  privacySummary:
    `Lindy's pricing FAQ says your data is encrypted and never sold, and its security docs say it is not used to train models. Its privacy notice, last updated 28 September 2026, says data from Google APIs is not used for AI model training or evaluation, and that your personal information is never used to train a generative AI product. It keeps your information as long as needed for the purposes in the notice. The same FAQ says anything with outside impact, such as sending an email, waits for your approval, while work inside your own mailbox, such as labelling and archiving, runs on its own once switched on. The notice and the terms say Lindy is for people aged 18 and over.`,

  // lindy.ai/pricing FAQ, read live in Chrome, and docs.lindy.ai pricing page (stored copy 2026-12-19) read on 2026-12-19.
  planAdvice:
    `The plans are Free, Team and Enterprise. Free is a short trial: Lindy's pricing page says the free credits last seven days and need no card. After that, Team is a monthly subscription where everyone who uses Lindy takes a seat and the credits are pooled. Monthly credits do not roll over. When they run out, credit-using actions pause until the next cycle, and an admin can top up. Lindy's terms, last updated 3 November 2026, say all purchases are non-refundable, so use the free week on real work before you pay.`,

  triad: {
    bestAt: [
      "The recurring admin around email and meetings, which is what the built-in routines cover.",
      "Turning a standing instruction into a scheduled job you describe once in ordinary English.",
      "Work you want done on your own accounts rather than passed between two other services.",
    ],
    okayAt: [
      "Precise, branching logic. Routines are described rather than drawn, so when the outcome is wrong you rewrite a sentence rather than inspect a step. Make and n8n show you exactly what each step received and emitted.",
      "Working alone. Everything is priced and documented around a shared Slack workspace. One person on their own still works; nothing about the design is aimed at it.",
    ],
    avoid: [
      "Paying just to have a look. Lindy's terms, last updated 3 November 2026, make all purchases non-refundable, so the minimum cost of deciding it is not for you is a full month's seat. Use the free credits first.",
      "Following older tutorials. Most guides and videos online describe the old canvas builder, so check Lindy's own What's new page for how the product works today.",
    ],
  },

  starterActions: [
    {
      title: "Let it sort one morning's mail",
      whatItDoes:
        "When a new email arrives → then Lindy labels it, and archives anything you have told it you do not need to see.",
      whyHere:
        "This is the built-in routine that makes the product's boundary concrete: a Zapier or n8n flow fires only on the messages a rule matched, and structurally cannot work from the whole stream. Lindy's docs also note it does nothing at all until you have created at least one label.",
      tweak:
        "Start with tagging only. Add archiving to a label once a week of its choices has looked right.",
    },
    {
      title: "Describe a morning brief and let it run",
      prompt:
        "Every weekday at 8am, summarise the emails I haven't replied to in three days and the meetings on my calendar today, and send me the list.",
      whyHere:
        "Lindy's Routines page carries a \"Describe your routine\" box that takes a sentence like this one and derives the schedule, the accounts and the output from it. On Zapier or n8n the same brief is a flow you assemble and a set of fields you map before it will run once.",
      tweak:
        "Change the three days to one and see how much noise that adds before you settle on a number.",
    },
    {
      title: "Send it to a meeting you are in",
      whatItDoes:
        "When a call starts on your calendar → then Lindy joins the Meet, Zoom or Teams call, records it, and files the notes where you can search them.",
      whyHere:
        "Lindy is present in the call itself. Zapier and n8n have no seat in a meeting; the most either can do is move a transcript some other product already made, which means paying for that product too.",
      tweak:
        "Tell the people on the call before the first one — a recorder arriving unannounced is its own problem.",
    },
    {
      title: "Chase the emails that went quiet",
      whatItDoes:
        "When something you sent gets no reply inside a window you choose → then a follow-up appears in your drafts.",
      whyHere:
        "The window is a setting with fixed choices — Lindy's docs list 1, 2, 3, 5 and 7 days — and the bump stops in your drafts folder rather than going out. On Zapier or n8n, detecting \"no reply\" is logic you have to build yourself, and once built it sends unattended.",
      tweak:
        "Read the first few before sending. The phrasing is learned from your own sent mail and takes a while to sound like you.",
    },
    {
      title: "Write down how you want something done",
      prompt:
        "When I ask for my weekly update, pull the numbers from the dashboard, lead with the top three changes, and keep it under a page.",
      whyHere:
        "This is a Skill, and Lindy's docs say the description is \"how Lindy decides when the skill applies\" — so the tool chooses whether to use it. Nothing on Zapier or n8n decides whether to run: a flow fires when its trigger matches, every time, or it does not fire at all.",
      tweak:
        "Name the thing you always have to correct. That is the instruction worth writing down first.",
    },
  ],

  pitfalls: [
    "**The seat is the unit, and mentioning Lindy creates one.** Per Lindy's own FAQ, anyone who uses it takes a seat, including someone who @mentions it in Slack. In a shared channel, a curious colleague adds to the bill.",
    "**One person's big job is everyone's.** The ceiling you are working against is the whole workspace's, so agree who runs the expensive things before anyone runs one.",
    "**Switching a routine on is not the same as configuring it.** Labelling needs a label; the follow-up routine needs a window. A routine that is on and idle looks identical to one that is working.",
    "**It learns from your edits, so early corrections stick.** Lindy's docs say it picks up on the changes you make to drafts over time. Fixing a draft carelessly teaches it the careless version.",
  ],

  whereToNext: [
    { label: "Workflow & Automation", categorySlug: "workflow-automation" },
    { label: "Meetings & Notes", categorySlug: "meetings-notes" },
    { label: "AI Plugins for Business Software", categorySlug: "ai-plugins-business-software" },
  ],
};
