'use client';
/*
 * Shared quality-control helpers for the Q4 lessons: a seeded random number
 * generator (so simulated data are identical on every render and in tests),
 * a Levey–Jennings chart built on the shared Chart, and Westgard rule
 * evaluation on z-scores.
 */
import { C } from '../kit';
import { Chart, type Pt, type Rule } from './chart';

/** Mulberry32: small, fast, deterministic PRNG. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Standard normal deviates from a seeded generator (Box–Muller). */
export function normals(seed: number, n: number) {
  const r = rng(seed);
  const out: number[] = [];
  while (out.length < n) {
    const u = Math.max(r(), 1e-12);
    const v = r();
    const m = Math.sqrt(-2 * Math.log(u));
    out.push(m * Math.cos(2 * Math.PI * v));
    if (out.length < n) out.push(m * Math.sin(2 * Math.PI * v));
  }
  return out;
}

export const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
export const sd = (xs: number[]) => {
  if (xs.length < 2) return 0;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1));
};
export const round = (x: number, d = 1) => Math.round(x * 10 ** d) / 10 ** d;

export type RuleName = '1-3s' | '2-2s' | 'R-4s' | '4-1s' | '10x' | '1-2s';
export type RuleHit = { rule: RuleName; at: number[] };

/**
 * Evaluate Westgard rules on a single series of z-scores, at the last point.
 * Rules look back across consecutive results of the same control level
 * ("across runs"). Returns every rule broken by the latest result.
 */
export function rulesAt(z: number[], i: number, warn = false): RuleHit[] {
  const hits: RuleHit[] = [];
  const v = z[i];
  if (Math.abs(v) > 3) hits.push({ rule: '1-3s', at: [i] });
  if (i >= 1) {
    const p = z[i - 1];
    if ((v > 2 && p > 2) || (v < -2 && p < -2)) hits.push({ rule: '2-2s', at: [i - 1, i] });
    if ((v > 2 && p < -2) || (v < -2 && p > 2)) hits.push({ rule: 'R-4s', at: [i - 1, i] });
  }
  if (i >= 3) {
    const w = z.slice(i - 3, i + 1);
    if (w.every((x) => x > 1) || w.every((x) => x < -1))
      hits.push({ rule: '4-1s', at: [i - 3, i - 2, i - 1, i] });
  }
  if (i >= 9) {
    const w = z.slice(i - 9, i + 1);
    if (w.every((x) => x > 0) || w.every((x) => x < 0))
      hits.push({ rule: '10x', at: Array.from({ length: 10 }, (_, k) => i - 9 + k) });
  }
  if (warn && hits.length === 0 && Math.abs(v) > 2) hits.push({ rule: '1-2s', at: [i] });
  return hits;
}

/** First rejection (any rule except the 1-2s warning) scanning from the start. */
export function firstRejection(z: number[], from = 0): { i: number; hits: RuleHit[] } | null {
  for (let i = from; i < z.length; i++) {
    const h = rulesAt(z, i);
    if (h.length) return { i, hits: h };
  }
  return null;
}

export const RULE_TEXT: Record<RuleName, { text: string; error: string }> = {
  '1-3s': { text: 'One result beyond ±3 SD', error: 'random or large systematic error' },
  '2-2s': { text: 'Two consecutive results beyond the same 2 SD limit', error: 'systematic error' },
  'R-4s': {
    text: 'One result above +2 SD and the next below −2 SD (a range over 4 SD)',
    error: 'random error',
  },
  '4-1s': {
    text: 'Four consecutive results beyond the same 1 SD limit',
    error: 'systematic error',
  },
  '10x': {
    text: 'Ten consecutive results on the same side of the mean',
    error: 'systematic error',
  },
  '1-2s': {
    text: 'One result beyond ±2 SD (warning only)',
    error: 'warning: inspect the other rules',
  },
};

type LjProps = {
  name: string;
  label: string;
  values: number[];
  m: number;
  s: number;
  flag?: number[];
  unit?: string;
  height?: number;
  extra?: { pts: Pt[]; color: string; dashed?: boolean; dots?: boolean; line?: boolean }[];
  vline?: { x: number; label: string };
  limits?: { m: number; s: number; label: string };
};

/** Levey–Jennings chart: results by run against mean ± 1, 2, 3 SD. */
export function LjChart({
  name,
  label,
  values,
  m,
  s,
  flag = [],
  unit = '',
  height = 280,
  extra = [],
  vline,
  limits,
}: LjProps) {
  const lo = Math.min(
    m - 3.8 * s,
    Math.min(...values) - 0.4 * s,
    limits ? limits.m - 3.2 * limits.s : Infinity,
  );
  const hi = Math.max(
    m + 3.8 * s,
    Math.max(...values) + 0.4 * s,
    limits ? limits.m + 3.2 * limits.s : -Infinity,
  );
  const rules: Rule[] = [
    { y: m, label: `Mean ${round(m, 2)}`, strong: true },
    { y: m + s, label: '+1 SD', dashed: true },
    { y: m - s, label: '−1 SD', dashed: true },
    { y: m + 2 * s, label: '+2 SD', dashed: true, color: 'var(--ix-solid-mustard)' },
    { y: m - 2 * s, label: '−2 SD', dashed: true, color: 'var(--ix-solid-mustard)' },
    { y: m + 3 * s, label: '+3 SD', color: C.sodium },
    { y: m - 3 * s, label: '−3 SD', color: C.sodium },
  ];
  const n = values.length;
  const step = n > 30 ? 10 : 5;
  return (
    <Chart
      name={name}
      label={label}
      height={height}
      spec={{
        x: [0.5, n + 0.5],
        y: [lo, hi],
        xTicks: Array.from({ length: Math.floor(n / step) }, (_, k) => (k + 1) * step),
        yTicks: [],
        xLabel: 'Run',
        yLabel: unit ? `Result (${unit})` : 'Result',
        rules,
        bands: limits
          ? [
              {
                y0: limits.m - 2 * limits.s,
                y1: limits.m + 2 * limits.s,
                fill: 'var(--ix-tint-water)',
                label: limits.label,
              },
            ]
          : [],
        vlines: vline ? [{ x: vline.x, label: vline.label, dashed: true }] : [],
        series: [
          ...extra,
          {
            pts: values.map((v, i) => [i + 1, v] as Pt),
            color: 'var(--ix-solid-water)',
            dots: true,
            width: 1.5,
            flag,
          },
        ],
      }}
    />
  );
}
