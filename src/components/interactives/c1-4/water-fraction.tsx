'use client';
/*
 * C1.4 interactive: the water-fraction slider. Sodium in plasma water is held
 * at 150 mmol/L. Indirect ISE reports 150 × (water fraction); direct ISE
 * reports 150 × 0.93 whatever the solids. Teaching model after Aziz 2023.
 */
import { useId, useState } from 'react';
import { C, Frame, Responsive, type Layout } from '../kit';

export const NA_WATER = 150;
export const NORMAL_WATER = 0.93;
export const indirectNa = (solids: number) => Math.round(NA_WATER * (1 - solids / 100));
export const directNa = () => Math.floor(NA_WATER * NORMAL_WATER);

const PRESETS = [
  { label: 'Normal plasma', solids: 7 },
  { label: 'Myeloma, protein 118 g/L', solids: 10.5 },
  { label: 'The case: triglyceride 60 mmol/L', solids: 15 },
  { label: 'Low protein (intensive care)', solids: 4 },
];

function Tube({
  x,
  y,
  w,
  h,
  solids,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  solids: number;
}) {
  const sH = (h * solids) / 100;
  const top = y + sH;
  const cols = 5;
  const rows = 8;
  const dots: [number, number][] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const dx = x + 14 + (c + (r % 2 ? 0.5 : 0)) * ((w - 28) / cols);
      const dy = y + h - 12 - r * ((h - 24) / rows);
      if (dy > top + 8) dots.push([dx, dy]);
    }
  return (
    <g>
      <ellipse cx={x + w / 2} cy={y + h + 12} rx={w * 0.55} ry={7} fill={C.drop} />
      <rect
        className="ix-anim"
        x={x}
        y={top}
        width={w}
        height={y + h - top}
        fill={C.water}
        fillOpacity={0.22}
      />
      <rect className="ix-anim" x={x} y={y} width={w} height={sH} fill="var(--ix-tint-mustard)" />
      <line
        className="ix-anim"
        x1={x}
        x2={x + w}
        y1={top}
        y2={top}
        stroke={C.outline}
        strokeWidth={1.5}
        strokeDasharray="5 4"
      />
      {dots.map(([dx, dy], i) => (
        <circle
          key={i}
          cx={dx}
          cy={dy}
          r={4.5}
          fill={C.sodium}
          stroke={C.outline}
          strokeWidth={1}
        />
      ))}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill="none"
        stroke={C.outline}
        strokeWidth={3}
      />
      <path
        d={`M${x + 9} ${y + 14}V${y + h - 14}`}
        stroke={C.highlight}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  );
}

function Scene({ w, solids }: { w: number; solids: number }) {
  const narrow = w < 400;
  const tw = narrow ? 110 : 150;
  const tx = narrow ? 24 : 70;
  const h = 230;
  const ind = indirectNa(solids);
  const dir = directNa();
  const mx = narrow ? 178 : 300;
  const meter = (y: number, title: string, val: number, hot: boolean) => (
    <g>
      <rect x={mx} y={y + 4} width={narrow ? 148 : 260} height={78} rx={12} fill={C.drop} />
      <rect
        x={mx}
        y={y}
        width={narrow ? 148 : 260}
        height={78}
        rx={12}
        fill={C.node}
        stroke={C.outline}
        strokeWidth={1.5}
      />
      <text x={mx + 14} y={y + 24} fontSize={12} fontWeight={600} fill={C.ink}>
        {title}
      </text>
      <text x={mx + 14} y={y + 60} fontSize={26} fontWeight={700} fill={hot ? C.sodium : C.ink}>
        {val}
      </text>
      <text x={mx + (narrow ? 66 : 70)} y={y + 60} fontSize={12} fill={C.muted}>
        mmol/L
      </text>
    </g>
  );
  return (
    <g>
      <Tube x={tx} y={30} w={tw} h={h} solids={solids} />
      <text
        x={tx + tw / 2}
        y={h + 62}
        textAnchor="middle"
        fontSize={12}
        fontWeight={600}
        fill={C.ink}
      >
        {Math.round(1000 - solids * 10)} mL water per litre
      </text>
      {meter(
        40,
        narrow ? 'Indirect ISE' : 'Indirect ISE (main analyser)',
        ind,
        ind < 135 || ind > 145,
      )}
      {meter(150, narrow ? 'Direct ISE' : 'Direct ISE (blood gas analyser)', dir, false)}
    </g>
  );
}

export function WaterFraction() {
  const [solids, setSolids] = useState(15);
  const uid = useId();
  const ind = indirectNa(solids);
  const dir = directNa();
  const diff = ind - dir;
  const wide: Layout = { w: 640, h: 310, draw: () => <Scene w={640} solids={solids} /> };
  const narrow: Layout = { w: 340, h: 310, draw: () => <Scene w={340} solids={solids} /> };
  return (
    <Frame
      title="Indirect ISE assumes plasma is 93% water, so lipid or protein makes it read low and a low protein makes it read high"
      keyText="One litre of plasma. Orange dots are sodium, confined to the water (blue); yellow is lipid and protein. Sodium in the water stays at 150 mmol/L throughout."
      note="Teaching model: real samples vary, and a direct measurement is better than a calculated correction."
    >
      <div className="ix-choices" role="group" aria-label="Samples">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="ix-choice"
            aria-pressed={p.solids === solids}
            onClick={() => setSolids(p.solids)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <Responsive
        name="c1-4-water-fraction"
        label="A litre of plasma with adjustable lipid and protein, and the sodium reported by indirect and direct ISE"
        wide={wide}
        narrow={narrow}
      />
      <div className="ix-controls ix-controls-stack">
        <label className="ix-control" htmlFor={`${uid}-s`}>
          <span className="ix-control-head">
            <span>Lipid + protein, share of the litre</span>
            <output htmlFor={`${uid}-s`}>{solids}%</output>
          </span>
          <input
            id={`${uid}-s`}
            type="range"
            min={3}
            max={25}
            step={0.5}
            value={solids}
            onChange={(e) => setSolids(Number(e.target.value))}
          />
        </label>
      </div>
      <div
        className={`ix-readout${Math.abs(diff) >= 4 ? ' ix-readout-warn' : ''}`}
        aria-live="polite"
      >
        <p>
          Indirect {ind} · direct {dir} · difference{' '}
          <span className="ix-big">
            {diff > 0 ? '+' : diff < 0 ? '−' : ''}
            {Math.abs(diff)} mmol/L
          </span>
        </p>
        <p>
          {diff <= -4
            ? 'Pseudohyponatraemia: the solids exclude water, and the sodium with it, from the fixed volume the analyser takes.'
            : diff >= 4
              ? 'Pseudohypernatraemia: with less protein, each litre holds more water than the analyser assumes, so it over-reads. A truly low sodium can appear normal.'
              : 'The water fraction is close to 93%, so the two methods agree.'}
        </p>
      </div>
    </Frame>
  );
}
