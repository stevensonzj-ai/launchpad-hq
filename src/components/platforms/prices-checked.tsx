import { formatVerifiedDate } from "@/lib/model-facts";

/** "Prices checked Dec 3, 2026" under a pricing section; nothing when the date is unknown. */
export function PricesChecked({ date }: { date: string | null | undefined }) {
  if (!date) return null;
  return (
    <p className="mt-3 text-xs text-gray-400">
      Prices checked <time dateTime={date}>{formatVerifiedDate(date)}</time>
    </p>
  );
}
