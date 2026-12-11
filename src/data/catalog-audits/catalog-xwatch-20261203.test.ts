import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { getToolFacts } from "@/data/facts";
import { usesRedesignV1 } from "@/data/facts/types";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const FILE = "scripts/sql/catalog-xwatch-20261203.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);

const SLUGS = ["cursor", "gemini", "chatgpt", "notion-ai", "zapier", "heygen", "claude", "mistral-vibe"];

function noteBodies(statement: string): [string, string] {
  const bodies = [...statement.matchAll(/\$xw\$( ?Note \(2026-12-03\): .*?)\$xw\$/g)].map((match) => match[1] ?? "");
  assert.equal(bodies.length, 2, statement.slice(0, 80));
  return [bodies[0] ?? "", bodies[1] ?? ""];
}

/** Sentence breaks are ". " before a capital. Decimals such as 2.5 and $0.75 stay inside a sentence. */
function sentences(note: string): string[] {
  return note
    .replace(/^ ?Note \(2026-12-03\): /, "")
    .split(/(?<=\.)\s+(?=[A-Z])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

describe("catalog xwatch 2026-12-03 guarded SQL", () => {
  it("is eight platform updates and nothing else", () => {
    assert.equal(statements.length, 8);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\b/i.test(statement)));
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    assert.doesNotMatch(sql, /\bhedra\b/i);
    assert.doesNotMatch(sql, /\bSET\s+(name|company)\b/i);
    const slugs = [...sql.matchAll(/slug = \$xw\$(.*?)\$xw\$/g)].map((match) => match[1]);
    assert.deepEqual(slugs, SLUGS);
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
  });

  it("guards each note so a second run matches nothing", () => {
    const markers: string[] = [];
    for (const statement of statements) {
      const marker = /NOT LIKE \$xw\$%(.*?)%\$xw\$/.exec(statement);
      assert.ok(marker?.[1], statement.slice(0, 120));
      const setPart = statement.split(/\bWHERE\s+slug\b/i)[0] ?? "";
      assert.equal(setPart.includes(marker[1]), true, marker[1]);
      const [emptyNote, appendNote] = noteBodies(statement);
      assert.equal(appendNote, ` ${emptyNote}`);
      assert.equal(setPart.includes(emptyNote), true);
      const count = sentences(emptyNote).length;
      assert.ok(count >= 1 && count <= 4, `${count} sentences: ${emptyNote.slice(0, 80)}`);
      markers.push(marker[1]);
    }
    assert.equal(new Set(markers).size, markers.length);
  });

  it("keeps the zapier note off the unrun MCP free-period dates", () => {
    const zapier = statements.find((statement) => /slug = \$xw\$zapier\$xw\$/.test(statement)) ?? "";
    assert.match(zapier, /agent-built Zaps says they are in public beta for all free and paid accounts/);
    assert.match(zapier, /December 31, 2026/);
    assert.doesNotMatch(zapier, /5 January 2027|12 pm ET|MCP tool calls|Next Gen/i);
    assert.doesNotMatch(sql, /gradual/i);
    assert.doesNotMatch(sql, /AI Meeting Notes/);
  });

  it("records the Cursor rename without calling the new models included", () => {
    const cursor = statements.find((statement) => /slug = \$xw\$cursor\$xw\$/.test(statement)) ?? "";
    assert.match(cursor, /formerly Cursor/);
    assert.match(cursor, /\bCursor\b/);
    assert.match(cursor, /does not list them on Free or Plus/);
    assert.match(cursor, /billed separately from prepaid credit/);
    assert.doesNotMatch(cursor, /\bincluded\b/i);
    assert.doesNotMatch(cursor, /displayName|Grok Build"\s*,/);
  });
});

describe("catalog xwatch 2026-12-03 fact overlays", () => {
  it("moves Cursor's plan source to grok.com/pricing and lists Teams seats", () => {
    const facts = getToolFacts("cursor");
    assert.ok(facts);
    assert.equal(facts.displayName?.value, "Grok Build (Cursor)");
    assert.equal(facts.lifecycle, "renamed");
    assert.equal(facts.status?.value.formerName, "Cursor");
    assert.equal(facts.company, undefined);
    assert.equal(facts.overviewLayout, undefined);
    const plans = facts.plans!;
    assert.equal(plans.sourceUrl, "https://grok.com/pricing");
    assert.equal(plans.checkedAt, "2026-12-03");
    assert.equal(plans.verifiedAt, "2026-12-03");
    assert.equal(plans.gatheredBy, "cursor");
    assert.equal(plans.verifiedBy, "cursor-recheck");
    assert.equal(plans.status, "verified");
    const rows = plans.value;
    assert.equal(rows.find((plan) => plan.name === "Plus")?.price, "$8");
    assert.equal(rows.find((plan) => plan.name === "Teams Premium")?.price, "$30");
    assert.equal(rows.find((plan) => plan.name === "Teams Super")?.price, "$100");
    assert.equal(rows.find((plan) => plan.name === "Teams Ultra")?.price, "$200");
    assert.equal(rows.some((plan) => plan.name === "Teams" && plan.price === "From $30"), false);
    assert.match(plans.note ?? "", /Plus is not available for Teams/);
    assert.match(plans.note ?? "", /not re-read on 2026-12-03/);
    assert.match(facts.changelog?.map((entry) => entry.summary).join(" ") ?? "", /Teams seats are Premium \$30/);
  });

  it("extends Gemini API pricing and leaves the redesign and the Hydrogen check date", () => {
    const facts = getToolFacts("gemini");
    assert.ok(facts);
    assert.equal(facts.overviewLayout, "redesign-v1");
    assert.equal(usesRedesignV1(facts), true);
    const api = facts.apiPricing!;
    assert.equal(api.checkedAt, "2026-11-16");
    assert.equal(api.gatheredBy, "cursor");
    assert.equal(api.verifiedBy, "cursor-recheck");
    assert.equal(api.sourceUrl, "https://ai.google.dev/gemini-api/docs/pricing");
    assert.match(api.value, /\$0\.75 text input/);
    assert.match(api.value, /\$3\.00 audio input/);
    assert.match(api.value, /\$1\.00 image or video input/);
    assert.match(api.value, /\$4\.50 text output/);
    assert.match(api.value, /\$12\.00 audio output/);
    assert.match(api.value, /\$3\.50 per 1M tokens \(about \$0\.0053 per minute\)/);
    assert.match(api.value, /\$21\.00 per 1M tokens \(about \$0\.0315 per minute\)/);
    assert.match(api.value, /Tasks in Gemini is free of charge/);
    assert.match(api.value, /no end date is published/);
    assert.match(api.note ?? "", /2026-12-03/);
    assert.match(api.note ?? "", /checkedAt stays 2026-11-16/);
    assert.equal(api.updatedAt, "2026-12-03");
    assert.equal(facts.freeTier?.checkedAt, "2026-12-01");
    assert.match(facts.changelog?.map((entry) => entry.summary).join(" ") ?? "", /Gemini 4 Live/);
  });
});
