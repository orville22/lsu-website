'use client';
/*
 * Q4.8 interactive: comparing analysers with patient samples. Each point is
 * one patient sample split between two analysers: the percentage difference
 * (B − A) against the average concentration. The band is the laboratory's
 * acceptance limit for between-analyser difference. Simulated data.
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';
import { mean, normals } from '../shared/qc';

const LIMIT = 4;
const Z = normals(71, 60);
const CONC = Array.from({ length: 30 }, (_, i) => 40 + i * 12 + Z[i + 30] * 3);

type Sc = { key: string; label: string; f: (c: number) => number; text: string; warn?: boolean };
export const SCEN: Sc[] = [
  {
    key: 'ok',
    label: 'Comparable',
    f: () => 0.3,
    text: 'Differences scatter around zero within the acceptance limit. Results from either analyser can be used interchangeably.',
  },
  {
    key: 'const',
    label: 'Constant bias',
    f: () => 5,
    text: 'B reads about 5% higher across the range, outside the limit. A patient monitored on both analysers would appear to change when nothing has changed.',
    warn: true,
  },
  {
    key: 'prop',
    label: 'Bias at high concentrations',
    f: (c) => (c - 40) * 0.025,
    text: 'The two agree at low concentrations but diverge above about 200. QC at a single low level would not reveal this; patient samples across the range do.',
    warn: true,
  },
];

export function diffs(key: string) {
  const s = SCEN.find((x) => x.key === key) ?? SCEN[0];
  return CONC.map((c, i) => [c, s.f(c) + Z[i] * 1.0] as Pt);
}

export function PatientComparison() {
  const [key, setKey] = useState('ok');
  const s = SCEN.find((x) => x.key === key) ?? SCEN[0];
  const pts = diffs(key);
  const outside = pts.filter((p) => Math.abs(p[1]) > LIMIT).map((_, i) => i);
  const flagged = pts.map((p, i) => (Math.abs(p[1]) > LIMIT ? i : -1)).filter((i) => i >= 0);
  const md = mean(pts.map((p) => p[1]));
  return (
    <Frame
      title="Split patient samples show whether analysers agree across the measuring range, which QC material alone cannot"
      keyText="Each point is one patient sample measured on both analysers. The shaded band is the acceptance limit (±4%)."
      note="Simulated data. Acceptance limits should come from the laboratory's analytical performance specifications."
    >
      <div className="ix-choices" role="group" aria-label="Scenario">
        {SCEN.map((x) => (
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
        name="q4-8-patients"
        label="Percentage difference between analysers for split patient samples against concentration"
        height={260}
        spec={{
          x: [20, 420],
          y: [-8, 14],
          xTicks: [50, 100, 200, 300, 400],
          yTicks: [-8, -4, 0, 4, 8, 12],
          xLabel: 'Average concentration',
          yLabel: 'Difference B − A (%)',
          fmtY: (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0'),
          bands: [
            { y0: -LIMIT, y1: LIMIT, fill: 'var(--ix-tint-green)', label: 'Acceptance limit' },
          ],
          rules: [{ y: 0, strong: true }],
          series: [{ pts, color: 'var(--ix-solid-water)', dots: true, line: false, flag: flagged }],
        }}
      />
      <dl className="ix-stats">
        <div>
          <dt>Mean difference</dt>
          <dd className={Math.abs(md) > LIMIT ? 'ix-hot' : undefined}>
            {md > 0 ? '+' : ''}
            {md.toFixed(1)}%
          </dd>
        </div>
        <div>
          <dt>Samples outside the limit</dt>
          <dd className={outside.length > 3 ? 'ix-hot' : undefined}>
            {outside.length} of {pts.length}
          </dd>
        </div>
      </dl>
      <div className={`ix-readout${s.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>{s.text}</p>
      </div>
    </Frame>
  );
}
