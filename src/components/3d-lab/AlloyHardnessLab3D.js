/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 8 (SP 8.1.2 • Eksperimen 8.1)
   Membandingkan Kekerasan Aloi (Gangsa) dengan Logam Tulennya (Kuprum)
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     RetortStand, Ruler, SlottedWeight (1 kg), LabBench, StudioEnvironment.
   Elemen prosedural bukan kaca:
     MetalBlock (Kuprum Tulen vs Aloi Gangsa dengan 3 lekuk kekal),
     SteelBallBearing + pita selofan, Thread (putus apabila digunting),
     dan Model Lapisan Atom 3D (Kuprum Tulen menggelongsor vs Gangsa dihalang atom Sn).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const MATERIALS = {
    copper: {
      id: "copper",
      name: 'Bongkah Kuprum Tulen<span class="bi-en">Pure Copper Block</span>',
      short: "Kuprum Tulen / Pure Copper (Cu)",
      shortHtml: 'Kuprum Tulen <em class="bi-en-inline">Pure Copper</em> (Cu)',
      composition: '100% atom Kuprum (Cu) sama saiz<span class="bi-en">100% Copper (Cu) atoms of the same size</span>',
      blockHex: 0xd97746,
      dentHex: 0x7c2d12,
      trials: [3.8, 3.9, 3.7], // Purata = 3.80 mm
      avg: 3.80,
      hardness: 'Lebih lembut (diameter lekuk lebih besar)<span class="bi-en">Softer (larger diameter of dent)</span>'
    },
    bronze: {
      id: "bronze",
      name: 'Bongkah Aloi Gangsa<span class="bi-en">Bronze Alloy Block</span>',
      short: "Aloi Gangsa / Bronze Alloy (Cu + Sn)",
      shortHtml: 'Aloi Gangsa <em class="bi-en-inline">Bronze Alloy</em> (Cu + Sn)',
      composition: '90% Kuprum (Cu) + 10% Stanum (Sn)<span class="bi-en">90% Copper (Cu) + 10% Tin (Sn)</span>',
      blockHex: 0xb08441,
      dentHex: 0x5c4014,
      trials: [2.4, 2.5, 2.3], // Purata = 2.40 mm
      avg: 2.40,
      hardness: 'Lebih keras (diameter lekuk lebih kecil)<span class="bi-en">Harder (smaller diameter of dent)</span>'
    }
  };

  const CAM_PRESETS = {
    overview: { pos: [0.45, 2.65, 7.15], target: [0.40, 1.95, 0.0] },
    ruler: { pos: [0.95, 2.15, 5.25], target: [0.95, 2.00, 0.0] },
    topDent: { pos: [0.0, 2.25, 0.62], target: [0.0, 0.36, -0.04] },
    atoms: { pos: [0.0, 1.85, 6.15], target: [0.0, 1.55, 0.0] }
  };

  const TRIAL_OFFSETS = [-0.52, 0.0, 0.52];

  function injectStyles() {
    if (document.getElementById("ahl3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ahl3d-styles";
    s.textContent = `
      .ahl3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(217,119,70,0.42); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .ahl3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ahl3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(217,119,70,0.22); border: 1px solid rgba(251,146,60,0.55); color: #fed7aa; }
      .ahl3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ahl3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .ahl3d-cam-btn.active { background: linear-gradient(135deg,#c2410c,#d97706); border-color: #fdba74; color: #fff; }
      .ahl3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(320px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ahl3d-grid { grid-template-columns: 1fr; } }
      .ahl3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ahl3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ahl3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.92); border: 1px solid rgba(251,146,60,0.5); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 230px; }
      .ahl3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .ahl3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ahl3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .ahl3d-card { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .ahl3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .ahl3d-steps { display: grid; grid-template-columns: repeat(5,1fr); gap: 4px; }
      .ahl3d-step-tag { text-align: center; font-size: 0.61rem; font-weight: 800; padding: 5px 3px; border-radius: 7px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.22); }
      .ahl3d-step-tag.active { background: rgba(251,146,60,0.22); color: #fed7aa; border-color: rgba(251,146,60,0.65); }
      .ahl3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .ahl3d-btn { border: none; border-radius: 10px; padding: 9px 11px; font-weight: 800; font-size: 0.77rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .ahl3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .ahl3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ahl3d-btn-blue { background: linear-gradient(135deg,#0284c7,#2563eb); color: #fff; }
      .ahl3d-btn-drop { background: linear-gradient(135deg,#dc2626,#ea580c); color: #fff; }
      .ahl3d-btn-amber { background: linear-gradient(135deg,#b45309,#d97706); color: #fff; }
      .ahl3d-btn-purple { background: linear-gradient(135deg,#7c3aed,#2563eb); color: #fff; }
      .ahl3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .ahl3d-btn-stack { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
      .ahl3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.76rem; line-height: 1.46; }
      .ahl3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ahl3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .ahl3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .ahl3d-trials-row { display: grid; grid-template-columns: repeat(3,1fr); gap: 6px; margin-top: 8px; }
      .ahl3d-trial-chip { background: rgba(30,41,59,0.85); border: 1px solid rgba(148,163,184,0.25); border-radius: 8px; padding: 6px; text-align: center; font-size: 0.72rem; }
      .ahl3d-trial-chip.done { border-color: rgba(52,211,153,0.58); color: #6ee7b7; }
      .ahl3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.48); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .ahl3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; min-width: 580px; }
      .ahl3d-table th, .ahl3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: center; }
      .ahl3d-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
      .ahl3d-atom-legend { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; margin-top: 10px; }
      @media (max-width:760px){ .ahl3d-atom-legend { grid-template-columns: 1fr; } }
      .ahl3d-atom-box { background: rgba(30,41,59,0.85); border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 10px; font-size: 0.75rem; line-height: 1.48; }
    `;
    document.head.appendChild(s);
  }

  function createMetalBlock3D() {
    const group = new THREE.Group();
    group.name = "BongkahLogam";

    const blockH = 0.36;
    const blockMat = new THREE.MeshStandardMaterial({
      color: MATERIALS.copper.blockHex,
      roughness: 0.22,
      metalness: 0.88
    });
    const blockMesh = new THREE.Mesh(new THREE.BoxGeometry(1.95, blockH, 0.92), blockMat);
    blockMesh.position.y = blockH / 2;
    blockMesh.castShadow = true;
    blockMesh.receiveShadow = true;
    group.add(blockMesh);

    // Label hadapan bongkah (512px crisp)
    const frontLbl = APP.createLabelSign("KUPRUM TULEN / PURE COPPER", "100% Cu", { width: 1.42, height: 0.32, borderColor: "#fb923c" });
    frontLbl.mesh.position.set(0, 0.18, 0.468);
    group.add(frontLbl.mesh);

    // 3 Lekuk (craters) kekal bagi Ujian 1, 2, 3
    const dents = TRIAL_OFFSETS.map((ox) => {
      const dg = new THREE.Group();
      dg.position.set(ox, blockH + 0.002, 0.0);

      const coreMat = new THREE.MeshStandardMaterial({ color: MATERIALS.copper.dentHex, roughness: 0.62, metalness: 0.55 });
      const core = new THREE.Mesh(new THREE.CircleGeometry(0.1, 28), coreMat);
      core.rotation.x = -Math.PI / 2;
      dg.add(core);

      const rimMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.2, metalness: 0.92 });
      const rim = new THREE.Mesh(new THREE.RingGeometry(0.095, 0.118, 28), rimMat);
      rim.rotation.x = -Math.PI / 2;
      rim.position.y = 0.0015;
      dg.add(rim);

      // Penanda garis diameter merentasi lekuk (kelihatan semasa Zum Atas)
      const crossLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.004, 0.008),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      crossLine.position.y = 0.003;
      dg.add(crossLine);

      dg.visible = false;
      group.add(dg);
      return { dg, coreMat, crossLine };
    });

    function setMaterialType(matKey) {
      const m = MATERIALS[matKey];
      blockMat.color.setHex(m.blockHex);
      blockMat.roughness = matKey === "copper" ? 0.22 : 0.26;
      frontLbl.setText(
        matKey === "copper" ? "KUPRUM TULEN / PURE COPPER" : "ALOI GANGSA / BRONZE ALLOY",
        matKey === "copper" ? "100% Cu" : "90% Cu + 10% Sn",
        matKey === "copper" ? "#fb923c" : "#facc15"
      );
      dents.forEach((d) => {
        d.coreMat.color.setHex(m.dentHex);
      });
    }

    function setDents(diametersMm) {
      dents.forEach((d, idx) => {
        const mm = diametersMm[idx];
        if (!mm) {
          d.dg.visible = false;
          return;
        }
        d.dg.visible = true;
        // Skala visual jelas: 3.8 mm -> jejari 0.145 unit; 2.4 mm -> jejari 0.092 unit
        const scale = (mm / 3.8) * 1.45;
        d.dg.scale.set(scale, 1, scale);
      });
    }

    return { group, topY: blockH, setMaterialType, setDents };
  }

  function createSteelBallAndTape3D() {
    const group = new THREE.Group();
    group.name = "BebolaKeluli";

    const ballR = 0.095;
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.08,
      metalness: 0.96
    });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(ballR, 28, 22), steelMat);
    ball.position.y = ballR;
    ball.castShadow = true;
    group.add(ball);

    // Pita selofan lut cahaya melekatkan bebola keluli pada bongkah
    const tapeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.48,
      roughness: 0.22,
      side: THREE.DoubleSide
    });
    const tape1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.14), tapeMat);
    tape1.position.set(0, 0.035, 0);
    group.add(tape1);

    group.visible = false;
    return { group, ballR };
  }

  function createAtomicModel3D() {
    const root = new THREE.Group();
    root.name = "ModelAtom3D";
    root.visible = false;

    const cuMat = new THREE.MeshStandardMaterial({ color: 0xd97746, roughness: 0.25, metalness: 0.85 });
    const snMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.92 });
    const cuGeo = new THREE.SphereGeometry(0.165, 22, 18);
    const snGeo = new THREE.SphereGeometry(0.225, 24, 20); // Atom asing Stanum lebih besar!

    // Panel kiri: Logam Tulen Kuprum (4 baris x 5 lajur — susunan teratur)
    const pureGroup = new THREE.Group();
    pureGroup.position.set(-1.65, 0.72, 0);
    const pureUpper = new THREE.Group();
    const pureLower = new THREE.Group();
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        const m = new THREE.Mesh(cuGeo, cuMat);
        m.position.set((c - 2) * 0.36, r * 0.34, 0);
        m.castShadow = true;
        if (r >= 2) pureUpper.add(m);
        else pureLower.add(m);
      }
    }
    pureGroup.add(pureLower);
    pureGroup.add(pureUpper);

    const pureBanner = APP.createLabelSign("KUPRUM TULEN / PURE COPPER (Cu)", "Mudah Menggelongsor / Slides Easily", { width: 2.35, height: 0.64, borderColor: "#fb923c" });
    pureBanner.mesh.position.set(0, 1.84, 0);
    pureGroup.add(pureBanner.mesh);

    // Anak panah daya pada Kuprum Tulen
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const pArrow = new THREE.Group();
    const pShaft = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.07, 0.07), arrowMat);
    const pHead = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 16), arrowMat);
    pHead.rotation.z = -Math.PI / 2;
    pHead.position.x = 0.35;
    pArrow.add(pShaft, pHead);
    pArrow.position.set(-1.35, 0.85, 0);
    pureGroup.add(pArrow);
    root.add(pureGroup);

    // Panel kanan: Aloi Gangsa (atom asing Sn mengganggu susunan teratur)
    const alloyGroup = new THREE.Group();
    alloyGroup.position.set(1.65, 0.72, 0);
    const alloyUpper = new THREE.Group();
    const alloyLower = new THREE.Group();
    const snSlots = { "1_2": true, "2_1": true, "2_3": true };
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        const isSn = !!snSlots[r + "_" + c];
        const m = new THREE.Mesh(isSn ? snGeo : cuGeo, isSn ? snMat : cuMat);
        // Gangguan sedikit pada kedudukan jiran di sekeliling atom Stanum
        const jitterY = isSn ? 0.04 : ((r === 1 || r === 2) ? ((c % 2 === 0 ? 1 : -1) * 0.045) : 0);
        const jitterX = isSn ? 0.0 : ((r === 2) ? 0.05 : 0);
        m.position.set((c - 2) * 0.37 + jitterX, r * 0.35 + jitterY, 0);
        m.castShadow = true;
        if (r >= 2) alloyUpper.add(m);
        else alloyLower.add(m);
      }
    }
    alloyGroup.add(alloyLower);
    alloyGroup.add(alloyUpper);

    const alloyBanner = APP.createLabelSign("ALOI GANGSA / BRONZE (Cu + Sn)", "Atom Sn Halang / Sn Blocks Sliding!", { width: 2.45, height: 0.64, borderColor: "#facc15" });
    alloyBanner.mesh.position.set(0, 1.84, 0);
    alloyGroup.add(alloyBanner.mesh);

    const aArrow = pArrow.clone();
    aArrow.position.set(-1.35, 0.85, 0);
    alloyGroup.add(aArrow);
    root.add(alloyGroup);

    function updateAtoms(elapsedSec) {
      if (!root.visible) return;
      // Kuprum tulen: lapisan atas menggelongsor jauh ke kanan secara berkala!
      const wave = (Math.sin(elapsedSec * 2.2) + 1) * 0.5; // 0..1
      pureUpper.position.x = wave * 0.58;
      pArrow.position.x = -1.42 + wave * 0.22;

      // Aloi gangsa: lapisan atas tersekat — hanya getaran elastik sangat kecil!
      alloyUpper.position.x = Math.sin(elapsedSec * 12) * 0.018 * wave;
      aArrow.position.x = -1.42 + wave * 0.08;
    }

    return { root, updateAtoms };
  }

  function mountAlloyHardnessLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="ahl3d-shell"><div class="ahl3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      step: 0, // 0=sedia, 1=bebola dilekat (Cu), 2=pemberat 50cm (Cu), 3=3 ujian Cu selesai, 4=3 ujian Gangsa selesai, 5=model atom & rumusan
      activeMaterial: "copper", // 'copper' | 'bronze'
      copperTrials: [], // [3.8, 3.9, 3.7]
      bronzeTrials: [], // [2.4, 2.5, 2.3]
      showAtoms: false,
      activeAnim: "none", // 'none' | 'drop'
      animT: 0,
      weightHeightCm: 50.0,
      threadCut: false,
      feedback: {
        kind: "info",
        title: 'Langkah 1: Lekatkan Bebola Keluli di atas Bongkah Kuprum Tulen<span class="bi-en">Step 1: Stick the Steel Ball Bearing onto the Pure Copper Block</span>',
        text: 'Lekatkan bebola keluli pada permukaan rata bongkah kuprum tulen menggunakan pita selofan.<span class="bi-en">Stick the steel ball bearing onto the flat surface of the pure copper block using cellophane tape.</span>'
      }
    };

    container.innerHTML = `
      <div class="ahl3d-shell">
        <div class="ahl3d-head">
          <div>
            <span class="ahl3d-pill">Eksperimen Wajib 8.1 • T4 Bab 8 • Simulasi 3D (SP 8.1.2) <em class="bi-en-inline">Compulsory Experiment 8.1 • F4 Ch.8</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Kekerasan Aloi Gangsa berbanding Logam Tulen Kuprum<span class="bi-en">Hardness of Bronze Alloy Compared to Pure Copper Metal</span></h3>
          </div>
          <div class="ahl3d-cam-bar">
            <button type="button" class="ahl3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="ahl3d-cam-btn" data-cam="ruler">📏 Zum Pembaris <em class="bi-en-inline">Zoom Ruler</em> (50 cm)</button>
            <button type="button" class="ahl3d-cam-btn" data-cam="topDent">🔍 Zum Atas (Ukur Lekuk) <em class="bi-en-inline">Top Zoom (Measure Dent)</em></button>
            <button type="button" class="ahl3d-cam-btn" data-cam="atoms">⚛️ Model Atom 3D <em class="bi-en-inline">3D Atomic Model</em></button>
          </div>
        </div>

        <div class="ahl3d-grid">
          <div class="ahl3d-stage" id="ahl3dStage">
            <div class="ahl3d-badge-left" id="ahl3dLeftBadge"></div>
            <div class="ahl3d-hud">
              <div style="font-size:0.62rem;color:#fed7aa;font-weight:800;" id="ahl3dHudK">EKSPERIMEN KEKERASAN / HARDNESS EXPERIMENT</div>
              <div id="ahl3dHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:800;color:#f8fafc;">h = 50.0 cm • 1 kg</div>
            </div>
            <div class="ahl3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Jatuhkan pemberat 1 kg dari ketinggian 50.0 cm (3 ulangan Kuprum &amp; 3 ulangan Gangsa)<span class="bi-en">Drag to rotate • Scroll/Pinch to zoom • Drop the 1 kg weight from 50.0 cm height (3 trials Copper &amp; 3 trials Bronze)</span></div>
          </div>

          <div class="ahl3d-panel">
            <div class="ahl3d-steps" id="ahl3dStepTags"></div>
            <div id="ahl3dFeedback"></div>
            <div class="ahl3d-card" id="ahl3dActionCard"></div>
            <div class="ahl3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.75rem;color:#cbd5e1;">Set semula eksperimen<span class="bi-en">Reset experiment</span></span>
              <button type="button" id="ahl3dResetBtn" class="ahl3d-btn ahl3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="ahl3dSummary"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#ahl3dStage");
    const leftBadge = container.querySelector("#ahl3dLeftBadge");
    const hudK = container.querySelector("#ahl3dHudK");
    const hudV = container.querySelector("#ahl3dHudV");
    const stepTags = container.querySelector("#ahl3dStepTags");
    const feedbackSlot = container.querySelector("#ahl3dFeedback");
    const actionCard = container.querySelector("#ahl3dActionCard");
    const summarySlot = container.querySelector("#ahl3dSummary");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.019);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 470);
    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 65);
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
    controls.minDistance = 1.6;
    controls.maxDistance = 13.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.98));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.42);
    keyLight.position.set(4.5, 9.2, 6.2);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== EXPERIMENT RIG GROUP ========================
    const rigGroup = new THREE.Group();
    scene.add(rigGroup);

    // 1. Kaki Retort (ApparatusLibrary) — diputar -90° supaya tapak & rod berada di belakang (-Z), bebas 100% daripada bongkah logam
    const retort = APP.createRetortStand();
    retort.group.scale.setScalar(0.72);
    retort.group.rotation.y = -Math.PI / 2;
    retort.group.position.set(0.0, 0.0, 0.0);
    rigGroup.add(retort.group);
    const clampWorldY = retort.clampY * 0.72; // ~4.43

    // 2. Bongkah Logam (Kuprum Tulen / Aloi Gangsa)
    const metalBlock = createMetalBlock3D();
    rigGroup.add(metalBlock.group);

    // 3. Bebola Keluli + Pita Selofan
    const steelBall = createSteelBallAndTape3D();
    steelBall.group.position.set(TRIAL_OFFSETS[0], metalBlock.topY, 0.0);
    rigGroup.add(steelBall.group);

    // 4. Pemberat Berslot 1 kg (ApparatusLibrary)
    const weight1kg = APP.createSlottedWeight("1 kg");
    weight1kg.group.scale.setScalar(1.22);
    const weightH = weight1kg.height * 1.22; // ~0.77
    const ballTopY = metalBlock.topY + steelBall.ballR * 2; // ~0.55
    const dropSpanWorld = 2.65; // mewakili tepat 50.0 cm
    const weightHangY = ballTopY + dropSpanWorld + weightH; // tapak pemberat tepat 50.0 cm atas bebola!
    const weightLandY = ballTopY + weightH;
    weight1kg.group.position.set(TRIAL_OFFSETS[0], weightHangY, 0.0);
    weight1kg.group.visible = false;
    rigGroup.add(weight1kg.group);

    // 5. Benang Penggantung (terputus apabila butang Potong Benang diklik)
    const threadMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
    const threadLen = Math.max(0.1, clampWorldY - weightHangY);
    const threadUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, threadLen, 10), threadMat);
    threadUpper.position.set(0.0, weightHangY + threadLen / 2, 0.0);
    threadUpper.visible = false;
    rigGroup.add(threadUpper);

    // 6. Pembaris Menegak 3D (ApparatusLibrary createRuler, skala 0–50 cm) + penanda aras 50.0 cm
    const vertRuler = APP.createRuler({ maxCm: 10, cmScale: dropSpanWorld / 10, valueMultiplier: 5 });
    vertRuler.group.position.set(1.72, ballTopY + dropSpanWorld, 0.0);
    rigGroup.add(vertRuler.group);

    const heightBadge = APP.createLabelSign("TINGGI / HEIGHT = 50.0 cm", "Pemalar / Constant", { width: 1.24, height: 0.38, borderColor: "#38bdf8" });
    heightBadge.mesh.position.set(2.55, ballTopY + dropSpanWorld * 0.52, 0.05);
    rigGroup.add(heightBadge.mesh);

    const weightBadge = APP.createLabelSign("Pemberat 1 kg / 1 kg Weight", "Jatuh Bebas / Free Fall 50 cm", { width: 1.24, height: 0.36, borderColor: "#f59e0b" });
    weightBadge.mesh.position.set(-1.55, weightHangY - 0.18, 0.10);
    rigGroup.add(weightBadge.mesh);

    // Garis laser aras 50.0 cm (atas) dan 0.0 cm (bebola) merentasi x ∈ [0, 1.72]
    const lvlLineMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 });
    const lvlTopLine = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.012, 0.012), lvlLineMat);
    lvlTopLine.position.set(0.86, ballTopY + dropSpanWorld, 0.0);
    rigGroup.add(lvlTopLine);
    const lvlBotLine = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.012, 0.012), lvlLineMat);
    lvlBotLine.position.set(0.86, ballTopY, 0.0);
    rigGroup.add(lvlBotLine);

    // Pembaris Mendatar Kecil (diletakkan rata di atas bongkah logam di belakang kesemua 3 lekuk: x ∈ [-0.70, +0.70])
    const topRuler = APP.createRuler({ maxCm: 5, cmScale: 0.28 });
    topRuler.group.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
    topRuler.group.position.set(-0.70, metalBlock.topY + 0.032, -0.25);
    metalBlock.group.add(topRuler.group);

    // ======================== 3D ATOMIC-LAYER MODEL (LANGKAH 5) ========================
    const atomModel = createAtomicModel3D();
    scene.add(atomModel.root);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.76, side: "right" });
    autoHand.register(weight1kg.group, {
      offset: [0.16, -0.22, 0.08],
      rot: [0.10, 0.16, -0.06],
      pose: "grip",
      scale: 0.76,
      priority: 4,
      activeFn: () => state.activeAnim === "drop" && state.animT >= 0.65
    });

    // ======================== CAMERA PRESETS ========================
    let camLerp = null;
    function setCameraPreset(key) {
      if (key === "atoms") {
        state.showAtoms = true;
        rigGroup.visible = false;
        atomModel.root.visible = true;
      } else {
        state.showAtoms = false;
        rigGroup.visible = true;
        atomModel.root.visible = false;
      }
      const p = CAM_PRESETS[key] || CAM_PRESETS.overview;
      camLerp = {
        pos: new THREE.Vector3(...p.pos),
        target: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".ahl3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }
    container.querySelectorAll(".ahl3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCameraPreset(btn.dataset.cam);
        renderUI();
      });
    });

    // ======================== HELPERS ========================
    function getActiveTrials() {
      return state.activeMaterial === "copper" ? state.copperTrials : state.bronzeTrials;
    }

    function alignApparatusForTrial(trialIdx) {
      const ox = TRIAL_OFFSETS[Math.min(2, Math.max(0, trialIdx))];
      // Anjakkan bongkah secara songsang supaya tempat hentaman berada tepat di x = 0 bawah pengapit!
      metalBlock.group.position.set(-ox, 0, 0);
      steelBall.group.position.set(0, metalBlock.topY, 0);
      weight1kg.group.position.set(0, weightHangY, 0);
      threadUpper.position.set(0, weightHangY + threadLen / 2, 0);
      threadUpper.scale.set(1, 1, 1);
    }

    function resetAll() {
      state.step = 0;
      state.activeMaterial = "copper";
      state.copperTrials = [];
      state.bronzeTrials = [];
      state.showAtoms = false;
      state.activeAnim = "none";
      state.animT = 0;
      state.weightHeightCm = 50.0;
      state.threadCut = false;

      metalBlock.setMaterialType("copper");
      metalBlock.setDents([]);
      alignApparatusForTrial(0);
      steelBall.group.visible = false;
      weight1kg.group.visible = false;
      threadUpper.visible = false;
      setCameraPreset("overview");

      state.feedback = {
        kind: "info",
        title: 'Langkah 1: Lekatkan Bebola Keluli di atas Bongkah Kuprum Tulen<span class="bi-en">Step 1: Stick the Steel Ball Bearing onto the Pure Copper Block</span>',
        text: 'Klik Langkah 1 untuk melekatkan bebola keluli dengan pita selofan di atas permukaan bongkah kuprum tulen.<span class="bi-en">Click Step 1 to stick the steel ball bearing with cellophane tape onto the surface of the pure copper block.</span>'
      };
      renderUI();
    }

    function runStep1() {
      if (state.activeAnim !== "none" || state.step !== 0) return;
      state.step = 1;
      steelBall.group.visible = true;
      alignApparatusForTrial(0);
      autoHand.pulse(steelBall.group, 1.35, { offset: [0.04, 0.24, 0.06], rot: [0.22, 0.14, -0.14], pose: "pinch", scale: 0.72 });
      setCameraPreset("overview");
      state.feedback = {
        kind: "success",
        title: 'Langkah 1 Selesai: Bebola Keluli Dilekatkan pada Kuprum Tulen!<span class="bi-en">Step 1 Complete: Steel Ball Bearing Attached to Pure Copper!</span>',
        text: 'Teruskan ke Langkah 2 untuk menggantung pemberat berslot 1 kg tepat 50.0 cm di atas bebola keluli.<span class="bi-en">Proceed to Step 2 to hang the 1 kg slotted weight exactly 50.0 cm above the steel ball bearing.</span>'
      };
      renderUI();
    }

    function runStep2() {
      if (state.activeAnim !== "none" || state.step !== 1) return;
      state.step = 2;
      weight1kg.group.visible = true;
      threadUpper.visible = true;
      state.threadCut = false;
      state.weightHeightCm = 50.0;
      alignApparatusForTrial(0);
      autoHand.pulse(weight1kg.group, 1.35, { offset: [0.16, -0.18, 0.10], rot: [0.10, 0.18, -0.06], pose: "grip", scale: 0.76 });
      setCameraPreset("ruler");
      state.feedback = {
        kind: "success",
        title: 'Langkah 2 Selesai: Pemberat 1 kg Digantung Tepat 50.0 cm!<span class="bi-en">Step 2 Complete: 1 kg Weight Hung at Exactly 50.0 cm!</span>',
        text: 'Semak ketinggian 50.0 cm pada pembaris, kemudian klik \'Potong Benang / Jatuhkan Pemberat\' untuk merekodkan 3 ulangan pada Kuprum Tulen.<span class="bi-en">Check the 50.0 cm height on the ruler, then click \'Cut Thread / Drop Weight\' to record 3 trials on Pure Copper.</span>'
      };
      renderUI();
    }

    function runDropTrial() {
      if (state.activeAnim !== "none" || state.step < 2) return;
      if (state.showAtoms) setCameraPreset("overview");
      const trials = getActiveTrials();
      if (trials.length >= 3) return;

      alignApparatusForTrial(trials.length);
      steelBall.group.visible = true;
      weight1kg.group.visible = true;
      threadUpper.visible = true;
      state.threadCut = true;
      state.activeAnim = "drop";
      state.animT = 0.001;
      autoHand.pulse(threadUpper, 0.75, { offset: [0.08, 0.0, 0.06], rot: [0.14, 0.20, -0.12], pose: "pinch", scale: 0.72 });
      setCameraPreset("overview");
      const m = MATERIALS[state.activeMaterial];
      state.feedback = {
        kind: "warn",
        title: `Memotong Benang — Pemberat 1 kg Jatuh (${m.shortHtml}, Ujian ${trials.length + 1}/3)...<span class="bi-en">Cutting Thread — 1 kg Weight Dropping (${m.short}, Trial ${trials.length + 1}/3)...</span>`,
        text: 'Pemberat 1 kg jatuh bebas dari ketinggian 50.0 cm dan menghentam bebola keluli menghasilkan lekuk.<span class="bi-en">The 1 kg weight falls freely from a height of 50.0 cm and hits the steel ball bearing, forming a dent.</span>'
      };
      renderUI();
    }

    function switchToBronze() {
      if (state.activeAnim !== "none" || state.copperTrials.length < 3) return;
      state.activeMaterial = "bronze";
      metalBlock.setMaterialType("bronze");
      metalBlock.setDents(state.bronzeTrials);
      alignApparatusForTrial(state.bronzeTrials.length);
      steelBall.group.visible = true;
      weight1kg.group.visible = true;
      threadUpper.visible = true;
      state.threadCut = false;
      state.weightHeightCm = 50.0;
      autoHand.pulse(metalBlock.group, 1.30, { offset: [0.45, 0.32, 0.14], rot: [0.14, 0.18, -0.08], pose: "grip", scale: 0.76 });
      setCameraPreset("ruler");
      state.feedback = {
        kind: "info",
        title: 'Langkah 4: Bongkah Aloi Gangsa (90% Cu + 10% Sn) Sedia Diuji!<span class="bi-en">Step 4: Bronze Alloy Block (90% Cu + 10% Sn) Ready for Testing!</span>',
        text: 'Pemberat 1 kg digantung pada ketinggian yang tepat sama (50.0 cm). Jatuhkan pemberat untuk 3 ulangan pada Aloi Gangsa.<span class="bi-en">The 1 kg weight is hung at the exact same height (50.0 cm). Drop the weight for 3 trials on the Bronze Alloy.</span>'
      };
      renderUI();
    }

    function toggleAtomView() {
      if (state.activeAnim !== "none") return;
      if (state.showAtoms) {
        setCameraPreset("overview");
      } else {
        if (state.bronzeTrials.length === 3) state.step = 5;
        setCameraPreset("atoms");
        state.feedback = {
          kind: "success",
          title: 'Langkah 5: Model Susunan Atom 3D — Kuprum Tulen vs Aloi Gangsa!<span class="bi-en">Step 5: 3D Atomic Arrangement Model — Pure Copper vs Bronze Alloy!</span>',
          text: 'Perhatikan lapisan atom Kuprum Tulen (kiri) mudah menggelongsor, manakala atom asing Stanum (kelabu besar) dalam Aloi Gangsa (kanan) mengganggu susunan teratur dan menghalang lapisan atom daripada menggelongsor!<span class="bi-en">Observe that layers of Pure Copper atoms (left) slide easily over one another, whereas foreign Tin atoms (large grey) in Bronze Alloy (right) disrupt the orderly arrangement and prevent the layers of atoms from sliding!</span>'
        };
      }
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const busy = state.activeAnim !== "none";
      const cuN = state.copperTrials.length;
      const brN = state.bronzeTrials.length;
      const activeM = MATERIALS[state.activeMaterial];
      const activeArr = getActiveTrials();

      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${state.showAtoms ? '⚛️ Model Susunan Atom 3D<span class="bi-en">3D Atomic Arrangement Model</span>' : activeM.name}</div>
        <div style="font-size:0.67rem;color:#fed7aa;">${state.showAtoms ? 'Kuprum Tulen (Cu) vs Aloi Gangsa (Cu + Sn)<span class="bi-en">Pure Copper (Cu) vs Bronze Alloy (Cu + Sn)</span>' : activeM.composition}</div>
      `;

      const tagNames = [
        'L1: Bebola <em class="bi-en-inline">Ball</em>',
        'L2: 50 cm',
        'L3: Kuprum <em class="bi-en-inline">Copper</em>',
        'L4: Gangsa <em class="bi-en-inline">Bronze</em>',
        'L5: Atom 3D <em class="bi-en-inline">3D Atoms</em>'
      ];
      stepTags.innerHTML = tagNames.map((nm, idx) => {
        const n = idx + 1;
        const done = (n === 1 && state.step >= 1) || (n === 2 && state.step >= 2) || (n === 3 && cuN === 3) || (n === 4 && brN === 3) || (n === 5 && state.step >= 5);
        const active = !done && (
          (n === 1 && state.step === 0) ||
          (n === 2 && state.step === 1) ||
          (n === 3 && state.step === 2 && cuN < 3) ||
          (n === 4 && cuN === 3 && brN < 3) ||
          (n === 5 && brN === 3 && state.step < 5)
        );
        return `<div class="ahl3d-step-tag ${done ? "done" : active ? "active" : ""}">${nm}</div>`;
      }).join("");

      feedbackSlot.innerHTML = `
        <div class="ahl3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      const canDropCu = state.step >= 2 && state.activeMaterial === "copper" && cuN < 3;
      const canSwitchBronze = cuN === 3 && state.activeMaterial === "copper";
      const canDropBronze = state.activeMaterial === "bronze" && brN < 3;

      actionCard.innerHTML = `
        <h4>Prosedur 5 Langkah KSSM (Eksperimen 8.1)<span class="bi-en">5-Step KSSM Procedure (Experiment 8.1)</span></h4>
        <div class="ahl3d-btn-stack">
          <button type="button" id="ahl3dBtn1" class="ahl3d-btn ${state.step >= 1 ? "ahl3d-btn-primary" : "ahl3d-btn-blue"}" ${busy || state.step !== 0 ? "disabled" : ""}>
            ${state.step >= 1 ? "✅" : "1️⃣"} Langkah 1: Lekat Bebola Keluli pada Kuprum Tulen <em class="bi-en-inline">Step 1: Stick Steel Ball on Pure Copper</em>
          </button>
          <button type="button" id="ahl3dBtn2" class="ahl3d-btn ${state.step >= 2 ? "ahl3d-btn-primary" : "ahl3d-btn-blue"}" ${busy || state.step !== 1 ? "disabled" : ""}>
            ${state.step >= 2 ? "✅" : "2️⃣"} Langkah 2: Gantung Pemberat 1 kg (Tinggi 50.0 cm) <em class="bi-en-inline">Step 2: Hang 1 kg Weight (50.0 cm)</em>
          </button>
          ${canDropCu ? `
            <button type="button" id="ahl3dDropBtn" class="ahl3d-btn ahl3d-btn-drop" ${busy ? "disabled" : ""}>
              ✂️ Langkah 3: Potong Benang / Jatuhkan Pemberat — Kuprum (Ujian ${cuN + 1}/3) <em class="bi-en-inline">Cut Thread / Drop Weight — Copper (Trial ${cuN + 1}/3)</em>
            </button>
          ` : ""}
          ${canSwitchBronze ? `
            <button type="button" id="ahl3dBronzeBtn" class="ahl3d-btn ahl3d-btn-amber" ${busy ? "disabled" : ""}>
              🥉 Langkah 4: Tukar ke Bongkah Aloi Gangsa (50.0 cm) <em class="bi-en-inline">Step 4: Switch to Bronze Alloy Block</em>
            </button>
          ` : ""}
          ${canDropBronze ? `
            <button type="button" id="ahl3dDropBtn" class="ahl3d-btn ahl3d-btn-drop" ${busy ? "disabled" : ""}>
              ✂️ Langkah 4: Potong Benang / Jatuhkan Pemberat — Gangsa (Ujian ${brN + 1}/3) <em class="bi-en-inline">Cut Thread / Drop Weight — Bronze (Trial ${brN + 1}/3)</em>
            </button>
          ` : ""}
          <button type="button" id="ahl3dAtomBtn" class="ahl3d-btn ${state.showAtoms ? "ahl3d-btn-primary" : "ahl3d-btn-purple"}" ${busy || brN < 3 ? "disabled" : ""}>
            ${state.showAtoms ? '🔬 Kembali ke Radas Eksperimen 3D <em class="bi-en-inline">Back to 3D Apparatus</em>' : '⚛️ Langkah 5: Model Lapisan Atom 3D (Cu vs Gangsa) <em class="bi-en-inline">Step 5: 3D Atomic Layer Model</em>'}
          </button>
        </div>
        ${state.step >= 2 ? `
          <div style="margin-top:9px;font-size:0.71rem;color:#94a3b8;font-weight:700;">Rekod 3 Ulangan Semasa (${activeM.shortHtml}):<span class="bi-en">Current 3 Trials Record:</span></div>
          <div class="ahl3d-trials-row">
            ${[0, 1, 2].map((i) => `
              <div class="ahl3d-trial-chip ${activeArr[i] ? "done" : ""}">
                <div>Ujian ${i + 1} <em class="bi-en-inline">Trial ${i + 1}</em></div>
                <strong style="font-family:'JetBrains Mono',monospace;">${activeArr[i] ? activeArr[i].toFixed(1) + " mm" : "—"}</strong>
              </div>
            `).join("")}
          </div>
        ` : ""}
      `;

      actionCard.querySelector("#ahl3dBtn1").addEventListener("click", runStep1);
      actionCard.querySelector("#ahl3dBtn2").addEventListener("click", runStep2);
      const dropBtn = actionCard.querySelector("#ahl3dDropBtn");
      if (dropBtn) dropBtn.addEventListener("click", runDropTrial);
      const brBtn = actionCard.querySelector("#ahl3dBronzeBtn");
      if (brBtn) brBtn.addEventListener("click", switchToBronze);
      actionCard.querySelector("#ahl3dAtomBtn").addEventListener("click", toggleAtomView);

      if (cuN > 0 || brN > 0) {
        const cuAvg = cuN === 3 ? MATERIALS.copper.avg.toFixed(2) + " mm" : "—";
        const brAvg = brN === 3 ? MATERIALS.bronze.avg.toFixed(2) + " mm" : "—";
        summarySlot.innerHTML = `
          <div class="ahl3d-summary">
            <strong style="color:#6ee7b7;font-size:0.94rem;">📋 Jadual Keputusan &amp; Rumusan Kekerasan Aloi (Eksperimen 8.1 • SP 8.1.2)<span class="bi-en">Results Table &amp; Summary of Alloy Hardness (Experiment 8.1 • SP 8.1.2)</span></strong>
            <table class="ahl3d-table">
              <thead>
                <tr>
                  <th>Jenis Bongkah Logam<span class="bi-en">Type of Metal Block</span></th>
                  <th>Ujian 1 (mm)<span class="bi-en">Trial 1</span></th>
                  <th>Ujian 2 (mm)<span class="bi-en">Trial 2</span></th>
                  <th>Ujian 3 (mm)<span class="bi-en">Trial 3</span></th>
                  <th>Diameter Purata Lekuk (mm)<span class="bi-en">Average Diameter of Dent</span></th>
                  <th>Inferens Kekerasan<span class="bi-en">Hardness Inference</span></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Kuprum Tulen (Logam Tulen)<span class="bi-en">Pure Copper (Pure Metal)</span></strong></td>
                  <td>${state.copperTrials[0] ? state.copperTrials[0].toFixed(1) : "—"}</td>
                  <td>${state.copperTrials[1] ? state.copperTrials[1].toFixed(1) : "—"}</td>
                  <td>${state.copperTrials[2] ? state.copperTrials[2].toFixed(1) : "—"}</td>
                  <td><strong style="color:#fb923c;">${cuAvg}</strong></td>
                  <td>${cuN === 3 ? MATERIALS.copper.hardness : 'Sedang diuji<span class="bi-en">Testing in progress</span>'}</td>
                </tr>
                <tr>
                  <td><strong>Aloi Gangsa (90% Cu + 10% Sn)<span class="bi-en">Bronze Alloy (90% Cu + 10% Sn)</span></strong></td>
                  <td>${state.bronzeTrials[0] ? state.bronzeTrials[0].toFixed(1) : "—"}</td>
                  <td>${state.bronzeTrials[1] ? state.bronzeTrials[1].toFixed(1) : "—"}</td>
                  <td>${state.bronzeTrials[2] ? state.bronzeTrials[2].toFixed(1) : "—"}</td>
                  <td><strong style="color:#6ee7b7;">${brAvg}</strong></td>
                  <td>${brN === 3 ? MATERIALS.bronze.hardness : 'Belum lengkap<span class="bi-en">Incomplete</span>'}</td>
                </tr>
              </tbody>
            </table>
            <div class="ahl3d-atom-legend">
              <div class="ahl3d-atom-box" style="border-color:rgba(251,146,60,0.5);">
                <strong style="color:#fdba74;">🟠 Logam Tulen (Kuprum, Cu) <em class="bi-en-inline">Pure Metal (Copper, Cu)</em></strong><br/>
                Terdiri daripada atom kuprum yang <strong>sama saiz</strong> dan tersusun secara teratur dalam lapisan. Apabila daya dikenakan, <strong>lapisan atom mudah menggelongsor</strong> di atas satu sama lain → logam tulen lebih lembut &amp; membentuk lekuk lebih besar (~3.80 mm).
                <span class="bi-en">Consists of copper atoms of the <strong>same size</strong> arranged in orderly layers. When a force is applied, the <strong>layers of atoms slide easily</strong> over one another → pure metal is softer &amp; forms a larger dent (~3.80 mm).</span>
              </div>
              <div class="ahl3d-atom-box" style="border-color:rgba(250,204,21,0.5);">
                <strong style="color:#fde047;">🟡 Aloi Gangsa (Cu + Stanum, Sn) <em class="bi-en-inline">Bronze Alloy (Cu + Tin, Sn)</em></strong><br/>
                Kehadiran <strong>atom asing stanum (Sn) yang berlainan saiz</strong> mengganggu susunan teratur atom kuprum dan <strong>menghalang lapisan atom daripada menggelongsor</strong> apabila dikenakan daya → aloi gangsa lebih keras &amp; membentuk lekuk lebih kecil (~2.40 mm).
                <span class="bi-en">The presence of <strong>foreign tin (Sn) atoms of different sizes</strong> disrupts the orderly arrangement of copper atoms and <strong>prevents the layers of atoms from sliding</strong> when a force is applied → bronze alloy is harder &amp; forms a smaller dent (~2.40 mm).</span>
              </div>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#ahl3dResetBtn").addEventListener("click", resetAll);

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      atomModel.updateAtoms(elapsed);

      if (state.activeAnim === "drop") {
        state.animT = Math.min(1, state.animT + dt * 0.72);
        const p = state.animT;
        const m = MATERIALS[state.activeMaterial];
        const arr = getActiveTrials();
        const trialIdx = arr.length;

        if (p < 0.42) {
          // Jatuh bebas memecut (g t²) selepas benang dipotong
          const k = p / 0.42;
          const easeIn = k * k;
          threadUpper.scale.set(1, Math.max(0.15, 1 - k * 1.4), 1);
          threadUpper.position.y = clampWorldY - (threadLen * threadUpper.scale.y) / 2;
          weight1kg.group.position.y = weightHangY - (weightHangY - weightLandY) * easeIn;
          state.weightHeightCm = 50.0 * (1 - easeIn);
          hudK.textContent = "JATUH BEBAS / FREE FALL (1 kg)";
          hudV.textContent = `h = ${state.weightHeightCm.toFixed(1)} cm`;
        } else if (p < 0.65) {
          // Hentaman & lantunan mikro + lekuk terbentuk!
          const k = (p - 0.42) / 0.23;
          const bounce = Math.sin(k * Math.PI) * 0.12 * (1 - k);
          weight1kg.group.position.y = weightLandY + bounce;
          state.weightHeightCm = 0;
          const previewArr = arr.concat([m.trials[trialIdx]]);
          metalBlock.setDents(previewArr);
          hudK.textContent = "HENTAMAN BEBOLA! / BALL IMPACT!";
          hudV.textContent = `Lekuk / Dent = ${m.trials[trialIdx].toFixed(1)} mm`;
        } else {
          // Alihkan pemberat & bebola ke tepi seketika supaya lekuk jelas semasa Zum Atas
          const k = (p - 0.65) / 0.35;
          weight1kg.group.position.set(-1.35 * k, weightLandY + k * 0.35, -0.85 * k);
          steelBall.group.visible = false;
          if (p >= 1) {
            state.activeAnim = "none";
            const recorded = m.trials[trialIdx];
            arr.push(recorded);
            metalBlock.setDents(arr);
            metalBlock.group.position.set(0, 0, 0);
            weight1kg.group.visible = false;
            threadUpper.visible = false;
            setCameraPreset("topDent");

            if (state.activeMaterial === "copper" && arr.length === 3) {
              state.step = 3;
              state.feedback = {
                kind: "success",
                title: `3 Ulangan Kuprum Tulen Selesai! Purata Diameter Lekuk = ${MATERIALS.copper.avg.toFixed(2)} mm<span class="bi-en">3 Pure Copper Trials Complete! Average Dent Diameter = ${MATERIALS.copper.avg.toFixed(2)} mm</span>`,
                text: 'Lihat 3 lekuk besar pada permukaan kuprum tulen dalam Zum Atas. Teruskan ke Langkah 4 untuk menukar kepada Bongkah Aloi Gangsa.<span class="bi-en">Observe the 3 large dents on the pure copper surface in Top Zoom. Proceed to Step 4 to switch to the Bronze Alloy Block.</span>'
              };
            } else if (state.activeMaterial === "bronze" && arr.length === 3) {
              state.step = 4;
              state.feedback = {
                kind: "success",
                title: `3 Ulangan Aloi Gangsa Selesai! Purata Diameter Lekuk = ${MATERIALS.bronze.avg.toFixed(2)} mm<span class="bi-en">3 Bronze Alloy Trials Complete! Average Dent Diameter = ${MATERIALS.bronze.avg.toFixed(2)} mm</span>`,
                text: 'Diameter lekuk Aloi Gangsa (2.40 mm) jauh lebih kecil daripada Kuprum Tulen (3.80 mm) — membuktikan aloi lebih keras! Klik Langkah 5 untuk melihat Model Susunan Atom 3D.<span class="bi-en">The dent diameter of Bronze Alloy (2.40 mm) is much smaller than Pure Copper (3.80 mm) — proving alloy is harder! Click Step 5 to view the 3D Atomic Arrangement Model.</span>'
              };
            } else {
              state.feedback = {
                kind: "success",
                title: `Ujian ${arr.length}/3 (${m.shortHtml}): Diameter Lekuk = ${recorded.toFixed(1)} mm<span class="bi-en">Trial ${arr.length}/3 (${m.short}): Dent Diameter = ${recorded.toFixed(1)} mm</span>`,
                text: `Lekuk diukur melalui Zum Atas. Klik butang Potong Benang sekali lagi untuk Ujian ${arr.length + 1}/3 di kedudukan baharu pada bongkah.<span class="bi-en">Dent measured via Top Zoom. Click the Cut Thread button again for Trial ${arr.length + 1}/3 at a new position on the block.</span>`
              };
            }
            renderUI();
          }
        }
      } else {
        if (state.showAtoms) {
          hudK.textContent = "MODEL LAPISAN ATOM 3D / 3D ATOMIC LAYER MODEL";
          hudV.textContent = "Cu (Gelongsor / Slides) vs Gangsa / Bronze";
        } else {
          hudK.textContent = MATERIALS[state.activeMaterial].short.toUpperCase();
          hudV.textContent = `h = ${state.weightHeightCm.toFixed(1)} cm • 1 kg`;
        }
      }

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.6);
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
      const h = Math.max(300, stageWrap.clientHeight || 470);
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

  global.KIMIA_ALLOY_HARDNESS_3D = {
    mountAlloyHardnessLab3D
  };
})(window);
