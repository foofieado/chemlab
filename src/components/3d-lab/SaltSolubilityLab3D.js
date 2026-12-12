/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 6 (SP 6.9.1 • Eksperimen 6.5)
   Keterlarutan Garam dalam Air (Nitrat, Sulfat, Klorida, Karbonat)
   Menguji kesemua 10 garam KSSM:
     Nitrat   : KNO₃, Pb(NO₃)₂
     Sulfat   : MgSO₄, BaSO₄, PbSO₄
     Klorida  : NaCl, AgCl, PbCl₂ (ujian khas air panas & penyejukan!)
     Karbonat : Na₂CO₃, CaCO₃
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     InvertedTestTube, GlassRod, BunsenBurner, WashBottle,
     LabBench, StudioEnvironment.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const FAMILIES = {
    nitrat: {
      id: "nitrat",
      name: "Garam Nitrat (NO₃⁻)",
      nameEn: "Nitrate Salts (NO₃⁻)",
      short: "Nitrat",
      shortEn: "Nitrate",
      rule: "SEMUA garam nitrat terlarutkan dalam air (ANAK).",
      ruleEn: "ALL nitrate salts are soluble in water (ANAK mnemonic).",
      accent: "#38bdf8",
      salts: [
        {
          id: "KNO3",
          formula: "KNO₃",
          name: "Kalium nitrat",
          nameEn: "Potassium nitrate",
          soluble: true,
          hotSoluble: false,
          obsCold: "Pepejal putih KNO₃ melarut sepenuhnya membentuk larutan tidak berwarna yang jernih.",
          obsColdEn: "White solid KNO₃ dissolves completely to form a clear colourless solution.",
          cat: "Garam Terlarutkan"
        },
        {
          id: "PbNO32",
          formula: "Pb(NO₃)₂",
          name: "Plumbum(II) nitrat",
          nameEn: "Lead(II) nitrate",
          soluble: true,
          hotSoluble: false,
          obsCold: "Pepejal putih Pb(NO₃)₂ melarut sepenuhnya membentuk larutan tidak berwarna yang jernih.",
          obsColdEn: "White solid Pb(NO₃)₂ dissolves completely to form a clear colourless solution.",
          cat: "Garam Terlarutkan"
        }
      ]
    },
    sulfat: {
      id: "sulfat",
      name: "Garam Sulfat (SO₄²⁻)",
      nameEn: "Sulphate Salts (SO₄²⁻)",
      short: "Sulfat",
      shortEn: "Sulphate",
      rule: "Semua garam sulfat larut KECUALI PbSO₄, BaSO₄ dan CaSO₄ (PBCa / PBA).",
      ruleEn: "All sulphate salts are soluble EXCEPT PbSO₄, BaSO₄ and CaSO₄.",
      accent: "#a78bfa",
      salts: [
        {
          id: "MgSO4",
          formula: "MgSO₄",
          name: "Magnesium sulfat",
          nameEn: "Magnesium sulphate",
          soluble: true,
          hotSoluble: false,
          obsCold: "Pepejal putih MgSO₄ melarut sepenuhnya dalam air suling membentuk larutan tidak berwarna.",
          obsColdEn: "White solid MgSO₄ dissolves completely in distilled water to form a colourless solution.",
          cat: "Garam Terlarutkan"
        },
        {
          id: "BaSO4",
          formula: "BaSO₄",
          name: "Barium sulfat",
          nameEn: "Barium sulphate",
          soluble: false,
          hotSoluble: false,
          obsCold: "Tidak larut — pepejal putih BaSO₄ kekal mendap sebagai baki di dasar tabung uji.",
          obsColdEn: "Insoluble — white solid BaSO₄ remains settled as residue at the bottom of the test tube.",
          cat: "Garam Tak Terlarutkan"
        },
        {
          id: "PbSO4",
          formula: "PbSO₄",
          name: "Plumbum(II) sulfat",
          nameEn: "Lead(II) sulphate",
          soluble: false,
          hotSoluble: false,
          obsCold: "Tidak larut — pepejal putih PbSO₄ kekal mendap di dasar tabung uji.",
          obsColdEn: "Insoluble — white solid PbSO₄ remains settled at the bottom of the test tube.",
          cat: "Garam Tak Terlarutkan"
        }
      ]
    },
    klorida: {
      id: "klorida",
      name: "Garam Klorida (Cl⁻)",
      nameEn: "Chloride Salts (Cl⁻)",
      short: "Klorida",
      shortEn: "Chloride",
      rule: "Semua garam klorida larut KECUALI PbCl₂, AgCl dan Hg₂Cl₂ (PAH). PbCl₂ larut dalam air panas!",
      ruleEn: "All chloride salts are soluble EXCEPT PbCl₂, AgCl and Hg₂Cl₂. PbCl₂ dissolves in hot water!",
      accent: "#f59e0b",
      salts: [
        {
          id: "NaCl",
          formula: "NaCl",
          name: "Natrium klorida",
          nameEn: "Sodium chloride",
          soluble: true,
          hotSoluble: false,
          obsCold: "Pepejal putih NaCl melarut sepenuhnya membentuk larutan tidak berwarna.",
          obsColdEn: "White solid NaCl dissolves completely to form a colourless solution.",
          cat: "Garam Terlarutkan"
        },
        {
          id: "AgCl",
          formula: "AgCl",
          name: "Argentum klorida",
          nameEn: "Silver chloride",
          soluble: false,
          hotSoluble: false,
          obsCold: "Tidak larut — mendakan pepejal putih AgCl kekal di dasar tabung uji.",
          obsColdEn: "Insoluble — white solid precipitate AgCl remains at the bottom of the test tube.",
          cat: "Garam Tak Terlarutkan"
        },
        {
          id: "PbCl2",
          formula: "PbCl₂",
          name: "Plumbum(II) klorida",
          nameEn: "Lead(II) chloride",
          soluble: false,
          hotSoluble: true,
          obsCold: "Tidak larut dalam air sejuk — mendakan putih PbCl₂ mendap di dasar. Perlu Ujian Air Panas (Langkah 3)!",
          obsColdEn: "Insoluble in cold water — white precipitate PbCl₂ settles at the bottom. Requires Hot Water Test (Step 3)!",
          obsHot: "Melarut sepenuhnya dalam air panas membentuk larutan tidak berwarna, kemudian termendak semula sebagai hablur jarum putih apabila disejukkan!",
          obsHotEn: "Dissolves completely in hot water to form a colourless solution, then re-precipitates as white needle-like crystals upon cooling!",
          cat: "Garam Tak Terlarutkan (Larut dalam air panas)"
        }
      ]
    },
    karbonat: {
      id: "karbonat",
      name: "Garam Karbonat (CO₃²⁻)",
      nameEn: "Carbonate Salts (CO₃²⁻)",
      short: "Karbonat",
      shortEn: "Carbonate",
      rule: "Semua garam karbonat TIDAK larut KECUALI Na₂CO₃, K₂CO₃ dan (NH₄)₂CO₃ (ANAK).",
      ruleEn: "All carbonate salts are INSOLUBLE EXCEPT Na₂CO₃, K₂CO₃ and (NH₄)₂CO₃.",
      accent: "#10b981",
      salts: [
        {
          id: "Na2CO3",
          formula: "Na₂CO₃",
          name: "Natrium karbonat",
          nameEn: "Sodium carbonate",
          soluble: true,
          hotSoluble: false,
          obsCold: "Pepejal putih Na₂CO₃ melarut sepenuhnya membentuk larutan tidak berwarna yang jernih.",
          obsColdEn: "White solid Na₂CO₃ dissolves completely to form a clear colourless solution.",
          cat: "Garam Terlarutkan"
        },
        {
          id: "CaCO3",
          formula: "CaCO₃",
          name: "Kalsium karbonat",
          nameEn: "Calcium carbonate",
          soluble: false,
          hotSoluble: false,
          obsCold: "Tidak larut — serbuk putih CaCO₃ kekal mendap di dasar tabung uji.",
          obsColdEn: "Insoluble — white powder CaCO₃ remains settled at the bottom of the test tube.",
          cat: "Garam Tak Terlarutkan"
        }
      ]
    }
  };

  const FAMILY_ORDER = ["nitrat", "sulfat", "klorida", "karbonat"];
  const ALL_SALTS = FAMILY_ORDER.reduce((acc, fid) => {
    FAMILIES[fid].salts.forEach((s) => acc.push({ ...s, familyId: fid, familyName: FAMILIES[fid].short }));
    return acc;
  }, []);

  const CAM_PRESETS = {
    overview: { pos: [-0.15, 2.55, 6.55], target: [-0.15, 1.25, 0.0] },
    rack: { pos: [-0.35, 1.38, 3.35], target: [-0.35, 0.88, 0.0] },
    burner: { pos: [1.95, 1.95, 3.35], target: [1.95, 1.62, 0.0] }
  };

  function injectStyles() {
    if (document.getElementById("ssl3d-styles")) return;
    const s = document.createElement("style");
    s.id = "ssl3d-styles";
    s.textContent = `
      .ssl3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(56,189,248,0.34); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .ssl3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .ssl3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(56,189,248,0.18); border: 1px solid rgba(56,189,248,0.5); color: #bae6fd; }
      .ssl3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .ssl3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .ssl3d-cam-btn.active { background: linear-gradient(135deg,#0284c7,#2563eb); border-color: #7dd3fc; color: #fff; }
      .ssl3d-families { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 8px; margin-bottom: 12px; }
      @media (max-width:760px){ .ssl3d-families { grid-template-columns: repeat(2,minmax(0,1fr)); } }
      .ssl3d-fam-btn { background: rgba(15,23,42,0.88); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.3); border-radius: 11px; padding: 9px 10px; font-size: 0.78rem; font-weight: 800; cursor: pointer; text-align: left; display: flex; flex-direction: column; gap: 3px; transition: transform 0.12s ease, border-color 0.15s ease; }
      .ssl3d-fam-btn:hover { transform: translateY(-1px); border-color: rgba(125,211,252,0.7); }
      .ssl3d-fam-btn.active { background: linear-gradient(135deg,#0369a1,#1d4ed8); border-color: #7dd3fc; color: #fff; }
      .ssl3d-fam-btn.done { border-color: rgba(52,211,153,0.7); }
      .ssl3d-fam-sub { font-size: 0.65rem; font-weight: 600; opacity: 0.88; font-family: 'JetBrains Mono', monospace; }
      .ssl3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(310px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .ssl3d-grid { grid-template-columns: 1fr; } }
      .ssl3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .ssl3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .ssl3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.48); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 220px; }
      .ssl3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .ssl3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .ssl3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .ssl3d-card { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .ssl3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .ssl3d-card p { margin: 0; font-size: 0.77rem; color: #cbd5e1; line-height: 1.46; }
      .ssl3d-steps { display: flex; gap: 5px; }
      .ssl3d-step-tag { flex: 1; text-align: center; font-size: 0.64rem; font-weight: 800; padding: 5px 4px; border-radius: 8px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.22); }
      .ssl3d-step-tag.active { background: rgba(56,189,248,0.22); color: #bae6fd; border-color: rgba(56,189,248,0.62); }
      .ssl3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .ssl3d-btn { border: none; border-radius: 10px; padding: 9px 12px; font-weight: 800; font-size: 0.78rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .ssl3d-btn:disabled { opacity: 0.44; cursor: not-allowed; }
      .ssl3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .ssl3d-btn-blue { background: linear-gradient(135deg,#0284c7,#2563eb); color: #fff; }
      .ssl3d-btn-flame { background: linear-gradient(135deg,#ea580c,#f59e0b); color: #fff; }
      .ssl3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .ssl3d-btn-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 8px; }
      .ssl3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.76rem; line-height: 1.46; }
      .ssl3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .ssl3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .ssl3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .ssl3d-obs-list { margin: 8px 0 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; font-size: 0.73rem; }
      .ssl3d-obs-list li { background: rgba(30,41,59,0.74); border: 1px solid rgba(148,163,184,0.2); border-radius: 8px; padding: 6px 8px; color: #e2e8f0; }
      .ssl3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(52,211,153,0.45); border-radius: 14px; padding: 14px; overflow-x: auto; }
      .ssl3d-mnem-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; margin: 10px 0; }
      @media (max-width:760px){ .ssl3d-mnem-grid { grid-template-columns: 1fr; } }
      .ssl3d-mnem-box { background: rgba(30,41,59,0.82); border: 1px solid rgba(148,163,184,0.25); border-radius: 10px; padding: 9px 10px; font-size: 0.73rem; line-height: 1.42; }
      .ssl3d-table { width: 100%; border-collapse: collapse; font-size: 0.73rem; margin-top: 8px; min-width: 620px; }
      .ssl3d-table th, .ssl3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 7px 8px; text-align: left; vertical-align: top; }
      .ssl3d-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
      .ssl3d-tag-sol { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 0.67rem; font-weight: 800; background: #059669; color: #fff; }
      .ssl3d-tag-insol { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 0.67rem; font-weight: 800; background: #dc2626; color: #fff; }
      .ssl3d-tag-hot { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 0.67rem; font-weight: 800; background: #d97706; color: #fff; }
    `;
    document.head.appendChild(s);
  }

  function createWoodRack3D() {
    const group = new THREE.Group();
    group.name = "RakKayuTabungUji";

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72, metalness: 0.05 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78 });

    const base = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.14, 0.80), woodMat);
    base.position.y = 0.07;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    const railF = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.10, 0.14), woodMat);
    railF.position.set(0, 1.08, 0.29);
    railF.castShadow = true;
    group.add(railF);

    const railB = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.10, 0.14), woodMat);
    railB.position.set(0, 1.08, -0.29);
    railB.castShadow = true;
    group.add(railB);

    [-1.32, -0.45, 0.45, 1.32].forEach((px, idx) => {
      const outer = idx === 0 || idx === 3;
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(outer ? 0.14 : 0.08, outer ? 1.12 : 0.10, outer ? 0.72 : 0.56),
        outer ? darkMat : woodMat
      );
      post.position.set(px, outer ? 0.58 : 1.08, 0);
      post.castShadow = true;
      group.add(post);
    });

    const slotX = [-0.88, 0.0, 0.88];
    const plates = slotX.map((sx) => {
      const sign = APP.createLabelSign("—", " ", { width: 0.82, height: 0.32, borderColor: "#38bdf8" });
      sign.mesh.position.set(sx, 0.31, 0.425);
      group.add(sign.mesh);
      return sign;
    });

    function setLabels(salts, accent) {
      plates.forEach((p, idx) => {
        const salt = salts[idx];
        if (!salt) {
          p.mesh.visible = false;
          return;
        }
        p.mesh.visible = true;
        p.setText(salt.formula, salt.name.slice(0, 18), accent || "#38bdf8");
      });
    }

    return { group, slotX, setLabels };
  }

  function createSaltTubeUnit(tagName) {
    const pivot = new THREE.Group();
    const shell = APP.createInvertedTestTube(tagName);
    shell.group.rotation.z = Math.PI;
    shell.group.scale.setScalar(1.16);
    shell.group.position.set(0, 1.915, 0);
    // Sembunyikan turus air dalaman InvertedTestTube dan kawal paras air & pepejal garam sendiri
    shell.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    pivot.add(shell.group);

    // Turus air suling 5.0 cm³ dalam tabung uji
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.1,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    });
    const liqGroup = new THREE.Group();
    const liqBody = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.146, 0.78, 24), liqMat);
    liqBody.position.y = 0.57;
    liqBody.renderOrder = 3;
    liqGroup.add(liqBody);

    const liqDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.146, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      liqMat
    );
    liqDome.position.y = 0.18;
    liqDome.renderOrder = 3;
    liqGroup.add(liqDome);
    liqGroup.visible = false;
    pivot.add(liqGroup);

    // Sampel pepejal / mendakan putih garam di dasar tabung uji
    const solidMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88, metalness: 0.02 });
    const solidGroup = new THREE.Group();
    const solidBase = new THREE.Mesh(
      new THREE.SphereGeometry(0.142, 18, 12, 0, Math.PI * 2, Math.PI * 0.44, Math.PI * 0.56),
      solidMat
    );
    solidBase.position.y = 0.185;
    solidGroup.add(solidBase);
    const solidMound = new THREE.Mesh(new THREE.ConeGeometry(0.136, 0.22, 18), solidMat);
    solidMound.position.y = 0.29;
    solidGroup.add(solidMound);
    solidGroup.renderOrder = 4;
    pivot.add(solidGroup);

    // Zarah hablur salji putih (untuk animasi kacau & pemendakan semula PbCl₂ apabila disejukkan!)
    const flakes = [];
    const fGeo = new THREE.OctahedronGeometry(0.018, 0);
    const fMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.1 });
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(fGeo, fMat);
      m.visible = false;
      m.userData = {
        rx: (Math.sin(i * 2.3) * 0.085),
        rz: (Math.cos(i * 1.9) * 0.085),
        phase: (i / 18)
      };
      m.renderOrder = 5;
      pivot.add(m);
      flakes.push(m);
    }

    function setWaterFraction(frac) {
      const f = Math.max(0, Math.min(1, frac));
      liqGroup.visible = f > 0.02;
      liqBody.scale.set(1, Math.max(0.05, f), 1);
      liqBody.position.y = 0.18 + (0.78 * Math.max(0.05, f)) / 2;
    }

    const whiteCol = new THREE.Color(0xf8fafc);

    function setCloudiness(c01) {
      const c = Math.max(0, Math.min(1, c01));
      liqMat.color.setHex(0xe0f2fe).lerp(whiteCol, c * 0.85);
      liqMat.opacity = 0.36 + c * 0.46;
    }

    function setSolidFraction(frac) {
      const f = Math.max(0, Math.min(1, frac));
      solidGroup.visible = f > 0.03;
      solidGroup.scale.set(0.62 + f * 0.38, 0.28 + f * 0.72, 0.62 + f * 0.38);
    }

    function setFlakes(mode, progress, elapsedSec) {
      flakes.forEach((m, i) => {
        if (mode === "none") {
          m.visible = false;
          return;
        }
        m.visible = true;
        if (mode === "swirl") {
          const ang = elapsedSec * 5.2 + i * 0.7;
          const r = 0.04 + (i % 4) * 0.022;
          m.scale.set(1, 1, 1);
          m.position.set(Math.cos(ang) * r, 0.25 + ((i % 6) / 6) * 0.56, Math.sin(ang) * r);
          m.rotation.set(elapsedSec * 2, i, 0);
        } else if (mode === "snowfall") {
          // Hablur jarum PbCl₂ turun perlahan-lahan semasa penyejukan
          const yFrac = (1 - ((progress * 1.4 + m.userData.phase) % 1));
          m.position.set(m.userData.rx, 0.20 + yFrac * 0.68, m.userData.rz);
          m.scale.set(0.7, 1.7, 0.7);
          m.rotation.set(0.3, elapsedSec + i, 0.2);
        }
      });
    }

    return { pivot, shell, setWaterFraction, setCloudiness, setSolidFraction, setFlakes };
  }

  function mountSaltSolubilityLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="ssl3d-shell"><div class="ssl3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.<span class="bi-en">3D Engine (Three.js) or ApparatusLibrary not found.</span></div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      familyId: "nitrat",
      testedFamilies: {}, // { nitrat: true, ... }
      testedSalts: {},    // { KNO3: true, ... }
      pbcl2HotDone: false,
      activeAnim: "none", // 'none' | 'addStir' | 'hotCool'
      animT: 0,
      tempC: 28,
      feedback: {
        kind: "info",
        title: "Langkah 1: Pilih Kumpulan Anion Garam (Nitrat, Sulfat, Klorida, Karbonat)<span class=\"bi-en\">Step 1: Choose Salt Anion Family (Nitrate, Sulphate, Chloride, Carbonate)</span>",
        text: "Pilih salah satu daripada 4 kumpulan garam di atas untuk menguji kesemua 10 garam KSSM dalam air suling.<span class=\"bi-en\">Select one of the 4 salt families above to test all 10 KSSM salts in distilled water.</span>"
      }
    };

    container.innerHTML = `
      <div class="ssl3d-shell">
        <div class="ssl3d-head">
          <div>
            <span class="ssl3d-pill">Eksperimen 6.5 • T4 Bab 6 • Simulasi 3D (SP 6.9.1) <em class="bi-en-inline">Experiment 6.5 • F4 Ch. 6 • 3D Simulation</em></span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Keterlarutan Garam dalam Air (10 Garam KSSM + Ujian Air Panas PbCl₂)<span class="bi-en">Solubility of Salts in Water (10 KSSM Salts + PbCl₂ Hot Water Test)</span></h3>
          </div>
          <div class="ssl3d-cam-bar">
            <button type="button" class="ssl3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja <em class="bi-en-inline">Bench View</em></button>
            <button type="button" class="ssl3d-cam-btn" data-cam="rack">🧪 Zum Rak Tabung Uji <em class="bi-en-inline">Zoom Test Tube Rack</em></button>
            <button type="button" class="ssl3d-cam-btn" data-cam="burner">🔥 Zum Penunu Bunsen <em class="bi-en-inline">Zoom Bunsen Burner</em></button>
          </div>
        </div>

        <div class="ssl3d-families" id="ssl3dFamBar"></div>

        <div class="ssl3d-grid">
          <div class="ssl3d-stage" id="ssl3dStage">
            <div class="ssl3d-badge-left" id="ssl3dLeftBadge"></div>
            <div class="ssl3d-hud">
              <div style="font-size:0.62rem;color:#7dd3fc;font-weight:800;" id="ssl3dHudK">STATUS UJIAN / TEST STATUS</div>
              <div id="ssl3dHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.88rem;font-weight:800;color:#f8fafc;">Sedia / Ready (28 °C)</div>
            </div>
            <div class="ssl3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • Tambah 5.0 cm³ air suling &amp; kacau bagi semua 4 keluarga garam + uji PbCl₂ dalam air panas <em class="bi-en-inline">Drag to rotate • Scroll/Pinch to zoom • Add 5.0 cm³ distilled water &amp; stir all 4 salt families + test PbCl₂ in hot water</em></div>
          </div>

          <div class="ssl3d-panel">
            <div class="ssl3d-steps" id="ssl3dStepTags"></div>
            <div id="ssl3dFeedback"></div>
            <div class="ssl3d-card" id="ssl3dActionCard"></div>
            <div class="ssl3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.75rem;color:#cbd5e1;">Set semula semua ujian garam <em class="bi-en-inline">Reset all salt tests</em></span>
              <button type="button" id="ssl3dResetBtn" class="ssl3d-btn ssl3d-btn-ghost">🔄 <span>Set Semula <em class="bi-en-inline">Reset</em></span></button>
            </div>
          </div>
        </div>

        <div id="ssl3dSummary"></div>
      </div>
    `;

    const famBar = container.querySelector("#ssl3dFamBar");
    const stageWrap = container.querySelector("#ssl3dStage");
    const leftBadge = container.querySelector("#ssl3dLeftBadge");
    const hudK = container.querySelector("#ssl3dHudK");
    const hudV = container.querySelector("#ssl3dHudV");
    const stepTags = container.querySelector("#ssl3dStepTags");
    const feedbackSlot = container.querySelector("#ssl3dFeedback");
    const actionCard = container.querySelector("#ssl3dActionCard");
    const summarySlot = container.querySelector("#ssl3dSummary");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.022);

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
    controls.minDistance = 2.4;
    controls.maxDistance = 12.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.2, 8.8, 5.6);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    const rack = createWoodRack3D();
    rack.group.position.set(-0.35, 0.0, 0.0);
    scene.add(rack.group);

    const tubes = [0, 1, 2].map((idx) => {
      const tu = createSaltTubeUnit("Garam_" + (idx + 1));
      scene.add(tu.pivot);
      return tu;
    });

    function getTubeHomePos(idx) {
      return new THREE.Vector3(-0.35 + rack.slotX[idx], 0.14, 0.0);
    }

    const washBottle = APP.createWashBottle("Air Suling / Distilled Water");
    const wbHomePos = new THREE.Vector3(-2.45, 0.0, 0.25);
    const wbTargetPos = new THREE.Vector3();
    washBottle.group.position.copy(wbHomePos);
    washBottle.group.rotation.y = Math.PI; // muncung menghala ke kanan (+x) ke arah rak
    scene.add(washBottle.group);

    const glassRod = APP.createGlassRod();
    const rodHomePos = new THREE.Vector3(0.55, 0.04, -0.82);
    const rodLiftPos = new THREE.Vector3();
    glassRod.group.position.copy(rodHomePos);
    glassRod.group.rotation.set(0, 0, Math.PI / 2);
    scene.add(glassRod.group);

    const burner = APP.createBunsenBurner();
    burner.group.scale.setScalar(0.76);
    burner.group.position.set(1.95, 0.0, 0.0);
    scene.add(burner.group);

    // ======================== CRISP 512px 3D STATION LABELS ========================
    const lblWash = APP.createLabelSign("Botol Pencuci / Wash Bottle", "Air Suling / Distilled Water (H₂O)", { width: 1.24, height: 0.34, borderColor: "#38bdf8" });
    lblWash.mesh.position.set(-2.45, 0.18, 1.08);
    lblWash.mesh.rotation.x = -0.26;
    scene.add(lblWash.mesh);

    const lblBurner = APP.createLabelSign("Penunu Bunsen / Bunsen Burner", "Ujian Panas / Hot Test PbCl₂", { width: 1.32, height: 0.34, borderColor: "#fb923c" });
    lblBurner.mesh.position.set(1.95, 0.18, 0.88);
    lblBurner.mesh.rotation.x = -0.26;
    scene.add(lblBurner.mesh);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.76, side: "right" });
    autoHand.register(washBottle.group, {
      offset: [0.0, 0.66, 0.0],
      rot: [0.10, 0.16, -0.06],
      pose: "grip",
      scale: 0.76,
      priority: 3,
      activeFn: () => state.activeAnim === "addStir" && state.animT < 0.45
    });
    autoHand.register(glassRod.group, {
      offset: [0.0, 0.86, 0.0],
      rot: [0.14, 0.12, -0.08],
      pose: "pinch",
      scale: 0.72,
      priority: 4,
      activeFn: () => state.activeAnim === "addStir" && state.animT >= 0.44 && state.animT < 0.96
    });
    autoHand.register(tubes[2].pivot, {
      offset: [0.0, 1.44, 0.0],
      rot: [0.08, 0.16, -0.18],
      pose: "grip",
      scale: 0.74,
      priority: 4,
      activeFn: () => state.activeAnim === "hotCool" && state.animT < 0.62
    });

    // ======================== CAMERA PRESETS ========================
    let camLerp = null;
    function setCameraPreset(key) {
      const p = CAM_PRESETS[key] || CAM_PRESETS.overview;
      camLerp = {
        pos: new THREE.Vector3(...p.pos),
        target: new THREE.Vector3(...p.target),
        t: 0
      };
      container.querySelectorAll(".ssl3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }
    container.querySelectorAll(".ssl3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCameraPreset(btn.dataset.cam));
    });

    // ======================== HELPERS ========================
    function getFamily() {
      return FAMILIES[state.familyId];
    }

    function applyFamilySceneState() {
      const fam = getFamily();
      const tested = !!state.testedFamilies[fam.id];
      rack.setLabels(fam.salts, fam.accent);

      burner.setLit(false);
      washBottle.setSpraying(false);
      washBottle.group.position.copy(wbHomePos);
      washBottle.group.rotation.y = Math.PI;
      glassRod.group.position.copy(rodHomePos);
      glassRod.group.rotation.set(0, 0, Math.PI / 2);
      state.tempC = 28;

      tubes.forEach((tu, idx) => {
        const salt = fam.salts[idx];
        tu.pivot.position.copy(getTubeHomePos(idx));
        tu.pivot.rotation.set(0, 0, 0);
        tu.setFlakes("none", 0, 0);
        if (!salt) {
          tu.pivot.visible = false;
          return;
        }
        tu.pivot.visible = true;
        if (tested) {
          tu.setWaterFraction(1.0);
          tu.setCloudiness(salt.soluble ? 0.0 : 0.14);
          tu.setSolidFraction(salt.soluble ? 0.0 : 1.0);
        } else {
          tu.setWaterFraction(0.0);
          tu.setCloudiness(0.0);
          tu.setSolidFraction(1.0);
        }
      });
    }

    function selectFamily(fid) {
      if (state.activeAnim !== "none" || !FAMILIES[fid]) return;
      state.familyId = fid;
      applyFamilySceneState();
      const fam = getFamily();
      const tested = !!state.testedFamilies[fid];
      if (!tested) {
        state.feedback = {
          kind: "info",
          title: `Langkah 2 (${fam.name}): Tambah 5.0 cm³ Air Suling & Kacau<span class="bi-en">Step 2 (${fam.nameEn}): Add 5.0 cm³ Distilled Water & Stir</span>`,
          text: `Sampel pepejal putih (${fam.salts.map((s) => s.formula).join(", ")}) sedia dalam rak. Klik butang untuk menambah 5.0 cm³ air suling dan mengacau dengan rod kaca.<span class="bi-en">White solid samples (${fam.salts.map((s) => s.formula).join(", ")}) are ready on the rack. Click the button to add 5.0 cm³ distilled water and stir with a glass rod.</span>`
        };
      } else if (fid === "klorida" && !state.pbcl2HotDone) {
        state.feedback = {
          kind: "warn",
          title: "Langkah 3 (Ujian Khas Air Panas): Panaskan Tabung Uji PbCl₂!<span class=\"bi-en\">Step 3 (Special Hot Water Test): Heat the PbCl₂ Test Tube!</span>",
          text: "PbCl₂ kekal mendap putih dalam air sejuk. Klik butang Panaskan PbCl₂ di atas Penunu Bunsen untuk memerhatikan sifat uniknya dalam air panas dan semasa disejukkan.<span class=\"bi-en\">PbCl₂ remains as a white precipitate in cold water. Click the Heat PbCl₂ button over the Bunsen Burner to observe its unique property in hot water and upon cooling.</span>"
        };
      } else {
        state.feedback = {
          kind: "success",
          title: `Keputusan ${fam.name} Direkodkan<span class="bi-en">${fam.nameEn} Results Recorded</span>`,
          text: `${fam.rule}<span class="bi-en">${fam.ruleEn}</span>`
        };
      }
      renderUI();
    }

    function startAddAndStir() {
      if (state.activeAnim !== "none") return;
      const fam = getFamily();
      state.activeAnim = "addStir";
      state.animT = 0.001;
      setCameraPreset("rack");
      state.feedback = {
        kind: "info",
        title: `Menambah 5.0 cm³ Air Suling & Mengacau (${fam.short})...<span class="bi-en">Adding 5.0 cm³ Distilled Water & Stirring (${fam.shortEn})...</span>`,
        text: "Memerhatikan sama ada garam melarut sepenuhnya menjadi larutan tidak berwarna atau kekal mendap sebagai baki putih di dasar tabung uji.<span class=\"bi-en\">Observing whether the salt dissolves completely to form a colourless solution or remains settled as a white residue at the bottom of the test tube.</span>"
      };
      renderUI();
    }

    let hotCamStage = 0;

    function startPbCl2HotCool() {
      if (state.activeAnim !== "none") return;
      if (state.familyId !== "klorida") {
        state.familyId = "klorida";
        applyFamilySceneState();
      }
      if (!state.testedFamilies.klorida) return;
      state.activeAnim = "hotCool";
      state.animT = 0.001;
      hotCamStage = 0;
      burner.setLit(true);
      autoHand.pulse(burner.group, 0.95, { offset: [0.20, 0.34, 0.12], rot: [0.14, 0.24, -0.08], pose: "press", scale: 0.72 });
      setCameraPreset("burner");
      state.feedback = {
        kind: "warn",
        title: "Langkah 3: Memanaskan Mendakan Putih PbCl₂ atas Penunu Bunsen...<span class=\"bi-en\">Step 3: Heating White Precipitate PbCl₂ over the Bunsen Burner...</span>",
        text: "Perhatikan mendakan putih PbCl₂ melarut apabila air menjadi panas (~95 °C), kemudian termendak semula sebagai hablur putih apabila disejukkan!<span class=\"bi-en\">Observe the white PbCl₂ precipitate dissolving as the water gets hot (~95 °C), then re-precipitating as white crystals upon cooling!</span>"
      };
      renderUI();
    }

    function resetAll() {
      state.activeAnim = "none";
      state.animT = 0;
      state.testedFamilies = {};
      state.testedSalts = {};
      state.pbcl2HotDone = false;
      state.familyId = "nitrat";
      applyFamilySceneState();
      setCameraPreset("overview");
      state.feedback = {
        kind: "info",
        title: "Langkah 1: Pilih Kumpulan Anion Garam<span class=\"bi-en\">Step 1: Choose Salt Anion Family</span>",
        text: "Semua ujian telah diset semula. Mulakan dengan kumpulan Nitrat atau mana-mana kumpulan garam.<span class=\"bi-en\">All tests have been reset. Start with the Nitrate family or any salt family.</span>"
      };
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const fam = getFamily();
      const testedCount = Object.keys(state.testedSalts).length;
      const famTested = !!state.testedFamilies[fam.id];
      const busy = state.activeAnim !== "none";

      famBar.innerHTML = FAMILY_ORDER.map((fid) => {
        const f = FAMILIES[fid];
        const done = !!state.testedFamilies[fid] && (fid !== "klorida" || state.pbcl2HotDone);
        const partial = !!state.testedFamilies[fid] && fid === "klorida" && !state.pbcl2HotDone;
        return `
          <button type="button" class="ssl3d-fam-btn ${state.familyId === fid ? "active" : ""} ${done ? "done" : ""}" data-fam="${fid}">
            <span>${f.short} <em class="bi-en-inline">${f.shortEn}</em> ${done ? "✅" : partial ? "🔥" : ""}</span>
            <span class="ssl3d-fam-sub">${f.salts.map((s) => s.formula).join(" • ")}</span>
          </button>
        `;
      }).join("");

      famBar.querySelectorAll(".ssl3d-fam-btn").forEach((b) => {
        b.addEventListener("click", () => selectFamily(b.dataset.fam));
      });

      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">${fam.name} <em class="bi-en-inline">${fam.nameEn}</em></div>
        <div style="font-size:0.67rem;color:#7dd3fc;">Kemajuan: ${testedCount}/10 garam diuji ${state.pbcl2HotDone ? "• Ujian Panas PbCl₂ ✅" : ""} <em class="bi-en-inline">Progress: ${testedCount}/10 salts tested ${state.pbcl2HotDone ? "• PbCl₂ Hot Test ✅" : ""}</em></div>
      `;

      const l1 = "done";
      const l2 = famTested ? "done" : "active";
      const l3 = state.pbcl2HotDone ? "done" : (state.testedFamilies.klorida ? "active" : "");
      const l4 = testedCount === 10 && state.pbcl2HotDone ? "done" : (testedCount > 0 ? "active" : "");
      stepTags.innerHTML = `
        <div class="ssl3d-step-tag ${l1}">L1: Pilih Anion <em class="bi-en-inline">S1: Choose Anion</em></div>
        <div class="ssl3d-step-tag ${l2}">L2: Air &amp; Kacau <em class="bi-en-inline">S2: Water &amp; Stir</em></div>
        <div class="ssl3d-step-tag ${l3}">L3: Panas PbCl₂ <em class="bi-en-inline">S3: Heat PbCl₂</em></div>
        <div class="ssl3d-step-tag ${l4}">L4: Jadual <em class="bi-en-inline">S4: Table</em></div>
      `;

      feedbackSlot.innerHTML = `
        <div class="ssl3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      const nextUntestedFam = FAMILY_ORDER.find((fid) => !state.testedFamilies[fid]);
      const showHotBtn = fam.id === "klorida" && famTested;

      actionCard.innerHTML = `
        <h4>Prosedur Ujian: ${fam.name}<span class="bi-en">Test Procedure: ${fam.nameEn}</span></h4>
        <div class="ssl3d-btn-stack">
          <button type="button" id="ssl3dBtnStir" class="ssl3d-btn ${famTested ? "ssl3d-btn-primary" : "ssl3d-btn-blue"}" ${busy || famTested ? "disabled" : ""}>
            <span>${famTested ? "✅" : "💧"} Langkah 2: Tambah 5.0 cm³ Air Suling &amp; Kacau Rod Kaca <em class="bi-en-inline">Step 2: Add 5.0 cm³ Distilled Water &amp; Stir with Glass Rod</em></span>
          </button>
          ${showHotBtn ? `
            <button type="button" id="ssl3dBtnHot" class="ssl3d-btn ${state.pbcl2HotDone ? "ssl3d-btn-primary" : "ssl3d-btn-flame"}" ${busy ? "disabled" : ""}>
              ${state.pbcl2HotDone ? "<span>🔁 Ulang Ujian Air Panas &amp; Penyejukan PbCl₂ <em class=\"bi-en-inline\">Repeat PbCl₂ Hot Water &amp; Cooling Test</em></span>" : "<span>🔥 Langkah 3: Panaskan Mendakan PbCl₂ (Ujian Air Panas) <em class=\"bi-en-inline\">Step 3: Heat PbCl₂ Precipitate (Hot Water Test)</em></span>"}
            </button>
          ` : ""}
        </div>
        ${famTested ? `
          <ul class="ssl3d-obs-list">
            ${fam.salts.map((s) => `
              <li>
                <strong>${s.formula} (${s.name} <em class="bi-en-inline">${s.nameEn}</em>):</strong>
                ${s.soluble
                  ? `<span class="ssl3d-tag-sol">Terlarutkan <em class="bi-en-inline">Soluble</em></span>`
                  : (s.hotSoluble
                      ? `<span class="ssl3d-tag-hot">Larut Air Panas Sahaja <em class="bi-en-inline">Soluble in Hot Water Only</em></span>`
                      : `<span class="ssl3d-tag-insol">Tak Terlarutkan <em class="bi-en-inline">Insoluble</em></span>`)}
                <div style="margin-top:3px;color:#cbd5e1;">${s.hotSoluble && state.pbcl2HotDone ? `${s.obsHot}<span class="bi-en">${s.obsHotEn}</span>` : `${s.obsCold}<span class="bi-en">${s.obsColdEn}</span>`}</div>
              </li>
            `).join("")}
          </ul>
        ` : `<p style="margin-top:8px;">Tambahkan 5.0 cm³ air suling ke dalam setiap tabung uji berisi pepejal garam ${fam.short.toLowerCase()} dan kacau dengan rod kaca.<span class="bi-en">Add 5.0 cm³ of distilled water into each test tube containing solid ${fam.shortEn.toLowerCase()} salt and stir with a glass rod.</span></p>`}
        ${famTested && (fam.id !== "klorida" || state.pbcl2HotDone) && nextUntestedFam ? `
          <div class="ssl3d-btn-stack">
            <button type="button" id="ssl3dNextFam" class="ssl3d-btn ssl3d-btn-blue">
              <span>➡️ Uji Kumpulan Seterusnya: ${FAMILIES[nextUntestedFam].name} <em class="bi-en-inline">Test Next Family: ${FAMILIES[nextUntestedFam].nameEn}</em></span>
            </button>
          </div>
        ` : ""}
      `;

      actionCard.querySelector("#ssl3dBtnStir").addEventListener("click", startAddAndStir);
      const hotBtn = actionCard.querySelector("#ssl3dBtnHot");
      if (hotBtn) hotBtn.addEventListener("click", startPbCl2HotCool);
      const nextBtn = actionCard.querySelector("#ssl3dNextFam");
      if (nextBtn) nextBtn.addEventListener("click", () => selectFamily(nextUntestedFam));

      // Langkah 4: Jadual Pengelasan Keterlarutan Garam + Mnemonik ANAK / PAH / PBA
      if (testedCount > 0) {
        const rows = ALL_SALTS.map((s) => {
          const done = !!state.testedSalts[s.id];
          const isPbCl2Hot = s.id === "PbCl2" && state.pbcl2HotDone;
          const badge = !done
            ? `<em>Belum diuji <em class="bi-en-inline">Not tested</em></em>`
            : s.soluble
              ? `<span class="ssl3d-tag-sol">Garam Terlarutkan <em class="bi-en-inline">Soluble Salt</em></span>`
              : s.hotSoluble
                ? `<span class="ssl3d-tag-hot">Tak Terlarutkan (Sejuk) • Larut Air Panas <em class="bi-en-inline">Insoluble (Cold) • Soluble in Hot Water</em></span>`
                : `<span class="ssl3d-tag-insol">Garam Tak Terlarutkan <em class="bi-en-inline">Insoluble Salt</em></span>`;
          const famObj = FAMILIES[s.familyId];
          return `
            <tr style="${done ? "" : "opacity:0.45;"}">
              <td><strong>${s.formula}</strong><br/><span style="font-size:0.67rem;color:#94a3b8;">${s.name} <em class="bi-en-inline">${s.nameEn}</em></span></td>
              <td>${s.familyName}<span class="bi-en">${famObj.shortEn}</span></td>
              <td>${done ? (isPbCl2Hot ? `${s.obsHot}<span class="bi-en">${s.obsHotEn}</span>` : `${s.obsCold}<span class="bi-en">${s.obsColdEn}</span>`) : "<em>—</em>"}</td>
              <td>${badge}</td>
            </tr>
          `;
        }).join("");

        summarySlot.innerHTML = `
          <div class="ssl3d-summary">
            <strong style="color:#6ee7b7;font-size:0.92rem;">📋 Langkah 4: Jadual Pengelasan Keterlarutan Garam dalam Air (${testedCount}/10 Garam)<span class="bi-en">Step 4: Classification Table of Salt Solubility in Water (${testedCount}/10 Salts)</span></strong>
            <div class="ssl3d-mnem-grid">
              <div class="ssl3d-mnem-box" style="border-color:rgba(16,185,129,0.5);">
                <strong style="color:#6ee7b7;">✅ Mnemonik ANAK (Sentiasa Larut) <em class="bi-en-inline">ANAK Mnemonic (Always Soluble)</em></strong><br/>
                Semua garam <strong>A</strong>mmonium (NH₄⁺), <strong>N</strong>atrium (Na⁺), <strong>A</strong>sid/Nitrat (NO₃⁻), dan <strong>K</strong>alium (K⁺) adalah <strong>terlarutkan</strong> dalam air (termasuk Na₂CO₃, K₂CO₃, (NH₄)₂CO₃).<span class="bi-en">All <strong>A</strong>mmonium (NH₄⁺), Sodium (<strong>N</strong>a⁺), Nitrate (NO₃⁻), and Potassium (<strong>K</strong>⁺) salts are <strong>soluble</strong> in water (including Na₂CO₃, K₂CO₃, (NH₄)₂CO₃).</span>
              </div>
              <div class="ssl3d-mnem-box" style="border-color:rgba(245,158,11,0.5);">
                <strong style="color:#fde68a;">⚠️ Mnemonik PAH (Klorida Tak Larut) <em class="bi-en-inline">PAH Mnemonic (Insoluble Chlorides)</em></strong><br/>
                Semua klorida larut KECUALI <strong>P</strong>bCl₂, <strong>A</strong>gCl, <strong>H</strong>g₂Cl₂.<br/>
                <em>Nota Khas KSSM:</em> <strong>PbCl₂</strong> (putih) &amp; <strong>PbI₂</strong> (kuning) <strong>melarut dalam air panas dan termendak semula apabila disejukkan!</strong><span class="bi-en">All chlorides are soluble EXCEPT <strong>P</strong>bCl₂, <strong>A</strong>gCl, <strong>H</strong>g₂Cl₂. <em>KSSM Special Note:</em> <strong>PbCl₂</strong> (white) &amp; <strong>PbI₂</strong> (yellow) <strong>dissolve in hot water and re-precipitate upon cooling!</strong></span>
              </div>
              <div class="ssl3d-mnem-box" style="border-color:rgba(167,139,250,0.5);">
                <strong style="color:#ddd6fe;">⚠️ Mnemonik PBA / PBCa (Sulfat Tak Larut) <em class="bi-en-inline">PBA / PBCa Mnemonic (Insoluble Sulphates)</em></strong><br/>
                Semua sulfat larut KECUALI <strong>P</strong>bSO₄, <strong>B</strong>aSO₄, dan <strong>Ca</strong>SO₄ (sedikit larut). Semua karbonat tidak larut kecuali Na₂CO₃, K₂CO₃, (NH₄)₂CO₃.<span class="bi-en">All sulphates are soluble EXCEPT <strong>P</strong>bSO₄, <strong>B</strong>aSO₄, and <strong>Ca</strong>SO₄ (slightly soluble). All carbonates are insoluble except Na₂CO₃, K₂CO₃, (NH₄)₂CO₃.</span>
              </div>
            </div>
            <table class="ssl3d-table">
              <thead>
                <tr>
                  <th>Garam<span class="bi-en">Salt</span></th>
                  <th>Kumpulan Anion<span class="bi-en">Anion Family</span></th>
                  <th>Pemerhatian dalam Air Suling (5.0 cm³)<span class="bi-en">Observation in Distilled Water (5.0 cm³)</span></th>
                  <th>Pengelasan Keterlarutan<span class="bi-en">Solubility Classification</span></th>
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

    container.querySelector("#ssl3dResetBtn").addEventListener("click", resetAll);

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const fam = getFamily();
      burner.updateFlame(elapsed);

      // Animasi Langkah 2: Tambah 5.0 cm³ air suling & kacau setiap tabung dalam keluarga aktif
      if (state.activeAnim === "addStir") {
        state.animT = Math.min(1, state.animT + dt * 0.28);
        const p = state.animT;
        const count = fam.salts.length;

        if (p < 0.44) {
          // Sembur air suling dari hadapan rak (z = +0.58) dengan sudut menghala ke mulut tabung (hp.x, 2.07, 0.0)
          const kAll = p / 0.44;
          const idx = Math.min(count - 1, Math.floor(kAll * count));
          const localK = (kAll * count) - idx;
          const hp = getTubeHomePos(idx);
          wbTargetPos.set(hp.x - 0.88, 1.02, 0.58);
          washBottle.group.position.lerp(wbTargetPos, 0.22);
          washBottle.group.rotation.y += ((Math.PI + 0.58) - washBottle.group.rotation.y) * 0.22;
          washBottle.setSpraying(localK > 0.18 && localK < 0.88);
          for (let i = 0; i < count; i++) {
            if (i < idx) tubes[i].setWaterFraction(1.0);
            else if (i === idx) tubes[i].setWaterFraction(Math.min(1, localK * 1.15));
          }
          hudK.textContent = "LANGKAH 2 • AIR SULING / STEP 2 • DISTILLED WATER";
          hudV.textContent = `Isi / Fill 5.0 cm³ (${fam.salts[idx].formula})`;
        } else if (p < 0.92) {
          washBottle.setSpraying(false);
          washBottle.group.position.lerp(wbHomePos, 0.18);
          washBottle.group.rotation.y += (Math.PI - washBottle.group.rotation.y) * 0.18;
          const kAll = (p - 0.44) / 0.48;
          const idx = Math.min(count - 1, Math.floor(kAll * count));
          const localK = (kAll * count) - idx;
          const hp = getTubeHomePos(idx);
          const ang = localK * Math.PI * 8;
          glassRod.group.rotation.set(0, 0, -0.05);
          if (localK < 0.12) {
            const u = localK / 0.12;
            glassRod.group.position.set(hp.x, 2.18 - u * 1.82, 0.0);
          } else if (localK < 0.88) {
            glassRod.group.position.set(hp.x + Math.cos(ang) * 0.045, 0.36, Math.sin(ang) * 0.045);
          } else {
            const u = (localK - 0.88) / 0.12;
            glassRod.group.position.set(hp.x, 0.36 + u * 1.82, 0.0);
          }

          for (let i = 0; i < count; i++) {
            const salt = fam.salts[i];
            tubes[i].setWaterFraction(1.0);
            if (i < idx) {
              tubes[i].setSolidFraction(salt.soluble ? 0.0 : 1.0);
              tubes[i].setCloudiness(salt.soluble ? 0.0 : 0.14);
              tubes[i].setFlakes("none", 0, elapsed);
            } else if (i === idx) {
              if (salt.soluble) {
                tubes[i].setSolidFraction(Math.max(0, 1 - localK * 1.25));
                tubes[i].setCloudiness(Math.sin(localK * Math.PI) * 0.25);
                tubes[i].setFlakes(localK < 0.75 ? "swirl" : "none", localK, elapsed);
              } else {
                tubes[i].setSolidFraction(1.0);
                tubes[i].setCloudiness(0.45 * Math.sin(localK * Math.PI) + 0.14);
                tubes[i].setFlakes("swirl", localK, elapsed);
              }
            }
          }
          hudK.textContent = "MENGACAU ROD KACA / STIRRING GLASS ROD";
          hudV.textContent = fam.salts[idx].formula;
        } else {
          // Angkat rod kaca ke y = 2.18 dahulu sebelum memutar mendatar dan kembali ke belakang rak
          const rk = (p - 0.92) / 0.08;
          const lastHp = getTubeHomePos(count - 1);
          rodLiftPos.set(lastHp.x, 2.18, 0.0);
          if (rk < 0.30) {
            const u = rk / 0.30;
            glassRod.group.rotation.set(0, 0, -0.05);
            glassRod.group.position.set(lastHp.x, Math.max(glassRod.group.position.y, 0.36 + u * 1.82), 0.0);
          } else {
            const mk = (rk - 0.30) / 0.70;
            glassRod.group.position.lerpVectors(rodLiftPos, rodHomePos, mk);
            glassRod.group.rotation.set(0, 0, -0.05 + mk * (Math.PI / 2 + 0.05));
          }
          washBottle.group.position.lerp(wbHomePos, 0.25);
          washBottle.group.rotation.y += (Math.PI - washBottle.group.rotation.y) * 0.25;
          fam.salts.forEach((s, i) => {
            tubes[i].setWaterFraction(1.0);
            tubes[i].setSolidFraction(s.soluble ? 0.0 : 1.0);
            tubes[i].setCloudiness(s.soluble ? 0.0 : 0.14);
            tubes[i].setFlakes("none", 0, elapsed);
          });
          if (p >= 1) {
            glassRod.group.position.copy(rodHomePos);
            glassRod.group.rotation.set(0, 0, Math.PI / 2);
            washBottle.group.position.copy(wbHomePos);
            washBottle.group.rotation.y = Math.PI;
            state.activeAnim = "none";
            state.testedFamilies[fam.id] = true;
            fam.salts.forEach((s) => { state.testedSalts[s.id] = true; });
            if (fam.id === "klorida" && !state.pbcl2HotDone) {
              state.feedback = {
                kind: "warn",
                title: "Keputusan Klorida (Air Sejuk): NaCl Larut; AgCl & PbCl₂ Tak Larut!<span class=\"bi-en\">Chloride Results (Cold Water): NaCl Soluble; AgCl & PbCl₂ Insoluble!</span>",
                text: "Sekarang jalankan Langkah 3 (Ujian Khas Air Panas) pada tabung uji PbCl₂ menggunakan Penunu Bunsen untuk melihat sifat unik PbCl₂.<span class=\"bi-en\">Now run Step 3 (Special Hot Water Test) on the PbCl₂ test tube using the Bunsen Burner to observe the unique property of PbCl₂.</span>"
              };
            } else {
              state.feedback = {
                kind: "success",
                title: `Selesai Menguji ${fam.name}!<span class="bi-en">Finished Testing ${fam.nameEn}!</span>`,
                text: `${fam.rule} Jadual pengelasan Langkah 4 di bawah telah dikemas kini secara automatik.<span class="bi-en">${fam.ruleEn} The Step 4 classification table below has been automatically updated.</span>`
              };
            }
            renderUI();
          }
        }
      }

      // Animasi Langkah 3: Panaskan PbCl₂ atas Penunu Bunsen (melarut) → Sejukkan (termendak semula!)
      if (state.activeAnim === "hotCool") {
        state.animT = Math.min(1, state.animT + dt * 0.15);
        const p = state.animT;
        const pbTube = tubes[2]; // PbCl2 ialah indeks 2 dalam keluarga klorida
        const homePos = getTubeHomePos(2);
        const heatPos = new THREE.Vector3(1.95, 1.56, 0.0);

        if (p < 0.14) {
          // Angkat tabung PbCl2 ke atas Penunu Bunsen (lengkung tinggi 1.48 melepasi tiang rak kayu y = 1.14)
          const k = p / 0.14;
          pbTube.pivot.position.lerpVectors(homePos, heatPos, k);
          pbTube.pivot.position.y += Math.sin(k * Math.PI) * 1.48;
          pbTube.pivot.rotation.z = -k * 0.24;
          state.tempC = 28 + k * 14;
          hudK.textContent = "UJIAN AIR PANAS / HOT WATER TEST • PbCl₂";
          hudV.textContent = `Memanaskan / Heating (${Math.round(state.tempC)} °C)`;
        } else if (p < 0.48) {
          // Pemanasan: suhu naik 42 -> 95 °C, mendakan putih PbCl₂ melarut sepenuhnya!
          const k = (p - 0.14) / 0.34;
          pbTube.pivot.position.set(
            heatPos.x + Math.sin(elapsed * 5.0) * 0.08,
            heatPos.y + Math.cos(elapsed * 3.8) * 0.035,
            0.0
          );
          pbTube.pivot.rotation.z = -0.24 + Math.sin(elapsed * 4.2) * 0.04;
          state.tempC = 42 + k * 53;
          pbTube.setSolidFraction(Math.max(0, 1 - k * 1.12));
          pbTube.setCloudiness(0.14 * (1 - k));
          pbTube.setFlakes(k < 0.72 ? "swirl" : "none", k, elapsed);
          hudK.textContent = "PbCl₂ MELARUT / DISSOLVES IN HOT WATER!";
          hudV.textContent = `${Math.round(state.tempC)} °C (Jernih / Clear)`;
        } else if (p < 0.62) {
          // Padamkan api & kembalikan tabung PbCl₂ jernih ke rak untuk disejukkan
          burner.setLit(false);
          if (hotCamStage < 1) {
            hotCamStage = 1;
            setCameraPreset("rack");
          }
          const k = (p - 0.48) / 0.14;
          pbTube.pivot.position.lerpVectors(heatPos, homePos, k);
          pbTube.pivot.position.y += Math.sin(k * Math.PI) * 1.48;
          pbTube.pivot.rotation.z = -0.24 * (1 - k);
          pbTube.setSolidFraction(0);
          pbTube.setCloudiness(0);
          pbTube.setFlakes("none", 0, elapsed);
          state.tempC = 95 - k * 15;
          hudK.textContent = "MENYEJUKKAN / COOLING PbCl₂ SOLUTION";
          hudV.textContent = `${Math.round(state.tempC)} °C`;
        } else if (p < 1.0) {
          // Penyejukan: suhu turun 80 -> 28 °C, hablur putih PbCl₂ termendak semula seperti salji!
          const k = (p - 0.62) / 0.38;
          pbTube.pivot.position.copy(homePos);
          pbTube.pivot.rotation.set(0, 0, 0);
          state.tempC = 80 - k * 52;
          pbTube.setSolidFraction(Math.min(1, k * 1.08));
          pbTube.setCloudiness(Math.sin(k * Math.PI) * 0.45 + k * 0.14);
          pbTube.setFlakes(k < 0.92 ? "snowfall" : "none", k, elapsed);
          hudK.textContent = "TERMENDAK SEMULA / RE-PRECIPITATES (SEJUK / COLD)!";
          hudV.textContent = `${Math.round(state.tempC)} °C (Hablur / Crystals PbCl₂)`;
        }

        if (p >= 1) {
          state.activeAnim = "none";
          state.pbcl2HotDone = true;
          state.tempC = 28;
          burner.setLit(false);
          pbTube.pivot.position.copy(homePos);
          pbTube.pivot.rotation.set(0, 0, 0);
          pbTube.setSolidFraction(1.0);
          pbTube.setCloudiness(0.14);
          pbTube.setFlakes("none", 0, elapsed);
          state.feedback = {
            kind: "success",
            title: "Ujian Khas PbCl₂ Selesai: Larut dalam Air Panas, Termendak Semula Apabila Sejuk!<span class=\"bi-en\">Special PbCl₂ Test Complete: Dissolves in Hot Water, Re-precipitates When Cold!</span>",
            text: "PbCl₂(p) melarut sepenuhnya apabila dipanaskan (~95 °C) dan termendak semula sebagai hablur jarum putih apabila disejukkan. Nota SPM: PbI₂ (mendakan kuning) juga mempunyai sifat unik yang sama!<span class=\"bi-en\">PbCl₂(s) dissolves completely when heated (~95 °C) and re-precipitates as white needle-like crystals upon cooling. SPM Note: PbI₂ (yellow precipitate) shares this same unique property!</span>"
          };
          renderUI();
        }
      }

      if (state.activeAnim === "none") {
        hudK.textContent = `KELUARGA ${fam.short.toUpperCase()} / ${fam.shortEn.toUpperCase()} FAMILY`;
        hudV.textContent = state.testedFamilies[fam.id] ? `Selesai / Done (${Math.round(state.tempC)} °C)` : `Sedia / Ready (${Math.round(state.tempC)} °C)`;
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

    selectFamily("nitrat");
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

  global.KIMIA_SALT_SOLUBILITY_3D = {
    mountSaltSolubilityLab3D
  };
})(window);
