import type { Metadata } from "next";
import { projectsOf } from "@/lib/content";
import { ProjectEntry, SeriesPageHeader, countLabel } from "@/components/home/series";

export const metadata: Metadata = {
  title: "Builds",
  description: "Software I build independently: shipped products, working prototypes, experiments and concepts.",
  alternates: { canonical: "/builds" },
};

export default function BuildsPage() {
  const builds = projectsOf("independent");
  return (
    <>
      <SeriesPageHeader
        id="builds"
        title="Things I build."
        meta={countLabel("builds", builds.length)}
        intro={
          <p>
            Not everything I build needs to become a company. Sometimes the fastest way to understand something is to build it. Each one is marked
            honestly: shipped, working prototype, experiment or concept.
          </p>
        }
      />
      <div className="site-container pt-10">
        {builds.length > 0 ? (
          <ol>
            {builds.map((p, i) => (
              <li key={p.meta.slug}>
                <ProjectEntry meta={p.meta} n={i + 1} series="builds" level={2} />
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-ink-2">No published builds yet.</p>
        )}
      </div>
    </>
  );
}
