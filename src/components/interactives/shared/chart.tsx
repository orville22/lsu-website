/*
 * Shared SVG chart for lesson visuals: Levey–Jennings plots, time courses,
 * correction curves. Drawn twice (wide and narrow) through Responsive, so text
 * stays readable on phones. Pure: everything comes from the spec.
 */
import type { ReactNode } from 'react';
import { BODY, C, Responsive, type Layout } from '../kit';

export type Pt = [number, number];
export type Series = {
  pts: Pt[];
  color: string;
  line?: boolean;
  dots?: boolean;
  dashed?: boolean;
  width?: number;
  /** Indices of points to ring as flagged. */
  flag?: number[];
  /** Indices of points to draw hollow (e.g. not yet plotted, excluded). */
  hollow?: number[];
  r?: number;
};
export type Rule = {
  y: number;
  label?: string;
  dashed?: boolean;
  strong?: boolean;
  color?: string;
};
export type Band = { y0: number; y1: number; fill: string; label?: string };
export type VLine = { x: number; label?: string; dashed?: boolean; color?: string };
export type ChartText = {
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
  color?: string;
  bold?: boolean;
  dy?: number;
};
export type ChartSpec = {
  x: [number, number];
  y: [number, number];
  xTicks?: number[];
  yTicks?: number[];
  xLabel?: string;
  yLabel?: string;
  fmtX?: (n: number) => string;
  fmtY?: (n: number) => string;
  series: Series[];
  rules?: Rule[];
  bands?: Band[];
  vlines?: VLine[];
  texts?: ChartText[];
};

const fmtDefault = (n: number) => {
  const r = Math.round(n * 100) / 100;
  return r < 0 ? `−${-r}` : `${r}`;
};

function draw(spec: ChartSpec, w: number, h: number): ReactNode {
  const hasRuleLabels = (spec.rules ?? []).some((r) => r.label);
  const L = spec.yLabel ? 58 : 44;
  const R = hasRuleLabels ? 62 : 16;
  const T = 16;
  const B = spec.xLabel ? 46 : 30;
  const pw = w - L - R;
  const ph = h - T - B;
  const [x0, x1] = spec.x;
  const [y0, y1] = spec.y;
  const X = (x: number) => L + ((x - x0) / (x1 - x0 || 1)) * pw;
  const Y = (y: number) => T + ph - ((y - y0) / (y1 - y0 || 1)) * ph;
  const clampY = (y: number) => Math.max(T, Math.min(T + ph, Y(y)));
  const fx = spec.fmtX ?? fmtDefault;
  const fy = spec.fmtY ?? fmtDefault;
  return (
    <g>
      <rect x={L} y={T} width={pw} height={ph} fill={C.node} stroke={C.edge} strokeWidth={1} />
      {(spec.bands ?? []).map((b, i) => (
        <g key={`b${i}`}>
          <rect
            x={L}
            y={clampY(Math.max(b.y0, b.y1))}
            width={pw}
            height={Math.abs(clampY(b.y0) - clampY(b.y1))}
            fill={b.fill}
          />
          {b.label && (
            <text
              x={L + 6}
              y={clampY(Math.max(b.y0, b.y1)) + 14}
              fontSize={BODY - 1}
              fill={C.muted}
            >
              {b.label}
            </text>
          )}
        </g>
      ))}
      {(spec.yTicks ?? []).map((t) => (
        <g key={`yt${t}`}>
          <line x1={L} x2={L + pw} y1={Y(t)} y2={Y(t)} stroke={C.edge} strokeOpacity={0.35} />
          <text x={L - 6} y={Y(t) + 4} textAnchor="end" fontSize={BODY - 1} fill={C.muted}>
            {fy(t)}
          </text>
        </g>
      ))}
      {(spec.xTicks ?? []).map((t) => (
        <text
          key={`xt${t}`}
          x={X(t)}
          y={T + ph + 16}
          textAnchor="middle"
          fontSize={BODY - 1}
          fill={C.muted}
        >
          {fx(t)}
        </text>
      ))}
      {(spec.rules ?? []).map((r, i) => (
        <g key={`r${i}`}>
          <line
            x1={L}
            x2={L + pw}
            y1={Y(r.y)}
            y2={Y(r.y)}
            stroke={r.color ?? C.arrow}
            strokeWidth={r.strong ? 2 : 1.3}
            strokeDasharray={r.dashed ? '5 4' : undefined}
          />
          {r.label && (
            <text
              x={L + pw + 6}
              y={Y(r.y) + 4}
              fontSize={BODY - 1}
              fontWeight={r.strong ? 600 : 400}
              fill={r.strong ? C.ink : C.muted}
            >
              {r.label}
            </text>
          )}
        </g>
      ))}
      {(spec.vlines ?? []).map((v, i) => (
        <g key={`v${i}`}>
          <line
            x1={X(v.x)}
            x2={X(v.x)}
            y1={T}
            y2={T + ph}
            stroke={v.color ?? C.accent}
            strokeWidth={1.6}
            strokeDasharray={v.dashed ? '5 4' : undefined}
          />
          {v.label && (
            <text
              x={X(v.x) + 5}
              y={T + 13}
              fontSize={BODY - 1}
              fontWeight={600}
              fill={v.color ?? C.accent}
            >
              {v.label}
            </text>
          )}
        </g>
      ))}
      {spec.series.map((s, si) => (
        <g key={`s${si}`}>
          {s.line !== false && s.pts.length > 1 && (
            <polyline
              points={s.pts.map(([x, y]) => `${X(x).toFixed(1)},${clampY(y).toFixed(1)}`).join(' ')}
              fill="none"
              stroke={s.color}
              strokeWidth={s.width ?? 2}
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray={s.dashed ? '6 4' : undefined}
            />
          )}
          {s.dots &&
            s.pts.map(([x, y], i) => {
              const hollow = s.hollow?.includes(i);
              const r = s.r ?? 4.5;
              return (
                <g key={`p${si}-${i}`}>
                  {!hollow && <circle cx={X(x)} cy={clampY(y) + 1.5} r={r} fill={C.drop} />}
                  <circle
                    cx={X(x)}
                    cy={clampY(y)}
                    r={r}
                    fill={hollow ? C.node : s.color}
                    stroke={C.outline}
                    strokeWidth={1.2}
                  />
                </g>
              );
            })}
          {(s.flag ?? []).map((i) =>
            s.pts[i] ? (
              <circle
                key={`f${si}-${i}`}
                cx={X(s.pts[i][0])}
                cy={clampY(s.pts[i][1])}
                r={(s.r ?? 4.5) + 5}
                fill="none"
                stroke={C.sodium}
                strokeWidth={2.5}
              />
            ) : null,
          )}
        </g>
      ))}
      {(spec.texts ?? []).map((t, i) => (
        <text
          key={`t${i}`}
          x={X(t.x)}
          y={Y(t.y) + (t.dy ?? 0)}
          textAnchor={t.anchor ?? 'middle'}
          fontSize={BODY}
          fontWeight={t.bold ? 600 : 400}
          fill={t.color ?? C.ink}
        >
          {t.text}
        </text>
      ))}
      {spec.xLabel && (
        <text x={L + pw / 2} y={h - 8} textAnchor="middle" fontSize={BODY} fill={C.muted}>
          {spec.xLabel}
        </text>
      )}
      {spec.yLabel && (
        <text
          x={14}
          y={T + ph / 2}
          textAnchor="middle"
          fontSize={BODY}
          fill={C.muted}
          transform={`rotate(-90 14 ${T + ph / 2})`}
        >
          {spec.yLabel}
        </text>
      )}
    </g>
  );
}

export function Chart({
  name,
  label,
  spec,
  height = 300,
  narrowHeight,
  narrowSpec,
}: {
  name: string;
  label: string;
  spec: ChartSpec;
  height?: number;
  narrowHeight?: number;
  /** Optional lighter spec for phones (fewer ticks, shorter text). */
  narrowSpec?: ChartSpec;
}) {
  const wide: Layout = { w: 640, h: height, draw: () => draw(spec, 640, height) };
  const nh = narrowHeight ?? height;
  const narrow: Layout = { w: 360, h: nh, draw: () => draw(narrowSpec ?? spec, 360, nh) };
  return <Responsive name={name} label={label} wide={wide} narrow={narrow} />;
}
