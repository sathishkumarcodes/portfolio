"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky section navigation. Highlights the section in view; every entry is a deep link. */
export function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!headings.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    headings.forEach((h) => obs.observe(h));
    return () => obs.disconnect();
  }, [items]);

  if (!items.length) return null;
  return (
    <nav aria-label="On this page" className="text-[0.8125rem]">
      <p className="eyebrow mb-3">On this page</p>
      <ol className="space-y-0.5 border-l border-line">
        {items.map((i, n) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={cn(
                "-ml-px flex gap-2 border-l py-1 pl-3 leading-snug transition-colors",
                active === i.id ? "border-[var(--project-accent,var(--color-accent))] text-ink" : "border-transparent text-ink-3 hover:text-ink",
              )}
            >
              <span className="font-mono text-label tabular-nums pt-px">{String(n + 1).padStart(2, "0")}</span>
              <span>{i.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
