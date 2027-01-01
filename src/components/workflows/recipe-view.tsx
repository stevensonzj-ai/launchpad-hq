import Link from "next/link";
import { ArrowDown, ArrowRight, BadgeCheck, ExternalLink } from "lucide-react";
import type { PublicWorkflowRecipeT, PublicWorkflowT } from "@/lib/public-data/schema";
import type { RecipeCost } from "@/lib/public-data/content-view";
import { formatVerifiedDate } from "@/lib/model-facts";
import { CopyPromptButton } from "./copy-prompt-button";
import { RecipeProgress, RecipeProgressSummary, RecipeStepTick } from "./recipe-progress";

const CONNECTION_LABEL: Record<string, string> = {
  "copy-paste": "Copy and paste",
  file: "File",
  "built-in": "Built-in connection",
  automation: "Automation",
};

const SWAP_LABEL: Record<string, string> = {
  free: "Free choice",
  upgrade: "Stronger paid choice",
  private: "More private choice",
};

const TEST_META: Record<string, { label: string; className: string }> = {
  tested: { label: "Tested", className: "border-green-500/30 bg-green-500/10 text-green-300" },
  "partly-tested": { label: "Partly tested", className: "border-amber-500/30 bg-amber-500/10 text-amber-200" },
  "vendor-checked": {
    label: "Checked against vendor pages",
    className: "border-gray-700 bg-gray-900 text-gray-300",
  },
};

export function RecipeTestBadge({ status, date }: { status: string; date?: string }) {
  const meta = TEST_META[status] ?? TEST_META["vendor-checked"];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${meta.className}`}
    >
      <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
      {meta.label}
      {date ? <span className="font-normal">on {formatVerifiedDate(date)}</span> : null}
    </span>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-3 text-xl font-bold tracking-tight text-white">
      {children}
    </h2>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">{children}</p>;
}

function SourceLink({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 hover:underline"
    >
      {label}
      <ExternalLink className="h-3 w-3" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

type Step = PublicWorkflowRecipeT["steps"][number];

function StepCard({ step, hasGuide }: { step: Step; hasGuide: boolean }) {
  const tool = step.tool;
  return (
    <li id={`step-${step.order}`} className="scroll-mt-24 rounded-xl border border-gray-800 bg-gray-900/60 p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-orange-400/50 text-sm font-semibold text-orange-300">
          {step.order}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">{step.role}</p>
          <h3 className="mt-0.5 text-lg font-semibold text-white">{step.label}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {tool ? (
              <Link href={`/platform/${tool.slug}`} className="font-medium text-orange-400 hover:text-orange-300 hover:underline">
                {step.name}
              </Link>
            ) : (
              <span className="font-medium text-gray-200">{step.name}</span>
            )}
            {tool && hasGuide ? (
              <Link href={`/platform/${tool.slug}/guide`} className="text-gray-400 hover:text-orange-300 hover:underline">
                Getting started guide
              </Link>
            ) : null}
            <span className={step.works_on_free_plan ? "text-green-300" : "text-amber-200"}>
              {step.works_on_free_plan
                ? tool
                  ? "The free plan is enough for this step"
                  : "Nothing to pay for"
                : "This step needs a paid plan"}
            </span>
          </p>
        </div>
      </div>

      <dl className="mt-5 space-y-4 text-sm leading-relaxed">
        <div>
          <dt>
            <Label>You start with</Label>
          </dt>
          <dd className="mt-1 text-gray-300">{step.start_with}</dd>
        </div>
        <div>
          <dt>
            <Label>What to do</Label>
          </dt>
          <dd className="mt-1 text-gray-200">{step.action}</dd>
        </div>
      </dl>

      {step.prompt ? (
        <div className="mt-4 rounded-lg border border-gray-800 bg-gray-950/60 p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <Label>Prompt to paste</Label>
            <CopyPromptButton prompt={step.prompt} />
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-300">{step.prompt}</pre>
        </div>
      ) : null}

      <dl className="mt-4 grid gap-4 text-sm leading-relaxed sm:grid-cols-2">
        <div>
          <dt>
            <Label>You get</Label>
          </dt>
          <dd className="mt-1 text-gray-300">{step.you_get}</dd>
        </div>
        <div>
          <dt>
            <Label>How to tell it worked</Label>
          </dt>
          <dd className="mt-1 text-gray-300">{step.check}</dd>
        </div>
      </dl>

      {step.swaps.length > 0 ? (
        <div className="mt-5 border-t border-gray-800 pt-4">
          <Label>Or swap this tool</Label>
          <ul className="mt-2 space-y-2 text-sm leading-relaxed">
            {step.swaps.map((swap) => (
              <li key={`${swap.kind}:${swap.name}`} className="text-gray-300">
                <span className="text-gray-400">{SWAP_LABEL[swap.kind] ?? swap.kind}: </span>
                {swap.tool ? (
                  <Link
                    href={`/platform/${swap.tool.slug}`}
                    className="font-medium text-orange-400 hover:text-orange-300 hover:underline"
                  >
                    {swap.name}
                  </Link>
                ) : (
                  <span className="font-medium text-gray-200">{swap.name}</span>
                )}
                . {swap.why}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-3">
        <RecipeStepTick order={step.order} label={step.label} />
      </div>
    </li>
  );
}

function Handoff({ step, next }: { step: Step; next: Step }) {
  const handoff = step.handoff;
  if (!handoff) return null;
  return (
    <li aria-label={`Handoff from step ${step.order} to step ${next.order}`} className="ml-4 border-l-2 border-dashed border-orange-400/40 py-4 pl-6 sm:ml-8">
      <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
        <ArrowDown className="h-4 w-4 text-orange-400" aria-hidden />
        Handoff to step {next.order}
        <span className="rounded-md border border-gray-700 bg-gray-900 px-2 py-0.5 normal-case tracking-normal text-gray-200">
          {CONNECTION_LABEL[handoff.connection] ?? handoff.connection}
        </span>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-gray-300">
        <span className="font-medium text-white">What moves: </span>
        {handoff.carries}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-gray-300">{handoff.how}</p>
      {handoff.source ? (
        <p className="mt-1 text-xs text-gray-400">
          Source: <SourceLink label={handoff.source.label} url={handoff.source.url} />, read{" "}
          {formatVerifiedDate(handoff.source.checked_at)}
        </p>
      ) : null}
    </li>
  );
}

export function RecipeView({
  workflow,
  cost,
  guideSlugs,
}: {
  /** The same record /data/v1/workflows/{slug}.json serves. */
  workflow: PublicWorkflowT & { recipe: PublicWorkflowRecipeT };
  cost: RecipeCost;
  /** Tools whose /guide page exists. */
  guideSlugs: ReadonlySet<string>;
}) {
  const recipe = workflow.recipe;
  const steps = recipe.steps;

  return (
    <article>
      <header className="mb-8">
        <p className="mb-2 text-xs font-medium uppercase tracking-widest text-orange-400">
          Workflow recipe · {recipe.goal.name}
        </p>
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">{workflow.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-gray-300">{workflow.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-300">
          <RecipeTestBadge status={recipe.test.status} date={recipe.test.date} />
          <span>{recipe.time_estimate}</span>
          <span className={cost.freePath ? "text-green-300" : "text-amber-200"}>{cost.summary}</span>
        </div>
      </header>

      <nav aria-label="Steps in this recipe" className="mb-8">
        <ol className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch">
          {steps.map((step, index) => (
            <li key={step.order} className="flex items-center gap-2">
              {index > 0 ? <ArrowRight className="hidden h-4 w-4 shrink-0 text-gray-500 sm:block" aria-hidden /> : null}
              <a
                href={`#step-${step.order}`}
                className="flex min-h-11 flex-1 items-center gap-3 rounded-lg border border-gray-800 bg-gray-900/60 px-3 py-2 hover:border-orange-400/50"
              >
                <span className="text-sm font-semibold text-orange-300">{step.order}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-white">{step.role}</span>
                  <span className="block text-xs text-gray-400">{step.name}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section aria-labelledby="in-out" className="mb-8 rounded-xl border border-gray-800 bg-gray-900/60 p-4 sm:p-6">
        <h2 id="in-out" className="sr-only">
          What you need and what you get
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <Label>What you need</Label>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-300">
              {recipe.needs.map((need) => (
                <li key={need}>{need}</li>
              ))}
            </ul>
          </div>
          <div>
            <Label>What you end up with</Label>
            <p className="mt-2 text-sm leading-relaxed text-gray-200">{recipe.result}</p>
          </div>
        </div>
        {recipe.example ? (
          <div className="mt-5 grid gap-6 border-t border-gray-800 pt-5 sm:grid-cols-2">
            <div>
              <Label>Example: what went in</Label>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">{recipe.example.input}</p>
            </div>
            <div>
              <Label>Example: what came out</Label>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">{recipe.example.output}</p>
            </div>
          </div>
        ) : null}
        <p className="mt-5 border-t border-gray-800 pt-4 text-sm text-gray-400">
          <span className="font-medium text-gray-300">Who this is for: </span>
          {recipe.audience}
        </p>
      </section>

      <RecipeProgress slug={workflow.slug} total={steps.length}>
        <section aria-labelledby="steps" className="mb-10">
          <SectionHeading id="steps">The steps</SectionHeading>
          <RecipeProgressSummary />
          <ol className="mt-3">
            {steps.map((step, index) => {
              const next = steps[index + 1];
              return [
                <StepCard key={`step-${step.order}`} step={step} hasGuide={Boolean(step.tool && guideSlugs.has(step.tool.slug))} />,
                next ? <Handoff key={`handoff-${step.order}`} step={step} next={next} /> : null,
              ];
            })}
          </ol>
        </section>
      </RecipeProgress>

      <section aria-labelledby="cost" className="mb-10">
        <SectionHeading id="cost">What this path costs</SectionHeading>
        <p className={`text-sm ${cost.freePath ? "text-green-300" : "text-amber-200"}`}>{cost.summary}</p>
        <ul className="mt-3 divide-y divide-gray-800 border-y border-gray-800 text-sm">
          {cost.lines.map((line) => (
            <li key={line.order} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5">
              <span className="text-gray-200">
                <span className="text-gray-400">Step {line.order}: </span>
                {line.slug ? (
                  <Link href={`/platform/${line.slug}`} className="text-orange-400 hover:text-orange-300 hover:underline">
                    {line.name}
                  </Link>
                ) : (
                  line.name
                )}
              </span>
              <span className="text-gray-300">
                {line.freePlan ? (line.slug ? "Free plan used" : "Nothing to pay for") : "Paid plan needed"}
                {line.startingPrice ? (
                  <span className="text-gray-400"> · catalog price today: {line.startingPrice}</span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs leading-relaxed text-gray-400">
          Prices come from each tool&apos;s Launchpad page and change when the catalog does. Confirm on the
          vendor&apos;s site before you pay for anything.
        </p>
      </section>

      <section aria-labelledby="pitfalls" className="mb-10">
        <SectionHeading id="pitfalls">Where this can go wrong</SectionHeading>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-300">
          {recipe.pitfalls.map((pitfall) => (
            <li key={pitfall}>{pitfall}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tested" className="mb-10">
        <SectionHeading id="tested">How we tested this</SectionHeading>
        <RecipeTestBadge status={recipe.test.status} date={recipe.test.date} />
        <p className="mt-3 text-sm leading-relaxed text-gray-300">{recipe.test.summary}</p>
        {recipe.test.outputs.length > 0 ? (
          <div className="mt-4 space-y-3">
            {recipe.test.outputs.map((output) => (
              <figure key={output.label} className="rounded-lg border border-gray-800 bg-gray-950/60 p-3">
                <figcaption>
                  <Label>{output.label}</Label>
                </figcaption>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-300">{output.text}</pre>
              </figure>
            ))}
          </div>
        ) : null}
      </section>

      {recipe.faq.length > 0 ? (
        <section aria-labelledby="faq" className="mb-10">
          <SectionHeading id="faq">Common questions</SectionHeading>
          <dl className="space-y-4">
            {recipe.faq.map((item) => (
              <div key={item.question}>
                <dt className="text-sm font-semibold text-white">{item.question}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-gray-300">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section aria-labelledby="sources" className="mb-4">
        <SectionHeading id="sources">Sources</SectionHeading>
        <p className="text-sm leading-relaxed text-gray-300">
          The tools, free-plan claims and handoffs on the steps above were last checked on{" "}
          {formatVerifiedDate(recipe.last_checked_at)}. Swaps say only what that day&apos;s run or the tool&apos;s
          Launchpad page supports.
        </p>
        <ul className="mt-3 space-y-1.5 text-sm">
          {recipe.sources.map((source) => (
            <li key={source.url + source.label} className="text-gray-400">
              <SourceLink label={source.label} url={source.url} />, read {formatVerifiedDate(source.checked_at)}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
