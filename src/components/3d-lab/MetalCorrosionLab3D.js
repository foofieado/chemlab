/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T5 Bab 1 (SP 9.6.1)
   Kakisan Logam pada Kuprum dan Besi (Eksperimen 1D):
     • Tabung Uji A: Paku Besi (Fe) dalam agar-agar panas + K₃[Fe(CN)₆] + fenolftalein
       → Selepas 48 jam: tompok BIRU TUA (ion Fe²⁺) & tompok MERAH JAMBU (ion OH⁻)
       → Kesimpulan: Besi berkarat / mengalami kakisan.
     • Tabung Uji B: Jalur Kuprum (Cu) dalam agar-agar panas + K₃[Fe(CN)₆] + fenolftalein
       → Selepas 48 jam: TIADA warna biru tua atau merah jambu
       → Kesimpulan: Kuprum tidak terkakis (kurang elektropositif).
   Sifar fail .glb luaran & sifar geometri radas kaca baharu — guna semula terus
   daripada ApparatusLibrary (window.KIMIA_APPARATUS_3D).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.40, 2.42, 6.05], target: [0.30, 1.25, 0.0] },
    tubeA: { pos: [-1.05, 1.18, 2.18], target: [-1.05, 0.88, 0.0] },
    tubeB: { pos: [0.45, 1.18, 2.18], target: [0.45, 0.88, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("mcr3d-styles")) return;
    const s = document.createElement("style");
    s.id = "mcr3d-styles";
    s.textContent = `
      .mcr3d-shell { background: linear-gradient(160deg,#0b1324 0%,#121c34 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .mcr3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .mcr3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(56,189,248,0.18); border: 1px solid rgba(56,189,248,0.5); color: #bae6fd; }
      .mcr3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .mcr3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .mcr3d-cam-btn.active { background: linear-gradient(135deg,#0284c7,#38bdf8); border-color: #7dd3fc; color: #fff; }
      .mcr3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .mcr3d-grid { grid-template-columns: 1fr; } }
      .mcr3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1d3150 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .mcr3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .mcr3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 7px 10px; font-size: 0.72rem; pointer-events: none; max-width: 225px; }
      .mcr3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.92); border: 1px solid rgba(244,114,182,0.52); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 210px; }
      .mcr3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .mcr3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .mcr3d-steps { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 6px; }
      .mcr3d-step-tag { text-align: center; font-size: 0.68rem; font-weight: 800; padding: 5px 6px; border-radius: 8px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.2); }
      .mcr3d-step-tag.active { background: rgba(56,189,248,0.2); color: #bae6fd; border-color: rgba(56,189,248,0.62); }
      .mcr3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .mcr3d-card { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .mcr3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .mcr3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.48; }
      .mcr3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: transform 0.12s ease; }
      .mcr3d-btn:hover:not(:disabled) { transform: translateY(-1px); }
      .mcr3d-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .mcr3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .mcr3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .mcr3d-btn-pink { background: linear-gradient(135deg,#be185d,#ec4899); color: #fff; }
      .mcr3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .mcr3d-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .mcr3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .mcr3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .mcr3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .mcr3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .mcr3d-obs-list { margin: 8px 0 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 0.74rem; }
      .mcr3d-obs-list li { background: rgba(30,41,59,0.72); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 6px 8px; color: #e2e8f0; }
      .mcr3d-summary { margin-top: 14px; background: rgba(9,15,30,0.94); border: 1px solid rgba(52,211,153,0.48); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .mcr3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; min-width: 580px; }
      .mcr3d-table th, .mcr3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 8px; text-align: left; vertical-align: top; }
      .mcr3d-table th { background: rgba(30,41,59,0.95); color: #f8fafc; font-weight: 800; }
      .mcr3d-eq-box { margin-top: 10px; background: rgba(30,41,59,0.72); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 10px 12px; font-family: 'JetBrains Mono', monospace; font-size: 0.76rem; color: #f8fafc; line-height: 1.7; }
    `;
    document.head.appendChild(s);
  }

  function mountMetalCorrosionLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="mcr3d-shell"><div class="mcr3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      // step: 0 = sedia (logam kusam di luar), 1 = digosok berkilat & dimasukkan ke tabung A & B,
      // 2 = agar-agar panas dituang, 3 = selepas 48 jam (selesai!)
      step: 0,
      polishing: false,
      polishProg: 0,
      pouring: false,
      pourProg: 0,
      timeSkipping: false,
      hours: 0, // 0 -> 48 jam
      feedback: {
        kind: "info",
        title: `Langkah 1: Gosok Paku Besi (Fe) &amp; Jalur Kuprum (Cu) <em class="bi-en-inline">Step 1: Clean Iron Nail (Fe) &amp; Copper Strip (Cu)</em>`,
        text: `Gosok paku besi dan jalur kuprum dengan kertas pasir sehingga permukaan berkilat (menyingkirkan lapisan oksida), lalu masukkan ke dalam Tabung Uji A dan Tabung Uji B.<span class="bi-en">Rub the iron nail and copper strip with sandpaper until shiny (to remove the oxide layer), then place them into Test Tube A and Test Tube B.</span>`
      }
    };

    container.innerHTML = `
      <div class="mcr3d-shell">
        <div class="mcr3d-head">
          <div>
            <span class="mcr3d-pill">Amali Wajib T5 Bab 1 • Simulasi 3D (SP 9.6.1 • Eksperimen 1D) <em class="bi-en-inline">Compulsory Practical F5 Ch.1 • Experiment 1D</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Kakisan Logam pada Kuprum dan Besi (Agar-agar Penunjuk)<span class="bi-en">Corrosion of Metals on Copper and Iron (Indicator Agar)</span></h3>
          </div>
          <div class="mcr3d-cam-bar">
            <button type="button" class="mcr3d-cam-btn active" data-cam="overview">🔬 Pandangan Penuh <em class="bi-en-inline">Full View</em></button>
            <button type="button" class="mcr3d-cam-btn" data-cam="tubeA">🔩 Zum Tabung A (Fe) <em class="bi-en-inline">Zoom Tube A</em></button>
            <button type="button" class="mcr3d-cam-btn" data-cam="tubeB">🟠 Zum Tabung B (Cu) <em class="bi-en-inline">Zoom Tube B</em></button>
          </div>
        </div>

        <div class="mcr3d-grid">
          <div class="mcr3d-stage" id="mcrStageWrap">
            <div class="mcr3d-badge-left" id="mcrBadgeLeft"></div>
            <div class="mcr3d-hud">
              <div style="font-size:0.62rem;color:#f9a8d4;font-weight:800;" id="mcrHudK">TEMPOH PEMERHATIAN / DURATION</div>
              <div id="mcrHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">0 Jam / 0 h (Sedia / Ready)</div>
            </div>
            <div class="mcr3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Ikut urutan KSSM: Gosok Logam → Tuang Agar-agar Panas (K₃[Fe(CN)₆] + Fenolftalein) → Langkau 48 Jam<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Follow KSSM sequence: Clean Metals → Pour Hot Agar (K₃[Fe(CN)₆] + Phenolphthalein) → Skip 48 Hours</span></div>
          </div>

          <div class="mcr3d-panel">
            <div class="mcr3d-steps" id="mcrStepTags"></div>
            <div id="mcrFeedbackSlot"></div>
            <div class="mcr3d-card" id="mcrActionCard"></div>
            <div class="mcr3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Ulang semula eksperimen kakisan logam<span class="bi-en">Restart metal corrosion experiment</span></span>
              <button type="button" id="mcrResetBtn" class="mcr3d-btn mcr3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="mcrSummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#mcrStageWrap");
    const badgeLeft = container.querySelector("#mcrBadgeLeft");
    const hudK = container.querySelector("#mcrHudK");
    const hudV = container.querySelector("#mcrHudV");
    const stepTags = container.querySelector("#mcrStepTags");
    const feedbackSlot = container.querySelector("#mcrFeedbackSlot");
    const actionCard = container.querySelector("#mcrActionCard");
    const summarySlot = container.querySelector("#mcrSummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.02);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 465);
    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 60);
    camera.position.set(...CAM_PRESETS.overview.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w0, h0);
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    stageWrap.insertBefore(renderer.domElement, stageWrap.firstChild);

    const envRT = APP.createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(...CAM_PRESETS.overview.target);
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 1.5;
    controls.maxDistance = 12.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.5, 8.8, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.45);
    rimLight.position.set(-5.0, 4.5, -3.5);
    scene.add(rimLight);

    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Rak Tabung Uji memegang Tabung Uji A (x = -1.05) & Tabung Uji B (x = +0.45)
    const rackGroup = new THREE.Group();
    rackGroup.position.set(-0.30, 0.0, 0.0);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.52, metalness: 0.25 });
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.10, 0.78), woodMat);
    rackBase.position.y = 0.05;
    rackBase.castShadow = true;
    rackBase.receiveShadow = true;
    rackGroup.add(rackBase);
    [-1.12, 0.0, 1.12].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.05, 14), woodMat);
      post.position.set(px, 0.56, -0.18);
      rackGroup.add(post);
    });
    const rackTopBar = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.07, 0.46), woodMat);
    rackTopBar.position.set(0, 1.06, -0.02);
    rackGroup.add(rackTopBar);
    scene.add(rackGroup);

    function createUprightTubeRig(tagName, posX) {
      const pivot = new THREE.Group();
      pivot.position.set(posX, 0.10, 0.0);
      const tt = APP.createInvertedTestTube(tagName);
      tt.group.rotation.z = Math.PI;
      tt.group.scale.setScalar(1.26);
      tt.group.position.set(0, 2.08, 0);
      tt.group.traverse((c) => {
        if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
          c.visible = false;
        }
      });
      pivot.add(tt.group);

      // Gel agar-agar panas kekuningan pucat lut cahaya (0 -> penuh menutupi logam)
      const agarMat = new THREE.MeshPhysicalMaterial({
        color: 0xfef9c3,
        roughness: 0.18,
        metalness: 0.0,
        transparent: true,
        opacity: 0.44,
        ior: 1.35,
        depthWrite: false
      });
      const agarCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.164, 1.38, 26), agarMat);
      agarCyl.position.set(0, 0.88, 0);
      agarCyl.visible = false;
      agarCyl.renderOrder = 3;
      pivot.add(agarCyl);

      const agarBot = new THREE.Mesh(
        new THREE.SphereGeometry(0.164, 22, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
        agarMat
      );
      agarBot.position.set(0, 0.19, 0);
      agarBot.visible = false;
      agarBot.renderOrder = 3;
      pivot.add(agarBot);

      const agarTop = new THREE.Mesh(
        new THREE.CircleGeometry(0.166, 24),
        new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.42, depthWrite: false })
      );
      agarTop.rotation.x = -Math.PI / 2;
      agarTop.position.set(0, 1.57, 0);
      agarTop.visible = false;
      agarTop.renderOrder = 4;
      pivot.add(agarTop);

      function setAgarLevel(frac) {
        const f = Math.max(0, Math.min(1, frac));
        const vis = f > 0.02;
        agarCyl.visible = vis;
        agarBot.visible = vis;
        agarTop.visible = vis;
        if (vis) {
          const h = Math.max(0.06, f * 1.38);
          agarCyl.scale.set(1, h / 1.38, 1);
          agarCyl.position.y = 0.19 + h / 2;
          agarTop.position.y = 0.19 + h;
        }
      }

      scene.add(pivot);
      return { pivot, setAgarLevel };
    }

    const tubeA = createUprightTubeRig("TabungA_Fe", -1.05);
    const tubeB = createUprightTubeRig("TabungB_Cu", 0.45);

    const lblA = APP.createLabelSign("Tabung Uji A / Test Tube A", "Paku Besi / Iron Nail (Fe)", {
      width: 1.24,
      height: 0.40,
      borderColor: "#38bdf8"
    });
    lblA.mesh.position.set(-1.05, 3.36, 0.0);
    scene.add(lblA.mesh);

    const lblB = APP.createLabelSign("Tabung Uji B / Test Tube B", "Jalur Kuprum / Copper Strip (Cu)", {
      width: 1.24,
      height: 0.40,
      borderColor: "#fb923c"
    });
    lblB.mesh.position.set(0.45, 3.36, 0.0);
    scene.add(lblB.mesh);

    // 2. Paku Besi (Fe) — bermula kusam di atas meja hadapan, digosok berkilat lalu masuk ke Tabung A
    const ironNail = new THREE.Group();
    const dullIronCol = new THREE.Color(0x52525b);
    const shinyIronCol = new THREE.Color(0xe2e8f0);
    const nailMat = new THREE.MeshStandardMaterial({
      color: dullIronCol.clone(),
      roughness: 0.85,
      metalness: 0.35
    });
    const nailShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.034, 0.92, 16), nailMat);
    nailShaft.position.y = 0.56;
    ironNail.add(nailShaft);
    const nailHead = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.082, 0.04, 18), nailMat);
    nailHead.position.y = 1.03;
    ironNail.add(nailHead);
    const nailTip = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.14, 16), nailMat);
    nailTip.rotation.x = Math.PI;
    nailTip.position.y = 0.04;
    ironNail.add(nailTip);
    scene.add(ironNail);

    // 3. Jalur Kuprum (Cu) — bermula sedikit pudar di meja hadapan, digosok berkilat lalu masuk ke Tabung B
    const copperStrip = new THREE.Group();
    const dullCuCol = new THREE.Color(0x7c3f26);
    const shinyCuCol = new THREE.Color(0xf97316);
    const cuMat = new THREE.MeshStandardMaterial({
      color: dullCuCol.clone(),
      roughness: 0.82,
      metalness: 0.42
    });
    const cuBlade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.028), cuMat);
    cuBlade.position.y = 0.56;
    copperStrip.add(cuBlade);
    scene.add(copperStrip);

    // 4. Kertas Pasir (animasi menggosok paku besi & jalur kuprum pada Langkah 1)
    const sandCanvas = document.createElement("canvas");
    sandCanvas.width = 128;
    sandCanvas.height = 128;
    const sctx = sandCanvas.getContext("2d");
    sctx.fillStyle = "#92400e";
    sctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 600; i++) {
      sctx.fillStyle = i % 2 === 0 ? "rgba(253,230,138,0.28)" : "rgba(69,26,3,0.35)";
      sctx.fillRect((i * 43) % 128, (i * 89) % 128, 2, 2);
    }
    const sandTex = new THREE.CanvasTexture(sandCanvas);
    const sandpaper = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.05, 0.34),
      new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.96 })
    );
    sandpaper.visible = false;
    scene.add(sandpaper);

    // 5. Tompok BIRU TUA (Fe²⁺ + K₃[Fe(CN)₆]) & Tompok MERAH JAMBU (OH⁻ + Fenolftalein) dalam Tabung A!
    const blueSpots = [];
    const blueSpotMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    });
    // Tompok biru tua tertumpu di kepala paku (y ~ 1.18) dan hujung tajam paku (y ~ 0.32) — kawasan tegasan anod!
    const blueCoords = [
      [0.03, 1.18, 0.04, 0.12],
      [-0.05, 1.12, -0.02, 0.105],
      [0.01, 1.24, -0.03, 0.095],
      [-0.02, 0.30, 0.04, 0.115],
      [0.05, 0.38, -0.03, 0.10],
      [0.0, 0.24, 0.0, 0.11]
    ];
    blueCoords.forEach(([bx, by, bz, br]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(br * 0.85, 16, 12), blueSpotMat);
      m.position.set(bx, by, bz);
      m.visible = false;
      m.renderOrder = 4;
      tubeA.pivot.add(m);
      blueSpots.push(m);
    });

    const pinkSpots = [];
    const pinkSpotMat = new THREE.MeshPhysicalMaterial({
      color: 0xec4899,
      emissive: 0xbe185d,
      emissiveIntensity: 0.42,
      roughness: 0.28,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    });
    // Tompok merah jambu (ion OH⁻) di bahagian tengah batang paku (kawasan katod)
    const pinkCoords = [
      [0.06, 0.72, 0.03, 0.11],
      [-0.06, 0.80, 0.04, 0.105],
      [0.03, 0.62, -0.05, 0.10],
      [-0.04, 0.90, -0.04, 0.095],
      [0.01, 0.76, 0.06, 0.09]
    ];
    pinkCoords.forEach(([px, py, pz, pr]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(pr * 0.85, 16, 12), pinkSpotMat);
      m.position.set(px, py, pz);
      m.visible = false;
      m.renderOrder = 4;
      tubeA.pivot.add(m);
      pinkSpots.push(m);
    });

    // 6. Bikar Agar-agar Panas (guna semula createBeaker) di sebelah kanan (x = 2.15)
    const BEAKER_HOME = new THREE.Vector3(2.15, 0.0, 0.15);
    const agarBeaker = APP.createBeaker("Agar-agar / Agar", "K₃[Fe(CN)₆]+Phen.", 0xfef08a);
    agarBeaker.group.position.copy(BEAKER_HOME);
    agarBeaker.setLiquidState(0.88, new THREE.Color(0xfef9c3), 0.56);
    scene.add(agarBeaker.group);

    // Aliran tuangan agar-agar panas semasa Langkah 2 (tinggi 1.60 berpusat di y = 1.77 -> y ∈ [0.97, 2.57])
    const pourStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.018, 1.60, 12),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.75 })
    );
    pourStream.visible = false;
    scene.add(pourStream);

    const lblBeaker = APP.createLabelSign("Agar-agar Panas / Hot Agar", "K₃[Fe(CN)₆] + Feno/Phen.", {
      width: 1.28,
      height: 0.40,
      borderColor: "#facc15"
    });
    lblBeaker.mesh.position.set(2.15, 0.21, 0.96);
    lblBeaker.mesh.rotation.x = -0.36;
    scene.add(lblBeaker.mesh);

    const lblIndicator = APP.createLabelSign("Penunjuk Ion / Ion Indicators", "Biru/Blue: Fe²⁺ | Pink: OH⁻", {
      width: 1.38,
      height: 0.40,
      borderColor: "#f472b6"
    });
    lblIndicator.mesh.position.set(2.15, 2.38, -0.45);
    scene.add(lblIndicator.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.74, side: "right" });
    autoHand.register(sandpaper, {
      offset: [0.18, 0.08, 0.04],
      rot: [0.15, 0.12, -0.18],
      pose: "grip",
      scale: 0.85,
      priority: 5,
      activeFn: () => state.polishing && state.polishProg < 0.62
    });
    autoHand.register(ironNail, {
      offset: [0.05, 0.86, 0.04],
      rot: [0.08, 0.15, 0.0],
      pose: "pinch",
      scale: 0.82,
      priority: 4,
      activeFn: () => state.polishing && state.polishProg >= 0.62
    });
    autoHand.register(agarBeaker.group, {
      offset: [0.46, 0.72, 0.06],
      rot: [0.10, 0.15, 0.14],
      pose: "grip",
      scale: 0.92,
      priority: 5,
      activeFn: () => state.pouring
    });

    // ======================== CAMERA LERP ========================
    let camLerp = null;
    function setCameraPreset(name) {
      const p = CAM_PRESETS[name];
      if (!p) return;
      camLerp = { pos: new THREE.Vector3(...p.pos), target: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".mcr3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === name);
      });
    }
    container.querySelectorAll(".mcr3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE HANDLERS ========================
    function resetAll() {
      state.step = 0;
      state.polishing = false;
      state.polishProg = 0;
      state.pouring = false;
      state.pourProg = 0;
      state.timeSkipping = false;
      state.hours = 0;
      state.feedback = {
        kind: "info",
        title: `Langkah 1: Gosok Paku Besi (Fe) &amp; Jalur Kuprum (Cu) <em class="bi-en-inline">Step 1: Clean Iron Nail (Fe) &amp; Copper Strip (Cu)</em>`,
        text: `Gosok paku besi dan jalur kuprum dengan kertas pasir sehingga berkilat, kemudian masukkan ke dalam Tabung Uji A (Fe) dan Tabung Uji B (Cu).<span class="bi-en">Rub the iron nail and copper strip with sandpaper until shiny, then place them into Test Tube A (Fe) and Test Tube B (Cu).</span>`
      };

      // Letak logam baring di atas meja hadapan pada mulanya (berpusat tepat pada x = -1.05 & x = +0.45 supaya kertas pasir menggosok logam)
      ironNail.position.set(-0.53, 0.09, 1.18);
      ironNail.rotation.set(0, 0, Math.PI / 2);
      copperStrip.position.set(1.01, 0.08, 1.18);
      copperStrip.rotation.set(0, 0, Math.PI / 2);
      nailMat.color.copy(dullIronCol);
      nailMat.roughness = 0.85;
      nailMat.metalness = 0.35;
      cuMat.color.copy(dullCuCol);
      cuMat.roughness = 0.82;
      cuMat.metalness = 0.42;
      sandpaper.visible = false;

      tubeA.setAgarLevel(0);
      tubeB.setAgarLevel(0);
      agarBeaker.group.position.copy(BEAKER_HOME);
      agarBeaker.group.rotation.set(0, 0, 0);
      agarBeaker.setLiquidState(0.88, new THREE.Color(0xfef9c3), 0.56);
      pourStream.visible = false;

      blueSpots.forEach((m) => { m.visible = false; m.scale.setScalar(0.1); });
      pinkSpots.forEach((m) => { m.visible = false; m.scale.setScalar(0.1); });
      blueSpotMat.opacity = 0;
      pinkSpotMat.opacity = 0;
      lblA.setText("Tabung Uji A / Test Tube A", "Paku Besi / Iron Nail (Fe)", "#38bdf8");
      lblB.setText("Tabung Uji B / Test Tube B", "Jalur Kuprum / Copper Strip (Cu)", "#fb923c");

      setCameraPreset("overview");
      renderUI();
    }

    function handleStep1Polish() {
      state.polishing = true;
      state.polishProg = 0;
      sandpaper.visible = true;
      autoHand.pulse(sandpaper, 1.0);
      state.feedback = {
        kind: "info",
        title: `Menggosok Paku Besi &amp; Jalur Kuprum dengan Kertas Pasir... <em class="bi-en-inline">Cleaning Iron Nail &amp; Copper Strip with Sandpaper...</em>`,
        text: `Lapisan oksida dan kotoran pada permukaan logam disingkirkan supaya permukaan logam bersih dan berkilat sebelum dimasukkan ke dalam tabung uji.<span class="bi-en">The oxide layer and impurities on the metal surfaces are removed so the metals are clean and shiny before placing them into the test tubes.</span>`
      };
      renderUI();
    }

    function handleStep2PourAgar() {
      state.pouring = true;
      state.pourProg = 0;
      autoHand.pulse(agarBeaker.group, 1.05);
      state.feedback = {
        kind: "info",
        title: `Menuang Larutan Agar-agar Panas (K₃[Fe(CN)₆] + Fenolftalein)... <em class="bi-en-inline">Pouring Hot Agar Solution (K₃[Fe(CN)₆] + Phenolphthalein)...</em>`,
        text: `Agar-agar panas mengandungi dua penunjuk kimia dituang ke dalam Tabung Uji A (Fe) dan Tabung Uji B (Cu) sehingga menutupi logam sepenuhnya.<span class="bi-en">Hot agar containing two chemical indicators is poured into Test Tube A (Fe) and Test Tube B (Cu) until the metals are completely immersed.</span>`
      };
      setCameraPreset("overview");
      renderUI();
    }

    function handleStep3Skip48h() {
      state.timeSkipping = true;
      state.hours = 0;
      blueSpots.forEach((m) => { m.visible = true; });
      pinkSpots.forEach((m) => { m.visible = true; });
      state.feedback = {
        kind: "info",
        title: `Melangkau Masa 48 Jam... <em class="bi-en-inline">Skipping 48 Hours...</em>`,
        text: `Perhatikan perubahan warna di dalam gel agar-agar bagi Tabung Uji A (Ferum) dan Tabung Uji B (Kuprum) selepas dibiarkan selama 2 hari.<span class="bi-en">Observe the colour changes inside the agar gel for Test Tube A (Iron) and Test Tube B (Copper) after being left aside for 2 days.</span>`
      };
      renderUI();
    }

    // ======================== UI RENDERING ========================
    function renderUI() {
      const stepsMeta = [
        { num: 1, label: `1. Gosok &amp; Isi <em class="bi-en-inline">Clean &amp; Place</em>` },
        { num: 2, label: `2. Tuang Agar-agar <em class="bi-en-inline">Pour Agar</em>` },
        { num: 3, label: `3. Selepas 48 Jam <em class="bi-en-inline">After 48 h</em>` }
      ];
      stepTags.innerHTML = stepsMeta
        .map((st) => {
          let cls = "";
          if (state.step >= st.num) cls = "done";
          else if (state.step === st.num - 1) cls = "active";
          return `<div class="mcr3d-step-tag ${cls}">${st.label}</div>`;
        })
        .join("");

      feedbackSlot.innerHTML = `
        <div class="mcr3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong><br/>${state.feedback.text}
        </div>
      `;

      badgeLeft.innerHTML = `
        <div style="font-weight:800;color:#7dd3fc;">Eksperimen 1D (SP 9.6.1) <em class="bi-en-inline">Exp. 1D</em></div>
        <div style="color:#cbd5e1;margin-top:2px;">Tabung A <em class="bi-en-inline">Tube A</em> (Fe): <strong>${state.step < 3 ? `Belum 48 Jam <em class="bi-en-inline">Before 48 h</em>` : `Tompok Biru Tua + Merah Jambu <em class="bi-en-inline">Dark Blue + Pink Spots</em>`}</strong></div>
        <div style="color:#cbd5e1;">Tabung B <em class="bi-en-inline">Tube B</em> (Cu): <strong>${state.step < 3 ? `Belum 48 Jam <em class="bi-en-inline">Before 48 h</em>` : `Tiada Perubahan Warna <em class="bi-en-inline">No Colour Change</em>`}</strong></div>
      `;

      if (state.step === 0) {
        actionCard.innerHTML = `
          <h4>Langkah 1: Gosok Logam &amp; Masukkan ke Tabung Uji<span class="bi-en">Step 1: Clean Metals &amp; Place in Test Tubes</span></h4>
          <p>Gosok <strong>paku besi (Fe)</strong> dan <strong>jalur kuprum (Cu)</strong> menggunakan kertas pasir hingga berkilat, kemudian masukkan ke dalam Tabung Uji A dan Tabung Uji B.<span class="bi-en">Clean the <strong>iron nail (Fe)</strong> and <strong>copper strip (Cu)</strong> with sandpaper until shiny, then place them into Test Tube A and Test Tube B.</span></p>
          <div class="mcr3d-btn-stack">
            <button type="button" id="mcrBtn1" class="mcr3d-btn mcr3d-btn-blue" ${state.polishing ? "disabled" : ""}>
              <span>${state.polishing ? `✨ Sedang Menggosok &amp; Memasukkan...<span class="bi-en">Cleaning &amp; Placing Metals...</span>` : `✨ Gosok dengan Kertas Pasir &amp; Masukkan ke Tabung A &amp; B<span class="bi-en">Clean with Sandpaper &amp; Place into Tubes A &amp; B</span>`}</span>
            </button>
          </div>
        `;
        actionCard.querySelector("#mcrBtn1").addEventListener("click", handleStep1Polish);
      } else if (state.step === 1) {
        actionCard.innerHTML = `
          <h4>Langkah 2: Tuang Agar-agar Panas Berpenunjuk<span class="bi-en">Step 2: Pour Hot Agar with Indicators</span></h4>
          <p>Tuang larutan <strong>agar-agar panas</strong> yang mengandungi larutan <strong>kalium heksasianoferat(III), K₃[Fe(CN)₆]</strong> dan <strong>fenolftalein</strong> daripada bikar ke dalam kedua-dua tabung uji.<span class="bi-en">Pour <strong>hot agar</strong> containing <strong>potassium hexacyanoferrate(III), K₃[Fe(CN)₆]</strong> and <strong>phenolphthalein</strong> from the beaker into both test tubes.</span></p>
          <div class="mcr3d-btn-stack">
            <button type="button" id="mcrBtn2" class="mcr3d-btn mcr3d-btn-amber" ${state.pouring ? "disabled" : ""}>
              <span>${state.pouring ? `🫗 Sedang Menuang Agar-agar...<span class="bi-en">Pouring Hot Agar...</span>` : `🫗 Tuang Agar-agar Panas (K₃[Fe(CN)₆] + Fenolftalein)<span class="bi-en">Pour Hot Agar (K₃[Fe(CN)₆] + Phenolphthalein)</span>`}</span>
            </button>
          </div>
        `;
        actionCard.querySelector("#mcrBtn2").addEventListener("click", handleStep2PourAgar);
      } else if (state.step === 2) {
        actionCard.innerHTML = `
          <h4>Langkah 3: Biarkan Selama 48 Jam &amp; Perhatikan<span class="bi-en">Step 3: Leave for 48 Hours &amp; Observe</span></h4>
          <p>Gel agar-agar telah menyejuk dan memejal (memerangkap warna penunjuk di sekitar permukaan logam). Klik butang di bawah untuk melihat pemerhatian selepas 48 jam!<span class="bi-en">The agar gel has cooled and solidified (trapping the indicator colours around the metal surfaces). Click the button below to observe after 48 hours!</span></p>
          <div class="mcr3d-btn-stack">
            <button type="button" id="mcrBtn3" class="mcr3d-btn mcr3d-btn-pink" ${state.timeSkipping ? "disabled" : ""}>
              <span>${state.timeSkipping ? `⏩ Masa Berlalu (0 → 48 Jam)...<span class="bi-en">Time Elapsing (0 → 48 Hours)...</span>` : `⏩ Langkau Masa (48 Jam)<span class="bi-en">Skip Time (48 Hours)</span>`}</span>
            </button>
          </div>
        `;
        actionCard.querySelector("#mcrBtn3").addEventListener("click", handleStep3Skip48h);
      } else {
        actionCard.innerHTML = `
          <h4>✅ Pemerhatian Selepas 48 Jam Lengkap!<span class="bi-en">Observations After 48 Hours Complete!</span></h4>
          <ul class="mcr3d-obs-list">
            <li><strong>Tabung Uji A (Paku Besi, Fe):</strong> Banyak <span style="color:#60a5fa;font-weight:800;">tompok biru tua</span> (ion <code>Fe²⁺</code>) dan <span style="color:#f472b6;font-weight:800;">tompok merah jambu</span> (ion <code>OH⁻</code>) → <strong>Besi berkarat (mengalami kakisan)</strong>.<span class="bi-en">Test Tube A (Iron Nail, Fe): Many dark blue spots (Fe²⁺ ions) and pink spots (OH⁻ ions) → Iron rusts (undergoes corrosion).</span></li>
            <li><strong>Tabung Uji B (Jalur Kuprum, Cu):</strong> <strong>Tiada warna biru tua atau merah jambu</strong> → <strong>Kuprum tidak terkakis</strong> kerana kuprum kurang elektropositif (E° lebih positif daripada Fe).<span class="bi-en">Test Tube B (Copper Strip, Cu): No dark blue or pink colouration → Copper does not corrode because copper is less electropositive (E° is more positive than Fe).</span></li>
          </ul>
          <div class="mcr3d-btn-stack">
            <button type="button" id="mcrZoomA" class="mcr3d-btn mcr3d-btn-blue"><span>🔍 Zum Dekat Tabung A (Tompok Biru &amp; Merah Jambu)<span class="bi-en">Close-up Tube A (Dark Blue &amp; Pink Spots)</span></span></button>
            <button type="button" id="mcrZoomB" class="mcr3d-btn mcr3d-btn-amber"><span>🔍 Zum Dekat Tabung B (Kuprum Bersih)<span class="bi-en">Close-up Tube B (Unchanged Copper)</span></span></button>
          </div>
        `;
        actionCard.querySelector("#mcrZoomA").addEventListener("click", () => setCameraPreset("tubeA"));
        actionCard.querySelector("#mcrZoomB").addEventListener("click", () => setCameraPreset("tubeB"));
      }

      if (state.step >= 3) {
        summarySlot.innerHTML = `
          <div class="mcr3d-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Rumusan Kakisan Logam pada Besi dan Kuprum (SP 9.6.1 • Eksperimen 1D)<span class="bi-en">Summary of Corrosion of Metals on Iron and Copper (SP 9.6.1 • Experiment 1D)</span></strong>
            <table class="mcr3d-table">
              <thead>
                <tr>
                  <th>Tabung Uji<span class="bi-en">Test Tube</span></th>
                  <th>Logam<span class="bi-en">Metal</span></th>
                  <th>Pemerhatian dalam Agar-agar (Selepas 48 Jam)<span class="bi-en">Observation in Agar (After 48 Hours)</span></th>
                  <th>Inferens &amp; Kesimpulan<span class="bi-en">Inference &amp; Conclusion</span></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Tabung Uji A</strong><span class="bi-en">Test Tube A</span></td>
                  <td>Paku Besi (<code>Fe</code>)<span class="bi-en">Iron Nail (Fe)</span></td>
                  <td>Tompok <strong>biru tua</strong> dan tompok <strong>merah jambu</strong> terbentuk di sekeliling paku besi.<span class="bi-en">Dark blue spots and pink spots are formed around the iron nail.</span></td>
                  <td>Besi mengalami <strong>kakisan (pengaratan)</strong> membentuk ion <code>Fe²⁺</code> (biru tua dengan <code>K₃[Fe(CN)₆]</code>) dan ion <code>OH⁻</code> (merah jambu dengan fenolftalein).<span class="bi-en">Iron undergoes corrosion (rusting) forming Fe²⁺ ions (dark blue with K₃[Fe(CN)₆]) and OH⁻ ions (pink with phenolphthalein).</span></td>
                </tr>
                <tr>
                  <td><strong>Tabung Uji B</strong><span class="bi-en">Test Tube B</span></td>
                  <td>Jalur Kuprum (<code>Cu</code>)<span class="bi-en">Copper Strip (Cu)</span></td>
                  <td><strong>Tiada warna biru tua</strong> dan <strong>tiada warna merah jambu</strong> terbentuk.<span class="bi-en">No dark blue colouration and no pink colouration are formed.</span></td>
                  <td>Kuprum <strong>tidak mengalami kakisan</strong> kerana kuprum kurang elektropositif (nilai keupayaan elektrod piawai E° = +0.34 V lebih positif berbanding Fe = −0.44 V).<span class="bi-en">Copper does not corrode because copper is less electropositive (standard electrode potential E° = +0.34 V is more positive than Fe = −0.44 V).</span></td>
                </tr>
              </tbody>
            </table>
            <div class="mcr3d-eq-box">
              <div><span style="color:#60a5fa;font-weight:800;">Setengah Persamaan Pengoksidaan (Anod — Pengaratan Besi) <em class="bi-en-inline">Oxidation Half-Equation (Anode — Rusting of Iron)</em>:</span> Fe(p/s) → Fe²⁺(ak/aq) + 2e⁻</div>
              <div><span style="color:#f472b6;font-weight:800;">Setengah Persamaan Penurunan (Katod — Oksigen &amp; Air) <em class="bi-en-inline">Reduction Half-Equation (Cathode — Oxygen &amp; Water)</em>:</span> O₂(g) + 2H₂O(ce/l) + 4e⁻ → 4OH⁻(ak/aq)</div>
              <div><span style="color:#fde68a;font-weight:800;">Persamaan Ion Keseluruhan <em class="bi-en-inline">Overall Ionic Equation</em>:</span> 2Fe(p/s) + O₂(g) + 2H₂O(ce/l) → 2Fe²⁺(ak/aq) + 4OH⁻(ak/aq)</div>
            </div>
            <div class="mcr3d-alert info" style="margin-top:10px;">
              <strong>💡 Peranan Bahan dalam Agar-agar <em class="bi-en-inline">Roles of Substances in Agar</em>:</strong><br/>
              • <strong>Kalium heksasianoferat(III), K₃[Fe(CN)₆]:</strong> Mengesan kehadiran ion <code>Fe²⁺</code> dengan menghasilkan <strong>warna biru tua</strong>.<span class="bi-en">Potassium hexacyanoferrate(III), K₃[Fe(CN)₆]: Detects the presence of Fe²⁺ ions by producing a dark blue colouration.</span>
              • <strong>Fenolftalein:</strong> Mengesan kehadiran ion hidroksida <code>OH⁻</code> (beralkali) dengan menghasilkan <strong>warna merah jambu</strong>.<span class="bi-en">Phenolphthalein: Detects the presence of hydroxide ions, OH⁻ (alkaline) by producing a pink colouration.</span>
              • <strong>Agar-agar:</strong> Memerangkap dan memperlahankan resapan ion supaya tompok warna dapat dilihat dengan jelas.<span class="bi-en">Agar: Traps and slows down the diffusion of ions so that the coloured spots can be observed clearly.</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#mcrResetBtn").addEventListener("click", resetAll);

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      // Animasi Langkah 1: gosok kertas pasir + kilatkan logam + masukkan ke tabung uji
      if (state.polishing) {
        state.polishProg = Math.min(1, state.polishProg + dt * 0.42);
        const p = state.polishProg;
        if (p < 0.62) {
          const kp = p / 0.62;
          // Gosok bergilir antara paku besi dan jalur kuprum
          const onIron = kp < 0.5;
          const localK = onIron ? kp * 2 : (kp - 0.5) * 2;
          const cx = onIron ? -1.05 : 0.45;
          sandpaper.visible = true;
          sandpaper.position.set(cx + Math.sin(elapsed * 28) * 0.24, 0.16, 1.18);
          if (onIron) {
            nailMat.color.copy(dullIronCol).lerp(shinyIronCol, localK);
            nailMat.roughness = 0.85 - localK * 0.65;
            nailMat.metalness = 0.35 + localK * 0.58;
          } else {
            nailMat.color.copy(shinyIronCol);
            nailMat.roughness = 0.20;
            nailMat.metalness = 0.93;
            cuMat.color.copy(dullCuCol).lerp(shinyCuCol, localK);
            cuMat.roughness = 0.82 - localK * 0.62;
            cuMat.metalness = 0.42 + localK * 0.50;
          }
        } else {
          // Angkat logam melengkung melepasi mulut tabung (y puncak = 2.48), kemudian turunkan menegak ke dasar (y = 0.16)
          sandpaper.visible = false;
          const dropK = (p - 0.62) / 0.38;
          if (dropK < 0.58) {
            const t1 = dropK / 0.58;
            const s1 = 1 - Math.pow(1 - t1, 3);
            const liftY = Math.sin(t1 * Math.PI * 0.5);
            ironNail.rotation.z = Math.PI / 2 * (1 - s1) - 0.08 * s1;
            ironNail.position.set(
              -0.53 + (-1.05 - (-0.53)) * s1,
              0.09 + (2.48 - 0.09) * liftY,
              1.18 * (1 - s1)
            );
            copperStrip.rotation.z = Math.PI / 2 * (1 - s1) + 0.06 * s1;
            copperStrip.position.set(
              1.01 + (0.45 - 1.01) * s1,
              0.08 + (2.48 - 0.08) * liftY,
              1.18 * (1 - s1)
            );
          } else {
            const t2 = (dropK - 0.58) / 0.42;
            const s2 = t2 * t2 * (3 - 2 * t2);
            ironNail.rotation.z = -0.08;
            ironNail.position.set(-1.05, 2.48 + (0.16 - 2.48) * s2, 0.0);
            copperStrip.rotation.z = 0.06;
            copperStrip.position.set(0.45, 2.48 + (0.16 - 2.48) * s2, 0.0);
          }
        }

        if (p >= 1) {
          state.polishing = false;
          state.step = 1;
          sandpaper.visible = false;
          ironNail.position.set(-1.05, 0.16, 0.0);
          ironNail.rotation.set(0, 0, -0.08);
          copperStrip.position.set(0.45, 0.16, 0.0);
          copperStrip.rotation.set(0, 0, 0.06);
          state.feedback = {
            kind: "success",
            title: `Logam Berkilat &amp; Dimasukkan ke Tabung A &amp; B <em class="bi-en-inline">Metals Cleaned &amp; Placed in Tubes A &amp; B</em>`,
            text: `Paku besi (Fe) berada di dalam Tabung Uji A dan jalur kuprum (Cu) di dalam Tabung Uji B. Seterusnya, tuang agar-agar panas berpenunjuk daripada bikar.<span class="bi-en">The iron nail (Fe) is in Test Tube A and the copper strip (Cu) is in Test Tube B. Next, pour the hot indicator agar from the beaker.</span>`
          };
          renderUI();
        }
      }

      // Animasi Langkah 2: tuang agar-agar panas dari bikar ke Tabung A lalu Tabung B
      if (state.pouring) {
        state.pourProg = Math.min(1, state.pourProg + dt * 0.36);
        const p = state.pourProg;
        if (p < 0.48) {
          const k = p / 0.48;
          agarBeaker.group.position.lerp(new THREE.Vector3(0.02, 2.02, 0.0), Math.min(1, dt * 6));
          agarBeaker.group.rotation.z = 0.62 * Math.sin(Math.min(1, k * 1.4) * Math.PI * 0.5);
          pourStream.visible = k > 0.22;
          pourStream.position.set(-1.05, 1.77, 0.0);
          tubeA.setAgarLevel(Math.max(0, (k - 0.22) / 0.78));
          agarBeaker.setLiquidState(0.88 - k * 0.32, new THREE.Color(0xfef9c3), 0.56);
        } else if (p < 0.90) {
          const k = (p - 0.48) / 0.42;
          agarBeaker.group.position.lerp(new THREE.Vector3(1.52, 2.02, 0.0), Math.min(1, dt * 6));
          agarBeaker.group.rotation.z = 0.62;
          pourStream.visible = k > 0.18;
          pourStream.position.set(0.45, 1.77, 0.0);
          tubeA.setAgarLevel(1);
          tubeB.setAgarLevel(Math.max(0, (k - 0.18) / 0.82));
          agarBeaker.setLiquidState(0.56 - k * 0.32, new THREE.Color(0xfef9c3), 0.56);
        } else {
          pourStream.visible = false;
          tubeB.setAgarLevel(1);
          agarBeaker.group.position.lerp(BEAKER_HOME, Math.min(1, dt * 7));
          agarBeaker.group.rotation.z *= 0.82;
        }

        if (p >= 1) {
          state.pouring = false;
          state.step = 2;
          pourStream.visible = false;
          agarBeaker.group.position.copy(BEAKER_HOME);
          agarBeaker.group.rotation.set(0, 0, 0);
          state.feedback = {
            kind: "success",
            title: `Agar-agar Panas (K₃[Fe(CN)₆] + Fenolftalein) Dituang! <em class="bi-en-inline">Hot Agar (K₃[Fe(CN)₆] + Phenolphthalein) Poured!</em>`,
            text: `Kedua-dua logam kini terendam dalam gel agar-agar berpenunjuk. Klik 'Langkau Masa (48 Jam)' untuk memerhatikan kesan kakisan!<span class="bi-en">Both metals are now immersed in the indicator agar gel. Click 'Skip Time (48 Hours)' to observe the corrosion effects!</span>`
          };
          renderUI();
        }
      }

      // Animasi Langkah 3: Langkau Masa 0 -> 48 jam
      if (state.timeSkipping) {
        state.hours = Math.min(48, state.hours + dt * 22);
        const f = state.hours / 48;
        blueSpotMat.opacity = f * 0.88;
        pinkSpotMat.opacity = f * 0.82;
        const sc = 0.2 + f * 0.88;
        blueSpots.forEach((m, idx) => {
          m.scale.setScalar(sc * (0.95 + Math.sin(elapsed * 2 + idx) * 0.04));
        });
        pinkSpots.forEach((m, idx) => {
          m.scale.setScalar(sc * (0.95 + Math.cos(elapsed * 2 + idx) * 0.04));
        });

        if (state.hours >= 48) {
          state.timeSkipping = false;
          state.step = 3;
          lblA.setText("Tabung A / Tube A (Fe)", "Biru/Blue Fe²⁺ + Pink OH⁻", "#60a5fa");
          lblB.setText("Tabung B / Tube B (Cu)", "Tiada Kakisan / No Corrosion", "#34d399");
          state.feedback = {
            kind: "success",
            title: `Selepas 48 Jam: Besi Berkarat, Kuprum Tidak Terkakis! <em class="bi-en-inline">After 48 Hours: Iron Rusts, Copper Does Not Corrode!</em>`,
            text: `Tabung A (Fe) menunjukkan tompok biru tua (Fe²⁺) &amp; tompok merah jambu (OH⁻) yang jelas. Tabung B (Cu) kekal jernih tanpa sebarang tompok warna!<span class="bi-en">Tube A (Fe) shows distinct dark blue spots (Fe²⁺) &amp; pink spots (OH⁻). Tube B (Cu) remains clear with no coloured spots!</span>`
          };
          setCameraPreset("tubeA");
          renderUI();
        }
      }

      // Kemas kini HUD masa
      if (state.hours <= 0.1) {
        hudK.textContent = "TEMPOH PEMERHATIAN / DURATION";
        hudV.textContent = state.step < 2 ? "0 Jam / 0 h (Penyediaan / Setup)" : "0 Jam / 0 h (Gel Sedia / Gel Ready)";
      } else {
        hudK.textContent = state.hours >= 48 ? "SELEPAS 2 HARI / AFTER 2 DAYS • SELESAI" : "MELANGKAU MASA / SKIPPING TIME...";
        hudV.textContent = `${Math.round(state.hours)} Jam / ${Math.round(state.hours)} h`;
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
      const h = Math.max(300, stageWrap.clientHeight || 465);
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

  global.KIMIA_METAL_CORROSION_3D = {
    mountMetalCorrosionLab3D
  };
})(window);
