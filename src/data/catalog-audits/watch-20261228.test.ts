import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { DEALS } from "@/data/deals";
import { getToolFacts } from "@/data/facts";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const sql = readFileSync("scripts/sql/catalog-watch-20261228.sql", "utf8");
const statements = splitSql(sql);

const SLUGS = [
  "anthropic-api",
  "claude",
  "mistral-vibe",
  "mistral-vibe",
  "openai-api",
  "kimi",
  "kimi",
  "z-ai",
  "aleph-alpha-luminous",
  "cohere",
  "hermes-agent",
  "openrouter",
  "windsurf",
];

const DESCRIPTION_MARKERS = [
  ["claude", "Opus 5.6"],
  ["mistral-vibe", "Voxtral 3.1"],
  ["openai-api", "GPT-6.2 Cyber"],
  ["kimi", "K3.2 Flash"],
  ["z-ai", "GLM-5.4 License"],
  ["aleph-alpha-luminous", "business combination"],
  ["cohere", "Aleph Alpha"],
  ["hermes-agent", "v1.1.0"],
  ["openrouter", "3D Generation"],
  ["windsurf", "Free with ChatGPT"],
] as const;

function slugOf(statement: string): string {
  return /slug = \$w\$(.*?)\$w\$/.exec(statement)?.[1] ?? "";
}

describe("catalog watch guarded SQL (2026-12-28)", () => {
  it("is thirteen platform updates and nothing else", () => {
    assert.equal(statements.length, 13);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\b/i.test(statement)));
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    const removed = ["hed", "ra"].join("");
    assert.equal(new RegExp(`\\b${removed}\\b`, "i").test(sql), false);
    assert.doesNotMatch(sql, /via=|affiliate|promo code/i);
    assert.deepEqual(statements.map(slugOf), SLUGS);
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
    assert.match(sql, /Do not run this from an agent against production/);
    assert.match(sql, /Guarded SQL only\. Platforms table\. Idempotent\. Update statements only/);
    assert.match(sql, /No user tables\. No new rows\. No new slugs/);
  });

  it("guards every statement so a second run matches 0 rows", () => {
    assert.match(statements[0] ?? "", /AND "currentPricing" = \$w\$API per 1M tokens \(claude\.com\/pricing, as of 2026-10-14\)/);
    assert.match(statements[2] ?? "", /AND "currentPricing" = \$w\$Free \$0; Pro \$14\.99\/mo excluding taxes/);
    assert.match(statements[5] ?? "", /AND "currentPricing" = \$w\$Free \$0; Plus \$15\/mo, Pro \$31\/mo, Max \$79\/mo, Ultra \$159\/mo, billed annually; monthly-billing prices not shown/);
    for (const [slug, marker] of DESCRIPTION_MARKERS) {
      const statement = statements.find((item) => slugOf(item) === slug && item.includes(`%${marker}%`));
      assert.ok(statement, `${slug} ${marker}`);
      assert.match(statement, new RegExp(`description NOT LIKE \\$w\\$%${marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}%\\$w\\$`));
      const appended = /description \|\| \$w\$([\s\S]*?)\$w\$/.exec(statement)?.[1] ?? "";
      assert.ok(appended.includes(marker), `${slug} append includes ${marker}`);
    }
  });

  it("records the verified facts and leaves dropped claims out", () => {
    assert.match(sql, /Opus 5\.6 \$4 in \/ \$20 out; Sonnet 5\.6 \$2 \/ \$10; Opus 5\.5 \$4 in \/ \$20 out; Sonnet 5\.5 \$2 \/ \$10/);
    assert.match(sql, /Max \$74\.99\/mo excluding taxes \(5x Pro usage in Vibe\)/);
    assert.match(sql, /Voxtral 3\.1/);
    assert.match(sql, /GPT-6\.2 Cyber is available to select Daybreak Red customers/);
    assert.match(sql, /prebuilt agents for CI diagnosis, code review, and security review/);
    assert.doesNotMatch(sql, /December 23, 2026 \(https:\/\/developers\.openai\.com/);
    assert.match(sql, /Plus \$15\/mo billed annually or \$19\/mo billed monthly/);
    assert.match(sql, /GLM-5\.4 License/);
    assert.match(sql, /business combination with Aleph Alpha completed/);
    assert.match(sql, /Hermes Agent v1\.1\.0/);
    assert.match(sql, /3D Generation API as alpha/);
    assert.doesNotMatch(sql, /December 24/);
    assert.match(sql, /Free with ChatGPT/);
    assert.match(sql, /January 3, 2027/);
    assert.doesNotMatch(sql, /DeepSeek V4\.1 Flash|Amazon Ergo|Seedance 2\.6|Mistral 5 50%/);
    assert.doesNotMatch(statements[4] ?? "", /"currentPricing"/);
    assert.doesNotMatch(statements[7] ?? "", /"currentPricing"/);
  });

  it("matches the fact files and the two /deals entries", () => {
    const anthropic = getToolFacts("anthropic-api");
    assert.equal(anthropic?.plans?.value.find((plan) => plan.name === "Claude Opus 5.6")?.price, "$4 input / $20 output per million tokens");
    assert.equal(anthropic?.plans?.value.find((plan) => plan.name === "Claude Sonnet 5.6")?.price, "$2 input / $10 output per million tokens");
    assert.equal(anthropic?.plans?.value.find((plan) => plan.name === "Claude Opus 5.5")?.price, "$4 input / $20 output per million tokens");
    assert.match(getToolFacts("claude")?.features?.value.join(" ") ?? "", /Sonnet 5\.6 the new default model on the Free plan/);
    assert.equal(getToolFacts("claude")?.plans?.value.find((plan) => plan.name === "Pro")?.price, "$17");
    assert.equal(getToolFacts("mistral-vibe")?.plans?.value.find((plan) => plan.name === "Max")?.price, "$74.99");
    assert.match(getToolFacts("openai-api")?.features?.value.join(" ") ?? "", /GPT-6\.2 Cyber/);
    assert.equal(getToolFacts("kimi")?.plans?.value.find((plan) => plan.name === "Plus")?.limits, "Monthly billing $19/month");
    assert.match(getToolFacts("z-ai")?.features?.value.join(" ") ?? "", /GLM-5\.4 License/);
    assert.match(getToolFacts("aleph-alpha-luminous")?.status?.value.headline ?? "", /December 23, 2026/);
    assert.match(getToolFacts("cohere")?.features?.value.join(" ") ?? "", /Aleph Alpha/);
    assert.match(getToolFacts("hermes-agent")?.features?.value.join(" ") ?? "", /v1\.1\.0/);
    assert.match(getToolFacts("openrouter")?.features?.value.join(" ") ?? "", /3D Generation API is in alpha/);
    assert.match(getToolFacts("windsurf")?.features?.value.join(" ") ?? "", /Free accounts can claim \$200/);

    const openrouter = DEALS.find((offer) => offer.platformSlug === "openrouter" && offer.offerType === "discount");
    assert.ok(openrouter);
    assert.equal(openrouter.expiresAt, "2026-12-31");
    assert.equal(openrouter.lastChecked, "2026-12-28");
    assert.match(openrouter.details, /inworld\/inworld-tts-2-realtime:free/);
    assert.match(openrouter.details, /inworld\/inworld-tts-2-flash-realtime:free/);

    const windsurf = DEALS.find((offer) => offer.platformSlug === "windsurf" && offer.offerType === "discount");
    assert.ok(windsurf);
    assert.equal(windsurf.expiresAt, "2027-01-03");
    assert.equal(windsurf.lastChecked, "2026-12-28");
    assert.equal(JSON.stringify(getToolFacts("openrouter")).includes("via="), false);
    assert.equal(JSON.stringify(getToolFacts("windsurf")).includes("via="), false);
  });
});
