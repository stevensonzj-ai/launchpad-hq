import { FactCite } from "@/components/platforms/fact-cite";
import { PricesChecked } from "@/components/platforms/prices-checked";
import { UpdatedAsterisk } from "@/components/platforms/updated-asterisk";
import type { DisplayPlan } from "@/lib/platform-display";
import type { Fact, ToolPlan } from "@/data/facts/types";

type PlatformPlanCardsProps = {
  plans: DisplayPlan[];
  plansFact?: Fact<ToolPlan[]>;
  /** From `pricesCheckedAt`; omitted when unknown. */
  checkedAt?: string | null;
  /** Editorial line on which plan to start with. */
  advice?: string;
  updated?: boolean;
};

/** Plan cards shown before the "more plans" disclosure. */
export const VISIBLE_PLAN_CARDS = 3;

function PlanGrid({ plans }: { plans: DisplayPlan[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {plans.map((plan) => {
        const price = plan.period ? `${plan.price}/${plan.period}` : plan.price;
        return (
          <li
            key={`${plan.name}-${price}`}
            className="flex min-w-0 flex-col rounded-xl border border-gray-800 bg-gray-950/40 p-4"
          >
            <h3 className="text-base font-semibold text-white">{plan.name}</h3>
            <p className="mt-1 text-lg font-medium text-amber-50">{price}</p>
            {plan.limits.trim() ? (
              <p className="mt-2 text-sm leading-relaxed text-gray-300">{plan.limits}</p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/** Side-by-side plan cards. Stacks to one column on a narrow screen. */
export function PlatformPlanCards({ plans, plansFact, checkedAt, updated, advice }: PlatformPlanCardsProps) {
  if (plans.length === 0) return null;
  // The first cards are the plans a beginner chooses between. Higher and
  // business tiers, and the research note about them, open on request.
  const shown = plans.length > VISIBLE_PLAN_CARDS ? plans.slice(0, VISIBLE_PLAN_CARDS) : plans;
  const more = plans.slice(shown.length);
  const note = plansFact?.note ? <p className="mt-4 text-sm text-gray-400">{plansFact.note}</p> : null;

  return (
    <section className="lp-overview-panel min-w-0">
      <div className="mb-4 flex items-center gap-1">
        <h2 className="text-lg font-semibold text-white">
          Pricing
          <UpdatedAsterisk show={Boolean(updated)} />
        </h2>
        <FactCite fact={plansFact} />
      </div>
      <PlanGrid plans={shown} />
      {more.length > 0 ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-medium text-orange-300">
            Show {more.length} more {more.length === 1 ? "plan" : "plans"}
          </summary>
          <div className="mt-3">
            <PlanGrid plans={more} />
            {note}
          </div>
        </details>
      ) : (
        note
      )}
      {advice ? (
        <p className="mt-4 max-w-[80ch] text-sm leading-relaxed text-gray-100">
          <span className="font-semibold text-amber-200">Which plan? </span>
          {advice}
        </p>
      ) : null}
      <PricesChecked date={checkedAt} />
    </section>
  );
}
