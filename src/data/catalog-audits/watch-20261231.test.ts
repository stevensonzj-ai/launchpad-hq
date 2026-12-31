import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { getToolFacts } from "@/data/facts";
import { findTransactionControl, splitSql } from "@/lib/guarded-sql/split";
import { guardCatalogSql } from "@/lib/guarded-sql/statement-guard";

const sql = readFileSync("scripts/sql/catalog-watch-20261231.sql", "utf8");
const statements = splitSql(sql);

const SLUGS = ["qwen", "kimi", "kimi", "openai-codex-cli", "luma-dream-machine-ray3"];

function slugOf(statement: string): string {
  return /slug = \$w\$(.*?)\$w\$/.exec(statement)?.[1] ?? "";
}

describe("catalog watch guarded SQL (2026-12-31)", () => {
  it("is five platform updates and nothing else", () => {
    assert.equal(statements.length, 5);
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
    assert.match(sql, /Do not run this from an agent against production/);
    assert.match(sql, /Guarded SQL only\. Platforms table\. Idempotent\. Update statements only/);
    assert.match(sql, /No user tables\. No new rows\. No new slugs/);
  });

  it("guards every statement so a second run matches 0 rows", () => {
    for (const index of [0, 2, 3, 4]) {
      const statement = statements[index] ?? "";
      assert.match(statement, /COALESCE\(description, \$w\$\$w\$\) NOT LIKE \$w\$%Note \(2026-12-31\)%\$w\$/);
      assert.match(statement, /CASE/);
      assert.match(statement, /COALESCE\(description, \$w\$\$w\$\) = \$w\$\$w\$/);
      const bodies = [...statement.matchAll(/\$w\$( ?Note \(2026-12-31\): .*?)\$w\$/g)].map((match) => match[1] ?? "");
      assert.equal(bodies.length, 2, `statement ${index + 1} note bodies`);
      assert.equal(bodies[1], ` ${bodies[0]}`);
    }
    const replaceStatement = statements[1] ?? "";
    assert.match(replaceStatement, /replace\(/);
    assert.match(
      replaceStatement,
      /AND description LIKE \$w\$%The page says API access is expected in the coming weeks at scheduled kimi-k3\.2-flash rates/,
    );
    assert.doesNotMatch(replaceStatement, /Note \(2026-12-31\)/);
  });

  it("records the verified facts and leaves dropped claims out", () => {
    assert.match(sql, /qwen-audio-4-live/);
    assert.match(sql, /natively full-duplex speech interaction model service/);
    assert.match(sql, /\$0\.00065 per active second/);
    assert.match(sql, /\$0\.000325 per standby second/);
    assert.match(sql, /qwen-audio-4-asr/);
    assert.match(sql, /speaker-diarized transcription/);
    assert.match(sql, /\$0\.00003 per second of audio/);
    assert.match(sql, /qwen-audio-4-asr-streaming/);
    assert.match(sql, /qwen-audio-4-tts/);
    assert.match(sql, /\$0\.2 per 10,000 characters/);
    assert.match(sql, /multilingual/);
    assert.doesNotMatch(sql, /\d+ languages/);
    assert.match(sql, /Qwen-Audio-3\.1-Live stays on this row/);
    assert.doesNotMatch(statements.join("\n"), /replaced|retired/i);
    assert.match(sql, /Qwen-Image-3\.5/);
    assert.match(sql, /up to 10 reference images/);
    assert.match(sql, /four-channel RGBA/);
    assert.match(sql, /\$0\.008 input, \$0\.012 output at 1K, and \$0\.024 output at 2K/);
    assert.match(sql, /0\.05 input, 0\.08 output at 1K, and 0\.16 output at 2K/);
    assert.match(sql, /kimi-k3\.2-flash: \$0\.30 input, \$1\.20 output, and \$0\.006 cached input per 1M tokens/);
    assert.match(sql, /Life Science Plugin/);
    assert.match(sql, /20 scientific skills/);
    assert.match(sql, /10\+ biomedical databases/);
    assert.match(sql, /Kimi Hosted Agents \(KHA\)/);
    assert.match(sql, /preview an iPhone or iPad app in the browser without setting up Xcode/);
    assert.match(sql, /Mac with Xcode/);
    assert.match(sql, /Android and Apple Watch previews aren't supported/);
    const codexNote = /Note \(2026-12-31\): OpenAI's Codex Cloud[\s\S]*?aren't supported\./.exec(statements[3] ?? "")?.[0] ?? "";
    assert.ok(codexNote);
    assert.doesNotMatch(codexNote, /December|released|2026-12-30/);
    assert.match(sql, /Luma Build/);
    assert.match(sql, /December 21, 2026/);
    assert.match(sql, /uses Luma credits/);
    assert.match(sql, /beta for enterprise workspaces/);
    assert.match(sql, /https:\/\/www\.alibabacloud\.com\/help\/en\/model-studio\/newly-released-models/);
    assert.match(sql, /https:\/\/www\.qwencloud\.com\/models\/qwen-audio-4-live/);
    assert.match(sql, /https:\/\/www\.qwencloud\.com\/models\/qwen-audio-4-asr/);
    assert.match(sql, /https:\/\/www\.qwencloud\.com\/models\/qwen-audio-4-tts/);
    assert.match(sql, /https:\/\/help\.aliyun\.com\/en\/model-studio\/qwen-image-3-5/);
    assert.match(sql, /https:\/\/docs\.qwencloud\.com\/developer-guides\/getting-started\/model-prices/);
    assert.match(sql, /https:\/\/www\.kimi\.ai\/resources\/kimi-k3-2-flash-pricing/);
    assert.match(sql, /https:\/\/www\.kimi\.ai\/news\/open-model-for-science/);
    assert.match(sql, /https:\/\/help\.openai\.com\/en\/articles\/20001545-using-codex-cloud/);
    assert.match(sql, /https:\/\/lumalabs\.ai\/news\/introducing-luma-build/);
  });

  it("matches the fact files", () => {
    const qwen = getToolFacts("qwen")!;
    assert.equal(qwen.features?.checkedAt, "2026-12-31");
    assert.equal(qwen.features?.verifiedAt, "2026-12-31");
    assert.equal(qwen.features?.gatheredBy, "cursor");
    assert.equal(qwen.features?.verifiedBy, "cursor-recheck");
    assert.equal(qwen.features?.sourceUrl, "https://www.alibabacloud.com/help/en/model-studio/newly-released-models");
    const qwenText = qwen.features?.value.join(" ") ?? "";
    assert.match(qwenText, /Qwen-Audio-3\.1-Live \(model id qwen-audio-3\.1-live\)/);
    assert.match(qwenText, /qwen-audio-4-live/);
    assert.match(qwenText, /\$0\.00065 per active second/);
    assert.match(qwenText, /\$0\.000325 per standby second/);
    assert.match(qwenText, /qwen-audio-4-asr-streaming/);
    assert.match(qwenText, /\$0\.2 per 10,000 characters/);
    assert.match(qwenText, /Qwen-Image-3\.5/);
    assert.match(qwenText, /up to 10 reference images/);
    assert.match(qwenText, /four-channel RGBA/);
    assert.doesNotMatch(qwenText, /Qwen-Audio-3\.1-Live.{0,80}(replaced|retired)/i);
    assert.equal(qwen.changelog?.[0]?.date, "2026-12-31");
    assert.equal(qwen.apiPricing?.checkedAt, "2026-11-20");

    const kimi = getToolFacts("kimi")!;
    assert.equal(kimi.features?.checkedAt, "2026-12-31");
    assert.equal(kimi.features?.verifiedAt, "2026-12-31");
    assert.equal(kimi.features?.gatheredBy, "cursor");
    assert.equal(kimi.features?.verifiedBy, "cursor-recheck");
    const kimiText = kimi.features?.value.join(" ") ?? "";
    assert.match(kimiText, /available through the Kimi API Platform as kimi-k3\.2-flash/);
    assert.match(kimiText, /\$0\.30 input, \$1\.20 output, and \$0\.006 cached input per 1M tokens/);
    assert.doesNotMatch(kimiText, /coming weeks/);
    assert.match(kimiText, /Life Science Plugin \(2026-12-30\)/);
    assert.match(kimiText, /20 scientific skills/);
    assert.match(kimiText, /10\+ biomedical databases/);
    assert.match(kimi.apiPricing?.value ?? "", /kimi-k3\.2-flash: \$0\.30 \/ \$1\.20, cached input \$0\.006/);
    assert.equal(kimi.apiPricing?.checkedAt, "2026-12-31");
    assert.equal(kimi.changelog?.[0]?.date, "2026-12-31");

    const codex = getToolFacts("openai-codex-cli")!;
    assert.equal(codex.features?.checkedAt, "2026-12-31");
    assert.equal(codex.features?.verifiedAt, "2026-12-31");
    assert.equal(codex.features?.gatheredBy, "cursor");
    assert.equal(codex.features?.verifiedBy, "cursor-recheck");
    assert.equal(codex.features?.sourceUrl, "https://help.openai.com/en/articles/20001545-using-codex-cloud");
    const codexText = `${codex.features?.value.join(" ") ?? ""} ${codex.features?.note ?? ""}`;
    assert.match(codexText, /preview an iPhone or iPad app in the browser without setting up Xcode/);
    assert.match(codexText, /Mac with Xcode/);
    assert.match(codexText, /Android and Apple Watch previews aren't supported/);
    assert.equal(codex.changelog?.[0]?.date, "2026-12-31");
    assert.equal(codex.plans?.checkedAt, "2026-11-20");

    const luma = getToolFacts("luma-dream-machine-ray3")!;
    assert.equal(luma.features?.checkedAt, "2026-12-31");
    assert.equal(luma.features?.verifiedAt, "2026-12-31");
    assert.equal(luma.features?.gatheredBy, "cursor");
    assert.equal(luma.features?.verifiedBy, "cursor-recheck");
    assert.equal(luma.features?.sourceUrl, "https://lumalabs.ai/news/introducing-luma-build");
    const lumaText = luma.features?.value.join(" ") ?? "";
    assert.match(lumaText, /December 21, 2026/);
    assert.match(lumaText, /Luma Build/);
    assert.match(lumaText, /find, remix, build and share their own tools/);
    assert.match(lumaText, /uses Luma credits/);
    assert.match(lumaText, /beta for enterprise workspaces/);
    assert.equal(luma.plans?.checkedAt, "2026-11-20");
    assert.equal(luma.changelog?.[0]?.date, "2026-12-31");
    assert.equal(JSON.stringify(qwen).includes("via="), false);
    assert.equal(JSON.stringify(kimi).includes("via="), false);
  });
});
