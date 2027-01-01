'use client';
/*
 * C1.3 interactive: monitoring correction of chronic hyponatraemia.
 * Limit from the European guideline: no more than 10 mmol/L in the first
 * 24 h and 8 mmol/L in each 24 h after. Scenarios are illustrative.
 */
import { useState } from 'react';
import { C, Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';

const T = [0, 6, 12, 18, 24, 30, 36, 42, 48];
const BASE = 118;

type Scenario = {
  key: string;
  label: string;
  na: number[];
  /** Index of a result from a different method (direct ISE), if any. */
  other?: number;
  text: string;
  warn?: boolean;
};

export const SCENARIOS: Scenario[] = [
  {
    key: 'track',
    label: 'On track',
    na: [118, 120, 122, 124, 126, 128, 129, 131, 133],
    text: 'Sodium rises by 8 mmol/L in the first 24 hours and 7 in the next: inside both limits.',
  },
  {
    key: 'over',
    label: 'Overcorrection',
    na: [118, 121, 126, 131, 134, 136, 137, 138, 138],
    text: 'A brisk water diuresis (for example once the cause of ADH release is removed) raises sodium by 16 mmol/L in 24 hours. The 12-hour result, already 8 above baseline, was the time to phone.',
    warn: true,
  },
  {
    key: 'switch',
    label: 'Method switch',
    na: [118, 120, 127, 124, 126, 128, 129, 131, 133],
    other: 2,
    text: 'The 12-hour sample went to the blood gas analyser (direct ISE). Its result sits 5 mmol/L above the trend: a method difference, not correction. Read alone, it suggests the limit is about to be breached.',
    warn: true,
  },
];

/** Limit line: baseline + 10 by 24 h, then + 8 per further 24 h. */
export function limitAt(t: number) {
  return t <= 24 ? BASE + (10 * t) / 24 : BASE + 10 + (8 * (t - 24)) / 24;
}

/** Rise in the first 24 hours. */
export function rise24(na: number[]) {
  return na[T.indexOf(24)] - na[0];
}

export function CorrectionTracker() {
  const [key, setKey] = useState('track');
  const sc = SCENARIOS.find((s) => s.key === key) ?? SCENARIOS[0];
  const pts: Pt[] = T.map((t, i) => [t, sc.na[i]]);
  const over = pts
    .map((p, i) => (p[1] > limitAt(p[0]) + 0.01 && i !== sc.other ? i : -1))
    .filter((i) => i >= 0);
  const main = sc.other === undefined ? pts : pts.filter((_, i) => i !== sc.other);
  return (
    <Frame
      title="In chronic hyponatraemia, sodium should rise by no more than 10 mmol/L in the first 24 hours"
      keyText="The dashed line is the upper limit of a safe rise from the starting sodium. Pick a scenario."
      note="Illustrative results, sampled every 6 hours. Limits from the European clinical practice guideline."
    >
      <div className="ix-choices" role="group" aria-label="Scenarios">
        {SCENARIOS.map((s) => (
          <button
            key={s.key}
            type="button"
            className="ix-choice"
            aria-pressed={s.key === key}
            onClick={() => setKey(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <Chart
        name="c1-3-correction"
        label="Serum sodium over 48 hours of treatment against the safe correction limit"
        height={290}
        spec={{
          x: [0, 48],
          y: [114, 142],
          xTicks: [0, 12, 24, 36, 48],
          yTicks: [115, 120, 125, 130, 135, 140],
          xLabel: 'Hours from the first sodium',
          yLabel: 'Sodium (mmol/L)',
          bands: [{ y0: 135, y1: 142, fill: 'var(--ix-tint-green)', label: 'Reference interval' }],
          rules: [{ y: BASE, label: 'Start 118', dashed: true }],
          series: [
            {
              pts: T.map((t) => [t, limitAt(t)] as Pt),
              color: C.sodium,
              dashed: true,
              width: 2,
            },
            {
              pts: main,
              color: 'var(--ix-solid-water)',
              dots: true,
              flag: over.map((i) => main.findIndex((p) => p === pts[i])).filter((i) => i >= 0),
            },
            ...(sc.other !== undefined
              ? [
                  {
                    pts: [pts[sc.other]],
                    color: 'var(--ix-solid-mustard)',
                    line: false,
                    dots: true,
                    r: 6,
                    flag: [0],
                  },
                ]
              : []),
          ],
        }}
      />
      <ul className="ix-legend" aria-hidden="true">
        <li>
          <i className="ix-legend-dot" style={{ background: 'var(--ix-solid-water)' }} />
          Main analyser (indirect ISE)
        </li>
        {sc.other !== undefined && (
          <li>
            <i className="ix-legend-dot" style={{ background: 'var(--ix-solid-mustard)' }} />
            Blood gas analyser (direct ISE)
          </li>
        )}
        <li>
          <i className="ix-legend-dash" style={{ color: 'var(--ix-solid-sodium)' }} />
          Upper limit of a safe rise
        </li>
      </ul>
      <div className={`ix-readout${sc.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          Rise in the first 24 hours: <span className="ix-big">{rise24(sc.na)} mmol/L</span>
        </p>
        <p>{sc.text}</p>
      </div>
    </Frame>
  );
}
