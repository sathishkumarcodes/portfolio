import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { DecisionMeta, ProjectMeta } from "@/lib/schema";
import { allDecisions, projectHref } from "@/lib/content";
import { screenshotFor } from "@/components/case-study/project-cards";
import { DraftBadge, StageBadge } from "@/components/ui/badges";
import { cn } from "@/lib/utils";

/**
 * The Paperback Series: the portfolio as three colour-coded series of titles.
 * Orange carries ink text; blue and green carry white (see the contrast notes in globals.css).
 * Each series' colour runs through its own rules, not just its header.
 */
export type SeriesId = "decisions" | "professional" | "builds";

export const SERIES: Record<
  SeriesId,
  { label: string; letter: string; blurb: string; band: string; text: string; tint: string; rule: string; ruleTop: string }
> = {
  decisions: {
    label: "Decisions", letter: "D", blurb: "What I chose, and what I didn’t",
    band: "bg-series-green", text: "text-white", tint: "bg-series-green/12", rule: "border-series-green", ruleTop: "border-t-series-green",
  },
  professional: {
    label: "Professional work", letter: "P", blurb: "Healthcare products, shown as reconstructions",
    band: "bg-series-blue", text: "text-white", tint: "bg-series-blue/12", rule: "border-series-blue", ruleTop: "border-t-series-blue",
  },
  builds: {
    label: "Independent builds", letter: "B", blurb: "Software I build myself",
    band: "bg-series-orange", text: "text-on-orange", tint: "bg-series-orange/15", rule: "border-series-orange", ruleTop: "border-t-series-orange",
  },
};

/** Plain counts: "7 decisions", "5 projects", "9 builds". */
const NOUN: Record<SeriesId, [string, string]> = { decisions: ["decision", "decisions"], professional: ["project", "projects"], builds: ["build", "builds"] };
export const countLabel = (id: SeriesId, n: number) => `${n} ${NOUN[id][n === 1 ? 0 : 1]}`;

/**
 * One band of the cover. A series with nothing published keeps its own colour as a tint under a full-strength
 * rule, labelled "Coming soon", and is not a link (there is nothing to open yet).
 */
export function SeriesBand({ id, count }: { id: SeriesId; count: number }) {
  const s = SERIES[id];
  const live = count > 0;
  const inner = (
    <>
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-[1.375rem] font-semibold leading-tight sm:text-[1.75rem] md:text-[2rem]">{s.label}</span>
        {live && <ArrowRight size={22} aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1" />}
      </span>
      <span className="mt-0.5 text-[0.9375rem] sm:mt-1">
        {live ? countLabel(id, count) : "Coming soon"}
        <span className="hidden sm:inline"> · {s.blurb}</span>
      </span>
    </>
  );
  const box = "group flex flex-col justify-start px-5 py-3 sm:py-4 md:px-8 md:py-5";
  return live ? (
    <a href={`#${id}`} className={cn(box, s.band, s.text)}>{inner}</a>
  ) : (
    <div className={cn(box, s.tint, "border-t-[6px] text-ink", s.ruleTop)}>{inner}</div>
  );
}

/**
 * The top of a series page: the page's h1 set in the series band, so the colour learned on the homepage carries
 * through. `meta` sits on the h1's baseline (a count or a series line); `children` go under the intro.
 */
export function SeriesPageHeader({ id, title, intro, meta, children }: { id: SeriesId; title: React.ReactNode; intro?: React.ReactNode; meta?: React.ReactNode; children?: React.ReactNode }) {
  const s = SERIES[id];
  return (
    <header className={cn(s.band, s.text)}>
      <div className="site-container pb-10 pt-12 md:pb-14 md:pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h1 className="max-w-4xl text-hero-sm font-semibold md:text-[4rem] md:leading-[1.04]">{title}</h1>
          {meta && <span className="text-[1.0625rem] font-semibold">{meta}</span>}
        </div>
        {intro && <div className="mt-5 max-w-[42rem] text-[1.125rem] leading-relaxed">{intro}</div>}
        {children}
      </div>
    </header>
  );
}

/**
 * The front and back matter of the series (About, Writing, Resume): an ink band rather than a series colour, so every
 * page opens on a band without claiming a series it doesn't belong to. Inverts in dark mode.
 */
export function MatterPageHeader({ title, intro, aside, children }: { title: React.ReactNode; intro?: React.ReactNode; aside?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="bg-ink text-paper">
      <div className="site-container grid gap-10 pb-10 pt-12 md:grid-cols-12 md:pb-14 md:pt-16">
        <div className={aside ? "md:col-span-8" : "md:col-span-10"}>
          <h1 className="text-hero-sm font-semibold md:text-[4rem] md:leading-[1.04]">{title}</h1>
          {intro && <div className="mt-5 max-w-[36rem] text-[1.125rem] leading-relaxed opacity-90">{intro}</div>}
          {children}
        </div>
        {aside && <div className="md:col-span-3 md:col-start-10">{aside}</div>}
      </div>
    </header>
  );
}

/** Full-bleed series header that opens each part of the catalogue. The count sits on the heading's baseline. */
export function SeriesHeader({ id, count, href, linkLabel, intro }: { id: SeriesId; count: number; href?: string; linkLabel?: string; intro?: string }) {
  const s = SERIES[id];
  return (
    <div className={cn(s.band, s.text)}>
      <div className="site-container py-8 md:py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 id={`h-${id}`} className="text-[2.25rem] font-semibold leading-[1.05] md:text-display">{s.label}</h2>
          <span className="text-[1.0625rem] font-semibold">{countLabel(id, count)}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          {intro && <p className="max-w-2xl text-[1.0625rem]">{intro}</p>}
          {href && (
            <Link href={href} className="-my-1 inline-block py-1 text-[0.9375rem] font-semibold underline decoration-current/50 underline-offset-4 hover:decoration-current">
              {linkLabel}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

/** A single word too long for a cover line at 14px ("RepoExplainer", "OneGoodThing"). */
const isLongWord = (t: string) => !t.includes(" ") && t.length > 10;

/** Allows line breaks only where a CamelCase name joins two words, never mid-word. */
function CoverTitle({ title }: { title: string }) {
  const parts = title.split(/(?<=[a-z])(?=[A-Z])/);
  return <>{parts.map((part, i) => <span key={i}>{i > 0 && <wbr />}{part}</span>)}</>;
}

/**
 * A small paperback in its series colours: top band, the title typeset in the white panel (or a real screenshot
 * when one exists for an independent build), bottom band.
 */
function MiniCover({ meta, series }: { meta: ProjectMeta; series: SeriesId }) {
  const s = SERIES[series];
  const shot = screenshotFor(meta);
  return (
    <div className={cn("flex aspect-[2/3] w-full flex-col border", s.rule)} aria-hidden>
      <div className={cn("h-[22%]", s.band)} />
      <div className="relative flex flex-1 items-center justify-center bg-paper px-1.5 text-center">
        {shot ? (
          <Image src={shot} alt="" fill sizes="120px" className="object-cover object-top" />
        ) : (
          <span className={cn("min-w-0 font-semibold leading-tight text-ink", isLongWord(meta.title) ? "text-[0.75rem]" : "text-[0.75rem] sm:text-[0.875rem]")}>
            <CoverTitle title={meta.title} />
          </span>
        )}
      </div>
      <div className={cn("h-[14%]", s.band)} />
    </div>
  );
}

/** "2 decisions", linking to that section of the case study. Sits above the card's full-size link so it stays clickable. */
function DecisionCount({ meta }: { meta: ProjectMeta }) {
  const n = allDecisions().filter((d) => d.meta.project === meta.slug).length;
  if (!n) return null;
  return (
    <Link href={`${projectHref(meta)}#decisions`} className="relative z-10 underline decoration-series-green decoration-2 underline-offset-4 hover:text-ink">
      {n} {n === 1 ? "decision" : "decisions"}
    </Link>
  );
}

/**
 * An entry's number: a thin bar in the series colour over a large numeral. The numeral is ink (not the series colour)
 * so it reads in both themes; the bar carries the colour. Under a screenshot cover it is a small caption instead.
 */
function EntryNumber({ n, series, small = false }: { n: number; series: SeriesId; small?: boolean }) {
  return (
    <p className={cn("font-semibold leading-none text-ink", small ? "mt-2 text-center text-[1.125rem]" : cn("border-t-4 pt-3 text-[2.25rem] md:text-[2.75rem]", SERIES[series].rule))}>
      <span className="sr-only">Number </span>
      {n}
    </p>
  );
}

/**
 * One project as a catalogue entry: its number (with a cover only when a real screenshot exists), then headline, one
 * line, and a meta line that always starts with the product's name.
 * `level` keeps the heading outline whole (3 under a section h2, 2 directly under a page h1); `extra` adds details
 * such as role and outcome on index pages.
 */
export function ProjectEntry({ meta, n, series, level = 3, extra }: { meta: ProjectMeta; n: number; series: SeriesId; level?: 2 | 3; extra?: React.ReactNode }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <article className="group relative grid grid-cols-[56px_1fr] gap-5 border-t border-line py-7 sm:grid-cols-[72px_1fr] md:grid-cols-[96px_1fr_auto] md:gap-8">
      {screenshotFor(meta) ? (
        <div>
          <MiniCover meta={meta} series={series} />
          <EntryNumber n={n} series={series} small />
        </div>
      ) : (
        <EntryNumber n={n} series={series} />
      )}
      <div className="min-w-0">
        <Heading className="text-[1.375rem] font-semibold leading-snug text-ink md:text-[1.625rem]">
          <Link href={projectHref(meta)} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">
            {meta.headline}
          </Link>
        </Heading>
        <p className="mt-1.5 max-w-2xl text-ink-2">{meta.oneLiner}</p>
        {extra}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] text-ink-3">
          <span className="font-semibold text-ink">{meta.title}</span>
          <DecisionCount meta={meta} />
          <StageBadge stage={meta.stage} />
          <DraftBadge status={meta.status} />
        </div>
      </div>
      <ArrowRight size={22} aria-hidden className="hidden self-center text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink md:block" />
    </article>
  );
}

/** One decision as a catalogue entry. When the options are written up, the rejected ones stay visible beside the choice. */
export function DecisionEntry({ meta, n, projectTitle }: { meta: DecisionMeta; n: number; projectTitle?: string }) {
  return (
    <li className="grid grid-cols-[56px_1fr] gap-x-5 gap-y-4 border-t border-line py-7 md:grid-cols-[72px_1fr_minmax(0,22rem)] md:gap-x-8">
      <EntryNumber n={n} series="decisions" />
      <div className="min-w-0">
        <h3 className="text-[1.375rem] font-semibold leading-snug text-ink md:text-[1.625rem]">
          <Link href={`/work/decisions#${meta.slug}`} className="hover:underline hover:underline-offset-4">{meta.title}</Link>
        </h3>
        <p className="mt-1.5 max-w-2xl text-ink-2">{meta.question}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[0.9375rem] text-ink-3">
          {projectTitle && <span className="font-semibold text-ink">{projectTitle}</span>}
          <span>{meta.category}</span>
          <DraftBadge status={meta.status} />
        </div>
      </div>
      {meta.chosen && meta.alternatives.length > 1 && <OptionsConsidered meta={meta} className="col-start-2 md:col-start-3" />}
    </li>
  );
}

/** The options weighed in a decision, with the chosen one marked. Rendered only when the decision lists them. */
export function OptionsConsidered({ meta, className }: { meta: DecisionMeta; className?: string }) {
  if (!meta.chosen || meta.alternatives.length < 2) return null;
  return (
    <ul className={cn("self-start border-l-2 border-series-green pl-5", className)} aria-label="Options considered">
      {meta.alternatives.map((a) => {
        const chosen = a === meta.chosen;
        return (
          <li key={a} className={cn("flex items-baseline gap-3 py-1", chosen ? "text-ink" : "text-ink-3")}>
            <span className={cn("w-24 shrink-0 text-[0.875rem] font-semibold", chosen && "text-series-green-text")}>{chosen ? "Chosen" : "Considered"}</span>
            <span className={chosen ? "font-semibold" : undefined}>{a}</span>
          </li>
        );
      })}
    </ul>
  );
}
