/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 1 (SP 1.2.2)
   Kesan Suhu terhadap Keterlarutan Garam Kalium Nitrat (KNO₃) dalam Air
   Naik taraf 3D bagi ID simulasi `safety` (T4 Bab 1 — SP 1.2.2).
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     Beaker, BunsenBurner, TripodAndGauze, Thermometer, GlassRod,
     ElectronicBalance, MeasuringCylinder.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const TEMP_SETS = [
    { temp: 30, label: "30.0 °C", maxG: 23.0 },
    { temp: 40, label: "40.0 °C", maxG: 32.0 },
    { temp: 50, label: "50.0 °C", maxG: 43.0 },
    { temp: 60, label: "60.0 °C", maxG: 55.0 },
    { temp: 70, label: "70.0 °C", maxG: 69.0 },
    { temp: 80, label: "80.0 °C", maxG: 84.5 }
  ];

  const CAM_PRESETS = {
    overview: { pos: [0.10, 3.15, 7.05], target: [0.05, 1.85, 0.0] },
    thermometer: { pos: [-0.26, 3.22, 2.02], target: [-0.26, 3.04, 0.02] },
    beaker: { pos: [0.08, 2.52, 2.58], target: [0.0, 2.12, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("st3d-styles")) return;
    const s = document.createElement("style");
    s.id = "st3d-styles";
    s.textContent = `
      .st3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.30); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .st3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .st3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(14,165,233,0.18); border: 1px solid rgba(56,189,248,0.5); color: #bae6fd; }
      .st3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .st3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .st3d-cam-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .st3d-temps { display: grid; grid-template-columns: repeat(6,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      @media (max-width:780px){ .st3d-temps { grid-template-columns: repeat(3,minmax(0,1fr)); } }
      .st3d-temp-btn { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 8px 9px; font-size: 0.78rem; font-weight: 800; cursor: pointer; text-align: center; display: flex; flex-direction: column; gap: 2px; transition: transform 0.12s ease, border-color 0.15s ease; }
      .st3d-temp-btn:hover { transform: translateY(-1px); border-color: rgba(56,189,248,0.7); }
      .st3d-temp-btn.active { background: linear-gradient(135deg,#ea580c,#f97316); border-color: #fdba74; color: #fff; }
      .st3d-temp-btn.done { border-color: rgba(52,211,153,0.68); }
      .st3d-temp-sub { font-size: 0.65rem; font-weight: 600; opacity: 0.88; }
      .st3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .st3d-grid { grid-template-columns: 1fr; } }
      .st3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .st3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .st3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; min-width: 155px; }
      .st3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(52,211,153,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .st3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .st3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .st3d-card { background: rgba(15,23,42,0.86); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .st3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .st3d-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .st3d-steps { display: flex; gap: 6px; margin-bottom: 2px; }
      .st3d-step-tag { flex: 1; text-align: center; font-size: 0.67rem; font-weight: 800; padding: 5px 6px; border-radius: 8px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.22); }
      .st3d-step-tag.active { background: rgba(14,165,233,0.22); color: #7dd3fc; border-color: rgba(56,189,248,0.62); }
      .st3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .st3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .st3d-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .st3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .st3d-btn-flame { background: linear-gradient(135deg,#ea580c,#f97316); color: #fff; }
      .st3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .st3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .st3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .st3d-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .st3d-btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 8px; }
      .st3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .st3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .st3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .st3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .st3d-metrics { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 7px; margin-top: 8px; }
      .st3d-metric { background: rgba(30,41,59,0.75); border: 1px solid rgba(148,163,184,0.22); border-radius: 9px; padding: 7px 9px; }
      .st3d-metric small { display: block; font-size: 0.65rem; color: #94a3b8; font-weight: 700; text-transform: uppercase; }
      .st3d-metric strong { font-family: 'JetBrains Mono', monospace; font-size: 0.92rem; color: #f8fafc; }
      .st3d-results-grid { margin-top: 14px; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.05fr); gap: 14px; align-items: start; }
      @media (max-width:900px){ .st3d-results-grid { grid-template-columns: 1fr; } }
      .st3d-summary-box { background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.42); border-radius: 14px; padding: 14px; }
      .st3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .st3d-table th, .st3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 6px 8px; text-align: center; }
      .st3d-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
    `;
    document.head.appendChild(s);
  }

  function createSpatula3D() {
    const group = new THREE.Group();
    group.name = "SpatulaMakmal";

    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.22 });
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45, metalness: 0.15 });

    // Pemegang spatula
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.56, 14), handleMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0.68, 0, 0);
    group.add(handle);

    // Batang keluli tahan karat
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.018, 0.055), steelMat);
    shaft.position.set(0.16, 0, 0);
    group.add(shaft);

    // Sudu spatula sedikit melengkung di hujung kiri (x = -0.20)
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.016, 0.11), steelMat);
    scoop.position.set(-0.22, -0.01, 0);
    scoop.rotation.z = 0.12;
    group.add(scoop);

    // Timbunan serbuk putih KNO₃ (2.0 g) di atas sudu spatula
    const saltMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
    const saltMound = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.09, 12), saltMat);
    saltMound.position.set(-0.22, 0.045, 0);
    saltMound.visible = false;
    group.add(saltMound);

    function setHasSalt(v) {
      saltMound.visible = !!v;
    }

    function setHighlight(active) {
      handleMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
      handleMat.emissiveIntensity = active ? 0.55 : 0;
    }

    return { group, setHasSalt, setHighlight, hitObject: group };
  }

  function buildSolubilityGraphSVG(recordedMap) {
    const W = 440;
    const H = 265;
    const padL = 54;
    const padR = 20;
    const padT = 22;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const minT = 20;
    const maxT = 90;
    const minG = 0;
    const maxG = 100;

    const xOf = (t) => padL + ((t - minT) / (maxT - minT)) * plotW;
    const yOf = (g) => padT + plotH - ((g - minG) / (maxG - minG)) * plotH;

    let grid = "";
    for (let t = 20; t <= 90; t += 10) {
      const x = xOf(t);
      grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
      grid += `<text x="${x}" y="${padT + plotH + 16}" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="JetBrains Mono,monospace">${t}</text>`;
    }
    for (let g = 0; g <= 100; g += 10) {
      const y = yOf(g);
      grid += `<line x1="${padL}" y1="${y}" x2="${padL + plotW}" y2="${y}" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
      grid += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" fill="#94a3b8" font-size="10" font-family="JetBrains Mono,monospace">${g}</text>`;
    }

    const pts = TEMP_SETS
      .filter((ts) => recordedMap[ts.temp] !== undefined)
      .map((ts) => ({ t: ts.temp, g: recordedMap[ts.temp], x: xOf(ts.temp), y: yOf(recordedMap[ts.temp]) }));

    let curveSvg = "";
    if (pts.length >= 2) {
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const cx = ((prev.x + curr.x) / 2).toFixed(1);
        d += ` Q ${cx} ${((prev.y + curr.y) / 2 + 4).toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
      }
      curveSvg = `<path d="${d}" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>`;
    }

    const dotsSvg = pts.map((p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.5" fill="#10b981" stroke="#f8fafc" stroke-width="2"/>
      <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700" font-family="JetBrains Mono,monospace">${p.g} g</text>
    `).join("");

    const emptyHint = pts.length === 0
      ? `<text x="${padL + plotW / 2}" y="${padT + plotH / 2}" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="Plus Jakarta Sans,sans-serif">Rekod ≥ 1 suhu untuk memplot graf / Record ≥ 1 temp to plot</text>`
      : "";

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;border-radius:10px;background:#020617;border:1px solid rgba(56,189,248,0.28);" role="img" aria-label="Graf Keterlarutan KNO3 melawan Suhu / Solubility Graph of KNO3 against Temperature">
        ${grid}
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1.6"/>
        <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1.6"/>
        ${curveSvg}
        ${dotsSvg}
        ${emptyHint}
        <text x="${padL + plotW / 2}" y="${H - 8}" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans,sans-serif">Suhu Air / Water Temperature (°C)</text>
        <text x="15" y="${padT + plotH / 2}" text-anchor="middle" fill="#e2e8f0" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans,sans-serif" transform="rotate(-90 15 ${padT + plotH / 2})">Jisim KNO₃ Terlarut / Dissolved Mass (g / 50 cm³)</text>
      </svg>
    `;
  }

  function mountSolubilityTempLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="st3d-shell"><div class="st3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      targetTemp: 30,
      // step: 0 = belum tuang air, 1 = air 50.0 cm3 dituang (sedia panaskan), 2 = sedang panaskan ke suhu sasaran,
      // 3 = suhu sasaran tercapai (tambah KNO3 & kacau hingga tepu), 4 = larutan tepu dicapai (sedia rekod), 5 = data suhu ini direkod!
      step: 0,
      currentTemp: 28.0,
      waterFrac: 0.0,
      pourAnim: 0,
      addedMass: 0.0, // jumlah jisim KNO3 ditambah (g)
      dissolvedMass: 0.0, // jumlah jisim KNO3 telah larut selepas kacau (g)
      undissolvedMass: 0.0, // baki hablur KNO3 belum larut di dasar bikar (g)
      needsStir: false,
      saturated: false,
      scoopAnim: 0,
      stirAnim: 0,
      recorded: {}, // { 30: 23, 40: 32, ... }
      feedback: {
        kind: "info",
        title: "Langkah 1: Sukat Air Suling & Tetapkan Suhu Sasaran<span class=\"bi-en\">Step 1: Measure Distilled Water & Set Target Temperature</span>",
        text: "Pilih suhu sasaran (30.0 °C hingga 80.0 °C), kemudian tuangkan 50.0 cm³ air suling daripada silinder penyukat ke dalam bikar.<span class=\"bi-en\">Select a target temperature (30.0 °C to 80.0 °C), then pour 50.0 cm³ of distilled water from the measuring cylinder into the beaker.</span>"
      }
    };

    container.innerHTML = `
      <div class="st3d-shell">
        <div class="st3d-head">
          <div>
            <span class="st3d-pill">Amali Wajib T4 Bab 1 • Simulasi 3D (SP 1.2.2 • Kaedah Saintifik) <em class="bi-en-inline">Compulsory Practical F4 Ch. 1 • Scientific Method</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Kesan Suhu terhadap Keterlarutan Garam Kalium Nitrat (KNO₃) dalam Air<span class="bi-en">Effect of Temperature on the Solubility of Potassium Nitrate (KNO₃) Salt in Water</span></h3>
          </div>
          <div class="st3d-cam-bar">
            <button type="button" class="st3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="st3d-cam-btn" data-cam="thermometer">🌡️ Zum Termometer <em class="bi-en-inline">Zoom Thermometer</em></button>
            <button type="button" class="st3d-cam-btn" data-cam="beaker">🧪 Zum Dasar Bikar <em class="bi-en-inline">Zoom Beaker Base</em></button>
          </div>
        </div>

        <div class="st3d-temps" id="st3TempBar"></div>

        <div class="st3d-grid">
          <div class="st3d-stage" id="st3StageWrap">
            <div class="st3d-badge-left" id="st3LeftBadge"></div>
            <div class="st3d-hud">
              <div style="font-size:0.62rem;color:#7dd3fc;font-weight:800;" id="st3HudK">BACAAN TERMOMETER / THERMOMETER READING</div>
              <div id="st3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.96rem;font-weight:800;color:#f8fafc;">28.0 °C</div>
            </div>
            <div class="st3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik Spatula 3D atau butang panel untuk menambah KNO₃ (2.0 g sesudu) <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Click 3D Spatula or panel buttons to add KNO₃ (2.0 g per scoop)</em></div>
          </div>

          <div class="st3d-panel">
            <div class="st3d-steps" id="st3StepTags"></div>
            <div id="st3FeedbackSlot"></div>
            <div class="st3d-card" id="st3ActionCard"></div>
            <div class="st3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula eksperimen suhu semasa <em class="bi-en-inline">Reset current temperature experiment</em></span>
              <button type="button" id="st3ResetBtn" class="st3d-btn st3d-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
            </div>
          </div>
        </div>

        <div id="st3ResultsSlot"></div>
      </div>
    `;

    const tempBar = container.querySelector("#st3TempBar");
    const stageWrap = container.querySelector("#st3StageWrap");
    const leftBadge = container.querySelector("#st3LeftBadge");
    const hudK = container.querySelector("#st3HudK");
    const hudV = container.querySelector("#st3HudV");
    const stepTags = container.querySelector("#st3StepTags");
    const feedbackSlot = container.querySelector("#st3FeedbackSlot");
    const actionCard = container.querySelector("#st3ActionCard");
    const resultsSlot = container.querySelector("#st3ResultsSlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.021);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 470);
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
    controls.minDistance = 1.65;
    controls.maxDistance = 12.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.5, 9.0, 6.0);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Tungku Kaki Tiga & Kasa Dawai (Tengah)
    const tripod = APP.createTripodAndGauze();
    tripod.group.scale.setScalar(0.88);
    tripod.group.position.set(0.0, 0.0, 0.0);
    scene.add(tripod.group);
    const gauzeTopY = tripod.topY * 0.88;

    // 2. Penunu Bunsen di bawah Tungku Kaki Tiga
    const burner = APP.createBunsenBurner();
    burner.group.scale.setScalar(0.76);
    burner.group.position.set(0.0, 0.0, 0.0);
    scene.add(burner.group);

    // 3. Bikar Utama 100 cm³ di atas Kasa Dawai
    const beaker = APP.createBeaker("Air Suling / Distilled Water", "50.0 cm³", 0xbae6fd);
    beaker.group.scale.setScalar(1.18);
    beaker.group.position.set(0.0, gauzeTopY, 0.0);
    beaker.setLiquidState(0.0, new THREE.Color(0xbae6fd), 0.44);
    scene.add(beaker.group);

    // Hablur putih KNO₃ tidak terlarut di dasar bikar (kelihatan jelas apabila tepu / sebelum dikacau!)
    const crystalPile = new THREE.Group();
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.35,
      metalness: 0.05,
      clearcoat: 0.7
    });
    const crystalBase = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.43, 0.055, 24), crystalMat);
    crystalBase.position.y = 0.048;
    crystalPile.add(crystalBase);
    const cGeo = new THREE.OctahedronGeometry(0.044, 0);
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2 + (i % 3) * 0.25;
      const rad = 0.06 + (i % 4) * 0.092;
      const cm = new THREE.Mesh(cGeo, crystalMat);
      cm.position.set(Math.cos(ang) * rad, 0.075 + (i % 3) * 0.016, Math.sin(ang) * rad);
      cm.rotation.set(i * 0.7, i * 1.1, i * 0.4);
      cm.scale.set(0.9, 0.65, 1.1);
      crystalPile.add(cm);
    }
    crystalPile.visible = false;
    beaker.group.add(crystalPile);

    // Butiran garam jatuh / berpusar di dalam larutan
    const grainParticles = [];
    const gGeo = new THREE.OctahedronGeometry(0.024, 0);
    const gMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 16; i++) {
      const gm = new THREE.Mesh(gGeo, gMat);
      gm.visible = false;
      gm.userData = { a: (i / 16) * Math.PI * 2, r: 0.08 + (i % 4) * 0.075, p: i / 16 };
      scene.add(gm);
      grainParticles.push(gm);
    }

    // Wap haba halus naik daripada air panas (> 45 °C)
    const steamPuffs = [];
    const steamGeo = new THREE.SphereGeometry(0.095, 12, 10);
    for (let i = 0; i < 8; i++) {
      const sm = new THREE.Mesh(
        steamGeo,
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0, depthWrite: false })
      );
      sm.visible = false;
      sm.userData = { p: i / 8, ox: Math.sin(i * 2.1) * 0.18, oz: Math.cos(i * 1.7) * 0.18 };
      scene.add(sm);
      steamPuffs.push(sm);
    }

    // 4. Termometer Makmal 0–110 °C di dalam bikar (bahagian kiri)
    const thermometer = APP.createThermometer();
    thermometer.group.scale.setScalar(0.95);
    thermometer.group.position.set(-0.26, gauzeTopY + 0.16, 0.02);
    thermometer.setTemperature(28.0);
    scene.add(thermometer.group);

    // 5. Rod Kaca Pengacau di dalam bikar (bahagian kanan)
    const glassRod = APP.createGlassRod();
    glassRod.group.scale.setScalar(0.92);
    glassRod.group.position.set(0.22, gauzeTopY + 0.12, 0.0);
    glassRod.group.rotation.z = -0.14;
    scene.add(glassRod.group);

    // 6. Silinder Penyukat 50.0 cm³ Air Suling (Kiri)
    const cylinder = APP.createMeasuringCylinder(50, "Air Suling / Distilled Water", "H₂O", 0xbae6fd);
    cylinder.group.scale.setScalar(0.88);
    cylinder.group.position.set(-2.25, 0.0, 0.2);
    cylinder.setFillFraction(0.92);
    scene.add(cylinder.group);

    // Aliran air semasa menuang 50.0 cm³ ke dalam bikar
    const pourStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.032, 1.12, 12),
      new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.72, roughness: 0.08 })
    );
    pourStream.position.set(-0.15, 2.70, 0.05);
    pourStream.rotation.z = 0.26;
    pourStream.visible = false;
    scene.add(pourStream);

    // 7. Penimbang Elektronik Digital (Kanan) + Bikar Stok Pepejal KNO₃ di atas piring penimbang
    const balance = APP.createElectronicBalance();
    balance.group.scale.setScalar(0.96);
    balance.group.position.set(2.25, 0.0, 0.15);
    balance.setMass(0.0);
    scene.add(balance.group);

    const saltBeaker = APP.createBeaker("KNO₃", "Pepejal / Solid", 0xf8fafc);
    saltBeaker.group.scale.setScalar(0.64);
    saltBeaker.group.position.set(2.25, balance.panTopY * 0.96, 0.15 + balance.panCenterZ * 0.96);
    saltBeaker.setLiquidState(0.78, new THREE.Color(0xf8fafc), 0.94);
    scene.add(saltBeaker.group);

    // 8. Spatula 3D Interaktif (boleh diklik terus pada kanvas!)
    const spatula = createSpatula3D();
    const spatulaHomePos = new THREE.Vector3(2.35, 0.045, 1.15);
    spatula.group.position.copy(spatulaHomePos);
    spatula.group.rotation.z = 0;
    scene.add(spatula.group);

    // 9. Papan Label 3D Berkontras Tinggi (APP.createLabelSign)
    const cylSign = APP.createLabelSign("SILINDER PENYUKAT / MEASURING CYLINDER", "50.0 cm³ Air Suling / Distilled Water", {
      width: 1.38, height: 0.38, borderColor: "#38bdf8"
    });
    cylSign.mesh.position.set(-2.25, 0.22, 1.15);
    cylSign.mesh.rotation.x = -0.34;
    scene.add(cylSign.mesh);

    const beakerSign = APP.createLabelSign("BIKAR KETERLARUTAN / SOLUBILITY BEAKER", "50.0 cm³ H₂O + KNO₃", {
      width: 1.48, height: 0.40, borderColor: "#34d399"
    });
    beakerSign.mesh.position.set(0.0, 0.22, 1.35);
    beakerSign.mesh.rotation.x = -0.34;
    scene.add(beakerSign.mesh);

    const balSign = APP.createLabelSign("PENIMBANG & STOK / BALANCE & STOCK KNO₃", "Klik Spatula / Click Spatula (+2.0 g)", {
      width: 1.48, height: 0.38, borderColor: "#fbbf24"
    });
    balSign.mesh.position.set(2.25, 0.22, 1.62);
    balSign.mesh.rotation.x = -0.34;
    scene.add(balSign.mesh);

    const thermoSign = APP.createLabelSign("TERMOMETER / THERMOMETER", "28.0 °C (Sasaran / Target 30.0 °C)", {
      width: 1.32, height: 0.36, borderColor: "#f97316"
    });
    thermoSign.mesh.position.set(-1.12, 3.68, 0.06);
    scene.add(thermoSign.mesh);

    // 10. Tangan Makmal Bersarung Tangan Automatik (AutoLabHand)
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(cylinder.group, {
      offset: [0.18, 1.25, 0.08],
      rot: [0.12, 0.14, -0.18],
      pose: "grip",
      scale: 0.94,
      priority: 3,
      activeFn: () => state.pourAnim > 0 && state.pourAnim < 1
    });
    autoHand.register(spatula.group, {
      offset: [0.68, 0.02, 0.0],
      rot: [0.14, 0.10, -0.10],
      pose: "pinch",
      scale: 0.86,
      priority: 4,
      activeFn: () => state.scoopAnim > 0 && state.scoopAnim < 1
    });
    autoHand.register(glassRod.group, {
      offset: [0.0, 1.58, 0.0],
      rot: [0.14, 0.12, -0.16],
      pose: "pinch",
      scale: 0.84,
      priority: 3,
      activeFn: () => state.stirAnim > 0 && state.stirAnim < 1
    });
    autoHand.register(burner.group, {
      offset: [0.24, 0.44, 0.06],
      rot: [0.18, 0.15, -0.22],
      pose: "press",
      scale: 0.88,
      priority: 2
    });

    // ======================== CAMERA & RAYCAST INTERACTION ========================
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key] || CAM_PRESETS.overview;
      camLerp = {
        fromPos: camera.position.clone(),
        pos: new THREE.Vector3(...p.pos),
        fromTgt: controls.target.clone(),
        target: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".st3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }

    container.querySelectorAll(".st3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    function onPointerDown(e) {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    }
    function onPointerUp(e) {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 8) return; // abaikan seretan putaran kamera
      if (state.step !== 3 || state.saturated || isSaltActionBusy()) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([spatula.group, saltBeaker.group], true);
      if (hits.length > 0) {
        handleAddSalt(2.0);
      }
    }
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // ======================== STATE LOGIC ========================
    function getTempSet() {
      return TEMP_SETS.find((t) => t.temp === state.targetTemp) || TEMP_SETS[0];
    }

    function isSaltActionBusy() {
      return (state.scoopAnim > 0 && state.scoopAnim < 1) || (state.stirAnim > 0 && state.stirAnim < 1);
    }

    function resetForTemp(newTemp) {
      if (typeof newTemp === "number") state.targetTemp = newTemp;
      state.step = 0;
      state.currentTemp = 28.0;
      state.waterFrac = 0.0;
      state.pourAnim = 0;
      state.addedMass = 0.0;
      state.dissolvedMass = 0.0;
      state.undissolvedMass = 0.0;
      state.needsStir = false;
      state.saturated = false;
      state.scoopAnim = 0;
      state.stirAnim = 0;

      burner.setLit(false);
      thermometer.setTemperature(28.0);
      beaker.setLiquidState(0.0, new THREE.Color(0xbae6fd), 0.44);
      cylinder.setFillFraction(0.92);
      cylinder.group.position.set(-2.25, 0.0, 0.2);
      cylinder.group.rotation.set(0, 0, 0);
      pourStream.visible = false;
      crystalPile.visible = false;
      balance.setMass(0.0);
      saltBeaker.setLiquidState(0.78, new THREE.Color(0xf8fafc), 0.94);
      spatula.group.position.copy(spatulaHomePos);
      spatula.group.rotation.set(0, 0, 0);
      spatula.setHasSalt(false);
      spatula.setHighlight(false);
      beakerSign.setText("BIKAR KETERLARUTAN / SOLUBILITY BEAKER", `Sedia / Ready • Sasaran / Target ${state.targetTemp.toFixed(1)} °C`, "#38bdf8");
      thermoSign.setText("TERMOMETER / THERMOMETER", `28.0 °C (Sasaran / Target ${state.targetTemp.toFixed(1)} °C)`, "#f97316");

      state.feedback = {
        kind: "info",
        title: `Langkah 1 (${state.targetTemp.toFixed(1)} °C): Sukat & Tuang 50.0 cm³ Air Suling<span class="bi-en">Step 1 (${state.targetTemp.toFixed(1)} °C): Measure & Pour 50.0 cm³ Distilled Water</span>`,
        text: `Suhu sasaran ditetapkan pada ${state.targetTemp.toFixed(1)} °C. Tuangkan 50.0 cm³ air suling daripada silinder penyukat ke dalam bikar di atas kasa dawai.<span class="bi-en">Target temperature is set to ${state.targetTemp.toFixed(1)} °C. Pour 50.0 cm³ of distilled water from the measuring cylinder into the beaker on the wire gauze.</span>`
      };
      renderUI();
    }

    function handlePourWater() {
      if (state.step !== 0 || state.pourAnim > 0) return;
      state.step = 1;
      state.pourAnim = 0.01;
      autoHand.pulse(cylinder.group, 1.35);
      beakerSign.setText("BIKAR KETERLARUTAN / SOLUBILITY BEAKER", "50.0 cm³ Air Suling / Distilled Water", "#38bdf8");
      state.feedback = {
        kind: "info",
        title: "Menuang 50.0 cm³ Air Suling ke dalam Bikar...<span class=\"bi-en\">Pouring 50.0 cm³ of Distilled Water into the Beaker...</span>",
        text: `Isi padu air suling ditetapkan malar pada 50.0 cm³ (pemboleh ubah dimalarkan). Tunggu tuangan selesai, kemudian nyalakan penunu Bunsen untuk memanaskan air sehingga ${state.targetTemp.toFixed(1)} °C.<span class="bi-en">Volume of distilled water is kept constant at 50.0 cm³ (constant variable). Wait for pouring to finish, then light the Bunsen burner to heat the water to ${state.targetTemp.toFixed(1)} °C.</span>`
      };
      renderUI();
    }

    function handleStartHeating() {
      if (state.step !== 1 || state.pourAnim < 1) return;
      state.step = 2;
      burner.setLit(true);
      autoHand.pulse(burner.group, 1.15);
      setCameraPreset("thermometer");
      state.feedback = {
        kind: "warn",
        title: `Memanaskan Air Suling ke ${state.targetTemp.toFixed(1)} °C...<span class="bi-en">Heating Distilled Water to ${state.targetTemp.toFixed(1)} °C...</span>`,
        text: "Perhatikan turus merah pada termometer 3D meningkat naik. Penunu Bunsen akan dipadamkan secara automatik sebaik sahaja suhu sasaran dicapai.<span class=\"bi-en\">Observe the red column on the 3D thermometer rising. The Bunsen burner will automatically turn off once the target temperature is reached.</span>"
      };
      renderUI();
    }

    function handleAddSalt(grams) {
      if (state.step !== 3 || state.saturated || isSaltActionBusy()) return;
      const amt = Number(grams) || 2.0;
      state.addedMass = Math.round((state.addedMass + amt) * 10) / 10;
      state.undissolvedMass = Math.round((state.addedMass - state.dissolvedMass) * 10) / 10;
      state.needsStir = true;
      state.scoopAnim = 0.01;
      balance.setMass(state.addedMass);

      const stockFrac = Math.max(0.18, 0.78 - state.addedMass / 120);
      saltBeaker.setLiquidState(stockFrac, new THREE.Color(0xf8fafc), 0.94);

      state.feedback = {
        kind: "info",
        title: `+${amt.toFixed(1)} g Pepejal KNO₃ Ditambah (Jumlah: ${state.addedMass.toFixed(1)} g)<span class="bi-en">+${amt.toFixed(1)} g Solid KNO₃ Added (Total: ${state.addedMass.toFixed(1)} g)</span>`,
        text: "Pepejal putih KNO₃ berada di dasar bikar. Klik 'Kacau dengan Rod Kaca' untuk melarutkan garam dan memeriksa sama ada larutan sudah tepu.<span class=\"bi-en\">White solid KNO₃ is at the bottom of the beaker. Click 'Stir with Glass Rod' to dissolve the salt and check whether the solution is saturated.</span>"
      };
      renderUI();
    }

    function handleStir() {
      if (state.step !== 3 || !state.needsStir || isSaltActionBusy()) return;
      const setObj = getTempSet();
      state.stirAnim = 0.01;
      state.needsStir = false;

      if (state.addedMass <= setObj.maxG) {
        state.dissolvedMass = state.addedMass;
        state.undissolvedMass = 0.0;
        if (state.addedMass === setObj.maxG) {
          state.feedback = {
            kind: "info",
            title: `Semua ${state.addedMass.toFixed(1)} g KNO₃ Larut Sepenuhnya!<span class="bi-en">All ${state.addedMass.toFixed(1)} g of KNO₃ Dissolved Completely!</span>`,
            text: "Larutan masih kelihatan jernih tanpa mendakan. Tambah satu lagi sudu spatula (2.0 g) dan kacau untuk mengesahkan takat tepu!<span class=\"bi-en\">The solution still appears clear without precipitate. Add one more spatula scoop (2.0 g) and stir to confirm the saturation point!</span>"
          };
        } else {
          state.feedback = {
            kind: "info",
            title: `Semua ${state.addedMass.toFixed(1)} g KNO₃ Larut Sepenuhnya<span class="bi-en">All ${state.addedMass.toFixed(1)} g of KNO₃ Dissolved Completely</span>`,
            text: "Larutan belum tepu (tiada hablur tertinggal di dasar bikar). Teruskan menambah KNO₃ dengan spatula dan kacau.<span class=\"bi-en\">The solution is not yet saturated (no crystals remain at the bottom of the beaker). Continue adding KNO₃ with the spatula and stirring.</span>"
          };
        }
      } else {
        // Takat tepu dicapai! Baki hablur KNO3 kekal tidak terlarut di dasar bikar
        state.dissolvedMass = setObj.maxG;
        state.undissolvedMass = Math.round((state.addedMass - setObj.maxG) * 10) / 10;
        state.saturated = true;
        state.step = 4;
        setCameraPreset("beaker");
        beakerSign.setText("LARUTAN TEPU / SATURATED!", `Hablur KNO₃ Tak Larut / Undissolved (${setObj.maxG.toFixed(1)} g)`, "#34d399");
        state.feedback = {
          kind: "success",
          title: `✅ Larutan Tepu Dicapai pada ${setObj.label}!<span class="bi-en">Saturated Solution Reached at ${setObj.label}!</span>`,
          text: `Walaupun telah dikacau, ${state.undissolvedMass.toFixed(1)} g hablur putih KNO₃ kekal tidak terlarut di dasar bikar. Maka jisim maksimum KNO₃ terlarut pada ${setObj.label} ialah ${setObj.maxG.toFixed(1)} g per 50.0 cm³ air! Sila rekod data ke jadual & graf.<span class="bi-en">Even after stirring, ${state.undissolvedMass.toFixed(1)} g of white KNO₃ crystals remain undissolved at the bottom of the beaker. Thus the maximum mass of KNO₃ dissolved at ${setObj.label} is ${setObj.maxG.toFixed(1)} g per 50.0 cm³ of water! Please record the data into the table &amp; graph.</span>`
        };
      }
      renderUI();
    }

    function handleRecordData() {
      if (state.step !== 4) return;
      const setObj = getTempSet();
      state.recorded[setObj.temp] = setObj.maxG;
      state.step = 5;
      setCameraPreset("overview");

      const recCount = Object.keys(state.recorded).length;
      state.feedback = {
        kind: "success",
        title: `📊 Data ${setObj.label} (${setObj.maxG.toFixed(1)} g / 50 cm³ air) Direkod!<span class="bi-en">Data for ${setObj.label} (${setObj.maxG.toFixed(1)} g / 50 cm³ water) Recorded!</span>`,
        text: recCount < TEMP_SETS.length
          ? `Titik (${setObj.temp} °C, ${setObj.maxG} g) telah diplot pada Graf Keterlarutan di bawah. Pilih suhu seterusnya untuk melengkapkan kesemua ${TEMP_SETS.length} titik graf!<span class="bi-en">Point (${setObj.temp} °C, ${setObj.maxG} g) has been plotted on the Solubility Graph below. Select the next temperature to complete all ${TEMP_SETS.length} graph points!</span>`
          : `Tahniah! Kesemua ${TEMP_SETS.length} suhu (30–80 °C) telah direkod dan Graf Keterlarutan melawan Suhu siap diplot sepenuhnya!<span class="bi-en">Congratulations! All ${TEMP_SETS.length} temperatures (30–80 °C) have been recorded and the Solubility vs Temperature Graph is fully plotted!</span>`
      };
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const setObj = getTempSet();
      const recCount = Object.keys(state.recorded).length;

      // Bar pemilih 5 set suhu
      tempBar.innerHTML = TEMP_SETS.map((ts) => {
        const isDone = state.recorded[ts.temp] !== undefined;
        const isActive = state.targetTemp === ts.temp;
        return `
          <button type="button" class="st3d-temp-btn ${isActive ? "active" : ""} ${isDone ? "done" : ""}" data-temp="${ts.temp}">
            <span>🌡️ ${ts.label} ${isDone ? "✅" : ""}</span>
            <span class="st3d-temp-sub">${isDone ? `${state.recorded[ts.temp]} g larut <em class="bi-en-inline">dissolved</em>` : "Belum direkod <em class=\"bi-en-inline\">Not recorded</em>"}</span>
          </button>
        `;
      }).join("");

      tempBar.querySelectorAll(".st3d-temp-btn").forEach((btn) => {
        btn.addEventListener("click", () => resetForTemp(Number(btn.dataset.temp)));
      });

      // Badge kiri atas
      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">Set Suhu: ${setObj.label} • 50.0 cm³ H₂O <em class="bi-en-inline">Temp Set</em></div>
        <div style="font-size:0.67rem;color:#6ee7b7;">KNO₃ Ditambah: ${state.addedMass.toFixed(1)} g • Terlarut: ${state.dissolvedMass.toFixed(1)} g <em class="bi-en-inline">Added • Dissolved</em></div>
      `;

      // Tag 3 langkah KSSM
      const l1 = state.step >= 3 ? "done" : "active";
      const l2 = state.step >= 4 ? "done" : (state.step === 3 ? "active" : "");
      const l3 = state.step === 5 ? "done" : (state.step === 4 ? "active" : "");
      stepTags.innerHTML = `
        <div class="st3d-step-tag ${l1}">L1: Air &amp; Suhu <em class="bi-en-inline">S1: Water &amp; Temp</em></div>
        <div class="st3d-step-tag ${l2}">L2: KNO₃ &amp; Kacau <em class="bi-en-inline">S2: KNO₃ &amp; Stir</em></div>
        <div class="st3d-step-tag ${l3}">L3: Rekod &amp; Graf <em class="bi-en-inline">S3: Record &amp; Graph</em></div>
      `;

      // Maklum balas
      feedbackSlot.innerHTML = `
        <div class="st3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      // Kad tindakan mengikut langkah
      if (state.step === 0) {
        actionCard.innerHTML = `
          <h4>Langkah 1: Sukat Air Suling (50.0 cm³)<span class="bi-en">Step 1: Measure Distilled Water (50.0 cm³)</span></h4>
          <p>Tuangkan <strong>50.0 cm³ air suling</strong> ke dalam bikar untuk memulakan eksperimen pada suhu sasaran <strong>${setObj.label}</strong>.<span class="bi-en">Pour <strong>50.0 cm³ of distilled water</strong> into the beaker to begin the experiment at the target temperature of <strong>${setObj.label}</strong>.</span></p>
          <div class="st3d-btn-stack">
            <button type="button" id="st3PourBtn" class="st3d-btn st3d-btn-blue"><span>💧 Tuang 50.0 cm³ Air Suling ke Bikar <em class="bi-en-inline">Pour 50.0 cm³ Distilled Water into Beaker</em></span></button>
          </div>
        `;
        actionCard.querySelector("#st3PourBtn").addEventListener("click", handlePourWater);
      } else if (state.step === 1) {
        const pouring = state.pourAnim > 0 && state.pourAnim < 1;
        actionCard.innerHTML = `
          <h4>Langkah 1b: Panaskan Air hingga ${setObj.label}<span class="bi-en">Step 1b: Heat Water to ${setObj.label}</span></h4>
          <p>Nyalakan penunu Bunsen di bawah tungku kaki tiga dan pantau bacaan termometer sehingga mencapai tepat <strong>${setObj.label}</strong>.<span class="bi-en">Light the Bunsen burner under the tripod stand and monitor the thermometer reading until it reaches exactly <strong>${setObj.label}</strong>.</span></p>
          <div class="st3d-btn-stack">
            <button type="button" id="st3HeatBtn" class="st3d-btn st3d-btn-flame" ${pouring ? "disabled" : ""}>${pouring ? "<span>💧 Sedang Menuang 50.0 cm³ Air Suling... <em class=\"bi-en-inline\">Pouring 50.0 cm³ Distilled Water...</em></span>" : `<span>🔥 Nyalakan Penunu Bunsen &amp; Panaskan ke ${setObj.label} <em class="bi-en-inline">Light Bunsen Burner &amp; Heat to ${setObj.label}</em></span>`}</button>
          </div>
        `;
        actionCard.querySelector("#st3HeatBtn").addEventListener("click", handleStartHeating);
      } else if (state.step === 2) {
        actionCard.innerHTML = `
          <h4>Sedang Memanaskan Air Suling...<span class="bi-en">Heating Distilled Water...</span></h4>
          <p>Suhu air sedang meningkat menuju <strong>${setObj.label}</strong>. Perhatikan turus alkohol merah pada termometer 3D!<span class="bi-en">Water temperature is rising towards <strong>${setObj.label}</strong>. Observe the red alcohol column on the 3D thermometer!</span></p>
          <div class="st3d-metrics">
            <div class="st3d-metric"><small>Suhu Semasa <em class="bi-en-inline">Current Temp</em></small><strong id="st3LiveTempCard">${state.currentTemp.toFixed(1)} °C</strong></div>
            <div class="st3d-metric"><small>Suhu Sasaran <em class="bi-en-inline">Target Temp</em></small><strong>${setObj.label}</strong></div>
          </div>
        `;
      } else if (state.step === 3) {
        const busy = isSaltActionBusy();
        const allowBulk = !busy && (setObj.maxG - state.addedMass) >= 12.0;
        actionCard.innerHTML = `
          <h4>Langkah 2: Tambah Pepejal KNO₃ &amp; Kacau hingga Tepu<span class="bi-en">Step 2: Add Solid KNO₃ &amp; Stir Until Saturated</span></h4>
          <p>Klik <strong>Spatula 3D</strong> (atau butang di bawah) untuk menambah pepejal kalium nitrat sedikit demi sedikit, kemudian kacau dengan rod kaca sehingga hablur tidak lagi larut.<span class="bi-en">Click the <strong>3D Spatula</strong> (or buttons below) to add solid potassium nitrate bit by bit, then stir with the glass rod until crystals no longer dissolve.</span></p>
          <div class="st3d-metrics">
            <div class="st3d-metric"><small>Jisim KNO₃ Ditambah <em class="bi-en-inline">Mass Added</em></small><strong>${state.addedMass.toFixed(1)} g</strong></div>
            <div class="st3d-metric"><small>Baki Belum Larut <em class="bi-en-inline">Undissolved</em></small><strong style="color:${state.undissolvedMass > 0 ? "#fde68a" : "#6ee7b7"};">${state.undissolvedMass.toFixed(1)} g</strong></div>
          </div>
          <div class="st3d-btn-row">
            <button type="button" id="st3Scoop2Btn" class="st3d-btn st3d-btn-blue" ${busy ? "disabled" : ""}><span>🥄 +2.0 g (1 Spatula)</span></button>
            <button type="button" id="st3Scoop10Btn" class="st3d-btn st3d-btn-amber" ${allowBulk ? "" : "disabled"}><span>⚡ +10.0 g (5 Spatula)</span></button>
          </div>
          <div class="st3d-btn-stack">
            <button type="button" id="st3StirBtn" class="st3d-btn st3d-btn-primary" ${!busy && state.needsStir ? "" : "disabled"}><span>🌀 Kacau Larutan dengan Rod Kaca <em class="bi-en-inline">Stir Solution with Glass Rod</em></span></button>
          </div>
        `;
        actionCard.querySelector("#st3Scoop2Btn").addEventListener("click", () => handleAddSalt(2.0));
        actionCard.querySelector("#st3Scoop10Btn").addEventListener("click", () => handleAddSalt(10.0));
        actionCard.querySelector("#st3StirBtn").addEventListener("click", handleStir);
      } else if (state.step === 4) {
        actionCard.innerHTML = `
          <h4>Langkah 3: Rekod Jisim Garam Terlarut (${setObj.label})<span class="bi-en">Step 3: Record Mass of Dissolved Salt (${setObj.label})</span></h4>
          <p>Larutan <strong>tepu</strong> telah dicapai! Hablur putih KNO₃ berlebihan (${state.undissolvedMass.toFixed(1)} g) kekal tidak terlarut di dasar bikar.<span class="bi-en">A <strong>saturated</strong> solution has been reached! Excess white KNO₃ crystals (${state.undissolvedMass.toFixed(1)} g) remain undissolved at the bottom of the beaker.</span></p>
          <div class="st3d-metrics">
            <div class="st3d-metric"><small>Jisim Terlarut Maksimum <em class="bi-en-inline">Max Dissolved Mass</em></small><strong style="color:#6ee7b7;">${setObj.maxG.toFixed(1)} g / 50 cm³</strong></div>
            <div class="st3d-metric"><small>Keterlarutan <em class="bi-en-inline">Solubility</em> (per 100 cm³)</small><strong style="color:#7dd3fc;">${(setObj.maxG * 2).toFixed(1)} g / 100 cm³</strong></div>
          </div>
          <div class="st3d-btn-stack">
            <button type="button" id="st3RecordBtn" class="st3d-btn st3d-btn-primary"><span>📊 Rekod ke Jadual &amp; Plot Graf Keterlarutan <em class="bi-en-inline">Record to Table &amp; Plot Solubility Graph</em></span></button>
          </div>
        `;
        actionCard.querySelector("#st3RecordBtn").addEventListener("click", handleRecordData);
      } else {
        const nextSet = TEMP_SETS.find((ts) => state.recorded[ts.temp] === undefined);
        actionCard.innerHTML = `
          <h4>✅ Data ${setObj.label} Telah Direkod (${recCount} / ${TEMP_SETS.length} Suhu)<span class="bi-en">Data for ${setObj.label} Recorded (${recCount} / ${TEMP_SETS.length} Temperatures)</span></h4>
          <p>Jisim maksimum KNO₃ terlarut pada <strong>${setObj.label}</strong> ialah <strong>${setObj.maxG.toFixed(1)} g per 50.0 cm³ air</strong> (${(setObj.maxG * 2).toFixed(1)} g per 100 cm³ air).<span class="bi-en">The maximum mass of KNO₃ dissolved at <strong>${setObj.label}</strong> is <strong>${setObj.maxG.toFixed(1)} g per 50.0 cm³ of water</strong> (${(setObj.maxG * 2).toFixed(1)} g per 100 cm³ of water).</span></p>
          <div class="st3d-btn-stack">
            ${nextSet
              ? `<button type="button" id="st3NextTempBtn" class="st3d-btn st3d-btn-blue"><span>➡️ Uji Suhu Seterusnya: ${nextSet.label} <em class="bi-en-inline">Test Next Temperature: ${nextSet.label}</em></span></button>`
              : `<div class="st3d-alert success"><strong>🏆 Eksperimen Lengkap! <em class="bi-en-inline">Experiment Complete!</em></strong> Semua ${TEMP_SETS.length} set suhu telah diplot pada graf di bawah.<span class="bi-en">All ${TEMP_SETS.length} temperature sets have been plotted on the graph below.</span></div>`
            }
          </div>
        `;
        const nb = actionCard.querySelector("#st3NextTempBtn");
        if (nb) nb.addEventListener("click", () => resetForTemp(nextSet.temp));
      }

      // Jadual Keputusan + Graf Keterlarutan melawan Suhu (sentiasa kelihatan & dikemas kini secara langsung!)
      const rows = TEMP_SETS.map((ts) => {
        const val = state.recorded[ts.temp];
        const has = val !== undefined;
        return `
          <tr style="${has ? "" : "opacity:0.52;"}">
            <td><strong>${ts.label}</strong></td>
            <td>50.0 cm³</td>
            <td>${has ? `<strong style="color:#6ee7b7;">${val.toFixed(1)} g</strong>` : "<em>Belum direkod <em class=\"bi-en-inline\">Not recorded</em></em>"}</td>
            <td>${has ? `${(val * 2).toFixed(1)} g / 100 cm³` : "<em>—</em>"}</td>
          </tr>
        `;
      }).join("");

      const conclusionHtml = recCount >= 3
        ? `
          <div class="st3d-alert success" style="margin-top:10px;">
            <strong>📝 Kesimpulan Kaedah Saintifik (SP 1.2.2) <em class="bi-en-inline">Scientific Method Conclusion</em>:</strong><br/>
            • <strong>Pemboleh Ubah Dimanipulasikan (PM) <em class="bi-en-inline">Manipulated Variable</em>:</strong> Suhu air (°C) <em class="bi-en-inline">Water temperature (°C)</em><br/>
            • <strong>Pemboleh Ubah Bergerak Balas (PB) <em class="bi-en-inline">Responding Variable</em>:</strong> Jisim garam KNO₃ yang terlarut dalam 50.0 cm³ air (g) <em class="bi-en-inline">Mass of KNO₃ salt dissolved in 50.0 cm³ of water (g)</em><br/>
            • <strong>Pemboleh Ubah Dimalarkan (PD) <em class="bi-en-inline">Constant Variable</em>:</strong> Isi padu air suling (50.0 cm³) &amp; jenis garam (KNO₃) <em class="bi-en-inline">Volume of distilled water (50.0 cm³) &amp; type of salt (KNO₃)</em><br/>
            • <strong>Kesimpulan <em class="bi-en-inline">Conclusion</em>:</strong> Semakin tinggi suhu air, semakin tinggi keterlarutan garam KNO₃ dalam air. <strong>Hipotesis diterima.</strong><span class="bi-en">The higher the water temperature, the higher the solubility of KNO₃ salt in water. <strong>Hypothesis is accepted.</strong></span>
          </div>
        `
        : `
          <div class="st3d-alert info" style="margin-top:10px;">
            <strong>💡 Tip Kaedah Saintifik <em class="bi-en-inline">Scientific Method Tip</em>:</strong> Rekod sekurang-kurangnya 3 set suhu (termasuk 30 °C, 50 °C &amp; 80 °C • sasaran ${TEMP_SETS.length} set: 30–80 °C) untuk melihat lengkung menaik <strong>Graf Keterlarutan melawan Suhu</strong> dan membuka rumusan pemboleh ubah SPM.<span class="bi-en">Record at least 3 temperature sets (including 30 °C, 50 °C &amp; 80 °C • target ${TEMP_SETS.length} sets: 30–80 °C) to see the upward curve on the <strong>Solubility vs Temperature Graph</strong> and unlock the SPM variables summary.</span>
          </div>
        `;

      resultsSlot.innerHTML = `
        <div class="st3d-results-grid">
          <div class="st3d-summary-box">
            <strong style="color:#6ee7b7;font-size:0.9rem;">📋 Jadual Keputusan Keterlarutan KNO₃ (${recCount}/${TEMP_SETS.length} Suhu)<span class="bi-en">KNO₃ Solubility Results Table (${recCount}/${TEMP_SETS.length} Temperatures)</span></strong>
            <table class="st3d-table">
              <thead>
                <tr>
                  <th>Suhu Air (°C)<span class="bi-en">Water Temp (°C)</span></th>
                  <th>Isi Padu Air<span class="bi-en">Water Volume</span></th>
                  <th>Jisim Maksimum KNO₃ Terlarut<span class="bi-en">Max Mass of KNO₃ Dissolved</span></th>
                  <th>Keterlarutan<span class="bi-en">Solubility</span> (g / 100 cm³)</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
            ${conclusionHtml}
          </div>

          <div class="st3d-summary-box">
            <strong style="color:#7dd3fc;font-size:0.9rem;display:block;margin-bottom:8px;">📈 Graf Keterlarutan KNO₃ melawan Suhu (°C)<span class="bi-en">Graph of KNO₃ Solubility against Temperature (°C)</span></strong>
            ${buildSolubilityGraphSVG(state.recorded)}
          </div>
        </div>
      `;
    }

    container.querySelector("#st3ResetBtn").addEventListener("click", () => resetForTemp(state.targetTemp));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      // 1. Animasi menuang 50.0 cm³ air suling daripada silinder penyukat
      if (state.pourAnim > 0 && state.pourAnim < 1) {
        state.pourAnim = Math.min(1, state.pourAnim + dt * 0.72);
        const p = state.pourAnim;
        if (p < 0.30) {
          const k = p / 0.30;
          cylinder.group.position.set(-2.25 - k * 0.05, k * 2.28, 0.2 - k * 0.15);
          cylinder.group.rotation.z = -k * 1.12;
          pourStream.visible = false;
        } else if (p < 0.78) {
          const k = (p - 0.30) / 0.48;
          cylinder.group.position.set(-2.30, 2.28, 0.05);
          cylinder.group.rotation.z = -1.12;
          cylinder.setFillFraction(Math.max(0, 0.92 * (1 - k)));
          state.waterFrac = k * 0.58;
          beaker.setLiquidState(state.waterFrac, new THREE.Color(0xbae6fd), 0.45);
          pourStream.visible = true;
        } else {
          const k = (p - 0.78) / 0.22;
          pourStream.visible = false;
          cylinder.group.position.set(-2.30 + k * 0.05, 2.28 * (1 - k), 0.05 + k * 0.15);
          cylinder.group.rotation.z = -1.12 * (1 - k);
          state.waterFrac = 0.58;
          beaker.setLiquidState(0.58, new THREE.Color(0xbae6fd), 0.45);
        }
        if (state.pourAnim >= 1) {
          cylinder.group.position.set(-2.25, 0.0, 0.2);
          cylinder.group.rotation.set(0, 0, 0);
          pourStream.visible = false;
          state.feedback = {
            kind: "info",
            title: "50.0 cm³ Air Suling Dituang ke dalam Bikar<span class=\"bi-en\">50.0 cm³ of Distilled Water Poured into the Beaker</span>",
            text: `Isi padu air suling ditetapkan malar pada 50.0 cm³ (pemboleh ubah dimalarkan). Sila nyalakan penunu Bunsen untuk memanaskan air sehingga ${state.targetTemp.toFixed(1)} °C.<span class="bi-en">Volume of distilled water is kept constant at 50.0 cm³ (constant variable). Please light the Bunsen burner to heat the water to ${state.targetTemp.toFixed(1)} °C.</span>`
          };
          renderUI();
        }
      }

      // 2. Pemanasan oleh Penunu Bunsen sehingga suhu sasaran
      burner.updateFlame(elapsed);
      if (state.step === 2) {
        const rate = Math.max(8, (state.targetTemp - 28) * 0.45);
        state.currentTemp = Math.min(state.targetTemp, state.currentTemp + dt * rate);
        thermometer.setTemperature(state.currentTemp);
        const liveEl = actionCard.querySelector("#st3LiveTempCard");
        if (liveEl) liveEl.textContent = `${state.currentTemp.toFixed(1)} °C`;

        if (state.currentTemp >= state.targetTemp - 0.05) {
          state.currentTemp = state.targetTemp;
          thermometer.setTemperature(state.currentTemp);
          burner.setLit(false);
          autoHand.pulse(burner.group, 1.0);
          thermoSign.setText("TERMOMETER / THERMOMETER", `${state.currentTemp.toFixed(1)} °C (Tercapai / Reached!)`, "#34d399");
          beakerSign.setText("BIKAR KETERLARUTAN / SOLUBILITY BEAKER", `Air / Water ${state.currentTemp.toFixed(1)} °C • Tambah / Add KNO₃`, "#fbbf24");
          state.step = 3;
          spatula.setHighlight(true);
          setCameraPreset("overview");
          state.feedback = {
            kind: "success",
            title: `Suhu ${state.targetTemp.toFixed(1)} °C Tercapai! Penunu Bunsen Dipadamkan.<span class="bi-en">Temperature ${state.targetTemp.toFixed(1)} °C Reached! Bunsen Burner Turned Off.</span>`,
            text: "Langkah 2: Klik Spatula 3D atau butang '+2.0 g (1 Spatula)' untuk menambah pepejal KNO₃, kemudian kacau dengan rod kaca sehingga hablur putih kekal tidak terlarut (tepu).<span class=\"bi-en\">Step 2: Click the 3D Spatula or the '+2.0 g (1 Spatula)' button to add solid KNO₃, then stir with the glass rod until white crystals remain undissolved (saturated).</span>"
          };
          renderUI();
        }
      }

      // 3. Animasi Spatula menyudu & menabur serbuk KNO₃
      if (state.scoopAnim > 0 && state.scoopAnim < 1) {
        state.scoopAnim = Math.min(1, state.scoopAnim + dt * 1.15);
        const p = state.scoopAnim;
        if (p < 0.25) {
          const k = p / 0.25;
          spatula.setHasSalt(k > 0.55);
          spatula.group.position.set(
            2.35 - k * 0.10,
            0.045 + k * 0.915,
            1.15 - k * 1.00
          );
          spatula.group.rotation.z = k * 0.10;
        } else if (p < 0.58) {
          const k = (p - 0.25) / 0.33;
          spatula.setHasSalt(true);
          spatula.group.position.set(
            2.25 - k * 1.95,
            0.96 + k * 2.44 + Math.sin(k * Math.PI) * 0.45,
            0.15 - k * 0.13
          );
          spatula.group.rotation.z = 0.10;
        } else if (p < 0.78) {
          const k = (p - 0.58) / 0.20;
          spatula.setHasSalt(k < 0.45);
          spatula.group.position.set(0.30, 3.40, 0.02);
          spatula.group.rotation.z = 0.10 + k * 0.85;
        } else {
          const k = (p - 0.78) / 0.22;
          spatula.setHasSalt(false);
          spatula.group.position.set(
            0.30 + k * (2.35 - 0.30),
            3.40 - k * (3.40 - 0.045),
            0.02 + k * (1.15 - 0.02)
          );
          spatula.group.rotation.z = 0.95 * (1 - k);
        }
        if (state.scoopAnim >= 1) {
          state.scoopAnim = 0;
          spatula.setHasSalt(false);
          spatula.group.position.copy(spatulaHomePos);
          spatula.group.rotation.set(0, 0, 0);
          renderUI();
        }
      }

      // 4. Animasi Rod Kaca mengacau larutan dalam bikar
      if (state.stirAnim > 0 && state.stirAnim < 1) {
        state.stirAnim = Math.min(1, state.stirAnim + dt * 0.95);
        const ang = state.stirAnim * Math.PI * 6;
        glassRod.group.position.set(
          0.14 + Math.cos(ang) * 0.15,
          gauzeTopY + 0.14,
          Math.sin(ang) * 0.15
        );
        glassRod.group.rotation.z = -0.14 + Math.cos(ang) * 0.09;
        glassRod.group.rotation.x = Math.sin(ang) * 0.08;
        if (state.stirAnim >= 1) {
          state.stirAnim = 0;
          glassRod.group.position.set(0.22, gauzeTopY + 0.12, 0.0);
          glassRod.group.rotation.set(0, 0, -0.14);
          renderUI();
        }
      } else {
        glassRod.group.position.set(0.22, gauzeTopY + 0.12, 0.0);
        glassRod.group.rotation.set(0, 0, -0.14);
      }

      // 5. Paparan hablur KNO₃ di dasar bikar (saiz berkadar dengan jisim belum larut!)
      if (state.undissolvedMass > 0.05) {
        crystalPile.visible = true;
        const frac = Math.min(1.0, state.undissolvedMass / 8.0);
        crystalPile.scale.set(0.55 + frac * 0.45, 0.45 + frac * 0.85, 0.55 + frac * 0.45);
      } else {
        crystalPile.visible = false;
      }

      // Butiran KNO₃ jatuh semasa menyudu atau berpusar semasa mengacau
      const falling = state.scoopAnim > 0.55 && state.scoopAnim < 0.85;
      const swirling = state.stirAnim > 0.01 && state.stirAnim < 0.98;
      for (let i = 0; i < grainParticles.length; i++) {
        const g = grainParticles[i];
        if (falling) {
          g.visible = true;
          const t = ((state.scoopAnim - 0.55) / 0.30 + g.userData.p) % 1;
          g.position.set(
            Math.cos(g.userData.a) * 0.09,
            gauzeTopY + 1.35 - t * 1.15,
            Math.sin(g.userData.a) * 0.09
          );
        } else if (swirling) {
          g.visible = true;
          const ang = g.userData.a + elapsed * 7.5;
          const r = g.userData.r * (1.2 - state.stirAnim * 0.35);
          g.position.set(
            Math.cos(ang) * r,
            gauzeTopY + 0.18 + ((i % 4) * 0.11) * Math.sin(state.stirAnim * Math.PI),
            Math.sin(ang) * r
          );
        } else {
          g.visible = false;
        }
      }

      // 6. Wap air halus naik apabila suhu > 45 °C dan air wujud
      const showSteam = state.waterFrac > 0.3 && state.currentTemp > 44;
      const steamStrength = showSteam ? Math.min(1, (state.currentTemp - 44) / 26) : 0;
      for (let i = 0; i < steamPuffs.length; i++) {
        const sp = steamPuffs[i];
        sp.visible = showSteam;
        if (showSteam) {
          sp.userData.p = (sp.userData.p + dt * 0.38) % 1;
          const p = sp.userData.p;
          sp.position.set(sp.userData.ox * (1 + p), gauzeTopY + 1.25 + p * 0.85, sp.userData.oz * (1 + p));
          sp.scale.setScalar(0.6 + p * 0.95);
          sp.material.opacity = Math.sin(p * Math.PI) * 0.24 * steamStrength;
        }
      }

      // 7. HUD suhu langsung
      hudK.textContent = state.step === 2 ? "MEMANASKAN AIR / HEATING WATER" : (state.saturated ? "LARUTAN TEPU / SATURATED SOLUTION" : "BACAAN TERMOMETER / THERMOMETER READING");
      hudV.textContent = `${state.currentTemp.toFixed(1)} °C`;

      // 8. Pratetap kamera licin
      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.pos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.target, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    resetForTemp(30);
    rafId = requestAnimationFrame(animate);

    function onResize() {
      const w = Math.max(280, stageWrap.clientWidth || 560);
      const h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // Pembersihan memori WebGL bersih apabila unmount
    return function dispose() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      APP.disposeObject3D(scene);
      if (envRT && typeof envRT.dispose === "function") envRT.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }

  global.KIMIA_SOLUBILITY_TEMP_3D = {
    mountSolubilityTempLab3D
  };
})(window);
