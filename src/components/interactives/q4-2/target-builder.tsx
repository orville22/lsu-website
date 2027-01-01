'use client';
/*
 * Q4.2 interactive: how many results are needed to set a QC mean and SD?
 * Simulated results from a stable process (true mean 5.00, true SD 0.10).
 * The running mean and SD are recalculated as more days are included; early
 * estimates wander, later ones settle. Values are simulated.
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';
import { mean, normals, round, sd } from '../shared/qc';

const TRUE_M = 5.0;
const TRUE_S = 0.1;
const N = 40;
export const DATA = normals(7, N).map((z) => TRUE_M + z * TRUE_S);

export function running(n: number) {
  const xs = DATA.slice(0, n);
  return { m: mean(xs), s: sd(xs) };
}

export function TargetBuilder() {
  const [n, setN] = useState(5);
  const uid = useId();
  const { m, s } = running(n);
  const sPts: Pt[] = [];
  for (let k = 3; k <= N; k++) {
    const r = running(k);
    sPts.push([k, r.s]);
  }
  const sErr = Math.round(((s - TRUE_S) / TRUE_S) * 100);
  return (
    <Frame
      title="A QC mean and SD estimated from a handful of results can be far from the truth; around 20 results spread over different days is a common minimum"
      keyText="Move the slider to include more days. The blue points are the results used; the lines show how the mean and SD estimates change."
      note="Simulated stable process: true mean 5.00, true SD 0.10. Limits set from too few results make rules too sensitive or too lax."
    >
      <div className="ix-controls ix-controls-stack">
        <label className="ix-control" htmlFor={`${uid}-n`}>
          <span className="ix-control-head">
            <span>Days of QC data used</span>
            <output htmlFor={`${uid}-n`}>{n}</output>
          </span>
          <input
            id={`${uid}-n`}
            type="range"
            min={3}
            max={N}
            step={1}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
          />
        </label>
      </div>
      <Chart
        name="q4-2-results"
        label="Daily QC results with the estimated mean plus and minus 2 SD"
        height={230}
        spec={{
          x: [0.5, N + 0.5],
          y: [4.6, 5.4],
          xTicks: [5, 10, 15, 20, 25, 30, 35, 40],
          yTicks: [4.7, 4.9, 5.0, 5.1, 5.3],
          xLabel: 'Day',
          yLabel: 'Result',
          bands: [
            {
              y0: m - 2 * s,
              y1: m + 2 * s,
              fill: 'var(--ix-tint-water)',
              label: 'Estimated mean ± 2 SD',
            },
          ],
          rules: [{ y: TRUE_M, label: 'True mean', dashed: true }],
          series: [
            {
              pts: DATA.slice(n).map((v, i) => [n + i + 1, v] as Pt),
              color: 'var(--ix-meter-off)',
              dots: true,
              line: false,
            },
            {
              pts: DATA.slice(0, n).map((v, i) => [i + 1, v] as Pt),
              color: 'var(--ix-solid-water)',
              dots: true,
              line: false,
            },
          ],
        }}
      />
      <Chart
        name="q4-2-sd"
        label="Estimated SD as more days are included"
        height={170}
        spec={{
          x: [0.5, N + 0.5],
          y: [0, 0.2],
          xTicks: [5, 10, 15, 20, 25, 30, 35, 40],
          yTicks: [0, 0.05, 0.1, 0.15, 0.2],
          xLabel: 'Days included',
          yLabel: 'Estimated SD',
          rules: [{ y: TRUE_S, label: 'True SD', dashed: true }],
          vlines: [{ x: n, label: `${n}`, dashed: true }],
          series: [{ pts: sPts, color: 'var(--ix-solid-sodium)', width: 2.5 }],
        }}
      />
      <dl className="ix-stats">
        <div>
          <dt>Estimated mean</dt>
          <dd>{round(m, 3)}</dd>
        </div>
        <div>
          <dt>Estimated SD</dt>
          <dd className={Math.abs(sErr) > 20 ? 'ix-hot' : undefined}>
            {round(s, 3)} ({sErr > 0 ? '+' : ''}
            {sErr}%)
          </dd>
        </div>
      </dl>
      <div
        className={`ix-readout${Math.abs(sErr) > 20 ? ' ix-readout-warn' : ''}`}
        aria-live="polite"
      >
        <p>
          {Math.abs(sErr) > 20
            ? `With ${n} results the SD is ${sErr > 0 ? 'overestimated' : 'underestimated'} by ${Math.abs(sErr)}%. ${sErr > 0 ? 'Limits would be too wide and errors missed.' : 'Limits would be too narrow and false rejections frequent.'}`
            : `With ${n} results the SD is within 20% of the true value. Estimates continue to improve as cumulative data build up.`}
        </p>
      </div>
    </Frame>
  );
}
