/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 6 (SP 6.4.1 • Aktiviti 6.4)
   Sifat Kimia Asid (3 Tindak Balas Utama KSSM):
     1. Asid + Bes (20.0 cm³ H₂SO₄ 1.0 mol dm⁻³ + Serbuk CuO → CuSO₄ biru + H₂O)
     2. Asid + Logam Reaktif (HCl 2.0 mol dm⁻³ + Serbuk/Pita Zn → ZnCl₂ + H₂ • bunyi 'pop')
     3. Asid + Karbonat Logam (5.0 cm³ HNO₃ 2.0 mol dm⁻³ + Serpihan Marmar CaCO₃ → Ca(NO₃)₂ + H₂O + CO₂ • air kapur keruh)
   Naik taraf 3D Bahagian 1 (Asid) bagi `acid_alkali_chem`.
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     Beaker, ConicalFlask, InvertedTestTube, BunsenBurner, TripodAndGauze,
     GlassRod, FilterFunnel, FilterPaper, DeliveryTube, WoodenSplint, RetortStand.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const REACTIONS = {
    base: {
      id: "base",
      code: "Tindak Balas 1",
      codeEn: "Reaction 1",
      title: "Asid + Bes (20.0 cm³ H₂SO₄ 1.0 mol dm⁻³ + Serbuk CuO)",
      titleEn: "Acid + Base (20.0 cm³ 1.0 mol dm⁻³ H₂SO₄ + CuO Powder)",
      generalEq: "Asid + Bes → Garam + Air",
      generalEqEn: "Acid + Base → Salt + Water",
      chemEq: "H₂SO₄(ak) + CuO(p) → CuSO₄(ak) + H₂O(ce)",
      ionicEq: "2H⁺(ak) + CuO(p) → Cu²⁺(ak) + H₂O(ce)",
      obs: "Serbuk hitam CuO melarut dalam 20.0 cm³ H₂SO₄ 1.0 mol dm⁻³ panas membentuk larutan biru. Selepas dituras, baki hitam CuO tertinggal pada kertas turas dan hasil turasan ialah larutan biru jernih kuprum(II) sulfat, CuSO₄(ak).",
      obsEn: "Black CuO powder dissolves in warm 20.0 cm³ 1.0 mol dm⁻³ H₂SO₄ to form a blue solution. After filtration, black CuO residue remains on the filter paper and the filtrate is a clear blue copper(II) sulphate solution, CuSO₄(aq).",
      gasTest: "Tiada gas dibebaskan (tindak balas peneutralan).",
      gasTestEn: "No gas released (neutralisation reaction)."
    },
    metal: {
      id: "metal",
      code: "Tindak Balas 2",
      codeEn: "Reaction 2",
      title: "Asid + Logam Reaktif (HCl 2.0 mol dm⁻³ + Serbuk/Pita Zn)",
      titleEn: "Acid + Reactive Metal (2.0 mol dm⁻³ HCl + Zn Powder/Ribbon)",
      generalEq: "Asid + Logam Reaktif → Garam + Gas Hidrogen",
      generalEqEn: "Acid + Reactive Metal → Salt + Hydrogen Gas",
      chemEq: "2HCl(ak) + Zn(p) → ZnCl₂(ak) + H₂(g)",
      ionicEq: "2H⁺(ak) + Zn(p) → Zn²⁺(ak) + H₂(g)",
      obs: "Pembuakan gas tidak berwarna berlaku dengan cergas dan serbuk/pita zink melarut dalam HCl 2.0 mol dm⁻³. Apabila kayu uji menyala didekatkan ke mulut tabung uji, bunyi 'pop' terhasil.",
      obsEn: "Vigorous effervescence of a colourless gas occurs and the zinc powder/ribbon dissolves in 2.0 mol dm⁻³ HCl. When a burning wooden splinter is placed near the mouth of the test tube, a 'pop' sound is produced.",
      gasTest: "Kayu uji menyala menghasilkan bunyi 'pop' → mengesahkan kehadiran gas hidrogen (H₂).",
      gasTestEn: "Burning wooden splinter produces a 'pop' sound → confirms the presence of hydrogen gas (H₂)."
    },
    carbonate: {
      id: "carbonate",
      code: "Tindak Balas 3",
      codeEn: "Reaction 3",
      title: "Asid + Karbonat Logam (5.0 cm³ HNO₃ 2.0 mol dm⁻³ + Serpihan Marmar CaCO₃)",
      titleEn: "Acid + Metal Carbonate (5.0 cm³ 2.0 mol dm⁻³ HNO₃ + CaCO₃ Marble Chips)",
      generalEq: "Asid + Karbonat Logam → Garam + Air + Gas Karbon Dioksida",
      generalEqEn: "Acid + Metal Carbonate → Salt + Water + Carbon Dioxide Gas",
      chemEq: "2HNO₃(ak) + CaCO₃(p) → Ca(NO₃)₂(ak) + H₂O(ce) + CO₂(g)",
      ionicEq: "2H⁺(ak) + CaCO₃(p) → Ca²⁺(ak) + H₂O(ce) + CO₂(g)",
      obs: "Pembuakan gas cergas berlaku apabila serpihan marmar CaCO₃ ditambah ke dalam 5.0 cm³ HNO₃ 2.0 mol dm⁻³. Gas yang dialirkan melalui salur penghantar mengeruhkan air kapur jernih.",
      obsEn: "Vigorous effervescence occurs when CaCO₃ marble chips are added to 5.0 cm³ 2.0 mol dm⁻³ HNO₃. The gas passed through the delivery tube turns clear limewater cloudy/chalky.",
      gasTest: "Air kapur menjadi keruh (mendakan putih CaCO₃) → mengesahkan gas karbon dioksida (CO₂).",
      gasTestEn: "Limewater turns chalky/cloudy (white CaCO₃ precipitate) → confirms carbon dioxide gas (CO₂)."
    }
  };

  const CAM_PRESETS = {
    overview: { pos: [0.10, 2.68, 6.65], target: [0.0, 1.48, 0.0] },
    focus: { pos: [0.0, 2.05, 3.65], target: [0.0, 1.45, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("ac3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ac3d-styles";
    s.textContent = `
      .ac3-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(244,63,94,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .ac3-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ac3-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(244,63,94,0.18); border: 1px solid rgba(251,113,133,0.52); color: #fecdd3; }
      .ac3-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ac3-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .ac3-cam-btn.active { background: linear-gradient(135deg,#e11d48,#f43f5e); border-color: #fda4af; color: #fff; }
      .ac3-modes { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      @media (max-width:760px){ .ac3-modes { grid-template-columns: 1fr; } }
      .ac3-mode-btn { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 9px 10px; font-size: 0.77rem; font-weight: 800; cursor: pointer; text-align: left; display: flex; flex-direction: column; gap: 2px; }
      .ac3-mode-btn.active { background: linear-gradient(135deg,#be123c,#e11d48); border-color: #fda4af; color: #fff; }
      .ac3-mode-btn.done { border-color: rgba(52,211,153,0.68); }
      .ac3-mode-sub { font-size: 0.66rem; font-weight: 600; opacity: 0.88; }
      .ac3-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ac3-grid { grid-template-columns: 1fr; } }
      .ac3-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ac3-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ac3-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(251,113,133,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 220px; }
      .ac3-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .ac3-pop-banner { position: absolute; top: 56px; left: 50%; transform: translateX(-50%); z-index: 6; background: linear-gradient(135deg,#0284c7,#38bdf8); color: #fff; font-weight: 900; font-size: 0.95rem; padding: 7px 16px; border-radius: 999px; box-shadow: 0 8px 24px rgba(56,189,248,0.45); pointer-events: none; opacity: 0; transition: opacity 0.25s ease; }
      .ac3-pop-banner.show { opacity: 1; }
      .ac3-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ac3-panel { display: flex; flex-direction: column; gap: 10px; }
      .ac3-card { background: rgba(15,23,42,0.86); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .ac3-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .ac3-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .ac3-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .ac3-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .ac3-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ac3-btn-flame { background: linear-gradient(135deg,#ea580c,#f97316); color: #fff; }
      .ac3-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .ac3-btn-rose { background: linear-gradient(135deg,#e11d48,#f43f5e); color: #fff; }
      .ac3-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .ac3-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .ac3-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .ac3-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ac3-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .ac3-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .ac3-eq-box { margin-top: 8px; background: rgba(2,6,23,0.72); border: 1px solid rgba(56,189,248,0.28); border-radius: 9px; padding: 8px 10px; font-size: 0.74rem; line-height: 1.55; }
      .ac3-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.45); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .ac3-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; min-width: 640px; }
      .ac3-table th, .ac3-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: left; vertical-align: top; }
      .ac3-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
    `;
    document.head.appendChild(s);
  }

  function createUprightTube(tagName, scaleVal, liqColorHex, liqOpacity) {
    const pivot = new THREE.Group();
    const shell = APP.createInvertedTestTube(tagName);
    shell.group.rotation.z = Math.PI;
    shell.group.scale.setScalar(scaleVal);
    shell.group.position.set(0, 1.65 * scaleVal, 0);
    shell.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    pivot.add(shell.group);

    const r = 0.132 * scaleVal;
    const h = 0.72 * scaleVal;
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: liqColorHex,
      roughness: 0.12,
      transparent: true,
      opacity: liqOpacity,
      depthWrite: false
    });
    const liqBody = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.98, h, 24), liqMat);
    liqBody.position.y = r + h / 2;
    liqBody.renderOrder = 3;
    pivot.add(liqBody);

    const liqDome = new THREE.Mesh(
      new THREE.SphereGeometry(r * 0.98, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      liqMat
    );
    liqDome.position.y = r;
    liqDome.renderOrder = 3;
    pivot.add(liqDome);

    const bubbles = [];
    const bGeo = new THREE.SphereGeometry(0.022 * scaleVal, 8, 8);
    const bMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.82 });
    for (let i = 0; i < 12; i++) {
      const bm = new THREE.Mesh(bGeo, bMat);
      bm.visible = false;
      bm.userData = { p: i / 12, ox: Math.sin(i * 2.1) * r * 0.48, oz: Math.cos(i * 1.9) * r * 0.48 };
      bm.renderOrder = 5;
      pivot.add(bm);
      bubbles.push(bm);
    }

    return { pivot, liqMat, bubbles, r, h };
  }

  function mountAcidChemLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="ac3-shell"><div class="ac3-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mode: "base", // 'base' | 'metal' | 'carbonate'
      // Tindak Balas 1 (base): step 0=init, 1=warmed, 2=cuoAdded+stirred, 3=filtered (selesai)
      // Tindak Balas 2 (metal): step 0=init, 1=znAdded(bubbling), 2=splintPop (selesai)
      // Tindak Balas 3 (carbonate): step 0=init, 1=caco3Added(bubbling), 2=limeCloudy (selesai)
      step: 0,
      animT: 0,
      animActive: false,
      popFired: false,
      completed: { base: false, metal: false, carbonate: false },
      feedback: {
        kind: "info",
        title: "Tindak Balas 1 (Asid + Bes): Panaskan 20.0 cm³ H₂SO₄ 1.0 mol dm⁻³<span class=\"bi-en\">Reaction 1 (Acid + Base): Warm 20.0 cm³ 1.0 mol dm⁻³ H₂SO₄</span>",
        text: "Nyalakan penunu Bunsen untuk memanaskan perlahan 20.0 cm³ asid sulfurik (H₂SO₄) 1.0 mol dm⁻³ di dalam bikar.<span class=\"bi-en\">Light the Bunsen burner to gently warm 20.0 cm³ of 1.0 mol dm⁻³ sulphuric acid (H₂SO₄) in the beaker.</span>"
      }
    };

    container.innerHTML = `
      <div class="ac3-shell">
        <div class="ac3-head">
          <div>
            <span class="ac3-pill">Aktiviti Wajib 6.4 • T4 Bab 6 • Simulasi 3D (SP 6.4.1) <em class="bi-en-inline">Compulsory Activity 6.4 • F4 Ch. 6</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Sifat Kimia Asid (3 Tindak Balas Utama KSSM)<span class="bi-en">Chemical Properties of Acids (3 Core KSSM Reactions)</span></h3>
          </div>
          <div class="ac3-cam-bar">
            <button type="button" class="ac3-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="ac3-cam-btn" data-cam="focus">🧪 Zum Tindak Balas <em class="bi-en-inline">Zoom Reaction</em></button>
          </div>
        </div>

        <div class="ac3-modes" id="ac3ModeBar"></div>

        <div class="ac3-grid">
          <div class="ac3-stage" id="ac3StageWrap">
            <div class="ac3-badge-left" id="ac3LeftBadge"></div>
            <div class="ac3-pop-banner" id="ac3PopBanner">💥 BUNYI 'POP!' — Gas Hidrogen (H₂) Disahkan! <em class="bi-en-inline">'POP!' Sound — Hydrogen Gas (H₂) Confirmed!</em></div>
            <div class="ac3-hud">
              <div style="font-size:0.62rem;color:#fda4af;font-weight:800;" id="ac3HudK">TINDAK BALAS ASID / ACID REACTION</div>
              <div id="ac3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:800;color:#f8fafc;">Asid + Bes / Acid + Base (CuO)</div>
            </div>
            <div class="ac3-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Lengkapkan ketiga-tiga tindak balas asid (Bes, Logam &amp; Karbonat Logam) <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Complete all three acid reactions (Base, Metal &amp; Metal Carbonate)</em></div>
          </div>

          <div class="ac3-panel">
            <div id="ac3FeedbackSlot"></div>
            <div class="ac3-card" id="ac3ActionCard"></div>
            <div class="ac3-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula tindak balas semasa <em class="bi-en-inline">Reset current reaction</em></span>
              <button type="button" id="ac3ResetBtn" class="ac3-btn ac3-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
            </div>
          </div>
        </div>

        <div id="ac3SummarySlot"></div>
      </div>
    `;

    const modeBar = container.querySelector("#ac3ModeBar");
    const stageWrap = container.querySelector("#ac3StageWrap");
    const leftBadge = container.querySelector("#ac3LeftBadge");
    const popBanner = container.querySelector("#ac3PopBanner");
    const hudK = container.querySelector("#ac3HudK");
    const hudV = container.querySelector("#ac3HudV");
    const feedbackSlot = container.querySelector("#ac3FeedbackSlot");
    const actionCard = container.querySelector("#ac3ActionCard");
    const summarySlot = container.querySelector("#ac3SummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.021);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 465);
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
    controls.minDistance = 2.1;
    controls.maxDistance = 12.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.5, 8.8, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== GROUP 1: ASID + BES (H₂SO₄ + CuO) ========================
    const groupR1 = new THREE.Group();
    const tripod1 = APP.createTripodAndGauze();
    tripod1.group.scale.setScalar(0.84);
    tripod1.group.position.set(-1.35, 0.0, 0.0);
    groupR1.add(tripod1.group);
    const topY1 = tripod1.topY * 0.84;

    const burner1 = APP.createBunsenBurner();
    burner1.group.scale.setScalar(0.78);
    burner1.group.position.set(-1.35, 0.0, 0.0);
    groupR1.add(burner1.group);

    const acidBeaker1 = APP.createBeaker("H₂SO₄", "1.0 M", 0xe0f2fe);
    acidBeaker1.group.scale.setScalar(1.08);
    acidBeaker1.group.position.set(-1.35, topY1, 0.0);
    acidBeaker1.setLiquidState(0.62, new THREE.Color(0xe0f2fe), 0.45);
    acidBeaker1.setExcessPowder(0);
    groupR1.add(acidBeaker1.group);

    const rod1 = APP.createGlassRod();
    rod1.group.scale.setScalar(0.88);
    rod1.group.position.set(-1.15, topY1 + 0.14, 0.0);
    rod1.group.rotation.z = -0.16;
    groupR1.add(rod1.group);

    // Stesen penurasan kanan: Kelalang Kon penerima + Corong Turas + Kertas Turas
    const filtFlask1 = APP.createConicalFlask();
    filtFlask1.group.position.set(1.45, 0.0, 0.0);
    filtFlask1.setLiquidVolume(0);
    filtFlask1.setLiquidAppearance(new THREE.Color(0x0284c7), 0.72);
    groupR1.add(filtFlask1.group);

    const funnel1 = APP.createFilterFunnel();
    funnel1.group.scale.setScalar(1.0);
    funnel1.group.position.set(1.45, 0.88, 0.0);
    groupR1.add(funnel1.group);

    const paper1 = APP.createFilterPaper();
    paper1.group.scale.setScalar(1.0);
    paper1.group.position.set(1.45, 0.88, 0.0);
    paper1.setResidue(0);
    groupR1.add(paper1.group);

    // Aliran tuangan biru dari bibir bikar (1.39, 2.28) ke dalam kertas turas (1.45, 1.72)
    const pourStream1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.020, 0.58, 10),
      new THREE.MeshPhysicalMaterial({ color: 0x0284c7, transparent: true, opacity: 0.82 })
    );
    pourStream1.position.set(1.415, 2.00, 0.0);
    pourStream1.rotation.z = 0.08;
    pourStream1.visible = false;
    groupR1.add(pourStream1);

    // Aliran turasan biru menitis dari corong ke kelalang kon penerima
    const filtStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.65, 10),
      new THREE.MeshPhysicalMaterial({ color: 0x0284c7, transparent: true, opacity: 0.78 })
    );
    filtStream.position.set(1.45, 0.56, 0.0);
    filtStream.visible = false;
    groupR1.add(filtStream);

    scene.add(groupR1);

    // ======================== GROUP 2: ASID + LOGAM (HCl + Zn) ========================
    const groupR2 = new THREE.Group();
    const stand2 = APP.createRetortStand();
    stand2.group.scale.set(1.12, 0.40, 1.12);
    stand2.group.position.set(0.0, 0.0, 0.0);
    groupR2.add(stand2.group);

    const tubeZn = createUprightTube("HCl_Zn", 1.38, 0xe0f2fe, 0.45);
    tubeZn.pivot.position.set(0.0, 0.65, 0.0);
    groupR2.add(tubeZn.pivot);

    // Pita Zink berkilau logam kelabu perak
    const znMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 });
    const znRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.52, 0.024), znMat);
    znRibbon.position.set(0.0, 3.15, 0.0);
    znRibbon.rotation.z = 0.14;
    znRibbon.visible = false;
    groupR2.add(znRibbon);

    // Kayu Uji Menyala -> Bunyi 'POP!'
    const splint2 = APP.createWoodenSplint();
    const splintHome = new THREE.Vector3(1.65, 3.15, 0.12);
    splint2.group.position.copy(splintHome);
    splint2.group.rotation.z = 0.22;
    splint2.group.visible = false;
    groupR2.add(splint2.group);

    groupR2.visible = false;
    scene.add(groupR2);

    // ======================== GROUP 3: ASID + KARBONAT (HNO₃ + CaCO₃) ========================
    const groupR3 = new THREE.Group();
    const stand3L = APP.createRetortStand();
    stand3L.group.scale.set(1.08, 0.40, 1.08);
    stand3L.group.position.set(-1.15, 0.0, 0.0);
    groupR3.add(stand3L.group);

    const stand3R = APP.createRetortStand();
    stand3R.group.rotation.y = Math.PI;
    stand3R.group.scale.set(1.00, 0.34, 1.00);
    stand3R.group.position.set(1.25, 0.0, 0.0);
    groupR3.add(stand3R.group);

    const tubeCarb = createUprightTube("HNO3_CaCO3", 1.32, 0xe0f2fe, 0.45);
    tubeCarb.pivot.position.set(-1.15, 0.65, 0.0);
    groupR3.add(tubeCarb.pivot);

    // Serbuk putih CaCO₃ di dasar tabung kiri
    const caco3Mat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.92 });
    const caco3Pile = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.22, 18), caco3Mat);
    caco3Pile.position.set(0.0, 0.26, 0.0);
    caco3Pile.visible = false;
    tubeCarb.pivot.add(caco3Pile);

    const tubeLime = createUprightTube("AirKapur", 1.22, 0xe0f2fe, 0.42);
    tubeLime.pivot.position.set(1.25, 0.45, 0.0);
    groupR3.add(tubeLime.pivot);

    // Salur Penghantar menyambung tabung kiri (-1.15, y=2.82) -> air kapur kanan (1.25, y=0.78)
    const delivery3 = APP.createDeliveryTube([
      [-1.15, 2.82, 0.0],
      [-1.15, 3.35, 0.0],
      [0.05, 3.48, 0.0],
      [1.25, 3.05, 0.0],
      [1.25, 0.78, 0.0]
    ]);
    // Mula-mula diangkat menegak lurus (z = 0) melepasi mulut tabung air kapur (elak potong kaca)
    delivery3.group.position.set(0, 1.72, 0.0);
    groupR3.add(delivery3.group);

    groupR3.visible = false;
    scene.add(groupR3);

    // ======================== 3D LABELS (APP.createLabelSign) ========================
    const beaker1Sign = APP.createLabelSign("BIKAR / BEAKER", "20.0 cm³ H₂SO₄ 1.0 M + CuO", {
      width: 1.56, height: 0.38, borderColor: "#f97316"
    });
    beaker1Sign.mesh.position.set(-1.35, 0.22, 1.28);
    beaker1Sign.mesh.rotation.x = -0.34;
    groupR1.add(beaker1Sign.mesh);

    const filtSign = APP.createLabelSign("PENURASAN / FILTRATION", "Baki/Residue CuO • CuSO₄", {
      width: 1.52, height: 0.38, borderColor: "#38bdf8"
    });
    filtSign.mesh.position.set(1.45, 0.22, 1.28);
    filtSign.mesh.rotation.x = -0.34;
    groupR1.add(filtSign.mesh);

    const znTubeSign = APP.createLabelSign("TABUNG / TUBE: HCl + Zn", "HCl 2.0 M + Zn", {
      width: 1.60, height: 0.38, borderColor: "#fb7185"
    });
    znTubeSign.mesh.position.set(0.0, 0.22, 1.18);
    znTubeSign.mesh.rotation.x = -0.34;
    groupR2.add(znTubeSign.mesh);

    const carbSign = APP.createLabelSign("TINDAK BALAS / REACTION", "5.0 cm³ HNO₃ 2.0 M + CaCO₃", {
      width: 1.56, height: 0.38, borderColor: "#fbbf24"
    });
    carbSign.mesh.position.set(-1.15, 0.22, 1.18);
    carbSign.mesh.rotation.x = -0.34;
    groupR3.add(carbSign.mesh);

    const lime3Sign = APP.createLabelSign("AIR KAPUR / LIMEWATER", "Jernih / Clear Ca(OH)₂", {
      width: 1.48, height: 0.38, borderColor: "#38bdf8"
    });
    lime3Sign.mesh.position.set(1.25, 0.22, 1.18);
    lime3Sign.mesh.rotation.x = -0.34;
    groupR3.add(lime3Sign.mesh);

    // ======================== TANGAN MAKMAL AUTOMATIK (AutoLabHand) ========================
    // Nota: splint2 sudah mempunyai tangan sarung tangan terbina dalam!
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(burner1.group, {
      offset: [0.24, 0.44, 0.06],
      rot: [0.18, 0.15, -0.22],
      pose: "press",
      scale: 0.88,
      priority: 2
    });
    autoHand.register(rod1.group, {
      offset: [0.0, 1.56, 0.0],
      rot: [0.14, 0.12, -0.16],
      pose: "pinch",
      scale: 0.84,
      priority: 4,
      activeFn: () => state.mode === "base" && state.animActive && state.step === 1
    });
    autoHand.register(acidBeaker1.group, {
      offset: [-0.46, 0.65, 0.08],
      rot: [0.14, 0.18, -0.10],
      pose: "grip",
      scale: 0.92,
      priority: 4,
      activeFn: () => state.mode === "base" && state.animActive && state.step === 2
    });
    autoHand.register(znRibbon, {
      offset: [0.02, 0.24, 0.0],
      rot: [0.14, 0.10, -0.12],
      pose: "pinch",
      scale: 0.80,
      priority: 4,
      activeFn: () => state.mode === "metal" && state.animActive && state.step === 0
    });
    autoHand.register(delivery3.group, {
      offset: [0.05, 3.48, 0.04],
      rot: [0.15, 0.12, -0.10],
      pose: "grip",
      scale: 0.90,
      priority: 4,
      activeFn: () => state.mode === "carbonate" && Math.abs(delivery3.group.position.y - delivTargetY) > 0.04
    });

    // ======================== CAMERA PRESETS ========================
    let camLerp = null;
    function getFocusPreset() {
      if (state.mode === "base") {
        return state.step >= 2
          ? { pos: [1.45, 1.55, 3.15], target: [1.45, 0.92, 0.0] }
          : { pos: [-1.35, 2.25, 3.20], target: [-1.35, 1.98, 0.0] };
      }
      if (state.mode === "metal") {
        return { pos: [0.18, 2.22, 3.15], target: [0.04, 1.85, 0.02] };
      }
      return state.step >= 1
        ? { pos: [1.25, 1.48, 3.00], target: [1.25, 1.05, 0.0] }
        : { pos: [-1.15, 1.65, 3.05], target: [-1.15, 1.25, 0.0] };
    }

    function setCameraPreset(key) {
      const p = key === "focus" ? getFocusPreset() : (CAM_PRESETS[key] || CAM_PRESETS.overview);
      camLerp = {
        fromPos: camera.position.clone(),
        pos: new THREE.Vector3(...p.pos),
        fromTgt: controls.target.clone(),
        target: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".ac3-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }

    container.querySelectorAll(".ac3-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE HELPERS ========================
    const clearColor = new THREE.Color(0xe0f2fe);
    const blueCuColor = new THREE.Color(0x0284c7);
    const milkyLimeColor = new THREE.Color(0xf8fafc);
    const tmpCol = new THREE.Color();
    let delivTargetY = 1.72;
    let delivTargetZ = 0.0;

    function resetMode(newMode) {
      if (newMode && REACTIONS[newMode]) state.mode = newMode;
      state.step = 0;
      state.animT = 0;
      state.animActive = false;
      state.popFired = false;
      popBanner.classList.remove("show");

      groupR1.visible = state.mode === "base";
      groupR2.visible = state.mode === "metal";
      groupR3.visible = state.mode === "carbonate";

      // Reset R1
      burner1.setLit(false);
      acidBeaker1.group.position.set(-1.35, topY1, 0.0);
      acidBeaker1.group.rotation.set(0, 0, 0);
      acidBeaker1.setLiquidState(0.62, clearColor, 0.45);
      acidBeaker1.setExcessPowder(0);
      filtFlask1.setLiquidVolume(0);
      filtFlask1.setLiquidAppearance(blueCuColor, 0.72);
      paper1.setResidue(0);
      pourStream1.visible = false;
      filtStream.visible = false;
      rod1.group.visible = true;
      rod1.group.position.set(-1.15, topY1 + 0.14, 0.0);

      // Reset R2
      znRibbon.visible = false;
      znRibbon.position.set(0.0, 3.15, 0.0);
      znRibbon.scale.set(1, 1, 1);
      tubeZn.bubbles.forEach((b) => { b.visible = false; });
      splint2.group.visible = false;
      splint2.group.position.copy(splintHome);
      splint2.setMode("off");

      // Reset R3
      caco3Pile.visible = false;
      caco3Pile.scale.setScalar(1);
      tubeCarb.bubbles.forEach((b) => { b.visible = false; });
      tubeLime.bubbles.forEach((b) => { b.visible = false; });
      tubeLime.liqMat.color.copy(clearColor);
      tubeLime.liqMat.opacity = 0.42;
      delivTargetY = 1.72;
      delivTargetZ = 0.0;
      delivery3.group.position.set(0, 1.72, 0.0);

      beaker1Sign.setText("BIKAR / BEAKER", "20.0 cm³ H₂SO₄ 1.0 M + CuO", "#f97316");
      filtSign.setText("PENURASAN / FILTRATION", "Baki/Residue CuO • CuSO₄", "#38bdf8");
      znTubeSign.setText("TABUNG / TUBE: HCl + Zn", "HCl 2.0 M + Zn", "#fb7185");
      lime3Sign.setText("AIR KAPUR / LIMEWATER", "Jernih / Clear Ca(OH)₂", "#38bdf8");
      setCameraPreset("overview");

      if (state.mode === "base") {
        state.feedback = {
          kind: "info",
          title: `Tindak Balas 1 (Asid + Bes): Panaskan 20.0 cm³ H₂SO₄ 1.0 mol dm⁻³<span class="bi-en">Reaction 1 (Acid + Base): Warm 20.0 cm³ 1.0 mol dm⁻³ H₂SO₄</span>`,
          text: `Panaskan perlahan 20.0 cm³ asid sulfurik (H₂SO₄) 1.0 mol dm⁻³, kemudian tambah serbuk hitam CuO berlebihan dan turas ke dalam kelalang kon untuk mendapatkan hasil turasan biru CuSO₄.<span class="bi-en">Gently warm 20.0 cm³ of 1.0 mol dm⁻³ sulphuric acid (H₂SO₄), then add excess black CuO powder and filter into the conical flask to obtain blue CuSO₄ filtrate.</span>`
        };
      } else if (state.mode === "metal") {
        state.feedback = {
          kind: "info",
          title: `Tindak Balas 2 (Asid + Logam Reaktif): HCl 2.0 mol dm⁻³ + Serbuk/Pita Zn<span class="bi-en">Reaction 2 (Acid + Reactive Metal): 2.0 mol dm⁻³ HCl + Zn Powder/Ribbon</span>`,
          text: `Masukkan serbuk/pita zink (Zn) ke dalam tabung uji berisi HCl 2.0 mol dm⁻³, kemudian uji gas yang terbebas menggunakan kayu uji menyala.<span class="bi-en">Add zinc (Zn) powder/ribbon into the test tube containing 2.0 mol dm⁻³ HCl, then test the released gas using a burning wooden splinter.</span>`
        };
      } else {
        state.feedback = {
          kind: "info",
          title: `Tindak Balas 3 (Asid + Karbonat Logam): 5.0 cm³ HNO₃ 2.0 mol dm⁻³ + Serpihan Marmar CaCO₃<span class="bi-en">Reaction 3 (Acid + Metal Carbonate): 5.0 cm³ 2.0 mol dm⁻³ HNO₃ + CaCO₃ Marble Chips</span>`,
          text: `Masukkan serpihan marmar kalsium karbonat (CaCO₃) ke dalam 5.0 cm³ asid nitrik (HNO₃) 2.0 mol dm⁻³ dan alirkan gas terbebas ke dalam air kapur jernih.<span class="bi-en">Add calcium carbonate (CaCO₃) marble chips into 5.0 cm³ of 2.0 mol dm⁻³ nitric acid (HNO₃) and channel the released gas into clear limewater.</span>`
        };
      }
      renderUI();
    }

    function advanceAction() {
      if (state.animActive) return;
      state.animActive = true;
      state.animT = 0.001;

      if (state.mode === "base") {
        if (state.step === 0) {
          burner1.setLit(true);
          autoHand.pulse(burner1.group, 1.15);
          state.feedback = { kind: "warn", title: `Langkah 1: Memanaskan Perlahan 20.0 cm³ H₂SO₄ 1.0 mol dm⁻³...<span class="bi-en">Step 1: Gently Warming 20.0 cm³ 1.0 mol dm⁻³ H₂SO₄...</span>`, text: `Pemanasan meningkatkan kadar tindak balas antara 20.0 cm³ H₂SO₄ 1.0 mol dm⁻³ dan serbuk CuO.<span class="bi-en">Heating increases the rate of reaction between 20.0 cm³ of 1.0 mol dm⁻³ H₂SO₄ and CuO powder.</span>` };
        } else if (state.step === 1) {
          burner1.setLit(false);
          autoHand.pulse(burner1.group, 0.7);
          state.feedback = { kind: "info", title: `Langkah 2: Menambah Serbuk Hitam CuO Berlebihan & Mengacau...<span class="bi-en">Step 2: Adding Excess Black CuO Powder & Stirring...</span>`, text: `Serbuk hitam CuO bertindak balas dengan H₂SO₄ membentuk larutan biru CuSO₄ sehingga semua asid telah bertindak balas lengkap.<span class="bi-en">Black CuO powder reacts with H₂SO₄ to form blue CuSO₄ solution until all the acid has reacted completely.</span>` };
        } else if (state.step === 2) {
          rod1.group.visible = false;
          setCameraPreset("overview");
          state.feedback = { kind: "info", title: `Langkah 3: Menuras Campuran melalui Kertas Turas...<span class="bi-en">Step 3: Filtering the Mixture through Filter Paper...</span>`, text: `Mengasingkan baki serbuk hitam CuO berlebihan daripada hasil turasan biru jernih CuSO₄(ak).<span class="bi-en">Separating the excess black CuO powder residue from the clear blue CuSO₄(aq) filtrate.</span>` };
        }
      } else if (state.mode === "metal") {
        if (state.step === 0) {
          znRibbon.visible = true;
          state.feedback = { kind: "warn", title: `Langkah 1: Memasukkan Serbuk/Pita Zink (Zn) ke dalam HCl 2.0 mol dm⁻³...<span class="bi-en">Step 1: Adding Zinc (Zn) Powder/Ribbon into 2.0 mol dm⁻³ HCl...</span>`, text: `Pembuakan gas hidrogen (H₂) berlaku dengan cergas!<span class="bi-en">Vigorous effervescence of hydrogen gas (H₂) occurs!</span>` };
        } else if (state.step === 1) {
          splint2.group.visible = true;
          splint2.group.position.copy(splintHome);
          splint2.setMode("burning");
          setCameraPreset("focus");
          state.feedback = { kind: "warn", title: `Langkah 2: Menguji Gas dengan Kayu Uji Menyala...<span class="bi-en">Step 2: Testing Gas with a Burning Wooden Splinter...</span>`, text: `Mendekatkan kayu uji menyala ke mulut tabung uji...<span class="bi-en">Placing a burning wooden splinter near the mouth of the test tube...</span>` };
        }
      } else if (state.mode === "carbonate") {
        if (state.step === 0) {
          caco3Pile.visible = true;
          delivTargetY = 0.0;
          delivTargetZ = 0.0;
          autoHand.pulse(delivery3.group, 1.15);
          state.feedback = { kind: "warn", title: `Langkah 1: Menambah Serpihan Marmar CaCO₃ & Memasang Salur Penghantar...<span class="bi-en">Step 1: Adding CaCO₃ Marble Chips & Fitting Delivery Tube...</span>`, text: `Pembuakan gas CO₂ berlaku dengan cergas dalam 5.0 cm³ HNO₃ 2.0 mol dm⁻³ dan dialirkan melalui salur penghantar!<span class="bi-en">Vigorous effervescence of CO₂ gas occurs in 5.0 cm³ 2.0 mol dm⁻³ HNO₃ and is channelled through the delivery tube!</span>` };
        } else if (state.step === 1) {
          setCameraPreset("focus");
          state.feedback = { kind: "info", title: `Langkah 2: Mengalirkan Gas ke dalam Air Kapur...<span class="bi-en">Step 2: Bubbling Gas into Limewater...</span>`, text: `Perhatikan gelembung gas CO₂ menukarkan air kapur jernih menjadi keruh!<span class="bi-en">Observe CO₂ gas bubbles turning the clear limewater chalky/cloudy!</span>` };
        }
      }
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const rxn = REACTIONS[state.mode];
      const doneCount = ["base", "metal", "carbonate"].filter((k) => state.completed[k]).length;

      modeBar.innerHTML = [
        { k: "base", ico: "🔵", short: "Asid + Bes", shortEn: "Acid + Base", sub: "20 cm³ H₂SO₄ 1.0 M + CuO" },
        { k: "metal", ico: "💥", short: "Asid + Logam", shortEn: "Acid + Metal", sub: "HCl 2.0 M + Zn (Pop!)" },
        { k: "carbonate", ico: "🫧", short: "Asid + Karbonat", shortEn: "Acid + Carbonate", sub: "5 cm³ HNO₃ 2.0 M + CaCO₃" }
      ].map((m) => `
        <button type="button" class="ac3-mode-btn ${state.mode === m.k ? "active" : ""} ${state.completed[m.k] ? "done" : ""}" data-m="${m.k}">
          <span>${m.ico} ${m.short} <em class="bi-en-inline">${m.shortEn}</em> ${state.completed[m.k] ? "✅" : ""}</span>
          <span class="ac3-mode-sub">${m.sub}</span>
        </button>
      `).join("");

      modeBar.querySelectorAll(".ac3-mode-btn").forEach((b) => {
        b.addEventListener("click", () => resetMode(b.dataset.m));
      });

      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${rxn.code}: ${rxn.title}<span class="bi-en">${rxn.codeEn}: ${rxn.titleEn}</span></div>
        <div style="font-size:0.67rem;color:#7dd3fc;">${rxn.generalEq} <em class="bi-en-inline">${rxn.generalEqEn}</em></div>
      `;

      feedbackSlot.innerHTML = `
        <div class="ac3-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      const busy = state.animActive;
      let btnsHtml = "";
      let isFinished = false;

      if (state.mode === "base") {
        isFinished = state.step >= 3;
        btnsHtml = `
          <button type="button" id="ac3ActBtn" class="ac3-btn ${state.step === 0 ? "ac3-btn-flame" : (state.step === 1 ? "ac3-btn-blue" : "ac3-btn-primary")}" ${busy || isFinished ? "disabled" : ""}>
            <span>${state.step === 0 ? '🔥 Langkah 1: Panaskan Perlahan 20.0 cm³ H₂SO₄ 1.0 mol dm⁻³ <em class="bi-en-inline">Step 1: Gently Warm 20.0 cm³ 1.0 mol dm⁻³ H₂SO₄</em>'
              : state.step === 1 ? '🥄 Langkah 2: Tambah Serbuk Hitam CuO Berlebihan &amp; Kacau <em class="bi-en-inline">Step 2: Add Excess Black CuO Powder &amp; Stir</em>'
              : state.step === 2 ? '🧪 Langkah 3: Turas Campuran untuk Hasil Turasan Biru CuSO₄ <em class="bi-en-inline">Step 3: Filter Mixture for Blue CuSO₄ Filtrate</em>'
              : '✅ Tindak Balas 1 Selesai! <em class="bi-en-inline">Reaction 1 Complete!</em>'}</span>
          </button>
        `;
      } else if (state.mode === "metal") {
        isFinished = state.step >= 2;
        btnsHtml = `
          <button type="button" id="ac3ActBtn" class="ac3-btn ${state.step === 0 ? "ac3-btn-blue" : "ac3-btn-rose"}" ${busy || isFinished ? "disabled" : ""}>
            <span>${state.step === 0 ? '⚙️ Langkah 1: Masukkan Serbuk/Pita Zink (Zn) ke dalam HCl 2.0 mol dm⁻³ <em class="bi-en-inline">Step 1: Add Zinc (Zn) Powder/Ribbon into 2.0 mol dm⁻³ HCl</em>'
              : state.step === 1 ? '🔥 Langkah 2: Dekatkan Kayu Uji Menyala ke Mulut Tabung Uji <em class="bi-en-inline">Step 2: Place Burning Wooden Splinter at Test Tube Mouth</em>'
              : "✅ Tindak Balas 2 Selesai (Bunyi 'Pop!') <em class=\"bi-en-inline\">Reaction 2 Complete ('Pop!' Sound)</em>"}</span>
          </button>
        `;
      } else {
        isFinished = state.step >= 2;
        btnsHtml = `
          <button type="button" id="ac3ActBtn" class="ac3-btn ${state.step === 0 ? "ac3-btn-blue" : "ac3-btn-primary"}" ${busy || isFinished ? "disabled" : ""}>
            <span>${state.step === 0 ? '🥄 Langkah 1: Tambah Serpihan Marmar CaCO₃ ke 5.0 cm³ HNO₃ 2.0 mol dm⁻³ <em class="bi-en-inline">Step 1: Add CaCO₃ Marble Chips to 5.0 cm³ 2.0 mol dm⁻³ HNO₃</em>'
              : state.step === 1 ? '🫧 Langkah 2: Alirkan Gas CO₂ ke dalam Air Kapur <em class="bi-en-inline">Step 2: Bubble CO₂ Gas into Limewater</em>'
              : '✅ Tindak Balas 3 Selesai (Air Kapur Keruh!) <em class="bi-en-inline">Reaction 3 Complete (Limewater Cloudy!)</em>'}</span>
          </button>
        `;
      }

      const nextKey = ["base", "metal", "carbonate"].find((k) => !state.completed[k]);

      actionCard.innerHTML = `
        <h4>${rxn.title}<span class="bi-en">${rxn.titleEn}</span></h4>
        <p><strong>Persamaan Am <em class="bi-en-inline">General Equation</em>:</strong> ${rxn.generalEq}<span class="bi-en">${rxn.generalEqEn}</span></p>
        <div class="ac3-btn-stack">
          ${btnsHtml}
          ${isFinished && nextKey ? `<button type="button" id="ac3NextMode" class="ac3-btn ac3-btn-blue"><span>➡️ Jalankan ${REACTIONS[nextKey].code}: ${REACTIONS[nextKey].title} <em class="bi-en-inline">Run ${REACTIONS[nextKey].codeEn}</em></span></button>` : ""}
        </div>
        ${isFinished ? `
          <div class="ac3-eq-box">
            <div><strong style="color:#6ee7b7;">Pemerhatian <em class="bi-en-inline">Observation</em>:</strong> ${rxn.obs}<span class="bi-en">${rxn.obsEn}</span></div>
            <div style="margin-top:4px;"><strong style="color:#7dd3fc;">Persamaan Kimia <em class="bi-en-inline">Chemical Equation</em>:</strong> <code>${rxn.chemEq}</code></div>
            <div><strong style="color:#fde68a;">Persamaan Ion <em class="bi-en-inline">Ionic Equation</em>:</strong> <code>${rxn.ionicEq}</code></div>
          </div>
        ` : ""}
      `;

      const actBtn = actionCard.querySelector("#ac3ActBtn");
      if (actBtn) actBtn.addEventListener("click", advanceAction);
      const nxtBtn = actionCard.querySelector("#ac3NextMode");
      if (nxtBtn) nxtBtn.addEventListener("click", () => resetMode(nextKey));

      if (doneCount > 0) {
        const rows = ["base", "metal", "carbonate"].map((k) => {
          const r = REACTIONS[k];
          const done = !!state.completed[k];
          return `
            <tr style="${done ? "" : "opacity:0.46;"}">
              <td><strong>${r.title}</strong><span class="bi-en">${r.titleEn}</span><span style="font-size:0.67rem;color:#94a3b8;display:block;margin-top:2px;">${r.generalEq} <em class="bi-en-inline">${r.generalEqEn}</em></span></td>
              <td>${done ? `${r.gasTest}<span class="bi-en">${r.gasTestEn}</span>` : "<em>Belum diuji / Not tested</em>"}</td>
              <td>${done ? `<code>${r.chemEq}</code>` : "<em>—</em>"}</td>
              <td>${done ? `<code>${r.ionicEq}</code>` : "<em>—</em>"}</td>
            </tr>
          `;
        }).join("");

        summarySlot.innerHTML = `
          <div class="ac3-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Rumusan 3 Sifat Kimia Asid — Aktiviti 6.4 (${doneCount}/3 Selesai)<span class="bi-en">Summary of 3 Chemical Properties of Acids — Activity 6.4 (${doneCount}/3 Complete)</span></strong>
            <table class="ac3-table">
              <thead>
                <tr>
                  <th>Jenis Tindak Balas Asid<span class="bi-en">Type of Acid Reaction</span></th>
                  <th>Ujian Pengesahan Gas / Hasil<span class="bi-en">Confirmatory Gas / Product Test</span></th>
                  <th>Persamaan Kimia Seimbang<span class="bi-en">Balanced Chemical Equation</span></th>
                  <th>Persamaan Ion<span class="bi-en">Ionic Equation</span></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#ac3ResetBtn").addEventListener("click", () => resetMode(state.mode));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      burner1.updateFlame(elapsed);
      delivery3.group.position.y += (delivTargetY - delivery3.group.position.y) * Math.min(1, dt * 5.0);
      delivery3.group.position.z += (delivTargetZ - delivery3.group.position.z) * Math.min(1, dt * 5.0);

      // -------- ANIMASI R1: H2SO4 + CuO --------
      if (state.mode === "base" && state.animActive) {
        state.animT = Math.min(1, state.animT + dt * 0.52);
        const p = state.animT;
        if (state.step === 0) {
          if (p >= 1) {
            state.animActive = false;
            state.step = 1;
            state.feedback = { kind: "success", title: `H₂SO₄ Cair Telah Dipanaskan!<span class="bi-en">Dilute H₂SO₄ Has Been Warmed!</span>`, text: `Sekarang tambah serbuk hitam CuO berlebihan sambil kacau dengan rod kaca.<span class="bi-en">Now add excess black CuO powder while stirring with a glass rod.</span>` };
            renderUI();
          }
        } else if (state.step === 1) {
          const ang = p * Math.PI * 8;
          rod1.group.position.set(-1.35 + Math.cos(ang) * 0.14, topY1 + 0.14, Math.sin(ang) * 0.14);
          tmpCol.copy(clearColor).lerp(blueCuColor, p);
          acidBeaker1.setLiquidState(0.62, tmpCol, 0.45 + p * 0.28);
          acidBeaker1.setExcessPowder(p * 0.92);
          if (p >= 1) {
            rod1.group.position.set(-1.15, topY1 + 0.14, 0.0);
            state.animActive = false;
            state.step = 2;
            state.feedback = { kind: "success", title: `Larutan Biru CuSO₄ + Baki Hitam CuO Berlebihan Terbentuk!<span class="bi-en">Blue CuSO₄ Solution + Excess Black CuO Residue Formed!</span>`, text: `Klik Langkah 3 untuk menuras campuran dan mendapatkan hasil turasan biru jernih.<span class="bi-en">Click Step 3 to filter the mixture and obtain the clear blue filtrate.</span>` };
            renderUI();
          }
        } else if (state.step === 2) {
          // Tuang dari bikar kiri ke corong turas kanan
          rod1.group.visible = false;
          if (p < 0.30) {
            const k = p / 0.30;
            acidBeaker1.group.position.set(-1.35 + k * 1.45, topY1 + k * (2.05 - topY1), 0);
            acidBeaker1.group.rotation.z = -k * 0.92;
          } else if (p < 0.80) {
            const k = (p - 0.30) / 0.50;
            acidBeaker1.group.position.set(0.10, 2.05, 0);
            acidBeaker1.group.rotation.z = -0.92;
            acidBeaker1.setLiquidState(0.62 * (1 - k), blueCuColor, 0.72);
            acidBeaker1.setExcessPowder(0.92 * (1 - k * 0.7));
            pourStream1.visible = true;
            filtStream.visible = true;
            paper1.setResidue(k);
            filtFlask1.setLiquidVolume(36 * k);
            filtFlask1.setLiquidAppearance(blueCuColor, 0.72);
          } else {
            pourStream1.visible = false;
            filtStream.visible = false;
            const k = (p - 0.80) / 0.20;
            acidBeaker1.group.position.set(0.10 - k * 1.45, 2.05 - k * (2.05 - topY1), 0);
            acidBeaker1.group.rotation.z = -0.92 * (1 - k);
          }
          if (p >= 1) {
            pourStream1.visible = false;
            filtStream.visible = false;
            acidBeaker1.group.position.set(-1.35, topY1, 0.0);
            acidBeaker1.group.rotation.set(0, 0, 0);
            paper1.setResidue(1.0);
            filtFlask1.setLiquidVolume(36);
            filtFlask1.setLiquidAppearance(blueCuColor, 0.72);
            state.animActive = false;
            state.step = 3;
            state.completed.base = true;
            filtSign.setText("TURASAN / FILTRATE CuSO₄", "Baki/Residue CuO", "#34d399");
            setCameraPreset("focus");
            state.feedback = { kind: "success", title: `Penurasan Selesai! Hasil Turasan Biru Jernih CuSO₄(ak)<span class="bi-en">Filtration Complete! Clear Blue CuSO₄(aq) Filtrate</span>`, text: `${REACTIONS.base.obs}<span class="bi-en">${REACTIONS.base.obsEn}</span>` };
            renderUI();
          }
        }
      }

      // -------- ANIMASI R2: HCl + Zn --------
      if (state.mode === "metal") {
        if (state.animActive) {
          state.animT = Math.min(1, state.animT + dt * 0.62);
          const p = state.animT;
          if (state.step === 0) {
            znRibbon.position.set(0.0, 3.15 - p * 2.02, 0.0);
            if (p >= 1) {
              state.animActive = false;
              state.step = 1;
              state.feedback = { kind: "success", title: `Pembuakan Gas Cergas Berlaku!<span class="bi-en">Vigorous Effervescence Occurs!</span>`, text: `Pita zink bertindak balas dengan HCl membebaskan gelembung gas tidak berwarna. Uji gas dengan kayu uji menyala!<span class="bi-en">Zinc ribbon reacts with HCl releasing colourless gas bubbles. Test the gas with a burning wooden splinter!</span>` };
              renderUI();
            }
          } else if (state.step === 1) {
            splint2.group.position.lerpVectors(splintHome, new THREE.Vector3(0.06, 2.95, 0.04), Math.min(1, p * 1.6));
            if (p >= 0.62 && !state.popFired) {
              state.popFired = true;
              splint2.setMode("pop");
              popBanner.classList.add("show");
            }
            if (p >= 1) {
              state.animActive = false;
              state.step = 2;
              state.completed.metal = true;
              znTubeSign.setText("GAS HIDROGEN / H₂ GAS!", "Bunyi 'POP!' / 'POP!' Sound", "#34d399");
              state.feedback = { kind: "success", title: `💥 BUNYI 'POP!' — Gas Hidrogen (H₂) Disahkan!<span class="bi-en">'POP!' Sound — Hydrogen Gas (H₂) Confirmed!</span>`, text: `${REACTIONS.metal.obs}<span class="bi-en">${REACTIONS.metal.obsEn}</span>` };
              renderUI();
            }
          }
        }
        if (state.step >= 1) {
          znRibbon.scale.set(0.72, 0.75, 0.72);
          tubeZn.bubbles.forEach((b) => {
            b.visible = true;
            b.userData.p = (b.userData.p + dt * 1.15) % 1;
            b.position.set(b.userData.ox, 0.25 + b.userData.p * (tubeZn.h + 0.12), b.userData.oz);
          });
        }
        splint2.updateSplint(elapsed, dt);
      }

      // -------- ANIMASI R3: HNO3 + CaCO3 --------
      if (state.mode === "carbonate") {
        if (state.animActive) {
          state.animT = Math.min(1, state.animT + dt * 0.55);
          const p = state.animT;
          if (state.step === 0) {
            if (p >= 1) {
              state.animActive = false;
              state.step = 1;
              state.feedback = { kind: "success", title: `Pembuakan Gas CO₂ Cergas Berlaku!<span class="bi-en">Vigorous Effervescence of CO₂ Gas Occurs!</span>`, text: `Klik Langkah 2 untuk memerhatikan aliran gas CO₂ melalui salur penghantar ke dalam air kapur jernih.<span class="bi-en">Click Step 2 to observe the flow of CO₂ gas through the delivery tube into clear limewater.</span>` };
              renderUI();
            }
          } else if (state.step === 1) {
            tmpCol.copy(clearColor).lerp(milkyLimeColor, p);
            tubeLime.liqMat.color.copy(tmpCol);
            tubeLime.liqMat.opacity = 0.42 + p * 0.50;
            caco3Pile.scale.setScalar(Math.max(0.25, 1.0 - p * 0.65));
            if (p >= 1) {
              state.animActive = false;
              state.step = 2;
              state.completed.carbonate = true;
              lime3Sign.setText("AIR KAPUR KERUH / CLOUDY!", "Mendakan/Ppt CaCO₃ (CO₂)", "#34d399");
              state.feedback = { kind: "success", title: `Air Kapur Menjadi Keruh — Gas CO₂ Disahkan!<span class="bi-en">Limewater Turns Cloudy — CO₂ Gas Confirmed!</span>`, text: `${REACTIONS.carbonate.obs}<span class="bi-en">${REACTIONS.carbonate.obsEn}</span>` };
              renderUI();
            }
          }
        }
        if (state.step >= 1) {
          tubeCarb.bubbles.forEach((b) => {
            b.visible = true;
            b.userData.p = (b.userData.p + dt * 1.2) % 1;
            b.position.set(b.userData.ox, 0.24 + b.userData.p * (tubeCarb.h + 0.1), b.userData.oz);
          });
          tubeLime.bubbles.forEach((b) => {
            b.visible = true;
            b.userData.p = (b.userData.p + dt * 0.9) % 1;
            b.position.set(b.userData.ox, 0.28 + b.userData.p * (tubeLime.h * 0.85), b.userData.oz);
          });
        }
      }

      // HUD
      hudK.textContent = `${REACTIONS[state.mode].code.toUpperCase()} / ${REACTIONS[state.mode].codeEn.toUpperCase()}`;
      hudV.textContent = state.mode === "base" ? "H₂SO₄ + CuO" : (state.mode === "metal" ? "HCl + Zn (H₂)" : "HNO₃ + CaCO₃ (CO₂)");

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.pos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.target, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    resetMode("base");
    rafId = requestAnimationFrame(animate);

    function onResize() {
      const w = Math.max(280, stageWrap.clientWidth || 560);
      const h = Math.max(300, stageWrap.clientHeight || 465);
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

  global.KIMIA_ACID_CHEM_3D = {
    mountAcidChemLab3D
  };
})(window);
