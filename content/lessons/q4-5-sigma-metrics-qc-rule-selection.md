---
title: "Sigma Metrics and QC Rule Selection"
slug: q4-5-sigma-metrics-qc-rule-selection
category: quality-control
subtopic: Internal quality control
difficulty: intermediate
length: full
readingMinutes: 12
description: How to calculate a sigma metric from allowable error, bias and imprecision, what the critical systematic error means, and how sigma guides the choice of control rules and the number of control measurements.
upcoming: no
---

# Sigma Metrics and QC Rule Selection

## Learning objectives

- Calculate a sigma metric from allowable total error, bias and CV.
- Explain where allowable error specifications come from.
- Define the critical systematic error and relate it to the sigma metric.
- Use the sigma metric to select control rules and the number of control measurements.
- Recognise the limitations of sigma metrics and the data behind them.

## The core concepts

### 1. What a sigma metric measures

A measurement procedure is good enough when nearly all its results are within an allowable error of the true value. Two properties decide how close it comes: **bias**, the average difference from the true value, and **imprecision**, the scatter, expressed as the coefficient of variation (CV).

The sigma metric combines them with the allowable total error (TEa) into one number: how many SDs of the method fit between its bias and the allowable limit [1].

$$\text{Sigma} = \frac{\text{TEa (\%)} - |\text{bias (\%)}|}{\text{CV (\%)}}$$

All three values must be at the same concentration, ideally a medical decision level. A method with TEa 10%, bias 1% and CV 1.5% has a sigma of (10 − 1) ÷ 1.5 = 6. A method at 6 sigma can shift a long way before it produces unacceptable results; one at 3 sigma has little room.

> **Key idea**
> Sigma = (TEa − |bias|) ÷ CV. It expresses how many method SDs separate typical performance from the allowable error limit.

### 2. Where TEa comes from

The sigma metric is only as sound as the allowable error used. The EFLM strategic conference in Milan in 2014 set out three models for analytical performance specifications [2]:

- **Clinical outcome:** based on how analytical performance affects clinical decisions and outcomes. The strongest, but rarely available.
- **Biological variation:** based on how much an analyte varies within and between healthy people, so that analytical error is small relative to natural variation.
- **State of the art:** based on what the best current methods achieve, or on regulatory and EQA limits.

Each specification should state which model and source it uses [2]. Different TEa sources can give very different sigma values for the same method, so the choice must be documented and consistent.

**Quick check.** A method has TEa 8%, bias 2% and CV 2%. What is its sigma? *Answer: (8 − 2) ÷ 2 = **3.0**, poor performance with little margin.*

### 3. Sigma tells you how much QC you need

If a method has a sigma of 6, it must shift by more than 4 SDs before 5% of results exceed TEa. If it has a sigma of 3, a shift of about 1.35 SDs does the same. That shift is the **critical systematic error**, ΔSEc = sigma − 1.65 [1]. It is the error QC must be able to detect.

@interactive(q4-5-critical-error "Q4.5 interactive · the critical systematic error [1]")

Move the sigma from 6 down to 3. The critical shift shrinks from 4.3 SD to 1.4 SD, close to the normal scatter of the method.

A large critical error is easy to detect: a single 1-3s rule with two controls catches it quickly, with almost no false rejections. A small one needs more rules and more control measurements, and below about 3 sigma no practical QC design detects it reliably [1].

@interactive(q4-5-sigma-calculator "Q4.5 interactive · sigma metric and rule selection [1]")

Step through examples A to D. Each sigma drop adds rules and control measurements; example D needs the full multirule with frequent QC, and the real fix is a better method.

One way to picture it: sigma is the width of a safety margin. With a wide margin, a simple alarm that sounds only for big movements is enough; with a narrow one, the alarm has to be sensitive to small movements, and it will also sound more often for nothing.

> **Go deeper · where the margin analogy breaks**
> A margin implies a fixed distance, but the sigma metric itself is an estimate. Bias and CV change with reagent lots, calibration and time, and the bias estimate depends on what it is measured against (EQA peer group, reference method, or reference material). Recalculate sigma periodically and at the concentrations that matter, and treat values near a category boundary with caution [1].

> **Key idea**
> The critical systematic error, sigma − 1.65, is the shift QC must detect. High sigma allows simple QC; low sigma needs more rules and controls, and below 3 sigma the method itself needs improvement.

### 4. From sigma to a QC plan

Table: QC selection by sigma (two control levels)

| Sigma | Control rules | Control measurements |
| --- | --- | --- |
| 6 or more | 1-3s | 2 per run |
| 5 to 6 | 1-3s / 2-2s / R-4s | 2 per run |
| 4 to 5 | 1-3s / 2-2s / R-4s / 4-1s | 4 per run, or 2 twice per run |
| 3 to 4 | 1-3s / 2-2s / R-4s / 4-1s / 8x | 4 twice per run, or more |
| below 3 | No adequate design | Improve the method |

Adapted from the Westgard Sigma Rules [1]. The number of patient samples between QC events also depends on sigma (Q4.6).

## The case

*Illustrative case; not a real patient.*

A laboratory applies the full multirule set (1-3s / 2-2s / R-4s / 4-1s / 10x) to every chemistry test. Its false rejection rate is high, and staff often rerun controls. For calcium, the laboratory's data show a bias of 1.0% and a CV of 1.8% at 2.5 mmol/L; for sodium, a bias of 0.5% and a CV of 0.5%. The laboratory uses a TEa of 5% for calcium and 4% for sodium, from the same specification source.

## Supporting concepts

### In the lab

Table: Sigma-based QC in practice

| Step | What to do | Watch out for |
| --- | --- | --- |
| Choose TEa | Document the model and source [2] | Mixing sources between tests |
| Estimate bias | From EQA, peer data or reference materials | Bias estimates vary with the comparator |
| Estimate CV | From long-term QC data at the same level (Q4.2) | Short-term CV overstates sigma |
| Calculate sigma | At each decision level [1] | A single average sigma for the whole range |
| Select rules | Match rules and N to sigma [1] | One rule set for every test |
| Review | Recalculate periodically and after major changes | Treating sigma as fixed |

> **Pre-analytical trap · the CV from a good month**
> A CV taken from one quiet month, with no reagent or calibrator changes, is smaller than the method's routine CV. The resulting sigma is inflated, and the QC chosen from it is too weak. Use a cumulative CV that includes routine changes.

## Cracking the case

**Calcium:** (5 − 1.0) ÷ 1.8 = **2.2 sigma**. Below 3, no QC design will reliably detect medically important errors. The full multirule with more frequent QC is the best available, and the priority is improving the method or reviewing whether the TEa is appropriate [1,2].

**Sodium:** (4 − 0.5) ÷ 0.5 = **7.0 sigma**. A single 1-3s rule with two controls is enough [1]. Applying the full multirule adds false rejections without improving error detection.

**What should change?** Select rules test by test according to sigma. This reduces false rejections on high-sigma tests like sodium and concentrates effort where the margin is thin, like calcium.

> **The principle to take with you**
> Match QC to the method. The sigma metric turns allowable error, bias and imprecision into a measure of how much QC a test needs: simple rules for high sigma, more rules and controls for low sigma, and method improvement when sigma is below 3.

## Key takeaways

- Sigma = (TEa − |bias|) ÷ CV, calculated at a medical decision level.
- TEa should come from a documented model: clinical outcome, biological variation or state of the art.
- The critical systematic error is sigma − 1.65 SDs: the shift QC must detect.
- High-sigma methods need simple QC; low-sigma methods need more rules and control measurements.
- Below 3 sigma, no practical QC design is adequate; improve the method.
- Use long-term CVs and recalculate sigma periodically.

## Try it

**Q1 · calculation.** TEa 10%, bias 2.5%, CV 1.5%. Calculate the sigma and the critical systematic error.

*Model answer:* (10 − 2.5) ÷ 1.5 = **5.0 sigma**. ΔSEc = 5.0 − 1.65 = **3.35 SD** [1].

**Q2 · multiple choice.** Which QC design suits a 6-sigma method with two control levels?

- A. Full multirule with 4 controls twice per run
- B. 1-3s with 2 controls per run
- C. 1-2s rejection rule
- D. No QC is needed

*Answer:* B. A **single 1-3s rule with two controls** detects medically important errors in a 6-sigma method with few false rejections [1].

**Q3 · short answer.** Name the three models for setting analytical performance specifications agreed at the Milan conference.

*Model answer:* Based on **clinical outcome**, on **biological variation**, and on the **state of the art** [2].

**Q4 · short answer.** Why can the same method have different sigma values in two laboratories?

*Model answer:* Sigma depends on the **TEa chosen, the bias estimate and the CV**. Laboratories may use different TEa sources, estimate bias against different comparators, and have different long-term imprecision [1,2].

## References

1. Westgard S, Bayat H, Westgard JO. Analytical Sigma metrics: a review of Six Sigma implementation tools for medical laboratories. Biochem Med (Zagreb). 2018;28(2):020502. doi:10.11613/BM.2018.020502
2. Sandberg S, Fraser CG, Horvath AR, Jansen R, Jones G, Oosterhuis W, et al. Defining analytical performance specifications: consensus statement from the 1st Strategic Conference of the European Federation of Clinical Chemistry and Laboratory Medicine. Clin Chem Lab Med. 2015;53(6):833–5. doi:10.1515/cclm-2015-0067
