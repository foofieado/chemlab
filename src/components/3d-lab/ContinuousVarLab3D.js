/* ==========================================================================
   Mutiara ChemLab — Simulasi 3D Amali Wajib T4 Bab 6 (SP 6.9.4 • Eksperimen 6.6)
   Pembinaan Persamaan Ion melalui Kaedah Perubahan Berterusan (PbI₂)
   Guna semula radas terus daripada ApparatusLibrary (sifar fail .glb):
     InvertedTestTube (7 tabung uji sama saiz dalam rak 7 slot),
     Burette (2 buret: Pb(NO₃)₂ 0.5 M & KI 1.0 M), RetortStand, Ruler,
     DropletMesh, LabBench, StudioEnvironment.
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  const APP = global.KIMIA_APPARATUS_3D;

  const TUBES_DATA = [
    { num: 1, pbVol: 5.0, kiVol: 1.0, waterVol: 6.0, heightCm: 0.6 },
    { num: 2, pbVol: 5.0, kiVol: 2.0, waterVol: 5.0, heightCm: 1.2 },
    { num: 3, pbVol: 5.0, kiVol: 3.0, waterVol: 4.0, heightCm: 1.8 },
    { num: 4, pbVol: 5.0, kiVol: 4.0, waterVol: 3.0, heightCm: 2.4 },
    { num: 5, pbVol: 5.0, kiVol: 5.0, waterVol: 2.0, heightCm: 3.0 }, // Titik Kesetaraan
    { num: 6, pbVol: 5.0, kiVol: 6.0, waterVol: 1.0, heightCm: 3.0 },
    { num: 7, pbVol: 5.0, kiVol: 7.0, waterVol: 0.0, heightCm: 3.0 }
  ];

  const CM_SCALE = 0.24; // 1.0 cm = 0.24 unit dunia (3.0 cm = 0.72 unit)

  const CAM_PRESETS = {
    overview: { pos: [0.0, 2.75, 7.95], target: [0.0, 1.78, 0.0] },
    burettes: { pos: [0.0, 3.55, 6.25], target: [0.0, 3.15, -0.50] },
    tubes: { pos: [0.0, 1.18, 4.15], target: [0.0, 0.72, 0.45] },
    ruler: { pos: [0.0, 0.92, 2.55], target: [0.0, 0.68, 0.55] }
  };

  function injectStyles() {
    if (document.getElementById("cv3d-styles")) return;
    const s = document.createElement("style");
    s.id = "cv3d-styles";
    s.textContent = `
      .cv3d-shell { background: linear-gradient(160deg,#0b1324 0%,#111c33 55%,#0f172a 100%); border: 1px solid rgba(250,204,21,0.38); border-radius: 18px; padding: 16px; color: #e2e8f0; box-shadow: 0 18px 42px rgba(2,6,23,0.48); }
      .cv3d-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
      .cv3d-pill { font-size: 0.71rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: rgba(250,204,21,0.2); border: 1px solid rgba(250,204,21,0.52); color: #fef08a; }
      .cv3d-cam-bar { display: flex; flex-wrap: wrap; gap: 6px; }
      .cv3d-cam-btn { background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); border-radius: 9px; padding: 6px 10px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
      .cv3d-cam-btn.active { background: linear-gradient(135deg,#d97706,#eab308); border-color: #fef08a; color: #0f172a; }
      .cv3d-grid { display: grid; grid-template-columns: minmax(0,1.34fr) minmax(320px,1fr); gap: 14px; align-items: start; }
      @media (max-width:960px){ .cv3d-grid { grid-template-columns: 1fr; } }
      .cv3d-stage { position: relative; width: 100%; height: 470px; border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 24%,#1e3354 0%,#0b1324 100%); border: 1px solid rgba(148,163,184,0.28); touch-action: none; }
      .cv3d-stage canvas { width: 100% !important; height: 100% !important; display: block; }
      .cv3d-hud { position: absolute; top: 10px; right: 10px; z-index: 5; background: rgba(15,23,42,0.92); border: 1px solid rgba(250,204,21,0.5); border-radius: 10px; padding: 7px 11px; text-align: right; pointer-events: none; max-width: 230px; }
      .cv3d-badge-left { position: absolute; top: 10px; left: 10px; z-index: 5; background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.42); border-radius: 10px; padding: 6px 10px; font-size: 0.72rem; pointer-events: none; }
      .cv3d-hint { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 4; background: rgba(15,23,42,0.82); border: 1px solid rgba(148,163,184,0.24); border-radius: 8px; padding: 5px 10px; font-size: 0.7rem; color: #cbd5e1; pointer-events: none; }
      .cv3d-panel { display: flex; flex-direction: column; gap: 10px; }
      .cv3d-card { background: rgba(15,23,42,0.88); border: 1px solid rgba(148,163,184,0.25); border-radius: 13px; padding: 13px; }
      .cv3d-card h4 { margin: 0 0 6px 0; font-size: 0.9rem; color: #f8fafc; }
      .cv3d-steps { display: grid; grid-template-columns: repeat(5,1fr); gap: 4px; }
      .cv3d-step-tag { text-align: center; font-size: 0.62rem; font-weight: 800; padding: 5px 3px; border-radius: 7px; background: rgba(30,41,59,0.82); color: #94a3b8; border: 1px solid rgba(148,163,184,0.22); }
      .cv3d-step-tag.active { background: rgba(250,204,21,0.22); color: #fef08a; border-color: rgba(250,204,21,0.62); }
      .cv3d-step-tag.done { background: rgba(16,185,129,0.18); color: #6ee7b7; border-color: rgba(52,211,153,0.52); }
      .cv3d-btn { border: none; border-radius: 10px; padding: 9px 11px; font-weight: 800; font-size: 0.77rem; cursor: pointer; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
      .cv3d-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .cv3d-btn-primary { background: linear-gradient(135deg,#059669,#10b981); color: #fff; }
      .cv3d-btn-blue { background: linear-gradient(135deg,#0284c7,#2563eb); color: #fff; }
      .cv3d-btn-amber { background: linear-gradient(135deg,#d97706,#f59e0b); color: #fff; }
      .cv3d-btn-ghost { width: auto; background: rgba(30,41,59,0.92); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32); padding: 6px 10px; font-size: 0.73rem; }
      .cv3d-btn-stack { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
      .cv3d-tube-pills { display: grid; grid-template-columns: repeat(7,1fr); gap: 4px; margin-top: 8px; }
      .cv3d-tpill { background: rgba(30,41,59,0.85); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); border-radius: 7px; padding: 5px 2px; font-size: 0.68rem; font-weight: 800; cursor: pointer; text-align: center; }
      .cv3d-tpill.active { background: #eab308; color: #0f172a; border-color: #fef08a; }
      .cv3d-tpill.measured { border-color: #34d399; color: #6ee7b7; }
      .cv3d-tpill.active.measured { color: #0f172a; }
      .cv3d-alert { border-radius: 10px; padding: 9px 11px; font-size: 0.76rem; line-height: 1.46; }
      .cv3d-alert.info { background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.42); color: #bae6fd; }
      .cv3d-alert.success { background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.48); color: #a7f3d0; }
      .cv3d-alert.warn { background: rgba(245,158,11,0.16); border: 1px solid rgba(251,191,36,0.52); color: #fde68a; }
      .cv3d-summary { margin-top: 14px; background: rgba(9,15,30,0.92); border: 1px solid rgba(250,204,21,0.45); border-radius: 14px; padding: 14px; }
      .cv3d-plot-grid { display: grid; grid-template-columns: minmax(290px,1.15fr) minmax(280px,1fr); gap: 14px; align-items: start; margin-top: 10px; }
      @media (max-width:860px){ .cv3d-plot-grid { grid-template-columns: 1fr; } }
      .cv3d-svg-wrap { background: rgba(15,23,42,0.9); border: 1px solid rgba(148,163,184,0.28); border-radius: 12px; padding: 10px; }
      .cv3d-table { width: 100%; border-collapse: collapse; font-size: 0.71rem; }
      .cv3d-table th, .cv3d-table td { border: 1px solid rgba(148,163,184,0.24); padding: 5px 6px; text-align: center; }
      .cv3d-table th { background: rgba(30,41,59,0.94); color: #f8fafc; font-weight: 800; }
      .cv3d-eq-row { background: rgba(250,204,21,0.14); font-weight: 800; color: #fef08a; }
      .cv3d-calc { background: rgba(30,41,59,0.84); border: 1px solid rgba(52,211,153,0.45); border-radius: 10px; padding: 10px 12px; margin-top: 10px; font-size: 0.75rem; line-height: 1.55; }
      .cv3d-calc code { font-family: 'JetBrains Mono', monospace; color: #fef08a; font-weight: 800; }
    `;
    document.head.appendChild(s);
  }

  function create7SlotRack3D() {
    const group = new THREE.Group();
    group.name = "Rak7TabungUji";

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72, metalness: 0.05 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78 });

    const totalW = 4.10;
    const base = new THREE.Mesh(new THREE.BoxGeometry(totalW, 0.12, 0.72), woodMat);
    base.position.y = 0.06;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    // Rel atas belakang sahaja supaya paras mendakan di hadapan 100% jelas untuk Pembaris!
    const railB = new THREE.Mesh(new THREE.BoxGeometry(totalW, 0.10, 0.12), woodMat);
    railB.position.set(0, 1.06, -0.26);
    railB.castShadow = true;
    group.add(railB);

    const railF = new THREE.Mesh(new THREE.BoxGeometry(totalW, 0.07, 0.08), woodMat);
    railF.position.set(0, 1.06, 0.25);
    railF.castShadow = true;
    group.add(railF);

    [-1.98, 1.98].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.06, 0.64), darkMat);
      post.position.set(px, 0.56, 0);
      post.castShadow = true;
      group.add(post);
    });

    const slotX = [-1.56, -1.04, -0.52, 0.0, 0.52, 1.04, 1.56];
    slotX.forEach((sx, idx) => {
      const sign = APP.createLabelSign("T" + (idx + 1), (idx + 1) + ".0 cm³", {
        width: 0.48,
        height: 0.19,
        borderColor: idx === 4 ? "#facc15" : "#38bdf8"
      });
      sign.mesh.position.set(sx, 0.085, 0.375);
      group.add(sign.mesh);
    });

    return { group, slotX };
  }

  function createFlatBottomTubeUnit(idx) {
    const pivot = new THREE.Group();
    const shell = APP.createInvertedTestTube("Tabung_" + (idx + 1));
    shell.group.rotation.z = Math.PI;
    shell.group.scale.setScalar(0.96);
    shell.group.position.set(0, 1.585, 0);
    // Sembunyikan turus air dalaman InvertedTestTube dan kawal cecair & mendakan PbI₂ sendiri
    shell.group.traverse((c) => {
      if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && (c.renderOrder === 3 || c.renderOrder === 4)) {
        c.visible = false;
      }
    });
    pivot.add(shell.group);

    // Dasar rata dalaman (untuk ketepatan pengukuran tinggi mendakan KSSM)
    const rIn = 0.126;
    const baseY = 0.14;
    const totalFullH = 1.12; // paras malar 12.0 cm³ cecair jumlah

    // Kubah hemisfera dasar tabung (y = 0.015..0.14) supaya mendakan/cecair tidak terapung di atas dasar melengkung
    const domeCapMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      roughness: 0.14,
      metalness: 0.05,
      transparent: true,
      opacity: 0.38
    });
    const domeCap = new THREE.Mesh(
      new THREE.SphereGeometry(rIn, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      domeCapMat
    );
    domeCap.position.y = baseY;
    domeCap.scale.set(1, (baseY - 0.015) / rIn, 1);
    domeCap.visible = false;
    domeCap.renderOrder = 4;
    pivot.add(domeCap);

    // Lapisan mendakan kuning PbI₂ (mendap rata di dasar tabung)
    const precipMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.72,
      metalness: 0.06
    });
    const precipMesh = new THREE.Mesh(new THREE.CylinderGeometry(rIn, rIn, 1.0, 24), precipMat);
    precipMesh.visible = false;
    precipMesh.renderOrder = 4;
    pivot.add(precipMesh);

    // Larutan akueus di atas mendakan (jernih atau ampaian kuning keruh sebelum mendap)
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.12,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    });
    const liqMesh = new THREE.Mesh(new THREE.CylinderGeometry(rIn * 0.99, rIn * 0.99, 1.0, 24), liqMat);
    liqMesh.visible = false;
    liqMesh.renderOrder = 3;
    pivot.add(liqMesh);

    function setContents(liquidTotalFrac, precipHeightWorld, suspension01) {
      const totH = Math.max(0, Math.min(1, liquidTotalFrac)) * totalFullH;
      const pH = Math.max(0, Math.min(totH, precipHeightWorld));
      const s = Math.max(0, Math.min(1, suspension01));
      if (pH > 0.008) {
        precipMesh.visible = true;
        precipMesh.scale.set(1, pH, 1);
        precipMesh.position.y = baseY + pH / 2;
        domeCap.visible = true;
        domeCapMat.color.setHex(0xfacc15);
        domeCapMat.roughness = 0.72;
        domeCapMat.transparent = false;
        domeCapMat.opacity = 1.0;
      } else {
        precipMesh.visible = false;
        if (totH > 0.008) {
          domeCap.visible = true;
          domeCapMat.color.setHex(0xe0f2fe).lerp(new THREE.Color(0xfde047), s);
          domeCapMat.roughness = 0.12;
          domeCapMat.transparent = true;
          domeCapMat.opacity = 0.34 + s * 0.62;
        } else {
          domeCap.visible = false;
        }
      }

      const supH = Math.max(0, totH - pH);
      if (supH > 0.008) {
        liqMesh.visible = true;
        liqMesh.scale.set(1, supH, 1);
        liqMesh.position.y = baseY + pH + supH / 2;
        liqMat.color.setHex(0xe0f2fe).lerp(new THREE.Color(0xfde047), s);
        liqMat.opacity = 0.34 + s * 0.62;
      } else {
        liqMesh.visible = false;
      }
    }

    return { pivot, shell, baseY, setContents };
  }

  function buildGraphSvg(measuredMap, showFullPlot) {
    const W = 430;
    const H = 265;
    const padL = 54;
    const padR = 24;
    const padT = 22;
    const padB = 46;
    const pw = W - padL - padR;
    const ph = H - padT - padB;

    const xOf = (v) => padL + (v / 8.0) * pw;
    const yOf = (h) => padT + ph - (h / 3.6) * ph;

    let grid = "";
    for (let v = 0; v <= 8; v++) {
      const x = xOf(v);
      grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + ph}" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
      grid += `<text x="${x}" y="${padT + ph + 16}" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">${v}</text>`;
    }
    for (let h = 0; h <= 3.601; h += 0.6) {
      const y = yOf(h);
      grid += `<line x1="${padL}" y1="${y}" x2="${padL + pw}" y2="${y}" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
      grid += `<text x="${padL - 8}" y="${y + 3.5}" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="end">${h.toFixed(1)}</text>`;
    }

    const eqX = xOf(5.0);
    const eqY = yOf(3.0);

    let plotLines = "";
    if (showFullPlot) {
      plotLines = `
        <line x1="${xOf(0)}" y1="${yOf(0)}" x2="${eqX}" y2="${eqY}" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
        <line x1="${eqX}" y1="${eqY}" x2="${xOf(7.2)}" y2="${eqY}" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
        <line x1="${eqX}" y1="${eqY}" x2="${eqX}" y2="${padT + ph}" stroke="#f97316" stroke-width="1.8" stroke-dasharray="5,4"/>
        <line x1="${padL}" y1="${eqY}" x2="${eqX}" y2="${eqY}" stroke="#f97316" stroke-width="1.8" stroke-dasharray="5,4"/>
        <rect x="${eqX - 66}" y="${eqY - 30}" width="132" height="22" rx="6" fill="rgba(15,23,42,0.92)" stroke="#f97316" stroke-width="1.2"/>
        <text x="${eqX}" y="${eqY - 15.5}" fill="#fde68a" font-size="10.5" font-weight="800" text-anchor="middle">Titik Kesetaraan (5.0 cm³)</text>
      `;
    }

    let dots = "";
    TUBES_DATA.forEach((d) => {
      if (!measuredMap[d.num] && !showFullPlot) return;
      const cx = xOf(d.kiVol);
      const cy = yOf(d.heightCm);
      const isEq = d.num === 5;
      dots += `
        <circle cx="${cx}" cy="${cy}" r="${isEq ? 6.5 : 4.8}" fill="${isEq ? "#f97316" : "#facc15"}" stroke="#0f172a" stroke-width="1.8"/>
      `;
    });

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;max-height:265px;">
        <rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#0b1324"/>
        ${grid}
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="${padL}" y1="${padT + ph}" x2="${padL + pw}" y2="${padT + ph}" stroke="#cbd5e1" stroke-width="2"/>
        ${plotLines}
        ${dots}
        <text x="${padL + pw / 2}" y="${H - 8}" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Isi Padu Larutan KI 1.0 mol dm⁻³ (cm³)</text>
        <text x="15" y="${padT + ph / 2}" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle" transform="rotate(-90 15 ${padT + ph / 2})">Tinggi Mendakan PbI₂ (cm)</text>
      </svg>
    `;
  }

  function mountContinuousVarLab3D(container) {
    if (!container) return () => {};
    if (!THREE || !APP) {
      container.innerHTML = `<div class="cv3d-shell"><div class="cv3d-alert warn">Enjin 3D (Three.js) atau ApparatusLibrary tidak ditemui.</div></div>`;
      return () => {};
    }
    injectStyles();

    const state = {
      step: 0, // 0=sedia, 1=Pb(NO3)2 ditambah, 2=KI+H2O ditambah, 3=goncang & 30 min mendap, 4=semua diukur, 5=graf & persamaan ion
      activeAnim: "none", // 'none' | 'step1' | 'step2' | 'step3' | 'measureAll'
      animT: 0,
      selectedTube: 5, // 1..7 untuk pembaris
      measured: {},    // { 1: true, ... }
      simMinutes: 0,
      feedback: {
        kind: "info",
        title: "Langkah 1: Tambah 5.00 cm³ Pb(NO₃)₂ (0.5 mol dm⁻³) ke dalam Tabung 1–7",
        text: "Gunakan Buret 1 untuk memasukkan isi padu malar 5.00 cm³ larutan plumbum(II) nitrat ke dalam kesemua 7 tabung uji."
      }
    };

    container.innerHTML = `
      <div class="cv3d-shell">
        <div class="cv3d-head">
          <div>
            <span class="cv3d-pill">Eksperimen Wajib 6.6 • T4 Bab 6 • Simulasi 3D (SP 6.9.4)</span>
            <h3 style="margin:6px 0 0 0;font-size:1.05rem;color:#f8fafc;">Kaedah Perubahan Berterusan — Membina Persamaan Ion Pembentukan PbI₂</h3>
          </div>
          <div class="cv3d-cam-bar">
            <button type="button" class="cv3d-cam-btn active" data-cam="overview">🔬 Pandangan Meja</button>
            <button type="button" class="cv3d-cam-btn" data-cam="burettes">🧪 Zum Buret</button>
            <button type="button" class="cv3d-cam-btn" data-cam="tubes">🟡 Zum 7 Tabung</button>
            <button type="button" class="cv3d-cam-btn" data-cam="ruler">📏 Zum Pembaris</button>
          </div>
        </div>

        <div class="cv3d-grid">
          <div class="cv3d-stage" id="cv3dStage">
            <div class="cv3d-badge-left" id="cv3dLeftBadge"></div>
            <div class="cv3d-hud">
              <div style="font-size:0.62rem;color:#fde68a;font-weight:800;" id="cv3dHudK">KAEDAH PERUBAHAN BERTERUSAN</div>
              <div id="cv3dHudV" style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:800;color:#f8fafc;">Sedia (Langkah 1)</div>
            </div>
            <div class="cv3d-hint">🖱️ Seret untuk putar • Skrol/Cubit untuk zum • 5.00 cm³ Pb(NO₃)₂ 0.5 M + (1–7 cm³) KI 1.0 M → 30 min → Ukur tinggi mendakan → Plot Graf</div>
          </div>

          <div class="cv3d-panel">
            <div class="cv3d-steps" id="cv3dStepTags"></div>
            <div id="cv3dFeedback"></div>
            <div class="cv3d-card" id="cv3dActionCard"></div>
            <div class="cv3d-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.75rem;color:#cbd5e1;">Set semula eksperimen</span>
              <button type="button" id="cv3dResetBtn" class="cv3d-btn cv3d-btn-ghost">🔄 Set Semula</button>
            </div>
          </div>
        </div>

        <div id="cv3dSummary"></div>
      </div>
    `;

    const stageWrap = container.querySelector("#cv3dStage");
    const leftBadge = container.querySelector("#cv3dLeftBadge");
    const hudK = container.querySelector("#cv3dHudK");
    const hudV = container.querySelector("#cv3dHudV");
    const stepTags = container.querySelector("#cv3dStepTags");
    const feedbackSlot = container.querySelector("#cv3dFeedback");
    const actionCard = container.querySelector("#cv3dActionCard");
    const summarySlot = container.querySelector("#cv3dSummary");

    // ======================== 3D SCENE ========================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1629);
    scene.fog = new THREE.FogExp2(0x0c1629, 0.018);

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
    controls.minDistance = 2.0;
    controls.maxDistance = 14.0;

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.96));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
    keyLight.position.set(4.5, 9.2, 6.2);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(APP.createLabBench());

    // ======================== REUSED APPARATUS ========================
    // 1. Dua Kaki Retort + Dua Buret (Kiri: Pb(NO₃)₂ 0.5 M; Kanan: KI 1.0 M)
    const retort1 = APP.createRetortStand();
    retort1.group.scale.setScalar(0.62);
    retort1.group.position.set(-2.35, 0.0, -0.55);
    scene.add(retort1.group);

    const bur1 = APP.createBurette();
    bur1.group.scale.setScalar(0.62);
    bur1.group.position.set(-2.35, 0.85, -0.55);
    bur1.setFunnelVisible(false);
    bur1.setJetFilled(true);
    bur1.setReading(5.0, true);
    scene.add(bur1.group);

    const b1Sign = APP.createLabelSign("Buret 1", "Pb(NO₃)₂ 0.5 M", { width: 1.38, height: 0.42, borderColor: "#38bdf8" });
    b1Sign.mesh.position.set(-1.32, 3.65, -0.45);
    scene.add(b1Sign.mesh);

    const retort2 = APP.createRetortStand();
    retort2.group.scale.setScalar(0.62);
    retort2.group.rotation.y = Math.PI;
    retort2.group.position.set(2.35, 0.0, -0.55);
    scene.add(retort2.group);

    const bur2 = APP.createBurette();
    bur2.group.scale.setScalar(0.62);
    bur2.group.position.set(2.35, 0.85, -0.55);
    bur2.setFunnelVisible(false);
    bur2.setJetFilled(true);
    bur2.setReading(10.0, true);
    scene.add(bur2.group);

    const b2Sign = APP.createLabelSign("Buret 2", "KI 1.0 M", { width: 1.38, height: 0.42, borderColor: "#facc15" });
    b2Sign.mesh.position.set(1.32, 3.65, -0.45);
    scene.add(b2Sign.mesh);

    // 2. Rak 7 Tabung Uji + 7 Tabung Uji sama saiz (InvertedTestTube diterbalikkan tegak)
    const rack = create7SlotRack3D();
    rack.group.position.set(0.0, 0.0, 0.45);
    scene.add(rack.group);

    const tubes = TUBES_DATA.map((d, idx) => {
      const tu = createFlatBottomTubeUnit(idx);
      tu.pivot.position.set(rack.slotX[idx], 0.12, 0.45);
      scene.add(tu.pivot);
      return tu;
    });

    function getTubeHome(idx) {
      return new THREE.Vector3(rack.slotX[idx], 0.12, 0.45);
    }

    // 3. Pembaris 3D (createRuler bottomUp: 0 cm di dasar mendakan, memanjang ke atas tanpa menembusi meja) + penunjuk laser
    const ruler = APP.createRuler({ maxCm: 4, cmScale: CM_SCALE, bottomUp: true });
    ruler.group.visible = false;
    scene.add(ruler.group);

    const laserMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.92 });
    const laserTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.012, 0.014), laserMat);
    const laserBot = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.012, 0.014), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    laserTop.visible = false;
    laserBot.visible = false;
    scene.add(laserTop);
    scene.add(laserBot);

    const droplet = APP.createDropletMesh(0x7dd3fc, 0.03);
    scene.add(droplet);

    // ======================== 3D GLOVED LAB HAND ========================
    const autoHand = APP.createAutoLabHand(scene, { scale: 0.74, side: "right" });
    tubes.forEach((tu, i) => {
      autoHand.register(tu.pivot, {
        offset: [0.0, 1.24, 0.0],
        rot: [0.08, 0.14, 0.0],
        pose: "grip",
        scale: 0.70,
        priority: i === 3 ? 4 : 3
      });
    });
    autoHand.register(ruler.group, {
      offset: [0.16, 0.62, 0.08],
      rot: [0.10, 0.14, -0.06],
      pose: "pinch",
      scale: 0.68,
      priority: 5,
      activeFn: () => state.activeAnim === "measureAll"
    });

    // ======================== CAMERA PRESETS ========================
    let camLerp = null;
    function setCameraPreset(key, customTargetX) {
      const p = CAM_PRESETS[key] || CAM_PRESETS.overview;
      const pos = new THREE.Vector3(...p.pos);
      const tgt = new THREE.Vector3(...p.target);
      if (typeof customTargetX === "number") {
        pos.x = customTargetX + 0.12;
        tgt.x = customTargetX + 0.12;
      }
      camLerp = { pos, target: tgt, t: 0 };
      container.querySelectorAll(".cv3d-cam-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.cam === key);
      });
    }
    container.querySelectorAll(".cv3d-cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.cam === "ruler") {
          positionRulerAtTube(state.selectedTube);
          setCameraPreset("ruler", rack.slotX[state.selectedTube - 1]);
        } else {
          setCameraPreset(btn.dataset.cam);
        }
      });
    });

    function positionRulerAtTube(tubeNum) {
      const idx = Math.max(0, Math.min(6, tubeNum - 1));
      const d = TUBES_DATA[idx];
      const sx = rack.slotX[idx];
      const precipBottomWorldY = 0.12 + tubes[idx].baseY;
      const precipTopWorldY = precipBottomWorldY + d.heightCm * CM_SCALE;

      // Sifar (0.0 cm) pembaris bottomUp diletakkan tepat pada dasar mendakan di hadapan rel rak -> paras atas tepat pada bacaan d.heightCm!
      ruler.group.visible = state.step >= 3;
      ruler.group.position.set(sx + 0.34, precipBottomWorldY, 0.78);

      laserTop.visible = state.step >= 3;
      laserBot.visible = state.step >= 3;
      laserTop.position.set(sx + 0.16, precipTopWorldY, 0.74);
      laserBot.position.set(sx + 0.16, precipBottomWorldY, 0.74);
    }

    // ======================== ACTIONS ========================
    function resetAll() {
      state.step = 0;
      state.activeAnim = "none";
      state.animT = 0;
      state.selectedTube = 5;
      state.measured = {};
      state.simMinutes = 0;

      bur1.setReading(5.0, true);
      bur1.setTapMode("closed");
      bur2.setReading(10.0, true);
      bur2.setTapMode("closed");
      droplet.visible = false;
      ruler.group.visible = false;
      laserTop.visible = false;
      laserBot.visible = false;

      tubes.forEach((tu, i) => {
        tu.pivot.position.copy(getTubeHome(i));
        tu.pivot.rotation.set(0, 0, 0);
        tu.setContents(0, 0, 0);
      });

      setCameraPreset("overview");
      state.feedback = {
        kind: "info",
        title: "Langkah 1: Tambah 5.00 cm³ Pb(NO₃)₂ (0.5 mol dm⁻³) ke dalam Tabung 1–7",
        text: "Klik butang Langkah 1 untuk menyalurkan tepat 5.00 cm³ larutan plumbum(II) nitrat daripada Buret 1 ke dalam semua 7 tabung uji."
      };
      renderUI();
    }

    function runStep1() {
      if (state.activeAnim !== "none" || state.step !== 0) return;
      state.activeAnim = "step1";
      state.animT = 0.001;
      autoHand.pulse(bur1.group, 0.9, { offset: [0.24, 2.31, 0.14], rot: [0.12, 0.22, -0.08], pose: "press", scale: 0.70 });
      setCameraPreset("overview");
      state.feedback = {
        kind: "info",
        title: "Langkah 1: Menambah 5.00 cm³ Pb(NO₃)₂ 0.5 M daripada Buret 1...",
        text: "Setiap tabung uji (Tabung 1 hingga Tabung 7) menerima isi padu tepat 5.00 cm³ larutan Pb(NO₃)₂ (0.0025 mol ion Pb²⁺)."
      };
      renderUI();
    }

    function runStep2() {
      if (state.activeAnim !== "none" || state.step !== 1) return;
      state.activeAnim = "step2";
      state.animT = 0.001;
      autoHand.pulse(bur2.group, 0.9, { offset: [0.24, 2.31, 0.14], rot: [0.12, 0.22, -0.08], pose: "press", scale: 0.70 });
      setCameraPreset("overview");
      state.feedback = {
        kind: "warn",
        title: "Langkah 2: Menambah 1.00–7.00 cm³ KI 1.0 M daripada Buret 2 + Air Suling...",
        text: "Mendakan kuning PbI₂ terbentuk serta-merta! Air suling ditambah supaya jumlah isi padu cecair dalam kesemua 7 tabung uji malar (12.00 cm³)."
      };
      renderUI();
    }

    function runStep3() {
      if (state.activeAnim !== "none" || state.step !== 2) return;
      state.activeAnim = "step3";
      state.animT = 0.001;
      state.simMinutes = 0;
      setCameraPreset("tubes");
      state.feedback = {
        kind: "info",
        title: "Langkah 3: Kacau dengan Rod Kaca, Bilas Sisa Dinding & Mendap 30 Minit...",
        text: "Campuran dikacau dengan rod kaca, sisa mendakan pada dinding tabung dibilas turun, dan dibiarkan 30 minit supaya mendakan kuning PbI₂ mendap rata ke dasar tabung uji."
      };
      renderUI();
    }

    function measureTube(tubeNum) {
      if (state.activeAnim !== "none" || state.step < 3) return;
      state.selectedTube = tubeNum;
      state.measured[tubeNum] = true;
      positionRulerAtTube(tubeNum);
      autoHand.pulse(ruler.group, 1.15, { offset: [0.16, 0.62, 0.08], rot: [0.10, 0.14, -0.06], pose: "pinch", scale: 0.68 });
      setCameraPreset("ruler", rack.slotX[tubeNum - 1]);
      const d = TUBES_DATA[tubeNum - 1];
      const count = Object.keys(state.measured).length;
      if (count === 7 && state.step === 3) {
        state.step = 4;
      }
      state.feedback = {
        kind: d.num === 5 ? "warn" : "success",
        title: `Bacaan Pembaris Tabung ${d.num} (${d.kiVol.toFixed(2)} cm³ KI): Tinggi Mendakan = ${d.heightCm.toFixed(1)} cm`,
        text: d.num === 5
          ? "Tabung 5 ialah TITIK KESETARAAN! Mulai 5.00 cm³ KI, tinggi mendakan mencapai maksimum 3.0 cm dan kekal malar."
          : `Semua 7 tabung diukur: ${count}/7. ${count === 7 ? "Klik Langkah 5 untuk memplot graf & menghitung persamaan ion!" : "Pilih tabung lain atau klik Ukur Semua Tabung."}`
      };
      renderUI();
    }

    function runMeasureAll() {
      if (state.activeAnim !== "none" || state.step < 3 || state.step >= 5) return;
      state.activeAnim = "measureAll";
      state.animT = 0.001;
      state.feedback = {
        kind: "info",
        title: "Langkah 4 (Zum Pembaris): Mengukur Tinggi Mendakan Tabung 1 hingga 7...",
        text: "Pembaris 3D bergerak merentasi Tabung 1–7 untuk merekodkan bacaan 0.6, 1.2, 1.8, 2.4, 3.0, 3.0 dan 3.0 cm."
      };
      renderUI();
    }

    function runStep5() {
      if (state.activeAnim !== "none" || state.step < 4) return;
      state.step = 5;
      state.selectedTube = 5;
      positionRulerAtTube(5);
      state.feedback = {
        kind: "success",
        title: "Langkah 5 Selesai: Graf Diplot & Persamaan Ion Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p) Disahkan!",
        text: "Pada titik kesetaraan (5.00 cm³ KI), nisbah mol n(Pb²⁺) : n(I⁻) = 0.0025 : 0.0050 = 1 : 2. Semak graf SVG & pengiraan lengkap di bawah."
      };
      renderUI();
    }

    // ======================== UI RENDER ========================
    function renderUI() {
      const busy = state.activeAnim !== "none";
      const mCount = Object.keys(state.measured).length;

      leftBadge.innerHTML = `
        <div style="font-weight:800;color:#f8fafc;">Eksperimen 6.6 • Kaedah Perubahan Berterusan</div>
        <div style="font-size:0.67rem;color:#fde68a;">Pb(NO₃)₂ 0.5 M (5.00 cm³) + KI 1.0 M (1.00–7.00 cm³)</div>
      `;

      const tagNames = ["L1: Pb(NO₃)₂", "L2: KI+Air", "L3: 30 Min", "L4: Ukur", "L5: Graf"];
      stepTags.innerHTML = tagNames.map((nm, idx) => {
        const n = idx + 1;
        const cls = state.step >= n ? "done" : (state.step === n - 1 ? "active" : "");
        return `<div class="cv3d-step-tag ${cls}">${nm}</div>`;
      }).join("");

      feedbackSlot.innerHTML = `
        <div class="cv3d-alert ${state.feedback.kind}">
          <strong>${state.feedback.title}</strong>
          <div style="margin-top:4px;">${state.feedback.text}</div>
        </div>
      `;

      actionCard.innerHTML = `
        <h4>Prosedur 5 Langkah KSSM (Tabung 1 – Tabung 7)</h4>
        <div class="cv3d-btn-stack">
          <button type="button" id="cv3dBtn1" class="cv3d-btn ${state.step >= 1 ? "cv3d-btn-primary" : "cv3d-btn-blue"}" ${busy || state.step !== 0 ? "disabled" : ""}>
            ${state.step >= 1 ? "✅" : "1️⃣"} Langkah 1: Tambah 5.00 cm³ Pb(NO₃)₂ (Buret 1 → T1–T7)
          </button>
          <button type="button" id="cv3dBtn2" class="cv3d-btn ${state.step >= 2 ? "cv3d-btn-primary" : "cv3d-btn-amber"}" ${busy || state.step !== 1 ? "disabled" : ""}>
            ${state.step >= 2 ? "✅" : "2️⃣"} Langkah 2: Tambah 1–7 cm³ KI (Buret 2) + Air Suling
          </button>
          <button type="button" id="cv3dBtn3" class="cv3d-btn ${state.step >= 3 ? "cv3d-btn-primary" : "cv3d-btn-blue"}" ${busy || state.step !== 2 ? "disabled" : ""}>
            ${state.step >= 3 ? "✅" : "⏱️"} Langkah 3: Kacau (Rod Kaca), Bilas &amp; Mendap 30 Minit
          </button>
          <button type="button" id="cv3dBtn4" class="cv3d-btn ${state.step >= 4 ? "cv3d-btn-primary" : "cv3d-btn-amber"}" ${busy || state.step < 3 || state.step >= 5 ? "disabled" : ""}>
            ${state.step >= 4 ? "✅" : "📏"} Langkah 4: Ukur Tinggi Mendakan (Pembaris 3D: ${mCount}/7)
          </button>
          <button type="button" id="cv3dBtn5" class="cv3d-btn ${state.step >= 5 ? "cv3d-btn-primary" : "cv3d-btn-blue"}" ${busy || state.step < 4 || state.step >= 5 ? "disabled" : ""}>
            ${state.step >= 5 ? "✅" : "📈"} Langkah 5: Plot Graf &amp; Sahkan Persamaan Ion PbI₂
          </button>
        </div>
        ${state.step >= 3 ? `
          <div style="margin-top:9px;font-size:0.71rem;color:#94a3b8;font-weight:700;">Klik tabung untuk gerakkan Pembaris 3D (Zum Pembaris):</div>
          <div class="cv3d-tube-pills">
            ${TUBES_DATA.map((d) => `
              <button type="button" class="cv3d-tpill ${state.selectedTube === d.num ? "active" : ""} ${state.measured[d.num] ? "measured" : ""}" data-tnum="${d.num}">
                T${d.num}<br/>${state.measured[d.num] ? d.heightCm.toFixed(1) : "?"}
              </button>
            `).join("")}
          </div>
        ` : ""}
      `;

      actionCard.querySelector("#cv3dBtn1").addEventListener("click", runStep1);
      actionCard.querySelector("#cv3dBtn2").addEventListener("click", runStep2);
      actionCard.querySelector("#cv3dBtn3").addEventListener("click", runStep3);
      actionCard.querySelector("#cv3dBtn4").addEventListener("click", runMeasureAll);
      actionCard.querySelector("#cv3dBtn5").addEventListener("click", runStep5);
      actionCard.querySelectorAll(".cv3d-tpill").forEach((b) => {
        b.addEventListener("click", () => measureTube(Number(b.dataset.tnum)));
      });

      if (mCount > 0 || state.step >= 4) {
        const rows = TUBES_DATA.map((d) => {
          const ok = !!state.measured[d.num] || state.step >= 5;
          return `
            <tr class="${d.num === 5 && ok ? "cv3d-eq-row" : ""}">
              <td>Tabung ${d.num}${d.num === 5 ? " ⭐" : ""}</td>
              <td>${d.pbVol.toFixed(2)}</td>
              <td>${d.kiVol.toFixed(2)}</td>
              <td>${d.waterVol.toFixed(2)}</td>
              <td><strong>${ok ? d.heightCm.toFixed(1) : "—"}</strong></td>
            </tr>
          `;
        }).join("");

        summarySlot.innerHTML = `
          <div class="cv3d-summary">
            <strong style="color:#fef08a;font-size:0.94rem;">📊 Graf &amp; Analisis Kaedah Perubahan Berterusan (SP 6.9.4)</strong>
            <div class="cv3d-plot-grid">
              <div class="cv3d-svg-wrap">
                <div style="font-size:0.74rem;font-weight:800;color:#e2e8f0;margin-bottom:6px;">Graf Tinggi Mendakan PbI₂ (cm) melawan Isi Padu KI (cm³)</div>
                ${buildGraphSvg(state.measured, state.step >= 5)}
              </div>
              <div>
                <table class="cv3d-table">
                  <thead>
                    <tr>
                      <th>Tabung</th>
                      <th>Pb(NO₃)₂ 0.5 M (cm³)</th>
                      <th>KI 1.0 M (cm³)</th>
                      <th>Air Suling (cm³)</th>
                      <th>Tinggi Mendakan (cm)</th>
                    </tr>
                  </thead>
                  <tbody>${rows}</tbody>
                </table>
                ${state.step >= 5 ? `
                  <div class="cv3d-calc">
                    <strong style="color:#6ee7b7;">🧮 Pengiraan Nisbah Mol pada Titik Kesetaraan (Tabung 5):</strong><br/>
                    • Bilangan mol ion Pb²⁺: <code>n(Pb²⁺) = (0.5 × 5.00) / 1000 = 0.0025 mol</code><br/>
                    • Bilangan mol ion I⁻: <code>n(I⁻) = (1.0 × 5.00) / 1000 = 0.0050 mol</code><br/>
                    • Nisbah mol paling ringkas: <code>n(Pb²⁺) : n(I⁻) = 0.0025 : 0.0050 = 1 : 2</code><br/>
                    • <strong>Persamaan Ion Disahkan:</strong> <code>Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p)</code>
                  </div>
                ` : `
                  <div class="cv3d-alert info" style="margin-top:8px;">
                    Lengkapkan ukuran kesemua 7 tabung dan klik <strong>Langkah 5</strong> untuk memplot garis lurus + dataran mendatar dan membuka kunci pengiraan nisbah mol.
                  </div>
                `}
              </div>
            </div>
          </div>
        `;
      } else {
        summarySlot.innerHTML = "";
      }
    }

    container.querySelector("#cv3dResetBtn").addEventListener("click", resetAll);

    // ======================== ANIMATION LOOP ========================
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      bur1.updateTapAnimation(dt);
      bur2.updateTapAnimation(dt);

      // Langkah 1: Buret 1 salur 5.00 cm³ Pb(NO₃)₂ ke setiap tabung 1..7
      if (state.activeAnim === "step1") {
        state.animT = Math.min(1, state.animT + dt * 0.24);
        const p = state.animT;
        const idx = Math.min(6, Math.floor(p * 7));
        const localK = (p * 7) - idx;
        const nozzlePos = new THREE.Vector3(-2.35, 0.36, -0.55);

        bur1.setReading(5.0 + p * 35.0, true);
        bur1.setTapMode(localK > 0.2 && localK < 0.8 ? "fast" : "closed");

        tubes.forEach((tu, i) => {
          const home = getTubeHome(i);
          if (i < idx) {
            tu.pivot.position.copy(home);
            tu.setContents(5 / 12, 0, 0);
          } else if (i === idx) {
            if (localK < 0.22) {
              const t = localK / 0.22;
              tu.pivot.position.lerpVectors(home, nozzlePos, t);
              tu.pivot.position.y += Math.sin(t * Math.PI) * 1.25;
            } else if (localK < 0.78) {
              const fk = (localK - 0.22) / 0.56;
              tu.pivot.position.copy(nozzlePos);
              tu.setContents((5 / 12) * fk, 0, 0);
              const liqTopWorldY = nozzlePos.y + tu.baseY + (5 / 12) * fk * 1.12;
              droplet.visible = true;
              droplet.position.set(-2.35, 2.02 - ((fk * 3) % 1) * (2.02 - liqTopWorldY), -0.55);
            } else {
              droplet.visible = false;
              const t = (localK - 0.78) / 0.22;
              tu.pivot.position.lerpVectors(nozzlePos, home, t);
              tu.pivot.position.y += Math.sin(t * Math.PI) * 1.25;
              tu.setContents(5 / 12, 0, 0);
            }
          }
        });

        hudK.textContent = "BURET 1 • Pb(NO₃)₂ 0.5 M";
        hudV.textContent = `Tabung ${idx + 1}: 5.00 cm³`;

        if (p >= 1) {
          state.activeAnim = "none";
          state.step = 1;
          bur1.setTapMode("closed");
          droplet.visible = false;
          tubes.forEach((tu, i) => {
            tu.pivot.position.copy(getTubeHome(i));
            tu.setContents(5 / 12, 0, 0);
          });
          state.feedback = {
            kind: "success",
            title: "Langkah 1 Selesai: 5.00 cm³ Pb(NO₃)₂ dalam Kesemua 7 Tabung Uji!",
            text: "Teruskan ke Langkah 2 untuk menambahkan 1.00–7.00 cm³ KI 1.0 M daripada Buret 2 serta air suling bagi menyamakan jumlah isi padu."
          };
          renderUI();
        }
      }

      // Langkah 2: Buret 2 salur 1.00..7.00 cm³ KI + air suling -> mendakan kuning ampaian
      if (state.activeAnim === "step2") {
        state.animT = Math.min(1, state.animT + dt * 0.24);
        const p = state.animT;
        const idx = Math.min(6, Math.floor(p * 7));
        const localK = (p * 7) - idx;
        const nozzlePos = new THREE.Vector3(2.35, 0.36, -0.55);

        bur2.setReading(10.0 + p * 28.0, true);
        bur2.setTapMode(localK > 0.2 && localK < 0.8 ? "fast" : "closed");

        tubes.forEach((tu, i) => {
          const home = getTubeHome(i);
          if (i < idx) {
            tu.pivot.position.copy(home);
            tu.setContents(1.0, 0.04, 0.92);
          } else if (i === idx) {
            if (localK < 0.22) {
              const t = localK / 0.22;
              tu.pivot.position.lerpVectors(home, nozzlePos, t);
              tu.pivot.position.y += Math.sin(t * Math.PI) * 1.25;
            } else if (localK < 0.78) {
              const fk = (localK - 0.22) / 0.56;
              tu.pivot.position.copy(nozzlePos);
              tu.setContents((5 / 12) + (7 / 12) * fk, 0.04 * fk, fk * 0.92);
              const liqTopWorldY = nozzlePos.y + tu.baseY + ((5 / 12) + (7 / 12) * fk) * 1.12;
              droplet.visible = true;
              droplet.position.set(2.35, 2.02 - ((fk * 3) % 1) * (2.02 - liqTopWorldY), -0.55);
            } else {
              droplet.visible = false;
              const t = (localK - 0.78) / 0.22;
              tu.pivot.position.lerpVectors(nozzlePos, home, t);
              tu.pivot.position.y += Math.sin(t * Math.PI) * 1.25;
              tu.setContents(1.0, 0.04, 0.92);
            }
          }
        });

        hudK.textContent = "BURET 2 • KI 1.0 M";
        hudV.textContent = `Tabung ${idx + 1}: ${TUBES_DATA[idx].kiVol.toFixed(2)} cm³`;

        if (p >= 1) {
          state.activeAnim = "none";
          state.step = 2;
          bur2.setTapMode("closed");
          droplet.visible = false;
          tubes.forEach((tu, i) => {
            tu.pivot.position.copy(getTubeHome(i));
            tu.setContents(1.0, 0.04, 0.92);
          });
          state.feedback = {
            kind: "success",
            title: "Langkah 2 Selesai: Campuran Kuning Keruh PbI₂ Terbentuk dalam T1–T7!",
            text: "Klik Langkah 3 untuk mengacau campuran dengan rod kaca, membilas sisa mendakan pada dinding tabung, dan membiarkannya 30 minit supaya PbI₂ mendap rata."
          };
          renderUI();
        }
      }

      // Langkah 3: Kacau dengan rod kaca, bilas sisa dinding & pecut masa 30 Minit sehingga mendap rata
      if (state.activeAnim === "step3") {
        state.animT = Math.min(1, state.animT + dt * 0.28);
        const p = state.animT;
        if (p < 0.26) {
          const k = p / 0.26;
          tubes.forEach((tu, i) => {
            const h = getTubeHome(i);
            tu.pivot.position.set(h.x, h.y + Math.sin(k * Math.PI) * 0.22, h.z);
            tu.pivot.rotation.z = Math.sin(elapsed * 22 + i) * 0.14;
            tu.setContents(1.0, 0.03, 0.96);
          });
          hudK.textContent = "LANGKAH 3 • KACAU & BILAS";
          hudV.textContent = "Rod kaca & bilas T1–T7...";
        } else {
          const k = (p - 0.26) / 0.74;
          state.simMinutes = Math.round(k * 30);
          tubes.forEach((tu, i) => {
            const h = getTubeHome(i);
            tu.pivot.position.copy(h);
            tu.pivot.rotation.set(0, 0, 0);
            const targetH = TUBES_DATA[i].heightCm * CM_SCALE;
            tu.setContents(1.0, 0.03 + (targetH - 0.03) * k, 0.96 * (1 - k));
          });
          hudK.textContent = "PECUT MASA (MENDAP)";
          hudV.textContent = `${state.simMinutes} / 30 Minit`;
        }

        if (p >= 1) {
          state.activeAnim = "none";
          state.step = 3;
          state.simMinutes = 30;
          tubes.forEach((tu, i) => {
            tu.pivot.position.copy(getTubeHome(i));
            tu.pivot.rotation.set(0, 0, 0);
            tu.setContents(1.0, TUBES_DATA[i].heightCm * CM_SCALE, 0.0);
          });
          positionRulerAtTube(1);
          setCameraPreset("ruler", rack.slotX[0]);
          state.feedback = {
            kind: "success",
            title: "30 Minit Berlalu: Mendakan Kuning PbI₂ Mendap Rata!",
            text: "Gunakan Langkah 4 (Zum Pembaris) untuk mengukur tinggi mendakan bagi kesemua 7 tabung uji (Tabung 1 hingga 7)."
          };
          renderUI();
        }
      }

      // Langkah 4: Animasi pembaris 3D menyusuri Tabung 1..7
      if (state.activeAnim === "measureAll") {
        state.animT = Math.min(1, state.animT + dt * 0.22);
        const p = state.animT;
        const idx = Math.min(6, Math.floor(p * 7));
        const tNum = idx + 1;
        state.selectedTube = tNum;
        for (let j = 1; j <= tNum; j++) state.measured[j] = true;
        positionRulerAtTube(tNum);
        camera.position.x += ((rack.slotX[idx] + 0.12) - camera.position.x) * 0.12;
        controls.target.x += ((rack.slotX[idx] + 0.12) - controls.target.x) * 0.12;

        hudK.textContent = `ZUM PEMBARIS • TABUNG ${tNum}`;
        hudV.textContent = `Tinggi = ${TUBES_DATA[idx].heightCm.toFixed(1)} cm`;

        if (p >= 1) {
          state.activeAnim = "none";
          state.step = Math.max(state.step, 4);
          state.selectedTube = 5;
          positionRulerAtTube(5);
          setCameraPreset("ruler", rack.slotX[4]);
          state.feedback = {
            kind: "success",
            title: "Semua 7 Tabung Diukur: 0.6, 1.2, 1.8, 2.4, 3.0, 3.0, 3.0 cm!",
            text: "Perhatikan tinggi mendakan meningkat sekata hingga Tabung 5 (3.0 cm) dan kekal malar pada Tabung 6 & 7. Klik Langkah 5 untuk memplot graf & mengesahkan persamaan ion."
          };
          renderUI();
        }
      }

      if (state.activeAnim === "none") {
        if (state.step >= 3) {
          const d = TUBES_DATA[state.selectedTube - 1];
          hudK.textContent = `TABUNG ${d.num} (${d.kiVol.toFixed(1)} cm³ KI)`;
          hudV.textContent = `h = ${d.heightCm.toFixed(1)} cm`;
        } else {
          hudK.textContent = "KAEDAH PERUBAHAN BERTERUSAN";
          hudV.textContent = `Langkah ${state.step + 1} / 5`;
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

  global.KIMIA_CONT_VAR_3D = {
    mountContinuousVarLab3D
  };
})(window);
