'use client';
/*
 * Q4.5 interactive: what sigma means in practice. The distribution of results
 * for a method with the chosen sigma, with its existing bias, against the
 * allowable error limits. The critical systematic error
 * (ΔSEc = sigma − 1.65) is the extra shift that would put 5% of results
 * beyond the limit: the error QC must be able to detect.
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';

export const critical = (s: number) => Math.max(0, s - 1.65);

const gauss = (mu: number): Pt[] =>
  Array.from({ length: 161 }, (_, i) => {
    const x = -8 + i * 0.1;
    return [x, Math.exp(-((x - mu) ** 2) / 2)];
  });

export function CriticalError() {
  const [s, setS] = useState(6);
  const uid = useId();
  const dse = critical(s);
  // Place the method so that its distance to the upper limit equals sigma (in SD units).
  const tea = 7;
  const bias = tea - s;
  return (
    <Frame
      title="The higher the sigma, the larger the shift a method can undergo before results exceed the allowable error, and the easier that shift is to detect"
      keyText="Change the sigma. The blue curve is the method as it is; the dashed curve is the method after the critical shift."
      note="Units are the method's SD. The critical shift ΔSEc = sigma − 1.65 is the extra systematic error that puts 5% of results beyond the limit."
    >
      <div className="ix-controls ix-controls-stack">
        <label className="ix-control" htmlFor={`${uid}-s`}>
          <span className="ix-control-head">
            <span>Sigma metric</span>
            <output htmlFor={`${uid}-s`}>{s.toFixed(1)}</output>
          </span>
          <input
            id={`${uid}-s`}
            type="range"
            min={2}
            max={6.5}
            step={0.1}
            value={s}
            onChange={(e) => setS(Number(e.target.value))}
          />
        </label>
      </div>
      <Chart
        name="q4-5-crit"
        label="Method result distribution before and after the critical shift, against the allowable error limit"
        height={230}
        spec={{
          x: [-8, 8],
          y: [0, 1.1],
          xTicks: [-6, -4, -2, 0, 2, 4, 6],
          yTicks: [],
          xLabel: 'Difference from the true value (method SDs)',
          yLabel: 'Frequency',
          vlines: [
            { x: tea, label: '+TEa', color: 'var(--ix-solid-sodium)' },
            { x: -tea, label: '−TEa', color: 'var(--ix-solid-sodium)' },
          ],
          series: [
            { pts: gauss(bias), color: 'var(--ix-solid-water)', width: 3 },
            { pts: gauss(bias + dse), color: 'var(--ix-solid-sodium)', width: 2, dashed: true },
          ],
        }}
      />
      <div className={`ix-readout${dse < 2 ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          Critical shift: <span className="ix-big">{dse.toFixed(1)} SD</span>
        </p>
        <p>
          {dse >= 3
            ? `QC must detect a shift of ${dse.toFixed(1)} SD. That is large enough for a single 1-3s rule to catch quickly.`
            : dse >= 2
              ? `QC must detect a shift of ${dse.toFixed(1)} SD. Detecting it reliably needs a multirule.`
              : `QC must detect a shift of only ${dse.toFixed(1)} SD, barely distinguishable from normal scatter. Even extensive QC will often miss it.`}
        </p>
      </div>
    </Frame>
  );
}
