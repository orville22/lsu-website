'use client';
/*
 * L1.4 interactive: acting on the haemolysis index. As free haemoglobin rises,
 * bias grows roughly linearly (Lippi 2006). Each analyte is compared with two
 * limits: analytically significant bias and the reference change value (RCV),
 * giving the three-tier approach of the EFLM WG-PRE (Lippi 2018): release,
 * release with a comment, or suppress. Slopes and limits are illustrative
 * only; real limits are method-specific.
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';

type A = { name: string; slope: number; analytical: number; rcv: number; dir: '+' | '−' };
/** slope: % bias per g/L of free haemoglobin (illustrative). */
export const ANALYTES: A[] = [
  { name: 'Lactate dehydrogenase', slope: 30, analytical: 6, rcv: 20, dir: '+' },
  { name: 'Potassium', slope: 6, analytical: 3, rcv: 12, dir: '+' },
  { name: 'AST', slope: 9, analytical: 7, rcv: 30, dir: '+' },
  { name: 'Phosphate', slope: 2.2, analytical: 4, rcv: 20, dir: '+' },
  { name: 'Sodium', slope: 0.25, analytical: 1, rcv: 3, dir: '−' },
  { name: 'Glucose', slope: 0.3, analytical: 3, rcv: 15, dir: '−' },
];

export function tier(a: A, hb: number): 'release' | 'comment' | 'suppress' {
  const b = a.slope * hb;
  if (b <= a.analytical) return 'release';
  if (b <= a.rcv) return 'comment';
  return 'suppress';
}

const LABEL = {
  release: 'Release',
  comment: 'Release with comment',
  suppress: 'Suppress',
} as const;

export function HaemolysisRelease() {
  const [hb, setHb] = useState(1);
  const uid = useId();
  const max = 40;
  return (
    <Frame
      title="Haemolysis bias rises with free haemoglobin, and each analyte is released, commented or suppressed according to its own limits"
      keyText="Move the free haemoglobin. Each bar shows the bias; the tick marks are the analytical limit and the reference change value."
      note="Illustrative slopes and limits. Real alert indices are method-specific and come from the manufacturer's data and local verification."
    >
      <div className="ix-controls ix-controls-stack">
        <label className="ix-control" htmlFor={`${uid}-hb`}>
          <span className="ix-control-head">
            <span>Free haemoglobin</span>
            <output htmlFor={`${uid}-hb`}>{hb.toFixed(1)} g/L</output>
          </span>
          <input
            id={`${uid}-hb`}
            type="range"
            min={0}
            max={5}
            step={0.1}
            value={hb}
            onChange={(e) => setHb(Number(e.target.value))}
          />
        </label>
      </div>
      <table className="ix-table">
        <thead>
          <tr>
            <th scope="col">Analyte</th>
            <th scope="col">Bias</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {ANALYTES.map((a) => {
            const b = a.slope * hb;
            const t = tier(a, hb);
            return (
              <tr key={a.name}>
                <th scope="row">{a.name}</th>
                <td>
                  <span className="ix-minibar" aria-hidden="true">
                    <span
                      className={`ix-minibar-fill ix-tier-${t}`}
                      style={{ width: `${Math.min(100, (b / max) * 100)}%` }}
                    />
                    <span
                      className="ix-minibar-tick"
                      style={{ left: `${(a.analytical / max) * 100}%` }}
                    />
                    <span
                      className="ix-minibar-tick ix-minibar-tick-strong"
                      style={{ left: `${Math.min(100, (a.rcv / max) * 100)}%` }}
                    />
                  </span>
                  <span className="ix-minibar-val">
                    {a.dir}
                    {b < 10 ? b.toFixed(1) : Math.round(b)}%
                  </span>
                </td>
                <td className={t === 'suppress' ? 'ix-hot' : undefined}>{LABEL[t]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <ul className="ix-legend" aria-hidden="true">
        <li>
          <i className="ix-tier-release" /> within analytical limit
        </li>
        <li>
          <i className="ix-tier-comment" /> above analytical limit, within RCV
        </li>
        <li>
          <i className="ix-tier-suppress" /> above RCV
        </li>
      </ul>
      <div className="ix-readout" aria-live="polite">
        <p>
          {hb === 0
            ? 'No free haemoglobin: every result can be released.'
            : `At ${hb.toFixed(1)} g/L, ${ANALYTES.filter((a) => tier(a, hb) === 'suppress').length} of ${ANALYTES.length} results would be suppressed and ${ANALYTES.filter((a) => tier(a, hb) === 'comment').length} released with a comment. The same sample can carry reportable and unreportable results.`}
        </p>
      </div>
    </Frame>
  );
}
