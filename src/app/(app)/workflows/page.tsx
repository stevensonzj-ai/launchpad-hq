import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { RECIPE_GOALS, getAllRecipes, getAllWorkflows } from "@/data/workflows";
import type { WorkflowRecipe } from "@/data/workflows";
import { WorkflowCard } from "@/components/workflows/workflow-card";
import { RecipeBrowser, type RecipeCardData } from "@/components/workflows/recipe-browser";
import { JsonLd } from "@/components/seo/json-ld";
import { buildWorkflowIndexStructuredData } from "@/lib/seo-jsonld";
import { publicPageMetadata, withFeedAlternate } from "@/lib/seo-metadata";

export const metadata = withFeedAlternate(
  publicPageMetadata({
    title: "AI workflows: step-by-step recipes that chain tools together | Launchpad HQ",
    description:
      "Step-by-step recipes for real jobs, each using two to four AI tools in order. Every recipe shows how work moves from one tool to the next, what it costs, and whether we ran it ourselves.",
    path: "/workflows",
  }),
  "/workflows/index.json",
);

function cardData(recipe: WorkflowRecipe): RecipeCardData {
  return {
    slug: recipe.slug,
    shortTitle: recipe.shortTitle,
    description: recipe.description,
    goal: recipe.goal,
    freePath: recipe.steps.every((step) => step.freePlan),
    minutes: recipe.minutes,
    timeEstimate: recipe.timeEstimate,
    testStatus: recipe.test.status,
    steps: recipe.steps.map((step) => ({ role: step.role, name: step.name, slug: step.toolSlug })),
  };
}

export default async function WorkflowsPage() {
  const recipes = getAllRecipes();
  const templates = getAllWorkflows();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <JsonLd
        data={buildWorkflowIndexStructuredData([
          ...recipes.map((r) => ({ title: r.title, slug: r.slug })),
          ...templates.map((w) => ({ title: w.title, slug: w.slug })),
        ])}
      />
      <Link
        href="/discover"
        className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm text-gray-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Discover
      </Link>

      <div className="mb-8">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
            <Layers className="h-7 w-7 text-orange-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Workflows</h1>
            <p className="mt-1 text-gray-300">Recipes that chain AI tools together to finish one real job.</p>
          </div>
        </div>
        <p className="max-w-3xl text-sm leading-relaxed text-gray-400">
          Each recipe is one recommended path through two to four tools. It shows what you start with, what each
          tool hands to the next, what the path costs, and where it can go wrong. A recipe is marked Tested only
          when we ran every step ourselves on the date shown.
        </p>
      </div>

      <RecipeBrowser goals={RECIPE_GOALS} recipes={recipes.map(cardData)} />

      {templates.length > 0 ? (
        <section aria-labelledby="older-heading" className="mt-12 border-t border-gray-800 pt-8">
          <h2 id="older-heading" className="text-xl font-bold tracking-tight text-white">
            Older tool comparisons
          </h2>
          <p className="mb-4 mt-1 max-w-3xl text-sm leading-relaxed text-gray-400">
            These pages compare three sets of tools for a job, from free to best. They have not been rewritten as
            step-by-step recipes yet.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {templates.map((w) => (
              <WorkflowCard key={w.slug} workflow={w} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
