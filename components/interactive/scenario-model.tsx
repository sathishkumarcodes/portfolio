"use client";

import { useId, useMemo, useState } from "react";

/*
 * An educational projection, mirroring the approach in Moona's projection service:
 * monthly contributions and compounding for the deterministic path, plus a Monte Carlo
 * simulation with normally distributed annual returns for the range. Synthetic inputs only.
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rand: () => number) {
  const u = 1 - rand();
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export function project(start: number, monthly: number, ret: number, vol: number, years: number, sims = 400) {
  const deterministic = [start];
  let v = start;
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) v = v * (1 + ret / 12) + monthly;
    deterministic.push(v);
  }
  const rand = mulberry32(42);
  const paths: number[][] = [];
  for (let s = 0; s < sims; s++) {
    const p = [start];
    let x = start;
    for (let y = 1; y <= years; y++) {
      const r = ret + vol * gaussian(rand);
      for (let m = 0; m < 12; m++) x = Math.max(0, x * (1 + r / 12) + monthly);
      p.push(x);
    }
    paths.push(p);
  }
  const pct = (arr: number[], q: number) => {
    const s = [...arr].sort((a, b) => a - b);
    return s[Math.min(s.length - 1, Math.floor(q * s.length))];
  };
  const band = deterministic.map((_, y) => {
    const col = paths.map((p) => p[y]);
    return { p10: pct(col, 0.1), p50: pct(col, 0.5), p90: pct(col, 0.9) };
  });
  return { deterministic, band };
}

const fmt = (n: number) =>
  n >= 1e6 ? `$${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}k` : `$${Math.round(n)}`;

function Slider({ label, value, min, max, step, onChange, display }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; display: string }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.875rem] text-ink-2">{label}</label>
        <output htmlFor={id} className="font-mono text-[0.8125rem] text-ink">{display}</output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1.5 w-full accent-[var(--project-accent,var(--color-accent))]" />
    </div>
  );
}

export function ScenarioModel() {
  const [start, setStart] = useState(25000);
  const [monthly, setMonthly] = useState(800);
  const [ret, setRet] = useState(6);
  const [vol, setVol] = useState(15);
  const [years, setYears] = useState(25);
  const { deterministic, band } = useMemo(() => project(start, monthly, ret / 100, vol / 100, years), [start, monthly, ret, vol, years]);

  const W = 640, H = 260, pad = { l: 52, r: 12, t: 12, b: 28 };
  const maxY = Math.max(...band.map((b) => b.p90), ...deterministic) * 1.05;
  const x = (i: number) => pad.l + (i / years) * (W - pad.l - pad.r);
  const y = (v: number) => H - pad.b - (v / maxY) * (H - pad.t - pad.b);
  const line = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${band.map((b, i) => `${i ? "L" : "M"}${x(i)} ${y(b.p90)}`).join(" ")} ${band.map((_, i) => `L${x(band.length - 1 - i)} ${y(band[band.length - 1 - i].p10)}`).join(" ")} Z`;
  const last = band[band.length - 1];

  return (
    <figure className="my-10">
      <div className="grid gap-6 border border-line bg-surface p-5 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:p-6">
        <div className="space-y-4">
          <Slider label="Starting balance" value={start} min={0} max={200000} step={5000} onChange={setStart} display={fmt(start)} />
          <Slider label="Monthly contribution" value={monthly} min={0} max={5000} step={100} onChange={setMonthly} display={fmt(monthly)} />
          <Slider label="Expected annual return" value={ret} min={0} max={12} step={0.5} onChange={setRet} display={`${ret}%`} />
          <Slider label="Volatility (std. dev.)" value={vol} min={0} max={30} step={1} onChange={setVol} display={`${vol}%`} />
          <Slider label="Years" value={years} min={5} max={40} step={1} onChange={setYears} display={`${years}`} />
        </div>
        <div className="min-w-0">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Projection over ${years} years. Middle outcome ${fmt(last.p50)}; 80% of simulated outcomes between ${fmt(last.p10)} and ${fmt(last.p90)}.`}>
            {[0, 0.25, 0.5, 0.75, 1].map((f) => (
              <g key={f}>
                <line x1={pad.l} x2={W - pad.r} y1={y(maxY * f)} y2={y(maxY * f)} stroke="var(--color-line)" />
                <text x={pad.l - 8} y={y(maxY * f) + 4} textAnchor="end" fontSize={11} fill="var(--color-ink-3)">{fmt(maxY * f)}</text>
              </g>
            ))}
            <path d={area} fill="var(--project-accent, var(--color-accent))" fillOpacity={0.12} />
            <path d={line(band.map((b) => b.p50))} fill="none" stroke="var(--project-accent, var(--color-accent))" strokeWidth={2} />
            <path d={line(deterministic)} fill="none" stroke="var(--color-ink)" strokeWidth={1.25} strokeDasharray="4 4" />
            <text x={pad.l} y={H - 8} fontSize={11} fill="var(--color-ink-3)">Year 0</text>
            <text x={W - pad.r} y={H - 8} fontSize={11} fill="var(--color-ink-3)" textAnchor="end">Year {years}</text>
          </svg>
          <dl className="mt-4 grid grid-cols-3 gap-4 text-[0.875rem]">
            <div><dt className="text-ink-3">Pessimistic (10th pct.)</dt><dd className="font-mono text-ink">{fmt(last.p10)}</dd></div>
            <div><dt className="text-ink-3">Middle outcome</dt><dd className="font-mono text-ink">{fmt(last.p50)}</dd></div>
            <div><dt className="text-ink-3">Optimistic (90th pct.)</dt><dd className="font-mono text-ink">{fmt(last.p90)}</dd></div>
          </dl>
          <p className="mt-3 text-[0.8125rem] text-ink-3">Dashed: the single “expected return” line a simple calculator would show. Shaded: where 80% of 400 simulated futures land.</p>
        </div>
      </div>
      <figcaption className="mt-3 text-[0.875rem] text-ink-3">
        Educational projection with synthetic assumptions — not a prediction or financial advice.
      </figcaption>
    </figure>
  );
}
