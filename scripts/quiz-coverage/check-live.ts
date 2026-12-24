/**
 * Quiz coverage on the live catalog: which tools can the quiz reach?
 *
 *   npm run audit:quiz-coverage
 *   npm run audit:quiz-coverage -- --base https://<preview>.vercel.app
 *
 * Read-only. It GETs the public /api/platforms list (no credentials, no
 * database access) and runs this checkout's ranking code over every quiz
 * answer combination. The same check runs in `npm test` against the
 * committed snapshot (src/lib/quiz-coverage.test.ts); this one sees the rows
 * production actually has. Exit code 1 when a tool is unreachable without a
 * named exception in src/lib/quiz-coverage.ts.
 */
import { discontinuedPlatformSlugs } from "@/lib/catalog-visibility";
import { UNREACHABLE_CATEGORIES, quizCoverage } from "@/lib/quiz-coverage";
import type { RankableCandidate } from "@/lib/quiz-ranking";

const PAGE_SIZE = 50;

async function fetchPlatforms(base: string): Promise<RankableCandidate[]> {
  const rows: RankableCandidate[] = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`${base}/api/platforms?limit=${PAGE_SIZE}&page=${page}`);
    if (!res.ok) throw new Error(`GET /api/platforms page ${page}: HTTP ${res.status}`);
    const data = (await res.json()) as { platforms: RankableCandidate[]; pagination: { totalPages: number } };
    rows.push(...data.platforms);
    if (page >= data.pagination.totalPages) return rows;
  }
}

async function main() {
  const baseArg = process.argv.indexOf("--base");
  const base = (baseArg > -1 ? process.argv[baseArg + 1] : undefined) ?? "https://www.launchpadhq.io";

  const listed = await fetchPlatforms(base.replace(/\/$/, ""));
  // /api/platforms already drops hidden rows; recommendations also drop discontinued ones.
  const discontinued = new Set(discontinuedPlatformSlugs());
  const pool = listed.filter((r) => !discontinued.has(r.slug));
  const c = quizCoverage(pool);
  const byCategory = (slugs: string[]) => {
    const cat = new Map(pool.map((r) => [r.slug, r.category.slug]));
    const groups = new Map<string, string[]>();
    for (const s of slugs) groups.set(cat.get(s)!, [...(groups.get(cat.get(s)!) ?? []), s]);
    return [...groups].sort(([a], [b]) => a.localeCompare(b));
  };

  console.log(`Source: ${base} (${listed.length} listed, ${pool.length} recommendable)`);
  console.log(`Reachable by some answers:        ${c.reachable.length} of ${c.total}`);
  console.log(`  ...within the first 12 results: ${c.reachableInFirstPage.length} of ${c.total}`);
  console.log(`Longest result list:              ${c.longestList}`);
  console.log(`\nUnreachable by design (${c.expectedUnreachable.length}); blocked categories: ${UNREACHABLE_CATEGORIES.join(", ")}`);
  for (const [category, slugs] of byCategory(c.expectedUnreachable)) console.log(`  ${category}: ${slugs.join(", ")}`);
  if (c.staleExceptions.length > 0) {
    console.log(`\nExceptions that no longer apply (remove from UNREACHABLE_SLUGS): ${c.staleExceptions.join(", ")}`);
  }
  if (c.unexpectedlyUnreachable.length > 0) {
    console.log(`\nUNREACHABLE WITHOUT A NAMED EXCEPTION (${c.unexpectedlyUnreachable.length}):`);
    for (const [category, slugs] of byCategory(c.unexpectedlyUnreachable)) console.log(`  ${category}: ${slugs.join(", ")}`);
    process.exitCode = 1;
  } else {
    console.log("\nOK: every other tool is reachable.");
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
