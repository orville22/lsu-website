'use client';
/*
 * C1.6 interactive: fractional excretion of sodium and urea.
 * FE = (urine X × plasma creatinine) / (plasma X × urine creatinine) × 100.
 * Thresholds: FENa < 1% (Espinel 1976; Miller 1978); FEUrea ≤ 35% on
 * diuretics (Carvounis 2002). Presets are illustrative.
 */
import { useState } from 'react';
import { Frame } from '../kit';

type In = {
  pNa: number;
  uNa: number;
  pCr: number;
  uCr: number;
  pUr: number;
  uUr: number;
  diuretic: boolean;
};

/** Plasma creatinine in µmol/L, urine creatinine in mmol/L. */
export function fe(u: number, p: number, uCr: number, pCrUmol: number) {
  return Math.round(((u * (pCrUmol / 1000)) / (p * uCr)) * 1000) / 10;
}

const PRESETS: { label: string; v: In }[] = [
  {
    label: 'Low perfusion',
    v: { pNa: 136, uNa: 12, pCr: 180, uCr: 14, pUr: 18, uUr: 420, diuretic: false },
  },
  {
    label: 'Tubular injury',
    v: { pNa: 134, uNa: 58, pCr: 320, uCr: 4.2, pUr: 24, uUr: 160, diuretic: false },
  },
  {
    label: 'The case: on furosemide',
    v: { pNa: 137, uNa: 52, pCr: 210, uCr: 6.0, pUr: 21, uUr: 190, diuretic: true },
  },
];

const FIELDS: [keyof In, string, string][] = [
  ['pNa', 'Plasma sodium', 'mmol/L'],
  ['uNa', 'Urine sodium', 'mmol/L'],
  ['pCr', 'Plasma creatinine', 'µmol/L'],
  ['uCr', 'Urine creatinine', 'mmol/L'],
  ['pUr', 'Plasma urea', 'mmol/L'],
  ['uUr', 'Urine urea', 'mmol/L'],
];

export function interpretFe(feNa: number, feUr: number, diuretic: boolean) {
  if (!diuretic) {
    if (feNa < 1)
      return {
        head: 'Sodium retention',
        body: `FENa ${feNa}% is below 1%: the tubules are reabsorbing sodium avidly, as they do when perfusion is low. It does not exclude early or some forms of intrinsic injury.`,
        warn: false,
      };
    if (feNa > 2)
      return {
        head: 'Sodium not retained',
        body: `FENa ${feNa}% is above 2%: the tubules are not conserving sodium, which fits tubular injury when creatinine is rising and no diuretic has been given.`,
        warn: true,
      };
    return {
      head: 'Indeterminate',
      body: `FENa ${feNa}% lies between 1% and 2%, where the test does not separate the causes well.`,
      warn: true,
    };
  }
  return feUr <= 35
    ? {
        head: 'Sodium retention, despite the diuretic',
        body: `FENa ${feNa}% is raised by the diuretic and cannot be used. FEUrea ${feUr}% is 35% or less: urea is being reabsorbed avidly, which points to low perfusion.`,
        warn: false,
      }
    : {
        head: 'No evidence of retention',
        body: `FENa cannot be used on a diuretic. FEUrea ${feUr}% is above 35%, which does not support low perfusion; above 50% favours intrinsic injury.`,
        warn: true,
      };
}

export function FeCalculator() {
  const [v, setV] = useState<In>(PRESETS[0].v);
  const feNa = fe(v.uNa, v.pNa, v.uCr, v.pCr);
  const feUr = fe(v.uUr, v.pUr, v.uCr, v.pCr);
  const r = interpretFe(feNa, feUr, v.diuretic);
  return (
    <Frame
      title="Fractional excretion removes the effect of urine volume; on a diuretic, fractional urea excretion replaces sodium"
      keyText="Load an example or type results. All urine results must come from one sample, collected with the blood."
      note="Cut-offs come from studies of oliguric acute kidney injury; none is diagnostic on its own."
    >
      <div className="ix-choices" role="group" aria-label="Examples">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="ix-choice"
            aria-pressed={p.v === v}
            onClick={() => setV(p.v)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="ix-controls ix-controls-grid">
        {FIELDS.map(([k, label, unit]) => (
          <label key={k} className="ix-control">
            <span className="ix-control-head">
              <span>{label}</span>
              <span className="ix-unit">{unit}</span>
            </span>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              value={v[k] as number}
              onChange={(e) => setV({ ...v, [k]: Number(e.target.value) || 0 })}
            />
          </label>
        ))}
        <label className="ix-control ix-control-check">
          <input
            type="checkbox"
            checked={v.diuretic}
            onChange={(e) => setV({ ...v, diuretic: e.target.checked })}
          />
          <span>Diuretic in the last 24 hours</span>
        </label>
      </div>
      <dl className="ix-stats">
        <div>
          <dt>FENa</dt>
          <dd className={v.diuretic ? 'ix-struck' : undefined}>{feNa}%</dd>
        </div>
        <div>
          <dt>FEUrea</dt>
          <dd>{feUr}%</dd>
        </div>
      </dl>
      <div className={`ix-readout${r.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          <span className="ix-big">{r.head}</span>
        </p>
        <p>{r.body}</p>
      </div>
    </Frame>
  );
}
