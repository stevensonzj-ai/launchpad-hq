import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { descriptionLead } from "@/components/platforms/platform-redesign-overview";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";
import { extractUrls } from "@/lib/public-data/pricing";

const FILE = "scripts/sql/catalog-xwatch-20261210.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);

const SLUGS = [
  "midjourney",
  "ideogram",
  "muse-ember",
  "muse-ember",
  "muse-ember",
  "cohere",
  "canva-ai-magic-studio",
  "claude",
  "claude",
  "elevenlabs",
  "hermes-agent",
  "gemini",
  "qwen",
  "qwen",
  "fireflies-ai",
  "chatgpt",
  "nano-banana",
  "notion-ai",
  "comfyui",
];

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function thenValue(statement: string): string {
  const match = /THEN \$xw\$([\s\S]*?)\$xw\$/.exec(statement);
  assert.ok(match?.[1], statement.slice(0, 80));
  return match[1];
}

function slugOf(statement: string): string {
  return /slug = \$xw\$(.*?)\$xw\$/.exec(statement)?.[1] ?? "";
}

const descriptionUpdates = statements.filter((statement) => /^UPDATE platforms SET description = CASE/.test(statement));

describe("catalog X-watch guarded SQL (2026-12-10)", () => {
  it("is nineteen platform updates on existing slugs and nothing else", () => {
    assert.equal(statements.length, SLUGS.length);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\b/i.test(statement)));
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    const removed = ["hed", "ra"].join("");
    assert.equal(new RegExp(`\\b${removed}\\b`, "i").test(sql), false);
    assert.doesNotMatch(sql, /\bSET\s+(name|company|website|"costTier"|slug|rank|"sortOrder")\b/i);
    assert.doesNotMatch(sql, /first_steps|privacy_summary|plan_advice|firstSteps|privacySummary|planAdvice/);
    assert.deepEqual(statements.map(slugOf), SLUGS);
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
  });

  it("guards every description note so a second run matches nothing", () => {
    assert.equal(descriptionUpdates.length, 16);
    for (const statement of descriptionUpdates) {
      const marker = /NOT LIKE \$xw\$%(.*?)%\$xw\$;?$/.exec(statement)?.[1];
      assert.ok(marker, statement.slice(0, 80));
      const setPart = statement.split(/\bWHERE\s+slug\b/i)[0] ?? "";
      const elseNote = /ELSE description \|\| \$xw\$([\s\S]*?)\$xw\$/.exec(setPart)?.[1] ?? "";
      assert.ok(elseNote.startsWith(" Note (2026-12-10): "), slugOf(statement));
      assert.ok(elseNote.includes(marker), `${slugOf(statement)}: ${marker}`);
      assert.ok(thenValue(statement).includes(marker), `${slugOf(statement)}: ${marker}`);
      assert.equal(extractUrls(elseNote).length >= 1, true, `${slugOf(statement)} cites a source`);
    }
  });

  it("leads the two null descriptions with a plain sentence", () => {
    for (const [slug, opener] of [
      ["midjourney", "Midjourney is a paid AI image generator that you use on its website or in Discord."],
      ["elevenlabs", "ElevenLabs is an AI audio platform for text to speech, speech to text, voice design, sound effects, and music."],
    ] as const) {
      const statement = descriptionUpdates.find((item) => slugOf(item) === slug) ?? "";
      const first = thenValue(statement);
      assert.ok(first.startsWith(`${opener} Note (2026-12-10): `), slug);
      assert.equal(descriptionLead(first), opener);
    }
    for (const statement of descriptionUpdates) {
      if (["midjourney", "elevenlabs"].includes(slugOf(statement))) continue;
      assert.ok(thenValue(statement).startsWith("Note (2026-12-10): "), slugOf(statement));
    }
  });

  it("gives Muse Ember 1.1's free window its end date and only replaces exact old text", () => {
    const [description, pricing, free] = statements.filter((statement) => slugOf(statement) === "muse-ember");
    for (const statement of [description, pricing, free]) {
      assert.match(statement ?? "", /11:59\s?pm (PT|Pacific Time) on December 15, 2026/);
    }
    assert.match(pricing ?? "", /WHEN "currentPricing" = \$xw\$Meta Model API, per 1M tokens: \$0\.10 input \/ \$0\.50 output up to 200,000 input tokens;[^\n]*?\(launch post, as of 2026-11-12\)/);
    const newPricing = thenValue(pricing ?? "");
    assert.match(newPricing, /Muse Ember 1\.1 \$0\.07 input \/ \$0\.35 output \/ \$0\.002 cached input/);
    assert.match(newPricing, /\(official, as of 2026-12-10\)/);
    assert.deepEqual(extractUrls(newPricing), ["https://dev.meta.ai/docs/pricing-rate-limits"]);
    assert.match(pricing ?? "", /NOT LIKE \$xw\$%Muse Ember 1\.1 \$0\.07 input \/ \$0\.35 output \/ \$0\.002 cached input%\$xw\$;?$/);
    assert.match(free ?? "", /= \$xw\$No free API tier is stated on the launch post\. Included in all Muse Code subscription plans \(plan prices not stated there\) \(as of 2026-11-12\)\$xw\$;?$/);
    assert.match(free ?? "", /\(as of 2026-12-10\)\$xw\$, "updatedAt"/);
  });

  it("states every time-limited offer with its end date", () => {
    assert.match(sql, /pilot through January 9, 2027/);
    assert.doesNotMatch(sql, /limited time|% off|promo code/i);
    // Free-while-early-access is open-ended on ElevenLabs' page, so it is recorded as that, not as a dated promo.
    assert.match(sql, /free to use during early access with fair use/);
  });

  it("adds Nano Banana 3 per-token rates only to the existing price sentence", () => {
    const statement = statements.find((item) => slugOf(item) === "nano-banana") ?? "";
    assert.match(statement, /replace\("currentPricing", \$xw\$Nano Banana 3 \(gemini-nano-banana-3, released 2026-12-08\) \$0\.0336 per 1K image\$xw\$/);
    assert.match(statement, /\$1\.50 per 1M input tokens, \$30 per 1M image output tokens/);
    assert.match(statement, /AND "currentPricing" NOT LIKE \$xw\$%\$30 per 1M image output tokens%\$xw\$;?$/);
    assert.match(statement, /AND "currentPricing" LIKE \$xw\$%Nano Banana 3 \(gemini-nano-banana-3, released 2026-12-08\) \$0\.0336 per 1K image%\$xw\$/);
  });

  it("records what the sources say, not the X-post claims", () => {
    assert.match(sql, /9\.3B parameters/);
    assert.match(sql, /OpenRouter is coming soon, so it is not available there yet/);
    assert.match(sql, /does not list a price, so none is recorded/);
    assert.doesNotMatch(sql, /\$0\.05 per second|Krea/);
    assert.match(sql, /Business availability is not confirmed/);
    assert.match(sql, /no model weights, inference code, or license/);
    assert.doesNotMatch(sql, /live preview/i);
    assert.doesNotMatch(sql, /out of beta/i);
    assert.match(sql, new RegExp(escape("not available in the EU or UK")));
  });
});
