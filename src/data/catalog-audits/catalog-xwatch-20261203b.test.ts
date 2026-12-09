import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { getToolFacts } from "@/data/facts";
import { audit3NameRenames, rewriteNameRefs } from "@/data/catalog-audits/audit-3-refs";
import { getStaticTutorialForPlatform } from "@/data/tutorials";
import { findHeadToHead } from "@/data/compare/pages";
import { WORKFLOWS } from "@/data/workflows";
import { isHiddenPlatform } from "@/lib/catalog-visibility";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";
import { compactKey, matchName } from "@/lib/mcp/names";
import { nameKeys } from "@/lib/mcp/search-text";
import { slugify } from "@/lib/utils";

const FILE = "scripts/sql/catalog-xwatch-20261203b-grokbuild-newrows.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);

const NEW_SLUGS = ["stepfun", "z-ai", "fish-audio"] as const;
const REF_FIELDS = ["directAlternatives", "complementaryTools", "budgetAlternativeTo", "privacyAlternativeTo"] as const;

describe("catalog xwatch 2026-12-03b guarded SQL", () => {
  it("renames Cursor, rewrites exact name refs, and inserts three rows", () => {
    assert.equal(statements.length, 12);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables.sort(), ["categories", "platforms"]);
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE)\b/i);
    assert.doesNotMatch(sql, /\baffiliate\b/i);
    assert.doesNotMatch(sql, /\b(BEGIN|COMMIT|ROLLBACK)\b/);
    assert.doesNotMatch(sql, /affiliate|sponsor/i);

    const nameUpdate = statements[0] ?? "";
    assert.match(nameUpdate, /^UPDATE platforms SET name = \$gb\$Grok Build \(Cursor\)\$gb\$/);
    assert.match(nameUpdate, /WHERE slug = \$gb\$cursor\$gb\$ AND name = \$gb\$Cursor\$gb\$/);

    for (const field of REF_FIELDS) {
      const replace = statements.find((statement) => statement.includes(`"${field}" = array_replace`));
      const remove = statements.find(
        (statement) => statement.includes(`"${field}" = array_remove`) && statement.includes("Grok Build (Cursor)"),
      );
      assert.ok(replace, field);
      assert.match(replace ?? "", new RegExp(`array_replace\\("${field}", \\$gb\\$Cursor\\$gb\\$, \\$gb\\$Grok Build \\(Cursor\\)\\$gb\\$\\)`));
      assert.match(replace ?? "", new RegExp(`WHERE \\$gb\\$Cursor\\$gb\\$ = ANY\\("${field}"\\)`));
      assert.match(replace ?? "", /AND NOT \(\$gb\$Grok Build \(Cursor\)\$gb\$ = ANY/);
      assert.ok(remove, field);
      assert.match(remove ?? "", new RegExp(`AND \\$gb\\$Grok Build \\(Cursor\\)\\$gb\\$ = ANY\\("${field}"\\)`));
    }

    const inserts = statements.filter((statement) => statement.startsWith("INSERT INTO platforms"));
    assert.equal(inserts.length, 3);
    for (const slug of NEW_SLUGS) {
      const insert = inserts.find((statement) => statement.includes(`$gb$${slug}$gb$`)) ?? "";
      assert.match(insert, new RegExp(`WHERE NOT EXISTS \\(SELECT 1 FROM platforms WHERE slug = \\$gb\\$${slug}\\$gb\\$\\)`));
    }
    assert.match(inserts[0] ?? "", /\$gb\$PAID\$gb\$::"CostTier"/);
    assert.match(inserts[0] ?? "", /\$gb\$LOW\$gb\$::"PrivacyLevel"/);
    assert.match(
      inserts[0] ?? "",
      /AND EXISTS \(SELECT 1 FROM categories WHERE id = \$gb\$cmnxhfk4u004q88svb7gaw4ew\$gb\$ AND slug = \$gb\$ai-apis-developer-services\$gb\$\)/,
    );
    assert.match(inserts[1] ?? "", /\$gb\$FREEMIUM\$gb\$::"CostTier"/);
    assert.match(inserts[1] ?? "", /\$gb\$MEDIUM\$gb\$::"PrivacyLevel"/);
    assert.match(inserts[1] ?? "", /slug = \$gb\$ai-apis-developer-services\$gb\$/);
    assert.match(inserts[2] ?? "", /\$gb\$voice-speech\$gb\$/);
    assert.match(inserts[2] ?? "", /SELECT id FROM categories WHERE slug = \$gb\$voice-speech\$gb\$/);
    assert.match(inserts[2] ?? "", /AND EXISTS \(SELECT 1 FROM categories WHERE slug = \$gb\$voice-speech\$gb\$\)/);
    assert.match(inserts[2] ?? "", /\$132/);
    assert.match(inserts[2] ?? "", /\$900/);
    assert.match(inserts[2] ?? "", /2,000,000/);
    assert.match(inserts[2] ?? "", /Dec 4, 2026, 11:59 PM PT/);
    assert.match(inserts[2] ?? "", /non-commercial/);
    assert.match(inserts[2] ?? "", /about 60 ms/);
    assert.match(inserts[2] ?? "", /Hanabi AI Inc/);
    assert.doesNotMatch(inserts[2] ?? "", /no calendar end date/i);
    assert.doesNotMatch(inserts[2] ?? "", /did not render a monthly credit count/i);
    assert.doesNotMatch(sql, /Pika|Dec 31/i);
    assert.doesNotMatch(sql, /100\+ models/);
    assert.match(sql, /Limited-time Free/);
    assert.match(sql, /fair-use limits/);
  });

  it("does not restate the unrun 2026-12-03 description note", () => {
    assert.doesNotMatch(sql, /the desktop app formerly Cursor is now Grok Build, the Grok Build terminal app/);
    assert.doesNotMatch(sql, /slug = \$gb\$(gemini|chatgpt|notion-ai|zapier|heygen|claude|mistral-vibe)\$gb\$/);
  });
});

describe("Grok Build (Cursor) name", () => {
  it("follows the Windsurf displayName and formerName pattern and keeps the slug", () => {
    const facts = getToolFacts("cursor");
    assert.ok(facts);
    assert.equal(facts.slug, "cursor");
    assert.equal(facts.lifecycle, "renamed");
    assert.equal(facts.displayName?.value, "Grok Build (Cursor)");
    assert.equal(facts.displayName?.checkedAt, "2026-12-03");
    assert.equal(facts.status?.value.formerName, "Cursor");
    assert.equal(facts.company, undefined);
    assert.equal(facts.plans?.sourceUrl, "https://grok.com/pricing");
    const renames = audit3NameRenames();
    assert.equal(renames.find((rename) => rename.from === "Cursor")?.to, "Grok Build (Cursor)");
    const rewritten = rewriteNameRefs(["Cursor", "GitHub Copilot", "cursor"], renames);
    assert.deepEqual(rewritten.next, ["Grok Build (Cursor)", "GitHub Copilot"]);
    const again = rewriteNameRefs(rewritten.next, renames);
    assert.deepEqual(again.next, rewritten.next);
    assert.equal(again.changes.length, 0);
  });

  it("does not collide with grok or grok-bot, and parentheses do not become the slug", () => {
    assert.equal(slugify("Grok Build (Cursor)"), "grok-build-cursor");
    assert.notEqual(slugify("Grok Build (Cursor)"), "grok");
    assert.notEqual(slugify("Grok Build (Cursor)"), "grok-bot");
    const keys = nameKeys("Grok Build (Cursor)").map((key) => key.replace(/\s+/g, ""));
    assert.ok(keys.includes("grokbuild"));
    assert.ok(keys.includes("grokbuildcursor"));
    assert.equal(keys.includes("grok"), false);
    const tools = [
      { slug: "cursor", names: ["Grok Build (Cursor)", "Cursor"] },
      { slug: "grok", names: ["Grok"] },
      { slug: "grok-bot", names: ["Grok Bot"] },
    ];
    const build = matchName("Grok Build", tools);
    const grok = matchName("grok", tools);
    const bot = matchName("Grok Bot", tools);
    assert.equal(build.kind, "compact");
    assert.equal(grok.kind, "compact");
    assert.equal(bot.kind, "compact");
    if (build.kind === "compact") assert.equal(build.slug, "cursor");
    if (grok.kind === "compact") assert.equal(grok.slug, "grok");
    if (bot.kind === "compact") assert.equal(bot.slug, "grok-bot");
    assert.equal(compactKey("Grok Bot"), "grokbot");
    assert.notEqual(compactKey("Grok Build"), compactKey("Grok"));
    assert.notEqual(compactKey("Grok Build"), compactKey("Grok Bot"));
  });

  it("uses the new name on the guide, the compare page, and the workflow", () => {
    const guide = getStaticTutorialForPlatform("cursor");
    assert.ok(guide);
    assert.equal(guide.slug, "cursor-getting-started");
    assert.equal(guide.platformSlug, "cursor");
    assert.equal(guide.title, "Getting Started with Grok Build (Cursor)");
    assert.equal(guide.lastReviewedAt, "2026-12-09");
    assert.match(guide.whatItIs.join(" "), /renamed Grok Build/);
    assert.match(guide.whatItIs.join(" "), /2026-11-30/);
    const compare = findHeadToHead("cursor-vs-github-copilot");
    assert.ok(compare);
    assert.equal(compare.slug, "cursor-vs-github-copilot");
    assert.match(compare.title, /^Grok Build \(Cursor\) vs GitHub Copilot/);
    const workflow = WORKFLOWS.find((item) => item.slug === "code-writing");
    assert.equal(workflow?.tiers.optimal.tools[0]?.name, "Grok Build (Cursor)");
    assert.equal(workflow?.tiers.optimal.tools[0]?.slug, "cursor");
  });
});

describe("new catalog rows and Genspark", () => {
  it("registers StepFun, Z.ai, and Fish Audio without guides or a hidden flag", () => {
    for (const slug of NEW_SLUGS) {
      const facts = getToolFacts(slug);
      assert.ok(facts, slug);
      assert.equal(facts.slug, slug);
      assert.equal(facts.lifecycle, "active");
      assert.equal(facts.visibility, undefined, slug);
      assert.equal(isHiddenPlatform(slug), false, slug);
      assert.equal(getStaticTutorialForPlatform(slug), undefined, slug);
      assert.equal(facts.apiPricing?.checkedAt, "2026-12-03", slug);
      assert.equal(facts.freeTier?.checkedAt, "2026-12-03", slug);
    }
    assert.equal(getToolFacts("stepfun")?.displayName?.value, "StepFun (Step 5)");
    assert.equal(getToolFacts("stepfun")?.freeTier?.value.available, false);
    assert.match(getToolFacts("stepfun")?.apiPricing?.value ?? "", /\$1\.00/);
    assert.match(getToolFacts("stepfun")?.apiPricing?.value ?? "", /\$2\.70/);
    assert.match(getToolFacts("stepfun")?.features?.value.join(" ") ?? "", /Step 5 Preview/);
    assert.match(getToolFacts("stepfun")?.features?.value.join(" ") ?? "", /600B/);
    assert.match(getToolFacts("stepfun")?.privacy?.value.retention ?? "", /mainland China/);
    assert.equal(getToolFacts("z-ai")?.displayName?.value, "Z.ai (GLM)");
    assert.equal(getToolFacts("z-ai")?.freeTier?.value.available, true);
    assert.match(getToolFacts("z-ai")?.apiPricing?.value ?? "", /Limited-time Free/);
    assert.match(getToolFacts("z-ai")?.apiPricing?.value ?? "", /\$1\.40/);
    assert.match(getToolFacts("z-ai")?.plans?.note ?? "", /omitted|not copied|not on the pages/i);
    assert.match(getToolFacts("z-ai")?.company?.note ?? "", /Singapore/);
    assert.doesNotMatch(getToolFacts("z-ai")?.company?.value ?? "", /Beijing|China/);
    assert.equal(getToolFacts("fish-audio")?.displayName?.value, "Fish Audio");
    assert.match(getToolFacts("fish-audio")?.apiPricing?.value ?? "", /\$15\.00/);
    assert.match(getToolFacts("fish-audio")?.apiPricing?.value ?? "", /fair-use/);
    assert.match(getToolFacts("fish-audio")?.models?.value.join(" ") ?? "", /open-weight/);
    const fishPlans = JSON.stringify(getToolFacts("fish-audio")?.plans);
    assert.match(fishPlans, /\$132/);
    assert.match(fishPlans, /\$900/);
    assert.match(fishPlans, /2,000,000 credits monthly/);
    assert.match(fishPlans, /Dec 4, 2026, 11:59 PM PT/);
    assert.doesNotMatch(fishPlans, /no calendar end date/i);
    assert.match(getToolFacts("fish-audio")?.usageLimits?.value.commercialUse ?? "", /non-commercial/);
    assert.match(getToolFacts("fish-audio")?.models?.value.join(" ") ?? "", /about 60 ms/);
    assert.match(getToolFacts("fish-audio")?.company?.note ?? "", /Hanabi AI Inc/);
    assert.doesNotMatch(JSON.stringify(getToolFacts("fish-audio")), /Pika|Dec 31/i);
  });

  it("lists Genspark again and keeps consumer prices off the page", () => {
    const facts = getToolFacts("genspark");
    assert.ok(facts);
    assert.equal(facts.visibility, undefined);
    assert.equal(isHiddenPlatform("genspark"), false);
    assert.equal(facts.lifecycle, "active");
    assert.match(facts.apiPricing?.value ?? "", /Feb 28, 2027/);
    assert.match(facts.apiPricing?.value ?? "", /50%/);
    assert.match(facts.apiPricing?.value ?? "", /membership credits cannot pay/i);
    assert.match(facts.apiPricing?.note ?? "", /sign-in/);
    assert.doesNotMatch(facts.apiPricing?.value ?? "", /100\+/);
    assert.equal(getStaticTutorialForPlatform("genspark"), undefined);
  });
});
