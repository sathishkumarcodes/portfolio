import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { decisionSchema, projectSchema, type DecisionMeta, type ProjectMeta } from "./schema";
import { isVisible } from "./visibility";
import { slugify } from "./utils";

/**
 * Content lives in /content as MDX files with typed frontmatter. Adding a project means adding
 * a file: layouts read everything from here. Only visible (published, or drafts in development)
 * entries are ever returned, so unpublished content can't leak into listings, routes or metadata.
 */
const ROOT = path.join(process.cwd(), "content");

export interface Entry<M> {
  meta: M;
  body: string;
  toc: { id: string; title: string }[];
}

function read<M>(dir: string, schema: { parse: (v: unknown) => M }): Entry<M>[] {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(abs, f), "utf8");
      const { data, content } = matter(raw);
      let meta: M;
      try {
        meta = schema.parse(data);
      } catch (e) {
        throw new Error(`Invalid frontmatter in content/${dir}/${f}: ${(e as Error).message}`);
      }
      return { meta, body: content, toc: tocOf(content) };
    });
}

/** Level-2 headings become the sticky table of contents and deep-link targets. */
export function tocOf(body: string) {
  return [...body.matchAll(/^##\s+(.+?)\s*$/gm)].map((m) => {
    const title = m[1].replace(/[*_`]/g, "");
    return { id: slugify(title), title };
  });
}

export function allProjects(): Entry<ProjectMeta>[] {
  return [...read("professional", projectSchema), ...read("independent", projectSchema)]
    .filter((e) => isVisible(e.meta.status))
    .sort((a, b) => a.meta.order - b.meta.order);
}

export function projectsOf(kind: ProjectMeta["kind"]) {
  return allProjects().filter((p) => p.meta.kind === kind);
}

export function getProject(kind: ProjectMeta["kind"], slug: string) {
  return projectsOf(kind).find((p) => p.meta.slug === slug) ?? null;
}

export function projectBySlug(slug: string) {
  return allProjects().find((p) => p.meta.slug === slug) ?? null;
}

export function projectHref(meta: Pick<ProjectMeta, "kind" | "slug">) {
  return meta.kind === "professional" ? `/work/${meta.slug}` : `/builds/${meta.slug}`;
}

export function allDecisions(): Entry<DecisionMeta>[] {
  return read("decisions", decisionSchema)
    .filter((e) => isVisible(e.meta.status))
    .sort((a, b) => a.meta.order - b.meta.order);
}

/** A standalone page body (about, etc.). */
export function pageContent(name: string): { status: string; body: string; data: Record<string, unknown> } | null {
  const file = path.join(ROOT, "pages", `${name}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const status = (data.status as "draft" | "review" | "published") ?? "draft";
  if (!isVisible(status)) return null;
  return { status, body: content, data };
}

/** Every file, regardless of status. For tests and the content audit only. */
export function rawContentFiles() {
  const out: { file: string; raw: string }[] = [];
  for (const dir of ["professional", "independent", "decisions", "pages"]) {
    const abs = path.join(ROOT, dir);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs).filter((x) => x.endsWith(".mdx"))) {
      out.push({ file: `${dir}/${f}`, raw: fs.readFileSync(path.join(abs, f), "utf8") });
    }
  }
  return out;
}
