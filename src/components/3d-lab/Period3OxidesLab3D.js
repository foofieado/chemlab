/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 4 (SP 4.6.2 • Eksperimen 4.2)
   Sifat Kimia Oksida Unsur Merentasi Kala 3:
     Na₂O, MgO, Al₂O₃, SiO₂, P₄O₁₀, SO₂
   Naik taraf 3D bagi ID simulasi `period3_oxides`.
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     InvertedTestTube (3 Tabung Uji dalam Rak), DropperBottle, DropletMesh,
     GlassRod, BunsenBurner, LabBench, StudioEnvironment.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const OXIDES = {
    Na2O: {
      id: "Na2O",
      formula: "Na₂O",
      name: "Natrium oksida",
      nameEn: "Sodium oxide",
      state: "Pepejal putih",
      stateEn: "White solid",
      isGas: false,
      category: "Oksida Bes",
      categoryEn: "Basic Oxide",
      catColor: "#8b5cf6",
      // Langkah 1: Air + Penunjuk Semesta
      waterSol: "Melarut sepenuhnya",
      waterSolEn: "Dissolves completely",
      waterResidualFrac: 0.0,
      phRange: "pH 13–14",
      phColorHex: 0x7c3aed,
      phColorName: "Ungu (Alkali kuat)",
      phColorNameEn: "Purple (Strong alkali)",
      waterEq: "Na₂O(p) + H₂O(ce) → 2NaOH(ak)",
      waterEqEn: "Na₂O(s) + H₂O(l) → 2NaOH(aq)",
      // Langkah 2: HNO3 2.0 M
      reactsAcid: true,
      acidObs: "Pepejal putih Na₂O melarut sepenuhnya membentuk larutan tidak berwarna (NaNO₃).",
      acidObsEn: "White solid Na₂O dissolves completely to form a colourless solution (NaNO₃).",
      acidEq: "Na₂O(p) + 2HNO₃(ak) → 2NaNO₃(ak) + H₂O(ce)",
      acidEqEn: "Na₂O(s) + 2HNO₃(aq) → 2NaNO₃(aq) + H₂O(l)",
      // Langkah 3: NaOH 2.0 M
      reactsAlkali: false,
      alkaliObs: "Tiada tindak balas kimia dengan alkali NaOH (kedua-duanya bersifat bes).",
      alkaliObsEn: "No chemical reaction with NaOH alkali (both are basic).",
      alkaliEq: "Tiada tindak balas dengan NaOH",
      alkaliEqEn: "No reaction with NaOH"
    },
    MgO: {
      id: "MgO",
      formula: "MgO",
      name: "Magnesium oksida",
      nameEn: "Magnesium oxide",
      state: "Pepejal putih",
      stateEn: "White solid",
      isGas: false,
      category: "Oksida Bes",
      categoryEn: "Basic Oxide",
      catColor: "#3b82f6",
      waterSol: "Sedikit larut",
      waterSolEn: "Slightly soluble",
      waterResidualFrac: 0.42,
      phRange: "pH 9–10",
      phColorHex: 0x2563eb,
      phColorName: "Biru (Alkali lemah)",
      phColorNameEn: "Blue (Weak alkali)",
      waterEq: "MgO(p) + H₂O(ce) → Mg(OH)₂(ak)",
      waterEqEn: "MgO(s) + H₂O(l) → Mg(OH)₂(aq)",
      reactsAcid: true,
      acidObs: "Pepejal putih MgO melarut sepenuhnya apabila dipanaskan perlahan membentuk larutan tidak berwarna (Mg(NO₃)₂).",
      acidObsEn: "White solid MgO dissolves completely when heated gently to form a colourless solution (Mg(NO₃)₂).",
      acidEq: "MgO(p) + 2HNO₃(ak) → Mg(NO₃)₂(ak) + H₂O(ce)",
      acidEqEn: "MgO(s) + 2HNO₃(aq) → Mg(NO₃)₂(aq) + H₂O(l)",
      reactsAlkali: false,
      alkaliObs: "Tiada tindak balas — pepejal putih MgO kekal tidak terlarut di dasar tabung uji.",
      alkaliObsEn: "No reaction — white solid MgO remains insoluble at the bottom of the test tube.",
      alkaliEq: "Tiada tindak balas dengan NaOH",
      alkaliEqEn: "No reaction with NaOH"
    },
    Al2O3: {
      id: "Al2O3",
      formula: "Al₂O₃",
      name: "Aluminium oksida",
      nameEn: "Aluminium oxide",
      state: "Pepejal putih",
      stateEn: "White solid",
      isGas: false,
      category: "Oksida Amfoterik",
      categoryEn: "Amphoteric Oxide",
      catColor: "#10b981",
      waterSol: "Tidak larut",
      waterSolEn: "Insoluble",
      waterResidualFrac: 1.0,
      phRange: "pH 7",
      phColorHex: 0x16a34a,
      phColorName: "Hijau (Neutral)",
      phColorNameEn: "Green (Neutral)",
      waterEq: "Tidak larut dalam air",
      waterEqEn: "Insoluble in water",
      reactsAcid: true,
      acidObs: "Pepejal putih Al₂O₃ melarut apabila dipanaskan perlahan membentuk larutan tidak berwarna (Al(NO₃)₃).",
      acidObsEn: "White solid Al₂O₃ dissolves when heated gently to form a colourless solution (Al(NO₃)₃).",
      acidEq: "Al₂O₃(p) + 6HNO₃(ak) → 2Al(NO₃)₃(ak) + 3H₂O(ce)",
      acidEqEn: "Al₂O₃(s) + 6HNO₃(aq) → 2Al(NO₃)₃(aq) + 3H₂O(l)",
      reactsAlkali: true,
      alkaliObs: "Pepejal putih Al₂O₃ melarut apabila dipanaskan perlahan membentuk larutan tidak berwarna (NaAlO₂).",
      alkaliObsEn: "White solid Al₂O₃ dissolves when heated gently to form a colourless solution (NaAlO₂).",
      alkaliEq: "Al₂O₃(p) + 2NaOH(ak) → 2NaAlO₂(ak) + H₂O(ce)",
      alkaliEqEn: "Al₂O₃(s) + 2NaOH(aq) → 2NaAlO₂(aq) + H₂O(l)"
    },
    SiO2: {
      id: "SiO2",
      formula: "SiO₂",
      name: "Silikon(IV) oksida",
      nameEn: "Silicon(IV) oxide",
      state: "Pepejal putih",
      stateEn: "White solid",
      isGas: false,
      category: "Oksida Asid",
      categoryEn: "Acidic Oxide",
      catColor: "#f59e0b",
      waterSol: "Tidak larut",
      waterSolEn: "Insoluble",
      waterResidualFrac: 1.0,
      phRange: "pH 7",
      phColorHex: 0x16a34a,
      phColorName: "Hijau (Neutral)",
      phColorNameEn: "Green (Neutral)",
      waterEq: "Tidak larut dalam air (struktur kovalen gergasi)",
      waterEqEn: "Insoluble in water (giant covalent structure)",
      reactsAcid: false,
      acidObs: "Tiada tindak balas — pepejal putih SiO₂ kekal tidak terlarut di dasar tabung uji.",
      acidObsEn: "No reaction — white solid SiO₂ remains insoluble at the bottom of the test tube.",
      acidEq: "Tiada tindak balas dengan HNO₃",
      acidEqEn: "No reaction with HNO₃",
      reactsAlkali: true,
      alkaliObs: "Pepejal putih SiO₂ melarut apabila dipanaskan perlahan dengan NaOH membentuk larutan tidak berwarna (Na₂SiO₃).",
      alkaliObsEn: "White solid SiO₂ dissolves when heated gently with NaOH to form a colourless solution (Na₂SiO₃).",
      alkaliEq: "SiO₂(p) + 2NaOH(ak) → Na₂SiO₃(ak) + H₂O(ce)",
      alkaliEqEn: "SiO₂(s) + 2NaOH(aq) → Na₂SiO₃(aq) + H₂O(l)"
    },
    P4O10: {
      id: "P4O10",
      formula: "P₄O₁₀",
      name: "Fosforus(V) oksida",
      nameEn: "Phosphorus(V) oxide",
      state: "Pepejal putih",
      stateEn: "White solid",
      isGas: false,
      category: "Oksida Asid",
      categoryEn: "Acidic Oxide",
      catColor: "#ef4444",
      waterSol: "Melarut sepenuhnya",
      waterSolEn: "Dissolves completely",
      waterResidualFrac: 0.0,
      phRange: "pH 1–2",
      phColorHex: 0xef4444,
      phColorName: "Merah (Asid kuat/sederhana)",
      phColorNameEn: "Red (Strong/moderate acid)",
      waterEq: "P₄O₁₀(p) + 6H₂O(ce) → 4H₃PO₄(ak)",
      waterEqEn: "P₄O₁₀(s) + 6H₂O(l) → 4H₃PO₄(aq)",
      reactsAcid: false,
      acidObs: "Tiada tindak balas dengan asid HNO₃ (P₄O₁₀ ialah oksida asid).",
      acidObsEn: "No reaction with HNO₃ acid (P₄O₁₀ is an acidic oxide).",
      acidEq: "Tiada tindak balas dengan HNO₃",
      acidEqEn: "No reaction with HNO₃",
      reactsAlkali: true,
      alkaliObs: "Pepejal P₄O₁₀ bertindak balas dan melarut dalam NaOH membentuk larutan garam tidak berwarna (Na₃PO₄).",
      alkaliObsEn: "Solid P₄O₁₀ reacts and dissolves in NaOH to form a colourless salt solution (Na₃PO₄).",
      alkaliEq: "P₄O₁₀(p) + 12NaOH(ak) → 4Na₃PO₄(ak) + 6H₂O(ce)",
      alkaliEqEn: "P₄O₁₀(s) + 12NaOH(aq) → 4Na₃PO₄(aq) + 6H₂O(l)"
    },
    SO2: {
      id: "SO2",
      formula: "SO₂",
      name: "Sulfur dioksida",
      nameEn: "Sulphur dioxide",
      state: "Gas tidak berwarna",
      stateEn: "Colourless gas",
      isGas: true,
      category: "Oksida Asid",
      categoryEn: "Acidic Oxide",
      catColor: "#f97316",
      waterSol: "Gas larut dalam air",
      waterSolEn: "Gas dissolves in water",
      waterResidualFrac: 0.0,
      phRange: "pH 2–3",
      phColorHex: 0xf97316,
      phColorName: "Merah / Jingga (Asid)",
      phColorNameEn: "Red / Orange (Acidic)",
      waterEq: "SO₂(g) + H₂O(ce) → H₂SO₃(ak)",
      waterEqEn: "SO₂(g) + H₂O(l) → H₂SO₃(aq)",
      reactsAcid: false,
      acidObs: "Tiada tindak balas dengan asid HNO₃ (gas SO₂ bersifat asid).",
      acidObsEn: "No reaction with HNO₃ acid (SO₂ gas is acidic).",
      acidEq: "Tiada tindak balas dengan HNO₃",
      acidEqEn: "No reaction with HNO₃",
      reactsAlkali: true,
      alkaliObs: "Gas SO₂ melarut dan bertindak balas cergas dengan NaOH membentuk larutan tidak berwarna (Na₂SO₃).",
      alkaliObsEn: "SO₂ gas dissolves and reacts vigorously with NaOH to form a colourless solution (Na₂SO₃).",
      alkaliEq: "SO₂(g) + 2NaOH(ak) → Na₂SO₃(ak) + H₂O(ce)",
      alkaliEqEn: "SO₂(g) + 2NaOH(aq) → Na₂SO₃(aq) + H₂O(l)"
    }
  };

  const OXIDE_ORDER = ["Na2O", "MgO", "Al2O3", "SiO2", "P4O10", "SO2"];

  const CAM_PRESETS = {
    overview: { pos: [-0.05, 2.48, 6.25], target: [-0.05, 1.28, 0.0] },
    rack: { pos: [-0.25, 1.60, 3.28], target: [-0.25, 1.06, 0.0] },
    burner: { pos: [1.85, 1.72, 3.12], target: [1.95, 1.38, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("p3o3d-styles")) return;
    const s = document.createElement("style");
    s.id = "p3o3d-styles";
    s.textContent = `
      .p3o-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(139,92,246,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .p3o-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .p3o-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(139,92,246,0.2); border: 1px solid rgba(167,139,250,0.52); color: #ddd6fe; }
      .p3o-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .p3o-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .p3o-cam-btn.active { background: linear-gradient(135deg,#7c3aed,#2563eb); border-color: #a78bfa; color: #fff; }
      .p3o-oxides { display: grid; grid-template-columns: repeat(6,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      @media (max-width:860px){ .p3o-oxides { grid-template-columns: repeat(3,minmax(0,1fr)); } }
      .p3o-ox-btn { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 8px 8px; font-size: 0.78rem; font-weight: 800; cursor: pointer; text-align: center; display: flex; flex-direction: column; gap: 2px; transition: transform 0.12s ease, border-color 0.15s ease; }
      .p3o-ox-btn:hover { transform: translateY(-1px); border-color: rgba(167,139,250,0.7); }
      .p3o-ox-btn.active { background: linear-gradient(135deg,#2563eb,#7c3aed); border-color: #c4b5fd; color: #fff; }
      .p3o-ox-btn.done { border-color: rgba(52,211,153,0.68); }
      .p3o-ox-sub { font-size: 0.64rem; font-weight: 600; opacity: 0.86; }
      .p3o-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .p3o-grid { grid-template-columns: 1fr; } }
      .p3o-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .p3o-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .p3o-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(167,139,250,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 210px; }
      .p3o-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .p3o-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .p3o-panel { display: flex; flex-direction: column; gap: 10px; }
      .p3o-card { background: rgba(15,23,42,0.86); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .p3o-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .p3o-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .p3o-steps { display: flex; gap: 6px; }
      .p3o-step-tag { flex: 1; text-align: center; font-size: 0.67rem; font-weight: 800; padding: 5px 6px; border-radius: 8px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.22); }
      .p3o-step-tag.active { background: rgba(139,92,246,0.22); color: #ddd6fe; border-color: rgba(167,139,250,0.62); }
      .p3o-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .p3o-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .p3o-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .p3o-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .p3o-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .p3o-btn-flame { background: linear-gradient(135deg,#ea580c,#f97316); color: #fff; }
      .p3o-btn-purple { background: linear-gradient(135deg,#7c3aed,#9333ea); color: #fff; }
      .p3o-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .p3o-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .p3o-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .p3o-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .p3o-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .p3o-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .p3o-ph-strip { display: grid; grid-template-columns: repeat(7,1fr); gap: 3px; margin-top: 8px; font-size: 0.62rem; font-weight: 800; text-align: center; }
      .p3o-ph-chip { padding: 4px 2px; border-radius: 5px; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,0.45); }
      .p3o-ph-digital { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 8px; padding: 7px 10px; border-radius: 9px; background: #04241c; border: 1px solid rgba(52,211,153,0.45); font-family: 'JetBrains Mono', monospace; }
      .p3o-ph-swatch { display: inline-block; width: 12px; height: 12px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.55); vertical-align: middle; margin-right: 6px; }
      .p3o-obs-list { margin: 8px 0 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 0.74rem; }
      .p3o-obs-list li { background: rgba(30,41,59,0.72); border: 1px solid rgba(148,163,184,0.2); border-radius: 8px; padding: 6px 8px; color: #e2e8f0; }
      .p3o-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.45); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .p3o-trend-bar { display: grid; grid-template-columns: 2fr 1fr 3fr; gap: 6px; margin: 10px 0; font-size: 0.74rem; font-weight: 800; text-align: center; }
      .p3o-trend-seg { padding: 7px 8px; border-radius: 9px; color: #fff; }
      .p3o-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; min-width: 660px; }
      .p3o-table th, .p3o-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: left; vertical-align: top; }
      .p3o-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
      .p3o-cat-pill { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 0.68rem; font-weight: 800; color: #fff; }
    `;
    document.head.appendChild(s);
  }

  function createRackLabelTexture(text, subText, accentHex) {
    const c = document.createElement("canvas");
    c.width = 304;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 304, 64);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 298, 58);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 22px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(text, 152, 28);
    ctx.fillStyle = accentHex;
    ctx.font = "700 18px 'JetBrains Mono', monospace";
    ctx.fillText(subText, 152, 52);
    const tex = new THREE.CanvasTexture(c);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createTestTubeRack3D() {
    const group = new THREE.Group();
    group.name = "RakTabungUji";

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72, metalness: 0.05 });
    const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78 });

    // Tapak bawah rak (ketinggian 0.18 supaya plat label muat rata tanpa menghalang serbuk)
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.18, 0.78), woodMat);
    base.position.y = 0.09;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    // Papan atas berlubang (disimulasikan dengan 2 rel sisi + penyekat antara slot)
    const railF = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.10, 0.14), woodMat);
    railF.position.set(0, 1.08, 0.28);
    railF.castShadow = true;
    group.add(railF);

    const railB = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.10, 0.14), woodMat);
    railB.position.set(0, 1.08, -0.28);
    railB.castShadow = true;
    group.add(railB);

    // 2 tiang sisi & 2 pembahagi tengah
    [-1.28, -0.44, 0.44, 1.28].forEach((px, idx) => {
      const isOuter = idx === 0 || idx === 3;
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(isOuter ? 0.14 : 0.08, isOuter ? 1.12 : 0.10, isOuter ? 0.70 : 0.56),
        isOuter ? darkTrimMat : woodMat
      );
      post.position.set(px, isOuter ? 0.58 : 1.08, 0);
      post.castShadow = true;
      group.add(post);
    });

    // Label hadapan rata pada tapak rak untuk 3 slot tabung uji (A: Air + pH, B: HNO3, C: NaOH)
    const labels = [
      { x: -0.86, title: "Tabung A / Tube A", sub: "10 cm³ H₂O", col: "#38bdf8" },
      { x: 0.0, title: "Tabung B / Tube B", sub: "5 cm³ HNO₃", col: "#f97316" },
      { x: 0.86, title: "Tabung C / Tube C", sub: "5 cm³ NaOH", col: "#a78bfa" }
    ];
    labels.forEach((lb) => {
      const tex = createRackLabelTexture(lb.title, lb.sub, lb.col);
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.76, 0.16),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      plate.position.set(lb.x, 0.09, 0.395);
      group.add(plate);
    });

    return { group, slotX: [-0.86, 0.0, 0.86] };
  }

  function createTubeUnit(tagName) {
    const pivot = new THREE.Group();
    const shell = APP.createInvertedTestTube(tagName);
    shell.group.rotation.z = Math.PI;
    shell.group.scale.setScalar(1.16);
    shell.group.position.set(0, 1.915, 0);
    // Sembunyikan turus air dalaman InvertedTestTube dan kawal cecair serta serbuk sendiri
    shell.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    pivot.add(shell.group);

    // Cecair dalam tabung uji
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.12,
      transparent: true,
      opacity: 0.44,
      depthWrite: false
    });
    const liqBody = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.148, 0.84, 24), liqMat);
    liqBody.position.y = 0.60;
    liqBody.renderOrder = 3;
    pivot.add(liqBody);

    const liqDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.148, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      liqMat
    );
    liqDome.position.y = 0.18;
    liqDome.renderOrder = 3;
    pivot.add(liqDome);

    // Sampel pepejal oksida putih di dasar tabung uji
    const solidMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 });
    const solidGroup = new THREE.Group();
    const solidBase = new THREE.Mesh(
      new THREE.SphereGeometry(0.142, 18, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
      solidMat
    );
    solidBase.position.y = 0.185;
    solidGroup.add(solidBase);
    const solidCone = new THREE.Mesh(new THREE.ConeGeometry(0.135, 0.19, 18), solidMat);
    solidCone.position.y = 0.28;
    solidGroup.add(solidCone);
    solidGroup.renderOrder = 4;
    pivot.add(solidGroup);

    // Buih gas SO₂ (apabila sampel ialah gas SO₂)
    const gasBubbles = [];
    const bGeo = new THREE.SphereGeometry(0.022, 8, 8);
    const bMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 });
    for (let i = 0; i < 8; i++) {
      const bm = new THREE.Mesh(bGeo, bMat);
      bm.visible = false;
      bm.userData = { p: i / 8, ox: Math.sin(i * 2.1) * 0.055, oz: Math.cos(i * 1.7) * 0.055 };
      bm.renderOrder = 5;
      pivot.add(bm);
      gasBubbles.push(bm);
    }

    function setSolidFraction(frac) {
      const f = Math.max(0, Math.min(1, frac));
      solidGroup.visible = f > 0.03;
      solidGroup.scale.set(0.65 + f * 0.35, 0.3 + f * 0.7, 0.65 + f * 0.35);
    }

    function setLiquidColor(hexOrColor, opacity) {
      if (typeof hexOrColor === "number") liqMat.color.setHex(hexOrColor);
      else liqMat.color.copy(hexOrColor);
      if (typeof opacity === "number") liqMat.opacity = opacity;
    }

    return { pivot, shell, liqMat, solidGroup, gasBubbles, setSolidFraction, setLiquidColor };
  }

  function mountPeriod3OxidesLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="p3o-shell"><div class="p3o-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      oxideId: "Na2O",
      step1Done: false,
      step2Done: false,
      step3Done: false,
      activeAnim: "none", // 'none' | 'step1' | 'step2' | 'step3'
      animT: 0,
      completed: {}, // { Na2O: true, ... }
      feedback: {
        kind: "info",
        title: "Langkah 1: Uji Keterlarutan dalam Air & Nilai pH<span class=\"bi-en\">Step 1: Test Solubility in Water & pH Value</span>",
        text: "Pilih salah satu daripada 6 oksida unsur Kala 3 di atas, kemudian uji keterlarutan dalam air suling + Penunjuk Semesta pada Tabung A.<span class=\"bi-en\">Select one of the 6 Period 3 oxides above, then test its solubility in distilled water + Universal Indicator in Tube A.</span>"
      }
    };

    container.innerHTML = `
      <div class="p3o-shell">
        <div class="p3o-head">
          <div>
            <span class="p3o-pill">Eksperimen Wajib 4.2 • T4 Bab 4 • Simulasi 3D (SP 4.6.2) <em class="bi-en-inline">Compulsory Experiment 4.2 • F4 Ch. 4 • 3D Simulation</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Sifat Kimia Oksida Unsur Merentasi Kala 3 (Na₂O → SO₂)<span class="bi-en">Chemical Properties of Oxides of Elements Across Period 3 (Na₂O → SO₂)</span></h3>
          </div>
          <div class="p3o-cam-bar">
            <button type="button" class="p3o-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="p3o-cam-btn" data-cam="rack">🧪 Zum Rak Tabung Uji <em class="bi-en-inline">Zoom Test Tube Rack</em></button>
            <button type="button" class="p3o-cam-btn" data-cam="burner">🔥 Zum Penunu Bunsen <em class="bi-en-inline">Zoom Bunsen Burner</em></button>
          </div>
        </div>

        <div class="p3o-oxides" id="p3oOxideBar"></div>

        <div class="p3o-grid">
          <div class="p3o-stage" id="p3oStageWrap">
            <div class="p3o-badge-left" id="p3oLeftBadge"></div>
            <div class="p3o-hud">
              <div style="font-size:0.62rem;color:#c4b5fd;font-weight:800;" id="p3oHudK">UJIAN AKTIF / ACTIVE TEST</div>
              <div id="p3oHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">Sedia (Langkah 1) / Ready (Step 1)</div>
            </div>
            <div class="p3o-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Jalankan 3 ujian KSSM (Air + pH, HNO₃ 2.0 M, NaOH 2.0 M) bagi setiap oksida <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Run all 3 KSSM tests (Water + pH, 2.0 M HNO₃, 2.0 M NaOH) for each oxide</em></div>
          </div>

          <div class="p3o-panel">
            <div class="p3o-steps" id="p3oStepTags"></div>
            <div id="p3oFeedbackSlot"></div>
            <div class="p3o-card" id="p3oActionCard"></div>
            <div class="p3o-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula ujian oksida semasa <em class="bi-en-inline">Reset current oxide test</em></span>
              <button type="button" id="p3oResetBtn" class="p3o-btn p3o-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="p3oSummarySlot"></div>
      </div>
    `;

    const oxideBar = container.querySelector("#p3oOxideBar");
    const stageWrap = container.querySelector("#p3oStageWrap");
    const leftBadge = container.querySelector("#p3oLeftBadge");
    const hudK = container.querySelector("#p3oHudK");
    const hudV = container.querySelector("#p3oHudV");
    const stepTags = container.querySelector("#p3oStepTags");
    const feedbackSlot = container.querySelector("#p3oFeedbackSlot");
    const actionCard = container.querySelector("#p3oActionCard");
    const summarySlot = container.querySelector("#p3oSummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.022);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 470);
    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 60);
    camera.position.set(...CAM_PRESETS.overview.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w0, h0);
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    stageWrap.insertBefore(renderer.domElement, stageWrap.firstChild);

    const envRT = APP.createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(...CAM_PRESETS.overview.target);
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 2.4;
    controls.maxDistance = 12.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.2, 8.8, 5.6);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Rak Tabung Uji di tengah-kiri (x = -0.25)
    const rack = createTestTubeRack3D();
    rack.group.position.set(-0.25, 0.0, 0.0);
    scene.add(rack.group);

    // 2. Tiga Tabung Uji (guna semula InvertedTestTube diterbalikkan tegak)
    const tubeA = createTubeUnit("Air_pH");
    const tubeB = createTubeUnit("HNO3");
    const tubeC = createTubeUnit("NaOH");
    const homePosA = new THREE.Vector3(-0.25 + rack.slotX[0], 0.18, 0.0);
    const homePosB = new THREE.Vector3(-0.25 + rack.slotX[1], 0.18, 0.0);
    const homePosC = new THREE.Vector3(-0.25 + rack.slotX[2], 0.18, 0.0);
    tubeA.pivot.position.copy(homePosA);
    tubeB.pivot.position.copy(homePosB);
    tubeC.pivot.position.copy(homePosC);
    scene.add(tubeA.pivot);
    scene.add(tubeB.pivot);
    scene.add(tubeC.pivot);

    // 3. Botol Penitis Penunjuk Semesta / Reagen (Kiri, x = -2.35)
    const dropper = APP.createDropperBottle("Penunjuk / Indicator", "Semesta / Universal pH", 0x16a34a);
    dropper.group.position.set(-2.35, 0.0, 0.25);
    scene.add(dropper.group);

    // Titisan cecair jatuh dari penitis
    const droplet = APP.createDropletMesh(0x22c55e, 0.036);
    scene.add(droplet);

    // 4. Rod Kaca Pengacau (rata di atas meja belakang rak)
    const glassRod = APP.createGlassRod();
    const rodHomePos = new THREE.Vector3(-1.88, 0.032, -0.65);
    glassRod.group.position.copy(rodHomePos);
    glassRod.group.rotation.set(0, 0, Math.PI / 2);
    scene.add(glassRod.group);

    // 5. Penunu Bunsen di sebelah kanan (x = 1.95) untuk memanaskan perlahan Tabung B & C
    const burner = APP.createBunsenBurner();
    burner.group.scale.setScalar(0.76);
    burner.group.position.set(1.95, 0.0, 0.0);
    scene.add(burner.group);

    // 6. Papan Label 3D Berkontras Tinggi (APP.createLabelSign)
    const dropperSign = APP.createLabelSign("PENUNJUK / UNIVERSAL IND.", "Titis ke Tabung A / Drop to Tube A", {
      width: 1.36, height: 0.36, borderColor: "#22c55e"
    });
    dropperSign.mesh.position.set(-2.35, 0.22, 1.04);
    dropperSign.mesh.rotation.x = -0.36;
    scene.add(dropperSign.mesh);

    const rackSign = APP.createLabelSign("OKSIDA KALA 3 / PERIOD 3: Na₂O", "Tabung / Tube A (H₂O) • B (HNO₃) • C (NaOH)", {
      width: 2.15, height: 0.38, borderColor: "#a78bfa"
    });
    rackSign.mesh.position.set(-0.25, 0.22, 0.96);
    rackSign.mesh.rotation.x = -0.36;
    scene.add(rackSign.mesh);

    const phResultSign = APP.createLabelSign("TABUNG A / TUBE A: pH", "Sedia Uji / Ready to Test", {
      width: 1.32, height: 0.36, borderColor: "#38bdf8"
    });
    phResultSign.mesh.position.set(homePosA.x, 2.40, -0.34);
    scene.add(phResultSign.mesh);

    const burnerSign = APP.createLabelSign("PENUNU BUNSEN / BURNER", "Panaskan Tabung B & C / Heat Tubes B & C", {
      width: 1.32, height: 0.36, borderColor: "#f97316"
    });
    burnerSign.mesh.position.set(1.95, 0.22, 0.96);
    burnerSign.mesh.rotation.x = -0.36;
    scene.add(burnerSign.mesh);

    // 7. Tangan Makmal Bersarung Tangan Automatik (AutoLabHand)
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.70, side: "right" });
    autoHand.register(dropper.dropperGroup, {
      offset: [0.02, 0.44, 0.0],
      rot: [0.14, 0.12, -0.10],
      pose: "pinch",
      scale: 0.86,
      priority: 4,
      activeFn: () => state.activeAnim === "step1" && state.animT < 0.56
    });
    autoHand.register(glassRod.group, {
      offset: [0.0, 1.55, 0.0],
      rot: [0.14, 0.12, -0.15],
      pose: "pinch",
      scale: 0.84,
      priority: 5,
      activeFn: () => state.activeAnim === "step1" && state.animT >= 0.44
    });
    autoHand.register(tubeB.pivot, {
      offset: [0.10, 1.58, 0.0],
      rot: [0.14, 0.12, -0.18],
      pose: "grip",
      scale: 0.88,
      priority: 4,
      activeFn: () => state.activeAnim === "step2"
    });
    autoHand.register(tubeC.pivot, {
      offset: [0.10, 1.58, 0.0],
      rot: [0.14, 0.12, -0.18],
      pose: "grip",
      scale: 0.88,
      priority: 4,
      activeFn: () => state.activeAnim === "step3"
    });

    // ======================== CAMERA PRESETS ========================
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key] || CAM_PRESETS.overview;
      camLerp = {
        fromPos: camera.position.clone(),
        pos: new THREE.Vector3(...p.pos),
        fromTgt: controls.target.clone(),
        target: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".p3o-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }

    container.querySelectorAll(".p3o-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE HELPERS ========================
    const clearWaterColor = new THREE.Color(0xe0f2fe);
    const tmpColor = new THREE.Color();

    function getOxide() {
      return OXIDES[state.oxideId];
    }

    function resetOxide(newId) {
      if (newId && OXIDES[newId]) state.oxideId = newId;
      const ox = getOxide();
      state.step1Done = false;
      state.step2Done = false;
      state.step3Done = false;
      state.activeAnim = "none";
      state.animT = 0;

      burner.setLit(false);
      droplet.visible = false;
      dropper.dropperGroup.position.set(0, 1.08, 0);
      glassRod.group.position.copy(rodHomePos);
      glassRod.group.rotation.set(0, 0, Math.PI / 2);

      tubeA.pivot.position.copy(homePosA);
      tubeA.pivot.rotation.set(0, 0, 0);
      tubeB.pivot.position.copy(homePosB);
      tubeB.pivot.rotation.set(0, 0, 0);
      tubeC.pivot.position.copy(homePosC);
      tubeC.pivot.rotation.set(0, 0, 0);

      tubeA.setLiquidColor(0xe0f2fe, 0.44);
      tubeB.setLiquidColor(0xe0f2fe, 0.42);
      tubeC.setLiquidColor(0xe0f2fe, 0.42);

      const initSolid = ox.isGas ? 0.0 : 1.0;
      tubeA.setSolidFraction(initSolid);
      tubeB.setSolidFraction(initSolid);
      tubeC.setSolidFraction(initSolid);

      [tubeA, tubeB, tubeC].forEach((tu) => {
        tu.gasBubbles.forEach((b) => { b.visible = false; });
      });

      rackSign.setText(`OKSIDA KALA 3 / PERIOD 3: ${ox.formula}`, `${ox.name} / ${ox.nameEn}`, ox.catColor);
      phResultSign.setText(`TABUNG A / TUBE A (${ox.formula})`, "Sedia Uji / Ready to Test", "#38bdf8");

      state.feedback = {
        kind: "info",
        title: `Langkah 1 (${ox.formula}): Uji Keterlarutan dalam 10 cm³ Air & Nilai pH<span class="bi-en">Step 1 (${ox.formula}): Test Solubility in 10 cm³ Water & pH Value</span>`,
        text: `Sampel ${ox.name} (${ox.state.toLowerCase()}) disediakan dalam 3 tabung uji (10 cm³ air suling, 5 cm³ HNO₃ 2.0 M, 5 cm³ NaOH 2.0 M). Klik butang Langkah 1 untuk menitis Penunjuk Semesta ke dalam Tabung A dan mengacau.<span class="bi-en">A sample of ${ox.nameEn.toLowerCase()} (${ox.stateEn.toLowerCase()}) is prepared in 3 test tubes (10 cm³ distilled water, 5 cm³ 2.0 M HNO₃, 5 cm³ 2.0 M NaOH). Click Step 1 to add Universal Indicator into Tube A and stir.</span>`
      };
      renderUI();
    }

    function runStep1() {
      if (state.activeAnim !== "none" || state.step1Done) return;
      const ox = getOxide();
      state.activeAnim = "step1";
      state.animT = 0.001;
      setCameraPreset("rack");
      state.feedback = {
        kind: "info",
        title: `Menguji ${ox.formula} dalam 10 cm³ Air Suling + Penunjuk Semesta...<span class="bi-en">Testing ${ox.formula} in 10 cm³ Distilled Water + Universal Indicator...</span>`,
        text: `Menitiskan Penunjuk Semesta ke dalam Tabung A (10 cm³ air suling) dan mengacau dengan rod kaca untuk menentukan keterlarutan serta bacaan pH digital.<span class="bi-en">Adding Universal Indicator dropwise into Tube A (10 cm³ distilled water) and stirring with a glass rod to determine solubility and digital pH reading.</span>`
      };
      renderUI();
    }

    function runStep2() {
      if (state.activeAnim !== "none" || !state.step1Done || state.step2Done) return;
      const ox = getOxide();
      state.activeAnim = "step2";
      state.animT = 0.001;
      burner.setLit(true);
      setCameraPreset("overview");
      state.feedback = {
        kind: "warn",
        title: `Langkah 2: Menguji ${ox.formula} dengan 5 cm³ Asid Nitrik, HNO₃ 2.0 mol dm⁻³...<span class="bi-en">Step 2: Testing ${ox.formula} with 5 cm³ Nitric Acid, 2.0 mol dm⁻³ HNO₃...</span>`,
        text: "Menambah 5 cm³ larutan HNO₃ 2.0 mol dm⁻³ ke dalam Tabung B dan memanaskan perlahan di atas nyalaan penunu Bunsen.<span class=\"bi-en\">Adding 5 cm³ of 2.0 mol dm⁻³ HNO₃ solution into Tube B and heating gently over the Bunsen burner flame.</span>"
      };
      renderUI();
    }

    function runStep3() {
      if (state.activeAnim !== "none" || !state.step2Done || state.step3Done) return;
      const ox = getOxide();
      state.activeAnim = "step3";
      state.animT = 0.001;
      burner.setLit(true);
      setCameraPreset("overview");
      state.feedback = {
        kind: "warn",
        title: `Langkah 3: Menguji ${ox.formula} dengan 5 cm³ Natrium Hidroksida, NaOH 2.0 mol dm⁻³...<span class="bi-en">Step 3: Testing ${ox.formula} with 5 cm³ Sodium Hydroxide, 2.0 mol dm⁻³ NaOH...</span>`,
        text: "Menambah 5 cm³ larutan NaOH 2.0 mol dm⁻³ ke dalam Tabung C dan memanaskan perlahan di atas nyalaan penunu Bunsen.<span class=\"bi-en\">Adding 5 cm³ of 2.0 mol dm⁻³ NaOH solution into Tube C and heating gently over the Bunsen burner flame.</span>"
      };
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const ox = getOxide();
      const doneCount = OXIDE_ORDER.filter((id) => state.completed[id]).length;

      // Bar 6 Oksida Kala 3
      oxideBar.innerHTML = OXIDE_ORDER.map((id) => {
        const item = OXIDES[id];
        const isDone = !!state.completed[id];
        const isActive = state.oxideId === id;
        return `
          <button type="button" class="p3o-ox-btn ${isActive ? "active" : ""} ${isDone ? "done" : ""}" data-ox="${id}">
            <span>${item.formula} ${isDone ? "✅" : ""}</span>
            <span class="p3o-ox-sub">${isDone ? `${item.category} <em class="bi-en-inline">${item.categoryEn}</em>` : `${item.state} <em class="bi-en-inline">${item.stateEn}</em>`}</span>
          </button>
        `;
      }).join("");

      oxideBar.querySelectorAll(".p3o-ox-btn").forEach((btn) => {
        btn.addEventListener("click", () => resetOxide(btn.dataset.ox));
      });

      // Badge kiri atas
      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${ox.formula} — ${ox.name} <em class="bi-en-inline">${ox.nameEn}</em></div>
        <div style="font-size:0.67rem;color:#7dd3fc;">Keadaan fizik <em class="bi-en-inline">Physical state</em>: ${ox.state} <em class="bi-en-inline">${ox.stateEn}</em></div>
      `;

      // Tag 3 langkah
      const s1 = state.step1Done ? "done" : "active";
      const s2 = state.step2Done ? "done" : (state.step1Done ? "active" : "");
      const s3 = state.step3Done ? "done" : (state.step2Done ? "active" : "");
      stepTags.innerHTML = `
        <div class="p3o-step-tag ${s1}">L1: Air &amp; pH <em class="bi-en-inline">Water &amp; pH</em></div>
        <div class="p3o-step-tag ${s2}">L2: HNO₃ 2.0M</div>
        <div class="p3o-step-tag ${s3}">L3: NaOH 2.0M</div>
      `;

      // Maklum balas
      feedbackSlot.innerHTML = `
        <div class="p3o-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      const busy = state.activeAnim !== "none";
      const nextOx = OXIDE_ORDER.find((id) => !state.completed[id]);

      // Skala rujukan Penunjuk Semesta
      const phStripHtml = `
        <div class="p3o-ph-strip" aria-label="Skala Warna Penunjuk Semesta">
          <div class="p3o-ph-chip" style="background:#ef4444;">pH 1–2</div>
          <div class="p3o-ph-chip" style="background:#f97316;">pH 3–4</div>
          <div class="p3o-ph-chip" style="background:#eab308;color:#111827;">pH 5–6</div>
          <div class="p3o-ph-chip" style="background:#16a34a;">pH 7</div>
          <div class="p3o-ph-chip" style="background:#0ea5e9;">pH 8</div>
          <div class="p3o-ph-chip" style="background:#2563eb;">pH 9–11</div>
          <div class="p3o-ph-chip" style="background:#7c3aed;">pH 12–14</div>
        </div>
      `;

      const phHexStr = `#${ox.phColorHex.toString(16).padStart(6, "0")}`;
      const phDigitalBadge = `
        <div class="p3o-ph-digital" aria-label="Bacaan Meter pH Digital">
          <div>
            <div style="font-size:0.62rem;color:#94a3b8;font-weight:700;">BACAAN pH DIGITAL • PENUNJUK SEMESTA <em class="bi-en-inline">DIGITAL pH • UNIVERSAL IND.</em></div>
            <div style="font-size:0.74rem;color:#e2e8f0;margin-top:2px;">
              ${state.step1Done
                ? `<span class="p3o-ph-swatch" style="background:${phHexStr};"></span>${ox.phColorName} <em class="bi-en-inline">${ox.phColorNameEn}</em>`
                : `<span class="p3o-ph-swatch" style="background:#16a34a;"></span>Menunggu ujian Tabung A (10 cm³ H₂O) <em class="bi-en-inline">Awaiting Tube A test</em>`}
            </div>
          </div>
          <strong style="font-size:1.0rem;color:${state.step1Done ? "#6ee7b7" : "#94a3b8"};white-space:nowrap;">
            ${state.step1Done ? ox.phRange : "pH —"}
          </strong>
        </div>
      `;

      actionCard.innerHTML = `
        <h4>Prosedur Ujian 3 Langkah: ${ox.formula}<span class="bi-en">3-Step Test Procedure: ${ox.formula}</span></h4>
        <div class="p3o-btn-stack" style="margin-top:6px;">
          <button type="button" id="p3oBtn1" class="p3o-btn ${state.step1Done ? "p3o-btn-primary" : "p3o-btn-blue"}" ${busy || state.step1Done ? "disabled" : ""}>
            <span>${state.step1Done ? "✅" : "💧"} Langkah 1: 10 cm³ Air Suling + Penunjuk Semesta &amp; Goncang <em class="bi-en-inline">Step 1: 10 cm³ Distilled Water + Universal Indicator &amp; Shake</em></span>
          </button>
          <button type="button" id="p3oBtn2" class="p3o-btn ${state.step2Done ? "p3o-btn-primary" : "p3o-btn-flame"}" ${busy || !state.step1Done || state.step2Done ? "disabled" : ""}>
            <span>${state.step2Done ? "✅" : "🔥"} Langkah 2: 5 cm³ HNO₃ 2.0 M &amp; Panaskan Perlahan <em class="bi-en-inline">Step 2: 5 cm³ 2.0 M HNO₃ &amp; Heat Gently</em></span>
          </button>
          <button type="button" id="p3oBtn3" class="p3o-btn ${state.step3Done ? "p3o-btn-primary" : "p3o-btn-purple"}" ${busy || !state.step2Done || state.step3Done ? "disabled" : ""}>
            <span>${state.step3Done ? "✅" : "🧪"} Langkah 3: 5 cm³ NaOH 2.0 M &amp; Panaskan Perlahan <em class="bi-en-inline">Step 3: 5 cm³ 2.0 M NaOH &amp; Heat Gently</em></span>
          </button>
        </div>
        ${phDigitalBadge}
        ${phStripHtml}
        <ul class="p3o-obs-list">
          ${state.step1Done ? `<li><strong>10 cm³ Air + pH <em class="bi-en-inline">Water + pH</em>:</strong> ${ox.waterSol} • <strong>${ox.phRange} (${ox.phColorName})</strong><span class="bi-en">${ox.waterSolEn} • ${ox.phRange} (${ox.phColorNameEn})</span></li>` : ""}
          ${state.step2Done ? `<li><strong>+ 5 cm³ HNO₃ 2.0 M:</strong> ${ox.acidObs}<span class="bi-en">${ox.acidObsEn}</span></li>` : ""}
          ${state.step3Done ? `<li><strong>+ 5 cm³ NaOH 2.0 M:</strong> ${ox.alkaliObs}<span class="bi-en">${ox.alkaliObsEn}</span></li>` : ""}
          ${state.step3Done ? `<li><strong>Pengelasan ${ox.formula} <em class="bi-en-inline">Classification</em>:</strong> <span class="p3o-cat-pill" style="background:${ox.catColor};">${ox.category} <em class="bi-en-inline">${ox.categoryEn}</em></span></li>` : ""}
        </ul>
        ${state.step3Done ? `
          <div class="p3o-btn-stack">
            ${nextOx
              ? `<button type="button" id="p3oNextOx" class="p3o-btn p3o-btn-blue"><span>➡️ Uji Oksida Seterusnya: ${OXIDES[nextOx].formula} (${OXIDES[nextOx].name}) <em class="bi-en-inline">Test Next Oxide: ${OXIDES[nextOx].formula} (${OXIDES[nextOx].nameEn})</em></span></button>`
              : `<div class="p3o-alert success"><strong>🏆 Tahniah!</strong> Kesemua 6 oksida unsur Kala 3 telah lengkap diuji dan dikelaskan!<span class="bi-en"><strong>Congratulations!</strong> All 6 Period 3 oxides have been completely tested and classified!</span></div>`
            }
          </div>
        ` : ""}
      `;

      actionCard.querySelector("#p3oBtn1").addEventListener("click", runStep1);
      actionCard.querySelector("#p3oBtn2").addEventListener("click", runStep2);
      actionCard.querySelector("#p3oBtn3").addEventListener("click", runStep3);
      const nb = actionCard.querySelector("#p3oNextOx");
      if (nb) nb.addEventListener("click", () => resetOxide(nextOx));

      // Rumusan & Jadual Pengelasan Oksida Kala 3 (dibuka sebaik sahaja >= 1 oksida selesai!)
      if (doneCount > 0) {
        const rows = OXIDE_ORDER.map((id) => {
          const item = OXIDES[id];
          const done = !!state.completed[id];
          return `
            <tr style="${done ? "" : "opacity:0.46;"}">
              <td><strong>${item.formula}</strong><br/><span style="font-size:0.67rem;color:#94a3b8;">${item.name} <em class="bi-en-inline">${item.nameEn}</em></span></td>
              <td>${done ? `${item.waterSol}<br/><strong>${item.phRange}</strong> (${item.phColorName})<span class="bi-en">${item.waterSolEn} • ${item.phColorNameEn}</span>` : `<em>Belum diuji <span class="bi-en">Not tested yet</span></em>`}</td>
              <td>${done ? (item.reactsAcid ? `<strong style="color:#6ee7b7;">Melarut <em class="bi-en-inline">Dissolves</em></strong><br/><code>${item.acidEq}</code><span class="bi-en"><code>${item.acidEqEn}</code></span>` : `<span style="color:#fda4af;">Tidak bertindak balas<span class="bi-en">Does not react</span></span>`) : "<em>—</em>"}</td>
              <td>${done ? (item.reactsAlkali ? `<strong style="color:#6ee7b7;">Melarut <em class="bi-en-inline">Dissolves</em></strong><br/><code>${item.alkaliEq}</code><span class="bi-en"><code>${item.alkaliEqEn}</code></span>` : `<span style="color:#fda4af;">Tidak bertindak balas<span class="bi-en">Does not react</span></span>`) : "<em>—</em>"}</td>
              <td>${done ? `<span class="p3o-cat-pill" style="background:${item.catColor};">${item.category}<span class="bi-en">${item.categoryEn}</span></span>` : "<em>—</em>"}</td>
            </tr>
          `;
        }).join("");

        summarySlot.innerHTML = `
          <div class="p3o-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Jadual Rumusan Pengelasan Sifat Kimia Oksida Merentasi Kala 3 (${doneCount}/6 Oksida)<span class="bi-en">Summary Table: Classification of Chemical Properties of Oxides Across Period 3 (${doneCount}/6 Oxides)</span></strong>
            <div class="p3o-trend-bar">
              <div class="p3o-trend-seg" style="background:linear-gradient(135deg,#7c3aed,#2563eb);">Oksida Bes (Na₂O, MgO)<span class="bi-en">Basic Oxides</span></div>
              <div class="p3o-trend-seg" style="background:linear-gradient(135deg,#059669,#10b981);">Oksida Amfoterik (Al₂O₃)<span class="bi-en">Amphoteric Oxide</span></div>
              <div class="p3o-trend-seg" style="background:linear-gradient(135deg,#ea580c,#ef4444);">Oksida Asid (SiO₂, P₄O₁₀, SO₂)<span class="bi-en">Acidic Oxides</span></div>
            </div>
            <table class="p3o-table">
              <thead>
                <tr>
                  <th>Oksida Kala 3<span class="bi-en">Period 3 Oxide</span></th>
                  <th>Keterlarutan Air &amp; Nilai pH<span class="bi-en">Water Solubility &amp; pH</span></th>
                  <th>Tindak Balas dengan HNO₃ (2.0 M)<span class="bi-en">Reaction with HNO₃ (2.0 M)</span></th>
                  <th>Tindak Balas dengan NaOH (2.0 M)<span class="bi-en">Reaction with NaOH (2.0 M)</span></th>
                  <th>Pengelasan Sifat<span class="bi-en">Classification</span></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
            <div class="p3o-alert info" style="margin-top:10px;">
              <strong>📌 Rumusan Trend Kala 3 (KSSM SP 4.6.2): <em class="bi-en-inline">Period 3 Trend Summary (KSSM LS 4.6.2)</em></strong> Merentasi Kala 3 dari kiri ke kanan, sifat oksida unsur berubah secara beransur-ansur daripada <strong>Oksida Bes</strong> (Na₂O, MgO — bertindak balas dengan asid) → <strong>Oksida Amfoterik</strong> (Al₂O₃ — bertindak balas dengan kedua-dua asid dan alkali) → <strong>Oksida Asid</strong> (SiO₂, P₄O₁₀, SO₂ — bertindak balas dengan alkali).
              <span class="bi-en">Across Period 3 from left to right, the chemical properties of oxides change gradually from <strong>Basic Oxides</strong> (Na₂O, MgO — react with acids) → <strong>Amphoteric Oxide</strong> (Al₂O₃ — reacts with both acids and alkalis) → <strong>Acidic Oxides</strong> (SiO₂, P₄O₁₀, SO₂ — react with alkalis).</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#p3oResetBtn").addEventListener("click", () => resetOxide(state.oxideId));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const ox = getOxide();
      burner.updateFlame(elapsed);

      // Animasi Langkah 1: Titis Penunjuk Semesta + Kacau/Goncang Tabung A
      if (state.activeAnim === "step1") {
        state.animT = Math.min(1, state.animT + dt * 0.42);
        const p = state.animT;
        const targetDx = homePosA.x - dropper.group.position.x;
        const targetDz = homePosA.z - dropper.group.position.z;

        if (p < 0.40) {
          // 1. Angkat penitis menegak dahulu (y=3.02, hujung 2.30 > mulut 2.095), baru gerak mendatar & titis
          const k = p / 0.40;
          if (k < 0.25) {
            const liftK = k / 0.25;
            dropper.dropperGroup.position.set(0, 1.08 + liftK * (3.02 - 1.08), 0);
            droplet.visible = false;
          } else if (k < 0.50) {
            const slideK = (k - 0.25) / 0.25;
            dropper.dropperGroup.position.set(targetDx * slideK, 3.02, targetDz * slideK);
            droplet.visible = false;
          } else {
            dropper.dropperGroup.position.set(targetDx, 3.02, targetDz);
            droplet.visible = true;
            const dp = (((k - 0.50) / 0.50) * 2) % 1;
            droplet.position.set(homePosA.x, 2.26 - dp * (2.26 - 0.95), 0.0);
          }
        } else if (p < 0.85) {
          // 2. Kembalikan penitis di atas mulut tabung, masukkan rod kaca dari atas & kacau
          droplet.visible = false;
          const k = (p - 0.40) / 0.45;
          if (k < 0.22) {
            const retSlide = k / 0.22;
            dropper.dropperGroup.position.set(targetDx * (1 - retSlide), 3.02, targetDz * (1 - retSlide));
          } else if (k < 0.44) {
            const retDrop = (k - 0.22) / 0.22;
            dropper.dropperGroup.position.set(0, 3.02 - retDrop * (3.02 - 1.08), 0);
          } else {
            dropper.dropperGroup.position.set(0, 1.08, 0);
          }

          if (k < 0.16) {
            // Angkat rod kaca ke atas mulut Tabung A (y=2.28) dan tegakkan sebelum turun
            const rk = k / 0.16;
            glassRod.group.position.set(
              rodHomePos.x + (homePosA.x - rodHomePos.x) * rk,
              rodHomePos.y + (2.28 - rodHomePos.y) * rk,
              rodHomePos.z * (1 - rk)
            );
            glassRod.group.rotation.set(0, 0, Math.PI / 2 - rk * (Math.PI / 2 + 0.06));
          } else if (k < 0.26) {
            // Turun menegak ke dalam Tabung A
            const dk = (k - 0.16) / 0.10;
            glassRod.group.position.set(homePosA.x, 2.28 - dk * (2.28 - 0.38), 0);
            glassRod.group.rotation.set(0, 0, -0.06);
          } else {
            const stirK = (k - 0.26) / 0.74;
            const ang = stirK * Math.PI * 6;
            glassRod.group.rotation.set(0, 0, -0.06);
            glassRod.group.position.set(homePosA.x + Math.cos(ang) * 0.042, 0.38, Math.sin(ang) * 0.042);
          }

          tmpColor.copy(clearWaterColor).lerp(new THREE.Color(ox.phColorHex), k);
          tubeA.setLiquidColor(tmpColor, 0.44 + k * 0.28);
          if (!ox.isGas) {
            tubeA.setSolidFraction(1.0 - k * (1.0 - ox.waterResidualFrac));
          } else {
            tubeA.gasBubbles.forEach((b) => {
              b.visible = true;
              b.userData.p = (b.userData.p + dt * 0.9) % 1;
              b.position.set(b.userData.ox, 0.22 + b.userData.p * 0.72, b.userData.oz);
            });
          }
        } else {
          // 3. Kembalikan rod kaca: angkat menegak ke y=2.28 dahulu SEBELUM putar melintang & pulang ke meja
          dropper.dropperGroup.position.set(0, 1.08, 0);
          tubeA.gasBubbles.forEach((b) => { b.visible = false; });
          const k = (p - 0.85) / 0.15;
          if (k < 0.45) {
            const liftK = k / 0.45;
            glassRod.group.position.set(homePosA.x, 0.38 + liftK * (2.28 - 0.38), 0);
            glassRod.group.rotation.set(0, 0, -0.06);
          } else {
            const retK = (k - 0.45) / 0.55;
            glassRod.group.position.set(
              homePosA.x + (rodHomePos.x - homePosA.x) * retK,
              2.28 + (rodHomePos.y - 2.28) * retK,
              rodHomePos.z * retK
            );
            glassRod.group.rotation.set(0, 0, -0.06 + retK * (Math.PI / 2 + 0.06));
          }

          if (p >= 1) {
            dropper.dropperGroup.position.set(0, 1.08, 0);
            glassRod.group.position.copy(rodHomePos);
            glassRod.group.rotation.set(0, 0, Math.PI / 2);
            state.activeAnim = "none";
            state.step1Done = true;
            tubeA.setLiquidColor(ox.phColorHex, 0.72);
            tubeA.setSolidFraction(ox.isGas ? 0 : ox.waterResidualFrac);
            phResultSign.setText(`${ox.formula}: ${ox.phRange}`, `${ox.phColorName} / ${ox.phColorNameEn}`, `#${ox.phColorHex.toString(16).padStart(6, "0")}`);
            state.feedback = {
              kind: "success",
              title: `Keputusan Langkah 1 (${ox.formula}): ${ox.phRange} — ${ox.phColorName}<span class="bi-en">Step 1 Result (${ox.formula}): ${ox.phRange} — ${ox.phColorNameEn}</span>`,
              text: `${ox.waterSol}. Persamaan: ${ox.waterEq}. Teruskan ke Langkah 2 (tindak balas dengan 5 cm³ asid HNO₃ 2.0 M).<span class="bi-en">${ox.waterSolEn}. Equation: ${ox.waterEqEn}. Proceed to Step 2 (reaction with 5 cm³ 2.0 M HNO₃ acid).</span>`
            };
            renderUI();
          }
        }
      }

      // Animasi Langkah 2 (Tabung B + HNO3 + Panas Perlahan) & Langkah 3 (Tabung C + NaOH + Panas Perlahan)
      if (state.activeAnim === "step2" || state.activeAnim === "step3") {
        const isStep2 = state.activeAnim === "step2";
        const tube = isStep2 ? tubeB : tubeC;
        const homePos = isStep2 ? homePosB : homePosC;
        const reacts = isStep2 ? ox.reactsAcid : ox.reactsAlkali;
        const heatPos = new THREE.Vector3(1.95, 1.56, 0.0);

        state.animT = Math.min(1, state.animT + dt * 0.36);
        const p = state.animT;

        if (p < 0.14) {
          // Fasa 1: Angkat tabung uji menegak lurus keluar daripada rak ke y = 2.30 (elak pembahagi rak & tabung sebelah)
          const k = p / 0.14;
          tube.pivot.position.set(homePos.x, homePos.y + k * (2.30 - homePos.y), homePos.z);
          tube.pivot.rotation.z = 0;
        } else if (p < 0.28) {
          // Fasa 2: Gerak mendatar melepasi rak pada y = 2.30, kemudian turun ke atas nyalaan Penunu Bunsen
          const k = (p - 0.14) / 0.14;
          if (k < 0.65) {
            const gk = k / 0.65;
            tube.pivot.position.set(homePos.x + (heatPos.x - homePos.x) * gk, 2.30, 0.0);
            tube.pivot.rotation.z = -gk * 0.10;
          } else {
            const dk = (k - 0.65) / 0.35;
            tube.pivot.position.set(heatPos.x, 2.30 + (heatPos.y - 2.30) * dk, 0.0);
            tube.pivot.rotation.z = -0.10 - dk * 0.12;
          }
        } else if (p < 0.78) {
          // Panaskan perlahan di atas nyalaan penunu Bunsen (hayunan lembut)
          const k = (p - 0.28) / 0.50;
          tube.pivot.position.set(
            heatPos.x + Math.sin(elapsed * 5.2) * 0.09,
            heatPos.y + Math.cos(elapsed * 3.8) * 0.04,
            0.0
          );
          tube.pivot.rotation.z = -0.22 + Math.sin(elapsed * 4.5) * 0.05;
          if (!ox.isGas) {
            tube.setSolidFraction(reacts ? (1.0 - k) : 1.0);
          } else {
            tube.gasBubbles.forEach((b) => {
              b.visible = reacts;
              if (reacts) {
                b.userData.p = (b.userData.p + dt * 1.1) % 1;
                b.position.set(b.userData.ox, 0.22 + b.userData.p * 0.72, b.userData.oz);
              }
            });
          }
        } else {
          // Padamkan api & kembalikan tabung uji ke rak secara simetri (angkat ke y=2.30 -> gelongsor -> turun menegak)
          burner.setLit(false);
          tube.gasBubbles.forEach((b) => { b.visible = false; });
          const k = (p - 0.78) / 0.22;
          if (k < 0.22) {
            const lk = k / 0.22;
            tube.pivot.position.set(heatPos.x, heatPos.y + (2.30 - heatPos.y) * lk, 0.0);
            tube.pivot.rotation.z = -0.22 * (1 - lk * 0.5);
          } else if (k < 0.62) {
            const gk = (k - 0.22) / 0.40;
            tube.pivot.position.set(heatPos.x + (homePos.x - heatPos.x) * gk, 2.30, 0.0);
            tube.pivot.rotation.z = -0.11 * (1 - gk);
          } else {
            const dk = (k - 0.62) / 0.38;
            tube.pivot.position.set(homePos.x, 2.30 + (homePos.y - 2.30) * dk, homePos.z);
            tube.pivot.rotation.z = 0;
          }

          if (p >= 1) {
            tube.pivot.position.copy(homePos);
            tube.pivot.rotation.set(0, 0, 0);
            tube.setSolidFraction((!ox.isGas && !reacts) ? 1.0 : 0.0);
            state.activeAnim = "none";

            if (isStep2) {
              state.step2Done = true;
              state.feedback = {
                kind: reacts ? "success" : "info",
                title: `Keputusan Langkah 2 (${ox.formula} + 5 cm³ HNO₃): ${reacts ? "Melarut!" : "Tiada Tindak Balas"}<span class="bi-en">Step 2 Result (${ox.formula} + 5 cm³ HNO₃): ${reacts ? "Dissolves!" : "No Reaction"}</span>`,
                text: `${ox.acidObs} Teruskan ke Langkah 3 (tindak balas dengan 5 cm³ alkali NaOH 2.0 M).<span class="bi-en">${ox.acidObsEn} Proceed to Step 3 (reaction with 5 cm³ 2.0 M NaOH alkali).</span>`
              };
            } else {
              state.step3Done = true;
              state.completed[ox.id] = true;
              state.feedback = {
                kind: "success",
                title: `Selesai (${ox.formula}): Dikelaskan sebagai ${ox.category}!<span class="bi-en">Complete (${ox.formula}): Classified as ${ox.categoryEn}!</span>`,
                text: `${ox.alkaliObs} Jadual Rumusan Pengelasan Oksida Kala 3 di bawah telah dikemas kini.<span class="bi-en">${ox.alkaliObsEn} The Period 3 Oxides Classification Summary Table below has been updated.</span>`
              };
            }
            renderUI();
          }
        }
      }

      // Kemas kini HUD
      if (state.activeAnim === "step1") {
        hudK.textContent = "TABUNG A • AIR + pH / TUBE A • WATER + pH";
        hudV.textContent = `Menguji / Testing ${ox.formula}...`;
      } else if (state.activeAnim === "step2") {
        hudK.textContent = "TABUNG B / TUBE B • HNO₃ 2.0 M";
        hudV.textContent = "Memanaskan Perlahan / Heating Gently";
      } else if (state.activeAnim === "step3") {
        hudK.textContent = "TABUNG C / TUBE C • NaOH 2.0 M";
        hudV.textContent = "Memanaskan Perlahan / Heating Gently";
      } else if (state.step3Done) {
        hudK.textContent = `PENGELASAN / CLASS: ${ox.formula}`;
        hudV.textContent = `${ox.category} / ${ox.categoryEn}`;
      } else if (state.step1Done) {
        hudK.textContent = `NILAI pH / pH VALUE: ${ox.formula}`;
        hudV.textContent = ox.phRange;
      } else {
        hudK.textContent = "UJIAN AKTIF / ACTIVE TEST";
        hudV.textContent = `Sedia / Ready (${ox.formula})`;
      }

      // Pratetap kamera licin
      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.pos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.target, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    resetOxide("Na2O");
    rafId = requestAnimationFrame(animate);

    function onResize() {
      const w = Math.max(280, stageWrap.clientWidth || 560);
      const h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // Pembersihan memori WebGL bersih apabila unmount
    return function dispose() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      APP.disposeObject3D(scene);
      if (envRT && typeof envRT.dispose === "function") envRT.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }

  global.KIMIA_PERIOD3_OXIDES_3D = {
    mountPeriod3OxidesLab3D
  };
})(window);
