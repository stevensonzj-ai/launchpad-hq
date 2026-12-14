import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { auditToolFacts } from "./audit";
import {
  collectStaleness,
  renderStalenessReport,
  stalenessExitCode,
  wantsFailOnStale,
} from "./staleness";
import type { ToolFacts } from "./types";

/** Midnight UTC so an N-day-old checkedAt is exactly N days old. */
const NOW = new Date("2026-10-14T00:00:00.000Z");

function isoDaysBefore(now: Date, days: number): string {
  return new Date(now.getTime() - days * 86_400_000).toISOString().slice(0, 10);
}

function plans(slug: string, checkedAt: string): ToolFacts {
  return {
    slug,
    lifecycle: "active",
    plans: {
      value: [{ name: "Plus", price: "$20", period: "month", limits: "standard" }],
      sourceUrl: `https://example.com/${slug}/plans`,
      checkedAt,
      gatheredBy: "research-analyst",
      status: "unverified",
    },
  };
}

function verdict(slug: string, checkedAt: string): ToolFacts {
  return {
    slug,
    lifecycle: "active",
    verdict: {
      value: "A verdict.",
      sourceUrl: `https://example.com/${slug}/verdict`,
      checkedAt,
      gatheredBy: "research-analyst",
      status: "unverified",
    },
  };
}

function usageLimits(slug: string, checkedAt: string): ToolFacts {
  return {
    slug,
    lifecycle: "active",
    usageLimits: {
      value: { creditsExpire: "at renewal" },
      sourceUrl: `https://example.com/${slug}/usage`,
      checkedAt,
      gatheredBy: "research-analyst",
      status: "unverified",
    },
  };
}

function statusOf(report: ReturnType<typeof collectStaleness>, slug: string): string {
  const row = [...report.stale, ...report.approaching].find((entry) => entry.slug === slug);
  return row?.status ?? "fresh";
}

describe("collectStaleness", () => {
  it("uses the same stale boundary as the fact audit", () => {
    const stalePrice = plans("alpha", isoDaysBefore(NOW, 31));
    const onLimit = plans("beta", isoDaysBefore(NOW, 30));
    const staleFields = auditToolFacts(stalePrice, NOW)
      .filter((issue) => issue.kind === "stale")
      .map((issue) => issue.field);
    assert.deepEqual(
      collectStaleness([stalePrice], NOW).stale.map((row) => row.field),
      staleFields,
    );
    assert.deepEqual(
      auditToolFacts(onLimit, NOW).filter((issue) => issue.kind === "stale"),
      [],
    );
    const onLimitReport = collectStaleness([onLimit], NOW);
    assert.equal(onLimitReport.stale.length, 0);
    assert.equal(onLimitReport.approaching.length, 1);
    assert.equal(onLimitReport.approaching[0]?.daysUntilStale, 1);
    assert.equal(onLimitReport.approaching[0]?.daysOverdue, 0);
  });

  it("flags price facts inside a 7-day window and leaves older-but-fresh ones out", () => {
    const report = collectStaleness(
      [
        plans("edge", isoDaysBefore(NOW, 24)),
        plans("inside", isoDaysBefore(NOW, 23)),
        plans("over", isoDaysBefore(NOW, 31)),
      ],
      NOW,
    );
    assert.equal(statusOf(report, "edge"), "approaching");
    assert.equal(report.approaching.find((row) => row.slug === "edge")?.daysUntilStale, 7);
    assert.equal(statusOf(report, "inside"), "fresh");
    assert.equal(statusOf(report, "over"), "stale");
    assert.equal(report.stale.find((row) => row.slug === "over")?.daysOverdue, 1);
    assert.equal(report.stale.find((row) => row.slug === "over")?.limitDays, 30);
    assert.equal(report.stale.find((row) => row.slug === "over")?.price, true);
  });

  it("uses 60 days for a non-price fact", () => {
    const report = collectStaleness(
      [
        verdict("edge", isoDaysBefore(NOW, 54)),
        verdict("inside", isoDaysBefore(NOW, 53)),
        verdict("over", isoDaysBefore(NOW, 61)),
      ],
      NOW,
    );
    assert.equal(statusOf(report, "edge"), "approaching");
    assert.equal(report.approaching.find((row) => row.slug === "edge")?.daysUntilStale, 7);
    assert.equal(statusOf(report, "inside"), "fresh");
    assert.equal(statusOf(report, "over"), "stale");
    assert.equal(report.stale[0]?.limitDays, 60);
    assert.equal(report.stale[0]?.daysOverdue, 1);
    assert.equal(report.stale[0]?.price, false);
  });

  it("uses 90 days for usageLimits on a video tool and 60 on other tools", () => {
    const video = collectStaleness(
      [
        usageLimits("kling-ai", isoDaysBefore(NOW, 84)),
        usageLimits("krea", isoDaysBefore(NOW, 83)),
        usageLimits("capcut", isoDaysBefore(NOW, 90)),
        usageLimits("veed", isoDaysBefore(NOW, 91)),
      ],
      NOW,
    );
    assert.equal(statusOf(video, "kling-ai"), "approaching");
    assert.equal(video.approaching.find((row) => row.slug === "kling-ai")?.daysUntilStale, 7);
    assert.equal(video.approaching.find((row) => row.slug === "kling-ai")?.limitDays, 90);
    assert.equal(statusOf(video, "krea"), "fresh");
    assert.equal(statusOf(video, "capcut"), "approaching");
    assert.equal(video.approaching.find((row) => row.slug === "capcut")?.daysUntilStale, 1);
    assert.equal(statusOf(video, "veed"), "stale");
    assert.equal(video.stale[0]?.daysOverdue, 1);

    const chat = collectStaleness(
      [usageLimits("chatgpt", isoDaysBefore(NOW, 61))],
      NOW,
    );
    assert.equal(chat.stale[0]?.limitDays, 60);
    assert.equal(chat.stale[0]?.daysOverdue, 1);
  });

  it("treats an unparseable checkedAt as stale and sorts it ahead of a milder price row", () => {
    const report = collectStaleness(
      [plans("aaa", isoDaysBefore(NOW, 31)), plans("zzz", "nope")],
      NOW,
    );
    assert.equal(report.stale.length, 2);
    assert.equal(report.stale[0]?.slug, "zzz");
    assert.equal(report.stale[0]?.ageDays, null);
    assert.equal(report.stale[1]?.slug, "aaa");
    assert.equal(
      auditToolFacts(plans("zzz", "nope"), NOW).some((issue) => issue.kind === "stale"),
      true,
    );
  });

  it("sorts price fields first, then by days overdue", () => {
    const report = collectStaleness(
      [
        verdict("zeta", isoDaysBefore(NOW, 100)),
        plans("mild", isoDaysBefore(NOW, 31)),
        plans("worse", isoDaysBefore(NOW, 50)),
      ],
      NOW,
    );
    assert.deepEqual(
      report.stale.map((row) => row.slug),
      ["worse", "mild", "zeta"],
    );
  });

  it("breaks overdue ties by slug", () => {
    const report = collectStaleness(
      [plans("beta", isoDaysBefore(NOW, 40)), plans("alpha", isoDaysBefore(NOW, 40))],
      NOW,
    );
    assert.deepEqual(
      report.stale.map((row) => row.slug),
      ["alpha", "beta"],
    );
  });

  it("does not let a noon timestamp push an on-limit price fact over the line", () => {
    const checkedAt = "2026-09-14";
    const noon = new Date("2026-10-14T12:00:00.000Z");
    const nextMidnight = new Date("2026-10-15T00:00:00.000Z");
    const atNoon = collectStaleness([plans("alpha", checkedAt)], noon);
    assert.equal(atNoon.stale.length, 0);
    assert.equal(atNoon.approaching.length, 1);
    assert.equal(atNoon.approaching[0]?.ageDays, 30);
    const nextDay = collectStaleness([plans("alpha", checkedAt)], nextMidnight);
    assert.equal(nextDay.stale.length, 1);
    assert.equal(nextDay.stale[0]?.ageDays, 31);
    assert.equal(nextDay.stale[0]?.daysOverdue, 1);
  });
});

describe("renderStalenessReport", () => {
  it("lists stale rows before the 7-day window, price first, with counts", () => {
    const report = collectStaleness(
      [
        verdict("zeta", isoDaysBefore(NOW, 100)),
        plans("alpha", isoDaysBefore(NOW, 40)),
        plans("mid", isoDaysBefore(NOW, 24)),
      ],
      NOW,
    );
    const text = renderStalenessReport(report);
    const staleAt = text.indexOf("## Stale (2)");
    const soonAt = text.indexOf("## Going stale within 7 days (1)");
    const summaryAt = text.indexOf("## Summary");
    assert.ok(text.startsWith("# Fact staleness report"));
    assert.match(text, /As of 2026-10-14T00:00:00.000Z/);
    assert.ok(staleAt > 0 && soonAt > staleAt && summaryAt > soonAt);
    const staleSection = text.slice(staleAt, soonAt);
    assert.ok(staleSection.indexOf("alpha") < staleSection.indexOf("zeta"));
    assert.match(staleSection, /alpha `plans` \(price\)/);
    assert.match(staleSection, /10 days overdue/);
    assert.match(text, /mid `plans` \(price\) — checked 2026-09-20, age 24 days, limit 30, stale in 7 days/);
    assert.match(text, /- Stale: 2 \(1 price\)/);
    assert.match(text, /- Going stale within 7 days: 1 \(1 price\)/);
  });

  it("uses the singular when a count is one day", () => {
    const overdue = renderStalenessReport(
      collectStaleness([plans("alpha", isoDaysBefore(NOW, 31))], NOW),
    );
    assert.match(overdue, /, 1 day overdue/);
    assert.doesNotMatch(overdue, /1 days overdue/);
    const soon = renderStalenessReport(
      collectStaleness([plans("alpha", isoDaysBefore(NOW, 30))], NOW),
    );
    assert.match(soon, /stale in 1 day/);
    assert.doesNotMatch(soon, /stale in 1 days/);
  });

  it("says when nothing is stale or approaching", () => {
    const text = renderStalenessReport(collectStaleness([plans("fresh", isoDaysBefore(NOW, 1))], NOW));
    assert.match(text, /## Stale \(0\)/);
    assert.match(text, /## Going stale within 7 days \(0\)/);
    assert.match(text, /- Stale: 0 \(0 price\)/);
    assert.match(text, /- Going stale within 7 days: 0 \(0 price\)/);
  });
});

describe("staleness exit code", () => {
  it("exits 1 only when --fail-on-stale is set and a row is already stale", () => {
    assert.equal(wantsFailOnStale(["node", "facts-staleness-report.ts"]), false);
    assert.equal(wantsFailOnStale(["node", "facts-staleness-report.ts", "--fail-on-stale"]), true);
    assert.equal(stalenessExitCode(0, true), 0);
    assert.equal(stalenessExitCode(4, false), 0);
    assert.equal(stalenessExitCode(4, true), 1);
  });
});
