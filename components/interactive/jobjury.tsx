"use client";

import { useMemo, useState } from "react";
import { candidate, evalCases, judgments, measured, resumeLines, type Judgment } from "@/data/jobjury";
import { FilterGroup, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const ACCENT = "var(--project-accent, var(--color-accent))";

function Level({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Level ${value} of ${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} aria-hidden className="h-2 w-4 border" style={{ borderColor: ACCENT, background: i < value ? ACCENT : "transparent" }} />
      ))}
      <span className="ml-1 font-mono text-[0.75rem] text-ink-3">{value}/5</span>
    </span>
  );
}

function Source() {
  return (
    <p className="text-[0.875rem] text-ink-3">
      Fictional candidate and job from JobJury’s test fixtures · {candidate.job}
    </p>
  );
}

/* ------------------------------------------------------------------ simulator */

/** Same evidence, two readers: switch perspectives and see which judgments move, and why. */
export function ReaderSimulator() {
  const [view, setView] = useState<"recruiter" | "hiringManager">("recruiter");
  const score = (key: "recruiter" | "hiringManager") => {
    const total = judgments.reduce((s, j) => s + j.weight, 0);
    const pts = judgments.reduce((s, j) => s + (j.weight * j[key].level) / 5, 0);
    return Math.round((pts / total) * 100);
  };
  return (
    <figure className="my-10">
      <div className="border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-4 md:px-6">
          <FilterGroup
            label="Perspective"
            value={view}
            onChange={setView}
            options={[
              { value: "recruiter", label: "Recruiter screen" },
              { value: "hiringManager", label: "Hiring manager" },
            ]}
          />
          <p className="text-[0.9375rem] text-ink-2">
            Score on these criteria: <span className="font-display text-[1.75rem] leading-none text-ink">{score(view)}</span>
            <span className="text-ink-3">/100</span>
          </p>
        </div>
        <ul className="divide-y divide-line">
          {judgments.map((j) => {
            const r = j[view];
            const moved = r.level !== j.level;
            return (
              <li key={j.id} className="grid gap-2 px-4 py-4 md:grid-cols-[minmax(0,1.3fr)_auto_minmax(0,1.6fr)] md:items-center md:gap-6 md:px-6">
                <div>
                  <p className="font-medium text-ink">{j.criterion}</p>
                  <p className="font-mono text-label text-ink-3">{j.weight}% of scorecard · evidence supports {j.level}/5</p>
                </div>
                <Level value={r.level} />
                <p className={cn("text-[0.9375rem]", moved ? "text-ink" : "text-ink-2")}>
                  {moved && <span className="mr-1.5 font-mono text-label" style={{ color: "var(--project-accent-text)" }}>−{j.level - r.level}</span>}
                  {r.note}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-3 max-w-[30rem] space-y-1 text-[0.875rem] text-ink-3">
        <p>
          The recruiter view reads skills-list-only and six-year-old evidence one level lower; the hiring-manager view stays within one level of what
          the evidence supports. Levels here are set by hand to illustrate those rules, not taken from a recorded run.
        </p>
        <Source />
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ evidence */

/** Every judgment, with the resume lines it rests on and the question asked when evidence is missing. */
export function EvidenceExplorer() {
  const [id, setId] = useState(judgments[0].id);
  const j = judgments.find((x) => x.id === id) as Judgment;
  return (
    <figure className="my-10">
      <div className="grid overflow-hidden border border-line bg-surface md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        <ul className="divide-y divide-line border-b border-line md:border-b-0 md:border-r" aria-label="Judgments">
          {judgments.map((x) => (
            <li key={x.id}>
              <button
                type="button"
                aria-pressed={x.id === id}
                onClick={() => setId(x.id)}
                className={cn("flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors", x.id === id ? "bg-paper" : "hover:bg-paper/60")}
              >
                <span className="text-[0.9375rem] text-ink">{x.criterion}</span>
                <span className="shrink-0 font-mono text-label text-ink-3">{x.evidence.length ? `${x.evidence.length} line${x.evidence.length > 1 ? "s" : ""}` : "none"}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="p-5 md:p-7" aria-live="polite">
          <p className="eyebrow">The job asks for</p>
          <p className="mt-1 text-ink">“{j.jobText}”</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full px-2.5 py-0.5 text-[0.8125rem]" style={{ background: "var(--color-accent-soft)", color: "var(--color-ink)" }}>{j.classification}</span>
            <Level value={j.level} />
          </div>
          <p className="eyebrow mt-6">Evidence quoted from the resume</p>
          {j.evidence.length ? (
            <ul className="mt-2 space-y-2">
              {j.evidence.map((l) => (
                <li key={l} className="border-l-2 pl-3 text-[0.9375rem] text-ink-2" style={{ borderColor: ACCENT }}>
                  {resumeLines[l]}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-[0.9375rem] text-ink-2">No line supports this. JobJury gives no credit without a cited line — and doesn’t conclude the experience is missing either.</p>
          )}
          {j.rule && (
            <>
              <p className="eyebrow mt-6">Rule applied</p>
              <p className="mt-1 text-[0.9375rem] text-ink-2">{j.rule}</p>
            </>
          )}
          {j.question && (
            <div className="mt-6 border border-line bg-paper p-4">
              <p className="eyebrow" style={{ color: "var(--project-accent-text)" }}>Asked instead of assumed</p>
              <p className="mt-1 text-ink">{j.question}</p>
              <p className="mt-2 text-[0.8125rem] text-ink-3">Only the candidate’s own “no” turns this into a confirmed gap.</p>
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-3"><Source /></figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ eval lab */

const VERDICT: Record<string, string> = {
  demonstrated: "Demonstrated",
  partial: "Partial",
  not_demonstrated: "Not demonstrated",
  logistics: "Logistics (asked, not scored)",
};

/** The hand-labelled evaluation set, and the one aggregate result published so far. */
export function EvalLab() {
  const [caseId, setCaseId] = useState(evalCases[1].id);
  const [trapOnly, setTrapOnly] = useState<"all" | "traps">("all");
  const c = evalCases.find((x) => x.id === caseId)!;
  const rows = useMemo(() => c.labels.filter((l) => trapOnly === "all" || l.trap), [c, trapOnly]);
  const total = evalCases.reduce((s, x) => s + x.labels.length, 0);

  return (
    <figure className="my-10">
      <div className="border border-line bg-surface">
        <div className="grid gap-px border-b border-line bg-line sm:grid-cols-3">
          <Stat label="Hand-labelled verdicts" value={String(total)} detail={`across ${evalCases.length} fictional job/resume pairs`} />
          <Stat label="Agreement with labels" value={measured.agreement} detail={`${measured.model}; ${measured.scope}`} />
          <Stat label="Typical error" value="Overclaim" detail={measured.note} />
        </div>
        <Tabs value={caseId} onValueChange={setCaseId}>
          <div className="flex flex-wrap items-end justify-between gap-3 px-4 pt-3 md:px-6">
            <TabsList>
              {evalCases.map((x) => (
                <TabsTrigger key={x.id} value={x.id}>{x.name}</TabsTrigger>
              ))}
            </TabsList>
            <div className="pb-2">
              <FilterGroup label="Show" value={trapOnly} onChange={setTrapOnly} options={[{ value: "all", label: "All" }, { value: "traps", label: "Trap cases" }]} />
            </div>
          </div>
          {evalCases.map((x) => (
            <TabsContent key={x.id} value={x.id} className="overflow-x-auto px-4 pb-4 md:px-6">
              <table className="mt-2 w-full min-w-[620px] text-left text-[0.9rem]">
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="py-2.5 pr-4 font-normal"><span className="eyebrow">Requirement</span></th>
                    <th scope="col" className="py-2.5 pr-4 font-normal"><span className="eyebrow">Expected</span></th>
                    <th scope="col" className="py-2.5 font-normal"><span className="eyebrow">Why</span></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((l) => (
                    <tr key={l.requirement} className="border-b border-line last:border-0 align-top">
                      <td className="py-2.5 pr-4 text-ink">
                        {l.requirement}
                        {l.trap && <span className="ml-2 text-[0.875rem]" style={{ color: "var(--project-accent-text)" }}>{l.trap}</span>}
                      </td>
                      <td className="py-2.5 pr-4 text-ink-2">{l.expect.map((e) => VERDICT[e] ?? e).join(" or ")}</td>
                      <td className="py-2.5 text-ink-2">{l.note || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TabsContent>
          ))}
        </Tabs>
      </div>
      <figcaption className="mt-3 max-w-[30rem] space-y-1 text-[0.875rem] text-ink-3">
        <p>
          “Expected” lists every verdict a careful reviewer would accept. Per-requirement results from model runs aren’t published yet, so this shows the
          labels and the single aggregate figure ({measured.source}).
        </p>
        <p className="text-[0.875rem]">Source: backend/tests/eval/cases in the JobJury repository · fictional candidate</p>
      </figcaption>
    </figure>
  );
}

function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="bg-surface p-4 md:p-5">
      <p className="eyebrow">{label}</p>
      <p className="mt-1 font-display text-[2rem] leading-none text-ink">{value}</p>
      <p className="mt-2 text-[0.8125rem] text-ink-3">{detail}</p>
    </div>
  );
}
