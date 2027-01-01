'use client';
/*
 * Q4.1 interactive: placing QC levels near medical decision limits. A
 * measuring range with its decision points, and the concentrations of the
 * QC levels in use. Decision points are typical examples; each laboratory
 * uses its own.
 */
import { useState } from 'react';
import { C, Frame, Responsive, type Layout } from '../kit';

type Analyte = {
  key: string;
  name: string;
  unit: string;
  max: number;
  ticks: number[];
  decisions: { v: number; label: string }[];
  sets: { label: string; levels: number[] }[];
};

export const ANALYTES: Analyte[] = [
  {
    key: 'glu',
    name: 'Glucose',
    unit: 'mmol/L',
    max: 30,
    ticks: [0, 5, 10, 15, 20, 25, 30],
    decisions: [
      { v: 3.0, label: 'hypoglycaemia' },
      { v: 7.0, label: 'fasting diabetes' },
      { v: 11.1, label: 'random diabetes' },
    ],
    sets: [
      { label: 'Normal and high only', levels: [5.5, 17] },
      { label: 'Three levels at decision limits', levels: [3.2, 7.5, 17] },
    ],
  },
  {
    key: 'k',
    name: 'Potassium',
    unit: 'mmol/L',
    max: 9,
    ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    decisions: [
      { v: 2.5, label: 'critical low' },
      { v: 3.5, label: 'lower limit' },
      { v: 5.2, label: 'upper limit' },
      { v: 6.5, label: 'critical high' },
    ],
    sets: [
      { label: 'Normal and high only', levels: [4.2, 7.0] },
      { label: 'Three levels at decision limits', levels: [2.8, 4.2, 6.4] },
    ],
  },
];

/** A decision limit counts as covered if a QC level is within 20% of it. */
export function covered(d: number, levels: number[]) {
  return levels.some((l) => Math.abs(l - d) / d <= 0.2);
}

function draw(w: number, a: Analyte, levels: number[]) {
  const narrow = w < 400;
  const x0 = narrow ? 20 : 40;
  const x1 = w - (narrow ? 20 : 40);
  const y = narrow ? 120 : 110;
  const sx = (v: number) => x0 + ((x1 - x0) * v) / a.max;
  return (
    <g>
      <line
        x1={x0}
        x2={x1}
        y1={y}
        y2={y}
        stroke={C.outline}
        strokeWidth={3}
        strokeLinecap="round"
      />
      {a.ticks.map((t) => (
        <g key={t}>
          <line x1={sx(t)} x2={sx(t)} y1={y - 5} y2={y + 5} stroke={C.outline} strokeWidth={1.5} />
          <text x={sx(t)} y={y + 22} fontSize={11} textAnchor="middle" fill={C.muted}>
            {t}
          </text>
        </g>
      ))}
      <text x={x1} y={y + 40} fontSize={11} textAnchor="end" fill={C.muted}>
        {a.unit}
      </text>
      {a.decisions.map((d, i) => {
        const ok = covered(d.v, levels);
        const up = i % 2 === 0;
        const ty = up ? y - 58 : y - 34;
        return (
          <g key={d.v}>
            <line
              x1={sx(d.v)}
              x2={sx(d.v)}
              y1={ty + 6}
              y2={y}
              stroke={ok ? C.ink : C.sodium}
              strokeWidth={2}
              strokeDasharray="4 3"
            />
            <text
              x={sx(d.v)}
              y={ty}
              fontSize={narrow ? 10.5 : 11.5}
              fontWeight={600}
              textAnchor="middle"
              fill={ok ? C.ink : C.sodium}
            >
              {d.v} {narrow ? '' : d.label}
            </text>
          </g>
        );
      })}
      {levels.map((l, i) => (
        <g key={l} className="ix-anim">
          <path
            d={`M${sx(l)} ${y + 30}l-9 16h18z`}
            fill="var(--ix-solid-water)"
            stroke={C.outline}
            strokeWidth={1.5}
          />
          <text
            x={sx(l)}
            y={y + 64}
            fontSize={11.5}
            fontWeight={600}
            textAnchor="middle"
            fill={C.ink}
          >
            QC{i + 1}
          </text>
          <text x={sx(l)} y={y + 78} fontSize={11} textAnchor="middle" fill={C.muted}>
            {l}
          </text>
        </g>
      ))}
    </g>
  );
}

export function QcLevels() {
  const [ak, setAk] = useState('glu');
  const [si, setSi] = useState(0);
  const a = ANALYTES.find((x) => x.key === ak) ?? ANALYTES[0];
  const levels = a.sets[si].levels;
  const missed = a.decisions.filter((d) => !covered(d.v, levels));
  const wide: Layout = { w: 640, h: 200, draw: () => draw(640, a, levels) };
  const narrow: Layout = { w: 340, h: 210, draw: () => draw(340, a, levels) };
  return (
    <Frame
      title="QC levels should sit near the concentrations where clinical decisions are made, not only in the reference interval"
      keyText="Dashed lines are decision limits; triangles are QC levels. A red limit has no QC level within 20% of it."
      note="Decision limits shown are typical examples. Each laboratory chooses levels for its own population and requirements."
    >
      <div className="ix-choices" role="group" aria-label="Analyte">
        {ANALYTES.map((x) => (
          <button
            key={x.key}
            type="button"
            className="ix-choice"
            aria-pressed={x.key === ak}
            onClick={() => {
              setAk(x.key);
              setSi(0);
            }}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className="ix-choices ix-choices-tight" role="group" aria-label="QC levels">
        {a.sets.map((s, i) => (
          <button
            key={s.label}
            type="button"
            className="ix-choice"
            aria-pressed={i === si}
            onClick={() => setSi(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <Responsive
        name="q4-1-levels"
        label={`${a.name} measuring range with decision limits and QC levels`}
        wide={wide}
        narrow={narrow}
      />
      <div className={`ix-readout${missed.length ? ' ix-readout-warn' : ''}`} aria-live="polite">
        <p>
          {missed.length
            ? `No QC level is near ${missed.map((d) => `${d.v} ${a.unit} (${d.label})`).join(' or ')}. A calibration error that matters most at that concentration could go undetected.`
            : 'Every decision limit has a QC level near it, so errors are monitored where they would change clinical decisions.'}
        </p>
      </div>
    </Frame>
  );
}
