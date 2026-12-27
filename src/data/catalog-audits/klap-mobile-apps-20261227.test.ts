import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";
import klapFacts from "@/data/facts/klap";

const sql = readFileSync("scripts/sql/catalog-klap-mobile-apps-20261227.sql", "utf8");
const statements = splitSql(sql);
const IOS_STORE = "https://apps.apple.com/app/klap-ai-video-clipping/id6839262398";
const ANDROID_STORE = "https://play.google.com/store/apps/details?id=app.klap";

describe("catalog Klap mobile apps 2026-12-27", () => {
  it("is one platform update and nothing else", () => {
    assert.equal(statements.length, 1);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\b/i.test(statement)));
    assert.doesNotMatch(sql, /opus-clip|DROP|DELETE|INSERT|ALTER/i);
    const slugs = [...sql.matchAll(/slug = \$k\$(.*?)\$k\$/g)].map((match) => match[1]);
    assert.deepEqual(slugs, ["klap"]);
    assert.match(sql, /"updatedAt"\s*=\s*now\(\)/);
    assert.match(sql, /"platformType"\s*=\s*ARRAY\['web', 'mobile', 'api'\]::text\[\]/);
    assert.match(sql, /"hasMobileApp"\s*=\s*true/);
    assert.match(sql, /"iosAppUrl"/);
    assert.match(sql, /"androidAppUrl"/);
    assert.doesNotMatch(sql, /"mobileWebFriendly"|"currentPricing"|"usageLimits"|"freeTierFeatures"|"description"/);
    assert.match(sql, /Do not run this from an agent against production/);
    assert.match(sql, /Guarded SQL only\. Platforms table\. Idempotent\. Update statements only/);
  });

  it("guards the update so a second run matches 0 rows", () => {
    const statement = statements[0] ?? "";
    assert.match(statement, /WHERE slug = \$k\$klap\$k\$/);
    assert.match(statement, /"hasMobileApp" IS DISTINCT FROM true/);
    assert.match(statement, /"iosAppUrl" IS DISTINCT FROM \$k\$https:\/\/apps\.apple\.com\/app\/klap-ai-video-clipping\/id6839262398\$k\$/);
    assert.match(statement, /"androidAppUrl" IS DISTINCT FROM \$k\$https:\/\/play\.google\.com\/store\/apps\/details\?id=app\.klap\$k\$/);
    assert.match(statement, /"platformType" IS DISTINCT FROM \$k\$\{web,mobile,api\}\$k\$::text\[\]/);
    assert.doesNotMatch(statement, /FROM ARRAY\[/i);
    const quotes = [...sql.matchAll(/\$k\$([\s\S]*?)\$k\$/g)].map((match) => match[1]);
    assert.ok(quotes.includes(IOS_STORE));
    assert.ok(quotes.includes(ANDROID_STORE));
    assert.equal(quotes.filter((quote) => quote === "klap").length, 1);
  });

  it("matches the fact-file store URLs and keeps promo codes out of facts and SQL", () => {
    assert.deepEqual(klapFacts.platforms?.value, ["Web", "iOS", "Android", "API", "MCP server"]);
    assert.equal(klapFacts.platforms?.checkedAt, "2026-12-27");
    assert.equal(klapFacts.apps?.value.ios, IOS_STORE);
    assert.equal(klapFacts.apps?.value.android, ANDROID_STORE);
    assert.equal(klapFacts.apps?.checkedAt, "2026-12-27");
    const factsBlob = JSON.stringify(klapFacts);
    assert.equal(factsBlob.includes("NOTGFXEG"), false);
    assert.equal(factsBlob.includes("via="), false);
    assert.equal(sql.includes("NOTGFXEG"), false);
    assert.doesNotMatch(sql, /via=|affiliate/i);
  });
});
