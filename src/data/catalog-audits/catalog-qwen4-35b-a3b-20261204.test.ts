import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { getToolFacts } from "@/data/facts";
import { alibabaQwen } from "@/data/models/alibaba-qwen";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const FILE = "scripts/sql/catalog-qwen4-35b-a3b-20261204.sql";
const sql = readFileSync(FILE, "utf8");
const statements = splitSql(sql);
const MARKER = "35B with 3B activated, plus 20B n-gram embedding and 2B MTP";

describe("Qwen4-35B-A3B guarded SQL", () => {
  it("is one platform update and nothing else", () => {
    assert.equal(statements.length, 1);
    assert.deepEqual(findTransactionControl(statements), []);
    const guarded = guardCatalogSql(sql);
    assert.equal(guarded.ok, true, guarded.ok ? "" : guarded.reason);
    if (guarded.ok) assert.deepEqual(guarded.tables, ["platforms"]);
    assert.match(statements[0] ?? "", /^UPDATE\s+platforms\b/i);
    assert.doesNotMatch(sql, /\b(DELETE|DROP|TRUNCATE|ALTER|CREATE\s+TABLE|INSERT)\b/i);
    assert.doesNotMatch(sql, /currentPricing/i);
    assert.doesNotMatch(sql, /\bhedra\b/i);
    assert.doesNotMatch(sql, /December 3|2026-12-03/);
    assert.doesNotMatch(sql, /open[- ]source/i);
    const slugs = [...sql.matchAll(/slug = \$xw\$(.*?)\$xw\$/g)].map((match) => match[1]);
    assert.deepEqual(slugs, ["qwen"]);
    assert.match(statements[0] ?? "", /"updatedAt"\s*=\s*now\(\)/);
  });

  it("guards the note so a second run matches nothing", () => {
    const statement = statements[0] ?? "";
    const marker = /NOT LIKE \$xw\$%(.*?)%\$xw\$/.exec(statement);
    assert.equal(marker?.[1], MARKER);
    const setPart = statement.split(/\bWHERE\s+slug\b/i)[0] ?? "";
    assert.equal(setPart.includes(MARKER), true);
    const bodies = [...statement.matchAll(/\$xw\$( ?Note \(2026-12-04\): .*?)\$xw\$/g)].map((match) => match[1] ?? "");
    assert.equal(bodies.length, 2);
    assert.equal(bodies[1], ` ${bodies[0]}`);
    assert.match(bodies[0] ?? "", /Apache 2\.0/);
    assert.match(bodies[0] ?? "", /1,048,576 tokens/);
    assert.match(bodies[0] ?? "", /about 3\.8B active per token/);
    assert.match(bodies[0] ?? "", /ollama run qwen4:35b-a3b/);
    assert.match(bodies[0] ?? "", /not as a new row/);
  });
});

describe("Qwen4-35B-A3B fact overlay", () => {
  it("appends the open-weights note on the qwen row and leaves API rates dated 2026-11-20", () => {
    const features = getToolFacts("qwen")!.features!;
    // Catalog watch 2026-12-31 moved the features fact onto the Qwen-Audio-4 /
    // Qwen-Image-3.5 sources. The 35B-A3B sentences stay in the value and note.
    assert.equal(features.checkedAt, "2026-12-31");
    assert.equal(features.verifiedAt, "2026-12-31");
    assert.equal(features.sourceUrl, "https://www.alibabacloud.com/help/en/model-studio/newly-released-models");
    assert.match(features.note ?? "", /https:\/\/huggingface\.co\/blog\/qwen4/);
    assert.match(features.note ?? "", /qwen-audio-3-1-live/);
    const text = features.value.join(" ");
    assert.match(text, /Qwen4-35B-A3B \(Hugging Face repo Qwen\/Qwen4-35B-A3B\)/);
    assert.match(text, new RegExp(MARKER.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(text, /released in December 2026/);
    assert.match(text, /blog is dated December 4, 2026/);
    assert.match(text, /Apache 2\.0/);
    assert.match(text, /Qwen Research License/);
    assert.match(text, /about 56B total/);
    assert.match(text, /BF16 \(about 114 GB\)/);
    assert.match(text, /FP8 \(about 60 GB/);
    assert.match(text, /no Qwen-org GGUF/);
    assert.match(text, /Q2_K \(about 28 GB\)/);
    assert.match(text, /Q4_K_M \(about 33 GB\)/);
    assert.match(text, /Q8_0 \(about 49 GB\)/);
    assert.match(text, /UD-IQ4_XS on a 24 GB setup/);
    assert.match(text, /18 GB of RAM with about 20 GB of engram/);
    assert.match(text, /UD-IQ3_XXS/);
    assert.match(text, /36 GB to 37 GB/);
    assert.match(text, /qwen4:35b-a3b-q4_K_M is 37 GB/);
    assert.match(text, /BF16 tags are 114 GB/);
    assert.match(text, /not as a new row/);
    assert.doesNotMatch(text, /December 3|2026-12-03/);
    assert.doesNotMatch(text, /open[- ]source/i);
    assert.equal(getToolFacts("qwen")!.apiPricing!.checkedAt, "2026-11-20");
    assert.equal(getToolFacts("qwen")!.freeTier!.checkedAt, "2026-10-14");
    assert.equal(getToolFacts("qwen4-35b-a3b"), undefined);
    assert.equal(
      getToolFacts("qwen")!.changelog?.[0]?.summary,
      "Catalog watch: Qwen-Audio-4 series (live, ASR, TTS) and Qwen-Image-3.5 released 2026-12-30.",
    );
    assert.equal(getToolFacts("qwen")!.changelog?.[0]?.date, "2026-12-31");
    assert.equal(getToolFacts("qwen")!.changelog?.[1]?.date, "2026-12-04");
  });

  it("lists Qwen4-35B-A3B on the model family without an API price", () => {
    const weights = alibabaQwen.versions.find((version) => version.id === "qwen4-35b-a3b");
    assert.ok(weights);
    assert.equal(weights.name, "Qwen4-35B-A3B");
    assert.equal(weights.contextWindow.tokens, 1_048_576);
    assert.equal(weights.contextWindow.verified, true);
    assert.equal(weights.apiPriceInput.usdPerMillion, null);
    assert.equal(weights.apiPriceInput.verified, false);
    assert.equal(weights.apiPriceOutput.verified, false);
    assert.equal(weights.releaseDate, null);
    assert.match(weights.caveats.join(" "), /December 2026/);
    assert.doesNotMatch(weights.caveats.join(" "), /December 3|2026-12-03/);
    assert.equal(alibabaQwen.lastVerifiedAt, "2026-12-04");
    const max = alibabaQwen.versions.find((version) => version.id === "qwen4-max");
    assert.equal(max?.apiPriceInput.usdPerMillion, 1.5);
    assert.equal(max?.apiPriceOutput.usdPerMillion, 4.5);
  });
});
