/**
 * Workflow recipes: one job, one recommended path through two to four tools,
 * with the handoff between each pair of tools written out.
 *
 * This is the compile-time contract for `src/data/workflows/recipes/*.ts`.
 * `npm run audit:workflows` checks what tsc cannot (slugs against the fact
 * files, sources on connection claims, step and handoff shape).
 *
 * Rules that carry over from guides:
 *   - Never type a price or a plan limit. Use a catalog price token or
 *     describe the shape ("a small monthly allowance"). price-guard.test.ts
 *     enforces it. The page prints each tool's current catalog price itself.
 *   - No model version numbers in prose.
 *   - `lastCheckedAt` means "every tool, free-plan claim and connection claim
 *     on the recommended path (the steps and their handoffs) was read on the
 *     vendor's own page, or run, on this date". A swap says only what the
 *     tool's own Launchpad page or that day's run supports.
 */

/** Index grouping. Order here is the order of the groups on /workflows. */
export const RECIPE_GOALS = [
  { id: "writing", label: "Writing and content" },
  { id: "meetings", label: "Meetings and everyday work" },
  { id: "video", label: "Video" },
  { id: "audio", label: "Voice and audio" },
  { id: "images", label: "Images and design" },
  { id: "research", label: "Research and study" },
  { id: "code", label: "Code and building" },
  { id: "business", label: "Business and marketing" },
  { id: "automation", label: "Automation" },
] as const;

export type RecipeGoalId = (typeof RECIPE_GOALS)[number]["id"];

/**
 * How work moves from one tool to the next.
 *   copy-paste  text moves by hand
 *   file        export from one tool, upload to the next
 *   built-in    one tool connects to the other directly (needs a source)
 *   automation  Zapier, Make or n8n carries it (needs a source)
 */
export type RecipeConnection = "copy-paste" | "file" | "built-in" | "automation";

export const RECIPE_CONNECTION_LABEL: Record<RecipeConnection, string> = {
  "copy-paste": "Copy and paste",
  file: "File",
  "built-in": "Built-in connection",
  automation: "Automation",
};

/** A vendor page read on a stated date. */
export type RecipeSource = {
  label: string;
  url: string;
  /** YYYY-MM-DD */
  checkedAt: string;
};

export type RecipeHandoff = {
  connection: RecipeConnection;
  /** What moves, as a thing: "The outline and your source links". */
  carries: string;
  /** How to move it, in one or two sentences. */
  how: string;
  /** Required for `built-in` and `automation`: the vendor page that says so. */
  source?: RecipeSource;
};

export type RecipeSwapKind = "free" | "upgrade" | "private";

export const RECIPE_SWAP_LABEL: Record<RecipeSwapKind, string> = {
  free: "Free choice",
  upgrade: "Stronger paid choice",
  private: "More private choice",
};

export type RecipeSwap = {
  kind: RecipeSwapKind;
  /** Catalog slug when the tool has a page. */
  toolSlug?: string;
  name: string;
  /** What changes if you swap, in one sentence. */
  why: string;
};

export type RecipeStep = {
  /** One word for the chain: "Research", "Draft", "Polish". */
  role: string;
  label: string;
  /** Catalog slug when the tool has a page. */
  toolSlug?: string;
  name: string;
  /** True when this step, as written, works on the tool's free plan. */
  freePlan: boolean;
  /** What you have in hand when the step begins. */
  startWith: string;
  action: string;
  prompt?: string;
  /** What you have when the step ends. */
  youGet: string;
  /** How to tell it worked. */
  check: string;
  swaps?: RecipeSwap[];
  /** How the result reaches the next step. Absent on the last step only. */
  handoff?: RecipeHandoff;
};

/**
 * Whether the recipe was run.
 *   tested          every step was run on the date given, as written
 *   partly-tested   some steps were run; `summary` says which
 *   vendor-checked  not run; facts read on the vendors' pages only
 */
export type RecipeTestStatus = "tested" | "partly-tested" | "vendor-checked";

export const RECIPE_TEST_LABEL: Record<RecipeTestStatus, string> = {
  tested: "Tested",
  "partly-tested": "Partly tested",
  "vendor-checked": "Checked against vendor pages",
};

export type RecipeTestOutput = {
  /** "Step 2 output (first lines)". */
  label: string;
  text: string;
};

export type RecipeTest = {
  status: RecipeTestStatus;
  /** YYYY-MM-DD */
  date: string;
  /** What was run and on which plans, or why it was not run. */
  summary: string;
  /** Real output from the run. Only with `tested` or `partly-tested`. */
  outputs?: RecipeTestOutput[];
};

export type RecipeFaq = {
  /** Stored without the question mark; the renderer adds it. */
  question: string;
  answer: string;
};

export type WorkflowRecipe = {
  kind: "recipe";
  slug: string;
  /** The question a beginner would type: "How to ... with AI". */
  title: string;
  /** Short name for cards and links: "Blog post with real sources". */
  shortTitle: string;
  description: string;
  goal: RecipeGoalId;
  tags: string[];
  /** Who this is for, one sentence. */
  audience: string;
  timeEstimate: string;
  /** Upper end of `timeEstimate` in minutes, for the time filter on /workflows. */
  minutes: number;
  /** What you need before step 1. */
  needs: string[];
  /** What you end up with. */
  result: string;
  /** A worked example of what goes in and what comes out. */
  example?: { input: string; output: string };
  /** Two to four steps. */
  steps: RecipeStep[];
  /** Where this can go wrong. */
  pitfalls: string[];
  faq?: RecipeFaq[];
  /** YYYY-MM-DD */
  lastCheckedAt: string;
  sources: RecipeSource[];
  test: RecipeTest;
};

/** Recipe keys that are identifiers, URLs or dates, not prose. */
export const RECIPE_NON_PROSE_KEYS: readonly string[] = [
  "kind",
  "goal",
  "connection",
  "status",
  "url",
  "checkedAt",
  "lastCheckedAt",
  "date",
];
