/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Eksperimen Wajib T5 Bab 1 (SP 9.6.2)
   Kesan Logam Lain terhadap Pengaratan Besi (Eksperimen 1E)
   Menggunakan semula TestTube & Beaker daripada ApparatusLibrary (sifar radas kaca
   baharu) + geometri prosedural IronNail & coiled MetalRibbon (TubeGeometry helix).
   Dieksport ke window.KIMIA_RUSTING_3D untuk keserasian file:// & Netlify.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const CAM_PRESETS = {
    rack: { pos: [0.12, 2.05, 5.45], target: [0.05, 0.96, 0.22] },
    protect: { pos: [-1.26, 1.15, 2.25], target: [-1.26, 0.78, 0.0] },
    rust: { pos: [0.42, 1.15, 2.25], target: [0.42, 0.78, 0.0] }
  };

  // Konfigurasi 5 Tabung Uji (P–T mengikut KSSM SP 9.6.2 Eksperimen 1E)
  const TUBES_DATA = [
    {
      code: "P", x: -1.68, metal: "Mg", metalName: "Magnesium (Mg)", metalNameEn: "Magnesium (Mg)", e0: "−2.38 V",
      coilHex: 0xe2e8f0, label: "P: Fe+Mg", border: "#34d399",
      blueIntensity: 0.0, pinkIntensity: 0.96,
      blueText: "Tiada", blueTextEn: "None",
      pinkText: "Tinggi (Merah jambu pekat)", pinkTextEn: "High (Dark pink)",
      effect: "Pengaratan besi DICEGAH (Perlindungan Logam Korban)",
      effectEn: "Rusting of iron is PREVENTED (Sacrificial Metal Protection)",
      oxEq: "Mg(p) → Mg²⁺(ak) + 2e⁻ (Mg teroksida menggantikan Fe)",
      oxEqEn: "Mg(s) → Mg²⁺(aq) + 2e⁻ (Mg is oxidised instead of Fe)",
      redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
      redEqEn: "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)"
    },
    {
      code: "Q", x: -0.84, metal: "Zn", metalName: "Zink (Zn)", metalNameEn: "Zinc (Zn)", e0: "−0.76 V",
      coilHex: 0x94a3b8, label: "Q: Fe+Zn", border: "#34d399",
      blueIntensity: 0.0, pinkIntensity: 0.88,
      blueText: "Tiada", blueTextEn: "None",
      pinkText: "Tinggi (Merah jambu pekat)", pinkTextEn: "High (Dark pink)",
      effect: "Pengaratan besi DICEGAH (Perlindungan Logam Korban)",
      effectEn: "Rusting of iron is PREVENTED (Sacrificial Metal Protection)",
      oxEq: "Zn(p) → Zn²⁺(ak) + 2e⁻ (Zn teroksida menggantikan Fe)",
      oxEqEn: "Zn(s) → Zn²⁺(aq) + 2e⁻ (Zn is oxidised instead of Fe)",
      redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
      redEqEn: "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)"
    },
    {
      code: "R", x: 0.0, metal: "Sn", metalName: "Stanum / Timah (Sn)", metalNameEn: "Tin (Sn)", e0: "−0.14 V",
      coilHex: 0xd6d3d1, label: "R: Fe+Sn", border: "#fb7185",
      blueIntensity: 0.86, pinkIntensity: 0.25,
      blueText: "Tinggi (Biru tua pekat)", blueTextEn: "High (Deep dark blue)",
      pinkText: "Sedikit di sekitar Sn", pinkTextEn: "Slight around Sn",
      effect: "Pengaratan besi DIPERCEPAT",
      effectEn: "Rusting of iron is ACCELERATED",
      oxEq: "Fe(p) → Fe²⁺(ak) + 2e⁻ (Fe lebih mudah teroksida daripada Sn)",
      oxEqEn: "Fe(s) → Fe²⁺(aq) + 2e⁻ (Fe is more easily oxidised than Sn)",
      redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
      redEqEn: "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)"
    },
    {
      code: "S", x: 0.84, metal: "Cu", metalName: "Kuprum (Cu)", metalNameEn: "Copper (Cu)", e0: "+0.34 V",
      coilHex: 0xd97706, label: "S: Fe+Cu", border: "#f43f5e",
      blueIntensity: 1.0, pinkIntensity: 0.28,
      blueText: "Sangat tinggi (Biru tua sangat pekat)", blueTextEn: "Very high (Very deep dark blue)",
      pinkText: "Sedikit di sekitar Cu", pinkTextEn: "Slight around Cu",
      effect: "Pengaratan besi SANGAT DIPERCEPAT",
      effectEn: "Rusting of iron is GREATLY ACCELERATED",
      oxEq: "Fe(p) → Fe²⁺(ak) + 2e⁻ (Fe jauh lebih elektropositif daripada Cu)",
      oxEqEn: "Fe(s) → Fe²⁺(aq) + 2e⁻ (Fe is much more electropositive than Cu)",
      redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
      redEqEn: "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)"
    },
    {
      code: "T", x: 1.68, metal: null, metalName: "Tiada (Kawalan)", metalNameEn: "None (Control)", e0: "Fe: −0.44 V",
      coilHex: null, label: "T: Kawalan/Ctrl", border: "#38bdf8",
      blueIntensity: 0.36, pinkIntensity: 0.30,
      blueText: "Sedikit tompok biru tua", blueTextEn: "Slight dark blue spots",
      pinkText: "Sedikit tompok merah jambu", pinkTextEn: "Slight pink spots",
      effect: "Pengaratan perlahan (Kawalan)",
      effectEn: "Slow rusting (Control)",
      oxEq: "Fe(p) → Fe²⁺(ak) + 2e⁻",
      oxEqEn: "Fe(s) → Fe²⁺(aq) + 2e⁻",
      redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
      redEqEn: "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)"
    }
  ];

  function injectStyles() {
    if (document.getElementById("rust3d-styles")) return;
    const style = document.createElement("style");
    style.id = "rust3d-styles";
    style.textContent = `
      .r3d-shell {
        background: linear-gradient(160deg, #0b1324 0%, #111c33 55%, #0f172a 100%);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 18px; padding: 16px; color: #e2e8f0;
        box-shadow: 0 18px 42px rgba(2, 6, 23, 0.45);
      }
      .r3d-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .r3d-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
      .r3d-pill {
        font-size: 0.71rem; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase;
        padding: 4px 10px; border-radius: 999px;
        background: rgba(244, 63, 94, 0.16); border: 1px solid rgba(251, 113, 133, 0.48); color: #fecdd3;
      }
      .r3d-step-pill {
        font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;
        background: rgba(56, 189, 248, 0.16); border: 1px solid rgba(56, 189, 248, 0.45); color: #bae6fd;
      }
      .r3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .r3d-cam-btn {
        background: rgba(30, 41, 59, 0.9); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer;
      }
      .r3d-cam-btn.active { background: linear-gradient(135deg, #2563eb, #1d4ed8); border-color: #60a5fa; color: #fff; }

      .r3d-stepper { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; margin-bottom: 12px; }
      @media (max-width: 780px) { .r3d-stepper { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .r3d-chip {
        display: flex; align-items: center; gap: 6px; padding: 7px 8px; border-radius: 10px;
        background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(148, 163, 184, 0.2);
        font-size: 0.71rem; color: #94a3b8;
      }
      .r3d-chip .n {
        width: 19px; height: 19px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
        font-weight: 800; font-size: 0.69rem; background: rgba(148, 163, 184, 0.2); color: #cbd5e1; flex-shrink: 0;
      }
      .r3d-chip.active { background: rgba(37, 99, 235, 0.22); border-color: #60a5fa; color: #f8fafc; font-weight: 700; }
      .r3d-chip.active .n { background: #3b82f6; color: #fff; }
      .r3d-chip.done { background: rgba(16, 185, 129, 0.14); border-color: rgba(52, 211, 153, 0.45); color: #a7f3d0; }
      .r3d-chip.done .n { background: #10b981; color: #052e16; }

      .r3d-grid { display: grid; grid-template-columns: minmax(0, 1.38fr) minmax(305px, 1fr); gap: 14px; align-items: start; }
      @media (max-width: 960px) { .r3d-grid { grid-template-columns: 1fr; } }

      .r3d-stage {
        position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden;
        background: radial-gradient(circle at 50% 25%, #1e3354 0%, #0b1324 100%);
        border: 1px solid rgba(148, 163, 184, 0.28); touch-action: none;
      }
      @media (max-width: 640px) { .r3d-stage { height: 375px; } }
      .r3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }

      .r3d-hud {
        position: absolute; top: 10px; right: 10px; z-index: 5;
        background: rgba(15, 23, 42, 0.88); backdrop-filter: blur(8px);
        border: 1px solid rgba(244, 63, 94, 0.45); border-radius: 11px;
        padding: 7px 11px; text-align: right; pointer-events: none; min-width: 145px;
      }
      .r3d-hud-k { font-size: 0.63rem; color: #fda4af; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
      .r3d-hud-v { font-family: 'JetBrains Mono', monospace; font-size: 1.0rem; font-weight: 800; color: #f8fafc; margin-top: 2px; }

      .r3d-legend {
        display: flex; flex-wrap: wrap; gap: 10px; margin-top: 9px;
        background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 11px; padding: 8px 11px; font-size: 0.74rem; color: #cbd5e1;
      }
      .r3d-dot { display: inline-block; width: 11px; height: 11px; border-radius: 50%; margin-right: 5px; vertical-align: -1px; }

      .r3d-hint {
        position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4;
        background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none;
      }

      .r3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .r3d-card {
        background: rgba(15, 23, 42, 0.84); border: 1px solid rgba(148, 163, 184, 0.24);
        border-radius: 13px; padding: 13px;
      }
      .r3d-card h4 { margin: 0 0 6px 0; font-size: 0.91rem; color: #f8fafc; }
      .r3d-card p { margin: 0; font-size: 0.79rem; color: #cbd5e1; line-height: 1.46; }

      .r3d-btn {
        border: none; border-radius: 10px; padding: 9px 13px; font-weight: 800; font-size: 0.8rem;
        cursor: pointer; transition: all 0.16s ease; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      }
      .r3d-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .r3d-btn-primary { background: linear-gradient(135deg, #059669, #10b981); color: #fff; width: 100%; }
      .r3d-btn-amber { background: linear-gradient(135deg, #d97706, #f59e0b); color: #111827; width: 100%; }
      .r3d-btn-blue { background: linear-gradient(135deg, #2563eb, #3b82f6); color: #fff; width: 100%; }
      .r3d-btn-ghost { background: rgba(30, 41, 59, 0.9); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3); padding: 6px 10px; font-size: 0.73rem; }

      .r3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.78rem; line-height: 1.45; }
      .r3d-alert.info { background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.42); color: #bae6fd; }
      .r3d-alert.success { background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(52, 211, 153, 0.45); color: #a7f3d0; }
      .r3d-alert.warn { background: rgba(245, 158, 11, 0.14); border: 1px solid rgba(245, 158, 11, 0.45); color: #fde68a; }

      .r3d-prog { width: 100%; height: 9px; border-radius: 999px; background: rgba(30, 41, 59, 0.95); border: 1px solid rgba(148, 163, 184, 0.25); overflow: hidden; margin-top: 8px; }
      .r3d-prog-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #ec4899, #3b82f6, #10b981); transition: width 0.12s linear; }

      .r3d-analysis { margin-top: 14px; background: rgba(9, 15, 30, 0.9); border: 1px solid rgba(52, 211, 153, 0.42); border-radius: 14px; padding: 14px; }
      .r3d-table { width: 100%; border-collapse: collapse; font-size: 0.74rem; margin-top: 8px; }
      .r3d-table th, .r3d-table td { border: 1px solid rgba(148, 163, 184, 0.22); padding: 6px 7px; text-align: left; vertical-align: top; }
      .r3d-table th { background: rgba(30, 41, 59, 0.92); color: #e2e8f0; }
      .r3d-table td { color: #cbd5e1; }
      .r3d-mono { font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; }
    `;
    document.head.appendChild(style);
  }

  /**
   * Geometri prosedural Paku Besi (IronNail: kepala leper + batang silinder + hujung kon).
   */
  function createIronNailMesh() {
    const grp = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0x475569, // Kusam/beroksida sebelum digosok
      roughness: 0.86,
      metalness: 0.42
    });
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.028, 18), mat);
    head.position.y = 0.86;
    head.castShadow = true;
    grp.add(head);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.72, 16), mat);
    shaft.position.y = 0.49;
    shaft.castShadow = true;
    grp.add(shaft);

    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.13, 16), mat);
    tip.rotation.x = Math.PI;
    tip.position.y = 0.065;
    tip.castShadow = true;
    grp.add(tip);

    return { group: grp, mat };
  }

  /**
   * Geometri prosedural Pita/Jalur Logam Berlingkar (TubeGeometry helix) melilit paku besi.
   */
  function createMetalRibbonHelix(colorHex) {
    const pts = [];
    const turns = 4.5;
    const segs = 56;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const ang = t * turns * Math.PI * 2;
      const r = 0.044;
      const y = 0.24 + t * 0.46;
      pts.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 64, 0.014, 8, false);
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.8,
      metalness: 0.45
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    return { mesh, mat };
  }

  function createRackLabelMesh(text) {
    const c = document.createElement("canvas");
    c.width = 192;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.roundRect(4, 4, 184, 56, 10);
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 26px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 96, 34);
    const tex = new THREE.CanvasTexture(c);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex["colorSpace"] = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;
    return new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 0.22),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
  }

  function mountRustingLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="r3d-shell"><div class="r3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui. Sila muat semula halaman (Ctrl+F5).<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found. Please reload the page (Ctrl+F5).</span></div></div>`;
      return () => {};
    }

    injectStyles();

    const state = {
      step: 1, // 1..5
      polishing: false,
      polishProg: 0,
      polished: false,
      coiled: false,
      pouring: false,
      pourProg: 0,
      poured: false,
      timelapseRunning: false,
      hoursElapsed: 0, // 0..24 jam
      timelapseDone: false,
      analysisUnlocked: false
    };

    container.innerHTML = `
      <div class="r3d-shell">
        <div class="r3d-header">
          <div>
            <div class="r3d-badges">
              <span class="r3d-pill">Eksperimen Wajib T5 Bab 1 • 3D (SP 9.6.2) <em class="bi-en-inline">Compulsory Exp F5 Ch 1 (LS 9.6.2)</em></span>
              <span id="r3StepBadge" class="r3d-step-pill">Langkah 1 / 5 <em class="bi-en-inline">Step 1 / 5</em></span>
            </div>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Kesan Logam Lain (Mg, Zn, Sn, Cu) terhadap Pengaratan Besi<span class="bi-en">Effect of Other Metals (Mg, Zn, Sn, Cu) on Rusting of Iron</span></h3>
          </div>
          <div class="r3d-cam-bar">
            <button type="button" class="r3d-cam-btn active" data-cam="rack">🧪 Pandangan Rak (P–T) <em class="bi-en-inline">Rack View</em></button>
            <button type="button" class="r3d-cam-btn" data-cam="protect">🛡️ Zum Tabung P &amp; Q <em class="bi-en-inline">Protection</em></button>
            <button type="button" class="r3d-cam-btn" data-cam="rust">🔥 Zum Tabung R &amp; S <em class="bi-en-inline">Rusting</em></button>
          </div>
        </div>

        <div class="r3d-stepper" id="r3Stepper">
          <div class="r3d-chip active" data-s="1"><span class="n">1</span><span>Gosok Paku <em class="bi-en-inline">Clean Nails</em></span></div>
          <div class="r3d-chip" data-s="2"><span class="n">2</span><span>Lilit &amp; Masuk <em class="bi-en-inline">Coil &amp; Insert</em></span></div>
          <div class="r3d-chip" data-s="3"><span class="n">3</span><span>Agar-agar <em class="bi-en-inline">Agar</em></span></div>
          <div class="r3d-chip" data-s="4"><span class="n">4</span><span>Selang 24 Jam <em class="bi-en-inline">24 Hrs</em></span></div>
          <div class="r3d-chip" data-s="5"><span class="n">5</span><span>Jadual SPM <em class="bi-en-inline">SPM Table</em></span></div>
        </div>

        <div class="r3d-grid">
          <div>
            <div class="r3d-stage" id="r3StageWrap">
              <div class="r3d-hud">
                <div class="r3d-hud-k" id="r3HudK">⏱ TEMPOH / DURATION</div>
                <div class="r3d-hud-v" id="r3HudV">0.0 / 24.0 Jam / hrs</div>
              </div>
              <div class="r3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Klik kertas pasir atau bikar agar-agar dalam ruang 3D <em class="bi-en-inline">Drag to orbit • Scroll/Pinch to zoom • Click sandpaper or agar beaker in 3D</em></div>
            </div>
            <div class="r3d-legend">
              <span><i class="r3d-dot" style="background:#1d4ed8;"></i><strong>Tompok Biru Tua:</strong> Kehadiran ion <strong>Fe²⁺</strong> (K₃[Fe(CN)₆]) → Besi berkarat <em class="bi-en-inline">Dark Blue Spots: Fe²⁺ ions → Iron rusts</em></span>
              <span><i class="r3d-dot" style="background:#ec4899;"></i><strong>Warna Merah Jambu:</strong> Kehadiran ion <strong>OH⁻</strong> (Fenolftalein) → Penurunan O₂ <em class="bi-en-inline">Pink Colour: OH⁻ ions → O₂ reduction</em></span>
            </div>
          </div>

          <div class="r3d-panel">
            <div id="r3FeedbackSlot"></div>
            <div class="r3d-card" id="r3ActionCard"></div>
            <div class="r3d-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <h4 style="margin:0;font-size:0.84rem;color:#fde68a;">RINGKASAN TABUNG UJI P – T <em class="bi-en-inline">TEST TUBES P – T SUMMARY</em></h4>
                <button type="button" id="r3ResetBtn" class="r3d-btn r3d-btn-ghost">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <table class="r3d-table">
                <thead>
                  <tr>
                    <th>Tabung<span class="bi-en">Tube</span></th>
                    <th>Pasangan<span class="bi-en">Pair</span></th>
                    <th>Biru (Fe²⁺)<span class="bi-en">Blue</span></th>
                    <th>Merah Jambu (OH⁻)<span class="bi-en">Pink</span></th>
                  </tr>
                </thead>
                <tbody id="r3MiniBody"></tbody>
              </table>
            </div>
          </div>
        </div>

        <div id="r3AnalysisSlot"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#r3StageWrap");
    const stepBadge = container.querySelector("#r3StepBadge");
    const hudK = container.querySelector("#r3HudK");
    const hudV = container.querySelector("#r3HudV");
    const feedbackSlot = container.querySelector("#r3FeedbackSlot");
    const actionCard = container.querySelector("#r3ActionCard");
    const miniBody = container.querySelector("#r3MiniBody");
    const analysisSlot = container.querySelector("#r3AnalysisSlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.028);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 470);
    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.1, 60);
    camera.position.set(...CAM_PRESETS.rack.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w0, h0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    stageWrap.insertBefore(renderer.domElement, stageWrap.firstChild);

    const envRT = APP.createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(...CAM_PRESETS.rack.target);
    controls.minDistance = 2.0;
    controls.maxDistance = 11.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4.5, 8.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-5.0, 5.0, -4.0);
    scene.add(rimLight);

    // 1. Meja Makmal
    scene.add(APP.createLabBench());

    // 2. Rak Tabung Uji Kayu 5 Lubang (A, B, C, D, E)
    const rackGroup = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x785032, roughness: 0.65, metalness: 0.05 });
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.10, 0.88), woodMat);
    rackBase.position.y = 0.05;
    rackBase.castShadow = true;
    rackBase.receiveShadow = true;
    rackGroup.add(rackBase);

    [-2.08, 2.08].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.06, 0.52), woodMat);
      post.position.set(px, 0.58, 0);
      post.castShadow = true;
      rackGroup.add(post);
    });

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.09, 0.56), woodMat);
    topRail.position.set(0, 1.12, 0);
    topRail.castShadow = true;
    rackGroup.add(topRail);

    const holeMat = new THREE.MeshBasicMaterial({ color: 0x1e130c });
    TUBES_DATA.forEach((td) => {
      const hole = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.22, 24), holeMat);
      hole.rotation.x = -Math.PI / 2;
      hole.position.set(td.x, 1.17, 0);
      rackGroup.add(hole);

      const sign = APP.createLabelSign(td.label, td.e0, {
        width: 0.76,
        height: 0.30,
        borderColor: td.border || "#38bdf8"
      });
      sign.mesh.position.set(td.x, 0.18, 0.56);
      sign.mesh.rotation.x = -0.35;
      rackGroup.add(sign.mesh);
    });
    scene.add(rackGroup);

    // 3. Lima Tabung Uji (Reuse TestTube daripada ApparatusLibrary) + Gel Agar-agar + Tompok Warna 3D + Paku + Lilitan Logam
    const tubeActors = TUBES_DATA.map((td) => {
      const tGroup = new THREE.Group();
      tGroup.position.set(td.x, 0.12, 0.0);

      // Kaca tabung uji daripada ApparatusLibrary (diterbalikkan tegak)
      const shell = APP.createInvertedTestTube();
      shell.group.rotation.z = Math.PI;
      shell.group.scale.set(1.16, 1.16, 1.16);
      shell.group.position.set(0, 1.94, 0);
      shell.group.traverse((c) => {
        if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && c.renderOrder === 3) c.visible = false;
      });
      tGroup.add(shell.group);

      // Gel agar-agar panas -> pejal (memenuhi hingga menenggelamkan paku)
      const gelMat = new THREE.MeshPhysicalMaterial({
        color: 0xfefce8, roughness: 0.22, metalness: 0.0,
        transparent: true, opacity: 0.34, ior: 1.35, depthWrite: false
      });
      const gelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.144, 0.140, 1.18, 24), gelMat);
      gelMesh.scale.y = 0.01;
      gelMesh.position.y = 0.10;
      gelMesh.visible = false;
      gelMesh.renderOrder = 3;
      tGroup.add(gelMesh);

      // Awan warna biru tua (Fe²⁺ dengan K₃[Fe(CN)₆]) di sekitar paku besi
      const blueMat = new THREE.MeshBasicMaterial({
        color: 0x1d4ed8, transparent: true, opacity: 0.0, depthWrite: false
      });
      const blueCloud = new THREE.Group();
      const bSpecs = [
        { pos: [0.02, 0.34, 0.02], r: 0.105 },
        { pos: [-0.03, 0.56, 0.01], r: 0.115 },
        { pos: [0.02, 0.80, -0.01], r: 0.108 },
        { pos: [0.0, 0.98, 0.01], r: 0.092 }
      ];
      bSpecs.forEach((sp) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(sp.r, 16, 14), blueMat);
        m.scale.set(1.0, 1.45, 1.0);
        m.position.set(...sp.pos);
        m.renderOrder = 4;
        blueCloud.add(m);
      });
      blueCloud.visible = false;
      tGroup.add(blueCloud);

      // Awan warna merah jambu (OH⁻ dengan Fenolftalein)
      const pinkMat = new THREE.MeshBasicMaterial({
        color: 0xec4899, transparent: true, opacity: 0.0, depthWrite: false
      });
      const pinkCloud = new THREE.Group();
      const pSpecs = td.blueIntensity < 0.1
        ? [
            { pos: [0.0, 0.30, 0.0], r: 0.115 },
            { pos: [0.01, 0.58, 0.01], r: 0.125 },
            { pos: [-0.01, 0.86, 0.0], r: 0.118 }
          ]
        : [
            { pos: [0.05, 0.58, 0.04], r: 0.072 },
            { pos: [-0.04, 0.44, 0.03], r: 0.068 }
          ];
      pSpecs.forEach((sp) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(sp.r, 16, 14), pinkMat);
        m.scale.set(1.0, 1.4, 1.0);
        m.position.set(...sp.pos);
        m.renderOrder = 4;
        pinkCloud.add(m);
      });
      pinkCloud.visible = false;
      tGroup.add(pinkCloud);

      scene.add(tGroup);

      // Paku Besi + Pita Logam Berlingkar (diletakkan di atas meja dahulu pada Langkah 1)
      const nailAssembly = new THREE.Group();
      const nail = createIronNailMesh();
      nailAssembly.add(nail.group);

      let coil = null;
      if (td.coilHex !== null) {
        coil = createMetalRibbonHelix(td.coilHex);
        coil.mesh.visible = false; // Dililit pada Langkah 2
        nailAssembly.add(coil.mesh);
      }

      // Kedudukan asal di atas tikar meja hadapan rak (berbaring untuk digosok kertas pasir)
      const benchPos = new THREE.Vector3(td.x, 0.08, 1.15);
      const tubePos = new THREE.Vector3(td.x, 0.24, 0.0);
      nailAssembly.position.copy(benchPos);
      nailAssembly.rotation.set(Math.PI / 2, 0, 0.05);
      scene.add(nailAssembly);

      return { td, tGroup, gelMesh, blueCloud, blueMat, pinkCloud, pinkMat, nailAssembly, nail, coil, benchPos, tubePos };
    });

    // 4. Kertas Pasir Interaktif (Langkah 1)
    const sandpaper = new THREE.Group();
    const spMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.96, metalness: 0.02 });
    const spMesh = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.035, 0.34), spMat);
    spMesh.castShadow = true;
    sandpaper.add(spMesh);
    const SP_HOME = new THREE.Vector3(-2.45, 0.04, 1.15);
    sandpaper.position.copy(SP_HOME);
    scene.add(sandpaper);

    // 5. Bikar Larutan Agar-agar Panas + Penunjuk (Reuse Beaker daripada ApparatusLibrary)
    const agarBeaker = APP.createBeaker("Agar / Agar-agar", "K₃Fe(CN)₆+Phenol.", 0xfef08a);
    const BEAKER_HOME = new THREE.Vector3(2.82, 0.0, 0.38);
    agarBeaker.group.position.copy(BEAKER_HOME);
    agarBeaker.setLiquidState(0.82, new THREE.Color(0xfef08a), 0.52);
    scene.add(agarBeaker.group);

    // 6. Papan Label 3D untuk Kertas Pasir & Bikar Agar-agar Panas
    const sandpaperSign = APP.createLabelSign("Kertas Pasir / Sandpaper", "Singkir Oksida / Remove Oxide", {
      width: 1.16,
      height: 0.34,
      borderColor: "#f59e0b"
    });
    sandpaperSign.mesh.position.set(-2.45, 0.18, 1.56);
    sandpaperSign.mesh.rotation.x = -0.45;
    scene.add(sandpaperSign.mesh);

    const agarSign = APP.createLabelSign("Agar Panas / Hot Agar", "K₃[Fe(CN)₆] + Phenolphthalein", {
      width: 1.46,
      height: 0.38,
      borderColor: "#facc15"
    });
    agarSign.mesh.position.set(2.82, 0.20, 1.08);
    agarSign.mesh.rotation.x = -0.45;
    scene.add(agarSign.mesh);

    // 7. Tangan Makmal Bersarung Tangan Biru 3D (AutoLabHand)
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.76, side: "right" });
    autoHand.register(sandpaper, {
      offset: [0.06, 0.14, 0.04],
      rot: [0.42, -0.25, 0.08],
      pose: "grip",
      scale: 0.92,
      priority: 3,
      activeFn: () => state.polishing
    });
    autoHand.register(agarBeaker.group, {
      offset: [0.34, 0.62, 0.10],
      rot: [0.12, -0.22, 0.28],
      pose: "grip",
      scale: 0.96,
      priority: 3,
      activeFn: () => state.pouring
    });
    autoHand.register(tubeActors[2].nailAssembly, {
      offset: [0.04, 0.56, 0.04],
      rot: [0.1, -0.25, 0.08],
      pose: "pinch",
      scale: 0.85,
      priority: 2
    });

    // Kamera preset animasi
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
      container.querySelectorAll(".r3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-cam") === key);
      });
    }
    container.querySelectorAll(".r3d-cam-btn").forEach((b) => {
      b.addEventListener("click", () => setCameraPreset(b.getAttribute("data-cam")));
    });

    // ======================== LOGIK & UI ========================
    function setFeedback(type, html) {
      feedbackSlot.innerHTML = html ? `<div class="r3d-alert ${type}">${html}</div>` : "";
    }

    function renderMiniTable() {
      const done = state.timelapseDone;
      miniBody.innerHTML = TUBES_DATA.map((td) => `
        <tr>
          <td><strong>${td.code}</strong></td>
          <td>${td.metal ? `Fe + ${td.metal}` : `Fe sahaja <em class="bi-en-inline">Fe only</em>`}</td>
          <td style="color:${done && td.blueIntensity > 0.2 ? "#60a5fa" : "#94a3b8"};">${done ? `${td.blueText}<span class="bi-en">${td.blueTextEn}</span>` : "—"}</td>
          <td style="color:${done && td.pinkIntensity > 0.5 ? "#f472b6" : "#94a3b8"};">${done ? `${td.pinkText}<span class="bi-en">${td.pinkTextEn}</span>` : "—"}</td>
        </tr>
      `).join("");
    }

    function renderAnalysisTable() {
      if (!state.analysisUnlocked) {
        analysisSlot.innerHTML = "";
        return;
      }
      analysisSlot.innerHTML = `
        <div class="r3d-analysis">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
            <h4 style="margin:0;color:#6ee7b7;font-size:0.96rem;">✅ Jadual Pemerhatian, Inferens &amp; Persamaan Setengah (KSSM SP 9.6.2)<span class="bi-en">Observation, Inference &amp; Half-Equations Table (KSSM LS 9.6.2)</span></h4>
            <span class="r3d-step-pill">Eksperimen Lengkap • 24 Jam <em class="bi-en-inline">Experiment Complete • 24 Hrs</em></span>
          </div>
          <table class="r3d-table">
            <thead>
              <tr>
                <th>Tabung &amp; Logam<span class="bi-en">Tube &amp; Metal</span></th>
                <th>Pemerhatian (24 Jam)<span class="bi-en">Observation (24 Hours)</span></th>
                <th>Kesan ke atas Pengaratan Besi<span class="bi-en">Effect on Rusting of Iron</span></th>
                <th>Persamaan Setengah Pengoksidaan &amp; Penurunan<span class="bi-en">Oxidation &amp; Reduction Half-Equations</span></th>
              </tr>
            </thead>
            <tbody>
              ${TUBES_DATA.map((td) => `
                <tr>
                  <td><strong>${td.code}: ${td.metal ? `Fe + ${td.metal}` : "Fe (Kawalan / Control)"}</strong><br/><span class="r3d-mono" style="color:#94a3b8;">E° ${td.e0}</span></td>
                  <td>• Biru tua (Fe²⁺): <strong>${td.blueText}</strong> <em class="bi-en-inline">${td.blueTextEn}</em><br/>• Merah jambu (OH⁻): <strong>${td.pinkText}</strong> <em class="bi-en-inline">${td.pinkTextEn}</em></td>
                  <td style="color:${td.blueIntensity === 0 ? "#6ee7b7" : td.blueIntensity > 0.7 ? "#fda4af" : "#fde68a"};"><strong>${td.effect}</strong><span class="bi-en">${td.effectEn}</span></td>
                  <td class="r3d-mono">Anod (Ox) <em class="bi-en-inline">Anode</em>: ${td.oxEq}<span class="bi-en">${td.oxEqEn}</span><br/>Katod (Red) <em class="bi-en-inline">Cathode</em>: ${td.redEq}<span class="bi-en">${td.redEqEn}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div class="r3d-alert warn" style="margin-top:10px;">
            <strong>🎯 Tip Skor A+ SPM (Pengaratan Besi T5 Bab 1) <em class="bi-en-inline">SPM A+ Tips (Rusting of Iron F5 Ch 1)</em>:</strong> (1) Apabila besi bersentuhan dengan logam <strong>lebih elektropositif / nilai E° lebih negatif</strong> (<strong>Mg, Zn</strong>), logam tersebut lebih mudah menderma elektron lalu teroksida menggantikan besi (<strong>perlindungan logam korban</strong>) → tiada ion Fe²⁺, keamatan merah jambu (OH⁻) tinggi. (2) Apabila besi bersentuhan dengan logam <strong>kurang elektropositif / nilai E° lebih positif</strong> (<strong>Sn, Cu</strong>), atom besi lebih mudah menderma elektron (<strong>Fe → Fe²⁺ + 2e⁻</strong>) → pengaratan dipercepat &amp; keamatan biru tua tinggi.
            <span class="bi-en">(1) When iron is in contact with a <strong>more electropositive metal / more negative E° value</strong> (<strong>Mg, Zn</strong>), that metal donates electrons more readily and is oxidised instead of iron (<strong>sacrificial metal protection</strong>) → no Fe²⁺ ions, high pink intensity (OH⁻). (2) When iron is in contact with a <strong>less electropositive metal / more positive E° value</strong> (<strong>Sn, Cu</strong>), iron atoms donate electrons more readily (<strong>Fe → Fe²⁺ + 2e⁻</strong>) → rusting is accelerated &amp; high dark blue intensity.</span>
          </div>
        </div>
      `;
    }

    function renderUI() {
      stepBadge.innerHTML = `Langkah ${state.step} / 5 <em class="bi-en-inline">Step ${state.step} / 5</em>`;
      hudV.textContent = `${state.hoursElapsed.toFixed(1)} / 24.0 Jam / hrs`;

      container.querySelectorAll("#r3Stepper .r3d-chip").forEach((ch) => {
        const s = Number(ch.getAttribute("data-s"));
        ch.classList.toggle("active", s === state.step);
        ch.classList.toggle("done", s < state.step || (s === 5 && state.analysisUnlocked));
      });

      spMat.emissive = new THREE.Color(state.step === 1 && !state.polished ? 0xf59e0b : 0x000000);
      spMat.emissiveIntensity = state.step === 1 && !state.polished ? 0.45 : 0;
      agarBeaker.setHighlight(state.step === 3 && !state.poured);

      renderMiniTable();
      renderAnalysisTable();

      if (state.step === 1) {
        hudK.textContent = "🛠️ PENYEDIAAN / PREP";
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#fda4af;font-weight:800;margin-bottom:4px;">LANGKAH 1 DARIPADA 5 <em class="bi-en-inline">STEP 1 OF 5</em></div>
          <h4>Bersihkan 5 Paku Besi &amp; 4 Jalur Logam (Kertas Pasir)<span class="bi-en">Clean 5 Iron Nails &amp; 4 Metal Strips (Sandpaper)</span></h4>
          <p>Gosok kelima-lima paku besi serta pita <strong>Mg</strong>, jalur <strong>Zn</strong>, jalur <strong>Sn</strong> dan jalur <strong>Cu</strong> menggunakan kertas pasir untuk menyingkirkan lapisan oksida di permukaan logam.<span class="bi-en">Rub all five iron nails as well as the <strong>Mg</strong> ribbon, <strong>Zn</strong>, <strong>Sn</strong> and <strong>Cu</strong> strips using sandpaper to remove the oxide layer on the metal surfaces.</span></p>
          <div class="r3d-prog"><div id="r3PolBar" class="r3d-prog-fill" style="width:${(state.polishProg * 100).toFixed(0)}%;"></div></div>
          <div style="margin-top:10px;">
            ${
              !state.polishing && !state.polished
                ? `<button type="button" id="r3PolishBtn" class="r3d-btn r3d-btn-primary"><span>🧽 1. Gosok Paku Besi &amp; Logam dengan Kertas Pasir <em class="bi-en-inline">Clean Iron Nails &amp; Metals with Sandpaper</em></span></button>`
                : !state.polished
                  ? `<button type="button" id="r3PolishBtnDis" class="r3d-btn r3d-btn-amber" disabled><span>✨ Menggosok lapisan oksida... <em class="bi-en-inline">Removing oxide layer...</em></span></button>`
                  : `<button type="button" id="r3GoStep2Btn" class="r3d-btn r3d-btn-primary"><span>✓ Selesai Berkilat → Langkah 2 (Lilit Logam) <em class="bi-en-inline">Shiny &amp; Clean → Step 2 (Coil Metals)</em></span></button>`
            }
          </div>
        `;
        const bp = actionCard.querySelector("#r3PolishBtn");
        if (bp) bp.addEventListener("click", startPolish);
        const bg2 = actionCard.querySelector("#r3GoStep2Btn");
        if (bg2) bg2.addEventListener("click", () => { state.step = 2; renderUI(); });
      } else if (state.step === 2) {
        hudK.textContent = "🔩 LILITAN / COILING P–T";
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#7dd3fc;font-weight:800;margin-bottom:4px;">LANGKAH 2 DARIPADA 5 <em class="bi-en-inline">STEP 2 OF 5</em></div>
          <h4>Lilit Paku Besi &amp; Masukkan ke Tabung Uji P – T<span class="bi-en">Coil Iron Nails &amp; Place into Test Tubes P – T</span></h4>
          <p>Lilit 4 paku besi dengan <strong>pita Mg (P)</strong>, <strong>jalur Zn (Q)</strong>, <strong>jalur Sn (R)</strong>, <strong>jalur Cu (S)</strong> dan masukkan paku <strong>T</strong> tanpa lilitan sebagai <em>kawalan</em> ke dalam rak tabung uji.<span class="bi-en">Coil 4 iron nails with <strong>Mg ribbon (P)</strong>, <strong>Zn strip (Q)</strong>, <strong>Sn strip (R)</strong>, <strong>Cu strip (S)</strong> and place nail <strong>T</strong> without coiling as a <em>control</em> into the test tube rack.</span></p>
          <div style="margin-top:10px;">
            ${
              !state.coiled
                ? `<button type="button" id="r3CoilBtn" class="r3d-btn r3d-btn-primary"><span>🌀 2. Lilit Logam &amp; Masukkan ke Tabung Uji P–T <em class="bi-en-inline">Coil Metals &amp; Insert into Tubes P–T</em></span></button>`
                : `<button type="button" id="r3GoStep3Btn" class="r3d-btn r3d-btn-primary"><span>✓ Semua Paku Sedia → Langkah 3 (Tuang Agar-agar) <em class="bi-en-inline">All Nails Ready → Step 3 (Pour Agar)</em></span></button>`
            }
          </div>
        `;
        const bc = actionCard.querySelector("#r3CoilBtn");
        if (bc) bc.addEventListener("click", doCoilAndInsert);
        const bg3 = actionCard.querySelector("#r3GoStep3Btn");
        if (bg3) bg3.addEventListener("click", () => { state.step = 3; renderUI(); });
      } else if (state.step === 3) {
        hudK.textContent = "🧪 AGAR-AGAR / AGAR";
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#fde68a;font-weight:800;margin-bottom:4px;">LANGKAH 3 DARIPADA 5 <em class="bi-en-inline">STEP 3 OF 5</em></div>
          <h4>Tuang Larutan Agar-agar Panas + Penunjuk<span class="bi-en">Pour Hot Agar Solution + Indicators</span></h4>
          <p>Tuangkan larutan agar-agar panas yang mengandungi <strong>K₃[Fe(CN)₆]</strong> (mengesan Fe²⁺ → biru tua) dan <strong>fenolftalein</strong> (mengesan OH⁻ → merah jambu) hingga semua paku terendam sepenuhnya.<span class="bi-en">Pour hot agar solution containing <strong>K₃[Fe(CN)₆]</strong> (detects Fe²⁺ → dark blue) and <strong>phenolphthalein</strong> (detects OH⁻ → pink) until all nails are completely immersed.</span></p>
          <div class="r3d-prog"><div id="r3PourBar" class="r3d-prog-fill" style="width:${(state.pourProg * 100).toFixed(0)}%;"></div></div>
          <div style="margin-top:10px;">
            ${
              !state.pouring && !state.poured
                ? `<button type="button" id="r3PourBtn" class="r3d-btn r3d-btn-amber"><span>🫗 3. Tuang Agar-agar Panas ke Tabung Uji P–T <em class="bi-en-inline">Pour Hot Agar into Test Tubes P–T</em></span></button>`
                : !state.poured
                  ? `<button type="button" id="r3PourBtnDis" class="r3d-btn r3d-btn-amber" disabled><span>⏳ Menuang agar-agar ke dalam 5 tabung uji... <em class="bi-en-inline">Pouring agar into 5 test tubes...</em></span></button>`
                  : `<button type="button" id="r3GoStep4Btn" class="r3d-btn r3d-btn-primary"><span>✓ Paku Terendam → Langkah 4 (Selang Masa 24 Jam) <em class="bi-en-inline">Nails Immersed → Step 4 (24-Hour Timelapse)</em></span></button>`
            }
          </div>
        `;
        const bpr = actionCard.querySelector("#r3PourBtn");
        if (bpr) bpr.addEventListener("click", startPour);
        const bg4 = actionCard.querySelector("#r3GoStep4Btn");
        if (bg4) bg4.addEventListener("click", () => { state.step = 4; renderUI(); });
      } else if (state.step === 4) {
        hudK.textContent = "⏱ SELANG MASA / TIMELAPSE";
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#6ee7b7;font-weight:800;margin-bottom:4px;">LANGKAH 4 DARIPADA 5 <em class="bi-en-inline">STEP 4 OF 5</em></div>
          <h4>Biarkan Selama 1 Hari (24 Jam) &amp; Perhati Warna<span class="bi-en">Leave for 1 Day (24 Hours) &amp; Observe Colour</span></h4>
          <p>Klik <strong>Langkau Masa (24 Jam)</strong> untuk memerhatikan tompokan biru tua (Fe²⁺) dan merah jambu (OH⁻) yang terbentuk dalam gel agar-agar pejal di sekeliling setiap paku.<span class="bi-en">Click <strong>Skip Time (24 Hours)</strong> to observe the dark blue spots (Fe²⁺) and pink colouration (OH⁻) formed in the solid agar gel around each nail.</span></p>
          <div class="r3d-prog"><div id="r3TimeBar" class="r3d-prog-fill" style="width:${((state.hoursElapsed / 24) * 100).toFixed(0)}%;"></div></div>
          <div style="margin-top:10px;">
            ${
              !state.timelapseRunning && !state.timelapseDone
                ? `<button type="button" id="r3Skip24Btn" class="r3d-btn r3d-btn-blue"><span>⏩ 4. Langkau Masa (24 Jam / 1 Hari) <em class="bi-en-inline">Skip Time (24 Hours / 1 Day)</em></span></button>`
                : !state.timelapseDone
                  ? `<button type="button" id="r3Skip24BtnDis" class="r3d-btn r3d-btn-blue" disabled><span>⏳ Selang masa sedang berjalan... <em class="bi-en-inline">Timelapse running...</em></span></button>`
                  : `<button type="button" id="r3UnlockStep5Btn" class="r3d-btn r3d-btn-primary"><span>📊 5. Buka Jadual Pemerhatian, Inferens &amp; Persamaan Setengah <em class="bi-en-inline">Open Observation &amp; Half-Equations Table</em></span></button>`
            }
          </div>
        `;
        const bsk = actionCard.querySelector("#r3Skip24Btn");
        if (bsk) bsk.addEventListener("click", startTimelapse);
        const bu5 = actionCard.querySelector("#r3UnlockStep5Btn");
        if (bu5) bu5.addEventListener("click", unlockAnalysis);
      } else {
        hudK.textContent = "✅ LENGKAP / COMPLETE";
        actionCard.innerHTML = `
          <div style="font-size:0.7rem;color:#6ee7b7;font-weight:800;margin-bottom:4px;">LANGKAH 5 DARIPADA 5 <em class="bi-en-inline">STEP 5 OF 5</em></div>
          <h4>Analisis Lengkap Pengaratan Besi (SP 9.6.2)<span class="bi-en">Complete Analysis of Rusting of Iron (LS 9.6.2)</span></h4>
          <p>Gunakan butang zum kamera di atas untuk membandingkan <strong>Tabung P &amp; Q (Perlindungan — merah jambu pekat, tiada biru)</strong> dengan <strong>Tabung R &amp; S (Pengaratan dipercepat — biru tua pekat)</strong>.<span class="bi-en">Use the camera zoom buttons above to compare <strong>Tubes P &amp; Q (Protection — deep pink, no blue)</strong> with <strong>Tubes R &amp; S (Accelerated rusting — deep dark blue)</strong>.</span></p>
          <div class="r3d-alert success" style="margin-top:9px;">
            ✅ Jadual Pemerhatian, Inferens &amp; Persamaan Setengah telah dibuka di bawah!<span class="bi-en">Observation, Inference &amp; Half-Equations Table has been unlocked below!</span>
          </div>
        `;
      }
    }

    function startPolish() {
      if (state.step !== 1 || state.polishing || state.polished) return;
      state.polishing = true;
      autoHand.pulse(sandpaper, 1.5);
      setCameraPreset("rack");
      setFeedback("info", "🧽 Menggosok 5 paku besi &amp; 4 jalur logam (Mg, Zn, Sn, Cu) dengan kertas pasir...<span class=\"bi-en\">Polishing 5 iron nails &amp; 4 metal strips (Mg, Zn, Sn, Cu) with sandpaper...</span>");
      renderUI();
    }

    function doCoilAndInsert() {
      if (state.step !== 2 || state.coiled) return;
      state.coiled = true;
      tubeActors.forEach((a) => {
        if (a.coil) a.coil.mesh.visible = true;
      });
      autoHand.pulse(tubeActors[2].nailAssembly, 1.3);
      setCameraPreset("rack");
      setFeedback("success", "🌀 Paku besi telah dililit kemas dengan Mg (P), Zn (Q), Sn (R), Cu (S) &amp; Kawalan (T) lalu dimasukkan ke dalam rak tabung uji!<span class=\"bi-en\">Iron nails have been tightly coiled with Mg (P), Zn (Q), Sn (R), Cu (S) &amp; Control (T) and placed into the test tube rack!</span>");
      renderUI();
    }

    function startPour() {
      if (state.step !== 3 || state.pouring || state.poured) return;
      state.pouring = true;
      autoHand.pulse(agarBeaker.group, 1.8);
      setCameraPreset("rack");
      setFeedback("info", "🫗 Menuangkan larutan agar-agar panas berpenunjuk K₃[Fe(CN)₆] &amp; fenolftalein ke dalam tabung uji P–T...<span class=\"bi-en\">Pouring hot agar solution with K₃[Fe(CN)₆] &amp; phenolphthalein indicators into test tubes P–T...</span>");
      renderUI();
    }

    function startTimelapse() {
      if (state.step !== 4 || state.timelapseRunning || state.timelapseDone) return;
      state.timelapseRunning = true;
      setCameraPreset("rack");
      setFeedback("warn", "⏩ Selang masa <strong>24 jam</strong> sedang berjalan — perhatikan perbezaan warna biru tua dan merah jambu pada Tabung P–T!<span class=\"bi-en\"><strong>24-hour</strong> timelapse is running — observe the difference in dark blue and pink colouration in Tubes P–T!</span>");
      renderUI();
    }

    function unlockAnalysis() {
      state.step = 5;
      state.analysisUnlocked = true;
      setFeedback("success", "✅ <strong>Mg &amp; Zn mencegah pengaratan</strong> (merah jambu pekat, tiada biru); <strong>Sn &amp; Cu mempercepat pengaratan</strong> (biru tua pekat ion Fe²⁺)!<span class=\"bi-en\"><strong>Mg &amp; Zn prevent rusting</strong> (deep pink, no blue); <strong>Sn &amp; Cu accelerate rusting</strong> (deep dark blue Fe²⁺ ions)!</span>");
      renderUI();
    }

    function resetLab() {
      state.step = 1;
      state.polishing = false;
      state.polishProg = 0;
      state.polished = false;
      state.coiled = false;
      state.pouring = false;
      state.pourProg = 0;
      state.poured = false;
      state.timelapseRunning = false;
      state.hoursElapsed = 0;
      state.timelapseDone = false;
      state.analysisUnlocked = false;
      sandpaper.position.copy(SP_HOME);
      agarBeaker.group.position.copy(BEAKER_HOME);
      agarBeaker.group.rotation.z = 0;
      agarBeaker.setLiquidState(0.82, new THREE.Color(0xfef08a), 0.52);

      tubeActors.forEach((a) => {
        a.nail.mat.color.setHex(0x475569);
        a.nail.mat.roughness = 0.86;
        a.nail.mat.metalness = 0.42;
        if (a.coil) {
          a.coil.mesh.visible = false;
          a.coil.mat.roughness = 0.8;
          a.coil.mat.metalness = 0.45;
        }
        a.nailAssembly.position.copy(a.benchPos);
        a.nailAssembly.rotation.set(Math.PI / 2, 0, 0.05);
        a.gelMesh.visible = false;
        a.gelMesh.scale.y = 0.01;
        a.blueCloud.visible = false;
        a.blueMat.opacity = 0;
        a.pinkCloud.visible = false;
        a.pinkMat.opacity = 0;
      });
      setCameraPreset("rack");
      setFeedback("info", "🛠️ Mulakan <strong>Langkah 1</strong>: Klik butang hijau atau kertas pasir di meja untuk menggosok 5 paku besi &amp; 4 jalur logam.<span class=\"bi-en\">Start <strong>Step 1</strong>: Click the green button or sandpaper on the bench to polish the 5 iron nails &amp; 4 metal strips.</span>");
      renderUI();
    }

    container.querySelector("#r3ResetBtn").addEventListener("click", resetLab);

    // Raycasting 3D untuk klik kertas pasir / bikar agar-agar
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pDown = null;
    function onPtrDown(e) { pDown = { x: e.clientX, y: e.clientY }; }
    function onPtrUp(e) {
      if (!pDown) return;
      const dist = Math.hypot(e.clientX - pDown.x, e.clientY - pDown.y);
      pDown = null;
      if (dist > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const spHits = raycaster.intersectObject(sandpaper, true);
      if (spHits.length && state.step === 1 && !state.polishing && !state.polished) {
        startPolish();
        return;
      }
      const bkHits = raycaster.intersectObject(agarBeaker.hitObject, true);
      if (bkHits.length && state.step === 3 && !state.pouring && !state.poured) {
        startPour();
      }
    }
    renderer.domElement.addEventListener("pointerdown", onPtrDown);
    renderer.domElement.addEventListener("pointerup", onPtrUp);

    // ======================== GELUNG ANIMASI UTAMA ========================
    let rafId = 0;
    let disposed = false;
    let lastTs = performance.now();
    const DULL_IRON = new THREE.Color(0x475569);
    const SHINY_IRON = new THREE.Color(0xdbe4ef);

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.25, (now - lastTs) / 1000);
      lastTs = now;

      if (camLerp) {
        camLerp.t = Math.min(1, camLerp.t + dt * 2.5);
        const k = 1 - Math.pow(1 - camLerp.t, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, k);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, k);
        if (camLerp.t >= 1) camLerp = null;
      }

      // Langkah 1: Animasi gosok kertas pasir merentasi 5 paku besi
      if (state.polishing && !state.polished) {
        state.polishProg = Math.min(1, state.polishProg + dt * 0.72);
        const sweepX = -1.75 + state.polishProg * 3.50;
        sandpaper.position.set(sweepX, 0.16, 1.15 + Math.sin(state.polishProg * 38) * 0.16);
        const bar = actionCard.querySelector("#r3PolBar");
        if (bar) bar.style.width = `${(state.polishProg * 100).toFixed(0)}%`;

        tubeActors.forEach((a, idx) => {
          const localP = Math.max(0, Math.min(1, state.polishProg * 5 - idx));
          a.nail.mat.color.copy(DULL_IRON).lerp(SHINY_IRON, localP);
          a.nail.mat.roughness = 0.86 - localP * 0.64;
          a.nail.mat.metalness = 0.42 + localP * 0.48;
          if (a.coil) {
            a.coil.mat.roughness = 0.8 - localP * 0.56;
            a.coil.mat.metalness = 0.45 + localP * 0.42;
          }
        });

        if (state.polishProg >= 1) {
          state.polishing = false;
          state.polished = true;
          sandpaper.position.copy(SP_HOME);
          setFeedback("success", "✨ Semua 5 paku besi &amp; 4 jalur logam kini berkilat tanpa lapisan oksida! Teruskan ke <strong>Langkah 2</strong>.<span class=\"bi-en\">All 5 iron nails &amp; 4 metal strips are now shiny without oxide layers! Proceed to <strong>Step 2</strong>.</span>");
          renderUI();
        }
      }

      // Langkah 2: Paku & lilitan meluncur masuk menegak ke Tabung Uji A–E
      if (state.coiled) {
        tubeActors.forEach((a) => {
          a.nailAssembly.position.lerp(a.tubePos, Math.min(1, dt * 6));
          a.nailAssembly.rotation.x += (0.0 - a.nailAssembly.rotation.x) * Math.min(1, dt * 6);
          a.nailAssembly.rotation.z += (0.08 - a.nailAssembly.rotation.z) * Math.min(1, dt * 6);
        });
      }

      // Langkah 3: Bikar agar-agar menuang larutan panas ke semua 5 tabung uji
      if (state.pouring && !state.poured) {
        state.pourProg = Math.min(1, state.pourProg + dt * 0.55);
        const idxFloat = state.pourProg * 5;
        const activeIdx = Math.min(4, Math.floor(idxFloat));
        const tx = TUBES_DATA[activeIdx].x;
        agarBeaker.group.position.lerp(new THREE.Vector3(tx + 0.56, 2.38, 0.08), Math.min(1, dt * 7));
        agarBeaker.group.rotation.z += (0.58 - agarBeaker.group.rotation.z) * Math.min(1, dt * 7);
        agarBeaker.setLiquidState(0.82 - state.pourProg * 0.62, new THREE.Color(0xfef08a), 0.52);

        tubeActors.forEach((a, i) => {
          const fill = Math.max(0, Math.min(1, idxFloat - i));
          a.gelMesh.visible = fill > 0.02;
          a.gelMesh.scale.y = Math.max(0.02, fill);
          a.gelMesh.position.y = 0.12 + (1.18 * Math.max(0.02, fill)) / 2;
        });

        const bar = actionCard.querySelector("#r3PourBar");
        if (bar) bar.style.width = `${(state.pourProg * 100).toFixed(0)}%`;

        if (state.pourProg >= 1) {
          state.pouring = false;
          state.poured = true;
          setFeedback("success", "🧪 Semua paku dalam Tabung P–T telah terendam sepenuhnya dalam larutan agar-agar berpenunjuk! Teruskan ke <strong>Langkah 4</strong>.<span class=\"bi-en\">All nails in Tubes P–T are completely immersed in the agar indicator solution! Proceed to <strong>Step 4</strong>.</span>");
          renderUI();
        }
      } else if (state.poured) {
        agarBeaker.group.position.lerp(BEAKER_HOME, Math.min(1, dt * 5));
        agarBeaker.group.rotation.z += (0.0 - agarBeaker.group.rotation.z) * Math.min(1, dt * 5);
      }

      // Langkah 4: Selang Masa 24 Jam — tompok biru tua (Fe²⁺) & merah jambu (OH⁻) mengembang
      if (state.timelapseRunning && !state.timelapseDone) {
        state.hoursElapsed = Math.min(24, state.hoursElapsed + dt * 13.5);
        const frac = state.hoursElapsed / 24;
        hudV.textContent = `${state.hoursElapsed.toFixed(1)} / 24.0 Jam / hrs`;
        const bar = actionCard.querySelector("#r3TimeBar");
        if (bar) bar.style.width = `${(frac * 100).toFixed(0)}%`;

        tubeActors.forEach((a) => {
          const bOp = a.td.blueIntensity * frac * 0.86;
          a.blueCloud.visible = bOp > 0.02;
          a.blueMat.opacity = bOp;
          a.blueCloud.scale.setScalar(0.65 + frac * 0.35);

          const pOp = a.td.pinkIntensity * frac * 0.80;
          a.pinkCloud.visible = pOp > 0.02;
          a.pinkMat.opacity = pOp;
          a.pinkCloud.scale.setScalar(0.65 + frac * 0.35);
        });

        if (state.hoursElapsed >= 24) {
          state.timelapseRunning = false;
          state.timelapseDone = true;
          setFeedback("success", "⏱️ <strong>24 Jam berlalu!</strong> Perhatikan <strong>P &amp; Q merah jambu pekat (tiada biru)</strong> manakala <strong>R &amp; S biru tua pekat</strong>. Klik Langkah 5 untuk Jadual Analisis SPM.<span class=\"bi-en\"><strong>24 Hours elapsed!</strong> Observe <strong>P &amp; Q deep pink (no blue)</strong> while <strong>R &amp; S deep dark blue</strong>. Click Step 5 for the SPM Analysis Table.</span>");
          renderUI();
        }
      }

      autoHand.update(dt);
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

    setFeedback("info", "🛠️ Mulakan <strong>Langkah 1</strong>: Klik butang hijau atau kertas pasir di meja untuk menggosok 5 paku besi &amp; 4 jalur logam.<span class=\"bi-en\">Start <strong>Step 1</strong>: Click the green button or sandpaper on the bench to polish the 5 iron nails &amp; 4 metal strips.</span>");
    renderUI();
    rafId = requestAnimationFrame(animate);

    return function dispose() {
      if (disposed) return;
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeObs) resizeObs.disconnect();
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("pointerdown", onPtrDown);
      renderer.domElement.removeEventListener("pointerup", onPtrUp);
      controls.dispose();
      APP.disposeObject3D(scene);
      if (envRT && typeof envRT.dispose === "function") envRT.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }

  global.KIMIA_RUSTING_3D = { mountRustingLab3D };
})(window);
