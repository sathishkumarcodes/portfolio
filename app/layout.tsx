import type { Metadata, Viewport } from "next";
import { Cabin, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PreviewBanner } from "@/components/layout/preview-banner";
import { themeScript } from "@/components/layout/theme-toggle";
import { nav, site } from "@/data/site";
import { projectsOf } from "@/lib/content";
import { includeDrafts } from "@/lib/visibility";
import "./globals.css";

// One humanist sans for the whole series (in the Johnston and Gill tradition); Geist Mono for code only.
const sans = Cabin({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-cabin", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#e2611c" };

/** Nav links only for pages that have something on them in this build (previews show everything). */
function visibleNav() {
  const has: Record<string, boolean> = {
    "/work": projectsOf("professional").length > 0,
    "/builds": projectsOf("independent").length > 0,
    "/writing": Boolean(site.substackFeed) || includeDrafts(),
  };
  return nav.filter((item) => has[item.href] ?? true).map(({ href, label }) => ({ href, label }));
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme is set before paint by themeScript, so React must not warn about the attribute differing.
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus: focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <PreviewBanner />
        <SiteHeader items={visibleNav()} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {site.analyticsDomain && (
          // Optional, cookie-free analytics. Off unless NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set.
          <Script defer data-domain={site.analyticsDomain} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
