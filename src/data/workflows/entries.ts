/**
 * One list of every workflow page, whichever shape it is stored in: the
 * recipes in `./recipes/` and the older three-tier templates in
 * `./workflows.ts`. Sitemap, llms.txt, the feed index, tool-page links and
 * the quiz read this, so a page never drops out while it is being rewritten.
 *
 * Dependency-free (no "@/lib" imports).
 */
import type { WorkflowRecipe } from "./recipe-types";
import { RECIPES } from "./recipes";
import type { WorkflowTemplate } from "./types";
import { WORKFLOWS } from "./workflows";

export type WorkflowEntry = {
  slug: string;
  format: "recipe" | "tiers";
  title: string;
  /** Short name for links and cards. Same as `title` for a tier template. */
  shortTitle: string;
  description: string;
  tags: string[];
  /** Catalog slugs on the recommended path (recipe) or in any tier (template). */
  toolSlugs: string[];
  /** YYYY-MM-DD for a recipe; tier templates carry no date. */
  lastCheckedAt: string | null;
};

const unique = (slugs: (string | undefined)[]): string[] => [...new Set(slugs.filter((s): s is string => Boolean(s)))];

/** Catalog slugs of the tools a recipe's steps use, in step order. */
export function recipeStepSlugs(recipe: WorkflowRecipe): string[] {
  return unique(recipe.steps.map((s) => s.toolSlug));
}

/** Catalog slugs a recipe offers as swaps, in step order. */
export function recipeSwapSlugs(recipe: WorkflowRecipe): string[] {
  return unique(recipe.steps.flatMap((s) => (s.swaps ?? []).map((swap) => swap.toolSlug)));
}

/** Every catalog slug a recipe names: steps first, then swaps. */
export function recipeAllSlugs(recipe: WorkflowRecipe): string[] {
  return unique([...recipeStepSlugs(recipe), ...recipeSwapSlugs(recipe)]);
}

/** Every catalog slug a tier template names, in tier order. */
export function templateSlugs(workflow: WorkflowTemplate): string[] {
  return unique(
    Object.values(workflow.tiers).flatMap((tier) => [
      ...tier.tools.map((t) => t.slug),
      ...(tier.steps ?? []).map((s) => s.toolSlug),
    ]),
  );
}

/** The name a recipe uses for a tool: the step's, else the swap's. */
export function recipeToolName(recipe: WorkflowRecipe, slug: string): string | undefined {
  const step = recipe.steps.find((s) => s.toolSlug === slug);
  if (step) return step.name;
  for (const s of recipe.steps) {
    const swap = (s.swaps ?? []).find((item) => item.toolSlug === slug);
    if (swap) return swap.name;
  }
  return undefined;
}

export function recipeEntry(recipe: WorkflowRecipe): WorkflowEntry {
  return {
    slug: recipe.slug,
    format: "recipe",
    title: recipe.title,
    shortTitle: recipe.shortTitle,
    description: recipe.description,
    tags: [...recipe.tags],
    toolSlugs: recipeStepSlugs(recipe),
    lastCheckedAt: recipe.lastCheckedAt,
  };
}

export function templateEntry(workflow: WorkflowTemplate): WorkflowEntry {
  return {
    slug: workflow.slug,
    format: "tiers",
    title: workflow.title,
    shortTitle: workflow.title,
    description: workflow.description,
    tags: [...workflow.tags],
    toolSlugs: templateSlugs(workflow),
    lastCheckedAt: null,
  };
}

/** Recipes first, then the templates not yet rewritten. */
export function listWorkflowEntries(): WorkflowEntry[] {
  return [...RECIPES.map(recipeEntry), ...WORKFLOWS.map(templateEntry)];
}

export function getWorkflowEntry(slug: string): WorkflowEntry | undefined {
  return listWorkflowEntries().find((e) => e.slug === slug);
}
