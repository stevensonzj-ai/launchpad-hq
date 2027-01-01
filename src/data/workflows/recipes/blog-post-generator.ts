import type { WorkflowRecipe } from "../recipe-types";

export const blogPostRecipe: WorkflowRecipe = {
  kind: "recipe",
  slug: "blog-post-generator",
  title: "How to write a blog post with AI and real sources, for free",
  shortTitle: "Blog post with real sources",
  description:
    "Collect facts with source links in one tool, draft from your own checked notes in a second, then catch mistakes in a third. Every step ran on a free plan when tested.",
  goal: "writing",
  tags: ["writing", "blog", "research"],
  audience: "Anyone writing an article, a newsletter or a school post who wants the facts to hold up.",
  timeEstimate: "About 45 to 90 minutes for a post of around 1,000 words",
  minutes: 90,
  needs: [
    "A topic, and who you are writing for",
    "A free Google account, for Gemini",
    "A free ChatGPT account",
    "A web browser. Nothing to install",
  ],
  result:
    "A draft whose facts you have checked yourself, a list of the sources you opened, and a grammar pass.",
  example: {
    input: "Topic: composting at home in a small apartment, written for beginners.",
    output:
      "Seven facts with their sources, a five-part outline, a full draft with two claims marked [unverified], and four grammar fixes.",
  },
  steps: [
    {
      role: "Research",
      label: "Collect facts with source links",
      toolSlug: "gemini",
      name: "Google Gemini",
      freePlan: true,
      startWith: "Your topic and your audience.",
      action:
        "Ask Gemini for a short list of facts with a source on each, and ask it to flag marketing, opinion and old material. Then open every source yourself. Keep only the facts you can see on the page, and write each one down with its link.",
      prompt:
        "Research this topic for a beginner audience: [TOPIC]. List 6 to 8 current facts, each with its source link. Flag anything that is opinion, marketing, or more than two years old. I am writing a blog post and will check every source myself.",
      youGet: "A notes list: six to eight facts, each with a link you have opened.",
      check:
        "Every fact in your notes has a link, and you have seen the fact on that page. Drop any fact whose link is missing, dead or says something different.",
      swaps: [
        {
          kind: "free",
          toolSlug: "perplexity-ai",
          name: "Perplexity",
          why: "Built around answers with numbered source links. When tested without an account, it asked for a sign-up before it would answer.",
        },
      ],
      handoff: {
        connection: "copy-paste",
        carries: "Your checked notes, with their links",
        how: "Copy your own notes list, not Gemini's whole answer, and paste it into a new ChatGPT chat under the prompt in step 2.",
      },
    },
    {
      role: "Draft",
      label: "Outline and draft from your notes only",
      toolSlug: "chatgpt",
      name: "ChatGPT",
      freePlan: true,
      startWith: "Your checked notes list.",
      action:
        "Paste the prompt, then your notes. Read the draft against your notes: every number and every name should trace back to one of them. Rewrite anything that does not sound like you.",
      prompt:
        "Using only these notes, write a clear outline (H2 headings with bullets), then a draft of about [LENGTH] words for beginners. Do not add facts or sources that are not in the notes. Mark any claim you cannot support from the notes as [unverified]. Tone: practical, not hype.\n\nNOTES:\n[PASTE YOUR NOTES]",
      youGet: "An outline and a full draft, with unsupported claims marked [unverified].",
      check:
        "Search the draft for [unverified]. Each one is a claim to cut or a fact to go and source. No source is named that was not in your notes.",
      swaps: [
        {
          kind: "free",
          toolSlug: "claude",
          name: "Claude",
          why: "Another chat assistant with a free plan. The same prompt works, so try both and keep the voice you prefer.",
        },
        {
          kind: "private",
          toolSlug: "ollama",
          name: "Ollama",
          why: "Runs a model on your own computer, so your notes stay on it. It needs a setup step and a reasonably recent computer.",
        },
      ],
      handoff: {
        connection: "copy-paste",
        carries: "The draft text, after your own edits",
        how: "Copy the draft and paste it into the grammar checker. If the box will not take it all at once, paste one section at a time.",
      },
    },
    {
      role: "Polish",
      label: "Catch grammar and spelling mistakes",
      toolSlug: "grammarly",
      name: "Grammarly",
      freePlan: true,
      startWith: "The draft, after your own edits.",
      action:
        "Paste the text into Grammarly's free grammar checker in the browser. Click each underline and accept only the fixes that keep your meaning. Then read the post once yourself, out loud if you can.",
      youGet: "A clean final draft, ready to publish.",
      check:
        "No underline is left that you have not looked at. Reread any sentence Grammarly changed and make sure the fact in it is still right.",
    },
  ],
  pitfalls: [
    "An AI research tool can attach a real link to a claim the page does not make. Opening every source is the step that makes this recipe work.",
    "In the test, several of the sources Gemini found were companies that sell composting products or services. Gemini flagged them because the prompt asked it to. Keep that part of the prompt, and prefer government, university and news pages for statistics.",
    "A grammar checker does not catch everything. In the test it underlined four of five planted mistakes and missed a missing apostrophe.",
    "ChatGPT's free plan showed an ad under the answer during the test. The ad is separate from the answer.",
    "Gemini's page says that chats are reviewed and used to train its models, and links to your choices. Read a free chat tool's data settings before you paste private material into it.",
  ],
  faq: [
    {
      question: "Can I do this with one tool instead of three",
      answer:
        "Yes. Any of these chat assistants can research and draft in one conversation. Splitting the job makes you stop and check the sources before anything is written, which is where most AI-written posts go wrong.",
    },
    {
      question: "Do I need to pay for anything",
      answer:
        "No. Every step ran on a free plan on the test date shown on this page. Each tool's current paid prices are listed next to it.",
    },
    {
      question: "Can I publish what the AI wrote as it is",
      answer:
        "Treat it as a first draft. Check the facts against your notes, cut or source every claim marked [unverified], and rewrite it in your own voice before you publish.",
    },
  ],
  lastCheckedAt: "2027-01-01",
  sources: [
    { label: "Gemini web app, signed in on the Free plan", url: "https://gemini.google.com/app", checkedAt: "2027-01-01" },
    { label: "ChatGPT, signed in on the Free plan", url: "https://chatgpt.com/", checkedAt: "2027-01-01" },
    { label: "Grammarly free grammar checker, no account", url: "https://www.grammarly.com/grammar-check", checkedAt: "2027-01-01" },
    { label: "Perplexity, no account", url: "https://www.perplexity.ai/", checkedAt: "2027-01-01" },
  ],
  test: {
    status: "tested",
    date: "2027-01-01",
    summary:
      "All three steps were run in a browser on free plans, with the topic shown in the example. Gemini and ChatGPT were signed in on their Free plans. Grammarly's free checker was used without an account.",
    outputs: [
      {
        label: "Step 1, one of the seven facts Gemini returned",
        text: "Bokashi is an anaerobic (oxygen-free) fermentation method that accepts meat and dairy. [...] Flag: The Plant Runner sells gardening supplies and explicitly promotes its own product within the post (marketing).",
      },
      {
        label: "Step 2, a line from ChatGPT's draft",
        text: "The available notes report that 14.9 million US households had food scrap collection access as of mid-2026, but they do not establish whether curbside collection is available in every apartment community. [unverified]",
      },
      {
        label: "Step 3, what Grammarly's free checker did with five planted mistakes",
        text: "Underlined \"outdoor\", \"Their\", \"help\" and \"flys\", and offered \"There\" for \"Their\". It did not flag \"dont\".",
      },
    ],
  },
};
