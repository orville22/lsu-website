'use client';
/*
 * C1.3 interactive: correcting sodium for glucose.
 * Corrected Na = measured Na + 2.4 × (glucose − 5.5) / 5.5, for glucose above
 * 5.5 mmol/L (Hillier 1999, as adopted by the European guideline).
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';

export function correctedNa(na: number, glucose: number) {
  return na + Math.max(0, (glucose - 5.5) / 5.5) * 2.4;
}

const PRESETS = [
  { label: 'Worked example', na: 128, glu: 33 },
  { label: 'Glucose explains part of it', na: 122, glu: 22 },
  { label: 'Normal glucose', na: 126, glu: 5.5 },
];

const r1 = (x: number) => Math.round(x * 10) / 10;

export function GlucoseCorrection() {
  const [na, setNa] = useState(128);
  const [glu, setGlu] = useState(33);
  const uid = useId();
  const corr = correctedNa(na, glu);
  const steps = Math.max(0, (glu - 5.5) / 5.5);
  const explained = corr >= 135;
  return (
    <Frame
      title="Glucose held outside cells lowers the measured sodium by about 2.4 mmol/L for every 5.5 mmol/L it rises"
      keyText="Pick an example or move the sliders. The corrected sodium estimates what the sodium would be at a normal glucose."
      note="The 2.4 factor is an average: the fall is smaller at modest glucose and larger above about 22 mmol/L."
    >
      <div className="ix-choices" role="group" aria-label="Examples">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="ix-choice"
            aria-pressed={p.na === na && p.glu === glu}
            onClick={() => {
              setNa(p.na);
              setGlu(p.glu);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="ix-controls">
        <label className="ix-control" htmlFor={`${uid}-na`}>
          <span className="ix-control-head">
            <span>Measured sodium</span>
            <output htmlFor={`${uid}-na`}>{na} mmol/L</output>
          </span>
          <input
            id={`${uid}-na`}
            type="range"
            min={110}
            max={145}
            step={1}
            value={na}
            onChange={(e) => setNa(Number(e.target.value))}
          />
        </label>
        <label className="ix-control" htmlFor={`${uid}-glu`}>
          <span className="ix-control-head">
            <span>Glucose</span>
            <output htmlFor={`${uid}-glu`}>{glu} mmol/L</output>
          </span>
          <input
            id={`${uid}-glu`}
            type="range"
            min={4}
            max={60}
            step={0.5}
            value={glu}
            onChange={(e) => setGlu(Number(e.target.value))}
          />
        </label>
      </div>
      <dl className="ix-stats">
        <div>
          <dt>Steps of 5.5 mmol/L above normal</dt>
          <dd>{r1(steps)}</dd>
        </div>
        <div>
          <dt>Added to the sodium ({r1(steps)} × 2.4)</dt>
          <dd>+{r1(steps * 2.4)} mmol/L</dd>
        </div>
        <div>
          <dt>Corrected sodium</dt>
          <dd className="ix-hot">{r1(corr)} mmol/L</dd>
        </div>
      </dl>
      <div className={`ix-readout${explained ? '' : ' ix-readout-warn'}`} aria-live="polite">
        {steps === 0 ? (
          <p>
            Glucose is not raised, so no correction applies. If the sodium is low, look for another
            cause.
          </p>
        ) : explained ? (
          <p>
            <strong>The glucose explains the low sodium.</strong> At a normal glucose the sodium
            would be about {Math.round(corr)} mmol/L. This is hypertonic hyponatraemia, not a water
            excess.
          </p>
        ) : (
          <p>
            <strong>The glucose explains only part of it.</strong> Even corrected, the sodium is
            about {Math.round(corr)} mmol/L, so a second, hypotonic process is also present.
          </p>
        )}
      </div>
    </Frame>
  );
}
