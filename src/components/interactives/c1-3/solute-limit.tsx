'use client';
/*
 * C1.3 interactive: why low solute intake limits water excretion even with
 * ADH switched off. Maximum urine volume = daily solute excreted ÷ minimum
 * urine osmolality. Teaching model: insensible losses and stool water are
 * ignored; real patients vary.
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';

export function maxUrineLitres(soluteMmol: number, minUosm: number) {
  return soluteMmol / minUosm;
}

const PRESETS = [
  { label: 'Usual diet', solute: 750, intake: 2.5 },
  { label: 'Tea and toast', solute: 250, intake: 3 },
  { label: 'Very high intake', solute: 750, intake: 9 },
];

const r1 = (x: number) => Math.round(x * 10) / 10;

export function SoluteLimit() {
  const [solute, setSolute] = useState(750);
  const [intake, setIntake] = useState(2.5);
  const [minU, setMinU] = useState(100);
  const uid = useId();
  const maxU = maxUrineLitres(solute, minU);
  const excess = intake - maxU;
  const scale = Math.max(intake, maxU, 4) * 1.08;
  const pct = (x: number) => `${((Math.max(0, x) / scale) * 100).toFixed(1)}%`;
  return (
    <Frame
      title="Urine can only carry water out with solute, so a low solute intake caps how much water can be excreted"
      keyText="Pick a situation or move the sliders. ADH is fully suppressed throughout: the urine is as dilute as the kidney can make it."
      note="Teaching model: stool water and insensible losses are left out."
    >
      <div className="ix-choices" role="group" aria-label="Situations">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="ix-choice"
            aria-pressed={p.solute === solute && p.intake === intake && minU === 100}
            onClick={() => {
              setSolute(p.solute);
              setIntake(p.intake);
              setMinU(100);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="ix-controls">
        <label className="ix-control" htmlFor={`${uid}-s`}>
          <span className="ix-control-head">
            <span>Solute excreted per day</span>
            <output htmlFor={`${uid}-s`}>{solute} mmol</output>
          </span>
          <input
            id={`${uid}-s`}
            type="range"
            min={100}
            max={1000}
            step={25}
            value={solute}
            onChange={(e) => setSolute(Number(e.target.value))}
          />
        </label>
        <label className="ix-control" htmlFor={`${uid}-i`}>
          <span className="ix-control-head">
            <span>Water intake per day</span>
            <output htmlFor={`${uid}-i`}>{intake} L</output>
          </span>
          <input
            id={`${uid}-i`}
            type="range"
            min={0.5}
            max={12}
            step={0.5}
            value={intake}
            onChange={(e) => setIntake(Number(e.target.value))}
          />
        </label>
        <label className="ix-control" htmlFor={`${uid}-u`}>
          <span className="ix-control-head">
            <span>Most dilute urine possible</span>
            <output htmlFor={`${uid}-u`}>{minU} mmol/kg</output>
          </span>
          <input
            id={`${uid}-u`}
            type="range"
            min={50}
            max={150}
            step={10}
            value={minU}
            onChange={(e) => setMinU(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="ix-bars" aria-hidden="true">
        <span className="ix-bar-label">
          Water in
          <small>intake</small>
        </span>
        <div className="ix-bar-track">
          <span
            className="ix-seg"
            style={{ width: pct(intake), background: 'var(--ix-solid-water)' }}
          />
        </div>
        <span className="ix-bar-label">
          Water out
          <small>maximum urine</small>
        </span>
        <div className="ix-bar-track">
          <span
            className="ix-seg"
            style={{ width: pct(Math.min(maxU, scale)), background: 'var(--ix-solid-green)' }}
          />
        </div>
      </div>
      <div className={`ix-readout${excess > 0 ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          Maximum urine: {solute} mmol ÷ {minU} mmol/kg ={' '}
          <span className="ix-big">{r1(maxU)} L/day</span>
        </p>
        {excess > 0 ? (
          <p>
            <strong>About {r1(excess)} L a day is retained</strong>, so the sodium falls even though
            ADH is switched off.
          </p>
        ) : (
          <p>All of the water taken in can be excreted. The sodium stays normal.</p>
        )}
        <p className="ix-sub">
          More solute (protein, salt) raises the ceiling; that is why a poor diet lowers the water a
          person can tolerate.
        </p>
      </div>
    </Frame>
  );
}
