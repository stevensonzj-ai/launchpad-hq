import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { getToolFacts } from "@/data/facts";
import { xaiGrok } from "@/data/models/xai-grok";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const sql = readFileSync("scripts/sql/catalog-watch-20270101.sql", "utf8");
const statements = splitSql(sql);

const SLUGS = ["qwen", "kimi"];

const QWEN_OLD = " Qwen-Audio-3.1-Live stays on this row.";
const KIMI_OLD =
  "Membership (official pricing page, as of 2026-10-26): Free $0; Plus $15/mo, Pro $31/mo, Max $79/mo, Ultra $159/mo, billed annually; monthly-billing prices not shown.";
const KIMI_NEW =
  "Membership (as of 2026-12-28): Free $0; Plus $15/mo billed annually or $19/mo billed monthly; Pro $31/mo billed annually or $39/mo billed monthly; Max $79/mo billed annually or $99/mo billed monthly; Ultra $159/mo billed annually or $199/mo billed monthly.";

const GROK5_WHICH =
  "SpaceXSI announced Grok 5 in beta on Dec 31, 2026 (grok-5-beta, 576k context). API access is limited to selected enterprise teams during the beta. API list price is $2 input and $6 output per 1M tokens for prompts under 256k; during the beta it is 50% off, at $1 and $3. No calendar end date is stated for the discount.";

function slugOf(statement: string): string {
  return /slug = \$w\$(.*?)\$w\$/.exec(statement)?.[1] ?? "";
}

describe("catalog watch guarded SQL (2027-01-01)", () => {
  it("is two platform updates and nothing else", () => {
    assert.equal(statements.length, 2);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\b/i.test(statement)));
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    assert.doesNotMatch(sql, /"currentPricing"/);
    const removed = ["hed", "ra"].join("");
    assert.equal(new RegExp(`\\b${removed}\\b`, "i").test(sql), false);
    assert.doesNotMatch(sql, /via=|affiliate|promo code/i);
    assert.doesNotMatch(sql, /x\.com|twitter\.com|utm_/i);
    assert.deepEqual(statements.map(slugOf), SLUGS);
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
    assert.ok(statements.every((statement) => /SET[\s\S]*description/.test(statement)));
    assert.doesNotMatch(sql, /slug = \$w\$grok\$w\$/);
    assert.match(sql, /Do not run this from an agent against production/);
    assert.match(sql, /Guarded SQL only\. Platforms table\. Idempotent\. Update statements only/);
    assert.match(sql, /No user tables\. No new rows\. No new slugs/);
    assert.match(sql, /Fields changed: description and "updatedAt" only/);
  });

  it("guards every statement with replace() and a LIKE check so a second run matches 0 rows", () => {
    for (const statement of statements) {
      assert.match(statement, /replace\(/);
      assert.match(statement, /AND description LIKE \$w\$%/);
    }
    const qwen = statements[0] ?? "";
    assert.match(qwen, /replace\(\s*description,/);
    assert.ok(qwen.includes(`$w$${QWEN_OLD}$w$`));
    assert.match(qwen, /AND description LIKE \$w\$% Qwen-Audio-3\.1-Live stays on this row\.%\$w\$/);
    const kimi = statements[1] ?? "";
    assert.ok(kimi.includes(`$w$${KIMI_OLD}$w$`));
    assert.ok(kimi.includes(`$w$${KIMI_NEW}$w$`));
    assert.ok(kimi.includes(`AND description LIKE $w$%${KIMI_OLD}%$w$`));
  });
});

describe("catalog watch Grok 5 Beta (2027-01-01)", () => {
  it("adds grok-5-beta as the first current registry entry with list prices", () => {
    assert.equal(xaiGrok.lastVerifiedAt, "2027-01-01");
    const grok5 = xaiGrok.versions[0];
    assert.ok(grok5);
    assert.equal(grok5.id, "grok-5-beta");
    assert.equal(grok5.apiId, "grok-5-beta");
    assert.equal(grok5.name, "Grok 5 Beta");
    assert.equal(grok5.releaseDate, "2026-12-31");
    assert.equal(grok5.contextWindow.tokens, 576_000);
    assert.equal(grok5.maxOutput.tokens, null);
    assert.equal(grok5.maxOutput.verified, false);
    assert.equal(grok5.status, "current");
    assert.equal(grok5.apiPriceInput.usdPerMillion, 2);
    assert.equal(grok5.apiPriceOutput.usdPerMillion, 6);
    const priceNotes = `${grok5.apiPriceInput.note ?? ""} ${grok5.apiPriceOutput.note ?? ""}`;
    assert.match(priceNotes, /\$0\.20/);
    assert.match(priceNotes, /256k/);
    assert.match(priceNotes, /50% off/);
    assert.match(priceNotes, /No calendar end date is stated for the discount/);
    assert.equal(xaiGrok.whichToUse[0], GROK5_WHICH);
    assert.match(xaiGrok.whichToUse.join(" "), /For text, reasoning, and code, use Grok 4\.7, or Grok 5 Beta if your team has beta access/);
    assert.doesNotMatch(xaiGrok.whichToUse.join(" "), /most capable/);
    const grok47 = xaiGrok.versions.find((version) => version.id === "grok-4.7");
    assert.equal(grok47?.status, "current");
    const grok5Text = [
      grok5.consumerAccess.summary,
      grok5.bestFor,
      grok5.caveats.join(" "),
      grok5.strengths.join(" "),
      priceNotes,
    ].join(" ");
    assert.match(grok5.consumerAccess.summary, /not confirmed/);
    assert.equal(grok5.consumerAccess.verified, false);
    assert.doesNotMatch(grok5Text, /Grok apps|SuperGrok|subscription plan|X Subscription/i);
    const sourceUrls = [
      ...xaiGrok.sources.map((source) => source.url),
      ...grok5.sourceUrls.map((source) => source.url),
    ];
    assert.ok(sourceUrls.includes("https://spacexsi.com/news/grok-5"));
    assert.ok(sourceUrls.includes("https://x.ai/news/grok-5"));
    assert.ok(sourceUrls.includes("https://x.ai/docs/developers/models.md"));
    assert.ok(sourceUrls.includes("https://x.ai/docs/developers/models/grok-5-beta.md"));
  });

  it("records grok-5-beta on the fact file with list prices and beta wording", () => {
    const grok = getToolFacts("grok")!;
    assert.deepEqual(grok.models?.value, ["grok-5-beta", "grok-4.7"]);
    assert.equal(grok.models?.checkedAt, "2027-01-01");
    assert.equal(grok.models?.verifiedAt, "2027-01-01");
    assert.equal(grok.models?.gatheredBy, "cursor");
    assert.equal(grok.models?.verifiedBy, "cursor-recheck");
    assert.equal(grok.apiPricing?.checkedAt, "2027-01-01");
    assert.equal(grok.apiPricing?.verifiedAt, "2027-01-01");
    assert.equal(grok.apiPricing?.gatheredBy, "cursor");
    assert.equal(grok.apiPricing?.verifiedBy, "cursor-recheck");
    const pricing = `${grok.apiPricing?.value ?? ""} ${grok.apiPricing?.note ?? ""}`;
    assert.match(pricing, /\$2 input/);
    assert.match(pricing, /\$6 output/);
    assert.match(pricing, /\$0\.20 cached/);
    assert.match(pricing, /50% off/);
    assert.match(pricing, /No calendar end date is stated for the discount/);
    assert.match(pricing, /selected enterprise teams/);
    assert.doesNotMatch(
      grok.apiPricing?.note ?? "",
      /List prices are stored so the beta discount is not recorded as the standing rate/,
    );
    const grok5Facts = `${grok.models?.note ?? ""} ${pricing} ${grok.changelog?.[0]?.summary ?? ""} ${grok.changelog?.[1]?.summary ?? ""}`;
    assert.match(grok5Facts, /not confirmed/);
    assert.doesNotMatch(grok5Facts, /Grok apps|SuperGrok|subscription plan|X Subscription/i);
    assert.equal(grok.changelog?.[0]?.date, "2027-01-01");
    assert.equal(grok.plans?.checkedAt, "2026-11-14");
    assert.equal(JSON.stringify(grok).includes("via="), false);
  });
});

describe("catalog watch Qwen wording (2027-01-01)", () => {
  it("rewrites the 2026-12-31 changelog and 3.1-Live note in place", () => {
    const qwen = getToolFacts("qwen")!;
    assert.equal(qwen.changelog?.[0]?.date, "2026-12-31");
    assert.equal(
      qwen.changelog?.[0]?.summary,
      "Catalog watch: Qwen-Audio-4 series (live, ASR, TTS) and Qwen-Image-3.5 released 2026-12-30.",
    );
    assert.doesNotMatch(qwen.changelog?.[0]?.summary ?? "", /Qwen-Audio-3\.1-Live stays on this row/);
    assert.match(
      qwen.features?.note ?? "",
      /Qwen-Audio-3\.1-Live was not re-read on 2026-12-31 and is not described as replaced or retired\./,
    );
    assert.doesNotMatch(qwen.features?.note ?? "", /Qwen-Audio-3\.1-Live stays on this row/);
    assert.equal(qwen.features?.checkedAt, "2026-12-31");
  });
});
