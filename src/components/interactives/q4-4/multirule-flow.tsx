'use client';
/*
 * Q4.4 interactive: the Westgard multirule decision sequence (Westgard 1981).
 * A 1-2s warning triggers inspection with 1-3s, 2-2s, R-4s, 4-1s and 10x.
 */
import { DecisionFlow, type FlowCase, type FlowOutcome, type FlowStep } from '../shared/flow';

export const STEPS: FlowStep[] = [
  {
    id: 'w',
    short: '1-2s',
    q: 'Is any control result beyond ±2 SD?',
    options: [
      { label: 'No', to: 'accept' },
      { label: 'Yes', to: '13s' },
    ],
  },
  {
    id: '13s',
    short: '1-3s',
    q: 'Is any control result beyond ±3 SD?',
    options: [
      { label: 'Yes', to: 'rej-random' },
      { label: 'No', to: '22s' },
    ],
  },
  {
    id: '22s',
    short: '2-2s',
    q: 'Are two consecutive results beyond the same 2 SD limit?',
    help: 'Both levels in this run, or the same level in this run and the previous one.',
    options: [
      { label: 'Yes', to: 'rej-sys' },
      { label: 'No', to: 'r4s' },
    ],
  },
  {
    id: 'r4s',
    short: 'R-4s',
    q: 'In this run, is one level above +2 SD and the other below −2 SD?',
    options: [
      { label: 'Yes', to: 'rej-random' },
      { label: 'No', to: '41s' },
    ],
  },
  {
    id: '41s',
    short: '4-1s',
    q: 'Are the last four results all beyond the same 1 SD limit?',
    options: [
      { label: 'Yes', to: 'rej-sys' },
      { label: 'No', to: '10x' },
    ],
  },
  {
    id: '10x',
    short: '10x',
    q: 'Are the last ten results all on the same side of the mean?',
    options: [
      { label: 'Yes', to: 'rej-sys' },
      { label: 'No', to: 'accept-warn' },
    ],
  },
];

export const OUTCOMES: FlowOutcome[] = [
  {
    id: 'accept',
    title: 'Accept the run',
    body: 'All results within 2 SD. Report patient results.',
    tone: 'good',
  },
  {
    id: 'accept-warn',
    title: 'Accept the run',
    body: 'The 2 SD warning was not confirmed by any other rule. Report patient results and watch the next runs.',
    tone: 'good',
  },
  {
    id: 'rej-random',
    title: 'Reject: random error',
    body: 'Hold patient results. Look for causes of imprecision: bubbles, clots in the probe, pipetting faults, temperature instability, or a mishandled control.',
    tone: 'alert',
  },
  {
    id: 'rej-sys',
    title: 'Reject: systematic error',
    body: 'Hold patient results. Look for what changed: calibration, reagent lot or bottle, control lot or handling, maintenance. Assess patient results since the last accepted run.',
    tone: 'alert',
  },
];

const CASES: FlowCase[] = [
  {
    label: '+2.4 SD on level 1 only',
    summary: 'Level 1 +2.4 SD, level 2 +0.3 SD; previous run normal.',
    picks: ['Yes', 'No', 'No', 'No', 'No', 'No'],
  },
  {
    label: 'Both levels above +2 SD',
    summary: 'Level 1 +2.3 SD, level 2 +2.5 SD.',
    picks: ['Yes', 'No', 'Yes'],
  },
];

export function MultiruleFlow() {
  return (
    <DecisionFlow
      title="In the classic multirule sequence, a 2 SD warning leads to checks that separate random from systematic error"
      keyText="Answer each question for the latest run, or load an example."
      note="After Westgard et al., 1981. Many laboratories now choose rules by sigma metric instead of using the full set (Q4.5)."
      steps={STEPS}
      outcomes={OUTCOMES}
      start="w"
      cases={CASES}
    />
  );
}
