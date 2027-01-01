import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { CostTier, Difficulty } from "@prisma/client";
import { discontinuedPlatformSlugs } from "@/lib/catalog-visibility";
import { snapshotRows } from "@/lib/mcp/snapshot";
import { QUIZ_GOAL_OPTIONS } from "@/lib/quiz-options";
import {
  GOAL_CATEGORIES,
  NEVER_ALLOWED_CATEGORIES,
  QUIZ_CARD_NOTES,
  QUIZ_CATEGORY_OVERRIDES,
  QUIZ_DEFAULTS,
  QUIZ_ORDER_AFTER,
} from "@/data/quiz-defaults";
import { DISCOVER_POPULAR_SLUGS } from "@/data/discover-popular";
import { quizToRecommendationInput, type QuizAnswers } from "./quiz-map";
import {
  allowedCategories,
  localRuntimeNotice,
  matchCategoriesForGoal,
  orderedDefaultPicks,
  primaryCategories,
  rankAllQuizRecommendations,
  rankQuizRecommendations,
  type RankableCandidate,
} from "./quiz-ranking";
import { costTiersForBudget, rankScoredPlatforms, type RecommendationInput } from "./recommendations-score";

type Candidate = RankableCandidate & { category: { slug: string; name: string } };

/**
 * The recommendation candidate pool, rebuilt from the catalog snapshot the
 * same way recommendations-core reads it: listed rows (the snapshot holds no
 * hidden rows), minus discontinued, within the budget's cost tiers. The
 * snapshot has no featured / mobileWebFriendly columns; both read false.
 */
function candidatesFor(budget: string): Candidate[] {
  const tiers = new Set<string>(costTiersForBudget(budget));
  const discontinued = new Set(discontinuedPlatformSlugs());
  return snapshotRows()
    .filter((r) => tiers.has(r.costTier) && !discontinued.has(r.slug) && r.category)
    .map((r) => ({
      slug: r.slug,
      name: r.name,
      category: r.category!,
      costTier: r.costTier as CostTier,
      difficultyLevel: r.difficultyLevel as Difficulty,
      privacyLevel: r.privacyLevel,
      apiAvailable: r.apiAvailable,
      offlineCapable: r.offlineCapable,
      featured: false,
      freeTierFeatures: r.freeTierFeatures,
      hasMobileApp: r.hasMobileApp,
      mobileWebFriendly: false,
      primaryUseCases: r.primaryUseCases,
      primaryUse: r.primaryUse,
    }));
}

const answers = (patch: Partial<QuizAnswers> & { goal: string }): QuizAnswers => ({
  experience: "beginner",
  budget: "free",
  runtime: "cloud",
  ...patch,
});

function rank(a: QuizAnswers) {
  const input = quizToRecommendationInput(a);
  return { input, out: rankQuizRecommendations(candidatesFor(input.budget!), input) };
}

describe("quiz ranking: golden beginner / free / cloud cases", () => {
  for (const { id: goal } of QUIZ_GOAL_OPTIONS) {
    it(`${goal}: leads with the first eligible beginner pick; top three are defaults or guard-approved`, () => {
      const { input, out } = rank(answers({ goal }));
      const pool = new Set(candidatesFor("free").map((c) => c.slug));
      const firstEligible = QUIZ_DEFAULTS[goal as keyof typeof QUIZ_DEFAULTS].beginner.find((p) => pool.has(p.slug));
      assert.ok(firstEligible, `${goal}: no eligible default`);
      assert.equal(out[0]?.slug, firstEligible.slug);
      assert.equal(out[0]?.defaultPick, true);
      const allowed = allowedCategories(input);
      for (const r of out.slice(0, 3)) {
        assert.ok(r.defaultPick || allowed.has(r.category.slug), `${goal}: ${r.slug} (${r.category.slug})`);
      }
    });
  }
});

describe("quiz ranking: Zach's list corrections (2026-11-12)", () => {
  const slugs = (goal: keyof typeof QUIZ_DEFAULTS, level: "beginner" | "experienced") =>
    QUIZ_DEFAULTS[goal][level].map((p) => p.slug);

  it("the corrected default lists, exactly", () => {
    assert.deepEqual(slugs("education", "beginner"), ["quizlet-q-chat", "gemini-notebook", "chatgpt"]);
    assert.deepEqual(slugs("education", "experienced"), ["magicschool", "brisk-teaching", "quizlet-q-chat", "gemini-notebook", "chatgpt"]);
    assert.deepEqual(slugs("video", "beginner"), ["capcut", "veed", "heygen"]);
    assert.deepEqual(slugs("video", "experienced"), ["runway", "google-veo-3-1"]);
    assert.deepEqual(slugs("business", "experienced"), ["otter-ai", "gamma"]);
    assert.deepEqual(slugs("data_analysis", "beginner"), ["chatgpt", "gemini"]);
    assert.deepEqual(slugs("data_analysis", "experienced"), ["julius-ai", "chatgpt", "gemini"]);
  });

  it("removed picks are no longer defaults anywhere", () => {
    const all = Object.values(QUIZ_DEFAULTS).flatMap((g) => [...g.beginner, ...g.experienced]).map((p) => p.slug);
    for (const gone of ["khan-academy-khanmigo", "invideo-ai", "notion-ai"]) assert.ok(!all.includes(gone), gone);
    assert.ok(!slugs("data_analysis", "beginner").includes("microsoft-copilot"));
    assert.ok(!slugs("data_analysis", "experienced").includes("microsoft-copilot"));
  });

  it("goldens: education leads with Quizlet, video with CapCut, data with ChatGPT then Gemini", () => {
    assert.equal(rank(answers({ goal: "education" })).out[0]?.slug, "quizlet-q-chat");
    assert.equal(rank(answers({ goal: "video" })).out[0]?.slug, "capcut");
    assert.deepEqual(rank(answers({ goal: "data_analysis" })).out.slice(0, 2).map((r) => r.slug), ["chatgpt", "gemini"]);
    assert.equal(rank(answers({ goal: "education", experience: "intermediate" })).out[0]?.slug, "magicschool");
  });

  it("removed picks can still appear as ordinary scored results, never as defaults", () => {
    for (const goal of ["education", "video", "business", "data_analysis"]) {
      for (const experience of ["beginner", "intermediate"]) {
        for (const r of rank(answers({ goal, experience })).out) {
          if (["khan-academy-khanmigo", "invideo-ai", "notion-ai"].includes(r.slug)) assert.equal(r.defaultPick, false, r.slug);
        }
      }
    }
  });
});

describe("quiz ranking: runtime=local (preview bug 2026-11-12)", () => {
  it("golden: coding / beginner / free / local leads with ollama, lm-studio, jan and contains no cloud tool", () => {
    const { input, out } = rank(answers({ goal: "coding", runtime: "local" }));
    assert.deepEqual(out.slice(0, 3).map((r) => r.slug), ["ollama", "lm-studio", "jan"]);
    for (const r of out) assert.equal(r.category.slug, "local-open-source-ai", r.slug);
    assert.equal(localRuntimeNotice(input), null);
  });

  it("goals with local picks return only local-open-source-ai tools", () => {
    for (const goal of ["content_creation", "coding", "research", "image_generation", "business", "education", "data_analysis"]) {
      for (const experience of ["beginner", "advanced"]) {
        const { input, out } = rank(answers({ goal, experience, runtime: "local" }));
        assert.deepEqual([...allowedCategories(input)], ["local-open-source-ai"], goal);
        for (const r of out) assert.equal(r.category.slug, "local-open-source-ai", `${goal}: ${r.slug}`);
      }
    }
  });

  it("golden: video / beginner / free / local shows the notice, then cloud results", () => {
    const { input, out } = rank(answers({ goal: "video", runtime: "local" }));
    assert.equal(
      localRuntimeNotice(input),
      "We don't list any beginner-friendly tools for Video that run on your own computer, so these results are cloud tools.",
    );
    assert.deepEqual(out.slice(0, 3).map((r) => r.slug), ["capcut", "veed", "heygen"]);
    assert.ok(out.slice(0, 3).every((r) => r.defaultPick));
  });

  it("golden: audio / beginner / free / local shows the notice, then ElevenLabs, Suno, Speechify", () => {
    const { input, out } = rank(answers({ goal: "audio", runtime: "local" }));
    assert.equal(
      localRuntimeNotice(input),
      "We don't list any beginner-friendly tools for Audio & voice that run on your own computer, so these results are cloud tools.",
    );
    assert.deepEqual(out.slice(0, 3).map((r) => r.slug), ["elevenlabs", "suno", "speechify"]);
  });

  it("goals without local picks get exactly the cloud default picks", () => {
    for (const goal of ["video", "audio", "automation"]) {
      for (const experience of ["beginner", "advanced"]) {
        const picks = (runtime: string) => rank(answers({ goal, experience, runtime })).out.filter((r) => r.defaultPick).map((r) => r.slug);
        assert.deepEqual(picks("local"), picks("cloud"), `${goal}/${experience}`);
      }
    }
  });

  it("video, audio and automation with runtime=local return no local-open-source-ai tool (START-HERE 4.43)", () => {
    for (const goal of ["video", "audio", "automation"]) {
      for (const experience of ["beginner", "advanced"]) {
        for (const budget of ["free", "enterprise"]) {
          const input = quizToRecommendationInput(answers({ goal, experience, budget, runtime: "local" }));
          assert.equal(allowedCategories(input).has("local-open-source-ai"), false, goal);
          // Uncut list, so a local tool cannot hide below the twelve shown.
          const all = rankQuizRecommendations(candidatesFor(budget), input, Number.MAX_SAFE_INTEGER);
          for (const r of all) assert.notEqual(r.category.slug, "local-open-source-ai", `${goal}/${experience}/${budget}: ${r.slug}`);
        }
      }
    }
  });

  it("golden: coding + video / beginner / free / local alternates local and cloud picks, and may list local tools", () => {
    const input: RecommendationInput = { goals: ["coding", "video"], experienceLevel: "beginner", budget: "free", runtime: "local" };
    const out = rankQuizRecommendations(candidatesFor("free"), input);
    assert.deepEqual(
      out.map((r) => r.slug),
      // Re-baselined 2026-11-19 (word matching, goal counts once, primary-category tie-break):
      // wonder-dynamics-wonder-studio (gaming-creative-ai, not primary for video) drops out; kling-ai enters.
      ["ollama", "capcut", "lm-studio", "veed", "jan", "heygen", "runway", "captions", "google-veo-3-1", "higgsfield", "invideo-ai", "kling-ai"],
    );
    assert.ok(out.slice(0, 6).every((r) => r.defaultPick));
    // Coding has local picks, so the local category stays allowed next to video's cloud categories.
    assert.deepEqual([...allowedCategories(input)].sort(), ["gaming-creative-ai", "local-open-source-ai", "video-creation-editing"]);
    assert.equal(
      localRuntimeNotice(input),
      "We don't list any beginner-friendly tools for Video that run on your own computer, so the Video picks below are cloud tools.",
    );
  });

  it("the notice keeps the approved sentence when no chosen goal has local picks, with one goal or two", () => {
    assert.equal(
      localRuntimeNotice({ goals: ["automation"], runtime: "local" }),
      "We don't list any beginner-friendly tools for Automation & workflows that run on your own computer, so these results are cloud tools.",
    );
    assert.equal(
      localRuntimeNotice({ goals: ["video", "audio"], runtime: "local" }),
      "We don't list any beginner-friendly tools for Video or Audio & voice that run on your own computer, so these results are cloud tools.",
    );
    assert.equal(localRuntimeNotice({ goals: ["coding", "research"], runtime: "local" }), null);
  });

  it("audio and automation show the notice too; cloud runtime never does", () => {
    for (const goal of ["audio", "automation"]) {
      assert.ok(localRuntimeNotice(quizToRecommendationInput(answers({ goal, runtime: "local" }))), goal);
    }
    for (const { id: goal } of QUIZ_GOAL_OPTIONS) {
      assert.equal(localRuntimeNotice(quizToRecommendationInput(answers({ goal }))), null, goal);
    }
  });
});

describe("quiz ranking: the production failure (2026-11-12)", () => {
  it("content_creation / beginner / free / cloud keeps HubSpot, Doximity, InVideo and HeyGen out of the top five", () => {
    const { out } = rank(answers({ goal: "content_creation" }));
    const top5 = out.slice(0, 5).map((r) => r.slug);
    for (const bad of ["hubspot-ai", "doximity-gpt", "invideo-ai", "heygen"]) assert.ok(!top5.includes(bad), `${bad} in ${top5}`);
    assert.deepEqual(top5.slice(0, 3), ["chatgpt", "claude", "gemini"]);
  });
});

describe("quiz ranking: rules", () => {
  it("default picks are never marked above level (claude-code for an intermediate coder)", () => {
    const { out } = rank(answers({ goal: "coding", experience: "intermediate", budget: "under_20" }));
    const cc = out.find((r) => r.slug === "claude-code");
    assert.ok(cc?.defaultPick);
    assert.equal(cc.aboveDifficulty, false);
    assert.deepEqual(out.slice(0, 3).map((r) => r.slug), ["cursor", "github-copilot", "claude-code"]);
  });

  it("a pick that fails the budget filter is skipped and the next one moves up", () => {
    const { out } = rank(answers({ goal: "image_generation", experience: "advanced", budget: "free" }));
    const defaults = out.filter((r) => r.defaultPick).map((r) => r.slug);
    assert.deepEqual(defaults, ["leonardo-ai", "krea"]); // midjourney is PAID
  });

  it("two goals alternate their picks and de-duplicate", () => {
    const input: RecommendationInput = { goals: ["business", "data_analysis"], experienceLevel: "beginner", budget: "free" };
    const pool = new Set(candidatesFor("free").map((c) => c.slug));
    assert.deepEqual(
      orderedDefaultPicks(input, pool).map((p) => p.slug),
      ["chatgpt", "microsoft-copilot", "gemini", "fathom"],
    );
  });

  it("runtime=local leads chat goals with local apps, image with ComfyUI, and video keeps its cloud defaults", () => {
    assert.deepEqual(rank(answers({ goal: "research", runtime: "local" })).out.slice(0, 3).map((r) => r.slug), ["ollama", "lm-studio", "jan"]);
    assert.equal(rank(answers({ goal: "image_generation", runtime: "local" })).out[0]?.slug, "comfyui");
    assert.equal(rank(answers({ goal: "video", runtime: "local" })).out[0]?.slug, "capcut");
  });

  it("local-open-source-ai is allowed only when runtime=local and the goal has local picks", () => {
    const noLocalPicks = ["video", "audio", "automation"];
    for (const { id: goal } of QUIZ_GOAL_OPTIONS) {
      for (const experience of ["beginner", "advanced"]) {
        const cloud = quizToRecommendationInput(answers({ goal, experience }));
        const local = quizToRecommendationInput(answers({ goal, experience, runtime: "local" }));
        assert.equal(allowedCategories(cloud).has("local-open-source-ai"), false, goal);
        assert.equal(allowedCategories(local).has("local-open-source-ai"), !noLocalPicks.includes(goal), goal);
      }
    }
  });

  it("coding allows ai-apis-developer-services only for intermediate and advanced", () => {
    const of = (experience: string) => allowedCategories(quizToRecommendationInput(answers({ goal: "coding", experience })));
    assert.equal(of("beginner").has("ai-apis-developer-services"), false);
    assert.equal(of("intermediate").has("ai-apis-developer-services"), true);
    assert.equal(of("advanced").has("ai-apis-developer-services"), true);
    const { out } = rank(answers({ goal: "coding" }));
    assert.equal(out.some((r) => r.category.slug === "ai-apis-developer-services"), false);
  });

  it("no result ever comes from a never-allowed category", () => {
    for (const { id: goal } of QUIZ_GOAL_OPTIONS) {
      for (const budget of ["free", "enterprise"]) {
        const { out } = rank(answers({ goal, budget, experience: "advanced" }));
        for (const r of out) assert.ok(!(NEVER_ALLOWED_CATEGORIES as readonly string[]).includes(r.category.slug), `${goal}: ${r.slug}`);
      }
    }
  });

  it("returns at most twelve results", () => {
    for (const { id: goal } of QUIZ_GOAL_OPTIONS) assert.ok(rank(answers({ goal, budget: "enterprise" })).out.length <= 12);
  });
});

describe("quiz ranking: ties break by name, never by row order", () => {
  const base = candidatesFor("free")[0]!;
  const twin = (slug: string, name: string): Candidate => ({
    ...base,
    slug,
    name,
    category: { slug: "text-conversational-ai", name: "Text & Conversational AI" },
    primaryUse: "writing helper",
    primaryUseCases: null,
  });
  const input: RecommendationInput = { goals: ["content_creation"], experienceLevel: "beginner", budget: "free" };

  it("equal scores come back in name order whatever order they arrive in", () => {
    const rows = [twin("z-tool", "Zeta"), twin("a-tool", "alpha"), twin("m-tool", "Mu")];
    const forward = rankQuizRecommendations(rows, input).map((r) => r.slug);
    const reversed = rankQuizRecommendations([...rows].reverse(), input).map((r) => r.slug);
    assert.deepEqual(forward, ["a-tool", "m-tool", "z-tool"]);
    assert.deepEqual(reversed, forward);
  });

  it("the real catalog gives the same order however the rows are shuffled", () => {
    const rows = candidatesFor("free");
    const a = rankQuizRecommendations(rows, quizToRecommendationInput(answers({ goal: "content_creation" }))).map((r) => r.slug);
    const b = rankQuizRecommendations([...rows].reverse(), quizToRecommendationInput(answers({ goal: "content_creation" }))).map((r) => r.slug);
    assert.deepEqual(b, a);
  });
});

describe("quiz ranking: the optional runtime field", () => {
  it("a caller that sends no runtime gets exactly the cloud ordering", () => {
    for (const { id: goal } of QUIZ_GOAL_OPTIONS) {
      const withRuntime = quizToRecommendationInput(answers({ goal }));
      const { runtime, ...without } = withRuntime;
      assert.equal(runtime, "cloud");
      const rows = candidatesFor("free");
      assert.deepEqual(rankQuizRecommendations(rows, without), rankQuizRecommendations(rows, withRuntime), goal);
    }
  });

  it("the keyword scorer ignores runtime: rankScoredPlatforms is unchanged by it", () => {
    const rows = candidatesFor("free");
    const input: RecommendationInput = { goals: ["research"], budget: "free", experienceLevel: "beginner", priorities: ["offline"] };
    assert.deepEqual(rankScoredPlatforms(rows, { ...input, runtime: "local" }), rankScoredPlatforms(rows, input));
  });

  it("quizToRecommendationInput passes runtime through and omits it when absent", () => {
    assert.equal(quizToRecommendationInput(answers({ goal: "video", runtime: "local" })).runtime, "local");
    const legacy = quizToRecommendationInput({ goal: "video", experience: "beginner", budget: "free", runtime: "" });
    assert.equal("runtime" in legacy, false);
  });
});

describe("quiz ranking: equal scores, specialists first (2026-11-19)", () => {
  const base = candidatesFor("free")[0]!;
  const tool = (slug: string, name: string, category: string, primaryUse: string): Candidate => ({
    ...base,
    slug,
    name,
    category: { slug: category, name: category },
    primaryUse,
    primaryUseCases: null,
    difficultyLevel: "BEGINNER",
    costTier: "FREEMIUM",
    featured: false,
    offlineCapable: false,
    hasMobileApp: false,
    mobileWebFriendly: false,
    freeTierFeatures: "limited",
  });
  const research: RecommendationInput = { goals: ["research"], experienceLevel: "beginner", budget: "free", priorities: [] };

  it("a primary-category tool beats a popular general assistant on equal score", () => {
    // "claude" is on the Popular list; the unlisted specialist still comes first.
    const rows = [
      tool("claude", "Claude", "text-conversational-ai", "research helper"),
      tool("zz-specialist", "Zz Specialist", "research-academic-tools", "research helper"),
    ];
    const out = rankQuizRecommendations(rows, research).map((r) => r.slug);
    assert.deepEqual(out, ["zz-specialist", "claude"]);
  });

  it("within the same primary status, Popular position beats name, and listed tools beat unlisted", () => {
    const rows = [
      tool("a-unlisted", "Aardvark", "text-conversational-ai", "research helper"),
      tool("grok", "Grok", "text-conversational-ai", "research helper"),
      tool("gemini", "Gemini", "text-conversational-ai", "research helper"),
    ];
    // gemini is 3rd on the Popular list, grok 10th; the unlisted tool comes last despite its name.
    assert.deepEqual(rankQuizRecommendations(rows, research).map((r) => r.slug), ["gemini", "grok", "a-unlisted"]);
  });

  it("score still comes first: a higher-scoring secondary tool stays above a primary tool", () => {
    const rows = [
      tool("zz-specialist", "Zz Specialist", "research-academic-tools", "research helper"),
      { ...tool("free-general", "Free General", "text-conversational-ai", "research helper"), costTier: "FREE" as CostTier },
    ];
    // The "free" priority adds 10 for a FREE tool, so the secondary tool outscores the specialist.
    const input = { ...research, priorities: ["free"] };
    assert.deepEqual(rankQuizRecommendations(rows, input).map((r) => r.slug), ["free-general", "zz-specialist"]);
  });

  it("primary categories: research and data_analysis use research-academic-tools only; local adds the local category", () => {
    assert.deepEqual([...primaryCategories(research)], ["research-academic-tools"]);
    assert.deepEqual([...primaryCategories({ goals: ["data_analysis"] })], ["research-academic-tools"]);
    assert.deepEqual([...primaryCategories({ goals: ["coding"], runtime: "local" })].sort(), ["ai-coding-development", "local-open-source-ai"]);
    assert.deepEqual([...primaryCategories({ goals: ["audio", "coding"] })].sort(), ["ai-coding-development", "music-generation", "voice-speech"]);
  });

  it("every primary category is one its goal allows", () => {
    for (const { id: goal } of QUIZ_GOAL_OPTIONS) {
      const allowed = allowedCategories({ goals: [goal], experienceLevel: "beginner" });
      for (const c of primaryCategories({ goals: [goal] })) assert.ok(allowed.has(c), `${goal}: ${c}`);
    }
  });

  it("real catalog: coding beginner puts the coding specialist v0 above chatgpt and claude, and gemini-notebook is gone", () => {
    const out = rank(answers({ goal: "coding" })).out.map((r) => r.slug);
    assert.ok(out.indexOf("v0") < out.indexOf("chatgpt"), out.join(","));
    assert.ok(!out.includes("gemini-notebook"));
  });

  it("real catalog: coding / beginner / free / local is the three local defaults, no ComfyUI (START-HERE 4.41)", () => {
    assert.deepEqual(rank(answers({ goal: "coding", runtime: "local" })).out.map((r) => r.slug), ["ollama", "lm-studio", "jan"]);
  });
});

describe("quiz ranking: a tool's category counts as a goal match (2026-12-24)", () => {
  const base = candidatesFor("free")[0]!;
  // Copy with no goal keyword at all, like Antigravity CLI's "coding agent" before "coding" was a keyword.
  const silent = (slug: string, category: string): Candidate => ({
    ...base,
    slug,
    name: slug,
    category: { slug: category, name: category },
    costTier: "FREE" as CostTier,
    difficultyLevel: "BEGINNER" as Difficulty,
    primaryUse: "Helps you get things done",
    primaryUseCases: null,
  });
  const slugsFor = (a: QuizAnswers, extra: Candidate[]) => {
    const input = quizToRecommendationInput(a);
    return rankAllQuizRecommendations([...candidatesFor(input.budget!), ...extra], input).map((r) => r.slug);
  };

  it("admits a keyword-less tool from the goal's own category, with the Matches goal reason", () => {
    const extra = [silent("zz-silent-coder", "ai-coding-development")];
    const input = quizToRecommendationInput(answers({ goal: "coding" }));
    const hit = rankAllQuizRecommendations([...candidatesFor("free"), ...extra], input).find((r) => r.slug === "zz-silent-coder");
    assert.ok(hit);
    assert.ok(hit.matchReasons.includes("Matches goal"));
  });

  it("does not admit it for a goal whose category list leaves that category out", () => {
    // research-academic-tools is allowed for writing and data, but is not a match category there.
    const extra = [silent("zz-silent-papers", "research-academic-tools")];
    assert.ok(!slugsFor(answers({ goal: "content_creation" }), extra).includes("zz-silent-papers"));
    assert.ok(!slugsFor(answers({ goal: "data_analysis" }), extra).includes("zz-silent-papers"));
    assert.ok(slugsFor(answers({ goal: "research" }), extra).includes("zz-silent-papers"));
  });

  it("never overrides the category guard", () => {
    const extra = [silent("zz-silent-legal", "legal-ai"), silent("zz-silent-video", "video-creation-editing")];
    const out = slugsFor(answers({ goal: "coding" }), extra);
    assert.ok(!out.includes("zz-silent-legal"));
    assert.ok(!out.includes("zz-silent-video"));
  });

  it("developer APIs match coding for experienced answers only", () => {
    const extra = [silent("zz-silent-api", "ai-apis-developer-services")];
    assert.ok(!slugsFor(answers({ goal: "coding" }), extra).includes("zz-silent-api"));
    assert.ok(slugsFor(answers({ goal: "coding", experience: "advanced" }), extra).includes("zz-silent-api"));
  });

  it("with runtime=local a goal with local picks has no match categories: local tools still need a keyword", () => {
    const input = quizToRecommendationInput(answers({ goal: "content_creation", runtime: "local" }));
    assert.deepEqual(matchCategoriesForGoal("content_creation", input), []);
    const extra = [silent("zz-silent-local", "local-open-source-ai"), silent("zz-silent-chat", "text-conversational-ai")];
    const out = slugsFor(answers({ goal: "content_creation", runtime: "local" }), extra);
    assert.ok(!out.includes("zz-silent-local"));
    assert.ok(!out.includes("zz-silent-chat"));
  });

  it("the first page is the head of the full list", () => {
    const input = quizToRecommendationInput(answers({ goal: "business", budget: "enterprise" }));
    const pool = candidatesFor("enterprise");
    const all = rankAllQuizRecommendations(pool, input);
    assert.ok(all.length > 12);
    assert.deepEqual(rankQuizRecommendations(pool, input), all.slice(0, 12));
    assert.deepEqual(rankQuizRecommendations(pool, input, 24), all.slice(0, 24));
  });
});

describe("quiz ranking: category overrides and card notes (2026-12-24)", () => {
  const all = (a: QuizAnswers) => {
    const input = quizToRecommendationInput(a);
    return rankAllQuizRecommendations(candidatesFor(input.budget!), input);
  };

  it("every override names a category some goal allows, for a slug the snapshot files elsewhere", () => {
    const allowedSomewhere = new Set(Object.values(GOAL_CATEGORIES).flat());
    const rows = new Map(snapshotRows().map((r) => [r.slug, r]));
    for (const [slug, category] of Object.entries(QUIZ_CATEGORY_OVERRIDES)) {
      assert.ok(allowedSomewhere.has(category), `${slug}: ${category}`);
      assert.ok(rows.has(slug), `${slug} is not in the snapshot`);
      assert.notEqual(rows.get(slug)!.category?.slug, category, `${slug}: override is redundant`);
    }
  });

  it("Qwen, DeepSeek, Kimi and DeepL appear for Writing & content", () => {
    const slugs = all(answers({ goal: "content_creation" })).map((r) => r.slug);
    for (const slug of ["qwen", "deepseek", "kimi", "deepl"]) assert.ok(slugs.includes(slug), slug);
  });

  it("the rest of International & Regional AI stays out", () => {
    for (const { id: goal } of QUIZ_GOAL_OPTIONS) {
      for (const r of all(answers({ goal, budget: "enterprise", experience: "advanced" }))) {
        if (r.category.slug === "international-regional-ai") assert.ok(r.slug in QUIZ_CATEGORY_OVERRIDES, `${goal}: ${r.slug}`);
      }
    }
  });

  it("DeepL has no goal keyword, so it shows only where its quiz category is a match category", () => {
    assert.ok(!all(answers({ goal: "coding" })).some((r) => r.slug === "deepl"));
    assert.ok(!all(answers({ goal: "research" })).some((r) => r.slug === "deepl"));
  });

  it("a card note rides on `why` for a tool that is not a default pick", () => {
    const out = all(answers({ goal: "content_creation" }));
    for (const { slug, note } of QUIZ_CARD_NOTES) {
      const hit = out.find((r) => r.slug === slug);
      assert.ok(hit, slug);
      assert.equal(hit.defaultPick, false);
      assert.equal(hit.why, note);
    }
    assert.equal(out.find((r) => r.slug === "deepl")?.why, null);
  });

  it("every card note is dated, sourced, and free of prices and judgment words", () => {
    for (const n of QUIZ_CARD_NOTES) {
      assert.match(n.checkedAt, /^\d{4}-\d{2}-\d{2}$/, n.slug);
      assert.ok(n.sources.length > 0 && n.sources.every((u) => u.startsWith("https://")), n.slug);
      assert.ok(!/[$€£]/.test(n.note), n.slug);
      assert.ok(!/\b(risk|risky|unsafe|safe|beware|warning|concern|careful)\b/i.test(n.note), n.slug);
    }
  });
});

describe("quiz ranking: QUIZ_ORDER_AFTER (2027-01-01)", () => {
  it("names a tool outside Discover's Popular list and an anchor inside it", () => {
    for (const [slug, anchor] of Object.entries(QUIZ_ORDER_AFTER)) {
      assert.ok(!DISCOVER_POPULAR_SLUGS.includes(slug), `${slug} is already on the Popular list`);
      assert.ok(DISCOVER_POPULAR_SLUGS.includes(anchor), `${anchor} is not on the Popular list`);
    }
  });

  it("Qwen sits right after Grok, inside the first 12, for a beginner choosing Writing & content", () => {
    const input = quizToRecommendationInput(answers({ goal: "content_creation" }));
    const slugs = rankQuizRecommendations(candidatesFor(input.budget!), input).map((r) => r.slug);
    assert.ok(slugs.includes("grok"));
    assert.equal(slugs.indexOf("qwen"), slugs.indexOf("grok") + 1);
  });

  it("does not lift Qwen over a tool with a higher score or into a goal it does not match", () => {
    const input = quizToRecommendationInput(answers({ goal: "content_creation" }));
    const out = rankAllQuizRecommendations(candidatesFor(input.budget!), input);
    const qwen = out.findIndex((r) => r.slug === "qwen");
    for (const r of out.slice(0, qwen)) assert.ok(r.defaultPick || r.matchScore >= out[qwen].matchScore, r.slug);
    const coding = quizToRecommendationInput(answers({ goal: "coding" }));
    const codingOut = rankAllQuizRecommendations(candidatesFor(coding.budget!), coding);
    const at = codingOut.findIndex((r) => r.slug === "qwen");
    if (at >= 0) assert.ok(codingOut.slice(0, at).every((r) => r.defaultPick || r.matchScore >= codingOut[at].matchScore));
  });
});
