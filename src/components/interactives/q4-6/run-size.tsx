'use client';
/*
 * Q4.6 interactive: QC frequency and patient risk. An out-of-control error
 * begins at a random point between QC events. If results are released as
 * they are produced, the expected number reported with the error before it
 * is detected is about run/2 (from the error to the next QC event) plus
 * run × (1 − Ped)/Ped (further runs while QC keeps missing it), where Ped is
 * the probability that one QC event detects the error. After Parvin (2008);
 * simplified teaching model.
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';

export function expectedAffected(run: number, ped: number) {
  return Math.round(run / 2 + (run * (1 - ped)) / ped);
}

const PEDS = [
  { ped: 0.9, label: 'Powerful QC (Ped 0.9)', color: 'var(--ix-solid-green)' },
  { ped: 0.5, label: 'Moderate QC (Ped 0.5)', color: 'var(--ix-solid-mustard)' },
  { ped: 0.2, label: 'Weak QC (Ped 0.2)', color: 'var(--ix-solid-sodium)' },
];
const RUNS = [25, 50, 100, 150, 200, 300, 400, 500];

export function RunSize() {
  const [run, setRun] = useState(200);
  const [pi, setPi] = useState(1);
  const uid = useId();
  const ped = PEDS[pi].ped;
  const e = expectedAffected(run, ped);
  return (
    <Frame
      title="The number of patient results reported during an undetected error depends on how many are tested between QC events and how likely each QC event is to catch it"
      keyText="Choose how powerful the QC procedure is and how many patient samples run between QC events."
      note="Simplified model, results released as produced. Ped is the probability that a single QC event detects the error."
    >
      <div className="ix-choices" role="group" aria-label="QC power">
        {PEDS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            className="ix-choice"
            aria-pressed={i === pi}
            onClick={() => setPi(i)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="ix-controls ix-controls-stack">
        <label className="ix-control" htmlFor={`${uid}-r`}>
          <span className="ix-control-head">
            <span>Patient samples between QC events</span>
            <output htmlFor={`${uid}-r`}>{run}</output>
          </span>
          <input
            id={`${uid}-r`}
            type="range"
            min={25}
            max={500}
            step={25}
            value={run}
            onChange={(e) => setRun(Number(e.target.value))}
          />
        </label>
      </div>
      <Chart
        name="q4-6-run"
        label="Expected patient results reported with an error before detection, by run size and QC power"
        height={250}
        spec={{
          x: [0, 520],
          y: [0, 2400],
          xTicks: [0, 100, 200, 300, 400, 500],
          yTicks: [0, 500, 1000, 1500, 2000],
          xLabel: 'Patient samples between QC events',
          yLabel: 'Results reported with error',
          vlines: [{ x: run, label: `${run}`, dashed: true }],
          series: PEDS.map((p, i) => ({
            pts: RUNS.map((r) => [r, expectedAffected(r, p.ped)] as Pt),
            color: p.color,
            width: i === pi ? 3.5 : 1.5,
            dots: i === pi,
          })),
        }}
      />
      <div className={`ix-readout${e > 300 ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          Expected results reported with the error: <span className="ix-big">{e}</span>
        </p>
        <p>
          {run} ÷ 2 before the next QC event, plus {run} × (1 − {ped}) ÷ {ped} while QC keeps
          missing it.{' '}
          {ped < 0.5
            ? 'Weak QC multiplies the damage: improving error detection matters as much as QC frequency.'
            : 'Halving the run size roughly halves the number affected.'}
        </p>
      </div>
    </Frame>
  );
}
