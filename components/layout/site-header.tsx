"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

/** The longest matching nav item wins, so /work/decisions marks Decisions, not Work. */
function activeHref(pathname: string, items: NavItem[]) {
  const matches = items.filter((i) => (i.href === "/" ? pathname === "/" : pathname === i.href || pathname.startsWith(`${i.href}/`)));
  return matches.sort((a, b) => b.href.length - a.href.length)[0]?.href ?? null;
}

export type NavItem = { href: string; label: string };

/** `items` comes from the server layout, already filtered to pages that have content. */
export function SiteHeader({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = activeHref(pathname, items);
  const home = pathname === "/";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    // Orange only on the homepage, where it joins the cover band; elsewhere a white bar with a thin orange rule.
    <header className={cn("sticky top-0 z-40", home ? "bg-series-orange text-on-orange" : "border-b-4 border-series-orange bg-paper text-ink")}>
      <div className="site-container flex h-16 items-center justify-between gap-6">
        {/* On the home page the cover itself carries the name, so the wordmark is hidden there (space kept so the nav doesn't jump). */}
        <Link
          href="/"
          className={cn("-my-2 py-2 text-[1.25rem] font-semibold leading-none tracking-tight", pathname === "/" && "invisible")}
          aria-hidden={pathname === "/" ? true : undefined}
          tabIndex={pathname === "/" ? -1 : undefined}
        >
          {site.shortName}
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {items.filter((item) => item.href !== "/").map((item) => {
              const active = item.href === current;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block px-3 py-2 text-[0.9375rem] transition-colors",
                      active ? "font-semibold" : "hover:underline hover:underline-offset-4",
                    )}
                  >
                    {item.label}
                    <span className={cn("absolute inset-x-3 bottom-1 h-px origin-left bg-current transition-transform", active ? "scale-x-100" : "scale-x-0")} aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
        <ThemeToggle className="inline-flex h-11 w-11 items-center justify-center hover:bg-current/10" />
        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Primary" hidden={!open} className={cn("border-t md:hidden", home ? "border-on-orange/20 bg-series-orange" : "border-line bg-paper")}>
        <ul className="site-container flex flex-col py-2">
          {items.map((item) => {
            const active = item.href === current;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("block py-3 text-lg", active && "font-semibold underline underline-offset-4")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
