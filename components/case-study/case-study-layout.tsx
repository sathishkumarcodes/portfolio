import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { DecisionMeta, ProjectMeta } from "@/lib/schema";
import type { Entry } from "@/lib/content";
import { projectBySlug, projectsOf } from "@/lib/content";
import { ProjectDecisions } from "./project-decisions";
import { OpenFromHash } from "./open-from-hash";
import { Toc } from "./toc";
import { DraftBadge, StageBadge, ReconstructionLabel } from "@/components/ui/badges";
import { Gap } from "@/components/ui/gap";
import { includeDrafts } from "@/lib/visibility";
import { ProjectEntry, SERIES } from "@/components/home/series";
import { cn } from "@/lib/utils";

export function CaseStudyLayout({ entry, decisions = [], children }: { entry: Entry<ProjectMeta>; decisions?: { meta: DecisionMeta; body: React.ReactNode }[]; children: React.ReactNode }) {
  const m = entry.meta;
  const back = m.kind === "professional" ? { href: "/work", label: "Work" } : { href: "/builds", label: "Builds" };
  const related = m.related.map(projectBySlug).filter(Boolean) as Entry<ProjectMeta>[];

  const facts: [string, string | null][] = [
    ["Role", m.role],
    ["Scope", m.scope],
    ["Timeframe", m.timeframe],
  ];

  const series = SERIES[m.kind === "professional" ? "professional" : "builds"];

  return (
    <article style={{ "--project-accent": m.accent } as React.CSSProperties}>
      {/* The series band: blue for professional work, orange for independent builds, as on the homepage. */}
      <header>
        <div className={cn(series.band, series.text)}>
          <div className="site-container pb-10 pt-8 md:pb-14 md:pt-10">
            <Link href={back.href} className="-my-1 inline-flex items-center gap-1.5 py-1 text-[0.9375rem] font-semibold underline decoration-current/40 underline-offset-4 hover:decoration-current">
              <ArrowLeft size={15} aria-hidden /> {back.label}
            </Link>
            <h1 className="mt-6 max-w-5xl text-hero-sm font-semibold md:text-[4rem] md:leading-[1.04]">{m.headline}</h1>
            {m.subtitle ? (
              <p className="mt-5 max-w-[42rem] text-[1.1875rem] leading-relaxed">{m.subtitle}</p>
            ) : includeDrafts() ? (
              <Gap className="mt-5">Subtitle: one sentence in your voice</Gap>
            ) : null}
            <p className="mt-5 flex flex-wrap items-center gap-3 text-[1.0625rem] font-semibold">
              <span>{series.label} · {m.title}</span>
              <DraftBadge status={m.status} />
            </p>
          </div>
        </div>

        <div className="site-container">
        <dl className="grid gap-6 border-b border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([k, v]) =>
            v || includeDrafts() ? (
              <div key={k}>
                <dt className="text-[0.9375rem] font-semibold text-ink">{k}</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-ink">{v ?? <Gap>{k} to confirm</Gap>}</dd>
              </div>
            ) : null,
          )}
          {(m.stage || includeDrafts()) && (
            <div>
              <dt className="text-[0.9375rem] font-semibold text-ink">Status</dt>
              <dd className="mt-1.5"><StageBadge stage={m.stage} /></dd>
            </div>
          )}
        </dl>
        {m.confidential && <ReconstructionLabel className="mt-4" />}
        </div>
      </header>

      {/* Phones and tablets: the contents as a collapsible list (the sticky column is desktop only). */}
      {entry.toc.length > 0 && (
        <details className="site-container mt-8 lg:hidden">
          <summary className={cn("cursor-pointer border-y-2 py-3 font-semibold text-ink", series.rule)}>On this page</summary>
          <ol className="divide-y divide-line border-b border-line">
            {entry.toc.map((t, i) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="flex gap-3 py-3 text-ink-2 hover:text-ink">
                  <span className="w-6 shrink-0 text-ink-3">{i + 1}</span>
                  <span>{t.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </details>
      )}

      <div className="site-container mt-12 grid gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto pr-4">
            <Toc items={entry.toc} />
          </div>
        </aside>
        <div className="prose-editorial min-w-0 lg:col-span-9">{children}</div>
      </div>

      {decisions.length > 0 && (
        <div className="site-container mt-24">
          <ProjectDecisions decisions={decisions} />
          <OpenFromHash />
        </div>
      )}

      {related.length > 0 && (
        <footer className="site-container mt-24">
          {related.length > 0 && (
            <section aria-labelledby="related-projects">
              <h2 id="related-projects" className="eyebrow">Related projects</h2>
              <ol className="mt-4">
                {related.map((r) => {
                  const kind = r.meta.kind === "professional" ? "professional" : "builds";
                  const n = projectsOf(r.meta.kind).findIndex((x) => x.meta.slug === r.meta.slug) + 1;
                  return <li key={r.meta.slug}><ProjectEntry meta={r.meta} n={n} series={kind} /></li>;
                })}
              </ol>
            </section>
          )}
        </footer>
      )}
    </article>
  );
}
