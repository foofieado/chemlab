/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali T4 Bab 6 (SP 6.9.3 • Aktiviti 6.24)
   Penyediaan Garam Tak Terlarutkan melalui Tindak Balas Penguraian Ganda Dua:
     1. Barium Sulfat (BaSO₄) — Mendakan Putih
     2. Plumbum(II) Iodida (PbI₂) — Mendakan Kuning
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     Beaker, MeasuringCylinder, GlassRod, FilterFunnel, FilterPaper,
     ConicalFlask, WashBottle, DropletMesh, LabBench, StudioEnvironment.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const SALTS = {
    BaSO4: {
      id: "BaSO4",
      formula: "BaSO₄",
      name: "Barium sulfat",
      nameEn: "Barium sulphate",
      reag1: "BaCl₂",
      reag1Name: "Barium klorida",
      reag1NameEn: "Barium chloride",
      reag2: "Na₂SO₄",
      reag2Name: "Natrium sulfat",
      reag2NameEn: "Sodium sulphate",
      concLabel: "2.0 M",
      concUnit: "2.0 mol dm⁻³",
      filtrateFormula: "NaCl(ak)",
      filtrateFormulaEn: "NaCl(aq)",
      filtrateIons: "ion Na⁺ dan Cl⁻",
      filtrateIonsEn: "Na⁺ and Cl⁻ ions",
      precipColorName: "Mendakan putih",
      precipColorNameEn: "White precipitate",
      precipHex: 0xf8fafc,
      mixtureHex: 0xf1f5f9,
      accent: "#38bdf8",
      chemEq: "BaCl₂(ak) + Na₂SO₄(ak) → BaSO₄(p) + 2NaCl(ak)",
      chemEqEn: "BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq)",
      ionicEq: "Ba²⁺(ak) + SO₄²⁻(ak) → BaSO₄(p)",
      ionicEqEn: "Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)"
    },
    PbI2: {
      id: "PbI2",
      formula: "PbI₂",
      name: "Plumbum(II) iodida",
      nameEn: "Lead(II) iodide",
      reag1: "Pb(NO₃)₂",
      reag1Name: "Plumbum(II) nitrat",
      reag1NameEn: "Lead(II) nitrate",
      reag2: "KI",
      reag2Name: "Kalium iodida",
      reag2NameEn: "Potassium iodide",
      concLabel: "0.5 M",
      concUnit: "0.5 mol dm⁻³",
      filtrateFormula: "KNO₃(ak)",
      filtrateFormulaEn: "KNO₃(aq)",
      filtrateIons: "ion K⁺ dan NO₃⁻",
      filtrateIonsEn: "K⁺ and NO₃⁻ ions",
      precipColorName: "Mendakan kuning terang",
      precipColorNameEn: "Bright yellow precipitate",
      precipHex: 0xfacc15,
      mixtureHex: 0xfde047,
      accent: "#f59e0b",
      chemEq: "Pb(NO₃)₂(ak) + 2KI(ak) → PbI₂(p) + 2KNO₃(ak)",
      chemEqEn: "Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)",
      ionicEq: "Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p)",
      ionicEqEn: "Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)"
    }
  };

  const CAM_PRESETS = {
    overview: { pos: [0.05, 2.88, 7.35], target: [0.0, 1.12, 0.0] },
    beaker: { pos: [-1.10, 1.68, 3.25], target: [-1.10, 0.72, 0.25] },
    filter: { pos: [0.75, 2.15, 3.45], target: [0.75, 1.25, 0.0] },
    dry: { pos: [2.35, 1.65, 2.35], target: [2.35, 0.25, 0.35] }
  };

  function injectStyles() {
    if (document.getElementById("isl3d-styles")) return;
    const s = document.createElement("style");
    s.id = "isl3d-styles";
    s.textContent = `
      .isl3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(250,204,21,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .isl3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .isl3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(250,204,21,0.18); border: 1px solid rgba(250,204,21,0.52); color: #fef08a; }
      .isl3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .isl3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .isl3d-cam-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .isl3d-salts { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 9px; margin-bottom: 12px; }
      .isl3d-salt-btn { background: rgba(15,23,42,0.88); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 11px; padding: 10px 12px; font-size: 0.82rem; font-weight: 800; cursor: pointer; text-align: left; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
      .isl3d-salt-btn.active { background: linear-gradient(135deg,#1d4ed8,#0369a1); border-color: #7dd3fc; color: #fff; }
      .isl3d-salt-btn.done { border-color: rgba(52,211,153,0.72); }
      .isl3d-swatch { width: 16px; height: 16px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.75); flex-shrink: 0; }
      .isl3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .isl3d-grid { grid-template-columns: 1fr; } }
      .isl3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .isl3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .isl3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(250,204,21,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 220px; }
      .isl3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .isl3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .isl3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .isl3d-card { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .isl3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .isl3d-steps { display: grid; grid-template-columns: repeat(5,1fr); gap: 4px; }
      .isl3d-step-tag { text-align: center; font-size: 0.62rem; font-weight: 800; padding: 5px 3px; border-radius: 7px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.22); }
      .isl3d-step-tag.active { background: rgba(56,189,248,0.22); color: #bae6fd; border-color: rgba(56,189,248,0.62); }
      .isl3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .isl3d-btn { border: none; border-radius: 10px; padding: 9px 11px; font-weight: 800; font-size: 0.77rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .isl3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .isl3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .isl3d-btn-blue { background: linear-gradient(135deg,#0284c7,#2563eb); color: #fff; }
      .isl3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #fff; }
      .isl3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .isl3d-btn-stack { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
      .isl3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.76rem; line-height: 1.46; }
      .isl3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .isl3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .isl3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .isl3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.48); border-radius: 14px; padding: 14px; }
      .isl3d-eq-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; margin-top: 10px; }
      @media (max-width:760px){ .isl3d-eq-grid { grid-template-columns: 1fr; } }
      .isl3d-eq-box { background: rgba(30,41,59,0.85); border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 10px 12px; }
      .isl3d-eq-code { font-family: 'JetBrains Mono', monospace; font-size: 0.84rem; font-weight: 800; color: #fef08a; margin-top: 5px; display: block; }
    `;
    document.head.appendChild(s);
  }

  function tintResidueMesh(root, targetHex) {
    root.traverse((obj) => {
      if (obj.isMesh && obj.material && obj.material.color) {
        const hex = obj.material.color.getHex();
        if (hex === 0x0f172a || hex === 0x111827 || obj.userData.isSaltPrecip) {
          obj.userData.isSaltPrecip = true;
          obj.material.color.setHex(targetHex);
          obj.material.roughness = 0.85;
        }
      }
    });
  }

  function createDryingStation3D() {
    const group = new THREE.Group();
    group.name = "StesenKeringKertasTuras";

    const paperMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9, side: THREE.DoubleSide });

    // Kertas turas bawah (rata di atas meja)
    const botPaper = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.015, 32), paperMat);
    botPaper.position.y = 0.01;
    botPaper.receiveShadow = true;
    group.add(botPaper);

    // Mendakan garam di atas kertas turas bawah
    const cakeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.92 });
    const saltCake = new THREE.Group();
    const cakeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.075, 24), cakeMat);
    cakeBase.position.y = 0.055;
    saltCake.add(cakeBase);
    const cakeTop = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), cakeMat);
    cakeTop.scale.set(1, 0.42, 1);
    cakeTop.position.y = 0.088;
    saltCake.add(cakeTop);
    saltCake.visible = false;
    group.add(saltCake);

    // Kertas turas atas (menekan mendakan untuk mengeringkan air)
    const topPaper = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.015, 32), paperMat);
    topPaper.position.set(0.0, 0.65, -0.58);
    topPaper.rotation.x = 0.32;
    topPaper.visible = false;
    group.add(topPaper);

    function setSaltColor(hex) {
      cakeMat.color.setHex(hex);
    }

    function setDryState(stage, press01) {
      if (stage === "hidden") {
        saltCake.visible = false;
        topPaper.visible = false;
      } else if (stage === "pressing") {
        saltCake.visible = true;
        topPaper.visible = true;
        const p = Math.max(0, Math.min(1, press01));
        topPaper.position.set(0, 0.58 - p * 0.45, -0.45 * (1 - p));
        topPaper.rotation.x = 0.30 * (1 - p);
      } else if (stage === "done") {
        saltCake.visible = true;
        topPaper.visible = true;
        topPaper.position.set(0.95, 0.02, 0.15);
        topPaper.rotation.x = 0;
      }
    }

    return { group, topPaper, setSaltColor, setDryState };
  }

  function mountInsolubleSaltLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="isl3d-shell"><div class="isl3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      saltId: "BaSO4",
      step: 0, // 0=sedia, 1=reagen1 disukat, 2=mendakan terbentuk, 3=dituras, 4=dibilas, 5=dikeringkan
      completed: {}, // { BaSO4: true, PbI2: true }
      activeAnim: "none", // 'none' | 'step1' | 'step2' | 'step3' | 'step4' | 'step5'
      animT: 0,
      feedback: {
        kind: "info",
        title: "Langkah 1: Sukat 25.0 cm³ Larutan Garam Pertama ke dalam Bikar<span class=\"bi-en\">Step 1: Measure 25.0 cm³ of First Salt Solution into Beaker</span>",
        text: "Pilih garam tak terlarutkan (BaSO₄ atau PbI₂) di atas, kemudian tuang 25.0 cm³ larutan pertama daripada Silinder Penyukat 1 ke dalam bikar.<span class=\"bi-en\">Select an insoluble salt (BaSO₄ or PbI₂) above, then pour 25.0 cm³ of the first solution from Measuring Cylinder 1 into the beaker.</span>"
      }
    };

    container.innerHTML = `
      <div class="isl3d-shell">
        <div class="isl3d-head">
          <div>
            <span class="isl3d-pill">Aktiviti 6.24 • T4 Bab 6 • Simulasi 3D (SP 6.9.3) <em class="bi-en-inline">Activity 6.24 • F4 Ch. 6 • 3D Simulation</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Penyediaan Garam Tak Terlarutkan (Tindak Balas Pemendakan)<span class="bi-en">Preparation of Insoluble Salts (Precipitation Reaction)</span></h3>
          </div>
          <div class="isl3d-cam-bar">
            <button type="button" class="isl3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="isl3d-cam-btn" data-cam="beaker">🧪 Zum Bikar <em class="bi-en-inline">Zoom Beaker</em></button>
            <button type="button" class="isl3d-cam-btn" data-cam="filter">⏳ Zum Penurasan <em class="bi-en-inline">Zoom Filtration</em></button>
            <button type="button" class="isl3d-cam-btn" data-cam="dry">📄 Zum Pengeringan <em class="bi-en-inline">Zoom Drying</em></button>
          </div>
        </div>

        <div class="isl3d-salts" id="isl3dSaltBar"></div>

        <div class="isl3d-grid">
          <div class="isl3d-stage" id="isl3dStage">
            <div class="isl3d-badge-left" id="isl3dLeftBadge"></div>
            <div class="isl3d-hud">
              <div style="font-size:0.62rem;color:#fde68a;font-weight:800;" id="isl3dHudK">LANGKAH AKTIF / ACTIVE STEP</div>
              <div id="isl3dHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:800;color:#f8fafc;">Sedia (Langkah 1) / Ready (Step 1)</div>
            </div>
            <div class="isl3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Ikuti 5 langkah KSSM: Sukat → Campur &amp; Kacau → Turas → Bilas → Keringkan <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Follow 5 KSSM steps: Measure → Mix &amp; Stir → Filter → Rinse → Dry</em></div>
          </div>

          <div class="isl3d-panel">
            <div class="isl3d-steps" id="isl3dStepTags"></div>
            <div id="isl3dFeedback"></div>
            <div class="isl3d-card" id="isl3dActionCard"></div>
            <div class="isl3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.75rem;color:#cbd5e1;">Set semula penyediaan garam semasa <em class="bi-en-inline">Reset current salt preparation</em></span>
              <button type="button" id="isl3dResetBtn" class="isl3d-btn isl3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="isl3dSummary"></div>
      </div>
    `;

    const saltBar = container.querySelector("#isl3dSaltBar");
    const stageWrap = container.querySelector("#isl3dStage");
    const leftBadge = container.querySelector("#isl3dLeftBadge");
    const hudK = container.querySelector("#isl3dHudK");
    const hudV = container.querySelector("#isl3dHudV");
    const stepTags = container.querySelector("#isl3dStepTags");
    const feedbackSlot = container.querySelector("#isl3dFeedback");
    const actionCard = container.querySelector("#isl3dActionCard");
    const summarySlot = container.querySelector("#isl3dSummary");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.02);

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
    controls.maxDistance = 13.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.5, 9.0, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // Silinder penyukat 25 cm³ dalam wrapper kekal (supaya autoHand sentiasa terikat walau garam bertukar)
    let cyl1 = null;
    let cyl2 = null;
    const cyl1Home = new THREE.Vector3(-2.65, 0.0, -0.15);
    const cyl2Home = new THREE.Vector3(-1.95, 0.0, -0.45);
    const cyl1Wrap = new THREE.Group();
    cyl1Wrap.position.copy(cyl1Home);
    scene.add(cyl1Wrap);
    const cyl2Wrap = new THREE.Group();
    cyl2Wrap.position.copy(cyl2Home);
    scene.add(cyl2Wrap);

    function rebuildCylinders(salt) {
      if (cyl1) {
        cyl1Wrap.remove(cyl1.group);
        APP.disposeObject3D(cyl1.group);
      }
      if (cyl2) {
        cyl2Wrap.remove(cyl2.group);
        APP.disposeObject3D(cyl2.group);
      }
      cyl1Wrap.position.copy(cyl1Home);
      cyl1Wrap.rotation.set(0, 0, 0);
      cyl1 = APP.createMeasuringCylinder(25, salt.reag1, salt.concLabel, 0xdbeafe);
      cyl1.setFillFraction(0.88);
      cyl1Wrap.add(cyl1.group);

      cyl2Wrap.position.copy(cyl2Home);
      cyl2Wrap.rotation.set(0, 0, 0);
      cyl2 = APP.createMeasuringCylinder(25, salt.reag2, salt.concLabel, 0xe0f2fe);
      cyl2.setFillFraction(0.88);
      cyl2Wrap.add(cyl2.group);
    }

    // Bikar tindak balas (tengah-kiri)
    const beaker = APP.createBeaker("Bikar / Beaker", "250 cm³", 0xe0f2fe);
    const beakerHome = new THREE.Vector3(-1.05, 0.0, 0.25);
    const cylPourPos = new THREE.Vector3(-2.64, 0.55, 0.25);
    const beakerPourPos = new THREE.Vector3(-0.57, 2.16, 0.0);
    beaker.group.scale.setScalar(1.06);
    beaker.group.position.copy(beakerHome);
    scene.add(beaker.group);

    // Rod kaca pengacau
    const glassRod = APP.createGlassRod();
    const rodHome = new THREE.Vector3(-1.05, 0.06, -1.05);
    const rodLiftPos = new THREE.Vector3(beakerHome.x, 1.28, beakerHome.z);
    glassRod.group.position.copy(rodHome);
    glassRod.group.rotation.set(0, 0, Math.PI / 2);
    scene.add(glassRod.group);

    // Set penurasan: Kelalang kon + Corong turas + Kertas turas berlipat (tengah-kanan)
    const flask = APP.createConicalFlask();
    flask.group.position.set(0.75, 0.0, 0.0);
    scene.add(flask.group);

    const funnel = APP.createFilterFunnel();
    funnel.group.position.set(0.75, 0.88, 0.0);
    scene.add(funnel.group);

    const filterPaper = APP.createFilterPaper();
    filterPaper.group.position.set(0.75, 0.88, 0.0);
    scene.add(filterPaper.group);

    // Botol pencuci air suling (untuk bilas baki turasan)
    const washBottle = APP.createWashBottle("Air Suling / Distilled Water");
    const wbHome = new THREE.Vector3(2.35, 0.0, -0.78);
    const wbSprayPos = new THREE.Vector3(1.75, 0.95, 0.0);
    washBottle.group.position.copy(wbHome);
    scene.add(washBottle.group);

    // Stesen pengeringan antara 2 kertas turas (kanan hadapan)
    const dryStation = createDryingStation3D();
    dryStation.group.position.set(2.35, 0.0, 0.35);
    scene.add(dryStation.group);

    // Titisan hasil turasan jernih menitis dari corong ke kelalang kon
    const dripDrop = APP.createDropletMesh(0xe0f2fe, 0.032);
    scene.add(dripDrop);

    // Aliran tuangan cecair sementara (silinder nipis)
    const pourMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.78, roughness: 0.1 });
    const pourStream = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.85, 12), pourMat);
    pourStream.visible = false;
    scene.add(pourStream);

    // ======================== CRISP 512px 3D STATION LABELS ========================
    const lblCyls = APP.createLabelSign("BaCl₂ & Na₂SO₄", "25.0 cm³ (2.0 M)", { width: 1.38, height: 0.36, borderColor: "#38bdf8" });
    lblCyls.mesh.position.set(-2.35, 0.18, 0.72);
    lblCyls.mesh.rotation.x = -0.26;
    scene.add(lblCyls.mesh);

    const lblBeaker = APP.createLabelSign("Bikar / Beaker", "Mendakan / Precipitate BaSO₄", { width: 1.34, height: 0.36, borderColor: "#38bdf8" });
    lblBeaker.mesh.position.set(-1.05, 0.18, 1.08);
    lblBeaker.mesh.rotation.x = -0.26;
    scene.add(lblBeaker.mesh);

    const lblFilter = APP.createLabelSign("Penurasan / Filtration", "BaSO₄ / NaCl(ak)", { width: 1.44, height: 0.36, borderColor: "#38bdf8" });
    lblFilter.mesh.position.set(0.75, 0.18, 0.96);
    lblFilter.mesh.rotation.x = -0.26;
    scene.add(lblFilter.mesh);

    const lblDry = APP.createLabelSign("Pengeringan / Drying", "BaSO₄", { width: 1.38, height: 0.36, borderColor: "#34d399" });
    lblDry.mesh.position.set(2.35, 0.18, 1.15);
    lblDry.mesh.rotation.x = -0.26;
    scene.add(lblDry.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.76, side: "right" });
    autoHand.register(cyl1Wrap, {
      offset: [0.0, 0.78, 0.0],
      rot: [0.10, 0.14, -0.08],
      pose: "grip",
      scale: 0.74,
      priority: 3,
      activeFn: () => state.activeAnim === "step1"
    });
    autoHand.register(cyl2Wrap, {
      offset: [0.0, 0.78, 0.0],
      rot: [0.10, 0.14, -0.08],
      pose: "grip",
      scale: 0.74,
      priority: 3,
      activeFn: () => state.activeAnim === "step2" && state.animT < 0.58
    });
    autoHand.register(glassRod.group, {
      offset: [0.0, 0.86, 0.0],
      rot: [0.14, 0.12, -0.08],
      pose: "pinch",
      scale: 0.72,
      priority: 4,
      activeFn: () => state.activeAnim === "step2" && state.animT >= 0.56
    });
    autoHand.register(beaker.group, {
      offset: [-0.26, 0.58, 0.0],
      rot: [0.08, 0.15, -0.10],
      pose: "grip",
      scale: 0.74,
      priority: 4,
      activeFn: () => state.activeAnim === "step3"
    });
    autoHand.register(washBottle.group, {
      offset: [0.0, 0.68, 0.04],
      rot: [0.10, 0.18, -0.08],
      pose: "grip",
      scale: 0.76,
      priority: 4,
      activeFn: () => state.activeAnim === "step4"
    });
    autoHand.register(dryStation.topPaper, {
      offset: [0.0, 0.12, 0.0],
      rot: [0.35, 0.10, -0.10],
      pose: "press",
      scale: 0.76,
      priority: 4,
      activeFn: () => state.activeAnim === "step5" && state.animT >= 0.25 && state.animT < 0.76
    });

    // ======================== CAMERA PRESETS ========================
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key] || CAM_PRESETS.overview;
      camLerp = {
        pos: new THREE.Vector3(...p.pos),
        target: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".isl3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }
    container.querySelectorAll(".isl3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE LOGIC ========================
    const clearColor = new THREE.Color(0xdbeafe);
    const tmpColor = new THREE.Color();

    function getSalt() {
      return SALTS[state.saltId];
    }

    function resetSalt(newId) {
      if (newId && SALTS[newId]) state.saltId = newId;
      const salt = getSalt();
      state.step = 0;
      state.activeAnim = "none";
      state.animT = 0;

      rebuildCylinders(salt);
      tintResidueMesh(beaker.group, salt.precipHex);
      tintResidueMesh(filterPaper.group, salt.precipHex);
      dryStation.setSaltColor(salt.precipHex);

      lblCyls.setText(`${salt.reag1} & ${salt.reag2}`, `25.0 cm³ (${salt.concLabel})`, salt.accent);
      lblBeaker.setText("Bikar / Beaker", `Mendakan / Precipitate ${salt.formula}`, salt.accent);
      lblFilter.setText("Penurasan / Filtration", `${salt.formula} / ${salt.filtrateFormula}`, "#38bdf8");
      lblDry.setText("Pengeringan / Drying", `${salt.formula}`, "#34d399");

      beaker.group.position.copy(beakerHome);
      beaker.group.rotation.set(0, 0, 0);
      beaker.setLiquidState(0, clearColor, 0.42);
      beaker.setExcessPowder(0);

      glassRod.group.position.copy(rodHome);
      glassRod.group.rotation.set(0, 0, Math.PI / 2);

      flask.setLiquidVolume(0);
      flask.setLiquidAppearance(clearColor, 0.36);
      filterPaper.setResidue(0);
      washBottle.setSpraying(false);
      washBottle.group.position.copy(wbHome);
      dryStation.setDryState("hidden", 0);
      dripDrop.visible = false;
      pourStream.visible = false;

      state.feedback = {
        kind: "info",
        title: `Langkah 1 (${salt.formula}): Sukat 25.0 cm³ ${salt.reag1} ${salt.concUnit}<span class="bi-en">Step 1 (${salt.formula}): Measure 25.0 cm³ of ${salt.reag1} ${salt.concUnit}</span>`,
        text: `Tuangkan 25.0 cm³ larutan ${salt.reag1Name} (${salt.reag1}) ${salt.concUnit} daripada Silinder Penyukat 1 ke dalam bikar tindak balas.<span class="bi-en">Pour 25.0 cm³ of ${salt.reag1NameEn.toLowerCase()} (${salt.reag1}) ${salt.concUnit} solution from Measuring Cylinder 1 into the reaction beaker.</span>`
      };
      setCameraPreset("overview");
      renderUI();
    }

    function runStep(stepNum) {
      if (state.activeAnim !== "none" || state.step !== stepNum - 1) return;
      const salt = getSalt();
      state.activeAnim = "step" + stepNum;
      state.animT = 0.001;

      if (stepNum === 1) {
        setCameraPreset("beaker");
        state.feedback = {
          kind: "info",
          title: `Langkah 1: Menuang 25.0 cm³ ${salt.reag1} ${salt.concUnit}...<span class="bi-en">Step 1: Pouring 25.0 cm³ of ${salt.reag1} ${salt.concUnit}...</span>`,
          text: `Larutan ${salt.reag1} ${salt.concUnit} yang tidak berwarna dituang ke dalam bikar.<span class="bi-en">Colourless ${salt.reag1} ${salt.concUnit} solution is poured into the beaker.</span>`
        };
      } else if (stepNum === 2) {
        setCameraPreset("beaker");
        state.feedback = {
          kind: "warn",
          title: `Langkah 2: Menambah 25.0 cm³ ${salt.reag2} ${salt.concUnit} & Mengacau...<span class="bi-en">Step 2: Adding 25.0 cm³ of ${salt.reag2} ${salt.concUnit} & Stirring...</span>`,
          text: `Tindak balas penguraian ganda dua berlaku serta-merta menghasilkan ${salt.precipColorName.toLowerCase()} ${salt.formula}!<span class="bi-en">A double decomposition reaction occurs immediately producing a ${salt.precipColorNameEn.toLowerCase()} of ${salt.formula}!</span>`
        };
      } else if (stepNum === 3) {
        setCameraPreset("filter");
        state.feedback = {
          kind: "info",
          title: `Langkah 3 (Penurasan): Menuras Campuran ${salt.formula}...<span class="bi-en">Step 3 (Filtration): Filtering ${salt.formula} Mixture...</span>`,
          text: `Mendakan ${salt.formula} terperangkap pada kertas turas sebagai baki turasan manakala larutan jernih ${salt.filtrateFormula} menitis sebagai hasil turasan.<span class="bi-en">${salt.formula} precipitate is trapped on the filter paper as the residue while clear ${salt.filtrateFormulaEn} solution drips into the conical flask as the filtrate.</span>`
        };
      } else if (stepNum === 4) {
        setCameraPreset("filter");
        state.feedback = {
          kind: "info",
          title: `Langkah 4 (Bilas Baki Turasan): Membilas dengan Air Suling...<span class="bi-en">Step 4 (Rinse Residue): Rinsing with Distilled Water...</span>`,
          text: `Menyembur air suling ke atas mendakan ${salt.formula} untuk menyingkirkan bendasing ${salt.filtrateIons}.<span class="bi-en">Spraying distilled water onto the ${salt.formula} precipitate to remove ${salt.filtrateIonsEn} impurities.</span>`
        };
      } else if (stepNum === 5) {
        setCameraPreset("dry");
        state.feedback = {
          kind: "success",
          title: `Langkah 5: Mengeringkan Garam antara Dua Kertas Turas...<span class="bi-en">Step 5: Drying Salt between Two Filter Papers...</span>`,
          text: `Baki turasan ${salt.formula} ditekan perlahan di antara dua helai kertas turas kering untuk menghasilkan garam tulen kering.<span class="bi-en">The ${salt.formula} residue is gently pressed between two sheets of dry filter paper to obtain pure dry salt.</span>`
        };
      }
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const salt = getSalt();
      const busy = state.activeAnim !== "none";

      saltBar.innerHTML = ["BaSO4", "PbI2"].map((id) => {
        const s = SALTS[id];
        const done = !!state.completed[id];
        const swCol = id === "BaSO4" ? "#f8fafc" : "#facc15";
        return `
          <button type="button" class="isl3d-salt-btn ${state.saltId === id ? "active" : ""} ${done ? "done" : ""}" data-salt="${id}">
            <div>
              <div>${s.formula} — ${s.name} <em class="bi-en-inline">${s.nameEn}</em> ${done ? "✅" : ""}</div>
              <div style="font-size:0.66rem;opacity:0.86;margin-top:2px;">${s.reag1} + ${s.reag2} → ${s.precipColorName} <em class="bi-en-inline">${s.precipColorNameEn}</em></div>
            </div>
            <span class="isl3d-swatch" style="background:${swCol};"></span>
          </button>
        `;
      }).join("");

      saltBar.querySelectorAll(".isl3d-salt-btn").forEach((b) => {
        b.addEventListener("click", () => {
          if (state.activeAnim === "none") resetSalt(b.dataset.salt);
        });
      });

      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${salt.formula} (${salt.precipColorName} <em class="bi-en-inline">${salt.precipColorNameEn}</em>)</div>
        <div style="font-size:0.67rem;color:#fde68a;">25.0 cm³ ${salt.reag1} + 25.0 cm³ ${salt.reag2} (${salt.concUnit})</div>
      `;

      const tagNames = [
        "L1: Sukat <em class=\"bi-en-inline\">Measure</em>",
        "L2: Mendak <em class=\"bi-en-inline\">Precipitate</em>",
        "L3: Turas <em class=\"bi-en-inline\">Filter</em>",
        "L4: Bilas <em class=\"bi-en-inline\">Rinse</em>",
        "L5: Kering <em class=\"bi-en-inline\">Dry</em>"
      ];
      stepTags.innerHTML = tagNames.map((nm, idx) => {
        const n = idx + 1;
        const cls = state.step >= n ? "done" : (state.step === n - 1 ? "active" : "");
        return `<div class="isl3d-step-tag ${cls}">${nm}</div>`;
      }).join("");

      feedbackSlot.innerHTML = `
        <div class="isl3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      const otherId = state.saltId === "BaSO4" ? "PbI2" : "BaSO4";

      actionCard.innerHTML = `
        <h4>Prosedur 5 Langkah KSSM: Penyediaan ${salt.formula}<span class="bi-en">5-Step KSSM Procedure: Preparation of ${salt.formula}</span></h4>
        <div class="isl3d-btn-stack">
          <button type="button" data-step="1" class="isl3d-btn ${state.step >= 1 ? "isl3d-btn-primary" : "isl3d-btn-blue"}" ${busy || state.step !== 0 ? "disabled" : ""}>
            <span>${state.step >= 1 ? "✅" : "1️⃣"} Langkah 1: Sukat 25.0 cm³ ${salt.reag1} (${salt.concLabel}) ke Bikar <em class="bi-en-inline">Step 1: Measure 25.0 cm³ ${salt.reag1} (${salt.concLabel}) into Beaker</em></span>
          </button>
          <button type="button" data-step="2" class="isl3d-btn ${state.step >= 2 ? "isl3d-btn-primary" : "isl3d-btn-amber"}" ${busy || state.step !== 1 ? "disabled" : ""}>
            <span>${state.step >= 2 ? "✅" : "2️⃣"} Langkah 2: Tambah 25.0 cm³ ${salt.reag2} (${salt.concLabel}) &amp; Kacau <em class="bi-en-inline">Step 2: Add 25.0 cm³ ${salt.reag2} (${salt.concLabel}) &amp; Stir (Precipitation)</em></span>
          </button>
          <button type="button" data-step="3" class="isl3d-btn ${state.step >= 3 ? "isl3d-btn-primary" : "isl3d-btn-blue"}" ${busy || state.step !== 2 ? "disabled" : ""}>
            <span>${state.step >= 3 ? "✅" : "3️⃣"} Langkah 3: Penurasan (Asingkan Baki &amp; Hasil Turasan) <em class="bi-en-inline">Step 3: Filtration (Separate Residue &amp; Filtrate)</em></span>
          </button>
          <button type="button" data-step="4" class="isl3d-btn ${state.step >= 4 ? "isl3d-btn-primary" : "isl3d-btn-blue"}" ${busy || state.step !== 3 ? "disabled" : ""}>
            <span>${state.step >= 4 ? "✅" : "4️⃣"} Langkah 4: Bilas Baki Turasan dengan Air Suling <em class="bi-en-inline">Step 4: Rinse Residue with Distilled Water</em></span>
          </button>
          <button type="button" data-step="5" class="isl3d-btn ${state.step >= 5 ? "isl3d-btn-primary" : "isl3d-btn-amber"}" ${busy || state.step !== 4 ? "disabled" : ""}>
            <span>${state.step >= 5 ? "✅" : "5️⃣"} Langkah 5: Keringkan antara Dua Kertas Turas <em class="bi-en-inline">Step 5: Dry between Two Filter Papers</em></span>
          </button>
        </div>
        ${state.step === 5 ? `
          <div class="isl3d-btn-stack">
            <button type="button" id="isl3dSwitchBtn" class="isl3d-btn isl3d-btn-blue">
              <span>🔄 Cuba Sediakan Garam Lain: ${SALTS[otherId].formula} (${SALTS[otherId].precipColorName}) <em class="bi-en-inline">Try Preparing Another Salt: ${SALTS[otherId].formula} (${SALTS[otherId].precipColorNameEn})</em></span>
            </button>
          </div>
        ` : ""}
      `;

      actionCard.querySelectorAll("button[data-step]").forEach((btn) => {
        btn.addEventListener("click", () => runStep(Number(btn.dataset.step)));
      });
      const swBtn = actionCard.querySelector("#isl3dSwitchBtn");
      if (swBtn) swBtn.addEventListener("click", () => resetSalt(otherId));

      if (state.step === 5 || Object.keys(state.completed).length > 0) {
        const showSalt = state.step === 5 ? salt : SALTS[Object.keys(state.completed)[0]];
        summarySlot.innerHTML = `
          <div class="isl3d-summary">
            <strong style="color:#6ee7b7;font-size:0.94rem;">🏆 Rumusan &amp; Persamaan Kimia Seimbang: Penyediaan ${showSalt.formula} (${showSalt.name})<span class="bi-en">Summary &amp; Balanced Chemical Equations: Preparation of ${showSalt.formula} (${showSalt.nameEn})</span></strong>
            <div class="isl3d-eq-grid">
              <div class="isl3d-eq-box">
                <div style="font-size:0.72rem;color:#94a3b8;font-weight:700;">PERSAMAAN KIMIA SEIMBANG (PENGURAIAN GANDA DUA)<span class="bi-en">BALANCED CHEMICAL EQUATION (DOUBLE DECOMPOSITION)</span></div>
                <span class="isl3d-eq-code">${showSalt.chemEq} <em class="bi-en-inline" style="color:#cbd5e1;font-weight:600;">(${showSalt.chemEqEn})</em></span>
              </div>
              <div class="isl3d-eq-box">
                <div style="font-size:0.72rem;color:#94a3b8;font-weight:700;">PERSAMAAN ION<span class="bi-en">IONIC EQUATION</span></div>
                <span class="isl3d-eq-code">${showSalt.ionicEq} <em class="bi-en-inline" style="color:#cbd5e1;font-weight:600;">(${showSalt.ionicEqEn})</em></span>
              </div>
            </div>
            <div class="isl3d-alert info" style="margin-top:10px;">
              <strong>📌 Konsep Penting KSSM (SP 6.9.3): <em class="bi-en-inline">Key KSSM Concept (LS 6.9.3)</em></strong>
              Garam tak terlarutkan disediakan dengan mencampurkan <strong>dua larutan akueus garam terlarutkan</strong> (satu mengandungi kation, satu mengandungi anion garam sasaran). <strong>Baki turasan</strong> ialah mendakan ${showSalt.formula} (${showSalt.precipColorName.toLowerCase()}), manakala <strong>hasil turasan</strong> ialah larutan jernih ${showSalt.filtrateFormula}. Baki turasan mesti <strong>dibilas dengan air suling</strong> untuk menyingkirkan bendasing ${showSalt.filtrateIons} sebelum dikeringkan di antara dua helai kertas turas.
              <span class="bi-en">An insoluble salt is prepared by mixing <strong>two aqueous solutions of soluble salts</strong> (one containing the cation, one containing the anion of the target salt). The <strong>residue</strong> is the ${showSalt.formula} precipitate (${showSalt.precipColorNameEn.toLowerCase()}), while the <strong>filtrate</strong> is clear ${showSalt.filtrateFormulaEn} solution. The residue must be <strong>rinsed with distilled water</strong> to remove ${showSalt.filtrateIonsEn} impurities before drying between two sheets of filter paper.</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#isl3dResetBtn").addEventListener("click", () => resetSalt(state.saltId));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const salt = getSalt();

      if (state.activeAnim === "step1") {
        state.animT = Math.min(1, state.animT + dt * 0.45);
        const p = state.animT;
        if (p < 0.25) {
          const k = p / 0.25;
          cyl1Wrap.position.lerpVectors(cyl1Home, cylPourPos, k);
          cyl1Wrap.rotation.z = -k * 0.95;
        } else if (p < 0.78) {
          const k = (p - 0.25) / 0.53;
          cyl1Wrap.position.copy(cylPourPos);
          cyl1Wrap.rotation.z = -0.95;
          cyl1.setFillFraction(0.88 * (1 - k));
          beaker.setLiquidState(0.42 * k, clearColor, 0.44);
          pourStream.visible = true;
          pourMat.color.setHex(0xdbeafe);
          pourStream.position.set(-1.05, 1.05, 0.25);
        } else {
          const k = (p - 0.78) / 0.22;
          pourStream.visible = false;
          cyl1Wrap.position.lerpVectors(cylPourPos, cyl1Home, k);
          cyl1Wrap.rotation.z = -0.95 * (1 - k);
          if (p >= 1) {
            state.activeAnim = "none";
            state.step = 1;
            cyl1Wrap.position.copy(cyl1Home);
            cyl1Wrap.rotation.set(0, 0, 0);
            cyl1.setFillFraction(0);
            beaker.setLiquidState(0.42, clearColor, 0.44);
            state.feedback = {
              kind: "success",
              title: `Langkah 1 Selesai: 25.0 cm³ ${salt.reag1} (${salt.concUnit}) di dalam Bikar<span class="bi-en">Step 1 Complete: 25.0 cm³ of ${salt.reag1} (${salt.concUnit}) in Beaker</span>`,
              text: `Teruskan ke Langkah 2 untuk menambahkan 25.0 cm³ ${salt.reag2} (${salt.concUnit}) dan mengacau campuran.<span class="bi-en">Proceed to Step 2 to add 25.0 cm³ of ${salt.reag2} (${salt.concUnit}) and stir the mixture.</span>`
            };
            renderUI();
          }
        }
        hudK.textContent = "LANGKAH 1 • SUKAT / STEP 1 • MEASURE";
        hudV.textContent = `Tuang / Pour ${salt.reag1}`;
      }

      if (state.activeAnim === "step2") {
        state.animT = Math.min(1, state.animT + dt * 0.32);
        const p = state.animT;
        const mixCol = new THREE.Color(salt.mixtureHex);

        if (p < 0.18) {
          const k = p / 0.18;
          cyl2Wrap.position.lerpVectors(cyl2Home, cylPourPos, k);
          cyl2Wrap.rotation.z = -k * 0.95;
        } else if (p < 0.56) {
          const k = (p - 0.18) / 0.38;
          cyl2Wrap.position.copy(cylPourPos);
          cyl2Wrap.rotation.z = -0.95;
          cyl2.setFillFraction(0.88 * (1 - k));
          pourStream.visible = true;
          pourMat.color.setHex(0xe0f2fe);
          pourStream.position.set(-1.05, 1.05, 0.25);
          tmpColor.copy(clearColor).lerp(mixCol, Math.min(1, k * 1.35));
          beaker.setLiquidState(0.42 + 0.42 * k, tmpColor, 0.44 + k * 0.50);
          beaker.setExcessPowder(k * 0.65);
        } else if (p < 0.88) {
          pourStream.visible = false;
          cyl2Wrap.position.lerp(cyl2Home, 0.22);
          cyl2Wrap.rotation.z *= 0.78;
          const k = (p - 0.56) / 0.32;
          const ang = k * Math.PI * 8;
          glassRod.group.rotation.set(0, 0, -0.06);
          glassRod.group.position.set(beakerHome.x + Math.cos(ang) * 0.18, 0.18, beakerHome.z + Math.sin(ang) * 0.18);
          beaker.setLiquidState(0.84, mixCol, 0.94);
          beaker.setExcessPowder(0.65 + k * 0.35);
        } else if (p < 0.93) {
          // Angkat rod kaca menegak ke y = 1.28 dahulu sebelum memutar mendatar keluar dari bikar
          const u = (p - 0.88) / 0.05;
          cyl2Wrap.position.lerp(cyl2Home, 0.30);
          cyl2Wrap.rotation.z *= 0.65;
          glassRod.group.rotation.set(0, 0, -0.06);
          glassRod.group.position.set(beakerHome.x, 0.18 + u * (1.28 - 0.18), beakerHome.z);
        } else {
          const u = (p - 0.93) / 0.07;
          cyl2Wrap.position.lerp(cyl2Home, 0.35);
          cyl2Wrap.rotation.z *= 0.5;
          glassRod.group.position.lerpVectors(rodLiftPos, rodHome, u);
          glassRod.group.rotation.set(0, 0, -0.06 + u * (Math.PI / 2 + 0.06));
          if (p >= 1) {
            state.activeAnim = "none";
            state.step = 2;
            cyl2Wrap.position.copy(cyl2Home);
            cyl2Wrap.rotation.set(0, 0, 0);
            cyl2.setFillFraction(0);
            glassRod.group.position.copy(rodHome);
            glassRod.group.rotation.set(0, 0, Math.PI / 2);
            beaker.setLiquidState(0.84, mixCol, 0.94);
            beaker.setExcessPowder(1.0);
            state.feedback = {
              kind: "success",
              title: `Pemendakan Berlaku: ${salt.precipColorName} ${salt.formula} Terbentuk!<span class="bi-en">Precipitation Occurred: ${salt.precipColorNameEn} ${salt.formula} Formed!</span>`,
              text: `Campuran menjadi pekat kerana ${salt.formula}(p) tidak larut dalam air. Teruskan ke Langkah 3 untuk menuras campuran.<span class="bi-en">The mixture becomes cloudy/thick because ${salt.formula}(s) is insoluble in water. Proceed to Step 3 to filter the mixture.</span>`
            };
            renderUI();
          }
        }
        hudK.textContent = "LANGKAH 2 • PEMENDAKAN / STEP 2 • PRECIPITATION";
        hudV.textContent = `${salt.precipColorName} / ${salt.precipColorNameEn} (${salt.formula})`;
      }

      if (state.activeAnim === "step3") {
        state.animT = Math.min(1, state.animT + dt * 0.28);
        const p = state.animT;
        const mixCol = new THREE.Color(salt.mixtureHex);

        if (p < 0.20) {
          const k = p / 0.20;
          beaker.group.position.lerpVectors(beakerHome, beakerPourPos, k);
          beaker.group.rotation.z = -k * 0.95;
        } else if (p < 0.82) {
          const k = (p - 0.20) / 0.62;
          beaker.group.position.copy(beakerPourPos);
          beaker.group.rotation.z = -0.95;
          pourStream.visible = true;
          pourMat.color.setHex(salt.mixtureHex);
          pourStream.position.set(0.73, 1.92, 0.0);
          beaker.setLiquidState(0.84 * (1 - k), mixCol, 0.94);
          beaker.setExcessPowder(1 - k);
          filterPaper.setResidue(k);
          flask.setLiquidVolume(42 * k);
          flask.setLiquidAppearance(clearColor, 0.38);

          // Titisan hasil turasan jernih jatuh dari batang corong (y = 0.88) ke kelalang kon
          dripDrop.visible = true;
          const dp = (k * 6) % 1;
          dripDrop.position.set(0.75, 0.88 - dp * 0.52, 0.0);
        } else {
          pourStream.visible = false;
          dripDrop.visible = false;
          const k = (p - 0.82) / 0.18;
          beaker.group.position.lerpVectors(beakerPourPos, beakerHome, k);
          beaker.group.rotation.z = -0.95 * (1 - k);
          if (p >= 1) {
            state.activeAnim = "none";
            state.step = 3;
            beaker.group.position.copy(beakerHome);
            beaker.group.rotation.set(0, 0, 0);
            beaker.setLiquidState(0, clearColor, 0.4);
            beaker.setExcessPowder(0);
            filterPaper.setResidue(1.0);
            flask.setLiquidVolume(42);
            state.feedback = {
              kind: "success",
              title: `Penurasan Selesai: Baki Turasan ${salt.formula} Terperangkap!<span class="bi-en">Filtration Complete: ${salt.formula} Residue Trapped!</span>`,
              text: `${salt.precipColorName} ${salt.formula} kekal pada kertas turas manakala larutan tidak berwarna ${salt.filtrateFormula} menitis ke dalam kelalang kon. Seterusnya, bilas baki turasan dengan air suling (Langkah 4).<span class="bi-en">${salt.precipColorNameEn} ${salt.formula} remains on the filter paper while colourless ${salt.filtrateFormulaEn} solution drips into the conical flask. Next, rinse the residue with distilled water (Step 4).</span>`
            };
            renderUI();
          }
        }
        hudK.textContent = "LANGKAH 3 • PENURASAN / STEP 3 • FILTRATION";
        hudV.textContent = "Turas Baki & Hasil / Filter Residue & Filtrate";
      }

      if (state.activeAnim === "step4") {
        state.animT = Math.min(1, state.animT + dt * 0.36);
        const p = state.animT;

        if (p < 0.22) {
          const k = p / 0.22;
          washBottle.group.position.lerpVectors(wbHome, wbSprayPos, k);
        } else if (p < 0.80) {
          const k = (p - 0.22) / 0.58;
          washBottle.group.position.set(wbSprayPos.x, wbSprayPos.y + Math.sin(elapsed * 4) * 0.04, Math.cos(elapsed * 3) * 0.05);
          washBottle.setSpraying(true);
          dripDrop.visible = true;
          const dp = (k * 5) % 1;
          dripDrop.position.set(0.75, 0.88 - dp * 0.52, 0.0);
          flask.setLiquidVolume(42 + 14 * k);
        } else {
          washBottle.setSpraying(false);
          dripDrop.visible = false;
          const k = (p - 0.80) / 0.20;
          washBottle.group.position.lerpVectors(wbSprayPos, wbHome, k);
          if (p >= 1) {
            state.activeAnim = "none";
            state.step = 4;
            washBottle.group.position.copy(wbHome);
            flask.setLiquidVolume(56);
            state.feedback = {
              kind: "success",
              title: "Langkah 4 Selesai: Bendasing Terlarut Disingkirkan!<span class=\"bi-en\">Step 4 Complete: Soluble Impurities Removed!</span>",
              text: `Air bilasan telah menyingkirkan sisa ${salt.filtrateIons}. Klik Langkah 5 untuk memindahkan dan mengeringkan mendakan ${salt.formula} di antara dua helai kertas turas.<span class="bi-en">Rinsing water has removed remaining ${salt.filtrateIonsEn}. Click Step 5 to transfer and dry the ${salt.formula} precipitate between two sheets of filter paper.</span>`
            };
            renderUI();
          }
        }
        hudK.textContent = "LANGKAH 4 • BILAS / STEP 4 • RINSE";
        hudV.textContent = "Sembur Air Suling / Spray Distilled Water";
      }

      if (state.activeAnim === "step5") {
        state.animT = Math.min(1, state.animT + dt * 0.36);
        const p = state.animT;
        if (p < 0.25) {
          filterPaper.setResidue(1 - p / 0.25);
          dryStation.setDryState("pressing", 0);
        } else if (p < 0.72) {
          const k = (p - 0.25) / 0.47;
          filterPaper.setResidue(0);
          const pressWave = Math.sin(k * Math.PI);
          dryStation.setDryState("pressing", pressWave);
        } else {
          dryStation.setDryState("done", 0);
          if (p >= 1) {
            state.activeAnim = "none";
            state.step = 5;
            state.completed[salt.id] = true;
            state.feedback = {
              kind: "success",
              title: `Tahniah! Garam Tulen Kering ${salt.formula} Berjaya Disediakan!<span class="bi-en">Congratulations! Pure Dry ${salt.formula} Salt Successfully Prepared!</span>`,
              text: `${salt.precipColorName} ${salt.formula} telah dikeringkan sepenuhnya. Semak persamaan kimia dan persamaan ion seimbang di bahagian rumusan di bawah.<span class="bi-en">${salt.precipColorNameEn} ${salt.formula} has been completely dried. Review the balanced chemical and ionic equations in the summary below.</span>`
            };
            renderUI();
          }
        }
        hudK.textContent = "LANGKAH 5 • KERINGKAN / STEP 5 • DRY";
        hudV.textContent = `Tekan Kertas Turas / Press Filter Paper (${salt.formula})`;
      }

      if (state.activeAnim === "none") {
        hudK.textContent = `PENYEDIAAN / PREPARATION: ${salt.formula}`;
        hudV.textContent = state.step === 5 ? "Selesai / Complete (5/5)" : `Langkah / Step ${state.step + 1} / 5`;
      }

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.6);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerp(camLerp.pos, k * 0.22 + 0.04);
        controls.target.lerp(camLerp.target, k * 0.22 + 0.04);
        if (camLerp.t >= 1) camLerp = null;
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    resetSalt("BaSO4");
    rafId = requestAnimationFrame(animate);

    function onResize() {
      const w = Math.max(280, stageWrap.clientWidth || 560);
      const h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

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

  global.KIMIA_INSOLUBLE_SALT_3D = {
    mountInsolubleSaltLab3D
  };
})(window);
