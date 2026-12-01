import type { ProjectMeta } from "@/lib/schema";

/**
 * Small line diagrams that say what a project is about (a workflow, an architecture, a journey),
 * drawn in the project's accent. Abstract on purpose: no real UI, no real data.
 */
export function ArtifactThumb({ kind, accent, className }: { kind: ProjectMeta["artifact"]; accent: string; className?: string }) {
  const s = { stroke: accent, strokeWidth: 1.25, fill: "none" } as const;
  const ink = { stroke: "var(--color-ink)", strokeOpacity: 0.28, strokeWidth: 1, fill: "none" } as const;
  const dot = (x: number, y: number, filled = true) => <circle cx={x} cy={y} r={3.5} fill={filled ? accent : "var(--color-paper)"} stroke={accent} strokeWidth={1.25} />;
  const box = (x: number, y: number, w: number, h: number, accentStroke = false) => (
    <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={3} {...(accentStroke ? s : ink)} fill="var(--color-paper)" />
  );

  const drawings: Record<ProjectMeta["artifact"], React.ReactNode> = {
    // Fragmented steps converging into one queue
    workflow: (
      <>
        {[30, 62, 94, 126].map((y, i) => (
          <path key={y} d={`M24 ${y} C 90 ${y}, 110 80, 170 80`} {...(i === 1 ? s : ink)} />
        ))}
        {[30, 62, 94, 126].map((y) => box(12, y - 7, 18, 14))}
        {box(170, 58, 96, 44, true)}
        {[70, 80, 90].map((y) => <line key={y} x1={180} y1={y} x2={y === 90 ? 228 : 254} y2={y} {...ink} />)}
      </>
    ),
    // Layered architecture with a migration path
    architecture: (
      <>
        {[24, 64, 104].map((y, i) => box(30, y, 100, 28, i === 1))}
        {[24, 64, 104].map((y, i) => box(170, y, 100, 28, i !== 1))}
        <path d="M130 78 H170" {...s} strokeDasharray="4 3" />
        <path d="M130 38 H170 M130 118 H170" {...ink} strokeDasharray="2 4" />
        <text x={30} y={150} fontSize={9} fill="var(--color-ink-3)" fontFamily="monospace">legacy</text>
        <text x={170} y={150} fontSize={9} fill="var(--color-ink-3)" fontFamily="monospace">modernized</text>
      </>
    ),
    // A journey with friction points
    journey: (
      <>
        <path d="M18 110 C 60 40, 100 130, 140 70 S 220 40, 282 60" {...s} />
        {dot(18, 110)}
        {dot(78, 84, false)}
        {dot(140, 70)}
        {dot(205, 52, false)}
        {dot(282, 60)}
        {[78, 205].map((x) => <line key={x} x1={x} y1={96} x2={x} y2={128} {...ink} strokeDasharray="2 3" />)}
      </>
    ),
    // Specialist agents in sequence with a human checkpoint
    agents: (
      <>
        {[22, 72, 122, 172, 222].map((x, i) => (
          <g key={x}>
            <circle cx={x + 14} cy={70} r={14} {...(i === 2 ? s : ink)} fill="var(--color-paper)" />
            {i < 4 && <path d={`M${x + 28} 70 H${x + 50}`} {...ink} />}
          </g>
        ))}
        <path d="M136 84 V118 H186" {...s} strokeDasharray="3 3" />
        <rect x={186} y={108} width={60} height={20} rx={10} {...s} fill="var(--color-paper)" />
        <text x={198} y={122} fontSize={9} fill="var(--color-ink-3)" fontFamily="monospace">review</text>
      </>
    ),
    // Build / buy / hybrid comparison
    comparison: (
      <>
        {[0, 1, 2].map((c) => (
          <g key={c}>
            <text x={70 + c * 78} y={26} fontSize={9} fill="var(--color-ink-3)" fontFamily="monospace" textAnchor="middle">{["build", "buy", "hybrid"][c]}</text>
            {[0, 1, 2, 3].map((r) => (
              <rect key={r} x={44 + c * 78} y={38 + r * 26} width={52} height={14} rx={7} {...(c === 2 ? s : ink)} fill={c === 2 && r !== 1 ? accent : "var(--color-paper)"} fillOpacity={c === 2 && r !== 1 ? 0.85 : 1} />
            ))}
          </g>
        ))}
      </>
    ),
    // A scorecard: criteria with levels and evidence
    scorecard: (
      <>
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <line x1={24} y1={34 + r * 24} x2={120} y2={34 + r * 24} {...ink} />
            {[0, 1, 2, 3, 4].map((c) => (
              <circle key={c} cx={150 + c * 16} cy={34 + r * 24} r={4.5} fill={c <= [4, 2, 3, 0, 4][r] - 1 ? accent : "var(--color-paper)"} stroke={accent} strokeWidth={1} />
            ))}
            {r !== 3 && <rect x={246} y={28 + r * 24} width={30} height={12} rx={2} {...ink} fill="var(--color-paper)" />}
          </g>
        ))}
      </>
    ),
    // Document with claims linked to sources
    evidence: (
      <>
        {box(20, 16, 120, 128)}
        {[34, 50, 66, 82, 98, 114].map((y, i) => <line key={y} x1={32} y1={y} x2={i % 3 === 2 ? 100 : 128} y2={y} {...(i === 1 ? s : ink)} />)}
        {box(180, 24, 96, 40, true)}
        {box(180, 96, 96, 40)}
        <path d="M128 50 C 150 50, 155 44, 180 44" {...s} />
        <path d="M100 82 C 150 82, 150 116, 180 116" {...ink} strokeDasharray="3 3" />
      </>
    ),
    // A daily habit: a week of small entries
    habit: (
      <>
        {Array.from({ length: 21 }).map((_, i) => (
          <rect key={i} x={30 + (i % 7) * 34} y={34 + Math.floor(i / 7) * 34} width={22} height={22} rx={5} fill={[2, 5, 9, 10, 15, 16, 17].includes(i) ? "var(--color-paper)" : accent} fillOpacity={0.85} stroke={accent} strokeWidth={1} />
        ))}
      </>
    ),
    // Projection fan: a range, not a line
    projection: (
      <>
        <path d="M24 120 C 120 104, 200 54, 280 22 L280 98 C 200 104, 120 116, 24 120 Z" fill={accent} fillOpacity={0.1} stroke="none" />
        <path d="M24 120 C 120 110, 200 80, 280 60" {...s} />
        <path d="M24 120 C 120 104, 200 54, 280 22" {...ink} strokeDasharray="3 3" />
        <path d="M24 120 C 120 116, 200 104, 280 98" {...ink} strokeDasharray="3 3" />
        <line x1={24} y1={136} x2={280} y2={136} {...ink} />
      </>
    ),
    // A code graph: modules and dependencies
    graph: (
      <>
        {[
          [60, 40], [150, 30], [240, 48], [90, 110], [180, 100], [262, 122],
        ].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 22} y={y - 10} width={44} height={20} rx={3} {...(i === 1 || i === 4 ? s : ink)} fill="var(--color-paper)" />
          </g>
        ))}
        <path d="M82 40 H128 M172 32 L218 44 M150 40 L180 90 M112 110 H158 M202 104 L240 118 M60 50 L80 100" {...ink} />
        <path d="M150 40 L180 90" {...s} />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 300 160" aria-hidden focusable="false" className={className} preserveAspectRatio="xMidYMid meet">
      {drawings[kind]}
    </svg>
  );
}
