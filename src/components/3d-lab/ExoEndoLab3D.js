/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D T5 Bab 3 (SP 11.1.1 • Aktiviti 3A)
   Tindak Balas Eksotermik dan Endotermik (Pelarutan Pepejal dalam Air)
   Sifar geometri radas kaca baharu (guna semula PolystyreneCup,
   MeasuringCylinder & Thermometer daripada ApparatusLibrary.js).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const T_INITIAL = 28.0;

  const SOLIDS = [
    {
      id: "naoh",
      formula: "NaOH",
      name: "Pepejal Natrium Hidroksida",
      nameEn: "Solid Sodium Hydroxide",
      mass: "5.0 g",
      tInitial: 28.0,
      tFinal: 35.5,
      deltaT: +7.5,
      type: "Eksotermik",
      typeEn: "Exothermic",
      colorHex: 0xf8fafc,
      feel: 'Cawan berasa panas (haba dibebaskan ke persekitaran)<span class="bi-en">Cup feels hot (heat is released to the surroundings)</span>',
      note: 'Pelarutan NaOH membebaskan tenaga haba ke air suling sehingga suhu meningkat daripada 28.0 °C kepada 35.5 °C (ΔT = +7.5 °C).<span class="bi-en">Dissolution of NaOH releases heat energy to distilled water so the temperature increases from 28.0 °C to 35.5 °C (ΔT = +7.5 °C).</span>'
    },
    {
      id: "cacl2",
      formula: "CaCl₂",
      name: "Kalsium Klorida Kontang",
      nameEn: "Anhydrous Calcium Chloride",
      mass: "5.0 g",
      tInitial: 28.0,
      tFinal: 34.0,
      deltaT: +6.0,
      type: "Eksotermik",
      typeEn: "Exothermic",
      colorHex: 0xf1f5f9,
      feel: 'Cawan berasa panas (haba dibebaskan ke persekitaran)<span class="bi-en">Cup feels hot (heat is released to the surroundings)</span>',
      note: 'Pelarutan CaCl₂ kontang membebaskan tenaga haba ke persekitaran sehingga suhu meningkat daripada 28.0 °C kepada 34.0 °C (ΔT = +6.0 °C).<span class="bi-en">Dissolution of anhydrous CaCl₂ releases heat energy to the surroundings so the temperature increases from 28.0 °C to 34.0 °C (ΔT = +6.0 °C).</span>'
    },
    {
      id: "nh4no3",
      formula: "NH₄NO₃",
      name: "Ammonium Nitrat",
      nameEn: "Ammonium Nitrate",
      mass: "5.0 g",
      tInitial: 28.0,
      tFinal: 22.5,
      deltaT: -5.5,
      type: "Endotermik",
      typeEn: "Endothermic",
      colorHex: 0xe2e8f0,
      feel: 'Cawan berasa sejuk (haba diserap dari persekitaran)<span class="bi-en">Cup feels cold (heat is absorbed from the surroundings)</span>',
      note: 'Pelarutan NH₄NO₃ menyerap tenaga haba daripada air suling sehingga suhu menurun daripada 28.0 °C kepada 22.5 °C (ΔT = −5.5 °C).<span class="bi-en">Dissolution of NH₄NO₃ absorbs heat energy from distilled water so the temperature decreases from 28.0 °C to 22.5 °C (ΔT = −5.5 °C).</span>'
    },
    {
      id: "na2s2o3",
      formula: "Na₂S₂O₃",
      name: "Natrium Tiosulfat",
      nameEn: "Sodium Thiosulphate",
      mass: "5.0 g",
      tInitial: 28.0,
      tFinal: 24.0,
      deltaT: -4.0,
      type: "Endotermik",
      typeEn: "Endothermic",
      colorHex: 0xf8fafc,
      feel: 'Cawan berasa sejuk (haba diserap dari persekitaran)<span class="bi-en">Cup feels cold (heat is absorbed from the surroundings)</span>',
      note: 'Pelarutan Na₂S₂O₃ menyerap tenaga haba daripada persekitaran sehingga suhu menurun daripada 28.0 °C kepada 24.0 °C (ΔT = −4.0 °C).<span class="bi-en">Dissolution of Na₂S₂O₃ absorbs heat energy from the surroundings so the temperature decreases from 28.0 °C to 24.0 °C (ΔT = −4.0 °C).</span>'
    }
  ];

  const CAM_PRESETS = {
    overview: { pos: [0.15, 2.72, 5.45], target: [0.05, 1.15, 0.0] },
    cup: { pos: [0.22, 2.15, 3.05], target: [0.0, 0.95, 0.0] },
    thermometer: { pos: [0.06, 2.08, 1.95], target: [0.0, 1.95, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("ee3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ee3d-styles";
    s.textContent = `
      .ee3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.26); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .ee3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ee3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(244,63,94,0.16); border: 1px solid rgba(251,113,133,0.45); color: #fecdd3; }
      .ee3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ee3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; transition: all 0.15s; }
      .ee3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .ee3d-solids { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      @media (max-width:720px){ .ee3d-solids { grid-template-columns: repeat(2,minmax(0,1fr)); } }
      .ee3d-solid-btn { background: rgba(15,23,42,0.84); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 8px 9px; font-size: 0.76rem; font-weight: 800; cursor: pointer; text-align: left; display: flex; flex-direction: column; gap: 2px; transition: all 0.15s; }
      .ee3d-solid-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .ee3d-solid-btn.done { border-color: rgba(52,211,153,0.65); }
      .ee3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ee3d-grid { grid-template-columns: 1fr; } }
      .ee3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ee3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ee3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.48); border-radius: 10px; padding: 8px 12px; text-align: right; pointer-events: none; min-width: 142px; }
      .ee3d-hud-temp { font-family: 'JetBrains Mono', monospace; font-size: 1.28rem; font-weight: 800; color: #f8fafc; line-height: 1.15; }
      .ee3d-hud-badge { display: inline-block; margin-top: 3px; font-size: 0.65rem; font-weight: 800; padding: 2px 7px; border-radius: 999px; }
      .ee3d-hud-badge.exo { background: rgba(244,63,94,0.25); color: #fda4af; border: 1px solid rgba(251,113,133,0.5); }
      .ee3d-hud-badge.endo { background: rgba(56,189,248,0.25); color: #7dd3fc; border: 1px solid rgba(56,189,248,0.5); }
      .ee3d-hud-badge.neutral { background: rgba(148,163,184,0.2); color: #cbd5e1; }
      .ee3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ee3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .ee3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .ee3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .ee3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .ee3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: opacity 0.15s; }
      .ee3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .ee3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ee3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .ee3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .ee3d-btn-rose { background: linear-gradient(135deg,#e11d48,#f43f5e); color: #fff; }
      .ee3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .ee3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .ee3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ee3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .ee3d-alert.exo { background: rgba(244,63,94,0.15); border: 1px solid rgba(251,113,133,0.45); color: #fecdd3; }
      .ee3d-alert.endo { background: rgba(14,165,233,0.16); border: 1px solid rgba(56,189,248,0.5); color: #bae6fd; }
      .ee3d-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 6px; }
      .ee3d-table th, .ee3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 7px; text-align: center; }
      .ee3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; font-weight: 700; }
      .ee3d-table td:first-child { text-align: left; font-weight: 700; }
      .ee3d-tag-exo { background: rgba(244,63,94,0.2); color: #fda4af; border: 1px solid rgba(251,113,133,0.4); border-radius: 999px; padding: 2px 7px; font-weight: 800; font-size: 0.68rem; }
      .ee3d-tag-endo { background: rgba(14,165,233,0.2); color: #7dd3fc; border: 1px solid rgba(56,189,248,0.4); border-radius: 999px; padding: 2px 7px; font-weight: 800; font-size: 0.68rem; }
      .ee3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
      .ee3d-svg-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; margin-top: 10px; }
      @media (max-width:720px){ .ee3d-svg-grid { grid-template-columns: 1fr; } }
      .ee3d-svg-box { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.24); border-radius: 12px; padding: 10px; }
    `;
    document.head.appendChild(s);
  }

  function buildEnergyDiagramsHTML(activeSolid) {
    const exoActive = activeSolid && activeSolid.type === "Eksotermik";
    const endoActive = activeSolid && activeSolid.type === "Endotermik";
    return `
      <div class="ee3d-svg-grid">
        <div class="ee3d-svg-box" style="border-color:${exoActive ? "rgba(251,113,133,0.75)" : "rgba(148,163,184,0.24)"};">
          <div style="font-size:0.78rem;font-weight:800;color:#fda4af;margin-bottom:6px;">🔥 Gambar Rajah Aras Tenaga: Eksotermik (NaOH, CaCl₂)<span class="bi-en">Energy Level Diagram: Exothermic (NaOH, CaCl₂)</span></div>
          <svg viewBox="0 0 320 190" width="100%" style="display:block;font-family:'Plus Jakarta Sans',sans-serif;">
            <defs>
              <marker id="eeArrDown" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#fb7185"/>
              </marker>
              <marker id="eeAxisY1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8"/>
              </marker>
            </defs>
            <line x1="42" y1="168" x2="42" y2="20" stroke="#94a3b8" stroke-width="2" marker-end="url(#eeAxisY1)"/>
            <text x="16" y="96" fill="#cbd5e1" font-size="10" font-weight="700" transform="rotate(-90 16 96)" text-anchor="middle">Tenaga / Energy</text>
            <line x1="65" y1="54" x2="178" y2="54" stroke="#f8fafc" stroke-width="3"/>
            <text x="121" y="42" fill="#f8fafc" font-size="9.5" font-weight="700" text-anchor="middle">Bahan / Reactants</text>
            <text x="121" y="68" fill="#fde68a" font-size="9" text-anchor="middle">NaOH(p/s) + H₂O(ce/l)</text>
            <line x1="158" y1="138" x2="294" y2="138" stroke="#6ee7b7" stroke-width="3"/>
            <text x="226" y="153" fill="#6ee7b7" font-size="9.5" font-weight="700" text-anchor="middle">Hasil / Products</text>
            <text x="226" y="167" fill="#a7f3d0" font-size="9" text-anchor="middle">Na⁺(ak/aq) + OH⁻(ak/aq)</text>
            <line x1="178" y1="54" x2="220" y2="54" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
            <line x1="196" y1="57" x2="196" y2="131" stroke="#fb7185" stroke-width="2.6" marker-end="url(#eeArrDown)"/>
            <text x="206" y="90" fill="#fda4af" font-size="10.5" font-weight="800">ΔH = negatif / negative</text>
            <text x="206" y="105" fill="#fecdd3" font-size="8.8">Haba dibebas / Heat released</text>
            <text x="206" y="118" fill="#fecdd3" font-size="8.8">(Suhu naik / Temp rises)</text>
          </svg>
        </div>

        <div class="ee3d-svg-box" style="border-color:${endoActive ? "rgba(56,189,248,0.75)" : "rgba(148,163,184,0.24)"};">
          <div style="font-size:0.78rem;font-weight:800;color:#7dd3fc;margin-bottom:6px;">❄️ Gambar Rajah Aras Tenaga: Endotermik (NH₄NO₃, Na₂S₂O₃)<span class="bi-en">Energy Level Diagram: Endothermic (NH₄NO₃, Na₂S₂O₃)</span></div>
          <svg viewBox="0 0 320 190" width="100%" style="display:block;font-family:'Plus Jakarta Sans',sans-serif;">
            <defs>
              <marker id="eeArrUp" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8"/>
              </marker>
              <marker id="eeAxisY2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8"/>
              </marker>
            </defs>
            <line x1="42" y1="168" x2="42" y2="20" stroke="#94a3b8" stroke-width="2" marker-end="url(#eeAxisY2)"/>
            <text x="16" y="96" fill="#cbd5e1" font-size="10" font-weight="700" transform="rotate(-90 16 96)" text-anchor="middle">Tenaga / Energy</text>
            <line x1="65" y1="138" x2="178" y2="138" stroke="#f8fafc" stroke-width="3"/>
            <text x="121" y="153" fill="#f8fafc" font-size="9.5" font-weight="700" text-anchor="middle">Bahan / Reactants</text>
            <text x="121" y="167" fill="#fde68a" font-size="9" text-anchor="middle">NH₄NO₃(p/s) + H₂O(ce/l)</text>
            <line x1="158" y1="54" x2="294" y2="54" stroke="#7dd3fc" stroke-width="3"/>
            <text x="226" y="42" fill="#7dd3fc" font-size="9.5" font-weight="700" text-anchor="middle">Hasil / Products</text>
            <text x="226" y="68" fill="#bae6fd" font-size="9" text-anchor="middle">NH₄⁺(ak/aq) + NO₃⁻(ak/aq)</text>
            <line x1="178" y1="138" x2="220" y2="138" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
            <line x1="196" y1="135" x2="196" y2="61" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#eeArrUp)"/>
            <text x="206" y="90" fill="#7dd3fc" font-size="10.5" font-weight="800">ΔH = positif / positive</text>
            <text x="206" y="105" fill="#bae6fd" font-size="8.8">Haba diserap / Heat absorbed</text>
            <text x="206" y="118" fill="#bae6fd" font-size="8.8">(Suhu turun / Temp drops)</text>
          </svg>
        </div>
      </div>
    `;
  }

  function mountExoEndoLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="ee3d-shell"><div class="ee3d-alert info">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      solidIdx: 0,
      step: 0, // 0=empty cup, 1=water poured(50cm3), 2=T_awal recorded(28.0°C), 3=solid added & reacting/stabilized, 4=recorded
      currentTemp: T_INITIAL,
      targetTemp: T_INITIAL,
      waterPourAnim: 0,
      solidDropAnim: 0,
      stirTimer: 0,
      reactionProg: 0,
      tempStabilized: false,
      recorded: {} // { naoh: true, ... }
    };

    const getSolid = () => SOLIDS[state.solidIdx];

    container.innerHTML = `
      <div class="ee3d-shell">
        <div class="ee3d-head">
          <div>
            <span class="ee3d-pill">T5 Bab 3 • Termokimia • SP 11.1.1 (Aktiviti 3A) <em class="bi-en-inline">F5 Ch.3 • Thermochemistry • Act 3A</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Tindak Balas Eksotermik &amp; Endotermik (Pelarutan Pepejal dalam Air)<span class="bi-en">Exothermic &amp; Endothermic Reactions (Dissolving Solids in Water)</span></h3>
          </div>
          <div class="ee3d-cam-bar">
            <button type="button" class="ee3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="ee3d-cam-btn" data-cam="cup">🥤 Zum Cawan <em class="bi-en-inline">Zoom Cup</em></button>
            <button type="button" class="ee3d-cam-btn" data-cam="thermometer">🌡️ Zum Termometer <em class="bi-en-inline">Zoom Thermometer</em></button>
          </div>
        </div>

        <div class="ee3d-solids" id="ee3SolidBar"></div>

        <div class="ee3d-grid">
          <div class="ee3d-stage" id="ee3StageWrap">
            <div class="ee3d-hud">
              <div style="font-size:0.63rem;color:#7dd3fc;font-weight:800;" id="ee3HudLabel">SUHU TERMOMETER / THERMOMETER TEMP</div>
              <div class="ee3d-hud-temp" id="ee3HudTemp">28.0 °C</div>
              <div id="ee3HudBadge" class="ee3d-hud-badge neutral">Suhu Awal / Initial Temp</div>
            </div>
            <div class="ee3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik <strong>Zum Termometer</strong> untuk membaca senggatan merkuri 3D<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Click <strong>Zoom Thermometer</strong> to read the 3D mercury scale</span></div>
          </div>

          <div class="ee3d-panel">
            <div id="ee3FeedbackSlot"></div>
            <div class="ee3d-card" id="ee3ActionCard"></div>
            <div class="ee3d-card" id="ee3TableCard"></div>
            <div class="ee3d-card" style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula semua bacaan &amp; radas<span class="bi-en">Reset all readings &amp; apparatus</span></span>
              <button type="button" id="ee3ResetBtn" class="ee3d-btn ee3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="ee3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#ee3StageWrap");
    const solidBar = container.querySelector("#ee3SolidBar");
    const hudLabel = container.querySelector("#ee3HudLabel");
    const hudTemp = container.querySelector("#ee3HudTemp");
    const hudBadge = container.querySelector("#ee3HudBadge");
    const feedbackSlot = container.querySelector("#ee3FeedbackSlot");
    const actionCard = container.querySelector("#ee3ActionCard");
    const tableCard = container.querySelector("#ee3TableCard");
    const summarySlot = container.querySelector("#ee3SummarySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.025);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 465);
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
    controls.minDistance = 1.3;
    controls.maxDistance = 11.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyL = new THREE.DirectionalLight(0xffffff, 1.38);
    keyL.position.set(4.5, 8.5, 5.5);
    keyL.castShadow = true;
    scene.add(keyL);
    scene.add(APP.createLabBench());

    // 1. Cawan Polistirena (pusat meja)
    const cup = APP.createPolystyreneCup();
    cup.group.position.set(0, 0, 0);
    cup.setLiquidVolume(0);
    cup.setLidClosed(false);
    scene.add(cup.group);

    // 2. Silinder Penyukat 20 cm³ Air Suling (kiri)
    const cylinder = APP.createMeasuringCylinder(50, "Air Suling / Distilled H₂O", "20 cm³", 0xbae6fd);
    const CYL_REST_POS = new THREE.Vector3(-1.85, 0, 0.15);
    const CYL_POUR_POS = new THREE.Vector3(-2.45, 0.90, 0.02);
    cylinder.group.position.copy(CYL_REST_POS);
    cylinder.setFillFraction(0.55);
    scene.add(cylinder.group);

    // Papan label 3D 512px berkontras tinggi bagi setiap radas utama
    const lblCup = APP.createLabelSign("Cawan Polistirena / Polystyrene Cup", "Penebat Haba / Heat Insulator", {
      width: 1.28,
      height: 0.38,
      borderColor: "#34d399"
    });
    lblCup.mesh.position.set(0.0, 0.20, 1.06);
    lblCup.mesh.rotation.x = -0.36;
    scene.add(lblCup.mesh);

    const lblCyl = APP.createLabelSign("Silinder Penyukat / Measuring Cyl.", "20 cm³ Air Suling / Distilled Water", {
      width: 1.24,
      height: 0.38,
      borderColor: "#38bdf8"
    });
    lblCyl.mesh.position.set(-1.85, 0.20, 0.94);
    lblCyl.mesh.rotation.x = -0.36;
    scene.add(lblCyl.mesh);

    const lblTherm = APP.createLabelSign("Termometer / Thermometer", "Bacaan / Reading ±0.5 °C", {
      width: 1.16,
      height: 0.36,
      borderColor: "#facc15"
    });
    lblTherm.mesh.position.set(1.18, 2.38, -0.38);
    scene.add(lblTherm.mesh);

    // Aliran tuangan air suling (silinder nipis lut cahaya tepat di bawah bibir silinder condong)
    const pourStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.035, 1.28, 12),
      new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.72, roughness: 0.1 })
    );
    pourStream.position.set(-0.11, 1.24, 0.02);
    pourStream.rotation.z = 0;
    pourStream.visible = false;
    scene.add(pourStream);

    // 3. Termometer (diskalakan supaya skala 20-40 °C berada jelas di atas bibir cawan 1.48 sementara bebuli terendam dalam air!)
    const thermometer = APP.createThermometer();
    thermometer.group.scale.set(1.18, 1.65, 1.18);
    const THERM_PARK_POS = new THREE.Vector3(1.55, 0.07, -0.85);
    const THERM_IN_POS = new THREE.Vector3(0.0, 0.42, 0.0);
    thermometer.group.position.copy(THERM_PARK_POS);
    thermometer.group.rotation.z = -Math.PI / 2;
    thermometer.setTemperature(T_INITIAL);
    scene.add(thermometer.group);

    // 4. Spatula & sampel pepejal 5.0 g (kanan hadapan, bebas daripada penutup terbuka cawan) — prosedural non-glassware
    const sampleDish = new THREE.Group();
    sampleDish.position.set(2.28, 0.0, 0.55);
    const boatMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55 });
    const boatMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.08, 24), boatMat);
    boatMesh.position.y = 0.04;
    sampleDish.add(boatMesh);

    const solidMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.78 });
    const solidHeap = new THREE.Group();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const r = i < 4 ? 0.05 : 0.14 + (i % 3) * 0.04;
      const gran = new THREE.Mesh(new THREE.DodecahedronGeometry(0.058, 0), solidMat);
      gran.position.set(Math.cos(a) * r, 0.10 + (i < 4 ? 0.05 : 0), Math.sin(a) * r);
      gran.rotation.set(i * 0.5, i * 0.9, 0.2);
      solidHeap.add(gran);
    }
    sampleDish.add(solidHeap);

    // Label 3D 512px pada piring timbang sampel pepejal
    const lblSample = APP.createLabelSign("NaOH", "1 Spatula Pepejal / Solid", {
      width: 1.08,
      height: 0.38,
      borderColor: "#fb7185"
    });
    lblSample.mesh.position.set(0, 0.42, 0.44);
    lblSample.mesh.rotation.x = -0.28;
    sampleDish.add(lblSample.mesh);
    scene.add(sampleDish);

    function updateSampleLabel(solid) {
      lblSample.setText(
        solid.formula,
        "1 Spatula Pepejal / Solid",
        solid.type === "Eksotermik" ? "#fb7185" : "#38bdf8"
      );
    }

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(cylinder.group, {
      offset: [0.34, 1.15, 0.06],
      rot: [0.10, 0.15, 0.12],
      pose: "grip",
      scale: 0.88,
      priority: 5,
      activeFn: () => state.waterPourAnim > 0.02
    });
    autoHand.register(thermometer.group, {
      offset: [0.08, 1.48, 0.04],
      rot: [0.08, 0.15, -0.06],
      pose: "pinch",
      scale: 0.76,
      priority: 4,
      activeFn: () => state.stirTimer > 0.05
    });
    autoHand.register(sampleDish, {
      offset: [0.30, 0.24, 0.04],
      rot: [0.12, 0.14, -0.10],
      pose: "pinch",
      scale: 0.84,
      priority: 3,
      activeFn: () => state.solidDropAnim > 0.15
    });

    // Zarah pepejal jatuh ke dalam cawan
    const fallingGroup = new THREE.Group();
    const fallGrains = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.036, 0), solidMat);
      m.position.set((Math.random() - 0.5) * 0.25, 1.85 + Math.random() * 0.45, (Math.random() - 0.5) * 0.25);
      fallingGroup.add(m);
      fallGrains.push({ mesh: m, seed: i * 0.37 });
    }
    fallingGroup.visible = false;
    scene.add(fallingGroup);

    // Aura haba (merah/oren keluar untuk Eksotermik; biru sejuk masuk untuk Endotermik)
    const thermalParticles = [];
    const thermalGroup = new THREE.Group();
    const exoMat = new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.72 });
    const endoMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 });
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), exoMat);
      thermalGroup.add(m);
      thermalParticles.push({ mesh: m, angle: (i / 18) * Math.PI * 2, phase: (i % 6) / 6 });
    }
    thermalGroup.visible = false;
    scene.add(thermalGroup);

    // Cahaya haba/sejuk lembut di sekitar cawan
    const thermalLight = new THREE.PointLight(0xfb7185, 0, 3.6);
    thermalLight.position.set(0, 0.95, 0.45);
    scene.add(thermalLight);

    // Kamera lerp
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
      container.querySelectorAll(".ee3d-cam-btn").forEach((b) =>
        b.classList.toggle("active", b.getAttribute("data-cam") === key)
      );
    }
    container.querySelectorAll(".ee3d-cam-btn").forEach((b) =>
      b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam")))
    );

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="ee3d-alert ${type}">${html}</div>` : "";
    }

    function resetTrialForSolid(idx, keepRecorded = true) {
      if (!keepRecorded) state.recorded = {};
      state.solidIdx = idx;
      state.step = 0;
      state.currentTemp = T_INITIAL;
      state.targetTemp = T_INITIAL;
      state.waterPourAnim = 0;
      state.solidDropAnim = 0;
      state.stirTimer = 0;
      state.reactionProg = 0;
      state.tempStabilized = false;

      const solid = getSolid();
      updateSampleLabel(solid);
      cup.setLiquidVolume(0);
      cup.setWarmTint(0);
      cup.setLidClosed(false);
      cylinder.setFillFraction(0.55);
      cylinder.group.position.copy(CYL_REST_POS);
      cylinder.group.rotation.set(0, 0, 0);
      pourStream.visible = false;
      thermometer.group.position.copy(THERM_PARK_POS);
      thermometer.group.rotation.set(0, 0, -Math.PI / 2);
      thermometer.setTemperature(T_INITIAL);
      solidHeap.visible = true;
      fallingGroup.visible = false;
      thermalGroup.visible = false;
      thermalLight.intensity = 0;

      setCameraPreset("overview");
      setFeedback("info", `🧪 <strong>Pepejal dipilih: ${solid.name} (${solid.formula}, 1 spatula).</strong> Mulakan Langkah 1 dengan menyukat dan menuang 20 cm³ air suling ke dalam cawan polistirena.<span class="bi-en"><strong>Solid selected: ${solid.nameEn} (${solid.formula}, 1 spatula).</strong> Start Step 1 by measuring and pouring 20 cm³ of distilled water into the polystyrene cup.</span>`);
      renderUI();
    }

    function renderUI() {
      const solid = getSolid();

      // Bar pilihan 4 pepejal
      solidBar.innerHTML = SOLIDS.map((s, i) => {
        const done = !!state.recorded[s.id];
        return `
          <button type="button" class="ee3d-solid-btn ${i === state.solidIdx ? "active" : ""} ${done ? "done" : ""}" data-idx="${i}">
            <span style="display:flex;justify-content:space-between;align-items:center;">
              <span>${s.formula}</span>
              <span>${done ? "✅" : s.type === "Eksotermik" ? "🔥" : "❄️"}</span>
            </span>
            <span style="font-size:0.66rem;opacity:0.84;font-weight:600;">${s.name}<span class="bi-en">${s.nameEn}</span></span>
          </button>
        `;
      }).join("");

      solidBar.querySelectorAll(".ee3d-solid-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const idx = Number(b.getAttribute("data-idx"));
          if (idx !== state.solidIdx) resetTrialForSolid(idx, true);
        });
      });

      // Kad tindakan berlangkah
      const pouringWater = state.waterPourAnim > 0;
      const waitingFinalTemp = state.step === 3 && !state.tempStabilized;
      actionCard.innerHTML = `
        <h4>Prosedur Aktiviti 3A — ${solid.name} (${solid.formula})<span class="bi-en">Activity 3A Procedure — ${solid.nameEn} (${solid.formula})</span></h4>
        <p>Uji pelarutan <strong>satu spatula pepejal ${solid.formula}</strong> dalam <strong>20 cm³ air suling</strong> menggunakan cawan polistirena berpenutup sebagai penebat haba.<span class="bi-en">Test dissolving <strong>one spatula of solid ${solid.formula}</strong> in <strong>20 cm³ of distilled water</strong> using a lidded polystyrene cup as a heat insulator.</span></p>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
          <button type="button" id="ee3Step1" class="ee3d-btn ee3d-btn-blue" ${state.step !== 0 ? "disabled" : ""}>
            💧 1. Sukat &amp; Tuang 20 cm³ Air Suling ke dalam Cawan <em class="bi-en-inline">Measure &amp; Pour Distilled Water</em>
          </button>
          <button type="button" id="ee3Step2" class="ee3d-btn ee3d-btn-amber" ${state.step !== 1 || pouringWater ? "disabled" : ""}>
            ${pouringWater ? '⏳ Menuang Air Suling... <em class="bi-en-inline">Pouring Water...</em>' : '🌡️ 2. Tutup Cawan, Masukkan Termometer (2 Minit) &amp; Rekod Suhu Awal (28.0 °C) <em class="bi-en-inline">Record Initial Temp</em>'}
          </button>
          <button type="button" id="ee3Step3" class="ee3d-btn ${solid.type === "Eksotermik" ? "ee3d-btn-rose" : "ee3d-btn-primary"}" ${state.step !== 2 ? "disabled" : ""}>
            🥄 3. Tambah Satu Spatula ${solid.formula} &amp; Kacau dengan Cermat <em class="bi-en-inline">Add ${solid.formula} &amp; Stir</em>
          </button>
          <button type="button" id="ee3Step4" class="ee3d-btn ee3d-btn-primary" ${state.step !== 3 || waitingFinalTemp ? "disabled" : ""}>
            ${waitingFinalTemp ? '⏳ Menunggu Suhu Stabil... <em class="bi-en-inline">Waiting for Temp to Stabilise...</em>' : `📝 4. Rekod Suhu Akhir (${solid.tFinal.toFixed(1)} °C) ke Jadual <em class="bi-en-inline">Record Final Temp</em>`}
          </button>
        </div>
      `;

      actionCard.querySelector("#ee3Step1").addEventListener("click", () => {
        state.step = 1;
        state.waterPourAnim = 1.0;
        pourStream.visible = true;
        autoHand.pulse(cylinder.group, 1.0);
        setCameraPreset("cup");
        setFeedback("info", '💧 <strong>20 cm³ air suling</strong> dituangkan ke dalam cawan polistirena. Cawan polistirena mengurangkan kehilangan haba ke persekitaran.<span class="bi-en"><strong>20 cm³ of distilled water</strong> is poured into the polystyrene cup. The polystyrene cup reduces heat loss to the surroundings.</span>');
        renderUI();
      });

      actionCard.querySelector("#ee3Step2").addEventListener("click", () => {
        state.step = 2;
        state.currentTemp = T_INITIAL;
        state.targetTemp = T_INITIAL;
        cup.setLidClosed(true);
        thermometer.setTemperature(T_INITIAL);
        autoHand.pulse(thermometer.group, 1.15);
        setCameraPreset("thermometer");
        setFeedback("info", `🌡️ <strong>Cawan polistirena ditutup &amp; biarkan 2 minit untuk suhu awal stabil: T<sub>awal</sub> = 28.0 °C.</strong> Sekarang tambahkan satu spatula pepejal <strong>${solid.formula}</strong> dan kacau dengan cermat menggunakan termometer!<span class="bi-en"><strong>Polystyrene cup covered &amp; left 2 minutes for initial temperature to stabilise: T<sub>initial</sub> = 28.0 °C.</strong> Now add one spatula of solid <strong>${solid.formula}</strong> and stir gently with the thermometer!</span>`);
        renderUI();
      });

      actionCard.querySelector("#ee3Step3").addEventListener("click", () => {
        state.step = 3;
        state.solidDropAnim = 1.0;
        state.stirTimer = 2.2;
        state.reactionProg = 0;
        state.tempStabilized = false;
        state.targetTemp = solid.tFinal;
        cup.setLidClosed(true);
        solidHeap.visible = false;
        fallingGroup.visible = true;
        thermalGroup.visible = true;
        autoHand.pulse(sampleDish, 0.7);
        const isExo = solid.type === "Eksotermik";
        thermalParticles.forEach((p) => { p.mesh.material = isExo ? exoMat : endoMat; });
        thermalLight.color.setHex(isExo ? 0xfb7185 : 0x38bdf8);
        setCameraPreset("thermometer");
        setFeedback(
          isExo ? "exo" : "endo",
          `${isExo ? "🔥" : "❄️"} <strong>${solid.type} <em class="bi-en-inline">${solid.typeEn}</em>!</strong> Kacau dengan cermat menggunakan termometer.<span class="bi-en">Stir gently using the thermometer.</span> ${solid.note} ${solid.feel}`
        );
        renderUI();
      });

      actionCard.querySelector("#ee3Step4").addEventListener("click", () => {
        state.step = 4;
        state.recorded[solid.id] = true;
        const doneCount = Object.keys(state.recorded).length;
        setFeedback("success", `✅ Bacaan <strong>${solid.formula}</strong> (ΔT = ${solid.deltaT > 0 ? "+" : ""}${solid.deltaT.toFixed(1)} °C — <strong>${solid.type} / ${solid.typeEn}</strong>) telah direkodkan! (${doneCount}/4 pepejal diuji). Pilih pepejal lain di bar atas untuk melengkapkan jadual.<span class="bi-en">Reading for <strong>${solid.formula}</strong> recorded! (${doneCount}/4 solids tested). Select another solid in the top bar to complete the table.</span>`);
        renderUI();
      });

      // Jadual Keputusan langsung
      const rowsHtml = SOLIDS.map((s) => {
        const rec = state.recorded[s.id];
        if (!rec) {
          return `<tr><td>${s.formula}</td><td>—</td><td>—</td><td>—</td><td style="color:#64748b;">Belum diuji <em class="bi-en-inline">Untested</em></td></tr>`;
        }
        const deltaStr = `${s.deltaT > 0 ? "+" : "−"}${Math.abs(s.deltaT).toFixed(1)}`;
        const tag = s.type === "Eksotermik"
          ? `<span class="ee3d-tag-exo">Eksotermik <em class="bi-en-inline">Exothermic</em></span>`
          : `<span class="ee3d-tag-endo">Endotermik <em class="bi-en-inline">Endothermic</em></span>`;
        return `<tr><td>${s.formula}</td><td>${s.tInitial.toFixed(1)}</td><td>${s.tFinal.toFixed(1)}</td><td style="font-family:'JetBrains Mono',monospace;font-weight:800;color:${s.deltaT > 0 ? "#fda4af" : "#7dd3fc"};">${deltaStr}</td><td>${tag}</td></tr>`;
      }).join("");

      const testedCount = Object.keys(state.recorded).length;
      tableCard.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h4 style="margin:0;">📊 Jadual Keputusan Langsung <em class="bi-en-inline">Live Results Table</em></h4>
          <span style="font-size:0.7rem;color:#7dd3fc;font-weight:700;">${testedCount}/4 direkod <em class="bi-en-inline">recorded</em></span>
        </div>
        <table class="ee3d-table">
          <thead>
            <tr><th>Pepejal (1 Spatula)<span class="bi-en">Solid</span></th><th>T<sub>awal/init</sub> (°C)</th><th>T<sub>akhir/final</sub> (°C)</th><th>ΔT (°C)</th><th>Jenis<span class="bi-en">Type</span></th></tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;

      // Rumusan & Gambar Rajah Aras Tenaga (SVG Eksotermik vs Endotermik)
      const hasExo = !!(state.recorded.naoh || state.recorded.cacl2);
      const hasEndo = !!(state.recorded.nh4no3 || state.recorded.na2s2o3);
      if (testedCount >= 1) {
        summarySlot.innerHTML = `
          <div class="ee3d-summary">
            <h4 style="margin:0 0 4px 0;color:#6ee7b7;font-size:0.95rem;">
              ${hasExo && hasEndo ? "✅" : "📈"} Perbandingan Gambar Rajah Aras Tenaga: Eksotermik vs Endotermik (SP 11.1.1)<span class="bi-en">Comparison of Energy Level Diagrams: Exothermic vs Endothermic (SP 11.1.1)</span>
            </h4>
            <p style="margin:0;font-size:0.78rem;color:#cbd5e1;">
              ${hasExo && hasEndo
                ? 'Tahniah! Anda telah memerhatikan kedua-dua tindak balas <strong>Eksotermik</strong> (membebaskan haba, suhu meningkat, ΔH negatif) dan <strong>Endotermik</strong> (menyerap haba, suhu menurun, ΔH positif).<span class="bi-en">Congratulations! You have observed both <strong>Exothermic</strong> (releases heat, temperature increases, negative ΔH) and <strong>Endothermic</strong> (absorbs heat, temperature decreases, positive ΔH) reactions.</span>'
                : 'Uji sekurang-kurangnya satu pepejal Eksotermik (NaOH / CaCl₂) dan satu pepejal Endotermik (NH₄NO₃ / Na₂S₂O₃) untuk membandingkan perubahan suhu secara langsung.<span class="bi-en">Test at least one Exothermic solid (NaOH / CaCl₂) and one Endothermic solid (NH₄NO₃ / Na₂S₂O₃) to compare temperature changes directly.</span>'}
            </p>
            ${buildEnergyDiagramsHTML(state.step >= 3 ? solid : null)}
            <div class="ee3d-alert info" style="margin-top:10px;">
              <strong>Kata Kunci Esei SPM <em class="bi-en-inline">SPM Essay Keywords</em>:</strong> Dalam tindak balas <strong>eksotermik</strong>, jumlah kandungan tenaga bahan tindak balas adalah <strong>lebih tinggi</strong> daripada hasil tindak balas, maka haba <strong>dibebaskan ke persekitaran</strong> (suhu meningkat). Dalam tindak balas <strong>endotermik</strong>, jumlah kandungan tenaga bahan tindak balas adalah <strong>lebih rendah</strong> daripada hasil tindak balas, maka haba <strong>diserap dari persekitaran</strong> (suhu menurun).
              <span class="bi-en">In an <strong>exothermic</strong> reaction, the total energy content of the reactants is <strong>higher</strong> than that of the products, so heat is <strong>released to the surroundings</strong> (temperature rises). In an <strong>endothermic</strong> reaction, the total energy content of the reactants is <strong>lower</strong> than that of the products, so heat is <strong>absorbed from the surroundings</strong> (temperature drops).</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#ee3ResetBtn").addEventListener("click", () => resetTrialForSolid(0, false));

    // ======================== ANIMATION LOOP ========================
    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min(0.25, (now - lastTs) / 1000));
      lastTs = now;
      elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      cup.updateLid(dt);

      // Animasi tuang air 20 cm³ daripada silinder penyukat
      if (state.waterPourAnim > 0) {
        state.waterPourAnim = Math.max(0, state.waterPourAnim - dt * 0.72);
        const p = 1 - state.waterPourAnim;
        const arc = Math.sin(p * Math.PI);
        cylinder.group.position.lerpVectors(CYL_REST_POS, CYL_POUR_POS, Math.min(1, arc * 1.45));
        cylinder.group.rotation.z = -arc * 1.18;
        cylinder.setFillFraction(Math.max(0.02, 0.55 * (1 - p)));
        cup.setLiquidVolume(46 * p);
        pourStream.visible = p > 0.16 && p < 0.84;
        if (state.waterPourAnim <= 0) {
          cylinder.group.position.copy(CYL_REST_POS);
          cylinder.group.rotation.z = 0;
          cup.setLiquidVolume(46);
          pourStream.visible = false;
          renderUI();
        }
      }

      // Kedudukan termometer & animasi kacau lembut (orbit jejari 0.032 kekal bebas dalam lubang penutup r = 0.09)
      const targetThermPos = state.step >= 2 ? THERM_IN_POS : THERM_PARK_POS;
      thermometer.group.position.lerp(targetThermPos, Math.min(1, dt * 6));
      if (state.stirTimer > 0) {
        state.stirTimer = Math.max(0, state.stirTimer - dt);
        thermometer.group.position.x = Math.sin(elapsed * 11) * 0.032;
        thermometer.group.position.z = Math.cos(elapsed * 11) * 0.032;
        thermometer.group.rotation.z = Math.sin(elapsed * 11) * 0.025;
      } else {
        const targetRotZ = state.step >= 2 ? 0 : -Math.PI / 2;
        thermometer.group.rotation.z += (targetRotZ - thermometer.group.rotation.z) * Math.min(1, dt * 6);
      }

      // Animasi butiran pepejal jatuh ke dalam cawan
      if (state.solidDropAnim > 0) {
        state.solidDropAnim = Math.max(0, state.solidDropAnim - dt * 1.1);
        const p = 1 - state.solidDropAnim;
        fallGrains.forEach((g) => {
          g.mesh.position.y = 2.0 - p * 1.35 + Math.sin(g.seed * 6) * 0.15;
          g.mesh.rotation.x += dt * 4;
        });
        if (state.solidDropAnim <= 0) fallingGroup.visible = false;
      }

      // Peralihan suhu termometer 3D & aura haba/sejuk
      const solid = getSolid();
      const diff = state.targetTemp - state.currentTemp;
      if (Math.abs(diff) > 0.02) {
        state.currentTemp += diff * Math.min(1, dt * 2.1);
      } else {
        state.currentTemp = state.targetTemp;
        if (state.step === 3 && !state.tempStabilized) {
          state.tempStabilized = true;
          renderUI();
        }
      }
      thermometer.setTemperature(state.currentTemp);

      if (state.step >= 3) {
        state.reactionProg = Math.min(1, state.reactionProg + dt * 0.65);
        const isExo = solid.type === "Eksotermik";
        cup.setWarmTint(isExo ? state.reactionProg * 0.95 : 0);
        thermalLight.intensity = state.reactionProg * (1.2 + Math.sin(elapsed * 5) * 0.25);

        thermalParticles.forEach((p) => {
          const cycle = (p.phase + elapsed * 0.45) % 1;
          // Eksotermik: bergerak KELUAR & NAIK; Endotermik: bergerak MASUK ke cawan!
          const r = isExo ? (0.68 + cycle * 0.62) : (1.32 - cycle * 0.66);
          const y = isExo ? (0.45 + cycle * 1.15) : (1.25 - cycle * 0.55);
          p.mesh.position.set(Math.cos(p.angle + elapsed * 0.4) * r, y, Math.sin(p.angle + elapsed * 0.4) * r);
          const sc = Math.sin(cycle * Math.PI) * state.reactionProg;
          p.mesh.scale.setScalar(Math.max(0.01, sc));
        });
      }

      // Kemas kini HUD suhu secara langsung
      hudLabel.textContent = `${solid.formula} • ${state.step >= 3 ? (solid.type.toUpperCase() + " / " + solid.typeEn.toUpperCase()) : "AIR SULING / DISTILLED WATER 20 cm³"}`;
      hudTemp.textContent = `${state.currentTemp.toFixed(1)} °C`;
      const deltaNow = state.currentTemp - T_INITIAL;
      if (Math.abs(deltaNow) < 0.15) {
        hudBadge.className = "ee3d-hud-badge neutral";
        hudBadge.textContent = state.step >= 2 ? "T_awal / init = 28.0 °C" : "Sedia / Ready";
      } else if (deltaNow > 0) {
        hudBadge.className = "ee3d-hud-badge exo";
        hudBadge.textContent = `▲ +${deltaNow.toFixed(1)} °C (Eksotermik / Exothermic)`;
      } else {
        hudBadge.className = "ee3d-hud-badge endo";
        hudBadge.textContent = `▼ −${Math.abs(deltaNow).toFixed(1)} °C (Endotermik / Endothermic)`;
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520);
      const h = Math.max(300, stageWrap.clientHeight || 465);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    resetTrialForSolid(0, false);
    rafId = requestAnimationFrame(animate);

    return function dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener("resize", onResize);
      controls.dispose();
      APP.disposeObject3D(scene);
      if (envRT) envRT.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }

  global.KIMIA_EXO_ENDO_3D = { mountExoEndoLab3D };
})(window);
