import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const sql = readFileSync("scripts/sql/catalog-rollout-followups-20261224.sql", "utf8");
const statements = splitSql(sql);
const snapshot = JSON.parse(readFileSync("src/lib/mcp/catalog-snapshot.json", "utf8")) as {
  rows: Array<Record<string, unknown> & { slug: string }>;
};
const row = (slug: string) => snapshot.rows.find((r) => r.slug === slug);

/** The old text a text statement guards on, between its last pair of $rs$ quotes. */
const guardText = (statement: string): string => {
  const parts = statement.split("$rs$");
  return parts[parts.length - 2];
};

const ENUM_STATEMENTS = [0, 3, 4];
const TEXT_STATEMENTS = [1, 2, 5, 6, 7];

describe("rollout follow-ups guarded SQL (2026-12-24)", () => {
  it("is eight updates to three rows and nothing else", () => {
    assert.equal(statements.length, 8);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\s+SET\b/.test(statement)));
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
    const slugs = statements.map((statement) => /slug = \$rs\$([a-z0-9-]+)\$rs\$/.exec(statement)?.[1]);
    assert.deepEqual(slugs, [
      "invideo-ai",
      "invideo-ai",
      "invideo-ai",
      "invideo-ai",
      "wix-ai",
      "beatoven-ai",
      "beatoven-ai",
      "beatoven-ai",
    ]);
    assert.doesNotMatch(sql, /\bSET\s+(name|company|website|slug|description)\b/i);
  });

  it("guards the level and tier changes on the values the snapshot holds", () => {
    assert.match(statements[0], /SET "privacyLevel" = 'LOW'[\s\S]*AND "privacyLevel" = 'MEDIUM'$/);
    assert.equal(row("invideo-ai")?.privacyLevel, "MEDIUM");
    assert.match(statements[3], /SET "costTier" = 'PAID'[\s\S]*AND "costTier" = 'FREEMIUM'$/);
    assert.equal(row("invideo-ai")?.costTier, "FREEMIUM");
    assert.match(statements[4], /SET "privacyLevel" = 'LOW'[\s\S]*AND "privacyLevel" = 'HIGH'$/);
    assert.equal(row("wix-ai")?.privacyLevel, "HIGH");
    // Apollo.io was flagged too, but its row already says LOW: no statement.
    assert.equal(row("apollo-io")?.privacyLevel, "LOW");
    assert.doesNotMatch(sql, /slug = \$rs\$apollo-io\$rs\$/);
    assert.equal(ENUM_STATEMENTS.length + TEXT_STATEMENTS.length, statements.length);
  });

  it("guards each text statement on the text the catalog snapshot holds", () => {
    const fields = ["freeTierFeatures", "usageLimits", "freeTierFeatures", "currentPricing", "usageLimits"];
    const snapshotText = JSON.stringify(snapshot);
    TEXT_STATEMENTS.forEach((index, i) => {
      const statement = statements[index];
      assert.match(statement, new RegExp(`AND "${fields[i]}" = \\$rs\\$`));
      assert.ok(
        snapshotText.includes(JSON.stringify(guardText(statement)).slice(1, -1)),
        `guard text not in the snapshot: ${guardText(statement).slice(0, 60)}`,
      );
    });
  });

  it("gives every new sentence a source and date, and no prices", () => {
    for (const index of TEXT_STATEMENTS) {
      const newText = statements[index].split("$rs$")[1];
      assert.match(newText, /\(https:\/\/[^ ]+, as of 2026-12-24\)$/);
      assert.doesNotMatch(newText, /\$\d/);
    }
    assert.match(statements[1], /No free plan is listed/);
    assert.match(statements[5], /discontinued its consumer service/);
  });
});
