import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { descriptionLead } from "@/components/platforms/platform-redesign-overview";
import { getToolFacts } from "@/data/facts";
import { googleGemini } from "@/data/models/google-gemini";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";
import { extractUrls } from "@/lib/public-data/pricing";

const FILE = "scripts/sql/catalog-xwatch-20261217.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);

const SLUGS = [
  "cline",
  "replit-agent",
  "windsurf",
  "meta-ai",
  "gemini",
  "gemini",
  "gemini-decisions-api",
  "google-lyria-3",
  "kling-ai",
  "minimax",
  "chatgpt",
  "claude",
  "perplexity-ai",
  "cohere",
  "openrouter",
  "ideogram",
  "runway",
  "comfyui",
  "github-copilot",
  "microsoft-copilot",
];

const NULL_DESCRIPTION_OPENERS = [
  ["google-lyria-3", "Google Lyria is Google DeepMind's family of music generation models, used in Google products and the Gemini API."],
  ["microsoft-copilot", "Microsoft Copilot is Microsoft's AI assistant, with consumer apps and Microsoft 365 Copilot for work."],
] as const;

function thenValue(statement: string): string {
  const match = /THEN \$xw\$([\s\S]*?)\$xw\$/.exec(statement);
  assert.ok(match?.[1], statement.slice(0, 80));
  return match[1];
}

function slugOf(statement: string): string {
  return /slug = \$xw\$(.*?)\$xw\$/.exec(statement)?.[1] ?? "";
}

function noteFor(slug: string, marker: RegExp): string {
  const statement = statements.find((item) => slugOf(item) === slug && marker.test(item));
  assert.ok(statement, slug);
  return statement;
}

describe("catalog X-watch guarded SQL (2026-12-17)", () => {
  it("is twenty description notes on existing slugs and nothing else", () => {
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
    const markers = new Set<string>();
    for (const statement of statements) {
      const marker = /NOT LIKE \$xw\$%(.*?)%\$xw\$;?$/.exec(statement)?.[1];
      assert.ok(marker, statement.slice(0, 80));
      assert.doesNotMatch(marker, /%/);
      markers.add(marker);
      const setPart = statement.split(/\bWHERE\s+slug\b/i)[0] ?? "";
      const elseNote = /ELSE description \|\| \$xw\$([\s\S]*?)\$xw\$/.exec(setPart)?.[1] ?? "";
      assert.ok(elseNote.startsWith(" Note (2026-12-17): "), slugOf(statement));
      assert.ok(elseNote.includes(marker), `${slugOf(statement)}: ${marker}`);
      assert.ok(thenValue(statement).includes(marker), `${slugOf(statement)}: ${marker}`);
      assert.ok(thenValue(statement).endsWith(elseNote.trimStart()), slugOf(statement));
      assert.equal(extractUrls(elseNote).length >= 1, true, `${slugOf(statement)} cites a source`);
    }
    assert.equal(markers.size, statements.length);
  });

  it("leads the two null descriptions with a plain sentence", () => {
    for (const [slug, opener] of NULL_DESCRIPTION_OPENERS) {
      const statement = statements.find((item) => slugOf(item) === slug) ?? "";
      const first = thenValue(statement);
      assert.ok(first.startsWith(`${opener} Note (2026-12-17): `), slug);
      assert.equal(descriptionLead(first), opener);
    }
    const nullSlugs: readonly string[] = NULL_DESCRIPTION_OPENERS.map(([slug]) => slug);
    for (const statement of statements) {
      if (nullSlugs.includes(slugOf(statement))) continue;
      assert.ok(thenValue(statement).startsWith("Note (2026-12-17): "), slugOf(statement));
    }
  });

  it("gives every dated change its date", () => {
    assert.match(sql, /existing Cline Credits and ClinePass subscriptions can be used until January 15, 2027/);
    assert.match(sql, /new account sign-ups closed on December 16, 2026/);
    assert.match(sql, /free until January 1, 2027, 00:00 UTC, so the free price ends after December 31, 2026/);
    assert.match(sql, /until Parse 5\.0 is deprecated on February 15, 2027/);
    assert.match(sql, /became generally available on all paid plans on November 17, 2026/);
    // Free tiers with no end date on the source say so instead of inventing one.
    assert.match(sql, /it has a free tier with no published end date/);
    assert.match(sql, /It also has a free tier with no published end date/);
  });

  it("records what the sources say, not the X-post claims", () => {
    assert.match(sql, /remain open source under the Apache 2\.0 license/);
    assert.match(sql, /\$0\.75 text input, \$3\.00 audio input, \$1\.00 image or video input, \$4\.50 text output, and \$12\.00 audio output/);
    assert.match(sql, /gemini-4-live remains available with no announced shutdown date/);
    assert.match(sql, /\$0\.09 per minute of audio session time or \$0\.105 per minute with video/);
    assert.match(sql, /\$1\.50 per 1M thinking input tokens and \$7\.50 per 1M thinking output tokens/);
    assert.match(sql, /\$0\.10 per 1M input tokens on the paid tier, with zero output tokens/);
    assert.match(sql, /at \$0\.10 per song on the paid tier, billed per request including each editing turn, with no free tier/);
    assert.match(sql, /0\.42 units per second at 480p and 1\.57 units per second at 1080p/);
    assert.doesNotMatch(sql, /0\.31|1\.25 units/);
    assert.match(sql, /MiniMax-M4-Highspeed at \$1\.60 input, \$6\.20 output, and \$0\.10 cached input per 1M tokens/);
    assert.match(sql, /\$0\.08 per second of generated video/);
    assert.match(sql, /\$1\.00 per 1,000 pages on the Cohere API, down from \$1\.50/);
    assert.match(sql, /open weights under the MIT license/);
    assert.match(sql, /\$0\.02 per 1M input tokens, with free output tokens/);
    // Skydive is Pro outside the EEA, UK, and Switzerland, plus Business Premium.
    assert.match(sql, /all Pro users outside the European Economic Area, the United Kingdom, and Switzerland, and to all Business Premium users globally/);
    // The Gemini agent and Mac computer use have different country lists.
    assert.match(sql, /personal Google accounts \(18\+\) in the U\.S\., India, Japan, and Korea/);
    assert.match(sql, /personal Google accounts in the United States, Canada, Australia, and South Korea/);
    // Details the sources did not confirm stay out.
    assert.doesNotMatch(sql.split(/\n(?=UPDATE)/).slice(1).join("\n"), /720p|macOS 26|only on Runway/);
  });

  it("cites only vendor pages", () => {
    const hosts = new Set(extractUrls(sql).map((url) => new URL(url).hostname));
    assert.deepEqual([...hosts].sort(), [
      "aistudio.google.com",
      "blog.comfy.org",
      "blog.github.com",
      "blog.google",
      "claude.com",
      "cline.bot",
      "cognition.com",
      "dev.meta.ai",
      "dev.runway.com",
      "developer.ideogram.ai",
      "docs.cohere.com",
      "docs.langchain.com",
      "docs.perplexity.ai",
      "gemini.google",
      "huggingface.co",
      "ideogram.ai",
      "kling.ai",
      "learn.microsoft.com",
      "openai.com",
      "openrouter.ai",
      "platform.minimax.io",
      "replit.com",
      "research.meta.ai",
      "runway.com",
      "techcommunity.microsoft.com",
    ]);
    assert.doesNotMatch(sql, /x\.com\/|twitter\.com/);
  });

  it("leaves rows whose description is visible without a fact-file verdict", () => {
    for (const slug of SLUGS.filter((slug) => slug !== "gemini")) {
      assert.equal(getToolFacts(slug)?.verdict, undefined, slug);
    }
    assert.ok(noteFor("gemini", /gemini-live-1/));
    assert.ok(noteFor("gemini", /computer use in the Gemini app for Mac/));
  });
});

describe("Gemini 4 Argon after its 2026-12-15 deprecation", () => {
  it("no longer calls Argon the usual choice and marks it legacy", () => {
    const text = googleGemini.whichToUse.join(" ");
    assert.doesNotMatch(text, /Argon remains the usual choice/);
    assert.match(text, /Gemini 4 Argon was deprecated on 2026-12-15/);
    const argon = googleGemini.versions.find((version) => version.id === "gemini-4-argon");
    assert.equal(argon?.status, "legacy");
    const carbon = googleGemini.versions.find((version) => version.id === "gemini-4-carbon");
    assert.equal(carbon?.status, "current");
  });
});
