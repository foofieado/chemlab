/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Interaktif Eksperimen Wajib T5 Bab 1
   Elektrolisis Sebatian Ion (Leburan PbBr₂ & Larutan Akueus CuSO₄ / H₂SO₄)
   Kimia Tingkatan 5 KSSM — Bab 1: Keseimbangan Redoks (SP 9.4.2 & 9.4.3)
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const OrbitControls = THREE && THREE.OrbitControls;
  const APP = global.KIMIA_APPARATUS_3D;

  if (!THREE || !OrbitControls || !APP) {
    console.error("ElectrolysisLab3D: Three.js / OrbitControls / ApparatusLibrary belum dimuatkan.");
    return;
  }

  const {
    createStudioEnvironment,
    createLabBench,
    createTripodAndGauze,
    createBunsenBurner,
    createCrucibleAndTriangle,
    createElectrolyticVessel,
    createCarbonElectrode,
    createAmmeter,
    createBatteryAndSwitch,
    createWireTube,
    createInvertedTestTube,
    createWoodenSplint,
    createAutoLabHand,
    createLabelSign,
    disposeObject3D
  } = APP;

  const MODES = {
    molten_pbbr2: {
      id: "molten_pbbr2",
      part: "A",
      badge: "Bahagian A • Leburan PbBr₂ / Part A • Molten PbBr₂",
      badgeHtml: 'Bahagian A • Leburan PbBr₂ <em class="bi-en-inline">Part A • Molten PbBr₂</em>',
      title: "Elektrolisis Leburan Plumbum(II) Bromida (PbBr₂) / Electrolysis of Molten Lead(II) Bromide (PbBr₂)",
      titleHtml: 'Elektrolisis Leburan Plumbum(II) Bromida (PbBr₂)<span class="bi-en">Electrolysis of Molten Lead(II) Bromide (PbBr₂)</span>',
      needsHeat: true,
      amps: 1.35,
      ions: 'Pb²⁺ dan Br⁻ sahaja (tiada air) <em class="bi-en-inline">Pb²⁺ and Br⁻ only (no water)</em>',
      anodeIon: 'Ion bromida, Br⁻<span class="bi-en">Bromide ion, Br⁻</span>',
      anodeWhy: 'Satu-satunya anion yang hadir dalam leburan PbBr₂.<span class="bi-en">The only anion present in molten PbBr₂.</span>',
      anodeObs: 'Gelembung gas perang kemerahan berbau sengit dibebaskan.<span class="bi-en">Reddish-brown gas bubbles with a pungent smell are released.</span>',
      anodeProd: 'Gas bromin, Br₂<span class="bi-en">Bromine gas, Br₂</span>',
      anodeHalf: "2Br⁻(ce/l) → Br₂(g) + 2e⁻",
      cathodeIon: 'Ion plumbum(II), Pb²⁺<span class="bi-en">Lead(II) ion, Pb²⁺</span>',
      cathodeWhy: 'Satu-satunya kation yang hadir dalam leburan PbBr₂.<span class="bi-en">The only cation present in molten PbBr₂.</span>',
      cathodeObs: 'Pepejal / globul kelabu berkilat terbentuk di katod.<span class="bi-en">Shiny grey solid / globules formed at the cathode.</span>',
      cathodeProd: 'Logam plumbum, Pb<span class="bi-en">Lead metal, Pb</span>',
      cathodeHalf: "Pb²⁺(ce/l) + 2e⁻ → Pb(p/s)",
      overallEq: "Pb²⁺(ce/l) + 2Br⁻(ce/l) → Pb(p/s) + Br₂(g)",
      spmTip: 'Jalankan dalam kebuk wasap kerana wap bromin (Br₂) beracun. Pepejal PbBr₂ tidak mengkonduksikan elektrik kerana ion-ion terikat kuat dalam kekisi hablur; apabila dileburkan, ion Pb²⁺ dan Br⁻ bebas bergerak.<span class="bi-en">Carry out in a fume chamber because bromine vapour (Br₂) is poisonous. Solid PbBr₂ does not conduct electricity because ions are held firmly in a crystal lattice; when molten, Pb²⁺ and Br⁻ ions are free to move.</span>'
    },
    aq_cuso4: {
      id: "aq_cuso4",
      part: "B",
      badge: "Bahagian B • Larutan CuSO₄ 0.1 M / Part B • 0.1 M CuSO₄ Solution",
      badgeHtml: 'Bahagian B • Larutan CuSO₄ 0.1 M <em class="bi-en-inline">Part B • 0.1 M CuSO₄ Solution</em>',
      title: "Elektrolisis Larutan Akueus Kuprum(II) Sulfat (CuSO₄) / Electrolysis of Aqueous Copper(II) Sulphate (CuSO₄) Solution",
      titleHtml: 'Elektrolisis Larutan Akueus Kuprum(II) Sulfat (CuSO₄)<span class="bi-en">Electrolysis of Aqueous Copper(II) Sulphate (CuSO₄) Solution</span>',
      needsHeat: false,
      amps: 0.95,
      ions: 'Cu²⁺, SO₄²⁻, H⁺ dan OH⁻ <em class="bi-en-inline">Cu²⁺, SO₄²⁻, H⁺ and OH⁻</em>',
      anodeIon: 'Ion hidroksida, OH⁻<span class="bi-en">Hydroxide ion, OH⁻</span>',
      anodeWhy: 'Nilai E° bagi OH⁻ (+0.40 V) lebih negatif daripada SO₄²⁻ (+2.01 V) — lebih mudah dioksidakan.<span class="bi-en">The E° value of OH⁻ (+0.40 V) is more negative than SO₄²⁻ (+2.01 V) — more easily oxidised.</span>',
      anodeObs: 'Gelembung gas tidak berwarna dibebaskan; menyalakan semula kayu uji berbara.<span class="bi-en">Colourless gas bubbles are released; relights a glowing wooden splinter.</span>',
      anodeProd: 'Gas oksigen, O₂<span class="bi-en">Oxygen gas, O₂</span>',
      anodeHalf: "4OH⁻(ak/aq) → O₂(g) + 2H₂O(ce/l) + 4e⁻",
      cathodeIon: 'Ion kuprum(II), Cu²⁺<span class="bi-en">Copper(II) ion, Cu²⁺</span>',
      cathodeWhy: 'Nilai E° bagi Cu²⁺ (+0.34 V) lebih positif daripada H⁺ (0.00 V) — lebih mudah diturunkan.<span class="bi-en">The E° value of Cu²⁺ (+0.34 V) is more positive than H⁺ (0.00 V) — more easily reduced.</span>',
      cathodeObs: 'Enapan pepejal perang terbentuk pada katod; keamatan warna biru larutan CuSO₄ semakin pudar.<span class="bi-en">Brown solid deposit forms on the cathode; the blue colour intensity of CuSO₄ solution fades.</span>',
      cathodeProd: 'Logam kuprum, Cu<span class="bi-en">Copper metal, Cu</span>',
      cathodeHalf: "Cu²⁺(ak/aq) + 2e⁻ → Cu(p/s)",
      overallEq: "2Cu²⁺(ak/aq) + 4OH⁻(ak/aq) → 2Cu(p/s) + O₂(g) + 2H₂O(ce/l)",
      spmTip: 'Warna biru larutan CuSO₄ semakin pudar kerana kepekatan ion Cu²⁺ berkurang apabila ion Cu²⁺ dinyahcas menjadi atom kuprum di katod.<span class="bi-en">The blue colour of CuSO₄ solution fades because the concentration of Cu²⁺ ions decreases as Cu²⁺ ions are discharged into copper atoms at the cathode.</span>'
    },
    aq_h2so4: {
      id: "aq_h2so4",
      part: "B",
      badge: "Bahagian B • H₂SO₄ Cair 0.1 M / Part B • Dilute 0.1 M H₂SO₄",
      badgeHtml: 'Bahagian B • H₂SO₄ Cair 0.1 M <em class="bi-en-inline">Part B • Dilute 0.1 M H₂SO₄</em>',
      title: "Elektrolisis Larutan Asid Sulfurik Cair (H₂SO₄) / Electrolysis of Dilute Sulphuric Acid (H₂SO₄) Solution",
      titleHtml: 'Elektrolisis Larutan Asid Sulfurik Cair (H₂SO₄)<span class="bi-en">Electrolysis of Dilute Sulphuric Acid (H₂SO₄) Solution</span>',
      needsHeat: false,
      amps: 1.15,
      ions: 'H⁺, SO₄²⁻ dan OH⁻ <em class="bi-en-inline">H⁺, SO₄²⁻ and OH⁻</em>',
      anodeIon: 'Ion hidroksida, OH⁻<span class="bi-en">Hydroxide ion, OH⁻</span>',
      anodeWhy: 'Nilai E° bagi OH⁻ (+0.40 V) lebih negatif berbanding SO₄²⁻ (+2.01 V).<span class="bi-en">The E° value of OH⁻ (+0.40 V) is more negative compared to SO₄²⁻ (+2.01 V).</span>',
      anodeObs: 'Gelembung gas tidak berwarna (1 bahagian isi padu); menyalakan semula kayu uji berbara.<span class="bi-en">Colourless gas bubbles (1 part volume); relights a glowing wooden splinter.</span>',
      anodeProd: 'Gas oksigen, O₂ (Isi padu 1)<span class="bi-en">Oxygen gas, O₂ (1 volume)</span>',
      anodeHalf: "4OH⁻(ak/aq) → O₂(g) + 2H₂O(ce/l) + 4e⁻",
      cathodeIon: 'Ion hidrogen, H⁺<span class="bi-en">Hydrogen ion, H⁺</span>',
      cathodeWhy: 'Satu-satunya kation yang hadir dalam larutan asid sulfurik cair.<span class="bi-en">The only cation present in dilute sulphuric acid solution.</span>',
      cathodeObs: 'Gelembung gas tidak berwarna (2 bahagian isi padu); menghasilkan bunyi \'pop\' dengan kayu uji menyala.<span class="bi-en">Colourless gas bubbles (2 parts volume); produces a \'pop\' sound with a burning wooden splinter.</span>',
      cathodeProd: 'Gas hidrogen, H₂ (Isi padu 2)<span class="bi-en">Hydrogen gas, H₂ (2 volumes)</span>',
      cathodeHalf: "2H⁺(ak/aq) + 2e⁻ → H₂(g)",
      overallEq: '2H₂O(ce/l) → 2H₂(g) + O₂(g)  (Nisbah / Ratio Anod O₂ : Katod H₂ = 1 : 2)',
      spmTip: 'Untuk setiap 4 mol elektron yang mengalir, 1 mol gas O₂ dibebaskan di anod manakala 2 mol gas H₂ dibebaskan di katod — menghasilkan nisbah isi padu gas tepat 1 : 2!<span class="bi-en">For every 4 moles of electrons flowing, 1 mole of O₂ gas is released at the anode while 2 moles of H₂ gas are released at the cathode — producing an exact gas volume ratio of 1 : 2!</span>'
    }
  };

  const STEP_META = [
    { num: 1, short: 'Susun Radas <em class="bi-en-inline">Setup</em>', title: "Langkah 1: Susunan Radas, Elektrod Karbon & Litar Elektrik / Step 1: Apparatus Setup, Carbon Electrodes & Circuit", titleHtml: 'Langkah 1: Susunan Radas, Elektrod Karbon &amp; Litar Elektrik<span class="bi-en">Step 1: Apparatus Setup, Carbon Electrodes &amp; Electric Circuit</span>' },
    { num: 2, short: 'Pemanasan <em class="bi-en-inline">Heating</em>', title: "Langkah 2: Pemanasan Leburan PbBr₂ (Bahagian A Sahaja) / Step 2: Heating Molten PbBr₂ (Part A Only)", titleHtml: 'Langkah 2: Pemanasan Leburan PbBr₂ (Bahagian A Sahaja)<span class="bi-en">Step 2: Heating Molten PbBr₂ (Part A Only)</span>' },
    { num: 3, short: 'Hidupkan Suis <em class="bi-en-inline">Switch On</em>', title: "Langkah 3: Hidupkan Suis & Perhatikan Perubahan di Anod & Katod / Step 3: Switch On & Observe Changes at Anode & Cathode", titleHtml: 'Langkah 3: Hidupkan Suis &amp; Perhatikan Perubahan di Anod &amp; Katod<span class="bi-en">Step 3: Turn On Switch &amp; Observe Changes at Anode &amp; Cathode</span>' },
    { num: 4, short: 'Ujian Gas <em class="bi-en-inline">Gas Test</em>', title: "Langkah 4: Ujian Pengesahan Gas & Pemerhatian Hasil Elektrod / Step 4: Gas Confirmatory Test & Electrode Observations", titleHtml: 'Langkah 4: Ujian Pengesahan Gas &amp; Pemerhatian Hasil Elektrod<span class="bi-en">Step 4: Gas Confirmatory Test &amp; Electrode Product Observations</span>' },
    { num: 5, short: 'Jadual &amp; Persamaan <em class="bi-en-inline">Table</em>', title: "Langkah 5: Jadual Pemerhatian, Persamaan Setengah & Ion KSSM / Step 5: Observation Table, Half & Ionic Equations", titleHtml: 'Langkah 5: Jadual Pemerhatian, Persamaan Setengah &amp; Ion KSSM<span class="bi-en">Step 5: Observation Table, Half Equations &amp; KSSM Ionic Equations</span>' }
  ];

  // Sintesis bunyi 'pop' halus menggunakan Web Audio API bagi ujian gas hidrogen H₂
  function playPopSound() {
    try {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.17);
      setTimeout(() => { try { ctx.close(); } catch (_) {} }, 300);
    } catch (_) {}
  }

  function mountElectrolysisLab3D(container, initialMode = "molten_pbbr2") {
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
            <strong>⚠️ WebGL Tidak Disokong pada Pelayar Ini<span class="bi-en">WebGL Not Supported on This Browser</span></strong>
            <p>Sila aktifkan pecutan perkakasan (Hardware Acceleration) atau gunakan pelayar moden untuk menjalankan Simulasi Makmal 3D.<span class="bi-en">Please enable Hardware Acceleration or use a modern browser to run the 3D Lab Simulation.</span></p>
          </div>
        </div>
      `;
      return () => {};
    }

    // ==================== BINA HTML / HUD ====================
    container.innerHTML = `
      <div class="sim-dark-stage tit3d-shell stack-md">
        <!-- Penukar Mod Bahagian A & Bahagian B -->
        <div class="e3-mode-bar" role="tablist" aria-label="Pilih Mod Elektrolisis">
          <button type="button" class="btn btn-sm e3-mode-btn" data-mode="molten_pbbr2" id="e3ModePbBr2">
            🔥 Bahagian A: Leburan PbBr₂ <em class="bi-en-inline">Part A: Molten PbBr₂</em>
          </button>
          <button type="button" class="btn btn-sm e3-mode-btn" data-mode="aq_cuso4" id="e3ModeCuSO4">
            💧 Bahagian B1: Larutan CuSO₄ 0.1 M <em class="bi-en-inline">Part B1: CuSO₄ Solution</em>
          </button>
          <button type="button" class="btn btn-sm e3-mode-btn" data-mode="aq_h2so4" id="e3ModeH2SO4">
            🫧 Bahagian B2: H₂SO₄ Cair 0.1 M (1:2) <em class="bi-en-inline">Part B2: Dilute H₂SO₄</em>
          </button>
        </div>

        <!-- Bar Atas Tajuk & Kamera -->
        <div class="tit3d-topbar">
          <div class="tit3d-title-wrap">
            <div class="tit3d-badges">
              <span class="hero-pill pill-lime">EKSPERIMEN WAJIB T5 BAB 1 • 3D <em class="bi-en-inline">COMPULSORY EXP. F5 CH.1</em></span>
              <span class="hero-pill pill-white" id="e3ModePill">Bahagian A • Leburan PbBr₂</span>
              <span class="hero-pill pill-pink" id="e3StepBadge">Langkah 1 / 5</span>
            </div>
            <h4 class="tit3d-heading" id="e3MainTitle">Elektrolisis Leburan Plumbum(II) Bromida (PbBr₂)<span class="bi-en">Electrolysis of Molten Lead(II) Bromide (PbBr₂)</span></h4>
          </div>

          <div class="tit3d-cam-bar" role="group" aria-label="Pratetap Kamera 3D">
            <button type="button" class="btn btn-sm btn-brand e3-cam-btn active" data-cam="overview" id="e3CamOverview">
              🖥️ Pandangan Meja <em class="bi-en-inline">Bench View</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark e3-cam-btn" data-cam="electrodes" id="e3CamElectrodes">
              ⚡ Zum Anod &amp; Katod <em class="bi-en-inline">Zoom Electrodes</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark e3-cam-btn" data-cam="ammeter" id="e3CamAmmeter">
              📟 Zum Ammeter <em class="bi-en-inline">Zoom Ammeter</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark e3-cam-btn" data-cam="gastest" id="e3CamGas">
              🔥 Ujian Gas <em class="bi-en-inline">Gas Test</em>
            </button>
          </div>
        </div>

        <!-- Bar 5 Langkah KSSM -->
        <div class="tit3d-stepper e3-stepper-5" id="e3Stepper" aria-label="Prosedur 5 Langkah Elektrolisis"></div>

        <!-- Susun Atur Utama -->
        <div class="tit3d-layout">
          <!-- KIRI: Kanvas WebGL 3D -->
          <div class="tit3d-viewport-col stack-sm">
            <div class="tit3d-viewport-wrap" id="e3ViewportWrap">
              <div class="tit3d-canvas-host" id="e3CanvasHost"></div>

              <!-- Lencana Bunyi POP / Menyala Semula -->
              <div class="e3-fx-badge hidden" id="e3FxBadge"></div>

              <!-- Tooltip Hover Radas -->
              <div class="tit3d-hover-tip hidden" id="e3HoverTip"></div>

              <div class="tit3d-orbit-hint">
                <span>🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik terus radas 3D atau guna butang kawalan<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Click 3D apparatus directly or use control buttons</span></span>
              </div>
            </div>

            <!-- Readouts Langsung -->
            <div class="readout-row three tit3d-readouts">
              <div class="readout-card">
                <span>BACAAN AMMETER <em class="bi-en-inline">AMMETER READING</em></span>
                <strong id="e3AmpReadout" style="color:#94a3b8;">0.00 A</strong>
              </div>
              <div class="readout-card">
                <span>KEADAAN ELEKTROLIT <em class="bi-en-inline">ELECTROLYTE STATE</em></span>
                <strong id="e3StateReadout" style="color:#f8fafc;">Pepejal PbBr₂ / Solid PbBr₂</strong>
              </div>
              <div class="readout-card">
                <span>SUIS LITAR <em class="bi-en-inline">CIRCUIT SWITCH</em></span>
                <strong id="e3SwitchReadout" style="color:#94a3b8;">Terbuka / Open (OFF)</strong>
              </div>
            </div>
          </div>

          <!-- KANAN: Arahan & Kawalan Prosedur -->
          <div class="tit3d-control-col stack-sm">
            <div class="tit3d-alert hidden" id="e3AlertBox" role="alert"></div>

            <div class="sim-subpanel tit3d-step-card stack-sm">
              <div class="tit3d-step-head">
                <span class="micro-label" style="color:#38bdf8;" id="e3StepKicker">PROSEDUR KSSM • LANGKAH 1</span>
                <h5 id="e3StepTitle" class="tit3d-step-title"></h5>
              </div>
              <p id="e3StepDesc" class="tit3d-step-desc"></p>
              <div id="e3ActionArea" class="stack-sm"></div>
            </div>

            <!-- Panel Status Pemerhatian Langsung Anod vs Katod -->
            <div class="sim-subpanel stack-sm">
              <span class="micro-label" style="color:#6ee7b7;">PEMERHATIAN LANGSUNG ELEKTROD <em class="bi-en-inline">LIVE ELECTRODE OBSERVATIONS</em></span>
              <div class="grid-2">
                <div class="e3-elec-card anode">
                  <strong>🔴 Anod (+) — Pengoksidaan <em class="bi-en-inline">Anode (+) — Oxidation</em></strong>
                  <p id="e3AnodeLiveObs">Belum disambungkan.<span class="bi-en">Not yet connected.</span></p>
                </div>
                <div class="e3-elec-card cathode">
                  <strong>🔵 Katod (−) — Penurunan <em class="bi-en-inline">Cathode (−) — Reduction</em></strong>
                  <p id="e3CathodeLiveObs">Belum disambungkan.<span class="bi-en">Not yet connected.</span></p>
                </div>
              </div>
              <div id="e3RatioBar" class="tit3d-avg-bar hidden">
                Nisbah Isi Padu Gas Terkumpul (Anod O₂ : Katod H₂) <em class="bi-en-inline">Collected Gas Volume Ratio</em> = <strong style="color:#34d399;" id="e3RatioVal">0 : 0</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- Langkah 5: Jadual Pemerhatian & Persamaan Setengah (dibuka selepas Langkah 4) -->
        <div class="sim-subpanel tit3d-summary-card hidden" id="e3SummaryCard"></div>
      </div>
    `;

    // ==================== RUJUKAN DOM ====================
    const canvasHost = container.querySelector("#e3CanvasHost");
    const viewportWrap = container.querySelector("#e3ViewportWrap");
    const fxBadge = container.querySelector("#e3FxBadge");
    const hoverTip = container.querySelector("#e3HoverTip");
    const stepperEl = container.querySelector("#e3Stepper");
    const alertBox = container.querySelector("#e3AlertBox");
    const modePill = container.querySelector("#e3ModePill");
    const mainTitle = container.querySelector("#e3MainTitle");
    const stepBadge = container.querySelector("#e3StepBadge");
    const stepKicker = container.querySelector("#e3StepKicker");
    const stepTitle = container.querySelector("#e3StepTitle");
    const stepDesc = container.querySelector("#e3StepDesc");
    const actionArea = container.querySelector("#e3ActionArea");
    const ampReadout = container.querySelector("#e3AmpReadout");
    const stateReadout = container.querySelector("#e3StateReadout");
    const switchReadout = container.querySelector("#e3SwitchReadout");
    const anodeLiveObs = container.querySelector("#e3AnodeLiveObs");
    const cathodeLiveObs = container.querySelector("#e3CathodeLiveObs");
    const ratioBar = container.querySelector("#e3RatioBar");
    const ratioVal = container.querySelector("#e3RatioVal");
    const summaryCard = container.querySelector("#e3SummaryCard");
    const modeButtons = Array.from(container.querySelectorAll(".e3-mode-btn"));
    const camButtons = Array.from(container.querySelectorAll(".e3-cam-btn"));

    // ==================== ENJIN THREE.JS ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);
    scene.fog = new THREE.Fog(0x0b1324, 16, 34);

    const initW = Math.max(300, canvasHost.clientWidth || 640);
    const initH = Math.max(300, canvasHost.clientHeight || 460);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 60);
    camera.position.set(0.1, 4.4, 9.6);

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
    controls.minDistance = 1.4;
    controls.maxDistance = 16;
    controls.target.set(0, 1.8, 0);
    controls.update();

    // ==================== BINA SEMUA RADAS 3D ====================
    scene.add(createLabBench());

    // Pusat sel / mangkuk pijar di kiri-tengah (x = -1.25, z = 0.0)
    const CELL_X = -1.25;
    const CELL_Z = 0.0;

    // --- Kumpulan Bahagian A: Tungku Kaki Tiga + Segi Tiga Tanah Liat + Mangkuk Pijar + Penunu Bunsen ---
    const moltenGroup = new THREE.Group();
    const tripod = createTripodAndGauze();
    tripod.setGauzeVisible(false); // Guna segi tiga tanah liat untuk mangkuk pijar!
    tripod.group.position.set(CELL_X, 0, CELL_Z);
    moltenGroup.add(tripod.group);

    const bunsen = createBunsenBurner();
    bunsen.group.position.set(CELL_X, 0, CELL_Z);
    moltenGroup.add(bunsen.group);

    const crucible = createCrucibleAndTriangle();
    crucible.group.position.set(CELL_X, tripod.ringY + 0.02, CELL_Z);
    moltenGroup.add(crucible.group);
    scene.add(moltenGroup);

    // --- Kumpulan Bahagian B: Sel Elektrolitik Kaca + 2 Tabung Uji Terbalik ---
    const aqueousGroup = new THREE.Group();
    const vessel = createElectrolyticVessel();
    vessel.group.position.set(CELL_X, 0, CELL_Z);
    aqueousGroup.add(vessel.group);

    const anodeTube = createInvertedTestTube("Anod / Anode");
    anodeTube.group.position.set(CELL_X - 0.36, 0.62, CELL_Z);
    aqueousGroup.add(anodeTube.group);

    const cathodeTube = createInvertedTestTube("Katod / Cathode");
    cathodeTube.group.position.set(CELL_X + 0.36, 0.62, CELL_Z);
    aqueousGroup.add(cathodeTube.group);
    scene.add(aqueousGroup);

    // --- Elektrod Karbon (diguna semula untuk Bahagian A & B; kedudukan Y dilaraskan ikut mod) ---
    const anodeRod = createCarbonElectrode("anode");
    const cathodeRod = createCarbonElectrode("cathode");
    scene.add(anodeRod.group);
    scene.add(cathodeRod.group);

    // --- Litar Elektrik di sebelah kanan: Ammeter + Pek Bateri 6V + Suis Pisau ---
    const AMM_POS = new THREE.Vector3(1.55, 0, -0.35);
    const ammeter = createAmmeter();
    ammeter.group.position.copy(AMM_POS);
    ammeter.group.rotation.y = -0.25;
    scene.add(ammeter.group);

    const BAT_POS = new THREE.Vector3(2.95, 0, 0.72);
    const batSwitch = createBatteryAndSwitch();
    batSwitch.group.position.copy(BAT_POS);
    batSwitch.group.rotation.y = -0.35;
    scene.add(batSwitch.group);

    // Kumpulan wayar penyambung (dibina semula kemas apabila mod berubah / dilupus dengan bersih)
    const wiresGroup = new THREE.Group();
    scene.add(wiresGroup);

    function rebuildWires(visible) {
      disposeObject3D(wiresGroup);
      while (wiresGroup.children.length) wiresGroup.remove(wiresGroup.children[0]);
      if (!visible) return;

      const aTop = anodeRod.wireAttachLocal.clone().applyMatrix4(anodeRod.group.matrixWorld);
      const cTop = cathodeRod.wireAttachLocal.clone().applyMatrix4(cathodeRod.group.matrixWorld);
      const ammPos = ammeter.posTermLocal.clone().applyMatrix4(ammeter.group.matrixWorld);
      const ammNeg = ammeter.negTermLocal.clone().applyMatrix4(ammeter.group.matrixWorld);
      const bPos = batSwitch.batPosLocal.clone().applyMatrix4(batSwitch.group.matrixWorld);
      const bNeg = batSwitch.batNegLocal.clone().applyMatrix4(batSwitch.group.matrixWorld);
      const swL = batSwitch.swLeftLocal.clone().applyMatrix4(batSwitch.group.matrixWorld);
      const swR = batSwitch.swRightLocal.clone().applyMatrix4(batSwitch.group.matrixWorld);

      // 1. Wayar Merah: Anod (+) -> Ammeter (+)
      wiresGroup.add(createWireTube([
        aTop,
        new THREE.Vector3(aTop.x - 0.15, aTop.y + 0.35, aTop.z),
        new THREE.Vector3((aTop.x + ammPos.x) * 0.5, Math.max(aTop.y, 1.4) + 0.35, -0.45),
        new THREE.Vector3(ammPos.x - 0.1, ammPos.y + 0.25, ammPos.z + 0.25),
        ammPos
      ], 0xdc2626));

      // 2. Wayar Merah: Ammeter (-) -> Bateri (+)
      wiresGroup.add(createWireTube([
        ammNeg,
        new THREE.Vector3(ammNeg.x + 0.25, 0.25, ammNeg.z + 0.2),
        new THREE.Vector3(bPos.x + 0.1, 0.35, bPos.z - 0.25),
        bPos
      ], 0xdc2626));

      // 3. Wayar Hitam/Biru: Bateri (-) -> Suis Kanan
      wiresGroup.add(createWireTube([
        bNeg,
        new THREE.Vector3(bNeg.x - 0.1, 0.32, (bNeg.z + swR.z) * 0.5),
        swR
      ], 0x2563eb));

      // 4. Wayar Hitam/Biru: Suis Kiri -> Katod (-)
      wiresGroup.add(createWireTube([
        swL,
        new THREE.Vector3((swL.x + cTop.x) * 0.5, 0.25, 1.25),
        new THREE.Vector3(cTop.x + 0.35, cTop.y + 0.15, 0.55),
        cTop
      ], 0x2563eb));
    }

    // --- Kayu Uji Interaktif (tersembunyi sehingga Langkah 4 Ujian Gas; sudah bertangan 3D terbina) ---
    const splint = createWoodenSplint();
    const SPLINT_REST = new THREE.Vector3(0.4, 2.55, 0.45);
    splint.group.position.copy(SPLINT_REST);
    splint.group.visible = false;
    scene.add(splint.group);

    // ==================== PAPAN LABEL 3D BERKONTRAS TINGGI ====================
    const signCell = createLabelSign("Mangkuk Pijar PbBr₂ / Crucible", "Leburan Ion / Molten Ionic (SP 9.4.2)", { width: 1.72, height: 0.38, borderColor: "#f97316" });
    signCell.mesh.position.set(CELL_X, 0.22, 1.48);
    signCell.mesh.rotation.x = -0.42;
    scene.add(signCell.mesh);

    const signAmmeter = createLabelSign("Ammeter (0–2.0 A)", "Pesongan Arus / Current Deflection", { width: 1.42, height: 0.36, borderColor: "#38bdf8" });
    signAmmeter.mesh.position.set(AMM_POS.x - 0.12, 0.22, AMM_POS.z + 1.05);
    signAmmeter.mesh.rotation.set(-0.40, -0.22, 0);
    scene.add(signAmmeter.mesh);

    const signBattery = createLabelSign("Bateri 6V & Suis / Battery & Switch", "Sumber Kuasa AT / DC Power Supply", { width: 1.38, height: 0.36, borderColor: "#34d399" });
    signBattery.mesh.position.set(BAT_POS.x - 0.15, 0.22, BAT_POS.z + 1.02);
    signBattery.mesh.rotation.set(-0.40, -0.32, 0);
    scene.add(signBattery.mesh);

    // ==================== TANGAN MAKMAL BERSARUNG TANGAN 3D ====================
    const autoHand = createAutoLabHand(scene, { scale: 0.76, side: "right" });

    // --- Kolam Gelembung Gas & Wap Bromin Perang Kemerahan ---
    const bubblePool = [];
    const bubGeo = new THREE.SphereGeometry(0.036, 10, 8);
    for (let i = 0; i < 36; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
      });
      const m = new THREE.Mesh(bubGeo, mat);
      m.visible = false;
      scene.add(m);
      bubblePool.push({
        mesh: m,
        side: i < 18 ? "anode" : "cathode",
        progress: (i % 18) / 18,
        angle: i * 1.7,
        speed: 0.45 + (i % 5) * 0.12
      });
    }

    // Wap perang kemerahan gas Bromin (Br₂) naik dari anod dalam Bahagian A
    const fumePool = [];
    const fumeGeo = new THREE.SphereGeometry(0.11, 12, 10);
    for (let i = 0; i < 16; i++) {
      const fmat = new THREE.MeshBasicMaterial({
        color: 0x9a3412,
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const fm = new THREE.Mesh(fumeGeo, fmat);
      fm.visible = false;
      scene.add(fm);
      fumePool.push({
        mesh: fm,
        progress: i / 16,
        driftX: ((i % 5) - 2) * 0.06,
        driftZ: (((i * 3) % 5) - 2) * 0.06
      });
    }

    // Objek klik raycast 3D
    const interactables = [
      { root: crucible.group, action: "assemble", tip: "Mangkuk Pijar & Segi Tiga Tanah Liat / Crucible & Pipe-clay Triangle — Klik untuk pasang elektrod & litar / Click to assemble" },
      { root: vessel.group, action: "assemble", tip: "Sel Elektrolitik / Electrolytic Cell — Klik untuk pasang elektrod karbon & litar / Click to assemble" },
      { root: bunsen.group, action: "toggle_burner", tip: "Penunu Bunsen / Bunsen Burner — Klik untuk panaskan serbuk PbBr₂ / Click to heat PbBr₂" },
      { root: batSwitch.switchHitObject, action: "toggle_switch", tip: "Suis Litar Elektrik / Circuit Switch — Klik untuk hidupkan / matikan suis / Click to toggle switch" },
      { root: anodeTube.group, action: "test_anode", tip: "Tabung Uji Anod (+) / Anode Test Tube — Klik untuk uji gas anod / Click to test anode gas" },
      { root: cathodeTube.group, action: "test_cathode", tip: "Tabung Uji Katod (−) / Cathode Test Tube — Klik untuk uji gas katod / Click to test cathode gas" }
    ];

    // ==================== KEADAAN SIMULASI 5 LANGKAH ====================
    const sim = {
      modeId: MODES[initialMode] ? initialMode : "molten_pbbr2",
      step: 1, // 1..5
      assembled: false,
      burnerLit: false,
      meltProgress: 0.0, // 0..1 (Bahagian A sahaja)
      switchClosed: false,
      elecProgress: 0.0, // 0..1 (kemajuan tindak balas elektrolisis)
      anodeTested: false,
      cathodeTested: false,
      busyAnim: null,
      camPreset: "overview",
      camTransition: null
    };

    function getMode() {
      return MODES[sim.modeId];
    }

    // ==================== PENEMPATAN ELEKTROD MENGIKUT MOD ====================
    function positionApparatusForMode(assembled) {
      const m = getMode();
      const isMolten = m.id === "molten_pbbr2";
      moltenGroup.visible = isMolten;
      aqueousGroup.visible = !isMolten;

      const rodYBase = isMolten
        ? (assembled ? tripod.ringY + 0.14 : tripod.ringY + 1.35)
        : (assembled ? 0.14 : 1.85);
      const rodSep = isMolten ? 0.22 : 0.36;

      anodeRod.group.position.set(CELL_X - rodSep, rodYBase, CELL_Z);
      cathodeRod.group.position.set(CELL_X + rodSep, rodYBase, CELL_Z);
      anodeRod.group.updateMatrixWorld(true);
      cathodeRod.group.updateMatrixWorld(true);
      ammeter.group.updateMatrixWorld(true);
      batSwitch.group.updateMatrixWorld(true);

      // Tabung uji terbalik hanya bagi elektrod yang membebaskan gas dalam larutan akueus
      anodeTube.group.visible = !isMolten && assembled;
      cathodeTube.group.visible = !isMolten && assembled && m.id === "aq_h2so4";

      if (m.id === "aq_cuso4") {
        const blueCol = new THREE.Color(0x0284c7).lerp(new THREE.Color(0x7dd3fc), sim.elecProgress * 0.78);
        vessel.setElectrolyte(blueCol, 0.56 - sim.elecProgress * 0.14);
        anodeTube.setWaterColor(blueCol);
      } else if (m.id === "aq_h2so4") {
        const clearCol = new THREE.Color(0xe0f2fe);
        vessel.setElectrolyte(clearCol, 0.34);
        anodeTube.setWaterColor(new THREE.Color(0xbae6fd));
        cathodeTube.setWaterColor(new THREE.Color(0xbae6fd));
      }

      rebuildWires(assembled);
    }

    // Daftar radas bagi tangan makmal 3D (kayu uji sudah mempunyai tangan terbina dalam ApparatusLibrary)
    autoHand.register(cathodeRod.group, { offset: [0.10, 1.35, 0.06], rot: [0.08, 0.14, 0.0], pose: "pinch", priority: 4 });
    autoHand.register(bunsen.group, { offset: [0.26, 0.52, 0.12], rot: [0.12, 0.18, -0.08], pose: "press", scale: 0.9, priority: 3 });
    autoHand.register(batSwitch.switchHitObject, { offset: [0.04, 0.16, 0.08], rot: [0.22, 0.15, -0.10], pose: "press", scale: 0.9, priority: 5 });

    // ==================== KAWALAN KAMERA (4 PRATETAP) ====================
    function getCameraPose(preset) {
      const aspect = camera.aspect || 1;
      const narrowBoost = aspect < 1.15 ? 1.18 / Math.max(0.72, aspect) : 1.0;
      const isMolten = sim.modeId === "molten_pbbr2";
      const focusY = isMolten ? 2.42 : 1.28;

      if (preset === "electrodes") {
        return {
          pos: new THREE.Vector3(CELL_X, focusY + 0.48, 3.45 * Math.min(1.25, narrowBoost)),
          target: new THREE.Vector3(CELL_X, focusY, CELL_Z),
          fov: 32
        };
      }
      if (preset === "ammeter") {
        return {
          pos: new THREE.Vector3(AMM_POS.x - 0.50, 1.08, AMM_POS.z + 2.08 * Math.min(1.22, narrowBoost)),
          target: new THREE.Vector3(AMM_POS.x, 0.62, AMM_POS.z),
          fov: 28
        };
      }
      if (preset === "gastest") {
        return {
          pos: new THREE.Vector3(CELL_X + 0.15, isMolten ? 2.98 : 2.28, 3.45 * Math.min(1.25, narrowBoost)),
          target: new THREE.Vector3(CELL_X, isMolten ? 2.48 : 1.85, CELL_Z),
          fov: 33
        };
      }
      // overview ('Pandangan Meja')
      return {
        pos: new THREE.Vector3(0.45, 3.95, 9.5 * Math.min(1.28, narrowBoost)),
        target: new THREE.Vector3(0.35, isMolten ? 1.95 : 1.35, 0.15),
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

    // ==================== AMARAN BM & KESAN VISUAL ====================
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
    function hideAlert() { alertBox.classList.add("hidden"); }

    let fxTimer = null;
    function showFxBanner(msg, colorCss) {
      fxBadge.textContent = msg;
      fxBadge.style.borderColor = colorCss;
      fxBadge.style.color = colorCss;
      fxBadge.classList.remove("hidden");
      if (fxTimer) clearTimeout(fxTimer);
      fxTimer = setTimeout(() => fxBadge.classList.add("hidden"), 3200);
    }

    // ==================== TUKAR MOD / SET SEMULA ====================
    function switchMode(modeId, quiet = false) {
      if (sim.busyAnim) return;
      sim.modeId = modeId;
      sim.step = 1;
      sim.assembled = false;
      sim.burnerLit = false;
      sim.meltProgress = 0;
      sim.switchClosed = false;
      sim.elecProgress = 0;
      sim.anodeTested = false;
      sim.cathodeTested = false;

      bunsen.setLit(false);
      crucible.setMeltFraction(0);
      crucible.setLeadDeposit(0);
      cathodeRod.setCopperDeposit(0);
      anodeTube.setGasFraction(0);
      cathodeTube.setGasFraction(0);
      batSwitch.setSwitchClosed(false);
      ammeter.setTargetCurrent(0);
      splint.group.visible = false;
      splint.setMode("off");
      bubblePool.forEach((b) => { b.mesh.visible = false; });
      fumePool.forEach((f) => { f.mesh.visible = false; });

      positionApparatusForMode(false);
      if (modeId === "molten_pbbr2") {
        signCell.setText("Mangkuk Pijar PbBr₂ / Crucible", "Leburan Ion / Molten Ionic (SP 9.4.2)", "#f97316");
      } else if (modeId === "aq_cuso4") {
        signCell.setText("Sel Elektrolitik / Electrolytic Cell", "CuSO₄ 0.1 M (SP 9.4.3)", "#38bdf8");
      } else {
        signCell.setText("Sel Elektrolitik / Electrolytic Cell", "H₂SO₄ 0.1 M (1:2)", "#a78bfa");
      }
      setCameraPreset("overview");
      if (!quiet) {
        const m = getMode();
        showAlert(`🔄 Mod ditukar ke <strong>${m.titleHtml}</strong>. Mulakan dengan <strong>Langkah 1: Susun Radas &amp; Sambungkan Litar</strong>.<span class="bi-en">Start with <strong>Step 1: Set Up Apparatus &amp; Connect Circuit</strong>.</span>`, "info");
      }
      renderUI();
    }

    modeButtons.forEach((b) => b.addEventListener("click", () => switchMode(b.dataset.mode)));

    // ==================== ANIMASI PASANG RADAS & UJIAN GAS ====================
    function runAssembleAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const isMolten = sim.modeId === "molten_pbbr2";
      const startY = isMolten ? tripod.ringY + 1.35 : 1.85;
      const endY = isMolten ? tripod.ringY + 0.14 : 0.14;

      sim.busyAnim = {
        t: 0,
        dur: 0.9,
        onUpdate(p) {
          const ease = 1 - Math.pow(1 - p, 3);
          const y = THREE.MathUtils.lerp(startY, endY, ease);
          anodeRod.group.position.y = y;
          cathodeRod.group.position.y = y;
        },
        onDone() {
          sim.assembled = true;
          positionApparatusForMode(true);
          if (getMode().needsHeat) {
            sim.step = 2;
            showAlert(
              '✅ Mangkuk pijar berisi pepejal putih PbBr₂, elektrod karbon dan litar telah dipasang! Teruskan ke <strong>Langkah 2</strong>: Panaskan PbBr₂ sehingga melebur sepenuhnya.<span class="bi-en">Crucible containing white solid PbBr₂, carbon electrodes and circuit assembled! Proceed to <strong>Step 2</strong>: Heat PbBr₂ until completely molten.</span>',
              "success"
            );
          } else {
            sim.step = 3;
            showAlert(
              '✅ Sel elektrolitik, elektrod karbon, tabung uji terbalik dan litar telah disambung! Larutan akueus sedia mengandungi ion bebas bergerak — teruskan ke <strong>Langkah 3: Hidupkan Suis</strong>.<span class="bi-en">Electrolytic cell, carbon electrodes, inverted test tubes and circuit connected! Aqueous solution contains free-moving ions — proceed to <strong>Step 3: Turn On Switch</strong>.</span>',
              "success"
            );
          }
          renderUI();
        }
      };
      renderUI();
    }

    function runSplintTestAnim(targetSide) {
      if (sim.busyAnim) return;
      hideAlert();
      setCameraPreset("gastest");
      splint.group.visible = true;

      const isAnode = targetSide === "anode";
      const targetPos = new THREE.Vector3(
        CELL_X + (isAnode ? -0.36 : 0.36),
        2.32,
        CELL_Z
      );
      const startPos = new THREE.Vector3(CELL_X + 1.4, 2.45, 0.8);
      splint.group.position.copy(startPos);
      splint.setMode(isAnode ? "glowing" : "burning");
      let triggered = false;

      sim.busyAnim = {
        t: 0,
        dur: 2.0,
        onUpdate(p) {
          if (p < 0.35) {
            splint.group.position.lerpVectors(startPos, targetPos, p / 0.35);
          } else if (p < 0.78) {
            splint.group.position.copy(targetPos);
            if (!triggered) {
              triggered = true;
              if (isAnode) {
                splint.setMode("relight");
                showFxBanner("🔥 KAYU UJI BERBARA MENYALA SEMULA / GLOWING SPLINTER RELIGHTS → O₂!", "#fb923c");
              } else {
                splint.setMode("pop");
                playPopSound();
                showFxBanner("💥 BUNYI 'POP'! / 'POP' SOUND! → H₂ DISAHKAN / CONFIRMED!", "#38bdf8");
              }
            }
          } else {
            splint.group.position.lerpVectors(targetPos, startPos, (p - 0.78) / 0.22);
          }
        },
        onDone() {
          splint.group.visible = false;
          splint.setMode("off");
          if (isAnode) sim.anodeTested = true;
          else sim.cathodeTested = true;

          const m = getMode();
          const allDone =
            (m.id === "aq_cuso4" && sim.anodeTested) ||
            (m.id === "aq_h2so4" && sim.anodeTested && sim.cathodeTested);

          if (allDone) {
            sim.step = 5;
            showAlert(
              '🎉 <strong>Semua ujian pengesahan gas selesai!</strong> Jadual Pemerhatian, Persamaan Setengah &amp; Persamaan Ion kini dibuka di bawah (Langkah 5).<span class="bi-en"><strong>All gas confirmatory tests complete!</strong> Observation Table, Half Equations &amp; Ionic Equation are now unlocked below (Step 5).</span>',
              "success"
            );
          } else {
            showAlert(
              isAnode
                ? '✅ <strong>Gas Anod disahkan: Gas Oksigen (O₂)</strong> — kayu uji berbara menyala semula! Seterusnya uji gas di <strong>Katod (−)</strong> dengan kayu uji menyala.<span class="bi-en"><strong>Anode Gas confirmed: Oxygen gas (O₂)</strong> — glowing wooden splinter relights! Next, test the gas at <strong>Cathode (−)</strong> with a burning wooden splinter.</span>'
                : '✅ <strong>Gas Katod disahkan: Gas Hidrogen (H₂)</strong> — menghasilkan bunyi \'pop\'! Seterusnya uji gas di <strong>Anod (+)</strong> dengan kayu uji berbara.<span class="bi-en"><strong>Cathode Gas confirmed: Hydrogen gas (H₂)</strong> — produces a \'pop\' sound! Next, test the gas at <strong>Anode (+)</strong> with a glowing wooden splinter.</span>',
              "success"
            );
          }
          renderUI();
        }
      };
      renderUI();
    }

    // ==================== MESIN KEADAAN KETAT 5 LANGKAH ====================
    function handleAction(actionId) {
      if (sim.busyAnim) {
        showAlert('⏳ Sila tunggu animasi semasa selesai terlebih dahulu.<span class="bi-en">Please wait for the current animation to finish first.</span>', "info");
        return;
      }
      const m = getMode();

      if (actionId === "assemble") {
        if (sim.assembled) {
          return showAlert('ℹ️ Radas dan litar sudah dipasang dengan kemas.<span class="bi-en">Apparatus and circuit are already assembled.</span>', "info");
        }
        runAssembleAnim();
        return;
      }

      if (actionId === "toggle_burner") {
        if (!m.needsHeat) {
          return showAlert('ℹ️ Larutan akueus tidak memerlukan pemanasan penunu Bunsen.<span class="bi-en">Aqueous solutions do not require Bunsen burner heating.</span>', "info");
        }
        if (!sim.assembled) {
          return showAlert('⛔ Sila lengkapkan <strong>Langkah 1</strong>: Pasang mangkuk pijar, elektrod karbon dan litar terlebih dahulu!<span class="bi-en">Please complete <strong>Step 1</strong>: Assemble the crucible, carbon electrodes and circuit first!</span>', "error");
        }
        sim.burnerLit = !sim.burnerLit;
        bunsen.setLit(sim.burnerLit);
        autoHand.pulse(bunsen.group, 1.05);
        if (sim.burnerLit) {
          showAlert('🔥 Penunu Bunsen dinyalakan! Panaskan serbuk putih PbBr₂ sehingga melebur sepenuhnya menjadi cecair lut cahaya.<span class="bi-en">Bunsen burner lit! Heat the white PbBr₂ powder until it melts completely into a translucent liquid.</span>', "info");
        }
        renderUI();
        return;
      }

      if (actionId === "toggle_switch") {
        if (!sim.assembled) {
          return showAlert('⛔ Sila lengkapkan <strong>Langkah 1</strong>: Pasang radas dan sambungkan litar elektrik terlebih dahulu!<span class="bi-en">Please complete <strong>Step 1</strong>: Assemble apparatus and connect the electric circuit first!</span>', "error");
        }
        // SEKATAN WAJIB KSSM: Tidak boleh menutup suis semasa PbBr₂ masih pepejal!
        autoHand.pulse(batSwitch.switchHitObject, 1.0);
        if (m.needsHeat && sim.meltProgress < 0.99) {
          return showAlert(
            '⛔ <strong>Pepejal ion tidak mengkonduksikan elektrik kerana ion-ion terikat dalam kekisi hablur dan tidak bebas bergerak!</strong> Sila nyalakan Penunu Bunsen (Langkah 2) sehingga pepejal PbBr₂ melebur sepenuhnya (100%) terlebih dahulu.<span class="bi-en"><strong>Solid ionic compounds do not conduct electricity because ions are held in a crystal lattice and not free to move!</strong> Light the Bunsen burner (Step 2) until solid PbBr₂ melts completely (100%) first.</span>',
            "error"
          );
        }
        sim.switchClosed = !sim.switchClosed;
        batSwitch.setSwitchClosed(sim.switchClosed);
        ammeter.setTargetCurrent(sim.switchClosed ? m.amps : 0);
        if (sim.switchClosed) {
          showAlert(
            `⚡ <strong>Suis dihidupkan!</strong> Jarum ammeter terpesong kepada <strong>${m.amps.toFixed(2)} A</strong> — arus elektrik mengalir! Perhatikan perubahan pada Anod (+) dan Katod (−).<span class="bi-en"><strong>Switch turned on!</strong> Ammeter needle deflects to <strong>${m.amps.toFixed(2)} A</strong> — electric current flows! Observe changes at Anode (+) and Cathode (−).</span>`,
            "success"
          );
        } else {
          showAlert('⏹ Suis dimatikan — bacaan ammeter kembali ke 0.00 A.<span class="bi-en">Switch turned off — ammeter reading returns to 0.00 A.</span>', "info");
        }
        renderUI();
        return;
      }

      if (actionId === "test_anode") {
        if (sim.step < 4) {
          return showAlert('⛔ Jalankan elektrolisis pada <strong>Langkah 3</strong> sehingga gas yang mencukupi terkumpul dahulu sebelum menjalankan ujian gas!<span class="bi-en">Run electrolysis in <strong>Step 3</strong> until sufficient gas is collected before performing the gas test!</span>', "error");
        }
        if (m.id === "molten_pbbr2") {
          sim.anodeTested = true;
          showFxBanner("🟤 GAS PERANG KEMERAHAN BROMIN (Br₂) / REDDISH-BROWN BROMINE GAS AT ANODE!", "#ea580c");
          if (sim.anodeTested && sim.cathodeTested) sim.step = 5;
          renderUI();
          return;
        }
        runSplintTestAnim("anode");
        return;
      }

      if (actionId === "test_cathode") {
        if (sim.step < 4) {
          return showAlert('⛔ Jalankan elektrolisis pada <strong>Langkah 3</strong> terlebih dahulu sebelum menguji hasil katod!<span class="bi-en">Run electrolysis in <strong>Step 3</strong> first before testing the cathode product!</span>', "error");
        }
        if (m.id === "molten_pbbr2") {
          sim.cathodeTested = true;
          showFxBanner("⚪ GLOBUL KELABU BERKILAT PLUMBUM (Pb) / SHINY GREY LEAD GLOBULES AT CATHODE!", "#cbd5e1");
          if (sim.anodeTested && sim.cathodeTested) sim.step = 5;
          renderUI();
          return;
        }
        if (m.id === "aq_cuso4") {
          showAlert('ℹ️ Di katod bagi larutan CuSO₄, tiada gas dibebaskan — sebaliknya <strong>pepejal perang kuprum (Cu)</strong> terenap pada elektrod karbon. Uji gas O₂ di Anod (+)!<span class="bi-en">At the cathode for CuSO₄ solution, no gas is released — instead <strong>brown solid copper (Cu)</strong> is deposited on the carbon electrode. Test O₂ gas at Anode (+)!</span>', "info");
          return;
        }
        runSplintTestAnim("cathode");
      }
    }

    // ==================== KEMAS KINI READOUTS & JADUAL LANGKAH 5 ====================
    function updateLiveReadouts() {
      const m = getMode();
      const amps = ammeter.getCurrent();
      ampReadout.textContent = `${amps.toFixed(2)} A`;
      ampReadout.style.color = amps > 0.08 ? "#34d399" : "#94a3b8";

      if (m.id === "molten_pbbr2") {
        if (sim.meltProgress < 0.99) {
          stateReadout.textContent = sim.meltProgress > 0.05 ? `Melebur / Melting (${Math.round(sim.meltProgress * 100)}%)` : "Pepejal Putih / White Solid PbBr₂";
          stateReadout.style.color = "#fbbf24";
        } else {
          stateReadout.textContent = "Leburan PbBr₂ / Molten (Free Ions)";
          stateReadout.style.color = "#34d399";
        }
      } else if (m.id === "aq_cuso4") {
        stateReadout.textContent = sim.elecProgress > 0.35 ? "Biru Semakin Pudar / Blue Fading" : "Larutan Biru / Blue CuSO₄";
        stateReadout.style.color = "#38bdf8";
      } else {
        stateReadout.textContent = "H₂SO₄ Cair / Dilute H₂SO₄";
        stateReadout.style.color = "#bae6fd";
      }

      switchReadout.textContent = sim.switchClosed ? "Tertutup / Closed (ON)" : "Terbuka / Open (OFF)";
      switchReadout.style.color = sim.switchClosed ? "#34d399" : "#94a3b8";

      // Pemerhatian langsung Anod & Katod
      if (!sim.assembled) {
        anodeLiveObs.innerHTML = 'Elektrod karbon belum dipasang.<span class="bi-en">Carbon electrodes not yet installed.</span>';
        cathodeLiveObs.innerHTML = 'Elektrod karbon belum dipasang.<span class="bi-en">Carbon electrodes not yet installed.</span>';
      } else if (!sim.switchClosed && sim.elecProgress < 0.05) {
        const waitHtml = m.needsHeat && sim.meltProgress < 0.99
          ? 'Tiada perubahan (pepejal ion).<span class="bi-en">No change (solid ionic compound).</span>'
          : 'Sedia — hidupkan suis untuk bermula.<span class="bi-en">Ready — turn on switch to begin.</span>';
        anodeLiveObs.innerHTML = waitHtml;
        cathodeLiveObs.innerHTML = waitHtml;
      } else {
        anodeLiveObs.innerHTML = m.anodeObs;
        cathodeLiveObs.innerHTML = m.cathodeObs;
      }

      // Papar nisbah 1:2 khas bagi H₂SO₄ cair
      if (m.id === "aq_h2so4") {
        ratioBar.classList.remove("hidden");
        const o2Vol = +(sim.elecProgress * 10).toFixed(1);
        const h2Vol = +(sim.elecProgress * 20).toFixed(1);
        ratioVal.textContent = `${o2Vol} cm³ : ${h2Vol} cm³  (1 : 2)`;
      } else {
        ratioBar.classList.add("hidden");
      }
    }

    function renderSummaryCard() {
      const show = sim.step === 5;
      summaryCard.classList.toggle("hidden", !show);
      if (!show) return;
      const m = getMode();

      summaryCard.innerHTML = `
        <div class="tit3d-sum-head">
          <div>
            <span class="hero-pill pill-lime">LANGKAH 5 • JADUAL PEMERHATIAN &amp; PERSAMAAN SETENGAH KSSM <em class="bi-en-inline">STEP 5 • OBSERVATION TABLE &amp; HALF EQUATIONS</em></span>
            <h4 style="margin-top:0.35rem;color:#f8fafc;">${m.titleHtml}</h4>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-brand btn-sm" id="e3NextModeBtn">
              ${m.id === "molten_pbbr2" ? '▶ Cuba Bahagian B1 (CuSO₄) <em class="bi-en-inline">Try Part B1</em>' : m.id === "aq_cuso4" ? '▶ Cuba Bahagian B2 (H₂SO₄ 1:2) <em class="bi-en-inline">Try Part B2</em>' : '▶ Cuba Bahagian A (Leburan PbBr₂) <em class="bi-en-inline">Try Part A</em>'}
            </button>
            <button type="button" class="btn btn-dark btn-sm" id="e3ResetModeBtn">🔄 Ulang Semula Mod Ini <em class="bi-en-inline">Restart This Mode</em></button>
          </div>
        </div>

        <div class="tit3d-avg-bar" style="margin-top:0.65rem;">
          <strong>Ion-ion hadir dalam elektrolit <em class="bi-en-inline">Ions present in electrolyte</em>:</strong> <span style="color:#38bdf8;font-family:var(--font-mono);">${m.ions}</span>
        </div>

        <div class="tit3d-table-wrap" style="margin-top:0.65rem;">
          <table class="tit3d-spm-table">
            <thead>
              <tr>
                <th>Aspek Perbandingan<span class="bi-en">Aspect of Comparison</span></th>
                <th style="color:#fca5a5;">Anod (+) — Pengoksidaan<span class="bi-en">Anode (+) — Oxidation</span></th>
                <th style="color:#93c5fd;">Katod (−) — Penurunan<span class="bi-en">Cathode (−) — Reduction</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Ion yang dinyahcas<span class="bi-en">Ion discharged</span></strong></td>
                <td>${m.anodeIon}</td>
                <td>${m.cathodeIon}</td>
              </tr>
              <tr>
                <td><strong>Sebab pemilihan ion<span class="bi-en">Reason for ion selection</span></strong></td>
                <td style="font-family:var(--font-body);">${m.anodeWhy}</td>
                <td style="font-family:var(--font-body);">${m.cathodeWhy}</td>
              </tr>
              <tr>
                <td><strong>Pemerhatian eksperimen<span class="bi-en">Experimental observation</span></strong></td>
                <td style="font-family:var(--font-body);">${m.anodeObs}</td>
                <td style="font-family:var(--font-body);">${m.cathodeObs}</td>
              </tr>
              <tr>
                <td><strong>Hasil terbentuk<span class="bi-en">Product formed</span></strong></td>
                <td><strong>${m.anodeProd}</strong></td>
                <td><strong>${m.cathodeProd}</strong></td>
              </tr>
              <tr class="tit3d-vol-row">
                <td><strong>Persamaan Setengah<span class="bi-en">Half Equation</span></strong></td>
                <td>${m.anodeHalf}</td>
                <td>${m.cathodeHalf}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="eq-box" style="margin-top:0.65rem;">
          <span class="micro-label" style="color:#6ee7b7;display:block;margin-bottom:0.2rem;">PERSAMAAN ION KESELURUHAN <em class="bi-en-inline">OVERALL IONIC EQUATION</em></span>
          <strong style="font-family:var(--font-mono);font-size:0.9rem;color:#f8fafc;">${m.overallEq}</strong>
        </div>

        <div class="tit3d-tip-strip">
          <strong>🎯 Tip Skor A+ SPM (Keseimbangan Redoks) <em class="bi-en-inline">SPM A+ Tip (Redox Equilibrium)</em>:</strong> ${m.spmTip}
        </div>
      `;

      summaryCard.querySelector("#e3NextModeBtn").addEventListener("click", () => {
        const next = m.id === "molten_pbbr2" ? "aq_cuso4" : m.id === "aq_cuso4" ? "aq_h2so4" : "molten_pbbr2";
        switchMode(next);
      });
      summaryCard.querySelector("#e3ResetModeBtn").addEventListener("click", () => switchMode(sim.modeId));
    }

    // ==================== PAPAR PANEL KAWALAN MENGIKUT LANGKAH ====================
    function renderUI() {
      const m = getMode();
      const meta = STEP_META[sim.step - 1];

      modeButtons.forEach((b) => {
        const act = b.dataset.mode === sim.modeId;
        b.classList.toggle("btn-brand", act);
        b.classList.toggle("btn-dark", !act);
      });

      modePill.innerHTML = m.badgeHtml;
      mainTitle.innerHTML = m.titleHtml;
      stepBadge.textContent = `Langkah / Step ${sim.step} / 5`;
      stepKicker.textContent = `PROSEDUR KSSM • LANGKAH / STEP ${sim.step} / 5`;
      stepTitle.innerHTML = meta.titleHtml;

      stepperEl.innerHTML = STEP_META.map((s) => {
        const isSkippedHeat = s.num === 2 && !m.needsHeat;
        const cls = s.num < sim.step || (isSkippedHeat && sim.step >= 3) ? "done" : s.num === sim.step ? "active" : "locked";
        return `
          <div class="tit3d-step-chip ${cls}" title="${s.title}">
            <span class="tit3d-snum">${cls === "done" ? "✓" : s.num}</span>
            <span class="tit3d-slabel">${isSkippedHeat ? 'Akueus <em class="bi-en-inline">Aq (Auto)</em>' : s.short}</span>
          </div>
        `;
      }).join("");

      const busyDis = sim.busyAnim ? "disabled" : "";
      let descTxt = "";
      let html = "";

      if (sim.step === 1) {
        descTxt = m.needsHeat
          ? 'Pasang mangkuk pijar berisi serbuk putih PbBr₂ di atas segi tiga tanah liat dan tungku kaki tiga, celupkan dua elektrod karbon dan sambungkan bateri 6V, suis serta ammeter.<span class="bi-en">Place the crucible containing white PbBr₂ powder on the pipe-clay triangle and tripod stand, dip two carbon electrodes, and connect the 6V battery, switch, and ammeter.</span>'
          : `Isi sel elektrolitik dengan ${m.badgeHtml.replace(/Bahagian B • /g, "")}, masukkan dua elektrod karbon dengan tabung uji terbalik berisi air dan sambungkan litar elektrik.<span class="bi-en">Fill the electrolytic cell with the aqueous solution, insert two carbon electrodes with inverted water-filled test tubes, and connect the electric circuit.</span>`;
        html = `
          <button type="button" id="e3AssembleBtn" class="btn btn-lime" ${busyDis}>
            🔌 Pasang Radas, Elektrod Karbon &amp; Sambungkan Litar <em class="bi-en-inline">Assemble Apparatus &amp; Connect Circuit</em>
          </button>
          <small class="tit3d-micro-hint">💡 Anda juga boleh klik terus pada <strong>${m.needsHeat ? "Mangkuk Pijar" : "Sel Elektrolitik"}</strong> dalam paparan 3D.<span class="bi-en">You can also click directly on the <strong>${m.needsHeat ? "Crucible" : "Electrolytic Cell"}</strong> in the 3D view.</span></small>
        `;
      } else if (sim.step === 2) {
        const pct = Math.round(sim.meltProgress * 100);
        descTxt = 'Nyalakan Penunu Bunsen untuk memanaskan serbuk putih PbBr₂ sehingga melebur sepenuhnya menjadi cecair lut cahaya. Cuba uji menutup suis semasa masih pepejal untuk melihat konsep kekonduksian ion!<span class="bi-en">Light the Bunsen burner to heat the white PbBr₂ powder until it melts completely into a translucent liquid. Try closing the switch while it is still solid to test ionic conductivity!</span>';
        html = `
          <div class="tit3d-progress-wrap">
            <div class="tit3d-progress-meta">
              <span>Status Peleburan PbBr₂ <em class="bi-en-inline">PbBr₂ Melting Status</em></span>
              <strong id="e3MeltLbl">${pct}% (${pct >= 100 ? "Lebur / Molten!" : "Pepejal / Solid"})</strong>
            </div>
            <div class="tit3d-progress-track"><div class="tit3d-progress-fill" id="e3MeltBar" style="width:${pct}%;background:linear-gradient(90deg,#f59e0b,#ef4444);"></div></div>
          </div>
          <div class="btn-row">
            <button type="button" id="e3BurnerBtn" class="btn ${sim.burnerLit ? "btn-danger" : "btn-lime"}" ${busyDis}>
              ${sim.burnerLit ? '⏹ Padamkan Penunu Bunsen <em class="bi-en-inline">Turn Off Burner</em>' : '🔥 Nyalakan Penunu Bunsen <em class="bi-en-inline">Light Bunsen Burner</em>'}
            </button>
            <button type="button" id="e3TestSolidSwBtn" class="btn btn-dark btn-sm" ${busyDis}>⚡ Cuba Tutup Suis <em class="bi-en-inline">Try Closing Switch</em></button>
          </div>
        `;
      } else if (sim.step === 3) {
        const pct = Math.round(sim.elecProgress * 100);
        descTxt = 'Hidupkan suis litar elektrik untuk memulakan elektrolisis. Perhatikan pesongan jarum ammeter dan perubahan fizikal yang berlaku di anod (+) serta katod (−).<span class="bi-en">Turn on the circuit switch to start electrolysis. Observe the ammeter needle deflection and physical changes occurring at the anode (+) and cathode (−).</span>';
        html = `
          <div class="tit3d-progress-wrap">
            <div class="tit3d-progress-meta">
              <span>Kemajuan Elektrolisis <em class="bi-en-inline">Electrolysis Progress</em></span>
              <strong id="e3ElecLbl">${pct}%</strong>
            </div>
            <div class="tit3d-progress-track"><div class="tit3d-progress-fill" id="e3ElecBar" style="width:${pct}%"></div></div>
          </div>
          <div class="btn-row">
            <button type="button" id="e3SwitchBtn" class="btn ${sim.switchClosed ? "btn-danger" : "btn-lime"}" ${busyDis}>
              ${sim.switchClosed ? '⏹ Matikan Suis (OFF) <em class="bi-en-inline">Switch OFF</em>' : '⚡ Hidupkan Suis Litar (ON) <em class="bi-en-inline">Switch ON</em>'}
            </button>
            ${sim.elecProgress >= 0.65 ? `<button type="button" id="e3GoStep4Btn" class="btn btn-brand btn-sm">🔥 Terus ke Langkah 4 (Ujian Gas) <em class="bi-en-inline">Go to Step 4</em></button>` : ""}
          </div>
          <small class="tit3d-micro-hint">💡 Gunakan butang kamera <strong>Zum Ammeter</strong> atau <strong>Zum Anod &amp; Katod</strong> di atas untuk pemerhatian lebih jelas.<span class="bi-en">Use the <strong>Zoom Ammeter</strong> or <strong>Zoom Electrodes</strong> camera buttons above for clearer observation.</span></small>
        `;
      } else if (sim.step === 4) {
        if (m.id === "molten_pbbr2") {
          descTxt = 'Sahkan pemerhatian hasil elektrolisis leburan PbBr₂ di anod (+) dan katod (−) sebelum membuka Jadual Pemerhatian &amp; Persamaan Setengah.<span class="bi-en">Verify the electrolysis product observations of molten PbBr₂ at the anode (+) and cathode (−) before unlocking the Observation Table &amp; Half Equations.</span>';
          html = `
            <div class="btn-row">
              <button type="button" id="e3TestAnodeBtn" class="btn ${sim.anodeTested ? "btn-dark" : "btn-brand"}" ${busyDis}>
                ${sim.anodeTested ? '✓ Anod (Gas Br₂) Disahkan <em class="bi-en-inline">Anode Verified</em>' : '🟤 Sahkan Gas Perang Br₂ (Anod +) <em class="bi-en-inline">Verify Brown Br₂ Gas</em>'}
              </button>
              <button type="button" id="e3TestCathodeBtn" class="btn ${sim.cathodeTested ? "btn-dark" : "btn-lime"}" ${busyDis}>
                ${sim.cathodeTested ? '✓ Katod (Logam Pb) Disahkan <em class="bi-en-inline">Cathode Verified</em>' : '⚪ Sahkan Globul Plumbum Pb (Katod −) <em class="bi-en-inline">Verify Lead Globules</em>'}
              </button>
            </div>
          `;
        } else if (m.id === "aq_cuso4") {
          descTxt = 'Gas tidak berwarna terkumpul dalam tabung uji anod (+). Klik \'Uji Gas Anod (Kayu Uji Berbara)\' untuk mengesahkan identiti gas oksigen (O₂).<span class="bi-en">Colourless gas collects in the anode (+) test tube. Click \'Test Anode Gas (Glowing Splinter)\' to confirm the identity of oxygen gas (O₂).</span>';
          html = `
            <div class="btn-row">
              <button type="button" id="e3TestAnodeBtn" class="btn btn-lime" ${busyDis}>
                🔥 Uji Gas Anod: Kayu Uji Berbara (O₂) <em class="bi-en-inline">Test Anode Gas: Glowing Splinter</em>
              </button>
              <button type="button" id="e3TestCathodeBtn" class="btn btn-dark btn-sm" ${busyDis}>
                🟤 Semak Enapan Katod (Cu) <em class="bi-en-inline">Check Cathode Deposit</em>
              </button>
            </div>
          `;
        } else {
          descTxt = 'Gas tidak berwarna terkumpul di anod dan katod dalam nisbah isi padu 1 : 2. Uji kedua-dua gas dengan kayu uji berbara (anod) dan kayu uji menyala (katod)!<span class="bi-en">Colourless gas collects at the anode and cathode in a 1 : 2 volume ratio. Test both gases with a glowing wooden splinter (anode) and a burning wooden splinter (cathode)!</span>';
          html = `
            <div class="btn-row">
              <button type="button" id="e3TestAnodeBtn" class="btn ${sim.anodeTested ? "btn-dark" : "btn-brand"}" ${busyDis}>
                ${sim.anodeTested ? '✓ Anod: O₂ Disahkan (Menyala Semula) <em class="bi-en-inline">Anode: O₂ Confirmed</em>' : '🔥 Uji Gas Anod: Kayu Uji Berbara <em class="bi-en-inline">Test Anode: Glowing Splinter</em>'}
              </button>
              <button type="button" id="e3TestCathodeBtn" class="btn ${sim.cathodeTested ? "btn-dark" : "btn-lime"}" ${busyDis}>
                ${sim.cathodeTested ? '✓ Katod: H₂ Disahkan (Bunyi \'Pop\') <em class="bi-en-inline">Cathode: H₂ Confirmed</em>' : '💥 Uji Gas Katod: Kayu Uji Menyala <em class="bi-en-inline">Test Cathode: Burning Splinter</em>'}
              </button>
            </div>
          `;
        }
      } else if (sim.step === 5) {
        descTxt = 'Tahniah! Semua pemerhatian dan ujian pengesahan selesai. Semak jadual perbandingan Anod vs Katod, persamaan setengah dan persamaan ion keseluruhan di bawah.<span class="bi-en">Congratulations! All observations and confirmatory tests are complete. Review the Anode vs Cathode comparison table, half equations, and overall ionic equation below.</span>';
        html = `
          <div class="tit3d-substep-ok">🎉 Eksperimen ${m.badgeHtml} telah lengkap sepenuhnya!<span class="bi-en">Experiment is fully completed!</span></div>
          <div class="btn-row">
            <button type="button" id="e3ScrollSumBtn" class="btn btn-brand btn-sm">📋 Lihat Jadual &amp; Persamaan Setengah <em class="bi-en-inline">View Table &amp; Half Equations</em></button>
            <button type="button" id="e3RedoBtn" class="btn btn-dark btn-sm">🔄 Ulang Semula <em class="bi-en-inline">Restart</em></button>
          </div>
        `;
      }

      stepDesc.innerHTML = descTxt;
      actionArea.innerHTML = html;

      // Pautkan acara butang dinamik
      const asmBtn = actionArea.querySelector("#e3AssembleBtn");
      if (asmBtn) asmBtn.addEventListener("click", () => handleAction("assemble"));

      const brnBtn = actionArea.querySelector("#e3BurnerBtn");
      if (brnBtn) brnBtn.addEventListener("click", () => handleAction("toggle_burner"));

      const tstSw = actionArea.querySelector("#e3TestSolidSwBtn");
      if (tstSw) tstSw.addEventListener("click", () => handleAction("toggle_switch"));

      const swBtn = actionArea.querySelector("#e3SwitchBtn");
      if (swBtn) swBtn.addEventListener("click", () => handleAction("toggle_switch"));

      const go4 = actionArea.querySelector("#e3GoStep4Btn");
      if (go4) {
        go4.addEventListener("click", () => {
          sim.step = 4;
          setCameraPreset("gastest");
          renderUI();
        });
      }

      const tAn = actionArea.querySelector("#e3TestAnodeBtn");
      if (tAn) tAn.addEventListener("click", () => handleAction("test_anode"));

      const tCa = actionArea.querySelector("#e3TestCathodeBtn");
      if (tCa) tCa.addEventListener("click", () => handleAction("test_cathode"));

      const scrSum = actionArea.querySelector("#e3ScrollSumBtn");
      if (scrSum) scrSum.addEventListener("click", () => summaryCard.scrollIntoView({ behavior: "smooth", block: "nearest" }));

      const redoBtn = actionArea.querySelector("#e3RedoBtn");
      if (redoBtn) redoBtn.addEventListener("click", () => switchMode(sim.modeId));

      // Sorotan radas sasaran
      crucible.setHighlight(sim.step === 1 && m.needsHeat);
      vessel.setHighlight(sim.step === 1 && !m.needsHeat);
      bunsen.setHighlight(sim.step === 2 && m.needsHeat);
      batSwitch.setHighlight(sim.step === 3 && !sim.switchClosed);
      anodeTube.setHighlight(sim.step === 4 && !m.needsHeat && !sim.anodeTested);
      cathodeTube.setHighlight(sim.step === 4 && m.id === "aq_h2so4" && !sim.cathodeTested);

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

      const visibleRoots = interactables.filter((i) => i.root.visible && (!i.root.parent || i.root.parent.visible)).map((i) => i.root);
      const hits = raycaster.intersectObjects(visibleRoots, true);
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
    let unlockedStep4Once = false;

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

      // 2. Animasi prosedural (pasang elektrod & kayu uji)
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

      // 3. Animasi Bunsen, Suis, Ammeter & Kayu Uji
      bunsen.updateFlame(elapsedTotal);
      batSwitch.updateSwitch(dt);
      ammeter.updateNeedle(dt);
      splint.updateSplint(elapsedTotal, dt);

      // 4. Peleburan PbBr₂ (Langkah 2 Bahagian A)
      if (sim.modeId === "molten_pbbr2" && sim.burnerLit && sim.meltProgress < 1.0) {
        sim.meltProgress = Math.min(1.0, sim.meltProgress + dt * 0.36);
        crucible.setMeltFraction(sim.meltProgress);
        const mLbl = actionArea.querySelector("#e3MeltLbl");
        const mBar = actionArea.querySelector("#e3MeltBar");
        const pct = Math.round(sim.meltProgress * 100);
        if (mLbl) mLbl.textContent = `${pct}% (${pct >= 100 ? "Lebur / Molten!" : "Melebur / Melting..."})`;
        if (mBar) mBar.style.width = `${pct}%`;

        if (sim.meltProgress >= 1.0 && sim.step === 2) {
          sim.step = 3;
          showAlert(
            '✅ <strong>Serbuk PbBr₂ telah melebur sepenuhnya!</strong> Ion Pb²⁺ dan ion Br⁻ kini bebas bergerak. Teruskan ke <strong>Langkah 3: Hidupkan Suis Litar</strong>!<span class="bi-en"><strong>PbBr₂ powder has melted completely!</strong> Pb²⁺ and Br⁻ ions are now free to move. Proceed to <strong>Step 3: Turn On Circuit Switch</strong>!</span>',
            "success"
          );
          renderUI();
        }
      }

      // 5. Tindak balas elektrolisis aktif (apabila suis tertutup)
      const isMolten = sim.modeId === "molten_pbbr2";
      if (sim.switchClosed && sim.assembled) {
        if (sim.elecProgress < 1.0) {
          sim.elecProgress = Math.min(1.0, sim.elecProgress + dt * 0.22);
        }

        const eLbl = actionArea.querySelector("#e3ElecLbl");
        const eBar = actionArea.querySelector("#e3ElecBar");
        if (eLbl) eLbl.textContent = `${Math.round(sim.elecProgress * 100)}%`;
        if (eBar) eBar.style.width = `${Math.round(sim.elecProgress * 100)}%`;

        if (isMolten) {
          crucible.setLeadDeposit(sim.elecProgress);
          // Wap perang kemerahan bromin naik dari anod!
          for (const f of fumePool) {
            f.progress = (f.progress + dt * 0.42) % 1.0;
            f.mesh.visible = true;
            const h = f.progress;
            f.mesh.position.set(
              CELL_X - 0.22 + f.driftX * (1 + h * 3.2),
              tripod.ringY + 0.56 + h * 1.45,
              CELL_Z + f.driftZ * (1 + h * 3.2)
            );
            const s = 0.5 + h * 1.65;
            f.mesh.scale.set(s, s, s);
            f.mesh.material.opacity = Math.sin(h * Math.PI) * 0.52;
          }
          bubblePool.forEach((b) => { b.mesh.visible = false; });
        } else {
          fumePool.forEach((f) => { f.mesh.visible = false; });
          const isCu = sim.modeId === "aq_cuso4";
          if (isCu) {
            cathodeRod.setCopperDeposit(sim.elecProgress);
            const blueCol = new THREE.Color(0x0284c7).lerp(new THREE.Color(0x7dd3fc), sim.elecProgress * 0.78);
            vessel.setElectrolyte(blueCol, 0.56 - sim.elecProgress * 0.14);
            anodeTube.setWaterColor(blueCol);
            anodeTube.setGasFraction(sim.elecProgress * 0.42);
          } else {
            // H₂SO₄ cair: Nisbah isi padu tepat 1 : 2 (Anod O₂ = 35%, Katod H₂ = 70%!)
            anodeTube.setGasFraction(sim.elecProgress * 0.35);
            cathodeTube.setGasFraction(sim.elecProgress * 0.70);
          }

          // Gelembung gas naik dalam tabung uji terbalik
          for (const b of bubblePool) {
            const activeSide = b.side === "anode" || !isCu;
            if (!activeSide) {
              b.mesh.visible = false;
              continue;
            }
            const speedBoost = !isCu && b.side === "cathode" ? 1.85 : 1.0; // 2x lebih banyak gelembung H₂ di katod!
            b.progress = (b.progress + dt * b.speed * speedBoost) % 1.0;
            b.mesh.visible = true;
            const rodX = CELL_X + (b.side === "anode" ? -0.36 : 0.36);
            const tubeTopWater = b.side === "anode"
              ? (2.05 - anodeTube.getGasFraction() * 1.35)
              : (2.05 - cathodeTube.getGasFraction() * 1.35);
            const y = 0.45 + b.progress * Math.max(0.25, tubeTopWater - 0.45);
            b.mesh.position.set(
              rodX + Math.cos(b.angle + elapsedTotal * 4) * 0.055,
              y,
              CELL_Z + Math.sin(b.angle + elapsedTotal * 4) * 0.055
            );
          }
        }

        if (sim.elecProgress >= 0.68 && sim.step === 3 && !unlockedStep4Once) {
          unlockedStep4Once = true;
          renderUI();
        }
      } else {
        bubblePool.forEach((b) => { b.mesh.visible = false; });
        fumePool.forEach((f) => { f.mesh.visible = false; });
        if (sim.elecProgress < 0.65) unlockedStep4Once = false;
      }

      autoHand.update(dt);
      updateLiveReadouts();
      controls.update();
      renderer.render(scene, camera);
    }

    // ==================== PEMULAAN ====================
    switchMode(sim.modeId, true);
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

  global.KIMIA_ELECTROLYSIS_3D = { mountElectrolysisLab3D };
})(window);
