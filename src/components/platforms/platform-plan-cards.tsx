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
  updated?: boolean;
};

/** Side-by-side plan cards. Stacks to one column on a narrow screen. */
export function PlatformPlanCards({ plans, plansFact, checkedAt, updated }: PlatformPlanCardsProps) {
  if (plans.length === 0) return null;

  return (
    <section className="lp-overview-panel min-w-0">
      <div className="mb-4 flex items-center gap-1">
        <h2 className="text-lg font-semibold text-white">
          Pricing
          <UpdatedAsterisk show={Boolean(updated)} />
        </h2>
        <FactCite fact={plansFact} />
      </div>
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
      {plansFact?.note ? <p className="mt-4 text-sm text-gray-400">{plansFact.note}</p> : null}
      <PricesChecked date={checkedAt} />
    </section>
  );
}
