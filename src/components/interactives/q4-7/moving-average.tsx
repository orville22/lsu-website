'use client';
/*
 * Q4.7 interactive: patient-based real-time QC with a moving average.
 * Simulated stream of 400 patient sodium results; a +3 mmol/L analytical
 * shift begins at result 201. The moving average of the last N included
 * results is compared with control limits set from the pre-shift period.
 * Truncation excludes results outside 130–150 mmol/L. Parameters follow the
 * components described by Badrick et al. (2019); data are simulated.
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';
import { mean, normals, rng, sd } from '../shared/qc';

const N = 400;
export const SHIFT_AT = 200;

/** Patient results: mostly near 139, with a tail of abnormal results. */
export function stream(shift: number, seed = 5) {
  const z = normals(seed, N);
  const r = rng(seed + 1);
  return z.map((v, i) => {
    const abnormal = r() < 0.12;
    const base = abnormal ? 139 + v * 9 : 139 + v * 2.8;
    return base + (i >= SHIFT_AT ? shift : 0);
  });
}

export function movingAverage(xs: number[], block: number, trunc: boolean) {
  const out: (number | null)[] = [];
  const win: number[] = [];
  for (const x of xs) {
    if (!trunc || (x >= 130 && x <= 150)) {
      win.push(x);
      if (win.length > block) win.shift();
    }
    out.push(win.length === block ? mean(win) : null);
  }
  return out;
}

export function analyse(block: number, trunc: boolean, shift: number, seed = 5) {
  const xs = stream(shift, seed);
  const ma = movingAverage(xs, block, trunc);
  const base = ma.slice(0, SHIFT_AT).filter((v): v is number => v !== null);
  const m = mean(base);
  const s = sd(base);
  const lo = m - 3 * s;
  const hi = m + 3 * s;
  const falseAlarms = ma.slice(0, SHIFT_AT).filter((v) => v !== null && (v > hi || v < lo)).length;
  const det = ma.findIndex((v, i) => i >= SHIFT_AT && v !== null && (v > hi || v < lo));
  return { xs, ma, lo, hi, m, falseAlarms, delay: det < 0 ? null : det - SHIFT_AT + 1 };
}

const BLOCKS = [10, 20, 50];

export function MovingAverage() {
  const [block, setBlock] = useState(20);
  const [trunc, setTrunc] = useState(true);
  const a = analyse(block, trunc, 3);
  const maPts: Pt[] = a.ma
    .map((v, i) => (v === null ? null : ([i + 1, v] as Pt)))
    .filter((p): p is Pt => p !== null);
  const raw: Pt[] = a.xs.map((v, i) => [i + 1, v]);
  return (
    <Frame
      title="A moving average of patient results detects an analytical shift that no single patient result would reveal"
      keyText="Grey dots are individual sodium results; the blue line is the moving average. A shift of +3 mmol/L begins at result 201."
      note="Simulated data. Control limits are the pre-shift mean of the moving average ± 3 SD. Truncation excludes results outside 130–150 mmol/L."
    >
      <div className="ix-choices" role="group" aria-label="Block size">
        {BLOCKS.map((b) => (
          <button
            key={b}
            type="button"
            className="ix-choice"
            aria-pressed={b === block}
            onClick={() => setBlock(b)}
          >
            Block of {b}
          </button>
        ))}
      </div>
      <div className="ix-choices ix-choices-tight" role="group" aria-label="Truncation">
        <button
          type="button"
          className="ix-choice"
          aria-pressed={trunc}
          onClick={() => setTrunc(true)}
        >
          Truncate 130–150
        </button>
        <button
          type="button"
          className="ix-choice"
          aria-pressed={!trunc}
          onClick={() => setTrunc(false)}
        >
          No truncation
        </button>
      </div>
      <Chart
        name="q4-7-ma"
        label="Individual patient sodium results and their moving average, with control limits and the start of a shift"
        height={290}
        spec={{
          x: [0, N + 5],
          y: [128, 152],
          xTicks: [0, 100, 200, 300, 400],
          yTicks: [130, 135, 140, 145, 150],
          xLabel: 'Patient result number',
          yLabel: 'Sodium (mmol/L)',
          bands: [
            { y0: a.lo, y1: a.hi, fill: 'var(--ix-tint-green)', label: 'Moving average limits' },
          ],
          vlines: [{ x: SHIFT_AT + 0.5, label: 'Shift +3', dashed: true }],
          series: [
            { pts: raw, color: 'var(--ix-meter-off)', dots: true, line: false, r: 2 },
            {
              pts: maPts,
              color: 'var(--ix-solid-water)',
              width: 2.5,
              flag:
                a.delay !== null
                  ? [maPts.findIndex((p) => p[0] === SHIFT_AT + (a.delay ?? 0))]
                  : [],
            },
          ],
        }}
      />
      <dl className="ix-stats">
        <div>
          <dt>Results to detection after the shift</dt>
          <dd className={a.delay === null || a.delay > 60 ? 'ix-hot' : undefined}>
            {a.delay === null ? 'not detected' : a.delay}
          </dd>
        </div>
        <div>
          <dt>False alarms before the shift</dt>
          <dd className={a.falseAlarms > 0 ? 'ix-hot' : undefined}>{a.falseAlarms}</dd>
        </div>
      </dl>
      <div className="ix-readout" aria-live="polite">
        <p>
          {a.delay === null
            ? 'With these settings the moving average never leaves its limits: the shift is hidden in the noise.'
            : `Detected ${a.delay} results after the shift. ${block === 10 ? 'Small blocks react quickly but are noisy.' : block === 50 ? 'Large blocks are smooth but slow to react.' : 'A medium block balances speed and noise.'} ${trunc ? '' : 'Without truncation, extreme results from unwell patients widen the limits and slow detection.'}`}
        </p>
      </div>
    </Frame>
  );
}
