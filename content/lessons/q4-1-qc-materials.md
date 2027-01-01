---
title: "QC Materials: Levels, Commutability and Sources"
slug: q4-1-qc-materials
category: quality-control
subtopic: Internal quality control
difficulty: beginner
length: full
readingMinutes: 12
description: What internal QC material is for, how many levels to run and where to place them, why commutability limits what QC can tell you, and the trade-off between manufacturer and third-party controls.
upcoming: no
---

# QC Materials: Levels, Commutability and Sources

## Learning objectives

- State the purpose of internal quality control (IQC) and what a QC result can and cannot show.
- Choose QC levels that monitor performance at medically important concentrations.
- Define commutability and explain why non-commutable QC material can mislead after a reagent lot change.
- Compare manufacturer-supplied and independent third-party QC materials.
- Describe the properties of a suitable QC material: matrix, stability and lot size.

## The core concepts

### 1. What internal QC is for

Internal quality control is the routine measurement of stable control samples, alongside patient samples, to detect changes in a measurement procedure before they affect patient results [1]. A QC sample has the same composition every time it is measured. If its result moves, something in the measurement system has changed: the reagent, the calibration, the instrument or the operator.

That is also the limit of IQC. It shows whether the system is performing as it did when the QC targets were set. It does not show whether results are correct in absolute terms (that is the job of calibration traceability and external quality assessment), and it cannot detect errors that affect only individual patient samples, such as a clot, haemolysis or a mislabelled tube [1].

> **Key idea**
> Internal QC detects change in the measurement system. It monitors stability, not trueness, and it does not detect errors confined to individual patient samples.

### 2. Levels: where to measure

Analytical errors are rarely the same across the measuring range. A calibration problem can add a constant amount (the same error at every concentration) or a proportional one (growing with concentration), and some problems affect only the low or high end. A single QC level monitors one point on that range.

Most laboratories therefore run at least two levels, and CLSI guidance recommends choosing concentrations that reflect medically important decision limits [1]. ISO 15189 requires the laboratory to select QC material suited to its intended use, at concentrations near clinical decision values where possible [2].

@interactive(q4-1-qc-levels "Q4.1 interactive · placing QC levels near decision limits")

Select glucose, then compare the two sets of levels. A level in the reference interval and one far above it leave the hypoglycaemia limit unmonitored.

> **Key idea**
> Choose QC levels near the concentrations where clinical decisions are made. Two levels are a minimum for most quantitative tests; a third helps where decision limits are spread across the range.

### 3. Commutability: does the QC behave like a patient sample?

QC material is manufactured: usually pooled human or animal serum, stabilised, often lyophilised and spiked with analytes. Those processes change the matrix. A material is **commutable** when it responds to changes in the measurement procedure in the same way as patient samples do.

Commutability matters most when something changes, such as a new reagent or calibrator lot. If the QC material is not commutable with the new lot, QC results can shift when patient results do not, or stay steady when patient results move. In a study of reagent lot changes across many analytes, results for QC material and patient samples differed significantly in 40.9% of events, and the authors concluded that QC results could not be used to verify consistency of patient results across lots [3].

@interactive(q4-1-commutability "Q4.1 interactive · commutability and reagent lot changes [3]")

Select "Patients shift, QC does not". If the laboratory relied on QC alone, it would accept a lot that raises every patient result.

One way to picture commutability: QC material is a stand-in actor for patients. A good stand-in reacts to the scene as the patient would. A poor one may react to lighting changes the patient would not notice, or miss changes that would affect the patient.

> **Go deeper · where the stand-in analogy breaks**
> Commutability is not a fixed property of a material. It is specific to a pair of measurement conditions: a material can be commutable between two reagent lots of one method and not between two different methods. It must therefore be judged for the comparison being made, using patient samples as the reference [3].

> **Key idea**
> QC results after a reagent lot change reflect both the real change and any matrix effect. Verify lot changes with patient samples, not QC alone.

### 4. Manufacturer or third-party material

Many analyser manufacturers supply QC material made for their own reagents. Its targets are set on that system, and it is convenient. The risk is that a material developed alongside the reagent may share its weaknesses, so a reagent or calibrator problem can affect both equally and pass unnoticed.

Independent third-party QC is made without reference to any one manufacturer's reagents, so it is more likely to reveal a change in the system. ISO 15189 asks laboratories to consider independent third-party material, either instead of or in addition to manufacturer material [2].

Table: Properties of a suitable QC material

| Property | Why it matters |
| --- | --- |
| Human-based matrix, where possible | Behaves more like patient samples |
| Stability after opening | Change in the material must not be mistaken for change in the system |
| Concentrations near decision limits | Monitors performance where it matters clinically [1] |
| Large single lot | Fewer lot changes, each needing new targets (Q4.2) |
| Independent of the reagent manufacturer | Less likely to share a reagent's weaknesses [2] |

## The case

*Illustrative case; not a real patient.*

A new reagent lot for glucose goes into use on a Monday. After loading it, the level 2 QC reads 6% higher than its established mean, while level 1 is unchanged. A colleague suggests recalibrating to bring level 2 back to target.

Before the lot went live, the laboratory measured 20 patient samples on both lots. The mean difference was 0.4%, with no trend across the range.

## Supporting concepts

### Reading QC after a lot change

A shift in QC after a lot change has two possible explanations: a real change in patient results, or a change in how the QC material reacts with the new lot. Only patient samples separate them. Comparisons of patient samples between lots are covered in detail in the reagent lot verification module (Q6).

### In the lab

Table: QC material in practice

| Step | What to do | Watch out for |
| --- | --- | --- |
| Choose levels | At least two, near decision limits [1,2] | A level only in the reference interval |
| Source | Consider third-party material [2] | Manufacturer material may share reagent weaknesses |
| Lot changes | Verify with patient samples [3] | QC shifts may reflect the matrix, not patients |
| Handling | Follow reconstitution and storage instructions | Evaporation and deterioration mimic drift |
| Records | Record material lot and expiry with results | Mixing lots on one chart hides changes |

> **Pre-analytical trap · the control left open**
> QC material left uncapped on an analyser concentrates by evaporation, and lyophilised material reconstituted carelessly starts at the wrong concentration. Both produce QC shifts that are not in the measuring system. Check handling before troubleshooting the analyser.

## Cracking the case

**Is the level 2 shift real for patients?** The patient comparison says no: 20 samples differed by 0.4% between lots, with no trend. The QC material is reacting differently with the new lot [3].

**Should the analyser be recalibrated?** No. Recalibrating to force level 2 back to its old mean would introduce a 6% bias into patient results.

**What should happen instead?** Establish a new mean for level 2 on the new reagent lot (Q4.2), record the reason, and keep the patient comparison as evidence. Level 1 is unchanged, which also suggests a matrix effect at one concentration rather than a calibration error.

> **The principle to take with you**
> Internal QC monitors change in the measuring system, at concentrations you choose. QC material is a stand-in for patient samples, so when the system changes, confirm with patients before acting on QC alone.

## Key takeaways

- Internal QC detects change in the measurement system; it does not establish trueness or detect errors in individual samples.
- Run at least two QC levels, placed near medical decision limits.
- A commutable material responds to changes in the measurement procedure as patient samples do.
- After reagent lot changes, QC and patient results often disagree; verify lot changes with patient samples.
- Third-party QC is less likely than manufacturer material to share the weaknesses of the reagent.
- Handling errors in QC material mimic analytical shifts.

## Try it

**Q1 · multiple choice.** Which error can internal QC detect?

- A. A clotted patient sample
- B. A calibration shift affecting all results
- C. A mislabelled tube
- D. Haemolysis in one sample

*Answer:* B. IQC detects **changes in the measurement system**, such as a calibration shift; the others affect individual samples [1].

**Q2 · short answer.** Why should QC levels be placed near medical decision limits?

*Model answer:* Errors vary across the measuring range. Monitoring **at decision concentrations** ensures that an error large enough to change a clinical decision is detected where it would have that effect [1].

**Q3 · multiple choice.** After a reagent lot change, QC shifts by 5% but patient samples show no change. What is the most likely explanation?

- A. Calibration error
- B. Non-commutability of the QC material with the new lot
- C. Instrument malfunction
- D. Increased imprecision

*Answer:* B. **The QC material reacts differently with the new lot**; patient samples show the true effect [3].

**Q4 · short answer.** Give one advantage and one disadvantage of manufacturer-supplied QC material.

*Model answer:* Advantage: **targets set on the same system** and convenient supply. Disadvantage: it may **share the reagent's weaknesses**, so some reagent or calibrator problems go undetected [2].

## References

1. Clinical and Laboratory Standards Institute. Statistical quality control for quantitative measurement procedures: principles and definitions. 4th ed. CLSI guideline C24. Wayne (PA): CLSI; 2016. Available from: https://clsi.org/shop/standards/c24/
2. International Organization for Standardization. ISO 15189:2022 Medical laboratories — Requirements for quality and competence. Geneva: ISO; 2022. Available from: https://www.iso.org/standard/76677.html
3. Miller WG, Erek A, Cunningham TD, Oladipo O, et al. Commutability limitations influence quality control results with different reagent lots. Clin Chem. 2011;57(1):76–83. doi:10.1373/clinchem.2010.148106
