---
title: "Haemolysis, Icterus and Lipaemia (HIL Indices)"
slug: l1-4-haemolysis-icterus-lipaemia
category: preanalytical
subtopic: Sample quality
difficulty: beginner
length: full
readingMinutes: 15
description: How haemoglobin, bilirubin and lipids interfere with chemistry assays, what the automated HIL indices measure, and how laboratories decide whether to release, comment on or suppress a result.
upcoming: no
---

# Haemolysis, Icterus and Lipaemia (HIL Indices)

## Learning objectives

- Describe what the haemolysis, icterus and lipaemia (HIL) indices measure, and why automated indices are preferred to visual inspection.
- Explain the mechanisms by which haemolysis interferes: release of cell contents, spectral interference, chemical interference and dilution.
- Explain how bilirubin and lipaemia interfere, and why lipaemia, unlike haemolysis, can often be removed.
- Apply analyte-specific alert indices to decide whether to release a result, release it with a comment, or suppress it.
- Distinguish in vitro from in vivo haemolysis and explain why the distinction changes the laboratory's response.
- Identify the common collection and handling causes of haemolysis.

## The core concepts

### 1. What the serum indices measure

Three substances commonly make a serum or plasma sample unsuitable for some tests: free haemoglobin from damaged red cells (haemolysis), bilirubin (icterus) and lipid particles (lipaemia). Each changes the colour or clarity of the sample, and each can bias results.

Most chemistry analysers now estimate all three automatically. A small portion of the sample is diluted and its absorbance read at several wavelengths chosen so that each interferent can be separated from the others. The results are reported as the **H-index**, **I-index** and **L-index** [1,2]. The indices are semi-quantitative, and their units and scales differ between manufacturers. On some analysers the H-index approximates free haemoglobin in mg/dL; on others it is an arbitrary scale [3].

Automated indices are preferred to looking at the tube. The EFLM Working Group for the Preanalytical Phase recommends automatic measurement of the H-index, noting that visual inspection performs less well [2]. Visual judgement also depends on lighting, tube type and the observer, and it cannot be recorded or audited.

> **Key idea**
> The H, I and L indices are spectrophotometric estimates of free haemoglobin, bilirubin and turbidity. They are method-specific, semi-quantitative and more reliable than visual inspection.

### 2. How interferents change results

Haemolysis interferes through several mechanisms at once, and different analytes are affected by different ones [4]:

- **Release of cell contents (additive).** Red cells contain much more potassium, lactate dehydrogenase (LD), aspartate aminotransferase (AST) and phosphate than plasma. Lysis adds them to the sample and raises the result.
- **Spectral interference.** Haemoglobin absorbs strongly around 415 nm and less around 540–580 nm. If an assay reads absorbance in that region, haemoglobin adds to the signal.
- **Chemical interference.** Haemoglobin or other cell constituents react with assay reagents, or inhibit the reaction.
- **Dilution.** In gross haemolysis, intracellular fluid dilutes analytes that are higher in plasma than in cells, such as sodium and chloride.

In a study that added increasing amounts of lysed blood to samples, bias rose approximately linearly with free haemoglobin and 17 of 20 common chemistry tests were affected [5].

**Icterus** interferes mainly spectrally: bilirubin absorbs broadly between about 400 and 500 nm. It also interferes chemically. Bilirubin reacts with the hydrogen peroxide generated in peroxidase-coupled (Trinder) reactions, lowering results for analytes measured that way, such as cholesterol, triglyceride, uric acid and enzymatic creatinine [3].

**Lipaemia** interferes mostly by scattering light, which the analyser reads as absorbance. The turbidity comes mainly from the largest lipoprotein particles, chylomicrons and large very-low-density lipoproteins; smaller particles such as LDL and HDL do not make a sample turbid [6]. Lipaemia also displaces plasma water, which lowers sodium measured by indirect ion-selective electrodes (C1.4), and lipids float, so a sample can be non-uniform [6].

@interactive(l1-4-hil-spectra "L1.4 interactive · where haemoglobin, bilirubin and turbidity absorb")

Select 340 nm, the wavelength at which NADH-based enzyme assays are read. Turbidity and haemoglobin both add absorbance there; bilirubin adds relatively little.

One way to picture spectral interference: the analyser is listening for one voice in a room, at one pitch. An interferent that speaks at the same pitch is heard as part of that voice. An interferent at a different pitch is ignored, unless it changes the conversation chemically.

> **Go deeper · where the listening analogy breaks**
> Most assays measure a change in absorbance over time, or at two wavelengths, not a single reading. A constant background absorbance from an interferent can cancel out in those designs, which is why some assays tolerate high indices. Very high absorbance can still push the reading out of the photometer's linear range, and interferents that react chemically are not cancelled by any reading strategy [1,3].

> **Key idea**
> Haemolysis interferes by adding cell contents, by absorbing light, by reacting chemically and by dilution. Bilirubin interferes spectrally and with peroxidase reactions. Lipaemia scatters light and displaces plasma water.

### 3. Alert indices: the same sample, different decisions

Whether a given H, I or L index matters depends on the analyte and the method. Manufacturers test each assay with added interferents and publish the index above which the bias exceeds a stated limit: the **alert index** [1]. Laboratories verify these claims and set their own rules [1].

The EFLM working group recommends a three-tier approach for haemolysis based on two limits for each analyte [2]:

- **Bias within the analytically acceptable limit:** release the result.
- **Bias above the analytical limit but within the reference change value (RCV):** release with a comment describing the likely direction of bias and suggesting a new sample.
- **Bias above the RCV:** suppress the result and request a new sample.

The RCV is the smallest difference between two results that is likely to reflect a real change in the patient, given analytical and biological variation. A bias smaller than the RCV may be tolerable in an urgent setting; a larger one could change the clinical decision.

@interactive(l1-4-haemolysis-release "L1.4 interactive · release, comment or suppress [2,5]")

Move the free haemoglobin to about 1 g/L. LD is already beyond its RCV while sodium and glucose are unaffected: a single haemolysed sample can carry results that are reportable alongside ones that are not.

Correction formulas that adjust a result for the degree of haemolysis are discouraged because they are inaccurate and imprecise [2]. The safer path is to report what is reliable and recollect for what is not.

**Quick check.** A sample has an H-index below the alert index for sodium but above it for potassium. What should happen to each result? *Answer: **release the sodium**; comment on or suppress the potassium according to the size of the bias, and request a new sample.*

> **Key idea**
> Alert indices are analyte- and method-specific. A three-tier rule, based on analytical limits and the reference change value, decides whether each result is released, released with a comment, or suppressed.

### 4. In vitro or in vivo haemolysis

Most haemolysed samples are haemolysed after the blood leaves the vein; spurious haemolysis is the leading cause of unsuitable samples in clinical laboratories [2]. Common causes include collection through intravenous cannulas, small-gauge needles, difficult or prolonged draws, vigorous mixing, pneumatic tube transport and delays before separation. The joint EFLM–COLABIOCLI venous sampling recommendation sets out collection practices that reduce these errors, including gentle inversion of tubes [7].

In vivo haemolysis is different. Red cells are destroyed in the circulation (haemolytic anaemias, mechanical heart valves, severe burns, some infections and transfusion reactions), so the free haemoglobin is genuinely in the patient's plasma. A recollection will look the same. Here haemolysis is a clinical finding, and potassium and LD reflect the patient rather than the sample. Spectral interference still applies, though: methods affected by haemoglobin absorbance remain unreliable whatever the source.

@interactive(l1-4-haemolysis-origin "L1.4 interactive · in vitro or in vivo haemolysis?")

Load "Mechanical heart valve". Repeated recollection would only delay the results; the haemolysis is the answer.

### 5. Removing lipaemia

Unlike haemoglobin and bilirubin, lipid particles can usually be removed. High-speed centrifugation or ultracentrifugation floats the chylomicrons and large lipoproteins to the top, and the clear infranatant can be analysed [6]. Lipid-clearing reagents are an alternative, but they affect some analytes, so the removal method has to be chosen for the tests requested [6].

Some analytes cannot be measured after lipid removal, most obviously triglyceride and cholesterol, which are removed with the particles. The L-index result, and whether a cleared sample was used, should be recorded with the report.

@interactive(c1-4-ultracentrifuge "C1.4 visual · ultracentrifugation removes lipid before measurement")

The most common cause of lipaemia is a sample taken too soon after a meal; in hospital patients, parenteral lipid emulsions are another important cause [6].

**Quick check.** A sample with a high L-index is ultracentrifuged before measuring sodium, urea and creatinine. Why should triglyceride not be measured on the cleared sample? *Answer: **triglyceride is removed with the lipid particles**, so a result on the cleared sample would be falsely low.*

## The case

*Illustrative case; not a real patient.*

An emergency department registrar calls about a 64-year-old man with chest pain. Bloods were taken from a newly inserted intravenous cannula and sent by pneumatic tube. He has no history of kidney disease and takes no medicines that raise potassium. His ECG shows no signs of hyperkalaemia.

"His potassium's 6.8. Do I need to treat it now?"

> **Lab report card**
> Serum: Sodium 139 mmol/L · Potassium 6.8 mmol/L (3.5–5.2) · Creatinine 84 µmol/L · LD 610 U/L (120–250) · AST 58 U/L (< 40) · H-index 250 (about 2.5 g/L free haemoglobin on this analyser) · I-index and L-index within limits. Potassium comment: "Haemolysed sample; result may be falsely raised."

Work through the concepts above, then read on for what you need to answer the registrar.

## Supporting concepts

### Pseudohyperkalaemia without visible haemolysis

Not every falsely high potassium comes with a high H-index. Potassium can leak from cells without releasing haemoglobin: in samples left unseparated or refrigerated before separation, in samples contaminated with potassium EDTA from a full blood count tube drawn first, and in patients with very high platelet or white cell counts. A normal H-index does not rule these out; the pattern of results and the collection history do.

### In the lab

Table: Managing HIL interference in the laboratory

| Step | What to do | Watch out for |
| --- | --- | --- |
| Measure indices | Automated H, I and L indices on every suitable sample [2] | Visual grading is less reliable and cannot be audited |
| Know the limits | Alert indices per analyte and method, verified locally [1] | Manufacturer claims use their own bias criteria |
| Decide per result | Release, comment or suppress by analytical limit and RCV [2] | Suppressing all results on a sample loses usable data |
| No correction formulas | Report or recollect; do not adjust for haemolysis [2] | Formulas are imprecise and method-specific |
| Lipaemia | Ultracentrifuge or high-speed spin for unaffected analytes [6] | Do not report lipids on a cleared sample |
| Feedback | Track haemolysis rates by collection site and method | Cannula collections and tube systems are common sources |

> **Pre-analytical trap · the normal H-index with a high potassium**
> A potassium that does not fit the patient, with a normal H-index, is still possibly spurious. Check for EDTA contamination (a very low calcium and high potassium together), delayed separation, and very high cell counts before the result is acted on.

## Cracking the case

**Is the potassium reliable?** Probably not. The H-index of 250 indicates about 2.5 g/L of free haemoglobin. LD and AST, both abundant in red cells, are raised in proportion, which is the expected pattern of release from lysed cells [4,5].

**Is the haemolysis in vitro or in vivo?** The setting points to in vitro: a new cannula and pneumatic tube transport are recognised causes, and there is no clinical suggestion of haemolytic disease. A clean venepuncture sample will answer the question.

**What should the lab do with each result?** Sodium and creatinine are little affected at this level and can be released. Potassium, LD and AST are affected; whether each is commented on or suppressed depends on the laboratory's verified limits for its method [1,2].

So the answer to the registrar has three parts:

- **What the lab can say:** the potassium is likely to be falsely raised by haemolysis during collection; the ECG and history are consistent with that.
- **What it can't say:** that the true potassium is normal. Haemolysis adds potassium but does not exclude real hyperkalaemia, and no correction formula can give the true value [2].
- **What happens next:** an urgent venepuncture sample, collected without a cannula and walked to the lab if possible. The treatment decision remains clinical: if in doubt, the ECG and the repeat guide it.

On repeat by venepuncture, his potassium was 4.6 mmol/L, with an H-index within limits.

> **The principle to take with you**
> HIL interference is analyte- and method-specific. Use automated indices and verified alert limits to decide result by result, distinguish collection artefact from in vivo haemolysis, and never correct a result for haemolysis.

## Key takeaways

- The H, I and L indices are automated, semi-quantitative estimates of free haemoglobin, bilirubin and turbidity; they outperform visual inspection.
- Haemolysis interferes by releasing cell contents (potassium, LD, AST, phosphate), by spectral and chemical interference, and by dilution.
- Bilirubin interferes spectrally and with peroxidase-coupled reactions; lipaemia scatters light and displaces plasma water.
- Alert indices are specific to each analyte and method; a three-tier rule releases, comments on or suppresses each result.
- Correction formulas for haemolysis are discouraged.
- Most haemolysis occurs in vitro; in vivo haemolysis is a clinical finding, and recollection will not remove it.
- Lipaemia can often be removed by ultracentrifugation, but lipids themselves cannot then be measured.

## Try it

**Q1 · multiple choice.** Which mechanism explains a falsely high potassium in a haemolysed sample?

- A. Spectral interference at 340 nm
- B. Release of intracellular potassium
- C. Dilution by intracellular fluid
- D. Volume displacement by lipids

*Answer:* B. Red cells contain far more potassium than plasma, so **lysis releases it into the sample** [4].

**Q2 · short answer.** Why is an automated H-index preferred to visual inspection of the tube?

*Model answer:* It is **objective, semi-quantitative and recordable**, and it can be linked to analyte-specific alert limits. Visual inspection performs less well and depends on lighting, tube and observer [2].

**Q3 · multiple choice.** A patient with a mechanical heart valve has haemolysed samples on three consecutive days; haptoglobin is undetectable. What is the best response?

- A. Reject all samples until a non-haemolysed one arrives
- B. Apply a correction formula to the potassium
- C. Recognise in vivo haemolysis, report it, and interpret affected results accordingly
- D. Ultracentrifuge the samples

*Answer:* C. This is **in vivo haemolysis**: recollection will not help, and the free haemoglobin is a real finding. Spectrally affected methods remain unreliable [2].

**Q4 · short answer.** A lipaemic sample is sent for sodium, potassium, creatinine and triglyceride. How would you handle it?

*Model answer:* Measure **triglyceride on the original sample**; remove lipid by ultracentrifugation for the other tests, and record that a cleared sample was used. Sodium by indirect ISE is especially affected by lipaemia (C1.4) [6].

**Q5 · interpretation.** At a given H-index, the bias for potassium is above the analytical limit but below the reference change value. What does the three-tier approach recommend?

*Model answer:* **Release with a comment** stating that the result may be falsely raised by haemolysis, and suggest a new sample [2].

**Q6 · multiple choice.** Bilirubin lowers results in which type of reaction?

- A. Ion-selective electrode measurements
- B. Peroxidase-coupled (Trinder) reactions
- C. Flame photometry
- D. Freezing point osmometry

*Answer:* B. Bilirubin **reacts with the hydrogen peroxide** generated in peroxidase-coupled reactions, giving falsely low results [3].

## References

1. Clinical and Laboratory Standards Institute. Hemolysis, icterus, and lipemia/turbidity indices as indicators of interference in clinical laboratory analysis; approved guideline. CLSI document C56-A. Wayne (PA): CLSI; 2012. Available from: https://clsi.org/shop/standards/c56/
2. Lippi G, Cadamuro J, von Meyer A, Simundic AM. Practical recommendations for managing hemolyzed samples in clinical chemistry testing. Clin Chem Lab Med. 2018;56(5):718–27. doi:10.1515/cclm-2017-1104
3. Farrell CJ, Carter AC. Serum indices: managing assay interference. Ann Clin Biochem. 2016;53(5):527–38. doi:10.1177/0004563216643557
4. Dimeski G. Interference testing. Clin Biochem Rev. 2008;29 Suppl 1:S43–8. Available from: https://pmc.ncbi.nlm.nih.gov/articles/PMC2556582/
5. Lippi G, Salvagno GL, Montagnana M, Brocco G, Guidi GC. Influence of hemolysis on routine clinical chemistry testing. Clin Chem Lab Med. 2006;44(3):311–6. doi:10.1515/CCLM.2006.054
6. Nikolac N. Lipemia: causes, interference mechanisms, detection and management. Biochem Med (Zagreb). 2014;24(1):57–67. doi:10.11613/BM.2014.008
7. Simundic AM, Bölenius K, Cadamuro J, Church S, Cornes MP, van Dongen-Lases EC, et al. Joint EFLM-COLABIOCLI Recommendation for venous blood sampling. Clin Chem Lab Med. 2018;56(12):2015–38. doi:10.1515/cclm-2018-0602
