/**
 * One view of a guide or workflow for both readers: the HTML pages and the
 * /data/v1 JSON. Price tokens in the text resolve through the serializer's
 * plan rows (`pagePlans`), and the tool price summaries are the same
 * `citedToolSummary` objects /data/v1/tools/{slug}.json is built from, so a
 * page and its JSON can never show different prices.
 *
 * Pure: no Prisma, no sponsor data.
 */
import { getToolFacts } from "@/data/facts";
import type { PlatformTutorialData } from "@/data/tutorials";
import type { WorkflowTemplate, WorkflowTier, WorkflowTierId } from "@/data/workflows/types";
import type { PublicToolSummaryT, PublicWorkflowRecipeT } from "./schema";
import { citableRow, citedToolSummary, pagePlans, type FeedTools } from "./serialize";
import {
  NON_PROSE_KEYS,
  mapContentStrings,
  priceResolver,
  resolvePriceTokens,
  type PlansLookup,
  type PriceResolver,
} from "./price-tokens";

/**
 * Plan rows a token may read: the tool must be citable (listed, not
 * discontinued, has a row) and its plans must come from its fact file, so
 * the value is the same on every page and in every test.
 */
export function feedPlansLookup(feed: FeedTools): PlansLookup {
  return (slug) => {
    const row = citableRow(slug, feed);
    const facts = feed.facts(slug);
    if (!row || !facts?.plans?.value.length) return undefined;
    return pagePlans(row, facts);
  };
}

export function feedPriceResolver(feed: FeedTools): PriceResolver {
  return priceResolver(feedPlansLookup(feed));
}

/**
 * Same lookup without catalog rows: fact-file plans only. Equal to
 * `feedPlansLookup` for every citable tool (fact plans replace the row's
 * pricing), which is what lets tests check every token without a DB.
 */
export const staticPlansLookup: PlansLookup = (slug) => {
  const facts = getToolFacts(slug);
  if (!facts || facts.lifecycle === "discontinued" || facts.visibility === "hidden") return undefined;
  return facts.plans?.value.length ? facts.plans.value : undefined;
};

/** Text with price tokens filled in from the catalog. */
export type TextResolver = (text: string) => string;

export function tokenText(feed: FeedTools): TextResolver {
  const resolve = feedPriceResolver(feed);
  return (text) => resolvePriceTokens(text, resolve);
}

// ----------------------------------------------------------- price lines

/** Longest starting price the guide header or a workflow tier will print. */
export const CONCISE_PRICE_MAX = 60;

/**
 * A starting price fit for a one-line "Current prices" label, or null to
 * omit the line. Kept: "Free", and short strings with a real currency
 * amount ("Free, from $8/month", "€20/month"). Dropped: "See pricing" /
 * "See site", prose fallbacks, "custom" or "talk to sales" prices, and
 * anything long or multi-part. The JSON keeps the full value either way.
 */
export function conciseStartingPrice(text: string | null | undefined): string | null {
  const value = text?.trim();
  if (!value) return null;
  if (/^free$/i.test(value)) return "Free";
  if (value.length > CONCISE_PRICE_MAX || /[;\n]/.test(value)) return null;
  if (/\b(?:see|contact|sales|custom|unverified|pricing)\b/i.test(value)) return null;
  return /(?:US\$|[$€£])\s?\d/.test(value) ? value : null;
}

// ---------------------------------------------------------------- guides

export type GuideView = {
  tutorial: PlatformTutorialData;
  /** The tool's price summary (null when it may not be cited). */
  tool: PublicToolSummaryT | null;
  /** The header's "Current prices" value: tool.starting_price when concise, else null. */
  headerPrice: string | null;
};

/** A tutorial with every price token filled in, plus its tool's prices. */
export function toGuideView(tutorial: PlatformTutorialData, feed: FeedTools): GuideView {
  const tool = citedToolSummary(tutorial.platformSlug, feed);
  return {
    tutorial: mapContentStrings(tutorial, tokenText(feed), NON_PROSE_KEYS),
    tool,
    headerPrice: conciseStartingPrice(tool?.starting_price),
  };
}

// ------------------------------------------------------------- workflows

export type WorkflowToolPrice = {
  slug: string;
  name: string;
  /** Always concise (conciseStartingPrice); tools without one are left off the list. */
  starting_price: string;
  free: boolean;
};

export type WorkflowView = {
  workflow: WorkflowTemplate;
  /** Per tier: each cited tool once, in the order the tier lists them. */
  prices: Record<WorkflowTierId, WorkflowToolPrice[]>;
};

function tierSlugs(tier: WorkflowTier): string[] {
  const slugs = [...tier.tools.map((t) => t.slug), ...(tier.steps ?? []).map((s) => s.toolSlug)];
  return [...new Set(slugs.filter((s): s is string => Boolean(s)))];
}

/** A tier's price-list entry, or null when the tool has no concise starting price. */
export function toWorkflowToolPrice(tool: PublicToolSummaryT): WorkflowToolPrice | null {
  const price = conciseStartingPrice(tool.starting_price);
  return price ? { slug: tool.slug, name: tool.name, starting_price: price, free: tool.free_tier.available } : null;
}

export function tierPrices(tier: WorkflowTier, feed: FeedTools): WorkflowToolPrice[] {
  return tierSlugs(tier).flatMap((slug) => {
    const tool = citedToolSummary(slug, feed);
    const entry = tool ? toWorkflowToolPrice(tool) : null;
    return entry ? [entry] : [];
  });
}

export function toWorkflowView(workflow: WorkflowTemplate, feed: FeedTools): WorkflowView {
  const resolved = mapContentStrings(workflow, tokenText(feed), NON_PROSE_KEYS);
  return {
    workflow: resolved,
    prices: {
      optimal: tierPrices(resolved.tiers.optimal, feed),
      hybrid: tierPrices(resolved.tiers.hybrid, feed),
      budget: tierPrices(resolved.tiers.budget, feed),
    },
  };
}

// --------------------------------------------------------------- recipes

/**
 * A recipe page renders the same record /data/v1/workflows/{slug}.json
 * serves (`publicWorkflowForSlug`), so its text and prices cannot differ
 * from the JSON. What is added here is the "what this path costs" block.
 */
export type RecipeCostLine = {
  order: number;
  name: string;
  /** Catalog slug when the tool has a page that may be cited. */
  slug: string | null;
  freePlan: boolean;
  /** The tool's current catalog starting price, when it is short enough to print. */
  startingPrice: string | null;
};

export type RecipeCost = {
  /** True when every step, as written, works on its tool's free plan. */
  freePath: boolean;
  lines: RecipeCostLine[];
  /** One sentence for the top of the page and the card. */
  summary: string;
};

/**
 * Catalog prices are text ("Free, from $8/month"), so they are listed per
 * step and never added up: a sum would invent a number no vendor printed.
 */
export function recipeCost(recipe: PublicWorkflowRecipeT): RecipeCost {
  const lines = recipe.steps.map((step) => ({
    order: step.order,
    name: step.tool?.name ?? step.name,
    slug: step.tool?.slug ?? null,
    freePlan: step.works_on_free_plan,
    startingPrice: conciseStartingPrice(step.tool?.starting_price),
  }));
  const paid = lines.filter((line) => !line.freePlan);
  const summary =
    paid.length === 0
      ? "Every step works on a free plan."
      : `${paid.length === 1 ? "One step needs" : `${paid.length} steps need`} a paid plan: ${paid
          .map((line) => (line.startingPrice ? `${line.name} (${line.startingPrice})` : line.name))
          .join(", ")}.`;
  return { freePath: paid.length === 0, lines, summary };
}
