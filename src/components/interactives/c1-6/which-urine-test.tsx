'use client';
/*
 * C1.6 interactive: matching the urine test to the clinical question.
 * Thresholds from Spasovski 2014 (hyponatraemia), Adrogué 2000
 * (hypernatraemia), Espinel 1976 / Carvounis 2002 (acute kidney injury),
 * McLean 2014 (sodium intake).
 */
import { DecisionFlow, type FlowCase, type FlowOutcome, type FlowStep } from '../shared/flow';

export const STEPS: FlowStep[] = [
  {
    id: 'q',
    short: 'Clinical question',
    q: 'What question is the urine being asked to answer?',
    options: [
      { label: 'Why is the sodium low?', to: 'hypo' },
      { label: 'Why is the sodium high?', to: 'hyper' },
      { label: 'Why is the creatinine rising?', to: 'diur' },
      { label: 'Is this polyuria, and what kind?', to: 'poly' },
      { label: 'How much salt does the patient eat?', to: 'intake' },
    ],
  },
  {
    id: 'diur',
    short: 'Diuretic',
    q: 'Has the patient had a diuretic in the last 24 hours?',
    help: 'Loop and thiazide diuretics block sodium reabsorption, so urine sodium and FENa rise whatever the perfusion.',
    options: [
      { label: 'No', to: 'fena' },
      { label: 'Yes', to: 'feurea' },
    ],
  },
];

export const OUTCOMES: FlowOutcome[] = [
  {
    id: 'hypo',
    title: 'Spot urine osmolality and sodium, with the blood',
    body: 'Osmolality shows whether ADH is acting; sodium shows whether the kidney is retaining it.',
    list: [
      'Urine osmolality 100 mmol/kg or less: ADH suppressed',
      'Urine sodium 30 mmol/L or less: low effective arterial volume',
      'Unreliable on diuretics: add urate for FEUA',
    ],
  },
  {
    id: 'hyper',
    title: 'Spot urine osmolality, with the blood',
    body: 'In hypernatraemia the urine should be maximally concentrated. Dilute urine means ADH is missing or not working; follow with copeptin.',
  },
  {
    id: 'fena',
    title: 'Fractional excretion of sodium',
    body: 'Urine sodium and creatinine with plasma sodium and creatinine. Most useful in oliguria.',
    list: [
      'FENa below 1%: sodium retention (low perfusion)',
      'FENa above 2%: sodium not retained (tubular injury likely)',
    ],
  },
  {
    id: 'feurea',
    title: 'Fractional excretion of urea',
    body: 'Urea reabsorption is less affected by loop and thiazide diuretics, so FEUrea is used when FENa cannot be.',
    list: [
      'FEUrea 35% or less: retention (low perfusion)',
      'FEUrea above 50%: intrinsic injury more likely',
    ],
    tone: 'warn',
  },
  {
    id: 'poly',
    title: '24-hour urine volume and osmolality',
    body: 'A timed collection confirms the volume and shows whether the polyuria is hypotonic (water) or driven by solute such as glucose. Hypotonic polyuria then needs copeptin testing (C1.5).',
  },
  {
    id: 'intake',
    title: '24-hour urine sodium',
    body: 'In a steady state most ingested sodium is excreted in the urine, so a complete 24-hour collection is the reference method for intake. A spot urine cannot answer this.',
    list: ['Check completeness with 24-hour creatinine'],
  },
];

const CASES: FlowCase[] = [
  {
    label: 'The case: rising creatinine on furosemide',
    summary: 'Creatinine 210 µmol/L, up from 95; furosemide this morning.',
    picks: ['Why is the creatinine rising?', 'Yes'],
  },
  {
    label: 'Sodium 124',
    summary: 'A new hyponatraemia in a patient on no diuretics.',
    picks: ['Why is the sodium low?'],
  },
  {
    label: 'Hypertension clinic',
    summary: 'The physician wants to know whether dietary salt advice is being followed.',
    picks: ['How much salt does the patient eat?'],
  },
];

export function WhichUrineTest() {
  return (
    <DecisionFlow
      title="The right urine test depends on the question: spot samples for ADH and retention, timed collections for amounts"
      keyText="Choose the clinical question, or load an example."
      note="A guide to test choice, not a diagnostic algorithm."
      steps={STEPS}
      outcomes={OUTCOMES}
      start="q"
      cases={CASES}
    />
  );
}
