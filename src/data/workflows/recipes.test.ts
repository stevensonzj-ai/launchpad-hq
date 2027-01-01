import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getToolFacts } from "@/data/facts";
import { RecipeView } from "@/components/workflows/recipe-view";
import { parseDone } from "@/components/workflows/recipe-progress";
import { NO_FILTERS, filterRecipes, ownedMatches, type RecipeCardData } from "@/components/workflows/recipe-browser";
import { discontinuedPlatformSlugs, hiddenPlatformSlugs } from "@/lib/catalog-visibility";
import { renderWorkflowMarkdown } from "@/lib/markdown/render";
import { toPublicRecipe } from "@/lib/public-data/content";
import { recipeCost } from "@/lib/public-data/content-view";
import { FEED_ROWS, feedContext, feedFacts } from "@/lib/public-data/fixtures";
import { PublicWorkflow } from "@/lib/public-data/schema";
import type { FeedTools } from "@/lib/public-data/serialize";
import { assertBreadcrumbNames, buildRecipeStructuredData } from "@/lib/seo-jsonld";
import {
  RECIPES,
  RECIPE_GOALS,
  WORKFLOWS,
  getWorkflowEntry,
  listWorkflowEntries,
  recipeAllSlugs,
  recipeStepSlugs,
} from "./index";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const feed: FeedTools = { rows: FEED_ROWS, facts: feedFacts, ctx: feedContext() };
const publicRecipe = (slug: string) => {
  const workflow = toPublicRecipe(RECIPES.find((r) => r.slug === slug)!, feed);
  assert.ok(workflow.recipe);
  return { ...workflow, recipe: workflow.recipe };
};
/** Tags out, entities back to characters: the text a reader sees. */
const visibleText = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
const squash = (text: string) => text.replace(/\s+/g, " ").trim();

describe("recipe registry", () => {
  it("has unique slugs, and no slug is both a recipe and an older template", () => {
    const recipeSlugs = RECIPES.map((r) => r.slug);
    assert.equal(new Set(recipeSlugs).size, recipeSlugs.length);
    const legacy = new Set(WORKFLOWS.map((w) => w.slug));
    assert.deepEqual(recipeSlugs.filter((slug) => legacy.has(slug)), []);
  });

  it("lists every recipe and template once in the shared entry list, recipes first", () => {
    const entries = listWorkflowEntries();
    assert.equal(entries.length, RECIPES.length + WORKFLOWS.length);
    assert.deepEqual(entries.slice(0, RECIPES.length).map((e) => e.slug), RECIPES.map((r) => r.slug));
    for (const recipe of RECIPES) assert.equal(getWorkflowEntry(recipe.slug)?.format, "recipe");
    for (const workflow of WORKFLOWS) assert.equal(getWorkflowEntry(workflow.slug)?.format, "tiers");
  });
});

describe("recipe shape", () => {
  const goals = new Set<string>(RECIPE_GOALS.map((g) => g.id));
  const excluded = new Set([...discontinuedPlatformSlugs(), ...hiddenPlatformSlugs()]);

  for (const recipe of RECIPES) {
    describe(recipe.slug, () => {
      it("has two to four steps, a handoff after every step but the last", () => {
        assert.ok(recipe.steps.length >= 2 && recipe.steps.length <= 4, `${recipe.steps.length} steps`);
        recipe.steps.forEach((step, index) => {
          const last = index === recipe.steps.length - 1;
          assert.equal(Boolean(step.handoff), !last, `step ${index + 1}`);
        });
      });

      it("backs every built-in or automation handoff with a dated https source", () => {
        for (const step of recipe.steps) {
          const handoff = step.handoff;
          if (!handoff) continue;
          if (handoff.connection === "built-in" || handoff.connection === "automation") {
            assert.ok(handoff.source, `${step.label}: ${handoff.connection} handoff has no source`);
          }
          if (handoff.source) {
            assert.match(handoff.source.url, /^https:\/\//);
            assert.match(handoff.source.checkedAt, ISO_DATE);
          }
        }
      });

      it("names only tools with a live, listed fact file", () => {
        for (const slug of recipeAllSlugs(recipe)) {
          assert.ok(getToolFacts(slug), `${slug} has no fact file`);
          assert.ok(!excluded.has(slug), `${slug} is hidden or discontinued`);
        }
      });

      it("has a question-style title, a known goal, dates, sources and pitfalls", () => {
        assert.match(recipe.title, /^How to /);
        assert.ok(recipe.shortTitle.length <= 45, recipe.shortTitle);
        assert.ok(goals.has(recipe.goal));
        assert.match(recipe.lastCheckedAt, ISO_DATE);
        assert.ok(Number.isInteger(recipe.minutes) && recipe.minutes > 0);
        assert.ok(recipe.sources.length > 0);
        for (const source of recipe.sources) {
          assert.match(source.url, /^https:\/\//, source.label);
          assert.match(source.checkedAt, ISO_DATE, source.label);
          assert.ok(source.checkedAt <= recipe.lastCheckedAt, `${source.label} is dated after lastCheckedAt`);
        }
        assert.ok(recipe.pitfalls.length >= 2);
        for (const item of recipe.faq ?? []) assert.doesNotMatch(item.question, /\?\s*$/, item.question);
      });

      it("only claims a test it can show", () => {
        const outputs = recipe.test.outputs ?? [];
        assert.match(recipe.test.date, ISO_DATE);
        if (recipe.test.status === "vendor-checked") assert.equal(outputs.length, 0);
        else assert.ok(outputs.length > 0, `${recipe.test.status} with no output from the run`);
        assert.ok(recipe.test.summary.length > 40);
      });

      it("carries no model version numbers in its text", () => {
        const text = JSON.stringify({ ...recipe, sources: [], steps: recipe.steps.map((s) => ({ ...s, toolSlug: "" })) });
        assert.doesNotMatch(text, /\b(?:GPT-?\d|Claude \d|Gemini \d|Llama \d|Sonnet \d|Opus \d)/i);
      });
    });
  }
});

describe("recipe feed record, page and Markdown show the same thing", () => {
  for (const recipe of RECIPES) {
    it(recipe.slug, () => {
      const workflow = publicRecipe(recipe.slug);
      PublicWorkflow.parse(workflow);
      assert.equal(workflow.format, "recipe");
      assert.deepEqual(workflow.tiers, []);
      assert.equal(workflow.prices_removed, 0, "a sentence was dropped for typing a price");
      assert.equal(workflow.recipe.steps.length, recipe.steps.length);
      assert.equal(workflow.recipe.free_path, recipe.steps.every((s) => s.freePlan));

      const html = renderToStaticMarkup(
        createElement(RecipeView, {
          workflow,
          cost: recipeCost(workflow.recipe),
          guideSlugs: new Set(recipeStepSlugs(recipe)),
        }),
      );
      const page = visibleText(html);
      const markdown = squash(renderWorkflowMarkdown(workflow));
      const shown = [
        workflow.title,
        workflow.description,
        workflow.recipe.result,
        ...workflow.recipe.needs,
        ...workflow.recipe.pitfalls,
        workflow.recipe.test.summary,
        ...workflow.recipe.test.outputs.map((o) => o.text),
        ...workflow.recipe.faq.flatMap((f) => [f.question, f.answer]),
        ...workflow.recipe.sources.map((s) => s.label),
        ...workflow.recipe.steps.flatMap((step) => [
          step.label,
          step.start_with,
          step.action,
          step.you_get,
          step.check,
          ...(step.prompt ? [step.prompt] : []),
          ...step.swaps.flatMap((swap) => [swap.name, swap.why]),
          ...(step.handoff ? [step.handoff.carries, step.handoff.how] : []),
        ]),
      ];
      for (const text of shown) {
        assert.ok(page.includes(squash(text)), `page is missing: ${text.slice(0, 80)}`);
        assert.ok(markdown.includes(squash(text)), `Markdown is missing: ${text.slice(0, 80)}`);
      }
      assert.doesNotMatch(page, /\{\{/);
      for (const step of workflow.recipe.steps) {
        assert.ok(html.includes(`id="step-${step.order}"`));
        if (step.tool) assert.ok(html.includes(`href="/platform/${step.tool.slug}"`), step.tool.slug);
      }
      for (const source of workflow.recipe.sources) assert.ok(html.includes(`href="${source.url}"`), source.url);
    });
  }
});

describe("recipe cost", () => {
  it("says so when every step is free, and lists one line per step", () => {
    const recipe = publicRecipe("blog-post-generator").recipe;
    const cost = recipeCost(recipe);
    assert.equal(cost.freePath, true);
    assert.equal(cost.summary, "Every step works on a free plan.");
    assert.equal(cost.lines.length, recipe.steps.length);
  });

  it("names the paid step with its catalog price and never adds prices up", () => {
    const recipe = structuredClone(publicRecipe("blog-post-generator").recipe);
    recipe.steps[1].works_on_free_plan = false;
    recipe.steps[1].tool!.starting_price = "Free, from $20/month";
    const cost = recipeCost(recipe);
    assert.equal(cost.freePath, false);
    assert.equal(cost.summary, `One step needs a paid plan: ${recipe.steps[1].tool!.name} (Free, from $20/month).`);
    recipe.steps[1].tool!.starting_price = "See pricing";
    assert.equal(recipeCost(recipe).summary, `One step needs a paid plan: ${recipe.steps[1].tool!.name}.`);
  });

  it("handles a step with no catalog tool", () => {
    const cost = recipeCost(publicRecipe("video-editing").recipe);
    const camera = cost.lines.find((line) => line.slug === null);
    assert.ok(camera);
    assert.equal(camera.startingPrice, null);
  });
});

describe("recipe structured data", () => {
  it("emits breadcrumbs, a HowTo with one step per tool, and the FAQ", () => {
    const workflow = publicRecipe("meeting-intelligence");
    const data = buildRecipeStructuredData({
      slug: workflow.slug,
      title: workflow.title,
      description: workflow.description,
      goal: workflow.recipe.goal,
      lastCheckedAt: workflow.recipe.last_checked_at,
      minutes: workflow.recipe.time_minutes,
      needs: workflow.recipe.needs,
      steps: workflow.recipe.steps.map((s) => ({
        label: s.label,
        action: s.action,
        toolName: s.name,
        toolSlug: s.tool?.slug ?? null,
      })),
      faq: workflow.recipe.faq,
    });
    assertBreadcrumbNames(data);
    const graph = data["@graph"] as Array<Record<string, unknown>>;
    const howTo = graph.find((node) => node["@type"] === "HowTo")!;
    assert.equal((howTo.step as unknown[]).length, workflow.recipe.steps.length);
    assert.equal(howTo.totalTime, "PT10M");
    assert.equal(howTo.estimatedCost, undefined);
    const faq = graph.find((node) => node["@type"] === "FAQPage")!;
    assert.equal((faq.mainEntity as unknown[]).length, workflow.recipe.faq.length);
    assert.ok(workflow.recipe.faq.every((item) => item.question.endsWith("?")));
  });
});

describe("recipe index filters", () => {
  const card = (slug: string, over: Partial<RecipeCardData>): RecipeCardData => ({
    slug,
    shortTitle: slug,
    description: "",
    goal: "writing",
    freePath: true,
    minutes: 30,
    timeEstimate: "",
    testStatus: "tested",
    steps: [
      { role: "A", name: "Gemini", slug: "gemini" },
      { role: "B", name: "ChatGPT", slug: "chatgpt" },
    ],
    ...over,
  });
  const cards = [
    card("free-two", {}),
    card("paid-three", {
      freePath: false,
      minutes: 90,
      steps: [
        { role: "A", name: "Fathom", slug: "fathom" },
        { role: "B", name: "Your phone camera" },
        { role: "C", name: "ChatGPT", slug: "chatgpt" },
      ],
    }),
  ];
  const slugs = (filters: Partial<typeof NO_FILTERS>) =>
    filterRecipes(cards, { ...NO_FILTERS, ...filters }).map((c) => c.slug);

  it("shows everything with no filters", () => assert.deepEqual(slugs({}), ["free-two", "paid-three"]));
  it("filters to free paths", () => assert.deepEqual(slugs({ freeOnly: true }), ["free-two"]));
  it("filters by tools the reader already uses", () => {
    assert.deepEqual(slugs({ owned: ["fathom"] }), ["paid-three"]);
    assert.deepEqual(slugs({ owned: ["chatgpt"] }), ["free-two", "paid-three"]);
    assert.deepEqual(slugs({ owned: ["claude"] }), []);
    assert.equal(ownedMatches(cards[0], ["gemini", "chatgpt", "fathom"]), 2);
  });
  it("filters by number of steps and by time", () => {
    assert.deepEqual(slugs({ toolCount: 3 }), ["paid-three"]);
    assert.deepEqual(slugs({ maxMinutes: 60 }), ["free-two"]);
    assert.deepEqual(slugs({ maxMinutes: 15 }), []);
  });
});

describe("recipe tick-off storage", () => {
  it("keeps only whole step numbers inside the recipe, once each, in order", () => {
    assert.deepEqual(parseDone("", 3), []);
    assert.deepEqual(parseDone("3,1,1", 3), [1, 3]);
    assert.deepEqual(parseDone("0,4,x,2", 3), [2]);
  });
});
