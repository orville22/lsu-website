'use client';
/*
 * Q4.3 interactive: systematic versus random error. The distribution of
 * results for one sample, against the allowable error limits. Systematic
 * error moves the whole distribution; random error widens it. The fraction
 * of results outside the limits is calculated from the normal distribution.
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';

const TEA = 4; // allowable error, in units of the stable SD

/** Standard normal cumulative distribution (Abramowitz–Stegun 26.2.17). */
export function phi(x: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp((-x * x) / 2);
  const p =
    d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x > 0 ? 1 - p : p;
}

export function outside(bias: number, sdMult: number) {
  return phi((-TEA - bias) / sdMult) + (1 - phi((TEA - bias) / sdMult));
}

const curve = (bias: number, s: number): Pt[] =>
  Array.from({ length: 121 }, (_, i) => {
    const x = -6 + i * 0.1;
    return [x, Math.exp(-((x - bias) ** 2) / (2 * s * s)) / s];
  });

export function ErrorTypes() {
  const [bias, setBias] = useState(0);
  const [s, setS] = useState(1);
  const uid = useId();
  const out = outside(bias, s) * 100;
  return (
    <Frame
      title="Systematic error moves every result in one direction; random error widens the scatter. Both push results beyond the allowable limits"
      keyText="Add bias (systematic error) or imprecision (random error). The grey curve is the stable process."
      note="Distances are in units of the stable SD. Allowable error is set at ±4 SD for illustration."
    >
      <div className="ix-controls">
        <label className="ix-control" htmlFor={`${uid}-b`}>
          <span className="ix-control-head">
            <span>Systematic error (bias)</span>
            <output htmlFor={`${uid}-b`}>{bias.toFixed(1)} SD</output>
          </span>
          <input
            id={`${uid}-b`}
            type="range"
            min={-3}
            max={3}
            step={0.1}
            value={bias}
            onChange={(e) => setBias(Number(e.target.value))}
          />
        </label>
        <label className="ix-control" htmlFor={`${uid}-s`}>
          <span className="ix-control-head">
            <span>Random error (SD multiplier)</span>
            <output htmlFor={`${uid}-s`}>× {s.toFixed(1)}</output>
          </span>
          <input
            id={`${uid}-s`}
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={s}
            onChange={(e) => setS(Number(e.target.value))}
          />
        </label>
      </div>
      <Chart
        name="q4-3-error"
        label="Distribution of results with the selected bias and imprecision against allowable error limits"
        height={230}
        spec={{
          x: [-6, 6],
          y: [0, 1.05],
          xTicks: [-6, -4, -2, 0, 2, 4, 6],
          yTicks: [],
          xLabel: 'Difference from the true value (stable SDs)',
          yLabel: 'Frequency',
          vlines: [
            { x: -TEA, label: '−TEa', color: 'var(--ix-solid-sodium)' },
            { x: TEA, label: '+TEa', color: 'var(--ix-solid-sodium)' },
          ],
          series: [
            { pts: curve(0, 1), color: 'var(--ix-meter-off)', width: 2 },
            { pts: curve(bias, s), color: 'var(--ix-solid-water)', width: 3 },
          ],
        }}
      />
      <div className={`ix-readout${out > 1 ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          Results beyond the allowable limits:{' '}
          <span className="ix-big">{out < 0.1 ? '< 0.1' : out.toFixed(1)}%</span>
        </p>
        <p>
          {bias === 0 && s === 1
            ? 'The stable process: almost every result is within the allowable error.'
            : Math.abs(bias) > 0 && s > 1
              ? 'Both errors together: the distribution has moved and widened.'
              : Math.abs(bias) > 0
                ? 'Systematic error: every result is moved the same way, so one tail crosses the limit.'
                : 'Random error: the centre is unchanged, but both tails spread beyond the limits.'}
        </p>
      </div>
    </Frame>
  );
}
