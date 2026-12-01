import type { Metadata } from "next";
import { projectsOf } from "@/lib/content";
import { workFilters, type ProjectMeta } from "@/lib/schema";
import { capabilities } from "@/data/site";
import { FilteredList } from "@/components/case-study/filtered-list";
import { ProjectEntry, SeriesPageHeader, countLabel } from "@/components/home/series";
import { Tag } from "@/components/ui/badges";
import { Gap } from "@/components/ui/gap";
import { includeDrafts } from "@/lib/visibility";

export const metadata: Metadata = {
  title: "Work",
  description: "Products I’ve led: enterprise platform modernization, data platforms, customer experience, AI innovation and integrations.",
  alternates: { canonical: "/work" },
};

/** Role and outcome under each entry. A missing outcome is a gap in previews and simply absent in production. */
function WorkDetails({ meta }: { meta: ProjectMeta }) {
  const caps = capabilities.filter((c) => meta.capabilities.includes(c.id));
  return (
    <>
      <dl className="mt-4 grid gap-x-8 gap-y-3 text-[0.9375rem] sm:grid-cols-2">
        {meta.role && (
          <div>
            <dt className="font-semibold text-ink">My role</dt>
            <dd className="mt-0.5 text-ink-2">{meta.role}</dd>
          </div>
        )}
        {(meta.outcome || includeDrafts()) && (
          <div>
            <dt className="font-semibold text-ink">Outcome</dt>
            <dd className="mt-0.5 text-ink-2">{meta.outcome ?? <Gap>Approved outcome to confirm</Gap>}</dd>
          </div>
        )}
      </dl>
      {caps.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Capabilities">
          {caps.map((c) => <li key={c.id}><Tag>{c.label}</Tag></li>)}
        </ul>
      )}
    </>
  );
}

export default function WorkPage() {
  const work = projectsOf("professional");
  return (
    <>
      <SeriesPageHeader
        id="professional"
        title="Products I’ve led."
        meta={countLabel("professional", work.length)}
        intro={
          <p>
            These are live products used by internal and external customers, except where a case study is marked as a proof of concept. Healthcare
            work is confidential, so the case studies use original reconstructions and synthetic data. They show how I worked through each problem, not
            proprietary screens or numbers.
          </p>
        }
      />

      <div className="site-container pt-10">
        <FilteredList
          label="Filter professional work"
          tags={workFilters}
          empty="No published case studies yet."
          items={work.map((p, i) => ({
            key: p.meta.slug,
            tags: p.meta.filters,
            node: <ProjectEntry meta={p.meta} n={i + 1} series="professional" level={2} extra={<WorkDetails meta={p.meta} />} />,
          }))}
        />
      </div>
    </>
  );
}
