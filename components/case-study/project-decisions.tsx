import Link from "next/link";
import type { DecisionMeta } from "@/lib/schema";
import { DraftBadge } from "@/components/ui/badges";
import { OptionsConsidered } from "@/components/home/series";

/**
 * The decisions made on this project, in full, inside its case study: each one collapsed to its title and question,
 * opening to the options weighed and the write-up. Each has an id, so /work/gsat#standardization-vs-customization opens it.
 */
export function ProjectDecisions({ decisions }: { decisions: { meta: DecisionMeta; body: React.ReactNode }[] }) {
  if (!decisions.length) return null;
  return (
    <section id="decisions" aria-labelledby="h-project-decisions" className="scroll-mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t-4 border-series-green pt-6">
        <h2 id="h-project-decisions" className="text-[2rem] font-semibold leading-tight text-ink md:text-[2.375rem]">Decisions on this project</h2>
        <Link href="/work/decisions" className="-my-1 inline-block py-1 text-[0.9375rem] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
          All decisions
        </Link>
      </div>
      <p className="mt-2 max-w-[36rem] text-ink-2">The calls behind the work: what I considered, what I chose, and how it turned out.</p>
      <div className="mt-6">
        {decisions.map(({ meta, body }) => (
          <details key={meta.slug} id={meta.slug} className="group scroll-mt-24 border-t border-line">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] gap-x-6 py-6 [&::-webkit-details-marker]:hidden">
              <div className="min-w-0">
                <h3 className="text-[1.375rem] font-semibold leading-snug text-ink group-hover:underline group-hover:underline-offset-4 md:text-[1.625rem]">{meta.title}</h3>
                <p className="mt-1.5 max-w-[42rem] text-ink-2">{meta.question}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-[0.9375rem] text-ink-3">
                  <span>{meta.category}</span>
                  <DraftBadge status={meta.status} />
                </div>
              </div>
              <span aria-hidden className="pt-1 text-[1.5rem] leading-none text-series-green-text">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">–</span>
              </span>
            </summary>
            <div className="pb-10">
              <OptionsConsidered meta={meta} className="mb-6 max-w-[36rem]" />
              <div className="prose-editorial">{body}</div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
