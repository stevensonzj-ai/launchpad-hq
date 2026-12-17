import type { ToolFacts } from "./types";

const GEMINI_SUBSCRIPTIONS_URL = "https://gemini.google/subscriptions/";

export default {
  slug: "gemini",
  lifecycle: "active",
  overviewLayout: "redesign-v1",
  // Editorial summary for the overview and /data/v1 description. Checked
  // against https://gemini.google/about/ on 2026-12-01. No prices, dates, or
  // model names. The two checker ids are this session (writer, then a re-read
  // of that page) so the published-verified rule does not drop Gemini's
  // verification label.
  verdict: {
    value:
      "Gemini is Google's assistant for everyday questions, research, and images. The free plan needs only a Google account. Paid plans raise how much you can use and add Gemini inside Google apps.",
    sourceUrl: "https://gemini.google/about/",
    checkedAt: "2026-12-01",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-01",
    status: "verified",
  },
  pros: [
    "Everyday questions, writing, and research",
    "Making and editing images in the chat",
    "People who already use Google apps",
  ],
  cons: [
    "Confidential work on a personal account",
    "Anything you need fully deleted",
    "Picking an assistant mainly to write code",
  ],
  // Beginner lines for the overview card. Each one restates the free-tier fact.
  // Canvas, Skills, Flow, Notebook, storage, and the Hydrogen label stay in the
  // summary, not this list: six lines on what it is, how it works, and limits.
  freeTierItems: [
    "Works with a Google account. The free plan is $0 a month.",
    "Chat for everyday questions, writing, and schoolwork. Gemini picks the model for you.",
    "Create and edit pictures in the chat.",
    "Deep Research: Gemini reads many sources and writes you a report.",
    "Gemini Live: talk with Gemini out loud, then switch back to typing.",
    "Limits depend on how long and complex your request is. They reset every 5 hours, up to a weekly cap.",
  ],
  freeTier: {
    value: {
      available: true,
      summary:
        "Free with a Google Account at $0 a month: Gemini app with automatic model selection, image generation and editing, Deep Research, Gemini Live, Canvas, and Skills; Google Flow with limited access to the AI creative studio for cinematic scenes and stories; Gemini Notebook as a research and writing assistant; 15 GB of cloud storage across Gmail, Drive, and Photos. The plan page labels this card as including Gemini 4 Hydrogen. Usage limits are compute-based: they factor in prompt complexity, the features used, and chat length, refresh every 5 hours until a weekly limit, and can be extended by buying AI credits. The page does not give a daily image-generation number.",
    },
    note: "US Personal tab, re-read 2026-12-01. Replaces the 2026-11-20 summary, which said Flash-Lite and Gems. Live (talk or type): https://gemini.google/about/. Canvas (documents, slides, or code in a side panel): https://support.google.com/gemini/answer/16047321. Skills (saved custom instructions): https://support.google.com/gemini/answer/17094296. Deep Research, Flow, Notebook, storage, and the 5-hour limit are on this subscriptions page. The Free card says it includes Gemini 4 Hydrogen, and the Plus card also lists Hydrogen access under Everything in Free. The page states no daily image count and does not say the free plan needs no credit card.",
    sourceUrl: GEMINI_SUBSCRIPTIONS_URL,
    checkedAt: "2026-12-01",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-01",
    status: "verified",
    updatedAt: "2026-12-01",
  },
  plans: {
    value: [
      { name: "Free", price: "$0", period: "month", limits: "With a Google Account" },
      { name: "Google AI Plus", price: "$4.99", period: "month", limits: "2x higher usage limits than Free; 400 GB storage" },
      { name: "Google AI Pro", price: "$19.99", period: "month", limits: "4x higher usage limits than Free; 5 TB storage" },
      { name: "Google AI Ultra 5x", price: "$99.99", period: "month", limits: "Google AI Ultra's starting price: 5x higher usage limits than AI Pro" },
      { name: "Google AI Ultra 20x", price: "$199.99", period: "month", limits: "Google AI Ultra at 20x higher usage limits than AI Pro" },
      {
        name: "Gemini with Google Workspace",
        price: "$14",
        period: "seat/month",
        limits: "Starting at $14 USD per seat per month; up to 300 seats",
      },
      {
        name: "Gemini Enterprise",
        price: "$30",
        period: "seat/month",
        limits: "Starting at $30 USD per seat per month; unlimited seats",
      },
    ],
    note: "USD, United States, read 2026-11-20. The $21 Gemini Enterprise Business edition price is not on the page. The FAQ still names Business, Standard, and Plus editions and does not give those edition prices, so those names are not priced rows.",
    sourceUrl: GEMINI_SUBSCRIPTIONS_URL,
    checkedAt: "2026-11-20",
    gatheredBy: "claude",
    verifiedBy: "ra-recheck",
    verifiedAt: "2026-11-20",
    status: "verified",
    updatedAt: "2026-10-26",
  },
  apiPricing: {
    value:
      "Gemini 4 Carbon, per 1M tokens: regular price $4 input and $20 output from 2026-12-01; the introductory $2 input and $10 output ended 2026-11-30. The blog says that later price applies to the Carbon model intended for public access only. Available via the Gemini API in Google AI Studio and Gemini for business to all paying developers and enterprises. Also rolling out to Google AI Ultra subscribers in the Gemini app, Google Antigravity, and AI Mode in Search. Gemini 4 Hydrogen, per 1M tokens on the Standard paid tier: $1.50 input and $7.50 output, flat across its 1 million-token context window. Context caching is $0.075 per 1M tokens (implicit caching only). Batch and Flex are $0.75 input and $3.75 output per 1M tokens. On the Standard tier the free tier lists Hydrogen input, output, and context caching as free of charge. Genie 4 (genie-4), read on the AI Studio pricing page and changelog on 2026-11-23: generally available on the Interactions API (v1beta) as of the 2026-11-19 changelog. Paid rates per 1M tokens are $1.50 input for text or a reference image, $9.00 text output, and $17.50 video output with audio included. The pricing page says that video rate is about $0.10 per second (about $6.05 per minute) at 240 tokens per frame, and that a session keeps billing until complete() is called. The free tier is not available for Genie 4, and Batch API, Flex inference, Priority inference, and context caching are not available. Gemini 4 Live (gemini-4-live), read on the AI Studio pricing page and Google's blog dated 2026-12-02: in preview for developers in Antigravity, AI Studio, and the Live API. The blog says Gemini for business is coming soon. Gemini API rates per 1M tokens are $0.75 text input, $3.00 audio input, $1.00 image or video input, $4.50 text output, and $12.00 audio output. A free tier exists, and no end date is published for it. Gemini 4 Live Translate (gemini-4-live-translate): audio input $3.50 per 1M tokens (about $0.0053 per minute) and audio output $21.00 per 1M tokens (about $0.0315 per minute), 70+ languages, via the Live API and AI Studio. A free tier exists, and no end date is published for it. Tasks in Gemini is free of charge for users 18 and older in 190 countries and territories, excluding the EEA, Switzerland, the UK, and Nigeria.",
    note: "Carbon's regular price was re-read on 2026-12-01 on the 2026-11-10 availability post and on https://ai.google.dev/gemini-api/docs/pricing: regular $4 / $20 per 1M from 2026-12-01; the introductory $2 / $10 ended 2026-11-30. The post says the later price applies to the Carbon model intended for public access only. The pricing page lists the same $4.00 and $20.00 starting December 1, 2026 and does not repeat that public-access caveat. Hydrogen Standard $1.50 / $7.50, context caching $0.075, and free-of-charge were on that pricing page on 2026-12-01. The Hydrogen table does not restate Batch and Flex as $0.75 / $3.75, so those amounts stay as last read 2026-11-16 and this fact's checkedAt stays 2026-11-16. The Hydrogen launch post states the $1.50 / $7.50 rate and does not state the cache, Batch, or Flex prices. Genie 4 rates were read on https://aistudio.google.com/docs/pricing and https://aistudio.google.com/docs/changelog on 2026-11-23; the token rates were also on the Gemini API pricing page on 2026-12-01, and that changelog was not re-read. Gemini 4 Live, Gemini 4 Live Translate, and Tasks in Gemini were read on 2026-12-03 at https://aistudio.google.com/docs/pricing, https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/, and https://gemini.google/overview/productivity/. Carbon, Hydrogen, and Genie 4 were not re-read on 2026-12-03, so this fact's checkedAt stays 2026-11-16. Consumer plan prices are the plans above, not this API rate.",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-11-16",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-11-16",
    status: "verified",
    updatedAt: "2026-12-03",
  },
  features: {
    value: [
      "Gemini app usage limits are compute-based: they factor in prompt complexity, the features used and chat length, refresh every 5 hours until a weekly limit is reached, and can be extended by buying AI credits.",
      "Paid personal plans include Google Flow credits for its AI creative studio: 200 on Google AI Plus, 1,000 on Google AI Pro, and 10,000 or 25,000 on Google AI Ultra.",
      "A personal Google AI Ultra plan can be used for Gemini 4 models in eligible third-party coding agents (Amp, fx from Vercel, Hermes Agent, omp, OpenClaw, OpenCode, and Pi) during a fixed 30-day pilot through January 9, 2027. The pilot adds a monthly allowance separate from Gemini app, Google AI Studio, and Google Antigravity limits, at no extra charge during the pilot. Google AI Pro, Plus, shared family members, Workspace, Education, and Google AI Ultra for Business are not eligible; unlisted apps or proxies may lose access.",
      "Gemini 4 Argon (gemini-4-argon) is deprecated. Effective December 15, 2026, it can no longer be selected in Google AI Studio, and API requests to gemini-4-argon route automatically to Gemini 4 Carbon (gemini-4-carbon) at Carbon rates, which the pricing page lists at $4 input and $20 output per 1M tokens, the same as Argon's listed rates. Contributor Tier eligibility does not transfer through the redirect.",
      "Speech to text on the Gemini API: Gemini Transcribe 1 (gemini-transcribe-1) handles pre-recorded audio up to 8 hours in up to 93 languages, at $1.25 per 1M audio input tokens and $7.50 per 1M text output tokens (about $0.19 per hour). Gemini Transcribe Live 1 (gemini-transcribe-live-1) streams transcripts over the Live API in 88 languages, at $2.50 and $15.00 per 1M tokens (about $0.38 per hour). Both have a free tier with no published end date.",
      "Real-time voice on the Gemini API: Gemini Live 1 (gemini-live-1) is the recommended production upgrade from Gemini 4 Live at the same paid prices per 1M tokens ($0.75 text, $3.00 audio, and $1.00 image or video input; $4.50 text and $12.00 audio output), and gemini-4-live stays available with no announced shutdown. Gemini Live Duplex 1 (gemini-live-duplex-1) is $0.09 per minute for audio or $0.105 per minute with video, plus $1.50 / $7.50 per 1M thinking tokens. Both have a free tier with no published end date.",
      "Free in the Gemini app: computer use in the Gemini app for Mac is rolling out free of charge in English to personal Google accounts (18+) in the U.S., India, Japan, and Korea, and the new Gemini agent is rolling out free of charge to personal accounts (18+) in the United States, Canada, Australia, and South Korea.",
    ],
    note: "Ultra coding-agent pilot was checked 2026-12-10 at https://aistudio.google.com/docs/google-ai-plan-in-other-apps. The first two bullets are from gemini.google/subscriptions/, checked 2026-10-26, and were not re-read on 2026-12-10. The Argon deprecation was read 2026-12-14 at https://aistudio.google.com/docs/pricing. The Transcribe bullet was read 2026-12-14 at https://aistudio.google.com/docs/models/gemini-transcribe-1, https://aistudio.google.com/docs/models/gemini-transcribe-live-1, and that pricing page; diarization (up to 8 speakers) is limited to recordings up to 15 minutes, and Live sessions run up to 10 minutes. The Live 1, Live Duplex 1, Mac computer use, and Gemini agent bullets were read 2026-12-17 at https://aistudio.google.com/docs/models/gemini-live-1, https://aistudio.google.com/docs/pricing, https://gemini.google/release-notes/, and https://gemini.google/overview/agent/.",
    sourceUrl: "https://aistudio.google.com/docs/google-ai-plan-in-other-apps",
    checkedAt: "2026-12-10",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-10",
    status: "verified",
    updatedAt: "2026-12-17",
  },
  changelog: [
    {
      date: "2026-12-17",
      field: "features",
      summary:
        "X-watch: Gemini Live 1 (gemini-live-1) is the recommended upgrade from Gemini 4 Live at the same paid prices, and gemini-4-live stays available. Gemini Live Duplex 1 is $0.09 per minute for audio or $0.105 with video, plus $1.50 / $7.50 per 1M thinking tokens; both have a free tier with no published end date. Computer use in the Gemini app for Mac and the new Gemini agent are rolling out free of charge to eligible personal accounts (18+). Sources: https://aistudio.google.com/docs/models/gemini-live-1, https://aistudio.google.com/docs/pricing, https://gemini.google/release-notes/ and https://gemini.google/overview/agent/.",
      updatesSummary:
        "New Gemini Live 1 and Live Duplex 1 models. Free Mac computer use and Gemini agent for eligible accounts.",
    },
    {
      date: "2026-12-14",
      field: "features",
      summary:
        "X-watch: Gemini 4 Argon (gemini-4-argon) is deprecated. From December 15, 2026 it can no longer be selected in Google AI Studio, and API requests route to Gemini 4 Carbon at Carbon rates ($4 input, $20 output per 1M tokens). New speech-to-text models: Gemini Transcribe 1 at $1.25 audio input and $7.50 text output per 1M tokens (about $0.19 per hour, files up to 8 hours, 93 languages) and Gemini Transcribe Live 1 at $2.50 and $15.00 (about $0.38 per hour, 88 languages). Both have a free tier with no published end date. Sources: https://aistudio.google.com/docs/pricing and the two model pages.",
      updatesSummary:
        "Argon routes to Carbon from December 15, 2026. New Transcribe 1 and Transcribe Live 1 speech-to-text models.",
    },
    {
      date: "2026-12-10",
      field: "features",
      summary:
        "X-watch: a personal Google AI Ultra plan can be used for Gemini 4 models in eligible third-party coding agents (Amp, fx from Vercel, Hermes Agent, omp, OpenClaw, OpenCode, and Pi) during a fixed 30-day pilot through January 9, 2027. Adds a monthly allowance separate from Gemini app, Google AI Studio, and Google Antigravity limits, at no extra charge during the pilot. Google AI Pro, Plus, shared family members, Workspace, Education, and Google AI Ultra for Business are not eligible; unlisted apps or proxies may lose access.",
      updatesSummary:
        "Personal Ultra can be used in listed coding agents through January 9, 2027.",
    },
    {
      date: "2026-12-03",
      field: "apiPricing",
      summary:
        "X-watch: Gemini 4 Live (gemini-4-live) is in preview for developers. Gemini API rates per 1M tokens are $0.75 text input, $3.00 audio input, $1.00 image or video input, $4.50 text output, and $12.00 audio output, with a free tier and no published end date. Gemini 4 Live Translate audio is $3.50 input and $21.00 output per 1M tokens. Tasks in Gemini is free of charge for users 18 and older in 190 countries and territories, excluding the EEA, Switzerland, the UK, and Nigeria. Carbon, Hydrogen, and Genie 4 were not re-read, so checkedAt stays 2026-11-16.",
    },
    {
      date: "2026-12-01",
      field: "freeTier",
      summary:
        "Free-tier list re-read on the subscriptions page. Flash-Lite and Gems are gone. The page now lists automatic model selection, Skills, Notebook, Flow, and a Hydrogen label.",
    },
    {
      date: "2026-12-01",
      field: "apiPricing",
      summary:
        "Gemini 4 Carbon regular API price is in effect: $4 input and $20 output per 1M tokens from 2026-12-01; the introductory $2 / $10 ended 2026-11-30. The availability post says that later price applies to the Carbon model intended for public access only. The Gemini API pricing page lists the same $4.00 / $20.00 starting December 1, 2026. Hydrogen's checkedAt stays 2026-11-16.",
    },
    {
      date: "2026-11-23",
      field: "apiPricing",
      summary:
        "X-watch: Genie 4 (genie-4) is GA on the Interactions API. Paid rates are $1.50 input, $9.00 text output, and $17.50 video output per 1M tokens, about $0.10 per second of video. The free tier is not available for Genie 4. Carbon was re-read the same day on the availability post: regular price $4 / $20 per 1M from 2026-12-01; the introductory $2 / $10 ended 2026-11-30. Hydrogen was not re-read.",
    },
    {
      date: "2026-11-16",
      field: "apiPricing",
      summary:
        "X-watch: Gemini 4 Hydrogen Standard paid price is $1.50 / $7.50 per 1M, cache $0.075, Batch and Flex $0.75 / $3.75. Carbon's introductory terms were not re-read.",
    },
    {
      date: "2026-11-12",
      field: "apiPricing",
      summary:
        "X-watch: Gemini 4 Carbon is available to all paying API developers and is rolling out to Google AI Ultra. Regular price $4 / $20 per 1M from 2026-12-01; the introductory $2 / $10 ended 2026-11-30.",
    },
    {
      date: "2026-10-26",
      field: "plans",
      summary: "RA: Google AI Ultra is one plan at two price levels; listed as separate Ultra 5x ($99.99/month) and Ultra 20x ($199.99/month) rows, the names the page's footnotes use.",
    },
    {
      date: "2026-10-26",
      field: "plans",
      summary: "First fact file: free tier, Google AI Plus/Pro/Ultra and Gemini Enterprise Business prices from gemini.google/subscriptions.",
    },
  ],
} satisfies ToolFacts;
