import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { descriptionLead } from "@/components/platforms/platform-redesign-overview";
import { getToolFacts } from "@/data/facts";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";
import { extractUrls } from "@/lib/public-data/pricing";

const FILE = "scripts/sql/catalog-xwatch-20261214.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);

const SLUGS = [
  "openai-api",
  "chatgpt",
  "gemini",
  "gemini",
  "deepseek",
  "claude",
  "amazon-bedrock",
  "magi-2",
  "pika",
  "perplexity-ai",
];

const NULL_DESCRIPTION_OPENERS = [
  ["amazon-bedrock", "Amazon Bedrock is AWS's managed service for building generative AI apps with foundation models from Amazon and other model providers."],
  ["pika", "Pika is an AI video generator with a web app and a developer API."],
  ["perplexity-ai", "Perplexity is an AI answer engine that searches the web and answers with cited sources."],
] as const;

function thenValue(statement: string): string {
  const match = /THEN \$xw\$([\s\S]*?)\$xw\$/.exec(statement);
  assert.ok(match?.[1], statement.slice(0, 80));
  return match[1];
}

function slugOf(statement: string): string {
  return /slug = \$xw\$(.*?)\$xw\$/.exec(statement)?.[1] ?? "";
}

describe("catalog X-watch guarded SQL (2026-12-14)", () => {
  it("is ten description notes on existing slugs and nothing else", () => {
    assert.equal(statements.length, SLUGS.length);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE platforms SET description = CASE/.test(statement)));
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    const removed = ["hed", "ra"].join("");
    assert.equal(new RegExp(`\\b${removed}\\b`, "i").test(sql), false);
    assert.doesNotMatch(sql, /affiliate|sponsor|promo code|% off|limited time/i);
    assert.doesNotMatch(sql, /\bSET\s+(name|company|website|"costTier"|slug|rank|"sortOrder"|"currentPricing"|"freeTierFeatures")\b/i);
    assert.doesNotMatch(sql, /first_steps|privacy_summary|plan_advice|firstSteps|privacySummary|planAdvice/);
    assert.deepEqual(statements.map(slugOf), SLUGS);
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
  });

  it("guards every note so a second run matches nothing", () => {
    for (const statement of statements) {
      const marker = /NOT LIKE \$xw\$%(.*?)%\$xw\$;?$/.exec(statement)?.[1];
      assert.ok(marker, statement.slice(0, 80));
      assert.doesNotMatch(marker, /%/);
      const setPart = statement.split(/\bWHERE\s+slug\b/i)[0] ?? "";
      const elseNote = /ELSE description \|\| \$xw\$([\s\S]*?)\$xw\$/.exec(setPart)?.[1] ?? "";
      assert.ok(elseNote.startsWith(" Note (2026-12-14): "), slugOf(statement));
      assert.ok(elseNote.includes(marker), `${slugOf(statement)}: ${marker}`);
      assert.ok(thenValue(statement).includes(marker), `${slugOf(statement)}: ${marker}`);
      assert.ok(thenValue(statement).endsWith(elseNote.trimStart()), slugOf(statement));
      assert.equal(extractUrls(elseNote).length >= 1, true, `${slugOf(statement)} cites a source`);
    }
  });

  it("leads the three null descriptions with a plain sentence", () => {
    for (const [slug, opener] of NULL_DESCRIPTION_OPENERS) {
      const statement = statements.find((item) => slugOf(item) === slug) ?? "";
      const first = thenValue(statement);
      assert.ok(first.startsWith(`${opener} Note (2026-12-14): `), slug);
      assert.equal(descriptionLead(first), opener);
    }
    const nullSlugs: readonly string[] = NULL_DESCRIPTION_OPENERS.map(([slug]) => slug);
    for (const statement of statements) {
      if (nullSlugs.includes(slugOf(statement))) continue;
      assert.ok(thenValue(statement).startsWith("Note (2026-12-14): "), slugOf(statement));
    }
  });

  it("gives every dated change its date", () => {
    assert.match(sql, /Effective December 15, 2026, it can no longer be selected in Google AI Studio/);
    assert.match(sql, /On Team plans it turns on December 17, 2026/);
    assert.match(sql, /changelog entry dated 2026-12-14/);
    assert.match(sql, /on NVIDIA NIM from December 9, 2026/);
    // Free tiers and previews with no end date on the source say so instead of inventing one.
    assert.match(sql, /Both have a free tier with no published end date/);
    assert.match(sql, /free preview under NVIDIA's API trial terms, with no published end date/);
    assert.match(sql, /pricing may change at general availability/);
  });

  it("records what the sources say, not the X-post claims", () => {
    // 3x usage is for Plus, Pro, and Business only; Edu and Enterprise get the rollout.
    assert.match(sql, /usage is 3x that of GPT-6\.2 Astra for Plus, Pro, and Business users/);
    assert.doesNotMatch(sql, /3x[^.]*Edu/);
    assert.match(sql, /\$8\.00 input, \$0\.40 cached input, \$10\.00 cache writes \(30 minutes of retention/);
    assert.match(sql, /\$16 input, \$0\.80 cached input, \$60 output/);
    assert.match(sql, /1,050,000-token context window, 922,000 max input tokens, and 128,000 max output tokens/);
    assert.match(sql, /persistent mode[^.]*Codex/);
    assert.match(sql, /\$1\.25 per 1M audio input tokens and \$7\.50 per 1M text output tokens/);
    assert.match(sql, /\$2\.50 per 1M audio input tokens and \$15\.00 per 1M text output tokens/);
    assert.match(sql, /speaker diarization for up to 8 speakers on recordings up to 15 minutes/);
    assert.match(sql, /pricing are unchanged, and deepseek-flash now serves the new version/);
    assert.match(sql, /except in the EEA, the UK, and Switzerland/);
    assert.match(sql, /counts toward the weekly limit but not the five-hour limit/);
    assert.match(sql, /each at \$0\.08 per second/);
    assert.match(sql, /does not state a resolution, an end date, or a free tier/);
    // Dropped or deferred items are named only in the header comment, never in a statement.
    assert.doesNotMatch(statements.join(" "), /MAI Code|Inkling|Muse Ember/);
  });

  it("links every price to an official vendor page", () => {
    const hosts = new Set(statements.flatMap((statement) => extractUrls(thenValue(statement)).map((url) => new URL(url).host)));
    assert.deepEqual([...hosts].sort(), [
      "aistudio.google.com",
      "api-docs.deepseek.com",
      "build.nvidia.com",
      "claude.com",
      "dev.pika.art",
      "developers.openai.com",
      "docs.aws.amazon.com",
      "openai.com",
      "support.claude.com",
    ]);
    assert.doesNotMatch(sql, /x\.com\/|twitter\.com/);
  });

  it("mirrors the Gemini notes in the fact file, because its verdict hides the DB description", () => {
    const facts = getToolFacts("gemini");
    assert.ok(facts?.verdict, "gemini verdict overrides description");
    const features = facts.features?.value.join(" ") ?? "";
    assert.match(features, /Gemini 4 Argon \(gemini-4-argon\) is deprecated/);
    assert.match(features, /December 15, 2026/);
    assert.match(features, /gemini-transcribe-1/);
    assert.match(features, /gemini-transcribe-live-1/);
    // Later batches move features.updatedAt; the 2026-12-14 entry stays in the changelog.
    assert.ok((facts.features?.updatedAt ?? "") >= "2026-12-14");
    assert.match(facts.features?.note ?? "", /2026-12-14/);
    const entry = facts.changelog?.find((item) => item.date === "2026-12-14" && item.field === "features");
    assert.ok(entry, "2026-12-14 features changelog entry");
    // The 2026-12-03 apiPricing pin stays as it was.
    assert.equal(facts.apiPricing?.updatedAt, "2026-12-03");
  });

  it("names the current DeepSeek Flash checkpoint in the fact file", () => {
    const facts = getToolFacts("deepseek");
    assert.ok(facts);
    assert.deepEqual(facts.models?.value, ["DeepSeek-V4.1-Flash-1214", "DeepSeek-V4-Pro-0813"]);
    assert.equal(facts.models?.checkedAt, "2026-12-14");
    assert.equal(facts.changelog?.[0]?.date, "2026-12-14");
    assert.equal(facts.changelog?.[0]?.field, "models");
  });

  it("leaves rows whose description is visible without a fact-file verdict", () => {
    for (const slug of ["openai-api", "chatgpt", "deepseek", "claude", "amazon-bedrock", "magi-2", "pika", "perplexity-ai"]) {
      assert.equal(getToolFacts(slug)?.verdict, undefined, slug);
    }
  });
});
