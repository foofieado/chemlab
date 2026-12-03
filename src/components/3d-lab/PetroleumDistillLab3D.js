/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T5 Bab 2 (SP 10.1.2)
   Penyulingan Berperingkat Petroleum (Aktiviti Makmal 2A):
     • Langkah 1: Pasang radas penyulingan berperingkat (kapas kaca direndam
       petroleum mentah dalam tabung didih diapit + termometer 0–360 °C +
       salur penghantar ke tabung uji penerima dalam bikar air berais).
     • Langkah 2: Panaskan perlahan-lahan & kumpul 4 pecahan takat didih:
         P1 (30 °C – 80 °C)  : Tidak berwarna (Petrol / Nafta)
         P2 (80 °C – 120 °C) : Kuning muda
         P3 (120 °C – 160 °C): Kuning
         P4 (160 °C – 200 °C): Perang muda (Kerosin / Diesel ringan)
     • Langkah 3: Tuang setiap pecahan ke dalam mangkuk penyejat untuk menguji
       kelikatan (kelajuan aliran) dan pembakaran (warna nyalaan & kejelagaan).
   Sifar fail .glb luaran & sifar geometri radas kaca baharu — guna semula terus
   daripada ApparatusLibrary (window.KIMIA_APPARATUS_3D).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.50, 2.95, 7.95], target: [0.40, 1.72, 0.0] },
    distill: { pos: [-0.62, 2.48, 4.55], target: [-0.62, 2.05, 0.0] },
    dish: { pos: [2.75, 1.65, 2.65], target: [2.75, 0.82, 0.0] }
  };

  const FRACTIONS = [
    {
      id: 0,
      code: "P1",
      name: "Pecahan 1",
      nameEn: "Fraction 1",
      range: "30 °C – 80 °C",
      targetTemp: 62,
      colorHex: 0xf1f5f9,
      opacity: 0.45,
      colorText: "Tidak berwarna",
      colorTextEn: "Colourless",
      example: "Petrol / Nafta",
      exampleEn: "Petrol / Naphtha",
      viscosityText: "Sangat cair (mengalir sangat pantas)",
      viscosityTextEn: "Very watery / low viscosity (flows very fast)",
      flowSpeed: 1.0,
      flameText: "Nyalaan kuning pucat/biru — sangat kurang berjelaga (mudah terbakar)",
      flameTextEn: "Pale yellow/blue flame — very little soot (highly flammable)",
      flameColor: 0x38bdf8,
      flameOuter: 0xfef08a,
      sootLevel: 0.08
    },
    {
      id: 1,
      code: "P2",
      name: "Pecahan 2",
      nameEn: "Fraction 2",
      range: "80 °C – 120 °C",
      targetTemp: 105,
      colorHex: 0xfef08a,
      opacity: 0.62,
      colorText: "Kuning muda",
      colorTextEn: "Pale yellow",
      example: "Nafta / Petrol Berat",
      exampleEn: "Naphtha / Heavy Petrol",
      viscosityText: "Cair (mengalir pantas)",
      viscosityTextEn: "Thin / low viscosity (flows fast)",
      flowSpeed: 0.72,
      flameText: "Nyalaan kuning — sedikit berjelaga",
      flameTextEn: "Yellow flame — slightly sooty",
      flameColor: 0xfde047,
      flameOuter: 0xf59e0b,
      sootLevel: 0.32
    },
    {
      id: 2,
      code: "P3",
      name: "Pecahan 3",
      nameEn: "Fraction 3",
      range: "120 °C – 160 °C",
      targetTemp: 145,
      colorHex: 0xfacc15,
      opacity: 0.74,
      colorText: "Kuning",
      colorTextEn: "Yellow",
      example: "Kerosin Ringan",
      exampleEn: "Light Kerosene",
      viscosityText: "Agak likat (mengalir perlahan)",
      viscosityTextEn: "Moderately viscous (flows slowly)",
      flowSpeed: 0.44,
      flameText: "Nyalaan kuning-jingga — berjelaga (asap hitam sederhana)",
      flameTextEn: "Yellow-orange flame — sooty (moderate black smoke)",
      flameColor: 0xf59e0b,
      flameOuter: 0xea580c,
      sootLevel: 0.65
    },
    {
      id: 3,
      code: "P4",
      name: "Pecahan 4",
      nameEn: "Fraction 4",
      range: "160 °C – 200 °C",
      targetTemp: 188,
      colorHex: 0xb45309,
      opacity: 0.84,
      colorText: "Perang muda",
      colorTextEn: "Light brown",
      example: "Kerosin / Diesel Ringan",
      exampleEn: "Kerosene / Light Diesel",
      viscosityText: "Likat (mengalir sangat perlahan)",
      viscosityTextEn: "Viscous (flows very slowly)",
      flowSpeed: 0.22,
      flameText: "Nyalaan kuning terang sangat berjelaga (banyak asap hitam!)",
      flameTextEn: "Bright yellow, very sooty flame (heavy black smoke!)",
      flameColor: 0xea580c,
      flameOuter: 0xd97706,
      sootLevel: 1.0
    }
  ];

  function injectStyles() {
    if (document.getElementById("pds3d-styles")) return;
    const s = document.createElement("style");
    s.id = "pds3d-styles";
    s.textContent = `
      .pds3d-shell { background: linear-gradient(160deg,#0b1324 0%,#141d34 55%,#0f172a 100%); border: 1px solid rgba(245,158,11,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .pds3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .pds3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(245,158,11,0.18); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .pds3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .pds3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .pds3d-cam-btn.active { background: linear-gradient(135deg,#d97706,#f59e0b); border-color: #fde68a; color: #111827; }
      .pds3d-grid { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(315px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .pds3d-grid { grid-template-columns: 1fr; } }
      .pds3d-stage { position: relative; width: 100%; height: 475px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1d3150 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .pds3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .pds3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 7px 10px; font-size: 0.71rem; pointer-events: none; max-width: 220px; }
      .pds3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.92); border: 1px solid rgba(251,191,36,0.52); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 225px; }
      .pds3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .pds3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .pds3d-steps { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 6px; }
      .pds3d-step-tag { text-align: center; font-size: 0.68rem; font-weight: 800; padding: 5px 6px; border-radius: 8px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.2); }
      .pds3d-step-tag.active { background: rgba(245,158,11,0.22); color: #fde68a; border-color: rgba(251,191,36,0.62); }
      .pds3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .pds3d-card { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .pds3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .pds3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.48; }
      .pds3d-frac-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 6px; margin-top: 8px; }
      .pds3d-btn { border: none; border-radius: 10px; padding: 9px 11px; font-weight: 800; font-size: 0.76rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 5px; transition: transform 0.12s ease; }
      .pds3d-btn:hover:not(:disabled) { transform: translateY(-1px); }
      .pds3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .pds3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .pds3d-btn-flame { background: linear-gradient(135deg,#ea580c,#f97316); color: #fff; }
      .pds3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .pds3d-btn-emerald { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .pds3d-btn-dark { background: rgba(30,41,59,0.92); color: #e2e8f0; border: 1px solid rgba(148,163,184,0.34); }
      .pds3d-btn-dark.active { border-color: #fbbf24; background: rgba(245,158,11,0.22); color: #fde68a; }
      .pds3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .pds3d-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .pds3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .pds3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .pds3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .pds3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .pds3d-obs-list { margin: 8px 0 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 0.74rem; }
      .pds3d-obs-list li { background: rgba(30,41,59,0.72); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 6px 8px; color: #e2e8f0; }
      .pds3d-summary { margin-top: 14px; background: rgba(9,15,30,0.94); border: 1px solid rgba(52,211,153,0.48); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .pds3d-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; min-width: 640px; }
      .pds3d-table th, .pds3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: left; vertical-align: top; }
      .pds3d-table th { background: rgba(30,41,59,0.95); color: #f8fafc; font-weight: 800; }
      .pds3d-swatch { display: inline-block; width: 11px; height: 11px; border-radius: 50%; margin-right: 5px; vertical-align: middle; border: 1px solid rgba(255,255,255,0.45); }
    `;
    document.head.appendChild(s);
  }

  function mountPetroleumDistillLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="pds3d-shell"><div class="pds3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      // step: 0 = sedia pasang radas, 1 = radas dipasang (sedia suling 4 pecahan), 2 = semua 4 pecahan dikutip (sedia uji di mangkuk penyejat)
      step: 0,
      tempC: 28,
      targetTempC: 28,
      activeDistillIdx: -1, // 0..3 semasa mengumpul pecahan
      distillProg: 0,
      collected: [false, false, false, false],
      selectedTestIdx: 0,
      testedVisc: [false, false, false, false],
      testedBurn: [false, false, false, false],
      viscAnimProg: 0,
      viscRunning: false,
      burningDish: false,
      holdFilterPaper: true,
      sootDeposit: 0,
      feedback: {
        kind: "info",
        title: "Langkah 1: Pasang Susunan Radas Penyulingan Berperingkat<span class=\"bi-en\">Step 1: Set Up Fractional Distillation Apparatus</span>",
        text: "Masukkan serpihan porselin dan kapas kaca yang direndam petroleum mentah ke dasar tabung didih, pasang termometer (0–360 °C) dan salur penghantar ke tabung uji penerima dalam bikar air berais.<span class=\"bi-en\">Place porcelain chips and glass wool soaked with crude petroleum into the bottom of the boiling tube, fit the thermometer (0–360 °C) and delivery tube into the receiving test tube in an ice-water bath.</span>"
      }
    };

    container.innerHTML = `
      <div class="pds3d-shell">
        <div class="pds3d-head">
          <div>
            <span class="pds3d-pill">Amali Wajib T5 Bab 2 • Simulasi 3D (SP 10.1.2 • Aktiviti Makmal 2A) <em class="bi-en-inline">Compulsory F5 Ch. 2 • 3D Simulation (LS 10.1.2 • Lab Activity 2A)</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Penyulingan Berperingkat Petroleum (4 Pecahan Takat Didih)<span class="bi-en">Fractional Distillation of Petroleum (4 Boiling Point Fractions)</span></h3>
          </div>
          <div class="pds3d-cam-bar">
            <button type="button" class="pds3d-cam-btn active" data-cam="overview">🔬 Pandangan Penuh <em class="bi-en-inline">Full View</em></button>
            <button type="button" class="pds3d-cam-btn" data-cam="distill">🌡️ Zum Penyulingan <em class="bi-en-inline">Zoom Distillation</em></button>
            <button type="button" class="pds3d-cam-btn" data-cam="dish">🔥 Zum Mangkuk Penyejat <em class="bi-en-inline">Zoom Evaporating Dish</em></button>
          </div>
        </div>

        <div class="pds3d-grid">
          <div class="pds3d-stage" id="pdsStageWrap">
            <div class="pds3d-badge-left" id="pdsBadgeLeft"></div>
            <div class="pds3d-hud">
              <div style="font-size:0.62rem;color:#fde68a;font-weight:800;" id="pdsHudK">TERMOMETER / THERMOMETER (0–360 °C)</div>
              <div id="pdsHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">28 °C (Sedia / Ready)</div>
            </div>
            <div class="pds3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Ikut urutan KSSM: Pasang Radas → Kumpul 4 Pecahan (30–200 °C) → Uji Kelikatan &amp; Pembakaran <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Follow KSSM sequence: Assemble Apparatus → Collect 4 Fractions (30–200 °C) → Test Viscosity &amp; Combustion</em></div>
          </div>

          <div class="pds3d-panel">
            <div class="pds3d-steps" id="pdsStepTags"></div>
            <div id="pdsFeedbackSlot"></div>
            <div class="pds3d-card" id="pdsActionCard"></div>
            <div class="pds3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Ulang semula penyulingan petroleum <em class="bi-en-inline">Reset petroleum distillation</em></span>
              <button type="button" id="pdsResetBtn" class="pds3d-btn pds3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="pdsSummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#pdsStageWrap");
    const badgeLeft = container.querySelector("#pdsBadgeLeft");
    const hudK = container.querySelector("#pdsHudK");
    const hudV = container.querySelector("#pdsHudV");
    const stepTags = container.querySelector("#pdsStepTags");
    const feedbackSlot = container.querySelector("#pdsFeedbackSlot");
    const actionCard = container.querySelector("#pdsActionCard");
    const summarySlot = container.querySelector("#pdsSummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1426);
    scene.fog = new THREE.FogExp2(0x0b1426, 0.019);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 475);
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
    controls.minDistance = 1.8;
    controls.maxDistance = 13.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.8, 9.2, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xfbbf24, 0.4);
    rimLight.position.set(-5.2, 4.8, -4.0);
    scene.add(rimLight);

    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Kaki Retort & Penunu Bunsen di kiri (x = -1.65)
    const retort = APP.createRetortStand();
    retort.group.scale.set(1.20, 0.47, 1.20);
    retort.group.position.set(-1.65, 0.0, 0.0);
    scene.add(retort.group);

    const burner = APP.createBunsenBurner();
    burner.group.position.set(-1.65, 0.0, 0.0);
    burner.group.scale.setScalar(0.74);
    scene.add(burner.group);

    // 2. Tabung Didih Petroleum Mentah (guna semula createInvertedTestTube tegak)
    const boilPivot = new THREE.Group();
    boilPivot.position.set(-1.65, 1.48, 0.0);
    const boilTube = APP.createInvertedTestTube("TabungDidihPetroleum");
    boilTube.group.rotation.z = Math.PI;
    boilTube.group.scale.setScalar(1.34);
    boilTube.group.position.set(0, 2.21, 0);
    boilTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    boilPivot.add(boilTube.group);

    // Kapas kaca direndam petroleum mentah gelap & likat di dasar tabung didih
    const crudeMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.72, metalness: 0.14 });
    const crudeBase = new THREE.Mesh(
      new THREE.SphereGeometry(0.185, 20, 14, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
      crudeMat
    );
    crudeBase.position.set(0, 0.22, 0);
    boilPivot.add(crudeBase);
    const woolCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.18, 0.42, 22), crudeMat);
    woolCyl.position.set(0, 0.42, 0);
    boilPivot.add(woolCyl);

    // Wap hidrokarbon naik di dalam tabung didih semasa dipanaskan
    const vaporParts = [];
    const vapGeo = new THREE.SphereGeometry(0.085, 10, 8);
    for (let i = 0; i < 10; i++) {
      const vm = new THREE.Mesh(
        vapGeo,
        new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.0, depthWrite: false })
      );
      vm.visible = false;
      vm.userData = { p: i / 10, ox: Math.sin(i * 2.1) * 0.05, oz: Math.cos(i * 1.9) * 0.05 };
      boilPivot.add(vm);
      vaporParts.push(vm);
    }
    scene.add(boilPivot);

    // 3. Termometer (0–360 °C) dipasang menembusi penyumbat tabung didih (bebuli pada zon wap atas)
    const thermometer = APP.createThermometer({ maxTemp: 360 });
    thermometer.group.position.set(-1.73, 2.90, 0.0);
    thermometer.group.scale.setScalar(0.86);
    thermometer.group.visible = false;
    scene.add(thermometer.group);

    // 4. Salur Penghantar dari mulut tabung didih (-1.58, 3.68) ke tabung uji penerima dalam bikar ais (0.35, 1.62)
    const delivery = APP.createDeliveryTube([
      new THREE.Vector3(-1.58, 3.68, 0.0),
      new THREE.Vector3(-1.52, 4.12, 0.0),
      new THREE.Vector3(-0.65, 3.92, 0.0),
      new THREE.Vector3(0.35, 2.85, 0.0),
      new THREE.Vector3(0.35, 1.62, 0.0)
    ]);
    delivery.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry") {
        c.scale.set(1.22, 1.0, 1.22);
        c.position.set(-1.65, 3.68, 0.0);
      }
    });
    delivery.group.visible = false;
    scene.add(delivery.group);

    // 5. Bikar Air Berais (Cooling Bath) di tengah (x = 0.35)
    const iceBeaker = APP.createBeaker("Ais + Air / Ice + Water", "0 °C (Penyejuk / Cooling)", 0x7dd3fc);
    iceBeaker.group.position.set(0.35, 0.0, 0.0);
    iceBeaker.group.scale.set(1.22, 1.05, 1.22);
    iceBeaker.setLiquidState(0.76, new THREE.Color(0xbae6fd), 0.42);
    scene.add(iceBeaker.group);

    // Kiub ais separa tenggelam pada permukaan air berais (y ≈ 0.585)
    const iceMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0f9ff,
      roughness: 0.15,
      transparent: true,
      opacity: 0.78
    });
    const iceOffsets = [
      [-0.28, 0.57, 0.22],
      [0.32, 0.59, -0.18],
      [-0.22, 0.56, -0.26],
      [0.25, 0.58, 0.25]
    ];
    iceOffsets.forEach(([ix, iy, iz], idx) => {
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.18), iceMat);
      cube.position.set(0.35 + ix, iy, iz);
      cube.rotation.set(0.2 * idx, 0.5 * idx, 0.15);
      scene.add(cube);
    });

    // Titisan hasil sulingan jatuh daripada hujung salur penghantar ke dalam tabung penerima
    const distillDrop = APP.createDropletMesh(0xfef08a, 0.032);
    scene.add(distillDrop);

    // 6. 4 Tabung Uji Penerima (guna semula createInvertedTestTube tegak) + Rak Penyimpanan Belakang
    const rackGroup = new THREE.Group();
    rackGroup.position.set(0.45, 0.0, -1.65);
    const rackMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.25 });
    const rBase = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.08, 0.65), rackMat);
    rBase.position.y = 0.04;
    rackGroup.add(rBase);
    [-1.12, 1.12].forEach((px) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 12), rackMat);
      p.position.set(px, 0.46, 0);
      rackGroup.add(p);
    });
    const rBar = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.06, 0.36), rackMat);
    rBar.position.set(0, 0.86, 0);
    rackGroup.add(rBar);
    scene.add(rackGroup);

    const receiverTubes = [];
    const BATH_POS = new THREE.Vector3(0.35, 0.18, 0.0);
    FRACTIONS.forEach((frac, idx) => {
      const slotPos = new THREE.Vector3(-0.35 + idx * 0.56, 0.08, -1.65);
      const pivot = new THREE.Group();
      pivot.position.copy(slotPos);

      const tt = APP.createInvertedTestTube(`Pecahan_${idx + 1}`);
      tt.group.rotation.z = Math.PI;
      tt.group.scale.setScalar(1.06);
      tt.group.position.set(0, 1.75, 0);
      tt.group.traverse((c) => {
        if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
          c.visible = false;
        }
      });
      pivot.add(tt.group);

      const liqMat = new THREE.MeshPhysicalMaterial({
        color: frac.colorHex,
        roughness: 0.14,
        transparent: true,
        opacity: frac.opacity,
        depthWrite: false
      });
      const liqCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.136, 0.72, 20), liqMat);
      liqCyl.position.set(0, 0.50, 0);
      liqCyl.visible = false;
      liqCyl.renderOrder = 3;
      pivot.add(liqCyl);

      const liqBot = new THREE.Mesh(
        new THREE.SphereGeometry(0.136, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
        liqMat
      );
      liqBot.position.set(0, 0.15, 0);
      liqBot.visible = false;
      liqBot.renderOrder = 3;
      pivot.add(liqBot);

      function setFill(level01) {
        const f = Math.max(0, Math.min(1, level01));
        const vis = f > 0.02;
        liqCyl.visible = vis;
        liqBot.visible = vis;
        if (vis) {
          const h = Math.max(0.05, f * 0.72);
          liqCyl.scale.set(1, h / 0.72, 1);
          liqCyl.position.y = 0.15 + h / 2;
        }
      }

      scene.add(pivot);
      receiverTubes.push({
        pivot,
        slotPos,
        startPos: slotPos.clone(),
        targetPos: slotPos.clone(),
        moveT: 1,
        setFill,
        frac
      });
    });

    function setReceiverTubeTarget(rt, destPos) {
      if (rt.targetPos.distanceToSquared(destPos) < 0.0004) return;
      rt.startPos.copy(rt.pivot.position);
      rt.targetPos.copy(destPos);
      rt.moveT = 0;
    }

    // 7. Stesen Ujian Mangkuk Penyejat di sebelah kanan (x = 2.75)
    const dishPivot = new THREE.Group();
    dishPivot.position.set(2.75, 0.0, 0.0);
    const dish = APP.createEvaporatingDish();
    dishPivot.add(dish.group);

    // Kapas putih kecil di dalam mangkuk penyejat (SP 10.1.2 Langkah 5 — menyerap pecahan untuk ujian pembakaran)
    const cottonGroup = new THREE.Group();
    const cottonMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.96, metalness: 0.0 });
    [
      [0.0, 0.15, 0.0, 0.13],
      [-0.11, 0.14, 0.06, 0.095],
      [0.10, 0.14, -0.05, 0.095],
      [0.05, 0.17, 0.09, 0.085],
      [-0.07, 0.16, -0.08, 0.085]
    ].forEach(([cx, cy, cz, cr]) => {
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(cr, 12, 10), cottonMat);
      tuft.scale.set(1.15, 0.72, 1.1);
      tuft.position.set(cx, cy, cz);
      cottonGroup.add(tuft);
    });
    dishPivot.add(cottonGroup);

    // Kertas turas putih interaktif dipegang di atas nyalaan untuk menguji kejelagaan (semakin gelap P1 -> P4)
    const sootPaperCanvas = document.createElement("canvas");
    sootPaperCanvas.width = 256;
    sootPaperCanvas.height = 160;
    const sootPaperCtx = sootPaperCanvas.getContext("2d");
    const sootPaperTex = new THREE.CanvasTexture(sootPaperCanvas);
    if ("colorSpace" in sootPaperTex && THREE.SRGBColorSpace) sootPaperTex["colorSpace"] = THREE.SRGBColorSpace;

    function paintSootPaper(sootAmount01, fracCode) {
      sootPaperCtx.fillStyle = "#f8fafc";
      sootPaperCtx.fillRect(0, 0, 256, 160);
      sootPaperCtx.strokeStyle = "#cbd5e1";
      sootPaperCtx.lineWidth = 4;
      sootPaperCtx.strokeRect(4, 4, 248, 152);
      if (sootAmount01 > 0.01) {
        const rad = 24 + sootAmount01 * 56;
        const grad = sootPaperCtx.createRadialGradient(128, 86, 4, 128, 86, rad);
        const alphaCore = Math.min(0.96, sootAmount01 * 1.05);
        const alphaMid = Math.min(0.75, sootAmount01 * 0.68);
        grad.addColorStop(0, `rgba(9, 9, 11, ${alphaCore})`);
        grad.addColorStop(0.55, `rgba(24, 24, 27, ${alphaMid})`);
        grad.addColorStop(1, "rgba(24, 24, 27, 0)");
        sootPaperCtx.fillStyle = grad;
        sootPaperCtx.beginPath();
        sootPaperCtx.arc(128, 86, rad, 0, Math.PI * 2);
        sootPaperCtx.fill();
      }
      sootPaperCtx.fillStyle = "#475569";
      sootPaperCtx.font = "700 13px 'JetBrains Mono', monospace";
      sootPaperCtx.textAlign = "center";
      sootPaperCtx.fillText(`Kertas Turas / Filter Paper (${fracCode || "Bersih/Clean"})`, 128, 26);
      sootPaperTex.needsUpdate = true;
    }
    paintSootPaper(0, "Bersih/Clean");

    const filterCardGroup = new THREE.Group();
    filterCardGroup.position.set(0.0, 1.36, 0.04);
    const filterCardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.018, 0.48),
      [
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ map: sootPaperTex, roughness: 0.88 }),
        new THREE.MeshStandardMaterial({ map: sootPaperTex, roughness: 0.88 }),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 })
      ]
    );
    filterCardMesh.rotation.x = 0.42;
    filterCardGroup.add(filterCardMesh);
    const tongsMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.32, metalness: 0.82 });
    const tongsBar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.56, 10), tongsMat);
    tongsBar.rotation.z = Math.PI / 2;
    tongsBar.position.set(0.58, 0.0, 0.0);
    filterCardGroup.add(tongsBar);
    filterCardGroup.visible = false;
    dishPivot.add(filterCardGroup);

    // Cecair pecahan petroleum di dalam mangkuk penyejat
    const dishLiqMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9,
      roughness: 0.14,
      transparent: true,
      opacity: 0.65,
      depthWrite: false
    });
    const dishLiqDisc = new THREE.Mesh(new THREE.CircleGeometry(0.56, 32), dishLiqMat);
    dishLiqDisc.rotation.x = -Math.PI / 2;
    dishLiqDisc.position.y = 0.24;
    dishLiqDisc.visible = false;
    dishLiqDisc.renderOrder = 4;
    dishPivot.add(dishLiqDisc);

    // Titisan penunjuk kelikatan / aliran semasa ujian kelikatan (mengalir condong pada permukaan mangkuk)
    const flowBead = new THREE.Mesh(
      new THREE.SphereGeometry(0.062, 14, 12),
      new THREE.MeshPhysicalMaterial({ color: 0xfef08a, roughness: 0.15, transparent: true, opacity: 0.9 })
    );
    flowBead.visible = false;
    dishPivot.add(flowBead);

    // Nyalaan pembakaran di atas mangkuk penyejat + zarah asap jelaga hitam!
    const dishFlameGroup = new THREE.Group();
    dishFlameGroup.position.set(0, 0.26, 0);
    dishFlameGroup.visible = false;

    const dOuterGeo = new THREE.ConeGeometry(0.32, 0.92, 22, 1, true);
    dOuterGeo.translate(0, 0.46, 0);
    const dOuterMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const dOuterFlame = new THREE.Mesh(dOuterGeo, dOuterMat);
    dishFlameGroup.add(dOuterFlame);

    const dInnerGeo = new THREE.ConeGeometry(0.18, 0.52, 18, 1, true);
    dInnerGeo.translate(0, 0.26, 0);
    const dInnerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const dInnerFlame = new THREE.Mesh(dInnerGeo, dInnerMat);
    dishFlameGroup.add(dInnerFlame);

    const dishFlameLight = new THREE.PointLight(0xf97316, 1.8, 5.0);
    dishFlameLight.position.set(0, 0.45, 0);
    dishFlameGroup.add(dishFlameLight);
    dishPivot.add(dishFlameGroup);

    // Zarah asap hitam (jelaga / soot) yang meningkat drastik daripada P1 -> P4
    const sootParticles = [];
    const sootGeo = new THREE.SphereGeometry(0.11, 10, 8);
    for (let i = 0; i < 18; i++) {
      const sm = new THREE.Mesh(
        sootGeo,
        new THREE.MeshBasicMaterial({ color: 0x09090b, transparent: true, opacity: 0.0, depthWrite: false })
      );
      sm.visible = false;
      sm.userData = { p: i / 18, ox: Math.sin(i * 2.3) * 0.16, oz: Math.cos(i * 1.7) * 0.16 };
      dishPivot.add(sm);
      sootParticles.push(sm);
    }
    scene.add(dishPivot);

    // Papan label 3D 512px berkontras tinggi bagi setiap stesen utama
    const lblBoil = APP.createLabelSign("Tabung Didih / Boiling Tube", "Petroleum + Porselin / Porcelain", {
      width: 1.36,
      height: 0.42,
      borderColor: "#38bdf8"
    });
    lblBoil.mesh.position.set(-2.72, 3.65, 0.0);
    scene.add(lblBoil.mesh);

    const lblBurner = APP.createLabelSign("Penunu Bunsen / Burner", "Panaskan Perlahan / Heat Gently", {
      width: 1.06,
      height: 0.34,
      borderColor: "#fb923c"
    });
    lblBurner.mesh.position.set(-1.65, 0.19, 0.92);
    lblBurner.mesh.rotation.x = -0.35;
    scene.add(lblBurner.mesh);

    const lblIce = APP.createLabelSign("Kukus Ais / Ice Bath (0 °C)", "Kondensasi Wap / Condensation", {
      width: 1.24,
      height: 0.38,
      borderColor: "#7dd3fc"
    });
    lblIce.mesh.position.set(0.35, 0.20, 0.98);
    lblIce.mesh.rotation.x = -0.35;
    scene.add(lblIce.mesh);

    const lblRack = APP.createLabelSign("Rak 4 Pecahan / 4 Fractions", "P1 • P2 • P3 • P4", {
      width: 1.38,
      height: 0.38,
      borderColor: "#a78bfa"
    });
    lblRack.mesh.position.set(0.45, 2.24, -1.65);
    scene.add(lblRack.mesh);

    const lblDish = APP.createLabelSign("Mangkuk Penyejat / Evap. Dish", "Kapas & Kertas Turas / Cotton & Paper", {
      width: 1.36,
      height: 0.42,
      borderColor: "#f59e0b"
    });
    lblDish.mesh.position.set(2.75, 2.26, -0.85);
    scene.add(lblDish.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.74, side: "right" });
    receiverTubes.forEach((rt) => {
      autoHand.register(rt.pivot, {
        offset: [0.16, 1.35, 0.04],
        rot: [0.10, 0.15, -0.06],
        pose: "pinch",
        scale: 0.82,
        priority: 4,
        activeFn: () => rt.moveT < 0.98
      });
    });
    autoHand.register(filterCardGroup, {
      offset: [0.78, 0.0, 0.0],
      rot: [0.12, 0.14, -0.06],
      pose: "pinch",
      scale: 0.80,
      priority: 5,
      activeFn: () => state.burningDish && state.holdFilterPaper
    });
    autoHand.register(dishPivot, {
      offset: [0.62, 0.22, 0.06],
      rot: [0.10, 0.15, 0.08],
      pose: "grip",
      scale: 0.86,
      priority: 4,
      activeFn: () => state.viscRunning
    });
    autoHand.register(burner.group, {
      offset: [0.22, 0.36, 0.16],
      rot: [0.12, 0.18, -0.10],
      pose: "press",
      scale: 0.84,
      priority: 2
    });

    // ======================== CAMERA LERP ========================
    let camLerp = null;
    function setCameraPreset(name) {
      const p = CAM_PRESETS[name];
      if (!p) return;
      camLerp = { pos: new THREE.Vector3(...p.pos), target: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".pds3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === name);
      });
    }
    container.querySelectorAll(".pds3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE HANDLERS ========================
    function resetAll() {
      state.step = 0;
      state.tempC = 28;
      state.targetTempC = 28;
      state.activeDistillIdx = -1;
      state.distillProg = 0;
      state.collected = [false, false, false, false];
      state.selectedTestIdx = 0;
      state.testedVisc = [false, false, false, false];
      state.testedBurn = [false, false, false, false];
      state.viscAnimProg = 0;
      state.viscRunning = false;
      state.burningDish = false;
      state.holdFilterPaper = true;
      state.sootDeposit = 0;
      state.feedback = {
        kind: "info",
        title: "Langkah 1: Pasang Susunan Radas Penyulingan Berperingkat<span class=\"bi-en\">Step 1: Set Up Fractional Distillation Apparatus</span>",
        text: "Masukkan serpihan porselin dan kapas kaca berpetroleum mentah ke dasar tabung didih, apit tegak, pasang termometer (0–360 °C) dan salur penghantar ke tabung uji penerima dalam bikar air berais.<span class=\"bi-en\">Place porcelain chips and glass wool soaked with crude petroleum into the bottom of the boiling tube, clamp upright, fit the thermometer (0–360 °C) and delivery tube into the receiving test tube in an ice-water bath.</span>"
      };

      burner.setLit(false);
      thermometer.group.visible = false;
      thermometer.setTemperature(28);
      delivery.group.visible = false;
      distillDrop.visible = false;
      vaporParts.forEach((v) => { v.visible = false; });

      receiverTubes.forEach((rt) => {
        rt.startPos.copy(rt.slotPos);
        rt.targetPos.copy(rt.slotPos);
        rt.pivot.position.copy(rt.slotPos);
        rt.moveT = 1;
        rt.setFill(0);
      });

      dishLiqDisc.visible = false;
      cottonMat.color.setHex(0xf8fafc);
      filterCardGroup.visible = false;
      paintSootPaper(0, "Bersih/Clean");
      flowBead.visible = false;
      dishFlameGroup.visible = false;
      sootParticles.forEach((s) => { s.visible = false; });
      dishPivot.rotation.set(0, 0, 0);

      setCameraPreset("overview");
      renderUI();
    }

    function handleStep1Assemble() {
      state.step = 1;
      thermometer.group.visible = true;
      delivery.group.visible = true;
      setReceiverTubeTarget(receiverTubes[0], BATH_POS);
      autoHand.pulse(thermometer.group, 1.05, {
        offset: [0.06, 0.95, 0.04],
        rot: [0.08, 0.16, -0.08],
        pose: "pinch",
        scale: 0.82
      });
      state.feedback = {
        kind: "success",
        title: "Radas Penyulingan Berperingkat Siap Dipasang!<span class=\"bi-en\">Fractional Distillation Apparatus Assembled!</span>",
        text: "Serpihan porselin mencegah pemanasan tak sekata; tabung uji penerima 1 berada di dalam bikar air berais untuk mengkondensasikan wap petroleum. Klik 'Kumpul Pecahan 1 (30 °C – 80 °C)' untuk mula memanaskan!<span class=\"bi-en\">Porcelain chips prevent bumping/uneven boiling; receiving test tube 1 is in the ice-water bath to condense petroleum vapour. Click 'P1: 30 °C – 80 °C' to start heating!</span>"
      };
      setCameraPreset("distill");
      renderUI();
    }

    function handleCollectFraction(idx) {
      if (state.activeDistillIdx !== -1) return;
      state.activeDistillIdx = idx;
      state.distillProg = 0;
      const frac = FRACTIONS[idx];
      state.targetTempC = frac.targetTemp;
      burner.setLit(true);
      distillDrop.material.color.setHex(frac.colorHex);
      autoHand.pulse(burner.group, 0.95);

      // Pindahkan tabung penerima aktif ke dalam bikar air berais & kembalikan yang lain ke rak
      receiverTubes.forEach((rt, i) => {
        setReceiverTubeTarget(rt, i === idx ? BATH_POS : rt.slotPos);
      });

      state.feedback = {
        kind: "info",
        title: `Menyuling ${frac.name} (${frac.range})...<span class="bi-en">Distilling ${frac.nameEn} (${frac.range})...</span>`,
        text: `Penunu Bunsen memanaskan petroleum mentah ke julat ${frac.range}. Wap hidrokarbon dikondensasikan oleh air berais menjadi hasil sulingan berwarna ${frac.colorText.toLowerCase()}.<span class="bi-en">The Bunsen burner heats crude petroleum to the ${frac.range} range. Hydrocarbon vapour is condensed by the ice water into a ${frac.colorTextEn.toLowerCase()} distillate.</span>`
      };
      setCameraPreset("distill");
      renderUI();
    }

    function handleSelectTestFraction(idx, preserveFeedback = false) {
      state.selectedTestIdx = idx;
      state.burningDish = false;
      state.viscRunning = false;
      state.sootDeposit = 0;
      dishFlameGroup.visible = false;
      filterCardGroup.visible = false;
      paintSootPaper(0, FRACTIONS[idx].code);
      sootParticles.forEach((s) => { s.visible = false; });
      flowBead.visible = false;
      dishPivot.rotation.z = 0;

      const frac = FRACTIONS[idx];
      dishLiqDisc.visible = true;
      dishLiqMat.color.setHex(frac.colorHex);
      dishLiqMat.opacity = frac.opacity + 0.12;
      cottonMat.color.setHex(0xf8fafc).lerp(new THREE.Color(frac.colorHex), 0.35);
      if (!preserveFeedback) {
        state.feedback = {
          kind: "info",
          title: `${frac.name} (${frac.range}) Dituang ke Mangkuk Penyejat<span class="bi-en">${frac.nameEn} (${frac.range}) Poured into Evaporating Dish</span>`,
          text: `Warna: ${frac.colorText} (${frac.example}). Pecahan diserap oleh kapas di dalam mangkuk penyejat — uji kelikatan dan pembakaran (kejelagaan pada kertas turas)!<span class="bi-en">Colour: ${frac.colorTextEn} (${frac.exampleEn}). The fraction is absorbed by cotton wool in the evaporating dish — test its viscosity and combustion (sootiness on filter paper)!</span>`
        };
      }
      setCameraPreset("dish");
      renderUI();
    }

    function handleTestViscosity() {
      const idx = state.selectedTestIdx;
      const frac = FRACTIONS[idx];
      state.burningDish = false;
      dishFlameGroup.visible = false;
      filterCardGroup.visible = false;
      sootParticles.forEach((s) => { s.visible = false; });

      dishLiqDisc.visible = true;
      dishLiqMat.color.setHex(frac.colorHex);
      state.viscRunning = true;
      state.viscAnimProg = 0;
      flowBead.material.color.setHex(frac.colorHex);
      flowBead.visible = true;
      state.testedVisc[idx] = true;
      autoHand.pulse(dishPivot, 1.0);

      state.feedback = {
        kind: "success",
        title: `Ujian Kelikatan ${frac.name} (${frac.range})<span class="bi-en">Viscosity Test: ${frac.nameEn} (${frac.range})</span>`,
        text: `Pemerhatian: ${frac.viscosityText}. (Semakin tinggi takat didih, molekul hidrokarbon semakin panjang dan daya tarikan antara molekul semakin kuat → semakin likat!)<span class="bi-en">Observation: ${frac.viscosityTextEn}. (The higher the boiling point, the longer the hydrocarbon molecules and the stronger the intermolecular forces → more viscous!)</span>`
      };
      setCameraPreset("dish");
      renderUI();
    }

    function handleTestCombustion() {
      const idx = state.selectedTestIdx;
      const frac = FRACTIONS[idx];
      state.viscRunning = false;
      flowBead.visible = false;
      dishPivot.rotation.z = 0;

      dishLiqDisc.visible = true;
      dishLiqMat.color.setHex(frac.colorHex);
      state.burningDish = true;
      state.sootDeposit = 0;
      dishFlameGroup.visible = true;
      filterCardGroup.visible = state.holdFilterPaper;
      paintSootPaper(0, frac.code);
      dInnerMat.color.setHex(frac.flameColor);
      dOuterMat.color.setHex(frac.flameOuter);
      state.testedBurn[idx] = true;
      autoHand.pulse(state.holdFilterPaper ? filterCardGroup : dishPivot, 1.0);

      state.feedback = {
        kind: "success",
        title: `Ujian Pembakaran ${frac.name} (${frac.range})<span class="bi-en">Combustion Test: ${frac.nameEn} (${frac.range})</span>`,
        text: `Pemerhatian pada kapas & kertas turas: ${frac.flameText}. (Semakin tinggi takat didih, peratus karbon per molekul semakin tinggi → tompok jelaga hitam pada kertas turas semakin pekat!)<span class="bi-en">Observation on cotton & filter paper: ${frac.flameTextEn}. (The higher the boiling point, the higher the percentage of carbon per molecule → darker black soot deposit on the filter paper!)</span>`
      };
      setCameraPreset("dish");
      renderUI();
    }

    function handleToggleFilterPaper() {
      state.holdFilterPaper = !state.holdFilterPaper;
      filterCardGroup.visible = state.burningDish && state.holdFilterPaper;
      if (state.holdFilterPaper && state.burningDish) {
        state.sootDeposit = 0;
        paintSootPaper(0, FRACTIONS[state.selectedTestIdx].code);
      }
      renderUI();
    }

    // ======================== UI RENDERING ========================
    function renderUI() {
      const allCollected = state.collected.every(Boolean);
      const anyTested = state.testedVisc.some(Boolean) || state.testedBurn.some(Boolean);
      const testedCount = FRACTIONS.filter((_, i) => state.testedVisc[i] || state.testedBurn[i]).length;

      const stepsMeta = [
        { num: 1, label: "1. Pasang Radas <em class=\"bi-en-inline\">Assemble</em>" },
        { num: 2, label: "2. 4 Pecahan <em class=\"bi-en-inline\">4 Fractions</em>" },
        { num: 3, label: "3. Uji Sifat <em class=\"bi-en-inline\">Test Props</em>" }
      ];
      stepTags.innerHTML = stepsMeta
        .map((st) => {
          let cls = "";
          if (st.num === 1 && state.step >= 1) cls = "done";
          else if (st.num === 2 && allCollected) cls = "done";
          else if (st.num === 3 && testedCount >= 4) cls = "done";
          else if (
            (st.num === 1 && state.step === 0) ||
            (st.num === 2 && state.step === 1 && !allCollected) ||
            (st.num === 3 && allCollected)
          ) cls = "active";
          return `<div class="pds3d-step-tag ${cls}">${st.label}</div>`;
        })
        .join("");

      feedbackSlot.innerHTML = `
        <div class="pds3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong><br/>${state.feedback.text}
        </div>
      `;

      const collectedCount = state.collected.filter(Boolean).length;
      badgeLeft.innerHTML = `
        <div style="font-weight:800;color:#fde68a;">Aktiviti Makmal 2A (SP 10.1.2) <em class="bi-en-inline">Lab 2A (LS 10.1.2)</em></div>
        <div style="color:#cbd5e1;margin-top:2px;">Pecahan Dikutip <em class="bi-en-inline">Collected</em>: <strong>${collectedCount} / 4</strong></div>
        <div style="color:#cbd5e1;">Pecahan Diuji <em class="bi-en-inline">Tested</em>: <strong>${testedCount} / 4</strong></div>
      `;

      if (state.step === 0) {
        actionCard.innerHTML = `
          <h4>Langkah 1: Pasang Radas Penyulingan Berperingkat<span class="bi-en">Step 1: Set Up Fractional Distillation Apparatus</span></h4>
          <p>Masukkan <strong>serpihan porselin</strong> &amp; kapas kaca berpetroleum mentah ke dalam tabung didih, pasang termometer (<code>0–360 °C</code>) dan salur penghantar, serta letakkan tabung penerima pertama dalam bikar air berais.<span class="bi-en">Place <strong>porcelain chips</strong> &amp; glass wool soaked with crude petroleum into the boiling tube, fit the thermometer (<code>0–360 °C</code>) and delivery tube, and place the first receiving tube in an ice-water bath.</span></p>
          <div class="pds3d-btn-stack">
            <button type="button" id="pdsBtn1" class="pds3d-btn pds3d-btn-blue"><span>🔧 Pasang Termometer, Salur &amp; Tabung Penerima <em class="bi-en-inline">Fit Thermometer, Delivery Tube &amp; Receiver</em></span></button>
          </div>
        `;
        actionCard.querySelector("#pdsBtn1").addEventListener("click", handleStep1Assemble);
      } else if (!allCollected) {
        const nextIdx = state.collected.findIndex((c) => !c);
        const fracBtns = FRACTIONS.map((f, i) => {
          const done = state.collected[i];
          const isNext = i === nextIdx;
          const isRunning = state.activeDistillIdx === i;
          return `
            <button type="button" class="pds3d-btn ${done ? "pds3d-btn-emerald" : isNext ? "pds3d-btn-flame" : "pds3d-btn-dark"}"
              data-collect="${i}" ${(!isNext && !done) || state.activeDistillIdx !== -1 || done ? "disabled" : ""}>
              ${done ? "✅" : isRunning ? "🔥" : "🧪"} ${f.code}: ${f.range}
            </button>
          `;
        }).join("");

        actionCard.innerHTML = `
          <h4>Langkah 2: Panaskan &amp; Kumpul 4 Pecahan Takat Didih<span class="bi-en">Step 2: Heat &amp; Collect 4 Boiling Point Fractions</span></h4>
          <p>Panaskan petroleum secara berperingkat dan tukar tabung uji penerima bagi setiap julat takat didih (<strong>${collectedCount}/4 selesai</strong>):<span class="bi-en">Heat petroleum fractionally and switch the receiving test tube for each boiling point range (<strong>${collectedCount}/4 complete</strong>):</span></p>
          <div class="pds3d-frac-grid">${fracBtns}</div>
          <ul class="pds3d-obs-list">
            ${FRACTIONS.map((f, i) => state.collected[i]
              ? `<li><span class="pds3d-swatch" style="background:#${f.colorHex.toString(16).padStart(6, "0")};"></span><strong>${f.name} (${f.range}) <em class="bi-en-inline">${f.nameEn}</em>:</strong> ${f.colorText} (${f.example})<span class="bi-en">${f.colorTextEn} (${f.exampleEn})</span></li>`
              : ""
            ).join("")}
          </ul>
        `;
        actionCard.querySelectorAll("[data-collect]").forEach((btn) => {
          btn.addEventListener("click", () => handleCollectFraction(Number(btn.dataset.collect)));
        });
      } else {
        const curF = FRACTIONS[state.selectedTestIdx];
        const selectBtns = FRACTIONS.map((f, i) => {
          const tested = state.testedVisc[i] && state.testedBurn[i];
          return `
            <button type="button" class="pds3d-btn pds3d-btn-dark ${i === state.selectedTestIdx ? "active" : ""}" data-sel="${i}">
              ${tested ? "✅" : "🧪"} ${f.code} (${f.range})
            </button>
          `;
        }).join("");

        actionCard.innerHTML = `
          <h4>Langkah 3: Uji Kelikatan &amp; Pembakaran pada Mangkuk Penyejat<span class="bi-en">Step 3: Test Viscosity &amp; Combustion in Evaporating Dish</span></h4>
          <p>Pilih pecahan untuk dituang ke atas <strong>kapas</strong> dalam mangkuk penyejat dan bandingkan kelikatan serta kejelagaan nyalaan menggunakan <strong>kertas turas putih</strong>:<span class="bi-en">Select a fraction to pour onto <strong>cotton wool</strong> in the evaporating dish and compare viscosity and sootiness of flame using <strong>white filter paper</strong>:</span></p>
          <div class="pds3d-frac-grid">${selectBtns}</div>
          <div class="pds3d-btn-stack">
            <button type="button" id="pdsTestVisc" class="pds3d-btn pds3d-btn-blue"><span>💧 Uji Kelikatan / Kelajuan Aliran (${curF.code}) <em class="bi-en-inline">Test Viscosity / Flow Rate</em></span></button>
            <button type="button" id="pdsTestBurn" class="pds3d-btn pds3d-btn-flame"><span>🔥 Nyalakan Kapas &amp; Uji Kejelagaan Kertas Turas (${curF.code}) <em class="bi-en-inline">Ignite Cotton &amp; Test Sootiness</em></span></button>
            <button type="button" id="pdsTogglePaper" class="pds3d-btn pds3d-btn-dark ${state.holdFilterPaper ? "active" : ""}">
              <span>${state.holdFilterPaper ? "📄 Kertas Turas Dipegang di Atas Nyalaan (Klik untuk Alih) <em class=\"bi-en-inline\">Filter Paper Held Over Flame (Click to Remove)</em>" : "📄 Pegang Kertas Turas Putih di Atas Nyalaan <em class=\"bi-en-inline\">Hold White Filter Paper Over Flame</em>"}</span>
            </button>
          </div>
          <ul class="pds3d-obs-list">
            <li><strong>Pecahan Dipilih <em class="bi-en-inline">Selected Fraction</em>:</strong> ${curF.name} (${curF.range}) — ${curF.colorText} <em class="bi-en-inline">${curF.colorTextEn}</em></li>
            ${state.testedVisc[state.selectedTestIdx] ? `<li><strong>Kelikatan <em class="bi-en-inline">Viscosity</em>:</strong> ${curF.viscosityText}<span class="bi-en">${curF.viscosityTextEn}</span></li>` : ""}
            ${state.testedBurn[state.selectedTestIdx] ? `<li><strong>Pembakaran &amp; Kertas Turas <em class="bi-en-inline">Combustion &amp; Filter Paper</em>:</strong> ${curF.flameText}<span class="bi-en">${curF.flameTextEn}</span></li>` : ""}
          </ul>
        `;
        actionCard.querySelectorAll("[data-sel]").forEach((btn) => {
          btn.addEventListener("click", () => handleSelectTestFraction(Number(btn.dataset.sel)));
        });
        actionCard.querySelector("#pdsTestVisc").addEventListener("click", handleTestViscosity);
        actionCard.querySelector("#pdsTestBurn").addEventListener("click", handleTestCombustion);
        actionCard.querySelector("#pdsTogglePaper").addEventListener("click", handleToggleFilterPaper);
      }

      if (allCollected && anyTested) {
        const rows = FRACTIONS.map((f) => `
          <tr>
            <td><strong>${f.name}</strong> <em class="bi-en-inline">${f.nameEn}</em><br/><span style="color:#94a3b8;font-size:0.68rem;">${f.example} / ${f.exampleEn}</span></td>
            <td><code>${f.range}</code></td>
            <td><span class="pds3d-swatch" style="background:#${f.colorHex.toString(16).padStart(6, "0")};"></span>${f.colorText}<span class="bi-en">${f.colorTextEn}</span></td>
            <td>${f.viscosityText}<span class="bi-en">${f.viscosityTextEn}</span></td>
            <td>${f.flameText}<span class="bi-en">${f.flameTextEn}</span></td>
          </tr>
        `).join("");

        summarySlot.innerHTML = `
          <div class="pds3d-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Jadual Trend Sifat Pecahan Petroleum (SP 10.1.2 • Aktiviti Makmal 2A)<span class="bi-en">Trend Table of Properties of Petroleum Fractions (LS 10.1.2 • Lab Activity 2A)</span></strong>
            <table class="pds3d-table">
              <thead>
                <tr>
                  <th>Pecahan<span class="bi-en">Fraction</span></th>
                  <th>Julat Takat Didih<span class="bi-en">Boiling Point Range</span></th>
                  <th>Warna Hasil Sulingan<span class="bi-en">Colour of Distillate</span></th>
                  <th>Kelikatan / Kelajuan Aliran<span class="bi-en">Viscosity / Flow Rate</span></th>
                  <th>Kejelagaan Nyalaan &amp; Pembakaran<span class="bi-en">Sootiness of Flame &amp; Combustion</span></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
            <div class="pds3d-alert info" style="margin-top:10px;">
              <strong>📈 Kesimpulan Trend KSSM: <em class="bi-en-inline">KSSM Trend Conclusion</em></strong><br/>
              <strong>Semakin tinggi takat didih pecahan petroleum</strong> (dari Pecahan 1 ke Pecahan 4):<br/>
              1. <strong>Warna</strong> hasil sulingan semakin <strong>gelap</strong> (tidak berwarna → kuning muda → kuning → perang muda).<br/>
              2. <strong>Kelikatan</strong> semakin <strong>tinggi</strong> (aliran semakin perlahan kerana rantai molekul hidrokarbon semakin panjang).<br/>
              3. <strong>Nyalaan</strong> semakin <strong>berjelaga</strong> (banyak asap hitam kerana peratus jisim karbon per molekul semakin tinggi).
              <span class="bi-en"><strong>The higher the boiling point of the petroleum fraction</strong> (from Fraction 1 to Fraction 4):<br/>
              1. The <strong>colour</strong> of the distillate becomes <strong>darker</strong> (colourless → pale yellow → yellow → light brown).<br/>
              2. The <strong>viscosity</strong> increases (flows more slowly because the hydrocarbon molecular chain becomes longer).<br/>
              3. The <strong>flame</strong> becomes <strong>sootier</strong> (more black smoke because the percentage of carbon by mass per molecule increases).</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#pdsResetBtn").addEventListener("click", resetAll);

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      burner.updateFlame(elapsed);

      // Pergerakan lancar 4 tabung uji penerima (dengan lengkok angkatan menegak supaya bebas daripada dinding bikar ais)
      receiverTubes.forEach((rt) => {
        if (rt.moveT < 1) {
          rt.moveT = Math.min(1, rt.moveT + dt * 1.45);
          const t = rt.moveT;
          rt.pivot.position.lerpVectors(rt.startPos, rt.targetPos, t);
          rt.pivot.position.y += Math.sin(t * Math.PI) * 1.6;
          if (rt.moveT >= 1) rt.pivot.position.copy(rt.targetPos);
        }
      });

      // Kemajuan penyulingan pecahan aktif
      if (state.activeDistillIdx !== -1) {
        const idx = state.activeDistillIdx;
        state.distillProg = Math.min(1, state.distillProg + dt * 0.34);
        state.tempC += (state.targetTempC - state.tempC) * Math.min(1, dt * 2.8);
        thermometer.setTemperature(state.tempC);

        // Wap hidrokarbon naik di dalam tabung didih
        vaporParts.forEach((v) => {
          v.visible = true;
          v.userData.p = (v.userData.p + dt * 0.55) % 1;
          const p = v.userData.p;
          v.position.set(v.userData.ox, 0.52 + p * 1.45, v.userData.oz);
          v.material.opacity = Math.sin(p * Math.PI) * 0.32;
        });

        // Titisan hasil sulingan jatuh dari salur penghantar ke tabung penerima aktif
        const dripping = state.distillProg > 0.2;
        distillDrop.visible = dripping;
        if (dripping) {
          const dp = (elapsed * 1.85) % 1;
          distillDrop.position.set(0.35, 1.56 - dp * 0.92, 0.0);
          receiverTubes[idx].setFill(Math.min(1, (state.distillProg - 0.2) / 0.8));
        }

        if (state.distillProg >= 1) {
          const frac = FRACTIONS[idx];
          state.collected[idx] = true;
          state.activeDistillIdx = -1;
          distillDrop.visible = false;
          vaporParts.forEach((v) => { v.visible = false; });

          if (state.collected.every(Boolean)) {
            burner.setLit(false);
            state.step = 2;
            receiverTubes.forEach((rt) => setReceiverTubeTarget(rt, rt.slotPos));
            state.feedback = {
              kind: "success",
              title: "Kesemua 4 Pecahan Petroleum Berjaya Disuling!<span class=\"bi-en\">All 4 Petroleum Fractions Successfully Distilled!</span>",
              text: "Lihat gradasi warna dari P1 (tidak berwarna) hingga P4 (perang muda). Sekarang pilih pecahan untuk dituang ke mangkuk penyejat dan uji kelikatan serta pembakaran!<span class=\"bi-en\">Observe the colour gradation from P1 (colourless) to P4 (light brown). Now select a fraction to pour into the evaporating dish and test its viscosity and combustion!</span>"
            };
            handleSelectTestFraction(0, true);
          } else {
            const nextIdx = idx + 1;
            setReceiverTubeTarget(receiverTubes[idx], receiverTubes[idx].slotPos);
            setReceiverTubeTarget(receiverTubes[nextIdx], BATH_POS);
            state.feedback = {
              kind: "success",
              title: `${frac.name} (${frac.range}) Dikutip!<span class="bi-en">${frac.nameEn} (${frac.range}) Collected!</span>`,
              text: `Hasil sulingan berwarna ${frac.colorText.toLowerCase()}. Tabung penerima telah ditukar kepada ${FRACTIONS[nextIdx].name} (${FRACTIONS[nextIdx].range}).<span class="bi-en">${frac.colorTextEn} distillate obtained. The receiving tube has been switched to ${FRACTIONS[nextIdx].nameEn} (${FRACTIONS[nextIdx].range}).</span>`
            };
            renderUI();
          }
        }
      }

      // Animasi ujian kelikatan (condongkan mangkuk & alirkan titisan mengikut kelajuan pecahan)
      if (state.viscRunning) {
        const curF = FRACTIONS[state.selectedTestIdx];
        state.viscAnimProg = Math.min(1, state.viscAnimProg + dt * (0.25 + curF.flowSpeed * 0.72));
        dishPivot.rotation.z = -0.34 * Math.sin(state.viscAnimProg * Math.PI);
        flowBead.position.set(
          -0.36 + state.viscAnimProg * 0.72,
          0.26 - Math.sin(state.viscAnimProg * Math.PI) * 0.06,
          0.04
        );
        if (state.viscAnimProg >= 1) {
          state.viscRunning = false;
          dishPivot.rotation.z = 0;
          flowBead.visible = false;
        }
      }

      // Animasi nyalaan, zarah jelaga hitam & penggelapan progresif kertas turas
      if (state.burningDish) {
        const curF = FRACTIONS[state.selectedTestIdx];
        const flick = 1 + Math.sin(elapsed * 24) * 0.09 + Math.cos(elapsed * 35) * 0.06;
        dOuterFlame.scale.set(1 + Math.sin(elapsed * 18) * 0.06, flick, 1);
        dInnerFlame.scale.set(1, 0.94 + Math.cos(elapsed * 28) * 0.08, 1);
        dishFlameLight.intensity = 1.65 + Math.sin(elapsed * 26) * 0.3;

        if (state.holdFilterPaper && state.sootDeposit < 1) {
          state.sootDeposit = Math.min(1, state.sootDeposit + dt * 0.48);
          paintSootPaper(state.sootDeposit * curF.sootLevel, curF.code);
        }

        sootParticles.forEach((s, i) => {
          const activeCount = Math.round(curF.sootLevel * sootParticles.length);
          const show = i < activeCount;
          s.visible = show;
          if (show) {
            s.userData.p = (s.userData.p + dt * 0.55) % 1;
            const p = s.userData.p;
            s.position.set(
              s.userData.ox * (0.6 + p * 1.4) + Math.sin(elapsed * 2 + i) * 0.05,
              0.92 + p * 1.65,
              s.userData.oz * (0.6 + p * 1.4)
            );
            const sc = 0.55 + p * 1.45;
            s.scale.setScalar(sc);
            s.material.opacity = Math.sin(p * Math.PI) * (0.28 + curF.sootLevel * 0.52);
          }
        });
      }

      // Kemas kini HUD termometer
      hudK.textContent = state.activeDistillIdx !== -1
        ? `MENYULING / DISTILLING ${FRACTIONS[state.activeDistillIdx].code}`
        : "TERMOMETER / THERMOMETER (0–360 °C)";
      hudV.textContent = `${Math.round(state.tempC)} °C ${state.activeDistillIdx !== -1 ? `(${FRACTIONS[state.activeDistillIdx].range})` : ""}`;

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

    resetAll();
    rafId = requestAnimationFrame(animate);

    function onResize() {
      if (disposed) return;
      const w = Math.max(280, stageWrap.clientWidth || 560);
      const h = Math.max(300, stageWrap.clientHeight || 475);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    return function dispose() {
      if (disposed) return;
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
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

  global.KIMIA_PETROLEUM_DISTILL_3D = {
    mountPetroleumDistillLab3D
  };
})(window);
