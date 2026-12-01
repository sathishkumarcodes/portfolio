import { ButtonLink } from "@/components/ui/button";
import { projectsOf } from "@/lib/content";

export default function NotFound() {
  const hasWork = projectsOf("professional").length > 0;
  return (
    <div className="site-container py-24 md:py-32">
      <h1 className="max-w-3xl font-display text-hero-sm text-ink md:text-[4.5rem] md:leading-[1.03]">This page doesn’t exist.</h1>
      <p className="mt-6 max-w-xl text-[1.1875rem] text-ink-2">It may have moved, or it isn’t published yet. (Error 404)</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        {hasWork && <ButtonLink href="/work" variant="secondary">See the work</ButtonLink>}
      </div>
    </div>
  );
}
