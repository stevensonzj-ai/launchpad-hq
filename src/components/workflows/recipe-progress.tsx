"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { Check } from "lucide-react";

/**
 * Tick-off state for one recipe. Kept in this browser only (localStorage),
 * so it needs no account and nothing is sent to the server.
 */
const CHANGE_EVENT = "lp-recipe-progress";

function storageKey(slug: string) {
  return `lp:recipe-progress:${slug}`;
}

function readRaw(slug: string): string {
  try {
    return window.localStorage.getItem(storageKey(slug)) ?? "";
  } catch {
    return "";
  }
}

function writeRaw(slug: string, value: string) {
  try {
    if (value) window.localStorage.setItem(storageKey(slug), value);
    else window.localStorage.removeItem(storageKey(slug));
  } catch {
    // Private mode or storage turned off: ticks last until the page closes.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

export function parseDone(raw: string, total: number): number[] {
  return [
    ...new Set(
      raw
        .split(",")
        .map((part) => Number.parseInt(part, 10))
        .filter((n) => Number.isInteger(n) && n >= 1 && n <= total),
    ),
  ].sort((a, b) => a - b);
}

type Progress = {
  done: number[];
  total: number;
  toggle: (order: number) => void;
  reset: () => void;
};

const ProgressContext = createContext<Progress | null>(null);

export function RecipeProgress({ slug, total, children }: { slug: string; total: number; children: ReactNode }) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(slug),
    () => "",
  );
  const done = useMemo(() => parseDone(raw, total), [raw, total]);
  const toggle = useCallback(
    (order: number) => {
      const current = parseDone(readRaw(slug), total);
      const next = current.includes(order) ? current.filter((n) => n !== order) : [...current, order];
      writeRaw(slug, next.sort((a, b) => a - b).join(","));
    },
    [slug, total],
  );
  const reset = useCallback(() => writeRaw(slug, ""), [slug]);
  const value = useMemo(() => ({ done, total, toggle, reset }), [done, total, toggle, reset]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function RecipeStepTick({ order, label }: { order: number; label: string }) {
  const progress = useContext(ProgressContext);
  if (!progress) return null;
  const checked = progress.done.includes(order);
  return (
    <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm text-gray-300">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => progress.toggle(order)}
        className="peer sr-only"
        aria-label={`Mark step ${order} done: ${label}`}
      />
      <span
        aria-hidden
        className={`flex h-5 w-5 items-center justify-center rounded border peer-focus-visible:ring-2 peer-focus-visible:ring-orange-400 ${
          checked ? "border-green-500/60 bg-green-500/15 text-green-400" : "border-gray-600 bg-gray-950"
        }`}
      >
        {checked ? <Check className="h-3.5 w-3.5" /> : null}
      </span>
      {checked ? "Done" : "Mark this step done"}
    </label>
  );
}

export function RecipeProgressSummary() {
  const progress = useContext(ProgressContext);
  if (!progress) return null;
  const count = progress.done.length;
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-400" aria-live="polite">
      <span>
        {count === progress.total
          ? `All ${progress.total} steps done.`
          : `${count} of ${progress.total} steps done.`}{" "}
        Your ticks are saved in this browser only.
      </span>
      {count > 0 ? (
        <button
          type="button"
          onClick={progress.reset}
          className="min-h-11 text-orange-400 hover:text-orange-300 hover:underline"
        >
          Start over
        </button>
      ) : null}
    </p>
  );
}
