"use client";

import { useId, useMemo, useState } from "react";
import { GapMarker } from "@/components/ui/gap";

/**
 * Compare approaches across criteria with adjustable priorities. Ratings are 1–3 or null.
 * While any rating is null the ranking isn't computed: the comparison isn't real until it is.
 */
export function WeightedComparison({
  criteria,
  options,
  caption,
}: {
  criteria: string[];
  options: { name: string; ratings: (number | null)[] }[];
  caption?: string;
}) {
  const [weights, setWeights] = useState<number[]>(criteria.map(() => 2));
  const complete = options.every((o) => o.ratings.length === criteria.length && o.ratings.every((r) => r != null));
  const ranked = useMemo(() => {
    if (!complete) return null;
    const max = weights.reduce((s, w) => s + w * 3, 0) || 1;
    return options
      .map((o) => ({ name: o.name, score: Math.round((o.ratings.reduce<number>((s, r, i) => s + (r ?? 0) * weights[i], 0) / max) * 100) }))
      .sort((a, b) => b.score - a.score);
  }, [complete, options, weights]);
  const base = useId();

  return (
    <figure className="my-10">
      <div className="grid gap-6 border border-line bg-surface p-5 md:grid-cols-2 md:p-6">
        <fieldset>
          <legend className="eyebrow">How much each criterion matters</legend>
          <div className="mt-3 space-y-3">
            {criteria.map((c, i) => (
              <div key={c} className="flex items-center justify-between gap-4">
                <label htmlFor={`${base}-${i}`} className="text-[0.9375rem] text-ink">{c}</label>
                <select
                  id={`${base}-${i}`}
                  value={weights[i]}
                  onChange={(e) => setWeights((w) => w.map((x, k) => (k === i ? Number(e.target.value) : x)))}
                  className="border border-line bg-paper px-2 py-1 text-[0.875rem]"
                >
                  <option value={0}>Ignore</option>
                  <option value={1}>Low</option>
                  <option value={2}>Medium</option>
                  <option value={3}>High</option>
                </select>
              </div>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite">
          <p className="eyebrow">Result</p>
          {ranked ? (
            <ol className="mt-3 space-y-3">
              {ranked.map((r, i) => (
                <li key={r.name}>
                  <div className="flex justify-between text-[0.9375rem]">
                    <span className={i === 0 ? "font-medium text-ink" : "text-ink-2"}>{r.name}</span>
                    <span className="font-mono text-ink-2">{r.score}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-line">
                    <div className="h-1.5 rounded-full" style={{ width: `${r.score}%`, background: "var(--project-accent, var(--color-accent))" }} />
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="mt-3 space-y-2">
              <p className="text-[0.9375rem] text-ink-2">The approaches are listed, but their ratings haven’t been confirmed, so no ranking is shown.</p>
              <GapMarker>Rate each approach 1–3 on every criterion (from the actual evaluation)</GapMarker>
              <ul className="text-[0.9375rem] text-ink">{options.map((o) => <li key={o.name}>– {o.name}</li>)}</ul>
            </div>
          )}
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-[0.875rem] text-ink-3">{caption}</figcaption>}
    </figure>
  );
}
