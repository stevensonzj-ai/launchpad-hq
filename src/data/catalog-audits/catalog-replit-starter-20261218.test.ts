import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const sql = readFileSync("scripts/sql/catalog-replit-starter-20261218.sql", "utf8");
const statements = splitSql(sql);

describe("Replit Starter wording guarded SQL (2026-12-18)", () => {
  it("is three updates to the replit-agent row and nothing else", () => {
    assert.equal(statements.length, 3);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\s+SET\b/.test(statement)));
    assert.ok(statements.every((statement) => /slug = \$rs\$replit-agent\$rs\$/.test(statement)));
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
    assert.doesNotMatch(sql, /\bSET\s+(name|company|website|slug|description|"currentPricing")\b/i);
  });

  it("guards each statement so a second run matches nothing", () => {
    assert.match(statements[0], /AND "freeTierFeatures" = \$rs\$Free Replit account with limited compute; Agent available on paid plans\$rs\$;?$/);
    assert.match(statements[1], /AND "usageLimits" = \$rs\$Free: limited compute \+ storage; Core: Agent access \+ higher compute; Teams: collaboration\$rs\$;?$/);
    assert.match(statements[2], /AND "costTier" = 'FREEMIUM';?$/);
  });

  it("states the docs' wording with a source and date, and no prices", () => {
    assert.match(statements[0], /Starter is no longer available to new builders as of November 2026/);
    assert.match(statements[0], /3-day free trial of Core, which requires a payment method/);
    for (const statement of statements.slice(0, 2)) {
      assert.match(statement, /https:\/\/docs\.replit\.com\/help\/pricing-and-plans, as of 2026-12-18/);
      assert.doesNotMatch(statement.replace(/\$rs\$/g, ""), /\$\d/);
    }
  });
});
