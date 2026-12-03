/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D T5 Bab 4 (SP 12.1.2 • Aktiviti 4A)
   Pempolimeran Kondensasi — Penghasilan Nilon (Nilon-6,10)
   Sifar geometri radas kaca baharu (guna semula Beaker, GlassRod,
   MeasuringCylinder & WashBottle daripada ApparatusLibrary.js).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.0, 2.55, 5.55], target: [0.0, 1.12, 0.0] },
    interface: { pos: [0.14, 0.92, 2.15], target: [0.0, 0.56, 0.0] },
    rod: { pos: [0.32, 2.22, 2.38], target: [0.0, 1.96, 0.0] },
    tensile: { pos: [0.0, 1.72, 3.25], target: [0.0, 1.45, 0.85] }
  };

  function injectStyles() {
    if (document.getElementById("ny3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ny3d-styles";
    s.textContent = `
      .ny3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.26); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .ny3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ny3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(168,85,247,0.18); border: 1px solid rgba(192,132,252,0.48); color: #e9d5ff; }
      .ny3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ny3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .ny3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .ny3d-steps { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 6px; margin-bottom: 12px; }
      @media (max-width:680px){ .ny3d-steps { grid-template-columns: repeat(2,minmax(0,1fr)); } }
      .ny3d-step-chip { background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 9px; padding: 6px 8px; font-size: 0.71rem; font-weight: 700; color: #94a3b8; }
      .ny3d-step-chip.active { border-color: #38bdf8; color: #f8fafc; background: rgba(2,132,199,0.24); }
      .ny3d-step-chip.done { border-color: rgba(52,211,153,0.6); color: #6ee7b7; background: rgba(16,185,129,0.14); }
      .ny3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ny3d-grid { grid-template-columns: 1fr; } }
      .ny3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ny3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ny3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(192,132,252,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .ny3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ny3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .ny3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .ny3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .ny3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .ny3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .ny3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .ny3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ny3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .ny3d-btn-purple { background: linear-gradient(135deg,#7c3aed,#a855f7); color: #fff; }
      .ny3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .ny3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .ny3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .ny3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ny3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .ny3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .ny3d-meter { height: 8px; border-radius: 999px; background: rgba(30,41,59,0.9); overflow: hidden; margin-top: 7px; border: 1px solid rgba(148,163,184,0.22); }
      .ny3d-meter-fill { height: 100%; background: linear-gradient(90deg,#a855f7,#38bdf8); transition: width 0.2s; }
      .ny3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
      .ny3d-eq { font-family: 'JetBrains Mono', monospace; background: rgba(30,41,59,0.85); border: 1px solid rgba(192,132,252,0.4); border-radius: 10px; padding: 10px 12px; font-size: 0.78rem; color: #f8fafc; line-height: 1.65; overflow-x: auto; margin-top: 8px; }
      .ny3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .ny3d-table th, .ny3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 8px; text-align: left; }
      .ny3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
    `;
    document.head.appendChild(s);
  }

  function mountNylonSynthesisLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="ny3d-shell"><div class="ny3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      step: 0, // 0=init, 1=aqueous poured, 2=organic poured (2 layers + nylon film), 3=winding on glass rod, 4=rinsed & tensile tested
      pourAqAnim: 0,
      pourOrgAnim: 0,
      winding: false,
      windProgress: 0, // 0..1 (length of nylon pulled onto rod)
      rinsingTimer: 0,
      rinsed: false,
      tensileAnim: 0,
      tensileTested: false
    };

    container.innerHTML = `
      <div class="ny3d-shell">
        <div class="ny3d-head">
          <div>
            <span class="ny3d-pill">T5 Bab 4 • Polimer • SP 12.1.2 (Aktiviti 4A) <em class="bi-en-inline">F5 Ch. 4 • Polymers • LS 12.1.2 (Activity 4A)</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Pempolimeran Kondensasi: Penghasilan Benang Nilon (Nilon-6,10)<span class="bi-en">Condensation Polymerisation: Synthesis of Nylon Thread (Nylon-6,10)</span></h3>
          </div>
          <div class="ny3d-cam-bar">
            <button type="button" class="ny3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="ny3d-cam-btn" data-cam="interface">🧪 Zum Antara Muka <em class="bi-en-inline">Zoom Interface</em></button>
            <button type="button" class="ny3d-cam-btn" data-cam="rod">🧵 Zum Gulungan Rod <em class="bi-en-inline">Zoom Rod Winding</em></button>
            <button type="button" class="ny3d-cam-btn" data-cam="tensile">💪 Zum Regangan <em class="bi-en-inline">Zoom Tensile Test</em></button>
          </div>
        </div>

        <div class="ny3d-steps" id="ny3StepBar"></div>

        <div class="ny3d-grid">
          <div class="ny3d-stage" id="ny3StageWrap">
            <div class="ny3d-hud">
              <div style="font-size:0.63rem;color:#d8b4fe;font-weight:800;" id="ny3HudK">PROSES SINTESIS / SYNTHESIS PROCESS</div>
              <div id="ny3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">Bikar Kosong / Empty Beaker</div>
            </div>
            <div class="ny3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Perhatikan <strong>2 lapisan tak bercampur</strong> &amp; <strong>benang nilon</strong> tergulung pada rod kaca <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Observe 2 immiscible layers &amp; nylon thread wound onto the glass rod</em></div>
          </div>

          <div class="ny3d-panel">
            <div id="ny3FeedbackSlot"></div>
            <div class="ny3d-card" id="ny3ActionCard"></div>
            <div class="ny3d-card" style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula eksperimen sintesis nilon <em class="bi-en-inline">Reset nylon synthesis experiment</em></span>
              <button type="button" id="ny3ResetBtn" class="ny3d-btn ny3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="ny3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#ny3StageWrap");
    const stepBar = container.querySelector("#ny3StepBar");
    const hudK = container.querySelector("#ny3HudK");
    const hudV = container.querySelector("#ny3HudV");
    const feedbackSlot = container.querySelector("#ny3FeedbackSlot");
    const actionCard = container.querySelector("#ny3ActionCard");
    const summarySlot = container.querySelector("#ny3SummarySlot");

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
    controls.maxDistance = 11.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyL = new THREE.DirectionalLight(0xffffff, 1.38);
    keyL.position.set(4.5, 8.5, 5.5);
    keyL.castShadow = true;
    scene.add(keyL);
    scene.add(APP.createLabBench());

    // 1. Bikar Kecil Tindak Balas di tengah (skala 1.24 supaya 2 lapisan & filem nilon sangat jelas)
    const BEAKER_SCALE = 1.24;
    const reactionBeaker = APP.createBeaker("Bikar 100 cm³ / Beaker", "Nilon-6,10 / Nylon-6,10", 0xbae6fd);
    reactionBeaker.group.scale.setScalar(BEAKER_SCALE);
    reactionBeaker.group.position.set(0, 0, 0);
    reactionBeaker.setLiquidState(0, new THREE.Color(0xbae6fd), 0.45);
    scene.add(reactionBeaker.group);

    // Lapisan organik atas (Dekanadioil diklorida dalam sikloheksana — ketumpatan lebih rendah, terapung di atas lapisan akueus!)
    const orgLayerMat = new THREE.MeshPhysicalMaterial({
      color: 0xfef08a,
      roughness: 0.1,
      transparent: true,
      opacity: 0.42,
      ior: 1.42,
      depthWrite: false
    });
    const orgLayerMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.468, 0.465, 0.34, 32), orgLayerMat);
    orgLayerMesh.position.y = 0.56;
    orgLayerMesh.visible = false;
    orgLayerMesh.renderOrder = 4;
    reactionBeaker.group.add(orgLayerMesh);

    // Filem Nilon putih lut cahaya tepat pada sempadan antara muka dua cecair (y_local = 0.385)
    const nylonMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.36,
      metalness: 0.04,
      transparent: true,
      opacity: 0.9,
      clearcoat: 0.4,
      side: THREE.DoubleSide
    });
    const filmGroup = new THREE.Group();
    filmGroup.position.y = 0.385;
    const filmDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.462, 0.462, 0.022, 32), nylonMat);
    filmGroup.add(filmDisc);
    // Kon tarikan halus di tengah filem apabila benang ditarik ke atas
    const filmCone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.24, 24, 1, true), nylonMat);
    filmCone.position.y = 0.12;
    filmCone.visible = false;
    filmGroup.add(filmCone);
    filmGroup.visible = false;
    filmGroup.renderOrder = 5;
    reactionBeaker.group.add(filmGroup);

    // 2. Silinder Penyukat 10 cm³ (Kiri: 1,6-Heksanadiamina akueus + NaOH)
    const cylAq = APP.createMeasuringCylinder(10, "1,6-Heksanadiamina / 1,6-Hexanediamine", "ak/aq + NaOH", 0x7dd3fc);
    const AQ_REST = new THREE.Vector3(-1.82, 0, 0.22);
    const AQ_POUR = new THREE.Vector3(-1.92, 1.05, 0.02);
    cylAq.group.position.copy(AQ_REST);
    cylAq.setFillFraction(0.86);
    scene.add(cylAq.group);

    // 3. Silinder Penyukat 10 cm³ (Kanan: Dekanadioil Diklorida dalam sikloheksana)
    const cylOrg = APP.createMeasuringCylinder(10, "Dekanadioil Diklorida / Decanedioyl Dichloride", "sikloheksana / cyclohexane", 0xfde047);
    const ORG_REST = new THREE.Vector3(1.82, 0, 0.22);
    const ORG_POUR = new THREE.Vector3(2.02, 1.06, 0.02);
    cylOrg.group.position.copy(ORG_REST);
    cylOrg.setFillFraction(0.86);
    scene.add(cylOrg.group);

    // Aliran tuangan cecair (sejajar tepat dengan bibir silinder penyukat condong)
    const streamAq = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.024, 1.28, 10),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.72 })
    );
    streamAq.position.set(-0.22, 1.15, 0.02);
    streamAq.rotation.z = 0;
    streamAq.visible = false;
    scene.add(streamAq);

    const streamOrg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.022, 1.24, 10),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.78 })
    );
    streamOrg.position.set(0.30, 1.15, 0.02);
    streamOrg.rotation.z = 0;
    streamOrg.visible = false;
    scene.add(streamOrg);

    // 4. Rod Kaca Melintang Boleh Putar (GlassRod daripada ApparatusLibrary + Gelung Benang Nilon)
    const ROD_Y = 2.08;
    const rodPivot = new THREE.Group();
    rodPivot.position.set(0, ROD_Y, 0);
    const glassRod = APP.createGlassRod();
    // Orientasikan rod kaca secara mendatar di sepanjang paksi X berpusat pada x = 0
    glassRod.group.position.set(0.925, 0, 0);
    glassRod.group.rotation.z = Math.PI / 2;
    rodPivot.add(glassRod.group);

    // Gelung lilitan benang nilon di sekeliling rod kaca (22 gelung padat yang bertambah secara progresif)
    const coilRings = [];
    const coilGroup = new THREE.Group();
    for (let i = 0; i < 22; i++) {
      const layer = Math.floor(i / 11);
      const posIdx = i % 11;
      const ringRadius = 0.044 + layer * 0.024;
      const ringTube = 0.014 + layer * 0.004;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(ringRadius, ringTube, 10, 24), nylonMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.x = (posIdx - 5) * 0.036 + (layer * 0.014);
      ring.visible = false;
      coilGroup.add(ring);
      coilRings.push(ring);
    }
    rodPivot.add(coilGroup);

    // Pemegang hujung kanan rod untuk memutar (knob visual halus)
    const knobMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, metalness: 0.2 });
    const turnKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.14, 16), knobMat);
    turnKnob.rotation.z = Math.PI / 2;
    turnKnob.position.x = 0.95;
    rodPivot.add(turnKnob);

    const ROD_PARK_POS = new THREE.Vector3(0, 2.55, -1.35);
    const ROD_ACTIVE_POS = new THREE.Vector3(0, ROD_Y, 0);
    rodPivot.position.copy(ROD_PARK_POS);
    rodPivot.visible = false;
    scene.add(rodPivot);

    // 5. Prosedural NylonThread (TubeGeometry memanjang lancar dari antara muka ke rod kaca berputar!)
    const INTERFACE_WORLD_Y = 0.385 * BEAKER_SCALE; // ~0.477
    const threadCurvePts = [
      new THREE.Vector3(0.0, 0.0, 0.0),
      new THREE.Vector3(0.012, 0.42, 0.008),
      new THREE.Vector3(-0.01, 0.85, -0.008),
      new THREE.Vector3(0.008, 1.25, 0.005),
      new THREE.Vector3(0.0, ROD_Y - INTERFACE_WORLD_Y, 0.0)
    ];
    const threadCurve = new THREE.CatmullRomCurve3(threadCurvePts);
    const nylonThreadMesh = new THREE.Mesh(
      new THREE.TubeGeometry(threadCurve, 36, 0.016, 10, false),
      nylonMat
    );
    nylonThreadMesh.position.set(0, INTERFACE_WORLD_Y, 0);
    nylonThreadMesh.scale.set(1, 0.01, 1);
    nylonThreadMesh.visible = false;
    nylonThreadMesh.renderOrder = 7;
    scene.add(nylonThreadMesh);

    // 6. Botol Pencuci Air Suling (untuk Langkah 4: bilas benang nilon tepat pada z = 0.0)
    const washBottle = APP.createWashBottle("Air Suling / Distilled Water");
    washBottle.group.position.set(1.22, 0.82, 0.0);
    washBottle.group.visible = false;
    scene.add(washBottle.group);

    // 7. Jalur Ujian Kekuatan Regangan (Langkah 4 — benang nilon ditarik & dilepas, bebas daripada bibir hadapan bikar)
    const tensileGroup = new THREE.Group();
    tensileGroup.position.set(0, 1.48, 1.05);
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.38, metalness: 0.72 });
    const leftGrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.14), gripMat);
    const rightGrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.14), gripMat);
    const sampleStrandCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.55, 0, 0),
      new THREE.Vector3(0, -0.04, 0),
      new THREE.Vector3(0.55, 0, 0)
    ]);
    const sampleStrand = new THREE.Mesh(
      new THREE.TubeGeometry(sampleStrandCurve, 24, 0.022, 10, false),
      nylonMat
    );
    leftGrip.position.x = -0.58;
    rightGrip.position.x = 0.58;
    tensileGroup.add(leftGrip, rightGrip, sampleStrand);
    const lblTensile = APP.createLabelSign("Ujian Regangan / Tensile Test", "Nilon Kuat & Kenyal / Strong & Elastic", {
      width: 1.18,
      height: 0.34,
      borderColor: "#34d399"
    });
    lblTensile.mesh.position.set(0.0, 0.42, 0.0);
    tensileGroup.add(lblTensile.mesh);
    tensileGroup.visible = false;
    scene.add(tensileGroup);

    // Papan label 3D 512px berkontras tinggi bagi setiap stesen utama
    const lblBeaker = APP.createLabelSign("Bikar / Reaction Beaker", "2 Lapisan / Layers → Nilon-6,10", {
      width: 1.36,
      height: 0.38,
      borderColor: "#a855f7"
    });
    lblBeaker.mesh.position.set(0.0, 0.20, 1.06);
    lblBeaker.mesh.rotation.x = -0.36;
    scene.add(lblBeaker.mesh);

    const lblAq = APP.createLabelSign("Larutan B (Akueus) / Aqueous", "1,6-Diaminoheksana + NaOH", {
      width: 1.36,
      height: 0.38,
      borderColor: "#38bdf8"
    });
    lblAq.mesh.position.set(-1.82, 0.20, 0.98);
    lblAq.mesh.rotation.x = -0.36;
    scene.add(lblAq.mesh);

    const lblOrg = APP.createLabelSign("Larutan A (Organik) / Organic", "Dekanadioil Diklorida / Decanedioyl Dichloride", {
      width: 1.36,
      height: 0.38,
      borderColor: "#facc15"
    });
    lblOrg.mesh.position.set(1.82, 0.20, 0.98);
    lblOrg.mesh.rotation.x = -0.36;
    scene.add(lblOrg.mesh);

    const lblRod = APP.createLabelSign("Rod Kaca / Glass Rod", "Benang Nilon-6,10 / Nylon Thread", {
      width: 1.32,
      height: 0.36,
      borderColor: "#c084fc"
    });
    lblRod.mesh.position.set(0.0, 2.54, -0.32);
    lblRod.mesh.visible = false;
    scene.add(lblRod.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(cylAq.group, {
      offset: [0.32, 1.12, 0.05],
      rot: [0.10, 0.15, 0.12],
      pose: "grip",
      scale: 0.86,
      priority: 5,
      activeFn: () => state.pourAqAnim > 0.02
    });
    autoHand.register(cylOrg.group, {
      offset: [0.32, 1.12, 0.05],
      rot: [0.10, 0.15, -0.10],
      pose: "grip",
      scale: 0.86,
      priority: 5,
      activeFn: () => state.pourOrgAnim > 0.02
    });
    autoHand.register(turnKnob, {
      offset: [0.08, 0.02, 0.04],
      rot: [0.08, 0.14, 0.0],
      pose: "pinch",
      scale: 0.80,
      priority: 4,
      activeFn: () => state.winding
    });
    autoHand.register(washBottle.group, {
      offset: [0.32, 0.52, 0.06],
      rot: [0.10, 0.15, -0.06],
      pose: "grip",
      scale: 0.86,
      priority: 5,
      activeFn: () => state.rinsingTimer > 0.05
    });
    autoHand.register(rightGrip, {
      offset: [0.10, 0.02, 0.04],
      rot: [0.08, 0.14, 0.0],
      pose: "pinch",
      scale: 0.78,
      priority: 3,
      activeFn: () => state.tensileTested && state.tensileAnim > 0.05
    });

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
      container.querySelectorAll(".ny3d-cam-btn").forEach((b) =>
        b.classList.toggle("active", b.getAttribute("data-cam") === key)
      );
    }
    container.querySelectorAll(".ny3d-cam-btn").forEach((b) =>
      b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam")))
    );

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="ny3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const stepTitles = [
        "1. Lapisan Akueus <em class=\"bi-en-inline\">Aqueous Layer</em>",
        "2. Lapisan Organik <em class=\"bi-en-inline\">Organic Layer</em>",
        "3. Gulung Nilon <em class=\"bi-en-inline\">Wind Nylon</em>",
        "4. Bilas & Uji <em class=\"bi-en-inline\">Rinse & Test</em>"
      ];
      stepBar.innerHTML = stepTitles.map((t, i) => {
        const done = (i < 2 && state.step > i) || (i === 2 && state.windProgress >= 0.75) || (i === 3 && state.tensileTested);
        const active = !done && ((i === 0 && state.step === 0) || (i === 1 && state.step === 1) || (i === 2 && (state.step === 2 || (state.step === 3 && state.windProgress < 0.75))) || (i === 3 && state.windProgress >= 0.75 && !state.tensileTested));
        const cls = done ? "done" : active ? "active" : "";
        return `<div class="ny3d-step-chip ${cls}">${done ? "✅ " : ""}${t}</div>`;
      }).join("");

      const pct = Math.round(state.windProgress * 100);
      hudK.textContent = "PEMPOLIMERAN KONDENSASI / CONDENSATION POLYMERISATION";
      hudV.textContent =
        state.tensileTested ? "Nilon Kuat & Kenyal / Strong & Elastic" :
        state.rinsed ? "Sedia Uji Regangan / Ready for Tensile Test" :
        state.step >= 3 ? `Gulungan Benang / Thread Wound: ${pct}%` :
        state.step === 2 ? "2 Lapisan + Filem Nilon / 2 Layers + Film" :
        state.step === 1 ? "Lapisan Akueus / Aqueous Layer (10 cm³)" : "Bikar Kosong / Empty Beaker";

      const pouringAq = state.pourAqAnim > 0;
      const pouringOrg = state.pourOrgAnim > 0;

      actionCard.innerHTML = `
        <h4>Prosedur Aktiviti 4A: Penghasilan Nilon (SP 12.1.2)<span class="bi-en">Activity 4A Procedure: Synthesis of Nylon (LS 12.1.2)</span></h4>
        <p>Sintesiskan poliamida <strong>Nilon-6,10</strong> pada antara muka dua cecair tak bercampur melalui pempolimeran kondensasi.<span class="bi-en">Synthesise polyamide <strong>Nylon-6,10</strong> at the interface of two immiscible liquids via condensation polymerisation.</span></p>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
          <button type="button" id="ny3S1" class="ny3d-btn ny3d-btn-blue" ${state.step !== 0 ? "disabled" : ""}>
            <span>💧 Langkah 1: Tuang 10.0 cm³ 1,6-Heksanadiamina (ak + NaOH) <em class="bi-en-inline">Step 1: Pour 10.0 cm³ 1,6-Hexanediamine (aq + NaOH)</em></span>
          </button>
          <button type="button" id="ny3S2" class="ny3d-btn ny3d-btn-amber" ${state.step !== 1 || pouringAq ? "disabled" : ""}>
            <span>${pouringAq ? "⏳ Menuang Lapisan Akueus... <em class=\"bi-en-inline\">Pouring Aqueous Layer...</em>" : "🧪 Langkah 2: Tuang Perlahan 10.0 cm³ Dekanadioil Diklorida di Dinding Bikar <em class=\"bi-en-inline\">Step 2: Slowly Pour 10.0 cm³ Decanedioyl Dichloride Down Wall</em>"}</span>
          </button>
          <button type="button" id="ny3S3" class="ny3d-btn ny3d-btn-purple" ${state.step < 2 || state.step >= 4 || pouringOrg ? "disabled" : ""}>
            <span>${pouringOrg ? "⏳ Menuang Lapisan Organik... <em class=\"bi-en-inline\">Pouring Organic Layer...</em>" : state.winding ? "⏸️ Henti Putar Rod Kaca <em class=\"bi-en-inline\">Pause Winding Glass Rod</em>" : state.windProgress >= 1 ? "✅ Gulungan Benang Nilon Selesai (100%) <em class=\"bi-en-inline\">Nylon Thread Winding Complete</em>" : "🧵 Langkah 3: Angkat Filem dengan Forsep & Putar Rod Kaca <em class=\"bi-en-inline\">Step 3: Lift Film with Forceps & Wind onto Glass Rod</em>"}</span>
          </button>
          ${state.step >= 3 ? `
            <div style="font-size:0.72rem;color:#cbd5e1;display:flex;justify-content:space-between;">
              <span>Panjang Benang Tergulung pada Rod Kaca <em class="bi-en-inline">Length of Thread Wound on Glass Rod</em></span>
              <strong style="color:#d8b4fe;font-family:'JetBrains Mono',monospace;">${(state.windProgress * 45).toFixed(0)} cm</strong>
            </div>
            <div class="ny3d-meter"><div class="ny3d-meter-fill" style="width:${pct}%"></div></div>
          ` : ""}
          <button type="button" id="ny3S4" class="ny3d-btn ny3d-btn-primary" ${state.windProgress < 0.75 || state.tensileTested ? "disabled" : ""}>
            <span>${!state.rinsed ? "🚿 Langkah 4a: Bilas Benang Nilon dengan Air Suling <em class=\"bi-en-inline\">Step 4a: Rinse Nylon Thread with Distilled Water</em>" : "💪 Langkah 4b: Uji Kekuatan Regangan Benang Nilon <em class=\"bi-en-inline\">Step 4b: Test Tensile Strength of Nylon Thread</em>"}</span>
          </button>
        </div>
      `;

      actionCard.querySelector("#ny3S1").addEventListener("click", () => {
        state.step = 1;
        state.pourAqAnim = 1.0;
        streamAq.visible = true;
        autoHand.pulse(cylAq.group, 1.0);
        setCameraPreset("overview");
        setFeedback("info", "💧 <strong>Langkah 1 (Larutan B):</strong> Larutan akueus <strong>1,6-diaminoheksana + NaOH</strong> (daripada 3 cm³ + 1 g NaOH dalam 50 cm³ air suling) dituangkan membentuk lapisan bawah.<span class=\"bi-en\"><strong>Step 1 (Solution B):</strong> Aqueous <strong>1,6-diaminohexane + NaOH</strong> solution (from 3 cm³ + 1 g NaOH in 50 cm³ distilled water) is poured to form the lower layer.</span>");
        renderUI();
      });

      actionCard.querySelector("#ny3S2").addEventListener("click", () => {
        state.step = 2;
        state.pourOrgAnim = 1.0;
        streamOrg.visible = true;
        autoHand.pulse(cylOrg.group, 1.0);
        setCameraPreset("interface");
        setFeedback("warn", "✨ <strong>Langkah 2 (Larutan A):</strong> Larutan organik <strong>dekanadioil diklorida dalam heksana</strong> (daripada 2 cm³ dalam 50 cm³ heksana) dituang perlahan di sepanjang dinding bikar / rod kaca supaya tidak bercampur → terbentuk <strong>dua lapisan cecair tak bercampur</strong> dengan <strong>filem nilon putih lut cahaya</strong> serta-merta di antara muka!<span class=\"bi-en\"><strong>Step 2 (Solution A):</strong> Organic <strong>decanedioyl dichloride in hexane</strong> (from 2 cm³ in 50 cm³ hexane) is poured slowly down the beaker wall / glass rod so they do not mix → forming <strong>two immiscible liquid layers</strong> with a <strong>translucent white nylon film</strong> immediately at the interface!</span>");
        renderUI();
      });

      actionCard.querySelector("#ny3S3").addEventListener("click", () => {
        if (state.windProgress >= 1) return;
        state.step = 3;
        state.winding = !state.winding;
        rodPivot.visible = true;
        lblRod.mesh.visible = true;
        nylonThreadMesh.visible = true;
        filmCone.visible = true;
        if (state.winding) autoHand.pulse(turnKnob, 1.0);
        setCameraPreset("rod");
        setFeedback("info", state.winding
          ? "🧵 <strong>Langkah 3:</strong> Filem putih pada antara muka dicubit dan diangkat perlahan menggunakan <strong>penyepit / forsep</strong> lalu dililit pada <strong>Rod Kaca</strong> yang diputar berterusan! Perhatikan benang nilon tertarik tanpa putus dan bergulung kemas.<span class=\"bi-en\"><strong>Step 3:</strong> The white film at the interface is pinched and gently lifted using <strong>forceps</strong>, then wound onto the continuously rotating <strong>Glass Rod</strong>! Observe the continuous nylon thread being drawn out smoothly.</span>"
          : "⏸️ Putaran rod kaca dijeda. Klik semula untuk menyambung gulungan benang nilon sehingga sekurang-kurangnya 75%.<span class=\"bi-en\">Glass rod rotation paused. Click again to continue winding the nylon thread up to at least 75%.</span>");
        renderUI();
      });

      actionCard.querySelector("#ny3S4").addEventListener("click", () => {
        if (!state.rinsed) {
          state.step = 4;
          state.winding = false;
          state.rinsed = true;
          state.rinsingTimer = 1.8;
          washBottle.group.visible = true;
          washBottle.setSpraying(true);
          autoHand.pulse(washBottle.group, 1.2);
          setCameraPreset("rod");
          setFeedback("info", "🚿 <strong>Langkah 4a:</strong> Benang nilon dibilas dengan air suling untuk menyingkirkan sisa bahan tindak balas dan asid HCl. Kini klik <strong>Uji Kekuatan Regangan</strong>!<span class=\"bi-en\"><strong>Step 4a:</strong> The nylon thread is rinsed with distilled water to remove unreacted chemicals and HCl acid. Now click <strong>Test Tensile Strength</strong>!</span>");
          renderUI();
        } else {
          state.tensileTested = true;
          state.tensileAnim = 1.0;
          washBottle.group.visible = false;
          washBottle.setSpraying(false);
          tensileGroup.visible = true;
          autoHand.pulse(rightGrip, 1.2);
          setCameraPreset("tensile");
          setFeedback("success", "💪 <strong>Langkah 4b (Ujian Regangan):</strong> Benang nilon didapati <strong>sangat kuat, kenyal dan tahan lasak</strong> apabila ditarik! Persamaan pempolimeran kondensasi telah dibuka kunci di bawah.<span class=\"bi-en\"><strong>Step 4b (Tensile Test):</strong> The nylon thread is found to be <strong>very strong, elastic, and durable</strong> when pulled! The condensation polymerisation equation has been unlocked below.</span>");
          renderUI();
        }
      });

      summarySlot.innerHTML = state.tensileTested ? `
        <div class="ny3d-summary">
          <h4 style="margin:0 0 6px 0;color:#6ee7b7;font-size:0.95rem;">✅ Rumusan &amp; Persamaan Pempolimeran Kondensasi (Nilon-6,10)<span class="bi-en">Summary &amp; Condensation Polymerisation Equation (Nylon-6,10)</span></h4>
          <p style="margin:0;font-size:0.78rem;color:#cbd5e1;">
            Pempolimeran kondensasi melibatkan <strong>sekurang-kurangnya dua monomer berlainan</strong> yang masing-masing mempunyai dua kumpulan berfungsi. Penggabungan monomer menghasilkan rantai polimer panjang serta <strong>menyingkirkan molekul kecil seperti HCl atau H₂O</strong>.
            <span class="bi-en">Condensation polymerisation involves <strong>at least two different monomers</strong>, each having two functional groups. Joining of the monomers produces a long polymer chain while <strong>eliminating small molecules such as HCl or H₂O</strong>.</span>
          </p>
          <div class="ny3d-eq">
            n H₂N–(CH₂)₆–NH₂  +  n ClOC–(CH₂)₈–COCl<br/>
            (1,6-Heksanadiamina / 1,6-Hexanediamine)      (Dekanadioil diklorida / Decanedioyl dichloride)<br/>
            <span style="color:#6ee7b7;font-weight:800;">───▶  –[–HN–(CH₂)₆–NH–CO–(CH₂)₈–CO–]<sub>n</sub>–  +  2n HCl</span><br/>
            <span style="color:#d8b4fe;">             (Nilon-6,10 / Nylon-6,10 — Poliamida / Polyamide)         (Molekul kecil disingkirkan / Small molecule eliminated)</span>
          </div>
          <table class="ny3d-table">
            <thead><tr><th>Pemerhatian Eksperimen<span class="bi-en">Experimental Observation</span></th><th>Penerangan Kimia (KSSM SPM)<span class="bi-en">Chemical Explanation (KSSM SPM)</span></th></tr></thead>
            <tbody>
              <tr><td><strong>Dua lapisan cecair tak bercampur</strong><span class="bi-en">Two immiscible liquid layers</span></td><td>Pelarut organik sikloheksana tak larut dalam air dan kurang tumpat daripada larutan akueus, maka ia terapung di lapisan atas.<span class="bi-en">The organic solvent cyclohexane is insoluble in water and less dense than the aqueous solution, so it floats as the upper layer.</span></td></tr>
              <tr><td><strong>Filem putih pada antara muka</strong><span class="bi-en">White film at the interface</span></td><td>Tindak balas pempolimeran berlaku hanya di sempadan sentuhan kedua-dua monomer membentuk filem nilon.<span class="bi-en">The polymerisation reaction occurs only at the boundary where both monomers meet, forming a nylon film.</span></td></tr>
              <tr><td><strong>Benang ditarik berterusan</strong><span class="bi-en">Thread drawn continuously</span></td><td>Apabila filem diangkat dengan <strong>penyepit / forsep</strong> dan digulung pada rod kaca, lebih banyak molekul monomer bersentuhan di antara muka lalu menghasilkan nilon baharu secara berterusan.<span class="bi-en">When the film is lifted with <strong>forceps</strong> and wound onto the glass rod, more monomer molecules come into contact at the interface, continuously producing new nylon.</span></td></tr>
              <tr><td><strong>Sifat benang nilon</strong><span class="bi-en">Properties of nylon thread</span></td><td><strong>Kuat, kenyal, tahan lasak</strong> — sesuai untuk membuat tali, jala ikan, berus gigi dan pakaian sintetik.<span class="bi-en"><strong>Strong, elastic, durable</strong> — suitable for making ropes, fishing nets, toothbrushes, and synthetic clothing.</span></td></tr>
            </tbody>
          </table>
          <div class="ny3d-alert warn" style="margin-top:10px;">
            <strong>⚠️ Langkah Keselamatan &amp; Pelupusan (KSSM SP 12.1.2): <em class="bi-en-inline">Safety &amp; Disposal Precautions (KSSM LS 12.1.2)</em></strong> Jalankan aktiviti di dalam <strong>kebuk wasap</strong> sambil memakai <strong>sarung tangan</strong> dan gogal kerana 1,6-heksanadiamina serta dekanadioil diklorida bersifat mengakis dan merengsa. Selepas eksperimen, <strong>kacau baki larutan A + B</strong> dalam bikar supaya tindak balas selesai membentuk gumpalan pepejal nilon sebelum dibuang ke dalam bekas sisa pepejal makmal (jangan tuang terus ke singki!).
            <span class="bi-en">Carry out the activity inside a <strong>fume chamber</strong> while wearing <strong>gloves</strong> and goggles as 1,6-hexanediamine and decanedioyl dichloride are corrosive and irritating. After the experiment, <strong>stir the remaining A + B solutions</strong> in the beaker so the reaction completes into a solid nylon lump before disposing of it in the laboratory solid waste bin (do not pour directly down the sink!).</span>
          </div>
        </div>
      ` : "";
    }

    function resetLab() {
      state.step = 0;
      state.pourAqAnim = 0;
      state.pourOrgAnim = 0;
      state.winding = false;
      state.windProgress = 0;
      state.rinsingTimer = 0;
      state.rinsed = false;
      state.tensileAnim = 0;
      state.tensileTested = false;

      reactionBeaker.setLiquidState(0, new THREE.Color(0xbae6fd), 0.45);
      orgLayerMesh.visible = false;
      orgLayerMesh.scale.set(1, 0.05, 1);
      filmGroup.visible = false;
      filmCone.visible = false;

      cylAq.group.position.copy(AQ_REST);
      cylAq.group.rotation.set(0, 0, 0);
      cylAq.setFillFraction(0.86);
      cylOrg.group.position.copy(ORG_REST);
      cylOrg.group.rotation.set(0, 0, 0);
      cylOrg.setFillFraction(0.86);

      streamAq.visible = false;
      streamOrg.visible = false;
      rodPivot.visible = false;
      lblRod.mesh.visible = false;
      rodPivot.position.copy(ROD_PARK_POS);
      rodPivot.rotation.set(0, 0, 0);
      coilRings.forEach((r) => { r.visible = false; });

      nylonThreadMesh.visible = false;
      nylonThreadMesh.scale.set(1, 0.01, 1);
      washBottle.group.position.set(1.22, 0.82, 0.0);
      washBottle.group.visible = false;
      washBottle.setSpraying(false);
      tensileGroup.visible = false;

      setCameraPreset("overview");
      setFeedback("info", "🧪 <strong>Langkah 1:</strong> Mulakan dengan menuang 10.0 cm³ larutan akueus <strong>1,6-heksanadiamina</strong> (mengandungi NaOH) ke dalam bikar kecil.<span class=\"bi-en\"><strong>Step 1:</strong> Start by pouring 10.0 cm³ of aqueous <strong>1,6-hexanediamine</strong> solution (containing NaOH) into the small beaker.</span>");
      renderUI();
    }

    container.querySelector("#ny3ResetBtn").addEventListener("click", resetLab);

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

      // Langkah 1: Tuang larutan akueus
      if (state.pourAqAnim > 0) {
        state.pourAqAnim = Math.max(0, state.pourAqAnim - dt * 0.72);
        const p = 1 - state.pourAqAnim;
        const arc = Math.sin(p * Math.PI);
        cylAq.group.position.lerpVectors(AQ_REST, AQ_POUR, Math.min(1, arc * 1.45));
        cylAq.group.rotation.z = -arc * 1.15;
        cylAq.setFillFraction(Math.max(0.02, 0.86 * (1 - p)));
        reactionBeaker.setLiquidState(0.50 * p, new THREE.Color(0xbae6fd), 0.48);
        streamAq.visible = p > 0.16 && p < 0.84;
        if (state.pourAqAnim <= 0) {
          cylAq.group.position.copy(AQ_REST);
          cylAq.group.rotation.z = 0;
          reactionBeaker.setLiquidState(0.50, new THREE.Color(0xbae6fd), 0.48);
          streamAq.visible = false;
          renderUI();
        }
      }

      // Langkah 2: Tuang larutan organik perlahan di dinding bikar -> 2 lapisan + filem nilon
      if (state.pourOrgAnim > 0) {
        state.pourOrgAnim = Math.max(0, state.pourOrgAnim - dt * 0.62);
        const p = 1 - state.pourOrgAnim;
        const arc = Math.sin(p * Math.PI);
        cylOrg.group.position.lerpVectors(ORG_REST, ORG_POUR, Math.min(1, arc * 1.4));
        cylOrg.group.rotation.z = arc * 1.18;
        cylOrg.setFillFraction(Math.max(0.02, 0.86 * (1 - p)));
        orgLayerMesh.visible = p > 0.12;
        const sY = Math.max(0.05, p);
        orgLayerMesh.scale.set(1, sY, 1);
        orgLayerMesh.position.y = 0.39 + (0.34 * sY) / 2;
        streamOrg.visible = p > 0.14 && p < 0.86;
        if (p > 0.45) {
          filmGroup.visible = true;
          const fp = Math.min(1, (p - 0.45) / 0.55);
          filmDisc.scale.setScalar(0.35 + fp * 0.65);
        }
        if (state.pourOrgAnim <= 0) {
          cylOrg.group.position.copy(ORG_REST);
          cylOrg.group.rotation.z = 0;
          orgLayerMesh.scale.set(1, 1, 1);
          orgLayerMesh.position.y = 0.56;
          filmDisc.scale.setScalar(1);
          streamOrg.visible = false;
          renderUI();
        }
      }

      // Langkah 3: Putaran Rod Kaca + Tarikan Benang Nilon & Lilitan Gelung
      if (state.step >= 3) {
        rodPivot.position.lerp(ROD_ACTIVE_POS, Math.min(1, dt * 6));
        const reach = Math.min(1, nylonThreadMesh.scale.y + dt * 1.8);
        nylonThreadMesh.scale.set(1, reach, 1);
        // Alunan halus benang semasa ditarik
        nylonThreadMesh.rotation.y = Math.sin(elapsed * 5.5) * 0.08;
        filmCone.scale.set(1, 0.92 + Math.sin(elapsed * 8) * 0.08, 1);

        if (state.winding && state.windProgress < 1) {
          state.windProgress = Math.min(1, state.windProgress + dt * 0.24);
          rodPivot.rotation.x += dt * 4.2;
          const visibleCoils = Math.ceil(state.windProgress * coilRings.length);
          for (let i = 0; i < coilRings.length; i++) {
            coilRings[i].visible = i < visibleCoils;
          }
          // Kemas kini bar meter secara lancar
          const fillEl = actionCard.querySelector(".ny3d-meter-fill");
          if (fillEl) fillEl.style.width = `${Math.round(state.windProgress * 100)}%`;
          hudV.textContent = `Gulungan Benang / Thread Wound: ${Math.round(state.windProgress * 100)}%`;
          if (state.windProgress >= 1) {
            state.winding = false;
            setFeedback("success", "🧵 <strong>Gulungan Benang Nilon Selesai!</strong> Benang nilon panjang berterusan telah tergulung kemas pada rod kaca. Teruskan ke <strong>Langkah 4</strong> untuk membilas dan menguji kekuatannya.<span class=\"bi-en\"><strong>Nylon Thread Winding Complete!</strong> A continuous long nylon thread has been wound neatly onto the glass rod. Proceed to <strong>Step 4</strong> to rinse and test its strength.</span>");
            renderUI();
          } else if (state.windProgress >= 0.75) {
            const btn4 = actionCard.querySelector("#ny3S4");
            if (btn4 && btn4.disabled) renderUI();
          }
        }
      }

      // Langkah 4a: Bilas dengan botol pencuci (tepat di satah z = 0.0 menuju gulungan nilon)
      if (state.rinsingTimer > 0) {
        state.rinsingTimer = Math.max(0, state.rinsingTimer - dt);
        washBottle.group.position.x = 1.22 + Math.sin(elapsed * 6) * 0.06;
        washBottle.group.position.z = 0.0;
        if (state.rinsingTimer <= 0) {
          washBottle.setSpraying(false);
        }
      }

      // Langkah 4b: Animasi ujian regangan (tarik kuat & anjal kembali tanpa putus)
      if (state.tensileTested) {
        if (state.tensileAnim > 0) {
          state.tensileAnim = Math.max(0, state.tensileAnim - dt * 0.45);
        }
        const pull = Math.sin(elapsed * 3.2) * 0.5 + 0.5; // kitaran tarik-lepas berterusan
        const stretch = 1 + pull * 0.28;
        sampleStrand.scale.set(stretch, 1 / Math.sqrt(stretch), 1 / Math.sqrt(stretch));
        leftGrip.position.x = -0.58 * stretch;
        rightGrip.position.x = 0.58 * stretch;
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

  global.KIMIA_NYLON_SYNTHESIS_3D = { mountNylonSynthesisLab3D };
})(window);
