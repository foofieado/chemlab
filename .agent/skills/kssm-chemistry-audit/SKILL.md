---
name: kssm-chemistry-audit
description: >-
  Audits and authors Malaysian KSSM Chemistry Form 4 & Form 5 (SPM 4541) syllabus
  content in Mutiara ChemLab, covering DSKP (SK & SP) alignment, all 46 Amali Wajib
  and KPM safety/waste disposal protocols, SPM examiner marking scheme rules,
  bilingual BM/EN/DLP terminology, and PBD (TP1–TP6) / Klinik Asas mapping. Use
  when editing notes-t4.js, notes-t5.js, data.js, curriculum-kssm.js, diagrams.js,
  clinic-basic.js, quizzes-bank.js, chemquest/, spm-bank.js, or spm-pro.js.
---

# KSSM Chemistry (SPM 4541) Curriculum & Content Audit

Use this skill whenever reviewing, correcting, or adding chemistry notes, experiments, diagrams, quizzes, ChemQuest sets, Klinik Asas materials, or SPM Paper 1/2/3 questions across Mutiara ChemLab.

## 1. Content Map (Single Sources of Truth)

| Domain | Primary Files |
| :--- | :--- |
| 13 Chapters (`T4-B1`..`T4-B8`, `T5-B1`..`T5-B5`) & 46 Amali Wajib | [data.js](../../../data.js) |
| DSKP (`DEFAULT_DSKP`), Safety (`AMALI_SAFETY_MAP`), PBD TP1–TP6 & Clinic Map (`CHAPTER_CLINIC_MAP`) | [curriculum-kssm.js](../../../curriculum-kssm.js) |
| Form 4 & Form 5 Structured Notes | [notes-t4.js](../../../notes-t4.js), [notes-t5.js](../../../notes-t5.js) |
| Interactive SVG Chemical Diagrams | [diagrams.js](../../../diagrams.js) |
| Basic Clinic (Flashcards, Formula/Equation Workshop, 15-Q Pass Mission) | [clinic-basic.js](../../../clinic-basic.js) |
| Practice Quizzes & ChemQuest 2025 Banks | [quizzes-bank.js](../../../quizzes-bank.js), `chemquest/cq-t4-b1.js`..`cq-t5-b5.js` |
| SPM Paper 1/2/3, Periodic Table JAR, $E^\circ$ Table & 24 Examiner Traps | [spm-bank.js](../../../spm-bank.js), [spm-pro.js](../../../spm-pro.js) |

## 2. Five-Point KSSM & SPM 4541 Audit Checklist

### 1. DSKP Alignment (SK & SP)
- Confirm every chapter (`T4 Bab 1.0–8.0`, `T5 Bab 1.0–5.0`) aligns with the official KPM **DSKP Kimia Tingkatan 4 & 5** codes (`SK` and `SP`) defined in `DEFAULT_DSKP` inside [curriculum-kssm.js](../../../curriculum-kssm.js).
- Do not include outdated KBSM-only content that was removed from KSSM (or mark legacy comparisons explicitly), and ensure KSSM-specific additions (e.g., Standard Electrode Potential $E^\circ$ cell calculations, green technology & nanotechnology in T5 Bab 5, IUPAC naming of esters/carboxylic acids) are accurate.

### 2. Chemical & Mathematical Accuracy
- **Balanced equations:** Verify atom conservation and charge conservation in all chemical equations, ionic equations, and redox half-equations (anode oxidation / cathode reduction).
- **Standard SPM constants:** Use official SPM 4541 Relative Atomic Masses (`SPM_ELEMENTS` & `EXTRA_SPM_JAR` in [spm-pro.js](../../../spm-pro.js), e.g., `Cl = 35.5`, `Cu = 64`, `Fe = 56`, `Zn = 65`, `Ag = 108`, `Pb = 207`), molar volume (`22.4 dm³ mol⁻¹` at STP; `24 dm³ mol⁻¹` at room conditions), Avogadro constant ($6.02 \times 10^{23}\text{ mol}^{-1}$), and specific heat capacity of water ($c = 4.2\text{ J g}^{-1}\text{ }^\circ\text{C}^{-1}$).
- **SI / SPM units:** Use `mol dm⁻³`, `cm³`, `dm³`, `g mol⁻¹`, `kJ mol⁻¹`, `g cm⁻³`, `°C`, `V`. Always state `-` or `+` sign for thermochemical $\Delta H$ values (`-57.3 kJ mol⁻¹` for strong acid + strong alkali neutralisation).
- **IUPAC Nomenclature & Roman Numerals:** Include oxidation states for transition/variable-valency metals and oxyanions (e.g., *kuprum(II) sulfat* / *copper(II) sulphate*, *ferum(III) klorida* / *iron(III) chloride*, *kalium manganat(VII) berasid* / *acidified potassium manganate(VII)*).

### 3. SPM Examiner Marking Scheme Guardrails (24 Perangkap Skema)
Cross-check every explanation and Paper 2/3 model answer against the examiner traps in [spm-pro.js](../../../spm-pro.js):
- **Observation vs Inference:** Observations describe ONLY what is seen/felt/measured (e.g., *"gelembung gas tidak berwarna dibebaskan"* / *"colourless gas bubbles are released"*, *"mendakan biru terbentuk"*), NEVER naming the gas or chemical process inside an observation (put gas identity in inference).
- **Colour terminology:** Use **"tidak berwarna" / "colourless"** (never *"jernih"* / *"clear"* or *"putih"* / *"white"*) for colourless solutions like $\text{HCl}$, $\text{NaOH}$, $\text{ZnSO}_4$, $\text{NaCl}$. Reserve **"putih" / "white"** for solids/precipitates (e.g., $\text{MgO}$, $\text{BaSO}_4$, $\text{AgCl}$).
- **Apparatus & Paper 3 precision:** Burette readings to **2 d.p.** (`24.50 cm³`), measuring cylinder/pipette (`25.0 cm³`), thermometer (`0.5 °C` or `1.0 °C`), and explicitly state manipulated (`PM`), responding (`PB`), and constant (`PD`) variables with operational definitions (*definisi secara operasi*).
- **Redox & Electrochemistry:** State *menderma/menerima elektron* (donates/receives electrons) and change in oxidation number accurately; distinguish molten vs aqueous selective discharge ($E^\circ$, concentration of halide ions, active vs inert electrodes).

### 4. KPM Lab Safety & Chemical Waste Disposal (46 Amali Wajib)
- Every experiment in [data.js](../../../data.js) must have a matching entry in `AMALI_SAFETY_MAP` ([curriculum-kssm.js](../../../curriculum-kssm.js)) specifying:
  1. Hazardous chemicals & risk level (*Bahan Berbahaya & Risiko*)
  2. Mandatory PPE (*gogal keselamatan*, *sarung tangan nitril*, *kot makmal*, *kebuk wasap* for $\text{Cl}_2$, $\text{Br}_2$, $\text{NO}_2$, $\text{SO}_2$, concentrated acids, organic solvents)
  3. KPM-compliant waste disposal (*pelupusan sisa bahan kimia*, e.g., heavy metal salt bottles for $\text{Pb}^{2+}$/$\text{Cu}^{2+}$/$\text{Ag}^+$, organic waste bottle, neutralisation before sink disposal for dilute acids/alkalis).

### 5. Bilingual DLP (`BM§§EN`) & PBD Mastery Alignment
- Format bilingual strings using `BM§§EN` (via [bilingual.js](../../../bilingual.js)).
- Follow **KPM DLP British English** spelling: *sulphate*, *sulphur*, *colourless*, *aluminium*, *neutralisation*, *vulcanisation*, *catalyse*, *mould*, *vapour*, *ionisation*.
- Verify PBD band thresholds match across [curriculum-kssm.js](../../../curriculum-kssm.js), [spm-pro.js](../../../spm-pro.js), and [Code.gs](../../../google-apps-script/Code.gs):
  - `0%–39%` → `TP1–TP2` (auto-routes to matching Klinik Asas topic via `CHAPTER_CLINIC_MAP`)
  - `40%–69%` → `TP3–TP4` (Pengukuhan & Aplikasi)
  - `70%–100%` → `TP5–TP6` (Pengayaan & KBAT)
  - Single-TP `idMe` scale: `>=85 TP6`, `>=70 TP5`, `>=55 TP4`, `>=40 TP3`, `>=20 TP2`, `<20 TP1`.

## 3. Verification Checklist

1. Run `node --check <modified-file.js>` to confirm valid JS syntax.
2. Confirm chapter IDs (`T4-B1`..`T5-B5`) and amali IDs stay 100% synchronized across [data.js](../../../data.js), [curriculum-kssm.js](../../../curriculum-kssm.js), [simulations.js](../../../simulations.js), and `chemquest/cq-*.js`.
3. Verify no unmatched `§§` tokens, unescaped HTML entities inside strings, or broken quiz answer indices (`0..3`).
4. Bump the corresponding `?v=XX` query version in [index.html](../../../index.html).
