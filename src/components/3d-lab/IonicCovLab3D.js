/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T4 Bab 5 (SP 5.7.1)
   Eksperimen 5.1: Membandingkan Sifat Fizik Sebatian Ion (PbBr₂ / MgCl₂) & Sebatian Kovalen (Naftalena)
   Prosedur KSSM (Bahagian A & B):
     1. Uji Kekonduksian Pepejal (Suis Hidup — PbBr₂ & Naftalena)
     2. Matikan Suis & Panaskan (Banding Takat Lebur: Naftalena 80 °C vs PbBr₂ 373 °C)
     3. Uji Kekonduksian Leburan (Suis Hidup — Mentol PbBr₂ nyala, gas Br₂ perang di anod & Pb di katod)
     4. Uji Keterlarutan (MgCl₂ & Naftalena dalam Air Suling vs Sikloheksana)
   Lengkap dengan wayar penyambung litar penuh, penunjuk aliran arus, rak tabung uji & label 3D.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.35, 3.25, 7.65], target: [0.35, 1.52, 0.15] },
    meter: { pos: [-0.55, 2.05, 4.55], target: [-0.55, 0.92, 1.15] },
    solubility: { pos: [2.72, 1.72, 3.28], target: [2.98, 1.05, 0.15] }
  };

  function injectStyles() {
    if (document.getElementById("ic3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ic3d-styles";
    s.textContent = `
      .i3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.25); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .i3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .i3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(245,158,11,0.16); border: 1px solid rgba(250,204,21,0.48); color: #fde68a; }
      .i3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .i3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .i3d-cam-btn.active { background: linear-gradient(135deg,#2563eb,#1d4ed8); border-color: #60a5fa; color: #fff; }
      .i3d-stepper { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 6px; margin-bottom: 12px; }
      @media (max-width:720px){ .i3d-stepper { grid-template-columns: repeat(2,minmax(0,1fr)); } }
      .i3d-chip { display: flex; align-items: center; gap: 6px; padding: 7px 8px; border-radius: 10px; background: rgba(15,23,42,0.72); border: 1px solid rgba(148,163,184,0.2); font-size: 0.72rem; color: #94a3b8; }
      .i3d-chip.active { background: rgba(37,99,235,0.22); border-color: #60a5fa; color: #f8fafc; font-weight: 700; }
      .i3d-chip.done { background: rgba(16,185,129,0.14); border-color: rgba(52,211,153,0.45); color: #a7f3d0; }
      .i3d-grid { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(305px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .i3d-grid { grid-template-columns: 1fr; } }
      .i3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 25%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .i3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .i3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(250,204,21,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; }
      .i3d-hood-badge { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.86); border: 1px solid rgba(248,113,113,0.45); border-radius: 9px; padding: 5px 9px; font-size: 0.68rem; color: #fecaca; font-weight: 700; pointer-events: none; }
      .i3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .i3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .i3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .i3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .i3d-card p { margin: 0; font-size: 0.79rem; color: #cbd5e1; line-height: 1.46; }
      .i3d-btn { border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.8rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .i3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .i3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .i3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .i3d-btn-rose { background: linear-gradient(135deg,#e11d48,#f43f5e); color: #fff; }
      .i3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .i3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .i3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .i3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .i3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .i3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .i3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .i3d-table th, .i3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 7px; text-align: left; }
      .i3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
      .i3d-summary { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
    `;
    document.head.appendChild(s);
  }

  function makeSignMesh(title, subtitle, borderColor, w = 1.25, h = 0.38) {
    return APP.createLabelSign(title, subtitle || "", {
      width: w,
      height: h,
      borderColor: borderColor || "#38bdf8"
    }).mesh;
  }

  function mountIonicCovLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="i3d-shell"><div class="i3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      step: 1, // 1..4
      solidTested: false,
      heating: false,
      tempC: 28,
      naphMelted: false,
      pbbr2Melted: false,
      moltenTested: false,
      solubilityShaking: false,
      solShakeT: 0,
      solubilityDone: false
    };

    container.innerHTML = `
      <div class="i3d-shell">
        <div class="i3d-head">
          <div>
            <span class="i3d-pill">Eksperimen Wajib 5.1 • T4 Bab 5 (SP 5.7.1) <em class="bi-en-inline">Compulsory Experiment 5.1 • F4 Ch. 5</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Perbandingan Sifat Sebatian Ion (PbBr₂ / MgCl₂) vs Sebatian Kovalen (Naftalena)<span class="bi-en">Comparison of Properties of Ionic Compounds (PbBr₂ / MgCl₂) vs Covalent Compound (Naphthalene)</span></h3>
          </div>
          <div class="i3d-cam-bar">
            <button type="button" class="i3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="i3d-cam-btn" data-cam="meter">💡 Zum Litar &amp; Mentol <em class="bi-en-inline">Zoom Circuit &amp; Bulbs</em></button>
            <button type="button" class="i3d-cam-btn" data-cam="solubility">🧪 Zum Keterlarutan <em class="bi-en-inline">Zoom Solubility</em></button>
          </div>
        </div>

        <div class="i3d-stepper" id="i3Stepper">
          <div class="i3d-chip active" data-s="1">1. Uji Pepejal <em class="bi-en-inline">Test Solid</em></div>
          <div class="i3d-chip" data-s="2">2. Matikan Suis &amp; Panas <em class="bi-en-inline">Switch Off &amp; Heat</em></div>
          <div class="i3d-chip" data-s="3">3. Uji Leburan <em class="bi-en-inline">Test Molten</em></div>
          <div class="i3d-chip" data-s="4">4. Keterlarutan <em class="bi-en-inline">Solubility</em></div>
        </div>

        <div class="i3d-grid">
          <div class="i3d-stage" id="i3StageWrap">
            <div class="i3d-hood-badge">🛡️ Kebuk Wasap Aktif (Gas Br₂ Beracun) <em class="bi-en-inline">Fume Chamber Active (Toxic Br₂ Gas)</em></div>
            <div class="i3d-hud">
              <div style="font-size:0.63rem;color:#fde68a;font-weight:800;">AMMETER PbBr₂ • NAFTALENA <em class="bi-en-inline">NAPHTHALENE</em></div>
              <div id="i3HudVal" style="font-family:'JetBrains Mono',monospace;font-size:0.94rem;font-weight:800;color:#f8fafc;">0.00 A | 0.00 A</div>
              <div id="i3HudTemp" style="font-size:0.72rem;color:#7dd3fc;font-weight:700;">Suhu / Temp: 28 °C (Pepejal / Solid)</div>
            </div>
            <div class="i3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik suis pisau 3D atau butang panel untuk mengawal litar <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Click the 3D knife switch or panel buttons to control circuit</em></div>
          </div>

          <div class="i3d-panel">
            <div id="i3FeedbackSlot"></div>
            <div class="i3d-card" id="i3ActionCard"></div>
            <div class="i3d-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <h4 style="margin:0;font-size:0.84rem;color:#7dd3fc;">KEPUTUSAN EKSPERIMEN 5.1 <em class="bi-en-inline">EXPERIMENT 5.1 RESULTS</em></h4>
                <button type="button" id="i3ResetBtn" class="i3d-btn i3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <table class="i3d-table">
                <thead><tr><th>Ujian<span class="bi-en">Test</span></th><th>Sebatian Ion (PbBr₂ / MgCl₂)<span class="bi-en">Ionic Compound</span></th><th>Kovalen (Naftalena)<span class="bi-en">Covalent (Naphthalene)</span></th></tr></thead>
                <tbody id="i3MiniBody"></tbody>
              </table>
            </div>
          </div>
        </div>
        <div id="i3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#i3StageWrap");
    const hudVal = container.querySelector("#i3HudVal");
    const hudTemp = container.querySelector("#i3HudTemp");
    const feedbackSlot = container.querySelector("#i3FeedbackSlot");
    const actionCard = container.querySelector("#i3ActionCard");
    const miniBody = container.querySelector("#i3MiniBody");
    const summarySlot = container.querySelector("#i3SummarySlot");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.022);

    const w0 = Math.max(300, stageWrap.clientWidth || 560), h0 = Math.max(320, stageWrap.clientHeight || 470);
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

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyL = new THREE.DirectionalLight(0xffffff, 1.38);
    keyL.position.set(4.5, 8.5, 5.5);
    keyL.castShadow = true;
    scene.add(keyL);
    scene.add(APP.createLabBench());

    // ======================== STESEN 1 (Kiri): PbBr₂ ========================
    const X1 = -2.35, X2 = 0.20, Z_ST = -0.35;

    const tripod1 = APP.createTripodAndGauze(); tripod1.setGauzeVisible(false);
    tripod1.group.position.set(X1, 0, Z_ST);
    scene.add(tripod1.group);
    const burner1 = APP.createBunsenBurner();
    burner1.group.position.set(X1, 0, Z_ST); burner1.group.scale.setScalar(0.74);
    scene.add(burner1.group);
    const cruc1 = APP.createCrucibleAndTriangle();
    cruc1.group.position.set(X1, tripod1.ringY, Z_ST);
    scene.add(cruc1.group);
    const el1a = APP.createCarbonElectrode("anode");
    el1a.group.position.set(X1 - 0.17, tripod1.ringY + 0.15, Z_ST);
    el1a.group.scale.setScalar(0.80);
    scene.add(el1a.group);
    const el1b = APP.createCarbonElectrode("cathode");
    el1b.group.position.set(X1 + 0.17, tripod1.ringY + 0.15, Z_ST);
    el1b.group.scale.setScalar(0.80);
    scene.add(el1b.group);

    const lblSt1 = makeSignMesh("PbBr₂ (Sebatian Ion / Ionic)", "Takat Lebur / M.P.: 373 °C", "#f59e0b", 1.56, 0.44);
    lblSt1.position.set(X1, 3.62, Z_ST);
    scene.add(lblSt1);

    // Wasap gas bromin perang (Br₂) di anod PbBr₂ semasa leburan mengkonduksi
    const br2Fumes = [];
    const fumeGeo = new THREE.SphereGeometry(0.085, 10, 8);
    for (let i = 0; i < 14; i++) {
      const fMat = new THREE.MeshBasicMaterial({ color: 0xb45309, transparent: true, opacity: 0, depthWrite: false });
      const fm = new THREE.Mesh(fumeGeo, fMat);
      fm.visible = false;
      scene.add(fm);
      br2Fumes.push({ mesh: fm, phase: i / 14, ang: i * 1.4 });
    }

    // ======================== STESEN 2 (Tengah): Naftalena ========================
    const tripod2 = APP.createTripodAndGauze(); tripod2.setGauzeVisible(false);
    tripod2.group.position.set(X2, 0, Z_ST);
    scene.add(tripod2.group);
    const burner2 = APP.createBunsenBurner();
    burner2.group.position.set(X2, 0, Z_ST); burner2.group.scale.setScalar(0.74);
    scene.add(burner2.group);
    const cruc2 = APP.createCrucibleAndTriangle();
    cruc2.group.position.set(X2, tripod2.ringY, Z_ST);
    scene.add(cruc2.group);
    const el2a = APP.createCarbonElectrode("anode");
    el2a.group.position.set(X2 - 0.17, tripod2.ringY + 0.15, Z_ST);
    el2a.group.scale.setScalar(0.80);
    scene.add(el2a.group);
    const el2b = APP.createCarbonElectrode("cathode");
    el2b.group.position.set(X2 + 0.17, tripod2.ringY + 0.15, Z_ST);
    el2b.group.scale.setScalar(0.80);
    scene.add(el2b.group);

    const lblSt2 = makeSignMesh("Naftalena / Naphthalene", "Takat Lebur / M.P.: 80 °C", "#38bdf8", 1.56, 0.44);
    lblSt2.position.set(X2, 3.62, Z_ST);
    scene.add(lblSt2);

    // ======================== BARISAN LITAR HADAPAN (MENTOL, AMMETER, BATERI & SUIS) ========================
    const ammeter = APP.createAmmeter();
    ammeter.group.position.set(-1.22, 0.0, 1.45);
    ammeter.group.scale.setScalar(0.68);
    scene.add(ammeter.group);

    const batSw = APP.createBatteryAndSwitch();
    batSw.group.position.set(0.18, 0.0, 1.55);
    batSw.group.scale.setScalar(0.64);
    scene.add(batSw.group);

    // Pemegang mentol 3D dengan 2 terminal tembaga fizikal untuk sambungan wayar
    function makeBulb(x, z, labelTxt, accentHex) {
      const g = new THREE.Group();
      g.position.set(x, 0.0, z);
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.07, 0.42),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.2 })
      );
      board.position.y = 0.035;
      board.castShadow = true;
      g.add(board);

      const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.28, metalness: 0.88 });
      const termL = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.12, 14), brassMat);
      termL.position.set(-0.22, 0.10, 0);
      g.add(termL);
      const termR = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.12, 14), brassMat);
      termR.position.set(0.22, 0.10, 0);
      g.add(termR);

      const socket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.15, 0.16, 18),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.35, metalness: 0.78 })
      );
      socket.position.y = 0.15;
      g.add(socket);

      const glassMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: new THREE.Color(0xfacc15),
        emissiveIntensity: 0,
        roughness: 0.14,
        transparent: true,
        opacity: 0.88
      });
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.21, 22, 18), glassMat);
      orb.position.y = 0.40;
      g.add(orb);

      const filament = new THREE.Mesh(
        new THREE.TorusGeometry(0.055, 0.01, 8, 16, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x94a3b8 })
      );
      filament.position.y = 0.37;
      g.add(filament);

      const pl = new THREE.PointLight(0xfde047, 0, 4.8);
      pl.position.y = 0.42;
      g.add(pl);

      const lbl = makeSignMesh(labelTxt, "", accentHex, 0.86, 0.24);
      lbl.position.set(0, 0.14, 0.30);
      lbl.rotation.x = -0.52;
      g.add(lbl);

      scene.add(g);
      return {
        group: g,
        leftTermLocal: new THREE.Vector3(-0.22, 0.13, 0),
        rightTermLocal: new THREE.Vector3(0.22, 0.13, 0),
        setLit: (on) => {
          glassMat.emissiveIntensity = on ? 2.5 : 0;
          filament.material.color.setHex(on ? 0xffffff : 0x94a3b8);
          pl.intensity = on ? 2.8 : 0;
        }
      };
    }

    const bulbIonic = makeBulb(-2.35, 1.52, "Mentol PbBr₂ / Bulb", "#f59e0b");
    const bulbCov = makeBulb(1.22, 1.52, "Mentol Naft. / Naphth.", "#38bdf8");

    // ======================== WAYAR PENYAMBUNG LITAR PENUH (8 WAYAR) ========================
    scene.updateMatrixWorld(true);
    const toWorld = (obj, localVec) => localVec.clone().applyMatrix4(obj.group.matrixWorld);

    const pBatPos = toWorld(batSw, batSw.batPosLocal);
    const pBatNeg = toWorld(batSw, batSw.batNegLocal);
    const pSwLeft = toWorld(batSw, batSw.swLeftLocal);
    const pSwRight = toWorld(batSw, batSw.swRightLocal);
    const pAmmPos = toWorld(ammeter, ammeter.posTermLocal);
    const pAmmNeg = toWorld(ammeter, ammeter.negTermLocal);
    const pBulb1L = toWorld(bulbIonic, bulbIonic.leftTermLocal);
    const pBulb1R = toWorld(bulbIonic, bulbIonic.rightTermLocal);
    const pBulb2L = toWorld(bulbCov, bulbCov.leftTermLocal);
    const pBulb2R = toWorld(bulbCov, bulbCov.rightTermLocal);
    const pEl1A = toWorld(el1a, el1a.wireAttachLocal);
    const pEl1B = toWorld(el1b, el1b.wireAttachLocal);
    const pEl2A = toWorld(el2a, el2a.wireAttachLocal);
    const pEl2B = toWorld(el2b, el2b.wireAttachLocal);

    const V = (x, y, z) => new THREE.Vector3(x, y, z);

    // Wayar 0: Bateri (+) -> Suis Kanan (Merah)
    const w0Pts = [pBatPos, V(0.72, 0.18, 1.38), V(0.66, 0.18, 1.84), pSwRight];
    scene.add(APP.createWireTube(w0Pts, 0xdc2626, 0.028));

    // Litar 1 (PbBr₂): Suis Kiri -> Mentol PbBr₂ -> Anod (+) -> Katod (−) -> Ammeter (+ ke −) -> Bateri (−)
    const w1aPts = [pSwLeft, V(-0.42, 0.10, 2.16), V(-1.62, 0.10, 2.14), V(-2.06, 0.12, 1.80), pBulb1R];
    const w1bPts = [pBulb1L, V(-3.12, 0.32, 1.28), V(-3.54, 1.55, 0.56), V(-3.36, 3.12, -0.18), pEl1A];
    const w1cPts = [pEl1B, V(-1.58, 3.18, -0.18), V(-1.44, 1.62, 0.58), V(-1.46, 0.42, 1.56), pAmmPos];
    const w1dPts = [pAmmNeg, V(-0.62, 0.14, 1.72), V(-0.44, 0.16, 1.34), pBatNeg];
    scene.add(APP.createWireTube(w1aPts, 0xdc2626, 0.028));
    scene.add(APP.createWireTube(w1bPts, 0xef4444, 0.028));
    scene.add(APP.createWireTube(w1cPts, 0x2563eb, 0.028));
    scene.add(APP.createWireTube(w1dPts, 0x1e293b, 0.028));

    // Litar 2 (Naftalena — selari daripada Suis Kiri & Bateri −): Suis Kiri -> Anod (+) -> Katod (−) -> Mentol Naftalena -> Bateri (−)
    const w2aPts = [pSwLeft, V(-0.34, 0.32, 1.66), V(-0.48, 1.48, 0.72), V(-0.52, 3.16, -0.18), pEl2A];
    const w2bPts = [pEl2B, V(1.02, 3.16, -0.18), V(1.46, 1.68, 0.56), V(1.54, 0.42, 1.24), pBulb2R];
    const w2cPts = [pBulb2L, V(0.84, 0.12, 1.12), V(0.32, 0.10, 0.86), V(-0.18, 0.14, 0.94), pBatNeg];
    scene.add(APP.createWireTube(w2aPts, 0xdc2626, 0.025));
    scene.add(APP.createWireTube(w2bPts, 0x2563eb, 0.025));
    scene.add(APP.createWireTube(w2cPts, 0x1e293b, 0.025));

    // Penunjuk aliran arus elektrik (butiran kuning bercahaya bergerak di sepanjang Litar 1 apabila leburan PbBr₂ mengkonduksi)
    const ionicCurves = [
      new THREE.CatmullRomCurve3(w0Pts),
      new THREE.CatmullRomCurve3(w1aPts),
      new THREE.CatmullRomCurve3(w1bPts),
      new THREE.CatmullRomCurve3(w1cPts),
      new THREE.CatmullRomCurve3(w1dPts)
    ];
    const currentBeads = [];
    const beadGeo = new THREE.SphereGeometry(0.044, 10, 8);
    const beadMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    ionicCurves.forEach((curve, ci) => {
      const count = ci === 0 || ci === 4 ? 2 : 4;
      for (let k = 0; k < count; k++) {
        const bm = new THREE.Mesh(beadGeo, beadMat);
        bm.visible = false;
        scene.add(bm);
        currentBeads.push({ mesh: bm, curve, offset: k / count });
      }
    });

    // ======================== STESEN 3 (Kanan): RAK 4 TABUNG UJI KETERLARUTAN (Eksp 5.1) ========================
    const rackGroup = new THREE.Group();
    rackGroup.position.set(2.98, 0.0, 0.15);
    rackGroup.rotation.y = -0.28;
    scene.add(rackGroup);

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65, metalness: 0.08 });
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.18, 0.62), woodMat);
    rackBase.position.y = 0.09;
    rackBase.castShadow = true;
    rackBase.receiveShadow = true;
    rackGroup.add(rackBase);

    for (const px of [-1.08, 1.08]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.02, 0.14), woodMat);
      post.position.set(px, 0.64, 0);
      post.castShadow = true;
      rackGroup.add(post);
    }
    for (const rz of [-0.19, 0.19]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.08, 0.07), woodMat);
      rail.position.set(0, 1.12, rz);
      rackGroup.add(rail);
    }

    function makeSolTube(localX, liqHex, topLabel, botLabel, borderCol) {
      const grp = new THREE.Group();
      grp.position.set(localX, 0.18, 0);

      const t = APP.createInvertedTestTube();
      t.group.rotation.z = Math.PI;
      t.group.scale.setScalar(1.02);
      t.group.position.set(0, 1.72, 0);
      t.group.traverse((c) => {
        if (c.isMesh && c.geometry && (c.geometry.type === "CylinderGeometry" || c.geometry.type === "CircleGeometry")) {
          c.visible = false;
        }
      });
      grp.add(t.group);

      const lMat = new THREE.MeshPhysicalMaterial({ color: liqHex, roughness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
      const lMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.126, 0.122, 0.78, 22), lMat);
      lMesh.position.y = 0.50;
      lMesh.renderOrder = 3;
      grp.add(lMesh);

      const solidGroup = new THREE.Group();
      const sMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
      for (let i = 0; i < 4; i++) {
        const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.052, 0), sMat);
        const a = (i / 4) * Math.PI * 2;
        s.position.set(Math.cos(a) * 0.042, 0.17 + (i % 2) * 0.025, Math.sin(a) * 0.042);
        solidGroup.add(s);
      }
      grp.add(solidGroup);
      rackGroup.add(grp);

      const tag = makeSignMesh(topLabel, botLabel, borderCol, 0.54, 0.18);
      tag.position.set(localX, 0.095, 0.315);
      rackGroup.add(tag);

      return { group: grp, solidGroup, baseX: localX };
    }

    const solWaterIonic = makeSolTube(-0.81, 0xbae6fd, "MgCl₂", "+ Air/Water", "#38bdf8");
    const solOrgIonic = makeSolTube(-0.27, 0xfef3c7, "MgCl₂", "+ Siklo./Cyclo.", "#f59e0b");
    const solWaterCov = makeSolTube(0.27, 0xbae6fd, "Naft./Naphth.", "+ Air/Water", "#38bdf8");
    const solOrgCov = makeSolTube(0.81, 0xfef3c7, "Naft./Naphth.", "+ Siklo./Cyclo.", "#f59e0b");
    const solTubes = [solWaterIonic, solOrgIonic, solWaterCov, solOrgCov];

    const lblRack = makeSignMesh("Ujian Keterlarutan / Solubility Test", "Air Suling vs Sikloheksana / Water vs Cyclohexane", "#34d399", 1.82, 0.42);
    lblRack.position.set(0, 2.26, 0);
    rackGroup.add(lblRack);

    // ======================== TANGAN MAKMAL BERSARUNG TANGAN 3D ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(solOrgCov.group, {
      offset: [0.16, 1.24, 0.08],
      rot: [0.08, 0.16, -0.06],
      pose: "grip",
      priority: 2,
      activeFn: () => state.solubilityShaking
    });

    // ======================== KAMERA & INTERAKSI KLIK SUIS 3D ========================
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key];
      if (!p) return;
      camLerp = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...p.pos), fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...p.target), t: 0 };
      container.querySelectorAll(".i3d-cam-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-cam") === key));
    }
    container.querySelectorAll(".i3d-cam-btn").forEach((b) => b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam"))));

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let ptrDown = null;

    function triggerSwitchAction() {
      if (state.step === 1 && !state.solidTested) {
        runStep1TestSolid();
      } else if (state.step === 3 && !state.moltenTested) {
        runStep3TestMolten();
      }
    }

    const onPointerDown = (e) => { ptrDown = { x: e.clientX, y: e.clientY }; };
    const onPointerUp = (e) => {
      if (!ptrDown) return;
      const dx = e.clientX - ptrDown.x, dy = e.clientY - ptrDown.y;
      ptrDown = null;
      if (Math.hypot(dx, dy) > 8) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(batSw.switchHitObject, true);
      if (hits.length > 0) triggerSwitchAction();
    };
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="i3d-alert ${type}">${html}</div>` : "";
    }

    function runStep1TestSolid() {
      state.solidTested = true;
      batSw.setSwitchClosed(true);
      autoHand.pulse(batSw.switchHitObject, 1.25, { offset: [0.36, 0.34, 0.08], rot: [0.16, 0.14, -0.22], pose: "press" });
      ammeter.setTargetCurrent(0.0);
      bulbIonic.setLit(false);
      bulbCov.setLit(false);
      setCameraPreset("meter");
      setFeedback("info", "⚡ <strong>Keadaan Pepejal (Langkah 3 Prosedur):</strong> Suis dihidupkan, tetapi kedua-dua mentol <strong>TIDAK menyala (0.00 A)</strong>. Ion Pb²⁺ dan Br⁻ terikat pada kedudukan tetap dalam kekisi pepejal; naftalena pula terdiri daripada molekul neutral.<span class=\"bi-en\"><strong>Solid State (Procedure Step 3):</strong> The switch is closed, but both bulbs <strong>DO NOT light up (0.00 A)</strong>. Pb²⁺ and Br⁻ ions are held in fixed positions in the solid lattice; naphthalene consists of neutral molecules.</span>");
      renderUI();
    }

    function runStep3TestMolten() {
      state.moltenTested = true;
      batSw.setSwitchClosed(true);
      autoHand.pulse(batSw.switchHitObject, 1.25, { offset: [0.36, 0.34, 0.08], rot: [0.16, 0.14, -0.22], pose: "press" });
      ammeter.setTargetCurrent(1.45);
      bulbIonic.setLit(true);
      bulbCov.setLit(false);
      hudVal.textContent = "1.45 A | 0.00 A";
      setCameraPreset("meter");
      setFeedback("success", "💡 <strong>Keadaan Leburan (Langkah 5 Prosedur):</strong> Mentol <strong>PbBr₂ menyala terang (1.45 A)</strong> kerana ion Pb²⁺ &amp; Br⁻ bebas bergerak (gas perang Br₂ di anod &amp; globul Pb kelabu di katod). Leburan <strong>Naftalena kekal padam (0.00 A)</strong> kerana terdiri daripada molekul neutral.<span class=\"bi-en\"><strong>Molten State (Procedure Step 5):</strong> The <strong>PbBr₂ bulb lights up brightly (1.45 A)</strong> because Pb²⁺ &amp; Br⁻ ions move freely (brown Br₂ gas at the anode &amp; grey Pb globules at the cathode). Molten <strong>Naphthalene stays unlit (0.00 A)</strong> as it consists of neutral molecules.</span>");
      renderUI();
    }

    function renderUI() {
      container.querySelectorAll("#i3Stepper .i3d-chip").forEach((c) => {
        const s = Number(c.getAttribute("data-s"));
        c.classList.toggle("active", s === state.step);
        c.classList.toggle("done", s < state.step || (s === 4 && state.solubilityDone));
      });

      batSw.setHighlight((state.step === 1 && !state.solidTested) || (state.step === 3 && !state.moltenTested));

      miniBody.innerHTML = `
        <tr><td>Kekonduksian Pepejal<span class="bi-en">Solid Conductivity</span></td><td>${state.solidTested ? "Mentol padam (0.00 A)<span class=\"bi-en\">Bulb off (0.00 A)</span>" : "—"}</td><td>${state.solidTested ? "Mentol padam (0.00 A)<span class=\"bi-en\">Bulb off (0.00 A)</span>" : "—"}</td></tr>
        <tr><td>Takat Lebur<span class="bi-en">Melting Point</span></td><td style="color:${state.pbbr2Melted ? "#fde047" : "#94a3b8"};">${state.pbbr2Melted ? "Tinggi (PbBr₂ 373 °C / MgCl₂ 714 °C)<span class=\"bi-en\">High (PbBr₂ 373 °C / MgCl₂ 714 °C)</span>" : "—"}</td><td style="color:${state.naphMelted ? "#7dd3fc" : "#94a3b8"};">${state.naphMelted ? "Rendah (Naftalena 80 °C — cepat lebur)<span class=\"bi-en\">Low (Naphthalene 80 °C — melts quickly)</span>" : "—"}</td></tr>
        <tr><td>Kekonduksian Leburan<span class="bi-en">Molten Conductivity</span></td><td style="color:${state.moltenTested ? "#6ee7b7" : "#94a3b8"};">${state.moltenTested ? "Mentol menyala terang (1.45 A)<span class=\"bi-en\">Bulb lights up brightly (1.45 A)</span>" : "—"}</td><td>${state.moltenTested ? "Mentol padam (0.00 A)<span class=\"bi-en\">Bulb off (0.00 A)</span>" : "—"}</td></tr>
        <tr><td>Keterlarutan (Bahagian B)<span class="bi-en">Solubility (Part B)</span></td><td>${state.solubilityDone ? "MgCl₂ larut dlm air, tak larut sikloheksana<span class=\"bi-en\">MgCl₂ soluble in water, insoluble in cyclohexane</span>" : "—"}</td><td>${state.solubilityDone ? "Tak larut dlm air, larut dlm sikloheksana<span class=\"bi-en\">Insoluble in water, soluble in cyclohexane</span>" : "—"}</td></tr>
      `;

      if (state.step === 1) {
        actionCard.innerHTML = `
          <h4>Langkah 1 (Bahagian A): Uji Kekonduksian Keadaan Pepejal<span class="bi-en">Step 1 (Part A): Test Electrical Conductivity in Solid State</span></h4>
          <p>Serbuk PbBr₂ dan serbuk naftalena diisi separuh penuh dalam mangkuk pijar (di dalam kebuk wasap). Dua elektrod karbon disambungkan dengan wayar ke bateri 6V, suis, ammeter dan mentol. Hidupkan suis untuk menguji keadaan pepejal.<span class="bi-en">PbBr₂ powder and naphthalene powder are half-filled in crucibles (inside the fume chamber). Two carbon electrodes are connected by wires to a 6V battery, switch, ammeter, and bulbs. Turn on the switch to test the solid state.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            ${!state.solidTested
              ? `<button type="button" id="i3TestSolidBtn" class="i3d-btn i3d-btn-primary"><span>⚡ 1. Hidupkan Suis (Uji Pepejal PbBr₂ &amp; Naftalena) <em class="bi-en-inline">Turn On Switch (Test Solid PbBr₂ &amp; Naphthalene)</em></span></button>`
              : `<button type="button" id="i3Go2Btn" class="i3d-btn i3d-btn-amber"><span>✓ Kedua-dua Padam (0.00 A) → Langkah 2 (Matikan Suis &amp; Panas) <em class="bi-en-inline">Both Off (0.00 A) → Step 2 (Switch Off &amp; Heat)</em></span></button>`}
          </div>
        `;
        const b1 = actionCard.querySelector("#i3TestSolidBtn");
        if (b1) b1.addEventListener("click", runStep1TestSolid);
        const g2 = actionCard.querySelector("#i3Go2Btn");
        if (g2) g2.addEventListener("click", () => {
          state.step = 2;
          batSw.setSwitchClosed(false);
          autoHand.pulse(batSw.switchHitObject, 1.0, { offset: [0.36, 0.36, 0.08], rot: [0.16, 0.14, -0.18], pose: "press" });
          setCameraPreset("overview");
          setFeedback("info", "🔌 <strong>Suis dimatikan (Langkah 4 Prosedur).</strong> Kini nyalakan penunu Bunsen untuk memanaskan serbuk sehingga melebur sepenuhnya.<span class=\"bi-en\"><strong>Switch turned off (Procedure Step 4).</strong> Now light the Bunsen burners to heat the powders until completely molten.</span>");
          renderUI();
        });
      } else if (state.step === 2) {
        actionCard.innerHTML = `
          <h4>Langkah 2: Matikan Suis &amp; Panaskan Hingga Lebur (Banding Takat Lebur)<span class="bi-en">Step 2: Switch Off &amp; Heat Until Molten (Compare Melting Points)</span></h4>
          <p>Suis telah dimatikan. Panaskan kedua-dua mangkuk pijar untuk meleburkan sepenuhnya PbBr₂ serta membandingkan takat lebur sebatian ion (tinggi) dengan naftalena (rendah).<span class="bi-en">The switch has been turned off. Heat both crucibles to completely melt PbBr₂ and compare the melting point of an ionic compound (high) with naphthalene (low).</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            ${!state.heating && !state.pbbr2Melted
              ? `<button type="button" id="i3HeatBtn" class="i3d-btn i3d-btn-rose"><span>🔥 2. Nyalakan Penunu Bunsen (Panaskan Hingga Lebur) <em class="bi-en-inline">Light Bunsen Burners (Heat Until Molten)</em></span></button>`
              : !state.pbbr2Melted
                ? `<button type="button" class="i3d-btn i3d-btn-amber" disabled><span>⏳ Memanaskan... (Naftalena lebur 80 °C, PbBr₂ 373 °C) <em class="bi-en-inline">Heating... (Naphthalene melts 80 °C, PbBr₂ 373 °C)</em></span></button>`
                : `<button type="button" id="i3Go3Btn" class="i3d-btn i3d-btn-primary"><span>✓ Kedua-dua Lebur Sepenuhnya → Langkah 3 (Uji Leburan) <em class="bi-en-inline">Both Completely Molten → Step 3 (Test Molten)</em></span></button>`}
          </div>
        `;
        const bh = actionCard.querySelector("#i3HeatBtn");
        if (bh) bh.addEventListener("click", () => {
          state.heating = true;
          batSw.setSwitchClosed(false);
          burner1.setLit(true);
          burner2.setLit(true);
          autoHand.pulse(burner2.group, 1.35, { offset: [0.18, 0.44, 0.12], rot: [0.12, 0.14, -0.08], pose: "pinch" });
          setCameraPreset("overview");
          setFeedback("warn", "🔥 <strong>Naftalena melebur pantas pada 80 °C</strong> (daya tarikan van der Waals lemah), manakala <strong>PbBr₂ memerlukan haba kuat 373 °C</strong> (daya tarikan elektrostatik kuat antara ion)!<span class=\"bi-en\"><strong>Naphthalene melts rapidly at 80 °C</strong> (weak van der Waals forces of attraction), whereas <strong>PbBr₂ requires strong heating to 373 °C</strong> (strong electrostatic forces of attraction between ions)!</span>");
          renderUI();
        });
        const g3 = actionCard.querySelector("#i3Go3Btn");
        if (g3) g3.addEventListener("click", () => {
          state.step = 3;
          setFeedback("info", "💡 Kedua-dua bahan telah melebur sepenuhnya. <strong>Hidupkan suis semula</strong> untuk menguji kekonduksian elektrik dalam keadaan leburan.<span class=\"bi-en\">Both substances are completely molten. <strong>Turn the switch back on</strong> to test electrical conductivity in the molten state.</span>");
          renderUI();
        });
      } else if (state.step === 3) {
        actionCard.innerHTML = `
          <h4>Langkah 3: Hidupkan Suis Semula (Uji Keadaan Leburan)<span class="bi-en">Step 3: Turn Switch Back On (Test Molten State)</span></h4>
          <p>Hidupkan suis pisau semasa kedua-dua PbBr₂ dan naftalena berada dalam keadaan leburan serta perhatikan nyalaan mentol, pesongan jarum ammeter dan hasil di elektrod.<span class="bi-en">Close the knife switch while both PbBr₂ and naphthalene are molten, and observe the bulbs, ammeter needle deflection, and products at the electrodes.</span></p>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            ${!state.moltenTested
              ? `<button type="button" id="i3TestMoltenBtn" class="i3d-btn i3d-btn-amber"><span>💡 3. Hidupkan Suis (Uji Leburan PbBr₂ &amp; Naftalena) <em class="bi-en-inline">Turn On Switch (Test Molten PbBr₂ &amp; Naphthalene)</em></span></button>`
              : `<button type="button" id="i3Go4Btn" class="i3d-btn i3d-btn-primary"><span>✓ PbBr₂ Mengkonduksi (1.45 A) → Langkah 4 (Keterlarutan) <em class="bi-en-inline">PbBr₂ Conducts (1.45 A) → Step 4 (Solubility)</em></span></button>`}
          </div>
        `;
        const bm = actionCard.querySelector("#i3TestMoltenBtn");
        if (bm) bm.addEventListener("click", runStep3TestMolten);
        const g4 = actionCard.querySelector("#i3Go4Btn");
        if (g4) g4.addEventListener("click", () => {
          state.step = 4;
          batSw.setSwitchClosed(false);
          burner1.setLit(false);
          burner2.setLit(false);
          bulbIonic.setLit(false);
          ammeter.setTargetCurrent(0);
          setCameraPreset("solubility");
          setFeedback("info", "🧪 <strong>Bahagian B (Langkah 7 Prosedur):</strong> Goncangkan 4 tabung uji untuk membandingkan keterlarutan pepejal <strong>MgCl₂</strong> (ion) dan <strong>naftalena</strong> (kovalen) dalam air suling vs sikloheksana.<span class=\"bi-en\"><strong>Part B (Procedure Step 7):</strong> Shake the 4 test tubes to compare the solubility of solid <strong>MgCl₂</strong> (ionic) and <strong>naphthalene</strong> (covalent) in distilled water vs cyclohexane.</span>");
          renderUI();
        });
      } else {
        actionCard.innerHTML = `
          <h4>Langkah 4 (Bahagian B): Ujian Keterlarutan Air Suling vs Sikloheksana<span class="bi-en">Step 4 (Part B): Solubility Test in Distilled Water vs Cyclohexane</span></h4>
          <p>Uji keterlarutan pepejal magnesium klorida (<strong>MgCl₂</strong>, sebatian ion) dan <strong>naftalena</strong> (sebatian kovalen) dalam air suling serta pelarut organik (sikloheksana).<span class="bi-en">Test the solubility of solid magnesium chloride (<strong>MgCl₂</strong>, ionic compound) and <strong>naphthalene</strong> (covalent compound) in distilled water and an organic solvent (cyclohexane).</span></p>
          <div style="margin-top:10px;">
            <button type="button" id="i3SolBtn" class="i3d-btn i3d-btn-blue" ${(state.solubilityDone || state.solubilityShaking) ? "disabled" : ""}><span>${state.solubilityShaking ? "⏳ Menggoncang tabung uji... <em class=\"bi-en-inline\">Shaking test tubes...</em>" : "🧪 4. Goncang Tabung Uji & Rekod Keterlarutan <em class=\"bi-en-inline\">Shake Test Tubes & Record Solubility</em>"}</span></button>
          </div>
        `;
        const bs = actionCard.querySelector("#i3SolBtn");
        if (bs) bs.addEventListener("click", () => {
          state.solubilityShaking = true;
          state.solShakeT = 0;
          autoHand.pulse(solOrgCov.group, 1.5);
          setCameraPreset("solubility");
          setFeedback("info", "🧪 Menggoncang keempat-empat tabung uji dengan cermat...<span class=\"bi-en\">Shaking all four test tubes carefully...</span>");
          renderUI();
        });
      }

      if (state.solubilityDone) {
        summarySlot.innerHTML = `
          <div class="i3d-summary">
            <h4 style="margin:0 0 8px 0;color:#6ee7b7;font-size:0.95rem;">✅ Jadual Rumusan Eksperimen 5.1: Sebatian Ion vs Sebatian Kovalen (KSSM SP 5.7.1)<span class="bi-en">Summary Table for Experiment 5.1: Ionic vs Covalent Compounds (KSSM LS 5.7.1)</span></h4>
            <table class="i3d-table">
              <thead><tr><th>Sifat Fizik<span class="bi-en">Physical Property</span></th><th>Sebatian Ion (PbBr₂ / MgCl₂)<span class="bi-en">Ionic Compound (PbBr₂ / MgCl₂)</span></th><th>Sebatian Kovalen Ringkas (Naftalena)<span class="bi-en">Simple Covalent Compound (Naphthalene)</span></th></tr></thead>
              <tbody>
                <tr><td><strong>Zarah Binaan &amp; Daya</strong><span class="bi-en">Constituent Particles &amp; Forces</span></td><td>Ion positif &amp; negatif; <strong>daya tarikan elektrostatik yang kuat</strong>.<span class="bi-en">Positive &amp; negative ions; <strong>strong electrostatic forces of attraction</strong>.</span></td><td>Molekul neutral; <strong>daya tarikan van der Waals yang lemah</strong>.<span class="bi-en">Neutral molecules; <strong>weak van der Waals forces of attraction</strong>.</span></td></tr>
                <tr><td><strong>Kekonduksian Elektrik</strong><span class="bi-en">Electrical Conductivity</span></td><td>Pepejal: <strong>Tidak</strong> (ion tetap). Leburan: <strong>Ya (1.45 A, mentol menyala)</strong> kerana ion bebas bergerak.<span class="bi-en">Solid: <strong>No</strong> (fixed ions). Molten: <strong>Yes (1.45 A, bulb lights up)</strong> as ions move freely.</span></td><td>Pepejal &amp; Leburan: <strong>Tidak mengkonduksi (0.00 A)</strong> kerana terdiri daripada molekul neutral.<span class="bi-en">Solid &amp; Molten: <strong>Does not conduct (0.00 A)</strong> as it consists of neutral molecules.</span></td></tr>
                <tr><td><strong>Takat Lebur &amp; Didih</strong><span class="bi-en">Melting &amp; Boiling Points</span></td><td><strong>Tinggi</strong> (PbBr₂ 373 °C, MgCl₂ 714 °C — banyak haba diperlukan mengatasi daya elektrostatik kuat).<span class="bi-en"><strong>High</strong> (PbBr₂ 373 °C, MgCl₂ 714 °C — large heat energy needed to overcome strong electrostatic forces).</span></td><td><strong>Rendah</strong> (Naftalena 80 °C — sedikit haba diperlukan mengatasi daya van der Waals lemah).<span class="bi-en"><strong>Low</strong> (Naphthalene 80 °C — small heat energy needed to overcome weak van der Waals forces).</span></td></tr>
                <tr><td><strong>Keterlarutan</strong><span class="bi-en">Solubility</span></td><td><strong>MgCl₂ larut dalam air suling</strong>; tidak larut dalam sikloheksana.<span class="bi-en"><strong>MgCl₂ dissolves in distilled water</strong>; insoluble in cyclohexane.</span></td><td>Tidak larut dalam air suling; <strong>larut dalam pelarut organik (sikloheksana)</strong>.<span class="bi-en">Insoluble in distilled water; <strong>dissolves in organic solvent (cyclohexane)</strong>.</span></td></tr>
              </tbody>
            </table>
            <p style="margin:8px 0 0 0;font-size:0.74rem;color:#fde68a;">⚠️ <strong>Langkah Berjaga-jaga:</strong> Elektrolisis leburan PbBr₂ dijalankan dalam <strong>kebuk wasap</strong> kerana gas bromin (Br₂) yang terbebas di anod bersifat beracun dan mengakis.<span class="bi-en"><strong>Safety Precaution:</strong> Electrolysis of molten PbBr₂ is carried out in a <strong>fume chamber</strong> because bromine gas (Br₂) released at the anode is toxic and corrosive.</span></p>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#i3ResetBtn").addEventListener("click", () => {
      state.step = 1;
      state.solidTested = false;
      state.heating = false;
      state.tempC = 28;
      state.naphMelted = false;
      state.pbbr2Melted = false;
      state.moltenTested = false;
      state.solubilityShaking = false;
      state.solShakeT = 0;
      state.solubilityDone = false;
      burner1.setLit(false);
      burner2.setLit(false);
      batSw.setSwitchClosed(false);
      ammeter.setTargetCurrent(0);
      bulbIonic.setLit(false);
      bulbCov.setLit(false);
      cruc1.setMeltFraction(0);
      cruc1.setLeadDeposit(0);
      cruc2.setMeltFraction(0);
      br2Fumes.forEach((f) => { f.mesh.visible = false; });
      currentBeads.forEach((b) => { b.mesh.visible = false; });
      solTubes.forEach((st) => {
        st.group.position.x = st.baseX;
        st.group.rotation.z = 0;
        st.solidGroup.visible = true;
        st.solidGroup.scale.set(1, 1, 1);
      });
      hudVal.textContent = "0.00 A | 0.00 A";
      hudTemp.textContent = "Suhu / Temp: 28 °C (Pepejal / Solid)";
      setCameraPreset("overview");
      setFeedback("info", "⚡ Mulakan <strong>Langkah 1</strong>: Hidupkan suis (klik suis pisau 3D atau butang) untuk menguji kekonduksian elektrik keadaan pepejal.<span class=\"bi-en\">Start <strong>Step 1</strong>: Close the switch (click the 3D knife switch or button) to test electrical conductivity in the solid state.</span>");
      renderUI();
    });

    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0, leadDepositFrac = 0;
    const tmpBeadPos = new THREE.Vector3();

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.25, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      if (state.heating && !state.pbbr2Melted) {
        state.tempC = Math.min(380, state.tempC + dt * 155);
        if (state.tempC >= 80 && !state.naphMelted) { state.naphMelted = true; renderUI(); }
        cruc2.setMeltFraction(Math.min(1, Math.max(0, (state.tempC - 60) / 38)));
        cruc1.setMeltFraction(Math.min(1, Math.max(0, (state.tempC - 300) / 74)));
        hudTemp.textContent = `Suhu / Temp: ${Math.round(state.tempC)} °C (${state.tempC >= 373 ? "Kedua-dua Lebur / Both Molten" : state.tempC >= 80 ? "Naftalena Lebur! / Naphthalene Melted!" : "Memanas... / Heating..."})`;
        if (state.tempC >= 375) {
          state.pbbr2Melted = true;
          state.heating = false;
          renderUI();
        }
      }

      // Aliran arus + gas Br₂ perang di anod + enapan globul Pb di katod semasa Step 3 aktif
      const conducting = state.step === 3 && state.moltenTested;
      if (conducting) {
        leadDepositFrac = Math.min(1, leadDepositFrac + dt * 0.35);
        cruc1.setLeadDeposit(leadDepositFrac);
        for (const b of currentBeads) {
          b.mesh.visible = true;
          const u = (elapsed * 0.55 + b.offset) % 1.0;
          b.curve.getPointAt(u, tmpBeadPos);
          b.mesh.position.copy(tmpBeadPos);
        }
        for (const f of br2Fumes) {
          f.phase = (f.phase + dt * 0.42) % 1.0;
          const h = f.phase;
          f.mesh.visible = true;
          f.mesh.position.set(
            X1 - 0.17 + Math.sin(elapsed * 2.2 + f.ang) * (0.04 + h * 0.18),
            tripod1.ringY + 0.55 + h * 1.35,
            Z_ST + Math.cos(elapsed * 1.9 + f.ang) * (0.04 + h * 0.14)
          );
          const sc = 0.55 + h * 1.5;
          f.mesh.scale.setScalar(sc);
          f.mesh.material.opacity = Math.sin(h * Math.PI) * 0.48;
        }
      } else {
        if (state.step !== 3) leadDepositFrac = 0;
        for (const b of currentBeads) b.mesh.visible = false;
        for (const f of br2Fumes) f.mesh.visible = false;
      }

      // Animasi goncangan & pelarutan Langkah 4 (Keterlarutan)
      if (state.solubilityShaking) {
        state.solShakeT = Math.min(1, state.solShakeT + dt / 1.45);
        const k = state.solShakeT;
        const amp = Math.sin(k * Math.PI) * 0.12;
        const osc = Math.sin(k * Math.PI * 10);
        solTubes.forEach((st, idx) => {
          st.group.rotation.z = osc * amp * (idx % 2 === 0 ? 1 : -1);
          st.group.position.x = st.baseX + osc * amp * 0.22;
        });
        const rem = Math.max(0.01, 1 - k * 1.12);
        solWaterIonic.solidGroup.scale.setScalar(rem);
        solOrgCov.solidGroup.scale.setScalar(rem);
        if (k >= 1) {
          state.solubilityShaking = false;
          state.solubilityDone = true;
          solTubes.forEach((st) => {
            st.group.rotation.z = 0;
            st.group.position.x = st.baseX;
          });
          solWaterIonic.solidGroup.visible = false;
          solOrgCov.solidGroup.visible = false;
          setFeedback("success", "✅ <strong>Keputusan Keterlarutan (Bahagian B):</strong> Pepejal <strong>MgCl₂ (ion)</strong> larut dalam air suling tetapi tidak larut dalam sikloheksana; manakala <strong>naftalena (kovalen)</strong> larut dalam sikloheksana tetapi tidak larut dalam air suling!<span class=\"bi-en\"><strong>Solubility Results (Part B):</strong> Solid <strong>MgCl₂ (ionic)</strong> dissolves in distilled water but is insoluble in cyclohexane; whereas <strong>naphthalene (covalent)</strong> dissolves in cyclohexane but is insoluble in distilled water!</span>");
          renderUI();
        }
      }

      burner1.updateFlame(elapsed);
      burner2.updateFlame(elapsed);
      ammeter.updateNeedle(dt);
      batSw.updateSwitch(dt);
      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 520), h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    setFeedback("info", "⚡ Mulakan <strong>Langkah 1</strong>: Hidupkan suis (klik suis pisau 3D atau butang) untuk menguji kekonduksian elektrik keadaan pepejal.<span class=\"bi-en\">Start <strong>Step 1</strong>: Close the switch (click the 3D knife switch or button) to test electrical conductivity in the solid state.</span>");
    renderUI();
    rafId = requestAnimationFrame(animate);

    return function dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      APP.disposeObject3D(scene);
      if (envRT) envRT.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }

  global.KIMIA_IONIC_COV_3D = { mountIonicCovLab3D };
})(window);
