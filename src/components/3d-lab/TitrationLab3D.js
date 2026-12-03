/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Interaktif Eksperimen Wajib 6.1
   Pentitratan Asid-Bes: Asid Hidroklorik (HCl) + Natrium Hidroksida (NaOH)
   Kimia Tingkatan 4 KSSM — Bab 6: Asid, Bes dan Garam
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const OrbitControls = THREE && THREE.OrbitControls;
  const APP = global.KIMIA_APPARATUS_3D;

  if (!THREE || !OrbitControls || !APP) {
    console.error("TitrationLab3D: Three.js / OrbitControls / ApparatusLibrary belum dimuatkan.");
    return;
  }

  const {
    createStudioEnvironment,
    createLabBench,
    createWhiteTile,
    createRetortStand,
    createBurette,
    createConicalFlask,
    createBeaker,
    createPipetteWithRack,
    createDropperBottle,
    createDropletMesh,
    createAutoLabHand,
    createLabelSign,
    disposeObject3D
  } = APP;

const COLOR_CLEAR = new THREE.Color(0xeef6ff);
const COLOR_PINK = new THREE.Color(0xec4899);
const COLOR_FAINT_PINK = new THREE.Color(0xf9a8d4);
const ENDPOINT_VOLUME = 25.0; // cm³ (25.0 cm³ NaOH 0.1 M + HCl 0.1 M, nisbah 1:1)

const STEP_META = [
  {
    num: 1,
    short: "Bilas & Isi Buret",
    shortEn: "Rinse & Fill Burette",
    title: "Langkah 1: Bilas & Isi Buret dengan HCl 0.1 mol dm⁻³",
    titleEn: "Step 1: Rinse & Fill Burette with 0.1 mol dm⁻³ HCl",
    desc: "Klik Bikar HCl / Corong Turas untuk mengisi buret melepasi tanda 0.00 cm³, kemudian buka pili seketika bagi menyingkirkan gelembung udara di muncung jet.",
    descEn: "Click the HCl Beaker / Filter Funnel to fill the burette past the 0.00 cm³ mark, then open the tap briefly to remove air bubbles at the jet tip."
  },
  {
    num: 2,
    short: "Bacaan Awal",
    shortEn: "Initial Reading",
    title: "Langkah 2: Rekod Bacaan Awal Buret (2 Tempat Perpuluhan)",
    titleEn: "Step 2: Record Initial Burette Reading (2 Decimal Places)",
    desc: "Klik butang 'Zum Meniskus Buret' supaya paras mata selari dengan bahagian bawah meniskus (tiada ralat paralaks) dan rekodkan bacaan awal kepada 2 tempat perpuluhan.",
    descEn: "Click 'Zoom Burette Meniscus' so eye level aligns with the bottom of the meniscus (no parallax error) and record the initial reading to 2 decimal places."
  },
  {
    num: 3,
    short: "Pipet NaOH",
    shortEn: "Pipette NaOH",
    title: "Langkah 3: Pipet 25.0 cm³ Larutan NaOH 0.1 mol dm⁻³",
    titleEn: "Step 3: Pipette 25.0 cm³ of 0.1 mol dm⁻³ NaOH Solution",
    desc: "Klik Pipet 25.0 cm³ di atas rak meja untuk menyedut larutan natrium hidroksida dan memindahkannya ke dalam kelalang kon bersih di atas jubin putih.",
    descEn: "Click the 25.0 cm³ Pipette on the bench rack to draw sodium hydroxide solution and transfer it into a clean conical flask on the white tile."
  },
  {
    num: 4,
    short: "Penunjuk Fenolftalein",
    shortEn: "Phenolphthalein",
    title: "Langkah 4: Tambah 2–3 Titis Penunjuk Fenolftalein",
    titleEn: "Step 4: Add 2–3 Drops of Phenolphthalein Indicator",
    desc: "Klik botol Penitis Fenolftalein untuk menitiskan 2–3 titis penunjuk ke dalam kelalang kon. Perhatikan perubahan warna larutan menjadi merah jambu.",
    descEn: "Click the Phenolphthalein Dropper Bottle to add 2–3 drops of indicator into the conical flask. Observe the solution turning pink."
  },
  {
    num: 5,
    short: "Pentitratan Laju",
    shortEn: "Fast Titration",
    title: "Langkah 5: Pentitratan Kasar / Laju (Aliran Asid dari Buret)",
    titleEn: "Step 5: Rough / Fast Titration (Acid Flow from Burette)",
    desc: "Buka pili buret untuk mengalirkan HCl ke dalam kelalang kon sambil menggoncang kelalang kon secara berterusan sehingga menghampiri 2.0 cm³ daripada takat akhir.",
    descEn: "Open the burette tap to run HCl into the conical flask while swirling continuously until within 2.0 cm³ of the end-point."
  },
  {
    num: 6,
    short: "Titis demi Titis",
    shortEn: "Drop by Drop",
    title: "Langkah 6: Pentitratan Titis demi Titis (Menghampiri Takat Akhir)",
    titleEn: "Step 6: Dropwise Titration (Approaching End-Point)",
    desc: "Dalam mod Titis Perlahan, tambah asid setitik demi setitik (0.05 cm³) sambil menggoncang kelalang kon selepas setiap titisan sehingga warna merah jambu berubah menjadi tidak berwarna secara kekal.",
    descEn: "In Slow Drop mode, add acid drop by drop (0.05 cm³) while swirling the conical flask after each drop until the pink colour turns permanently colourless."
  },
  {
    num: 7,
    short: "Bacaan Akhir",
    shortEn: "Final Reading",
    title: "Langkah 7: Rekod Bacaan Akhir Buret (2 Tempat Perpuluhan)",
    titleEn: "Step 7: Record Final Burette Reading (2 Decimal Places)",
    desc: "Pastikan pili buret ditutup, klik 'Zum Meniskus Buret' dan rekodkan bacaan akhir buret kepada 2 tempat perpuluhan untuk mengira isi padu HCl digunakan.",
    descEn: "Ensure the burette tap is closed, click 'Zoom Burette Meniscus' and record the final burette reading to 2 decimal places to calculate the volume of HCl used."
  },
  {
    num: 8,
    short: "Ulangan & Rumusan",
    shortEn: "Repeats & Summary",
    title: "Langkah 8: Ulang Eksperimen (Ulangan 1, 2, 3) & Rumusan Kimia",
    titleEn: "Step 8: Repeat Experiment (Trials 1, 2, 3) & Chemical Summary",
    desc: "Jalankan Ulangan 2 dan Ulangan 3 bagi memperoleh isi padu purata HCl yang jitu, serta semak pemerhatian, persamaan kimia dan persamaan ion KSSM.",
    descEn: "Carry out Trial 2 and Trial 3 to obtain an accurate average volume of HCl, and review the KSSM observations, chemical equation and ionic equation."
  }
];

const TRIAL_DEFS = [
  { key: "kasar", label: "Kasar", labelEn: "Rough", short: "Kasar", shortEn: "Rough", defaultInit: 0.20, isRough: true },
  { key: "u1", label: "Ulangan 1", labelEn: "Trial 1", short: "1", shortEn: "1", defaultInit: 0.50, isRough: false },
  { key: "u2", label: "Ulangan 2", labelEn: "Trial 2", short: "2", shortEn: "2", defaultInit: 1.10, isRough: false },
  { key: "u3", label: "Ulangan 3", labelEn: "Trial 3", short: "3", shortEn: "3", defaultInit: 0.80, isRough: false }
];

function generateTrialInitialReading(trialKey) {
  // Julat antara 0.20 hingga 1.90 cm³ (gandaan 0.05 cm³ supaya sangat jelas pada skala 0.1 cm³)
  const presets = {
    kasar: [0.20, 0.30, 0.40],
    u1: [0.50, 0.60, 0.45, 0.55],
    u2: [1.05, 1.15, 1.20, 0.95],
    u3: [0.75, 0.85, 1.35, 1.45]
  };
  const pool = presets[trialKey] || [0.50, 0.80, 1.20];
  return pool[Math.floor(Math.random() * pool.length)];
}

function format2dp(num) {
  return Number(num).toFixed(2);
}

/**
 * Memasang Simulasi 3D Eksperimen Wajib 6.1 ke dalam elemen DOM sasaran.
 * Mengembalikan fungsi dispose() untuk pembersihan memori WebGL sepenuhnya.
 */
function mountTitrationLab3D(container) {
  if (!container) return () => {};

  // Semakan sokongan WebGL
  let webglOk = true;
  try {
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) webglOk = false;
  } catch (_) {
    webglOk = false;
  }

  if (!webglOk) {
    container.innerHTML = `
      <div class="sim-dark-stage stack-sm">
        <div class="tit3d-alert error">
          <strong>⚠️ WebGL Tidak Disokong pada Pelayar Ini<span class="bi-en">WebGL Is Not Supported in This Browser</span></strong>
          <p>Sila aktifkan pecutan perkakasan (Hardware Acceleration) atau gunakan pelayar moden seperti Chrome, Edge, atau Safari untuk menjalankan Simulasi Makmal 3D.<span class="bi-en">Please enable Hardware Acceleration or use a modern browser such as Chrome, Edge, or Safari to run the 3D Lab Simulation.</span></p>
        </div>
      </div>
    `;
    return () => {};
  }

  // ==================== BINA STRUKTUR HTML / HUD ====================
  container.innerHTML = `
    <div class="sim-dark-stage tit3d-shell stack-md">
      <!-- Bar Atas: Tajuk Eksperimen, Ulangan Semasa & Kamera -->
      <div class="tit3d-topbar">
        <div class="tit3d-title-wrap">
          <div class="tit3d-badges">
            <span class="hero-pill pill-lime">EKSPERIMEN WAJIB 6.1 • 3D <em class="bi-en-inline">COMPULSORY EXPERIMENT 6.1</em></span>
            <span class="hero-pill pill-white" id="t3TrialPill">Ulangan 1 / Trial 1</span>
            <span class="hero-pill pill-pink" id="t3StepBadge">Langkah 1 / 8 • Step 1 / 8</span>
          </div>
          <h4 class="tit3d-heading">Pentitratan Asid-Bes (HCl 0.1 mol dm⁻³ + NaOH 0.1 mol dm⁻³)<span class="bi-en">Acid-Base Titration (0.1 mol dm⁻³ HCl + 0.1 mol dm⁻³ NaOH)</span></h4>
        </div>

        <div class="tit3d-cam-bar" role="group" aria-label="Pratetap Kamera 3D">
          <button type="button" class="btn btn-sm btn-brand tit3d-cam-btn active" data-cam="overview" id="t3CamOverview">
            🖥️ Pandangan Meja <em class="bi-en-inline">Bench View</em>
          </button>
          <button type="button" class="btn btn-sm btn-dark tit3d-cam-btn" data-cam="meniscus" id="t3CamMeniscus">
            🔍 Zum Meniskus Buret <em class="bi-en-inline">Zoom Burette Meniscus</em>
          </button>
          <button type="button" class="btn btn-sm btn-dark tit3d-cam-btn" data-cam="flask" id="t3CamFlask">
            🧪 Zum Kelalang Kon <em class="bi-en-inline">Zoom Conical Flask</em>
          </button>
        </div>
      </div>

      <!-- Bar Kemajuan 8 Langkah KSSM -->
      <div class="tit3d-stepper" id="t3Stepper" aria-label="Prosedur 8 Langkah KSSM"></div>

      <!-- Susun Atur Utama: Viewport 3D + Panel Kawalan & Jadual Keputusan -->
      <div class="tit3d-layout">
        <!-- KIRI: Kanvas WebGL 3D Interaktif -->
        <div class="tit3d-viewport-col stack-sm">
          <div class="tit3d-viewport-wrap" id="t3ViewportWrap">
            <div class="tit3d-canvas-host" id="t3CanvasHost"></div>

            <!-- Panduan Aras Mata Bebas Paralaks (kelihatan semasa Zum Meniskus) -->
            <div class="tit3d-meniscus-hud hidden" id="t3MeniscusHud" aria-hidden="true">
              <div class="tit3d-meniscus-line"></div>
              <div class="tit3d-meniscus-tag">👁️ Aras Mata Bebas Paralaks — Baca Bahagian Bawah Lengkung Meniskus (2 t.p.) <em class="bi-en-inline">Parallax-Free Eye Level — Read Bottom of Meniscus (2 d.p.)</em></div>
            </div>

            <!-- Tooltip Radas Semasa Hover -->
            <div class="tit3d-hover-tip hidden" id="t3HoverTip"></div>

            <!-- Petunjuk Kawalan Tetikus / Sentuh -->
            <div class="tit3d-orbit-hint">
              <span>🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik terus radas 3D atau guna butang kawalan <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Click 3D apparatus directly or use control buttons</em></span>
            </div>
          </div>

          <!-- Meter Status Langsung -->
          <div class="readout-row three tit3d-readouts">
            <div class="readout-card">
              <span>STATUS PILI BURET <em class="bi-en-inline">BURETTE TAP</em></span>
              <strong id="t3TapReadout" style="color:#94a3b8;">Tertutup / Closed</strong>
            </div>
            <div class="readout-card">
              <span>WARNA KELALANG KON <em class="bi-en-inline">FLASK COLOUR</em></span>
              <strong id="t3ColorReadout" style="color:#cbd5e1;">Kosong / Empty</strong>
            </div>
            <div class="readout-card">
              <span>ISI PADU LARUTAN KON <em class="bi-en-inline">FLASK VOLUME</em></span>
              <strong id="t3FlaskVolReadout" style="color:#38bdf8;">0.00 cm³</strong>
            </div>
          </div>
        </div>

        <!-- KANAN: Panel Arahan Langkah, Kawalan Interaktif & Jadual Keputusan -->
        <div class="tit3d-control-col stack-sm">
          <!-- Kotak Peringatan / Ralat Prosedur (Bahasa Melayu) -->
          <div class="tit3d-alert hidden" id="t3AlertBox" role="alert"></div>

          <!-- Kad Langkah Semasa -->
          <div class="sim-subpanel tit3d-step-card stack-sm">
            <div class="tit3d-step-head">
              <span class="micro-label" style="color:#38bdf8;" id="t3StepKicker">PROSEDUR KSSM • LANGKAH 1 / STEP 1</span>
              <h5 id="t3StepTitle" class="tit3d-step-title"></h5>
            </div>
            <p id="t3StepDesc" class="tit3d-step-desc"></p>

            <!-- Kawasan Kawalan Dinamik Mengikut Langkah -->
            <div id="t3ActionArea" class="stack-sm"></div>
          </div>

          <!-- Jadual Keputusan SPM Langsung -->
          <div class="sim-subpanel stack-sm">
            <div class="tit3d-table-head">
              <div>
                <span class="micro-label" style="color:#6ee7b7;">JADUAL KEPUTUSAN (FORMAT SPM KERTAS 3) <em class="bi-en-inline">RESULTS TABLE (SPM PAPER 3 FORMAT)</em></span>
                <div class="tit3d-table-sub">Semua bacaan buret direkod kepada <strong>2 tempat perpuluhan</strong> <em class="bi-en-inline">All burette readings recorded to <strong>2 decimal places</strong></em></div>
              </div>
              <div class="tit3d-trial-pills" id="t3TrialSwitcher"></div>
            </div>
            <div class="tit3d-table-wrap">
              <table class="tit3d-spm-table" id="t3ResultTable">
                <thead>
                  <tr>
                    <th>Pentitratan<span class="bi-en">Titration</span></th>
                    <th>Kasar<span class="bi-en">Rough</span></th>
                    <th>1</th>
                    <th>2</th>
                    <th>3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Bacaan akhir buret / cm³<span class="bi-en">Final burette reading / cm³</span></td>
                    <td id="t3CellFin_kasar">—</td>
                    <td id="t3CellFin_u1">—</td>
                    <td id="t3CellFin_u2">—</td>
                    <td id="t3CellFin_u3">—</td>
                  </tr>
                  <tr>
                    <td>Bacaan awal buret / cm³<span class="bi-en">Initial burette reading / cm³</span></td>
                    <td id="t3CellInit_kasar">—</td>
                    <td id="t3CellInit_u1">—</td>
                    <td id="t3CellInit_u2">—</td>
                    <td id="t3CellInit_u3">—</td>
                  </tr>
                  <tr class="tit3d-vol-row">
                    <td><strong>Isi padu HCl digunakan / cm³</strong><span class="bi-en">Volume of HCl used / cm³</span></td>
                    <td id="t3CellVol_kasar">—</td>
                    <td id="t3CellVol_u1">—</td>
                    <td id="t3CellVol_u2">—</td>
                    <td id="t3CellVol_u3">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="tit3d-avg-bar" id="t3AvgBar">
              Isi padu purata HCl (Ulangan 1–3) <em class="bi-en-inline">Average volume of HCl (Trials 1–3)</em>: <strong id="t3AvgVal">Menunggu rekod... / Waiting...</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- Kad Rumusan Lengkap (Langkah 8 atau boleh dibuka selepas 1 ulangan lengkap) -->
      <div class="sim-subpanel tit3d-summary-card hidden" id="t3SummaryCard"></div>
    </div>
  `;

  // ==================== RUJUKAN ELEMEN DOM ====================
  const canvasHost = container.querySelector("#t3CanvasHost");
  const viewportWrap = container.querySelector("#t3ViewportWrap");
  const meniscusHud = container.querySelector("#t3MeniscusHud");
  const hoverTip = container.querySelector("#t3HoverTip");
  const stepperEl = container.querySelector("#t3Stepper");
  const alertBox = container.querySelector("#t3AlertBox");
  const trialPill = container.querySelector("#t3TrialPill");
  const stepBadge = container.querySelector("#t3StepBadge");
  const stepKicker = container.querySelector("#t3StepKicker");
  const stepTitle = container.querySelector("#t3StepTitle");
  const stepDesc = container.querySelector("#t3StepDesc");
  const actionArea = container.querySelector("#t3ActionArea");
  const tapReadout = container.querySelector("#t3TapReadout");
  const colorReadout = container.querySelector("#t3ColorReadout");
  const flaskVolReadout = container.querySelector("#t3FlaskVolReadout");
  const avgValEl = container.querySelector("#t3AvgVal");
  const summaryCard = container.querySelector("#t3SummaryCard");
  const camButtons = Array.from(container.querySelectorAll(".tit3d-cam-btn"));

  // ==================== PENYEDIAAN ENJIN THREE.JS ====================
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1324);
  scene.fog = new THREE.Fog(0x0b1324, 15, 30);

  const initW = Math.max(320, canvasHost.clientWidth || 640);
  const initH = Math.max(320, canvasHost.clientHeight || 460);

  const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 60);
  camera.position.set(0.45, 4.65, 9.7);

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
  const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
  keyLight.position.set(5.5, 11, 7.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -6;
  keyLight.shadow.camera.right = 6;
  keyLight.shadow.camera.top = 10;
  keyLight.shadow.camera.bottom = -2;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xbae6fd, 0.65);
  fillLight.position.set(-6, 6, 4);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0x38bdf8, 0.55, 18);
  rimLight.position.set(0, 7.5, -3.5);
  scene.add(rimLight);

  // OrbitControls untuk putar, geser & zum (desktop + sentuh)
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minDistance = 1.1;
  controls.maxDistance = 16;
  controls.target.set(0.25, 3.25, 0);
  controls.update();

  // ==================== BINA SEMUA RADAS PROSEDURAL 3D ====================
  const labBench = createLabBench();
  scene.add(labBench);

  const whiteTile = createWhiteTile();
  whiteTile.group.position.set(0, 0, 0);
  scene.add(whiteTile.group);

  const retortStand = createRetortStand();
  scene.add(retortStand.group);

  const burette = createBurette();
  burette.group.position.set(0, 0, 0);
  scene.add(burette.group);

  const flask = createConicalFlask();
  flask.group.position.set(0, whiteTile.topY, 0);
  scene.add(flask.group);

  // Bikar HCl 0.1 mol dm⁻³ (di sebelah kiri hadapan)
  const beakerHCl = createBeaker("HCl", "0.1 M", 0x7dd3fc);
  beakerHCl.group.position.set(-2.55, 0, 1.35);
  scene.add(beakerHCl.group);

  // Bikar NaOH 0.1 mol dm⁻³ (di sebelah kanan hadapan)
  const beakerNaOH = createBeaker("NaOH", "0.1 M", 0xe0f2fe);
  beakerNaOH.group.position.set(2.15, 0, 1.25);
  scene.add(beakerNaOH.group);

  // Pipet 25.0 cm³ & Rak di kanan
  const pipetteObj = createPipetteWithRack();
  pipetteObj.rackGroup.position.set(3.45, 0, 0.35);
  const PIPETTE_REST_POS = new THREE.Vector3(3.45, 0.08, 0.35);
  pipetteObj.pipetteGroup.position.copy(PIPETTE_REST_POS);
  scene.add(pipetteObj.rackGroup);
  scene.add(pipetteObj.pipetteGroup);

  // Botol Penitis Fenolftalein di kanan belakang
  const dropperBottle = createDropperBottle();
  dropperBottle.group.position.set(2.35, 0, -0.55);
  scene.add(dropperBottle.group);
  const DROPPER_REST_LOCAL = new THREE.Vector3(0, 1.08, 0);

  // Kolam titisan cecair 3D
  const droplets = [];
  for (let i = 0; i < 8; i++) {
    const mesh = createDropletMesh(0x7dd3fc, 0.032);
    scene.add(mesh);
    droplets.push({ mesh, active: false, y: 0, vy: 0, type: "hcl" });
  }

  // ==================== PAPAN LABEL 3D BERKONTRAS TINGGI ====================
  const signBurette = createLabelSign("Buret / Burette 50.00 cm³", "HCl 0.1 mol dm⁻³", { width: 1.48, height: 0.44, borderColor: "#38bdf8" });
  signBurette.mesh.position.set(1.22, 5.15, -0.08);
  scene.add(signBurette.mesh);

  const signHCl = createLabelSign("Bikar / Beaker HCl", "0.1 mol dm⁻³", { width: 1.18, height: 0.36, borderColor: "#38bdf8" });
  signHCl.mesh.position.set(-2.55, 0.26, 2.08);
  signHCl.mesh.rotation.x = -0.36;
  scene.add(signHCl.mesh);

  const signNaOH = createLabelSign("Bikar / Beaker NaOH", "0.1 mol dm⁻³", { width: 1.22, height: 0.36, borderColor: "#60a5fa" });
  signNaOH.mesh.position.set(2.15, 0.26, 2.02);
  signNaOH.mesh.rotation.x = -0.36;
  scene.add(signNaOH.mesh);

  const signFlask = createLabelSign("Kelalang Kon + Jubin Putih / Conical Flask + White Tile", "25.0 cm³ NaOH + Fenolftalein / Phenolphthalein", { width: 1.85, height: 0.38, borderColor: "#f472b6" });
  signFlask.mesh.position.set(0.0, 0.22, 1.52);
  signFlask.mesh.rotation.x = -0.44;
  scene.add(signFlask.mesh);

  const signPipette = createLabelSign("Pipet / Pipette 25.0 cm³", "Pindah / Transfer NaOH", { width: 1.18, height: 0.36, borderColor: "#fb7185" });
  signPipette.mesh.position.set(3.45, 0.26, 1.08);
  signPipette.mesh.rotation.x = -0.36;
  scene.add(signPipette.mesh);

  const signDropper = createLabelSign("Fenolftalein / Phenolphthalein", "Penunjuk pH / Indicator", { width: 1.14, height: 0.35, borderColor: "#ec4899" });
  signDropper.mesh.position.set(2.35, 1.72, -0.55);
  scene.add(signDropper.mesh);

  // ==================== TANGAN MAKMAL BERSARUNG TANGAN 3D ====================
  const autoHand = createAutoLabHand(scene, { scale: 0.76, side: "right" });

  // ==================== PENENTUAN OBJEK RAYCAST INTERAKTIF ====================
  const interactables = [
    { root: beakerHCl.group, action: "fill_hcl", tip: "Bikar Asid Hidroklorik (HCl 0.1 mol dm⁻³) — Klik untuk isi buret / Hydrochloric Acid Beaker — Click to fill burette" },
    { root: burette.funnelHitObject, action: "fill_hcl", tip: "Corong Turas Buret — Klik untuk tuang HCl 0.1 mol dm⁻³ / Burette Filter Funnel — Click to pour HCl" },
    { root: burette.tapHitObject, action: "tap_click", tip: "Pili Buret — Klik untuk buka/tutup aliran atau titiskan HCl / Burette Tap — Click to open/close flow or dispense drop" },
    { root: pipetteObj.pipetteGroup, action: "pipette_naoh", tip: "Pipet 25.0 cm³ — Klik untuk pipet larutan NaOH ke kelalang kon / 25.0 cm³ Pipette — Click to pipette NaOH into flask" },
    { root: beakerNaOH.group, action: "pipette_naoh", tip: "Bikar Larutan NaOH 0.1 mol dm⁻³ — Klik untuk pipet 25.0 cm³ / NaOH Beaker — Click to pipette 25.0 cm³" },
    { root: dropperBottle.group, action: "add_indicator", tip: "Botol Penitis Fenolftalein — Klik untuk tambah 2–3 titis penunjuk / Phenolphthalein Dropper — Click to add 2–3 drops" },
    { root: flask.group, action: "swirl_flask", tip: "Kelalang Kon 250 cm³ — Klik untuk goncang larutan / 250 cm³ Conical Flask — Click to swirl solution" }
  ];

  // ==================== MESIN KEADAAN 8 LANGKAH KSSM ====================
  const sim = {
    currentTrialKey: "u1", // Bermula pada Ulangan 1 (Kasar juga boleh dipilih)
    trials: {
      kasar: { initial: null, final: null, volume: null },
      u1: { initial: null, final: null, volume: null },
      u2: { initial: null, final: null, volume: null },
      u3: { initial: null, final: null, volume: null }
    },
    step: 1, // 1..8
    // Sub-status Langkah 1
    buretteFilledRaw: false,
    airBubblePurged: false,
    // Bacaan sebenar buret
    trueInitialReading: 0.50,
    currentBuretteReading: 50.0,
    titreAdded: 0.0,
    // Kelalang kon
    flaskVolume: 0.0, // cm³
    hasIndicator: false,
    endpointReached: false,
    // Aliran & goncangan
    tapOpenFast: false,
    autoSwirl: true,
    swirlEnergy: 0.0,
    swirlPhase: 0.0,
    fadeIntensity: 0.0,
    dropsPendingSwirl: 0,
    // Animasi warna lancar (THREE.Color.lerp)
    currentColor: COLOR_CLEAR.clone(),
    targetColor: COLOR_CLEAR.clone(),
    currentOpacity: 0.34,
    targetOpacity: 0.34,
    // Animasi prosedural aktif (pipet, penitis, isi buret, buang gelembung)
    busyAnim: null,
    // Kamera
    camPreset: "overview",
    camTransition: null,
    meniscusZoomVisited: false,
    showSummaryModal: false
  };

  // Daftar radas yang dikendalikan oleh tangan makmal 3D bersarung tangan
  autoHand.register(beakerHCl.group, { offset: [0.46, 0.62, 0.08], rot: [0.08, 0.14, 0.04], pose: "grip", priority: 4 });
  autoHand.register(pipetteObj.pipetteGroup, { offset: [0.06, 2.66, 0.06], rot: [0.06, 0.12, -0.05], pose: "pinch", priority: 5 });
  autoHand.register(dropperBottle.dropperGroup, { offset: [0.06, 0.24, 0.05], rot: [0.08, 0.12, -0.08], pose: "pinch", priority: 5 });
  autoHand.register(burette.tapHitObject, {
    offset: [0.24, 0.0, 0.06],
    rot: [0.06, 0.14, -0.05],
    pose: "pinch",
    scale: 0.92,
    priority: 3,
    activeFn: () => sim.tapOpenFast || (sim.busyAnim && sim.busyAnim.type === "purge_bubble")
  });
  autoHand.register(flask.group, {
    offset: [0.24, 1.38, 0.06],
    rot: [0.10, 0.16, -0.08],
    pose: "grip",
    scale: 0.94,
    priority: 2,
    activeFn: () => sim.swirlEnergy > 0.14
  });

  // ==================== KAWALAN KAMERA & PRATETAP ====================
  function getCameraPose(preset) {
    const aspect = camera.aspect || 1;
    // Laraskan jarak kamera secara responsif bagi skrin sempit/segi empat supaya semua radas muat penuh
    const narrowBoost = aspect < 1.15 ? 1.18 / Math.max(0.72, aspect) : 1.0;

    if (preset === "meniscus") {
      const r = sim.buretteFilledRaw ? sim.currentBuretteReading : 0.50;
      const my = burette.getYForReading(r);
      return {
        pos: new THREE.Vector3(0, my, 1.95 * Math.min(1.25, narrowBoost)),
        target: new THREE.Vector3(0, my, 0),
        fov: 14
      };
    }
    if (preset === "flask") {
      return {
        pos: new THREE.Vector3(0.12, 1.54, 3.65 * Math.min(1.25, narrowBoost)),
        target: new THREE.Vector3(0, 0.84, 0),
        fov: 35
      };
    }
    // overview ('Pandangan Meja') — memaparkan keseluruhan radas dari corong atas hingga meja & bikar
    return {
      pos: new THREE.Vector3(0.35, 4.75, 11.4 * Math.min(1.28, narrowBoost)),
      target: new THREE.Vector3(0.35, 3.95, 0),
      fov: 42
    };
  }

  function setCameraPreset(preset, instant = false) {
    sim.camPreset = preset;
    if (preset === "meniscus") {
      sim.meniscusZoomVisited = true;
    }
    camButtons.forEach((b) => {
      const isAct = b.dataset.cam === preset;
      b.classList.toggle("active", isAct);
      b.classList.toggle("btn-brand", isAct);
      b.classList.toggle("btn-dark", !isAct);
    });
    meniscusHud.classList.toggle("hidden", preset !== "meniscus");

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

  camButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setCameraPreset(btn.dataset.cam);
      if (btn.dataset.cam === "meniscus" && (sim.step === 2 || sim.step === 7)) {
        const inp = actionArea.querySelector("#t3ReadingInput");
        if (inp) setTimeout(() => inp.focus(), 180);
      }
    });
  });

  // ==================== PAPARAN PERINGATAN / AMARAN BM ====================
  let alertTimer = null;
  function showAlert(msg, kind = "warn") {
    alertBox.className = `tit3d-alert ${kind}`;
    alertBox.innerHTML = msg;
    alertBox.classList.remove("hidden");
    if (alertTimer) clearTimeout(alertTimer);
    if (kind !== "error") {
      alertTimer = setTimeout(() => {
        alertBox.classList.add("hidden");
      }, 6000);
    }
  }

  function hideAlert() {
    alertBox.classList.add("hidden");
  }

  // ==================== SPAWN TITISAN 3D ====================
  function spawnDroplet(type = "hcl", startPos = null) {
    const slot = droplets.find((d) => !d.active);
    if (!slot) return;
    slot.active = true;
    slot.type = type;
    if (startPos) {
      slot.mesh.position.copy(startPos);
    } else {
      slot.mesh.position.set(0, 1.88, 0);
    }
    slot.y = slot.mesh.position.y;
    slot.vy = -1.2;
    slot.mesh.material.color.setHex(type === "indicator" ? 0xf472b6 : 0x7dd3fc);
    slot.mesh.visible = true;
  }

  // ==================== PENETAPAN WARNA SASARAN KELALANG KON ====================
  function refreshFlaskTargetColor() {
    if (!sim.hasIndicator || sim.flaskVolume <= 0.1) {
      sim.targetColor.copy(COLOR_CLEAR);
      sim.targetOpacity = 0.34;
      return;
    }
    if (sim.endpointReached) {
      sim.targetColor.copy(COLOR_CLEAR);
      sim.targetOpacity = 0.34;
      return;
    }
    // Menghampiri takat akhir (24.75 - 24.99 cm³): merah jambu sedikit pucat tetapi kekal merah jambu
    if (sim.titreAdded >= ENDPOINT_VOLUME - 0.25) {
      sim.targetColor.copy(COLOR_FAINT_PINK);
      sim.targetOpacity = 0.68;
    } else {
      sim.targetColor.copy(COLOR_PINK);
      sim.targetOpacity = 0.78;
    }
  }

  // ==================== KESAN PENAMBAHAN ISI PADU HCl ====================
  function addAcidVolume(deltaCm3, fromFastFlow = false) {
    if (deltaCm3 <= 0 || sim.endpointReached) return;

    const prevTitre = sim.titreAdded;
    let nextTitre = +(prevTitre + deltaCm3).toFixed(4);

    // Dalam Langkah 5 (aliran laju), berhenti automatik tepat pada 23.00 cm³ (2.00 cm³ sebelum takat akhir)
    if (sim.step === 5 && nextTitre >= ENDPOINT_VOLUME - 2.0) {
      nextTitre = ENDPOINT_VOLUME - 2.0;
      sim.tapOpenFast = false;
      burette.setTapMode("closed");
      sim.titreAdded = nextTitre;
      sim.currentBuretteReading = +(sim.trueInitialReading + sim.titreAdded).toFixed(3);
      sim.flaskVolume = +(25.0 + sim.titreAdded).toFixed(2);
      burette.setReading(sim.currentBuretteReading, true);
      flask.setLiquidVolume(sim.flaskVolume);
      sim.fadeIntensity = Math.min(1, sim.fadeIntensity + 0.65);

      sim.step = 6;
      refreshFlaskTargetColor();
      setCameraPreset("flask");
      showAlert(
        "🎯 <strong>Menghampiri Takat Akhir (dalam lingkungan 2.0 cm³)! <em class=\"bi-en-inline\">Approaching End-Point (within 2.0 cm³)!</em></strong> Aliran laju dihentikan automatik. Teruskan dengan <strong>Langkah 6: Mod Titis Perlahan</strong> (setitik demi setitik) sambil menggoncang kelalang kon.<span class=\"bi-en\">Fast flow stopped automatically. Continue with <strong>Step 6: Slow Drop Mode</strong> (drop by drop) while swirling the conical flask.</span>",
        "info"
      );
      renderUI();
      return;
    }

    // Dalam Langkah 6 (titis demi titis): kunci tepat pada takat akhir 25.00 cm³ apabila mencapainya!
    if (sim.step === 6 && nextTitre >= ENDPOINT_VOLUME - 0.001) {
      nextTitre = ENDPOINT_VOLUME;
      sim.titreAdded = nextTitre;
      sim.currentBuretteReading = +(sim.trueInitialReading + sim.titreAdded).toFixed(2);
      sim.flaskVolume = +(25.0 + sim.titreAdded).toFixed(2);
      burette.setReading(sim.currentBuretteReading, true);
      flask.setLiquidVolume(sim.flaskVolume);

      sim.endpointReached = true;
      sim.tapOpenFast = false;
      burette.setTapMode("closed");
      sim.swirlEnergy = 1.0;
      sim.fadeIntensity = 0.0;
      refreshFlaskTargetColor();

      sim.step = 7;
      sim.meniscusZoomVisited = false;
      showAlert(
        "✨ <strong>TAKAT AKHIR DICAPAI! <em class=\"bi-en-inline\">END-POINT REACHED!</em></strong> Titisan tepat pada 25.00 cm³ menukarkan larutan <strong>merah jambu → tidak berwarna secara kekal</strong>. Pili buret ditutup — sila klik <strong>'Zum Meniskus Buret'</strong> untuk merekod bacaan akhir.<span class=\"bi-en\">The exact drop at 25.00 cm³ turned the solution <strong>pink → permanently colourless</strong>. The burette tap is closed — click <strong>'Zoom Burette Meniscus'</strong> to record the final reading.</span>",
        "success"
      );
      renderUI();
      return;
    }

    sim.titreAdded = nextTitre;
    sim.currentBuretteReading = +(sim.trueInitialReading + sim.titreAdded).toFixed(3);
    sim.flaskVolume = +(25.0 + sim.titreAdded).toFixed(2);
    burette.setReading(sim.currentBuretteReading, true);
    flask.setLiquidVolume(sim.flaskVolume);

    // Kesan pudar setempat sementara apabila asid jatuh ke dalam larutan merah jambu
    const proximity = Math.min(1, sim.titreAdded / ENDPOINT_VOLUME);
    sim.fadeIntensity = Math.min(1, sim.fadeIntensity + (fromFastFlow ? 0.25 : 0.65 + proximity * 0.35));
    if (!fromFastFlow) {
      sim.dropsPendingSwirl++;
    }
    refreshFlaskTargetColor();
    if (sim.step === 6 && prevTitre < ENDPOINT_VOLUME - 0.50 && nextTitre >= ENDPOINT_VOLUME - 0.50) {
      renderUI();
    } else {
      updateLiveReadouts();
    }
  }

  // ==================== ANIMASI PROSEDURAL LANGKAH 1, 3, 4 ====================
  function startFillBuretteAnim() {
    if (sim.busyAnim) return;
    hideAlert();
    burette.setFunnelVisible(true);
    sim.busyAnim = {
      type: "fill_burette",
      t: 0,
      dur: 1.5,
      onUpdate(p) {
        const reading = 50.0 - p * 50.65; // Isi sehingga -0.65 cm³ (melepasi 0.00)
        burette.setReading(reading, true);
        sim.currentBuretteReading = reading;
        beakerHCl.group.position.set(
          THREE.MathUtils.lerp(-2.55, -0.58, Math.sin(p * Math.PI)),
          THREE.MathUtils.lerp(0, 8.75, Math.sin(p * Math.PI)),
          THREE.MathUtils.lerp(1.35, 0.05, Math.sin(p * Math.PI))
        );
        beakerHCl.group.rotation.z = -Math.sin(p * Math.PI) * 1.15;
      },
      onDone() {
        beakerHCl.group.position.set(-2.55, 0, 1.35);
        beakerHCl.group.rotation.set(0, 0, 0);
        sim.buretteFilledRaw = true;
        sim.currentBuretteReading = -0.65;
        burette.setReading(-0.65, true);
        burette.setAirBubbleVisible(true);
        burette.setJetFilled(false);
        showAlert(
          "🫧 Buret telah diisi melepasi tanda 0.00 cm³. Perhatikan <strong>gelembung udara</strong> terperangkap di muncung jet! Klik <strong>Pili Buret</strong> atau butang di sebelah untuk menyingkirkan gelembung udara dan melaraskan paras awal.<span class=\"bi-en\">The burette has been filled past the 0.00 cm³ mark. Notice the <strong>air bubble</strong> trapped at the jet tip! Click the <strong>Burette Tap</strong> or the side button to purge the air bubble and adjust the initial level.</span>",
          "info"
        );
        renderUI();
      }
    };
    renderUI();
  }

  function startPurgeAirBubbleAnim() {
    if (sim.busyAnim) return;
    hideAlert();
    sim.trueInitialReading = generateTrialInitialReading(sim.currentTrialKey);
    const startR = sim.currentBuretteReading;
    const endR = sim.trueInitialReading;
    burette.setTapMode("fast");
    let dropAcc = 0;

    sim.busyAnim = {
      type: "purge_bubble",
      t: 0,
      dur: 1.35,
      onUpdate(p, dt) {
        const r = THREE.MathUtils.lerp(startR, endR, p);
        sim.currentBuretteReading = r;
        burette.setReading(r, true);
        if (p > 0.35) {
          burette.setAirBubbleVisible(false);
          burette.setJetFilled(true);
        }
        dropAcc += dt;
        if (dropAcc > 0.14 && p < 0.88) {
          dropAcc = 0;
          spawnDroplet("hcl");
        }
      },
      onDone() {
        burette.setTapMode("closed");
        burette.setAirBubbleVisible(false);
        burette.setJetFilled(true);
        burette.setFunnelVisible(false); // Keluarkan corong turas selepas mengisi buret (KSSM)
        sim.airBubblePurged = true;
        sim.currentBuretteReading = endR;
        burette.setReading(endR, true);
        sim.step = 2;
        sim.meniscusZoomVisited = false;
        showAlert(
          "✅ Gelembung udara telah disingkirkan dan corong turas dikeluarkan! Sekarang klik <strong>'Zum Meniskus Buret'</strong> dan rekod bacaan awal buret kepada <strong>2 tempat perpuluhan</strong>.<span class=\"bi-en\">The air bubble has been purged and the filter funnel removed! Now click <strong>'Zoom Burette Meniscus'</strong> and record the initial burette reading to <strong>2 decimal places</strong>.</span>",
          "success"
        );
        renderUI();
      }
    };
    renderUI();
  }

  function startPipetteAnim() {
    if (sim.busyAnim) return;
    hideAlert();
    const naohPos = new THREE.Vector3(2.15, 0.35, 1.25);
    const naohLift = new THREE.Vector3(2.15, 2.35, 1.25);
    const flaskBase = new THREE.Vector3(0.0, whiteTile.topY, 0.0);
    const flaskFront = new THREE.Vector3(0.0, whiteTile.topY, 0.62);
    const flaskOver = new THREE.Vector3(0.0, 2.05, 0.62);
    const flaskDip = new THREE.Vector3(0.0, 1.26, 0.62);

    sim.busyAnim = {
      type: "pipette_naoh",
      t: 0,
      dur: 2.6,
      onUpdate(p) {
        if (p < 0.2) {
          const k = p / 0.2;
          pipetteObj.pipetteGroup.position.lerpVectors(PIPETTE_REST_POS, naohPos, k);
          flask.group.position.lerpVectors(flaskBase, flaskFront, k);
        } else if (p < 0.42) {
          const k = (p - 0.2) / 0.22;
          pipetteObj.pipetteGroup.position.copy(naohPos);
          flask.group.position.copy(flaskFront);
          pipetteObj.setLiquidFill(k);
        } else if (p < 0.62) {
          const k = (p - 0.42) / 0.2;
          flask.group.position.copy(flaskFront);
          if (k < 0.35) {
            pipetteObj.pipetteGroup.position.lerpVectors(naohPos, naohLift, k / 0.35);
          } else {
            pipetteObj.pipetteGroup.position.lerpVectors(naohLift, flaskOver, (k - 0.35) / 0.65);
          }
          pipetteObj.setLiquidFill(1);
        } else if (p < 0.84) {
          const k = (p - 0.62) / 0.22;
          flask.group.position.copy(flaskFront);
          pipetteObj.pipetteGroup.position.lerpVectors(flaskOver, flaskDip, Math.min(1, k * 3));
          pipetteObj.setLiquidFill(1 - k);
          sim.flaskVolume = +(k * 25.0).toFixed(2);
          flask.setLiquidVolume(sim.flaskVolume);
          updateLiveReadouts();
        } else {
          const k = (p - 0.84) / 0.16;
          pipetteObj.pipetteGroup.position.lerpVectors(flaskOver, PIPETTE_REST_POS, k);
          flask.group.position.lerpVectors(flaskFront, flaskBase, k);
          pipetteObj.setLiquidFill(0);
        }
      },
      onDone() {
        pipetteObj.pipetteGroup.position.copy(PIPETTE_REST_POS);
        flask.group.position.copy(flaskBase);
        pipetteObj.setLiquidFill(0);
        sim.flaskVolume = 25.0;
        flask.setLiquidVolume(25.0);
        sim.step = 4;
        showAlert(
          "✅ <strong>25.0 cm³ larutan NaOH 0.1 mol dm⁻³</strong> (tidak berwarna) telah dipindahkan ke dalam kelalang kon di atas jubin putih. Teruskan ke <strong>Langkah 4</strong>: Tambah penunjuk fenolftalein.<span class=\"bi-en\"><strong>25.0 cm³ of 0.1 mol dm⁻³ NaOH solution</strong> (colourless) has been transferred into the conical flask on the white tile. Proceed to <strong>Step 4</strong>: Add phenolphthalein indicator.</span>",
          "success"
        );
        renderUI();
      }
    };
    renderUI();
  }

  function startIndicatorAnim() {
    if (sim.busyAnim) return;
    hideAlert();
    const bottleWorld = dropperBottle.group.position;
    const flaskBase = new THREE.Vector3(0.0, whiteTile.topY, 0.0);
    const flaskFront = new THREE.Vector3(0.0, whiteTile.topY, 0.62);
    const targetLocal = new THREE.Vector3(
      0 - bottleWorld.x,
      2.35 - bottleWorld.y,
      0.62 - bottleWorld.z
    );
    let dropsReleased = 0;

    sim.busyAnim = {
      type: "add_indicator",
      t: 0,
      dur: 2.1,
      onUpdate(p) {
        if (p < 0.28) {
          const k = p / 0.28;
          dropperBottle.dropperGroup.position.lerpVectors(DROPPER_REST_LOCAL, targetLocal, k);
          flask.group.position.lerpVectors(flaskBase, flaskFront, k);
        } else if (p < 0.72) {
          dropperBottle.dropperGroup.position.copy(targetLocal);
          flask.group.position.copy(flaskFront);
          const sub = (p - 0.28) / 0.44;
          if (sub > 0.15 && dropsReleased < 1) {
            dropsReleased = 1;
            spawnDroplet("indicator", new THREE.Vector3(0, 1.75, 0.62));
          } else if (sub > 0.45 && dropsReleased < 2) {
            dropsReleased = 2;
            spawnDroplet("indicator", new THREE.Vector3(0, 1.75, 0.62));
            sim.hasIndicator = true;
            refreshFlaskTargetColor();
          } else if (sub > 0.75 && dropsReleased < 3) {
            dropsReleased = 3;
            spawnDroplet("indicator", new THREE.Vector3(0, 1.75, 0.62));
          }
        } else {
          const k = (p - 0.72) / 0.28;
          dropperBottle.dropperGroup.position.lerpVectors(targetLocal, DROPPER_REST_LOCAL, k);
          flask.group.position.lerpVectors(flaskFront, flaskBase, k);
        }
      },
      onDone() {
        dropperBottle.dropperGroup.position.copy(DROPPER_REST_LOCAL);
        flask.group.position.copy(flaskBase);
        sim.hasIndicator = true;
        refreshFlaskTargetColor();
        sim.swirlEnergy = 0.75;
        sim.step = 5;
        showAlert(
          "🩷 <strong>3 titis fenolftalein ditambah! <em class=\"bi-en-inline\">3 drops of phenolphthalein added!</em></strong> Larutan NaOH bertukar menjadi <strong>merah jambu terang</strong>. Sekarang buka pili buret untuk memulakan pentitratan (Langkah 5).<span class=\"bi-en\">The NaOH solution turns <strong>bright pink</strong>. Now open the burette tap to begin titration (Step 5).</span>",
          "success"
        );
        renderUI();
      }
    };
    renderUI();
  }

  // ==================== PENGENDALI KETAT MENGIKUT URUTAN KSSM ====================
  function blockOutOfOrder(expectedMsg) {
    showAlert(
      `⛔ <strong>Prosedur KSSM Mengikut Urutan! <em class="bi-en-inline">Follow KSSM Procedure in Order!</em></strong> ${expectedMsg}`,
      "error"
    );
  }

  function handleApparatusAction(actionId) {
    if (sim.busyAnim) {
      showAlert("⏳ Sila tunggu animasi radas semasa selesai terlebih dahulu.<span class=\"bi-en\">Please wait for the current apparatus animation to finish first.</span>", "info");
      return;
    }

    // Penguatkuasaan urutan ketat 8 langkah
    if (actionId === "fill_hcl") {
      if (sim.step !== 1) {
        return blockOutOfOrder(`Anda kini berada di <strong>Langkah ${sim.step}</strong> (${STEP_META[sim.step - 1].short}). Buret sudah diisi.<span class="bi-en">You are currently at <strong>Step ${sim.step}</strong> (${STEP_META[sim.step - 1].shortEn}). The burette is already filled.</span>`);
      }
      if (sim.buretteFilledRaw) {
        return showAlert("ℹ️ Buret sudah diisi dengan HCl. Seterusnya klik <strong>Pili Buret</strong> untuk menyingkirkan gelembung udara di muncung jet.<span class=\"bi-en\">The burette is already filled with HCl. Next, click the <strong>Burette Tap</strong> to purge air bubbles at the jet tip.</span>", "info");
      }
      startFillBuretteAnim();
      return;
    }

    if (actionId === "tap_click") {
      if (sim.step === 1) {
        if (!sim.buretteFilledRaw) {
          return blockOutOfOrder("Isi buret dengan HCl 0.1 mol dm⁻³ terlebih dahulu dengan mengklik <strong>Bikar HCl / Corong Turas</strong>.<span class=\"bi-en\">Fill the burette with 0.1 mol dm⁻³ HCl first by clicking the <strong>HCl Beaker / Filter Funnel</strong>.</span>");
        }
        startPurgeAirBubbleAnim();
        return;
      }
      if (sim.step === 2) {
        return blockOutOfOrder("Sila rekodkan <strong>Bacaan Awal Buret</strong> kepada 2 tempat perpuluhan (Langkah 2) sebelum membuka pili buret!<span class=\"bi-en\">Please record the <strong>Initial Burette Reading</strong> to 2 decimal places (Step 2) before opening the burette tap!</span>");
      }
      if (sim.step === 3) {
        return blockOutOfOrder("Sila pipet <strong>25.0 cm³ larutan NaOH</strong> ke dalam kelalang kon terlebih dahulu (Langkah 3)!<span class=\"bi-en\">Please pipette <strong>25.0 cm³ of NaOH solution</strong> into the conical flask first (Step 3)!</span>");
      }
      if (sim.step === 4) {
        return blockOutOfOrder("Sila tambahkan <strong>2–3 titis penunjuk fenolftalein</strong> ke dalam kelalang kon terlebih dahulu (Langkah 4)!<span class=\"bi-en\">Please add <strong>2–3 drops of phenolphthalein indicator</strong> into the conical flask first (Step 4)!</span>");
      }
      if (sim.step === 5) {
        sim.tapOpenFast = !sim.tapOpenFast;
        burette.setTapMode(sim.tapOpenFast ? "fast" : "closed");
        autoHand.pulse(burette.tapHitObject, 1.0);
        renderUI();
        return;
      }
      if (sim.step === 6) {
        // Mod titis demi titis: 1 klik pili = 1 titis (0.05 cm³)
        burette.setTapMode("drop");
        autoHand.pulse(burette.tapHitObject, 0.85);
        spawnDroplet("hcl");
        addAcidVolume(0.05, false);
        setTimeout(() => {
          if (sim.step === 6 || sim.step === 7) burette.setTapMode("closed");
        }, 260);
        return;
      }
      if (sim.step === 7) {
        return blockOutOfOrder("Takat akhir sudah dicapai! Pastikan pili ditutup dan klik <strong>'Zum Meniskus Buret'</strong> untuk merekod bacaan akhir.<span class=\"bi-en\">The end-point has been reached! Ensure the tap is closed and click <strong>'Zoom Burette Meniscus'</strong> to record the final reading.</span>");
      }
      if (sim.step === 8) {
        return showAlert("✅ Ulangan ini telah selesai. Klik <strong>Mulakan Ulangan Seterusnya</strong> di panel sebelah untuk mengulang eksperimen.<span class=\"bi-en\">This trial is complete. Click <strong>Start Next Trial</strong> on the side panel to repeat the experiment.</span>", "info");
      }
    }

    if (actionId === "pipette_naoh") {
      if (sim.step < 3) {
        return blockOutOfOrder(`Sila selesaikan <strong>Langkah ${sim.step} (${STEP_META[sim.step - 1].short})</strong> terlebih dahulu sebelum memipet larutan NaOH.<span class="bi-en">Please complete <strong>Step ${sim.step} (${STEP_META[sim.step - 1].shortEn})</strong> first before pipetting the NaOH solution.</span>`);
      }
      if (sim.step > 3) {
        return blockOutOfOrder("25.0 cm³ larutan NaOH sudah dimasukkan ke dalam kelalang kon.<span class=\"bi-en\">25.0 cm³ of NaOH solution has already been transferred into the conical flask.</span>");
      }
      startPipetteAnim();
      return;
    }

    if (actionId === "add_indicator") {
      if (sim.step < 4) {
        return blockOutOfOrder(`Sila selesaikan <strong>Langkah ${sim.step} (${STEP_META[sim.step - 1].short})</strong> terlebih dahulu sebelum menambah fenolftalein.<span class="bi-en">Please complete <strong>Step ${sim.step} (${STEP_META[sim.step - 1].shortEn})</strong> first before adding phenolphthalein.</span>`);
      }
      if (sim.step > 4) {
        return blockOutOfOrder("Penunjuk fenolftalein sudah ditambahkan ke dalam kelalang kon.<span class=\"bi-en\">Phenolphthalein indicator has already been added into the conical flask.</span>");
      }
      startIndicatorAnim();
      return;
    }

    if (actionId === "swirl_flask") {
      if (sim.flaskVolume <= 0.1) {
        return blockOutOfOrder("Kelalang kon masih kosong! Sila pipet 25.0 cm³ larutan NaOH terlebih dahulu pada Langkah 3.<span class=\"bi-en\">The conical flask is still empty! Please pipette 25.0 cm³ of NaOH solution first in Step 3.</span>");
      }
      sim.swirlEnergy = 1.0;
      sim.dropsPendingSwirl = 0;
      autoHand.pulse(flask.group, 1.1);
      if (sim.step === 6 && !sim.endpointReached) {
        showAlert("🌀 Kelalang kon digoncang — warna merah jambu kembali sekata. Teruskan menitiskan HCl setitik demi setitik.<span class=\"bi-en\">Conical flask swirled — pink colour becomes uniform again. Continue adding HCl drop by drop.</span>", "info");
      }
      return;
    }
  }

  // ==================== PENGESAHAN BACAAN BURET (2 TEMPAT PERPULUHAN) ====================
  function validateAndSaveReading(rawVal, isFinal) {
    const val = String(rawVal || "").trim();
    if (!val) {
      showAlert("⚠️ Sila masukkan nilai bacaan buret terlebih dahulu.<span class=\"bi-en\">Please enter the burette reading value first.</span>", "error");
      return;
    }
    // Wajib tepat 2 tempat perpuluhan (cth: 0.50 atau 25.50)
    if (!/^\d+\.\d{2}$/.test(val)) {
      showAlert(
        `⚠️ <strong>Format Tempat Perpuluhan Tidak Tepat! <em class="bi-en-inline">Incorrect Decimal Format!</em></strong> Mengikut piawaian KSSM &amp; Kertas 3 SPM, bacaan buret mesti direkod tepat kepada <strong>2 tempat perpuluhan</strong> (contoh: <code>${format2dp(sim.currentBuretteReading)}</code> cm³, bukannya <code>${val}</code>).<span class="bi-en">According to KSSM &amp; SPM Paper 3 standards, burette readings must be recorded to exactly <strong>2 decimal places</strong> (e.g., <code>${format2dp(sim.currentBuretteReading)}</code> cm³, not <code>${val}</code>).</span>`,
        "error"
      );
      return;
    }

    const parsed = parseFloat(val);
    const expected = +sim.currentBuretteReading.toFixed(2);
    if (Math.abs(parsed - expected) > 0.051) {
      showAlert(
        `📏 <strong>Bacaan Kurang Tepat! <em class="bi-en-inline">Inaccurate Reading!</em></strong> Sila klik <strong>'Zum Meniskus Buret'</strong> dan baca bahagian <em>bawah lengkung meniskus</em> pada aras mata (bacaan anda: ${val} cm³; petunjuk skala menghampiri ${Math.floor(expected)}–${Math.ceil(expected)} cm³).<span class="bi-en">Please click <strong>'Zoom Burette Meniscus'</strong> and read the <em>bottom of the meniscus</em> at eye level (your reading: ${val} cm³; scale hint around ${Math.floor(expected)}–${Math.ceil(expected)} cm³).</span>`,
        "error"
      );
      return;
    }

    hideAlert();
    const rec = sim.trials[sim.currentTrialKey];

    if (!isFinal) {
      rec.initial = parsed;
      sim.step = 3;
      setCameraPreset("overview");
      showAlert(
        `✅ <strong>Bacaan awal buret (${format2dp(parsed)} cm³)</strong> telah direkodkan ke dalam Jadual Keputusan! Seterusnya, klik <strong>Pipet 25.0 cm³</strong> untuk memindahkan larutan NaOH (Langkah 3).<span class="bi-en"><strong>Initial burette reading (${format2dp(parsed)} cm³)</strong> has been recorded into the Results Table! Next, click the <strong>25.0 cm³ Pipette</strong> to transfer the NaOH solution (Step 3).</span>`,
        "success"
      );
    } else {
      rec.final = parsed;
      rec.volume = +(parsed - rec.initial).toFixed(2);
      sim.step = 8;
      sim.showSummaryModal = true;
      setCameraPreset("overview");
      showAlert(
        `🎉 <strong>Tahniah! <em class="bi-en-inline">Congratulations!</em></strong> Bacaan akhir (${format2dp(parsed)} cm³) direkodkan. Isi padu HCl digunakan = <strong>${format2dp(rec.volume)} cm³</strong>. Anda boleh meneruskan ulangan seterusnya atau menyemak rumusan kimia di bawah!<span class="bi-en">Final reading (${format2dp(parsed)} cm³) recorded. Volume of HCl used = <strong>${format2dp(rec.volume)} cm³</strong>. You can proceed to the next trial or review the chemical summary below!</span>`,
        "success"
      );
    }

    updateResultsTable();
    renderUI();
  }

  // ==================== MULAKAN ULANGAN BAHARU (KASAR / 1 / 2 / 3) ====================
  function startTrial(trialKey) {
    if (sim.busyAnim) return;
    sim.currentTrialKey = trialKey;
    sim.step = 1;
    sim.buretteFilledRaw = false;
    sim.airBubblePurged = false;
    sim.currentBuretteReading = 50.0;
    sim.titreAdded = 0.0;
    sim.flaskVolume = 0.0;
    sim.hasIndicator = false;
    sim.endpointReached = false;
    sim.tapOpenFast = false;
    sim.swirlEnergy = 0.0;
    sim.fadeIntensity = 0.0;
    sim.dropsPendingSwirl = 0;
    sim.meniscusZoomVisited = false;
    sim.currentColor.copy(COLOR_CLEAR);
    sim.targetColor.copy(COLOR_CLEAR);
    sim.currentOpacity = 0.34;
    sim.targetOpacity = 0.34;

    burette.setReading(50.0, false);
    burette.setJetFilled(false);
    burette.setAirBubbleVisible(false);
    burette.setFunnelVisible(true);
    burette.setTapMode("closed");
    flask.setLiquidVolume(0);
    flask.setLiquidAppearance(COLOR_CLEAR, 0.34);
    flask.setFadeIntensity(0);
    flask.setSwirlMotion(0, 0);

    setCameraPreset("overview");
    const def = TRIAL_DEFS.find((d) => d.key === trialKey);
    showAlert(
      `🔄 Memulakan <strong>${def ? def.label : trialKey} <em class="bi-en-inline">${def ? def.labelEn : trialKey}</em></strong>. Kelalang kon telah dibilas bersih. Teruskan Langkah 1: Isi buret dengan HCl 0.1 mol dm⁻³.<span class="bi-en">Starting <strong>${def ? def.labelEn : trialKey}</strong>. The conical flask has been rinsed clean. Proceed to Step 1: Fill the burette with 0.1 mol dm⁻³ HCl.</span>`,
      "info"
    );
    updateResultsTable();
    renderUI();
  }

  function resetAllTrials() {
    for (const k of Object.keys(sim.trials)) {
      sim.trials[k] = { initial: null, final: null, volume: null };
    }
    sim.showSummaryModal = false;
    startTrial("u1");
    showAlert("🔄 Semua data ulangan dan susunan radas telah ditetapkan semula.<span class=\"bi-en\">All trial data and apparatus setup have been reset.</span>", "info");
  }

  // ==================== KEMAS KINI JADUAL KEPUTUSAN & RUMUSAN ====================
  function computeAverageHCl() {
    const valid = ["u1", "u2", "u3"]
      .map((k) => sim.trials[k].volume)
      .filter((v) => typeof v === "number" && !Number.isNaN(v));
    if (!valid.length) return null;
    const sum = valid.reduce((a, b) => a + b, 0);
    return {
      avg: +(sum / valid.length).toFixed(2),
      count: valid.length,
      values: valid
    };
  }

  function updateResultsTable() {
    const switcher = container.querySelector("#t3TrialSwitcher");
    if (switcher) {
      switcher.innerHTML = TRIAL_DEFS.map((d) => {
        const done = sim.trials[d.key].volume !== null;
        const active = sim.currentTrialKey === d.key;
        return `<button type="button" class="tit3d-tpill ${active ? "active" : ""} ${done ? "done" : ""}" data-switch-trial="${d.key}">${d.label} <em class="bi-en-inline">${d.labelEn}</em>${done ? " ✓" : ""}</button>`;
      }).join("");
      switcher.querySelectorAll("[data-switch-trial]").forEach((b) => {
        b.addEventListener("click", () => startTrial(b.dataset.switchTrial));
      });
    }

    for (const d of TRIAL_DEFS) {
      const rec = sim.trials[d.key];
      const fCell = container.querySelector(`#t3CellFin_${d.key}`);
      const iCell = container.querySelector(`#t3CellInit_${d.key}`);
      const vCell = container.querySelector(`#t3CellVol_${d.key}`);
      if (fCell) fCell.textContent = rec.final !== null ? format2dp(rec.final) : "—";
      if (iCell) iCell.textContent = rec.initial !== null ? format2dp(rec.initial) : "—";
      if (vCell) vCell.textContent = rec.volume !== null ? format2dp(rec.volume) : "—";
    }

    const avgInfo = computeAverageHCl();
    if (avgInfo) {
      avgValEl.textContent = `${format2dp(avgInfo.avg)} cm³ (${avgInfo.count}/3 ulangan tepat / accurate trials)`;
      avgValEl.style.color = "#34d399";
    } else {
      avgValEl.textContent = "Belum ada ulangan tepat direkod / No accurate trials recorded yet";
      avgValEl.style.color = "#94a3b8";
    }
  }

  function updateLiveReadouts() {
    if (sim.tapOpenFast) {
      tapReadout.textContent = "Terbuka (Laju) / Open (Fast)";
      tapReadout.style.color = "#38bdf8";
    } else if (sim.step === 6 && !sim.endpointReached) {
      tapReadout.textContent = "Mod Titis Perlahan / Slow Drop Mode";
      tapReadout.style.color = "#fbbf24";
    } else {
      tapReadout.textContent = "Tertutup / Closed";
      tapReadout.style.color = "#94a3b8";
    }

    if (sim.flaskVolume <= 0.1) {
      colorReadout.textContent = "Kosong / Empty";
      colorReadout.style.color = "#94a3b8";
    } else if (!sim.hasIndicator) {
      colorReadout.textContent = "Tidak Berwarna / Colourless (NaOH)";
      colorReadout.style.color = "#e2e8f0";
    } else if (sim.endpointReached) {
      colorReadout.textContent = "Tidak Berwarna (Takat Akhir!) / Colourless (End-Point!)";
      colorReadout.style.color = "#34d399";
    } else if (sim.titreAdded >= ENDPOINT_VOLUME - 0.25) {
      colorReadout.textContent = "Merah Jambu Pucat / Pale Pink";
      colorReadout.style.color = "#f9a8d4";
    } else {
      colorReadout.textContent = "Merah Jambu / Pink";
      colorReadout.style.color = "#f472b6";
    }

    flaskVolReadout.textContent = `${format2dp(sim.flaskVolume)} cm³`;
  }

  function updateApparatusHighlights() {
    beakerHCl.setHighlight(sim.step === 1 && !sim.buretteFilledRaw);
    burette.setHighlight("funnel", sim.step === 1 && !sim.buretteFilledRaw);
    burette.setHighlight(
      "tap",
      (sim.step === 1 && sim.buretteFilledRaw && !sim.airBubblePurged) ||
        sim.step === 5 ||
        sim.step === 6
    );
    pipetteObj.setHighlight(sim.step === 3);
    beakerNaOH.setHighlight(sim.step === 3);
    dropperBottle.setHighlight(sim.step === 4);
    flask.setHighlight(sim.step === 5 || sim.step === 6);
  }

  function renderSummaryCard() {
    const avgInfo = computeAverageHCl();
    const shouldShow = sim.step === 8 || sim.showSummaryModal;
    summaryCard.classList.toggle("hidden", !shouldShow);
    if (!shouldShow) return;

    const avgFormula = avgInfo
      ? `Isi padu purata HCl <em class="bi-en-inline">Average volume of HCl</em> = (${avgInfo.values.map(format2dp).join(" + ")}) / ${avgInfo.count} = <strong>${format2dp(avgInfo.avg)} cm³</strong>`
      : "Lengkapkan sekurang-kurangnya Ulangan 1 untuk melihat pengiraan isi padu purata.<span class=\"bi-en\">Complete at least Trial 1 to view the average volume calculation.</span>";

    const molarCalc = avgInfo
      ? `M<sub>a</sub>V<sub>a</sub> / M<sub>b</sub>V<sub>b</sub> = 1 / 1 &nbsp;⇒&nbsp; M<sub>a</sub> = (0.10 × 25.0) / ${format2dp(avgInfo.avg)} = <strong>${((0.1 * 25.0) / avgInfo.avg).toFixed(3)} mol dm⁻³</strong>`
      : "";

    summaryCard.innerHTML = `
      <div class="tit3d-sum-head">
        <div>
          <span class="hero-pill pill-lime">RUMUSAN EKSPERIMEN WAJIB 6.1 • KSSM TINGKATAN 4 <em class="bi-en-inline">COMPULSORY EXPERIMENT 6.1 SUMMARY</em></span>
          <h4 style="margin-top:0.35rem;color:#f8fafc;">Laporan &amp; Persamaan Kimia Pentitratan Asid-Bes<span class="bi-en">Acid-Base Titration Report &amp; Chemical Equations</span></h4>
        </div>
        <div class="btn-row">
          ${sim.trials.u2.volume === null ? `<button type="button" class="btn btn-brand btn-sm" id="t3RunU2Btn"><span>▶ Jalankan Ulangan 2 <em class="bi-en-inline">Run Trial 2</em></span></button>` : ""}
          ${sim.trials.u3.volume === null ? `<button type="button" class="btn btn-brand btn-sm" id="t3RunU3Btn"><span>▶ Jalankan Ulangan 3 <em class="bi-en-inline">Run Trial 3</em></span></button>` : ""}
          <button type="button" class="btn btn-dark btn-sm" id="t3ResetAllBtn"><span>🔄 Set Semula Semua <em class="bi-en-inline">Reset All</em></span></button>
        </div>
      </div>

      <div class="grid-2" style="margin-top:0.75rem;">
        <div class="tit3d-sum-box">
          <strong class="tit3d-sum-kicker">👁️ Pemerhatian (Kertas 3 SPM) <em class="bi-en-inline">Observation (SPM Paper 3)</em></strong>
          <p>Warna <strong>merah jambu</strong> larutan dalam kelalang kon berubah menjadi <strong>tidak berwarna</strong> secara kekal tepat pada takat akhir pentitratan.<span class="bi-en">The <strong>pink</strong> colour of the solution in the conical flask turns <strong>colourless</strong> permanently at the titration end-point.</span></p>
        </div>
        <div class="tit3d-sum-box">
          <strong class="tit3d-sum-kicker">🧮 Pengiraan Isi Padu Purata HCl <em class="bi-en-inline">Calculation of Average HCl Volume</em></strong>
          <p>${avgFormula}</p>
          ${molarCalc ? `<p style="margin-top:0.3rem;color:#93c5fd;font-family:var(--font-mono);font-size:0.78rem;">${molarCalc}</p>` : ""}
          <small style="color:#94a3b8;">Nota SPM: Bacaan <em>Kasar</em> tidak dimasukkan dalam pengiraan purata. <em class="bi-en-inline">SPM Note: Rough reading is excluded from the average calculation.</em></small>
        </div>
      </div>

      <div class="grid-2" style="margin-top:0.65rem;">
        <div class="eq-box" style="margin:0;">
          <span class="micro-label" style="color:#6ee7b7;display:block;margin-bottom:0.25rem;">PERSAMAAN KIMIA SEIMBANG <em class="bi-en-inline">BALANCED CHEMICAL EQUATION</em></span>
          <strong style="font-family:var(--font-mono);font-size:0.92rem;color:#f8fafc;">HCl(ak) + NaOH(ak) → NaCl(ak) + H₂O(ce)</strong>
        </div>
        <div class="eq-box" style="margin:0;">
          <span class="micro-label" style="color:#38bdf8;display:block;margin-bottom:0.25rem;">PERSAMAAN ION PENEUTRALAN <em class="bi-en-inline">IONIC EQUATION FOR NEUTRALISATION</em></span>
          <strong style="font-family:var(--font-mono);font-size:0.92rem;color:#f8fafc;">H⁺(ak) + OH⁻(ak) → H₂O(ce)</strong>
        </div>
      </div>

      <div class="tit3d-tip-strip">
        <strong>🎯 Tip Skor A+ Amali KSSM <em class="bi-en-inline">KSSM Practical A+ Tips</em>:</strong>
        (1) <strong>Jubin putih</strong> diletakkan di bawah kelalang kon supaya perubahan warna merah jambu → tidak berwarna jelas diperhatikan.
        (2) Buret dibilas dengan sedikit <strong>HCl</strong> dan pipet dibilas dengan sedikit <strong>NaOH</strong> (bukan air suling) untuk mengelakkan pencairan larutan.
        (3) Semua bacaan buret direkod kepada <strong>2 tempat perpuluhan</strong> pada bahagian bawah meniskus sejajar aras mata.
        <span class="bi-en">(1) A <strong>white tile</strong> is placed beneath the conical flask so the pink → colourless colour change is clearly observed. (2) The burette is rinsed with a little <strong>HCl</strong> and the pipette with a little <strong>NaOH</strong> (not distilled water) to prevent dilution. (3) All burette readings are recorded to <strong>2 decimal places</strong> at the bottom of the meniscus at eye level.</span>
      </div>
    `;

    const u2Btn = summaryCard.querySelector("#t3RunU2Btn");
    if (u2Btn) u2Btn.addEventListener("click", () => startTrial("u2"));
    const u3Btn = summaryCard.querySelector("#t3RunU3Btn");
    if (u3Btn) u3Btn.addEventListener("click", () => startTrial("u3"));
    const rstBtn = summaryCard.querySelector("#t3ResetAllBtn");
    if (rstBtn) rstBtn.addEventListener("click", resetAllTrials);
  }

  // ==================== PAPAR UI PANEL KAWALAN MENGIKUT LANGKAH ====================
  function renderUI() {
    const meta = STEP_META[sim.step - 1];
    const tDef = TRIAL_DEFS.find((d) => d.key === sim.currentTrialKey);

    trialPill.textContent = tDef ? `${tDef.label} / ${tDef.labelEn}` : "Ulangan 1 / Trial 1";
    stepBadge.textContent = `Langkah ${sim.step} / 8 • Step ${sim.step} / 8`;
    stepKicker.textContent = `PROSEDUR KSSM • LANGKAH ${sim.step} / 8 • STEP ${sim.step} OF 8`;
    stepTitle.innerHTML = `${meta.title}<span class="bi-en">${meta.titleEn}</span>`;
    stepDesc.innerHTML = `${meta.desc}<span class="bi-en">${meta.descEn}</span>`;

    // Bar langkah 1..8
    stepperEl.innerHTML = STEP_META.map((s) => {
      const cls = s.num < sim.step ? "done" : s.num === sim.step ? "active" : "locked";
      return `
        <div class="tit3d-step-chip ${cls}" title="${s.title} / ${s.titleEn}">
          <span class="tit3d-snum">${s.num < sim.step ? "✓" : s.num}</span>
          <span class="tit3d-slabel">${s.short} <em class="bi-en-inline">${s.shortEn}</em></span>
        </div>
      `;
    }).join("");

    // Bina kawalan tindakan bagi langkah semasa
    let html = "";
    const busyDis = sim.busyAnim ? "disabled" : "";

    if (sim.step === 1) {
      if (!sim.buretteFilledRaw) {
        html = `
          <button type="button" id="t3FillBtn" class="btn btn-lime" ${busyDis}>
            <span>🧪 1A. Bilas &amp; Tuang HCl 0.1 mol dm⁻³ ke dalam Buret <em class="bi-en-inline">Rinse &amp; Pour 0.1 mol dm⁻³ HCl into Burette</em></span>
          </button>
          <small class="tit3d-micro-hint">💡 Anda juga boleh klik terus pada <strong>Bikar HCl</strong> atau <strong>Corong Turas</strong> di dalam paparan 3D.<span class="bi-en">You can also click directly on the <strong>HCl Beaker</strong> or <strong>Filter Funnel</strong> in the 3D view.</span></small>
        `;
      } else {
        html = `
          <div class="tit3d-substep-ok">✓ Buret telah diisi melepasi tanda 0.00 cm³ (ada gelembung udara di muncung jet).<span class="bi-en">Burette filled past the 0.00 cm³ mark (air bubble present at the jet tip).</span></div>
          <button type="button" id="t3PurgeBtn" class="btn btn-brand" ${busyDis}>
            <span>🫧 1B. Buka Pili Seketika — Buang Gelembung Udara &amp; Laras Paras <em class="bi-en-inline">Open Tap Briefly — Purge Air Bubble &amp; Adjust Level</em></span>
          </button>
          <small class="tit3d-micro-hint">💡 Klik <strong>Pili Buret</strong> di dalam 3D atau butang di atas untuk mengeluarkan gelembung udara dan corong turas.<span class="bi-en">Click the <strong>Burette Tap</strong> in 3D or the button above to expel the air bubble and remove the filter funnel.</span></small>
        `;
      }
    } else if (sim.step === 2) {
      html = `
        <div class="btn-row">
          <button type="button" id="t3GoMeniscusBtn" class="btn btn-brand btn-sm"><span>🔍 Zum Meniskus Buret (Aras Mata) <em class="bi-en-inline">Zoom Burette Meniscus (Eye Level)</em></span></button>
        </div>
        <div class="tit3d-reading-row">
          <input type="text" inputmode="decimal" id="t3ReadingInput" class="input-field tit3d-input" placeholder="cth / e.g.: 0.50" autocomplete="off" />
          <span class="tit3d-unit">cm³</span>
          <button type="button" id="t3ConfirmReadingBtn" class="btn btn-lime btn-sm"><span>✓ Sahkan Bacaan <em class="bi-en-inline">Confirm</em></span></button>
        </div>
        <small class="tit3d-micro-hint">📏 Wajib direkod kepada <strong>2 tempat perpuluhan</strong> (cth. <code>0.50</code>, <code>1.10</code>). Baca bahagian <strong>bawah lengkung meniskus</strong>.<span class="bi-en">Must be recorded to <strong>2 decimal places</strong> (e.g. <code>0.50</code>, <code>1.10</code>). Read the <strong>bottom of the meniscus</strong>.</span></small>
      `;
    } else if (sim.step === 3) {
      html = `
        <button type="button" id="t3PipetteBtn" class="btn btn-lime" ${busyDis}>
          <span>🧫 Pipet 25.0 cm³ Larutan NaOH ke dalam Kelalang Kon <em class="bi-en-inline">Pipette 25.0 cm³ NaOH Solution into Conical Flask</em></span>
        </button>
        <small class="tit3d-micro-hint">💡 Atau klik terus <strong>Pipet 25.0 cm³</strong> / <strong>Bikar NaOH</strong> di dalam paparan 3D.<span class="bi-en">Or click directly on the <strong>25.0 cm³ Pipette</strong> / <strong>NaOH Beaker</strong> in the 3D view.</span></small>
      `;
    } else if (sim.step === 4) {
      html = `
        <button type="button" id="t3IndicatorBtn" class="btn btn-pink" ${busyDis}>
          <span>💧 Tambah 2–3 Titis Penunjuk Fenolftalein <em class="bi-en-inline">Add 2–3 Drops of Phenolphthalein Indicator</em></span>
        </button>
        <small class="tit3d-micro-hint">💡 Atau klik terus <strong>Botol Penitis Fenolftalein</strong> di sebelah kanan meja 3D.<span class="bi-en">Or click directly on the <strong>Phenolphthalein Dropper Bottle</strong> on the right of the 3D bench.</span></small>
      `;
    } else if (sim.step === 5) {
      const pct = Math.min(100, Math.round((sim.titreAdded / ENDPOINT_VOLUME) * 100));
      html = `
        <div class="tit3d-progress-wrap">
          <div class="tit3d-progress-meta">
            <span>Anggaran kemajuan pentitratan <em class="bi-en-inline">Estimated titration progress</em></span>
            <strong id="t3LiveTitreLbl">${format2dp(sim.titreAdded)} cm³ ditambah / added</strong>
          </div>
          <div class="tit3d-progress-track"><div class="tit3d-progress-fill" id="t3LiveProgBar" style="width:${pct}%"></div></div>
        </div>
        <div class="btn-row">
          <button type="button" id="t3FastTapBtn" class="btn ${sim.tapOpenFast ? "btn-danger" : "btn-lime"}">
            ${sim.tapOpenFast ? "<span>⏹ Tutup Pili Buret <em class=\"bi-en-inline\">Close Tap</em></span>" : "<span>▶ Buka Pili Buret (Aliran Laju) <em class=\"bi-en-inline\">Open Burette Tap (Fast Flow)</em></span>"}
          </button>
          <button type="button" id="t3SwirlBtn" class="btn btn-brand"><span>🌀 Goncang Kelalang Kon <em class="bi-en-inline">Swirl Flask</em></span></button>
        </div>
        <label class="tit3d-chk-row">
          <input type="checkbox" id="t3AutoSwirlChk" ${sim.autoSwirl ? "checked" : ""} />
          <span>Goncang kelalang kon secara berterusan semasa pili terbuka <em class="bi-en-inline">Swirl conical flask continuously while tap is open</em></span>
        </label>
        <small class="tit3d-micro-hint">💡 Aliran laju akan berhenti secara automatik pada 23.00 cm³ (2.0 cm³ sebelum takat akhir) untuk mod titis perlahan.<span class="bi-en">Fast flow will stop automatically at 23.00 cm³ (2.0 cm³ before the end-point) for slow drop mode.</span></small>
      `;
    } else if (sim.step === 6) {
      const nearFinal = sim.titreAdded >= ENDPOINT_VOLUME - 0.50;
      html = `
        <div class="tit3d-drop-banner">
          ⚡ <strong>Mod Titis Perlahan Aktif! <em class="bi-en-inline">Slow Drop Mode Active!</em></strong> Perhatikan kelalang kon di atas jubin putih — tambah setitik demi setitik dan goncang.<span class="bi-en">Watch the conical flask on the white tile — add drop by drop and swirl.</span>
        </div>
        <div class="btn-row">
          <button type="button" id="t3OneDropBtn" class="btn btn-lime"><span>💧 +1 Titis HCl <em class="bi-en-inline">+1 Drop</em> (0.05 cm³)</span></button>
          ${!nearFinal ? `<button type="button" id="t3FiveDropBtn" class="btn btn-brand btn-sm"><span>💧💧 +5 Titis <em class="bi-en-inline">Drops</em> (0.25 cm³)</span></button>` : ""}
          <button type="button" id="t3SwirlBtn" class="btn btn-dark btn-sm"><span>🌀 Goncang <em class="bi-en-inline">Swirl</em></span></button>
        </div>
        <small class="tit3d-micro-hint">${
          nearFinal
            ? "🔥 <strong>Sangat hampir dengan takat akhir!</strong> Gunakan +1 Titis (0.05 cm³) sahaja supaya tidak terlebih titrat.<span class=\"bi-en\"><strong>Very close to the end-point!</strong> Use +1 Drop (0.05 cm³) only to avoid over-titration.</span>"
            : "💡 Klik <strong>Pili Buret</strong> di dalam 3D untuk +1 titis, atau klik <strong>Kelalang Kon</strong> untuk menggoncang.<span class=\"bi-en\">Click the <strong>Burette Tap</strong> in 3D for +1 drop, or click the <strong>Conical Flask</strong> to swirl.</span>"
        }</small>
      `;
    } else if (sim.step === 7) {
      html = `
        <div class="btn-row">
          <button type="button" id="t3GoMeniscusBtn" class="btn btn-brand btn-sm"><span>🔍 Zum Meniskus Buret (Aras Mata) <em class="bi-en-inline">Zoom Burette Meniscus (Eye Level)</em></span></button>
        </div>
        <div class="tit3d-reading-row">
          <input type="text" inputmode="decimal" id="t3ReadingInput" class="input-field tit3d-input" placeholder="cth / e.g.: 25.50" autocomplete="off" />
          <span class="tit3d-unit">cm³</span>
          <button type="button" id="t3ConfirmReadingBtn" class="btn btn-lime btn-sm"><span>✓ Rekod Bacaan Akhir <em class="bi-en-inline">Record Final</em></span></button>
        </div>
        <small class="tit3d-micro-hint">📏 Bacaan akhir mesti direkod kepada <strong>2 tempat perpuluhan</strong>. Isi padu asid = Bacaan akhir − Bacaan awal.<span class="bi-en">Final reading must be recorded to <strong>2 decimal places</strong>. Volume of acid = Final reading − Initial reading.</span></small>
      `;
    } else if (sim.step === 8) {
      const nextUnfinished = ["u1", "u2", "u3"].find((k) => sim.trials[k].volume === null);
      const nextDef = TRIAL_DEFS.find((d) => d.key === nextUnfinished);
      html = `
        <div class="tit3d-substep-ok">🎉 Ulangan ini telah lengkap dan direkodkan dalam Jadual Keputusan!<span class="bi-en">This trial is complete and recorded in the Results Table!</span></div>
        <div class="btn-row">
          ${nextDef ? `<button type="button" id="t3NextTrialBtn" class="btn btn-lime"><span>▶ Mulakan ${nextDef.label} <em class="bi-en-inline">Start ${nextDef.labelEn}</em></span></button>` : ""}
          <button type="button" id="t3ScrollSummaryBtn" class="btn btn-brand btn-sm"><span>📋 Lihat Rumusan &amp; Persamaan Kimia <em class="bi-en-inline">View Summary &amp; Equations</em></span></button>
          <button type="button" id="t3RestartBtn" class="btn btn-dark btn-sm"><span>🔄 Set Semula Semua <em class="bi-en-inline">Reset All</em></span></button>
        </div>
      `;
    }

    actionArea.innerHTML = html;

    // Pautkan peristiwa butang dinamik
    const fillBtn = actionArea.querySelector("#t3FillBtn");
    if (fillBtn) fillBtn.addEventListener("click", () => handleApparatusAction("fill_hcl"));

    const purgeBtn = actionArea.querySelector("#t3PurgeBtn");
    if (purgeBtn) purgeBtn.addEventListener("click", () => handleApparatusAction("tap_click"));

    const goMenBtn = actionArea.querySelector("#t3GoMeniscusBtn");
    if (goMenBtn) {
      goMenBtn.addEventListener("click", () => {
        setCameraPreset("meniscus");
        const inp = actionArea.querySelector("#t3ReadingInput");
        if (inp) setTimeout(() => inp.focus(), 180);
      });
    }

    const confirmBtn = actionArea.querySelector("#t3ConfirmReadingBtn");
    const readingInput = actionArea.querySelector("#t3ReadingInput");
    if (confirmBtn && readingInput) {
      const submit = () => validateAndSaveReading(readingInput.value, sim.step === 7);
      confirmBtn.addEventListener("click", submit);
      readingInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") submit();
      });
    }

    const pipBtn = actionArea.querySelector("#t3PipetteBtn");
    if (pipBtn) pipBtn.addEventListener("click", () => handleApparatusAction("pipette_naoh"));

    const indBtn = actionArea.querySelector("#t3IndicatorBtn");
    if (indBtn) indBtn.addEventListener("click", () => handleApparatusAction("add_indicator"));

    const fastBtn = actionArea.querySelector("#t3FastTapBtn");
    if (fastBtn) fastBtn.addEventListener("click", () => handleApparatusAction("tap_click"));

    const swirlBtn = actionArea.querySelector("#t3SwirlBtn");
    if (swirlBtn) swirlBtn.addEventListener("click", () => handleApparatusAction("swirl_flask"));

    const autoChk = actionArea.querySelector("#t3AutoSwirlChk");
    if (autoChk) {
      autoChk.addEventListener("change", () => {
        sim.autoSwirl = autoChk.checked;
      });
    }

    const oneDropBtn = actionArea.querySelector("#t3OneDropBtn");
    if (oneDropBtn) oneDropBtn.addEventListener("click", () => handleApparatusAction("tap_click"));

    const fiveDropBtn = actionArea.querySelector("#t3FiveDropBtn");
    if (fiveDropBtn) {
      fiveDropBtn.addEventListener("click", () => {
        if (sim.step !== 6 || sim.busyAnim) return;
        burette.setTapMode("drop");
        autoHand.pulse(burette.tapHitObject, 0.95);
        spawnDroplet("hcl");
        const remBeforeFinal = Math.max(0.05, Math.min(0.25, ENDPOINT_VOLUME - 0.50 - sim.titreAdded));
        addAcidVolume(Math.max(0.05, +remBeforeFinal.toFixed(2)), false);
        setTimeout(() => {
          if (sim.step === 6 || sim.step === 7) burette.setTapMode("closed");
        }, 300);
        renderUI();
      });
    }

    const nextTrialBtn = actionArea.querySelector("#t3NextTrialBtn");
    if (nextTrialBtn) {
      nextTrialBtn.addEventListener("click", () => {
        const nextUnfinished = ["u1", "u2", "u3"].find((k) => sim.trials[k].volume === null);
        if (nextUnfinished) startTrial(nextUnfinished);
      });
    }

    const scrollSumBtn = actionArea.querySelector("#t3ScrollSummaryBtn");
    if (scrollSumBtn) {
      scrollSumBtn.addEventListener("click", () => {
        sim.showSummaryModal = true;
        renderSummaryCard();
        summaryCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    const restartBtn = actionArea.querySelector("#t3RestartBtn");
    if (restartBtn) restartBtn.addEventListener("click", resetAllTrials);

    updateLiveReadouts();
    updateApparatusHighlights();
    renderSummaryCard();
  }

  // ==================== RAYCASTING (KLIK & HOVER 3D) ====================
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = { x: 0, y: 0 };

  function pickInteractable(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const targets = interactables.map((it) => it.root).filter((r) => r.visible);
    const hits = raycaster.intersectObjects(targets, true);
    if (!hits.length) return null;

    let obj = hits[0].object;
    while (obj) {
      const found = interactables.find((it) => it.root === obj);
      if (found) return found;
      obj = obj.parent;
    }
    return null;
  }

  function onPointerDown(e) {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  }

  function onPointerUp(e) {
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    if (Math.hypot(dx, dy) > 6) return; // Pengguna menyeret OrbitControls, bukan klik
    const picked = pickInteractable(e.clientX, e.clientY);
    if (picked) {
      handleApparatusAction(picked.action);
    }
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

  function onPointerLeave() {
    hoverTip.classList.add("hidden");
  }

  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("pointerleave", onPointerLeave);

  // ==================== RESIZE OBSERVER RESPONSIF ====================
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
  let fastDropTimer = 0;
  let disposed = false;

  function animate(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);

    const dt = Math.min(0.25, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    // 1. Animasi kamera pratetap yang lancar
    if (sim.camTransition) {
      const tr = sim.camTransition;
      tr.t = Math.min(1, tr.t + dt / tr.dur);
      const ease = 1 - Math.pow(1 - tr.t, 3);
      camera.position.lerpVectors(tr.fromPos, tr.toPos, ease);
      controls.target.lerpVectors(tr.fromTarget, tr.toTarget, ease);
      camera.fov = THREE.MathUtils.lerp(tr.fromFov, tr.toFov, ease);
      camera.updateProjectionMatrix();
      if (tr.t >= 1) sim.camTransition = null;
    } else if (sim.camPreset === "meniscus" && sim.buretteFilledRaw) {
      // Kekalkan kamera selari dengan ketinggian meniskus semasa jika ia bergerak
      const my = burette.getYForReading(sim.currentBuretteReading);
      controls.target.y += (my - controls.target.y) * Math.min(1, dt * 8);
      camera.position.y += (my - camera.position.y) * Math.min(1, dt * 8);
    }

    // 2. Animasi prosedural (isi buret, buang gelembung, pipet, penitis)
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

    // 3. Aliran laju Langkah 5
    if (sim.step === 5 && sim.tapOpenFast && !sim.busyAnim) {
      const flowRate = 3.8; // cm³/s
      addAcidVolume(flowRate * dt, true);
      fastDropTimer += dt;
      if (fastDropTimer >= 0.085) {
        fastDropTimer = 0;
        spawnDroplet("hcl");
      }
      if (sim.autoSwirl) {
        sim.swirlEnergy = Math.max(sim.swirlEnergy, 0.72);
      }
      // Kemas kini bar kemajuan secara langsung tanpa merender semula seluruh DOM
      const lbl = actionArea.querySelector("#t3LiveTitreLbl");
      const bar = actionArea.querySelector("#t3LiveProgBar");
      if (lbl) lbl.textContent = `${format2dp(sim.titreAdded)} cm³ ditambah / added`;
      if (bar) bar.style.width = `${Math.min(100, Math.round((sim.titreAdded / ENDPOINT_VOLUME) * 100))}%`;
    }

    // 4. Fizik titisan jatuh dari muncung buret / penitis ke permukaan cecair kelalang kon
    const surfaceWorldY = whiteTile.topY + flask.getSurfaceLocalY();
    for (const d of droplets) {
      if (!d.active) continue;
      d.vy -= 9.5 * dt;
      d.y += d.vy * dt;
      d.mesh.position.y = d.y;
      if (d.y <= surfaceWorldY) {
        d.active = false;
        d.mesh.visible = false;
      }
    }

    // 5. Goncangan kelalang kon & pemulihan kesan pudar setempat
    if (sim.swirlEnergy > 0.005) {
      sim.swirlPhase += dt * 11.5;
      flask.setSwirlMotion(sim.swirlPhase, sim.swirlEnergy);
      sim.swirlEnergy = Math.max(0, sim.swirlEnergy - dt * 0.65);
    } else {
      flask.setSwirlMotion(0, 0);
    }

    if (sim.fadeIntensity > 0.001) {
      // Semakin hampir takat akhir, tompok pudar kekal sedikit lebih lama sebelum kembali merah jambu!
      const proximity = Math.min(1, sim.titreAdded / ENDPOINT_VOLUME);
      const baseDecay = 1.65 - proximity * 0.95;
      const swirlBoost = sim.swirlEnergy > 0.15 ? 2.4 : 0.45;
      sim.fadeIntensity = Math.max(0, sim.fadeIntensity - dt * baseDecay * swirlBoost);
    }
    flask.setFadeIntensity(sim.endpointReached ? 0 : sim.fadeIntensity);

    // 6. Peralihan warna larutan lancar menggunakan THREE.Color.lerp
    sim.currentColor.lerp(sim.targetColor, Math.min(1, dt * 4.8));
    sim.currentOpacity += (sim.targetOpacity - sim.currentOpacity) * Math.min(1, dt * 4.8);
    flask.setLiquidAppearance(sim.currentColor, sim.currentOpacity);

    // 7. Putaran pemegang pili buret & tangan makmal 3D
    burette.updateTapAnimation(dt);
    autoHand.update(dt);

    controls.update();
    renderer.render(scene, camera);
  }

  // ==================== PEMULAAN AWAL ====================
  updateResultsTable();
  renderUI();
  setCameraPreset("overview", true);
  rafId = requestAnimationFrame(animate);

  // ==================== PEMBERSIHAN MEMORI WEBGL (UNMOUNT) ====================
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

  global.KIMIA_TITRATION_3D = { mountTitrationLab3D };
})(window);
