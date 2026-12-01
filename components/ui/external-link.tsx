/**
 * A link that may leave the site. http(s) links open in a new tab and say so to screen readers
 * (see DESIGN_SYSTEM.md, Accessibility). Other hrefs (mailto:, /resume.pdf) render as plain links.
 */
export function ExternalLink({
  href,
  children,
  notice = "(opens in a new tab)",
  ...rest
}: React.ComponentProps<"a"> & { href: string; notice?: string }) {
  if (!/^https?:\/\//.test(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> {notice}</span>
    </a>
  );
}
