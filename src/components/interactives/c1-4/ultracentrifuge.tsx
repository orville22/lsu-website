'use client';
/*
 * C1.4 visual: removing lipid by ultracentrifugation. A milky sample is spun;
 * the large triglyceride-rich lipoproteins float to the top as a layer; sodium
 * is then measured in the clear layer beneath. Works for lipaemia, not for
 * protein, which stays dissolved.
 */
import { C, Frame, Responsive, type Layout } from '../kit';
import { StepControls, useSteps } from '../steps';

const LABELS = ['Milky sample', 'Ultracentrifuge', 'Measure the clear layer'];
const TEXT = [
  'Chylomicrons and large VLDL particles scatter light and make the sample turbid. Spread through the sample, they displace water from every aliquot the analyser takes.',
  'High-speed centrifugation floats the large, low-density lipoproteins to the top as a creamy layer. Dissolved protein does not separate.',
  'Sodium measured in the clear infranatant by indirect ISE now agrees with the direct ISE result. The water share of the aliquot is back to normal.',
];

const LIPID: [number, number][] = [
  [0.2, 0.15],
  [0.55, 0.1],
  [0.8, 0.2],
  [0.35, 0.3],
  [0.7, 0.38],
  [0.15, 0.45],
  [0.5, 0.52],
  [0.85, 0.55],
  [0.3, 0.65],
  [0.62, 0.7],
  [0.2, 0.82],
  [0.78, 0.85],
  [0.45, 0.9],
];

function Scene({ w, step }: { w: number; step: number }) {
  const narrow = w < 400;
  const tx = narrow ? 60 : 150;
  const tw = 70;
  const ty = 30;
  const th = 210;
  const spun = step >= 1;
  const layerH = 40;
  return (
    <g>
      <ellipse cx={tx + tw / 2} cy={ty + th + 10} rx={tw * 0.6} ry={6} fill={C.drop} />
      <rect
        x={tx}
        y={ty}
        width={tw}
        height={th}
        fill={spun ? C.water : 'var(--ix-tint-mustard)'}
        fillOpacity={spun ? 0.15 : 0.85}
        className="ix-anim"
      />
      {spun && (
        <rect
          x={tx}
          y={ty}
          width={tw}
          height={layerH}
          fill="var(--ix-solid-mustard)"
          fillOpacity={0.75}
        />
      )}
      {LIPID.map(([fx, fy], i) => (
        <circle
          key={i}
          className="ix-anim-slow"
          cx={tx + 8 + fx * (tw - 16)}
          cy={spun ? ty + 8 + (i % 3) * 11 : ty + 10 + fy * (th - 20)}
          r={5}
          fill="var(--ix-solid-mustard)"
          stroke={C.outline}
          strokeWidth={1}
        />
      ))}
      <path
        d={`M${tx} ${ty}V${ty + th - 20}a${tw / 2} 20 0 0 0 ${tw} 0V${ty}`}
        fill="none"
        stroke={C.outline}
        strokeWidth={3}
      />
      <path
        d={`M${tx - 6} ${ty}H${tx + tw + 6}`}
        stroke={C.outline}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <text
        x={tx + tw + 16}
        y={ty + 24}
        fontSize={12}
        fill={C.muted}
        opacity={spun ? 1 : 0}
        className="ix-anim"
      >
        lipid layer
      </text>
      <text
        x={tx + tw + 16}
        y={ty + 110}
        fontSize={12}
        fill={C.muted}
        opacity={spun ? 1 : 0}
        className="ix-anim"
      >
        clear layer
      </text>
      {step === 1 && (
        <g>
          <path
            d={`M${tx - 30} ${ty + 60}a60 60 0 0 1 0 90`}
            fill="none"
            stroke={C.accent}
            strokeWidth={2.5}
            markerEnd={`url(#ix-c1-4-ultra-${narrow ? 'narrow' : 'wide'}-accent)`}
          />
        </g>
      )}
      {step === 2 && (
        <g>
          <path
            d={`M${tx + tw / 2} ${ty + 150}V${ty + 60}`}
            stroke={C.outline}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <circle cx={tx + tw / 2} cy={ty + 150} r={4} fill={C.water} />
          <rect
            x={narrow ? 176 : 420}
            y={ty + (narrow ? 150 : 100)}
            width={narrow ? 150 : 200}
            height={60}
            rx={12}
            fill={C.drop}
            transform="translate(0 4)"
          />
          <rect
            x={narrow ? 176 : 420}
            y={ty + (narrow ? 150 : 100)}
            width={narrow ? 150 : 200}
            height={60}
            rx={12}
            fill={C.node}
            stroke={C.outline}
            strokeWidth={1.5}
          />
          <text
            x={(narrow ? 176 : 420) + 14}
            y={ty + (narrow ? 172 : 122)}
            fontSize={12}
            fontWeight={600}
            fill={C.ink}
          >
            Sodium, clear layer
          </text>
          <text
            x={(narrow ? 176 : 420) + 14}
            y={ty + (narrow ? 198 : 148)}
            fontSize={22}
            fontWeight={700}
            fill={C.ink}
          >
            139 mmol/L
          </text>
        </g>
      )}
    </g>
  );
}

export function Ultracentrifuge() {
  const s = useSteps(LABELS.length, 3800);
  const wide: Layout = { w: 640, h: 270, draw: () => <Scene w={640} step={s.step} /> };
  const narrow: Layout = { w: 340, h: 270, draw: () => <Scene w={340} step={s.step} /> };
  return (
    <Frame
      title="Ultracentrifugation removes lipid so sodium can be remeasured in the clear layer; protein cannot be removed this way"
      keyText="Yellow dots are large triglyceride-rich lipoproteins."
      note="Schematic. The case's values: indirect ISE 128 mmol/L before, 139 mmol/L in the clear layer."
    >
      <StepControls labels={LABELS} {...s} />
      <Responsive
        name="c1-4-ultra"
        label="A lipaemic sample before and after ultracentrifugation, with sodium measured in the clear layer"
        wide={wide}
        narrow={narrow}
      />
      <div className="ix-readout" aria-live="polite">
        <p>
          <strong>{LABELS[s.step]}.</strong> {TEXT[s.step]}
        </p>
      </div>
    </Frame>
  );
}
