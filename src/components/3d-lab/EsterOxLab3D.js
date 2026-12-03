/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T5 Bab 2 (SP 10.3.2 • Akt 2C & 2E)
   Pengoksidaan Etanol (C₂H₅OH → CH₃COOH) & Penyediaan Ester (Etil Etanoat)
   Sifar geometri radas kaca baharu (guna semula TestTube, Beaker, BunsenBurner,
   Dropper, DeliveryTube & RetortStand daripada ApparatusLibrary).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.25, 2.68, 6.55], target: [0.25, 1.68, 0.0] },
    tube: { pos: [-0.85, 2.38, 3.25], target: [-0.85, 2.12, 0.0] },
    ester: { pos: [1.65, 1.48, 2.85], target: [1.65, 0.92, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("est3d-styles")) return;
    const s = document.createElement("style");
    s.id = "est3d-styles";
    s.textContent = `
      .es3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .es3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .es3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(245,158,11,0.16); border: 1px solid rgba(250,204,21,0.45); color: #fde68a; }
      .es3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .es3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .es3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .es3d-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .es3d-mode-btn { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .es3d-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .es3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .es3d-grid { grid-template-columns: 1fr; } }
      .es3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .es3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .es3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(250,204,21,0.45); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 225px; }
      .es3d-aroma { position: absolute; bottom: 44px; left: 12px; z-index: 5; background: rgba(16,185,129,0.22); border: 1px solid rgba(52,211,153,0.6); border-radius: 10px; padding: 7px 11px; font-size: 0.76rem; font-weight: 800; color: #a7f3d0; display: none; }
      .es3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .es3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .es3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .es3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .es3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .es3d-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 7px; }
      .es3d-chip { background: rgba(30,41,59,0.9); color: #e2e8f0; border: 1px solid rgba(148,163,184,0.3); border-radius: 8px; padding: 6px 10px; font-size: 0.76rem; font-weight: 800; cursor: pointer; }
      .es3d-chip.active { background: #0284c7; border-color: #7dd3fc; color: #fff; }
      .es3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.79rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .es3d-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .es3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .es3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .es3d-btn-rose { background: linear-gradient(135deg,#e11d48,#f43f5e); color: #fff; }
      .es3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .es3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .es3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .es3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .es3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .es3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .es3d-summary { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
      .es3d-eq { font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.3); border-radius: 9px; padding: 9px 11px; color: #7dd3fc; margin-top: 7px; }
    `;
    document.head.appendChild(s);
  }

  function mountEsterOxLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="es3d-shell"><div class="es3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      part: "ox", // 'ox' (Bahagian A: Pengoksidaan) | 'ester' (Bahagian B: Pengesteran)
      // Bahagian A
      oxidizer: "KMnO4", // 'KMnO4' (Ungu->Tak berwarna) | 'K2Cr2O7' (Jingga->Hijau)
      oxStep: 0, // 0=init, 1=mixed, 2=heating/distilling, 3=distilled+litmusRed
      oxProg: 0,
      // Bahagian B
      estStep: 0, // 0=init, 1=mixedAcidAlc, 2=catalystAdded, 3=warmed, 4=pouredIntoWater(floating ester!)
      estWarmProg: 0,
      estLayerAlpha: 0,
      dropAnim: 0,
      pourAnim: 0
    };

    container.innerHTML = `
      <div class="es3d-shell">
        <div class="es3d-head">
          <div>
            <span class="es3d-pill">Eksperimen Wajib T5 Bab 2 • 3D (Aktiviti 2C &amp; 2E • SP 10.3.2) <em class="bi-en-inline">Compulsory Experiment F5 Ch.2</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Pengoksidaan Etanol (C₂H₅OH) &amp; Penyediaan Ester (Etil Etanoat)<span class="bi-en">Oxidation of Ethanol (C₂H₅OH) &amp; Preparation of Ester (Ethyl Ethanoate)</span></h3>
          </div>
          <div class="es3d-cam-bar">
            <button type="button" class="es3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="es3d-cam-btn" data-cam="tube">🧪 Zum Tabung Didih <em class="bi-en-inline">Zoom Boiling Tube</em></button>
            <button type="button" class="es3d-cam-btn" data-cam="ester">🍏 Zum Lapisan Ester <em class="bi-en-inline">Zoom Ester Layer</em></button>
          </div>
        </div>

        <div class="es3d-modes">
          <button type="button" id="es3PartOx" class="es3d-mode-btn active">🧪 Bahagian A: Pengoksidaan Etanol → Asid Etanoik (Akt 2C) <em class="bi-en-inline">Part A: Oxidation of Ethanol → Ethanoic Acid</em></button>
          <button type="button" id="es3PartEst" class="es3d-mode-btn">🍏 Bahagian B: Pengesteran → Etil Etanoat (Akt 2E) <em class="bi-en-inline">Part B: Esterification → Ethyl Ethanoate</em></button>
        </div>

        <div class="es3d-grid">
          <div class="es3d-stage" id="es3StageWrap">
            <div class="es3d-aroma" id="es3AromaBadge">🍏 Bau Wangi Buah-buahan (Etil Etanoat) <em class="bi-en-inline">Sweet Fruity Smell (Ethyl Ethanoate)</em></div>
            <div class="es3d-hud">
              <div style="font-size:0.63rem;color:#fde68a;font-weight:800;" id="es3HudK">PROSES AKTIF / ACTIVE PROCESS</div>
              <div id="es3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">Pengoksidaan Etanol / Ethanol Oxidation</div>
            </div>
            <div class="es3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Ikut langkah penyulingan &amp; pengesteran KSSM<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Follow the KSSM distillation &amp; esterification steps</span></div>
          </div>

          <div class="es3d-panel">
            <div id="es3FeedbackSlot"></div>
            <div class="es3d-card" id="es3ActionCard"></div>
            <div class="es3d-card" style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.78rem;color:#cbd5e1;">Set semula radas eksperimen semasa<span class="bi-en">Reset current experiment apparatus</span></span>
              <button type="button" id="es3ResetBtn" class="es3d-btn es3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>
        <div id="es3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#es3StageWrap");
    const aromaBadge = container.querySelector("#es3AromaBadge");
    const hudK = container.querySelector("#es3HudK");
    const hudV = container.querySelector("#es3HudV");
    const feedbackSlot = container.querySelector("#es3FeedbackSlot");
    const actionCard = container.querySelector("#es3ActionCard");
    const summarySlot = container.querySelector("#es3SummarySlot");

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

    // 1. Kaki Retort memegang Tabung Didih (Kiri) + Penunu Bunsen di bawah
    const retort = APP.createRetortStand();
    retort.group.scale.set(0.60, 0.48, 0.60);
    retort.group.position.set(-0.85, 0.0, 0.0);
    scene.add(retort.group);

    const burner = APP.createBunsenBurner();
    burner.group.position.set(-0.85, 0.0, 0.0);
    burner.group.scale.set(0.72, 0.72, 0.72);
    scene.add(burner.group);

    // Tabung Didih Utama (diapit pada kaki retort di x = -0.85)
    const boilPivot = new THREE.Group();
    boilPivot.position.set(-0.85, 1.48, 0.0);
    const boilShell = APP.createInvertedTestTube();
    boilShell.group.rotation.z = Math.PI;
    boilShell.group.scale.setScalar(1.32);
    boilShell.group.position.set(0, 2.15, 0);
    boilShell.group.traverse((c) => { if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false; });
    boilPivot.add(boilShell.group);

    const boilLiqMat = new THREE.MeshPhysicalMaterial({ color: 0x7e22ce, roughness: 0.12, transparent: true, opacity: 0.0, depthWrite: false });
    const boilLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.155, 0.78, 24), boilLiqMat);
    boilLiq.position.y = 0.48; boilLiq.renderOrder = 3; boilPivot.add(boilLiq);
    scene.add(boilPivot);

    // 2. Bikar Air Sejuk + Tabung Uji Penerima Hasil Sulingan (Kanan, x = 1.65)
    const coldBeaker = APP.createBeaker("Air Sejuk / Cold Water", "H₂O", 0xbae6fd);
    coldBeaker.group.scale.set(1.22, 1.12, 1.22);
    coldBeaker.group.position.set(1.65, 0.0, 0.0);
    coldBeaker.setLiquidState(0.72, new THREE.Color(0xbae6fd), 0.42);
    scene.add(coldBeaker.group);

    // Lapisan berminyak tidak berwarna Etil Etanoat terapung di permukaan air bikar (Bahagian B)
    const esterLayerMat = new THREE.MeshPhysicalMaterial({
      color: 0xfef9c3, roughness: 0.06, metalness: 0.08,
      transparent: true, opacity: 0.0, ior: 1.45, clearcoat: 1.0, depthWrite: false
    });
    const esterLayer = new THREE.Mesh(new THREE.CylinderGeometry(0.555, 0.555, 0.13, 32), esterLayerMat);
    esterLayer.position.set(1.65, 0.66, 0.0);
    esterLayer.renderOrder = 4;
    esterLayer.visible = false;
    scene.add(esterLayer);

    // Zarah wangian buah-buahan (fruity aroma sparkles) naik daripada lapisan ester
    const aromaDots = [];
    const aGeo = new THREE.OctahedronGeometry(0.032, 0);
    const aMat = new THREE.MeshBasicMaterial({ color: 0x6ee7b7, transparent: true, opacity: 0.8 });
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(aGeo, aMat);
      m.visible = false;
      m.userData = { a: i * 0.9, r: 0.12 + (i % 3) * 0.12, p: i / 10 };
      scene.add(m);
      aromaDots.push(m);
    }

    // Tabung Uji Penerima Hasil Sulingan (Bahagian A: Pengoksidaan) + Salur Penghantar + Kertas Litmus Biru -> Merah
    const recvGroup = new THREE.Group();
    recvGroup.position.set(1.65, 0.14, 0.0);
    const recvShell = APP.createInvertedTestTube();
    recvShell.group.rotation.z = Math.PI;
    recvShell.group.scale.setScalar(1.12);
    recvShell.group.position.set(0, 1.88, 0);
    recvShell.group.traverse((c) => { if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false; });
    recvGroup.add(recvShell.group);

    const distLiqMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.1, transparent: true, opacity: 0.45, depthWrite: false });
    const distLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.136, 0.132, 0.52, 22), distLiqMat);
    distLiq.position.y = 0.34; distLiq.scale.y = 0.02; distLiq.visible = false; distLiq.renderOrder = 3;
    recvGroup.add(distLiq);

    const litmus = APP.createLitmusPaper({
      initialColor: "blue",
      width: 0.145,
      height: 0.56,
      tweezersSide: "top",
      withTag: true,
      tagOffset: [0.0, 0.52, 0.08]
    });
    const litmusStrip = litmus.group;
    const LITMUS_HIGH_Y = 2.08;
    const LITMUS_DIP_Y = 0.62;
    litmusStrip.position.set(0.0, LITMUS_HIGH_Y, 0.02);
    litmusStrip.rotation.z = 0.08;
    litmusStrip.visible = false;
    recvGroup.add(litmusStrip);
    let litmusAnimT = 0;
    scene.add(recvGroup);

    const delivery = APP.createDeliveryTube([
      [-0.85, 3.60, 0.0],
      [-0.85, 4.05, 0.0],
      [0.40, 4.18, 0.0],
      [1.65, 3.65, 0.0],
      [1.65, 1.35, 0.0]
    ]);
    scene.add(delivery.group);

    // Botol Penitis H₂SO₄ Pekat (Bahagian B)
    const dropper = APP.createDropperBottle("H₂SO₄ Pekat / Conc.", "Mangkin / Catalyst", 0xf59e0b);
    dropper.group.position.set(0.35, 0.0, 1.05);
    scene.add(dropper.group);

    // Papan Label 3D Berkontras Tinggi
    const lblBoil = APP.createLabelSign("Tabung Didih / Boiling Tube", "Etanol / Ethanol + KMnO₄", { width: 1.56, height: 0.44, borderColor: "#c084fc" });
    lblBoil.mesh.position.set(-2.08, 2.48, 0.05);
    scene.add(lblBoil.mesh);

    const lblRecv = APP.createLabelSign("Hasil Sulingan / Distillate", "Air Sejuk / Cold Water (Litmus)", { width: 1.62, height: 0.42, borderColor: "#38bdf8" });
    lblRecv.mesh.position.set(1.65, 0.22, 0.96);
    lblRecv.mesh.rotation.x = -0.42;
    scene.add(lblRecv.mesh);

    const lblEsterLayer = APP.createLabelSign("Lapisan Ester / Ethyl Ethanoate", "Kurang Tumpat / Less Dense • Fruity", { width: 1.72, height: 0.42, borderColor: "#34d399" });
    lblEsterLayer.mesh.position.set(1.65, 1.72, 0.0);
    lblEsterLayer.mesh.visible = false;
    scene.add(lblEsterLayer.mesh);

    // Tangan Makmal Bersarung Tangan 3D (litmus sudah ada tangan terbina dalam!)
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(dropper.dropperGroup, {
      offset: [0.06, 0.24, 0.04],
      rot: [0.10, 0.14, -0.08],
      pose: "pinch",
      priority: 3,
      activeFn: () => state.dropAnim > 0
    });
    autoHand.register(boilPivot, {
      offset: [0.20, 1.65, 0.08],
      rot: [0.08, 0.14, -0.06],
      pose: "grip",
      priority: 2,
      activeFn: () => state.pourAnim > 0
    });

    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".es3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".es3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="es3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const isOx = state.part === "ox";
      container.querySelector("#es3PartOx").classList.toggle("active", isOx);
      container.querySelector("#es3PartEst").classList.toggle("active", !isOx);

      recvGroup.visible = isOx;
      delivery.group.visible = isOx;
      dropper.group.visible = !isOx;
      lblEsterLayer.mesh.visible = !isOx && state.estStep >= 4;
      aromaBadge.style.display = (!isOx && state.estStep >= 4) || (isOx && state.oxStep >= 3) ? "block" : "none";
      aromaBadge.innerHTML = isOx
        ? "🍶 Bau Cuka Tajam (Asid Etanoik, CH₃COOH) <em class=\"bi-en-inline\">Sharp Vinegar Smell (Ethanoic Acid)</em>"
        : "🍏 Bau Wangi Buah-buahan (Etil Etanoat) <em class=\"bi-en-inline\">Sweet Fruity Smell (Ethyl Ethanoate)</em>";

      if (isOx) {
        const isKm = state.oxidizer === "KMnO4";
        lblBoil.setText("Tabung Didih / Boiling Tube", isKm ? "5cm³ KMnO₄ + 3cm³ C₂H₅OH" : "5cm³ K₂Cr₂O₇ + 3cm³ C₂H₅OH", isKm ? "#c084fc" : "#fb923c");
        lblRecv.setText("Hasil Sulingan / Distillate", state.oxStep >= 3 ? "Litmus: Biru→Merah / Blue→Red" : "Air Sejuk / Cold Water (CH₃COOH)", state.oxStep >= 3 ? "#f87171" : "#38bdf8");
        hudK.textContent = "BAHAGIAN A / PART A • PENGOKSIDAAN / OXIDATION";
        hudV.textContent = isKm ? "KMnO₄ Berasid (Ungu→Jernih / Purple→Colourless)" : "K₂Cr₂O₇ Berasid (Jingga→Hijau / Orange→Green)";
        actionCard.innerHTML = `
          <h4>Bahagian A: Pengoksidaan Etanol → Asid Etanoik (Aktiviti 2C)<span class="bi-en">Part A: Oxidation of Ethanol → Ethanoic Acid (Activity 2C)</span></h4>
          <p>Campurkan 5.0 cm³ agen pengoksidaan berasid (+ 10 titis H₂SO₄ pekat) dengan 3.0 cm³ etanol, panaskan secara penyulingan untuk mengumpul hasil sulingan, lalu uji dengan kertas litmus biru.<span class="bi-en">Mix 5.0 cm³ of acidified oxidising agent (+ 10 drops of concentrated H₂SO₄) with 3.0 cm³ of ethanol, heat by distillation to collect the distillate, then test with blue litmus paper.</span></p>
          <div class="es3d-chips">
            <button type="button" class="es3d-chip ${isKm ? "active" : ""}" data-ox="KMnO4">KMnO₄ Berasid (Ungu) <em class="bi-en-inline">Acidified (Purple)</em></button>
            <button type="button" class="es3d-chip ${!isKm ? "active" : ""}" data-ox="K2Cr2O7">K₂Cr₂O₇ Berasid (Jingga) <em class="bi-en-inline">Acidified (Orange)</em></button>
          </div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="es3Ox1" class="es3d-btn es3d-btn-primary" ${state.oxStep !== 0 ? "disabled" : ""}>🧪 1. Tambah 5.0 cm³ ${state.oxidizer} Berasid + 3.0 cm³ Etanol <em class="bi-en-inline">Add Acidified ${state.oxidizer} + Ethanol</em></button>
            <button type="button" id="es3Ox2" class="es3d-btn es3d-btn-rose" ${state.oxStep !== 1 ? "disabled" : ""}>🔥 2. Panaskan Perlahan &amp; Kumpul Hasil Sulingan <em class="bi-en-inline">Heat Gently &amp; Collect Distillate</em></button>
            <button type="button" id="es3Ox3" class="es3d-btn es3d-btn-blue" ${state.oxStep !== 2 ? "disabled" : ""}>📜 3. Celup Kertas Litmus Biru ke dalam Hasil Sulingan <em class="bi-en-inline">Dip Blue Litmus Paper into Distillate</em></button>
          </div>
        `;
        actionCard.querySelectorAll("[data-ox]").forEach((b) => b.addEventListener("click", () => {
          state.oxidizer = b.getAttribute("data-ox");
          resetCurrentPart();
        }));
        actionCard.querySelector("#es3Ox1").addEventListener("click", () => {
          state.oxStep = 1;
          boilLiqMat.color.setHex(isKm ? 0x7e22ce : 0xea580c);
          boilLiqMat.opacity = 0.82;
          autoHand.pulse(boilPivot, 1.15);
          setCameraPreset("tube");
          setFeedback("info", `🧪 Campuran 5.0 cm³ <strong>${state.oxidizer} berasid</strong> + 3.0 cm³ etanol disediakan dalam tabung didih. Panaskan perlahan-lahan untuk penyulingan.<span class="bi-en">Mixture of 5.0 cm³ acidified ${state.oxidizer} + 3.0 cm³ ethanol is prepared in the boiling tube. Heat gently for distillation.</span>`);
          renderUI();
        });
        actionCard.querySelector("#es3Ox2").addEventListener("click", () => {
          state.oxStep = 2;
          burner.setLit(true);
          autoHand.pulse(burner.group, 1.2, { offset: [0.16, 0.46, 0.12], rot: [0.12, 0.14, -0.08], pose: "pinch" });
          setCameraPreset("overview");
          setFeedback("warn", isKm
            ? "🔥 <strong>Warna ungu KMnO₄ berasid bertukar tidak berwarna!</strong> Hasil sulingan asid etanoik sedang terkumpul dalam tabung uji air sejuk.<span class=\"bi-en\">Purple colour of acidified KMnO₄ turns colourless! Ethanoic acid distillate is collecting in the cold-water test tube.</span>"
            : "🔥 <strong>Warna jingga K₂Cr₂O₇ berasid bertukar hijau (ion Cr³⁺)!</strong> Hasil sulingan sedang terkumpul.<span class=\"bi-en\">Orange colour of acidified K₂Cr₂O₇ turns green (Cr³⁺ ions)! The distillate is collecting.</span>");
          renderUI();
        });
        actionCard.querySelector("#es3Ox3").addEventListener("click", () => {
          state.oxStep = 3;
          burner.setLit(false);
          litmusAnimT = 0.001;
          litmusStrip.visible = true;
          litmusStrip.position.y = LITMUS_HIGH_Y;
          litmus.setOriginalColor("blue");
          litmus.setTag("LITMUS BIRU / BLUE", "#60a5fa");
          setCameraPreset("ester");
          setFeedback("success", "📜 <strong>Kertas litmus biru dicelup → bertukar MERAH!</strong> Bau cuka tajam mengesahkan hasil sulingan ialah <strong>asid etanoik (CH₃COOH)</strong>.<span class=\"bi-en\">Blue litmus paper dipped → turns RED! Sharp vinegar smell confirms the distillate is ethanoic acid (CH₃COOH).</span>");
          renderUI();
        });

        summarySlot.innerHTML = state.oxStep >= 3 ? `
          <div class="es3d-summary">
            <h4 style="margin:0 0 6px 0;color:#6ee7b7;">✅ Rumusan Pengoksidaan Etanol (Aktiviti Makmal 2C)<span class="bi-en">Summary of Oxidation of Ethanol (Laboratory Activity 2C)</span></h4>
            <div class="es3d-eq">C₂H₅OH(ce) + 2[O] → CH₃COOH(ak) + H₂O(ce)</div>
            <p style="margin:8px 0 0 0;font-size:0.78rem;color:#cbd5e1;">Etanol dioksidakan oleh agen pengoksidaan berasid (KMnO₄ ungu → tidak berwarna; K₂Cr₂O₇ jingga → hijau) menghasilkan <strong>asid etanoik</strong> yang bersifat asid (menukarkan kertas litmus biru kepada merah) dan berbau cuka.<span class="bi-en">Ethanol is oxidised by an acidified oxidising agent (purple KMnO₄ → colourless; orange K₂Cr₂O₇ → green) to produce ethanoic acid which is acidic (turns blue litmus paper red) and has a vinegar smell.</span></p>
          </div>
        ` : "";
      } else {
        lblBoil.setText("Tabung Didih / Boiling Tube", "2cm³ CH₃COOH + 4cm³ C₂H₅OH", "#f59e0b");
        lblRecv.setText("Bikar Air Sejuk / Cold Water", state.estStep >= 4 ? "Ester Terapung / Floating Ester!" : "Tuang Hasil / Pour Product", state.estStep >= 4 ? "#34d399" : "#38bdf8");
        hudK.textContent = "BAHAGIAN B / PART B • PENGESTERAN / ESTERIFICATION";
        hudV.textContent = "Etanol + Asid Etanoik → Etil Etanoat / Ethyl Ethanoate";
        actionCard.innerHTML = `
          <h4>Bahagian B: Penyediaan Ester Etil Etanoat (Aktiviti 2E)<span class="bi-en">Part B: Preparation of Ethyl Ethanoate Ester (Activity 2E)</span></h4>
          <p>Campurkan 2.0 cm³ asid etanoik glasial + 4.0 cm³ etanol mutlak, tambah 5 titis mangkin <strong>H₂SO₄ pekat</strong>, panaskan perlahan 2–3 minit dan tuang ke dalam bikar berisi air separuh penuh.<span class="bi-en">Mix 2.0 cm³ glacial ethanoic acid + 4.0 cm³ absolute ethanol, add 5 drops of concentrated H₂SO₄ catalyst, heat gently for 2–3 minutes and pour into a beaker half-filled with water.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="es3E1" class="es3d-btn es3d-btn-primary" ${state.estStep !== 0 ? "disabled" : ""}>🧪 1. Campur 2.0 cm³ Asid Etanoik Glasial + 4.0 cm³ Etanol Mutlak <em class="bi-en-inline">Mix Glacial Ethanoic Acid + Absolute Ethanol</em></button>
            <button type="button" id="es3E2" class="es3d-btn es3d-btn-amber" ${state.estStep !== 1 ? "disabled" : ""}>💧 2. Tambah 5 Titis Asid Sulfurik Pekat (Mangkin H₂SO₄) <em class="bi-en-inline">Add 5 Drops Conc. H₂SO₄ Catalyst</em></button>
            <button type="button" id="es3E3" class="es3d-btn es3d-btn-rose" ${state.estStep !== 2 ? "disabled" : ""}>🔥 3A. Panaskan Perlahan-lahan Selama 2–3 Minit <em class="bi-en-inline">Heat Gently for 2–3 Minutes</em></button>
            <button type="button" id="es3E4" class="es3d-btn es3d-btn-blue" ${state.estStep !== 3 ? "disabled" : ""}>🍏 3B. Tuang Campuran ke dalam Bikar Berisi Air <em class="bi-en-inline">Pour Mixture into Beaker of Water</em></button>
          </div>
        `;
        actionCard.querySelector("#es3E1").addEventListener("click", () => {
          state.estStep = 1;
          boilLiqMat.color.setHex(0xe0f2fe);
          boilLiqMat.opacity = 0.46;
          autoHand.pulse(boilPivot, 1.15);
          setCameraPreset("tube");
          setFeedback("info", "🧪 2.0 cm³ asid etanoik glasial dan 4.0 cm³ etanol mutlak dicampurkan dalam tabung didih.<span class=\"bi-en\">2.0 cm³ of glacial ethanoic acid and 4.0 cm³ of absolute ethanol are mixed in the boiling tube.</span>");
          renderUI();
        });
        actionCard.querySelector("#es3E2").addEventListener("click", () => {
          state.estStep = 2;
          state.dropAnim = 0.001;
          setCameraPreset("overview");
          setFeedback("warn", "💧 5 titis <strong>asid sulfurik pekat (H₂SO₄)</strong> ditambah sebagai <strong>mangkin</strong> (dan agen pendehidratan) bagi mempercepat pengesteran.<span class=\"bi-en\">5 drops of concentrated sulphuric acid (H₂SO₄) are added as a catalyst (and dehydrating agent) to speed up esterification.</span>");
          renderUI();
        });
        actionCard.querySelector("#es3E3").addEventListener("click", () => {
          state.estStep = 3;
          burner.setLit(true);
          autoHand.pulse(burner.group, 1.2, { offset: [0.16, 0.46, 0.12], rot: [0.12, 0.14, -0.08], pose: "pinch" });
          setCameraPreset("tube");
          setFeedback("info", "🔥 Memanaskan campuran perlahan-lahan selama 2–3 minit — tindak balas pengesteran menghasilkan ester etil etanoat &amp; air.<span class=\"bi-en\">Heating the mixture gently for 2–3 minutes — esterification produces ethyl ethanoate ester &amp; water.</span>");
          renderUI();
        });
        actionCard.querySelector("#es3E4").addEventListener("click", () => {
          state.estStep = 4;
          state.pourAnim = 0.001;
          burner.setLit(false);
          esterLayer.visible = true;
          boilLiqMat.opacity = 0.0;
          setCameraPreset("ester");
          setFeedback("success", "🍏 <strong>Lapisan cecair berminyak tidak berwarna terapung di atas air!</strong> Ester <strong>etil etanoat</strong> tidak larut, kurang tumpat daripada air &amp; berbau wangi buah-buahan.<span class=\"bi-en\">A colourless oily liquid layer floats on top of the water! Ethyl ethanoate ester is insoluble, less dense than water &amp; has a sweet fruity smell.</span>");
          renderUI();
        });

        summarySlot.innerHTML = state.estStep >= 4 ? `
          <div class="es3d-summary">
            <h4 style="margin:0 0 6px 0;color:#6ee7b7;">✅ Persamaan Kimia &amp; Ciri Ester Etil Etanoat (SP 10.3.2)<span class="bi-en">Chemical Equation &amp; Properties of Ethyl Ethanoate Ester (SP 10.3.2)</span></h4>
            <div class="es3d-eq">CH₃COOH(ce) + C₂H₅OH(ce) ⇌ CH₃COOC₂H₅(ce) + H₂O(ce)   [Mangkin / Catalyst: H₂SO₄ pekat / conc., Haba / Heat]</div>
            <p style="margin:8px 0 0 0;font-size:0.78rem;color:#cbd5e1;"><strong>Sifat Fizik Etil Etanoat:</strong> Cecair tidak berwarna, <strong>berbau wangi buah-buahan</strong>, <strong>tidak larut</strong> dalam air dan <strong>kurang tumpat daripada air</strong> (membentuk lapisan berminyak di permukaan air).<span class="bi-en">Physical Properties of Ethyl Ethanoate: Colourless liquid, sweet fruity smell, insoluble in water and less dense than water (forms an oily layer floating on the water surface).</span></p>
          </div>
        ` : "";
      }
    }

    function resetCurrentPart() {
      state.oxStep = 0; state.oxProg = 0;
      state.estStep = 0; state.estWarmProg = 0; state.estLayerAlpha = 0; state.dropAnim = 0; state.pourAnim = 0;
      burner.setLit(false);
      boilLiqMat.opacity = 0.0;
      distLiq.visible = false; distLiq.scale.y = 0.02;
      litmusStrip.visible = false;
      litmusAnimT = 0;
      litmusStrip.position.y = LITMUS_HIGH_Y;
      litmus.setOriginalColor("blue");
      litmus.setTag("LITMUS BIRU / BLUE", "#60a5fa");
      esterLayer.visible = false; esterLayerMat.opacity = 0.0;
      lblEsterLayer.mesh.visible = false;
      dropper.dropperGroup.position.set(0, 1.08, 0);
      boilPivot.position.set(-0.85, 1.48, 0.0); boilPivot.rotation.z = 0;
      setCameraPreset("overview");
      setFeedback("info", state.part === "ox"
        ? "🧪 Mulakan <strong>Bahagian A (Langkah 1)</strong>: Pilih KMnO₄ atau K₂Cr₂O₇ berasid dan campurkan dengan etanol.<span class=\"bi-en\">Start Part A (Step 1): Choose acidified KMnO₄ or K₂Cr₂O₇ and mix with ethanol.</span>"
        : "🍏 Mulakan <strong>Bahagian B (Langkah 1)</strong>: Campurkan asid etanoik glasial dan etanol mutlak.<span class=\"bi-en\">Start Part B (Step 1): Mix glacial ethanoic acid and absolute ethanol.</span>");
      renderUI();
    }

    container.querySelector("#es3PartOx").addEventListener("click", () => { state.part = "ox"; resetCurrentPart(); });
    container.querySelector("#es3PartEst").addEventListener("click", () => { state.part = "ester"; resetCurrentPart(); });
    container.querySelector("#es3ResetBtn").addEventListener("click", resetCurrentPart);

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;
    const COL_CLEAR = new THREE.Color(0xe0f2fe);
    const COL_GREEN = new THREE.Color(0x16a34a);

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

      if (state.part === "ox" && state.oxStep >= 2) {
        state.oxProg = Math.min(1, state.oxProg + dt * 0.55);
        const targetCol = state.oxidizer === "KMnO4" ? COL_CLEAR : COL_GREEN;
        boilLiqMat.color.lerp(targetCol, Math.min(1, dt * 2.5));
        if (state.oxidizer === "KMnO4") boilLiqMat.opacity += (0.36 - boilLiqMat.opacity) * Math.min(1, dt * 2.5);
        distLiq.visible = state.oxProg > 0.08;
        distLiq.scale.y = Math.max(0.05, state.oxProg);
        distLiq.position.y = 0.12 + (0.52 * distLiq.scale.y) / 2;
      }

      if (state.part === "ester" && state.estStep >= 4) {
        state.estLayerAlpha = Math.min(0.76, state.estLayerAlpha + dt * 0.85);
        esterLayerMat.opacity = state.estLayerAlpha;
      }

      aromaDots.forEach((d) => {
        d.visible = state.part === "ester" && state.estStep >= 4;
        if (d.visible) {
          const p = (d.userData.p + elapsed * 0.45) % 1;
          d.position.set(1.65 + Math.cos(elapsed * 2 + d.userData.a) * d.userData.r, 0.78 + p * 1.05, Math.sin(elapsed * 2 + d.userData.a) * d.userData.r);
          d.rotation.y = elapsed * 2;
        }
      });

      if (state.part === "ox" && state.oxStep >= 3 && litmusAnimT > 0 && litmusAnimT < 1) {
        litmusAnimT = Math.min(1, litmusAnimT + dt * 0.52);
        const dipK = Math.min(1, litmusAnimT / 0.40);
        litmusStrip.position.y = LITMUS_HIGH_Y + (LITMUS_DIP_Y - LITMUS_HIGH_Y) * dipK;
        if (litmusAnimT > 0.40) {
          const cK = Math.min(1, (litmusAnimT - 0.40) / 0.60);
          litmus.setReactionProgress(cK, "red");
          if (cK > 0.25) litmus.setTag("BIRU→MERAH / RED (ASID)!", "#f87171");
        }
      }

      if (state.dropAnim > 0) {
        state.dropAnim = Math.min(1, state.dropAnim + dt * 0.72);
        const p = state.dropAnim;
        // Penitis bergerak dari botol (0.35, 1.08, 1.05) -> mulut tabung didih (-0.85, 4.05, 0.0) -> kembali
        const w = p < 0.35 ? (p / 0.35) : p < 0.68 ? 1.0 : (1 - (p - 0.68) / 0.32);
        const ease = w * w * (3 - 2 * w);
        const bob = (p >= 0.35 && p <= 0.68) ? Math.sin(p * Math.PI * 14) * 0.08 : 0;
        dropper.dropperGroup.position.set(-1.20 * ease, 1.08 + 2.95 * ease + bob, -1.05 * ease);
        if (state.dropAnim >= 1) {
          state.dropAnim = 0;
          dropper.dropperGroup.position.set(0, 1.08, 0);
        }
      }

      if (state.pourAnim > 0) {
        state.pourAnim = Math.min(1, state.pourAnim + dt * 0.68);
        const p = state.pourAnim;
        const w = p < 0.35 ? (p / 0.35) : p < 0.68 ? 1.0 : (1 - (p - 0.68) / 0.32);
        const ease = w * w * (3 - 2 * w);
        boilPivot.position.set(-0.85 + 1.92 * ease, 1.48 + 0.18 * ease, 0.0);
        boilPivot.rotation.z = -1.05 * ease;
        if (state.pourAnim >= 1) {
          state.pourAnim = 0;
          boilPivot.position.set(-0.85, 1.48, 0.0);
          boilPivot.rotation.z = 0;
        }
      }

      burner.updateFlame(elapsed);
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

    resetCurrentPart();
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

  global.KIMIA_ESTER_OX_3D = { mountEsterOxLab3D };
})(window);
