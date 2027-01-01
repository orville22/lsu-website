'use client';
/*
 * C1.5 interactive: the three causes of hypotonic polyuria side by side with
 * normal water conservation. Shows where the chain breaks (pituitary, kidney,
 * or intake) and the expected pattern of copeptin, urine osmolality and serum
 * sodium. Patterns are qualitative; cut-offs are in the lesson.
 */
import { useState } from 'react';
import {
  Arrow,
  C,
  Frame,
  Label,
  Node,
  Responsive,
  edges,
  type Layout,
  type NodeSpec,
} from '../kit';

type Key = 'normal' | 'deficiency' | 'resistance' | 'polydipsia';
type State = {
  label: string;
  brain: 'ok' | 'fail' | 'quiet';
  adh: 'high' | 'low';
  kidney: 'ok' | 'fail';
  intake: boolean;
  stats: [string, string, boolean][];
  text: string;
};

export const STATES: Record<Key, State> = {
  normal: {
    label: 'Normal (water deprived)',
    brain: 'ok',
    adh: 'high',
    kidney: 'ok',
    intake: false,
    stats: [
      ['Copeptin (ADH)', 'raised', false],
      ['Urine', 'small volume, concentrated', false],
      ['Serum sodium', 'normal', false],
    ],
    text: 'A small rise in tonicity increases ADH; the collecting duct inserts water channels and returns water to the blood, so the urine is concentrated.',
  },
  deficiency: {
    label: 'ADH deficiency',
    brain: 'fail',
    adh: 'low',
    kidney: 'ok',
    intake: false,
    stats: [
      ['Copeptin (ADH)', 'low, even when tonicity is high', true],
      ['Urine', 'large volume, dilute', true],
      ['Serum sodium', 'high-normal, or high without water', true],
    ],
    text: 'The hypothalamus or posterior pituitary cannot release enough ADH (surgery, trauma, tumour, infiltration). The kidney could respond but receives no signal. Formerly central diabetes insipidus; now AVP deficiency.',
  },
  resistance: {
    label: 'ADH resistance',
    brain: 'ok',
    adh: 'high',
    kidney: 'fail',
    intake: false,
    stats: [
      ['Copeptin (ADH)', 'high, even at baseline', true],
      ['Urine', 'large volume, dilute', true],
      ['Serum sodium', 'high-normal, or high without water', true],
    ],
    text: 'ADH is released, often in large amounts, but the collecting duct does not respond (lithium, hypercalcaemia, hypokalaemia, inherited receptor or channel defects). Formerly nephrogenic diabetes insipidus; now AVP resistance.',
  },
  polydipsia: {
    label: 'Primary polydipsia',
    brain: 'quiet',
    adh: 'low',
    kidney: 'ok',
    intake: true,
    stats: [
      ['Copeptin (ADH)', 'low, but rises with a stimulus', false],
      ['Urine', 'large volume, dilute', true],
      ['Serum sodium', 'low-normal', false],
    ],
    text: 'Excess drinking lowers tonicity, so ADH is appropriately switched off. The chain works; the intake is the problem. Treating this with desmopressin can cause dangerous hyponatraemia.',
  },
};

function draw(w: number, st: State, id: string) {
  const narrow = w < 400;
  const brain: NodeSpec = narrow
    ? {
        x: 170,
        y: 90,
        w: 220,
        title: 'Hypothalamus and',
        body: 'posterior pituitary',
        icon: 'brain',
        hue: 'water',
      }
    : {
        x: 120,
        y: 100,
        w: 180,
        title: 'Hypothalamus and',
        body: 'posterior pituitary',
        icon: 'brain',
        hue: 'water',
      };
  const kidney: NodeSpec = narrow
    ? {
        x: 170,
        y: 250,
        w: 220,
        title: 'Collecting duct',
        body: 'water channels (AQP2)',
        icon: 'kidney',
        hue: 'water',
      }
    : {
        x: 380,
        y: 100,
        w: 180,
        title: 'Collecting duct',
        body: 'water channels (AQP2)',
        icon: 'kidney',
        hue: 'water',
      };
  const urine: NodeSpec = narrow
    ? {
        x: 170,
        y: 390,
        w: 220,
        title: 'Urine',
        body: st.kidney === 'ok' && st.adh === 'high' ? 'concentrated' : 'dilute, large volume',
        icon: 'drop',
        hue: 'mustard',
      }
    : {
        x: 570,
        y: 100,
        w: 120,
        title: 'Urine',
        body: st.kidney === 'ok' && st.adh === 'high' ? 'concentrated' : 'dilute',
        icon: 'drop',
        hue: 'mustard',
      };
  const b = edges(brain);
  const k = edges(kidney);
  const u = edges(urine);
  const tone = (ok: boolean) => (ok ? 'plain' : 'warn');
  return (
    <g>
      <Node {...brain} tone={st.brain === 'fail' ? 'warn' : 'plain'} />
      <Node {...kidney} tone={tone(st.kidney === 'ok')} />
      <Node {...urine} />
      {narrow ? (
        <>
          <Arrow
            id={id}
            d={`M170 ${b.bottom + 4}V${k.top - 8}`}
            accent={st.adh === 'high'}
            dashed={st.adh === 'low'}
          />
          <Label x={186} y={(b.bottom + k.top) / 2 + 4} anchor="start" strong>
            ADH {st.adh === 'high' ? 'high' : 'low'}
          </Label>
          <Arrow id={id} d={`M170 ${k.bottom + 4}V${u.top - 8}`} />
        </>
      ) : (
        <>
          <Arrow
            id={id}
            d={`M${b.right + 4} 100H${k.left - 8}`}
            accent={st.adh === 'high'}
            dashed={st.adh === 'low'}
          />
          <Label x={(b.right + k.left) / 2} y={88} strong>
            ADH {st.adh === 'high' ? 'high' : 'low'}
          </Label>
          <Arrow id={id} d={`M${k.right + 4} 100H${u.left - 8}`} />
        </>
      )}
      {st.intake && (
        <g>
          <Node
            {...(narrow
              ? { x: 170, y: 20, w: 220, h: 34, title: 'Very high water intake' }
              : { x: 120, y: 26, w: 180, h: 34, title: 'Very high water intake' })}
            hue="water"
            tone="dashed"
          />
        </g>
      )}
      {st.brain === 'fail' && (
        <Label x={brain.x} y={b.bottom + 18}>
          cannot release enough ADH
        </Label>
      )}
      {st.kidney === 'fail' && (
        <Label x={kidney.x} y={k.bottom + 18}>
          does not respond to ADH
        </Label>
      )}
    </g>
  );
}

export function PolyuriaCompare() {
  const [key, setKey] = useState<Key>('normal');
  const st = STATES[key];
  const wide: Layout = { w: 640, h: 160, draw: (id) => draw(640, st, id) };
  const narrow: Layout = { w: 340, h: 430, draw: (id) => draw(340, st, id) };
  return (
    <Frame
      title="ADH deficiency, ADH resistance and primary polydipsia all produce dilute urine, but the chain fails at a different point in each"
      keyText="Pick a condition. A yellow box marks where the chain fails; a dashed arrow means little ADH is reaching the kidney."
      note="Expected patterns, not diagnostic cut-offs. Copeptin is released with ADH in equal amounts and is easier to measure."
    >
      <div className="ix-choices" role="group" aria-label="Conditions">
        {(Object.keys(STATES) as Key[]).map((k) => (
          <button
            key={k}
            type="button"
            className="ix-choice"
            aria-pressed={k === key}
            onClick={() => setKey(k)}
          >
            {STATES[k].label}
          </button>
        ))}
      </div>
      <Responsive
        name="c1-5-polyuria"
        label="The ADH chain from pituitary to collecting duct to urine, showing where each condition breaks it"
        wide={wide}
        narrow={narrow}
      />
      <dl className="ix-stats">
        {st.stats.map(([k, v, hot]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd className={hot ? 'ix-hot' : undefined}>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="ix-readout" aria-live="polite">
        <p>{st.text}</p>
      </div>
    </Frame>
  );
}
