'use client';
/*
 * Q4.5 interactive: sigma metric and QC rule selection.
 * Sigma = (TEa − |bias|) / CV, all in percent. Rule recommendations follow
 * the Westgard Sigma Rules for two control levels (Westgard, Bayat and
 * Westgard 2018). Examples are illustrative, not specifications for real
 * assays.
 */
import { useId, useState } from 'react';
import { Frame } from '../kit';

export function sigma(tea: number, bias: number, cv: number) {
  return cv > 0 ? (tea - Math.abs(bias)) / cv : 0;
}

export function recommend(s: number) {
  if (s >= 6)
    return {
      rules: '1-3s',
      n: 'N = 2, once per run',
      text: 'World-class performance. A single 1-3s rule with two controls detects medically important errors with very few false rejections.',
    };
  if (s >= 5)
    return {
      rules: '1-3s / 2-2s / R-4s',
      n: 'N = 2, once per run',
      text: 'Good performance. A short multirule with two controls is enough.',
    };
  if (s >= 4)
    return {
      rules: '1-3s / 2-2s / R-4s / 4-1s',
      n: 'N = 4 per run, or N = 2 twice per run',
      text: 'Marginal performance. More rules and more control measurements are needed to detect errors in time.',
    };
  if (s >= 3)
    return {
      rules: '1-3s / 2-2s / R-4s / 4-1s / 8x',
      n: 'N = 4 twice per run, or more',
      text: 'Poor performance. The full multirule with frequent QC is needed, and even then error detection is limited. Improve the method if possible.',
    };
  return {
    rules: 'No QC design is adequate',
    n: 'Improve the method',
    text: 'Below 3 sigma, no practical amount of statistical QC reliably detects medically important errors. Reduce bias or imprecision, or reconsider the quality requirement.',
  };
}

const PRESETS = [
  { label: 'Example A', tea: 10, bias: 1, cv: 1.5 },
  { label: 'Example B', tea: 10, bias: 2, cv: 1.6 },
  { label: 'Example C', tea: 8, bias: 2, cv: 1.5 },
  { label: 'Example D', tea: 6, bias: 1.5, cv: 1.5 },
];

export function SigmaCalculator() {
  const [v, setV] = useState(PRESETS[0]);
  const uid = useId();
  const s = sigma(v.tea, v.bias, v.cv);
  const r = recommend(s);
  const set = (k: 'tea' | 'bias' | 'cv', x: number) => setV({ ...v, label: '', [k]: x });
  return (
    <Frame
      title="The sigma metric compares a method's bias and imprecision with the allowable error, and tells you how much QC it needs"
      keyText="Load an example or move the sliders. All values are percentages at the concentration of interest."
      note="Rule choices follow the Westgard Sigma Rules for two control levels. Examples are illustrative."
    >
      <div className="ix-choices" role="group" aria-label="Examples">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="ix-choice"
            aria-pressed={p.label === v.label}
            onClick={() => setV(p)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="ix-controls">
        <label className="ix-control" htmlFor={`${uid}-t`}>
          <span className="ix-control-head">
            <span>Allowable total error (TEa)</span>
            <output htmlFor={`${uid}-t`}>{v.tea}%</output>
          </span>
          <input
            id={`${uid}-t`}
            type="range"
            min={2}
            max={20}
            step={0.5}
            value={v.tea}
            onChange={(e) => set('tea', Number(e.target.value))}
          />
        </label>
        <label className="ix-control" htmlFor={`${uid}-b`}>
          <span className="ix-control-head">
            <span>Bias</span>
            <output htmlFor={`${uid}-b`}>{v.bias}%</output>
          </span>
          <input
            id={`${uid}-b`}
            type="range"
            min={0}
            max={8}
            step={0.1}
            value={v.bias}
            onChange={(e) => set('bias', Number(e.target.value))}
          />
        </label>
        <label className="ix-control" htmlFor={`${uid}-c`}>
          <span className="ix-control-head">
            <span>Imprecision (CV)</span>
            <output htmlFor={`${uid}-c`}>{v.cv}%</output>
          </span>
          <input
            id={`${uid}-c`}
            type="range"
            min={0.5}
            max={6}
            step={0.1}
            value={v.cv}
            onChange={(e) => set('cv', Number(e.target.value))}
          />
        </label>
      </div>
      <dl className="ix-stats">
        <div>
          <dt>Sigma = (TEa − |bias|) ÷ CV</dt>
          <dd className={s < 4 ? 'ix-hot' : undefined}>
            ({v.tea} − {v.bias}) ÷ {v.cv} = {s.toFixed(1)}
          </dd>
        </div>
        <div>
          <dt>Control rules</dt>
          <dd>{r.rules}</dd>
        </div>
        <div>
          <dt>Control measurements</dt>
          <dd>{r.n}</dd>
        </div>
      </dl>
      <div className={`ix-readout${s < 4 ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>{r.text}</p>
      </div>
    </Frame>
  );
}
