import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "text";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-series-orange hover:text-on-orange px-5 py-2.5 font-semibold",
  secondary: "border-2 border-ink text-ink hover:border-on-orange hover:bg-series-orange hover:text-on-orange px-5 py-2 font-semibold",
  text: "font-semibold text-ink underline decoration-series-orange decoration-2 underline-offset-[6px] hover:decoration-ink",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const external = /^https?:\/\//.test(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const cls = cn("group inline-flex items-center gap-2 text-[0.9375rem] font-medium transition-colors", styles[variant], className);
  const inner = (
    <>
      {children}
      <Icon size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
