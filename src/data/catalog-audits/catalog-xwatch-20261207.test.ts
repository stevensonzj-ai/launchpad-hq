import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { getToolFacts } from "@/data/facts";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const FILE = "scripts/sql/catalog-xwatch-20261207.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);

const SLUGS = ["minimax", "minimax", "flux", "flux", "ideogram", "claude", "hugging-face", "openrouter"];

function noteBodies(statement: string): [string, string] {
  const bodies = [...statement.matchAll(/\$xw\$( ?Note \(2026-12-07\): .*?)\$xw\$/g)].map((match) => match[1] ?? "");
  assert.equal(bodies.length, 2, statement.slice(0, 80));
  return [bodies[0] ?? "", bodies[1] ?? ""];
}

/** Sentence breaks are ". " before a capital. Decimals such as 2.74 and $0.80 stay inside a sentence. */
function sentences(note: string): string[] {
  return note
    .replace(/^ ?Note \(2026-12-07\): /, "")
    .split(/(?<=\.)\s+(?=[A-Z])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

describe("catalog xwatch 2026-12-07 guarded SQL", () => {
  it("is eight platform updates and nothing else", () => {
    assert.equal(statements.length, 8);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.ok(statements.every((statement) => /^UPDATE\s+platforms\b/i.test(statement)));
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    const removed = ["hed", "ra"].join("");
    assert.equal(new RegExp(`\\b${removed}\\b`, "i").test(sql), false);
    assert.doesNotMatch(sql, /\bSET\s+(name|company)\b/i);
    const slugs = [...sql.matchAll(/slug = \$xw\$(.*?)\$xw\$/g)].map((match) => match[1]);
    assert.deepEqual(slugs, SLUGS);
    assert.ok(statements.every((statement) => /"updatedAt"\s*=\s*now\(\)/.test(statement)));
  });

  it("guards each note so a second run matches nothing", () => {
    const markers: string[] = [];
    const notes = statements.filter((statement) => statement.includes("Note (2026-12-07):"));
    assert.equal(notes.length, 6);
    for (const statement of statements) {
      const marker = /NOT LIKE \$xw\$%(.*?)%\$xw\$/.exec(statement);
      assert.ok(marker?.[1], statement.slice(0, 120));
      const setPart = statement.split(/\bWHERE\s+slug\b/i)[0] ?? "";
      assert.equal(setPart.includes(marker[1]), true, marker[1]);
      markers.push(marker[1]);
    }
    for (const statement of notes) {
      const [emptyNote, appendNote] = noteBodies(statement);
      assert.equal(appendNote, ` ${emptyNote}`);
      const setPart = statement.split(/\bWHERE\s+slug\b/i)[0] ?? "";
      assert.equal(setPart.includes(emptyNote), true);
      const count = sentences(emptyNote).length;
      assert.ok(count >= 1 && count <= 4, `${count} sentences: ${emptyNote.slice(0, 80)}`);
    }
    assert.equal(new Set(markers).size, markers.length);
  });

  it("replaces the known price fragments and keeps the dated promos on the price, not as open-ended discounts", () => {
    const minimax = statements[1] ?? "";
    assert.match(minimax, /"currentPricing"/);
    assert.match(minimax, /API M3\.1 Flash \$0\.15\/\$0\.60 per 1M tokens in\/out, \$0\.015 cached input \(official, as of 2026-10-26\)/);
    assert.match(minimax, /API M4 \$0\.80\/\$3\.10 per 1M tokens in\/out, \$0\.05 cached input; M3\.1 Flash \$0\.15\/\$0\.60 in\/out/);
    assert.match(minimax, /other models and the M Plan are priced on platform\.minimax\.io/);
    const flux = statements[3] ?? "";
    assert.match(flux, /"currentPricing"/);
    assert.match(flux, /API calculator shows \$0\.048\/image \(768x768, 1 image\)\./);
    assert.match(flux, /1MP \$0\.030 \/ \$0\.015/);
    assert.match(flux, /16MP \$0\.280 \/ \$0\.110/);
    assert.match(flux, /50% off 2026-12-03 to 2026-12-17/);
    assert.match(flux, /25% off 2026-12-17 to 2026-12-31/);
    assert.match(flux, /FLUX 3 Image API calculator showed \$0\.048\/image \(768x768, 1 image\) as of 2026-10-30/);
    assert.doesNotMatch(sql, /limited time/i);
    const ideogram = statements[4] ?? "";
    assert.doesNotMatch(ideogram, /2026-12-04|December 4|Dec 4/);
    assert.match(ideogram, /published 2026-11-30/);
    const claude = statements[5] ?? "";
    assert.doesNotMatch(claude, /100%/);
    assert.doesNotMatch(claude, /2026-12-03|December 3|Dec 3/);
    assert.match(claude, /rolling it out gradually/);
  });
});

describe("catalog xwatch 2026-12-07 fact overlays", () => {
  it("records MiniMax M4 prices and keeps the weights unpublished", () => {
    const facts = getToolFacts("minimax")!;
    const api = facts.apiPricing!;
    assert.equal(api.checkedAt, "2026-12-07");
    assert.equal(api.verifiedAt, "2026-12-07");
    assert.equal(api.gatheredBy, "cursor");
    assert.equal(api.verifiedBy, "cursor-recheck");
    assert.equal(api.status, "verified");
    assert.equal(api.sourceUrl, "https://platform.minimax.io/docs/pricing/overview");
    assert.match(api.value, /\$0\.80 input, \$3\.10 output, \$0\.05 cached input/);
    assert.match(api.value, /\$0\.15 input, \$0\.60 output, \$0\.015 cached input/);
    assert.match(facts.models!.value.join(" "), /MiniMax M4 \(in-house\)/);
    assert.match(facts.models!.note ?? "", /promised, not published/);
    const features = facts.features!.value.join(" ");
    assert.match(features, /2\.74 trillion total parameters/);
    assert.match(features, /66 billion active parameters per token/);
    assert.match(features, /1-million-token context window/);
    assert.match(features, /https:\/\/www\.minimax\.io\/blog\/m4/);
    assert.match(features, /H3-Image/);
    assert.doesNotMatch(JSON.stringify(facts), /open[- ]source(?! one)/i);
    assert.equal(facts.changelog?.[0]?.date, "2026-12-07");
    assert.equal(facts.plans, undefined);
  });

  it("replaces the FLUX calculator row with FLUX 3.1 list prices and dated promos", () => {
    const plans = getToolFacts("flux")!.plans!;
    assert.equal(plans.sourceUrl, "https://docs.bfl.ai/release-notes");
    assert.equal(plans.sourceKind, "announcement");
    assert.equal(plans.checkedAt, "2026-12-07");
    assert.equal(plans.verifiedAt, "2026-12-07");
    assert.equal(plans.gatheredBy, "cursor");
    assert.equal(plans.verifiedBy, "cursor-recheck");
    assert.equal(plans.status, "verified");
    const rows = plans.value;
    assert.equal(rows.length, 13);
    assert.equal(rows.find((plan) => plan.name === "FLUX 3.1 Image quality 1MP")?.price, "$0.030");
    assert.equal(rows.find((plan) => plan.name === "FLUX 3.1 Image fast 1MP")?.price, "$0.015");
    assert.equal(rows.find((plan) => plan.name === "FLUX 3.1 Image quality 16MP")?.price, "$0.280");
    assert.equal(rows.find((plan) => plan.name === "FLUX 3.1 Image fast 16MP")?.price, "$0.110");
    assert.equal(rows.find((plan) => plan.name === "Professional / Enterprise")?.price, "Custom");
    assert.equal(rows.some((plan) => plan.name === "API, pay as you go"), false);
    assert.match(plans.note ?? "", /50% off 2026-12-03 to 2026-12-17/);
    assert.match(plans.note ?? "", /25% off 2026-12-17 to 2026-12-31/);
    assert.match(plans.note ?? "", /\$0\.048\/image \(768x768, 1 image\) as of 2026-10-30/);
    assert.match(plans.note ?? "", /https:\/\/bfl\.ai\/pricing/);
    assert.equal(getToolFacts("flux")!.changelog?.[0]?.date, "2026-12-07");
  });

  it("notes the Ideogram Illustrator plugin on the existing features fact", () => {
    const facts = getToolFacts("ideogram")!;
    const features = facts.features!;
    assert.equal(features.checkedAt, "2026-12-07");
    assert.equal(features.verifiedAt, "2026-12-07");
    assert.equal(features.sourceUrl, "https://ideogram.ai/features/adobe-illustrator/");
    assert.equal(features.gatheredBy, "cursor");
    assert.equal(features.verifiedBy, "cursor-recheck");
    const text = features.value.join(" ");
    assert.match(text, /published 2026-11-30/);
    assert.match(text, /no API key/);
    assert.match(text, /not an Adobe product/);
    assert.match(text, /Ideogram Vector makes scalable/);
    assert.doesNotMatch(text, /2026-12-04|December 4|Dec 4/);
    assert.equal(facts.plans!.checkedAt, "2026-12-19");
    assert.equal(facts.freeTier!.checkedAt, "2026-12-19");
    assert.equal(facts.freeTier!.value.available, false);
    assert.ok(facts.changelog?.some((c) => c.date === "2026-12-07"));
    assert.equal(facts.changelog?.[0]?.date, "2026-12-19");
  });

  it("notes Personal Finance as a gradual beta and leaves Claude plan dates", () => {
    const facts = getToolFacts("claude")!;
    const features = facts.features!;
    assert.equal(features.checkedAt, "2026-12-07");
    assert.equal(features.verifiedAt, "2026-12-07");
    assert.equal(features.sourceUrl, "https://support.claude.com/en/articles/18185620-use-personal-finance-in-claude");
    assert.equal(features.gatheredBy, "cursor");
    assert.equal(features.verifiedBy, "cursor-recheck");
    const text = features.value.join(" ");
    assert.match(text, /Personal Finance in Claude is in beta on Pro, Max, and Ultra plans in the US only/);
    assert.match(text, /Plaid, read-only/);
    assert.match(text, /rolling it out gradually/);
    assert.match(text, /Claude Meetings is in beta/);
    assert.doesNotMatch(text, /100%|December 3|Dec 3|2026-12-03/);
    assert.match(features.note ?? "", /Nov 5, 2026/);
    assert.equal(facts.plans!.checkedAt, "2026-11-20");
    assert.equal(facts.freeTier!.checkedAt, "2026-11-20");
    assert.equal(facts.changelog?.[0]?.date, "2026-12-07");
  });

  it("notes Hugging Face Container Repos without moving plan dates", () => {
    const facts = getToolFacts("hugging-face")!;
    const features = facts.features!;
    assert.equal(features.checkedAt, "2026-12-07");
    assert.equal(features.verifiedAt, "2026-12-07");
    assert.equal(features.sourceUrl, "https://huggingface.co/docs/hub/containers");
    assert.equal(features.gatheredBy, "cursor");
    assert.equal(features.verifiedBy, "cursor-recheck");
    const text = features.value.join(" ");
    assert.match(text, /Container Repos host Docker and other OCI images on the Hub/);
    assert.match(text, /cr\.hf\.co/);
    assert.match(text, /100 GB for a free organization/);
    assert.match(text, /1 TB per seat/);
    assert.match(text, /\$18 per TB per month/);
    assert.equal(facts.plans!.checkedAt, "2026-11-20");
    assert.equal(facts.changelog?.[0]?.date, "2026-12-07");
  });

  it("notes stealth/tinsel-alpha where crouton-alpha was, and leaves OpenRouter plan dates", () => {
    const facts = getToolFacts("openrouter")!;
    const features = facts.features!;
    assert.equal(features.checkedAt, "2026-12-07");
    assert.equal(features.verifiedAt, "2026-12-07");
    assert.equal(features.sourceUrl, "https://openrouter.ai/stealth/tinsel-alpha");
    assert.equal(features.gatheredBy, "cursor");
    assert.equal(features.verifiedBy, "cursor-recheck");
    const text = features.value.join(" ");
    assert.match(text, /stealth\/tinsel-alpha/);
    assert.match(text, /1,048,576-token context/);
    assert.match(text, /released 2026-12-04/);
    assert.match(text, /not the model's developer or provider/);
    assert.match(text, /not used for training/);
    assert.match(text, /crouton-alpha/);
    assert.match(text, /no longer appears/);
    assert.match(text, /Extractions API is in alpha/);
    assert.match(text, /still subject to customary closing conditions/);
    assert.equal(facts.plans!.checkedAt, "2026-11-14");
    assert.equal(facts.changelog?.[0]?.date, "2026-12-07");
  });
});
