/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Interaktif Eksperimen Wajib T5 Bab 1
   Sel Kimia Ringkas (Pasangan Logam Berlainan — Eksperimen 1A, SP 9.3.1)
   Kimia Tingkatan 5 KSSM — Bab 1: Keseimbangan Redoks
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const OrbitControls = THREE && THREE.OrbitControls;
  const APP = global.KIMIA_APPARATUS_3D;

  if (!THREE || !OrbitControls || !APP) {
    console.error("GalvanicLab3D: Three.js / OrbitControls / ApparatusLibrary belum dimuatkan.");
    return;
  }

  const {
    createStudioEnvironment,
    createLabBench,
    createBeaker,
    createWireTube,
    createVoltmeter,
    createSaltBridge,
    createAutoLabHand,
    createLabelSign,
    disposeObject3D
  } = APP;

  const METAL_PAIRS = [
    {
      id: "mg",
      symbol: "Mg",
      name: "Magnesium",
      nameEn: "Magnesium",
      saltFormula: "MgSO₄",
      saltName: "magnesium sulfat",
      saltNameEn: "magnesium sulphate",
      e0Metal: -2.38,
      e0Cu: +0.34,
      voltage: 2.72,
      metalHex: 0xe2e8f0,
      oxideHex: 0x64748b,
      solHex: 0xeef6ff,
      solOpacity: 0.36,
      cellNotation: "Mg(p/s) | Mg²⁺(ak/aq, 1.0 M) || Cu²⁺(ak/aq, 1.0 M) | Cu(p/s)",
      anodeHalf: "Mg(p/s) → Mg²⁺(ak/aq) + 2e⁻",
      cathodeHalf: "Cu²⁺(ak/aq) + 2e⁻ → Cu(p/s)",
      overallEq: "Mg(p/s) + Cu²⁺(ak/aq) → Mg²⁺(ak/aq) + Cu(p/s)"
    },
    {
      id: "zn",
      symbol: "Zn",
      name: "Zink",
      nameEn: "Zinc",
      saltFormula: "ZnSO₄",
      saltName: "zink sulfat",
      saltNameEn: "zinc sulphate",
      e0Metal: -0.76,
      e0Cu: +0.34,
      voltage: 1.10,
      metalHex: 0x94a3b8,
      oxideHex: 0x475569,
      solHex: 0xeef6ff,
      solOpacity: 0.36,
      cellNotation: "Zn(p/s) | Zn²⁺(ak/aq, 1.0 M) || Cu²⁺(ak/aq, 1.0 M) | Cu(p/s)",
      anodeHalf: "Zn(p/s) → Zn²⁺(ak/aq) + 2e⁻",
      cathodeHalf: "Cu²⁺(ak/aq) + 2e⁻ → Cu(p/s)",
      overallEq: "Zn(p/s) + Cu²⁺(ak/aq) → Zn²⁺(ak/aq) + Cu(p/s)"
    },
    {
      id: "fe",
      symbol: "Fe",
      name: "Ferum",
      nameEn: "Iron",
      saltFormula: "FeSO₄",
      saltName: "ferum(II) sulfat",
      saltNameEn: "iron(II) sulphate",
      e0Metal: -0.44,
      e0Cu: +0.34,
      voltage: 0.78,
      metalHex: 0x71717a,
      oxideHex: 0x78350f,
      solHex: 0x86efac,
      solOpacity: 0.48,
      cellNotation: "Fe(p/s) | Fe²⁺(ak/aq, 1.0 M) || Cu²⁺(ak/aq, 1.0 M) | Cu(p/s)",
      anodeHalf: "Fe(p/s) → Fe²⁺(ak/aq) + 2e⁻",
      cathodeHalf: "Cu²⁺(ak/aq) + 2e⁻ → Cu(p/s)",
      overallEq: "Fe(p/s) + Cu²⁺(ak/aq) → Fe²⁺(ak/aq) + Cu(p/s)"
    },
    {
      id: "pb",
      symbol: "Pb",
      name: "Plumbum",
      nameEn: "Lead",
      saltFormula: "Pb(NO₃)₂",
      saltName: "plumbum(II) nitrat",
      saltNameEn: "lead(II) nitrate",
      e0Metal: -0.13,
      e0Cu: +0.34,
      voltage: 0.47,
      metalHex: 0x64748b,
      oxideHex: 0x334155,
      solHex: 0xeef6ff,
      solOpacity: 0.36,
      cellNotation: "Pb(p/s) | Pb²⁺(ak/aq, 1.0 M) || Cu²⁺(ak/aq, 1.0 M) | Cu(p/s)",
      anodeHalf: "Pb(p/s) → Pb²⁺(ak/aq) + 2e⁻",
      cathodeHalf: "Cu²⁺(ak/aq) + 2e⁻ → Cu(p/s)",
      overallEq: "Pb(p/s) + Cu²⁺(ak/aq) → Pb²⁺(ak/aq) + Cu(p/s)"
    }
  ];

  const STEP_META = [
    { num: 1, short: 'Sel Setengah <em class="bi-en-inline">Half-Cells</em>', title: "Langkah 1: Sediakan Dua Sel Setengah (1.0 mol dm⁻³) / Step 1: Prepare Two Half-Cells (1.0 mol dm⁻³)", titleHtml: 'Langkah 1: Sediakan Dua Sel Setengah (1.0 mol dm⁻³)<span class="bi-en">Step 1: Prepare Two Half-Cells (1.0 mol dm⁻³)</span>' },
    { num: 2, short: 'Gosok &amp; Rendam <em class="bi-en-inline">Clean &amp; Dip</em>', title: "Langkah 2: Gosok Kepingan Logam dengan Kertas Pasir & Rendam / Step 2: Clean Metal Strips & Immerse", titleHtml: 'Langkah 2: Gosok Kepingan Logam dengan Kertas Pasir &amp; Rendam<span class="bi-en">Step 2: Clean Metal Strips with Sandpaper &amp; Immerse</span>' },
    { num: 3, short: 'Titian Garam <em class="bi-en-inline">Salt Bridge</em>', title: "Langkah 3: Lengkapkan Litar dengan Titian Garam (KNO₃) & Voltmeter / Step 3: Complete Circuit with Salt Bridge & Voltmeter", titleHtml: 'Langkah 3: Lengkapkan Litar dengan Titian Garam (KNO₃) &amp; Voltmeter<span class="bi-en">Step 3: Complete Circuit with Salt Bridge (KNO₃) &amp; Voltmeter</span>' },
    { num: 4, short: 'Perhati Voltan <em class="bi-en-inline">Observe</em>', title: "Langkah 4: Perhati Bacaan Voltmeter, Aliran Elektron & Perubahan Elektrod / Step 4: Observe Voltage & Electrodes", titleHtml: 'Langkah 4: Perhati Bacaan Voltmeter, Aliran Elektron &amp; Perubahan Elektrod<span class="bi-en">Step 4: Observe Voltmeter Reading, Electron Flow &amp; Electrode Changes</span>' },
    { num: 5, short: 'Siri Keupayaan E° <em class="bi-en-inline">E° Series</em>', title: "Langkah 5: Jadual Perbandingan & Siri Keupayaan Elektrod Piawai (E°) / Step 5: Comparison Table & Standard Electrode Potential (E°) Series", titleHtml: 'Langkah 5: Jadual Perbandingan &amp; Siri Keupayaan Elektrod Piawai (E°)<span class="bi-en">Step 5: Comparison Table &amp; Standard Electrode Potential (E°) Series</span>' }
  ];

  function createMetalStripMesh(symbol, metalHex, oxideHex, isCathode) {
    const group = new THREE.Group();
    const plateMat = new THREE.MeshStandardMaterial({
      color: oxideHex,
      roughness: 0.92,
      metalness: 0.14
    });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.55, 0.055), plateMat);
    plate.position.y = 0.78;
    plate.castShadow = true;
    group.add(plate);

    // Enapan kuprum perang pada katod Cu semasa sel beroperasi
    const cuDepMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.3,
      metalness: 0.8
    });
    const cuDeposit = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.82, 0.10), cuDepMat);
    cuDeposit.position.y = 0.44;
    cuDeposit.visible = false;
    group.add(cuDeposit);

    // Klip buaya di hujung atas kepingan logam
    const clipMat = new THREE.MeshStandardMaterial({ color: isCathode ? 0xdc2626 : 0x1d4ed8, roughness: 0.4 });
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.16), clipMat);
    clip.position.y = 1.56;
    group.add(clip);

    // Tag lencana logam
    const canvas = document.createElement("canvas");
    canvas.width = 220;
    canvas.height = 72;
    const ctx = canvas.getContext("2d");
    const tex = new THREE.CanvasTexture(canvas);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;

    const tagMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.25),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
    );
    tagMesh.position.set(0, 1.84, 0.08);
    group.add(tagMesh);

    function setLabel(sym, roleTxt) {
      ctx.clearRect(0, 0, 220, 72);
      ctx.fillStyle = isCathode ? "#991b1b" : "#1e3a8a";
      ctx.beginPath();
      ctx.roundRect(4, 4, 212, 64, 14);
      ctx.fill();
      ctx.strokeStyle = isCathode ? "#fca5a5" : "#93c5fd";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 24px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${roleTxt} ${sym}`, 110, 37);
      tex.needsUpdate = true;
    }

    let curMetalHex = metalHex;
    let curOxideHex = oxideHex;

    function configureMetal(sym, mHex, oHex) {
      curMetalHex = mHex;
      curOxideHex = oHex;
      setLabel(sym, isCathode ? "(+) KATOD/CAT" : "(−) ANOD/AN");
      setCleaned(false);
    }

    function setCleaned(cleaned) {
      plateMat.color.setHex(cleaned ? curMetalHex : curOxideHex);
      plateMat.roughness = cleaned ? 0.22 : 0.92;
      plateMat.metalness = cleaned ? 0.88 : 0.14;
    }

    function setReactionWear(frac) {
      const f = Math.max(0, Math.min(1, frac));
      if (!isCathode) {
        // Anod menipis akibat pengoksidaan (M -> M²⁺ + 2e⁻)
        plate.scale.set(1 - f * 0.42, 1, 1 - f * 0.35);
      } else {
        // Katod menebal dengan enapan perang kuprum (Cu²⁺ + 2e⁻ -> Cu)
        cuDeposit.visible = f > 0.04;
        cuDeposit.scale.set(0.85 + f * 0.35, 0.4 + f * 0.6, 0.65 + f * 0.85);
      }
    }

    configureMetal(symbol, metalHex, oxideHex);

    return {
      group,
      configureMetal,
      setCleaned,
      setReactionWear,
      wireAttachLocal: new THREE.Vector3(0, 1.62, 0)
    };
  }

  function mountGalvanicLab3D(container) {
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
            <p>Sila aktifkan Hardware Acceleration atau gunakan pelayar moden untuk menjalankan Simulasi Makmal 3D.<span class="bi-en">Please enable Hardware Acceleration or use a modern browser to run the 3D Lab Simulation.</span></p>
          </div>
        </div>
      `;
      return () => {};
    }

    // ==================== HTML / HUD ====================
    container.innerHTML = `
      <div class="sim-dark-stage tit3d-shell stack-md">
        <!-- Penukar 4 Pasangan Logam -->
        <div class="e3-mode-bar" role="tablist" aria-label="Pilih Pasangan Logam">
          ${METAL_PAIRS.map((p) => `
            <button type="button" class="btn btn-sm g3-pair-btn" data-pair="${p.id}" id="g3Pair_${p.id}">
              ⚡ ${p.symbol} – Cu (${p.name}${p.nameEn !== p.name ? ` <em class="bi-en-inline">${p.nameEn}</em>` : ""})
            </button>
          `).join("")}
        </div>

        <!-- Bar Atas Tajuk & Kamera -->
        <div class="tit3d-topbar">
          <div class="tit3d-title-wrap">
            <div class="tit3d-badges">
              <span class="hero-pill pill-lime">EKSPERIMEN WAJIB T5 BAB 1 • 3D <em class="bi-en-inline">COMPULSORY EXP. F5 CH.1</em></span>
              <span class="hero-pill pill-white" id="g3PairPill">Pasangan Mg – Cu</span>
              <span class="hero-pill pill-pink" id="g3StepBadge">Langkah 1 / 5</span>
            </div>
            <h4 class="tit3d-heading" id="g3MainTitle">Sel Kimia Ringkas: Pasangan Magnesium (Mg) – Kuprum (Cu)<span class="bi-en">Simple Voltaic Cell: Magnesium (Mg) – Copper (Cu) Pair</span></h4>
          </div>

          <div class="tit3d-cam-bar" role="group" aria-label="Pratetap Kamera 3D">
            <button type="button" class="btn btn-sm btn-brand g3-cam-btn active" data-cam="overview" id="g3CamOverview">
              🖥️ Pandangan Meja <em class="bi-en-inline">Bench View</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark g3-cam-btn" data-cam="voltmeter" id="g3CamVolt">
              📟 Zum Voltmeter <em class="bi-en-inline">Zoom Voltmeter</em>
            </button>
            <button type="button" class="btn btn-sm btn-dark g3-cam-btn" data-cam="electrodes" id="g3CamElec">
              ⚡ Zum Elektrod <em class="bi-en-inline">Zoom Electrodes</em>
            </button>
          </div>
        </div>

        <!-- Bar 5 Langkah KSSM -->
        <div class="tit3d-stepper e3-stepper-5" id="g3Stepper" aria-label="Prosedur 5 Langkah Sel Kimia"></div>

        <!-- Susun Atur Utama -->
        <div class="tit3d-layout">
          <!-- KIRI: Kanvas 3D + Readouts -->
          <div class="tit3d-viewport-col stack-sm">
            <div class="tit3d-viewport-wrap" id="g3ViewportWrap">
              <div class="tit3d-canvas-host" id="g3CanvasHost"></div>
              <div class="e3-fx-badge hidden" id="g3FxBadge"></div>
              <div class="tit3d-hover-tip hidden" id="g3HoverTip"></div>
              <div class="tit3d-orbit-hint">
                <span>🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik terus radas 3D atau guna butang kawalan<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Click 3D apparatus directly or use control buttons</span></span>
              </div>
            </div>

            <div class="readout-row three tit3d-readouts">
              <div class="readout-card">
                <span>VOLTAN SEL <em class="bi-en-inline">CELL VOLTAGE</em> (E°sel)</span>
                <strong id="g3VoltReadout" style="color:#94a3b8;">0.00 V</strong>
              </div>
              <div class="readout-card">
                <span>ARAH ALIRAN ELEKTRON <em class="bi-en-inline">ELECTRON FLOW</em></span>
                <strong id="g3FlowReadout" style="color:#94a3b8;">Tiada Aliran / No Flow</strong>
              </div>
              <div class="readout-card">
                <span>TITIAN GARAM <em class="bi-en-inline">SALT BRIDGE</em> (KNO₃)</span>
                <strong id="g3BridgeReadout" style="color:#fbbf24;">Belum Dipasang / Not Inserted</strong>
              </div>
            </div>
          </div>

          <!-- KANAN: Kawalan Langkah + Jadual Perbandingan 4 Pasangan -->
          <div class="tit3d-control-col stack-sm">
            <div class="tit3d-alert hidden" id="g3AlertBox" role="alert"></div>

            <div class="sim-subpanel tit3d-step-card stack-sm">
              <div class="tit3d-step-head">
                <span class="micro-label" style="color:#38bdf8;" id="g3StepKicker">PROSEDUR KSSM • LANGKAH 1</span>
                <h5 id="g3StepTitle" class="tit3d-step-title"></h5>
              </div>
              <p id="g3StepDesc" class="tit3d-step-desc"></p>
              <div id="g3ActionArea" class="stack-sm"></div>
            </div>

            <!-- Jadual Perbandingan 4 Pasangan Logam -->
            <div class="sim-subpanel stack-sm">
              <div class="tit3d-table-head">
                <div>
                  <span class="micro-label" style="color:#6ee7b7;">JADUAL KEPUTUSAN (EKSPERIMEN 1A • SP 9.3.1) <em class="bi-en-inline">RESULTS TABLE</em></span>
                  <div class="tit3d-table-sub">Bandingkan nilai voltan E°sel bagi semua 4 pasangan logam terhadap Kuprum<span class="bi-en">Compare cell voltage E°cell values for all 4 metal pairs against Copper</span></div>
                </div>
                <button type="button" class="btn btn-dark btn-sm" id="g3ResetAllBtn">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <div class="tit3d-table-wrap">
                <table class="tit3d-spm-table">
                  <thead>
                    <tr>
                      <th>Pasangan<span class="bi-en">Pair</span></th>
                      <th>Terminal (−)<span class="bi-en">Negative Term.</span></th>
                      <th>Terminal (+)<span class="bi-en">Positive Term.</span></th>
                      <th>Voltan / V<span class="bi-en">Voltage / V</span></th>
                    </tr>
                  </thead>
                  <tbody id="g3TableBody"></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Langkah 5: Rumusan Siri Keupayaan Elektrod Piawai (E°), Notasi Sel & Persamaan -->
        <div class="sim-subpanel tit3d-summary-card hidden" id="g3SummaryCard"></div>
      </div>
    `;

    // ==================== RUJUKAN DOM ====================
    const canvasHost = container.querySelector("#g3CanvasHost");
    const viewportWrap = container.querySelector("#g3ViewportWrap");
    const fxBadge = container.querySelector("#g3FxBadge");
    const hoverTip = container.querySelector("#g3HoverTip");
    const stepperEl = container.querySelector("#g3Stepper");
    const alertBox = container.querySelector("#g3AlertBox");
    const pairPill = container.querySelector("#g3PairPill");
    const mainTitle = container.querySelector("#g3MainTitle");
    const stepBadge = container.querySelector("#g3StepBadge");
    const stepKicker = container.querySelector("#g3StepKicker");
    const stepTitle = container.querySelector("#g3StepTitle");
    const stepDesc = container.querySelector("#g3StepDesc");
    const actionArea = container.querySelector("#g3ActionArea");
    const voltReadout = container.querySelector("#g3VoltReadout");
    const flowReadout = container.querySelector("#g3FlowReadout");
    const bridgeReadout = container.querySelector("#g3BridgeReadout");
    const tableBody = container.querySelector("#g3TableBody");
    const summaryCard = container.querySelector("#g3SummaryCard");
    const pairButtons = Array.from(container.querySelectorAll(".g3-pair-btn"));
    const camButtons = Array.from(container.querySelectorAll(".g3-cam-btn"));

    // ==================== ENJIN THREE.JS ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);
    scene.fog = new THREE.Fog(0x0b1324, 16, 34);

    const initW = Math.max(300, canvasHost.clientWidth || 640);
    const initH = Math.max(300, canvasHost.clientHeight || 460);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 60);
    camera.position.set(0.0, 3.85, 8.6);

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
    controls.target.set(0, 1.25, 0);
    controls.update();

    // ==================== SUSUNAN RADAS 3D ====================
    scene.add(createLabBench());

    // Bikar A (Sel Setengah Logam Anod — Kiri) & Bikar B (Sel Setengah CuSO₄ — Kanan)
    const BEAKER_X = 1.65;
    const beakerA = createBeaker("", "", 0xeef6ff);
    beakerA.group.position.set(-BEAKER_X, 0, 0.25);
    beakerA.group.scale.set(1.42, 1.35, 1.42);
    beakerA.setLiquidState(0, new THREE.Color(0xeef6ff), 0.36);
    scene.add(beakerA.group);

    const beakerB = createBeaker("", "", 0x0284c7);
    beakerB.group.position.set(BEAKER_X, 0, 0.25);
    beakerB.group.scale.set(1.42, 1.35, 1.42);
    beakerB.setLiquidState(0, new THREE.Color(0x0284c7), 0.62);
    scene.add(beakerB.group);

    // Papan label 3D beresolusi tinggi (512px) di hadapan Bikar A & Bikar B
    const placardA = createLabelSign("Bikar A / Beaker A: MgSO₄", "1.0 M (Anod / Anode −)", { width: 1.56, height: 0.40, borderColor: "#93c5fd" });
    placardA.mesh.position.set(-BEAKER_X, 0.24, 1.22);
    placardA.mesh.rotation.x = -0.38;
    scene.add(placardA.mesh);

    const placardB = createLabelSign("Bikar B / Beaker B: CuSO₄", "1.0 M (Katod / Cathode +)", { width: 1.56, height: 0.40, borderColor: "#38bdf8" });
    placardB.mesh.position.set(BEAKER_X, 0.24, 1.22);
    placardB.mesh.rotation.x = -0.38;
    scene.add(placardB.mesh);

    const setPlacardA = (l1, l2, acc) => placardA.setText(l1, l2, acc);
    const setPlacardB = (l1, l2, acc) => placardB.setText(l1, l2, acc);
    setPlacardB("Bikar B / Beaker B: CuSO₄", "1.0 M (Katod / Cathode +)", "#38bdf8");

    const signVoltmeter = createLabelSign("Voltmeter Digital / Voltmeter", "Voltan Sel / Cell Voltage (E°)", { width: 1.52, height: 0.36, borderColor: "#34d399" });
    signVoltmeter.mesh.position.set(0.0, 2.08, -1.55);
    scene.add(signVoltmeter.mesh);

    const signSandpaper = createLabelSign("Kertas Pasir / Sandpaper", "Gosok Oksida / Clean Oxide", { width: 1.22, height: 0.34, borderColor: "#f59e0b" });
    signSandpaper.mesh.position.set(0.0, 0.20, 1.88);
    signSandpaper.mesh.rotation.x = -0.44;
    scene.add(signSandpaper.mesh);

    const signBridge = createLabelSign("Titian Garam / Salt Bridge (KNO₃)", "Lengkap Litar / Complete Circuit", { width: 1.48, height: 0.36, borderColor: "#60a5fa" });
    signBridge.mesh.position.set(0.0, 0.22, 3.05);
    signBridge.mesh.rotation.x = -0.44;
    scene.add(signBridge.mesh);

    // Kepingan Elektrod Logam (Anod Kiri & Katod Cu Kanan)
    const ANODE_OUT_POS = new THREE.Vector3(-BEAKER_X - 0.34, 1.65, 0.25);
    const ANODE_IN_POS = new THREE.Vector3(-BEAKER_X - 0.34, 0.16, 0.25);
    const CATHODE_OUT_POS = new THREE.Vector3(BEAKER_X + 0.34, 1.65, 0.25);
    const CATHODE_IN_POS = new THREE.Vector3(BEAKER_X + 0.34, 0.16, 0.25);

    const anodeStrip = createMetalStripMesh("Mg", 0xe2e8f0, 0x64748b, false);
    anodeStrip.group.position.copy(ANODE_OUT_POS);
    scene.add(anodeStrip.group);

    const cathodeStrip = createMetalStripMesh("Cu", 0xd97706, 0x78350f, true);
    cathodeStrip.group.position.copy(CATHODE_OUT_POS);
    scene.add(cathodeStrip.group);

    // Kertas Pasir (Sandpaper) interaktif di hadapan tengah
    const SAND_REST_POS = new THREE.Vector3(0.0, 0.04, 1.42);
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.96, metalness: 0.0 });
    const sandpaper = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.42), sandMat);
    sandpaper.position.copy(SAND_REST_POS);
    sandpaper.castShadow = true;
    scene.add(sandpaper);

    // Voltmeter Digital di belakang tengah di atas pelantar kecil supaya jelas kelihatan
    const riser = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.65, 1.05),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.2 })
    );
    riser.position.set(0, 0.325, -1.55);
    riser.receiveShadow = true;
    scene.add(riser);

    const voltmeter = createVoltmeter();
    voltmeter.group.position.set(0, 0.65, -1.55);
    scene.add(voltmeter.group);

    // Titian Garam Tiub-U (KNO₃)
    const BRIDGE_REST_POS = new THREE.Vector3(0, 0.14, 2.25);
    const BRIDGE_IN_POS = new THREE.Vector3(0, 0.56, 0.25);
    const saltBridge = createSaltBridge(1.42, 1.32);
    saltBridge.group.position.copy(BRIDGE_REST_POS);
    saltBridge.group.rotation.x = Math.PI / 2;
    scene.add(saltBridge.group);

    // ==================== TANGAN MAKMAL BERSARUNG TANGAN 3D ====================
    const autoHand = createAutoLabHand(scene, { scale: 0.76, side: "right" });

    // Wayar penyambung + laluan lengkung elektron bercahaya
    const wiresGroup = new THREE.Group();
    scene.add(wiresGroup);

    let electronCurve = null;
    const electrons = [];
    const eGeo = new THREE.SphereGeometry(0.055, 12, 10);
    const eMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (let i = 0; i < 14; i++) {
      const em = new THREE.Mesh(eGeo, eMat);
      em.visible = false;
      scene.add(em);
      electrons.push({ mesh: em, t: i / 14 });
    }

    function rebuildCircuitWires(visible) {
      disposeObject3D(wiresGroup);
      while (wiresGroup.children.length) wiresGroup.remove(wiresGroup.children[0]);
      electronCurve = null;
      if (!visible) return;

      anodeStrip.group.updateMatrixWorld(true);
      cathodeStrip.group.updateMatrixWorld(true);
      voltmeter.group.updateMatrixWorld(true);

      const aTop = anodeStrip.wireAttachLocal.clone().applyMatrix4(anodeStrip.group.matrixWorld);
      const cTop = cathodeStrip.wireAttachLocal.clone().applyMatrix4(cathodeStrip.group.matrixWorld);
      const vNeg = voltmeter.negTermLocal.clone().applyMatrix4(voltmeter.group.matrixWorld);
      const vPos = voltmeter.posTermLocal.clone().applyMatrix4(voltmeter.group.matrixWorld);

      const ptsLeft = [
        aTop,
        new THREE.Vector3(aTop.x - 0.1, aTop.y + 0.55, aTop.z - 0.35),
        new THREE.Vector3(-1.2, 2.05, -0.75),
        new THREE.Vector3(vNeg.x - 0.15, vNeg.y + 0.2, vNeg.z + 0.3),
        vNeg
      ];
      const ptsRight = [
        vPos,
        new THREE.Vector3(vPos.x + 0.15, vPos.y + 0.2, vPos.z + 0.3),
        new THREE.Vector3(1.2, 2.05, -0.75),
        new THREE.Vector3(cTop.x + 0.1, cTop.y + 0.55, cTop.z - 0.35),
        cTop
      ];

      wiresGroup.add(createWireTube(ptsLeft, 0x2563eb)); // Wayar biru/hitam Anod (-) -> Voltmeter (-)
      wiresGroup.add(createWireTube(ptsRight, 0xdc2626)); // Wayar merah Voltmeter (+) -> Katod (+)

      // Laluan penuh elektron e⁻: Anod (-) -> Voltmeter -> Katod (+)
      electronCurve = new THREE.CatmullRomCurve3([
        ...ptsLeft,
        new THREE.Vector3(0, vNeg.y + 0.15, vNeg.z + 0.15),
        ...ptsRight
      ]);
    }

    // Objek klik raycast 3D
    const interactables = [
      { root: beakerA.group, action: "fill_cells", tip: "Bikar A (Elektrolit Anod 1.0 M) / Beaker A (Anode Electrolyte) — Klik untuk isi / Click to fill" },
      { root: beakerB.group, action: "fill_cells", tip: "Bikar B (Larutan CuSO₄ 1.0 M) / Beaker B (CuSO₄ Solution) — Klik untuk isi / Click to fill" },
      { root: sandpaper, action: "sand_electrodes", tip: "Kertas Pasir / Sandpaper — Klik untuk gosok lapisan oksida & rendam / Click to clean & dip" },
      { root: voltmeter.group, action: "wire_or_read", tip: "Voltmeter Digital / Digital Voltmeter — Klik untuk sambung wayar / baca voltan / Click to wire or read" },
      { root: saltBridge.group, action: "insert_bridge", tip: "Titian Garam (KNO₃) / Salt Bridge — Klik untuk lengkapkan litar / Click to insert" }
    ];

    // ==================== KEADAAN SIMULASI 5 LANGKAH ====================
    const sim = {
      pairId: "mg",
      recorded: { mg: null, zn: null, fe: null, pb: null },
      step: 1, // 1..5
      cellsFilled: false,
      electrodesCleaned: false,
      wiresConnected: false,
      bridgeInserted: false,
      wearProgress: 0.0,
      busyAnim: null,
      camPreset: "overview",
      camTransition: null
    };

    function getPair() {
      return METAL_PAIRS.find((p) => p.id === sim.pairId) || METAL_PAIRS[0];
    }

    // Daftar radas bagi tangan makmal 3D bersarung tangan
    autoHand.register(sandpaper, { offset: [0.22, 0.06, 0.10], rot: [0.22, 0.14, -0.08], pose: "grip", priority: 5 });
    autoHand.register(saltBridge.group, { offset: [0.42, 1.18, 0.06], rot: [0.10, 0.15, -0.06], pose: "grip", priority: 5 });
    autoHand.register(cathodeStrip.group, { offset: [0.16, 1.48, 0.06], rot: [0.08, 0.14, -0.04], pose: "pinch", priority: 3 });
    autoHand.register(voltmeter.group, { offset: [0.42, 0.22, 0.54], rot: [0.12, 0.14, -0.06], pose: "pinch", scale: 0.9, priority: 3 });

    // ==================== PRATETAP KAMERA (3 PRATETAP) ====================
    function getCameraPose(preset) {
      const aspect = camera.aspect || 1;
      const narrowBoost = aspect < 1.15 ? 1.18 / Math.max(0.72, aspect) : 1.0;

      if (preset === "voltmeter") {
        return {
          pos: new THREE.Vector3(0.0, 1.42, 0.72 * Math.min(1.22, narrowBoost)),
          target: new THREE.Vector3(0.0, 1.34, -1.15),
          fov: 28
        };
      }
      if (preset === "electrodes") {
        return {
          pos: new THREE.Vector3(0.0, 2.02, 4.85 * Math.min(1.22, narrowBoost)),
          target: new THREE.Vector3(0.0, 1.08, 0.25),
          fov: 35
        };
      }
      return {
        pos: new THREE.Vector3(0.0, 3.65, 8.6 * Math.min(1.28, narrowBoost)),
        target: new THREE.Vector3(0.0, 1.25, 0.05),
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
      fxTimer = setTimeout(() => fxBadge.classList.add("hidden"), 3200);
    }

    // ==================== TUKAR PASANGAN LOGAM ====================
    function selectPair(pairId, quiet = false) {
      if (sim.busyAnim) return;
      sim.pairId = pairId;
      const p = getPair();
      sim.step = 1;
      sim.cellsFilled = false;
      sim.electrodesCleaned = false;
      sim.wiresConnected = false;
      sim.bridgeInserted = false;
      sim.wearProgress = 0;

      setPlacardA(`Bikar A / Beaker A: ${p.saltFormula}`, "1.0 M (Anod / Anode −)", "#93c5fd");
      beakerA.setLiquidState(0, new THREE.Color(p.solHex), p.solOpacity);
      beakerB.setLiquidState(0, new THREE.Color(0x0284c7), 0.62);

      anodeStrip.configureMetal(p.symbol, p.metalHex, p.oxideHex);
      anodeStrip.setReactionWear(0);
      anodeStrip.group.position.copy(ANODE_OUT_POS);

      cathodeStrip.configureMetal("Cu", 0xd97706, 0x78350f);
      cathodeStrip.setReactionWear(0);
      cathodeStrip.group.position.copy(CATHODE_OUT_POS);

      sandpaper.position.copy(SAND_REST_POS);
      saltBridge.group.position.copy(BRIDGE_REST_POS);
      saltBridge.group.rotation.set(Math.PI / 2, 0, 0);
      rebuildCircuitWires(false);
      voltmeter.setTargetVoltage(0);
      electrons.forEach((e) => { e.mesh.visible = false; });

      setCameraPreset("overview");
      if (!quiet) {
        showAlert(`🔄 Pasangan ditukar ke <strong>${p.symbol} – Cu (${p.name} – Kuprum / ${p.nameEn} – Copper)</strong>. Mulakan Langkah 1: Sediakan dua sel setengah.<span class="bi-en">Pair switched. Start Step 1: Prepare two half-cells.</span>`, "info");
      }
      renderUI();
    }

    pairButtons.forEach((b) => b.addEventListener("click", () => selectPair(b.dataset.pair)));

    // ==================== ANIMASI PROSEDURAL ====================
    function runFillCellsAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const p = getPair();
      const colA = new THREE.Color(p.solHex);
      const colB = new THREE.Color(0x0284c7);

      sim.busyAnim = {
        t: 0,
        dur: 1.0,
        onUpdate(k) {
          beakerA.setLiquidState(k * 0.85, colA, p.solOpacity);
          beakerB.setLiquidState(k * 0.85, colB, 0.62);
        },
        onDone() {
          beakerA.setLiquidState(0.85, colA, p.solOpacity);
          beakerB.setLiquidState(0.85, colB, 0.62);
          sim.cellsFilled = true;
          sim.step = 2;
          showAlert(
            `✅ Bikar A (${p.saltFormula} 1.0 M) dan Bikar B (CuSO₄ 1.0 M) telah diisi! Teruskan ke <strong>Langkah 2</strong>: Klik <strong>Kertas Pasir</strong> untuk menggosok lapisan oksida pada kedua-dua elektrod.<span class="bi-en">Beaker A (${p.saltFormula} 1.0 M) and Beaker B (CuSO₄ 1.0 M) filled! Proceed to <strong>Step 2</strong>: Click <strong>Sandpaper</strong> to clean the oxide layer on both electrodes.</span>`,
            "success"
          );
          renderUI();
        }
      };
      renderUI();
    }

    function runSandAndImmerseAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      sim.busyAnim = {
        t: 0,
        dur: 1.85,
        onUpdate(k) {
          if (k < 0.35) {
            // Gosok kepingan logam kiri (Anod)
            const s = k / 0.35;
            sandpaper.position.set(ANODE_OUT_POS.x, ANODE_OUT_POS.y + 0.55 + Math.sin(s * Math.PI * 6) * 0.25, ANODE_OUT_POS.z + 0.14);
            if (s > 0.65) anodeStrip.setCleaned(true);
          } else if (k < 0.70) {
            // Gosok kepingan kuprum kanan (Katod)
            const s = (k - 0.35) / 0.35;
            sandpaper.position.set(CATHODE_OUT_POS.x, CATHODE_OUT_POS.y + 0.55 + Math.sin(s * Math.PI * 6) * 0.25, CATHODE_OUT_POS.z + 0.14);
            if (s > 0.65) cathodeStrip.setCleaned(true);
          } else {
            // Kembalikan kertas pasir & rendam kedua-dua elektrod ke dalam larutan!
            const s = (k - 0.70) / 0.30;
            sandpaper.position.lerpVectors(new THREE.Vector3(CATHODE_OUT_POS.x, 1.5, 0.4), SAND_REST_POS, s);
            anodeStrip.group.position.lerpVectors(ANODE_OUT_POS, ANODE_IN_POS, s);
            cathodeStrip.group.position.lerpVectors(CATHODE_OUT_POS, CATHODE_IN_POS, s);
          }
        },
        onDone() {
          sandpaper.position.copy(SAND_REST_POS);
          anodeStrip.setCleaned(true);
          cathodeStrip.setCleaned(true);
          anodeStrip.group.position.copy(ANODE_IN_POS);
          cathodeStrip.group.position.copy(CATHODE_IN_POS);
          sim.electrodesCleaned = true;
          sim.step = 3;
          showAlert(
            '✨ Lapisan oksida telah dibersihkan sehingga berkilat dan kedua-dua elektrod direndam! Teruskan ke <strong>Langkah 3</strong>: Sambungkan wayar voltmeter dan masukkan <strong>Titian Garam (KNO₃)</strong>.<span class="bi-en">Oxide layer cleaned until shiny and both electrodes immersed! Proceed to <strong>Step 3</strong>: Connect voltmeter wires and insert the <strong>Salt Bridge (KNO₃)</strong>.</span>',
            "success"
          );
          renderUI();
        }
      };
      renderUI();
    }

    function runInsertSaltBridgeAnim() {
      if (sim.busyAnim) return;
      hideAlert();
      const startP = saltBridge.group.position.clone();
      const arcTop = new THREE.Vector3(0, 2.25, 0.85);

      sim.busyAnim = {
        t: 0,
        dur: 1.1,
        onUpdate(k) {
          if (k < 0.5) {
            const u = k / 0.5;
            saltBridge.group.position.lerpVectors(startP, arcTop, u);
            saltBridge.group.rotation.x = THREE.MathUtils.lerp(Math.PI / 2, 0, u);
          } else {
            const u = (k - 0.5) / 0.5;
            saltBridge.group.position.lerpVectors(arcTop, BRIDGE_IN_POS, u);
            saltBridge.group.rotation.x = 0;
          }
        },
        onDone() {
          saltBridge.group.position.copy(BRIDGE_IN_POS);
          saltBridge.group.rotation.set(0, 0, 0);
          sim.bridgeInserted = true;
          if (!sim.wiresConnected) {
            sim.wiresConnected = true;
            rebuildCircuitWires(true);
          }
          const p = getPair();
          voltmeter.setTargetVoltage(p.voltage);
          sim.step = 4;
          showFx(`⚡ VOLTAN SEL / CELL VOLTAGE E° (${p.symbol}–Cu) = +${p.voltage.toFixed(2)} V!`, "#34d399");
          showAlert(
            `⚡ <strong>Litar lengkap dengan Titian Garam (KNO₃)!</strong> Voltmeter menunjukkan <strong>+${p.voltage.toFixed(2)} V</strong>. Perhatikan elektron mengalir dari <strong>${p.symbol} (Anod −) → Cu (Katod +)</strong>!<span class="bi-en"><strong>Circuit complete with Salt Bridge (KNO₃)!</strong> Voltmeter shows <strong>+${p.voltage.toFixed(2)} V</strong>. Observe electrons flowing from <strong>${p.symbol} (Anode −) → Cu (Cathode +)</strong>!</span>`,
            "success"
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

      if (actionId === "fill_cells") {
        if (sim.step !== 1) return showAlert('ℹ️ Kedua-dua bikar sel setengah sudah diisi.<span class="bi-en">Both half-cell beakers are already filled.</span>', "info");
        autoHand.pulse(beakerA.group, 1.0, { offset: [0.48, 0.82, 0.10], pose: "grip" });
        runFillCellsAnim();
        return;
      }

      if (actionId === "sand_electrodes") {
        if (sim.step < 2) return showAlert('⛔ Sila lengkapkan <strong>Langkah 1</strong>: Isi larutan elektrolit ke dalam Bikar A &amp; Bikar B terlebih dahulu!<span class="bi-en">Please complete <strong>Step 1</strong>: Fill electrolyte solutions into Beaker A &amp; Beaker B first!</span>', "error");
        if (sim.step > 2) return showAlert('ℹ️ Elektrod sudah digosok berkilat dan direndam.<span class="bi-en">Electrodes are already polished shiny and immersed.</span>', "info");
        runSandAndImmerseAnim();
        return;
      }

      if (actionId === "wire_or_read") {
        if (sim.step < 3) return showAlert(`⛔ Lengkapkan <strong>Langkah ${sim.step}</strong> terlebih dahulu sebelum menyambungkan voltmeter!<span class="bi-en">Complete <strong>Step ${sim.step}</strong> first before connecting the voltmeter!</span>`, "error");
        if (!sim.wiresConnected) {
          sim.wiresConnected = true;
          rebuildCircuitWires(true);
          autoHand.pulse(voltmeter.group, 1.05);
          showAlert(
            '🔌 Wayar voltmeter telah disambungkan, tetapi bacaan masih <strong>0.00 V</strong>! Cuba masukkan <strong>Titian Garam (KNO₃)</strong> untuk melengkapkan litar.<span class="bi-en">Voltmeter wires connected, but the reading is still <strong>0.00 V</strong>! Try inserting the <strong>Salt Bridge (KNO₃)</strong> to complete the circuit.</span>',
            "info"
          );
          renderUI();
          return;
        }
        if (!sim.bridgeInserted) {
          // SEKATAN WAJIB KSSM: Halang bacaan voltan sebelum titian garam dipasang!
          return showAlert(
            '⛔ <strong>Titian garam diperlukan untuk melengkapkan litar dan membenarkan pergerakan ion!</strong> Tanpa titian garam, litar adalah terbuka dan bacaan voltmeter kekal 0.00 V.<span class="bi-en"><strong>A salt bridge is required to complete the circuit and allow ion movement!</strong> Without the salt bridge, the circuit is open and the voltmeter reading remains 0.00 V.</span>',
            "error"
          );
        }
        setCameraPreset("voltmeter");
        return;
      }

      if (actionId === "insert_bridge") {
        if (sim.step < 3) return showAlert(`⛔ Sila lengkapkan <strong>Langkah ${sim.step}</strong> (sediakan sel setengah &amp; gosok elektrod) terlebih dahulu!<span class="bi-en">Please complete <strong>Step ${sim.step}</strong> (prepare half-cells &amp; clean electrodes) first!</span>`, "error");
        if (sim.bridgeInserted) return showAlert('ℹ️ Titian garam (KNO₃) sudah dipasang.<span class="bi-en">Salt bridge (KNO₃) is already inserted.</span>', "info");
        runInsertSaltBridgeAnim();
      }
    }

    function recordCurrentPair() {
      const p = getPair();
      sim.recorded[p.id] = {
        pair: `${p.symbol} – Cu`,
        anode: `${p.symbol} (E° = ${p.e0Metal.toFixed(2)} V)`,
        cathode: "Cu (E° = +0.34 V)",
        voltage: p.voltage
      };
      sim.step = 5;
      showAlert(
        `✅ Bacaan pasangan <strong>${p.symbol} – Cu (+${p.voltage.toFixed(2)} V)</strong> telah direkodkan! Pilih pasangan logam lain di atas untuk melengkapkan semua 4 pasangan dan semak Susunan Siri Keupayaan Elektrod Piawai (E°) di bawah.<span class="bi-en">Reading for pair <strong>${p.symbol} – Cu (+${p.voltage.toFixed(2)} V)</strong> recorded! Choose another metal pair above to complete all 4 pairs and check the Standard Electrode Potential (E°) Series order below.</span>`,
        "success"
      );
      renderUI();
    }

    function resetAll() {
      sim.recorded = { mg: null, zn: null, fe: null, pb: null };
      selectPair("mg", true);
      showAlert('🔄 Semua data 4 pasangan logam telah ditetapkan semula.<span class="bi-en">All data for the 4 metal pairs has been reset.</span>', "info");
    }

    container.querySelector("#g3ResetAllBtn").addEventListener("click", resetAll);

    // ==================== KEMAS KINI READOUTS, JADUAL & RUMUSAN ====================
    function updateLiveReadouts() {
      const p = getPair();
      const v = voltmeter.getVoltage();
      voltReadout.textContent = v > 0.01 ? `+${v.toFixed(2)} V` : "0.00 V";
      voltReadout.style.color = v > 0.01 ? "#34d399" : "#94a3b8";

      if (sim.bridgeInserted && sim.wiresConnected) {
        flowReadout.textContent = `${p.symbol} (−) → Cu (+)`;
        flowReadout.style.color = "#38bdf8";
        bridgeReadout.textContent = "Dipasang / Inserted";
        bridgeReadout.style.color = "#34d399";
      } else {
        flowReadout.textContent = "Tiada Aliran / No Flow";
        flowReadout.style.color = "#94a3b8";
        bridgeReadout.textContent = "Belum Dipasang / Not Inserted";
        bridgeReadout.style.color = "#fbbf24";
      }
    }

    function renderTableAndSummary() {
      tableBody.innerHTML = METAL_PAIRS.map((p) => {
        const rec = sim.recorded[p.id];
        const isCur = p.id === sim.pairId;
        return `
          <tr class="${rec ? "tit3d-vol-row" : ""}" style="${isCur ? "outline:1.5px solid #38bdf8;" : ""}">
            <td><strong>${p.symbol} – Cu</strong></td>
            <td>${rec ? `${p.symbol} (Anod / Anode)` : "—"}</td>
            <td>${rec ? "Cu (Katod / Cathode)" : "—"}</td>
            <td>${rec ? `+${rec.voltage.toFixed(2)}` : "—"}</td>
          </tr>
        `;
      }).join("");

      const recordedCount = METAL_PAIRS.filter((p) => !!sim.recorded[p.id]).length;
      const showSum = sim.step === 5 || recordedCount >= 1;
      summaryCard.classList.toggle("hidden", !showSum);
      if (!showSum) return;

      const cur = getPair();
      const nextUnrecorded = METAL_PAIRS.find((p) => !sim.recorded[p.id]);

      summaryCard.innerHTML = `
        <div class="tit3d-sum-head">
          <div>
            <span class="hero-pill pill-lime">LANGKAH 5 • SIRI KEUPAYAAN ELEKTROD PIAWAI (E°) &amp; NOTASI SEL KSSM <em class="bi-en-inline">STEP 5 • STANDARD ELECTRODE POTENTIAL (E°) SERIES &amp; CELL NOTATION</em></span>
            <h4 style="margin-top:0.35rem;color:#f8fafc;">Perbandingan Voltan Sel &amp; Kereaktifan Logam (${recordedCount}/4 Pasangan Direkod)<span class="bi-en">Comparison of Cell Voltage &amp; Metal Reactivity (${recordedCount}/4 Pairs Recorded)</span></h4>
          </div>
          <div class="btn-row">
            ${nextUnrecorded ? `<button type="button" class="btn btn-lime btn-sm" id="g3TryNextBtn">▶ Uji Pasangan ${nextUnrecorded.symbol} – Cu <em class="bi-en-inline">Test Pair</em></button>` : ""}
          </div>
        </div>

        <div class="tit3d-sum-box" style="margin-top:0.7rem;border-color:rgba(56,189,248,0.45);">
          <strong class="tit3d-sum-kicker" style="color:#38bdf8;">📊 Siri Keupayaan Elektrod Piawai (Nilai E° Semakin Positif / Kekuatan Agen Penurunan Menurun)<span class="bi-en">Standard Electrode Potential Series (E° Value Becomes More Positive / Reducing Agent Strength Decreases)</span></strong>
          <div class="g3-series-row">
            <span class="g3-sbadge"><strong>Mg</strong><small>−2.38 V</small></span>
            <span class="g3-arrow">→</span>
            <span class="g3-sbadge"><strong>Zn</strong><small>−0.76 V</small></span>
            <span class="g3-arrow">→</span>
            <span class="g3-sbadge"><strong>Fe</strong><small>−0.44 V</small></span>
            <span class="g3-arrow">→</span>
            <span class="g3-sbadge"><strong>Pb</strong><small>−0.13 V</small></span>
            <span class="g3-arrow">→</span>
            <span class="g3-sbadge cu"><strong>Cu</strong><small>+0.34 V</small></span>
          </div>
          <p style="margin-top:0.45rem;">Semakin besar perbezaan nilai keupayaan elektrod piawai (E°) antara dua logam, <strong>semakin tinggi bacaan voltan sel (E°sel)</strong>: <strong>Mg–Cu (+2.72 V) &gt; Zn–Cu (+1.10 V) &gt; Fe–Cu (+0.78 V) &gt; Pb–Cu (+0.47 V)</strong>.<span class="bi-en">The greater the difference in standard electrode potential (E°) values between two metals, the <strong>higher the cell voltage reading (E°cell)</strong>.</span></p>
        </div>

        <div class="grid-2" style="margin-top:0.65rem;">
          <div class="eq-box" style="margin:0;">
            <span class="micro-label" style="color:#6ee7b7;display:block;margin-bottom:0.2rem;">NOTASI SEL &amp; E°sel <em class="bi-en-inline">CELL NOTATION &amp; E°cell</em> (${cur.symbol} – Cu)</span>
            <strong style="font-family:var(--font-mono);font-size:0.84rem;color:#f8fafc;">${cur.cellNotation}</strong>
            <div style="margin-top:0.28rem;font-family:var(--font-mono);font-size:0.8rem;color:#93c5fd;">
              E°sel = E°katod − E°anod = (+0.34) − (${cur.e0Metal.toFixed(2)}) = <strong>+${cur.voltage.toFixed(2)} V</strong>
            </div>
          </div>
          <div class="eq-box" style="margin:0;">
            <span class="micro-label" style="color:#38bdf8;display:block;margin-bottom:0.2rem;">PERSAMAAN SETENGAH &amp; ION <em class="bi-en-inline">HALF &amp; IONIC EQUATIONS</em> (${cur.symbol} – Cu)</span>
            <div style="font-family:var(--font-mono);font-size:0.8rem;color:#e2e8f0;line-height:1.55;">
              Anod (−) <em class="bi-en-inline">Anode</em>: ${cur.anodeHalf}<br/>
              Katod (+) <em class="bi-en-inline">Cathode</em>: ${cur.cathodeHalf}<br/>
              <strong style="color:#6ee7b7;">Ion: ${cur.overallEq}</strong>
            </div>
          </div>
        </div>

        <div class="tit3d-tip-strip">
          <strong>🎯 Tip Skor A+ SPM <em class="bi-en-inline">SPM A+ Tip</em>:</strong>
          (1) Logam dengan nilai <strong>E° lebih negatif</strong> bertindak sebagai <strong>terminal negatif (anod)</strong> — mengalami pengoksidaan (menderma elektron, kepingan logam menipis).
          (2) Elektron mengalir melalui litar luar dari <strong>anod (−) ke katod (+)</strong>.
          (3) <strong>Titian garam (KNO₃)</strong> melengkapkan litar dan membenarkan pengaliran ion bagi mengekalkan keseimbangan elektrik dalam kedua-dua sel setengah.
          <span class="bi-en">(1) Metal with a <strong>more negative E° value</strong> acts as the <strong>negative terminal (anode)</strong> — undergoes oxidation (donates electrons, metal strip becomes thinner). (2) Electrons flow through the external circuit from <strong>anode (−) to cathode (+)</strong>. (3) The <strong>salt bridge (KNO₃)</strong> completes the circuit and allows the flow of ions to maintain electrical neutrality in both half-cells.</span>
        </div>
      `;

      const nxtBtn = summaryCard.querySelector("#g3TryNextBtn");
      if (nxtBtn && nextUnrecorded) nxtBtn.addEventListener("click", () => selectPair(nextUnrecorded.id));
    }

    // ==================== PAPAR UI MENGIKUT LANGKAH ====================
    function renderUI() {
      const p = getPair();
      const meta = STEP_META[sim.step - 1];

      pairButtons.forEach((b) => {
        const act = b.dataset.pair === sim.pairId;
        const done = !!sim.recorded[b.dataset.pair];
        b.classList.toggle("btn-brand", act);
        b.classList.toggle("btn-dark", !act);
        const def = METAL_PAIRS.find((x) => x.id === b.dataset.pair);
        b.innerHTML = `${done ? "✓" : "⚡"} ${def.symbol} – Cu (${def.name}${def.nameEn !== def.name ? ` <em class="bi-en-inline">${def.nameEn}</em>` : ""})`;
      });

      pairPill.innerHTML = `Pasangan ${p.symbol} – Cu <em class="bi-en-inline">${p.symbol} – Cu Pair</em>`;
      mainTitle.innerHTML = `Sel Kimia Ringkas: Pasangan ${p.name} (${p.symbol}) – Kuprum (Cu)<span class="bi-en">Simple Voltaic Cell: ${p.nameEn} (${p.symbol}) – Copper (Cu) Pair</span>`;
      stepBadge.textContent = `Langkah / Step ${sim.step} / 5`;
      stepKicker.textContent = `PROSEDUR KSSM • LANGKAH / STEP ${sim.step} / 5`;
      stepTitle.innerHTML = meta.titleHtml;

      stepperEl.innerHTML = STEP_META.map((s) => {
        const cls = s.num < sim.step || (s.num === 5 && !!sim.recorded[p.id]) ? "done" : s.num === sim.step ? "active" : "locked";
        return `
          <div class="tit3d-step-chip ${cls}" title="${s.title}">
            <span class="tit3d-snum">${cls === "done" ? "✓" : s.num}</span>
            <span class="tit3d-slabel">${s.short}</span>
          </div>
        `;
      }).join("");

      const busyDis = sim.busyAnim ? "disabled" : "";
      let descTxt = "";
      let html = "";

      if (sim.step === 1) {
        descTxt = `Isikan Bikar A dengan larutan ${p.saltName} (${p.saltFormula}) 1.0 mol dm⁻³ dan Bikar B dengan larutan kuprum(II) sulfat (CuSO₄) 1.0 mol dm⁻³.<span class="bi-en">Fill Beaker A with 1.0 mol dm⁻³ ${p.saltNameEn} (${p.saltFormula}) solution and Beaker B with 1.0 mol dm⁻³ copper(II) sulphate (CuSO₄) solution.</span>`;
        html = `
          <button type="button" id="g3FillBtn" class="btn btn-lime" ${busyDis}>
            🧪 Isi Bikar A (${p.saltFormula} 1.0 M) &amp; Bikar B (CuSO₄ 1.0 M) <em class="bi-en-inline">Fill Beakers A &amp; B</em>
          </button>
        `;
      } else if (sim.step === 2) {
        descTxt = `Klik Kertas Pasir untuk menggosok lapisan oksida pada permukaan kepingan ${p.name} (${p.symbol}) dan kepingan Kuprum (Cu) sehingga berkilat, lalu rendam ke dalam elektrolit masing-masing.<span class="bi-en">Click Sandpaper to clean the oxide layer on the surface of the ${p.nameEn} (${p.symbol}) strip and Copper (Cu) strip until shiny, then immerse them into their respective electrolytes.</span>`;
        html = `
          <button type="button" id="g3SandBtn" class="btn btn-lime" ${busyDis}>
            ✨ Gosok Kepingan ${p.symbol} &amp; Cu dengan Kertas Pasir lalu Rendam <em class="bi-en-inline">Clean &amp; Immerse</em>
          </button>
        `;
      } else if (sim.step === 3) {
        descTxt = 'Sambungkan wayar penyambung ke voltmeter digital dan masukkan titian garam (tiub-U berisi agar-agar KNO₃) merentangi kedua-dua bikar untuk melengkapkan litar.<span class="bi-en">Connect the connecting wires to the digital voltmeter and insert the salt bridge (U-tube filled with KNO₃ agar) across both beakers to complete the circuit.</span>';
        html = `
          <div class="btn-row">
            ${!sim.wiresConnected ? `<button type="button" id="g3WireBtn" class="btn btn-brand" ${busyDis}>🔌 3A. Sambungkan Wayar Voltmeter <em class="bi-en-inline">Connect Wires</em></button>` : `<button type="button" id="g3ReadNoBridgeBtn" class="btn btn-dark btn-sm" ${busyDis}>📟 Cuba Baca Voltan (Tanpa Titian) <em class="bi-en-inline">Try Read Without Bridge</em></button>`}
            <button type="button" id="g3BridgeBtn" class="btn btn-lime" ${busyDis}>🌉 ${sim.wiresConnected ? "3B. " : ""}Masukkan Titian Garam (KNO₃) <em class="bi-en-inline">Insert Salt Bridge</em></button>
          </div>
        `;
      } else if (sim.step === 4) {
        descTxt = `Litar lengkap! Perhatikan bacaan voltmeter (+${p.voltage.toFixed(2)} V), aliran elektron dari ${p.symbol} (−) ke Cu (+), kepingan ${p.symbol} semakin menipis dan enapan kuprum perang menebal pada katod Cu.<span class="bi-en">Circuit complete! Observe the voltmeter reading (+${p.voltage.toFixed(2)} V), electron flow from ${p.symbol} (−) to Cu (+), the ${p.symbol} strip becoming thinner, and brown copper deposit thickening on the Cu cathode.</span>`;
        html = `
          <div class="tit3d-substep-ok">⚡ E°sel / E°cell (${p.symbol} – Cu) = <strong>+${p.voltage.toFixed(2)} V</strong> | Anod (−): ${p.symbol} | Katod (+): Cu</div>
          <div class="btn-row">
            <button type="button" id="g3RecordBtn" class="btn btn-lime">📝 Rekod Bacaan ke Jadual <em class="bi-en-inline">Record Reading</em></button>
            <button type="button" id="g3ZoomVoltQuick" class="btn btn-brand btn-sm">📟 Zum Voltmeter <em class="bi-en-inline">Zoom Voltmeter</em></button>
          </div>
        `;
      } else {
        const nxt = METAL_PAIRS.find((x) => !sim.recorded[x.id]);
        descTxt = 'Bacaan telah direkodkan! Uji kesemua 4 pasangan logam (Mg–Cu, Zn–Cu, Fe–Cu, Pb–Cu) dan semak Siri Keupayaan Elektrod Piawai (E°) serta notasi sel di bawah.<span class="bi-en">Reading recorded! Test all 4 metal pairs (Mg–Cu, Zn–Cu, Fe–Cu, Pb–Cu) and review the Standard Electrode Potential (E°) Series and cell notation below.</span>';
        html = `
          <div class="tit3d-substep-ok">🎉 Pasangan ${p.symbol} – Cu (+${p.voltage.toFixed(2)} V) telah direkodkan dalam jadual!<span class="bi-en">Pair ${p.symbol} – Cu (+${p.voltage.toFixed(2)} V) recorded in table!</span></div>
          <div class="btn-row">
            ${nxt ? `<button type="button" id="g3NextPairBtn" class="btn btn-lime">▶ Uji Pasangan Seterusnya: ${nxt.symbol} – Cu <em class="bi-en-inline">Test Next Pair</em></button>` : ""}
            <button type="button" id="g3ScrollSumBtn" class="btn btn-brand btn-sm">📊 Lihat Siri Keupayaan E° &amp; Notasi Sel <em class="bi-en-inline">View E° Series &amp; Notation</em></button>
          </div>
        `;
      }

      stepDesc.innerHTML = descTxt;
      actionArea.innerHTML = html;

      const bFill = actionArea.querySelector("#g3FillBtn");
      if (bFill) bFill.addEventListener("click", () => handleAction("fill_cells"));

      const bSand = actionArea.querySelector("#g3SandBtn");
      if (bSand) bSand.addEventListener("click", () => handleAction("sand_electrodes"));

      const bWire = actionArea.querySelector("#g3WireBtn");
      if (bWire) bWire.addEventListener("click", () => handleAction("wire_or_read"));

      const bNoB = actionArea.querySelector("#g3ReadNoBridgeBtn");
      if (bNoB) bNoB.addEventListener("click", () => handleAction("wire_or_read"));

      const bBr = actionArea.querySelector("#g3BridgeBtn");
      if (bBr) bBr.addEventListener("click", () => handleAction("insert_bridge"));

      const bRec = actionArea.querySelector("#g3RecordBtn");
      if (bRec) bRec.addEventListener("click", recordCurrentPair);

      const bZV = actionArea.querySelector("#g3ZoomVoltQuick");
      if (bZV) bZV.addEventListener("click", () => setCameraPreset("voltmeter"));

      const bNxt = actionArea.querySelector("#g3NextPairBtn");
      if (bNxt) {
        const nxt = METAL_PAIRS.find((x) => !sim.recorded[x.id]);
        if (nxt) bNxt.addEventListener("click", () => selectPair(nxt.id));
      }

      const bScr = actionArea.querySelector("#g3ScrollSumBtn");
      if (bScr) bScr.addEventListener("click", () => summaryCard.scrollIntoView({ behavior: "smooth", block: "nearest" }));

      beakerA.setHighlight(sim.step === 1);
      beakerB.setHighlight(sim.step === 1);
      sandMat.emissive = new THREE.Color(sim.step === 2 ? 0xf59e0b : 0x000000);
      sandMat.emissiveIntensity = sim.step === 2 ? 0.45 : 0;
      saltBridge.setHighlight(sim.step === 3 && !sim.bridgeInserted);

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
        const k = Math.min(1, ba.t / ba.dur);
        ba.onUpdate(k, dt);
        if (k >= 1) {
          const doneFn = ba.onDone;
          sim.busyAnim = null;
          doneFn();
        }
      }

      voltmeter.updateDisplay(dt);

      // Aliran zarah elektron bercahaya + penipisan anod + penebalan kuprum katod
      if (sim.bridgeInserted && sim.wiresConnected && electronCurve) {
        const p = getPair();
        const flowSpeed = 0.14 + (p.voltage / 2.72) * 0.28;
        for (const e of electrons) {
          e.t = (e.t + dt * flowSpeed) % 1.0;
          e.mesh.visible = true;
          electronCurve.getPointAt(e.t, e.mesh.position);
        }
        if (sim.wearProgress < 1.0) {
          sim.wearProgress = Math.min(1.0, sim.wearProgress + dt * 0.18);
          anodeStrip.setReactionWear(sim.wearProgress);
          cathodeStrip.setReactionWear(sim.wearProgress);
          const fadedCu = new THREE.Color(0x0284c7).lerp(new THREE.Color(0x38bdf8), sim.wearProgress * 0.55);
          beakerB.setLiquidState(0.85, fadedCu, 0.62 - sim.wearProgress * 0.12);
        }
      } else {
        electrons.forEach((e) => { e.mesh.visible = false; });
      }

      autoHand.update(dt);
      updateLiveReadouts();
      controls.update();
      renderer.render(scene, camera);
    }

    // ==================== PEMULAAN ====================
    selectPair("mg", true);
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

  global.KIMIA_GALVANIC_3D = { mountGalvanicLab3D };
})(window);
