import type { Metadata } from "next";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { pageContent } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";
import { includeDrafts } from "@/lib/visibility";
import { Gap } from "@/components/ui/gap";
import { Toc } from "@/components/case-study/toc";
import { tocOf } from "@/lib/content";
import { DraftBadge } from "@/components/ui/badges";
import { MatterPageHeader } from "@/components/home/series";

export const metadata: Metadata = {
  title: "About",
  description: "An engineer who became a product leader: career, working principles, what I’m exploring, and how to reach me.",
  alternates: { canonical: "/about" },
};

const PHOTO = "/images/portrait.jpg";

export default async function AboutPage() {
  const page = pageContent("about");
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", PHOTO));
  const body = page ? await renderMDX(page.body) : null;

  return (
    <>
      <MatterPageHeader
        title="An engineer who became a product leader."
        aside={
          hasPhoto ? (
            <Image src={PHOTO} alt="Sathish Balaji Kumar" width={600} height={750} className="aspect-[4/5] w-full object-cover" priority />
          ) : includeDrafts() ? (
            <div className="flex aspect-[4/5] items-center justify-center border border-dashed border-paper/40 p-4">
              <Gap>Photo → public{PHOTO}</Gap>
            </div>
          ) : undefined
        }
      >
        {page && <div className="mt-4"><DraftBadge status={page.status as "draft" | "review" | "published"} /></div>}
      </MatterPageHeader>
    <div className="site-container">

      {body ? (
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24"><Toc items={tocOf(page!.body)} /></div>
          </aside>
          <div className="prose-editorial min-w-0 lg:col-span-9">{body}</div>
        </div>
      ) : (
        <p className="mt-10 max-w-2xl text-[1.1875rem] text-ink-2">
          I’m a product leader and former software engineer. I build complex enterprise products, experiment with AI-powered software, and write about
          things I find interesting.
        </p>
      )}
    </div>
    </>
  );
}
