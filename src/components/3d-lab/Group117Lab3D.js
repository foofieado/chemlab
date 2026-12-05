/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T4 Bab 4 (SP 4.4.2 & 4.5.2)
   Sifat Kimia Unsur Kumpulan 1 (Li, Na, K + Air) & Kumpulan 17 (Cl₂, Br₂, I₂ + Wul Besi)
   Menggunakan semula GlassTrough, BunsenBurner, Beaker & TestTube daripada ApparatusLibrary.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.05, 2.55, 5.85], target: [0.05, 1.15, 0.05] },
    g1: { pos: [-1.45, 1.85, 3.15], target: [-1.45, 0.78, 0.12] },
    g17: { pos: [1.55, 1.72, 2.95], target: [1.55, 1.48, 0.0] }
  };

  const G1_DATA = {
    Li: { sym: "Li", name: "Litium", nameEn: "Lithium", speed: 1.4, flame: null, obs: "Bergerak perlahan di permukaan air dengan bunyi desisan lembut; tiada nyalaan.<span class=\"bi-en\">Moves slowly on the water surface with a gentle hissing sound; no flame.</span>", eq: "2Li + 2H₂O → 2LiOH + H₂" },
    Na: { sym: "Na", name: "Natrium", nameEn: "Sodium", speed: 3.4, flame: 0xfacc15, obs: "Bergerak cergas, melebur menjadi sfera perak, berdesis &amp; terbakar dengan nyalaan kuning!<span class=\"bi-en\">Moves rapidly, melts into a silvery sphere, hisses &amp; burns with a yellow flame!</span>", eq: "2Na + 2H₂O → 2NaOH + H₂" },
    K:  { sym: "K",  name: "Kalium", nameEn: "Potassium", speed: 6.0, flame: 0xc084fc, obs: "Bergerak sangat cergas, menyala serta-merta dengan nyalaan ungu kemerahan (lilac) &amp; bunyi pop!<span class=\"bi-en\">Moves very rapidly, ignites immediately with a lilac (reddish-purple) flame &amp; a pop sound!</span>", eq: "2K + 2H₂O → 2KOH + H₂" }
  };

  const G17_DATA = {
    Cl2: { sym: "Cl₂", name: "Klorin", nameEn: "Chlorine", vapor: 0xbef264, glowHex: 0xffedd5, glowInt: 2.6, prod: "FeCl₃", obs: "Wul besi menyala SANGAT TERANG membentuk pepejal perang ferum(III) klorida, FeCl₃.<span class=\"bi-en\">Iron wool burns VERY BRIGHTLY forming brown solid iron(III) chloride, FeCl₃.</span>", eq: "2Fe + 3Cl₂ → 2FeCl₃" },
    Br2: { sym: "Br₂", name: "Bromin", nameEn: "Bromine", vapor: 0xb45309, glowHex: 0xfb923c, glowInt: 1.5, prod: "FeBr₃", obs: "Wul besi membara TERANG membentuk pepejal perang ferum(III) bromida, FeBr₃.<span class=\"bi-en\">Iron wool glows BRIGHTLY forming brown solid iron(III) bromide, FeBr₃.</span>", eq: "2Fe + 3Br₂ → 2FeBr₃" },
    I2:  { sym: "I₂",  name: "Iodin", nameEn: "Iodine", vapor: 0x9333ea, glowHex: 0xef4444, glowInt: 0.65, prod: "FeI₃", obs: "Wul besi membara MALAP membentuk pepejal perang ferum(III) iodida, FeI₃.<span class=\"bi-en\">Iron wool glows DIMLY forming brown solid iron(III) iodide, FeI₃.</span>", eq: "2Fe + 3I₂ → 2FeI₃" }
  };

  function injectStyles() {
    if (document.getElementById("g117-styles")) return;
    const s = document.createElement("style");
    s.id = "g117-styles";
    s.textContent = `
      .g3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .g3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .g3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(168,85,247,0.18); border: 1px solid rgba(192,132,252,0.5); color: #e9d5ff; }
      .g3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .g3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .g3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .g3d-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .g3d-mode-btn { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .g3d-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .g3d-grid { display: grid; grid-template-columns: minmax(0,1.3fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .g3d-grid { grid-template-columns: 1fr; } }
      .g3d-stage { position: relative; width: 100%; height: 460px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .g3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .g3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(192,132,252,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .g3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .g3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .g3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .g3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .g3d-card p { margin: 0; font-size: 0.79rem; color: #cbd5e1; line-height: 1.46; }
      .g3d-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 7px; }
      .g3d-chip { background: rgba(30,41,59,0.9); color: #e2e8f0; border: 1px solid rgba(148,163,184,0.3); border-radius: 8px; padding: 6px 11px; font-size: 0.78rem; font-weight: 800; cursor: pointer; }
      .g3d-chip.active { background: #0284c7; border-color: #7dd3fc; color: #fff; }
      .g3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.8rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .g3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .g3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .g3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .g3d-btn-rose { background: linear-gradient(135deg,#e11d48,#f43f5e); color: #fff; }
      .g3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .g3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .g3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .g3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .g3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .g3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .g3d-table th, .g3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 7px; text-align: left; }
      .g3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
      .g3d-summary { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(192,132,252,0.45); border-radius: 14px; padding: 14px; }
    `;
    document.head.appendChild(s);
  }

  function mountGroup117Lab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="g3d-shell"><div class="g3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      part: "g1", // 'g1' | 'g17'
      metal: "Li",
      g1Reacting: false,
      g1LitmusDone: false,
      testedG1: {},
      halogen: "Cl2",
      woolHot: false,
      halPassed: false,
      testedG17: {}
    };

    container.innerHTML = `
      <div class="g3d-shell">
        <div class="g3d-head">
          <div>
            <span class="g3d-pill">Eksperimen Wajib T4 Bab 4 • 3D (SP 4.4.2 &amp; 4.5.2) <em class="bi-en-inline">Compulsory Experiment F4 Ch.4</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Sifat Kimia Unsur Kumpulan 1 (Li, Na, K) &amp; Kumpulan 17 (Cl₂, Br₂, I₂)<span class="bi-en">Chemical Properties of Group 1 Elements (Li, Na, K) &amp; Group 17 Elements (Cl₂, Br₂, I₂)</span></h3>
          </div>
          <div class="g3d-cam-bar">
            <button type="button" class="g3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="g3d-cam-btn" data-cam="g1">💧 Zum Takung Kaca (Kumpulan 1) <em class="bi-en-inline">Zoom Glass Trough (Group 1)</em></button>
            <button type="button" class="g3d-cam-btn" data-cam="g17">🔥 Zum Wul Besi (Kumpulan 17) <em class="bi-en-inline">Zoom Iron Wool (Group 17)</em></button>
          </div>
        </div>

        <div class="g3d-modes">
          <button type="button" id="g3Part1" class="g3d-mode-btn active">💧 Bahagian A: Logam Alkali (Li, Na, K) + Air <em class="bi-en-inline">Part A: Alkali Metals + Water</em></button>
          <button type="button" id="g3Part17" class="g3d-mode-btn">🔥 Bahagian B: Halogen (Cl₂, Br₂, I₂) + Wul Besi Panas <em class="bi-en-inline">Part B: Halogens + Hot Iron Wool</em></button>
        </div>

        <div class="g3d-grid">
          <div class="g3d-stage" id="g3StageWrap">
            <div class="g3d-hud">
              <div style="font-size:0.63rem;color:#e9d5ff;font-weight:800;">UNSUR DIPILIH / SELECTED ELEMENT</div>
              <div id="g3HudVal" style="font-family:'JetBrains Mono',monospace;font-size:0.96rem;font-weight:800;color:#f8fafc;">Li (Litium / Lithium)</div>
            </div>
            <div class="g3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Bandingkan kereaktifan menuruni Kumpulan 1 &amp; Kumpulan 17<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Compare reactivity down Group 1 &amp; Group 17</span></div>
          </div>

          <div class="g3d-panel">
            <div id="g3FeedbackSlot"></div>
            <div class="g3d-card" id="g3ActionCard"></div>
            <div class="g3d-card">
              <h4 style="margin:0 0 6px 0;font-size:0.84rem;color:#fde68a;">PEMERHATIAN EKSPERIMEN <em class="bi-en-inline">Experimental Observations</em></h4>
              <table class="g3d-table"><tbody id="g3ObsBody"></tbody></table>
            </div>
          </div>
        </div>
        <div id="g3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#g3StageWrap");
    const hudVal = container.querySelector("#g3HudVal");
    const feedbackSlot = container.querySelector("#g3FeedbackSlot");
    const actionCard = container.querySelector("#g3ActionCard");
    const obsBody = container.querySelector("#g3ObsBody");
    const summarySlot = container.querySelector("#g3SummarySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.028);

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

    // ZON KIRI: Takung Kaca Kumpulan 1 (GlassTrough daripada ApparatusLibrary)
    const trough = APP.createGlassTrough(1.18, 0.76);
    trough.group.position.set(-1.45, 0.0, 0.10);
    scene.add(trough.group);

    const g1Sign = APP.createLabelSign("Takung Kaca / Glass Trough", "Kumpulan 1 / Group 1 • Li", {
      width: 1.50,
      height: 0.38,
      borderColor: "#38bdf8"
    });
    g1Sign.mesh.position.set(-1.45, 0.20, 1.38);
    g1Sign.mesh.rotation.x = -0.42;
    scene.add(g1Sign.mesh);

    // Ketulan logam alkali (Li / Na / K) bergerak atas permukaan air + nyalaan kuning/ungu
    const metalPiece = new THREE.Group();
    const metalSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 18, 16),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.9 })
    );
    metalPiece.add(metalSphere);

    const mFlameGeo = new THREE.ConeGeometry(0.13, 0.48, 16);
    mFlameGeo.translate(0, 0.26, 0);
    const mFlameMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
    const mFlameMesh = new THREE.Mesh(mFlameGeo, mFlameMat);
    mFlameMesh.visible = false;
    metalPiece.add(mFlameMesh);
    metalPiece.position.set(-1.45, trough.waterSurfaceY + 0.04, 0.10);
    metalPiece.visible = false;
    scene.add(metalPiece);

    // Kertas litmus merah -> BIRU dua-zon dengan penyepit & animasi celupan ketara
    const litmus = APP.createLitmusPaper({
      initialColor: "red",
      width: 0.19,
      height: 0.64,
      tweezersSide: "top",
      withTag: true,
      tagOffset: [0.0, 0.56, 0.10]
    });
    const litmusMesh = litmus.group;
    const LITMUS_HIGH_Y = trough.waterSurfaceY + 1.05;
    const LITMUS_DIP_Y = trough.waterSurfaceY + 0.14;
    litmusMesh.position.set(-1.45, LITMUS_HIGH_Y, 0.45);
    litmusMesh.rotation.z = 0.14;
    litmusMesh.visible = false;
    scene.add(litmusMesh);
    let litmusAnimT = 0;

    // ZON KANAN: Tiub Pembakaran Wul Besi + Kaki Retort + Penunu Bunsen (Kumpulan 17)
    const g17Retort = APP.createRetortStand();
    g17Retort.group.scale.set(0.50, 0.42, 0.50);
    g17Retort.group.position.set(2.25, 0.0, -0.35);
    scene.add(g17Retort.group);

    const burner = APP.createBunsenBurner();
    burner.group.position.set(1.55, 0.0, 0.0);
    burner.group.scale.set(0.74, 0.74, 0.74);
    scene.add(burner.group);

    const g17Tube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.20, 2.35, 24, 1, true),
      APP.createGlassMaterial({ opacity: 0.42 })
    );
    g17Tube.rotation.z = Math.PI / 2;
    g17Tube.position.set(1.55, 1.65, 0.0);
    scene.add(g17Tube);

    // Wul besi (iron wool) membara & bertukar kepada pepejal perang FeX₃
    const woolMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.92, metalness: 0.55, emissive: new THREE.Color(0x000000), emissiveIntensity: 0 });
    const woolMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 1), woolMat);
    woolMesh.scale.set(1.55, 0.9, 0.9);
    woolMesh.position.set(1.55, 1.65, 0.0);
    scene.add(woolMesh);

    const woolLight = new THREE.PointLight(0xffedd5, 0, 5);
    woolLight.position.set(1.55, 1.65, 0.25);
    scene.add(woolLight);

    const vaporMat = new THREE.MeshBasicMaterial({ color: 0xbef264, transparent: true, opacity: 0.0, depthWrite: false });
    const vaporCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 2.2, 20), vaporMat);
    vaporCyl.rotation.z = Math.PI / 2;
    vaporCyl.position.set(1.55, 1.65, 0.0);
    scene.add(vaporCyl);

    const g17Sign = APP.createLabelSign("Tiub Pembakaran + Wul Besi / Iron Wool", "Kumpulan 17 / Group 17 • Wap Cl₂", {
      width: 1.56,
      height: 0.38,
      borderColor: "#c084fc"
    });
    g17Sign.mesh.position.set(1.55, 0.20, 1.18);
    g17Sign.mesh.rotation.x = -0.42;
    scene.add(g17Sign.mesh);

    const g17ProdSign = APP.createLabelSign("Hasil / Product: FeCl₃", "Pepejal Perang / Brown Solid", {
      width: 1.24,
      height: 0.34,
      borderColor: "#f59e0b"
    });
    g17ProdSign.mesh.position.set(1.55, 2.24, 0.0);
    g17ProdSign.mesh.visible = false;
    scene.add(g17ProdSign.mesh);

    // Tangan Makmal Bersarung Tangan Biru 3D (AutoLabHand)
    // Nota: Gunakan sauh khas (metalDropAnchor) dengan trackMotion:false supaya tangan 3D
    // hanya muncul ketika meletakkan logam alkali dan terus berundur hilang sebaik logam menyentuh air.
    let dropMetalT = 0;
    const metalDropAnchor = new THREE.Object3D();
    metalDropAnchor.position.set(-1.45, trough.waterSurfaceY + 0.85, 0.10);
    scene.add(metalDropAnchor);

    const autoHand = APP.createAutoLabHand(scene, { scale: 0.74, side: "right" });
    autoHand.register(metalDropAnchor, {
      offset: [0.04, 0.22, 0.04],
      rot: [0.22, -0.24, 0.06],
      pose: "pinch",
      scale: 0.84,
      priority: 3,
      trackMotion: false,
      lingerSec: 0,
      activeFn: () => state.g1Reacting && dropMetalT > 0 && dropMetalT < 0.82
    });

    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".g3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".g3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="g3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const isG1 = state.part === "g1";
      container.querySelector("#g3Part1").classList.toggle("active", isG1);
      container.querySelector("#g3Part17").classList.toggle("active", !isG1);

      if (isG1) {
        const m = G1_DATA[state.metal];
        hudVal.textContent = `${m.sym} (${m.name} / ${m.nameEn})`;
        g1Sign.setText("Takung Kaca / Glass Trough", `Kumpulan 1 / Group 1 • ${m.sym} (${m.name})`, "#38bdf8");
        actionCard.innerHTML = `
          <h4>Bahagian A: Logam Alkali (Kumpulan 1) + Air (Eksperimen 4.1)<span class="bi-en">Part A: Alkali Metals (Group 1) + Water (Experiment 4.1)</span></h4>
          <p>Potong kepingan kecil <strong>${m.name}</strong> dengan pisau &amp; forsep, keringkan minyak parafin menggunakan kertas turas lalu letakkan perlahan-lahan ke atas permukaan air dalam besen/takung kaca dan uji larutan dengan kertas litmus merah.<span class="bi-en">Cut a small piece of ${m.nameEn} with a knife &amp; forceps, blot off paraffin oil with filter paper, place it gently onto the water surface in the glass trough and test the solution with red litmus paper.</span></p>
          <div class="g3d-chips">
            ${["Li", "Na", "K"].map((k) => `<button type="button" class="g3d-chip ${state.metal === k ? "active" : ""}" data-m="${k}">${k} (${G1_DATA[k].name} <em class="bi-en-inline">${G1_DATA[k].nameEn}</em>)</button>`).join("")}
          </div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="g3DropMetalBtn" class="g3d-btn g3d-btn-primary">💧 1. Keringkan &amp; Letak ${m.name} (${m.sym}) ke dalam Air <em class="bi-en-inline">Blot &amp; Place ${m.nameEn} into Water</em></button>
            <button type="button" id="g3LitmusBtn" class="g3d-btn g3d-btn-blue" ${!state.g1Reacting ? "disabled" : ""}>📜 2. Celup Kertas Litmus Merah (Uji Kealkalian) <em class="bi-en-inline">Dip Red Litmus Paper (Test Alkalinity)</em></button>
          </div>
        `;
        actionCard.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => {
          state.metal = b.getAttribute("data-m");
          state.g1Reacting = false; state.g1LitmusDone = false;
          dropMetalT = 0;
          if (typeof autoHand.clear === "function") autoHand.clear();
          metalDropAnchor.position.set(-1.45, trough.waterSurfaceY + 0.85, 0.10);
          metalPiece.visible = false; mFlameMesh.visible = false; litmusMesh.visible = false;
          litmusAnimT = 0;
          litmusMesh.position.y = LITMUS_HIGH_Y;
          litmus.setOriginalColor("red");
          litmus.setTag("LITMUS MERAH / RED", "#f87171");
          setCameraPreset("g1");
          renderUI();
        }));
        actionCard.querySelector("#g3DropMetalBtn").addEventListener("click", () => {
          state.g1Reacting = true;
          state.testedG1[state.metal] = true;
          dropMetalT = 0.001;
          metalDropAnchor.position.set(-1.45, trough.waterSurfaceY + 0.85, 0.10);
          metalPiece.visible = true;
          metalPiece.position.set(-1.45, trough.waterSurfaceY + 0.85, 0.10);
          mFlameMesh.visible = !!m.flame;
          if (m.flame) mFlameMat.color.setHex(m.flame);
          setCameraPreset("g1");
          setFeedback("warn", `🔥 <strong>${m.name} + Air <em class="bi-en-inline">${m.nameEn} + Water</em> (${m.eq}):</strong> ${m.obs}`);
          renderUI();
        });
        actionCard.querySelector("#g3LitmusBtn").addEventListener("click", () => {
          state.g1LitmusDone = true;
          litmusAnimT = 0.001;
          litmusMesh.visible = true;
          litmusMesh.position.y = LITMUS_HIGH_Y;
          litmus.setOriginalColor("red");
          litmus.setTag("LITMUS MERAH / RED", "#f87171");
          setCameraPreset("g1");
          setFeedback("success", `📜 Kertas litmus merah dicelup ke dalam larutan → bertukar <strong>BIRU</strong>! Larutan hidroksida logam (${m.sym}OH) bersifat <strong>alkali</strong>.<span class="bi-en">Red litmus paper dipped into the solution → turns BLUE! The metal hydroxide solution (${m.sym}OH) is alkaline.</span>`);
          renderUI();
        });

        obsBody.innerHTML = ["Li", "Na", "K"].map((k) => `
          <tr><td><strong>${k}</strong></td><td>${state.testedG1[k] ? G1_DATA[k].obs : "Belum diuji <em class=\"bi-en-inline\">Not tested yet</em>"}</td></tr>
        `).join("");
      } else {
        const h = G17_DATA[state.halogen];
        hudVal.textContent = `${h.sym} (${h.name} / ${h.nameEn})`;
        g17Sign.setText("Tiub Pembakaran + Wul Besi / Iron Wool", `Kumpulan 17 / Group 17 • Wap ${h.sym}`, "#c084fc");
        g17ProdSign.setText(`Hasil / Product: ${h.prod}`, "Pepejal Perang / Brown Solid", "#f59e0b");
        g17ProdSign.mesh.visible = state.halPassed;
        actionCard.innerHTML = `
          <h4>Bahagian B: Halogen (Kumpulan 17) + Wul Besi Panas<span class="bi-en">Part B: Halogens (Group 17) + Hot Iron Wool</span></h4>
          <p>Panaskan wul besi hingga merah membara, kemudian alirkan wap halogen (Cl₂, Br₂ atau I₂) dan bandingkan kecerahan baraan.<span class="bi-en">Heat the iron wool until red-hot, then pass halogen vapour (Cl₂, Br₂ or I₂) over it and compare the brightness of the glow.</span></p>
          <div class="g3d-chips">
            ${["Cl2", "Br2", "I2"].map((k) => `<button type="button" class="g3d-chip ${state.halogen === k ? "active" : ""}" data-h="${k}">${G17_DATA[k].sym} (${G17_DATA[k].name} <em class="bi-en-inline">${G17_DATA[k].nameEn}</em>)</button>`).join("")}
          </div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="g3HeatWoolBtn" class="g3d-btn g3d-btn-rose" ${state.woolHot ? "disabled" : ""}>🔥 1. Panaskan Wul Besi hingga Merah Membara <em class="bi-en-inline">Heat Iron Wool until Red-Hot</em></button>
            <button type="button" id="g3PassHalBtn" class="g3d-btn g3d-btn-amber" ${!state.woolHot ? "disabled" : ""}>💨 2. Alirkan Wap ${h.name} (${h.sym}) ke atas Wul Besi <em class="bi-en-inline">Pass ${h.nameEn} Vapour over Iron Wool</em></button>
          </div>
        `;
        actionCard.querySelectorAll("[data-h]").forEach((b) => b.addEventListener("click", () => {
          state.halogen = b.getAttribute("data-h");
          state.halPassed = false;
          vaporMat.opacity = 0;
          woolMat.color.setHex(0x64748b);
          g17ProdSign.mesh.visible = false;
          setCameraPreset("g17");
          renderUI();
        }));
        actionCard.querySelector("#g3HeatWoolBtn").addEventListener("click", () => {
          state.woolHot = true;
          burner.setLit(true);
          autoHand.pulse(burner.group, 1.0, {
            offset: [0.16, 0.34, 0.14],
            rot: [0.15, -0.3, 0.05],
            pose: "press",
            scale: 0.82
          });
          setCameraPreset("g17");
          setFeedback("warn", "🔥 Wul besi kini panas membara! Alirkan wap halogen untuk memerhatikan tindak balas.<span class=\"bi-en\">Iron wool is now red-hot! Pass halogen vapour over it to observe the reaction.</span>");
          renderUI();
        });
        actionCard.querySelector("#g3PassHalBtn").addEventListener("click", () => {
          state.halPassed = true;
          state.testedG17[state.halogen] = true;
          vaporMat.color.setHex(h.vapor);
          vaporMat.opacity = 0.36;
          woolMat.color.setHex(0x78350f); // Pepejal perang FeX₃
          g17ProdSign.setText(`Hasil / Product: ${h.prod}`, "Pepejal Perang / Brown Solid", "#f59e0b");
          g17ProdSign.mesh.visible = true;
          autoHand.pulse(g17Tube, 1.1, {
            offset: [-0.95, 0.08, 0.06],
            rot: [0.12, -0.24, 0.08],
            pose: "pinch",
            scale: 0.84
          });
          setCameraPreset("g17");
          setFeedback("success", `✨ <strong>${h.name} + Wul Besi <em class="bi-en-inline">${h.nameEn} + Iron Wool</em> (${h.eq}):</strong> ${h.obs}`);
          renderUI();
        });

        obsBody.innerHTML = ["Cl2", "Br2", "I2"].map((k) => `
          <tr><td><strong>${G17_DATA[k].sym}</strong></td><td>${state.testedG17[k] ? G17_DATA[k].obs : "Belum diuji <em class=\"bi-en-inline\">Not tested yet</em>"}</td></tr>
        `).join("");
      }

      if (Object.keys(state.testedG1).length >= 1 || Object.keys(state.testedG17).length >= 1) {
        summarySlot.innerHTML = `
          <div class="g3d-summary">
            <h4 style="margin:0 0 8px 0;color:#e9d5ff;font-size:0.95rem;">📊 Rumusan Trend Kereaktifan Kumpulan 1 &amp; Kumpulan 17 (KSSM)<span class="bi-en">Summary of Reactivity Trends for Group 1 &amp; Group 17 (KSSM)</span></h4>
            <table class="g3d-table">
              <thead><tr><th>Kumpulan<span class="bi-en">Group</span></th><th>Trend Menuruni Kumpulan<span class="bi-en">Trend Down the Group</span></th><th>Penerangan Saiz Atom &amp; Daya Tarikan Nukleus<span class="bi-en">Atomic Size &amp; Nuclear Attraction Explanation</span></th></tr></thead>
              <tbody>
                <tr><td><strong>Kumpulan 1 (Li → Na → K)<span class="bi-en">Group 1</span></strong></td><td style="color:#6ee7b7;"><strong>Kereaktifan MENINGKAT</strong> (Li &lt; Na &lt; K)<span class="bi-en">Reactivity INCREASES</span></td><td>Bilangan petala bertambah → jejari atom bertambah → jarak nukleus dengan elektron valens semakin jauh → daya tarikan nukleus semakin lemah → <strong>lebih mudah menderma 1 elektron valens</strong>.<span class="bi-en">Number of shells increases → atomic radius increases → distance between nucleus and valence electron increases → nuclear attraction weakens → easier to donate 1 valence electron.</span></td></tr>
                <tr><td><strong>Kumpulan 17 (Cl₂ → Br₂ → I₂)<span class="bi-en">Group 17</span></strong></td><td style="color:#fda4af;"><strong>Kereaktifan MENURUN</strong> (Cl₂ &gt; Br₂ &gt; I₂)<span class="bi-en">Reactivity DECREASES</span></td><td>Bilangan petala bertambah → jejari atom bertambah → jarak nukleus dengan petala terluar semakin jauh → daya tarikan nukleus semakin lemah → <strong>lebih sukar menarik 1 elektron</strong> ke petala valens.<span class="bi-en">Number of shells increases → atomic radius increases → distance between nucleus and outermost shell increases → nuclear attraction weakens → harder to attract 1 electron into the valence shell.</span></td></tr>
              </tbody>
            </table>
          </div>
        `;
      }
    }

    container.querySelector("#g3Part1").addEventListener("click", () => { state.part = "g1"; setCameraPreset("g1"); renderUI(); });
    container.querySelector("#g3Part17").addEventListener("click", () => { state.part = "g17"; setCameraPreset("g17"); renderUI(); });

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;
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

      if (state.g1Reacting) {
        if (dropMetalT > 0 && dropMetalT < 1) {
          dropMetalT = Math.min(1, dropMetalT + dt * 1.85);
          const dropY = trough.waterSurfaceY + 0.05 + (1 - dropMetalT) * 0.80;
          metalPiece.position.set(-1.45, dropY, 0.10);
          metalDropAnchor.position.set(-1.45, dropY, 0.10);
        } else {
          const sp = G1_DATA[state.metal].speed;
          const r = 0.48 + Math.sin(elapsed * sp * 0.7) * 0.22;
          metalPiece.position.set(
            -1.45 + Math.cos(elapsed * sp) * r,
            trough.waterSurfaceY + 0.05 + Math.abs(Math.sin(elapsed * sp * 3)) * 0.03,
            0.10 + Math.sin(elapsed * sp * 1.3) * r
          );
        }
        if (mFlameMesh.visible) mFlameMesh.scale.set(1 + Math.sin(elapsed * 25) * 0.14, 1 + Math.cos(elapsed * 29) * 0.2, 1);
      }

      if (state.halPassed) {
        const h = G17_DATA[state.halogen];
        woolMat.emissive.setHex(h.glowHex);
        woolMat.emissiveIntensity = h.glowInt * (0.75 + Math.sin(elapsed * 18) * 0.25);
        woolLight.color.setHex(h.glowHex);
        woolLight.intensity = h.glowInt * 1.4;
      } else if (state.woolHot) {
        woolMat.emissive.setHex(0xdc2626);
        woolMat.emissiveIntensity = 0.7;
        woolLight.intensity = 0.5;
      } else {
        woolMat.emissiveIntensity = 0;
        woolLight.intensity = 0;
      }

      if (state.g1LitmusDone && litmusAnimT > 0 && litmusAnimT < 1) {
        litmusAnimT = Math.min(1, litmusAnimT + dt * 0.55);
        const dipK = Math.min(1, litmusAnimT / 0.38);
        litmusMesh.position.y = LITMUS_HIGH_Y + (LITMUS_DIP_Y - LITMUS_HIGH_Y) * dipK;
        if (litmusAnimT > 0.38) {
          const cK = Math.min(1, (litmusAnimT - 0.38) / 0.62);
          litmus.setReactionProgress(cK, "blue");
          if (cK > 0.25) litmus.setTag("MERAH→BIRU / BLUE (ALKALI)!", "#60a5fa");
        }
      }

      autoHand.update(dt);
      burner.updateFlame(elapsed);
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

    setFeedback("info", "💧 <strong>Bahagian A:</strong> Pilih logam alkali (Li, Na, K) dan letakkan ke atas air untuk melihat trend kereaktifan Kumpulan 1.<span class=\"bi-en\">Part A: Choose an alkali metal (Li, Na, K) and place it on water to observe the Group 1 reactivity trend.</span>");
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

  global.KIMIA_GROUP1_17_3D = { mountGroup117Lab3D };
})(window);
