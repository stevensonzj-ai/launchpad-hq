/**
 * Quiz coverage: every recommendable tool must be reachable by at least one
 * set of quiz answers, unless it is on a named exception list below. Added
 * 2026-12-24 after a live check found 85 of 226 tools could never appear
 * (START-HERE 4.45). "Reachable" means present in the full ranked list for
 * some answers, which "Show more matches" can page through.
 *
 * Runs on the committed catalog snapshot, which lags production (START-HERE
 * 4.37). `npm run audit:quiz-coverage` runs the same check on the live site.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { CostTier, Difficulty } from "@prisma/client";
import { discontinuedPlatformSlugs } from "@/lib/catalog-visibility";
import { snapshotRows } from "@/lib/mcp/snapshot";
import {
  UNREACHABLE_CATEGORIES,
  UNREACHABLE_SLUGS,
  allQuizAnswerSets,
  quizCoverage,
} from "./quiz-coverage";
import { QUIZ_RESULT_MAX, clampResultLimit, type RankableCandidate } from "./quiz-ranking";

function pool(): RankableCandidate[] {
  const discontinued = new Set(discontinuedPlatformSlugs());
  return snapshotRows()
    .filter((r) => !discontinued.has(r.slug) && r.category)
    .map((r) => ({
      slug: r.slug,
      name: r.name,
      category: r.category!,
      costTier: r.costTier as CostTier,
      difficultyLevel: r.difficultyLevel as Difficulty,
      privacyLevel: r.privacyLevel,
      apiAvailable: r.apiAvailable,
      offlineCapable: r.offlineCapable,
      featured: false,
      freeTierFeatures: r.freeTierFeatures,
      hasMobileApp: r.hasMobileApp,
      mobileWebFriendly: false,
      primaryUseCases: r.primaryUseCases,
      primaryUse: r.primaryUse,
    }));
}

describe("quiz coverage", () => {
  const candidates = pool();
  const coverage = quizCoverage(candidates);

  it("checks every answer combination", () => {
    // 10 single goals + 90 ordered pairs, x 3 experience x 4 budget x 4 runtime.
    assert.equal(allQuizAnswerSets().length, 4800);
  });

  it("can reach every tool that is not a named exception", () => {
    assert.deepEqual(
      coverage.unexpectedlyUnreachable,
      [],
      "These tools pass no quiz answers. Fix the match (category or keyword), or add them to UNREACHABLE_SLUGS in src/lib/quiz-coverage.ts with a reason.",
    );
  });

  it("keeps the exception list honest: a listed slug that became reachable must come off it", () => {
    assert.deepEqual(coverage.staleExceptions, []);
  });

  it("names a reason for every exception", () => {
    for (const [slug, reason] of Object.entries(UNREACHABLE_SLUGS)) assert.ok(reason.length > 20, slug);
    assert.ok(UNREACHABLE_CATEGORIES.length > 0);
  });

  it("never builds a list longer than one request can return", () => {
    assert.ok(coverage.longestList <= QUIZ_RESULT_MAX, `longest list ${coverage.longestList}`);
  });
});

describe("clampResultLimit", () => {
  it("defaults to 12 and clamps to [12, max]", () => {
    assert.equal(clampResultLimit(undefined), 12);
    assert.equal(clampResultLimit("24"), 12);
    assert.equal(clampResultLimit(Number.NaN), 12);
    assert.equal(clampResultLimit(3), 12);
    assert.equal(clampResultLimit(24.9), 24);
    assert.equal(clampResultLimit(1e9), QUIZ_RESULT_MAX);
  });
});
