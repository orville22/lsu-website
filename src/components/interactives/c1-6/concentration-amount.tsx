'use client';
/*
 * C1.6 interactive: urine sodium concentration versus amount and fractional
 * excretion. A fixed daily sodium excretion is spread over a variable urine
 * volume. Concentration changes with volume; amount and FENa do not.
 * Teaching model: GFR 100 mL/min (144 L/day), plasma sodium 140 mmol/L.
 */
import { useId, useState } from 'react';
import { C, Frame, Responsive, type Layout } from '../kit';

const FILTERED = 144 * 140; // mmol/day

export function urineNa(excreted: number, litres: number) {
  return Math.round(excreted / litres);
}
export function fena(excreted: number) {
  return Math.round((excreted / FILTERED) * 1000) / 10;
}

const PRESETS = [
  { label: 'Retaining, concentrated urine', ex: 20, vol: 0.5 },
  { label: 'Retaining, dilute urine', ex: 20, vol: 3 },
  { label: 'Usual intake', ex: 150, vol: 1.5 },
];

function Jug({ w, ex, vol }: { w: number; ex: number; vol: number }) {
  const narrow = w < 400;
  const jx = narrow ? 90 : 230;
  const jw = 160;
  const top = 24;
  const bottom = 240;
  const level = bottom - (bottom - top - 16) * (vol / 6);
  const n = Math.max(2, Math.round(ex / 10));
  const dots: [number, number][] = [];
  const rows = Math.ceil(n / 5);
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / 5);
    const c = i % 5;
    const y = bottom - 14 - ((r + 0.5) * (bottom - level - 20)) / rows;
    dots.push([jx + 22 + c * 29 + (r % 2 ? 10 : 0), y]);
  }
  return (
    <g>
      <ellipse cx={jx + jw / 2} cy={bottom + 10} rx={jw * 0.58} ry={7} fill={C.drop} />
      <rect
        className="ix-anim"
        x={jx}
        y={level}
        width={jw}
        height={bottom - level}
        fill="var(--ix-solid-mustard)"
        fillOpacity={0.28}
      />
      <line
        className="ix-anim"
        x1={jx}
        x2={jx + jw}
        y1={level}
        y2={level}
        stroke="var(--ix-solid-mustard)"
        strokeWidth={2.5}
      />
      {dots.map(([x, y], i) => (
        <circle
          key={i}
          className="ix-anim"
          cx={x}
          cy={y}
          r={6}
          fill={C.sodium}
          stroke={C.outline}
          strokeWidth={1.2}
        />
      ))}
      <path
        d={`M${jx} ${top}V${bottom - 12}q0 12 12 12h${jw - 24}q12 0 12 -12V${top}`}
        fill="none"
        stroke={C.outline}
        strokeWidth={3}
      />
      {[1, 2, 3, 4, 5].map((l) => {
        const y = bottom - (bottom - top - 16) * (l / 6);
        return (
          <g key={l}>
            <line
              x1={jx + jw - 14}
              x2={jx + jw}
              y1={y}
              y2={y}
              stroke={C.outline}
              strokeWidth={1.5}
            />
            <text x={jx + jw + 6} y={y + 4} fontSize={11} fill={C.muted}>
              {l} L
            </text>
          </g>
        );
      })}
      <text x={narrow ? 8 : 40} y={70} fontSize={12} fontWeight={600} fill={C.ink}>
        One day&apos;s urine
      </text>
      <text x={narrow ? 8 : 40} y={90} fontSize={11.5} fill={C.muted}>
        each dot = 10 mmol Na⁺
      </text>
    </g>
  );
}

export function ConcentrationAmount() {
  const [ex, setEx] = useState(20);
  const [vol, setVol] = useState(0.5);
  const uid = useId();
  const conc = urineNa(ex, vol);
  const wide: Layout = { w: 640, h: 260, draw: () => <Jug w={640} ex={ex} vol={vol} /> };
  const narrow: Layout = { w: 340, h: 260, draw: () => <Jug w={340} ex={ex} vol={vol} /> };
  return (
    <Frame
      title="Urine sodium concentration changes with urine volume; the amount excreted and the fractional excretion do not"
      keyText="Set how much sodium the kidney excretes in a day and how much water it is dissolved in."
      note="Teaching model: GFR 100 mL/min and plasma sodium 140 mmol/L, so 20 160 mmol of sodium is filtered each day."
    >
      <div className="ix-choices" role="group" aria-label="Examples">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="ix-choice"
            aria-pressed={p.ex === ex && p.vol === vol}
            onClick={() => {
              setEx(p.ex);
              setVol(p.vol);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <Responsive
        name="c1-6-jug"
        label="A day's urine with a fixed number of sodium dots in a variable volume of water"
        wide={wide}
        narrow={narrow}
      />
      <div className="ix-controls">
        <label className="ix-control" htmlFor={`${uid}-ex`}>
          <span className="ix-control-head">
            <span>Sodium excreted</span>
            <output htmlFor={`${uid}-ex`}>{ex} mmol/day</output>
          </span>
          <input
            id={`${uid}-ex`}
            type="range"
            min={10}
            max={250}
            step={10}
            value={ex}
            onChange={(e) => setEx(Number(e.target.value))}
          />
        </label>
        <label className="ix-control" htmlFor={`${uid}-vol`}>
          <span className="ix-control-head">
            <span>Urine volume</span>
            <output htmlFor={`${uid}-vol`}>{vol} L/day</output>
          </span>
          <input
            id={`${uid}-vol`}
            type="range"
            min={0.5}
            max={6}
            step={0.5}
            value={vol}
            onChange={(e) => setVol(Number(e.target.value))}
          />
        </label>
      </div>
      <dl className="ix-stats">
        <div>
          <dt>Urine sodium concentration</dt>
          <dd className={conc > 30 && ex <= 30 ? 'ix-hot' : undefined}>{conc} mmol/L</dd>
        </div>
        <div>
          <dt>Fractional excretion of sodium</dt>
          <dd>{fena(ex)}%</dd>
        </div>
      </dl>
      <div
        className={`ix-readout${conc > 30 && ex <= 30 ? ' ix-readout-warn' : ''}`}
        aria-live="polite"
      >
        <p>
          {conc > 30 && ex <= 30
            ? `The kidney is retaining sodium avidly (FENa ${fena(ex)}%), yet the concentration is above 30 mmol/L because the little sodium excreted is dissolved in very little water.`
            : conc <= 30 && ex > 30
              ? `A concentration of ${conc} mmol/L looks like retention, but ${ex} mmol a day is being excreted, diluted in a large urine volume.`
              : `${ex} mmol of sodium in ${vol} L gives ${conc} mmol/L. Change the volume: the concentration moves, the FENa does not.`}
        </p>
      </div>
    </Frame>
  );
}
