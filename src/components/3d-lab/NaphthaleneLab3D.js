/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T4 Bab 2 (SP 2.1.3)
   Menentukan Takat Lebur & Takat Beku Naftalena, C₁₀H₈ (80.0 °C)
   2 Mod: Bahagian A (Pemanasan dalam Kukus Air) & Bahagian B (Penyejukan dalam Kelalang Kon).
   Sifar geometri radas kaca baharu (guna semula ApparatusLibrary).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.35, 3.35, 6.45], target: [0.0, 2.35, 0.0] },
    thermometer: { pos: [0.18, 4.22, 2.15], target: [0.0, 4.15, 0.0] },
    naphthalene: { pos: [0.15, 2.88, 2.35], target: [0.0, 2.78, 0.0] }
  };

  // Jadual suhu realistik setiap 30 saat (plateau tepat pada 80.0 °C selama 3 sela!)
  const HEAT_DATA = [
    { t: 0, T: 60.0, phase: "Pepejal / Solid" },
    { t: 30, T: 66.5, phase: "Pepejal / Solid" },
    { t: 60, T: 73.5, phase: "Pepejal / Solid" },
    { t: 90, T: 80.0, phase: "Pepejal + Cecair (Melebur) / Solid + Liquid (Melting)" },
    { t: 120, T: 80.0, phase: "Pepejal + Cecair (Melebur) / Solid + Liquid (Melting)" },
    { t: 150, T: 80.0, phase: "Pepejal + Cecair (Melebur) / Solid + Liquid (Melting)" },
    { t: 180, T: 80.0, phase: "Pepejal + Cecair (Selesai) / Solid + Liquid (Complete)" },
    { t: 210, T: 85.0, phase: "Cecair / Liquid" },
    { t: 240, T: 90.0, phase: "Cecair / Liquid" }
  ];

  const COOL_DATA = [
    { t: 0, T: 90.0, phase: "Cecair / Liquid" },
    { t: 30, T: 85.0, phase: "Cecair / Liquid" },
    { t: 60, T: 80.0, phase: "Cecair + Pepejal (Membeku) / Liquid + Solid (Freezing)" },
    { t: 90, T: 80.0, phase: "Cecair + Pepejal (Membeku) / Liquid + Solid (Freezing)" },
    { t: 120, T: 80.0, phase: "Cecair + Pepejal (Membeku) / Liquid + Solid (Freezing)" },
    { t: 150, T: 80.0, phase: "Cecair + Pepejal (Selesai) / Liquid + Solid (Complete)" },
    { t: 180, T: 74.0, phase: "Pepejal / Solid" },
    { t: 210, T: 69.0, phase: "Pepejal / Solid" },
    { t: 240, T: 64.5, phase: "Pepejal / Solid" },
    { t: 270, T: 60.0, phase: "Pepejal / Solid" }
  ];

  function injectStyles() {
    if (document.getElementById("naph3d-styles")) return;
    const s = document.createElement("style");
    s.id = "naph3d-styles";
    s.textContent = `
      .n3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .n3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .n3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(56,189,248,0.16); border: 1px solid rgba(56,189,248,0.45); color: #bae6fd; }
      .n3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .n3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .n3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .n3d-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .n3d-mode-btn { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .n3d-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .n3d-grid { display: grid; grid-template-columns: minmax(0,1.3fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .n3d-grid { grid-template-columns: 1fr; } }
      .n3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .n3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .n3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(244,63,94,0.45); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .n3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .n3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .n3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .n3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .n3d-card p { margin: 0; font-size: 0.79rem; color: #cbd5e1; line-height: 1.46; }
      .n3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.8rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .n3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .n3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .n3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .n3d-btn-rose { background: linear-gradient(135deg,#e11d48,#f43f5e); color: #fff; }
      .n3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .n3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .n3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .n3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .n3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .n3d-graph-card { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(56,189,248,0.38); border-radius: 14px; padding: 14px; }
      .n3d-graph-card canvas { width: 100%; height: 225px; display: block; border-radius: 10px; background: #070d1a; }
    `;
    document.head.appendChild(s);
  }

  function mountNaphthaleneLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="n3d-shell"><div class="n3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mode: "heat", // 'heat' | 'cool'
      waterBathPlaced: false,
      running: false,
      heatIdx: 0, // 0..HEAT_DATA.length-1
      coolIdx: 0,
      heatRecorded: [],
      coolRecorded: [],
      currentTemp: 60.0,
      currentSec: 0,
      meltFrac: 0 // 0=pepejal putih, 1=cecair jernih
    };

    container.innerHTML = `
      <div class="n3d-shell">
        <div class="n3d-head">
          <div>
            <span class="n3d-pill">Eksperimen Wajib T4 Bab 2 • 3D (SP 2.1.3) <em class="bi-en-inline">Compulsory Experiment F4 Ch. 2 • 3D (LS 2.1.3)</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Takat Lebur &amp; Takat Beku Naftalena, C₁₀H₈ (80.0 °C)<span class="bi-en">Melting Point &amp; Freezing Point of Naphthalene, C₁₀H₈ (80.0 °C)</span></h3>
          </div>
          <div class="n3d-cam-bar">
            <button type="button" class="n3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="n3d-cam-btn" data-cam="thermometer">🌡️ Zum Termometer <em class="bi-en-inline">Zoom Thermometer</em></button>
            <button type="button" class="n3d-cam-btn" data-cam="naphthalene">🧪 Zum Keadaan Naftalena <em class="bi-en-inline">Zoom Naphthalene State</em></button>
          </div>
        </div>

        <div class="n3d-modes">
          <button type="button" id="n3ModeHeat" class="n3d-mode-btn active">🔥 Bahagian A: Pemanasan Naftalena (Takat Lebur ~80.0 °C)<span class="bi-en">Part A: Heating of Naphthalene (Melting Point ~80.0 °C)</span></button>
          <button type="button" id="n3ModeCool" class="n3d-mode-btn">❄️ Bahagian B: Penyejukan Naftalena (Takat Beku ~80.0 °C)<span class="bi-en">Part B: Cooling of Naphthalene (Freezing Point ~80.0 °C)</span></button>
        </div>

        <div class="n3d-grid">
          <div class="n3d-stage" id="n3StageWrap">
            <div class="n3d-hud">
              <div style="font-size:0.63rem;color:#fda4af;font-weight:800;">SUHU • MASA • KEADAAN <em class="bi-en-inline">TEMP • TIME • STATE</em></div>
              <div id="n3HudVal" style="font-family:'JetBrains Mono',monospace;font-size:0.96rem;font-weight:800;color:#f8fafc;">60.0 °C • 0 s</div>
              <div id="n3PhaseVal" style="font-size:0.72rem;color:#7dd3fc;font-weight:700;">Pepejal Putih / White Solid</div>
            </div>
            <div class="n3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Rekod suhu setiap 30 saat &amp; perhati bahagian mendatar 80.0 °C <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Record temperature every 30 s &amp; observe the flat plateau at 80.0 °C</em></div>
          </div>

          <div class="n3d-panel">
            <div id="n3FeedbackSlot"></div>
            <div class="n3d-card" id="n3ActionCard"></div>
            <div class="n3d-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <h4 style="margin:0;font-size:0.84rem;color:#fde68a;">BACAAN SUHU SETIAP 30 SAAT <em class="bi-en-inline">TEMPERATURE READINGS EVERY 30 s</em></h4>
                <button type="button" id="n3ResetBtn" class="n3d-btn n3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <div id="n3DataStrip" style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;font-family:'JetBrains Mono',monospace;font-size:0.72rem;"></div>
            </div>
          </div>
        </div>

        <div class="n3d-graph-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h4 style="margin:0;color:#7dd3fc;font-size:0.94rem;">📈 Graf Lengkung Pemanasan &amp; Penyejukan Naftalena (Suhu °C melawan Masa s)<span class="bi-en">Heating &amp; Cooling Curves of Naphthalene (Temperature °C vs Time s)</span></h4>
            <span class="n3d-pill">Takat Lebur = Takat Beku = 80.0 °C <em class="bi-en-inline">Melting Point = Freezing Point = 80.0 °C</em></span>
          </div>
          <canvas id="n3GraphCanvas" width="760" height="260"></canvas>
          <div id="n3ExplainSlot" style="margin-top:10px;"></div>
        </div>
      </div>
    `;

    const stageWrap = container.querySelector("#n3StageWrap");
    const hudVal = container.querySelector("#n3HudVal");
    const phaseVal = container.querySelector("#n3PhaseVal");
    const feedbackSlot = container.querySelector("#n3FeedbackSlot");
    const actionCard = container.querySelector("#n3ActionCard");
    const dataStrip = container.querySelector("#n3DataStrip");
    const graphCanvas = container.querySelector("#n3GraphCanvas");
    const gctx = graphCanvas.getContext("2d");
    const explainSlot = container.querySelector("#n3ExplainSlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.028);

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

    // Radas daripada ApparatusLibrary
    const retort = APP.createRetortStand();
    retort.group.scale.set(0.66, 0.62, 0.66);
    retort.group.position.set(0.0, 0.0, 0.0);
    scene.add(retort.group);

    const tripod = APP.createTripodAndGauze();
    tripod.group.position.set(0.0, 0.0, 0.0);
    scene.add(tripod.group);

    const burner = APP.createBunsenBurner();
    burner.group.position.set(0.0, 0.0, 0.0);
    burner.group.scale.set(0.76, 0.76, 0.76);
    scene.add(burner.group);

    // Kukus air (Beaker) — boleh diletakkan atas kasa dawai atau di sisi
    const waterBath = APP.createBeaker("Kukus Air / Water Bath", "H₂O", 0x7dd3fc);
    waterBath.group.scale.set(1.22, 1.18, 1.22);
    waterBath.setLiquidState(0.78, new THREE.Color(0x7dd3fc), 0.36);
    const BATH_SIDE = new THREE.Vector3(2.15, 0.0, 0.25);
    const BATH_ON_TRIPOD = new THREE.Vector3(0.0, tripod.topY, 0.0);
    waterBath.group.position.copy(BATH_SIDE);
    scene.add(waterBath.group);

    // Kelalang Kon kosong (untuk Bahagian B: penyejukan seragam dalam jaket udara)
    const coolFlask = APP.createConicalFlask();
    coolFlask.group.position.set(0.0, 0.0, 0.0);
    coolFlask.group.visible = false;
    scene.add(coolFlask.group);

    // Tabung didih berisi naftalena + termometer
    const boilGroup = new THREE.Group();
    boilGroup.position.set(0.0, tripod.topY + 0.22, 0.0);
    const boilShell = APP.createInvertedTestTube();
    boilShell.group.rotation.z = Math.PI;
    boilShell.group.scale.set(1.38, 1.38, 1.38);
    boilShell.group.position.set(0, 2.25, 0);
    boilShell.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false;
    });
    boilGroup.add(boilShell.group);

    // Pepejal putih naftalena + cecair jernih naftalena
    const solidMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88, transparent: true, opacity: 0.96 });
    const solidMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.16, 0.78, 24), solidMat);
    solidMesh.position.y = 0.50;
    boilGroup.add(solidMesh);

    const liquidMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.08, transparent: true, opacity: 0.0, ior: 1.4, depthWrite: false });
    const liquidMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.162, 0.80, 24), liquidMat);
    liquidMesh.position.y = 0.51;
    liquidMesh.renderOrder = 3;
    boilGroup.add(liquidMesh);

    const thermo = APP.createThermometer();
    thermo.group.position.set(0.0, 0.18, 0.0);
    thermo.setTemperature(60.0);
    boilGroup.add(thermo.group);
    scene.add(boilGroup);

    const sw3d = APP.createStopwatch3D();
    sw3d.group.position.set(-2.25, 0.0, 0.85);
    scene.add(sw3d.group);

    // Papan Label 3D Jelas untuk Semua Stesen & Radas
    const bathSign = APP.createLabelSign("Kukus Air / Water Bath (250 cm³)", "Air Separuh Penuh / Half Full • Sekata / Even", {
      width: 1.56,
      height: 0.38,
      borderColor: "#38bdf8"
    });
    bathSign.mesh.position.set(2.15, 0.20, 1.05);
    bathSign.mesh.rotation.x = -0.42;
    scene.add(bathSign.mesh);

    const centerSign = APP.createLabelSign("Tungku & Penunu / Tripod & Burner", "Pemanasan / Heating 60.0 → 90.0 °C", {
      width: 1.58,
      height: 0.38,
      borderColor: "#f97316"
    });
    centerSign.mesh.position.set(0.0, 0.20, 1.38);
    centerSign.mesh.rotation.x = -0.42;
    scene.add(centerSign.mesh);

    const tubeSign = APP.createLabelSign("Tabung Didih / Boiling Tube", "Naftalena / Naphthalene C₁₀H₈ • Termometer", {
      width: 1.54,
      height: 0.38,
      borderColor: "#fde047"
    });
    tubeSign.mesh.position.set(1.38, tripod.topY + 1.45, 0.0);
    scene.add(tubeSign.mesh);

    const swSign = APP.createLabelSign("Jam Randik / Stopwatch", "Rekod Setiap 30s / Every 30s", {
      width: 1.15,
      height: 0.34,
      borderColor: "#a7f3d0"
    });
    swSign.mesh.position.set(-2.25, 0.19, 1.48);
    swSign.mesh.rotation.x = -0.42;
    scene.add(swSign.mesh);

    // Tangan Makmal Bersarung Tangan Biru 3D (AutoLabHand)
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.74, side: "right" });
    autoHand.register(waterBath.group, {
      offset: [0.42, 0.65, 0.08],
      rot: [0.10, -0.22, 0.12],
      pose: "grip",
      scale: 0.92,
      priority: 3
    });
    autoHand.register(thermo.group, {
      offset: [0.03, 2.58, 0.03],
      rot: [0.12, -0.24, 0.06],
      pose: "pinch",
      scale: 0.84,
      priority: 2,
      activeFn: () => state.running
    });

    let camLerp = null;
    function getPresetForMode(key) {
      const baseY = state.mode === "cool" ? 0.25 : tripod.topY + 0.22;
      if (key === "thermometer") {
        return { pos: [0.18, baseY + 2.02, 2.15], target: [0.0, baseY + 1.95, 0.0] };
      }
      if (key === "naphthalene") {
        return { pos: [0.15, baseY + 0.68, 2.35], target: [0.0, baseY + 0.58, 0.0] };
      }
      if (state.mode === "cool") {
        return { pos: [0.35, 2.25, 5.25], target: [0.0, 1.35, 0.0] };
      }
      return CAM_PRESETS.overview;
    }
    function setCameraPreset(key) {
      const p = getPresetForMode(key);
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".n3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".n3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function drawGraph() {
      const W = graphCanvas.width, H = graphCanvas.height;
      const padL = 56, padR = 24, padT = 22, padB = 38;
      gctx.clearRect(0, 0, W, H);
      gctx.fillStyle = "#070d1a";
      gctx.fillRect(0, 0, W, H);

      const xOf = (t) => padL + (t / 270) * (W - padL - padR);
      const yOf = (T) => H - padB - ((T - 55) / 40) * (H - padT - padB);

      // Garis rujukan 80.0 °C (Takat Lebur / Takat Beku)
      gctx.strokeStyle = "rgba(250,204,21,0.45)";
      gctx.setLineDash([6, 4]);
      gctx.lineWidth = 1.6;
      gctx.beginPath(); gctx.moveTo(padL, yOf(80)); gctx.lineTo(W - padR, yOf(80)); gctx.stroke();
      gctx.setLineDash([]);
      gctx.fillStyle = "#fde047";
      gctx.font = "800 12px 'JetBrains Mono', monospace";
      gctx.textAlign = "right";
      gctx.fillText("80.0 °C (Takat Lebur/Beku / M.P./F.P.)", W - padR - 4, yOf(80) - 6);
      gctx.textAlign = "left";

      // Paksi X & Y
      gctx.strokeStyle = "#64748b"; gctx.lineWidth = 2;
      gctx.beginPath(); gctx.moveTo(padL, padT); gctx.lineTo(padL, H - padB); gctx.lineTo(W - padR, H - padB); gctx.stroke();

      gctx.fillStyle = "#94a3b8"; gctx.font = "700 11px 'JetBrains Mono', monospace"; gctx.textAlign = "right";
      [60, 70, 80, 90].forEach((T) => gctx.fillText(`${T}°C`, padL - 7, yOf(T) + 4));
      gctx.textAlign = "center";
      [0, 60, 120, 180, 240].forEach((t) => gctx.fillText(`${t}s`, xOf(t), H - 14));

      function plotSeries(pts, color) {
        if (!pts.length) return;
        gctx.strokeStyle = color; gctx.lineWidth = 3;
        gctx.beginPath();
        pts.forEach((p, i) => {
          const x = xOf(p.t), y = yOf(p.T);
          if (i === 0) gctx.moveTo(x, y); else gctx.lineTo(x, y);
        });
        gctx.stroke();
        pts.forEach((p) => {
          gctx.fillStyle = color;
          gctx.beginPath(); gctx.arc(xOf(p.t), yOf(p.T), 4.5, 0, Math.PI * 2); gctx.fill();
        });
      }
      plotSeries(state.heatRecorded, "#f43f5e");
      plotSeries(state.coolRecorded, "#38bdf8");

      // Legenda
      gctx.textAlign = "left"; gctx.font = "800 12px 'Plus Jakarta Sans', sans-serif";
      gctx.fillStyle = "#fb7185"; gctx.fillText("● Pemanasan / Heating", padL + 12, padT + 14);
      gctx.fillStyle = "#7dd3fc"; gctx.fillText("● Penyejukan / Cooling", padL + 195, padT + 14);
    }

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="n3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const isHeat = state.mode === "heat";
      container.querySelector("#n3ModeHeat").classList.toggle("active", isHeat);
      container.querySelector("#n3ModeCool").classList.toggle("active", !isHeat);

      tripod.group.visible = isHeat;
      burner.group.visible = isHeat;
      waterBath.group.visible = isHeat;
      bathSign.mesh.visible = isHeat;
      coolFlask.group.visible = !isHeat;
      boilGroup.position.y = isHeat ? tripod.topY + 0.22 : 0.25;
      tubeSign.mesh.position.y = boilGroup.position.y + 1.25;
      centerSign.setText(
        isHeat ? "Tungku & Penunu / Tripod & Burner" : "Kelalang Kon / Conical Flask (Jaket Udara / Air Jacket)",
        isHeat ? "Pemanasan / Heating 60.0 → 90.0 °C" : "Penyejukan / Cooling 90.0 → 60.0 °C",
        isHeat ? "#f97316" : "#38bdf8"
      );

      const list = isHeat ? state.heatRecorded : state.coolRecorded;
      dataStrip.innerHTML = list.length
        ? list.map((p) => `<span style="padding:3px 6px;border-radius:6px;background:rgba(30,41,59,0.9);border:1px solid ${p.T === 80 ? "#facc15" : "rgba(148,163,184,0.25)"};color:${p.T === 80 ? "#fde047" : "#e2e8f0"};">${p.t}s: ${p.T.toFixed(1)}°C</span>`).join("")
        : `<span style="color:#94a3b8;">Belum ada bacaan direkodkan. <em class="bi-en-inline">No readings recorded yet.</em></span>`;

      const doneHeat = state.heatRecorded.length >= HEAT_DATA.length;
      const doneCool = state.coolRecorded.length >= COOL_DATA.length;

      if (isHeat) {
        actionCard.innerHTML = `
          <h4>Bahagian A: Pemanasan Naftalena dalam Kukus Air (Aktiviti 2.2)<span class="bi-en">Part A: Heating of Naphthalene in a Water Bath (Activity 2.2)</span></h4>
          <p>Tabung didih diisi <strong>1/3 penuh naftalena</strong> dan direndam dalam <strong>bikar 250 cm³ air (separuh penuh, paras naftalena di bawah paras air)</strong>. Kacau perlahan dengan termometer dan rekod suhu setiap 30 saat (60.0 °C → 90.0 °C).<span class="bi-en">The boiling tube is filled <strong>1/3 full with naphthalene</strong> and immersed in a <strong>250 cm³ beaker of water (half-full, naphthalene level below water level)</strong>. Stir gently with a thermometer and record temperature every 30 seconds (60.0 °C → 90.0 °C).</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            <button type="button" id="n3PlaceBathBtn" class="n3d-btn n3d-btn-primary" ${state.waterBathPlaced ? "disabled" : ""}><span>💧 1. Pasang Kukus Air (Bikar 250 cm³) di Atas Kasa Dawai <em class="bi-en-inline">Place Water Bath (250 cm³ Beaker) on Wire Gauze</em></span></button>
            <button type="button" id="n3StartHeatBtn" class="n3d-btn n3d-btn-rose" ${state.running || doneHeat ? "disabled" : ""}><span>🔥 2. Nyalakan Penunu Bunsen &amp; Rekod Setiap 30 s <em class="bi-en-inline">Light Bunsen Burner &amp; Record Every 30 s</em></span></button>
            ${doneHeat ? `<button type="button" id="n3SwitchCoolBtn" class="n3d-btn n3d-btn-amber"><span>❄️ Pindah ke Kelalang Kon (Bahagian B: Penyejukan) <em class="bi-en-inline">Move to Conical Flask (Part B: Cooling)</em></span></button>` : ""}
          </div>
        `;
        actionCard.querySelector("#n3PlaceBathBtn").addEventListener("click", () => {
          state.waterBathPlaced = true;
          autoHand.pulse(waterBath.group, 1.35);
          setCameraPreset("overview");
          setFeedback("success", "💧 Kukus air telah dipasang! Pemanasan secara sekata &amp; selamat daripada nyalaan terus.<span class=\"bi-en\">Water bath has been set up! Heating is uniform &amp; safe from direct flame.</span>");
          renderUI();
        });
        actionCard.querySelector("#n3StartHeatBtn").addEventListener("click", () => {
          if (!state.waterBathPlaced) {
            setFeedback("warn", "⚠️ <strong>SEKATAN KESELAMATAN:</strong> Naftalena mudah terbakar dan pemanasan terus menyebabkan suhu meningkat tidak sekata! Sila pasang <strong>Kukus Air</strong> terlebih dahulu.<span class=\"bi-en\"><strong>SAFETY INTERLOCK:</strong> Naphthalene is flammable and direct heating causes uneven temperature rise! Please place the <strong>Water Bath</strong> first.</span>");
            return;
          }
          state.running = true;
          burner.setLit(true);
          autoHand.pulse(burner.group, 0.85, {
            offset: [0.16, 0.32, 0.14],
            rot: [0.15, -0.3, 0.05],
            pose: "press",
            scale: 0.82
          });
          setCameraPreset("naphthalene");
          state.heatRecorded = [HEAT_DATA[0]];
          state.heatIdx = 0;
          setFeedback("info", "🔥 Memanaskan naftalena sambil mengacau berterusan. Perhatikan suhu <strong>malar pada 80.0 °C</strong> semasa melebur!<span class=\"bi-en\">Heating naphthalene while stirring continuously. Observe the temperature remaining <strong>constant at 80.0 °C</strong> during melting!</span>");
          renderUI();
        });
        const sc = actionCard.querySelector("#n3SwitchCoolBtn");
        if (sc) sc.addEventListener("click", () => switchMode("cool"));
      } else {
        actionCard.innerHTML = `
          <h4>Bahagian B: Penyejukan Naftalena dalam Kelalang Kon (Aktiviti 2.2)<span class="bi-en">Part B: Cooling of Naphthalene in a Conical Flask (Activity 2.2)</span></h4>
          <p>Permukaan luar tabung didih dikeringkan lalu diletakkan ke dalam kelalang kon kosong (jaket udara) supaya menyejuk sekata sambil dikacau berterusan (mengelakkan penyejukan lampau) hingga 60.0 °C.<span class="bi-en">The outer surface of the boiling tube is dried and placed into an empty conical flask (air jacket) to cool uniformly while being stirred continuously (to avoid supercooling) down to 60.0 °C.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            <button type="button" id="n3StartCoolBtn" class="n3d-btn n3d-btn-primary" ${state.running || doneCool ? "disabled" : ""}><span>❄️ 3. Keringkan Luar Tabung &amp; Mula Penyejukan (90.0 °C → 60.0 °C) <em class="bi-en-inline">Dry Tube Exterior &amp; Start Cooling (90.0 °C → 60.0 °C)</em></span></button>
          </div>
        `;
        actionCard.querySelector("#n3StartCoolBtn").addEventListener("click", () => {
          state.running = true;
          autoHand.pulse(thermo.group, 1.4);
          setCameraPreset("naphthalene");
          state.coolRecorded = [COOL_DATA[0]];
          state.coolIdx = 0;
          setFeedback("info", "❄️ Menyejukkan naftalena dalam kelalang kon sambil mengacau. Perhatikan cecair jernih menghablur semula pada <strong>80.0 °C</strong>!<span class=\"bi-en\">Cooling naphthalene in the conical flask while stirring. Observe the clear liquid crystallising back at <strong>80.0 °C</strong>!</span>");
          renderUI();
        });
      }

      if (doneHeat || doneCool) {
        explainSlot.innerHTML = `
          <div class="n3d-alert success">
            <strong>💡 Penerangan KSSM (Bahagian Mendatar 80.0 °C): <em class="bi-en-inline">KSSM Explanation (Flat Plateau at 80.0 °C)</em></strong><br/>
            • <strong>Semasa Pemanasan (Takat Lebur = 80.0 °C):</strong> Suhu kekal malar kerana <strong>tenaga haba yang diserap</strong> digunakan untuk <strong>mengatasi daya tarikan antara molekul</strong> naftalena pepejal supaya berubah kepada cecair.<span class="bi-en"><strong>During Heating (Melting Point = 80.0 °C):</strong> Temperature remains constant because <strong>heat energy absorbed</strong> is used to <strong>overcome the intermolecular forces of attraction</strong> between solid naphthalene molecules to change into liquid.</span><br/>
            • <strong>Semasa Penyejukan (Takat Beku = 80.0 °C):</strong> Suhu kekal malar kerana <strong>tenaga haba yang dibebaskan</strong> apabila zarah menarik antara satu sama lain untuk membentuk pepejal <strong>mengimbangi haba yang hilang ke persekitaran</strong>. Mengacau berterusan mengelakkan <em>penyejukan lampau (supercooling)</em>.<span class="bi-en"><strong>During Cooling (Freezing Point = 80.0 °C):</strong> Temperature remains constant because <strong>heat energy released</strong> as particles attract each other to form a solid <strong>balances the heat lost to the surroundings</strong>. Continuous stirring prevents <em>supercooling</em>.</span>
          </div>
        `;
      } else {
        explainSlot.innerHTML = "";
      }
      drawGraph();
    }

    function switchMode(m) {
      state.mode = m;
      state.running = false;
      burner.setLit(false);
      state.currentTemp = m === "heat" ? 60.0 : 90.0;
      state.currentSec = 0;
      state.meltFrac = m === "heat" ? 0 : 1;
      thermo.setTemperature(state.currentTemp);
      sw3d.setTime(0, false);
      hudVal.textContent = `${state.currentTemp.toFixed(1)} °C • 0 s`;
      phaseVal.textContent = m === "heat" ? "Pepejal Putih / White Solid" : "Cecair Jernih / Clear Liquid";
      setCameraPreset("overview");
      renderUI();
    }

    container.querySelector("#n3ModeHeat").addEventListener("click", () => switchMode("heat"));
    container.querySelector("#n3ModeCool").addEventListener("click", () => switchMode("cool"));
    container.querySelector("#n3ResetBtn").addEventListener("click", () => {
      state.waterBathPlaced = false;
      state.heatRecorded = [];
      state.coolRecorded = [];
      switchMode("heat");
      setFeedback("info", "🧪 Mulakan <strong>Langkah 1</strong>: Pasang kukus air sebelum menyalakan penunu Bunsen.<span class=\"bi-en\">Start <strong>Step 1</strong>: Place the water bath before lighting the Bunsen burner.</span>");
    });

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0, stepAccum = 0;
    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.25, (now - lastTs) / 1000);
      lastTs = now; elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      waterBath.group.position.lerp(state.waterBathPlaced ? BATH_ON_TRIPOD : BATH_SIDE, Math.min(1, dt * 6));

      if (state.running) {
        // Kacau lembut dengan termometer
        thermo.group.position.x = Math.sin(elapsed * 7) * 0.035;
        stepAccum += dt;
        if (stepAccum >= 0.36) {
          stepAccum = 0;
          if (state.mode === "heat") {
            if (state.heatIdx < HEAT_DATA.length - 1) {
              state.heatIdx++;
              const d = HEAT_DATA[state.heatIdx];
              state.heatRecorded.push(d);
              state.currentTemp = d.T;
              state.currentSec = d.t;
              state.meltFrac = state.heatIdx <= 2 ? 0 : state.heatIdx >= 6 ? 1 : (state.heatIdx - 2) / 4;
              hudVal.textContent = `${d.T.toFixed(1)} °C • ${d.t} s`;
              phaseVal.textContent = d.phase;
              thermo.setTemperature(d.T);
              sw3d.setTime(d.t, true);
              if (state.heatIdx === HEAT_DATA.length - 1) {
                state.running = false;
                burner.setLit(false);
                sw3d.setTime(d.t, false);
                setFeedback("success", "✅ Lengkung Pemanasan selesai! Takat lebur naftalena = <strong>80.0 °C</strong>. Teruskan ke <strong>Bahagian B (Penyejukan)</strong>.<span class=\"bi-en\">Heating curve complete! Melting point of naphthalene = <strong>80.0 °C</strong>. Proceed to <strong>Part B (Cooling)</strong>.</span>");
              }
              renderUI();
            }
          } else {
            if (state.coolIdx < COOL_DATA.length - 1) {
              state.coolIdx++;
              const d = COOL_DATA[state.coolIdx];
              state.coolRecorded.push(d);
              state.currentTemp = d.T;
              state.currentSec = d.t;
              state.meltFrac = state.coolIdx <= 1 ? 1 : state.coolIdx >= 5 ? 0 : 1 - (state.coolIdx - 1) / 4;
              hudVal.textContent = `${d.T.toFixed(1)} °C • ${d.t} s`;
              phaseVal.textContent = d.phase;
              thermo.setTemperature(d.T);
              sw3d.setTime(d.t, true);
              if (state.coolIdx === COOL_DATA.length - 1) {
                state.running = false;
                sw3d.setTime(d.t, false);
                setFeedback("success", "✅ Lengkung Penyejukan selesai! Takat beku naftalena = <strong>80.0 °C</strong> (sama dengan takat lebur).<span class=\"bi-en\">Cooling curve complete! Freezing point of naphthalene = <strong>80.0 °C</strong> (same as the melting point).</span>");
              }
              renderUI();
            }
          }
        }
      } else {
        thermo.group.position.x *= 0.85;
      }

      // Peralihan visual pepejal putih <-> cecair jernih naftalena
      solidMat.opacity = Math.max(0, 0.96 * (1 - state.meltFrac));
      solidMesh.visible = solidMat.opacity > 0.03;
      liquidMat.opacity = 0.55 * state.meltFrac;
      liquidMesh.visible = liquidMat.opacity > 0.03;

      autoHand.update(dt);
      burner.updateFlame(elapsed);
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

    setFeedback("info", "🧪 <strong>Langkah 1:</strong> Pasang kukus air di atas kasa dawai (pemanasan terus disekat demi keselamatan).<span class=\"bi-en\"><strong>Step 1:</strong> Place the water bath on the wire gauze (direct heating is blocked for safety).</span>");
    renderUI();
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

  global.KIMIA_NAPHTHALENE_3D = { mountNaphthaleneLab3D };
})(window);
