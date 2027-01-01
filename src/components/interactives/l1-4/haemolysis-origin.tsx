'use client';
/*
 * L1.4 interactive: in vitro or in vivo haemolysis? Most haemolysed samples
 * are haemolysed during collection or handling; in vivo haemolysis is a
 * clinical finding, not a sample fault (Lippi 2018).
 */
import { DecisionFlow, type FlowCase, type FlowOutcome, type FlowStep } from '../shared/flow';

export const STEPS: FlowStep[] = [
  {
    id: 'repeat',
    short: 'Repeat sample',
    q: 'Is a carefully collected repeat sample also haemolysed?',
    help: 'A clean venepuncture, no small-gauge cannula, gentle inversion and prompt separation.',
    options: [
      { label: 'No, the repeat is clear', to: 'invitro' },
      { label: 'Yes, still haemolysed', to: 'markers' },
      { label: 'No repeat available yet', to: 'pattern' },
    ],
  },
  {
    id: 'markers',
    short: 'Markers of haemolysis',
    q: 'Do the patient’s other results show red cell destruction?',
    help: 'Low or absent haptoglobin, raised unconjugated bilirubin and LD, reticulocytosis, fragments or spherocytes on the film.',
    options: [
      { label: 'Yes', to: 'invivo' },
      { label: 'No', to: 'collection' },
    ],
  },
  {
    id: 'pattern',
    short: 'Sample and setting',
    q: 'What does the request tell you?',
    options: [
      {
        label:
          'Collected through an intravenous cannula, or transported by pneumatic tube, or delayed',
        to: 'invitro',
      },
      {
        label: 'Known haemolytic disease, mechanical valve, or every recent sample haemolysed',
        to: 'markers',
      },
    ],
  },
];

export const OUTCOMES: FlowOutcome[] = [
  {
    id: 'invitro',
    title: 'In vitro haemolysis',
    body: 'The red cells were damaged after leaving the vein. Act on the H-index for each analyte, and request a recollection where results are suppressed.',
    list: [
      'Record the likely cause (cannula, small needle, tube, delay) for feedback to collectors',
    ],
    tone: 'warn',
  },
  {
    id: 'invivo',
    title: 'In vivo haemolysis',
    body: 'The free haemoglobin is in the patient’s blood, and a recollection will look the same. Haemolysis is the clinical finding: report it, and interpret potassium and LD knowing they reflect the patient.',
    list: [
      'Analytical (spectral) interference still applies: methods affected by haemoglobin absorbance remain unreliable',
    ],
    tone: 'alert',
  },
  {
    id: 'collection',
    title: 'Probably a collection problem',
    body: 'Persistent haemolysis without markers of red cell destruction points to a collection or handling problem that was repeated. Review how and where the samples are being taken.',
    tone: 'warn',
  },
];

const CASES: FlowCase[] = [
  {
    label: 'The case: ED cannula sample',
    summary: 'Potassium 6.8 mmol/L, H-index 250; collected from a new cannula.',
    picks: [
      'No repeat available yet',
      'Collected through an intravenous cannula, or transported by pneumatic tube, or delayed',
    ],
  },
  {
    label: 'Mechanical heart valve',
    summary: 'Every sample for a week haemolysed; haptoglobin undetectable.',
    picks: ['Yes, still haemolysed', 'Yes'],
  },
];

export function HaemolysisOrigin() {
  return (
    <DecisionFlow
      title="Most haemolysis happens after the blood leaves the vein; in vivo haemolysis is a finding to report, not a sample to reject"
      keyText="Answer each question, or load an example."
      note="A guide for the laboratory response; diagnosis of haemolytic disease is clinical."
      steps={STEPS}
      outcomes={OUTCOMES}
      start="repeat"
      cases={CASES}
    />
  );
}
