"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/*
 * An architecture diagram where each module links to the files behind it, and each relationship
 * says whether it was found by static analysis or inferred by a model. Synthetic repository.
 */
type Node = { id: string; label: string; x: number; y: number; files: string[]; summary: string };
type Edge = { from: string; to: string; how: "static" | "inferred"; why: string };

const NODES: Node[] = [
  { id: "api", label: "api", x: 90, y: 50, files: ["api/routes.py", "api/schemas.py"], summary: "HTTP endpoints and request/response models." },
  { id: "svc", label: "services", x: 260, y: 50, files: ["services/orders.py", "services/billing.py"], summary: "Business operations called by the API." },
  { id: "db", label: "db", x: 430, y: 50, files: ["db/models.py", "db/session.py"], summary: "ORM models and database session." },
  { id: "jobs", label: "jobs", x: 175, y: 150, files: ["jobs/nightly_invoices.py"], summary: "Scheduled batch work." },
  { id: "ext", label: "payments client", x: 380, y: 150, files: ["clients/payments.py"], summary: "Wrapper around an external payments API." },
];
const EDGES: Edge[] = [
  { from: "api", to: "svc", how: "static", why: "routes.py imports services.orders" },
  { from: "svc", to: "db", how: "static", why: "orders.py and billing.py import db.models" },
  { from: "jobs", to: "svc", how: "static", why: "nightly_invoices.py calls services.billing" },
  { from: "svc", to: "ext", how: "inferred", why: "billing.py builds payment requests; the client is chosen at runtime by config, so the link is inferred" },
];

export function RepoGraph() {
  const [sel, setSel] = useState("svc");
  const node = NODES.find((n) => n.id === sel)!;
  const edges = EDGES.filter((e) => e.from === sel || e.to === sel);
  const at = (id: string) => NODES.find((n) => n.id === id)!;
  return (
    <figure className="my-10">
      <div className="grid overflow-hidden border border-line bg-surface md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="border-b border-line p-4 md:border-b-0 md:border-r">
          <svg viewBox="0 0 520 200" className="h-auto w-full" role="group" aria-label="Module diagram">
            {EDGES.map((e) => {
              const a = at(e.from), b = at(e.to);
              const hot = e.from === sel || e.to === sel;
              return <line key={`${e.from}-${e.to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={hot ? "var(--project-accent,var(--color-accent))" : "var(--color-line-strong)"} strokeWidth={hot ? 1.75 : 1.25} strokeDasharray={e.how === "inferred" ? "5 4" : undefined} />;
            })}
            {NODES.map((n) => (
              <g key={n.id} role="button" tabIndex={0} aria-pressed={n.id === sel} aria-label={`${n.label} module`} onClick={() => setSel(n.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(n.id))} className="group cursor-pointer outline-none">
                <rect x={n.x - 56} y={n.y - 21} width={112} height={42} rx={7} fill="none" stroke="var(--color-accent)" strokeWidth={2} className="opacity-0 group-focus-visible:opacity-100" aria-hidden />
                <rect x={n.x - 52} y={n.y - 17} width={104} height={34} rx={5} fill={n.id === sel ? "var(--color-ink)" : "var(--color-paper)"} stroke={n.id === sel ? "var(--color-ink)" : "var(--color-line-strong)"} />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={13} fill={n.id === sel ? "var(--color-paper)" : "var(--color-ink)"} fontFamily="monospace">{n.label}</text>
              </g>
            ))}
          </svg>
          <p className="mt-2 text-[0.8125rem] text-ink-3">Solid: found by static analysis. Dashed: inferred by the model, with lower confidence.</p>
        </div>
        <div className="p-5" aria-live="polite">
          <p className="font-mono text-[0.9375rem] text-ink">{node.label}</p>
          <p className="mt-1 text-[0.9375rem] text-ink-2">{node.summary}</p>
          <p className="eyebrow mt-4">Files</p>
          <ul className="mt-1 font-mono text-[0.8125rem] text-ink">{node.files.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="eyebrow mt-4">Relationships</p>
          <ul className="mt-1 space-y-2">
            {edges.map((e) => (
              <li key={`${e.from}-${e.to}`} className="text-[0.875rem] text-ink-2">
                <span className={cn("mr-1.5 text-[0.8125rem] font-semibold", e.how === "inferred" ? "text-gap" : "text-ink-3")}>{e.how}</span>
                {at(e.from).label} → {at(e.to).label}: {e.why}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-[0.875rem] text-ink-3">Synthetic repository for illustration.</figcaption>
    </figure>
  );
}
