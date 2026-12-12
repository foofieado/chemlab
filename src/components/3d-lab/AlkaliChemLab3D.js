/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 6 (SP 6.4.2 • Aktiviti 6.5)
   Sifat Kimia Alkali (3 Tindak Balas Utama KSSM):
     1. Alkali + Asid (NaOH + Asid Benzoik → Natrium Benzoat larut + H₂O)
     2. Alkali + Garam Ammonium (NaOH + NH₄Cl + Panas → Gas NH₃ • litmus merah → biru)
     3. Alkali + Ion Logam (NaOH + CuSO₄ → mendakan biru Cu(OH)₂; + FeSO₄ → mendakan hijau Fe(OH)₂)
   Naik taraf 3D Bahagian 2 (Alkali) bagi `acid_alkali_chem`.
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     InvertedTestTube (dalam Rak), DropperBottle, DropletMesh,
     BunsenBurner, RetortStand, EvaporatingDish, LabBench, StudioEnvironment.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const REACTIONS = {
    acid: {
      id: "acid",
      code: "Tindak Balas 1",
      codeEn: "Reaction 1",
      title: "Alkali + Asid (20.0 cm³ NaOH 1.0 mol dm⁻³ + Asid Benzoik)",
      titleEn: "Alkali + Acid (20.0 cm³ 1.0 mol dm⁻³ NaOH + Benzoic Acid)",
      generalEq: "Alkali + Asid → Garam + Air",
      generalEqEn: "Alkali + Acid → Salt + Water",
      chemEq: "NaOH(ak) + C₆H₅COOH(p) → C₆H₅COONa(ak) + H₂O(ce)",
      ionicEq: "C₆H₅COOH(p) + OH⁻(ak) → C₆H₅COO⁻(ak) + H₂O(ce)",
      obs: "Pepejal putih asid benzoik yang tidak larut dalam air melarut sepenuhnya apabila digoncang dengan 20.0 cm³ larutan NaOH 1.0 mol dm⁻³ membentuk larutan tidak berwarna natrium benzoat. (Aktiviti A: Turas lebihan asid benzoik, sejatkan hingga tepu dan sejukkan untuk menghablurkan hablur putih natrium benzoat.)",
      obsEn: "White solid benzoic acid, which is insoluble in water, dissolves completely when shaken with 20.0 cm³ of 1.0 mol dm⁻³ NaOH solution to form a colourless sodium benzoate solution. (Activity A: Filter excess benzoic acid, evaporate until saturated and cool to crystallise white sodium benzoate crystals.)",
      testSummary: "Peneutralan menghasilkan larutan natrium benzoat tidak berwarna & air (boleh disejatkan & dihablurkan).",
      testSummaryEn: "Neutralisation produces colourless sodium benzoate solution & water (can be evaporated & crystallised)."
    },
    ammonium: {
      id: "ammonium",
      code: "Tindak Balas 2",
      codeEn: "Reaction 2",
      title: "Alkali + Garam Ammonium (5.0 cm³ NaOH 1.0 mol dm⁻³ + NH₄Cl)",
      titleEn: "Alkali + Ammonium Salt (5.0 cm³ 1.0 mol dm⁻³ NaOH + NH₄Cl)",
      generalEq: "Alkali + Garam Ammonium —(Δ)→ Garam + Air + Gas Ammonia",
      generalEqEn: "Alkali + Ammonium Salt —(Δ)→ Salt + Water + Ammonia Gas",
      chemEq: "NaOH(ak) + NH₄Cl(p) → NaCl(ak) + H₂O(ce) + NH₃(g)",
      ionicEq: "NH₄⁺(ak) + OH⁻(ak) → NH₃(g) + H₂O(ce)",
      obs: "Apabila 5.0 cm³ NaOH 1.0 mol dm⁻³ dan NH₄Cl dipanaskan perlahan, gas tidak berwarna berbau sengit (ammonia, NH₃) dibebaskan dan menukarkan kertas litmus merah lembap di mulut tabung uji menjadi BIRU.",
      obsEn: "When 5.0 cm³ of 1.0 mol dm⁻³ NaOH and NH₄Cl are gently heated, a colourless gas with a pungent smell (ammonia, NH₃) is released and turns moist red litmus paper at the mouth of the test tube BLUE.",
      testSummary: "Kertas litmus merah lembap → BIRU (mengesahkan gas ammonia, NH₃).",
      testSummaryEn: "Moist red litmus paper → BLUE (confirms ammonia gas, NH₃)."
    },
    metalIon: {
      id: "metalIon",
      code: "Tindak Balas 3",
      codeEn: "Reaction 3",
      title: "Alkali + Ion Logam (5.0 cm³ NaOH 1.0 mol dm⁻³ + CuSO₄ & FeSO₄)",
      titleEn: "Alkali + Metal Ion (5.0 cm³ 1.0 mol dm⁻³ NaOH + CuSO₄ & FeSO₄)",
      generalEq: "Alkali + Ion Logam → Hidroksida Logam Tak Terlarutkan (Mendakan) + Kation Alkali",
      generalEqEn: "Alkali + Metal Ion → Insoluble Metal Hydroxide (Precipitate) + Alkali Cation",
      chemEq: "2NaOH + CuSO₄ → Cu(OH)₂(p) + Na₂SO₄  |  2NaOH + FeSO₄ → Fe(OH)₂(p) + Na₂SO₄",
      ionicEq: "Cu²⁺(ak) + 2OH⁻(ak) → Cu(OH)₂(p) [biru/blue]  |  Fe²⁺(ak) + 2OH⁻(ak) → Fe(OH)₂(p) [hijau/green]",
      obs: "Penambahan 5.0 cm³ larutan NaOH 1.0 mol dm⁻³ titis demi titis membentuk mendakan biru Cu(OH)₂ dalam larutan CuSO₄ dan mendakan hijau Fe(OH)₂ dalam larutan FeSO₄.",
      obsEn: "Adding 5.0 cm³ of 1.0 mol dm⁻³ NaOH solution dropwise forms a blue precipitate of Cu(OH)₂ in CuSO₄ solution and a green precipitate of Fe(OH)₂ in FeSO₄ solution.",
      testSummary: "Mendakan biru Cu(OH)₂ (Cu²⁺) & mendakan hijau Fe(OH)₂ (Fe²⁺).",
      testSummaryEn: "Blue precipitate Cu(OH)₂ (Cu²⁺) & green precipitate Fe(OH)₂ (Fe²⁺)."
    }
  };

  const CAM_PRESETS = {
    overview: { pos: [0.1, 2.35, 6.10], target: [0.0, 1.20, 0.0] },
    overviewAmm: { pos: [0.15, 3.05, 6.85], target: [0.0, 2.10, 0.0] },
    focusAcid: { pos: [-0.15, 1.55, 3.35], target: [-0.10, 0.95, 0.0] },
    focusAmm: { pos: [0.42, 3.92, 3.45], target: [0.10, 3.42, 0.05] },
    focusMetal: { pos: [0.15, 1.28, 3.15], target: [0.15, 0.78, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("alk3d-styles")) return;
    const s = document.createElement("style");
    s.id = "alk3d-styles";
    s.textContent = `
      .alk3-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .alk3-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .alk3-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(56,189,248,0.18); border: 1px solid rgba(56,189,248,0.52); color: #bae6fd; }
      .alk3-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .alk3-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .alk3-cam-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .alk3-modes { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 7px; margin-bottom: 12px; }
      @media (max-width:760px){ .alk3-modes { grid-template-columns: 1fr; } }
      .alk3-mode-btn { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 9px 10px; font-size: 0.77rem; font-weight: 800; cursor: pointer; text-align: left; display: flex; flex-direction: column; gap: 2px; }
      .alk3-mode-btn.active { background: linear-gradient(135deg,#1d4ed8,#7c3aed); border-color: #c4b5fd; color: #fff; }
      .alk3-mode-btn.done { border-color: rgba(52,211,153,0.68); }
      .alk3-mode-sub { font-size: 0.66rem; font-weight: 600; opacity: 0.88; }
      .alk3-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .alk3-grid { grid-template-columns: 1fr; } }
      .alk3-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .alk3-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .alk3-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 225px; }
      .alk3-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(167,139,250,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .alk3-aroma { position: absolute; top: 56px; left: 50%; transform: translateX(-50%); z-index: 6; background: linear-gradient(135deg,#2563eb,#0ea5e9); color: #fff; font-weight: 800; font-size: 0.86rem; padding: 6px 14px; border-radius: 999px; box-shadow: 0 8px 24px rgba(37,99,235,0.45); pointer-events: none; opacity: 0; transition: opacity 0.25s ease; }
      .alk3-aroma.show { opacity: 1; }
      .alk3-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .alk3-panel { display: flex; flex-direction: column; gap: 10px; }
      .alk3-card { background: rgba(15,23,42,0.86); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .alk3-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .alk3-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .alk3-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .alk3-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .alk3-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .alk3-btn-flame { background: linear-gradient(135deg,#ea580c,#f97316); color: #fff; }
      .alk3-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .alk3-btn-purple { background: linear-gradient(135deg,#7c3aed,#9333ea); color: #fff; }
      .alk3-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .alk3-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .alk3-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .alk3-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .alk3-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .alk3-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .alk3-eq-box { margin-top: 8px; background: rgba(2,6,23,0.72); border: 1px solid rgba(56,189,248,0.28); border-radius: 9px; padding: 8px 10px; font-size: 0.74rem; line-height: 1.55; }
      .alk3-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.45); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .alk3-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; min-width: 640px; }
      .alk3-table th, .alk3-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: left; vertical-align: top; }
      .alk3-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
    `;
    document.head.appendChild(s);
  }

  function createRack2Slot(leftLbl, leftSub, rightLbl, rightSub) {
    const g = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72 });
    const trim = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 0.80), wood);
    base.position.y = 0.07;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);
    [0.28, -0.28].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.10, 0.14), wood);
      rail.position.set(0, 1.08, rz);
      g.add(rail);
    });
    [-1.08, 0.0, 1.08].forEach((px, idx) => {
      const isOuter = idx !== 1;
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(isOuter ? 0.14 : 0.08, isOuter ? 1.12 : 0.10, isOuter ? 0.70 : 0.56),
        isOuter ? trim : wood
      );
      post.position.set(px, isOuter ? 0.58 : 1.08, 0);
      g.add(post);
    });
    if (leftLbl) {
      const s1 = APP.createLabelSign(leftLbl, leftSub || " ", { width: 1.02, height: 0.34, borderColor: "#38bdf8" });
      s1.mesh.position.set(-0.56, 0.32, 0.425);
      g.add(s1.mesh);
    }
    if (rightLbl) {
      const s2 = APP.createLabelSign(rightLbl, rightSub || " ", { width: 1.02, height: 0.34, borderColor: "#34d399" });
      s2.mesh.position.set(0.56, 0.32, 0.425);
      g.add(s2.mesh);
    }
    return { group: g, slotX: [-0.55, 0.55] };
  }

  function createTubeWithPrecipitate(tagName, scaleVal, initLiqHex, initOpacity, pptHex) {
    const pivot = new THREE.Group();
    const shell = APP.createInvertedTestTube(tagName);
    shell.group.rotation.z = Math.PI;
    shell.group.scale.setScalar(scaleVal);
    shell.group.position.set(0, 1.65 * scaleVal, 0);
    shell.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    pivot.add(shell.group);

    const r = 0.132 * scaleVal;
    const h = 0.74 * scaleVal;
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: initLiqHex,
      roughness: 0.12,
      transparent: true,
      opacity: initOpacity,
      depthWrite: false
    });
    const liqBody = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.98, h, 24), liqMat);
    liqBody.position.y = r + h / 2;
    liqBody.renderOrder = 3;
    pivot.add(liqBody);

    const liqDome = new THREE.Mesh(
      new THREE.SphereGeometry(r * 0.98, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      liqMat
    );
    liqDome.position.y = r;
    liqDome.renderOrder = 3;
    pivot.add(liqDome);

    // Mendakan / pepejal di dasar tabung uji
    const pptMat = new THREE.MeshStandardMaterial({ color: pptHex, roughness: 0.88 });
    const pptGroup = new THREE.Group();
    const pptBase = new THREE.Mesh(
      new THREE.SphereGeometry(r * 0.95, 18, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
      pptMat
    );
    pptBase.position.y = r;
    pptGroup.add(pptBase);
    const pptTop = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r * 0.95, 0.28 * scaleVal, 20), pptMat);
    pptTop.position.y = r + 0.13 * scaleVal;
    pptGroup.add(pptTop);
    pptGroup.visible = false;
    pptGroup.renderOrder = 4;
    pivot.add(pptGroup);

    function setPptFraction(frac) {
      const f = Math.max(0, Math.min(1, frac));
      pptGroup.visible = f > 0.03;
      pptGroup.scale.set(0.85 + f * 0.15, 0.25 + f * 0.85, 0.85 + f * 0.15);
    }

    function setWaterLevel(frac) {
      const f = Math.max(0, Math.min(1, frac));
      const vis = f > 0.02;
      liqBody.visible = vis;
      liqDome.visible = vis;
      if (vis) {
        const lh = Math.max(0.05, h * f);
        liqBody.scale.set(1, lh / h, 1);
        liqBody.position.y = r + lh / 2;
      }
    }

    return { pivot, liqMat, pptGroup, setPptFraction, setWaterLevel };
  }

  function mountAlkaliChemLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="alk3-shell"><div class="alk3-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mode: "acid", // 'acid' | 'ammonium' | 'metalIon'
      // R1 (acid): step 0=init(serbuk putih asid benzoik), 1=naohAdded, 2=shaken(larut jernih!)
      // R2 (ammonium): step 0=init, 1=heated(gas NH3 naik), 2=litmusBlue(selesai!)
      // R3 (metalIon): step 0=init, 1=cuPptDone(mendakan biru Cu(OH)2), 2=fePptDone(mendakan hijau Fe(OH)2)
      step: 0,
      animT: 0,
      animActive: false,
      completed: { acid: false, ammonium: false, metalIon: false },
      feedback: {
        kind: "info",
        title: `Tindak Balas 1 (Alkali + Asid): NaOH 1.0 mol dm⁻³ + Asid Benzoik<span class="bi-en">Reaction 1 (Alkali + Acid): 1.0 mol dm⁻³ NaOH + Benzoic Acid</span>`,
        text: `Pepejal putih asid benzoik tidak larut dalam air. Tambah larutan NaOH 1.0 mol dm⁻³ kemudian goncang untuk memerhatikan peneutralan (larutan natrium benzoat juga boleh dipanaskan & dihablurkan).<span class="bi-en">White solid benzoic acid is insoluble in water. Add 1.0 mol dm⁻³ NaOH solution then shake to observe neutralisation (sodium benzoate solution can also be evaporated & crystallised).</span>`
      }
    };

    container.innerHTML = `
      <div class="alk3-shell">
        <div class="alk3-head">
          <div>
            <span class="alk3-pill">Aktiviti Wajib 6.5 • T4 Bab 6 • Simulasi 3D (SP 6.4.2) <em class="bi-en-inline">Compulsory Activity 6.5 • F4 Ch. 6</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Sifat Kimia Alkali (3 Tindak Balas Utama KSSM)<span class="bi-en">Chemical Properties of Alkalis (3 Core KSSM Reactions)</span></h3>
          </div>
          <div class="alk3-cam-bar">
            <button type="button" class="alk3-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="alk3-cam-btn" data-cam="focus">🧪 Zum Tindak Balas <em class="bi-en-inline">Zoom Reaction</em></button>
          </div>
        </div>

        <div class="alk3-modes" id="alk3ModeBar"></div>

        <div class="alk3-grid">
          <div class="alk3-stage" id="alk3StageWrap">
            <div class="alk3-badge-left" id="alk3LeftBadge"></div>
            <div class="alk3-aroma" id="alk3AromaBadge">💨 Gas Ammonia (NH₃) Berbau Sengit — Litmus Merah → BIRU! <em class="bi-en-inline">Pungent NH₃ Gas — Red Litmus → BLUE!</em></div>
            <div class="alk3-hud">
              <div style="font-size:0.62rem;color:#7dd3fc;font-weight:800;" id="alk3HudK">TINDAK BALAS ALKALI / ALKALI REACTION</div>
              <div id="alk3HudV" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:800;color:#f8fafc;">NaOH + Asid Benzoik / Benzoic Acid</div>
            </div>
            <div class="alk3-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Lengkapkan ketiga-tiga tindak balas alkali (Asid, Garam Ammonium &amp; Ion Logam) <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Complete all three alkali reactions (Acid, Ammonium Salt &amp; Metal Ion)</em></div>
          </div>

          <div class="alk3-panel">
            <div id="alk3FeedbackSlot"></div>
            <div class="alk3-card" id="alk3ActionCard"></div>
            <div class="alk3-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula tindak balas semasa <em class="bi-en-inline">Reset current reaction</em></span>
              <button type="button" id="alk3ResetBtn" class="alk3-btn alk3-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
            </div>
          </div>
        </div>

        <div id="alk3SummarySlot"></div>
      </div>
    `;

    const modeBar = container.querySelector("#alk3ModeBar");
    const stageWrap = container.querySelector("#alk3StageWrap");
    const leftBadge = container.querySelector("#alk3LeftBadge");
    const aromaBadge = container.querySelector("#alk3AromaBadge");
    const hudK = container.querySelector("#alk3HudK");
    const hudV = container.querySelector("#alk3HudV");
    const feedbackSlot = container.querySelector("#alk3FeedbackSlot");
    const actionCard = container.querySelector("#alk3ActionCard");
    const summarySlot = container.querySelector("#alk3SummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.021);

    const w0 = Math.max(300, stageWrap.clientWidth || 560);
    const h0 = Math.max(320, stageWrap.clientHeight || 465);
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
    controls.minDistance = 2.0;
    controls.maxDistance = 12.5;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.4, 8.8, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== GROUP 1: ALKALI + ASID (NaOH + ASID BENZOIK) ========================
    const groupR1 = new THREE.Group();
    const rack1 = createRack2Slot("Asid Benzoik / Benzoic", "C₆H₅COOH(p/s)", "Kawalan / Control", "Air Suling / Water");
    rack1.group.position.set(-0.10, 0.0, 0.0);
    groupR1.add(rack1.group);

    const tubeBenz = createTubeWithPrecipitate("AsidBenzoik", 1.24, 0xe0f2fe, 0.44, 0xf8fafc);
    const benzHome = new THREE.Vector3(-0.10 + rack1.slotX[0], 0.14, 0.0);
    tubeBenz.pivot.position.copy(benzHome);
    tubeBenz.setWaterLevel(0.25);
    tubeBenz.setPptFraction(1.0);
    groupR1.add(tubeBenz.pivot);

    // Tabung kawalan (asid benzoik dalam air suling — kekal tak larut!)
    const tubeCtrl = createTubeWithPrecipitate("KawalanAir", 1.24, 0xe0f2fe, 0.44, 0xf8fafc);
    tubeCtrl.pivot.position.set(-0.10 + rack1.slotX[1], 0.14, 0.0);
    tubeCtrl.setWaterLevel(0.75);
    tubeCtrl.setPptFraction(1.0);
    groupR1.add(tubeCtrl.pivot);

    const dropper1 = APP.createDropperBottle("NaOH(ak)", "1.0 M", 0x3b82f6);
    dropper1.group.position.set(-2.15, 0.0, 0.22);
    groupR1.add(dropper1.group);

    const lblDropper1 = APP.createLabelSign("NaOH 1.0 M", "20.0 cm³ Alkali", { width: 1.18, height: 0.36, borderColor: "#38bdf8" });
    lblDropper1.mesh.position.set(-2.15, 0.20, 0.86);
    lblDropper1.mesh.rotation.x = -0.22;
    groupR1.add(lblDropper1.mesh);

    const droplet1 = APP.createDropletMesh(0xbae6fd, 0.036);
    groupR1.add(droplet1);

    // Mangkuk Penyejat (stok pepejal putih asid benzoik) di sebelah kanan
    const dish1 = APP.createEvaporatingDish();
    dish1.group.scale.setScalar(0.92);
    dish1.group.position.set(2.05, 0.0, 0.22);
    const benzStock = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.20, 20),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
    );
    benzStock.position.y = 0.15;
    dish1.group.add(benzStock);
    groupR1.add(dish1.group);

    const lblDish1 = APP.createLabelSign("Asid Benzoik / Benzoic", "C₆H₅COOH(p/s)", { width: 1.20, height: 0.36, borderColor: "#cbd5e1" });
    lblDish1.mesh.position.set(2.05, 0.20, 0.86);
    lblDish1.mesh.rotation.x = -0.22;
    groupR1.add(lblDish1.mesh);

    scene.add(groupR1);

    // ======================== GROUP 2: ALKALI + GARAM AMMONIUM (NaOH + NH₄Cl) ========================
    const groupR2 = new THREE.Group();
    const stand2 = APP.createRetortStand();
    stand2.group.scale.set(1.08, 0.46, 1.08);
    stand2.group.position.set(0.0, 0.0, 0.0);
    groupR2.add(stand2.group);

    const burner2 = APP.createBunsenBurner();
    burner2.group.scale.setScalar(0.74);
    burner2.group.position.set(0.0, 0.0, 0.0);
    groupR2.add(burner2.group);

    const tubeAmm = createTubeWithPrecipitate("NaOH_NH4Cl", 1.32, 0xe0f2fe, 0.45, 0xf8fafc);
    tubeAmm.pivot.position.set(0.0, 1.48, 0.0);
    tubeAmm.setWaterLevel(0.82);
    tubeAmm.setPptFraction(0.35);
    groupR2.add(tubeAmm.pivot);

    // Wap/gas NH₃ naik ke mulut tabung uji
    const nh3Wisps = [];
    const wGeo = new THREE.SphereGeometry(0.085, 12, 10);
    for (let i = 0; i < 10; i++) {
      const wm = new THREE.Mesh(
        wGeo,
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0, depthWrite: false })
      );
      wm.visible = false;
      wm.userData = { p: i / 10, ox: Math.sin(i * 2.1) * 0.08, oz: Math.cos(i * 1.9) * 0.08 };
      groupR2.add(wm);
      nh3Wisps.push(wm);
    }

    // Kertas Litmus Merah Lembap -> bertukar BIRU secara ketara di mulut tabung uji
    const litmus2 = APP.createLitmusPaper({
      initialColor: "red",
      width: 0.17,
      height: 0.54,
      tweezersSide: "right",
      withTag: true,
      tagOffset: [0.0, 0.46, 0.08]
    });
    const litmus2Group = litmus2.group;
    const litmus2Home = new THREE.Vector3(1.55, 3.82, 0.12);
    litmus2Group.position.copy(litmus2Home);
    litmus2Group.visible = false;
    groupR2.add(litmus2Group);

    const lblTubeAmm = APP.createLabelSign("NaOH + NH₄Cl", "5.0 cm³ NaOH 1.0 M", { width: 1.38, height: 0.38, borderColor: "#fb923c" });
    lblTubeAmm.mesh.position.set(-1.95, 2.25, 0.18);
    groupR2.add(lblTubeAmm.mesh);

    const lblBurner2 = APP.createLabelSign("Penunu / Burner", "Panas / Warm Gently", { width: 1.32, height: 0.36, borderColor: "#f59e0b" });
    lblBurner2.mesh.position.set(1.55, 0.38, 0.42);
    lblBurner2.mesh.rotation.x = -0.18;
    groupR2.add(lblBurner2.mesh);

    groupR2.visible = false;
    scene.add(groupR2);

    // ======================== GROUP 3: ALKALI + ION LOGAM (CuSO₄ & FeSO₄) ========================
    const groupR3 = new THREE.Group();
    const rack3 = createRack2Slot("CuSO₄(ak/aq)", "Ion Cu²⁺", "FeSO₄(ak/aq)", "Ion Fe²⁺");
    rack3.group.position.set(0.15, 0.0, 0.0);
    groupR3.add(rack3.group);

    const cuHome = new THREE.Vector3(0.15 + rack3.slotX[0], 0.14, 0.0);
    const feHome = new THREE.Vector3(0.15 + rack3.slotX[1], 0.14, 0.0);

    const tubeCu = createTubeWithPrecipitate("CuSO4", 1.26, 0x38bdf8, 0.56, 0x1d4ed8);
    tubeCu.pivot.position.copy(cuHome);
    tubeCu.setWaterLevel(0.80);
    tubeCu.setPptFraction(0);
    groupR3.add(tubeCu.pivot);

    const tubeFe = createTubeWithPrecipitate("FeSO4", 1.26, 0x86efac, 0.54, 0x15803d);
    tubeFe.pivot.position.copy(feHome);
    tubeFe.setWaterLevel(0.80);
    tubeFe.setPptFraction(0);
    groupR3.add(tubeFe.pivot);

    const dropper3 = APP.createDropperBottle("NaOH(ak)", "1.0 M", 0x3b82f6);
    dropper3.group.position.set(-2.05, 0.0, 0.22);
    groupR3.add(dropper3.group);

    const lblDropper3 = APP.createLabelSign("NaOH 1.0 M", "5.0 cm³ Penitis / Dropper", { width: 1.18, height: 0.36, borderColor: "#38bdf8" });
    lblDropper3.mesh.position.set(-2.05, 0.20, 0.86);
    lblDropper3.mesh.rotation.x = -0.22;
    groupR3.add(lblDropper3.mesh);

    const droplet3 = APP.createDropletMesh(0xbae6fd, 0.036);
    groupR3.add(droplet3);

    groupR3.visible = false;
    scene.add(groupR3);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.76, side: "right" });
    autoHand.register(dropper1.dropperGroup, {
      offset: [0.0, 0.36, 0.0],
      rot: [0.12, 0.12, -0.06],
      pose: "pinch",
      scale: 0.72,
      priority: 3,
      activeFn: () => state.mode === "acid" && state.animActive && state.step === 0
    });
    autoHand.register(tubeBenz.pivot, {
      offset: [0.0, 1.38, 0.0],
      rot: [0.08, 0.16, 0.0],
      pose: "grip",
      scale: 0.74,
      priority: 3,
      activeFn: () => state.mode === "acid" && state.animActive && state.step === 1
    });
    autoHand.register(dropper3.dropperGroup, {
      offset: [0.0, 0.36, 0.0],
      rot: [0.12, 0.12, -0.06],
      pose: "pinch",
      scale: 0.72,
      priority: 3,
      activeFn: () => state.mode === "metalIon" && state.animActive
    });

    // ======================== CAMERA PRESETS ========================
    let camLerp = null;
    function setCameraPreset(key) {
      let resolved = key;
      if (key === "overview") {
        resolved = state.mode === "ammonium" ? "overviewAmm" : "overview";
      } else if (key === "focus") {
        resolved = state.mode === "ammonium" ? "focusAmm" : (state.mode === "metalIon" ? "focusMetal" : "focusAcid");
      }
      const p = CAM_PRESETS[resolved] || CAM_PRESETS.overview;
      camLerp = {
        pos: new THREE.Vector3(...p.pos),
        target: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".alk3-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }

    container.querySelectorAll(".alk3-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE LOGIC ========================
    const redLit = new THREE.Color(0xef4444);
    const blueLit = new THREE.Color(0x2563eb);
    const dropperHomePos = new THREE.Vector3(0, 1.08, 0);
    const litmus2Target = new THREE.Vector3(0.05, 3.82, 0.05);

    function resetMode(newMode) {
      if (newMode && REACTIONS[newMode]) state.mode = newMode;
      state.step = 0;
      state.animT = 0;
      state.animActive = false;
      aromaBadge.classList.remove("show");

      groupR1.visible = state.mode === "acid";
      groupR2.visible = state.mode === "ammonium";
      groupR3.visible = state.mode === "metalIon";

      // Reset R1
      dropper1.dropperGroup.position.copy(dropperHomePos);
      droplet1.visible = false;
      tubeBenz.pivot.position.copy(benzHome);
      tubeBenz.pivot.rotation.set(0, 0, 0);
      tubeBenz.setWaterLevel(0.25);
      tubeBenz.setPptFraction(1.0);

      // Reset R2
      burner2.setLit(false);
      tubeAmm.setPptFraction(0.35);
      nh3Wisps.forEach((w) => { w.visible = false; });
      litmus2Group.visible = false;
      litmus2Group.position.copy(litmus2Home);
      litmus2.setOriginalColor("red");
      litmus2.setTag("LITMUS MERAH / RED", "#f87171");

      // Reset R3
      dropper3.dropperGroup.position.copy(dropperHomePos);
      droplet3.visible = false;
      tubeCu.setPptFraction(0);
      tubeCu.liqMat.color.setHex(0x38bdf8);
      tubeCu.liqMat.opacity = 0.56;
      tubeFe.setPptFraction(0);
      tubeFe.liqMat.color.setHex(0x86efac);
      tubeFe.liqMat.opacity = 0.54;

      if (state.mode === "acid") {
        state.feedback = {
          kind: "info",
          title: `Tindak Balas 1 (Alkali + Asid): 20.0 cm³ NaOH 1.0 mol dm⁻³ + Asid Benzoik<span class="bi-en">Reaction 1 (Alkali + Acid): 20.0 cm³ 1.0 mol dm⁻³ NaOH + Benzoic Acid</span>`,
          text: `Pepejal putih asid benzoik tidak larut dalam air (lihat tabung kawalan). Tambah larutan NaOH 1.0 mol dm⁻³ kemudian goncang!<span class="bi-en">White solid benzoic acid is insoluble in water (see control tube). Add 1.0 mol dm⁻³ NaOH solution then shake!</span>`
        };
      } else if (state.mode === "ammonium") {
        state.feedback = {
          kind: "info",
          title: `Tindak Balas 2 (Alkali + Garam Ammonium): 5.0 cm³ NaOH 1.0 mol dm⁻³ + NH₄Cl<span class="bi-en">Reaction 2 (Alkali + Ammonium Salt): 5.0 cm³ 1.0 mol dm⁻³ NaOH + NH₄Cl</span>`,
          text: `Panaskan campuran 5.0 cm³ larutan NaOH 1.0 mol dm⁻³ dan NH₄Cl secara perlahan, kemudian uji gas di mulut tabung uji dengan kertas litmus merah lembap.<span class="bi-en">Gently heat the mixture of 5.0 cm³ 1.0 mol dm⁻³ NaOH solution and NH₄Cl, then test the gas at the mouth of the test tube with moist red litmus paper.</span>`
        };
      } else {
        state.feedback = {
          kind: "info",
          title: `Tindak Balas 3 (Alkali + Ion Logam): 5.0 cm³ NaOH 1.0 mol dm⁻³ + CuSO₄ & FeSO₄<span class="bi-en">Reaction 3 (Alkali + Metal Ion): 5.0 cm³ 1.0 mol dm⁻³ NaOH + CuSO₄ & FeSO₄</span>`,
          text: `Titiskan 5.0 cm³ larutan NaOH 1.0 mol dm⁻³ ke dalam larutan CuSO₄ (kiri) dan FeSO₄ (kanan) untuk memerhatikan pembentukan mendakan hidroksida logam tak terlarutkan.<span class="bi-en">Add 5.0 cm³ of 1.0 mol dm⁻³ NaOH solution dropwise into CuSO₄ (left) and FeSO₄ (right) solutions to observe the formation of insoluble metal hydroxide precipitates.</span>`
        };
      }
      setCameraPreset("overview");
      renderUI();
    }

    function advanceAction() {
      if (state.animActive) return;
      state.animActive = true;
      state.animT = 0.001;

      if (state.mode === "acid") {
        if (state.step === 0) {
          setCameraPreset("focus");
          state.feedback = { kind: "info", title: `Langkah 1: Menambah Larutan NaOH Akueus...<span class="bi-en">Step 1: Adding Aqueous NaOH Solution...</span>`, text: `Menitiskan larutan NaOH 1.0 mol dm⁻³ ke dalam tabung uji berisi pepejal putih asid benzoik.<span class="bi-en">Adding 1.0 mol dm⁻³ NaOH solution into the test tube containing white solid benzoic acid.</span>` };
        } else if (state.step === 1) {
          setCameraPreset("focus");
          state.feedback = { kind: "warn", title: `Langkah 2: Menggoncang Campuran...<span class="bi-en">Step 2: Shaking the Mixture...</span>`, text: `Perhatikan pepejal putih asid benzoik melarut membentuk larutan jernih natrium benzoat!<span class="bi-en">Observe the white solid benzoic acid dissolving to form a clear sodium benzoate solution!</span>` };
        }
      } else if (state.mode === "ammonium") {
        if (state.step === 0) {
          burner2.setLit(true);
          autoHand.pulse(burner2.group, 1.35, { offset: [0.22, 0.34, 0.12], rot: [0.14, 0.24, -0.08], pose: "press", scale: 0.72 });
          state.feedback = { kind: "warn", title: `Langkah 1: Memanaskan Perlahan NaOH + NH₄Cl...<span class="bi-en">Step 1: Gently Heating NaOH + NH₄Cl...</span>`, text: `Gas tidak berwarna berbau sengit (ammonia, NH₃) mula terbebas daripada campuran panas.<span class="bi-en">A colourless gas with a pungent smell (ammonia, NH₃) begins to be released from the warm mixture.</span>` };
        } else if (state.step === 1) {
          litmus2Group.visible = true;
          litmus2Group.position.copy(litmus2Home);
          setCameraPreset("focus");
          state.feedback = { kind: "info", title: `Langkah 2: Menguji Gas dengan Kertas Litmus Merah Lembap...<span class="bi-en">Step 2: Testing Gas with Moist Red Litmus Paper...</span>`, text: `Memegang kertas litmus merah lembap di mulut tabung uji...<span class="bi-en">Holding moist red litmus paper at the mouth of the test tube...</span>` };
        }
      } else if (state.mode === "metalIon") {
        if (state.step === 0) {
          setCameraPreset("focus");
          state.feedback = { kind: "info", title: `Langkah 1: Menitiskan NaOH ke dalam CuSO₄(ak)...<span class="bi-en">Step 1: Adding NaOH Dropwise into CuSO₄(aq)...</span>`, text: `Perhatikan mendakan biru Cu(OH)₂ yang tidak larut terbentuk!<span class="bi-en">Observe the insoluble blue Cu(OH)₂ precipitate forming!</span>` };
        } else if (state.step === 1) {
          setCameraPreset("focus");
          state.feedback = { kind: "info", title: `Langkah 2: Menitiskan NaOH ke dalam FeSO₄(ak)...<span class="bi-en">Step 2: Adding NaOH Dropwise into FeSO₄(aq)...</span>`, text: `Perhatikan mendakan hijau Fe(OH)₂ yang tidak larut terbentuk!<span class="bi-en">Observe the insoluble green Fe(OH)₂ precipitate forming!</span>` };
        }
      }
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const rxn = REACTIONS[state.mode];
      const doneCount = ["acid", "ammonium", "metalIon"].filter((k) => state.completed[k]).length;

      modeBar.innerHTML = [
        { k: "acid", ico: "💧", short: "Alkali + Asid", shortEn: "Alkali + Acid", sub: "NaOH + Asid Benzoik / Benzoic Acid" },
        { k: "ammonium", ico: "🔥", short: "Alkali + NH₄⁺", shortEn: "Alkali + NH₄⁺", sub: "NaOH + NH₄Cl (Gas NH₃)" },
        { k: "metalIon", ico: "🧪", short: "Alkali + Ion Logam", shortEn: "Alkali + Metal Ion", sub: "CuSO₄ & FeSO₄" }
      ].map((m) => `
        <button type="button" class="alk3-mode-btn ${state.mode === m.k ? "active" : ""} ${state.completed[m.k] ? "done" : ""}" data-m="${m.k}">
          <span>${m.ico} ${m.short} <em class="bi-en-inline">${m.shortEn}</em> ${state.completed[m.k] ? "✅" : ""}</span>
          <span class="alk3-mode-sub">${m.sub}</span>
        </button>
      `).join("");

      modeBar.querySelectorAll(".alk3-mode-btn").forEach((b) => {
        b.addEventListener("click", () => resetMode(b.dataset.m));
      });

      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${rxn.code}: ${rxn.title}<span class="bi-en">${rxn.codeEn}: ${rxn.titleEn}</span></div>
        <div style="font-size:0.67rem;color:#7dd3fc;">${rxn.generalEq} <em class="bi-en-inline">${rxn.generalEqEn}</em></div>
      `;

      feedbackSlot.innerHTML = `
        <div class="alk3-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      const busy = state.animActive;
      const isFinished = state.step >= 2;
      let btnLabel = "";
      let btnCls = "alk3-btn-blue";

      if (state.mode === "acid") {
        btnLabel = state.step === 0 ? '💧 Langkah 1: Tambah Larutan NaOH 1.0 mol dm⁻³ ke Asid Benzoik <em class="bi-en-inline">Step 1: Add 1.0 mol dm⁻³ NaOH Solution to Benzoic Acid</em>'
          : state.step === 1 ? '🌀 Langkah 2: Goncang Campuran sehingga Melarut <em class="bi-en-inline">Step 2: Shake Mixture Until Dissolved</em>'
          : '✅ Tindak Balas 1 Selesai (Larutan Tidak Berwarna)! <em class="bi-en-inline">Reaction 1 Complete (Colourless Solution)!</em>';
        btnCls = state.step === 0 ? "alk3-btn-blue" : "alk3-btn-primary";
      } else if (state.mode === "ammonium") {
        btnLabel = state.step === 0 ? '🔥 Langkah 1: Panaskan Perlahan 5.0 cm³ NaOH 1.0 M + NH₄Cl <em class="bi-en-inline">Step 1: Gently Heat 5.0 cm³ 1.0 M NaOH + NH₄Cl</em>'
          : state.step === 1 ? '📄 Langkah 2: Pegang Kertas Litmus Merah Lembap di Mulut Tabung <em class="bi-en-inline">Step 2: Hold Moist Red Litmus Paper at Tube Mouth</em>'
          : '✅ Tindak Balas 2 Selesai (Litmus Merah → Biru)! <em class="bi-en-inline">Reaction 2 Complete (Red Litmus → Blue)!</em>';
        btnCls = state.step === 0 ? "alk3-btn-flame" : "alk3-btn-purple";
      } else {
        btnLabel = state.step === 0 ? '🔵 Langkah 1: Titis 5.0 cm³ NaOH 1.0 M ke CuSO₄ (Mendakan Biru) <em class="bi-en-inline">Step 1: Add 5.0 cm³ 1.0 M NaOH to CuSO₄ (Blue Precipitate)</em>'
          : state.step === 1 ? '🟢 Langkah 2: Titis 5.0 cm³ NaOH 1.0 M ke FeSO₄ (Mendakan Hijau) <em class="bi-en-inline">Step 2: Add 5.0 cm³ 1.0 M NaOH to FeSO₄ (Green Precipitate)</em>'
          : '✅ Tindak Balas 3 Selesai (Cu(OH)₂ &amp; Fe(OH)₂)! <em class="bi-en-inline">Reaction 3 Complete!</em>';
        btnCls = state.step === 0 ? "alk3-btn-blue" : "alk3-btn-primary";
      }

      const nextKey = ["acid", "ammonium", "metalIon"].find((k) => !state.completed[k]);

      actionCard.innerHTML = `
        <h4>${rxn.title}<span class="bi-en">${rxn.titleEn}</span></h4>
        <p><strong>Persamaan Am <em class="bi-en-inline">General Equation</em>:</strong> ${rxn.generalEq}<span class="bi-en">${rxn.generalEqEn}</span></p>
        <div class="alk3-btn-stack">
          <button type="button" id="alk3ActBtn" class="alk3-btn ${btnCls}" ${busy || isFinished ? "disabled" : ""}><span>${btnLabel}</span></button>
          ${isFinished && nextKey ? `<button type="button" id="alk3NextMode" class="alk3-btn alk3-btn-blue"><span>➡️ Jalankan ${REACTIONS[nextKey].code}: ${REACTIONS[nextKey].title} <em class="bi-en-inline">Run ${REACTIONS[nextKey].codeEn}</em></span></button>` : ""}
        </div>
        ${isFinished ? `
          <div class="alk3-eq-box">
            <div><strong style="color:#6ee7b7;">Pemerhatian <em class="bi-en-inline">Observation</em>:</strong> ${rxn.obs}<span class="bi-en">${rxn.obsEn}</span></div>
            <div style="margin-top:4px;"><strong style="color:#7dd3fc;">Persamaan Kimia <em class="bi-en-inline">Chemical Equation</em>:</strong> <code>${rxn.chemEq}</code></div>
            <div><strong style="color:#fde68a;">Persamaan Ion <em class="bi-en-inline">Ionic Equation</em>:</strong> <code>${rxn.ionicEq}</code></div>
          </div>
        ` : ""}
      `;

      actionCard.querySelector("#alk3ActBtn").addEventListener("click", advanceAction);
      const nb = actionCard.querySelector("#alk3NextMode");
      if (nb) nb.addEventListener("click", () => resetMode(nextKey));

      if (doneCount > 0) {
        const rows = ["acid", "ammonium", "metalIon"].map((k) => {
          const r = REACTIONS[k];
          const done = !!state.completed[k];
          return `
            <tr style="${done ? "" : "opacity:0.46;"}">
              <td><strong>${r.title}</strong><span class="bi-en">${r.titleEn}</span><span style="font-size:0.67rem;color:#94a3b8;display:block;margin-top:2px;">${r.generalEq} <em class="bi-en-inline">${r.generalEqEn}</em></span></td>
              <td>${done ? `${r.testSummary}<span class="bi-en">${r.testSummaryEn}</span>` : "<em>Belum diuji / Not tested</em>"}</td>
              <td>${done ? `<code>${r.chemEq}</code>` : "<em>—</em>"}</td>
              <td>${done ? `<code>${r.ionicEq}</code>` : "<em>—</em>"}</td>
            </tr>
          `;
        }).join("");

        summarySlot.innerHTML = `
          <div class="alk3-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Rumusan 3 Sifat Kimia Alkali — Aktiviti 6.5 (${doneCount}/3 Selesai)<span class="bi-en">Summary of 3 Chemical Properties of Alkalis — Activity 6.5 (${doneCount}/3 Complete)</span></strong>
            <table class="alk3-table">
              <thead>
                <tr>
                  <th>Jenis Tindak Balas Alkali<span class="bi-en">Type of Alkali Reaction</span></th>
                  <th>Pemerhatian / Ujian Pengesahan<span class="bi-en">Observation / Confirmatory Test</span></th>
                  <th>Persamaan Kimia Seimbang<span class="bi-en">Balanced Chemical Equation</span></th>
                  <th>Persamaan Ion<span class="bi-en">Ionic Equation</span></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#alk3ResetBtn").addEventListener("click", () => resetMode(state.mode));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      burner2.updateFlame(elapsed);

      // -------- R1: NaOH + ASID BENZOIK --------
      if (state.mode === "acid" && state.animActive) {
        state.animT = Math.min(1, state.animT + dt * 0.55);
        const p = state.animT;
        if (state.step === 0) {
          const dxFull = benzHome.x - dropper1.group.position.x;
          if (p < 0.16) {
            // Angkat menegak ke y = 3.08 (hujung pipet 2.36 > 2.22 mulut tabung) sebelum gerak melintang
            const k = p / 0.16;
            dropper1.dropperGroup.position.set(0, 1.08 + k * 2.00, 0);
            droplet1.visible = false;
          } else if (p < 0.34) {
            const k = (p - 0.16) / 0.18;
            dropper1.dropperGroup.position.set(dxFull * k, 3.08, -0.22 * k);
            droplet1.visible = false;
          } else if (p < 0.82) {
            const k = (p - 0.34) / 0.48;
            dropper1.dropperGroup.position.set(dxFull, 3.08, -0.22);
            droplet1.visible = true;
            const dp = (k * 3) % 1;
            droplet1.position.set(benzHome.x, 2.32 - dp * 1.44, 0.0);
            tubeBenz.setWaterLevel(0.25 + k * 0.55);
          } else if (p < 0.92) {
            const k = (p - 0.82) / 0.10;
            droplet1.visible = false;
            dropper1.dropperGroup.position.set(dxFull * (1 - k), 3.08, -0.22 * (1 - k));
          } else {
            const k = (p - 0.92) / 0.08;
            droplet1.visible = false;
            dropper1.dropperGroup.position.set(0, 3.08 - k * 2.00, 0);
          }
          if (p >= 1) {
            droplet1.visible = false;
            dropper1.dropperGroup.position.copy(dropperHomePos);
            tubeBenz.setWaterLevel(0.80);
            state.animActive = false;
            state.step = 1;
            state.feedback = { kind: "success", title: `Larutan NaOH 1.0 mol dm⁻³ Telah Ditambah!<span class="bi-en">1.0 mol dm⁻³ NaOH Solution Added!</span>`, text: `Klik Langkah 2 untuk menggoncang campuran dan memerhatikan pepejal putih asid benzoik melarut.<span class="bi-en">Click Step 2 to shake the mixture and observe the white solid benzoic acid dissolving.</span>` };
            renderUI();
          }
        } else if (state.step === 1) {
          tubeBenz.pivot.position.set(benzHome.x + Math.sin(p * Math.PI * 10) * 0.07, benzHome.y + 0.14 * Math.sin(p * Math.PI), 0.0);
          tubeBenz.pivot.rotation.z = Math.sin(p * Math.PI * 10) * 0.11;
          tubeBenz.setPptFraction(1.0 - p);
          if (p >= 1) {
            tubeBenz.pivot.position.copy(benzHome);
            tubeBenz.pivot.rotation.set(0, 0, 0);
            tubeBenz.setPptFraction(0);
            state.animActive = false;
            state.step = 2;
            state.completed.acid = true;
            state.feedback = { kind: "success", title: `Peneutralan Lengkap! Larutan Tidak Berwarna Natrium Benzoat Terbentuk.<span class="bi-en">Neutralisation Complete! Colourless Sodium Benzoate Solution Formed.</span>`, text: `${REACTIONS.acid.obs}<span class="bi-en">${REACTIONS.acid.obsEn}</span>` };
            renderUI();
          }
        }
      }

      // -------- R2: NaOH + NH4Cl + PANAS --------
      if (state.mode === "ammonium") {
        if (state.animActive) {
          state.animT = Math.min(1, state.animT + dt * 0.52);
          const p = state.animT;
          if (state.step === 0) {
            tubeAmm.setPptFraction(0.35 * (1 - p));
            if (p >= 1) {
              state.animActive = false;
              state.step = 1;
              state.feedback = { kind: "success", title: `Gas Ammonia (NH₃) Berbau Sengit Terbebas!<span class="bi-en">Pungent Ammonia Gas (NH₃) Released!</span>`, text: `Sekarang klik Langkah 2 untuk memegang kertas litmus merah lembap di mulut tabung uji.<span class="bi-en">Now click Step 2 to hold moist red litmus paper at the mouth of the test tube.</span>` };
              renderUI();
            }
          } else if (state.step === 1) {
            litmus2Group.position.lerpVectors(litmus2Home, litmus2Target, Math.min(1, p * 1.6));
            if (p > 0.38) {
              const cK = Math.min(1, (p - 0.38) / 0.62);
              litmus2.setReactionProgress(cK, "blue");
              if (cK > 0.25) litmus2.setTag("MERAH→BIRU / RED→BLUE!", "#60a5fa");
            }
            if (p >= 1) {
              litmus2.setReactionProgress(1, "blue");
              litmus2.setTag("MERAH→BIRU / RED→BLUE!", "#60a5fa");
              burner2.setLit(false);
              aromaBadge.classList.add("show");
              state.animActive = false;
              state.step = 2;
              state.completed.ammonium = true;
              state.feedback = { kind: "success", title: `Kertas Litmus Merah Lembap → BIRU! Gas NH₃ Disahkan.<span class="bi-en">Moist Red Litmus Paper → BLUE! NH₃ Gas Confirmed.</span>`, text: `${REACTIONS.ammonium.obs}<span class="bi-en">${REACTIONS.ammonium.obsEn}</span>` };
              renderUI();
            }
          }
        }
        const showNH3 = state.step >= 1 || (state.animActive && state.step === 0 && state.animT > 0.35);
        nh3Wisps.forEach((w) => {
          w.visible = showNH3;
          if (showNH3) {
            w.userData.p = (w.userData.p + dt * 0.45) % 1;
            const wp = w.userData.p;
            w.position.set(w.userData.ox * (1 + wp * 1.6), 2.55 + wp * 1.65, w.userData.oz * (1 + wp * 1.6));
            w.scale.setScalar(0.55 + wp * 1.1);
            w.material.opacity = Math.sin(wp * Math.PI) * 0.28;
          }
        });
      }

      // -------- R3: NaOH + CuSO4 & FeSO4 --------
      if (state.mode === "metalIon" && state.animActive) {
        state.animT = Math.min(1, state.animT + dt * 0.52);
        const p = state.animT;
        const targetHome = state.step === 0 ? cuHome : feHome;
        const targetTube = state.step === 0 ? tubeCu : tubeFe;
        const dxFull = targetHome.x - dropper3.group.position.x;

        if (p < 0.16) {
          const k = p / 0.16;
          dropper3.dropperGroup.position.set(0, 1.08 + k * 2.00, 0);
          droplet3.visible = false;
        } else if (p < 0.34) {
          const k = (p - 0.16) / 0.18;
          dropper3.dropperGroup.position.set(dxFull * k, 3.08, -0.22 * k);
          droplet3.visible = false;
        } else if (p < 0.82) {
          const k = (p - 0.34) / 0.48;
          dropper3.dropperGroup.position.set(dxFull, 3.08, -0.22);
          droplet3.visible = true;
          const dp = (k * 3) % 1;
          droplet3.position.set(targetHome.x, 2.32 - dp * 1.44, 0.0);
          targetTube.setPptFraction(k);
          targetTube.liqMat.opacity = 0.56 + k * 0.24;
        } else if (p < 0.92) {
          const k = (p - 0.82) / 0.10;
          droplet3.visible = false;
          dropper3.dropperGroup.position.set(dxFull * (1 - k), 3.08, -0.22 * (1 - k));
        } else {
          const k = (p - 0.92) / 0.08;
          droplet3.visible = false;
          dropper3.dropperGroup.position.set(0, 3.08 - k * 2.00, 0);
        }

        if (p >= 1) {
          droplet3.visible = false;
          dropper3.dropperGroup.position.copy(dropperHomePos);
          targetTube.setPptFraction(1.0);
          state.animActive = false;
          if (state.step === 0) {
            state.step = 1;
            state.feedback = { kind: "success", title: `Mendakan Biru Cu(OH)₂ Terbentuk dalam Tabung CuSO₄!<span class="bi-en">Blue Cu(OH)₂ Precipitate Formed in CuSO₄ Tube!</span>`, text: `Sekarang klik Langkah 2 untuk menitiskan 5.0 cm³ NaOH 1.0 mol dm⁻³ ke dalam larutan FeSO₄(ak).<span class="bi-en">Now click Step 2 to add 5.0 cm³ of 1.0 mol dm⁻³ NaOH dropwise into FeSO₄(aq) solution.</span>` };
          } else {
            state.step = 2;
            state.completed.metalIon = true;
            state.feedback = { kind: "success", title: `Mendakan Hijau Fe(OH)₂ Terbentuk! Kedua-dua Ion Logam Diuji.<span class="bi-en">Green Fe(OH)₂ Precipitate Formed! Both Metal Ions Tested.</span>`, text: `${REACTIONS.metalIon.obs}<span class="bi-en">${REACTIONS.metalIon.obsEn}</span>` };
          }
          renderUI();
        }
      }

      // HUD
      hudK.textContent = `${REACTIONS[state.mode].code.toUpperCase()} / ${REACTIONS[state.mode].codeEn.toUpperCase()}`;
      hudV.textContent = state.mode === "acid" ? "NaOH + Asid Benzoik / Benzoic Acid" : (state.mode === "ammonium" ? "NaOH + NH₄Cl (NH₃)" : "Cu(OH)₂ & Fe(OH)₂");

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

    resetMode("acid");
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

  global.KIMIA_ALKALI_CHEM_3D = {
    mountAlkaliChemLab3D
  };
})(window);
