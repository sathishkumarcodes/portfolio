"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

/*
 * Artifact lineage on a fictional brief. Each item records which earlier items it came from,
 * so selecting anything shows its full ancestry and everything that depends on it.
 * The brief and every artifact are invented to show the idea of traceable handoffs.
 */
type Item = { id: string; text: string; from?: string[] };
type Stage = { agent: string; artifact: string; items: Item[] };

const STAGES: Stage[] = [
  {
    agent: "Business",
    artifact: "Brief",
    items: [
      { id: "B1", text: "Library members should be able to reserve a book that's currently on loan." },
      { id: "B2", text: "Staff need to see the reservation queue for each title." },
    ],
  },
  {
    agent: "PM",
    artifact: "PRD",
    items: [
      { id: "P1", text: "Goal: members reserve unavailable titles without visiting a branch.", from: ["B1"] },
      { id: "P2", text: "Requirement: one active reservation per member per title.", from: ["B1"] },
      { id: "P3", text: "Requirement: staff view of the queue, oldest first.", from: ["B2"] },
      { id: "P4", text: "Non-goal: paid holds and inter-library loans." },
    ],
  },
  {
    agent: "PO",
    artifact: "Stories",
    items: [
      { id: "S1", text: "As a member, I can reserve a title that is on loan.", from: ["P1"] },
      { id: "S2", text: "As a member, I'm told if I already hold a reservation for this title.", from: ["P2"] },
      { id: "S3", text: "As staff, I see each title's queue in reservation order.", from: ["P3"] },
    ],
  },
  {
    agent: "Architect",
    artifact: "Architecture",
    items: [
      { id: "A1", text: "reservations table with unique (member_id, title_id) where active.", from: ["S2"] },
      { id: "A2", text: "POST /reservations; GET /titles/{id}/queue ordered by created_at.", from: ["S1", "S3"] },
    ],
  },
  {
    agent: "Developer",
    artifact: "Implementation",
    items: [
      { id: "D1", text: "create_reservation() returns 409 on a duplicate active reservation.", from: ["A1", "A2"] },
      { id: "D2", text: "queue_for_title() sorts by created_at ascending.", from: ["A2"] },
    ],
  },
  {
    agent: "QA",
    artifact: "Tests",
    items: [
      { id: "T1", text: "Second reservation for the same title returns 409 and a clear message.", from: ["D1", "S2"] },
      { id: "T2", text: "Queue lists the earliest reservation first.", from: ["D2", "S3"] },
    ],
  },
];

const all = new Map(STAGES.flatMap((s) => s.items.map((i) => [i.id, i])));

function ancestors(id: string, acc = new Set<string>()) {
  for (const p of all.get(id)?.from ?? []) {
    if (!acc.has(p)) {
      acc.add(p);
      ancestors(p, acc);
    }
  }
  return acc;
}

function descendants(id: string) {
  const out = new Set<string>();
  let frontier = [id];
  while (frontier.length) {
    const next: string[] = [];
    for (const [k, v] of all) if (v.from?.some((f) => frontier.includes(f)) && !out.has(k)) {
      out.add(k);
      next.push(k);
    }
    frontier = next;
  }
  return out;
}

export function ArtifactLineage() {
  const [sel, setSel] = useState<string>("T1");
  const up = useMemo(() => ancestors(sel), [sel]);
  const down = useMemo(() => descendants(sel), [sel]);
  const orphan = (all.get(sel)?.from?.length ?? 0) === 0 && !sel.startsWith("B");

  return (
    <figure className="my-10">
      <div className="border border-line bg-surface p-4 md:p-6">
        <p className="text-[0.9375rem] text-ink-2">
          Select any item to trace it. <span className="text-ink">Filled</span> items are its sources; <span className="text-ink">outlined</span> items depend on it.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-6">
          {STAGES.map((s) => (
            <section key={s.artifact} aria-label={`${s.artifact} (${s.agent})`} className="min-w-0">
              <p className="eyebrow">{s.agent}</p>
              <p className="font-medium text-ink">{s.artifact}</p>
              <ul className="mt-2 space-y-2">
                {s.items.map((i) => {
                  const isSel = i.id === sel;
                  const isUp = up.has(i.id);
                  const isDown = down.has(i.id);
                  return (
                    <li key={i.id}>
                      <button
                        type="button"
                        aria-pressed={isSel}
                        onClick={() => setSel(i.id)}
                        className={cn(
                          "w-full min-w-0 border p-2.5 text-left text-[0.8125rem] leading-snug transition-colors [overflow-wrap:anywhere]",
                          isSel && "border-ink bg-ink text-paper",
                          !isSel && isUp && "border-transparent bg-accent-soft text-ink",
                          !isSel && isDown && "border-[var(--project-accent,var(--color-accent))] text-ink",
                          !isSel && !isUp && !isDown && "border-line text-ink-3 hover:text-ink",
                        )}
                      >
                        <span className="block font-mono text-label">{i.id}</span>
                        {i.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-5 text-[0.875rem] text-ink-2" aria-live="polite">
          {orphan
            ? `${sel} traces back to nothing in the brief. That's what an explicit non-goal looks like — and what an invented requirement would look like too.`
            : `${sel} traces back through ${up.size} item${up.size === 1 ? "" : "s"}; ${down.size} later item${down.size === 1 ? "" : "s"} depend${down.size === 1 ? "s" : ""} on it.`}
        </p>
      </div>
      <figcaption className="mt-3 text-[0.875rem] text-ink-3">
        Fictional brief and artifacts, written to illustrate traceable handoffs — not output from AIDLC.
      </figcaption>
    </figure>
  );
}
