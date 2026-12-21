import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const sql = readFileSync("scripts/sql/catalog-mem-shutdown-20261221.sql", "utf8");
const statements = splitSql(sql);
const snapshot = JSON.parse(readFileSync("src/lib/mcp/catalog-snapshot.json", "utf8")) as unknown;

/** The old text each statement guards on, between its last pair of $rs$ quotes. */
const guardText = (statement: string): string => {
  const parts = statement.split("$rs$");
  return parts[parts.length - 2];
};

describe("Mem shutdown wording guarded SQL (2026-12-21)", () => {
  it("is three updates to the mem row and nothing else", () => {
    assert.equal(statements.length, 3);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\s+SET\b/.test(statement)));
    assert.ok(statements.every((statement) => /slug = \$rs\$mem\$rs\$/.test(statement)));
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
    assert.doesNotMatch(sql, /\bSET\s+(name|company|website|slug|description|"costTier")\b/i);
  });

  it("guards each statement on the text the catalog snapshot holds", () => {
    assert.match(statements[0], /AND "freeTierFeatures" = \$rs\$/);
    assert.match(statements[1], /AND "currentPricing" = \$rs\$/);
    assert.match(statements[2], /AND "usageLimits" = \$rs\$/);
    const snapshotText = JSON.stringify(snapshot);
    for (const statement of statements) {
      assert.ok(
        snapshotText.includes(JSON.stringify(guardText(statement)).slice(1, -1)),
        `guard text not in the snapshot: ${guardText(statement).slice(0, 60)}`,
      );
    }
  });

  it("states the shutdown with a source and date, and no prices in the new text", () => {
    for (const statement of statements) {
      const newText = statement.split("$rs$")[1];
      assert.match(newText, /January 15, 2027/);
      assert.match(newText, /https:\/\/get\.mem\.ai\/pricing, as of 2026-12-21/);
      assert.doesNotMatch(newText, /\$\d/);
    }
    assert.match(statements[1], /no longer offering new paid subscriptions/);
  });
});
