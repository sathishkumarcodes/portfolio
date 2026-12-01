import type { MetadataRoute } from "next";
import { allProjects, projectHref } from "@/lib/content";
import { site } from "@/data/site";

/** Only published (visible) content is listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/work", "/builds", "/work/decisions", "/writing", "/about", "/resume"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now })),
    ...allProjects().map((p) => ({ url: `${site.url}${projectHref(p.meta)}`, lastModified: now })),
  ];
}
