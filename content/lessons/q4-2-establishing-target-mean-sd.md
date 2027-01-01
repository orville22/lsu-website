---
title: "Establishing the QC Target Mean and SD"
slug: q4-2-establishing-target-mean-sd
category: quality-control
subtopic: Internal quality control
difficulty: beginner
length: full
readingMinutes: 11
description: Why control limits should come from the laboratory's own data, how many results are needed, how to handle new QC and reagent lots, and what goes wrong when the manufacturer's range is used as the control limit.
upcoming: no
---

# Establishing the QC Target Mean and SD

## Learning objectives

- Explain why the QC mean and SD should reflect the laboratory's own measurement procedure.
- State how many results are typically needed to set a mean and SD, and why small data sets mislead.
- Distinguish the manufacturer's acceptable range from laboratory control limits.
- Describe how to set targets for a new QC lot, and when reagent or calibrator changes require new targets.
- Explain how a cumulative SD captures long-term variation.

## The core concepts

### 1. Control limits describe your own system

A Levey–Jennings chart (Q4.3) plots each QC result against a mean and SD. Those two numbers define what "normal" looks like for the measurement procedure when it is stable. Every QC rule depends on them: if the SD is too large, real errors stay inside the limits; if it is too small, stable runs are rejected.

So the mean and SD should come from the laboratory's own measurements of that QC material, on its own instrument, under its usual conditions [1]. Values copied from elsewhere describe a different system.

> **Key idea**
> The QC mean and SD should describe the laboratory's own measurement procedure when it is stable. Every control rule inherits their accuracy.

### 2. How many results

Estimates from a few results are unreliable, especially the SD. The usual guidance is at least 20 measurements on 20 different days for a new control material [1,2]. Spreading them over days captures day-to-day sources of variation, such as recalibration, reagent bottle changes and operators, that a single day's repeats would miss.

@interactive(q4-2-target-builder "Q4.2 interactive · how many results to set a mean and SD")

Start at 5 days and move slowly to 40. The SD estimate at 5 days is 45% too high; by about 20 days it settles near the true value.

Twenty days is not always practical. Laboratories often set provisional limits from fewer results, use them cautiously, and recalculate once 20 or more results are available [2].

**Quick check.** A laboratory sets its SD from 5 results measured on one afternoon. What is the likely effect on QC rule performance? *Answer: the SD is likely to be **underestimated**, because within-day variation is smaller than day-to-day variation; limits will be too narrow and false rejections frequent.*

### 3. The manufacturer's range is not a control limit

Assayed control materials come with a target value and an acceptable range for each analyser or method. Those ranges are built from results across many laboratories and instruments [2]. They are deliberately wide, to include the normal differences between sites. Their purpose is to confirm that a laboratory's results are in the expected region, not to detect change within one laboratory.

Used as control limits, they are too wide. A laboratory whose own SD is a third of the manufacturer's range can develop a large shift and still sit comfortably within the insert.

@interactive(q4-2-own-vs-manufacturer "Q4.2 interactive · laboratory limits versus the manufacturer's range")

Switch to "Manufacturer range". The same shift of 2.5 laboratory SDs is caught only 8 runs later, with every patient result in between carrying the bias.

One way to picture it: the manufacturer's range is the width of a motorway, built for every car; the laboratory's limits are its own lane. Drifting across a lane matters long before the car leaves the road.

> **Go deeper · where the lane analogy breaks**
> Laboratory limits are not fixed like lane markings. They are estimates that change as data accumulate and can drift with the process itself: if a slow drift is absorbed into a recalculated mean, the chart stops showing it. Compare new limits with previous ones and with peer or EQA data before adopting them.

> **Key idea**
> The manufacturer's range shows whether results are in the expected region. Control limits come from the laboratory's own mean and SD.

### 4. New lots and cumulative SD

**New QC lot.** A new lot of control material has a slightly different concentration. Run the new lot alongside the current one before it is needed, and establish its mean from the laboratory's own results [1]. A common approach is to set the mean from the new data and carry over the SD or CV established on the previous lot, then refine it once enough results accumulate.

**New reagent or calibrator lot.** If the QC material is commutable and the new lot is equivalent, QC targets need not change. If the QC shifts but patient samples do not (Q4.1), the QC target is re-established; if patients shift too, the problem is the lot.

**Cumulative SD.** Over months, a control's SD reflects all the usual sources of variation: reagent and calibrator lots, maintenance, recalibration and staff. A cumulative SD built from that long-term data gives limits that describe routine variation, not just one quiet month [1].

## The case

*Illustrative case; not a real patient.*

A laboratory introduces a new lot of potassium control and, to save time, uses the manufacturer's insert values as the mean and SD. Level 1 has an insert mean of 4.50 mmol/L and an acceptable range of ±0.45 mmol/L, which the laboratory enters as mean ± 3 SD (SD 0.15 mmol/L). Its own historical SD for this level is 0.05 mmol/L.

Two weeks later, an external quality assessment (EQA) report shows the laboratory's potassium results 0.2 mmol/L higher than its peer group. On the QC chart, level 1 has been running at about 4.70 mmol/L since a calibration ten days earlier. No rule was broken.

## Supporting concepts

### In the lab

Table: Setting and maintaining QC targets

| Step | What to do | Watch out for |
| --- | --- | --- |
| New control material | At least 20 results on 20 days [1,2] | Single-day data underestimate the SD |
| New QC lot | Overlap with the current lot; set the mean from own data | Switching lots without overlap |
| Provisional limits | Use cautiously; recalculate at 20 or more results [2] | Forgetting to replace provisional limits |
| Manufacturer range | Compare with own mean as a check | Using it as the control limit [2] |
| Recalculation | Review cumulative mean and SD periodically [1] | Absorbing a drift into the new mean |
| Lot changes | Verify with patient samples before re-targeting (Q4.1) | Re-targeting QC to hide a real patient shift |

> **Pre-analytical trap · the outlier in the baseline**
> A result from a run that was later rejected, or from a control that had deteriorated, inflates the SD if it is included when limits are set. Exclude results with a known cause, record why, and never exclude results only because they are inconvenient.

## Cracking the case

**Why was the shift missed?** The laboratory's limits used an SD of 0.15 mmol/L, three times its real SD of 0.05. A 0.2 mmol/L shift is 4 laboratory SDs, which a 1-3s rule on correct limits would catch at once; against the insert SD it is only 1.3 SDs, so no rule fired.

**What should the limits have been?** The laboratory's own mean for the new lot, established by overlapping it with the old lot, and its long-term SD of about 0.05 mmol/L [1].

**What happens now?** Investigate the calibration that caused the shift, correct it, set limits from the laboratory's own data, and assess the patient results reported in the ten days at +0.2 mmol/L. That look-back is the subject of the QC breach module (Q7).

> **The principle to take with you**
> Control limits must describe your own measurement procedure. Build them from enough of your own results, over enough days, and keep the manufacturer's range as a check rather than a limit.

## Key takeaways

- The QC mean and SD should come from the laboratory's own results on its own system.
- At least 20 results on 20 different days is the usual guidance for a new control material.
- Small or single-day data sets misestimate the SD, making rules too sensitive or too lax.
- The manufacturer's range spans many laboratories and is too wide to use as a control limit.
- Overlap new QC lots with the current lot and set the new mean from own data.
- Cumulative SDs capture routine long-term variation; review them without absorbing real drift.

## Try it

**Q1 · multiple choice.** Why is the manufacturer's acceptable range unsuitable as a control limit?

- A. It is too narrow
- B. It spans results from many laboratories and instruments, so it is too wide
- C. It changes every day
- D. It is based on patient samples

*Answer:* B. **It includes between-laboratory differences**, so shifts within one laboratory remain inside it [2].

**Q2 · calculation.** A laboratory's SD for a control is 0.05 mmol/L. A shift of 0.2 mmol/L occurs. How many SDs is this, and would a 1-3s rule detect it?

*Model answer:* 0.2 ÷ 0.05 = **4 SD**. Yes: any single result beyond 3 SD breaks the 1-3s rule.

**Q3 · short answer.** Why should the data used to set a QC SD be collected over several days?

*Model answer:* Day-to-day sources of variation (recalibration, reagent changes, maintenance, operators) add to imprecision. **Single-day data miss them** and underestimate the SD [1].

**Q4 · short answer.** Describe how to introduce a new lot of control material.

*Model answer:* **Run the new lot alongside the current lot** before it is needed, set its mean from the laboratory's own results, carry over or estimate the SD, and refine both as more data accumulate [1,2].

## References

1. Clinical and Laboratory Standards Institute. Statistical quality control for quantitative measurement procedures: principles and definitions. 4th ed. CLSI guideline C24. Wayne (PA): CLSI; 2016. Available from: https://clsi.org/shop/standards/c24/
2. Parnas ML. Best practices in establishing quality control parameters. Clin Lab News. 2015 Aug. Available from: https://myadlm.org/cln/articles/2015/august/quality-control-parameters
