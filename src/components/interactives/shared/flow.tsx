'use client';
/*
 * Shared decision-path walker. A reader answers one question at a time; each
 * answer is kept as a numbered card (with "Change" to step back) and the path
 * ends in an outcome card. Optional worked cases fill the answers in one go.
 * Plain HTML, so it wraps on phones without a second layout.
 */
import { useState, type ReactNode } from 'react';
import { Frame } from '../kit';

export type FlowOption = {
  label: string;
  /** Id of the next step or of an outcome. */
  to: string;
};
export type FlowStep = {
  id: string;
  q: string;
  /** Short label for the answered card, e.g. "Plasma tonicity". */
  short?: string;
  help?: string;
  options: FlowOption[];
};
export type FlowOutcome = {
  id: string;
  title: string;
  body: string;
  list?: string[];
  tone?: 'good' | 'warn' | 'alert';
};
export type FlowCase = {
  label: string;
  summary: string;
  /** Option labels, in order, from the start step. */
  picks: string[];
};

/** Walk the picks from the start step; returns the visited steps and where it ended. */
export function walk(
  steps: FlowStep[],
  start: string,
  picks: number[],
): { path: { step: FlowStep; pick: number }[]; at: string } {
  const byId = new Map(steps.map((s) => [s.id, s]));
  const path: { step: FlowStep; pick: number }[] = [];
  let at = start;
  for (const p of picks) {
    const step = byId.get(at);
    if (!step || !step.options[p]) break;
    path.push({ step, pick: p });
    at = step.options[p].to;
  }
  return { path, at };
}

/** Turn a case's option labels into option indices. */
export function casePicks(steps: FlowStep[], start: string, labels: string[]) {
  const byId = new Map(steps.map((s) => [s.id, s]));
  const picks: number[] = [];
  let at = start;
  for (const l of labels) {
    const step = byId.get(at);
    if (!step) break;
    const i = step.options.findIndex((o) => o.label === l);
    if (i < 0) break;
    picks.push(i);
    at = step.options[i].to;
  }
  return picks;
}

export function DecisionFlow({
  title,
  keyText,
  note,
  steps,
  outcomes,
  start,
  cases = [],
  extra,
}: {
  title: string;
  keyText?: ReactNode;
  note?: ReactNode;
  steps: FlowStep[];
  outcomes: FlowOutcome[];
  start: string;
  cases?: FlowCase[];
  extra?: ReactNode;
}) {
  const [picks, setPicks] = useState<number[]>([]);
  const [caseIdx, setCaseIdx] = useState<number | null>(null);
  const { path, at } = walk(steps, start, picks);
  const step = steps.find((s) => s.id === at);
  const outcome = outcomes.find((o) => o.id === at);
  const active = caseIdx !== null ? cases[caseIdx] : null;
  return (
    <Frame title={title} keyText={keyText} note={note}>
      {cases.length > 0 && (
        <div className="ix-choices" role="group" aria-label="Worked examples">
          {cases.map((c, i) => (
            <button
              key={c.label}
              type="button"
              className="ix-choice"
              aria-pressed={caseIdx === i}
              onClick={() => {
                setCaseIdx(i);
                setPicks(casePicks(steps, start, c.picks));
              }}
            >
              {c.label}
            </button>
          ))}
          <button
            type="button"
            className="ix-choice"
            aria-pressed={caseIdx === null && picks.length === 0}
            onClick={() => {
              setCaseIdx(null);
              setPicks([]);
            }}
          >
            Start again
          </button>
        </div>
      )}
      {active && <p className="ix-case">{active.summary}</p>}
      {path.length > 0 && (
        <ol className="ix-path" aria-label="Answers so far">
          {path.map(({ step: s, pick }, i) => (
            <li key={s.id} className="ix-path-step">
              <span className="ix-path-n" aria-hidden="true">
                {i + 1}
              </span>
              <span>
                <span className="ix-path-q">{s.short ?? s.q}</span>
                <br />
                <span className="ix-path-a">{s.options[pick].label}</span>
              </span>
              <button
                type="button"
                className="ix-path-undo"
                onClick={() => {
                  setCaseIdx(null);
                  setPicks(picks.slice(0, i));
                }}
              >
                Change
              </button>
            </li>
          ))}
        </ol>
      )}
      <div aria-live="polite">
        {step && (
          <div className="ix-ask">
            <p className="ix-ask-q">
              {path.length + 1}. {step.q}
            </p>
            {step.help && <p className="ix-sub">{step.help}</p>}
            <div className="ix-choices" role="group" aria-label={step.q}>
              {step.options.map((o, i) => (
                <button
                  key={o.label}
                  type="button"
                  className="ix-choice"
                  onClick={() => {
                    setCaseIdx(null);
                    setPicks([...picks, i]);
                  }}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}
        {outcome && (
          <div
            className={`ix-outcome${outcome.tone === 'warn' ? ' ix-outcome-warn' : outcome.tone === 'alert' ? ' ix-outcome-alert' : ''}`}
          >
            <p className="ix-outcome-title">{outcome.title}</p>
            <p>{outcome.body}</p>
            {outcome.list && (
              <ul>
                {outcome.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      {extra}
    </Frame>
  );
}
