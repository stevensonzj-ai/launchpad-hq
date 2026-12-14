/**
 * Fact-file freshness report against the real current date.
 * Lists fields that are already stale and fields that go stale within 7 days.
 * Exits 0 unless --fail-on-stale is set and at least one field is already stale.
 *
 *   npm run facts:staleness
 *   npm run facts:staleness -- --fail-on-stale
 */
import { listRegisteredToolFacts } from "../src/data/facts/registry";
import {
  collectStaleness,
  renderStalenessReport,
  stalenessExitCode,
  wantsFailOnStale,
} from "../src/data/facts/staleness";

const now = new Date();
const report = collectStaleness(listRegisteredToolFacts(), now);
process.stdout.write(renderStalenessReport(report));
process.exitCode = stalenessExitCode(report.stale.length, wantsFailOnStale(process.argv));
