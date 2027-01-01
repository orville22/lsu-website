'use client';
/*
 * Q4.2 interactive: laboratory-derived limits versus the manufacturer's
 * acceptable range. The manufacturer's range is set wide enough to cover
 * many laboratories and instruments; a shift that matters in one laboratory
 * can stay inside it. Values are simulated.
 */
import { useState } from 'react';
import { Frame } from '../kit';
import { LjChart, firstRejection, normals } from '../shared/qc';

const M = 5.0;
const S = 0.08;
const MAN = { m: 5.0, s: 0.2 };
const Z = normals(11, 30);

export function series(shift: number) {
  return Z.map((z, i) => M + z * S + (i >= 15 ? shift * S : 0));
}

export function OwnVsManufacturer() {
  const [limits, setLimits] = useState<'own' | 'man'>('own');
  const shift = 2.5;
  const vals = series(shift);
  const m = limits === 'own' ? M : MAN.m;
  const s = limits === 'own' ? S : MAN.s;
  const z = vals.map((v) => (v - m) / s);
  const rej = firstRejection(z);
  return (
    <Frame
      title="Limits from the laboratory's own data detect shifts that the manufacturer's wider acceptable range does not"
      keyText="The same 30 results, with a shift of 2.5 laboratory SDs from run 16. Switch between the two sets of limits."
      note="Simulated data. Manufacturer ranges are intended to confirm that a laboratory is in the right area, not as control limits."
    >
      <div className="ix-choices" role="group" aria-label="Limits">
        <button
          type="button"
          className="ix-choice"
          aria-pressed={limits === 'own'}
          onClick={() => setLimits('own')}
        >
          Laboratory mean and SD
        </button>
        <button
          type="button"
          className="ix-choice"
          aria-pressed={limits === 'man'}
          onClick={() => setLimits('man')}
        >
          Manufacturer range
        </button>
      </div>
      <LjChart
        name="q4-2-limits"
        label="QC results with a mid-series shift plotted against the selected limits"
        values={vals}
        m={m}
        s={s}
        flag={rej ? rej.hits.flatMap((h) => h.at) : []}
        vline={{ x: 15.5, label: 'Shift begins' }}
      />
      <div className={`ix-readout${rej ? '' : ' ix-readout-warn'}`} aria-live="polite">
        <p>
          {rej
            ? rej.i + 1 <= 16
              ? `Rejected at run ${rej.i + 1} by the ${rej.hits.map((h) => h.rule).join(' and ')} rule: the first run after the shift.`
              : `Rejected only at run ${rej.i + 1}, by the ${rej.hits.map((h) => h.rule).join(' and ')} rule: ${rej.i + 1 - 16} runs after the shift began, with every patient result in between reported with the bias.`
            : 'No rule is broken. With an SD of 0.20 instead of 0.08, the shift stays inside the limits and patient results continue to be reported with the bias.'}
        </p>
      </div>
    </Frame>
  );
}
