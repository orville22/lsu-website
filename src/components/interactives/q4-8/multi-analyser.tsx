'use client';
/*
 * Q4.8 interactive: QC across two analysers. Analyser B runs 3% higher than
 * A for the same control. Evaluated against each analyser's own mean, both
 * look in control; against a common target, B's bias becomes visible.
 * Simulated data; control mean 5.00 mmol/L, SD 0.06 mmol/L.
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';
import { mean, normals, round } from '../shared/qc';

const M = 5.0;
const S = 0.06;
const BIAS = 0.15;
const ZA = normals(61, 20);
const ZB = normals(67, 20);
export const A = ZA.map((z) => M + z * S);
export const B = ZB.map((z) => M + BIAS + z * S);

export function zScores(xs: number[], m: number) {
  return xs.map((x) => (x - m) / S);
}

export function MultiAnalyser() {
  const [mode, setMode] = useState<'own' | 'common'>('own');
  const mA = mode === 'own' ? mean(A) : M;
  const mB = mode === 'own' ? mean(B) : M;
  const za = zScores(A, mA);
  const zb = zScores(B, mB);
  const pa: Pt[] = za.map((z, i) => [i + 1 - 0.12, z]);
  const pb: Pt[] = zb.map((z, i) => [i + 1 + 0.12, z]);
  const bHigh = zb.every((z) => z > 0) || zb.filter((z) => z > 0).length >= 18;
  return (
    <Frame
      title="When each analyser is judged against its own QC mean, a bias between analysers is invisible; a common target reveals it"
      keyText="Blue is analyser A, yellow is analyser B, measuring the same control. Switch how the QC mean is set."
      note="Simulated data. Analyser B runs 0.15 mmol/L (3%) higher than A, or 2.5 SD."
    >
      <div className="ix-choices" role="group" aria-label="Target">
        <button
          type="button"
          className="ix-choice"
          aria-pressed={mode === 'own'}
          onClick={() => setMode('own')}
        >
          Each analyser&apos;s own mean
        </button>
        <button
          type="button"
          className="ix-choice"
          aria-pressed={mode === 'common'}
          onClick={() => setMode('common')}
        >
          Common target for both
        </button>
      </div>
      <Chart
        name="q4-8-multi"
        label="QC z-scores for two analysers against either their own means or a common target"
        height={270}
        spec={{
          x: [0.5, 20.5],
          y: [-4, 4.5],
          xTicks: [5, 10, 15, 20],
          yTicks: [-3, -2, -1, 0, 1, 2, 3, 4],
          xLabel: 'Run',
          yLabel: 'z-score (SD)',
          fmtY: (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0'),
          rules: [
            { y: 0, strong: true },
            { y: 2, dashed: true, color: 'var(--ix-solid-mustard)' },
            { y: -2, dashed: true, color: 'var(--ix-solid-mustard)' },
            { y: 3, color: 'var(--ix-solid-sodium)' },
            { y: -3, color: 'var(--ix-solid-sodium)' },
          ],
          series: [
            { pts: pa, color: 'var(--ix-solid-water)', dots: true, line: false },
            { pts: pb, color: 'var(--ix-solid-mustard)', dots: true, line: false },
          ],
        }}
      />
      <dl className="ix-stats">
        <div>
          <dt>Mean, analyser A</dt>
          <dd>{round(mean(A), 2)} mmol/L</dd>
        </div>
        <div>
          <dt>Mean, analyser B</dt>
          <dd className={mode === 'common' ? 'ix-hot' : undefined}>{round(mean(B), 2)} mmol/L</dd>
        </div>
      </dl>
      <div
        className={`ix-readout${mode === 'common' && bHigh ? ' ix-readout-warn' : ''}`}
        aria-live="polite"
      >
        <p>
          {mode === 'own'
            ? 'Both analysers scatter around zero and pass every rule. Each is stable, but nothing on these charts compares one with the other.'
            : 'Against a common target, analyser B sits above the mean on almost every run and frequently beyond 2 SD. A patient tested on B gets results about 3% higher than on A.'}
        </p>
      </div>
    </Frame>
  );
}
