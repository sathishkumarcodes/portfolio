"use client";

import { useState } from "react";
import { Link as LinkIcon, Check } from "lucide-react";

/** Copies a deep link to a section. Appears on hover/focus next to section headings. */
export function SectionLink({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <a
      href={`#${id}`}
      onClick={async (e) => {
        const url = `${window.location.origin}${window.location.pathname}#${id}`;
        try {
          await navigator.clipboard.writeText(url);
          e.preventDefault();
          history.replaceState(null, "", `#${id}`);
          document.getElementById(id)?.scrollIntoView();
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* fall back to normal navigation */
        }
      }}
      className="ml-3 inline-flex translate-y-[-0.2em] align-middle text-ink-3 opacity-0 transition-opacity hover:text-ink focus-visible:opacity-100 group-hover:opacity-100"
      aria-label={copied ? "Link copied" : "Copy link to this section"}
    >
      {copied ? <Check size={18} aria-hidden /> : <LinkIcon size={18} aria-hidden />}
    </a>
  );
}
