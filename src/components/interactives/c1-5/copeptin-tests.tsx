'use client';
/*
 * C1.5 interactive: reading copeptin in the polyuria–polydipsia work-up.
 * Cut-offs: baseline > 21.4 pmol/L without thirsting indicates ADH resistance
 * (Timper 2015); hypertonic saline-stimulated copeptin ≤ 4.9 pmol/L once sodium
 * exceeds 149 mmol/L indicates ADH deficiency (Fenske 2018; Refardt 2023);
 * arginine-stimulated copeptin ≤ 3.8 pmol/L at 60 min (Refardt 2023).
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';

type Test = 'baseline' | 'saline' | 'arginine';
const TESTS: Record<Test, { label: string; cut: number; max: number; when: string }> = {
  baseline: {
    label: 'Baseline, no thirsting',
    cut: 21.4,
    max: 60,
    when: 'Random sample, normal fluid intake.',
  },
  saline: {
    label: 'Hypertonic saline',
    cut: 4.9,
    max: 20,
    when: 'Measured once plasma sodium exceeds 149 mmol/L during a 3% saline infusion.',
  },
  arginine: {
    label: 'Arginine',
    cut: 3.8,
    max: 20,
    when: 'Measured 60 minutes after an arginine infusion.',
  },
};

export function interpret(test: Test, v: number) {
  const t = TESTS[test];
  if (test === 'baseline')
    return v > t.cut
      ? {
          head: 'ADH resistance',
          body: 'A baseline copeptin above 21.4 pmol/L identifies ADH resistance without a deprivation test: the pituitary is releasing plenty of ADH and the kidney is not responding.',
          warn: true,
        }
      : {
          head: 'Not ADH resistance',
          body: 'At or below 21.4 pmol/L, ADH resistance is unlikely. To separate ADH deficiency from primary polydipsia, a stimulated copeptin is needed.',
          warn: false,
        };
  return v <= t.cut
    ? {
        head: 'ADH deficiency',
        body: `At or below ${t.cut} pmol/L the pituitary did not respond to the stimulus.`,
        warn: true,
      }
    : {
        head: 'Primary polydipsia',
        body: `Above ${t.cut} pmol/L the pituitary released ADH normally when stimulated; the dilute urine reflects high intake.`,
        warn: false,
      };
}

export function CopeptinTests() {
  const [test, setTest] = useState<Test>('baseline');
  const [v, setV] = useState(48);
  const uid = useId();
  const t = TESTS[test];
  const r = interpret(test, v);
  return (
    <Frame
      title="Copeptin separates the three causes of hypotonic polyuria: high at baseline in ADH resistance, low after stimulation in ADH deficiency"
      keyText="Choose a test, then move the copeptin result across the cut-off."
      note="Cut-offs from the multicentre studies cited in the lesson; assays and local protocols may differ."
    >
      <div className="ix-choices" role="group" aria-label="Test">
        {(Object.keys(TESTS) as Test[]).map((k) => (
          <button
            key={k}
            type="button"
            className="ix-choice"
            aria-pressed={k === test}
            onClick={() => {
              setTest(k);
              setV(k === 'baseline' ? 48 : 2.5);
            }}
          >
            {TESTS[k].label}
          </button>
        ))}
      </div>
      <p className="ix-case">{t.when}</p>
      <div className="ix-controls ix-controls-stack">
        <label className="ix-control" htmlFor={`${uid}-v`}>
          <span className="ix-control-head">
            <span>Copeptin</span>
            <output htmlFor={`${uid}-v`}>{v} pmol/L</output>
          </span>
          <input
            id={`${uid}-v`}
            type="range"
            min={0.5}
            max={t.max}
            step={0.1}
            value={v}
            onChange={(e) => setV(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="ix-axis" aria-hidden="true">
        <span>0</span>
        <span>cut-off {t.cut} pmol/L</span>
        <span>{t.max}</span>
      </div>
      <div className={`ix-readout${r.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          <span className="ix-big">{r.head}</span>
        </p>
        <p>{r.body}</p>
      </div>
    </Frame>
  );
}
