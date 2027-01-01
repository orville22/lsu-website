'use client';
/*
 * Q4.4 interactive: Westgard multirule checker for two control levels.
 * Results are z-scores. Rules are applied across levels within a run and
 * across runs (Westgard 1981): 1-3s, 2-2s, R-4s (within run), 4-1s and 10x
 * on the chronological sequence L1, L2, L1, L2 ... The 1-2s rule is a
 * warning that triggers inspection with the other rules.
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';
import { RULE_TEXT, type RuleName } from '../shared/qc';

const BASE1 = [0.4, -0.6, 1.1, -0.2, 0.7, -1.3, 0.1, -0.5];
const BASE2 = [-0.3, 0.8, -0.9, 0.5, -0.1, 0.6, -1.0, 0.2];

type Preset = { key: string; label: string; l1: number[]; l2: number[] };
export const PRESETS: Preset[] = [
  { key: 'ok', label: 'In control', l1: [...BASE1, 0.6, -0.4], l2: [...BASE2, -0.7, 0.9] },
  { key: 'warn', label: '1-2s warning only', l1: [...BASE1, 0.6, 2.4], l2: [...BASE2, -0.7, 0.3] },
  { key: '13s', label: '1-3s', l1: [...BASE1, 0.6, 3.3], l2: [...BASE2, -0.7, 0.8] },
  { key: '22s', label: '2-2s', l1: [...BASE1, 0.6, 2.3], l2: [...BASE2, -0.7, 2.5] },
  { key: 'r4s', label: 'R-4s', l1: [...BASE1, 0.6, 2.4], l2: [...BASE2, -0.7, -2.2] },
  { key: '41s', label: '4-1s', l1: [...BASE1, 1.3, 1.2], l2: [...BASE2, 1.5, 1.6] },
  {
    key: '10x',
    label: '10x',
    l1: [0.4, -0.6, 1.1, -0.2, 0.7, 0.3, 0.9, 0.5, 0.4, 0.8],
    l2: [-0.3, 0.8, -0.9, 0.5, 0.2, 0.6, 0.4, 0.7, 0.3, 0.5],
  },
];

/** Evaluate the last run. Returns broken rules and the indices (seq) involved. */
export function evaluate(l1: number[], l2: number[]) {
  const n = l1.length;
  const seq: number[] = [];
  for (let i = 0; i < n; i++) seq.push(l1[i], l2[i]);
  const a = l1[n - 1];
  const b = l2[n - 1];
  const hits: { rule: RuleName; seq: number[] }[] = [];
  const last = [2 * n - 2, 2 * n - 1];
  if (Math.abs(a) > 3 || Math.abs(b) > 3)
    hits.push({ rule: '1-3s', seq: last.filter((k) => Math.abs(seq[k]) > 3) });
  const same2 = (x: number, y: number) => (x > 2 && y > 2) || (x < -2 && y < -2);
  if (same2(a, b)) hits.push({ rule: '2-2s', seq: last });
  else if (same2(a, l1[n - 2])) hits.push({ rule: '2-2s', seq: [2 * n - 4, 2 * n - 2] });
  else if (same2(b, l2[n - 2])) hits.push({ rule: '2-2s', seq: [2 * n - 3, 2 * n - 1] });
  if ((a > 2 && b < -2) || (a < -2 && b > 2)) hits.push({ rule: 'R-4s', seq: last });
  const w4 = seq.slice(-4);
  if (w4.every((x) => x > 1) || w4.every((x) => x < -1))
    hits.push({ rule: '4-1s', seq: [2 * n - 4, 2 * n - 3, 2 * n - 2, 2 * n - 1] });
  const w10 = seq.slice(-10);
  if (w10.length === 10 && (w10.every((x) => x > 0) || w10.every((x) => x < 0)))
    hits.push({ rule: '10x', seq: Array.from({ length: 10 }, (_, k) => 2 * n - 10 + k) });
  const warn = hits.length === 0 && (Math.abs(a) > 2 || Math.abs(b) > 2);
  return { hits, warn };
}

export function RuleChecker() {
  const [key, setKey] = useState('ok');
  const p = PRESETS.find((x) => x.key === key) ?? PRESETS[0];
  const { hits, warn } = evaluate(p.l1, p.l2);
  const n = p.l1.length;
  const flagged = new Set(hits.flatMap((h) => h.seq));
  const f1 = p.l1.map((_, i) => i).filter((i) => flagged.has(2 * i));
  const f2 = p.l2.map((_, i) => i).filter((i) => flagged.has(2 * i + 1));
  const pts1: Pt[] = p.l1.map((z, i) => [i + 1 - 0.12, z]);
  const pts2: Pt[] = p.l2.map((z, i) => [i + 1 + 0.12, z]);
  return (
    <Frame
      title="Westgard multirules combine a few control rules so that random and systematic errors are detected with few false rejections"
      keyText="Pick a pattern for the latest run (run 10). Blue is level 1, yellow is level 2; ringed points break a rule."
      note="Results shown as z-scores: (result − mean) ÷ SD. Rules applied across levels and across runs."
    >
      <div className="ix-choices" role="group" aria-label="Pattern">
        {PRESETS.map((x) => (
          <button
            key={x.key}
            type="button"
            className="ix-choice"
            aria-pressed={x.key === key}
            onClick={() => setKey(x.key)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <Chart
        name="q4-4-rules"
        label="Two control levels over ten runs plotted as z-scores"
        height={270}
        spec={{
          x: [0.5, n + 0.5],
          y: [-3.9, 3.9],
          xTicks: Array.from({ length: n }, (_, i) => i + 1),
          yTicks: [-3, -2, -1, 0, 1, 2, 3],
          xLabel: 'Run',
          yLabel: 'z-score (SD)',
          fmtY: (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0'),
          rules: [
            { y: 0, strong: true },
            { y: 1, dashed: true },
            { y: -1, dashed: true },
            { y: 2, dashed: true, color: 'var(--ix-solid-mustard)' },
            { y: -2, dashed: true, color: 'var(--ix-solid-mustard)' },
            { y: 3, color: 'var(--ix-solid-sodium)' },
            { y: -3, color: 'var(--ix-solid-sodium)' },
          ],
          series: [
            { pts: pts1, color: 'var(--ix-solid-water)', dots: true, line: false, flag: f1 },
            { pts: pts2, color: 'var(--ix-solid-mustard)', dots: true, line: false, flag: f2 },
          ],
        }}
      />
      <div className={`ix-readout${hits.length ? ' ix-readout-warn' : ''}`} aria-live="polite">
        {hits.length ? (
          <>
            <p>
              <span className="ix-big">Reject the run</span>
            </p>
            {hits.map((h) => (
              <p key={h.rule}>
                <strong>{h.rule}:</strong> {RULE_TEXT[h.rule].text}. Suggests{' '}
                {RULE_TEXT[h.rule].error}.
              </p>
            ))}
          </>
        ) : warn ? (
          <>
            <p>
              <span className="ix-big">Accept, after inspection</span>
            </p>
            <p>
              One result is beyond 2 SD, which triggers a check of the other rules. None is broken,
              so the run is accepted.
            </p>
          </>
        ) : (
          <>
            <p>
              <span className="ix-big">Accept</span>
            </p>
            <p>No result is beyond 2 SD, so no further rules need to be checked.</p>
          </>
        )}
      </div>
    </Frame>
  );
}
