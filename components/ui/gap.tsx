import { includeDrafts } from "@/lib/visibility";
import { cn } from "@/lib/utils";

/**
 * A content gap: information only Sathish can supply or approve. Shown as an amber marker in
 * previews. In a production build a Gap must never render: published content with an unresolved
 * gap fails the build instead of shipping a placeholder.
 */
export function Gap({ children, className }: { children: React.ReactNode; className?: string }) {
  if (!includeDrafts()) {
    throw new Error("A <Gap> was rendered in a production build. Resolve it or keep the content unpublished.");
  }
  return <GapMarker className={className}>{children}</GapMarker>;
}

/** Presentational marker, safe for client components (which only render in previews). */
export function GapMarker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "my-1 flex w-fit max-w-full items-start gap-2 border border-dashed border-gap/50 bg-gap-soft px-2.5 py-1.5 font-mono text-[0.75rem] leading-snug text-gap",
        className,
      )}
    >
      <span aria-hidden className="select-none">◇</span>
      <span>
        <span className="sr-only">Content gap: </span>
        {children}
      </span>
    </span>
  );
}

/** Written but awaiting approval. Rendered in previews with a marker; never in production. */
export function Pending({ children, note }: { children: React.ReactNode; note?: string }) {
  if (!includeDrafts()) return null;
  return (
    <div className="relative my-6 border-l-2 border-dashed border-gap/60 pl-4">
      <p className="text-[0.875rem] font-semibold text-gap">Needs your approval{note ? ` · ${note}` : ""}</p>
      {children}
    </div>
  );
}
