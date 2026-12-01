import { XMLParser } from "fast-xml-parser";
import { site } from "@/data/site";

export interface Post {
  title: string;
  url: string;
  date: string | null; // ISO
  excerpt: string;
  image: string | null;
}

export type FeedResult =
  | { state: "ok"; posts: Post[] }
  | { state: "unconfigured" }
  | { state: "error"; message: string };

const REVALIDATE_SECONDS = 60 * 60;

function stripHtml(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "’")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function excerptOf(text: string, max = 220) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const asArray = <T,>(v: T | T[] | undefined): T[] => (v == null ? [] : Array.isArray(v) ? v : [v]);
const str = (v: unknown) => (typeof v === "string" ? v : typeof v === "object" && v && "#text" in v ? String((v as { "#text": unknown })["#text"]) : "");

/** Parse an RSS 2.0 document (Substack's format). Pure; exported for tests. */
export function parseFeed(xml: string): Post[] {
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_", cdataPropName: false });
  const doc = parser.parse(xml);
  const items = asArray(doc?.rss?.channel?.item);
  return items
    .map((item: Record<string, unknown>) => {
      const enclosure = item.enclosure as Record<string, string> | undefined;
      const encoded = str(item["content:encoded"]);
      const imgInBody = encoded.match(/<img[^>]+src="([^"]+)"/)?.[1] ?? null;
      const date = str(item.pubDate);
      const parsed = date ? new Date(date) : null;
      return {
        title: stripHtml(str(item.title)),
        url: str(item.link),
        date: parsed && !Number.isNaN(parsed.getTime()) ? parsed.toISOString() : null,
        excerpt: excerptOf(stripHtml(str(item.description) || encoded)),
        image: enclosure?.["@_url"] ?? imgInBody,
      };
    })
    .filter((p) => p.title && /^https?:\/\//.test(p.url));
}

/** Latest posts from the configured Substack feed. Never throws; never invents posts. */
export async function getPosts(): Promise<FeedResult> {
  const feed = site.substackFeed;
  if (!feed) return { state: "unconfigured" };
  try {
    const res = await fetch(feed, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "application/rss+xml, application/xml" },
    });
    if (!res.ok) return { state: "error", message: `Feed responded ${res.status}` };
    const posts = parseFeed(await res.text());
    return { state: "ok", posts };
  } catch (e) {
    return { state: "error", message: (e as Error).message };
  }
}
