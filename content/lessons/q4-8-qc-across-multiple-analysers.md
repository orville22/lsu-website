---
title: "QC Across Multiple Analysers"
slug: q4-8-qc-across-multiple-analysers
category: quality-control
subtopic: Internal quality control
difficulty: advanced
length: full
readingMinutes: 11
description: Why analysers that each pass their own QC can still disagree, how common QC targets and patient comparisons reveal between-analyser bias, and how to keep results comparable across a laboratory or network.
upcoming: no
---

# QC Across Multiple Analysers

## Learning objectives

- Explain why analysers that each pass QC can still give different results for the same patient.
- Compare individual QC targets with a common target across analysers.
- Describe how split patient samples are used to verify comparability between analysers.
- Set acceptance limits for between-analyser differences based on analytical performance specifications.
- Outline a plan for maintaining comparability across a laboratory or network.

## The core concepts

### 1. Each analyser in control, results not comparable

Many laboratories run two or more analysers for the same test, and networks may run many across sites. A patient may be tested on any of them, and results are compared over time as if they came from one method. That assumption holds only if the analysers agree.

Conventional QC does not check this. Each analyser's QC chart uses its own mean and SD (Q4.2), so it shows whether that analyser is stable relative to itself. An analyser that reads 3% higher than its neighbour, consistently, has a stable chart. Both pass every rule; a patient who moves between them appears to change.

@interactive(q4-8-multi-analyser "Q4.8 interactive · individual QC means versus a common target")

Switch to "Common target for both". The bias that was invisible on each analyser's own chart appears as analyser B running high on almost every run.

> **Key idea**
> QC against each analyser's own mean shows stability, not agreement. Agreement between analysers must be checked directly.

### 2. Common targets for QC

One way to bring comparability into daily QC is to evaluate all analysers of the same method against a common QC target, often the mean of the analysers when they were shown to agree, with a shared or pooled SD. A consistent offset on one analyser then appears as a shift on its chart.

Common targets work only when the analysers use the same method, reagent and QC lot, so that the QC material behaves the same way on each. Where methods differ, QC material may not be commutable between them (Q4.1), and a QC difference may not reflect a patient difference.

### 3. Patient samples are the test of comparability

The definitive check is to measure the same patient samples on each analyser. CLSI guidance sets out how to verify comparability of patient results between instruments within one health care system, using patient samples and acceptance criteria defined in advance [1].

A comparison uses samples across the measuring range, including near decision limits, and plots the difference between analysers against concentration. A constant difference indicates a constant bias; a difference that grows with concentration indicates a proportional bias that QC at one level may miss.

@interactive(q4-8-patient-comparison "Q4.8 interactive · comparing analysers with split patient samples [1]")

Select "Bias at high concentrations". The two analysers agree at low concentrations, where a low-level QC would be, and diverge above.

One way to picture it: checking that several clocks in a building show the same time. Each clock may keep perfect time relative to itself; only by reading them side by side do you see that one is five minutes fast.

> **Go deeper · where the clock analogy breaks**
> Clocks have one true time to agree on; analysers have a measuring range, and agreement can differ along it. A comparison at a single concentration, or with QC material alone, can miss concentration-dependent bias or matrix effects. Patient samples spread across the range, including decision limits, are needed, and the comparison should be repeated after recalibration, lot changes and major maintenance [1].

> **Key idea**
> Split patient samples across the range, judged against predefined limits, verify that analysers give comparable results. QC material alone cannot.

### 4. Setting acceptance limits

The acceptable difference between analysers should come from the laboratory's analytical performance specifications, at the concentrations that matter clinically [1]. For analytes where patients are monitored closely over time, the limit should be small relative to the change that would alter management.

Table: Maintaining comparability across analysers

| Activity | Purpose |
| --- | --- |
| Same method, reagent and QC lot where possible | Removes sources of difference |
| Common QC targets for identical systems | Makes between-analyser offsets visible daily |
| Periodic split-sample comparison | Verifies patient comparability across the range [1] |
| Comparison after recalibration, lot change, maintenance | Catches differences introduced by events |
| PBRTQC on each analyser | Detects drift between QC events (Q4.7) |
| Review of EQA results by analyser | Independent check of each against peers |

## The case

*Illustrative case; not a real patient.*

A laboratory runs two identical chemistry analysers for creatinine, each with its own QC means. Both pass QC daily. A renal physician reports that several patients' creatinine results alternate between about 160 and 170 µmol/L on consecutive days with no clinical change. The laboratory's acceptance limit for between-analyser difference for creatinine is 4%.

## Supporting concepts

### In the lab

Table: Multi-analyser QC in practice

| Step | What to do | Watch out for |
| --- | --- | --- |
| Inventory | List analysers, methods and lots for each test | Assuming identical systems are identical |
| QC design | Common targets where systems match | Common targets across different methods |
| Comparisons | Split patient samples across the range, scheduled and after events [1] | Comparing at one concentration only |
| Limits | Predefined, from performance specifications [1] | Limits chosen after seeing the data |
| Act | Investigate and correct; recalibrate if needed | Re-targeting QC to hide a real difference |

> **Pre-analytical trap · the split that isn't**
> A "split" sample run on two analysers hours apart, or after one aliquot has been left uncapped, can show a difference caused by the sample rather than the analysers. Split and measure samples together, under the same conditions, for a fair comparison.

## Cracking the case

**Why did QC not detect this?** Each analyser's QC was judged against its own mean, so a consistent offset between them was invisible (concept 1).

**How large is the difference?** 160 versus 170 µmol/L is about 6%, above the 4% limit. A split-sample comparison of patient samples across the range, including near common decision points, would quantify it and show whether it is constant or concentration-dependent [1].

**What should change?** Investigate and correct the source of the difference, for example by recalibrating the analyser that differs from the peer group in EQA. Then adopt a common QC target for the two identical analysers, schedule periodic split-sample comparisons, and repeat them after recalibrations and lot changes.

> **The principle to take with you**
> Stable is not the same as comparable. When a laboratory runs more than one analyser, check agreement directly with patient samples against predefined limits, and design daily QC so that offsets between analysers become visible.

## Key takeaways

- Analysers that each pass QC against their own means can still disagree.
- Common QC targets for identical systems make between-analyser offsets visible.
- Split patient samples across the measuring range verify comparability; QC material alone cannot.
- Acceptance limits should come from analytical performance specifications, defined in advance.
- Repeat comparisons after recalibration, lot changes and major maintenance.
- Combine common targets, periodic comparisons, PBRTQC and EQA review.

## Try it

**Q1 · short answer.** Why can two analysers both pass QC but give different results for the same patient?

*Model answer:* Each QC chart uses that analyser's **own mean**, so it shows stability relative to itself. A **consistent offset between analysers** does not appear on either chart.

**Q2 · multiple choice.** When is a common QC target across analysers appropriate?

- A. For any analysers measuring the same analyte
- B. For analysers using the same method, reagent and QC lot
- C. Only for point-of-care devices
- D. Only when the analysers disagree

*Answer:* B. **Identical systems** allow the QC material to behave the same on each; across different methods it may not be commutable (Q4.1).

**Q3 · short answer.** A comparison shows analysers agree at low concentrations but differ by 6% at high concentrations. What type of bias is this, and why might QC miss it?

*Model answer:* **Proportional (concentration-dependent) bias.** QC at a low level would not show it; only measurements at high concentrations, such as patient samples across the range, reveal it [1].

**Q4 · short answer.** List three events after which analyser comparability should be rechecked.

*Model answer:* **Recalibration, reagent or calibrator lot change, and major maintenance or repair** (also software updates) [1].

## References

1. Clinical and Laboratory Standards Institute. Verification of comparability of patient results within one health care system; approved guideline (interim revision). CLSI document EP31-A-IR. Wayne (PA): CLSI; 2012. Available from: https://clsi.org/shop/standards/ep31/
