/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Interaktif Eksperimen Wajib T4 Bab 7
   Kesan Kepekatan terhadap Kadar Tindak Balas (Na₂S₂O₃ + Air Suling + H₂SO₄)
   Mengguna semula 100% radas 3D daripada ApparatusLibrary (sifar geometri baharu).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const OrbitControls = THREE && THREE.OrbitControls;
  const APP = global.KIMIA_APPARATUS_3D;

  if (!THREE || !OrbitControls || !APP) {
    console.error("RateConcLab3D: Three.js / OrbitControls / ApparatusLibrary belum dimuatkan.");
    return;
  }

  const {
    createStudioEnvironment,
    createLabBench,
    createConicalFlask,
    createCrossPaper,
    createMeasuringCylinder,
    createStopwatch3D,
    createAutoLabHand,
    createLabelSign,
    disposeObject3D
  } = APP;

  const COLOR_CLEAR = new THREE.Color(0xeef6ff);

  // 5 Set Kepekatan (Jumlah isi padu sentiasa malar = 50.0 cm³ termasuk 5.0 cm³ H₂SO₄)
  const CONC_SETS = [
    { id: "c1", num: 1, label: "Set 1", volThio: 45.0, volWater: 0.0,  conc: 0.20, trueTime: 18.0 },
    { id: "c2", num: 2, label: "Set 2", volThio: 40.0, volWater: 5.0,  conc: 0.18, trueTime: 22.0 },
    { id: "c3", num: 3, label: "Set 3", volThio: 35.0, volWater: 10.0, conc: 0.16, trueTime: 28.0 },
    { id: "c4", num: 4, label: "Set 4", volThio: 30.0, volWater: 15.0, conc: 0.14, trueTime: 36.0 },
    { id: "c5", num: 5, label: "Set 5", volThio: 25.0, volWater: 20.0, conc: 0.12, trueTime: 48.0 }
  ];

  const STEP_META = [
    {
      num: 1,
      short: "Sukat & Cairkan",
      title: "Langkah 1: Sukat Larutan Na₂S₂O₃ & Air Suling (Jumlah Isi Padu Malar)",
      desc: "Pilih set kepekatan (Set 1–5), kemudian sukat larutan Na₂S₂O₃ 0.2 mol dm⁻³ dan air suling ke dalam kelalang kon di atas kertas putih bertanda 'X'."
    },
    {
      num: 2,
      short: "Tuang H₂SO₄",
      title: "Langkah 2: Tambah 5.0 cm³ H₂SO₄ 1.0 mol dm⁻³, Goncang & Mula Jam Randik",
      desc: "Klik Silinder Penyukat 10 cm³ (H₂SO₄) untuk menuangkan 5.0 cm³ asid sulfurik dengan pantas (jumlah isi padu = 50.0 cm³), goncangkan dan mulakan jam randik serta-merta."
    },
    {
      num: 3,
      short: "Perhati 'X' & Stop",
      title: "Langkah 3: Perhatikan Tanda 'X' dari Atas & Hentikan Jam Randik",
      desc: "Lihat secara menegak melalui kamera 'Pandangan Atas (Tanda X)'. Klik Hentikan Jam Randik sebaik sahaja mendakan kuning sulfur menutupi tanda 'X' sepenuhnya."
    },
    {
      num: 4,
      short: "Graf & Rumusan",
      title: "Langkah 4: Jadual Keputusan, Graf Linear Kepekatan vs 1/Masa & Teori Perlanggaran",
      desc: "Bandingkan kepekatan (mol dm⁻³) dengan nilai 1/masa (s⁻¹) bagi kesemua 5 set pada graf linear langsung serta semak penerangan Teori Perlanggaran KSSM."
    }
  ];

  function mountRateConcLab3D(container) {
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
            <strong>⚠️ WebGL Tidak Disokong pada Pelayar Ini</strong>
            <p>Sila aktifkan Hardware Acceleration atau gunakan pelayar moden untuk menjalankan Simulasi Makmal 3D.</p>
          </div>
        </div>
      `;
      return () => {};
    }

    // ==================== BINA HTML / HUD ====================
    container.innerHTML = `
      <div class="sim-dark-stage tit3d-shell stack-md">
        <!-- Penukar 5 Set Kepekatan -->
        <div class="e3-mode-bar" role="tablist" aria-label="Pilih Set Kepekatan">
          ${CONC_SETS.map((s) => `
            <button type="button" class="btn btn-sm c3-set-btn" data-cset="${s.id}" id="c3Set_${s.id}">
              🧪 ${s.label}: ${s.conc.toFixed(2)} M (${s.volThio.toFixed(0)}+${s.volWater.toFixed(0)} cm³)
            </button>
          `).join("")}
        </div>

        <!-- Bar Atas Tajuk & Kamera -->
        <div class="tit3d-topbar">
          <div class="tit3d-title-wrap">
            <div class="tit3d-badges">
              <span class="hero-pill pill-lime">EKSPERIMEN 7.2 (SP 7.2.1) • 3D</span>
              <span class="hero-pill pill-white" id="c3SetPill">Set 1 • 0.20 mol dm⁻³</span>
              <span class="hero-pill pill-pink" id="c3StepBadge">Langkah 1 / 4</span>
            </div>
            <h4 class="tit3d-heading">Kesan Kepekatan terhadap Kadar Tindak Balas (Na₂S₂O₃ + Air Suling + H₂SO₄)</h4>
          </div>

          <div class="tit3d-cam-bar" role="group" aria-label="Pratetap Kamera 3D">
            <button type="button" class="btn btn-sm btn-brand c3-cam-btn active" data-cam="overview" id="c3CamOverview">
              🖥️ Pandangan Meja
            </button>
            <button type="button" class="btn btn-sm btn-dark c3-cam-btn" data-cam="topx" id="c3CamTopX">
              👁️ Pandangan Atas (Tanda 'X')
            </button>
            <button type="button" class="btn btn-sm btn-dark c3-cam-btn" data-cam="flask" id="c3CamFlask">
              🧪 Zum Kelalang &amp; Jam
            </button>
          </div>
        </div>

        <!-- Bar 4 Langkah KSSM -->
        <div class="tit3d-stepper c3-stepper-4" id="c3Stepper" aria-label="Prosedur 4 Langkah Kesan Kepekatan"></div>

        <!-- Susun Atur Utama -->
        <div class="tit3d-layout">
          <!-- KIRI: Viewport 3D + Readouts -->
          <div class="tit3d-viewport-col stack-sm">
            <div class="tit3d-viewport-wrap" id="c3ViewportWrap">
              <div class="tit3d-canvas-host" id="c3CanvasHost"></div>

              <div class="tit3d-meniscus-hud hidden" id="c3TopXHud" aria-hidden="true">
                <div class="tit3d-meniscus-tag" id="c3TopXTag">👁️ Pandangan Menegak dari Atas — Hentikan Jam Randik Sebaik Tanda 'X' Hilang!</div>
              </div>

              <div class="tit3d-hover-tip hidden" id="c3HoverTip"></div>

              <div class="tit3d-orbit-hint">
                <span>🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik terus radas 3D atau guna butang kawalan</span>
              </div>
            </div>

            <div class="readout-row three tit3d-readouts">
              <div class="readout-card">
                <span>KEPEKATAN Na₂S₂O₃</span>
                <strong id="c3ConcReadout" style="color:#38bdf8;">0.20 mol dm⁻³</strong>
              </div>
              <div class="readout-card">
                <span>JAM RANDIK</span>
                <strong id="c3TimerReadout" style="color:#34d399;">0.0 s</strong>
              </div>
              <div class="readout-card">
                <span>KEKERUHAN SULFUR</span>
                <strong id="c3CloudReadout" style="color:#cbd5e1;">Jernih (0%)</strong>
              </div>
            </div>
          </div>

          <!-- KANAN: Kawalan Langkah + Jadual Keputusan SPM -->
          <div class="tit3d-control-col stack-sm">
            <div class="tit3d-alert hidden" id="c3AlertBox" role="alert"></div>

            <div class="sim-subpanel tit3d-step-card stack-sm">
              <div class="tit3d-step-head">
                <span class="micro-label" style="color:#38bdf8;" id="c3StepKicker">PROSEDUR KSSM • LANGKAH 1</span>
                <h5 id="c3StepTitle" class="tit3d-step-title"></h5>
              </div>
              <p id="c3StepDesc" class="tit3d-step-desc"></p>
              <div id="c3ActionArea" class="stack-sm"></div>
            </div>

            <!-- Jadual Keputusan SPM Langsung (5 Set Kepekatan) -->
            <div class="sim-subpanel stack-sm">
              <div class="tit3d-table-head">
                <div>
                  <span class="micro-label" style="color:#6ee7b7;">JADUAL KEPUTUSAN (EKSPERIMEN 7.2 • SPM KERTAS 3)</span>
                  <div class="tit3d-table-sub">Jumlah isi padu malar = <strong>50.0 cm³</strong> (termasuk 5.0 cm³ H₂SO₄)</div>
                </div>
                <button type="button" class="btn btn-dark btn-sm" id="c3ResetAllBtn">🔄 Set Semula</button>
              </div>
              <div class="tit3d-table-wrap">
                <table class="tit3d-spm-table">
                  <thead>
                    <tr>
                      <th>Set</th>
                      <th>Na₂S₂O₃ + Air</th>
                      <th>Kepekatan / M</th>
                      <th>Masa, t / s</th>
                      <th>1/masa / s⁻¹</th>
                    </tr>
                  </thead>
                  <tbody id="c3TableBody"></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Graf Linear Kepekatan melawan 1/Masa & Kepekatan melawan Masa -->
        <div class="sim-subpanel stack-sm" id="c3GraphPanel">
          <div class="tit3d-table-head">
            <div>
              <span class="micro-label" style="color:#38bdf8;">GRAF ANALISIS LANGSUNG (GARIS LURUS KEPEKATAN VS 1/MASA)</span>
              <div class="tit3d-table-sub">Semakin tinggi kepekatan Na₂S₂O₃, semakin tinggi nilai 1/masa (berkadar terus secara linear)</div>
            </div>
            <button type="button" class="btn btn-dark btn-sm" id="c3ToggleSumBtn">📋 Rumusan Teori Perlanggaran</button>
          </div>
          <div class="grid-2">
            <div class="r3-chart-box">
              <canvas id="c3ChartLinear" width="440" height="230" class="sim-canvas dark"></canvas>
            </div>
            <div class="r3-chart-box">
              <canvas id="c3ChartTime" width="440" height="230" class="sim-canvas dark"></canvas>
            </div>
          </div>
        </div>

        <!-- Kad Rumusan Teori Perlanggaran (Langkah 4) -->
        <div class="sim-subpanel tit3d-summary-card hidden" id="c3SummaryCard"></div>
      </div>
    `;

    // ==================== RUJUKAN DOM ====================
    const canvasHost = container.querySelector("#c3CanvasHost");
    const viewportWrap = container.querySelector("#c3ViewportWrap");
    const topXHud = container.querySelector("#c3TopXHud");
    const topXTag = container.querySelector("#c3TopXTag");
    const hoverTip = container.querySelector("#c3HoverTip");
    const stepperEl = container.querySelector("#c3Stepper");
    const alertBox = container.querySelector("#c3AlertBox");
    const setPill = container.querySelector("#c3SetPill");
    const stepBadge = container.querySelector("#c3StepBadge");
    const stepKicker = container.querySelector("#c3StepKicker");
    const stepTitle = container.querySelector("#c3StepTitle");
    const stepDesc = container.querySelector("#c3StepDesc");
    const actionArea = container.querySelector("#c3ActionArea");
    const concReadout = container.querySelector("#c3ConcReadout");
    const timerReadout = container.querySelector("#c3TimerReadout");
    const cloudReadout = container.querySelector("#c3CloudReadout");
    const tableBody = container.querySelector("#c3TableBody");
    const chartLinearCanvas = container.querySelector("#c3ChartLinear");
    const chartTimeCanvas = container.querySelector("#c3ChartTime");
    const summaryCard = container.querySelector("#c3SummaryCard");
    const setButtons = Array.from(container.querySelectorAll(".c3-set-btn"));
    const camButtons = Array.from(container.querySelectorAll(".c3-cam-btn"));

    // ==================== ENJIN THREE.JS ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);
    scene.fog = new THREE.Fog(0x0b1324, 16, 32);

    const initW = Math.max(300, canvasHost.clientWidth || 640);
    const initH = Math.max(300, canvasHost.clientHeight || 460);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 60);
    camera.position.set(0.0, 4.15, 8.8);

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
    controls.target.set(0, 1.25, 0.15);
    controls.update();

    // ==================== SUSUNAN RADAS (100% GUNA SEMULA APPARATUSLIBRARY) ====================
    scene.add(createLabBench());

    // Tengah: Kertas Putih Bertanda 'X' + Kelalang Kon 250 cm³
    const crossPaper = createCrossPaper();
    crossPaper.group.position.set(0, 0, 0.25);
    scene.add(crossPaper.group);

    const FLASK_POS = new THREE.Vector3(0, crossPaper.topY, 0.25);
    const flask = createConicalFlask();
    flask.group.position.copy(FLASK_POS);
    scene.add(flask.group);

    // Kiri: Silinder Penyukat 50 cm³ (Na₂S₂O₃ 0.2 M) & Silinder Penyukat 50 cm³ (Air Suling)
    const THIO_REST = new THREE.Vector3(-2.35, 0, -0.15);
    const cylThio = createMeasuringCylinder(50, "Na₂S₂O₃", "0.2 M", 0xbae6fd);
    cylThio.group.position.copy(THIO_REST);
    scene.add(cylThio.group);

    const WATER_REST = new THREE.Vector3(-3.35, 0, 0.72);
    const cylWater = createMeasuringCylinder(50, "Air Suling", "H₂O", 0xe0f2fe);
    cylWater.group.position.copy(WATER_REST);
    scene.add(cylWater.group);

    // Kanan: Silinder Penyukat 10 cm³ (H₂SO₄ 1.0 M) & Jam Randik Digital 3D
    const ACID_REST = new THREE.Vector3(2.35, 0, -0.10);
    const cylAcid = createMeasuringCylinder(10, "H₂SO₄", "1.0 M", 0xfde68a);
    cylAcid.group.position.copy(ACID_REST);
    cylAcid.setFillFraction(0.5);
    scene.add(cylAcid.group);

    const stopwatch3d = createStopwatch3D();
    stopwatch3d.group.position.set(2.25, 0, 1.28);
    stopwatch3d.group.rotation.y = -0.35;
    scene.add(stopwatch3d.group);

    // ==================== PAPAN LABEL 3D BERKONTRAS TINGGI ====================
    const signThio = createLabelSign("Na₂S₂O₃ 0.2 M", "45.0 cm³", { width: 1.32, height: 0.36, borderColor: "#38bdf8" });
    signThio.mesh.position.set(-2.35, 2.48, -0.22);
    scene.add(signThio.mesh);

    const signWater = createLabelSign("Air Suling (H₂O)", "0.0 cm³", { width: 1.32, height: 0.36, borderColor: "#93c5fd" });
    signWater.mesh.position.set(-3.35, 2.48, 0.72);
    scene.add(signWater.mesh);

    const signCross = createLabelSign("Kertas Bertanda 'X'", "Kelalang Kon 250 cm³", { width: 1.56, height: 0.38, borderColor: "#facc15" });
    signCross.mesh.position.set(0.0, 0.22, 1.62);
    signCross.mesh.rotation.x = -0.44;
    scene.add(signCross.mesh);

    const signAcid = createLabelSign("H₂SO₄ 1.0 M", "5.0 cm³ (Asid)", { width: 1.26, height: 0.36, borderColor: "#fbbf24" });
    signAcid.mesh.position.set(2.35, 2.02, -0.10);
    scene.add(signAcid.mesh);

    const signWatch = createLabelSign("Jam Randik Digital", "Rekod Masa (t / s)", { width: 1.34, height: 0.36, borderColor: "#34d399" });
    signWatch.mesh.position.set(2.25, 0.22, 2.02);
    signWatch.mesh.rotation.x = -0.42;
    scene.add(signWatch.mesh);

    // ==================== TANGAN MAKMAL BERSARUNG TANGAN 3D ====================
    const autoHand = createAutoLabHand(scene, { scale: 0.76, side: "right" });

    const interactables = [
      { root: cylThio.group, action: "pour_thio", tip: "Silinder Penyukat 50 cm³ (Na₂S₂O₃ 0.2 M) — Klik untuk tuang ke kelalang kon" },
      { root: cylWater.group, action: "pour_water", tip: "Silinder Penyukat 50 cm³ (Air Suling) — Klik untuk cairkan larutan" },
      { root: cylAcid.group, action: "pour_acid", tip: "Silinder Penyukat 10 cm³ (H₂SO₄ 1.0 M) — Klik untuk tuang asid & mula jam randik" },
      { root: stopwatch3d.group, action: "stop_watch", tip: "Jam Randik Digital — Klik untuk hentikan masa sebaik tanda 'X' hilang" },
      { root: flask.group, action: "swirl_flask", tip: "Kelalang Kon 250 cm³ — Klik untuk goncang larutan" }
    ];

    // ==================== KEADAAN SIMULASI 4 LANGKAH ====================
    const sim = {
      currentSetId: "c1",
      records: { c1: null, c2: null, c3: null, c4: null, c5: null },
      step: 1, // 1..4
      thioPoured: false,
      waterPoured: false,
      flaskVol: 0,
      reactionRunning: false,
      stopwatchTime: 0,
      turbidity: 0,
      speedMultiplier: 1,
      swirlEnergy: 0,
      swirlPhase: 0,
      busyAnim: null,
      camPreset: "overview",
      camTransition: null,
      showSummary: false
    };

    function getSet() {
      return CONC_SETS.find((s) => s.id === sim.currentSetId) || CONC_SETS[0];
    }

    // Daftar radas bagi tangan makmal 3D bersarung tangan
    autoHand.register(cylThio.group, { offset: [0.32, 1.18, 0.08], rot: [0.08, 0.14, 0.0], pose: "grip", priority: 4 });
    autoHand.register(cylWater.group, { offset: [0.32, 1.18, 0.08], rot: [0.08, 0.14, 0.0], pose: "grip", priority: 4 });
    autoHand.register(cylAcid.group, { offset: [0.22, 0.92, 0.06], rot: [0.08, 0.14, 0.0], pose: "grip", priority: 4 });
    autoHand.register(flask.group, {
      offset: [0.26, 1.38, 0.06],
      rot: [0.10, 0.16, -0.06],
      pose: "grip",
      priority: 3,
      activeFn: () => sim.swirlEnergy > 0.14
    });
    autoHand.register(stopwatch3d.group, { offset: [0.16, 0.26, 0.10], rot: [0.28, 0.14, -0.10], pose: "press", scale: 0.88, priority: 3 });

    // ==================== PRATETAP KAMERA ====================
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
      if (preset === "flask") {
        return {
          pos: new THREE.Vector3(0.92, 2.10, 4.15 * Math.min(1.22, narrowBoost)),
          target: new THREE.Vector3(0.62, 0.68, 0.55),
          fov: 34
        };
      }
      return {
        pos: new THREE.Vector3(-0.15, 4.05, 8.85 * Math.min(1.28, narrowBoost)),
        target: new THREE.Vector3(-0.2, 1.2, 0.25),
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

    camButtons.forEach((b) => b.addEventListener("click", () => setCameraPreset(b.dataset.cam)));

    // ==================== AMARAN BM ====================
    let alertTimer = null;
    function showAlert(msg, kind = "warn") {
      alertBox.className = `tit3d-alert ${kind}`;
      alertBox.innerHTML = msg;
      alertBox.classList.remove("hidden");
      if (alertTimer) clearTimeout(alertTimer);
      if (kind !== "error") alertTimer = setTimeout(() => alertBox.classList.add("hidden"), 6500);
    }
    function hideAlert() { alertBox.classList.add("hidden"); }

    // ==================== MULAKAN SET KEPEKATAN ====================
    function startSet(setId, quiet = false) {
      if (sim.busyAnim) return;
      sim.currentSetId = setId;
      const s = getSet();
      sim.step = 1;
      sim.thioPoured = false;
      sim.waterPoured = s.volWater <= 0.01;
      sim.flaskVol = 0;
      sim.reactionRunning = false;
      sim.stopwatchTime = 0;
      sim.turbidity = 0;
      sim.swirlEnergy = 0;

      flask.group.position.copy(FLASK_POS);
      flask.setLiquidVolume(0);
      flask.setTurbidity(0);
      flask.setSwirlMotion(0, 0, FLASK_POS.x, FLASK_POS.z);

      cylThio.group.position.copy(THIO_REST);
      cylThio.group.rotation.set(0, 0, 0);
      cylThio.setFillFraction(s.volThio / 50.0);

      cylWater.group.position.copy(WATER_REST);
      cylWater.group.rotation.set(0, 0, 0);
      cylWater.setFillFraction(s.volWater / 50.0);

      cylAcid.group.position.copy(ACID_REST);
      cylAcid.group.rotation.set(0, 0, 0);
      cylAcid.setFillFraction(0.5);

      signThio.setText("Na₂S₂O₃ 0.2 M", `${s.volThio.toFixed(1)} cm³`, "#38bdf8");
      signWater.setText("Air Suling (H₂O)", `${s.volWater.toFixed(1)} cm³`, "#93c5fd");

      stopwatch3d.setTime(0, false);
      setCameraPreset("overview");
      if (!quiet) {
        showAlert(`🔄 Memulakan <strong>${s.label} (${s.conc.toFixed(2)} mol dm⁻³)</strong>: ${s.volThio.toFixed(1)} cm³ Na₂S₂O₃ + ${s.volWater.toFixed(1)} cm³ air suling.`, "info");
      }
      renderUI();
    }

    setButtons.forEach((b) => b.addEventListener("click", () => startSet(b.dataset.cset)));

    // ==================== ANIMASI TUANG SILINDER ====================
    function runPourCylAnim(cylObj, restPos, startFrac, addVol, fromRight, onFinish) {
      if (sim.busyAnim) return;
      hideAlert();
      const pourPos = new THREE.Vector3(fromRight ? 0.58 : -0.62, 2.22, 0.25);
      const tiltDir = fromRight ? 1 : -1;
      const startFlaskVol = sim.flaskVol;

      sim.busyAnim = {
        t: 0,
        dur: 1.2,
        onUpdate(p) {
          if (p < 0.3) {
            cylObj.group.position.lerpVectors(restPos, pourPos, p / 0.3);
            cylObj.group.rotation.z = tiltDir * (p / 0.3) * 0.42;
          } else if (p < 0.74) {
            const k = (p - 0.3) / 0.44;
            cylObj.group.position.copy(pourPos);
            cylObj.group.rotation.z = tiltDir * (0.42 + k * 0.96);
            cylObj.setFillFraction(startFrac * (1 - k));
            sim.flaskVol = +(startFlaskVol + k * addVol).toFixed(1);
            flask.setLiquidVolume(sim.flaskVol);
            flask.setLiquidAppearance(COLOR_CLEAR, 0.26);
          } else {
            const k = (p - 0.74) / 0.26;
            cylObj.group.position.lerpVectors(pourPos, restPos, k);
            cylObj.group.rotation.z = tiltDir * (1 - k) * 1.38;
          }
        },
        onDone() {
          cylObj.group.position.copy(restPos);
          cylObj.group.rotation.set(0, 0, 0);
          cylObj.setFillFraction(0);
          sim.flaskVol = +(startFlaskVol + addVol).toFixed(1);
          flask.setLiquidVolume(sim.flaskVol);
          flask.setTurbidity(0);
          onFinish();
        }
      };
      renderUI();
    }

    // ==================== PENGENDALI KETAT 4 LANGKAH ====================
    function handleAction(actionId) {
      if (sim.busyAnim) {
        showAlert("⏳ Sila tunggu animasi semasa selesai terlebih dahulu.", "info");
        return;
      }
      const s = getSet();

      if (actionId === "pour_thio") {
        if (sim.step !== 1 || sim.thioPoured) {
          return showAlert("ℹ️ Larutan Na₂S₂O₃ bagi set ini sudah disukat ke dalam kelalang kon.", "info");
        }
        runPourCylAnim(cylThio, THIO_REST, s.volThio / 50.0, s.volThio, false, () => {
          sim.thioPoured = true;
          if (sim.waterPoured) {
            sim.step = 2;
            showAlert(`✅ <strong>${s.volThio.toFixed(1)} cm³ Na₂S₂O₃ 0.2 M</strong> dituang (tiada air suling bagi Set 1). Teruskan ke <strong>Langkah 2</strong>: Tambah 5.0 cm³ H₂SO₄ &amp; mulakan jam randik!`, "success");
          } else {
            showAlert(`✅ <strong>${s.volThio.toFixed(1)} cm³ Na₂S₂O₃</strong> dituang. Seterusnya klik <strong>Silinder Air Suling</strong> untuk menambah <strong>${s.volWater.toFixed(1)} cm³ air suling</strong> bagi mengekalkan jumlah isi padu malar!`, "info");
          }
          renderUI();
        });
        return;
      }

      if (actionId === "pour_water") {
        if (sim.step !== 1) return showAlert("ℹ️ Pencairan air suling hanya dilakukan pada Langkah 1.", "info");
        if (!sim.thioPoured) return showAlert("⛔ Sukat dan tuang larutan <strong>Na₂S₂O₃ 0.2 mol dm⁻³</strong> terlebih dahulu!", "error");
        if (sim.waterPoured) return showAlert("ℹ️ Air suling sudah ditambah bagi set ini.", "info");
        runPourCylAnim(cylWater, WATER_REST, s.volWater / 50.0, s.volWater, false, () => {
          sim.waterPoured = true;
          sim.swirlEnergy = 0.65;
          sim.step = 2;
          showAlert(`✅ <strong>${s.volWater.toFixed(1)} cm³ air suling</strong> ditambah (kepekatan berkesan = <strong>${s.conc.toFixed(2)} mol dm⁻³</strong>). Teruskan ke <strong>Langkah 2</strong>: Tambah 5.0 cm³ H₂SO₄ &amp; mulakan jam randik serentak!`, "success");
          renderUI();
        });
        return;
      }

      if (actionId === "pour_acid") {
        if (sim.step < 2) {
          return showAlert("⛔ Lengkapkan <strong>Langkah 1</strong> (sukat Na₂S₂O₃ dan air suling ke dalam kelalang kon) terlebih dahulu sebelum menambah asid sulfurik!", "error");
        }
        if (sim.step > 2) return showAlert("ℹ️ 5.0 cm³ asid sulfurik sudah ditambah bagi set ini.", "info");
        runPourCylAnim(cylAcid, ACID_REST, 0.5, 5.0, true, () => {
          sim.swirlEnergy = 0.95;
          sim.stopwatchTime = 0;
          sim.turbidity = 0;
          sim.reactionRunning = true;
          sim.step = 3;
          autoHand.pulse(stopwatch3d.group, 0.9);
          setCameraPreset("topx");
          showAlert("⏱️ <strong>5.0 cm³ H₂SO₄ ditambah &amp; Jam Randik dimulakan serentak!</strong> Perhatikan tanda 'X' dari atas — klik <strong>Hentikan Jam Randik</strong> sebaik tanda 'X' tidak lagi kelihatan.", "info");
          renderUI();
        });
        return;
      }

      if (actionId === "stop_watch") {
        if (sim.step !== 3 || !sim.reactionRunning) {
          return showAlert("⛔ Jam randik hanya dihentikan pada <strong>Langkah 3</strong> selepas asid sulfurik dituangkan.", "error");
        }
        const progress = sim.stopwatchTime / s.trueTime;
        if (progress < 0.86) {
          return showAlert(
            `👀 <strong>Tanda 'X' masih kelihatan dengan jelas!</strong> (Kekeruhan baru ${Math.round(sim.turbidity * 100)}%). Tunggu mendakan kuning sulfur menutupi tanda 'X' sepenuhnya sebelum menghentikan jam randik.`,
            "warn"
          );
        }
        sim.reactionRunning = false;
        autoHand.pulse(stopwatch3d.group, 1.0);
        const recTime = +Math.max(s.trueTime * 0.96, Math.min(s.trueTime * 1.07, sim.stopwatchTime)).toFixed(1);
        const inv = +(1 / recTime).toFixed(4);
        sim.records[s.id] = { time: recTime, invTime: inv };
        stopwatch3d.setTime(recTime, false);
        sim.step = 4;
        sim.showSummary = true;
        showAlert(
          `🎯 <strong>Tepat!</strong> ${s.label} (${s.conc.toFixed(2)} M): t = <strong>${recTime.toFixed(1)} s</strong>, 1/masa = <strong>${inv.toFixed(4)} s⁻¹</strong>. Data telah diplot pada graf linear di bawah!`,
          "success"
        );
        renderUI();
        return;
      }

      if (actionId === "swirl_flask") {
        if (sim.flaskVol <= 0.1) return showAlert("⛔ Kelalang kon masih kosong! Mulakan Langkah 1 dahulu.", "error");
        sim.swirlEnergy = 0.85;
        autoHand.pulse(flask.group, 1.05);
      }
    }

    function resetAllSets() {
      sim.records = { c1: null, c2: null, c3: null, c4: null, c5: null };
      sim.showSummary = false;
      startSet("c1", true);
      showAlert("🔄 Semua 5 set kepekatan, jadual dan graf telah ditetapkan semula.", "info");
    }

    container.querySelector("#c3ResetAllBtn").addEventListener("click", resetAllSets);
    container.querySelector("#c3ToggleSumBtn").addEventListener("click", () => {
      sim.showSummary = !sim.showSummary;
      renderSummaryCard();
      if (sim.showSummary) summaryCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // ==================== GRAF LINEAR KEPEKATAN VS 1/MASA & MASA ====================
    function drawChart(canvas, opts) {
      const ctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, W, H);

      const padL = 54, padR = 20, padT = 32, padB = 38;
      const plotW = W - padL - padR, plotH = H - padT - padB;

      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 12px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(opts.title, W / 2, 18);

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

      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 10.5px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(opts.xLabel, padL + plotW / 2, H - 8);

      ctx.save();
      ctx.translate(14, padT + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(opts.yLabel, 0, 0);
      ctx.restore();

      const xMin = 0.08, xMax = 0.22;
      for (let c = 0.10; c <= 0.221; c += 0.02) {
        const x = padL + ((c - xMin) / (xMax - xMin)) * plotW;
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 9.5px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(c.toFixed(2), x, padT + plotH + 14);
      }

      for (let j = 0; j <= 4; j++) {
        const val = opts.yMin + ((4 - j) / 4) * (opts.yMax - opts.yMin);
        const y = padT + (j / 4) * plotH;
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 9.5px 'JetBrains Mono', monospace";
        ctx.textAlign = "right";
        ctx.fillText(opts.yFmt(val), padL - 6, y + 3);
      }

      const toX = (c) => padL + ((c - xMin) / (xMax - xMin)) * plotW;
      const toY = (v) => padT + plotH - ((v - opts.yMin) / (opts.yMax - opts.yMin)) * plotH;
      const pts = opts.points.slice().sort((a, b) => a.x - b.x);

      if (!pts.length) {
        ctx.fillStyle = "rgba(148,163,184,0.6)";
        ctx.font = "600 11px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Rekod sekurang-kurangnya 1 set kepekatan untuk memplot graf", padL + plotW / 2, padT + plotH / 2);
        return;
      }

      // Garis penyuaian terbaik (linear bagi 1/masa, lengkung bagi masa)
      if (pts.length >= 2) {
        ctx.strokeStyle = opts.color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        if (opts.linearFit) {
          const n = pts.length;
          const sx = pts.reduce((a, p) => a + p.x, 0);
          const sy = pts.reduce((a, p) => a + p.y, 0);
          const sxy = pts.reduce((a, p) => a + p.x * p.y, 0);
          const sxx = pts.reduce((a, p) => a + p.x * p.x, 0);
          const m = (n * sxy - sx * sy) / Math.max(1e-9, n * sxx - sx * sx);
          const b = (sy - m * sx) / n;
          ctx.moveTo(toX(pts[0].x), toY(m * pts[0].x + b));
          ctx.lineTo(toX(pts[n - 1].x), toY(m * pts[n - 1].x + b));
        } else {
          pts.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(toX(p.x), toY(p.y));
            else ctx.lineTo(toX(p.x), toY(p.y));
          });
        }
        ctx.stroke();
      }

      for (const p of pts) {
        const px = toX(p.x), py = toY(p.y);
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
      tableBody.innerHTML = CONC_SETS.map((s) => {
        const rec = sim.records[s.id];
        const isCur = s.id === sim.currentSetId;
        return `
          <tr class="${rec ? "tit3d-vol-row" : ""}" style="${isCur ? "outline:1.5px solid #38bdf8;" : ""}">
            <td><strong>${s.label}</strong></td>
            <td>${s.volThio.toFixed(0)} + ${s.volWater.toFixed(0)} cm³</td>
            <td>${s.conc.toFixed(2)}</td>
            <td>${rec ? rec.time.toFixed(1) : "—"}</td>
            <td>${rec ? rec.invTime.toFixed(4) : "—"}</td>
          </tr>
        `;
      }).join("");

      const donePts = CONC_SETS.filter((s) => !!sim.records[s.id]).map((s) => ({
        conc: s.conc,
        time: sim.records[s.id].time,
        inv: sim.records[s.id].invTime
      }));

      drawChart(chartLinearCanvas, {
        title: "Graf Linear: 1/Masa (Kadar) melawan Kepekatan Na₂S₂O₃",
        xLabel: "Kepekatan Na₂S₂O₃ / mol dm⁻³",
        yLabel: "1/masa / s⁻¹",
        yMin: 0,
        yMax: 0.065,
        yFmt: (v) => v.toFixed(3),
        ptFmt: (v) => v.toFixed(4),
        color: "#34d399",
        linearFit: true,
        points: donePts.map((p) => ({ x: p.conc, y: p.inv }))
      });

      drawChart(chartTimeCanvas, {
        title: "Graf Masa (t) melawan Kepekatan Na₂S₂O₃",
        xLabel: "Kepekatan Na₂S₂O₃ / mol dm⁻³",
        yLabel: "Masa, t / s",
        yMin: 0,
        yMax: 55,
        yFmt: (v) => v.toFixed(0),
        ptFmt: (v) => `${v.toFixed(1)}s`,
        color: "#f59e0b",
        linearFit: false,
        points: donePts.map((p) => ({ x: p.conc, y: p.time }))
      });
    }

    function renderSummaryCard() {
      const doneCount = CONC_SETS.filter((s) => !!sim.records[s.id]).length;
      const show = sim.step === 4 || sim.showSummary;
      summaryCard.classList.toggle("hidden", !show);
      if (!show) return;

      summaryCard.innerHTML = `
        <div class="tit3d-sum-head">
          <div>
            <span class="hero-pill pill-lime">RUMUSAN EKSPERIMEN WAJIB T4 BAB 7 • KESAN KEPEKATAN</span>
            <h4 style="margin-top:0.35rem;color:#f8fafc;">Analisis Graf Linear &amp; Penerangan Teori Perlanggaran (${doneCount}/5 Set Direkod)</h4>
          </div>
          <button type="button" class="btn btn-dark btn-sm" id="c3CloseSumBtn">✕ Tutup</button>
        </div>

        <div class="grid-2" style="margin-top:0.75rem;">
          <div class="eq-box" style="margin:0;">
            <span class="micro-label" style="color:#6ee7b7;display:block;margin-bottom:0.2rem;">PERSAMAAN KIMIA &amp; ION</span>
            <div style="font-family:var(--font-mono);font-size:0.82rem;color:#f8fafc;line-height:1.55;">
              Na₂S₂O₃(ak) + H₂SO₄(ak) → Na₂SO₄(ak) + S(p) + SO₂(g) + H₂O(ce)<br/>
              <strong style="color:#38bdf8;">Ion: S₂O₃²⁻(ak) + 2H⁺(ak) → S(p) + SO₂(g) + H₂O(ce)</strong>
            </div>
          </div>
          <div class="tit3d-sum-box">
            <strong class="tit3d-sum-kicker">📈 Kesimpulan Graf Linear</strong>
            <p>Graf <strong>kepekatan Na₂S₂O₃ melawan 1/masa</strong> adalah <strong>garis lurus berkadar terus</strong>. Semakin tinggi kepekatan larutan Na₂S₂O₃, semakin singkat masa tanda 'X' hilang, maka <strong>kadar tindak balas semakin tinggi</strong>.</p>
          </div>
        </div>

        <div class="tit3d-sum-box" style="margin-top:0.65rem;border-color:rgba(56,189,248,0.45);">
          <strong class="tit3d-sum-kicker" style="color:#38bdf8;">⚡ Penerangan Teori Perlanggaran (Skema Esei Skor A+ SPM)</strong>
          <ol style="margin:0.35rem 0 0 1.2rem;padding:0;line-height:1.6;">
            <li>Apabila kepekatan larutan natrium tiosulfat meningkat, <strong>bilangan ion tiosulfat (S₂O₃²⁻) per unit isi padu</strong> meningkat.</li>
            <li><strong>Frekuensi perlanggaran antara ion S₂O₃²⁻ dengan ion H⁺</strong> meningkat.</li>
            <li><strong>Frekuensi perlanggaran berkesan</strong> meningkat.</li>
            <li>Oleh itu, <strong>kadar tindak balas meningkat</strong>.</li>
          </ol>
        </div>

        <div class="tit3d-tip-strip">
          <strong>🎯 Tip Kertas 3 SPM (Mengapa Air Suling Ditambah?):</strong>
          Air suling ditambah supaya <strong>jumlah isi padu larutan sentiasa malar (50.0 cm³)</strong> bagi semua 5 set. Ini memastikan kedalaman larutan di atas tanda 'X' adalah sama supaya kuantiti mendakan sulfur yang diperlukan untuk menyembunyikan tanda 'X' adalah tetap bagi setiap eksperimen!
        </div>
      `;

      summaryCard.querySelector("#c3CloseSumBtn").addEventListener("click", () => {
        sim.showSummary = false;
        renderSummaryCard();
      });
    }

    // ==================== KEMAS KINI READOUTS & UI ====================
    function updateLiveReadouts() {
      const s = getSet();
      concReadout.textContent = `${s.conc.toFixed(2)} mol dm⁻³`;
      timerReadout.textContent = `${sim.stopwatchTime.toFixed(1)} s`;
      timerReadout.style.color = sim.reactionRunning ? "#34d399" : "#e2e8f0";

      const pct = Math.round(sim.turbidity * 100);
      if (pct <= 2) {
        cloudReadout.textContent = "Jernih (0%)";
        cloudReadout.style.color = "#cbd5e1";
      } else if (pct < 85) {
        cloudReadout.textContent = `Keruh Kuning (${pct}%)`;
        cloudReadout.style.color = "#fde047";
      } else {
        cloudReadout.textContent = `Legap — 'X' Hilang! (${pct}%)`;
        cloudReadout.style.color = "#34d399";
      }

      if (sim.camPreset === "topx" && sim.step === 3) {
        if (pct >= 88) {
          topXTag.textContent = "🎯 TANDA 'X' TIDAK KELIHATAN! KLIK HENTIKAN JAM RANDIK SEKARANG!";
          topXTag.style.borderColor = "#34d399";
          topXTag.style.color = "#6ee7b7";
        } else {
          topXTag.textContent = `👁️ Pandangan Atas — Kekeruhan Sulfur: ${pct}% (Tunggu tanda 'X' hilang)`;
          topXTag.style.borderColor = "rgba(56,189,248,0.55)";
          topXTag.style.color = "#bae6fd";
        }
      }
    }

    function renderUI() {
      const s = getSet();
      const meta = STEP_META[sim.step - 1];

      setButtons.forEach((b) => {
        const act = b.dataset.cset === sim.currentSetId;
        const done = !!sim.records[b.dataset.cset];
        const def = CONC_SETS.find((x) => x.id === b.dataset.cset);
        b.classList.toggle("btn-brand", act);
        b.classList.toggle("btn-dark", !act);
        b.textContent = `${done ? "✓" : "🧪"} ${def.label}: ${def.conc.toFixed(2)} M (${def.volThio.toFixed(0)}+${def.volWater.toFixed(0)})`;
      });

      setPill.textContent = `${s.label} • ${s.conc.toFixed(2)} mol dm⁻³`;
      stepBadge.textContent = `Langkah ${sim.step} / 4`;
      stepKicker.textContent = `PROSEDUR KSSM • LANGKAH ${sim.step} DARIPADA 4`;
      stepTitle.textContent = meta.title;
      stepDesc.textContent = meta.desc;

      stepperEl.innerHTML = STEP_META.map((st) => {
        const cls = st.num < sim.step || (st.num === 4 && !!sim.records[s.id]) ? "done" : st.num === sim.step ? "active" : "locked";
        return `
          <div class="tit3d-step-chip ${cls}" title="${st.title}">
            <span class="tit3d-snum">${cls === "done" ? "✓" : st.num}</span>
            <span class="tit3d-slabel">${st.short}</span>
          </div>
        `;
      }).join("");

      const busyDis = sim.busyAnim ? "disabled" : "";
      let html = "";

      if (sim.step === 1) {
        if (!sim.thioPoured) {
          html = `
            <button type="button" id="c3PourThioBtn" class="btn btn-lime" ${busyDis}>
              🧪 1A. Tuang ${s.volThio.toFixed(1)} cm³ Na₂S₂O₃ 0.2 mol dm⁻³ ke Kelalang Kon
            </button>
          `;
        } else if (!sim.waterPoured) {
          html = `
            <div class="tit3d-substep-ok">✓ ${s.volThio.toFixed(1)} cm³ Na₂S₂O₃ telah dimasukkan ke dalam kelalang kon.</div>
            <button type="button" id="c3PourWaterBtn" class="btn btn-brand" ${busyDis}>
              💧 1B. Tambah ${s.volWater.toFixed(1)} cm³ Air Suling (Kekal Jumlah 50.0 cm³)
            </button>
          `;
        }
      } else if (sim.step === 2) {
        html = `
          <div class="tit3d-substep-ok">✓ Campuran (${s.volThio.toFixed(1)} cm³ Na₂S₂O₃ + ${s.volWater.toFixed(1)} cm³ air) sedia — Kepekatan: <strong>${s.conc.toFixed(2)} mol dm⁻³</strong>.</div>
          <button type="button" id="c3PourAcidBtn" class="btn btn-lime" ${busyDis}>
            ⏱️ Tuang 5.0 cm³ H₂SO₄ 1.0 M, Goncang &amp; Mulakan Jam Randik Serentak!
          </button>
        `;
      } else if (sim.step === 3) {
        const pct = Math.round(sim.turbidity * 100);
        html = `
          <div class="tit3d-drop-banner">
            ⏱️ <strong>Tindak balas aktif (${s.conc.toFixed(2)} M)!</strong> Hentikan jam randik sebaik tanda 'X' tidak lagi kelihatan!
          </div>
          <div class="tit3d-progress-wrap">
            <div class="tit3d-progress-meta">
              <span>Masa: <strong id="c3LiveSwLbl">${sim.stopwatchTime.toFixed(1)} s</strong></span>
              <strong id="c3LivePctLbl">Kekeruhan: ${pct}%</strong>
            </div>
            <div class="tit3d-progress-track"><div class="tit3d-progress-fill" id="c3LiveCloudBar" style="width:${pct}%;background:linear-gradient(90deg,#38bdf8,#facc15);"></div></div>
          </div>
          <div class="btn-row">
            <button type="button" id="c3StopBtn" class="btn btn-danger">⏹ Hentikan Jam Randik (Stop)</button>
            <button type="button" id="c3SpeedBtn" class="btn ${sim.speedMultiplier === 2 ? "btn-brand" : "btn-dark"} btn-sm">
              ${sim.speedMultiplier === 2 ? "⏩ Kelajuan: 2× (Aktif)" : "⏩ Lajukan Masa 2×"}
            </button>
          </div>
        `;
      } else {
        const nxt = CONC_SETS.find((x) => !sim.records[x.id]);
        const doneN = CONC_SETS.filter((x) => !!sim.records[x.id]).length;
        html = `
          <div class="tit3d-substep-ok">🎉 ${s.label} (${s.conc.toFixed(2)} M) selesai direkodkan! (${doneN}/5 set kepekatan lengkap)</div>
          <div class="btn-row">
            ${nxt ? `<button type="button" id="c3NextSetBtn" class="btn btn-lime">▶ Jalankan ${nxt.label} (${nxt.conc.toFixed(2)} M)</button>` : ""}
            <button type="button" id="c3ScrollGraphBtn" class="btn btn-brand btn-sm">📈 Lihat Graf Linear &amp; Teori Perlanggaran</button>
          </div>
        `;
      }

      actionArea.innerHTML = html;

      const bTh = actionArea.querySelector("#c3PourThioBtn");
      if (bTh) bTh.addEventListener("click", () => handleAction("pour_thio"));
      const bWa = actionArea.querySelector("#c3PourWaterBtn");
      if (bWa) bWa.addEventListener("click", () => handleAction("pour_water"));
      const bAc = actionArea.querySelector("#c3PourAcidBtn");
      if (bAc) bAc.addEventListener("click", () => handleAction("pour_acid"));
      const bSt = actionArea.querySelector("#c3StopBtn");
      if (bSt) bSt.addEventListener("click", () => handleAction("stop_watch"));
      const bSp = actionArea.querySelector("#c3SpeedBtn");
      if (bSp) bSp.addEventListener("click", () => { sim.speedMultiplier = sim.speedMultiplier === 1 ? 2 : 1; renderUI(); });
      const bNx = actionArea.querySelector("#c3NextSetBtn");
      if (bNx) {
        const nxt = CONC_SETS.find((x) => !sim.records[x.id]);
        if (nxt) bNx.addEventListener("click", () => startSet(nxt.id));
      }
      const bSg = actionArea.querySelector("#c3ScrollGraphBtn");
      if (bSg) bSg.addEventListener("click", () => container.querySelector("#c3GraphPanel").scrollIntoView({ behavior: "smooth", block: "start" }));

      cylThio.setHighlight(sim.step === 1 && !sim.thioPoured);
      cylWater.setHighlight(sim.step === 1 && sim.thioPoured && !sim.waterPoured);
      cylAcid.setHighlight(sim.step === 2);
      stopwatch3d.setHighlight(sim.step === 3 && sim.reactionRunning);

      updateLiveReadouts();
      updateTableAndGraphs();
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
    let disposed = false;

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min(0.25, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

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

      if (sim.step === 3 && sim.reactionRunning && !sim.busyAnim) {
        const s = getSet();
        sim.stopwatchTime += dt * sim.speedMultiplier;
        const rawProg = Math.min(1.15, sim.stopwatchTime / s.trueTime);
        sim.turbidity = Math.min(1.0, Math.pow(Math.max(0, (rawProg - 0.08) / 0.92), 1.35));
        flask.setTurbidity(sim.turbidity);
        stopwatch3d.setTime(sim.stopwatchTime, true);

        const swL = actionArea.querySelector("#c3LiveSwLbl");
        const pcL = actionArea.querySelector("#c3LivePctLbl");
        const bar = actionArea.querySelector("#c3LiveCloudBar");
        const pct = Math.round(sim.turbidity * 100);
        if (swL) swL.textContent = `${sim.stopwatchTime.toFixed(1)} s`;
        if (pcL) pcL.textContent = `Kekeruhan: ${pct}%`;
        if (bar) bar.style.width = `${pct}%`;
        updateLiveReadouts();
      }

      if (sim.swirlEnergy > 0.005 && !sim.busyAnim) {
        sim.swirlPhase += dt * 11.0;
        flask.setSwirlMotion(sim.swirlPhase, sim.swirlEnergy, FLASK_POS.x, FLASK_POS.z);
        sim.swirlEnergy = Math.max(0, sim.swirlEnergy - dt * 0.7);
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    startSet("c1", true);
    setCameraPreset("overview", true);
    rafId = requestAnimationFrame(animate);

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

  global.KIMIA_RATE_CONC_3D = { mountRateConcLab3D };
})(window);
