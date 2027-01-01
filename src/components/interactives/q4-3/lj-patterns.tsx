'use client';
/*
 * Q4.3 interactive: reading a Levey–Jennings chart. Thirty simulated runs of
 * one control level with a selectable pattern from run 16: stable, shift,
 * trend, or increased imprecision. Values are z-scores scaled to a control
 * with mean 100 and SD 2.
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { LjChart, normals } from '../shared/qc';

const M = 100;
const S = 2;
const Z = normals(23, 30);

type P = {
  key: string;
  label: string;
  f: (z: number, i: number) => number;
  text: string;
  warn?: boolean;
};

export const PATTERNS: P[] = [
  {
    key: 'stable',
    label: 'Stable',
    f: (z) => z,
    text: 'Results scatter around the mean: about two in three within 1 SD, about 19 in 20 within 2 SD, and rarely beyond 3 SD. No pattern over time.',
  },
  {
    key: 'shift',
    label: 'Shift',
    f: (z, i) => z + (i >= 15 ? 1.8 : 0),
    text: 'From run 16 the results jump to a new level and stay there: a systematic error that began at one point, such as a recalibration, a new reagent lot or a reagent bottle change.',
    warn: true,
  },
  {
    key: 'trend',
    label: 'Trend',
    f: (z, i) => z + (i >= 15 ? (i - 14) * 0.2 : 0),
    text: 'From run 16 the results drift steadily upwards: a systematic error that grows, such as reagent deterioration, a failing lamp or gradual evaporation of the control.',
    warn: true,
  },
  {
    key: 'imprecision',
    label: 'More scatter',
    f: (z, i) => (i >= 15 ? z * 2.3 : z),
    text: 'From run 16 the mean is unchanged but the scatter widens: increased random error, such as a bubble in the sample probe, a pipetting fault or unstable temperature.',
    warn: true,
  },
];

export function valuesFor(key: string) {
  const p = PATTERNS.find((x) => x.key === key) ?? PATTERNS[0];
  return Z.map((z, i) => M + p.f(z, i) * S);
}

export function LjPatterns() {
  const [key, setKey] = useState('stable');
  const p = PATTERNS.find((x) => x.key === key) ?? PATTERNS[0];
  return (
    <Frame
      title="A Levey–Jennings chart shows each QC result against the mean and SD limits, so shifts, trends and widening scatter become visible"
      keyText="Pick a pattern. Each point is one run of the same control; the lines are the mean and ±1, 2 and 3 SD."
      note="Simulated control with mean 100 and SD 2. The patterns begin at run 16."
    >
      <div className="ix-choices" role="group" aria-label="Pattern">
        {PATTERNS.map((x) => (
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
      <LjChart
        name="q4-3-lj"
        label={`Levey–Jennings chart showing a ${p.label.toLowerCase()} pattern`}
        values={valuesFor(key)}
        m={M}
        s={S}
        vline={key === 'stable' ? undefined : { x: 15.5, label: 'Change' }}
      />
      <div className={`ix-readout${p.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          <strong>{p.label}.</strong> {p.text}
        </p>
      </div>
    </Frame>
  );
}
