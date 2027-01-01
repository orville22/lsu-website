'use client';
/*
 * C1.5 visual: thirst is the main defence against hypernatraemia. A beaker of
 * ECF (C1 visual set: beaker, sodium dots, water drops) through five stages:
 * normal, water lost, thirst replaces it, water lost without access, sodium
 * added. Sodium concentration = dots ÷ water. Teaching model.
 */
import { C, Droplet, Frame, Responsive, type Layout } from '../kit';
import { StepControls, useSteps } from '../steps';

type Stage = {
  label: string;
  dots: number;
  water: number;
  text: string;
  drops?: 'out' | 'in';
  warn?: boolean;
};

/** Sodium in the teaching model: 14 dots in 1.0 of water = 140 mmol/L. */
export const naOf = (dots: number, water: number) => Math.round((dots / water) * 10);

export const STAGES: Stage[] = [
  {
    label: 'Normal',
    dots: 14,
    water: 1,
    text: 'Sodium 140 mmol/L. Water intake matches water loss.',
  },
  {
    label: 'Water lost',
    dots: 14,
    water: 0.92,
    drops: 'out',
    text: 'Water is lost through skin, breath and urine, with little sodium. The same sodium now sits in less water, so the concentration rises.',
  },
  {
    label: 'Thirst replaces it',
    dots: 14,
    water: 1,
    drops: 'in',
    text: 'A rise in tonicity of a few percent triggers thirst (and ADH). Drinking restores the water, and the sodium returns to normal. This is why hypernatraemia is uncommon in alert people with access to water.',
  },
  {
    label: 'No access to water',
    dots: 14,
    water: 0.88,
    drops: 'out',
    text: 'The same losses continue in someone who cannot drink: an infant, a frail older adult, a patient who is intubated or nil by mouth. Sodium rises to about 159 mmol/L.',
    warn: true,
  },
  {
    label: 'Sodium added',
    dots: 16,
    water: 1,
    text: 'Less often, sodium is added faster than water: hypertonic saline, sodium bicarbonate, or salt ingestion. Sodium rises to 160 mmol/L with a normal amount of water.',
    warn: true,
  },
];

function Beaker({ w, stage }: { w: number; stage: Stage }) {
  const narrow = w < 400;
  const bx = narrow ? 70 : 220;
  const bw = narrow ? 200 : 200;
  const by = 30;
  const bh = 220;
  const level = by + bh - bh * 0.82 * stage.water;
  const cols = 4;
  const dots: [number, number][] = [];
  for (let i = 0; i < stage.dots; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const fx = (c + 0.5 + (r % 2 ? 0.25 : -0.15)) / cols;
    dots.push([
      bx + 18 + fx * (bw - 36),
      by + bh - 18 - r * ((by + bh - level - 30) / Math.ceil(stage.dots / cols)),
    ]);
  }
  const na = naOf(stage.dots, stage.water);
  return (
    <g>
      <ellipse cx={bx + bw / 2} cy={by + bh + 10} rx={bw * 0.56} ry={7} fill={C.drop} />
      <rect
        className="ix-anim"
        x={bx}
        y={level}
        width={bw}
        height={by + bh - level}
        fill={C.water}
        fillOpacity={0.22}
      />
      <line
        className="ix-anim"
        x1={bx}
        x2={bx + bw}
        y1={level}
        y2={level}
        stroke={C.water}
        strokeWidth={2.5}
      />
      {dots.map(([x, y], i) => (
        <g key={i} className="ix-anim">
          <circle cx={x} cy={y + 1.5} r={7} fill={C.drop} />
          <circle cx={x} cy={y} r={7} fill={C.sodium} stroke={C.outline} strokeWidth={1.2} />
        </g>
      ))}
      <path
        d={`M${bx} ${by}V${by + bh - 14}q0 14 14 14h${bw - 28}q14 0 14 -14V${by}`}
        fill="none"
        stroke={C.outline}
        strokeWidth={3}
      />
      <path
        d={`M${bx + 10} ${by + 20}V${by + bh - 24}`}
        stroke={C.highlight}
        strokeWidth={4}
        strokeLinecap="round"
      />
      {stage.drops &&
        [0, 1, 2].map((i) => {
          const x = bx + bw + (narrow ? 26 : 40);
          const y = by + 50 + i * 40;
          return (
            <g key={i}>
              <Droplet x={x} y={y} s={1.2} />
              <path
                d={stage.drops === 'out' ? `M${x - 30} ${y}h22` : `M${x - 10} ${y}h-22`}
                stroke={C.water}
                strokeWidth={2.2}
                markerEnd={`url(#ix-c1-5-thirst-${narrow ? 'narrow' : 'wide'}-arrow)`}
              />
            </g>
          );
        })}
      <text x={narrow ? 12 : 60} y={by + 40} fontSize={12} fontWeight={600} fill={C.ink}>
        Serum Na⁺
      </text>
      <text
        x={narrow ? 12 : 60}
        y={by + 72}
        fontSize={28}
        fontWeight={700}
        fill={stage.warn ? C.sodium : C.ink}
      >
        {na}
      </text>
      <text x={narrow ? 12 : 60} y={by + 90} fontSize={11.5} fill={C.muted}>
        mmol/L
      </text>
    </g>
  );
}

export function ThirstDefence() {
  const s = useSteps(STAGES.length, 4000);
  const st = STAGES[s.step];
  const wide: Layout = { w: 640, h: 280, draw: () => <Beaker w={640} stage={st} /> };
  const narrow: Layout = { w: 340, h: 280, draw: () => <Beaker w={340} stage={st} /> };
  return (
    <Frame
      title="Thirst is the main defence against hypernatraemia, so a high sodium usually means water could not be replaced"
      keyText="The beaker is the extracellular fluid. Orange dots are sodium; the blue level is water."
      note="Teaching model: sodium concentration = dots ÷ water."
    >
      <StepControls labels={STAGES.map((x) => x.label)} {...s} />
      <Responsive
        name="c1-5-thirst"
        label="A beaker of extracellular fluid losing and regaining water, showing how thirst protects the sodium concentration"
        wide={wide}
        narrow={narrow}
      />
      <div className={`ix-readout${st.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          <strong>{st.label}.</strong> {st.text}
        </p>
      </div>
    </Frame>
  );
}
