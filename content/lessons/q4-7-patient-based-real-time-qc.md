---
title: "Patient-Based Real-Time QC (Moving Averages)"
slug: q4-7-patient-based-real-time-qc
category: quality-control
subtopic: Internal quality control
difficulty: advanced
length: full
readingMinutes: 12
description: How averages of patient results can detect analytical shifts between QC events, what block size, truncation and control limits do, the trade-offs between speed and false alarms, and where patient-based QC fits alongside conventional QC.
upcoming: no
---

# Patient-Based Real-Time QC (Moving Averages)

## Learning objectives

- Explain the principle of patient-based real-time quality control (PBRTQC).
- Describe the components of a moving average procedure: algorithm, block size, truncation limits and control limits.
- Explain the trade-off between block size, speed of detection and false alarms.
- Identify analytes and settings where PBRTQC works well and where it does not.
- Describe how PBRTQC complements conventional QC and how its performance is verified.

## The core concepts

### 1. Patients as controls

Conventional QC measures a control material at intervals. Between QC events, the laboratory has no information about the analyser beyond the patient results themselves. But those results carry information: for a large, stable patient population, the average sodium or albumin changes little from hour to hour. If the average moves, the analyser may have moved.

Patient-based real-time QC uses the statistics of patient results to detect analytical errors continuously [1]. The idea is old: "average of normals" methods were described decades ago and used in haematology, but were not widely implemented in clinical chemistry until laboratory software made real-time calculation practical [1].

PBRTQC has advantages conventional QC lacks. It uses real patient samples, so commutability is not an issue; it runs between QC events; and it costs no control material. Its weakness is that patient results vary for clinical reasons, which adds noise the procedure must filter out.

> **Key idea**
> PBRTQC monitors an average of patient results in real time. It detects analytical shifts between QC events, using samples that are, by definition, commutable.

### 2. The components

A PBRTQC procedure has four main components, each chosen for the analyte and population [1]:

- **Algorithm:** how results are combined, such as a simple moving average, a moving median, or an exponentially weighted average.
- **Block size:** how many results are averaged.
- **Truncation limits:** results outside these limits are excluded, so that extreme values from unwell patients do not swamp the average.
- **Control limits:** the range within which the average is expected to stay when the analyser is stable.

@interactive(q4-7-moving-average "Q4.7 interactive · a moving average detecting a shift in patient sodium results [1]")

Set a block of 20 with truncation on, then switch truncation off. Without truncation the limits widen and the shift is detected later.

**Quick check.** Why exclude results outside truncation limits? *Answer: extreme results mostly reflect **patients' clinical states**, not the analyser. Excluding them reduces noise so that an analytical shift stands out.*

### 3. The block size trade-off

A small block reacts quickly to a shift, but each new result moves the average a lot, so the average is noisy and crosses its limits by chance. A large block is smooth, but each new result moves it only a little, so a shift takes longer to show. The best block size depends on the size of the shift that matters clinically.

@interactive(q4-7-block-tradeoff "Q4.7 interactive · block size and speed of detection")

Compare the two shift sizes. The larger shift is detected fastest with a small block; the smaller shift needs a larger one.

One way to picture the moving average: a crowd's average height at a door. One very tall person barely changes the average of a hundred, but if everyone arriving suddenly wears thick-soled shoes, the average rises. The block is how many recent arrivals you count.

> **Go deeper · where the crowd analogy breaks**
> A crowd at a door is a fair sample; patient results are not. The mix changes through the day and week: outpatient clinics in the morning, emergency and intensive care patients overnight, dialysis or oncology sessions on particular days. Each changes the average with no analytical fault. Practical designs handle this with separate procedures for different patient groups or times, or by optimising parameters on the laboratory's own historical data and verifying performance before use [1,2].

> **Key idea**
> Small blocks detect large shifts quickly but raise more false alarms; large blocks detect small shifts but react slowly. Parameters should be optimised on the laboratory's own data.

### 4. Where PBRTQC fits

PBRTQC works best for analytes measured in large numbers, with a tight and stable population distribution, such as sodium, chloride, calcium and albumin. It works poorly for analytes with low volumes or very skewed distributions, or where the population mix changes sharply.

It complements rather than replaces conventional QC. Conventional QC confirms performance at defined concentrations at defined times, after calibration and lot changes; PBRTQC watches continuously in between. Before use, a PBRTQC procedure should be verified: its ability to detect errors of relevant size, and its false alarm rate, assessed on the laboratory's own data, excluding periods with known analytical problems [2]. CLSI guidance recognises patient-based methods as an alternative or addition to statistical QC with control materials [3].

## The case

*Illustrative case; not a real patient.*

A laboratory runs sodium QC every 4 hours and a moving average on patient sodium results (block 20, truncation 130–150 mmol/L). At 02:10, the moving average crosses its upper limit. The 00:00 QC passed and the next is due at 04:00. Sodium results since 01:00 are running about 3 mmol/L higher than usual on that analyser; the second analyser's moving average is unchanged.

## Supporting concepts

### In the lab

Table: Implementing PBRTQC

| Step | What to do | Watch out for |
| --- | --- | --- |
| Choose analytes | High volume, tight distribution [1] | Low-volume or highly skewed analytes |
| Build from history | Optimise block, truncation and limits on own data [1] | Copying parameters from another laboratory |
| Verify | Simulate errors; measure detection and false alarms [2] | Including periods with known errors in the baseline |
| Segment if needed | Separate procedures for distinct populations or times | Day/night case-mix changes triggering alarms |
| Respond | Run conventional QC and compare analysers | Ignoring an alarm because QC passed earlier |

> **Pre-analytical trap · the dialysis session**
> A batch of pre-dialysis samples, with high potassium and urea, can push a moving average out of limits with no analytical fault. Know the patient mix behind an alarm before troubleshooting the analyser, and consider excluding or segmenting predictable batches.

## Cracking the case

**Is the alarm real?** The moving average is out of limits on one analyser only, while the second analyser, seeing a similar patient mix, is unchanged. That points to the analyser rather than the patients.

**What next?** Run QC immediately rather than waiting for 04:00. If QC confirms a shift, stop reporting sodium on that analyser, find and fix the cause, and review results since the last accepted QC at 00:00 (Q7). If QC passes, consider the patient mix and whether the moving average has detected something QC material misses, such as a matrix-specific effect.

**Why was PBRTQC useful here?** It detected the shift about two hours before the next scheduled QC, limiting the number of results affected [1].

> **The principle to take with you**
> Patient results carry information about the analyser. A well-designed moving average watches continuously between QC events; design it on your own data, verify it before use, and respond to its alarms with conventional QC and comparison between analysers.

## Key takeaways

- PBRTQC uses averages of patient results to detect analytical error in real time.
- Its components are the algorithm, block size, truncation limits and control limits.
- Small blocks detect large shifts quickly but alarm more often; large blocks suit small shifts.
- Truncation removes extreme results that reflect patients, not the analyser.
- It works best for high-volume analytes with tight distributions.
- It complements conventional QC and must be verified on the laboratory's own data before use.

## Try it

**Q1 · multiple choice.** Which is an advantage of PBRTQC over conventional QC?

- A. It does not need laboratory software
- B. It uses patient samples, so commutability is not a concern
- C. It works equally well for every analyte
- D. It replaces the need for QC after calibration

*Answer:* B. **Patient samples are inherently commutable**, and the method runs continuously between QC events [1].

**Q2 · short answer.** What is the effect of increasing the block size of a moving average?

*Model answer:* The average becomes **smoother, with fewer false alarms**, but **slower to respond** to a shift; large blocks suit detection of small shifts.

**Q3 · short answer.** Why might a moving average for potassium alarm during a dialysis session?

*Model answer:* Pre-dialysis samples have **high potassium for clinical reasons**. A batch of them shifts the patient average without any analytical fault.

**Q4 · short answer.** What should be assessed when verifying a PBRTQC procedure before use?

*Model answer:* Its **ability to detect errors** of clinically relevant size and its **false alarm rate**, using the laboratory's own historical data with periods of known error excluded [2].

## References

1. Badrick T, Bietenbeck A, Cervinski MA, Katayev A, van Rossum HH, Loh TP. Patient-based real-time quality control: review and recommendations. Clin Chem. 2019;65(8):962–71. doi:10.1373/clinchem.2019.305482
2. Loh TP, Bietenbeck A, Cervinski MA, van Rossum HH, Katayev A, Badrick T. Recommendation for performance verification of patient-based real-time quality control. Clin Chem Lab Med. 2020;58(8):1205–13. doi:10.1515/cclm-2019-1024
3. Clinical and Laboratory Standards Institute. Statistical quality control for quantitative measurement procedures: principles and definitions. 4th ed. CLSI guideline C24. Wayne (PA): CLSI; 2016. Available from: https://clsi.org/shop/standards/c24/
