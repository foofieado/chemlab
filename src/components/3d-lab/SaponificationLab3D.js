/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D T5 Bab 5 (SP 13.2.2)
   Penyediaan Sabun Komersial melalui Proses Saponifikasi
   Sifar geometri radas kaca baharu (guna semula Beaker, BunsenBurner,
   TripodAndGauze, GlassRod, FilterFunnel, FilterPaper & InvertedTestTube).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const SCENTS = [
    { id: "lavender", name: "Lavender", scent: "Minyak Pati Lavender", hex: 0xa78bfa, css: "#a78bfa", text: "#f5f3ff" },
    { id: "pandan", name: "Pandan", scent: "Ekstrak Daun Pandan", hex: 0x4ade80, css: "#4ade80", text: "#052e16" },
    { id: "ros", name: "Ros", scent: "Minyak Pati Kelopak Ros", hex: 0xfb7185, css: "#fb7185", text: "#fff1f2" },
    { id: "lemon", name: "Lemon", scent: "Minyak Pati Limau Lemon", hex: 0xfacc15, css: "#facc15", text: "#422006" }
  ];

  const CAM_PRESETS = {
    overview: { pos: [0.08, 2.82, 6.35], target: [0.08, 1.25, 0.0] },
    heating: { pos: [-1.62, 2.38, 3.35], target: [-1.65, 1.65, 0.0] },
    filter: { pos: [0.08, 1.98, 2.95], target: [0.05, 1.22, 0.0] },
    mold: { pos: [1.85, 1.58, 2.65], target: [1.78, 0.68, 0.08] }
  };

  function injectStyles() {
    if (document.getElementById("sp3d-styles")) return;
    const s = document.createElement("style");
    s.id = "sp3d-styles";
    s.textContent = `
      .sp3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.26); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .sp3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .sp3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(245,158,11,0.18); border: 1px solid rgba(251,191,36,0.48); color: #fde68a; }
      .sp3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .sp3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.72rem; font-weight: 700; cursor: pointer; }
      .sp3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .sp3d-steps { display: grid; grid-template-columns: repeat(6,minmax(0,1fr)); gap: 5px; margin-bottom: 12px; }
      @media (max-width:800px){ .sp3d-steps { grid-template-columns: repeat(3,minmax(0,1fr)); } }
      .sp3d-step-chip { background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 9px; padding: 5px 6px; font-size: 0.67rem; font-weight: 700; color: #94a3b8; }
      .sp3d-step-chip.active { border-color: #38bdf8; color: #f8fafc; background: rgba(2,132,199,0.24); }
      .sp3d-step-chip.done { border-color: rgba(52,211,153,0.6); color: #6ee7b7; background: rgba(16,185,129,0.14); }
      .sp3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(308px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .sp3d-grid { grid-template-columns: 1fr; } }
      .sp3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .sp3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .sp3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(251,191,36,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .sp3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .sp3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .sp3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .sp3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .sp3d-card p { margin: 0; font-size: 0.77rem; color: #cbd5e1; line-height: 1.46; }
      .sp3d-btn { border: none; border-radius: 10px; padding: 8px 11px; font-weight: 800; font-size: 0.76rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .sp3d-btn:disabled { opacity: 0.4; cursor: not-allowed; }
      .sp3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .sp3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .sp3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .sp3d-btn-rose { background: linear-gradient(135deg,#e11d48,#f43f5e); color: #fff; }
      .sp3d-btn-purple { background: linear-gradient(135deg,#7c3aed,#a855f7); color: #fff; }
      .sp3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.72rem; }
      .sp3d-scents { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 5px; margin: 6px 0; }
      .sp3d-scent-btn { border: 2px solid transparent; border-radius: 9px; padding: 6px 4px; font-size: 0.7rem; font-weight: 800; cursor: pointer; text-align: center; transition: transform 0.12s; }
      .sp3d-scent-btn.active { border-color: #ffffff; transform: translateY(-1px); box-shadow: 0 0 0 2px rgba(56,189,248,0.6); }
      .sp3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.45; }
      .sp3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .sp3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .sp3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .sp3d-meter { height: 7px; border-radius: 999px; background: rgba(30,41,59,0.9); overflow: hidden; margin-top: 5px; border: 1px solid rgba(148,163,184,0.22); }
      .sp3d-meter-fill { height: 100%; background: linear-gradient(90deg,#f59e0b,#ef4444); transition: width 0.12s; }
      .sp3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
      .sp3d-eq { font-family: 'JetBrains Mono', monospace; background: rgba(30,41,59,0.85); border: 1px solid rgba(251,191,36,0.42); border-radius: 10px; padding: 10px 12px; font-size: 0.78rem; color: #f8fafc; line-height: 1.6; margin-top: 8px; }
      .sp3d-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; }
      .sp3d-table th, .sp3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 8px; text-align: left; }
      .sp3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
    `;
    document.head.appendChild(s);
  }

  function mountSaponificationLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="sp3d-shell"><div class="sp3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.</div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      step: 0, // 0=empty, 1=oil+NaOH poured, 2=boiled(creamy paste), 3=NaCl salted out(curds), 4=filtered & rinsed, 5=molded soap bar, 6=shaken foam test
      scentIdx: 0,
      phase: "idle", // 'idle' | 'boil' | 'salt' | 'filter' | 'mold' | 'shake'
      phaseTimer: 0,
      boilMin: 0 // 0..10 min fast-forward
    };

    const getScent = () => SCENTS[state.scentIdx];

    container.innerHTML = `
      <div class="sp3d-shell">
        <div class="sp3d-head">
          <div>
            <span class="sp3d-pill">T5 Bab 5 • Kimia Konsumer &amp; Industri • SP 13.2.2</span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Penyediaan Sabun Komersial melalui Proses Saponifikasi</h3>
          </div>
          <div class="sp3d-cam-bar">
            <button type="button" class="sp3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja</button>
            <button type="button" class="sp3d-cam-btn" data-cam="heating">🔥 Zum Pemanasan</button>
            <button type="button" class="sp3d-cam-btn" data-cam="filter">⏳ Zum Turasan</button>
            <button type="button" class="sp3d-cam-btn" data-cam="mold">🧼 Zum Acuan &amp; Ujian</button>
          </div>
        </div>

        <div class="sp3d-steps" id="sp3StepBar"></div>

        <div class="sp3d-grid">
          <div class="sp3d-stage" id="sp3StageWrap">
            <div class="sp3d-hud">
              <div style="font-size:0.63rem;color:#fde68a;font-weight:800;" id="sp3HudK">PROSES SAPONIFIKASI</div>
              <div id="sp3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:800;color:#f8fafc;">Radas Sedia</div>
            </div>
            <div class="sp3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Ikuti 6 langkah lengkap hingga menghasilkan buku sabun komersial &amp; uji buih</div>
          </div>

          <div class="sp3d-panel">
            <div id="sp3FeedbackSlot"></div>
            <div class="sp3d-card" id="sp3ActionCard"></div>
            <div class="sp3d-card" style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.75rem;color:#cbd5e1;">Set semula semua 6 langkah saponifikasi</span>
              <button type="button" id="sp3ResetBtn" class="sp3d-btn sp3d-btn-ghost">🔄 Set Semula</button>
            </div>
          </div>
        </div>

        <div id="sp3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#sp3StageWrap");
    const stepBar = container.querySelector("#sp3StepBar");
    const hudK = container.querySelector("#sp3HudK");
    const hudV = container.querySelector("#sp3HudV");
    const feedbackSlot = container.querySelector("#sp3FeedbackSlot");
    const actionCard = container.querySelector("#sp3ActionCard");
    const summarySlot = container.querySelector("#sp3SummarySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.024);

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
    controls.minDistance = 1.5;
    controls.maxDistance = 12.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyL = new THREE.DirectionalLight(0xffffff, 1.38);
    keyL.position.set(4.5, 8.5, 5.5);
    keyL.castShadow = true;
    scene.add(keyL);
    scene.add(APP.createLabBench());

    // ===== STESEN 1 (KIRI: x = -1.65): TUNGKU KAKI TIGA, PENUNU BUNSEN, BIKAR TINDAK BALAS & ROD KACA =====
    const X_HEAT = -1.65;
    const tripod = APP.createTripodAndGauze();
    tripod.group.position.set(X_HEAT, 0, 0);
    scene.add(tripod.group);

    const bunsen = APP.createBunsenBurner();
    bunsen.group.position.set(X_HEAT, 0, 0);
    bunsen.setLit(false);
    scene.add(bunsen.group);

    const rxBeaker = APP.createBeaker("Bikar Saponifikasi", "Minyak + NaOH", 0xe0f2fe);
    rxBeaker.group.scale.setScalar(1.12);
    const BEAKER_BENCH_POS = new THREE.Vector3(X_HEAT, 0, 1.32);
    const BEAKER_TRIPOD_POS = new THREE.Vector3(X_HEAT, tripod.topY, 0);
    const BEAKER_POUR_POS = new THREE.Vector3(-1.35, 2.25, 0);
    rxBeaker.group.position.copy(BEAKER_BENCH_POS);
    rxBeaker.setLiquidState(0, new THREE.Color(0xe0f2fe), 0.45);
    scene.add(rxBeaker.group);

    // Lapisan minyak sawit kuning keemasan di atas larutan NaOH (hilang semasa pendidihan -> pes berkrim!)
    const oilMat = new THREE.MeshPhysicalMaterial({
      color: 0xfacc15,
      roughness: 0.14,
      transparent: true,
      opacity: 0.76,
      ior: 1.46
    });
    const oilLayerMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.466, 0.466, 0.18, 32), oilMat);
    oilLayerMesh.position.y = 0.56;
    oilLayerMesh.visible = false;
    oilLayerMesh.renderOrder = 4;
    rxBeaker.group.add(oilLayerMesh);

    // Ketulan mendakan pepejal sabun putih selepas penambahan NaCl (Langkah 3)
    const curdsGroup = new THREE.Group();
    const curdMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = 0.08 + (i % 4) * 0.095;
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.068, 1), curdMat);
      m.position.set(Math.cos(a) * r, 0.54 + (i % 3) * 0.045, Math.sin(a) * r);
      curdsGroup.add(m);
    }
    curdsGroup.visible = false;
    rxBeaker.group.add(curdsGroup);

    // Wap air menaik semasa pendidihan (Langkah 2)
    const steamGroup = new THREE.Group();
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.42 });
    const steamPuffs = [];
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), steamMat);
      steamGroup.add(m);
      steamPuffs.push({ mesh: m, a: (i / 10) * Math.PI * 2, phase: i / 10 });
    }
    steamGroup.position.set(X_HEAT, tripod.topY + 1.15, 0);
    steamGroup.visible = false;
    scene.add(steamGroup);

    // Butiran garam NaCl (3 spatula) jatuh ke bikar dalam Langkah 3
    const saltGroup = new THREE.Group();
    const saltGrains = [];
    const saltMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.036), saltMat);
      saltGroup.add(m);
      saltGrains.push({ mesh: m, seed: i * 0.51 });
    }
    saltGroup.position.set(X_HEAT, tripod.topY + 1.55, 0);
    saltGroup.visible = false;
    scene.add(saltGroup);

    // Rod kaca pengacau
    const glassRod = APP.createGlassRod();
    glassRod.group.position.set(X_HEAT + 0.1, tripod.topY + 0.16, 0);
    glassRod.group.rotation.z = 0.16;
    glassRod.group.visible = false;
    scene.add(glassRod.group);

    // ===== STESEN 2 (TENGAH: x = 0.05): PENURASAN (KELALANG KON, CORONG TURAS & KERTAS TURAS) =====
    const X_FILT = 0.05;
    const filtrateFlask = APP.createConicalFlask();
    filtrateFlask.group.position.set(X_FILT, 0, 0);
    filtrateFlask.setLiquidAppearance(new THREE.Color(0xe0f2fe), 0.42);
    filtrateFlask.setLiquidVolume(0);
    scene.add(filtrateFlask.group);

    const filterFunnel = APP.createFilterFunnel();
    filterFunnel.group.scale.setScalar(1.08);
    filterFunnel.group.position.set(X_FILT, 0.88, 0);
    scene.add(filterFunnel.group);

    const filterPaper = APP.createFilterPaper();
    filterPaper.group.scale.setScalar(1.08);
    filterPaper.group.position.set(X_FILT, 0.88, 0);
    scene.add(filterPaper.group);

    // Baki turasan pepejal putih sabun di dalam kon kertas turas (jejari <= 0.08 supaya tidak menembusi kertas turas!)
    const soapResidueGroup = new THREE.Group();
    soapResidueGroup.position.set(X_FILT, 1.76, 0);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = i < 4 ? 0.03 : 0.08;
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.042, 1), curdMat);
      m.position.set(Math.cos(a) * r, (i % 3) * 0.04, Math.sin(a) * r);
      soapResidueGroup.add(m);
    }
    soapResidueGroup.visible = false;
    scene.add(soapResidueGroup);

    // Aliran penurasan & titisan hasil turasan (sejajar tepat dengan muncung bikar condong ke kon kertas turas)
    const filterStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.032, 0.72, 10),
      new THREE.MeshBasicMaterial({ color: 0xfef9c3, transparent: true, opacity: 0.8 })
    );
    filterStream.position.set(X_FILT - 0.02, 1.92, 0);
    filterStream.rotation.z = -0.06;
    filterStream.visible = false;
    scene.add(filterStream);

    // ===== STESEN 3 (KANAN: x = 1.78): ACUAN SABUN KOMERSIAL & TABUNG UJI BUIH =====
    const X_MOLD = 1.78;

    // Dulang acuan silikon 3D (duduk rata di atas meja y = 0.0)
    const moldTrayGroup = new THREE.Group();
    moldTrayGroup.position.set(X_MOLD, 0.0, 0.38);
    const trayMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.18 });
    const trayWall = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.28, 0.82), trayMat);
    trayWall.position.y = 0.14;
    trayWall.castShadow = true;
    moldTrayGroup.add(trayWall);

    // Buku sabun komersial 3D (berwarna mengikut pilihan minyak pati pelajar!)
    const soapBarMat = new THREE.MeshPhysicalMaterial({
      color: SCENTS[0].hex,
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22
    });
    const soapBarGroup = new THREE.Group();
    const soapBody = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.34, 0.62), soapBarMat);
    soapBody.castShadow = true;
    soapBarGroup.add(soapBody);

    // Label terukir atas buku sabun komersial
    const barCanvas = document.createElement("canvas");
    barCanvas.width = 256; barCanvas.height = 128;
    const barCtx = barCanvas.getContext("2d");
    const barTex = new THREE.CanvasTexture(barCanvas);
    if ("colorSpace" in barTex && THREE.SRGBColorSpace) barTex["colorSpace"] = THREE.SRGBColorSpace;
    const barFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.82, 0.44),
      new THREE.MeshBasicMaterial({ map: barTex, transparent: true })
    );
    barFace.rotation.x = -Math.PI / 2;
    barFace.position.y = 0.174;
    soapBarGroup.add(barFace);
    soapBarGroup.position.set(0, 0.22, 0);
    soapBarGroup.visible = false;
    moldTrayGroup.add(soapBarGroup);

    // Penekan acuan atas (animasi menekan sabun ke dalam acuan)
    const pressLid = new THREE.Mesh(
      new THREE.BoxGeometry(1.02, 0.10, 0.68),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.6 })
    );
    pressLid.position.set(0, 0.95, 0);
    pressLid.visible = false;
    moldTrayGroup.add(pressLid);
    scene.add(moldTrayGroup);

    function updateSoapBarStamp() {
      const sc = getScent();
      soapBarMat.color.setHex(sc.hex);
      barCtx.clearRect(0, 0, 256, 128);
      barCtx.strokeStyle = "rgba(255,255,255,0.72)";
      barCtx.lineWidth = 6;
      barCtx.strokeRect(10, 10, 236, 108);
      barCtx.fillStyle = "rgba(15,23,42,0.78)";
      barCtx.font = "800 34px 'Space Grotesk', sans-serif";
      barCtx.textAlign = "center";
      barCtx.fillText("SABUN KSSM", 128, 56);
      barCtx.font = "700 22px 'Plus Jakarta Sans', sans-serif";
      barCtx.fillText(sc.name.toUpperCase(), 128, 92);
      barTex.needsUpdate = true;
    }
    updateSoapBarStamp();

    // Tabung Uji Berdiri untuk Langkah 6 (guna semula createInvertedTestTube diputar 180° tegak!)
    const tubeStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.32, 0.08, 20),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.6 })
    );
    tubeStand.position.set(X_MOLD, 0.04, -0.62);
    scene.add(tubeStand);

    const tubeRig = new THREE.Group();
    const TUBE_BASE_POS = new THREE.Vector3(X_MOLD, 0.08, -0.62);
    tubeRig.position.copy(TUBE_BASE_POS);

    const testTube = APP.createInvertedTestTube("Ujian Buih");
    testTube.group.position.set(0, 1.66, 0);
    testTube.group.rotation.z = Math.PI; // Mulut di atas, kubah tertutup di bawah!
    testTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    tubeRig.add(testTube.group);

    // Air suling di dasar tabung uji (dengan kubah hemisfera bawah agar sepadan dengan dasar melengkung tabung uji)
    const testWaterMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.52,
      roughness: 0.12,
      depthWrite: false
    });
    const testWaterMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.136, 0.62, 22), testWaterMat);
    testWaterMesh.position.y = 0.485;
    tubeRig.add(testWaterMesh);

    const testWaterBot = new THREE.Mesh(
      new THREE.SphereGeometry(0.136, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      testWaterMat
    );
    testWaterBot.position.y = 0.175;
    tubeRig.add(testWaterBot);

    const soapChip = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.075, 0.085), soapBarMat);
    soapChip.position.set(0, 0.22, 0);
    soapChip.visible = false;
    tubeRig.add(soapChip);

    // Lapisan BUIH PUTIH TEBAL bertumbuh ke atas dari permukaan air (y = 0.76) selepas digoncang!
    const latherGroup = new THREE.Group();
    latherGroup.position.y = 0.76;
    const latherMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, transparent: true, opacity: 0.94 });
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = (i % 3) * 0.044;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.055 + (i % 3) * 0.018, 10, 8), latherMat);
      b.position.set(Math.cos(a) * r, (i / 24) * 0.74, Math.sin(a) * r);
      latherGroup.add(b);
    }
    latherGroup.visible = false;
    tubeRig.add(latherGroup);
    scene.add(tubeRig);

    // Papan label 3D 512px berkontras tinggi bagi setiap stesen utama
    const lblHeat = APP.createLabelSign("Stesen Pemanasan", "Minyak + NaOH 5.0 M", {
      width: 1.42,
      height: 0.40,
      borderColor: "#fb923c"
    });
    lblHeat.mesh.position.set(X_HEAT, 2.75, -0.78);
    scene.add(lblHeat.mesh);

    const lblFilter = APP.createLabelSign("Stesen Penurasan", "Baki: Pepejal Sabun", {
      width: 1.38,
      height: 0.40,
      borderColor: "#38bdf8"
    });
    lblFilter.mesh.position.set(X_FILT, 2.75, -0.78);
    scene.add(lblFilter.mesh);

    const lblTube = APP.createLabelSign("Tabung Ujian Buih", "Sabun + Air Suling", {
      width: 1.32,
      height: 0.38,
      borderColor: "#34d399"
    });
    lblTube.mesh.position.set(X_MOLD, 2.28, -0.62);
    scene.add(lblTube.mesh);

    const lblMold = APP.createLabelSign("Acuan Sabun 3D", "Pewangi & Pewarna", {
      width: 1.24,
      height: 0.36,
      borderColor: "#c084fc"
    });
    lblMold.mesh.position.set(X_MOLD, 0.19, 1.12);
    lblMold.mesh.rotation.x = -0.36;
    scene.add(lblMold.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(glassRod.group, {
      offset: [0.05, 1.55, 0.04],
      rot: [0.08, 0.15, -0.06],
      pose: "pinch",
      scale: 0.80,
      priority: 5,
      activeFn: () => state.phase === "boil" || (state.phase === "salt" && state.phaseTimer > 1.08 && state.phaseTimer < 2.16)
    });
    autoHand.register(rxBeaker.group, {
      offset: [0.54, 0.68, 0.06],
      rot: [0.10, 0.15, 0.12],
      pose: "grip",
      scale: 0.88,
      priority: 5,
      activeFn: () => state.phase === "filter" || beakerMoveT < 0.98
    });
    autoHand.register(pressLid, {
      offset: [0.08, 0.08, 0.04],
      rot: [0.14, 0.14, -0.10],
      pose: "press",
      scale: 0.84,
      priority: 5,
      activeFn: () => state.phase === "mold"
    });
    autoHand.register(tubeRig, {
      offset: [0.18, 1.25, 0.04],
      rot: [0.08, 0.15, 0.04],
      pose: "grip",
      scale: 0.84,
      priority: 5,
      activeFn: () => state.phase === "shake"
    });
    autoHand.register(bunsen.group, {
      offset: [0.22, 0.36, 0.16],
      rot: [0.12, 0.18, -0.10],
      pose: "press",
      scale: 0.84,
      priority: 2
    });

    const beakerStartPos = BEAKER_BENCH_POS.clone();
    const beakerTargetPos = BEAKER_BENCH_POS.clone();
    let beakerMoveT = 1;
    function moveRxBeaker(destPos) {
      beakerStartPos.copy(rxBeaker.group.position);
      beakerTargetPos.copy(destPos);
      beakerMoveT = 0;
    }

    const BOIL_START_COL = new THREE.Color(0xe0f2fe);
    const BOIL_PASTE_COL = new THREE.Color(0xfef3c7);
    const BOIL_TEMP_COL = new THREE.Color();
    const SALT_LIQ_COL = new THREE.Color(0xf1f5f9);

    // Kamera lerp
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = {
        fromPos: camera.position.clone(),
        toPos: new THREE.Vector3(...p.pos),
        fromTgt: controls.target.clone(),
        toTgt: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".sp3d-cam-btn").forEach((b) =>
        b.classList.toggle("active", b.getAttribute("data-cam") === key)
      );
    }
    container.querySelectorAll(".sp3d-cam-btn").forEach((b) =>
      b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam")))
    );

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="sp3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const labels = [
        "1. Minyak+NaOH",
        "2. Didih 10m",
        "3. Tambah NaCl",
        "4. Turas & Bilas",
        "5. Wangian+Acu",
        "6. Uji Buih"
      ];
      stepBar.innerHTML = labels.map((lbl, i) => {
        const done = state.step > i;
        const active = state.step === i;
        return `<div class="sp3d-step-chip ${done ? "done" : active ? "active" : ""}">${done ? "✅ " : ""}${lbl}</div>`;
      }).join("");

      const sc = getScent();
      hudK.textContent = "SAPONIFIKASI KOMERSIAL";
      hudV.textContent =
        state.phase === "boil" ? `Mendidih: ${state.boilMin.toFixed(1)} / 10.0 min` :
        state.phase === "salt" ? "Memendakkan Sabun (+NaCl)" :
        state.phase === "filter" ? "Menuras Baki Sabun..." :
        state.phase === "mold" ? `Mencetak Sabun ${sc.name}` :
        state.phase === "shake" ? "Menggoncang Tabung Uji..." :
        state.step >= 6 ? "Banyak Buih & Licin!" :
        state.step === 5 ? `Sabun ${sc.name} Siap` :
        state.step === 4 ? "Baki Pepejal Sabun Putih" :
        state.step === 3 ? "Mendakan Sabun Terbentuk" :
        state.step === 2 ? "Pes Berkrim Seragam" :
        state.step === 1 ? "Minyak Sawit + NaOH Pekat" : "Radas Sedia";

      const busy = state.phase !== "idle";

      actionCard.innerHTML = `
        <h4>Prosedur Saponifikasi 6 Langkah (SP 13.2.2)</h4>
        <p>Sediakan <strong>buku sabun komersial</strong> daripada 10.0 cm³ minyak sawit dan 50.0 cm³ larutan NaOH 5.0 mol dm⁻³.</p>
        <div style="margin-top:9px;display:flex;flex-direction:column;gap:6px;">
          <button type="button" id="sp3S1" class="sp3d-btn sp3d-btn-amber" ${state.step !== 0 || busy ? "disabled" : ""}>
            🛢️ Langkah 1: Tuang 10 cm³ Minyak Sawit &amp; 50 cm³ NaOH (5.0 mol dm⁻³)
          </button>
          <button type="button" id="sp3S2" class="sp3d-btn sp3d-btn-rose" ${state.step !== 1 || busy ? "disabled" : ""}>
            🔥 Langkah 2: Didih atas Tungku Kaki Tiga &amp; Kacau (10 Minit Pantas)
          </button>
          ${state.phase === "boil" ? `
            <div style="font-size:0.71rem;color:#fde68a;display:flex;justify-content:space-between;">
              <span>Masa Pendidihan Saponifikasi</span>
              <strong id="sp3BoilTxt" style="font-family:'JetBrains Mono',monospace;">${state.boilMin.toFixed(1)} / 10.0 min</strong>
            </div>
            <div class="sp3d-meter"><div class="sp3d-meter-fill" id="sp3BoilBar" style="width:${(state.boilMin / 10) * 100}%"></div></div>
          ` : ""}
          <button type="button" id="sp3S3" class="sp3d-btn sp3d-btn-blue" ${state.step !== 2 || busy ? "disabled" : ""}>
            🧂 Langkah 3: Tambah 50 cm³ Air Suling &amp; 3 Spatula NaCl, Didihkan Lagi Seketika lalu Sejukkan
          </button>
          <button type="button" id="sp3S4" class="sp3d-btn sp3d-btn-primary" ${state.step !== 3 || busy ? "disabled" : ""}>
            ⏳ Langkah 4: Turas, Bilas &amp; Keringkan Baki Sabun di Antara Kertas Turas
          </button>
          ${state.step >= 4 ? `
            <div style="background:rgba(30,41,59,0.72);border:1px solid rgba(148,163,184,0.22);border-radius:10px;padding:8px;">
              <div style="font-size:0.72rem;font-weight:700;color:#e2e8f0;margin-bottom:4px;">🌸 Pilih Minyak Pati (Pewangi) &amp; Pewarna Komersial:</div>
              <div class="sp3d-scents">
                ${SCENTS.map((s, idx) => `
                  <button type="button" class="sp3d-scent-btn ${idx === state.scentIdx ? "active" : ""}" data-scent="${idx}" style="background:${s.css};color:${s.text};">${s.name}</button>
                `).join("")}
              </div>
              <button type="button" id="sp3S5" class="sp3d-btn sp3d-btn-purple" ${state.step !== 4 || busy ? "disabled" : ""}>
                🧼 Langkah 5: Gaul ${sc.scent} &amp; Tekan ke Acuan Sabun 3D
              </button>
            </div>
          ` : ""}
          <button type="button" id="sp3S6" class="sp3d-btn sp3d-btn-primary" ${state.step !== 5 || busy ? "disabled" : ""}>
            🫧 Langkah 6: Goncang Cebisan Sabun dalam Air Suling (Uji Buih)
          </button>
        </div>
      `;

      actionCard.querySelector("#sp3S1").addEventListener("click", () => {
        state.step = 1;
        rxBeaker.setLiquidState(0.65, new THREE.Color(0xe0f2fe), 0.48);
        oilLayerMesh.visible = true;
        autoHand.pulse(rxBeaker.group, 1.0);
        setCameraPreset("overview");
        setFeedback("info", "🛢️ <strong>Langkah 1:</strong> 10.0 cm³ <strong>minyak sawit</strong> (kuning keemasan) terapung di atas 50.0 cm³ larutan <strong>NaOH pekat (5.0 mol dm⁻³)</strong> kerana minyak tak larut dalam air.");
        renderUI();
      });

      actionCard.querySelector("#sp3S2").addEventListener("click", () => {
        state.phase = "boil";
        state.phaseTimer = 0;
        state.boilMin = 0;
        moveRxBeaker(BEAKER_TRIPOD_POS);
        bunsen.setLit(true);
        glassRod.group.visible = true;
        steamGroup.visible = true;
        autoHand.pulse(bunsen.group, 0.75);
        setCameraPreset("heating");
        setFeedback("warn", "🔥 <strong>Langkah 2:</strong> Campuran dididihkan perlahan sambil dikacau (10 minit). Minyak sawit dihidrolisiskan oleh alkali pekat (<strong>saponifikasi</strong>) sehingga lapisan minyak hilang menjadi <strong>pes berkrim seragam</strong>!");
        renderUI();
      });

      actionCard.querySelector("#sp3S3").addEventListener("click", () => {
        state.phase = "salt";
        state.phaseTimer = 0;
        bunsen.setLit(false);
        steamGroup.visible = false;
        saltGroup.visible = true;
        autoHand.pulse(saltGroup, 0.95, {
          offset: [0.22, 0.12, 0.04],
          rot: [0.10, 0.14, -0.10],
          pose: "pinch",
          scale: 0.82
        });
        setCameraPreset("heating");
        setFeedback("info", "🧂 <strong>Langkah 3:</strong> 50.0 cm³ air suling dan <strong>3 spatula pepejal NaCl</strong> ditambah, <strong>didihkan lagi seketika (5 minit)</strong> lalu disejukkan. <strong>NaCl menurunkan keterlarutan sabun dalam air dan memendakkannya</strong> sebagai pepejal putih!");
        renderUI();
      });

      actionCard.querySelector("#sp3S4").addEventListener("click", () => {
        state.phase = "filter";
        state.phaseTimer = 0;
        glassRod.group.visible = false;
        moveRxBeaker(BEAKER_POUR_POS);
        filterStream.visible = false;
        autoHand.pulse(rxBeaker.group, 1.0);
        setCameraPreset("filter");
        setFeedback("info", "⏳ <strong>Langkah 4:</strong> Campuran dituras melalui <strong>corong turas &amp; kertas turas</strong> ke dalam kelalang kon. Pepejal putih sabun tertinggal sebagai <strong>baki turasan</strong>, dibilas dengan sedikit air suling, lalu <strong>ditekan dan dikeringkan di antara dua helai kertas turas</strong>.");
        renderUI();
      });

      actionCard.querySelectorAll(".sp3d-scent-btn").forEach((b) => {
        b.addEventListener("click", () => {
          state.scentIdx = Number(b.getAttribute("data-scent"));
          updateSoapBarStamp();
          renderUI();
        });
      });

      const s5Btn = actionCard.querySelector("#sp3S5");
      if (s5Btn) {
        s5Btn.addEventListener("click", () => {
          state.phase = "mold";
          state.phaseTimer = 0;
          updateSoapBarStamp();
          soapBarGroup.visible = true;
          pressLid.visible = true;
          autoHand.pulse(pressLid, 1.0);
          setCameraPreset("mold");
          setFeedback("info", `🧼 <strong>Langkah 5:</strong> Baki sabun digaul bersama <strong>${getScent().scent}</strong> &amp; pewarna lalu ditekan padat ke dalam acuan 3D untuk membentuk buku sabun komersial!`);
          renderUI();
        });
      }

      actionCard.querySelector("#sp3S6").addEventListener("click", () => {
        state.phase = "shake";
        state.phaseTimer = 0;
        soapChip.visible = true;
        latherGroup.visible = true;
        latherGroup.scale.set(1, 0.05, 1);
        autoHand.pulse(tubeRig, 1.0);
        setCameraPreset("mold");
        setFeedback("info", "🫧 <strong>Langkah 6:</strong> Cebisan kecil sabun komersial digoncang kuat di dalam tabung uji berisi air suling...");
        renderUI();
      });

      summarySlot.innerHTML = state.step >= 6 ? `
        <div class="sp3d-summary">
          <h4 style="margin:0 0 6px 0;color:#6ee7b7;font-size:0.95rem;">✅ Rumusan Proses Saponifikasi &amp; Penghasilan Sabun Komersial (SP 13.2.2)</h4>
          <p style="margin:0;font-size:0.78rem;color:#cbd5e1;">
            <strong>Saponifikasi</strong> ialah proses hidrolisis ester (minyak atau lemak) secara beralkali (larutan NaOH atau KOH pekat) bagi menghasilkan <strong>garam asid lemak (sabun)</strong> dan <strong>gliserol</strong>.
          </p>
          <div class="sp3d-eq">
            <strong>Persamaan Perkataan Saponifikasi:</strong><br/>
            <span style="color:#fde68a;">Minyak / Lemak (Ester)</span>  +  <span style="color:#7dd3fc;">Alkali (NaOH / KOH)</span>  <span style="color:#6ee7b7;font-weight:800;">──(Panaskan)──▶  Garam Asid Lemak (Sabun)  +  Gliserol</span>
          </div>
          <table class="sp3d-table">
            <thead><tr><th>Langkah / Bahan Tambahan</th><th>Tujuan &amp; Kata Kunci Esei SPM</th></tr></thead>
            <tbody>
              <tr><td><strong>Natrium Klorida (NaCl)</strong></td><td><strong>Menurunkan keterlarutan sabun dalam air</strong> supaya pepejal sabun termendak keluar dan mudah dituras (pengasinan / <em>salting out</em>).</td></tr>
              <tr><td><strong>Bilas &amp; Tekan Kering dengan Kertas Turas</strong></td><td>Membilas dengan sedikit air suling menyingkirkan <strong>sisa NaOH pekat</strong> (mengakis kulit) dan garam NaCl berlebihan, lalu baki sabun <strong>ditekan dan dikeringkan di antara dua helai kertas turas</strong>.</td></tr>
              <tr><td><strong>Bahan Tambahan Komersial (${sc.name})</strong></td><td><strong>Minyak pati (pewangi)</strong> &amp; <strong>pewarna</strong> menjadikan sabun komersial lebih harum, menarik serta lembut pada kulit.</td></tr>
              <tr><td><strong>Ujian Buih dalam Air Suling</strong></td><td><strong>Banyak buih terbentuk</strong> dan larutan sabun <strong>berasa licin</strong> kerana sifat alkali lemah garam natrium asid lemak.</td></tr>
            </tbody>
          </table>
        </div>
      ` : "";
    }

    function resetLab() {
      state.step = 0;
      state.phase = "idle";
      state.phaseTimer = 0;
      state.boilMin = 0;

      bunsen.setLit(false);
      beakerStartPos.copy(BEAKER_BENCH_POS);
      beakerTargetPos.copy(BEAKER_BENCH_POS);
      beakerMoveT = 1;
      rxBeaker.group.position.copy(BEAKER_BENCH_POS);
      rxBeaker.group.rotation.set(0, 0, 0);
      rxBeaker.setLiquidState(0, new THREE.Color(0xe0f2fe), 0.45);
      oilLayerMesh.visible = false;
      oilMat.opacity = 0.76;
      curdsGroup.visible = false;
      steamGroup.visible = false;
      saltGroup.visible = false;
      glassRod.group.visible = false;

      filtrateFlask.setLiquidVolume(0);
      soapResidueGroup.visible = false;
      filterStream.visible = false;

      soapBarGroup.visible = false;
      soapBarGroup.position.set(0, 0.22, 0);
      pressLid.visible = false;
      pressLid.position.set(0, 0.95, 0);

      tubeRig.position.copy(TUBE_BASE_POS);
      tubeRig.rotation.set(0, 0, 0);
      soapChip.visible = false;
      latherGroup.visible = false;

      setCameraPreset("overview");
      setFeedback("info", "🛢️ <strong>Langkah 1:</strong> Mulakan dengan menuang 10.0 cm³ <strong>minyak sawit</strong> dan 50.0 cm³ larutan <strong>NaOH pekat (5.0 mol dm⁻³)</strong> ke dalam bikar tindak balas.");
      renderUI();
    }

    container.querySelector("#sp3ResetBtn").addEventListener("click", resetLab);

    // ======================== ANIMATION LOOP ========================
    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min(0.25, (now - lastTs) / 1000));
      lastTs = now;
      elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      bunsen.updateFlame(elapsed);
      if (beakerMoveT < 1) {
        beakerMoveT = Math.min(1, beakerMoveT + dt * 2.2);
        rxBeaker.group.position.lerpVectors(beakerStartPos, beakerTargetPos, beakerMoveT);
        rxBeaker.group.position.y += Math.sin(beakerMoveT * Math.PI) * 0.85;
        if (beakerMoveT >= 1) rxBeaker.group.position.copy(beakerTargetPos);
      }

      // Langkah 2: Pendidihan 10 minit pantas + kacau + lapisan minyak hilang -> pes berkrim
      if (state.phase === "boil") {
        state.phaseTimer += dt;
        const p = Math.min(1, state.phaseTimer / 3.0);
        state.boilMin = p * 10.0;
        // Kacau dengan rod kaca
        glassRod.group.position.set(
          X_HEAT + Math.sin(elapsed * 10) * 0.14,
          tripod.topY + 0.18,
          Math.cos(elapsed * 10) * 0.14
        );
        // Lapisan minyak berkurang & campuran menjadi pes berkrim seragam
        oilMat.opacity = Math.max(0, 0.76 * (1 - p));
        if (p > 0.92) oilLayerMesh.visible = false;
        BOIL_TEMP_COL.copy(BOIL_START_COL).lerp(BOIL_PASTE_COL, p);
        rxBeaker.setLiquidState(0.72, BOIL_TEMP_COL, 0.5 + p * 0.44);

        // Wap menaik
        steamPuffs.forEach((s) => {
          const cyc = (s.phase + elapsed * 0.55) % 1;
          s.mesh.position.set(Math.cos(s.a + elapsed) * (0.12 + cyc * 0.25), cyc * 1.15, Math.sin(s.a + elapsed) * (0.12 + cyc * 0.25));
          s.mesh.scale.setScalar(0.5 + cyc * 1.1);
        });

        const txt = actionCard.querySelector("#sp3BoilTxt");
        const bar = actionCard.querySelector("#sp3BoilBar");
        if (txt) txt.textContent = `${state.boilMin.toFixed(1)} / 10.0 min`;
        if (bar) bar.style.width = `${p * 100}%`;
        hudV.textContent = `Mendidih: ${state.boilMin.toFixed(1)} / 10.0 min`;

        if (p >= 1) {
          state.phase = "idle";
          state.step = 2;
          setFeedback("success", "🔥 <strong>Pendidihan 10 Minit Selesai!</strong> Lapisan minyak telah hilang sepenuhnya membentuk <strong>pes berkrim pekat yang seragam</strong>. Teruskan ke <strong>Langkah 3</strong> untuk menambah air suling &amp; NaCl lalu didihkan lagi seketika.");
          renderUI();
        }
      }

      // Langkah 3: Tambah air & 3 spatula NaCl -> didihkan lagi seketika -> sejukkan & mendakan ketulan putih sabun!
      if (state.phase === "salt") {
        state.phaseTimer += dt;
        const p = Math.min(1, state.phaseTimer / 3.0);
        if (p < 0.36) {
          const gp = p / 0.36;
          saltGroup.visible = true;
          saltGrains.forEach((g) => {
            const y = 0.2 - gp * 1.15 + Math.sin(g.seed * 8) * 0.14;
            g.mesh.position.set(Math.cos(g.seed * 12) * 0.16, y, Math.sin(g.seed * 12) * 0.16);
            g.mesh.rotation.x += dt * 5;
          });
          hudV.textContent = "Menambah Air & NaCl...";
        } else if (p < 0.72) {
          saltGroup.visible = false;
          bunsen.setLit(true);
          steamGroup.visible = true;
          steamPuffs.forEach((s) => {
            const cyc = (s.phase + elapsed * 0.55) % 1;
            s.mesh.position.set(Math.cos(s.a + elapsed) * (0.12 + cyc * 0.25), cyc * 1.15, Math.sin(s.a + elapsed) * (0.12 + cyc * 0.25));
            s.mesh.scale.setScalar(0.5 + cyc * 1.1);
          });
          glassRod.group.position.set(
            X_HEAT + Math.sin(elapsed * 10) * 0.14,
            tripod.topY + 0.18,
            Math.cos(elapsed * 10) * 0.14
          );
          hudV.textContent = "Didihkan Lagi (+NaCl)...";
        } else {
          bunsen.setLit(false);
          steamGroup.visible = false;
          hudV.textContent = "Menyejukkan & Memendak...";
        }
        if (p > 0.42) {
          curdsGroup.visible = true;
          const cp = Math.min(1, (p - 0.42) / 0.58);
          curdsGroup.scale.setScalar(0.2 + cp * 0.85);
          rxBeaker.setLiquidState(0.84, SALT_LIQ_COL, 0.72);
        }
        if (p >= 1) {
          saltGroup.visible = false;
          bunsen.setLit(false);
          steamGroup.visible = false;
          state.phase = "idle";
          state.step = 3;
          setFeedback("success", "🧂 <strong>Pepejal Sabun Putih Termendak!</strong> Selepas dididihkan lagi dengan air suling &amp; NaCl lalu disejukkan, garam NaCl berjaya menurunkan keterlarutan sabun membentuk ketulan pepejal putih. Teruskan ke <strong>Langkah 4</strong> untuk menurasnya.");
          renderUI();
        }
      }

      // Langkah 4: Tuang ke Corong Turas & Kertas Turas -> baki sabun putih & hasil turasan jernih dalam kelalang kon
      if (state.phase === "filter") {
        state.phaseTimer += dt;
        const p = Math.min(1, state.phaseTimer / 2.6);
        const pourP = Math.max(0, (p - 0.15) / 0.85);
        rxBeaker.group.rotation.z = -Math.sin(pourP * Math.PI) * 1.05;
        rxBeaker.setLiquidState(Math.max(0.05, 0.84 * (1 - pourP)), SALT_LIQ_COL, 0.68);
        curdsGroup.scale.setScalar(Math.max(0.05, 1 - pourP));
        filterStream.visible = pourP > 0.12 && pourP < 0.86;
        if (pourP > 0.18) {
          soapResidueGroup.visible = true;
          soapResidueGroup.scale.setScalar(Math.min(1, (pourP - 0.18) / 0.82));
          filtrateFlask.setLiquidVolume(Math.min(62, (pourP - 0.18) * 76));
        }
        if (p >= 1) {
          state.phase = "idle";
          state.step = 4;
          curdsGroup.visible = false;
          filterStream.visible = false;
          rxBeaker.group.rotation.z = 0;
          moveRxBeaker(BEAKER_BENCH_POS);
          setFeedback("success", "⏳ <strong>Penurasan, Pembilasan &amp; Pengeringan Selesai!</strong> Pepejal putih <strong>sabun</strong> tertinggal pada kertas turas sebagai <strong>baki turasan</strong> lalu ditekan dan dikeringkan di antara dua helai kertas turas. Kini pilih <strong>pewangi &amp; pewarna komersial</strong> untuk Langkah 5!");
          renderUI();
        }
      }

      // Langkah 5: Tekan sabun berwangi ke acuan 3D -> hasilkan buku sabun komersial timbul!
      if (state.phase === "mold") {
        state.phaseTimer += dt;
        const p = Math.min(1, state.phaseTimer / 2.0);
        if (p < 0.5) {
          const k = p / 0.5;
          pressLid.position.y = 0.95 - k * 0.58;
          soapBarGroup.position.y = 0.22;
        } else {
          const k = (p - 0.5) / 0.5;
          pressLid.position.y = 0.37 + k * 0.72;
          // Angkat buku sabun siap sedikit dari acuan untuk dipamerkan!
          soapBarGroup.position.y = 0.22 + k * 0.28;
        }
        if (p >= 1) {
          pressLid.visible = false;
          state.phase = "idle";
          state.step = 5;
          setFeedback("success", `🧼 <strong>Buku Sabun Komersial (${getScent().name}) Berjaya Dihasilkan!</strong> Kini uji kualiti sabun dengan menggoncang cebisan kecilnya dalam air suling pada <strong>Langkah 6</strong>.`);
          renderUI();
        }
      }

      // Langkah 6: Goncang tabung uji -> banyak buih putih terbentuk!
      if (state.phase === "shake") {
        state.phaseTimer += dt;
        const p = Math.min(1, state.phaseTimer / 2.2);
        const amp = Math.sin(p * Math.PI);
        tubeRig.position.set(
          TUBE_BASE_POS.x + Math.sin(elapsed * 26) * 0.14 * amp,
          TUBE_BASE_POS.y + Math.abs(Math.cos(elapsed * 26)) * 0.16 * amp,
          TUBE_BASE_POS.z
        );
        tubeRig.rotation.z = Math.sin(elapsed * 26) * 0.26 * amp;
        latherGroup.scale.set(1, Math.max(0.08, p), 1);
        if (p >= 1) {
          tubeRig.position.copy(TUBE_BASE_POS);
          tubeRig.rotation.z = 0;
          latherGroup.scale.set(1, 1, 1);
          state.phase = "idle";
          state.step = 6;
          setFeedback("success", "🫧 <strong>Ujian Buih Berjaya!</strong> <strong>Banyak buih putih terbentuk</strong> dan larutan sabun <strong>berasa licin</strong>! Persamaan &amp; rumusan proses saponifikasi telah dibuka kunci di bawah.");
          renderUI();
        }
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520);
      const h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    resetLab();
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

  global.KIMIA_SAPONIFICATION_3D = { mountSaponificationLab3D };
})(window);
