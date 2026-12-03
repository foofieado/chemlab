/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T5 Bab 11 (Termokimia • SP 11.2.4)
   Membandingkan Haba Pembakaran 4 Alkohol: Metanol, Etanol, Propan-1-ol & Butan-1-ol
   Mengguna semula Thermometer, ElectronicBalance, MeasuringCylinder & TripodStand
   serta CopperCan, SpiritLamp & Windshield daripada ApparatusLibrary.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const ALCOHOLS = [
    {
      id: "methanol",
      name: "Metanol",
      nameEn: "Methanol",
      formula: "CH₃OH",
      carbons: 1,
      mr: 32,
      m1: 154.20,
      m2: 152.60,
      burned: 1.60,
      theoryDH: -726,
      soot: 0.15,
      color: 0xe0f2fe,
      eq: "CH₃OH(ce) + 3/2 O₂(g) → CO₂(g) + 2H₂O(ce)",
      eqEn: "CH₃OH(l) + 3/2 O₂(g) → CO₂(g) + 2H₂O(l)"
    },
    {
      id: "ethanol",
      name: "Etanol",
      nameEn: "Ethanol",
      formula: "C₂H₅OH",
      carbons: 2,
      mr: 46,
      m1: 156.40,
      m2: 155.25,
      burned: 1.15,
      theoryDH: -1376,
      soot: 0.32,
      color: 0xdbeafe,
      eq: "C₂H₅OH(ce) + 3O₂(g) → 2CO₂(g) + 3H₂O(ce)",
      eqEn: "C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(l)"
    },
    {
      id: "propanol",
      name: "Propan-1-ol",
      nameEn: "Propan-1-ol",
      formula: "C₃H₇OH",
      carbons: 3,
      mr: 60,
      m1: 158.10,
      m2: 157.14,
      burned: 0.96,
      theoryDH: -2021,
      soot: 0.58,
      color: 0xfef3c7,
      eq: "C₃H₇OH(ce) + 9/2 O₂(g) → 3CO₂(g) + 4H₂O(ce)",
      eqEn: "C₃H₇OH(l) + 9/2 O₂(g) → 3CO₂(g) + 4H₂O(l)"
    },
    {
      id: "butanol",
      name: "Butan-1-ol",
      nameEn: "Butan-1-ol",
      formula: "C₄H₉OH",
      carbons: 4,
      mr: 74,
      m1: 160.35,
      m2: 159.50,
      burned: 0.85,
      theoryDH: -2676,
      soot: 0.82,
      color: 0xfde68a,
      eq: "C₄H₉OH(ce) + 6O₂(g) → 4CO₂(g) + 5H₂O(ce)",
      eqEn: "C₄H₉OH(l) + 6O₂(g) → 4CO₂(g) + 5H₂O(l)"
    }
  ];

  const alcBiPlain = (a) => (a.name === a.nameEn ? a.name : `${a.name} / ${a.nameEn}`);
  const alcBiInline = (a) => (a.name === a.nameEn ? a.name : `${a.name} <em class="bi-en-inline">${a.nameEn}</em>`);

  const WATER_VOL = 200.0; // cm³ (g)
  const C_WATER = 4.2; // J g⁻¹ °C⁻¹
  const T_INIT = 28.0; // °C
  const T_TARGET = 58.0; // °C (ΔT = 30.0 °C)
  const Q_JOULES = WATER_VOL * C_WATER * (T_TARGET - T_INIT); // 25200 J
  const Q_KJ = Q_JOULES / 1000; // 25.20 kJ

  const CAM_PRESETS = {
    overview: { pos: [0.35, 3.12, 7.50], target: [0.20, 1.68, 0.0] },
    calorimeter: { pos: [0.05, 2.55, 4.45], target: [0.05, 2.15, 0.0] },
    balance: { pos: [2.45, 1.48, 2.95], target: [2.45, 0.62, 0.15] }
  };

  function injectStyles() {
    if (document.getElementById("hc3d-styles")) return;
    const s = document.createElement("style");
    s.id = "hc3d-styles";
    s.textContent = `
      .hc3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(251,146,60,0.32); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.45); }
      .hc3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .hc3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(249,115,22,0.18); border: 1px solid rgba(251,146,60,0.48); color: #fed7aa; }
      .hc3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .hc3d-cam-btn { background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .hc3d-cam-btn.active { background: linear-gradient(135deg,#ea580c,#f97316); border-color: #fdba74; color: #fff; }
      .hc3d-alc-bar { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      @media (max-width:680px){ .hc3d-alc-bar { grid-template-columns: repeat(2,minmax(0,1fr)); } }
      .hc3d-alc-btn { background: rgba(15,23,42,0.82); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 10px; padding: 8px 9px; font-size: 0.77rem; font-weight: 800; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; position: relative; }
      .hc3d-alc-btn small { font-size: 0.67rem; font-weight: 600; opacity: 0.85; font-family: 'JetBrains Mono', monospace; }
      .hc3d-alc-btn.active { background: linear-gradient(135deg,#c2410c,#ea580c); border-color: #fdba74; color: #fff; }
      .hc3d-alc-btn.done { border-color: rgba(52,211,153,0.65); }
      .hc3d-alc-check { position: absolute; top: 4px; right: 6px; font-size: 0.68rem; color: #34d399; font-weight: 900; }
      .hc3d-grid { display: grid; grid-template-columns: minmax(0,1.32fr) minmax(315px,1fr); gap: 14px; align-items: start; }
      @media (max-width:980px){ .hc3d-grid { grid-template-columns: 1fr; } }
      .hc3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .hc3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .hc3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(251,146,60,0.52); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; min-width: 158px; }
      .hc3d-hud-t { font-size: 1.05rem; font-weight: 900; color: #fb923c; font-family: 'JetBrains Mono', monospace; }
      .hc3d-hud-m { font-size: 0.78rem; font-weight: 800; color: #34d399; font-family: 'JetBrains Mono', monospace; margin-top: 2px; }
      .hc3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .hc3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .hc3d-card { background: rgba(15,23,42,0.84); border: 1px solid rgba(148,163,184,0.24); border-radius: 13px; padding: 13px; }
      .hc3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .hc3d-card p { margin: 0; font-size: 0.77rem; color: #cbd5e1; line-height: 1.45; }
      .hc3d-steps { display: flex; flex-direction: column; gap: 6px; margin-top: 9px; }
      .hc3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; text-align: center; }
      .hc3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .hc3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .hc3d-btn-fire { background: linear-gradient(135deg,#ea580c,#f59e0b); color: #fff; }
      .hc3d-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .hc3d-btn-ghost { width: auto; background: rgba(30,41,59,0.9); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); padding: 6px 10px; font-size: 0.73rem; }
      .hc3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.44; }
      .hc3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .hc3d-alert.success { background: rgba(16,185,129,0.14); border: 1px solid rgba(52,211,153,0.45); color: #a7f3d0; }
      .hc3d-alert.warn { background: rgba(245,158,11,0.14); border: 1px solid rgba(245,158,11,0.45); color: #fde68a; }
      .hc3d-metrics { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 6px; margin-top: 8px; }
      .hc3d-m-box { background: rgba(30,41,59,0.72); border: 1px solid rgba(148,163,184,0.2); border-radius: 8px; padding: 6px 8px; }
      .hc3d-m-box span { display: block; font-size: 0.66rem; color: #94a3b8; }
      .hc3d-m-box strong { font-size: 0.84rem; color: #f8fafc; font-family: 'JetBrains Mono', monospace; }
      .hc3d-bottom { display: grid; grid-template-columns: minmax(0,1.15fr) minmax(0,1fr); gap: 14px; margin-top: 14px; }
      @media (max-width:960px){ .hc3d-bottom { grid-template-columns: 1fr; } }
      .hc3d-summary { background: rgba(9,15,30,0.9); border: 1px solid rgba(251,146,60,0.38); border-radius: 14px; padding: 14px; }
      .hc3d-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; }
      .hc3d-table th, .hc3d-table td { border: 1px solid rgba(148,163,184,0.22); padding: 6px 6px; text-align: center; }
      .hc3d-table th { background: rgba(30,41,59,0.92); color: #e2e8f0; }
      .hc3d-table td.left { text-align: left; }
      .hc3d-calc { background: rgba(15,23,42,0.88); border: 1px solid rgba(52,211,153,0.4); border-radius: 11px; padding: 10px 12px; font-size: 0.76rem; line-height: 1.55; margin-top: 8px; font-family: 'JetBrains Mono', monospace; color: #d1fae5; }
      .hc3d-graph-wrap { background: rgba(9,15,30,0.9); border: 1px solid rgba(56,189,248,0.38); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; }
      .hc3d-graph-wrap canvas { width: 100%; height: 245px; border-radius: 10px; background: #07101f; border: 1px solid rgba(148,163,184,0.2); margin-top: 8px; }
    `;
    document.head.appendChild(s);
  }

  function calcAlcoholResult(alc) {
    const dm = Number((alc.m1 - alc.m2).toFixed(2));
    const mol = dm / alc.mr;
    const dH = -(Q_KJ / mol);
    return {
      id: alc.id,
      name: alc.name,
      nameEn: alc.nameEn,
      formula: alc.formula,
      carbons: alc.carbons,
      mr: alc.mr,
      m1: alc.m1,
      m2: alc.m2,
      dm,
      mol,
      dH,
      theoryDH: alc.theoryDH,
      eq: alc.eq,
      eqEn: alc.eqEn
    };
  }

  function mountHeatCombustionLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="hc3d-shell"><div class="hc3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      alcIdx: 0,
      step: 0, // 0=init, 1=water poured & T1 recorded, 2=m1 weighed, 3=heating (28->58), 4=heated(58) ready to extinguish, 5=m2 weighed & ΔH calculated
      tempC: T_INIT,
      heating: false,
      balanceMass: 0,
      results: {} // id -> calcAlcoholResult
    };

    container.innerHTML = `
      <div class="hc3d-shell">
        <div class="hc3d-head">
          <div>
            <span class="hc3d-pill">Amali Wajib T5 Bab 11 • 3D (SP 11.2.4 — Eksperimen 3B) <em class="bi-en-inline">Compulsory Lab F5 Ch 11 • Exp 3B</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.04rem;color:#f8fafc;">Membandingkan Haba Pembakaran 4 Alkohol (Metanol, Etanol, Propanol &amp; Butanol)<span class="bi-en">Comparing the Heat of Combustion of 4 Alcohols (Methanol, Ethanol, Propanol &amp; Butanol)</span></h3>
          </div>
          <div class="hc3d-cam-bar">
            <button type="button" class="hc3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="hc3d-cam-btn" data-cam="calorimeter">🔥 Zum Kalorimeter <em class="bi-en-inline">Calorimeter Zoom</em></button>
            <button type="button" class="hc3d-cam-btn" data-cam="balance">⚖️ Zum Penimbang <em class="bi-en-inline">Balance Zoom</em></button>
          </div>
        </div>

        <div class="hc3d-alc-bar" id="hc3AlcBar"></div>

        <div class="hc3d-grid">
          <div class="hc3d-stage" id="hc3Stage">
            <div class="hc3d-hud">
              <div style="font-size:0.65rem;color:#94a3b8;font-weight:800;text-transform:uppercase;" id="hc3HudAlc">METANOL / METHANOL (CH₃OH)</div>
              <div class="hc3d-hud-t" id="hc3HudT">T = 28.0 °C</div>
              <div class="hc3d-hud-m" id="hc3HudM">Penimbang / Balance: 0.00 g</div>
            </div>
            <div class="hc3d-hint">🖱️ Seret untuk putar • Skrol untuk zum • Guna 200.0 cm³ air (ΔT = 30.0 °C) &amp; tiada kasa dawai <em class="bi-en-inline">Drag to orbit • Scroll to zoom • Use 200.0 cm³ water (ΔT = 30.0 °C) &amp; no wire gauze</em></div>
          </div>

          <div class="hc3d-panel">
            <div id="hc3Feedback"></div>
            <div class="hc3d-card" id="hc3ActionCard"></div>
            <div class="hc3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 13px;">
              <span style="font-size:0.75rem;color:#94a3b8;">Ulang alkohol semasa atau uji semua 4 alkohol<span class="bi-en">Repeat current alcohol or test all 4 alcohols</span></span>
              <button type="button" id="hc3ResetBtn" class="hc3d-btn hc3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
        </div>

        <div class="hc3d-bottom">
          <div class="hc3d-summary" id="hc3TablePanel"></div>
          <div class="hc3d-graph-wrap">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <h4 style="margin:0;font-size:0.9rem;color:#7dd3fc;">📈 Graf Haba Pembakaran vs Bilangan Atom Karbon<span class="bi-en">Graph of Heat of Combustion vs Number of Carbon Atoms</span></h4>
              <span style="font-size:0.69rem;color:#94a3b8;font-family:'JetBrains Mono',monospace;">|ΔH| (kJ mol⁻¹) vs n(C)</span>
            </div>
            <canvas id="hc3GraphCanvas" width="520" height="260"></canvas>
            <p style="margin:8px 0 0 0;font-size:0.73rem;color:#cbd5e1;line-height:1.45;">
              <strong>Hubungan Linear KSSM:</strong> Semakin bertambah bilangan atom karbon per molekul alkohol, semakin tinggi haba pembakaran (semakin eksotermik) kerana lebih banyak molekul <strong>CO₂</strong> dan <strong>H₂O</strong> terbentuk (lebih banyak ikatan baharu membebaskan haba).
              <span class="bi-en"><strong>KSSM Linear Relationship:</strong> The greater the number of carbon atoms per alcohol molecule, the higher the heat of combustion (more exothermic) because more <strong>CO₂</strong> and <strong>H₂O</strong> molecules are formed (more new bonds formed release more heat).</span>
            </p>
          </div>
        </div>
      </div>
    `;

    const stageWrap = container.querySelector("#hc3Stage");
    const alcBar = container.querySelector("#hc3AlcBar");
    const hudAlc = container.querySelector("#hc3HudAlc");
    const hudT = container.querySelector("#hc3HudT");
    const hudM = container.querySelector("#hc3HudM");
    const feedbackSlot = container.querySelector("#hc3Feedback");
    const actionCard = container.querySelector("#hc3ActionCard");
    const tablePanel = container.querySelector("#hc3TablePanel");
    const graphCanvas = container.querySelector("#hc3GraphCanvas");

    // ==================== THREE.JS SCENE ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);

    const w0 = Math.max(280, stageWrap.clientWidth || 540);
    const h0 = Math.max(300, stageWrap.clientHeight || 470);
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

    const envRT = APP.createStudioEnvironment(renderer, scene);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(...CAM_PRESETS.overview.target);
    controls.minDistance = 2.4;
    controls.maxDistance = 12.0;
    controls.maxPolarAngle = Math.PI * 0.49;

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.5, 9.2, 6.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    fillLight.position.set(-5.0, 4.0, -3.0);
    scene.add(fillLight);

    const bench = APP.createLabBench();
    scene.add(bench && bench.group ? bench.group : bench);

    // 1. Silinder Penyukat 200 cm³ (kiri meja)
    const cylinder = APP.createMeasuringCylinder(200, "Air / Water", "200.0 cm³", 0x38bdf8);
    cylinder.group.position.set(-2.35, 0, 0.35);
    cylinder.setFillFraction(0.95);
    scene.add(cylinder.group);

    // 2. Tungku Kaki Tiga (tanpa kasa dawai — KSSM: elak kasa dawai menyerap haba!) + Bekas Kuprum + Termometer
    const tripod = APP.createTripodAndGauze();
    tripod.group.position.set(0.0, 0, 0.0);
    tripod.setGauzeVisible(false);
    scene.add(tripod.group);

    // Alas segi tiga dawai nipis untuk menyokong bekas kuprum tanpa menghalang nyalaan
    const supportMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.8 });
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.56, 10), supportMat);
      bar.rotation.z = Math.PI / 2;
      bar.rotation.y = ang;
      bar.position.set(Math.cos(ang + Math.PI / 2) * 0.42, tripod.ringY + 0.04, Math.sin(ang + Math.PI / 2) * 0.42);
      scene.add(bar);
    }

    const copperCan = APP.createCopperCan();
    copperCan.group.position.set(0.0, tripod.ringY + 0.045, 0.0);
    copperCan.setWaterLevel(0);
    scene.add(copperCan.group);

    const thermo = APP.createThermometer();
    thermo.group.position.set(0.14, tripod.ringY + 0.34, 0.0);
    thermo.group.rotation.z = -0.14;
    thermo.group.visible = false;
    thermo.setTemperature(T_INIT);
    scene.add(thermo.group);

    // Bongkah kayu di bawah tungku kaki tiga (melaras ketinggian pelita supaya nyalaan menyentuh bawah bekas kuprum)
    const woodBlock = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.36, 1.05),
      new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, metalness: 0.05 })
    );
    woodBlock.position.set(0.0, 0.18, 0.0);
    woodBlock.castShadow = true;
    woodBlock.receiveShadow = true;
    scene.add(woodBlock);

    // 3. Pengadang Angin 3-Panel di sekeliling tungku kaki tiga (dibuka depan untuk pandangan jelas)
    const windshield = APP.createWindshield();
    windshield.group.position.set(0.0, 0, 0.0);
    windshield.setVisible(false);
    scene.add(windshield.group);

    // 4. Penimbang Elektronik Digital (kanan meja)
    const balance = APP.createElectronicBalance();
    balance.group.position.set(2.45, 0, 0.2);
    balance.setMass(0);
    scene.add(balance.group);

    // 5. Pelita Alkohol (berubah posisi secara lancar: meja sisi → penimbang → bawah bekas kuprum → penimbang)
    const lamp = APP.createSpiritLamp(alcBiPlain(ALCOHOLS[0]), ALCOHOLS[0].color);
    const LAMP_POS_REST = new THREE.Vector3(2.45, 0, -1.25);
    const LAMP_POS_BAL = new THREE.Vector3(2.45, balance.panTopY, 0.2 + balance.panCenterZ);
    const LAMP_POS_BURN = new THREE.Vector3(0.0, 0.36, 0.0); // di atas bongkah kayu (y = 0.36)
    const lampTargetPos = LAMP_POS_REST.clone();
    lamp.group.position.copy(LAMP_POS_REST);
    scene.add(lamp.group);

    // 6. Papan Label 3D Berkontras Tinggi
    const lblCyl = APP.createLabelSign("Silinder / Cylinder", "200.0 cm³ Air / Water", { width: 1.56, height: 0.42, borderColor: "#38bdf8" });
    lblCyl.mesh.position.set(-2.35, 2.88, 0.35);
    scene.add(lblCyl.mesh);

    const lblCal = APP.createLabelSign("Bekas Kuprum / Copper Can", "Tiada Kasa / No Wire Gauze", { width: 1.48, height: 0.40, borderColor: "#f59e0b" });
    lblCal.mesh.position.set(-1.18, 3.58, 0.05);
    scene.add(lblCal.mesh);

    const lblTemp = APP.createLabelSign("Termometer / Thermometer", "T = 28.0 °C", { width: 1.44, height: 0.40, borderColor: "#fb923c" });
    lblTemp.mesh.position.set(1.18, 3.58, 0.05);
    scene.add(lblTemp.mesh);

    const lblBal = APP.createLabelSign("Penimbang / Balance", "0.00 g", { width: 1.62, height: 0.42, borderColor: "#34d399" });
    lblBal.mesh.position.set(2.45, 0.20, 1.38);
    lblBal.mesh.rotation.x = -0.42;
    scene.add(lblBal.mesh);

    const lblWood = APP.createLabelSign("Bongkah Kayu / Wood Block", "Laras Nyalaan / Adjust Flame", { width: 1.24, height: 0.34, borderColor: "#fbbf24" });
    lblWood.mesh.position.set(0.0, 0.18, 0.92);
    lblWood.mesh.rotation.x = -0.35;
    scene.add(lblWood.mesh);

    // 7. Tangan Makmal Bersarung Tangan 3D
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.72, side: "right" });
    autoHand.register(lamp.group, {
      offset: [0.30, 0.56, 0.08],
      rot: [0.10, 0.16, -0.06],
      pose: "grip",
      priority: 3
    });
    autoHand.register(thermo.group, {
      offset: [0.08, 2.25, 0.06],
      rot: [0.10, 0.14, -0.10],
      pose: "pinch",
      priority: 2,
      activeFn: () => state.heating && state.step === 3
    });

    // ==================== CAMERA & GRAPH HELPERS ====================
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
      container.querySelectorAll(".hc3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-cam") === key);
      });
    }
    container.querySelectorAll(".hc3d-cam-btn").forEach((b) => {
      b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam")));
    });

    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="hc3d-alert ${type}">${html}</div>` : "";
    }

    function drawGraph() {
      const ctx = graphCanvas.getContext("2d");
      const W = graphCanvas.width;
      const H = graphCanvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#07101f";
      ctx.fillRect(0, 0, W, H);

      const padL = 68, padR = 24, padT = 26, padB = 44;
      const pw = W - padL - padR;
      const ph = H - padT - padB;
      const maxY = 2500;

      // Grid
      ctx.strokeStyle = "rgba(148,163,184,0.16)";
      ctx.lineWidth = 1;
      for (let yv = 0; yv <= maxY; yv += 500) {
        const y = padT + ph - (yv / maxY) * ph;
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); ctx.stroke();
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 11px 'JetBrains Mono', monospace";
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText(String(yv), padL - 8, y);
      }

      const xForC = (c) => padL + (c / 4.5) * pw;
      const yForDH = (absDH) => padT + ph - (Math.min(maxY, absDH) / maxY) * ph;

      for (let c = 1; c <= 4; c++) {
        const x = xForC(c);
        ctx.strokeStyle = "rgba(148,163,184,0.14)";
        ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, padT + ph); ctx.stroke();
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "700 11px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(`C${c}`, x, padT + ph + 16);
      }

      // Axes
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + ph);
      ctx.lineTo(padL + pw, padT + ph);
      ctx.stroke();

      // Axis Titles
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Bilangan Atom Karbon / No. of Carbon Atoms (n)", padL + pw / 2, H - 10);

      ctx.save();
      ctx.translate(16, padT + ph / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("|ΔH| (kJ mol⁻¹)", 0, 0);
      ctx.restore();

      // Plot points from tested alcohols
      const pts = ALCOHOLS.filter((a) => state.results[a.id]).map((a) => {
        const r = state.results[a.id];
        return { c: a.carbons, val: Math.abs(r.dH), name: a.name };
      });

      if (pts.length === 0) {
        ctx.fillStyle = "#64748b";
        ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Lengkapkan Langkah 1–4 untuk memplot graf / Complete Steps 1–4 to plot graph", padL + pw / 2, padT + ph / 2);
        return;
      }

      // Garis linear terbaik (jika ≥ 2 titik)
      if (pts.length >= 2) {
        ctx.strokeStyle = "#fb923c";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          const x = xForC(p.c), y = yForDH(p.val);
          if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }

      pts.forEach((p) => {
        const x = xForC(p.c), y = yForDH(p.val);
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.fillStyle = "#fde68a";
        ctx.font = "700 10.5px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(`-${p.val.toFixed(0)}`, x, y - 12);
      });
    }

    function renderAlcBar() {
      alcBar.innerHTML = ALCOHOLS.map((a, idx) => {
        const isDone = !!state.results[a.id];
        const active = idx === state.alcIdx;
        return `
          <button type="button" class="hc3d-alc-btn ${active ? "active" : ""} ${isDone ? "done" : ""}" data-alc-idx="${idx}">
            ${isDone ? '<span class="hc3d-alc-check">✓</span>' : ""}
            <span>${alcBiInline(a)}</span>
            <small>${a.formula} (C=${a.carbons})</small>
          </button>
        `;
      }).join("");
      alcBar.querySelectorAll("[data-alc-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-alc-idx"));
          if (idx === state.alcIdx) return;
          state.alcIdx = idx;
          resetCurrentAlcohol();
        });
      });
    }

    function renderTableAndCalc() {
      const alc = ALCOHOLS[state.alcIdx];
      const curRes = state.results[alc.id];
      const doneCount = Object.keys(state.results).length;

      const rows = ALCOHOLS.map((a) => {
        const r = state.results[a.id];
        if (!r) {
          return `<tr><td class="left"><strong>${alcBiInline(a)}</strong> (${a.formula})</td><td>${a.carbons}</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>`;
        }
        return `
          <tr style="background:rgba(16,185,129,0.08);">
            <td class="left"><strong>${alcBiInline(a)}</strong> (${a.formula})</td>
            <td>${a.carbons}</td>
            <td>${r.dm.toFixed(2)} g</td>
            <td>${r.mol.toFixed(4)}</td>
            <td style="color:#fb923c;font-weight:800;">${r.dH.toFixed(1)}</td>
            <td style="color:#94a3b8;">${r.theoryDH}</td>
          </tr>
        `;
      }).join("");

      const calcBlock = curRes ? `
        <div class="hc3d-calc">
          <strong>Pengiraan Langkah demi Langkah (${curRes.name}, Mᵣ = ${curRes.mr}):</strong><span class="bi-en">Step-by-Step Calculation (${curRes.nameEn}, Mᵣ = ${curRes.mr}):</span>
          1. Haba diserap air / <em>Heat absorbed by water</em>, Q = m c θ = 200.0 × 4.2 × 30.0 = <strong>25 200 J = 25.20 kJ</strong><br>
          2. Jisim ${curRes.name} terbakar / <em>Mass of ${curRes.nameEn} burnt</em> = ${curRes.m1.toFixed(2)} − ${curRes.m2.toFixed(2)} = <strong>${curRes.dm.toFixed(2)} g</strong><br>
          3. Bilangan mol / <em>Number of moles</em>, n = ${curRes.dm.toFixed(2)} ÷ ${curRes.mr} = <strong>${curRes.mol.toFixed(4)} mol</strong><br>
          4. Haba pembakaran / <em>Heat of combustion</em>, ΔH = −(25.20 kJ ÷ ${curRes.mol.toFixed(4)} mol) = <strong style="color:#fbbf24;">${curRes.dH.toFixed(1)} kJ mol⁻¹</strong><br>
          <span style="color:#7dd3fc;">Persamaan Termokimia: ${curRes.eq} ; ΔH = ${curRes.dH.toFixed(1)} kJ mol⁻¹<span class="bi-en">Thermochemical Equation: ${curRes.eqEn} ; ΔH = ${curRes.dH.toFixed(1)} kJ mol⁻¹</span></span>
        </div>
      ` : `<p style="margin-top:8px;font-size:0.75rem;color:#94a3b8;">Lengkapkan <strong>Langkah 1 hingga 4</strong> bagi <strong>${alc.name}</strong> untuk menjana pengiraan penuh Q = mcθ dan ΔH.<span class="bi-en">Complete <strong>Steps 1 to 4</strong> for <strong>${alc.nameEn}</strong> to generate the full Q = mcθ and ΔH calculation.</span></p>`;

      tablePanel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <h4 style="margin:0;font-size:0.9rem;color:#fed7aa;">📋 Jadual Keputusan &amp; Pengiraan ΔH (${doneCount}/4 Alkohol)<span class="bi-en">Results Table &amp; ΔH Calculation (${doneCount}/4 Alcohols)</span></h4>
        </div>
        <table class="hc3d-table">
          <thead>
            <tr>
              <th style="text-align:left;">Alkohol <em class="bi-en-inline">Alcohol</em></th>
              <th>Bil. C <em class="bi-en-inline">No. of C</em></th>
              <th>Jisim Terbakar <em class="bi-en-inline">Mass Burnt</em></th>
              <th>Mol (n) <em class="bi-en-inline">Moles</em></th>
              <th>ΔH Eksp (kJ mol⁻¹) <em class="bi-en-inline">Exp ΔH</em></th>
              <th>ΔH Teori <em class="bi-en-inline">Theory ΔH</em></th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        ${calcBlock}
        <div class="hc3d-alert info" style="margin-top:9px;font-size:0.72rem;">
          <strong>Tip Kertas 3 SPM (Langkah Berjaga-jaga &amp; Ralat):</strong>
          (1) <strong>Pengadang angin</strong> &amp; <strong>bongkah kayu</strong> mengurangkan kehilangan haba ke persekitaran;
          (2) <strong>Tiada kasa dawai</strong> digunakan supaya haba tidak diserap oleh kasa dawai;
          (3) <strong>Timbang pelita bertutup serta-merta</strong> kerana alkohol mudah meruap;
          (4) Nilai ΔH eksperimen lebih rendah daripada nilai teori kerana sebahagian haba hilang ke persekitaran dan diserap oleh bekas kuprum.
          <span class="bi-en"><strong>SPM Paper 3 Tips (Precautions &amp; Errors):</strong> (1) <strong>Windshield</strong> &amp; <strong>wooden block</strong> reduce heat loss to the surroundings; (2) <strong>No wire gauze</strong> is used so heat is not absorbed by the wire gauze; (3) <strong>Weigh the capped spirit lamp immediately</strong> because alcohol is volatile; (4) The experimental ΔH value is lower than the theoretical value because some heat is lost to the surroundings and absorbed by the copper can.</span>
        </div>
      `;
    }

    function renderUI() {
      const alc = ALCOHOLS[state.alcIdx];
      renderAlcBar();
      hudAlc.textContent = `${alcBiPlain(alc).toUpperCase()} (${alc.formula})`;
      hudT.textContent = `T = ${state.tempC.toFixed(1)} °C`;
      hudM.textContent = `Penimbang / Balance: ${state.balanceMass.toFixed(2)} g`;

      const nextUntestedIdx = ALCOHOLS.findIndex((a) => !state.results[a.id]);
      const nextBtnHtml = state.step >= 5 && nextUntestedIdx !== -1
        ? `<button type="button" id="hc3NextAlc" class="hc3d-btn hc3d-btn-blue">➡️ Uji Alkohol Seterusnya: ${ALCOHOLS[nextUntestedIdx].name} (${ALCOHOLS[nextUntestedIdx].formula}) <em class="bi-en-inline">Test Next: ${ALCOHOLS[nextUntestedIdx].nameEn}</em></button>`
        : "";

      actionCard.innerHTML = `
        <h4>Prosedur KSSM: ${alc.name} (${alc.formula}, Mᵣ = ${alc.mr})<span class="bi-en">KSSM Procedure: ${alc.nameEn} (${alc.formula}, Mᵣ = ${alc.mr})</span></h4>
        <p>Ikuti 5 langkah berurutan untuk menentukan haba pembakaran <strong>${alc.name}</strong> menggunakan 200.0 cm³ air (kenaikan suhu θ = 30.0 °C).<span class="bi-en">Follow 5 sequential steps to determine the heat of combustion of <strong>${alc.nameEn}</strong> using 200.0 cm³ of water (temperature rise θ = 30.0 °C).</span></p>
        <div class="hc3d-metrics">
          <div class="hc3d-m-box"><span>Suhu Awal (T₁) <em class="bi-en-inline">Initial Temp</em></span><strong>${state.step >= 1 ? T_INIT.toFixed(1) + " °C" : "—"}</strong></div>
          <div class="hc3d-m-box"><span>Suhu Tertinggi (T₂) <em class="bi-en-inline">Highest Temp</em></span><strong id="hc3MetricT2">${state.step >= 4 ? T_TARGET.toFixed(1) + " °C" : (state.step === 3 ? state.tempC.toFixed(1) + " °C" : "—")}</strong></div>
          <div class="hc3d-m-box"><span>Jisim Awal Pelita (m₁) <em class="bi-en-inline">Initial Mass</em></span><strong>${state.step >= 2 ? alc.m1.toFixed(2) + " g" : "—"}</strong></div>
          <div class="hc3d-m-box"><span>Jisim Akhir Pelita (m₂) <em class="bi-en-inline">Final Mass</em></span><strong>${state.step >= 5 ? alc.m2.toFixed(2) + " g" : "—"}</strong></div>
        </div>
        <div class="hc3d-steps">
          <button type="button" id="hc3Step1" class="hc3d-btn hc3d-btn-primary" ${state.step !== 0 ? "disabled" : ""}>
            💧 1. Tuang 200.0 cm³ Air ke Bekas Kuprum &amp; Rekod T₁ (28.0 °C) <em class="bi-en-inline">Pour 200.0 cm³ Water &amp; Record T₁</em>
          </button>
          <button type="button" id="hc3Step2" class="hc3d-btn hc3d-btn-blue" ${state.step !== 1 ? "disabled" : ""}>
            ⚖️ 2. Timbang Pelita Berisi ${alc.name} + Penutup (Rekod m₁) <em class="bi-en-inline">Weigh Spirit Lamp + Cap (Record m₁)</em>
          </button>
          <button type="button" id="hc3Step3" class="hc3d-btn hc3d-btn-fire" ${state.step !== 2 ? "disabled" : ""}>
            🔥 3. Pasang Pengadang Angin, Nyalakan Pelita &amp; Kacau (+30.0 °C) <em class="bi-en-inline">Place Windshield, Light Lamp &amp; Stir</em>
          </button>
          <button type="button" id="hc3Step4" class="hc3d-btn hc3d-btn-primary" ${state.step !== 4 ? "disabled" : ""}>
            🛑 4. Padamkan Api, Tutup Pelita &amp; Timbang Semula Segera (Rekod m₂) <em class="bi-en-inline">Extinguish, Cap &amp; Reweigh Immediately</em>
          </button>
          ${nextBtnHtml}
        </div>
      `;

      actionCard.querySelector("#hc3Step1").addEventListener("click", () => {
        state.step = 1;
        state.tempC = T_INIT;
        cylinder.setFillFraction(0.02);
        copperCan.setWaterLevel(0.86);
        thermo.group.visible = true;
        thermo.setTemperature(T_INIT);
        lblTemp.setText("Termometer / Thermometer", `T₁ = ${T_INIT.toFixed(1)} °C`, "#38bdf8");
        autoHand.pulse(cylinder.group, 1.2, { offset: [0.22, 1.35, 0.08], rot: [0.08, 0.14, -0.06], pose: "grip" });
        setCameraPreset("calorimeter");
        setFeedback("info", `💧 <strong>Langkah 1 Selesai:</strong> 200.0 cm³ air suling dituang ke dalam bekas kuprum. Suhu awal direkodkan <strong>T₁ = ${T_INIT.toFixed(1)} °C</strong>.<span class="bi-en"><strong>Step 1 Complete:</strong> 200.0 cm³ of distilled water is poured into the copper can. Initial temperature recorded as <strong>T₁ = ${T_INIT.toFixed(1)} °C</strong>.</span>`);
        renderUI();
      });

      actionCard.querySelector("#hc3Step2").addEventListener("click", () => {
        state.step = 2;
        lamp.setCapOn(true);
        lamp.setLit(false);
        lampTargetPos.copy(LAMP_POS_BAL);
        state.balanceMass = alc.m1;
        balance.setMass(alc.m1);
        lblBal.setText("Penimbang / Balance", `m₁ = ${alc.m1.toFixed(2)} g`, "#34d399");
        autoHand.pulse(lamp.group, 1.25);
        setCameraPreset("balance");
        setFeedback("info", `⚖️ <strong>Langkah 2 Selesai:</strong> Jisim awal pelita + penutup + ${alc.name} direkodkan <strong>m₁ = ${alc.m1.toFixed(2)} g</strong>. Seterusnya letakkan pelita di bawah bekas kuprum.<span class="bi-en"><strong>Step 2 Complete:</strong> Initial mass of spirit lamp + cap + ${alc.nameEn} recorded as <strong>m₁ = ${alc.m1.toFixed(2)} g</strong>. Next, place the lamp beneath the copper can.</span>`);
        renderUI();
      });

      actionCard.querySelector("#hc3Step3").addEventListener("click", () => {
        state.step = 3;
        state.heating = true;
        state.balanceMass = 0;
        balance.setMass(0);
        lblBal.setText("Penimbang / Balance", "0.00 g", "#94a3b8");
        lampTargetPos.copy(LAMP_POS_BURN);
        lamp.setCapOn(false);
        lamp.setLit(true);
        windshield.setVisible(true);
        autoHand.pulse(lamp.group, 1.0);
        setCameraPreset("calorimeter");
        setFeedback("warn", `🔥 <strong>Langkah 3 (Pemanasan Aktif):</strong> Pelita ${alc.name} dinyalakan di atas bongkah kayu dengan pengadang angin. Kacau air berterusan sehingga suhu naik 30.0 °C (<strong>58.0 °C</strong>)...<span class="bi-en"><strong>Step 3 (Active Heating):</strong> The ${alc.nameEn} spirit lamp is lit on the wooden block with a windshield. Stir the water continuously until the temperature rises by 30.0 °C (<strong>58.0 °C</strong>)...</span>`);
        renderUI();
      });

      actionCard.querySelector("#hc3Step4").addEventListener("click", () => {
        state.step = 5;
        state.heating = false;
        lamp.setLit(false);
        lamp.setCapOn(true);
        lampTargetPos.copy(LAMP_POS_BAL);
        state.balanceMass = alc.m2;
        balance.setMass(alc.m2);
        lblBal.setText("Penimbang / Balance", `m₂ = ${alc.m2.toFixed(2)} g`, "#34d399");
        const res = calcAlcoholResult(alc);
        state.results[alc.id] = res;
        autoHand.pulse(lamp.group, 1.25);
        setCameraPreset("balance");
        setFeedback("success", `✅ <strong>Langkah 4 &amp; 5 Selesai (${alc.name}):</strong> Api dipadamkan &amp; pelita bertutup ditimbang segera: <strong>m₂ = ${alc.m2.toFixed(2)} g</strong> (terbakar <strong>${res.dm.toFixed(2)} g</strong> = ${res.mol.toFixed(4)} mol) → <strong>ΔH = ${res.dH.toFixed(1)} kJ mol⁻¹</strong>! Graf dikemas kini.<span class="bi-en"><strong>Steps 4 &amp; 5 Complete (${alc.nameEn}):</strong> Flame extinguished &amp; capped lamp reweighed immediately: <strong>m₂ = ${alc.m2.toFixed(2)} g</strong> (burnt <strong>${res.dm.toFixed(2)} g</strong> = ${res.mol.toFixed(4)} mol) → <strong>ΔH = ${res.dH.toFixed(1)} kJ mol⁻¹</strong>! Graph updated.</span>`);
        renderUI();
        renderTableAndCalc();
        drawGraph();
      });

      const nxt = actionCard.querySelector("#hc3NextAlc");
      if (nxt) {
        nxt.addEventListener("click", () => {
          state.alcIdx = nextUntestedIdx;
          resetCurrentAlcohol();
        });
      }
    }

    function resetCurrentAlcohol() {
      const alc = ALCOHOLS[state.alcIdx];
      state.step = 0;
      state.tempC = T_INIT;
      state.heating = false;
      state.balanceMass = 0;
      cylinder.setFillFraction(0.95);
      copperCan.setWaterLevel(0);
      copperCan.setSoot(0);
      thermo.group.visible = false;
      thermo.setTemperature(T_INIT);
      windshield.setVisible(false);
      lamp.setLit(false);
      lamp.setCapOn(true);
      lamp.setLabel(alcBiPlain(alc), alc.formula);
      lamp.setFuelLevel(0.76);
      lampTargetPos.copy(LAMP_POS_REST);
      lamp.group.position.copy(LAMP_POS_REST);
      balance.setMass(0);
      lblTemp.setText("Termometer / Thermometer", `T = ${T_INIT.toFixed(1)} °C`, "#fb923c");
      lblBal.setText("Penimbang / Balance", "0.00 g", "#34d399");
      setCameraPreset("overview");
      setFeedback("info", `🧪 <strong>Alkohol Dipilih: ${alc.name} (${alc.formula})</strong> — Mulakan dengan <strong>Langkah 1</strong> untuk menyukat 200.0 cm³ air ke dalam bekas kuprum.<span class="bi-en"><strong>Selected Alcohol: ${alc.nameEn} (${alc.formula})</strong> — Start with <strong>Step 1</strong> to measure 200.0 cm³ of water into the copper can.</span>`);
      renderUI();
      renderTableAndCalc();
      drawGraph();
    }

    container.querySelector("#hc3ResetBtn").addEventListener("click", resetCurrentAlcohol);

    // ==================== ANIMATION LOOP ====================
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

      // Gerakan lancar pelita alkohol ke penimbang / bawah bekas kuprum
      if (lamp.group.position.distanceToSquared(lampTargetPos) > 0.0001) {
        lamp.group.position.lerp(lampTargetPos, Math.min(1, dt * 7.5));
      }

      const alc = ALCOHOLS[state.alcIdx];
      if (state.heating && state.step === 3) {
        lamp.updateFlame(elapsed, alc.soot);
        // Kacau air perlahan dengan termometer
        thermo.group.position.x = 0.14 + Math.sin(elapsed * 5.2) * 0.16;
        thermo.group.position.z = Math.cos(elapsed * 5.2) * 0.14;

        // Kenaikan suhu 28.0 → 58.0 °C dalam ~2.6 saat supaya responsif
        state.tempC = Math.min(T_TARGET, state.tempC + dt * 11.8);
        thermo.setTemperature(state.tempC);
        const frac = (state.tempC - T_INIT) / (T_TARGET - T_INIT);
        lamp.setFuelLevel(0.76 - frac * (0.14 + alc.burned * 0.08));
        copperCan.setSoot(frac * alc.soot * 0.75);
        hudT.textContent = `T = ${state.tempC.toFixed(1)} °C`;
        lblTemp.setText(state.tempC >= T_TARGET ? "T₂ = 58.0 °C (+30°C)" : "Memanas / Heating...", `T = ${state.tempC.toFixed(1)} °C`, "#fb923c");
        const mT2 = actionCard.querySelector("#hc3MetricT2");
        if (mT2) mT2.textContent = `${state.tempC.toFixed(1)} °C`;

        if (state.tempC >= T_TARGET) {
          state.heating = false;
          state.step = 4;
          thermo.group.position.set(0.14, tripod.ringY + 0.34, 0.0);
          setFeedback("warn", `🌡️ <strong>Suhu Mencapai 58.0 °C (ΔT = +30.0 °C)!</strong> Klik <strong>Langkah 4</strong> dengan segera untuk memadamkan api, menutup pelita dan menimbang jisim akhir <strong>m₂</strong>.<span class="bi-en"><strong>Temperature Reached 58.0 °C (ΔT = +30.0 °C)!</strong> Click <strong>Step 4</strong> immediately to extinguish the flame, cap the spirit lamp and weigh the final mass <strong>m₂</strong>.</span>`);
          renderUI();
        }
      } else if (state.step === 4) {
        lamp.updateFlame(elapsed, alc.soot);
      }

      autoHand.update(dt);
      controls.update();
      renderer.render(scene, camera);
    }

    const onResize = () => {
      if (disposed) return;
      const w = Math.max(260, stageWrap.clientWidth || 540);
      const h = Math.max(300, stageWrap.clientHeight || 470);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageWrap);
    window.addEventListener("resize", onResize);

    resetCurrentAlcohol();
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

  global.KIMIA_HEAT_COMBUSTION_3D = {
    mountHeatCombustionLab3D
  };
})(window);
