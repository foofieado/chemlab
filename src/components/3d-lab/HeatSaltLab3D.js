/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 6 (SP 6.10.2)
   Kesan Haba ke atas Garam Karbonat & Garam Nitrat (5 Garam Utama KSSM):
     • CuCO₃, ZnCO₃, PbCO₃, Cu(NO₃)₂, Pb(NO₃)₂
   Sifar geometri radas kaca baharu — guna semula terus daripada ApparatusLibrary:
     RetortStand, InvertedTestTube (Tabung Didih & Tabung Uji Air Kapur),
     BunsenBurner, DeliveryTube, WoodenSplint.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.20, 2.75, 6.85], target: [0.18, 1.98, 0.0] },
    heating: { pos: [-1.05, 2.08, 3.30], target: [-1.05, 1.88, 0.0] },
    limewater: { pos: [1.48, 1.92, 3.32], target: [1.45, 1.56, 0.06] }
  };

  const SALTS = {
    CuCO3: {
      id: "CuCO3",
      formula: "CuCO₃",
      name: "Kuprum(II) karbonat",
      nameEn: "Copper(II) carbonate",
      group: "Garam Karbonat",
      groupEn: "Carbonate Salt",
      initColorHex: 0x10b981,
      initColorText: "Pepejal hijau / Green solid",
      initColorHtml: 'Pepejal hijau <em class="bi-en-inline">Green solid</em>',
      hotColorHex: 0x1c1917,
      hotColorText: "Pepejal hitam / Black solid (CuO)",
      hotColorHtml: 'Pepejal hitam (CuO) <em class="bi-en-inline">Black solid</em>',
      coolColorHex: 0x1c1917,
      coolColorText: "Pepejal hitam / Black solid (CuO)",
      coolColorHtml: 'Pepejal hitam (CuO) <em class="bi-en-inline">Black solid</em>',
      oxideFormula: "CuO",
      gasList: 'CO₂ (tidak berwarna) <em class="bi-en-inline">(colourless)</em>',
      hasCO2: true,
      hasNO2: false,
      hasO2: false,
      limeResult: 'Air kapur menjadi keruh (mendakan putih CaCO₃ terbentuk).<span class="bi-en">Limewater turns chalky/cloudy (white CaCO₃ precipitate formed).</span>',
      litmusResult: 'Tiada gas perang terbebas; kertas litmus biru lembap tidak menunjukkan perubahan gas berasid kuat (CO₂ hanya berasid sangat lemah).<span class="bi-en">No brown gas released; damp blue litmus paper shows no strong acidic gas change (CO₂ is only very weakly acidic).</span>',
      splintResult: 'Kayu uji berbara tidak menyala semula (terpadam kerana gas CO₂ tidak menyokong pembakaran).<span class="bi-en">Glowing wooden splinter does not relight (extinguished as CO₂ gas does not support combustion).</span>',
      equation: "CuCO₃(p/s) → CuO(p/s) + CO₂(g)",
      examTip: 'CuCO₃ (hijau) terurai menghasilkan baki hitam CuO dan gas CO₂ yang mengeruhkan air kapur.<span class="bi-en">CuCO₃ (green) decomposes to produce a black residue of CuO and CO₂ gas which turns limewater chalky.</span>'
    },
    ZnCO3: {
      id: "ZnCO3",
      formula: "ZnCO₃",
      name: "Zink karbonat",
      nameEn: "Zinc carbonate",
      group: "Garam Karbonat",
      groupEn: "Carbonate Salt",
      initColorHex: 0xf1f5f9,
      initColorText: "Pepejal putih / White solid",
      initColorHtml: 'Pepejal putih <em class="bi-en-inline">White solid</em>',
      hotColorHex: 0xfacc15,
      hotColorText: "Kuning panas / Yellow hot (ZnO)",
      hotColorHtml: 'Kuning semasa panas (ZnO) <em class="bi-en-inline">Yellow when hot</em>',
      coolColorHex: 0xf8fafc,
      coolColorText: "Putih sejuk / White cold (ZnO)",
      coolColorHtml: 'Putih semasa sejuk (ZnO) <em class="bi-en-inline">White when cold</em>',
      oxideFormula: "ZnO",
      gasList: 'CO₂ (tidak berwarna) <em class="bi-en-inline">(colourless)</em>',
      hasCO2: true,
      hasNO2: false,
      hasO2: false,
      limeResult: 'Air kapur menjadi keruh (kehadiran gas karbon dioksida, CO₂).<span class="bi-en">Limewater turns chalky/cloudy (presence of carbon dioxide gas, CO₂).</span>',
      litmusResult: 'Tiada gas perang terbebas; tiada perubahan ketara daripada gas berasid kuat.<span class="bi-en">No brown gas released; no significant change from strong acidic gas.</span>',
      splintResult: 'Kayu uji berbara tidak menyala semula (terpadam oleh gas CO₂).<span class="bi-en">Glowing wooden splinter does not relight (extinguished by CO₂ gas).</span>',
      equation: "ZnCO₃(p/s) → ZnO(p/s) + CO₂(g)",
      examTip: 'Ciri khas ZnO: kuning semasa panas, bertukar kembali menjadi putih semasa sejuk!<span class="bi-en">Special characteristic of ZnO: yellow when hot, turns back to white when cold!</span>'
    },
    PbCO3: {
      id: "PbCO3",
      formula: "PbCO₃",
      name: "Plumbum(II) karbonat",
      nameEn: "Lead(II) carbonate",
      group: "Garam Karbonat",
      groupEn: "Carbonate Salt",
      initColorHex: 0xf1f5f9,
      initColorText: "Pepejal putih / White solid",
      initColorHtml: 'Pepejal putih <em class="bi-en-inline">White solid</em>',
      hotColorHex: 0x92400e,
      hotColorText: "Perang panas / Brown hot (PbO)",
      hotColorHtml: 'Perang semasa panas (PbO) <em class="bi-en-inline">Brown when hot</em>',
      coolColorHex: 0xfbbf24,
      coolColorText: "Kuning sejuk / Yellow cold (PbO)",
      coolColorHtml: 'Kuning semasa sejuk (PbO) <em class="bi-en-inline">Yellow when cold</em>',
      oxideFormula: "PbO",
      gasList: 'CO₂ (tidak berwarna) <em class="bi-en-inline">(colourless)</em>',
      hasCO2: true,
      hasNO2: false,
      hasO2: false,
      limeResult: 'Air kapur menjadi keruh (kehadiran gas karbon dioksida, CO₂).<span class="bi-en">Limewater turns chalky/cloudy (presence of carbon dioxide gas, CO₂).</span>',
      litmusResult: 'Tiada gas perang terbebas; tiada perubahan ketara daripada gas berasid kuat.<span class="bi-en">No brown gas released; no significant change from strong acidic gas.</span>',
      splintResult: 'Kayu uji berbara tidak menyala semula (terpadam oleh gas CO₂).<span class="bi-en">Glowing wooden splinter does not relight (extinguished by CO₂ gas).</span>',
      equation: "PbCO₃(p/s) → PbO(p/s) + CO₂(g)",
      examTip: 'Ciri khas PbO: perang semasa panas, bertukar menjadi kuning semasa sejuk!<span class="bi-en">Special characteristic of PbO: brown when hot, turns yellow when cold!</span>'
    },
    CuNO3: {
      id: "CuNO3",
      formula: "Cu(NO₃)₂",
      name: "Kuprum(II) nitrat",
      nameEn: "Copper(II) nitrate",
      group: "Garam Nitrat",
      groupEn: "Nitrate Salt",
      initColorHex: 0x2563eb,
      initColorText: "Pepejal biru / Blue solid",
      initColorHtml: 'Pepejal biru <em class="bi-en-inline">Blue solid</em>',
      hotColorHex: 0x1c1917,
      hotColorText: "Pepejal hitam / Black solid (CuO)",
      hotColorHtml: 'Pepejal hitam (CuO) <em class="bi-en-inline">Black solid</em>',
      coolColorHex: 0x1c1917,
      coolColorText: "Pepejal hitam / Black solid (CuO)",
      coolColorHtml: 'Pepejal hitam (CuO) <em class="bi-en-inline">Black solid</em>',
      oxideFormula: "CuO",
      gasList: 'NO₂ (gas perang <em class="bi-en-inline">brown gas</em>) + O₂ (tidak berwarna <em class="bi-en-inline">colourless</em>)',
      hasCO2: false,
      hasNO2: true,
      hasO2: true,
      limeResult: 'Air kapur kekal tidak berwarna (tiada gas CO₂ terbebas).<span class="bi-en">Limewater remains colourless (no CO₂ gas released).</span>',
      litmusResult: 'Gas perang (NO₂) menukarkan kertas litmus biru lembap menjadi merah (gas bersifat asid).<span class="bi-en">Brown gas (NO₂) turns damp blue litmus paper red (acidic gas).</span>',
      splintResult: 'Kayu uji berbara menyala semula dengan marak (mengesahkan kehadiran gas oksigen, O₂).<span class="bi-en">Glowing wooden splinter relights brightly (confirming presence of oxygen gas, O₂).</span>',
      equation: "2Cu(NO₃)₂(p/s) → 2CuO(p/s) + 4NO₂(g) + O₂(g)",
      examTip: 'Garam nitrat logam (kecuali Na/K) membebaskan DUA gas: NO₂ (perang, asid) dan O₂ (menyala semula kayu uji berbara).<span class="bi-en">Metal nitrate salts (except Na/K) release TWO gases: NO₂ (brown, acidic) and O₂ (relights glowing wooden splinter).</span>'
    },
    PbNO3: {
      id: "PbNO3",
      formula: "Pb(NO₃)₂",
      name: "Plumbum(II) nitrat",
      nameEn: "Lead(II) nitrate",
      group: "Garam Nitrat",
      groupEn: "Nitrate Salt",
      initColorHex: 0xf1f5f9,
      initColorText: "Pepejal putih / White solid",
      initColorHtml: 'Pepejal putih <em class="bi-en-inline">White solid</em>',
      hotColorHex: 0x92400e,
      hotColorText: "Perang panas / Brown hot (PbO)",
      hotColorHtml: 'Perang semasa panas (PbO) <em class="bi-en-inline">Brown when hot</em>',
      coolColorHex: 0xfbbf24,
      coolColorText: "Kuning sejuk / Yellow cold (PbO)",
      coolColorHtml: 'Kuning semasa sejuk (PbO) <em class="bi-en-inline">Yellow when cold</em>',
      oxideFormula: "PbO",
      gasList: 'NO₂ (gas perang <em class="bi-en-inline">brown gas</em>) + O₂ (tidak berwarna <em class="bi-en-inline">colourless</em>)',
      hasCO2: false,
      hasNO2: true,
      hasO2: true,
      limeResult: 'Air kapur kekal tidak berwarna (tiada gas CO₂ terbebas).<span class="bi-en">Limewater remains colourless (no CO₂ gas released).</span>',
      litmusResult: 'Gas perang (NO₂) menukarkan kertas litmus biru lembap menjadi merah (gas bersifat asid).<span class="bi-en">Brown gas (NO₂) turns damp blue litmus paper red (acidic gas).</span>',
      splintResult: 'Kayu uji berbara menyala semula dengan marak (mengesahkan kehadiran gas oksigen, O₂).<span class="bi-en">Glowing wooden splinter relights brightly (confirming presence of oxygen gas, O₂).</span>',
      equation: "2Pb(NO₃)₂(p/s) → 2PbO(p/s) + 4NO₂(g) + O₂(g)",
      examTip: 'Pb(NO₃)₂ menghasilkan bunyi meretik ringan, gas perang NO₂, gas O₂ dan baki PbO (perang panas → kuning sejuk).<span class="bi-en">Pb(NO₃)₂ produces slight crackling sound, brown NO₂ gas, O₂ gas, and PbO residue (brown when hot → yellow when cold).</span>'
    }
  };

  const SALT_ORDER = ["CuCO3", "ZnCO3", "PbCO3", "CuNO3", "PbNO3"];

  function injectStyles() {
    if (document.getElementById("hs3d-styles")) return;
    const s = document.createElement("style");
    s.id = "hs3d-styles";
    s.textContent = `
      .hs3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(251,146,60,0.32); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .hs3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .hs3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(249,115,22,0.18); border: 1px solid rgba(251,146,60,0.5); color: #fed7aa; }
      .hs3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .hs3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .hs3d-cam-btn.active { background: linear-gradient(135deg,#ea580c,#f97316); border-color: #fdba74; color: #fff; }
      .hs3d-salts { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      @media (max-width:820px){ .hs3d-salts { grid-template-columns: repeat(2,minmax(0,1fr)); } }
      .hs3d-salt-btn { background: rgba(15,23,42,0.85); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 8px 9px; font-size: 0.76rem; font-weight: 800; cursor: pointer; text-align: left; display: flex; flex-direction: column; gap: 2px; transition: transform 0.12s ease, border-color 0.15s ease; }
      .hs3d-salt-btn:hover { transform: translateY(-1px); border-color: rgba(251,146,60,0.65); }
      .hs3d-salt-btn.active { background: linear-gradient(135deg,#1d4ed8,#0284c7); border-color: #7dd3fc; color: #fff; }
      .hs3d-salt-btn.done { border-color: rgba(52,211,153,0.65); }
      .hs3d-salt-sub { font-size: 0.66rem; font-weight: 600; opacity: 0.85; }
      .hs3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .hs3d-grid { grid-template-columns: 1fr; } }
      .hs3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .hs3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .hs3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(251,146,60,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 215px; }
      .hs3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.4); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .hs3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .hs3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .hs3d-card { background: rgba(15,23,42,0.86); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .hs3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .hs3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .hs3d-steps { display: flex; gap: 6px; margin-bottom: 8px; }
      .hs3d-step-tag { flex: 1; text-align: center; font-size: 0.68rem; font-weight: 800; padding: 5px 6px; border-radius: 8px; background: rgba(30,41,59,0.8); color: #94a3b8; border: 1px solid rgba(148,163,184,0.2); }
      .hs3d-step-tag.active { background: rgba(249,115,22,0.22); color: #fdba74; border-color: rgba(251,146,60,0.6); }
      .hs3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.5); }
      .hs3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .hs3d-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .hs3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .hs3d-btn-flame { background: linear-gradient(135deg,#ea580c,#f97316); color: #fff; }
      .hs3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .hs3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .hs3d-btn-danger { background: linear-gradient(135deg,#dc2626,#ef4444); color: #fff; }
      .hs3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .hs3d-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .hs3d-test-grid { display: grid; grid-template-columns: 1fr; gap: 6px; margin-top: 8px; }
      .hs3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .hs3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .hs3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .hs3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .hs3d-alert.danger { background: rgba(239,68,68,0.18); border: 1px solid rgba(248,113,113,0.65); color: #fecaca; }
      .hs3d-obs-list { margin: 8px 0 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 0.74rem; }
      .hs3d-obs-list li { background: rgba(30,41,59,0.7); border: 1px solid rgba(148,163,184,0.2); border-radius: 8px; padding: 6px 8px; color: #e2e8f0; }
      .hs3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.45); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .hs3d-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; min-width: 640px; }
      .hs3d-table th, .hs3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: left; vertical-align: top; }
      .hs3d-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
      .hs3d-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 5px; vertical-align: middle; border: 1px solid rgba(255,255,255,0.4); }
    `;
    document.head.appendChild(s);
  }

  function mountHeatSaltLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="hs3d-shell"><div class="hs3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      saltId: "CuCO3",
      // step: 0 = belum susun radas, 1 = radas tersusun (sedia panaskan), 2 = sedang/telah dipanaskan + uji gas,
      // 3 = salur penghantar telah dikeluarkan (sedia padam penunu), 4 = penunu dipadam & baki disejukkan (selesai!)
      step: 0,
      heatProg: 0, // 0..1 semasa memanas
      coolProg: 0, // 0..1 semasa menyejuk selepas penunu dipadam
      limeCloudy: 0, // 0..1 kekeruhan air kapur
      testedLime: false,
      testedLitmus: false,
      testedSplint: false,
      activeTest: "none", // 'none' | 'lime' | 'litmus' | 'splint'
      backSuctionWarn: false,
      completed: {}, // { CuCO3: true, ... }
      feedback: {
        kind: "info",
        title: 'Langkah 1: Susun Radas Pemanasan & Air Kapur<span class="bi-en">Step 1: Set Up Heating Apparatus & Limewater</span>',
        text: 'Pilih mana-mana daripada 5 garam utama di atas, kemudian apit tabung didih berisi serbuk garam dan celupkan salur penghantar ke dalam air kapur jernih.<span class="bi-en">Choose any of the 5 main salts above, then clamp the boiling tube containing the salt powder and dip the delivery tube into clear limewater.</span>'
      }
    };

    container.innerHTML = `
      <div class="hs3d-shell">
        <div class="hs3d-head">
          <div>
            <span class="hs3d-pill">Amali Wajib T4 Bab 6 • Simulasi 3D (SP 6.10.2) <em class="bi-en-inline">Compulsory Practical F4 Ch.6</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Kesan Haba ke atas Garam Karbonat &amp; Garam Nitrat<span class="bi-en">Action of Heat on Carbonate &amp; Nitrate Salts</span></h3>
          </div>
          <div class="hs3d-cam-bar">
            <button type="button" class="hs3d-cam-btn active" data-cam="overview">🔬 Pandangan Penuh <em class="bi-en-inline">Full View</em></button>
            <button type="button" class="hs3d-cam-btn" data-cam="heating">🔥 Zum Tabung Didih <em class="bi-en-inline">Zoom Boiling Tube</em></button>
            <button type="button" class="hs3d-cam-btn" data-cam="limewater">🧪 Zum Air Kapur &amp; Gas <em class="bi-en-inline">Zoom Limewater &amp; Gas</em></button>
          </div>
        </div>

        <div class="hs3d-salts" id="hs3SaltBar"></div>

        <div class="hs3d-grid">
          <div class="hs3d-stage" id="hs3StageWrap">
            <div class="hs3d-badge-left" id="hs3SaltBadge"></div>
            <div class="hs3d-hud">
              <div style="font-size:0.62rem;color:#fdba74;font-weight:800;" id="hs3HudK">STATUS PEMANASAN / HEATING STATUS</div>
              <div id="hs3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:800;color:#f8fafc;">28 °C (Sedia / Ready)</div>
            </div>
            <div class="hs3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Ikut urutan KSSM: Susun Radas → Panaskan &amp; Uji Gas → Keluarkan Salur Penghantar SEBELUM Padam Api<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Follow KSSM order: Assemble → Heat &amp; Test Gas → Remove Delivery Tube BEFORE Turning Off Burner</span></div>
          </div>

          <div class="hs3d-panel">
            <div class="hs3d-steps" id="hs3StepTags"></div>
            <div id="hs3FeedbackSlot"></div>
            <div class="hs3d-card" id="hs3ActionCard"></div>
            <div class="hs3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula eksperimen garam semasa<span class="bi-en">Reset current salt experiment</span></span>
              <button type="button" id="hs3ResetBtn" class="hs3d-btn hs3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="hs3SummarySlot"></div>
      </div>
    `;

    const saltBar = container.querySelector("#hs3SaltBar");
    const stageWrap = container.querySelector("#hs3StageWrap");
    const saltBadge = container.querySelector("#hs3SaltBadge");
    const hudK = container.querySelector("#hs3HudK");
    const hudV = container.querySelector("#hs3HudV");
    const stepTags = container.querySelector("#hs3StepTags");
    const feedbackSlot = container.querySelector("#hs3FeedbackSlot");
    const actionCard = container.querySelector("#hs3ActionCard");
    const summarySlot = container.querySelector("#hs3SummarySlot");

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
    controls.minDistance = 2.6;
    controls.maxDistance = 12.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4.5, 8.8, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.45);
    rimLight.position.set(-5.0, 4.5, -4.0);
    scene.add(rimLight);

    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS (ZERO NEW GLASSWARE) ========================
    // 1. Kaki Retort Kiri — mengapit Tabung Didih (x = -1.05)
    const retortLeft = APP.createRetortStand();
    retortLeft.group.scale.set(1.06, 0.44, 1.06);
    retortLeft.group.position.set(-1.05, 0.0, 0.0);
    scene.add(retortLeft.group);

    // 2. Penunu Bunsen di bawah Tabung Didih (x = -1.05)
    const burner = APP.createBunsenBurner();
    burner.group.position.set(-1.05, 0.0, 0.0);
    burner.group.scale.set(0.74, 0.74, 0.74);
    scene.add(burner.group);

    // 3. Tabung Didih (guna semula InvertedTestTube diterbalikkan tegak)
    const boilPivot = new THREE.Group();
    boilPivot.position.set(-1.05, 1.48, 0.0);
    const boilTube = APP.createInvertedTestTube("TabungDidih");
    boilTube.group.rotation.z = Math.PI;
    boilTube.group.scale.setScalar(1.12);
    boilTube.group.position.set(0, 1.848, 0);
    // Sembunyikan turus air dalaman InvertedTestTube kerana tabung didih mengandungi serbuk garam pepejal
    boilTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    boilPivot.add(boilTube.group);

    // Serbuk garam pepejal di dasar tabung didih (bertukar warna panas <-> sejuk)
    const powderMat = new THREE.MeshStandardMaterial({
      color: SALTS.CuCO3.initColorHex,
      roughness: 0.92,
      metalness: 0.04,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0
    });
    const powderBase = new THREE.Mesh(new THREE.SphereGeometry(0.152, 22, 16, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), powderMat);
    powderBase.position.set(0, 0.19, 0);
    powderBase.renderOrder = 3;
    boilPivot.add(powderBase);

    const powderMound = new THREE.Mesh(new THREE.ConeGeometry(0.150, 0.28, 22), powderMat);
    powderMound.position.set(0, 0.32, 0);
    powderMound.renderOrder = 3;
    boilPivot.add(powderMound);

    // Wap/gas perang NO₂ di dalam & keluar dari tabung didih (untuk garam nitrat)
    const brownFumes = [];
    const fumeGeo = new THREE.SphereGeometry(0.13, 14, 12);
    for (let i = 0; i < 16; i++) {
      const fMat = new THREE.MeshBasicMaterial({
        color: 0x9a3412,
        transparent: true,
        opacity: 0.0,
        depthWrite: false
      });
      const fMesh = new THREE.Mesh(fumeGeo, fMat);
      fMesh.visible = false;
      fMesh.userData = {
        phase: i / 16,
        ox: (Math.sin(i * 2.1) * 0.05),
        oz: (Math.cos(i * 1.7) * 0.05),
        inside: i < 10
      };
      fMesh.renderOrder = 5;
      boilPivot.add(fMesh);
      brownFumes.push(fMesh);
    }
    scene.add(boilPivot);

    // 4. Kaki Retort Kanan — memegang Tabung Uji Air Kapur (x = 1.45, diputar 180°)
    const retortRight = APP.createRetortStand();
    retortRight.group.rotation.y = Math.PI;
    retortRight.group.scale.set(0.98, 0.30, 0.98);
    retortRight.group.position.set(1.45, 0.0, 0.0);
    scene.add(retortRight.group);

    // 5. Tabung Uji Air Kapur (guna semula InvertedTestTube diterbalikkan tegak)
    const limePivot = new THREE.Group();
    limePivot.position.set(1.45, 0.52, 0.0);
    const limeTube = APP.createInvertedTestTube("AirKapur");
    limeTube.group.rotation.z = Math.PI;
    limeTube.group.scale.setScalar(1.04);
    limeTube.group.position.set(0, 1.716, 0);
    limeTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    limePivot.add(limeTube.group);

    // Cecair Air Kapur Ca(OH)₂ — jernih -> keruh susu (CaCO₃)
    const limeLiqMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.14,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    const limeLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.78, 24), limeLiqMat);
    limeLiq.position.set(0, 0.56, 0);
    limeLiq.renderOrder = 3;
    limePivot.add(limeLiq);

    // Dasar melengkung air kapur supaya memenuhi kubah bawah tabung uji
    const limeBottom = new THREE.Mesh(
      new THREE.SphereGeometry(0.135, 22, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      limeLiqMat
    );
    limeBottom.position.set(0, 0.17, 0);
    limeBottom.renderOrder = 3;
    limePivot.add(limeBottom);

    // Meniskus atas air kapur
    const limeTopMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.38, depthWrite: false });
    const limeTop = new THREE.Mesh(new THREE.CircleGeometry(0.135, 24), limeTopMat);
    limeTop.rotation.x = -Math.PI / 2;
    limeTop.position.set(0, 0.95, 0);
    limeTop.renderOrder = 4;
    limePivot.add(limeTop);

    // Buih gas keluar dari hujung salur penghantar dalam air kapur
    const bubbles = [];
    const bubGeo = new THREE.SphereGeometry(0.024, 10, 10);
    const bubMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 });
    for (let i = 0; i < 12; i++) {
      const b = new THREE.Mesh(bubGeo, bubMat);
      b.visible = false;
      b.userData = { p: i / 12, ox: Math.sin(i * 1.9) * 0.048, oz: Math.cos(i * 2.3) * 0.048 };
      b.renderOrder = 5;
      limePivot.add(b);
      bubbles.push(b);
    }

    // Penunjuk visual risiko sedutan balik (turus merah amaran pada hujung salur)
    const suctionWarnMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    });
    const suctionWarnMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.15, 16), suctionWarnMat);
    suctionWarnMesh.position.set(0, 1.18, 0);
    suctionWarnMesh.visible = false;
    limePivot.add(suctionWarnMesh);

    scene.add(limePivot);

    // 6. Salur Penghantar Kaca + Penyumbat Getah (guna semula DeliveryTube)
    const delivery = APP.createDeliveryTube([
      [-1.05, 3.32, 0.0],
      [-1.05, 4.18, 0.0],
      [0.20, 4.30, 0.0],
      [1.45, 3.74, 0.0],
      [1.45, 0.88, 0.0]
    ]);
    // Mula-mula diangkat menegak sepenuhnya di atas mulut tabung (elak potong dinding kaca)
    delivery.group.position.set(0.0, 1.85, 0.0);
    scene.add(delivery.group);

    // 7. Kertas Litmus Biru Lembap Dua-Zon (untuk ujian gas NO₂ berasid: Biru → MERAH)
    const litmus = APP.createLitmusPaper({
      initialColor: "blue",
      width: 0.17,
      height: 0.54,
      tweezersSide: "right",
      withTag: true,
      tagOffset: [0.0, 0.46, 0.08]
    });
    const litmusGroup = litmus.group;
    litmusGroup.position.set(2.55, 2.55, 0.25);
    litmusGroup.visible = false;
    scene.add(litmusGroup);

    // 8. Kayu Uji Berbara (guna semula WoodenSplint)
    const splint = APP.createWoodenSplint();
    splint.group.position.set(2.25, 2.65, 0.2);
    splint.group.rotation.y = -0.55;
    splint.group.rotation.z = 0.22;
    splint.group.visible = false;
    scene.add(splint.group);

    // 9. Papan Label 3D Berkontras Tinggi (APP.createLabelSign)
    const boilSign = APP.createLabelSign("TABUNG DIDIH / BOILING TUBE", "CuCO₃ (Pepejal hijau / Green)", {
      width: 1.48, height: 0.42, borderColor: "#fb923c"
    });
    boilSign.mesh.position.set(-2.05, 2.52, 0.28);
    boilSign.mesh.rotation.y = 0.16;
    scene.add(boilSign.mesh);

    const limeSign = APP.createLabelSign("AIR KAPUR / LIMEWATER", "Jernih / Clear (Test CO₂)", {
      width: 1.48, height: 0.42, borderColor: "#38bdf8"
    });
    limeSign.mesh.position.set(2.42, 1.42, 0.28);
    limeSign.mesh.rotation.y = -0.18;
    scene.add(limeSign.mesh);

    const burnerSign = APP.createLabelSign("PENUNU BUNSEN / BURNER", "Pemanasan Kuat / Strong Heat", {
      width: 1.24, height: 0.34, borderColor: "#f97316"
    });
    burnerSign.mesh.position.set(-1.05, 0.20, 0.88);
    burnerSign.mesh.rotation.x = -0.36;
    scene.add(burnerSign.mesh);

    const deliverySign = APP.createLabelSign("SALUR PENGHANTAR / DELIVERY", "Keluarkan Dulu / Remove First", {
      width: 1.52, height: 0.36, borderColor: "#fbbf24"
    });
    deliverySign.mesh.position.set(0.20, 4.62, 0.08);
    delivery.group.add(deliverySign.mesh);

    // 10. Tangan Makmal Bersarung Tangan Automatik (AutoLabHand)
    // Nota: litmus & splint sudah mempunyai tangan sarung tangan terbina dalam!
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(delivery.group, {
      offset: [0.22, 4.28, 0.04],
      rot: [0.15, 0.12, -0.10],
      pose: "grip",
      scale: 0.92,
      priority: 3
    });
    autoHand.register(burner.group, {
      offset: [0.24, 0.44, 0.06],
      rot: [0.18, 0.15, -0.22],
      pose: "press",
      scale: 0.88,
      priority: 2
    });

    // ======================== CAMERA & TARGET ANIMATION ========================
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
      container.querySelectorAll(".hs3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }

    container.querySelectorAll(".hs3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE HELPERS ========================
    const tmpColorA = new THREE.Color();
    const tmpColorB = new THREE.Color();
    const limeClearColor = new THREE.Color(0xe0f2fe);
    const limeMilkyColor = new THREE.Color(0xf8fafc);
    const litmusBlue = new THREE.Color(0x2563eb);
    const litmusRed = new THREE.Color(0xef4444);

    let deliveryTargetPos = new THREE.Vector3(0.0, 1.85, 0.0);
    let litmusTargetPos = new THREE.Vector3(2.55, 2.55, 0.25);
    let splintTargetPos = new THREE.Vector3(2.25, 2.65, 0.2);
    let litmusColorProg = 0;

    function getSalt() {
      return SALTS[state.saltId];
    }

    function resetSaltState(newSaltId) {
      if (newSaltId && SALTS[newSaltId]) state.saltId = newSaltId;
      const s = getSalt();
      state.step = 0;
      state.heatProg = 0;
      state.coolProg = 0;
      state.limeCloudy = 0;
      state.testedLime = false;
      state.testedLitmus = false;
      state.testedSplint = false;
      state.activeTest = "none";
      state.backSuctionWarn = false;
      litmusColorProg = 0;

      burner.setLit(false);
      splint.setMode("off");
      splint.group.visible = false;
      litmusGroup.visible = false;
      litmus.setOriginalColor("blue");
      litmus.setTag("LITMUS BIRU / BLUE LITMUS", "#60a5fa");

      powderMat.color.setHex(s.initColorHex);
      powderMat.emissive.setHex(0x000000);
      powderMat.emissiveIntensity = 0;

      limeLiqMat.color.copy(limeClearColor);
      limeLiqMat.opacity = 0.42;
      suctionWarnMesh.visible = false;
      suctionWarnMat.opacity = 0;

      deliveryTargetPos.set(0.0, 1.85, 0.0);
      boilSign.setText(`TABUNG DIDIH / TUBE (${s.formula})`, s.initColorText, "#fb923c");
      limeSign.setText("AIR KAPUR / LIMEWATER", "Jernih / Clear (Test CO₂)", "#38bdf8");

      state.feedback = {
        kind: "info",
        title: `Langkah 1 (${s.formula}): Susun Radas Pemanasan & Air Kapur<span class="bi-en">Step 1 (${s.formula}): Set Up Heating Apparatus & Limewater</span>`,
        text: `Tabung didih mengandungi serbuk ${s.name} (${s.initColorHtml}). Klik butang di bawah untuk mengapit tabung didih dan mencelupkan salur penghantar ke dalam air kapur jernih.<span class="bi-en">The boiling tube contains ${s.nameEn} powder. Click below to clamp the boiling tube and dip the delivery tube into clear limewater.</span>`
      };
      renderUI();
    }

    function handleStep1Setup() {
      if (state.step !== 0) return;
      const s = getSalt();
      state.step = 1;
      deliveryTargetPos.set(0.0, 0.0, 0.0);
      autoHand.pulse(delivery.group, 1.15);
      state.feedback = {
        kind: "info",
        title: 'Langkah 2: Panaskan Garam & Uji Gas yang Terbebas<span class="bi-en">Step 2: Heat Salt & Test Gas Released</span>',
        text: `Radas telah disusun kemas! Salur penghantar kini tercelup di dalam air kapur tidak berwarna. Nyalakan penunu Bunsen untuk memanaskan ${s.formula} dengan kuat.<span class="bi-en">Apparatus is set up! The delivery tube is now dipped in colourless limewater. Light the Bunsen burner to heat ${s.formula} strongly.</span>`
      };
      renderUI();
    }

    function handleIgniteBurner() {
      if (state.step !== 1) return;
      const s = getSalt();
      state.step = 2;
      state.heatProg = 0.02;
      burner.setLit(true);
      autoHand.pulse(burner.group, 1.2);
      boilSign.setText(`PANAS / HOT: ${s.formula} → ${s.oxideFormula}`, s.hotColorText, "#f97316");
      state.feedback = {
        kind: "warn",
        title: `Sedang Memanaskan ${s.formula} dengan Kuat...<span class="bi-en">Heating ${s.formula} Strongly...</span>`,
        text: s.hasCO2
          ? `Perhatikan perubahan warna pepejal dalam tabung didih (${s.initColorHtml} → ${s.hotColorHtml}) serta gelembung gas CO₂ dalam air kapur. Sila jalankan ketiga-tiga ujian gas di bawah!<span class="bi-en">Observe the colour change of the solid in the boiling tube and CO₂ gas bubbles in limewater. Run all three gas tests below!</span>`
          : `Perhatikan gas perang (NO₂) mula terbebas dan perubahan warna pepejal (${s.initColorHtml} → ${s.hotColorHtml}). Sila jalankan ujian air kapur, kertas litmus biru lembap, dan kayu uji berbara di bawah!<span class="bi-en">Observe brown gas (NO₂) released and solid colour change. Run the limewater, damp blue litmus paper, and glowing splinter tests below!</span>`
      };
      renderUI();
    }

    function handleTestGas(testType) {
      if (state.step !== 2) return;
      const s = getSalt();
      state.activeTest = testType;

      if (testType === "lime") {
        state.testedLime = true;
        litmusGroup.visible = false;
        splint.group.visible = false;
        setCameraPreset("limewater");
        state.feedback = {
          kind: s.hasCO2 ? "success" : "info",
          title: 'Ujian 1: Air Kapur (Ca(OH)₂)<span class="bi-en">Test 1: Limewater (Ca(OH)₂)</span>',
          text: s.limeResult
        };
      } else if (testType === "litmus") {
        state.testedLitmus = true;
        splint.group.visible = false;
        litmusGroup.visible = true;
        // Letakkan kertas litmus biru lembap di hadapan mulut tabung uji aliran gas (elak bertindih salur kaca)
        litmusGroup.position.set(2.35, 2.55, 0.28);
        litmusTargetPos.set(1.48, 2.46, 0.14);
        litmusColorProg = 0;
        setCameraPreset("limewater");
        state.feedback = {
          kind: s.hasNO2 ? "success" : "info",
          title: 'Ujian 2: Kertas Litmus Biru Lembap<span class="bi-en">Test 2: Damp Blue Litmus Paper</span>',
          text: s.litmusResult
        };
      } else if (testType === "splint") {
        state.testedSplint = true;
        litmusGroup.visible = false;
        splint.group.visible = true;
        splint.group.position.set(2.45, 2.65, 0.28);
        splintTargetPos.set(1.50, 2.42, 0.14);
        splint.setMode("glowing");
        setCameraPreset("limewater");
        state.feedback = {
          kind: s.hasO2 ? "success" : "info",
          title: 'Ujian 3: Kayu Uji Berbara<span class="bi-en">Test 3: Glowing Wooden Splinter</span>',
          text: s.splintResult
        };
      }
      renderUI();
    }

    function handleRemoveDeliveryTube() {
      if (state.step !== 2) return;
      state.step = 3;
      state.backSuctionWarn = false;
      suctionWarnMesh.visible = false;
      litmusGroup.visible = false;
      splint.group.visible = false;
      // Angkat salur penghantar menegak lurus keluar daripada air kapur!
      deliveryTargetPos.set(0.0, 1.85, 0.0);
      autoHand.pulse(delivery.group, 1.2);
      setCameraPreset("overview");
      state.feedback = {
        kind: "success",
        title: 'Langkah Berjaga-jaga Dipatuhi! (Tiada Sedutan Balik)<span class="bi-en">Safety Precaution Followed! (No Back-Suction)</span>',
        text: 'Syabas! Salur penghantar telah dikeluarkan daripada air kapur terlebih dahulu. Sekarang anda boleh memadamkan penunu Bunsen dengan selamat untuk memerhatikan warna baki apabila sejuk.<span class="bi-en">Well done! The delivery tube was removed from the limewater first. Now you can safely turn off the Bunsen burner to observe the residue colour when cold.</span>'
      };
      renderUI();
    }

    function handleTurnOffBurner() {
      const s = getSalt();
      if (state.step === 2) {
        // PELANGGARAN LANGKAH BERJAGA-JAGA KSSM: cuba padam penunu sebelum keluarkan salur penghantar!
        state.backSuctionWarn = true;
        suctionWarnMesh.visible = true;
        setCameraPreset("limewater");
        state.feedback = {
          kind: "danger",
          title: '⚠️ AMARAN SEDUTAN BALIK (BACK-SUCTION)!<span class="bi-en">WARNING: BACK-SUCTION RISK!</span>',
          text: 'JANGAN padamkan penunu Bunsen dahulu! Jika api dipadamkan semasa salur penghantar masih tercelup, penurunan tekanan udara dalam tabung didih akan menyedut air kapur sejuk masuk ke tabung didih panas dan memecahkannya. Sila klik \'Keluarkan Salur Penghantar\' dahulu!<span class="bi-en">DO NOT turn off the Bunsen burner first! If the flame is extinguished while the delivery tube is still immersed, the drop in air pressure in the boiling tube will suck cold limewater into the hot boiling tube and crack it. Click \'Remove Delivery Tube\' first!</span>'
        };
        renderUI();
        return;
      }

      if (state.step !== 3) return;
      state.step = 4;
      state.coolProg = 0.02;
      burner.setLit(false);
      autoHand.pulse(burner.group, 1.1);
      boilSign.setText(`SEJUK / COLD: ${s.oxideFormula}`, s.coolColorText, "#34d399");
      state.completed[s.id] = true;
      setCameraPreset("heating");
      state.feedback = {
        kind: "success",
        title: `Eksperimen ${s.formula} Selesai! Baki Menyejuk...<span class="bi-en">Experiment ${s.formula} Complete! Residue Cooling...</span>`,
        text: `Baki ${s.oxideFormula}: ${s.hotColorHtml} → ${s.coolColorHtml}. Jadual Rumusan KSSM di bawah telah dikemas kini. Cuba uji garam lain untuk melengkapkan kesemua 5 garam!<span class="bi-en">Residue ${s.oxideFormula} cooled. Summary Table below has been updated. Test other salts to complete all 5!</span>`
      };
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const s = getSalt();
      const completedCount = SALT_ORDER.filter((id) => state.completed[id]).length;

      // Bar 5 garam utama
      saltBar.innerHTML = SALT_ORDER.map((id) => {
        const item = SALTS[id];
        const isDone = !!state.completed[id];
        const isActive = state.saltId === id;
        return `
          <button type="button" class="hs3d-salt-btn ${isActive ? "active" : ""} ${isDone ? "done" : ""}" data-salt="${id}">
            <span><span class="hs3d-dot" style="background:#${item.initColorHex.toString(16).padStart(6, "0")};"></span>${item.formula} ${isDone ? "✅" : ""}</span>
            <span class="hs3d-salt-sub">${item.name}<span class="bi-en">${item.nameEn}</span></span>
          </button>
        `;
      }).join("");

      saltBar.querySelectorAll(".hs3d-salt-btn").forEach((btn) => {
        btn.addEventListener("click", () => resetSaltState(btn.dataset.salt));
      });

      // Badge garam kiri atas
      saltBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${s.formula} — ${s.name} <em class="bi-en-inline">${s.nameEn}</em></div>
        <div style="font-size:0.67rem;color:#93c5fd;">${s.group} <em class="bi-en-inline">${s.groupEn}</em> • Warna asal <em class="bi-en-inline">Initial</em>: ${s.initColorHtml}</div>
      `;

      // Indikator 3 langkah KSSM
      const st1 = state.step >= 1 ? "done" : "active";
      const st2 = state.step >= 3 ? "done" : (state.step >= 1 ? "active" : "");
      const st3 = state.step === 4 ? "done" : (state.step >= 2 ? "active" : "");
      stepTags.innerHTML = `
        <div class="hs3d-step-tag ${st1}">L1: Susun Radas <em class="bi-en-inline">Setup</em></div>
        <div class="hs3d-step-tag ${st2}">L2: Panas &amp; Uji Gas <em class="bi-en-inline">Heat &amp; Test</em></div>
        <div class="hs3d-step-tag ${st3}">L3: Elak Sedutan Balik <em class="bi-en-inline">Safety</em></div>
      `;

      // Slot maklum balas
      feedbackSlot.innerHTML = `
        <div class="hs3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      // Kad tindakan mengikut state
      if (state.step === 0) {
        actionCard.innerHTML = `
          <h4>Langkah 1: Susun Radas Pemanasan &amp; Air Kapur<span class="bi-en">Step 1: Set Up Heating Apparatus &amp; Limewater</span></h4>
          <p>Apit tabung didih berisi 1 spatula <strong>${s.name} (${s.formula})</strong> pada kaki retort dan sambungkan salur penghantar supaya hujungnya tercelup dalam air kapur jernih.<span class="bi-en">Clamp the boiling tube containing 1 spatula of <strong>${s.nameEn} (${s.formula})</strong> onto the retort stand and connect the delivery tube so its end is dipped in clear limewater.</span></p>
          <div class="hs3d-btn-stack">
            <button type="button" id="hs3DoSetup" class="hs3d-btn hs3d-btn-blue">🔧 Apit Tabung Didih &amp; Celup Salur ke Air Kapur <em class="bi-en-inline">Clamp Tube &amp; Dip Delivery Tube</em></button>
          </div>
        `;
        actionCard.querySelector("#hs3DoSetup").addEventListener("click", handleStep1Setup);
      } else if (state.step === 1) {
        actionCard.innerHTML = `
          <h4>Langkah 2: Panaskan Garam ${s.formula}<span class="bi-en">Step 2: Heat ${s.formula} Salt</span></h4>
          <p>Radas telah siap dipasang. Nyalakan penunu Bunsen dan panaskan serbuk <strong>${s.formula}</strong> dengan kuat sambil memerhatikan perubahan warna baki dan gas yang terbebas.<span class="bi-en">Apparatus is ready. Light the Bunsen burner and heat the <strong>${s.formula}</strong> powder strongly while observing residue colour changes and gases released.</span></p>
          <div class="hs3d-btn-stack">
            <button type="button" id="hs3DoBurn" class="hs3d-btn hs3d-btn-flame">🔥 Nyalakan Penunu Bunsen &amp; Panaskan Kuat <em class="bi-en-inline">Light Bunsen Burner &amp; Heat Strongly</em></button>
          </div>
        `;
        actionCard.querySelector("#hs3DoBurn").addEventListener("click", handleIgniteBurner);
      } else if (state.step === 2) {
        actionCard.innerHTML = `
          <h4>Langkah 2 &amp; 3: Uji Gas &amp; Langkah Berjaga-jaga<span class="bi-en">Step 2 &amp; 3: Test Gas &amp; Safety Precaution</span></h4>
          <p>Jalankan 3 ujian gas di bawah, kemudian tamatkan pemanasan mengikut urutan keselamatan KSSM yang betul:<span class="bi-en">Run the 3 gas tests below, then stop heating following the correct KSSM safety sequence:</span></p>
          <div class="hs3d-test-grid">
            <button type="button" id="hs3TestLime" class="hs3d-btn ${state.testedLime ? "hs3d-btn-primary" : "hs3d-btn-blue"}">
              ${state.testedLime ? "✅" : "🧪"} Uji Air Kapur (Kesan Gas CO₂) <em class="bi-en-inline">Test Limewater</em>
            </button>
            <button type="button" id="hs3TestLitmus" class="hs3d-btn ${state.testedLitmus ? "hs3d-btn-primary" : "hs3d-btn-blue"}">
              ${state.testedLitmus ? "✅" : "📄"} Uji Litmus Biru Lembap (Gas NO₂) <em class="bi-en-inline">Damp Blue Litmus</em>
            </button>
            <button type="button" id="hs3TestSplint" class="hs3d-btn ${state.testedSplint ? "hs3d-btn-primary" : "hs3d-btn-blue"}">
              ${state.testedSplint ? "✅" : "🪵"} Uji Kayu Uji Berbara (Gas O₂) <em class="bi-en-inline">Glowing Splinter</em>
            </button>
          </div>
          <ul class="hs3d-obs-list">
            <li><strong>Baki (Panas) <em class="bi-en-inline">Residue (Hot)</em>:</strong> ${s.hotColorHtml}</li>
            ${state.testedLime ? `<li><strong>Air Kapur <em class="bi-en-inline">Limewater</em>:</strong> ${s.limeResult}</li>` : ""}
            ${state.testedLitmus ? `<li><strong>Litmus Biru Lembap <em class="bi-en-inline">Damp Blue Litmus</em>:</strong> ${s.litmusResult}</li>` : ""}
            ${state.testedSplint ? `<li><strong>Kayu Uji Berbara <em class="bi-en-inline">Glowing Splinter</em>:</strong> ${s.splintResult}</li>` : ""}
          </ul>
          <div style="margin-top:10px;padding-top:9px;border-top:1px solid rgba(148,163,184,0.22);">
            <div style="font-size:0.74rem;font-weight:800;color:#fde68a;margin-bottom:6px;">
              Langkah 3 (Langkah Berjaga-jaga): Pilih tindakan PERTAMA yang betul sebelum menamatkan pemanasan:<span class="bi-en">Step 3 (Safety Precaution): Choose the FIRST correct action before ending heating:</span>
            </div>
            <div class="hs3d-btn-stack" style="margin-top:0;">
              <button type="button" id="hs3RemoveTube" class="hs3d-btn hs3d-btn-amber">⬆️ Keluarkan Salur Penghantar daripada Air Kapur <em class="bi-en-inline">Remove Delivery Tube</em></button>
              <button type="button" id="hs3OffBurnerEarly" class="hs3d-btn hs3d-btn-danger">🧯 Padamkan Penunu Bunsen <em class="bi-en-inline">Turn Off Bunsen Burner</em></button>
            </div>
          </div>
        `;
        actionCard.querySelector("#hs3TestLime").addEventListener("click", () => handleTestGas("lime"));
        actionCard.querySelector("#hs3TestLitmus").addEventListener("click", () => handleTestGas("litmus"));
        actionCard.querySelector("#hs3TestSplint").addEventListener("click", () => handleTestGas("splint"));
        actionCard.querySelector("#hs3RemoveTube").addEventListener("click", handleRemoveDeliveryTube);
        actionCard.querySelector("#hs3OffBurnerEarly").addEventListener("click", handleTurnOffBurner);
      } else if (state.step === 3) {
        actionCard.innerHTML = `
          <h4>Langkah 3: Padamkan Penunu Bunsen &amp; Sejukkan Baki<span class="bi-en">Step 3: Turn Off Bunsen Burner &amp; Cool Residue</span></h4>
          <p>Salur penghantar sudah selamat dikeluarkan daripada air kapur. Sekarang padamkan penunu Bunsen dan perhatikan warna baki <strong>${s.oxideFormula}</strong> apabila sejuk!<span class="bi-en">The delivery tube has been safely removed from the limewater. Now turn off the Bunsen burner and observe the colour of residue <strong>${s.oxideFormula}</strong> when cold!</span></p>
          <div class="hs3d-btn-stack">
            <button type="button" id="hs3OffBurnerSafe" class="hs3d-btn hs3d-btn-primary">🧯 Padamkan Penunu Bunsen &amp; Perhatikan Baki Sejuk <em class="bi-en-inline">Turn Off Burner &amp; Cool</em></button>
          </div>
        `;
        actionCard.querySelector("#hs3OffBurnerSafe").addEventListener("click", handleTurnOffBurner);
      } else {
        const nextSalt = SALT_ORDER.find((id) => !state.completed[id]);
        actionCard.innerHTML = `
          <h4>✅ Pemerhatian Lengkap: ${s.name} (${s.formula})<span class="bi-en">Complete Observations: ${s.nameEn} (${s.formula})</span></h4>
          <ul class="hs3d-obs-list">
            <li><strong>Warna Asal <em class="bi-en-inline">Initial Colour</em>:</strong> ${s.initColorHtml}</li>
            <li><strong>Baki Semasa Panas <em class="bi-en-inline">Residue When Hot</em>:</strong> ${s.hotColorHtml}</li>
            <li><strong>Baki Semasa Sejuk <em class="bi-en-inline">Residue When Cold</em>:</strong> ${s.coolColorHtml}</li>
            <li><strong>Gas Terbebas <em class="bi-en-inline">Gas Released</em>:</strong> ${s.gasList}</li>
            <li><strong>Persamaan Kimia <em class="bi-en-inline">Chemical Equation</em>:</strong> <code>${s.equation}</code></li>
            <li><strong>Tip SPM <em class="bi-en-inline">SPM Tip</em>:</strong> ${s.examTip}</li>
          </ul>
          <div class="hs3d-btn-stack">
            ${nextSalt
              ? `<button type="button" id="hs3NextSalt" class="hs3d-btn hs3d-btn-blue">➡️ Uji Garam Seterusnya: ${SALTS[nextSalt].formula} (${SALTS[nextSalt].name}) <em class="bi-en-inline">Next Salt</em></button>`
              : `<div class="hs3d-alert success"><strong>🏆 Tahniah!</strong> Kesemua 5 garam utama KSSM (SP 6.10.2) telah berjaya diuji!<span class="bi-en"><strong>Congratulations!</strong> All 5 main KSSM salts (SP 6.10.2) have been successfully tested!</span></div>`
            }
          </div>
        `;
        const nextBtn = actionCard.querySelector("#hs3NextSalt");
        if (nextBtn) nextBtn.addEventListener("click", () => resetSaltState(nextSalt));
      }

      // Jadual Rumusan Bahasa Melayu (dibuka sebaik sahaja sekurang-kurangnya 1 garam selesai Langkah 3!)
      if (completedCount > 0) {
        const rows = SALT_ORDER.map((id) => {
          const item = SALTS[id];
          const done = !!state.completed[id];
          return `
            <tr style="${done ? "" : "opacity:0.48;"}">
              <td><strong>${item.formula}</strong><br/><span style="font-size:0.68rem;color:#94a3b8;">${item.name}<span class="bi-en">${item.nameEn}</span></span></td>
              <td>${item.initColorHtml}</td>
              <td>${done ? `${item.hotColorHtml}<br/><strong>Sejuk <em class="bi-en-inline">Cold</em>:</strong> ${item.coolColorHtml}` : 'Belum diuji<span class="bi-en">Not yet tested</span>'}</td>
              <td>${done ? item.gasList : "<em>—</em>"}</td>
              <td>${done
                ? (item.hasCO2
                    ? 'Air kapur mengeruh; kayu uji berbara tidak menyala semula.<span class="bi-en">Limewater turns chalky; glowing splinter does not relight.</span>'
                    : 'Air kapur kekal tidak berwarna; gas perang menukarkan litmus biru lembap → merah; kayu uji berbara menyala semula.<span class="bi-en">Limewater remains colourless; brown gas turns damp blue litmus → red; glowing splinter relights.</span>')
                : 'Selesaikan Langkah 3 untuk membuka rekod<span class="bi-en">Complete Step 3 to unlock record</span>'}</td>
              <td>${done ? `<code>${item.equation}</code>` : "<em>—</em>"}</td>
            </tr>
          `;
        }).join("");

        summarySlot.innerHTML = `
          <div class="hs3d-summary">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
              <div>
                <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Jadual Rumusan Kesan Haba ke atas Garam Karbonat &amp; Garam Nitrat (SP 6.10.2)<span class="bi-en">Summary Table: Action of Heat on Carbonate &amp; Nitrate Salts (SP 6.10.2)</span></strong>
                <div style="font-size:0.74rem;color:#cbd5e1;margin-top:2px;">Kemajuan rekod eksperimen: <strong>${completedCount} / 5 garam</strong> telah diselesaikan mengikut prosedur keselamatan KSSM.<span class="bi-en">Experiment record progress: <strong>${completedCount} / 5 salts</strong> completed following KSSM safety procedures.</span></div>
              </div>
            </div>
            <table class="hs3d-table">
              <thead>
                <tr>
                  <th>Garam<span class="bi-en">Salt</span></th>
                  <th>Warna Asal<span class="bi-en">Initial Colour</span></th>
                  <th>Warna Baki Oksida (Panas → Sejuk)<span class="bi-en">Oxide Residue Colour (Hot → Cold)</span></th>
                  <th>Gas Terbebas<span class="bi-en">Gas Released</span></th>
                  <th>Pemerhatian Ujian Gas<span class="bi-en">Gas Test Observations</span></th>
                  <th>Persamaan Kimia Seimbang<span class="bi-en">Balanced Chemical Equation</span></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
            <div class="hs3d-alert info" style="margin-top:10px;">
              <strong>🛡️ Mengapa salur penghantar MESTI dikeluarkan daripada air kapur sebelum memadamkan penunu Bunsen? <em class="bi-en-inline">Why MUST the delivery tube be removed from limewater before turning off the Bunsen burner?</em></strong><br/>
              Apabila pemanasan dihentikan, udara di dalam tabung didih menyejuk dan mengecut lalu menurunkan tekanan dalaman. Jika salur penghantar masih tercelup, air kapur sejuk akan disedut masuk ke dalam tabung didih yang panas (<strong>sedutan balik / back-suction</strong>) dan boleh menyebabkan tabung didih kaca retak atau pecah.
              <span class="bi-en">When heating stops, the air inside the boiling tube cools and contracts, lowering the internal pressure. If the delivery tube remains immersed, cold limewater will be sucked back into the hot boiling tube (<strong>back-suction</strong>) and may cause the glass boiling tube to crack or shatter.</span>
            </div>
            <div class="hs3d-alert warn" style="margin-top:8px;">
              <strong>📌 Nota Kestabilan Terma KSSM (Na₂CO₃ &amp; NaNO₃) <em class="bi-en-inline">KSSM Thermal Stability Note</em>:</strong><br/>
              Garam karbonat logam Kumpulan 1 seperti <strong>Na₂CO₃</strong> dan <strong>K₂CO₃</strong> adalah stabil terhadap haba dan <strong>tidak terurai</strong> apabila dipanaskan (tiada gas CO₂ dibebaskan). Bagi garam nitrat Kumpulan 1 seperti <strong>NaNO₃</strong> dan <strong>KNO₃</strong>, pemanasan hanya menguraikannya kepada garam nitrit dan gas oksigen sahaja (<code>2NaNO₃(p/s) → 2NaNO₂(p/s) + O₂(g)</code>), tanpa membebaskan gas perang NO₂.
              <span class="bi-en">Group 1 metal carbonates such as <strong>Na₂CO₃</strong> and <strong>K₂CO₃</strong> are thermally stable and <strong>do not decompose</strong> when heated (no CO₂ released). For Group 1 nitrates like <strong>NaNO₃</strong> and <strong>KNO₃</strong>, heating decomposes them into nitrite salt and oxygen gas only (<code>2NaNO₃(s) → 2NaNO₂(s) + O₂(g)</code>), without releasing brown NO₂ gas.</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#hs3ResetBtn").addEventListener("click", () => resetSaltState(state.saltId));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function updateHud() {
      const s = getSalt();
      if (state.step === 0) {
        hudK.textContent = "LANGKAH 1 / STEP 1 • SEDIA / READY";
        hudV.textContent = `28 °C • ${s.formula}`;
      } else if (state.step === 1) {
        hudK.textContent = "RADAS TERSUSUN / ASSEMBLED";
        hudV.textContent = `28 °C • Sedia Panas / Ready`;
      } else if (state.step === 2 || state.step === 3) {
        const temp = Math.round(28 + state.heatProg * 420);
        hudK.textContent = state.step === 3 ? "SALUR KELUAR / TUBE REMOVED" : "PEMANASAN / HEATING";
        hudV.textContent = `${temp} °C • ${s.oxideFormula} (Panas / Hot)`;
      } else {
        const temp = Math.round(448 - state.coolProg * 418);
        hudK.textContent = state.coolProg >= 0.98 ? "SEJUK • SELESAI / DONE" : "MENYEJUK / COOLING...";
        hudV.textContent = `${temp} °C • ${s.oxideFormula} (Sejuk / Cold)`;
      }
    }

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const s = getSalt();

      // Pergerakan licin salur penghantar
      delivery.group.position.lerp(deliveryTargetPos, Math.min(1, dt * 5.2));

      // Kemas kini nyalaan penunu Bunsen
      burner.updateFlame(elapsed);

      // Kemajuan pemanasan & warna serbuk
      if (state.step === 2 || state.step === 3) {
        state.heatProg = Math.min(1, state.heatProg + dt * 0.28);
        tmpColorA.setHex(s.initColorHex);
        tmpColorB.setHex(s.hotColorHex);
        powderMat.color.copy(tmpColorA).lerp(tmpColorB, state.heatProg);
        // Sedikit kilauan haba oren halus semasa panas membara
        powderMat.emissive.setHex(0x7c2d12);
        powderMat.emissiveIntensity = state.heatProg * 0.22;

        // Kekeruhan air kapur untuk garam karbonat (jika salur penghantar masih tercelup)
        if (s.hasCO2 && state.step === 2 && state.heatProg > 0.2) {
          const prevCloudy = state.limeCloudy;
          state.limeCloudy = Math.min(1, state.limeCloudy + dt * 0.25);
          limeLiqMat.color.copy(limeClearColor).lerp(limeMilkyColor, state.limeCloudy);
          limeLiqMat.opacity = 0.42 + state.limeCloudy * 0.50;
          limeTopMat.opacity = 0.38 + state.limeCloudy * 0.52;
          if (prevCloudy <= 0.35 && state.limeCloudy > 0.35) {
            limeSign.setText("AIR KAPUR KERUH! / CLOUDY!", "Mendakan CaCO₃ (CO₂ Hadir / Present)", "#34d399");
          }
        }
      } else if (state.step === 4) {
        state.coolProg = Math.min(1, state.coolProg + dt * 0.36);
        tmpColorA.setHex(s.hotColorHex);
        tmpColorB.setHex(s.coolColorHex);
        powderMat.color.copy(tmpColorA).lerp(tmpColorB, state.coolProg);
        powderMat.emissiveIntensity = (1 - state.coolProg) * 0.22;
      }

      // Buih gas di dalam air kapur semasa pemanasan & salur tercelup
      const showBubbles = state.step === 2 && state.heatProg > 0.12;
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.visible = showBubbles;
        if (showBubbles) {
          b.userData.p = (b.userData.p + dt * (0.62 + (i % 3) * 0.14)) % 1;
          const p = b.userData.p;
          b.position.set(
            b.userData.ox * (0.4 + p * 0.8),
            0.36 + p * 0.56,
            b.userData.oz * (0.4 + p * 0.8)
          );
          const sc = 0.7 + Math.sin(p * Math.PI) * 0.55;
          b.scale.setScalar(sc);
        }
      }

      // Gas perang NO₂ untuk garam nitrat semasa dipanaskan
      const showBrown = s.hasNO2 && (state.step === 2 || state.step === 3) && state.heatProg > 0.15;
      for (let i = 0; i < brownFumes.length; i++) {
        const f = brownFumes[i];
        f.visible = showBrown;
        if (showBrown) {
          f.userData.phase = (f.userData.phase + dt * 0.38) % 1;
          const p = f.userData.phase;
          if (f.userData.inside) {
            // Memenuhi bahagian dalam tabung didih
            f.position.set(f.userData.ox, 0.38 + p * 1.42, f.userData.oz);
            const sc = 0.82 + p * 0.45;
            f.scale.setScalar(sc);
            f.material.opacity = Math.sin(p * Math.PI) * 0.52 * state.heatProg;
          } else if (state.step === 2) {
            // Salur tercelup: gas perang keluar di mulut tabung uji penerima (x + 2.50 dalam ruang boilPivot)
            f.position.set(2.50 + f.userData.ox * 2.1, 0.78 + p * 1.15, f.userData.oz * 2.1);
            const sc = 0.65 + p * 0.95;
            f.scale.setScalar(sc);
            f.material.opacity = Math.sin(p * Math.PI) * 0.45 * state.heatProg;
          } else {
            // Langkah 3 (salur sudah dikeluarkan): gas perang keluar terus dari mulut tabung didih (x = 0)
            f.position.set(f.userData.ox * 1.4, 1.88 + p * 0.85, f.userData.oz * 1.4);
            const sc = 0.65 + p * 0.85;
            f.scale.setScalar(sc);
            f.material.opacity = Math.sin(p * Math.PI) * 0.45 * state.heatProg;
          }
        }
      }

      // Animasi kertas litmus biru lembap -> MERAH ketara bagi gas NO₂
      if (litmusGroup.visible) {
        litmusGroup.position.lerp(litmusTargetPos, Math.min(1, dt * 4.5));
        const distLit = litmusGroup.position.distanceTo(litmusTargetPos);
        if (s.hasNO2 && state.step === 2) {
          if (distLit < 0.35) {
            litmusColorProg = Math.min(1, litmusColorProg + dt * 0.65);
            litmus.setReactionProgress(litmusColorProg, "red");
            if (litmusColorProg > 0.25) litmus.setTag("BIRU → MERAH / BLUE → RED (NO₂)!", "#f87171");
          } else {
            litmus.setOriginalColor("blue");
            litmus.setTag("LITMUS BIRU / BLUE LITMUS", "#60a5fa");
          }
        } else {
          litmus.setOriginalColor("blue");
          if (distLit < 0.35) litmus.setTag("KEKAL BIRU / REMAINS BLUE", "#60a5fa");
        }
      }

      // Animasi kayu uji berbara -> menyala semula (O₂) atau padam (CO₂)
      if (splint.group.visible) {
        splint.group.position.lerp(splintTargetPos, Math.min(1, dt * 4.5));
        const dist = splint.group.position.distanceTo(splintTargetPos);
        if (dist < 0.25) {
          if (s.hasO2) {
            splint.setMode("relight");
          } else {
            splint.setMode("off");
          }
        }
        splint.updateSplint(elapsed, dt);
      }

      // Amaran sedutan balik berdenyut
      if (state.backSuctionWarn && suctionWarnMesh.visible) {
        suctionWarnMat.opacity = 0.30 + Math.abs(Math.sin(elapsed * 8.5)) * 0.35;
      }

      // Interpolasi kamera pratetap
      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.pos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.target, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      autoHand.update(dt);
      updateHud();
      controls.update();
      renderer.render(scene, camera);
    }

    resetSaltState("CuCO3");
    rafId = requestAnimationFrame(animate);

    function onResize() {
      const w = Math.max(280, stageWrap.clientWidth || 560);
      const h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // Fungsi pembersihan memori WebGL apabila pengguna menukar simulasi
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

  global.KIMIA_HEAT_SALT_3D = {
    mountHeatSaltLab3D
  };
})(window);
