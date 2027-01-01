/**
 * /data/v1 content records: guides, workflows, models and the quiz.
 *
 * Tool mentions resolve through the serializer (`citedToolSummary`), so a
 * tool's price here is always the one /data/v1/tools/{slug}.json serves.
 * Hidden and discontinued tools are dropped, as in the feed's
 * `alternatives`. Editorial prose goes through `proseCleaner`, which drops
 * any sentence that still types a price by hand (price-guard.test.ts keeps
 * that at zero), and then price tokens are filled in from the catalog by
 * the same resolver the HTML pages use (content-view.ts).
 *
 * Model API prices are the exception: no catalog row carries them. They
 * come from the model registry (src/data/models), the same values and
 * formatter the /models pages render, and are null unless verified.
 */
import { listModelFamilies, getModelFamilyBySlug, type ModelVersion, type PlatformModelFamily } from "@/data/models";
import { CLAUDE_VS_GPT, CLAUDE_VS_GPT_PATH } from "@/data/models/claude-vs-gpt";
import type { PriceFact, TokenFact } from "@/data/models/types";
import {
  getStaticTutorialForPlatform,
  listRegisteredTutorials,
  tutorialGuidePath,
  type PlatformTutorialData,
} from "@/data/tutorials";
import { PLATFORM_REDIRECTS, RETIRED_GUIDE_SLUGS } from "@/lib/catalog-redirects";
import { isHiddenPlatform } from "@/lib/catalog-visibility";
import type { WorkflowTemplate, WorkflowTier } from "@/data/workflows/types";
import { RECIPE_GOALS, type RecipeSource, type WorkflowRecipe } from "@/data/workflows/recipe-types";
import { RECIPES, getRecipeBySlug } from "@/data/workflows/recipes";
import { WORKFLOWS, getWorkflowBySlug } from "@/data/workflows/workflows";
import { listWorkflowEntries, type WorkflowEntry } from "@/data/workflows/entries";
import { formatPriceFact } from "@/lib/model-facts";
import { QUIZ_MAX_GOALS, QUIZ_QUESTION_COUNT, quizToRecommendationInput, type QuizAnswers } from "@/lib/quiz-map";
import { QUIZ_QUESTIONS } from "@/lib/quiz-options";
import { costTiersForBudget, goalKeywords } from "@/lib/recommendations-score";
import { absoluteUrl } from "@/lib/site";
import { dataUrl } from "./compare";
import { tokenText, type TextResolver } from "./content-view";
import { PRICING_NOTE, proseCleaner, type ProseCleaner } from "./prose";
import {
  SCHEMA_VERSION,
  type PublicGuideIndexT,
  type PublicGuideT,
  type PublicModelCompareT,
  type PublicModelFamilyT,
  type PublicModelsIndexT,
  type PublicModelVersionT,
  type PublicQuizT,
  type PublicToolSummaryT,
  type PublicWorkflowIndexT,
  type PublicWorkflowT,
} from "./schema";
import {
  FEED_ATTRIBUTION,
  FEED_LICENSE,
  citableRow,
  citedToolSummary,
  isExcludedSlug,
  type FeedTools,
} from "./serialize";

const footer = (feed: FeedTools) => ({
  generated_at: feed.ctx.generatedAt,
  sponsored: false as const,
  attribution: FEED_ATTRIBUTION,
});

const priced = (prose: ProseCleaner) => ({ prices_removed: prose.removed, pricing_note: PRICING_NOTE });

/**
 * Feed prose: typed prices dropped first, then catalog price tokens filled
 * in (so a token-filled price is never mistaken for a typed one).
 */
function feedProse(feed: FeedTools): ProseCleaner {
  const prose = proseCleaner();
  const fill: TextResolver = tokenText(feed);
  const text = (value: string | null | undefined) => {
    const cleaned = prose.text(value);
    return cleaned === null ? null : fill(cleaned);
  };
  return {
    text,
    list: (values) => (values ?? []).map(text).filter((v): v is string => v !== null),
    get removed() {
      return prose.removed;
    },
  };
}

// ---------------------------------------------------------------- guides

/** Guides the feed lists: the tool's guide_url is set (registered, not retired, listed, not discontinued). */
export function feedGuides(feed: FeedTools, tutorials: PlatformTutorialData[] = listRegisteredTutorials()) {
  return tutorials
    .filter((t) => citableRow(t.platformSlug, feed) && feed.ctx.hasGuide(t.platformSlug))
    .sort((a, b) => a.title.localeCompare(b.title));
}

export type GuideSlugResolution =
  | { kind: "guide"; slug: string }
  | { kind: "redirect"; slug: string }
  | { kind: "not_found" };

/**
 * `/data/v1/guides/{slug}.json`: a registered guide, a duplicate slug that
 * 301s to its canonical tool's guide (as /data/v1/tools does), or nothing.
 * Retired guides 404 here; their HTML 301s to the platform page instead.
 */
export function resolveGuideSlug(slug: string | null): GuideSlugResolution {
  if (!slug) return { kind: "not_found" };
  const moved = PLATFORM_REDIRECTS[slug];
  if (moved) return getStaticTutorialForPlatform(moved) ? { kind: "redirect", slug: moved } : { kind: "not_found" };
  if (isHiddenPlatform(slug) || RETIRED_GUIDE_SLUGS.includes(slug)) return { kind: "not_found" };
  return getStaticTutorialForPlatform(slug) ? { kind: "guide", slug } : { kind: "not_found" };
}

/** A whereToNext / internal link, or null if it points at a hidden or discontinued tool. */
function guideLink(item: PlatformTutorialData["whereToNext"][number], feed: FeedTools) {
  const href = item.categorySlug ? `/discover?category=${item.categorySlug}` : item.href;
  if (!href) return null;
  const platform = /^\/platform\/([^/?#]+)/.exec(href)?.[1];
  if (platform && isExcludedSlug(platform, feed)) return null;
  return { label: item.label, url: href.startsWith("/") ? absoluteUrl(href) : href };
}

export function toPublicGuide(tutorial: PlatformTutorialData, feed: FeedTools): PublicGuideT | null {
  const tool = citedToolSummary(tutorial.platformSlug, feed);
  if (!tool || !feed.ctx.hasGuide(tutorial.platformSlug)) return null;
  const prose = feedProse(feed);
  const setup = tutorial.gettingSetUpSafely;
  const firstSteps = prose.list(tutorial.firstSteps?.steps ?? []);
  const guide: Omit<PublicGuideT, "prices_removed" | "pricing_note" | "generated_at" | "sponsored" | "attribution"> = {
    schema_version: SCHEMA_VERSION,
    slug: tutorial.platformSlug,
    url: absoluteUrl(tutorialGuidePath(tutorial.platformSlug)),
    data_url: dataUrl(`/guides/${tutorial.platformSlug}.json`),
    title: tutorial.title,
    tagline: prose.text(tutorial.tagline) ?? "",
    archetype: tutorial.archetype,
    last_reviewed_at: tutorial.lastReviewedAt,
    changelog_url: tutorial.changelogUrl ?? null,
    how_it_works: prose.text(tutorial.howItWorks),
    first_steps: firstSteps.length
      ? { steps: firstSteps, source_url: tutorial.firstSteps?.sourceUrl ?? null }
      : null,
    privacy_summary: prose.text(tutorial.privacySummary),
    plan_advice: prose.text(tutorial.planAdvice),
    what_it_is: prose.list(tutorial.whatItIs),
    before_you_start: prose.list(tutorial.beforeYouStart),
    getting_set_up_safely: setup
      ? {
          official_source: setup.officialSource,
          body: prose.list(setup.body),
          vendor_docs_url: setup.vendorDocsUrl ?? null,
        }
      : null,
    security: tutorial.security.flatMap((block): PublicGuideT["security"] => {
      if (block.kind === "text") {
        const text = prose.text(block.text);
        return text ? [{ kind: "text" as const, text }] : [];
      }
      const items = prose.list(block.items);
      return items.length ? [{ kind: "list" as const, label: block.label, items }] : [];
    }),
    triad: {
      best_at: prose.list(tutorial.triad.bestAt),
      okay_at: prose.list(tutorial.triad.okayAt),
      avoid: prose.list(tutorial.triad.avoid),
    },
    starter_actions: tutorial.starterActions.map((action) => ({
      title: prose.text(action.title) ?? "",
      what_it_does: prose.text(action.whatItDoes),
      why_here: prose.text(action.whyHere),
      tweak: prose.text(action.tweak),
      prompt: prose.text(action.prompt),
    })),
    pitfalls: prose.list(tutorial.pitfalls),
    where_to_next: tutorial.whereToNext.flatMap((item) => guideLink(item, feed) ?? []),
    tool,
  };
  return { ...guide, ...priced(prose), ...footer(feed) };
}

export function toPublicGuideIndex(feed: FeedTools): PublicGuideIndexT {
  const guides = feedGuides(feed).map((t) => {
    const tool = citedToolSummary(t.platformSlug, feed)!;
    return {
      slug: t.platformSlug,
      title: t.title,
      tool_name: tool.name,
      category: tool.category,
      last_reviewed_at: t.lastReviewedAt,
      url: absoluteUrl(tutorialGuidePath(t.platformSlug)),
      data_url: dataUrl(`/guides/${t.platformSlug}.json`),
    };
  });
  return {
    schema_version: SCHEMA_VERSION,
    generated_at: feed.ctx.generatedAt,
    url: absoluteUrl("/tutorials"),
    count: guides.length,
    guides,
    attribution: FEED_ATTRIBUTION,
    license: FEED_LICENSE,
  };
}

// ------------------------------------------------------------- workflows

function workflowTier(tier: WorkflowTier, feed: FeedTools, prose: ProseCleaner): PublicWorkflowT["tiers"][number] {
  return {
    id: tier.id,
    name: tier.name,
    tagline: prose.text(tier.tagline) ?? "",
    time_estimate: tier.timeEstimate ?? null,
    result: prose.text(tier.result),
    tools: tier.tools
      .filter((tool) => !(tool.slug && isExcludedSlug(tool.slug, feed)))
      .map((tool) => ({
        name: tool.name,
        rationale: prose.text(tool.rationale),
        tool: citedToolSummary(tool.slug, feed),
      })),
    steps: (tier.steps ?? [])
      .filter((step) => !(step.toolSlug && isExcludedSlug(step.toolSlug, feed)))
      .map((step) => ({
        order: step.order,
        label: step.label,
        name: step.name ?? null,
        action: prose.text(step.action),
        prompt: prose.text(step.prompt),
        tool: citedToolSummary(step.toolSlug, feed),
      })),
  };
}

export function toPublicWorkflow(workflow: WorkflowTemplate, feed: FeedTools): PublicWorkflowT {
  const prose = feedProse(feed);
  const tiers = (["optimal", "hybrid", "budget"] as const).map((id) => workflowTier(workflow.tiers[id], feed, prose));
  return {
    schema_version: SCHEMA_VERSION,
    slug: workflow.slug,
    url: absoluteUrl(`/workflows/${workflow.slug}`),
    data_url: dataUrl(`/workflows/${workflow.slug}.json`),
    title: workflow.title,
    short_title: workflow.title,
    description: prose.text(workflow.description) ?? "",
    tags: [...workflow.tags],
    format: "tiers",
    recipe: null,
    tiers,
    ...priced(prose),
    ...footer(feed),
  };
}

const recipeSource = (source: RecipeSource) => ({ label: source.label, url: source.url, checked_at: source.checkedAt });

/** True when every step, as written, works on its tool's free plan. */
export function recipeIsFreePath(recipe: WorkflowRecipe): boolean {
  return recipe.steps.every((step) => step.freePlan);
}

/** A recipe in the PublicWorkflow envelope: `format` is "recipe" and `tiers` is empty. */
export function toPublicRecipe(recipe: WorkflowRecipe, feed: FeedTools): PublicWorkflowT {
  const prose = feedProse(feed);
  const text = (value: string) => prose.text(value) ?? "";
  const goal = RECIPE_GOALS.find((g) => g.id === recipe.goal);
  return {
    schema_version: SCHEMA_VERSION,
    slug: recipe.slug,
    url: absoluteUrl(`/workflows/${recipe.slug}`),
    data_url: dataUrl(`/workflows/${recipe.slug}.json`),
    title: recipe.title,
    short_title: recipe.shortTitle,
    description: text(recipe.description),
    tags: [...recipe.tags],
    format: "recipe",
    recipe: {
      goal: { slug: recipe.goal, name: goal?.label ?? recipe.goal },
      audience: text(recipe.audience),
      time_estimate: recipe.timeEstimate,
      time_minutes: recipe.minutes,
      needs: prose.list(recipe.needs),
      result: text(recipe.result),
      example: recipe.example ? { input: text(recipe.example.input), output: text(recipe.example.output) } : null,
      free_path: recipeIsFreePath(recipe),
      steps: recipe.steps.map((step, index) => ({
        order: index + 1,
        role: step.role,
        label: step.label,
        name: step.name,
        works_on_free_plan: step.freePlan,
        start_with: text(step.startWith),
        action: text(step.action),
        prompt: prose.text(step.prompt),
        you_get: text(step.youGet),
        check: text(step.check),
        tool: citedToolSummary(step.toolSlug, feed),
        swaps: (step.swaps ?? [])
          .filter((swap) => !(swap.toolSlug && isExcludedSlug(swap.toolSlug, feed)))
          .map((swap) => ({
            kind: swap.kind,
            name: swap.name,
            why: text(swap.why),
            tool: citedToolSummary(swap.toolSlug, feed),
          })),
        handoff: step.handoff
          ? {
              connection: step.handoff.connection,
              carries: text(step.handoff.carries),
              how: text(step.handoff.how),
              source: step.handoff.source ? recipeSource(step.handoff.source) : null,
            }
          : null,
      })),
      pitfalls: prose.list(recipe.pitfalls),
      faq: (recipe.faq ?? []).map((item) => ({ question: `${item.question}?`, answer: text(item.answer) })),
      last_checked_at: recipe.lastCheckedAt,
      sources: recipe.sources.map(recipeSource),
      test: {
        status: recipe.test.status,
        date: recipe.test.date,
        summary: text(recipe.test.summary),
        outputs: (recipe.test.outputs ?? []).map((o) => ({ label: o.label, text: o.text })),
      },
    },
    tiers: [],
    ...priced(prose),
    ...footer(feed),
  };
}

/** The feed record for a workflow slug, whichever shape it is stored in. */
export function publicWorkflowForSlug(slug: string, feed: FeedTools): PublicWorkflowT | undefined {
  const recipe = getRecipeBySlug(slug);
  if (recipe) return toPublicRecipe(recipe, feed);
  const workflow = getWorkflowBySlug(slug);
  return workflow ? toPublicWorkflow(workflow, feed) : undefined;
}

/** Every workflow's feed record: recipes first, then the older templates. */
export function allPublicWorkflows(feed: FeedTools): PublicWorkflowT[] {
  return [...RECIPES.map((r) => toPublicRecipe(r, feed)), ...WORKFLOWS.map((w) => toPublicWorkflow(w, feed))];
}

export function toPublicWorkflowIndex(
  generatedAt: string,
  entries: WorkflowEntry[] = listWorkflowEntries(),
): PublicWorkflowIndexT {
  return {
    schema_version: SCHEMA_VERSION,
    generated_at: generatedAt,
    url: absoluteUrl("/workflows"),
    count: entries.length,
    workflows: entries.map((w) => ({
      slug: w.slug,
      title: w.title,
      short_title: w.shortTitle,
      description: proseCleaner().text(w.description) ?? "",
      tags: [...w.tags],
      format: w.format,
      last_checked_at: w.lastCheckedAt,
      url: absoluteUrl(`/workflows/${w.slug}`),
      data_url: dataUrl(`/workflows/${w.slug}.json`),
    })),
    attribution: FEED_ATTRIBUTION,
    license: FEED_LICENSE,
  };
}

// ---------------------------------------------------------------- models

function tokenFact(fact: TokenFact) {
  return { tokens: fact.verified ? fact.tokens : null, verified: fact.verified, note: fact.note ?? null };
}

/** The models page's value and text; the note qualifies this price, so it stays. */
function priceFact(fact: PriceFact) {
  return {
    usd_per_million: fact.verified ? fact.usdPerMillion : null,
    price_text: formatPriceFact(fact),
    verified: fact.verified,
    note: fact.note ?? null,
  };
}

export function toPublicModelVersion(version: ModelVersion, prose: ProseCleaner): PublicModelVersionT {
  return {
    id: version.id,
    name: version.name,
    api_id: version.apiId ?? null,
    release_date: version.releaseDate,
    release_date_verified: version.releaseDateVerified,
    status: version.status,
    role: version.role,
    context_window: tokenFact(version.contextWindow),
    max_output: tokenFact(version.maxOutput),
    api_price_input: priceFact(version.apiPriceInput),
    api_price_output: priceFact(version.apiPriceOutput),
    // Consumer plans are tool prices: those live in the tool records.
    consumer_access: { summary: prose.text(version.consumerAccess.summary), verified: version.consumerAccess.verified },
    strengths: prose.list(version.strengths),
    best_for: prose.text(version.bestFor),
    caveats: prose.list(version.caveats),
    sources: version.sourceUrls.map((s) => ({ label: s.label, url: s.url })),
  };
}

function familyTools(family: PlatformModelFamily, feed: FeedTools): PublicToolSummaryT[] {
  return family.platformSlugs.flatMap((slug) => citedToolSummary(slug, feed) ?? []);
}

export function toPublicModelFamily(family: PlatformModelFamily, feed: FeedTools): PublicModelFamilyT {
  const prose = proseCleaner();
  return {
    schema_version: SCHEMA_VERSION,
    slug: family.familySlug,
    url: absoluteUrl(`/models/${family.familySlug}`),
    data_url: dataUrl(`/models/${family.familySlug}.json`),
    name: family.displayName,
    vendor: family.vendor,
    last_verified_at: family.lastVerifiedAt,
    which_to_use: prose.list(family.whichToUse),
    versions: family.versions.map((v) => toPublicModelVersion(v, prose)),
    sources: family.sources.map((s) => ({ label: s.label, url: s.url })),
    tools: familyTools(family, feed),
    ...priced(prose),
    ...footer(feed),
  };
}

export function toPublicModelsIndex(generatedAt: string): PublicModelsIndexT {
  return {
    schema_version: SCHEMA_VERSION,
    generated_at: generatedAt,
    url: absoluteUrl("/models"),
    families: listModelFamilies().map((family) => ({
      slug: family.familySlug,
      name: family.displayName,
      vendor: family.vendor,
      last_verified_at: family.lastVerifiedAt,
      url: absoluteUrl(`/models/${family.familySlug}`),
      data_url: dataUrl(`/models/${family.familySlug}.json`),
    })),
    compare: [
      {
        slug: CLAUDE_VS_GPT.slug,
        title: CLAUDE_VS_GPT.title,
        description: CLAUDE_VS_GPT.description,
        url: absoluteUrl(CLAUDE_VS_GPT_PATH),
        data_url: dataUrl(`/models/compare/${CLAUDE_VS_GPT.slug}.json`),
      },
    ],
    attribution: FEED_ATTRIBUTION,
    license: FEED_LICENSE,
  };
}

/** Claude vs GPT, the same rows the page renders. Null if a family or version is missing. */
export function toPublicClaudeVsGpt(feed: FeedTools): PublicModelCompareT | null {
  const claude = getModelFamilyBySlug(CLAUDE_VS_GPT.families.claude);
  const gpt = getModelFamilyBySlug(CLAUDE_VS_GPT.families.gpt);
  if (!claude || !gpt) return null;
  const prose = proseCleaner();
  const rows: PublicModelCompareT["rows"] = [];
  for (const row of CLAUDE_VS_GPT.rows) {
    const c = claude.versions.find((v) => v.id === row.claudeId);
    const g = gpt.versions.find((v) => v.id === row.gptId);
    if (!c || !g) continue; // the page skips the row too
    rows.push({ label: row.label, claude: toPublicModelVersion(c, prose), gpt: toPublicModelVersion(g, prose) });
  }
  const slugs = [...new Set([...claude.platformSlugs, ...gpt.platformSlugs])];
  return {
    schema_version: SCHEMA_VERSION,
    slug: CLAUDE_VS_GPT.slug,
    url: absoluteUrl(CLAUDE_VS_GPT_PATH),
    data_url: dataUrl(`/models/compare/${CLAUDE_VS_GPT.slug}.json`),
    title: CLAUDE_VS_GPT.title,
    description: CLAUDE_VS_GPT.description,
    last_verified_at: { claude: claude.lastVerifiedAt, gpt: gpt.lastVerifiedAt },
    rows,
    families: [claude, gpt].map((f) => ({
      slug: f.familySlug,
      name: f.displayName,
      url: absoluteUrl(`/models/${f.familySlug}`),
      data_url: dataUrl(`/models/${f.familySlug}.json`),
    })),
    tools: slugs.flatMap((slug) => citedToolSummary(slug, feed) ?? []),
    ...priced(prose),
    ...footer(feed),
  };
}

// ------------------------------------------------------------------ quiz

/** Priorities one answer adds, computed by the real mapping (not restated). */
function prioritiesFor(patch: Partial<QuizAnswers>): string[] {
  // A neutral baseline: no option here adds a priority on its own.
  const base: QuizAnswers = { goal: "content_creation", experience: "intermediate", budget: "under_50", runtime: "cloud" };
  return quizToRecommendationInput({ ...base, ...patch }).priorities ?? [];
}

const optionsOf = (id: (typeof QUIZ_QUESTIONS)[number]["id"]) =>
  QUIZ_QUESTIONS.find((q) => q.id === id)?.options ?? [];

/** Questions, options and scoring map only. No answers, results or users. */
export function toPublicQuiz(): PublicQuizT {
  return {
    schema_version: SCHEMA_VERSION,
    url: absoluteUrl("/quiz"),
    data_url: dataUrl("/quiz.json"),
    results_url: absoluteUrl("/quiz/results"),
    question_count: QUIZ_QUESTION_COUNT,
    max_goals: QUIZ_MAX_GOALS,
    questions: QUIZ_QUESTIONS.map((q) => ({
      id: q.id,
      prompt: q.prompt,
      hint: q.hint ?? null,
      multiple: q.id === "goals",
      options: q.options.map((o) => ({ id: o.id, label: o.label })),
    })),
    mapping: {
      note:
        "How answers become recommendation inputs: goals match tools by these keywords, budget limits the cost tiers considered, and the other answers add ranking priorities. Scoring also weighs each tool's difficulty against the experience answer, plus an editorial featured flag that is not a sponsor flag. Hand-picked default tools for each goal and experience level lead the results when they fit the budget; no affiliate tool is ever a default pick. Other tools must match a chosen goal, by one of its keywords or by sitting in one of that goal's own categories, and come from a category that goal allows (a few consumer tools from the International & Regional category are treated as chat assistants for this); ties go first to tools from the goal's main categories, then to Discover's Popular order, then by name.",
      goals: Object.fromEntries(optionsOf("goals").map((o) => [o.id, { keywords: [...(goalKeywords[o.id] ?? [])] }])),
      experience: Object.fromEntries(
        optionsOf("experience").map((o) => [o.id, { priorities: prioritiesFor({ experience: o.id }) }]),
      ),
      budget: Object.fromEntries(
        optionsOf("budget").map((o) => [
          o.id,
          { cost_tiers: [...costTiersForBudget(o.id)], priorities: prioritiesFor({ budget: o.id }) },
        ]),
      ),
      runtime: Object.fromEntries(optionsOf("runtime").map((o) => [o.id, { priorities: prioritiesFor({ runtime: o.id }) }])),
    },
    sponsored: false,
    attribution: FEED_ATTRIBUTION,
  };
}
