/**
 * Site-wide facts and links. Anything set to null is a known content gap (see CONTENT_GAPS.md)
 * and is hidden from the public site until it's provided. Links can be set with environment
 * variables (see .env.example) so they can change without code edits.
 */
const env = (key: string) => {
  const v = process.env[key]?.trim();
  return v ? v : null;
};

/** Canonical URL for metadata, Open Graph, robots and the sitemap. A deploy without one would point them all at localhost. */
function siteUrl() {
  const url = env("NEXT_PUBLIC_SITE_URL");
  if (url) return url.replace(/\/$/, "");
  if (process.env.VERCEL_ENV === "production") {
    throw new Error("NEXT_PUBLIC_SITE_URL must be set for a production deployment.");
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Sathish Balaji Kumar",
  shortName: "Sathish Kumar",
  role: "Product leader, former software engineer, AI builder",
  description:
    "Product leader and former software engineer. Building complex enterprise products, experimenting with AI-powered software, and writing about things worth understanding.",
  url: siteUrl(),
  links: {
    github: "https://github.com/sathishkumarcodes",
    linkedin: env("LINKEDIN_URL") ?? "https://www.linkedin.com/in/sbkumar1",
    substack: env("SUBSTACK_URL"),
    email: env("CONTACT_EMAIL"),
    resume: env("RESUME_URL"), // e.g. /resume.pdf once a public resume is added to /public
  },
  substackFeed: env("SUBSTACK_FEED_URL") ?? (env("SUBSTACK_URL") ? `${env("SUBSTACK_URL")!.replace(/\/$/, "")}/feed` : null),
  analyticsDomain: env("NEXT_PUBLIC_PLAUSIBLE_DOMAIN"),
} as const;

/** Work and Builds mirror the homepage bands; decisions live inside each case study. The resume is in the footer and contact links. */
export const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/builds", label: "Builds" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
] as const;

/** The capability lenses on the homepage. Projects opt in via their `capabilities` field. */
export const capabilities = [
  { id: "product-leadership", label: "Product Leadership", blurb: "Setting direction for complex products and the teams that build them." },
  { id: "ai-products", label: "AI Products", blurb: "Deciding where models help, where rules are better, and how to tell the difference." },
  { id: "technical-pm", label: "Technical PM", blurb: "Architecture, data and migration decisions made with engineering, not handed to it." },
  { id: "customer-experience", label: "Customer Experience", blurb: "Making complicated processes understandable for the people who live in them." },
  { id: "independent-building", label: "Independent Building", blurb: "Software I build myself to understand a problem properly." },
] as const;

export type CapabilityId = (typeof capabilities)[number]["id"];
