/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T5 Bab 1 (SP 9.1.1)
   Pemindahan Elektron pada Suatu Jarak (Tiub-U — Aktiviti Makmal 1A):
     • Lengan Kiri (Terminal Negatif / Anod): FeSO₄ (hijau muda → kuning/perang Fe³⁺)
     • Lengan Kanan (Terminal Positif / Katod): KMnO₄ berasid (ungu → tidak berwarna Mn²⁺)
     • Titian Elektrolit: Asid sulfurik cair, H₂SO₄
     • Ujian Pengesahan Fe³⁺: Larutan NaOH → mendakan perang Fe(OH)₃
   Sifar fail .glb luaran & sifar geometri radas kaca baharu — guna semula terus
   daripada ApparatusLibrary (window.KIMIA_APPARATUS_3D).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.55, 2.95, 8.15], target: [0.50, 2.05, 0.0] },
    utube: { pos: [-0.35, 2.05, 4.35], target: [-0.35, 1.72, 0.0] },
    galvo: { pos: [-0.35, 3.82, 1.85], target: [-0.35, 3.65, -0.62] },
    confirm: { pos: [2.62, 1.55, 3.15], target: [2.55, 1.02, 0.05] }
  };

  function injectStyles() {
    if (document.getElementById("utr3d-styles")) return;
    const s = document.createElement("style");
    s.id = "utr3d-styles";
    s.textContent = `
      .utr3d-shell { background: linear-gradient(160deg,#0b1324 0%,#121d36 55%,#0f172a 100%); border: 1px solid rgba(168,85,247,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .utr3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .utr3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(168,85,247,0.18); border: 1px solid rgba(192,132,252,0.52); color: #e9d5ff; }
      .utr3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .utr3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .utr3d-cam-btn.active { background: linear-gradient(135deg,#7c3aed,#a855f7); border-color: #d8b4fe; color: #fff; }
      .utr3d-grid { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .utr3d-grid { grid-template-columns: 1fr; } }
      .utr3d-stage { position: relative; width: 100%; height: 475px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e2e4f 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .utr3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .utr3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 7px 10px; font-size: 0.71rem; pointer-events: none; max-width: 220px; }
      .utr3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.92); border: 1px solid rgba(192,132,252,0.5); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 225px; }
      .utr3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .utr3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .utr3d-steps { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 5px; }
      .utr3d-step-tag { text-align: center; font-size: 0.66rem; font-weight: 800; padding: 5px 4px; border-radius: 8px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.2); }
      .utr3d-step-tag.active { background: rgba(168,85,247,0.24); color: #e9d5ff; border-color: rgba(192,132,252,0.65); }
      .utr3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .utr3d-card { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .utr3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .utr3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.48; }
      .utr3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: transform 0.12s ease; }
      .utr3d-btn:hover:not(:disabled) { transform: translateY(-1px); }
      .utr3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .utr3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .utr3d-btn-purple { background: linear-gradient(135deg,#7c3aed,#a855f7); color: #fff; }
      .utr3d-btn-emerald { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .utr3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .utr3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .utr3d-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .utr3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .utr3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .utr3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .utr3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .utr3d-obs-list { margin: 8px 0 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 0.74rem; }
      .utr3d-obs-list li { background: rgba(30,41,59,0.72); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 6px 8px; color: #e2e8f0; }
      .utr3d-summary { margin-top: 14px; background: rgba(9,15,30,0.94); border: 1px solid rgba(52,211,153,0.48); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .utr3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; min-width: 580px; }
      .utr3d-table th, .utr3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 8px; text-align: left; vertical-align: top; }
      .utr3d-table th { background: rgba(30,41,59,0.95); color: #f8fafc; font-weight: 800; }
      .utr3d-eq-box { margin-top: 10px; background: rgba(30,41,59,0.72); border: 1px solid rgba(192,132,252,0.42); border-radius: 10px; padding: 10px 12px; font-family: 'JetBrains Mono', monospace; font-size: 0.76rem; color: #f8fafc; line-height: 1.7; }
    `;
    document.head.appendChild(s);
  }

  function makeLabelSprite(title, sub, borderHex) {
    const sign = APP.createLabelSign(title, sub || " ", {
      width: 1.28,
      height: 0.40,
      borderColor: borderHex || "#38bdf8"
    });
    return sign.mesh;
  }

  function mountUTubeRedoxLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="utr3d-shell"><div class="utr3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      // step: 0 = sedia, 1 = H2SO4 diisi, 2 = FeSO4 & KMnO4 ditambah, 3 = elektrod & galvanometer disambung, 4 = perubahan warna lengkap, 5 = ujian NaOH selesai
      step: 0,
      reactionProg: 0, // 0..1 perubahan warna Fe2+->Fe3+ & MnO4-->Mn2+
      naohTesting: false,
      naohProg: 0,
      naohConfirmed: false,
      feedback: {
        kind: "info",
        title: "Langkah 1: Apit Tiub-U & Isi Asid Sulfurik Cair (H₂SO₄)<span class=\"bi-en\">Step 1: Clamp U-Tube & Fill with Dilute Sulphuric Acid (H₂SO₄)</span>",
        text: "Apit Tiub-U pada kaki retort dan isi separuh dengan asid sulfurik cair sebagai titian elektrolit bagi membenarkan pergerakan ion melengkapkan litar.<span class=\"bi-en\">Clamp the U-tube onto the retort stand and fill halfway with dilute sulphuric acid as an electrolyte bridge to allow the movement of ions to complete the circuit.</span>"
      }
    };

    container.innerHTML = `
      <div class="utr3d-shell">
        <div class="utr3d-head">
          <div>
            <span class="utr3d-pill">Amali Wajib T5 Bab 1 • Simulasi 3D (SP 9.1.1 • Aktiviti Makmal 1A) <em class="bi-en-inline">Compulsory Practical F5 Ch. 1 • Lab Activity 1A</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Pemindahan Elektron pada Suatu Jarak (Tiub-U)<span class="bi-en">Transfer of Electrons at a Distance (U-Tube)</span></h3>
          </div>
          <div class="utr3d-cam-bar">
            <button type="button" class="utr3d-cam-btn active" data-cam="overview">🔬 Pandangan Penuh <em class="bi-en-inline">Full View</em></button>
            <button type="button" class="utr3d-cam-btn" data-cam="utube">🧪 Zum Tiub-U <em class="bi-en-inline">Zoom U-Tube</em></button>
            <button type="button" class="utr3d-cam-btn" data-cam="galvo">⚡ Galvanometer &amp; Elektron <em class="bi-en-inline">Galvanometer &amp; Electrons</em></button>
            <button type="button" class="utr3d-cam-btn" data-cam="confirm">💧 Ujian NaOH (Fe³⁺) <em class="bi-en-inline">NaOH Test</em></button>
          </div>
        </div>

        <div class="utr3d-grid">
          <div class="utr3d-stage" id="utrStageWrap">
            <div class="utr3d-badge-left" id="utrBadgeLeft"></div>
            <div class="utr3d-hud">
              <div style="font-size:0.62rem;color:#d8b4fe;font-weight:800;" id="utrHudK">GALVANOMETER (G)</div>
              <div id="utrHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:800;color:#f8fafc;">0.00 V • Tiada Pesongan / No Deflection</div>
            </div>
            <div class="utr3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Ikut turutan KSSM: Asid H₂SO₄ → FeSO₄ &amp; KMnO₄ → Elektrod &amp; Galvanometer → Perubahan Warna &amp; Ujian NaOH <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Follow KSSM sequence: H₂SO₄ Acid → FeSO₄ &amp; KMnO₄ → Electrodes &amp; Galvanometer → Colour Change &amp; NaOH Test</em></div>
          </div>

          <div class="utr3d-panel">
            <div class="utr3d-steps" id="utrStepTags"></div>
            <div id="utrFeedbackSlot"></div>
            <div class="utr3d-card" id="utrActionCard"></div>
            <div class="utr3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Ulang semula eksperimen Tiub-U <em class="bi-en-inline">Restart U-Tube experiment</em></span>
              <button type="button" id="utrResetBtn" class="utr3d-btn utr3d-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
            </div>
          </div>
        </div>

        <div id="utrSummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#utrStageWrap");
    const badgeLeft = container.querySelector("#utrBadgeLeft");
    const hudK = container.querySelector("#utrHudK");
    const hudV = container.querySelector("#utrHudV");
    const stepTags = container.querySelector("#utrStepTags");
    const feedbackSlot = container.querySelector("#utrFeedbackSlot");
    const actionCard = container.querySelector("#utrActionCard");
    const summarySlot = container.querySelector("#utrSummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1426);
    scene.fog = new THREE.FogExp2(0x0b1426, 0.02);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 475);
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
    controls.minDistance = 2.6;
    controls.maxDistance = 13.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4.5, 9.2, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xc084fc, 0.45);
    rimLight.position.set(-5.2, 4.8, -4.0);
    scene.add(rimLight);

    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Kaki Retort memegang Tiub-U (rahang r_dalam = 0.173, y = 2.09 memeluk dinding kaca luar r = 0.175 di bawah mulut 2.73)
    const retort = APP.createRetortStand();
    retort.group.scale.set(1.0, 0.34, 1.0);
    retort.group.position.set(-1.13, 0.0, 0.0);
    scene.add(retort.group);

    // 2. Tiub-U (dari ApparatusLibrary)
    const uTube = APP.createUTube();
    const UTUBE_X = -0.35;
    const UTUBE_Y = 0.68;
    uTube.group.position.set(UTUBE_X, UTUBE_Y, 0.0);
    scene.add(uTube.group);

    // Label 3D bagi lengan kiri, lengan kanan & titian asid
    const lblLeft = makeLabelSprite("(−) ANOD / ANODE • FeSO₄", "Pengoksidaan / Oxidation: Fe²⁺ → Fe³⁺", "#4ade80");
    lblLeft.scale.setScalar(0.86);
    lblLeft.position.set(UTUBE_X - 1.62, UTUBE_Y + 1.52, 0.15);
    lblLeft.visible = false;
    scene.add(lblLeft);

    const lblRight = makeLabelSprite("(+) KATOD / CATHODE • KMnO₄", "Penurunan / Reduction: MnO₄⁻ → Mn²⁺", "#c084fc");
    lblRight.scale.setScalar(0.86);
    lblRight.position.set(UTUBE_X + 1.62, UTUBE_Y + 1.52, 0.15);
    lblRight.visible = false;
    scene.add(lblRight);

    const lblAcid = makeLabelSprite("H₂SO₄ Cair / Dilute", "Titian Elektrolit / Electrolyte Bridge", "#38bdf8");
    lblAcid.scale.setScalar(0.82);
    lblAcid.position.set(UTUBE_X, UTUBE_Y - 0.15, 0.35);
    lblAcid.visible = false;
    scene.add(lblAcid);

    // 3. Elektrod Karbon Kiri (Terminal Negatif / Anod) & Kanan (Terminal Positif / Katod)
    // Kita guna createCarbonElectrode tetapi sembunyikan tag elektrolisis asal (+ ANOD / - KATOD)
    // kerana dalam sel redoks Tiub-U (sel kimia), Anod adalah (−) dan Katod adalah (+)!
    const elecLeft = APP.createCarbonElectrode("cathode"); // klip biru untuk terminal negatif (−)
    const elecRight = APP.createCarbonElectrode("anode");  // klip merah untuk terminal positif (+)
    [elecLeft, elecRight].forEach((el) => {
      el.group.traverse((c) => {
        if (c.isMesh && c.geometry && c.geometry.type === "PlaneGeometry") {
          c.visible = false;
        }
      });
    });

    const elecLeftYRest = UTUBE_Y + 2.38;
    const elecLeftYIn = UTUBE_Y + 1.24;
    elecLeft.group.position.set(UTUBE_X + uTube.leftX, elecLeftYRest, 0.0);
    elecLeft.group.visible = false;
    scene.add(elecLeft.group);

    const elecRightYRest = UTUBE_Y + 2.38;
    const elecRightYIn = UTUBE_Y + 1.24;
    elecRight.group.position.set(UTUBE_X + uTube.rightX, elecRightYRest, 0.0);
    elecRight.group.visible = false;
    scene.add(elecRight.group);

    // 4. Galvanometer (guna semula createVoltmeter + dail jarum galvanometer 3D di atas tapak peninggi)
    const galvoStand = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 2.95, 1.05),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.2 })
    );
    galvoStand.position.set(UTUBE_X, 1.475, -1.08);
    galvoStand.castShadow = true;
    galvoStand.receiveShadow = true;
    scene.add(galvoStand);

    const voltmeter = APP.createVoltmeter();
    voltmeter.group.position.set(UTUBE_X, 2.95, -1.08);
    scene.add(voltmeter.group);

    // Muka dail Galvanometer berpusat-sifar dengan jarum fizikal 3D yang terpesong jelas!
    const gCanvas = document.createElement("canvas");
    gCanvas.width = 512;
    gCanvas.height = 300;
    const gctx = gCanvas.getContext("2d");
    gctx.fillStyle = "#f8fafc";
    gctx.fillRect(0, 0, 512, 300);
    gctx.strokeStyle = "#7c3aed";
    gctx.lineWidth = 10;
    gctx.strokeRect(6, 6, 500, 288);
    const gcx = 256, gcy = 248, gr = 178;
    gctx.strokeStyle = "#0f172a";
    gctx.lineWidth = 4;
    gctx.beginPath();
    gctx.arc(gcx, gcy, gr, Math.PI * 1.15, Math.PI * 1.85);
    gctx.stroke();
    for (let i = -5; i <= 5; i++) {
      const ang = Math.PI * 1.5 + (i / 5) * (Math.PI * 0.35);
      const isZero = i === 0;
      const rIn = gr - (isZero ? 28 : 18);
      gctx.strokeStyle = isZero ? "#dc2626" : "#334155";
      gctx.lineWidth = isZero ? 6 : 3;
      gctx.beginPath();
      gctx.moveTo(gcx + Math.cos(ang) * rIn, gcy + Math.sin(ang) * rIn);
      gctx.lineTo(gcx + Math.cos(ang) * gr, gcy + Math.sin(ang) * gr);
      gctx.stroke();
    }
    gctx.fillStyle = "#0f172a";
    gctx.font = "800 32px 'Space Grotesk', sans-serif";
    gctx.textAlign = "center";
    gctx.fillText("G", gcx, 152);
    gctx.fillStyle = "#475569";
    gctx.font = "700 20px 'Plus Jakarta Sans', sans-serif";
    gctx.fillText("GALVANOMETER", gcx, 44);
    gctx.fillStyle = "#2563eb";
    gctx.font = "800 22px 'JetBrains Mono', monospace";
    gctx.textAlign = "left";
    gctx.fillText("− (FeSO₄)", 24, 276);
    gctx.fillStyle = "#dc2626";
    gctx.textAlign = "right";
    gctx.fillText("(KMnO₄) +", 488, 276);
    gctx.fillStyle = "#0f172a";
    gctx.textAlign = "center";
    gctx.fillText("0", gcx, 108);

    const gTex = new THREE.CanvasTexture(gCanvas);
    if ("colorSpace" in gTex && THREE.SRGBColorSpace) gTex["colorSpace"] = THREE.SRGBColorSpace;
    const galvoFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.28, 0.74),
      new THREE.MeshBasicMaterial({ map: gTex })
    );
    galvoFace.position.set(0, 0.72, 0.452);
    voltmeter.group.add(galvoFace);

    const galvoNeedlePivot = new THREE.Group();
    galvoNeedlePivot.position.set(0, 0.44, 0.464);
    const gNeedle = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.46, 0.012),
      new THREE.MeshBasicMaterial({ color: 0xe11d48 })
    );
    gNeedle.position.y = 0.22;
    galvoNeedlePivot.add(gNeedle);
    const gCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.022, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
    );
    gCap.rotation.x = Math.PI / 2;
    galvoNeedlePivot.add(gCap);
    voltmeter.group.add(galvoNeedlePivot);

    // 5. Wayar Penyambung & Sfera Aliran Elektron (e⁻) dari FeSO₄ (−) ke KMnO₄ (+)
    // Disambung terus dari hujung sarung klip buaya ke belakang/dalam menuju terminal galvanometer tanpa memintas rahang logam!
    const leftElecAttach = elecLeft.wireAttachLocal.clone().add(new THREE.Vector3(UTUBE_X + uTube.leftX, elecLeftYIn, 0.0));
    const negTermWorld = voltmeter.negTermLocal.clone().add(voltmeter.group.position);
    const posTermWorld = voltmeter.posTermLocal.clone().add(voltmeter.group.position);
    const rightElecAttach = elecRight.wireAttachLocal.clone().add(new THREE.Vector3(UTUBE_X + uTube.rightX, elecRightYIn, 0.0));

    const leftWirePts = [
      leftElecAttach,
      new THREE.Vector3(UTUBE_X - 0.46, 3.64, -0.22),
      new THREE.Vector3(UTUBE_X - 0.44, 3.36, -0.44),
      negTermWorld
    ];
    const rightWirePts = [
      posTermWorld,
      new THREE.Vector3(UTUBE_X + 0.44, 3.36, -0.44),
      new THREE.Vector3(UTUBE_X + 0.46, 3.64, -0.22),
      rightElecAttach
    ];

    const wireLeft = APP.createWireTube(leftWirePts, 0x2563eb, 0.025);
    const wireRight = APP.createWireTube(rightWirePts, 0xdc2626, 0.025);
    wireLeft.visible = false;
    wireRight.visible = false;
    scene.add(wireLeft);
    scene.add(wireRight);

    // Laluan berterusan elektron e⁻: elektrod kiri -> terminal (−) -> rentas galvanometer -> terminal (+) -> elektrod kanan
    const electronCurve = new THREE.CatmullRomCurve3([
      leftElecAttach,
      new THREE.Vector3(UTUBE_X - 0.46, 3.64, -0.22),
      new THREE.Vector3(UTUBE_X - 0.44, 3.36, -0.44),
      negTermWorld,
      new THREE.Vector3(UTUBE_X, 3.22, -0.45),
      posTermWorld,
      new THREE.Vector3(UTUBE_X + 0.44, 3.36, -0.44),
      new THREE.Vector3(UTUBE_X + 0.46, 3.64, -0.22),
      rightElecAttach
    ]);

    const electrons = [];
    const elecGeo = new THREE.SphereGeometry(0.056, 14, 12);
    const elecMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const elecGlowGeo = new THREE.SphereGeometry(0.095, 12, 10);
    const elecGlowMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    for (let i = 0; i < 12; i++) {
      const eg = new THREE.Group();
      eg.add(new THREE.Mesh(elecGeo, elecMat));
      eg.add(new THREE.Mesh(elecGlowGeo, elecGlowMat));
      eg.visible = false;
      eg.userData = { t: i / 12 };
      scene.add(eg);
      electrons.push(eg);
    }

    const lblElectron = makeLabelSprite("Aliran Elektron / Electron Flow (e⁻) ➔", "FeSO₄ (Anod / Anode −) → KMnO₄ (Katod / Cathode +)", "#facc15");
    lblElectron.scale.setScalar(0.95);
    lblElectron.position.set(UTUBE_X, 4.42, -0.65);
    lblElectron.visible = false;
    scene.add(lblElectron);

    // 6. Stesen Ujian Pengesahan Fe³⁺ (Tabung Uji Sisi + Botol Penitis NaOH)
    const confirmGroup = new THREE.Group();
    confirmGroup.position.set(2.35, 0.0, 0.0);
    scene.add(confirmGroup);

    // Rak tabung uji ringkas
    const rackMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55, metalness: 0.25 });
    const rBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.65), rackMat);
    rBase.position.y = 0.04;
    rBase.receiveShadow = true;
    confirmGroup.add(rBase);
    [-0.36, 0.36].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 12), rackMat);
      post.position.set(px, 0.48, 0);
      confirmGroup.add(post);
    });
    const rTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.38), rackMat);
    rTop.position.set(0, 0.88, 0);
    confirmGroup.add(rTop);

    // Tabung uji pengesahan (guna semula createInvertedTestTube diterbalikkan tegak, rapat pada tapak rak y = 0.08)
    const sideTubePivot = new THREE.Group();
    sideTubePivot.position.set(0, 0.08, 0);
    const sideTube = APP.createInvertedTestTube("UjianFe3+");
    sideTube.group.rotation.z = Math.PI;
    sideTube.group.scale.setScalar(1.12);
    sideTube.group.position.set(0, 1.85, 0);
    sideTube.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    sideTubePivot.add(sideTube.group);

    // Larutan sampel Fe³⁺ dalam tabung uji sisi
    const sampleMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97706,
      roughness: 0.14,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });
    const sampleCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.145, 0.68, 22), sampleMat);
    sampleCyl.position.set(0, 0.50, 0);
    sampleCyl.visible = false;
    sampleCyl.renderOrder = 3;
    sideTubePivot.add(sampleCyl);

    const sampleBot = new THREE.Mesh(
      new THREE.SphereGeometry(0.145, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      sampleMat
    );
    sampleBot.position.set(0, 0.16, 0);
    sampleBot.visible = false;
    sampleBot.renderOrder = 3;
    sideTubePivot.add(sampleBot);

    // Mendakan perang Fe(OH)₃ di dasar tabung uji sisi
    const pptMat = new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      roughness: 0.88,
      metalness: 0.04,
      transparent: true,
      opacity: 0.0
    });
    const pptGroup = new THREE.Group();
    const pptMound = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.135, 0.28, 22), pptMat);
    pptMound.position.set(0, 0.28, 0);
    pptGroup.add(pptMound);
    const pptCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.135, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      pptMat
    );
    pptCap.position.set(0, 0.15, 0);
    pptGroup.add(pptCap);
    for (let i = 0; i < 14; i++) {
      const fl = new THREE.Mesh(new THREE.DodecahedronGeometry(0.036, 0), pptMat);
      const a = (i / 14) * Math.PI * 2;
      const r = 0.04 + (i % 3) * 0.035;
      fl.position.set(Math.cos(a) * r, 0.34 + (i % 4) * 0.075, Math.sin(a) * r);
      pptGroup.add(fl);
    }
    pptGroup.visible = false;
    sideTubePivot.add(pptGroup);
    confirmGroup.add(sideTubePivot);

    // Botol Penitis NaOH (guna semula createDropperBottle dengan label & puting biru NaOH)
    const naohBottle = APP.createDropperBottle("NaOH(ak)", "2.0 M", 0x3b82f6);
    naohBottle.group.position.set(0.95, 0.0, 0.18);
    naohBottle.group.scale.setScalar(0.92);
    confirmGroup.add(naohBottle.group);

    // Titisan NaOH (guna semula createDropletMesh)
    const naohDrops = [];
    for (let i = 0; i < 4; i++) {
      const dm = APP.createDropletMesh(0xe0f2fe, 0.03);
      dm.userData = { p: i / 4 };
      confirmGroup.add(dm);
      naohDrops.push(dm);
    }

    const lblConfirm = makeLabelSprite("Ujian / Test NaOH", "Mendakan Perang / Brown Ppt Fe(OH)₃", "#f59e0b");
    lblConfirm.scale.setScalar(0.84);
    lblConfirm.position.set(0.82, 2.38, 0.08);
    lblConfirm.visible = false;
    confirmGroup.add(lblConfirm);

    const lblConfirmBench = APP.createLabelSign("Stesen Ujian / Test Station Fe³⁺", "Sampel / Sample + NaOH 2.0 M", { width: 1.38, height: 0.36, borderColor: "#f59e0b" });
    lblConfirmBench.mesh.position.set(0.45, 0.18, 0.84);
    lblConfirmBench.mesh.rotation.x = -0.26;
    confirmGroup.add(lblConfirmBench.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.76, side: "right" });
    autoHand.register(elecRight.group, {
      offset: [0.0, 1.25, 0.0],
      rot: [0.10, 0.16, -0.06],
      pose: "pinch",
      scale: 0.72,
      priority: 3
    });
    autoHand.register(naohBottle.dropperGroup, {
      offset: [0.0, 0.36, 0.0],
      rot: [0.10, 0.14, -0.06],
      pose: "pinch",
      scale: 0.70,
      priority: 4,
      activeFn: () => state.naohTesting
    });

    // Warna rujukan untuk interpolasi
    const colFe2 = new THREE.Color(0x86efac); // hijau muda FeSO₄
    const colFe3 = new THREE.Color(0xd97706); // kuning/perang Fe³⁺
    const colMnO4 = new THREE.Color(0x7e22ce); // ungu KMnO₄
    const colMn2 = new THREE.Color(0xe2e8f0); // tidak berwarna Mn²⁺
    const tmpColL = new THREE.Color();
    const tmpColR = new THREE.Color();

    // ======================== CAMERA LERP ========================
    let camLerp = null;
    function setCameraPreset(name) {
      const p = CAM_PRESETS[name];
      if (!p) return;
      camLerp = { pos: new THREE.Vector3(...p.pos), target: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".utr3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === name);
      });
    }
    container.querySelectorAll(".utr3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE HANDLERS ========================
    function resetAll() {
      state.step = 0;
      state.reactionProg = 0;
      state.naohTesting = false;
      state.naohProg = 0;
      state.naohConfirmed = false;
      state.feedback = {
        kind: "info",
        title: "Langkah 1: Apit Tiub-U & Isi Asid Sulfurik Cair (H₂SO₄)<span class=\"bi-en\">Step 1: Clamp U-Tube & Fill with Dilute Sulphuric Acid (H₂SO₄)</span>",
        text: "Apit Tiub-U pada kaki retort dan isi separuh dengan asid sulfurik cair sebagai titian elektrolit.<span class=\"bi-en\">Clamp the U-tube onto the retort stand and fill halfway with dilute sulphuric acid as an electrolyte bridge.</span>"
      };

      uTube.setAcidBridge(false);
      uTube.setLeftArm(false, colFe2, 0.62);
      uTube.setRightArm(false, colMnO4, 0.80);
      lblAcid.visible = false;
      lblLeft.visible = false;
      lblRight.visible = false;
      lblElectron.visible = false;
      lblConfirm.visible = false;

      elecLeft.group.visible = false;
      elecRight.group.visible = false;
      elecLeft.group.position.y = elecLeftYRest;
      elecRight.group.position.y = elecRightYRest;
      wireLeft.visible = false;
      wireRight.visible = false;
      electrons.forEach((e) => { e.visible = false; });

      voltmeter.setTargetVoltage(0);
      galvoNeedlePivot.rotation.z = 0;

      sampleCyl.visible = false;
      sampleBot.visible = false;
      pptGroup.visible = false;
      pptMat.opacity = 0;
      naohBottle.dropperGroup.position.set(0, 1.08, 0);
      naohDrops.forEach((d) => { d.visible = false; });

      setCameraPreset("overview");
      renderUI();
    }

    function handleStep1Acid() {
      state.step = 1;
      uTube.setAcidBridge(true);
      lblAcid.visible = true;
      autoHand.pulse(uTube.group, 1.25, { offset: [0.35, 2.05, 0.12], rot: [0.18, 0.16, -0.18], pose: "grip", scale: 0.74 });
      state.feedback = {
        kind: "success",
        title: "Asid Sulfurik Cair (H₂SO₄ 1.0 mol dm⁻³) Diisi<span class=\"bi-en\">Dilute Sulphuric Acid (1.0 mol dm⁻³ H₂SO₄) Filled</span>",
        text: "H₂SO₄ cair mengisi bahagian lengkung bawah Tiub-U sebagai titian elektrolit untuk membenarkan ion bergerak dan melengkapkan litar tanpa mencampurkan kedua-dua bahan tindak balas.<span class=\"bi-en\">Dilute H₂SO₄ fills the bottom bend of the U-tube as an electrolyte bridge to allow ions to move and complete the circuit without mixing the two reactants.</span>"
      };
      setCameraPreset("utube");
      renderUI();
    }

    function handleStep2Solutions() {
      state.step = 2;
      uTube.setLeftArm(true, colFe2, 0.64);
      uTube.setRightArm(true, colMnO4, 0.82);
      lblLeft.visible = true;
      lblRight.visible = true;
      autoHand.pulse(uTube.group, 1.35, { offset: [-0.45, 2.18, 0.12], rot: [0.16, 0.12, -0.10], pose: "pinch", scale: 0.72 });
      state.feedback = {
        kind: "success",
        title: "Lapisan FeSO₄ & KMnO₄ Berasid (3 cm) Terbentuk<span class=\"bi-en\">FeSO₄ & Acidified KMnO₄ Layers (3 cm) Formed</span>",
        text: "Larutan ferum(II) sulfat (hijau muda) berada di lengan kiri dan larutan kalium manganat(VII) berasid (ungu) berada di lengan kanan di atas lapisan asid sulfurik cair.<span class=\"bi-en\">Iron(II) sulphate solution (pale green) is in the left arm and acidified potassium manganate(VII) solution (purple) is in the right arm above the dilute sulphuric acid layer.</span>"
      };
      renderUI();
    }

    function handleStep3Connect() {
      state.step = 3;
      elecLeft.group.visible = true;
      elecRight.group.visible = true;
      wireLeft.visible = true;
      wireRight.visible = true;
      lblElectron.visible = true;
      voltmeter.setTargetVoltage(0.74);
      autoHand.pulse(elecRight.group, 1.20, { offset: [0.0, 1.25, 0.0], rot: [0.10, 0.16, -0.06], pose: "pinch", scale: 0.72 });
      state.feedback = {
        kind: "success",
        title: "Litar Lengkap! Jarum Galvanometer Terpesong<span class=\"bi-en\">Circuit Complete! Galvanometer Needle Deflects</span>",
        text: "Elektrod karbon dicelup ke dalam kedua-dua larutan tanpa menyentuh lapisan H₂SO₄. Elektron mengalir melalui wayar luar daripada elektrod dalam FeSO₄ (Terminal Negatif / Anod) ke elektrod dalam KMnO₄ berasid (Terminal Positif / Katod).<span class=\"bi-en\">Carbon electrodes are dipped into both solutions without touching the H₂SO₄ layer. Electrons flow through the external wire from the electrode in FeSO₄ (Negative Terminal / Anode) to the electrode in acidified KMnO₄ (Positive Terminal / Cathode).</span>"
      };
      setCameraPreset("overview");
      renderUI();
    }

    function handleStep4ObserveColor() {
      state.step = 4;
      state.reactionProg = 1.0;
      uTube.setLeftArm(true, colFe3, 0.74);
      uTube.setRightArm(true, colMn2, 0.36);
      state.feedback = {
        kind: "info",
        title: "Perubahan Warna Selesai — Jalankan Ujian Pengesahan Fe³⁺<span class=\"bi-en\">Colour Change Complete — Run Confirmatory Test for Fe³⁺</span>",
        text: "Lengan kiri bertukar hijau muda → kuning/perang (ion Fe³⁺ terbentuk) dan lengan kanan bertukar ungu → tidak berwarna (ion Mn²⁺ terbentuk). Sekarang sedut sampel lengan kiri & tambahkan NaOH!<span class=\"bi-en\">The left arm turns pale green → yellow/brown (Fe³⁺ ions formed) and the right arm turns purple → colourless (Mn²⁺ ions formed). Now draw a sample from the left arm &amp; add NaOH!</span>"
      };
      setCameraPreset("utube");
      renderUI();
    }

    function handleStep4ConfirmNaOH() {
      if (state.naohTesting || state.naohConfirmed) return;
      state.naohTesting = true;
      state.naohProg = 0;
      sampleCyl.visible = true;
      sampleBot.visible = true;
      pptGroup.visible = true;
      lblConfirm.visible = true;
      state.feedback = {
        kind: "success",
        title: "Ujian Pengesahan NaOH: Mendakan Perang Fe(OH)₃ Terbentuk!<span class=\"bi-en\">NaOH Confirmatory Test: Brown Precipitate Fe(OH)₃ Formed!</span>",
        text: "Penambahan larutan natrium hidroksida (NaOH) kepada sampel lengan kiri menghasilkan mendakan perang yang tidak larut dalam NaOH berlebihan — mengesahkan kehadiran ion ferum(III), Fe³⁺!<span class=\"bi-en\">Adding sodium hydroxide (NaOH) solution to the left arm sample produces a brown precipitate insoluble in excess NaOH — confirming the presence of iron(III) ions, Fe³⁺!</span>"
      };
      setCameraPreset("confirm");
      renderUI();
    }

    // ======================== UI RENDERING ========================
    function renderUI() {
      const stepsMeta = [
        { num: 1, label: "1. Asid H₂SO₄ <em class=\"bi-en-inline\">Acid</em>" },
        { num: 2, label: "2. FeSO₄ &amp; KMnO₄" },
        { num: 3, label: "3. Elektrod &amp; e⁻ <em class=\"bi-en-inline\">Electrodes</em>" },
        { num: 4, label: "4. Warna &amp; NaOH <em class=\"bi-en-inline\">Colour &amp; NaOH</em>" }
      ];
      stepTags.innerHTML = stepsMeta
        .map((st) => {
          let cls = "";
          if (state.step >= st.num && !(st.num === 4 && !state.naohConfirmed)) cls = "done";
          else if ((state.step === st.num - 1) || (st.num === 4 && state.step >= 3)) cls = "active";
          return `<div class="utr3d-step-tag ${cls}">${st.label}</div>`;
        })
        .join("");

      feedbackSlot.innerHTML = `
        <div class="utr3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong><br/>${state.feedback.text}
        </div>
      `;

      badgeLeft.innerHTML = `
        <div style="font-weight:800;color:#7dd3fc;">Tiub-U Redoks (Aktiviti 1A) <em class="bi-en-inline">U-Tube Redox</em></div>
        <div style="color:#cbd5e1;margin-top:2px;">Kiri <em class="bi-en-inline">Left</em>: <strong>${state.step < 2 ? "Kosong / Empty" : state.reactionProg > 0.65 ? "Kuning/Perang (Fe³⁺) / Yellow/Brown" : "Hijau Muda (Fe²⁺) / Pale Green"}</strong></div>
        <div style="color:#cbd5e1;">Kanan <em class="bi-en-inline">Right</em>: <strong>${state.step < 2 ? "Kosong / Empty" : state.reactionProg > 0.65 ? "Tidak Berwarna (Mn²⁺) / Colourless" : "Ungu (MnO₄⁻) / Purple"}</strong></div>
      `;

      if (state.step === 0) {
        actionCard.innerHTML = `
          <h4>Langkah 1: Pasang Tiub-U &amp; Isi Asid Sulfurik Cair<span class="bi-en">Step 1: Set Up U-Tube &amp; Fill Dilute Sulphuric Acid</span></h4>
          <p>Apit Tiub-U tegak pada kaki retort dan tuangkan asid sulfurik cair (<code>H₂SO₄</code>) sehingga separuh penuh di bahagian lengkung bawah.<span class="bi-en">Clamp the U-tube vertically onto the retort stand and pour dilute sulphuric acid (<code>H₂SO₄</code>) until half-full at the bottom bend.</span></p>
          <div class="utr3d-btn-stack">
            <button type="button" id="utrBtn1" class="utr3d-btn utr3d-btn-blue"><span>🧪 Isi Asid Sulfurik Cair (H₂SO₄) <em class="bi-en-inline">Fill Dilute Sulphuric Acid</em></span></button>
          </div>
        `;
        actionCard.querySelector("#utrBtn1").addEventListener("click", handleStep1Acid);
      } else if (state.step === 1) {
        actionCard.innerHTML = `
          <h4>Langkah 2: Tambah Larutan FeSO₄ &amp; KMnO₄ Berasid<span class="bi-en">Step 2: Add FeSO₄ &amp; Acidified KMnO₄ Solutions</span></h4>
          <p>Gunakan penitis untuk menambah larutan <strong>FeSO₄ (hijau muda)</strong> perlahan-lahan ke dalam lengan kiri dan larutan <strong>KMnO₄ berasid (ungu)</strong> ke dalam lengan kanan supaya membentuk lapisan jelas di atas asid.<span class="bi-en">Use a dropper to slowly add <strong>FeSO₄ solution (pale green)</strong> into the left arm and <strong>acidified KMnO₄ solution (purple)</strong> into the right arm to form distinct layers above the acid.</span></p>
          <div class="utr3d-btn-stack">
            <button type="button" id="utrBtn2" class="utr3d-btn utr3d-btn-purple"><span>💧 Tambah FeSO₄ (Kiri) &amp; KMnO₄ Berasid (Kanan) <em class="bi-en-inline">Add FeSO₄ (Left) &amp; Acidified KMnO₄ (Right)</em></span></button>
          </div>
        `;
        actionCard.querySelector("#utrBtn2").addEventListener("click", handleStep2Solutions);
      } else if (state.step === 2) {
        actionCard.innerHTML = `
          <h4>Langkah 3: Celup Elektrod Karbon &amp; Sambung Galvanometer<span class="bi-en">Step 3: Dip Carbon Electrodes &amp; Connect Galvanometer</span></h4>
          <p>Celupkan kedua-dua elektrod karbon ke dalam lapisan <code>FeSO₄</code> dan <code>KMnO₄</code> berasid, kemudian sambungkan wayar penyambung ke galvanometer.<span class="bi-en">Dip both carbon electrodes into the <code>FeSO₄</code> and acidified <code>KMnO₄</code> layers, then connect the connecting wires to the galvanometer.</span></p>
          <div class="utr3d-btn-stack">
            <button type="button" id="utrBtn3" class="utr3d-btn utr3d-btn-emerald"><span>⚡ Celup Elektrod Karbon &amp; Sambung Galvanometer <em class="bi-en-inline">Dip Carbon Electrodes &amp; Connect Galvanometer</em></span></button>
          </div>
        `;
        actionCard.querySelector("#utrBtn3").addEventListener("click", handleStep3Connect);
      } else if (state.step === 3) {
        actionCard.innerHTML = `
          <h4>Langkah 4a: Perhatikan Aliran Elektron &amp; Perubahan Warna<span class="bi-en">Step 4a: Observe Electron Flow &amp; Colour Changes</span></h4>
          <p>Elektron sedang mengalir berterusan dari <strong>FeSO₄ (Anod −)</strong> ke <strong>KMnO₄ (Katod +)</strong>! Perhatikan perubahan warna pada kedua-dua lengan Tiub-U selepas beberapa minit.<span class="bi-en">Electrons are flowing continuously from <strong>FeSO₄ (Anode −)</strong> to <strong>KMnO₄ (Cathode +)</strong>! Observe the colour changes in both arms of the U-tube after a few minutes.</span></p>
          <ul class="utr3d-obs-list">
            <li><strong>Galvanometer:</strong> Jarum terpesong ke arah katod (mengesahkan arus elektrik mengalir).<span class="bi-en">Needle deflects towards the cathode (confirming electric current flows).</span></li>
            <li><strong>Aliran Elektron <em class="bi-en-inline">Electron Flow</em>:</strong> <code>FeSO₄ (−) → wayar luar / external wire → KMnO₄ (+)</code>.</li>
          </ul>
          <div class="utr3d-btn-stack">
            <button type="button" id="utrBtn4a" class="utr3d-btn utr3d-btn-amber"><span>⏩ Lengkapkan Perubahan Warna (10 Minit) <em class="bi-en-inline">Complete Colour Change (10 Minutes)</em></span></button>
          </div>
        `;
        actionCard.querySelector("#utrBtn4a").addEventListener("click", handleStep4ObserveColor);
      } else if (state.step === 4 && !state.naohConfirmed) {
        actionCard.innerHTML = `
          <h4>Langkah 4b: Ujian Pengesahan Ion Fe³⁺ dengan NaOH<span class="bi-en">Step 4b: Confirmatory Test for Fe³⁺ Ions with NaOH</span></h4>
          <p>Lengan kiri telah bertukar daripada <strong>hijau muda → kuning/perang</strong>, manakala lengan kanan bertukar daripada <strong>ungu → tidak berwarna</strong>. Sahkan kehadiran ion <code>Fe³⁺</code> dalam lengan kiri menggunakan larutan <code>NaOH</code>.<span class="bi-en">The left arm has changed from <strong>pale green → yellow/brown</strong>, while the right arm changed from <strong>purple → colourless</strong>. Confirm the presence of <code>Fe³⁺</code> ions in the left arm using <code>NaOH</code> solution.</span></p>
          <div class="utr3d-btn-stack">
            <button type="button" id="utrBtn4b" class="utr3d-btn utr3d-btn-emerald" ${state.naohTesting ? "disabled" : ""}>
              ${state.naohTesting ? "<span>⏳ Sedang Menitiskan NaOH... <em class=\"bi-en-inline\">Adding NaOH Dropwise...</em></span>" : "<span>🧪 Sedut Sampel Lengan Kiri &amp; Titiskan NaOH <em class=\"bi-en-inline\">Draw Left Arm Sample &amp; Add NaOH</em></span>"}
            </button>
          </div>
        `;
        actionCard.querySelector("#utrBtn4b").addEventListener("click", handleStep4ConfirmNaOH);
      } else {
        actionCard.innerHTML = `
          <h4>✅ Eksperimen Tiub-U Lengkap!<span class="bi-en">U-Tube Experiment Complete!</span></h4>
          <ul class="utr3d-obs-list">
            <li><strong>Lengan Kiri <em class="bi-en-inline">Left Arm</em> (FeSO₄):</strong> Hijau muda → kuning/perang (<code>Fe²⁺</code> dioksidakan kepada <code>Fe³⁺</code>).<span class="bi-en">Pale green → yellow/brown (<code>Fe²⁺</code> is oxidised to <code>Fe³⁺</code>).</span></li>
            <li><strong>Lengan Kanan <em class="bi-en-inline">Right Arm</em> (KMnO₄):</strong> Ungu → tidak berwarna (<code>MnO₄⁻</code> diturunkan kepada <code>Mn²⁺</code>).<span class="bi-en">Purple → colourless (<code>MnO₄⁻</code> is reduced to <code>Mn²⁺</code>).</span></li>
            <li><strong>Ujian NaOH <em class="bi-en-inline">NaOH Test</em>:</strong> Mendakan perang <code>Fe(OH)₃</code> tidak larut dalam NaOH berlebihan mengesahkan ion <code>Fe³⁺</code>.<span class="bi-en">Brown precipitate <code>Fe(OH)₃</code> insoluble in excess NaOH confirms <code>Fe³⁺</code> ions.</span></li>
          </ul>
          <div class="utr3d-alert success" style="margin-top:8px;">
            <strong>🏆 Rumusan &amp; Persamaan Ion Lengkap <em class="bi-en-inline">Complete Summary &amp; Ionic Equations</em></strong> telah dibuka di bahagian bawah!<span class="bi-en">is now unlocked below!</span>
          </div>
        `;
      }

      if (state.naohConfirmed) {
        summarySlot.innerHTML = `
          <div class="utr3d-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Rumusan Tindak Balas Redoks: Pemindahan Elektron pada Suatu Jarak (SP 9.1.1)<span class="bi-en">Summary of Redox Reaction: Transfer of Electrons at a Distance</span></strong>
            <table class="utr3d-table">
              <thead>
                <tr>
                  <th>Aspek Analisis<span class="bi-en">Analysis Aspect</span></th>
                  <th>Lengan Kiri (Terminal Negatif / Anod)<span class="bi-en">Left Arm (Negative Terminal / Anode)</span></th>
                  <th>Lengan Kanan (Terminal Positif / Katod)<span class="bi-en">Right Arm (Positive Terminal / Cathode)</span></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Bahan Tindak Balas<span class="bi-en">Reactant</span></strong></td>
                  <td>Larutan ferum(II) sulfat, <code>FeSO₄</code><span class="bi-en">Iron(II) sulphate solution, <code>FeSO₄</code></span></td>
                  <td>Larutan kalium manganat(VII) berasid, <code>KMnO₄ / H⁺</code><span class="bi-en">Acidified potassium manganate(VII) solution, <code>KMnO₄ / H⁺</code></span></td>
                </tr>
                <tr>
                  <td><strong>Perubahan Warna<span class="bi-en">Colour Change</span></strong></td>
                  <td>Hijau muda → Kuning / Perang<span class="bi-en">Pale green → Yellow / Brown</span></td>
                  <td>Ungu → Tidak berwarna<span class="bi-en">Purple → Colourless</span></td>
                </tr>
                <tr>
                  <td><strong>Proses Redoks<span class="bi-en">Redox Process</span></strong></td>
                  <td><strong>Pengoksidaan</strong> (kehilangan elektron; nombor pengoksidaan Fe meningkat +2 → +3)<span class="bi-en"><strong>Oxidation</strong> (loss of electrons; oxidation number of Fe increases +2 → +3)</span></td>
                  <td><strong>Penurunan</strong> (penerimaan elektron; nombor pengoksidaan Mn menurun +7 → +2)<span class="bi-en"><strong>Reduction</strong> (gain of electrons; oxidation number of Mn decreases +7 → +2)</span></td>
                </tr>
                <tr>
                  <td><strong>Peranan Bahan<span class="bi-en">Role of Substance</span></strong></td>
                  <td><strong>Agen Penurunan</strong> (ion <code>Fe²⁺</code>)<span class="bi-en"><strong>Reducing Agent</strong> (<code>Fe²⁺</code> ion)</span></td>
                  <td><strong>Agen Pengoksidaan</strong> (ion <code>MnO₄⁻</code>)<span class="bi-en"><strong>Oxidising Agent</strong> (<code>MnO₄⁻</code> ion)</span></td>
                </tr>
                <tr>
                  <td><strong>Ujian Pengesahan<span class="bi-en">Confirmatory Test</span></strong></td>
                  <td>Tambah larutan <code>NaOH</code> → <strong>Mendakan perang <code>Fe(OH)₃</code></strong><span class="bi-en">Add <code>NaOH</code> solution → <strong>Brown precipitate <code>Fe(OH)₃</code></strong></span></td>
                  <td>Warna ungu dinyahwarnakan kepada larutan tidak berwarna (ion <code>Mn²⁺</code>)<span class="bi-en">Purple colour is decolourised to a colourless solution (<code>Mn²⁺</code> ion)</span></td>
                </tr>
              </tbody>
            </table>
            <div class="utr3d-eq-box">
              <div><span style="color:#4ade80;font-weight:800;">Setengah Persamaan Pengoksidaan (Anod −) / Oxidation Half-Equation (Anode −):</span> Fe²⁺(ak) → Fe³⁺(ak) + e⁻</div>
              <div><span style="color:#c084fc;font-weight:800;">Setengah Persamaan Penurunan (Katod +) / Reduction Half-Equation (Cathode +):</span> MnO₄⁻(ak) + 8H⁺(ak) + 5e⁻ → Mn²⁺(ak) + 4H₂O(ce)</div>
              <div><span style="color:#facc15;font-weight:800;">Persamaan Ion Keseluruhan / Overall Ionic Equation:</span> 5Fe²⁺(ak) + MnO₄⁻(ak) + 8H⁺(ak) → 5Fe³⁺(ak) + Mn²⁺(ak) + 4H₂O(ce)</div>
            </div>
            <div class="utr3d-alert info" style="margin-top:10px;">
              <strong>💡 Tip Peperiksaan SPM <em class="bi-en-inline">SPM Exam Tip</em>:</strong> Fungsi asid sulfurik cair (<code>H₂SO₄</code>) adalah memisahkan kedua-dua larutan dan membenarkan pergerakan ion merentasi titian elektrolit untuk melengkapkan litar. Elektron sentiasa mengalir melalui litar luar dari <strong>agen penurunan (terminal negatif)</strong> ke <strong>agen pengoksidaan (terminal positif)</strong>.<span class="bi-en">The function of dilute sulphuric acid (<code>H₂SO₄</code>) is to separate the two solutions and allow the movement of ions across the electrolyte bridge to complete the circuit. Electrons always flow through the external circuit from the <strong>reducing agent (negative terminal)</strong> to the <strong>oxidising agent (positive terminal)</strong>.</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#utrResetBtn").addEventListener("click", resetAll);

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      // Penurunan elektrod ke dalam Tiub-U pada Langkah 3+
      if (state.step >= 3) {
        elecLeft.group.position.y += (elecLeftYIn - elecLeft.group.position.y) * Math.min(1, dt * 6);
        elecRight.group.position.y += (elecRightYIn - elecRight.group.position.y) * Math.min(1, dt * 6);

        // Pesongan jarum galvanometer ke kanan (ke arah katod +)
        const targetAngle = -0.26 * Math.PI + Math.sin(elapsed * 3.2) * 0.012;
        galvoNeedlePivot.rotation.z += (targetAngle - galvoNeedlePivot.rotation.z) * Math.min(1, dt * 5.5);

        // Aliran sfera elektron berterusan sepanjang wayar dari FeSO4 (-) ke KMnO4 (+)
        for (let i = 0; i < electrons.length; i++) {
          const e = electrons[i];
          e.visible = true;
          e.userData.t = (e.userData.t + dt * 0.28) % 1;
          electronCurve.getPointAt(e.userData.t, e.position);
          const pulse = 0.88 + Math.sin(elapsed * 8 + i) * 0.16;
          e.scale.setScalar(pulse);
        }

        // Perubahan warna beransur-ansur semasa litar bersambung
        if (state.step === 3 && state.reactionProg < 0.72) {
          state.reactionProg = Math.min(0.72, state.reactionProg + dt * 0.065);
        }
        tmpColL.copy(colFe2).lerp(colFe3, state.reactionProg);
        tmpColR.copy(colMnO4).lerp(colMn2, state.reactionProg);
        uTube.setLeftArm(true, tmpColL, 0.64 + state.reactionProg * 0.12);
        uTube.setRightArm(true, tmpColR, 0.82 - state.reactionProg * 0.46);
      } else {
        galvoNeedlePivot.rotation.z += (0 - galvoNeedlePivot.rotation.z) * Math.min(1, dt * 6);
      }

      voltmeter.updateDisplay(dt);

      // Animasi ujian NaOH pada tabung uji sisi
      if (state.naohTesting) {
        state.naohProg = Math.min(1, state.naohProg + dt * 0.42);
        const p = state.naohProg;
        // Gerakkan penitis ke atas mulut tabung uji sisi (hujung di y = 2.05, jelas di atas mulut 1.93)
        const targetDropperPos = p < 0.82 ? new THREE.Vector3(-1.03, 2.95, -0.18) : new THREE.Vector3(0, 1.08, 0);
        naohBottle.dropperGroup.position.lerp(targetDropperPos, Math.min(1, dt * 6));

        const dropping = p > 0.16 && p < 0.78;
        for (let i = 0; i < naohDrops.length; i++) {
          const d = naohDrops[i];
          d.visible = dropping;
          if (dropping) {
            d.userData.p = (d.userData.p + dt * 1.45) % 1;
            d.position.set(0, 2.00 - d.userData.p * 1.15, 0);
          }
        }

        // Mendakan perang Fe(OH)₃ terbentuk semakin tebal
        const pptLevel = Math.max(0, Math.min(1, (p - 0.25) / 0.65));
        pptMat.opacity = pptLevel * 0.96;
        pptGroup.scale.set(1, 0.35 + pptLevel * 0.75, 1);

        if (p >= 0.98 && !state.naohConfirmed) {
          state.naohConfirmed = true;
          state.naohTesting = false;
          state.step = 5;
          naohDrops.forEach((d) => { d.visible = false; });
          renderUI();
        }
      } else {
        naohBottle.dropperGroup.position.lerp(new THREE.Vector3(0, 1.08, 0), Math.min(1, dt * 6));
      }

      // Kemas kini HUD
      if (state.step < 3) {
        hudK.textContent = "GALVANOMETER (G)";
        hudV.textContent = "0.00 V • Tiada Pesongan / No Deflection";
      } else {
        hudK.textContent = "GALVANOMETER • LITAR LENGKAP / CIRCUIT COMPLETE";
        hudV.textContent = `+${voltmeter.getVoltage().toFixed(2)} V • Pesong ke Katod / Deflects to Cathode (+)`;
      }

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
      const w = Math.max(280, stageWrap.clientWidth || 560);
      const h = Math.max(300, stageWrap.clientHeight || 475);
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

  global.KIMIA_UTUBE_REDOX_3D = {
    mountUTubeRedoxLab3D
  };
})(window);
