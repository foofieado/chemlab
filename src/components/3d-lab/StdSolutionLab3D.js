/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 6 (SP 6.6.2)
   Aktiviti 6.7 & 6.8: Penyediaan Larutan Piawai (Daripada Pepejal & Pencairan)
   Naik taraf 3D bagi ID simulasi `std_solution_lab`.
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     ElectronicBalance, Beaker, GlassRod, FilterFunnel, PipetteWithRack,
     DropperBottle, DropletMesh, VolumetricFlask (100 cm³), WashBottle.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.10, 2.68, 7.15], target: [0.10, 1.38, 0.0] },
    meniscus: { pos: [0.15, 2.203, 1.48], target: [0.15, 2.203, 0.0] },
    balance: { pos: [-2.05, 1.18, 2.55], target: [-2.05, 0.62, 0.24] }
  };

  function injectStyles() {
    if (document.getElementById("ss3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ss3d-styles";
    s.textContent = `
      .ss3-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .ss3-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ss3-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(14,165,233,0.18); border: 1px solid rgba(56,189,248,0.52); color: #bae6fd; }
      .ss3-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ss3-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .ss3-cam-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .ss3-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      @media (max-width:680px){ .ss3-modes { grid-template-columns: 1fr; } }
      .ss3-mode-btn { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 9px 11px; font-size: 0.79rem; font-weight: 800; cursor: pointer; text-align: left; }
      .ss3-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .ss3-mode-btn.done { border-color: rgba(52,211,153,0.68); }
      .ss3-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(315px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ss3-grid { grid-template-columns: 1fr; } }
      .ss3-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ss3-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ss3-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.92); border: 1px solid rgba(56,189,248,0.5); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; min-width: 155px; }
      .ss3-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(52,211,153,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .ss3-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ss3-panel { display: flex; flex-direction: column; gap: 10px; }
      .ss3-card { background: rgba(15,23,42,0.86); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .ss3-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .ss3-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .ss3-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .ss3-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .ss3-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ss3-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .ss3-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .ss3-btn-purple { background: linear-gradient(135deg,#7c3aed,#9333ea); color: #fff; }
      .ss3-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .ss3-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .ss3-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .ss3-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ss3-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .ss3-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .ss3-calc-box { background: rgba(2,6,23,0.74); border: 1px solid rgba(56,189,248,0.3); border-radius: 10px; padding: 8px 10px; margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 0.74rem; color: #e2e8f0; line-height: 1.55; }
      .ss3-input-row { display: flex; gap: 7px; margin-top: 8px; align-items: stretch; }
      .ss3-input { flex: 1; background: #020617; color: #f8fafc; border: 1px solid rgba(56,189,248,0.45); border-radius: 9px; padding: 7px 10px; font-family: 'JetBrains Mono', monospace; font-size: 0.84rem; }
      .ss3-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.45); border-radius: 14px; padding: 14px; }
    `;
    document.head.appendChild(s);
  }

  function mountStdSolutionLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP || typeof APP.createVolumetricFlask !== "function" || typeof APP.createWashBottle !== "function") {
      container.innerHTML = `<div class="ss3-shell"><div class="ss3-alert warn">Enjin 3D atau ApparatusLibrary (VolumetricFlask / WashBottle) tidak ditemui. Sila muat semula (Ctrl+F5).<span class="bi-en">3D Engine or ApparatusLibrary (VolumetricFlask / WashBottle) not found. Please reload (Ctrl+F5).</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mode: "solid", // 'solid' (Akt 6.7) | 'dilution' (Akt 6.8)
      // Akt 6.7 (solid):
      //   step 0: belum timbang
      //   step 1: sudah timbang 1.06 g Na2CO3
      //   step 2: sudah larutkan dalam air suling + kacau rod kaca
      //   step 3: sudah pindah larutan ke kelalang volumetrik (rinseCount: 0 -> 3)
      //   step 4: bilas 3x selesai -> sedia tambah air suling hingga hampir tanda senggatan (96 cm3)
      //   step 5: zum tanda senggatan -> titis air dengan penitis hingga tepat 100.0 cm3
      //   step 6: tutup penyumbat & telangkupkan beberapa kali
      //   step 7: selesai!
      // Akt 6.8 (dilution — 1.0 M -> 100 cm3 0.25 M => V1 = 25.0 cm3):
      //   step 0: hitung V1 (M1V1 = M2V2)
      //   step 1: pipet 25.0 cm3 larutan stok ke kelalang volumetrik
      //   step 2: tambah air suling dengan botol pencuci hingga 96.0 cm3
      //   step 3: zum tanda senggatan -> titis penitis hingga tepat 100.0 cm3
      //   step 4: tutup penyumbat & telangkupkan beberapa kali
      //   step 5: selesai!
      step: 0,
      rinseCount: 0,
      flaskVol: 0,
      animKind: "none",
      animT: 0,
      completed: { solid: false, dilution: false },
      feedback: {
        kind: "info",
        title: "Aktiviti 6.7 — Langkah 1: Timbang 1.06 g Pepejal Na₂CO₃<span class=\"bi-en\">Activity 6.7 — Step 1: Weigh 1.06 g of Solid Na₂CO₃</span>",
        text: "Hitung jisim Na₂CO₃ diperlukan untuk menyediakan 100 cm³ larutan 0.1 mol dm⁻³ (1.06 g), kemudian timbang di dalam bikar di atas penimbang elektronik.<span class=\"bi-en\">Calculate the mass of Na₂CO₃ required to prepare 100 cm³ of 0.1 mol dm⁻³ solution (1.06 g), then weigh it in a beaker on the electronic balance.</span>"
      }
    };

    container.innerHTML = `
      <div class="ss3-shell">
        <div class="ss3-head">
          <div>
            <span class="ss3-pill">Aktiviti Wajib 6.7 &amp; 6.8 • T4 Bab 6 • Simulasi 3D (SP 6.6.2) <em class="bi-en-inline">Compulsory Activities 6.7 &amp; 6.8 • F4 Ch. 6</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Penyediaan Larutan Piawai Na₂CO₃ (Daripada Pepejal &amp; Kaedah Pencairan)<span class="bi-en">Preparation of Standard Solution of Na₂CO₃ (From Solid &amp; Dilution Method)</span></h3>
          </div>
          <div class="ss3-cam-bar">
            <button type="button" class="ss3-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="ss3-cam-btn" data-cam="meniscus">🎯 Zum Tanda Senggatan <em class="bi-en-inline">Zoom Calibration Mark</em></button>
            <button type="button" class="ss3-cam-btn" data-cam="balance">⚖️ Zum Penimbang <em class="bi-en-inline">Zoom Balance</em></button>
          </div>
        </div>

        <div class="ss3-modes" id="ss3ModeBar"></div>

        <div class="ss3-grid">
          <div class="ss3-stage" id="ss3StageWrap">
            <div class="ss3-badge-left" id="ss3LeftBadge"></div>
            <div class="ss3-hud">
              <div style="font-size:0.62rem;color:#7dd3fc;font-weight:800;" id="ss3HudK">KELALANG VOLUMETRIK / VOLUMETRIC FLASK</div>
              <div id="ss3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.94rem;font-weight:800;color:#f8fafc;">0.0 cm³ / 100.0 cm³</div>
            </div>
            <div class="ss3-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Gunakan 'Zum Tanda Senggatan' untuk menepatkan dasar meniskus pada 100.0 cm³ <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Use 'Zoom Calibration Mark' to align the bottom of the meniscus at 100.0 cm³</em></div>
          </div>

          <div class="ss3-panel">
            <div id="ss3FeedbackSlot"></div>
            <div class="ss3-card" id="ss3ActionCard"></div>
            <div class="ss3-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula aktiviti semasa <em class="bi-en-inline">Reset current activity</em></span>
              <button type="button" id="ss3ResetBtn" class="ss3-btn ss3-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
            </div>
          </div>
        </div>

        <div id="ss3SummarySlot"></div>
      </div>
    `;

    const modeBar = container.querySelector("#ss3ModeBar");
    const stageWrap = container.querySelector("#ss3StageWrap");
    const leftBadge = container.querySelector("#ss3LeftBadge");
    const hudK = container.querySelector("#ss3HudK");
    const hudV = container.querySelector("#ss3HudV");
    const feedbackSlot = container.querySelector("#ss3FeedbackSlot");
    const actionCard = container.querySelector("#ss3ActionCard");
    const summarySlot = container.querySelector("#ss3SummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.020);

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
    controls.minDistance = 1.05;
    controls.maxDistance = 12.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.5, 8.8, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== REUSED & REGISTERED APPARATUS ========================
    // 1. Kelalang Volumetrik 100 cm³ di tengah meja (x = 0.15)
    //    Pivot diletakkan pada pertengahan tinggi kelalang (y = 1.55) supaya putaran telangkup tidak menembusi meja
    const flaskPivot = new THREE.Group();
    const flaskHomePos = new THREE.Vector3(0.15, 1.55, 0.0);
    flaskPivot.position.copy(flaskHomePos);
    const volFlask = APP.createVolumetricFlask("100 cm³");
    volFlask.group.scale.setScalar(1.08);
    volFlask.group.position.y = -1.55;
    flaskPivot.add(volFlask.group);
    scene.add(flaskPivot);

    // 2. Corong Turas di leher kelalang volumetrik (duduk tepat pada bibir mulut y = 2.894)
    const funnel = APP.createFilterFunnel();
    funnel.group.scale.setScalar(0.84);
    funnel.group.position.set(0.15, 2.32, 0.0);
    scene.add(funnel.group);

    // 3. Botol Pencuci Air Suling (Kanan, x = 2.05)
    const washBottle = APP.createWashBottle("Air Suling / Distilled Water");
    const washHomePos = new THREE.Vector3(2.05, 0.0, 0.20);
    const washFillPos = new THREE.Vector3(1.18, 1.55, 0.0);
    washBottle.group.position.copy(washHomePos);
    scene.add(washBottle.group);

    // 4. Botol Penitis Air Suling (Kanan belakang, x = 2.95) + Titisan
    const dropper = APP.createDropperBottle("Air Suling / Distilled Water", "H₂O", 0x38bdf8);
    dropper.group.position.set(2.95, 0.0, 0.45);
    scene.add(dropper.group);
    const droplet = APP.createDropletMesh(0x38bdf8, 0.028);
    scene.add(droplet);

    // 5. Stesen Aktiviti 6.7 (Kiri): Penimbang Elektronik + Bikar Na₂CO₃ + Rod Kaca
    const solidGroup = new THREE.Group();
    const balance = APP.createElectronicBalance();
    balance.group.position.set(-2.05, 0.0, 0.20);
    balance.setMass(0.0);
    solidGroup.add(balance.group);

    const beakerHomePos = new THREE.Vector3(-2.05, balance.panTopY, 0.20 + balance.panCenterZ);
    const beakerPourPos = new THREE.Vector3(-1.00, 3.45, 0.0);
    const weighBeaker = APP.createBeaker("Na₂CO₃", "1.06 g", 0xbae6fd);
    weighBeaker.group.scale.setScalar(0.95);
    weighBeaker.group.position.copy(beakerHomePos);
    weighBeaker.setLiquidState(0.0, new THREE.Color(0xbae6fd), 0.46);
    solidGroup.add(weighBeaker.group);

    // Serbuk putih Na₂CO₃ (1.06 g) dalam bikar
    const saltPowder = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.16, 20),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
    );
    saltPowder.position.set(0, 0.10, 0);
    saltPowder.visible = false;
    weighBeaker.group.add(saltPowder);

    const glassRod = APP.createGlassRod();
    const rodHomePos = new THREE.Vector3(-1.85, balance.panTopY + 0.10, 0.20 + balance.panCenterZ);
    glassRod.group.scale.setScalar(0.84);
    glassRod.group.position.copy(rodHomePos);
    glassRod.group.rotation.z = -0.18;
    glassRod.group.visible = false;
    solidGroup.add(glassRod.group);

    scene.add(solidGroup);

    // 6. Stesen Aktiviti 6.8 (Kiri): Bikar Stok 1.0 M + Pipet 25.0 cm³ & Rak
    const dilGroup = new THREE.Group();
    const stockBeaker = APP.createBeaker("Stok / Stock Na₂CO₃", "1.0 M", 0x7dd3fc);
    stockBeaker.group.scale.setScalar(1.06);
    stockBeaker.group.position.set(-1.55, 0.0, 0.22);
    stockBeaker.setLiquidState(0.75, new THREE.Color(0x7dd3fc), 0.56);
    dilGroup.add(stockBeaker.group);

    const pipPack = APP.createPipetteWithRack();
    pipPack.rackGroup.position.set(-2.75, 0.0, -0.35);
    dilGroup.add(pipPack.rackGroup);

    const pipHomePos = new THREE.Vector3(-2.75, 0.20, -0.35);
    pipPack.pipetteGroup.scale.setScalar(0.95);
    pipPack.pipetteGroup.position.copy(pipHomePos);
    pipPack.setLiquidFill(0);
    dilGroup.add(pipPack.pipetteGroup);

    dilGroup.visible = false;
    scene.add(dilGroup);

    // ======================== CRISP 512px 3D STATION LABELS ========================
    const lblFlask = APP.createLabelSign("Kelalang Volumetrik / Volumetric Flask", "100.0 cm³ (Meniskus / Meniscus)", { width: 1.42, height: 0.36, borderColor: "#38bdf8" });
    lblFlask.mesh.position.set(0.15, 0.18, 1.36);
    lblFlask.mesh.rotation.x = -0.28;
    scene.add(lblFlask.mesh);

    const lblWash = APP.createLabelSign("Botol Pencuci / Wash Bottle", "Air Suling / Distilled Water (H₂O)", { width: 1.20, height: 0.34, borderColor: "#38bdf8" });
    lblWash.mesh.position.set(2.05, 0.18, 1.06);
    lblWash.mesh.rotation.x = -0.26;
    scene.add(lblWash.mesh);

    const lblDropper = APP.createLabelSign("Penitis Air / Water Dropper", "Tepatkan / Adjust 100 cm³", { width: 1.18, height: 0.34, borderColor: "#a78bfa" });
    lblDropper.mesh.position.set(2.98, 0.18, 1.06);
    lblDropper.mesh.rotation.x = -0.26;
    scene.add(lblDropper.mesh);

    const lblBal = APP.createLabelSign("Penimbang Elektronik / Electronic Balance", "1.06 g Na₂CO₃", { width: 1.42, height: 0.36, borderColor: "#34d399" });
    lblBal.mesh.position.set(-2.05, 0.18, 1.18);
    lblBal.mesh.rotation.x = -0.26;
    solidGroup.add(lblBal.mesh);

    const lblStock = APP.createLabelSign("Stok / Stock Na₂CO₃", "1.0 mol dm⁻³", { width: 1.18, height: 0.34, borderColor: "#38bdf8" });
    lblStock.mesh.position.set(-1.55, 0.18, 1.04);
    lblStock.mesh.rotation.x = -0.26;
    dilGroup.add(lblStock.mesh);

    const lblPip = APP.createLabelSign("Pipet / Pipette 25.0 cm³", "Bilas dgn Stok / Rinse w/ Stock", { width: 1.20, height: 0.34, borderColor: "#fbbf24" });
    lblPip.mesh.position.set(-2.75, 0.18, 0.48);
    lblPip.mesh.rotation.x = -0.26;
    dilGroup.add(lblPip.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.76, side: "right" });
    autoHand.register(washBottle.group, {
      offset: [0.0, 0.68, 0.05],
      rot: [0.10, 0.18, -0.08],
      pose: "grip",
      scale: 0.76,
      priority: 3,
      activeFn: () => (state.animKind === "dissolve" && state.animT < 0.48) || (state.animKind === "rinse" && state.animT < 0.45) || state.animKind === "fill96"
    });
    autoHand.register(glassRod.group, {
      offset: [0.0, 0.92, 0.0],
      rot: [0.14, 0.12, -0.10],
      pose: "pinch",
      scale: 0.72,
      priority: 4,
      activeFn: () => state.animKind === "dissolve" && state.animT >= 0.45
    });
    autoHand.register(weighBeaker.group, {
      offset: [-0.26, 0.60, 0.0],
      rot: [0.08, 0.15, -0.10],
      pose: "grip",
      scale: 0.74,
      priority: 4,
      activeFn: () => state.animKind === "transfer" || (state.animKind === "rinse" && state.animT >= 0.42 && state.animT < 0.85)
    });
    autoHand.register(pipPack.pipetteGroup, {
      offset: [0.0, 1.32, 0.0],
      rot: [0.10, 0.14, -0.05],
      pose: "pinch",
      scale: 0.74,
      priority: 4,
      activeFn: () => state.animKind === "pipette"
    });
    autoHand.register(dropper.dropperGroup, {
      offset: [0.0, 0.36, 0.0],
      rot: [0.10, 0.12, -0.06],
      pose: "pinch",
      scale: 0.68,
      priority: 5,
      activeFn: () => state.animKind === "dropper1ml"
    });
    autoHand.register(flaskPivot, {
      offset: [0.0, 0.72, 0.0],
      rot: [0.10, 0.16, 0.0],
      pose: "grip",
      scale: 0.78,
      priority: 4,
      activeFn: () => state.animKind === "invert"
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
      container.querySelectorAll(".ss3-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }

    container.querySelectorAll(".ss3-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE HELPERS ========================
    const solColor = new THREE.Color(0xbae6fd);
    const dilColor = new THREE.Color(0x7dd3fc);

    function resetMode(newMode) {
      if (newMode) state.mode = newMode;
      state.step = 0;
      state.rinseCount = 0;
      state.flaskVol = 0;
      state.animKind = "none";
      state.animT = 0;

      solidGroup.visible = state.mode === "solid";
      dilGroup.visible = state.mode === "dilution";

      flaskPivot.position.copy(flaskHomePos);
      flaskPivot.rotation.set(0, 0, 0);
      volFlask.setVolumeCm3(0, state.mode === "solid" ? solColor : dilColor);
      volFlask.setStopper(false);

      funnel.group.visible = state.mode === "solid";
      washBottle.group.position.copy(washHomePos);
      washBottle.setSpraying(false);
      dropper.dropperGroup.position.set(0, 1.08, 0);
      droplet.visible = false;

      balance.setMass(0.0);
      weighBeaker.group.position.copy(beakerHomePos);
      weighBeaker.group.rotation.set(0, 0, 0);
      weighBeaker.setLiquidState(0, solColor, 0.46);
      saltPowder.visible = false;
      saltPowder.scale.setScalar(1);
      glassRod.group.visible = false;
      glassRod.group.position.copy(rodHomePos);

      pipPack.pipetteGroup.position.copy(pipHomePos);
      pipPack.setLiquidFill(0);
      stockBeaker.setLiquidState(0.75, dilColor, 0.56);

      if (state.mode === "solid") {
        state.feedback = {
          kind: "info",
          title: "Aktiviti 6.7 — Langkah 1: Timbang 1.06 g Pepejal Na₂CO₃<span class=\"bi-en\">Activity 6.7 — Step 1: Weigh 1.06 g of Solid Na₂CO₃</span>",
          text: "Sediakan 100.0 cm³ larutan piawai Na₂CO₃ 0.1 mol dm⁻³. Klik Langkah 1 untuk menimbang tepat 1.06 g pepejal Na₂CO₃ di dalam bikar.<span class=\"bi-en\">Prepare 100.0 cm³ of 0.1 mol dm⁻³ Na₂CO₃ standard solution. Click Step 1 to weigh exactly 1.06 g of solid Na₂CO₃ in the beaker.</span>"
        };
      } else {
        state.feedback = {
          kind: "info",
          title: "Aktiviti 6.8 — Langkah 1: Hitung Isi Padu Stok V₁ (M₁V₁ = M₂V₂)<span class=\"bi-en\">Activity 6.8 — Step 1: Calculate Stock Volume V₁ (M₁V₁ = M₂V₂)</span>",
          text: "Hitung isi padu (V₁) larutan stok Na₂CO₃ 1.0 mol dm⁻³ yang diperlukan untuk menyediakan 100.0 cm³ larutan 0.25 mol dm⁻³.<span class=\"bi-en\">Calculate the volume (V₁) of 1.0 mol dm⁻³ Na₂CO₃ stock solution required to prepare 100.0 cm³ of 0.25 mol dm⁻³ solution.</span>"
        };
      }
      setCameraPreset("overview");
      renderUI();
    }

    function startAnim(kind, fb) {
      if (state.animKind !== "none") return;
      state.animKind = kind;
      state.animT = 0.001;
      if (fb) state.feedback = fb;
      renderUI();
    }

    function handleDropperTick() {
      if (state.animKind !== "none") return;
      const isCalStep = (state.mode === "solid" && state.step === 5) || (state.mode === "dilution" && state.step === 3);
      if (!isCalStep) return;

      if (state.flaskVol < 100.0) {
        startAnim("dropper1ml", {
          kind: "info",
          title: `Menitiskan Air Suling (${Math.min(100, state.flaskVol + 1).toFixed(1)} cm³ / 100.0 cm³)...<span class="bi-en">Adding Distilled Water Dropwise (${Math.min(100, state.flaskVol + 1).toFixed(1)} cm³ / 100.0 cm³)...</span>`,
          text: "Perhatikan dasar meniskus cekung naik perlahan-lahan ke arah gelang tanda senggatan 100 cm³!<span class=\"bi-en\">Observe the bottom of the concave meniscus rising slowly towards the 100 cm³ calibration mark!</span>"
        });
      }
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const busy = state.animKind !== "none";

      modeBar.innerHTML = `
        <button type="button" id="ss3BtnSolid" class="ss3-mode-btn ${state.mode === "solid" ? "active" : ""} ${state.completed.solid ? "done" : ""}">
          ⚖️ Aktiviti 6.7: Daripada Pepejal (1.06 g Na₂CO₃ → 0.1 M) ${state.completed.solid ? "✅" : ""}<span class="bi-en">Activity 6.7: From Solid (1.06 g Na₂CO₃ → 0.1 M)</span>
        </button>
        <button type="button" id="ss3BtnDil" class="ss3-mode-btn ${state.mode === "dilution" ? "active" : ""} ${state.completed.dilution ? "done" : ""}">
          🧪 Aktiviti 6.8: Kaedah Pencairan (M₁V₁ = M₂V₂) ${state.completed.dilution ? "✅" : ""}<span class="bi-en">Activity 6.8: Dilution Method (M₁V₁ = M₂V₂)</span>
        </button>
      `;
      modeBar.querySelector("#ss3BtnSolid").addEventListener("click", () => resetMode("solid"));
      modeBar.querySelector("#ss3BtnDil").addEventListener("click", () => resetMode("dilution"));

      leftBadge.innerHTML = state.mode === "solid"
        ? `<div style="font-weight:800;color:#f8fafc;">Aktiviti 6.7: 100 cm³ Na₂CO₃ 0.1 M <em class="bi-en-inline">Activity 6.7</em></div><div style="font-size:0.67rem;color:#6ee7b7;">Jisim sasaran = 1.06 g • Bilasan: ${state.rinseCount}/3 <em class="bi-en-inline">Target mass • Rinses</em></div>`
        : `<div style="font-weight:800;color:#f8fafc;">Aktiviti 6.8: Pencairan 1.0 M → 0.25 M <em class="bi-en-inline">Activity 6.8: Dilution</em></div><div style="font-size:0.67rem;color:#7dd3fc;">Isi padu sasaran = 100.0 cm³ • V₁ = 25.0 cm³ <em class="bi-en-inline">Target volume</em></div>`;

      feedbackSlot.innerHTML = `
        <div class="ss3-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      if (state.mode === "solid") {
        let ctrlHtml = "";
        if (state.step === 0) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-blue" ${busy ? "disabled" : ""}><span>⚖️ Langkah 1: Timbang 1.06 g Pepejal Na₂CO₃ <em class="bi-en-inline">Step 1: Weigh 1.06 g Solid Na₂CO₃</em></span></button>`;
        } else if (state.step === 1) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-blue" ${busy ? "disabled" : ""}><span>🌀 Langkah 2: Tambah Air Suling &amp; Kacau hingga Larut <em class="bi-en-inline">Step 2: Add Distilled Water &amp; Stir Until Dissolved</em></span></button>`;
        } else if (state.step === 2) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-blue" ${busy ? "disabled" : ""}><span>🧪 Langkah 3a: Pindahkan Larutan ke Kelalang Volumetrik <em class="bi-en-inline">Step 3a: Transfer Solution into Volumetric Flask</em></span></button>`;
        } else if (state.step === 3) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-amber" ${busy ? "disabled" : ""}><span>🚿 Langkah 3b: Bilas Bikar &amp; Rod Kaca dengan Botol Pencuci (${state.rinseCount + 1}/3) <em class="bi-en-inline">Step 3b: Rinse Beaker &amp; Glass Rod with Wash Bottle</em></span></button>`;
        } else if (state.step === 4) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-blue" ${busy ? "disabled" : ""}><span>💧 Langkah 4a: Tambah Air Suling hingga 96.0 cm³ &amp; Zum Senggatan <em class="bi-en-inline">Step 4a: Add Distilled Water to 96.0 cm³ &amp; Zoom Mark</em></span></button>`;
        } else if (state.step === 5) {
          const dropsLeft = Math.max(0, Math.round(100 - state.flaskVol));
          ctrlHtml = `<button type="button" id="ss3Drop" class="ss3-btn ss3-btn-purple" ${busy ? "disabled" : ""}><span>🎯 Langkah 4b: Titis Air Suling (Penitis) → ${Math.min(100, state.flaskVol + 1).toFixed(1)} cm³ (Baki ${dropsLeft} titisan) <em class="bi-en-inline">Step 4b: Add Dropwise (Dropper) • ${dropsLeft} drops left</em></span></button>`;
        } else if (state.step === 6) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-primary" ${busy ? "disabled" : ""}><span>🔄 Langkah 5: Tutup Penyumbat &amp; Telangkupkan Kelalang <em class="bi-en-inline">Step 5: Stopper &amp; Invert Flask</em></span></button>`;
        } else {
          ctrlHtml = `<button type="button" id="ss3ToDil" class="ss3-btn ss3-btn-blue"><span>➡️ Teruskan ke Aktiviti 6.8 (Kaedah Pencairan M₁V₁ = M₂V₂) <em class="bi-en-inline">Proceed to Activity 6.8 (Dilution Method)</em></span></button>`;
        }

        actionCard.innerHTML = `
          <h4>Prosedur Aktiviti 6.7 (Daripada Pepejal)<span class="bi-en">Activity 6.7 Procedure (From Solid)</span></h4>
          <div class="ss3-calc-box">
            n = MV / 1000 = (0.1 × 100) / 1000 = <strong>0.01 mol</strong><br/>
            Jisim molar / Molar mass Na₂CO₃ = 2(23) + 12 + 3(16) = <strong>106 g mol⁻¹</strong><br/>
            Jisim / Mass Na₂CO₃ = 0.01 × 106 = <strong style="color:#6ee7b7;">1.06 g</strong>
          </div>
          <div class="ss3-btn-stack">${ctrlHtml}</div>
        `;

        const goBtn = actionCard.querySelector("#ss3Go");
        if (goBtn) {
          goBtn.addEventListener("click", () => {
            if (state.step === 0) {
              setCameraPreset("balance");
              autoHand.pulse(weighBeaker.group, 1.45, { offset: [0.10, 0.86, 0.08], rot: [0.22, 0.18, -0.24], pose: "pinch", scale: 0.72 });
              startAnim("weigh", { kind: "info", title: "Menimbang 1.06 g Pepejal Na₂CO₃...<span class=\"bi-en\">Weighing 1.06 g of Solid Na₂CO₃...</span>", text: "Penimbang elektronik membaca jisim sehingga tepat 1.06 g.<span class=\"bi-en\">The electronic balance reads the mass up to exactly 1.06 g.</span>" });
            } else if (state.step === 1) {
              setCameraPreset("overview");
              startAnim("dissolve", { kind: "info", title: "Melarutkan 1.06 g Na₂CO₃ dalam Air Suling...<span class=\"bi-en\">Dissolving 1.06 g of Na₂CO₃ in Distilled Water...</span>", text: "Mengacau larutan dengan rod kaca sehingga semua pepejal melarut sepenuhnya.<span class=\"bi-en\">Stirring the solution with a glass rod until all the solid dissolves completely.</span>" });
            } else if (state.step === 2) {
              startAnim("transfer", { kind: "info", title: "Memindahkan Larutan ke Kelalang Volumetrik...<span class=\"bi-en\">Transferring Solution into Volumetric Flask...</span>", text: "Menuang larutan Na₂CO₃ melalui corong turas kaca dengan cermat.<span class=\"bi-en\">Pouring the Na₂CO₃ solution carefully through the glass filter funnel.</span>" });
            } else if (state.step === 3) {
              startAnim("rinse", { kind: "info", title: `Membilas Bikar & Rod Kaca (Bilasan ${state.rinseCount + 1}/3)...<span class="bi-en">Rinsing Beaker & Glass Rod (Rinse ${state.rinseCount + 1}/3)...</span>`, text: "Menyembur air suling dengan botol pencuci dan memindahkan air bilasan supaya tiada baki Na₂CO₃ tertinggal.<span class=\"bi-en\">Spraying distilled water from the wash bottle and transferring the rinsings so no Na₂CO₃ residue remains.</span>" });
            } else if (state.step === 4) {
              startAnim("fill96", { kind: "info", title: "Menambah Air Suling hingga ~2 cm di Bawah Tanda Senggatan...<span class=\"bi-en\">Adding Distilled Water to ~2 cm Below the Calibration Mark...</span>", text: "Menanggalkan corong turas dan menzum aras mata tepat pada tanda senggatan 100 cm³.<span class=\"bi-en\">Removing the filter funnel and zooming eye level onto the 100 cm³ calibration mark.</span>" });
            } else if (state.step === 6) {
              setCameraPreset("overview");
              startAnim("invert", { kind: "warn", title: "Menutup Penyumbat & Menelangkupkan Kelalang Volumetrik...<span class=\"bi-en\">Stoppering & Inverting the Volumetric Flask...</span>", text: "Menelangkupkan kelalang beberapa kali supaya kepekatan larutan seragam sepenuhnya.<span class=\"bi-en\">Inverting the flask several times so the concentration of the solution is completely uniform.</span>" });
            }
          });
        }
        const drp = actionCard.querySelector("#ss3Drop");
        if (drp) drp.addEventListener("click", handleDropperTick);
        const td = actionCard.querySelector("#ss3ToDil");
        if (td) td.addEventListener("click", () => resetMode("dilution"));
      } else {
        // Aktiviti 6.8: Kaedah Pencairan
        let ctrlHtml = "";
        if (state.step === 0) {
          ctrlHtml = `
            <div class="ss3-input-row">
              <input id="ss3V1Input" class="ss3-input" type="number" step="0.5" placeholder="Masukkan V₁ (cm³), cth: 25" value="25" />
              <button type="button" id="ss3CheckV1" class="ss3-btn ss3-btn-primary" style="width:auto;"><span>Semak V₁ <em class="bi-en-inline">Check V₁</em></span></button>
            </div>
          `;
        } else if (state.step === 1) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-blue" ${busy ? "disabled" : ""}><span>🧪 Langkah 2: Pipet 25.0 cm³ Larutan Stok ke Kelalang Volumetrik <em class="bi-en-inline">Step 2: Pipette 25.0 cm³ Stock Solution into Volumetric Flask</em></span></button>`;
        } else if (state.step === 2) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-blue" ${busy ? "disabled" : ""}><span>💧 Langkah 3a: Tambah Air Suling hingga 96.0 cm³ &amp; Zum Senggatan <em class="bi-en-inline">Step 3a: Add Distilled Water to 96.0 cm³ &amp; Zoom Mark</em></span></button>`;
        } else if (state.step === 3) {
          const dropsLeft = Math.max(0, Math.round(100 - state.flaskVol));
          ctrlHtml = `<button type="button" id="ss3Drop" class="ss3-btn ss3-btn-purple" ${busy ? "disabled" : ""}><span>🎯 Langkah 3b: Titis Air Suling (Penitis) → ${Math.min(100, state.flaskVol + 1).toFixed(1)} cm³ (Baki ${dropsLeft} titisan) <em class="bi-en-inline">Step 3b: Add Dropwise (Dropper) • ${dropsLeft} drops left</em></span></button>`;
        } else if (state.step === 4) {
          ctrlHtml = `<button type="button" id="ss3Go" class="ss3-btn ss3-btn-primary" ${busy ? "disabled" : ""}><span>🔄 Langkah 4: Tutup Penyumbat &amp; Telangkupkan Kelalang <em class="bi-en-inline">Step 4: Stopper &amp; Invert Flask</em></span></button>`;
        } else {
          ctrlHtml = `<div class="ss3-alert success"><strong>🏆 Aktiviti 6.8 Selesai! <em class="bi-en-inline">Activity 6.8 Complete!</em></strong> 100.0 cm³ larutan piawai Na₂CO₃ 0.25 mol dm⁻³ berjaya disediakan melalui kaedah pencairan!<span class="bi-en">100.0 cm³ of 0.25 mol dm⁻³ Na₂CO₃ standard solution has been successfully prepared via the dilution method!</span></div>`;
        }

        actionCard.innerHTML = `
          <h4>Prosedur Aktiviti 6.8 (Kaedah Pencairan)<span class="bi-en">Activity 6.8 Procedure (Dilution Method)</span></h4>
          <div class="ss3-calc-box">
            M₁V₁ = M₂V₂<br/>
            (1.0 mol dm⁻³) × V₁ = (0.25 mol dm⁻³) × 100.0 cm³<br/>
            V₁ = (0.25 × 100) / 1.0 = <strong style="color:#6ee7b7;">${state.step >= 1 ? "25.0 cm³" : "? cm³"}</strong>
          </div>
          <div class="ss3-btn-stack">${ctrlHtml}</div>
        `;

        const chk = actionCard.querySelector("#ss3CheckV1");
        const inp = actionCard.querySelector("#ss3V1Input");
        if (chk && inp) {
          chk.addEventListener("click", () => {
            const val = parseFloat(inp.value);
            if (Math.abs(val - 25.0) < 0.05) {
              state.step = 1;
              state.feedback = { kind: "success", title: "✅ Tepat! V₁ = 25.0 cm³<span class=\"bi-en\">Correct! V₁ = 25.0 cm³</span>", text: "Sekarang gunakan pipet 25.0 cm³ untuk menyedut dan memindahkan 25.0 cm³ larutan stok 1.0 M ke dalam kelalang volumetrik.<span class=\"bi-en\">Now use the 25.0 cm³ pipette to draw and transfer 25.0 cm³ of 1.0 M stock solution into the volumetric flask.</span>" };
              renderUI();
            } else {
              state.feedback = { kind: "warn", title: "Semak Semula Pengiraan M₁V₁ = M₂V₂<span class=\"bi-en\">Recheck M₁V₁ = M₂V₂ Calculation</span>", text: "Petunjuk: V₁ = (0.25 × 100) ÷ 1.0 = 25.0 cm³. Cuba masukkan 25.<span class=\"bi-en\">Hint: V₁ = (0.25 × 100) ÷ 1.0 = 25.0 cm³. Try entering 25.</span>" };
              renderUI();
            }
          });
        }
        const goBtn = actionCard.querySelector("#ss3Go");
        if (goBtn) {
          goBtn.addEventListener("click", () => {
            if (state.step === 1) {
              startAnim("pipette", { kind: "info", title: "Menyedut & Memindahkan 25.0 cm³ Larutan Stok...<span class=\"bi-en\">Pipetting & Transferring 25.0 cm³ of Stock Solution...</span>", text: "Pipet 25.0 cm³ (telah dibilas dengan larutan stok, bukan air suling) memindahkan 25.0 cm³ larutan stok ke kelalang volumetrik.<span class=\"bi-en\">The 25.0 cm³ pipette (rinsed with stock solution, not distilled water) transfers 25.0 cm³ of stock solution into the volumetric flask.</span>" });
            } else if (state.step === 2) {
              startAnim("fill96", { kind: "info", title: "Menambah Air Suling hingga 96.0 cm³...<span class=\"bi-en\">Adding Distilled Water up to 96.0 cm³...</span>", text: "Botol pencuci mengisi air suling hampir ke tanda senggatan lalu menzum tepat pada leher kelalang.<span class=\"bi-en\">The wash bottle fills distilled water close to the calibration mark then zooms onto the flask neck.</span>" });
            } else if (state.step === 4) {
              setCameraPreset("overview");
              startAnim("invert", { kind: "warn", title: "Menutup Penyumbat & Menelangkupkan Kelalang...<span class=\"bi-en\">Stoppering & Inverting the Flask...</span>", text: "Menelangkupkan kelalang beberapa kali untuk menyebatikan kepekatan larutan cair 0.25 mol dm⁻³.<span class=\"bi-en\">Inverting the flask several times to make the concentration of the 0.25 mol dm⁻³ diluted solution uniform.</span>" });
            }
          });
        }
        const drp = actionCard.querySelector("#ss3Drop");
        if (drp) drp.addEventListener("click", handleDropperTick);
      }

      if (state.completed.solid || state.completed.dilution) {
        summarySlot.innerHTML = `
          <div class="ss3-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Langkah Berjaga-jaga Wajib SPM — Penyediaan Larutan Piawai (SP 6.6.2)<span class="bi-en">Compulsory SPM Precautions — Preparation of Standard Solution</span></strong>
            <div style="font-size:0.76rem;color:#cbd5e1;line-height:1.56;margin-top:6px;">
              1. <strong>Bilas bikar &amp; rod kaca sekurang-kurangnya 3 kali <em class="bi-en-inline">Rinse beaker &amp; glass rod at least 3 times</em>:</strong> Memastikan <em>semua</em> jisim pepejal terlarut (1.06 g Na₂CO₃) dipindahkan ke dalam kelalang volumetrik tanpa kehilangan mol.<span class="bi-en">Ensures <em>all</em> mass of dissolved solid (1.06 g Na₂CO₃) is transferred into the volumetric flask without loss of moles.</span>
              2. <strong>Gunakan penitis apabila hampir tanda senggatan <em class="bi-en-inline">Use a dropper near the calibration mark</em>:</strong> Mengelakkan isi padu melebihi tanda senggatan 100 cm³ (jika melebihi, larutan menjadi terlalu cair dan mesti diulang dari awal).<span class="bi-en">Prevents the volume from exceeding the 100 cm³ calibration mark (if exceeded, the solution becomes too dilute and must be repeated from scratch).</span>
              3. <strong>Aras mata sejajar dasar meniskus cekung <em class="bi-en-inline">Eye level aligned with the bottom of concave meniscus</em>:</strong> Mengelakkan ralat paralaks semasa membaca tanda senggatan.<span class="bi-en">Avoids parallax error when reading the calibration mark.</span>
              4. <strong>Telangkupkan kelalang bertutup beberapa kali <em class="bi-en-inline">Invert the stoppered flask several times</em>:</strong> Menghasilkan larutan piawai yang homogen (kepekatan sekata di seluruh larutan).<span class="bi-en">Produces a homogeneous standard solution (uniform concentration throughout the solution).</span>
              5. <strong>Kaedah pencairan (Aktiviti 6.8) <em class="bi-en-inline">Dilution method (Activity 6.8)</em>:</strong> <em>Bilas pipet 25.0 cm³ dengan larutan stok (bukan air suling) sebelum menyedut larutan stok</em> supaya kepekatan larutan stok tidak tercair.<span class="bi-en"><em>Rinse the 25.0 cm³ pipette with stock solution (not distilled water) before drawing stock solution</em> so the stock solution is not diluted.</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#ss3ResetBtn").addEventListener("click", () => resetMode(state.mode));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const curColor = state.mode === "solid" ? solColor : dilColor;

      if (state.animKind !== "none") {
        const speed = state.animKind === "dropper1ml" ? 1.35 : (state.animKind === "invert" ? 0.42 : 0.62);
        state.animT = Math.min(1, state.animT + dt * speed);
        const p = state.animT;

        if (state.animKind === "weigh") {
          saltPowder.visible = p > 0.15;
          saltPowder.scale.setScalar(Math.min(1, p * 1.15));
          balance.setMass(1.06 * p);
          if (p >= 1) {
            balance.setMass(1.06);
            state.animKind = "none";
            state.step = 1;
            state.feedback = { kind: "success", title: "1.06 g Pepejal Na₂CO₃ Selesai Ditimbang!<span class=\"bi-en\">1.06 g of Solid Na₂CO₃ Weighed!</span>", text: "Klik Langkah 2 untuk menambah air suling dan melarutkan pepejal menggunakan rod kaca.<span class=\"bi-en\">Click Step 2 to add distilled water and dissolve the solid using the glass rod.</span>" };
            renderUI();
          }
        } else if (state.animKind === "dissolve") {
          if (p < 0.45) {
            const k = p / 0.45;
            if (k < 0.35) {
              // Lengkung ke hadapan (z = +0.98 di pertengahan) supaya botol pencuci tidak melanggar kelalang volumetrik
              const u = k / 0.35;
              washBottle.group.position.set(
                2.05 + (-1.00 - 2.05) * u,
                0.45 * u,
                0.20 * (1 - u) + 0.14 * u + Math.sin(u * Math.PI) * 0.81
              );
              washBottle.setSpraying(false);
            } else {
              const sk = (k - 0.35) / 0.65;
              washBottle.group.position.set(-1.00, 0.45, 0.14);
              washBottle.setSpraying(true);
              weighBeaker.setLiquidState(0.55 * sk, solColor, 0.48);
            }
          } else {
            washBottle.setSpraying(false);
            const k = (p - 0.45) / 0.55;
            const rk = Math.min(1, k / 0.45);
            washBottle.group.position.set(
              -1.00 + (2.05 - (-1.00)) * rk,
              0.45 * (1 - rk),
              0.14 * (1 - rk) + 0.20 * rk + Math.sin(rk * Math.PI) * 0.81
            );
            glassRod.group.visible = true;
            const ang = k * Math.PI * 8;
            glassRod.group.position.set(
              beakerHomePos.x + Math.cos(ang) * 0.14,
              beakerHomePos.y + 0.12,
              beakerHomePos.z + Math.sin(ang) * 0.14
            );
            saltPowder.scale.setScalar(Math.max(0.01, 1 - k));
            if (k > 0.92) saltPowder.visible = false;
          }
          if (p >= 1) {
            washBottle.setSpraying(false);
            washBottle.group.position.copy(washHomePos);
            glassRod.group.visible = false;
            saltPowder.visible = false;
            state.animKind = "none";
            state.step = 2;
            state.feedback = { kind: "success", title: "Pepejal Na₂CO₃ Larut Sepenuhnya!<span class=\"bi-en\">Solid Na₂CO₃ Dissolved Completely!</span>", text: "Klik Langkah 3a untuk memindahkan larutan melalui corong turas ke dalam kelalang volumetrik 100 cm³.<span class=\"bi-en\">Click Step 3a to transfer the solution through the filter funnel into the 100 cm³ volumetric flask.</span>" };
            renderUI();
          }
        } else if (state.animKind === "transfer") {
          if (p < 0.35) {
            const k = p / 0.35;
            weighBeaker.group.position.lerpVectors(beakerHomePos, beakerPourPos, k);
            weighBeaker.group.rotation.z = -k * 1.05;
          } else if (p < 0.78) {
            const k = (p - 0.35) / 0.43;
            weighBeaker.group.position.copy(beakerPourPos);
            weighBeaker.group.rotation.z = -1.05;
            weighBeaker.setLiquidState(0.55 * (1 - k), solColor, 0.48);
            state.flaskVol = 40.0 * k;
            volFlask.setVolumeCm3(state.flaskVol, solColor);
          } else {
            const k = (p - 0.78) / 0.22;
            weighBeaker.group.position.lerpVectors(beakerPourPos, beakerHomePos, k);
            weighBeaker.group.rotation.z = -1.05 * (1 - k);
          }
          if (p >= 1) {
            weighBeaker.group.position.copy(beakerHomePos);
            weighBeaker.group.rotation.set(0, 0, 0);
            weighBeaker.setLiquidState(0, solColor, 0.46);
            state.flaskVol = 40.0;
            volFlask.setVolumeCm3(40.0, solColor);
            state.animKind = "none";
            state.step = 3;
            state.feedback = { kind: "info", title: "Larutan Dipindahkan — Sekarang Bilas Bikar & Rod Kaca 3 Kali!<span class=\"bi-en\">Solution Transferred — Now Rinse Beaker & Glass Rod 3 Times!</span>", text: "Gunakan botol pencuci air suling untuk membilas bikar dan memindahkan air bilasan ke kelalang volumetrik (3 kali).<span class=\"bi-en\">Use the distilled water wash bottle to rinse the beaker and transfer the rinsings into the volumetric flask (3 times).</span>" };
            renderUI();
          }
        } else if (state.animKind === "rinse") {
          const baseV = 40.0 + state.rinseCount * 14.0;
          if (p < 0.42) {
            const k = p / 0.42;
            if (k < 0.35) {
              const u = k / 0.35;
              washBottle.group.position.set(
                2.05 + (-1.00 - 2.05) * u,
                0.45 * u,
                0.20 * (1 - u) + 0.14 * u + Math.sin(u * Math.PI) * 0.81
              );
              washBottle.setSpraying(false);
            } else {
              const sk = (k - 0.35) / 0.65;
              washBottle.group.position.set(-1.00, 0.45, 0.14);
              washBottle.setSpraying(true);
              weighBeaker.setLiquidState(0.28 * sk, solColor, 0.44);
            }
          } else if (p < 0.85) {
            washBottle.setSpraying(false);
            const k = (p - 0.42) / 0.43;
            const rk = Math.min(1, k / 0.45);
            washBottle.group.position.set(
              -1.00 + (2.05 - (-1.00)) * rk,
              0.45 * (1 - rk),
              0.14 * (1 - rk) + 0.20 * rk + Math.sin(rk * Math.PI) * 0.81
            );
            const s = Math.sin(k * Math.PI);
            weighBeaker.group.position.lerpVectors(beakerHomePos, beakerPourPos, s);
            weighBeaker.group.rotation.z = -s * 1.05;
            weighBeaker.setLiquidState(0.28 * (1 - k), solColor, 0.44);
            state.flaskVol = baseV + 14.0 * k;
            volFlask.setVolumeCm3(state.flaskVol, solColor);
          } else {
            washBottle.setSpraying(false);
            washBottle.group.position.copy(washHomePos);
            weighBeaker.group.position.copy(beakerHomePos);
            weighBeaker.group.rotation.set(0, 0, 0);
          }
          if (p >= 1) {
            washBottle.setSpraying(false);
            washBottle.group.position.copy(washHomePos);
            weighBeaker.group.position.copy(beakerHomePos);
            weighBeaker.group.rotation.set(0, 0, 0);
            weighBeaker.setLiquidState(0, solColor, 0.44);
            state.rinseCount += 1;
            state.flaskVol = 40.0 + state.rinseCount * 14.0;
            volFlask.setVolumeCm3(state.flaskVol, solColor);
            state.animKind = "none";
            if (state.rinseCount >= 3) {
              state.step = 4;
              state.feedback = { kind: "success", title: "✅ Bilasan 3/3 Selesai! Semua Na₂CO₃ Berjaya Dipindahkan.<span class=\"bi-en\">Rinse 3/3 Complete! All Na₂CO₃ Transferred.</span>", text: "Sekarang tambah air suling dengan botol pencuci sehingga 96.0 cm³ (~2 cm di bawah tanda senggatan).<span class=\"bi-en\">Now add distilled water with the wash bottle up to 96.0 cm³ (~2 cm below the calibration mark).</span>" };
            } else {
              state.feedback = { kind: "info", title: `Bilasan ${state.rinseCount}/3 Selesai!<span class="bi-en">Rinse ${state.rinseCount}/3 Complete!</span>`, text: `Teruskan bilasan ke-${state.rinseCount + 1}/3 untuk memastikan tiada baki garam tertinggal.<span class="bi-en">Proceed with rinse ${state.rinseCount + 1}/3 to ensure no salt residue remains.</span>` };
            }
            renderUI();
          }
        } else if (state.animKind === "pipette") {
          // Gerakan 3-peringkat (angkat menegak -> gerak melintang -> turun menegak) agar tidak melanggar bikar/leher kelalang
          if (p < 0.08) {
            const u = p / 0.08;
            pipPack.pipetteGroup.position.set(-2.75, 0.20 + u * 1.45, -0.35);
          } else if (p < 0.16) {
            const u = (p - 0.08) / 0.08;
            pipPack.pipetteGroup.position.set(-2.75 + u * 1.20, 1.65, -0.35 + u * 0.57);
          } else if (p < 0.22) {
            const u = (p - 0.16) / 0.06;
            pipPack.pipetteGroup.position.set(-1.55, 1.65 - u * 1.33, 0.22);
          } else if (p < 0.32) {
            const fk = (p - 0.22) / 0.10;
            pipPack.pipetteGroup.position.set(-1.55, 0.32, 0.22);
            pipPack.setLiquidFill(fk);
            stockBeaker.setLiquidState(0.75 - fk * 0.22, dilColor, 0.56);
          } else if (p < 0.42) {
            const u = (p - 0.32) / 0.10;
            pipPack.pipetteGroup.position.set(-1.55, 0.32 + u * (3.05 - 0.32), 0.22);
          } else if (p < 0.52) {
            const u = (p - 0.42) / 0.10;
            pipPack.pipetteGroup.position.set(-1.55 + u * 1.70, 3.05, 0.22 * (1 - u));
          } else if (p < 0.58) {
            const u = (p - 0.52) / 0.06;
            pipPack.pipetteGroup.position.set(0.15, 3.05 - u * 0.50, 0.0);
          } else if (p < 0.78) {
            const dk = (p - 0.58) / 0.20;
            pipPack.pipetteGroup.position.set(0.15, 2.55, 0.0);
            pipPack.setLiquidFill(1 - dk);
            state.flaskVol = 25.0 * dk;
            volFlask.setVolumeCm3(state.flaskVol, dilColor);
          } else if (p < 0.85) {
            const u = (p - 0.78) / 0.07;
            pipPack.pipetteGroup.position.set(0.15, 2.55 + u * 0.50, 0.0);
            pipPack.setLiquidFill(0);
          } else if (p < 0.93) {
            const u = (p - 0.85) / 0.08;
            pipPack.pipetteGroup.position.set(0.15 - u * 2.90, 3.05, -0.35 * u);
          } else {
            const u = (p - 0.93) / 0.07;
            pipPack.pipetteGroup.position.set(-2.75, 3.05 - u * 2.85, -0.35);
          }
          if (p >= 1) {
            pipPack.pipetteGroup.position.copy(pipHomePos);
            pipPack.setLiquidFill(0);
            state.flaskVol = 25.0;
            volFlask.setVolumeCm3(25.0, dilColor);
            state.animKind = "none";
            state.step = 2;
            state.feedback = { kind: "success", title: "25.0 cm³ Larutan Stok Dipipet ke Kelalang Volumetrik!<span class=\"bi-en\">25.0 cm³ of Stock Solution Pipetted into Volumetric Flask!</span>", text: "Sekarang tambah air suling dengan botol pencuci hingga 96.0 cm³ (~2 cm di bawah tanda senggatan).<span class=\"bi-en\">Now add distilled water with the wash bottle up to 96.0 cm³ (~2 cm below the calibration mark).</span>" };
            renderUI();
          }
        } else if (state.animKind === "fill96") {
          funnel.group.visible = false;
          const startV = state.mode === "solid" ? 82.0 : 25.0;
          if (p < 0.80) {
            const k = p / 0.80;
            const moveK = Math.min(1, k * 2.5);
            washBottle.group.position.lerpVectors(washHomePos, washFillPos, moveK);
            washBottle.setSpraying(moveK >= 0.98);
            const fillK = Math.max(0, (k - 0.40) / 0.60);
            state.flaskVol = startV + (96.0 - startV) * fillK;
            volFlask.setVolumeCm3(state.flaskVol, curColor);
          } else {
            washBottle.setSpraying(false);
            const rk = (p - 0.80) / 0.20;
            washBottle.group.position.lerpVectors(washFillPos, washHomePos, rk);
          }
          if (p >= 1) {
            washBottle.setSpraying(false);
            washBottle.group.position.copy(washHomePos);
            funnel.group.visible = false;
            state.flaskVol = 96.0;
            volFlask.setVolumeCm3(96.0, curColor);
            state.animKind = "none";
            state.step = state.mode === "solid" ? 5 : 3;
            setCameraPreset("meniscus");
            state.feedback = { kind: "warn", title: "🎯 Zum Tanda Senggatan (96.0 cm³) — Gunakan Penitis!<span class=\"bi-en\">Zoom Calibration Mark (96.0 cm³) — Use the Dropper!</span>", text: "Klik butang Penitis untuk menambah air suling titis demi titis sehingga dasar meniskus cekung tepat pada garis 100.0 cm³.<span class=\"bi-en\">Click the Dropper button to add distilled water dropwise until the bottom of the concave meniscus aligns with the 100.0 cm³ mark.</span>" };
            renderUI();
          }
        } else if (state.animKind === "dropper1ml") {
          const targetV = Math.min(100.0, Math.round(state.flaskVol) + 1.0);
          dropper.dropperGroup.position.set(0.15 - dropper.group.position.x, 3.72, -0.45);
          droplet.visible = p < 0.78;
          droplet.position.set(0.15, 2.98 - (p / 0.78) * 0.78, 0.0);
          volFlask.setVolumeCm3(state.flaskVol + (targetV - state.flaskVol) * p, curColor);
          if (p >= 1) {
            droplet.visible = false;
            state.flaskVol = targetV;
            volFlask.setVolumeCm3(targetV, curColor);
            state.animKind = "none";
            if (targetV >= 100.0) {
              dropper.dropperGroup.position.set(0, 1.08, 0);
              state.step = state.mode === "solid" ? 6 : 4;
              state.feedback = { kind: "success", title: "✅ TEPAT 100.0 cm³! Dasar Meniskus Sejajar Tanda Senggatan.<span class=\"bi-en\">EXACTLY 100.0 cm³! Bottom of Meniscus Aligned with Calibration Mark.</span>", text: "Sekarang tutup kelalang volumetrik dengan penyumbat dan telangkupkan beberapa kali untuk menyebatikan larutan.<span class=\"bi-en\">Now stopper the volumetric flask and invert it several times to homogenise the solution.</span>" };
            }
            renderUI();
          }
        } else if (state.animKind === "invert") {
          volFlask.setStopper(true);
          flaskPivot.position.set(0.15, 1.55 + Math.sin(p * Math.PI) * 0.65, 0.0);
          // Telangkupkan 3 kali (ayunan 0 -> PI -> 0)
          const invAng = Math.abs(Math.sin(p * Math.PI * 3)) * Math.PI;
          flaskPivot.rotation.z = invAng;
          if (p >= 1) {
            flaskPivot.position.copy(flaskHomePos);
            flaskPivot.rotation.set(0, 0, 0);
            state.animKind = "none";
            if (state.mode === "solid") {
              state.step = 7;
              state.completed.solid = true;
              state.feedback = { kind: "success", title: "🏆 Larutan Piawai 100.0 cm³ Na₂CO₃ 0.1 mol dm⁻³ Selesai!<span class=\"bi-en\">100.0 cm³ of 0.1 mol dm⁻³ Na₂CO₃ Standard Solution Complete!</span>", text: "Larutan telah sebati sepenuhnya. Cuba jalankan Aktiviti 6.8 (Kaedah Pencairan M₁V₁ = M₂V₂)!<span class=\"bi-en\">The solution is completely homogeneous. Try Activity 6.8 (Dilution Method M₁V₁ = M₂V₂)!</span>" };
            } else {
              state.step = 5;
              state.completed.dilution = true;
              state.feedback = { kind: "success", title: "🏆 Larutan Piawai 100.0 cm³ Na₂CO₃ 0.25 mol dm⁻³ Selesai!<span class=\"bi-en\">100.0 cm³ of 0.25 mol dm⁻³ Na₂CO₃ Standard Solution Complete!</span>", text: "Kaedah pencairan (M₁V₁ = M₂V₂) berjaya dilengkapkan dengan tepat!<span class=\"bi-en\">The dilution method (M₁V₁ = M₂V₂) has been completed accurately!</span>" };
            }
            renderUI();
          }
        }
      }

      // HUD
      hudK.textContent = state.flaskVol >= 99.95 ? "MENISKUS TEPAT / MENISCUS ALIGNED!" : "ISI PADU KELALANG / FLASK VOLUME";
      hudV.textContent = `${state.flaskVol.toFixed(1)} cm³ / 100.0 cm³`;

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

    resetMode("solid");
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

  global.KIMIA_STD_SOLUTION_3D = {
    mountStdSolutionLab3D
  };
})(window);
