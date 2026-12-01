import type { Metadata } from "next";
import Link from "next/link";
import { allDecisions, projectBySlug, projectHref } from "@/lib/content";
import { decisionCategories } from "@/lib/schema";
import { renderMDX } from "@/lib/mdx";
import { FilteredList } from "@/components/case-study/filtered-list";
import { DraftBadge } from "@/components/ui/badges";
import { OpenFromHash } from "@/components/case-study/open-from-hash";
import { includeDrafts } from "@/lib/visibility";
import { SeriesPageHeader, countLabel } from "@/components/home/series";

export const metadata: Metadata = {
  title: "Decisions, not deliverables",
  description: "A library of product decisions: context, alternatives, evidence, tradeoffs, what was decided and what happened.",
  alternates: { canonical: "/work/decisions" },
};

export default async function DecisionsPage() {
  const decisions = allDecisions();
  const items = await Promise.all(
    decisions.map(async (d, i) => {
      const project = projectBySlug(d.meta.project);
      const body = await renderMDX(d.body);
      return {
        key: d.meta.slug,
        tags: [d.meta.category],
        node: (
          <details id={d.meta.slug} className="group scroll-mt-24 border-t border-line" style={project ? ({ "--project-accent": project.meta.accent } as React.CSSProperties) : undefined}>
            <summary className="grid cursor-pointer list-none grid-cols-[56px_1fr_auto] gap-x-5 py-7 md:grid-cols-[72px_1fr_auto] md:gap-x-8 [&::-webkit-details-marker]:hidden">
              {/* The same number as on the homepage: both follow each file's `order`. */}
              <span className="border-t-4 border-series-green pt-3 text-[2.25rem] font-semibold leading-none text-ink md:text-[2.75rem]"><span className="sr-only">Number </span>{i + 1}</span>
              <div className="min-w-0">
                <h2 className="text-[1.5rem] font-semibold leading-snug text-ink group-hover:underline group-hover:underline-offset-4 md:text-[1.875rem]">{d.meta.title}</h2>
                <p className="mt-2 max-w-3xl text-ink-2">{d.meta.question}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] text-ink-3">
                  {project && <span className="font-semibold text-ink">{project.meta.title}</span>}
                  <span>{d.meta.category}</span>
                  <DraftBadge status={d.meta.status} />
                  {!d.meta.verified && includeDrafts() && <span className="text-gap">Unverified</span>}
                </div>
              </div>
              <span aria-hidden className="pt-1 text-[1.5rem] leading-none text-series-green-text">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">–</span>
              </span>
            </summary>
            <div className="prose-editorial pb-12 pl-[76px] md:pl-[104px]">
              {body}
              {project && (
                <p className="mt-8 text-[0.9375rem]">
                  Related case study: <Link href={projectHref(project.meta)} className="link-underline text-ink">{project.meta.headline}</Link>
                </p>
              )}
            </div>
          </details>
        ),
      };
    }),
  );

  return (
    <>
      <SeriesPageHeader
        id="decisions"
        title="Decisions, not deliverables."
        meta={countLabel("decisions", decisions.length)}
        intro={
          <p>
            Shipping is the visible part. These are the calls behind it: the context, the options, the evidence I had, what I recommended, what we
            decided, and how it turned out.
          </p>
        }
      />
    <div className="site-container">
      <div className="mt-10">
        <FilteredList label="Filter decisions by category" tags={decisionCategories} items={items} empty="No published decisions yet." />
      </div>
      <OpenFromHash />
    </div>
    </>
  );
}
