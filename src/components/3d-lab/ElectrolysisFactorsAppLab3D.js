/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T5 Bab 9 (SP 9.4.3 & 9.4.5)
   4 Modul Elektrolisis:
   - Modul 1 (SP 9.4.3ii): Faktor Kepekatan — HCl Pekat (1.0 M) vs HCl Cair (0.0001 M)
   - Modul 2 (SP 9.4.3iii): Faktor Jenis Elektrod — CuSO₄ (Elektrod Kuprum vs Karbon)
   - Modul 3 (SP 9.4.5a): Penulenan Kuprum Tidak Tulen (Anod) dalam Cu(NO₃)₂ 1.0 M & Enap Cemar Anod
   - Modul 4 (SP 9.4.5b): Penyaduran Sudu Besi (Katod) dengan Logam Kuprum (0.20 A)
   Sifar geometri radas kaca baharu (guna semula ApparatusLibrary sepenuhnya).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    overview: { pos: [0.42, 2.75, 6.25], target: [0.28, 1.12, 0.0] },
    cell: { pos: [-0.95, 1.52, 3.05], target: [-0.95, 1.02, 0.0] },
    gas: { pos: [-0.95, 2.28, 2.72], target: [-0.95, 1.92, 0.08] },
    ammeter: { pos: [2.05, 1.48, 3.05], target: [1.85, 0.52, 0.15] }
  };

  function injectStyles() {
    if (document.getElementById("ef3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ef3d-styles";
    s.textContent = `
      .ef3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.3); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .ef3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ef3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(56,189,248,0.16); border: 1px solid rgba(56,189,248,0.45); color: #bae6fd; }
      .ef3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ef3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .ef3d-cam-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .ef3d-mods { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      @media (max-width:740px){ .ef3d-mods { grid-template-columns: repeat(2,minmax(0,1fr)); } }
      .ef3d-mod-btn { background: rgba(15,23,42,0.84); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 8px 9px; font-size: 0.75rem; font-weight: 800; cursor: pointer; text-align: left; display: flex; flex-direction: column; gap: 2px; }
      .ef3d-mod-btn small { font-size: 0.66rem; font-weight: 600; opacity: 0.85; }
      .ef3d-mod-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .ef3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ef3d-grid { grid-template-columns: 1fr; } }
      .ef3d-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ef3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ef3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 220px; }
      .ef3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.78); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ef3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .ef3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .ef3d-card h4 { margin: 0 0 6px 0; font-size: 0.89rem; color: #f8fafc; }
      .ef3d-card p { margin: 0; font-size: 0.77rem; color: #cbd5e1; line-height: 1.45; }
      .ef3d-subbar { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 6px; margin-top: 8px; }
      .ef3d-sub-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 8px; padding: 7px 8px; font-size: 0.73rem; font-weight: 800; cursor: pointer; }
      .ef3d-sub-btn.active { background: linear-gradient(135deg,#0d9488,#059669); border-color: #6ee7b7; color: #fff; }
      .ef3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .ef3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .ef3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ef3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .ef3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .ef3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .ef3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.45; }
      .ef3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ef3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .ef3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .ef3d-summary { margin-top: 14px; background: rgba(9,15,30,0.9); border: 1px solid rgba(56,189,248,0.38); border-radius: 14px; padding: 14px; }
      .ef3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .ef3d-table th, .ef3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 8px; text-align: left; vertical-align: top; }
      .ef3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
      .ef3d-eq { font-family: 'JetBrains Mono', monospace; color: #fde68a; font-weight: 700; }
    `;
    document.head.appendChild(s);
  }

  function makeTagSprite(text, bgHex, borderHex) {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 68;
    const ctx = c.getContext("2d");
    ctx.fillStyle = bgHex;
    ctx.beginPath(); ctx.roundRect(4, 4, 248, 60, 12); ctx.fill();
    ctx.strokeStyle = borderHex; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 24px 'Space Grotesk', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 35);
    const tex = new THREE.CanvasTexture(c);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex["colorSpace"] = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;
    return new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.21),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
    );
  }

  function createMetalPlateElectrode(isAnode, isImpure, tagText) {
    const group = new THREE.Group();
    const plateMat = new THREE.MeshStandardMaterial({
      color: isImpure ? 0x9a3412 : 0xd97736,
      roughness: isImpure ? 0.65 : 0.26,
      metalness: isImpure ? 0.62 : 0.88
    });
    const baseThick = isImpure ? 0.16 : 0.08;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.52, baseThick), plateMat);
    plate.position.y = 0.80;
    plate.castShadow = true;
    group.add(plate);

    // Bintik-bintik bendasing gelap pada kuprum tak tulen
    const bumps = [];
    if (isImpure) {
      const impMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9, metalness: 0.3 });
      for (let i = 0; i < 10; i++) {
        const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.036, 0), impMat);
        b.position.set(((i % 3) - 1) * 0.075, 0.22 + (i % 5) * 0.15, (i % 2 === 0 ? 1 : -1) * (baseThick / 2 + 0.01));
        group.add(b);
        bumps.push(b);
      }
    }

    // Lapisan enapan perang kuprum tulen yang menebal pada katod
    const depMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.28, metalness: 0.86 });
    const depMesh = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.86, 0.12), depMat);
    depMesh.position.y = 0.48;
    depMesh.visible = false;
    group.add(depMesh);

    const clipMat = new THREE.MeshStandardMaterial({ color: isAnode ? 0xdc2626 : 0x1d4ed8, roughness: 0.4 });
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), clipMat);
    clip.position.y = 1.60;
    group.add(clip);

    const tagSign = APP.createLabelSign(
      isAnode ? "+ ANOD / ANODE" : "− KATOD / CATHODE",
      tagText.replace(/^[+−\-]\s*(ANOD|KATOD):\s*/i, ""),
      { width: 0.92, height: 0.30, borderColor: isAnode ? "#fca5a5" : "#93c5fd" }
    );
    tagSign.mesh.position.set(isAnode ? -0.34 : 0.34, 1.96, 0.10);
    group.add(tagSign.mesh);

    function setProgress(p) {
      const f = Math.max(0, Math.min(1, p));
      if (isAnode) {
        // Menipis secara ketara semasa melarut
        const s = Math.max(0.32, 1 - f * 0.58);
        plate.scale.set(s, 1, s);
        bumps.forEach((b, idx) => { b.visible = f < 0.2 + idx * 0.075; });
      } else {
        depMesh.visible = f > 0.03;
        depMesh.scale.set(0.95 + f * 0.45, 0.45 + f * 0.55, 0.8 + f * 1.15);
      }
    }

    return { group, setProgress, wireAttachLocal: new THREE.Vector3(0, 1.65, 0) };
  }

  function createIronSpoonElectrode() {
    const group = new THREE.Group();
    const spinPivot = new THREE.Group();
    group.add(spinPivot);

    const steelCol = new THREE.Color(0xcbd5e1);
    const copperCol = new THREE.Color(0xd96026);
    const bowlMat = new THREE.MeshStandardMaterial({ color: steelCol.clone(), roughness: 0.22, metalness: 0.92 });
    const handleMat = new THREE.MeshStandardMaterial({ color: steelCol.clone(), roughness: 0.25, metalness: 0.90 });

    // Pemegang sudu besi
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 1.18, 0.035), handleMat);
    handle.position.y = 1.05;
    handle.castShadow = true;
    spinPivot.add(handle);

    // Mangkuk sudu bujur terendam dalam elektrolit CuSO₄
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.22, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), bowlMat);
    bowl.scale.set(0.88, 1.35, 0.42);
    bowl.rotation.x = Math.PI / 2;
    bowl.position.set(0, 0.34, 0.03);
    bowl.castShadow = true;
    spinPivot.add(bowl);

    // Klip buaya katod (-) di bahagian atas pemegang sudu
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.13, 0.15), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 }));
    clip.position.y = 1.62;
    group.add(clip);

    const tagSign = APP.createLabelSign("− KATOD / CATHODE", "Sudu Besi / Iron Spoon", {
      width: 0.92, height: 0.30, borderColor: "#93c5fd"
    });
    tagSign.mesh.position.set(0.36, 1.96, 0.10);
    group.add(tagSign.mesh);

    function setPlating(p, elapsed) {
      const f = Math.max(0, Math.min(1, p));
      bowlMat.color.lerpColors(steelCol, copperCol, f);
      handleMat.color.lerpColors(steelCol, copperCol, f * 0.65);
      bowlMat.roughness = 0.22 + f * 0.08;
      if (f > 0.01 && f < 0.99) {
        spinPivot.rotation.y = Math.sin(elapsed * 2.2) * 0.55;
      } else {
        spinPivot.rotation.y = 0;
      }
    }

    return { group, setPlating, wireAttachLocal: new THREE.Vector3(0, 1.65, 0) };
  }

  function playPopSound() {
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.17);
    } catch (_) {}
  }

  function mountElectrolysisFactorsAppLab3D(container, initialModule = "conc") {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="ef3d-shell"><div class="ef3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mod: ["conc", "electrode", "purify", "plate"].includes(initialModule) ? initialModule : "conc",
      hclConc: "concentrated", // 'concentrated' (1.0 M) | 'dilute' (0.0001 M)
      elecType: "copper", // 'copper' | 'carbon'
      switchOn: false,
      progress: 0, // 0..1
      testedAnode: false,
      testedCathode: false
    };

    container.innerHTML = `
      <div class="ef3d-shell">
        <div class="ef3d-head">
          <div>
            <span class="ef3d-pill">Amali Wajib T5 Bab 9 • 3D (SP 9.4.3 &amp; 9.4.5) <em class="bi-en-inline">Compulsory Practical F5 Ch.9</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.03rem;color:#f8fafc;">Elektrolisis: Faktor Kepekatan, Jenis Elektrod, Penulenan &amp; Penyaduran Kuprum<span class="bi-en">Electrolysis: Concentration Factor, Type of Electrode, Purification &amp; Electroplating of Copper</span></h3>
          </div>
          <div class="ef3d-cam-bar">
            <button type="button" class="ef3d-cam-btn active" data-cam="overview">🔬 Pandangan Litar <em class="bi-en-inline">Circuit View</em></button>
            <button type="button" class="ef3d-cam-btn" data-cam="cell">⚡ Zum Sel Elektrolitik <em class="bi-en-inline">Zoom Electrolytic Cell</em></button>
            <button type="button" class="ef3d-cam-btn" data-cam="gas">🧪 Zum Ujian Gas <em class="bi-en-inline">Zoom Gas Test</em></button>
            <button type="button" class="ef3d-cam-btn" data-cam="ammeter">📟 Zum Ammeter &amp; Suis <em class="bi-en-inline">Zoom Ammeter &amp; Switch</em></button>
          </div>
        </div>

        <div class="ef3d-mods">
          <button type="button" class="ef3d-mod-btn" data-mod="conc"><span>🧪 Modul 1: Kepekatan <em class="bi-en-inline">Concentration</em></span><small>SP 9.4.3ii • HCl Pekat vs Cair <em class="bi-en-inline">Conc. vs Dilute</em></small></button>
          <button type="button" class="ef3d-mod-btn" data-mod="electrode"><span>⚡ Modul 2: Jenis Elektrod <em class="bi-en-inline">Electrode Type</em></span><small>SP 9.4.3iii • CuSO₄ (Cu vs C)</small></button>
          <button type="button" class="ef3d-mod-btn" data-mod="purify"><span>🧱 Modul 3: Penulenan Cu <em class="bi-en-inline">Purification</em></span><small>SP 9.4.5a • Enap Cemar Anod <em class="bi-en-inline">Anode Sludge</em></small></button>
          <button type="button" class="ef3d-mod-btn" data-mod="plate"><span>🥄 Modul 4: Penyaduran <em class="bi-en-inline">Electroplating</em></span><small>SP 9.4.5b • Sudu Besi + Cu <em class="bi-en-inline">Iron Spoon</em></small></button>
        </div>

        <div class="ef3d-grid">
          <div class="ef3d-stage" id="ef3Stage">
            <div class="ef3d-hud">
              <div style="font-size:0.65rem;color:#94a3b8;font-weight:800;text-transform:uppercase;" id="ef3HudK">MODUL 1 / MODULE 1 • SP 9.4.3ii</div>
              <div style="font-size:0.9rem;font-weight:900;color:#7dd3fc;margin-top:2px;" id="ef3HudV">Suis Terbuka / Switch Open (0.00 A)</div>
            </div>
            <div class="ef3d-hint">🖱️ Seret untuk putar • Skrol untuk zum • Perhatikan perubahan anod (+), katod (−) &amp; warna elektrolit<span class="bi-en">Drag to rotate • Scroll to zoom • Observe changes at anode (+), cathode (−) &amp; electrolyte colour</span></div>
          </div>

          <div class="ef3d-panel">
            <div id="ef3Feedback"></div>
            <div class="ef3d-card" id="ef3ActionCard"></div>
            <div class="ef3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 13px;">
              <span style="font-size:0.75rem;color:#94a3b8;">Set semula modul semasa<span class="bi-en">Reset current module</span></span>
              <button type="button" id="ef3ResetBtn" class="ef3d-btn ef3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div id="ef3SummarySlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#ef3Stage");
    const hudK = container.querySelector("#ef3HudK");
    const hudV = container.querySelector("#ef3HudV");
    const feedbackSlot = container.querySelector("#ef3Feedback");
    const actionCard = container.querySelector("#ef3ActionCard");
    const summarySlot = container.querySelector("#ef3SummarySlot");

    // ==================== THREE.JS SCENE ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);

    const w0 = Math.max(280, stageWrap.clientWidth || 540);
    const h0 = Math.max(300, stageWrap.clientHeight || 465);
    const camera = new THREE.PerspectiveCamera(40, w0 / h0, 0.1, 100);
    camera.position.set(...CAM_PRESETS.overview.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w0, h0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) renderer["outputColorSpace"] = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    stageWrap.appendChild(renderer.domElement);

    const envRT = APP.createStudioEnvironment(renderer);
    if (envRT && envRT.texture) scene.environment = envRT.texture;

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(...CAM_PRESETS.overview.target);
    controls.minDistance = 2.2;
    controls.maxDistance = 11.5;
    controls.maxPolarAngle = Math.PI * 0.49;

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.5, 9.0, 6.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.58);
    fillLight.position.set(-4.5, 4.0, -3.0);
    scene.add(fillLight);

    const bench = APP.createLabBench();
    scene.add(bench && bench.group ? bench.group : bench);

    // 1. Sel Elektrolitik Kaca (Kiri-Tengah)
    const CELL_X = -0.95;
    const cell = APP.createElectrolyticVessel();
    cell.group.position.set(CELL_X, 0, 0);
    scene.add(cell.group);

    // 2. Ammeter & Bateri + Suis (Kanan)
    const ammeter = APP.createAmmeter();
    ammeter.group.position.set(1.85, 0, -0.55);
    ammeter.group.rotation.y = -0.25;
    scene.add(ammeter.group);

    const batSw = APP.createBatteryAndSwitch();
    batSw.group.position.set(1.85, 0, 0.92);
    batSw.group.rotation.y = -0.2;
    scene.add(batSw.group);

    // 3. Kumpulan Elektrod Mengikut Modul
    const ANODE_X = CELL_X - 0.44;
    const CATHODE_X = CELL_X + 0.44;

    // Elektrod Karbon (Modul 1 & Modul 2 Karbon)
    const carbAnode = APP.createCarbonElectrode("anode");
    carbAnode.group.position.set(ANODE_X, 0.14, 0);
    scene.add(carbAnode.group);

    const carbCathode = APP.createCarbonElectrode("cathode");
    carbCathode.group.position.set(CATHODE_X, 0.14, 0);
    scene.add(carbCathode.group);

    // Elektrod Kuprum Aktif (Modul 2 Kuprum & Modul 4 Anod)
    const cuAnode = createMetalPlateElectrode(true, false, "+ ANOD: Kuprum / Copper");
    cuAnode.group.position.set(ANODE_X, 0.14, 0);
    scene.add(cuAnode.group);

    const cuCathode = createMetalPlateElectrode(false, false, "− KATOD: Cu Tulen / Pure Cu");
    cuCathode.group.position.set(CATHODE_X, 0.14, 0);
    scene.add(cuCathode.group);

    // Elektrod Kuprum Tak Tulen (Modul 3 Anod)
    const impureAnode = createMetalPlateElectrode(true, true, "+ ANOD: Cu Tak Tulen / Impure Cu");
    impureAnode.group.position.set(ANODE_X, 0.14, 0);
    scene.add(impureAnode.group);

    // Sudu Besi (Modul 4 Katod)
    const spoonCathode = createIronSpoonElectrode();
    spoonCathode.group.position.set(CATHODE_X, 0.14, 0);
    scene.add(spoonCathode.group);

    // 4. Wayar Penyambung Tetap antara Sel, Ammeter & Bateri/Suis
    const anTop = new THREE.Vector3(ANODE_X - 0.08, 1.78, 0);
    const catTop = new THREE.Vector3(CATHODE_X + 0.08, 1.78, 0);
    ammeter.group.updateMatrixWorld(true);
    batSw.group.updateMatrixWorld(true);
    const wAnToAm = APP.createWireTube([
      anTop,
      new THREE.Vector3(ANODE_X - 0.15, 2.25, -0.45),
      new THREE.Vector3(0.65, 1.95, -0.55),
      ammeter.posTermLocal.clone().applyMatrix4(ammeter.group.matrixWorld)
    ], 0xdc2626, 0.022);
    scene.add(wAnToAm);

    const wAmToBat = APP.createWireTube([
      ammeter.negTermLocal.clone().applyMatrix4(ammeter.group.matrixWorld),
      new THREE.Vector3(2.55, 0.55, 0.05),
      batSw.batPosLocal.clone().applyMatrix4(batSw.group.matrixWorld)
    ], 0xdc2626, 0.022);
    scene.add(wAmToBat);

    const wBatToSw = APP.createWireTube([
      batSw.batNegLocal.clone().applyMatrix4(batSw.group.matrixWorld),
      new THREE.Vector3(1.15, 0.35, 0.85),
      batSw.swLeftLocal.clone().applyMatrix4(batSw.group.matrixWorld)
    ], 0x1d4ed8, 0.022);
    scene.add(wBatToSw);

    const wSwToCat = APP.createWireTube([
      batSw.swRightLocal.clone().applyMatrix4(batSw.group.matrixWorld),
      new THREE.Vector3(0.95, 1.15, 0.95),
      new THREE.Vector3(CATHODE_X + 0.35, 1.92, 0.35),
      catTop
    ], 0x1d4ed8, 0.022);
    scene.add(wSwToCat);

    // 5. Tabung Uji Terbalik di atas Anod & Katod (Modul 1 & Modul 2 Karbon)
    const tubeAnode = APP.createInvertedTestTube("Anod");
    tubeAnode.group.position.set(ANODE_X, 0.58, 0);
    scene.add(tubeAnode.group);

    const tubeCathode = APP.createInvertedTestTube("Katod");
    tubeCathode.group.position.set(CATHODE_X, 0.58, 0);
    scene.add(tubeCathode.group);

    // 6. Kertas Litmus Biru Lembap 3D Dua-Zon (Ujian Gas Cl₂ di Anod HCl Pekat: Biru → MERAH → PUTIH/Luntur)
    const litmus = APP.createLitmusPaper({
      initialColor: "blue",
      width: 0.17,
      height: 0.54,
      tweezersSide: "left",
      withTag: true,
      tagOffset: [0.0, 0.46, 0.10]
    });
    const litmusStrip = litmus.group;
    const LITMUS_START_X = ANODE_X - 1.15;
    const LITMUS_TARGET_X = ANODE_X - 0.18;
    litmusStrip.position.set(LITMUS_START_X, 2.40, 0.14);
    litmusStrip.rotation.z = 0.22;
    litmusStrip.visible = false;
    scene.add(litmusStrip);
    let litmusAnimT = 0;

    // 7. Kayu Uji Berbara / Menyala (Ujian Gas O₂ & H₂)
    const splint = APP.createWoodenSplint();
    splint.group.position.set(CATHODE_X + 0.14, 2.35, 0.16);
    splint.group.visible = false;
    scene.add(splint.group);

    // 8. Gelembung Gas Beranimasi (Anod & Katod)
    const anBubbleMat = new THREE.MeshBasicMaterial({ color: 0xd9f99d, transparent: true, opacity: 0.78 });
    const catBubbleMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.78 });
    const anBubbles = [];
    const catBubbles = [];
    for (let i = 0; i < 16; i++) {
      const ba = new THREE.Mesh(new THREE.SphereGeometry(0.024 + (i % 3) * 0.008, 8, 8), anBubbleMat);
      ba.userData = { seed: i * 0.19, ox: ((i % 4) - 1.5) * 0.04, oz: ((i % 3) - 1) * 0.04 };
      ba.visible = false;
      scene.add(ba);
      anBubbles.push(ba);

      const bc = new THREE.Mesh(new THREE.SphereGeometry(0.024 + (i % 3) * 0.008, 8, 8), catBubbleMat);
      bc.userData = { seed: i * 0.17, ox: ((i % 4) - 1.5) * 0.04, oz: ((i % 3) - 1) * 0.04 };
      bc.visible = false;
      scene.add(bc);
      catBubbles.push(bc);
    }

    // 9. Enap Cemar Anod (Anode Mud) jatuh & terkumpul di dasar sel bawah Anod (Modul 3)
    const sludgeGroup = new THREE.Group();
    sludgeGroup.position.set(ANODE_X, 0.05, 0);
    const sludgeMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.95 });
    const fallingSpecks = [];
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.032 + (i % 3) * 0.012, 0), sludgeMat);
      const a = (i / 18) * Math.PI * 2;
      const r = 0.04 + (i % 4) * 0.055;
      m.position.set(Math.cos(a) * r, (i % 2) * 0.02, Math.sin(a) * r);
      sludgeGroup.add(m);
    }
    sludgeGroup.scale.setScalar(0.01);
    sludgeGroup.visible = false;
    scene.add(sludgeGroup);

    // 10. Papan Label 3D Berkontras Tinggi (APP.createLabelSign)
    const cellSign = APP.createLabelSign("SEL ELEKTROLITIK / ELECTROLYTIC CELL", "HCl Pekat / Conc. 1.0 mol dm⁻³", {
      width: 1.56, height: 0.44, borderColor: "#38bdf8"
    });
    cellSign.mesh.position.set(CELL_X, 0.24, 1.18);
    cellSign.mesh.rotation.x = -0.22;
    scene.add(cellSign.mesh);

    const ammeterSign = APP.createLabelSign("AMMETER DC", "Skala / Scale 0.00 – 2.00 A", {
      width: 1.24, height: 0.36, borderColor: "#60a5fa"
    });
    ammeterSign.mesh.position.set(1.85, 1.46, -0.55);
    ammeterSign.mesh.rotation.y = -0.25;
    scene.add(ammeterSign.mesh);

    const switchSign = APP.createLabelSign("BATERI 6V & SUIS / BATTERY & SWITCH", "Suis Pisau / Knife Switch DC", {
      width: 1.28, height: 0.36, borderColor: "#fbbf24"
    });
    switchSign.mesh.position.set(1.85, 0.22, 1.88);
    switchSign.mesh.rotation.x = -0.35;
    switchSign.mesh.rotation.y = -0.18;
    scene.add(switchSign.mesh);

    const sludgeSign = APP.createLabelSign("ENAP CEMAR ANOD / ANODE SLUDGE", "Bendasing Tak Larut / Insoluble Impurities", {
      width: 1.02, height: 0.30, borderColor: "#f59e0b"
    });
    sludgeSign.mesh.position.set(ANODE_X - 0.12, 0.48, 0.72);
    sludgeSign.mesh.visible = false;
    scene.add(sludgeSign.mesh);

    // 11. Tangan Makmal Bersarung Tangan Automatik (AutoLabHand)
    // Nota: litmus & splint sudah mempunyai tangan sarung tangan terbina dalam!
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(batSw.switchHitObject, {
      offset: [0.46, 0.34, 0.0],
      rot: [0.18, 0.15, -0.22],
      pose: "press",
      scale: 0.96,
      priority: 3
    });
    autoHand.register(cell.group, {
      offset: [0.96, 0.95, 0.22],
      rot: [0.12, 0.22, -0.08],
      pose: "grip",
      scale: 0.95,
      priority: 1
    });

    for (let i = 0; i < 10; i++) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), sludgeMat);
      sp.userData = { seed: i * 0.23, ox: ((i % 5) - 2) * 0.05, oz: ((i % 3) - 1) * 0.04 };
      sp.visible = false;
      scene.add(sp);
      fallingSpecks.push(sp);
    }

    // ==================== CAMERA & MODULE SYNC ====================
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
      container.querySelectorAll(".ef3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-cam") === key);
      });
    }
    container.querySelectorAll(".ef3d-cam-btn").forEach((b) => {
      b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam")));
    });

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="ef3d-alert ${type}">${html}</div>` : "";
    }

    const COLOR_CLEAR = new THREE.Color(0xe0f2fe);
    const COLOR_CUSO4_DEEP = new THREE.Color(0x0284c7);
    const COLOR_CUSO4_PALE = new THREE.Color(0x93c5fd);

    function syncSceneVisibility() {
      const isConc = state.mod === "conc";
      const isElec = state.mod === "electrode";
      const isPurify = state.mod === "purify";
      const isPlate = state.mod === "plate";

      const useCarbon = isConc || (isElec && state.elecType === "carbon");
      carbAnode.group.visible = useCarbon;
      carbCathode.group.visible = useCarbon;
      cuAnode.group.visible = (isElec && state.elecType === "copper") || isPlate;
      cuCathode.group.visible = (isElec && state.elecType === "copper") || isPurify;
      impureAnode.group.visible = isPurify;
      spoonCathode.group.visible = isPlate;

      tubeAnode.group.visible = isConc || (isElec && state.elecType === "carbon");
      tubeCathode.group.visible = isConc;

      if (isConc) {
        cell.setElectrolyte(COLOR_CLEAR, 0.34);
        tubeAnode.setWaterColor(COLOR_CLEAR);
        tubeCathode.setWaterColor(COLOR_CLEAR);
        cellSign.setText(
          "SEL ELEKTROLITIK / ELECTROLYTIC CELL",
          state.hclConc === "concentrated" ? "HCl Pekat / Conc. 1.0 mol dm⁻³" : "HCl Cair / Dilute 0.0001 mol dm⁻³",
          state.hclConc === "concentrated" ? "#a3e635" : "#38bdf8"
        );
      } else if (isPurify) {
        cell.setElectrolyte(COLOR_CUSO4_DEEP, 0.62);
        tubeAnode.setWaterColor(COLOR_CUSO4_DEEP);
        cellSign.setText("SEL PENULENAN Cu / PURIFICATION CELL", "Cu(NO₃)₂ 1.0 mol dm⁻³", "#38bdf8");
      } else if (isPlate) {
        cell.setElectrolyte(COLOR_CUSO4_DEEP, 0.62);
        tubeAnode.setWaterColor(COLOR_CUSO4_DEEP);
        cellSign.setText("SEL PENYADURAN Cu / ELECTROPLATING CELL", "CuSO₄ 1.0 mol dm⁻³ (0.20 A)", "#f59e0b");
      } else {
        cell.setElectrolyte(COLOR_CUSO4_DEEP, 0.62);
        tubeAnode.setWaterColor(COLOR_CUSO4_DEEP);
        cellSign.setText(
          "SEL ELEKTROLITIK / ELECTROLYTIC CELL",
          state.elecType === "copper" ? "CuSO₄ 1.0 M • Elektrod / Electrodes Cu" : "CuSO₄ 1.0 M • Elektrod / Electrodes C",
          "#38bdf8"
        );
      }
      sludgeSign.mesh.visible = false;
    }

    function getCurrentMeta() {
      if (state.mod === "conc") {
        if (state.hclConc === "concentrated") {
          return {
            sp: "MODUL 1 / MODULE 1 • SP 9.4.3ii (HCl PEKAT / CONC. 1.0 M)",
            amps: 1.35,
            title: "Kesan Kepekatan: Asid Hidroklorik Pekat (1.0 mol dm⁻³)<span class=\"bi-en\">Effect of Concentration: Concentrated Hydrochloric Acid (1.0 mol dm⁻³)</span>",
            titleInline: "Kesan Kepekatan: HCl Pekat (1.0 M) <em class=\"bi-en-inline\">Effect of Concentration: Conc. HCl (1.0 M)</em>",
            ions: "H⁺, Cl⁻ dan OH⁻ <em class=\"bi-en-inline\">H⁺, Cl⁻ and OH⁻</em>",
            anObs: "Gelembung gas kuning kehijauan berbau sengit (Cl₂). Kertas litmus biru lembap bertukar merah lalu luntur menjadi putih.<span class=\"bi-en\">Bubbles of pungent greenish-yellow gas (Cl₂). Damp blue litmus paper turns red then bleaches white.</span>",
            anHalf: "2Cl⁻(ak) → Cl₂(g) + 2e⁻",
            anWhy: "Kepekatan ion Cl⁻ jauh lebih tinggi daripada ion OH⁻ → ion Cl⁻ dipilih untuk dinyahcas di anod.<span class=\"bi-en\">Concentration of Cl⁻ ions is much higher than OH⁻ ions → Cl⁻ ions are selectively discharged at the anode.</span>",
            catObs: "Gelembung gas tidak berwarna (H₂). Menghasilkan bunyi 'pop' dengan kayu uji bernyala.<span class=\"bi-en\">Bubbles of colourless gas (H₂). Produces a 'pop' sound with a burning wooden splinter.</span>",
            catHalf: "2H⁺(ak) + 2e⁻ → H₂(g)",
            catWhy: "Satu-satunya kation yang hadir ialah ion H⁺.<span class=\"bi-en\">The only cation present is the H⁺ ion.</span>"
          };
        }
        return {
          sp: "MODUL 1 / MODULE 1 • SP 9.4.3ii (HCl CAIR / DILUTE 0.0001 M)",
          amps: 0.72,
          title: "Kesan Kepekatan: Asid Hidroklorik Cair (0.0001 mol dm⁻³)<span class=\"bi-en\">Effect of Concentration: Dilute Hydrochloric Acid (0.0001 mol dm⁻³)</span>",
          titleInline: "Kesan Kepekatan: HCl Cair (0.0001 M) <em class=\"bi-en-inline\">Effect of Concentration: Dilute HCl (0.0001 M)</em>",
          ions: "H⁺, Cl⁻ dan OH⁻ <em class=\"bi-en-inline\">H⁺, Cl⁻ and OH⁻</em>",
          anObs: "Gelembung gas tidak berwarna (O₂). Menyalakan semula kayu uji berbara dengan marak.<span class=\"bi-en\">Bubbles of colourless gas (O₂). Relights a glowing wooden splinter brightly.</span>",
          anHalf: "4OH⁻(ak) → O₂(g) + 2H₂O(ce) + 4e⁻",
          anWhy: "Dalam larutan cair, kepekatan Cl⁻ rendah; nilai E° bagi OH⁻ (+0.40 V) lebih negatif daripada Cl⁻ (+1.36 V) → ion OH⁻ dipilih.<span class=\"bi-en\">In dilute solution, Cl⁻ concentration is low; E° value of OH⁻ (+0.40 V) is more negative than Cl⁻ (+1.36 V) → OH⁻ ions are selected.</span>",
          catObs: "Gelembung gas tidak berwarna (H₂). Menghasilkan bunyi 'pop' dengan kayu uji bernyala.<span class=\"bi-en\">Bubbles of colourless gas (H₂). Produces a 'pop' sound with a burning wooden splinter.</span>",
          catHalf: "2H⁺(ak) + 2e⁻ → H₂(g)",
          catWhy: "Satu-satunya kation yang hadir ialah ion H⁺.<span class=\"bi-en\">The only cation present is the H⁺ ion.</span>"
        };
      }
      if (state.mod === "electrode") {
        if (state.elecType === "copper") {
          return {
            sp: "MODUL 2 / MODULE 2 • SP 9.4.3iii (ELEKTROD KUPRUM / COPPER)",
            amps: 1.10,
            title: "Kesan Jenis Elektrod: CuSO₄ dengan Elektrod Kuprum (Aktif)<span class=\"bi-en\">Effect of Type of Electrode: CuSO₄ with Copper Electrodes (Active)</span>",
            titleInline: "Elektrod Kuprum (Aktif) <em class=\"bi-en-inline\">Copper Electrodes (Active)</em>",
            ions: "Cu²⁺, SO₄²⁻, H⁺ dan OH⁻ (Anod aktif Cu) <em class=\"bi-en-inline\">Cu²⁺, SO₄²⁻, H⁺ and OH⁻ (Active Cu anode)</em>",
            anObs: "Kepingan kuprum anod menipis dan melarut. Tiada gas dibebaskan.<span class=\"bi-en\">Copper anode plate becomes thinner and dissolves. No gas is released.</span>",
            anHalf: "Cu(p) → Cu²⁺(ak) + 2e⁻",
            anWhy: "Kuprum ialah elektrod aktif — atom kuprum di anod mengion menghasilkan ion Cu²⁺ ke dalam larutan.<span class=\"bi-en\">Copper is an active electrode — copper atoms at the anode ionise to form Cu²⁺ ions into the solution.</span>",
            catObs: "Enapan pepejal perang kuprum menebal di katod. Keamatan warna biru larutan CuSO₄ KEKAL TIDAK BERUBAH!<span class=\"bi-en\">Brown solid copper deposit thickens at the cathode. Blue colour intensity of CuSO₄ solution REMAINS UNCHANGED!</span>",
            catHalf: "Cu²⁺(ak) + 2e⁻ → Cu(p)",
            catWhy: "Kadar pembentukan ion Cu²⁺ di anod sama dengan kadar nyahcas ion Cu²⁺ di katod → kepekatan ion Cu²⁺ kekal malar.<span class=\"bi-en\">Rate of Cu²⁺ ion formation at the anode equals rate of Cu²⁺ ion discharge at the cathode → concentration of Cu²⁺ ions remains constant.</span>"
          };
        }
        return {
          sp: "MODUL 2 / MODULE 2 • SP 9.4.3iii (ELEKTROD KARBON / CARBON)",
          amps: 0.92,
          title: "Perbandingan: CuSO₄ dengan Elektrod Karbon (Lengai)<span class=\"bi-en\">Comparison: CuSO₄ with Carbon Electrodes (Inert)</span>",
          titleInline: "Elektrod Karbon (Lengai) <em class=\"bi-en-inline\">Carbon Electrodes (Inert)</em>",
          ions: "Cu²⁺, SO₄²⁻, H⁺ dan OH⁻ <em class=\"bi-en-inline\">Cu²⁺, SO₄²⁻, H⁺ and OH⁻</em>",
          anObs: "Gelembung gas oksigen tidak berwarna dibebaskan (menyalakan kayu uji berbara).<span class=\"bi-en\">Bubbles of colourless oxygen gas are released (relights a glowing wooden splinter).</span>",
          anHalf: "4OH⁻(ak) → O₂(g) + 2H₂O(ce) + 4e⁻",
          anWhy: "Elektrod karbon bersifat lengai; nilai E° bagi OH⁻ (+0.40 V) lebih negatif daripada SO₄²⁻ (+2.01 V).<span class=\"bi-en\">Carbon electrode is inert; E° value of OH⁻ (+0.40 V) is more negative than SO₄²⁻ (+2.01 V).</span>",
          catObs: "Enapan perang kuprum pada katod karbon. Keamatan warna biru larutan CuSO₄ SEMAKIN PUDAR.<span class=\"bi-en\">Brown copper deposit on carbon cathode. Blue colour intensity of CuSO₄ solution BECOMES PALER.</span>",
          catHalf: "Cu²⁺(ak) + 2e⁻ → Cu(p)",
          catWhy: "Kepekatan ion Cu²⁺ berkurang kerana ion Cu²⁺ dinyahcas di katod tanpa diganti dari anod.<span class=\"bi-en\">Concentration of Cu²⁺ ions decreases because Cu²⁺ ions are discharged at the cathode without being replaced from the anode.</span>"
        };
      }
      if (state.mod === "purify") {
        return {
          sp: "MODUL 3 / MODULE 3 • SP 9.4.5a (PENULENAN KUPRUM / PURIFICATION)",
          amps: 1.05,
          title: "Penulenan Logam Kuprum Tidak Tulen dalam Cu(NO₃)₂ 1.0 M (Aktiviti 1H)<span class=\"bi-en\">Purification of Impure Copper Metal in 1.0 M Cu(NO₃)₂ (Activity 1H)</span>",
          titleInline: "Penulenan Kuprum Tidak Tulen <em class=\"bi-en-inline\">Purification of Impure Copper</em>",
          ions: "Cu²⁺, NO₃⁻, H⁺ dan OH⁻ <em class=\"bi-en-inline\">Cu²⁺, NO₃⁻, H⁺ and OH⁻</em>",
          anObs: "Bongkah kuprum tak tulen (Anod +) menipis dan melarut; bendasing tak larut gugur membentuk enap cemar anod di dasar sel.<span class=\"bi-en\">Impure copper block (Anode +) becomes thinner and dissolves; insoluble impurities fall to form anode sludge at the bottom of the cell.</span>",
          anHalf: "Cu(p) → Cu²⁺(ak) + 2e⁻",
          anWhy: "Kuprum tak tulen MESTI dijadikan Anod (+) supaya atom kuprum mengion ke dalam elektrolit manakala bendasing mendap di bawah anod.<span class=\"bi-en\">Impure copper MUST be made the Anode (+) so copper atoms ionise into the electrolyte while impurities settle beneath the anode.</span>",
          catObs: "Kepingan kuprum tulen (Katod −) menebal dengan enapan perang kuprum tulen berkilat. Warna biru larutan kekal.<span class=\"bi-en\">Pure copper plate (Cathode −) thickens with shiny brown pure copper deposit. Blue colour of solution remains unchanged.</span>",
          catHalf: "Cu²⁺(ak) + 2e⁻ → Cu(p)",
          catWhy: "Ion Cu²⁺ tertarik ke katod (−) dan dinyahcas membentuk lapisan kuprum tulen.<span class=\"bi-en\">Cu²⁺ ions are attracted to the cathode (−) and discharged to form a layer of pure copper.</span>"
        };
      }
      return {
        sp: "MODUL 4 / MODULE 4 • SP 9.4.5b (PENYADURAN SUDU BESI / ELECTROPLATING)",
        amps: 0.20,
        title: "Penyaduran Sudu Besi dengan Logam Kuprum (Aktiviti 1G)<span class=\"bi-en\">Electroplating of an Iron Spoon with Copper Metal (Activity 1G)</span>",
        titleInline: "Penyaduran Sudu Besi <em class=\"bi-en-inline\">Electroplating of Iron Spoon</em>",
        ions: "Cu²⁺, SO₄²⁻, H⁺ dan OH⁻ <em class=\"bi-en-inline\">Cu²⁺, SO₄²⁻, H⁺ and OH⁻</em>",
        anObs: "Kepingan kuprum (Anod +) menipis secara perlahan. Keamatan warna biru larutan CuSO₄ kekal.<span class=\"bi-en\">Copper plate (Anode +) gradually becomes thinner. Blue colour intensity of CuSO₄ solution remains unchanged.</span>",
        anHalf: "Cu(p) → Cu²⁺(ak) + 2e⁻",
        anWhy: "Logam penyadur (kuprum) dijadikan Anod (+) untuk membekalkan ion Cu²⁺ secara berterusan.<span class=\"bi-en\">The plating metal (copper) is made the Anode (+) to continuously supply Cu²⁺ ions.</span>",
        catObs: "Sudu besi (Katod −) disadur dengan lapisan kuprum perang kemerahan yang sekata dan berkilat (arus kecil 0.20 A &amp; diputar perlahan).<span class=\"bi-en\">Iron spoon (Cathode −) is electroplated with an even, shiny reddish-brown copper layer (low current 0.20 A &amp; rotated slowly).</span>",
        catHalf: "Cu²⁺(ak) + 2e⁻ → Cu(p)",
        catWhy: "Objek yang hendak disadur (sudu besi) MESTI dijadikan Katod (−) supaya ion Cu²⁺ terenap pada permukaannya.<span class=\"bi-en\">The object to be electroplated (iron spoon) MUST be made the Cathode (−) so Cu²⁺ ions are deposited on its surface.</span>"
      };
    }

    function renderSummary() {
      const m = getCurrentMeta();
      if (!state.switchOn && state.progress < 0.25) {
        summarySlot.innerHTML = "";
        return;
      }
      summarySlot.innerHTML = `
        <div class="ef3d-summary">
          <h4 style="margin:0 0 6px 0;color:#7dd3fc;font-size:0.93rem;">✅ Rumusan &amp; Persamaan Setengah KSSM: ${m.titleInline}<span class="bi-en">Summary &amp; Half-Equations (KSSM)</span></h4>
          <p style="margin:0 0 6px 0;font-size:0.74rem;color:#94a3b8;">Ion hadir dalam elektrolit <em class="bi-en-inline">Ions present in electrolyte</em>: <strong style="color:#e2e8f0;">${m.ions}</strong></p>
          <table class="ef3d-table">
            <thead>
              <tr><th>Elektrod<span class="bi-en">Electrode</span></th><th>Pemerhatian 3D<span class="bi-en">3D Observation</span></th><th>Persamaan Setengah<span class="bi-en">Half-Equation</span></th><th>Sebab / Penerangan KSSM<span class="bi-en">Reason / KSSM Explanation</span></th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong style="color:#fca5a5;">Anod (+)<span class="bi-en">Anode (+)</span></strong></td>
                <td>${m.anObs}</td>
                <td class="ef3d-eq">${m.anHalf}</td>
                <td>${m.anWhy}</td>
              </tr>
              <tr>
                <td><strong style="color:#93c5fd;">Katod (−)<span class="bi-en">Cathode (−)</span></strong></td>
                <td>${m.catObs}</td>
                <td class="ef3d-eq">${m.catHalf}</td>
                <td>${m.catWhy}</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }

    function renderUI() {
      const m = getCurrentMeta();
      container.querySelectorAll(".ef3d-mod-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-mod") === state.mod);
      });
      hudK.textContent = m.sp;
      hudV.textContent = state.switchOn
        ? `Suis ON / Switch ON • ${m.amps.toFixed(2)} A`
        : "Suis Terbuka / Switch Open (0.00 A)";

      let subHtml = "";
      if (state.mod === "conc") {
        subHtml = `
          <div class="ef3d-subbar">
            <button type="button" id="ef3SubConc" class="ef3d-sub-btn ${state.hclConc === "concentrated" ? "active" : ""}">🧪 HCl Pekat (1.0 M) <em class="bi-en-inline">Conc. HCl</em></button>
            <button type="button" id="ef3SubDil" class="ef3d-sub-btn ${state.hclConc === "dilute" ? "active" : ""}">💧 HCl Cair (0.0001 M) <em class="bi-en-inline">Dilute HCl</em></button>
          </div>
        `;
      } else if (state.mod === "electrode") {
        subHtml = `
          <div class="ef3d-subbar">
            <button type="button" id="ef3SubCu" class="ef3d-sub-btn ${state.elecType === "copper" ? "active" : ""}">🟧 Elektrod Kuprum <em class="bi-en-inline">Copper</em></button>
            <button type="button" id="ef3SubC" class="ef3d-sub-btn ${state.elecType === "carbon" ? "active" : ""}">⬛ Elektrod Karbon <em class="bi-en-inline">Carbon</em></button>
          </div>
        `;
      }

      let gasBtnsHtml = "";
      if (state.mod === "conc") {
        const anLabel = state.hclConc === "concentrated"
          ? "🟦 2a. Uji Gas Anod (Cl₂) dengan Kertas Litmus Biru Lembap <em class=\"bi-en-inline\">Test Anode Gas (Cl₂) with Damp Blue Litmus Paper</em>"
          : "🔥 2a. Uji Gas Anod (O₂) dengan Kayu Uji Berbara <em class=\"bi-en-inline\">Test Anode Gas (O₂) with Glowing Splinter</em>";
        gasBtnsHtml = `
          <button type="button" id="ef3TestAnode" class="ef3d-btn ef3d-btn-amber" ${!state.switchOn ? "disabled" : ""}>${anLabel}</button>
          <button type="button" id="ef3TestCathode" class="ef3d-btn ef3d-btn-blue" ${!state.switchOn ? "disabled" : ""}>💥 2b. Uji Gas Katod (H₂) dengan Kayu Uji Bernyala <em class="bi-en-inline">Test Cathode Gas (H₂) with Burning Splinter</em></button>
        `;
      } else if (state.mod === "electrode" && state.elecType === "carbon") {
        gasBtnsHtml = `
          <button type="button" id="ef3TestAnode" class="ef3d-btn ef3d-btn-amber" ${!state.switchOn ? "disabled" : ""}>🔥 2. Uji Gas Anod (O₂) dengan Kayu Uji Berbara <em class="bi-en-inline">Test Anode Gas (O₂) with Glowing Splinter</em></button>
        `;
      }

      actionCard.innerHTML = `
        <h4>${m.title}</h4>
        <p>${
          state.mod === "conc"
            ? "Bandingkan hasil elektrolisis di anod bagi HCl pekat (gas Cl₂ kuning kehijauan) vs HCl cair (gas O₂ tidak berwarna).<span class=\"bi-en\">Compare the electrolysis products at the anode for concentrated HCl (greenish-yellow Cl₂ gas) vs dilute HCl (colourless O₂ gas).</span>"
            : state.mod === "electrode"
              ? "Bandingkan elektrod kuprum aktif (warna biru larutan CuSO₄ kekal) vs elektrod karbon lengai (warna biru semakin pudar).<span class=\"bi-en\">Compare active copper electrodes (blue colour of CuSO₄ solution remains unchanged) vs inert carbon electrodes (blue colour fades).</span>"
              : state.mod === "purify"
                ? "Kuprum tak tulen disambung ke Anod (+) dan kuprum tulen ke Katod (−). Hidupkan suis untuk melihat enap cemar anod gugur ke dasar sel.<span class=\"bi-en\">Impure copper is connected to the Anode (+) and pure copper to the Cathode (−). Turn on the switch to observe anode sludge settling at the bottom.</span>"
                : "Kepingan kuprum di Anod (+) dan sudu besi di Katod (−) dengan arus kecil 0.20 A untuk menghasilkan saduran kuprum yang sekata.<span class=\"bi-en\">Copper plate at the Anode (+) and iron spoon at the Cathode (−) with a low current of 0.20 A to produce an even copper electroplating layer.</span>"
        }</p>
        ${subHtml}
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
          <button type="button" id="ef3SwitchBtn" class="ef3d-btn ${state.switchOn ? "ef3d-btn-amber" : "ef3d-btn-primary"}">
            ${state.switchOn ? "⚡ Matikan Suis Litar (OFF) <em class=\"bi-en-inline\">Turn OFF Circuit Switch</em>" : "⚡ 1. Hidupkan Suis Litar 6V DC (ON) <em class=\"bi-en-inline\">Turn ON 6V DC Circuit Switch</em>"}
          </button>
          ${gasBtnsHtml}
        </div>
      `;

      const bConc = actionCard.querySelector("#ef3SubConc");
      if (bConc) bConc.addEventListener("click", () => { state.hclConc = "concentrated"; resetMod(); autoHand.pulse(cell.group, 1.0); });
      const bDil = actionCard.querySelector("#ef3SubDil");
      if (bDil) bDil.addEventListener("click", () => { state.hclConc = "dilute"; resetMod(); autoHand.pulse(cell.group, 1.0); });
      const bCu = actionCard.querySelector("#ef3SubCu");
      if (bCu) bCu.addEventListener("click", () => { state.elecType = "copper"; resetMod(); autoHand.pulse(cell.group, 1.0); });
      const bC = actionCard.querySelector("#ef3SubC");
      if (bC) bC.addEventListener("click", () => { state.elecType = "carbon"; resetMod(); autoHand.pulse(cell.group, 1.0); });

      actionCard.querySelector("#ef3SwitchBtn").addEventListener("click", () => {
        state.switchOn = !state.switchOn;
        batSw.setSwitchClosed(state.switchOn);
        ammeter.setTargetCurrent(state.switchOn ? m.amps : 0);
        autoHand.pulse(batSw.switchHitObject, 1.2);
        if (state.switchOn) {
          setCameraPreset("cell");
          if (state.mod === "conc") {
            setFeedback("info", state.hclConc === "concentrated"
              ? "⚡ <strong>Suis ON (1.35 A):</strong> Gelembung gas <strong>kuning kehijauan (Cl₂)</strong> naik di anod dan gas tidak berwarna <strong>(H₂)</strong> di katod! Jalankan ujian gas di Langkah 2.<span class=\"bi-en\">Switch ON (1.35 A): Greenish-yellow gas bubbles (Cl₂) rise at the anode and colourless gas (H₂) at the cathode! Perform the gas tests in Step 2.</span>"
              : "⚡ <strong>Suis ON (0.72 A):</strong> Gelembung gas tidak berwarna <strong>(O₂)</strong> naik di anod dan <strong>(H₂)</strong> di katod! Jalankan ujian kayu uji di Langkah 2.<span class=\"bi-en\">Switch ON (0.72 A): Colourless gas bubbles (O₂) rise at the anode and (H₂) at the cathode! Perform the wooden splinter tests in Step 2.</span>");
          } else if (state.mod === "electrode") {
            setFeedback("success", state.elecType === "copper"
              ? "⚡ <strong>Elektrod Kuprum Aktif (1.10 A):</strong> Anod kuprum menipis, katod kuprum menebal perang, dan <strong>keamatan warna biru CuSO₄ kekal tidak berubah</strong>!<span class=\"bi-en\">Active Copper Electrodes (1.10 A): Copper anode becomes thinner, copper cathode thickens with brown deposit, and the blue colour intensity of CuSO₄ remains unchanged!</span>"
              : "⚡ <strong>Elektrod Karbon Lengai (0.92 A):</strong> Gas O₂ terbebas di anod, enapan perang Cu di katod, dan <strong>warna biru CuSO₄ semakin pudar</strong>!<span class=\"bi-en\">Inert Carbon Electrodes (0.92 A): O₂ gas is released at the anode, brown Cu deposit forms at the cathode, and the blue colour of CuSO₄ becomes paler!</span>");
          } else if (state.mod === "purify") {
            setFeedback("success", "⚡ <strong>Penulenan Kuprum Aktif (1.05 A):</strong> Anod kuprum tak tulen melarut dalam Cu(NO₃)₂ 1.0 M, <strong>enap cemar anod</strong> gugur ke dasar sel di bawah anod, manakala katod kuprum tulen menebal!<span class=\"bi-en\">Active Copper Purification (1.05 A): Impure copper anode dissolves in 1.0 M Cu(NO₃)₂, anode sludge falls to the bottom below the anode, while the pure copper cathode thickens!</span>");
          } else {
            setFeedback("success", "⚡ <strong>Penyaduran Sudu Besi (0.20 A):</strong> Sudu besi di katod (−) berputar perlahan dan disadur secara sekata dengan lapisan kuprum perang berkilat!<span class=\"bi-en\">Electroplating Iron Spoon (0.20 A): The iron spoon at the cathode (−) rotates slowly and is evenly electroplated with a shiny brown copper layer!</span>");
          }
        } else {
          setFeedback("info", "🔌 Suis litar dimatikan (0.00 A).<span class=\"bi-en\">Circuit switch turned OFF (0.00 A).</span>");
        }
        renderUI();
        renderSummary();
      });

      const bTestAn = actionCard.querySelector("#ef3TestAnode");
      if (bTestAn) {
        bTestAn.addEventListener("click", () => {
          state.testedAnode = true;
          setCameraPreset("gas");
          if (state.mod === "conc" && state.hclConc === "concentrated") {
            litmusAnimT = 0.001;
            litmusStrip.visible = true;
            litmusStrip.position.x = LITMUS_START_X;
            litmus.setOriginalColor("blue");
            litmus.setTag("LITMUS BIRU / BLUE", "#60a5fa");
            splint.group.visible = false;
            setFeedback("success", "🟦→🟥→⬜ <strong>Pengesahan Gas Cl₂:</strong> Kertas litmus biru lembap di mulut tabung anod bertukar <strong>MERAH dahulu lalu LUNTUR menjadi PUTIH</strong> — mengesahkan gas <strong>klorin (Cl₂)</strong>!<span class=\"bi-en\">Confirmation of Cl₂ Gas: Damp blue litmus paper at the mouth of the anode tube turns RED first and then BLEACHES WHITE — confirming chlorine gas (Cl₂)!</span>");
          } else {
            litmusStrip.visible = false;
            splint.group.visible = true;
            splint.group.position.set(ANODE_X + 0.05, 2.32, 0.14);
            splint.setMode("relight");
            setFeedback("success", "🔥 <strong>Pengesahan Gas O₂:</strong> Kayu uji berbara <strong>menyala semula dengan marak</strong> di tabung anod — mengesahkan gas <strong>oksigen (O₂)</strong>!<span class=\"bi-en\">Confirmation of O₂ Gas: Glowing wooden splinter relights brightly at the anode tube — confirming oxygen gas (O₂)!</span>");
          }
          renderSummary();
        });
      }

      const bTestCat = actionCard.querySelector("#ef3TestCathode");
      if (bTestCat) {
        bTestCat.addEventListener("click", () => {
          state.testedCathode = true;
          setCameraPreset("gas");
          litmusStrip.visible = false;
          splint.group.visible = true;
          splint.group.position.set(CATHODE_X + 0.05, 2.32, 0.14);
          splint.setMode("pop");
          playPopSound();
          setFeedback("success", "💥 <strong>Pengesahan Gas H₂:</strong> Kayu uji bernyala menghasilkan bunyi <strong>'POP!'</strong> di mulut tabung katod — mengesahkan gas <strong>hidrogen (H₂)</strong>!<span class=\"bi-en\">Confirmation of H₂ Gas: Burning wooden splinter produces a 'POP!' sound at the mouth of the cathode tube — confirming hydrogen gas (H₂)!</span>");
          renderSummary();
        });
      }
    }

    function resetMod() {
      state.switchOn = false;
      state.progress = 0;
      state.testedAnode = false;
      state.testedCathode = false;
      batSw.setSwitchClosed(false);
      ammeter.setTargetCurrent(0);
      carbCathode.setCopperDeposit(0);
      cuAnode.setProgress(0);
      cuCathode.setProgress(0);
      impureAnode.setProgress(0);
      spoonCathode.setPlating(0, 0);
      tubeAnode.setGasFraction(0);
      tubeCathode.setGasFraction(0);
      litmusStrip.visible = false;
      litmusAnimT = 0;
      litmusStrip.position.x = LITMUS_START_X;
      litmus.setOriginalColor("blue");
      litmus.setTag("LITMUS BIRU / BLUE", "#60a5fa");
      splint.group.visible = false;
      splint.setMode("off");
      sludgeGroup.visible = false;
      sludgeGroup.scale.setScalar(0.01);
      anBubbles.forEach((b) => { b.visible = false; });
      catBubbles.forEach((b) => { b.visible = false; });
      fallingSpecks.forEach((sp) => { sp.visible = false; });
      syncSceneVisibility();
      setCameraPreset("overview");
      const m = getCurrentMeta();
      setFeedback("info", `🧪 <strong>${m.titleInline}:</strong> Klik <strong>Hidupkan Suis Litar 6V DC</strong> untuk memulakan elektrolisis.<span class="bi-en">Click Turn ON 6V DC Circuit Switch to start electrolysis.</span>`);
      renderUI();
      renderSummary();
    }

    container.querySelectorAll(".ef3d-mod-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.mod = b.getAttribute("data-mod");
        resetMod();
      });
    });
    container.querySelector("#ef3ResetBtn").addEventListener("click", resetMod);

    // ==================== ANIMATION LOOP ====================
    let rafId = 0, disposed = false, lastTs = performance.now(), elapsed = 0;
    const tmpCol = new THREE.Color();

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

      batSw.updateSwitch(dt);
      ammeter.updateNeedle(dt);
      splint.updateSplint(elapsed, dt);

      // Animasi 3-peringkat kertas litmus Cl₂: Masuk Biru -> MERAH (berasid) -> LUNTUR PUTIH!
      if (litmusStrip.visible && litmusAnimT > 0 && litmusAnimT < 1) {
        litmusAnimT = Math.min(1, litmusAnimT + dt * 0.36);
        const slideK = Math.min(1, litmusAnimT / 0.25);
        litmusStrip.position.x = LITMUS_START_X + (LITMUS_TARGET_X - LITMUS_START_X) * slideK;
        if (litmusAnimT > 0.25) {
          const cK = Math.min(1, (litmusAnimT - 0.25) / 0.75);
          litmus.setReactionProgress(cK, "white", "red");
          if (cK < 0.55) {
            litmus.setTag("BIRU → MERAH / RED (ASID)", "#f87171");
          } else {
            litmus.setTag("LUNTUR / BLEACHED (Cl₂)!", "#f8fafc");
          }
        }
      }

      if (state.switchOn) {
        state.progress = Math.min(1, state.progress + dt * 0.28);

        if (state.mod === "conc") {
          const isCl2 = state.hclConc === "concentrated";
          anBubbleMat.color.setHex(isCl2 ? 0xbef264 : 0xe0f2fe);
          tubeAnode.setGasFraction(state.progress * (isCl2 ? 0.62 : 0.42));
          tubeCathode.setGasFraction(state.progress * (isCl2 ? 0.62 : 0.78));
          anBubbles.forEach((b) => {
            b.visible = true;
            const cyc = (elapsed * 0.85 + b.userData.seed) % 1;
            b.position.set(ANODE_X + b.userData.ox, 0.22 + cyc * 1.45, b.userData.oz);
          });
          catBubbles.forEach((b) => {
            b.visible = true;
            const cyc = (elapsed * 0.95 + b.userData.seed) % 1;
            b.position.set(CATHODE_X + b.userData.ox, 0.22 + cyc * 1.45, b.userData.oz);
          });
        } else if (state.mod === "electrode") {
          if (state.elecType === "copper") {
            cuAnode.setProgress(state.progress);
            cuCathode.setProgress(state.progress);
            cell.setElectrolyte(COLOR_CUSO4_DEEP, 0.62); // KEKAL BIRU!
          } else {
            carbCathode.setCopperDeposit(state.progress);
            tmpCol.lerpColors(COLOR_CUSO4_DEEP, COLOR_CUSO4_PALE, state.progress * 0.85);
            cell.setElectrolyte(tmpCol, 0.62 - state.progress * 0.24); // SEMAKIN PUDAR!
            tubeAnode.setGasFraction(state.progress * 0.52);
            anBubbleMat.color.setHex(0xe0f2fe);
            anBubbles.forEach((b) => {
              b.visible = true;
              const cyc = (elapsed * 0.78 + b.userData.seed) % 1;
              b.position.set(ANODE_X + b.userData.ox, 0.22 + cyc * 1.45, b.userData.oz);
            });
          }
        } else if (state.mod === "purify") {
          impureAnode.setProgress(state.progress);
          cuCathode.setProgress(state.progress);
          sludgeGroup.visible = state.progress > 0.06;
          sludgeSign.mesh.visible = state.progress > 0.25;
          sludgeGroup.scale.setScalar(Math.max(0.05, state.progress));
          fallingSpecks.forEach((sp) => {
            sp.visible = state.progress < 0.96;
            const cyc = (elapsed * 0.65 + sp.userData.seed) % 1;
            sp.position.set(ANODE_X + sp.userData.ox, 0.92 - cyc * 0.85, sp.userData.oz);
          });
        } else if (state.mod === "plate") {
          cuAnode.setProgress(state.progress * 0.75);
          spoonCathode.setPlating(state.progress, elapsed);
        }
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 540);
      const h = Math.max(300, stageWrap.clientHeight || 465);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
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

  global.KIMIA_ELECTROLYSIS_FACTORS_3D = {
    mountElectrolysisFactorsAppLab3D
  };
})(window);
