import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const sql = readFileSync("scripts/sql/catalog-ideogram-paid-20261219.sql", "utf8");
const statements = splitSql(sql);

describe("Ideogram paid-only wording guarded SQL (2026-12-19)", () => {
  it("is six updates to the ideogram row and nothing else", () => {
    assert.equal(statements.length, 6);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\s+SET\b/.test(statement)));
    assert.ok(statements.every((statement) => /slug = \$ig\$ideogram\$ig\$/.test(statement)));
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
    assert.doesNotMatch(sql, /\bSET\s+(name|company|website|slug|description)\b/i);
  });

  it("guards each statement so a second run matches nothing", () => {
    assert.match(
      statements[0],
      /AND "currentPricing" = \$ig\$Free \$0 \(30 credits a week\); Plus \$20\/mo or \$15\/mo billed yearly; Pro \$60\/mo or \$42\/mo billed yearly; Team \$30\/user\/mo or \$20\/user\/mo billed yearly, 2\+ users; Enterprise custom \(official, as of 2026-10-26\)\$ig\$;?$/,
    );
    assert.match(
      statements[1],
      /AND "freeTierFeatures" = \$ig\$30 credits a week for accounts that signed up with Google or Apple\. Microsoft and email-and-password accounts get no free credits, unless a Google or Apple sign-in with the same verified email is linked later\. Credits reset every Saturday at 00:00 UTC\. Everything generated on the free plan is public \(as of 2026-11-23\)\$ig\$;?$/,
    );
    assert.match(
      statements[2],
      /AND "usageLimits" = \$ig\$Free: 10\/day \(40 images via 4 per prompt\); Plus: 400 fast\/mo; Pro: 1000 fast\/mo \+ unlimited slow\$ig\$;?$/,
    );
    assert.match(
      statements[3],
      /AND "qualityRestrictions" = \$ig\$Free: public images only; slower generation; lower priority; no private mode\$ig\$;?$/,
    );
    assert.match(
      statements[4],
      /AND "upgradeTriggers" = \$ig\$Needing private images; more generations; priority access; API; higher resolution\$ig\$;?$/,
    );
    assert.match(statements[5], /AND "costTier" = 'FREEMIUM';?$/);
  });

  it("drops the new-account free plan and states current official plans", () => {
    const newPricing = /"currentPricing" = \$ig\$([\s\S]*?)\$ig\$/.exec(statements[0])?.[1] ?? "";
    const newFree = /"freeTierFeatures" = \$ig\$([\s\S]*?)\$ig\$/.exec(statements[1])?.[1] ?? "";
    const newLimits = /"usageLimits" = \$ig\$([\s\S]*?)\$ig\$/.exec(statements[2])?.[1] ?? "";
    const newQuality = /"qualityRestrictions" = \$ig\$([\s\S]*?)\$ig\$/.exec(statements[3])?.[1] ?? "";
    const newUpgrade = /"upgradeTriggers" = \$ig\$([\s\S]*?)\$ig\$/.exec(statements[4])?.[1] ?? "";
    assert.match(newPricing, /Pay as you go from \$10 \(1c\/credit, packs to \$1,000\)/);
    assert.doesNotMatch(newPricing, /Free \$0 \(30 credits a week\)/);
    assert.match(newPricing, /Plus \$20\/mo or \$16\/mo billed yearly/);
    assert.match(newPricing, /Pro \$60\/mo or \$48\/mo billed yearly/);
    assert.match(newPricing, /Max \$125\/mo or \$99\/mo billed yearly/);
    assert.match(newPricing, /Team pay as you go from \$10/);
    assert.match(newPricing, /Team \$30\/user\/mo or \$24\/user\/mo billed yearly/);
    assert.doesNotMatch(newPricing, /or \$15\/mo billed yearly|or \$42\/mo billed yearly|or \$20\/user\/mo billed yearly/);
    assert.match(newFree, /No free plan or free credits for accounts created since Nov 26, 2026 03:30 UTC/);
    assert.match(newFree, /Eligible accounts created before that cutoff keep 30 weekly free credits/);
    assert.match(newLimits, /Pay as you go: 1 running \+ queued generation, no relaxed\/slow queue/);
    assert.match(newLimits, /Plus: 2,400 priority credits\/mo/);
    assert.doesNotMatch(newLimits, /Free: 10\/day/);
    assert.doesNotMatch(newLimits, /400 fast\/mo/);
    assert.match(newQuality, /Plus, Pro, Max, Team, and Enterprise include private generations and full-quality export/);
    assert.match(newQuality, /disagree on whether pay-as-you-go credit-pack images are private or public/);
    assert.doesNotMatch(newQuality, /All listed plans include private generations/);
    assert.doesNotMatch(newQuality, /Free: public images only/);
    assert.match(newUpgrade, /Higher monthly priority credits/);
    assert.doesNotMatch(newUpgrade, /Needing private images/);
    assert.match(statements[5], /"costTier" = 'PAID'/);
    assert.match(newPricing, /as of 2026-12-19/);
    assert.match(newFree, /https:\/\/ideogram\.ai\/pricing, as of 2026-12-19/);
    assert.match(newLimits, /https:\/\/ideogram\.ai\/pricing, as of 2026-12-19/);
    assert.match(newQuality, /https:\/\/ideogram\.ai\/pricing, as of 2026-12-19/);
  });
});
