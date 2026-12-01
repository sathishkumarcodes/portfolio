import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { FeedResult } from "@/lib/rss";
import { site } from "@/data/site";
import { formatDate } from "@/lib/utils";
import { includeDrafts } from "@/lib/visibility";
import { Gap } from "@/components/ui/gap";
import { ExternalLink } from "@/components/ui/external-link";

/** What to show when there are no posts to list. Never invents posts. */
export function FeedFallback({ feed }: { feed: FeedResult }) {
  if (feed.state === "unconfigured") {
    return includeDrafts() ? <Gap>Set SUBSTACK_URL in .env.local to show your latest posts</Gap> : null;
  }
  return (
    <p className="max-w-xl text-ink-2">
      My latest posts couldn’t be loaded just now.
      {site.links.substack && (
        <>
          {" "}
          You can read them on{" "}
          <ExternalLink href={site.links.substack} className="link-underline text-ink">Substack</ExternalLink>.
        </>
      )}
    </p>
  );
}

/** Editorial list of posts: date, title, excerpt, optional image. */
export function PostList({ feed, limit, offset = 0 }: { feed: FeedResult; limit?: number; offset?: number }) {
  if (feed.state !== "ok" || feed.posts.length === 0) {
    return feed.state === "ok" ? <p className="text-ink-2">No posts yet.</p> : <FeedFallback feed={feed} />;
  }
  const posts = feed.posts.slice(offset, limit ? offset + limit : undefined);
  return (
    <ol className="divide-y divide-line border-y border-line">
      {posts.map((p) => (
        <li key={p.url}>
          <ExternalLink href={p.url} notice="(opens on Substack in a new tab)" className="group grid gap-4 py-7 md:grid-cols-12 md:gap-8">
            <span className="font-mono text-[0.8125rem] text-ink-3 md:col-span-2 md:pt-2">{p.date ? formatDate(p.date) : ""}</span>
            <span className="md:col-span-7">
              <span className="flex items-start gap-2 font-display text-[1.75rem] leading-tight text-ink group-hover:text-accent">
                {p.title}
                <ArrowUpRight size={18} aria-hidden className="mt-2 shrink-0 text-ink-3 transition-colors group-hover:text-accent" />
              </span>
              {p.excerpt && <span className="mt-2 block text-ink-2">{p.excerpt}</span>}
            </span>
            {p.image && (
              <span className="relative hidden aspect-[4/3] overflow-hidden border border-line md:col-span-3 md:block">
                <Image src={p.image} alt="" fill sizes="25vw" className="object-cover" />
              </span>
            )}
          </ExternalLink>
        </li>
      ))}
    </ol>
  );
}
