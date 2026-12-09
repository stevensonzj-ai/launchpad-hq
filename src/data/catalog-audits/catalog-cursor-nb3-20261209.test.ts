import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { descriptionLead } from "@/components/platforms/platform-redesign-overview";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";
import { extractUrls, parsePricingProse } from "@/lib/public-data/pricing";

const FILE = "scripts/sql/catalog-cursor-nb3-20261209.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);

const SLUGS = ["cursor", "nano-banana", "nano-banana", "nano-banana"];

function thenValue(statement: string, tag: string): string {
  const match = new RegExp(`THEN \\$${tag}\\$(.*?)\\$${tag}\\$`, "s").exec(statement);
  assert.ok(match?.[1], statement.slice(0, 80));
  return match[1];
}

describe("catalog cursor + nano banana 3 guarded SQL (2026-12-09)", () => {
  it("is four platform updates and nothing else", () => {
    assert.equal(statements.length, 4);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\b/i.test(statement)));
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    const removed = ["hed", "ra"].join("");
    assert.equal(new RegExp(`\\b${removed}\\b`, "i").test(sql), false);
    assert.doesNotMatch(sql, /\bSET\s+(name|company|website|"costTier")\b/i);
    const slugs = [...sql.matchAll(/slug = \$cn\$(.*?)\$cn\$/g)].map((match) => match[1]);
    assert.deepEqual(slugs, SLUGS);
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
  });

  it("guards every statement so a second run matches nothing", () => {
    const markers = [
      "is an AI-first code editor built as a fork of VS Code",
      "Google released Nano Banana 3 (model ID gemini-nano-banana-3)",
      "Nano Banana 3 (gemini-nano-banana-3, released 2026-12-08)",
    ];
    markers.forEach((marker, index) => {
      const statement = statements[index] ?? "";
      assert.match(statement, new RegExp(`NOT LIKE \\$cn\\$%${marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}%\\$cn\\$`));
      const setPart = statement.split(/\bWHERE\s+slug\b/i)[0] ?? "";
      assert.equal(setPart.includes(marker), true, marker);
    });
    // The free-tier line is guarded by an exact match on the 2026-10-30 text, so the new text cannot match.
    const free = statements[3] ?? "";
    assert.match(free, /"freeTierFeatures" = \$cn\$[\s\S]*\(as of 2026-12-09\)\$cn\$/);
    assert.match(free, /= \$cn\$Free in the Gemini app with limits; no free tier for image models in the Gemini API \(as of 2026-10-30\)\$cn\$;?$/);
  });

  it("puts a plain opening sentence before the Cursor news note and leaves its pricing alone", () => {
    const cursor = statements[0] ?? "";
    assert.doesNotMatch(cursor, /currentPricing|freeTierFeatures|usageLimits/);
    const opener = thenValue(cursor, "cn");
    assert.doesNotMatch(opener, /Note \(/);
    assert.doesNotMatch(opener, /\$/);
    assert.match(opener, /^Grok Build, formerly Cursor, is an AI-first code editor/);
    // The else branch keeps the whole existing description after the opener.
    assert.match(cursor, /ELSE \$cn\$[\s\S]*\$cn\$ \|\| description/);
    const stored = `${opener} Note (2026-12-03): Grok's news post dated 2026-11-30 says the desktop app formerly Cursor is now Grok Build.`;
    assert.equal(descriptionLead(stored), opener);
  });

  it("records Nano Banana 3 on the existing row with sources and no invented promo", () => {
    const description = thenValue(statements[1] ?? "", "cn");
    assert.match(description, /^Nano Banana is Google's family of image generation and editing models/);
    assert.match(description, /Note \(2026-12-09\): Google released Nano Banana 3 \(model ID gemini-nano-banana-3\) on 2026-12-08/);
    assert.match(description, /same model family, so it is recorded on this row, not as a new row/);
    assert.doesNotMatch(description, /\$[0-9]/);
    assert.equal(descriptionLead(description), description.split(" Note (")[0]);
    const urls = extractUrls(description);
    for (const url of [
      "https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3",
      "https://aistudio.google.com/docs/models/gemini-nano-banana-3",
      "https://aistudio.google.com/docs/pricing",
    ]) {
      assert.ok(urls.includes(url), url);
    }
    const pricing = thenValue(statements[2] ?? "", "cn");
    assert.deepEqual(extractUrls(pricing), ["https://aistudio.google.com/docs/pricing"]);
    assert.match(pricing, /Nano Banana 3 \(gemini-nano-banana-3, released 2026-12-08\) \$0\.0336 per 1K image, \$0\.0504 per 2K, \$0\.113 per 4K, \$0\.3402 per 8K \(half that in the Batch API\)/);
    assert.match(pricing, /Nano Banana 2\.1 \$0\.0336 per 1K image, \$0\.0504 per 2K, \$0\.113 per 4K/);
    assert.match(pricing, /Nano Banana 2 \$0\.045 per 0\.5K image, \$0\.067 per 1K, \$0\.101 per 2K, \$0\.151 per 4K/);
    assert.match(pricing, /Nano Banana Pro \$0\.134 per 1K\/2K image, \$0\.24 per 4K/);
    assert.match(pricing, /original Nano Banana is \$0\.039 per image and shuts down March 15, 2027/);
    assert.match(pricing, /\(official, as of 2026-12-09\)$/);
    assert.doesNotMatch(statements.join("\n"), /limited time|promo|% off/i);
    const plans = parsePricingProse(pricing);
    assert.equal(plans.length, 3);
    assert.equal(plans[0]?.name, "Free");
  });
});
