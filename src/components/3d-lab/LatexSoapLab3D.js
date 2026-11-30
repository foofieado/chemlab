/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T5 Bab 4 & Bab 5
   Modul 1 (Bab 4 • SP 12.2.2): Penggumpalan Lateks (Asid Etanoik vs Ammonia)
   Modul 2 (Bab 5 • SP 13.2.3): Keberkesanan Sabun vs Detergen dalam Air Liat
   Sifar geometri radas kaca baharu (guna semula Beaker, GlassRod, Dropper & TestTube).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.0, 2.58, 6.20], target: [0.0, 0.92, 0.0] },
    beakers: { pos: [0.0, 1.88, 4.45], target: [0.0, 0.88, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("ls3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ls3d-styles";
    s.textContent = `
      .ls3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .ls3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ls3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(16,185,129,0.16); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .ls3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ls3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .ls3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .ls3d-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      .ls3d-mode-btn { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
      .ls3d-mode-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .ls3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ls3d-grid { grid-template-columns: 1fr; } }
      .ls3d-stage { position: relative; width: 100%; height: 460px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ls3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ls3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .ls3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ls3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .ls3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .ls3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .ls3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .ls3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.79rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .ls3d-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .ls3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ls3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .ls3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .ls3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .ls3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .ls3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ls3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .ls3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .ls3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .ls3d-table th, .ls3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 7px; text-align: left; vertical-align: top; }
      .ls3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
      .ls3d-summary { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
    `;
    document.head.appendChild(s);
  }

  function createStainedCloth() {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 128;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex["colorSpace"] = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.36, 0.03),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })
    );
    let lastQ = -1;
    function setStain(alpha01) {
      const q = Math.round(alpha01 * 20);
      if (q === lastQ) return;
      lastQ = q;
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, 128, 128);
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4; ctx.strokeRect(4, 4, 120, 120);
      if (alpha01 > 0.04) {
        ctx.fillStyle = `rgba(92, 48, 16, ${alpha01 * 0.92})`;
        ctx.beginPath(); ctx.ellipse(64, 66, 36, 28, 0.25, 0, Math.PI * 2); ctx.fill();
      }
      tex.needsUpdate = true;
    }
    setStain(1.0);
    return { mesh, setStain };
  }

  function mountLatexSoapLab3D(container, initialModule = "latex") {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="ls3d-shell"><div class="ls3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.</div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mod: initialModule === "soap" ? "soap" : "latex", // 'latex' | 'soap'
      // Modul 1: Lateks
      latexStep: 0, // 0=init(3 bikar lateks), 1=reagentAdded+stirred(A gumpal, B cecair), 2=24h(C gumpal perlahan)
      coagA: 0,
      coagC: 0,
      // Modul 2: Sabun vs Detergen
      soapStep: 0, // 0=init(air liat Mg2+), 1=clothsIn+stirred(Bikar 1 kekat & kotor, Bikar 2 buih & bersih)
      soapProg: 0,
      stirTimer: 0
    };

    container.innerHTML = `
      <div class="ls3d-shell">
        <div class="ls3d-head">
          <div>
            <span class="ls3d-pill">Eksperimen Wajib T5 Bab 4 &amp; Bab 5 • 3D (SP 12.2.2 &amp; 13.2.3)</span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Penggumpalan Lateks &amp; Keberkesanan Sabun vs Detergen dalam Air Liat</h3>
          </div>
          <div class="ls3d-cam-bar">
            <button type="button" class="ls3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja</button>
            <button type="button" class="ls3d-cam-btn" data-cam="beakers">🧪 Zum Bikar Eksperimen</button>
          </div>
        </div>

        <div class="ls3d-modes">
          <button type="button" id="ls3ModLatex" class="ls3d-mode-btn ${state.mod === "latex" ? "active" : ""}">🌳 Modul 1 (Bab 4): Penggumpalan Lateks (Eksp 4A)</button>
          <button type="button" id="ls3ModSoap" class="ls3d-mode-btn ${state.mod === "soap" ? "active" : ""}">🧼 Modul 2 (Bab 5): Sabun vs Detergen dalam Air Liat</button>
        </div>

        <div class="ls3d-grid">
          <div class="ls3d-stage" id="ls3StageWrap">
            <div class="ls3d-hud">
              <div style="font-size:0.63rem;color:#7dd3fc;font-weight:800;" id="ls3HudK">MODUL AKTIF</div>
              <div id="ls3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.9rem;font-weight:800;color:#f8fafc;">Penggumpalan Lateks</div>
            </div>
            <div class="ls3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Bandingkan perubahan secara langsung dalam bikar 3D</div>
          </div>

          <div class="ls3d-panel">
            <div id="ls3FeedbackSlot"></div>
            <div class="ls3d-card" id="ls3ActionCard"></div>
            <div class="ls3d-card" style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.78rem;color:#cbd5e1;">Set semula eksperimen modul semasa</span>
              <button type="button" id="ls3ResetBtn" class="ls3d-btn ls3d-btn-ghost">🔄 Set Semula</button>
            </div>
          </div>
        </div>
        <div id="ls3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#ls3StageWrap");
    const hudK = container.querySelector("#ls3HudK");
    const hudV = container.querySelector("#ls3HudV");
    const feedbackSlot = container.querySelector("#ls3FeedbackSlot");
    const actionCard = container.querySelector("#ls3ActionCard");
    const summarySlot = container.querySelector("#ls3SummarySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.026);

    const w0 = Math.max(300, stageWrap.clientWidth || 560), h0 = Math.max(320, stageWrap.clientHeight || 460);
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

    // ==================== MODUL 1: 3 BIKAR LATEKS (A: +CH₃COOH, B: +NH₃, C: Kawalan) ====================
    const latexGroup = new THREE.Group();
    const bA = APP.createBeaker("Bikar A", "+ CH₃COOH", 0xf8fafc); bA.group.position.set(-1.55, 0, 0); bA.setLiquidState(0.70, new THREE.Color(0xf8fafc), 0.78); latexGroup.add(bA.group);
    const bB = APP.createBeaker("Bikar B", "+ NH₃(ak)", 0xf8fafc); bB.group.position.set(0.0, 0, 0); bB.setLiquidState(0.70, new THREE.Color(0xf8fafc), 0.78); latexGroup.add(bB.group);
    const bC = APP.createBeaker("Bikar C", "Kawalan", 0xf8fafc); bC.group.position.set(1.55, 0, 0); bC.setLiquidState(0.70, new THREE.Color(0xf8fafc), 0.78); latexGroup.add(bC.group);

    // Ketulan gumpalan getah putih dalam Bikar A (serta-merta) & Bikar C (24 jam)
    function makeClump(x) {
      const g = new THREE.Group();
      g.position.set(x, 0.68, 0);
      const m = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.92 });
      for (let i = 0; i < 5; i++) {
        const lump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.19, 1), m);
        lump.position.set((i - 2) * 0.085, (i % 2) * 0.11, ((i + 1) % 2 - 0.5) * 0.1);
        g.add(lump);
      }
      g.scale.setScalar(0.01);
      g.visible = false;
      latexGroup.add(g);
      return g;
    }
    const clumpA = makeClump(-1.55);
    const clumpC = makeClump(1.55);

    const rodA = APP.createGlassRod(); rodA.group.position.set(-1.55, 0.14, 0); rodA.group.rotation.z = 0.16; latexGroup.add(rodA.group);
    const rodB = APP.createGlassRod(); rodB.group.position.set(0.0, 0.14, 0); rodB.group.rotation.z = 0.16; latexGroup.add(rodB.group);
    const dropLatex = APP.createDropperBottle("CH₃COOH", "1.0 M (Asid)", 0xf59e0b); dropLatex.group.position.set(-2.65, 0, 0.40); latexGroup.add(dropLatex.group);
    const dropNH3 = APP.createDropperBottle("NH₃ (ak)", "1.0 M (Alkali)", 0x38bdf8); dropNH3.group.position.set(2.65, 0, 0.40); latexGroup.add(dropNH3.group);

    // Papan label 3D berkontras tinggi bagi 3 bikar lateks
    const lblLatA = APP.createLabelSign("Bikar A (+ CH₃COOH)", "Lateks 20 cm³", { width: 1.32, height: 0.38, borderColor: "#f59e0b" });
    lblLatA.mesh.position.set(-1.55, 0.20, 0.88); lblLatA.mesh.rotation.x = -0.42; latexGroup.add(lblLatA.mesh);
    const lblLatB = APP.createLabelSign("Bikar B (+ NH₃)", "Lateks 20 cm³", { width: 1.32, height: 0.38, borderColor: "#38bdf8" });
    lblLatB.mesh.position.set(0.0, 0.20, 0.88); lblLatB.mesh.rotation.x = -0.42; latexGroup.add(lblLatB.mesh);
    const lblLatC = APP.createLabelSign("Bikar C (Kawalan)", "Tanpa Tambahan", { width: 1.32, height: 0.38, borderColor: "#94a3b8" });
    lblLatC.mesh.position.set(1.55, 0.20, 0.88); lblLatC.mesh.rotation.x = -0.42; latexGroup.add(lblLatC.mesh);
    scene.add(latexGroup);

    // ==================== MODUL 2: 2 BIKAR AIR LIAT (Bikar 1: Sabun vs Bikar 2: Detergen) ====================
    const soapGroup = new THREE.Group();
    const sB1 = APP.createBeaker("Bikar 1", "Sabun + Mg²⁺", 0xbae6fd);
    sB1.group.scale.setScalar(1.22); sB1.group.position.set(-1.15, 0, 0);
    sB1.setLiquidState(0.75, new THREE.Color(0xbae6fd), 0.48);
    soapGroup.add(sB1.group);

    const sB2 = APP.createBeaker("Bikar 2", "Detergen + Mg²⁺", 0xbae6fd);
    sB2.group.scale.setScalar(1.22); sB2.group.position.set(1.15, 0, 0);
    sB2.setLiquidState(0.75, new THREE.Color(0xbae6fd), 0.48);
    soapGroup.add(sB2.group);

    // Kain berminyak dalam kedua-dua bikar (diangkat ke atas bikar selepas dikacau untuk banding kotoran)
    const cloth1 = createStainedCloth(); cloth1.mesh.scale.setScalar(1.3); cloth1.mesh.position.set(-1.15, 0.44, 0.12); cloth1.mesh.visible = false; soapGroup.add(cloth1.mesh);
    const cloth2 = createStainedCloth(); cloth2.mesh.scale.setScalar(1.3); cloth2.mesh.position.set(1.15, 0.44, 0.12); cloth2.mesh.visible = false; soapGroup.add(cloth2.mesh);

    // Mendakan putih KEKAT (scum) dalam Bikar 1 (Sabun)
    const scumGroup = new THREE.Group();
    scumGroup.position.set(-1.15, 0.65, 0);
    const scumMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.95 });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const r = 0.14 + (i % 3) * 0.12;
      const sc = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055, 0), scumMat);
      sc.position.set(Math.cos(a) * r, (i % 3 - 1) * 0.18, Math.sin(a) * r);
      scumGroup.add(sc);
    }
    scumGroup.visible = false;
    soapGroup.add(scumGroup);

    // Lapisan BUIH tebal putih di permukaan Bikar 2 (Detergen)
    const foamGroup = new THREE.Group();
    foamGroup.position.set(1.15, 0.88, 0);
    const foamMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, transparent: true, opacity: 0.92 });
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const r = (i % 4) * 0.12;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.08 + (i % 3) * 0.03, 12, 10), foamMat);
      b.position.set(Math.cos(a) * r, (i % 3) * 0.055, Math.sin(a) * r);
      foamGroup.add(b);
    }
    foamGroup.visible = false;
    soapGroup.add(foamGroup);

    const rodS1 = APP.createGlassRod(); rodS1.group.position.set(-1.15, 0.16, -0.15); rodS1.group.rotation.z = 0.18; soapGroup.add(rodS1.group);
    const rodS2 = APP.createGlassRod(); rodS2.group.position.set(1.15, 0.16, -0.15); rodS2.group.rotation.z = 0.18; soapGroup.add(rodS2.group);

    // Papan label 3D berkontras tinggi bagi 2 bikar air liat
    const lblSoap1 = APP.createLabelSign("Bikar 1: Sabun", "Air Liat (MgSO₄ 1.0 M)", { width: 1.62, height: 0.42, borderColor: "#f59e0b" });
    lblSoap1.mesh.position.set(-1.15, 0.20, 0.96); lblSoap1.mesh.rotation.x = -0.42; soapGroup.add(lblSoap1.mesh);
    const lblSoap2 = APP.createLabelSign("Bikar 2: Detergen", "Air Liat (MgSO₄ 1.0 M)", { width: 1.62, height: 0.42, borderColor: "#34d399" });
    lblSoap2.mesh.position.set(1.15, 0.20, 0.96); lblSoap2.mesh.rotation.x = -0.42; soapGroup.add(lblSoap2.mesh);
    scene.add(soapGroup);

    // Tangan Makmal Bersarung Tangan 3D
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(rodA.group, {
      offset: [0.04, 1.72, 0.04],
      rot: [0.10, 0.14, -0.08],
      pose: "pinch",
      priority: 2,
      activeFn: () => state.mod === "latex" && state.stirTimer > 0.45
    });
    autoHand.register(rodB.group, {
      offset: [0.04, 1.72, 0.04],
      rot: [0.10, 0.14, -0.08],
      pose: "pinch",
      priority: 2,
      activeFn: () => state.mod === "latex" && state.stirTimer > 0 && state.stirTimer <= 0.45
    });
    autoHand.register(rodS2.group, {
      offset: [0.04, 1.72, 0.04],
      rot: [0.10, 0.14, -0.08],
      pose: "pinch",
      priority: 2,
      activeFn: () => state.mod === "soap" && state.stirTimer > 0
    });
    autoHand.register(cloth2.mesh, {
      offset: [0.18, 0.14, 0.04],
      rot: [0.10, 0.14, -0.08],
      pose: "pinch",
      priority: 1
    });

    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".ls3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".ls3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="ls3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const isLat = state.mod === "latex";
      container.querySelector("#ls3ModLatex").classList.toggle("active", isLat);
      container.querySelector("#ls3ModSoap").classList.toggle("active", !isLat);
      latexGroup.visible = isLat;
      soapGroup.visible = !isLat;

      if (isLat) {
        hudK.textContent = "MODUL 1 • POLIMER (BAB 4)";
        hudV.textContent = state.latexStep === 2 ? "Selepas 24 Jam (Semalaman)" : state.latexStep === 1 ? "Serta-merta (0 Minit)" : "3 Bikar Lateks Segar (20 cm³)";
        lblLatA.setText("Bikar A (+ CH₃COOH)", state.latexStep >= 1 ? "GUMPAL SERTA-MERTA" : "Lateks 20 cm³", state.latexStep >= 1 ? "#f43f5e" : "#f59e0b");
        lblLatB.setText("Bikar B (+ NH₃)", state.latexStep >= 1 ? "KEKAL CECAIR" : "Lateks 20 cm³", "#38bdf8");
        lblLatC.setText("Bikar C (Kawalan)", state.latexStep >= 2 ? "GUMPAL (24 JAM)" : "Tanpa Tambahan", state.latexStep >= 2 ? "#f59e0b" : "#94a3b8");
        actionCard.innerHTML = `
          <h4>Modul 1: Penggumpalan Lateks (Eksperimen 4A — SP 12.2.2)</h4>
          <p>Bandingkan kesan <strong>2 cm³ asid etanoik 1.0 M (Bikar A)</strong>, <strong>2 cm³ larutan ammonia 1.0 M (Bikar B)</strong> dan <strong>kawalan tanpa tambahan (Bikar C)</strong> terhadap 20 cm³ lateks segar.</p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="ls3Lat1" class="ls3d-btn ls3d-btn-primary" ${state.latexStep !== 0 ? "disabled" : ""}>💧 1. Tambah 2 cm³ CH₃COOH (A) &amp; 2 cm³ NH₃ (B) lalu Kacau</button>
            <button type="button" id="ls3Lat2" class="ls3d-btn ls3d-btn-amber" ${state.latexStep !== 1 ? "disabled" : ""}>⏱️ 2. Biarkan Semalaman (Langkau 24 Jam) untuk Bikar C</button>
          </div>
        `;
        actionCard.querySelector("#ls3Lat1").addEventListener("click", () => {
          state.latexStep = 1;
          state.stirTimer = 1.0;
          clumpA.visible = true;
          bA.setLiquidState(0.56, new THREE.Color(0xe0f2fe), 0.34);
          setCameraPreset("beakers");
          setFeedback("warn", "⚡ <strong>Serta-merta:</strong> <strong>Bikar A (+ CH₃COOH) menggumpal serta-merta</strong> menjadi pepejal putih! <strong>Bikar B (+ NH₃) kekal cecair</strong>.");
          renderUI();
        });
        actionCard.querySelector("#ls3Lat2").addEventListener("click", () => {
          state.latexStep = 2;
          clumpC.visible = true;
          bC.setLiquidState(0.56, new THREE.Color(0xe0f2fe), 0.34);
          autoHand.pulse(bC.group, 1.15, { offset: [0.32, 0.85, 0.08], rot: [0.08, 0.14, -0.06], pose: "grip" });
          setFeedback("success", "⏱️ <strong>Selepas 24 Jam:</strong> <strong>Bikar C (Kawalan) menggumpal perlahan</strong> akibat asid laktik daripada bakteria; <strong>Bikar B (+ NH₃) tetap kekal cecair</strong>!");
          renderUI();
        });

        summarySlot.innerHTML = state.latexStep >= 2 ? `
          <div class="ls3d-summary">
            <h4 style="margin:0 0 8px 0;color:#6ee7b7;font-size:0.95rem;">✅ Rumusan Mekanisme Penggumpalan Lateks (KSSM Bab 4)</h4>
            <table class="ls3d-table">
              <thead><tr><th>Bikar</th><th>Pemerhatian</th><th>Penerangan Ionik (Kata Kunci Esei SPM)</th></tr></thead>
              <tbody>
                <tr><td><strong>A (+ CH₃COOH)</strong></td><td>Menggumpal serta-merta</td><td>Ion <strong>H⁺</strong> daripada asid <strong>meneutralkan cas negatif</strong> pada membran protein → zarah getah berlanggar &amp; membran pecah → rantai polimer terbebas dan berbelit-belit lalu menggumpal.</td></tr>
                <tr><td><strong>B (+ NH₃)</strong></td><td>Kekal cecair</td><td>Ion <strong>OH⁻</strong> daripada ammonia <strong>meneutralkan asid laktik</strong> hasil bakteria → cas negatif membran protein dikekalkan → zarah getah saling menolak.</td></tr>
                <tr><td><strong>C (Kawalan)</strong></td><td>Menggumpal selepas 24 jam</td><td>Bakteria dari udara bertindak ke atas protein lateks menghasilkan <strong>asid laktik (ion H⁺)</strong> secara perlahan.</td></tr>
              </tbody>
            </table>
          </div>
        ` : "";
      } else {
        hudK.textContent = "MODUL 2 • KONSUMER (BAB 5)";
        hudV.textContent = state.soapStep >= 1 ? "Sabun: Kekat | Detergen: Bersih" : "50 cm³ Air Liat (MgSO₄ 1.0 M)";
        lblSoap1.setText("Bikar 1: Sabun", state.soapStep >= 1 ? "KEKAT • Kotoran Kekal" : "Air Liat (MgSO₄ 1.0 M)", state.soapStep >= 1 ? "#f43f5e" : "#f59e0b");
        lblSoap2.setText("Bikar 2: Detergen", state.soapStep >= 1 ? "BUIH • Kain Bersih!" : "Air Liat (MgSO₄ 1.0 M)", "#34d399");
        actionCard.innerHTML = `
          <h4>Modul 2: Sabun vs Detergen dalam Air Liat (SP 13.2.3)</h4>
          <p>Rendam kain berminyak ke dalam 50 cm³ air liat (larutan MgSO₄ 1.0 mol dm⁻³) bersama <strong>Sabun (Bikar 1)</strong> dan <strong>Detergen (Bikar 2)</strong> lalu kacau.</p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
            <button type="button" id="ls3Soap1" class="ls3d-btn ls3d-btn-primary" ${state.soapStep !== 0 ? "disabled" : ""}>🧼 1. Masukkan Kain Berminyak &amp; Kacau dalam Sabun vs Detergen</button>
          </div>
        `;
        actionCard.querySelector("#ls3Soap1").addEventListener("click", () => {
          state.soapStep = 1;
          state.stirTimer = 1.0;
          cloth1.mesh.visible = true;
          cloth2.mesh.visible = true;
          scumGroup.visible = true;
          foamGroup.visible = true;
          setCameraPreset("beakers");
          setFeedback("success", "🧼 <strong>Bikar 1 (Sabun):</strong> Mendakan putih <strong>kekat (scum)</strong> terbentuk, tiada buih &amp; kotoran kekal! <strong>Bikar 2 (Detergen):</strong> Tiada kekat, <strong>banyak buih</strong> &amp; kain bersih sepenuhnya!");
          renderUI();
        });

        summarySlot.innerHTML = state.soapStep >= 1 ? `
          <div class="ls3d-summary">
            <h4 style="margin:0 0 8px 0;color:#6ee7b7;font-size:0.95rem;">✅ Rumusan Sabun vs Detergen dalam Air Liat (SP 13.2.3)</h4>
            <table class="ls3d-table">
              <thead><tr><th>Aspek</th><th>Sabun (Bikar 1)</th><th>Detergen (Bikar 2)</th></tr></thead>
              <tbody>
                <tr><td><strong>Pembentukan Kekat &amp; Buih</strong></td><td>Membentuk <strong>mendakan putih tak larut (kekat)</strong>; tiada buih.</td><td><strong>Tiada kekat</strong> terbentuk (garam Mg²⁺/Ca²⁺ detergen larut); <strong>banyak buih</strong>.</td></tr>
                <tr><td><strong>Kesan Kotoran Minyak</strong></td><td>Kotoran berminyak <strong>kekal</strong> pada kain (kurang berkesan).</td><td>Kotoran berminyak <strong>tanggal sepenuhnya</strong> (sangat berkesan).</td></tr>
              </tbody>
            </table>
            <div class="ls3d-alert warn" style="margin-top:9px;font-family:'JetBrains Mono',monospace;">
              Persamaan Ion Pembentukan Kekat (Scum): <strong>2RCOO⁻(ak) + Mg²⁺(ak) → (RCOO)₂Mg(p)</strong>
            </div>
          </div>
        ` : "";
      }
    }

    function resetMod() {
      state.latexStep = 0; state.coagA = 0; state.coagC = 0;
      state.soapStep = 0; state.soapProg = 0; state.stirTimer = 0;
      bA.setLiquidState(0.70, new THREE.Color(0xf8fafc), 0.78);
      bB.setLiquidState(0.70, new THREE.Color(0xf8fafc), 0.78);
      bC.setLiquidState(0.70, new THREE.Color(0xf8fafc), 0.78);
      clumpA.visible = false; clumpA.scale.setScalar(0.01);
      clumpC.visible = false; clumpC.scale.setScalar(0.01);
      cloth1.mesh.visible = false; cloth1.setStain(1.0); cloth1.mesh.position.set(-1.15, 0.44, 0.12);
      cloth2.mesh.visible = false; cloth2.setStain(1.0); cloth2.mesh.position.set(1.15, 0.44, 0.12);
      scumGroup.visible = false; foamGroup.visible = false;
      setCameraPreset("overview");
      setFeedback("info", state.mod === "latex"
        ? "🌳 <strong>Modul 1 (Lateks):</strong> Tambah asid etanoik ke Bikar A &amp; ammonia ke Bikar B lalu kacau."
        : "🧼 <strong>Modul 2 (Air Liat):</strong> Masukkan kain berminyak ke Bikar 1 (Sabun) &amp; Bikar 2 (Detergen) lalu kacau.");
      renderUI();
    }

    container.querySelector("#ls3ModLatex").addEventListener("click", () => { state.mod = "latex"; resetMod(); });
    container.querySelector("#ls3ModSoap").addEventListener("click", () => { state.mod = "soap"; resetMod(); });
    container.querySelector("#ls3ResetBtn").addEventListener("click", resetMod);

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;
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

      if (state.stirTimer > 0) {
        state.stirTimer = Math.max(0, state.stirTimer - dt * 0.65);
        const sw = Math.sin(elapsed * 12) * 0.11;
        rodA.group.position.x = -1.55 + sw;
        rodB.group.position.x = sw;
        rodS1.group.position.x = -1.15 + sw;
        rodS2.group.position.x = 1.15 + sw;
      }

      if (state.mod === "latex") {
        if (state.latexStep >= 1) {
          state.coagA = Math.min(1, state.coagA + dt * 1.4);
          clumpA.scale.setScalar(Math.max(0.05, state.coagA));
        }
        if (state.latexStep >= 2) {
          state.coagC = Math.min(1, state.coagC + dt * 1.1);
          clumpC.scale.setScalar(Math.max(0.05, state.coagC));
        }
      } else if (state.soapStep >= 1) {
        state.soapProg = Math.min(1, state.soapProg + dt * 0.9);
        cloth1.setStain(0.95); // Kotoran KEKAL dalam sabun!
        cloth2.setStain(Math.max(0, 1 - state.soapProg)); // Kotoran TANGGAL SEPENUHNYA dalam detergen!
        const lift = Math.max(0, (state.soapProg - 0.35) / 0.65);
        const clothY = 0.44 + lift * 1.08;
        cloth1.mesh.position.y = clothY;
        cloth2.mesh.position.y = clothY;
        scumGroup.scale.setScalar(Math.max(0.1, state.soapProg));
        foamGroup.scale.setScalar(Math.max(0.1, state.soapProg));
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520), h = Math.max(300, stageWrap.clientHeight || 460);
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    resetMod();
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

  global.KIMIA_LATEX_SOAP_3D = {
    mountLatexLab3D: (el) => mountLatexSoapLab3D(el, "latex"),
    mountSoapDetergentLab3D: (el) => mountLatexSoapLab3D(el, "soap")
  };
})(window);
