/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T5 Bab 1 (SP 9.1.2)
   Pertukaran Ion Fe²⁺ ↔ Ion Fe³⁺ (Aktiviti Makmal 1B):
     • Bahagian A (Pengoksidaan Fe²⁺ → Fe³⁺):
       FeSO₄ (hijau muda) + Air Bromin Br₂ → kuning/perang (Fe³⁺)
       Ujian Pengesahan: NaOH → mendakan perang Fe(OH)₃ | KSCN → larutan merah darah
     • Bahagian B (Penurunan Fe³⁺ → Fe²⁺):
       FeCl₃ (perang) + Serbuk Zink (Zn) + panaskan perlahan → hijau muda (Fe²⁺)
       Ujian Pengesahan: Turas + NaOH → mendakan hijau Fe(OH)₂
   Sifar fail .glb luaran & sifar geometri radas kaca baharu — guna semula terus
   daripada ApparatusLibrary (window.KIMIA_APPARATUS_3D).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.45, 2.65, 6.65], target: [0.40, 1.62, 0.0] },
    reaction: { pos: [-0.85, 2.25, 3.35], target: [-0.85, 2.02, 0.0] },
    confirm: { pos: [1.72, 1.48, 2.85], target: [1.68, 0.92, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("iic3d-styles")) return;
    const s = document.createElement("style");
    s.id = "iic3d-styles";
    s.textContent = `
      .iic3d-shell { background: linear-gradient(160deg,#0b1324 0%,#101d35 55%,#0f172a 100%); border: 1px solid rgba(52,211,153,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .iic3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .iic3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(16,185,129,0.18); border: 1px solid rgba(52,211,153,0.5); color: #a7f3d0; }
      .iic3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .iic3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .iic3d-cam-btn.active { background: linear-gradient(135deg,#059669,#10b981); border-color: #6ee7b7; color: #fff; }
      .iic3d-tabs { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .iic3d-tab { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 11px; padding: 9px 12px; font-size: 0.78rem; font-weight: 800; cursor: pointer; text-align: left; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
      .iic3d-tab.active { background: linear-gradient(135deg,#1d4ed8,#0284c7); border-color: #7dd3fc; color: #fff; }
      .iic3d-tab.done { border-color: rgba(52,211,153,0.7); }
      .iic3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .iic3d-grid { grid-template-columns: 1fr; } }
      .iic3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1d3150 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .iic3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .iic3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 7px 10px; font-size: 0.72rem; pointer-events: none; max-width: 220px; }
      .iic3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(52,211,153,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 215px; }
      .iic3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .iic3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .iic3d-steps { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 6px; }
      .iic3d-step-tag { text-align: center; font-size: 0.68rem; font-weight: 800; padding: 5px 6px; border-radius: 8px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.2); }
      .iic3d-step-tag.active { background: rgba(56,189,248,0.2); color: #bae6fd; border-color: rgba(56,189,248,0.62); }
      .iic3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .iic3d-card { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .iic3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .iic3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.48; }
      .iic3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: transform 0.12s ease; }
      .iic3d-btn:hover:not(:disabled) { transform: translateY(-1px); }
      .iic3d-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .iic3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .iic3d-btn-emerald { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .iic3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .iic3d-btn-flame { background: linear-gradient(135deg,#ea580c,#f97316); color: #fff; }
      .iic3d-btn-crimson { background: linear-gradient(135deg,#991b1b,#dc2626); color: #fff; }
      .iic3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .iic3d-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .iic3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .iic3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .iic3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .iic3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .iic3d-obs-list { margin: 8px 0 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 0.74rem; }
      .iic3d-obs-list li { background: rgba(30,41,59,0.72); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 6px 8px; color: #e2e8f0; }
      .iic3d-summary { margin-top: 14px; background: rgba(9,15,30,0.94); border: 1px solid rgba(52,211,153,0.48); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .iic3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; min-width: 600px; }
      .iic3d-table th, .iic3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 8px; text-align: left; vertical-align: top; }
      .iic3d-table th { background: rgba(30,41,59,0.95); color: #f8fafc; font-weight: 800; }
    `;
    document.head.appendChild(s);
  }

  function mountIronIonConversionLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="iic3d-shell"><div class="iic3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      part: "A", // "A" (Fe2+ -> Fe3+) | "B" (Fe3+ -> Fe2+)
      // step: 0 = sedia, 1 = bahan diisi, 2 = tindak balas selesai, 3 = ujian pengesahan selesai
      step: 0,
      reacting: false,
      reactProg: 0,
      shakeTime: 0,
      confirmMode: "none", // "none" | "naoh" | "kscn"
      confirming: false,
      confirmProg: 0,
      naohTested: false,
      kscnTested: false,
      completedA: false,
      completedB: false,
      feedback: {
        kind: "info",
        title: "Bahagian A — Langkah 1: Tuang Larutan FeSO₄ 0.5 M Baharu Disediakan<span class=\"bi-en\">Part A — Step 1: Pour Freshly Prepared 0.5 M FeSO₄ Solution</span>",
        text: "Masukkan 2.0 cm³ larutan ferum(II) sulfat 0.5 mol dm⁻³ (hijau muda) baharu disediakan ke dalam tabung didih.<span class=\"bi-en\">Pour 2.0 cm³ of freshly prepared 0.5 mol dm⁻³ iron(II) sulphate solution (pale green) into the boiling tube.</span>"
      }
    };

    container.innerHTML = `
      <div class="iic3d-shell">
        <div class="iic3d-head">
          <div>
            <span class="iic3d-pill">Amali Wajib T5 Bab 1 • Simulasi 3D (SP 9.1.2 • Aktiviti Makmal 1B) <em class="bi-en-inline">Compulsory F5 Ch. 1 • 3D Simulation (LS 9.1.2 • Lab Activity 1B)</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Pertukaran Ion Ferum(II) Fe²⁺ ↔ Ion Ferum(III) Fe³⁺<span class="bi-en">Conversion of Iron(II) Ion Fe²⁺ ↔ Iron(III) Ion Fe³⁺</span></h3>
          </div>
          <div class="iic3d-cam-bar">
            <button type="button" class="iic3d-cam-btn active" data-cam="overview">🔬 Pandangan Penuh <em class="bi-en-inline">Full View</em></button>
            <button type="button" class="iic3d-cam-btn" data-cam="reaction">🧪 Zum Tabung Tindak Balas <em class="bi-en-inline">Zoom Reaction Tube</em></button>
            <button type="button" class="iic3d-cam-btn" data-cam="confirm">💧 Zum Ujian Pengesahan <em class="bi-en-inline">Zoom Confirmatory Test</em></button>
          </div>
        </div>

        <div class="iic3d-tabs">
          <button type="button" class="iic3d-tab active" data-part="A" id="iicTabA">
            <span><strong>Bahagian A:</strong> Pengoksidaan Fe²⁺ → Fe³⁺ <small style="opacity:0.8;">(Air Bromin, Br₂)</small><span class="bi-en">Part A: Oxidation of Fe²⁺ → Fe³⁺ (Bromine Water, Br₂)</span></span>
            <span id="iicStatusA">⏳</span>
          </button>
          <button type="button" class="iic3d-tab" data-part="B" id="iicTabB">
            <span><strong>Bahagian B:</strong> Penurunan Fe³⁺ → Fe²⁺ <small style="opacity:0.8;">(Serbuk Zink, Zn)</small><span class="bi-en">Part B: Reduction of Fe³⁺ → Fe²⁺ (Zinc Powder, Zn)</span></span>
            <span id="iicStatusB">⏳</span>
          </button>
        </div>

        <div class="iic3d-grid">
          <div class="iic3d-stage" id="iicStageWrap">
            <div class="iic3d-badge-left" id="iicBadgeLeft"></div>
            <div class="iic3d-hud">
              <div style="font-size:0.62rem;color:#6ee7b7;font-weight:800;" id="iicHudK">BAHAGIAN A • PENGOKSIDAAN / PART A • OXIDATION</div>
              <div id="iicHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.84rem;font-weight:800;color:#f8fafc;">Fe²⁺ → Fe³⁺</div>
            </div>
            <div class="iic3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Lengkapkan Bahagian A (Fe²⁺ → Fe³⁺) &amp; Bahagian B (Fe³⁺ → Fe²⁺) untuk membuka rumusan lengkap <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Complete Part A (Fe²⁺ → Fe³⁺) &amp; Part B (Fe³⁺ → Fe²⁺) to unlock the full summary</em></div>
          </div>

          <div class="iic3d-panel">
            <div class="iic3d-steps" id="iicStepTags"></div>
            <div id="iicFeedbackSlot"></div>
            <div class="iic3d-card" id="iicActionCard"></div>
            <div class="iic3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula bahagian semasa <em class="bi-en-inline">Reset current part</em></span>
              <button type="button" id="iicResetBtn" class="iic3d-btn iic3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="iicSummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#iicStageWrap");
    const badgeLeft = container.querySelector("#iicBadgeLeft");
    const hudK = container.querySelector("#iicHudK");
    const hudV = container.querySelector("#iicHudV");
    const stepTags = container.querySelector("#iicStepTags");
    const feedbackSlot = container.querySelector("#iicFeedbackSlot");
    const actionCard = container.querySelector("#iicActionCard");
    const summarySlot = container.querySelector("#iicSummarySlot");
    const tabA = container.querySelector("#iicTabA");
    const tabB = container.querySelector("#iicTabB");
    const statusA = container.querySelector("#iicStatusA");
    const statusB = container.querySelector("#iicStatusB");

    // ======================== 3D SCENE SETUP ========================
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
    renderer.toneMappingExposure = 1.16;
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
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4.6, 8.8, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x34d399, 0.42);
    rimLight.position.set(-5.0, 4.4, -3.8);
    scene.add(rimLight);

    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Kaki Retort & Penunu Bunsen di sebelah kiri (x = -0.85)
    // Skala 1.14 memberi r_dalam rahang = 0.197 yang memeluk mainTube (rOut = 0.201) dengan kemas & tapak bebas penunu Bunsen
    const retort = APP.createRetortStand();
    retort.group.scale.set(1.14, 0.44, 1.14);
    retort.group.position.set(-0.85, 0.0, 0.0);
    scene.add(retort.group);

    const burner = APP.createBunsenBurner();
    burner.group.position.set(-0.85, 0.0, 0.0);
    burner.group.scale.setScalar(0.72);
    scene.add(burner.group);

    // 2. Tabung Uji Tindak Balas Utama (guna semula createInvertedTestTube tegak)
    const mainPivot = new THREE.Group();
    const MAIN_BASE_POS = new THREE.Vector3(-0.85, 1.42, 0.0);
    mainPivot.position.copy(MAIN_BASE_POS);
    const mainTube = APP.createInvertedTestTube("TabungUtama");
    mainTube.group.rotation.z = Math.PI;
    mainTube.group.scale.setScalar(1.22);
    mainTube.group.position.set(0, 2.01, 0);
    mainTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    mainPivot.add(mainTube.group);

    // Cecair dalam tabung uji utama
    const mainLiqMat = new THREE.MeshPhysicalMaterial({
      color: 0x86efac,
      roughness: 0.14,
      transparent: true,
      opacity: 0.64,
      depthWrite: false
    });
    const mainLiqCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.158, 0.78, 24), mainLiqMat);
    mainLiqCyl.position.set(0, 0.57, 0);
    mainLiqCyl.visible = false;
    mainLiqCyl.renderOrder = 3;
    mainPivot.add(mainLiqCyl);

    const mainLiqBot = new THREE.Mesh(
      new THREE.SphereGeometry(0.158, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      mainLiqMat
    );
    mainLiqBot.position.set(0, 0.18, 0);
    mainLiqBot.visible = false;
    mainLiqBot.renderOrder = 3;
    mainPivot.add(mainLiqBot);

    // Serbuk Zink (Zn) kelabu di dasar tabung uji utama (Bahagian B)
    const znGroup = new THREE.Group();
    const znMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.65, metalness: 0.68 });
    const znMound = new THREE.Mesh(new THREE.SphereGeometry(0.148, 18, 12, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52), znMat);
    znMound.position.set(0, 0.19, 0);
    znGroup.add(znMound);
    for (let i = 0; i < 10; i++) {
      const g = new THREE.Mesh(new THREE.DodecahedronGeometry(0.028, 0), znMat);
      const a = (i / 10) * Math.PI * 2;
      g.position.set(Math.cos(a) * 0.065, 0.21 + (i % 3) * 0.02, Math.sin(a) * 0.065);
      znGroup.add(g);
    }
    znGroup.visible = false;
    mainPivot.add(znGroup);

    // Buih halus semasa pemanasan dengan serbuk Zn
    const bubbles = [];
    const bubGeo = new THREE.SphereGeometry(0.022, 10, 8);
    const bubMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.72 });
    for (let i = 0; i < 10; i++) {
      const b = new THREE.Mesh(bubGeo, bubMat);
      b.visible = false;
      b.userData = { p: i / 10, ox: Math.sin(i * 2.1) * 0.06, oz: Math.cos(i * 1.7) * 0.06 };
      mainPivot.add(b);
      bubbles.push(b);
    }

    scene.add(mainPivot);

    const lblMain = APP.createLabelSign("Tabung Didih / Boiling Tube", "FeSO₄ 0.5 M (Hijau / Green)", {
      width: 1.32,
      height: 0.42,
      borderColor: "#38bdf8"
    });
    lblMain.mesh.position.set(-1.82, 3.45, 0.0);
    scene.add(lblMain.mesh);

    const lblBurner = APP.createLabelSign("Penunu Bunsen / Burner", "Panaskan Perlahan / Heat Gently", {
      width: 1.06,
      height: 0.34,
      borderColor: "#fb923c"
    });
    lblBurner.mesh.position.set(-0.85, 0.19, 0.88);
    lblBurner.mesh.rotation.x = -0.35;
    scene.add(lblBurner.mesh);

    // 3. Botol Penitis Air Bromin (Br₂) di sebelah tabung utama (Bahagian A)
    const br2Bottle = APP.createDropperBottle("Air Bromin / Bromine", "Br₂(ak/aq)", 0xd97706);
    br2Bottle.group.position.set(0.28, 0.0, 0.22);
    br2Bottle.group.scale.setScalar(0.92);
    scene.add(br2Bottle.group);

    const lblBr2 = APP.createLabelSign("Air Bromin / Bromine Water", "Br₂ (Pengoksidaan / Oxidation)", {
      width: 0.98,
      height: 0.34,
      borderColor: "#f59e0b"
    });
    lblBr2.mesh.position.set(0.28, 0.19, 0.88);
    lblBr2.mesh.rotation.x = -0.35;
    scene.add(lblBr2.mesh);

    const br2Drops = [];
    for (let i = 0; i < 4; i++) {
      const d = APP.createDropletMesh(0xb45309, 0.032);
      d.userData = { p: i / 4 };
      scene.add(d);
      br2Drops.push(d);
    }

    // 4. Stesen Ujian Pengesahan di sebelah kanan (x = 1.65)
    const confirmStation = new THREE.Group();
    confirmStation.position.set(1.65, 0.0, 0.0);
    scene.add(confirmStation);

    const rackMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.28 });
    const rBase = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.65), rackMat);
    rBase.position.y = 0.04;
    rBase.receiveShadow = true;
    confirmStation.add(rBase);
    [-0.38, 0.38].forEach((px) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 12), rackMat);
      p.position.set(px, 0.48, 0);
      confirmStation.add(p);
    });
    const rTop = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.06, 0.38), rackMat);
    rTop.position.set(0, 0.88, 0);
    confirmStation.add(rTop);

    const confTubePivot = new THREE.Group();
    confTubePivot.position.set(0, 0.08, 0);
    const confTube = APP.createInvertedTestTube("TabungPengesahan");
    confTube.group.rotation.z = Math.PI;
    confTube.group.scale.setScalar(1.14);
    confTube.group.position.set(0, 1.88, 0);
    confTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    confTubePivot.add(confTube.group);

    // Cecair sampel dalam tabung uji pengesahan
    const confLiqMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97706,
      roughness: 0.14,
      transparent: true,
      opacity: 0.64,
      depthWrite: false
    });
    const confLiqCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.146, 0.70, 22), confLiqMat);
    confLiqCyl.position.set(0, 0.52, 0);
    confLiqCyl.visible = false;
    confLiqCyl.renderOrder = 3;
    confTubePivot.add(confLiqCyl);

    const confLiqBot = new THREE.Mesh(
      new THREE.SphereGeometry(0.146, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      confLiqMat
    );
    confLiqBot.position.set(0, 0.17, 0);
    confLiqBot.visible = false;
    confLiqBot.renderOrder = 3;
    confTubePivot.add(confLiqBot);

    // Mendakan (Fe(OH)₃ perang ATAU Fe(OH)₂ hijau)
    const pptMat = new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      roughness: 0.88,
      metalness: 0.04,
      transparent: true,
      opacity: 0.0
    });
    const pptGroup = new THREE.Group();
    const pptCore = new THREE.Mesh(new THREE.CylinderGeometry(0.144, 0.136, 0.30, 22), pptMat);
    pptCore.position.set(0, 0.29, 0);
    pptGroup.add(pptCore);
    const pptBot = new THREE.Mesh(
      new THREE.SphereGeometry(0.136, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      pptMat
    );
    pptBot.position.set(0, 0.16, 0);
    pptGroup.add(pptBot);
    for (let i = 0; i < 14; i++) {
      const fl = new THREE.Mesh(new THREE.DodecahedronGeometry(0.036, 0), pptMat);
      const a = (i / 14) * Math.PI * 2;
      fl.position.set(Math.cos(a) * (0.04 + (i % 3) * 0.035), 0.36 + (i % 4) * 0.07, Math.sin(a) * (0.04 + (i % 3) * 0.035));
      pptGroup.add(fl);
    }
    pptGroup.visible = false;
    confTubePivot.add(pptGroup);
    confirmStation.add(confTubePivot);

    // Botol Penitis NaOH
    const naohBottle = APP.createDropperBottle("NaOH(ak/aq)", "2.0 M", 0x3b82f6);
    naohBottle.group.position.set(0.95, 0.0, 0.15);
    naohBottle.group.scale.setScalar(0.9);
    confirmStation.add(naohBottle.group);

    // Botol Penitis KSCN (untuk ujian pilihan merah darah Fe³⁺ pada Bahagian A)
    const kscnBottle = APP.createDropperBottle("KSCN(ak/aq)", "Ujian / Test", 0xef4444);
    kscnBottle.group.position.set(0.95, 0.0, -0.78);
    kscnBottle.group.scale.setScalar(0.88);
    confirmStation.add(kscnBottle.group);

    const confDrops = [];
    for (let i = 0; i < 4; i++) {
      const dm = APP.createDropletMesh(0xe0f2fe, 0.03);
      dm.userData = { p: i / 4 };
      confirmStation.add(dm);
      confDrops.push(dm);
    }

    const lblConfirm = APP.createLabelSign("Pengesahan / Confirmatory", "Ujian / Test NaOH / KSCN", {
      width: 1.32,
      height: 0.42,
      borderColor: "#34d399"
    });
    lblConfirm.mesh.position.set(0.08, 3.25, 0.0);
    confirmStation.add(lblConfirm.mesh);

    const lblNaOH = APP.createLabelSign("NaOH 2.0 M", "Mendakan / Ppt Fe(OH)ₙ", {
      width: 1.02,
      height: 0.34,
      borderColor: "#60a5fa"
    });
    lblNaOH.mesh.position.set(0.95, 0.19, 0.78);
    lblNaOH.mesh.rotation.x = -0.35;
    confirmStation.add(lblNaOH.mesh);

    const lblKSCN = APP.createLabelSign("KSCN (ak/aq)", "Ujian Fe³⁺ (Merah / Red)", {
      width: 1.02,
      height: 0.34,
      borderColor: "#f87171"
    });
    lblKSCN.mesh.position.set(0.95, 1.72, -0.78);
    confirmStation.add(lblKSCN.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(br2Bottle.dropperGroup, {
      offset: [0.06, 0.44, 0.04],
      rot: [0.10, 0.18, -0.10],
      pose: "pinch",
      scale: 0.85,
      priority: 5,
      activeFn: () => state.reacting && state.part === "A" && state.reactProg < 0.70
    });
    autoHand.register(naohBottle.dropperGroup, {
      offset: [0.06, 0.44, 0.04],
      rot: [0.10, 0.18, -0.10],
      pose: "pinch",
      scale: 0.85,
      priority: 5,
      activeFn: () => state.confirming && state.confirmMode === "naoh" && state.confirmProg < 0.78
    });
    autoHand.register(kscnBottle.dropperGroup, {
      offset: [0.06, 0.44, 0.04],
      rot: [0.10, 0.18, -0.10],
      pose: "pinch",
      scale: 0.85,
      priority: 5,
      activeFn: () => state.confirming && state.confirmMode === "kscn" && state.confirmProg < 0.78
    });
    autoHand.register(mainPivot, {
      offset: [0.22, 1.50, 0.05],
      rot: [0.08, 0.15, 0.05],
      pose: "grip",
      scale: 0.88,
      priority: 3,
      activeFn: () => state.reacting && state.reactProg > 0.35 && state.reactProg < 0.94 && (state.part === "B" || state.reactProg >= 0.70)
    });
    autoHand.register(burner.group, {
      offset: [0.22, 0.36, 0.16],
      rot: [0.12, 0.18, -0.10],
      pose: "press",
      scale: 0.84,
      priority: 1
    });

    // Warna kimia tepat KSSM
    const COL_FE2 = new THREE.Color(0x86efac); // Hijau muda Fe²⁺
    const COL_FE3 = new THREE.Color(0xb45309); // Kuning / Perang Fe³⁺
    const COL_BLOOD = new THREE.Color(0x991b1b); // Merah darah [Fe(SCN)]²⁺
    const COL_PPT_FE3 = new THREE.Color(0x7c2d12); // Mendakan perang Fe(OH)₃
    const COL_PPT_FE2 = new THREE.Color(0x15803d); // Mendakan hijau Fe(OH)₂

    // ======================== CAMERA LERP ========================
    let camLerp = null;
    function setCameraPreset(name) {
      const p = CAM_PRESETS[name];
      if (!p) return;
      camLerp = { pos: new THREE.Vector3(...p.pos), target: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".iic3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === name);
      });
    }
    container.querySelectorAll(".iic3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE MANAGEMENT ========================
    function resetPart(partId) {
      state.part = partId || state.part;
      state.step = 0;
      state.reacting = false;
      state.reactProg = 0;
      state.shakeTime = 0;
      state.confirmMode = "none";
      state.confirming = false;
      state.confirmProg = 0;
      state.naohTested = false;
      state.kscnTested = false;

      burner.setLit(false);
      burner.group.visible = true;
      br2Bottle.group.visible = state.part === "A";
      lblBr2.mesh.visible = state.part === "A";
      br2Bottle.dropperGroup.position.set(0, 1.08, 0);
      kscnBottle.group.visible = state.part === "A";
      lblKSCN.mesh.visible = state.part === "A";
      naohBottle.dropperGroup.position.set(0, 1.08, 0);
      kscnBottle.dropperGroup.position.set(0, 1.08, 0);
      lblMain.setText(
        "Tabung Didih / Boiling Tube",
        state.part === "A" ? "FeSO₄ 0.5 M (Hijau / Green)" : "FeCl₃ 0.5 M + Zn",
        state.part === "A" ? "#38bdf8" : "#f59e0b"
      );
      lblConfirm.setText(
        "Pengesahan / Confirmatory",
        state.part === "A" ? "Ujian Fe³⁺ / Test (NaOH/KSCN)" : "Hasil Turasan / Filtrate + NaOH",
        "#34d399"
      );

      mainLiqCyl.visible = false;
      mainLiqBot.visible = false;
      znGroup.visible = false;
      bubbles.forEach((b) => { b.visible = false; });
      br2Drops.forEach((d) => { d.visible = false; });
      confDrops.forEach((d) => { d.visible = false; });

      confLiqCyl.visible = false;
      confLiqBot.visible = false;
      pptGroup.visible = false;
      pptMat.opacity = 0;
      mainPivot.position.copy(MAIN_BASE_POS);
      mainPivot.rotation.set(0, 0, 0);

      if (state.part === "A") {
        state.feedback = {
          kind: "info",
          title: "Bahagian A — Langkah 1: Tuang 2.0 cm³ Larutan FeSO₄ 0.5 M<span class=\"bi-en\">Part A — Step 1: Pour 2.0 cm³ of 0.5 M FeSO₄ Solution</span>",
          text: "Masukkan 2.0 cm³ larutan ferum(II) sulfat 0.5 mol dm⁻³ (hijau muda) baharu disediakan ke dalam tabung didih.<span class=\"bi-en\">Pour 2.0 cm³ of freshly prepared 0.5 mol dm⁻³ iron(II) sulphate solution (pale green) into the boiling tube.</span>"
        };
      } else {
        state.feedback = {
          kind: "info",
          title: "Bahagian B — Langkah 1: Tuang FeCl₃ 0.5 M & Tambah Serbuk Zink<span class=\"bi-en\">Part B — Step 1: Pour 0.5 M FeCl₃ & Add Zinc Powder</span>",
          text: "Masukkan 2.0 cm³ larutan ferum(III) klorida 0.5 mol dm⁻³ (perang) dan setengah spatula serbuk zink (Zn) ke dalam tabung didih.<span class=\"bi-en\">Pour 2.0 cm³ of 0.5 mol dm⁻³ iron(III) chloride solution (brown) and half a spatula of zinc powder (Zn) into the boiling tube.</span>"
        };
      }
      setCameraPreset("overview");
      renderUI();
    }

    tabA.addEventListener("click", () => resetPart("A"));
    tabB.addEventListener("click", () => resetPart("B"));

    function handleStep1Pour() {
      state.step = 1;
      mainLiqCyl.visible = true;
      mainLiqBot.visible = true;
      autoHand.pulse(mainPivot, 1.15);
      if (state.part === "A") {
        mainLiqMat.color.copy(COL_FE2);
        mainLiqMat.opacity = 0.62;
        state.feedback = {
          kind: "success",
          title: "Larutan FeSO₄ 0.5 M (Hijau Muda) Dimasukkan<span class=\"bi-en\">0.5 M FeSO₄ Solution (Pale Green) Added</span>",
          text: "2.0 cm³ larutan FeSO₄ 0.5 mol dm⁻³ baharu disediakan berwarna hijau muda (kehadiran ion Fe²⁺). Seterusnya, titiskan air bromin (Br₂), goncang & panaskan perlahan.<span class=\"bi-en\">2.0 cm³ of freshly prepared 0.5 mol dm⁻³ FeSO₄ solution is pale green (presence of Fe²⁺ ions). Next, add bromine water (Br₂) dropwise, shake & heat gently.</span>"
        };
      } else {
        mainLiqMat.color.copy(COL_FE3);
        mainLiqMat.opacity = 0.72;
        znGroup.visible = true;
        state.feedback = {
          kind: "success",
          title: "Larutan FeCl₃ 0.5 M (Perang) + Serbuk Zink (Zn) Sedia<span class=\"bi-en\">0.5 M FeCl₃ Solution (Brown) + Zinc Powder (Zn) Ready</span>",
          text: "Serbuk zink kelabu berada di dasar larutan FeCl₃ 0.5 mol dm⁻³ berwarna perang. Panaskan perlahan-lahan dengan penunu Bunsen & goncang!<span class=\"bi-en\">Grey zinc powder is at the bottom of the brown 0.5 mol dm⁻³ FeCl₃ solution. Heat gently with a Bunsen burner & shake!</span>"
        };
      }
      setCameraPreset("reaction");
      renderUI();
    }

    function handleStep2React() {
      state.reacting = true;
      state.reactProg = 0;
      state.shakeTime = 3.2;
      if (state.part === "B") {
        burner.setLit(true);
        autoHand.pulse(burner.group, 0.95);
        state.feedback = {
          kind: "info",
          title: "Memanaskan Perlahan & Menggoncang Campuran FeCl₃ + Zn...<span class=\"bi-en\">Heating Gently & Shaking FeCl₃ + Zn Mixture...</span>",
          text: "Serbuk zink menderma elektron kepada ion Fe³⁺. Perhatikan larutan perang bertukar menjadi hijau muda (ion Fe²⁺) dengan zink berlebihan kekal di dasar.<span class=\"bi-en\">Zinc powder donates electrons to Fe³⁺ ions. Observe the brown solution turning pale green (Fe²⁺ ions) with excess zinc remaining at the bottom.</span>"
        };
      } else {
        autoHand.pulse(br2Bottle.dropperGroup, 1.0);
        state.feedback = {
          kind: "info",
          title: "Menitiskan Air Bromin (Br₂), Menggoncang & Memanaskan Perlahan...<span class=\"bi-en\">Adding Bromine Water (Br₂) Dropwise, Shaking & Heating Gently...</span>",
          text: "Air bromin (agen pengoksidaan) menerima elektron daripada ion Fe²⁺ dan campuran dipanaskan perlahan-lahan. Perhatikan larutan hijau muda bertukar menjadi kuning/perang (ion Fe³⁺).<span class=\"bi-en\">Bromine water (oxidising agent) accepts electrons from Fe²⁺ ions and the mixture is heated gently. Observe the pale green solution turning yellow/brown (Fe³⁺ ions).</span>"
        };
      }
      setCameraPreset("reaction");
      renderUI();
    }

    function handleStep3Confirm(mode) {
      if (state.confirming) return;
      state.confirmMode = mode; // "naoh" | "kscn"
      state.confirming = true;
      state.confirmProg = 0;
      confLiqCyl.visible = true;
      confLiqBot.visible = true;
      autoHand.pulse(mode === "kscn" ? kscnBottle.dropperGroup : naohBottle.dropperGroup, 1.05);

      if (state.part === "A") {
        confLiqMat.color.copy(COL_FE3);
        confLiqMat.opacity = 0.72;
        if (mode === "naoh") {
          state.naohTested = true;
          pptMat.color.copy(COL_PPT_FE3);
          pptGroup.visible = true;
          state.feedback = {
            kind: "success",
            title: "Ujian NaOH: Mendakan Perang Fe(OH)₃ Terbentuk!<span class=\"bi-en\">NaOH Test: Brown Precipitate Fe(OH)₃ Formed!</span>",
            text: "Mendakan perang Fe(OH)₃ yang tidak larut dalam larutan NaOH berlebihan mengesahkan ion Fe²⁺ telah dioksidakan kepada ion Fe³⁺!<span class=\"bi-en\">The brown precipitate Fe(OH)₃ insoluble in excess NaOH solution confirms that Fe²⁺ ions have been oxidised to Fe³⁺ ions!</span>"
          };
        } else {
          pptGroup.visible = false;
          state.kscnTested = true;
          state.feedback = {
            kind: "success",
            title: "Ujian Tambahan KSCN: Larutan Merah Darah Terbentuk!<span class=\"bi-en\">Additional KSCN Test: Blood-Red Solution Formed!</span>",
            text: "Penambahan larutan kalium tiosianat (KSCN) menghasilkan larutan berwarna merah darah yang terang — ujian pengesahan paling peka bagi ion Fe³⁺!<span class=\"bi-en\">Adding potassium thiocyanate (KSCN) solution produces a bright blood-red solution — the most sensitive confirmatory test for Fe³⁺ ions!</span>"
          };
        }
      } else {
        // Bahagian B: turasan hijau muda + NaOH -> mendakan hijau Fe(OH)₂
        state.naohTested = true;
        confLiqMat.color.copy(COL_FE2);
        confLiqMat.opacity = 0.62;
        pptMat.color.copy(COL_PPT_FE2);
        pptGroup.visible = true;
        state.feedback = {
          kind: "success",
          title: "Ujian NaOH ke atas Hasil Turasan: Mendakan Hijau Fe(OH)₂ Terbentuk!<span class=\"bi-en\">NaOH Test on Filtrate: Green Precipitate Fe(OH)₂ Formed!</span>",
          text: "Hasil turasan hijau muda (bebas serbuk zink berlebihan) menghasilkan mendakan hijau kotor Fe(OH)₂ apabila ditambah NaOH — mengesahkan kehadiran ion Fe²⁺!<span class=\"bi-en\">The pale green filtrate (free of excess zinc powder) produces a dirty green precipitate Fe(OH)₂ upon adding NaOH — confirming the presence of Fe²⁺ ions!</span>"
        };
      }
      setCameraPreset("confirm");
      renderUI();
    }

    // ======================== UI RENDERING ========================
    function renderUI() {
      tabA.classList.toggle("active", state.part === "A");
      tabB.classList.toggle("active", state.part === "B");
      tabA.classList.toggle("done", state.completedA);
      tabB.classList.toggle("done", state.completedB);
      statusA.textContent = state.completedA ? "✅ Selesai / Done" : "⏳";
      statusB.textContent = state.completedB ? "✅ Selesai / Done" : "⏳";

      const labels = state.part === "A"
        ? ["1. FeSO₄ (Hijau / Green)", "2. + Br₂ & Goncang / Shake", "3. Uji / Test NaOH / KSCN"]
        : ["1. FeCl₃ + Zn", "2. Panas & Goncang / Heat & Shake", "3. Turas & Uji / Filter & NaOH"];
      stepTags.innerHTML = labels
        .map((lb, idx) => {
          const n = idx + 1;
          let cls = "";
          if (state.step >= n) cls = "done";
          else if (state.step === n - 1) cls = "active";
          return `<div class="iic3d-step-tag ${cls}">${lb}</div>`;
        })
        .join("");

      feedbackSlot.innerHTML = `
        <div class="iic3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong><br/>${state.feedback.text}
        </div>
      `;

      const curColText = state.part === "A"
        ? (state.step === 0 ? "Kosong <em class=\"bi-en-inline\">Empty</em>" : state.reactProg > 0.65 ? "Kuning / Perang (Fe³⁺) <em class=\"bi-en-inline\">Yellow / Brown</em>" : "Hijau Muda (Fe²⁺) <em class=\"bi-en-inline\">Pale Green</em>")
        : (state.step === 0 ? "Kosong <em class=\"bi-en-inline\">Empty</em>" : state.reactProg > 0.65 ? "Hijau Muda (Fe²⁺) + baki Zn <em class=\"bi-en-inline\">Pale Green + excess Zn</em>" : "Perang (Fe³⁺) + Zn <em class=\"bi-en-inline\">Brown + Zn</em>");

      badgeLeft.innerHTML = `
        <div style="font-weight:800;color:#7dd3fc;">Bahagian ${state.part} <em class="bi-en-inline">Part ${state.part}</em>: ${state.part === "A" ? "Fe²⁺ → Fe³⁺" : "Fe³⁺ → Fe²⁺"}</div>
        <div style="color:#cbd5e1;margin-top:2px;">Tabung Utama <em class="bi-en-inline">Main Tube</em>: <strong>${curColText}</strong></div>
      `;

      hudK.textContent = state.part === "A" ? "BAHAGIAN A • PENGOKSIDAAN / PART A • OXIDATION" : "BAHAGIAN B • PENURUNAN / PART B • REDUCTION";
      hudV.textContent = state.part === "A" ? "Fe²⁺ (+2) → Fe³⁺ (+3)" : "Fe³⁺ (+3) → Fe²⁺ (+2)";

      if (state.step === 0) {
        if (state.part === "A") {
          actionCard.innerHTML = `
            <h4>Langkah 1: Tuang Larutan FeSO₄ 0.5 M (Baharu Disediakan)<span class="bi-en">Step 1: Pour Freshly Prepared 0.5 M FeSO₄ Solution</span></h4>
            <p>Tuang <strong>2.0 cm³ larutan FeSO₄ 0.5 mol dm⁻³</strong> berwarna hijau muda ke dalam tabung didih. (Mesti baharu disediakan kerana ion Fe²⁺ mudah teroksida oleh oksigen udara).<span class="bi-en">Pour <strong>2.0 cm³ of pale green 0.5 mol dm⁻³ FeSO₄ solution</strong> into the boiling tube. (Must be freshly prepared as Fe²⁺ ions are easily oxidised by oxygen in air).</span></p>
            <div class="iic3d-btn-stack">
              <button type="button" id="iicBtn1" class="iic3d-btn iic3d-btn-emerald"><span>🧪 Tuang 2.0 cm³ Larutan FeSO₄ 0.5 M (Hijau Muda) <em class="bi-en-inline">Pour 2.0 cm³ of 0.5 M FeSO₄ (Pale Green)</em></span></button>
            </div>
          `;
        } else {
          actionCard.innerHTML = `
            <h4>Langkah 1: Tuang FeCl₃ 0.5 M &amp; Tambah Serbuk Zink (Zn)<span class="bi-en">Step 1: Pour 0.5 M FeCl₃ &amp; Add Zinc Powder (Zn)</span></h4>
            <p>Tuang <strong>2.0 cm³ larutan FeCl₃ 0.5 mol dm⁻³</strong> (perang) ke dalam tabung didih dan tambahkan setengah spatula <strong>serbuk zink (Zn)</strong> sebagai agen penurunan.<span class="bi-en">Pour <strong>2.0 cm³ of 0.5 mol dm⁻³ FeCl₃ solution</strong> (brown) into the boiling tube and add half a spatula of <strong>zinc powder (Zn)</strong> as the reducing agent.</span></p>
            <div class="iic3d-btn-stack">
              <button type="button" id="iicBtn1" class="iic3d-btn iic3d-btn-amber"><span>🧪 Tuang FeCl₃ 0.5 M (Perang) &amp; Tambah Serbuk Zn <em class="bi-en-inline">Pour 0.5 M FeCl₃ (Brown) &amp; Add Zn Powder</em></span></button>
            </div>
          `;
        }
        actionCard.querySelector("#iicBtn1").addEventListener("click", handleStep1Pour);
      } else if (state.step === 1) {
        if (state.part === "A") {
          actionCard.innerHTML = `
            <h4>Langkah 2: Titiskan Air Bromin (Br₂), Goncang &amp; Panaskan Perlahan<span class="bi-en">Step 2: Add Bromine Water (Br₂) Dropwise, Shake &amp; Heat Gently</span></h4>
            <p>Titiskan beberapa titis <strong>air bromin (Br₂)</strong> setitik demi setitik ke dalam larutan FeSO₄, goncangkan dan panaskan campuran perlahan-lahan dengan penunu Bunsen.<span class="bi-en">Add several drops of <strong>bromine water (Br₂)</strong> dropwise into the FeSO₄ solution, shake and heat the mixture gently with a Bunsen burner.</span></p>
            <div class="iic3d-btn-stack">
              <button type="button" id="iicBtn2" class="iic3d-btn iic3d-btn-amber" ${state.reacting ? "disabled" : ""}>
                <span>${state.reacting ? "⏳ Sedang Bertindak Balas & Dipanaskan... <em class=\"bi-en-inline\">Reacting & Heating...</em>" : "💧 Titiskan Air Bromin (Br₂), Goncang & Panaskan <em class=\"bi-en-inline\">Add Bromine Water (Br₂), Shake & Heat</em>"}</span>
              </button>
            </div>
          `;
        } else {
          actionCard.innerHTML = `
            <h4>Langkah 2: Panaskan Perlahan &amp; Goncang Campuran<span class="bi-en">Step 2: Heat Gently &amp; Shake Mixture</span></h4>
            <p>Panaskan campuran <code>FeCl₃ + Zn</code> secara perlahan-lahan dengan penunu Bunsen sambil digoncang sehingga perubahan warna lengkap.<span class="bi-en">Heat the <code>FeCl₃ + Zn</code> mixture gently with a Bunsen burner while shaking until the colour change is complete.</span></p>
            <div class="iic3d-btn-stack">
              <button type="button" id="iicBtn2" class="iic3d-btn iic3d-btn-flame" ${state.reacting ? "disabled" : ""}>
                <span>${state.reacting ? "🔥 Sedang Dipanaskan... <em class=\"bi-en-inline\">Heating...</em>" : "🔥 Panaskan Perlahan (Bunsen) & Goncang <em class=\"bi-en-inline\">Heat Gently (Bunsen) & Shake</em>"}</span>
              </button>
            </div>
          `;
        }
        actionCard.querySelector("#iicBtn2").addEventListener("click", handleStep2React);
      } else if (state.step === 2) {
        if (state.part === "A") {
          actionCard.innerHTML = `
            <h4>Langkah 3: Ujian Pengesahan Ion Fe³⁺<span class="bi-en">Step 3: Confirmatory Test for Fe³⁺ Ions</span></h4>
            <p>Larutan bertukar daripada <strong>hijau muda → kuning/perang</strong>. Sahkan kehadiran ion <code>Fe³⁺</code> dengan larutan <code>NaOH</code> (atau ujian tambahan <code>KSCN</code>):<span class="bi-en">The solution turns from <strong>pale green → yellow/brown</strong>. Confirm the presence of <code>Fe³⁺</code> ions using <code>NaOH</code> solution (or optional <code>KSCN</code> test):</span></p>
            <div class="iic3d-btn-stack">
              <button type="button" id="iicBtnNaOH" class="iic3d-btn iic3d-btn-blue" ${state.confirming ? "disabled" : ""}><span>🧪 Titiskan NaOH Berlebihan (Mendakan Perang Fe(OH)₃) <em class="bi-en-inline">Add Excess NaOH (Brown Ppt Fe(OH)₃)</em></span></button>
              <button type="button" id="iicBtnKSCN" class="iic3d-btn iic3d-btn-crimson" ${state.confirming ? "disabled" : ""}><span>🩸 Ujian Pilihan: Titiskan KSCN (Larutan Merah Darah) <em class="bi-en-inline">Optional Test: Add KSCN (Blood-Red Solution)</em></span></button>
            </div>
          `;
          actionCard.querySelector("#iicBtnNaOH").addEventListener("click", () => handleStep3Confirm("naoh"));
          actionCard.querySelector("#iicBtnKSCN").addEventListener("click", () => handleStep3Confirm("kscn"));
        } else {
          actionCard.innerHTML = `
            <h4>Langkah 3: Turas &amp; Ujian Pengesahan Ion Fe²⁺<span class="bi-en">Step 3: Filter &amp; Confirmatory Test for Fe²⁺ Ions</span></h4>
            <p>Larutan perang telah bertukar menjadi <strong>hijau muda</strong> dengan serbuk zink berlebihan mendap di dasar. Turas campuran ke dalam tabung uji bersih dan tambahkan larutan <code>NaOH</code>.<span class="bi-en">The brown solution has turned <strong>pale green</strong> with excess zinc powder settled at the bottom. Filter the mixture into a clean test tube and add <code>NaOH</code> solution.</span></p>
            <div class="iic3d-btn-stack">
              <button type="button" id="iicBtnNaOH" class="iic3d-btn iic3d-btn-emerald" ${state.confirming ? "disabled" : ""}><span>🧪 Turas Hasil &amp; Titiskan NaOH (Mendakan Hijau Fe(OH)₂) <em class="bi-en-inline">Filter &amp; Add NaOH (Green Ppt Fe(OH)₂)</em></span></button>
            </div>
          `;
          actionCard.querySelector("#iicBtnNaOH").addEventListener("click", () => handleStep3Confirm("naoh"));
        }
      } else {
        if (state.part === "A") {
          actionCard.innerHTML = `
            <h4>✅ Bahagian A Selesai (Pengoksidaan Fe²⁺ → Fe³⁺)<span class="bi-en">Part A Complete (Oxidation of Fe²⁺ → Fe³⁺)</span></h4>
            <ul class="iic3d-obs-list">
              <li><strong>Perubahan Warna:</strong> Hijau muda → Kuning / Perang<span class="bi-en"><strong>Colour Change:</strong> Pale green → Yellow / Brown</span></li>
              ${state.naohTested ? `<li><strong>Ujian NaOH:</strong> Mendakan perang <code>Fe(OH)₃</code> tidak larut dalam NaOH berlebihan.<span class="bi-en"><strong>NaOH Test:</strong> Brown precipitate <code>Fe(OH)₃</code> insoluble in excess NaOH.</span></li>` : ""}
              ${state.kscnTested ? `<li><strong>Ujian KSCN:</strong> Larutan <strong>merah darah</strong> terbentuk (mengesahkan Fe³⁺).<span class="bi-en"><strong>KSCN Test:</strong> <strong>Blood-red</strong> solution formed (confirms Fe³⁺).</span></li>` : ""}
            </ul>
            <div class="iic3d-btn-stack">
              <button type="button" id="iicOptKSCN" class="iic3d-btn iic3d-btn-crimson" ${state.confirming ? "disabled" : ""}><span>🩸 ${state.kscnTested ? "Ulang Ujian KSCN (Merah Darah) <em class=\"bi-en-inline\">Repeat KSCN Test (Blood Red)</em>" : "Cuba Ujian KSCN (Merah Darah) <em class=\"bi-en-inline\">Try KSCN Test (Blood Red)</em>"}</span></button>
              <button type="button" id="iicOptNaOH" class="iic3d-btn iic3d-btn-blue" ${state.confirming ? "disabled" : ""}><span>🧪 ${state.naohTested ? "Ulang Ujian NaOH (Mendakan Perang) <em class=\"bi-en-inline\">Repeat NaOH Test (Brown Ppt)</em>" : "Cuba Ujian NaOH (Mendakan Perang) <em class=\"bi-en-inline\">Try NaOH Test (Brown Ppt)</em>"}</span></button>
              ${!state.completedB ? `<button type="button" id="iicGoB" class="iic3d-btn iic3d-btn-emerald"><span>➡️ Teruskan ke Bahagian B (Fe³⁺ → Fe²⁺) <em class="bi-en-inline">Proceed to Part B (Fe³⁺ → Fe²⁺)</em></span></button>` : ""}
            </div>
          `;
          actionCard.querySelector("#iicOptKSCN").addEventListener("click", () => handleStep3Confirm("kscn"));
          actionCard.querySelector("#iicOptNaOH").addEventListener("click", () => handleStep3Confirm("naoh"));
          const goB = actionCard.querySelector("#iicGoB");
          if (goB) goB.addEventListener("click", () => resetPart("B"));
        } else {
          actionCard.innerHTML = `
            <h4>✅ Bahagian B Selesai (Penurunan Fe³⁺ → Fe²⁺)<span class="bi-en">Part B Complete (Reduction of Fe³⁺ → Fe²⁺)</span></h4>
            <ul class="iic3d-obs-list">
              <li><strong>Perubahan Warna:</strong> Perang → Hijau muda (baki serbuk Zn mendap di dasar).<span class="bi-en"><strong>Colour Change:</strong> Brown → Pale green (excess Zn powder settles at the bottom).</span></li>
              <li><strong>Ujian NaOH:</strong> Mendakan hijau kotor <code>Fe(OH)₂</code> tidak larut dalam NaOH berlebihan.<span class="bi-en"><strong>NaOH Test:</strong> Dirty green precipitate <code>Fe(OH)₂</code> insoluble in excess NaOH.</span></li>
            </ul>
            <div class="iic3d-btn-stack">
              ${!state.completedA
                ? `<button type="button" id="iicGoA" class="iic3d-btn iic3d-btn-blue"><span>➡️ Lengkapkan Bahagian A (Fe²⁺ → Fe³⁺) <em class="bi-en-inline">Complete Part A (Fe²⁺ → Fe³⁺)</em></span></button>`
                : `<div class="iic3d-alert success"><strong>🏆 Tahniah!</strong> Kedua-dua Bahagian A &amp; B Aktiviti Makmal 1B telah diselesaikan!<span class="bi-en"><strong>Congratulations!</strong> Both Part A &amp; Part B of Lab Activity 1B have been completed!</span></div>`
              }
            </div>
          `;
          const goA = actionCard.querySelector("#iicGoA");
          if (goA) goA.addEventListener("click", () => resetPart("A"));
        }
      }

      if (state.completedA || state.completedB) {
        summarySlot.innerHTML = `
          <div class="iic3d-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Rumusan Pertukaran Ion Fe²⁺ ↔ Ion Fe³⁺ (SP 9.1.2 • Aktiviti Makmal 1B)<span class="bi-en">Summary of Conversion of Fe²⁺ Ion ↔ Fe³⁺ Ion (LS 9.1.2 • Lab Activity 1B)</span></strong>
            <table class="iic3d-table">
              <thead>
                <tr>
                  <th>Perbandingan<span class="bi-en">Comparison</span></th>
                  <th>Bahagian A: Pengoksidaan (Fe²⁺ → Fe³⁺)<span class="bi-en">Part A: Oxidation (Fe²⁺ → Fe³⁺)</span></th>
                  <th>Bahagian B: Penurunan (Fe³⁺ → Fe²⁺)<span class="bi-en">Part B: Reduction (Fe³⁺ → Fe²⁺)</span></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Bahan Tindak Balas</strong><span class="bi-en">Reactants</span></td>
                  <td>Larutan <code>FeSO₄</code> + Air Bromin (<code>Br₂</code>)<span class="bi-en"><code>FeSO₄</code> solution + Bromine water (<code>Br₂</code>)</span></td>
                  <td>Larutan <code>FeCl₃</code> + Serbuk Zink (<code>Zn</code>)<span class="bi-en"><code>FeCl₃</code> solution + Zinc powder (<code>Zn</code>)</span></td>
                </tr>
                <tr>
                  <td><strong>Perubahan Warna</strong><span class="bi-en">Colour Change</span></td>
                  <td>Hijau muda → Kuning / Perang<span class="bi-en">Pale green → Yellow / Brown</span></td>
                  <td>Perang → Hijau muda<span class="bi-en">Brown → Pale green</span></td>
                </tr>
                <tr>
                  <td><strong>Pemindahan Elektron</strong><span class="bi-en">Electron Transfer</span></td>
                  <td>Ion <code>Fe²⁺</code> <strong>menderma 1e⁻</strong> → teroksida (+2 → +3)<span class="bi-en"><code>Fe²⁺</code> ion <strong>donates 1e⁻</strong> → oxidised (+2 → +3)</span></td>
                  <td>Ion <code>Fe³⁺</code> <strong>menerima 1e⁻</strong> → terturun (+3 → +2)<span class="bi-en"><code>Fe³⁺</code> ion <strong>receives 1e⁻</strong> → reduced (+3 → +2)</span></td>
                </tr>
                <tr>
                  <td><strong>Agen Redoks</strong><span class="bi-en">Redox Agents</span></td>
                  <td>Agen pengoksidaan: <code>Br₂</code> | Agen penurunan: <code>Fe²⁺</code><span class="bi-en">Oxidising agent: <code>Br₂</code> | Reducing agent: <code>Fe²⁺</code></span></td>
                  <td>Agen penurunan: <code>Zn</code> | Agen pengoksidaan: <code>Fe³⁺</code><span class="bi-en">Reducing agent: <code>Zn</code> | Oxidising agent: <code>Fe³⁺</code></span></td>
                </tr>
                <tr>
                  <td><strong>Setengah Persamaan</strong><span class="bi-en">Half Equations</span></td>
                  <td><code>Fe²⁺ → Fe³⁺ + e⁻</code><br/><code>Br₂ + 2e⁻ → 2Br⁻</code></td>
                  <td><code>Zn → Zn²⁺ + 2e⁻</code><br/><code>Fe³⁺ + e⁻ → Fe²⁺</code></td>
                </tr>
                <tr>
                  <td><strong>Persamaan Ion Keseluruhan</strong><span class="bi-en">Overall Ionic Equation</span></td>
                  <td><code>2Fe²⁺(ak) + Br₂(ak) → 2Fe³⁺(ak) + 2Br⁻(ak)</code><span class="bi-en"><code>2Fe²⁺(aq) + Br₂(aq) → 2Fe³⁺(aq) + 2Br⁻(aq)</code></span></td>
                  <td><code>2Fe³⁺(ak) + Zn(p) → 2Fe²⁺(ak) + Zn²⁺(ak)</code><span class="bi-en"><code>2Fe³⁺(aq) + Zn(s) → 2Fe²⁺(aq) + Zn²⁺(aq)</code></span></td>
                </tr>
                <tr>
                  <td><strong>Ujian Pengesahan</strong><span class="bi-en">Confirmatory Test</span></td>
                  <td><code>NaOH</code>: <strong>Mendakan perang Fe(OH)₃</strong><br/><code>KSCN</code>: <strong>Larutan merah darah</strong><span class="bi-en"><code>NaOH</code>: <strong>Brown ppt Fe(OH)₃</strong> | <code>KSCN</code>: <strong>Blood-red solution</strong></span></td>
                  <td><code>NaOH</code>: <strong>Mendakan hijau Fe(OH)₂</strong><span class="bi-en"><code>NaOH</code>: <strong>Green ppt Fe(OH)₂</strong></span></td>
                </tr>
              </tbody>
            </table>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#iicResetBtn").addEventListener("click", () => resetPart(state.part));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      burner.updateFlame(elapsed);

      // Animasi Langkah 2 (tindak balas & goncangan tabung uji)
      if (state.reacting) {
        state.reactProg = Math.min(1, state.reactProg + dt * 0.34);
        const p = state.reactProg;

        if (state.part === "A") {
          // Gerakkan penitis Br2 ke atas mulut tabung utama (hujung di y = 3.50, jelas di atas mulut 3.43)
          const targetD = p < 0.7 ? new THREE.Vector3(-1.228, 4.52, -0.239) : new THREE.Vector3(0, 1.08, 0);
          br2Bottle.dropperGroup.position.lerp(targetD, Math.min(1, dt * 6));
          const showDrops = p > 0.14 && p < 0.65;
          for (let i = 0; i < br2Drops.length; i++) {
            const d = br2Drops[i];
            d.visible = showDrops;
            if (showDrops) {
              d.userData.p = (d.userData.p + dt * 1.6) % 1;
              d.position.set(-0.85, 3.46 - d.userData.p * 1.18, 0);
            }
          }
          // Nyalakan api Bunsen perlahan seketika selepas menitiskan Br₂ (SP 9.1.2 Langkah 3: panaskan perlahan-lahan)
          burner.setLit(p > 0.66 && p < 0.96);
          // Warna hijau muda -> kuning/perang
          mainLiqMat.color.copy(COL_FE2).lerp(COL_FE3, p);
          mainLiqMat.opacity = 0.62 + p * 0.12;
        } else {
          // Bahagian B: warna perang -> hijau muda + buih pemanasan
          mainLiqMat.color.copy(COL_FE3).lerp(COL_FE2, p);
          mainLiqMat.opacity = 0.72 - p * 0.10;
          for (let i = 0; i < bubbles.length; i++) {
            const b = bubbles[i];
            b.visible = p > 0.1 && p < 0.95;
            if (b.visible) {
              b.userData.p = (b.userData.p + dt * 0.85) % 1;
              b.position.set(b.userData.ox, 0.24 + b.userData.p * 0.68, b.userData.oz);
            }
          }
        }

        // Goncangan lembut tabung uji
        if (p > 0.35 && p < 0.95) {
          mainPivot.rotation.z = Math.sin(elapsed * 18) * 0.065;
        } else {
          mainPivot.rotation.z *= 0.85;
        }

        if (p >= 1) {
          state.reacting = false;
          state.step = 2;
          mainPivot.rotation.z = 0;
          burner.setLit(false);
          bubbles.forEach((b) => { b.visible = false; });
          br2Drops.forEach((d) => { d.visible = false; });
          if (state.part === "A") {
            state.feedback = {
              kind: "success",
              title: "Pengoksidaan Selesai: Hijau Muda → Kuning/Perang!<span class=\"bi-en\">Oxidation Complete: Pale Green → Yellow/Brown!</span>",
              text: "Ion Fe²⁺ telah dioksidakan kepada ion Fe³⁺. Sekarang jalankan ujian pengesahan menggunakan larutan NaOH (dan boleh cuba KSCN!).<span class=\"bi-en\">Fe²⁺ ions have been oxidised to Fe³⁺ ions. Now carry out the confirmatory test using NaOH solution (and optionally KSCN!).</span>"
            };
          } else {
            state.feedback = {
              kind: "success",
              title: "Penurunan Selesai: Perang → Hijau Muda!<span class=\"bi-en\">Reduction Complete: Brown → Pale Green!</span>",
              text: "Ion Fe³⁺ telah diturunkan kepada ion Fe²⁺ oleh serbuk zink (zink berlebihan mendap di dasar). Turas hasil & sahkan dengan larutan NaOH!<span class=\"bi-en\">Fe³⁺ ions have been reduced to Fe²⁺ ions by zinc powder (excess zinc settles at the bottom). Filter the product & confirm with NaOH solution!</span>"
            };
          }
          renderUI();
        }
      } else {
        br2Bottle.dropperGroup.position.lerp(new THREE.Vector3(0, 1.08, 0), Math.min(1, dt * 6));
      }

      // Animasi Langkah 3 (ujian pengesahan NaOH / KSCN)
      if (state.confirmMode !== "none") {
        state.confirmProg = Math.min(1, state.confirmProg + dt * 0.45);
        const p = state.confirmProg;

        const activeBottle = state.confirmMode === "kscn" ? kscnBottle : naohBottle;
        const idleBottle = state.confirmMode === "kscn" ? naohBottle : kscnBottle;
        idleBottle.dropperGroup.position.lerp(new THREE.Vector3(0, 1.08, 0), Math.min(1, dt * 6));

        const targetDropPos = p < 0.78
          ? new THREE.Vector3(
              -activeBottle.group.position.x / activeBottle.group.scale.x,
              (2.08 / activeBottle.group.scale.y) + 0.72,
              -activeBottle.group.position.z / activeBottle.group.scale.z
            )
          : new THREE.Vector3(0, 1.08, 0);
        activeBottle.dropperGroup.position.lerp(targetDropPos, Math.min(1, dt * 6.5));

        const showCDrops = p > 0.14 && p < 0.74;
        for (let i = 0; i < confDrops.length; i++) {
          const d = confDrops[i];
          d.visible = showCDrops;
          if (showCDrops) {
            d.userData.p = (d.userData.p + dt * 1.55) % 1;
            d.position.set(0, 2.04 - d.userData.p * 1.15, 0);
          }
        }

        if (state.confirmMode === "kscn") {
          const kLevel = Math.max(0, Math.min(1, (p - 0.22) / 0.65));
          confLiqMat.color.copy(COL_FE3).lerp(COL_BLOOD, kLevel);
          confLiqMat.opacity = 0.72 + kLevel * 0.22;
        } else {
          const pptLevel = Math.max(0, Math.min(1, (p - 0.24) / 0.65));
          pptMat.opacity = pptLevel * 0.96;
          pptGroup.scale.set(1, 0.35 + pptLevel * 0.75, 1);
        }

        if (p >= 0.98 && (state.step < 3 || state.confirming)) {
          state.step = 3;
          state.confirming = false;
          if (state.part === "A") state.completedA = true;
          else state.completedB = true;
          renderUI();
        }
      } else {
        naohBottle.dropperGroup.position.lerp(new THREE.Vector3(0, 1.08, 0), Math.min(1, dt * 6));
        kscnBottle.dropperGroup.position.lerp(new THREE.Vector3(0, 1.08, 0), Math.min(1, dt * 6));
      }

      // Interpolasi kamera pratetap
      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerp(camLerp.pos, k * 0.22 + 0.04);
        controls.target.lerp(camLerp.target, k * 0.22 + 0.04);
        if (camLerp.t >= 1) camLerp = null;
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    resetPart("A");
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

  global.KIMIA_IRON_ION_3D = {
    mountIronIonConversionLab3D
  };
})(window);
