'use client';
/*
 * Q4.7 interactive: the block size trade-off. For each block size, the
 * number of patient results needed to detect a shift, averaged over five
 * simulated streams, for a small and a large shift. Uses the same model as
 * the moving average interactive (truncation on).
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';
import { analyse } from './moving-average';

const BLOCKS = [5, 10, 20, 30, 50, 80];
const SEEDS = [5, 17, 29, 41, 53];

export function meanDelay(block: number, shift: number) {
  const ds = SEEDS.map((s) => analyse(block, true, shift, s).delay ?? 200);
  return Math.round(ds.reduce((a, b) => a + b, 0) / ds.length);
}

export function BlockTradeoff() {
  const [shift, setShift] = useState(2);
  const small: Pt[] = BLOCKS.map((b) => [b, meanDelay(b, 2)]);
  const large: Pt[] = BLOCKS.map((b) => [b, meanDelay(b, 4)]);
  const cur = shift === 2 ? small : large;
  const best = cur.reduce((a, b) => (b[1] < a[1] ? b : a));
  return (
    <Frame
      title="The best block size depends on the size of shift to be detected: larger blocks suit smaller shifts"
      keyText="Each line shows how many patient results, on average, pass before the moving average detects a shift."
      note="Average of five simulated streams; results beyond 200 are counted as 200 (not detected). Real designs are optimised on the laboratory's own data."
    >
      <div className="ix-choices" role="group" aria-label="Shift">
        <button
          type="button"
          className="ix-choice"
          aria-pressed={shift === 2}
          onClick={() => setShift(2)}
        >
          Shift +2 mmol/L
        </button>
        <button
          type="button"
          className="ix-choice"
          aria-pressed={shift === 4}
          onClick={() => setShift(4)}
        >
          Shift +4 mmol/L
        </button>
      </div>
      <Chart
        name="q4-7-block"
        label="Patient results to detection against moving average block size for two shift sizes"
        height={250}
        spec={{
          x: [0, 85],
          y: [0, 210],
          xTicks: [0, 10, 20, 30, 50, 80],
          yTicks: [0, 50, 100, 150, 200],
          xLabel: 'Block size (results averaged)',
          yLabel: 'Results to detection',
          series: [
            {
              pts: small,
              color: 'var(--ix-solid-sodium)',
              width: shift === 2 ? 3.5 : 1.5,
              dots: true,
            },
            {
              pts: large,
              color: 'var(--ix-solid-water)',
              width: shift === 4 ? 3.5 : 1.5,
              dots: true,
            },
          ],
        }}
      />
      <ul className="ix-legend" aria-hidden="true">
        <li>
          <i className="ix-legend-line" style={{ background: 'var(--ix-solid-sodium)' }} />
          Shift +2 mmol/L
        </li>
        <li>
          <i className="ix-legend-line" style={{ background: 'var(--ix-solid-water)' }} />
          Shift +4 mmol/L
        </li>
      </ul>
      <div className="ix-readout" aria-live="polite">
        <p>
          For a shift of +{shift} mmol/L, the fastest average detection here is with a block of{' '}
          {best[0]} ({best[1]} results). Very small blocks are too noisy to separate a shift from
          normal variation; very large ones dilute the shift with old results.
        </p>
      </div>
    </Frame>
  );
}
