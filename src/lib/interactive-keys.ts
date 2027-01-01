/**
 * Keys of the lesson illustrations and interactives that a lesson block can embed.
 * Kept free of React so validation and the Markdown importer can use it.
 * The components live in src/components/interactives (see index.tsx there).
 */
export const interactiveKeys = [
  'c1-1-concentration',
  'c1-1-compartments',
  'c1-1-two-systems',
  'c1-1-adh-switch',
  'c1-1-adh-switch-patient',
  'c1-1-jg-triggers',
  'c1-1-raas-cascade',
  'c1-1-normal-physiology',
  'c1-1-heart-failure',
  'c1-1-spot-urine',
  'c1-2-cell-tonicity',
  'c1-2-gap-builder',
  'c1-2-gap-time-course',
  'c1-1-nephron-adh',
  'c1-1-adh-water',
  'c1-1-water-follows-sodium',
  'c1-2-plasma-litre',
  'c1-1-cell-volume',
  'c1-1-underfilled-arteries',
  'c1-2-freezing-curve',
  'c1-3-brain-adaptation',
  'c1-3-three-questions',
  'c1-3-glucose-correction',
  'c1-3-solute-limit',
  'c1-3-correction-tracker',
  'c1-4-water-fraction',
  'c1-4-dilution-steps',
  'c1-4-gap-check',
  'c1-4-ultracentrifuge',
  'c1-5-thirst-defence',
  'c1-5-polyuria-compare',
  'c1-5-hyper-workup',
  'c1-5-copeptin-tests',
  'c1-5-deprivation-test',
  'c1-6-concentration-amount',
  'c1-6-fe-calculator',
  'c1-6-sg-osmolality',
  'c1-6-which-urine-test',
  'l1-4-hil-spectra',
  'l1-4-haemolysis-release',
  'l1-4-haemolysis-origin',
  'q4-1-qc-levels',
  'q4-1-commutability',
  'q4-2-target-builder',
  'q4-2-own-vs-manufacturer',
  'q4-3-lj-patterns',
  'q4-3-error-types',
  'q4-4-rule-checker',
  'q4-4-multirule-flow',
  'q4-5-sigma-calculator',
  'q4-5-critical-error',
  'q4-6-run-size',
  'q4-6-bracketed-qc',
] as const;

export type InteractiveKey = (typeof interactiveKeys)[number];

export function isInteractiveKey(k: string): k is InteractiveKey {
  return (interactiveKeys as readonly string[]).includes(k);
}
