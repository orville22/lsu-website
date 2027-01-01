---
title: "Risk-Based QC Frequency"
slug: q4-6-risk-based-qc-frequency
category: quality-control
subtopic: Internal quality control
difficulty: intermediate
length: full
readingMinutes: 11
description: Why QC frequency should be set by patient risk rather than by the clock, how run size and the power of the QC procedure determine how many results are affected by an undetected error, and how bracketed QC limits harm.
upcoming: no
---

# Risk-Based QC Frequency

## Learning objectives

- Explain why QC frequency is better expressed as patient samples between QC events than as time.
- Describe how run size and the probability of error detection determine the number of patient results affected by an error.
- Explain bracketed QC and its trade-off between risk and turnaround time.
- Identify events after which QC should be run regardless of schedule.
- Outline how sigma, test volume and clinical impact combine in a QC frequency decision.

## The core concepts

### 1. Frequency is about patients, not the clock

Many laboratories run QC at set times, once a shift or once a day. But an analyser running 50 samples between QC events and one running 1000 carry very different risks, even if both run QC at the same times.

When QC fails, every result since the last accepted QC is in question, because the error could have started at any point in that interval [1]. So the relevant measure of QC frequency is the number of patient samples between QC events, the **run size**, and the question is how many patient results could be reported with an error before it is detected [2].

@interactive(q4-6-bracketed-qc "Q4.6 visual · bracketed QC and look-back")

Step through to "Look back". The size of the red-shaded interval, not the time on the clock, decides how many results must be reviewed.

> **Key idea**
> QC frequency should be expressed as patient samples between QC events. The larger the interval, the more patient results can be affected before an error is caught.

### 2. Two levers: frequency and detection

Parvin showed that the probability of rejecting a run does not change with QC frequency, so a different measure is needed: the expected number of unacceptable patient results reported while an error goes undetected [2]. That number depends on two things:

- **Run size:** how many patient samples are tested between QC events.
- **Probability of error detection (Ped):** how likely each QC event is to detect the error, which depends on the rules, the number of controls and the method's sigma (Q4.5).

If an error starts at a random point, about half a run passes before the next QC event. If that QC event misses it, another full run passes, and so on.

@interactive(q4-6-run-size "Q4.6 interactive · run size, QC power and patient results affected [2]")

Set the run size to 200 and compare the three QC procedures. With weak QC, about 900 results are reported with the error; with powerful QC, about 120.

One way to picture it: QC events are checkpoints on a road. How far apart they are sets how far a fault can travel before the next checkpoint; how good the inspection is sets whether the fault is stopped there or waved through to the next.

> **Go deeper · where the checkpoint analogy breaks**
> Not every result produced during an error is unacceptable. Whether a result exceeds the allowable error depends on the size of the error and the patient's value, so a small error may affect few results while a large one affects nearly all. Parvin's model counts the expected number of results whose error exceeds TEa, and the worst case occurs at a particular error size, not the largest [2].

> **Key idea**
> The number of patient results affected by an undetected error depends on both run size and the power of the QC procedure. Strong QC on a high-sigma method supports larger runs; weak QC needs smaller runs.

### 3. Bracketed QC

In **bracketed** operation, patient results are held until the QC event after them passes. If that QC fails, the results are never released. The cost is turnaround time: results wait for the next QC. In **continuous** operation, results are released as they are produced, and an error is dealt with by look-back and correction of results already reported [1].

Many laboratories combine the two: continuous release for high-sigma tests with small runs, and bracketing for tests where an erroneous result could cause serious harm or where sigma is low.

### 4. Events that trigger QC

Whatever the schedule, QC should also be run after events that can change performance [1]:

- Calibration or recalibration
- A new reagent lot or calibrator lot
- Major maintenance or repair
- Software updates
- Unexpected patterns in patient results

Table: Factors in setting QC frequency

| Factor | Effect on frequency |
| --- | --- |
| High sigma | Larger run size acceptable |
| Low sigma | Smaller run size, more controls per event |
| High test volume | More samples per hour; QC events by sample count |
| Serious clinical impact of an error | Smaller runs or bracketing |
| Known instability (reagent stability on the analyser, calibration drift) | QC aligned with the weak point |

## The case

*Illustrative case; not a real patient.*

A laboratory runs troponin QC at 07:00 and 19:00. Overnight, the emergency department volume doubles the number of troponin tests between QC events. At 19:00, QC fails with a 2-2s rule. The cause is found to be a reagent pack that was loaded at 09:00. Between 07:00 and 19:00, 420 troponin results were released.

## Supporting concepts

### In the lab

Table: Designing QC frequency

| Step | What to do | Watch out for |
| --- | --- | --- |
| Measure volume | Count patient samples between QC events | Setting frequency by the clock alone |
| Use sigma | Match run size and controls to sigma (Q4.5) | One schedule for every test |
| Consider harm | Shorter runs or bracketing for high-impact tests | Treating all tests as equal risk |
| Add event-driven QC | After calibration, lot changes, maintenance [1] | Skipping QC after a reagent pack change |
| Plan look-back | Define how to review results since the last good QC [1] | Look-back that stops at the last failed run |

> **Pre-analytical trap · the reagent pack loaded mid-run**
> On many analysers a new reagent pack is loaded automatically or by any operator during the day. If QC is not run after the change, a faulty pack affects every result until the next scheduled QC. Link QC to reagent pack changes for tests where the pack is a known source of error.

## Cracking the case

**How many results are in question?** All 420 troponin results since the last accepted QC at 07:00 are in question [1]. The reagent pack was loaded at 09:00, which narrows the likely window, but only re-testing can confirm which results were affected.

**Why did the schedule fail?** QC frequency was set by time. When volume rose, the run size rose with it, and so did the number of results exposed to an error [2]. Troponin results guide urgent decisions about chest pain, so an error has serious potential consequences.

**What should change?** Set troponin QC by sample count rather than time, add QC after every reagent pack change, and consider bracketing or smaller runs during high-volume periods. The look-back and re-testing of the 420 results follows the QC breach process (Q7).

> **The principle to take with you**
> Set QC frequency by patient risk: how many results are exposed between QC events, how likely QC is to catch an error, and how much harm an error could cause. Add QC after any event that can change performance.

## Key takeaways

- Express QC frequency as patient samples between QC events (run size), not time.
- When QC fails, all results since the last accepted QC are in question.
- Expected results affected by an undetected error depend on run size and the power of QC.
- Bracketed QC holds results until the next QC passes, at a cost in turnaround time.
- Run QC after calibration, lot changes, major maintenance and software updates.
- High-sigma tests tolerate larger runs; low-sigma and high-impact tests need smaller ones.

## Try it

**Q1 · short answer.** Two laboratories both run QC twice a day. Why might their risk differ?

*Model answer:* The number of **patient samples between QC events** may differ greatly. More samples per interval means more results exposed to an undetected error [2].

**Q2 · calculation.** Using the teaching model E = run ÷ 2 + run × (1 − Ped) ÷ Ped, estimate the expected results affected for a run of 100 with Ped 0.5.

*Model answer:* 100 ÷ 2 + 100 × 0.5 ÷ 0.5 = 50 + 100 = **150 results**.

**Q3 · multiple choice.** Which event should always trigger a QC run?

- A. A change of operator
- B. A new reagent lot
- C. A new patient batch
- D. The start of a lunch break

*Answer:* B. **New reagent or calibrator lots**, calibration and major maintenance can change performance and should be followed by QC [1].

**Q4 · short answer.** Give one advantage and one disadvantage of bracketed QC.

*Model answer:* Advantage: **results from a failed interval are never released**. Disadvantage: **longer turnaround**, since results wait for the next QC event [1].

## References

1. Clinical and Laboratory Standards Institute. Statistical quality control for quantitative measurement procedures: principles and definitions. 4th ed. CLSI guideline C24. Wayne (PA): CLSI; 2016. Available from: https://clsi.org/shop/standards/c24/
2. Parvin CA. Assessing the impact of the frequency of quality control testing on the quality of reported patient results. Clin Chem. 2008;54(12):2049–54. PMID: 18927244
