/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T4 Bab 6 (SP 6.11.1)
   Analisis Kualitatif Garam: Ujian Pengesahan Kation & Anion (Larutan Akueus)
   Menggunakan semula TestTube, Dropper & BunsenBurner daripada ApparatusLibrary
   (sifar geometri radas kaca baharu, sifar aset 3D luaran).
   Dieksport ke window.KIMIA_QUAL_ANALYSIS_3D untuk keserasian file:// & Netlify.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    rack: { pos: [0.08, 1.78, 3.65], target: [0.02, 1.18, 0.0] },
    overview: { pos: [0.0, 2.55, 5.75], target: [0.0, 1.25, 0.05] },
    burner: { pos: [-1.75, 2.65, 4.35], target: [-2.0, 2.25, 0.22] }
  };

  // Data Kation KSSM T4 Bab 6 (7 Kation Utama)
  const CATIONS = {
    Cu2: {
      id: "Cu2", formula: "Cu²⁺", name: "Ion Kuprum(II)", nameEn: "Copper(II) Ion", salt: "CuSO₄(ak)",
      initColor: 0x38bdf8, initOpacity: 0.56, initDesc: "Larutan biru muda", initDescEn: "Light blue solution",
      naohLittle: { ppt: true, color: 0x2563eb, text: "Mendakan biru Cu(OH)₂ terbentuk", textEn: "Blue precipitate of Cu(OH)₂ is formed" },
      naohExcess: { dissolve: false, solColor: 0x38bdf8, text: "Mendakan biru tidak larut dalam NaOH berlebihan", textEn: "Blue precipitate is insoluble in excess NaOH" },
      nh3Little: { ppt: true, color: 0x2563eb, text: "Mendakan biru Cu(OH)₂ terbentuk", textEn: "Blue precipitate of Cu(OH)₂ is formed" },
      nh3Excess: { dissolve: true, solColor: 0x1d4ed8, solOpacity: 0.88, text: "Mendakan biru larut dalam NH₃ berlebihan membentuk larutan biru tua", textEn: "Blue precipitate dissolves in excess NH₃ to form a dark blue solution" },
      confirmReagent: "NH3",
      confirmNote: "Mendakan biru larut dalam larutan NH₃ berlebihan membentuk larutan biru tua.",
      confirmNoteEn: "Blue precipitate dissolves in excess NH₃ solution to form a dark blue solution."
    },
    Fe2: {
      id: "Fe2", formula: "Fe²⁺", name: "Ion Ferum(II)", nameEn: "Iron(II) Ion", salt: "FeSO₄(ak)",
      initColor: 0x4ade80, initOpacity: 0.46, initDesc: "Larutan hijau pucat", initDescEn: "Pale green solution",
      naohLittle: { ppt: true, color: 0x15803d, text: "Mendakan hijau kotor Fe(OH)₂ terbentuk", textEn: "Dirty green precipitate of Fe(OH)₂ is formed" },
      naohExcess: { dissolve: false, solColor: 0x4ade80, text: "Mendakan hijau tidak larut dalam NaOH berlebihan", textEn: "Green precipitate is insoluble in excess NaOH" },
      nh3Little: { ppt: true, color: 0x15803d, text: "Mendakan hijau kotor Fe(OH)₂ terbentuk", textEn: "Dirty green precipitate of Fe(OH)₂ is formed" },
      nh3Excess: { dissolve: false, solColor: 0x4ade80, text: "Mendakan hijau tidak larut dalam NH₃ berlebihan", textEn: "Green precipitate is insoluble in excess NH₃" },
      confirmReagent: "K3FeCN6",
      confirmNote: "Dengan K₃[Fe(CN)₆], mendakan biru tua terbentuk (ujian pengesahan Fe²⁺).",
      confirmNoteEn: "With K₃[Fe(CN)₆], a dark blue precipitate is formed (confirmatory test for Fe²⁺)."
    },
    Fe3: {
      id: "Fe3", formula: "Fe³⁺", name: "Ion Ferum(III)", nameEn: "Iron(III) Ion", salt: "FeCl₃(ak)",
      initColor: 0xd97706, initOpacity: 0.54, initDesc: "Larutan kuning keperangan", initDescEn: "Brownish-yellow solution",
      naohLittle: { ppt: true, color: 0x92400e, text: "Mendakan perang Fe(OH)₃ terbentuk", textEn: "Brown precipitate of Fe(OH)₃ is formed" },
      naohExcess: { dissolve: false, solColor: 0xd97706, text: "Mendakan perang tidak larut dalam NaOH berlebihan", textEn: "Brown precipitate is insoluble in excess NaOH" },
      nh3Little: { ppt: true, color: 0x92400e, text: "Mendakan perang Fe(OH)₃ terbentuk", textEn: "Brown precipitate of Fe(OH)₃ is formed" },
      nh3Excess: { dissolve: false, solColor: 0xd97706, text: "Mendakan perang tidak larut dalam NH₃ berlebihan", textEn: "Brown precipitate is insoluble in excess NH₃" },
      confirmReagent: "KSCN",
      confirmNote: "Dengan larutan KSCN, larutan merah darah terbentuk (atau biru tua dengan K₄[Fe(CN)₆]).",
      confirmNoteEn: "With KSCN solution, a blood-red solution is formed (or dark blue with K₄[Fe(CN)₆])."
    },
    Pb2: {
      id: "Pb2", formula: "Pb²⁺", name: "Ion Plumbum(II)", nameEn: "Lead(II) Ion", salt: "Pb(NO₃)₂(ak)",
      initColor: 0xe0f2fe, initOpacity: 0.34, initDesc: "Larutan tidak berwarna", initDescEn: "Colourless solution",
      naohLittle: { ppt: true, color: 0xf8fafc, text: "Mendakan putih Pb(OH)₂ terbentuk", textEn: "White precipitate of Pb(OH)₂ is formed" },
      naohExcess: { dissolve: true, solColor: 0xe0f2fe, solOpacity: 0.36, text: "Mendakan putih larut dalam NaOH berlebihan membentuk larutan tidak berwarna", textEn: "White precipitate dissolves in excess NaOH to form a colourless solution" },
      nh3Little: { ppt: true, color: 0xf8fafc, text: "Mendakan putih Pb(OH)₂ terbentuk", textEn: "White precipitate of Pb(OH)₂ is formed" },
      nh3Excess: { dissolve: false, solColor: 0xe0f2fe, text: "Mendakan putih tidak larut dalam NH₃ berlebihan", textEn: "White precipitate is insoluble in excess NH₃" },
      confirmReagent: "KI",
      confirmNote: "Dengan larutan KI, mendakan kuning PbI₂ terbentuk; larut apabila dipanaskan dan membentuk hablur kuning berkilau (hujan emas) apabila disejukkan.",
      confirmNoteEn: "With KI solution, a yellow precipitate of PbI₂ is formed; dissolves on heating and forms shiny yellow crystals (golden rain) upon cooling."
    },
    Zn2: {
      id: "Zn2", formula: "Zn²⁺", name: "Ion Zink", nameEn: "Zinc Ion", salt: "ZnSO₄(ak)",
      initColor: 0xe0f2fe, initOpacity: 0.34, initDesc: "Larutan tidak berwarna", initDescEn: "Colourless solution",
      naohLittle: { ppt: true, color: 0xf8fafc, text: "Mendakan putih Zn(OH)₂ terbentuk", textEn: "White precipitate of Zn(OH)₂ is formed" },
      naohExcess: { dissolve: true, solColor: 0xe0f2fe, solOpacity: 0.36, text: "Mendakan putih larut dalam NaOH berlebihan membentuk larutan tidak berwarna", textEn: "White precipitate dissolves in excess NaOH to form a colourless solution" },
      nh3Little: { ppt: true, color: 0xf8fafc, text: "Mendakan putih Zn(OH)₂ terbentuk", textEn: "White precipitate of Zn(OH)₂ is formed" },
      nh3Excess: { dissolve: true, solColor: 0xe0f2fe, solOpacity: 0.36, text: "Mendakan putih larut dalam NH₃ berlebihan membentuk larutan tidak berwarna", textEn: "White precipitate dissolves in excess NH₃ to form a colourless solution" },
      confirmReagent: "NH3",
      confirmNote: "Satu-satunya kation mendakan putih yang larut dalam kedua-dua NaOH berlebihan DAN NH₃ berlebihan.",
      confirmNoteEn: "The only white-precipitate cation that dissolves in both excess NaOH AND excess NH₃."
    },
    Al3: {
      id: "Al3", formula: "Al³⁺", name: "Ion Aluminium", nameEn: "Aluminium Ion", salt: "Al(NO₃)₃(ak)",
      initColor: 0xe0f2fe, initOpacity: 0.34, initDesc: "Larutan tidak berwarna", initDescEn: "Colourless solution",
      naohLittle: { ppt: true, color: 0xf8fafc, text: "Mendakan putih Al(OH)₃ terbentuk", textEn: "White precipitate of Al(OH)₃ is formed" },
      naohExcess: { dissolve: true, solColor: 0xe0f2fe, solOpacity: 0.36, text: "Mendakan putih larut dalam NaOH berlebihan membentuk larutan tidak berwarna", textEn: "White precipitate dissolves in excess NaOH to form a colourless solution" },
      nh3Little: { ppt: true, color: 0xf8fafc, text: "Mendakan putih Al(OH)₃ terbentuk", textEn: "White precipitate of Al(OH)₃ is formed" },
      nh3Excess: { dissolve: false, solColor: 0xe0f2fe, text: "Mendakan putih tidak larut dalam NH₃ berlebihan", textEn: "White precipitate is insoluble in excess NH₃" },
      confirmReagent: "KI",
      confirmNote: "Larut dalam NaOH berlebihan, tidak larut dalam NH₃ berlebihan, dan TIADA mendakan kuning dengan larutan KI (membezakannya daripada Pb²⁺).",
      confirmNoteEn: "Dissolves in excess NaOH, insoluble in excess NH₃, and NO yellow precipitate with KI solution (distinguishes it from Pb²⁺)."
    },
    NH4: {
      id: "NH4", formula: "NH₄⁺", name: "Ion Ammonium", nameEn: "Ammonium Ion", salt: "NH₄Cl(ak)",
      initColor: 0xe0f2fe, initOpacity: 0.34, initDesc: "Larutan tidak berwarna", initDescEn: "Colourless solution",
      naohLittle: { ppt: false, color: 0xe0f2fe, text: "Tiada mendakan terbentuk. Panaskan campuran untuk membebaskan gas NH₃.", textEn: "No precipitate formed. Heat the mixture to release NH₃ gas." },
      naohExcess: { dissolve: true, solColor: 0xe0f2fe, solOpacity: 0.36, text: "Kekal larutan tidak berwarna. Apabila dipanaskan, gas NH₃ berbau sengit menukarkan litmus merah lembap kepada biru.", textEn: "Remains a colourless solution. When heated, pungent NH₃ gas turns moist red litmus paper blue." },
      nh3Little: { ppt: false, color: 0xe0f2fe, text: "Tiada perubahan / tiada mendakan terbentuk.", textEn: "No change / no precipitate formed." },
      nh3Excess: { dissolve: true, solColor: 0xe0f2fe, solOpacity: 0.36, text: "Tiada perubahan (larutan tidak berwarna).", textEn: "No change (colourless solution)." },
      confirmReagent: "Nessler",
      confirmNote: "Dengan Reagen Nessler, mendakan perang terbentuk; apabila dipanaskan dengan NaOH, gas NH₃ menukarkan kertas litmus merah lembap kepada biru.",
      confirmNoteEn: "With Nessler's Reagent, a brown precipitate is formed; when heated with NaOH, NH₃ gas turns moist red litmus paper blue."
    }
  };

  const CONFIRM_REAGENTS = {
    KI: { id: "KI", label: "Larutan KI", labelEn: "KI Solution", full: "Kalium Iodida (KI)", fullEn: "Potassium Iodide (KI)" },
    K3FeCN6: { id: "K3FeCN6", label: "K₃[Fe(CN)₆]", labelEn: "K₃[Fe(CN)₆]", full: "Kalium Heksasianoferat(III)", fullEn: "Potassium Hexacyanoferrate(III)" },
    K4FeCN6: { id: "K4FeCN6", label: "K₄[Fe(CN)₆]", labelEn: "K₄[Fe(CN)₆]", full: "Kalium Heksasianoferat(II)", fullEn: "Potassium Hexacyanoferrate(II)" },
    KSCN: { id: "KSCN", label: "Larutan KSCN", labelEn: "KSCN Solution", full: "Kalium Tiosianat (KSCN)", fullEn: "Potassium Thiocyanate (KSCN)" },
    Nessler: { id: "Nessler", label: "Reagen Nessler", labelEn: "Nessler's Reagent", full: "Reagen Nessler", fullEn: "Nessler's Reagent" }
  };

  // Hasil Ujian Pengesahan Spesifik (Langkah 4)
  function getConfirmOutcome(cationId, reagentId) {
    if (cationId === "Pb2" && reagentId === "KI") {
      return {
        positive: true, ppt: true, pptColor: 0xfacc15, solColor: 0xfef08a, solOpacity: 0.52, goldenRain: true,
        obs: "Mendakan kuning PbI₂ terbentuk! (Klik Panaskan & Sejukkan untuk uji hablur hujan emas)",
        obsEn: "Yellow precipitate of PbI₂ is formed! (Click Heat & Cool to test golden rain crystals)",
        inf: "Kehadiran ion Pb²⁺ disahkan (Pb²⁺ + 2I⁻ → PbI₂).",
        infEn: "Presence of Pb²⁺ ions confirmed (Pb²⁺ + 2I⁻ → PbI₂)."
      };
    }
    if (cationId === "Fe2" && reagentId === "K3FeCN6") {
      return {
        positive: true, ppt: true, pptColor: 0x1e3a8a, solColor: 0x1d4ed8, solOpacity: 0.72,
        obs: "Mendakan biru tua terbentuk serta-merta!",
        obsEn: "Dark blue precipitate is formed immediately!",
        inf: "Kehadiran ion Fe²⁺ disahkan dengan K₃[Fe(CN)₆].",
        infEn: "Presence of Fe²⁺ ions confirmed with K₃[Fe(CN)₆]."
      };
    }
    if (cationId === "Fe2" && reagentId === "K4FeCN6") {
      return {
        positive: true, ppt: true, pptColor: 0x93c5fd, solColor: 0xbae6fd, solOpacity: 0.58,
        obs: "Mendakan biru muda terbentuk.",
        obsEn: "Light blue precipitate is formed.",
        inf: "Menunjukkan kehadiran ion Fe²⁺ (biru muda dengan K₄[Fe(CN)₆]).",
        infEn: "Indicates presence of Fe²⁺ ions (light blue with K₄[Fe(CN)₆])."
      };
    }
    if (cationId === "Fe3" && reagentId === "K4FeCN6") {
      return {
        positive: true, ppt: true, pptColor: 0x1e3a8a, solColor: 0x1d4ed8, solOpacity: 0.78,
        obs: "Mendakan biru tua (Biru Prusia) terbentuk!",
        obsEn: "Dark blue precipitate (Prussian Blue) is formed!",
        inf: "Kehadiran ion Fe³⁺ disahkan dengan K₄[Fe(CN)₆].",
        infEn: "Presence of Fe³⁺ ions confirmed with K₄[Fe(CN)₆]."
      };
    }
    if (cationId === "Fe3" && reagentId === "KSCN") {
      return {
        positive: true, ppt: false, solColor: 0x991b1b, solOpacity: 0.88,
        obs: "Larutan merah darah pekat terbentuk!",
        obsEn: "Deep blood-red solution is formed!",
        inf: "Kehadiran ion Fe³⁺ disahkan dengan larutan KSCN.",
        infEn: "Presence of Fe³⁺ ions confirmed with KSCN solution."
      };
    }
    if (cationId === "Fe3" && reagentId === "K3FeCN6") {
      return {
        positive: false, ppt: false, solColor: 0x92400e, solOpacity: 0.62,
        obs: "Larutan perang kehijauan terbentuk (tiada mendakan biru tua).",
        obsEn: "Greenish-brown solution is formed (no dark blue precipitate).",
        inf: "Ion Fe²⁺ tidak hadir; konsisten dengan ion Fe³⁺.",
        infEn: "Fe²⁺ ions absent; consistent with Fe³⁺ ions."
      };
    }
    if (cationId === "NH4" && reagentId === "Nessler") {
      return {
        positive: true, ppt: true, pptColor: 0x9a3412, solColor: 0xd97706, solOpacity: 0.65,
        obs: "Mendakan perang terbentuk dengan Reagen Nessler!",
        obsEn: "Brown precipitate is formed with Nessler's Reagent!",
        inf: "Kehadiran ion ammonium, NH₄⁺ disahkan.",
        infEn: "Presence of ammonium ions, NH₄⁺ confirmed."
      };
    }
    if (cationId === "Al3" && reagentId === "KI") {
      return {
        positive: false, ppt: false, solColor: 0xe0f2fe, solOpacity: 0.36,
        obs: "Tiada perubahan / tiada mendakan kuning terbentuk.",
        obsEn: "No change / no yellow precipitate formed.",
        inf: "Ion Pb²⁺ tidak hadir; mengesahkan kehadiran ion Al³⁺.",
        infEn: "Pb²⁺ ions absent; confirms the presence of Al³⁺ ions."
      };
    }
    return {
      positive: false, ppt: false, solColor: CATIONS[cationId].initColor, solOpacity: CATIONS[cationId].initOpacity,
      obs: `Tiada tindak balas pengesahan positif dengan ${CONFIRM_REAGENTS[reagentId].label}.`,
      obsEn: `No positive confirmatory reaction with ${CONFIRM_REAGENTS[reagentId].labelEn}.`,
      inf: `Cuba reagen pengesahan yang khusus untuk ${CATIONS[cationId].formula}.`,
      infEn: `Try the specific confirmatory reagent for ${CATIONS[cationId].formula}.`
    };
  }

  // Data Anion KSSM T4 Bab 6 (4 Anion Utama — SP 6.11.1 Eksperimen 6.9)
  const ANIONS = {
    CO3: {
      id: "CO3", formula: "CO₃²⁻", name: "Ion Karbonat", nameEn: "Carbonate Ion", salt: "Na₂CO₃(ak)",
      steps: [
        { btn: "1. Tambah 2 cm³ Asid Hidroklorik (HCl 2.0 M)", btnEn: "1. Add 2 cm³ Hydrochloric Acid (2.0 M HCl)", obs: "Pembuakan gas tidak berwarna berlaku dengan cergas!", obsEn: "Effervescence of a colourless gas occurs vigorously!", inf: "Gas CO₂ dibebaskan (CO₃²⁻ + 2H⁺ → H₂O + CO₂).", infEn: "CO₂ gas is released (CO₃²⁻ + 2H⁺ → H₂O + CO₂)." },
        { btn: "2. Alirkan Gas ke dalam Air Kapur", btnEn: "2. Bubble Gas into Limewater", obs: "Air kapur di tabung uji sebelah bertukar menjadi keruh!", obsEn: "Limewater in the adjacent test tube turns chalky/cloudy!", inf: "Gas CO₂ disahkan → Kehadiran ion karbonat, CO₃²⁻ disahkan.", infEn: "CO₂ gas confirmed → Presence of carbonate ions, CO₃²⁻ confirmed." }
      ]
    },
    Cl: {
      id: "Cl", formula: "Cl⁻", name: "Ion Klorida", nameEn: "Chloride Ion", salt: "NaCl(ak)",
      steps: [
        { btn: "1. Tambah 2 cm³ Asid Nitrik (HNO₃ 2.0 M)", btnEn: "1. Add 2 cm³ Nitric Acid (2.0 M HNO₃)", obs: "Larutan kekal jernih (mengelakkan gangguan ion CO₃²⁻).", obsEn: "Solution remains clear (prevents interference from CO₃²⁻ ions).", inf: "Larutan diasidkan dengan HNO₃ 2.0 mol dm⁻³.", infEn: "Solution is acidified with 2.0 mol dm⁻³ HNO₃." },
        { btn: "2. Tambah 2 cm³ Larutan AgNO₃ 0.1 M", btnEn: "2. Add 2 cm³ 0.1 M AgNO₃ Solution", obs: "Mendakan putih tebal AgCl terbentuk!", obsEn: "Thick white precipitate of AgCl is formed!", inf: "Kehadiran ion klorida, Cl⁻ disahkan (Ag⁺ + Cl⁻ → AgCl).", infEn: "Presence of chloride ions, Cl⁻ confirmed (Ag⁺ + Cl⁻ → AgCl)." }
      ]
    },
    SO4: {
      id: "SO4", formula: "SO₄²⁻", name: "Ion Sulfat", nameEn: "Sulphate Ion", salt: "Na₂SO₄(ak)",
      steps: [
        { btn: "1. Tambah 2 cm³ Asid Hidroklorik (HCl 2.0 M)", btnEn: "1. Add 2 cm³ Hydrochloric Acid (2.0 M HCl)", obs: "Larutan kekal tidak berwarna (menyingkirkan gangguan ion CO₃²⁻).", obsEn: "Solution remains colourless (eliminates interference from CO₃²⁻ ions).", inf: "Larutan diasidkan dengan HCl 2.0 mol dm⁻³.", infEn: "Solution is acidified with 2.0 mol dm⁻³ HCl." },
        { btn: "2. Tambah 2 cm³ Larutan BaCl₂ 1.0 M", btnEn: "2. Add 2 cm³ 1.0 M BaCl₂ Solution", obs: "Mendakan putih tebal BaSO₄ terbentuk!", obsEn: "Thick white precipitate of BaSO₄ is formed!", inf: "Kehadiran ion sulfat, SO₄²⁻ disahkan (Ba²⁺ + SO₄²⁻ → BaSO₄).", infEn: "Presence of sulphate ions, SO₄²⁻ confirmed (Ba²⁺ + SO₄²⁻ → BaSO₄)." }
      ]
    },
    NO3: {
      id: "NO3", formula: "NO₃⁻", name: "Ion Nitrat", nameEn: "Nitrate Ion", salt: "NaNO₃(ak)",
      steps: [
        { btn: "1. Tambah 2 cm³ Asid Sulfurik (H₂SO₄ 1.0 M)", btnEn: "1. Add 2 cm³ Sulphuric Acid (1.0 M H₂SO₄)", obs: "Larutan kekal tidak berwarna.", obsEn: "Solution remains colourless.", inf: "Larutan diasidkan dengan H₂SO₄ 1.0 mol dm⁻³.", infEn: "Solution is acidified with 1.0 mol dm⁻³ H₂SO₄." },
        { btn: "2. Tambah 2 cm³ Larutan FeSO₄ 1.0 M & Goncang", btnEn: "2. Add 2 cm³ 1.0 M FeSO₄ Solution & Shake", obs: "Larutan bertukar hijau sangat pucat & digoncang sekata.", obsEn: "Solution turns very pale green & is shaken evenly.", inf: "Ion Fe²⁺ ditambah untuk persediaan Ujian Cincin Perang.", infEn: "Fe²⁺ ions are added in preparation for the Brown Ring Test." },
        { btn: "3. Condongkan Tabung & Titis H₂SO₄ Pekat Perlahan-lahan", btnEn: "3. Tilt Tube & Add Concentrated H₂SO₄ Slowly", obs: "Cincin perang terbentuk dengan jelas di antara dua lapisan cecair!", obsEn: "A brown ring is clearly formed between the two liquid layers!", inf: "Kehadiran ion nitrat, NO₃⁻ disahkan melalui Ujian Cincin Perang.", infEn: "Presence of nitrate ions, NO₃⁻ confirmed via the Brown Ring Test." }
      ]
    }
  };

  function injectStyles() {
    if (document.getElementById("qa3d-styles")) return;
    const style = document.createElement("style");
    style.id = "qa3d-styles";
    style.textContent = `
      .q3d-shell {
        background: linear-gradient(160deg, #0b1324 0%, #111c33 55%, #0f172a 100%);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 18px; padding: 16px; color: #e2e8f0;
        box-shadow: 0 18px 42px rgba(2, 6, 23, 0.45);
      }
      .q3d-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .q3d-badges { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
      .q3d-pill {
        font-size: 0.71rem; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase;
        padding: 4px 10px; border-radius: 999px;
        background: rgba(16, 185, 129, 0.16); border: 1px solid rgba(52, 211, 153, 0.45); color: #a7f3d0;
      }
      .q3d-mode-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
      .q3d-mode-btn {
        flex: 1 1 210px; border-radius: 11px; padding: 9px 12px; font-size: 0.82rem; font-weight: 800;
        cursor: pointer; border: 1px solid rgba(148, 163, 184, 0.28);
        background: rgba(15, 23, 42, 0.78); color: #cbd5e1; transition: all 0.16s ease;
      }
      .q3d-mode-btn.active {
        background: linear-gradient(135deg, #2563eb, #1d4ed8); border-color: #60a5fa; color: #fff;
        box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);
      }
      .q3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .q3d-cam-btn {
        background: rgba(30, 41, 59, 0.9); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 9px; padding: 6px 10px; font-size: 0.74rem; font-weight: 700; cursor: pointer;
      }
      .q3d-cam-btn.active { background: linear-gradient(135deg, #2563eb, #1d4ed8); border-color: #60a5fa; color: #fff; }

      .q3d-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(310px, 1fr); gap: 14px; align-items: start; }
      @media (max-width: 960px) { .q3d-grid { grid-template-columns: 1fr; } }

      .q3d-stage {
        position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden;
        background: radial-gradient(circle at 50% 25%, #1e3354 0%, #0b1324 100%);
        border: 1px solid rgba(148, 163, 184, 0.28); touch-action: none;
      }
      @media (max-width: 640px) { .q3d-stage { height: 375px; } }
      .q3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }

      .q3d-hud {
        position: absolute; top: 10px; right: 10px; z-index: 5;
        background: rgba(15, 23, 42, 0.88); backdrop-filter: blur(8px);
        border: 1px solid rgba(56, 189, 248, 0.45); border-radius: 11px;
        padding: 7px 11px; text-align: right; pointer-events: none; max-width: 230px;
      }
      .q3d-hud-k { font-size: 0.63rem; color: #7dd3fc; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
      .q3d-hud-v { font-family: 'JetBrains Mono', monospace; font-size: 0.92rem; font-weight: 800; color: #f8fafc; margin-top: 2px; }

      .q3d-hint {
        position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4;
        background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none;
      }

      .q3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .q3d-card {
        background: rgba(15, 23, 42, 0.84); border: 1px solid rgba(148, 163, 184, 0.24);
        border-radius: 13px; padding: 12px;
      }
      .q3d-card h4 { margin: 0 0 6px 0; font-size: 0.88rem; color: #f8fafc; }
      .q3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.45; }

      .q3d-chip-grid { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 7px; }
      .q3d-ion-btn {
        background: rgba(30, 41, 59, 0.92); color: #e2e8f0; border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 8px; padding: 6px 10px; font-size: 0.77rem; font-weight: 800; cursor: pointer;
        font-family: 'JetBrains Mono', monospace; transition: all 0.14s ease;
      }
      .q3d-ion-btn:hover { border-color: #38bdf8; color: #fff; }
      .q3d-ion-btn.active { background: #0284c7; border-color: #7dd3fc; color: #fff; }
      .q3d-ion-btn.amber.active { background: #d97706; border-color: #fde047; color: #111827; }

      .q3d-btn {
        border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.79rem;
        cursor: pointer; transition: all 0.16s ease; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      }
      .q3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .q3d-btn-primary { background: linear-gradient(135deg, #059669, #10b981); color: #fff; width: 100%; }
      .q3d-btn-blue { background: linear-gradient(135deg, #2563eb, #3b82f6); color: #fff; width: 100%; }
      .q3d-btn-amber { background: linear-gradient(135deg, #d97706, #f59e0b); color: #111827; width: 100%; }
      .q3d-btn-rose { background: linear-gradient(135deg, #e11d48, #f43f5e); color: #fff; width: 100%; }
      .q3d-btn-ghost { background: rgba(30, 41, 59, 0.9); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3); padding: 6px 10px; font-size: 0.73rem; }

      .q3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .q3d-alert.info { background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.42); color: #bae6fd; }
      .q3d-alert.success { background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(52, 211, 153, 0.45); color: #a7f3d0; }
      .q3d-alert.warn { background: rgba(245, 158, 11, 0.14); border: 1px solid rgba(245, 158, 11, 0.45); color: #fde68a; }

      .q3d-log-wrap { margin-top: 14px; background: rgba(9, 15, 30, 0.88); border: 1px solid rgba(148, 163, 184, 0.25); border-radius: 14px; padding: 13px; }
      .q3d-table { width: 100%; border-collapse: collapse; font-size: 0.75rem; margin-top: 8px; }
      .q3d-table th, .q3d-table td { border: 1px solid rgba(148, 163, 184, 0.22); padding: 6px 8px; text-align: left; }
      .q3d-table th { background: rgba(30, 41, 59, 0.92); color: #e2e8f0; }
      .q3d-table td { color: #cbd5e1; }
    `;
    document.head.appendChild(style);
  }

  function mountQualitativeAnalysisLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="q3d-shell"><div class="q3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui. Sila muat semula halaman (Ctrl+F5).<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found. Please reload the page (Ctrl+F5).</span></div></div>`;
      return () => {};
    }

    injectStyles();

    const state = {
      mode: "cation", // 'cation' | 'anion'
      // Kation
      cationId: "Cu2",
      mysteryMode: false,
      mysteryTarget: "Pb2",
      mysteryGuessed: null,
      reagent: "NaOH", // 'NaOH' | 'NH3'
      cationStep: 1, // 1=pilih, 2=sedikit ditambah, 3=berlebihan ditambah, 4=pengesahan
      heatedNH4: false,
      confirmReagent: "KI",
      confirmDone: false,
      goldenRainState: "none", // 'none' | 'ppt' | 'hot' | 'cool'
      // Anion
      anionId: "CO3",
      anionStep: 0, // 0..steps.length
      // 3D target visual state
      liqColor: new THREE.Color(CATIONS.Cu2.initColor),
      liqOpacity: CATIONS.Cu2.initOpacity,
      pptVisible: false,
      pptAmount: 0, // 0..1
      pptColor: new THREE.Color(0x2563eb),
      sparkleGold: false,
      bubblesActive: false,
      limeCloudy: 0, // 0..1
      tubeTilted: false,
      brownRingAlpha: 0, // 0..1
      acidBottomAlpha: 0, // 0..1
      burnerOn: false,
      litmusVisible: false,
      litmusBlue: 0, // 0=merah, 1=biru
      dropAnim: 0, // 0..1 animasi penitis
      logs: [],
      feedback: null
    };

    container.innerHTML = `
      <div class="q3d-shell">
        <div class="q3d-header">
          <div>
            <div class="q3d-badges">
              <span class="q3d-pill">Eksperimen Wajib T4 Bab 6 • 3D (SP 6.11.1) <em class="bi-en-inline">Compulsory Exp F4 Ch 6 (LS 6.11.1)</em></span>
              <span id="q3ModePill" class="q3d-pill" style="background:rgba(56,189,248,0.16);border-color:rgba(56,189,248,0.45);color:#bae6fd;">Bahagian A: Ujian Kation <em class="bi-en-inline">Part A: Cation Tests</em></span>
            </div>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Analisis Kualitatif Garam: Ujian Pengesahan Kation &amp; Anion<span class="bi-en">Qualitative Analysis of Salts: Confirmatory Tests for Cations &amp; Anions</span></h3>
          </div>
          <div class="q3d-cam-bar">
            <button type="button" class="q3d-cam-btn active" data-cam="rack">🧪 Zum Rak Tabung Uji <em class="bi-en-inline">Test Tube Rack</em></button>
            <button type="button" class="q3d-cam-btn" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="q3d-cam-btn" data-cam="burner">🔥 Zum Penunu Bunsen <em class="bi-en-inline">Bunsen Burner</em></button>
          </div>
        </div>

        <div class="q3d-mode-bar">
          <button type="button" id="q3ModeCation" class="q3d-mode-btn active">⚗️ Bahagian A: Ujian Kation (7 Kation + Pengesahan)<span class="bi-en">Part A: Cation Tests (7 Cations + Confirmatory)</span></button>
          <button type="button" id="q3ModeAnion" class="q3d-mode-btn">🧪 Bahagian B: Ujian Anion (CO₃²⁻, Cl⁻, SO₄²⁻, NO₃⁻)<span class="bi-en">Part B: Anion Tests (CO₃²⁻, Cl⁻, SO₄²⁻, NO₃⁻)</span></button>
        </div>

        <div class="q3d-grid">
          <div class="q3d-stage" id="q3StageWrap">
            <div class="q3d-hud">
              <div class="q3d-hud-k" id="q3HudK">SAMPEL AKTIF / ACTIVE SAMPLE</div>
              <div class="q3d-hud-v" id="q3HudV">Cu²⁺ • CuSO₄(ak)</div>
            </div>
            <div class="q3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik penitis dalam ruang 3D atau guna panel prosedur <em class="bi-en-inline">Drag to orbit • Scroll/Pinch to zoom • Click dropper in 3D or use procedure panel</em></div>
          </div>

          <div class="q3d-panel">
            <div id="q3FeedbackSlot"></div>
            <div class="q3d-card" id="q3SelectorCard"></div>
            <div class="q3d-card" id="q3ActionCard"></div>
          </div>
        </div>

        <div class="q3d-log-wrap">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <h4 style="margin:0;font-size:0.9rem;color:#fde68a;">📋 Jadual Pemerhatian &amp; Inferens (Analisis Kualitatif KSSM)<span class="bi-en">Observation &amp; Inference Table (KSSM Qualitative Analysis)</span></h4>
            <button type="button" id="q3ClearLogBtn" class="q3d-btn q3d-btn-ghost">🗑️ Kosongkan Rekod <em class="bi-en-inline">Clear Log</em></button>
          </div>
          <table class="q3d-table">
            <thead>
              <tr>
                <th style="width:18%;">Sampel <em class="bi-en-inline">Sample</em></th>
                <th style="width:24%;">Ujian / Reagen <em class="bi-en-inline">Test / Reagent</em></th>
                <th style="width:30%;">Pemerhatian <em class="bi-en-inline">Observation</em></th>
                <th style="width:28%;">Inferens <em class="bi-en-inline">Inference</em></th>
              </tr>
            </thead>
            <tbody id="q3LogBody"></tbody>
          </table>
        </div>
      </div>
    `;

    const stageWrap = container.querySelector("#q3StageWrap");
    const modePill = container.querySelector("#q3ModePill");
    const hudK = container.querySelector("#q3HudK");
    const hudV = container.querySelector("#q3HudV");
    const feedbackSlot = container.querySelector("#q3FeedbackSlot");
    const selectorCard = container.querySelector("#q3SelectorCard");
    const actionCard = container.querySelector("#q3ActionCard");
    const logBody = container.querySelector("#q3LogBody");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.032);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 470);
    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 60);
    camera.position.set(...CAM_PRESETS.rack.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w0, h0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    stageWrap.insertBefore(renderer.domElement, stageWrap.firstChild);

    const envRT = APP.createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(...CAM_PRESETS.rack.target);
    controls.minDistance = 2.0;
    controls.maxDistance = 10.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4.5, 8.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-5.0, 5.0, -4.0);
    scene.add(rimLight);

    // 1. Meja makmal
    scene.add(APP.createLabBench());

    // 2. Rak Tabung Uji Kayu (memegang 3 tabung uji daripada ApparatusLibrary)
    const rackGroup = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x785032, roughness: 0.65, metalness: 0.05 });
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.10, 0.85), woodMat);
    rackBase.position.y = 0.05;
    rackBase.castShadow = true;
    rackBase.receiveShadow = true;
    rackGroup.add(rackBase);

    [-1.28, 1.28].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.18, 0.52), woodMat);
      post.position.set(px, 0.64, 0);
      post.castShadow = true;
      rackGroup.add(post);
    });

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.09, 0.58), woodMat);
    topRail.position.set(0, 1.22, 0);
    topRail.castShadow = true;
    rackGroup.add(topRail);

    // Lubang gelang gelap atas rak
    const holeMat = new THREE.MeshBasicMaterial({ color: 0x1e130c });
    [-0.86, 0.0, 0.86].forEach((hx) => {
      const hole = new THREE.Mesh(new THREE.RingGeometry(0.20, 0.24, 24), holeMat);
      hole.rotation.x = -Math.PI / 2;
      hole.position.set(hx, 1.27, 0);
      rackGroup.add(hole);
    });
    scene.add(rackGroup);

    // 3. Tabung Uji Utama (tengah rak, boleh dicondongkan & dipindahkan ke penunu Bunsen)
    // Menggunakan semula createInvertedTestTube daripada ApparatusLibrary (diterbalikkan tegak)
    const mainTubePivot = new THREE.Group();
    mainTubePivot.position.set(0.0, 0.14, 0.0);
    scene.add(mainTubePivot);

    const mainGlassShell = APP.createInvertedTestTube();
    mainGlassShell.group.rotation.z = Math.PI; // Mulut di atas!
    mainGlassShell.group.scale.set(1.26, 1.26, 1.26);
    mainGlassShell.group.position.set(0, 2.08, 0);
    // Sembunyikan air/gas dalaman asal supaya kita kawal lapisan tindak balas kualitatif yang tepat
    mainGlassShell.setGasFraction(0.88);
    mainGlassShell.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry") {
        // Kekalkan dinding luar kaca, sorok silinder air dalaman asal
        if (c.renderOrder === 3) c.visible = false;
      }
    });
    mainTubePivot.add(mainGlassShell.group);

    // Larutan akueus utama di dalam tabung uji tengah
    const mainLiqMat = new THREE.MeshPhysicalMaterial({
      color: CATIONS.Cu2.initColor,
      roughness: 0.12,
      metalness: 0.0,
      transparent: true,
      opacity: CATIONS.Cu2.initOpacity,
      ior: 1.33,
      depthWrite: false
    });
    const mainLiqMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.152, 0.92, 28), mainLiqMat);
    mainLiqMesh.position.y = 0.56;
    mainLiqMesh.renderOrder = 3;
    mainTubePivot.add(mainLiqMesh);

    const mainBottomCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.152, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      mainLiqMat
    );
    mainBottomCap.position.y = 0.11;
    mainBottomCap.renderOrder = 3;
    mainTubePivot.add(mainBottomCap);

    // Lapisan H₂SO₄ pekat (dasar) + Cincin Perang (sempadan antara dua lapisan) untuk NO₃⁻
    const acidLayerMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc, roughness: 0.08, transparent: true, opacity: 0.0, depthWrite: false
    });
    const acidLayerMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.153, 0.150, 0.42, 24), acidLayerMat);
    acidLayerMesh.position.y = 0.31;
    acidLayerMesh.renderOrder = 4;
    mainTubePivot.add(acidLayerMesh);

    const brownRingMat = new THREE.MeshStandardMaterial({
      color: 0x5c2608, roughness: 0.55, metalness: 0.05, transparent: true, opacity: 0.0
    });
    const brownRingMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.157, 0.157, 0.11, 28), brownRingMat);
    brownRingMesh.position.y = 0.54;
    brownRingMesh.renderOrder = 5;
    mainTubePivot.add(brownRingMesh);

    // Kumpulan Mendakan 3D (dasar padat + flok terampai + kilauan hujan emas PbI₂)
    const pptGroup = new THREE.Group();
    const pptMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb, roughness: 0.86, metalness: 0.04, transparent: true, opacity: 0.0
    });
    const pptBed = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.142, 0.28, 24), pptMat);
    pptBed.position.y = 0.24;
    pptGroup.add(pptBed);

    const pptFlocs = [];
    const flocGeo = new THREE.DodecahedronGeometry(0.036, 0);
    for (let i = 0; i < 18; i++) {
      const f = new THREE.Mesh(flocGeo, pptMat);
      const a = (i / 18) * Math.PI * 2;
      const r = 0.03 + (i % 4) * 0.028;
      f.position.set(Math.cos(a) * r, 0.18 + (i % 6) * 0.12, Math.sin(a) * r);
      f.userData = { baseY: f.position.y, phase: i * 0.65 };
      pptGroup.add(f);
      pptFlocs.push(f);
    }
    mainTubePivot.add(pptGroup);

    // Kilauan hablur kuning emas (PbI₂ hujan emas apabila disejukkan)
    const goldSpangles = [];
    const spGeo = new THREE.OctahedronGeometry(0.024, 0);
    const spMat = new THREE.MeshStandardMaterial({
      color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.65, roughness: 0.18, metalness: 0.85
    });
    for (let i = 0; i < 20; i++) {
      const s = new THREE.Mesh(spGeo, spMat);
      s.visible = false;
      s.userData = { a: i * 1.1, r: 0.02 + (i % 5) * 0.024, speed: 0.28 + (i % 4) * 0.08, p: (i * 0.17) % 1 };
      mainTubePivot.add(s);
      goldSpangles.push(s);
    }

    // Gelembung gas (CO₂ / pemanasan NH₄⁺)
    const gasBubbles = [];
    const gBubGeo = new THREE.SphereGeometry(0.019, 8, 8);
    const gBubMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.82 });
    for (let i = 0; i < 16; i++) {
      const b = new THREE.Mesh(gBubGeo, gBubMat);
      b.visible = false;
      b.userData = { a: i * 0.9, r: 0.02 + (i % 4) * 0.028, speed: 0.65 + (i % 4) * 0.2, p: (i * 0.19) % 1 };
      mainTubePivot.add(b);
      gasBubbles.push(b);
    }

    // Kertas litmus merah lembap dua-zon di mulut tabung uji (ujian gas NH₃: Merah → BIRU!)
    const litmus = APP.createLitmusPaper({
      initialColor: "red",
      width: 0.16,
      height: 0.48,
      tweezersSide: "right",
      withTag: true,
      tagOffset: [0.0, 0.42, 0.08]
    });
    const litmusStrip = litmus.group;
    litmusStrip.position.set(0.85, 2.34, 0.06);
    litmusStrip.rotation.z = 0.10;
    litmusStrip.visible = false;
    mainTubePivot.add(litmusStrip);
    let litmusAnimT = 0;

    // 4. Tabung Uji Kiri (Sampel Asal Kawalan — Reuse TestTube)
    const refTubeGroup = new THREE.Group();
    refTubeGroup.position.set(-0.86, 0.14, 0.0);
    const refTube = APP.createInvertedTestTube();
    refTube.group.rotation.z = Math.PI;
    refTube.group.scale.set(1.12, 1.12, 1.12);
    refTube.group.position.set(0, 1.88, 0);
    refTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false;
    });
    refTubeGroup.add(refTube.group);
    const refLiqMat = new THREE.MeshPhysicalMaterial({
      color: CATIONS.Cu2.initColor, roughness: 0.14, transparent: true, opacity: 0.56, ior: 1.33, depthWrite: false
    });
    const refLiqMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.136, 0.132, 0.78, 24), refLiqMat);
    refLiqMesh.position.y = 0.48;
    refLiqMesh.renderOrder = 3;
    refTubeGroup.add(refLiqMesh);
    scene.add(refTubeGroup);

    // 5. Tabung Uji Kanan (Air Kapur untuk Ujian CO₃²⁻ — Reuse TestTube)
    const limeTubeGroup = new THREE.Group();
    limeTubeGroup.position.set(0.86, 0.14, 0.0);
    const limeTube = APP.createInvertedTestTube();
    limeTube.group.rotation.z = Math.PI;
    limeTube.group.scale.set(1.12, 1.12, 1.12);
    limeTube.group.position.set(0, 1.88, 0);
    limeTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false;
    });
    limeTubeGroup.add(limeTube.group);
    const limeLiqMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe, roughness: 0.16, transparent: true, opacity: 0.42, ior: 1.33, depthWrite: false
    });
    const limeLiqMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.136, 0.132, 0.78, 24), limeLiqMat);
    limeLiqMesh.position.y = 0.48;
    limeLiqMesh.renderOrder = 3;
    limeTubeGroup.add(limeLiqMesh);
    scene.add(limeTubeGroup);

    // Salur penghantar kaca (muncul semasa ujian CO₃²⁻ menyambung tabung tengah ke air kapur)
    const deliveryCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 1.88, 0.0),
      new THREE.Vector3(0.0, 2.48, 0.0),
      new THREE.Vector3(0.43, 2.66, 0.0),
      new THREE.Vector3(0.86, 2.48, 0.0),
      new THREE.Vector3(0.86, 0.72, 0.0)
    ]);
    const deliveryTube = new THREE.Mesh(
      new THREE.TubeGeometry(deliveryCurve, 32, 0.024, 10, false),
      APP.createGlassMaterial({ opacity: 0.55 })
    );
    deliveryTube.visible = false;
    scene.add(deliveryTube);

    const stopperMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.13, 0.16, 20),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    stopperMesh.position.set(0.0, 2.18, 0.0);
    stopperMesh.visible = false;
    scene.add(stopperMesh);

    // 6. Botol Penitis Reagen (Reuse DropperBottle daripada ApparatusLibrary)
    const dropperBot = APP.createDropperBottle();
    dropperBot.group.position.set(2.05, 0.0, 0.35);
    scene.add(dropperBot.group);

    const fallingDrop = APP.createDropletMesh(0x7dd3fc, 0.036);
    scene.add(fallingDrop);

    // 7. Penunu Bunsen (Reuse BunsenBurner daripada ApparatusLibrary)
    const burner = APP.createBunsenBurner();
    burner.group.position.set(-2.05, 0.0, 0.25);
    burner.group.scale.set(0.82, 0.82, 0.82);
    scene.add(burner.group);

    // 8. Papan Label 3D Jelas untuk Semua Tabung Uji & Stesen
    const refTubeSign = APP.createLabelSign("Kawalan / Control", "CuSO₄(ak) • 2 cm³", {
      width: 0.78,
      height: 0.30,
      borderColor: "#94a3b8"
    });
    refTubeSign.mesh.position.set(-0.88, 0.18, 0.64);
    refTubeSign.mesh.rotation.x = -0.42;
    scene.add(refTubeSign.mesh);

    const mainTubeSign = APP.createLabelSign("Tabung Uji / Test Tube", "Cu²⁺ • 2 cm³", {
      width: 0.84,
      height: 0.30,
      borderColor: "#38bdf8"
    });
    mainTubeSign.mesh.position.set(0.0, 0.18, 0.64);
    mainTubeSign.mesh.rotation.x = -0.42;
    scene.add(mainTubeSign.mesh);

    const limeTubeSign = APP.createLabelSign("Air Kapur / Limewater", "Ca(OH)₂(ak)", {
      width: 0.78,
      height: 0.30,
      borderColor: "#a7f3d0"
    });
    limeTubeSign.mesh.position.set(0.88, 0.18, 0.64);
    limeTubeSign.mesh.rotation.x = -0.42;
    scene.add(limeTubeSign.mesh);

    const dropperSign = APP.createLabelSign("Penitis / Dropper", "NaOH 2.0 M", {
      width: 1.05,
      height: 0.34,
      borderColor: "#facc15"
    });
    dropperSign.mesh.position.set(2.05, 0.19, 0.94);
    dropperSign.mesh.rotation.x = -0.42;
    scene.add(dropperSign.mesh);

    const burnerSign = APP.createLabelSign("Penunu Bunsen / Burner", "Haba & Gas / Heat & Gas", {
      width: 1.18,
      height: 0.34,
      borderColor: "#f97316"
    });
    burnerSign.mesh.position.set(-2.05, 0.19, 0.94);
    burnerSign.mesh.rotation.x = -0.42;
    scene.add(burnerSign.mesh);

    // 9. Tangan Makmal Bersarung Tangan Biru 3D (AutoLabHand)
    // Nota: APP.createLitmusPaper sudah mempunyai tangan bersarung tangan terbina dalam.
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.74, side: "right" });
    autoHand.register(dropperBot.dropperGroup, {
      offset: [0.02, 0.54, 0.02],
      rot: [0.12, -0.25, 0.08],
      pose: "pinch",
      scale: 0.88,
      priority: 3,
      activeFn: () => state.dropAnim > 0
    });
    autoHand.register(mainTubePivot, {
      offset: [0.08, 1.65, 0.06],
      rot: [0.08, -0.2, -0.15],
      pose: "grip",
      scale: 0.88,
      priority: 2,
      activeFn: () => (state.burnerOn && !state.litmusVisible) || state.tubeTilted
    });

    // Kamera preset animasi
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = {
        fromPos: camera.position.clone(),
        toPos: new THREE.Vector3(...p.pos),
        fromTgt: controls.target.clone(),
        toTgt: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".q3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-cam") === key);
      });
    }
    container.querySelectorAll(".q3d-cam-btn").forEach((b) => {
      b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam")));
    });

    // ======================== LOGIK & UI ========================
    function activeCationKey() {
      return state.mysteryMode ? state.mysteryTarget : state.cationId;
    }

    function addLog(sampleLabel, testName, obs, inf) {
      state.logs.unshift({ sampleLabel, testName, obs, inf });
      if (state.logs.length > 14) state.logs.pop();
      renderLogs();
    }

    function renderLogs() {
      if (!state.logs.length) {
        logBody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#94a3b8;padding:12px;">Belum ada ujian direkodkan. Jalankan langkah pertama untuk mula merekod pemerhatian &amp; inferens.<span class="bi-en">No tests recorded yet. Run the first step to start recording observations &amp; inferences.</span></td></tr>`;
        return;
      }
      logBody.innerHTML = state.logs
        .map((r) => `
          <tr>
            <td><strong>${r.sampleLabel}</strong></td>
            <td>${r.testName}</td>
            <td>${r.obs}</td>
            <td style="color:#a7f3d0;">${r.inf}</td>
          </tr>
        `)
        .join("");
    }

    function setFeedback(type, html) {
      state.feedback = html ? { type, html } : null;
      feedbackSlot.innerHTML = state.feedback
        ? `<div class="q3d-alert ${state.feedback.type}">${state.feedback.html}</div>`
        : "";
    }

    function resetTubeVisuals() {
      const isCat = state.mode === "cation";
      const c = CATIONS[activeCationKey()];
      state.liqColor.setHex(isCat ? c.initColor : 0xe0f2fe);
      state.liqOpacity = isCat ? c.initOpacity : 0.36;
      state.pptVisible = false;
      state.pptAmount = 0;
      state.sparkleGold = false;
      state.bubblesActive = false;
      state.limeCloudy = 0;
      state.tubeTilted = false;
      state.brownRingAlpha = 0;
      state.acidBottomAlpha = 0;
      state.burnerOn = false;
      state.litmusVisible = false;
      state.litmusBlue = 0;
      litmusAnimT = 0;
      litmusStrip.position.set(0.85, 2.34, 0.06);
      litmus.setOriginalColor("red");
      litmus.setTag("LITMUS MERAH / RED", "#f87171");
      state.heatedNH4 = false;
      state.confirmDone = false;
      state.goldenRainState = "none";
      burner.setLit(false);
      refLiqMat.color.setHex(isCat ? c.initColor : 0xe0f2fe);
      refLiqMat.opacity = isCat ? c.initOpacity : 0.36;
      limeLiqMat.color.setHex(0xe0f2fe);
      limeLiqMat.opacity = 0.42;
      deliveryTube.visible = false;
      stopperMesh.visible = false;
    }

    function triggerDropperAnim() {
      state.dropAnim = 0.01;
      autoHand.pulse(dropperBot.dropperGroup, 1.05);
    }

    function renderUI() {
      const isCat = state.mode === "cation";
      container.querySelector("#q3ModeCation").classList.toggle("active", isCat);
      container.querySelector("#q3ModeAnion").classList.toggle("active", !isCat);
      modePill.innerHTML = isCat
        ? `Bahagian A: Ujian Kation <em class="bi-en-inline">Part A: Cation Tests</em>`
        : `Bahagian B: Ujian Anion <em class="bi-en-inline">Part B: Anion Tests</em>`;

      if (isCat) {
        const c = CATIONS[activeCationKey()];
        hudK.textContent = state.mysteryMode ? "SAMPEL MISTERI X / MYSTERY X" : "SAMPEL KATION / CATION SAMPLE";
        hudV.textContent = state.mysteryMode
          ? (state.mysteryGuessed === state.mysteryTarget ? `✓ Misteri / Mystery X = ${c.formula}` : `Misteri / Mystery X (${c.initDesc} / ${c.initDescEn})`)
          : `${c.formula} • ${c.salt}`;
        refTubeSign.setText("Kawalan / Control", state.mysteryMode ? "Misteri/Myst. X (2 cm³)" : `${c.salt}`, "#94a3b8");
        mainTubeSign.setText("Tabung Uji / Test Tube", state.mysteryMode ? "Misteri/Myst. X (2 cm³)" : `${c.formula} • 2 cm³`, "#38bdf8");
        dropperSign.setText(
          "Penitis / Dropper",
          state.cationStep === 4 ? CONFIRM_REAGENTS[state.confirmReagent].label : `${state.reagent} 2.0 M`,
          "#facc15"
        );

        // Kad Pemilih Kation & Bahan Uji
        const catBtns = Object.values(CATIONS)
          .map((item) => `<button type="button" class="q3d-ion-btn ${!state.mysteryMode && state.cationId === item.id ? "active" : ""}" data-cat="${item.id}">${item.formula}</button>`)
          .join("");

        selectorCard.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <h4 style="margin:0;">Langkah 1: Pilih Larutan Garam &amp; Bahan Uji<span class="bi-en">Step 1: Select Salt Solution &amp; Reagent</span></h4>
            <button type="button" id="q3NewTubeBtn" class="q3d-btn q3d-btn-ghost">🧪 Tabung Baru <em class="bi-en-inline">New Tube</em></button>
          </div>
          <div class="q3d-chip-grid">
            ${catBtns}
            <button type="button" id="q3MystBtn" class="q3d-ion-btn amber ${state.mysteryMode ? "active" : ""}">❓ Misteri X <em class="bi-en-inline">Mystery X</em></button>
          </div>
          <div style="margin-top:9px;font-size:0.74rem;color:#94a3b8;font-weight:700;">PILIH BAHAN UJI ALKALI (LANGKAH 2 &amp; 3): <em class="bi-en-inline">SELECT ALKALI REAGENT (STEPS 2 &amp; 3)</em></div>
          <div class="q3d-chip-grid">
            <button type="button" class="q3d-ion-btn ${state.reagent === "NaOH" ? "active" : ""}" data-reag="NaOH">NaOH 2.0 M</button>
            <button type="button" class="q3d-ion-btn ${state.reagent === "NH3" ? "active" : ""}" data-reag="NH3">NH₃ 2.0 M</button>
          </div>
        `;

        selectorCard.querySelectorAll("[data-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.mysteryMode = false;
            state.cationId = btn.getAttribute("data-cat");
            state.cationStep = 1;
            resetTubeVisuals();
            setCameraPreset("rack");
            const sel = CATIONS[state.cationId];
            setFeedback("info", `🧪 Sampel baharu: <strong>${sel.name} (${sel.salt})</strong> — ${sel.initDesc}.<span class="bi-en">New sample: <strong>${sel.nameEn} (${sel.salt})</strong> — ${sel.initDescEn}.</span>`);
            renderUI();
          });
        });

        selectorCard.querySelector("#q3MystBtn").addEventListener("click", () => {
          const pool = ["Cu2", "Fe2", "Fe3", "Pb2", "Zn2", "Al3", "NH4"];
          state.mysteryMode = true;
          state.mysteryTarget = pool[Math.floor(Math.random() * pool.length)];
          state.mysteryGuessed = null;
          state.cationStep = 1;
          resetTubeVisuals();
          setCameraPreset("rack");
          setFeedback("warn", `❓ <strong>Cabaran Sampel Misteri X!</strong> Jalankan ujian NaOH, NH₃ dan reagen pengesahan untuk mengenal pasti kation misteri.<span class="bi-en"><strong>Mystery Sample X Challenge!</strong> Run NaOH, NH₃ and confirmatory reagent tests to identify the mystery cation.</span>`);
          renderUI();
        });

        selectorCard.querySelectorAll("[data-reag]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.reagent = btn.getAttribute("data-reag");
            state.cationStep = 1;
            resetTubeVisuals();
            setFeedback("info", `💧 Bahan uji ditukar kepada <strong>Larutan ${state.reagent}</strong>. Klik Langkah 2 untuk menambah sedikit demi sedikit.<span class="bi-en">Reagent switched to <strong>${state.reagent} Solution</strong>. Click Step 2 to add a few drops.</span>`);
            renderUI();
          });
        });

        selectorCard.querySelector("#q3NewTubeBtn").addEventListener("click", () => {
          state.cationStep = 1;
          resetTubeVisuals();
          setCameraPreset("rack");
          setFeedback("info", "🧪 Tabung uji telah dibilas &amp; diisi sampel larutan garam baharu.<span class=\"bi-en\">Test tube has been rinsed &amp; filled with a fresh salt solution sample.</span>");
          renderUI();
        });

        // Kad Tindakan Langkah 2, 3, 4
        const confBtns = Object.values(CONFIRM_REAGENTS)
          .map((r) => `<button type="button" class="q3d-ion-btn ${state.confirmReagent === r.id ? "active" : ""}" data-conf="${r.id}">${r.label}${r.labelEn !== r.label ? ` <em class="bi-en-inline">${r.labelEn}</em>` : ""}</button>`)
          .join("");

        const showHeatNH4Btn = activeCationKey() === "NH4" && state.reagent === "NaOH" && state.cationStep >= 2 && !state.heatedNH4;
        const showGoldBtns = state.goldenRainState === "ppt" || state.goldenRainState === "hot";

        let guessHtml = "";
        if (state.mysteryMode) {
          guessHtml = `
            <div style="margin-top:10px;padding-top:9px;border-top:1px dashed rgba(148,163,184,0.25);">
              <div style="font-size:0.72rem;color:#fde68a;font-weight:800;margin-bottom:5px;">TEKA IDENTITI KATION MISTERI X: <em class="bi-en-inline">GUESS MYSTERY X CATION</em></div>
              <div class="q3d-chip-grid">
                ${Object.values(CATIONS).map((it) => `<button type="button" class="q3d-ion-btn" data-guess="${it.id}">${it.formula}</button>`).join("")}
              </div>
            </div>
          `;
        }

        const activeConf = CONFIRM_REAGENTS[state.confirmReagent];
        actionCard.innerHTML = `
          <h4>Prosedur Ujian Kation (Langkah 2 – 4)<span class="bi-en">Cation Test Procedure (Steps 2 – 4)</span></h4>
          <div style="display:flex;flex-direction:column;gap:7px;margin-top:8px;">
            <button type="button" id="q3AddLittleBtn" class="q3d-btn q3d-btn-primary" ${state.cationStep >= 2 ? "disabled" : ""}>
              <span>💧 Langkah 2: Tambah ${state.reagent} Sedikit (2–3 Titis) <em class="bi-en-inline">Step 2: Add Little ${state.reagent} (2–3 Drops)</em></span>
            </button>
            <button type="button" id="q3AddExcessBtn" class="q3d-btn q3d-btn-blue" ${state.cationStep !== 2 ? "disabled" : ""}>
              <span>🌊 Langkah 3: Tambah ${state.reagent} Secara Berlebihan <em class="bi-en-inline">Step 3: Add ${state.reagent} in Excess</em></span>
            </button>
            ${showHeatNH4Btn ? `<button type="button" id="q3HeatNH4Btn" class="q3d-btn q3d-btn-rose"><span>🔥 Panaskan + Uji Kertas Litmus Merah Lembap <em class="bi-en-inline">Heat + Test Moist Red Litmus</em></span></button>` : ""}
          </div>

          <div style="margin-top:11px;padding-top:10px;border-top:1px solid rgba(148,163,184,0.2);">
            <div style="font-size:0.73rem;color:#fde68a;font-weight:800;margin-bottom:4px;">LANGKAH 4: UJIAN PENGESAHAN SPESIFIK <em class="bi-en-inline">STEP 4: CONFIRMATORY TEST</em></div>
            <div class="q3d-chip-grid">${confBtns}</div>
            <button type="button" id="q3RunConfirmBtn" class="q3d-btn q3d-btn-amber" style="margin-top:8px;">
              <span>🔬 Uji Pengesahan dengan ${activeConf.label} <em class="bi-en-inline">Confirmatory Test with ${activeConf.labelEn}</em></span>
            </button>
            ${
              showGoldBtns
                ? `<button type="button" id="q3GoldRainBtn" class="q3d-btn q3d-btn-rose" style="margin-top:7px;">
                    ${state.goldenRainState === "ppt"
                      ? `<span>🔥 Panaskan Mendakan Kuning PbI₂ (Larut) <em class="bi-en-inline">Heat Yellow PbI₂ Precipitate (Dissolves)</em></span>`
                      : `<span>❄️ Sejukkan Larutan (Hablur Hujan Emas!) <em class="bi-en-inline">Cool Solution (Golden Rain Crystals!)</em></span>`}
                   </button>`
                : ""
            }
          </div>
          ${guessHtml}
        `;

        actionCard.querySelector("#q3AddLittleBtn").addEventListener("click", doAddLittle);
        actionCard.querySelector("#q3AddExcessBtn").addEventListener("click", doAddExcess);
        const heatBtn = actionCard.querySelector("#q3HeatNH4Btn");
        if (heatBtn) heatBtn.addEventListener("click", doHeatNH4);

        actionCard.querySelectorAll("[data-conf]").forEach((b) => {
          b.addEventListener("click", () => {
            state.confirmReagent = b.getAttribute("data-conf");
            renderUI();
          });
        });
        actionCard.querySelector("#q3RunConfirmBtn").addEventListener("click", doRunConfirm);
        const gBtn = actionCard.querySelector("#q3GoldRainBtn");
        if (gBtn) gBtn.addEventListener("click", doGoldenRainToggle);

        actionCard.querySelectorAll("[data-guess]").forEach((b) => {
          b.addEventListener("click", () => {
            const g = b.getAttribute("data-guess");
            state.mysteryGuessed = g;
            if (g === state.mysteryTarget) {
              setFeedback("success", `🎉 <strong>TEPAT SEKALI!</strong> Sampel Misteri X ialah <strong>${CATIONS[g].name} (${CATIONS[g].formula})</strong>.<span class="bi-en"><strong>SPOT ON!</strong> Mystery Sample X is <strong>${CATIONS[g].nameEn} (${CATIONS[g].formula})</strong>.</span>`);
            } else {
              setFeedback("warn", `❌ Belum tepat (${CATIONS[g].formula}). Semak jadual pemerhatian NaOH, NH₃ dan ujian pengesahan di bawah lalu cuba lagi!<span class="bi-en">Not quite right (${CATIONS[g].formula}). Check the NaOH, NH₃ and confirmatory test observations below and try again!</span>`);
            }
            renderUI();
          });
        });
      } else {
        // BAHAGIAN B: UJIAN ANION
        const an = ANIONS[state.anionId];
        hudK.textContent = "UJIAN ANION / ANION TEST";
        hudV.textContent = `${an.formula} • ${an.salt}`;
        refTubeSign.setText("Kawalan / Control", `${an.salt}`, "#94a3b8");
        mainTubeSign.setText("Tabung Uji / Test Tube", `${an.formula} • 2 cm³`, "#38bdf8");
        const activeReagSub = state.anionId === "CO3" ? "HCl 2.0 M" : state.anionId === "Cl" ? (state.anionStep < 1 ? "HNO₃ 2.0 M" : "AgNO₃ 0.1 M") : state.anionId === "SO4" ? (state.anionStep < 1 ? "HCl 2.0 M" : "BaCl₂ 1.0 M") : (state.anionStep === 0 ? "H₂SO₄ 1.0 M" : state.anionStep === 1 ? "FeSO₄ 1.0 M" : "H₂SO₄ Pekat/Conc.");
        dropperSign.setText("Penitis / Dropper", activeReagSub, "#facc15");

        const anBtns = Object.values(ANIONS)
          .map((item) => `<button type="button" class="q3d-ion-btn ${state.anionId === item.id ? "active" : ""}" data-an="${item.id}">${item.formula}</button>`)
          .join("");

        selectorCard.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <h4 style="margin:0;">Pilih Anion untuk Diuji (SP 6.11.1)<span class="bi-en">Select Anion to Test (LS 6.11.1)</span></h4>
            <button type="button" id="q3ResetAnionBtn" class="q3d-btn q3d-btn-ghost">🔄 Ulang <em class="bi-en-inline">Reset</em></button>
          </div>
          <div class="q3d-chip-grid">${anBtns}</div>
          <p style="margin-top:8px;">Sampel <em class="bi-en-inline">Sample</em>: <strong>${an.name} / ${an.nameEn} (${an.salt})</strong>. Jalankan penambahan reagen mengikut urutan KSSM di bawah.<span class="bi-en">Add reagents following the KSSM sequence below.</span></p>
        `;

        selectorCard.querySelectorAll("[data-an]").forEach((b) => {
          b.addEventListener("click", () => {
            state.anionId = b.getAttribute("data-an");
            state.anionStep = 0;
            resetTubeVisuals();
            setCameraPreset("rack");
            const picked = ANIONS[state.anionId];
            setFeedback("info", `🧪 Sedia menguji <strong>${picked.name} (${picked.formula})</strong>.<span class="bi-en">Ready to test <strong>${picked.nameEn} (${picked.formula})</strong>.</span>`);
            renderUI();
          });
        });
        selectorCard.querySelector("#q3ResetAnionBtn").addEventListener("click", () => {
          state.anionStep = 0;
          resetTubeVisuals();
          setCameraPreset("rack");
          setFeedback("info", "🔄 Tabung uji anion telah ditetapkan semula.<span class=\"bi-en\">Anion test tube has been reset.</span>");
          renderUI();
        });

        const stepBtns = an.steps
          .map((st, idx) => {
            const done = state.anionStep > idx;
            const unlocked = state.anionStep === idx;
            return `
              <button type="button" class="q3d-btn ${done ? "q3d-btn-ghost" : unlocked ? "q3d-btn-primary" : "q3d-btn-blue"}" data-astep="${idx}" ${!unlocked ? "disabled" : ""}>
                <span>${done ? "✓ " : "💧 "}${st.btn} <em class="bi-en-inline">${st.btnEn}</em></span>
              </button>
            `;
          })
          .join("");

        const lastStep = an.steps[an.steps.length - 1];
        actionCard.innerHTML = `
          <h4>Prosedur Ujian ${an.name} (${an.formula})<span class="bi-en">${an.nameEn} (${an.formula}) Test Procedure</span></h4>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
            ${stepBtns}
          </div>
          ${
            state.anionStep >= an.steps.length
              ? `<div class="q3d-alert success" style="margin-top:9px;">✅ <strong>Ujian ${an.formula} Lengkap! <em class="bi-en-inline">${an.formula} Test Complete!</em></strong> ${lastStep.inf}<span class="bi-en">${lastStep.infEn}</span></div>`
              : ""
          }
        `;

        actionCard.querySelectorAll("[data-astep]").forEach((b) => {
          b.addEventListener("click", () => doAnionStep(Number(b.getAttribute("data-astep"))));
        });
      }

      dropperBot.setHighlight(
        (isCat && (state.cationStep === 1 || state.cationStep === 2)) ||
        (!isCat && state.anionStep < ANIONS[state.anionId].steps.length)
      );
      renderLogs();
    }

    function doAddLittle() {
      const key = activeCationKey();
      const c = CATIONS[key];
      const res = state.reagent === "NaOH" ? c.naohLittle : c.nh3Little;
      state.cationStep = 2;
      state.confirmDone = false;
      state.goldenRainState = "none";
      state.sparkleGold = false;
      triggerDropperAnim();
      setCameraPreset("rack");

      if (res.ppt) {
        state.pptVisible = true;
        state.pptAmount = 0.85;
        state.pptColor.setHex(res.color);
      } else {
        state.pptVisible = false;
        state.pptAmount = 0;
      }

      const lbl = state.mysteryMode ? `Misteri X <em class="bi-en-inline">Mystery X</em>` : `${c.formula}`;
      addLog(
        lbl,
        `${state.reagent} (Sedikit)<span class="bi-en">${state.reagent} (A little)</span>`,
        `${res.text}<span class="bi-en">${res.textEn}</span>`,
        res.ppt
          ? `Mendakan hidroksida logam terbentuk.<span class="bi-en">Metal hydroxide precipitate is formed.</span>`
          : `Tiada mendakan; mungkin ion NH₄⁺.<span class="bi-en">No precipitate; possibly NH₄⁺ ion.</span>`
      );
      setFeedback("info", `💧 <strong>${state.reagent} sedikit <em class="bi-en-inline">A little ${state.reagent}</em>:</strong> ${res.text}<span class="bi-en">${res.textEn}</span>`);
      renderUI();
    }

    function doAddExcess() {
      const key = activeCationKey();
      const c = CATIONS[key];
      const res = state.reagent === "NaOH" ? c.naohExcess : c.nh3Excess;
      state.cationStep = 3;
      triggerDropperAnim();
      setCameraPreset("rack");

      if (res.dissolve) {
        state.pptAmount = 0;
        state.pptVisible = false;
        state.liqColor.setHex(res.solColor);
        state.liqOpacity = res.solOpacity || 0.42;
      } else {
        state.pptAmount = 1.0;
      }

      const lbl = state.mysteryMode ? `Misteri X <em class="bi-en-inline">Mystery X</em>` : `${c.formula}`;
      addLog(
        lbl,
        `${state.reagent} (Berlebihan)<span class="bi-en">${state.reagent} (In excess)</span>`,
        `${res.text}<span class="bi-en">${res.textEn}</span>`,
        state.mysteryMode
          ? `Catat keterlarutan untuk deduksi kation.<span class="bi-en">Note solubility to deduce the cation.</span>`
          : `${c.confirmNote}<span class="bi-en">${c.confirmNoteEn}</span>`
      );
      setFeedback("success", `🌊 <strong>${state.reagent} berlebihan <em class="bi-en-inline">Excess ${state.reagent}</em>:</strong> ${res.text}<span class="bi-en">${res.textEn}</span>`);
      renderUI();
    }

    function doHeatNH4() {
      state.heatedNH4 = true;
      state.burnerOn = true;
      state.bubblesActive = true;
      state.litmusVisible = true;
      state.litmusBlue = 1.0;
      litmusAnimT = 0.001;
      litmusStrip.position.set(0.85, 2.34, 0.06);
      litmus.setOriginalColor("red");
      litmus.setTag("LITMUS MERAH / RED", "#f87171");
      burner.setLit(true);
      autoHand.pulse(burner.group, 0.95, {
        offset: [0.16, 0.34, 0.14],
        rot: [0.15, -0.3, 0.05],
        pose: "press",
        scale: 0.82
      });
      setCameraPreset("burner");
      const lbl = state.mysteryMode ? `Misteri X <em class="bi-en-inline">Mystery X</em>` : "NH₄⁺";
      addLog(
        lbl,
        `NaOH + Panaskan + Litmus Merah<span class="bi-en">NaOH + Heat + Red Litmus</span>`,
        `Gas berbau sengit dibebaskan; kertas litmus merah lembap bertukar biru.<span class="bi-en">Pungent gas released; moist red litmus paper turns blue.</span>`,
        `Gas ammonia (NH₃) hadir → Ion NH₄⁺ disahkan.<span class="bi-en">Ammonia gas (NH₃) present → NH₄⁺ ion confirmed.</span>`
      );
      setFeedback("success", "🔥 <strong>Gas NH₃ berbau sengit dibebaskan!</strong> Kertas litmus merah lembap di mulut tabung uji bertukar <strong>biru</strong> (ion NH₄⁺ hadir).<span class=\"bi-en\"><strong>Pungent NH₃ gas released!</strong> Moist red litmus paper at the mouth of the test tube turns <strong>blue</strong> (NH₄⁺ ion present).</span>");
      renderUI();
    }

    function doRunConfirm() {
      const key = activeCationKey();
      const c = CATIONS[key];
      const rId = state.confirmReagent;
      const out = getConfirmOutcome(key, rId);

      // Reset tabung dengan sampel segar lalu titis reagen pengesahan
      resetTubeVisuals();
      state.cationStep = 4;
      state.confirmDone = true;
      triggerDropperAnim();
      setCameraPreset("rack");

      state.liqColor.setHex(out.solColor);
      state.liqOpacity = out.solOpacity;
      if (out.ppt) {
        state.pptVisible = true;
        state.pptAmount = 0.95;
        state.pptColor.setHex(out.pptColor);
      }
      state.goldenRainState = out.goldenRain ? "ppt" : "none";

      const lbl = state.mysteryMode ? `Misteri X <em class="bi-en-inline">Mystery X</em>` : c.formula;
      const cr = CONFIRM_REAGENTS[rId];
      addLog(
        lbl,
        `Pengesahan: ${cr.label}<span class="bi-en">Confirmatory: ${cr.labelEn}</span>`,
        `${out.obs}<span class="bi-en">${out.obsEn}</span>`,
        `${out.inf}<span class="bi-en">${out.infEn}</span>`
      );
      setFeedback(out.positive ? "success" : "warn", `🔬 <strong>${cr.label} <em class="bi-en-inline">${cr.labelEn}</em>:</strong> ${out.obs}<span class="bi-en">${out.obsEn}</span>`);
      renderUI();
    }

    function doGoldenRainToggle() {
      const lbl = state.mysteryMode ? `Misteri X <em class="bi-en-inline">Mystery X</em>` : "Pb²⁺";
      if (state.goldenRainState === "ppt") {
        // Panaskan -> PbI₂ larut menjadi larutan tidak berwarna
        state.goldenRainState = "hot";
        state.burnerOn = true;
        burner.setLit(true);
        autoHand.pulse(mainTubePivot, 1.4);
        state.bubblesActive = true;
        state.pptAmount = 0;
        state.pptVisible = false;
        state.liqColor.setHex(0xfef9c3);
        state.liqOpacity = 0.36;
        setCameraPreset("burner");
        addLog(
          lbl,
          `Panaskan PbI₂<span class="bi-en">Heat PbI₂</span>`,
          `Mendakan kuning PbI₂ larut dalam air panas membentuk larutan hampir tidak berwarna.<span class="bi-en">Yellow PbI₂ precipitate dissolves in hot water to form a nearly colourless solution.</span>`,
          `Keterlarutan PbI₂ tinggi dalam air panas.<span class="bi-en">Solubility of PbI₂ is high in hot water.</span>`
        );
        setFeedback("warn", "🔥 <strong>Dipanaskan:</strong> Mendakan kuning PbI₂ melarut! Kini klik <em>Sejukkan</em> untuk menyaksikan fenomena <strong>Hujan Emas</strong>.<span class=\"bi-en\"><strong>Heated:</strong> Yellow PbI₂ precipitate dissolves! Now click <em>Cool</em> to witness the <strong>Golden Rain</strong> phenomenon.</span>");
      } else if (state.goldenRainState === "hot") {
        // Sejukkan -> hablur kuning berkilau (hujan emas)
        state.goldenRainState = "cool";
        state.burnerOn = false;
        burner.setLit(false);
        state.bubblesActive = false;
        state.pptVisible = true;
        state.pptAmount = 0.85;
        state.pptColor.setHex(0xfacc15);
        state.sparkleGold = true;
        setCameraPreset("rack");
        addLog(
          lbl,
          `Sejukkan Larutan PbI₂<span class="bi-en">Cool PbI₂ Solution</span>`,
          `Hablur kuning berkilau (hujan emas) terbentuk semula apabila disejukkan!<span class="bi-en">Shiny yellow crystals (golden rain) re-form upon cooling!</span>`,
          `Ujian pengesahan ion plumbum(II), Pb²⁺ berjaya sepenuhnya.<span class="bi-en">Confirmatory test for lead(II) ions, Pb²⁺ completely successful.</span>`
        );
        setFeedback("success", "✨ <strong>Hujan Emas!</strong> Hablur kuning berkilau PbI₂ menghablur semula semasa penyejukan — mengesahkan <strong>ion Pb²⁺</strong>.<span class=\"bi-en\"><strong>Golden Rain!</strong> Shiny yellow PbI₂ crystals recrystallise upon cooling — confirming <strong>Pb²⁺ ions</strong>.</span>");
      }
      renderUI();
    }

    function doAnionStep(stepIdx) {
      const an = ANIONS[state.anionId];
      const st = an.steps[stepIdx];
      state.anionStep = stepIdx + 1;
      triggerDropperAnim();
      setCameraPreset("rack");

      if (state.anionId === "CO3") {
        if (stepIdx === 0) {
          state.bubblesActive = true;
        } else if (stepIdx === 1) {
          deliveryTube.visible = true;
          stopperMesh.visible = true;
          state.bubblesActive = true;
          state.limeCloudy = 1.0;
        }
      } else if (state.anionId === "Cl" && stepIdx === 1) {
        state.pptVisible = true;
        state.pptAmount = 0.95;
        state.pptColor.setHex(0xf8fafc);
      } else if (state.anionId === "SO4" && stepIdx === 1) {
        state.pptVisible = true;
        state.pptAmount = 0.95;
        state.pptColor.setHex(0xf8fafc);
      } else if (state.anionId === "NO3") {
        if (stepIdx === 1) {
          state.liqColor.setHex(0x86efac);
          state.liqOpacity = 0.44;
        } else if (stepIdx === 2) {
          state.tubeTilted = true;
          state.acidBottomAlpha = 0.48;
          state.brownRingAlpha = 0.95;
        }
      }

      addLog(
        an.formula,
        `${st.btn}<span class="bi-en">${st.btnEn}</span>`,
        `${st.obs}<span class="bi-en">${st.obsEn}</span>`,
        `${st.inf}<span class="bi-en">${st.infEn}</span>`
      );
      setFeedback(state.anionStep >= an.steps.length ? "success" : "info", `🧪 <strong>${an.formula}:</strong> ${st.obs}<span class="bi-en">${st.obsEn}</span>`);
      renderUI();
    }

    // Event butang mod & kosongkan rekod
    container.querySelector("#q3ModeCation").addEventListener("click", () => {
      state.mode = "cation";
      state.cationStep = 1;
      resetTubeVisuals();
      setCameraPreset("rack");
      setFeedback("info", "⚗️ <strong>Bahagian A: Ujian Kation</strong> — Pilih larutan garam, bahan uji NaOH/NH₃ dan ikuti Langkah 2 hingga 4.<span class=\"bi-en\"><strong>Part A: Cation Tests</strong> — Select a salt solution, NaOH/NH₃ reagent and follow Steps 2 to 4.</span>");
      renderUI();
    });
    container.querySelector("#q3ModeAnion").addEventListener("click", () => {
      state.mode = "anion";
      state.anionStep = 0;
      resetTubeVisuals();
      setCameraPreset("rack");
      setFeedback("info", "🧪 <strong>Bahagian B: Ujian Anion</strong> — Pilih salah satu daripada 4 anion (CO₃²⁻, Cl⁻, SO₄²⁻, NO₃⁻) dan jalankan prosedur.<span class=\"bi-en\"><strong>Part B: Anion Tests</strong> — Select one of the 4 anions (CO₃²⁻, Cl⁻, SO₄²⁻, NO₃⁻) and run the procedure.</span>");
      renderUI();
    });
    container.querySelector("#q3ClearLogBtn").addEventListener("click", () => {
      state.logs = [];
      renderLogs();
    });

    // Raycasting: klik penitis dalam 3D untuk jalankan langkah penitisan seterusnya
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pDown = null;
    function onPtrDown(e) { pDown = { x: e.clientX, y: e.clientY }; }
    function onPtrUp(e) {
      if (!pDown) return;
      const dist = Math.hypot(e.clientX - pDown.x, e.clientY - pDown.y);
      pDown = null;
      if (dist > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const meshes = [];
      dropperBot.hitObject.traverse((c) => { if (c.isMesh) meshes.push(c); });
      if (raycaster.intersectObjects(meshes, false).length) {
        if (state.mode === "cation") {
          if (state.cationStep === 1) doAddLittle();
          else if (state.cationStep === 2) doAddExcess();
        } else {
          const an = ANIONS[state.anionId];
          if (state.anionStep < an.steps.length) doAnionStep(state.anionStep);
        }
      }
    }
    renderer.domElement.addEventListener("pointerdown", onPtrDown);
    renderer.domElement.addEventListener("pointerup", onPtrUp);

    // ======================== GELUNG ANIMASI UTAMA ========================
    let rafId = 0;
    let disposed = false;
    let lastTs = performance.now();
    let elapsed = 0;
    const DROP_HOME = new THREE.Vector3(0, 1.08, 0);
    const TUBE_RACK_POS = new THREE.Vector3(0.0, 0.14, 0.0);
    const TUBE_TILT_POS = new THREE.Vector3(0.0, 0.56, 0.52);
    const TUBE_BURNER_POS = new THREE.Vector3(-2.05, 1.48, 0.25);
    const LITMUS_RED = new THREE.Color(0xef4444);
    const LITMUS_BLUE = new THREE.Color(0x2563eb);
    const LIME_CLEAR = new THREE.Color(0xe0f2fe);
    const LIME_MILKY = new THREE.Color(0xf8fafc);
    let curLime = 0;

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.25, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      // Kedudukan & kecondongan tabung uji tengah (rak vs penunu Bunsen vs condong Ujian Cincin Perang di hadapan rak)
      const targetPos = state.burnerOn ? TUBE_BURNER_POS : state.tubeTilted ? TUBE_TILT_POS : TUBE_RACK_POS;
      mainTubePivot.position.lerp(targetPos, Math.min(1, dt * 5.2));
      const targetRotZ = state.tubeTilted ? -0.44 : state.burnerOn ? -0.22 : 0.0;
      mainTubePivot.rotation.z += (targetRotZ - mainTubePivot.rotation.z) * Math.min(1, dt * 5.5);

      // Warna & kelegapan larutan
      mainLiqMat.color.lerp(state.liqColor, Math.min(1, dt * 6));
      mainLiqMat.opacity += (state.liqOpacity - mainLiqMat.opacity) * Math.min(1, dt * 6);

      // Mendakan 3D
      const targetPptOp = state.pptVisible ? state.pptAmount * 0.94 : 0;
      pptMat.opacity += (targetPptOp - pptMat.opacity) * Math.min(1, dt * 5.5);
      pptMat.color.lerp(state.pptColor, Math.min(1, dt * 6));
      pptGroup.visible = pptMat.opacity > 0.02;
      if (pptGroup.visible) {
        pptFlocs.forEach((f) => {
          f.position.y = f.userData.baseY + Math.sin(elapsed * 2.0 + f.userData.phase) * 0.018;
        });
      }

      // Hablur Hujan Emas (PbI₂)
      goldSpangles.forEach((s) => {
        s.visible = state.sparkleGold;
        if (s.visible) {
          const p = (s.userData.p + elapsed * s.userData.speed) % 1;
          s.position.set(
            Math.cos(s.userData.a + elapsed) * s.userData.r,
            0.95 - p * 0.78,
            Math.sin(s.userData.a + elapsed) * s.userData.r
          );
          s.rotation.set(elapsed * 2.5, elapsed * 3.1, 0);
        }
      });

      // Cincin Perang (NO₃⁻)
      acidLayerMat.opacity += (state.acidBottomAlpha - acidLayerMat.opacity) * Math.min(1, dt * 4);
      brownRingMat.opacity += (state.brownRingAlpha - brownRingMat.opacity) * Math.min(1, dt * 3.5);
      brownRingMesh.visible = brownRingMat.opacity > 0.02;
      acidLayerMesh.visible = acidLayerMat.opacity > 0.02;

      // Gelembung gas (CO₂ / pemanasan)
      gasBubbles.forEach((b) => {
        b.visible = state.bubblesActive;
        if (b.visible) {
          const p = (b.userData.p + elapsed * b.userData.speed) % 1;
          b.position.set(
            Math.cos(b.userData.a + elapsed * 2) * b.userData.r,
            0.14 + p * 0.88,
            Math.sin(b.userData.a + elapsed * 2) * b.userData.r
          );
        }
      });

      // Air kapur menjadi keruh (CO₃²⁻)
      curLime += (state.limeCloudy - curLime) * Math.min(1, dt * 2.8);
      if (state.mode === "anion" && state.anionId === "CO3") {
        limeLiqMat.color.copy(LIME_CLEAR).lerp(LIME_MILKY, curLime);
        limeLiqMat.opacity = 0.42 + curLime * 0.46;
      }

      // Kertas litmus merah -> BIRU ketara (NH₄⁺ + NaOH + haba)
      litmusStrip.visible = state.litmusVisible;
      if (litmusStrip.visible) {
        if (state.litmusBlue > 0.5) {
          litmusAnimT = Math.min(1, litmusAnimT + dt * 0.55);
          const slideK = Math.min(1, litmusAnimT / 0.35);
          litmusStrip.position.set(0.85 * (1 - slideK), 2.34, 0.06);
          if (litmusAnimT > 0.35) {
            const cK = Math.min(1, (litmusAnimT - 0.35) / 0.65);
            litmus.setReactionProgress(cK, "blue");
            if (cK > 0.25) litmus.setTag("MERAH → BIRU / BLUE (NH₃)!", "#60a5fa");
          }
        } else {
          litmus.setOriginalColor("red");
          litmus.setTag("LITMUS MERAH / RED", "#f87171");
        }
      }

      // Animasi penitis & titisan jatuh ke tabung uji (selari dengan mulut tabung tegak atau condong)
      if (state.dropAnim > 0) {
        state.dropAnim = Math.min(1, state.dropAnim + dt * 1.15);
        const t = state.dropAnim;
        const dropWorldX = state.tubeTilted ? 0.80 : 0.0;
        const dropWorldY = state.tubeTilted ? 2.55 : 2.32;
        const dropWorldZ = state.tubeTilted ? 0.52 : 0.0;
        const aboveTubeLocal = new THREE.Vector3(dropWorldX - 2.05, dropWorldY + 0.43, dropWorldZ - 0.35);
        if (t < 0.35) {
          dropperBot.dropperGroup.position.lerpVectors(DROP_HOME, aboveTubeLocal, t / 0.35);
          fallingDrop.visible = false;
        } else if (t < 0.72) {
          dropperBot.dropperGroup.position.copy(aboveTubeLocal);
          const dtDrop = ((t - 0.35) / 0.37 * 2) % 1;
          fallingDrop.visible = true;
          fallingDrop.position.set(dropWorldX - dtDrop * (state.tubeTilted ? 0.45 : 0), dropWorldY - dtDrop * 1.35, dropWorldZ);
        } else {
          dropperBot.dropperGroup.position.lerpVectors(aboveTubeLocal, DROP_HOME, (t - 0.72) / 0.28);
          fallingDrop.visible = false;
        }
        if (state.dropAnim >= 1) {
          state.dropAnim = 0;
          dropperBot.dropperGroup.position.copy(DROP_HOME);
          fallingDrop.visible = false;
        }
      }

      autoHand.update(dt);
      burner.updateFlame(elapsed);
      controls.update();
      renderer.render(scene, camera);
    }

    function handleResize() {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520);
      const h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    let resizeObs = null;
    if (typeof ResizeObserver === "function") {
      resizeObs = new ResizeObserver(handleResize);
      resizeObs.observe(stageWrap);
    }
    window.addEventListener("resize", handleResize);

    resetTubeVisuals();
    setFeedback("info", "⚗️ <strong>Bahagian A: Ujian Kation</strong> — Pilih larutan garam (cth. Cu²⁺, Pb²⁺, Fe²⁺, Fe³⁺, Zn²⁺, Al³⁺, NH₄⁺ atau Misteri X), pilih NaOH/NH₃ dan mula menitis!<span class=\"bi-en\"><strong>Part A: Cation Tests</strong> — Select a salt solution (e.g. Cu²⁺, Pb²⁺, Fe²⁺, Fe³⁺, Zn²⁺, Al³⁺, NH₄⁺ or Mystery X), select NaOH/NH₃ and start adding drops!</span>");
    renderUI();
    rafId = requestAnimationFrame(animate);

    return function dispose() {
      if (disposed) return;
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeObs) resizeObs.disconnect();
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("pointerdown", onPtrDown);
      renderer.domElement.removeEventListener("pointerup", onPtrUp);
      controls.dispose();
      APP.disposeObject3D(scene);
      if (envRT && typeof envRT.dispose === "function") envRT.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }

  global.KIMIA_QUAL_ANALYSIS_3D = { mountQualitativeAnalysisLab3D };
})(window);
