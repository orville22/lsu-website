---
title: "Westgard Multirules"
slug: q4-4-westgard-multirules
category: quality-control
subtopic: Internal quality control
difficulty: intermediate
length: full
readingMinutes: 12
description: The individual control rules, why a single 2 SD limit rejects too many good runs, how the multirule combination detects random and systematic error, and how to respond to a rejected run.
upcoming: no
---

# Westgard Multirules

## Learning objectives

- Define the common control rules: 1-2s, 1-3s, 2-2s, R-4s, 4-1s and 10x.
- Explain why a 1-2s rejection rule produces frequent false rejections.
- Apply the multirule sequence to QC results from two control levels.
- Relate each rule to the type of error it is most sensitive to.
- Describe the correct response to a rejected run, and why repeating controls until they pass is unsafe.

## The core concepts

### 1. Rules and their notation

A control rule is written as a count and a limit: **N-Ls** means N results beyond L standard deviations. The rules used most often are [1]:

Table: Common control rules

| Rule | Rejects when | Most sensitive to |
| --- | --- | --- |
| 1-2s | One result beyond ±2 SD | (warning only in the multirule scheme) |
| 1-3s | One result beyond ±3 SD | Random error, large systematic error |
| 2-2s | Two consecutive results beyond the same 2 SD limit | Systematic error |
| R-4s | One result above +2 SD and another below −2 SD in the same run | Random error |
| 4-1s | Four consecutive results beyond the same 1 SD limit | Systematic error |
| 10x | Ten consecutive results on the same side of the mean | Systematic error |

"Consecutive" can mean across control levels within a run, or across runs for the same level. Both are used, and together they let a laboratory running two levels detect an error sooner [1].

### 2. Why not reject at 2 SD?

The simplest rule, reject any run with a control beyond 2 SD, is also the most wasteful. A stable process puts about 4.6% of results beyond 2 SD. With two controls per run, the chance that at least one does is about 1 − 0.954² ≈ 9%, and with three controls about 13%. Nearly one run in ten would be rejected with nothing wrong.

Frequent false rejections do more than waste time. They train staff to repeat controls until they pass, which defeats QC. Tightening a single rule to 3 SD reduces false rejection but misses moderate errors [1].

> **Key idea**
> A 1-2s rejection rule rejects about 9% of stable runs with two controls. Multirules keep false rejection low while adding rules that detect specific error patterns.

### 3. The multirule combination

Westgard and colleagues combined rules so that each covers a different error signature [1]. In the classic scheme, a result beyond 2 SD is a **warning** that triggers inspection with the other rules; the run is rejected only if one of them is broken.

@interactive(q4-4-rule-checker "Q4.4 interactive · applying the multirules to two control levels [1]")

Work through each pattern. "1-2s warning only" is accepted after inspection; each of the others breaks one rule in the latest run.

@interactive(q4-4-multirule-flow "Q4.4 interactive · the multirule decision sequence [1]")

Load "Both levels above +2 SD" and follow it: the 1-3s rule passes, but the 2-2s rule rejects.

One way to picture the multirule: a panel of specialist inspectors rather than a single guard. The 2 SD warning calls the panel in; each inspector looks for one kind of fault, and the run is stopped only if one of them finds it.

> **Go deeper · where the panel analogy breaks**
> Inspectors in a panel judge independently, but control rules share data: the same result can contribute to several rules, and adding rules always adds some false rejection. The full set is not always needed. For a highly precise method, a single 1-3s rule may detect every medically important error; for a poor one, even the full set with more controls may not. Choosing rules by the method's sigma metric is covered in Q4.5 [1,2].

> **Key idea**
> Random error is detected mainly by 1-3s and R-4s; systematic error by 2-2s, 4-1s and 10x. The rule that fires points to where to look.

### 4. Responding to a rejected run

A rejected run means the measurement system may be producing unreliable results. The response follows a sequence [2]:

1. **Hold patient results** from that run.
2. **Identify the type of error** from the rule broken and the chart pattern.
3. **Find and correct the cause**: what changed, and when.
4. **Verify the correction** by running controls again, expecting them to be in control.
5. **Assess patient results** reported since the last accepted QC, and re-test where the error could matter clinically (Q7).

Simply repeating the control and accepting the run if the repeat is in range ignores the signal. A repeat may pass by chance while the error persists. Repeating is reasonable only as a deliberate check for a suspected one-off problem with the control itself, and only with the first result kept on record.

## The case

*Illustrative case; not a real patient.*

A potassium run after a morning recalibration gives level 1 at +2.3 SD and level 2 at +2.5 SD. The previous run, before recalibration, was normal. A colleague reruns both controls; level 1 comes back at +1.8 SD and level 2 at +2.1 SD. "It's fine now, the first one was a fluke."

## Supporting concepts

### In the lab

Table: Working with multirules

| Step | What to do | Watch out for |
| --- | --- | --- |
| Choose rules | Match rules to method performance (Q4.5) [2] | Applying the full set to every test by habit |
| Use limits from own data | Mean and SD from Q4.2 | Rules inherit any error in the limits |
| Apply across runs | Use 2-2s, 4-1s, 10x across runs and levels [1] | Evaluating each run in isolation |
| Reject properly | Hold, investigate, correct, verify, assess patients [2] | Repeating controls until they pass |
| Record | Keep all results, including failed ones | Deleting failed runs from the chart |

> **Pre-analytical trap · the fresh vial that fixes everything**
> Opening a new vial of control after a failure and getting an in-range result does not prove the first vial was at fault. If the new vial passes while the measurement system is still shifted, the shift has simply moved to within limits by chance. Change one thing at a time and check whether the cause has been found.

## Cracking the case

**Which rule failed?** Both levels beyond +2 SD in the same run: **2-2s**, a systematic error rule [1].

**Does the rerun clear it?** No. The rerun gives +1.8 and +2.1 SD: still high on both levels, and level 2 is again beyond 2 SD, which breaks 2-2s across runs for level 2. The error has not gone away; the rerun landed slightly lower by chance.

**Where to look?** A systematic error starting immediately after recalibration points to the calibration: calibrator lot, reconstitution, or the calibration itself. Recalibrate with a freshly prepared calibrator, confirm both controls return near their means, then assess patient results since the recalibration [2].

> **The principle to take with you**
> Multirules separate random from systematic error with few false rejections. When a rule fires, treat it as a signal about the measurement system: find the cause before reporting, and never repeat controls until they pass.

## Key takeaways

- N-Ls notation: N results beyond L SD; common rules are 1-3s, 2-2s, R-4s, 4-1s and 10x.
- A 1-2s rejection rule rejects about 9% of stable runs with two controls.
- In the classic multirule scheme, 1-2s is a warning that triggers the other rules.
- 1-3s and R-4s mainly detect random error; 2-2s, 4-1s and 10x detect systematic error.
- Apply rules across levels and across runs to detect errors sooner.
- After rejection: hold results, find and fix the cause, verify, and assess reported patient results.

## Try it

**Q1 · calculation.** With three controls per run and a 1-2s rejection rule, estimate the false rejection rate.

*Model answer:* Each result has about a 0.954 chance of being within 2 SD. 1 − 0.954³ ≈ 1 − 0.868 = **about 13%**.

**Q2 · multiple choice.** Level 1 is at +2.6 SD and level 2 at −2.3 SD in the same run. Which rule is broken?

- A. 2-2s
- B. R-4s
- C. 4-1s
- D. 10x

*Answer:* B. One result above +2 SD and another below −2 SD in the same run breaks **R-4s**, indicating random error [1].

**Q3 · multiple choice.** The last four results across two levels and two runs are +1.3, +1.5, +1.2 and +1.6 SD. What does this suggest?

- A. Random error
- B. Systematic error (4-1s)
- C. A stable process
- D. A control handling problem only

*Answer:* B. Four consecutive results beyond the same 1 SD limit break **4-1s**, a systematic error rule [1].

**Q4 · short answer.** Why is repeating a failed control until it passes an unsafe practice?

*Model answer:* The repeat can fall within limits **by chance while the error persists**, so patient results are released from a system that is still out of control. The failure should be investigated and the cause corrected [2].

## References

1. Westgard JO, Barry PL, Hunt MR, Groth T. A multi-rule Shewhart chart for quality control in clinical chemistry. Clin Chem. 1981;27(3):493–501. doi:10.1093/clinchem/27.3.493
2. Clinical and Laboratory Standards Institute. Statistical quality control for quantitative measurement procedures: principles and definitions. 4th ed. CLSI guideline C24. Wayne (PA): CLSI; 2016. Available from: https://clsi.org/shop/standards/c24/
