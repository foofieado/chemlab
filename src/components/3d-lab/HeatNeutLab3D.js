/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Interaktif Eksperimen Wajib T5 Bab 3
   Haba Peneutralan: HCl + NaOH vs CH₃COOH + NaOH (Eksperimen 3A, SP 11.2.3)
   Kimia Tingkatan 5 KSSM — Bab 3: Termokimia
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const OrbitControls = THREE && THREE.OrbitControls;
  const APP = global.KIMIA_APPARATUS_3D;

  if (!THREE || !OrbitControls || !APP) {
    console.error("HeatNeutLab3D: Three.js / OrbitControls / ApparatusLibrary belum dimuatkan.");
    return;
  }

  const {
    createStudioEnvironment,
    createLabBench,
    createMeasuringCylinder,
    createThermometer,
    createPolystyreneCup,
    createAutoLabHand,
    createLabelSign,
    disposeObject3D
  } = APP;

  const REACTIONS = {
    hcl: {
      id: "hcl",
      label: "Eksperimen A: HCl + NaOH",
      labelEn: "Experiment A: HCl + NaOH",
      short: "HCl + NaOH (Asid Kuat)",
      shortEn: "HCl + NaOH (Strong Acid)",
      acidFormula: "HCl",
      acidName: "asid hidroklorik",
      acidNameEn: "hydrochloric acid",
      t1: 28.0,
      t2: 28.0,
      tPeak: 34.8,
      deltaT: 6.8,
      qJoules: 1428,
      moles: 0.025,
      deltaHCalc: -57.1,
      deltaHStd: -57.3,
      reactants: "HCl(ak) + NaOH(ak)",
      products: "NaCl(ak) + H₂O(ce)",
      ionicEq: "H⁺(ak) + OH⁻(ak) → H₂O(ce)   ΔH = −57.3 kJ mol⁻¹",
      ionicEqEn: "H⁺(aq) + OH⁻(aq) → H₂O(l)   ΔH = −57.3 kJ mol⁻¹",
      chemEq: "HCl(ak) + NaOH(ak) → NaCl(ak) + H₂O(ce)",
      chemEqEn: "HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)",
      explain: "HCl ialah asid kuat dan NaOH ialah alkali kuat yang kedua-duanya mengion lengkap 100% di dalam air. Semua haba yang dibebaskan datang terus daripada pembentukan 1 mol molekul air daripada ion H⁺ dan ion OH⁻ tanpa penyerapan haba tambahan.",
      explainEn: "HCl is a strong acid and NaOH is a strong alkali that both ionise 100% completely in water. All heat released comes directly from forming 1 mol of water molecules from H⁺ and OH⁻ ions without additional heat absorption."
    },
    ch3cooh: {
      id: "ch3cooh",
      label: "Eksperimen B: CH₃COOH + NaOH",
      labelEn: "Experiment B: CH₃COOH + NaOH",
      short: "CH₃COOH + NaOH (Asid Lemah)",
      shortEn: "CH₃COOH + NaOH (Weak Acid)",
      acidFormula: "CH₃COOH",
      acidName: "asid etanoik",
      acidNameEn: "ethanoic acid",
      t1: 28.0,
      t2: 28.0,
      tPeak: 34.6,
      deltaT: 6.6,
      qJoules: 1386,
      moles: 0.025,
      deltaHCalc: -55.4,
      deltaHStd: -55.2,
      reactants: "CH₃COOH(ak) + NaOH(ak)",
      products: "CH₃COONa(ak) + H₂O(ce)",
      ionicEq: "CH₃COOH(ak) + OH⁻(ak) → CH₃COO⁻(ak) + H₂O(ce)   ΔH = −55.2 kJ mol⁻¹",
      ionicEqEn: "CH₃COOH(aq) + OH⁻(aq) → CH₃COO⁻(aq) + H₂O(l)   ΔH = −55.2 kJ mol⁻¹",
      chemEq: "CH₃COOH(ak) + NaOH(ak) → CH₃COONa(ak) + H₂O(ce)",
      chemEqEn: "CH₃COOH(aq) + NaOH(aq) → CH₃COONa(aq) + H₂O(l)",
      explain: "Asid etanoik (CH₃COOH) ialah asid lemah yang hanya mengion separa di dalam air. Sebahagian tenaga haba yang dibebaskan semasa peneutralan diserap semula untuk mengionkan molekul CH₃COOH sepenuhnya kepada ion H⁺. Maka haba bersih dibebaskan lebih rendah (−55.2 kJ mol⁻¹ berbanding −57.3 kJ mol⁻¹).",
      explainEn: "Ethanoic acid (CH₃COOH) is a weak acid that only ionises partially in water. Some of the heat released during neutralisation is absorbed to completely ionise the remaining CH₃COOH molecules into H⁺ ions. Thus, less net heat is released (−55.2 kJ mol⁻¹ compared to −57.3 kJ mol⁻¹)."
    }
  };

  const STEP_META = [
    { num: 1, short: "Suhu Asid T₁", shortEn: "Acid Temp T₁", title: "Langkah 1: Sukat 25.0 cm³ Asid 1.0 M & Rekod Suhu Awal (T₁)", titleEn: "Step 1: Measure 25.0 cm³ of 1.0 M Acid & Record Initial Temp (T₁)" },
    { num: 2, short: "Suhu Alkali T₂", shortEn: "Alkali Temp T₂", title: "Langkah 2: Sukat 25.0 cm³ NaOH 1.0 M & Rekod Suhu Awal (T₂)", titleEn: "Step 2: Measure 25.0 cm³ of 1.0 M NaOH & Record Initial Temp (T₂)" },
    { num: 3, short: "Campur & Kacau", shortEn: "Mix & Stir", title: "Langkah 3: Campur Pantas, Tutup Penutup, Kacau & Rekod Suhu Tertinggi", titleEn: "Step 3: Mix Quickly, Close Lid, Stir & Record Highest Temperature" },
    { num: 4, short: "Pengiraan ΔH", shortEn: "ΔH Calculation", title: "Langkah 4: Pengiraan Langkah demi Langkah (ΔT, Q = mcθ, n & ΔH)", titleEn: "Step 4: Step-by-Step Calculation (ΔT, Q = mcθ, n & ΔH)" },
    { num: 5, short: "Aras Tenaga", shortEn: "Energy Level", title: "Langkah 5: Gambar Rajah Aras Tenaga & Perbandingan Asid Kuat vs Lemah", titleEn: "Step 5: Energy Level Diagram & Strong vs Weak Acid Comparison" }
  ];

  function mountHeatNeutLab3D(container) {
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

    // ==================== HTML / HUD ====================
    container.innerHTML = `
      <div class="sim-dark-stage tit3d-shell stack-md">
        <!-- Penukar 2 Pasangan Tindak Balas -->
        <div class="e3-mode-bar" role="tablist" aria-label="Pilih Pasangan Asid-Alkali">
          <button type="button" class="btn btn-sm h3-rxn-btn" data-rxn="hcl" id="h3Rxn_hcl">
            🔥 Eksperimen A: HCl + NaOH (Asid Kuat • −57.3 kJ mol⁻¹) <em class="bi-en-inline">Strong Acid</em>
          </button>
          <button type="button" class="btn btn-sm h3-rxn-btn" data-rxn="ch3cooh" id="h3Rxn_ch3cooh">
            🧪 Eksperimen B: CH₃COOH + NaOH (Asid Lemah • −55.2 kJ mol⁻¹) <em class="bi-en-inline">Weak Acid</em>
          </button>
        </div>

        <!-- Bar Atas Tajuk & Kamera -->
        <div class="tit3d-topbar">
          <div class="tit3d-title-wrap">
            <div class="tit3d-badges">
              <span class="hero-pill pill-lime">EKSPERIMEN WAJIB T5 BAB 3 • 3D <em class="bi-en-inline">COMPULSORY EXP F5 CH 3</em></span>
              <span class="hero-pill pill-white" id="h3RxnPill">Eksperimen A: HCl + NaOH</span>
              <span class="hero-pill pill-pink" id="h3StepBadge">Langkah 1 / 5 <em class="bi-en-inline">Step 1 / 5</em></span>
            </div>
            <h4 class="tit3d-heading" id="h3MainTitle">Haba Peneutralan: Asid Hidroklorik (HCl) + Natrium Hidroksida (NaOH)<span class="bi-en">Heat of Neutralisation: Hydrochloric Acid (HCl) + Sodium Hydroxide (NaOH)</span></h4>
          </div>

          <div class="tit3d-cam-bar" role="group" aria-label="Pratetap Kamera 3D">
            <button type="button" class="btn btn-sm btn-brand h3-cam-btn active" data-cam="overview" id="h3CamOverview">
              🖥️ Pandangan Meja <em class="bi-en-inline">Bench View</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark h3-cam-btn" data-cam="therm" id="h3CamTherm">
              🌡️ Zum Termometer <em class="bi-en-inline">Thermometer</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark h3-cam-btn" data-cam="cup" id="h3CamCup">
              🥤 Zum Cawan Polistirena <em class="bi-en-inline">Polystyrene Cup</em>
            </button>
          </div>
        </div>

        <!-- Bar 5 Langkah KSSM -->
        <div class="tit3d-stepper e3-stepper-5" id="h3Stepper" aria-label="Prosedur 5 Langkah Haba Peneutralan"></div>

        <!-- Susun Atur Utama -->
        <div class="tit3d-layout">
          <!-- KIRI: Kanvas 3D + Readouts -->
          <div class="tit3d-viewport-col stack-sm">
            <div class="tit3d-viewport-wrap" id="h3ViewportWrap">
              <div class="tit3d-canvas-host" id="h3CanvasHost"></div>
              <div class="r3-temp-badge" id="h3TempBadge">
                <span>🌡️ BACAAN TERMOMETER <em class="bi-en-inline">THERMOMETER</em></span>
                <strong id="h3TempOverlayVal">28.0 °C</strong>
              </div>
              <div class="tit3d-hover-tip hidden" id="h3HoverTip"></div>
              <div class="tit3d-orbit-hint">
                <span>🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik terus radas 3D atau guna butang kawalan <em class="bi-en-inline">Drag to orbit • Scroll/Pinch to zoom • Click 3D apparatus or control buttons</em></span>
              </div>
            </div>

            <div class="readout-row three tit3d-readouts">
              <div class="readout-card">
                <span>SUHU AWAL PURATA (T_awal) <em class="bi-en-inline">AVG INITIAL TEMP</em></span>
                <strong id="h3TinitReadout" style="color:#38bdf8;">—</strong>
              </div>
              <div class="readout-card">
                <span>SUHU TERTINGGI (T_maks) <em class="bi-en-inline">HIGHEST TEMP</em></span>
                <strong id="h3TmaxReadout" style="color:#fb7185;">—</strong>
              </div>
              <div class="readout-card">
                <span>PERUBAHAN SUHU (ΔT) <em class="bi-en-inline">TEMP CHANGE</em></span>
                <strong id="h3DtReadout" style="color:#34d399;">—</strong>
              </div>
            </div>
          </div>

          <!-- KANAN: Kawalan Langkah + Jadual Suhu -->
          <div class="tit3d-control-col stack-sm">
            <div class="tit3d-alert hidden" id="h3AlertBox" role="alert"></div>

            <div class="sim-subpanel tit3d-step-card stack-sm">
              <div class="tit3d-step-head">
                <span class="micro-label" style="color:#38bdf8;" id="h3StepKicker">PROSEDUR KSSM • LANGKAH 1</span>
                <h5 id="h3StepTitle" class="tit3d-step-title"></h5>
              </div>
              <p id="h3StepDesc" class="tit3d-step-desc"></p>
              <div id="h3ActionArea" class="stack-sm"></div>
            </div>

            <!-- Jadual Rekod Suhu & Perbandingan -->
            <div class="sim-subpanel stack-sm">
              <div class="tit3d-table-head">
                <div>
                  <span class="micro-label" style="color:#6ee7b7;">JADUAL KEPUTUSAN (EKSPERIMEN 3A • SP 11.2.3) <em class="bi-en-inline">RESULTS TABLE (EXP 3A)</em></span>
                  <div class="tit3d-table-sub">25.0 cm³ Asid / <em>Acid</em> 1.0 M + 25.0 cm³ NaOH 1.0 M (m = 50 g, n = 0.025 mol)</div>
                </div>
                <button type="button" class="btn btn-dark btn-sm" id="h3ResetBtn">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <div class="tit3d-table-wrap">
                <table class="tit3d-spm-table">
                  <thead>
                    <tr>
                      <th>Kuantiti <em class="bi-en-inline">Quantity</em></th>
                      <th>HCl + NaOH</th>
                      <th>CH₃COOH + NaOH</th>
                    </tr>
                  </thead>
                  <tbody id="h3TableBody"></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Langkah 5: Gambar Rajah Aras Tenaga & Perbandingan Lengkap -->
        <div class="sim-subpanel tit3d-summary-card hidden" id="h3SummaryCard"></div>
      </div>
    `;

    // ==================== RUJUKAN DOM ====================
    const canvasHost = container.querySelector("#h3CanvasHost");
    const viewportWrap = container.querySelector("#h3ViewportWrap");
    const tempOverlayVal = container.querySelector("#h3TempOverlayVal");
    const hoverTip = container.querySelector("#h3HoverTip");
    const stepperEl = container.querySelector("#h3Stepper");
    const alertBox = container.querySelector("#h3AlertBox");
    const rxnPill = container.querySelector("#h3RxnPill");
    const mainTitle = container.querySelector("#h3MainTitle");
    const stepBadge = container.querySelector("#h3StepBadge");
    const stepKicker = container.querySelector("#h3StepKicker");
    const stepTitle = container.querySelector("#h3StepTitle");
    const stepDesc = container.querySelector("#h3StepDesc");
    const actionArea = container.querySelector("#h3ActionArea");
    const tInitReadout = container.querySelector("#h3TinitReadout");
    const tMaxReadout = container.querySelector("#h3TmaxReadout");
    const dtReadout = container.querySelector("#h3DtReadout");
    const tableBody = container.querySelector("#h3TableBody");
    const summaryCard = container.querySelector("#h3SummaryCard");
    const rxnButtons = Array.from(container.querySelectorAll(".h3-rxn-btn"));
    const camButtons = Array.from(container.querySelectorAll(".h3-cam-btn"));

    // ==================== ENJIN THREE.JS ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);
    scene.fog = new THREE.Fog(0x0b1324, 16, 32);

    const initW = Math.max(300, canvasHost.clientWidth || 640);
    const initH = Math.max(300, canvasHost.clientHeight || 460);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 60);
    camera.position.set(0.0, 3.65, 7.9);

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

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.92));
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
    controls.minDistance = 1.2;
    controls.maxDistance = 15;
    controls.target.set(0, 1.35, 0);
    controls.update();

    // ==================== RADAS 3D (GUNA SEMULA APPARATUSLIBRARY) ====================
    scene.add(createLabBench());

    // Tengah: Cawan Polistirena Berpenutup
    const CUP_POS = new THREE.Vector3(0.0, 0.0, 0.20);
    const cup = createPolystyreneCup();
    cup.group.position.copy(CUP_POS);
    scene.add(cup.group);

    // Kiri: Silinder Penyukat 50 cm³ (Asid 25.0 cm³) dalam bekas pemegang kekal supaya AutoLabHand sentiasa sejajar
    const ACID_REST = new THREE.Vector3(-2.15, 0.0, 0.05);
    const acidCylHolder = new THREE.Group();
    acidCylHolder.position.copy(ACID_REST);
    scene.add(acidCylHolder);
    let cylAcid = createMeasuringCylinder(50, "HCl", "1.0 M", 0xbae6fd);
    cylAcid.setFillFraction(0.50);
    acidCylHolder.add(cylAcid.group);

    // Kanan: Silinder Penyukat 50 cm³ (NaOH 25.0 cm³)
    const NAOH_REST = new THREE.Vector3(2.25, 0.0, -0.15);
    const cylNaOH = createMeasuringCylinder(50, "NaOH", "1.0 M", 0xe0f2fe);
    cylNaOH.group.position.copy(NAOH_REST);
    cylNaOH.setFillFraction(0.50);
    scene.add(cylNaOH.group);

    // Termometer (0 - 110 °C) — rehat di belakang kiri, berpindah ke cawan / silinder NaOH
    const THERM_REST = new THREE.Vector3(-1.25, 0.15, -0.95);
    const THERM_CUP = new THREE.Vector3(0.0, 0.22, 0.20);
    const THERM_NAOH = new THREE.Vector3(2.25, 0.32, -0.15);
    const thermometer = createThermometer();
    thermometer.group.position.copy(THERM_REST);
    scene.add(thermometer.group);

    // ==================== PAPAN LABEL 3D BERKONTRAS TINGGI ====================
    const signAcid = createLabelSign("Asid HCl 1.0 M", "25.0 cm³ (Kuat / Strong)", { width: 1.44, height: 0.36, borderColor: "#38bdf8" });
    signAcid.mesh.position.set(-2.15, 2.48, 0.05);
    scene.add(signAcid.mesh);

    const signCup = createLabelSign("Cawan / Cup", "Kalorimeter / Calorimeter", { width: 1.54, height: 0.38, borderColor: "#fb7185" });
    signCup.mesh.position.set(0.0, 0.22, 1.38);
    signCup.mesh.rotation.x = -0.44;
    scene.add(signCup.mesh);

    const signNaOH = createLabelSign("NaOH 1.0 M", "25.0 cm³ (Alkali Kuat / Strong)", { width: 1.44, height: 0.36, borderColor: "#60a5fa" });
    signNaOH.mesh.position.set(2.25, 2.48, -0.15);
    scene.add(signNaOH.mesh);

    const signTherm = createLabelSign("Termometer / Thermometer", "Ukur / Measure T₁, T₂ & T_maks", { width: 1.34, height: 0.36, borderColor: "#f59e0b" });
    signTherm.mesh.position.set(-1.25, 0.24, -1.58);
    signTherm.mesh.rotation.x = -0.25;
    scene.add(signTherm.mesh);

    // ==================== TANGAN MAKMAL BERSARUNG TANGAN 3D ====================
    const autoHand = createAutoLabHand(scene, { scale: 0.76, side: "right" });

    function rebuildAcidCylinder(formula) {
      disposeObject3D(cylAcid.group);
      acidCylHolder.remove(cylAcid.group);
      acidCylHolder.position.copy(ACID_REST);
      acidCylHolder.rotation.set(0, 0, 0);
      cylAcid = createMeasuringCylinder(50, formula, "1.0 M", 0xbae6fd);
      cylAcid.setFillFraction(0.50);
      acidCylHolder.add(cylAcid.group);
      interactables[0].root = acidCylHolder;
      interactables[0].tip = `Silinder Penyukat (${formula} 1.0 M, 25.0 cm³) — Klik untuk tuang ke cawan polistirena / Measuring Cylinder — Click to pour into polystyrene cup`;
      signAcid.setText(
        `Asid / Acid ${formula} 1.0 M`,
        formula === "HCl" ? "25.0 cm³ (Kuat / Strong)" : "25.0 cm³ (Lemah / Weak)",
        formula === "HCl" ? "#38bdf8" : "#a78bfa"
      );
    }

    const interactables = [
      { root: acidCylHolder, action: "step1_acid", tip: "Silinder Penyukat (HCl 1.0 M, 25.0 cm³) — Klik untuk tuang ke cawan polistirena / Measuring Cylinder — Click to pour into polystyrene cup" },
      { root: cylNaOH.group, action: "step2_or_3_naoh", tip: "Silinder Penyukat (NaOH 1.0 M, 25.0 cm³) — Klik untuk ukur T₂ atau campurkan / Measuring Cylinder — Click to measure T₂ or mix" },
      { root: cup.group, action: "cup_click", tip: "Cawan Polistirena Berpenutup (Kalorimeter) / Polystyrene Cup with Lid (Calorimeter)" },
      { root: thermometer.group, action: "therm_click", tip: "Termometer (0–110 °C) — Klik untuk kacau larutan / Thermometer — Click to stir solution" }
    ];

    // ==================== KEADAAN SIMULASI 5 LANGKAH ====================
    const sim = {
      rxnId: "hcl",
      data: {
        hcl: { t1: null, t2: null, tInit: null, tPeak: null, calcDone: false },
        ch3cooh: { t1: null, t2: null, tInit: null, tPeak: null, calcDone: false }
      },
      step: 1, // 1..5
      acidInCup: false,
      t1Recorded: false,
      t2Measured: false,
      mixed: false,
      stirring: false,
      currentTemp: 28.0,
      targetTemp: 28.0,
      peakReached: false,
      calcStage: 0, // 0..4 sub-langkah pengiraan pada Langkah 4
      busyAnim: null,
      camPreset: "overview",
      camTransition: null
    };

    function getRxn() {
      return REACTIONS[sim.rxnId];
    }

    // Daftar radas bagi tangan makmal 3D bersarung tangan
    autoHand.register(acidCylHolder, { offset: [0.32, 1.18, 0.08], rot: [0.08, 0.14, 0], pose: "grip", priority: 4 });
    autoHand.register(cylNaOH.group, { offset: [0.32, 1.18, 0.08], rot: [0.08, 0.14, 0], pose: "grip", priority: 4 });
    autoHand.register(thermometer.group, {
      offset: [0.06, 1.82, 0.05],
      rot: [0.08, 0.14, -0.06],
      pose: "pinch",
      priority: 5,
      activeFn: () => sim.step === 3 && sim.mixed && !sim.peakReached
    });

    // ==================== PRATETAP KAMERA ====================
    function getCameraPose(preset) {
      const aspect = camera.aspect || 1;
      const narrowBoost = aspect < 1.15 ? 1.18 / Math.max(0.72, aspect) : 1.0;

      if (preset === "therm") {
        const ty = thermometer.group.position.y + thermometer.getYForTemp(sim.currentTemp);
        return {
          pos: new THREE.Vector3(thermometer.group.position.x, ty + 0.08, thermometer.group.position.z + 1.68 * Math.min(1.22, narrowBoost)),
          target: new THREE.Vector3(thermometer.group.position.x, ty, thermometer.group.position.z),
          fov: 23
        };
      }
      if (preset === "cup") {
        return {
          pos: new THREE.Vector3(0.22, 2.25, 3.15 * Math.min(1.22, narrowBoost)),
          target: new THREE.Vector3(0.0, 1.05, 0.20),
          fov: 34
        };
      }
      return {
        pos: new THREE.Vector3(0.05, 3.65, 7.9 * Math.min(1.28, narrowBoost)),
        target: new THREE.Vector3(0.05, 1.25, 0.05),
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

    // ==================== TUKAR PASANGAN TINDAK BALAS ====================
    function selectReaction(rxnId, quiet = false) {
      if (sim.busyAnim) return;
      sim.rxnId = rxnId;
      const r = getRxn();
      sim.step = 1;
      sim.acidInCup = false;
      sim.t1Recorded = false;
      sim.t2Measured = false;
      sim.mixed = false;
      sim.stirring = false;
      sim.currentTemp = 28.0;
      sim.targetTemp = 28.0;
      sim.peakReached = false;
      sim.calcStage = 0;

      rebuildAcidCylinder(r.acidFormula);
      cylNaOH.group.position.copy(NAOH_REST);
      cylNaOH.group.rotation.set(0, 0, 0);
      cylNaOH.setFillFraction(0.50);
      cup.setLiquidVolume(0);
      cup.setWarmTint(0);
      cup.setLidClosed(false);
      thermometer.group.position.copy(THERM_REST);
      thermometer.setTemperature(28.0);

      setCameraPreset("overview");
      if (!quiet) {
        showAlert(`🔄 Mod ditukar ke <strong>${r.label}</strong>. Mulakan Langkah 1: Sukat 25.0 cm³ ${r.acidFormula} 1.0 mol dm⁻³ ke dalam cawan polistirena.<span class="bi-en">Mode switched to <strong>${r.labelEn}</strong>. Start Step 1: Measure 25.0 cm³ of 1.0 mol dm⁻³ ${r.acidFormula} into the polystyrene cup.</span>`, "info");
      }
      renderUI();
    }

    rxnButtons.forEach((b) => b.addEventListener("click", () => selectReaction(b.dataset.rxn)));

    // ==================== ANIMASI PROSEDURAL ====================
    function runPourAcidAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const r = getRxn();
      const pourPos = new THREE.Vector3(-0.72, 2.05, 0.20);
      sim.busyAnim = {
        t: 0,
        dur: 1.45,
        onUpdate(p) {
          if (p < 0.28) {
            acidCylHolder.position.lerpVectors(ACID_REST, pourPos, p / 0.28);
            acidCylHolder.rotation.z = -(p / 0.28) * 0.45;
          } else if (p < 0.68) {
            const k = (p - 0.28) / 0.4;
            acidCylHolder.position.copy(pourPos);
            acidCylHolder.rotation.z = -(0.45 + k * 0.95);
            cylAcid.setFillFraction(0.5 * (1 - k));
            cup.setLiquidVolume(k * 25.0);
          } else {
            const k = (p - 0.68) / 0.32;
            acidCylHolder.position.lerpVectors(pourPos, ACID_REST, k);
            acidCylHolder.rotation.z = -(1 - k) * 1.4;
            thermometer.group.position.lerpVectors(THERM_REST, THERM_CUP, k);
          }
        },
        onDone() {
          acidCylHolder.position.copy(ACID_REST);
          acidCylHolder.rotation.set(0, 0, 0);
          cylAcid.setFillFraction(0);
          cup.setLiquidVolume(25.0);
          thermometer.group.position.copy(THERM_CUP);
          thermometer.setTemperature(r.t1);
          sim.currentTemp = r.t1;
          sim.targetTemp = r.t1;
          sim.acidInCup = true;
          showAlert(`🌡️ 25.0 cm³ ${r.acidFormula} 1.0 M dituang dan termometer dimasukkan. Bacaan suhu awal T₁ = <strong>${r.t1.toFixed(1)} °C</strong>. Klik <strong>Rekod T₁</strong> untuk meneruskan!<span class="bi-en">25.0 cm³ of 1.0 M ${r.acidFormula} poured and thermometer inserted. Initial temperature T₁ = <strong>${r.t1.toFixed(1)} °C</strong>. Click <strong>Record T₁</strong> to continue!</span>`, "info");
          renderUI();
        }
      };
      renderUI();
    }

    function runMeasureNaOHAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const r = getRxn();
      const startP = thermometer.group.position.clone();
      const midArc = new THREE.Vector3(1.1, 2.8, 0.0);
      sim.busyAnim = {
        t: 0,
        dur: 1.0,
        onUpdate(p) {
          if (p < 0.5) thermometer.group.position.lerpVectors(startP, midArc, p / 0.5);
          else thermometer.group.position.lerpVectors(midArc, THERM_NAOH, (p - 0.5) / 0.5);
        },
        onDone() {
          thermometer.group.position.copy(THERM_NAOH);
          thermometer.setTemperature(r.t2);
          sim.currentTemp = r.t2;
          sim.targetTemp = r.t2;
          sim.t2Measured = true;
          showAlert(`🌡️ Termometer (dibilas &amp; dikeringkan) dimasukkan ke silinder NaOH 1.0 M. Suhu awal T₂ = <strong>${r.t2.toFixed(1)} °C</strong>. Klik <strong>Rekod T₂ &amp; Kira T_awal</strong>!<span class="bi-en">Thermometer (rinsed &amp; dried) inserted into 1.0 M NaOH cylinder. Initial temperature T₂ = <strong>${r.t2.toFixed(1)} °C</strong>. Click <strong>Record T₂ &amp; Calculate T_initial</strong>!</span>`, "info");
          renderUI();
        }
      };
      renderUI();
    }

    function runMixAndHeatAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const r = getRxn();
      const pourPos = new THREE.Vector3(0.75, 2.1, 0.20);
      const startTherm = thermometer.group.position.clone();

      sim.busyAnim = {
        t: 0,
        dur: 1.6,
        onUpdate(p) {
          if (p < 0.25) {
            const k = p / 0.25;
            thermometer.group.position.lerpVectors(startTherm, THERM_REST, k);
            cylNaOH.group.position.lerpVectors(NAOH_REST, pourPos, k);
            cylNaOH.group.rotation.z = k * 0.45;
          } else if (p < 0.65) {
            const k = (p - 0.25) / 0.4;
            cylNaOH.group.position.copy(pourPos);
            cylNaOH.group.rotation.z = 0.45 + k * 0.95;
            cylNaOH.setFillFraction(0.5 * (1 - k));
            cup.setLiquidVolume(25.0 + k * 25.0);
          } else {
            const k = (p - 0.65) / 0.35;
            cylNaOH.group.position.lerpVectors(pourPos, NAOH_REST, k);
            cylNaOH.group.rotation.z = (1 - k) * 1.4;
            thermometer.group.position.lerpVectors(THERM_REST, THERM_CUP, k);
          }
        },
        onDone() {
          cylNaOH.group.position.copy(NAOH_REST);
          cylNaOH.group.rotation.set(0, 0, 0);
          cylNaOH.setFillFraction(0);
          cup.setLiquidVolume(50.0);
          cup.setLidClosed(true);
          thermometer.group.position.copy(THERM_CUP);
          sim.mixed = true;
          sim.stirring = true;
          sim.targetTemp = r.tPeak;
          setCameraPreset("cup");
          showAlert(
            `🔥 <strong>25.0 cm³ NaOH dicampur pantas &amp; penutup ditutup!</strong> Mengacau larutan dengan termometer... Perhatikan turus merah termometer naik ke suhu tertinggi (<strong>${r.tPeak.toFixed(1)} °C</strong>)!<span class="bi-en"><strong>25.0 cm³ of NaOH mixed quickly &amp; lid closed!</strong> Stirring solution with thermometer... Observe the red thermometer column rising to the highest temperature (<strong>${r.tPeak.toFixed(1)} °C</strong>)!</span>`,
            "info"
          );
          renderUI();
        }
      };
      renderUI();
    }

    // ==================== PENGENDALI KETAT 5 LANGKAH ====================
    function handleAction(actionId) {
      if (sim.busyAnim) {
        showAlert('⏳ Sila tunggu animasi radas semasa selesai terlebih dahulu.<span class="bi-en">Please wait for the current apparatus animation to finish first.</span>', "info");
        return;
      }
      const r = getRxn();
      const rec = sim.data[sim.rxnId];

      if (actionId === "step1_acid") {
        if (sim.step !== 1 || sim.acidInCup) return showAlert('ℹ️ 25.0 cm³ asid sudah dimasukkan ke dalam cawan polistirena.<span class="bi-en">25.0 cm³ of acid has already been poured into the polystyrene cup.</span>', "info");
        runPourAcidAnim();
        return;
      }

      if (actionId === "record_t1") {
        rec.t1 = r.t1;
        sim.t1Recorded = true;
        sim.step = 2;
        showAlert(`✅ Suhu awal asid <strong>T₁ = ${r.t1.toFixed(1)} °C</strong> direkodkan. Teruskan ke <strong>Langkah 2</strong>: Ukur suhu awal 25.0 cm³ larutan NaOH (T₂).<span class="bi-en">Initial acid temperature <strong>T₁ = ${r.t1.toFixed(1)} °C</strong> recorded. Proceed to <strong>Step 2</strong>: Measure the initial temperature of 25.0 cm³ of NaOH solution (T₂).</span>`, "success");
        renderUI();
        return;
      }

      if (actionId === "step2_or_3_naoh") {
        if (sim.step === 1) return showAlert('⛔ Lengkapkan <strong>Langkah 1</strong> (sukat asid &amp; rekod T₁) terlebih dahulu!<span class="bi-en">Complete <strong>Step 1</strong> (measure acid &amp; record T₁) first!</span>', "error");
        if (sim.step === 2) {
          if (!sim.t2Measured) {
            runMeasureNaOHAnim();
          } else {
            rec.t2 = r.t2;
            rec.tInit = +((rec.t1 + rec.t2) / 2).toFixed(1);
            sim.step = 3;
            showAlert(`✅ Suhu awal alkali <strong>T₂ = ${r.t2.toFixed(1)} °C</strong> direkodkan. Purata <strong>T_awal = ${rec.tInit.toFixed(1)} °C</strong>. Teruskan ke <strong>Langkah 3</strong>: Campurkan NaOH dengan pantas!<span class="bi-en">Initial alkali temperature <strong>T₂ = ${r.t2.toFixed(1)} °C</strong> recorded. Average <strong>T_initial = ${rec.tInit.toFixed(1)} °C</strong>. Proceed to <strong>Step 3</strong>: Mix NaOH quickly!</span>`, "success");
            renderUI();
          }
          return;
        }
        if (sim.step === 3 && !sim.mixed) {
          runMixAndHeatAnim();
          return;
        }
      }

      if (actionId === "record_peak") {
        rec.tPeak = r.tPeak;
        sim.step = 4;
        sim.calcStage = 0;
        showAlert(`✅ Suhu tertinggi <strong>T_tertinggi = ${r.tPeak.toFixed(1)} °C</strong> telah direkodkan! Sekarang selesaikan <strong>Langkah 4: Pengiraan Langkah demi Langkah</strong>.<span class="bi-en">Highest temperature <strong>T_max = ${r.tPeak.toFixed(1)} °C</strong> recorded! Now complete <strong>Step 4: Step-by-Step Calculation</strong>.</span>`, "success");
        renderUI();
        return;
      }

      if (actionId === "cup_click" || actionId === "therm_click") {
        if (sim.step === 3 && !sim.mixed) {
          runMixAndHeatAnim();
        } else if (sim.mixed) {
          autoHand.pulse(thermometer.group, 0.95);
        }
      }
    }

    function resetAll() {
      sim.data = {
        hcl: { t1: null, t2: null, tInit: null, tPeak: null, calcDone: false },
        ch3cooh: { t1: null, t2: null, tInit: null, tPeak: null, calcDone: false }
      };
      selectReaction("hcl", true);
      showAlert('🔄 Semua data Eksperimen A &amp; B telah ditetapkan semula.<span class="bi-en">All data for Experiments A &amp; B have been reset.</span>', "info");
    }

    container.querySelector("#h3ResetBtn").addEventListener("click", resetAll);

    // ==================== GAMBAR RAJAH ARAS TENAGA (CANVAS 2D EKSOTERMIK) ====================
    function drawEnergyLevelDiagram(canvas, rxn) {
      const ctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, W, H);

      // Tajuk
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 12px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`Aras Tenaga / Energy Level — ${rxn.acidFormula} + NaOH (Eksotermik / Exothermic)`, W / 2, 22);

      // Paksi Tenaga menegak dengan anak panah atas
      const axX = 64, topY = 42, botY = H - 28;
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(axX, botY);
      ctx.lineTo(axX, topY);
      ctx.stroke();
      // Kepala anak panah atas
      ctx.beginPath();
      ctx.moveTo(axX - 6, topY + 10);
      ctx.lineTo(axX, topY);
      ctx.lineTo(axX + 6, topY + 10);
      ctx.stroke();

      ctx.save();
      ctx.translate(28, (topY + botY) / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 12px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Tenaga / Energy", 0, 0);
      ctx.restore();

      // Aras Tenaga Bahan Tindak Balas (Atas — lebih tinggi!)
      const rY = 82;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(105, rY);
      ctx.lineTo(295, rY);
      ctx.stroke();
      ctx.fillStyle = "#bae6fd";
      ctx.font = "700 12.5px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(rxn.reactants, 200, rY - 12);

      // Aras Tenaga Hasil Tindak Balas (Bawah — lebih rendah kerana haba dibebaskan!)
      const pY = rxn.id === "hcl" ? 195 : 185;
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(275, pY);
      ctx.lineTo(445, pY);
      ctx.stroke();
      ctx.fillStyle = "#6ee7b7";
      ctx.fillText(rxn.products, 360, pY + 20);

      // Anak panah ke bawah ΔH
      const arrX = 285;
      ctx.strokeStyle = "#fb7185";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(arrX, rY + 4);
      ctx.lineTo(arrX, pY - 4);
      ctx.stroke();
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.moveTo(arrX - 7, pY - 14);
      ctx.lineTo(arrX, pY - 3);
      ctx.lineTo(arrX + 7, pY - 14);
      ctx.closePath();
      ctx.fill();

      // Label ΔH
      ctx.fillStyle = "#fda4af";
      ctx.font = "800 13px 'JetBrains Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText(`ΔH = ${rxn.deltaHStd.toFixed(1)} kJ mol⁻¹`, arrX + 12, (rY + pY) / 2 + 4);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 10px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("(Haba dibebaskan / Heat released)", arrX + 12, (rY + pY) / 2 + 20);
    }

    // ==================== KEMAS KINI READOUTS, JADUAL & RUMUSAN ====================
    function updateLiveReadouts() {
      const rec = sim.data[sim.rxnId];
      tempOverlayVal.textContent = `${sim.currentTemp.toFixed(1)} °C`;
      tInitReadout.textContent = rec.tInit !== null ? `${rec.tInit.toFixed(1)} °C` : "—";
      tMaxReadout.textContent = rec.tPeak !== null ? `${rec.tPeak.toFixed(1)} °C` : (sim.mixed ? `${sim.currentTemp.toFixed(1)} °C` : "—");
      dtReadout.textContent = (rec.tPeak !== null && rec.tInit !== null) ? `+${(rec.tPeak - rec.tInit).toFixed(1)} °C` : "—";
    }

    function renderTableAndSummary() {
      const a = sim.data.hcl;
      const b = sim.data.ch3cooh;
      const fmt = (v, unit) => (v !== null ? `${v.toFixed(1)} ${unit}` : "—");
      tableBody.innerHTML = `
        <tr><td>Suhu awal asid, T₁ <em class="bi-en-inline">Initial temp of acid</em></td><td>${fmt(a.t1, "°C")}</td><td>${fmt(b.t1, "°C")}</td></tr>
        <tr><td>Suhu awal alkali, T₂ <em class="bi-en-inline">Initial temp of alkali</em></td><td>${fmt(a.t2, "°C")}</td><td>${fmt(b.t2, "°C")}</td></tr>
        <tr><td>Purata suhu awal, T_awal <em class="bi-en-inline">Average initial temp</em></td><td>${fmt(a.tInit, "°C")}</td><td>${fmt(b.tInit, "°C")}</td></tr>
        <tr><td>Suhu tertinggi, T_maks <em class="bi-en-inline">Highest temperature</em></td><td>${fmt(a.tPeak, "°C")}</td><td>${fmt(b.tPeak, "°C")}</td></tr>
        <tr><td>Perubahan suhu, ΔT <em class="bi-en-inline">Temperature change</em></td><td>${a.tPeak !== null ? `+${(a.tPeak - a.tInit).toFixed(1)} °C` : "—"}</td><td>${b.tPeak !== null ? `+${(b.tPeak - b.tInit).toFixed(1)} °C` : "—"}</td></tr>
        <tr class="tit3d-vol-row"><td><strong>Haba Peneutralan, ΔH <em class="bi-en-inline">Heat of Neutralisation</em></strong></td><td>${a.calcDone ? "−57.3 kJ mol⁻¹" : "—"}</td><td>${b.calcDone ? "−55.2 kJ mol⁻¹" : "—"}</td></tr>
      `;

      const show = sim.step === 5 || a.calcDone || b.calcDone;
      summaryCard.classList.toggle("hidden", !show);
      if (!show) return;

      const cur = getRxn();
      const otherId = cur.id === "hcl" ? "ch3cooh" : "hcl";
      const otherLabel = otherId === "ch3cooh" ? "Eksperimen B (CH₃COOH + NaOH)" : "Eksperimen A (HCl + NaOH)";
      const otherLabelEn = otherId === "ch3cooh" ? "Run Experiment B" : "Run Experiment A";

      summaryCard.innerHTML = `
        <div class="tit3d-sum-head">
          <div>
            <span class="hero-pill pill-lime">LANGKAH 5 • GAMBAR RAJAH ARAS TENAGA &amp; PERBANDINGAN KSSM <em class="bi-en-inline">STEP 5 • ENERGY LEVEL DIAGRAM</em></span>
            <h4 style="margin-top:0.35rem;color:#f8fafc;">Analisis Termokimia: HCl + NaOH (−57.3 kJ mol⁻¹) vs CH₃COOH + NaOH (−55.2 kJ mol⁻¹)<span class="bi-en">Thermochemical Analysis: HCl + NaOH (−57.3 kJ mol⁻¹) vs CH₃COOH + NaOH (−55.2 kJ mol⁻¹)</span></h4>
          </div>
          <button type="button" class="btn btn-lime btn-sm" id="h3TryOtherBtn">▶ Jalankan ${otherLabel} <em class="bi-en-inline">${otherLabelEn}</em></button>
        </div>

        <div class="grid-2" style="margin-top:0.75rem;align-items:center;">
          <div class="r3-chart-box">
            <canvas id="h3EnergyCanvas" width="480" height="240" class="sim-canvas dark"></canvas>
          </div>
          <div class="stack-sm">
            <div class="eq-box" style="margin:0;">
              <span class="micro-label" style="color:#6ee7b7;display:block;margin-bottom:0.2rem;">PERSAMAAN TERMOKIMIA (${cur.short}) <em class="bi-en-inline">THERMOCHEMICAL EQUATION (${cur.shortEn})</em></span>
              <strong style="font-family:var(--font-mono);font-size:0.84rem;color:#f8fafc;">${cur.chemEq}</strong>
              <div style="margin-top:0.25rem;font-family:var(--font-mono);font-size:0.8rem;color:#38bdf8;">${cur.ionicEq}</div>
            </div>
            <div class="tit3d-sum-box">
              <strong class="tit3d-sum-kicker">🔬 Mengapa CH₃COOH Membebaskan Kurang Haba?<span class="bi-en">Why Does CH₃COOH Release Less Heat?</span></strong>
              <p><strong>Asid etanoik (CH₃COOH)</strong> ialah <strong>asid lemah</strong> yang hanya <strong>mengion separa</strong> di dalam air. <strong>Sebahagian haba yang dibebaskan semasa peneutralan diserap semula</strong> untuk mengionkan molekul CH₃COOH sepenuhnya kepada ion H⁺. Oleh itu, nilai haba peneutralannya (<strong>−55.2 kJ mol⁻¹</strong>) lebih rendah daripada HCl + NaOH (<strong>−57.3 kJ mol⁻¹</strong>).<span class="bi-en"><strong>Ethanoic acid (CH₃COOH)</strong> is a <strong>weak acid</strong> that only <strong>ionises partially</strong> in water. <strong>Part of the heat released during neutralisation is absorbed</strong> to completely ionise the CH₃COOH molecules into H⁺ ions. Therefore, its heat of neutralisation (<strong>−55.2 kJ mol⁻¹</strong>) is lower than that of HCl + NaOH (<strong>−57.3 kJ mol⁻¹</strong>).</span></p>
            </div>
          </div>
        </div>

        <div class="tit3d-tip-strip">
          <strong>🎯 Tip Skor A+ SPM (Langkah Berjaga-jaga Termokimia):</strong>
          (1) Guna <strong>cawan polistirena berpenutup</strong> untuk mengurangkan kehilangan haba ke persekitaran.
          (2) Tuangkan larutan dengan <strong>cepat dan cermat</strong> serta kacau perlahan dengan termometer lalu rekod <strong>suhu tertinggi serta-merta</strong> (1 tempat perpuluhan).
          (3) Tanda <strong>negatif (−)</strong> pada ΔH wajib ditulis bagi menunjukkan tindak balas <strong>eksotermik</strong>!
          <span class="bi-en"><strong>SPM A+ Score Tips (Thermochemistry Precautions):</strong> (1) Use a <strong>polystyrene cup with a lid</strong> to reduce heat loss to the surroundings. (2) Pour the solution <strong>quickly and carefully</strong>, stir gently with the thermometer and record the <strong>highest temperature immediately</strong> (1 decimal place). (3) The <strong>negative (−)</strong> sign for ΔH must be written to indicate an <strong>exothermic</strong> reaction!</span>
        </div>
      `;

      const eCanvas = summaryCard.querySelector("#h3EnergyCanvas");
      if (eCanvas) drawEnergyLevelDiagram(eCanvas, cur);
      summaryCard.querySelector("#h3TryOtherBtn").addEventListener("click", () => selectReaction(otherId));
    }

    // ==================== PAPAR UI MENGIKUT LANGKAH ====================
    function renderUI() {
      const r = getRxn();
      const meta = STEP_META[sim.step - 1];

      rxnButtons.forEach((b) => {
        const act = b.dataset.rxn === sim.rxnId;
        const done = sim.data[b.dataset.rxn].calcDone;
        const def = REACTIONS[b.dataset.rxn];
        b.classList.toggle("btn-brand", act);
        b.classList.toggle("btn-dark", !act);
        b.innerHTML = `${done ? "✓" : "🔥"} ${def.label} (${def.deltaHStd.toFixed(1)} kJ mol⁻¹) <em class="bi-en-inline">${def.id === "hcl" ? "Strong Acid" : "Weak Acid"}</em>`;
      });

      rxnPill.innerHTML = `${r.label} <em class="bi-en-inline">${r.id === "hcl" ? "Exp A" : "Exp B"}</em>`;
      mainTitle.innerHTML = `Haba Peneutralan: ${r.acidName.charAt(0).toUpperCase() + r.acidName.slice(1)} (${r.acidFormula}) + Natrium Hidroksida (NaOH)<span class="bi-en">Heat of Neutralisation: ${r.acidNameEn.charAt(0).toUpperCase() + r.acidNameEn.slice(1)} (${r.acidFormula}) + Sodium Hydroxide (NaOH)</span>`;
      stepBadge.innerHTML = `Langkah ${sim.step} / 5 <em class="bi-en-inline">Step ${sim.step} / 5</em>`;
      stepKicker.innerHTML = `PROSEDUR KSSM • LANGKAH ${sim.step} DARIPADA 5 <em class="bi-en-inline">STEP ${sim.step} OF 5</em>`;
      stepTitle.innerHTML = `${meta.title}<span class="bi-en">${meta.titleEn}</span>`;

      stepperEl.innerHTML = STEP_META.map((s) => {
        const cls = s.num < sim.step || (s.num === 5 && sim.data[sim.rxnId].calcDone) ? "done" : s.num === sim.step ? "active" : "locked";
        return `
          <div class="tit3d-step-chip ${cls}" title="${s.title} / ${s.titleEn}">
            <span class="tit3d-snum">${cls === "done" ? "✓" : s.num}</span>
            <span class="tit3d-slabel">${s.short} <em class="bi-en-inline">${s.shortEn}</em></span>
          </div>
        `;
      }).join("");

      const busyDis = sim.busyAnim ? "disabled" : "";
      let descTxt = "";
      let html = "";

      if (sim.step === 1) {
        descTxt = `Sukat 25.0 cm³ ${r.acidName} (${r.acidFormula}) 1.0 mol dm⁻³ ke dalam cawan polistirena, masukkan termometer dan rekod suhu awal asid (T₁).<span class="bi-en">Measure 25.0 cm³ of 1.0 mol dm⁻³ ${r.acidNameEn} (${r.acidFormula}) into the polystyrene cup, insert the thermometer and record the initial acid temperature (T₁).</span>`;
        if (!sim.acidInCup) {
          html = `<button type="button" id="h3PourAcidBtn" class="btn btn-lime" ${busyDis}>🧪 1A. Tuang 25.0 cm³ ${r.acidFormula} 1.0 M &amp; Masukkan Termometer <em class="bi-en-inline">Pour Acid &amp; Insert Thermometer</em></button>`;
        } else {
          html = `
            <div class="tit3d-substep-ok">🌡️ Bacaan termometer dalam ${r.acidFormula}: <strong>${r.t1.toFixed(1)} °C</strong><span class="bi-en">Thermometer reading in ${r.acidFormula}: <strong>${r.t1.toFixed(1)} °C</strong></span></div>
            <button type="button" id="h3RecT1Btn" class="btn btn-lime" ${busyDis}>✓ 1B. Rekod Suhu Awal Asid (T₁ = ${r.t1.toFixed(1)} °C) <em class="bi-en-inline">Record Initial Acid Temp</em></button>
          `;
        }
      } else if (sim.step === 2) {
        descTxt = 'Ukur suhu awal 25.0 cm³ larutan natrium hidroksida (NaOH) 1.0 mol dm⁻³ (T₂) di dalam silinder penyukat kedua, lalu kira purata suhu awal T_awal.<span class="bi-en">Measure the initial temperature of 25.0 cm³ of 1.0 mol dm⁻³ sodium hydroxide (NaOH) solution (T₂) in the second measuring cylinder, then calculate the average initial temperature T_initial.</span>';
        if (!sim.t2Measured) {
          html = `<button type="button" id="h3MeasT2Btn" class="btn btn-brand" ${busyDis}>🌡️ 2A. Masukkan Termometer ke Silinder NaOH 1.0 M <em class="bi-en-inline">Insert Thermometer into NaOH Cylinder</em></button>`;
        } else {
          html = `
            <div class="tit3d-substep-ok">🌡️ Bacaan suhu awal NaOH: <strong>T₂ = ${r.t2.toFixed(1)} °C</strong> → Purata T_awal = <strong>${((r.t1 + r.t2) / 2).toFixed(1)} °C</strong><span class="bi-en">Initial NaOH temp: <strong>T₂ = ${r.t2.toFixed(1)} °C</strong> → Average T_initial = <strong>${((r.t1 + r.t2) / 2).toFixed(1)} °C</strong></span></div>
            <button type="button" id="h3RecT2Btn" class="btn btn-lime" ${busyDis}>✓ 2B. Rekod T₂ &amp; Purata T_awal (${((r.t1 + r.t2) / 2).toFixed(1)} °C) <em class="bi-en-inline">Record T₂ &amp; Avg Initial Temp</em></button>
          `;
        }
      } else if (sim.step === 3) {
        descTxt = 'Tuangkan 25.0 cm³ larutan NaOH dengan cepat ke dalam cawan polistirena, tutup penutup, kacau perlahan dengan termometer dan perhatikan kenaikan suhu sehingga mencapai nilai tertinggi.<span class="bi-en">Pour 25.0 cm³ of NaOH solution quickly into the polystyrene cup, close the lid, stir gently with the thermometer and observe the temperature rise until it reaches its highest value.</span>';
        if (!sim.mixed) {
          html = `<button type="button" id="h3MixBtn" class="btn btn-lime" ${busyDis}>🔥 3A. Tuang NaOH Pantas, Tutup Penutup &amp; Kacau! <em class="bi-en-inline">Pour NaOH Quickly, Lid &amp; Stir</em></button>`;
        } else if (!sim.peakReached) {
          html = `<div class="tit3d-drop-banner">🌡️ Tindak balas eksotermik sedang membebaskan haba... Suhu meningkat: <strong id="h3LiveRiseLbl">${sim.currentTemp.toFixed(1)} °C</strong><span class="bi-en">Exothermic reaction releasing heat... Temperature rising</span></div>`;
        } else {
          html = `
            <div class="tit3d-substep-ok">🔥 Suhu tertinggi dicapai: <strong>T_tertinggi = ${r.tPeak.toFixed(1)} °C</strong> (Kenaikan +${r.deltaT.toFixed(1)} °C)!<span class="bi-en">Highest temperature reached: <strong>T_max = ${r.tPeak.toFixed(1)} °C</strong> (Rise +${r.deltaT.toFixed(1)} °C)!</span></div>
            <button type="button" id="h3RecPeakBtn" class="btn btn-lime">✓ 3B. Rekod Suhu Tertinggi (${r.tPeak.toFixed(1)} °C) &amp; Mula Pengiraan <em class="bi-en-inline">Record Highest Temp &amp; Calculate</em></button>
          `;
        }
      } else if (sim.step === 4) {
        descTxt = 'Ikuti 4 langkah pengiraan standard SPM untuk menentukan nilai Haba Peneutralan (ΔH) daripada data eksperimen anda:<span class="bi-en">Follow the 4 standard SPM calculation steps to determine the Heat of Neutralisation (ΔH) from your experimental data:</span>';
        const stepsCalc = [
          { idx: 1, title: "1. Perubahan suhu, ΔT", titleEn: "Temperature change, ΔT", eq: `ΔT = T_tertinggi − T_awal = ${r.tPeak.toFixed(1)} − ${r.t1.toFixed(1)} = ${r.deltaT.toFixed(1)} °C` },
          { idx: 2, title: "2. Haba dibebaskan, Q = mcθ", titleEn: "Heat released, Q = mcθ", eq: `Q = 50 g × 4.2 J g⁻¹ °C⁻¹ × ${r.deltaT.toFixed(1)} °C = ${r.qJoules} J = ${(r.qJoules / 1000).toFixed(3)} kJ` },
          { idx: 3, title: "3. Bilangan mol air terbentuk, n", titleEn: "Number of moles of water formed, n", eq: `n = (M × V) / 1000 = (1.0 × 25.0) / 1000 = 0.025 mol` },
          { idx: 4, title: "4. Haba peneutralan, ΔH = −Q / n", titleEn: "Heat of neutralisation, ΔH = −Q / n", eq: `ΔH = −${(r.qJoules / 1000).toFixed(3)} kJ / 0.025 mol = ${r.deltaHCalc.toFixed(1)} kJ mol⁻¹  (Piawai / Std: ${r.deltaHStd.toFixed(1)} kJ mol⁻¹)` }
        ];
        html = `
          <div class="s3-obs-list" style="max-height:none;">
            ${stepsCalc.map((c) => c.idx <= sim.calcStage ? `<div class="s3-obs-item"><strong>${c.title} <em class="bi-en-inline">${c.titleEn}</em>:</strong><br/><code style="color:#6ee7b7;">${c.eq}</code></div>` : "").join("")}
          </div>
          ${sim.calcStage < 4
            ? `<button type="button" id="h3NextCalcBtn" class="btn btn-lime">🧮 Kira Langkah ${sim.calcStage + 1} / 4 (${stepsCalc[sim.calcStage].title}) <em class="bi-en-inline">Calculate Step ${sim.calcStage + 1} / 4</em></button>`
            : `<button type="button" id="h3FinishCalcBtn" class="btn btn-brand">📊 Selesai Pengiraan → Buka Gambar Rajah Aras Tenaga (Langkah 5) <em class="bi-en-inline">Open Energy Level Diagram</em></button>`
          }
        `;
      } else {
        const other = sim.rxnId === "hcl" ? "ch3cooh" : "hcl";
        descTxt = 'Pengiraan lengkap! Semak Gambar Rajah Aras Tenaga eksotermik dan bandingkan kekuatan asid kuat (HCl) vs asid lemah (CH₃COOH) di bawah.<span class="bi-en">Calculation complete! Review the exothermic Energy Level Diagram and compare strong acid (HCl) vs weak acid (CH₃COOH) below.</span>';
        html = `
          <div class="tit3d-substep-ok">🎉 ${r.label} lengkap! ΔH = <strong>${r.deltaHStd.toFixed(1)} kJ mol⁻¹</strong><span class="bi-en">${r.labelEn} complete! ΔH = <strong>${r.deltaHStd.toFixed(1)} kJ mol⁻¹</strong></span></div>
          <div class="btn-row">
            <button type="button" id="h3SwitchOtherBtn" class="btn btn-lime">▶ Banding dengan ${REACTIONS[other].label} <em class="bi-en-inline">Compare with ${REACTIONS[other].labelEn}</em></button>
            <button type="button" id="h3ScrollSumBtn" class="btn btn-brand btn-sm">📊 Lihat Rajah Aras Tenaga <em class="bi-en-inline">View Energy Diagram</em></button>
          </div>
        `;
      }

      stepDesc.innerHTML = descTxt;
      actionArea.innerHTML = html;

      const b1 = actionArea.querySelector("#h3PourAcidBtn");
      if (b1) b1.addEventListener("click", () => handleAction("step1_acid"));
      const b1r = actionArea.querySelector("#h3RecT1Btn");
      if (b1r) b1r.addEventListener("click", () => handleAction("record_t1"));
      const b2 = actionArea.querySelector("#h3MeasT2Btn");
      if (b2) b2.addEventListener("click", () => handleAction("step2_or_3_naoh"));
      const b2r = actionArea.querySelector("#h3RecT2Btn");
      if (b2r) b2r.addEventListener("click", () => handleAction("step2_or_3_naoh"));
      const b3 = actionArea.querySelector("#h3MixBtn");
      if (b3) b3.addEventListener("click", () => handleAction("step2_or_3_naoh"));
      const b3r = actionArea.querySelector("#h3RecPeakBtn");
      if (b3r) b3r.addEventListener("click", () => handleAction("record_peak"));
      const b4 = actionArea.querySelector("#h3NextCalcBtn");
      if (b4) b4.addEventListener("click", () => { sim.calcStage++; renderUI(); });
      const b4f = actionArea.querySelector("#h3FinishCalcBtn");
      if (b4f) {
        b4f.addEventListener("click", () => {
          sim.data[sim.rxnId].calcDone = true;
          sim.step = 5;
          renderUI();
          summaryCard.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      const bSw = actionArea.querySelector("#h3SwitchOtherBtn");
      if (bSw) bSw.addEventListener("click", () => selectReaction(sim.rxnId === "hcl" ? "ch3cooh" : "hcl"));
      const bSc = actionArea.querySelector("#h3ScrollSumBtn");
      if (bSc) bSc.addEventListener("click", () => summaryCard.scrollIntoView({ behavior: "smooth", block: "start" }));

      cylAcid.setHighlight(sim.step === 1 && !sim.acidInCup);
      cylNaOH.setHighlight((sim.step === 2 && !sim.t2Measured) || (sim.step === 3 && !sim.mixed));
      cup.setHighlight(sim.step === 3 && !sim.mixed);

      updateLiveReadouts();
      renderTableAndSummary();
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

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min(0.25, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsedTotal += dt;

      if (sim.camTransition) {
        const tr = sim.camTransition;
        tr.t = Math.min(1, tr.t + dt / tr.dur);
        const ease = 1 - Math.pow(1 - tr.t, 3);
        camera.position.lerpVectors(tr.fromPos, tr.toPos, ease);
        controls.target.lerpVectors(tr.fromTarget, tr.toTarget, ease);
        camera.fov = THREE.MathUtils.lerp(tr.fromFov, tr.toFov, ease);
        camera.updateProjectionMatrix();
        if (tr.t >= 1) sim.camTransition = null;
      } else if (sim.camPreset === "therm") {
        const ty = thermometer.group.position.y + thermometer.getYForTemp(sim.currentTemp);
        controls.target.y += (ty - controls.target.y) * Math.min(1, dt * 6);
        camera.position.y += (ty + 0.08 - camera.position.y) * Math.min(1, dt * 6);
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

      cup.updateLid(dt);

      // Kenaikan suhu eksotermik & kacauan lembut termometer (Langkah 3)
      if (sim.step === 3 && sim.mixed && !sim.peakReached) {
        sim.currentTemp = Math.min(sim.targetTemp, sim.currentTemp + dt * 3.2);
        thermometer.setTemperature(sim.currentTemp);
        const frac = Math.min(1, (sim.currentTemp - 28.0) / Math.max(0.1, sim.targetTemp - 28.0));
        cup.setWarmTint(frac);
        // Gerakan kacau lembut termometer di lubang penutup
        thermometer.group.rotation.z = Math.sin(elapsedTotal * 7) * 0.04;
        thermometer.group.rotation.x = Math.cos(elapsedTotal * 7) * 0.04;

        const riseL = actionArea.querySelector("#h3LiveRiseLbl");
        if (riseL) riseL.textContent = `${sim.currentTemp.toFixed(1)} °C`;

        if (sim.currentTemp >= sim.targetTemp - 0.02) {
          sim.currentTemp = sim.targetTemp;
          thermometer.setTemperature(sim.currentTemp);
          thermometer.group.rotation.set(0, 0, 0);
          sim.peakReached = true;
          showAlert(`🎯 Suhu tertinggi <strong>${sim.currentTemp.toFixed(1)} °C</strong> dicapai! Klik <strong>Rekod Suhu Tertinggi</strong> untuk memulakan pengiraan Langkah 4.<span class="bi-en">Highest temperature <strong>${sim.currentTemp.toFixed(1)} °C</strong> reached! Click <strong>Record Highest Temperature</strong> to start Step 4 calculations.</span>`, "success");
          renderUI();
        }
      }

      autoHand.update(dt);
      updateLiveReadouts();
      controls.update();
      renderer.render(scene, camera);
    }

    selectReaction("hcl", true);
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

  global.KIMIA_HEAT_NEUT_3D = { mountHeatNeutLab3D };
})(window);
