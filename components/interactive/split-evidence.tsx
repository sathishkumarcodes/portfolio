"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/*
 * Generated text on the left, sources on the right. Selecting a claim shows the evidence behind
 * it, a conflict between sources, or that nothing supports it. Synthetic compound and studies.
 */
type Status = "supported" | "conflict" | "missing";
type Claim = { id: string; text: string; status: Status; sources: string[]; note: string };

const SOURCES: Record<string, { title: string; excerpt: string }> = {
  S1: { title: "Study XR-101 summary (synthetic)", excerpt: "Single-dose study in 24 healthy volunteers; half-life approximately 11 hours." },
  S2: { title: "Study XR-104 report (synthetic)", excerpt: "Multiple-dose study in 36 participants; mean half-life 14 hours at steady state." },
  S3: { title: "Nonclinical summary (synthetic)", excerpt: "No genotoxicity observed in standard in-vitro assays." },
};

const CLAIMS: Claim[] = [
  { id: "c1", text: "Compound X was studied in healthy volunteers.", status: "supported", sources: ["S1"], note: "Stated directly in the source." },
  { id: "c2", text: "Its half-life is approximately 11 hours.", status: "conflict", sources: ["S1", "S2"], note: "Two sources disagree (11 h single-dose vs 14 h at steady state). A reviewer must decide how to present both." },
  { id: "c3", text: "No genotoxicity was observed in standard assays.", status: "supported", sources: ["S3"], note: "Supported for in-vitro assays only; the sentence must keep that qualifier." },
  { id: "c4", text: "No dose adjustment is needed in renal impairment.", status: "missing", sources: [], note: "No source covers renal impairment. The section is flagged as missing instead of filled with plausible text." },
];

const LABEL: Record<Status, string> = { supported: "Supported", conflict: "Sources conflict", missing: "No source" };
const TONE: Record<Status, string> = {
  supported: "border-[var(--project-accent,var(--color-accent))] bg-accent-soft/50",
  conflict: "border-gap bg-gap-soft",
  missing: "border-ink-3 border-dashed bg-paper",
};

export function SplitEvidence() {
  const [sel, setSel] = useState("c2");
  const claim = CLAIMS.find((c) => c.id === sel)!;
  return (
    <figure className="my-10">
      <div className="grid overflow-hidden border border-line bg-surface md:grid-cols-2">
        <div className="border-b border-line p-5 md:border-b-0 md:border-r md:p-6">
          <p className="eyebrow">Generated section · Clinical pharmacology</p>
          <p className="mt-3 leading-8 text-ink">
            {CLAIMS.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={c.id === sel}
                onClick={() => setSel(c.id)}
                className={cn("mr-1 border-b-2 px-2.5 text-left transition-colors", c.id === sel ? TONE[c.status] : "border-transparent hover:bg-paper")}
              >
                {c.text}
              </button>
            ))}
          </p>
        </div>
        <div className="p-5 md:p-6" aria-live="polite">
          <p className="eyebrow">{LABEL[claim.status]}</p>
          <p className="mt-2 text-[0.9375rem] text-ink">{claim.note}</p>
          <ul className="mt-4 space-y-3">
            {claim.sources.map((s) => (
              <li key={s} className="border border-line bg-paper p-3">
                <p className="text-[0.8125rem] font-medium text-ink">{SOURCES[s].title}</p>
                <p className="mt-1 text-[0.875rem] text-ink-2">“{SOURCES[s].excerpt}”</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-[0.875rem] text-ink-3">Synthetic compound, studies and text. Not from a real brochure.</figcaption>
    </figure>
  );
}
