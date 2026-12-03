/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 6 (SP 6.1.3)
   Eksperimen 6.1 & 6.2: Peranan Air dalam Menunjukkan Sifat Asid & Alkali
   Naik taraf 3D bagi ID simulasi `acid_alkali_water`.
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     InvertedTestTube (Tabung Uji A & B dalam Rak), DropperBottle,
     DropletMesh, EvaporatingDish, LabBench, StudioEnvironment.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const EXPERIMENTS = {
    acid: {
      id: "acid",
      code: "Eksperimen 6.1",
      codeEn: "Experiment 6.1",
      title: "Peranan Air dalam Sifat Keasidan",
      titleEn: "Role of Water in Showing Acidic Properties",
      substance: "Pepejal Asid Oksalik, C₂H₂O₄ / H₂C₂O₄ (atau Asid Etanoik Glasial dalam Propanon)",
      substanceEn: "Solid Oxalic Acid, C₂H₂O₄ / H₂C₂O₄ (or Glacial Ethanoic Acid in Propanone)",
      shortSub: "Asid Oksalik (C₂H₂O₄ / H₂C₂O₄)",
      shortSubEn: "Oxalic Acid (C₂H₂O₄ / H₂C₂O₄)",
      litmusType: "Kertas Litmus Biru Kering",
      litmusTypeEn: "Dry Blue Litmus Paper",
      litmusInitHex: 0x2563eb,
      litmusReactHex: 0xef4444,
      litmusInitName: "Biru",
      litmusInitNameEn: "Blue",
      litmusReactName: "Merah",
      litmusReactNameEn: "Red",
      ionLabel: "Ion Hidrogen, H⁺(ak)",
      ionLabelEn: "Hydrogen Ion, H⁺(aq)",
      ionColorHex: 0xfb7185,
      dryObs: "Kertas litmus biru KEKAL BIRU (tiada perubahan warna).",
      dryObsEn: "Blue litmus paper REMAINS BLUE (no colour change).",
      dryReason: "Tanpa air, pepejal asid oksalik (C₂H₂O₄ / H₂C₂O₄) wujud sebagai molekul neutral — tidak mengion dan tiada ion hidrogen (H⁺) bebas.",
      dryReasonEn: "Without water, solid oxalic acid (C₂H₂O₄ / H₂C₂O₄) exists as neutral molecules — does not ionise and no free hydrogen ions (H⁺) are present.",
      wetObs: "Pepejal asid oksalik melarut; kertas litmus biru bertukar menjadi MERAH!",
      wetObsEn: "Solid oxalic acid dissolves; blue litmus paper turns RED!",
      wetReason: "Dengan kehadiran air, asid mengion menghasilkan ion hidrogen (H⁺) yang bebas bergerak untuk menunjukkan sifat keasidan.",
      wetReasonEn: "In the presence of water, acid ionises to produce freely moving hydrogen ions (H⁺) to show acidic properties.",
      ionicEq: "H₂C₂O₄(ak) → 2H⁺(ak) + C₂O₄²⁻(ak)",
      altEq: "CH₃COOH(ak) ⇌ H⁺(ak) + CH₃COO⁻(ak) (Asid etanoik dalam air)",
      altEqEn: "Ethanoic acid in water"
    },
    alkali: {
      id: "alkali",
      code: "Eksperimen 6.2",
      codeEn: "Experiment 6.2",
      title: "Peranan Air dalam Sifat Kealkalian",
      titleEn: "Role of Water in Showing Alkaline Properties",
      substance: "Dua Pelet Natrium Hidroksida Kering, NaOH (atau Gas NH₃ Kering dalam Propanon)",
      substanceEn: "Two Dry Sodium Hydroxide Pellets, NaOH (or Dry NH₃ Gas in Propanone)",
      shortSub: "Dua Pelet NaOH Kering",
      shortSubEn: "Two Dry NaOH Pellets",
      litmusType: "Kertas Litmus Merah Kering",
      litmusTypeEn: "Dry Red Litmus Paper",
      litmusInitHex: 0xef4444,
      litmusReactHex: 0x2563eb,
      litmusInitName: "Merah",
      litmusInitNameEn: "Red",
      litmusReactName: "Biru",
      litmusReactNameEn: "Blue",
      ionLabel: "Ion Hidroksida, OH⁻(ak)",
      ionLabelEn: "Hydroxide Ion, OH⁻(aq)",
      ionColorHex: 0x38bdf8,
      dryObs: "Kertas litmus merah KEKAL MERAH (tiada perubahan warna).",
      dryObsEn: "Red litmus paper REMAINS RED (no colour change).",
      dryReason: "Dalam keadaan pepejal kering, ion Na⁺ dan OH⁻ terikat kuat dalam kekisi ion dan tidak bebas bergerak (tiada ion OH⁻ bebas).",
      dryReasonEn: "In the dry solid state, Na⁺ and OH⁻ ions are strongly held in the ionic lattice and are not free to move (no free OH⁻ ions).",
      wetObs: "Pelet NaOH melarut dalam air; kertas litmus merah bertukar menjadi BIRU!",
      wetObsEn: "NaOH pellets dissolve in water; red litmus paper turns BLUE!",
      wetReason: "Dengan kehadiran air, alkali mengion menghasilkan ion hidroksida (OH⁻) yang bebas bergerak untuk menunjukkan sifat kealkalian.",
      wetReasonEn: "In the presence of water, alkali dissociates to produce freely moving hydroxide ions (OH⁻) to show alkaline properties.",
      ionicEq: "NaOH(p) —(H₂O)→ Na⁺(ak) + OH⁻(ak)",
      altEq: "NH₃(g) + H₂O(ce) ⇌ NH₄⁺(ak) + OH⁻(ak) (Gas ammonia dalam air)",
      altEqEn: "Ammonia gas in water"
    }
  };

  const CAM_PRESETS = {
    overview: { pos: [0.02, 2.48, 6.10], target: [-0.02, 1.22, 0.0] },
    litmus: { pos: [-0.10, 1.56, 2.72], target: [-0.10, 1.18, 0.02] }
  };

  function injectStyles() {
    if (document.getElementById("aaw3d-styles")) return;
    const s = document.createElement("style");
    s.id = "aaw3d-styles";
    s.textContent = `
      .aaw-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.32); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .aaw-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .aaw-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(56,189,248,0.18); border: 1px solid rgba(56,189,248,0.5); color: #bae6fd; }
      .aaw-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .aaw-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .aaw-cam-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .aaw-modes { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      @media (max-width:680px){ .aaw-modes { grid-template-columns: 1fr; } }
      .aaw-mode-btn { background: rgba(15,23,42,0.86); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 10px; padding: 9px 11px; font-size: 0.8rem; font-weight: 800; cursor: pointer; text-align: left; }
      .aaw-mode-btn.active { background: linear-gradient(135deg,#2563eb,#0284c7); border-color: #7dd3fc; color: #fff; }
      .aaw-mode-btn.done { border-color: rgba(52,211,153,0.68); }
      .aaw-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .aaw-grid { grid-template-columns: 1fr; } }
      .aaw-stage { position: relative; width: 100%; height: 465px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .aaw-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .aaw-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 210px; }
      .aaw-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(52,211,153,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .aaw-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .aaw-panel { display: flex; flex-direction: column; gap: 10px; }
      .aaw-card { background: rgba(15,23,42,0.86); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .aaw-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .aaw-card p { margin: 0; font-size: 0.78rem; color: #cbd5e1; line-height: 1.46; }
      .aaw-steps { display: flex; gap: 6px; }
      .aaw-step-tag { flex: 1; text-align: center; font-size: 0.68rem; font-weight: 800; padding: 5px 6px; border-radius: 8px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.22); }
      .aaw-step-tag.active { background: rgba(14,165,233,0.22); color: #7dd3fc; border-color: rgba(56,189,248,0.62); }
      .aaw-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .aaw-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .aaw-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .aaw-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .aaw-btn-blue { background: linear-gradient(135deg,#2563eb,#3b82f6); color: #fff; }
      .aaw-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #111827; }
      .aaw-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .aaw-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 9px; }
      .aaw-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.77rem; line-height: 1.46; }
      .aaw-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .aaw-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .aaw-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .aaw-obs-list { margin: 8px 0 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 0.74rem; }
      .aaw-obs-list li { background: rgba(30,41,59,0.72); border: 1px solid rgba(148,163,184,0.2); border-radius: 8px; padding: 6px 8px; color: #e2e8f0; }
      .aaw-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.45); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .aaw-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; min-width: 620px; }
      .aaw-table th, .aaw-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: left; vertical-align: top; }
      .aaw-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
    `;
    document.head.appendChild(s);
  }

  function createRackPlateTex(title, sub, color) {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 320, 64);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 314, 58);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 22px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(title, 160, 28);
    ctx.fillStyle = color;
    ctx.font = "700 17px 'JetBrains Mono', monospace";
    ctx.fillText(sub, 160, 52);
    const tex = new THREE.CanvasTexture(c);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createDualRack3D() {
    const group = new THREE.Group();
    group.name = "RakTabungUji_2Slot";
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72, metalness: 0.05 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78 });

    const base = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.18, 0.80), woodMat);
    base.position.y = 0.09;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    const railF = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.10, 0.14), woodMat);
    railF.position.set(0, 1.08, 0.28);
    group.add(railF);

    const railB = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.10, 0.14), woodMat);
    railB.position.set(0, 1.08, -0.28);
    group.add(railB);

    [-1.02, 0.0, 1.02].forEach((px, idx) => {
      const isOuter = idx !== 1;
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(isOuter ? 0.14 : 0.08, isOuter ? 1.12 : 0.10, isOuter ? 0.70 : 0.56),
        isOuter ? trimMat : woodMat
      );
      post.position.set(px, isOuter ? 0.58 : 1.08, 0);
      group.add(post);
    });

    const pA = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 0.16),
      new THREE.MeshBasicMaterial({ map: createRackPlateTex("Tabung A / Tube A", "Kering / Dry", "#f59e0b") })
    );
    pA.position.set(-0.52, 0.09, 0.405);
    group.add(pA);

    const pB = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 0.16),
      new THREE.MeshBasicMaterial({ map: createRackPlateTex("Tabung B / Tube B", "+ Air / Dist. Water", "#38bdf8") })
    );
    pB.position.set(0.52, 0.09, 0.405);
    group.add(pB);

    return { group, slotX: [-0.52, 0.52] };
  }

  function createLitmusStrip3D() {
    const lp = APP.createLitmusPaper({
      initialColor: "blue",
      width: 0.145,
      height: 0.88,
      tweezersSide: "top",
      withTag: true,
      tagOffset: [0, 0.78, 0.10]
    });
    return lp;
  }

  function createSampleTube(tagName) {
    const pivot = new THREE.Group();
    const shell = APP.createInvertedTestTube(tagName);
    shell.group.rotation.z = Math.PI;
    shell.group.scale.setScalar(1.22);
    shell.group.position.set(0, 2.01, 0);
    shell.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    pivot.add(shell.group);

    // Air suling (paras 0..1)
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.1,
      transparent: true,
      opacity: 0.46,
      depthWrite: false
    });
    const liqBody = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.155, 0.90, 24), liqMat);
    liqBody.position.y = 0.63;
    liqBody.visible = false;
    liqBody.renderOrder = 3;
    pivot.add(liqBody);

    const liqDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.155, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      liqMat
    );
    liqDome.position.y = 0.185;
    liqDome.visible = false;
    liqDome.renderOrder = 3;
    pivot.add(liqDome);

    // Sampel pepejal: hablur asid oksalik ATAU pelet bulat NaOH
    const solidMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72 });
    const crystalGroup = new THREE.Group();
    const cGeo = new THREE.OctahedronGeometry(0.052, 0);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = (i % 3) * 0.045;
      const m = new THREE.Mesh(cGeo, solidMat);
      m.position.set(Math.cos(a) * r, 0.14 + (i % 4) * 0.045, Math.sin(a) * r);
      m.rotation.set(i, i * 0.8, i * 0.3);
      crystalGroup.add(m);
    }
    pivot.add(crystalGroup);

    // Dua pelet putih NaOH yang jelas di dasar tabung uji (padan dengan amali KSSM: "dua pelet NaOH")
    const pelletGroup = new THREE.Group();
    const pGeo = new THREE.SphereGeometry(0.068, 16, 12);
    [
      [-0.056, 0.16, 0.015],
      [0.056, 0.16, -0.015]
    ].forEach(([px, py, pz]) => {
      const pm = new THREE.Mesh(pGeo, solidMat);
      pm.scale.set(1, 0.58, 1);
      pm.position.set(px, py, pz);
      pelletGroup.add(pm);
    });
    pelletGroup.visible = false;
    pivot.add(pelletGroup);

    // Zarah mikro ion H⁺ / OH⁻ yang terapung apabila melarut dalam air!
    const ions = [];
    const iGeo = new THREE.SphereGeometry(0.022, 10, 8);
    const iMat = new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.88 });
    for (let i = 0; i < 10; i++) {
      const im = new THREE.Mesh(iGeo, iMat);
      im.visible = false;
      im.userData = { a: (i / 10) * Math.PI * 2, r: 0.04 + (i % 3) * 0.036, h: 0.25 + (i % 5) * 0.14 };
      im.renderOrder = 5;
      pivot.add(im);
      ions.push(im);
    }

    function setSampleType(isPellet) {
      crystalGroup.visible = !isPellet;
      pelletGroup.visible = !!isPellet;
    }

    function setSolidScale(frac) {
      const f = Math.max(0, Math.min(1, frac));
      crystalGroup.scale.setScalar(Math.max(0.01, f));
      pelletGroup.scale.setScalar(Math.max(0.01, f));
      if (f <= 0.03) {
        crystalGroup.visible = false;
        pelletGroup.visible = false;
      }
    }

    function setWaterLevel(frac) {
      const f = Math.max(0, Math.min(1, frac));
      const vis = f > 0.02;
      liqBody.visible = vis;
      liqDome.visible = vis;
      if (vis) {
        const h = Math.max(0.05, 0.90 * f);
        liqBody.scale.set(1, h / 0.90, 1);
        liqBody.position.y = 0.185 + h / 2;
      }
    }

    return { pivot, ions, iMat, setSampleType, setSolidScale, setWaterLevel };
  }

  function mountAcidAlkaliWaterLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="aaw-shell"><div class="aaw-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      mode: "acid", // 'acid' | 'alkali'
      step1Done: false,
      step2Done: false,
      activeAnim: "none", // 'none' | 'step1' | 'step2'
      animT: 0,
      camSwitchedStep2: false,
      completed: { acid: false, alkali: false },
      feedback: {
        kind: "info",
        title: "Eksperimen 6.1 — Langkah 1: Uji Tanpa Air (Tabung Uji A)<span class=\"bi-en\">Experiment 6.1 — Step 1: Test Without Water (Test Tube A)</span>",
        text: "Letakkan kertas litmus biru kering ke atas pepejal asid oksalik kering (tanpa air) dan perhatikan sama ada berlaku perubahan warna.<span class=\"bi-en\">Place dry blue litmus paper onto dry solid oxalic acid (without water) and observe whether any colour change occurs.</span>"
      }
    };

    container.innerHTML = `
      <div class="aaw-shell">
        <div class="aaw-head">
          <div>
            <span class="aaw-pill">Eksperimen Wajib 6.1 &amp; 6.2 • T4 Bab 6 • Simulasi 3D (SP 6.1.3) <em class="bi-en-inline">Compulsory Experiments 6.1 &amp; 6.2 • F4 Ch. 6</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Peranan Air dalam Menunjukkan Sifat Keasidan &amp; Kealkalian<span class="bi-en">Role of Water in Showing Acidic &amp; Alkaline Properties</span></h3>
          </div>
          <div class="aaw-cam-bar">
            <button type="button" class="aaw-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="aaw-cam-btn" data-cam="litmus">📄 Zum Kertas Litmus <em class="bi-en-inline">Zoom Litmus Paper</em></button>
          </div>
        </div>

        <div class="aaw-modes" id="aawModeBar"></div>

        <div class="aaw-grid">
          <div class="aaw-stage" id="aawStageWrap">
            <div class="aaw-badge-left" id="aawLeftBadge"></div>
            <div class="aaw-hud">
              <div style="font-size:0.62rem;color:#7dd3fc;font-weight:800;" id="aawHudK">KEADAAN SAMPEL / SAMPLE STATE</div>
              <div id="aawHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">Kering / Dry</div>
            </div>
            <div class="aaw-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Bandingkan Tabung Uji A (Tanpa Air) vs Tabung Uji B (+ Air Suling) <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Compare Test Tube A (Without Water) vs Test Tube B (+ Distilled Water)</em></div>
          </div>

          <div class="aaw-panel">
            <div class="aaw-steps" id="aawStepTags"></div>
            <div id="aawFeedbackSlot"></div>
            <div class="aaw-card" id="aawActionCard"></div>
            <div class="aaw-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.76rem;color:#cbd5e1;">Set semula eksperimen semasa <em class="bi-en-inline">Reset current experiment</em></span>
              <button type="button" id="aawResetBtn" class="aaw-btn aaw-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
            </div>
          </div>
        </div>

        <div id="aawSummarySlot"></div>
      </div>
    `;

    const modeBar = container.querySelector("#aawModeBar");
    const stageWrap = container.querySelector("#aawStageWrap");
    const leftBadge = container.querySelector("#aawLeftBadge");
    const hudK = container.querySelector("#aawHudK");
    const hudV = container.querySelector("#aawHudV");
    const stepTags = container.querySelector("#aawStepTags");
    const feedbackSlot = container.querySelector("#aawFeedbackSlot");
    const actionCard = container.querySelector("#aawActionCard");
    const summarySlot = container.querySelector("#aawSummarySlot");

    // ======================== 3D SCENE SETUP ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.022);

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
    controls.maxDistance = 12.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.0, 8.6, 5.8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Rak Tabung Uji (2 slot: Tabung A Kering, Tabung B + Air Suling)
    const rack = createDualRack3D();
    rack.group.position.set(-0.10, 0.0, 0.0);
    scene.add(rack.group);

    // 2. Tabung Uji A (Tanpa Air) & Tabung Uji B (+ Air Suling)
    const tubeA = createSampleTube("TabungA_Kering");
    const tubeB = createSampleTube("TabungB_Air");
    const homePosA = new THREE.Vector3(-0.10 + rack.slotX[0], 0.18, 0.0);
    const homePosB = new THREE.Vector3(-0.10 + rack.slotX[1], 0.18, 0.0);
    tubeA.pivot.position.copy(homePosA);
    tubeB.pivot.position.copy(homePosB);
    scene.add(tubeA.pivot);
    scene.add(tubeB.pivot);

    // 3. Kertas Litmus Kering (untuk Tabung A & Tabung B)
    const litmusA = createLitmusStrip3D();
    litmusA.group.position.set(homePosA.x, 2.75, 0.0);
    litmusA.group.visible = false;
    scene.add(litmusA.group);

    const litmusB = createLitmusStrip3D();
    litmusB.group.position.set(homePosB.x, 2.75, 0.0);
    litmusB.group.visible = false;
    scene.add(litmusB.group);

    // 4. Botol Penitis Air Suling (Kiri, x = -2.15)
    const dropper = APP.createDropperBottle("Air Suling / Water", "H₂O", 0x38bdf8);
    dropper.group.position.set(-2.15, 0.0, 0.22);
    scene.add(dropper.group);

    const droplet = APP.createDropletMesh(0xbae6fd, 0.036);
    scene.add(droplet);

    // 5. Mangkuk Penyejat / Kaca Jam Porselin (Kanan, x = 2.05) berisi stok pepejal kering
    const dish = APP.createEvaporatingDish();
    dish.group.scale.setScalar(0.95);
    dish.group.position.set(2.05, 0.0, 0.20);
    scene.add(dish.group);

    // Pepejal sampel di atas mangkuk penyejat (hablur asid oksalik vs pelet NaOH)
    const dishSolidMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72 });
    const dishCrystals = new THREE.Group();
    const dcGeo = new THREE.OctahedronGeometry(0.075, 0);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const r = (i % 3) * 0.12;
      const m = new THREE.Mesh(dcGeo, dishSolidMat);
      m.position.set(Math.cos(a) * r, 0.12 + (i % 3) * 0.035, Math.sin(a) * r);
      m.rotation.set(i * 0.5, i * 0.9, 0.2);
      dishCrystals.add(m);
    }
    dish.group.add(dishCrystals);

    const dishPellets = new THREE.Group();
    const dpGeo = new THREE.SphereGeometry(0.088, 16, 12);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const r = i === 0 ? 0 : 0.18;
      const m = new THREE.Mesh(dpGeo, dishSolidMat);
      m.scale.set(1, 0.55, 1);
      m.position.set(Math.cos(a) * r, 0.12 + (i % 2) * 0.04, Math.sin(a) * r);
      dishPellets.add(m);
    }
    dishPellets.visible = false;
    dish.group.add(dishPellets);

    // 6. Papan Label 3D Berkontras Tinggi (APP.createLabelSign)
    const dropperSign = APP.createLabelSign("AIR SULING / WATER (H₂O)", "4.0 cm³ → Tabung/Tube B", {
      width: 1.32, height: 0.36, borderColor: "#38bdf8"
    });
    dropperSign.mesh.position.set(-2.15, 0.22, 1.02);
    dropperSign.mesh.rotation.x = -0.36;
    scene.add(dropperSign.mesh);

    const rackSign = APP.createLabelSign("EKSP. 6.1: ASID / ACID", "A (Kering/Dry) vs B (+H₂O)", {
      width: 1.92, height: 0.38, borderColor: "#f59e0b"
    });
    rackSign.mesh.position.set(-0.10, 0.22, 0.96);
    rackSign.mesh.rotation.x = -0.36;
    scene.add(rackSign.mesh);

    const dishSign = APP.createLabelSign("STOK KERING / DRY STOCK", "Asid Oksalik / Oxalic Acid", {
      width: 1.48, height: 0.36, borderColor: "#a78bfa"
    });
    dishSign.mesh.position.set(2.05, 0.22, 1.06);
    dishSign.mesh.rotation.x = -0.36;
    scene.add(dishSign.mesh);

    // 7. Tangan Makmal Bersarung Tangan Automatik (AutoLabHand)
    // Nota: litmusA & litmusB sudah mempunyai tangan sarung tangan terbina dalam!
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.70, side: "right" });
    autoHand.register(dropper.dropperGroup, {
      offset: [0.02, 0.44, 0.0],
      rot: [0.14, 0.12, -0.10],
      pose: "pinch",
      scale: 0.86,
      priority: 4,
      activeFn: () => state.activeAnim === "step2" && state.animT < 0.54
    });
    autoHand.register(tubeB.pivot, {
      offset: [0.10, 1.62, 0.0],
      rot: [0.14, 0.12, -0.16],
      pose: "grip",
      scale: 0.86,
      priority: 5,
      activeFn: () => state.activeAnim === "step2" && state.animT >= 0.36 && state.animT < 0.64
    });

    // ======================== CAMERA PRESETS ========================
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
      container.querySelectorAll(".aaw-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }

    container.querySelectorAll(".aaw-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== STATE LOGIC ========================
    const tmpCol = new THREE.Color();

    function getExp() {
      return EXPERIMENTS[state.mode];
    }

    function resetMode(newMode) {
      if (newMode && EXPERIMENTS[newMode]) state.mode = newMode;
      const exp = getExp();
      const isAlkali = state.mode === "alkali";

      state.step1Done = false;
      state.step2Done = false;
      state.activeAnim = "none";
      state.animT = 0;

      dropper.dropperGroup.position.set(0, 1.08, 0);
      droplet.visible = false;

      tubeA.pivot.position.copy(homePosA);
      tubeA.pivot.rotation.set(0, 0, 0);
      tubeB.pivot.position.copy(homePosB);
      tubeB.pivot.rotation.set(0, 0, 0);

      tubeA.setSampleType(isAlkali);
      tubeA.setSolidScale(1.0);
      tubeA.setWaterLevel(0.0);

      tubeB.setSampleType(isAlkali);
      tubeB.setSolidScale(1.0);
      tubeB.setWaterLevel(0.0);
      tubeB.iMat.color.setHex(exp.ionColorHex);
      tubeB.ions.forEach((im) => { im.visible = false; });

      dishCrystals.visible = !isAlkali;
      dishPellets.visible = isAlkali;

      rackSign.setText(
        isAlkali ? "EKSP. 6.2: ALKALI" : "EKSP. 6.1: ASID / ACID",
        isAlkali ? "NaOH Kering/Dry (A) vs +H₂O (B)" : "C₂H₂O₄ Kering/Dry (A) vs +H₂O (B)",
        isAlkali ? "#38bdf8" : "#f59e0b"
      );
      dishSign.setText(
        "STOK KERING / DRY STOCK",
        isAlkali ? "Pelet/Pellets NaOH" : "Asid Oksalik / Oxalic Acid",
        isAlkali ? "#38bdf8" : "#a78bfa"
      );

      litmusA.group.visible = false;
      litmusA.group.position.set(homePosA.x, 2.75, 0.0);
      litmusA.setOriginalColor(exp.litmusInitHex);
      litmusA.setTag(`LITMUS ${exp.litmusInitName.toUpperCase()}/${exp.litmusInitNameEn.toUpperCase()}`, exp.litmusInitHex === 0x2563eb ? "#60a5fa" : "#f87171");

      litmusB.group.visible = false;
      litmusB.group.position.set(homePosB.x, 2.75, 0.0);
      litmusB.setOriginalColor(exp.litmusInitHex);
      litmusB.setTag(`LITMUS ${exp.litmusInitName.toUpperCase()}/${exp.litmusInitNameEn.toUpperCase()}`, exp.litmusInitHex === 0x2563eb ? "#60a5fa" : "#f87171");

      state.feedback = {
        kind: "info",
        title: `${exp.code} — Langkah 1: Uji Tanpa Air (Tabung Uji A)<span class="bi-en">${exp.codeEn} — Step 1: Test Without Water (Test Tube A)</span>`,
        text: `Tabung Uji A mengandungi ${exp.shortSub} kering tanpa air. Klik Langkah 1 untuk meletakkan ${exp.litmusType.toLowerCase()} ke atas sampel kering tersebut.<span class="bi-en">Test Tube A contains dry ${exp.shortSubEn} without water. Click Step 1 to place ${exp.litmusTypeEn.toLowerCase()} onto the dry sample.</span>`
      };
      renderUI();
    }

    function runStep1() {
      if (state.activeAnim !== "none" || state.step1Done) return;
      const exp = getExp();
      state.activeAnim = "step1";
      state.animT = 0.001;
      litmusA.group.visible = true;
      litmusA.setOriginalColor(exp.litmusInitHex);
      litmusA.setTag(`LITMUS ${exp.litmusInitName.toUpperCase()}/${exp.litmusInitNameEn.toUpperCase()}`, exp.litmusInitHex === 0x2563eb ? "#60a5fa" : "#f87171");
      setCameraPreset("litmus");
      state.feedback = {
        kind: "info",
        title: `Menguji ${exp.shortSub} Kering dengan ${exp.litmusType}...<span class="bi-en">Testing Dry ${exp.shortSubEn} with ${exp.litmusTypeEn}...</span>`,
        text: `Memasukkan kertas litmus kering menyentuh sampel pepejal kontang dalam Tabung Uji A...<span class="bi-en">Inserting dry litmus paper to touch the anhydrous solid sample in Test Tube A...</span>`
      };
      renderUI();
    }

    function runStep2() {
      if (state.activeAnim !== "none" || !state.step1Done || state.step2Done) return;
      const exp = getExp();
      state.activeAnim = "step2";
      state.animT = 0.001;
      state.camSwitchedStep2 = false;
      setCameraPreset("overview");
      state.feedback = {
        kind: "warn",
        title: `Langkah 2: Menambah Air Suling, Menggoncang & Menguji dengan ${exp.litmusType}...<span class="bi-en">Step 2: Adding Distilled Water, Shaking & Testing with ${exp.litmusTypeEn}...</span>`,
        text: `Menitiskan 4.0 cm³ air suling ke dalam Tabung Uji B untuk melarutkan ${exp.shortSub}, kemudian mencelupkan kertas litmus.<span class="bi-en">Adding 4.0 cm³ of distilled water into Test Tube B to dissolve ${exp.shortSubEn}, then dipping the litmus paper.</span>`
      };
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const exp = getExp();
      const anyDone = state.completed.acid || state.completed.alkali;

      modeBar.innerHTML = `
        <button type="button" id="aawBtnAcid" class="aaw-mode-btn ${state.mode === "acid" ? "active" : ""} ${state.completed.acid ? "done" : ""}">
          🍋 Eksperimen 6.1: Asid (Asid Oksalik, C₂H₂O₄ / H₂C₂O₄) ${state.completed.acid ? "✅" : ""}<span class="bi-en">Experiment 6.1: Acid (Oxalic Acid, C₂H₂O₄ / H₂C₂O₄)</span>
        </button>
        <button type="button" id="aawBtnAlkali" class="aaw-mode-btn ${state.mode === "alkali" ? "active" : ""} ${state.completed.alkali ? "done" : ""}">
          🧼 Eksperimen 6.2: Alkali (Dua Pelet NaOH) ${state.completed.alkali ? "✅" : ""}<span class="bi-en">Experiment 6.2: Alkali (Two NaOH Pellets)</span>
        </button>
      `;
      modeBar.querySelector("#aawBtnAcid").addEventListener("click", () => resetMode("acid"));
      modeBar.querySelector("#aawBtnAlkali").addEventListener("click", () => resetMode("alkali"));

      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${exp.code}: ${exp.shortSub} <em class="bi-en-inline">${exp.codeEn}: ${exp.shortSubEn}</em></div>
        <div style="font-size:0.67rem;color:#93c5fd;">Ujian: ${exp.litmusType} <em class="bi-en-inline">Test: ${exp.litmusTypeEn}</em></div>
      `;

      const t1 = state.step1Done ? "done" : "active";
      const t2 = state.step2Done ? "done" : (state.step1Done ? "active" : "");
      stepTags.innerHTML = `
        <div class="aaw-step-tag ${t1}">L1: Uji Kering (Tanpa Air) <em class="bi-en-inline">S1: Dry Test</em></div>
        <div class="aaw-step-tag ${t2}">L2: + Air Suling &amp; Uji Litmus <em class="bi-en-inline">S2: + Water &amp; Litmus</em></div>
      `;

      feedbackSlot.innerHTML = `
        <div class="aaw-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      const busy = state.activeAnim !== "none";
      const otherMode = state.mode === "acid" ? "alkali" : "acid";
      const otherExp = EXPERIMENTS[otherMode];

      actionCard.innerHTML = `
        <h4>${exp.code}: ${exp.title}<span class="bi-en">${exp.codeEn}: ${exp.titleEn}</span></h4>
        <p>${exp.substance}<span class="bi-en">${exp.substanceEn}</span></p>
        <div class="aaw-btn-stack">
          <button type="button" id="aawStep1Btn" class="aaw-btn ${state.step1Done ? "aaw-btn-primary" : "aaw-btn-amber"}" ${busy || state.step1Done ? "disabled" : ""}>
            <span>${state.step1Done ? "✅" : "📄"} Langkah 1: Uji ${exp.litmusType} pada Sampel Kering (Tabung A) <em class="bi-en-inline">Step 1: Test ${exp.litmusTypeEn} on Dry Sample (Tube A)</em></span>
          </button>
          <button type="button" id="aawStep2Btn" class="aaw-btn ${state.step2Done ? "aaw-btn-primary" : "aaw-btn-blue"}" ${busy || !state.step1Done || state.step2Done ? "disabled" : ""}>
            <span>${state.step2Done ? "✅" : "💧"} Langkah 2: Tambah Air Suling, Goncang &amp; Celup Litmus (Tabung B) <em class="bi-en-inline">Step 2: Add Distilled Water, Shake &amp; Dip Litmus (Tube B)</em></span>
          </button>
        </div>
        <ul class="aaw-obs-list">
          ${state.step1Done ? `<li><strong>Tabung A (Tanpa Air) <em class="bi-en-inline">Tube A (Without Water)</em>:</strong> ${exp.dryObs}<span class="bi-en">${exp.dryObsEn}</span><span style="color:#94a3b8;display:block;margin-top:3px;">Sebab <em class="bi-en-inline">Reason</em>: ${exp.dryReason}<span class="bi-en">${exp.dryReasonEn}</span></span></li>` : ""}
          ${state.step2Done ? `<li><strong>Tabung B (+ Air Suling) <em class="bi-en-inline">Tube B (+ Distilled Water)</em>:</strong> ${exp.wetObs}<span class="bi-en">${exp.wetObsEn}</span><span style="color:#6ee7b7;display:block;margin-top:3px;">Persamaan Pengionan <em class="bi-en-inline">Ionisation Equation</em>: <code>${exp.ionicEq}</code></span></li>` : ""}
        </ul>
        ${state.step2Done ? `
          <div class="aaw-btn-stack">
            ${!state.completed[otherMode]
              ? `<button type="button" id="aawSwitchNext" class="aaw-btn aaw-btn-blue"><span>➡️ Jalankan ${otherExp.code}: ${otherExp.title} <em class="bi-en-inline">Run ${otherExp.codeEn}: ${otherExp.titleEn}</em></span></button>`
              : `<div class="aaw-alert success"><strong>🏆 Tahniah! <em class="bi-en-inline">Congratulations!</em></strong> Kedua-dua Eksperimen 6.1 (Asid) &amp; 6.2 (Alkali) telah lengkap!<span class="bi-en">Both Experiment 6.1 (Acid) &amp; 6.2 (Alkali) are complete!</span></div>`
            }
          </div>
        ` : ""}
      `;

      actionCard.querySelector("#aawStep1Btn").addEventListener("click", runStep1);
      actionCard.querySelector("#aawStep2Btn").addEventListener("click", runStep2);
      const sw = actionCard.querySelector("#aawSwitchNext");
      if (sw) sw.addEventListener("click", () => resetMode(otherMode));

      if (anyDone) {
        const rows = ["acid", "alkali"].map((k) => {
          const item = EXPERIMENTS[k];
          const done = !!state.completed[k];
          return `
            <tr style="${done ? "" : "opacity:0.48;"}">
              <td><strong>${item.code}</strong> <em class="bi-en-inline">${item.codeEn}</em><br/>${item.shortSub}<span class="bi-en">${item.shortSubEn}</span></td>
              <td>${done ? `${item.dryObs}<span class="bi-en">${item.dryObsEn}</span>` : `<em>Belum diuji / Not tested</em>`}</td>
              <td>${done ? `<strong style="color:#6ee7b7;">${item.wetObs}</strong><span class="bi-en">${item.wetObsEn}</span>` : `<em>Belum diuji / Not tested</em>`}</td>
              <td>${done ? `<strong>${item.ionLabel}</strong><span class="bi-en">${item.ionLabelEn}</span>` : "<em>—</em>"}</td>
              <td>${done ? `<code>${item.ionicEq}</code><br/><span style="font-size:0.68rem;color:#94a3b8;">${item.altEq}<span class="bi-en">${item.altEqEn}</span></span>` : "<em>—</em>"}</td>
            </tr>
          `;
        }).join("");

        summarySlot.innerHTML = `
          <div class="aaw-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Rumusan Persamaan Pengionan &amp; Peranan Air (SP 6.1.3)<span class="bi-en">Summary of Ionisation Equations &amp; Role of Water (LS 6.1.3)</span></strong>
            <table class="aaw-table">
              <thead>
                <tr>
                  <th>Eksperimen &amp; Bahan<span class="bi-en">Experiment &amp; Substance</span></th>
                  <th>Tanpa Air (Kontang)<span class="bi-en">Without Water (Anhydrous)</span></th>
                  <th>Dengan Air Suling (Akueus)<span class="bi-en">With Distilled Water (Aqueous)</span></th>
                  <th>Ion Bebas Bertanggungjawab<span class="bi-en">Responsible Free Ions</span></th>
                  <th>Persamaan Pengionan KSSM<span class="bi-en">KSSM Ionisation Equation</span></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
            <div class="aaw-alert info" style="margin-top:10px;">
              <strong>📌 Kesimpulan Utama SPM (SP 6.1.3) <em class="bi-en-inline">Key SPM Conclusion (LS 6.1.3)</em>:</strong> Asid hanya menunjukkan sifat keasidan apabila dilarutkan dalam air untuk mengion menghasilkan <strong>ion hidrogen, H⁺</strong> yang bebas bergerak. Alkali hanya menunjukkan sifat kealkalian apabila dilarutkan dalam air untuk mengion menghasilkan <strong>ion hidroksida, OH⁻</strong> yang bebas bergerak. Tanpa air (atau dalam pelarut organik seperti propanon/metilbenzena), pengionan tidak berlaku.
              <span class="bi-en">An acid only shows its acidic properties when dissolved in water to ionise and produce freely moving hydrogen ions, H⁺. An alkali only shows its alkaline properties when dissolved in water to dissociate and produce freely moving hydroxide ions, OH⁻. Without water (or in organic solvents such as propanone/methylbenzene), ionisation does not occur.</span>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#aawResetBtn").addEventListener("click", () => resetMode(state.mode));

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const exp = getExp();

      // Animasi Langkah 1: Turunkan kertas litmus kering ke Tabung A (kekal warna asal!)
      if (state.activeAnim === "step1") {
        state.animT = Math.min(1, state.animT + dt * 0.65);
        const p = state.animT;
        const y = 2.75 - p * 1.92; // turun menyentuh pepejal di dasar Tabung A
        litmusA.group.position.set(homePosA.x, y, 0.02);
        if (p >= 1) {
          state.activeAnim = "none";
          state.step1Done = true;
          litmusA.setTag(`KEKAL/${exp.litmusInitNameEn.toUpperCase()}`, "#facc15");
          state.feedback = {
            kind: "warn",
            title: `Keputusan Tabung A (Tanpa Air): ${exp.dryObs}<span class="bi-en">Tube A Result (Without Water): ${exp.dryObsEn}</span>`,
            text: `${exp.dryReason} Sekarang jalankan Langkah 2 untuk menambah air suling ke Tabung Uji B.<span class="bi-en">${exp.dryReasonEn} Now perform Step 2 to add distilled water to Test Tube B.</span>`
          };
          renderUI();
        }
      }

      // Animasi Langkah 2: Titis air suling -> Goncang & Larut -> Celup Kertas Litmus B -> Tukar Warna!
      if (state.activeAnim === "step2") {
        state.animT = Math.min(1, state.animT + dt * 0.30);
        const p = state.animT;
        const targetDx = homePosB.x - dropper.group.position.x;
        const targetDz = homePosB.z - dropper.group.position.z;

        if (p < 0.34) {
          // 1. Angkat penitis menegak dahulu (y=3.08, hujung 2.36 > mulut 2.19) supaya tidak melanggar Tabung A & litmusA
          const k = p / 0.34;
          if (k < 0.25) {
            const liftK = k / 0.25;
            dropper.dropperGroup.position.set(0, 1.08 + liftK * (3.08 - 1.08), 0);
            droplet.visible = false;
          } else if (k < 0.50) {
            const slideK = (k - 0.25) / 0.25;
            dropper.dropperGroup.position.set(targetDx * slideK, 3.08, targetDz * slideK);
            droplet.visible = false;
          } else {
            dropper.dropperGroup.position.set(targetDx, 3.08, targetDz);
            droplet.visible = true;
            const dropFrac = (k - 0.50) / 0.50;
            const dp = (dropFrac * 3) % 1;
            droplet.position.set(homePosB.x, 2.32 - dp * (2.32 - 0.85), 0.0);
            tubeB.setWaterLevel(dropFrac);
          }
        } else if (p < 0.64) {
          // 2. Kembalikan penitis di atas mulut tabung, goncang Tabung B & larutkan pepejal + dedahkan ion H+ / OH-
          droplet.visible = false;
          const k = (p - 0.34) / 0.30;
          if (k < 0.35) {
            const retSlide = k / 0.35;
            dropper.dropperGroup.position.set(targetDx * (1 - retSlide), 3.08, targetDz * (1 - retSlide));
          } else if (k < 0.70) {
            const retDrop = (k - 0.35) / 0.35;
            dropper.dropperGroup.position.set(0, 3.08 - retDrop * (3.08 - 1.08), 0);
          } else {
            dropper.dropperGroup.position.set(0, 1.08, 0);
          }
          tubeB.setWaterLevel(1.0);
          tubeB.pivot.position.set(homePosB.x + Math.sin(k * Math.PI * 8) * 0.07, homePosB.y + 0.16, 0.0);
          tubeB.pivot.rotation.z = Math.sin(k * Math.PI * 8) * 0.12;
          tubeB.setSolidScale(1.0 - k);
          tubeB.ions.forEach((im) => { im.visible = k > 0.45; });
        } else {
          // 3. Kunci penitis di botol, letak semula Tabung B, celup kertas litmus B selaras meniskus air (y = 1.26)!
          dropper.dropperGroup.position.set(0, 1.08, 0);
          tubeB.pivot.position.copy(homePosB);
          tubeB.pivot.rotation.set(0, 0, 0);
          tubeB.setSolidScale(0);
          const k = (p - 0.64) / 0.36;
          if (!state.camSwitchedStep2) {
            state.camSwitchedStep2 = true;
            setCameraPreset("litmus");
          }
          litmusB.group.visible = true;
          const dipK = Math.min(1, k * 1.7);
          litmusB.group.position.set(homePosB.x, 2.75 - dipK * 1.49, 0.02);

          if (k > 0.40) {
            const cK = Math.min(1, (k - 0.40) / 0.60);
            litmusB.setReactionProgress(cK, exp.litmusReactHex);
            if (cK > 0.25) {
              litmusB.setTag(
                `${exp.litmusInitName.toUpperCase()} → ${exp.litmusReactName.toUpperCase()} (${exp.litmusReactNameEn.toUpperCase()})!`,
                exp.litmusReactHex === 0xef4444 ? "#f87171" : "#60a5fa"
              );
            }
          }

          if (p >= 1) {
            dropper.dropperGroup.position.set(0, 1.08, 0);
            state.activeAnim = "none";
            state.step2Done = true;
            state.completed[state.mode] = true;
            litmusB.setReactionProgress(1, exp.litmusReactHex);
            litmusB.setTag(
              `${exp.litmusInitName.toUpperCase()} → ${exp.litmusReactName.toUpperCase()} (${exp.litmusReactNameEn.toUpperCase()})!`,
              exp.litmusReactHex === 0xef4444 ? "#f87171" : "#60a5fa"
            );
            state.feedback = {
              kind: "success",
              title: `Keputusan Tabung B (+ Air Suling): ${exp.wetObs}<span class="bi-en">Tube B Result (+ Distilled Water): ${exp.wetObsEn}</span>`,
              text: `${exp.wetReason} Persamaan: ${exp.ionicEq}.<span class="bi-en">${exp.wetReasonEn} Equation: ${exp.ionicEq}.</span>`
            };
            renderUI();
          }
        }
      }

      // Animasi ion H⁺ / OH⁻ bergerak bebas dalam larutan akueus Tabung B
      if (state.step2Done || (state.activeAnim === "step2" && state.animT > 0.48)) {
        for (let i = 0; i < tubeB.ions.length; i++) {
          const im = tubeB.ions[i];
          im.visible = true;
          const ang = im.userData.a + elapsed * (1.8 + (i % 3) * 0.5);
          im.position.set(
            Math.cos(ang) * im.userData.r,
            im.userData.h + Math.sin(elapsed * 2.4 + i) * 0.05,
            Math.sin(ang) * im.userData.r
          );
        }
      }

      // HUD dinamik
      if (state.step2Done) {
        hudK.textContent = "ION BEBAS / FREE IONS";
        hudV.textContent = `${exp.ionLabel} / ${exp.ionLabelEn}`;
      } else if (state.step1Done) {
        hudK.textContent = "TABUNG A (KERING / DRY)";
        hudV.textContent = `Kekal ${exp.litmusInitName} / Remains ${exp.litmusInitNameEn}`;
      } else {
        hudK.textContent = "KEADAAN SAMPEL / STATE";
        hudV.textContent = "Kering / Dry (No Water)";
      }

      // Pratetap kamera licin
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

    // Pembersihan memori WebGL bersih apabila unmount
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

  global.KIMIA_ACID_ALKALI_WATER_3D = {
    mountAcidAlkaliWaterLab3D
  };
})(window);
