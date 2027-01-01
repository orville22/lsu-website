'use client';
/*
 * C1.3 visual: why duration matters. A brain cell through five stages:
 * normal, acute fall (swells), adapted after ~48 h (has shed organic
 * osmolytes, volume near normal), corrected too fast (shrinks: osmotic
 * demyelination risk), corrected slowly (osmolytes re-accumulate).
 * Teaching model; volumes are schematic.
 */
import { C, CellBlob, Droplet, Frame, Responsive, type Layout } from '../kit';
import { StepControls, useSteps } from '../steps';

type Stage = {
  label: string;
  na: number;
  scale: number;
  osmolytes: number;
  water: 'in' | 'out' | null;
  text: string;
  warn?: boolean;
};

export const STAGES: Stage[] = [
  {
    label: 'Normal',
    na: 140,
    scale: 1,
    osmolytes: 8,
    water: null,
    text: 'Serum sodium 140 mmol/L. Tonicity is the same inside and outside the cell, so no water moves.',
  },
  {
    label: 'Acute fall',
    na: 120,
    scale: 1.18,
    osmolytes: 8,
    water: 'in',
    text: 'Sodium falls to 120 mmol/L within hours. Plasma is now hypotonic, so water enters the cell and it swells. Inside the skull this is cerebral oedema: the main danger in acute hyponatraemia.',
    warn: true,
  },
  {
    label: 'Adapted (48 h)',
    na: 120,
    scale: 1.03,
    osmolytes: 3,
    water: 'out',
    text: 'Over 24 to 48 hours the cell exports solutes (potassium, then organic osmolytes such as myo-inositol and glutamine). With fewer particles inside, water leaves and volume returns almost to normal. The hyponatraemia is now chronic.',
  },
  {
    label: 'Corrected too fast',
    na: 138,
    scale: 0.84,
    osmolytes: 3,
    water: 'out',
    text: 'Sodium is raised by 18 mmol/L in a day. The adapted cell cannot replace its osmolytes that quickly, so plasma is now hypertonic to it and water leaves. The cell shrinks: this is the setting for osmotic demyelination.',
    warn: true,
  },
  {
    label: 'Corrected slowly',
    na: 130,
    scale: 1,
    osmolytes: 8,
    water: null,
    text: 'Sodium rises by no more than 10 mmol/L in the first 24 hours. The cell has time to take its osmolytes back up, so its volume stays stable as tonicity recovers.',
  },
];

const OSMO: [number, number][] = [
  [-0.45, -0.3],
  [0.05, -0.5],
  [0.42, -0.2],
  [-0.15, 0.05],
  [0.38, 0.32],
  [-0.42, 0.28],
  [0.02, 0.5],
  [-0.62, -0.02],
];
const LEFT_CELL: [number, number][] = [
  [1.35, -0.6],
  [1.5, 0.1],
  [1.3, 0.7],
  [-1.4, 0.75],
  [-1.5, -0.55],
];

function Scene({ w, h, stage }: { w: number; h: number; stage: Stage }) {
  const narrow = w < 400;
  const gx = narrow ? 30 : 64;
  const gTop = 40;
  const gH = h - 90;
  const cx = narrow ? 205 : 350;
  const cy = h / 2 - 4;
  const r = narrow ? 62 : 86;
  const lo = 110;
  const hi = 150;
  const gy = (na: number) => gTop + gH - ((na - lo) / (hi - lo)) * gH;
  const lost = 8 - stage.osmolytes;
  const drops = [
    [-1, -0.55],
    [1, -0.55],
    [-1, 0.55],
    [1, 0.55],
  ];
  const ring = r * 1.62;
  return (
    <g>
      {/* Sodium gauge */}
      <text x={gx} y={gTop - 16} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
        Serum Na⁺
      </text>
      <rect x={gx - 11} y={gTop + 3} width={22} height={gH} rx={11} fill={C.drop} />
      <rect
        x={gx - 11}
        y={gTop}
        width={22}
        height={gH}
        rx={11}
        fill={C.node}
        stroke={C.outline}
        strokeWidth={1.5}
      />
      <rect
        className="ix-anim"
        x={gx - 7}
        y={gy(stage.na)}
        width={14}
        height={gTop + gH - 4 - gy(stage.na)}
        rx={7}
        fill={stage.na < 135 ? C.sodium : 'var(--ix-solid-green)'}
      />
      <line
        x1={gx - 18}
        x2={gx + 18}
        y1={gy(135)}
        y2={gy(135)}
        stroke={C.arrow}
        strokeDasharray="4 3"
        strokeWidth={1.4}
      />
      <text x={gx + 22} y={gy(135) + 4} fontSize={11} fill={C.muted}>
        135
      </text>
      <text
        x={gx}
        y={gTop + gH + 22}
        textAnchor="middle"
        fontSize={15}
        fontWeight={700}
        fill={C.ink}
      >
        {stage.na}
      </text>
      <text x={gx} y={gTop + gH + 37} textAnchor="middle" fontSize={11} fill={C.muted}>
        mmol/L
      </text>

      {/* Water movement */}
      {stage.water &&
        drops.map(([dx, dy], i) => {
          const x = cx + dx * ring;
          const y = cy + dy * r * 1.1;
          const ax = cx + dx * r * 1.32;
          const ay = cy + dy * r * 0.95;
          const into = stage.water === 'in';
          const [x1, y1, x2, y2] = into ? [x, y, ax, ay] : [ax, ay, x, y];
          return (
            <g key={i}>
              <Droplet x={x} y={y} s={1.15} />
              <line
                x1={x1 + (x2 - x1) * 0.22}
                y1={y1 + (y2 - y1) * 0.22}
                x2={x1 + (x2 - x1) * 0.78}
                y2={y1 + (y2 - y1) * 0.78}
                stroke={C.water}
                strokeWidth={2.4}
                strokeLinecap="round"
                markerEnd={`url(#${narrow ? 'ix-c1-3-brain-adaptation-narrow' : 'ix-c1-3-brain-adaptation-wide'}-arrow)`}
              />
            </g>
          );
        })}

      {/* Osmolytes that have left the cell */}
      {LEFT_CELL.slice(0, lost).map(([fx, fy], i) => (
        <circle
          key={`gone${i}`}
          cx={cx + fx * r}
          cy={cy + fy * r}
          r={5}
          fill="var(--ix-solid-mustard)"
          fillOpacity={0.4}
          stroke={C.outline}
          strokeOpacity={0.4}
          strokeDasharray="2 2"
        />
      ))}

      <CellBlob cx={cx} cy={cy} r={r} seed={4} scale={stage.scale} slow>
        {OSMO.slice(0, stage.osmolytes).map(([fx, fy], i) => (
          <g key={i}>
            <circle cx={cx + fx * r} cy={cy + fy * r + 1.5} r={5.5} fill={C.drop} />
            <circle
              cx={cx + fx * r}
              cy={cy + fy * r}
              r={5.5}
              fill="var(--ix-solid-mustard)"
              stroke={C.outline}
              strokeWidth={1.1}
            />
          </g>
        ))}
      </CellBlob>
      <text
        x={cx}
        y={h - 14}
        textAnchor="middle"
        fontSize={12}
        fontWeight={600}
        fill={stage.warn ? C.sodium : C.ink}
      >
        {stage.scale > 1.1
          ? 'Cell swollen'
          : stage.scale < 0.9
            ? 'Cell shrunken'
            : 'Cell volume near normal'}
      </text>
    </g>
  );
}

export function BrainAdaptation() {
  const s = useSteps(STAGES.length, 4200);
  const stage = STAGES[s.step];
  const wide: Layout = { w: 640, h: 300, draw: () => <Scene w={640} h={300} stage={stage} /> };
  const narrow: Layout = { w: 340, h: 280, draw: () => <Scene w={340} h={280} stage={stage} /> };
  return (
    <Frame
      title="Brain cells adapt to chronic hyponatraemia by losing solutes, which is why rapid correction is dangerous"
      keyText="Yellow dots are solutes inside a brain cell (potassium and organic osmolytes). Drops show the direction water moves."
      note="Schematic: cell volumes are exaggerated so the change is visible."
    >
      <StepControls labels={STAGES.map((x) => x.label)} {...s} />
      <Responsive
        name="c1-3-brain-adaptation"
        label="A brain cell swelling in acute hyponatraemia, adapting by losing solutes, and shrinking if sodium is corrected too fast"
        wide={wide}
        narrow={narrow}
      />
      <div className={`ix-readout${stage.warn ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          <strong>{stage.label}.</strong> {stage.text}
        </p>
      </div>
    </Frame>
  );
}
