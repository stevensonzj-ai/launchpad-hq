import { Info } from "lucide-react";
import { factCiteTitle } from "@/lib/platform-display";
import type { Fact } from "@/data/facts/types";

export function FactCite({
  fact,
  detail,
}: {
  fact?: Pick<Fact<unknown>, "sourceUrl" | "checkedAt" | "status"> | null;
  /** Extra tooltip text. Callers that omit it keep the source and date only. */
  detail?: string;
}) {
  if (!fact?.sourceUrl && !fact?.checkedAt) return null;
  const extra = detail?.trim();
  const title = extra ? `${factCiteTitle(fact)}\n${extra}` : factCiteTitle(fact);
  return (
    <span
      title={title}
      aria-label={title.replace(/\n/g, ". ")}
      className="ml-1 inline-flex align-middle text-gray-500"
    >
      <Info className="h-3.5 w-3.5" aria-hidden />
    </span>
  );
}
