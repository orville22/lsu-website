'use client';
/*
 * C1.5 interactive: reading the urine in hypernatraemia. Urine osmolality shows
 * whether the kidney is conserving water; the next question depends on the
 * answer. Follows the approach in Adrogué and Madias (2000) and Seay (2020).
 */
import { DecisionFlow, type FlowCase, type FlowOutcome, type FlowStep } from '../shared/flow';

export const STEPS: FlowStep[] = [
  {
    id: 'uosm',
    short: 'Paired urine osmolality',
    q: 'How concentrated is the urine, collected with the blood?',
    help: 'In hypernatraemia an intact ADH system and kidney should produce urine far more concentrated than plasma.',
    options: [
      { label: 'Maximally concentrated (well above plasma)', to: 'conc' },
      { label: 'Between plasma and maximal', to: 'mid' },
      { label: 'More dilute than plasma', to: 'dilute' },
    ],
  },
  {
    id: 'conc',
    short: 'Source of the problem',
    q: 'Has the patient received sodium, or lost water outside the kidney?',
    options: [
      { label: 'Hypertonic saline, bicarbonate or salt ingestion', to: 'na-gain' },
      { label: 'Losses from skin, breath or gut, or intake too low', to: 'extrarenal' },
    ],
  },
  {
    id: 'mid',
    short: 'Solute in the urine',
    q: 'Is a high load of solute being excreted?',
    help: 'Check urine glucose, the urea trend, mannitol and high-protein feeds, with the urine volume.',
    options: [
      { label: 'Yes: glucose, urea or mannitol', to: 'osmotic' },
      { label: 'No', to: 'partial' },
    ],
  },
  {
    id: 'dilute',
    short: 'ADH release',
    q: 'What does copeptin show?',
    help: 'Copeptin is released with ADH in equal amounts. In hypernatraemia both should be high.',
    options: [
      { label: 'Low, despite the high sodium', to: 'deficiency' },
      { label: 'High', to: 'resistance' },
    ],
  },
];

export const OUTCOMES: FlowOutcome[] = [
  {
    id: 'na-gain',
    title: 'Sodium gain',
    body: 'The kidney is conserving water appropriately; sodium has been added faster than water. The urine sodium is usually high as the kidney excretes the load.',
    tone: 'warn',
  },
  {
    id: 'extrarenal',
    title: 'Water lost and not replaced',
    body: 'ADH and the kidney are working. The problem is losses outside the kidney (fever, sweating, burns, diarrhoea, ventilation) or intake too low for the losses. The most common pattern in older adults and in hospital.',
  },
  {
    id: 'osmotic',
    title: 'Osmotic diuresis',
    body: 'Solute in the tubule holds water in the urine: glucose in uncontrolled diabetes, urea during recovery from kidney injury or with high-protein feeds, or mannitol. The urine is voluminous but not maximally dilute.',
    tone: 'warn',
  },
  {
    id: 'partial',
    title: 'Partial ADH deficiency or resistance',
    body: 'Some concentrating ability remains. Consider a partial defect and the causes of ADH resistance (lithium, hypercalcaemia, hypokalaemia). Loop diuretics also limit concentration.',
    tone: 'warn',
  },
  {
    id: 'deficiency',
    title: 'ADH deficiency (AVP deficiency)',
    body: 'The pituitary is not releasing ADH despite a strong stimulus. The kidney responds to desmopressin. Look for pituitary surgery, head injury, tumours or infiltrative disease.',
    tone: 'alert',
  },
  {
    id: 'resistance',
    title: 'ADH resistance (AVP resistance)',
    body: 'ADH is high but the collecting duct does not respond, and desmopressin has little effect. Lithium is the most common acquired cause; check calcium and potassium.',
    tone: 'alert',
  },
];

const CASES: FlowCase[] = [
  {
    label: 'The case: on lithium',
    summary:
      'Sodium 156 after two days nil by mouth; urine osmolality 190 mmol/kg, 5 L a day; copeptin 48 pmol/L.',
    picks: ['More dilute than plasma', 'High'],
  },
  {
    label: 'Nursing home, fever',
    summary: 'Sodium 158, dementia and pneumonia; urine osmolality 820 mmol/kg.',
    picks: [
      'Maximally concentrated (well above plasma)',
      'Losses from skin, breath or gut, or intake too low',
    ],
  },
  {
    label: 'After pituitary surgery',
    summary: 'Sodium 151 on day 2, urine osmolality 110 mmol/kg, copeptin 1.5 pmol/L.',
    picks: ['More dilute than plasma', 'Low, despite the high sodium'],
  },
  {
    label: 'Hyperglycaemia',
    summary: 'Sodium 149, glucose 42 mmol/L, glycosuria, urine osmolality 480 mmol/kg.',
    picks: ['Between plasma and maximal', 'Yes: glucose, urea or mannitol'],
  },
];

export function HyperWorkup() {
  return (
    <DecisionFlow
      title="In hypernatraemia, urine osmolality shows whether the kidney is conserving water, and that decides the next question"
      keyText="Answer each question, or load a worked example. Urine results must come from a sample collected with the blood."
      note="A guide to likely causes, not a diagnosis. Thresholds for 'maximal' vary with age and kidney function."
      steps={STEPS}
      outcomes={OUTCOMES}
      start="uosm"
      cases={CASES}
    />
  );
}
