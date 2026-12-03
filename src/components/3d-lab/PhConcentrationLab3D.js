/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 6 (SP 6.2.3)
   Eksperimen 6.3 & 6.4: Hubungan Nilai pH dengan Kepekatan Ion H⁺ dan OH⁻
   Naik taraf 3D bagi ID simulasi `garam`.
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     Beaker, InvertedTestTube (dalam Rak), DropperBottle, DropletMesh,
     LabBench, StudioEnvironment + Meter pH Digital prosedural.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const EXPERIMENTS = {
    acid: {
      id: "acid",
      code: "Eksperimen 6.3",
      codeEn: "Experiment 6.3",
      title: "Asid Hidroklorik (HCl) — Kepekatan Berbeza",
      titleEn: "Hydrochloric Acid (HCl) — Different Concentrations",
      reagent: "HCl",
      reagentName: "Asid Hidroklorik",
      reagentNameEn: "Hydrochloric Acid",
      ionSym: "H⁺",
      ionName: "ion hidrogen, H⁺",
      ionNameEn: "hydrogen ions, H⁺",
      formulaRule: "pH = −log₁₀[H⁺]",
      conclusionRule: "Semakin tinggi kepekatan ion H⁺, semakin rendah nilai pH (semakin kuat sifat keasidan).",
      conclusionRuleEn: "The higher the concentration of H⁺ ions, the lower the pH value (the stronger the acidity).",
      samples: [
        { idx: 0, conc: "0.1", concLabel: "0.1 mol dm⁻³", ionConc: "0.1 mol dm⁻³", ph: 1.0, colorHex: 0xdc2626, colorName: "Merah", colorNameEn: "Red", calc: "−log(0.1) = 1.0" },
        { idx: 1, conc: "0.01", concLabel: "0.01 mol dm⁻³", ionConc: "0.01 mol dm⁻³", ph: 2.0, colorHex: 0xf97316, colorName: "Merah jambu / Jingga", colorNameEn: "Pink / Orange", calc: "−log(0.01) = 2.0" },
        { idx: 2, conc: "0.001", concLabel: "0.001 mol dm⁻³", ionConc: "0.001 mol dm⁻³", ph: 3.0, colorHex: 0xfbbf24, colorName: "Jingga kekuningan", colorNameEn: "Yellowish-orange", calc: "−log(0.001) = 3.0" }
      ]
    },
    alkali: {
      id: "alkali",
      code: "Eksperimen 6.4",
      codeEn: "Experiment 6.4",
      title: "Natrium Hidroksida (NaOH) — Kepekatan Berbeza",
      titleEn: "Sodium Hydroxide (NaOH) — Different Concentrations",
      reagent: "NaOH",
      reagentName: "Natrium Hidroksida",
      reagentNameEn: "Sodium Hydroxide",
      ionSym: "OH⁻",
      ionName: "ion hidroksida, OH⁻",
      ionNameEn: "hydroxide ions, OH⁻",
      formulaRule: "pOH = −log₁₀[OH⁻]  •  pH = 14 − pOH",
      conclusionRule: "Semakin tinggi kepekatan ion OH⁻, semakin tinggi nilai pH (semakin kuat sifat kealkalian).",
      conclusionRuleEn: "The higher the concentration of OH⁻ ions, the higher the pH value (the stronger the alkalinity).",
      samples: [
        { idx: 0, conc: "0.1", concLabel: "0.1 mol dm⁻³", ionConc: "0.1 mol dm⁻³", ph: 13.0, colorHex: 0x581c87, colorName: "Ungu tua", colorNameEn: "Dark purple", calc: "14 − (−log 0.1) = 13.0" },
        { idx: 1, conc: "0.01", concLabel: "0.01 mol dm⁻³", ionConc: "0.01 mol dm⁻³", ph: 12.0, colorHex: 0x7c3aed, colorName: "Ungu", colorNameEn: "Purple", calc: "14 − (−log 0.01) = 12.0" },
        { idx: 2, conc: "0.001", concLabel: "0.001 mol dm⁻³", ionConc: "0.001 mol dm⁻³", ph: 11.0, colorHex: 0x1d4ed8, colorName: "Biru tua", colorNameEn: "Dark blue", calc: "14 − (−log 0.001) = 11.0" }
      ]
    }
  };

  const CAM_PRESETS = {
    overview: { pos: [0.10, 2.65, 6.55], target: [0.05, 0.98, 0.0] },
    meter: { pos: [2.05, 1.32, 2.48], target: [2.42, 0.56, 0.25] },
    beakers: { pos: [-0.20, 1.66, 3.62], target: [-0.20, 0.72, 0.22] }
  };

  function injectStyles() {
    if (document.getElementById("phc3d-styles")) return;
    const s = document.createElement("style");
    s.id = "phc3d-styles";
    s.textContent = `
      .phc-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.32); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .phc-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .phc-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(16,185,129,0.18); border: 1px solid rgba(52,211,153,0.5); color: #a7f3d0; }
      .phc-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .phc-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .phc-cam-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .phc-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 10px; }
      @media (max-width:680px){ .phc-modes { grid-template-columns: 1fr; } }
      .phc-mode-btn { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; text-align: left; }
      .phc-mode-btn.active { background: linear-gradient(135deg,#2563eb,#7c3aed); border-color: #c4b5fd; color: #fff; }
      .phc-mode-btn.done { border-color: rgba(52,211,153,0.68); }
      .phc-concs { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      .phc-conc-btn { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 8px 9px; font-size: 0.77rem; font-weight: 800; cursor: pointer; text-align: center; display: flex; flex-direction: column; gap: 2px; }
      .phc-conc-btn.active { background: linear-gradient(135deg,#0284c7,#0ea5e9); border-color: #7dd3fc; color: #fff; }
      .phc-conc-btn.done { border-color: rgba(52,211,153,0.68); }
      .phc-conc-sub { font-size: 0.66rem; font-weight: 600; opacity: 0.88; }
      .phc-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .phc-grid { grid-template-columns: 1fr; } }
      .phc-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .phc-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .phc-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.92); border: 1px solid rgba(52,211,153,0.5); border-radius: 10px; padding: 7px 12px; text-align: right; pointer-events: none; min-width: 145px; }
      .phc-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .phc-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .phc-panel { display: flex; flex-direction: column; gap: 10px; }
      .phc-card { background: rgba(15,23,42,0.86); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .phc-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .phc-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .phc-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .phc-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .phc-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .phc-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .phc-btn-purple { background: linear-gradient(135deg,#7c3aed,#9333ea); color: #fff; }
      .phc-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .phc-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .phc-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .phc-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .phc-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .phc-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .phc-ph-scale { display: grid; grid-template-columns: repeat(7,1fr); gap: 3px; margin-top: 8px; font-size: 0.62rem; font-weight: 800; text-align: center; }
      .phc-ph-chip { padding: 4px 2px; border-radius: 5px; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,0.45); }
      .phc-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.45); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .phc-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; min-width: 620px; }
      .phc-table th, .phc-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: center; vertical-align: middle; }
      .phc-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
      .phc-swatch { display: inline-block; width: 13px; height: 13px; border-radius: 50%; vertical-align: middle; margin-right: 5px; border: 1px solid rgba(255,255,255,0.45); }
    `;
    document.head.appendChild(s);
  }

  function createDigitalPhMeter3D() {
    const consoleGroup = new THREE.Group();
    consoleGroup.name = "MeterPhDigital";

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.25 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.35 });

    // Badan konsol meter pH condong ergonomik
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.26, 1.05), bodyMat);
    base.position.y = 0.13;
    base.castShadow = true;
    base.receiveShadow = true;
    consoleGroup.add(base);

    const upper = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.62, 0.72), bodyMat);
    upper.position.set(0, 0.48, -0.08);
    upper.rotation.x = -0.38;
    upper.castShadow = true;
    consoleGroup.add(upper);

    // Skrin LCD pH dinamik (CanvasTexture)
    const lcdCanvas = document.createElement("canvas");
    lcdCanvas.width = 320;
    lcdCanvas.height = 180;
    const ctx = lcdCanvas.getContext("2d");
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    if ("colorSpace" in lcdTex && THREE.SRGBColorSpace) lcdTex.colorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) lcdTex.encoding = THREE.sRGBEncoding;

    const lcdMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.94, 0.48),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcdMesh.position.set(0, 0.54, 0.295);
    lcdMesh.rotation.x = -0.38;
    consoleGroup.add(lcdMesh);

    // Butang hiasan CAL / HOLD
    [-0.28, 0.0, 0.28].forEach((bx, idx) => {
      const btn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.04, 14),
        new THREE.MeshStandardMaterial({ color: idx === 1 ? 0x10b981 : 0x3b82f6, roughness: 0.4 })
      );
      btn.position.set(bx, 0.27, 0.36);
      consoleGroup.add(btn);
    });

    // Prob Elektrod Meter pH (gerak berasingan untuk dicelup ke dalam bikar!)
    const probeGroup = new THREE.Group();
    probeGroup.name = "ProbMeterPh";
    const probeShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.045, 1.38, 18), accentMat);
    probeShaft.position.y = 0.78;
    probeShaft.castShadow = true;
    probeGroup.add(probeShaft);

    const probeCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.055, 0.20, 16),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
    );
    probeCap.position.y = 1.50;
    probeGroup.add(probeCap);

    // Bebuli kaca pengesan pH di hujung bawah prob
    const bulbGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 16, 12),
      new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.08, transparent: true, opacity: 0.72 })
    );
    bulbGlass.position.y = 0.06;
    probeGroup.add(bulbGlass);

    let lastKey = "";
    function setReading(phVal, subText, accentColor) {
      const phStr = Number(phVal).toFixed(2);
      const key = `${phStr}|${subText}|${accentColor}`;
      if (key === lastKey) return;
      lastKey = key;

      ctx.fillStyle = "#04241c";
      ctx.fillRect(0, 0, 320, 180);
      ctx.strokeStyle = accentColor || "#34d399";
      ctx.lineWidth = 6;
      ctx.strokeRect(5, 5, 310, 170);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 18px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("METER pH / pH METER", 18, 32);
      ctx.textAlign = "right";
      ctx.fillText("25.0 °C", 302, 32);

      ctx.fillStyle = accentColor || "#34d399";
      ctx.font = "800 64px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`pH ${phStr}`, 160, 108);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "700 20px 'JetBrains Mono', monospace";
      ctx.fillText(subText || "SEDIA / READY", 160, 152);
      lcdTex.needsUpdate = true;
    }

    setReading(7.0, "AIR SULING / WATER", "#34d399");

    return { consoleGroup, probeGroup, setReading };
  }

  function createMiniTubeRack3D() {
    const group = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 0.56), woodMat);
    base.position.y = 0.06;
    group.add(base);
    // Split rel atas kepada rel depan & belakang supaya slot terbuka dan tidak memotong kaca tabung uji
    const railF = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.08, 0.07), woodMat);
    railF.position.set(0, 0.78, 0.20);
    group.add(railF);
    const railB = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.08, 0.07), woodMat);
    railB.position.set(0, 0.78, -0.20);
    group.add(railB);
    [-1.22, 1.22].forEach((px) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.82, 0.46), woodMat);
      p.position.set(px, 0.41, 0);
      group.add(p);
    });

    const tubes = [];
    const xs = [-0.88, 0.0, 0.88];
    xs.forEach((tx, idx) => {
      const piv = new THREE.Group();
      piv.position.set(tx, 0.12, 0);
      const tt = APP.createInvertedTestTube(`Ref_${idx}`);
      tt.group.rotation.z = Math.PI;
      tt.group.scale.setScalar(0.92);
      tt.group.position.set(0, 1.52, 0);
      tt.group.traverse((c) => {
        if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
          c.visible = false;
        }
      });
      piv.add(tt.group);

      const lMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.12, transparent: true, opacity: 0.45, depthWrite: false });
      const lMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.116, 0.68, 20), lMat);
      lMesh.position.y = 0.48;
      lMesh.renderOrder = 3;
      piv.add(lMesh);

      group.add(piv);
      tubes.push({ piv, lMat });
    });

    return { group, tubes };
  }

  function mountPhConcentrationLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="phc-shell"><div class="phc-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mode: "acid", // 'acid' | 'alkali'
      activeIdx: 0, // 0=0.1M, 1=0.01M, 2=0.001M
      probed: { acid: [false, false, false], alkali: [false, false, false] },
      indicated: { acid: [false, false, false], alkali: [false, false, false] },
      activeAnim: "none", // 'none' | 'probe' | 'indicator'
      animT: 0,
      livePh: 7.0,
      feedback: {
        kind: "info",
        title: "Eksperimen 6.3: Ukur pH Asid Hidroklorik (HCl) pada 3 Kepekatan<span class=\"bi-en\">Experiment 6.3: Measure pH of Hydrochloric Acid (HCl) at 3 Concentrations</span>",
        text: "Pilih kepekatan 0.1, 0.01, atau 0.001 mol dm⁻³ di atas, kemudian celup Prob Meter pH dan titiskan Penunjuk Semesta.<span class=\"bi-en\">Select a concentration of 0.1, 0.01, or 0.001 mol dm⁻³ above, then dip the pH Meter Probe and add drops of Universal Indicator.</span>"
      }
    };

    container.innerHTML = `
      <div class="phc-shell">
        <div class="phc-head">
          <div>
            <span class="phc-pill">Eksperimen Wajib 6.3 &amp; 6.4 • T4 Bab 6 • Simulasi 3D (SP 6.2.3) <em class="bi-en-inline">Compulsory Exp 6.3 &amp; 6.4 • F4 Ch 6 (LS 6.2.3)</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Hubungan Nilai pH dengan Kepekatan Ion H⁺ &amp; Ion OH⁻<span class="bi-en">Relationship Between pH Value and Concentration of H⁺ &amp; OH⁻ Ions</span></h3>
          </div>
          <div class="phc-cam-bar">
            <button type="button" class="phc-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="phc-cam-btn" data-cam="meter">📟 Zum Meter pH <em class="bi-en-inline">pH Meter</em></button>
            <button type="button" class="phc-cam-btn" data-cam="beakers">🧪 Zum Bikar &amp; Warna pH <em class="bi-en-inline">Beakers &amp; pH</em></button>
          </div>
        </div>

        <div class="phc-modes" id="phcModeBar"></div>
        <div class="phc-concs" id="phcConcBar"></div>

        <div class="phc-grid">
          <div class="phc-stage" id="phcStageWrap">
            <div class="phc-badge-left" id="phcLeftBadge"></div>
            <div class="phc-hud">
              <div style="font-size:0.62rem;color:#6ee7b7;font-weight:800;" id="phcHudK">METER pH / pH METER</div>
              <div id="phcHudV" style="font-family:'JetBrains Mono',monospace;font-size:1.02rem;font-weight:800;color:#f8fafc;">pH 7.00</div>
            </div>
            <div class="phc-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Celup Prob Meter pH &amp; titis Penunjuk Semesta bagi ketiga-tiga kepekatan <em class="bi-en-inline">Drag to orbit • Scroll/Pinch to zoom • Dip pH Probe &amp; add Universal Indicator for all 3 concentrations</em></div>
          </div>

          <div class="phc-panel">
            <div id="phcFeedbackSlot"></div>
            <div class="phc-card" id="phcActionCard"></div>
            <div class="phc-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula eksperimen semasa <em class="bi-en-inline">Reset current experiment</em></span>
              <button type="button" id="phcResetBtn" class="phc-btn phc-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="phcSummarySlot"></div>
      </div>
    `;

    const modeBar = container.querySelector("#phcModeBar");
    const concBar = container.querySelector("#phcConcBar");
    const stageWrap = container.querySelector("#phcStageWrap");
    const leftBadge = container.querySelector("#phcLeftBadge");
    const hudK = container.querySelector("#phcHudK");
    const hudV = container.querySelector("#phcHudV");
    const feedbackSlot = container.querySelector("#phcFeedbackSlot");
    const actionCard = container.querySelector("#phcActionCard");
    const summarySlot = container.querySelector("#phcSummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.021);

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
    controls.minDistance = 1.9;
    controls.maxDistance = 12.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.2, 8.8, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Tiga Bikar Utama (20 cm³ setiap satu: 0.1 M, 0.01 M, 0.001 M) di barisan hadapan
    const beakerXs = [-1.45, -0.20, 1.05];
    const beakers = [
      APP.createBeaker("0.1 M", "20 cm³", 0xe0f2fe),
      APP.createBeaker("0.01 M", "20 cm³", 0xe0f2fe),
      APP.createBeaker("0.001 M", "20 cm³", 0xe0f2fe)
    ];
    beakers.forEach((bk, idx) => {
      bk.group.scale.setScalar(1.06);
      bk.group.position.set(beakerXs[idx], 0.0, 0.35);
      bk.setLiquidState(0.66, new THREE.Color(0xe0f2fe), 0.44);
      scene.add(bk.group);
    });

    // 2. Rak 3 Tabung Uji Rujukan Penunjuk Semesta di belakang bikar
    const miniRack = createMiniTubeRack3D();
    miniRack.group.position.set(-0.20, 0.0, -0.95);
    scene.add(miniRack.group);

    // 3. Botol Penitis Penunjuk Semesta (Kiri, x = -2.55)
    const dropper = APP.createDropperBottle("Penunjuk / Ind.", "Semesta / Univ. pH", 0x16a34a);
    dropper.group.position.set(-2.55, 0.0, 0.35);
    scene.add(dropper.group);

    const droplet = APP.createDropletMesh(0x22c55e, 0.036);
    scene.add(droplet);

    // 4. Bikar Bilas Air Suling untuk membilas elektrod meter pH antara setiap kepekatan
    const rinseBeaker = APP.createBeaker("Bilas / Rinse", "Air / Water", 0xbae6fd);
    rinseBeaker.group.scale.setScalar(0.78);
    rinseBeaker.group.position.set(1.95, 0.0, -0.65);
    rinseBeaker.setLiquidState(0.68, new THREE.Color(0xbae6fd), 0.46);
    scene.add(rinseBeaker.group);

    // 5. Meter pH Digital Prosedural + Prob Elektrod (Kanan, x = 2.45)
    const phMeter = createDigitalPhMeter3D();
    phMeter.consoleGroup.position.set(2.45, 0.0, 0.25);
    phMeter.consoleGroup.rotation.y = -0.25;
    scene.add(phMeter.consoleGroup);

    const probeHomePos = new THREE.Vector3(1.95, 0.28, -0.65);
    phMeter.probeGroup.position.copy(probeHomePos);
    scene.add(phMeter.probeGroup);

    // Kabel fleksibel (line/cylinder) menyambung prob ke konsol meter pH
    const wireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 });
    let wireMesh = null;
    function updateProbeWire() {
      if (wireMesh) {
        scene.remove(wireMesh);
        wireMesh.geometry.dispose();
      }
      const pTop = phMeter.probeGroup.position.clone().add(new THREE.Vector3(0, 1.56, 0));
      const cPort = new THREE.Vector3(2.45, 0.65, -0.15);
      const mid = pTop.clone().lerp(cPort, 0.5).add(new THREE.Vector3(0, 0.45, -0.2));
      const curve = new THREE.QuadraticBezierCurve3(pTop, mid, cPort);
      wireMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.018, 8, false), wireMat);
      scene.add(wireMesh);
    }
    updateProbeWire();

    // 6. Papan Label 3D Berkontras Tinggi (APP.createLabelSign)
    const dropperSign = APP.createLabelSign("PENUNJUK / INDICATOR", "Uji Warna / pH Colour", {
      width: 1.24, height: 0.34, borderColor: "#22c55e"
    });
    dropperSign.mesh.position.set(-2.55, 0.20, 1.16);
    dropperSign.mesh.rotation.x = -0.36;
    scene.add(dropperSign.mesh);

    const beakerSigns = beakerXs.map((bx, idx) => {
      const lbl = ["0.1 M", "0.01 M", "0.001 M"][idx];
      const sign = APP.createLabelSign(`HCl ${lbl}`, "20 cm³ • Sedia / Ready", {
        width: 1.12, height: 0.34, borderColor: "#38bdf8"
      });
      sign.mesh.position.set(bx, 0.20, 1.18);
      sign.mesh.rotation.x = -0.36;
      scene.add(sign.mesh);
      return sign;
    });

    const rinseSign = APP.createLabelSign("BIKAR BILAS / RINSE", "Air Suling / Water (pH 7.0)", {
      width: 1.16, height: 0.32, borderColor: "#38bdf8"
    });
    rinseSign.mesh.position.set(1.95, 1.22, -1.24);
    scene.add(rinseSign.mesh);

    const meterSign = APP.createLabelSign("METER pH / pH METER", "Elektrod Kaca / Probe (25°C)", {
      width: 1.28, height: 0.34, borderColor: "#34d399"
    });
    meterSign.mesh.position.set(2.45, 0.20, 1.18);
    meterSign.mesh.rotation.x = -0.36;
    meterSign.mesh.rotation.y = -0.22;
    scene.add(meterSign.mesh);

    // 7. Tangan Makmal Bersarung Tangan Automatik (AutoLabHand)
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.70, side: "right" });
    autoHand.register(phMeter.probeGroup, {
      offset: [0.02, 1.48, 0.0],
      rot: [0.14, 0.12, -0.15],
      pose: "pinch",
      scale: 0.86,
      priority: 4,
      activeFn: () => probePath.active
    });
    autoHand.register(dropper.dropperGroup, {
      offset: [0.02, 0.44, 0.0],
      rot: [0.14, 0.12, -0.10],
      pose: "pinch",
      scale: 0.86,
      priority: 5,
      activeFn: () => state.activeAnim === "indicator"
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
      container.querySelectorAll(".phc-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }

    container.querySelectorAll(".phc-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE LOGIC ========================
    const clearColor = new THREE.Color(0xe0f2fe);
    const tmpCol = new THREE.Color();
    const probePath = {
      start: probeHomePos.clone(),
      end: probeHomePos.clone(),
      t: 1,
      active: false
    };

    function moveProbeTo(destVec) {
      if (phMeter.probeGroup.position.distanceTo(destVec) < 0.01) {
        phMeter.probeGroup.position.copy(destVec);
        probePath.active = false;
        probePath.t = 1;
        updateProbeWire();
        return;
      }
      probePath.start.copy(phMeter.probeGroup.position);
      probePath.end.copy(destVec);
      probePath.t = 0;
      probePath.active = true;
    }

    function getExp() {
      return EXPERIMENTS[state.mode];
    }

    function getSample() {
      return getExp().samples[state.activeIdx];
    }

    function syncSceneColors() {
      const exp = getExp();
      const indArr = state.indicated[state.mode];
      const probeArr = state.probed[state.mode];
      exp.samples.forEach((smp, i) => {
        if (indArr[i]) {
          beakers[i].setLiquidState(0.66, new THREE.Color(smp.colorHex), 0.72);
          miniRack.tubes[i].lMat.color.setHex(smp.colorHex);
          miniRack.tubes[i].lMat.opacity = 0.76;
        } else {
          beakers[i].setLiquidState(0.66, clearColor, 0.44);
          miniRack.tubes[i].lMat.color.copy(clearColor);
          miniRack.tubes[i].lMat.opacity = 0.45;
        }
        beakers[i].setHighlight(i === state.activeIdx);
        const hexCol = `#${smp.colorHex.toString(16).padStart(6, "0")}`;
        beakerSigns[i].setText(
          `${exp.reagent} ${smp.conc} M`,
          probeArr[i] ? `pH ${smp.ph.toFixed(1)}${indArr[i] ? " • " + smp.colorName.split(" ")[0] : ""}` : "20 cm³ • Sedia/Ready",
          probeArr[i] || indArr[i] ? hexCol : (i === state.activeIdx ? "#38bdf8" : "#64748b")
        );
      });
    }

    function selectMode(newMode) {
      if (state.activeAnim !== "none") return;
      state.mode = newMode;
      state.activeIdx = 0;
      state.livePh = 7.0;
      moveProbeTo(probeHomePos);
      phMeter.setReading(7.0, `${getExp().reagent} (BILAS/RINSE)`, "#34d399");
      syncSceneColors();
      const exp = getExp();
      state.feedback = {
        kind: "info",
        title: `${exp.code}: ${exp.title}<span class="bi-en">${exp.codeEn}: ${exp.titleEn}</span>`,
        text: `Uji 20 cm³ larutan ${exp.reagent} pada kepekatan 0.1, 0.01 dan 0.001 mol dm⁻³. Bilas elektrod meter pH dengan air suling antara setiap kepekatan untuk bacaan tepat.<span class="bi-en">Test 20 cm³ of ${exp.reagent} solution at concentrations of 0.1, 0.01 and 0.001 mol dm⁻³. Rinse the pH meter electrode with distilled water between each concentration for accurate readings.</span>`
      };
      renderUI();
    }

    function resetCurrentMode() {
      if (state.activeAnim !== "none") return;
      state.probed[state.mode] = [false, false, false];
      state.indicated[state.mode] = [false, false, false];
      selectMode(state.mode);
    }

    function selectConc(idx) {
      if (state.activeAnim !== "none") return;
      state.activeIdx = idx;
      const exp = getExp();
      const smp = getSample();
      syncSceneColors();
      if (state.probed[state.mode][idx]) {
        state.livePh = smp.ph;
        moveProbeTo(new THREE.Vector3(beakerXs[idx], 0.32, 0.35));
        phMeter.setReading(smp.ph, `${exp.reagent} ${smp.conc} M`, `#${smp.colorHex.toString(16).padStart(6, "0")}`);
      } else {
        state.livePh = 7.0;
        moveProbeTo(probeHomePos);
        phMeter.setReading(7.0, "BILAS / RINSE", "#34d399");
      }
      state.feedback = {
        kind: "info",
        title: `Bikar Dipilih: 20 cm³ ${exp.reagent} ${smp.concLabel}<span class="bi-en">Beaker Selected: 20 cm³ ${exp.reagent} ${smp.concLabel}</span>`,
        text: "Elektrod dibilas dengan air suling dahulu (pH 7.00). Jalankan Langkah 1 (celup Prob Meter pH) dan Langkah 2 (titis Penunjuk Semesta) untuk merekod nilai pH dan warna.<span class=\"bi-en\">The electrode is rinsed with distilled water first (pH 7.00). Perform Step 1 (dip pH Meter Probe) and Step 2 (add Universal Indicator) to record the pH value and colour.</span>"
      };
      renderUI();
    }

    function runProbeStep() {
      if (state.activeAnim !== "none") return;
      const exp = getExp();
      const smp = getSample();
      state.activeAnim = "probe";
      state.animT = 0.001;
      moveProbeTo(new THREE.Vector3(beakerXs[state.activeIdx], 0.32, 0.35));
      state.feedback = {
        kind: "warn",
        title: `Mengukur pH 20 cm³ ${exp.reagent} ${smp.concLabel}...<span class="bi-en">Measuring pH of 20 cm³ ${exp.reagent} ${smp.concLabel}...</span>`,
        text: "Prob elektrod Meter pH diangkat dari bikar bilas air suling dan dicelupkan ke dalam larutan. Perhatikan bacaan stabil pada skrin LCD digital!<span class=\"bi-en\">The pH Meter electrode probe is lifted from the distilled water rinse beaker and dipped into the solution. Observe the steady reading on the digital LCD screen!</span>"
      };
      renderUI();
    }

    function runIndicatorStep() {
      if (state.activeAnim !== "none") return;
      const exp = getExp();
      const smp = getSample();
      state.activeAnim = "indicator";
      state.animT = 0.001;
      moveProbeTo(probeHomePos);
      setCameraPreset("beakers");
      state.feedback = {
        kind: "info",
        title: `Menitiskan Penunjuk Semesta ke dalam 20 cm³ ${exp.reagent} ${smp.concLabel}...<span class="bi-en">Adding Universal Indicator into 20 cm³ ${exp.reagent} ${smp.concLabel}...</span>`,
        text: "Prob meter pH dikembalikan ke bikar bilas air suling sementara Penunjuk Semesta dititiskan ke dalam bikar dan tabung uji rujukan.<span class=\"bi-en\">The pH meter probe is returned to the distilled water rinse beaker while Universal Indicator is dropped into the beaker and reference test tube.</span>"
      };
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const exp = getExp();
      const smp = getSample();
      const busy = state.activeAnim !== "none";
      const isProbed = state.probed[state.mode][state.activeIdx];
      const isInd = state.indicated[state.mode][state.activeIdx];

      const acidDone = state.probed.acid.every(Boolean) && state.indicated.acid.every(Boolean);
      const alkDone = state.probed.alkali.every(Boolean) && state.indicated.alkali.every(Boolean);

      modeBar.innerHTML = `
        <button type="button" id="phcAcidBtn" class="phc-mode-btn ${state.mode === "acid" ? "active" : ""} ${acidDone ? "done" : ""}">
          🍋 Eksperimen 6.3: Asid Hidroklorik, HCl (pH 1–3) ${acidDone ? "✅" : ""}<span class="bi-en">Experiment 6.3: Hydrochloric Acid, HCl (pH 1–3)</span>
        </button>
        <button type="button" id="phcAlkBtn" class="phc-mode-btn ${state.mode === "alkali" ? "active" : ""} ${alkDone ? "done" : ""}">
          🧼 Eksperimen 6.4: Natrium Hidroksida, NaOH (pH 11–13) ${alkDone ? "✅" : ""}<span class="bi-en">Experiment 6.4: Sodium Hydroxide, NaOH (pH 11–13)</span>
        </button>
      `;
      modeBar.querySelector("#phcAcidBtn").addEventListener("click", () => selectMode("acid"));
      modeBar.querySelector("#phcAlkBtn").addEventListener("click", () => selectMode("alkali"));

      concBar.innerHTML = exp.samples.map((item, i) => {
        const done = state.probed[state.mode][i] && state.indicated[state.mode][i];
        return `
          <button type="button" class="phc-conc-btn ${state.activeIdx === i ? "active" : ""} ${done ? "done" : ""}" data-idx="${i}">
            <span>${exp.reagent} ${item.conc} M ${done ? "✅" : ""}</span>
            <span class="phc-conc-sub">${state.probed[state.mode][i] ? `pH ${item.ph.toFixed(1)}` : "Belum diuji / Not tested"}</span>
          </button>
        `;
      }).join("");
      concBar.querySelectorAll(".phc-conc-btn").forEach((b) => {
        b.addEventListener("click", () => selectConc(Number(b.dataset.idx)));
      });

      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${exp.code}: 20 cm³ ${exp.reagent} ${smp.concLabel} <em class="bi-en-inline">${exp.codeEn}</em></div>
        <div style="font-size:0.67rem;color:#7dd3fc;">[${exp.ionSym}] = ${smp.ionConc} • Isi padu dimalarkan: 20 cm³ <em class="bi-en-inline">Fixed vol: 20 cm³</em></div>
      `;

      feedbackSlot.innerHTML = `
        <div class="phc-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      const nextIdx = exp.samples.findIndex((_, i) => !(state.probed[state.mode][i] && state.indicated[state.mode][i]));

      actionCard.innerHTML = `
        <h4>Ujian Larutan: 20 cm³ ${exp.reagent} ${smp.concLabel}<span class="bi-en">Solution Test: 20 cm³ ${exp.reagent} ${smp.concLabel}</span></h4>
        <p>Formula: <code>${exp.formulaRule}</code> • <em>Isi padu larutan / Solution volume: 20 cm³</em></p>
        <div class="phc-btn-stack">
          <button type="button" id="phcProbeBtn" class="phc-btn ${isProbed ? "phc-btn-primary" : "phc-btn-blue"}" ${busy ? "disabled" : ""}>
            <span>${isProbed ? "✅" : "📟"} Langkah 1: Celup Prob Meter pH Digital (${isProbed ? `pH ${smp.ph.toFixed(1)}` : "Ukur pH"}) <em class="bi-en-inline">Step 1: Dip Digital pH Meter Probe (${isProbed ? `pH ${smp.ph.toFixed(1)}` : "Measure pH"})</em></span>
          </button>
          <button type="button" id="phcIndBtn" class="phc-btn ${isInd ? "phc-btn-primary" : "phc-btn-purple"}" ${busy || !isProbed ? "disabled" : ""}>
            <span>${isInd ? "✅" : "💧"} Langkah 2: Titis Penunjuk Semesta (${isInd ? `${smp.colorName} / ${smp.colorNameEn}` : "Uji Warna pH"}) <em class="bi-en-inline">Step 2: Add Universal Indicator (${isInd ? smp.colorNameEn : "pH Colour Test"})</em></span>
          </button>
          ${isProbed && isInd && nextIdx !== -1 ? `
            <button type="button" id="phcNextConcBtn" class="phc-btn phc-btn-blue">
              <span>➡️ Uji Kepekatan Seterusnya: ${exp.reagent} ${exp.samples[nextIdx].conc} M <em class="bi-en-inline">Test Next Concentration</em></span>
            </button>
          ` : ""}
        </div>
        <div class="phc-ph-scale" aria-label="Skala Penunjuk Semesta / Universal Indicator Scale">
          <div class="phc-ph-chip" style="background:#dc2626;">pH 1</div>
          <div class="phc-ph-chip" style="background:#f97316;">pH 2</div>
          <div class="phc-ph-chip" style="background:#fbbf24;color:#111827;">pH 3</div>
          <div class="phc-ph-chip" style="background:#16a34a;">pH 7</div>
          <div class="phc-ph-chip" style="background:#1d4ed8;">pH 11</div>
          <div class="phc-ph-chip" style="background:#7c3aed;">pH 12</div>
          <div class="phc-ph-chip" style="background:#581c87;">pH 13</div>
        </div>
      `;

      actionCard.querySelector("#phcProbeBtn").addEventListener("click", runProbeStep);
      actionCard.querySelector("#phcIndBtn").addEventListener("click", runIndicatorStep);
      const nc = actionCard.querySelector("#phcNextConcBtn");
      if (nc) nc.addEventListener("click", () => selectConc(nextIdx));

      // Jadual Keputusan & Inferens Langsung (Dwibahasa)
      const rows = exp.samples.map((item, i) => {
        const pOk = state.probed[state.mode][i];
        const cOk = state.indicated[state.mode][i];
        const hexStr = `#${item.colorHex.toString(16).padStart(6, "0")}`;
        return `
          <tr style="${pOk || cOk ? "" : "opacity:0.48;"}">
            <td><strong>${exp.reagent} ${item.concLabel}</strong><br/><span style="font-size:0.66rem;color:#94a3b8;">20 cm³</span></td>
            <td><code>${item.ionConc}</code></td>
            <td>${pOk ? `<strong style="color:#6ee7b7;font-size:0.86rem;">pH ${item.ph.toFixed(1)}</strong>` : "<em>Belum diukur / Not measured</em>"}</td>
            <td>${cOk ? `<span class="phc-swatch" style="background:${hexStr};"></span>${item.colorName}<span class="bi-en">${item.colorNameEn}</span>` : "<em>Belum dititis / Not added</em>"}</td>
            <td>${pOk ? `<code>${item.calc}</code>` : "<em>—</em>"}</td>
          </tr>
        `;
      }).join("");

      const completedAllThis = state.probed[state.mode].every(Boolean) && state.indicated[state.mode].every(Boolean);

      summarySlot.innerHTML = `
        <div class="phc-summary">
          <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Jadual Keputusan &amp; Inferens — ${exp.code} (${exp.reagentName}, 20 cm³)<span class="bi-en">Results &amp; Inference Table — ${exp.codeEn} (${exp.reagentNameEn}, 20 cm³)</span></strong>
          <table class="phc-table">
            <thead>
              <tr>
                <th>Kepekatan Larutan (20 cm³)<span class="bi-en">Solution Concentration</span></th>
                <th>Kepekatan Ion [${exp.ionSym}]<span class="bi-en">[${exp.ionSym}] Ion Concentration</span></th>
                <th>Bacaan Meter pH<span class="bi-en">pH Meter Reading</span></th>
                <th>Warna Penunjuk Semesta<span class="bi-en">Universal Indicator Colour</span></th>
                <th>Pengiraan Logaritma KSSM<span class="bi-en">KSSM Logarithmic Calculation</span></th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="phc-alert ${completedAllThis ? "success" : "info"}" style="margin-top:10px;">
            <strong>📌 Hubungan &amp; Inferens KSSM (SP 6.2.3) <em class="bi-en-inline">Relationship &amp; Inference (LS 6.2.3)</em>:</strong> ${exp.conclusionRule}
            <span class="bi-en">${exp.conclusionRuleEn}</span>
            <div style="margin-top:6px;">
              <strong>🧼 Langkah Berjaga-jaga Amali <em class="bi-en-inline">Practical Precaution</em>:</strong> Bilas elektrod meter pH dengan air suling antara setiap kepekatan (dan lap perlahan) bagi mengelakkan pencemaran silang serta memastikan bacaan pH tepat.
              <span class="bi-en">Rinse the pH meter electrode with distilled water between each concentration (and blot dry gently) to avoid cross-contamination and ensure accurate pH readings.</span>
            </div>
            ${completedAllThis ? `<div style="margin-top:6px;"><em>✅ Kesemua 3 kepekatan ${exp.reagent} telah lengkap direkod! Cuba tukar ke ${state.mode === "acid" ? "Eksperimen 6.4 (NaOH)" : "Eksperimen 6.3 (HCl)"} untuk membandingkan trend asid dan alkali.</em><span class="bi-en">All 3 concentrations of ${exp.reagent} have been completely recorded! Try switching to ${state.mode === "acid" ? "Experiment 6.4 (NaOH)" : "Experiment 6.3 (HCl)"} to compare acid and alkali trends.</span></div>` : ""}
          </div>
        </div>
      `;
    }

    container.querySelector("#phcResetBtn").addEventListener("click", resetCurrentMode);

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const exp = getExp();
      const smp = getSample();

      // Gerakan licin Prob Meter pH melalui laluan U-terbalik 3 fasa (angkat y=1.48 > bibir 1.15 -> mendatar -> turun) + kemas kini kabel
      if (probePath.active) {
        probePath.t = Math.min(1, probePath.t + dt * 1.45);
        const t = probePath.t;
        const clearY = 1.48;
        if (t < 0.30) {
          const k = t / 0.30;
          const s = k * k * (3 - 2 * k);
          phMeter.probeGroup.position.set(
            probePath.start.x,
            probePath.start.y + (clearY - probePath.start.y) * s,
            probePath.start.z
          );
        } else if (t < 0.70) {
          const k = (t - 0.30) / 0.40;
          const s = k * k * (3 - 2 * k);
          phMeter.probeGroup.position.set(
            probePath.start.x + (probePath.end.x - probePath.start.x) * s,
            clearY,
            probePath.start.z + (probePath.end.z - probePath.start.z) * s
          );
        } else {
          const k = (t - 0.70) / 0.30;
          const s = k * k * (3 - 2 * k);
          phMeter.probeGroup.position.set(
            probePath.end.x,
            clearY + (probePath.end.y - clearY) * s,
            probePath.end.z
          );
        }
        if (probePath.t >= 1) {
          phMeter.probeGroup.position.copy(probePath.end);
          probePath.active = false;
        }
        updateProbeWire();
      }

      // Animasi Langkah 1: Bacaan pH menstabil ke nilai tepat
      if (state.activeAnim === "probe") {
        state.animT = Math.min(1, state.animT + dt * 0.65);
        const k = 1 - Math.pow(1 - state.animT, 3);
        state.livePh = 7.0 + (smp.ph - 7.0) * k;
        const hexCol = `#${smp.colorHex.toString(16).padStart(6, "0")}`;
        phMeter.setReading(state.livePh, `${exp.reagent} ${smp.conc} M`, state.animT > 0.6 ? hexCol : "#34d399");
        if (state.animT >= 1) {
          state.activeAnim = "none";
          state.livePh = smp.ph;
          state.probed[state.mode][state.activeIdx] = true;
          phMeter.setReading(smp.ph, `${exp.reagent} ${smp.conc} M`, hexCol);
          syncSceneColors();
          state.feedback = {
            kind: "success",
            title: `Bacaan Meter pH Stabil: pH ${smp.ph.toFixed(1)} (20 cm³ ${exp.reagent} ${smp.concLabel})<span class="bi-en">Steady pH Meter Reading: pH ${smp.ph.toFixed(1)} (20 cm³ ${exp.reagent} ${smp.concLabel})</span>`,
            text: `Pengiraan: ${smp.calc}. Bilas elektrod meter pH dengan air suling antara setiap kepekatan. Sekarang klik Langkah 2 untuk menitiskan Penunjuk Semesta.<span class="bi-en">Calculation: ${smp.calc}. Rinse the pH meter electrode with distilled water between each concentration. Now click Step 2 to add Universal Indicator.</span>`
          };
          renderUI();
        }
      }

      // Animasi Langkah 2: Penitis Penunjuk Semesta (angkat menegak y=2.25, hujung 1.53 > bibir 1.15, kemudian gerak mendatar & titis)
      if (state.activeAnim === "indicator") {
        state.animT = Math.min(1, state.animT + dt * 0.52);
        const p = state.animT;
        const bx = beakerXs[state.activeIdx];
        const targetDx = bx - dropper.group.position.x;

        if (p < 0.16) {
          const liftK = p / 0.16;
          dropper.dropperGroup.position.set(0, 1.08 + liftK * (2.25 - 1.08), 0);
          droplet.visible = false;
        } else if (p < 0.34) {
          const slideK = (p - 0.16) / 0.18;
          dropper.dropperGroup.position.set(targetDx * slideK, 2.25, 0);
          droplet.visible = false;
        } else if (p < 0.72) {
          const k = (p - 0.34) / 0.38;
          dropper.dropperGroup.position.set(targetDx, 2.25, 0);
          droplet.visible = true;
          const dp = (k * 3) % 1;
          droplet.position.set(bx, 1.50 - dp * 1.00, 0.35);
          tmpCol.copy(clearColor).lerp(new THREE.Color(smp.colorHex), k);
          beakers[state.activeIdx].setLiquidState(0.66, tmpCol, 0.44 + k * 0.28);
          miniRack.tubes[state.activeIdx].lMat.color.copy(tmpCol);
          miniRack.tubes[state.activeIdx].lMat.opacity = 0.45 + k * 0.31;
        } else if (p < 0.88) {
          droplet.visible = false;
          const retSlide = (p - 0.72) / 0.16;
          dropper.dropperGroup.position.set(targetDx * (1 - retSlide), 2.25, 0);
        } else {
          droplet.visible = false;
          const retDrop = (p - 0.88) / 0.12;
          dropper.dropperGroup.position.set(0, 2.25 - retDrop * (2.25 - 1.08), 0);
          if (p >= 1) {
            dropper.dropperGroup.position.set(0, 1.08, 0);
            state.activeAnim = "none";
            state.indicated[state.mode][state.activeIdx] = true;
            syncSceneColors();
            state.feedback = {
              kind: "success",
              title: `Penunjuk Semesta: ${smp.colorName} (pH ${smp.ph.toFixed(1)})<span class="bi-en">Universal Indicator: ${smp.colorNameEn} (pH ${smp.ph.toFixed(1)})</span>`,
              text: `20 cm³ ${exp.reagent} ${smp.concLabel} memberikan warna ${smp.colorName.toLowerCase()} (pH ${smp.ph.toFixed(1)}). Data telah direkod ke dalam Jadual Keputusan di bawah.<span class="bi-en">20 cm³ of ${exp.reagent} ${smp.concLabel} gives a ${smp.colorNameEn.toLowerCase()} colour (pH ${smp.ph.toFixed(1)}). Data has been recorded in the Results Table below.</span>`
            };
            renderUI();
          }
        }
      }

      // Kemas kini HUD
      hudK.textContent = `METER pH / pH METER • ${exp.reagent} ${smp.conc} M`;
      hudV.textContent = `pH ${state.livePh.toFixed(2)}`;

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

    selectMode("acid");
    rafId = requestAnimationFrame(animate);

    function onResize() {
      const w = Math.max(280, stageWrap.clientWidth || 560);
      const h = Math.max(300, stageWrap.clientHeight || 465);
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

  global.KIMIA_PH_CONC_3D = {
    mountPhConcentrationLab3D
  };
})(window);
