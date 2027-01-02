#!/usr/bin/env node
// Checks the workflow data without a database.
//
// Recipes (src/data/workflows/recipes/*.ts), against the fact files:
//   - every recipe file is registered in recipes/index.ts
//   - every toolSlug (steps and swaps) has a fact file that is neither
//     discontinued nor hidden
//   - two to four steps; every step but the last has a handoff, the last has none
//   - a "built-in" or "automation" handoff names a dated https source
//   - dates are YYYY-MM-DD; a recipe is not marked tested without output
//   - no slug is both a recipe and an older template
//
// Older templates (workflows.ts): toolSlug / tool.slug values must be in the
// fact files or the known list compiled from seed scripts and tutorials.
// Slugs listed in exclusions.json are treated as invalid.
//
// Usage: npm run audit:workflows
// Exit 1 on any finding.

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const WORKFLOWS_FILE = path.join(ROOT, "src/data/workflows/workflows.ts");
const TUTORIAL_DIR = path.join(ROOT, "src/data/tutorials");
const RECIPE_DIR = path.join(ROOT, "src/data/workflows/recipes");
const FACTS_DIR = path.join(ROOT, "src/data/facts");
const EXCLUSIONS = path.join(ROOT, "scripts/tutorial-pipeline/exclusions.json");

const SCRIPT_GLOBS = [
  "scripts/seed-missing-platforms.ts",
  "scripts/seed-phase1-batch1-platforms.ts",
  "scripts/seed-batch2-platforms.ts",
  "scripts/seed-batch3-platforms.ts",
  "scripts/update-catalog-audit-1.ts",
  "scripts/update-catalog-audit-2.ts",
  "scripts/update-platform-mobile-fields.ts",
  "scripts/restructure-categories-2026-05.ts",
  "scripts/import-platforms-legacy.ts",
];

function collectFromScripts() {
  const slugs = new Set();
  const slugRe = /\b(?:slug|platformSlug)\s*:\s*"([^"]+)"/g;
  const arrayRe = /slugs:\s*\[([^\]]+)\]/g;
  for (const rel of SCRIPT_GLOBS) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    const src = fs.readFileSync(abs, "utf8");
    for (const m of src.matchAll(slugRe)) slugs.add(m[1]);
    for (const m of src.matchAll(arrayRe)) {
      for (const inner of m[1].matchAll(/"([^"]+)"/g)) slugs.add(inner[1]);
    }
  }
  return slugs;
}

function collectFromTutorials() {
  const slugs = new Set();
  for (const file of fs.readdirSync(TUTORIAL_DIR)) {
    if (!file.endsWith(".ts") || file === "index.ts" || file === "types.ts") continue;
    const src = fs.readFileSync(path.join(TUTORIAL_DIR, file), "utf8");
    const m = src.match(/platformSlug:\s*"([^"]+)"/);
    if (m) slugs.add(m[1]);
  }
  return slugs;
}

function collectFromExclusions() {
  const slugs = new Set();
  if (!fs.existsSync(EXCLUSIONS)) return slugs;
  const json = JSON.parse(fs.readFileSync(EXCLUSIONS, "utf8"));
  for (const key of Object.keys(json)) slugs.add(key);
  return slugs;
}

function loadWorkflows() {
  let src = fs.readFileSync(WORKFLOWS_FILE, "utf8");
  src = src
    .replace(/^import[^\n]*\n/gm, "")
    .replace(/export const WORKFLOWS: WorkflowTemplate\[] =/, "globalThis.__w =")
    .replace(/export function[\s\S]*$/, "");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src, ctx, { filename: "workflows.ts" });
  return ctx.__w;
}

/** slug -> { lifecycle, hidden } from each fact file's top-level fields. */
function collectFacts() {
  const facts = new Map();
  for (const file of fs.readdirSync(FACTS_DIR)) {
    if (!file.endsWith(".ts") || file.endsWith(".test.ts") || file.startsWith("_")) continue;
    const src = fs.readFileSync(path.join(FACTS_DIR, file), "utf8");
    const slug = src.match(/^  slug: "([^"]+)"/m)?.[1];
    if (!slug) continue;
    facts.set(slug, {
      lifecycle: src.match(/^  lifecycle: "([^"]+)"/m)?.[1] ?? "active",
      hidden: /^  visibility: "hidden"/m.test(src),
    });
  }
  return facts;
}

function loadRecipes() {
  const index = fs.readFileSync(path.join(RECIPE_DIR, "index.ts"), "utf8");
  const recipes = [];
  const unregistered = [];
  for (const file of fs.readdirSync(RECIPE_DIR).sort()) {
    if (!file.endsWith(".ts") || file === "index.ts" || file.endsWith(".test.ts")) continue;
    const stem = file.slice(0, -3);
    if (!index.includes(`"./${stem}"`)) unregistered.push(file);
    const src = fs
      .readFileSync(path.join(RECIPE_DIR, file), "utf8")
      .replace(/^import[^\n]*\n/gm, "")
      .replace(/export const \w+: WorkflowRecipe =/, "globalThis.__r =");
    const ctx = {};
    vm.createContext(ctx);
    vm.runInContext(src, ctx, { filename: file });
    if (!ctx.__r) throw new Error(`${file}: no "export const x: WorkflowRecipe =" found`);
    recipes.push({ file, recipe: ctx.__r });
  }
  return { recipes, unregistered };
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function auditRecipes(recipes, facts, excluded, legacySlugs) {
  const findings = [];
  const seen = new Set();
  for (const { file, recipe } of recipes) {
    const at = (msg) => findings.push(`${file}: ${msg}`);
    if (recipe.kind !== "recipe") at(`kind is "${recipe.kind}", expected "recipe"`);
    if (seen.has(recipe.slug)) at(`slug "${recipe.slug}" is used by another recipe`);
    seen.add(recipe.slug);
    if (legacySlugs.has(recipe.slug)) at(`slug "${recipe.slug}" is also an older template in workflows.ts`);
    const steps = recipe.steps ?? [];
    if (steps.length < 2 || steps.length > 4) at(`has ${steps.length} steps, expected 2 to 4`);
    steps.forEach((step, i) => {
      const last = i === steps.length - 1;
      if (last && step.handoff) at(`step ${i + 1} is the last step but has a handoff`);
      if (!last && !step.handoff) at(`step ${i + 1} has no handoff to step ${i + 2}`);
      const handoff = step.handoff;
      if (handoff && (handoff.connection === "built-in" || handoff.connection === "automation")) {
        if (!handoff.source) at(`step ${i + 1} handoff is "${handoff.connection}" and has no source`);
      }
      if (handoff?.source) {
        if (!/^https:\/\//.test(handoff.source.url)) at(`step ${i + 1} handoff source is not an https URL`);
        if (!ISO_DATE.test(handoff.source.checkedAt)) at(`step ${i + 1} handoff source has no checkedAt date`);
      }
      const slugs = [
        ["step", step.toolSlug],
        ...(step.swaps ?? []).map((swap) => [`swap "${swap.name}"`, swap.toolSlug]),
      ];
      for (const [where, slug] of slugs) {
        if (!slug) continue;
        const fact = facts.get(slug);
        if (excluded.has(slug)) at(`step ${i + 1} ${where}: "${slug}" is listed in exclusions.json`);
        else if (!fact) at(`step ${i + 1} ${where}: "${slug}" has no fact file`);
        else if (fact.lifecycle === "discontinued") at(`step ${i + 1} ${where}: "${slug}" is discontinued`);
        else if (fact.hidden) at(`step ${i + 1} ${where}: "${slug}" is hidden`);
      }
    });
    if (!ISO_DATE.test(recipe.lastCheckedAt ?? "")) at("lastCheckedAt is not YYYY-MM-DD");
    if (!(recipe.sources ?? []).length) at("has no sources");
    for (const source of recipe.sources ?? []) {
      if (!/^https:\/\//.test(source.url)) at(`source "${source.label}" is not an https URL`);
      if (!ISO_DATE.test(source.checkedAt)) at(`source "${source.label}" has no checkedAt date`);
    }
    const test = recipe.test ?? {};
    if (!["tested", "partly-tested", "vendor-checked"].includes(test.status)) at(`test.status is "${test.status}"`);
    if (!ISO_DATE.test(test.date ?? "")) at("test.date is not YYYY-MM-DD");
    const outputs = test.outputs ?? [];
    if (test.status === "vendor-checked" && outputs.length) at("is vendor-checked but shows test output");
    if (test.status !== "vendor-checked" && !outputs.length) at(`is ${test.status} but shows no output from the run`);
    if (!(recipe.pitfalls ?? []).length) at("has no pitfalls");
    if (!(Number.isInteger(recipe.minutes) && recipe.minutes > 0)) at("minutes is not a positive whole number");
    for (const item of recipe.faq ?? []) {
      if (/\?\s*$/.test(item.question)) at(`faq question ends with "?" (the page adds it): ${item.question}`);
    }
  }
  return findings;
}

function workflowSlugs(workflows) {
  const found = [];
  for (const w of workflows) {
    for (const key of ["optimal", "hybrid", "budget"]) {
      const t = w.tiers[key];
      for (const tool of t.tools ?? []) {
        if (tool.slug) found.push({ workflow: w.slug, tier: key, where: "tools", slug: tool.slug });
      }
      for (const step of t.steps ?? []) {
        if (step.toolSlug) {
          found.push({ workflow: w.slug, tier: key, where: "steps", slug: step.toolSlug });
        }
      }
    }
  }
  return found;
}

function main() {
  const excluded = collectFromExclusions();
  const facts = collectFacts();
  if (facts.size < 150) {
    console.error(`fact file list too small (${facts.size}); parser probably broke`);
    process.exit(1);
  }
  const known = new Set([...collectFromScripts(), ...collectFromTutorials(), ...facts.keys()]);
  for (const slug of excluded) known.delete(slug);
  if (known.size < 50) {
    console.error(`known slug list too small (${known.size}); parser probably broke`);
    process.exit(1);
  }

  const workflows = loadWorkflows();
  const used = workflowSlugs(workflows);
  const excludedHits = used.filter((u) => excluded.has(u.slug));
  const unknown = used.filter((u) => !excluded.has(u.slug) && !known.has(u.slug));
  const uniqueExcluded = [...new Set(excludedHits.map((u) => u.slug))].sort();
  const uniqueUnknown = [...new Set(unknown.map((u) => u.slug))].sort();

  console.log(`known catalog slugs (static): ${known.size}`);
  console.log(`excluded slugs: ${excluded.size}`);
  console.log(`older template slug references: ${used.length}`);

  const { recipes, unregistered } = loadRecipes();
  const recipeFindings = [
    ...unregistered.map((file) => `${file}: not registered in recipes/index.ts`),
    ...auditRecipes(recipes, facts, excluded, new Set(workflows.map((w) => w.slug))),
  ];
  console.log(`fact files: ${facts.size}`);
  console.log(`recipes: ${recipes.length}`);

  let failed = false;
  if (recipeFindings.length) {
    failed = true;
    console.error("Recipe findings:");
    for (const finding of recipeFindings) console.error(`  ${finding}`);
  }
  if (uniqueExcluded.length) {
    failed = true;
    console.error("Workflow slugs listed in exclusions.json (must not be used):");
    for (const slug of uniqueExcluded) {
      const hits = excludedHits.filter((u) => u.slug === slug);
      console.error(`  ${slug}  (${hits.map((h) => `${h.workflow}/${h.tier}/${h.where}`).join(", ")})`);
    }
  }
  if (uniqueUnknown.length) {
    failed = true;
    console.error("Unknown workflow slugs (not in seed/tutorial lists):");
    for (const slug of uniqueUnknown) {
      const hits = unknown.filter((u) => u.slug === slug);
      console.error(`  ${slug}  (${hits.map((h) => `${h.workflow}/${h.tier}/${h.where}`).join(", ")})`);
    }
  }
  if (failed) process.exit(1);
  console.log("recipes pass every check; all older template slugs are known and none are excluded");
}

main();
