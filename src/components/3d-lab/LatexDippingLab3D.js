/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D T5 Bab 4 (SP 12.2.2b • Aktiviti Makmal 4B)
   Penghasilan Produk Lateks — Kaedah Celupan Acuan (Dipping Process)
   Sifar geometri radas kaca baharu (guna semula createBeaker daripada
   ApparatusLibrary.js + PorcelainMold & Sarung Getah prosedural).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.28, 2.58, 5.85], target: [0.28, 1.15, 0.0] },
    beakers: { pos: [-0.60, 1.85, 3.65], target: [-0.60, 0.98, 0.0] },
    mold: { pos: [0.25, 1.38, 3.15], target: [0.25, 1.05, 1.05] }
  };

  function injectStyles() {
    if (document.getElementById("ld3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ld3d-styles";
    s.textContent = `
      .ld3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.26); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .ld3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ld3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(16,185,129,0.16); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .ld3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ld3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .ld3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .ld3d-steps { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: 6px; margin-bottom: 12px; }
      @media (max-width:740px){ .ld3d-steps { grid-template-columns: repeat(2,minmax(0,1fr)); } }
      .ld3d-step-chip { background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 9px; padding: 6px 7px; font-size: 0.69rem; font-weight: 700; color: #94a3b8; }
      .ld3d-step-chip.active { border-color: #38bdf8; color: #f8fafc; background: rgba(2,132,199,0.24); }
      .ld3d-step-chip.done { border-color: rgba(52,211,153,0.6); color: #6ee7b7; background: rgba(16,185,129,0.14); }
      .ld3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ld3d-grid { grid-template-columns: 1fr; } }
      .ld3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ld3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ld3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(52,211,153,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .ld3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ld3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .ld3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .ld3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .ld3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .ld3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .ld3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .ld3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ld3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .ld3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .ld3d-btn-teal { background: linear-gradient(135deg,#0d9488,#14b8a6); color: #fff; }
      .ld3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .ld3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .ld3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ld3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .ld3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .ld3d-meter { height: 8px; border-radius: 999px; background: rgba(30,41,59,0.9); overflow: hidden; margin-top: 6px; border: 1px solid rgba(148,163,184,0.22); }
      .ld3d-meter-fill { height: 100%; background: linear-gradient(90deg,#10b981,#38bdf8); transition: width 0.12s; }
      .ld3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
      .ld3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .ld3d-table th, .ld3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 8px; text-align: left; }
      .ld3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
    `;
    document.head.appendChild(s);
  }

  function createMoldProfilePoints(radiusScale = 1.0, len = 1.15) {
    const r = 0.175 * radiusScale;
    const pts = [];
    // Hemisfera hujung bawah licin
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.max(0.001, Math.sin(a) * r), r - Math.cos(a) * r));
    }
    // Batang silinder sedikit tirus ke atas (seperti acuan sarung jari porselin)
    pts.push(new THREE.Vector2(r * 1.04, len * 0.65));
    pts.push(new THREE.Vector2(r * 1.08, len));
    return pts;
  }

  function mountLatexDippingLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="ld3d-shell"><div class="ld3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      step: 0, // 0=clean mold, 1=coagulant dipped, 2=latex dipping/coated, 3=dried (optional 2nd dip!), 4=talced & peeled, 5=tested
      dipCycles: 0, // 0, 1, or 2
      dipPhase: "idle", // 'idle' | 'coag' | 'latex' | 'dry' | 'peel'
      phaseTimer: 0,
      immersionSec: 0, // 0..10s during latex dip
      coatingOpacity: 0,
      dryProgress: 0, // 0=milky white wet, 1=translucent firm dry
      peelProgress: 0, // 0..1
      stretchCycle: 0,
      stretchedOnce: false,
      waterTestActive: false
    };

    container.innerHTML = `
      <div class="ld3d-shell">
        <div class="ld3d-head">
          <div>
            <span class="ld3d-pill">T5 Bab 4 • Polimer • SP 12.2.2b (Aktiviti Makmal 4B) <em class="bi-en-inline">F5 Ch.4 • Polymers • Lab Activity 4B</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Penghasilan Produk Lateks: Kaedah Celupan Acuan (Sarung Jari Getah)<span class="bi-en">Production of Latex Products: Mould Dipping Process (Rubber Finger Cot)</span></h3>
          </div>
          <div class="ld3d-cam-bar">
            <button type="button" class="ld3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="ld3d-cam-btn" data-cam="beakers">🧪 Zum Bikar Celupan <em class="bi-en-inline">Zoom Dipping Beakers</em></button>
            <button type="button" class="ld3d-cam-btn" data-cam="mold">🧤 Zum Acuan &amp; Sarung <em class="bi-en-inline">Zoom Mould &amp; Cot</em></button>
          </div>
        </div>

        <div class="ld3d-steps" id="ld3StepBar"></div>

        <div class="ld3d-grid">
          <div class="ld3d-stage" id="ld3StageWrap">
            <div class="ld3d-hud">
              <div style="font-size:0.63rem;color:#6ee7b7;font-weight:800;" id="ld3HudK">KAEDAH CELUPAN ACUAN / DIPPING PROCESS</div>
              <div id="ld3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">Acuan Porselin Bersih / Clean Porcelain Mould</div>
            </div>
            <div class="ld3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Ikuti kitaran celupan penggumpal → lateks → pengeringan → kupas &amp; uji<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Follow dipping cycle: coagulant → latex → drying → peel &amp; test</span></div>
          </div>

          <div class="ld3d-panel">
            <div id="ld3FeedbackSlot"></div>
            <div class="ld3d-card" id="ld3ActionCard"></div>
            <div class="ld3d-card" style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula proses celupan lateks<span class="bi-en">Reset latex dipping process</span></span>
              <button type="button" id="ld3ResetBtn" class="ld3d-btn ld3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="ld3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#ld3StageWrap");
    const stepBar = container.querySelector("#ld3StepBar");
    const hudK = container.querySelector("#ld3HudK");
    const hudV = container.querySelector("#ld3HudV");
    const feedbackSlot = container.querySelector("#ld3FeedbackSlot");
    const actionCard = container.querySelector("#ld3ActionCard");
    const summarySlot = container.querySelector("#ld3SummarySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.025);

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
    controls.minDistance = 1.4;
    controls.maxDistance = 12.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyL = new THREE.DirectionalLight(0xffffff, 1.38);
    keyL.position.set(4.5, 8.5, 5.5);
    keyL.castShadow = true;
    scene.add(keyL);
    scene.add(APP.createLabBench());

    // 1. Bikar 1: Larutan Penggumpal Ca(NO₃)₂ / Asid Etanoik Cair (kiri)
    const X_COAG = -1.45;
    const beakerCoag = APP.createBeaker("Bikar 1 / Beaker 1", "Penggumpal / Coagulant", 0xbae6fd);
    beakerCoag.group.scale.setScalar(1.22);
    beakerCoag.group.position.set(X_COAG, 0, 0);
    beakerCoag.setLiquidState(0.76, new THREE.Color(0xbae6fd), 0.44);
    scene.add(beakerCoag.group);

    // 2. Bikar 2: Lateks Pekat Putih (tengah)
    const X_LATEX = 0.25;
    const beakerLatex = APP.createBeaker("Bikar 2 / Beaker 2", "Lateks Pekat / Conc. Latex", 0xf8fafc);
    beakerLatex.group.scale.setScalar(1.22);
    beakerLatex.group.position.set(X_LATEX, 0, 0);
    beakerLatex.setLiquidState(0.78, new THREE.Color(0xf8fafc), 0.92);
    scene.add(beakerLatex.group);

    // 3. Stesen Pengering Udara Panas / Ketuhar Mini (kanan)
    const X_DRYER = 2.02;
    const dryerGroup = new THREE.Group();
    dryerGroup.position.set(X_DRYER, 0, 0);
    const dryerBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.66, 0.72, 0.26, 28),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.65 })
    );
    dryerBase.position.y = 0.13;
    dryerBase.castShadow = true;
    dryerGroup.add(dryerBase);

    const heaterCoil = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.035, 10, 28),
      new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.2, roughness: 0.35 })
    );
    heaterCoil.rotation.x = Math.PI / 2;
    heaterCoil.position.y = 0.28;
    dryerGroup.add(heaterCoil);

    const dryerLight = new THREE.PointLight(0xfb923c, 0, 3.2);
    dryerLight.position.set(0, 0.75, 0);
    dryerGroup.add(dryerLight);

    // Zarah udara panas menaik semasa Langkah 3
    const warmAirMeshes = [];
    const warmAirMat = new THREE.MeshBasicMaterial({ color: 0xfdba74, transparent: true, opacity: 0.65 });
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), warmAirMat);
      dryerGroup.add(m);
      warmAirMeshes.push({ mesh: m, a: (i / 12) * Math.PI * 2, phase: (i % 6) / 6 });
    }
    scene.add(dryerGroup);

    // 4. Prosedural PorcelainMold (Acuan Porselin Berkilat + Lapisan Penggumpal + Salutan Getah Lateks)
    const moldRig = new THREE.Group();
    moldRig.position.set(X_COAG, 1.55, 0);

    // Rod pemegang logam di atas acuan
    const clampMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.8 });
    const stemHolder = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.95, 16), clampMat);
    stemHolder.position.y = 1.62;
    moldRig.add(stemHolder);

    const collarRing = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.12, 24), clampMat);
    collarRing.position.y = 1.18;
    moldRig.add(collarRing);

    // Badan acuan porselin putih berkilat
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.14,
      metalness: 0.02,
      clearcoat: 0.92,
      clearcoatRoughness: 0.08
    });
    const porcelainMesh = new THREE.Mesh(
      new THREE.LatheGeometry(createMoldProfilePoints(1.0, 1.16), 36),
      porcelainMat
    );
    porcelainMesh.castShadow = true;
    moldRig.add(porcelainMesh);

    // Lapisan nipis basah penggumpal (kelihatan selepas Langkah 1)
    const coagSheenMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      roughness: 0.08,
      transparent: true,
      opacity: 0.34,
      depthWrite: false
    });
    const coagSheenMesh = new THREE.Mesh(
      new THREE.LatheGeometry(createMoldProfilePoints(1.035, 1.05), 32),
      coagSheenMat
    );
    coagSheenMesh.visible = false;
    moldRig.add(coagSheenMesh);

    // Salutan getah lateks licin membaluti acuan (bertambah tebal jika celupan ke-2!)
    const rubberCoatMat = new THREE.MeshPhysicalMaterial({
      color: 0xfefce8,
      roughness: 0.62,
      metalness: 0.0,
      transparent: true,
      opacity: 0.95,
      clearcoat: 0.2,
      side: THREE.DoubleSide
    });
    const rubberCoatMesh = new THREE.Mesh(
      new THREE.LatheGeometry(createMoldProfilePoints(1.08, 1.04), 36),
      rubberCoatMat
    );
    rubberCoatMesh.visible = false;
    moldRig.add(rubberCoatMesh);

    // Gelang gulungan getah semasa animasi mengupas (Langkah 4)
    const peelCuffMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.205, 0.036, 12, 28),
      rubberCoatMat
    );
    peelCuffMesh.rotation.x = Math.PI / 2;
    peelCuffMesh.position.y = 1.02;
    peelCuffMesh.visible = false;
    moldRig.add(peelCuffMesh);

    // Zarah serbuk talkum putih di sekeliling acuan (Langkah 4)
    const talcGroup = new THREE.Group();
    const talcMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 });
    const talcSpecs = [];
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), talcMat);
      talcGroup.add(m);
      talcSpecs.push({ mesh: m, a: (i / 18) * Math.PI * 2, y0: 0.15 + (i % 6) * 0.16 });
    }
    talcGroup.visible = false;
    moldRig.add(talcGroup);

    scene.add(moldRig);

    // 5. Sarung Jari Getah Terkupas untuk Ujian Kekenyalan & Kalis Air (Langkah 4-5, bebas daripada bibir hadapan Bikar 2)
    const peeledGroup = new THREE.Group();
    peeledGroup.position.set(0.25, 1.08, 1.12);
    const peeledMat = new THREE.MeshPhysicalMaterial({
      color: 0xfef3c7,
      roughness: 0.34,
      metalness: 0.0,
      transparent: true,
      opacity: 0.84,
      clearcoat: 0.38,
      side: THREE.DoubleSide
    });
    const peeledFingerMesh = new THREE.Mesh(
      new THREE.LatheGeometry(createMoldProfilePoints(1.08, 1.02), 36),
      peeledMat
    );
    // Bibir bergulung di bahagian atas sarung jari
    const peeledRim = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.024, 10, 28), peeledMat);
    peeledRim.rotation.x = Math.PI / 2;
    peeledRim.position.y = 1.02;
    peeledGroup.add(peeledFingerMesh, peeledRim);

    // Air biru di dalam sarung jari getah untuk bukti sifat kalis air (tiada kebocoran!)
    const insideWaterMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.165, 0.155, 0.72, 24),
      new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, roughness: 0.12 })
    );
    insideWaterMesh.position.y = 0.44;
    insideWaterMesh.visible = false;
    peeledGroup.add(insideWaterMesh);

    peeledGroup.visible = false;
    scene.add(peeledGroup);

    // Papan label 3D 512px berkontras tinggi bagi setiap stesen utama (berbaris kemas di belakang z = -0.85 tanpa bertindih)
    const lblCoag = APP.createLabelSign("Bikar 1: Penggumpal / Coagulant", "Asid Etanoik / Ca²⁺", {
      width: 1.36,
      height: 0.38,
      borderColor: "#38bdf8"
    });
    lblCoag.mesh.position.set(X_COAG, 2.18, -0.85);
    scene.add(lblCoag.mesh);

    const lblLatex = APP.createLabelSign("Bikar 2: Lateks / Latex", "Zarah Getah (−) / Rubber (−)", {
      width: 1.36,
      height: 0.38,
      borderColor: "#e2e8f0"
    });
    lblLatex.mesh.position.set(X_LATEX, 2.18, -0.85);
    scene.add(lblLatex.mesh);

    const lblDryer = APP.createLabelSign("Pengering Udara / Air Dryer", "Ketuhar / Oven 65 °C", {
      width: 1.36,
      height: 0.38,
      borderColor: "#fb923c"
    });
    lblDryer.mesh.position.set(X_DRYER, 2.18, -0.85);
    scene.add(lblDryer.mesh);

    const lblPeeled = APP.createLabelSign("Produk Getah / Rubber Product", "Kenyal & Kalis Air / Elastic & Waterproof", {
      width: 1.32,
      height: 0.36,
      borderColor: "#34d399"
    });
    lblPeeled.mesh.position.set(0.25, 0.19, 1.72);
    lblPeeled.mesh.rotation.x = -0.38;
    lblPeeled.mesh.visible = false;
    scene.add(lblPeeled.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(moldRig, {
      offset: [0.06, 1.88, 0.04],
      rot: [0.08, 0.15, -0.05],
      pose: "grip",
      scale: 0.86,
      priority: 5,
      activeFn: () => state.dipPhase === "coag" || state.dipPhase === "latex" || state.dipPhase === "dry" || state.dipPhase === "peel"
    });
    autoHand.register(peeledGroup, {
      offset: [0.22, 0.95, 0.04],
      rot: [0.08, 0.15, -0.08],
      pose: "pinch",
      scale: 0.82,
      priority: 4,
      activeFn: () => state.stretchCycle > 0.05
    });

    // Sasaran kedudukan acuan & warna salutan (di-hoist di luar gelung animasi)
    const moldTargetPos = new THREE.Vector3(X_COAG, 1.55, 0);
    const COAT_WET_COL = new THREE.Color(0xfefce8);
    const COAT_DRY_COL = new THREE.Color(0xfef3c7);

    // Kamera lerp
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = {
        fromPos: camera.position.clone(),
        toPos: new THREE.Vector3(...p.pos),
        fromTgt: controls.target.clone(),
        toTgt: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".ld3d-cam-btn").forEach((b) =>
        b.classList.toggle("active", b.getAttribute("data-cam") === key)
      );
    }
    container.querySelectorAll(".ld3d-cam-btn").forEach((b) =>
      b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam")))
    );

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="ld3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const stepLabels = [
        `1. Penggumpal <em class="bi-en-inline">Coagulant</em>`,
        `2. Lateks (10s) <em class="bi-en-inline">Latex</em>`,
        `3. Keringkan <em class="bi-en-inline">Dry</em>`,
        `4. Talkum &amp; Kupas <em class="bi-en-inline">Talc &amp; Peel</em>`,
        `5. Uji Sifat <em class="bi-en-inline">Test</em>`
      ];
      stepBar.innerHTML = stepLabels.map((lbl, i) => {
        const done = (i < 4 && state.step > i) || (i === 4 && state.stretchedOnce && state.waterTestActive);
        const active = !done && (state.step === i || (state.step >= 4 && i === 4));
        return `<div class="ld3d-step-chip ${done ? "done" : active ? "active" : ""}">${done ? "✅ " : ""}${lbl}</div>`;
      }).join("");

      hudK.textContent = `KITARAN CELUPAN / DIP CYCLES: ${state.dipCycles}×`;
      hudV.textContent =
        state.dipPhase === "latex" ? `Rendaman / Immersion: ${state.immersionSec.toFixed(1)} / 10.0 s` :
        state.dipPhase === "dry" ? "Mengering / Drying (65 °C)..." :
        state.dipPhase === "peel" ? "Mengupas Sarung / Peeling Cot..." :
        state.step >= 5 ? "Sarung Jari Kenyal & Kalis Air / Elastic & Waterproof" :
        state.step === 4 ? "Sarung Getah Dikupas / Rubber Cot Peeled" :
        state.step === 3 ? `Salutan Kering / Dry Coat (${state.dipCycles}×)` :
        state.step === 2 ? "Salutan Lateks Putih / White Latex Coat" :
        state.step === 1 ? "Tersalut Penggumpal / Coagulant Coated" : "Acuan Porselin Bersih / Clean Porcelain Mould";

      const busy = state.dipPhase !== "idle";

      actionCard.innerHTML = `
        <h4>Prosedur Aktiviti 4B: Kaedah Celupan Acuan<span class="bi-en">Activity 4B Procedure: Mould Dipping Method</span></h4>
        <p>Hasilkan <strong>sarung jari / tiub getah</strong> menggunakan acuan porselin, larutan penggumpal dan lateks pekat.<span class="bi-en">Produce a <strong>rubber finger cot / tube</strong> using a porcelain mould, coagulant solution and concentrated latex.</span></p>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
          <button type="button" id="ld3S1" class="ld3d-btn ld3d-btn-blue" ${state.step !== 0 || busy ? "disabled" : ""}>
            <span>🧪 Langkah 1: Celup Acuan ke Bikar 1 (Penggumpal Asid / Ca²⁺) &amp; Angkat<span class="bi-en">Step 1: Dip Mould into Beaker 1 (Acid / Ca²⁺ Coagulant) &amp; Lift</span></span>
          </button>
          <button type="button" id="ld3S2" class="ld3d-btn ld3d-btn-amber" ${state.step !== 1 || busy ? "disabled" : ""}>
            <span>🥛 Langkah 2: Rendam dalam Bikar 2 (Lateks Pekat) Selama 10 Saat<span class="bi-en">Step 2: Immerse in Beaker 2 (Concentrated Latex) for 10 Seconds</span></span>
          </button>
          ${state.dipPhase === "latex" ? `
            <div style="font-size:0.72rem;color:#fde68a;display:flex;justify-content:space-between;">
              <span>Masa Rendaman Lateks (Menggumpal Sekata) <em class="bi-en-inline">Latex Immersion Time (Uniform Coagulation)</em></span>
              <strong id="ld3SecTxt" style="font-family:'JetBrains Mono',monospace;">${state.immersionSec.toFixed(1)} s / 10.0 s</strong>
            </div>
            <div class="ld3d-meter"><div class="ld3d-meter-fill" id="ld3SecBar" style="width:${(state.immersionSec / 10) * 100}%"></div></div>
          ` : ""}
          <button type="button" id="ld3S3" class="ld3d-btn ld3d-btn-teal" ${state.step !== 2 || busy ? "disabled" : ""}>
            <span>🔥 Langkah 3: Angkat &amp; Keringkan di Udara Panas / Ketuhar (65 °C)<span class="bi-en">Step 3: Lift &amp; Dry in Warm Air / Oven (65 °C)</span></span>
          </button>
          ${state.step === 3 && state.dipCycles < 2 && !busy ? `
            <button type="button" id="ld3Dip2" class="ld3d-btn ld3d-btn-amber">
              <span>➕ Kitaran Celupan Ke-2 (Pilihan: Tebalkan Lapisan Getah!)<span class="bi-en">2nd Dipping Cycle (Optional: Thicken Rubber Layer!)</span></span>
            </button>
          ` : ""}
          <button type="button" id="ld3S4" class="ld3d-btn ld3d-btn-primary" ${state.step !== 3 || busy ? "disabled" : ""}>
            <span>💨 Langkah 4: Tabur Serbuk Talkum &amp; Kupas Sarung Getah<span class="bi-en">Step 4: Dust Talcum Powder &amp; Peel Off Rubber Cot</span></span>
          </button>
          ${state.step >= 4 ? `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
              <button type="button" id="ld3Stretch" class="ld3d-btn ld3d-btn-blue" ${busy ? "disabled" : ""}>
                <span>💪 Langkah 5a: Regang &amp; Lepas<span class="bi-en">Step 5a: Stretch &amp; Release</span></span>
              </button>
              <button type="button" id="ld3Water" class="ld3d-btn ld3d-btn-teal" ${busy ? "disabled" : ""}>
                <span>💧 Langkah 5b: Uji Kalis Air<span class="bi-en">Step 5b: Waterproof Test</span></span>
              </button>
            </div>
          ` : ""}
        </div>
      `;

      actionCard.querySelector("#ld3S1").addEventListener("click", () => {
        state.dipPhase = "coag";
        state.phaseTimer = 0;
        autoHand.pulse(moldRig, 1.0);
        setCameraPreset("beakers");
        setFeedback("info", `🧪 <strong>Langkah 1:</strong> Acuan porselin dicelup ke dalam <strong>Bikar 1 (larutan penggumpal Ca(NO₃)₂ / asid etanoik cair)</strong>. Ion positif (Ca²⁺ / H⁺) melekat pada permukaan acuan.<span class="bi-en">Step 1: The porcelain mould is dipped into Beaker 1 (Ca(NO₃)₂ / dilute ethanoic acid coagulant solution). Positive ions (Ca²⁺ / H⁺) adhere to the mould surface.</span>`);
        renderUI();
      });

      actionCard.querySelector("#ld3S2").addEventListener("click", () => {
        state.dipPhase = "latex";
        state.phaseTimer = 0;
        state.immersionSec = 0;
        autoHand.pulse(moldRig, 1.0);
        setCameraPreset("beakers");
        setFeedback("warn", `🥛 <strong>Langkah 2:</strong> Acuan bersalut penggumpal direndam perlahan ke dalam <strong>Bikar 2 (Lateks Pekat)</strong> selama 10 saat → ion penggumpal meneutralkan cas negatif zarah getah lalu membentuk lapisan getah putih sekata!<span class="bi-en">Step 2: The coagulant-coated mould is immersed slowly into Beaker 2 (Concentrated Latex) for 10 seconds → coagulant ions neutralise the negative charges on rubber particles to form a uniform white rubber layer!</span>`);
        renderUI();
      });

      actionCard.querySelector("#ld3S3").addEventListener("click", () => {
        state.dipPhase = "dry";
        state.phaseTimer = 0;
        autoHand.pulse(moldRig, 1.0);
        setCameraPreset("overview");
        setFeedback("info", `🔥 <strong>Langkah 3:</strong> Acuan diangkat ke stesen <strong>udara panas / ketuhar (65 °C)</strong>. Air tersejat dan salutan getah putih berubah menjadi lebih lut cahaya dan kukuh.<span class="bi-en">Step 3: The mould is moved to the warm air / oven station (65 °C). Water evaporates and the white rubber coating becomes more translucent and firm.</span>`);
        renderUI();
      });

      const dip2Btn = actionCard.querySelector("#ld3Dip2");
      if (dip2Btn) {
        dip2Btn.addEventListener("click", () => {
          state.step = 0;
          moldTargetPos.set(X_COAG, 1.58, 0);
          autoHand.pulse(moldRig, 0.9);
          setFeedback("info", `➕ <strong>Kitaran Celupan Ke-2 dimulakan!</strong> Acuan diangkat tinggi melepasi bikar kembali ke Bikar 1. Ulangi Langkah 1 → 2 → 3 untuk membina lapisan sarung getah yang lebih tebal dan kuat.<span class="bi-en">2nd Dipping Cycle started! The mould returns to Beaker 1. Repeat Steps 1 → 2 → 3 to build a thicker and stronger rubber layer.</span>`);
          renderUI();
        });
      }

      actionCard.querySelector("#ld3S4").addEventListener("click", () => {
        state.dipPhase = "peel";
        state.phaseTimer = 0;
        state.peelProgress = 0;
        talcGroup.visible = true;
        peelCuffMesh.visible = true;
        autoHand.pulse(moldRig, 1.0);
        setCameraPreset("mold");
        setFeedback("info", `💨 <strong>Langkah 4:</strong> Serbuk <strong>talkum</strong> ditabur nipis supaya getah tidak melekat pada dirinya sendiri, lalu <strong>sarung jari getah</strong> digulung dan dikupas keluar dari acuan porselin!<span class="bi-en">Step 4: Talcum powder is dusted thinly so the rubber does not stick to itself, then the rubber finger cot is rolled and peeled off the porcelain mould!</span>`);
        renderUI();
      });

      const stretchBtn = actionCard.querySelector("#ld3Stretch");
      if (stretchBtn) {
        stretchBtn.addEventListener("click", () => {
          state.step = 5;
          state.stretchedOnce = true;
          state.stretchCycle = 1.0;
          autoHand.pulse(peeledGroup, 1.1);
          setCameraPreset("mold");
          setFeedback("success", `💪 <strong>Ujian Kekenyalan &amp; Sifat Fizikal:</strong> Sarung jari getah asli ini <strong>lembut, kenyal dan kembali ke bentuk asal</strong> selepas diregang, namun <strong>kurang keras dan mempunyai ketahanan haba yang rendah</strong> (menjadi lembut &amp; melekit apabila dipanaskan) berbanding <strong>getah tervulkan</strong> yang mempunyai rangkai silang sulfur.<span class="bi-en">Elasticity &amp; Physical Property Test: This natural rubber finger cot is soft, elastic and returns to its original shape after stretching, but has lower hardness and low heat resistance (becomes soft &amp; sticky when heated) compared to vulcanised rubber with sulphur cross-links.</span>`);
          renderUI();
        });
      }

      const waterBtn = actionCard.querySelector("#ld3Water");
      if (waterBtn) {
        waterBtn.addEventListener("click", () => {
          state.step = 5;
          state.waterTestActive = !state.waterTestActive;
          insideWaterMesh.visible = state.waterTestActive;
          autoHand.pulse(peeledGroup, 0.95);
          setCameraPreset("mold");
          setFeedback("success", state.waterTestActive
            ? `💧 <strong>Ujian Kalis Air:</strong> Air yang diisi ke dalam sarung jari getah <strong>tidak menitis atau bocor</strong>! Filem getah yang sekata bersifat kalis air, namun untuk kegunaan bersuhu tinggi atau tahan lasak, getah asli perlu melalui <strong>pemvulkanan</strong> bagi meningkatkan <strong>kekerasan &amp; ketahanan haba</strong>.<span class="bi-en">Waterproof Test: Water poured into the rubber finger cot does not drip or leak! The uniform rubber film is waterproof, but for high-temperature or heavy-duty use, natural rubber must undergo vulcanisation to increase hardness &amp; heat resistance.</span>`
            : `💧 Air ujian telah dikosongkan daripada sarung jari getah.<span class="bi-en">Test water has been emptied from the rubber finger cot.</span>`);
          renderUI();
        });
      }

      summarySlot.innerHTML = state.step >= 5 ? `
        <div class="ld3d-summary">
          <h4 style="margin:0 0 6px 0;color:#6ee7b7;font-size:0.95rem;">✅ Rumusan Kaedah Celupan Acuan Produk Lateks (SP 12.2.2b)<span class="bi-en">Summary of Latex Product Mould Dipping Process (SP 12.2.2b)</span></h4>
          <p style="margin:0;font-size:0.78rem;color:#cbd5e1;">
            Proses celupan (<em>latex dipping</em>) digunakan secara meluas dalam industri getah Malaysia untuk menghasilkan produk berdinding nipis, anjal dan kalis air seperti <strong>sarung tangan perubatan, belon, tiub getah dan puting botol bayi</strong>.
            <span class="bi-en">The latex dipping process is widely used in the Malaysian rubber industry to produce thin-walled, elastic and waterproof products such as medical gloves, balloons, rubber tubing and baby bottle teats.</span>
          </p>
          <table class="ld3d-table">
            <thead><tr><th>Peringkat Proses / Sifat<span class="bi-en">Process Stage / Property</span></th><th>Fungsi &amp; Prinsip Kimia (KSSM SPM)<span class="bi-en">Function &amp; Chemical Principle (KSSM SPM)</span></th></tr></thead>
            <tbody>
              <tr><td><strong>Celupan Penggumpal (Asid / Ca²⁺)</strong><span class="bi-en">Coagulant Dipping (Acid / Ca²⁺)</span></td><td>Menyaluti acuan dengan kation (H⁺ / Ca²⁺) yang meneutralkan cas negatif membran protein zarah getah sebaik menyentuh lateks.<span class="bi-en">Coats the mould with cations (H⁺ / Ca²⁺) that neutralise the negative charge on the protein membrane of rubber particles upon contact with latex.</span></td></tr>
              <tr><td><strong>Rendaman Lateks (10 saat / ulang)</strong><span class="bi-en">Latex Immersion (10 s / repeat)</span></td><td>Membentuk lapisan getah tergumpal yang sekata di sekeliling acuan. Tempoh rendaman atau celupan ke-2 meningkatkan ketebalan dinding produk.<span class="bi-en">Forms a uniform coagulated rubber layer around the mould. Longer immersion or a 2nd dip increases the wall thickness of the product.</span></td></tr>
              <tr><td><strong>Pengeringan Udara Panas</strong><span class="bi-en">Warm Air Drying</span></td><td>Menyingkirkan air supaya salutan lateks putih menjadi lut cahaya, kering, kukuh dan tidak mudah koyak.<span class="bi-en">Removes water so the white latex coating becomes translucent, dry, firm and tear-resistant.</span></td></tr>
              <tr><td><strong>Taburan Serbuk Talkum</strong><span class="bi-en">Talcum Powder Dusting</span></td><td>Mengelakkan permukaan getah yang melekit daripada bercantum ketika dikupas daripada acuan porselin.<span class="bi-en">Prevents sticky rubber surfaces from sticking together when peeled off the porcelain mould.</span></td></tr>
              <tr><td><strong>Kekerasan, Ketahanan Haba &amp; Perbandingan dengan Getah Tervulkan</strong><span class="bi-en">Hardness, Heat Resistance &amp; Comparison with Vulcanised Rubber</span></td><td>Produk <strong>getah asli tak tervulkan</strong> lebih <strong>lembut</strong>, <strong>kekerasan rendah</strong> dan <strong>ketahanan haba rendah</strong> (mudah melembut/melekit bila panas). Sebaliknya, <strong>getah tervulkan</strong> mempunyai <strong>rangkai silang sulfur (–S–S–)</strong> antara rantai polimer → lebih <strong>keras, lebih kenyal, lebih kuat</strong> dan mempunyai <strong>ketahanan haba lebih tinggi</strong>.<span class="bi-en">Unvulcanised natural rubber products are softer with low hardness and low heat resistance (soften/turn sticky when heated). In contrast, vulcanised rubber has sulphur cross-links (–S–S–) between polymer chains → harder, more elastic, stronger and higher heat resistance.</span></td></tr>
            </tbody>
          </table>
        </div>
      ` : "";
    }

    function resetLab() {
      state.step = 0;
      state.dipCycles = 0;
      state.dipPhase = "idle";
      state.phaseTimer = 0;
      state.immersionSec = 0;
      state.coatingOpacity = 0;
      state.dryProgress = 0;
      state.peelProgress = 0;
      state.stretchCycle = 0;
      state.stretchedOnce = false;
      state.waterTestActive = false;

      moldTargetPos.set(X_COAG, 1.55, 0);
      moldRig.position.copy(moldTargetPos);
      moldRig.visible = true;
      coagSheenMesh.visible = false;
      rubberCoatMesh.visible = false;
      rubberCoatMesh.scale.set(1, 1, 1);
      rubberCoatMat.color.setHex(0xfefce8);
      rubberCoatMat.opacity = 0.95;
      peelCuffMesh.visible = false;
      talcGroup.visible = false;
      peeledGroup.visible = false;
      lblPeeled.mesh.visible = false;
      peeledGroup.scale.set(1, 1, 1);
      insideWaterMesh.visible = false;
      dryerLight.intensity = 0;
      heaterCoil.material.emissiveIntensity = 0.2;

      setCameraPreset("overview");
      setFeedback("info", `🧪 <strong>Langkah 1:</strong> Celupkan acuan porselin bersih ke dalam <strong>Bikar 1 (larutan penggumpal Asid / Ca²⁺)</strong> dan angkat keluar.<span class="bi-en">Step 1: Dip the clean porcelain mould into Beaker 1 (Acid / Ca²⁺ coagulant solution) and lift it out.</span>`);
      renderUI();
    }

    container.querySelector("#ld3ResetBtn").addEventListener("click", resetLab);

    // ======================== ANIMATION LOOP ========================
    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min(0.25, (now - lastTs) / 1000));
      lastTs = now;
      elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      // Animasi fasa celupan
      if (state.dipPhase === "coag") {
        state.phaseTimer += dt;
        const t = state.phaseTimer;
        if (t < 0.55) {
          moldTargetPos.set(X_COAG, 1.58, 0);
        } else if (t < 1.35) {
          moldTargetPos.set(X_COAG, 0.26, 0);
        } else if (t < 1.85) {
          moldTargetPos.set(X_COAG, 0.26, 0);
          coagSheenMesh.visible = true;
        } else if (t < 2.55) {
          moldTargetPos.set(X_COAG, 1.58, 0);
        } else {
          moldTargetPos.set(X_LATEX, 1.58, 0);
          state.dipPhase = "idle";
          state.step = 1;
          renderUI();
        }
      } else if (state.dipPhase === "latex") {
        state.phaseTimer += dt;
        const t = state.phaseTimer;
        if (t < 0.7) {
          moldTargetPos.set(X_LATEX, 0.24, 0);
        } else if (t < 3.2) {
          // 2.5s masa nyata mewakili 10.0 saat rendaman lateks!
          moldTargetPos.set(X_LATEX, 0.24, 0);
          state.immersionSec = Math.min(10.0, ((t - 0.7) / 2.5) * 10.0);
          const frac = state.immersionSec / 10.0;
          rubberCoatMesh.visible = true;
          const thick = 1.0 + state.dipCycles * 0.045 + frac * 0.045;
          rubberCoatMesh.scale.set(thick, 1.0, thick);
          rubberCoatMat.color.setHex(0xfefce8);
          rubberCoatMat.opacity = 0.35 + frac * 0.62;
          const secEl = actionCard.querySelector("#ld3SecTxt");
          const barEl = actionCard.querySelector("#ld3SecBar");
          if (secEl) secEl.textContent = `${state.immersionSec.toFixed(1)} s / 10.0 s`;
          if (barEl) barEl.style.width = `${frac * 100}%`;
          hudV.textContent = `Rendaman / Immersion: ${state.immersionSec.toFixed(1)} / 10.0 s`;
        } else if (t < 3.95) {
          moldTargetPos.set(X_LATEX, 1.58, 0);
        } else {
          state.dipCycles += 1;
          state.dipPhase = "idle";
          state.step = 2;
          setFeedback("success", `🥛 <strong>Lapisan Lateks #${state.dipCycles} Terbentuk!</strong> Salutan getah putih yang sekata telah tergumpal pada acuan porselin. Teruskan ke <strong>Langkah 3</strong> untuk mengeringkannya.<span class="bi-en">Latex Layer #${state.dipCycles} Formed! A uniform white rubber coating has coagulated on the porcelain mould. Proceed to Step 3 to dry it.</span>`);
          renderUI();
        }
      } else if (state.dipPhase === "dry") {
        state.phaseTimer += dt;
        const t = state.phaseTimer;
        if (t < 0.45) {
          moldTargetPos.set(X_DRYER, 1.58, 0);
        } else {
          moldTargetPos.set(X_DRYER, 0.88, 0);
        }
        const p = Math.max(0, Math.min(1, (t - 0.45) / 2.1));
        state.dryProgress = p;
        dryerLight.intensity = 1.5 + Math.sin(elapsed * 8) * 0.25;
        heaterCoil.material.emissiveIntensity = 1.6;
        // Warna salutan berubah daripada putih susu kepada krim lut cahaya & kukuh
        rubberCoatMat.color.copy(COAT_WET_COL).lerp(COAT_DRY_COL, p);
        rubberCoatMat.opacity = 0.96 - p * 0.14;
        rubberCoatMat.roughness = 0.62 - p * 0.26;
        warmAirMeshes.forEach((w) => {
          const cyc = (w.phase + elapsed * 0.65) % 1;
          w.mesh.visible = true;
          w.mesh.position.set(Math.cos(w.a + elapsed) * 0.32, 0.32 + cyc * 1.35, Math.sin(w.a + elapsed) * 0.32);
          w.mesh.scale.setScalar(Math.sin(cyc * Math.PI) * 0.9 + 0.01);
        });
        if (p >= 1) {
          state.dipPhase = "idle";
          state.step = 3;
          dryerLight.intensity = 0;
          heaterCoil.material.emissiveIntensity = 0.2;
          warmAirMeshes.forEach((w) => { w.mesh.visible = false; });
          setFeedback("success", state.dipCycles < 2
            ? `🔥 <strong>Salutan Kering &amp; Kukuh (1 Lapisan)!</strong> Anda boleh lakukan <strong>Celupan Ke-2 (Pilihan)</strong> untuk menebalkan sarung getah, ATAU terus ke <strong>Langkah 4</strong> untuk menabur talkum dan mengupasnya.<span class="bi-en">Coating Dry &amp; Firm (1 Layer)! You may perform a 2nd Dip (Optional) to thicken the rubber cot, OR proceed to Step 4 to dust talc and peel it off.</span>`
            : `🔥 <strong>Salutan 2 Lapisan Kering &amp; Sangat Tebal!</strong> Teruskan ke <strong>Langkah 4</strong> untuk menabur serbuk talkum dan mengupas sarung jari getah.<span class="bi-en">2-Layer Coating Dry &amp; Very Thick! Proceed to Step 4 to dust talcum powder and peel off the rubber finger cot.</span>`);
          renderUI();
        }
      } else if (state.dipPhase === "peel") {
        state.phaseTimer += dt;
        moldTargetPos.set(0.25, 1.52, 1.12);
        const p = Math.min(1, state.phaseTimer / 2.2);
        state.peelProgress = p;
        // Zarah talkum berterbangan lembut
        talcSpecs.forEach((s) => {
          s.mesh.position.set(
            Math.cos(s.a + elapsed * 2) * (0.24 + p * 0.14),
            s.y0 - p * 0.25,
            Math.sin(s.a + elapsed * 2) * (0.24 + p * 0.14)
          );
        });
        // Gulungan sarung getah meluncur turun dari atas acuan ke bawah
        peelCuffMesh.position.y = 1.02 * (1 - p);
        rubberCoatMesh.scale.y = Math.max(0.02, 1 - p);
        if (p > 0.35) {
          peeledGroup.visible = true;
          lblPeeled.mesh.visible = true;
          const emerge = (p - 0.35) / 0.65;
          peeledGroup.position.set(0.25, 1.48 - emerge * 0.92, 1.12);
          const thk = state.dipCycles >= 2 ? 1.12 : 1.04;
          peeledGroup.scale.set(thk, 0.4 + emerge * 0.6, thk);
        }
        if (p >= 1) {
          state.dipPhase = "idle";
          state.step = 4;
          rubberCoatMesh.visible = false;
          coagSheenMesh.visible = false;
          peelCuffMesh.visible = false;
          talcGroup.visible = false;
          moldTargetPos.set(-1.95, 1.65, -0.65);
          peeledGroup.position.set(0.25, 0.56, 1.12);
          const thk = state.dipCycles >= 2 ? 1.12 : 1.04;
          peeledGroup.scale.set(thk, 1.0, thk);
          setFeedback("success", `🧤 <strong>Sarung Jari Getah Berjaya Dikupas!</strong> Sekarang lakukan <strong>Langkah 5a (Regang &amp; Lepas)</strong> dan <strong>Langkah 5b (Uji Kalis Air)</strong> untuk membuktikan sifat fizikal produk lateks.<span class="bi-en">Rubber Finger Cot Peeled Off Successfully! Now carry out Step 5a (Stretch &amp; Release) and Step 5b (Waterproof Test) to verify the physical properties of latex products.</span>`);
          renderUI();
        }
      } else {
        warmAirMeshes.forEach((w) => { w.mesh.visible = false; });
      }

      // Pergerakan lancar acuan porselin (angkat tinggi melepasi bibir bikar sebelum melintang)
      if (Math.abs(moldTargetPos.x - moldRig.position.x) > 0.25 && moldRig.position.y < 1.52 && moldTargetPos.y >= 1.52) {
        moldRig.position.y += (moldTargetPos.y - moldRig.position.y) * Math.min(1, dt * 10);
      } else {
        moldRig.position.lerp(moldTargetPos, Math.min(1, dt * 5.2));
      }

      // Animasi regangan & pantulan anjal sarung jari getah (Langkah 5)
      if (state.stretchCycle > 0) {
        state.stretchCycle = Math.max(0, state.stretchCycle - dt * 0.55);
        const s = Math.sin((1 - state.stretchCycle) * Math.PI);
        const stretchY = 1.0 + s * 0.52;
        const baseXZ = state.dipCycles >= 2 ? 1.12 : 1.04;
        const thinXZ = baseXZ / Math.sqrt(stretchY);
        peeledGroup.scale.set(thinXZ, stretchY, thinXZ);
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520);
      const h = Math.max(300, stageWrap.clientHeight || 465);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    resetLab();
    rafId = requestAnimationFrame(animate);

    return function dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener("resize", onResize);
      controls.dispose();
      APP.disposeObject3D(scene);
      if (envRT) envRT.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }

  global.KIMIA_LATEX_DIPPING_3D = { mountLatexDippingLab3D };
})(window);
