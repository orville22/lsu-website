'use client';
/*
 * C1.4 visual: what indirect ISE does, step by step, for a normal and a
 * lipaemic sample side by side. Teaching model: 10 µL of sample diluted into
 * 300 µL of diluent (1 in 31); sodium 150 mmol/L in plasma water; water share
 * 0.93 (normal) and 0.85 (the case).
 */
import { C, Frame, Responsive, type Layout } from '../kit';
import { StepControls, useSteps } from '../steps';

const DIL = 31;
const ROWS = [
  { title: 'Normal plasma', water: 0.93 },
  { title: 'Lipaemic plasma', water: 0.85 },
];
export const reported = (water: number) => Math.round(150 * water);
const measured = (water: number) => (150 * water) / DIL;

const CUP: [number, number][] = [
  [0.12, 0.2],
  [0.5, 0.12],
  [0.85, 0.25],
  [0.3, 0.42],
  [0.68, 0.45],
  [0.1, 0.62],
  [0.48, 0.66],
  [0.88, 0.62],
  [0.25, 0.85],
  [0.62, 0.86],
  [0.4, 0.28],
  [0.78, 0.8],
];
const LABELS = ['Take a fixed volume', 'Dilute it', 'Measure sodium', 'Multiply back'];
const TEXT = [
  'The analyser pipettes exactly the same volume (here 10 µL) from each sample. It cannot tell how much of that volume is water.',
  'Each aliquot is mixed into 300 µL of diluent. The lipaemic aliquot brought less water, so it brought less sodium.',
  'The electrode measures sodium in the diluted mix. The lipaemic mix reads lower, although the sodium in its plasma water was normal.',
  'The result is multiplied by the dilution factor, assuming the sample was 93% water. The lipaemic sample is reported as 128 mmol/L: pseudohyponatraemia. A direct ISE skips the dilution and reads the plasma water itself.',
];

function Row({
  y,
  w,
  step,
  water,
  title,
}: {
  y: number;
  w: number;
  step: number;
  water: number;
  title: string;
}) {
  const narrow = w < 400;
  const col = narrow ? [46, 132, 222, 300] : [90, 250, 410, 560];
  const op = (i: number) => (step >= i ? 1 : 0.18);
  const aw = narrow ? 44 : 56;
  const ah = 70;
  const wH = ah * water;
  const dots = Math.round((12 * water) / 0.93);
  return (
    <g>
      <text x={narrow ? 8 : 16} y={y - 50} fontSize={12.5} fontWeight={600} fill={C.ink}>
        {title}
      </text>
      {/* 1. aliquot */}
      <g opacity={op(0)} className="ix-anim">
        <rect x={col[0] - aw / 2} y={y - ah / 2 + 3} width={aw} height={ah} rx={8} fill={C.drop} />
        <rect
          x={col[0] - aw / 2}
          y={y - ah / 2}
          width={aw}
          height={ah - wH}
          fill="var(--ix-tint-mustard)"
        />
        <rect
          x={col[0] - aw / 2}
          y={y + ah / 2 - wH}
          width={aw}
          height={wH}
          fill={C.water}
          fillOpacity={0.25}
        />
        {Array.from({ length: dots }, (_, i) => (
          <circle
            key={i}
            cx={col[0] - aw / 2 + 9 + (i % 3) * ((aw - 18) / 2)}
            cy={y + ah / 2 - 8 - Math.floor(i / 3) * ((wH - 14) / 3.6)}
            r={3.8}
            fill={C.sodium}
            stroke={C.outline}
            strokeWidth={0.8}
          />
        ))}
        <rect
          x={col[0] - aw / 2}
          y={y - ah / 2}
          width={aw}
          height={ah}
          rx={8}
          fill="none"
          stroke={C.outline}
          strokeWidth={2}
        />
        <text x={col[0]} y={y + ah / 2 + 18} textAnchor="middle" fontSize={11.5} fill={C.muted}>
          10 µL
        </text>
      </g>
      {/* 2. diluted */}
      <g opacity={op(1)} className="ix-anim">
        <path
          d={`M${col[0] + aw / 2 + 8} ${y}H${col[1] - (narrow ? 42 : 52)}`}
          stroke={C.arrow}
          strokeWidth={2}
          markerEnd={`url(#ix-c1-4-dilution-${narrow ? 'narrow' : 'wide'}-arrow)`}
        />
        <path
          d={`M${col[1] - (narrow ? 34 : 44)} ${y - 38}L${col[1] - (narrow ? 30 : 38)} ${y + 38}H${col[1] + (narrow ? 30 : 38)}L${col[1] + (narrow ? 34 : 44)} ${y - 38}`}
          fill={C.water}
          fillOpacity={0.12}
          stroke={C.outline}
          strokeWidth={2}
        />
        {Array.from({ length: dots }, (_, i) => (
          <circle
            key={i}
            cx={col[1] - (narrow ? 24 : 30) + CUP[i][0] * (narrow ? 48 : 60)}
            cy={y - 28 + CUP[i][1] * 58}
            r={3.2}
            fill={C.sodium}
            stroke={C.outline}
            strokeWidth={0.8}
          />
        ))}
        <text x={col[1]} y={y + ah / 2 + 18} textAnchor="middle" fontSize={11.5} fill={C.muted}>
          {narrow ? '+300 µL' : '+ 300 µL diluent'}
        </text>
      </g>
      {/* 3. measured */}
      <g opacity={op(2)} className="ix-anim">
        <rect
          x={col[2] - (narrow ? 34 : 50)}
          y={y - 24 + 3}
          width={narrow ? 68 : 100}
          height={48}
          rx={10}
          fill={C.drop}
        />
        <rect
          x={col[2] - (narrow ? 34 : 50)}
          y={y - 24}
          width={narrow ? 68 : 100}
          height={48}
          rx={10}
          fill={C.node}
          stroke={C.outline}
          strokeWidth={1.5}
        />
        <text
          x={col[2]}
          y={y + 6}
          textAnchor="middle"
          fontSize={narrow ? 14 : 16}
          fontWeight={700}
          fill={C.ink}
        >
          {measured(water).toFixed(2)}
        </text>
        <text x={col[2]} y={y + ah / 2 + 18} textAnchor="middle" fontSize={11.5} fill={C.muted}>
          {narrow ? 'in the mix' : 'mmol/L in the mix'}
        </text>
      </g>
      {/* 4. multiplied back */}
      <g opacity={op(3)} className="ix-anim">
        <text
          x={col[3]}
          y={y + 8}
          textAnchor="middle"
          fontSize={narrow ? 22 : 26}
          fontWeight={700}
          fill={water < 0.9 ? C.sodium : C.ink}
        >
          {reported(water)}
        </text>
        <text x={col[3]} y={y + ah / 2 + 18} textAnchor="middle" fontSize={11.5} fill={C.muted}>
          {narrow ? '× 31' : '× 31 = mmol/L'}
        </text>
      </g>
    </g>
  );
}

export function DilutionSteps() {
  const s = useSteps(LABELS.length, 3800);
  const wide: Layout = {
    w: 640,
    h: 320,
    draw: () => (
      <g>
        {ROWS.map((r, i) => (
          <Row
            key={r.title}
            y={95 + i * 150}
            w={640}
            step={s.step}
            water={r.water}
            title={r.title}
          />
        ))}
      </g>
    ),
  };
  const narrow: Layout = {
    w: 340,
    h: 320,
    draw: () => (
      <g>
        {ROWS.map((r, i) => (
          <Row
            key={r.title}
            y={95 + i * 150}
            w={340}
            step={s.step}
            water={r.water}
            title={r.title}
          />
        ))}
      </g>
    ),
  };
  return (
    <Frame
      title="Indirect ISE takes a fixed volume and assumes it is 93% water, so solids that displace water lower the result"
      keyText="Blue is plasma water, yellow is lipid and protein, orange dots are sodium. Both samples have the same sodium concentration in their water."
      note="Teaching model: a 1 in 31 dilution; analysers differ in volumes and dilution."
    >
      <StepControls labels={LABELS} {...s} />
      <Responsive
        name="c1-4-dilution"
        label="Indirect ISE steps for a normal and a lipaemic sample: fixed volume, dilution, measurement and multiplication back"
        wide={wide}
        narrow={narrow}
      />
      <div className="ix-readout" aria-live="polite">
        <p>
          <strong>
            {s.step + 1}. {LABELS[s.step]}.
          </strong>{' '}
          {TEXT[s.step]}
        </p>
      </div>
    </Frame>
  );
}
