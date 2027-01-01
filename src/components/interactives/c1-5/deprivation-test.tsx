'use client';
/*
 * C1.5 interactive: the water deprivation and desmopressin test. Urine
 * osmolality during 8 hours without fluid, then 2 hours after desmopressin.
 * Illustrative values showing the classic patterns and the overlap between
 * partial ADH deficiency and primary polydipsia (Fenske 2018).
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';

const T = [0, 2, 4, 6, 8, 10];

type Pattern = { key: string; label: string; uosm: number[]; text: string; warn?: boolean };

export const PATTERNS: Pattern[] = [
  {
    key: 'normal',
    label: 'Normal',
    uosm: [380, 520, 650, 740, 800, 820],
    text: 'Urine concentrates steadily as ADH rises. Desmopressin adds little, because the kidney is already under maximal ADH effect.',
  },
  {
    key: 'deficiency',
    label: 'ADH deficiency',
    uosm: [110, 130, 145, 155, 165, 480],
    text: 'Urine stays dilute during deprivation because no ADH is released. Desmopressin replaces the missing hormone and the urine concentrates sharply: the kidney was able to respond all along.',
    warn: true,
  },
  {
    key: 'resistance',
    label: 'ADH resistance',
    uosm: [105, 120, 130, 140, 145, 160],
    text: 'Urine stays dilute throughout, and desmopressin has little effect, because the collecting duct cannot respond to ADH or to the drug.',
    warn: true,
  },
  {
    key: 'polydipsia',
    label: 'Primary polydipsia',
    uosm: [140, 280, 420, 520, 580, 610],
    text: 'Urine concentrates once drinking stops, but the peak is blunted: months of high urine flow wash solute out of the renal medulla, limiting maximum concentration.',
  },
  {
    key: 'partial',
    label: 'Partial ADH deficiency',
    uosm: [130, 230, 330, 400, 440, 560],
    text: 'Some concentration during deprivation and a moderate rise with desmopressin. This pattern overlaps with primary polydipsia, which is why the test classifies only about three in four patients correctly.',
    warn: true,
  },
];

export const rise = (u: number[]) => Math.round(((u[5] - u[4]) / u[4]) * 100);

export function DeprivationTest() {
  const [key, setKey] = useState('normal');
  const p = PATTERNS.find((x) => x.key === key) ?? PATTERNS[0];
  const pts: Pt[] = T.map((t, i) => [t, p.uosm[i]]);
  const ghosts = PATTERNS.filter((x) => x.key !== key).map((x) => ({
    pts: T.map((t, i) => [t, x.uosm[i]] as Pt),
    color: 'var(--ix-meter-off)',
    width: 1.5,
  }));
  return (
    <Frame
      title="After water deprivation, the response to desmopressin shows whether the pituitary or the kidney is failing"
      keyText="Pick a pattern. The grey lines are the other patterns, for comparison. Desmopressin is given at 8 hours."
      note="Illustrative urine osmolalities. Protocols vary in length and in the thresholds used."
    >
      <div className="ix-choices" role="group" aria-label="Patterns">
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
      <Chart
        name="c1-5-deprivation"
        label="Urine osmolality during water deprivation and after desmopressin for the selected pattern"
        height={290}
        spec={{
          x: [0, 10],
          y: [0, 900],
          xTicks: [0, 2, 4, 6, 8, 10],
          yTicks: [0, 300, 600, 900],
          xLabel: 'Hours from the start of deprivation',
          yLabel: 'Urine osmolality (mmol/kg)',
          rules: [{ y: 290, label: 'Plasma ≈ 290', dashed: true }],
          vlines: [{ x: 8, label: 'Desmopressin', dashed: true }],
          series: [...ghosts, { pts, color: 'var(--ix-solid-water)', dots: true, width: 3 }],
        }}
      />
      <div className={`ix-readout${p.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          Rise after desmopressin: <span className="ix-big">{rise(p.uosm)}%</span>
        </p>
        <p>{p.text}</p>
      </div>
    </Frame>
  );
}
