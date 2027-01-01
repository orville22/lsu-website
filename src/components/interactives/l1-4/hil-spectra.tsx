'use client';
/*
 * L1.4 interactive: why haemoglobin, bilirubin and lipaemia interfere
 * spectrally. Schematic absorbance curves: oxyhaemoglobin (Soret peak near
 * 415 nm, smaller peaks near 541 and 577 nm), bilirubin (broad peak near
 * 455 nm) and turbidity (apparent absorbance falling with wavelength). The
 * curve shapes are qualitative; heights are not to scale.
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';

const gauss = (x: number, mu: number, sd: number, h: number) =>
  h * Math.exp(-((x - mu) ** 2) / (2 * sd * sd));
const XS = Array.from({ length: 73 }, (_, i) => 340 + i * 5);

export const CURVES = {
  haem: {
    label: 'Haemoglobin',
    color: 'var(--ix-solid-sodium)',
    f: (x: number) =>
      gauss(x, 415, 14, 1) +
      gauss(x, 541, 12, 0.14) +
      gauss(x, 577, 10, 0.15) +
      gauss(x, 555, 32, 0.07),
  },
  bili: {
    label: 'Bilirubin',
    color: 'var(--ix-solid-mustard)',
    f: (x: number) => gauss(x, 455, 38, 0.8),
  },
  lip: {
    label: 'Lipaemia (turbidity)',
    color: 'var(--ix-solid-water)',
    f: (x: number) => 0.62 * (340 / x) ** 3.2,
  },
} as const;
type K = keyof typeof CURVES;

const ASSAYS = [
  { nm: 340, label: 'NADH (AST, ALT)' },
  { nm: 505, label: 'Jaffe, Trinder' },
  { nm: 570, label: '' },
  { nm: 660, label: '' },
];

export function affected(k: K, nm: number) {
  return CURVES[k].f(nm) > 0.08;
}

export function HilSpectra() {
  const [on, setOn] = useState<K[]>(['haem', 'bili', 'lip']);
  const [nm, setNm] = useState(505);
  const toggle = (k: K) => setOn((o) => (o.includes(k) ? o.filter((x) => x !== k) : [...o, k]));
  const hit = on.filter((k) => affected(k, nm));
  return (
    <Frame
      title="Haemoglobin, bilirubin and lipaemia absorb or scatter light at wavelengths many assays use, which is how they interfere spectrally"
      keyText="Switch interferents on and off, then choose a measuring wavelength. The dashed line marks the wavelength."
      note="Schematic curves: peak positions are realistic, heights are not to scale and depend on concentration."
    >
      <p className="ix-case">Interferents</p>
      <div className="ix-choices ix-choices-tight" role="group" aria-label="Interferents">
        {(Object.keys(CURVES) as K[]).map((k) => (
          <button
            key={k}
            type="button"
            className="ix-choice"
            aria-pressed={on.includes(k)}
            onClick={() => toggle(k)}
          >
            {CURVES[k].label}
          </button>
        ))}
      </div>
      <p className="ix-case">Measuring wavelength</p>
      <div className="ix-choices ix-choices-tight" role="group" aria-label="Measuring wavelength">
        {ASSAYS.map((a) => (
          <button
            key={a.nm}
            type="button"
            className="ix-choice"
            aria-pressed={a.nm === nm}
            onClick={() => setNm(a.nm)}
          >
            {a.nm} nm{a.label ? ` · ${a.label}` : ''}
          </button>
        ))}
      </div>
      <Chart
        name="l1-4-spectra"
        label="Schematic absorbance of haemoglobin, bilirubin and turbidity from 340 to 700 nm"
        height={260}
        spec={{
          x: [340, 700],
          y: [0, 1.05],
          xTicks: [350, 400, 450, 500, 550, 600, 650, 700],
          yTicks: [],
          xLabel: 'Wavelength (nm)',
          yLabel: 'Absorbance (relative)',
          vlines: [{ x: nm, label: `${nm} nm`, dashed: true }],
          series: on.map((k) => ({
            pts: XS.map((x) => [x, CURVES[k].f(x)] as Pt),
            color: CURVES[k].color,
            width: 3,
          })),
        }}
      />
      <ul className="ix-legend" aria-hidden="true">
        {on.map((k) => (
          <li key={k}>
            <i className="ix-legend-line" style={{ background: CURVES[k].color }} />
            {CURVES[k].label}
          </li>
        ))}
      </ul>
      <div className={`ix-readout${hit.length ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          {on.length === 0
            ? 'Switch on an interferent to see where it absorbs.'
            : hit.length
              ? `At ${nm} nm, ${hit.map((k) => CURVES[k].label.toLowerCase()).join(' and ')} ${hit.length > 1 ? 'add' : 'adds'} absorbance the analyser cannot tell apart from the reaction it is measuring.`
              : `At ${nm} nm the selected interferents add little absorbance, though they can still interfere chemically or by volume displacement.`}
        </p>
      </div>
    </Frame>
  );
}
