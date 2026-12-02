import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { getToolFacts } from "@/data/facts";
import { getStaticTutorialForPlatform } from "@/data/tutorials";
import { PLATFORM_REDIRECTS } from "@/lib/catalog-redirects";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const FILE = "scripts/sql/catalog-amazon-ergo-20261201.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);

describe("Amazon Ergo guarded SQL", () => {
  it("inserts one row and appends the Bedrock cross-mention, both as no-ops on a rerun", () => {
    assert.equal(statements.length, 2);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    const [insert, update] = statements;
    assert.match(insert ?? "", /^INSERT INTO platforms \(/);
    assert.match(insert ?? "", /WHERE NOT EXISTS \(SELECT 1 FROM platforms WHERE slug = \$ae\$amazon-ergo\$ae\$\)/);
    assert.match(
      insert ?? "",
      /AND EXISTS \(SELECT 1 FROM categories WHERE id = \$ae\$cmnxhfk4u004q88svb7gaw4ew\$ae\$ AND slug = \$ae\$ai-apis-developer-services\$ae\$\)/,
    );
    assert.match(insert ?? "", /\$ae\$PAID\$ae\$::"CostTier"/);
    assert.match(insert ?? "", /\$ae\$INTERMEDIATE\$ae\$::"Difficulty"/);
    assert.match(insert ?? "", /\$ae\$HIGH\$ae\$::"PrivacyLevel"/);
    assert.match(insert ?? "", /626 GB/);
    assert.doesNotMatch(sql, /\bopen[- ]source\b/i);
    assert.match(
      update ?? "",
      /^UPDATE platforms SET "complementaryTools" = array_append\("complementaryTools", \$ae\$Amazon Ergo\$ae\$\)/,
    );
    assert.match(update ?? "", /WHERE slug = \$ae\$amazon-bedrock\$ae\$ AND NOT \(\$ae\$Amazon Ergo\$ae\$ = ANY\("complementaryTools"\)\)/);
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER)\b/);
  });
});

describe("Amazon Ergo facts and guide", () => {
  const facts = getToolFacts("amazon-ergo");

  it("records the re-checked launch facts and does not pick a knowledge-cutoff month", () => {
    assert.ok(facts);
    assert.equal(facts.slug, "amazon-ergo");
    assert.equal(facts.displayName?.value, "Amazon Ergo");
    assert.equal(facts.officialUrl?.value, "https://aws.amazon.com/products/ergo/");
    assert.equal(facts.officialUrl?.checkedAt, "2026-12-01");
    assert.equal(facts.freeTier?.value.available, false);
    assert.match(facts.freeTier?.value.summary ?? "", /626 GB/);
    assert.match(facts.apiPricing?.value ?? "", /\$1\.00/);
    assert.match(facts.apiPricing?.value ?? "", /\$1\.10/);
    assert.match(facts.apiPricing?.value ?? "", /Flex and for Batch|Flex and Batch/);
    assert.match(facts.apiPricing?.value ?? "", /will be announced later/);
    const text = JSON.stringify(facts);
    assert.match(text, /May 2026/);
    assert.match(text, /June 2026/);
    assert.match(text, /does not pick one|disagree/);
    assert.match(text, /open-weights/i);
    assert.doesNotMatch(text, /open[- ]source/i);
    assert.equal(facts.plans?.value.length, 2);
  });

  it("cross-mentions Bedrock and Kiro without inventing Kiro credit rules", () => {
    const bedrock = getToolFacts("amazon-bedrock");
    assert.match(bedrock?.models?.value.join(" ") ?? "", /amazon\.ergo-1\.0/);
    assert.match(bedrock?.features?.value.join(" ") ?? "", /Standard, Flex, and Batch are the same rate/);
    assert.equal(bedrock?.features?.checkedAt, "2026-12-01");
    const kiro = getToolFacts("kiro");
    assert.match(kiro?.features?.value.join(" ") ?? "", /lists Kiro as a coding tool/);
    assert.match(kiro?.features?.value.join(" ") ?? "", /does not say how Kiro credits/);
    assert.equal(kiro?.features?.checkedAt, "2026-12-01");
  });

  it("ships a pick-and-setup guide and a precautionary ergo redirect, and no model-family page", () => {
    const guide = getStaticTutorialForPlatform("amazon-ergo");
    assert.ok(guide);
    assert.equal(guide.platformSlug, "amazon-ergo");
    assert.equal(guide.archetype, "pick-and-setup");
    assert.equal(guide.lastReviewedAt, "2026-12-01");
    assert.equal(guide.disclosure, undefined);
    assert.doesNotMatch(JSON.stringify(guide), /open[- ]source/i);
    assert.equal(PLATFORM_REDIRECTS.ergo, "amazon-ergo");
    assert.equal(existsSync(join(process.cwd(), "src/data/models/ergo.ts")), false);
  });
});
