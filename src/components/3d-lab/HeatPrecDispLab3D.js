/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T5 Bab 3 (SP 11.2.1 & 11.2.2)
   Menentukan Haba Pemendakan (AgCl) & Haba Penyesaran (Cu oleh Zn)
   Sifar geometri radas kaca baharu (guna semula PolystyreneCup,
   MeasuringCylinder & Thermometer daripada ApparatusLibrary).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.15, 2.68, 6.65], target: [0.15, 1.28, 0.0] },
    thermometer: { pos: [0.22, 2.12, 2.55], target: [0.18, 1.92, 0.0] },
    cup: { pos: [0.0, 2.52, 2.48], target: [0.0, 0.85, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("hpd3d-styles")) return;
    const s = document.createElement("style");
    s.id = "hpd3d-styles";
    s.textContent = `
      .hp3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .hp3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .hp3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(244,63,94,0.16); border: 1px solid rgba(251,113,133,0.45); color: #fecdd3; }
      .hp3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .hp3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .hp3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .hp3d-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .hp3d-mode-btn { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .hp3d-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .hp3d-grid { display: grid; grid-template-columns: minmax(0,1.32fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .hp3d-grid { grid-template-columns: 1fr; } }
      .hp3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .hp3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .hp3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(244,63,94,0.5); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; min-width: 145px; }
      .hp3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .hp3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .hp3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .hp3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .hp3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .hp3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.79rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .hp3d-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .hp3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .hp3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .hp3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .hp3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .hp3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .hp3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .hp3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .hp3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .hp3d-calc-step { background: rgba(30,41,59,0.85); border-left: 3px solid #38bdf8; border-radius: 7px; padding: 7px 10px; margin-top: 6px; font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: #e2e8f0; }
      .hp3d-diag { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
      .hp3d-diag-grid { display: grid; grid-template-columns: minmax(0,1.15fr) minmax(240px,1fr); gap: 14px; align-items: center; }
      @media (max-width:860px){ .hp3d-diag-grid { grid-template-columns: 1fr; } }
      .hp3d-diag canvas { width: 100%; height: 215px; display: block; border-radius: 10px; background: #070d1a; }
    `;
    document.head.appendChild(s);
  }

  function mountHeatPrecDispLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="hp3d-shell"><div class="hp3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      part: "prec", // 'prec' (Bahagian A: AgCl) | 'disp' (Bahagian B: Zn + CuSO4)
      step: 0, // 0=init, 1=sol1Recorded(28.0 C), 2=mixed+stirring->peak, 3=calc1..calc4
      calcRevealed: 0, // 0..4
      temp: 28.0,
      targetTemp: 28.0,
      stirring: false,
      rxProg: 0 // 0..1 (AgCl white ppt or Cu brown ppt + blue decolorization)
    };

    container.innerHTML = `
      <div class="hp3d-shell">
        <div class="hp3d-head">
          <div>
            <span class="hp3d-pill">Eksperimen Wajib T5 Bab 3 • 3D (SP 11.2.1 &amp; 11.2.2) <em class="bi-en-inline">Compulsory Exp F5 Ch 3</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Haba Pemendakan (AgCl) &amp; Haba Penyesaran (Zn + CuSO₄)<span class="bi-en">Heat of Precipitation (AgCl) &amp; Heat of Displacement (Zn + CuSO₄)</span></h3>
          </div>
          <div class="hp3d-cam-bar">
            <button type="button" class="hp3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="hp3d-cam-btn" data-cam="thermometer">🌡️ Zum Termometer <em class="bi-en-inline">Thermometer</em></button>
            <button type="button" class="hp3d-cam-btn" data-cam="cup">🥤 Zum Cawan Polistirena <em class="bi-en-inline">Polystyrene Cup</em></button>
          </div>
        </div>

        <div class="hp3d-modes">
          <button type="button" id="hp3PartPrec" class="hp3d-mode-btn active">⚪ Bahagian A: Haba Pemendakan AgCl (AgNO₃ + NaCl)<span class="bi-en">Part A: Heat of Precipitation of AgCl (AgNO₃ + NaCl)</span></button>
          <button type="button" id="hp3PartDisp" class="hp3d-mode-btn">🟤 Bahagian B: Haba Penyesaran Kuprum (Zn + CuSO₄)<span class="bi-en">Part B: Heat of Displacement of Copper (Zn + CuSO₄)</span></button>
        </div>

        <div class="hp3d-grid">
          <div class="hp3d-stage" id="hp3StageWrap">
            <div class="hp3d-hud">
              <div style="font-size:0.63rem;color:#fda4af;font-weight:800;">🌡️ BACAAN TERMOMETER <em class="bi-en-inline">THERMOMETER</em></div>
              <div id="hp3TempVal" style="font-family:'JetBrains Mono',monospace;font-size:1.12rem;font-weight:800;color:#f8fafc;">28.0 °C</div>
              <div id="hp3DeltaVal" style="font-size:0.72rem;color:#6ee7b7;font-weight:700;">T_awal / T_init = 28.0 °C</div>
            </div>
            <div class="hp3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Perhati mendakan putih AgCl atau enapan perang Cu dalam cawan polistirena <em class="bi-en-inline">Drag to orbit • Scroll/Pinch to zoom • Observe white AgCl precipitate or brown Cu deposit in the cup</em></div>
          </div>

          <div class="hp3d-panel">
            <div id="hp3FeedbackSlot"></div>
            <div class="hp3d-card" id="hp3ActionCard"></div>
            <div class="hp3d-card" style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.78rem;color:#cbd5e1;">Ulang semula bahagian eksperimen semasa<span class="bi-en">Repeat current experiment part</span></span>
              <button type="button" id="hp3ResetBtn" class="hp3d-btn hp3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="hp3DiagSlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#hp3StageWrap");
    const tempVal = container.querySelector("#hp3TempVal");
    const deltaVal = container.querySelector("#hp3DeltaVal");
    const feedbackSlot = container.querySelector("#hp3FeedbackSlot");
    const actionCard = container.querySelector("#hp3ActionCard");
    const diagSlot = container.querySelector("#hp3DiagSlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.026);

    const w0 = Math.max(300, stageWrap.clientWidth || 560), h0 = Math.max(320, stageWrap.clientHeight || 465);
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

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyL = new THREE.DirectionalLight(0xffffff, 1.35);
    keyL.position.set(4.5, 8.5, 5.5);
    keyL.castShadow = true;
    scene.add(keyL);
    scene.add(APP.createLabBench());

    // 1. Cawan Polistirena Berpenutup (tengah meja)
    const cup = APP.createPolystyreneCup();
    cup.group.position.set(0.0, 0.0, 0.0);
    cup.setLiquidVolume(0);
    scene.add(cup.group);

    // Lapisan cecair berwarna (biru CuSO₄ -> tidak berwarna) + Mendakan 3D (Putih AgCl / Perang Cu) di dalam cawan
    const customLiqMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.14, transparent: true, opacity: 0.0, depthWrite: false });
    const customLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.46, 0.72, 28), customLiqMat);
    customLiq.position.set(0, 0.48, 0);
    customLiq.renderOrder = 3;
    scene.add(customLiq);

    const pptMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88, transparent: true, opacity: 0.0 });
    const pptDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.44, 0.16, 26), pptMat);
    pptDisk.position.set(0, 0.18, 0);
    pptDisk.visible = false;
    scene.add(pptDisk);

    // 2. Dua Silinder Penyukat daripada ApparatusLibrary (dijarakkan daripada penutup terbuka cawan di x = 1.42)
    const cylLeft = APP.createMeasuringCylinder(50, "AgNO₃ / CuSO₄", "0.5 / 0.1 M", 0xbae6fd);
    cylLeft.group.position.set(-2.25, 0.0, 0.15);
    cylLeft.setFillFraction(0.55);
    scene.add(cylLeft.group);

    const cylRight = APP.createMeasuringCylinder(50, "NaCl 0.5 M", "25.0 cm³", 0xe0f2fe);
    cylRight.group.position.set(2.65, 0.0, 0.15);
    cylRight.setFillFraction(0.55);
    scene.add(cylRight.group);

    // Piring serbuk Zink 0.5 g (untuk Bahagian B)
    const znDish = new THREE.Group();
    znDish.position.set(2.65, 0.05, 0.15);
    const znPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.32, 0.08, 24), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 }));
    znDish.add(znPlate);
    const znHeap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 18), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.55, metalness: 0.75 }));
    znHeap.position.y = 0.11; znDish.add(znHeap);
    znDish.visible = false;
    scene.add(znDish);

    // 3. Termometer daripada ApparatusLibrary (diskalakan supaya julat 28–34 °C jelas di atas penutup cawan)
    const thermo = APP.createThermometer();
    thermo.group.scale.set(1.08, 1.52, 1.08);
    thermo.group.position.set(-1.12, 0.15, 0.18);
    thermo.setTemperature(28.0);
    scene.add(thermo.group);

    // 4. Papan Label 3D Berkontras Tinggi
    const lblCup = APP.createLabelSign("Cawan / Cup", "Kalorimeter / Calorimeter", { width: 1.62, height: 0.42, borderColor: "#f43f5e" });
    lblCup.mesh.position.set(0.0, 0.22, 1.06);
    lblCup.mesh.rotation.x = -0.40;
    scene.add(lblCup.mesh);

    const lblLeft = APP.createLabelSign("AgNO₃ 0.5 M", "25.0 cm³", { width: 1.38, height: 0.40, borderColor: "#38bdf8" });
    lblLeft.mesh.position.set(-2.25, 2.86, 0.15);
    scene.add(lblLeft.mesh);

    const lblRight = APP.createLabelSign("NaCl 0.5 M", "25.0 cm³", { width: 1.44, height: 0.40, borderColor: "#f59e0b" });
    lblRight.mesh.position.set(2.65, 2.86, 0.15);
    scene.add(lblRight.mesh);

    const lblTemp = APP.createLabelSign("Termometer / Thermometer", "T = 28.0 °C", { width: 1.38, height: 0.40, borderColor: "#fb7185" });
    lblTemp.mesh.position.set(1.05, 2.38, 0.0);
    scene.add(lblTemp.mesh);

    // 5. Tangan Makmal Bersarung Tangan 3D
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(thermo.group, {
      offset: [0.06, 2.05, 0.05],
      rot: [0.10, 0.14, -0.08],
      pose: "pinch",
      priority: 2,
      activeFn: () => state.stirring && Math.abs(state.temp - state.targetTemp) > 0.05
    });

    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".hp3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".hp3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="hp3d-alert ${type}">${html}</div>` : "";
    }

    function drawEnergyDiagram(canvas, isPrec) {
      const ctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#070d1a";
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "#e2e8f0"; ctx.font = "800 11.5px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(isPrec ? "Aras Tenaga / Energy Level — Pemendakan / Precipitation AgCl" : "Aras Tenaga / Energy Level — Penyesaran / Displacement Cu", 14, 22);

      // Paksi tenaga menegak
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(46, 195); ctx.lineTo(46, 44); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(41, 52); ctx.lineTo(46, 42); ctx.lineTo(51, 52); ctx.stroke();
      ctx.save(); ctx.translate(22, 130); ctx.rotate(-Math.PI / 2); ctx.fillStyle = "#94a3b8"; ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif"; ctx.fillText("Tenaga / Energy", 0, 0); ctx.restore();

      // Garis bahan tindak balas (atas)
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(78, 76); ctx.lineTo(240, 76); ctx.stroke();
      ctx.fillStyle = "#bae6fd"; ctx.font = "800 13px 'JetBrains Mono', monospace";
      ctx.fillText(isPrec ? "Ag⁺(ak) + Cl⁻(ak)" : "Zn(p) + Cu²⁺(ak)", 86, 66);

      // Anak panah ΔH ke bawah (Eksotermik)
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(222, 78); ctx.lineTo(222, 160); ctx.stroke();
      ctx.fillStyle = "#f43f5e";
      ctx.beginPath(); ctx.moveTo(215, 152); ctx.lineTo(222, 166); ctx.lineTo(229, 152); ctx.fill();
      ctx.fillStyle = "#fda4af"; ctx.font = "800 13px 'JetBrains Mono', monospace";
      ctx.fillText(isPrec ? "ΔH = −65.5 kJ mol⁻¹" : "ΔH = −218.4 kJ mol⁻¹", 238, 122);

      // Garis hasil tindak balas (bawah)
      ctx.strokeStyle = "#34d399"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(215, 168); ctx.lineTo(395, 168); ctx.stroke();
      ctx.fillStyle = "#a7f3d0"; ctx.font = "800 13px 'JetBrains Mono', monospace";
      ctx.fillText(isPrec ? "AgCl(p)" : "Zn²⁺(ak) + Cu(p)", 230, 190);
    }

    function renderUI() {
      const isPrec = state.part === "prec";
      container.querySelector("#hp3PartPrec").classList.toggle("active", isPrec);
      container.querySelector("#hp3PartDisp").classList.toggle("active", !isPrec);
      cylRight.group.visible = isPrec;
      znDish.visible = !isPrec;
      lblLeft.setText(isPrec ? "AgNO₃ 0.5 M" : "CuSO₄ 0.1 M", isPrec ? "25.0 cm³" : "50.0 cm³", "#38bdf8");
      lblRight.setText(isPrec ? "NaCl 0.5 M" : "Serbuk Zn / Zn Powder", isPrec ? "25.0 cm³" : "0.5 g (Berlebihan / Excess)", "#f59e0b");
      lblRight.mesh.position.y = isPrec ? 2.86 : 0.88;

      const calcSteps = isPrec
        ? [
            '1. Perubahan suhu / <em>Temperature change</em>, θ = 31.9 − 28.0 = 3.9 °C',
            '2. Haba dibebaskan / <em>Heat released</em>, Q = mcθ = 50 g × 4.2 J g⁻¹ °C⁻¹ × 3.9 °C = 819 J = 0.819 kJ',
            '3. Bilangan mol / <em>Moles of</em> AgCl, n = MV/1000 = (0.5 × 25)/1000 = 0.0125 mol',
            '4. Haba pemendakan / <em>Heat of precipitation</em>, ΔH = −0.819 / 0.0125 = −65.5 kJ mol⁻¹'
          ]
        : [
            '1. Perubahan suhu / <em>Temperature change</em>, θ = 33.2 − 28.0 = 5.2 °C',
            '2. Haba dibebaskan / <em>Heat released</em>, Q = mcθ = 50 g × 4.2 J g⁻¹ °C⁻¹ × 5.2 °C = 1092 J = 1.092 kJ',
            '3. Bilangan mol / <em>Moles of</em> Cu, n = MV/1000 = (0.1 × 50)/1000 = 0.005 mol',
            '4. Haba penyesaran / <em>Heat of displacement</em>, ΔH = −1.092 / 0.005 = −218.4 kJ mol⁻¹'
          ];

      const calcHtml = calcSteps.slice(0, state.calcRevealed).map((t) => `<div class="hp3d-calc-step">${t}</div>`).join("");

      if (isPrec) {
        actionCard.innerHTML = `
          <h4>Bahagian A: Haba Pemendakan Argentum Klorida (AgCl — Akt 3B)<span class="bi-en">Part A: Heat of Precipitation of Silver Chloride (AgCl — Act 3B)</span></h4>
          <p>Sukat 25.0 cm³ AgNO₃ 0.5 M &amp; 25.0 cm³ NaCl 0.5 M (T₁ = T₂ = 28.0 °C), campurkan dengan pantas, kacau &amp; kira ΔH.<span class="bi-en">Measure 25.0 cm³ of 0.5 M AgNO₃ &amp; 25.0 cm³ of 0.5 M NaCl (T₁ = T₂ = 28.0 °C), mix quickly, stir &amp; calculate ΔH.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="hp3S1" class="hp3d-btn hp3d-btn-primary" ${state.step !== 0 ? "disabled" : ""}>🌡️ Langkah 1: Tuang 25.0 cm³ AgNO₃ 0.5 M &amp; Rekod T₁, T₂ (28.0 °C) <em class="bi-en-inline">Pour AgNO₃ &amp; Record Initial Temp</em></button>
            <button type="button" id="hp3S2" class="hp3d-btn hp3d-btn-amber" ${state.step !== 1 ? "disabled" : ""}>⚪ Langkah 2: Tuang 25.0 cm³ NaCl Pantas, Tutup &amp; Kacau (31.9 °C) <em class="bi-en-inline">Pour NaCl Quickly, Lid &amp; Stir</em></button>
            <button type="button" id="hp3S3" class="hp3d-btn hp3d-btn-blue" ${state.step < 2 || state.calcRevealed >= 4 ? "disabled" : ""}>🧮 Langkah 3: Semak Pengiraan (${state.calcRevealed}/4) &amp; Rajah Aras Tenaga <em class="bi-en-inline">Check Calculation &amp; Energy Diagram</em></button>
          </div>
          ${calcHtml}
        `;
      } else {
        actionCard.innerHTML = `
          <h4>Bahagian B: Haba Penyesaran Kuprum oleh Zink (Zn + CuSO₄ — Akt 3C)<span class="bi-en">Part B: Heat of Displacement of Copper by Zinc (Zn + CuSO₄ — Act 3C)</span></h4>
          <p>Sukat 50.0 cm³ larutan biru CuSO₄ 0.1 M (n = 0.005 mol, T₁ = 28.0 °C), tambah 0.5 g serbuk zink berlebihan, kacau dengan termometer &amp; kira ΔH.<span class="bi-en">Measure 50.0 cm³ of 0.1 M blue CuSO₄ solution (n = 0.005 mol, T₁ = 28.0 °C), add 0.5 g excess zinc powder, stir with thermometer &amp; calculate ΔH.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="hp3S1" class="hp3d-btn hp3d-btn-primary" ${state.step !== 0 ? "disabled" : ""}>🌡️ Langkah 1: Tuang 50.0 cm³ CuSO₄ Biru &amp; Rekod Suhu Awal (28.0 °C) <em class="bi-en-inline">Pour Blue CuSO₄ &amp; Record Initial Temp</em></button>
            <button type="button" id="hp3S2" class="hp3d-btn hp3d-btn-amber" ${state.step !== 1 ? "disabled" : ""}>🟤 Langkah 2: Tambah 0.5 g Serbuk Zn, Tutup &amp; Kacau (33.2 °C) <em class="bi-en-inline">Add Zn Powder, Lid &amp; Stir</em></button>
            <button type="button" id="hp3S3" class="hp3d-btn hp3d-btn-blue" ${state.step < 2 || state.calcRevealed >= 4 ? "disabled" : ""}>🧮 Langkah 3: Semak Pengiraan (${state.calcRevealed}/4) &amp; Rajah Aras Tenaga <em class="bi-en-inline">Check Calculation &amp; Energy Diagram</em></button>
          </div>
          ${calcHtml}
        `;
      }

      actionCard.querySelector("#hp3S1").addEventListener("click", () => {
        state.step = 1;
        cylLeft.setFillFraction(0.0);
        cup.setLiquidVolume(0);
        customLiq.scale.set(1, isPrec ? 0.55 : 1.0, 1);
        customLiq.position.y = isPrec ? 0.30 : 0.48;
        customLiqMat.color.setHex(isPrec ? 0xe0f2fe : 0x2563eb);
        customLiqMat.opacity = isPrec ? 0.52 : 0.72;
        autoHand.pulse(cylLeft.group, 1.15, { offset: [0.22, 1.35, 0.08], rot: [0.08, 0.14, -0.06], pose: "grip" });
        setCameraPreset("cup");
        setFeedback("info", isPrec
          ? '🌡️ 25.0 cm³ AgNO₃ 0.5 M dituang ke dalam cawan polistirena. Suhu awal direkodkan: <strong>T₁ = 28.0 °C, T₂ = 28.0 °C (Purata = 28.0 °C)</strong>.<span class="bi-en">25.0 cm³ of 0.5 M AgNO₃ poured into the polystyrene cup. Initial temperatures recorded: <strong>T₁ = 28.0 °C, T₂ = 28.0 °C (Average = 28.0 °C)</strong>.</span>'
          : '🌡️ 50.0 cm³ larutan biru CuSO₄ 0.1 M (0.005 mol) dituang ke dalam cawan polistirena. Suhu awal direkodkan: <strong>28.0 °C</strong>.<span class="bi-en">50.0 cm³ of 0.1 M blue CuSO₄ solution (0.005 mol) poured into the polystyrene cup. Initial temperature recorded: <strong>28.0 °C</strong>.</span>');
        renderUI();
      });

      actionCard.querySelector("#hp3S2").addEventListener("click", () => {
        state.step = 2;
        state.stirring = true;
        cup.setLidClosed(true);
        customLiq.scale.set(1, 1.0, 1);
        customLiq.position.y = 0.48;
        if (isPrec) {
          cylRight.setFillFraction(0.0);
          pptMat.color.setHex(0xf8fafc); // Mendakan putih AgCl
          state.targetTemp = 31.9;
          deltaVal.textContent = "T_maks / T_max = 31.9 °C (+3.9 °C)";
          autoHand.pulse(cylRight.group, 0.65, { offset: [0.22, 1.35, 0.08], rot: [0.08, 0.14, -0.06], pose: "grip" });
          setFeedback("success", '⚪ <strong>Mendakan putih AgCl terbentuk serta-merta!</strong> Suhu meningkat daripada 28.0 °C kepada <strong>31.9 °C</strong> (+3.9 °C). Klik Langkah 3 untuk pengiraan ΔH.<span class="bi-en"><strong>White precipitate of AgCl formed immediately!</strong> Temperature rose from 28.0 °C to <strong>31.9 °C</strong> (+3.9 °C). Click Step 3 for ΔH calculation.</span>');
        } else {
          znHeap.visible = false;
          pptMat.color.setHex(0xb45309); // Enapan perang Cu
          state.targetTemp = 33.2;
          deltaVal.textContent = "T_maks / T_max = 33.2 °C (+5.2 °C)";
          autoHand.pulse(znDish, 0.65, { offset: [0.16, 0.25, 0.08], rot: [0.10, 0.14, -0.08], pose: "pinch" });
          setFeedback("success", '🟤 <strong>Larutan biru menyahwarna &amp; enapan perang kuprum (Cu) mendap di dasar!</strong> Suhu meningkat kepada <strong>33.2 °C</strong> (+5.2 °C). Klik Langkah 3 untuk pengiraan ΔH.<span class="bi-en"><strong>Blue solution decolourises &amp; brown copper (Cu) solid deposits at the bottom!</strong> Temperature rose to <strong>33.2 °C</strong> (+5.2 °C). Click Step 3 for ΔH calculation.</span>');
        }
        pptDisk.visible = true;
        setCameraPreset("thermometer");
        renderUI();
      });

      actionCard.querySelector("#hp3S3").addEventListener("click", () => {
        state.calcRevealed = Math.min(4, state.calcRevealed + 1);
        renderUI();
      });

      if (state.calcRevealed >= 4) {
        diagSlot.innerHTML = `
          <div class="hp3d-diag">
            <div class="hp3d-diag-grid">
              <canvas id="hp3DiagCanvas" width="440" height="215"></canvas>
              <div>
                <h4 style="margin:0 0 6px 0;color:#6ee7b7;font-size:0.92rem;">✅ Persamaan Termokimia &amp; Kesimpulan SPM<span class="bi-en">Thermochemical Equation &amp; SPM Conclusion</span></h4>
                <div class="hp3d-calc-step">${isPrec ? "Ag⁺(ak) + Cl⁻(ak) → AgCl(p)   ΔH = −65.5 kJ mol⁻¹" : "Zn(p) + Cu²⁺(ak) → Zn²⁺(ak) + Cu(p)   ΔH = −218.4 kJ mol⁻¹"}</div>
                <p style="margin:8px 0 0 0;font-size:0.78rem;color:#cbd5e1;">${isPrec
                  ? 'Tindak balas pemendakan AgCl ialah <strong>eksotermik</strong>: 65.5 kJ tenaga haba dibebaskan apabila <strong>1 mol</strong> mendakan AgCl terbentuk daripada ion-ionnya.<span class="bi-en">The precipitation reaction of AgCl is <strong>exothermic</strong>: 65.5 kJ of heat energy is released when <strong>1 mol</strong> of AgCl precipitate is formed from its ions.</span>'
                  : 'Tindak balas penyesaran kuprum oleh zink ialah <strong>eksotermik</strong>: 218.4 kJ haba dibebaskan apabila <strong>1 mol</strong> logam kuprum disesarkan daripada larutan garamnya oleh zink berlebihan.<span class="bi-en">The displacement reaction of copper by zinc is <strong>exothermic</strong>: 218.4 kJ of heat is released when <strong>1 mol</strong> of copper metal is displaced from its salt solution by excess zinc.</span>'}</p>
              </div>
            </div>
          </div>
        `;
        drawEnergyDiagram(diagSlot.querySelector("#hp3DiagCanvas"), isPrec);
      } else {
        diagSlot.innerHTML = "";
      }
    }

    function resetPart() {
      state.step = 0; state.calcRevealed = 0; state.temp = 28.0; state.targetTemp = 28.0;
      state.stirring = false; state.rxProg = 0;
      cup.setLiquidVolume(0); cup.setLidClosed(false); cup.setWarmTint(0);
      customLiqMat.opacity = 0; pptDisk.visible = false; pptMat.opacity = 0;
      cylLeft.setFillFraction(0.55); cylRight.setFillFraction(0.55); znHeap.visible = true;
      thermo.setTemperature(28.0);
      lblTemp.setText("Termometer / Thermometer", "T = 28.0 °C", "#fb7185");
      tempVal.textContent = "28.0 °C";
      deltaVal.textContent = "T_awal / T_init = 28.0 °C";
      setCameraPreset("overview");
      setFeedback("info", '🌡️ Mulakan <strong>Langkah 1</strong> untuk menyukat larutan &amp; merekod suhu awal 28.0 °C.<span class="bi-en">Start <strong>Step 1</strong> to measure the solution &amp; record the initial temperature of 28.0 °C.</span>');
      renderUI();
    }

    container.querySelector("#hp3PartPrec").addEventListener("click", () => { state.part = "prec"; resetPart(); });
    container.querySelector("#hp3PartDisp").addEventListener("click", () => { state.part = "disp"; resetPart(); });
    container.querySelector("#hp3ResetBtn").addEventListener("click", resetPart);

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;
    const COL_CLEAR = new THREE.Color(0xe0f2fe);
    const THERMO_IN = new THREE.Vector3(0.0, 0.34, 0.0);
    const THERMO_SIDE = new THREE.Vector3(-1.12, 0.15, 0.18);

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min(0.25, (now - lastTs) / 1000));
      lastTs = now; elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      cup.updateLid(dt);
      const tTarget = state.step >= 1 ? THERMO_IN : THERMO_SIDE;
      thermo.group.position.lerp(tTarget, Math.min(1, dt * 6));
      if (state.stirring && Math.abs(state.temp - state.targetTemp) > 0.05) {
        thermo.group.position.x = Math.sin(elapsed * 8) * 0.03;
      }

      if (state.step >= 2) {
        state.rxProg = Math.min(1, state.rxProg + dt * 0.85);
        state.temp += (state.targetTemp - state.temp) * Math.min(1, dt * 3.5);
        if (Math.abs(state.targetTemp - state.temp) < 0.03) state.temp = state.targetTemp;
        thermo.setTemperature(state.temp);
        tempVal.textContent = `${state.temp.toFixed(1)} °C`;
        lblTemp.setText(Math.abs(state.targetTemp - state.temp) < 0.08 ? "Suhu Puncak / Peak!" : "Memanas / Heating...", `T = ${state.temp.toFixed(1)} °C`, "#fb7185");
        pptMat.opacity = state.rxProg * 0.96;
        cup.setWarmTint(state.rxProg * 0.7);
        if (state.part === "disp") {
          customLiqMat.color.lerp(COL_CLEAR, Math.min(1, dt * 2.5));
          customLiqMat.opacity += (0.38 - customLiqMat.opacity) * Math.min(1, dt * 2.5);
        }
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520), h = Math.max(300, stageWrap.clientHeight || 465);
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    resetPart();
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

  global.KIMIA_HEAT_PREC_DISP_3D = { mountHeatPrecDispLab3D };
})(window);
