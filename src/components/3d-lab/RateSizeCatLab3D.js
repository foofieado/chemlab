/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T4 Bab 7 (Faktor Saiz & Mangkin)
   Kesan Saiz Bahan Tindak Balas (Marmar Besar vs Kecil + HCl) & Kehadiran Mangkin (H₂O₂ + MnO₂)
   Susunan Sesaran Air menggunakan ConicalFlask, DeliveryTube, GlassTrough, Burette & Stopwatch3D.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.25, 2.72, 6.85], target: [0.20, 1.58, 0.0] },
    burette: { pos: [1.55, 2.15, 3.15], target: [1.55, 1.92, 0.0] },
    flask: { pos: [-1.15, 1.38, 2.85], target: [-1.15, 0.88, 0.0] }
  };

  // Data isi padu gas (cm³) setiap 30 saat — isi padu akhir SAMA (40.0 cm³), kecerunan awal lebih curam!
  const TIMES = [0, 30, 60, 90, 120, 150, 180, 210];
  const CURVES = {
    size: {
      title: "Bahagian A: Kesan Saiz Marmar (Eksp 7.1 — CaCO₃ + HCl)",
      titleEn: "Part A: Effect of Marble Size (Exp 7.1 — CaCO₃ + HCl)",
      gas: "CO₂",
      set1Label: "Set I: Ketulan Marmar Besar (5.0 g)",
      set1LabelEn: "Set I: Large Marble Chips (5.0 g)",
      set2Label: "Set II: Ketulan Kecil Marmar (5.0 g)",
      set2LabelEn: "Set II: Small Marble Chips (5.0 g)",
      set1: [0, 10.5, 19.0, 26.5, 32.5, 36.8, 39.2, 40.0],
      set2: [0, 22.0, 33.5, 38.5, 40.0, 40.0, 40.0, 40.0],
      theory: "Saiz ketulan marmar yang lebih kecil meningkatkan <strong>jumlah luas permukaan terdedah</strong> bagi perlanggaran antara ion H⁺ dan CaCO₃ → <strong>frekuensi perlanggaran berkesan meningkat</strong> → kadar tindak balas meningkat (kecerunan awal Lengkung II lebih curam). Isi padu maksimum CO₂ sama (40.0 cm³) kerana bilangan mol asid HCl (bahan pengehad) adalah sama.",
      theoryEn: "Smaller marble chips increase the <strong>total exposed surface area</strong> for collisions between H⁺ ions and CaCO₃ → <strong>frequency of effective collisions increases</strong> → rate of reaction increases (steeper initial gradient of Curve II). Maximum CO₂ volume is the same (40.0 cm³) because the number of moles of HCl acid (limiting reactant) is the same."
    },
    catalyst: {
      title: "Bahagian B: Kesan Mangkin (Eksp 7.4 — Penguraian H₂O₂ ± MnO₂)",
      titleEn: "Part B: Effect of Catalyst (Exp 7.4 — Decomposition of H₂O₂ ± MnO₂)",
      gas: "O₂",
      set1Label: "Set I: H₂O₂ (20 isi padu) Tanpa Mangkin",
      set1LabelEn: "Set I: H₂O₂ (20-volume) Without Catalyst",
      set2Label: "Set II: H₂O₂ + 0.5 g Serbuk Mangkin MnO₂",
      set2LabelEn: "Set II: H₂O₂ + 0.5 g MnO₂ Catalyst Powder",
      set1: [0, 8.0, 15.5, 22.0, 28.0, 33.5, 37.5, 40.0],
      set2: [0, 25.0, 35.5, 39.2, 40.0, 40.0, 40.0, 40.0],
      theory: "Kehadiran mangkin <strong>mangan(IV) oksida (MnO₂)</strong> menyediakan <strong>laluan tindak balas alternatif dengan tenaga pengaktifan (Eₐ) yang lebih rendah</strong> → lebih banyak molekul H₂O₂ mencapai tenaga ≥ Eₐ → <strong>frekuensi perlanggaran berkesan meningkat</strong> → kadar tindak balas lebih tinggi (kecerunan awal lebih curam), manakala isi padu maksimum gas O₂ tetap sama (40.0 cm³).",
      theoryEn: "The presence of <strong>manganese(IV) oxide (MnO₂)</strong> catalyst provides an <strong>alternative reaction pathway with lower activation energy (Eₐ)</strong> → more H₂O₂ molecules achieve energy ≥ Eₐ → <strong>frequency of effective collisions increases</strong> → higher rate of reaction (steeper initial gradient), while the maximum volume of O₂ gas remains the same (40.0 cm³)."
    }
  };

  function injectStyles() {
    if (document.getElementById("rsc3d-styles")) return;
    const s = document.createElement("style");
    s.id = "rsc3d-styles";
    s.textContent = `
      .sc3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .sc3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .sc3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(16,185,129,0.16); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .sc3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .sc3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .sc3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .sc3d-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .sc3d-mode-btn { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .sc3d-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .sc3d-grid { display: grid; grid-template-columns: minmax(0,1.3fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .sc3d-grid { grid-template-columns: 1fr; } }
      .sc3d-stage { position: relative; width: 100%; height: 460px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .sc3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .sc3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .sc3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .sc3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .sc3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .sc3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .sc3d-card p { margin: 0; font-size: 0.79rem; color: #cbd5e1; line-height: 1.46; }
      .sc3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.8rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .sc3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .sc3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .sc3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .sc3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .sc3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .sc3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .sc3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .sc3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .sc3d-graph { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(56,189,248,0.38); border-radius: 14px; padding: 14px; }
      .sc3d-graph canvas { width: 100%; height: 225px; display: block; border-radius: 10px; background: #070d1a; }
    `;
    document.head.appendChild(s);
  }

  function mountRateSizeCatLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="sc3d-shell"><div class="sc3d-alert info">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mode: "size", // 'size' | 'catalyst'
      activeSet: 1, // 1 | 2
      setupReady: false,
      running: false,
      stepIdx: 0,
      gasVol: 0,
      rec1: [],
      rec2: []
    };

    container.innerHTML = `
      <div class="sc3d-shell">
        <div class="sc3d-head">
          <div>
            <span class="sc3d-pill">Eksperimen Wajib T4 Bab 7 • 3D (Sesaran Air) <em class="bi-en-inline">Compulsory Exp F4 Ch 7 • Water Displacement</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Kesan Saiz Bahan Tindak Balas &amp; Kehadiran Mangkin terhadap Kadar Tindak Balas<span class="bi-en">Effect of Size of Reactant &amp; Presence of Catalyst on Rate of Reaction</span></h3>
          </div>
          <div class="sc3d-cam-bar">
            <button type="button" class="sc3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="sc3d-cam-btn" data-cam="burette">📏 Zum Meniskus Buret Gas <em class="bi-en-inline">Gas Burette</em></button>
            <button type="button" class="sc3d-cam-btn" data-cam="flask">⚗️ Zum Kelalang Tindak Balas <em class="bi-en-inline">Reaction Flask</em></button>
          </div>
        </div>

        <div class="sc3d-modes">
          <button type="button" id="sc3ModeSize" class="sc3d-mode-btn active">🪨 Bahagian A: Kesan Saiz (Ketulan Marmar Besar vs Kecil)<span class="bi-en">Part A: Effect of Size (Large vs Small Marble Chips)</span></button>
          <button type="button" id="sc3ModeCat" class="sc3d-mode-btn">⚡ Bahagian B: Kesan Mangkin (H₂O₂ Tanpa vs + MnO₂)<span class="bi-en">Part B: Effect of Catalyst (H₂O₂ Without vs + MnO₂)</span></button>
        </div>

        <div class="sc3d-grid">
          <div class="sc3d-stage" id="sc3StageWrap">
            <div class="sc3d-hud">
              <div style="font-size:0.63rem;color:#7dd3fc;font-weight:800;">ISI PADU GAS • MASA <em class="bi-en-inline">GAS VOL • TIME</em></div>
              <div id="sc3HudVal" style="font-family:'JetBrains Mono',monospace;font-size:0.96rem;font-weight:800;color:#f8fafc;">0.0 cm³ • 0 s</div>
              <div id="sc3HudRead" style="font-size:0.72rem;color:#a7f3d0;font-weight:700;">Bacaan Buret / Burette: 50.00 cm³</div>
            </div>
            <div class="sc3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Gas menyesarkan air ke bawah dalam buret terbalik <em class="bi-en-inline">Drag to orbit • Scroll/Pinch to zoom • Gas displaces water downward in inverted burette</em></div>
          </div>

          <div class="sc3d-panel">
            <div id="sc3FeedbackSlot"></div>
            <div class="sc3d-card" id="sc3ActionCard"></div>
            <div class="sc3d-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <h4 style="margin:0;font-size:0.84rem;color:#fde68a;">BACAAN GAS SETIAP 30 SAAT <em class="bi-en-inline">GAS READINGS EVERY 30 s</em></h4>
                <button type="button" id="sc3ResetBtn" class="sc3d-btn sc3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <div id="sc3DataChips" style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;font-family:'JetBrains Mono',monospace;font-size:0.71rem;"></div>
            </div>
          </div>
        </div>

        <div class="sc3d-graph">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h4 style="margin:0;color:#7dd3fc;font-size:0.94rem;">📈 Graf Isi Padu Gas (cm³) melawan Masa (s) — Lengkung I vs Lengkung II<span class="bi-en">Graph of Gas Volume (cm³) against Time (s) — Curve I vs Curve II</span></h4>
            <span class="sc3d-pill">Isi Padu Maksimum = 40.0 cm³ <em class="bi-en-inline">Max Vol = 40.0 cm³</em></span>
          </div>
          <canvas id="sc3GraphCanvas" width="760" height="260"></canvas>
          <div id="sc3TheorySlot" style="margin-top:10px;"></div>
        </div>
      </div>
    `;

    const stageWrap = container.querySelector("#sc3StageWrap");
    const hudVal = container.querySelector("#sc3HudVal");
    const hudRead = container.querySelector("#sc3HudRead");
    const feedbackSlot = container.querySelector("#sc3FeedbackSlot");
    const actionCard = container.querySelector("#sc3ActionCard");
    const dataChips = container.querySelector("#sc3DataChips");
    const graphCanvas = container.querySelector("#sc3GraphCanvas");
    const gctx = graphCanvas.getContext("2d");
    const theorySlot = container.querySelector("#sc3TheorySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.026);

    const w0 = Math.max(300, stageWrap.clientWidth || 560), h0 = Math.max(320, stageWrap.clientHeight || 460);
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

    // 1. Kelalang Kon Reaksi (Kiri) + Ketulan Marmar / Serbuk MnO₂
    const flask = APP.createConicalFlask();
    flask.group.position.set(-1.15, 0.0, 0.0);
    flask.setLiquidVolume(40);
    scene.add(flask.group);

    // Pepejal marmar / mangkin di dasar kelalang kon
    const solidGroup = new THREE.Group();
    solidGroup.position.set(-1.15, 0.08, 0.0);
    const chunkMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.85 });
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.10, 0), chunkMat);
      m.position.set((i - 2.5) * 0.11, 0.05, ((i % 2) - 0.5) * 0.14);
      solidGroup.add(m);
    }
    scene.add(solidGroup);

    // 2. Takung Kaca Air (Kanan) + Buret Terbalik + Kaki Retort & Pengapit (elak buret terapung)
    const trough = APP.createGlassTrough(1.05, 0.72);
    trough.group.position.set(1.55, 0.0, 0.0);
    scene.add(trough.group);

    const gasTube = APP.createInvertedTestTube("Buret Gas / Burette");
    gasTube.group.scale.set(1.35, 1.65, 1.35);
    gasTube.group.position.set(1.55, 0.35, 0.0);
    gasTube.setGasFraction(0.0);
    scene.add(gasTube.group);

    // Kaki retort & pengapit memegang buret gas di sisi kanan takung
    const standGroup = new THREE.Group();
    const standBaseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.65 });
    const standSteelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.88 });
    const sBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.10, 0.78), standBaseMat);
    sBase.position.set(2.92, 0.05, -0.25);
    sBase.castShadow = true;
    standGroup.add(sBase);
    const sRod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.15, 16), standSteelMat);
    sRod.position.set(2.85, 1.62, -0.25);
    sRod.castShadow = true;
    standGroup.add(sRod);
    const sBoss = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.20, 0.18), standBaseMat);
    sBoss.position.set(2.85, 2.38, -0.25);
    standGroup.add(sBoss);
    const armStart = new THREE.Vector3(2.85, 2.38, -0.25);
    const armEnd = new THREE.Vector3(1.78, 2.38, 0.0);
    const armVec = new THREE.Vector3().subVectors(armEnd, armStart);
    const sArm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, armVec.length(), 14), standSteelMat);
    sArm.position.copy(armStart).addScaledVector(armVec, 0.5);
    sArm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), armVec.clone().normalize());
    standGroup.add(sArm);
    const sJaw = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 10, 24, Math.PI * 1.45), standBaseMat);
    sJaw.rotation.x = Math.PI / 2;
    sJaw.rotation.z = -Math.PI * 0.22;
    sJaw.position.set(1.55, 2.38, 0.0);
    standGroup.add(sJaw);
    scene.add(standGroup);

    // 3. Salur Penghantar Kaca (penyumbat duduk kemas pada leher kelalang kon y = 1.62)
    const delivery = APP.createDeliveryTube([
      [-1.15, 1.62, 0.0],
      [-1.15, 2.35, 0.0],
      [0.25, 2.50, 0.0],
      [1.18, 1.62, 0.0],
      [1.42, 0.42, 0.0],
      [1.55, 0.46, 0.0]
    ]);
    scene.add(delivery.group);

    // 4. Jam Randik 3D + Kayu Uji Berbara (tangan terbina dalam untuk ujian O₂ Eksp 7.4)
    const sw = APP.createStopwatch3D();
    sw.group.position.set(-2.45, 0.0, 0.95);
    scene.add(sw.group);

    const splint = APP.createWoodenSplint();
    splint.group.position.set(-1.05, 1.78, 0.06);
    splint.setMode("glowing");
    splint.group.visible = false;
    scene.add(splint.group);

    // 5. Papan Label 3D Berkontras Tinggi
    const lblFlask = APP.createLabelSign("Kelalang Kon / Flask", "CaCO₃ (Besar/Large 5g) + HCl", { width: 1.68, height: 0.44, borderColor: "#38bdf8" });
    lblFlask.mesh.position.set(-1.15, 0.22, 1.05);
    lblFlask.mesh.rotation.x = -0.40;
    scene.add(lblFlask.mesh);

    const lblBurette = APP.createLabelSign("Buret Gas / Burette CO₂", "Bacaan / Reading: 50.00 cm³", { width: 1.62, height: 0.44, borderColor: "#34d399" });
    lblBurette.mesh.position.set(1.55, 3.40, 0.0);
    scene.add(lblBurette.mesh);

    const lblTrough = APP.createLabelSign("Takung Air / Trough", "Sesaran Air / Water Displ.", { width: 1.44, height: 0.38, borderColor: "#60a5fa" });
    lblTrough.mesh.position.set(1.55, 0.22, 1.24);
    lblTrough.mesh.rotation.x = -0.40;
    scene.add(lblTrough.mesh);

    // 6. Tangan Makmal Bersarung Tangan 3D
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(flask.group, {
      offset: [0.28, 1.28, 0.10],
      rot: [0.08, 0.14, -0.06],
      pose: "grip",
      priority: 2,
      activeFn: () => state.running
    });

    // Gelembung gas bergerak sepanjang salur penghantar + pembuakan (effervescence) dalam kelalang kon
    const bubbles = [];
    const bGeo = new THREE.SphereGeometry(0.028, 8, 8);
    const bMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(bGeo, bMat);
      m.visible = false;
      m.userData = { p: i / 12 };
      scene.add(m);
      bubbles.push(m);
    }
    const fizzBubbles = [];
    for (let i = 0; i < 10; i++) {
      const fm = new THREE.Mesh(bGeo, bMat);
      fm.visible = false;
      fm.userData = { ang: i * 1.1, r: 0.10 + (i % 3) * 0.12, p: i / 10 };
      scene.add(fm);
      fizzBubbles.push(fm);
    }

    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".sc3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".sc3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function drawGraph() {
      const W = graphCanvas.width, H = graphCanvas.height;
      const padL = 56, padR = 24, padT = 22, padB = 38;
      gctx.clearRect(0, 0, W, H);
      gctx.fillStyle = "#070d1a";
      gctx.fillRect(0, 0, W, H);

      const xOf = (t) => padL + (t / 210) * (W - padL - padR);
      const yOf = (v) => H - padB - (v / 45) * (H - padT - padB);

      gctx.strokeStyle = "#64748b"; gctx.lineWidth = 2;
      gctx.beginPath(); gctx.moveTo(padL, padT); gctx.lineTo(padL, H - padB); gctx.lineTo(W - padR, H - padB); gctx.stroke();

      gctx.fillStyle = "#94a3b8"; gctx.font = "700 11px 'JetBrains Mono', monospace"; gctx.textAlign = "right";
      [0, 10, 20, 30, 40].forEach((v) => gctx.fillText(`${v}`, padL - 7, yOf(v) + 4));
      gctx.textAlign = "center";
      [0, 60, 120, 180].forEach((t) => gctx.fillText(`${t}s`, xOf(t), H - 14));

      function plotCurve(pts, col) {
        if (!pts.length) return;
        gctx.strokeStyle = col; gctx.lineWidth = 3;
        gctx.beginPath();
        pts.forEach((p, i) => {
          if (i === 0) gctx.moveTo(xOf(p.t), yOf(p.v)); else gctx.lineTo(xOf(p.t), yOf(p.v));
        });
        gctx.stroke();
        pts.forEach((p) => { gctx.fillStyle = col; gctx.beginPath(); gctx.arc(xOf(p.t), yOf(p.v), 4.5, 0, Math.PI * 2); gctx.fill(); });
      }
      plotCurve(state.rec1, "#38bdf8");
      plotCurve(state.rec2, "#f59e0b");

      gctx.textAlign = "left"; gctx.font = "800 12px 'Plus Jakarta Sans', sans-serif";
      gctx.fillStyle = "#7dd3fc"; gctx.fillText("● Lengkung / Curve I (Perlahan / Slower)", padL + 12, padT + 14);
      gctx.fillStyle = "#fbbf24"; gctx.fillText("● Lengkung / Curve II (Lebih Curam / Steeper)", padL + 285, padT + 14);
    }

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="sc3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const cfg = CURVES[state.mode];
      container.querySelector("#sc3ModeSize").classList.toggle("active", state.mode === "size");
      container.querySelector("#sc3ModeCat").classList.toggle("active", state.mode === "catalyst");

      // Warna pepejal dalam kelalang: putih (marmar) atau hitam (MnO₂)
      chunkMat.color.setHex(state.mode === "catalyst" ? 0x111827 : 0xf1f5f9);
      solidGroup.visible = state.mode === "size" || state.activeSet === 2;
      solidGroup.scale.setScalar(state.mode === "size" && state.activeSet === 2 ? 0.55 : 1.0);

      // Kemas kini label 3D dinamik
      const flaskSub = state.mode === "size"
        ? (state.activeSet === 1 ? "CaCO₃ Besar/Large (5g) + HCl" : "CaCO₃ Kecil/Small (5g) + HCl")
        : (state.activeSet === 1 ? "H₂O₂ Tanpa/No Mangkin" : "H₂O₂ + 0.5 g MnO₂");
      lblFlask.setText("Kelalang Kon / Flask", flaskSub, state.activeSet === 2 ? "#f59e0b" : "#38bdf8");
      lblBurette.setText(`Buret Gas / Burette ${cfg.gas}`, `Gas: ${state.gasVol.toFixed(1)} cm³ (${(50 - state.gasVol).toFixed(1)})`, "#34d399");

      const done1 = state.rec1.length >= TIMES.length;
      const done2 = state.rec2.length >= TIMES.length;

      actionCard.innerHTML = `
        <h4>${cfg.title}<span class="bi-en">${cfg.titleEn}</span></h4>
        <p>Sediakan susunan sesaran air (bacaan awal buret 50.00 cm³), kemudian jalankan <strong>Set I</strong> dan <strong>Set II</strong> untuk membandingkan kecerunan graf gas ${cfg.gas}.<span class="bi-en">Set up the water displacement apparatus (initial burette reading 50.00 cm³), then run <strong>Set I</strong> and <strong>Set II</strong> to compare the gradient of the ${cfg.gas} gas graph.</span></p>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
          <button type="button" id="sc3PrepBtn" class="sc3d-btn sc3d-btn-primary" ${state.setupReady ? "disabled" : ""}><span>💧 1. Sedia Buret Penuh Air &amp; Rekod Bacaan Awal (50.00 cm³) <em class="bi-en-inline">Prepare Water-Filled Burette &amp; Initial Reading</em></span></button>
          <button type="button" id="sc3Run1Btn" class="sc3d-btn sc3d-btn-blue" ${!state.setupReady || state.running || done1 ? "disabled" : ""}><span>▶️ 2A. Jalankan ${cfg.set1Label} <em class="bi-en-inline">Run ${cfg.set1LabelEn}</em></span></button>
          <button type="button" id="sc3Run2Btn" class="sc3d-btn sc3d-btn-amber" ${!state.setupReady || state.running || done2 ? "disabled" : ""}><span>⚡ 2B. Jalankan ${cfg.set2Label} <em class="bi-en-inline">Run ${cfg.set2LabelEn}</em></span></button>
          ${state.mode === "catalyst" && done2 ? `<button type="button" id="sc3SplintBtn" class="sc3d-btn sc3d-btn-primary"><span>🔥 3. Uji Gas O₂ dengan Kayu Uji Berbara (Eksp 7.4) <em class="bi-en-inline">Test O₂ Gas with Glowing Wooden Splinter</em></span></button>` : ""}
        </div>
      `;
      actionCard.querySelector("#sc3PrepBtn").addEventListener("click", () => {
        state.setupReady = true;
        gasTube.setGasFraction(0);
        autoHand.pulse(gasTube.group, 1.25, { offset: [0.22, 1.15, 0.08], rot: [0.08, 0.14, -0.06], pose: "grip" });
        setCameraPreset("burette");
        setFeedback("info", "💧 Susunan sesaran air sedia (bacaan awal = <strong>50.00 cm³</strong>). Jalankan Set I dan Set II!<span class=\"bi-en\">Water displacement setup is ready (initial reading = <strong>50.00 cm³</strong>). Run Set I and Set II!</span>");
        renderUI();
      });
      actionCard.querySelector("#sc3Run1Btn").addEventListener("click", () => startRun(1));
      actionCard.querySelector("#sc3Run2Btn").addEventListener("click", () => startRun(2));
      const spBtn = actionCard.querySelector("#sc3SplintBtn");
      if (spBtn) spBtn.addEventListener("click", () => {
        delivery.group.visible = false;
        splint.group.visible = true;
        splint.setMode("relight");
        setCameraPreset("flask");
        setFeedback("success", "🔥 <strong>Kayu uji berbara menyala semula dengan terang!</strong> Mengesahkan pembebasan pantas gas oksigen (O₂) dengan kehadiran mangkin MnO₂ (Eksp 7.4).<span class=\"bi-en\"><strong>The glowing wooden splinter relights brightly!</strong> Confirms rapid release of oxygen gas (O₂) in the presence of MnO₂ catalyst (Exp 7.4).</span>");
      });

      const activeRec = state.activeSet === 1 ? state.rec1 : state.rec2;
      dataChips.innerHTML = activeRec.length
        ? activeRec.map((p) => `<span style="padding:3px 6px;border-radius:6px;background:rgba(30,41,59,0.9);border:1px solid rgba(148,163,184,0.25);">${p.t}s: ${p.v.toFixed(1)} cm³</span>`).join("")
        : `<span style="color:#94a3b8;">Belum ada bacaan gas direkodkan. <em class="bi-en-inline">No gas readings recorded yet.</em></span>`;

      theorySlot.innerHTML = done1 || done2
        ? `<div class="sc3d-alert success"><strong>💡 Penerangan Teori Perlanggaran (KSSM Bab 7) <em class="bi-en-inline">Collision Theory Explanation (F4 Ch 7)</em>:</strong> ${cfg.theory}<span class="bi-en">${cfg.theoryEn}</span></div>`
        : "";
      drawGraph();
    }

    function startRun(setNum) {
      state.activeSet = setNum;
      state.running = true;
      state.stepIdx = 0;
      state.gasVol = 0;
      splint.group.visible = false;
      delivery.group.visible = true;
      gasTube.setGasFraction(0);
      if (setNum === 1) state.rec1 = [{ t: 0, v: 0 }];
      else state.rec2 = [{ t: 0, v: 0 }];
      autoHand.pulse(sw.group, 0.72, { offset: [0.05, 0.72, 0.12], rot: [0.14, 0.12, -0.22], pose: "press" });
      setCameraPreset("overview");
      setFeedback("info", `⏱️ Tindak balas <strong>Set ${setNum === 1 ? "I" : "II"}</strong> sedang berjalan! Gas ${CURVES[state.mode].gas} menyesarkan air dalam buret setiap 30 saat.<span class="bi-en">Reaction <strong>Set ${setNum === 1 ? "I" : "II"}</strong> is running! ${CURVES[state.mode].gas} gas displaces water in the burette every 30 seconds.</span>`);
      renderUI();
    }

    function resetMode(m) {
      state.mode = m;
      state.setupReady = false; state.running = false; state.stepIdx = 0; state.gasVol = 0;
      state.rec1 = []; state.rec2 = [];
      splint.group.visible = false;
      delivery.group.visible = true;
      flask.setSwirlMotion(0, 0, -1.15, 0.0);
      gasTube.setGasFraction(0);
      sw.setTime(0, false);
      hudVal.textContent = "0.0 cm³ • 0 s";
      hudRead.textContent = "Bacaan Buret / Burette: 50.00 cm³";
      setCameraPreset("overview");
      renderUI();
    }

    container.querySelector("#sc3ModeSize").addEventListener("click", () => resetMode("size"));
    container.querySelector("#sc3ModeCat").addEventListener("click", () => resetMode("catalyst"));
    container.querySelector("#sc3ResetBtn").addEventListener("click", () => resetMode(state.mode));

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0, accum = 0;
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

      if (state.running) {
        accum += dt;
        const arr = state.activeSet === 1 ? CURVES[state.mode].set1 : CURVES[state.mode].set2;
        if (accum >= 0.34) {
          accum = 0;
          if (state.stepIdx < TIMES.length - 1) {
            state.stepIdx++;
            const t = TIMES[state.stepIdx];
            const v = arr[state.stepIdx];
            state.gasVol = v;
            if (state.activeSet === 1) state.rec1.push({ t, v });
            else state.rec2.push({ t, v });
            gasTube.setGasFraction((v / 45) * 0.82);
            sw.setTime(t, true);
            hudVal.textContent = `${v.toFixed(1)} cm³ • ${t} s`;
            hudRead.textContent = `Bacaan Buret / Burette: ${(50 - v).toFixed(2)} cm³`;
            if (state.stepIdx === TIMES.length - 1) {
              state.running = false;
              sw.setTime(t, false);
              setFeedback("success", `✅ <strong>Set ${state.activeSet === 1 ? "I" : "II"} selesai!</strong> Isi padu gas maksimum = <strong>40.0 cm³</strong>. Bandingkan kecerunan awal Lengkung I vs Lengkung II pada graf di bawah.<span class="bi-en"><strong>Set ${state.activeSet === 1 ? "I" : "II"} completed!</strong> Maximum gas volume = <strong>40.0 cm³</strong>. Compare the initial gradient of Curve I vs Curve II on the graph below.</span>`);
            }
            renderUI();
          }
        }
      }

      bubbles.forEach((b) => {
        b.visible = state.running;
        if (b.visible) {
          const p = Math.max(0, Math.min(0.999, ((b.userData.p + elapsed * 0.85) % 1 + 1) % 1));
          const pt = delivery.curve.getPoint(p);
          if (pt) b.position.copy(pt);
        }
      });

      const fizzSpeed = state.activeSet === 2 ? 1.55 : 0.85;
      fizzBubbles.forEach((fb) => {
        fb.visible = state.running;
        if (fb.visible) {
          const h = (fb.userData.p + elapsed * fizzSpeed) % 1.0;
          fb.position.set(
            -1.15 + Math.cos(elapsed * 3.0 + fb.userData.ang) * fb.userData.r,
            0.14 + h * 0.56,
            Math.sin(elapsed * 3.0 + fb.userData.ang) * fb.userData.r
          );
        }
      });

      flask.setSwirlMotion(elapsed * 5.2, state.running ? 0.32 : 0, -1.15, 0.0);
      splint.updateSplint(elapsed, dt);
      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520), h = Math.max(300, stageWrap.clientHeight || 460);
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    setFeedback("info", "💧 <strong>Langkah 1:</strong> Sediakan susunan sesaran air dengan buret penuh air (50.00 cm³).<span class=\"bi-en\"><strong>Step 1:</strong> Prepare the water displacement setup with a water-filled burette (50.00 cm³).</span>");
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

  global.KIMIA_RATE_SIZE_CAT_3D = { mountRateSizeCatLab3D };
})(window);
