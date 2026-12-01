import { site } from "@/data/site";
import { includeDrafts } from "@/lib/visibility";
import { Gap } from "@/components/ui/gap";
import { ExternalLink } from "@/components/ui/external-link";

export function contactLinks() {
  const l = site.links;
  return [
    l.email && { label: "Email", href: `mailto:${l.email}` },
    l.linkedin && { label: "LinkedIn", href: l.linkedin },
    { label: "GitHub", href: l.github },
    l.substack && { label: "Substack", href: l.substack },
    l.resume && { label: "Resume", href: l.resume },
  ].filter(Boolean) as { label: string; href: string }[];
}

export function SiteFooter() {
  const missing = [
    !site.links.email && "contact email",
    !site.links.linkedin && "LinkedIn URL",
    !site.links.substack && "Substack URL",
    !site.links.resume && "resume link",
  ].filter(Boolean);
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="site-container grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-[1.75rem] font-semibold leading-tight">{site.name}</p>
          <p className="mt-2 max-w-sm">Decisions, professional work, and the software I build myself.</p>
        </div>
        <nav aria-label="Elsewhere" className="md:col-span-4 md:col-start-9">
          <p className="eyebrow text-paper/80">Elsewhere</p>
          <ul className="mt-3 space-y-2">
            {contactLinks().map((l) => (
              <li key={l.label}>
                <ExternalLink href={l.href} className="-my-1 inline-block py-1 underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
                  {l.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          {includeDrafts() && missing.length > 0 && <Gap className="mt-4">Add {missing.join(", ")} in .env.local</Gap>}
        </nav>
      </div>
      <div className="site-container flex flex-wrap justify-between gap-2 border-t border-paper/20 py-5 text-meta">
        <span>© {new Date().getFullYear()} {site.name}</span>
      </div>
    </footer>
  );
}
