# CLAUDE.md

Guidance for AI assistants (and people) working on this portfolio.

## The one rule

**Never invent facts about Sathish's work.** No made-up interviews, research, decisions, metrics, outcomes,
failures, testimonials, implementation details or ownership claims. If something isn't known, write a
`<Gap>` with a specific question, and it stays out of production until answered.

Sources that count as fact:
- Repositories (`~/awesomeLLM-apps`, `~/IB-Builder`): verify claims against the code before writing them.
- The base resume: wrap resume-sourced statements in `<FromResume>` and resume figures in
  `<OutcomeMetric source="resume">` (unverified until approved).
- What Sathish tells you directly.

Interview-prep notes are **leads, not facts**. List them in `CONTENT_GAPS.md` §3 for confirmation.

## Confidentiality (professional work)

Healthcare work at an employer. Never include PHI, real records, internal screenshots, proprietary code,
business rules, internal architecture, client names or unapproved metrics. Visuals are original
reconstructions with synthetic data, and must be labelled (`<Figure reconstruction>`, `<BeforeAfter reconstruction>`,
or `<ReconstructionLabel />`). AIDLC is a professional proof of concept: never call it personal or imply production.

## Authenticity labels

Separate what's real from what isn't, every time:
- built vs `<Planned>` (planned, proposed, not decided)
- real screenshot (`<Screenshot>`, which shows a gap until the file exists) vs concept or reconstruction
- measured result (`verified`) vs target or estimate
- stage: shipped · in production · working prototype · proof of concept · experiment · concept (unknown = `null`)

## Publishing mechanics

- `status: draft | review | published` in frontmatter. Only `published` renders in production (`lib/visibility.ts`).
- `<Gap>` throws in production builds, so a published page with a gap fails the build. `<Pending>` renders nothing in production.
- Run `npm run gaps` after editing content; `npm test` enforces the publishing rules.

## Writing style

Specific, candid, first person, plain words. No corporate filler ("leveraged", "drove synergies",
"passionate"), no hype, no generic AI phrasing. Short sentences. Show the decision and the reason.

## Building blocks (available in MDX)

Summaries and ownership: `SixtySeconds`, `Ownership`, `FromResume`.
Comparison: `DecisionMatrix`, `WeightedComparison`, `BeforeAfter`, `NonGoals`.
Diagrams and artifacts: `Flow`, `Figure`, `Wide`, `Explorer`, `EvidenceDrawer`, `Screenshot`, `Timeline`.
Outcomes and reflection: `OutcomeMetric` (baseline, timeframe, attribution, context), `Retrospective`.
State: `Gap`, `Pending`, `Planned`, `Callout`, `ReconstructionLabel`.
Interactive (synthetic data): `AuditWorkspace`, `ArtifactLineage`, `ScenarioModel`, `SplitEvidence`, `RepoGraph`,
`ReaderSimulator`, `EvidenceExplorer`, `EvalLab`.

New components go in `components/`, are registered in `lib/mdx.tsx`, and follow `DESIGN_SYSTEM.md`.

## Checks before finishing

`npm run check`, then `npm run build:preview && npm run test:e2e`. Accessibility tests (axe, WCAG 2.1 AA)
run on key pages at desktop and mobile widths.
