import type { PlatformTutorialData } from "./types";

export const sakanaAiTutorial: PlatformTutorialData = {
  slug: "sakana-ai-getting-started",
  platformSlug: "sakana-ai",
  title: "Getting Started with Sakana AI",
  tagline:
    "Japan's frontier AI lab, and the free chatbot it built around a model tuned for Japanese.",
  archetype: "prompts",
  lastReviewedAt: "2026-12-14",
  changelogUrl: "https://sakana.ai/blog/",
  accessTier: "FREE",

  howItWorks:
    "You open a page in your browser, type a message into a box (this is called a **prompt** — the message you type), and an answer comes back in the thread. You keep typing follow-ups in the same conversation.",

  // Steps read on chat.sakana.ai/faq (English view) on 2026-12-14.
  firstSteps: {
    steps: [
      "Open chat.sakana.ai in an up-to-date browser. Sakana's FAQ recommends Google Chrome.",
      "Sign in with a Google account, an Apple account, or a sign-in link sent to your email. You can chat without signing in, but you reach the usage limits sooner.",
      "Open Settings and set \"Help improve Sakana AI's model\" to \"Don't allow\" if you do not want your chats used for training.",
      "Leave the model selector on Namazu, type a question in the message box, and send it.",
      "Ask a follow-up in the same conversation. For a harder task, switch the model selector to Fugu Max, which needs you to be signed in.",
    ],
    sourceUrl: "https://chat.sakana.ai/faq",
  },

  whatItIs: [
    "Sakana AI is a Tokyo research company founded in 2023 by David Ha, Ren Ito and Llion Jones — one of the three authors' names behind the paper that started the current wave of AI. For its first two years it was known for papers rather than products, and that reputation is out of date.",
    "It now runs three things you can actually use: Sakana Chat, a free chatbot on the web and in a phone app; Sakana Translate, a translation page attached to it; and Sakana Fugu, which spreads a single request across several different AI **models** (the AI \"brain\" that does the actual thinking) instead of using just one. Fugu is sold to programmers, and one version of it, Fugu Max, can also be picked inside Sakana Chat.",
    "The reason to come here rather than to ChatGPT is Japanese. The chatbot's everyday model is Namazu, which Sakana tuned specifically for Japanese writing and Japanese business context.",
  ],

  beforeYouStart: [
    "**Where you can use it has widened.** Sakana's help page used to say the chatbot worked only from inside Japan. That line is gone. Its terms, effective 1 December 2026, say the services are for users outside the European Economic Area, the United Kingdom and Switzerland, and that access from those places may be blocked by IP address. Sakana's 2 December 2026 announcement lists the phone app in Japan, the United States, Canada, Australia, New Zealand, Taiwan, South Korea and Singapore, with more planned.",
    "The FAQ and the translation page can be switched to English, but this is a tool built for Japanese first. Treating it as an English chatbot wastes the only thing it does better than the alternatives.",
    "You will not need to pay for the chatbot. Sakana's FAQ says it is currently free to use, with no paid plans. Its app announcement says paid plans are planned for the future, so treat free as the position today.",
    "You do not strictly need an account to send a message. Sakana's FAQ says that without signing in you reach usage limits sooner and some features are restricted, and that Fugu Max and the My Fish memory feature need you to be signed in. You sign in with Google, Apple, or an email sign-in link.",
    "**Limits are real but unpublished.** The FAQ says each model has a usage limit over a period, based on how much work you ask for and not on a message count, and that Sakana does not publish the amounts. Fugu Max is counted by the week and Namazu over a rolling 24 hours.",
    "The paid products are separate purchases with separate signups. Fugu, the developer service, is sold on a pay-as-you-go plan or a subscription, and Sakana says it is not available in the EU or EEA. Marlin, the long-running research agent, is aimed at businesses.",
    "Sakana's terms say users must generally be at least 18.",
  ],

  security: [
    {
      kind: "text",
      text: "Training is on unless you turn it off. Sakana's FAQ says it may use your input and the responses to train and improve its models. To stop that, set \"Help improve Sakana AI's model\" to \"Don't allow\" in Settings. The FAQ adds that Sakana may still review content for safety and to prevent abuse, and its privacy policy says switching training off may not remove data from models already trained.",
    },
    {
      kind: "text",
      text: "Do not rely on Japanese data residency. An earlier version of Sakana's privacy policy named storage in Japan. The policy last updated on 1 December 2026 says the company is based in Japan, that its providers include businesses in the United States and elsewhere, and that personal data may be transferred to third parties outside your country of residence. The FAQ says conversation history and account information are kept until you delete your account.",
    },
    {
      kind: "text",
      text: "You can delete a single conversation from its More actions menu in the sidebar, and you can delete your whole account yourself in Settings. The FAQ says a deleted account cannot be restored.",
    },
    {
      kind: "list",
      label: "Two clauses in the terms worth knowing before you rely on it",
      items: [
        "You may not use the services or their content to generate, train or fine-tune a new machine-learning model, including by distillation or extraction. Anything you generate here is off-limits as training data for a model of your own.",
        "Using it to provide professional advice that requires a qualification, without the appropriate involvement of a qualified person, is on the prohibited list. The terms also say the services are not intended to give legal, medical, investment or tax advice.",
      ],
    },
  ],

  privacySummary:
    `Sakana may use your chats to train its models unless you set "Help improve Sakana AI's model" to "Don't allow" in Settings. Its privacy policy says personal data may be transferred to providers outside your country. History is kept until you delete your account, and you can delete single conversations or the whole account yourself.`,

  // chat.sakana.ai/faq and sakana.ai/sakana-ai-app read on 2026-12-14.
  planAdvice:
    `There is nothing to choose for the chatbot. Sakana Chat is free and has no paid plan today, though Sakana says paid plans are planned. Fugu's pay-as-you-go and subscription plans are for programmers calling it from their own code, and Marlin is for businesses.`,

  triad: {
    bestAt: [
      "Japanese writing, reading and rewriting — this is what the model behind it was built for",
      "Translating between Japanese, English and Chinese, including phrasing that carries cultural weight rather than just vocabulary (Sakana's own August 2026 evaluation claims it beat competing models more than half the time; that is the vendor's own test)",
      "Checking and improving a Japanese draft you have already written, rather than generating one from nothing",
      "Everyday questions that need a current web search folded into the answer",
    ],
    okayAt: [
      "English-language work — it will do it, but dozens of tools do it better",
      "Coding and data work — real, but this is not where its strength is",
      "Long documents — it reads PDFs and Office files, but the FAQ sets a cap on file size and on files per message",
    ],
    avoid: [
      "Generating material to train or fine-tune your own AI — a licence problem rather than a quality one",
      "Translation outside Japanese, English and Chinese — check the language menu on the translation page before you count on anything else",
      "Building anything you need to still work next year on the free chat specifically — there is deliberately no paid plan to fall back on if that changes",
    ],
  },

  starterActions: [
    {
      title: "Proofread a Japanese draft instead of generating one",
      prompt: "[paste your Japanese paragraph here]",
      whyHere:
        "Paste the draft into the translation page and choose Proofread (添削) instead of Translate. A plain translator returns one rendering and stops. Proofread mode works on the draft you already wrote instead of replacing it.",
      tweak:
        "Paste English and set the target to Japanese to see it work in the other direction.",
    },
    {
      title: "Ask it something Japan-specific",
      prompt:
        "日本の中小企業が初めて海外の顧客と取引するときに気をつけるべき商習慣の違いを、5つ挙げて簡潔に説明してください。",
      whyHere:
        "Roughly: \"List five differences in business custom a small Japanese company should watch for when trading with an overseas customer for the first time, briefly.\" Namazu was post-trained for Japanese and Japan-specific business context.",
      tweak:
        "Ask the same question in English and compare — the gap between the two answers is the clearest read on what the Japanese tuning bought.",
    },
    {
      title: "Make it produce a chart rather than describe one",
      prompt:
        "最新の情報をウェブで調べたうえで、結果を表とグラフにまとめてください。テーマは「日本の生成AI利用率の推移」です。",
      whyHere:
        "Roughly: \"Search the web for current information, then summarise the result as a table and a chart, on the topic of how generative-AI adoption in Japan has changed over time.\" Sakana's 13 August 2026 update added running Python in a sandbox and previewing what it produces in a side panel, and its FAQ lists web search and code execution among the free chat's features.",
    },
    {
      title: "Fugu, the part built for programmers",
      whatItDoes:
        "Fugu reaches programmers through an **API** (a way for programs to talk to each other without a person clicking) that is deliberately shaped like OpenAI's, so existing code needs only the address and key changed. The console is for keys and settings. If you just want to try it, Fugu Max is in Sakana Chat's model selector once you sign in.",
      whyHere:
        "Fugu is a system that coordinates several models, sold as if it were one model. Sakana offers it on a pay-as-you-go plan or a subscription, in versions that trade answer quality against cost.",
    },
    {
      title: "Marlin, the eight-hour report machine you will read about",
      whatItDoes:
        "Marlin takes a research question and works on it autonomously for up to about eight hours before returning summary slides and a long report. Sakana aims it at businesses such as strategy teams, consultants and research firms. It is worth knowing what it is because it is the Sakana product that shows up in business coverage.",
      whyHere:
        "Sakana sells Marlin pay-per-use or on monthly plans, and each report is a large piece of work, which is a different purchase shape from a chat assistant.",
    },
  ],

  pitfalls: [
    "The three Sakana properties are three separate signups. chat.sakana.ai is the free chatbot, console.sakana.ai is the paid developer platform and marlin.sakana.ai is the business research agent — an account or a subscription on one does nothing on the others.",
    "translate.sakana.ai is not a separate product. It redirects to chat.sakana.ai/translate, so Sakana's terms and the same account cover the translation page too.",
    "The translation box has a character limit. Watch the counter under the box before you paste a long document.",
    "You cannot change the email on an account. Sakana's FAQ says signing in with a different email creates a new account and your history cannot be moved across.",
  ],

  whereToNext: [
    { label: "Text & Conversational AI", categorySlug: "text-conversational-ai" },
    { label: "Research & Academic Tools", categorySlug: "research-academic-tools" },
    { label: "Sakana AI's product and research blog", href: "https://sakana.ai/blog/" },
  ],
};
