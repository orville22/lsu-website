---
title: "Levey–Jennings Charts"
slug: q4-3-levey-jennings-charts
category: quality-control
subtopic: Internal quality control
difficulty: beginner
length: full
readingMinutes: 10
description: How a Levey–Jennings chart is built, what a stable process looks like on it, and how to recognise shifts, trends and increased scatter as signs of systematic and random error.
upcoming: no
---

# Levey–Jennings Charts

## Learning objectives

- Construct a Levey–Jennings chart from a QC mean and SD.
- Describe the expected distribution of QC results from a stable process.
- Distinguish systematic error (shifts and trends) from random error (increased scatter).
- Relate common chart patterns to likely causes in the measurement system.
- Explain why pattern recognition complements, but does not replace, control rules.

## The core concepts

### 1. Building the chart

A Levey–Jennings chart plots each result for one control material, in time order, against horizontal lines at the mean and at ±1, ±2 and ±3 SD. Levey and Jennings introduced it to clinical laboratories in 1950, adapting the industrial control charts of Walter Shewhart [1]. The mean and SD come from the laboratory's own data for that control (Q4.2).

Because the chart shows results in sequence, it reveals patterns over time that a table of numbers hides. It is also the surface on which control rules are applied (Q4.4) [2].

### 2. What stable looks like

If the measurement procedure is stable and QC results follow a normal distribution, about 68% of results fall within ±1 SD, about 95% within ±2 SD and about 99.7% within ±3 SD. Results scatter on both sides of the mean with no pattern over time.

That also means a stable process produces occasional results beyond 2 SD: about 1 in 20 for each control. A single result between 2 and 3 SD is therefore weak evidence of a problem on its own, which is why it is treated as a warning rather than a rejection in the multirule scheme (Q4.4) [2].

> **Key idea**
> A stable process scatters randomly around the mean, with about 95% of results within 2 SD. Patterns over time, not single results near the limits, are what signal change.

### 3. Two kinds of error

Errors that affect QC, and therefore patient results, are of two kinds:

- **Systematic error** moves results consistently in one direction. On the chart it appears as a **shift** (an abrupt change in level that persists) or a **trend** (a gradual, continuing drift).
- **Random error** increases the scatter without changing the average. On the chart the points spread more widely around an unchanged mean.

@interactive(q4-3-lj-patterns "Q4.3 interactive · shifts, trends and scatter on a Levey–Jennings chart [1]")

Compare "Shift" and "Trend". Both are systematic, but a shift points to a single event and a trend to something deteriorating.

@interactive(q4-3-error-types "Q4.3 interactive · systematic versus random error")

Set the bias to 2 SD with no extra imprecision, then reset and set the imprecision to × 2. Both push results beyond the allowable limits, in different ways.

One way to picture the two errors: a marksman firing at a target. Systematic error is a sight that is out of alignment, so every shot lands to one side; random error is an unsteady hand, so shots scatter around the centre.

> **Go deeper · where the target analogy breaks**
> On a target, both errors are visible in one volley. A QC chart shows one or two shots per run, so a modest shift can take several runs to be distinguishable from chance. That delay is why the power of control rules to detect errors, and the number of control measurements, matter (Q4.5) [2].

> **Key idea**
> Systematic error moves results in one direction (shift or trend); random error widens their scatter. The pattern points to the likely cause.

### 4. Patterns and causes

Table: Chart patterns and common causes

| Pattern | Type of error | Common causes |
| --- | --- | --- |
| Shift | Systematic | Recalibration, new reagent or calibrator lot, new QC lot, a change in maintenance |
| Trend | Systematic | Reagent deterioration, failing lamp, evaporation or deterioration of the control, drifting temperature |
| Increased scatter | Random | Bubbles or clots in the probe, pipetting faults, unstable temperature, poor mixing or reconstitution |
| One level affected, not others | Usually specific to that control | Control handling or deterioration; a problem at that concentration |

CLSI guidance includes a checklist for troubleshooting shifts and trends, starting with what changed and when [3].

## The case

*Illustrative case; not a real patient.*

A scientist reviewing the weekly charts notices that the creatinine level 1 control has risen on each of the last seven runs: from −0.5 SD to +1.8 SD. No result is beyond 2 SD, and no rule has failed. Level 2 shows a similar, smaller rise.

## Supporting concepts

### In the lab

Table: Using Levey–Jennings charts

| Step | What to do | Watch out for |
| --- | --- | --- |
| Set up | Mean and ±1, 2, 3 SD from own data (Q4.2) | Manufacturer ranges as limits |
| Plot | Every result, in order, for each level | Leaving out repeats hides problems |
| Annotate | Mark reagent, calibrator and QC lot changes, maintenance | Unlabelled events make patterns hard to explain |
| Review | Look for shifts, trends and scatter regularly | Reviewing only rule failures |
| Investigate | Start with what changed and when [3] | Changing several things at once |

> **Pre-analytical trap · the control thawed differently**
> A control frozen in aliquots but thawed inconsistently (at room temperature one day, in the hand the next, or left standing before mixing) adds scatter that is not in the analyser. Standardise control preparation before concluding there is random analytical error.

## Cracking the case

**What kind of error is this?** A steady rise over seven runs is a **trend**: systematic error that is growing.

**Why act before a rule fails?** Control rules detect errors once they are large enough to be distinguishable from chance [2]. A clear trend already indicates something deteriorating, and it will eventually affect patient results if it continues.

**Where to look?** Both levels rising points to the measurement system rather than one control. Trends suggest deterioration: the reagent in use, the photometer lamp, or the calibration ageing. In this case, the analyser log showed the lamp near the end of its rated life; after replacement and recalibration, both controls returned to their means.

> **The principle to take with you**
> A Levey–Jennings chart turns QC results into a picture of the measurement system over time. Read it for patterns, shifts, trends and scatter, and use them to find causes before they become rule failures.

## Key takeaways

- A Levey–Jennings chart plots QC results in sequence against the mean and ±1, 2, 3 SD.
- A stable process has about 95% of results within 2 SD, with no pattern over time.
- Shifts and trends indicate systematic error; increased scatter indicates random error.
- Shifts usually follow an event; trends suggest deterioration.
- Annotate charts with lot changes and maintenance to make patterns interpretable.
- Pattern review complements control rules and can detect problems earlier.

## Try it

**Q1 · multiple choice.** About what proportion of results from a stable process lie beyond ±2 SD?

- A. 0.3%
- B. 5%
- C. 16%
- D. 32%

*Answer:* B. About **95% lie within ±2 SD**, so about 5% lie beyond it.

**Q2 · multiple choice.** QC results jump to a new level after a reagent bottle change and stay there. What pattern is this?

- A. Trend
- B. Shift
- C. Increased random error
- D. Stable

*Answer:* B. An abrupt, persistent change in level is a **shift**, a systematic error linked to an event.

**Q3 · short answer.** The scatter of a control doubles but its mean is unchanged. What type of error is this, and give two possible causes.

*Model answer:* **Random error.** Possible causes include bubbles or clots in the sample probe, pipetting faults, unstable temperature or inconsistent control preparation.

**Q4 · short answer.** Why is a single result between 2 and 3 SD not, on its own, a reason to reject a run?

*Model answer:* About 1 in 20 results from a stable process falls beyond 2 SD, so **rejecting on it alone causes frequent false rejections**; it is a warning that prompts checking the other rules [2].

## References

1. Levey S, Jennings ER. The use of control charts in the clinical laboratory. Am J Clin Pathol. 1950;20(11):1059–66. doi:10.1093/ajcp/20.11_ts.1059
2. Westgard JO, Barry PL, Hunt MR, Groth T. A multi-rule Shewhart chart for quality control in clinical chemistry. Clin Chem. 1981;27(3):493–501. doi:10.1093/clinchem/27.3.493
3. Clinical and Laboratory Standards Institute. Statistical quality control for quantitative measurement procedures: principles and definitions. 4th ed. CLSI guideline C24. Wayne (PA): CLSI; 2016. Available from: https://clsi.org/shop/standards/c24/
