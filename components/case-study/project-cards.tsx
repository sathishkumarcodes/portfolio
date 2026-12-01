import fs from "node:fs";
import path from "node:path";
import type { ProjectMeta } from "@/lib/schema";

/**
 * Real screenshots for independent builds: drop one at public/images/projects/<slug>.(webp|png|jpg) and the
 * catalogue covers use it. Professional work never gets one (confidential).
 * (The earlier Flagship/Supporting/Work card components were retired with the Paperback Series redesign;
 * catalogue entries now live in components/home/series.tsx.)
 */
export function screenshotFor(meta: ProjectMeta): string | null {
  if (meta.kind !== "independent") return null;
  for (const ext of ["webp", "png", "jpg"]) {
    const rel = `/images/projects/${meta.slug}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}
