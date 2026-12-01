import { compileMDX } from "next-mdx-remote/rsc";
import {
  BeforeAfter,
  Callout,
  DecisionMatrix,
  EvidenceDrawer,
  Figure,
  Flow,
  FromResume,
  NonGoals,
  Planned,
  OutcomeMetric,
  Ownership,
  Retrospective,
  SectionHeading,
  SixtySeconds,
  Timeline,
  Wide,
} from "@/components/case-study/blocks";
import { Gap, Pending } from "@/components/ui/gap";
import { ReconstructionLabel } from "@/components/ui/badges";
import { Explorer } from "@/components/interactive/explorer";
import { AuditWorkspace } from "@/components/interactive/audit-workspace";
import { ArtifactLineage } from "@/components/interactive/artifact-lineage";
import { ScenarioModel } from "@/components/interactive/scenario-model";
import { WeightedComparison } from "@/components/interactive/weighted-comparison";
import { SplitEvidence } from "@/components/interactive/split-evidence";
import { RepoGraph } from "@/components/interactive/repo-graph";
import { EvalLab, EvidenceExplorer, ReaderSimulator } from "@/components/interactive/jobjury";
import { Screenshot } from "@/components/case-study/screenshot";

const components = {
  h2: SectionHeading,
  a: ({ href = "", children }: { href?: string; children?: React.ReactNode }) =>
    /^https?:\/\//.test(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      <a href={href}>{children}</a>
    ),
  // Blocks
  BeforeAfter,
  Callout,
  DecisionMatrix,
  EvidenceDrawer,
  Figure,
  Flow,
  FromResume,
  NonGoals,
  OutcomeMetric,
  Planned,
  Timeline,
  Ownership,
  Retrospective,
  SixtySeconds,
  Wide,
  Screenshot,
  // Content state
  Gap,
  Pending,
  ReconstructionLabel,
  // Interactive
  Explorer,
  AuditWorkspace,
  ArtifactLineage,
  ScenarioModel,
  WeightedComparison,
  SplitEvidence,
  RepoGraph,
  ReaderSimulator,
  EvidenceExplorer,
  EvalLab,
};

export async function renderMDX(source: string) {
  const { content } = await compileMDX({ source, components, options: { parseFrontmatter: false } });
  return content;
}
