import { Gap } from "@/components/ui/gap";
import { includeDrafts } from "@/lib/visibility";
import { ReconstructionLabel } from "@/components/ui/badges";
import { EvidenceDrawerButton } from "./evidence-drawer";
import { cn, slugify, textOf } from "@/lib/utils";
import { SectionLink } from "./section-link";

/* ---------------------------------------------------------------- headings */

/** h2 in case studies: an anchor target with a shareable link. */
export function SectionHeading({ children }: { children: React.ReactNode }) {
  const id = slugify(textOf(children));
  return (
    <h2 id={id} className="group clear-both mt-20 max-w-[var(--container-reading)] scroll-mt-24 border-t border-line pt-8 font-display text-[2rem] leading-[1.12] text-ink first:mt-0 md:text-[2.375rem]">
      {children}
      <SectionLink id={id} />
    </h2>
  );
}

/* ---------------------------------------------------------------- layout */

/** Breaks out of the reading column for diagrams and wide artifacts. */
export function Wide({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("clear-both my-10 w-full", className)}>{children}</div>;
}

export function Figure({
  children,
  caption,
  reconstruction = false,
}: {
  children: React.ReactNode;
  caption?: React.ReactNode;
  reconstruction?: boolean;
}) {
  return (
    <figure className="clear-both my-10">
      <div className="border border-line bg-surface p-5 md:p-8">{children}</div>
      {(caption || reconstruction) && (
        <figcaption className="mt-3 max-w-[30rem] space-y-1 text-[0.875rem] text-ink-3">
          {caption && <p>{caption}</p>}
          {reconstruction && <ReconstructionLabel />}
        </figcaption>
      )}
    </figure>
  );
}

export function Callout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <aside className="my-8 max-w-[var(--container-reading)] border-t-[3px] border-[var(--project-accent,var(--color-accent))] bg-surface px-5 py-4 xl:float-right xl:clear-right xl:my-1 xl:ml-10 xl:w-[16rem] xl:max-w-none">
      {title && <p className="eyebrow mb-1.5" style={{ color: "var(--project-accent-text)" }}>{title}</p>}
      <div className="text-ink-2 [&>p+p]:mt-2">{children}</div>
    </aside>
  );
}

/* ---------------------------------------------------------------- summaries */

/** The 60-second version: a few labelled statements a busy reader can scan. */
export function SixtySeconds({ items }: { items: { label: string; text?: React.ReactNode }[] }) {
  return (
    <div className="my-8 grid max-w-[var(--container-reading)] gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
      {items.map((it) => (
        <div key={it.label} className="bg-surface p-5">
          <p className="eyebrow" style={{ color: "var(--project-accent-text)" }}>{it.label}</p>
          <div className="mt-2 text-[0.98rem] text-ink">{it.text ?? <Gap>{it.label}: to confirm</Gap>}</div>
        </div>
      ))}
    </div>
  );
}

/** What I owned versus what the team delivered. Empty lists are gaps, never guesses. */
export function Ownership({ mine, team }: { mine: React.ReactNode[]; team: React.ReactNode[] }) {
  const col = (title: string, items: React.ReactNode[], strong: boolean) => (
    <div className={cn("p-5", strong ? "bg-surface" : "bg-paper")}>
      <p className="eyebrow">{title}</p>
      {items.length ? (
        <ul className="mt-3 space-y-2 text-[0.96rem] text-ink">
          {items.map((i, n) => (
            <li key={n} className="flex gap-2.5">
              <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full" style={{ background: strong ? "var(--project-accent, var(--color-accent))" : "var(--color-ink-3)" }} />
              {i}
            </li>
          ))}
        </ul>
      ) : (
        <Gap className="mt-3">{title}: to confirm</Gap>
      )}
    </div>
  );
  return (
    <div className="my-8 grid max-w-[var(--container-reading)] overflow-hidden border border-line md:grid-cols-2 md:divide-x md:divide-line">
      {col("What I owned", mine, true)}
      {col("What the team delivered", team, false)}
    </div>
  );
}

/* ---------------------------------------------------------------- comparisons */

type Rating = "strong" | "moderate" | "weak" | null;
const RATING_LABEL: Record<Exclude<Rating, null>, string> = { strong: "Strong", moderate: "Moderate", weak: "Weak" };

/**
 * Options compared against criteria. A null rating is a gap: the comparison is only published
 * once the real assessment is filled in.
 */
export function DecisionMatrix({
  criteria,
  options,
  chosen,
  caption,
}: {
  criteria: string[];
  options: { name: string; ratings: Rating[]; note?: string }[];
  chosen?: string;
  caption?: string;
}) {
  return (
    <figure className="clear-both my-10">
      {/* Scrolls sideways on small screens; focusable so keyboard users can scroll it too. */}
      <div className="overflow-x-auto border border-line bg-surface" tabIndex={0} role="region" aria-label={caption ?? `Comparison: ${options.map((o) => o.name).join(", ")}`}>
        <table className="w-full min-w-[560px] border-collapse text-left text-[0.9375rem]">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="px-4 py-3 font-normal"><span className="eyebrow">Criterion</span></th>
              {options.map((o) => (
                <th key={o.name} scope="col" className="px-4 py-3 font-medium text-ink">
                  {o.name}
                  {chosen === o.name && <span className="ml-2 text-[0.875rem]" style={{ color: "var(--project-accent-text)" }}>chosen</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map((c, ci) => (
              <tr key={c} className="border-b border-line last:border-0">
                <th scope="row" className="px-4 py-3 font-normal text-ink-2">{c}</th>
                {options.map((o) => {
                  const r = o.ratings[ci] ?? null;
                  return (
                    <td key={o.name} className="px-4 py-3 text-ink">
                      {r ? <RatingDots rating={r} /> : <Gap>to assess</Gap>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="mt-3 max-w-[30rem] text-[0.875rem] text-ink-3">{caption}</figcaption>}
    </figure>
  );
}

function RatingDots({ rating }: { rating: Exclude<Rating, null> }) {
  const n = rating === "strong" ? 3 : rating === "moderate" ? 2 : 1;
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 rounded-full border" style={{ borderColor: "var(--project-accent, var(--color-accent))", background: i < n ? "var(--project-accent, var(--color-accent))" : "transparent" }} />
        ))}
      </span>
      <span className="text-[0.875rem] text-ink-2">{RATING_LABEL[rating]}</span>
    </span>
  );
}

/** Before and after, side by side: steps of a workflow or states of a system. */
export function BeforeAfter({
  before,
  after,
  reconstruction = false,
  caption,
}: {
  before: { title: string; steps: string[] };
  after: { title: string; steps: string[] };
  reconstruction?: boolean;
  caption?: string;
}) {
  const col = (side: { title: string; steps: string[] }, isAfter: boolean) => (
    <div className={cn("p-5 md:p-6", isAfter ? "bg-surface" : "bg-paper")}>
      <p className="eyebrow" style={isAfter ? { color: "var(--project-accent-text)" } : undefined}>{isAfter ? "After" : "Before"}</p>
      <p className="mt-1 font-medium text-ink">{side.title}</p>
      {side.steps.length ? (
        <ol className="mt-4 space-y-2">
          {side.steps.map((s, i) => (
            <li key={s} className="flex gap-3 text-[0.9375rem] text-ink-2">
              <span className="font-mono text-[0.75rem] text-ink-3 mt-0.5">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ol>
      ) : (
        <Gap className="mt-4">Steps to confirm</Gap>
      )}
    </div>
  );
  return (
    <figure className="clear-both my-10">
      <div className="grid overflow-hidden border border-line md:grid-cols-2 md:divide-x md:divide-line">
        {col(before, false)}
        {col(after, true)}
      </div>
      {(caption || reconstruction) && (
        <figcaption className="mt-3 max-w-[30rem] space-y-1 text-[0.875rem] text-ink-3">
          {caption && <p>{caption}</p>}
          {reconstruction && <ReconstructionLabel />}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------------------------------------------------------------- scope */

/** Things deliberately not built, each with the reason. */
export function NonGoals({ items }: { items: { what: string; why?: string | null }[] }) {
  return (
    <ul className="my-8 max-w-[var(--container-reading)] divide-y divide-line border-y border-line">
      {items.map((it) => (
        <li key={it.what} className="grid gap-1 py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6">
          <p className="font-medium text-ink"><span aria-hidden className="mr-2 text-ink-3">✕</span>{it.what}</p>
          <p className="text-ink-2">{it.why ?? <Gap>Why it was left out</Gap>}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- outcomes */

/**
 * An outcome with the context that makes it credible: baseline, timeframe, attribution.
 * Unverified outcomes are gaps and can't be published.
 */
export function OutcomeMetric({
  label,
  value,
  baseline,
  timeframe,
  attribution,
  context,
  verified = false,
  source,
}: {
  label: string;
  value?: string | null;
  baseline?: string | null;
  timeframe?: string | null;
  attribution?: string | null;
  context?: string | null;
  verified?: boolean;
  /** Where an unverified figure came from, so the reviewer knows what they're approving. */
  source?: "resume" | "repository";
}) {
  if (!verified || !value) {
    // An unverified figure is visible in previews only (Gap throws in production builds).
    return (
      <div className="my-4 max-w-[var(--container-reading)] border border-line bg-surface p-5">
        <p className="eyebrow">{label}</p>
        {value && <p className="mt-1 font-display text-[2.5rem] leading-none text-ink-3">{value}</p>}
        {context && <p className="mt-3 text-[0.875rem] text-ink-2">{context}</p>}
        <Gap className="mt-3">
          {value
            ? `${source === "resume" ? "From your resume. " : ""}Approve for public use, and add ${[!baseline && "baseline", !timeframe && "timeframe", !attribution && "attribution"].filter(Boolean).join(", ") || "sign-off"}`
            : "Approved figure with baseline, timeframe and attribution"}
        </Gap>
      </div>
    );
  }
  return (
    <div className="my-4 max-w-[var(--container-reading)] border border-line bg-surface p-5">
      <p className="eyebrow">{label}</p>
      <p className="mt-1 font-display text-[2.5rem] leading-none" style={{ color: "var(--project-accent-text)" }}>{value}</p>
      <dl className="mt-4 grid gap-x-6 gap-y-2 text-[0.875rem] sm:grid-cols-3">
        {[["Baseline", baseline], ["Timeframe", timeframe], ["Attribution", attribution]].map(([k, v]) => (
          <div key={k}>
            <dt className="text-ink-3">{k}</dt>
            <dd className="text-ink-2">{v ?? "—"}</dd>
          </div>
        ))}
      </dl>
      {context && <p className="mt-3 text-[0.875rem] text-ink-2">{context}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------- reflection */

export function Retrospective({ keep, change }: { keep: string[]; change: string[] }) {
  const col = (title: string, items: string[]) => (
    <div>
      <p className="eyebrow">{title}</p>
      {items.length ? (
        <ul className="mt-3 space-y-3 text-ink">
          {items.map((i) => (
            <li key={i} className="border-l border-line-strong pl-4">{i}</li>
          ))}
        </ul>
      ) : (
        <Gap className="mt-3">{title}: in your words</Gap>
      )}
    </div>
  );
  return (
    <div className="my-8 grid max-w-[var(--container-reading)] gap-8 md:grid-cols-2">
      {col("What I'd keep", keep)}
      {col("What I'd do differently", change)}
    </div>
  );
}

/** Opens supporting material in a side drawer without losing the reader's place. */
export function EvidenceDrawer({ label, title, description, children }: { label: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <EvidenceDrawerButton label={label} title={title} description={description}>
      <div className="prose-editorial text-[0.96rem]">{children}</div>
    </EvidenceDrawerButton>
  );
}

/** A simple left-to-right flow (pipelines, handoffs). */
export function Flow({ steps, caption, reconstruction = false }: { steps: { name: string; detail?: string }[]; caption?: string; reconstruction?: boolean }) {
  return (
    <Figure caption={caption} reconstruction={reconstruction}>
      <ol className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
        {steps.map((s, i) => (
          <li key={s.name} className="flex flex-1 items-stretch md:flex-col">
            <div className="flex flex-1 flex-col border-t-[3px] border-[var(--project-accent,var(--color-accent))] pb-1 pr-3 pt-3">
              <span className="text-[0.875rem] font-semibold text-ink-3">{i + 1}</span>
              <span className="mt-1 font-medium text-ink">{s.name}</span>
              {s.detail && <span className="mt-1 text-[0.875rem] text-ink-2">{s.detail}</span>}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="mx-auto my-1 text-ink-3 md:mx-1 md:my-auto">→</span>
            )}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* ---------------------------------------------------------------- provenance */

/**
 * A fact taken from Sathish's resume rather than written with him. Previews mark it so it gets
 * an explicit look before publishing; once a page is published it reads as plain text.
 */
export function FromResume({ children }: { children: React.ReactNode }) {
  if (!includeDrafts()) return <>{children}</>;
  return (
    <span className="decoration-gap/60 underline decoration-dashed underline-offset-4">
      {children}
      <span className="ml-1.5 whitespace-nowrap bg-gap-soft px-1 py-px align-[0.1em] text-[0.875rem] text-gap no-underline">
        resume
      </span>
    </span>
  );
}

/** A labelled status for work that is planned or proposed rather than built. */
export function Planned({ children, label = "Planned, not built" }: { children: React.ReactNode; label?: string }) {
  return (
    <aside className="my-8 max-w-[var(--container-reading)] border border-dashed border-line-strong px-5 py-4 xl:float-right xl:clear-right xl:my-1 xl:ml-10 xl:w-[16rem] xl:max-w-none">
      <p className="eyebrow mb-1.5">{label}</p>
      <div className="text-ink-2 [&>p+p]:mt-2">{children}</div>
    </aside>
  );
}

/** A vertical timeline of roles: when, where, what. */
type TimelineItem = { when: string; title: string; org: string; note?: string };

/** "2013 – 2016" or "2020 – present" → [start, end]; "present" is the current year. */
function yearsOf(when: string): [number, number] | null {
  const [a, b] = when.split(/\s*[–-]\s*/);
  const start = Number.parseInt(a, 10);
  const end = /present/i.test(b ?? "") ? new Date().getFullYear() : Number.parseInt(b ?? a, 10);
  return Number.isFinite(start) && Number.isFinite(end) ? [start, end] : null;
}

/** Product roles are the ones whose title says so; everything earlier was engineering. */
const isProduct = (it: TimelineItem) => /product/i.test(it.title);

/**
 * A career at a glance. A bar from the first year to today, each role a segment at its real length (engineering in
 * ink, product in orange, unrecorded time left as a visible gap), then the roles grouped as Product and Engineering,
 * newest first, with the years set large. Built only from the dates given; nothing is estimated.
 */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const spans = items.map((it) => ({ it, y: yearsOf(it.when) })).filter((x): x is { it: TimelineItem; y: [number, number] } => x.y !== null);
  const first = Math.min(...spans.map((x) => x.y[0]));
  const last = Math.max(...spans.map((x) => x.y[1]));
  const total = Math.max(1, last - first);
  const pct = (year: number) => ((year - first) / total) * 100;
  const phaseOf = (product: boolean) => {
    const ys = spans.filter((x) => isProduct(x.it) === product).map((x) => x.y);
    if (!ys.length) return null;
    const a = Math.min(...ys.map((y) => y[0]));
    const b = Math.max(...ys.map((y) => y[1]));
    const now = new Date().getFullYear();
    return { label: product ? "Product" : "Engineering", from: pct(a), range: `${a}–${b === now ? "present" : b}` };
  };
  const phases = [phaseOf(false), phaseOf(true)].filter((x): x is NonNullable<typeof x> => x !== null);
  const groups = [
    { label: "Product", items: items.filter(isProduct) },
    { label: "Engineering", items: items.filter((it) => !isProduct(it)) },
  ].filter((g) => g.items.length);

  return (
    <div className="not-prose clear-both my-12">
      {spans.length > 1 && (
        <figure className="mb-10" aria-hidden>
          {/* Phase labels sit above the bar where each phase starts. Ranges only; no totals are printed. */}
          <div className="relative mb-2 h-6 text-[0.875rem] font-semibold">
            {phases.map((ph) => (
              <span key={ph.label} className="absolute top-0 whitespace-nowrap" style={{ left: `${ph.from}%` }}>
                <span className={ph.label === "Product" ? "text-accent" : "text-ink"}>{ph.label}</span>{" "}
                <span className="font-normal text-ink-3">{ph.range}</span>
              </span>
            ))}
          </div>
          <div className="relative h-3 bg-surface">
            {spans.map(({ it, y }) => (
              <span
                key={`${it.org}-${it.when}`}
                className={cn("absolute inset-y-0 border-r-2 border-paper", isProduct(it) ? "bg-series-orange" : "bg-ink-2")}
                style={{ left: `${pct(y[0])}%`, width: `${Math.max(pct(y[1]) - pct(y[0]), 1)}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[0.875rem] text-ink-3">
            <span>{first}</span>
            <span>Present</span>
          </div>
        </figure>
      )}

      {groups.map((g) => (
        <section key={g.label} className="mb-8 last:mb-0">
          <h3 className="flex items-center gap-3 text-[0.9375rem] font-semibold text-ink">
            <span aria-hidden className={cn("h-3 w-3", g.label === "Product" ? "bg-series-orange" : "bg-ink-2")} />
            {g.label}
          </h3>
          <ol className="mt-3 border-t border-line">
            {g.items.map((it) => (
              <li key={`${it.org}-${it.when}`} className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[9rem_1fr]">
                <p className="text-[1.25rem] font-semibold leading-tight text-ink md:text-[1.375rem]">{it.when.replace(/\s*[–-]\s*/, "–")}</p>
                <div>
                  <p className="text-[1.125rem] font-semibold leading-snug text-ink">
                    {it.title} <span className="font-normal text-ink-2">· {it.org}</span>
                  </p>
                  {it.note && <p className="mt-1.5 max-w-[40rem] text-ink-2">{it.note}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

/** Text of children, for components that need it. */
export const childText = textOf;
