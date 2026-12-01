"use client";

import { useState } from "react";
import { FilterGroup } from "@/components/ui/primitives";

/** Filters server-rendered items by tag. "All" is always available; counts reflect each tag. */
export function FilteredList({
  label,
  tags,
  items,
  empty = "Nothing here yet.",
}: {
  label: string;
  tags: readonly string[];
  items: { key: string; tags: string[]; node: React.ReactNode }[];
  empty?: string;
}) {
  const [tag, setTag] = useState("All");
  const shown = items.filter((i) => tag === "All" || i.tags.includes(tag));
  const options = [
    { value: "All", label: "All", count: items.length },
    ...tags.map((t) => ({ value: t, label: t, count: items.filter((i) => i.tags.includes(t)).length })).filter((o) => o.count > 0),
  ];
  return (
    <div>
      {options.length > 2 && <FilterGroup label={label} value={tag} onChange={setTag} options={options} />}
      <p className="sr-only" aria-live="polite">{shown.length} shown</p>
      <div className="mt-8">
        {shown.length ? shown.map((i) => <div key={i.key}>{i.node}</div>) : <p className="text-ink-2">{empty}</p>}
      </div>
    </div>
  );
}
