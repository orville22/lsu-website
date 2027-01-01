'use client';
/*
 * C1.6 interactive: specific gravity versus osmolality. Specific gravity
 * depends on the mass of solute; osmolality on the number of particles.
 * Large or heavy molecules (glucose, radiocontrast, protein) raise specific
 * gravity more than osmolality (Voinescu 2002). Values are illustrative.
 */
import { useState } from 'react';
import { Frame } from '../kit';

type Key = 'none' | 'glucose' | 'contrast' | 'protein';
type S = { label: string; osm: number; sg: number; text: string; warn?: boolean };

/** Rule of thumb used in the model: osmolality ≈ (SG − 1) × 40 000. */
export const osmFromSg = (sg: number) => Math.round((sg - 1) * 40000);

export const SCEN: Record<Key, S> = {
  none: {
    label: 'Salt and urea only',
    osm: 400,
    sg: 1.01,
    text: 'With the usual urinary solutes, sodium, chloride and urea, specific gravity and osmolality rise together and the rule of thumb holds.',
  },
  glucose: {
    label: 'Heavy glycosuria',
    osm: 680,
    sg: 1.03,
    text: 'Glucose raises both, but specific gravity more: each glucose molecule is heavier than a sodium or urea particle. The estimate overstates the osmolality.',
    warn: true,
  },
  contrast: {
    label: 'After radiocontrast',
    osm: 450,
    sg: 1.04,
    text: 'Iodinated contrast is dense but contributes few particles per gram. Specific gravity can exceed 1.040, suggesting maximal concentration, when the osmolality is modest.',
    warn: true,
  },
  protein: {
    label: 'Heavy proteinuria',
    osm: 410,
    sg: 1.016,
    text: 'Albumin is a very large molecule: it adds mass but almost no osmolality. Specific gravity rises a little; osmolality barely changes.',
    warn: true,
  },
};

export function SgOsmolality() {
  const [key, setKey] = useState<Key>('none');
  const s = SCEN[key];
  const est = osmFromSg(s.sg);
  const max = 1700;
  return (
    <Frame
      title="Specific gravity tracks the mass of solute, osmolality the number of particles, so heavy solutes make specific gravity overestimate concentration"
      keyText="Add a solute and compare the measured osmolality with the value estimated from specific gravity."
      note="Illustrative values. The estimate uses osmolality ≈ (specific gravity − 1) × 40 000; published factors vary."
    >
      <div className="ix-choices" role="group" aria-label="Urine composition">
        {(Object.keys(SCEN) as Key[]).map((k) => (
          <button
            key={k}
            type="button"
            className="ix-choice"
            aria-pressed={k === key}
            onClick={() => setKey(k)}
          >
            {SCEN[k].label}
          </button>
        ))}
      </div>
      <div
        className="ix-bars"
        role="img"
        aria-label={`Measured osmolality ${s.osm}, estimated from specific gravity ${est} mmol/kg`}
      >
        <span className="ix-bar-label">
          Measured
          <small>{s.osm} mmol/kg</small>
        </span>
        <div className="ix-bar-track">
          <span
            className="ix-seg"
            style={{ width: `${(s.osm / max) * 100}%`, background: 'var(--ix-solid-water)' }}
          />
        </div>
        <span className="ix-bar-label">
          From SG {s.sg.toFixed(3)}
          <small>{est} mmol/kg</small>
        </span>
        <div className="ix-bar-track">
          <span
            className="ix-seg"
            style={{
              width: `${(est / max) * 100}%`,
              background: s.warn ? 'var(--ix-solid-sodium)' : 'var(--ix-solid-mustard)',
            }}
          />
        </div>
      </div>
      <div className={`ix-readout${s.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>{s.text}</p>
      </div>
    </Frame>
  );
}
