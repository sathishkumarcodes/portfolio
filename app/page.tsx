import Link from "next/link";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { ArrowUpRight } from "lucide-react";
import { projectHref, projectsOf } from "@/lib/content";
import { getPosts } from "@/lib/rss";
import { ButtonLink } from "@/components/ui/button";
import { FromResume } from "@/components/case-study/blocks";
import { PostList } from "@/components/writing/post-list";
import { contactLinks } from "@/components/layout/site-footer";
import { ProjectEntry, SeriesBand, SeriesHeader } from "@/components/home/series";
import { includeDrafts } from "@/lib/visibility";
import { Gap } from "@/components/ui/gap";
import { ExternalLink } from "@/components/ui/external-link";
import { site } from "@/data/site";

export const revalidate = 3600;

/** The author photo on the "back cover". Shown once the file exists; Sathish will supply it. */
const PORTRAIT = "/images/portrait.jpg";


/** Where a first-time visitor should begin: the flagship projects, professional first. */
function StartHere({ picks, className, headingId = "h-start-here" }: { picks: ProjectEntryLike[]; className?: string; headingId?: string }) {
  return (
    <aside aria-labelledby={headingId} className={`border-l-[3px] border-series-orange pl-6 ${className ?? ""}`}>
      <h2 id={headingId} className="text-[0.9375rem] font-semibold text-accent">Start here</h2>
      <ul className="mt-3 space-y-2.5">
        {picks.map((p) => (
          <li key={p.meta.slug} className="text-[1.0625rem] leading-snug">
            <Link href={projectHref(p.meta)} className="font-semibold text-ink hover:underline hover:underline-offset-4">{p.meta.title}</Link>
            <span className="text-ink-3"> · {p.meta.kind === "professional" ? "Professional work" : "Independent build"}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

type ProjectEntryLike = ReturnType<typeof projectsOf>[number];

export default async function Home() {
  // One order everywhere: each file's `order`, the same as /work, /builds and the decision library, so "No. 3" means one title.
  const work = projectsOf("professional");
  const builds = projectsOf("independent");
  const picks = [...work, ...builds].filter((p) => p.meta.tier === "flagship").slice(0, 3);
  const feed = await getPosts();
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", PORTRAIT));
  const showWriting = (feed.state === "ok" && feed.posts.length > 0) || includeDrafts();

  return (
    <>
      {/* The cover. The top band continues the orange header. */}
      <section aria-labelledby="h-hero">
        <div className="bg-series-orange text-on-orange">
          <div className="site-container pb-5 pt-2 md:pb-7 md:pt-4">
            <p className="text-[2.25rem] font-semibold leading-none tracking-tight md:text-[3.25rem]">{site.shortName}</p>
          </div>
        </div>

        <div className="border-y-[6px] border-paper bg-paper">
          <div className="site-container grid gap-8 py-7 md:py-11 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-8">
              <h1 id="h-hero" className="font-display text-hero-sm font-medium text-ink md:text-hero">
                I manage AI products in healthcare, and I still <span className="text-series-orange">build</span> software myself.
              </h1>
              <p className="mt-4 max-w-[37rem] text-[1.125rem] leading-snug text-ink-2">
                <FromResume>Technical product manager for AI-enabled audit and claims platforms. Engineer since 2013.</FromResume>
              </p>
              {includeDrafts() && (
                <Gap className="mt-4">Hero copy is built only from your resume and repos. Approve it, or rewrite it in your words.</Gap>
              )}
              <a href="#contact" className="mt-4 inline-block py-1 text-[0.9375rem] font-semibold text-ink underline decoration-series-orange decoration-2 underline-offset-[6px] hover:decoration-ink">
                Get in touch
              </a>
            </div>
            {/* Beside the headline on wide screens; below the series bands on phones, so the bands make the first screen. */}
            {picks.length > 0 && <StartHere picks={picks} className="hidden lg:col-span-4 lg:block" />}
          </div>
        </div>

        <nav aria-label="Series" className="band-rise grid overflow-hidden sm:grid-cols-2">
          <SeriesBand id="professional" count={work.length} />
          <SeriesBand id="builds" count={builds.length} />
        </nav>
        {picks.length > 0 && (
          <div className="site-container py-8 lg:hidden">
            <StartHere picks={picks} headingId="h-start-here-sm" />
          </div>
        )}
      </section>

      {/* The catalogue: one part per series, each opened by its own band. */}
      {work.length > 0 && (
        <section id="professional" aria-labelledby="h-professional" className="mt-16 scroll-mt-16 md:mt-24">
          <SeriesHeader
            id="professional"
            count={work.length}
            intro="Healthcare work is confidential, so these use original reconstructions and synthetic data, never real screens or numbers."
            href="/work"
            linkLabel="All professional work"
          />
          <ol className="site-container pb-16 pt-4 md:pb-20">
            {work.map((p, i) => <li key={p.meta.slug}><ProjectEntry meta={p.meta} n={i + 1} series="professional" /></li>)}
          </ol>
        </section>
      )}

      {builds.length > 0 && (
        <section id="builds" aria-labelledby="h-builds" className="mt-16 scroll-mt-16 md:mt-24">
          <SeriesHeader id="builds" count={builds.length} intro="Software I build myself, mostly to understand a problem properly." href="/builds" linkLabel="All builds" />
          <ol className="site-container pb-16 pt-4 md:pb-20">
            {builds.map((p, i) => <li key={p.meta.slug}><ProjectEntry meta={p.meta} n={i + 1} series="builds" /></li>)}
          </ol>
        </section>
      )}

      {showWriting && (
        <section aria-labelledby="h-writing" className="site-container py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t-[3px] border-ink pt-6">
            <h2 id="h-writing" className="text-[2.25rem] font-semibold leading-tight text-ink md:text-display">Writing</h2>
            <Link href="/writing" className="-my-1 inline-block py-1 text-[0.9375rem] font-semibold underline decoration-ink/40 underline-offset-4 hover:decoration-ink">All writing</Link>
          </div>
          <div className="mt-8">
            <PostList feed={feed} limit={3} />
          </div>
        </section>
      )}

      {/* The back cover: about the author, and how to reach him. */}
      <section id="contact" aria-labelledby="h-close" className="site-container scroll-mt-16 pb-4 pt-16 md:pt-20">
        <div className="grid gap-8 border-t-[3px] border-ink pt-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 id="h-close" className="text-[2.25rem] font-semibold leading-[1.05] text-ink md:text-display">About me</h2>
            {hasPhoto ? (
              <Image src={PORTRAIT} alt="Sathish Balaji Kumar" width={480} height={600} className="mt-8 aspect-[4/5] w-full max-w-[16rem] object-cover" />
            ) : includeDrafts() ? (
              <div className="mt-8 flex aspect-[4/5] w-full max-w-[16rem] items-center justify-center border border-dashed border-gap/40 p-3">
                <Gap>Your photo, like a back-cover author photo → public{PORTRAIT}</Gap>
              </div>
            ) : null}
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-ink-2">
              I started my career writing software, on the other side of product requirements. I still build things myself, because it’s the fastest way I
              know to understand a problem.
            </p>
            <ButtonLink href="/about" variant="text" className="mt-5">More about me</ButtonLink>
            <ul className="mt-8 flex flex-wrap gap-3 border-t border-line pt-8" aria-label="Contact">
              {contactLinks().map((l) => (
                <li key={l.label}>
                  <ExternalLink href={l.href} className="inline-flex items-center gap-1.5 border-2 border-ink px-4 py-2 text-[0.9375rem] font-semibold text-ink hover:border-on-orange hover:bg-series-orange hover:text-on-orange">
                    {l.label}
                    {l.href.startsWith("http") && <ArrowUpRight size={15} aria-hidden />}
                  </ExternalLink>
                </li>
              ))}
            </ul>
            {includeDrafts() && !site.links.email && <Gap className="mt-4">Contact email: set CONTACT_EMAIL in .env.local if you want one public</Gap>}
          </div>
        </div>
      </section>
    </>
  );
}
