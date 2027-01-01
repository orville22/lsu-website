'use client';
/*
 * Q4.1 interactive: commutability and reagent lot changes. Patient samples
 * measured with the old and new reagent lot lie on one line; a commutable QC
 * material lies on the same line, a non-commutable one does not. Based on the
 * finding that QC shifts after lot changes often differ from patient shifts
 * (Miller 2011). Values are simulated.
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { Chart, type Pt } from '../shared/chart';
import { normals } from '../shared/qc';

type Scen = {
  key: string;
  label: string;
  patientBias: number;
  qcBias: number;
  text: string;
  warn?: boolean;
};

export const SCEN: Scen[] = [
  {
    key: 'both',
    label: 'Commutable QC, no real change',
    patientBias: 0,
    qcBias: 0,
    text: 'Patients and QC agree: the new lot gives the same results as the old one.',
  },
  {
    key: 'falsealarm',
    label: 'QC shifts, patients do not',
    patientBias: 0,
    qcBias: 8,
    text: 'The QC material reacts differently with the new lot (a matrix effect). QC suggests an 8% shift that patient samples do not show. Re-targeting QC is appropriate; recalibrating would introduce a real bias.',
    warn: true,
  },
  {
    key: 'masked',
    label: 'Patients shift, QC does not',
    patientBias: 7,
    qcBias: 0,
    text: 'The new lot raises patient results by 7%, but the QC material does not show it. QC alone would approve a lot that changes patient results. Only patient samples reveal it.',
    warn: true,
  },
];

const PAT = (() => {
  const z = normals(41, 40);
  return Array.from({ length: 20 }, (_, i) => 3 + i * 1.1 + z[i] * 0.15);
})();
const QC = [5.5, 17];

export function Commutability() {
  const [key, setKey] = useState('both');
  const s = SCEN.find((x) => x.key === key) ?? SCEN[0];
  const noise = normals(43, 40);
  const pts: Pt[] = PAT.map((x, i) => [x, x * (1 + s.patientBias / 100) + noise[i] * 0.12]);
  const qc: Pt[] = QC.map((x) => [x, x * (1 + s.qcBias / 100)]);
  return (
    <Frame
      title="QC material is only useful for judging a new reagent lot if it behaves like patient samples: commutability"
      keyText="Each point is one sample measured on the old lot (across) and the new lot (up). The dashed line is perfect agreement."
      note="Simulated results. In one study, QC and patient results differed significantly in 40.9% of reagent lot change events."
    >
      <div className="ix-choices" role="group" aria-label="Scenario">
        {SCEN.map((x) => (
          <button
            key={x.key}
            type="button"
            className="ix-choice"
            aria-pressed={x.key === key}
            onClick={() => setKey(x.key)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <Chart
        name="q4-1-commut"
        label="New reagent lot results plotted against old lot results for patient samples and QC material"
        height={290}
        spec={{
          x: [0, 26],
          y: [0, 26],
          xTicks: [0, 5, 10, 15, 20, 25],
          yTicks: [0, 5, 10, 15, 20, 25],
          xLabel: 'Old reagent lot (mmol/L)',
          yLabel: 'New reagent lot (mmol/L)',
          series: [
            {
              pts: [
                [0, 0],
                [26, 26],
              ],
              color: 'var(--ix-muted)',
              dashed: true,
              width: 1.5,
            },
            { pts, color: 'var(--ix-solid-water)', dots: true, line: false },
            {
              pts: qc,
              color: 'var(--ix-solid-sodium)',
              dots: true,
              line: false,
              r: 7,
              flag: s.qcBias !== s.patientBias ? [0, 1] : [],
            },
          ],
        }}
      />
      <ul className="ix-legend" aria-hidden="true">
        <li>
          <i className="ix-legend-dot" style={{ background: 'var(--ix-solid-water)' }} />
          Patient samples
        </li>
        <li>
          <i className="ix-legend-dot" style={{ background: 'var(--ix-solid-sodium)' }} />
          QC material (two levels)
        </li>
      </ul>
      <div className={`ix-readout${s.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>{s.text}</p>
      </div>
    </Frame>
  );
}
