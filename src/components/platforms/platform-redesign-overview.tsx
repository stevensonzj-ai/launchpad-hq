import { formatVerifiedDate } from "@/lib/model-facts";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronDown, Coins, Gift, Info, Scale, Shield, Target } from "lucide-react";
import { FactCite } from "@/components/platforms/fact-cite";
import { PlatformMobileSection } from "@/components/platforms/platform-mobile-section";
import { PlatformOverviewSections } from "@/components/platforms/platform-overview-sections";
import { PlatformPlanCards } from "@/components/platforms/platform-plan-cards";
import { PlatformSources } from "@/components/platforms/platform-sources";
import { PlatformStatusNotice } from "@/components/platforms/platform-status-notice";
import { PlatformTechnicalDetails } from "@/components/platforms/platform-technical-details";
import { PlatformUsageLimits } from "@/components/platforms/platform-usage-limits";
import { UpdatedAsterisk } from "@/components/platforms/updated-asterisk";
import {
  factMarkedUpdated,
  updatesLine,
  type ToolFacts,
} from "@/data/facts/types";
import { publishedUsageLimits } from "@/data/facts/walk";
import {
  applyUsageLimitsToFreePlan,
  collectDisplaySources,
  freeTierSummary,
  plansFromFactsOrProse,
  startingPriceLabel,
  stripInlineCitations,
} from "@/lib/platform-display";
import { pricesCheckedAt } from "@/lib/public-data/pricing";
import type { ToolOverviewPlatform } from "@/components/platforms/platform-tool-overview";

type PlatformRedesignOverviewProps = {
  platform: ToolOverviewPlatform;
  /** Absent for a tool with no fact file yet. */
  facts: ToolFacts | undefined;
  hasModelFamily: boolean;
  modelsSection?: ReactNode;
  gettingStartedHref?: string;
  /** The guide's plain "how it works" paragraph, shown under the verdict. */
  howItWorks?: string;
  /** The guide's short privacy summary, shown above pricing. */
  privacySummary?: string;
  /** The guide's line on which plan to start with. */
  planAdvice?: string;
  /** Alternatives and Compare, rendered after the plan cards. */
  afterPlanCards?: ReactNode;
};

/**
 * Audiences for the Best for card. A comma-separated list becomes one chip
 * each. A single phrase is returned whole so nothing is cut off.
 */
export function bestForAudiences(idealUserTypes: string[], primaryUse: string | null): string[] {
  const types = idealUserTypes.map((item) => item.trim()).filter(Boolean);
  const source = types.length > 0 ? types.join(", ") : (primaryUse?.trim() ?? "");
  if (!source) return [];
  if (source.includes(",")) {
    return source.split(",").map((part) => part.trim()).filter(Boolean);
  }
  return [source];
}

/** Same starting-price string as the classic page, with the period split out for the card. */
export function splitStartingPrice(label: string): { amount: string; period: string | null } {
  const seat = label.match(/^(.*)\/seat\/month$/);
  if (seat) return { amount: seat[1], period: "per seat / month" };
  const month = label.match(/^(.*)\/month$/);
  if (month) return { amount: month[1], period: "per month" };
  const year = label.match(/^(.*)\/year$/);
  if (year) return { amount: year[1], period: "per year" };
  return { amount: label, period: null };
}

/** Longest catalog description shown whole in the "What it is" box. */
export const WHAT_IT_IS_WORD_CAP = 60;

function wordCount(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Most words the lead of a long description may run to. */
export const LEAD_WORD_CAP = 45;

/** Start of a dated research note appended to a catalog description. */
const DATED_NOTE_RE = /\bNote\s*\((?:as of\s*)?\d{4}-\d{2}-\d{2}\)\s*[:.]?/;

/**
 * The opening sentence or two of a catalog description, for the "What it is"
 * box. Dated "Note (date):" entries are research notes, so the lead stops
 * before the first one. A second sentence is added only when it is prose (no
 * pricing) and the pair stays short. A description made only of notes leads
 * with the first note's opening sentence instead (see noteLead).
 */
export function descriptionLead(rawDescription: string | null): string {
  const beforeNotes = (rawDescription ?? "").split(DATED_NOTE_RE)[0] ?? "";
  const text = stripInlineCitations(beforeNotes).replace(/\s+/g, " ").trim();
  if (!text) return noteLead(rawDescription ?? "");
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/);
  const first = sentences[0];
  const second = sentences[1];
  if (
    second &&
    !/[$€£]|\bpricing\b/i.test(second) &&
    wordCount(first) + wordCount(second) <= LEAD_WORD_CAP
  ) {
    return `${first} ${second}`;
  }
  return first;
}

/**
 * For a description that is nothing but dated notes: the first sentence of the
 * first note, without its "Note (date):" label and with dates written out.
 * Returns "" when that sentence carries a price or runs past the box's cap, so
 * the caller falls back to the short label.
 */
function noteLead(rawDescription: string): string {
  const firstNote = rawDescription.split(new RegExp(DATED_NOTE_RE.source, "g"))[1] ?? "";
  const text = stripInlineCitations(firstNote).replace(/\s+/g, " ").trim();
  const first = text.split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/)[0] ?? "";
  if (!first || /[$€£]|\bpricing\b/i.test(first) || wordCount(first) > WHAT_IT_IS_WORD_CAP) return "";
  const sentence = first.replace(/\b\d{4}-\d{2}-\d{2}\b/g, (date) => formatVerifiedDate(date));
  return sentence.charAt(0).toUpperCase() + sentence.slice(1);
}

/** The catalog's semicolon-separated use cases, one entry each. */
export function splitUses(primaryUseCases: string | null): string[] {
  return stripInlineCitations(primaryUseCases ?? "")
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean);
}

function CollapsedBlock({
  title,
  children,
  cite,
  updated,
}: {
  title: string;
  children: ReactNode;
  cite?: Parameters<typeof FactCite>[0]["fact"];
  updated?: boolean;
}) {
  // One clickable row per section: the heading is the control.
  return (
    <details className="group border-t border-amber-100/15 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-1">
          <h2 className="text-lg font-semibold tracking-tight text-white">
            {title}
            <UpdatedAsterisk show={Boolean(updated)} />
          </h2>
          <FactCite fact={cite} />
        </span>
        <ChevronDown
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-orange-300 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

/**
 * The overview for every tool (first built for Gemini). Only fact files
 * that set `overviewLayout: "classic"` skip it. Order: short verdict,
 * full-width decision strip, plan cards, the guide link, alternatives/compare,
 * then the long sections as one-row disclosures. The changelog shows once, as
 * Updates at the bottom.
 */
export function PlatformRedesignOverview({
  platform,
  facts,
  hasModelFamily,
  modelsSection,
  gettingStartedHref,
  howItWorks,
  privacySummary,
  planAdvice,
  afterPlanCards,
}: PlatformRedesignOverviewProps) {
  const plans = applyUsageLimitsToFreePlan(
    plansFromFactsOrProse(facts, platform.currentPricing, platform.costTier),
    platform.usageLimits,
  );
  const freeSummary = freeTierSummary(facts, platform.freeTierFeatures);
  const { sources, notes } = collectDisplaySources(facts, [
    platform.description,
    platform.currentPricing,
    platform.freeTierFeatures,
    platform.usageLimits,
    platform.primaryUse,
  ]);
  // A written verdict is an editorial fact. Without one the box says what the
  // tool is: a short description whole, otherwise its opening sentences with
  // the rest folded. Dated notes never lead.
  const verdictText = stripInlineCitations(facts?.verdict?.value ?? "").trim();
  const hasVerdict = verdictText.length > 0;
  const description = stripInlineCitations(platform.description ?? "").trim();
  const shortLine = stripInlineCitations(platform.primaryUse ?? "").trim();
  const lead = descriptionLead(platform.description);
  const leadFits = lead.length > 0 && wordCount(lead) <= WHAT_IT_IS_WORD_CAP;
  const descriptionFits =
    description.length > 0 &&
    !DATED_NOTE_RE.test(platform.description ?? "") &&
    wordCount(description) <= WHAT_IT_IS_WORD_CAP;
  const whatItIs = descriptionFits ? description : leadFits ? lead : shortLine || lead || description;
  const foldedDescription = !hasVerdict && description && whatItIs !== description ? description : "";
  const verdict =
    (hasVerdict ? verdictText : whatItIs) ||
    `We're still expanding this ${platform.name} profile—check the official site for the latest capabilities.`;
  const commonUses = splitUses(platform.primaryUseCases);
  const bestForAudiencesList = bestForAudiences(platform.idealUserTypes, platform.primaryUse);
  const bestForChips = bestForAudiencesList.length > 1;
  const showModelsInTechnical = Boolean(facts?.models) && !hasModelFamily;
  const usageLimitsFact = publishedUsageLimits(facts);
  const retired = facts?.lifecycle === "discontinued";
  const priceParts = splitStartingPrice(startingPriceLabel(plans));
  const freeItems = (facts?.freeTierItems ?? []).map((item) => item.trim()).filter(Boolean);
  const pros = facts?.pros ?? [];
  const cons = facts?.cons ?? [];
  const changelog = facts?.changelog ?? [];
  // Guide prose marks emphasis with **; the overview shows it as plain text.
  const howItWorksText = howItWorks?.replace(/\*\*/g, "").trim() ?? "";
  const privacyNote = privacySummary?.replace(/\*\*/g, "").trim() ?? "";
  const privacyLabel =
    { HIGH: "High", MEDIUM: "Medium", LOW: "Low" }[platform.privacyLevel] ?? platform.privacyLevel;

  return (
    <div className="space-y-7">
      {facts?.status ? (
        <PlatformStatusNotice
          platformName={platform.name}
          lifecycle={facts?.lifecycle}
          status={facts?.status}
        />
      ) : null}
      {facts?.lifecycle === "discontinued" && !facts?.status && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
          This tool is marked discontinued. Confirm current availability on the official site before signing up.
        </div>
      )}
      {facts?.lifecycle === "beta" && (
        <div className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-3 text-sm text-sky-100">
          This tool is in beta. Features and pricing may change.
        </div>
      )}

      <section className="relative isolate overflow-hidden rounded-2xl border border-amber-200/25 bg-gradient-to-br from-amber-100/10 via-gray-900/70 to-gray-950 p-6 sm:p-8">
        {hasVerdict ? (
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-200">
            The Launchpad take
          </p>
        ) : null}
        <div className="mb-4 flex items-center gap-2 text-amber-300">
          {hasVerdict ? <Scale className="h-5 w-5" aria-hidden /> : <Info className="h-5 w-5" aria-hidden />}
          <h2 className="text-2xl font-semibold tracking-tight text-amber-50">
            {hasVerdict ? "Verdict" : retired ? "What it did" : "What it is"}
          </h2>
          <FactCite fact={facts?.verdict} />
        </div>
        <p className="max-w-[70ch] text-base leading-relaxed text-gray-100 sm:text-lg">{verdict}</p>
        {foldedDescription ? (
          <details className="mt-3 max-w-[70ch]">
            <summary className="cursor-pointer text-sm font-medium text-orange-300">
              Read the full description
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{foldedDescription}</p>
          </details>
        ) : null}
        {howItWorksText ? (
          <div className="mt-5 max-w-[70ch]">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-amber-200">How it works</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-200">{howItWorksText}</p>
          </div>
        ) : null}
        {pros.length > 0 || cons.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {pros.length > 0 ? (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-amber-200">Good for</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-100">
                  {pros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {cons.length > 0 ? (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Not ideal for
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-300">
                  {cons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
        {commonUses.length > 0 ? (
          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-amber-200">Common uses</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {commonUses.map((use) => (
                <li
                  key={use}
                  className="rounded-full border border-amber-200/25 bg-gray-950/70 px-3 py-1.5 text-sm text-gray-100"
                >
                  {use}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {retired ? null : (
        <>
          <section aria-label="Decide" className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-2xl border border-gray-800 bg-gray-900/60 p-5 sm:p-6 md:col-span-2 lg:row-span-2">
              <div className="mb-4 flex items-center gap-2">
                <Gift className="h-5 w-5 shrink-0 text-amber-300" aria-hidden />
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                  Free tier
                  <UpdatedAsterisk show={factMarkedUpdated(facts, "freeTier")} />
                  <FactCite fact={facts?.freeTier} detail={freeSummary} />
                </p>
              </div>
              {freeItems.length > 0 ? (
                <ul className="grid grid-cols-1 gap-x-6 gap-y-3 lg:grid-cols-2">
                  {freeItems.map((item) => (
                    <li key={item} className="flex gap-2.5 text-base font-medium leading-relaxed text-white">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xl font-semibold leading-snug text-white sm:text-2xl">{freeSummary}</p>
              )}
              {freeItems.length > 0 ? <p className="sr-only">{freeSummary}</p> : null}
            </article>
            <div className="grid grid-cols-1 items-stretch gap-4 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:row-span-2 lg:grid-cols-1 lg:grid-rows-2">
            <article className="flex h-full flex-col rounded-2xl border border-gray-800 bg-gray-900/60 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Coins className="h-5 w-5 shrink-0 text-orange-300" aria-hidden />
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                  Starting price
                  <UpdatedAsterisk show={factMarkedUpdated(facts, "plans")} />
                  <FactCite fact={facts?.plans} />
                </p>
              </div>
              <p className="text-2xl font-semibold text-white">{priceParts.amount}</p>
              {priceParts.period ? <p className="mt-1 text-sm text-gray-400">{priceParts.period}</p> : null}
            </article>
            <article className="flex h-full flex-col rounded-2xl border border-gray-800 bg-gray-900/60 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 shrink-0 text-amber-200" aria-hidden />
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">Best for</p>
              </div>
              {bestForChips ? (
                <ul className="flex flex-wrap gap-2">
                  {bestForAudiencesList.map((audience) => (
                    <li
                      key={audience}
                      className="rounded-full border border-amber-200/25 bg-gray-950/70 px-3 py-1.5 text-sm font-medium text-white"
                    >
                      {audience}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {bestForAudiencesList[0] || "Not listed"}
                </p>
              )}
            </article>
            </div>
          </section>

          {privacyNote ? (
            <section
              aria-label="Privacy"
              className="flex gap-3 rounded-2xl border border-gray-800 bg-gray-900/60 p-5 sm:p-6"
            >
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                  Privacy: {privacyLabel}
                </p>
                <p className="mt-2 max-w-[80ch] text-sm leading-relaxed text-gray-100">{privacyNote}</p>
                {gettingStartedHref ? (
                  <Link
                    href={gettingStartedHref}
                    className="mt-2 inline-block text-sm font-medium text-orange-300 hover:text-orange-200"
                  >
                    More on privacy in the getting-started guide
                  </Link>
                ) : null}
              </div>
            </section>
          ) : null}

          <PlatformPlanCards
            plans={plans}
            plansFact={facts?.plans}
            checkedAt={pricesCheckedAt(facts, [platform.currentPricing, platform.usageLimits])}
            updated={factMarkedUpdated(facts, "plans")}
            advice={planAdvice?.replace(/\*\*/g, "").trim() || undefined}
          />

          {gettingStartedHref ? (
            <Link
              href={gettingStartedHref}
              className="group flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-200/20 bg-gradient-to-r from-amber-100/[0.07] to-transparent px-5 py-4 text-sm text-amber-50 transition-colors hover:border-amber-300/50"
            >
              <span className="flex items-center gap-3">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-amber-300" />
                <span>
                  Ready to try {platform.name}?{" "}
                  <span className="text-gray-400">Start with the getting-started guide.</span>
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 text-amber-300 transition-transform group-hover:translate-x-1"
              />
            </Link>
          ) : null}

          {afterPlanCards}

          <div>
          {facts?.apiPricing ? (
            <CollapsedBlock
              title="API pricing"
              cite={facts?.apiPricing}
              updated={factMarkedUpdated(facts, "apiPricing")}
            >
              <p className="text-sm leading-relaxed text-gray-200">{facts.apiPricing.value}</p>
              {facts.apiPricing.note ? (
                <p className="mt-2 text-sm text-gray-400">{facts.apiPricing.note}</p>
              ) : null}
            </CollapsedBlock>
          ) : null}

          {hasModelFamily && modelsSection ? (
            <CollapsedBlock title="Models">{modelsSection}</CollapsedBlock>
          ) : null}

          {facts?.features?.value.length ? (
            <CollapsedBlock title={facts.features.label ?? "Features"} cite={facts?.features}>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-200">
                {facts.features.value.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CollapsedBlock>
          ) : null}
          </div>

          <PlatformOverviewSections platform={platform} />

          <PlatformUsageLimits fact={usageLimitsFact} />

          <PlatformMobileSection
            slug={platform.slug}
            name={platform.name}
            iosAppUrl={platform.iosAppUrl}
            androidAppUrl={platform.androidAppUrl}
            macosAppUrl={platform.macosAppUrl}
            windowsAppUrl={platform.windowsAppUrl}
            linuxAppUrl={platform.linuxAppUrl}
            mobileWebFriendly={platform.mobileWebFriendly}
            platformType={platform.platformType}
            appsFact={facts?.apps}
          />

          <PlatformTechnicalDetails
            difficultyLevel={platform.difficultyLevel}
            privacyLevel={platform.privacyLevel}
            timeToProductivity={platform.timeToProductivity}
            learningCurve={platform.learningCurve}
            offlineCapable={platform.offlineCapable}
            apiAvailable={platform.apiAvailable}
            languageSupport={platform.languageSupport}
            keyIntegrations={platform.keyIntegrations}
            upgradeTriggers={platform.upgradeTriggers}
            privacyFact={facts?.privacy}
            modelsRow={
              showModelsInTechnical && facts?.models
                ? {
                    label: facts?.models.label ?? "Models",
                    value: facts?.models.value.join(", "),
                    fact: facts?.models,
                    showNote: facts?.slug === "meta-ai",
                  }
                : undefined
            }
          />
        </>
      )}

      {/* A shut-down tool's page is mostly useful for where to go next. */}
      {retired ? afterPlanCards : null}

      <PlatformSources sources={sources} notes={notes} />

      {changelog.length > 0 ? (
        <details className="text-sm text-gray-400">
          <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wide text-gray-500">
            Updates
          </summary>
          <ul className="mt-2 space-y-1">
            {changelog.map((entry) => (
              <li key={`updates-${entry.date}-${entry.field}-${entry.summary}`}>
                <time dateTime={entry.date} className="text-gray-500">{formatVerifiedDate(entry.date)}</time>
                {" — "}
                {updatesLine(entry)}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}
