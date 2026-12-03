/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T5 Bab 1 (SP 9.1.1 & 9.1.3)
   Penyesaran Logam daripada Larutan Garamnya & Penyesaran Halogen daripada Larutan Halida
   Sifar geometri radas kaca baharu (guna semula TestTube & Dropper daripada ApparatusLibrary).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    rack: { pos: [0.0, 2.02, 5.25], target: [0.0, 1.12, 0.0] },
    organic: { pos: [0.18, 1.24, 2.85], target: [0.18, 0.96, 0.0] }
  };

  const METAL_SALTS = [
    { id: "Mg", formula: "Mg(NO₃)₂", initHex: 0xe0f2fe, initOp: 0.36, e0: -2.38 },
    { id: "Zn", formula: "Zn(NO₃)₂", initHex: 0xe0f2fe, initOp: 0.36, e0: -0.76 },
    { id: "Fe", formula: "FeSO₄",    initHex: 0x4ade80, initOp: 0.48, e0: -0.44 },
    { id: "Cu", formula: "CuSO₄",    initHex: 0x2563eb, initOp: 0.62, e0: +0.34 }
  ];

  const HAL_REACTIONS = {
    "Cl2_KBr": {
      reacts: true,
      orgHex: 0xb45309,
      orgName: 'Perang (Br₂ disesarkan) <em class="bi-en-inline">Brown (Br₂ displaced)</em>',
      ox: "2Br⁻ → Br₂ + 2e⁻",
      red: "Cl₂ + 2e⁻ → 2Cl⁻",
      oxSub: 'Ion bromida (Br⁻)<span class="bi-en">Bromide ion (Br⁻)</span>',
      redSub: 'Air klorin (Cl₂)<span class="bi-en">Chlorine water (Cl₂)</span>',
      oxAgent: 'Air klorin (Cl₂)<span class="bi-en">Chlorine water (Cl₂)</span>',
      redAgent: 'Ion bromida (Br⁻)<span class="bi-en">Bromide ion (Br⁻)</span>'
    },
    "Cl2_KI": {
      reacts: true,
      orgHex: 0x7e22ce,
      orgName: 'Ungu (I₂ disesarkan) <em class="bi-en-inline">Purple (I₂ displaced)</em>',
      ox: "2I⁻ → I₂ + 2e⁻",
      red: "Cl₂ + 2e⁻ → 2Cl⁻",
      oxSub: 'Ion iodida (I⁻)<span class="bi-en">Iodide ion (I⁻)</span>',
      redSub: 'Air klorin (Cl₂)<span class="bi-en">Chlorine water (Cl₂)</span>',
      oxAgent: 'Air klorin (Cl₂)<span class="bi-en">Chlorine water (Cl₂)</span>',
      redAgent: 'Ion iodida (I⁻)<span class="bi-en">Iodide ion (I⁻)</span>'
    },
    "Br2_KBr": {
      reacts: false,
      orgHex: 0xb45309,
      orgName: 'Tiada penyesaran (Br₂ kekal perang) <em class="bi-en-inline">No displacement (Br₂ remains brown)</em>',
      ox: 'Tiada tindak balas<span class="bi-en">No reaction</span>',
      red: 'Tiada tindak balas<span class="bi-en">No reaction</span>',
      oxSub: "—",
      redSub: "—",
      oxAgent: "—",
      redAgent: "—"
    },
    "Br2_KI": {
      reacts: true,
      orgHex: 0x7e22ce,
      orgName: 'Ungu (I₂ disesarkan) <em class="bi-en-inline">Purple (I₂ displaced)</em>',
      ox: "2I⁻ → I₂ + 2e⁻",
      red: "Br₂ + 2e⁻ → 2Br⁻",
      oxSub: 'Ion iodida (I⁻)<span class="bi-en">Iodide ion (I⁻)</span>',
      redSub: 'Air bromin (Br₂)<span class="bi-en">Bromine water (Br₂)</span>',
      oxAgent: 'Air bromin (Br₂)<span class="bi-en">Bromine water (Br₂)</span>',
      redAgent: 'Ion iodida (I⁻)<span class="bi-en">Iodide ion (I⁻)</span>'
    }
  };

  function injectStyles() {
    if (document.getElementById("disp3d-styles")) return;
    const s = document.createElement("style");
    s.id = "disp3d-styles";
    s.textContent = `
      .d3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .d3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .d3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(168,85,247,0.18); border: 1px solid rgba(192,132,252,0.5); color: #e9d5ff; }
      .d3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .d3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .d3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .d3d-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .d3d-mode-btn { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .d3d-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .d3d-grid { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .d3d-grid { grid-template-columns: 1fr; } }
      .d3d-stage { position: relative; width: 100%; height: 460px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .d3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .d3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(192,132,252,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .d3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .d3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .d3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .d3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .d3d-card p { margin: 0; font-size: 0.79rem; color: #cbd5e1; line-height: 1.46; }
      .d3d-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 7px; }
      .d3d-chip { background: rgba(30,41,59,0.9); color: #e2e8f0; border: 1px solid rgba(148,163,184,0.3); border-radius: 8px; padding: 6px 10px; font-size: 0.77rem; font-weight: 800; cursor: pointer; }
      .d3d-chip.active { background: #0284c7; border-color: #7dd3fc; color: #fff; }
      .d3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.8rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .d3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .d3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .d3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .d3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .d3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .d3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .d3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .d3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .d3d-table th, .d3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 7px; text-align: left; }
      .d3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
      .d3d-summary { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
    `;
    document.head.appendChild(s);
  }

  function makeTag(text) {
    const sign = APP.createLabelSign(text, "", { width: 0.78, height: 0.24, borderColor: "#38bdf8" });
    return { mesh: sign.mesh, setText: sign.setText };
  }

  function mountDisplacementLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="d3d-shell"><div class="d3d-alert info">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      part: "metal", // 'metal' | 'halogen'
      // Bahagian A
      stripMetal: "Zn", // 'Zn' | 'Cu'
      stripPolished: false,
      metalImmersed: false,
      metalProg: 0,
      // Bahagian B
      halogen: "Cl2", // 'Cl2' | 'Br2'
      halide: "KBr", // 'KBr' | 'KI'
      solvent: "cyclo", // 'cyclo' (lapisan atas) | 'tce' (1,1,1-trikloroetana — lapisan bawah mengikut Akt 1D!)
      halAdded: false,
      cycloAdded: false,
      shakeAnim: 0
    };

    container.innerHTML = `
      <div class="d3d-shell">
        <div class="d3d-head">
          <div>
            <span class="d3d-pill">Eksperimen Wajib T5 Bab 1 • 3D (SP 9.1.1 &amp; 9.1.3) <em class="bi-en-inline">Compulsory Experiment F5 Ch.1</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Penyesaran Logam daripada Larutan Garam &amp; Penyesaran Halogen (Tindak Balas Redoks)<span class="bi-en">Displacement of Metal from Salt Solution &amp; Displacement of Halogen (Redox Reactions)</span></h3>
          </div>
          <div class="d3d-cam-bar">
            <button type="button" class="d3d-cam-btn active" data-cam="rack">🧪 Pandangan Rak Tabung Uji <em class="bi-en-inline">Test Tube Rack View</em></button>
            <button type="button" class="d3d-cam-btn" data-cam="organic">🟣 Zum Lapisan Organik <em class="bi-en-inline">Zoom Organic Layer</em></button>
          </div>
        </div>

        <div class="d3d-modes">
          <button type="button" id="d3PartMetal" class="d3d-mode-btn active">🔩 Bahagian A: Penyesaran Logam (Zn / Cu dalam 4 Garam)<span class="bi-en">Part A: Metal Displacement (Zn / Cu in 4 Salts)</span></button>
          <button type="button" id="d3PartHal" class="d3d-mode-btn">🟣 Bahagian B: Penyesaran Halogen (Cl₂/Br₂ + KBr/KI + Sikloheksana)<span class="bi-en">Part B: Halogen Displacement (Cl₂/Br₂ + KBr/KI + Cyclohexane)</span></button>
        </div>

        <div class="d3d-grid">
          <div class="d3d-stage" id="d3StageWrap">
            <div class="d3d-hud">
              <div style="font-size:0.63rem;color:#e9d5ff;font-weight:800;">UJIAN REDOKS AKTIF / ACTIVE REDOX TEST</div>
              <div id="d3HudVal" style="font-family:'JetBrains Mono',monospace;font-size:0.92rem;font-weight:800;color:#f8fafc;">Kepingan Zn / Zn Strip</div>
            </div>
            <div class="d3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Bandingkan enapan logam &amp; warna lapisan organik atas<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Compare metal deposits &amp; upper/lower organic layer colour</span></div>
          </div>

          <div class="d3d-panel">
            <div id="d3FeedbackSlot"></div>
            <div class="d3d-card" id="d3ActionCard"></div>
          </div>
        </div>
        <div id="d3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#d3StageWrap");
    const hudVal = container.querySelector("#d3HudVal");
    const feedbackSlot = container.querySelector("#d3FeedbackSlot");
    const actionCard = container.querySelector("#d3ActionCard");
    const summarySlot = container.querySelector("#d3SummarySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.028);

    const w0 = Math.max(300, stageWrap.clientWidth || 560), h0 = Math.max(320, stageWrap.clientHeight || 460);
    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 60);
    camera.position.set(...CAM_PRESETS.rack.pos);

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
    controls.target.set(...CAM_PRESETS.rack.target);
    controls.maxPolarAngle = Math.PI / 2 - 0.03;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyL = new THREE.DirectionalLight(0xffffff, 1.35);
    keyL.position.set(4.5, 8.5, 5.5);
    keyL.castShadow = true;
    scene.add(keyL);
    scene.add(APP.createLabBench());

    // Rak 4 Tabung Uji untuk Bahagian A (Penyesaran Logam)
    const metalRack = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x785032, roughness: 0.65 });
    const mrBase = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.10, 0.82), woodMat);
    mrBase.position.y = 0.05; metalRack.add(mrBase);
    [-1.66, 1.66].forEach((px) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.05, 0.5), woodMat); p.position.set(px, 0.57, 0); metalRack.add(p); });
    const mrTop = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.09, 0.54), woodMat);
    mrTop.position.set(0, 1.1, 0); metalRack.add(mrTop);

    const metalTubes = METAL_SALTS.map((ms, idx) => {
      const x = -1.26 + idx * 0.84;
      const g = new THREE.Group();
      g.position.set(x, 0.12, 0);
      const shell = APP.createInvertedTestTube();
      shell.group.rotation.z = Math.PI;
      shell.group.scale.setScalar(1.16);
      shell.group.position.set(0, 1.94, 0);
      shell.group.traverse((c) => { if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false; });
      g.add(shell.group);

      const liqMat = new THREE.MeshPhysicalMaterial({ color: ms.initHex, roughness: 0.12, transparent: true, opacity: ms.initOp, depthWrite: false });
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.138, 0.92, 22), liqMat);
      liq.position.y = 0.56; liq.renderOrder = 3; g.add(liq);

      const stripMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.85 });
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.96, 0.018), stripMat);
      strip.position.set(0, 1.75, 0);
      strip.visible = false;
      g.add(strip);

      // Enapan perang Cu / kelabu Fe pada kepingan logam
      const depMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.88, transparent: true, opacity: 0.0 });
      const dep = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.52, 0.036), depMat);
      dep.position.set(0, 0.42, 0);
      dep.visible = false;
      g.add(dep);

      const lbl = makeTag(ms.formula);
      lbl.mesh.position.set(0, 0.02, 0.42);
      g.add(lbl.mesh);

      metalRack.add(g);
      return { ms, liqMat, strip, stripMat, dep, depMat };
    });

    const lblMetalRack = APP.createLabelSign("Penyesaran Logam / Metal Displacement", "Kepingan Zn / Zn Strip • 5 cm³ (0.5 M)", { width: 2.35, height: 0.44, borderColor: "#38bdf8" });
    lblMetalRack.mesh.position.set(0, 2.42, 0);
    metalRack.add(lblMetalRack.mesh);
    scene.add(metalRack);

    // Tabung Uji Tunggal Besar untuk Bahagian B (Penyesaran Halogen + Pelarut Organik)
    const halGroup = new THREE.Group();

    // Pemegang kaki tabung uji terbuka di hadapan (elak tabung uji terapung/terbaring, kekal jelas 2 lapisan)
    const halStandBase = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.82), woodMat);
    halStandBase.position.set(0, 0.06, -0.05);
    halStandBase.castShadow = true;
    halGroup.add(halStandBase);
    const halStandPost = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.72, 0.12), woodMat);
    halStandPost.position.set(0, 0.92, -0.34);
    halGroup.add(halStandPost);
    const halStandArm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.34), woodMat);
    halStandArm.position.set(0, 1.66, -0.18);
    halGroup.add(halStandArm);
    const halStandRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.028, 10, 24), woodMat);
    halStandRing.rotation.x = Math.PI / 2;
    halStandRing.position.set(0, 1.66, 0.0);
    halGroup.add(halStandRing);

    const halPivot = new THREE.Group();
    halPivot.position.set(0, 0.14, 0);
    const hShell = APP.createInvertedTestTube();
    hShell.group.rotation.z = Math.PI;
    hShell.group.scale.setScalar(1.38);
    hShell.group.position.set(0, 2.25, 0);
    hShell.group.traverse((c) => { if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false; });
    halPivot.add(hShell.group);

    // Lapisan akueus bawah
    const aqMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.12, transparent: true, opacity: 0.38, depthWrite: false });
    const aqMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.162, 0.72, 24), aqMat);
    aqMesh.position.y = 0.46; aqMesh.renderOrder = 3; halPivot.add(aqMesh);

    // Lapisan organik (Sikloheksana = atas; 1,1,1-Trikloroetana = bawah)
    const orgMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.1, transparent: true, opacity: 0.0, depthWrite: false });
    const orgMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.169, 0.168, 0.44, 24), orgMat);
    orgMesh.position.y = 1.04; orgMesh.renderOrder = 4; orgMesh.visible = false; halPivot.add(orgMesh);

    halGroup.add(halPivot);
    const dropper = APP.createDropperBottle("Air Halogen / Halogen Water", "Cl₂ / Br₂", 0xd97706);
    dropper.group.position.set(1.62, 0, 0.22);
    halGroup.add(dropper.group);

    const solventBottle = APP.createDropperBottle("Organik / Organic", "Cyclo / TCE", 0x7c3aed);
    solventBottle.group.position.set(-1.62, 0, 0.22);
    halGroup.add(solventBottle.group);

    // Papan label 3D berkontras tinggi bagi Bahagian B
    const lblHalTube = APP.createLabelSign("Penyesaran Halogen / Halogen Displacement", "Cl₂ + KBr (0.5 M)", { width: 2.05, height: 0.44, borderColor: "#c084fc" });
    lblHalTube.mesh.position.set(0, 2.72, 0);
    halGroup.add(lblHalTube.mesh);

    const lblTopLayer = APP.createLabelSign("Lapisan Atas / Top Layer", "Sikloheksana / Cyclohexane", { width: 1.24, height: 0.34, borderColor: "#f59e0b" });
    lblTopLayer.mesh.position.set(0.95, 1.18, 0.04);
    lblTopLayer.mesh.visible = false;
    halGroup.add(lblTopLayer.mesh);

    const lblBotLayer = APP.createLabelSign("Lapisan Bawah / Bottom Layer", "Akueus / Aqueous", { width: 1.24, height: 0.34, borderColor: "#38bdf8" });
    lblBotLayer.mesh.position.set(0.95, 0.56, 0.04);
    lblBotLayer.mesh.visible = false;
    halGroup.add(lblBotLayer.mesh);

    halGroup.visible = false;
    scene.add(halGroup);

    // Tangan Makmal Bersarung Tangan 3D
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(halPivot, {
      offset: [0.22, 1.56, 0.08],
      rot: [0.08, 0.14, -0.06],
      pose: "grip",
      priority: 2,
      activeFn: () => state.shakeAnim > 0
    });

    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".d3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".d3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="d3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const isMet = state.part === "metal";
      container.querySelector("#d3PartMetal").classList.toggle("active", isMet);
      container.querySelector("#d3PartHal").classList.toggle("active", !isMet);
      metalRack.visible = isMet;
      halGroup.visible = !isMet;

      if (isMet) {
        hudVal.textContent = `${state.stripMetal} / 4 Garam (${state.stripMetal} Strip in 4 Salts)`;
        lblMetalRack.setText("Penyesaran Logam / Metal Displacement", `Kepingan ${state.stripMetal} / ${state.stripMetal} Strip • 5 cm³`, state.stripMetal === "Zn" ? "#38bdf8" : "#f59e0b");
        actionCard.innerHTML = `
          <h4>Bahagian A: Penyesaran Logam daripada Larutan Garamnya (Akt 1C)<span class="bi-en">Part A: Displacement of Metal from Its Salt Solution (Act 1C)</span></h4>
          <p>Pilih kepingan logam (<strong>Zink, Zn</strong> atau <strong>Kuprum, Cu</strong>) dan rendamkan ke dalam 4 tabung uji berisi 5.0 cm³ larutan garam 0.5 mol dm⁻³: Mg(NO₃)₂, Zn(NO₃)₂, FeSO₄ dan CuSO₄.<span class="bi-en">Select a metal strip (<strong>Zinc, Zn</strong> or <strong>Copper, Cu</strong>) and immerse it into 4 test tubes containing 5.0 cm³ of 0.5 mol dm⁻³ salt solutions: Mg(NO₃)₂, Zn(NO₃)₂, FeSO₄, and CuSO₄.</span></p>
          <div class="d3d-chips">
            <button type="button" class="d3d-chip ${state.stripMetal === "Zn" ? "active" : ""}" data-sm="Zn">Kepingan Zink (Zn) <em class="bi-en-inline">Zinc Strip</em></button>
            <button type="button" class="d3d-chip ${state.stripMetal === "Cu" ? "active" : ""}" data-sm="Cu">Kepingan Kuprum (Cu) <em class="bi-en-inline">Copper Strip</em></button>
          </div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="d3PolishBtn" class="d3d-btn d3d-btn-amber" ${state.stripPolished ? "disabled" : ""}>🧽 1. Gosok Kepingan ${state.stripMetal} dengan Kertas Pasir (Singkir Oksida) <em class="bi-en-inline">Clean ${state.stripMetal} Strip with Sandpaper</em></button>
            <button type="button" id="d3ImmerseBtn" class="d3d-btn d3d-btn-primary" ${!state.stripPolished || state.metalImmersed ? "disabled" : ""}>🔩 2. Rendam Kepingan ${state.stripMetal} ke dalam 4 Tabung Uji <em class="bi-en-inline">Immerse ${state.stripMetal} Strip into 4 Test Tubes</em></button>
          </div>
        `;
        actionCard.querySelectorAll("[data-sm]").forEach((b) => b.addEventListener("click", () => {
          state.stripMetal = b.getAttribute("data-sm");
          state.stripPolished = false; state.metalImmersed = false; state.metalProg = 0;
          metalTubes.forEach((mt) => {
            mt.liqMat.color.setHex(mt.ms.initHex); mt.liqMat.opacity = mt.ms.initOp;
            mt.strip.visible = false; mt.strip.position.y = 1.75;
            mt.stripMat.color.setHex(state.stripMetal === "Zn" ? 0x94a3b8 : 0xd97706);
            mt.dep.visible = false; mt.depMat.opacity = 0;
          });
          setFeedback("info", `🔩 Kepingan <strong>${state.stripMetal}</strong> dipilih. Gosok dahulu dengan kertas pasir sebelum merendam (Aktiviti 1C).<span class="bi-en"><strong>${state.stripMetal}</strong> strip selected. Clean with sandpaper first before immersing (Activity 1C).</span>`);
          renderUI();
        }));
        actionCard.querySelector("#d3PolishBtn").addEventListener("click", () => {
          state.stripPolished = true;
          autoHand.pulse(metalRack, 1.15, { offset: [1.35, 1.72, 0.16], rot: [0.10, 0.14, -0.08], pose: "pinch" });
          setFeedback("info", `✨ Kepingan <strong>${state.stripMetal}</strong> telah digosok berkilat tanpa lapisan oksida. Kini sedia direndam!<span class="bi-en"><strong>${state.stripMetal}</strong> strip polished shiny without oxide layer. Ready to immerse!</span>`);
          renderUI();
        });
        actionCard.querySelector("#d3ImmerseBtn").addEventListener("click", () => {
          state.metalImmersed = true;
          metalTubes.forEach((mt) => {
            mt.strip.visible = true;
            mt.stripMat.color.setHex(state.stripMetal === "Zn" ? 0x94a3b8 : 0xd97706);
          });
          autoHand.pulse(metalTubes[3].strip, 1.35, { offset: [0.10, 0.36, 0.08], rot: [0.08, 0.14, -0.08], pose: "pinch" });
          setFeedback("success", state.stripMetal === "Zn"
            ? '✅ <strong>Zn + CuSO₄:</strong> Enapan perang Cu terbentuk &amp; larutan biru pudar menjadi tidak berwarna! <strong>Zn + FeSO₄:</strong> Enapan kelabu Fe &amp; hijau pucat pudar. Tiada perubahan dalam Mg(NO₃)₂ / Zn(NO₃)₂.<span class="bi-en"><strong>Zn + CuSO₄:</strong> Brown Cu deposit forms &amp; blue solution fades to colourless! <strong>Zn + FeSO₄:</strong> Grey Fe deposit &amp; pale green fades. No change in Mg(NO₃)₂ / Zn(NO₃)₂.</span>'
            : 'ℹ️ <strong>Kepingan Kuprum (Cu):</strong> Tiada perubahan dalam Mg(NO₃)₂, Zn(NO₃)₂ mahupun FeSO₄ kerana Cu kurang elektropositif (E° = +0.34 V).<span class="bi-en"><strong>Copper Strip (Cu):</strong> No change in Mg(NO₃)₂, Zn(NO₃)₂, or FeSO₄ because Cu is less electropositive (E° = +0.34 V).</span>');
          renderUI();
        });

        summarySlot.innerHTML = state.metalImmersed ? `
          <div class="d3d-summary">
            <h4 style="margin:0 0 8px 0;color:#6ee7b7;font-size:0.95rem;">✅ Analisis Redoks Penyesaran Logam (Zn + CuSO₄)<span class="bi-en">Redox Analysis of Metal Displacement (Zn + CuSO₄)</span></h4>
            <table class="d3d-table">
              <thead><tr><th>Pengoksidaan<span class="bi-en">Oxidation</span></th><th>Penurunan<span class="bi-en">Reduction</span></th><th>Agen Pengoksidaan<span class="bi-en">Oxidising Agent</span></th><th>Agen Penurunan<span class="bi-en">Reducing Agent</span></th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Zn</strong> (Zn → Zn²⁺ + 2e⁻)</td>
                  <td><strong>Ion Cu²⁺ <em class="bi-en-inline">Cu²⁺ ion</em></strong> (Cu²⁺ + 2e⁻ → Cu)</td>
                  <td><strong>Ion Cu²⁺ <em class="bi-en-inline">Cu²⁺ ion</em></strong><span class="bi-en">menerima elektron / receives electrons</span></td>
                  <td><strong>Logam Zn <em class="bi-en-inline">Zn metal</em></strong><span class="bi-en">menderma elektron / donates electrons</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        ` : "";
      } else {
        const key = `${state.halogen}_${state.halide}`;
        const rx = HAL_REACTIONS[key];
        const halStr = state.halogen === "Cl2" ? "Cl₂" : "Br₂";
        hudVal.textContent = `${halStr} + ${state.halide}`;
        lblHalTube.setText("Penyesaran Halogen / Halogen Displacement", `${halStr} + ${state.halide} (0.5 M)`, rx.orgHex === 0x7e22ce ? "#c084fc" : "#f59e0b");
        actionCard.innerHTML = `
          <h4>Bahagian B: Penyesaran Halogen (Akt 1D — Lapisan Organik)<span class="bi-en">Part B: Halogen Displacement (Act 1D — Organic Layer)</span></h4>
          <p>Tuangkan 2.0 cm³ larutan halida 0.5 mol dm⁻³ dan 2.0 cm³ air halogen, kemudian tambah 2.0 cm³ pelarut organik &amp; goncang kuat 30 s untuk mengesahkan warna halogen.<span class="bi-en">Pour 2.0 cm³ of 0.5 mol dm⁻³ halide solution and 2.0 cm³ of halogen water, then add 2.0 cm³ of organic solvent &amp; shake vigorously for 30 s to confirm the halogen colour.</span></p>
          <div class="d3d-chips">
            <button type="button" class="d3d-chip ${state.halogen === "Cl2" ? "active" : ""}" data-hl="Cl2">Air Klorin (Cl₂) <em class="bi-en-inline">Chlorine Water</em></button>
            <button type="button" class="d3d-chip ${state.halogen === "Br2" ? "active" : ""}" data-hl="Br2">Air Bromin (Br₂) <em class="bi-en-inline">Bromine Water</em></button>
          </div>
          <div class="d3d-chips">
            <button type="button" class="d3d-chip ${state.halide === "KBr" ? "active" : ""}" data-hd="KBr">Larutan KBr <em class="bi-en-inline">KBr Solution</em></button>
            <button type="button" class="d3d-chip ${state.halide === "KI" ? "active" : ""}" data-hd="KI">Larutan KI <em class="bi-en-inline">KI Solution</em></button>
          </div>
          <div class="d3d-chips">
            <button type="button" class="d3d-chip ${state.solvent === "cyclo" ? "active" : ""}" data-sv="cyclo">Sikloheksana (Atas) <em class="bi-en-inline">Cyclohexane (Top)</em></button>
            <button type="button" class="d3d-chip ${state.solvent === "tce" ? "active" : ""}" data-sv="tce">1,1,1-Trikloroetana (Bawah) <em class="bi-en-inline">1,1,1-Trichloroethane (Bottom)</em></button>
          </div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="d3AddHalBtn" class="d3d-btn d3d-btn-amber" ${state.halAdded ? "disabled" : ""}>💧 1. Tambah 2.0 cm³ ${state.halogen === "Cl2" ? "Air Klorin (Cl₂)" : "Air Bromin (Br₂)"} ke ${state.halide} <em class="bi-en-inline">Add Halogen Water</em></button>
            <button type="button" id="d3AddCycBtn" class="d3d-btn d3d-btn-primary" ${!state.halAdded || state.cycloAdded ? "disabled" : ""}>🧪 2. Tambah 2.0 cm³ ${state.solvent === "cyclo" ? "Sikloheksana" : "1,1,1-Trikloroetana"} &amp; Goncang 30 s <em class="bi-en-inline">Add Organic Solvent &amp; Shake</em></button>
          </div>
        `;
        const resetHal = () => {
          state.halAdded = false; state.cycloAdded = false;
          aqMesh.position.y = 0.46;
          aqMat.color.setHex(0xe0f2fe); aqMat.opacity = 0.38;
          orgMesh.visible = false; orgMat.opacity = 0;
          lblTopLayer.mesh.visible = false;
          lblBotLayer.mesh.visible = false;
        };
        actionCard.querySelectorAll("[data-hl]").forEach((b) => b.addEventListener("click", () => { state.halogen = b.getAttribute("data-hl"); resetHal(); renderUI(); }));
        actionCard.querySelectorAll("[data-hd]").forEach((b) => b.addEventListener("click", () => { state.halide = b.getAttribute("data-hd"); resetHal(); renderUI(); }));
        actionCard.querySelectorAll("[data-sv]").forEach((b) => b.addEventListener("click", () => { state.solvent = b.getAttribute("data-sv"); resetHal(); renderUI(); }));
        actionCard.querySelector("#d3AddHalBtn").addEventListener("click", () => {
          state.halAdded = true;
          aqMat.color.setHex(rx.orgHex === 0x7e22ce ? 0x92400e : 0xb45309);
          aqMat.opacity = 0.62;
          autoHand.pulse(dropper.dropperGroup, 1.25, { offset: [0.06, 0.24, 0.04], rot: [0.10, 0.14, -0.10], pose: "pinch" });
          setFeedback("info", '💧 Air halogen ditambah. Tambah pelarut organik &amp; goncang kuat untuk mengenal pasti halogen dalam lapisan organik!<span class="bi-en">Halogen water added. Add organic solvent &amp; shake vigorously to identify the halogen in the organic layer!</span>');
          renderUI();
        });
        actionCard.querySelector("#d3AddCycBtn").addEventListener("click", () => {
          state.cycloAdded = true;
          state.shakeAnim = 0.01;
          orgMesh.visible = true;
          const shortColor = rx.orgHex === 0x7e22ce ? "Ungu / Purple (I₂)" : "Perang / Brown (Br₂)";
          const orgBorder = rx.orgHex === 0x7e22ce ? "#c084fc" : "#f59e0b";
          if (state.solvent === "tce") {
            // 1,1,1-trikloroetana lebih tumpat daripada air -> lapisan BAWAH!
            orgMesh.position.y = 0.34;
            aqMesh.position.y = 0.92;
            lblTopLayer.setText("Atas / Top", "Akueus / Aqueous", "#38bdf8");
            lblBotLayer.setText("CH₃CCl₃ (Bawah/Bot)", shortColor, orgBorder);
          } else {
            // Sikloheksana kurang tumpat daripada air -> lapisan ATAS!
            orgMesh.position.y = 1.04;
            aqMesh.position.y = 0.46;
            lblTopLayer.setText("Cyclohexane (Atas/Top)", shortColor, orgBorder);
            lblBotLayer.setText("Bawah / Bottom", "Akueus / Aqueous", "#38bdf8");
          }
          lblTopLayer.mesh.visible = true;
          lblBotLayer.mesh.visible = true;
          orgMat.color.setHex(rx.orgHex);
          orgMat.opacity = 0.88;
          aqMat.color.setHex(0xe0f2fe); aqMat.opacity = 0.36;
          autoHand.pulse(halPivot, 1.35);
          setCameraPreset("organic");
          setFeedback("success", `🟣 <strong>Lapisan Organik (${state.solvent === "tce" ? "Bawah / Bottom — CH₃CCl₃" : "Atas / Top — Sikloheksana / Cyclohexane"}): ${rx.orgName}</strong>!`);
          renderUI();
        });

        summarySlot.innerHTML = state.cycloAdded ? `
          <div class="d3d-summary">
            <h4 style="margin:0 0 8px 0;color:#6ee7b7;font-size:0.95rem;">✅ Rumusan Redoks Penyesaran Halogen (${state.halogen === "Cl2" ? "Cl₂" : "Br₂"} + ${state.halide})<span class="bi-en">Redox Summary of Halogen Displacement (${state.halogen === "Cl2" ? "Cl₂" : "Br₂"} + ${state.halide})</span></h4>
            <table class="d3d-table">
              <thead><tr><th>Bahan Dioksidakan<span class="bi-en">Substance Oxidised</span></th><th>Bahan Diturunkan<span class="bi-en">Substance Reduced</span></th><th>Agen Pengoksidaan<span class="bi-en">Oxidising Agent</span></th><th>Agen Penurunan<span class="bi-en">Reducing Agent</span></th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>${rx.oxSub}</strong><br/><small>${rx.ox}</small></td>
                  <td><strong>${rx.redSub}</strong><br/><small>${rx.red}</small></td>
                  <td><strong>${rx.oxAgent}</strong></td>
                  <td><strong>${rx.redAgent}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        ` : "";
      }
    }

    container.querySelector("#d3PartMetal").addEventListener("click", () => { state.part = "metal"; setCameraPreset("rack"); renderUI(); });
    container.querySelector("#d3PartHal").addEventListener("click", () => { state.part = "halogen"; setCameraPreset("organic"); renderUI(); });

    let rafId = 0, disposed = false, lastTs = performance.now();
    const COL_CLEAR = new THREE.Color(0xe0f2fe);

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.25, (now - lastTs) / 1000);
      lastTs = now;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      if (state.part === "metal" && state.metalImmersed) {
        state.metalProg = Math.min(1, state.metalProg + dt * 0.65);
        const stripE0 = state.stripMetal === "Zn" ? -0.76 : +0.34;
        metalTubes.forEach((mt) => {
          mt.strip.position.y += (0.62 - mt.strip.position.y) * Math.min(1, dt * 6);
          const displaces = stripE0 < mt.ms.e0;
          if (displaces) {
            mt.liqMat.color.lerp(COL_CLEAR, Math.min(1, dt * 2.2));
            mt.liqMat.opacity += (0.36 - mt.liqMat.opacity) * Math.min(1, dt * 2.2);
            mt.dep.visible = true;
            mt.depMat.color.setHex(mt.ms.id === "Cu" ? 0xb45309 : 0x475569);
            mt.depMat.opacity = state.metalProg * 0.95;
          }
        });
      }

      if (state.shakeAnim > 0) {
        state.shakeAnim = Math.min(1, state.shakeAnim + dt * 1.4);
        halPivot.rotation.z = Math.sin(state.shakeAnim * Math.PI * 8) * 0.2 * (1 - state.shakeAnim);
        if (state.shakeAnim >= 1) { state.shakeAnim = 0; halPivot.rotation.z = 0; }
      }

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

    setFeedback("info", '🔩 <strong>Bahagian A:</strong> Pilih kepingan Zn atau Cu dan rendam ke dalam 4 larutan garam untuk menguji penyesaran logam.<span class="bi-en"><strong>Part A:</strong> Choose Zn or Cu strip and immerse into 4 salt solutions to test metal displacement.</span>');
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

  global.KIMIA_DISPLACEMENT_3D = { mountDisplacementLab3D };
})(window);
