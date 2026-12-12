/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T4 Bab 3 (SP 3.3.2 & 3.3.3)
   Aktiviti 3.12: Formula Empirik Magnesium Oksida (MgO) — 9 Langkah KSSM Tepat
   Aktiviti 3.13: Formula Empirik Kuprum(II) Oksida (CuO) — 9 Langkah KSSM Tepat
   (Lengkap penimbang elektronik, segi tiga tanah liat berasingan, penjana gas H₂
    Zn+HCl + perangkap air, pemasa 10 s singkir udara, pengulangan hingga jisim malar)
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.05, 2.55, 6.45], target: [0.05, 1.28, 0.0] },
    balance: { pos: [-2.15, 1.12, 2.15], target: [-2.15, 0.44, 0.18] },
    reaction: { pos: [1.15, 2.62, 2.85], target: [1.15, 2.08, 0.0] },
    reactionCuO: { pos: [1.38, 2.25, 3.05], target: [1.38, 1.75, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("emp3d-styles")) return;
    const s = document.createElement("style");
    s.id = "emp3d-styles";
    s.textContent = `
      .e3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .e3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .e3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(16,185,129,0.16); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .e3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .e3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .e3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .e3d-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .e3d-mode-btn { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .e3d-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .e3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .e3d-grid { grid-template-columns: 1fr; } }
      .e3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .e3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .e3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(52,211,153,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; min-width: 155px; }
      .e3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .e3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .e3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .e3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .e3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .e3d-btn { border: none; border-radius: 10px; padding: 8px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; text-align: center; }
      .e3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .e3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .e3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .e3d-btn-rose { background: linear-gradient(135deg,#e11d48,#f43f5e); color: #fff; }
      .e3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .e3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .e3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .e3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .e3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .e3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .e3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .e3d-table th, .e3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 7px; text-align: left; }
      .e3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
      .e3d-calc { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
    `;
    document.head.appendChild(s);
  }

  function mountEmpFormulaLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="e3d-shell"><div class="e3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      method: "MgO", // 'MgO' | 'CuO'
      // Kaedah A (MgO — Aktiviti 3.12, 9 langkah rasmi KSSM):
      // 0: awal, 1: timbang kosong (24.10g), 2: gosok 10cm Mg + timbang (26.50g),
      // 3: panas TANPA penutup (mula menyala!), 4: tutup penutup (elak wasap MgO),
      // 5: buka-tutup penutup seketika (O2 masuk), 6: buka penutup & panas kuat 1-2 min (pembakaran lengkap),
      // 7: tutup, sejuk & timbang 1 (28.02g), 8: ulang panas-sejuk-timbang hingga jisim malar (28.10g)
      mgoStep: 0,
      lidMode: "closed", // 'closed' | 'side' | 'ajar'
      lidPulse: 0,
      mgoGlow: 0,
      mgoBurnedFrac: 0,
      // Kaedah B (CuO — Aktiviti 3.13, 9 langkah rasmi KSSM):
      // 0: awal, 1: timbang salur kaca 12 cm kosong (32.00g), 2: isi serbuk CuO hitam + timbang (40.00g),
      // 3: pasang pada penjana gas H2 (Zn+HCl + perangkap air), 4: alir H2 10 saat (singkir udara),
      // 5: panas serbuk CuO dlm aliran H2 -> Cu perang berkilat, 6: padam api & sejukkan DLM aliran H2,
      // 7: timbang 1 (38.46g), 8: ulang panas-sejuk dlm H2 hingga jisim malar (38.40g)
      cuoStep: 0,
      h2Flushing: false,
      h2FlushSec: 0, // 0..10 s
      h2Flowing: false,
      cuoProg: 0, // 0=CuO hitam, 1=Cu perang berkilat
      balanceMass: 0.0
    };

    container.innerHTML = `
      <div class="e3d-shell">
        <div class="e3d-head">
          <div>
            <span class="e3d-pill">Eksperimen Wajib T4 Bab 3 • 3D (Aktiviti 3.12 &amp; 3.13) <em class="bi-en-inline">Compulsory Experiment F4 Ch.3</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Formula Empirik Magnesium Oksida (MgO) &amp; Kuprum(II) Oksida (CuO)<span class="bi-en">Empirical Formula of Magnesium Oxide (MgO) &amp; Copper(II) Oxide (CuO)</span></h3>
          </div>
          <div class="e3d-cam-bar">
            <button type="button" class="e3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="e3d-cam-btn" data-cam="balance">⚖️ Zum Penimbang Elektronik <em class="bi-en-inline">Zoom Electronic Balance</em></button>
            <button type="button" class="e3d-cam-btn" data-cam="reaction">🔥 Zum Tindak Balas <em class="bi-en-inline">Zoom Reaction</em></button>
          </div>
        </div>

        <div class="e3d-modes">
          <button type="button" id="e3ModeMgO" class="e3d-mode-btn active">🔥 Kaedah A: Magnesium Oksida, MgO (Aktiviti 3.12) <em class="bi-en-inline">Method A: Magnesium Oxide</em></button>
          <button type="button" id="e3ModeCuO" class="e3d-mode-btn">💨 Kaedah B: Kuprum(II) Oksida, CuO (Aktiviti 3.13) <em class="bi-en-inline">Method B: Copper(II) Oxide</em></button>
        </div>

        <div class="e3d-grid">
          <div class="e3d-stage" id="e3StageWrap">
            <div class="e3d-hud">
              <div style="font-size:0.63rem;color:#6ee7b7;font-weight:800;" id="e3HudLbl">PENIMBANG ELEKTRONIK / ELECTRONIC BALANCE</div>
              <div id="e3HudMass" style="font-family:'JetBrains Mono',monospace;font-size:1.04rem;font-weight:800;color:#f8fafc;">0.00 g</div>
              <div id="e3HudSub" style="font-size:0.7rem;color:#7dd3fc;font-weight:700;">Sedia untuk Langkah 1 / Ready for Step 1</div>
            </div>
            <div class="e3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Radas berpindah secara realistik antara penimbang &amp; stesen pemanasan<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Apparatus moves realistically between the electronic balance &amp; heating station</span></div>
          </div>

          <div class="e3d-panel">
            <div id="e3FeedbackSlot"></div>
            <div class="e3d-card" id="e3ActionCard"></div>
            <div class="e3d-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <h4 style="margin:0;font-size:0.84rem;color:#fde68a;">REKOD JISIM PENIMBANGAN (KSSM) <em class="bi-en-inline">Mass Weighing Record</em></h4>
                <button type="button" id="e3ResetBtn" class="e3d-btn e3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <table class="e3d-table"><tbody id="e3MassBody"></tbody></table>
            </div>
          </div>
        </div>
        <div id="e3CalcSlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#e3StageWrap");
    const hudLbl = container.querySelector("#e3HudLbl");
    const hudMass = container.querySelector("#e3HudMass");
    const hudSub = container.querySelector("#e3HudSub");
    const feedbackSlot = container.querySelector("#e3FeedbackSlot");
    const actionCard = container.querySelector("#e3ActionCard");
    const massBody = container.querySelector("#e3MassBody");
    const calcSlot = container.querySelector("#e3CalcSlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.025);

    const w0 = Math.max(300, stageWrap.clientWidth || 560), h0 = Math.max(320, stageWrap.clientHeight || 465);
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

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyL = new THREE.DirectionalLight(0xffffff, 1.35);
    keyL.position.set(4.5, 8.5, 5.5);
    keyL.castShadow = true;
    scene.add(keyL);
    scene.add(APP.createLabBench());

    // 1. Penimbang Elektronik Digital (Kiri Meja)
    const balance = APP.createElectronicBalance();
    balance.group.position.set(-2.15, 0.0, 0.22);
    scene.add(balance.group);

    const balSign = APP.createLabelSign("Penimbang Elektronik / Balance", "Ketepatan / Precision 0.01 g", {
      width: 1.32,
      height: 0.36,
      borderColor: "#34d399"
    });
    balSign.mesh.position.set(-2.15, 0.18, 1.12);
    balSign.mesh.rotation.x = -0.42;
    scene.add(balSign.mesh);

    // 2. Penunu Bunsen / Lampu Spirit (Kanan Meja)
    const burner = APP.createBunsenBurner();
    burner.group.position.set(1.15, 0.0, 0.0);
    burner.group.scale.set(0.76, 0.76, 0.76);
    scene.add(burner.group);

    // ==================== KAEDAH A: MgO (SEGI TIGA TERASING DARIPADA MANGKUK PIJAR!) ====================
    const mgoStation = new THREE.Group();
    const tripod = APP.createTripodAndGauze();
    tripod.setGauzeVisible(false);
    tripod.group.position.set(1.15, 0.0, 0.0);
    mgoStation.add(tripod.group);

    // Alas Segi Tiga Tanah Liat KEKAL di atas tungku kaki tiga (tidak ikut ke penimbang!)
    const triGroup = new THREE.Group();
    triGroup.position.set(1.15, tripod.ringY + 0.03, 0.0);
    const wireMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.8 });
    const clayMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 });
    for (let i = 0; i < 3; i++) {
      const a1 = (i / 3) * Math.PI * 2;
      const a2 = ((i + 1) / 3) * Math.PI * 2;
      const p1 = new THREE.Vector3(Math.cos(a1) * 0.62, 0, Math.sin(a1) * 0.62);
      const p2 = new THREE.Vector3(Math.cos(a2) * 0.62, 0, Math.sin(a2) * 0.62);
      const dir = new THREE.Vector3().subVectors(p2, p1);
      const len = dir.length();
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, len, 8), wireMat);
      wire.position.copy(p1).addScaledVector(dir, 0.5);
      wire.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      triGroup.add(wire);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, len * 0.62, 12), clayMat);
      sleeve.position.copy(wire.position);
      sleeve.quaternion.copy(wire.quaternion);
      triGroup.add(sleeve);
    }
    mgoStation.add(triGroup);
    const mgoSign = APP.createLabelSign("Mangkuk Pijar / Crucible", "10 cm Pita Mg → Abu MgO", {
      width: 1.52,
      height: 0.38,
      borderColor: "#f97316"
    });
    mgoSign.mesh.position.set(1.15, 0.18, 1.12);
    mgoSign.mesh.rotation.x = -0.42;
    mgoStation.add(mgoSign.mesh);
    scene.add(mgoStation);

    // Mangkuk Pijar Porselin + Penutup + Gegelung Pita Mg / Abu Putih MgO (BERPINDAH BERSIH ke Penimbang!)
    const crucibleOnly = new THREE.Group();
    const porcMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.05, side: THREE.DoubleSide });
    const crucPts = [
      new THREE.Vector2(0.001, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.38, 0.58),
      new THREE.Vector2(0.41, 0.63),
      new THREE.Vector2(0.36, 0.63),
      new THREE.Vector2(0.22, 0.06),
      new THREE.Vector2(0.001, 0.06)
    ];
    const crucMesh = new THREE.Mesh(new THREE.LatheGeometry(crucPts, 32), porcMat);
    crucMesh.castShadow = true;
    crucibleOnly.add(crucMesh);

    // Gegelung Pita Magnesium 10 cm (terlihat di dalam mangkuk pijar, bertukar menjadi abu putih MgO)
    const mgCoilMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ef, roughness: 0.22, metalness: 0.9 });
    const mgCoil = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.028, 10, 24), mgCoilMat);
    mgCoil.rotation.x = Math.PI / 2;
    mgCoil.position.y = 0.16;
    mgCoil.visible = false;
    crucibleOnly.add(mgCoil);

    const mgoAshMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, metalness: 0.0 });
    const mgoAsh = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.19, 0.14, 20), mgoAshMat);
    mgoAsh.position.y = 0.14;
    mgoAsh.visible = false;
    crucibleOnly.add(mgoAsh);

    // Penutup Mangkuk Pijar dengan tombol atas
    const lidGroup = new THREE.Group();
    const lidDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.06, 28), porcMat);
    lidGroup.add(lidDisk);
    const lidKnob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), porcMat);
    lidKnob.position.y = 0.06;
    lidGroup.add(lidKnob);
    lidGroup.position.set(0, 0.66, 0);
    crucibleOnly.add(lidGroup);

    // Nyalaan Putih Terang Magnesium + Wasap Putih MgO
    const mgLight = new THREE.PointLight(0xffffff, 0, 7);
    mgLight.position.set(0, 0.72, 0);
    crucibleOnly.add(mgLight);
    const mgFlash = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending })
    );
    mgFlash.position.set(0, 0.56, 0);
    crucibleOnly.add(mgFlash);

    const fumePuffs = [];
    const fumeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.45, depthWrite: false });
    const fumeGeo = new THREE.SphereGeometry(0.09, 10, 10);
    for (let i = 0; i < 8; i++) {
      const f = new THREE.Mesh(fumeGeo, fumeMat);
      f.visible = false;
      f.userData = { p: i / 8 };
      crucibleOnly.add(f);
      fumePuffs.push(f);
    }

    const CRUC_BAL = new THREE.Vector3(-2.15, balance.panTopY, 0.16);
    const CRUC_TRIPOD = new THREE.Vector3(1.15, tripod.ringY - 0.08, 0.0);
    crucibleOnly.position.copy(CRUC_BAL);
    scene.add(crucibleOnly);

    // ==================== KAEDAH B: CuO (SUSUNAN PENJANA H₂ + PERANGKAP AIR + SALUR KACA 12 CM) ====================
    const cuoRig = new THREE.Group();

    // Kaki Retort memegang salur kaca 12 cm (tidak lagi terapung di udara!)
    const cuoRetort = APP.createRetortStand();
    cuoRetort.group.scale.set(0.55, 0.45, 0.55);
    cuoRetort.group.position.set(1.55, 0.0, -0.35);
    cuoRig.add(cuoRetort.group);

    // Penjana Gas H₂ (Tabung Didih 1: Ketulan Zn + HCl 1.0 M) & Perangkap Air (Tabung Didih 2: 2/3 Air)
    function makeGenTube(x, z, liqHex, fillY, hasZinc) {
      const g = new THREE.Group();
      g.position.set(x, 0.04, z);
      const t = APP.createInvertedTestTube();
      t.group.rotation.z = Math.PI;
      t.group.scale.setScalar(1.22);
      t.group.position.set(0, 2.02, 0);
      t.group.traverse((c) => { if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false; });
      g.add(t.group);
      const l = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.146, fillY, 22),
        new THREE.MeshPhysicalMaterial({ color: liqHex, roughness: 0.12, transparent: true, opacity: 0.46, depthWrite: false })
      );
      l.position.y = 0.10 + fillY / 2; l.renderOrder = 3; g.add(l);
      const stop = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.16, 18), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 }));
      stop.position.y = 2.02; g.add(stop);
      if (hasZinc) {
        const zMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.85 });
        for (let i = 0; i < 5; i++) {
          const zc = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055, 0), zMat);
          zc.position.set((i - 2) * 0.04, 0.14, (i % 2) * 0.04);
          g.add(zc);
        }
      }
      return g;
    }
    const znGenTube = makeGenTube(-0.62, -0.35, 0xe0f2fe, 0.65, true); // Zn + HCl 1/3 penuh
    const waterTrapTube = makeGenTube(0.02, -0.35, 0x7dd3fc, 1.15, false); // Perangkap 2/3 air
    cuoRig.add(znGenTube);
    cuoRig.add(waterTrapTube);

    // Salur penghantar getah/kaca dari penjana Zn+HCl -> perangkap air -> salur kaca CuO
    const tubeLink1 = APP.createDeliveryTube([
      [-0.62, 2.06, -0.35],
      [-0.62, 2.48, -0.35],
      [-0.30, 2.55, -0.35],
      [0.02, 2.45, -0.35],
      [0.02, 0.35, -0.35]
    ]);
    const tubeLink2 = APP.createDeliveryTube([
      [0.02, 2.06, -0.35],
      [0.02, 2.38, -0.35],
      [0.32, 2.05, -0.15],
      [0.52, 1.85, 0.0]
    ]);
    cuoRig.add(tubeLink1.group);
    cuoRig.add(tubeLink2.group);

    // Salur Kaca 12 cm + Serbuk Hitam CuO (BERPINDAH BERSIH ke Penimbang Elektronik apabila ditimbang!)
    const cuoTubeUnit = new THREE.Group();
    const glassTube12 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.145, 0.145, 1.75, 24, 1, true),
      APP.createGlassMaterial({ opacity: 0.46 })
    );
    glassTube12.rotation.z = Math.PI / 2;
    cuoTubeUnit.add(glassTube12);

    const cuoPowderMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.92, metalness: 0.1 });
    const cuoPowder = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.085, 0.15), cuoPowderMat);
    cuoPowder.position.set(0.0, -0.075, 0.0);
    cuoPowder.visible = false;
    cuoTubeUnit.add(cuoPowder);

    // Titisan air hasil tindak balas (CuO + H₂ -> Cu + H₂O) terpeluwap di hujung kanan salur kaca
    const waterDropsMat = new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, roughness: 0.08, transparent: true, opacity: 0.0 });
    const waterCondense = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.138, 0.28, 18, 1, true), waterDropsMat);
    waterCondense.rotation.z = Math.PI / 2;
    waterCondense.position.x = 0.62;
    cuoTubeUnit.add(waterCondense);

    // Zarah aliran gas H₂ kering bergerak melalui salur kaca
    const h2Dots = [];
    const h2Geo = new THREE.SphereGeometry(0.024, 8, 8);
    const h2Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 });
    for (let i = 0; i < 10; i++) {
      const d = new THREE.Mesh(h2Geo, h2Mat);
      d.visible = false;
      d.userData = { p: i / 10 };
      cuoTubeUnit.add(d);
      h2Dots.push(d);
    }

    const CUO_BAL = new THREE.Vector3(-2.15, balance.panTopY + 0.15, 0.16);
    const CUO_RIG = new THREE.Vector3(1.38, 1.85, 0.0);
    cuoTubeUnit.position.copy(CUO_BAL);
    cuoRig.add(cuoTubeUnit);

    const znGenSign = APP.createLabelSign("Penjana H₂ / H₂ Generator", "Zn + HCl 1.0 M", {
      width: 0.80,
      height: 0.30,
      borderColor: "#38bdf8"
    });
    znGenSign.mesh.position.set(-0.74, 0.18, 0.48);
    znGenSign.mesh.rotation.x = -0.42;
    cuoRig.add(znGenSign.mesh);

    const trapSign = APP.createLabelSign("Perangkap Air / Water Trap", "2/3 Air Suling / Water", {
      width: 0.76,
      height: 0.30,
      borderColor: "#7dd3fc"
    });
    trapSign.mesh.position.set(0.14, 0.18, 0.48);
    trapSign.mesh.rotation.x = -0.42;
    cuoRig.add(trapSign.mesh);

    const cuoSign = APP.createLabelSign("Salur Kaca 12 cm / Glass Tube", "CuO + H₂ → Cu + H₂O", {
      width: 1.42,
      height: 0.38,
      borderColor: "#f59e0b"
    });
    cuoSign.mesh.position.set(1.38, 0.18, 1.12);
    cuoSign.mesh.rotation.x = -0.42;
    cuoRig.add(cuoSign.mesh);

    cuoRig.visible = false;
    scene.add(cuoRig);

    // Tangan Makmal Bersarung Tangan Biru 3D (AutoLabHand)
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.74, side: "right" });
    autoHand.register(crucibleOnly, {
      offset: [0.36, 0.36, 0.08],
      rot: [0.10, -0.22, 0.08],
      pose: "grip",
      scale: 0.88,
      priority: 2
    });
    autoHand.register(lidGroup, {
      offset: [0.06, 0.16, 0.04],
      rot: [0.16, -0.24, 0.06],
      pose: "pinch",
      scale: 0.84,
      priority: 3,
      activeFn: () => state.method === "MgO" && state.lidPulse > 0.05
    });
    autoHand.register(cuoTubeUnit, {
      offset: [0.32, 0.12, 0.06],
      rot: [0.10, -0.22, 0.06],
      pose: "grip",
      scale: 0.88,
      priority: 2
    });

    let camLerp = null;
    function setCameraPreset(key) {
      const actualKey = key === "reaction" && state.method === "CuO" ? "reactionCuO" : key;
      const p = CAM_PRESETS[actualKey];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".e3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".e3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function setMassDisplay(g, subTxt) {
      state.balanceMass = g;
      balance.setMass(g);
      hudMass.textContent = `${g.toFixed(2)} g`;
      if (subTxt) hudSub.textContent = subTxt;
    }
    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="e3d-alert ${type}">${html}</div>` : "";
    }

    function renderCalcCard(isMgO) {
      if ((isMgO && state.mgoStep < 8) || (!isMgO && state.cuoStep < 8)) {
        calcSlot.innerHTML = "";
        return;
      }
      if (isMgO) {
        calcSlot.innerHTML = `
          <div class="e3d-calc">
            <h4 style="margin:0 0 8px 0;color:#6ee7b7;font-size:0.95rem;">✅ Jadual Pengiraan Formula Empirik Magnesium Oksida (Aktiviti 3.12)<span class="bi-en">Calculation Table for Empirical Formula of Magnesium Oxide (Activity 3.12)</span></h4>
            <table class="e3d-table">
              <thead><tr><th>Unsur<span class="bi-en">Element</span></th><th>Magnesium (Mg)</th><th>Oksigen (O)<span class="bi-en">Oxygen (O)</span></th></tr></thead>
              <tbody>
                <tr><td>Jisim (g)<span class="bi-en">Mass (g)</span></td><td>26.50 − 24.10 = <strong>2.40 g</strong></td><td>28.10 − 26.50 = <strong>1.60 g</strong></td></tr>
                <tr><td>Bilangan mol (Jisim ÷ JAR)<span class="bi-en">Number of moles (Mass ÷ RAM)</span></td><td>2.40 ÷ 24 = <strong>0.10 mol</strong></td><td>1.60 ÷ 16 = <strong>0.10 mol</strong></td></tr>
                <tr><td>Nisbah mol teringkas<span class="bi-en">Simplest mole ratio</span></td><td>0.10 ÷ 0.10 = <strong>1</strong></td><td>0.10 ÷ 0.10 = <strong>1</strong></td></tr>
              </tbody>
            </table>
            <div class="e3d-alert success" style="margin-top:9px;"><strong>Kesimpulan:</strong> Formula Empirik Magnesium Oksida ialah <strong>MgO</strong> (2Mg + O₂ → 2MgO). Langkah membuka penutup sekali-sekala membenarkan O₂ masuk manakala menutup semula menghalang wasap putih MgO terlepas; ulangan hingga <strong>jisim malar</strong> memastikan semua Mg bertindak balas lengkap.<span class="bi-en">Conclusion: The empirical formula of magnesium oxide is MgO (2Mg + O₂ → 2MgO). Opening the lid occasionally allows O₂ to enter while closing it prevents white MgO fumes from escaping; repeating until a constant mass ensures all Mg reacts completely.</span></div>
          </div>
        `;
      } else {
        calcSlot.innerHTML = `
          <div class="e3d-calc">
            <h4 style="margin:0 0 8px 0;color:#6ee7b7;font-size:0.95rem;">✅ Jadual Pengiraan Formula Empirik Kuprum(II) Oksida (Aktiviti 3.13)<span class="bi-en">Calculation Table for Empirical Formula of Copper(II) Oxide (Activity 3.13)</span></h4>
            <table class="e3d-table">
              <thead><tr><th>Unsur<span class="bi-en">Element</span></th><th>Kuprum (Cu)<span class="bi-en">Copper (Cu)</span></th><th>Oksigen (O)<span class="bi-en">Oxygen (O)</span></th></tr></thead>
              <tbody>
                <tr><td>Jisim (g)<span class="bi-en">Mass (g)</span></td><td>38.40 − 32.00 = <strong>6.40 g</strong></td><td>40.00 − 38.40 = <strong>1.60 g</strong></td></tr>
                <tr><td>Bilangan mol (Jisim ÷ JAR)<span class="bi-en">Number of moles (Mass ÷ RAM)</span></td><td>6.40 ÷ 64 = <strong>0.10 mol</strong></td><td>1.60 ÷ 16 = <strong>0.10 mol</strong></td></tr>
                <tr><td>Nisbah mol teringkas<span class="bi-en">Simplest mole ratio</span></td><td>0.10 ÷ 0.10 = <strong>1</strong></td><td>0.10 ÷ 0.10 = <strong>1</strong></td></tr>
              </tbody>
            </table>
            <div class="e3d-alert success" style="margin-top:9px;"><strong>Kesimpulan:</strong> Formula Empirik Kuprum(II) Oksida ialah <strong>CuO</strong> (CuO + H₂ → Cu + H₂O). Aliran gas H₂ selama 10 saat menyingkirkan udara (elak letupan) dan aliran H₂ berterusan semasa penyejukan mengelakkan kuprum panas teroksida semula.<span class="bi-en">Conclusion: The empirical formula of copper(II) oxide is CuO (CuO + H₂ → Cu + H₂O). Flowing H₂ gas for 10 seconds removes air (prevents explosion) and continuous H₂ flow during cooling prevents hot copper from re-oxidising.</span></div>
          </div>
        `;
      }
    }

    function renderUI() {
      const isMgO = state.method === "MgO";
      container.querySelector("#e3ModeMgO").classList.toggle("active", isMgO);
      container.querySelector("#e3ModeCuO").classList.toggle("active", !isMgO);
      mgoStation.visible = isMgO;
      crucibleOnly.visible = isMgO;
      cuoRig.visible = !isMgO;
      burner.group.position.x = isMgO ? 1.15 : 1.38;

      if (isMgO) {
        massBody.innerHTML = `
          <tr><td>Mangkuk pijar + penutup kosong (<em>m</em>₁)<span class="bi-en">Empty crucible + lid</span></td><td style="font-family:'JetBrains Mono',monospace;">${state.mgoStep >= 1 ? "24.10 g" : "—"}</td></tr>
          <tr><td>+ 10 cm pita Mg bergelung (<em>m</em>₂)<span class="bi-en">+ 10 cm coiled Mg ribbon</span></td><td style="font-family:'JetBrains Mono',monospace;">${state.mgoStep >= 2 ? "26.50 g" : "—"}</td></tr>
          <tr><td>Selepas pemanasan 1 (sejuk)<span class="bi-en">After 1st heating (cooled)</span></td><td style="font-family:'JetBrains Mono',monospace;">${state.mgoStep >= 7 ? "28.02 g" : "—"}</td></tr>
          <tr><td>Ulang hingga jisim malar (<em>m</em>₃)<span class="bi-en">Repeat until constant mass</span></td><td style="font-family:'JetBrains Mono',monospace;color:#6ee7b7;"><strong>${state.mgoStep >= 8 ? "28.10 g (Malar / Constant)" : "—"}</strong></td></tr>
        `;
        const nextBtn = (() => {
          switch (state.mgoStep) {
            case 0: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-primary">⚖️ Langkah 1: Timbang Mangkuk Pijar + Penutup Kosong (24.10 g) <em class="bi-en-inline">Step 1: Weigh Empty Crucible + Lid</em></button>`;
            case 1: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-primary">🧽 Langkah 2–3: Gosok 10 cm Pita Mg, Gulung &amp; Timbang (26.50 g) <em class="bi-en-inline">Step 2–3: Sand 10 cm Mg Ribbon, Coil &amp; Weigh</em></button>`;
            case 2: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-rose">🔥 Langkah 4: Letak atas Segi Tiga Tanah Liat &amp; Panas TANPA Penutup <em class="bi-en-inline">Step 4: Place on Pipeclay Triangle &amp; Heat WITHOUT Lid</em></button>`;
            case 3: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-amber">🛡️ Langkah 5: Pita Mg Mula Terbakar! Tutup Penutup Segera <em class="bi-en-inline">Step 5: Mg Starts Burning! Close Lid Immediately</em></button>`;
            case 4: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-blue">🫧 Langkah 6: Buka Penutup Sedikit Sekali-sekala &amp; Tutup Cepat <em class="bi-en-inline">Step 6: Lift Lid Slightly &amp; Close Quickly</em></button>`;
            case 5: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-rose">🔥 Langkah 7: Pembakaran Lengkap — Buka Penutup &amp; Panas Kuat 1–2 Min <em class="bi-en-inline">Step 7: Complete Combustion — Remove Lid &amp; Heat Strongly 1–2 Min</em></button>`;
            case 6: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-blue">⚖️ Langkah 8: Tutup, Sejukkan ke Suhu Bilik &amp; Timbang 1 (28.02 g) <em class="bi-en-inline">Step 8: Close, Cool to Room Temp &amp; 1st Weighing</em></button>`;
            case 7: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-primary">⚖️ Langkah 9: Ulang Panas, Sejuk &amp; Timbang hingga Jisim Malar (28.10 g) <em class="bi-en-inline">Step 9: Repeat Heating, Cooling &amp; Weighing to Constant Mass</em></button>`;
            default: return `<div class="e3d-alert success">✅ Semua 9 langkah Aktiviti 3.12 (MgO) selesai! Rujuk jadual pengiraan nisbah mol di bawah.<span class="bi-en">All 9 steps of Activity 3.12 (MgO) completed! Refer to the mole ratio calculation table below.</span></div>`;
          }
        })();
        actionCard.innerHTML = `
          <h4>Aktiviti 3.12 (MgO) — Langkah ${Math.min(9, state.mgoStep + 1)} / 9 <em class="bi-en-inline">Activity 3.12 • Step ${Math.min(9, state.mgoStep + 1)} / 9</em></h4>
          <p>Ikut urutan rasmi KSSM: timbang kosong, gosok 10 cm pita Mg, panas tanpa penutup dahulu, tutup semasa menyala, buka-tutup seketika, panas kuat 1–2 minit, sejuk &amp; ulang hingga jisim malar.<span class="bi-en">Follow the official KSSM sequence: weigh empty, sand 10 cm Mg ribbon, heat without lid first, cover once burning, open-close briefly, heat strongly 1–2 min, cool &amp; repeat until constant mass.</span></p>
          <div style="margin-top:10px;">${nextBtn}</div>
        `;
        const nb = actionCard.querySelector("#e3NextBtn");
        if (nb) nb.addEventListener("click", advanceMgO);
      } else {
        massBody.innerHTML = `
          <tr><td>Salur kaca 12 cm kosong (<em>m</em>₁)<span class="bi-en">Empty 12 cm glass tube</span></td><td style="font-family:'JetBrains Mono',monospace;">${state.cuoStep >= 1 ? "32.00 g" : "—"}</td></tr>
          <tr><td>+ Serbuk hitam CuO (<em>m</em>₂)<span class="bi-en">+ Black CuO powder</span></td><td style="font-family:'JetBrains Mono',monospace;">${state.cuoStep >= 2 ? "40.00 g" : "—"}</td></tr>
          <tr><td>Selepas penurunan 1 (sejuk dlm H₂)<span class="bi-en">After 1st reduction (cooled in H₂)</span></td><td style="font-family:'JetBrains Mono',monospace;">${state.cuoStep >= 7 ? "38.46 g" : "—"}</td></tr>
          <tr><td>Ulang hingga jisim malar (<em>m</em>₃)<span class="bi-en">Repeat until constant mass</span></td><td style="font-family:'JetBrains Mono',monospace;color:#6ee7b7;"><strong>${state.cuoStep >= 8 ? "38.40 g (Malar / Constant)" : "—"}</strong></td></tr>
        `;
        const nextBtn = (() => {
          switch (state.cuoStep) {
            case 0: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-primary">⚖️ Langkah 1: Timbang Salur Kaca 12 cm Kosong (32.00 g) <em class="bi-en-inline">Step 1: Weigh Empty 12 cm Glass Tube</em></button>`;
            case 1: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-primary">⚫ Langkah 2: Isi Serbuk Hitam CuO di Tengah Salur &amp; Timbang (40.00 g) <em class="bi-en-inline">Step 2: Add Black CuO Powder &amp; Weigh</em></button>`;
            case 2: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-blue">🔧 Langkah 3–4: Pasang Salur Kaca pada Penjana H₂ (Zn+HCl &amp; Perangkap Air) <em class="bi-en-inline">Step 3–4: Connect to H₂ Generator &amp; Water Trap</em></button>`;
            case 3: return `
              <div style="display:flex;flex-direction:column;gap:7px;">
                <button type="button" id="e3FlushBtn" class="e3d-btn e3d-btn-blue" ${state.h2Flushing ? "disabled" : ""}>💨 Langkah 5: Alirkan Gas H₂ Kering Selama 10 Saat (Singkir Udara) <em class="bi-en-inline">Step 5: Flow Dry H₂ Gas for 10 s (Remove Air)</em></button>
                <button type="button" id="e3BlockHeatBtn" class="e3d-btn e3d-btn-rose">🔥 Cuba Nyalakan Api Sekarang (Uji Keselamatan) <em class="bi-en-inline">Try Lighting Flame Now (Safety Test)</em></button>
              </div>`;
            case 4: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-rose">🔥 Langkah 6–7: Panaskan Serbuk CuO dalam Aliran H₂ → Kuprum Perang <em class="bi-en-inline">Step 6–7: Heat CuO Powder in H₂ Flow → Brown Copper</em></button>`;
            case 5: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-amber">❄️ Langkah 8: Henti Pemanasan &amp; Teruskan Aliran H₂ hingga Sejuk <em class="bi-en-inline">Step 8: Stop Heating &amp; Continue H₂ Flow until Cool</em></button>`;
            case 6: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-blue">⚖️ Langkah 9A: Timbang Salur Kaca + Kuprum Kali Pertama (38.46 g) <em class="bi-en-inline">Step 9A: 1st Weighing of Glass Tube + Copper</em></button>`;
            case 7: return `<button type="button" id="e3NextBtn" class="e3d-btn e3d-btn-primary">⚖️ Langkah 9B: Ulang Panas, Sejuk dlm H₂ &amp; Timbang Jisim Malar (38.40 g) <em class="bi-en-inline">Step 9B: Repeat until Constant Mass</em></button>`;
            default: return `<div class="e3d-alert success">✅ Semua 9 langkah Aktiviti 3.13 (CuO) selesai! Rujuk jadual pengiraan nisbah mol di bawah.<span class="bi-en">All 9 steps of Activity 3.13 (CuO) completed! Refer to the mole ratio calculation table below.</span></div>`;
          }
        })();
        actionCard.innerHTML = `
          <h4>Aktiviti 3.13 (CuO) — Langkah ${Math.min(9, state.cuoStep + 1)} / 9 <em class="bi-en-inline">Activity 3.13 • Step ${Math.min(9, state.cuoStep + 1)} / 9</em></h4>
          <p>Ikut urutan rasmi KSSM: timbang salur kaca, tambah CuO, pasang pada penjana gas H₂ (Zn+HCl + perangkap 2/3 air), alirkan H₂ 10 saat, panaskan → kuprum perang, sejuk dalam H₂ &amp; ulang hingga jisim malar.<span class="bi-en">Follow the official KSSM sequence: weigh glass tube, add CuO, connect to H₂ generator (Zn+HCl + 2/3 water trap), flow H₂ for 10 s, heat → brown copper, cool in H₂ &amp; repeat until constant mass.</span></p>
          <div style="margin-top:10px;">${nextBtn}</div>
        `;
        const nb = actionCard.querySelector("#e3NextBtn");
        if (nb) nb.addEventListener("click", advanceCuO);
        const fb = actionCard.querySelector("#e3FlushBtn");
        if (fb) fb.addEventListener("click", startH2Flush);
        const bb = actionCard.querySelector("#e3BlockHeatBtn");
        if (bb) bb.addEventListener("click", () => {
          setFeedback("warn", "⚠️ <strong>SEKATAN KESELAMATAN:</strong> Campuran gas hidrogen dan udara (oksigen) <strong>MELETUP</strong> apabila dinyalakan! Sila alirkan gas H₂ kering selama 10 saat dahulu (Langkah 5).<span class=\"bi-en\">SAFETY INTERLOCK: A mixture of hydrogen gas and air (oxygen) EXPLODES when ignited! Please flow dry H₂ gas for 10 seconds first (Step 5).</span>");
        });
      }
      renderCalcCard(isMgO);
    }

    function advanceMgO() {
      state.mgoStep++;
      if (state.mgoStep === 1) {
        state.lidMode = "closed";
        autoHand.pulse(crucibleOnly, 1.2);
        setMassDisplay(24.10, "m₁: Mangkuk pijar + penutup / Crucible + lid");
        setCameraPreset("balance");
        setFeedback("info", "⚖️ <strong>Langkah 1:</strong> Mangkuk pijar &amp; penutup kosong ditimbang di atas penimbang elektronik (segi tiga tanah liat kekal di atas tungku!): <strong>m₁ = 24.10 g</strong>.<span class=\"bi-en\">Step 1: Empty crucible &amp; lid are weighed on the electronic balance (pipeclay triangle remains on the tripod!): m₁ = 24.10 g.</span>");
      } else if (state.mgoStep === 2) {
        mgCoil.visible = true;
        autoHand.pulse(crucibleOnly, 1.25);
        setMassDisplay(26.50, "m₂: + 10 cm pita Mg / Mg ribbon");
        setCameraPreset("balance");
        setFeedback("info", "✨ <strong>Langkah 2–3:</strong> 10 cm pita Mg digosok berkilat dengan kertas pasir, digulung ke dalam mangkuk pijar &amp; ditimbang: <strong>m₂ = 26.50 g</strong> (Jisim Mg = 2.40 g).<span class=\"bi-en\">Step 2–3: 10 cm Mg ribbon is sanded shiny with sandpaper, coiled into the crucible &amp; weighed: m₂ = 26.50 g (Mass of Mg = 2.40 g).</span>");
      } else if (state.mgoStep === 3) {
        state.lidMode = "side"; // Panas TANPA penutup dahulu!
        burner.setLit(true);
        state.mgoGlow = 0.85;
        autoHand.pulse(burner.group, 1.0, {
          offset: [0.16, 0.34, 0.14],
          rot: [0.15, -0.3, 0.05],
          pose: "press",
          scale: 0.82
        });
        setMassDisplay(0.0, "Memanas TANPA penutup / Heating WITHOUT lid...");
        setCameraPreset("reaction");
        setFeedback("warn", "🔥 <strong>Langkah 4:</strong> Mangkuk pijar dipanaskan <strong>tanpa penutup</strong> dahulu. Pita magnesium mula menyala putih terang — segera tutup penutup!<span class=\"bi-en\">Step 4: Crucible is heated without its lid first. Magnesium ribbon begins to burn with a bright white flame — close the lid immediately!</span>");
      } else if (state.mgoStep === 4) {
        state.lidMode = "closed";
        state.mgoGlow = 0.55;
        autoHand.pulse(lidGroup, 1.3);
        hudSub.textContent = "Penutup ditutup / Lid closed (elak wasap MgO)";
        setFeedback("info", "🛡️ <strong>Langkah 5:</strong> Penutup ditutup sebaik Mg terbakar untuk menghalang wasap putih MgO daripada terlepas keluar.<span class=\"bi-en\">Step 5: The lid is closed as soon as Mg ignites to prevent white MgO fumes from escaping.</span>");
      } else if (state.mgoStep === 5) {
        state.lidPulse = 1.0;
        state.mgoGlow = 1.0;
        state.mgoBurnedFrac = 0.7;
        autoHand.pulse(lidGroup, 1.5);
        setCameraPreset("reaction");
        hudSub.textContent = "Buka-tutup penutup / Lift lid briefly (O₂ enters)";
        setFeedback("info", "🫧 <strong>Langkah 6:</strong> Penutup dibuka sedikit sekali-sekala menggunakan penyepit &amp; ditutup cepat supaya oksigen masuk bertindak balas lengkap.<span class=\"bi-en\">Step 6: The lid is lifted slightly at intervals with tongs &amp; closed quickly to let oxygen enter for complete reaction.</span>");
      } else if (state.mgoStep === 6) {
        state.lidMode = "side";
        state.mgoGlow = 0.25;
        state.mgoBurnedFrac = 1.0;
        mgCoil.visible = false;
        mgoAsh.visible = true;
        autoHand.pulse(lidGroup, 1.3);
        hudSub.textContent = "Panas kuat 1–2 min / Heat strongly (MgO ash)";
        setFeedback("success", "🔥 <strong>Langkah 7:</strong> Pembakaran lengkap membentuk pepejal putih <strong>MgO</strong>! Penutup dibuka dan dipanaskan kuat 1–2 minit.<span class=\"bi-en\">Step 7: Complete combustion forms white solid MgO! Lid is removed and heated strongly for 1–2 minutes.</span>");
      } else if (state.mgoStep === 7) {
        state.lidMode = "closed";
        burner.setLit(false);
        state.mgoGlow = 0;
        autoHand.pulse(crucibleOnly, 1.3);
        setMassDisplay(28.02, "Penimbangan 1 / 1st Weighing (Cooled)");
        setCameraPreset("balance");
        setFeedback("info", "⚖️ <strong>Langkah 8:</strong> Mangkuk pijar ditutup, disejukkan ke suhu bilik &amp; ditimbang: <strong>28.02 g</strong>. Ulang sekali lagi untuk pastikan jisim malar!<span class=\"bi-en\">Step 8: Crucible is covered, cooled to room temperature &amp; weighed: 28.02 g. Repeat once more to ensure constant mass!</span>");
      } else if (state.mgoStep === 8) {
        autoHand.pulse(crucibleOnly, 1.2);
        setMassDisplay(28.10, "m₃ = 28.10 g (Jisim Malar / Constant Mass!)");
        setCameraPreset("balance");
        setFeedback("success", "✅ <strong>Langkah 9:</strong> Ulangan pemanasan, penyejukan &amp; penimbangan mencapai <strong>jisim malar m₃ = 28.10 g</strong> (Jisim O = 1.60 g). Formula Empirik = <strong>MgO</strong>!<span class=\"bi-en\">Step 9: Repeated heating, cooling &amp; weighing achieves constant mass m₃ = 28.10 g (Mass of O = 1.60 g). Empirical Formula = MgO!</span>");
      }
      renderUI();
    }

    function startH2Flush() {
      state.h2Flushing = true;
      state.h2Flowing = true;
      state.h2FlushSec = 0;
      autoHand.pulse(znGenTube, 1.2, {
        offset: [0.10, 1.85, 0.08],
        rot: [0.12, -0.25, 0.06],
        pose: "pinch",
        scale: 0.84
      });
      hudLbl.textContent = "⏱ ALIRAN GAS H₂ / H₂ GAS FLOW";
      setCameraPreset("overview");
      setFeedback("info", "💨 <strong>Langkah 5:</strong> Mengalirkan gas hidrogen (Zn + HCl melalui perangkap air) selama <strong>10 saat</strong> untuk menyingkirkan semua udara...<span class=\"bi-en\">Step 5: Flowing hydrogen gas (Zn + HCl through water trap) for 10 seconds to flush out all air...</span>");
      renderUI();
    }

    function advanceCuO() {
      state.cuoStep++;
      if (state.cuoStep === 1) {
        autoHand.pulse(cuoTubeUnit, 1.2);
        setMassDisplay(32.00, "m₁: Salur kaca 12 cm / Empty glass tube");
        setCameraPreset("balance");
        setFeedback("info", "⚖️ <strong>Langkah 1:</strong> Salur kaca 12 cm kosong ditimbang di atas penimbang elektronik: <strong>m₁ = 32.00 g</strong>.<span class=\"bi-en\">Step 1: Empty 12 cm glass tube is weighed on the electronic balance: m₁ = 32.00 g.</span>");
      } else if (state.cuoStep === 2) {
        cuoPowder.visible = true;
        autoHand.pulse(cuoTubeUnit, 1.25);
        setMassDisplay(40.00, "m₂: + Serbuk hitam / Black CuO powder");
        setCameraPreset("balance");
        setFeedback("info", "⚫ <strong>Langkah 2:</strong> Serbuk hitam kuprum(II) oksida diisi di tengah salur kaca &amp; ditimbang: <strong>m₂ = 40.00 g</strong> (Jisim CuO = 8.00 g).<span class=\"bi-en\">Step 2: Black copper(II) oxide powder is placed at the centre of the glass tube &amp; weighed: m₂ = 40.00 g (Mass of CuO = 8.00 g).</span>");
      } else if (state.cuoStep === 3) {
        autoHand.pulse(cuoTubeUnit, 1.35);
        setMassDisplay(0.0, "Dipasang pada Penjana H₂ / Connected to H₂ Gen");
        setCameraPreset("overview");
        setFeedback("info", "🔧 <strong>Langkah 3–4:</strong> Salur kaca diapit pada kaki retort dan disambungkan kepada penjana gas H₂ (ketulan Zn + HCl 1.0 M) &amp; tabung perangkap 2/3 air.<span class=\"bi-en\">Step 3–4: Glass tube is clamped to the retort stand and connected to the H₂ gas generator (Zn granules + 1.0 M HCl) &amp; 2/3 water trap tube.</span>");
      } else if (state.cuoStep === 5) {
        burner.setLit(true);
        autoHand.pulse(burner.group, 1.0, {
          offset: [0.16, 0.34, 0.14],
          rot: [0.15, -0.3, 0.05],
          pose: "press",
          scale: 0.82
        });
        hudLbl.textContent = "🔥 PENURUNAN / REDUCTION CuO → Cu";
        hudSub.textContent = "Hitam → Perang berkilat / Black → Shiny brown";
        setCameraPreset("reaction");
        setFeedback("warn", "🔥 <strong>Langkah 6–7:</strong> Serbuk hitam CuO dipanaskan dalam aliran H₂ berterusan → bertukar menjadi <strong>pepejal kuprum perang berkilat</strong> dan titisan air terpeluwap di hujung salur!<span class=\"bi-en\">Step 6–7: Black CuO powder is heated in a continuous flow of H₂ → turns into shiny brown copper solid and water droplets condense at the end of the tube!</span>");
      } else if (state.cuoStep === 6) {
        burner.setLit(false);
        autoHand.pulse(burner.group, 0.9, {
          offset: [0.16, 0.34, 0.14],
          rot: [0.15, -0.3, 0.05],
          pose: "press",
          scale: 0.82
        });
        hudSub.textContent = "Menyejuk dlm H₂ / Cooling in H₂ flow";
        setCameraPreset("reaction");
        setFeedback("info", "❄️ <strong>Langkah 8:</strong> Pemanasan dihentikan tetapi aliran gas H₂ diteruskan sehingga salur kaca sejuk ke suhu bilik (mengelakkan kuprum panas teroksida semula menjadi CuO hitam!).<span class=\"bi-en\">Step 8: Heating is stopped while H₂ gas flow continues until the glass tube cools to room temperature (prevents hot copper from re-oxidising back into black CuO!).</span>");
      } else if (state.cuoStep === 7) {
        state.h2Flowing = false;
        autoHand.pulse(cuoTubeUnit, 1.3);
        hudLbl.textContent = "PENIMBANG ELEKTRONIK / ELECTRONIC BALANCE";
        setMassDisplay(38.46, "Penimbangan 1 / 1st Weighing (Cooled)");
        setCameraPreset("balance");
        setFeedback("info", "⚖️ <strong>Langkah 9A:</strong> Salur kaca + kuprum ditimbang kali pertama: <strong>38.46 g</strong>. Ulang pemanasan, penyejukan dalam H₂ &amp; penimbangan hingga jisim malar!<span class=\"bi-en\">Step 9A: Glass tube + copper is weighed first time: 38.46 g. Repeat heating, cooling in H₂ &amp; weighing until constant mass!</span>");
      } else if (state.cuoStep === 8) {
        autoHand.pulse(cuoTubeUnit, 1.2);
        setMassDisplay(38.40, "m₃ = 38.40 g (Jisim Malar / Constant Mass!)");
        setCameraPreset("balance");
        setFeedback("success", "✅ <strong>Langkah 9B:</strong> Jisim malar dicapai: <strong>m₃ = 38.40 g</strong> (Jisim Cu = 6.40 g, Jisim O = 1.60 g). Formula Empirik = <strong>CuO</strong>!<span class=\"bi-en\">Step 9B: Constant mass achieved: m₃ = 38.40 g (Mass of Cu = 6.40 g, Mass of O = 1.60 g). Empirical Formula = CuO!</span>");
      }
      renderUI();
    }

    function resetAll() {
      state.mgoStep = 0; state.lidMode = "closed"; state.lidPulse = 0; state.mgoGlow = 0; state.mgoBurnedFrac = 0;
      state.cuoStep = 0; state.h2Flushing = false; state.h2FlushSec = 0; state.h2Flowing = false; state.cuoProg = 0;
      burner.setLit(false);
      mgCoil.visible = false; mgoAsh.visible = false;
      cuoPowder.visible = false; cuoPowderMat.color.setHex(0x111827); waterDropsMat.opacity = 0;
      crucibleOnly.position.copy(CRUC_BAL);
      cuoTubeUnit.position.copy(CUO_BAL);
      hudLbl.textContent = "PENIMBANG ELEKTRONIK / ELECTRONIC BALANCE";
      setMassDisplay(0.0, "Sedia untuk Langkah 1 / Ready for Step 1");
      setCameraPreset("overview");
      setFeedback("info", "⚖️ Mulakan <strong>Langkah 1</strong> untuk menimbang mangkuk pijar atau salur kaca kosong pada penimbang elektronik.<span class=\"bi-en\">Start Step 1 to weigh the empty crucible or glass tube on the electronic balance.</span>");
      renderUI();
    }

    container.querySelector("#e3ModeMgO").addEventListener("click", () => { state.method = "MgO"; resetAll(); });
    container.querySelector("#e3ModeCuO").addEventListener("click", () => { state.method = "CuO"; resetAll(); });
    container.querySelector("#e3ResetBtn").addEventListener("click", resetAll);

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;
    const COL_BLACK = new THREE.Color(0x111827);
    const COL_COPPER = new THREE.Color(0xb45309);

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min(0.25, (now - lastTs) / 1000));
      lastTs = now; elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      if (state.method === "MgO") {
        const onTripod = state.mgoStep >= 3 && state.mgoStep <= 6;
        crucibleOnly.position.lerp(onTripod ? CRUC_TRIPOD : CRUC_BAL, Math.min(1, dt * 6));

        // Kedudukan penutup: tertutup / di sisi (Langkah 4 & 7) / buka-tutup seketika (Langkah 6)
        if (state.lidPulse > 0) {
          state.lidPulse = Math.max(0, state.lidPulse - dt * 0.55);
          const lift = Math.sin(state.lidPulse * Math.PI) * 0.34;
          lidGroup.position.set(lift * 0.45, 0.66 + lift, 0);
          lidGroup.rotation.z = -lift * 0.7;
        } else if (state.lidMode === "side") {
          lidGroup.position.lerp(new THREE.Vector3(0.68, 0.14, 0.32), Math.min(1, dt * 6));
          lidGroup.rotation.z += (0.0 - lidGroup.rotation.z) * Math.min(1, dt * 6);
        } else {
          lidGroup.position.lerp(new THREE.Vector3(0, 0.66, 0), Math.min(1, dt * 7));
          lidGroup.rotation.z += (0.0 - lidGroup.rotation.z) * Math.min(1, dt * 7);
        }

        const glow = state.mgoGlow * (0.75 + Math.sin(elapsed * 22) * 0.25);
        mgLight.intensity = glow * 3.6;
        mgFlash.material.opacity = glow * 0.85;

        // Wasap putih MgO kelihatan semasa penutup terbuka ketika menyala
        const showFume = state.mgoStep === 3 || state.lidPulse > 0.08;
        fumePuffs.forEach((f) => {
          f.visible = showFume;
          if (showFume) {
            const p = (f.userData.p + elapsed * 0.75) % 1;
            f.position.set(Math.sin(elapsed * 3 + f.userData.p * 9) * 0.12, 0.62 + p * 0.95, 0);
            f.scale.setScalar(0.55 + p * 1.15);
          }
        });
      } else {
        // Kaedah B: Salur kaca 12 cm berpindah antara penimbang (Langkah 0,1,2,7,8) & kaki retort (Langkah 3,4,5,6)
        const onRig = state.cuoStep >= 3 && state.cuoStep <= 6;
        cuoTubeUnit.position.lerp(onRig ? CUO_RIG : CUO_BAL, Math.min(1, dt * 6));

        // Pemasa 10 saat aliran gas H₂ (singkir udara sebelum memanas!)
        if (state.h2Flushing) {
          state.h2FlushSec = Math.min(10, state.h2FlushSec + dt * 5.2);
          hudMass.textContent = `${state.h2FlushSec.toFixed(1)} / 10.0 s`;
          hudSub.textContent = "Menyingkirkan O₂ udara / Removing air...";
          if (state.h2FlushSec >= 10) {
            state.h2Flushing = false;
            state.cuoStep = 4;
            hudMass.textContent = "10.0 s ✓";
            hudSub.textContent = "Selamat dipanaskan / Safe to heat (No O₂)";
            setFeedback("success", "✅ <strong>10 saat aliran gas H₂ selesai!</strong> Semua udara telah disingkirkan — kini selamat untuk menyalakan api (Langkah 6).<span class=\"bi-en\">10 seconds of H₂ gas flow completed! All air has been flushed out — now safe to light the burner (Step 6).</span>");
            renderUI();
          }
        }

        if (state.cuoStep >= 5) {
          state.cuoProg = Math.min(1, state.cuoProg + dt * 0.65);
          waterDropsMat.opacity = state.cuoProg * 0.55;
        }
        cuoPowderMat.color.copy(COL_BLACK).lerp(COL_COPPER, state.cuoProg);
        cuoPowderMat.metalness = 0.1 + state.cuoProg * 0.78;
        cuoPowderMat.roughness = 0.92 - state.cuoProg * 0.64;

        h2Dots.forEach((d) => {
          d.visible = state.h2Flowing && onRig;
          if (d.visible) {
            const p = (d.userData.p + elapsed * 0.85) % 1;
            d.position.set(-0.82 + p * 1.65, 0.04 + Math.sin(p * 12) * 0.03, 0);
          }
        });
      }

      autoHand.update(dt);
      burner.updateFlame(elapsed);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520), h = Math.max(300, stageWrap.clientHeight || 465);
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    resetAll();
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

  global.KIMIA_EMP_FORMULA_3D = { mountEmpFormulaLab3D };
})(window);
