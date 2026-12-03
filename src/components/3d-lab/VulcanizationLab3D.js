/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T5 Bab 4 (Polimer)
   Pemvulkanan Getah (SP 12.2.3) & Ujian Kekenyalan (SP 12.2.4)
   100% prosedural Three.js menggunakan ApparatusLibrary (sifar aset 3D luaran).
   Dieksport ke window.KIMIA_VULCANIZATION_3D untuk keserasian file:// & Netlify.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CM_SCALE = 0.28;
  const TOP_HANG_Y = 3.68;

  const LEN_L0 = 5.0;
  const LEN_UNVULC_L1 = 8.5;
  const LEN_VULC_L1 = 6.2;
  const LEN_UNVULC_L2 = 5.8;
  const LEN_VULC_L2 = 5.0;

  const CAM_PRESETS = {
    overview: { pos: [0.45, 2.85, 6.25], target: [0.35, 1.85, 0.0] },
    ruler: { pos: [0.0, 2.28, 4.45], target: [0.0, 2.18, 0.0] },
    beaker: { pos: [1.85, 1.85, 3.35], target: [1.75, 1.18, 0.20] }
  };

  function injectStyles() {
    if (document.getElementById("vulc3d-styles")) return;
    const style = document.createElement("style");
    style.id = "vulc3d-styles";
    style.textContent = `
      .v3d-shell {
        background: linear-gradient(160deg, #0b1324 0%, #111c33 55%, #0f172a 100%);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 18px;
        padding: 16px;
        color: #e2e8f0;
        box-shadow: 0 18px 42px rgba(2, 6, 23, 0.45);
      }
      .v3d-header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        margin-bottom: 12px;
      }
      .v3d-badge-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
      .v3d-pill {
        font-size: 0.72rem; font-weight: 800; letter-spacing: 0.04em;
        text-transform: uppercase; padding: 4px 10px; border-radius: 999px;
        background: rgba(245, 158, 11, 0.16); border: 1px solid rgba(245, 158, 11, 0.48); color: #fde68a;
      }
      .v3d-part-pill {
        font-size: 0.75rem; font-weight: 800; padding: 4px 11px; border-radius: 999px;
        background: rgba(56, 189, 248, 0.18); border: 1px solid rgba(56, 189, 248, 0.48); color: #bae6fd;
      }
      .v3d-step-pill {
        font-size: 0.76rem; font-weight: 800; padding: 4px 11px; border-radius: 999px;
        background: rgba(34, 197, 94, 0.16); border: 1px solid rgba(34, 197, 94, 0.45); color: #bbf7d0;
      }
      .v3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .v3d-cam-btn {
        background: rgba(30, 41, 59, 0.9); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 9px; padding: 6px 11px; font-size: 0.76rem; font-weight: 700; cursor: pointer;
        transition: all 0.18s ease;
      }
      .v3d-cam-btn:hover { background: rgba(51, 65, 85, 0.95); color: #fff; }
      .v3d-cam-btn.active { background: linear-gradient(135deg, #2563eb, #1d4ed8); border-color: #60a5fa; color: #fff; }

      .v3d-stepper {
        display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; margin-bottom: 12px;
      }
      @media (max-width: 780px) { .v3d-stepper { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .v3d-step-chip {
        display: flex; align-items: center; gap: 6px; padding: 7px 8px; border-radius: 10px;
        background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(148, 163, 184, 0.2);
        font-size: 0.71rem; color: #94a3b8;
      }
      .v3d-step-chip .num {
        width: 19px; height: 19px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
        font-weight: 800; font-size: 0.7rem; background: rgba(148, 163, 184, 0.2); color: #cbd5e1; flex-shrink: 0;
      }
      .v3d-step-chip.active { background: rgba(37, 99, 235, 0.22); border-color: #60a5fa; color: #f8fafc; font-weight: 700; }
      .v3d-step-chip.active .num { background: #3b82f6; color: #fff; }
      .v3d-step-chip.done { background: rgba(16, 185, 129, 0.14); border-color: rgba(52, 211, 153, 0.45); color: #a7f3d0; }
      .v3d-step-chip.done .num { background: #10b981; color: #052e16; }

      .v3d-grid { display: grid; grid-template-columns: minmax(0, 1.34fr) minmax(305px, 1fr); gap: 14px; align-items: start; }
      @media (max-width: 960px) { .v3d-grid { grid-template-columns: 1fr; } }

      .v3d-stage-wrap {
        position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden;
        background: radial-gradient(circle at 50% 25%, #1e3354 0%, #0b1324 100%);
        border: 1px solid rgba(148, 163, 184, 0.28); touch-action: none;
      }
      @media (max-width: 640px) { .v3d-stage-wrap { height: 375px; } }
      .v3d-stage-wrap canvas { width: 100% !important; height: 100% !important; display: block; }

      .v3d-hud-top {
        position: absolute; top: 10px; right: 10px; z-index: 5;
        background: rgba(15, 23, 42, 0.88); backdrop-filter: blur(8px);
        border: 1px solid rgba(250, 204, 21, 0.45); border-radius: 11px;
        padding: 7px 11px; text-align: right; pointer-events: none; min-width: 142px;
      }
      .v3d-hud-lbl { font-size: 0.64rem; color: #fde047; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; }
      .v3d-hud-val { font-family: 'JetBrains Mono', monospace; font-size: 1.05rem; font-weight: 800; color: #f8fafc; margin-top: 2px; }

      .v3d-mol-dock {
        margin-top: 10px;
        background: rgba(9, 15, 30, 0.92);
        border: 1px solid rgba(250, 204, 21, 0.42); border-radius: 12px; padding: 9px 11px;
      }
      .v3d-mol-head {
        display: flex; justify-content: space-between; align-items: center; gap: 8px;
        font-size: 0.72rem; font-weight: 800; color: #fde047; text-transform: uppercase; margin-bottom: 6px;
      }
      .v3d-mol-dock canvas { width: 100%; height: 138px; display: block; border-radius: 8px; background: #070d1a; }

      .v3d-hint {
        position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4;
        background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none;
      }

      .v3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .v3d-card {
        background: rgba(15, 23, 42, 0.82); border: 1px solid rgba(148, 163, 184, 0.24);
        border-radius: 13px; padding: 13px;
      }
      .v3d-card h4 { margin: 0 0 6px 0; font-size: 0.93rem; color: #f8fafc; }
      .v3d-card p { margin: 0; font-size: 0.8rem; color: #cbd5e1; line-height: 1.48; }

      .v3d-btn {
        border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.8rem;
        cursor: pointer; transition: all 0.16s ease; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      }
      .v3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .v3d-btn-primary { background: linear-gradient(135deg, #059669, #10b981); color: #fff; width: 100%; }
      .v3d-btn-primary:hover:not(:disabled) { filter: brightness(1.08); }
      .v3d-btn-amber { background: linear-gradient(135deg, #d97706, #f59e0b); color: #111827; width: 100%; }
      .v3d-btn-amber:hover:not(:disabled) { filter: brightness(1.06); }
      .v3d-btn-blue { background: linear-gradient(135deg, #2563eb, #3b82f6); color: #fff; width: 100%; }
      .v3d-btn-ghost {
        background: rgba(30, 41, 59, 0.9); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3);
        padding: 6px 10px; font-size: 0.74rem;
      }

      .v3d-progress-track {
        width: 100%; height: 9px; border-radius: 999px; background: rgba(30, 41, 59, 0.95);
        border: 1px solid rgba(148, 163, 184, 0.25); overflow: hidden; margin-top: 8px;
      }
      .v3d-progress-fill {
        height: 100%; width: 0%; background: linear-gradient(90deg, #f59e0b, #eab308, #22c55e);
        transition: width 0.12s linear;
      }

      .v3d-alert {
        border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45;
      }
      .v3d-alert.info { background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.42); color: #bae6fd; }
      .v3d-alert.warn { background: rgba(245, 158, 11, 0.14); border: 1px solid rgba(245, 158, 11, 0.45); color: #fde68a; }
      .v3d-alert.success { background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(16, 185, 129, 0.45); color: #a7f3d0; }

      .v3d-metrics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
      .v3d-metric {
        background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 10px; padding: 8px 10px;
      }
      .v3d-metric .k { font-size: 0.67rem; color: #94a3b8; font-weight: 700; text-transform: uppercase; }
      .v3d-metric .v { font-family: 'JetBrains Mono', monospace; font-size: 0.95rem; font-weight: 800; margin-top: 2px; }

      .v3d-table { width: 100%; border-collapse: collapse; font-size: 0.75rem; margin-top: 8px; }
      .v3d-table th, .v3d-table td {
        border: 1px solid rgba(148, 163, 184, 0.22); padding: 6px 7px; text-align: left;
      }
      .v3d-table th { background: rgba(30, 41, 59, 0.9); color: #e2e8f0; font-weight: 700; }
      .v3d-table td { color: #cbd5e1; }
      .v3d-table .mono { font-family: 'JetBrains Mono', monospace; font-weight: 700; text-align: center; }

      .v3d-compare-card {
        margin-top: 14px; background: rgba(9, 15, 30, 0.88);
        border: 1px solid rgba(34, 197, 94, 0.42); border-radius: 14px; padding: 14px;
      }
    `;
    document.head.appendChild(style);
  }

  function mountVulcanizationLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="v3d-shell"><div class="v3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui. Sila muat semula halaman (Ctrl+F5).<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found. Please reload the page (Ctrl+F5).</span></div></div>`;
      return () => {};
    }

    injectStyles();

    const state = {
      step: 1, // 1..5
      // Bahagian A
      immersed: false,
      immerseElapsedSec: 0, // 0..300 s (5 minit)
      fastForward: false,
      immerseDone: false,
      hangingDry: false,
      dryProgress: 0, // 0..1
      dryDone: false,
      // Bahagian B
      l0Recorded: false,
      weightsHung: false,
      l1Recorded: false,
      weightsRemoved: false,
      l2Recorded: false,
      // Animasi panjang jalur (cm)
      unvulcLen: LEN_L0,
      vulcLen: LEN_L0,
      targetUnvulcLen: LEN_L0,
      targetVulcLen: LEN_L0,
      // Status UI
      camPreset: "overview",
      feedback: null,
      showMolOverlay: true
    };

    container.innerHTML = `
      <div class="v3d-shell">
        <div class="v3d-header">
          <div>
            <div class="v3d-badge-row">
              <span class="v3d-pill">Eksperimen Wajib T5 Bab 4 • 3D <em class="bi-en-inline">Compulsory Experiment F5 Ch. 4</em></span>
              <span id="v3PartBadge" class="v3d-part-pill">Bahagian A: Pemvulkanan (SP 12.2.3) / Part A: Vulcanisation</span>
              <span id="v3StepBadge" class="v3d-step-pill">Langkah 1 / 5 • Step 1 / 5</span>
            </div>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Pemvulkanan Getah Asli (S₂Cl₂) &amp; Ujian Kekenyalan Getah<span class="bi-en">Vulcanisation of Natural Rubber (S₂Cl₂) &amp; Elasticity Test of Rubber</span></h3>
          </div>
          <div class="v3d-cam-bar">
            <button type="button" class="v3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="v3d-cam-btn" data-cam="beaker">🧪 Zum Bikar S₂Cl₂ <em class="bi-en-inline">Zoom S₂Cl₂ Beaker</em></button>
            <button type="button" class="v3d-cam-btn" data-cam="ruler">📏 Zum Pembaris &amp; Jalur <em class="bi-en-inline">Zoom Ruler &amp; Strips</em></button>
          </div>
        </div>

        <div class="v3d-stepper" id="v3Stepper">
          <div class="v3d-step-chip active" data-s="1"><span class="num">1</span><span>Rendam S₂Cl₂ <em class="bi-en-inline">Dip S₂Cl₂</em></span></div>
          <div class="v3d-step-chip" data-s="2"><span class="num">2</span><span>Kering &amp; —S—S— <em class="bi-en-inline">Dry</em></span></div>
          <div class="v3d-step-chip" data-s="3"><span class="num">3</span><span>Ukur L₀ <em class="bi-en-inline">Measure L₀</em> (5.0 cm)</span></div>
          <div class="v3d-step-chip" data-s="4"><span class="num">4</span><span>Beban 50 g <em class="bi-en-inline">Load 50 g</em> (L₁)</span></div>
          <div class="v3d-step-chip" data-s="5"><span class="num">5</span><span>Alih Beban <em class="bi-en-inline">Remove Load</em> (L₂)</span></div>
        </div>

        <div class="v3d-grid">
          <div>
            <div class="v3d-stage-wrap" id="v3StageWrap">
              <div class="v3d-hud-top">
                <div class="v3d-hud-lbl" id="v3HudLbl">⏱ MASA RENDAMAN / IMMERSION TIME S₂Cl₂</div>
                <div class="v3d-hud-val" id="v3HudVal">00:00 / 05:00</div>
              </div>
              <div class="v3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik terus bikar, jalur getah atau pemberat 50 g dalam ruang 3D <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Click beaker, rubber strips or 50 g weights directly in 3D</em></div>
            </div>

            <div class="v3d-metrics">
              <div class="v3d-metric">
                <div class="k">Getah Tak Tervulkan (Kiri) <em class="bi-en-inline">Unvulcanised Rubber (Left)</em></div>
                <div class="v" id="v3MetricUnvulc" style="color:#fda4af;">5.0 cm</div>
              </div>
              <div class="v3d-metric">
                <div class="k">Getah Tervulkan (Kanan) <em class="bi-en-inline">Vulcanised Rubber (Right)</em></div>
                <div class="v" id="v3MetricVulc" style="color:#6ee7b7;">5.0 cm</div>
              </div>
            </div>

            <div class="v3d-mol-dock" id="v3MolOverlay">
              <div class="v3d-mol-head">
                <span id="v3MolTitle">🧬 Struktur Polimer Getah / Rubber Polymer Structure (Paparan Mikro / Micro View)</span>
                <span id="v3MolPct" style="color:#a7f3d0;">0% —S—S—</span>
              </div>
              <canvas id="v3MolCanvas" width="560" height="200"></canvas>
            </div>
          </div>

          <div class="v3d-panel">
            <div id="v3FeedbackSlot"></div>

            <div class="v3d-card" id="v3ActionCard"></div>

            <div class="v3d-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <h4 style="margin:0;font-size:0.84rem;color:#fde68a;">JADUAL KEPUTUSAN UJIAN KEKENYALAN<span class="bi-en">ELASTICITY TEST RESULTS TABLE</span></h4>
                <button type="button" id="v3ResetBtn" class="v3d-btn v3d-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
              </div>
              <table class="v3d-table">
                <thead>
                  <tr>
                    <th>Pengukuran (cm)<span class="bi-en">Measurement (cm)</span></th>
                    <th style="text-align:center;">Tak Tervulkan<span class="bi-en">Unvulcanised</span></th>
                    <th style="text-align:center;">Tervulkan<span class="bi-en">Vulcanised</span></th>
                  </tr>
                </thead>
                <tbody id="v3TableBody"></tbody>
              </table>
            </div>
          </div>
        </div>

        <div id="v3CompareSlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#v3StageWrap");
    const partBadge = container.querySelector("#v3PartBadge");
    const stepBadge = container.querySelector("#v3StepBadge");
    const hudLbl = container.querySelector("#v3HudLbl");
    const hudVal = container.querySelector("#v3HudVal");
    const molTitle = container.querySelector("#v3MolTitle");
    const molPct = container.querySelector("#v3MolPct");
    const molCanvas = container.querySelector("#v3MolCanvas");
    const molCtx = molCanvas.getContext("2d");
    const metricUnvulc = container.querySelector("#v3MetricUnvulc");
    const metricVulc = container.querySelector("#v3MetricVulc");
    const feedbackSlot = container.querySelector("#v3FeedbackSlot");
    const actionCard = container.querySelector("#v3ActionCard");
    const tableBody = container.querySelector("#v3TableBody");
    const compareSlot = container.querySelector("#v3CompareSlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.032);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 470);
    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 60);
    camera.position.set(...CAM_PRESETS.overview.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w0, h0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    stageWrap.insertBefore(renderer.domElement, stageWrap.firstChild);

    const envRT = APP.createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(...CAM_PRESETS.overview.target);
    controls.minDistance = 2.0;
    controls.maxDistance = 11.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;

    // Pencahayaan makmal
    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.9));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
    keyLight.position.set(4.5, 8.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-5.0, 5.0, -4.0);
    scene.add(rimLight);

    // 1. Meja makmal
    const bench = APP.createLabBench();
    scene.add(bench);

    // 2. Kaki Retort daripada ApparatusLibrary + palang gantung berkembar
    const retort = APP.createRetortStand();
    retort.group.scale.set(0.68, 0.62, 0.68);
    retort.group.position.set(-0.85, 0.0, -0.15);
    scene.add(retort.group);

    // Palang melintang pada ketinggian TOP_HANG_Y + 0.16 untuk menggantung jalur getah & pembaris
    const rigMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
    const darkRigMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.7 });
    const barY = TOP_HANG_Y + 0.20;
    const crossBar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 3.65, 16), rigMat);
    crossBar.rotation.z = Math.PI / 2;
    crossBar.position.set(-0.42, barY, 0.0);
    crossBar.castShadow = true;
    scene.add(crossBar);

    const mountBracket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.52), darkRigMat);
    mountBracket.position.set(-2.11, barY, -0.20);
    scene.add(mountBracket);

    // 3. Bikar Larutan Disulfur Diklorida (S₂Cl₂) dalam Metilbenzena daripada ApparatusLibrary
    const s2cl2Beaker = APP.createBeaker("S₂Cl₂", "dlm metilbenzena / in methylbenzene", 0xfde047);
    s2cl2Beaker.group.position.set(1.75, 0.04, 0.20);
    s2cl2Beaker.setLiquidState(0.76, new THREE.Color(0xfde047), 0.56);
    scene.add(s2cl2Beaker.group);

    // Alas keselamatan kebuk wasap bawah bikar S₂Cl₂
    const trayMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.76, 0.04, 32),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.3 })
    );
    trayMesh.position.set(1.75, 0.02, 0.20);
    trayMesh.receiveShadow = true;
    scene.add(trayMesh);

    // Papan label 3D jelas untuk setiap stesen & bahan
    const beakerSign = APP.createLabelSign("Larutan / Solution S₂Cl₂", "dlm Metilbenzena / in Methylbenzene • Kebuk Wasap", {
      width: 1.62,
      height: 0.44,
      borderColor: "#facc15"
    });
    beakerSign.mesh.position.set(1.75, 0.22, 1.08);
    beakerSign.mesh.rotation.x = -0.45;
    scene.add(beakerSign.mesh);

    const stationSign = APP.createLabelSign("Kaki Retort & Pembaris / Retort Stand & Ruler", "Ujian Kekenyalan / Elasticity Test (SP 12.2.4)", {
      width: 1.78,
      height: 0.42,
      borderColor: "#38bdf8"
    });
    stationSign.mesh.position.set(0.0, barY + 0.34, 0.0);
    scene.add(stationSign.mesh);

    const sampleSign = APP.createLabelSign("Sampel Lateks / Latex Sample", "25 cm³ + CH₃COOH", {
      width: 1.24,
      height: 0.36,
      borderColor: "#94a3b8"
    });
    sampleSign.mesh.position.set(2.85, 0.20, 0.14);
    sampleSign.mesh.rotation.x = -0.45;
    scene.add(sampleSign.mesh);

    const unvulcSign = APP.createLabelSign("Tak Tervulkan / Unvulcanised", "Getah Asli / Natural Rubber • 50 g", {
      width: 1.22,
      height: 0.36,
      borderColor: "#fb7185"
    });
    unvulcSign.mesh.position.set(-0.74, 0.18, 0.96);
    unvulcSign.mesh.rotation.x = -0.45;
    unvulcSign.mesh.visible = false;
    scene.add(unvulcSign.mesh);

    const vulcSign = APP.createLabelSign("Tervulkan / Vulcanised", "Rangkai Silang / Cross-link —S—S— • 50 g", {
      width: 1.22,
      height: 0.36,
      borderColor: "#34d399"
    });
    vulcSign.mesh.position.set(0.74, 0.18, 0.96);
    vulcSign.mesh.rotation.x = -0.45;
    vulcSign.mesh.visible = false;
    scene.add(vulcSign.mesh);

    // 4. Tabung Uji Reagen (Reuse TestTube daripada ApparatusLibrary) di atas rak kayu kecil
    const ttRack = new THREE.Group();
    ttRack.position.set(2.85, 0.0, -0.45);
    const rackWood = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6 });
    const rBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.07, 0.48), rackWood);
    rBase.position.y = 0.035;
    ttRack.add(rBase);
    const rPostL = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.75, 10), rackWood);
    rPostL.position.set(-0.24, 0.41, 0);
    ttRack.add(rPostL);
    const rPostR = rPostL.clone();
    rPostR.position.x = 0.24;
    ttRack.add(rPostR);
    const rTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.34), rackWood);
    rTop.position.y = 0.78;
    ttRack.add(rTop);

    const sampleTube = APP.createInvertedTestTube();
    sampleTube.group.rotation.z = Math.PI; // Tegakkan tabung uji (mulut di atas)
    sampleTube.group.scale.set(0.85, 0.85, 0.85);
    sampleTube.group.position.set(0, 1.38, 0);
    sampleTube.setGasFraction(0.38);
    ttRack.add(sampleTube.group);
    scene.add(ttRack);

    // 5. Pembaris Milimeter Menegak (0–10 cm) di tengah palang (Bahagian B)
    const ruler = APP.createRuler({ maxCm: 10, cmScale: CM_SCALE });
    ruler.group.position.set(0.0, TOP_HANG_Y, -0.02);
    ruler.group.visible = false;
    scene.add(ruler.group);

    // 6. Jalur Getah untuk Bahagian A (proses pemvulkanan)
    const workStrip = APP.createRubberStrip({
      name: "JalurGetahBahagianA",
      baseLengthCm: LEN_L0,
      cmScale: CM_SCALE,
      color: 0xf3e5ab,
      pointerSide: 1,
      tagText: "Getah Asli / Natural Rubber"
    });
    workStrip.setPointerVisible(false);
    workStrip.group.position.set(1.75, 2.55, 0.20);
    scene.add(workStrip.group);

    // Zarah gelembung / tindak balas sulfur halus dalam bikar S₂Cl₂
    const reactBubbles = [];
    const bubGeo = new THREE.SphereGeometry(0.022, 8, 8);
    const bubMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.8 });
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(bubGeo, bubMat);
      m.visible = false;
      m.userData = {
        angle: (i / 14) * Math.PI * 2,
        radius: 0.12 + (i % 4) * 0.07,
        speed: 0.45 + (i % 5) * 0.14,
        phase: (i * 0.23) % 1
      };
      scene.add(m);
      reactBubbles.push(m);
    }

    // 7. Dua Jalur Getah Bersebelahan untuk Bahagian B (Ujian Kekenyalan)
    const unvulcStrip = APP.createRubberStrip({
      name: "JalurTakTervulkan",
      baseLengthCm: LEN_L0,
      cmScale: CM_SCALE,
      color: 0xf3e5ab,
      pointerSide: 1,
      pointerColor: 0xf43f5e,
      tagText: "Tak Tervulkan / Unvulcanised",
      tagBorder: "#fb7185"
    });
    unvulcStrip.group.position.set(-0.66, TOP_HANG_Y, 0.0);
    unvulcStrip.group.visible = false;
    scene.add(unvulcStrip.group);

    const vulcStrip = APP.createRubberStrip({
      name: "JalurTervulkan",
      baseLengthCm: LEN_L0,
      cmScale: CM_SCALE,
      color: 0xd99b52,
      pointerSide: -1,
      pointerColor: 0x10b981,
      tagText: "Tervulkan / Vulcanised",
      tagBorder: "#34d399"
    });
    vulcStrip.setVulcanizedVisual(1.0);
    vulcStrip.group.position.set(0.66, TOP_HANG_Y, 0.0);
    vulcStrip.group.visible = false;
    scene.add(vulcStrip.group);

    // 8. Dua Pemberat Berslot 50 g
    const weightUnvulc = APP.createSlottedWeight("50 g");
    const weightVulc = APP.createSlottedWeight("50 g");
    const W_REST_L = new THREE.Vector3(-0.66, 0.63, 0.42);
    const W_REST_R = new THREE.Vector3(0.66, 0.63, 0.42);
    weightUnvulc.group.position.copy(W_REST_L);
    weightVulc.group.position.copy(W_REST_R);
    weightUnvulc.group.visible = false;
    weightVulc.group.visible = false;
    scene.add(weightUnvulc.group);
    scene.add(weightVulc.group);

    // 9. Tangan Makmal Bersarung Tangan Biru 3D (AutoLabHand)
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.76, side: "right" });
    autoHand.register(workStrip.group, {
      offset: [0.06, -0.04, 0.04],
      rot: [0.08, -0.24, 0.12],
      pose: "pinch",
      scale: 0.92,
      priority: 3
    });
    autoHand.register(weightUnvulc.group, {
      offset: [0.06, 0.12, 0.04],
      rot: [0.1, -0.2, 0.05],
      pose: "grip",
      scale: 0.9,
      priority: 2
    });
    autoHand.register(weightVulc.group, {
      offset: [0.06, 0.12, 0.04],
      rot: [0.1, -0.2, 0.05],
      pose: "grip",
      scale: 0.9,
      priority: 2
    });

    // Kamera animasi halus
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      state.camPreset = key;
      camLerp = {
        fromPos: camera.position.clone(),
        toPos: new THREE.Vector3(...p.pos),
        fromTgt: controls.target.clone(),
        toTgt: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".v3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-cam") === key);
      });
    }

    container.querySelectorAll(".v3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.getAttribute("data-cam")));
    });

    // ======================== OVERLAY MOLEKUL (2D CANVAS) ========================
    function drawMolecularInset(elapsedTime) {
      const ctx = molCtx;
      const W = molCanvas.width;
      const H = molCanvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#070d1a";
      ctx.fillRect(0, 0, W, H);

      if (state.step <= 2) {
        // Bahagian A: Pembentukan Rangkai Silang Sulfur (—S—S—) antara 3 rantai poliisoprena
        const crossProg = state.step === 1 ? (state.immerseElapsedSec / 300) * 0.25 : 0.25 + state.dryProgress * 0.75;
        molTitle.textContent = "🧬 Rangkai Silang Sulfur / Sulphur Cross-links";
        molPct.textContent = `${Math.round(crossProg * 100)}% —S—S—`;

        const rows = [42, 100, 158];
        // Lukis 3 rantai polimer beralun
        rows.forEach((ry, idx) => {
          ctx.strokeStyle = idx === 1 ? "#60a5fa" : "#38bdf8";
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          for (let x = 22; x <= W - 22; x += 8) {
            const y = ry + Math.sin(x * 0.045 + idx * 1.4 + elapsedTime * 1.2) * 7;
            if (x === 22) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });

        // 5 jambatan rangkai silang —S—S— terbentuk secara berperingkat
        const bridges = [
          { x: 112, rA: 0, rB: 1, threshold: 0.15 },
          { x: 228, rA: 1, rB: 2, threshold: 0.35 },
          { x: 335, rA: 0, rB: 1, threshold: 0.55 },
          { x: 445, rA: 1, rB: 2, threshold: 0.75 },
          { x: 170, rA: 1, rB: 2, threshold: 0.90 }
        ];

        bridges.forEach((b) => {
          const localP = Math.max(0, Math.min(1, (crossProg - b.threshold + 0.22) / 0.22));
          if (localP <= 0.02) return;
          const y1 = rows[b.rA];
          const y2 = rows[b.rB];
          const midY = (y1 + y2) / 2;

          ctx.strokeStyle = `rgba(250, 204, 21, ${0.25 + localP * 0.75})`;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(b.x, y1);
          ctx.lineTo(b.x, y1 + (y2 - y1) * localP);
          ctx.stroke();

          // Dua atom sulfur (S—S)
          [y1 + (midY - y1) * 0.65, y1 + (y2 - y1) * 0.72].forEach((sy) => {
            if (localP < 0.45) return;
            ctx.fillStyle = "#facc15";
            ctx.beginPath();
            ctx.arc(b.x, sy, 9.5 * localP, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#1e293b";
            ctx.font = "800 12px 'JetBrains Mono', monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("S", b.x, sy + 0.5);
          });
        });

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "700 12px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(
          crossProg >= 0.99
            ? "✓ Rangkai silang —S—S— lengkap! / Complete —S—S— cross-links!"
            : state.immersed
              ? "Atom S bertindak balas dgn C=C... / S atoms react with C=C..."
              : "Rantai poliisoprena bebas / Free polyisoprene chains",
          14,
          H - 12
        );
      } else {
        // Bahagian B: Perbandingan Gelongsoran Rantai Polimer (Kiri: Tak Tervulkan vs Kanan: Tervulkan)
        molTitle.textContent = "🧬 Tindak Balas Rantai Polimer / Polymer Chain Behaviour";
        molPct.textContent = state.weightsHung
          ? "Beban 50 g / 50 g Load"
          : state.weightsRemoved
            ? "Beban Dialih / Load Removed"
            : "Keadaan Awal / Initial State";

        const mid = W / 2;
        ctx.strokeStyle = "rgba(148,163,184,0.3)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(mid, 6);
        ctx.lineTo(mid, H - 6);
        ctx.stroke();

        ctx.font = "800 12px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#fda4af";
        ctx.fillText("Tak Tervulkan / Unvulcanised", mid / 2, 20);
        ctx.fillStyle = "#6ee7b7";
        ctx.fillText("Tervulkan / Vulcanised (—S—S—)", mid + mid / 2, 20);

        const slipUnvulc = (state.unvulcLen - LEN_L0) / (LEN_UNVULC_L1 - LEN_L0); // 0..1
        const stretchVulc = (state.vulcLen - LEN_L0) / (LEN_VULC_L1 - LEN_L0); // 0..1

        // Kiri: Tak Tervulkan — rantai menggelongsor ke bawah/sisi jauh tanpa penghalang
        const leftRows = [58, 102, 146];
        leftRows.forEach((ry, i) => {
          const shiftX = (i - 1) * slipUnvulc * 34;
          const amp = Math.max(2.5, 8 - slipUnvulc * 5.5);
          ctx.strokeStyle = "#fb7185";
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (let x = 28; x <= mid - 28; x += 6) {
            const xx = Math.max(12, Math.min(mid - 12, x + shiftX));
            const yy = ry + Math.sin(x * 0.08 + i) * amp;
            if (x === 28) ctx.moveTo(xx, yy);
            else ctx.lineTo(xx, yy);
          }
          ctx.stroke();
        });

        // Kanan: Tervulkan — rantai ditahan oleh rangkai silang kuning —S—S—
        const rightRows = [58, 102, 146];
        rightRows.forEach((ry, i) => {
          const shiftX = (i - 1) * stretchVulc * 11;
          const amp = Math.max(4.5, 9 - stretchVulc * 3.8);
          ctx.strokeStyle = "#34d399";
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (let x = mid + 28; x <= W - 28; x += 6) {
            const xx = x + shiftX;
            const yy = ry + Math.sin(x * 0.08 + i) * amp;
            if (x === mid + 28) ctx.moveTo(xx, yy);
            else ctx.lineTo(xx, yy);
          }
          ctx.stroke();
        });

        // Rangkai silang kuning pada sebelah kanan
        [
          { x: mid + 82, rA: 0, rB: 1 },
          { x: mid + 158, rA: 1, rB: 2 },
          { x: mid + 122, rA: 0, rB: 1 }
        ].forEach((b) => {
          const sxA = (b.rA - 1) * stretchVulc * 11;
          const sxB = (b.rB - 1) * stretchVulc * 11;
          ctx.strokeStyle = "#facc15";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(b.x + sxA, rightRows[b.rA]);
          ctx.lineTo(b.x + sxB, rightRows[b.rB]);
          ctx.stroke();
          ctx.fillStyle = "#facc15";
          ctx.beginPath();
          ctx.arc(b.x + (sxA + sxB) / 2, (rightRows[b.rA] + rightRows[b.rB]) / 2, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#0f172a";
          ctx.font = "800 10px 'JetBrains Mono', monospace";
          ctx.fillText("S", b.x + (sxA + sxB) / 2, (rightRows[b.rA] + rightRows[b.rB]) / 2 + 3.5);
        });

        ctx.font = "700 10.5px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = "#fecdd3";
        ctx.fillText(
          state.weightsRemoved ? "Gelongsoran kekal / Perm. slip (+0.8 cm)" : state.weightsHung ? "Rantai menggelongsor / Chains slip" : "Tiada rangkai silang / No cross-links",
          mid / 2,
          H - 12
        );
        ctx.fillStyle = "#a7f3d0";
        ctx.fillText(
          state.weightsRemoved ? "Kembali ke asal / Returns (5.0 cm)" : state.weightsHung ? "Ditahan —S—S— / Held by —S—S—" : "Rangkai silang / Cross-linked —S—S—",
          mid + mid / 2,
          H - 12
        );
      }
    }

    // ======================== LOGIK TINDAKAN & UI ========================
    function setFeedback(type, html) {
      state.feedback = html ? { type, html } : null;
      feedbackSlot.innerHTML = state.feedback
        ? `<div class="v3d-alert ${state.feedback.type}">${state.feedback.html}</div>`
        : "";
    }

    function formatMinSec(sec) {
      const s = Math.min(300, Math.max(0, Math.floor(sec)));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    }

    function syncSceneVisibility() {
      const inPartB = state.step >= 3;
      workStrip.group.visible = !inPartB;
      ruler.group.visible = inPartB;
      unvulcStrip.group.visible = inPartB;
      vulcStrip.group.visible = inPartB;
      weightUnvulc.group.visible = inPartB;
      weightVulc.group.visible = inPartB;
      unvulcSign.mesh.visible = inPartB;
      vulcSign.mesh.visible = inPartB;

      // Sorotan radas aktif mengikut langkah
      s2cl2Beaker.setHighlight(state.step === 1 && !state.immersed);
      workStrip.setHighlight((state.step === 1 && !state.immersed) || (state.step === 2 && !state.hangingDry));
      weightUnvulc.setHighlight(state.step === 4 && !state.weightsHung);
      weightVulc.setHighlight(state.step === 4 && !state.weightsHung);
    }

    function renderTable() {
      const fmt = (val, done) => (done ? `${val.toFixed(1)} cm` : "—");
      const extU = state.l1Recorded ? `+${(LEN_UNVULC_L1 - LEN_L0).toFixed(1)} cm` : "—";
      const extV = state.l1Recorded ? `+${(LEN_VULC_L1 - LEN_L0).toFixed(1)} cm` : "—";
      const permU = state.l2Recorded ? `+${(LEN_UNVULC_L2 - LEN_L0).toFixed(1)} cm` : "—";
      const permV = state.l2Recorded ? `0.0 cm` : "—";

      tableBody.innerHTML = `
        <tr>
          <td>Panjang awal, <em>L</em><sub>0</sub><span class="bi-en">Initial length, <em>L</em><sub>0</sub></span></td>
          <td class="mono">${fmt(LEN_L0, state.l0Recorded)}</td>
          <td class="mono">${fmt(LEN_L0, state.l0Recorded)}</td>
        </tr>
        <tr>
          <td>Panjang dengan pemberat 50 g, <em>L</em><sub>1</sub><span class="bi-en">Length with 50 g weight, <em>L</em><sub>1</sub></span></td>
          <td class="mono" style="color:${state.l1Recorded ? "#fda4af" : "#94a3b8"};">${fmt(LEN_UNVULC_L1, state.l1Recorded)}</td>
          <td class="mono" style="color:${state.l1Recorded ? "#6ee7b7" : "#94a3b8"};">${fmt(LEN_VULC_L1, state.l1Recorded)}</td>
        </tr>
        <tr>
          <td>Pemanjangan, &Delta;<em>L</em> = <em>L</em><sub>1</sub> &minus; <em>L</em><sub>0</sub><span class="bi-en">Extension, &Delta;<em>L</em> = <em>L</em><sub>1</sub> &minus; <em>L</em><sub>0</sub></span></td>
          <td class="mono">${extU}</td>
          <td class="mono">${extV}</td>
        </tr>
        <tr>
          <td>Panjang selepas pemberat dialihkan, <em>L</em><sub>2</sub><span class="bi-en">Length after weight removed, <em>L</em><sub>2</sub></span></td>
          <td class="mono" style="color:${state.l2Recorded ? "#fda4af" : "#94a3b8"};">${fmt(LEN_UNVULC_L2, state.l2Recorded)}</td>
          <td class="mono" style="color:${state.l2Recorded ? "#6ee7b7" : "#94a3b8"};">${fmt(LEN_VULC_L2, state.l2Recorded)}</td>
        </tr>
        <tr>
          <td>Pemanjangan kekal (<em>L</em><sub>2</sub> &minus; <em>L</em><sub>0</sub>)<span class="bi-en">Permanent extension (<em>L</em><sub>2</sub> &minus; <em>L</em><sub>0</sub>)</span></td>
          <td class="mono" style="color:${state.l2Recorded ? "#fda4af" : "#94a3b8"};">${permU}</td>
          <td class="mono" style="color:${state.l2Recorded ? "#6ee7b7" : "#94a3b8"};">${permV}</td>
        </tr>
      `;
    }

    function renderComparisonCard() {
      if (!state.l2Recorded) {
        compareSlot.innerHTML = "";
        return;
      }
      compareSlot.innerHTML = `
        <div class="v3d-compare-card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <h4 style="margin:0;color:#6ee7b7;font-size:0.98rem;">✅ Jadual Perbandingan Lengkap: Getah Tak Tervulkan vs Getah Tervulkan (KSSM)<span class="bi-en">Complete Comparison Table: Unvulcanised Rubber vs Vulcanised Rubber</span></h4>
            <span class="v3d-step-pill">Eksperimen Lengkap • SP 12.2.3 &amp; 12.2.4 <em class="bi-en-inline">Experiment Complete</em></span>
          </div>
          <table class="v3d-table">
            <thead>
              <tr>
                <th>Aspek Perbandingan<span class="bi-en">Comparison Aspect</span></th>
                <th>Getah Tak Tervulkan (Getah Asli)<span class="bi-en">Unvulcanised Rubber (Natural Rubber)</span></th>
                <th>Getah Tervulkan<span class="bi-en">Vulcanised Rubber</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Struktur Molekul<span class="bi-en">Molecular Structure</span></strong></td>
                <td>Tiada rangkai silang sulfur antara rantai polimer poliisoprena; mempunyai banyak ikatan ganda dua C=C.<span class="bi-en">No sulphur cross-links between polyisoprene polymer chains; has many C=C double bonds.</span></td>
                <td>Mempunyai <strong>rangkai silang sulfur (—S—S—)</strong> antara rantai polimer; bilangan ikatan ganda dua C=C berkurang.<span class="bi-en">Has <strong>sulphur cross-links (—S—S—)</strong> between polymer chains; number of C=C double bonds decreases.</span></td>
              </tr>
              <tr>
                <td><strong>Panjang dengan Pemberat 50 g (<em>L</em><sub>1</sub>)<span class="bi-en">Length with 50 g Weight (<em>L</em><sub>1</sub>)</span></strong></td>
                <td><strong>8.5 cm</strong> (pemanjangan besar: +3.5 cm) — rantai polimer mudah menggelongsor melepasi satu sama lain.<span class="bi-en"><strong>8.5 cm</strong> (large extension: +3.5 cm) — polymer chains easily slide past one another.</span></td>
                <td><strong>6.2 cm</strong> (pemanjangan kecil: +1.2 cm) — rangkai silang sulfur mengehadkan gelongsoran rantai polimer.<span class="bi-en"><strong>6.2 cm</strong> (small extension: +1.2 cm) — sulphur cross-links restrict the sliding of polymer chains.</span></td>
              </tr>
              <tr>
                <td><strong>Pemulihan Selepas Pemberat Dialihkan (<em>L</em><sub>2</sub>)<span class="bi-en">Recovery After Weight Removed (<em>L</em><sub>2</sub>)</span></strong></td>
                <td><strong>5.8 cm</strong> (kekal meregang +0.8 cm) — kurang kenyal.<span class="bi-en"><strong>5.8 cm</strong> (remains stretched +0.8 cm) — less elastic.</span></td>
                <td><strong>5.0 cm</strong> (kembali tepat ke panjang asal <em>L</em><sub>0</sub>) — <strong>lebih kenyal</strong> kerana rangkai silang sulfur menarik rantai kembali ke kedudukan asal.<span class="bi-en"><strong>5.0 cm</strong> (returns exactly to original length <em>L</em><sub>0</sub>) — <strong>more elastic</strong> because sulphur cross-links pull the chains back to their original positions.</span></td>
              </tr>
              <tr>
                <td><strong>Kekuatan, Kekerasan &amp; Ketahanan Haba<span class="bi-en">Strength, Hardness &amp; Heat Resistance</span></strong></td>
                <td>Lebih lembut, kurang kuat, mudah melekit apabila dipanaskan dan mudah teroksida oleh oksigen udara.<span class="bi-en">Softer, weaker, turns sticky easily when heated and easily oxidised by oxygen in the air.</span></td>
                <td><strong>Lebih kuat, lebih keras, lebih tahan haba</strong> dan <strong>lebih tahan terhadap pengoksidaan</strong> (kurang C=C).<span class="bi-en"><strong>Stronger, harder, more heat-resistant</strong> and <strong>more resistant to oxidation</strong> (fewer C=C bonds).</span></td>
              </tr>
            </tbody>
          </table>
          <div class="v3d-alert warn" style="margin-top:10px;">
            <strong>🎯 Tip Skor A+ SPM (Polimer T5 Bab 4) <em class="bi-en-inline">SPM A+ Tip (Polymers F5 Ch. 4)</em>:</strong> Apabila menerangkan sebab getah tervulkan lebih kenyal dalam soalan esei, wajib tulis 3 kata kunci: <strong>(1) kehadiran rangkai silang sulfur (—S—S—)</strong> antara rantai polimer, <strong>(2) menghalang rantai polimer daripada menggelongsor</strong> melepasi satu sama lain apabila diregang, dan <strong>(3) menarik rantai polimer kembali ke kedudukan asal</strong> apabila daya regangan dialihkan.<span class="bi-en">When explaining why vulcanised rubber is more elastic in essay questions, state these 3 key points: <strong>(1) presence of sulphur cross-links (—S—S—)</strong> between polymer chains, <strong>(2) prevents polymer chains from sliding</strong> past each other when stretched, and <strong>(3) pulls polymer chains back to their original positions</strong> when the stretching force is removed.</span>
          </div>
        </div>
      `;
    }

    function renderUI() {
      const inPartB = state.step >= 3;
      partBadge.textContent = inPartB
        ? "Bahagian B: Ujian Kekenyalan (SP 12.2.4) / Part B: Elasticity Test"
        : "Bahagian A: Pemvulkanan (SP 12.2.3) / Part A: Vulcanisation";
      stepBadge.textContent = `Langkah ${state.step} / 5 • Step ${state.step} / 5`;

      container.querySelectorAll("#v3Stepper .v3d-step-chip").forEach((chip) => {
        const s = Number(chip.getAttribute("data-s"));
        chip.classList.toggle("active", s === state.step);
        chip.classList.toggle("done", s < state.step || (s === 5 && state.l2Recorded));
      });

      syncSceneVisibility();
      renderTable();
      renderComparisonCard();

      if (state.step === 1) {
        hudLbl.textContent = "⏱ MASA RENDAMAN / IMMERSION TIME S₂Cl₂";
        hudVal.textContent = `${formatMinSec(state.immerseElapsedSec)} / 05:00`;
        const pct = Math.min(100, (state.immerseElapsedSec / 300) * 100);
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#fde68a;font-weight:800;letter-spacing:0.05em;margin-bottom:4px;">BAHAGIAN A • LANGKAH 1 DARIPADA 5 <em class="bi-en-inline">PART A • STEP 1 OF 5</em></div>
          <h4>Rendam Jalur Getah Asli dalam Larutan S₂Cl₂ (5 Minit)<span class="bi-en">Soak Natural Rubber Strip in S₂Cl₂ Solution (5 Minutes)</span></h4>
          <p>Celupkan jalur getah asli (5.0 cm, daripada 25 cm³ lateks + 3–5 titis CH₃COOH yang dikeringkan atas jubin putih) ke dalam bikar berisi larutan <strong>disulfur diklorida (S₂Cl₂) dalam metilbenzena</strong> selama 5 minit di dalam kebuk wasap.<span class="bi-en">Dip the natural rubber strip (5.0 cm, from 25 cm³ latex + 3–5 drops CH₃COOH dried on a white tile) into the beaker containing <strong>disulphur dichloride (S₂Cl₂) solution in methylbenzene</strong> for 5 minutes in a fume chamber.</span></p>
          <div class="v3d-progress-track"><div id="v3ImmerseBar" class="v3d-progress-fill" style="width:${pct.toFixed(1)}%;"></div></div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            ${
              !state.immersed
                ? `<button type="button" id="v3ImmerseBtn" class="v3d-btn v3d-btn-primary"><span>🧪 1A. Rendam Jalur Getah ke dalam Larutan S₂Cl₂ <em class="bi-en-inline">Soak Rubber Strip in S₂Cl₂ Solution</em></span></button>`
                : !state.immerseDone
                  ? `<button type="button" id="v3FastFwdBtn" class="v3d-btn v3d-btn-amber"><span>⏩ Percepat Masa Rendaman (5 Minit) <em class="bi-en-inline">Fast-Forward Soaking Time (5 Min)</em></span></button>`
                  : `<button type="button" id="v3GoStep2Btn" class="v3d-btn v3d-btn-primary"><span>✓ 1B. Selesai 5 Minit → Langkah 2 (Keringkan) <em class="bi-en-inline">5 Min Complete → Step 2 (Dry)</em></span></button>`
            }
          </div>
        `;
        const b1 = actionCard.querySelector("#v3ImmerseBtn");
        if (b1) b1.addEventListener("click", startImmersion);
        const bff = actionCard.querySelector("#v3FastFwdBtn");
        if (bff) bff.addEventListener("click", enableFastForward);
        const b2 = actionCard.querySelector("#v3GoStep2Btn");
        if (b2) b2.addEventListener("click", goToStep2);
      } else if (state.step === 2) {
        hudLbl.textContent = "☀️ PENGERINGAN & —S—S— / DRYING";
        hudVal.textContent = `${Math.round(state.dryProgress * 100)}%`;
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#fde68a;font-weight:800;letter-spacing:0.05em;margin-bottom:4px;">BAHAGIAN A • LANGKAH 2 DARIPADA 5 <em class="bi-en-inline">PART A • STEP 2 OF 5</em></div>
          <h4>Keluarkan &amp; Gantung Jalur Getah pada Kaki Retort<span class="bi-en">Remove &amp; Hang Rubber Strip on Retort Stand</span></h4>
          <p>Keluarkan jalur getah daripada bikar S₂Cl₂ dan gantung pada kaki retort hingga kering. Perhatikan <strong>rangkai silang sulfur (—S—S—)</strong> terbentuk dalam paparan mikro molekul.<span class="bi-en">Remove the rubber strip from the S₂Cl₂ beaker and hang it on the retort stand until dry. Observe the <strong>sulphur cross-links (—S—S—)</strong> forming in the molecular micro view.</span></p>
          <div class="v3d-progress-track"><div id="v3DryBar" class="v3d-progress-fill" style="width:${(state.dryProgress * 100).toFixed(1)}%;"></div></div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            ${
              !state.hangingDry
                ? `<button type="button" id="v3HangDryBtn" class="v3d-btn v3d-btn-primary"><span>🪝 2A. Keluarkan &amp; Gantung untuk Dikeringkan <em class="bi-en-inline">Remove &amp; Hang to Dry</em></span></button>`
                : !state.dryDone
                  ? `<button type="button" class="v3d-btn v3d-btn-amber" disabled><span>⏳ Mengering &amp; Membentuk Rangkai Silang —S—S—... <em class="bi-en-inline">Drying &amp; Forming Cross-links...</em></span></button>`
                  : `<button type="button" id="v3GoPartBBtn" class="v3d-btn v3d-btn-primary"><span>✓ 2B. Teruskan ke Bahagian B: Ujian Kekenyalan <em class="bi-en-inline">Proceed to Part B: Elasticity Test</em></span></button>`
            }
          </div>
        `;
        const bh = actionCard.querySelector("#v3HangDryBtn");
        if (bh) bh.addEventListener("click", startDrying);
        const bg = actionCard.querySelector("#v3GoPartBBtn");
        if (bg) bg.addEventListener("click", goToStep3);
      } else if (state.step === 3) {
        hudLbl.textContent = "📏 BACAAN PEMBARIS / RULER READING (L₀)";
        hudVal.textContent = `5.0 cm | 5.0 cm`;
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#7dd3fc;font-weight:800;letter-spacing:0.05em;margin-bottom:4px;">BAHAGIAN B • LANGKAH 3 DARIPADA 5 <em class="bi-en-inline">PART B • STEP 3 OF 5</em></div>
          <h4>Gantung Kedua-dua Jalur &amp; Rekod Panjang Awal (<em>L</em><sub>0</sub>)<span class="bi-en">Hang Both Strips &amp; Record Initial Length (<em>L</em><sub>0</sub>)</span></h4>
          <p>Jalur <strong>getah tak tervulkan</strong> (kiri) dan <strong>getah tervulkan</strong> (kanan) digantung dengan <strong>klip bulldog</strong> bersebelahan pembaris meter menegak. Sahkan kedua-dua penunjuk berada tepat pada tanda <strong>5.0 cm</strong>.<span class="bi-en">The <strong>unvulcanised rubber</strong> strip (left) and <strong>vulcanised rubber</strong> strip (right) are hung with <strong>bulldog clips</strong> beside a vertical metre ruler. Verify both pointers align at the <strong>5.0 cm</strong> mark.</span></p>
          <div style="margin-top:10px;">
            <button type="button" id="v3RecL0Btn" class="v3d-btn v3d-btn-primary"><span>📏 3. Rekod Panjang Awal (L₀ = 5.0 cm) → Langkah 4 <em class="bi-en-inline">Record Initial Length → Step 4</em></span></button>
          </div>
        `;
        actionCard.querySelector("#v3RecL0Btn").addEventListener("click", recordL0);
      } else if (state.step === 4) {
        hudLbl.textContent = "⚖️ BACAAN BEBAN 50 g / 50 g LOAD READING (L₁)";
        hudVal.textContent = `${state.unvulcLen.toFixed(1)} cm | ${state.vulcLen.toFixed(1)} cm`;
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#7dd3fc;font-weight:800;letter-spacing:0.05em;margin-bottom:4px;">BAHAGIAN B • LANGKAH 4 DARIPADA 5 <em class="bi-en-inline">PART B • STEP 4 OF 5</em></div>
          <h4>Gantung Pemberat 50 g pada Kedua-dua Jalur Getah<span class="bi-en">Hang 50 g Weights on Both Rubber Strips</span></h4>
          <p>Gantungkan pemberat <strong>50 g</strong> pada klip bawah setiap jalur dan bandingkan pemanjangan pada skala pembaris milimeter.<span class="bi-en">Hang a <strong>50 g weight</strong> on the bottom clip of each strip and compare the extension on the millimetre ruler scale.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            ${
              !state.weightsHung
                ? `<button type="button" id="v3HangWeightsBtn" class="v3d-btn v3d-btn-amber"><span>⚖️ 4A. Gantung Pemberat 50 g pada Kedua-dua Jalur <em class="bi-en-inline">Hang 50 g Weights on Both Strips</em></span></button>`
                : `<button type="button" id="v3RecL1Btn" class="v3d-btn v3d-btn-primary"><span>✓ 4B. Rekod Panjang Semasa Beban (8.5 cm vs 6.2 cm) <em class="bi-en-inline">Record Loaded Length</em></span></button>`
            }
          </div>
        `;
        const bw = actionCard.querySelector("#v3HangWeightsBtn");
        if (bw) bw.addEventListener("click", hangWeights);
        const br = actionCard.querySelector("#v3RecL1Btn");
        if (br) br.addEventListener("click", recordL1);
      } else if (state.step === 5) {
        hudLbl.textContent = "📐 PEMULIHAN AKHIR / FINAL RECOVERY (L₂)";
        hudVal.textContent = `${state.unvulcLen.toFixed(1)} cm | ${state.vulcLen.toFixed(1)} cm`;
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#6ee7b7;font-weight:800;letter-spacing:0.05em;margin-bottom:4px;">BAHAGIAN B • LANGKAH 5 DARIPADA 5 <em class="bi-en-inline">PART B • STEP 5 OF 5</em></div>
          <h4>Tanggalkan Pemberat 50 g &amp; Bandingkan Kekenyalan<span class="bi-en">Remove 50 g Weights &amp; Compare Elasticity</span></h4>
          <p>Alihkan kedua-dua pemberat 50 g dan perhatikan sama ada jalur getah kembali kepada panjang asal <strong>5.0 cm</strong>.<span class="bi-en">Remove both 50 g weights and observe whether the rubber strips return to their original length of <strong>5.0 cm</strong>.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            ${
              !state.weightsRemoved
                ? `<button type="button" id="v3RemoveWeightsBtn" class="v3d-btn v3d-btn-blue"><span>↩️ 5A. Tanggalkan Pemberat 50 g &amp; Perhati Pemulihan <em class="bi-en-inline">Remove 50 g Weights &amp; Observe Recovery</em></span></button>`
                : !state.l2Recorded
                  ? `<button type="button" id="v3RecL2Btn" class="v3d-btn v3d-btn-primary"><span>✓ 5B. Rekod Panjang Akhir (L₂) &amp; Buka Jadual Perbandingan <em class="bi-en-inline">Record Final Length (L₂) &amp; Open Comparison</em></span></button>`
                  : `<div class="v3d-alert success">✅ Eksperimen selesai! Rujuk <strong>Jadual Perbandingan Lengkap</strong> di bawah untuk ulang kaji kata kunci SPM.<span class="bi-en">Experiment complete! Refer to the <strong>Complete Comparison Table</strong> below to review SPM keywords.</span></div>`
            }
          </div>
        `;
        const brm = actionCard.querySelector("#v3RemoveWeightsBtn");
        if (brm) brm.addEventListener("click", removeWeights);
        const br2 = actionCard.querySelector("#v3RecL2Btn");
        if (br2) br2.addEventListener("click", recordL2);
      }
    }

    function startImmersion() {
      if (state.step !== 1 || state.immersed) return;
      state.immersed = true;
      autoHand.pulse(workStrip.group, 1.6);
      setCameraPreset("beaker");
      setFeedback("info", "🧪 Jalur getah asli sedang direndam dalam larutan <strong>S₂Cl₂ dalam metilbenzena</strong>. Klik <em>Percepat Masa</em> untuk melengkapkan 5 minit dengan segera.<span class=\"bi-en\">The natural rubber strip is being soaked in <strong>S₂Cl₂ solution in methylbenzene</strong>. Click <em>Fast-Forward</em> to complete the 5 minutes immediately.</span>");
      renderUI();
    }

    function enableFastForward() {
      if (state.step !== 1 || !state.immersed || state.immerseDone) return;
      state.fastForward = true;
      setFeedback("warn", "⏩ Mempercepat tempoh rendaman 5 minit dalam larutan S₂Cl₂...<span class=\"bi-en\">Fast-forwarding the 5-minute soaking period in S₂Cl₂ solution...</span>");
    }

    function goToStep2() {
      if (!state.immerseDone) return;
      state.step = 2;
      setCameraPreset("overview");
      setFeedback("info", "🪝 Sedia untuk Langkah 2: Keluarkan jalur getah dan gantung pada kaki retort untuk mengeringkan pelarut metilbenzena.<span class=\"bi-en\">Ready for Step 2: Remove the rubber strip and hang it on the retort stand to dry off the methylbenzene solvent.</span>");
      renderUI();
    }

    function startDrying() {
      if (state.step !== 2 || state.hangingDry) return;
      state.hangingDry = true;
      autoHand.pulse(workStrip.group, 1.6);
      setFeedback("info", "☀️ Jalur getah digantung pada kaki retort. Perhatikan pembentukan <strong>rangkai silang sulfur (—S—S—)</strong> dalam paparan mikro!<span class=\"bi-en\">The rubber strip is hung on the retort stand. Observe the formation of <strong>sulphur cross-links (—S—S—)</strong> in the micro view!</span>");
      renderUI();
    }

    function goToStep3() {
      if (!state.dryDone) return;
      state.step = 3;
      state.unvulcLen = LEN_L0;
      state.vulcLen = LEN_L0;
      state.targetUnvulcLen = LEN_L0;
      state.targetVulcLen = LEN_L0;
      unvulcStrip.setLengthCm(LEN_L0);
      vulcStrip.setLengthCm(LEN_L0);
      weightUnvulc.group.position.copy(W_REST_L);
      weightVulc.group.position.copy(W_REST_R);
      setCameraPreset("ruler");
      setFeedback("info", "📏 Bahagian B: Kedua-dua jalur getah kini digantung bersebelahan pembaris milimeter. Rekod panjang awal <em>L</em><sub>0</sub> = <strong>5.0 cm</strong>.<span class=\"bi-en\">Part B: Both rubber strips are now hung beside the millimetre ruler. Record initial length <em>L</em><sub>0</sub> = <strong>5.0 cm</strong>.</span>");
      renderUI();
    }

    function recordL0() {
      if (state.step !== 3) return;
      state.l0Recorded = true;
      state.step = 4;
      setFeedback("success", "✓ Panjang awal <em>L</em><sub>0</sub> = <strong>5.0 cm</strong> direkodkan bagi kedua-dua jalur. Kini gantungkan pemberat <strong>50 g</strong> pada setiap jalur.<span class=\"bi-en\">Initial length <em>L</em><sub>0</sub> = <strong>5.0 cm</strong> recorded for both strips. Now hang a <strong>50 g</strong> weight on each strip.</span>");
      renderUI();
    }

    function hangWeights() {
      if (state.step !== 4 || state.weightsHung) return;
      state.weightsHung = true;
      state.targetUnvulcLen = LEN_UNVULC_L1; // 8.5 cm
      state.targetVulcLen = LEN_VULC_L1; // 6.2 cm
      autoHand.pulse(weightVulc.group, 1.4);
      setCameraPreset("ruler");
      setFeedback("warn", "⚖️ Pemberat <strong>50 g</strong> digantung! Perhatikan getah tak tervulkan memanjang lebih jauh (<strong>8.5 cm</strong>) berbanding getah tervulkan (<strong>6.2 cm</strong>).<span class=\"bi-en\"><strong>50 g</strong> weights hung! Notice the unvulcanised rubber stretches much further (<strong>8.5 cm</strong>) than the vulcanised rubber (<strong>6.2 cm</strong>).</span>");
      renderUI();
    }

    function recordL1() {
      if (state.step !== 4 || !state.weightsHung) return;
      state.l1Recorded = true;
      state.step = 5;
      setFeedback("success", "✓ Bacaan <em>L</em><sub>1</sub> direkodkan (Tak Tervulkan: <strong>8.5 cm</strong>; Tervulkan: <strong>6.2 cm</strong>). Kini tanggalkan pemberat 50 g untuk menguji kekenyalan.<span class=\"bi-en\">Readings <em>L</em><sub>1</sub> recorded (Unvulcanised: <strong>8.5 cm</strong>; Vulcanised: <strong>6.2 cm</strong>). Now remove the 50 g weights to test elasticity.</span>");
      renderUI();
    }

    function removeWeights() {
      if (state.step !== 5 || state.weightsRemoved) return;
      state.weightsRemoved = true;
      state.targetUnvulcLen = LEN_UNVULC_L2; // 5.8 cm (kekal meregang)
      state.targetVulcLen = LEN_VULC_L2; // 5.0 cm (kembali tepat ke asal)
      autoHand.pulse(weightUnvulc.group, 1.4);
      setCameraPreset("ruler");
      setFeedback("info", "↩️ Pemberat dialihkan! <strong>Getah tervulkan</strong> kembali tepat ke <strong>5.0 cm</strong>, manakala <strong>getah tak tervulkan</strong> kekal meregang pada <strong>5.8 cm</strong>.<span class=\"bi-en\">Weights removed! <strong>Vulcanised rubber</strong> returns exactly to <strong>5.0 cm</strong>, while <strong>unvulcanised rubber</strong> remains stretched at <strong>5.8 cm</strong>.</span>");
      renderUI();
    }

    function recordL2() {
      if (state.step !== 5 || !state.weightsRemoved) return;
      state.l2Recorded = true;
      setFeedback("success", "✅ Keputusan lengkap! <strong>Getah tervulkan lebih kenyal</strong> kerana rangkai silang sulfur (—S—S—) menarik rantai polimer kembali ke kedudukan asal.<span class=\"bi-en\">Results complete! <strong>Vulcanised rubber is more elastic</strong> because sulphur cross-links (—S—S—) pull the polymer chains back to their original positions.</span>");
      renderUI();
    }

    function resetLab() {
      state.step = 1;
      state.immersed = false;
      state.immerseElapsedSec = 0;
      state.fastForward = false;
      state.immerseDone = false;
      state.hangingDry = false;
      state.dryProgress = 0;
      state.dryDone = false;
      state.l0Recorded = false;
      state.weightsHung = false;
      state.l1Recorded = false;
      state.weightsRemoved = false;
      state.l2Recorded = false;
      state.unvulcLen = LEN_L0;
      state.vulcLen = LEN_L0;
      state.targetUnvulcLen = LEN_L0;
      state.targetVulcLen = LEN_L0;
      workStrip.setVulcanizedVisual(0);
      workStrip.group.position.set(1.75, 2.55, 0.20);
      unvulcStrip.setLengthCm(LEN_L0);
      vulcStrip.setLengthCm(LEN_L0);
      weightUnvulc.group.position.copy(W_REST_L);
      weightVulc.group.position.copy(W_REST_R);
      setCameraPreset("overview");
      setFeedback("info", "🧪 Mulakan <strong>Bahagian A (Langkah 1)</strong>: Klik butang hijau atau klik terus bikar S₂Cl₂ untuk merendam jalur getah asli.<span class=\"bi-en\">Start <strong>Part A (Step 1)</strong>: Click the green button or click the S₂Cl₂ beaker directly to soak the natural rubber strip.</span>");
      renderUI();
    }

    container.querySelector("#v3ResetBtn").addEventListener("click", resetLab);

    // ======================== INTERAKSI RAYCASTING 3D ========================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let ptrDown = null;

    function onPointerDown(e) {
      ptrDown = { x: e.clientX, y: e.clientY };
    }
    function onPointerUp(e) {
      if (!ptrDown) return;
      const dist = Math.hypot(e.clientX - ptrDown.x, e.clientY - ptrDown.y);
      ptrDown = null;
      if (dist > 6) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const targets = [
        { obj: s2cl2Beaker.hitObject, id: "beaker" },
        { obj: workStrip.hitObject, id: "workStrip" },
        { obj: weightUnvulc.hitObject, id: "weight" },
        { obj: weightVulc.hitObject, id: "weight" }
      ];
      const hitMeshes = [];
      targets.forEach((t) => {
        if (!t.obj.visible) return;
        t.obj.traverse((c) => {
          if (c.isMesh) {
            c.userData._v3HitId = t.id;
            hitMeshes.push(c);
          }
        });
      });

      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (!hits.length) return;
      const hitId = hits[0].object.userData._v3HitId;
      if ((hitId === "beaker" || hitId === "workStrip") && state.step === 1 && !state.immersed) {
        startImmersion();
      } else if (hitId === "workStrip" && state.step === 2 && !state.hangingDry) {
        startDrying();
      } else if (hitId === "weight" && state.step === 4 && !state.weightsHung) {
        hangWeights();
      }
    }

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // ======================== GELUNG ANIMASI UTAMA ========================
    let rafId = 0;
    let disposed = false;
    let lastTs = performance.now();
    let elapsedTotal = 0;

    const POS_STRIP_ABOVE = new THREE.Vector3(1.75, 2.55, 0.20);
    const POS_STRIP_DIPPED = new THREE.Vector3(1.75, 1.62, 0.20);
    const POS_STRIP_DRY = new THREE.Vector3(-0.66, TOP_HANG_Y, 0.0);

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.25, (now - lastTs) / 1000);
      lastTs = now;
      elapsedTotal += dt;

      // Kamera lerp halus
      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.4);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      // Bahagian A — Langkah 1: Rendaman dalam S₂Cl₂
      if (state.step === 1) {
        const targetPos = state.immersed ? POS_STRIP_DIPPED : POS_STRIP_ABOVE;
        workStrip.group.position.lerp(targetPos, Math.min(1, dt * 5));

        if (state.immersed && !state.immerseDone) {
          const rate = state.fastForward ? 185 : 28; // Laju normal ~10s, fast-forward ~1.5s
          state.immerseElapsedSec = Math.min(300, state.immerseElapsedSec + dt * rate);
          workStrip.setVulcanizedVisual((state.immerseElapsedSec / 300) * 0.35);
          hudVal.textContent = `${formatMinSec(state.immerseElapsedSec)} / 05:00`;
          const bar = actionCard.querySelector("#v3ImmerseBar");
          if (bar) bar.style.width = `${((state.immerseElapsedSec / 300) * 100).toFixed(1)}%`;

          if (state.immerseElapsedSec >= 300) {
            state.immerseDone = true;
            setFeedback("success", "✅ Rendaman <strong>5 minit</strong> dalam larutan S₂Cl₂ selesai! Klik <strong>Langkah 2</strong> untuk mengeluarkan dan mengeringkan jalur getah.<span class=\"bi-en\"><strong>5-minute</strong> soaking in S₂Cl₂ solution complete! Click <strong>Step 2</strong> to remove and dry the rubber strip.</span>");
            renderUI();
          }
        }

        // Gelembung tindak balas dalam bikar semasa rendaman aktif
        reactBubbles.forEach((b) => {
          b.visible = state.immersed && !state.immerseDone;
          if (b.visible) {
            const p = (b.userData.phase + elapsedTotal * b.userData.speed) % 1;
            b.position.set(
              1.75 + Math.cos(b.userData.angle + elapsedTotal) * b.userData.radius,
              0.18 + p * 0.62,
              0.20 + Math.sin(b.userData.angle + elapsedTotal) * b.userData.radius
            );
          }
        });
      } else {
        reactBubbles.forEach((b) => { b.visible = false; });
      }

      // Bahagian A — Langkah 2: Gantung pada kaki retort & keringkan (pembentukan —S—S—)
      if (state.step === 2) {
        const targetPos = state.hangingDry ? POS_STRIP_DRY : POS_STRIP_DIPPED;
        workStrip.group.position.lerp(targetPos, Math.min(1, dt * 4.5));

        if (state.hangingDry && !state.dryDone) {
          state.dryProgress = Math.min(1, state.dryProgress + dt * 0.42);
          workStrip.setVulcanizedVisual(0.35 + state.dryProgress * 0.65);
          hudVal.textContent = `${Math.round(state.dryProgress * 100)}%`;
          const dBar = actionCard.querySelector("#v3DryBar");
          if (dBar) dBar.style.width = `${(state.dryProgress * 100).toFixed(1)}%`;

          if (state.dryProgress >= 1) {
            state.dryDone = true;
            setFeedback("success", "✅ Jalur getah telah kering dan menjadi <strong>getah tervulkan</strong> dengan rangkai silang sulfur (—S—S—)! Teruskan ke <strong>Bahagian B</strong>.<span class=\"bi-en\">The rubber strip has dried and become <strong>vulcanised rubber</strong> with sulphur cross-links (—S—S—)! Proceed to <strong>Part B</strong>.</span>");
            renderUI();
          }
        }
      }

      // Bahagian B — Langkah 3, 4 & 5: Regangan anjal & pemulihan
      if (state.step >= 3) {
        const lerpSpeed = Math.min(1, dt * 5.2);
        state.unvulcLen += (state.targetUnvulcLen - state.unvulcLen) * lerpSpeed;
        state.vulcLen += (state.targetVulcLen - state.vulcLen) * lerpSpeed;
        if (Math.abs(state.unvulcLen - state.targetUnvulcLen) < 0.01) state.unvulcLen = state.targetUnvulcLen;
        if (Math.abs(state.vulcLen - state.targetVulcLen) < 0.01) state.vulcLen = state.targetVulcLen;

        unvulcStrip.setLengthCm(state.unvulcLen);
        vulcStrip.setLengthCm(state.vulcLen);

        const attachWeights = state.weightsHung && !state.weightsRemoved;
        const tgtWL = attachWeights
          ? new THREE.Vector3(-0.66, TOP_HANG_Y + unvulcStrip.getHookLocalY(), 0.0)
          : W_REST_L;
        const tgtWR = attachWeights
          ? new THREE.Vector3(0.66, TOP_HANG_Y + vulcStrip.getHookLocalY(), 0.0)
          : W_REST_R;

        weightUnvulc.group.position.lerp(tgtWL, Math.min(1, dt * 8.5));
        weightVulc.group.position.lerp(tgtWR, Math.min(1, dt * 8.5));

        metricUnvulc.textContent = `${state.unvulcLen.toFixed(1)} cm`;
        metricVulc.textContent = `${state.vulcLen.toFixed(1)} cm`;
        if (state.step === 4 || state.step === 5) {
          hudVal.textContent = `${state.unvulcLen.toFixed(1)} cm | ${state.vulcLen.toFixed(1)} cm`;
        }
      }

      autoHand.update(dt);
      drawMolecularInset(elapsedTotal);
      controls.update();
      renderer.render(scene, camera);
    }

    function handleResize() {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520);
      const h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    let resizeObs = null;
    if (typeof ResizeObserver === "function") {
      resizeObs = new ResizeObserver(handleResize);
      resizeObs.observe(stageWrap);
    }
    window.addEventListener("resize", handleResize);

    // Mulakan keadaan awal
    setFeedback("info", "🧪 Mulakan <strong>Bahagian A (Langkah 1)</strong>: Klik butang hijau atau klik terus bikar S₂Cl₂ untuk merendam jalur getah asli.<span class=\"bi-en\">Start <strong>Part A (Step 1)</strong>: Click the green button or click the S₂Cl₂ beaker directly to soak the natural rubber strip.</span>");
    renderUI();
    rafId = requestAnimationFrame(animate);

    return function dispose() {
      if (disposed) return;
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeObs) resizeObs.disconnect();
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      APP.disposeObject3D(scene);
      if (envRT && typeof envRT.dispose === "function") envRT.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }

  global.KIMIA_VULCANIZATION_3D = { mountVulcanizationLab3D };
})(window);
