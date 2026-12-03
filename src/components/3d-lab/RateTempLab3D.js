/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Interaktif Eksperimen 7.3 (SP 7.2.1)
   Kesan Suhu terhadap Kadar Tindak Balas (Na₂S₂O₃ + H₂SO₄ — Kaedah Tanda 'X')
   Kimia Tingkatan 4 KSSM — Bab 7: Kadar Tindak Balas
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const OrbitControls = THREE && THREE.OrbitControls;
  const APP = global.KIMIA_APPARATUS_3D;

  if (!THREE || !OrbitControls || !APP) {
    console.error("RateTempLab3D: Three.js / OrbitControls / ApparatusLibrary belum dimuatkan.");
    return;
  }

  const {
    createStudioEnvironment,
    createLabBench,
    createConicalFlask,
    createCrossPaper,
    createMeasuringCylinder,
    createTripodAndGauze,
    createBunsenBurner,
    createThermometer,
    createStopwatch3D,
    createAutoLabHand,
    createLabelSign,
    disposeObject3D
  } = APP;

  const COLOR_CLEAR = new THREE.Color(0xeef6ff);

  const TEMP_SETS = [
    { id: "s1", num: 1, label: "Set 1", temp: 28.0, needsHeat: false, trueTime: 45.0, desc: "Suhu Bilik (~28.0 °C, tanpa pemanasan)", descEn: "Room Temperature (~28.0 °C, no heating)" },
    { id: "s2", num: 2, label: "Set 2", temp: 35.0, needsHeat: true,  trueTime: 32.0, desc: "Panaskan hingga 35.0 °C", descEn: "Heat to 35.0 °C" },
    { id: "s3", num: 3, label: "Set 3", temp: 40.0, needsHeat: true,  trueTime: 23.0, desc: "Panaskan hingga 40.0 °C", descEn: "Heat to 40.0 °C" },
    { id: "s4", num: 4, label: "Set 4", temp: 45.0, needsHeat: true,  trueTime: 16.0, desc: "Panaskan hingga 45.0 °C", descEn: "Heat to 45.0 °C" },
    { id: "s5", num: 5, label: "Set 5", temp: 50.0, needsHeat: true,  trueTime: 11.0, desc: "Panaskan hingga 50.0 °C", descEn: "Heat to 50.0 °C" }
  ];

  const STEP_META = [
    {
      num: 1,
      short: "Sukat Na₂S₂O₃",
      shortEn: "Measure Na₂S₂O₃",
      title: "Langkah 1: Sukat 50.0 cm³ Larutan Natrium Tiosulfat (Na₂S₂O₃ 0.2 mol dm⁻³)",
      titleEn: "Step 1: Measure 50.0 cm³ of Sodium Thiosulphate Solution (0.2 mol dm⁻³ Na₂S₂O₃)",
      desc: "Klik Silinder Penyukat 50 cm³ untuk menyukat dan menuangkan 50.0 cm³ larutan Na₂S₂O₃ 0.2 mol dm⁻³ ke dalam kelalang kon bersih.",
      descEn: "Click the 50 cm³ Measuring Cylinder to measure and pour 50.0 cm³ of 0.2 mol dm⁻³ Na₂S₂O₃ solution into a clean conical flask."
    },
    {
      num: 2,
      short: "Panaskan Suhu",
      shortEn: "Heat to Target",
      title: "Langkah 2: Pilih & Panaskan Larutan ke Suhu Sasaran (Set 1–5)",
      titleEn: "Step 2: Select & Heat Solution to Target Temperature (Set 1–5)",
      desc: "Pilih set suhu eksperimen. Bagi Set 2–5, letakkan kelalang kon di atas kasa dawai, masukkan termometer, nyalakan penunu Bunsen dan padamkan api sebaik suhu sasaran dicapai.",
      descEn: "Select the experiment temperature set. For Sets 2–5, place the conical flask on the wire gauze, insert the thermometer, light the Bunsen burner and turn off the flame once the target temperature is reached."
    },
    {
      num: 3,
      short: "Tanda 'X' & Suhu",
      shortEn: "'X' Mark & Temp",
      title: "Langkah 3: Letakkan Kelalang Kon di Atas Tanda 'X' & Rekod Suhu Awal",
      titleEn: "Step 3: Place Conical Flask on 'X' Mark & Record Initial Temperature",
      desc: "Pindahkan kelalang kon ke atas kertas putih bertanda 'X' dan rekodkan bacaan suhu awal larutan (1 tempat perpuluhan, °C) ke dalam Jadual Keputusan.",
      descEn: "Transfer the conical flask onto the white paper marked 'X' and record the initial solution temperature reading (1 decimal place, °C) into the Results Table."
    },
    {
      num: 4,
      short: "Tuang H₂SO₄",
      shortEn: "Pour H₂SO₄",
      title: "Langkah 4: Sukat & Tuang 5.0 cm³ H₂SO₄ + Mulakan Jam Randik Serentak",
      titleEn: "Step 4: Measure & Pour 5.0 cm³ H₂SO₄ + Start Stopwatch Simultaneously",
      desc: "Klik Silinder Penyukat 10 cm³ untuk menuangkan 5.0 cm³ asid sulfurik 1.0 mol dm⁻³ dengan pantas ke dalam kelalang kon, goncangkan seketika dan mulakan jam randik secara serentak.",
      descEn: "Click the 10 cm³ Measuring Cylinder to quickly pour 5.0 cm³ of 1.0 mol dm⁻³ sulphuric acid into the conical flask, swirl briefly and start the stopwatch simultaneously."
    },
    {
      num: 5,
      short: "Perhati 'X' & Stop",
      shortEn: "Observe 'X' & Stop",
      title: "Langkah 5: Perhatikan Tanda 'X' dari Atas & Hentikan Jam Randik",
      titleEn: "Step 5: Observe the 'X' Mark from Above & Stop the Stopwatch",
      desc: "Gunakan kamera 'Pandangan Atas (Tanda X)'. Sebaik sahaja mendakan kuning sulfur menutupi tanda 'X' sehingga tidak lagi kelihatan, klik Hentikan Jam Randik.",
      descEn: "Use the 'Top View ('X' Mark)' camera. As soon as the yellow sulphur precipitate covers the 'X' mark so it is no longer visible, click Stop Stopwatch."
    },
    {
      num: 6,
      short: "Ulang & Graf",
      shortEn: "Repeat & Graph",
      title: "Langkah 6: Ulang bagi Suhu Lain (Set 1–5) & Plot Graf Langsung",
      titleEn: "Step 6: Repeat for Other Temperatures (Set 1–5) & Plot Live Graphs",
      desc: "Ulang eksperimen bagi set suhu yang lain untuk melengkapkan Jadual Keputusan serta memerhati pola graf Suhu melawan Masa (t) dan Suhu melawan 1/masa.",
      descEn: "Repeat the experiment for the remaining temperature sets to complete the Results Table and observe the patterns of Temperature vs Time (t) and Temperature vs 1/time graphs."
    },
    {
      num: 7,
      short: "Rumusan KSSM",
      shortEn: "KSSM Summary",
      title: "Langkah 7: Analisis Graf, Persamaan Kimia & Teori Perlanggaran",
      titleEn: "Step 7: Graph Analysis, Chemical Equations & Collision Theory",
      desc: "Semak kesimpulan eksperimen, persamaan kimia & ion, pemboleh ubah Kertas 3 SPM serta penerangan lengkap Teori Perlanggaran.",
      descEn: "Review the experiment conclusion, chemical & ionic equations, SPM Paper 3 variables and the complete Collision Theory explanation."
    }
  ];

  function mountRateTempLab3D(container) {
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

    // ==================== STRUKTUR HTML / HUD ====================
    container.innerHTML = `
      <div class="sim-dark-stage tit3d-shell stack-md">
        <!-- Bar Atas -->
        <div class="tit3d-topbar">
          <div class="tit3d-title-wrap">
            <div class="tit3d-badges">
              <span class="hero-pill pill-lime">EKSPERIMEN 7.3 (SP 7.2.1) • 3D <em class="bi-en-inline">EXP 7.3 (LS 7.2.1)</em></span>
              <span class="hero-pill pill-white" id="r3SetPill">Set 1 (28.0 °C)</span>
              <span class="hero-pill pill-pink" id="r3StepBadge">Langkah 1 / 7 <em class="bi-en-inline">Step 1 / 7</em></span>
            </div>
            <h4 class="tit3d-heading">Kesan Suhu terhadap Kadar Tindak Balas (Na₂S₂O₃ + H₂SO₄)<span class="bi-en">Effect of Temperature on Rate of Reaction (Na₂S₂O₃ + H₂SO₄)</span></h4>
          </div>

          <div class="tit3d-cam-bar" role="group" aria-label="Pratetap Kamera 3D">
            <button type="button" class="btn btn-sm btn-brand r3-cam-btn active" data-cam="overview" id="r3CamOverview">
              🖥️ Pandangan Meja <em class="bi-en-inline">Bench View</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark r3-cam-btn" data-cam="topx" id="r3CamTopX">
              👁️ Pandangan Atas (Tanda 'X') <em class="bi-en-inline">Top View ('X')</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark r3-cam-btn" data-cam="heat" id="r3CamHeat">
              🔥 Zum Termometer &amp; Api <em class="bi-en-inline">Thermometer &amp; Flame</em>
            </button>
          </div>
        </div>

        <!-- Bar Kemajuan 7 Langkah KSSM -->
        <div class="tit3d-stepper r3-stepper-7" id="r3Stepper" aria-label="Prosedur 7 Langkah KSSM"></div>

        <!-- Susun Atur Utama -->
        <div class="tit3d-layout">
          <!-- KIRI: Viewport 3D + Readouts -->
          <div class="tit3d-viewport-col stack-sm">
            <div class="tit3d-viewport-wrap" id="r3ViewportWrap">
              <div class="tit3d-canvas-host" id="r3CanvasHost"></div>

              <!-- Panduan Pandangan Atas (Tanda 'X') -->
              <div class="tit3d-meniscus-hud hidden" id="r3TopXHud" aria-hidden="true">
                <div class="tit3d-meniscus-tag" id="r3TopXTag">👁️ Pandangan Atas / Top View — Hentikan Jam Sebaik Tanda 'X' Hilang! / Stop When 'X' Disappears!</div>
              </div>

              <!-- Paparan Suhu Terapung Semasa Pemanasan -->
              <div class="r3-temp-badge hidden" id="r3TempOverlay">
                <span>🌡️ Suhu Larutan <em class="bi-en-inline">Temp</em></span>
                <strong id="r3TempOverlayVal">28.0 °C</strong>
              </div>

              <!-- Tooltip Hover Radas -->
              <div class="tit3d-hover-tip hidden" id="r3HoverTip"></div>

              <!-- Petunjuk Kawalan -->
              <div class="tit3d-orbit-hint">
                <span>🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik terus radas 3D atau guna butang kawalan <em class="bi-en-inline">Drag to orbit • Scroll/Pinch to zoom • Click 3D apparatus or control buttons</em></span>
              </div>
            </div>

            <!-- Readouts Langsung -->
            <div class="readout-row three tit3d-readouts">
              <div class="readout-card">
                <span>SUHU LARUTAN <em class="bi-en-inline">SOLUTION TEMP</em></span>
                <strong id="r3TempReadout" style="color:#38bdf8;">28.0 °C</strong>
              </div>
              <div class="readout-card">
                <span>JAM RANDIK <em class="bi-en-inline">STOPWATCH</em></span>
                <strong id="r3TimerReadout" style="color:#34d399;">0.0 s</strong>
              </div>
              <div class="readout-card">
                <span>KEKERUHAN SULFUR <em class="bi-en-inline">TURBIDITY</em></span>
                <strong id="r3CloudReadout" style="color:#cbd5e1;">Jernih / Clear (0%)</strong>
              </div>
            </div>
          </div>

          <!-- KANAN: Kawalan Langkah + Jadual Keputusan -->
          <div class="tit3d-control-col stack-sm">
            <div class="tit3d-alert hidden" id="r3AlertBox" role="alert"></div>

            <!-- Kad Langkah Semasa -->
            <div class="sim-subpanel tit3d-step-card stack-sm">
              <div class="tit3d-step-head">
                <span class="micro-label" style="color:#38bdf8;" id="r3StepKicker">PROSEDUR KSSM • LANGKAH 1 <em class="bi-en-inline">STEP 1</em></span>
                <h5 id="r3StepTitle" class="tit3d-step-title"></h5>
              </div>
              <p id="r3StepDesc" class="tit3d-step-desc"></p>
              <div id="r3ActionArea" class="stack-sm"></div>
            </div>

            <!-- Jadual Keputusan SPM Langsung (5 Set Suhu) -->
            <div class="sim-subpanel stack-sm">
              <div class="tit3d-table-head">
                <div>
                  <span class="micro-label" style="color:#6ee7b7;">JADUAL KEPUTUSAN (FORMAT SPM KERTAS 3) <em class="bi-en-inline">RESULTS TABLE (PAPER 3)</em></span>
                  <div class="tit3d-table-sub">Suhu direkod kepada <strong>1 t.p. (°C)</strong> • Kadar tindak balas ∝ <strong>1/masa (s⁻¹)</strong> <em class="bi-en-inline">Temp to 1 d.p. • Rate ∝ 1/time</em></div>
                </div>
                <div class="tit3d-trial-pills" id="r3SetSwitcher"></div>
              </div>
              <div class="tit3d-table-wrap">
                <table class="tit3d-spm-table">
                  <thead>
                    <tr>
                      <th>Set</th>
                      <th>Suhu / °C <em class="bi-en-inline">Temp</em></th>
                      <th>Masa, t / s <em class="bi-en-inline">Time</em></th>
                      <th>1/masa / s⁻¹ <em class="bi-en-inline">1/time</em></th>
                    </tr>
                  </thead>
                  <tbody id="r3TableBody"></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Panel Graf Dwi-Lengkung Langsung (Suhu vs Masa & Suhu vs 1/masa) -->
        <div class="sim-subpanel stack-sm" id="r3GraphPanel">
          <div class="tit3d-table-head">
            <div>
              <span class="micro-label" style="color:#38bdf8;">GRAF ANALISIS LANGSUNG (SKEMA SPM) <em class="bi-en-inline">LIVE ANALYSIS GRAPHS (SPM SCHEME)</em></span>
              <div class="tit3d-table-sub">Titik diplot secara automatik bagi setiap set suhu yang lengkap direkodkan <em class="bi-en-inline">Points are plotted automatically for each completed temperature set</em></div>
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-dark btn-sm" id="r3ShowSummaryBtn">📋 Rumusan &amp; Teori Perlanggaran <em class="bi-en-inline">Summary &amp; Theory</em></button>
              <button type="button" class="btn btn-dark btn-sm" id="r3ResetAllBtn">🔄 Set Semula Semua <em class="bi-en-inline">Reset All</em></button>
            </div>
          </div>
          <div class="grid-2">
            <div class="r3-chart-box">
              <canvas id="r3ChartTime" width="440" height="230" class="sim-canvas dark"></canvas>
            </div>
            <div class="r3-chart-box">
              <canvas id="r3ChartInv" width="440" height="230" class="sim-canvas dark"></canvas>
            </div>
          </div>
        </div>

        <!-- Kad Rumusan Lengkap (Langkah 7) -->
        <div class="sim-subpanel tit3d-summary-card hidden" id="r3SummaryCard"></div>
      </div>
    `;

    // ==================== RUJUKAN DOM ====================
    const canvasHost = container.querySelector("#r3CanvasHost");
    const viewportWrap = container.querySelector("#r3ViewportWrap");
    const topXHud = container.querySelector("#r3TopXHud");
    const topXTag = container.querySelector("#r3TopXTag");
    const tempOverlay = container.querySelector("#r3TempOverlay");
    const tempOverlayVal = container.querySelector("#r3TempOverlayVal");
    const hoverTip = container.querySelector("#r3HoverTip");
    const stepperEl = container.querySelector("#r3Stepper");
    const alertBox = container.querySelector("#r3AlertBox");
    const setPill = container.querySelector("#r3SetPill");
    const stepBadge = container.querySelector("#r3StepBadge");
    const stepKicker = container.querySelector("#r3StepKicker");
    const stepTitle = container.querySelector("#r3StepTitle");
    const stepDesc = container.querySelector("#r3StepDesc");
    const actionArea = container.querySelector("#r3ActionArea");
    const tempReadout = container.querySelector("#r3TempReadout");
    const timerReadout = container.querySelector("#r3TimerReadout");
    const cloudReadout = container.querySelector("#r3CloudReadout");
    const tableBody = container.querySelector("#r3TableBody");
    const setSwitcher = container.querySelector("#r3SetSwitcher");
    const chartTimeCanvas = container.querySelector("#r3ChartTime");
    const chartInvCanvas = container.querySelector("#r3ChartInv");
    const summaryCard = container.querySelector("#r3SummaryCard");
    const camButtons = Array.from(container.querySelectorAll(".r3-cam-btn"));

    // ==================== ENJIN THREE.JS ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);
    scene.fog = new THREE.Fog(0x0b1324, 16, 32);

    const initW = Math.max(300, canvasHost.clientWidth || 640);
    const initH = Math.max(300, canvasHost.clientHeight || 460);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 60);
    camera.position.set(0.15, 4.3, 9.6);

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

    // Pencahayaan makmal
    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.9));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(5, 11, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 9;
    keyLight.shadow.camera.bottom = -3;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xbae6fd, 0.65);
    fillLight.position.set(-6, 6, 4);
    scene.add(fillLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = 1.4;
    controls.maxDistance = 16;
    controls.target.set(0.0, 1.6, 0.1);
    controls.update();

    // ==================== SUSUNAN RADAS 3D PROSEDURAL ====================
    const labBench = createLabBench();
    scene.add(labBench);

    // Kertas putih bertanda 'X' di tengah meja
    const PAPER_POS = new THREE.Vector3(0.0, 0.0, 0.25);
    const crossPaper = createCrossPaper();
    crossPaper.group.position.copy(PAPER_POS);
    scene.add(crossPaper.group);

    // Stesen pemanasan di kiri: Tungku Kaki Tiga + Kasa Dawai + Penunu Bunsen
    const HEAT_X = -2.65;
    const HEAT_Z = -0.25;
    const tripod = createTripodAndGauze();
    tripod.group.position.set(HEAT_X, 0, HEAT_Z);
    scene.add(tripod.group);

    const bunsen = createBunsenBurner();
    bunsen.group.position.set(HEAT_X, 0, HEAT_Z);
    scene.add(bunsen.group);

    // Kelalang kon 250 cm³ (bermula di atas kertas 'X')
    const FLASK_PAPER_POS = new THREE.Vector3(0.0, crossPaper.topY, 0.25);
    const FLASK_GAUZE_POS = new THREE.Vector3(HEAT_X, tripod.topY, HEAT_Z);
    const flask = createConicalFlask();
    flask.group.position.copy(FLASK_PAPER_POS);
    scene.add(flask.group);

    // Termometer (rehat di sisi kiri tungku, berpindah ke dalam kelalang semasa Langkah 2)
    const THERM_REST_POS = new THREE.Vector3(-4.05, 0.12, -0.35);
    const THERM_GAUZE_POS = new THREE.Vector3(HEAT_X, tripod.topY + 0.10, HEAT_Z);
    const thermometer = createThermometer();
    thermometer.group.position.copy(THERM_REST_POS);
    scene.add(thermometer.group);

    // Silinder Penyukat 50 cm³ (Na₂S₂O₃ 0.2 M) di kanan belakang
    const CYL50_REST_POS = new THREE.Vector3(2.35, 0.0, -0.35);
    const cyl50 = createMeasuringCylinder(50, "Na₂S₂O₃", "0.2 M", 0xbae6fd);
    cyl50.group.position.copy(CYL50_REST_POS);
    cyl50.setFillFraction(0.92);
    scene.add(cyl50.group);

    // Silinder Penyukat 10 cm³ (H₂SO₄ 1.0 M) di kanan hadapan
    const CYL10_REST_POS = new THREE.Vector3(3.35, 0.0, 0.45);
    const cyl10 = createMeasuringCylinder(10, "H₂SO₄", "1.0 M", 0xfde68a);
    cyl10.group.position.copy(CYL10_REST_POS);
    cyl10.setFillFraction(0.50);
    scene.add(cyl10.group);

    // Jam Randik Digital 3D di kanan hadapan
    const stopwatch3d = createStopwatch3D();
    stopwatch3d.group.position.set(2.30, 0.0, 1.45);
    stopwatch3d.group.rotation.y = -0.38;
    scene.add(stopwatch3d.group);

    // ==================== PAPAN LABEL 3D BERKONTRAS TINGGI ====================
    const signHeat = createLabelSign("Pemanasan / Heating", "Tungku + Penunu Bunsen", { width: 1.56, height: 0.38, borderColor: "#f97316" });
    signHeat.mesh.position.set(HEAT_X, 0.24, 1.28);
    signHeat.mesh.rotation.x = -0.40;
    scene.add(signHeat.mesh);

    const signTherm = createLabelSign("Termometer / Therm.", "0–110 °C (±0.5 °C)", { width: 1.24, height: 0.36, borderColor: "#fb7185" });
    signTherm.mesh.position.set(-4.05, 0.24, 0.52);
    signTherm.mesh.rotation.x = -0.38;
    scene.add(signTherm.mesh);

    const signCross = createLabelSign("Kertas 'X' / 'X' Mark", "Kelalang Kon / Flask 250 cm³", { width: 1.56, height: 0.38, borderColor: "#facc15" });
    signCross.mesh.position.set(0.0, 0.22, 1.62);
    signCross.mesh.rotation.x = -0.44;
    scene.add(signCross.mesh);

    const signCyl50 = createLabelSign("Na₂S₂O₃ 0.2 M", "Silinder / Cyl. 50 cm³", { width: 1.26, height: 0.36, borderColor: "#38bdf8" });
    signCyl50.mesh.position.set(2.35, 2.48, -0.45);
    scene.add(signCyl50.mesh);

    const signCyl10 = createLabelSign("H₂SO₄ 1.0 M", "Silinder / Cyl. 10 cm³ (5 cm³)", { width: 1.32, height: 0.36, borderColor: "#fbbf24" });
    signCyl10.mesh.position.set(3.45, 2.02, 0.45);
    scene.add(signCyl10.mesh);

    const signWatch = createLabelSign("Jam Randik / Stopwatch", "Rekod Masa / Time (t / s)", { width: 1.34, height: 0.36, borderColor: "#34d399" });
    signWatch.mesh.position.set(2.30, 0.22, 2.15);
    signWatch.mesh.rotation.x = -0.42;
    scene.add(signWatch.mesh);

    // ==================== TANGAN MAKMAL BERSARUNG TANGAN 3D ====================
    const autoHand = createAutoLabHand(scene, { scale: 0.76, side: "right" });

    // Objek klik raycast 3D
    const interactables = [
      { root: cyl50.group, action: "pour_thio", tip: "Silinder 50 cm³ (Na₂S₂O₃ 0.2 M) — Klik untuk tuang / Click to pour into flask" },
      { root: tripod.group, action: "place_gauze", tip: "Tungku & Kasa Dawai / Tripod & Wire Gauze — Klik untuk letak kelalang / Click to place flask" },
      { root: bunsen.group, action: "toggle_burner", tip: "Penunu Bunsen / Bunsen Burner — Klik untuk nyala / padam api / Click to light / extinguish" },
      { root: crossPaper.group, action: "place_paper", tip: "Kertas Bertanda 'X' / 'X' Mark Paper — Klik untuk letak kelalang / Click to place flask" },
      { root: cyl10.group, action: "pour_acid", tip: "Silinder 10 cm³ (H₂SO₄ 1.0 M) — Klik untuk tuang & mula jam / Click to pour & start timer" },
      { root: stopwatch3d.group, action: "stop_watch", tip: "Jam Randik / Stopwatch — Klik untuk hentikan masa / Click to stop when 'X' disappears" },
      { root: flask.group, action: "flask_click", tip: "Kelalang Kon / Conical Flask 250 cm³ — Klik untuk goncang / Click to swirl" }
    ];

    // ==================== KEADAAN SIMULASI 7 LANGKAH ====================
    const sim = {
      currentSetId: "s1",
      records: {
        s1: { temp: null, time: null, invTime: null },
        s2: { temp: null, time: null, invTime: null },
        s3: { temp: null, time: null, invTime: null },
        s4: { temp: null, time: null, invTime: null },
        s5: { temp: null, time: null, invTime: null }
      },
      step: 1, // 1..7
      flaskLocation: "paper", // 'paper' | 'gauze'
      flaskVolume: 0.0,
      currentTemp: 28.0,
      burnerLit: false,
      heatingDone: false,
      thermInserted: false,
      // Reaksi & Jam Randik
      reactionRunning: false,
      stopwatchTime: 0.0,
      turbidity: 0.0, // 0..1 (1 = 'X' tidak kelihatan sepenuhnya)
      speedMultiplier: 1, // 1x atau 2x
      swirlEnergy: 0.0,
      swirlPhase: 0.0,
      // Animasi prosedural & kamera
      busyAnim: null,
      camPreset: "overview",
      camTransition: null,
      showSummary: false
    };

    function getCurrentSet() {
      return TEMP_SETS.find((s) => s.id === sim.currentSetId) || TEMP_SETS[0];
    }

    // Daftar radas bagi tangan makmal 3D bersarung tangan
    autoHand.register(cyl50.group, { offset: [0.32, 1.18, 0.08], rot: [0.08, 0.14, 0.0], pose: "grip", priority: 4 });
    autoHand.register(cyl10.group, { offset: [0.22, 0.92, 0.06], rot: [0.08, 0.14, 0.0], pose: "grip", priority: 4 });
    autoHand.register(flask.group, {
      offset: [0.26, 1.38, 0.06],
      rot: [0.10, 0.16, -0.06],
      pose: "grip",
      priority: 3,
      activeFn: () => sim.swirlEnergy > 0.14
    });
    autoHand.register(thermometer.group, { offset: [0.06, 1.78, 0.05], rot: [0.08, 0.14, -0.06], pose: "pinch", priority: 2 });
    autoHand.register(bunsen.group, { offset: [0.26, 0.52, 0.12], rot: [0.12, 0.18, -0.08], pose: "press", scale: 0.9, priority: 2 });
    autoHand.register(stopwatch3d.group, { offset: [0.16, 0.26, 0.10], rot: [0.28, 0.14, -0.10], pose: "press", scale: 0.88, priority: 3 });

    // ==================== KAWALAN KAMERA ====================
    function getCameraPose(preset) {
      const aspect = camera.aspect || 1;
      const narrowBoost = aspect < 1.15 ? 1.18 / Math.max(0.72, aspect) : 1.0;

      if (preset === "topx") {
        return {
          pos: new THREE.Vector3(0.0, 3.78 * Math.min(1.18, narrowBoost), 0.28),
          target: new THREE.Vector3(0.0, 0.02, 0.25),
          fov: 30
        };
      }
      if (preset === "heat") {
        return {
          pos: new THREE.Vector3(HEAT_X + 0.22, 3.05, 4.45 * Math.min(1.22, narrowBoost)),
          target: new THREE.Vector3(HEAT_X, 2.45, HEAT_Z),
          fov: 36
        };
      }
      // overview
      return {
        pos: new THREE.Vector3(-0.15, 4.35, 9.8 * Math.min(1.28, narrowBoost)),
        target: new THREE.Vector3(-0.2, 1.55, 0.15),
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
      topXHud.classList.toggle("hidden", preset !== "topx");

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

    camButtons.forEach((b) => {
      b.addEventListener("click", () => setCameraPreset(b.dataset.cam));
    });

    // ==================== AMARAN / PERINGATAN BM ====================
    let alertTimer = null;
    function showAlert(msg, kind = "warn") {
      alertBox.className = `tit3d-alert ${kind}`;
      alertBox.innerHTML = msg;
      alertBox.classList.remove("hidden");
      if (alertTimer) clearTimeout(alertTimer);
      if (kind !== "error") {
        alertTimer = setTimeout(() => alertBox.classList.add("hidden"), 6500);
      }
    }
    function hideAlert() {
      alertBox.classList.add("hidden");
    }

    function blockOutOfOrder(msg, msgEn) {
      showAlert(`⛔ <strong>Prosedur KSSM Mengikut Urutan! <em class="bi-en-inline">Follow KSSM Procedure in Order!</em></strong> ${msg}${msgEn ? `<span class="bi-en">${msgEn}</span>` : ""}`, "error");
    }

    // ==================== ANIMASI PROSEDURAL ====================
    function runPourThioAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const pourPos = new THREE.Vector3(0.65, 2.25, 0.25);
      sim.busyAnim = {
        t: 0,
        dur: 1.55,
        onUpdate(p) {
          if (p < 0.3) {
            const k = p / 0.3;
            cyl50.group.position.lerpVectors(CYL50_REST_POS, pourPos, k);
            cyl50.group.rotation.z = k * 0.4;
          } else if (p < 0.72) {
            const k = (p - 0.3) / 0.42;
            cyl50.group.position.copy(pourPos);
            cyl50.group.rotation.z = 0.4 + k * 0.95;
            cyl50.setFillFraction(0.92 * (1 - k));
            sim.flaskVolume = +(k * 50.0).toFixed(1);
            flask.setLiquidVolume(sim.flaskVolume);
            flask.setLiquidAppearance(COLOR_CLEAR, 0.26);
          } else {
            const k = (p - 0.72) / 0.28;
            cyl50.group.position.lerpVectors(pourPos, CYL50_REST_POS, k);
            cyl50.group.rotation.z = (1 - k) * 1.35;
          }
        },
        onDone() {
          cyl50.group.position.copy(CYL50_REST_POS);
          cyl50.group.rotation.set(0, 0, 0);
          cyl50.setFillFraction(0.0);
          sim.flaskVolume = 50.0;
          flask.setLiquidVolume(50.0);
          flask.setTurbidity(0);
          sim.step = 2;
          showAlert(
            "✅ <strong>50.0 cm³ larutan Na₂S₂O₃ 0.2 mol dm⁻³</strong> telah dituangkan ke dalam kelalang kon. Seterusnya, pilih set suhu eksperimen pada <strong>Langkah 2</strong>.<span class=\"bi-en\"><strong>50.0 cm³ of 0.2 mol dm⁻³ Na₂S₂O₃ solution</strong> has been poured into the conical flask. Next, choose the experiment temperature set in <strong>Step 2</strong>.</span>",
            "success"
          );
          renderUI();
        }
      };
      renderUI();
    }

    function runMoveFlaskToGauzeAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const startP = flask.group.position.clone();
      const liftMid = new THREE.Vector3(-1.3, 3.3, 0.0);
      sim.busyAnim = {
        t: 0,
        dur: 1.05,
        onUpdate(p) {
          if (p < 0.5) {
            flask.group.position.lerpVectors(startP, liftMid, p / 0.5);
          } else {
            flask.group.position.lerpVectors(liftMid, FLASK_GAUZE_POS, (p - 0.5) / 0.5);
          }
          if (p > 0.55) {
            const k = (p - 0.55) / 0.45;
            thermometer.group.position.lerpVectors(THERM_REST_POS, THERM_GAUZE_POS, k);
          }
        },
        onDone() {
          flask.group.position.copy(FLASK_GAUZE_POS);
          thermometer.group.position.copy(THERM_GAUZE_POS);
          sim.flaskLocation = "gauze";
          sim.thermInserted = true;
          thermometer.setTemperature(sim.currentTemp);
          setCameraPreset("heat");
          showAlert(
            "🔥 Kelalang kon berada di atas kasa dawai dan termometer dimasukkan. Klik <strong>Nyalakan Penunu Bunsen</strong> dan perhatikan kenaikan suhu pada termometer!<span class=\"bi-en\">The conical flask is on the wire gauze and the thermometer is inserted. Click <strong>Light Bunsen Burner</strong> and observe the temperature rise on the thermometer!</span>",
            "info"
          );
          renderUI();
        }
      };
      renderUI();
    }

    function runMoveFlaskToPaperAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const startP = flask.group.position.clone();
      const liftMid = new THREE.Vector3(-1.3, 3.2, 0.05);
      sim.busyAnim = {
        t: 0,
        dur: 1.05,
        onUpdate(p) {
          if (p < 0.38) {
            const k = p / 0.38;
            thermometer.group.position.lerpVectors(THERM_GAUZE_POS, THERM_REST_POS, k);
          }
          if (p < 0.5) {
            flask.group.position.lerpVectors(startP, liftMid, p / 0.5);
          } else {
            flask.group.position.lerpVectors(liftMid, FLASK_PAPER_POS, (p - 0.5) / 0.5);
          }
        },
        onDone() {
          flask.group.position.copy(FLASK_PAPER_POS);
          thermometer.group.position.copy(THERM_REST_POS);
          sim.flaskLocation = "paper";
          sim.thermInserted = false;
          setCameraPreset("overview");
          showAlert(
            `✅ Kelalang kon telah diletakkan tepat di atas <strong>tanda 'X'</strong>! Rekodkan suhu awal larutan (<strong>${sim.currentTemp.toFixed(1)} °C</strong>) ke dalam Jadual Keputusan.<span class="bi-en">The conical flask has been placed right on top of the <strong>'X' mark</strong>! Record the initial solution temperature (<strong>${sim.currentTemp.toFixed(1)} °C</strong>) into the Results Table.</span>`,
            "success"
          );
          renderUI();
        }
      };
      renderUI();
    }

    function runPourAcidAndStartTimerAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const pourPos = new THREE.Vector3(0.55, 2.15, 0.25);
      sim.busyAnim = {
        t: 0,
        dur: 1.15,
        onUpdate(p) {
          if (p < 0.3) {
            const k = p / 0.3;
            cyl10.group.position.lerpVectors(CYL10_REST_POS, pourPos, k);
            cyl10.group.rotation.z = k * 0.45;
          } else if (p < 0.72) {
            const k = (p - 0.3) / 0.42;
            cyl10.group.position.copy(pourPos);
            cyl10.group.rotation.z = 0.45 + k * 0.95;
            cyl10.setFillFraction(0.50 * (1 - k));
            sim.flaskVolume = +(50.0 + k * 5.0).toFixed(1);
            flask.setLiquidVolume(sim.flaskVolume);
          } else {
            const k = (p - 0.72) / 0.28;
            cyl10.group.position.lerpVectors(pourPos, CYL10_REST_POS, k);
            cyl10.group.rotation.z = (1 - k) * 1.4;
          }
        },
        onDone() {
          cyl10.group.position.copy(CYL10_REST_POS);
          cyl10.group.rotation.set(0, 0, 0);
          cyl10.setFillFraction(0.0);
          sim.flaskVolume = 55.0;
          flask.setLiquidVolume(55.0);
          sim.swirlEnergy = 0.9;
          sim.stopwatchTime = 0.0;
          sim.turbidity = 0.0;
          sim.reactionRunning = true;
          sim.step = 5;
          autoHand.pulse(stopwatch3d.group, 0.9);
          setCameraPreset("topx");
          showAlert(
            "⏱️ <strong>5.0 cm³ H₂SO₄ ditambah &amp; Jam Randik dimulakan serentak!</strong> Perhatikan tanda 'X' dari atas — klik <strong>Hentikan Jam Randik</strong> sebaik sahaja tanda 'X' tidak lagi kelihatan.<span class=\"bi-en\"><strong>5.0 cm³ H₂SO₄ added &amp; Stopwatch started simultaneously!</strong> Observe the 'X' mark from above — click <strong>Stop Stopwatch</strong> as soon as the 'X' mark is no longer visible.</span>",
            "info"
          );
          renderUI();
        }
      };
      renderUI();
    }

    // ==================== PENGENDALI TINDAKAN KETAT 7 LANGKAH ====================
    function handleAction(actionId) {
      if (sim.busyAnim) {
        showAlert("⏳ Sila tunggu animasi radas semasa selesai terlebih dahulu.<span class=\"bi-en\">Please wait for the current apparatus animation to finish first.</span>", "info");
        return;
      }
      const curSet = getCurrentSet();

      if (actionId === "pour_thio") {
        if (sim.step !== 1) {
          return blockOutOfOrder(
            `Anda sedang berada di <strong>Langkah ${sim.step}</strong> (${STEP_META[sim.step - 1].short}). Larutan Na₂S₂O₃ 50.0 cm³ sudah disukat.`,
            `You are currently on <strong>Step ${sim.step}</strong> (${STEP_META[sim.step - 1].shortEn}). 50.0 cm³ of Na₂S₂O₃ solution has already been measured.`
          );
        }
        runPourThioAnim();
        return;
      }

      if (actionId === "place_gauze") {
        if (sim.step !== 2) {
          return blockOutOfOrder(
            `Pemanasan di atas tungku kaki tiga hanya dijalankan pada <strong>Langkah 2</strong> (selepas menyukat 50.0 cm³ Na₂S₂O₃).`,
            `Heating on the tripod stand is only carried out in <strong>Step 2</strong> (after measuring 50.0 cm³ of Na₂S₂O₃).`
          );
        }
        if (!curSet.needsHeat) {
          return showAlert("ℹ️ Set 1 ialah eksperimen pada <strong>suhu bilik (28.0 °C)</strong> — tiada pemanasan diperlukan. Pilih Set 2–5 jika ingin memanaskan larutan, atau teruskan ke Langkah 3.<span class=\"bi-en\">Set 1 is at <strong>room temperature (28.0 °C)</strong> — no heating is required. Select Sets 2–5 if you wish to heat the solution, or proceed to Step 3.</span>", "info");
        }
        if (sim.flaskLocation === "gauze") {
          return showAlert("ℹ️ Kelalang kon sudah berada di atas kasa dawai. Klik <strong>Penunu Bunsen</strong> untuk menyalakan api.<span class=\"bi-en\">The conical flask is already on the wire gauze. Click the <strong>Bunsen Burner</strong> to light the flame.</span>", "info");
        }
        runMoveFlaskToGauzeAnim();
        return;
      }

      if (actionId === "toggle_burner") {
        if (sim.step !== 2) {
          return blockOutOfOrder(
            "Penunu Bunsen hanya boleh dinyalakan pada <strong>Langkah 2</strong> semasa memanaskan larutan Na₂S₂O₃.",
            "The Bunsen burner can only be lit in <strong>Step 2</strong> while heating the Na₂S₂O₃ solution."
          );
        }
        if (!curSet.needsHeat) {
          return showAlert("ℹ️ Set 1 menggunakan suhu bilik (28.0 °C) tanpa pemanasan. Tukar ke Set 2–5 untuk memanaskan larutan.<span class=\"bi-en\">Set 1 uses room temperature (28.0 °C) without heating. Switch to Sets 2–5 to heat the solution.</span>", "info");
        }
        if (sim.flaskLocation !== "gauze") {
          return blockOutOfOrder(
            "Letakkan kelalang kon di atas <strong>Tungku Kaki Tiga &amp; Kasa Dawai</strong> terlebih dahulu sebelum menyalakan penunu Bunsen!",
            "Place the conical flask on the <strong>Tripod Stand &amp; Wire Gauze</strong> first before lighting the Bunsen burner!"
          );
        }
        if (!sim.burnerLit) {
          sim.burnerLit = true;
          bunsen.setLit(true);
          autoHand.pulse(bunsen.group, 1.05);
          flask.setSteamIntensity(0.25);
          showAlert(`🔥 Penunu Bunsen dinyalakan! Perhatikan termometer dan <strong>padamkan api</strong> sebaik suhu mencapai <strong>${curSet.temp.toFixed(1)} °C</strong>.<span class="bi-en">Bunsen burner is lit! Watch the thermometer and <strong>turn off the flame</strong> as soon as the temperature reaches <strong>${curSet.temp.toFixed(1)} °C</strong>.</span>`, "info");
          renderUI();
        } else {
          // Semak sama ada suhu sasaran sudah hampir dicapai
          autoHand.pulse(bunsen.group, 0.95);
          if (sim.currentTemp < curSet.temp - 1.5) {
            sim.burnerLit = false;
            bunsen.setLit(false);
            showAlert(`⚠️ Api dipadamkan terlalu awal! Suhu baru mencapai <strong>${sim.currentTemp.toFixed(1)} °C</strong> (sasaran: ${curSet.temp.toFixed(1)} °C). Nyalakan semula penunu Bunsen.<span class="bi-en">Flame turned off too early! Temperature has only reached <strong>${sim.currentTemp.toFixed(1)} °C</strong> (target: ${curSet.temp.toFixed(1)} °C). Relight the Bunsen burner.</span>`, "warn");
            renderUI();
            return;
          }
          sim.burnerLit = false;
          bunsen.setLit(false);
          sim.currentTemp = curSet.temp; // Kunci tepat pada suhu sasaran untuk bacaan yang kemas
          thermometer.setTemperature(sim.currentTemp);
          sim.heatingDone = true;
          sim.step = 3;
          showAlert(`✅ Suhu sasaran <strong>${sim.currentTemp.toFixed(1)} °C</strong> tercapai dan api dipadamkan! Teruskan ke <strong>Langkah 3</strong>: Pindahkan kelalang kon ke atas tanda 'X' dan rekod suhu awal.<span class="bi-en">Target temperature <strong>${sim.currentTemp.toFixed(1)} °C</strong> reached and flame turned off! Proceed to <strong>Step 3</strong>: Move the conical flask onto the 'X' mark and record the initial temperature.</span>`, "success");
          renderUI();
        }
        return;
      }

      if (actionId === "place_paper") {
        if (sim.step === 3 && sim.flaskLocation === "gauze") {
          runMoveFlaskToPaperAnim();
          return;
        }
        if (sim.step < 3) {
          return blockOutOfOrder(
            `Sila lengkapkan <strong>Langkah ${sim.step}</strong> (${STEP_META[sim.step - 1].short}) terlebih dahulu.`,
            `Please complete <strong>Step ${sim.step}</strong> (${STEP_META[sim.step - 1].shortEn}) first.`
          );
        }
        showAlert("ℹ️ Kelalang kon sudah berada tepat di atas kertas putih bertanda 'X'.<span class=\"bi-en\">The conical flask is already placed right on top of the white paper marked 'X'.</span>", "info");
        return;
      }

      if (actionId === "pour_acid") {
        if (sim.step < 4) {
          return blockOutOfOrder(
            `Anda mesti melengkapkan <strong>Langkah ${sim.step} (${STEP_META[sim.step - 1].short})</strong> terlebih dahulu sebelum menuangkan asid sulfurik (H₂SO₄)!`,
            `You must complete <strong>Step ${sim.step} (${STEP_META[sim.step - 1].shortEn})</strong> first before pouring sulphuric acid (H₂SO₄)!`
          );
        }
        if (sim.step > 4) {
          return blockOutOfOrder(
            "5.0 cm³ asid sulfurik telah dituangkan bagi set ini.",
            "5.0 cm³ of sulphuric acid has already been poured for this set."
          );
        }
        runPourAcidAndStartTimerAnim();
        return;
      }

      if (actionId === "stop_watch") {
        if (sim.step !== 5 || !sim.reactionRunning) {
          return blockOutOfOrder(
            "Jam randik hanya boleh dihentikan semasa <strong>Langkah 5</strong> selepas asid sulfurik dituangkan.",
            "The stopwatch can only be stopped during <strong>Step 5</strong> after sulphuric acid has been poured."
          );
        }
        const progress = sim.stopwatchTime / curSet.trueTime;
        if (progress < 0.86) {
          showAlert(
            `👀 <strong>Tanda 'X' masih kelihatan dengan jelas!</strong> (Kekeruhan baru ${Math.round(sim.turbidity * 100)}%). Tunggu mendakan kuning sulfur menutupi tanda 'X' sepenuhnya sebelum menghentikan jam randik.<span class="bi-en"><strong>The 'X' mark is still clearly visible!</strong> (Turbidity only ${Math.round(sim.turbidity * 100)}%). Wait until the yellow sulphur precipitate completely hides the 'X' mark before stopping the stopwatch.</span>`,
            "warn"
          );
          return;
        }
        // Berjaya hentikan jam randik tepat apabila tanda 'X' hilang!
        sim.reactionRunning = false;
        autoHand.pulse(stopwatch3d.group, 1.0);
        const recordedTime = +Math.max(curSet.trueTime * 0.96, Math.min(curSet.trueTime * 1.08, sim.stopwatchTime)).toFixed(1);
        const rec = sim.records[sim.currentSetId];
        rec.time = recordedTime;
        rec.invTime = +(1 / recordedTime).toFixed(4);
        stopwatch3d.setTime(recordedTime, false);
        sim.step = 6;
        showAlert(
          `🎯 <strong>Tepat!</strong> Tanda 'X' tidak lagi kelihatan pada <strong>t = ${recordedTime.toFixed(1)} s</strong> (1/masa = <strong>${rec.invTime.toFixed(4)} s⁻¹</strong>). Data telah direkod dan diplot pada graf!<span class="bi-en"><strong>Spot on!</strong> The 'X' mark is no longer visible at <strong>t = ${recordedTime.toFixed(1)} s</strong> (1/time = <strong>${rec.invTime.toFixed(4)} s⁻¹</strong>). Data has been recorded and plotted on the graphs!</span>`,
          "success"
        );
        updateTableAndGraphs();
        renderUI();
        return;
      }

      if (actionId === "flask_click") {
        if (sim.flaskVolume <= 0.1) {
          return blockOutOfOrder(
            "Kelalang kon masih kosong! Sukat 50.0 cm³ larutan Na₂S₂O₃ terlebih dahulu (Langkah 1).",
            "The conical flask is still empty! Measure 50.0 cm³ of Na₂S₂O₃ solution first (Step 1)."
          );
        }
        sim.swirlEnergy = 0.85;
        autoHand.pulse(flask.group, 1.05);
      }
    }

    // ==================== PENGESAHAN SUHU AWAL (LANGKAH 3) ====================
    function confirmInitialTemp(rawVal) {
      const val = String(rawVal || "").trim();
      if (!val) {
        showAlert("⚠️ Sila masukkan bacaan suhu awal larutan (°C).<span class=\"bi-en\">Please enter the initial solution temperature reading (°C).</span>", "error");
        return;
      }
      if (!/^\d+(\.\d)$/.test(val)) {
        showAlert(
          `⚠️ <strong>Format Tempat Perpuluhan Tidak Tepat!</strong> Mengikut piawaian Kertas 3 SPM, bacaan termometer mesti direkod kepada <strong>1 tempat perpuluhan</strong> (contoh: <code>${sim.currentTemp.toFixed(1)}</code> °C).<span class="bi-en"><strong>Incorrect Decimal Place Format!</strong> According to SPM Paper 3 standards, thermometer readings must be recorded to <strong>1 decimal place</strong> (example: <code>${sim.currentTemp.toFixed(1)}</code> °C).</span>`,
          "error"
        );
        return;
      }
      const parsed = parseFloat(val);
      if (Math.abs(parsed - sim.currentTemp) > 0.6) {
        showAlert(
          `🌡️ Bacaan suhu tidak sepadan dengan termometer semasa (<strong>${sim.currentTemp.toFixed(1)} °C</strong>). Sila semak semula.<span class="bi-en">Temperature reading does not match the current thermometer (<strong>${sim.currentTemp.toFixed(1)} °C</strong>). Please check again.</span>`,
          "error"
        );
        return;
      }
      hideAlert();
      sim.records[sim.currentSetId].temp = parsed;
      sim.step = 4;
      updateTableAndGraphs();
      showAlert(
        `✅ Suhu awal <strong>${parsed.toFixed(1)} °C</strong> telah direkodkan! Sekarang klik <strong>Silinder Penyukat 10 cm³ (H₂SO₄)</strong> untuk menuang asid &amp; memulakan jam randik serentak (Langkah 4).<span class="bi-en">Initial temperature <strong>${parsed.toFixed(1)} °C</strong> has been recorded! Now click the <strong>10 cm³ Measuring Cylinder (H₂SO₄)</strong> to pour acid &amp; start the stopwatch simultaneously (Step 4).</span>`,
        "success"
      );
      renderUI();
    }

    // ==================== MULAKAN SET SUHU BAHARU ====================
    function startSet(setId, keepStep1IfFresh = false) {
      if (sim.busyAnim) return;
      sim.currentSetId = setId;
      sim.step = 1;
      sim.flaskLocation = "paper";
      sim.flaskVolume = 0.0;
      sim.currentTemp = 28.0;
      sim.burnerLit = false;
      sim.heatingDone = false;
      sim.thermInserted = false;
      sim.reactionRunning = false;
      sim.stopwatchTime = 0.0;
      sim.turbidity = 0.0;
      sim.swirlEnergy = 0.0;

      bunsen.setLit(false);
      flask.group.position.copy(FLASK_PAPER_POS);
      flask.setLiquidVolume(0);
      flask.setTurbidity(0);
      flask.setSteamIntensity(0);
      flask.setSwirlMotion(0, 0, FLASK_PAPER_POS.x, FLASK_PAPER_POS.z);
      thermometer.group.position.copy(THERM_REST_POS);
      thermometer.setTemperature(28.0);
      cyl50.group.position.copy(CYL50_REST_POS);
      cyl50.group.rotation.set(0, 0, 0);
      cyl50.setFillFraction(0.92);
      cyl10.group.position.copy(CYL10_REST_POS);
      cyl10.group.rotation.set(0, 0, 0);
      cyl10.setFillFraction(0.50);
      stopwatch3d.setTime(0.0, false);

      setCameraPreset("overview");
      const s = getCurrentSet();
      if (!keepStep1IfFresh) {
        showAlert(`🔄 Memulakan <strong>${s.label} (${s.temp.toFixed(1)} °C)</strong>. Kelalang kon telah dibilas bersih. Mulakan Langkah 1: Sukat 50.0 cm³ Na₂S₂O₃.<span class="bi-en">Starting <strong>${s.label} (${s.temp.toFixed(1)} °C)</strong>. The conical flask has been rinsed clean. Start Step 1: Measure 50.0 cm³ Na₂S₂O₃.</span>`, "info");
      }
      updateTableAndGraphs();
      renderUI();
    }

    function resetAllSets() {
      for (const s of TEMP_SETS) {
        sim.records[s.id] = { temp: null, time: null, invTime: null };
      }
      sim.showSummary = false;
      startSet("s1", true);
      showAlert("🔄 Semua 5 set eksperimen, jadual dan graf telah ditetapkan semula.<span class=\"bi-en\">All 5 experiment sets, table and graphs have been reset.</span>", "info");
    }

    // ==================== GRAF CANVAS 2D SPM (SUHU VS MASA & SUHU VS 1/MASA) ====================
    function drawChart(canvas, opts) {
      const ctx = canvas.getContext("2d");
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Latar belakang gelap makmal
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, W, H);

      const padL = 54, padR = 20, padT = 32, padB = 38;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      // Tajuk graf
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 12px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(opts.title, W / 2, 18);

      // Grid halus
      ctx.strokeStyle = "rgba(148,163,184,0.14)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const x = padL + (i / 5) * plotW;
        ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, padT + plotH); ctx.stroke();
      }
      for (let j = 0; j <= 4; j++) {
        const y = padT + (j / 4) * plotH;
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + plotW, y); ctx.stroke();
      }

      // Paksi X & Y
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      // Label paksi
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 10.5px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(opts.xLabel, padL + plotW / 2, H - 8);

      ctx.save();
      ctx.translate(14, padT + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(opts.yLabel, 0, 0);
      ctx.restore();

      // Ticks X (Suhu 25..55 °C)
      const xMin = 25, xMax = 55;
      for (let t = 25; t <= 55; t += 5) {
        const x = padL + ((t - xMin) / (xMax - xMin)) * plotW;
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 9.5px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(String(t), x, padT + plotH + 14);
      }

      // Ticks Y
      for (let j = 0; j <= 4; j++) {
        const val = opts.yMin + ((4 - j) / 4) * (opts.yMax - opts.yMin);
        const y = padT + (j / 4) * plotH;
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 9.5px 'JetBrains Mono', monospace";
        ctx.textAlign = "right";
        ctx.fillText(opts.yFmt(val), padL - 6, y + 3);
      }

      const toX = (temp) => padL + ((temp - xMin) / (xMax - xMin)) * plotW;
      const toY = (v) => padT + plotH - ((v - opts.yMin) / (opts.yMax - opts.yMin)) * plotH;

      const pts = opts.points.slice().sort((a, b) => a.x - b.x);
      if (!pts.length) {
        ctx.fillStyle = "rgba(148,163,184,0.6)";
        ctx.font = "600 10.5px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Rekod sekurang-kurangnya 1 set / Record at least 1 set", padL + plotW / 2, padT + plotH / 2);
        return;
      }

      // Garis penyambung licin
      if (pts.length >= 2) {
        ctx.strokeStyle = opts.color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          const px = toX(p.x);
          const py = toY(p.y);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }

      // Titik data (tanda pangkah '×' seperti skema graf SPM!)
      for (const p of pts) {
        const px = toX(p.x);
        const py = toY(p.y);
        ctx.fillStyle = opts.color;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "#f8fafc";
        ctx.font = "700 9.5px 'JetBrains Mono', monospace";
        ctx.textAlign = "left";
        ctx.fillText(opts.ptFmt(p.y), px + 7, py - 6);
      }
    }

    function updateTableAndGraphs() {
      setSwitcher.innerHTML = TEMP_SETS.map((s) => {
        const done = sim.records[s.id].time !== null;
        const active = sim.currentSetId === s.id;
        return `<button type="button" class="tit3d-tpill ${active ? "active" : ""} ${done ? "done" : ""}" data-r3-set="${s.id}">${s.temp.toFixed(0)}°C${done ? " ✓" : ""}</button>`;
      }).join("");
      setSwitcher.querySelectorAll("[data-r3-set]").forEach((b) => {
        b.addEventListener("click", () => startSet(b.dataset.r3Set));
      });

      tableBody.innerHTML = TEMP_SETS.map((s) => {
        const rec = sim.records[s.id];
        const isCur = sim.currentSetId === s.id;
        return `
          <tr class="${rec.time !== null ? "tit3d-vol-row" : ""}" style="${isCur ? "outline:1.5px solid #38bdf8;" : ""}">
            <td><strong>${s.label}</strong></td>
            <td>${rec.temp !== null ? rec.temp.toFixed(1) : "—"}</td>
            <td>${rec.time !== null ? rec.time.toFixed(1) : "—"}</td>
            <td>${rec.invTime !== null ? rec.invTime.toFixed(4) : "—"}</td>
          </tr>
        `;
      }).join("");

      const completed = TEMP_SETS.map((s) => sim.records[s.id]).filter((r) => r.temp !== null && r.time !== null);

      drawChart(chartTimeCanvas, {
        title: "Graf 1: Masa (t) vs Suhu / Time vs Temp",
        xLabel: "Suhu / Temp Na₂S₂O₃ (°C)",
        yLabel: "Masa / Time, t (s)",
        yMin: 0,
        yMax: 50,
        yFmt: (v) => v.toFixed(0),
        ptFmt: (v) => `${v.toFixed(1)}s`,
        color: "#f59e0b",
        points: completed.map((r) => ({ x: r.temp, y: r.time }))
      });

      drawChart(chartInvCanvas, {
        title: "Graf 2: 1/Masa (Kadar) vs Suhu / 1/Time vs Temp",
        xLabel: "Suhu / Temp Na₂S₂O₃ (°C)",
        yLabel: "1/masa / 1/time (s⁻¹)",
        yMin: 0,
        yMax: 0.11,
        yFmt: (v) => v.toFixed(2),
        ptFmt: (v) => v.toFixed(3),
        color: "#34d399",
        points: completed.map((r) => ({ x: r.temp, y: r.invTime }))
      });
    }

    // ==================== KAD RUMUSAN & TEORI PERLANGGARAN (LANGKAH 7) ====================
    function renderSummaryCard() {
      const shouldShow = sim.step === 7 || sim.showSummary;
      summaryCard.classList.toggle("hidden", !shouldShow);
      if (!shouldShow) return;

      const completedCount = TEMP_SETS.filter((s) => sim.records[s.id].time !== null).length;

      summaryCard.innerHTML = `
        <div class="tit3d-sum-head">
          <div>
            <span class="hero-pill pill-lime">RUMUSAN EKSPERIMEN 7.3 (SP 7.2.1) • KSSM TINGKATAN 4 <em class="bi-en-inline">SUMMARY EXP 7.3 (LS 7.2.1)</em></span>
            <h4 style="margin-top:0.35rem;color:#f8fafc;">Analisis Graf, Persamaan Kimia &amp; Teori Perlanggaran (${completedCount}/5 Set Direkod)<span class="bi-en">Graph Analysis, Chemical Equations &amp; Collision Theory (${completedCount}/5 Sets Recorded)</span></h4>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-dark btn-sm" id="r3CloseSumBtn">✕ Tutup Rumusan <em class="bi-en-inline">Close</em></button>
          </div>
        </div>

        <div class="grid-2" style="margin-top:0.75rem;">
          <div class="tit3d-sum-box">
            <strong class="tit3d-sum-kicker">👁️ Pemerhatian &amp; Kesimpulan<span class="bi-en">Observation &amp; Conclusion</span></strong>
            <p>Mendakan <strong>kuning sulfur, S(p)</strong> terbentuk dan menyebabkan larutan menjadi keruh sehingga tanda <strong>'X'</strong> tidak kelihatan dari atas. <strong>Semakin tinggi suhu larutan Na₂S₂O₃, semakin singkat masa</strong> yang diambil (nilai 1/masa semakin besar), maka <strong>kadar tindak balas semakin tinggi</strong>.<span class="bi-en">A <strong>yellow precipitate of sulphur, S(s)</strong> is formed, turning the solution cloudy until the <strong>'X'</strong> mark is no longer visible from above. <strong>The higher the temperature of Na₂S₂O₃ solution, the shorter the time</strong> taken (higher 1/time value), hence the <strong>higher the rate of reaction</strong>.</span></p>
          </div>
          <div class="tit3d-sum-box">
            <strong class="tit3d-sum-kicker">📋 Pemboleh Ubah (Kertas 3 SPM)<span class="bi-en">Variables (SPM Paper 3)</span></strong>
            <p><strong>PM <em class="bi-en-inline">MV</em>:</strong> Suhu larutan Na₂S₂O₃ (°C) <em class="bi-en-inline">Temp of Na₂S₂O₃</em><br/>
            <strong>PB <em class="bi-en-inline">RV</em>:</strong> Masa untuk tanda 'X' tidak kelihatan (s) / Kadar tindak balas (1/masa) <em class="bi-en-inline">Time for 'X' to disappear / Rate</em><br/>
            <strong>PD <em class="bi-en-inline">CV</em>:</strong> 50.0 cm³ Na₂S₂O₃ 0.2 mol dm⁻³, 5.0 cm³ H₂SO₄ 1.0 mol dm⁻³, saiz kelalang kon &amp; tanda 'X' <em class="bi-en-inline">flask size &amp; 'X' mark</em>.</p>
          </div>
        </div>

        <div class="grid-2" style="margin-top:0.65rem;">
          <div class="eq-box" style="margin:0;">
            <span class="micro-label" style="color:#6ee7b7;display:block;margin-bottom:0.25rem;">PERSAMAAN KIMIA SEIMBANG <em class="bi-en-inline">BALANCED CHEMICAL EQUATION</em></span>
            <strong style="font-family:var(--font-mono);font-size:0.86rem;color:#f8fafc;">Na₂S₂O₃(ak) + H₂SO₄(ak) → Na₂SO₄(ak) + S(p) + SO₂(g) + H₂O(ce)</strong>
          </div>
          <div class="eq-box" style="margin:0;">
            <span class="micro-label" style="color:#38bdf8;display:block;margin-bottom:0.25rem;">PERSAMAAN ION <em class="bi-en-inline">IONIC EQUATION</em></span>
            <strong style="font-family:var(--font-mono);font-size:0.86rem;color:#f8fafc;">S₂O₃²⁻(ak) + 2H⁺(ak) → S(p) + SO₂(g) + H₂O(ce)</strong>
          </div>
        </div>

        <div class="tit3d-sum-box" style="margin-top:0.65rem;border-color:rgba(56,189,248,0.45);">
          <strong class="tit3d-sum-kicker" style="color:#38bdf8;">⚡ Penerangan Teori Perlanggaran (Skema Esei Skor A+ SPM)<span class="bi-en">Collision Theory Explanation (SPM A+ Essay Scheme)</span></strong>
          <ol style="margin:0.35rem 0 0 1.2rem;padding:0;line-height:1.6;">
            <li>Apabila suhu larutan natrium tiosulfat meningkat, <strong>tenaga kinetik</strong> ion tiosulfat (S₂O₃²⁻) dan ion hidrogen (H⁺) meningkat.<span class="bi-en">When the temperature of sodium thiosulphate solution increases, the <strong>kinetic energy</strong> of thiosulphate ions (S₂O₃²⁻) and hydrogen ions (H⁺) increases.</span></li>
            <li>Ion-ion bergerak lebih pantas, maka lebih banyak ion mencapai atau melebihi <strong>tenaga pengaktifan (Eₐ)</strong>.<span class="bi-en">The ions move faster, so more ions achieve or exceed the <strong>activation energy (Eₐ)</strong>.</span></li>
            <li><strong>Frekuensi perlanggaran antara ion S₂O₃²⁻ dengan ion H⁺</strong> meningkat.<span class="bi-en">The <strong>frequency of collisions between S₂O₃²⁻ ions and H⁺ ions</strong> increases.</span></li>
            <li><strong>Frekuensi perlanggaran berkesan</strong> meningkat; oleh itu, <strong>kadar tindak balas meningkat</strong>.<span class="bi-en">The <strong>frequency of effective collisions</strong> increases; therefore, the <strong>rate of reaction increases</strong>.</span></li>
          </ol>
        </div>

        <div class="tit3d-tip-strip">
          <strong>🎯 Tip Kertas 3 SPM (Definisi Secara Operasi — DSO) <em class="bi-en-inline">SPM Paper 3 Tip (Operational Definition)</em>:</strong>
          Kadar tindak balas ialah <em>masa yang diambil untuk tanda 'X' tidak kelihatan lagi</em> apabila asid sulfurik 1.0 mol dm⁻³ ditambahkan kepada larutan natrium tiosulfat 0.2 mol dm⁻³ pada suhu berbeza. (<strong>Kadar tindak balas ∝ 1/masa</strong> kerana kuantiti mendakan sulfur yang diperlukan untuk menyembunyikan tanda 'X' adalah sama bagi semua set).
          <span class="bi-en">Rate of reaction is <em>the time taken for the 'X' mark to disappear from sight</em> when 1.0 mol dm⁻³ sulphuric acid is added to 0.2 mol dm⁻³ sodium thiosulphate solution at different temperatures. (<strong>Rate of reaction ∝ 1/time</strong> because the amount of sulphur precipitate needed to obscure the 'X' mark is the same for all sets).</span>
        </div>
      `;

      const closeBtn = summaryCard.querySelector("#r3CloseSumBtn");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          sim.showSummary = false;
          if (sim.step === 7) sim.step = 6;
          renderUI();
        });
      }
    }

    // ==================== KEMAS KINI READOUTS & SOROTAN ====================
    function updateLiveReadouts() {
      tempReadout.textContent = `${sim.currentTemp.toFixed(1)} °C`;
      tempReadout.style.color = sim.currentTemp >= 40 ? "#fb7185" : sim.currentTemp > 30 ? "#fbbf24" : "#38bdf8";
      tempOverlayVal.textContent = `${sim.currentTemp.toFixed(1)} °C`;
      tempOverlay.classList.toggle("hidden", !(sim.step === 2 && sim.flaskLocation === "gauze"));

      timerReadout.textContent = `${sim.stopwatchTime.toFixed(1)} s`;
      timerReadout.style.color = sim.reactionRunning ? "#34d399" : "#e2e8f0";

      const pct = Math.round(sim.turbidity * 100);
      if (pct <= 2) {
        cloudReadout.textContent = "Jernih / Clear (0%)";
        cloudReadout.style.color = "#cbd5e1";
      } else if (pct < 85) {
        cloudReadout.textContent = `Keruh Kuning / Cloudy (${pct}%)`;
        cloudReadout.style.color = "#fde047";
      } else {
        cloudReadout.textContent = `Legap — 'X' Hilang / Hidden! (${pct}%)`;
        cloudReadout.style.color = "#34d399";
      }

      if (sim.camPreset === "topx" && sim.step === 5) {
        if (pct >= 88) {
          topXTag.textContent = "🎯 TANDA 'X' HILANG / DISAPPEARED! KLIK HENTIKAN JAM / STOP WATCH!";
          topXTag.style.borderColor = "#34d399";
          topXTag.style.color = "#6ee7b7";
        } else {
          topXTag.textContent = `👁️ Pandangan Atas / Top View — Kekeruhan / Turbidity: ${pct}%`;
          topXTag.style.borderColor = "rgba(56,189,248,0.55)";
          topXTag.style.color = "#bae6fd";
        }
      }
    }

    function updateHighlights() {
      const curSet = getCurrentSet();
      cyl50.setHighlight(sim.step === 1);
      tripod.setHighlight(sim.step === 2 && curSet.needsHeat && sim.flaskLocation !== "gauze");
      bunsen.setHighlight(sim.step === 2 && curSet.needsHeat && sim.flaskLocation === "gauze");
      crossPaper.setHighlight(sim.step === 3 && sim.flaskLocation === "gauze");
      cyl10.setHighlight(sim.step === 4);
      stopwatch3d.setHighlight(sim.step === 5 && sim.reactionRunning);
      flask.setHighlight(sim.step === 1 || sim.step === 4);
    }

    // ==================== PAPAR PANEL KAWALAN MENGIKUT LANGKAH ====================
    function renderUI() {
      const meta = STEP_META[sim.step - 1];
      const curSet = getCurrentSet();

      setPill.textContent = `${curSet.label} (${curSet.temp.toFixed(1)} °C)`;
      stepBadge.innerHTML = `Langkah ${sim.step} / 7 <em class="bi-en-inline">Step ${sim.step} / 7</em>`;
      stepKicker.innerHTML = `PROSEDUR KSSM • LANGKAH ${sim.step} DARIPADA 7 <em class="bi-en-inline">STEP ${sim.step} OF 7</em>`;
      stepTitle.innerHTML = `${meta.title}<span class="bi-en">${meta.titleEn}</span>`;
      stepDesc.innerHTML = `${meta.desc}<span class="bi-en">${meta.descEn}</span>`;

      stepperEl.innerHTML = STEP_META.map((s) => {
        const cls = s.num < sim.step ? "done" : s.num === sim.step ? "active" : "locked";
        return `
          <div class="tit3d-step-chip ${cls}" title="${s.title} / ${s.titleEn}">
            <span class="tit3d-snum">${s.num < sim.step ? "✓" : s.num}</span>
            <span class="tit3d-slabel">${s.short} <em class="bi-en-inline">${s.shortEn}</em></span>
          </div>
        `;
      }).join("");

      const busyDis = sim.busyAnim ? "disabled" : "";
      let html = "";

      if (sim.step === 1) {
        html = `
          <div class="tit3d-trial-pills" style="margin-bottom:0.2rem;">
            ${TEMP_SETS.map((s) => `
              <button type="button" class="tit3d-tpill ${s.id === sim.currentSetId ? "active" : ""} ${sim.records[s.id].time !== null ? "done" : ""}" data-pick-set-s1="${s.id}">
                ${s.label}: ${s.temp.toFixed(0)} °C${sim.records[s.id].time !== null ? " ✓" : ""}
              </button>
            `).join("")}
          </div>
          <button type="button" id="r3PourThioBtn" class="btn btn-lime" ${busyDis}>
            🧪 Sukat &amp; Tuang 50.0 cm³ Na₂S₂O₃ 0.2 mol dm⁻³ <em class="bi-en-inline">Measure &amp; Pour Na₂S₂O₃</em>
          </button>
          <small class="tit3d-micro-hint">💡 Anda juga boleh klik terus <strong>Silinder Penyukat 50 cm³</strong> di sebelah kanan meja 3D.<span class="bi-en">You can also click the <strong>50 cm³ Measuring Cylinder</strong> directly on the right of the 3D bench.</span></small>
        `;
      } else if (sim.step === 2) {
        const setPickHtml = `
          <div class="tit3d-trial-pills">
            ${TEMP_SETS.map((s) => `
              <button type="button" class="tit3d-tpill ${s.id === sim.currentSetId ? "active" : ""} ${sim.records[s.id].time !== null ? "done" : ""}" data-pick-set-s2="${s.id}" ${sim.burnerLit ? "disabled" : ""}>
                ${s.label}: ${s.temp.toFixed(0)} °C${sim.records[s.id].time !== null ? " ✓" : ""}
              </button>
            `).join("")}
          </div>
        `;
        if (!curSet.needsHeat) {
          html = `
            ${setPickHtml}
            <div class="tit3d-substep-ok">🌡️ Set 1 (Suhu Bilik ~28.0 °C): Tidak memerlukan pemanasan penunu Bunsen.<span class="bi-en">Set 1 (Room Temp ~28.0 °C): Does not require Bunsen burner heating.</span></div>
            <button type="button" id="r3SkipHeatBtn" class="btn btn-lime" ${busyDis}>
              ✓ Teruskan dengan Suhu Bilik (28.0 °C) &rarr; Langkah 3 <em class="bi-en-inline">Continue at Room Temp → Step 3</em>
            </button>
          `;
        } else if (sim.flaskLocation !== "gauze") {
          html = `
            ${setPickHtml}
            <button type="button" id="r3PlaceGauzeBtn" class="btn btn-brand" ${busyDis}>
              🔥 2A. Letakkan Kelalang Kon di Atas Kasa Dawai &amp; Masukkan Termometer <em class="bi-en-inline">Place Flask on Gauze &amp; Insert Thermometer</em>
            </button>
            <small class="tit3d-micro-hint">💡 Atau klik terus <strong>Tungku Kaki Tiga &amp; Kasa Dawai</strong> di sebelah kiri meja 3D.<span class="bi-en">Or click the <strong>Tripod Stand &amp; Wire Gauze</strong> directly on the left of the 3D bench.</span></small>
          `;
        } else {
          const reached = sim.currentTemp >= curSet.temp - 0.5;
          html = `
            ${setPickHtml}
            <div class="tit3d-progress-wrap">
              <div class="tit3d-progress-meta">
                <span>Suhu semasa <em class="bi-en-inline">Current</em>: <strong id="r3HeatCurLbl">${sim.currentTemp.toFixed(1)} °C</strong></span>
                <span>Sasaran <em class="bi-en-inline">Target</em>: <strong style="color:#fbbf24;">${curSet.temp.toFixed(1)} °C</strong></span>
              </div>
              <div class="tit3d-progress-track">
                <div class="tit3d-progress-fill" id="r3HeatProgBar" style="width:${Math.min(100, Math.max(0, Math.round(((sim.currentTemp - 28) / Math.max(1, curSet.temp - 28)) * 100)))}%"></div>
              </div>
            </div>
            <button type="button" id="r3BurnerBtn" class="btn ${sim.burnerLit ? (reached ? "btn-lime" : "btn-danger") : "btn-brand"}" ${busyDis}>
              ${sim.burnerLit ? (reached ? `✓ Padamkan Api Sekarang (${curSet.temp.toFixed(1)} °C Tercapai!) <em class="bi-en-inline">Extinguish Flame Now!</em>` : "⏹ Padamkan Api Penunu Bunsen <em class=\"bi-en-inline\">Extinguish Burner</em>") : "🔥 2B. Nyalakan Penunu Bunsen <em class=\"bi-en-inline\">Light Bunsen Burner</em>"}
            </button>
            <small class="tit3d-micro-hint">💡 Klik <strong>Penunu Bunsen</strong> di dalam 3D atau butang di atas. Padamkan api sebaik sahaja suhu mencecah ${curSet.temp.toFixed(1)} °C.<span class="bi-en">Click the <strong>Bunsen Burner</strong> in 3D or the button above. Extinguish the flame as soon as the temperature reaches ${curSet.temp.toFixed(1)} °C.</span></small>
          `;
        }
      } else if (sim.step === 3) {
        if (sim.flaskLocation === "gauze") {
          html = `
            <button type="button" id="r3MovePaperBtn" class="btn btn-brand" ${busyDis}>
              📄 3A. Pindahkan Kelalang Kon ke Atas Kertas Bertanda 'X' <em class="bi-en-inline">Move Flask onto 'X' Mark Paper</em>
            </button>
            <small class="tit3d-micro-hint">💡 Atau klik terus <strong>Kertas Putih Bertanda 'X'</strong> di tengah meja 3D.<span class="bi-en">Or click the <strong>White Paper Marked 'X'</strong> directly at the centre of the 3D bench.</span></small>
          `;
        } else {
          html = `
            <div class="tit3d-substep-ok">✓ Kelalang kon berada tepat di atas tanda 'X'. Suhu dibaca: <strong>${sim.currentTemp.toFixed(1)} °C</strong><span class="bi-en">Conical flask is placed right over the 'X' mark. Temperature read: <strong>${sim.currentTemp.toFixed(1)} °C</strong></span></div>
            <div class="tit3d-reading-row">
              <input type="text" inputmode="decimal" id="r3TempInput" class="input-field tit3d-input" placeholder="cth/e.g: ${sim.currentTemp.toFixed(1)}" value="${sim.currentTemp.toFixed(1)}" autocomplete="off" />
              <span class="tit3d-unit">°C</span>
              <button type="button" id="r3ConfirmTempBtn" class="btn btn-lime btn-sm">✓ Rekod Suhu Awal <em class="bi-en-inline">Record Temp</em></button>
            </div>
            <small class="tit3d-micro-hint">📏 Rekod bacaan termometer kepada <strong>1 tempat perpuluhan</strong> mengikut piawaian Kertas 3 SPM.<span class="bi-en">Record thermometer reading to <strong>1 decimal place</strong> according to SPM Paper 3 standards.</span></small>
          `;
        }
      } else if (sim.step === 4) {
        html = `
          <button type="button" id="r3PourAcidBtn" class="btn btn-lime" ${busyDis}>
            ⏱️ Tuang 5.0 cm³ H₂SO₄ 1.0 M &amp; Mulakan Jam Randik Serentak! <em class="bi-en-inline">Pour H₂SO₄ &amp; Start Stopwatch</em>
          </button>
          <small class="tit3d-micro-hint">💡 Atau klik terus <strong>Silinder Penyukat 10 cm³ (H₂SO₄)</strong> di kanan meja 3D.<span class="bi-en">Or click the <strong>10 cm³ Measuring Cylinder (H₂SO₄)</strong> directly on the right of the 3D bench.</span></small>
        `;
      } else if (sim.step === 5) {
        const pct = Math.round(sim.turbidity * 100);
        html = `
          <div class="tit3d-drop-banner">
            ⏱️ <strong>Tindak balas sedang berlaku!</strong> Perhatikan tanda 'X' dari atas. Hentikan jam randik sebaik tanda 'X' hilang!<span class="bi-en"><strong>Reaction in progress!</strong> Observe the 'X' mark from above. Stop the stopwatch as soon as the 'X' mark disappears!</span>
          </div>
          <div class="tit3d-progress-wrap">
            <div class="tit3d-progress-meta">
              <span>Masa Jam Randik <em class="bi-en-inline">Stopwatch</em>: <strong id="r3LiveSwLbl">${sim.stopwatchTime.toFixed(1)} s</strong></span>
              <strong id="r3LivePctLbl">Kekeruhan / Turbidity: ${pct}%</strong>
            </div>
            <div class="tit3d-progress-track"><div class="tit3d-progress-fill" id="r3LiveCloudBar" style="width:${pct}%;background:linear-gradient(90deg,#38bdf8,#facc15);"></div></div>
          </div>
          <div class="btn-row">
            <button type="button" id="r3StopWatchBtn" class="btn btn-danger">⏹ Hentikan Jam Randik <em class="bi-en-inline">Stop</em></button>
            <button type="button" id="r3SpeedBtn" class="btn ${sim.speedMultiplier === 2 ? "btn-brand" : "btn-dark"} btn-sm">
              ${sim.speedMultiplier === 2 ? "⏩ Kelajuan: 2× (Aktif) <em class=\"bi-en-inline\">Speed: 2×</em>" : "⏩ Lajukan Masa 2× <em class=\"bi-en-inline\">2× Speed</em>"}
            </button>
            <button type="button" id="r3ResetWatchBtn" class="btn btn-dark btn-sm">↺ Set Semula Set <em class="bi-en-inline">Reset Set</em></button>
          </div>
          <small class="tit3d-micro-hint">💡 Mod <strong>Lajukan Masa 2×</strong> mempercepatkan masa menunggu kelas sambil mengekalkan bacaan saat tindak balas yang sebenar.<span class="bi-en"><strong>2× Speed</strong> mode shortens waiting time while preserving the actual reaction time readings.</span></small>
        `;
      } else if (sim.step === 6 || sim.step === 7) {
        const nextSet = TEMP_SETS.find((s) => sim.records[s.id].time === null);
        const doneCount = TEMP_SETS.filter((s) => sim.records[s.id].time !== null).length;
        html = `
          <div class="tit3d-substep-ok">🎉 Data ${curSet.label} telah direkodkan! (${doneCount}/5 set suhu lengkap)<span class="bi-en">${curSet.label} data recorded! (${doneCount}/5 temperature sets completed)</span></div>
          <div class="btn-row">
            ${nextSet ? `<button type="button" id="r3NextSetBtn" class="btn btn-lime">▶ Jalankan ${nextSet.label} (${nextSet.temp.toFixed(1)} °C) <em class="bi-en-inline">Run ${nextSet.label}</em></button>` : ""}
            <button type="button" id="r3OpenSumBtn" class="btn btn-brand btn-sm">📋 Langkah 7: Rumusan &amp; Teori Perlanggaran <em class="bi-en-inline">Step 7: Summary &amp; Theory</em></button>
          </div>
          <small class="tit3d-micro-hint">📊 Semak <strong>Graf Suhu vs Masa</strong> dan <strong>Graf Suhu vs 1/masa</strong> di bawah!<span class="bi-en">Check the <strong>Temperature vs Time</strong> and <strong>Temperature vs 1/time</strong> graphs below!</span></small>
        `;
      }

      actionArea.innerHTML = html;

      // Pautkan peristiwa butang langkah
      actionArea.querySelectorAll("[data-pick-set-s1]").forEach((b) => {
        b.addEventListener("click", () => {
          sim.currentSetId = b.dataset.pickSetS1;
          updateTableAndGraphs();
          renderUI();
        });
      });
      actionArea.querySelectorAll("[data-pick-set-s2]").forEach((b) => {
        b.addEventListener("click", () => {
          if (sim.burnerLit) return;
          sim.currentSetId = b.dataset.pickSetS2;
          const ns = getCurrentSet();
          if (!ns.needsHeat && sim.flaskLocation === "gauze") {
            flask.group.position.copy(FLASK_PAPER_POS);
            thermometer.group.position.copy(THERM_REST_POS);
            sim.flaskLocation = "paper";
            sim.thermInserted = false;
            sim.currentTemp = 28.0;
            thermometer.setTemperature(28.0);
            setCameraPreset("overview");
          }
          updateTableAndGraphs();
          renderUI();
        });
      });

      const pourThioBtn = actionArea.querySelector("#r3PourThioBtn");
      if (pourThioBtn) pourThioBtn.addEventListener("click", () => handleAction("pour_thio"));

      const skipHeatBtn = actionArea.querySelector("#r3SkipHeatBtn");
      if (skipHeatBtn) {
        skipHeatBtn.addEventListener("click", () => {
          sim.currentTemp = 28.0;
          sim.heatingDone = true;
          sim.step = 3;
          renderUI();
        });
      }

      const gauzeBtn = actionArea.querySelector("#r3PlaceGauzeBtn");
      if (gauzeBtn) gauzeBtn.addEventListener("click", () => handleAction("place_gauze"));

      const burnerBtn = actionArea.querySelector("#r3BurnerBtn");
      if (burnerBtn) burnerBtn.addEventListener("click", () => handleAction("toggle_burner"));

      const movePaperBtn = actionArea.querySelector("#r3MovePaperBtn");
      if (movePaperBtn) movePaperBtn.addEventListener("click", () => handleAction("place_paper"));

      const confirmTempBtn = actionArea.querySelector("#r3ConfirmTempBtn");
      const tempInp = actionArea.querySelector("#r3TempInput");
      if (confirmTempBtn && tempInp) {
        const sub = () => confirmInitialTemp(tempInp.value);
        confirmTempBtn.addEventListener("click", sub);
        tempInp.addEventListener("keydown", (e) => { if (e.key === "Enter") sub(); });
      }

      const pourAcidBtn = actionArea.querySelector("#r3PourAcidBtn");
      if (pourAcidBtn) pourAcidBtn.addEventListener("click", () => handleAction("pour_acid"));

      const stopWatchBtn = actionArea.querySelector("#r3StopWatchBtn");
      if (stopWatchBtn) stopWatchBtn.addEventListener("click", () => handleAction("stop_watch"));

      const speedBtn = actionArea.querySelector("#r3SpeedBtn");
      if (speedBtn) {
        speedBtn.addEventListener("click", () => {
          sim.speedMultiplier = sim.speedMultiplier === 1 ? 2 : 1;
          renderUI();
        });
      }

      const resetWatchBtn = actionArea.querySelector("#r3ResetWatchBtn");
      if (resetWatchBtn) resetWatchBtn.addEventListener("click", () => startSet(sim.currentSetId));

      const nextSetBtn = actionArea.querySelector("#r3NextSetBtn");
      if (nextSetBtn) {
        nextSetBtn.addEventListener("click", () => {
          const ns = TEMP_SETS.find((s) => sim.records[s.id].time === null);
          if (ns) startSet(ns.id);
        });
      }

      const openSumBtn = actionArea.querySelector("#r3OpenSumBtn");
      if (openSumBtn) {
        openSumBtn.addEventListener("click", () => {
          sim.step = 7;
          sim.showSummary = true;
          renderUI();
          summaryCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      }

      updateLiveReadouts();
      updateHighlights();
      renderSummaryCard();
    }

    container.querySelector("#r3ShowSummaryBtn").addEventListener("click", () => {
      sim.showSummary = !sim.showSummary;
      if (sim.showSummary && sim.step === 6) sim.step = 7;
      renderUI();
      if (sim.showSummary) summaryCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    container.querySelector("#r3ResetAllBtn").addEventListener("click", resetAllSets);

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
    let prevReachedFlag = false;

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min(0.25, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsedTotal += dt;

      // 1. Animasi kamera pratetap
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

      // 2. Animasi prosedural radas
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

      // 3. Pemanasan Penunu Bunsen & Termometer (Langkah 2)
      bunsen.updateFlame(elapsedTotal);
      if (sim.step === 2 && sim.burnerLit && !sim.busyAnim) {
        const curSet = getCurrentSet();
        const maxCap = curSet.temp + 0.8;
        if (sim.currentTemp < maxCap) {
          sim.currentTemp = Math.min(maxCap, sim.currentTemp + dt * 4.2);
          thermometer.setTemperature(sim.currentTemp);
          flask.setSteamIntensity(Math.min(1, (sim.currentTemp - 28) / 22));
        }
        const curLbl = actionArea.querySelector("#r3HeatCurLbl");
        const bar = actionArea.querySelector("#r3HeatProgBar");
        if (curLbl) curLbl.textContent = `${sim.currentTemp.toFixed(1)} °C`;
        if (bar) {
          bar.style.width = `${Math.min(100, Math.round(((sim.currentTemp - 28) / Math.max(1, curSet.temp - 28)) * 100))}%`;
        }
        const reachedNow = sim.currentTemp >= curSet.temp - 0.3;
        if (reachedNow && !prevReachedFlag) {
          prevReachedFlag = true;
          showAlert(`🔔 Suhu sasaran <strong>${curSet.temp.toFixed(1)} °C</strong> telah dicapai! Klik <strong>Padamkan Api</strong> sekarang.<span class="bi-en">Target temperature <strong>${curSet.temp.toFixed(1)} °C</strong> reached! Click <strong>Extinguish Flame</strong> now.</span>`, "success");
          renderUI();
        }
        updateLiveReadouts();
      } else {
        prevReachedFlag = false;
      }

      // Wap halus semasa larutan panas
      flask.updateSteam(dt);

      // 4. Tindak balas mendakan sulfur & Jam Randik (Langkah 5)
      if (sim.step === 5 && sim.reactionRunning && !sim.busyAnim) {
        const curSet = getCurrentSet();
        sim.stopwatchTime += dt * sim.speedMultiplier;
        // Lengkung S realistik pembentukan koloid sulfur: jernih awal -> semakin keruh -> legap sepenuhnya pada t_true
        const rawProg = Math.min(1.15, sim.stopwatchTime / curSet.trueTime);
        const smoothCloud = Math.min(1.0, Math.pow(Math.max(0, (rawProg - 0.08) / 0.92), 1.35));
        sim.turbidity = smoothCloud;
        flask.setTurbidity(sim.turbidity);
        stopwatch3d.setTime(sim.stopwatchTime, true);

        const swLbl = actionArea.querySelector("#r3LiveSwLbl");
        const pctLbl = actionArea.querySelector("#r3LivePctLbl");
        const cBar = actionArea.querySelector("#r3LiveCloudBar");
        const pct = Math.round(sim.turbidity * 100);
        if (swLbl) swLbl.textContent = `${sim.stopwatchTime.toFixed(1)} s`;
        if (pctLbl) pctLbl.textContent = `Kekeruhan / Turbidity: ${pct}%`;
        if (cBar) cBar.style.width = `${pct}%`;

        updateLiveReadouts();
      }

      // 5. Goncangan kelalang kon
      if (sim.swirlEnergy > 0.005 && !sim.busyAnim) {
        const base = sim.flaskLocation === "gauze" ? FLASK_GAUZE_POS : FLASK_PAPER_POS;
        sim.swirlPhase += dt * 11.0;
        flask.setSwirlMotion(sim.swirlPhase, sim.swirlEnergy, base.x, base.z);
        sim.swirlEnergy = Math.max(0, sim.swirlEnergy - dt * 0.7);
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    // ==================== PEMULAAN ====================
    updateTableAndGraphs();
    renderUI();
    setCameraPreset("overview", true);
    rafId = requestAnimationFrame(animate);

    // ==================== PEMBERSIHAN WEBGL (UNMOUNT) ====================
    return function dispose() {
      if (disposed) return;
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (alertTimer) clearTimeout(alertTimer);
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

  global.KIMIA_RATE_TEMP_3D = { mountRateTempLab3D };
})(window);
