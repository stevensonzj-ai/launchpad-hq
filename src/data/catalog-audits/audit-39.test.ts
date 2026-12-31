import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { AUDIT_39_SKIPPED, CHECKED_AT } from "@/data/catalog-audits/audit-39";
import { getToolFacts } from "@/data/facts";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const sql = readFileSync("scripts/sql/catalog-xwatch-20261130.sql", "utf8");
const statements = splitSql(sql);

describe("catalog audit 39 guarded SQL", () => {
  it("is four platform updates and nothing else", () => {
    assert.equal(statements.length, 4);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\b/i.test(statement)));
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    assert.doesNotMatch(sql, /\bhedra\b/i);
    const slugs = [...sql.matchAll(/slug = \$xw\$(.*?)\$xw\$/g)].map((match) => match[1]);
    assert.deepEqual(slugs, ["qwen", "krea", "claude-code", "zapier"]);
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
  });

  it("guards each note so a second run matches nothing", () => {
    for (const statement of statements) {
      const marker = /NOT LIKE \$xw\$%(.*?)%\$xw\$/.exec(statement);
      assert.ok(marker, statement.slice(0, 120));
      const setPart = statement.split(/\bWHERE\b/i)[0] ?? "";
      assert.equal(setPart.includes(marker[1]), true, marker[1]);
    }
  });

  it("records both Zapier MCP free-period bounds", () => {
    assert.match(sql, /23 November 2026 at 12 pm ET/);
    assert.match(sql, /5 January 2027 at 12 pm ET/);
  });
});

describe("catalog audit 39 fact overlays", () => {
  it("records Qwen-Audio-3.1-Live on the Qwen row and leaves the API rates dated 2026-11-20", () => {
    const features = getToolFacts("qwen")!.features!;
    // 2026-12-04 moved this fact onto the Qwen4-35B-A3B model card.
    // Catalog watch 2026-12-31 moved it onto the Qwen-Audio-4 / Qwen-Image-3.5 sources.
    // The audio page stays in the note, and the audio sentences stay in the value.
    assert.equal(features.checkedAt, "2026-12-31");
    assert.equal(features.sourceUrl, "https://www.alibabacloud.com/help/en/model-studio/newly-released-models");
    assert.match(features.note ?? "", /qwen-audio-3-1-live/);
    const text = features.value.join(" ");
    assert.match(text, /Qwen-Audio-3\.1-Live \(model id qwen-audio-3\.1-live\)/);
    assert.match(text, /\$0\.000710 per second in Singapore/);
    assert.match(text, /\$0\.000471 per second in China \(Beijing\)/);
    assert.match(text, /3-second minimum per session/);
    assert.match(text, /does not state an end date/);
    assert.match(text, /not as a new row/);
    assert.equal(getToolFacts("qwen")!.apiPricing!.checkedAt, "2026-11-20");
    assert.equal(getToolFacts("qwen-audio-3-1-live"), undefined);
  });

  it("records Krea Motion without a paid-plan export claim", () => {
    const features = getToolFacts("krea")!.features!;
    assert.equal(features.checkedAt, CHECKED_AT);
    assert.equal(features.sourceUrl, "https://www.krea.ai/docs/changelog");
    const text = features.value.join(" ");
    assert.match(text, /Krea Motion is live/);
    assert.match(text, /up to 5 Motion exports at once/);
    assert.match(text, /does not say which plans can export/);
    assert.match(text, /native 4K and 10-bit HDR/);
    assert.match(text, /Claude Opus 4\.5 is removed from the Krea Agent/);
    assert.doesNotMatch(text, /paid plan/i);
    assert.equal(getToolFacts("krea")!.plans!.checkedAt, "2026-11-20");
  });

  it("records Claude Ship on the Claude Code row", () => {
    const features = getToolFacts("claude-code")!.features!;
    assert.equal(features.checkedAt, CHECKED_AT);
    assert.equal(features.sourceUrl, "https://code.claude.com/docs/en/claude-ship");
    const text = features.value.join(" ");
    assert.match(text, /Claude Ship is a set of agents for GitHub pull requests/);
    assert.match(text, /Team and Enterprise plans/);
    assert.match(text, /Code Review is generally available/);
    assert.match(text, /PR Steward and Claude Approvals are in public beta/);
    assert.match(text, /Zero Data Retention/);
    assert.match(text, /customer-managed encryption keys/);
    assert.equal(getToolFacts("claude-code")!.plans!.checkedAt, "2026-11-20");
  });

  it("records the Zapier MCP free period with both end bounds", () => {
    const features = getToolFacts("zapier")!.features!;
    assert.equal(features.checkedAt, CHECKED_AT);
    assert.equal(features.sourceUrl, "https://docs.zapier.com/mcp/overview/usage");
    const text = `${features.value.join(" ")} ${features.note ?? ""}`;
    assert.match(text, /23 November 2026 at 12 pm ET/);
    assert.match(text, /5 January 2027 at 12 pm ET/);
    assert.match(text, /successful MCP tool calls use 0 tasks/);
    assert.equal(getToolFacts("zapier")!.plans!.checkedAt, "2026-11-20");
  });

  it("lists the five skips and does not open a slug for them", () => {
    assert.equal(AUDIT_39_SKIPPED.length, 5);
    const items = AUDIT_39_SKIPPED.map((row) => row.item).join(" ");
    assert.match(items, /Seed Audio 1\.5/);
    assert.match(items, /Nemotron-Labs-Image-30B-A3B/);
    assert.match(items, /Liquid d1\.3-ultra/);
    assert.match(items, /Genspark offer/);
    assert.match(items, /GPT-6\.2 Sol in regular ChatGPT/);
    const liquid = AUDIT_39_SKIPPED.find((row) => row.item === "Liquid d1.3-ultra");
    const sol = AUDIT_39_SKIPPED.find((row) => row.item === "GPT-6.2 Sol in regular ChatGPT");
    const genspark = AUDIT_39_SKIPPED.find((row) => row.item === "Genspark offer");
    assert.ok(liquid);
    assert.ok(sol);
    assert.ok(genspark);
    assert.equal(liquid.status, "not-confirmed");
    assert.match(liquid.reason, /\$0\.042 per million input tokens/);
    assert.match(liquid.reason, /65,536/);
    assert.match(liquid.reason, /do not list d1\.3-ultra/);
    assert.match(sol.reason, /Work, Codex, and the API/);
    assert.match(sol.reason, /To use GPT-6\.2 Astra or Sol in ChatGPT, open Work/);
    assert.match(genspark.reason, /vendor page was not checked/);
    assert.equal(getToolFacts("seed-audio"), undefined);
    assert.equal(getToolFacts("nemotron-labs-image"), undefined);
    assert.equal(getToolFacts("liquid"), undefined);
    assert.doesNotMatch(sql, /\$xw\$(seed-audio|nemotron|liquid|genspark|chatgpt)\$xw\$/i);
  });
});
