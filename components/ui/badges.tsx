import { stages } from "@/lib/schema";
import type { ProjectMeta } from "@/lib/schema";
import { includeDrafts } from "@/lib/visibility";
import { cn } from "@/lib/utils";

/** Project lifecycle: shipped, prototype, concept… Unknown stages show nothing publicly. */
export function StageBadge({ stage, className }: { stage: ProjectMeta["stage"]; className?: string }) {
  if (!stage) {
    return includeDrafts() ? (
      <span className={cn("font-mono text-label text-gap", className)}>◇ status to confirm</span>
    ) : null;
  }
  const dot = stage === "shipped" || stage === "in-production" ? "bg-accent" : stage === "concept" ? "border border-ink-3" : "bg-ink-3";
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[0.9375rem] text-ink-2", className)}>
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", dot)} />
      {stages[stage]}
    </span>
  );
}

/** Publication status, shown only in previews. */
export function DraftBadge({ status }: { status: "draft" | "review" | "published" }) {
  if (status === "published" || !includeDrafts()) return null;
  return (
    <span className="border border-dashed border-gap/60 bg-gap-soft px-1.5 py-0.5 font-mono text-label uppercase tracking-wider text-gap">
      {status === "draft" ? "Draft" : "In review"}
    </span>
  );
}

/** Required on every visual of confidential professional work. */
export function ReconstructionLabel({ className }: { className?: string }) {
  return (
    <p className={cn("text-[0.875rem] text-ink-3", className)}>
      Illustrative reconstruction — not the actual production application. Synthetic data.
    </p>
  );
}

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center border border-line-strong px-2.5 py-0.5 text-[0.8125rem] text-ink-2", className)}>
      {children}
    </span>
  );
}
