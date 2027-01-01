'use client';
/*
 * C1.4 interactive: the osmolal gap confirms pseudohyponatraemia. Calculated
 * osmolality = 2 × Na + glucose + urea. With the indirect sodium a gap opens;
 * with the direct sodium it closes, because the osmometer measures the water
 * phase and was never affected. Case values.
 */
import { useState } from 'react';
import { Frame } from '../kit';

const CASE = { indirect: 128, direct: 139, glucose: 5.5, urea: 5, measured: 289 };
export const calc = (na: number) => 2 * na + CASE.glucose + CASE.urea;

export function GapCheck() {
  const [which, setWhich] = useState<'indirect' | 'direct'>('indirect');
  const na = CASE[which];
  const c = calc(na);
  const gap = CASE.measured - c;
  const scale = 320;
  const pct = (x: number) => `${((x / scale) * 100).toFixed(1)}%`;
  return (
    <Frame
      title="Measured osmolality is unaffected by lipid, so the osmolal gap closes when the direct sodium is used"
      keyText="The case sample. Choose which sodium goes into the calculated osmolality."
      note="Calculated osmolality = 2 × Na + glucose + urea (all mmol/L). Measured by freezing point osmometry."
    >
      <div className="ix-choices" role="group" aria-label="Sodium used">
        <button
          type="button"
          className="ix-choice"
          aria-pressed={which === 'indirect'}
          onClick={() => setWhich('indirect')}
        >
          Indirect ISE sodium, 128
        </button>
        <button
          type="button"
          className="ix-choice"
          aria-pressed={which === 'direct'}
          onClick={() => setWhich('direct')}
        >
          Direct ISE sodium, 139
        </button>
      </div>
      <div className="ix-bars" aria-hidden="true">
        <span className="ix-bar-label">
          Calculated
          <small>2 × Na + glucose + urea</small>
        </span>
        <div className="ix-bar-track">
          <span
            className="ix-seg"
            style={{ width: pct(2 * na), background: 'var(--ix-solid-sodium)' }}
          />
          <span
            className="ix-seg"
            style={{ width: pct(CASE.glucose + CASE.urea), background: 'var(--ix-solid-green)' }}
          />
          {gap > 0.5 && <span className="ix-seg ix-seg-gap" style={{ width: pct(gap) }} />}
        </div>
        <span className="ix-bar-label">
          Measured
          <small>freezing point</small>
        </span>
        <div className="ix-bar-track">
          <span
            className="ix-seg"
            style={{ width: pct(CASE.measured), background: 'var(--ix-solid-water)' }}
          />
        </div>
      </div>
      <div className={`ix-readout${gap > 10 ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          2 × {na} + {CASE.glucose} + {CASE.urea} = <strong>{c}</strong> · measured {CASE.measured}{' '}
          · gap <span className="ix-big">{Math.round(gap * 10) / 10} mmol/kg</span>
        </p>
        <p>
          {which === 'indirect'
            ? 'A large gap with a normal measured osmolality: the calculated value was built on a falsely low sodium.'
            : 'With the direct sodium the gap all but disappears, which confirms that the indirect result was the one in error.'}
        </p>
      </div>
    </Frame>
  );
}
