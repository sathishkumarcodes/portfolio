"use client";

import { useId, useState } from "react";
import { GapMarker } from "@/components/ui/gap";
import { cn } from "@/lib/utils";

export interface ExplorerItem {
  id: string;
  label: string;
  kicker?: string;
  summary?: string | null;
  /** Labelled fields shown for the selected item. null = content gap (previews only). */
  fields: { label: string; value: string | string[] | null }[];
}

/**
 * List + detail explorer. Keyboard: arrow keys move between items (roving tabindex).
 * Used for agents, journey stages, architecture states and failure modes.
 */
export function Explorer({
  items,
  label,
  caption,
  footnote,
}: {
  items: ExplorerItem[];
  label: string;
  caption?: string;
  footnote?: string;
}) {
  const [index, setIndex] = useState(0);
  const base = useId();
  const current = items[index];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (next == null) return;
    e.preventDefault();
    const n = (next + items.length) % items.length;
    setIndex(n);
    document.getElementById(`${base}-tab-${n}`)?.focus();
  };

  return (
    <figure className="my-10">
      <div className="overflow-hidden border border-line bg-surface md:grid md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        <div role="tablist" aria-label={label} aria-orientation="vertical" className="flex gap-1 overflow-x-auto border-b border-line p-2 md:flex-col md:overflow-visible md:border-b-0 md:border-r">
          {items.map((it, i) => (
            <button
              key={it.id}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls={`${base}-panel`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "shrink-0 px-3 py-2.5 text-left transition-colors",
                i === index ? "bg-paper text-ink" : "text-ink-2 hover:bg-paper/60 hover:text-ink",
              )}
            >
              {it.kicker && <span className="block text-[0.875rem] text-ink-3">{it.kicker}</span>}
              <span className="flex items-center gap-2 text-[0.9375rem] font-medium">
                <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", i === index ? "bg-[var(--project-accent,var(--color-accent))]" : "bg-line-strong")} />
                {it.label}
              </span>
            </button>
          ))}
        </div>
        <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${index}`} className="p-5 md:p-7" tabIndex={0}>
          <p className="font-display text-[1.75rem] leading-tight text-ink">{current.label}</p>
          {current.summary !== undefined && (
            <div className="mt-2 max-w-2xl text-ink-2">{current.summary ?? <GapMarker>One-line summary to confirm</GapMarker>}</div>
          )}
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {current.fields.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-ink">
                  {f.value == null ? (
                    <GapMarker>{f.label}: to confirm</GapMarker>
                  ) : Array.isArray(f.value) ? (
                    <ul className="space-y-1">
                      {f.value.map((v) => (
                        <li key={v} className="flex gap-2"><span aria-hidden className="text-ink-3">–</span>{v}</li>
                      ))}
                    </ul>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {(caption || footnote) && (
        <figcaption className="mt-3 max-w-[30rem] space-y-1 text-[0.875rem] text-ink-3">
          {caption && <p>{caption}</p>}
          {footnote && <p className="text-[0.875rem]">{footnote}</p>}
        </figcaption>
      )}
    </figure>
  );
}
