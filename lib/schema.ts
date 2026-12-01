import { z } from "zod";

/** Project lifecycle shown publicly. null means unknown: a content gap, never a guess. */
export const stages = {
  shipped: "Shipped",
  "in-production": "In production",
  "working-prototype": "Working prototype",
  "proof-of-concept": "Proof of concept",
  experiment: "Experiment",
  concept: "Concept",
} as const;

export const workFilters = ["Enterprise", "AI", "Data", "UX", "Integrations"] as const;
export const decisionCategories = ["Strategy", "Prioritization", "UX", "Technical", "AI", "Execution", "Reliability"] as const;
export const artifactKinds = [
  "workflow",
  "architecture",
  "journey",
  "agents",
  "comparison",
  "scorecard",
  "evidence",
  "habit",
  "projection",
  "graph",
] as const;

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "accent must be a 6-digit hex color");

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  kind: z.enum(["professional", "independent"]),
  title: z.string(),
  headline: z.string(),
  subtitle: z.string().nullable().default(null),
  oneLiner: z.string(),
  status: z.enum(["draft", "review", "published"]),
  stage: z.enum(Object.keys(stages) as [keyof typeof stages, ...(keyof typeof stages)[]]).nullable().default(null),
  accent: hex,
  order: z.number(),
  tier: z.enum(["flagship", "supporting"]).default("supporting"),
  filters: z.array(z.enum(workFilters)).default([]),
  capabilities: z
    .array(z.enum(["product-leadership", "ai-products", "technical-pm", "customer-experience", "independent-building"]))
    .default([]),
  role: z.string().nullable().default(null),
  scope: z.string().nullable().default(null),
  timeframe: z.string().nullable().default(null),
  problem: z.string().nullable().default(null),
  outcome: z.string().nullable().default(null),
  repo: z.string().url().nullable().default(null),
  artifact: z.enum(artifactKinds),
  related: z.array(z.string()).default([]),
  /** Professional work is confidential: visuals are reconstructions with synthetic data. */
  confidential: z.boolean().default(false),
  /** Unresolved before publishing (permissions, verification). Listed in CONTENT_GAPS.md. */
  openQuestions: z.array(z.string()).default([]),
});
export type ProjectMeta = z.infer<typeof projectSchema>;

export const decisionSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  question: z.string(),
  category: z.enum(decisionCategories),
  project: z.string(),
  status: z.enum(["draft", "review", "published"]),
  /** True only once Sathish confirms this decision happened as described. */
  verified: z.boolean().default(false),
  order: z.number().default(100),
  /** The options weighed, in the body's own words ("Alternatives considered"). Empty until written. */
  alternatives: z.array(z.string()).default([]),
  /** Which of `alternatives` was chosen, exactly as listed. Null until the body says so. */
  chosen: z.string().nullable().default(null),
}).refine((d) => d.chosen === null || d.alternatives.includes(d.chosen), { message: "chosen must be one of alternatives" });
export type DecisionMeta = z.infer<typeof decisionSchema>;
