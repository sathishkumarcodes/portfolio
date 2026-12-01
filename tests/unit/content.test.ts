import { afterEach, describe, expect, it, vi } from "vitest";
import matter from "gray-matter";
import { allDecisions, allProjects, rawContentFiles, tocOf } from "@/lib/content";
import { includeDrafts } from "@/lib/visibility";

afterEach(() => vi.unstubAllEnvs());

function asProduction() {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("INCLUDE_DRAFTS", "");
}
function asPreview() {
  vi.stubEnv("NODE_ENV", "development");
}

describe("content files", () => {
  it("all frontmatter is valid (parsing throws on invalid files)", () => {
    asPreview();
    expect(allProjects().length).toBeGreaterThanOrEqual(10);
    expect(allDecisions().length).toBeGreaterThanOrEqual(7);
  });

  it("professional and independent work stay separate, with unique slugs", () => {
    asPreview();
    const projects = allProjects();
    const slugs = projects.map((p) => p.meta.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of ["gsat", "dcs", "provider-portal", "aidlc", "audit-pricer"]) {
      expect(projects.find((p) => p.meta.slug === s)?.meta.kind).toBe("professional");
    }
    for (const s of ["jobjury", "ib-builder", "repoexplainer", "moona", "onegoodthing"]) {
      expect(projects.find((p) => p.meta.slug === s)?.meta.kind).toBe("independent");
    }
  });

  it("AIDLC is professional and a proof of concept, never presented as a personal project or production", () => {
    asPreview();
    const aidlc = allProjects().find((p) => p.meta.slug === "aidlc")!;
    expect(aidlc.meta.kind).toBe("professional");
    expect(aidlc.meta.stage).toBe("proof-of-concept");
  });

  it("every professional project is marked confidential (visuals are reconstructions)", () => {
    asPreview();
    for (const p of allProjects().filter((p) => p.meta.kind === "professional")) {
      expect(p.meta.confidential, p.meta.slug).toBe(true);
    }
  });

  it("related projects and decision projects point at real projects", () => {
    asPreview();
    const slugs = new Set(allProjects().map((p) => p.meta.slug));
    for (const p of allProjects()) for (const r of p.meta.related) expect(slugs.has(r), `${p.meta.slug} → ${r}`).toBe(true);
    for (const d of allDecisions()) expect(slugs.has(d.meta.project), d.meta.slug).toBe(true);
  });

  it("table-of-contents ids are unique within each case study (deep links work)", () => {
    asPreview();
    for (const p of allProjects()) {
      const ids = tocOf(p.body).map((t) => t.id);
      expect(new Set(ids).size, p.meta.slug).toBe(ids.length);
    }
  });
});

describe("publishing rules", () => {
  it("production excludes draft and review content", () => {
    asProduction();
    expect(includeDrafts()).toBe(false);
    for (const p of allProjects()) expect(p.meta.status).toBe("published");
    for (const d of allDecisions()) expect(d.meta.status).toBe("published");
  });

  it("previews include drafts", () => {
    asPreview();
    expect(allProjects().some((p) => p.meta.status !== "published")).toBe(true);
  });

  it("refuses to include drafts in a Vercel production deployment", () => {
    vi.stubEnv("INCLUDE_DRAFTS", "true");
    vi.stubEnv("VERCEL_ENV", "production");
    expect(() => includeDrafts()).toThrow();
  });

  it("published content contains no unresolved gaps or unapproved sections", () => {
    for (const { file, raw } of rawContentFiles()) {
      const { data, content } = matter(raw);
      if (data.status !== "published") continue;
      expect(content, file).not.toMatch(/<Gap\b|<Pending\b|text:\s*null/);
      expect(content, `${file}: unverified OutcomeMetric`).not.toMatch(/<OutcomeMetric(?![^>]*\bverified\b)[^>]*>/);
    }
  });

  it("published decisions are verified", () => {
    for (const { file, raw } of rawContentFiles().filter((f) => f.file.startsWith("decisions/"))) {
      const { data } = matter(raw);
      if (data.status === "published") expect(data.verified, file).toBe(true);
    }
  });
});
