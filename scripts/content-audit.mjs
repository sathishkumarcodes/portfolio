#!/usr/bin/env node
/**
 * Lists every open content gap, unapproved section and resume-sourced fact, per file, and
 * rewrites the generated section of CONTENT_GAPS.md. Run with `npm run gaps`.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = path.resolve(import.meta.dirname, "..");
const dirs = ["professional", "independent", "decisions", "pages"];
const clean = (s) => s.replace(/\s+/g, " ").replace(/<[^>]+>/g, "").trim();

const sections = [];
let totals = { gaps: 0, pending: 0, resume: 0, files: 0 };

for (const dir of dirs) {
  const abs = path.join(root, "content", dir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs).filter((x) => x.endsWith(".mdx")).sort()) {
    const { data, content } = matter(fs.readFileSync(path.join(abs, f), "utf8"));
    const lines = [];
    let heading = "(top)";
    const nulls = [];
    for (const [k, v] of Object.entries(data)) if (v === null) nulls.push(k);
    for (const line of content.split("\n")) {
      const h = line.match(/^#{2,3}\s+(.+)/);
      if (h) heading = h[1].trim();
      for (const m of line.matchAll(/<Gap[^>]*>([\s\S]*?)<\/Gap>/g)) lines.push(`- [ ] **${heading}** — ${clean(m[1])}`);
      for (const m of line.matchAll(/<Pending(?:\s+note="([^"]*)")?/g)) lines.push(`- [ ] **${heading}** — approve the written section${m[1] ? ` (${m[1]})` : ""}`);
      for (const m of line.matchAll(/<FromResume>([\s\S]*?)<\/FromResume>/g)) lines.push(`- [ ] **${heading}** — confirm resume-sourced: “${clean(m[1])}”`);
      if (/<OutcomeMetric(?![^>]*\bverified\b)/.test(line)) lines.push(`- [ ] **${heading}** — approve outcome: ${clean(line.match(/label="([^"]+)"/)?.[1] ?? "metric")}${line.match(/value="([^"]+)"/) ? ` (${line.match(/value="([^"]+)"/)[1]}, from resume)` : ""}`);
      if (/text:\s*null/.test(line)) lines.push(`- [ ] **${heading}** — summary field: ${line.match(/label:\s*"([^"]+)"/)?.[1] ?? "?"}`);
      if (/\[\s*null|value:\s*null|why:\s*null|ratings:\s*\[null/.test(line)) lines.push(`- [ ] **${heading}** — fill in: ${clean(line).slice(0, 110)}`);
      if (/mine=\{\[\]\}|team=\{\[\]\}|keep=\{\[\]\}|change=\{\[\]\}|steps: \[\]/.test(line)) lines.push(`- [ ] **${heading}** — list items (ownership / retrospective / workflow steps)`);
    }
    totals.files++;
    totals.gaps += lines.filter((l) => !l.includes("approve the written") && !l.includes("resume-sourced")).length;
    totals.pending += lines.filter((l) => l.includes("approve the written")).length;
    totals.resume += lines.filter((l) => l.includes("resume-sourced")).length;
    const title = data.title ?? f.replace(".mdx", "");
    const out = [`### ${title} · \`content/${dir}/${f}\` · status: \`${data.status ?? "draft"}\``];
    if (data.openQuestions?.length) out.push("", "Open questions:", ...data.openQuestions.map((q) => `- [ ] ${q}`));
    if (nulls.length) out.push("", `Empty fields: ${nulls.map((n) => `\`${n}\``).join(", ")}`);
    if (lines.length) out.push("", ...lines);
    sections.push(out.join("\n"));
  }
}

const generated = [
  "<!-- generated:start (npm run gaps) -->",
  `_${totals.files} files · ${totals.gaps} gaps · ${totals.pending} sections awaiting approval · ${totals.resume} resume-sourced facts to confirm. Generated ${new Date().toISOString().slice(0, 10)}._`,
  "",
  ...sections.map((s) => s + "\n"),
  "<!-- generated:end -->",
].join("\n");

const file = path.join(root, "CONTENT_GAPS.md");
const doc = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
const next = doc.includes("<!-- generated:start")
  ? doc.replace(/<!-- generated:start[\s\S]*<!-- generated:end -->/, generated)
  : `${doc}\n${generated}\n`;
fs.writeFileSync(file, next);
console.log(`CONTENT_GAPS.md updated: ${totals.gaps} gaps, ${totals.pending} pending, ${totals.resume} resume facts across ${totals.files} files.`);
