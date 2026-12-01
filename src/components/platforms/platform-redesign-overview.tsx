import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Coins, Gift, Scale, Target } from "lucide-react";
import { FactCite } from "@/components/platforms/fact-cite";
import { PlatformMobileSection } from "@/components/platforms/platform-mobile-section";
import { PlatformOverviewSections } from "@/components/platforms/platform-overview-sections";
import { PlatformPlanCards } from "@/components/platforms/platform-plan-cards";
import { PlatformQuickFacts } from "@/components/platforms/platform-quick-facts";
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
  facts: ToolFacts;
  hasModelFamily: boolean;
  modelsSection?: ReactNode;
  gettingStartedHref?: string;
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

function CollapsedBlock({
  title,
  children,
  cite,
  updated,
}: {
  title: string;
  children: ReactNode;
  cite?: ToolFacts["apiPricing"];
  updated?: boolean;
}) {
  return (
    <section className="lp-overview-panel">
      <div className="flex items-center gap-1">
        <h2 className="text-lg font-semibold text-white">
          {title}
          <UpdatedAsterisk show={Boolean(updated)} />
        </h2>
        <FactCite fact={cite} />
      </div>
      <details className="mt-2">
        <summary className="cursor-pointer text-sm font-medium text-orange-300">Show {title}</summary>
        <div className="mt-3">{children}</div>
      </details>
    </section>
  );
}

/**
 * Gemini trial layout. Classic pages never render this. Order: short verdict,
 * full-width decision strip, plan cards, then alternatives/compare, then the
 * long sections collapsed.
 */
export function PlatformRedesignOverview({
  platform,
  facts,
  hasModelFamily,
  modelsSection,
  gettingStartedHref,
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
  const summary = stripInlineCitations(facts.verdict?.value ?? platform.description ?? "");
  const verdict =
    summary ||
    `We're still expanding this ${platform.name} profile—check the official site for the latest capabilities.`;
  const bestForAudiencesList = bestForAudiences(platform.idealUserTypes, platform.primaryUse);
  const bestForChips = bestForAudiencesList.length > 1;
  const showModelsInTechnical = Boolean(facts.models) && !hasModelFamily;
  const usageLimitsFact = publishedUsageLimits(facts);
  const retired = facts.lifecycle === "discontinued";
  const priceParts = splitStartingPrice(startingPriceLabel(plans));
  const freeItems = (facts.freeTierItems ?? []).map((item) => item.trim()).filter(Boolean);
  const pros = facts.pros ?? [];
  const cons = facts.cons ?? [];
  const changelog = facts.changelog ?? [];

  return (
    <div className="space-y-7">
      {facts.status ? (
        <PlatformStatusNotice
          platformName={platform.name}
          lifecycle={facts.lifecycle}
          status={facts.status}
        />
      ) : null}
      {facts.lifecycle === "discontinued" && !facts.status && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
          This tool is marked discontinued. Confirm current availability on the official site before signing up.
        </div>
      )}
      {facts.lifecycle === "beta" && (
        <div className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-3 text-sm text-sky-100">
          This tool is in beta. Features and pricing may change.
        </div>
      )}

      <section className="relative isolate overflow-hidden rounded-2xl border border-amber-200/25 bg-gradient-to-br from-amber-100/10 via-gray-900/70 to-gray-950 p-6 sm:p-8">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-200">
          The Launchpad take
        </p>
        <div className="mb-4 flex items-center gap-2 text-amber-300">
          <Scale className="h-5 w-5" aria-hidden />
          <h2 className="text-2xl font-semibold tracking-tight text-amber-50">Verdict</h2>
          <FactCite fact={facts.verdict} />
        </div>
        <p className="max-w-[70ch] text-base leading-relaxed text-gray-100 sm:text-lg">{verdict}</p>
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
                  <FactCite fact={facts.freeTier} detail={freeSummary} />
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
              <p className="sr-only">{freeSummary}</p>
            </article>
            <div className="grid grid-cols-1 items-stretch gap-4 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:row-span-2 lg:grid-cols-1 lg:grid-rows-2">
            <article className="flex h-full flex-col rounded-2xl border border-gray-800 bg-gray-900/60 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Coins className="h-5 w-5 shrink-0 text-orange-300" aria-hidden />
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                  Starting price
                  <UpdatedAsterisk show={factMarkedUpdated(facts, "plans")} />
                  <FactCite fact={facts.plans} />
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

          <PlatformPlanCards
            plans={plans}
            plansFact={facts.plans}
            checkedAt={pricesCheckedAt(facts, [platform.currentPricing, platform.usageLimits])}
            updated={factMarkedUpdated(facts, "plans")}
          />

          {afterPlanCards}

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

          {facts.apiPricing ? (
            <CollapsedBlock
              title="API pricing"
              cite={facts.apiPricing}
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

          {changelog.length > 0 ? (
            <CollapsedBlock title="What changed">
              <ul className="space-y-2 text-sm text-gray-300">
                {changelog.map((entry) => (
                  <li key={`${entry.date}-${entry.field}-${entry.summary}`}>
                    <span className="text-gray-500">{entry.date}</span>
                    {" · "}
                    <span className="text-gray-400">{entry.field}</span>
                    {" — "}
                    {entry.summary}
                  </li>
                ))}
              </ul>
            </CollapsedBlock>
          ) : null}

          <PlatformQuickFacts
            items={[
              {
                label: "Platforms",
                value: platform.platformType.join(", "),
                fact: facts.platforms,
                note: facts.platforms?.note,
              },
              {
                label: "Company",
                value: platform.company ?? "",
                fact: facts.company,
              },
            ]}
          />

          <PlatformOverviewSections platform={platform} />

          {facts.features?.value.length ? (
            <section className="lp-overview-panel">
              <div className="mb-2 flex items-center gap-1">
                <h2 className="text-lg font-semibold text-white">{facts.features.label ?? "Features"}</h2>
                <FactCite fact={facts.features} />
              </div>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-200">
                {facts.features.value.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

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
            appsFact={facts.apps}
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
            privacyFact={facts.privacy}
            modelsRow={
              showModelsInTechnical && facts.models
                ? {
                    label: facts.models.label ?? "Models",
                    value: facts.models.value.join(", "),
                    fact: facts.models,
                    showNote: facts.slug === "meta-ai",
                  }
                : undefined
            }
          />
        </>
      )}

      <PlatformSources sources={sources} notes={notes} />

      {changelog.length > 0 ? (
        <details className="text-sm text-gray-400">
          <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wide text-gray-500">
            Updates
          </summary>
          <ul className="mt-2 space-y-1">
            {changelog.map((entry) => (
              <li key={`updates-${entry.date}-${entry.field}-${entry.summary}`}>
                <span className="text-gray-500">{entry.date}</span>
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
