import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it } from "node:test";
import { overlayPlatformWithFacts } from "@/data/facts/overlay";
import { validExampleFacts as baseExampleFacts } from "@/data/facts/fixtures/valid-example";
import type { Fact, ToolUsageLimits } from "@/data/facts/types";
import {
  CLASSIC_PLATFORM_PAGE_CLASS,
  platformPageFrameClass,
  REDESIGN_PLATFORM_PAGE_CLASS,
} from "./platform-page-frame";
import { PlatformPlanCards } from "./platform-plan-cards";
import { PlatformPricingTable } from "./platform-pricing-table";
import { buildTechnicalDetailRows } from "./platform-technical-details";
import { descriptionLead } from "./platform-redesign-overview";
import { PlatformToolOverview } from "./platform-tool-overview";

// The classic page is now an opt-out, so the classic tests below opt out.
const validExampleFacts = { ...baseExampleFacts, overviewLayout: "classic" as const };

const verifiedUsageLimits: Fact<ToolUsageLimits> = {
  value: {
    creditsExpire: "Plan credits expire at renewal",
    watermark: "Free plan keeps the vendor badge",
    commercialUse: "Paid plans include commercial use",
    rollover: "No rollover",
    other: ["Daily refresh on the free plan"],
  },
  sourceUrl: "https://example.com/fixture-valid/usage",
  checkedAt: "2026-10-17",
  gatheredBy: "research-analyst",
  verifiedBy: "ra",
  verifiedAt: "2026-10-17",
  status: "verified",
  note: "Both official sources, same date (2026-10-17).",
};

function renderOverview(facts: typeof validExampleFacts | (typeof validExampleFacts & { usageLimits?: Fact<ToolUsageLimits> })) {
  const view = overlayPlatformWithFacts(basePlatform, facts);
  return renderToStaticMarkup(
    h(PlatformToolOverview, {
      platform: { ...view, name: "Fixture Tool" },
      facts,
      hasModelFamily: false,
    }),
  );
}

function countOccurrences(html: string, needle: string): number {
  let count = 0;
  let from = 0;
  while (from < html.length) {
    const at = html.indexOf(needle, from);
    if (at === -1) return count;
    count += 1;
    from = at + needle.length;
  }
  return count;
}

const basePlatform = {
  slug: "fixture-tool",
  name: "Fixture Tool",
  company: "Fixture Co",
  description: "db description leftover",
  primaryUse: "db primary use",
  primaryUseCases: "Drafting; research notes",
  currentPricing: "db pricing",
  freeTierFeatures: "GPT-4o mini leftover",
  usageLimits: "leftover usage",
  platformType: ["Web"],
  hasMobileApp: false,
  iosAppUrl: null,
  androidAppUrl: null,
  idealUserTypes: ["students"],
  contentTypes: ["Text"],
  outputFormats: ["Markdown"],
  difficultyLevel: "BEGINNER",
  privacyLevel: "MEDIUM",
  timeToProductivity: "5 min",
  learningCurve: "Instant",
  offlineCapable: false,
  apiAvailable: true,
  languageSupport: "English",
  keyIntegrations: "Slack, Notion, Zapier, Google Drive, Dropbox, HubSpot",
  upgradeTriggers: "Need higher limits",
  costTier: "FREEMIUM",
  mobileWebFriendly: true,
};

describe("platform overview field uniqueness", () => {
  it("renders each fact label once when a model family section exists", () => {
    const view = overlayPlatformWithFacts(basePlatform, validExampleFacts);
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...view, name: "Fixture Tool" },
        facts: validExampleFacts,
        hasModelFamily: true,
        modelsSection: h("section", null, h("h2", null, "Models")),
      }),
    );

    // Collapsed Sources & notes repeats field names as source captions; uniqueness
    // is about visible overview labels, so ignore <details> (sources + "more").
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    const once = [
      "Free tier",
      "Platforms",
      "Company",
      "Starting price",
      "Verdict",
      "Quick facts",
      "Pricing",
      "Technical details",
      "Best for",
      "Offline",
      "API",
      "Languages",
      "Difficulty",
      "Privacy",
      "Integrations",
      "Models",
    ];
    for (const label of once) {
      assert.equal(
        countOccurrences(visible, label),
        1,
        `${label} should appear once, got ${countOccurrences(visible, label)}\n${visible}`,
      );
    }

    assert.equal(html.includes("Free Tier"), false);
    assert.equal(html.includes("At a glance"), false);
    assert.equal(html.includes(">Type<") || html.includes("Type:"), false);
    assert.equal(html.includes("GPT-4o mini leftover"), false);
    assert.ok(html.includes("more"));
    assert.ok(html.includes("<details"));
  });

  it("shows the models list in Technical details only when there is no Models section", () => {
    const view = overlayPlatformWithFacts(basePlatform, validExampleFacts);
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...view, name: "Fixture Tool" },
        facts: validExampleFacts,
        hasModelFamily: false,
      }),
    );
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    assert.equal(countOccurrences(visible, "Models"), 1);
    assert.ok(html.includes("flagship chat model"));
  });

  it("does not render a models Fact note for a non-meta-ai fixture", () => {
    const facts = {
      ...validExampleFacts,
      slug: "fixture-valid",
      models: {
        ...validExampleFacts.models,
        note: "Browser-verified 2026-10-14 unpublished ellipsis in the source not expanded",
      },
    };
    const view = overlayPlatformWithFacts(basePlatform, facts);
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...view, name: "Fixture Tool" },
        facts,
        hasModelFamily: false,
      }),
    );
    assert.ok(html.includes("flagship chat model"));
    assert.equal(html.includes("Browser-verified 2026-10-14"), false);
    assert.equal(html.includes("unpublished"), false);
    assert.equal(html.includes("ellipsis in the source not expanded"), false);
  });

  it("renders the Meta AI models distinction note under Technical details", () => {
    const facts = {
      ...validExampleFacts,
      slug: "meta-ai",
      models: {
        ...validExampleFacts.models,
        value: ["Muse Spark", "Muse Spark Open"],
        note: "Muse Spark Open is Meta's downloadable open-weight model (also via hosted APIs) — it is not a model of the consumer Meta AI assistant app.",
      },
    };
    const view = overlayPlatformWithFacts(basePlatform, facts);
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...view, name: "Fixture Tool" },
        facts,
        hasModelFamily: false,
      }),
    );
    assert.ok(html.includes("downloadable open-weight model"));
    assert.ok(html.includes("not a model of the consumer Meta AI assistant app"));
  });

  it("renders API pricing as its own section, not inside the plans table", () => {
    const facts = {
      ...validExampleFacts,
      apiPricing: {
        value: "Flash $0.30 / 1M input",
        sourceUrl: "https://example.com/fixture-valid/api",
        checkedAt: "2026-10-14",
        gatheredBy: "research-analyst",
        verifiedBy: "pending",
        status: "unverified" as const,
      },
    };
    const view = overlayPlatformWithFacts(basePlatform, facts);
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...view, name: "Fixture Tool" },
        facts,
        hasModelFamily: false,
      }),
    );
    assert.ok(html.includes("API pricing"));
    assert.ok(html.includes("Flash $0.30 / 1M input"));
    assert.ok(html.includes("Plus"));
    assert.ok(html.includes("<table"));
    // Classic layout keeps the API pricing heading outside any disclosure,
    // so the label is on screen without expanding a section.
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    assert.ok(visible.includes("API pricing"));
    assert.ok(visible.includes("<table"));
  });

  it("renders a verified usageLimits fact as stored", () => {
    const html = renderOverview({ ...validExampleFacts, usageLimits: verifiedUsageLimits });
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    assert.ok(visible.includes("Usage limits"));
    assert.ok(visible.includes("Credits expire"));
    assert.ok(visible.includes("Plan credits expire at renewal"));
    assert.ok(visible.includes("Watermark"));
    assert.ok(visible.includes("Free plan keeps the vendor badge"));
    assert.ok(visible.includes("Commercial use"));
    assert.ok(visible.includes("Paid plans include commercial use"));
    assert.ok(visible.includes("Rollover"));
    assert.ok(visible.includes("No rollover"));
    assert.ok(visible.includes("Other"));
    assert.ok(visible.includes("Daily refresh on the free plan"));
    assert.equal(visible.includes("Both official sources, same date (2026-10-17)."), false);
    assert.equal(html.includes("Both official sources, same date (2026-10-17)."), false);
    assert.ok(html.includes("https://example.com/fixture-valid/usage"));
    assert.ok(html.includes("Checked: Oct 17, 2026"));
  });

  it("never renders a usageLimits editorial note containing FLAG:", () => {
    const html = renderOverview({
      ...validExampleFacts,
      usageLimits: {
        ...verifiedUsageLimits,
        note: "FLAG: vendor self-conflict on Free commercial license. Do not state Free commercial terms.",
      },
    });
    assert.ok(html.includes("Usage limits"));
    assert.ok(html.includes("Plan credits expire at renewal"));
    assert.equal(html.includes("FLAG:"), false);
    assert.equal(html.includes("vendor self-conflict"), false);
  });

  it("does not render unverified or pending usageLimits", () => {
    const unpublished: Fact<ToolUsageLimits>[] = [
      { ...verifiedUsageLimits, status: "unverified", verifiedBy: "ra" },
      { ...verifiedUsageLimits, status: "verified", verifiedBy: "pending" },
      {
        ...verifiedUsageLimits,
        status: "verified",
        verifiedBy: "ra",
        verifiedAt: undefined,
      },
    ];
    for (const usageLimits of unpublished) {
      const html = renderOverview({ ...validExampleFacts, usageLimits });
      const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
      assert.equal(visible.includes("Usage limits"), false, `published unpublished fact: ${JSON.stringify(usageLimits.status)}`);
      assert.equal(visible.includes("Plan credits expire at renewal"), false);
      assert.equal(html.includes("https://example.com/fixture-valid/usage"), false);
    }
  });

  it("does not render usageLimits when verifiedBy equals gatheredBy", () => {
    const html = renderOverview({
      ...validExampleFacts,
      usageLimits: {
        ...verifiedUsageLimits,
        gatheredBy: "research-analyst",
        verifiedBy: "research-analyst",
        verifiedAt: "2026-10-17",
        status: "verified",
      },
    });
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    assert.equal(visible.includes("Usage limits"), false);
    assert.equal(visible.includes("Plan credits expire at renewal"), false);
    assert.equal(html.includes("https://example.com/fixture-valid/usage"), false);
  });

  it("shows nothing extra when a tool has no usageLimits fact", () => {
    const without = renderOverview(validExampleFacts);
    const withVerified = renderOverview({ ...validExampleFacts, usageLimits: verifiedUsageLimits });
    assert.equal(without.includes("Usage limits"), false);
    assert.equal(without.includes("Credits expire"), false);
    assert.equal(without.includes("Commercial use"), false);
    assert.ok(withVerified.includes("Usage limits"));
    const leftover = without.includes("leftover usage");
    const leftoverWith = withVerified.includes("leftover usage");
    assert.equal(leftover, leftoverWith);
  });
});

describe("pricing table and ramp-up labels", () => {
  it("hides an empty key-limits column and keeps plan names", () => {
    const html = renderToStaticMarkup(
      h(PlatformPricingTable, {
        plans: [
          { name: "Free", price: "Free", period: "", limits: "" },
          { name: "Pro", price: "$20/mo", period: "", limits: "" },
        ],
      }),
    );
    assert.equal(html.includes("Key limits"), false);
    assert.equal(html.includes("Listed"), false);
    assert.ok(html.includes("Free"));
    assert.ok(html.includes("Pro"));
  });

  it("shows key limits only for rows that have them", () => {
    const html = renderToStaticMarkup(
      h(PlatformPricingTable, {
        plans: [
          { name: "Free", price: "Free", period: "", limits: "20 messages/day" },
          { name: "Pro", price: "$20/mo", period: "", limits: "" },
        ],
      }),
    );
    assert.ok(html.includes("Key limits"));
    assert.ok(html.includes("20 messages/day"));
    assert.equal(html.includes("—"), false);
  });

  it("shows a privacy fact's reason, with its source, under the privacy rating", () => {
    const base = {
      difficultyLevel: "BEGINNER",
      privacyLevel: "MEDIUM",
      timeToProductivity: null,
      learningCurve: null,
      offlineCapable: false,
      apiAvailable: true,
      languageSupport: null,
      keyIntegrations: null,
      upgradeTriggers: null,
    };
    const plain = buildTechnicalDetailRows(base).find((row) => row.label === "Privacy")!;
    assert.equal(plain.fact, undefined);
    assert.notEqual(plain.showNote, true);
    const privacyFact = {
      value: { policyUrl: "https://example.com/privacy" },
      note: "Rated Medium because transcripts go to outside AI providers.",
      sourceUrl: "https://example.com/privacy",
      checkedAt: "2026-10-29",
      gatheredBy: "claude",
      status: "verified" as const,
    };
    const row = buildTechnicalDetailRows({ ...base, privacyFact }).find((r) => r.label === "Privacy")!;
    assert.equal(row.value, "Medium");
    assert.equal(row.showNote, true);
    assert.equal(row.fact?.sourceUrl, "https://example.com/privacy");
    assert.equal(row.fact?.note, privacyFact.note);
  });

  it("does not show a learning-curve speed word beside difficulty when a time is known", () => {
    const rows = buildTechnicalDetailRows({
      difficultyLevel: "INTERMEDIATE",
      privacyLevel: "MEDIUM",
      timeToProductivity: "5 min",
      learningCurve: "Instant",
      offlineCapable: false,
      apiAvailable: true,
      languageSupport: "English",
      keyIntegrations: null,
      upgradeTriggers: null,
    });
    const labels = rows.map((row) => row.label);
    assert.ok(labels.includes("Difficulty"));
    assert.ok(labels.includes("Time to productivity"));
    assert.equal(labels.includes("Learning curve"), false);
    assert.equal(rows.some((row) => row.value === "Instant"), false);
    assert.equal(rows.find((row) => row.label === "Difficulty")?.value, "Intermediate");
  });
});

function detailsBlocks(html: string): string[] {
  return html.match(/<details\b[^>]*>[\s\S]*?<\/details>/g) ?? [];
}

describe("gemini overview redesign opt-in", () => {
  const redesignFacts = {
    ...validExampleFacts,
    overviewLayout: "redesign-v1" as const,
    pros: [
      "Everyday questions, writing, and research",
      "Making and editing images in the chat",
      "People who already use Google apps",
    ],
    cons: [
      "Confidential work on a personal account",
      "Anything you need fully deleted",
      "Picking an assistant mainly to write code",
    ],
    plans: { ...validExampleFacts.plans, updatedAt: "2026-10-26" },
    apiPricing: {
      value: "Flash $0.30 / 1M input",
      sourceUrl: "https://example.com/fixture-valid/api",
      checkedAt: "2026-10-14",
      gatheredBy: "research-analyst",
      verifiedBy: "pending",
      status: "unverified" as const,
      updatedAt: "2026-10-14",
    },
    changelog: [
      { date: "2026-10-26", field: "plans", summary: "Listed the paid rows from the subscriptions page." },
    ],
    freeTierItems: [
      "Works with a Google account. The free plan is $0 a month.",
      "Create and edit pictures in the chat.",
    ],
  };

  it("uses the classic frame only for fact files that opt out", () => {
    assert.equal(platformPageFrameClass(validExampleFacts), CLASSIC_PLATFORM_PAGE_CLASS);
    assert.equal(CLASSIC_PLATFORM_PAGE_CLASS, "mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10");
    assert.equal(platformPageFrameClass(undefined), REDESIGN_PLATFORM_PAGE_CLASS);
    assert.equal(platformPageFrameClass(baseExampleFacts), REDESIGN_PLATFORM_PAGE_CLASS);
    assert.equal(platformPageFrameClass(redesignFacts), REDESIGN_PLATFORM_PAGE_CLASS);
    assert.match(REDESIGN_PLATFORM_PAGE_CLASS, /max-w-screen-2xl/);
  });

  it("renders plan cards, a narrow verdict, and collapsed long sections", () => {
    const view = overlayPlatformWithFacts(basePlatform, redesignFacts);
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...view, name: "Fixture Tool" },
        facts: redesignFacts,
        hasModelFamily: true,
        modelsSection: h("section", null, h("p", null, "model family body")),
        afterPlanCards: h("p", null, "ALT-AND-COMPARE"),
      }),
    );
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");

    assert.equal(html.includes("<table"), false);
    assert.ok(html.includes("max-w-[70ch]"));
    assert.ok(html.includes("Good for"));
    assert.ok(html.includes("Not ideal for"));
    assert.ok(html.includes("Everyday questions, writing, and research"));
    assert.ok(html.includes("Free tier"));
    assert.ok(html.includes("Starting price"));
    assert.ok(html.includes("Best for"));
    assert.ok(html.includes("students"));
    assert.equal(html.includes("line-clamp"), false);
    assert.ok(html.includes("md:grid-cols-2"));
    assert.ok(html.includes("lg:grid-cols-3"));
    assert.ok(html.includes("md:col-span-2"));
    assert.ok(html.includes("lg:row-span-2"));
    assert.ok(html.includes("Works with a Google account. The free plan is $0 a month."));
    assert.ok(html.includes("Create and edit pictures in the chat."));
    assert.ok(html.includes("Limited daily messages on the Free plan."));
    assert.ok(html.includes("Free, from $20"));
    assert.ok(html.includes("per month"));
    assert.equal(html.includes("Open Fixture Tool"), false);
    assert.ok(html.includes("$0/month"));
    assert.ok(html.includes("$20/month"));
    assert.ok(html.includes("ALT-AND-COMPARE"));
    assert.ok(html.indexOf("ALT-AND-COMPARE") < html.indexOf("API pricing"));
    assert.ok(html.indexOf("Pricing") < html.indexOf("ALT-AND-COMPARE"));

    // Guide link first, then alternatives, then the one-row disclosures.
    assert.equal(visible.includes("Quick facts"), false);
    assert.equal(html.includes("What changed"), false);
    assert.equal(html.includes("Show API pricing"), false);
    assert.equal(visible.includes("Flash $0.30 / 1M input"), false);
    assert.equal(visible.includes("Listed the paid rows"), false);
    assert.equal(visible.includes("model family body"), false);
    assert.equal(visible.includes("Updates"), false);

    // The heading sits inside the summary, so the row itself is the control.
    const api = detailsBlocks(html).find((block) => block.includes("Flash $0.30 / 1M input"));
    assert.ok(api);
    assert.match(api, /^<details(?![^>]*\bopen\b)/);
    assert.match(api, /<summary[\s\S]*API pricing[\s\S]*<\/summary>/);
    assert.equal(countOccurrences(html, "Listed the paid rows from the subscriptions page."), 1);
    const models = detailsBlocks(html).find((block) => block.includes("model family body"));
    assert.ok(models);
    assert.match(models, /^<details(?![^>]*\bopen\b)/);
    const updates = detailsBlocks(html).find((block) => block.includes(">Updates<"));
    assert.ok(updates);
    assert.match(updates, /^<details(?![^>]*\bopen\b)/);
    assert.ok(updates.includes("Listed the paid rows from the subscriptions page."));
    assert.ok(html.includes("(updated)"));
  });

  it("shows three plan cards and tucks the rest, with the plans note, behind a disclosure", () => {
    const plans = ["Free", "Plus", "Pro", "Ultra", "Enterprise"].map((name, i) => ({
      name,
      price: "$" + i * 10,
      period: "month",
      limits: "",
    }));
    const plansFact = { ...validExampleFacts.plans, note: "Research note about Enterprise." };
    const html = renderToStaticMarkup(h(PlatformPlanCards, { plans, plansFact }));
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    for (const name of ["Free", "Plus", "Pro"]) assert.ok(visible.includes(">" + name + "<"), name);
    for (const name of ["Ultra", "Enterprise"]) {
      assert.equal(visible.includes(">" + name + "<"), false, name);
      assert.ok(html.includes(">" + name + "<"), name);
    }
    assert.ok(html.includes("more"));
    assert.equal(visible.includes("Research note about Enterprise."), false);
    assert.ok(html.includes("Research note about Enterprise."));

    const few = renderToStaticMarkup(h(PlatformPlanCards, { plans: plans.slice(0, 3), plansFact }));
    assert.equal(few.includes("<details"), false);
    assert.ok(few.includes("Research note about Enterprise."));
  });

  it("shows the guide's how-it-works and privacy summary above pricing, as plain text", () => {
    const view = overlayPlatformWithFacts(basePlatform, redesignFacts);
    const props = {
      platform: { ...view, name: "Fixture Tool" },
      facts: redesignFacts,
      hasModelFamily: false,
      gettingStartedHref: "/platform/fixture-tool/guide",
    };
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        ...props,
        howItWorks: "You open it and **ask** in plain language.",
        privacySummary: "Some chats are read by human reviewers.",
      }),
    );
    assert.ok(html.includes("How it works"));
    assert.ok(html.includes("You open it and ask in plain language."));
    assert.ok(html.includes("Privacy: Medium"));
    assert.ok(html.includes("Some chats are read by human reviewers."));
    assert.ok(html.indexOf("Privacy: Medium") < html.indexOf("$20/month"));

    const without = renderToStaticMarkup(h(PlatformToolOverview, props));
    assert.equal(without.includes("How it works"), false);
    assert.equal(without.includes("Privacy: Medium"), false);
  });

  it("gives every tool the new overview by default, with or without a fact file", () => {
    const view = overlayPlatformWithFacts(basePlatform, baseExampleFacts);
    const withFacts = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...view, name: "Fixture Tool" },
        facts: baseExampleFacts,
        hasModelFamily: false,
      }),
    );
    assert.equal(withFacts.includes("<table"), false);
    assert.ok(withFacts.includes("Starting price"));
    assert.ok(withFacts.includes(">Verdict<"));
    assert.ok(withFacts.includes("The Launchpad take"));

    const noFacts = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...overlayPlatformWithFacts(basePlatform, undefined), name: "Fixture Tool" },
        facts: undefined,
        hasModelFamily: false,
      }),
    );
    assert.equal(noFacts.includes("<table"), false);
    assert.ok(noFacts.includes(">What it is<"));
    assert.equal(noFacts.includes(">Verdict<"), false);
    assert.equal(noFacts.includes("The Launchpad take"), false);
    assert.ok(noFacts.includes("db description leftover"));
    assert.ok(noFacts.includes("Common uses"));
    assert.ok(noFacts.includes("Research notes") || noFacts.includes("research notes"));
  });

  it("folds a long catalog description behind the short line when there is no verdict", () => {
    const long = Array.from({ length: 80 }, (_, i) => `word${i}`).join(" ");
    const platform = {
      ...overlayPlatformWithFacts({ ...basePlatform, description: long }, undefined),
      name: "Fixture Tool",
    };
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, { platform, facts: undefined, hasModelFamily: false }),
    );
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    assert.ok(visible.includes("db primary use"));
    assert.equal(visible.includes("word79"), false);
    assert.ok(html.includes("Read the full description"));
    assert.ok(html.includes("word79"));
  });

  it("renders every Gemini Best for audience with no clamp", () => {
    const audiences = [
      "Google Workspace users",
      "students",
      "researchers",
      "general consumers",
      "Android users",
    ];
    const view = overlayPlatformWithFacts(
      { ...basePlatform, idealUserTypes: audiences },
      redesignFacts,
    );
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...view, name: "Gemini", idealUserTypes: audiences },
        facts: redesignFacts,
        hasModelFamily: false,
      }),
    );
    for (const audience of audiences) {
      assert.ok(html.includes(audience), audience);
    }
    assert.equal(html.includes("line-clamp"), false);
  });
});

describe("overview fallbacks from the PR 214 review", () => {
  it("leads with the description's opening sentences and stops before dated notes", () => {
    assert.equal(
      descriptionLead("Multi-provider LLM router. Official pricing: $5 a month. Note (2026-11-05): changed."),
      "Multi-provider LLM router.",
    );
    assert.equal(
      descriptionLead("A design tool for teams. It runs in the browser. It also has apps."),
      "A design tool for teams. It runs in the browser.",
    );
    // Nothing but notes: lead with the first note's opening sentence.
    assert.equal(
      descriptionLead("Note (2026-12-04): a post dated 2026-11-30 says a model was released. More detail here. Note (2026-12-07): later news."),
      "A post dated Nov 30, 2026 says a model was released.",
    );
    assert.equal(descriptionLead("Note (2026-12-04): The plan now costs $8 a month. It has more."), "");
    assert.equal(descriptionLead(`Note (2026-12-04): ${"Word ".repeat(61).trim()}.`), "");
    assert.equal(descriptionLead(null), "");
  });

  it("leads a note-only description with the first sentence of the note and keeps the note folded", () => {
    const platform = {
      ...overlayPlatformWithFacts(
        { ...basePlatform, description: "Note (2026-12-04): a model was released in December." },
        undefined,
      ),
      name: "Fixture Tool",
    };
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, { platform, facts: undefined, hasModelFamily: false }),
    );
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    // The note's own sentence leads, without its "Note (date):" label.
    assert.ok(visible.includes("A model was released in December."));
    assert.equal(visible.includes("Note (2026-12-04)"), false);
    assert.equal(visible.includes("db primary use"), false);
    assert.ok(html.includes("Note (2026-12-04): a model was released"));
  });

  it("falls back to the label when a note-only description opens on a price", () => {
    const platform = {
      ...overlayPlatformWithFacts(
        { ...basePlatform, description: "Note (2026-12-04): The plan now costs $8 a month." },
        undefined,
      ),
      name: "Fixture Tool",
    };
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, { platform, facts: undefined, hasModelFamily: false }),
    );
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    assert.ok(visible.includes("db primary use"));
    assert.equal(visible.includes("costs $8"), false);
  });

  it("shows a long description's first sentences rather than the label line", () => {
    const filler = Array.from({ length: 70 }, (_, i) => `word${i}`).join(" ");
    const platform = {
      ...overlayPlatformWithFacts(
        { ...basePlatform, description: `Fixture Tool is a writing assistant. More ${filler}.` },
        undefined,
      ),
      name: "Fixture Tool",
    };
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, { platform, facts: undefined, hasModelFamily: false }),
    );
    const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
    assert.ok(visible.includes("Fixture Tool is a writing assistant."));
    assert.equal(visible.includes("word69"), false);
    assert.ok(html.includes("word69"));
  });

  it("keeps Alternatives and Compare on a shut-down tool and Common uses beside a verdict", () => {
    const retiredFacts = { ...baseExampleFacts, lifecycle: "discontinued" as const };
    const retired = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...overlayPlatformWithFacts(basePlatform, retiredFacts), name: "Fixture Tool" },
        facts: retiredFacts,
        hasModelFamily: false,
        afterPlanCards: h("p", null, "ALT-AND-COMPARE"),
      }),
    );
    assert.ok(retired.includes("ALT-AND-COMPARE"));
    assert.equal(retired.includes("Starting price"), false);

    const live = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...overlayPlatformWithFacts(basePlatform, baseExampleFacts), name: "Fixture Tool" },
        facts: baseExampleFacts,
        hasModelFamily: false,
        afterPlanCards: h("p", null, "ALT-AND-COMPARE"),
      }),
    );
    assert.ok(live.includes(">Verdict<"));
    assert.ok(live.includes("Common uses"));
    assert.equal(live.split("ALT-AND-COMPARE").length, 2);
  });
});

describe("shared layout finish", () => {
  it("shows the plan advice under the plan cards and friendly dates", () => {
    const html = renderToStaticMarkup(
      h(PlatformToolOverview, {
        platform: { ...overlayPlatformWithFacts(basePlatform, baseExampleFacts), name: "Fixture Tool" },
        facts: baseExampleFacts,
        hasModelFamily: false,
        planAdvice: "Start on the **free** plan.",
      }),
    );
    assert.ok(html.includes("Which plan?"));
    assert.ok(html.includes("Start on the free plan."));
    assert.match(html, /Prices checked <time dateTime="\d{4}-\d{2}-\d{2}">[A-Z][a-z]{2} \d{1,2}, \d{4}<\/time>/);
  });
});
