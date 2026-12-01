import { includeDrafts } from "@/lib/visibility";

/** Visible whenever unpublished content can appear, so a preview is never mistaken for the live site. */
export function PreviewBanner() {
  if (!includeDrafts()) return null;
  return (
    <div role="note" className="border-b border-gap/30 bg-gap-soft px-4 py-1.5 text-center font-mono text-[0.75rem] text-gap">
      Preview: includes draft and unreviewed content. Amber markers are content gaps. Production builds show published content only.
    </div>
  );
}
