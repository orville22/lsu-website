/*
 * Registry of lesson illustrations and interactives.
 * A lesson embeds one with an `interactive` block (Markdown: @interactive(key "Caption")).
 * Add a component here and its key in src/lib/interactive-keys.ts.
 */
import type { ComponentType } from 'react';
import type { InteractiveKey } from '@/lib/interactive-keys';
import { InlineText } from '../rich-text';
import { ConcentrationBeaker } from './c1-1/concentration-beaker';
import { Compartments } from './c1-1/compartments';
import { TwoSystems } from './c1-1/two-systems';
import { AdhSwitch } from './c1-1/adh-switch';
import { JgTriggers } from './c1-1/jg-triggers';
import { RaasCascade } from './c1-1/raas-cascade';
import { NormalPhysiology } from './c1-1/normal-physiology';
import { HeartFailure } from './c1-1/heart-failure';
import { SpotUrine } from './c1-1/spot-urine';
import { CellTonicity } from './c1-2/cell-tonicity';
import { GapBuilder } from './c1-2/gap-builder';
import { GapTimeCourse } from './c1-2/gap-time-course';
import { AdhWater } from './c1-1/adh-water';
import { NephronAdh } from './c1-1/nephron-adh';
import { WaterFollowsSodium } from './c1-1/water-follows-sodium';
import { PlasmaLitre } from './c1-2/plasma-litre';
import { CellVolume } from './c1-1/cell-volume';
import { UnderfilledArteries } from './c1-1/underfilled-arteries';
import { FreezingCurve } from './c1-2/freezing-curve';
import { BrainAdaptation } from './c1-3/brain-adaptation';
import { ThreeQuestions } from './c1-3/three-questions';
import { GlucoseCorrection } from './c1-3/glucose-correction';
import { SoluteLimit } from './c1-3/solute-limit';
import { CorrectionTracker } from './c1-3/correction-tracker';
import { WaterFraction } from './c1-4/water-fraction';
import { DilutionSteps } from './c1-4/dilution-steps';
import { GapCheck } from './c1-4/gap-check';
import { Ultracentrifuge } from './c1-4/ultracentrifuge';
import { ThirstDefence } from './c1-5/thirst-defence';
import { PolyuriaCompare } from './c1-5/polyuria-compare';
import { HyperWorkup } from './c1-5/hyper-workup';
import { CopeptinTests } from './c1-5/copeptin-tests';
import { DeprivationTest } from './c1-5/deprivation-test';
import { ConcentrationAmount } from './c1-6/concentration-amount';
import { FeCalculator } from './c1-6/fe-calculator';
import { SgOsmolality } from './c1-6/sg-osmolality';
import { WhichUrineTest } from './c1-6/which-urine-test';
import { HilSpectra } from './l1-4/hil-spectra';
import { HaemolysisRelease } from './l1-4/haemolysis-release';
import { HaemolysisOrigin } from './l1-4/haemolysis-origin';
import { QcLevels } from './q4-1/qc-levels';
import { Commutability } from './q4-1/commutability';
import { TargetBuilder } from './q4-2/target-builder';
import { OwnVsManufacturer } from './q4-2/own-vs-manufacturer';
import { LjPatterns } from './q4-3/lj-patterns';
import { ErrorTypes } from './q4-3/error-types';
import { RuleChecker } from './q4-4/rule-checker';
import { MultiruleFlow } from './q4-4/multirule-flow';
import { SigmaCalculator } from './q4-5/sigma-calculator';
import { CriticalError } from './q4-5/critical-error';
import { RunSize } from './q4-6/run-size';
import { BracketedQc } from './q4-6/bracketed-qc';
import { MovingAverage } from './q4-7/moving-average';
import { BlockTradeoff } from './q4-7/block-tradeoff';
import { MultiAnalyser } from './q4-8/multi-analyser';
import { PatientComparison } from './q4-8/patient-comparison';

export const interactives: Record<InteractiveKey, ComponentType> = {
  'c1-1-concentration': ConcentrationBeaker,
  'c1-1-compartments': Compartments,
  'c1-1-two-systems': TwoSystems,
  'c1-1-adh-switch': () => <AdhSwitch />,
  'c1-1-adh-switch-patient': () => <AdhSwitch variant="patient" />,
  'c1-1-jg-triggers': JgTriggers,
  'c1-1-raas-cascade': RaasCascade,
  'c1-1-normal-physiology': NormalPhysiology,
  'c1-1-heart-failure': HeartFailure,
  'c1-1-spot-urine': SpotUrine,
  'c1-2-cell-tonicity': CellTonicity,
  'c1-2-gap-builder': GapBuilder,
  'c1-2-gap-time-course': GapTimeCourse,
  'c1-1-nephron-adh': NephronAdh,
  'c1-1-adh-water': AdhWater,
  'c1-1-water-follows-sodium': WaterFollowsSodium,
  'c1-2-plasma-litre': PlasmaLitre,
  'c1-1-cell-volume': CellVolume,
  'c1-1-underfilled-arteries': UnderfilledArteries,
  'c1-2-freezing-curve': FreezingCurve,
  'c1-3-brain-adaptation': BrainAdaptation,
  'c1-3-three-questions': ThreeQuestions,
  'c1-3-glucose-correction': GlucoseCorrection,
  'c1-3-solute-limit': SoluteLimit,
  'c1-3-correction-tracker': CorrectionTracker,
  'c1-4-water-fraction': WaterFraction,
  'c1-4-dilution-steps': DilutionSteps,
  'c1-4-gap-check': GapCheck,
  'c1-4-ultracentrifuge': Ultracentrifuge,
  'c1-5-thirst-defence': ThirstDefence,
  'c1-5-polyuria-compare': PolyuriaCompare,
  'c1-5-hyper-workup': HyperWorkup,
  'c1-5-copeptin-tests': CopeptinTests,
  'c1-5-deprivation-test': DeprivationTest,
  'c1-6-concentration-amount': ConcentrationAmount,
  'c1-6-fe-calculator': FeCalculator,
  'c1-6-sg-osmolality': SgOsmolality,
  'c1-6-which-urine-test': WhichUrineTest,
  'l1-4-hil-spectra': HilSpectra,
  'l1-4-haemolysis-release': HaemolysisRelease,
  'l1-4-haemolysis-origin': HaemolysisOrigin,
  'q4-1-qc-levels': QcLevels,
  'q4-1-commutability': Commutability,
  'q4-2-target-builder': TargetBuilder,
  'q4-2-own-vs-manufacturer': OwnVsManufacturer,
  'q4-3-lj-patterns': LjPatterns,
  'q4-3-error-types': ErrorTypes,
  'q4-4-rule-checker': RuleChecker,
  'q4-4-multirule-flow': MultiruleFlow,
  'q4-5-sigma-calculator': SigmaCalculator,
  'q4-5-critical-error': CriticalError,
  'q4-6-run-size': RunSize,
  'q4-6-bracketed-qc': BracketedQc,
  'q4-7-moving-average': MovingAverage,
  'q4-7-block-tradeoff': BlockTradeoff,
  'q4-8-multi-analyser': MultiAnalyser,
  'q4-8-patient-comparison': PatientComparison,
};

export function Interactive({ name, caption }: { name: InteractiveKey; caption?: string }) {
  const Component = interactives[name];
  return (
    <figure className="ix-figure">
      <Component />
      {caption && (
        <figcaption>
          <InlineText text={caption} />
        </figcaption>
      )}
    </figure>
  );
}
