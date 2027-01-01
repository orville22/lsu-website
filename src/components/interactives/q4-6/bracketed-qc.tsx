'use client';
/*
 * Q4.6 visual: bracketed QC and look-back. A timeline of QC events and
 * patient samples. When QC fails, the error could have begun at any point
 * since the last accepted QC, so every patient result in that interval is
 * in question.
 */
import { C, Frame, Responsive, type Layout } from '../kit';
import { StepControls, useSteps } from '../steps';

const STEPS = [
  {
    label: 'QC accepted',
    text: 'QC passes at 08:00. Patient testing continues and results are released.',
  },
  {
    label: 'Error begins',
    text: 'At some unknown point a systematic error begins, perhaps a reagent bottle deteriorating. Nothing signals it yet; affected results are released.',
  },
  {
    label: 'QC fails',
    text: 'The next QC event, at 12:00, breaks a rule. Testing stops and the fault is investigated.',
  },
  {
    label: 'Look back',
    text: 'The error could have started at any point after the last accepted QC. Every patient result since 08:00 is in question, not just those after the (unknown) start.',
  },
  {
    label: 'Bracketed release',
    text: 'In bracketed QC, results are held until the QC after them passes. Here the 08:00–12:00 results would never have left the laboratory; the cost is a delay in reporting.',
  },
];

function draw(w: number, step: number) {
  const narrow = w < 400;
  const x0 = narrow ? 20 : 40;
  const x1 = w - (narrow ? 20 : 40);
  const y = 90;
  const qcA = x0 + 10;
  const qcB = x1 - 10;
  const n = narrow ? 12 : 20;
  const errAt = Math.round(n * 0.45);
  const xs = Array.from({ length: n }, (_, i) => qcA + 24 + (i * (qcB - qcA - 48)) / (n - 1));
  return (
    <g>
      <line x1={x0} x2={x1} y1={y} y2={y} stroke={C.outline} strokeWidth={2.5} />
      {(step >= 3 || step === 4) && (
        <rect
          x={qcA}
          y={y - 38}
          width={qcB - qcA}
          height={76}
          rx={10}
          fill={step === 4 ? 'var(--ix-tint-green)' : 'var(--ix-tint-sodium)'}
          opacity={0.6}
        />
      )}
      {xs.map((x, i) => {
        const bad = step >= 1 && i >= errAt;
        const held = step === 4;
        return (
          <g key={i}>
            <rect
              x={x - 5}
              y={y - 16}
              width={10}
              height={32}
              rx={3}
              fill={bad ? C.sodium : 'var(--ix-solid-water)'}
              stroke={C.outline}
              strokeWidth={1.2}
              opacity={held ? 0.55 : 1}
            />
          </g>
        );
      })}
      <g>
        <circle
          cx={qcA}
          cy={y}
          r={13}
          fill="var(--ix-solid-green)"
          stroke={C.outline}
          strokeWidth={2}
        />
        <text x={qcA} y={y + 4} fontSize={11} fontWeight={700} textAnchor="middle" fill="#fff">
          QC
        </text>
        <text x={qcA} y={y + 34} fontSize={11} textAnchor="middle" fill={C.muted}>
          08:00
        </text>
      </g>
      {step >= 2 && (
        <g>
          <circle cx={qcB} cy={y} r={13} fill={C.sodium} stroke={C.outline} strokeWidth={2} />
          <text x={qcB} y={y + 4} fontSize={11} fontWeight={700} textAnchor="middle" fill="#fff">
            QC
          </text>
          <text x={qcB} y={y + 34} fontSize={11} textAnchor="middle" fill={C.muted}>
            12:00
          </text>
        </g>
      )}
      {step >= 1 && step < 3 && (
        <g>
          <line
            x1={xs[errAt] - 12}
            x2={xs[errAt] - 12}
            y1={y - 44}
            y2={y + 20}
            stroke={C.sodium}
            strokeWidth={2}
            strokeDasharray="4 3"
          />
          <text
            x={xs[errAt] - 12}
            y={y - 50}
            fontSize={11.5}
            fontWeight={600}
            textAnchor="middle"
            fill={C.sodium}
          >
            error begins (unknown)
          </text>
        </g>
      )}
      {step >= 3 && (
        <text
          x={(qcA + qcB) / 2}
          y={y - 48}
          fontSize={12}
          fontWeight={600}
          textAnchor="middle"
          fill={C.ink}
        >
          {step === 4
            ? 'held until the next QC passes'
            : 'all results since the last accepted QC are in question'}
        </text>
      )}
      <g transform={`translate(${x0}, ${y + 58})`}>
        <rect width={10} height={14} rx={2} fill="var(--ix-solid-water)" stroke={C.outline} />
        <text x={16} y={11} fontSize={11} fill={C.muted}>
          patient result
        </text>
        <rect
          x={narrow ? 110 : 130}
          width={10}
          height={14}
          rx={2}
          fill={C.sodium}
          stroke={C.outline}
        />
        <text x={narrow ? 126 : 146} y={11} fontSize={11} fill={C.muted}>
          affected by the error
        </text>
      </g>
    </g>
  );
}

export function BracketedQc() {
  const s = useSteps(STEPS.length, 4000);
  const st = STEPS[s.step];
  const wide: Layout = { w: 640, h: 180, draw: () => draw(640, s.step) };
  const narrow: Layout = { w: 340, h: 180, draw: () => draw(340, s.step) };
  return (
    <Frame
      title="When QC fails, every result since the last accepted QC is in question, which is why the interval between QC events is a measure of risk"
      keyText="Step through an error between two QC events."
      note="Schematic. How far back to look and what to re-test is decided case by case (QC breach, Q7)."
    >
      <StepControls labels={STEPS.map((x) => x.label)} {...s} />
      <Responsive
        name="q4-6-bracket"
        label="Timeline of QC events and patient results with an error between them"
        wide={wide}
        narrow={narrow}
      />
      <div
        className={`ix-readout${s.step >= 1 && s.step <= 3 ? ' ix-readout-warn' : ''}`}
        aria-live="polite"
      >
        <p>
          <strong>{st.label}.</strong> {st.text}
        </p>
      </div>
    </Frame>
  );
}
