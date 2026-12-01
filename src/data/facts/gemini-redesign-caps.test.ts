import assert from "node:assert/strict";
import { describe, it } from "node:test";
import geminiFacts from "./gemini";
import { listRegisteredToolFacts } from "./registry";
import { updatesLine, usesRedesignV1, type ToolChangelogEntry } from "./types";

/** Whitespace-separated words. Punctuation stays on the token it touches. */
export function wordCount(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

const VERDICT_CAP = 60;
const BULLET_CAP = 12;
const UPDATES_SUMMARY_CAP = 20;
const FREE_TIER_ITEM_CAP = 20;

describe("gemini overview redesign caps", () => {
  it("opts in only the gemini fact file", () => {
    assert.equal(usesRedesignV1(geminiFacts), true);
    const opted = listRegisteredToolFacts()
      .filter((facts) => usesRedesignV1(facts))
      .map((facts) => facts.slug);
    assert.deepEqual(opted, ["gemini"]);
  });

  it("keeps the verdict to at most 60 words, with no date and no model announcement", () => {
    const verdict = geminiFacts.verdict?.value ?? "";
    const count = wordCount(verdict);
    assert.ok(count > 0 && count <= VERDICT_CAP, `${count} words: ${verdict}`);
    const sentences = verdict
      .split(/[.!?]+/)
      .map((sentence) => sentence.trim())
      .filter(Boolean);
    assert.ok(sentences.length >= 2 && sentences.length <= 3, `${sentences.length} sentences`);
    assert.doesNotMatch(verdict, /\d{4}-\d{2}-\d{2}/);
    assert.doesNotMatch(verdict, /Gemini\s+\d/i);
    assert.doesNotMatch(verdict, /\b(Neon|Hydrogen|Carbon|Genie|Flash-Lite)\b/);
  });

  it("uses exactly 3 pros and 3 cons, each at most 12 words", () => {
    const pros = geminiFacts.pros ?? [];
    const cons = geminiFacts.cons ?? [];
    assert.equal(pros.length, 3);
    assert.equal(cons.length, 3);
    for (const item of [...pros, ...cons]) {
      const count = wordCount(item);
      assert.ok(count > 0 && count <= BULLET_CAP, `${count} words: ${item}`);
    }
  });

  it("uses 6 to 8 free-tier lines, each at most 20 words", () => {
    const items = geminiFacts.freeTierItems ?? [];
    assert.ok(items.length >= 6 && items.length <= 8, `${items.length} items`);
    for (const item of items) {
      const count = wordCount(item);
      assert.ok(count > 0 && count <= FREE_TIER_ITEM_CAP, `${count} words: ${item}`);
    }
    const joined = items.join(" ");
    assert.doesNotMatch(joined, /credit card/i);
    assert.doesNotMatch(joined, /per day|daily image/i);
  });

  it("caps a new Updates summary at 20 words and shows stored changelog text otherwise", () => {
    const changelog: ToolChangelogEntry[] = geminiFacts.changelog ?? [];
    for (const entry of changelog) {
      if (entry.updatesSummary) {
        const count = wordCount(entry.updatesSummary);
        assert.ok(count > 0 && count <= UPDATES_SUMMARY_CAP, `${count} words: ${entry.updatesSummary}`);
      }
      const shown = updatesLine(entry);
      assert.equal(shown, entry.updatesSummary?.trim() || entry.summary);
    }
    const tooLong = Array.from({ length: UPDATES_SUMMARY_CAP + 1 }, (_, index) => `w${index}`).join(" ");
    assert.equal(wordCount(tooLong), UPDATES_SUMMARY_CAP + 1);
    assert.ok(wordCount(tooLong) > UPDATES_SUMMARY_CAP);
  });
});
