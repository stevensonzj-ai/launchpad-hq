import type { PlatformTutorialData } from "./types";

export const microsoftPowerAutomateTutorial: PlatformTutorialData = {
  slug: "microsoft-power-automate-getting-started",
  platformSlug: "microsoft-power-automate",
  title: "Getting Started with Microsoft Power Automate",
  tagline: "Microsoft's automation tool — already inside the licence your employer bought.",
  archetype: "recipes",
  lastReviewedAt: "2026-10-29",
  changelogUrl: "https://learn.microsoft.com/en-us/power-platform/important-changes-coming",
  accessTier: "FREE",

  howItWorks:
    "You sign in at make.powerautomate.com and open the flow designer. You choose a **trigger** — the \"when\", the event that starts an automation — then add the steps that should follow, picking each from a menu and filling in its boxes. Nothing runs until you test it with real data and switch it on.",

  // learn.microsoft.com/en-us/power-automate/getting-started (last updated 2026-09-16), read live in Chrome, read on 2026-12-19.
  firstSteps: {
    steps: [
      "Sign in at make.powerautomate.com with a work or school Microsoft account.",
      "Check you are in the right environment before you build. Microsoft says flows cannot easily be moved between environments.",
      "In the left navigation pane, select Templates to search ready-made flows, or Create to start from a template or build your own.",
      "Sign in to each app the flow connects to when it asks.",
      "Open My flows to view or edit the flow, and test it on real data before you leave it on.",
    ],
    sourceUrl: "https://learn.microsoft.com/en-us/power-automate/getting-started",
  },

  whatItIs: [
    "Power Automate is Microsoft's tool for making the apps at work hand things to each other without you in the middle. It watches for something — an email arriving, a form being submitted, a file landing in a folder — and then does the next thing itself.",
    "What separates it from the other automation platforms is where it comes from: it is part of Microsoft 365, so for a great many office workers it is already paid for and already sitting in the app launcher next to Outlook and Teams, rather than being something you go out and buy.",
    "It is strongest on Microsoft's own apps and reaches everything else through **connectors** — Microsoft's ready-made links to other services, published as a catalogue that currently runs to well over a thousand entries. For the programs that have no connector at all, a separate Windows-only companion app drives ordinary desktop software by recording and replaying what you click.",
  ],

  beforeYouStart: [
    "**What decides whether you can use Power Automate is your email address, not your experience.** Microsoft ended support for personal Microsoft accounts here on 26 July 2025: after that date accounts like gmail.com and outlook.com cannot sign into the Power Automate portal or create, edit or manage flows, and Microsoft's notice says the cloud flows attached to those accounts were deleted. A work or school Microsoft account is the way in; if you do not have one, Zapier and Make in this same category both take a personal address on day one.",
    "If your employer gives you Microsoft 365, a first automation usually costs nothing extra. Those licences carry limited Power Automate rights: flows built on Microsoft's \"standard\" connectors — Outlook, SharePoint, Teams, OneDrive for Business, Excel Online, Forms, Approvals — metered by a daily per-user action limit. The paywall begins at the connector list, not at the number of flows. Salesforce, SQL Server, Jira, DocuSign, Amazon S3 and a plain web request are all classed premium, and reaching any of them needs Power Automate Premium, a per-user licence priced by the month but billed yearly. Microsoft's own note on its listed price is that it is \"for marketing purposes only\" and varies by country and agreement, so check what your organisation would actually pay.",
    "Two things your IT administrator controls, and neither is visible until you hit it. Administrators set data policies that decide which connectors may be used, and Microsoft's documentation says that when a policy changes a background job scans active flows and suspends the ones that violate it — an automation that worked yesterday can be stopped without you touching it. Separately, if your organisation runs in Europe, Canada or most regions outside the US, UK, Australia and India, the Copilot box that drafts a flow from a sentence only appears once an admin has switched on data movement for generative AI features.",
    "The desktop recorder is a separate download and a separate world. Microsoft's requirements page lists Windows 10, Windows 11 and Windows Server 2016-2025, rules out machines with ARM processors, and offers no macOS or Linux version. On Windows Home editions you can build and run recordings on your own machine but cannot trigger them from the cloud, and work or school accounts need a Dataverse database provisioned in their default environment before desktop flows can be created at all — an administrator's job, not yours, and worth asking about before you install anything.",
  ],

  security: [
    {
      kind: "text",
      text: "Most automation tools answer only to you. Power Automate answers to your employer as well: a flow you build on a work account lives inside your organisation's Microsoft account, alongside its Outlook and Teams, where IT administrators can see it and set the rules it runs under. Build accordingly.",
    },
    {
      kind: "list",
      label: "What that means in practice:",
      items: [
        "**A flow runs as you.** The connections it uses carry your work identity, so anything it sends, files, deletes or shares is attributed to you and can reach whatever you can reach. Point a new flow at a test folder and a test mailbox and watch one real run before you aim it at anything shared.",
        "**What you type into the Copilot box is handled under Microsoft's own terms, not a general AI policy.** Microsoft's published position, as of September 2026, is that prompts and responses stay within its cloud and are not used to train its AI models unless your organisation opts in to sharing them.",
        "**Don't bridge your personal accounts into a work flow.** A private Gmail or Dropbox connected from a work automation becomes a permanent two-way route between your own accounts and your employer's systems, and it is your work account that will be audited.",
      ],
    },
  ],

  // learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy, read live in Chrome, read on 2026-12-19.
  privacySummary:
    `A flow you build on a work account lives inside your organisation's Microsoft tenant, where administrators can see it and set its rules. Microsoft's Copilot data FAQ for Power Platform says Microsoft does not use your customer data to train Copilot or its AI features unless you give consent. It also says Microsoft's AI models are not trained on your tenant data or your prompts unless your tenant admin has opted in to sharing data. Copilot follows your existing permissions, so its answers are based only on data you can already access.`,

  // microsoft.com/en-us/power-platform/products/power-automate/pricing, read live in Chrome, read on 2026-12-19.
  planAdvice:
    `If your employer gives you Microsoft 365, start with what that licence already includes and build on the standard connectors. Microsoft's pricing page lists a Power Automate free trial that lasts 30 days, Power Automate Premium for each user, and Power Automate Process and Hosted Process for unattended automation. The paid plans are marked as paid yearly. You need Premium only when a flow needs a premium connector or desktop flows. Your organisation buys it, so ask IT before you plan around it.`,

  triad: {
    bestAt: [
      "Joining up the Microsoft apps your workplace already runs — Outlook, SharePoint, Teams, OneDrive, Excel, Forms — without buying anything new.",
      "Approvals: sending a request out and holding the rest of the flow until someone answers, with the request arriving in Teams or Outlook where your colleagues already are.",
      "Driving old Windows software that has no web connection at all, by recording what you click and replaying it.",
    ],
    okayAt: [
      "Anything outside Microsoft's own apps. The connectors exist, but the ones people ask for first are classed premium.",
      "Being picked up quickly. The designer is click-through, but the first time a flow needs a condition, a loop or a date in a different format you are writing expressions in a formula language, and the page you land on assumes you already know it.",
    ],
    avoid: [
      "Treating the connector catalogue as the entitlement list. A connector's presence on Microsoft's published list tells you it exists, not that your licence may trigger it — that answer lives in the licensing plan table, and the two documents read very differently.",
      "Building your one critical automation around the mobile app. Microsoft deprecated the Power Automate app for iOS and Android effective 31 August 2026 and removed it from both stores; push notifications sent by flows and the home-screen \"run a flow\" widget stopped working with it.",
      "Planning to hand a flow to a colleague if you are on the standalone Power Automate Free licence rather than the rights that come with Microsoft 365. Microsoft's licensing documentation states flatly that you can't share flows on the Free licence, so the automation you build for the team stays yours alone.",
    ],
  },

  starterActions: [
    {
      title: "Never lose an email attachment again",
      whatItDoes:
        "When an email arrives with an attachment → then save the file to a OneDrive folder and mark the message as read.",
      whyHere:
        "Outlook, OneDrive for Business and SharePoint are all standard connectors, so this flow runs on the Microsoft 365 licence your employer already pays for. Put Zapier in that sentence and it stops being true: there the same three steps are metered against a plan you buy on top.",
      tweak:
        "The box on the Power Automate home page will draft this from a sentence you type — \"when I get an email with an attachment, save it to OneDrive\" — on an ordinary Microsoft 365 licence, and if the box isn't there it is usually the generative-AI region switch above.",
    },
    {
      title: "Turn a form into a row and a nudge",
      whatItDoes:
        "When someone submits a Microsoft Form → then add a row to an Excel file and post a note in a Teams channel.",
      whyHere:
        "Forms, Excel Online (Business) and Teams normally authorise off the same work identity you are already signed in with, so there is usually nothing to connect before you start building. On Zapier each of the three is its own app connection you grant, name and later have to remember to revoke.",
    },
    {
      title: "Send yourself one summary instead of forty alerts",
      whatItDoes:
        "Every Monday at 8am → then gather last week's rows from a SharePoint list and email yourself a single digest.",
      whyHere:
        "The Power Automate rights inside Microsoft 365 are metered daily rather than as a monthly bundle, so a weekly digest costs you nothing you would ever notice. On Zapier's free plan the same job draws down a monthly task allowance you also want for everything else you build that month.",
    },
    {
      title: "Automate the program that has no internet in it",
      whatItDoes:
        "When you start it yourself → then the desktop recorder opens a Windows program, copies the figures out and types them into a spreadsheet.",
      whyHere:
        "Zapier reaches an app through its web interface. Power Automate for desktop reaches it through the screen, clicking and typing like a person would, which is why a twenty-year-old Windows program with no web address at all is still automatable here — on the separate Windows-only download whose requirements are above.",
      tweak:
        "Record the task once at normal speed and then read the list of steps it produced — that list, not the recording, is the thing you edit.",
    },
  ],

  pitfalls: [
    "**Saving is close to switching on.** An automated flow generally starts listening as soon as you save it, so the gap between \"I was just trying this\" and \"it fired on a live mailbox\" is one click. Run the test, watch one real execution end to end, then leave it.",
    "**A trigger that fires on every item really will fire on every item.** Point one at a busy shared mailbox and you get a run per message, each one drawing on your daily action allowance. Put the condition in before you switch it on, not after you've read the run history.",
    "**The desktop recorder watches the screen, not the program.** When the software it drives gets a new layout, the recording stops matching what it expects — usually the morning after an update nobody told you about. Anything built this way needs a person who notices when it goes quiet.",
    "**Microsoft's pages disagree about the trial, and about who the free licence is for.** The pricing page offers a 30-day trial of the premium features, but one Microsoft Learn page still says 90 days, so go by the length you are offered at sign-up. The ongoing Power Automate Free licence is real but covers work or school accounts — flows you cannot share, desktop flows you run yourself, standard connectors — and where a page says personal accounts can use it, the July 2025 deprecation notice is the dated one. The sign-in screen you actually see is the final word.",
  ],

  whereToNext: [
    { label: "Workflow & Automation", categorySlug: "workflow-automation" },
    { label: "AI Plugins for Business Software", categorySlug: "ai-plugins-business-software" },
  ],
};
