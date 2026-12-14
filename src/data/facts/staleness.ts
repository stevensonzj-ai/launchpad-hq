import {
  STALE_DAYS_DEFAULT,
  STALE_DAYS_PRICE,
  STALE_DAYS_USAGE_LIMITS_VIDEO_IMAGE,
  daysBetween,
  parseCheckedAt,
  staleDaysForFact,
} from "./audit";
import { PRICE_FACT_KEYS, type FactValueKey, type ToolFacts } from "./types";
import { listFactEntries } from "./walk";

/** A field is "going stale" when it will pass its limit within this many days. */
export const APPROACHING_STALE_DAYS = 7;

export type StalenessStatus = "stale" | "approaching";

export type StalenessEntry = {
  slug: string;
  field: FactValueKey;
  checkedAt: string;
  sourceUrl: string;
  /** Null when checkedAt is not YYYY-MM-DD. */
  ageDays: number | null;
  limitDays: number;
  /**
   * ageDays minus limitDays when the date parses. Positive means already
   * stale. Zero means the age equals the limit (still allowed; stale once
   * the age reaches limit + 1). Null when the date does not parse.
   */
  daysOverdue: number | null;
  /** Whole days until the age exceeds the limit. 0 when already stale or undated. */
  daysUntilStale: number;
  price: boolean;
  status: StalenessStatus;
};

export type StalenessReport = {
  now: Date;
  stale: StalenessEntry[];
  approaching: StalenessEntry[];
};

const PRICE_FIELDS: ReadonlySet<string> = new Set(PRICE_FACT_KEYS);

export function isPriceFactField(field: string): boolean {
  return PRICE_FIELDS.has(field);
}

/**
 * Price fields first, then most overdue. Undated rows sort as most overdue
 * inside their price group. Ties break by slug, then field.
 */
export function compareStalenessEntries(a: StalenessEntry, b: StalenessEntry): number {
  if (a.price !== b.price) return a.price ? -1 : 1;
  const overdueA = a.daysOverdue ?? Number.POSITIVE_INFINITY;
  const overdueB = b.daysOverdue ?? Number.POSITIVE_INFINITY;
  if (overdueA !== overdueB) return overdueB - overdueA;
  const bySlug = a.slug.localeCompare(b.slug);
  if (bySlug !== 0) return bySlug;
  return a.field.localeCompare(b.field);
}

function daysUntilLimit(ageDays: number, limitDays: number): number {
  if (ageDays > limitDays) return 0;
  return limitDays - ageDays + 1;
}

function classifyEntry(
  facts: ToolFacts,
  field: FactValueKey,
  checkedAt: string,
  sourceUrl: string,
  now: Date,
): StalenessEntry | null {
  const limitDays = staleDaysForFact(field, facts);
  const price = isPriceFactField(field);
  const checked = parseCheckedAt(checkedAt);
  if (!checked) {
    return {
      slug: facts.slug,
      field,
      checkedAt,
      sourceUrl,
      ageDays: null,
      limitDays,
      daysOverdue: null,
      daysUntilStale: 0,
      price,
      status: "stale",
    };
  }

  const ageDays = daysBetween(checked, now);
  const daysOverdue = ageDays - limitDays;
  if (ageDays > limitDays) {
    return {
      slug: facts.slug,
      field,
      checkedAt,
      sourceUrl,
      ageDays,
      limitDays,
      daysOverdue,
      daysUntilStale: 0,
      price,
      status: "stale",
    };
  }

  const daysUntilStale = daysUntilLimit(ageDays, limitDays);
  if (daysUntilStale > APPROACHING_STALE_DAYS) return null;
  return {
    slug: facts.slug,
    field,
    checkedAt,
    sourceUrl,
    ageDays,
    limitDays,
    daysOverdue,
    daysUntilStale,
    price,
    status: "approaching",
  };
}

/** Stale and approaching rows for `now`. Does not read the clock. */
export function collectStaleness(factsList: readonly ToolFacts[], now: Date): StalenessReport {
  const stale: StalenessEntry[] = [];
  const approaching: StalenessEntry[] = [];
  for (const facts of factsList) {
    for (const { key, fact } of listFactEntries(facts)) {
      const entry = classifyEntry(facts, key, fact.checkedAt, fact.sourceUrl, now);
      if (!entry) continue;
      if (entry.status === "stale") stale.push(entry);
      else approaching.push(entry);
    }
  }
  stale.sort(compareStalenessEntries);
  approaching.sort(compareStalenessEntries);
  return { now, stale, approaching };
}

function priceCount(rows: readonly StalenessEntry[]): number {
  return rows.reduce((count, row) => count + (row.price ? 1 : 0), 0);
}

function dayWord(count: number): string {
  return Math.abs(count) === 1 ? "day" : "days";
}

function formatEntry(row: StalenessEntry): string {
  const group = row.price ? "price" : "other";
  let timing: string;
  if (row.ageDays === null) {
    timing = `checkedAt ${JSON.stringify(row.checkedAt)} is not YYYY-MM-DD, limit ${row.limitDays}`;
  } else if (row.status === "stale") {
    const overdue = row.daysOverdue ?? row.ageDays - row.limitDays;
    timing = `checked ${row.checkedAt}, age ${row.ageDays} ${dayWord(row.ageDays)}, limit ${row.limitDays}, ${overdue} ${dayWord(overdue)} overdue`;
  } else {
    timing = `checked ${row.checkedAt}, age ${row.ageDays} ${dayWord(row.ageDays)}, limit ${row.limitDays}, stale in ${row.daysUntilStale} ${dayWord(row.daysUntilStale)}`;
  }
  const source = row.sourceUrl.trim() ? ` — ${row.sourceUrl.trim()}` : "";
  return `- ${row.slug} \`${row.field}\` (${group}) — ${timing}${source}`;
}

function section(title: string, rows: readonly StalenessEntry[], order: string): string[] {
  const price = priceCount(rows);
  const lines = [
    `## ${title} (${rows.length})`,
    "",
    `${price} price, ${rows.length - price} other. ${order}`,
    "",
  ];
  if (rows.length === 0) {
    lines.push("None.", "");
    return lines;
  }
  for (const row of rows) lines.push(formatEntry(row));
  lines.push("");
  return lines;
}

/** Markdown report. `now` is the date the caller passed to `collectStaleness`. */
export function renderStalenessReport(report: StalenessReport): string {
  const stalePrice = priceCount(report.stale);
  const approachingPrice = priceCount(report.approaching);
  const lines = [
    "# Fact staleness report",
    "",
    `As of ${report.now.toISOString()}.`,
    "",
    `Price fields (plans, freeTier, apiPricing) go stale after ${STALE_DAYS_PRICE} days. Other fields go stale after ${STALE_DAYS_DEFAULT} days, except usageLimits on video and image tools, which go stale after ${STALE_DAYS_USAGE_LIMITS_VIDEO_IMAGE} days. A field is stale when its age is greater than that limit. Going stale within ${APPROACHING_STALE_DAYS} days means the age will pass the limit within ${APPROACHING_STALE_DAYS} days.`,
    "",
    "This report does not fail the build. Pass --fail-on-stale to exit 1 when any field is already stale.",
    "",
    ...section("Stale", report.stale, "Price fields first, then most overdue."),
    ...section(
      `Going stale within ${APPROACHING_STALE_DAYS} days`,
      report.approaching,
      "Price fields first, then fewest days left.",
    ),
    "## Summary",
    "",
    `- Stale: ${report.stale.length} (${stalePrice} price)`,
    `- Going stale within ${APPROACHING_STALE_DAYS} days: ${report.approaching.length} (${approachingPrice} price)`,
    "",
  ];
  return lines.join("\n");
}

export function wantsFailOnStale(argv: readonly string[]): boolean {
  return argv.includes("--fail-on-stale");
}

/** 1 when the flag is set and at least one field is already stale. Otherwise 0. */
export function stalenessExitCode(staleCount: number, failOnStale: boolean): number {
  return failOnStale && staleCount > 0 ? 1 : 0;
}
