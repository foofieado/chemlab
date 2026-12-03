/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T5 Bab 2 (SP 10.3.1)
   Membandingkan Sifat Kimia Alkana (Heksana, C₆H₁₄) dan Alkena (Heksena, C₆H₁₂)
   3 Ujian KSSM: Kejelagaan Nyalaan, Air Bromin (Br₂/CCl₄) & KMnO₄ Berasid.
   Sifar geometri radas kaca baharu (guna semula ApparatusLibrary).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.15, 2.45, 5.85], target: [0.1, 1.05, 0.05] },
    soot: { pos: [-1.51, 1.85, 3.35], target: [-1.51, 1.05, 0.25] },
    rack: { pos: [1.55, 1.62, 3.15], target: [1.55, 1.05, -0.05] }
  };

  function injectStyles() {
    if (document.getElementById("alk3d-styles")) return;
    const s = document.createElement("style");
    s.id = "alk3d-styles";
    s.textContent = `
      .a3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .a3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .a3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(245,158,11,0.16); border: 1px solid rgba(250,204,21,0.45); color: #fde68a; }
      .a3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .a3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .a3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .a3d-tabs { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      @media (max-width:720px){ .a3d-tabs { grid-template-columns: 1fr; } }
      .a3d-tab { background: rgba(15,23,42,0.8); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 8px 10px; font-size: 0.78rem; font-weight: 800; cursor: pointer; }
      .a3d-tab.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .a3d-tab.done { border-color: rgba(52,211,153,0.6); color: #a7f3d0; }
      .a3d-grid { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .a3d-grid { grid-template-columns: 1fr; } }
      .a3d-stage { position: relative; width: 100%; height: 460px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .a3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .a3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(250,204,21,0.45); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .a3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .a3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .a3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .a3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .a3d-card p { margin: 0; font-size: 0.79rem; color: #cbd5e1; line-height: 1.46; }
      .a3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.8rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .a3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .a3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .a3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .a3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .a3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .a3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .a3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .a3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .a3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .a3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .a3d-table th, .a3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 7px; text-align: left; vertical-align: top; }
      .a3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
      .a3d-summary { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
    `;
    document.head.appendChild(s);
  }

  function makeTagMesh(text, borderHex) {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.beginPath(); ctx.roundRect(4, 4, 248, 56, 10); ctx.fill();
    ctx.strokeStyle = borderHex; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = "#f8fafc"; ctx.font = "800 24px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 34);
    const tex = new THREE.CanvasTexture(c);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex["colorSpace"] = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;
    return new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.24), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  }

  function createSootPaper(side = "right") {
    const dir = side === "left" ? -1 : 1;
    const group = new THREE.Group();

    const c = document.createElement("canvas");
    c.width = 256; c.height = 256;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex["colorSpace"] = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;

    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.40, 28),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide })
    );
    disc.rotation.x = Math.PI / 2 - 0.38; // Condong sedikit supaya jelas kelihatan dari kamera
    group.add(disc);

    // Penyepit logam (forceps) memegang tepi luar kertas turas
    const tongsMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.26, metalness: 0.86 });
    const tongs1 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.58, 10), tongsMat);
    tongs1.rotation.z = Math.PI / 2;
    tongs1.position.set(dir * 0.62, 0.012, 0.012);
    group.add(tongs1);
    const tongs2 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.58, 10), tongsMat);
    tongs2.rotation.z = Math.PI / 2;
    tongs2.position.set(dir * 0.62, -0.012, -0.012);
    group.add(tongs2);

    // Tangan bersarung tangan makmal mencubit tepat pada hujung pemegang penyepit logam
    const hand = APP.createLabHand({ side: dir > 0 ? "right" : "left", pose: "pinch", scale: 0.62 });
    hand.group.position.set(dir * 0.82, 0.0, 0.0);
    hand.group.rotation.set(0.14, dir > 0 ? 0.14 : -0.14, dir > 0 ? -0.08 : 0.08);
    group.add(hand.group);

    let lastLevel = -1;
    function setSoot(level01, heavy) {
      const q = Math.round(level01 * 25);
      if (q === lastLevel) return;
      lastLevel = q;
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(128, 128, 122, 0, Math.PI * 2); ctx.stroke();
      if (level01 > 0.02) {
        const rad = heavy ? 35 + level01 * 72 : 20 + level01 * 38;
        const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, rad);
        const maxAlpha = heavy ? Math.min(0.96, level01 * 1.05) : Math.min(0.32, level01 * 0.35);
        grad.addColorStop(0, `rgba(10, 10, 12, ${maxAlpha})`);
        grad.addColorStop(0.65, `rgba(24, 24, 27, ${maxAlpha * 0.72})`);
        grad.addColorStop(1, "rgba(24, 24, 27, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(128, 128, rad, 0, Math.PI * 2); ctx.fill();
      }
      tex.needsUpdate = true;
    }
    setSoot(0, false);
    return { mesh: group, setSoot };
  }

  function mountAlkaneAlkeneLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="a3d-shell"><div class="a3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      activeTest: 1, // 1=Kejelagaan, 2=Air Bromin, 3=KMnO4
      // Ujian 1
      t1Poured: false,
      t1Lit: false,
      t1BurnProg: 0,
      t1Done: false,
      // Ujian 2 (Br2)
      t2Dropped: false,
      t2Shaken: false,
      t2Done: false,
      // Ujian 3 (KMnO4)
      t3Dropped: false,
      t3Shaken: false,
      t3Done: false,
      pourAnim: 0,
      shakeAnim: 0,
      dropAnim: 0,
      tubeAColor: new THREE.Color(0xe0f2fe),
      tubeBColor: new THREE.Color(0xe0f2fe),
      tubeAOp: 0.38,
      tubeBOp: 0.38
    };

    container.innerHTML = `
      <div class="a3d-shell">
        <div class="a3d-head">
          <div>
            <span class="a3d-pill">Eksperimen Wajib T5 Bab 2 • 3D (SP 10.3.1) <em class="bi-en-inline">Compulsory Experiment F5 Ch. 2</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Perbandingan Sifat Kimia Alkana (Heksana, C₆H₁₄) vs Alkena (Heksena, C₆H₁₂)<span class="bi-en">Comparison of Chemical Properties of Alkane (Hexane, C₆H₁₄) vs Alkene (Hexene, C₆H₁₂)</span></h3>
          </div>
          <div class="a3d-cam-bar">
            <button type="button" class="a3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="a3d-cam-btn" data-cam="soot">🔥 Zum Ujian Kejelagaan <em class="bi-en-inline">Zoom Soot Test</em></button>
            <button type="button" class="a3d-cam-btn" data-cam="rack">🧪 Zum Rak Tabung Uji <em class="bi-en-inline">Zoom Test Tube Rack</em></button>
          </div>
        </div>

        <div class="a3d-tabs">
          <button type="button" id="a3Tab1" class="a3d-tab active">🔥 Ujian 1: Kejelagaan Nyalaan <em class="bi-en-inline">Test 1: Sootiness of Flame</em></button>
          <button type="button" id="a3Tab2" class="a3d-tab">🧪 Ujian 2: Larutan Br₂ (1,1,1-trikloroetana) <em class="bi-en-inline">Test 2: Br₂ Solution</em></button>
          <button type="button" id="a3Tab3" class="a3d-tab">🟣 Ujian 3: KMnO₄ Berasid <em class="bi-en-inline">Test 3: Acidified KMnO₄</em></button>
        </div>

        <div class="a3d-grid">
          <div class="a3d-stage" id="a3StageWrap">
            <div class="a3d-hud">
              <div style="font-size:0.63rem;color:#fde68a;font-weight:800;">STATUS UJIAN / TEST STATUS</div>
              <div id="a3HudVal" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">0 / 3 Ujian / Tests</div>
            </div>
            <div class="a3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Bandingkan Heksana (Kiri) vs Heksena (Kanan) <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Compare Hexane (Left) vs Hexene (Right)</em></div>
          </div>

          <div class="a3d-panel">
            <div id="a3FeedbackSlot"></div>
            <div class="a3d-card" id="a3ActionCard"></div>
            <div class="a3d-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <h4 style="margin:0;font-size:0.84rem;color:#7dd3fc;">REKOD PEMERHATIAN LANGSUNG <em class="bi-en-inline">Live Observation Log</em></h4>
                <button type="button" id="a3ResetBtn" class="a3d-btn a3d-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
              </div>
              <table class="a3d-table">
                <thead><tr><th>Ujian<span class="bi-en">Test</span></th><th>Heksana (C₆H₁₄)<span class="bi-en">Hexane</span></th><th>Heksena (C₆H₁₂)<span class="bi-en">Hexene</span></th></tr></thead>
                <tbody id="a3MiniBody"></tbody>
              </table>
            </div>
          </div>
        </div>
        <div id="a3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#a3StageWrap");
    const hudVal = container.querySelector("#a3HudVal");
    const feedbackSlot = container.querySelector("#a3FeedbackSlot");
    const actionCard = container.querySelector("#a3ActionCard");
    const miniBody = container.querySelector("#a3MiniBody");
    const summarySlot = container.querySelector("#a3SummarySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.028);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 460);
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

    // ZON KIRI (Ujian 1: 2 Piring Penyejat daripada ApparatusLibrary + Nyalaan + Jelaga + Kertas Turas + Kayu Uji)
    const dishA = APP.createEvaporatingDish();
    dishA.group.position.set(-2.30, 0.02, 0.25);
    dishA.setLiquidLevel(0);
    scene.add(dishA.group);
    const lblDishA = APP.createLabelSign("A: Heksana/Hexane (C₆H₁₄)", "2 cm³ • Alkana/Alkane", {
      width: 1.24,
      height: 0.36,
      borderColor: "#38bdf8"
    });
    lblDishA.mesh.position.set(-2.30, 0.18, 0.96);
    lblDishA.mesh.rotation.x = -0.42;
    scene.add(lblDishA.mesh);

    const dishB = APP.createEvaporatingDish();
    dishB.group.position.set(-0.72, 0.02, 0.25);
    dishB.setLiquidLevel(0);
    scene.add(dishB.group);
    const lblDishB = APP.createLabelSign("B: Heksena/Hexene (C₆H₁₂)", "2 cm³ • Alkena/Alkene", {
      width: 1.24,
      height: 0.36,
      borderColor: "#f59e0b"
    });
    lblDishB.mesh.position.set(-0.72, 0.18, 0.96);
    lblDishB.mesh.rotation.x = -0.42;
    scene.add(lblDishB.mesh);

    const lblSootHeader = APP.createLabelSign("Kertas Turas / Soot Filter Paper", "Bandingkan / Compare (A vs B)", {
      width: 1.78,
      height: 0.38,
      borderColor: "#fde047"
    });
    lblSootHeader.mesh.position.set(-1.51, 2.04, 0.25);
    lblSootHeader.mesh.visible = false;
    scene.add(lblSootHeader.mesh);

    function createFlameCone(scaleY, colorHex) {
      const g = new THREE.Group();
      const outG = new THREE.ConeGeometry(0.18, 0.65 * scaleY, 20);
      outG.translate(0, 0.32 * scaleY, 0);
      const outM = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false });
      g.add(new THREE.Mesh(outG, outM));
      const inG = new THREE.ConeGeometry(0.09, 0.36 * scaleY, 16);
      inG.translate(0, 0.18 * scaleY, 0);
      g.add(new THREE.Mesh(inG, new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })));
      g.visible = false;
      return g;
    }
    const flameA = createFlameCone(0.85, 0xf59e0b);
    flameA.position.set(-2.30, 0.28, 0.25);
    scene.add(flameA);
    const flameB = createFlameCone(1.18, 0xea580c);
    flameB.position.set(-0.72, 0.28, 0.25);
    scene.add(flameB);

    // Zarah asap/jelaga hitam (kurang pada A, tebal pada B)
    const sootParticles = [];
    const sGeo = new THREE.SphereGeometry(0.055, 8, 8);
    const sMatA = new THREE.MeshBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.28 });
    const sMatB = new THREE.MeshBasicMaterial({ color: 0x09090b, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 18; i++) {
      const isB = i >= 5;
      const m = new THREE.Mesh(sGeo, isB ? sMatB : sMatA);
      m.visible = false;
      m.userData = { isB, baseX: isB ? -0.72 : -2.30, phase: (i * 0.17) % 1, speed: 0.55 + (i % 4) * 0.12, rad: (i % 3) * 0.06 };
      scene.add(m);
      sootParticles.push(m);
    }

    // Kertas turas pengumpul jelaga di atas setiap nyalaan (dipegang oleh penyepit + tangan kiri & kanan)
    const paperA = createSootPaper("left");
    paperA.mesh.position.set(-2.30, 2.08, 0.25);
    paperA.mesh.visible = false;
    scene.add(paperA.mesh);

    const paperB = createSootPaper("right");
    paperB.mesh.position.set(-0.72, 2.08, 0.25);
    paperB.mesh.visible = false;
    scene.add(paperB.mesh);

    // Silinder penyukat kecil untuk animasi menuang 2.0 cm³ ke Piring A & B (dipegang tangan 3D)
    const pourCyl = APP.createMeasuringCylinder(10, "C₆H₁₄ / C₆H₁₂", "2.0 cm³", 0xe0f2fe);
    pourCyl.group.scale.setScalar(0.58);
    pourCyl.setFillFraction(0.55);
    pourCyl.group.position.set(-1.51, 1.35, 0.25);
    pourCyl.group.visible = false;
    scene.add(pourCyl.group);

    // Kayu uji menyala daripada ApparatusLibrary (muncul hanya semasa menyalakan piring A & B!)
    const splint = APP.createWoodenSplint();
    const SPLINT_ENTRY = new THREE.Vector3(-0.05, 1.15, 0.65);
    const SPLINT_DISH_A = new THREE.Vector3(-2.22, 0.46, 0.26);
    const SPLINT_DISH_B = new THREE.Vector3(-0.64, 0.46, 0.26);
    splint.group.position.copy(SPLINT_ENTRY);
    splint.group.rotation.set(0.08, -0.22, 0.16);
    splint.setMode("burning");
    splint.group.visible = false;
    scene.add(splint.group);

    // ZON KANAN (Ujian 2 & 3: Rak 2 Tabung Uji + Penitis Reagen)
    const rackGroup = new THREE.Group();
    rackGroup.position.set(1.55, 0, -0.05);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x785032, roughness: 0.65 });
    const rBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.10, 0.78), woodMat);
    rBase.position.y = 0.05;
    rackGroup.add(rBase);
    [-0.92, 0.92].forEach((px) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.05, 0.48), woodMat);
      p.position.set(px, 0.57, 0);
      rackGroup.add(p);
    });
    const rTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.09, 0.52), woodMat);
    rTop.position.set(0, 1.10, 0);
    rackGroup.add(rTop);
    const lblTA = APP.createLabelSign("A: Heksana/Hexane", "2 cm³ (C₆H₁₄)", {
      width: 0.82,
      height: 0.30,
      borderColor: "#38bdf8"
    });
    lblTA.mesh.position.set(-0.46, 0.18, 0.54);
    lblTA.mesh.rotation.x = -0.35;
    rackGroup.add(lblTA.mesh);
    const lblTB = APP.createLabelSign("B: Heksena/Hexene", "2 cm³ (C₆H₁₂)", {
      width: 0.82,
      height: 0.30,
      borderColor: "#f59e0b"
    });
    lblTB.mesh.position.set(0.46, 0.18, 0.54);
    lblTB.mesh.rotation.x = -0.35;
    rackGroup.add(lblTB.mesh);
    scene.add(rackGroup);

    function makeUprightTube(xOff) {
      const pivot = new THREE.Group();
      pivot.position.set(1.55 + xOff, 0.12, -0.05);
      const shell = APP.createInvertedTestTube();
      shell.group.rotation.z = Math.PI;
      shell.group.scale.set(1.22, 1.22, 1.22);
      shell.group.position.set(0, 2.02, 0);
      shell.group.traverse((c) => {
        if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false;
      });
      pivot.add(shell.group);
      const liqMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.12, transparent: true, opacity: 0.38, ior: 1.33, depthWrite: false });
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.146, 0.92, 24), liqMat);
      liq.position.y = 0.56;
      liq.renderOrder = 3;
      pivot.add(liq);
      scene.add(pivot);
      return { pivot, liqMat };
    }
    const tubeA = makeUprightTube(-0.46);
    const tubeB = makeUprightTube(0.46);

    const dropper = APP.createDropperBottle();
    dropper.group.position.set(2.95, 0.0, 0.42);
    scene.add(dropper.group);
    const fallingDrop = APP.createDropletMesh(0xb45309, 0.036);
    scene.add(fallingDrop);

    const lblDropper = APP.createLabelSign("Reagen / Reagent", "Br₂ (1,1,1-trikloroetana)", {
      width: 1.35,
      height: 0.36,
      borderColor: "#f59e0b"
    });
    lblDropper.mesh.position.set(2.95, 0.18, 1.04);
    lblDropper.mesh.rotation.x = -0.42;
    scene.add(lblDropper.mesh);

    // Tangan Makmal Bersarung Tangan Biru 3D (AutoLabHand)
    // Nota: Kayu uji menyala & penyepit kertas turas sudah mempunyai tangan bersarung tangan terbina dalam.
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.74, side: "right" });
    autoHand.register(pourCyl.group, {
      offset: [0.10, 0.92, 0.04],
      rot: [0.10, 0.12, -0.10],
      pose: "grip",
      scale: 0.84,
      priority: 3,
      activeFn: () => state.pourAnim > 0
    });
    autoHand.register(dropper.dropperGroup, {
      offset: [0.02, 0.56, 0.02],
      rot: [0.10, 0.14, -0.08],
      pose: "pinch",
      scale: 0.84,
      priority: 3,
      activeFn: () => state.dropAnim > 0
    });
    autoHand.register(tubeB.pivot, {
      offset: [0.10, 1.45, 0.04],
      rot: [0.08, 0.12, -0.05],
      pose: "grip",
      scale: 0.84,
      priority: 3,
      activeFn: () => state.shakeAnim > 0
    });

    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".a3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".a3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="a3d-alert ${type}">${html}</div>` : "";
    }

    function renderUI() {
      const doneCount = (state.t1Done ? 1 : 0) + (state.t2Done ? 1 : 0) + (state.t3Done ? 1 : 0);
      hudVal.textContent = `${doneCount} / 3 Ujian / Tests`;
      [1, 2, 3].forEach((n) => {
        const el = container.querySelector(`#a3Tab${n}`);
        el.classList.toggle("active", state.activeTest === n);
        el.classList.toggle("done", (n === 1 && state.t1Done) || (n === 2 && state.t2Done) || (n === 3 && state.t3Done));
      });

      miniBody.innerHTML = `
        <tr><td>1. Kejelagaan<span class="bi-en">Sootiness</span></td><td>${state.t1Done ? `Nyalaan kuning, kurang jelaga<span class="bi-en">Yellow flame, less soot</span>` : "—"}</td><td style="color:${state.t1Done ? "#fde047" : "#94a3b8"};">${state.t1Done ? `Nyalaan sangat kuning &amp; lebih berjelaga<span class="bi-en">Very yellow &amp; sootier flame</span>` : "—"}</td></tr>
        <tr><td>2. Larutan Br₂<span class="bi-en">Br₂ Solution</span></td><td>${state.t2Done ? `Perang kemerahan kekal<span class="bi-en">Reddish-brown remains</span>` : "—"}</td><td style="color:${state.t2Done ? "#6ee7b7" : "#94a3b8"};">${state.t2Done ? `Dinyahwarnakan serta-merta (tidak berwarna)<span class="bi-en">Decolourised immediately (colourless)</span>` : "—"}</td></tr>
        <tr><td>3. KMnO₄ Berasid<span class="bi-en">Acidified KMnO₄</span></td><td>${state.t3Done ? `Warna ungu kekal<span class="bi-en">Purple colour remains</span>` : "—"}</td><td style="color:${state.t3Done ? "#6ee7b7" : "#94a3b8"};">${state.t3Done ? `Warna ungu dinyahwarnakan serta-merta<span class="bi-en">Purple colour decolourised immediately</span>` : "—"}</td></tr>
      `;

      lblDropper.setText(
        "Reagen / Reagent",
        state.activeTest === 3 ? "KMnO₄ Berasid / Acidified" : "Br₂ (1,1,1-trikloroetana)",
        state.activeTest === 3 ? "#c084fc" : "#f59e0b"
      );

      if (state.activeTest === 1) {
        actionCard.innerHTML = `
          <h4>Ujian 1: Kejelagaan Nyalaan (Pembakaran dalam Udara)<span class="bi-en">Test 1: Sootiness of Flame (Combustion in Air)</span></h4>
          <p>Tuang 2.0 cm³ <strong>heksana</strong> (Piring A) dan 2.0 cm³ <strong>heksena</strong> (Piring B), nyalakan dengan kayu uji menyala serta pegang kertas turas di atas nyalaan untuk mengumpul jelaga.<span class="bi-en">Pour 2.0 cm³ of hexane (Dish A) and 2.0 cm³ of hexene (Dish B), ignite with a burning wooden splinter and hold filter paper above the flames to collect soot.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            <button type="button" id="a3Pour1Btn" class="a3d-btn a3d-btn-primary" ${state.t1Poured ? "disabled" : ""}><span>💧 1A. Tuang 2.0 cm³ Heksana &amp; Heksena ke Piring A &amp; B <em class="bi-en-inline">Pour 2.0 cm³ Hexane &amp; Hexene into Dishes A &amp; B</em></span></button>
            <button type="button" id="a3Ignite1Btn" class="a3d-btn a3d-btn-amber" ${!state.t1Poured || state.t1Lit ? "disabled" : ""}><span>🔥 1B. Nyalakan dengan Kayu Uji &amp; Pegang Kertas Turas <em class="bi-en-inline">Ignite with Splinter &amp; Hold Filter Paper</em></span></button>
          </div>
        `;
        actionCard.querySelector("#a3Pour1Btn").addEventListener("click", () => {
          state.t1Poured = true;
          state.pourAnim = 0.001;
          pourCyl.group.visible = true;
          setCameraPreset("soot");
          setFeedback("info", `💧 Menuang 2.0 cm³ heksana dan heksena ke dalam Piring Penyejat A dan B...<span class="bi-en">Pouring 2.0 cm³ of hexane and hexene into Evaporating Dishes A and B...</span>`);
          renderUI();
        });
        actionCard.querySelector("#a3Ignite1Btn").addEventListener("click", () => {
          state.t1Lit = true;
          state.t1BurnProg = 0;
          splint.group.position.copy(SPLINT_ENTRY);
          splint.group.visible = true;
          setCameraPreset("soot");
          setFeedback("warn", `🔥 <strong>Menyalakan heksana &amp; heksena dengan kayu uji menyala</strong>, lalu memegang kertas turas di atas kedua-dua nyalaan untuk membandingkan kejelagaan!<span class="bi-en">Igniting hexane &amp; hexene with a burning wooden splinter, then holding filter paper above both flames to compare sootiness!</span>`);
          renderUI();
        });
      } else if (state.activeTest === 2) {
        actionCard.innerHTML = `
          <h4>Ujian 2: Tindak Balas dengan Larutan Bromin (Br₂ dlm 1,1,1-trikloroetana)<span class="bi-en">Test 2: Reaction with Bromine Solution (Br₂ in 1,1,1-trichloroethane)</span></h4>
          <p>Tambahkan 2–3 titis larutan bromin dalam 1,1,1-trikloroetana (perang kemerahan) ke dalam 2 cm³ heksana (Tabung A) dan 2 cm³ heksena (Tabung B), kemudian goncangkan.<span class="bi-en">Add 2–3 drops of bromine solution in 1,1,1-trichloroethane (reddish-brown) into 2 cm³ of hexane (Tube A) and 2 cm³ of hexene (Tube B), then shake.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            <button type="button" id="a3DropBrBtn" class="a3d-btn a3d-btn-amber" ${state.t2Dropped ? "disabled" : ""}><span>💧 2A. Titis Larutan Br₂ (2–3 Titis) ke Tabung Uji A &amp; B <em class="bi-en-inline">Add 2–3 Drops of Br₂ Solution to Tubes A &amp; B</em></span></button>
            <button type="button" id="a3ShakeBrBtn" class="a3d-btn a3d-btn-primary" ${!state.t2Dropped || state.t2Shaken ? "disabled" : ""}><span>🤝 2B. Goncang Kedua-dua Tabung Uji <em class="bi-en-inline">Shake Both Test Tubes</em></span></button>
          </div>
        `;
        actionCard.querySelector("#a3DropBrBtn").addEventListener("click", () => {
          state.t2Dropped = true;
          state.dropAnim = 0.01;
          fallingDrop.material.color.setHex(0xb45309);
          autoHand.pulse(dropper.dropperGroup, 1.3);
          state.tubeAColor.setHex(0xb45309); state.tubeAOp = 0.78;
          state.tubeBColor.setHex(0xb45309); state.tubeBOp = 0.78;
          setCameraPreset("rack");
          setFeedback("info", `💧 Larutan bromin perang kemerahan ditambah ke kedua-dua tabung uji. Klik <strong>Goncang</strong> untuk melihat tindak balas.<span class="bi-en">Reddish-brown bromine solution added to both test tubes. Click Shake to observe the reaction.</span>`);
          renderUI();
        });
        actionCard.querySelector("#a3ShakeBrBtn").addEventListener("click", () => {
          state.t2Shaken = true;
          state.t2Done = true;
          state.shakeAnim = 0.01;
          autoHand.pulse(tubeB.pivot, 1.1);
          setCameraPreset("rack");
          state.tubeAColor.setHex(0xb45309); state.tubeAOp = 0.78; // Heksana: kekal perang
          state.tubeBColor.setHex(0xe0f2fe); state.tubeBOp = 0.36; // Heksena: dinyahwarnakan!
          setFeedback("success", `✅ <strong>Heksena menyahwarnakan larutan bromin serta-merta</strong> (tindak balas penambahan pada C=C: C₆H₁₂ + Br₂ → C₆H₁₂Br₂); <strong>Heksana kekal perang kemerahan</strong>!<span class="bi-en">Hexene decolourises bromine solution immediately (addition reaction at C=C: C₆H₁₂ + Br₂ → C₆H₁₂Br₂); Hexane remains reddish-brown!</span>`);
          renderUI();
        });
      } else {
        actionCard.innerHTML = `
          <h4>Ujian 3: Tindak Balas dengan Larutan KMnO₄ Berasid<span class="bi-en">Test 3: Reaction with Acidified KMnO₄ Solution</span></h4>
          <p>Tambahkan 2–3 titis larutan kalium manganat(VII) berasid (ungu) ke dalam 2 cm³ heksana (Tabung A) dan 2 cm³ heksena (Tabung B), kemudian goncangkan.<span class="bi-en">Add 2–3 drops of acidified potassium manganate(VII) solution (purple) into 2 cm³ of hexane (Tube A) and 2 cm³ of hexene (Tube B), then shake.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            <button type="button" id="a3DropKmBtn" class="a3d-btn a3d-btn-blue" ${state.t3Dropped ? "disabled" : ""}><span>💧 3A. Titis KMnO₄ Berasid (2–3 Titis) ke Tabung Uji A &amp; B <em class="bi-en-inline">Add 2–3 Drops of Acidified KMnO₄ to Tubes A &amp; B</em></span></button>
            <button type="button" id="a3ShakeKmBtn" class="a3d-btn a3d-btn-primary" ${!state.t3Dropped || state.t3Shaken ? "disabled" : ""}><span>🤝 3B. Goncang Kedua-dua Tabung Uji <em class="bi-en-inline">Shake Both Test Tubes</em></span></button>
          </div>
        `;
        actionCard.querySelector("#a3DropKmBtn").addEventListener("click", () => {
          state.t3Dropped = true;
          state.dropAnim = 0.01;
          fallingDrop.material.color.setHex(0x7e22ce);
          autoHand.pulse(dropper.dropperGroup, 1.3);
          state.tubeAColor.setHex(0x7e22ce); state.tubeAOp = 0.84;
          state.tubeBColor.setHex(0x7e22ce); state.tubeBOp = 0.84;
          setCameraPreset("rack");
          setFeedback("info", `💧 Larutan KMnO₄ berasid ungu ditambah. Klik <strong>Goncang</strong> untuk melihat hasil tindak balas pengoksidaan.<span class="bi-en">Purple acidified KMnO₄ solution added. Click Shake to observe the oxidation reaction.</span>`);
          renderUI();
        });
        actionCard.querySelector("#a3ShakeKmBtn").addEventListener("click", () => {
          state.t3Shaken = true;
          state.t3Done = true;
          state.shakeAnim = 0.01;
          autoHand.pulse(tubeB.pivot, 1.1);
          setCameraPreset("rack");
          state.tubeAColor.setHex(0x7e22ce); state.tubeAOp = 0.84; // Heksana: ungu kekal
          state.tubeBColor.setHex(0xe0f2fe); state.tubeBOp = 0.36; // Heksena: ungu dinyahwarnakan!
          setFeedback("success", `✅ <strong>Heksena menyahwarnakan larutan KMnO₄ berasid serta-merta</strong> (membentuk diol C₆H₁₂(OH)₂); <strong>Heksana kekal ungu</strong>!<span class="bi-en">Hexene decolourises acidified KMnO₄ solution immediately (forming diol C₆H₁₂(OH)₂); Hexane remains purple!</span>`);
          renderUI();
        });
      }

      if (state.t1Done && state.t2Done && state.t3Done) {
        summarySlot.innerHTML = `
          <div class="a3d-summary">
            <h4 style="margin:0 0 8px 0;color:#6ee7b7;font-size:0.96rem;">✅ Rumusan Pasca-Makmal: Alkana (Heksana) vs Alkena (Heksena)<span class="bi-en">Post-Lab Summary: Alkane (Hexane) vs Alkene (Hexene)</span></h4>
            <table class="a3d-table">
              <thead><tr><th>Ujian<span class="bi-en">Test</span></th><th>Heksana, C₆H₁₄ (Alkana Tepu)<span class="bi-en">Hexane, C₆H₁₄ (Saturated Alkane)</span></th><th>Heksena, C₆H₁₂ (Alkena Tak Tepu)<span class="bi-en">Hexene, C₆H₁₂ (Unsaturated Alkene)</span></th><th>Persamaan Kimia &amp; Pengiraan<span class="bi-en">Chemical Equation &amp; Calculation</span></th></tr></thead>
              <tbody>
                <tr><td><strong>Kejelagaan Nyalaan</strong><span class="bi-en">Sootiness of Flame</span></td><td>Nyalaan kuning, <strong>kurang jelaga</strong> (% C lebih rendah).<span class="bi-en">Yellow flame, less soot (lower % of C).</span></td><td>Nyalaan sangat kuning &amp; <strong>lebih berjelaga</strong> (% C lebih tinggi).<span class="bi-en">Very yellow &amp; sootier flame (higher % of C).</span></td><td style="font-family:'JetBrains Mono',monospace;">%C(C₆H₁₄) = 72/86 × 100% = <strong>83.7%</strong><br/>%C(C₆H₁₂) = 72/84 × 100% = <strong>85.7%</strong></td></tr>
                <tr><td><strong>Air Bromin (Br₂)</strong><span class="bi-en">Bromine Solution (Br₂)</span></td><td>Warna perang kemerahan kekal (tiada C=C).<span class="bi-en">Reddish-brown colour remains (no C=C bond).</span></td><td>Warna perang kemerahan <strong>dinyahwarnakan</strong>.<span class="bi-en">Reddish-brown colour is decolourised.</span></td><td style="font-family:'JetBrains Mono',monospace;">C₆H₁₂ + Br₂ → C₆H₁₂Br₂ (Penambahan / Addition)</td></tr>
                <tr><td><strong>KMnO₄ Berasid</strong><span class="bi-en">Acidified KMnO₄</span></td><td>Warna ungu kekal (tiada tindak balas).<span class="bi-en">Purple colour remains (no reaction).</span></td><td>Warna ungu <strong>dinyahwarnakan</strong> menjadi tidak berwarna.<span class="bi-en">Purple colour decolourised to colourless.</span></td><td style="font-family:'JetBrains Mono',monospace;">C₆H₁₂ + H₂O + [O] → C₆H₁₂(OH)₂ (Pengoksidaan / Oxidation)</td></tr>
              </tbody>
            </table>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    function switchTab(n) {
      state.activeTest = n;
      if (n === 1) setCameraPreset("soot");
      else {
        setCameraPreset("rack");
        if (n === 2 && !state.t2Dropped) { state.tubeAColor.setHex(0xe0f2fe); state.tubeBColor.setHex(0xe0f2fe); state.tubeAOp = 0.38; state.tubeBOp = 0.38; }
        if (n === 3 && !state.t3Dropped) { state.tubeAColor.setHex(0xe0f2fe); state.tubeBColor.setHex(0xe0f2fe); state.tubeAOp = 0.38; state.tubeBOp = 0.38; }
      }
      renderUI();
    }

    container.querySelector("#a3Tab1").addEventListener("click", () => switchTab(1));
    container.querySelector("#a3Tab2").addEventListener("click", () => switchTab(2));
    container.querySelector("#a3Tab3").addEventListener("click", () => switchTab(3));
    container.querySelector("#a3ResetBtn").addEventListener("click", () => {
      state.t1Poured = false; state.t1Lit = false; state.t1BurnProg = 0; state.t1Done = false;
      state.t2Dropped = false; state.t2Shaken = false; state.t2Done = false;
      state.t3Dropped = false; state.t3Shaken = false; state.t3Done = false;
      dishA.setLiquidLevel(0); dishB.setLiquidLevel(0);
      flameA.visible = false; flameB.visible = false;
      paperA.mesh.visible = false; paperB.mesh.visible = false;
      paperA.mesh.position.set(-2.30, 2.08, 0.25);
      paperB.mesh.position.set(-0.72, 2.08, 0.25);
      lblSootHeader.mesh.visible = false;
      paperA.setSoot(0, false); paperB.setSoot(0, true);
      splint.group.position.copy(SPLINT_ENTRY);
      splint.group.visible = false;
      state.pourAnim = 0;
      pourCyl.group.visible = false;
      pourCyl.group.rotation.set(0, 0, 0);
      state.dropAnim = 0;
      dropper.dropperGroup.position.set(0, 1.08, 0);
      fallingDrop.visible = false;
      state.tubeAColor.setHex(0xe0f2fe); state.tubeBColor.setHex(0xe0f2fe); state.tubeAOp = 0.38; state.tubeBOp = 0.38;
      setCameraPreset("overview");
      setFeedback("info", `🔬 Mulakan dengan <strong>Ujian 1 (Kejelagaan)</strong>, diikuti Ujian 2 (Br₂) dan Ujian 3 (KMnO₄).<span class="bi-en">Start with Test 1 (Sootiness), followed by Test 2 (Br₂) and Test 3 (KMnO₄).</span>`);
      renderUI();
    });

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;
    const DROP_HOME = new THREE.Vector3(0, 1.08, 0);
    const DROP_OVER_A = new THREE.Vector3(1.09 - 2.95, 2.58, -0.05 - 0.42);
    const DROP_OVER_B = new THREE.Vector3(2.01 - 2.95, 2.58, -0.05 - 0.42);
    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.25, (now - lastTs) / 1000);
      lastTs = now; elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      // Animasi menuang 2.0 cm³ ke Piring A lalu Piring B dengan silinder penyukat dipegang tangan 3D
      if (state.pourAnim > 0) {
        state.pourAnim = Math.min(1, state.pourAnim + dt * 0.68);
        const tp = state.pourAnim;
        pourCyl.group.visible = true;
        if (tp < 0.45) {
          const k = tp / 0.45;
          pourCyl.group.position.set(-1.68, 0.78, 0.25);
          pourCyl.group.rotation.z = Math.sin(k * Math.PI) * 0.85;
          dishA.setLiquidLevel(Math.min(0.62, k * 0.62));
        } else if (tp < 0.55) {
          const k = (tp - 0.45) / 0.10;
          pourCyl.group.position.set(-1.68 + k * 1.58, 0.92, 0.25);
          pourCyl.group.rotation.z = 0;
        } else {
          const k = (tp - 0.55) / 0.45;
          pourCyl.group.position.set(-0.10, 0.78, 0.25);
          pourCyl.group.rotation.z = Math.sin(k * Math.PI) * 0.85;
          dishB.setLiquidLevel(Math.min(0.62, k * 0.62));
        }
        if (state.pourAnim >= 1) {
          state.pourAnim = 0;
          dishA.setLiquidLevel(0.62);
          dishB.setLiquidLevel(0.62);
          pourCyl.group.visible = false;
          pourCyl.group.rotation.z = 0;
        }
      }

      // Urutan realistik Ujian 1:
      // 1) 0.00..0.28: Kayu uji menyala (dipegang tangan) menyentuh Piring A -> Piring B lalu berundur & hilang
      // 2) 0.28..1.00: Kedua-dua kertas turas (dipegang penyepit + tangan kiri & kanan) diturunkan di atas nyalaan untuk mengumpul jelaga!
      if (state.t1Lit) {
        state.t1BurnProg = Math.min(1, state.t1BurnProg + dt * 0.34);
        const bp = state.t1BurnProg;

        if (bp < 0.28) {
          splint.group.visible = state.activeTest === 1;
          if (bp < 0.12) {
            splint.group.position.lerpVectors(SPLINT_ENTRY, SPLINT_DISH_A, bp / 0.12);
          } else if (bp < 0.22) {
            flameA.visible = true;
            splint.group.position.lerpVectors(SPLINT_DISH_A, SPLINT_DISH_B, (bp - 0.12) / 0.10);
          } else {
            flameA.visible = true;
            flameB.visible = true;
            splint.group.position.lerpVectors(SPLINT_DISH_B, SPLINT_ENTRY, (bp - 0.22) / 0.06);
          }
          paperA.mesh.visible = false;
          paperB.mesh.visible = false;
        } else {
          splint.group.visible = false;
          flameA.visible = true;
          flameB.visible = true;
          paperA.mesh.visible = true;
          paperB.mesh.visible = true;
          lblSootHeader.mesh.visible = true;

          const sootK = (bp - 0.28) / 0.72;
          const descK = Math.min(1, sootK / 0.22);
          const easeD = 1 - Math.pow(1 - descK, 3);
          const py = 2.08 + (1.42 - 2.08) * easeD;
          paperA.mesh.position.set(-2.30, py, 0.25);
          paperB.mesh.position.set(-0.72, py, 0.25);

          const collectK = Math.max(0, (sootK - 0.15) / 0.85);
          paperA.setSoot(collectK, false);
          paperB.setSoot(collectK, true);
        }

        if (flameA.visible) flameA.scale.set(1 + Math.sin(elapsed * 22) * 0.08, 1 + Math.cos(elapsed * 28) * 0.12, 1);
        if (flameB.visible) flameB.scale.set(1 + Math.cos(elapsed * 24) * 0.1, 1 + Math.sin(elapsed * 30) * 0.16, 1);
        if (state.t1BurnProg >= 1 && !state.t1Done) {
          state.t1Done = true;
          setFeedback("warn", `🔥 <strong>Heksena membakar dengan nyalaan lebih berjelaga!</strong> Perhatikan jelaga hitam tebal pada kertas turas B berbanding A (peratus karbon heksena 85.7% &gt; heksana 83.7%).<span class="bi-en">Hexene burns with a sootier flame! Observe the thick black soot on filter paper B compared to A (percentage of carbon in hexene 85.7% &gt; hexane 83.7%).</span>`);
          renderUI();
        }
      } else {
        splint.group.visible = false;
      }
      sootParticles.forEach((p) => {
        p.visible = state.t1Lit && (p.userData.isB ? flameB.visible : flameA.visible);
        if (p.visible) {
          const t = (p.userData.phase + elapsed * p.userData.speed) % 1;
          p.position.set(p.userData.baseX + Math.sin(elapsed * 4 + p.userData.phase * 8) * p.userData.rad, 0.55 + t * 0.86, 0.25);
          p.scale.setScalar(0.5 + t * (p.userData.isB ? 1.15 : 0.55));
        }
      });

      // Animasi penitis menitis ke Tabung A (Heksana) lalu Tabung B (Heksena)
      if (state.dropAnim > 0) {
        state.dropAnim = Math.min(1, state.dropAnim + dt * 0.85);
        const t = state.dropAnim;
        if (t < 0.22) {
          dropper.dropperGroup.position.lerpVectors(DROP_HOME, DROP_OVER_A, t / 0.22);
          fallingDrop.visible = false;
        } else if (t < 0.44) {
          dropper.dropperGroup.position.copy(DROP_OVER_A);
          const p = ((t - 0.22) / 0.22 * 2) % 1;
          fallingDrop.visible = true;
          fallingDrop.position.set(1.09, 2.25 - p * 1.25, -0.05);
        } else if (t < 0.60) {
          dropper.dropperGroup.position.lerpVectors(DROP_OVER_A, DROP_OVER_B, (t - 0.44) / 0.16);
          fallingDrop.visible = false;
        } else if (t < 0.82) {
          dropper.dropperGroup.position.copy(DROP_OVER_B);
          const p = ((t - 0.60) / 0.22 * 2) % 1;
          fallingDrop.visible = true;
          fallingDrop.position.set(2.01, 2.25 - p * 1.25, -0.05);
        } else {
          dropper.dropperGroup.position.lerpVectors(DROP_OVER_B, DROP_HOME, (t - 0.82) / 0.18);
          fallingDrop.visible = false;
        }
        if (state.dropAnim >= 1) {
          state.dropAnim = 0;
          dropper.dropperGroup.position.copy(DROP_HOME);
          fallingDrop.visible = false;
        }
      }

      if (state.shakeAnim > 0) {
        state.shakeAnim = Math.min(1, state.shakeAnim + dt * 1.4);
        const s = Math.sin(state.shakeAnim * Math.PI * 8) * 0.18 * (1 - state.shakeAnim);
        tubeA.pivot.rotation.z = s;
        tubeB.pivot.rotation.z = -s;
        if (state.shakeAnim >= 1) { state.shakeAnim = 0; tubeA.pivot.rotation.z = 0; tubeB.pivot.rotation.z = 0; }
      }

      tubeA.liqMat.color.lerp(state.tubeAColor, Math.min(1, dt * 6));
      tubeB.liqMat.color.lerp(state.tubeBColor, Math.min(1, dt * 6));
      tubeA.liqMat.opacity += (state.tubeAOp - tubeA.liqMat.opacity) * Math.min(1, dt * 6);
      tubeB.liqMat.opacity += (state.tubeBOp - tubeB.liqMat.opacity) * Math.min(1, dt * 6);

      autoHand.update(dt);
      splint.updateSplint(elapsed);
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

    setFeedback("info", `🔥 Mulakan <strong>Ujian 1 (Kejelagaan)</strong>: Tuang heksana &amp; heksena ke dalam Piring Penyejat A &amp; B.<span class="bi-en">Start Test 1 (Sootiness): Pour hexane &amp; hexene into Evaporating Dishes A &amp; B.</span>`);
    renderUI();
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

  global.KIMIA_ALKANE_ALKENE_3D = { mountAlkaneAlkeneLab3D };
})(window);
