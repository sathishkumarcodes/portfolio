"use client";

import { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger, FilterGroup } from "@/components/ui/primitives";
import { GapMarker } from "@/components/ui/gap";
import { cn } from "@/lib/utils";

/*
 * A synthetic audit workspace. Every case, provider, document and finding below is invented for
 * illustration. It shows the *shape* of the problem (queueing, reviewing, quality checking),
 * not GSAT's real screens, rules or data.
 */

type Case = { id: string; type: string; provider: string; amount: number; due: number; flag?: string; assignee: string; status: "New" | "In review" | "Ready for QA" };

const CASES: Case[] = [
  { id: "C-1042", type: "Outpatient", provider: "Provider 014", amount: 4820, due: 1, flag: "Missing document", assignee: "R. Lee", status: "In review" },
  { id: "C-1043", type: "Inpatient", provider: "Provider 203", amount: 18240, due: 2, assignee: "Unassigned", status: "New" },
  { id: "C-1047", type: "Professional", provider: "Provider 088", amount: 960, due: 3, assignee: "M. Ortiz", status: "Ready for QA" },
  { id: "C-1051", type: "Inpatient", provider: "Provider 203", amount: 22110, due: 5, flag: "Prior finding", assignee: "R. Lee", status: "New" },
  { id: "C-1055", type: "Outpatient", provider: "Provider 151", amount: 3370, due: 6, assignee: "A. Chen", status: "In review" },
  { id: "C-1058", type: "Professional", provider: "Provider 014", amount: 1210, due: 9, assignee: "Unassigned", status: "New" },
];

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export interface WorkspaceNotes {
  queue: string | null;
  review: string | null;
  quality: string | null;
  /** Guiding questions shown while a note is still missing. */
  prompts?: { queue?: string; review?: string; quality?: string };
}

function Reasoning({ text, prompt }: { text: string | null; prompt?: string }) {
  return (
    <aside className="border-t border-line bg-paper px-4 py-4 md:px-6">
      <p className="eyebrow" style={{ color: "var(--project-accent-text)" }}>Design reasoning</p>
      {text ? <p className="mt-1.5 max-w-3xl text-[0.9375rem] text-ink-2">{text}</p> : <GapMarker className="mt-1.5">{prompt ?? "Your reasoning for this view"}</GapMarker>}
    </aside>
  );
}

export function AuditWorkspace({ notes }: { notes: WorkspaceNotes }) {
  const [tab, setTab] = useState("queue");
  const [filter, setFilter] = useState<"all" | "week" | "flagged">("all");
  const [selected, setSelected] = useState(CASES[0].id);
  const rows = useMemo(
    () => CASES.filter((c) => (filter === "week" ? c.due <= 7 : filter === "flagged" ? !!c.flag : true)).sort((a, b) => a.due - b.due),
    [filter],
  );
  const current = CASES.find((c) => c.id === selected)!;

  return (
    <figure className="my-10">
      <div className="overflow-hidden border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 md:px-6">
          <span className="text-[0.875rem] text-ink-3">Audit workspace · synthetic</span>
          <span className="font-mono text-label text-ink-3">{CASES.length} cases</span>
        </div>
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="px-3 md:px-5">
            <TabsTrigger value="queue">Work queue</TabsTrigger>
            <TabsTrigger value="review">Case review</TabsTrigger>
            <TabsTrigger value="quality">Quality review</TabsTrigger>
          </TabsList>

          <TabsContent value="queue">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
              <FilterGroup
                label="Queue filter"
                value={filter}
                onChange={setFilter}
                options={[
                  { value: "all", label: "All", count: CASES.length },
                  { value: "week", label: "Due this week", count: CASES.filter((c) => c.due <= 7).length },
                  { value: "flagged", label: "Flagged", count: CASES.filter((c) => c.flag).length },
                ]}
              />
              <span className="text-[0.8125rem] text-ink-3">Sorted by due date</span>
            </div>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Work queue (synthetic cases)">
              <table className="w-full min-w-[640px] text-left text-[0.9rem]">
                <thead>
                  <tr className="border-y border-line bg-paper">
                    {["Case", "Type", "Provider", "Billed", "Due", "Assignee", "Status"].map((h) => (
                      <th key={h} scope="col" className="px-4 py-2 font-normal first:pl-6"><span className="eyebrow">{h}</span></th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((c) => (
                    <tr key={c.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-2.5 pl-6">
                        <button type="button" className="font-mono text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink" onClick={() => { setSelected(c.id); setTab("review"); }}>
                          {c.id}
                        </button>
                        {c.flag && <span className="ml-2 rounded-full bg-gap-soft px-2 py-0.5 text-label text-gap">{c.flag}</span>}
                      </td>
                      <td className="px-4 py-2.5 text-ink-2">{c.type}</td>
                      <td className="px-4 py-2.5 text-ink-2">{c.provider}</td>
                      <td className="px-4 py-2.5 tabular-nums text-ink-2">{money(c.amount)}</td>
                      <td className={cn("px-4 py-2.5 tabular-nums", c.due <= 2 ? "text-ink font-medium" : "text-ink-2")}>{c.due}d</td>
                      <td className="px-4 py-2.5 text-ink-2">{c.assignee}</td>
                      <td className="px-4 py-2.5 text-ink-2">{c.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Reasoning text={notes.queue} prompt={notes.prompts?.queue} />
          </TabsContent>

          <TabsContent value="review">
            <div className="grid gap-0 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <div className="border-b border-line p-4 md:border-b-0 md:border-r md:p-6">
                <p className="eyebrow">Case {current.id} · {current.type} · {current.provider}</p>
                <div className="mt-3 space-y-2">
                  {["Claim summary", "Itemized bill", "Supporting record excerpt"].map((d, i) => (
                    <div key={d} className={cn(" border px-3 py-2.5", i === 1 ? "border-ink/30 bg-paper" : "border-line")}>
                      <p className="text-[0.9375rem] text-ink">{d}</p>
                      <div className="mt-2 space-y-1.5" aria-hidden>
                        {[90, 76, 84].map((w, k) => <div key={k} className="h-1.5 rounded-full bg-line" style={{ width: `${w - i * 8}%` }} />)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <form className="space-y-4 p-4 md:p-6" onSubmit={(e) => e.preventDefault()} aria-label="Review checklist (synthetic)">
                <p className="eyebrow">Review checklist</p>
                {["Documentation supports the billed services", "Required documents are present", "No conflict with a prior finding"].map((q) => (
                  <fieldset key={q} className="space-y-1.5">
                    <legend className="text-[0.9375rem] text-ink">{q}</legend>
                    <div className="flex gap-2">
                      {["Yes", "No", "Unclear"].map((a) => (
                        <label key={a} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[0.85rem] text-ink-2 has-[:checked]:border-ink has-[:checked]:text-ink">
                          <input type="radio" name={q} value={a} className="accent-[var(--project-accent,var(--color-accent))]" />
                          {a}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
                <label className="block">
                  <span className="text-[0.9375rem] text-ink">Reviewer note</span>
                  <textarea rows={2} className="mt-1.5 w-full border border-line bg-paper px-3 py-2 text-[0.9375rem]" placeholder="Why this finding? Cite the document and section." />
                </label>
              </form>
            </div>
            <Reasoning text={notes.review} prompt={notes.prompts?.review} />
          </TabsContent>

          <TabsContent value="quality">
            <div className="overflow-x-auto p-4 md:p-6" tabIndex={0} role="region" aria-label="Quality review (synthetic)">
              <p className="text-[0.9375rem] text-ink-2">A sample of completed cases is re-reviewed. Disagreements go back to the reviewer with a reason, not just a score.</p>
              <table className="mt-4 w-full min-w-[560px] text-left text-[0.9rem]">
                <thead>
                  <tr className="border-b border-line">
                    {["Case", "Reviewer finding", "QA finding", "Result"].map((h) => (
                      <th key={h} scope="col" className="py-2 pr-4 font-normal"><span className="eyebrow">{h}</span></th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["C-0977", "Supported", "Supported", "Agree"],
                    ["C-0981", "Not supported", "Supported", "Returned with reason"],
                    ["C-0990", "Supported", "Supported", "Agree"],
                    ["C-0994", "Unclear", "Not supported", "Returned with reason"],
                  ].map(([id, a, b, r]) => (
                    <tr key={id} className="border-b border-line last:border-0">
                      <td className="py-2.5 pr-4 font-mono text-ink">{id}</td>
                      <td className="py-2.5 pr-4 text-ink-2">{a}</td>
                      <td className="py-2.5 pr-4 text-ink-2">{b}</td>
                      <td className={cn("py-2.5", r === "Agree" ? "text-ink-2" : "text-ink font-medium")}>{r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Reasoning text={notes.quality} prompt={notes.prompts?.quality} />
          </TabsContent>
        </Tabs>
      </div>
      <figcaption className="mt-3 text-[0.875rem] text-ink-3">
        Illustrative reconstruction — not the actual production application. Synthetic data; no real cases, providers or rules.
      </figcaption>
    </figure>
  );
}
