'use client';
/*
 * C1.3 interactive: working up a low sodium in order, following the European
 * guideline algorithm (Spasovski 2014): tonicity, then paired urine
 * osmolality, then paired urine sodium, then diuretics, kidney, thyroid and
 * adrenal function before SIAD.
 */
import { DecisionFlow, type FlowCase, type FlowOutcome, type FlowStep } from '../shared/flow';

export const STEPS: FlowStep[] = [
  {
    id: 'tonicity',
    short: 'Measured serum osmolality',
    q: 'Is the measured serum osmolality below 275 mmol/kg?',
    help: 'Freezing point osmometry, on the same sample as the sodium.',
    options: [
      { label: 'Yes, below 275', to: 'uosm' },
      { label: 'No, 275 or higher', to: 'why-normal' },
    ],
  },
  {
    id: 'why-normal',
    short: 'Why the osmolality is not low',
    q: 'What accounts for the normal or high osmolality?',
    help: 'Check glucose, the appearance of the sample, total protein, urea and ethanol.',
    options: [
      { label: 'High glucose (or mannitol)', to: 'hypertonic' },
      { label: 'Lipaemia or very high protein', to: 'pseudo' },
      { label: 'High urea or ethanol', to: 'uosm' },
    ],
  },
  {
    id: 'uosm',
    short: 'Paired urine osmolality',
    q: 'Urine osmolality, collected with the blood sample?',
    help: 'This asks whether ADH is acting. Maximally dilute urine means it is suppressed.',
    options: [
      { label: '100 mmol/kg or less', to: 'intake' },
      { label: 'Above 100 mmol/kg', to: 'una' },
    ],
  },
  {
    id: 'una',
    short: 'Paired urine sodium',
    q: 'Urine sodium, from the same spot sample?',
    help: 'This asks whether the kidney is retaining or excreting sodium.',
    options: [
      { label: '30 mmol/L or less', to: 'low-eabv' },
      { label: 'Above 30 mmol/L', to: 'meds' },
    ],
  },
  {
    id: 'meds',
    short: 'Diuretics and kidney function',
    q: 'Is the patient on a diuretic, or is there kidney disease?',
    options: [
      { label: 'On a diuretic', to: 'diuretic' },
      { label: 'Kidney disease', to: 'renal' },
      { label: 'Neither, and clinically euvolaemic', to: 'endo' },
    ],
  },
  {
    id: 'endo',
    short: 'Thyroid and adrenal function',
    q: 'What do thyroid and adrenal function show?',
    help: 'These must be known before SIAD can be named.',
    options: [
      { label: 'Not back yet', to: 'siad-pending' },
      { label: 'Adrenal insufficiency', to: 'adrenal' },
      { label: 'Both normal', to: 'siad' },
    ],
  },
];

export const OUTCOMES: FlowOutcome[] = [
  {
    id: 'hypertonic',
    title: 'Hypertonic (translocational) hyponatraemia',
    body: 'Glucose held outside cells draws water out of them and dilutes the sodium. This is not a water excess. Correct the sodium for glucose: add 2.4 mmol/L for every 5.5 mmol/L of glucose above normal.',
    tone: 'warn',
  },
  {
    id: 'pseudo',
    title: 'Possible pseudohyponatraemia',
    body: 'Excess lipid or protein lowers the water fraction of plasma, so an indirect ISE under-reads sodium. Confirm with a direct ISE sodium (blood gas analyser). Covered in C1.4.',
    tone: 'warn',
  },
  {
    id: 'intake',
    title: 'ADH suppressed: intake exceeds excretion',
    body: 'The kidney is producing maximally dilute urine. Water intake is outrunning the capacity to excrete it.',
    list: [
      'Primary polydipsia (very high water intake)',
      'Low solute intake ("tea and toast", beer potomania)',
    ],
  },
  {
    id: 'low-eabv',
    title: 'Low effective arterial blood volume',
    body: 'ADH is acting and the kidney is retaining sodium. The ADH is a response to a real volume signal, so this is not SIAD.',
    list: [
      'Fluid loss: vomiting, diarrhoea, third spacing',
      'Heart failure, cirrhosis, nephrotic syndrome (underfilled arteries)',
    ],
  },
  {
    id: 'diuretic',
    title: 'Diuretic: urine sodium cannot be interpreted',
    body: 'The diuretic raises urine sodium regardless of volume status. Fractional uric acid excretion (FEUA) helps: 12% or more favours SIAD. Thiazides are a leading cause of drug-induced hyponatraemia.',
    tone: 'warn',
  },
  {
    id: 'renal',
    title: 'Kidney disease',
    body: 'Diseased kidneys may be unable to retain sodium or dilute urine normally, so the usual thresholds are less reliable. Interpret with the clinical picture.',
    tone: 'warn',
  },
  {
    id: 'siad-pending',
    title: 'Pattern of SIAD, not yet a diagnosis',
    body: 'Hypotonic, concentrated urine, high urine sodium, euvolaemic and no diuretic. SIAD can only be named once thyroid and adrenal insufficiency are excluded.',
    tone: 'warn',
  },
  {
    id: 'adrenal',
    title: 'Adrenal insufficiency',
    body: 'Cortisol deficiency increases ADH release and can mimic SIAD exactly. It is treatable, and missing it is dangerous. This is why the exclusion comes before the SIAD label.',
    tone: 'alert',
  },
  {
    id: 'siad',
    title: 'Syndrome of inappropriate antidiuresis (SIAD)',
    body: 'All essential criteria are met. Look for a cause: drugs (SSRIs, carbamazepine), malignancy, lung or brain disease, pain, nausea or surgery. Low urea, low uric acid and FEUA of 12% or more support the diagnosis.',
  },
];

const CASES: FlowCase[] = [
  {
    label: 'The case: on sertraline',
    summary:
      'Sodium 121, serum osmolality 254, urine osmolality 430, urine sodium 64, euvolaemic, no diuretic; thyroid and adrenal results pending.',
    picks: [
      'Yes, below 275',
      'Above 100 mmol/kg',
      'Above 30 mmol/L',
      'Neither, and clinically euvolaemic',
      'Not back yet',
    ],
  },
  {
    label: 'Cirrhosis',
    summary: 'Sodium 127, serum osmolality 263, urine osmolality 480, urine sodium 9.',
    picks: ['Yes, below 275', 'Above 100 mmol/kg', '30 mmol/L or less'],
  },
  {
    label: 'Tea and toast',
    summary: 'Sodium 124, serum osmolality 258, urine osmolality 70, poor diet for weeks.',
    picks: ['Yes, below 275', '100 mmol/kg or less'],
  },
  {
    label: 'Hyperglycaemia',
    summary: 'Sodium 126, glucose 38 mmol/L, serum osmolality 304.',
    picks: ['No, 275 or higher', 'High glucose (or mannitol)'],
  },
];

export function ThreeQuestions() {
  return (
    <DecisionFlow
      title="A low sodium is worked up in order: tonicity, then paired urine osmolality, then paired urine sodium"
      keyText="Answer each question, or load a worked example. Every urine result must come from a sample collected with the blood."
      note="Based on the European clinical practice guideline algorithm. A guide to likely causes, not a diagnosis."
      steps={STEPS}
      outcomes={OUTCOMES}
      start="tonicity"
      cases={CASES}
    />
  );
}
