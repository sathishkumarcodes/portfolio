import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getPosts } from "@/lib/rss";
import { site } from "@/data/site";
import { FeedFallback, PostList } from "@/components/writing/post-list";
import { formatDate } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { MatterPageHeader } from "@/components/home/series";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Writing",
  description: "Writing about products, technology, AI and engineering, published on Substack.",
  alternates: { canonical: "/writing" },
};

export default async function WritingPage() {
  const feed = await getPosts();
  const posts = feed.state === "ok" ? feed.posts : [];
  const [featured] = posts;

  return (
    <>
      <MatterPageHeader
        title="Things I find worth understanding."
        intro={
          <p>
            I write about products, technology, AI, engineering, and occasionally things that don’t fit neatly into any category. Some posts are deep
            dives. Others are questions I’m still figuring out.
          </p>
        }
      />
    <div className="site-container pt-10 md:pt-12">

      {featured ? (
        <>
          <section aria-labelledby="featured-post" className="mt-16">
            <ExternalLink href={featured.url} notice="(opens on Substack in a new tab)" className="group grid gap-8 border-t border-line pt-8 md:grid-cols-12">
              <div className={featured.image ? "md:col-span-7" : "md:col-span-9"}>
                <p className="font-mono text-[0.8125rem] text-ink-3">{featured.date ? formatDate(featured.date) : ""}</p>
                <h2 id="featured-post" className="mt-3 font-display text-[2.5rem] leading-[1.05] text-ink group-hover:text-accent md:text-display">
                  {featured.title}
                </h2>
                {featured.excerpt && <p className="mt-4 max-w-2xl text-[1.0625rem] text-ink-2">{featured.excerpt}</p>}
                <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-ink">
                  Read on Substack <ArrowUpRight size={16} aria-hidden />
                </span>
              </div>
              {featured.image && (
                <div className="relative aspect-[4/3] overflow-hidden border border-line md:col-span-5">
                  <Image src={featured.image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" priority />
                </div>
              )}
            </ExternalLink>
          </section>

          {posts.length > 1 && (
            <section aria-labelledby="latest" className="mt-20">
              <h2 id="latest" className="eyebrow">More writing</h2>
              <div className="mt-4">
                <PostList feed={feed} offset={1} limit={6} />
              </div>
            </section>
          )}

          {posts.length > 7 && (
            <section aria-labelledby="archive" className="mt-20">
              <h2 id="archive" className="eyebrow">Archive</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {posts.slice(7).map((p) => (
                  <li key={p.url}>
                    <ExternalLink href={p.url} className="flex items-baseline justify-between gap-6 py-3 hover:text-accent">
                      <span className="text-ink">{p.title}</span>
                      <span className="shrink-0 font-mono text-[0.8125rem] text-ink-3">{p.date ? formatDate(p.date) : ""}</span>
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      ) : (
        <div className="mt-16"><FeedFallback feed={feed} /></div>
      )}

      {site.links.substack && (
        <section aria-labelledby="subscribe" className="mt-24 border border-line bg-surface p-8 md:p-12">
          <h2 id="subscribe" className="font-display text-[2.25rem] leading-tight text-ink">Get new posts by email.</h2>
          <p className="mt-3 max-w-xl text-ink-2">Subscriptions are handled by Substack. I don’t collect anything on this site.</p>
          <ButtonLink href={`${site.links.substack.replace(/\/$/, "")}/subscribe`} className="mt-6">Subscribe on Substack</ButtonLink>
        </section>
      )}
    </div>
    </>
  );
}
