"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RecipeTestBadge } from "./recipe-view";

export type RecipeCardData = {
  slug: string;
  shortTitle: string;
  description: string;
  goal: string;
  freePath: boolean;
  minutes: number;
  timeEstimate: string;
  testStatus: string;
  /** One per step, in order. `slug` is absent for a step with no catalog tool. */
  steps: Array<{ role: string; name: string; slug?: string }>;
};

export type RecipeFilters = {
  freeOnly: boolean;
  /** Catalog slugs of tools the reader already uses. */
  owned: string[];
  /** 0 means any. */
  toolCount: number;
  /** 0 means any. */
  maxMinutes: number;
};

export const NO_FILTERS: RecipeFilters = { freeOnly: false, owned: [], toolCount: 0, maxMinutes: 0 };

/** How many of a recipe's steps use a tool the reader already has. */
export function ownedMatches(recipe: RecipeCardData, owned: readonly string[]): number {
  return new Set(recipe.steps.map((step) => step.slug).filter((slug) => slug && owned.includes(slug))).size;
}

export function filterRecipes(recipes: readonly RecipeCardData[], filters: RecipeFilters): RecipeCardData[] {
  return recipes.filter(
    (recipe) =>
      (!filters.freeOnly || recipe.freePath) &&
      (filters.owned.length === 0 || ownedMatches(recipe, filters.owned) > 0) &&
      (filters.toolCount === 0 || recipe.steps.length === filters.toolCount) &&
      (filters.maxMinutes === 0 || recipe.minutes <= filters.maxMinutes),
  );
}

const chip = (selected: boolean) =>
  `min-h-11 rounded-lg border px-3 text-sm transition-colors ${
    selected
      ? "border-orange-400 bg-orange-500/15 text-orange-100"
      : "border-gray-700 bg-gray-900 text-gray-300 hover:border-gray-500"
  }`;

const STEP_COUNTS = [0, 2, 3, 4];
const TIMES = [
  { value: 0, label: "Any length" },
  { value: 15, label: "15 minutes or less" },
  { value: 60, label: "An hour or less" },
];

function RecipeCard({ recipe, owned }: { recipe: RecipeCardData; owned: readonly string[] }) {
  const matches = ownedMatches(recipe, owned);
  return (
    <Link
      href={`/workflows/${recipe.slug}`}
      className="group flex h-full flex-col rounded-xl border border-gray-800 bg-gray-900/50 p-5 transition-colors hover:border-orange-500/40 hover:bg-gray-900"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold leading-snug text-white group-hover:text-orange-400">{recipe.shortTitle}</h3>
        <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:text-orange-400" aria-hidden />
      </div>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-400">{recipe.description}</p>
      <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-300" aria-label="Tools, in order">
        {recipe.steps.map((step, index) => (
          <li key={`${step.role}:${step.name}`} className="flex items-center gap-2">
            {index > 0 ? <span className="h-px w-3 bg-gray-600" aria-hidden /> : null}
            <span>
              <span className="text-gray-400">{step.role}: </span>
              {step.name}
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 text-xs text-gray-300">
        <RecipeTestBadge status={recipe.testStatus} />
        <span className={recipe.freePath ? "text-green-300" : "text-amber-200"}>
          {recipe.freePath ? "Free plans only" : "Needs a paid plan"}
        </span>
        <span>{recipe.timeEstimate}</span>
        {matches > 0 ? (
          <span className="text-orange-300">
            Uses {matches} {matches === 1 ? "tool" : "tools"} you already have
          </span>
        ) : null}
      </div>
    </Link>
  );
}

export function RecipeBrowser({
  goals,
  recipes,
}: {
  goals: ReadonlyArray<{ id: string; label: string }>;
  recipes: RecipeCardData[];
}) {
  const [filters, setFilters] = useState<RecipeFilters>(NO_FILTERS);
  const tools = useMemo(() => {
    const byslug = new Map<string, string>();
    for (const recipe of recipes) {
      for (const step of recipe.steps) if (step.slug) byslug.set(step.slug, step.name);
    }
    return [...byslug].map(([slug, name]) => ({ slug, name })).sort((a, b) => a.name.localeCompare(b.name));
  }, [recipes]);
  const shown = useMemo(() => filterRecipes(recipes, filters), [recipes, filters]);
  const filtered =
    filters.freeOnly || filters.owned.length > 0 || filters.toolCount !== 0 || filters.maxMinutes !== 0;

  function toggleOwned(slug: string) {
    setFilters((current) => ({
      ...current,
      owned: current.owned.includes(slug) ? current.owned.filter((s) => s !== slug) : [...current.owned, slug],
    }));
  }

  return (
    <div>
      <section aria-labelledby="recipe-filters" className="mb-8 space-y-4 border-y border-gray-800 py-5">
        <h2 id="recipe-filters" className="sr-only">
          Filter the recipes
        </h2>
        <div>
          <p className="mb-2 text-sm font-medium text-gray-200">Tools I already use</p>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <button
                key={tool.slug}
                type="button"
                aria-pressed={filters.owned.includes(tool.slug)}
                onClick={() => toggleOwned(tool.slug)}
                className={chip(filters.owned.includes(tool.slug))}
              >
                {tool.name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-gray-200">Cost</legend>
            <button
              type="button"
              aria-pressed={filters.freeOnly}
              onClick={() => setFilters((current) => ({ ...current, freeOnly: !current.freeOnly }))}
              className={chip(filters.freeOnly)}
            >
              Free plans only
            </button>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-gray-200">Number of steps</legend>
            <div className="flex flex-wrap gap-2">
              {STEP_COUNTS.map((count) => (
                <button
                  key={count}
                  type="button"
                  aria-pressed={filters.toolCount === count}
                  onClick={() => setFilters((current) => ({ ...current, toolCount: count }))}
                  className={chip(filters.toolCount === count)}
                >
                  {count === 0 ? "Any" : count}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-gray-200">Time</legend>
            <div className="flex flex-wrap gap-2">
              {TIMES.map((time) => (
                <button
                  key={time.value}
                  type="button"
                  aria-pressed={filters.maxMinutes === time.value}
                  onClick={() => setFilters((current) => ({ ...current, maxMinutes: time.value }))}
                  className={chip(filters.maxMinutes === time.value)}
                >
                  {time.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="flex flex-wrap items-center gap-x-3 text-sm text-gray-400" aria-live="polite">
          Showing {shown.length} of {recipes.length} {recipes.length === 1 ? "recipe" : "recipes"}.
          {filtered ? (
            <button
              type="button"
              onClick={() => setFilters(NO_FILTERS)}
              className="min-h-11 text-orange-400 hover:text-orange-300 hover:underline"
            >
              Clear filters
            </button>
          ) : null}
        </p>
      </section>

      {shown.length === 0 ? (
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center">
          <p className="text-sm text-gray-300">No recipes match those filters yet.</p>
          <button type="button" onClick={() => setFilters(NO_FILTERS)} className="lp-button mt-4 min-h-11">
            Clear filters
          </button>
        </div>
      ) : (
        goals.map((goal) => {
          const group = shown.filter((recipe) => recipe.goal === goal.id);
          if (group.length === 0) return null;
          return (
            <section key={goal.id} id={`goal-${goal.id}`} aria-labelledby={`goal-${goal.id}-heading`} className="mb-10 scroll-mt-24">
              <h2 id={`goal-${goal.id}-heading`} className="mb-4 text-xl font-bold tracking-tight text-white">
                {goal.label}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {group.map((recipe) => (
                  <RecipeCard key={recipe.slug} recipe={recipe} owned={filters.owned} />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
