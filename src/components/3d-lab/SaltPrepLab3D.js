/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Interaktif Eksperimen Wajib T4 Bab 6
   Penyediaan Garam Terlarutkan: Kuprum(II) Sulfat (CuSO₄·5H₂O)
   Kimia Tingkatan 4 KSSM — Bab 6: Asid, Bes dan Garam (SP 6.9.2 / Akt 6.20)
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const OrbitControls = THREE && THREE.OrbitControls;
  const APP = global.KIMIA_APPARATUS_3D;

  if (!THREE || !OrbitControls || !APP) {
    console.error("SaltPrepLab3D: Three.js / OrbitControls / ApparatusLibrary belum dimuatkan.");
    return;
  }

  const {
    createStudioEnvironment,
    createLabBench,
    createBeaker,
    createBunsenBurner,
    createTripodAndGauze,
    createConicalFlask,
    createMeasuringCylinder,
    createDropletMesh,
    createGlassRod,
    createFilterFunnel,
    createFilterPaper,
    createEvaporatingDish,
    createAutoLabHand,
    createLabelSign,
    disposeObject3D
  } = APP;

  const COLOR_CLEAR = new THREE.Color(0xeef6ff);
  const COLOR_BLUE_1 = new THREE.Color(0x7dd3fc);
  const COLOR_BLUE_2 = new THREE.Color(0x38bdf8);
  const COLOR_BLUE_3 = new THREE.Color(0x0284c7);
  const COLOR_BLUE_DEEP = new THREE.Color(0x0369a1);

  const STEP_META = [
    {
      num: 1,
      short: "Panaskan H₂SO₄",
      shortEn: "Warm H₂SO₄",
      title: "Langkah 1: Sukat 50.0 cm³ H₂SO₄ 1.0 mol dm⁻³ & Panaskan Perlahan",
      titleEn: "Step 1: Measure 50.0 cm³ of 1.0 mol dm⁻³ H₂SO₄ & Warm Gently",
      desc: "Tuangkan 50.0 cm³ asid sulfurik 1.0 mol dm⁻³ ke dalam bikar di atas kasa dawai, kemudian panaskan perlahan menggunakan penunu Bunsen (padamkan api sebelum mendidih).",
      descEn: "Pour 50.0 cm³ of 1.0 mol dm⁻³ sulphuric acid into a beaker on wire gauze, then warm gently using a Bunsen burner (turn off the flame before it boils)."
    },
    {
      num: 2,
      short: "Tambah CuO",
      shortEn: "Add CuO",
      title: "Langkah 2: Tambah Serbuk Hitam CuO Secara Berlebihan Sambil Kacau",
      titleEn: "Step 2: Add Black CuO Powder in Excess While Stirring",
      desc: "Klik spatula serbuk kuprum(II) oksida (CuO) sedikit demi sedikit sambil mengacau dengan rod kaca sehingga larutan bertukar biru dan serbuk hitam CuO berlebihan tidak larut lagi di dasar bikar.",
      descEn: "Click the spatula of copper(II) oxide (CuO) powder bit by bit while stirring with a glass rod until the solution turns blue and excess black CuO powder no longer dissolves at the bottom of the beaker."
    },
    {
      num: 3,
      short: "Penurasan",
      shortEn: "Filtration",
      title: "Langkah 3: Turaskan Campuran (Asingkan Baki CuO & Hasil Turasan CuSO₄)",
      titleEn: "Step 3: Filter the Mixture (Separate CuO Residue & CuSO₄ Filtrate)",
      desc: "Lipat kertas turas ke dalam corong turas di atas kelalang kon dan tuang campuran panas. Baki turasan hitam (CuO berlebihan) tertinggal pada kertas turas manakala hasil turasan biru jernih (CuSO₄) dikumpul di bawah.",
      descEn: "Fold the filter paper into the filter funnel over the conical flask and pour the hot mixture. The black residue (excess CuO) remains on the filter paper while the clear blue filtrate (CuSO₄) is collected below."
    },
    {
      num: 4,
      short: "Sejat hingga Tepu",
      shortEn: "Evaporate to Sat.",
      title: "Langkah 4: Sejatkan Hasil Turasan hingga 1/3 Isi Padu & Uji Ketepuan",
      titleEn: "Step 4: Evaporate Filtrate to 1/3 Volume & Test for Saturation",
      desc: "Pindahkan hasil turasan biru ke dalam mangkuk penyejat dan panaskan perlahan sehingga isi padu berkurang kepada satu pertiga (tepu). Celupkan rod kaca untuk mengesahkan hablur halus mula terbentuk.",
      descEn: "Transfer the blue filtrate into an evaporating dish and heat gently until the volume decreases to one-third (saturated). Dip a glass rod to confirm tiny crystals start to form."
    },
    {
      num: 5,
      short: "Penghabluran",
      shortEn: "Crystallisation",
      title: "Langkah 5: Sejukkan Larutan Tepu pada Suhu Bilik (Penghabluran)",
      titleEn: "Step 5: Cool Saturated Solution at Room Temperature (Crystallisation)",
      desc: "Padamkan api penunu Bunsen dan biarkan larutan tepu menyejuk ke suhu bilik supaya hablur rombus biru kuprum(II) sulfat terhidrat (CuSO₄·5H₂O) terbentuk.",
      descEn: "Turn off the Bunsen burner and allow the saturated solution to cool to room temperature so that blue rhombic crystals of hydrated copper(II) sulphate (CuSO₄·5H₂O) form."
    },
    {
      num: 6,
      short: "Turas & Kering",
      shortEn: "Filter & Dry",
      title: "Langkah 6: Turas Hablur, Bilas Air Suling & Keringkan antara Kertas Turas",
      titleEn: "Step 6: Filter Crystals, Rinse with Distilled Water & Dry Between Filter Papers",
      desc: "Turaskan hablur biru, bilas dengan sedikit air suling untuk menyingkirkan bendasing larut, dan tekan perlahan di antara dua keping kertas turas kering.",
      descEn: "Filter the blue crystals, rinse with a little distilled water to remove soluble impurities, and press gently between two pieces of dry filter paper."
    }
  ];

  function mountSaltPrepLab3D(container) {
    if (!container) return () => {};

    let webglOk = true;
    try {
      const tc = document.createElement("canvas");
      if (!(tc.getContext("webgl2") || tc.getContext("webgl"))) webglOk = false;
    } catch (_) {
      webglOk = false;
    }
    if (!webglOk) {
      container.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ WebGL Tidak Disokong pada Pelayar Ini<span class="bi-en">WebGL Is Not Supported on This Browser</span></strong>
            <p>Sila aktifkan Hardware Acceleration atau gunakan pelayar moden untuk menjalankan Simulasi Makmal 3D.<span class="bi-en">Please enable Hardware Acceleration or use a modern browser to run the 3D Virtual Lab Simulation.</span></p>
          </div>
        </div>
      `;
      return () => {};
    }

    // ==================== BINA HTML / HUD ====================
    container.innerHTML = `
      <div class="sim-dark-stage tit3d-shell stack-md">
        <div class="tit3d-topbar">
          <div class="tit3d-title-wrap">
            <div class="tit3d-badges">
              <span class="hero-pill pill-lime">EKSPERIMEN WAJIB T4 BAB 6 • 3D <em class="bi-en-inline">COMPULSORY EXP F4 CH 6</em></span>
              <span class="hero-pill pill-white">Garam Terlarutkan (CuSO₄·5H₂O) <em class="bi-en-inline">Soluble Salt</em></span>
              <span class="hero-pill pill-pink" id="s3StepBadge">Langkah 1 / 6 <em class="bi-en-inline">Step 1 / 6</em></span>
            </div>
            <h4 class="tit3d-heading">Penyediaan Garam Terlarutkan: Kuprum(II) Sulfat (CuO + H₂SO₄)<span class="bi-en">Preparation of a Soluble Salt: Copper(II) Sulphate (CuO + H₂SO₄)</span></h4>
          </div>

          <div class="tit3d-cam-bar" role="group" aria-label="Pratetap Kamera 3D">
            <button type="button" class="btn btn-sm btn-brand s3-cam-btn active" data-cam="overview" id="s3CamOverview">
              🖥️ Pandangan Meja <em class="bi-en-inline">Bench View</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark s3-cam-btn" data-cam="filtration" id="s3CamFilter">
              🧪 Zum Penurasan <em class="bi-en-inline">Filtration</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark s3-cam-btn" data-cam="crystal" id="s3CamCrystal">
              💎 Zum Penghabluran <em class="bi-en-inline">Crystallisation</em>
            </button>
          </div>
        </div>

        <!-- Bar 6 Langkah KSSM -->
        <div class="tit3d-stepper s3-stepper-6" id="s3Stepper" aria-label="Prosedur 6 Langkah Penyediaan Garam"></div>

        <!-- Susun Atur Utama -->
        <div class="tit3d-layout">
          <!-- KIRI: Viewport 3D -->
          <div class="tit3d-viewport-col stack-sm">
            <div class="tit3d-viewport-wrap" id="s3ViewportWrap">
              <div class="tit3d-canvas-host" id="s3CanvasHost"></div>

              <div class="e3-fx-badge hidden" id="s3FxBadge"></div>
              <div class="tit3d-hover-tip hidden" id="s3HoverTip"></div>

              <div class="tit3d-orbit-hint">
                <span>🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik terus radas 3D atau guna butang kawalan <em class="bi-en-inline">Drag to orbit • Scroll/Pinch to zoom • Click 3D apparatus or control buttons</em></span>
              </div>
            </div>

            <!-- Readouts Langsung -->
            <div class="readout-row three tit3d-readouts">
              <div class="readout-card">
                <span>SUHU LARUTAN <em class="bi-en-inline">TEMP</em></span>
                <strong id="s3TempReadout" style="color:#38bdf8;">28.0 °C</strong>
              </div>
              <div class="readout-card">
                <span>WARNA &amp; STATUS <em class="bi-en-inline">COLOUR &amp; STATUS</em></span>
                <strong id="s3ColorReadout" style="color:#cbd5e1;">Bikar Kosong / Empty Beaker</strong>
              </div>
              <div class="readout-card">
                <span>ISI PADU / HABLUR <em class="bi-en-inline">VOL / CRYSTALS</em></span>
                <strong id="s3VolReadout" style="color:#34d399;">0.0 cm³</strong>
              </div>
            </div>
          </div>

          <!-- KANAN: Kawalan Langkah & Status Pemerhatian -->
          <div class="tit3d-control-col stack-sm">
            <div class="tit3d-alert hidden" id="s3AlertBox" role="alert"></div>

            <div class="sim-subpanel tit3d-step-card stack-sm">
              <div class="tit3d-step-head">
                <span class="micro-label" style="color:#38bdf8;" id="s3StepKicker">PROSEDUR KSSM • LANGKAH 1 <em class="bi-en-inline">STEP 1</em></span>
                <h5 id="s3StepTitle" class="tit3d-step-title"></h5>
              </div>
              <p id="s3StepDesc" class="tit3d-step-desc"></p>
              <div id="s3ActionArea" class="stack-sm"></div>
            </div>

            <!-- Log Pemerhatian Berperingkat -->
            <div class="sim-subpanel stack-sm">
              <div class="tit3d-table-head">
                <span class="micro-label" style="color:#6ee7b7;">PEMERHATIAN LANGSUNG EKSPERIMEN <em class="bi-en-inline">LIVE EXPERIMENT OBSERVATIONS</em></span>
                <button type="button" class="btn btn-dark btn-sm" id="s3ResetBtn">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <div class="s3-obs-list" id="s3ObsList"></div>
            </div>
          </div>
        </div>

        <!-- Kad Rumusan Lengkap (Langkah 6 selesai) -->
        <div class="sim-subpanel tit3d-summary-card hidden" id="s3SummaryCard"></div>
      </div>
    `;

    // ==================== RUJUKAN DOM ====================
    const canvasHost = container.querySelector("#s3CanvasHost");
    const viewportWrap = container.querySelector("#s3ViewportWrap");
    const fxBadge = container.querySelector("#s3FxBadge");
    const hoverTip = container.querySelector("#s3HoverTip");
    const stepperEl = container.querySelector("#s3Stepper");
    const alertBox = container.querySelector("#s3AlertBox");
    const stepBadge = container.querySelector("#s3StepBadge");
    const stepKicker = container.querySelector("#s3StepKicker");
    const stepTitle = container.querySelector("#s3StepTitle");
    const stepDesc = container.querySelector("#s3StepDesc");
    const actionArea = container.querySelector("#s3ActionArea");
    const tempReadout = container.querySelector("#s3TempReadout");
    const colorReadout = container.querySelector("#s3ColorReadout");
    const volReadout = container.querySelector("#s3VolReadout");
    const obsList = container.querySelector("#s3ObsList");
    const summaryCard = container.querySelector("#s3SummaryCard");
    const camButtons = Array.from(container.querySelectorAll(".s3-cam-btn"));

    // ==================== ENJIN THREE.JS ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);
    scene.fog = new THREE.Fog(0x0b1324, 16, 34);

    const initW = Math.max(300, canvasHost.clientWidth || 640);
    const initH = Math.max(300, canvasHost.clientHeight || 460);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 60);
    camera.position.set(0.25, 4.35, 9.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    canvasHost.appendChild(renderer.domElement);

    const envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.9));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(5, 11, 7);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xbae6fd, 0.65);
    fillLight.position.set(-6, 6, 4);
    scene.add(fillLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = 1.3;
    controls.maxDistance = 16;
    controls.target.set(0.1, 1.55, 0.1);
    controls.update();

    // ==================== BINA SEMUA RADAS 3D (GUNA SEMULA APPARATUSLIBRARY) ====================
    scene.add(createLabBench());

    // 1. Stesen Pemanasan (Kiri): Tungku Kaki Tiga + Kasa Dawai + Penunu Bunsen
    const HEAT_X = -2.35;
    const HEAT_Z = -0.10;
    const tripod = createTripodAndGauze();
    tripod.group.position.set(HEAT_X, 0, HEAT_Z);
    scene.add(tripod.group);

    const bunsen = createBunsenBurner();
    bunsen.group.position.set(HEAT_X, 0, HEAT_Z);
    scene.add(bunsen.group);

    // Bikar Tindak Balas (guna semula createBeaker tanpa label — berada di atas kasa dawai semasa Langkah 1–2)
    const BEAKER_GAUZE_POS = new THREE.Vector3(HEAT_X, tripod.topY, HEAT_Z);
    const BEAKER_REST_POS = new THREE.Vector3(-0.95, 0.0, 1.35);
    const reactionBeaker = createBeaker("", "", 0xeef6ff);
    reactionBeaker.group.position.copy(BEAKER_GAUZE_POS);
    reactionBeaker.setLiquidState(0, COLOR_CLEAR, 0.34);
    scene.add(reactionBeaker.group);

    // 2. Stesen Penurasan (Tengah): Kelalang Kon + Corong Turas + Kertas Turas
    const FLASK_POS = new THREE.Vector3(0.25, 0.0, 0.10);
    const conicalFlask = createConicalFlask();
    conicalFlask.group.position.copy(FLASK_POS);
    scene.add(conicalFlask.group);

    const FUNNEL_REST_POS = new THREE.Vector3(0.25, 0.0, -1.25);
    const FUNNEL_FLASK_POS = new THREE.Vector3(0.25, 1.24, 0.10);
    const filterFunnel = createFilterFunnel();
    filterFunnel.group.position.copy(FUNNEL_REST_POS);
    scene.add(filterFunnel.group);

    const filterPaper = createFilterPaper();
    filterPaper.group.position.copy(FUNNEL_FLASK_POS);
    filterPaper.group.visible = false;
    scene.add(filterPaper.group);

    // 3. Stesen Mangkuk Penyejat & Rod Kaca
    const DISH_REST_POS = new THREE.Vector3(1.18, 0.0, 1.35);
    const DISH_GAUZE_POS = new THREE.Vector3(HEAT_X, tripod.topY, HEAT_Z);
    const evapDish = createEvaporatingDish();
    evapDish.group.position.copy(DISH_REST_POS);
    scene.add(evapDish.group);

    const ROD_REST_POS = new THREE.Vector3(-0.75, 0.05, -0.95);
    const glassRod = createGlassRod();
    glassRod.group.position.copy(ROD_REST_POS);
    glassRod.group.rotation.z = Math.PI / 2;
    scene.add(glassRod.group);

    // 4. Stesen Bahan (Kanan): Silinder Penyukat 50 cm³ H₂SO₄ + Balang Serbuk Hitam CuO & Spatula
    const CYL_REST_POS = new THREE.Vector3(2.35, 0.0, -0.65);
    const cylAcid = createMeasuringCylinder(50, "H₂SO₄", "1.0 M", 0xbae6fd);
    cylAcid.group.position.copy(CYL_REST_POS);
    cylAcid.setFillFraction(0.92);
    scene.add(cylAcid.group);

    // Balang Serbuk Hitam CuO + Spatula (ringkas menggunakan createBeaker + spatula prosedural)
    const cuoJar = createBeaker("CuO", "Serbuk/Powder", 0x111827);
    cuoJar.group.position.set(2.85, 0.0, 0.55);
    cuoJar.setLiquidState(0.58, new THREE.Color(0x0f172a), 0.98);
    scene.add(cuoJar.group);

    const spatulaGroup = new THREE.Group();
    const spatMetal = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.88 });
    const spatStem = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.35, 0.02), spatMetal);
    spatStem.position.y = 0.68;
    spatulaGroup.add(spatStem);
    const spatScoop = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.22, 12, 1, false, 0, Math.PI), spatMetal);
    spatScoop.position.set(0, 0.06, 0.03);
    spatulaGroup.add(spatScoop);
    const spatPowder = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.95 })
    );
    spatPowder.scale.set(1.0, 0.65, 1.0);
    spatPowder.position.set(0, 0.08, 0.04);
    spatulaGroup.add(spatPowder);
    const SPAT_REST_POS = new THREE.Vector3(2.85, 0.58, 0.55);
    spatulaGroup.position.copy(SPAT_REST_POS);
    spatulaGroup.rotation.z = -0.22;
    scene.add(spatulaGroup);

    // 5. Pad Pengeringan 2 Keping Kertas Turas + Hablur Kering (kelihatan pada Langkah 6)
    const dryingPadGroup = new THREE.Group();
    dryingPadGroup.position.set(2.48, 0.02, 1.52);
    const sheetMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88 });
    const botSheet = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.014, 32), sheetMat);
    dryingPadGroup.add(botSheet);

    const topSheet = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.014, 32), sheetMat);
    topSheet.position.set(0, 0.45, 0);
    topSheet.visible = false;
    dryingPadGroup.add(topSheet);

    const dryCrysGroup = new THREE.Group();
    const dryCrysMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      roughness: 0.08,
      metalness: 0.14,
      clearcoat: 1.0,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35
    });
    const dcGeo = new THREE.OctahedronGeometry(0.095, 0);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const r = i < 4 ? 0.08 : 0.22 + (i % 3) * 0.08;
      const cm = new THREE.Mesh(dcGeo, dryCrysMat);
      cm.scale.set(1.3, 0.6, 0.85);
      cm.position.set(Math.cos(a) * r, 0.055 + (i % 2) * 0.015, Math.sin(a) * r);
      cm.rotation.set(0.3, i * 0.6, 0.2);
      dryCrysGroup.add(cm);
    }
    dryingPadGroup.add(dryCrysGroup);
    dryingPadGroup.visible = false;
    scene.add(dryingPadGroup);

    // Titisan hasil turasan biru yang menitis dari corong ke kelalang kon
    const dripDrops = [];
    for (let i = 0; i < 6; i++) {
      const dm = createDropletMesh(0x0284c7, 0.032);
      scene.add(dm);
      dripDrops.push({ mesh: dm, active: false, y: 0, vy: 0 });
    }

    // ==================== PAPAN LABEL 3D BERKONTRAS TINGGI ====================
    const signHeat = createLabelSign("Pemanasan / Heating", "Bikar / Mangkuk Penyejat", { width: 1.58, height: 0.38, borderColor: "#f97316" });
    signHeat.mesh.position.set(HEAT_X, 0.24, 1.28);
    signHeat.mesh.rotation.x = -0.40;
    scene.add(signHeat.mesh);

    const signFilter = createLabelSign("Penurasan / Filtration", "Corong + Kelalang Kon", { width: 1.62, height: 0.38, borderColor: "#38bdf8" });
    signFilter.mesh.position.set(0.25, 0.22, 1.18);
    signFilter.mesh.rotation.x = -0.44;
    scene.add(signFilter.mesh);

    const signDish = createLabelSign("Mangkuk Penyejat / Dish", "Sejat & Hablur / Evap. & Cryst.", { width: 1.42, height: 0.36, borderColor: "#0ea5e9" });
    signDish.mesh.position.set(1.18, 0.22, 2.08);
    signDish.mesh.rotation.x = -0.42;
    scene.add(signDish.mesh);

    const signAcid = createLabelSign("H₂SO₄ 1.0 M", "Silinder / Cyl. 50.0 cm³", { width: 1.26, height: 0.36, borderColor: "#60a5fa" });
    signAcid.mesh.position.set(2.35, 2.48, -0.65);
    scene.add(signAcid.mesh);

    const signCuO = createLabelSign("Serbuk CuO / CuO Powder", "Tambah Berlebihan / Excess", { width: 1.38, height: 0.36, borderColor: "#94a3b8" });
    signCuO.mesh.position.set(2.85, 1.62, 0.55);
    scene.add(signCuO.mesh);

    const signRod = createLabelSign("Rod Kaca / Glass Rod", "Kacau & Uji / Stir & Test", { width: 1.12, height: 0.34, borderColor: "#34d399" });
    signRod.mesh.position.set(-0.75, 0.24, -1.38);
    signRod.mesh.rotation.x = -0.25;
    scene.add(signRod.mesh);

    // ==================== TANGAN MAKMAL BERSARUNG TANGAN 3D ====================
    const autoHand = createAutoLabHand(scene, { scale: 0.76, side: "right" });

    // Objek klik raycast 3D
    const interactables = [
      { root: cylAcid.group, action: "pour_acid", tip: "Silinder 50 cm³ (H₂SO₄ 1.0 M) — Klik untuk tuang / Click to pour into beaker" },
      { root: bunsen.group, action: "toggle_burner", tip: "Penunu Bunsen / Bunsen Burner — Klik untuk nyala / padam api / Click to light / extinguish" },
      { root: cuoJar.group, action: "add_cuo", tip: "Serbuk CuO & Spatula / CuO Powder — Klik untuk tambah CuO / Click to add CuO" },
      { root: spatulaGroup, action: "add_cuo", tip: "Spatula CuO — Klik untuk tambah ke H₂SO₄ panas / Click to add to warm H₂SO₄" },
      { root: conicalFlask.group, action: "filter_step", tip: "Kelalang Kon & Corong Turas / Conical Flask & Funnel — Klik untuk turas / Click to filter" },
      { root: filterFunnel.group, action: "filter_step", tip: "Corong Turas / Filter Funnel — Klik untuk pasang kertas turas / Click to set up & filter" },
      { root: evapDish.group, action: "evap_click", tip: "Mangkuk Penyejat / Evaporating Dish — Klik untuk pindah / sejuk / Click to transfer / cool" },
      { root: glassRod.group, action: "test_sat", tip: "Rod Kaca / Glass Rod — Klik untuk uji ketepuan / Click to test saturation" }
    ];

    // ==================== KEADAAN SIMULASI 6 LANGKAH ====================
    const sim = {
      step: 1, // 1..6
      acidPoured: false,
      burnerLit: false,
      temp: 28.0,
      acidWarmed: false,
      cuoScoops: 0, // 0..4 (4 = berlebihan)
      funnelReady: false,
      filtered: false,
      inDish: false,
      evapVolFrac: 1.0, // 1.0 -> 0.33 (1/3 isi padu tepu)
      satTested: false,
      cooling: false,
      crystalProgress: 0.0, // 0..1
      crystalsFiltered: false,
      crystalsDried: false,
      busyAnim: null,
      camPreset: "overview",
      camTransition: null,
      obsLog: []
    };

    function addObs(txt) {
      if (!sim.obsLog.includes(txt)) sim.obsLog.push(txt);
    }

    // Daftar radas bagi tangan makmal 3D bersarung tangan
    autoHand.register(cylAcid.group, { offset: [0.32, 1.18, 0.08], rot: [0.08, 0.14, 0], pose: "grip", priority: 4 });
    autoHand.register(spatulaGroup, { offset: [0.04, 1.05, 0.05], rot: [0.08, 0.14, -0.06], pose: "pinch", priority: 5 });
    autoHand.register(glassRod.group, { offset: [0.04, 1.15, 0.05], rot: [0.10, 0.15, -0.08], pose: "pinch", priority: 5 });
    autoHand.register(reactionBeaker.group, { offset: [0.46, 0.62, 0.08], rot: [0.08, 0.14, 0], pose: "grip", priority: 4 });
    autoHand.register(conicalFlask.group, { offset: [0.26, 1.35, 0.06], rot: [0.10, 0.15, -0.06], pose: "grip", priority: 4 });
    autoHand.register(evapDish.group, { offset: [0.55, 0.22, 0.06], rot: [0.10, 0.14, 0], pose: "grip", priority: 4 });
    autoHand.register(filterFunnel.group, { offset: [0.22, 0.72, 0.06], rot: [0.10, 0.14, -0.06], pose: "pinch", priority: 3 });
    autoHand.register(topSheet, { offset: [0.35, 0.06, 0.06], rot: [0.22, 0.12, -0.10], pose: "press", priority: 5 });
    autoHand.register(bunsen.group, { offset: [0.26, 0.52, 0.12], rot: [0.12, 0.18, -0.08], pose: "press", scale: 0.9, priority: 3 });

    // ==================== KAMERA (3 PRATETAP) ====================
    function getCameraPose(preset) {
      const aspect = camera.aspect || 1;
      const narrowBoost = aspect < 1.15 ? 1.18 / Math.max(0.72, aspect) : 1.0;

      if (preset === "filtration") {
        return {
          pos: new THREE.Vector3(0.25, 2.30, 3.45 * Math.min(1.25, narrowBoost)),
          target: new THREE.Vector3(0.25, 1.32, 0.10),
          fov: 33
        };
      }
      if (preset === "crystal") {
        const focusP = sim.crystalsDried ? dryingPadGroup.position : evapDish.group.position;
        return {
          pos: new THREE.Vector3(focusP.x + 0.12, focusP.y + 1.85, focusP.z + 2.05 * Math.min(1.22, narrowBoost)),
          target: new THREE.Vector3(focusP.x, focusP.y + 0.16, focusP.z),
          fov: 29
        };
      }
      return {
        pos: new THREE.Vector3(0.2, 4.35, 9.6 * Math.min(1.28, narrowBoost)),
        target: new THREE.Vector3(0.1, 1.55, 0.1),
        fov: 42
      };
    }

    function setCameraPreset(preset, instant = false) {
      sim.camPreset = preset;
      camButtons.forEach((b) => {
        const act = b.dataset.cam === preset;
        b.classList.toggle("active", act);
        b.classList.toggle("btn-brand", act);
        b.classList.toggle("btn-dark", !act);
      });
      const pose = getCameraPose(preset);
      if (instant) {
        camera.position.copy(pose.pos);
        controls.target.copy(pose.target);
        camera.fov = pose.fov;
        camera.updateProjectionMatrix();
        controls.update();
        sim.camTransition = null;
        return;
      }
      sim.camTransition = {
        t: 0,
        dur: 0.65,
        fromPos: camera.position.clone(),
        toPos: pose.pos,
        fromTarget: controls.target.clone(),
        toTarget: pose.target,
        fromFov: camera.fov,
        toFov: pose.fov
      };
    }

    camButtons.forEach((b) => b.addEventListener("click", () => setCameraPreset(b.dataset.cam)));

    // ==================== AMARAN & FX ====================
    let alertTimer = null;
    function showAlert(msg, kind = "warn") {
      alertBox.className = `tit3d-alert ${kind}`;
      alertBox.innerHTML = msg;
      alertBox.classList.remove("hidden");
      if (alertTimer) clearTimeout(alertTimer);
      if (kind !== "error") alertTimer = setTimeout(() => alertBox.classList.add("hidden"), 6500);
    }
    function hideAlert() { alertBox.classList.add("hidden"); }

    let fxTimer = null;
    function showFx(msg, colorCss) {
      fxBadge.textContent = msg;
      fxBadge.style.borderColor = colorCss;
      fxBadge.style.color = colorCss;
      fxBadge.classList.remove("hidden");
      if (fxTimer) clearTimeout(fxTimer);
      fxTimer = setTimeout(() => fxBadge.classList.add("hidden"), 3000);
    }

    function spawnDrip(x, y, z, colorHex = 0x0284c7) {
      const slot = dripDrops.find((d) => !d.active);
      if (!slot) return;
      slot.active = true;
      slot.y = y;
      slot.vy = -1.0;
      slot.mesh.position.set(x, y, z);
      slot.mesh.material.color.setHex(colorHex);
      slot.mesh.visible = true;
    }

    // ==================== ANIMASI PROSEDURAL 6 LANGKAH ====================
    function runPourAcidAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const pourPos = new THREE.Vector3(HEAT_X + 0.65, tripod.topY + 1.55, HEAT_Z);
      sim.busyAnim = {
        t: 0,
        dur: 1.4,
        onUpdate(p) {
          if (p < 0.3) {
            cylAcid.group.position.lerpVectors(CYL_REST_POS, pourPos, p / 0.3);
            cylAcid.group.rotation.z = (p / 0.3) * 0.4;
          } else if (p < 0.72) {
            const k = (p - 0.3) / 0.42;
            cylAcid.group.position.copy(pourPos);
            cylAcid.group.rotation.z = 0.4 + k * 0.95;
            cylAcid.setFillFraction(0.92 * (1 - k));
            reactionBeaker.setLiquidState(k * 0.85, COLOR_CLEAR, 0.36);
          } else {
            const k = (p - 0.72) / 0.28;
            cylAcid.group.position.lerpVectors(pourPos, CYL_REST_POS, k);
            cylAcid.group.rotation.z = (1 - k) * 1.35;
          }
        },
        onDone() {
          cylAcid.group.position.copy(CYL_REST_POS);
          cylAcid.group.rotation.set(0, 0, 0);
          cylAcid.setFillFraction(0);
          reactionBeaker.setLiquidState(0.85, COLOR_CLEAR, 0.36);
          sim.acidPoured = true;
          addObs("Langkah 1: 50.0 cm³ asid sulfurik (H₂SO₄) 1.0 mol dm⁻³ tidak berwarna dituangkan ke dalam bikar.<span class=\"bi-en\">Step 1: 50.0 cm³ of colourless 1.0 mol dm⁻³ sulphuric acid (H₂SO₄) is poured into the beaker.</span>");
          showAlert("🔥 50.0 cm³ H₂SO₄ telah dituangkan ke bikar atas kasa dawai. Sekarang klik <strong>Nyalakan Penunu Bunsen</strong> untuk memanaskan asid perlahan-lahan (jangan sampai mendidih!).<span class=\"bi-en\">50.0 cm³ of H₂SO₄ has been poured into the beaker on the wire gauze. Now click <strong>Light Bunsen Burner</strong> to warm the acid gently (do not boil!).</span>", "info");
          renderUI();
        }
      };
      renderUI();
    }

    function runAddCuoScoopAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const nextScoop = sim.cuoScoops + 1;
      const overBeaker = new THREE.Vector3(HEAT_X + 0.12, tripod.topY + 1.35, HEAT_Z);
      const colors = [COLOR_CLEAR, COLOR_BLUE_1, COLOR_BLUE_2, COLOR_BLUE_3, COLOR_BLUE_DEEP];
      const prevCol = colors[Math.min(4, sim.cuoScoops)];
      const nextCol = colors[Math.min(4, nextScoop)];

      // Alihkan rod kaca ke dalam bikar untuk mengacau
      glassRod.group.rotation.set(0.16, 0, 0.14);

      sim.busyAnim = {
        t: 0,
        dur: 1.5,
        onUpdate(p) {
          if (p < 0.35) {
            const k = p / 0.35;
            spatulaGroup.position.lerpVectors(SPAT_REST_POS, overBeaker, k);
            spatulaGroup.rotation.z = -0.22 + k * 0.4;
          } else if (p < 0.6) {
            const k = (p - 0.35) / 0.25;
            spatulaGroup.position.copy(overBeaker);
            spatulaGroup.rotation.z = 0.18 + Math.sin(k * Math.PI) * 1.1;
          } else {
            const k = (p - 0.6) / 0.4;
            spatulaGroup.position.lerpVectors(overBeaker, SPAT_REST_POS, k);
            spatulaGroup.rotation.z = -0.22;
            // Rod kaca mengacau secara membulat dalam bikar!
            const ang = k * Math.PI * 4;
            glassRod.group.position.set(HEAT_X + Math.cos(ang) * 0.16, tripod.topY + 0.12, HEAT_Z + Math.sin(ang) * 0.16);
            const c = prevCol.clone().lerp(nextCol, k);
            reactionBeaker.setLiquidState(0.85, c, 0.45 + nextScoop * 0.08);
            if (nextScoop >= 4) reactionBeaker.setExcessPowder(k);
          }
        },
        onDone() {
          spatulaGroup.position.copy(SPAT_REST_POS);
          spatulaGroup.rotation.z = -0.22;
          glassRod.group.position.copy(ROD_REST_POS);
          glassRod.group.rotation.set(0, 0, Math.PI / 2);

          sim.cuoScoops = nextScoop;
          reactionBeaker.setLiquidState(0.85, nextCol, 0.45 + nextScoop * 0.08);

          if (sim.cuoScoops < 4) {
            showAlert(
              `🧪 Spatula ${sim.cuoScoops}/4 ditambah &amp; dikacau! Larutan bertukar semakin <strong>biru</strong> dan semua serbuk hitam CuO larut. Teruskan menambah CuO sedikit demi sedikit sehingga <strong>berlebihan</strong>.<span class="bi-en">Spatula ${sim.cuoScoops}/4 added &amp; stirred! The solution turns deeper <strong>blue</strong> and all black CuO powder dissolves. Keep adding CuO bit by bit until it is in <strong>excess</strong>.</span>`,
              "info"
            );
          } else {
            reactionBeaker.setExcessPowder(1.0);
            sim.step = 3;
            addObs("Langkah 2: Larutan tidak berwarna bertukar menjadi biru (larutan CuSO₄) dan serbuk hitam CuO berlebihan mendap tidak larut di dasar bikar.<span class=\"bi-en\">Step 2: Colourless solution turns blue (CuSO₄ solution) and excess black CuO powder settles undissolved at the bottom of the beaker.</span>");
            showAlert(
              "✅ <strong>CuO Berlebihan Tercapai!</strong> Serbuk hitam CuO tidak larut lagi di dasar bikar (menandakan semua H₂SO₄ telah bertindak balas lengkap). Teruskan ke <strong>Langkah 3: Penurasan</strong>.<span class=\"bi-en\"><strong>Excess CuO Reached!</strong> Black CuO powder no longer dissolves at the bottom of the beaker (indicating all H₂SO₄ has completely reacted). Proceed to <strong>Step 3: Filtration</strong>.</span>",
              "success"
            );
          }
          renderUI();
        }
      };
      renderUI();
    }

    function runFiltrationAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      setCameraPreset("filtration");
      const pourPos = new THREE.Vector3(0.95, 2.75, 0.10);
      let dripAcc = 0;

      sim.busyAnim = {
        t: 0,
        dur: 2.2,
        onUpdate(p, dt) {
          if (p < 0.25) {
            const k = p / 0.25;
            reactionBeaker.group.position.lerpVectors(BEAKER_GAUZE_POS, pourPos, k);
            reactionBeaker.group.rotation.z = k * 0.45;
          } else if (p < 0.78) {
            const k = (p - 0.25) / 0.53;
            reactionBeaker.group.position.copy(pourPos);
            reactionBeaker.group.rotation.z = 0.45 + k * 0.95;
            reactionBeaker.setLiquidState(0.85 * (1 - k), COLOR_BLUE_DEEP, 0.76);
            reactionBeaker.setExcessPowder(1 - k);
            filterPaper.setResidue(k);
            conicalFlask.setLiquidVolume(k * 45.0);
            conicalFlask.setLiquidAppearance(COLOR_BLUE_3, 0.74);
            dripAcc += dt;
            if (dripAcc > 0.14) {
              dripAcc = 0;
              spawnDrip(0.25, 1.32, 0.10, 0x0284c7);
            }
          } else {
            const k = (p - 0.78) / 0.22;
            reactionBeaker.group.position.lerpVectors(pourPos, BEAKER_REST_POS, k);
            reactionBeaker.group.rotation.z = (1 - k) * 1.4;
          }
        },
        onDone() {
          reactionBeaker.group.position.copy(BEAKER_REST_POS);
          reactionBeaker.group.rotation.set(0, 0, 0);
          reactionBeaker.setLiquidState(0, COLOR_CLEAR, 0.34);
          reactionBeaker.setExcessPowder(0);
          filterPaper.setResidue(1.0);
          conicalFlask.setLiquidVolume(45.0);
          conicalFlask.setLiquidAppearance(COLOR_BLUE_3, 0.76);
          sim.filtered = true;
          sim.step = 4;
          addObs("Langkah 3: Baki turasan hitam (CuO berlebihan) tertinggal pada kertas turas; hasil turasan larutan biru jernih (CuSO₄) dikumpul dalam kelalang kon.<span class=\"bi-en\">Step 3: Black residue (excess CuO) remains on the filter paper; clear blue filtrate (CuSO₄ solution) is collected in the conical flask.</span>");
          showFx("✓ PENURASAN SELESAI / FILTRATION DONE: BAKI CuO + TURASAN BIRU", "#38bdf8");
          showAlert(
            "✅ <strong>Penurasan berjaya!</strong> Perhatikan baki hitam CuO berlebihan pada kertas turas dan larutan biru jernih CuSO₄ di dalam kelalang kon. Teruskan ke <strong>Langkah 4: Sejatkan hingga Tepu</strong>.<span class=\"bi-en\"><strong>Filtration successful!</strong> Observe the black excess CuO residue on the filter paper and the clear blue CuSO₄ filtrate in the conical flask. Proceed to <strong>Step 4: Evaporate to Saturation</strong>.</span>",
            "success"
          );
          renderUI();
        }
      };
      renderUI();
    }

    function runTransferToDishAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const pourPos = new THREE.Vector3(HEAT_X + 0.85, tripod.topY + 1.45, HEAT_Z);
      filterFunnel.group.position.copy(FUNNEL_REST_POS);
      filterPaper.group.visible = false;

      sim.busyAnim = {
        t: 0,
        dur: 1.5,
        onUpdate(p) {
          if (p < 0.35) {
            const k = p / 0.35;
            evapDish.group.position.lerpVectors(DISH_REST_POS, DISH_GAUZE_POS, k);
            conicalFlask.group.position.lerpVectors(FLASK_POS, pourPos, k);
          } else if (p < 0.75) {
            const k = (p - 0.35) / 0.4;
            evapDish.group.position.copy(DISH_GAUZE_POS);
            conicalFlask.group.position.copy(pourPos);
            conicalFlask.group.rotation.z = k * 1.25;
            conicalFlask.setLiquidVolume(45 * (1 - k));
            evapDish.setLiquidLevel(k);
          } else {
            const k = (p - 0.75) / 0.25;
            conicalFlask.group.position.lerpVectors(pourPos, FLASK_POS, k);
            conicalFlask.group.rotation.z = (1 - k) * 1.25;
          }
        },
        onDone() {
          evapDish.group.position.copy(DISH_GAUZE_POS);
          conicalFlask.group.position.copy(FLASK_POS);
          conicalFlask.group.rotation.set(0, 0, 0);
          conicalFlask.setLiquidVolume(0);
          evapDish.setLiquidLevel(1.0);
          sim.inDish = true;
          sim.evapVolFrac = 1.0;
          setCameraPreset("crystal");
          showAlert("🔥 Hasil turasan biru telah dipindahkan ke <strong>Mangkuk Penyejat</strong> di atas kasa dawai. Klik <strong>Nyalakan Penunu Bunsen</strong> untuk menyejat larutan sehingga 1/3 isi padu asal!<span class=\"bi-en\">The blue filtrate has been transferred into the <strong>Evaporating Dish</strong> on the wire gauze. Click <strong>Light Bunsen Burner</strong> to evaporate the solution to 1/3 of its original volume!</span>", "info");
          renderUI();
        }
      };
      renderUI();
    }

    function runSaturationRodTestAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const dipPos = new THREE.Vector3(HEAT_X, tripod.topY + 0.16, HEAT_Z);
      const liftPos = new THREE.Vector3(HEAT_X + 0.2, tripod.topY + 0.95, HEAT_Z + 0.2);
      glassRod.group.rotation.set(0.18, 0, -0.2);

      sim.busyAnim = {
        t: 0,
        dur: 1.7,
        onUpdate(p) {
          if (p < 0.35) {
            glassRod.group.position.lerpVectors(ROD_REST_POS, dipPos, p / 0.35);
          } else if (p < 0.78) {
            glassRod.group.position.lerpVectors(dipPos, liftPos, (p - 0.35) / 0.43);
            if (p > 0.45) glassRod.setCrystalTip(true);
          } else {
            glassRod.group.position.lerpVectors(liftPos, ROD_REST_POS, (p - 0.78) / 0.22);
          }
        },
        onDone() {
          glassRod.group.position.copy(ROD_REST_POS);
          glassRod.group.rotation.set(0, 0, Math.PI / 2);
          sim.satTested = true;
          sim.step = 5;
          addObs("Langkah 4: Larutan disejatkan hingga 1/3 isi padu; hablur halus terbentuk pada hujung rod kaca mengesahkan larutan telah tepu.<span class=\"bi-en\">Step 4: Solution is evaporated to 1/3 volume; tiny crystals form on the tip of the glass rod confirming the solution is saturated.</span>");
          showFx("💎 HABLUR PADA ROD KACA / CRYSTALS ON GLASS ROD → TEPU / SATURATED!", "#38bdf8");
          showAlert(
            "✅ <strong>Larutan tepu disahkan!</strong> Hablur halus terbentuk pada hujung rod kaca. Teruskan ke <strong>Langkah 5: Padamkan Api &amp; Sejukkan</strong> untuk penghabluran.<span class=\"bi-en\"><strong>Saturated solution confirmed!</strong> Tiny crystals form on the tip of the glass rod. Proceed to <strong>Step 5: Extinguish Flame &amp; Cool</strong> for crystallisation.</span>",
            "success"
          );
          renderUI();
        }
      };
      renderUI();
    }

    function runFilterAndDryCrystalsAnim(phase) {
      if (sim.busyAnim) return;
      hideAlert();
      if (phase === "filter_rinse") {
        setCameraPreset("filtration");
        filterFunnel.group.position.copy(FUNNEL_FLASK_POS);
        filterPaper.group.visible = true;
        filterPaper.setResidue(0);
        filterPaper.setBlueCrystals(0);
        const dishStart = evapDish.group.position.clone();
        const dishPour = new THREE.Vector3(0.88, 2.58, 0.10);
        let dripAcc = 0;

        sim.busyAnim = {
          t: 0,
          dur: 1.85,
          onUpdate(p, dt) {
            if (p < 0.25) {
              const k = p / 0.25;
              evapDish.group.position.lerpVectors(dishStart, dishPour, k);
              evapDish.group.rotation.z = k * 0.42;
            } else if (p < 0.78) {
              const k = (p - 0.25) / 0.53;
              evapDish.group.position.copy(dishPour);
              evapDish.group.rotation.z = 0.42 + k * 0.78;
              evapDish.setCrystalGrowth(1 - k);
              evapDish.setLiquidLevel(0.33 * (1 - k));
              filterPaper.setBlueCrystals(k);
              conicalFlask.setLiquidVolume(k * 14);
              conicalFlask.setLiquidAppearance(COLOR_BLUE_1, 0.55);
              dripAcc += dt;
              if (dripAcc > 0.18) {
                dripAcc = 0;
                spawnDrip(0.25, 1.32, 0.10, 0xbae6fd);
              }
            } else {
              const k = (p - 0.78) / 0.22;
              evapDish.group.position.lerpVectors(dishPour, DISH_REST_POS, k);
              evapDish.group.rotation.z = (1 - k) * 1.20;
            }
          },
          onDone() {
            evapDish.group.position.copy(DISH_REST_POS);
            evapDish.group.rotation.set(0, 0, 0);
            evapDish.setCrystalGrowth(0);
            evapDish.setLiquidLevel(0);
            filterPaper.setBlueCrystals(1.0);
            sim.crystalsFiltered = true;
            addObs("Langkah 6A: Hablur biru CuSO₄·5H₂O dituras keluar dan dibilas dengan sedikit air suling untuk menyingkirkan bendasing.<span class=\"bi-en\">Step 6A: Blue CuSO₄·5H₂O crystals are filtered out and rinsed with a little distilled water to remove impurities.</span>");
            showAlert("💧 Hablur biru telah dituras dan dibilas dengan sedikit air suling! Langkah terakhir: Klik <strong>Tekan &amp; Keringkan antara 2 Keping Kertas Turas Kering</strong>.<span class=\"bi-en\">The blue crystals have been filtered and rinsed with a little distilled water! Final step: Click <strong>Press &amp; Dry Between 2 Dry Filter Papers</strong>.</span>", "info");
            renderUI();
          }
        };
      } else {
        dryingPadGroup.visible = true;
        topSheet.visible = true;
        topSheet.position.y = 0.55;
        filterPaper.setBlueCrystals(0);
        sim.crystalsDried = true;
        setCameraPreset("crystal");

        sim.busyAnim = {
          t: 0,
          dur: 1.6,
          onUpdate(p) {
            if (p < 0.45) {
              topSheet.position.y = THREE.MathUtils.lerp(0.55, 0.10, p / 0.45);
            } else if (p < 0.7) {
              topSheet.position.y = 0.10;
            } else {
              const k = (p - 0.7) / 0.3;
              topSheet.position.y = THREE.MathUtils.lerp(0.10, 0.65, k);
              topSheet.position.x = k * 1.1;
            }
          },
          onDone() {
            topSheet.visible = false;
            topSheet.position.set(0, 0.45, 0);
            addObs("Langkah 6B: Hablur biru rombus CuSO₄·5H₂O tulen dikeringkan di antara dua keping kertas turas kering.<span class=\"bi-en\">Step 6B: Pure blue rhombic CuSO₄·5H₂O crystals are dried between two pieces of dry filter paper.</span>");
            showFx("💎 HABLUR BIRU TULEN / PURE BLUE CRYSTALS CuSO₄·5H₂O!", "#34d399");
            showAlert("🎉 <strong>Tahniah!</strong> Penyediaan garam terlarutkan kuprum(II) sulfat selesai sepenuhnya. Semak kad rumusan &amp; persamaan kimia di bawah!<span class=\"bi-en\"><strong>Congratulations!</strong> Preparation of the soluble salt copper(II) sulphate is completely finished. Check the summary card &amp; chemical equations below!</span>", "success");
            renderUI();
          }
        };
      }
      renderUI();
    }

    // ==================== PENGENDALI KETAT 6 LANGKAH ====================
    function handleAction(actionId) {
      if (sim.busyAnim) {
        showAlert("⏳ Sila tunggu animasi radas semasa selesai terlebih dahulu.<span class=\"bi-en\">Please wait for the current apparatus animation to finish first.</span>", "info");
        return;
      }

      if (actionId === "pour_acid") {
        if (sim.step !== 1 || sim.acidPoured) {
          return showAlert("ℹ️ 50.0 cm³ H₂SO₄ 1.0 mol dm⁻³ sudah disukat dan dituangkan ke dalam bikar.<span class=\"bi-en\">50.0 cm³ of 1.0 mol dm⁻³ H₂SO₄ has already been measured and poured into the beaker.</span>", "info");
        }
        runPourAcidAnim();
        return;
      }

      if (actionId === "toggle_burner") {
        if (sim.step === 1) {
          if (!sim.acidPoured) {
            return showAlert("⛔ Tuangkan <strong>50.0 cm³ H₂SO₄ 1.0 mol dm⁻³</strong> ke dalam bikar terlebih dahulu sebelum menyalakan penunu Bunsen!<span class=\"bi-en\">Pour <strong>50.0 cm³ of 1.0 mol dm⁻³ H₂SO₄</strong> into the beaker first before lighting the Bunsen burner!</span>", "error");
          }
          if (!sim.burnerLit) {
            sim.burnerLit = true;
            bunsen.setLit(true);
            autoHand.pulse(bunsen.group, 1.0);
            showAlert("🔥 Memanaskan H₂SO₄ secara perlahan... Padamkan api sebaik suhu mencapai <strong>60–70 °C</strong> (sebelum mendidih)!<span class=\"bi-en\">Warming H₂SO₄ gently... Turn off the flame once the temperature reaches <strong>60–70 °C</strong> (before boiling)!</span>", "info");
          } else {
            autoHand.pulse(bunsen.group, 0.95);
            if (sim.temp < 52) {
              sim.burnerLit = false;
              bunsen.setLit(false);
              return showAlert(`⚠️ Asid belum cukup hangat (${sim.temp.toFixed(1)} °C). Panaskan sekurang-kurangnya hingga ~60 °C supaya tindak balas dengan CuO lebih pantas!<span class="bi-en">Acid is not warm enough yet (${sim.temp.toFixed(1)} °C). Warm to at least ~60 °C so the reaction with CuO is faster!</span>`, "warn");
            }
            sim.burnerLit = false;
            bunsen.setLit(false);
            sim.acidWarmed = true;
            sim.step = 2;
            addObs(`Langkah 1B: Asid sulfurik dipanaskan perlahan hingga ${sim.temp.toFixed(1)} °C (tidak mendidih) untuk meningkatkan kadar tindak balas.<span class="bi-en">Step 1B: Sulphuric acid is warmed gently to ${sim.temp.toFixed(1)} °C (not boiling) to increase the rate of reaction.</span>`);
            showAlert("✅ Asid sudah hangat dan api dipadamkan! Teruskan ke <strong>Langkah 2</strong>: Tambah serbuk hitam CuO sedikit demi sedikit sambil mengacau.<span class=\"bi-en\">The acid is warm and the flame is extinguished! Proceed to <strong>Step 2</strong>: Add black CuO powder bit by bit while stirring.</span>", "success");
          }
          renderUI();
          return;
        }
        if (sim.step === 4) {
          if (!sim.inDish) {
            return showAlert("⛔ Pindahkan hasil turasan biru ke dalam <strong>Mangkuk Penyejat</strong> terlebih dahulu!<span class=\"bi-en\">Transfer the blue filtrate into the <strong>Evaporating Dish</strong> first!</span>", "error");
          }
          sim.burnerLit = !sim.burnerLit;
          bunsen.setLit(sim.burnerLit);
          autoHand.pulse(bunsen.group, 1.0);
          evapDish.setSteam(sim.burnerLit ? 0.85 : 0);
          renderUI();
          return;
        }
        if (sim.step === 5 && sim.burnerLit) {
          sim.burnerLit = false;
          bunsen.setLit(false);
          autoHand.pulse(bunsen.group, 0.95);
          evapDish.setSteam(0);
          sim.cooling = true;
          renderUI();
          return;
        }
        return showAlert(`⛔ Penunu Bunsen tidak digunakan pada <strong>Langkah ${sim.step}</strong>.<span class="bi-en">The Bunsen burner is not used in <strong>Step ${sim.step}</strong>.</span>`, "error");
      }

      if (actionId === "add_cuo") {
        if (sim.step < 2) {
          return showAlert("⛔ Lengkapkan <strong>Langkah 1</strong> (sukat &amp; panaskan H₂SO₄ perlahan, kemudian padamkan api) terlebih dahulu sebelum menambah serbuk CuO!<span class=\"bi-en\">Complete <strong>Step 1</strong> (measure &amp; warm H₂SO₄ gently, then turn off the flame) first before adding CuO powder!</span>", "error");
        }
        if (sim.step > 2) {
          return showAlert("ℹ️ Serbuk CuO berlebihan sudah ditambah sepenuhnya.<span class=\"bi-en\">Excess CuO powder has already been fully added.</span>", "info");
        }
        runAddCuoScoopAnim();
        return;
      }

      if (actionId === "filter_step") {
        if (sim.step < 3) {
          return showAlert(`⛔ Lengkapkan <strong>Langkah ${sim.step}</strong> terlebih dahulu sebelum menuras campuran!<span class="bi-en">Complete <strong>Step ${sim.step}</strong> first before filtering the mixture!</span>`, "error");
        }
        if (sim.step === 3) {
          if (!sim.funnelReady) {
            sim.funnelReady = true;
            filterFunnel.group.position.copy(FUNNEL_FLASK_POS);
            filterPaper.group.visible = true;
            filterPaper.setResidue(0);
            filterPaper.setBlueCrystals(0);
            autoHand.pulse(filterFunnel.group, 1.0);
            setCameraPreset("filtration");
            showAlert("📄 Kertas turas dilipat dan diletakkan dalam corong turas di atas kelalang kon. Sekarang klik <strong>Tuang Campuran Panas untuk Penurasan</strong>!<span class=\"bi-en\">Filter paper is folded and placed in the filter funnel above the conical flask. Now click <strong>Pour Hot Mixture for Filtration</strong>!</span>", "info");
            renderUI();
          } else {
            runFiltrationAnim();
          }
          return;
        }
        if (sim.step === 6 && !sim.crystalsFiltered) {
          runFilterAndDryCrystalsAnim("filter_rinse");
          return;
        }
      }

      if (actionId === "evap_click") {
        if (sim.step === 4 && !sim.inDish) {
          runTransferToDishAnim();
          return;
        }
        if (sim.step === 5 && !sim.cooling && sim.crystalProgress < 1) {
          sim.burnerLit = false;
          bunsen.setLit(false);
          autoHand.pulse(bunsen.group, 0.95);
          evapDish.setSteam(0);
          sim.cooling = true;
          setCameraPreset("crystal");
          showAlert("❄️ Api dipadamkan! Larutan tepu sedang menyejuk ke suhu bilik — perhatikan <strong>hablur rombus biru CuSO₄·5H₂O</strong> mula membesar!<span class=\"bi-en\">Flame turned off! Saturated solution is cooling to room temperature — watch the <strong>blue rhombic CuSO₄·5H₂O crystals</strong> grow!</span>", "info");
          renderUI();
          return;
        }
        if (sim.step < 4) {
          return showAlert(`⛔ Lengkapkan <strong>Langkah ${sim.step}</strong> terlebih dahulu sebelum menggunakan mangkuk penyejat.<span class="bi-en">Complete <strong>Step ${sim.step}</strong> first before using the evaporating dish.</span>`, "error");
        }
      }

      if (actionId === "test_sat") {
        if (sim.step !== 4 || !sim.inDish) {
          return showAlert("⛔ Ujian ketepuan rod kaca hanya dijalankan pada <strong>Langkah 4</strong> selepas larutan disejatkan hingga ~1/3 isi padu.<span class=\"bi-en\">The glass rod saturation test is only performed in <strong>Step 4</strong> after evaporating the solution to ~1/3 volume.</span>", "error");
        }
        if (sim.evapVolFrac > 0.42) {
          return showAlert(`⚠️ Larutan belum cukup tepu (baki isi padu ${Math.round(sim.evapVolFrac * 100)}%). Teruskan pemanasan sehingga baki isi padu menghampiri <strong>1/3 (33%)</strong>!<span class="bi-en">Solution is not saturated enough yet (remaining volume ${Math.round(sim.evapVolFrac * 100)}%). Continue heating until the remaining volume approaches <strong>1/3 (33%)</strong>!</span>`, "warn");
        }
        runSaturationRodTestAnim();
      }
    }

    // ==================== SET SEMULA ====================
    function resetAll() {
      if (sim.busyAnim) return;
      sim.step = 1;
      sim.acidPoured = false;
      sim.burnerLit = false;
      sim.temp = 28.0;
      sim.acidWarmed = false;
      sim.cuoScoops = 0;
      sim.funnelReady = false;
      sim.filtered = false;
      sim.inDish = false;
      sim.evapVolFrac = 1.0;
      sim.satTested = false;
      sim.cooling = false;
      sim.crystalProgress = 0;
      sim.crystalsFiltered = false;
      sim.crystalsDried = false;
      sim.obsLog = [];

      bunsen.setLit(false);
      reactionBeaker.group.position.copy(BEAKER_GAUZE_POS);
      reactionBeaker.group.rotation.set(0, 0, 0);
      reactionBeaker.setLiquidState(0, COLOR_CLEAR, 0.34);
      reactionBeaker.setExcessPowder(0);
      cylAcid.group.position.copy(CYL_REST_POS);
      cylAcid.setFillFraction(0.92);
      conicalFlask.group.position.copy(FLASK_POS);
      conicalFlask.setLiquidVolume(0);
      filterFunnel.group.position.copy(FUNNEL_REST_POS);
      filterPaper.group.visible = false;
      filterPaper.setResidue(0);
      filterPaper.setBlueCrystals(0);
      evapDish.group.position.copy(DISH_REST_POS);
      evapDish.setLiquidLevel(0);
      evapDish.setCrystalGrowth(0);
      evapDish.setSteam(0);
      glassRod.group.position.copy(ROD_REST_POS);
      glassRod.group.rotation.set(0, 0, Math.PI / 2);
      glassRod.setCrystalTip(false);
      dryingPadGroup.visible = false;

      setCameraPreset("overview");
      hideAlert();
      renderUI();
    }

    container.querySelector("#s3ResetBtn").addEventListener("click", resetAll);

    // ==================== KEMAS KINI READOUTS & RUMUSAN ====================
    function updateLiveReadouts() {
      tempReadout.textContent = `${sim.temp.toFixed(1)} °C`;
      tempReadout.style.color = sim.temp >= 60 ? "#fb7185" : sim.temp > 34 ? "#fbbf24" : "#38bdf8";

      if (!sim.acidPoured) {
        colorReadout.textContent = "Bikar Kosong / Empty Beaker";
        colorReadout.style.color = "#94a3b8";
        volReadout.textContent = "0.0 cm³";
      } else if (sim.cuoScoops === 0) {
        colorReadout.textContent = "Tidak Berwarna / Colourless (H₂SO₄)";
        colorReadout.style.color = "#e2e8f0";
        volReadout.textContent = "50.0 cm³";
      } else if (sim.step === 2) {
        colorReadout.textContent = `Biru / Blue (CuO ${sim.cuoScoops}/4)`;
        colorReadout.style.color = "#38bdf8";
        volReadout.textContent = "50.0 cm³";
      } else if (sim.step === 3) {
        colorReadout.textContent = sim.filtered ? "Turasan Biru / Blue Filtrate" : "Biru + Baki CuO / Excess CuO";
        colorReadout.style.color = "#38bdf8";
        volReadout.textContent = "45.0 cm³";
      } else if (sim.step === 4) {
        colorReadout.textContent = sim.evapVolFrac <= 0.38 ? "Larutan Tepu / Saturated" : "Menyejat / Evaporating";
        colorReadout.style.color = "#0ea5e9";
        volReadout.textContent = `${Math.round(sim.evapVolFrac * 45)} cm³ (${Math.round(sim.evapVolFrac * 100)}%)`;
      } else if (sim.step === 5) {
        colorReadout.textContent = sim.crystalProgress > 0.1 ? `Menghablur / Crystallising (${Math.round(sim.crystalProgress * 100)}%)` : "Tepu Panas / Hot Sat.";
        colorReadout.style.color = "#38bdf8";
        volReadout.textContent = `${Math.round(sim.crystalProgress * 100)}% Hablur / Crystals`;
      } else {
        colorReadout.textContent = sim.crystalsDried ? "Hablur Kering Tulen / Pure Dry" : "Hablur Basah / Wet Crystals";
        colorReadout.style.color = "#34d399";
        volReadout.textContent = "CuSO₄·5H₂O";
      }
    }

    function renderSummaryCard() {
      const show = sim.crystalsDried;
      summaryCard.classList.toggle("hidden", !show);
      if (!show) return;

      summaryCard.innerHTML = `
        <div class="tit3d-sum-head">
          <div>
            <span class="hero-pill pill-lime">RUMUSAN EKSPERIMEN WAJIB T4 BAB 6 • KSSM <em class="bi-en-inline">COMPULSORY EXP SUMMARY</em></span>
            <h4 style="margin-top:0.35rem;color:#f8fafc;">Penyediaan Garam Terlarutkan Bukan ANaK — Kuprum(II) Sulfat (CuSO₄·5H₂O)<span class="bi-en">Preparation of a Soluble Non-ANaK Salt — Copper(II) Sulphate (CuSO₄·5H₂O)</span></h4>
          </div>
          <button type="button" class="btn btn-dark btn-sm" id="s3SumResetBtn">🔄 Ulang Eksperimen <em class="bi-en-inline">Repeat</em></button>
        </div>

        <div class="grid-2" style="margin-top:0.75rem;">
          <div class="eq-box" style="margin:0;">
            <span class="micro-label" style="color:#6ee7b7;display:block;margin-bottom:0.2rem;">PERSAMAAN KIMIA SEIMBANG <em class="bi-en-inline">BALANCED CHEMICAL EQUATION</em></span>
            <strong style="font-family:var(--font-mono);font-size:0.9rem;color:#f8fafc;">CuO(p) + H₂SO₄(ak) → CuSO₄(ak) + H₂O(ce)</strong>
          </div>
          <div class="eq-box" style="margin:0;">
            <span class="micro-label" style="color:#38bdf8;display:block;margin-bottom:0.2rem;">PERSAMAAN ION <em class="bi-en-inline">IONIC EQUATION</em></span>
            <strong style="font-family:var(--font-mono);font-size:0.9rem;color:#f8fafc;">CuO(p) + 2H⁺(ak) → Cu²⁺(ak) + H₂O(ce)</strong>
          </div>
        </div>

        <div class="grid-2" style="margin-top:0.65rem;">
          <div class="tit3d-sum-box">
            <strong class="tit3d-sum-kicker">👁️ Pemerhatian Utama<span class="bi-en">Key Observations</span></strong>
            <p>Serbuk hitam kuprum(II) oksida (CuO) larut dalam asid sulfurik panas menghasilkan larutan <strong>biru</strong>. Selepas penurasan, penyejatan hingga 1/3 isi padu dan penyejukan, <strong>hablur biru berbentuk rombus (CuSO₄·5H₂O)</strong> terbentuk.<span class="bi-en">Black copper(II) oxide (CuO) powder dissolves in warm sulphuric acid to form a <strong>blue</strong> solution. After filtration, evaporation to 1/3 volume and cooling, <strong>blue rhombic crystals (CuSO₄·5H₂O)</strong> are formed.</span></p>
          </div>
          <div class="tit3d-sum-box">
            <strong class="tit3d-sum-kicker">🎯 Soalan Lazim &amp; Tip Skor A+ SPM<span class="bi-en">Common Questions &amp; SPM A+ Tips</span></strong>
            <p><strong>1. Mengapa CuO ditambah berlebihan?</strong> Supaya semua asid sulfurik (H₂SO₄) bertindak balas lengkap.<br/>
            <strong>2. Mengapa disejat hingga 1/3 sahaja (bukan kering)?</strong> Mengelakkan air penghabluran hilang dan mengelakkan penguraian garam.<br/>
            <strong>3. Mengapa dibilas sedikit air suling?</strong> Menyingkirkan bendasing larut tanpa melarutkan terlalu banyak hablur.
            <span class="bi-en"><strong>1. Why is CuO added in excess?</strong> To ensure all sulphuric acid (H₂SO₄) reacts completely.<br/><strong>2. Why evaporate to 1/3 only (not to dryness)?</strong> To avoid losing water of crystallisation and decomposing the salt.<br/><strong>3. Why rinse with a little distilled water?</strong> To remove soluble impurities without dissolving too many crystals.</span></p>
          </div>
        </div>
      `;

      summaryCard.querySelector("#s3SumResetBtn").addEventListener("click", resetAll);
    }

    // ==================== PAPAR UI MENGIKUT LANGKAH ====================
    function renderUI() {
      const meta = STEP_META[sim.step - 1];
      stepBadge.innerHTML = `Langkah ${sim.step} / 6 <em class="bi-en-inline">Step ${sim.step} / 6</em>`;
      stepKicker.innerHTML = `PROSEDUR KSSM • LANGKAH ${sim.step} DARIPADA 6 <em class="bi-en-inline">STEP ${sim.step} OF 6</em>`;
      stepTitle.innerHTML = `${meta.title}<span class="bi-en">${meta.titleEn}</span>`;
      stepDesc.innerHTML = `${meta.desc}<span class="bi-en">${meta.descEn}</span>`;

      stepperEl.innerHTML = STEP_META.map((s) => {
        const cls = s.num < sim.step || (s.num === 6 && sim.crystalsDried) ? "done" : s.num === sim.step ? "active" : "locked";
        return `
          <div class="tit3d-step-chip ${cls}" title="${s.title} / ${s.titleEn}">
            <span class="tit3d-snum">${cls === "done" ? "✓" : s.num}</span>
            <span class="tit3d-slabel">${s.short} <em class="bi-en-inline">${s.shortEn}</em></span>
          </div>
        `;
      }).join("");

      obsList.innerHTML = sim.obsLog.length
        ? sim.obsLog.map((o) => `<div class="s3-obs-item">✓ ${o}</div>`).join("")
        : `<div class="tit3d-micro-hint">Pemerhatian makmal akan direkodkan secara automatik pada setiap langkah.<span class="bi-en">Lab observations will be recorded automatically at each step.</span></div>`;

      const busyDis = sim.busyAnim ? "disabled" : "";
      let html = "";

      if (sim.step === 1) {
        if (!sim.acidPoured) {
          html = `
            <button type="button" id="s3PourAcidBtn" class="btn btn-lime" ${busyDis}>
              🧪 1A. Sukat &amp; Tuang 50.0 cm³ H₂SO₄ 1.0 mol dm⁻³ ke Bikar <em class="bi-en-inline">Measure &amp; Pour H₂SO₄</em>
            </button>
          `;
        } else {
          const warmEnough = sim.temp >= 55;
          html = `
            <div class="tit3d-progress-wrap">
              <div class="tit3d-progress-meta">
                <span>Suhu H₂SO₄ <em class="bi-en-inline">Temp</em>: <strong id="s3HeatLbl">${sim.temp.toFixed(1)} °C</strong></span>
                <span>Sasaran <em class="bi-en-inline">Target</em>: <strong style="color:#fbbf24;">60–70 °C (Sebelum Mendidih / Before Boiling)</strong></span>
              </div>
              <div class="tit3d-progress-track"><div class="tit3d-progress-fill" id="s3HeatBar" style="width:${Math.min(100, Math.round(((sim.temp - 28) / 42) * 100))}%"></div></div>
            </div>
            <button type="button" id="s3BurnerBtn" class="btn ${sim.burnerLit ? (warmEnough ? "btn-lime" : "btn-danger") : "btn-brand"}" ${busyDis}>
              ${sim.burnerLit ? (warmEnough ? "✓ 1C. Padamkan Api Sekarang (Asid Sudah Hangat) <em class=\"bi-en-inline\">Extinguish Flame Now</em>" : "⏹ Padamkan Penunu Bunsen <em class=\"bi-en-inline\">Extinguish Burner</em>") : "🔥 1B. Nyalakan Penunu Bunsen (Panaskan Perlahan) <em class=\"bi-en-inline\">Light Burner (Warm Gently)</em>"}
            </button>
          `;
        }
      } else if (sim.step === 2) {
        html = `
          <div class="tit3d-progress-wrap">
            <div class="tit3d-progress-meta">
              <span>Serbuk Hitam CuO Ditambah <em class="bi-en-inline">Black CuO Added</em></span>
              <strong>${sim.cuoScoops} / 4 Spatula (Hingga Berlebihan / Until Excess)</strong>
            </div>
            <div class="tit3d-progress-track"><div class="tit3d-progress-fill" style="width:${sim.cuoScoops * 25}%"></div></div>
          </div>
          <button type="button" id="s3AddCuoBtn" class="btn btn-lime" ${busyDis}>
            🥄 Tambah 1 Spatula Serbuk Hitam CuO &amp; Kacau dengan Rod Kaca <em class="bi-en-inline">Add 1 Spatula CuO &amp; Stir</em>
          </button>
          <small class="tit3d-micro-hint">💡 Tambah sedikit demi sedikit sehingga serbuk hitam CuO tidak larut lagi di dasar bikar.<span class="bi-en">Add bit by bit until black CuO powder no longer dissolves at the bottom of the beaker.</span></small>
        `;
      } else if (sim.step === 3) {
        if (!sim.funnelReady) {
          html = `
            <button type="button" id="s3SetupFunnelBtn" class="btn btn-brand" ${busyDis}>
              📄 3A. Lipat Kertas Turas &amp; Pasang Corong Turas atas Kelalang Kon <em class="bi-en-inline">Fold Filter Paper &amp; Set Up Funnel</em>
            </button>
          `;
        } else {
          html = `
            <div class="tit3d-substep-ok">✓ Corong turas &amp; kertas turas sedia di atas kelalang kon.<span class="bi-en">Filter funnel &amp; filter paper are ready over the conical flask.</span></div>
            <button type="button" id="s3PourFilterBtn" class="btn btn-lime" ${busyDis}>
              🧪 3B. Tuang Campuran Panas ke Corong Turas (Penurasan) <em class="bi-en-inline">Pour Hot Mixture (Filtration)</em>
            </button>
          `;
        }
      } else if (sim.step === 4) {
        if (!sim.inDish) {
          html = `
            <button type="button" id="s3ToDishBtn" class="btn btn-brand" ${busyDis}>
              🥣 4A. Pindahkan Hasil Turasan Biru ke Mangkuk Penyejat <em class="bi-en-inline">Transfer Filtrate to Evaporating Dish</em>
            </button>
          `;
        } else {
          const isSat = sim.evapVolFrac <= 0.36;
          html = `
            <div class="tit3d-progress-wrap">
              <div class="tit3d-progress-meta">
                <span>Baki Isi Padu <em class="bi-en-inline">Remaining Vol</em>: <strong id="s3EvapLbl">${Math.round(sim.evapVolFrac * 100)}%</strong></span>
                <span>Sasaran <em class="bi-en-inline">Target</em>: <strong style="color:#38bdf8;">~33% (1/3 Tepu / Sat.)</strong></span>
              </div>
              <div class="tit3d-progress-track"><div class="tit3d-progress-fill" id="s3EvapBar" style="width:${Math.round(sim.evapVolFrac * 100)}%"></div></div>
            </div>
            <div class="btn-row">
              <button type="button" id="s3EvapBurnerBtn" class="btn ${sim.burnerLit ? "btn-danger" : "btn-brand"}" ${busyDis}>
                ${sim.burnerLit ? "⏹ Padamkan Api <em class=\"bi-en-inline\">Extinguish</em>" : "🔥 4B. Panaskan untuk Sejat Larutan <em class=\"bi-en-inline\">Heat to Evaporate</em>"}
              </button>
              <button type="button" id="s3TestRodBtn" class="btn ${isSat ? "btn-lime" : "btn-dark"}" ${busyDis}>
                🔍 4C. Uji Ketepuan (Celup Rod Kaca) <em class="bi-en-inline">Test Saturation</em>
              </button>
            </div>
          `;
        }
      } else if (sim.step === 5) {
        const pct = Math.round(sim.crystalProgress * 100);
        html = `
          <div class="tit3d-progress-wrap">
            <div class="tit3d-progress-meta">
              <span>Pertumbuhan Hablur Rombus Biru (CuSO₄·5H₂O) <em class="bi-en-inline">Crystal Growth</em></span>
              <strong id="s3CrysLbl">${pct}%</strong>
            </div>
            <div class="tit3d-progress-track"><div class="tit3d-progress-fill" id="s3CrysBar" style="width:${pct}%"></div></div>
          </div>
          ${!sim.cooling ? `
            <button type="button" id="s3CoolBtn" class="btn btn-lime" ${busyDis}>
              ❄️ Padamkan Api &amp; Sejukkan ke Suhu Bilik (Penghabluran) <em class="bi-en-inline">Extinguish &amp; Cool (Crystallisation)</em>
            </button>
          ` : `<div class="tit3d-drop-banner">💎 Larutan tepu sedang menyejuk... Perhatikan hablur rombus biru tumbuh di dalam mangkuk penyejat!<span class="bi-en">Saturated solution is cooling... Watch the blue rhombic crystals grow inside the evaporating dish!</span></div>`}
        `;
      } else if (sim.step === 6) {
        if (!sim.crystalsFiltered) {
          html = `
            <button type="button" id="s3FilterCrysBtn" class="btn btn-brand" ${busyDis}>
              💧 6A. Turaskan Hablur Biru &amp; Bilas dengan Sedikit Air Suling <em class="bi-en-inline">Filter &amp; Rinse with Distilled Water</em>
            </button>
          `;
        } else if (!sim.crystalsDried) {
          html = `
            <div class="tit3d-substep-ok">✓ Hablur biru telah dituras dan dibilas dengan sedikit air suling.<span class="bi-en">Blue crystals have been filtered and rinsed with a little distilled water.</span></div>
            <button type="button" id="s3DryCrysBtn" class="btn btn-lime" ${busyDis}>
              📄 6B. Tekan &amp; Keringkan antara 2 Keping Kertas Turas Kering <em class="bi-en-inline">Press &amp; Dry Between Filter Papers</em>
            </button>
          `;
        } else {
          html = `
            <div class="tit3d-substep-ok">🎉 Hablur biru tulen CuSO₄·5H₂O berjaya disediakan!<span class="bi-en">Pure blue CuSO₄·5H₂O crystals successfully prepared!</span></div>
            <button type="button" id="s3GoSumBtn" class="btn btn-brand btn-sm">📋 Lihat Rumusan &amp; Persamaan Kimia <em class="bi-en-inline">View Summary &amp; Equations</em></button>
          `;
        }
      }

      actionArea.innerHTML = html;

      // Pautkan peristiwa butang
      const bAcid = actionArea.querySelector("#s3PourAcidBtn");
      if (bAcid) bAcid.addEventListener("click", () => handleAction("pour_acid"));

      const bBrn = actionArea.querySelector("#s3BurnerBtn");
      if (bBrn) bBrn.addEventListener("click", () => handleAction("toggle_burner"));

      const bCuo = actionArea.querySelector("#s3AddCuoBtn");
      if (bCuo) bCuo.addEventListener("click", () => handleAction("add_cuo"));

      const bFun = actionArea.querySelector("#s3SetupFunnelBtn");
      if (bFun) bFun.addEventListener("click", () => handleAction("filter_step"));

      const bFil = actionArea.querySelector("#s3PourFilterBtn");
      if (bFil) bFil.addEventListener("click", () => handleAction("filter_step"));

      const bDish = actionArea.querySelector("#s3ToDishBtn");
      if (bDish) bDish.addEventListener("click", () => handleAction("evap_click"));

      const bEvB = actionArea.querySelector("#s3EvapBurnerBtn");
      if (bEvB) bEvB.addEventListener("click", () => handleAction("toggle_burner"));

      const bRod = actionArea.querySelector("#s3TestRodBtn");
      if (bRod) bRod.addEventListener("click", () => handleAction("test_sat"));

      const bCool = actionArea.querySelector("#s3CoolBtn");
      if (bCool) bCool.addEventListener("click", () => handleAction("evap_click"));

      const bFC = actionArea.querySelector("#s3FilterCrysBtn");
      if (bFC) bFC.addEventListener("click", () => runFilterAndDryCrystalsAnim("filter_rinse"));

      const bDC = actionArea.querySelector("#s3DryCrysBtn");
      if (bDC) bDC.addEventListener("click", () => runFilterAndDryCrystalsAnim("dry"));

      const bSum = actionArea.querySelector("#s3GoSumBtn");
      if (bSum) bSum.addEventListener("click", () => summaryCard.scrollIntoView({ behavior: "smooth", block: "nearest" }));

      // Sorotan radas sasaran
      cylAcid.setHighlight(sim.step === 1 && !sim.acidPoured);
      bunsen.setHighlight((sim.step === 1 && sim.acidPoured) || (sim.step === 4 && sim.inDish && !sim.burnerLit && sim.evapVolFrac > 0.36));
      cuoJar.setHighlight(sim.step === 2);
      filterFunnel.setHighlight(sim.step === 3);
      evapDish.setHighlight((sim.step === 4 && !sim.inDish) || (sim.step === 5 && !sim.cooling));
      glassRod.setHighlight(sim.step === 4 && sim.inDish && sim.evapVolFrac <= 0.38);

      updateLiveReadouts();
      renderSummaryCard();
    }

    // ==================== RAYCASTING 3D ====================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    function pickInteractable(cx, cy) {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointer.x = ((cx - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((cy - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(interactables.map((i) => i.root), true);
      if (!hits.length) return null;
      let obj = hits[0].object;
      while (obj) {
        const found = interactables.find((i) => i.root === obj);
        if (found) return found;
        obj = obj.parent;
      }
      return null;
    }

    function onPointerDown(e) { downPos = { x: e.clientX, y: e.clientY }; }
    function onPointerUp(e) {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      const picked = pickInteractable(e.clientX, e.clientY);
      if (picked) handleAction(picked.action);
    }
    function onPointerMove(e) {
      const picked = pickInteractable(e.clientX, e.clientY);
      if (picked) {
        renderer.domElement.style.cursor = "pointer";
        hoverTip.textContent = picked.tip;
        hoverTip.classList.remove("hidden");
      } else {
        renderer.domElement.style.cursor = "grab";
        hoverTip.classList.add("hidden");
      }
    }
    function onPointerLeave() { hoverTip.classList.add("hidden"); }

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(260, canvasHost.clientWidth);
      const h = Math.max(280, canvasHost.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(viewportWrap);

    // ==================== GELUNG ANIMASI UTAMA ====================
    let rafId = null;
    let lastTime = performance.now();
    let elapsedTotal = 0;
    let disposed = false;
    let warmNotified = false;
    let satNotified = false;

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min(0.25, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsedTotal += dt;

      // 1. Kamera lancar
      if (sim.camTransition) {
        const tr = sim.camTransition;
        tr.t = Math.min(1, tr.t + dt / tr.dur);
        const ease = 1 - Math.pow(1 - tr.t, 3);
        camera.position.lerpVectors(tr.fromPos, tr.toPos, ease);
        controls.target.lerpVectors(tr.fromTarget, tr.toTarget, ease);
        camera.fov = THREE.MathUtils.lerp(tr.fromFov, tr.toFov, ease);
        camera.updateProjectionMatrix();
        if (tr.t >= 1) sim.camTransition = null;
      }

      // 2. Animasi prosedural
      if (sim.busyAnim) {
        const ba = sim.busyAnim;
        ba.t += dt;
        const p = Math.min(1, ba.t / ba.dur);
        ba.onUpdate(p, dt);
        if (p >= 1) {
          const doneFn = ba.onDone;
          sim.busyAnim = null;
          doneFn();
        }
      }

      bunsen.updateFlame(elapsedTotal);
      evapDish.updateSteam(dt);

      // 3. Pemanasan H₂SO₄ (Langkah 1 — berhenti sebelum mendidih!)
      if (sim.step === 1 && sim.burnerLit && !sim.busyAnim) {
        sim.temp = Math.min(72.0, sim.temp + dt * 15.0);
        const hl = actionArea.querySelector("#s3HeatLbl");
        const hb = actionArea.querySelector("#s3HeatBar");
        if (hl) hl.textContent = `${sim.temp.toFixed(1)} °C`;
        if (hb) hb.style.width = `${Math.min(100, Math.round(((sim.temp - 28) / 42) * 100))}%`;
        if (sim.temp >= 62.0 && !warmNotified) {
          warmNotified = true;
          showAlert("🔔 Asid sudah cukup hangat (~65 °C)! Klik <strong>Padamkan Api</strong> sekarang (sebelum mendidih).<span class=\"bi-en\">The acid is warm enough (~65 °C)! Click <strong>Extinguish Flame</strong> now (before boiling).</span>", "success");
          renderUI();
        }
      } else {
        warmNotified = false;
      }

      // 4. Penyejatan Hasil Turasan hingga 1/3 Isi Padu (Langkah 4)
      if (sim.step === 4 && sim.inDish && sim.burnerLit && !sim.busyAnim) {
        sim.temp = Math.min(88.0, sim.temp + dt * 12.0);
        if (sim.evapVolFrac > 0.33) {
          sim.evapVolFrac = Math.max(0.33, sim.evapVolFrac - dt * 0.24);
          evapDish.setLiquidLevel(sim.evapVolFrac);
        }
        const el = actionArea.querySelector("#s3EvapLbl");
        const eb = actionArea.querySelector("#s3EvapBar");
        if (el) el.textContent = `${Math.round(sim.evapVolFrac * 100)}%`;
        if (eb) eb.style.width = `${Math.round(sim.evapVolFrac * 100)}%`;

        if (sim.evapVolFrac <= 0.34 && !satNotified) {
          satNotified = true;
          showAlert("🔔 Isi padu telah berkurang kepada <strong>1/3 (33%)</strong>! Klik <strong>Uji Ketepuan (Celup Rod Kaca)</strong> untuk mengesahkan larutan tepu.<span class=\"bi-en\">Volume has decreased to <strong>1/3 (33%)</strong>! Click <strong>Test Saturation (Dip Glass Rod)</strong> to confirm the saturated solution.</span>", "success");
          renderUI();
        }
      } else {
        satNotified = false;
      }

      // 5. Penyejukan & Pertumbuhan Hablur Rombus Biru CuSO₄·5H₂O (Langkah 5)
      if (sim.step === 5 && sim.cooling && sim.crystalProgress < 1.0) {
        sim.temp = Math.max(28.0, sim.temp - dt * 20.0);
        sim.crystalProgress = Math.min(1.0, sim.crystalProgress + dt * 0.38);
        evapDish.setCrystalGrowth(sim.crystalProgress);
        const cl = actionArea.querySelector("#s3CrysLbl");
        const cb = actionArea.querySelector("#s3CrysBar");
        if (cl) cl.textContent = `${Math.round(sim.crystalProgress * 100)}%`;
        if (cb) cb.style.width = `${Math.round(sim.crystalProgress * 100)}%`;

        if (sim.crystalProgress >= 1.0) {
          sim.step = 6;
          addObs("Langkah 5: Apabila disejukkan ke suhu bilik, hablur rombus biru kuprum(II) sulfat terhidrat (CuSO₄·5H₂O) terbentuk dalam mangkuk penyejat.<span class=\"bi-en\">Step 5: Upon cooling to room temperature, blue rhombic crystals of hydrated copper(II) sulphate (CuSO₄·5H₂O) form in the evaporating dish.</span>");
          showAlert(
            "💎 <strong>Penghabluran Lengkap!</strong> Hablur rombus biru CuSO₄·5H₂O telah terbentuk. Teruskan ke <strong>Langkah 6: Turaskan, Bilas &amp; Keringkan Hablur</strong>.<span class=\"bi-en\"><strong>Crystallisation Complete!</strong> Blue rhombic CuSO₄·5H₂O crystals have formed. Proceed to <strong>Step 6: Filter, Rinse &amp; Dry Crystals</strong>.</span>",
            "success"
          );
          renderUI();
        }
      }

      // 6. Titisan turasan jatuh
      for (const d of dripDrops) {
        if (!d.active) continue;
        d.vy -= 9.0 * dt;
        d.y += d.vy * dt;
        d.mesh.position.y = d.y;
        if (d.y <= 0.35) {
          d.active = false;
          d.mesh.visible = false;
        }
      }

      autoHand.update(dt);
      updateLiveReadouts();
      controls.update();
      renderer.render(scene, camera);
    }

    // ==================== PEMULAAN ====================
    renderUI();
    setCameraPreset("overview", true);
    rafId = requestAnimationFrame(animate);

    // ==================== PEMBERSIHAN WEBGL (UNMOUNT) ====================
    return function dispose() {
      if (disposed) return;
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (alertTimer) clearTimeout(alertTimer);
      if (fxTimer) clearTimeout(fxTimer);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      controls.dispose();
      disposeObject3D(scene);
      if (envRT) envRT.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }

  global.KIMIA_SALT_PREP_3D = { mountSaltPrepLab3D };
})(window);
