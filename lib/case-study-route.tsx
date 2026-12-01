import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allDecisions, getProject, projectsOf } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";
import { CaseStudyLayout } from "@/components/case-study/case-study-layout";
import type { ProjectMeta } from "@/lib/schema";

/** Shared implementation for /work/[slug] and /builds/[slug]. */
export function caseStudyRoute(kind: ProjectMeta["kind"]) {
  const base = kind === "professional" ? "/work" : "/builds";

  async function generateStaticParams() {
    return projectsOf(kind).map((p) => ({ slug: p.meta.slug }));
  }

  async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const p = getProject(kind, (await params).slug);
    if (!p) return {};
    const description = p.meta.subtitle ?? p.meta.oneLiner;
    return {
      title: `${p.meta.title}: ${p.meta.headline}`,
      description,
      alternates: { canonical: `${base}/${p.meta.slug}` },
      openGraph: { title: p.meta.headline, description, type: "article" },
    };
  }

  async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const p = getProject(kind, (await params).slug);
    if (!p) notFound();
    const body = await renderMDX(p.body);
    // Decisions made on this project are read here, in the case study, rather than on a separate page.
    const decisions = await Promise.all(
      allDecisions()
        .filter((d) => d.meta.project === p.meta.slug)
        .map(async (d) => ({ meta: d.meta, body: await renderMDX(d.body) })),
    );
    return <CaseStudyLayout entry={p} decisions={decisions}>{body}</CaseStudyLayout>;
  }

  return { generateStaticParams, generateMetadata, Page };
}
