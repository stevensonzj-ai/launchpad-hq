import type { ToolFacts } from "./types";

export default {
  slug: "claude",
  lifecycle: "active",
  freeTier: {
    value: {
      available: true,
      summary:
        "Chat on web, desktop and mobile; search the web, create files and run code; memory across conversations; connect apps and tools; Artifacts; Claude Design, Slides and Docs; up to 5 Projects.",
    },
    note: "Usage limits reset on a rolling five-hour window, per the pricing FAQ (as of 2026-10-26).",
    sourceUrl: "https://claude.com/pricing",
    checkedAt: "2026-11-20",
    gatheredBy: "claude",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  plans: {
    value: [
      { name: "Free", price: "$0", period: "month", limits: "" },
      {
        name: "Pro",
        price: "$17",
        period: "month",
        limits: "With annual subscription ($200 billed up front); $20 if billed monthly",
      },
      {
        name: "Max",
        price: "$100",
        period: "month",
        limits: "5x Pro usage every 5 hours and every week; includes $100/month in API credits; billed monthly",
      },
      {
        name: "Ultra",
        price: "$200",
        period: "month",
        limits: "10x Pro usage every week, no 5-hour limit for verified accounts; includes $200/month in API credits; billed monthly. Formerly Max 20x; existing Max 20x subscribers moved over with no price change",
      },
      {
        name: "Team Standard seat",
        price: "$20",
        period: "seat/month",
        limits: "Billed annually; $25 if billed monthly. Teams of 2 to 150",
      },
      {
        name: "Team Premium seat",
        price: "$100",
        period: "seat/month",
        limits: "Billed annually; $125 if billed monthly. 5x more usage than standard seats",
      },
      {
        name: "Enterprise",
        price: "$20",
        period: "seat/month",
        limits: "Billed annually, 20 seat minimum, plus usage at API rates",
      },
    ],
    note: "USD, as of 2026-11-02. Prices exclude applicable tax, per the page. Max and Ultra per https://support.claude.com/en/articles/11049741-what-is-the-max-plan (as of 2026-11-02).",
    sourceUrl: "https://claude.com/pricing",
    checkedAt: "2026-11-20",
    gatheredBy: "claude",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
  },
  features: {
    value: [
      "Auto mode becomes the default for new sessions in most Claude apps on Pro, Max and Team plans: Anthropic's 2026-10-22 update says it rolls out the following week (stated plan, as of 2026-10-26). In auto mode a classifier reviews each action, so safe ones go ahead without an approval prompt and risky ones are blocked. Source for this item: https://claude.com/resources/articles/auto-mode-default-in-claude-code",
      "Claude Fable 5.2 (released 2026-11-09) is available on the Claude Platform as claude-fable-5-2, and on AWS, Google Cloud, and Microsoft Azure. The launch post says Fable is available to users generally because of its safeguards. Claude Mythos 5.2 is the same underlying model, with access through the Life Sciences and Cyber Verification Programs. API price on that post: $8 per million input tokens and $40 per million output tokens (optional fast mode $16 and $80). Source for this item: https://www.anthropic.com/claude-fable-and-mythos-5-2",
      "Claude Meetings is in beta on Team and Enterprise plans, with Google Meet first and other platforms coming soon. During the beta, notes and transcripts are free, and answers in the call are free unless an answer uses a connected tool, which counts toward plan usage. Docs, whiteboards, and other artifacts made in a call are free through 2027-02-10. It is not available to some organizations, including those with zero data retention, a HIPAA-ready configuration, or customer-managed encryption keys.",
      "Anthropic's help center says Personal Finance in Claude is in beta on Pro, Max, and Ultra plans in the US only, on Claude on the web, Claude Desktop, and the iOS and Android apps, and is not available on Free, Team, or Enterprise; a user links bank, card, loan, and investment accounts through Plaid, read-only, so Claude can read balances, credit limits, and up to 24 months of transactions but cannot move, manage, or invest money, with up to 16 banks linked, and Anthropic is rolling it out gradually, so some eligible users may not see it yet.",
      "On 2026-12-21, Anthropic launched Claude Opus 5.6 and Claude Sonnet 5.6 at the same plan prices, and made Sonnet 5.6 the new default model on the Free plan. The same day, Claude 3D Builds entered beta on Pro, Max, and Ultra plans, on the web, desktop app, iOS, and Android. Sources: https://www.anthropic.com/news/claude-opus-5-6 and https://claude.com/changelog/design-3d-parts-in-claude",
    ],
    note: "The 2026-12-21 Opus 5.6, Sonnet 5.6, and 3D Builds note was checked 2026-12-28. Plan prices were not changed. Personal Finance was checked 2026-12-07 at https://support.claude.com/en/articles/18185620-use-personal-finance-in-claude. The changelog at https://claude.com/changelog/personal-finance-beta is dated Nov 5, 2026. Claude Meetings was checked 2026-11-16 at https://claude.com/resources/articles/claude-meetings. The auto-mode item is from Anthropic's 2026-10-22 article. Fable 5.2 and Mythos 5.2 were checked 2026-11-12. Those earlier items were not re-read on 2026-12-28.",
    sourceUrl: "https://www.anthropic.com/news/claude-opus-5-6",
    sourceKind: "announcement",
    checkedAt: "2026-12-28",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-28",
    status: "verified",
    updatedAt: "2026-12-28",
  },
  changelog: [
    {
      date: "2026-12-28",
      field: "features",
      summary:
        "Catalog watch: Opus 5.6 and Sonnet 5.6 launched 2026-12-21 at the same plan prices; Sonnet 5.6 is the Free-plan default. Claude 3D Builds is in beta on Pro, Max, and Ultra.",
    },
    {
      date: "2026-12-07",
      field: "features",
      summary:
        "Personal Finance in Claude is in beta on Pro, Max, and Ultra in the US only, read-only through Plaid, and Anthropic is rolling it out gradually.",
    },
    {
      date: "2026-11-16",
      field: "features",
      summary:
        "X-watch: Claude Meetings is in beta on Team and Enterprise, Google Meet first. In-call docs and whiteboards are free through 2027-02-10. The Fable note was not re-read.",
    },
    {
      date: "2026-11-12",
      field: "features",
      summary:
        "X-watch: Fable 5.2 is available generally; Mythos 5.2 is the same model through the Life Sciences and Cyber Verification Programs. API price $8 / $40 per 1M tokens.",
    },
    {
      date: "2026-11-02",
      field: "plans",
      summary:
        "Catalog audit 31: Max is $100/month (5x Pro usage); the former Max 20x is now Ultra at $200/month (10x Pro weekly usage, no 5-hour limit for verified accounts), per claude.com/pricing and Anthropic's Max plan help article.",
    },
    {
      date: "2026-10-26",
      field: "plans",
      summary: "Added the Free plan's contents and official plan prices (Pro, Max, Team seats, Enterprise) from claude.com/pricing.",
    },
    {
      date: "2026-10-26",
      field: "features",
      summary: "Added the auto-mode default rollout for Claude apps on Pro, Max and Team (Anthropic update dated 2026-10-22).",
    },
  ],
} satisfies ToolFacts;
