/* ==========================================================================
   Mutiara ChemLab — Perpustakaan Radas Makmal 3D Prosedural (Three.js)
   100% geometri prosedural tanpa fail .glb/.gltf/.obj luaran.
   Boleh digunakan semula oleh eksperimen KSSM 3D pada masa hadapan melalui
   window.KIMIA_APPARATUS_3D (serasi file://, localhost & Netlify).
   ========================================================================== */

(function (global) {
  "use strict";

  const THREE = global.THREE;
  if (!THREE) {
    console.error("ApparatusLibrary: Three.js tidak dijumpai.");
    return;
  }

  function applySRGB(tex) {
    if ("colorSpace" in tex && THREE.SRGBColorSpace) {
      tex["colorSpace"] = THREE.SRGBColorSpace;
    } else if (THREE.sRGBEncoding !== undefined) {
      tex.encoding = THREE.sRGBEncoding;
    }
    tex.anisotropy = 8;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }

/**
 * Mencipta peta persekitaran studio prosedural menggunakan PMREMGenerator
 * supaya bahan kaca (MeshPhysicalMaterial) dan logam berkilau secara realistik.
 */
function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x132036);

  // Panel pencahayaan lembut (softbox studio makmal)
  const panels = [
    { pos: [0, 9, 0], rot: [Math.PI / 2, 0, 0], size: [14, 14], color: 0xffffff, intensity: 1.9 },
    { pos: [7, 4, 6], rot: [0, -Math.PI / 4, 0], size: [7, 6], color: 0xe0f2fe, intensity: 1.5 },
    { pos: [-7, 4, 5], rot: [0, Math.PI / 4, 0], size: [7, 6], color: 0xf0fdf4, intensity: 1.2 },
    { pos: [0, 3, -8], rot: [0, 0, 0], size: [12, 6], color: 0xdbeafe, intensity: 0.9 },
    { pos: [0, -6, 0], rot: [-Math.PI / 2, 0, 0], size: [16, 16], color: 0x1e293b, intensity: 0.6 }
  ];

  const tempGeo = [];
  const tempMat = [];

  for (const p of panels) {
    const geo = new THREE.PlaneGeometry(p.size[0], p.size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
    tempGeo.push(geo);
    tempMat.push(mat);
  }

  const renderTarget = pmrem.fromScene(envScene, 0.035);

  // Lupuskan geometri sementara
  tempGeo.forEach((g) => g.dispose());
  tempMat.forEach((m) => m.dispose());
  pmrem.dispose();

  return renderTarget;
}

/**
 * Bahan kaca makmal borosilikat standard (transmission, IOR 1.5).
 */
function createGlassMaterial(overrides = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: 0xeef8ff,
    transmission: 0.9,
    opacity: 0.35,
    transparent: true,
    ior: 1.5,
    roughness: 0.06,
    metalness: 0.0,
    thickness: 0.16,
    reflectivity: 0.8,
    envMapIntensity: 1.35,
    depthWrite: false,
    side: THREE.DoubleSide,
    ...overrides
  });
}

/**
 * Meja makmal kimia berpermukaan gelap tahan bahan kimia + latar belakang dinding halus.
 */
function createLabBench() {
  const group = new THREE.Group();
  group.name = "MejaMakmal";

  // Tekstur permukaan meja bergrid sangat halus
  const benchCanvas = document.createElement("canvas");
  benchCanvas.width = 512;
  benchCanvas.height = 512;
  const ctx = benchCanvas.getContext("2d");
  ctx.fillStyle = "#1b2434";
  ctx.fillRect(0, 0, 512, 512);

  // Corak batu granit / resin fenolik halus
  for (let i = 0; i < 3200; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137 + Math.floor(i / 7) * 19) % 512;
    const alpha = (i % 5) * 0.014 + 0.015;
    ctx.fillStyle = i % 2 === 0 ? `rgba(148,163,184,${alpha})` : `rgba(15,23,42,${alpha + 0.02})`;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.strokeStyle = "rgba(148,163,184,0.06)";
  ctx.lineWidth = 1;
  for (let k = 0; k <= 512; k += 64) {
    ctx.beginPath();
    ctx.moveTo(k, 0);
    ctx.lineTo(k, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, k);
    ctx.lineTo(512, k);
    ctx.stroke();
  }

  const benchTex = new THREE.CanvasTexture(benchCanvas);
  benchTex.wrapS = THREE.RepeatWrapping;
  benchTex.wrapT = THREE.RepeatWrapping;
  benchTex.repeat.set(3, 2);
  applySRGB(benchTex);

  const topGeo = new THREE.BoxGeometry(16, 0.32, 9);
  const topMat = new THREE.MeshStandardMaterial({
    map: benchTex,
    roughness: 0.62,
    metalness: 0.08
  });
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.position.set(0, -0.16, 0);
  topMesh.receiveShadow = true;
  group.add(topMesh);

  // Bahagian hadapan trim meja
  const edgeGeo = new THREE.BoxGeometry(16.04, 0.08, 0.08);
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.25 });
  const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
  edgeMesh.position.set(0, -0.02, 4.5);
  group.add(edgeMesh);

  // Dinding belakang makmal halus untuk kontras radas kaca
  const wallGeo = new THREE.PlaneGeometry(24, 14);
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x0f1a2e,
    roughness: 0.92,
    metalness: 0.02
  });
  const wallMesh = new THREE.Mesh(wallGeo, wallMat);
  wallMesh.position.set(0, 6.5, -4.4);
  wallMesh.receiveShadow = true;
  group.add(wallMesh);

  return group;
}

/**
 * 1. JUBIN PUTIH (White Tile) — diletakkan rata di atas meja bawah kelalang kon.
 */
function createWhiteTile() {
  const group = new THREE.Group();
  group.name = "JubinPutih";

  const tileGeo = new THREE.BoxGeometry(2.35, 0.06, 2.35);
  const tileMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.16,
    metalness: 0.0,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12
  });
  const tileMesh = new THREE.Mesh(tileGeo, tileMat);
  tileMesh.position.set(0, 0.03, 0);
  tileMesh.receiveShadow = true;
  tileMesh.castShadow = true;
  group.add(tileMesh);

  // Garis tepi seramik halus
  const borderGeo = new THREE.BoxGeometry(2.38, 0.045, 2.38);
  const borderMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 });
  const borderMesh = new THREE.Mesh(borderGeo, borderMat);
  borderMesh.position.set(0, 0.022, 0);
  group.add(borderMesh);

  return { group, topY: 0.06 };
}

/**
 * 2. KAKI RETORT & PENGAPIT BURET (Retort Stand & Burette Clamp).
 */
function createRetortStand() {
  const group = new THREE.Group();
  group.name = "KakiRetort";

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.42,
    metalness: 0.65
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xdbe4ef,
    roughness: 0.22,
    metalness: 0.88
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.35,
    metalness: 0.72
  });
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.85,
    metalness: 0.05
  });

  // Tapak kaki retort (diletakkan kemas di sebelah kiri jubin putih tanpa bertindih)
  const baseGeo = new THREE.BoxGeometry(1.22, 0.12, 1.85);
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.set(-1.85, 0.06, -0.35);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // Kolar pangkal rod
  const collarGeo = new THREE.CylinderGeometry(0.16, 0.2, 0.22, 24);
  const collarMesh = new THREE.Mesh(collarGeo, darkMetalMat);
  collarMesh.position.set(-1.85, 0.22, -0.35);
  collarMesh.castShadow = true;
  group.add(collarMesh);

  // Rod menegak keluli tahan karat
  const rodHeight = 8.6;
  const rodGeo = new THREE.CylinderGeometry(0.065, 0.065, rodHeight, 24);
  const rodMesh = new THREE.Mesh(rodGeo, steelMat);
  rodMesh.position.set(-1.85, 0.14 + rodHeight / 2, -0.35);
  rodMesh.castShadow = true;
  group.add(rodMesh);

  // Kepala pengapit (bosshead) pada ketinggian y = 6.15 (sekitar tanda 16 cm³ — bebas daripada bacaan awal 0-2 cm³ dan akhir 25-27 cm³)
  const clampY = 6.15;
  const bossGeo = new THREE.BoxGeometry(0.32, 0.34, 0.32);
  const bossMesh = new THREE.Mesh(bossGeo, darkMetalMat);
  bossMesh.position.set(-1.85, clampY, -0.35);
  bossMesh.castShadow = true;
  group.add(bossMesh);

  // Skru pemutar bosshead
  const screwStem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.28, 12), steelMat);
  screwStem.rotation.z = Math.PI / 2;
  screwStem.position.set(-2.08, clampY, -0.35);
  group.add(screwStem);

  const screwHead = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 16), baseMat);
  screwHead.rotation.z = Math.PI / 2;
  screwHead.position.set(-2.22, clampY, -0.35);
  group.add(screwHead);

  // Lengan melintang dari rod (-1.85, clampY, -0.35) ke arah buret (0, clampY, 0)
  const armStart = new THREE.Vector3(-1.85, clampY, -0.35);
  const armEnd = new THREE.Vector3(-0.24, clampY, -0.05);
  const armVec = new THREE.Vector3().subVectors(armEnd, armStart);
  const armLen = armVec.length();
  const armGeo = new THREE.CylinderGeometry(0.042, 0.042, armLen, 16);
  const armMesh = new THREE.Mesh(armGeo, steelMat);
  armMesh.position.copy(armStart).addScaledVector(armVec, 0.5);
  armMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), armVec.clone().normalize());
  armMesh.castShadow = true;
  group.add(armMesh);

  // Rahang pengapit buret berbentuk C (memegang buret pada x = 0, z = 0)
  const jawGroup = new THREE.Group();
  jawGroup.position.set(0, clampY, 0);

  const jawArcGeo = new THREE.TorusGeometry(0.225, 0.034, 12, 24, Math.PI * 1.45);
  const jawArc = new THREE.Mesh(jawArcGeo, darkMetalMat);
  jawArc.rotation.x = Math.PI / 2;
  jawArc.rotation.z = Math.PI * 0.78;
  jawGroup.add(jawArc);

  // Pelapik getah pada rahang pengapit
  const padGeo = new THREE.TorusGeometry(0.195, 0.022, 10, 20, Math.PI * 1.3);
  const padMesh = new THREE.Mesh(padGeo, rubberMat);
  padMesh.rotation.x = Math.PI / 2;
  padMesh.rotation.z = Math.PI * 0.85;
  jawGroup.add(padMesh);

  // Bongkah penyambung rahang
  const hubMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.16), darkMetalMat);
  hubMesh.position.set(-0.26, 0, -0.04);
  jawGroup.add(hubMesh);

  group.add(jawGroup);

  return { group, clampY };
}

/**
 * Menghasilkan tekstur senggatan buret 50.00 cm³ beresolusi tinggi (0.00 di atas hingga 50.00 di bawah).
 * Dipetakan dari -2.0 cm³ ke 52.0 cm³ supaya nombor 0 dan 50 jelas tanpa terpotong.
 */
function createBuretteScaleTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 4096;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Jalur putih lut cahaya halus di sebelah belakang (-Z, iaitu u=0 & u=1) seperti jalur Schellbach
  // Supaya kontras meniskus dan senggatan sangat jelas semasa zum!
  ctx.fillStyle = "rgba(248, 250, 252, 0.24)";
  ctx.fillRect(0, 0, 56, canvas.height);
  ctx.fillRect(canvas.width - 56, 0, 56, canvas.height);

  // Garis biru halus Schellbach di tengah belakang
  ctx.fillStyle = "rgba(56, 189, 248, 0.26)";
  ctx.fillRect(0, 0, 12, canvas.height);
  ctx.fillRect(canvas.width - 12, 0, 12, canvas.height);

  const minReading = -2.0;
  const maxReading = 52.0;
  const span = maxReading - minReading; // 54.0 cm³

  const readingToCanvasY = (r) => ((r - minReading) / span) * canvas.height;

  // Pusat hadapan (+Z apabila silinder diputar PI) berada pada x = 256 (u = 0.5)
  const cx = canvas.width * 0.5;

  // Lukis senggatan setiap 0.1 cm³ (0.0 hingga 50.0)
  for (let tenth = 0; tenth <= 500; tenth++) {
    const r = tenth / 10;
    const y = readingToCanvasY(r);
    const isMajor = tenth % 10 === 0;
    const isHalf = tenth % 5 === 0 && !isMajor;

    let tickHalfW = 24;
    let lineW = 2.0;
    let strokeCol = "rgba(241, 245, 249, 0.88)";

    if (isMajor) {
      tickHalfW = 54;
      lineW = 4.2;
      strokeCol = "#ffffff";
    } else if (isHalf) {
      tickHalfW = 38;
      lineW = 3.0;
      strokeCol = "#e2e8f0";
    }

    // Garis bayang gelap nipis untuk kontras tinggi
    ctx.strokeStyle = "rgba(15, 23, 42, 0.85)";
    ctx.lineWidth = lineW + 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - tickHalfW, y);
    ctx.lineTo(cx + (isMajor ? 18 : tickHalfW * 0.55), y);
    ctx.stroke();

    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = lineW;
    ctx.beginPath();
    ctx.moveTo(cx - tickHalfW, y);
    ctx.lineTo(cx + (isMajor ? 18 : tickHalfW * 0.55), y);
    ctx.stroke();

    // Label angka setiap 1 cm³
    if (isMajor) {
      const label = String(Math.round(r));
      ctx.font = "700 32px 'JetBrains Mono', monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 6;
      ctx.strokeStyle = "rgba(15, 23, 42, 0.92)";
      ctx.strokeText(label, cx + 26, y);
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(label, cx + 26, y);
    }
  }

  // Label kapasiti di atas 0
  ctx.font = "700 22px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "rgba(15, 23, 42, 0.9)";
  ctx.strokeText("50 cm³ (±0.05)", cx, readingToCanvasY(-1.25));
  ctx.fillStyle = "#38bdf8";
  ctx.fillText("50 cm³ (±0.05)", cx, readingToCanvasY(-1.25));

  const tex = new THREE.CanvasTexture(canvas);
  applySRGB(tex);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 3. BURET 50.00 cm³ (Burette) dengan skala 0.00–50.00, meniskus cekung 3D, pili interaktif & corong turas.
 */
function createBurette() {
  const group = new THREE.Group();
  group.name = "Buret50cm3";

  // Geometri koordinat tepat:
  // 0.00 cm³ -> y = 7.75
  // 50.00 cm³ -> y = 2.75
  // Skala 1.00 cm³ = 0.10 unit dunia Three.js
  const SCALE_TOP_Y = 7.75;
  const SCALE_BOTTOM_Y = 2.75;
  const SCALE_HEIGHT = SCALE_TOP_Y - SCALE_BOTTOM_Y; // 5.00
  const TUBE_BOTTOM_Y = 2.48;
  const TUBE_TOP_Y = 8.20;
  const OUTER_R = 0.178;
  const INNER_R = 0.146;

  function getYForReading(readingCm3) {
    return SCALE_TOP_Y - (readingCm3 / 50.0) * SCALE_HEIGHT;
  }

  const glassMat = createGlassMaterial({
    color: 0xeef8ff,
    transmission: 0.9,
    opacity: 0.35,
    ior: 1.5,
    roughness: 0.05
  });

  // Tiub kaca utama buret
  const tubeH = TUBE_TOP_Y - TUBE_BOTTOM_Y;
  const tubeGeo = new THREE.CylinderGeometry(OUTER_R, OUTER_R, tubeH, 36, 1, true);
  const tubeMesh = new THREE.Mesh(tubeGeo, glassMat);
  tubeMesh.position.y = TUBE_BOTTOM_Y + tubeH / 2;
  tubeMesh.renderOrder = 5;
  group.add(tubeMesh);

  // Bibir atas buret
  const rimGeo = new THREE.TorusGeometry(OUTER_R + 0.014, 0.02, 12, 32);
  const rimMesh = new THREE.Mesh(rimGeo, glassMat);
  rimMesh.rotation.x = Math.PI / 2;
  rimMesh.position.y = TUBE_TOP_Y;
  group.add(rimMesh);

  // Silinder skala senggatan (dipetakan tepat daripada -2.0 hingga 52.0 cm³ -> tinggi 5.40 unit berpusat pada y = 5.25)
  const scaleTex = createBuretteScaleTexture();
  const scaleCylGeo = new THREE.CylinderGeometry(OUTER_R + 0.004, OUTER_R + 0.004, 5.4, 40, 1, true);
  const scaleMat = new THREE.MeshBasicMaterial({
    map: scaleTex,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const scaleMesh = new THREE.Mesh(scaleCylGeo, scaleMat);
  scaleMesh.position.y = 5.25; // pusat antara -2.0 (7.95) dan 52.0 (2.55)
  scaleMesh.rotation.y = Math.PI; // halakan u=0.5 ke +Z (hadapan kamera)
  scaleMesh.renderOrder = 6;
  group.add(scaleMesh);

  // Bahagian tirus bawah buret (sambungan ke pili & muncung jet)
  const jetPts = [
    new THREE.Vector2(0.032, 1.92),
    new THREE.Vector2(0.042, 2.02),
    new THREE.Vector2(0.068, 2.16),
    new THREE.Vector2(0.095, 2.26),
    new THREE.Vector2(0.095, 2.38),
    new THREE.Vector2(OUTER_R, 2.48)
  ];
  const jetGeo = new THREE.LatheGeometry(jetPts, 28);
  const jetMesh = new THREE.Mesh(jetGeo, glassMat);
  jetMesh.renderOrder = 5;
  group.add(jetMesh);

  // Cecair di dalam muncung jet (bawah pili) — wujud selepas gelembung udara dibuang
  const jetLiqPts = [
    new THREE.Vector2(0.001, 1.94),
    new THREE.Vector2(0.025, 1.94),
    new THREE.Vector2(0.034, 2.02),
    new THREE.Vector2(0.056, 2.16),
    new THREE.Vector2(0.072, 2.24),
    new THREE.Vector2(0.001, 2.24)
  ];
  const jetLiqGeo = new THREE.LatheGeometry(jetLiqPts, 20);
  const acidLiqMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    roughness: 0.12,
    metalness: 0.0,
    transmission: 0.45,
    transparent: true,
    opacity: 0.56,
    ior: 1.33,
    depthWrite: false
  });
  const jetLiquidMesh = new THREE.Mesh(jetLiqGeo, acidLiqMat);
  jetLiquidMesh.visible = false;
  jetLiquidMesh.renderOrder = 3;
  group.add(jetLiquidMesh);

  // Gelembung udara terperangkap dalam muncung jet (Langkah 1 sebelum dibuang)
  const bubbleGeo = new THREE.SphereGeometry(0.032, 14, 12);
  bubbleGeo.scale(0.85, 1.55, 0.85);
  const bubbleMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.05,
    transparent: true,
    opacity: 0.85,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.35
  });
  const airBubbleMesh = new THREE.Mesh(bubbleGeo, bubbleMat);
  airBubbleMesh.position.set(0, 2.09, 0);
  airBubbleMesh.visible = false;
  airBubbleMesh.renderOrder = 4;
  group.add(airBubbleMesh);

  // Turus cecair HCl dalam buret + Meniskus Cekung 3D
  const liquidGroup = new THREE.Group();
  group.add(liquidGroup);

  const colGeo = new THREE.CylinderGeometry(INNER_R, INNER_R, 1.0, 32);
  const colMesh = new THREE.Mesh(colGeo, acidLiqMat);
  colMesh.renderOrder = 3;
  liquidGroup.add(colMesh);

  // Geometri Meniskus Cekung 3D (LatheGeometry: bahagian paling bawah di tengah pada y=0, naik melengkung ke dinding kaca)
  const meniscusRise = 0.044;
  const menPts = [];
  const steps = 16;
  // Permukaan bawah meniskus (rata pada y = -0.002 untuk menyambung turus) ke atas mengikut lengkung cekung
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = t * INNER_R;
    // Lengkung kapilari realistik: rata di tengah, menaik tajam di dinding kaca
    const y = meniscusRise * Math.pow(t, 2.6);
    menPts.push(new THREE.Vector2(r, y));
  }
  // Tutup tepi ke bawah sedikit supaya kelihatan tebal dan jelas
  menPts.push(new THREE.Vector2(INNER_R, -0.008));
  menPts.push(new THREE.Vector2(0.001, -0.008));

  const meniscusGeo = new THREE.LatheGeometry(menPts, 36);
  const meniscusMat = new THREE.MeshPhysicalMaterial({
    color: 0x7dd3fc,
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const meniscusMesh = new THREE.Mesh(meniscusGeo, meniscusMat);
  meniscusMesh.renderOrder = 4;
  liquidGroup.add(meniscusMesh);

  // Garis lengkung gelap bawah meniskus (rim optik yang dilihat oleh mata pelajar semasa membaca skala)
  const curvePts = [];
  for (let i = 0; i <= 18; i++) {
    const u = (i / 18) * 2 - 1; // -1 to 1
    const x = u * (INNER_R - 0.003);
    const y = meniscusRise * Math.pow(Math.abs(u), 2.6);
    const z = Math.sqrt(Math.max(0, (INNER_R - 0.002) ** 2 - x * x));
    curvePts.push(new THREE.Vector3(x, y, z));
  }
  const meniscusArcCurve = new THREE.CatmullRomCurve3(curvePts);
  const meniscusArcGeo = new THREE.TubeGeometry(meniscusArcCurve, 28, 0.0055, 8, false);
  const meniscusArcMat = new THREE.MeshBasicMaterial({
    color: 0x0284c7,
    transparent: true,
    opacity: 0.95
  });
  const meniscusArcMesh = new THREE.Mesh(meniscusArcGeo, meniscusArcMat);
  meniscusArcMesh.renderOrder = 7;
  liquidGroup.add(meniscusArcMesh);

  // Pili Buret (Stopcock) Interaktif pada y = 2.31
  const stopcockGroup = new THREE.Group();
  stopcockGroup.name = "PiliBuret";
  stopcockGroup.position.set(0, 2.31, 0);

  const housingMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.05 });
  const housingMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.095, 0.28, 20), housingMat);
  housingMesh.rotation.z = Math.PI / 2;
  stopcockGroup.add(housingMesh);

  // Pemegang pili biru terang (berputar mengikut status aliran)
  const tapPivot = new THREE.Group();
  tapPivot.position.set(0.17, 0, 0);
  const tapMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.28,
    metalness: 0.15,
    emissive: 0x000000
  });
  const tapStem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 16), tapMat);
  tapStem.rotation.z = Math.PI / 2;
  tapPivot.add(tapStem);

  const tapWing = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.42), tapMat);
  tapWing.position.set(0.06, 0, 0);
  tapPivot.add(tapWing);

  // Penutup hujung kiri pili
  const nutMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 16), tapMat);
  nutMesh.rotation.z = Math.PI / 2;
  nutMesh.position.set(-0.16, 0, 0);
  stopcockGroup.add(nutMesh);

  stopcockGroup.add(tapPivot);
  group.add(stopcockGroup);

  // Corong turas kaca di atas buret (kelihatan semasa Langkah 1 sahaja)
  const funnelGroup = new THREE.Group();
  funnelGroup.name = "CorongTuras";
  const funnelPts = [
    new THREE.Vector2(0.052, 8.02),
    new THREE.Vector2(0.052, 8.26),
    new THREE.Vector2(0.36, 8.76),
    new THREE.Vector2(0.38, 8.78)
  ];
  const funnelGeo = new THREE.LatheGeometry(funnelPts, 28);
  const funnelMesh = new THREE.Mesh(funnelGeo, createGlassMaterial({ opacity: 0.42 }));
  funnelGroup.add(funnelMesh);
  funnelGroup.visible = true;
  group.add(funnelGroup);

  // Penanda sorotan pili & corong untuk klik 3D
  let currentReading = 50.0;
  let isEmpty = true;

  function setReading(readingCm3, filled = true) {
    isEmpty = !filled;
    if (isEmpty) {
      liquidGroup.visible = false;
      jetLiquidMesh.visible = false;
      return;
    }
    liquidGroup.visible = true;
    currentReading = Math.max(-1.2, Math.min(50.5, readingCm3));
    const meniscusY = getYForReading(currentReading);
    const colH = Math.max(0.02, meniscusY - TUBE_BOTTOM_Y);
    colMesh.scale.set(1, colH, 1);
    colMesh.position.y = TUBE_BOTTOM_Y + colH / 2;
    meniscusMesh.position.y = meniscusY;
    meniscusArcMesh.position.y = meniscusY;
  }

  function setJetFilled(filled) {
    jetLiquidMesh.visible = !!filled;
  }

  function setAirBubbleVisible(v) {
    airBubbleMesh.visible = !!v;
  }

  function setFunnelVisible(v) {
    funnelGroup.visible = !!v;
  }

  // mode: 'closed' (0°), 'drop' (45°), 'fast' (90°)
  let targetTapRotX = 0;
  function setTapMode(mode) {
    if (mode === "fast") targetTapRotX = Math.PI / 2;
    else if (mode === "drop") targetTapRotX = Math.PI / 4;
    else targetTapRotX = 0;
  }

  function updateTapAnimation(dt) {
    tapPivot.rotation.x += (targetTapRotX - tapPivot.rotation.x) * Math.min(1, dt * 12);
  }

  function setHighlight(part, active) {
    if (part === "tap") {
      tapMat.emissive.setHex(active ? 0x38bdf8 : 0x000000);
      tapMat.emissiveIntensity = active ? 0.55 : 0;
    } else if (part === "funnel") {
      funnelMesh.material.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
      funnelMesh.material.emissiveIntensity = active ? 0.45 : 0;
    }
  }

  setReading(50.0, false);

  return {
    group,
    getYForReading,
    getCurrentReading: () => currentReading,
    setReading,
    setJetFilled,
    setAirBubbleVisible,
    setFunnelVisible,
    setTapMode,
    updateTapAnimation,
    setHighlight,
    nozzleLocalPos: new THREE.Vector3(0, 1.90, 0),
    tapHitObject: stopcockGroup,
    funnelHitObject: funnelGroup,
    airBubbleMesh
  };
}

/**
 * 4. KELALANG KON 250 cm³ (Conical Flask) dengan cecair dinamik, peralihan warna lancar & kesan pudar setempat.
 */
function createConicalFlask() {
  const group = new THREE.Group();
  group.name = "KelalangKon";

  const glassMat = createGlassMaterial({
    color: 0xf0f9ff,
    transmission: 0.9,
    opacity: 0.34,
    ior: 1.5,
    roughness: 0.055
  });

  // Profil luar kelalang kon 250 cm³ (LatheGeometry)
  const flaskPts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.72, 0.0),
    new THREE.Vector2(0.80, 0.06),
    new THREE.Vector2(0.82, 0.14),
    new THREE.Vector2(0.26, 1.18),
    new THREE.Vector2(0.24, 1.28),
    new THREE.Vector2(0.24, 1.60),
    new THREE.Vector2(0.29, 1.65),
    new THREE.Vector2(0.26, 1.67)
  ];
  const flaskGeo = new THREE.LatheGeometry(flaskPts, 48);
  const flaskMesh = new THREE.Mesh(flaskGeo, glassMat);
  flaskMesh.castShadow = true;
  flaskMesh.renderOrder = 6;
  group.add(flaskMesh);

  // Label sukatan 250 mL halus pada kaca kelalang
  const lblCanvas = document.createElement("canvas");
  lblCanvas.width = 256;
  lblCanvas.height = 128;
  const lctx = lblCanvas.getContext("2d");
  lctx.clearRect(0, 0, 256, 128);
  lctx.font = "700 28px 'JetBrains Mono', monospace";
  lctx.fillStyle = "rgba(255,255,255,0.88)";
  lctx.textAlign = "center";
  lctx.fillText("250 cm³", 128, 52);
  lctx.strokeStyle = "rgba(255,255,255,0.75)";
  lctx.lineWidth = 3;
  lctx.beginPath();
  lctx.moveTo(86, 70);
  lctx.lineTo(170, 70);
  lctx.stroke();
  lctx.font = "600 18px 'Plus Jakarta Sans', sans-serif";
  lctx.fillText("BORO 3.3", 128, 96);

  const lblTex = new THREE.CanvasTexture(lblCanvas);
  applySRGB(lblTex);
  const lblGeo = new THREE.CylinderGeometry(0.45, 0.56, 0.26, 24, 1, true, -0.55, 1.1);
  const lblMat = new THREE.MeshBasicMaterial({ map: lblTex, transparent: true, depthWrite: false });
  const lblMesh = new THREE.Mesh(lblGeo, lblMat);
  lblMesh.position.y = 0.72;
  lblMesh.renderOrder = 7;
  group.add(lblMesh);

  // Geometri cecair dinamik dalam kelalang (dikemas kini secara in-place tanpa kebocoran memori)
  const RADIAL_SEGS = 36;
  const HEIGHT_SEGS = 10;
  const liquidGeo = new THREE.BufferGeometry();
  const vertCount = (RADIAL_SEGS + 1) * (HEIGHT_SEGS + 1) + (RADIAL_SEGS + 2); // sisi + permukaan atas
  const positions = new Float32Array(vertCount * 3);
  const indices = [];

  // Indeks sisi kon cecair
  for (let iy = 0; iy < HEIGHT_SEGS; iy++) {
    for (let ix = 0; ix < RADIAL_SEGS; ix++) {
      const a = iy * (RADIAL_SEGS + 1) + ix;
      const b = a + 1;
      const c = a + (RADIAL_SEGS + 1);
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }
  // Indeks cakera permukaan atas cecair
  const topCenterIdx = (RADIAL_SEGS + 1) * (HEIGHT_SEGS + 1);
  for (let ix = 0; ix < RADIAL_SEGS; ix++) {
    indices.push(topCenterIdx, topCenterIdx + 1 + ix, topCenterIdx + 2 + ix);
  }

  liquidGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  liquidGeo.setIndex(indices);

  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xeef6ff),
    roughness: 0.14,
    metalness: 0.0,
    transparent: true,
    opacity: 0.34,
    ior: 1.33,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
  liquidMesh.visible = false;
  liquidMesh.renderOrder = 3;
  group.add(liquidMesh);

  // Cakera kesan pudar setempat apabila titisan HCl jatuh ke dalam larutan merah jambu
  const fadeCanvas = document.createElement("canvas");
  fadeCanvas.width = 128;
  fadeCanvas.height = 128;
  const fctx = fadeCanvas.getContext("2d");
  const grad = fctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
  grad.addColorStop(0.55, "rgba(248, 250, 252, 0.45)");
  grad.addColorStop(1, "rgba(248, 250, 252, 0.0)");
  fctx.fillStyle = grad;
  fctx.fillRect(0, 0, 128, 128);
  const fadeTex = new THREE.CanvasTexture(fadeCanvas);
  const fadeMat = new THREE.MeshBasicMaterial({
    map: fadeTex,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  const fadeDisc = new THREE.Mesh(new THREE.CircleGeometry(0.45, 28), fadeMat);
  fadeDisc.rotation.x = -Math.PI / 2;
  fadeDisc.visible = false;
  fadeDisc.renderOrder = 4;
  group.add(fadeDisc);

  let currentVol = 0;
  let currentHeight = 0.04;
  let swirlTiltX = 0;
  let swirlTiltZ = 0;

  function innerRadiusAt(y) {
    // Padankan profil dalam kelalang (tirus linear dari y=0.04 ke y=1.18)
    const t = Math.max(0, Math.min(1, (y - 0.04) / 1.14));
    if (y < 0.12) {
      const k = Math.max(0, (y - 0.04) / 0.08);
      return 0.70 + k * 0.075;
    }
    return 0.775 - t * 0.54;
  }

  function updateLiquidGeometry() {
    if (currentVol <= 0.05) {
      liquidMesh.visible = false;
      fadeDisc.visible = false;
      return;
    }
    liquidMesh.visible = true;

    // 25 cm³ -> paras ~0.27; 50 cm³ -> paras ~0.48; 70 cm³ -> paras ~0.64
    const baseY = 0.045;
    const h = Math.min(0.82, 0.06 + (currentVol / 65.0) * 0.56);
    const topY = baseY + h;
    currentHeight = topY;

    const pos = liquidGeo.attributes.position.array;
    let ptr = 0;
    for (let iy = 0; iy <= HEIGHT_SEGS; iy++) {
      const ty = iy / HEIGHT_SEGS;
      const yBase = baseY + ty * h;
      const r = innerRadiusAt(yBase);
      for (let ix = 0; ix <= RADIAL_SEGS; ix++) {
        const theta = (ix / RADIAL_SEGS) * Math.PI * 2;
        const x = Math.cos(theta) * r;
        const z = Math.sin(theta) * r;
        const slosh = ty * (x * swirlTiltX + z * swirlTiltZ);
        pos[ptr++] = x;
        pos[ptr++] = Math.max(baseY, yBase + slosh);
        pos[ptr++] = z;
      }
    }

    // Pusat cakera permukaan atas
    pos[ptr++] = 0;
    pos[ptr++] = topY;
    pos[ptr++] = 0;

    const rTop = innerRadiusAt(topY);
    for (let ix = 0; ix <= RADIAL_SEGS; ix++) {
      const theta = (ix / RADIAL_SEGS) * Math.PI * 2;
      const x = Math.cos(theta) * rTop;
      const z = Math.sin(theta) * rTop;
      const slosh = x * swirlTiltX + z * swirlTiltZ;
      pos[ptr++] = x;
      pos[ptr++] = Math.max(baseY, topY + slosh);
      pos[ptr++] = z;
    }

    liquidGeo.attributes.position.needsUpdate = true;
    liquidGeo.computeVertexNormals();

    fadeDisc.position.y = topY + 0.008;
    const discScale = Math.max(0.35, rTop * 0.92);
    fadeDisc.scale.set(discScale, discScale, 1);
  }

  function setLiquidVolume(volCm3) {
    currentVol = Math.max(0, volCm3);
    updateLiquidGeometry();
  }

  // Lapisan kekeruhan koloid sulfur (mendakan kuning S(p)) untuk menyembunyikan tanda 'X' dari atas
  const cloudCanvas = document.createElement("canvas");
  cloudCanvas.width = 256;
  cloudCanvas.height = 256;
  const cctx = cloudCanvas.getContext("2d");
  const cGrad = cctx.createRadialGradient(128, 128, 12, 128, 128, 126);
  cGrad.addColorStop(0, "rgba(254, 240, 138, 1.0)");
  cGrad.addColorStop(0.7, "rgba(253, 224, 71, 0.98)");
  cGrad.addColorStop(1, "rgba(250, 204, 21, 0.92)");
  cctx.fillStyle = cGrad;
  cctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
    const px = (i * 89) % 256;
    const py = (i * 151 + Math.floor(i / 5) * 23) % 256;
    const pr = 2 + (i % 6);
    cctx.fillStyle = i % 2 === 0 ? "rgba(255,251,235,0.22)" : "rgba(234,179,8,0.18)";
    cctx.beginPath();
    cctx.arc(px, py, pr, 0, Math.PI * 2);
    cctx.fill();
  }
  const cloudTex = applySRGB(new THREE.CanvasTexture(cloudCanvas));
  const cloudMat = new THREE.MeshStandardMaterial({
    map: cloudTex,
    color: 0xfef08a,
    roughness: 0.78,
    metalness: 0.0,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  const cloudDiscBottom = new THREE.Mesh(new THREE.CircleGeometry(0.71, 36), cloudMat);
  cloudDiscBottom.rotation.x = -Math.PI / 2;
  cloudDiscBottom.position.y = 0.075;
  cloudDiscBottom.visible = false;
  cloudDiscBottom.renderOrder = 4;
  group.add(cloudDiscBottom);

  const cloudDiscMid = new THREE.Mesh(new THREE.CircleGeometry(0.62, 36), cloudMat);
  cloudDiscMid.rotation.x = -Math.PI / 2;
  cloudDiscMid.position.y = 0.22;
  cloudDiscMid.visible = false;
  cloudDiscMid.renderOrder = 5;
  group.add(cloudDiscMid);

  // Zarah wap air / perolakan halus semasa pemanasan di atas penunu Bunsen
  const steamParticles = [];
  const steamGeo = new THREE.SphereGeometry(0.065, 10, 8);
  for (let i = 0; i < 10; i++) {
    const smat = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const sm = new THREE.Mesh(steamGeo, smat);
    sm.position.set(0, 1.5, 0);
    sm.visible = false;
    group.add(sm);
    steamParticles.push({
      mesh: sm,
      phase: (i / 10) * Math.PI * 2,
      yOffset: (i / 10),
      angle: i * 1.3
    });
  }
  let steamIntensity = 0;

  function setLiquidAppearance(colorObj, opacity) {
    liquidMat.color.copy(colorObj);
    liquidMat.opacity = opacity;
  }

  function setTurbidity(level01) {
    const t = Math.max(0, Math.min(1, level01));
    // Tukar cecair dari jernih tidak berwarna -> kuning pucat keruh -> legap sepenuhnya (sembunyikan 'X')
    const col = new THREE.Color(0xeef6ff).lerp(new THREE.Color(0xfef08a), Math.min(1, t * 1.15));
    const op = 0.24 + Math.pow(t, 1.15) * 0.75;
    liquidMat.color.copy(col);
    liquidMat.opacity = Math.min(0.995, op);
    liquidMat.roughness = 0.12 + t * 0.68;

    const showCloud = t > 0.03 && currentVol > 0.5;
    cloudDiscBottom.visible = showCloud;
    cloudDiscMid.visible = showCloud;
    // Lapisan berganda memekatkan kekeruhan secara progresif sehingga t=1.0 menghalang 'X' 100%
    cloudMat.opacity = Math.min(1.0, Math.pow(t, 1.28) * 1.06);
    cloudDiscMid.position.y = Math.max(0.14, currentHeight * 0.65);
    const midScale = Math.max(0.45, innerRadiusAt(cloudDiscMid.position.y) / 0.65);
    cloudDiscMid.scale.set(midScale, midScale, 1);
  }

  function setSteamIntensity(level01) {
    steamIntensity = Math.max(0, Math.min(1, level01));
    if (steamIntensity <= 0.01) {
      steamParticles.forEach((p) => { p.mesh.visible = false; });
    }
  }

  function updateSteam(dt) {
    if (steamIntensity <= 0.01) return;
    for (const p of steamParticles) {
      p.yOffset = (p.yOffset + dt * (0.45 + steamIntensity * 0.55)) % 1.0;
      p.angle += dt * 1.2;
      const h = p.yOffset;
      p.mesh.visible = true;
      p.mesh.position.set(
        Math.cos(p.angle) * (0.06 + h * 0.16),
        1.48 + h * 1.05,
        Math.sin(p.angle) * (0.06 + h * 0.16)
      );
      const s = 0.55 + h * 1.5;
      p.mesh.scale.set(s, s * 0.85, s);
      p.mesh.material.opacity = Math.sin(h * Math.PI) * 0.28 * steamIntensity;
    }
  }

  function setFadeIntensity(intensity) {
    const clamped = Math.max(0, Math.min(1, intensity));
    fadeDisc.visible = clamped > 0.02 && currentVol > 0.5;
    fadeMat.opacity = clamped * 0.92;
  }

  function setSwirlMotion(phase, strength, baseX = 0, baseZ = 0) {
    const s = Math.max(0, Math.min(1, strength));
    group.position.x = baseX + Math.cos(phase) * 0.08 * s;
    group.position.z = baseZ + Math.sin(phase) * 0.08 * s;
    group.rotation.z = -Math.cos(phase) * 0.055 * s;
    group.rotation.x = Math.sin(phase) * 0.055 * s;
    swirlTiltX = Math.cos(phase + 0.6) * 0.14 * s;
    swirlTiltZ = Math.sin(phase + 0.6) * 0.14 * s;
    if (currentVol > 0.05) updateLiquidGeometry();
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.35 : 0;
  }

  return {
    group,
    setLiquidVolume,
    setLiquidAppearance,
    setTurbidity,
    setSteamIntensity,
    updateSteam,
    setFadeIntensity,
    setSwirlMotion,
    setHighlight,
    getSurfaceLocalY: () => currentHeight,
    hitObject: group
  };
}

/**
 * Bikar makmal berlabel (untuk HCl 0.1 mol dm⁻³ dan NaOH 0.1 mol dm⁻³).
 */
function createBeaker(titleText, concText, liquidHex = 0xbae6fd) {
  const group = new THREE.Group();
  group.name = `Bikar_${titleText}`;

  const glassMat = createGlassMaterial({
    color: 0xeff8ff,
    opacity: 0.36,
    roughness: 0.07
  });

  const beakerPts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.50, 0.04),
    new THREE.Vector2(0.50, 1.02),
    new THREE.Vector2(0.55, 1.07),
    new THREE.Vector2(0.51, 1.08)
  ];
  const beakerGeo = new THREE.LatheGeometry(beakerPts, 36);
  const beakerMesh = new THREE.Mesh(beakerGeo, glassMat);
  beakerMesh.castShadow = true;
  beakerMesh.renderOrder = 5;
  group.add(beakerMesh);

  // Cecair di dalam bikar
  const liqGeo = new THREE.CylinderGeometry(0.47, 0.46, 0.68, 32);
  const liqMat = new THREE.MeshPhysicalMaterial({
    color: liquidHex,
    roughness: 0.14,
    transparent: true,
    opacity: 0.48,
    ior: 1.33,
    depthWrite: false
  });
  const liqMesh = new THREE.Mesh(liqGeo, liqMat);
  liqMesh.position.y = 0.37;
  liqMesh.renderOrder = 3;
  group.add(liqMesh);

  // Serbuk pepejal hitam (cth. CuO berlebihan mendap di dasar bikar)
  const excessGroup = new THREE.Group();
  const excessMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.94 });
  const excessDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.43, 0.06, 24), excessMat);
  excessDisk.position.y = 0.055;
  excessGroup.add(excessDisk);
  const speckGeo = new THREE.DodecahedronGeometry(0.045, 0);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r = 0.1 + (i % 3) * 0.11;
    const sp = new THREE.Mesh(speckGeo, excessMat);
    sp.position.set(Math.cos(a) * r, 0.08 + (i % 2) * 0.015, Math.sin(a) * r);
    excessGroup.add(sp);
  }
  excessGroup.visible = false;
  group.add(excessGroup);

  // Label bercetak pada hadapan bikar (jika titleText diberikan)
  if (titleText) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 160;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "rgba(248, 250, 252, 0.94)";
    ctx.beginPath();
    ctx.roundRect(10, 14, 236, 132, 16);
    ctx.fill();
    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 42px 'Space Grotesk', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(titleText, 128, 72);

    ctx.fillStyle = "#1d4ed8";
    ctx.font = "700 24px 'JetBrains Mono', monospace";
    ctx.fillText(concText, 128, 114);

    const tex = new THREE.CanvasTexture(canvas);
    applySRGB(tex);
    const labelGeo = new THREE.CylinderGeometry(0.508, 0.508, 0.48, 24, 1, true, -0.78, 1.56);
    const labelMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = 0.54;
    labelMesh.renderOrder = 6;
    group.add(labelMesh);
  }

  function setLiquidState(frac, colorObj, opacity) {
    const f = Math.max(0, Math.min(1, frac));
    liqMesh.visible = f > 0.01;
    liqMesh.scale.set(1, Math.max(0.05, f), 1);
    liqMesh.position.y = 0.04 + (0.68 * Math.max(0.05, f)) / 2;
    if (colorObj) liqMat.color.copy(colorObj);
    if (typeof opacity === "number") liqMat.opacity = opacity;
  }

  function setExcessPowder(frac) {
    const f = Math.max(0, Math.min(1, frac));
    excessGroup.visible = f > 0.02;
    excessGroup.scale.set(0.55 + f * 0.45, 0.4 + f * 0.75, 0.55 + f * 0.45);
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.5 : 0;
  }

  return { group, setLiquidState, setExcessPowder, setHighlight, hitObject: group };
}

/**
 * 5a. PIPET 25.0 cm³ & PENGISI PIPET + RAK MEJA (Pipette & Bench Rack).
 */
function createPipetteWithRack() {
  const rackGroup = new THREE.Group();
  rackGroup.name = "RakPipet";

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.25 });
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.7), woodMat);
  rackBase.position.y = 0.04;
  rackBase.receiveShadow = true;
  rackGroup.add(rackBase);

  const post1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.25, 12), woodMat);
  post1.position.set(-0.32, 0.66, 0);
  rackGroup.add(post1);

  const post2 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.25, 12), woodMat);
  post2.position.set(0.32, 0.66, 0);
  rackGroup.add(post2);

  const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.07, 0.28), woodMat);
  topBar.position.set(0, 1.28, 0);
  rackGroup.add(topBar);

  // Objek Pipet 25.0 cm³ (boleh digerakkan semasa Langkah 3)
  const pipetteGroup = new THREE.Group();
  pipetteGroup.name = "Pipet25cm3";

  const glassMat = createGlassMaterial({ color: 0xf0f9ff, opacity: 0.4 });
  const pipPts = [
    new THREE.Vector2(0.018, 0.0),
    new THREE.Vector2(0.042, 0.55),
    new THREE.Vector2(0.045, 0.95),
    new THREE.Vector2(0.145, 1.22),
    new THREE.Vector2(0.145, 1.82),
    new THREE.Vector2(0.045, 2.08),
    new THREE.Vector2(0.045, 2.85)
  ];
  const pipGeo = new THREE.LatheGeometry(pipPts, 28);
  const pipMesh = new THREE.Mesh(pipGeo, glassMat);
  pipMesh.renderOrder = 5;
  pipetteGroup.add(pipMesh);

  // Garis senggatan 25.0 cm³ pada leher atas pipet
  const markRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.048, 0.008, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  markRing.rotation.x = Math.PI / 2;
  markRing.position.y = 2.45;
  pipetteGroup.add(markRing);

  // Cecair NaOH dalam bebuli pipet (kelihatan semasa menyedut & memindah)
  const pipLiqPts = [
    new THREE.Vector2(0.012, 0.04),
    new THREE.Vector2(0.034, 0.55),
    new THREE.Vector2(0.036, 0.95),
    new THREE.Vector2(0.125, 1.22),
    new THREE.Vector2(0.125, 1.82),
    new THREE.Vector2(0.036, 2.08),
    new THREE.Vector2(0.036, 2.44)
  ];
  const pipLiqGeo = new THREE.LatheGeometry(pipLiqPts, 22);
  const pipLiqMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.1,
    transparent: true,
    opacity: 0.65,
    depthWrite: false
  });
  const pipLiquidMesh = new THREE.Mesh(pipLiqGeo, pipLiqMat);
  pipLiquidMesh.visible = false;
  pipLiquidMesh.renderOrder = 3;
  pipetteGroup.add(pipLiquidMesh);

  // Pengisi pipet (bulb getah merah gelap)
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.55, metalness: 0.05 });
  const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), bulbMat);
  bulbMesh.scale.set(0.88, 1.2, 0.88);
  bulbMesh.position.y = 3.06;
  pipetteGroup.add(bulbMesh);

  const bulbNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.22, 16), bulbMat);
  bulbNeck.position.y = 2.86;
  pipetteGroup.add(bulbNeck);

  function setLiquidFill(fraction) {
    const f = Math.max(0, Math.min(1, fraction));
    pipLiquidMesh.visible = f > 0.02;
    pipLiquidMesh.scale.set(1, Math.max(0.05, f), 1);
  }

  function setHighlight(active) {
    bulbMat.emissive.setHex(active ? 0xfb7185 : 0x000000);
    bulbMat.emissiveIntensity = active ? 0.55 : 0;
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.45 : 0;
  }

  return {
    rackGroup,
    pipetteGroup,
    setLiquidFill,
    setHighlight,
    hitObject: pipetteGroup
  };
}

/**
 * 5b. BOTOL PENITIS FENOLFTALEIN (Phenolphthalein Dropper Bottle).
 */
function createDropperBottle(titleText = "Fenolftalein", subText = "Penunjuk pH", teatHex = 0xec4899) {
  const group = new THREE.Group();
  group.name = `BotolPenitis_${titleText}`;

  // Botol kaca ambar/gelap makmal
  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x92400e,
    transmission: 0.42,
    opacity: 0.82,
    transparent: true,
    roughness: 0.14,
    ior: 1.5
  });

  const bottlePts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.32, 0.0),
    new THREE.Vector2(0.35, 0.04),
    new THREE.Vector2(0.35, 0.72),
    new THREE.Vector2(0.16, 0.94),
    new THREE.Vector2(0.16, 1.10)
  ];
  const bottleMesh = new THREE.Mesh(new THREE.LatheGeometry(bottlePts, 32), amberGlassMat);
  bottleMesh.castShadow = true;
  bottleMesh.renderOrder = 4;
  group.add(bottleMesh);

  // Label putih "Fenolftalein"
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fdf2f8";
  ctx.beginPath();
  ctx.roundRect(8, 10, 240, 108, 12);
  ctx.fill();
  ctx.strokeStyle = "#db2777";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = "#831843";
  ctx.font = "800 28px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(titleText, 128, 60);
  ctx.fillStyle = "#be185d";
  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillText(subText, 128, 94);

  const tex = new THREE.CanvasTexture(canvas);
  applySRGB(tex);
  const lblMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.358, 0.358, 0.38, 24, 1, true, -0.95, 1.9),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true })
  );
  lblMesh.position.y = 0.38;
  lblMesh.renderOrder = 5;
  group.add(lblMesh);

  // Penitis (Dropper) yang boleh diangkat semasa Langkah 4
  const dropperGroup = new THREE.Group();
  dropperGroup.position.set(0, 1.08, 0);

  const capMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 });
  const capMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.18, 20), capMat);
  capMesh.position.y = 0.04;
  dropperGroup.add(capMesh);

  const teatMat = new THREE.MeshStandardMaterial({ color: teatHex, roughness: 0.5 });
  const teatMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.2, 8, 16), teatMat);
  teatMesh.position.y = 0.24;
  dropperGroup.add(teatMesh);

  const stemGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.015, 0.72, 14),
    createGlassMaterial({ opacity: 0.48 })
  );
  stemGlass.position.y = -0.36;
  dropperGroup.add(stemGlass);

  group.add(dropperGroup);

  function setHighlight(active) {
    teatMat.emissive.setHex(active ? 0xf472b6 : 0x000000);
    teatMat.emissiveIntensity = active ? 0.65 : 0;
  }

  return { group, dropperGroup, setHighlight, hitObject: group };
}

/**
 * Kolam titisan cecair 3D (untuk titisan HCl dari buret & titisan fenolftalein).
 */
function createDropletMesh(colorHex = 0x7dd3fc, radius = 0.032) {
  const geo = new THREE.SphereGeometry(radius, 14, 12);
  geo.scale(0.82, 1.38, 0.82);
  const mat = new THREE.MeshPhysicalMaterial({
    color: colorHex,
    roughness: 0.08,
    metalness: 0.0,
    transparent: true,
    opacity: 0.88
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.visible = false;
  mesh.renderOrder = 6;
  return mesh;
}

/**
 * 6. KERTAS PUTIH BERTANDA 'X' (White Paper with Black Cross 'X') — Bab 7 Kadar Tindak Balas.
 */
function createCrossPaper() {
  const group = new THREE.Group();
  group.name = "KertasTandaX";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Latar kertas putih bersih dengan bingkai halus
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 492);

  // Tanda pangkah 'X' hitam tebal tepat di tengah (jelas dilihat dari atas melalui kelalang kon)
  ctx.strokeStyle = "#020617";
  ctx.lineWidth = 34;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(188, 188);
  ctx.lineTo(324, 324);
  ctx.moveTo(324, 188);
  ctx.lineTo(188, 324);
  ctx.stroke();

  // Label sudut kecil
  ctx.fillStyle = "#64748b";
  ctx.font = "700 22px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("TANDA 'X' / MARK 'X'", 482, 480);

  const paperTex = applySRGB(new THREE.CanvasTexture(canvas));
  paperTex.anisotropy = 8;

  const sideMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75 });
  const topMat = new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.72, metalness: 0.0 });
  const mats = [sideMat, sideMat, topMat, sideMat, sideMat, sideMat];

  const sheetGeo = new THREE.BoxGeometry(2.35, 0.022, 2.35);
  const sheetMesh = new THREE.Mesh(sheetGeo, mats);
  sheetMesh.position.y = 0.011;
  sheetMesh.receiveShadow = true;
  group.add(sheetMesh);

  function setHighlight(active) {
    topMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    topMat.emissiveIntensity = active ? 0.25 : 0;
  }

  return { group, topY: 0.022, setHighlight, hitObject: group };
}

/**
 * 7. SILINDER PENYUKAT (Measuring Cylinder 50 cm³ / 10 cm³) dengan skala senggatan & cecair dinamik.
 */
function createMeasuringCylinder(capacityCm3, labelText, concText, liquidHex = 0xbae6fd) {
  const group = new THREE.Group();
  group.name = `SilinderPenyukat_${capacityCm3}`;

  const isLarge = capacityCm3 >= 50;
  const rOuter = isLarge ? 0.215 : 0.132;
  const rInner = rOuter - 0.022;
  const bodyH = isLarge ? 2.45 : 1.78;
  const baseH = 0.08;

  const glassMat = createGlassMaterial({
    color: 0xf0f9ff,
    opacity: 0.36,
    roughness: 0.06
  });

  // Tapak kaca heksagon/bulat lebar
  const baseGeo = new THREE.CylinderGeometry(rOuter * 1.95, rOuter * 2.15, baseH, 6);
  const baseMesh = new THREE.Mesh(baseGeo, createGlassMaterial({ opacity: 0.52, roughness: 0.12 }));
  baseMesh.position.y = baseH / 2;
  baseMesh.castShadow = true;
  group.add(baseMesh);

  // Badan silinder kaca
  const bodyGeo = new THREE.CylinderGeometry(rOuter, rOuter, bodyH, 32, 1, true);
  const bodyMesh = new THREE.Mesh(bodyGeo, glassMat);
  bodyMesh.position.y = baseH + bodyH / 2;
  bodyMesh.renderOrder = 5;
  group.add(bodyMesh);

  // Bibir atas
  const rimGeo = new THREE.TorusGeometry(rOuter + 0.012, 0.016, 10, 28);
  const rimMesh = new THREE.Mesh(rimGeo, glassMat);
  rimMesh.rotation.x = Math.PI / 2;
  rimMesh.position.y = baseH + bodyH;
  group.add(rimMesh);

  // Tekstur senggatan + label bahan kimia
  const scCanvas = document.createElement("canvas");
  scCanvas.width = 512;
  scCanvas.height = 1024;
  const sctx = scCanvas.getContext("2d");
  sctx.clearRect(0, 0, 512, 1024);

  const cx = 256;
  const majorStep = isLarge ? 10 : 2;
  const minorStep = isLarge ? 2 : 1;
  const topPad = 120;
  const botPad = 90;
  const usableH = 1024 - topPad - botPad;

  for (let v = minorStep; v <= capacityCm3; v += minorStep) {
    const frac = v / capacityCm3;
    const y = (1024 - botPad) - frac * usableH;
    const isMajor = v % majorStep === 0;
    const halfW = isMajor ? 52 : 28;
    sctx.strokeStyle = "rgba(15, 23, 42, 0.85)";
    sctx.lineWidth = isMajor ? 7 : 4.5;
    sctx.beginPath();
    sctx.moveTo(cx - halfW, y);
    sctx.lineTo(cx + 16, y);
    sctx.stroke();

    sctx.strokeStyle = "#f8fafc";
    sctx.lineWidth = isMajor ? 4 : 2.5;
    sctx.beginPath();
    sctx.moveTo(cx - halfW, y);
    sctx.lineTo(cx + 16, y);
    sctx.stroke();

    if (isMajor) {
      sctx.font = "700 32px 'JetBrains Mono', monospace";
      sctx.textAlign = "left";
      sctx.textBaseline = "middle";
      sctx.lineWidth = 6;
      sctx.strokeStyle = "rgba(15, 23, 42, 0.9)";
      sctx.strokeText(String(v), cx + 24, y);
      sctx.fillStyle = "#f8fafc";
      sctx.fillText(String(v), cx + 24, y);
    }
  }

  // Lencana label bahan di bahagian atas
  sctx.fillStyle = "rgba(15, 23, 42, 0.86)";
  sctx.beginPath();
  sctx.roundRect(110, 18, 292, 84, 14);
  sctx.fill();
  sctx.strokeStyle = isLarge ? "#38bdf8" : "#f59e0b";
  sctx.lineWidth = 5;
  sctx.stroke();

  sctx.fillStyle = "#f8fafc";
  sctx.font = "800 30px 'Space Grotesk', sans-serif";
  sctx.textAlign = "center";
  sctx.fillText(labelText, cx, 52);
  sctx.fillStyle = isLarge ? "#7dd3fc" : "#fde68a";
  sctx.font = "700 22px 'JetBrains Mono', monospace";
  sctx.fillText(`${capacityCm3} cm³ • ${concText}`, cx, 84);

  const scTex = applySRGB(new THREE.CanvasTexture(scCanvas));
  scTex.anisotropy = 8;
  const scMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rOuter + 0.004, rOuter + 0.004, bodyH * 0.95, 32, 1, true),
    new THREE.MeshBasicMaterial({ map: scTex, transparent: true, depthWrite: false })
  );
  scMesh.position.y = baseH + bodyH / 2;
  scMesh.rotation.y = Math.PI;
  scMesh.renderOrder = 6;
  group.add(scMesh);

  // Cecair di dalam silinder penyukat
  const maxLiqH = bodyH * 0.80;
  const liqGeo = new THREE.CylinderGeometry(rInner, rInner, 1.0, 28);
  const liqMat = new THREE.MeshPhysicalMaterial({
    color: liquidHex,
    roughness: 0.12,
    transparent: true,
    opacity: 0.54,
    ior: 1.33,
    depthWrite: false
  });
  const liqMesh = new THREE.Mesh(liqGeo, liqMat);
  liqMesh.renderOrder = 3;
  group.add(liqMesh);

  function setFillFraction(frac) {
    const f = Math.max(0, Math.min(1, frac));
    liqMesh.visible = f > 0.01;
    const h = Math.max(0.02, f * maxLiqH);
    liqMesh.scale.set(1, h, 1);
    liqMesh.position.y = baseH + 0.03 + h / 2;
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? (isLarge ? 0x38bdf8 : 0xf59e0b) : 0x000000);
    glassMat.emissiveIntensity = active ? 0.5 : 0;
  }

  setFillFraction(0.85);

  return { group, setFillFraction, setHighlight, hitObject: group };
}

/**
 * 8. TUNGKU KAKI TIGA & KASA DAWAI (Tripod Stand & Wire Gauze).
 */
function createTripodAndGauze() {
  const group = new THREE.Group();
  group.name = "TungkuKakiTiga";

  const ringY = 1.92;
  const ringR = 0.92;
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.42,
    metalness: 0.78
  });

  // Gelang atas tungku kaki tiga
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(ringR, 0.052, 14, 36), ironMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = ringY;
  ringMesh.castShadow = true;
  group.add(ringMesh);

  // 3 kaki logam condong sekata
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const topPt = new THREE.Vector3(Math.cos(ang) * ringR, ringY, Math.sin(ang) * ringR);
    const botPt = new THREE.Vector3(Math.cos(ang) * (ringR + 0.28), 0.0, Math.sin(ang) * (ringR + 0.28));
    const vec = new THREE.Vector3().subVectors(topPt, botPt);
    const legGeo = new THREE.CylinderGeometry(0.042, 0.046, vec.length(), 14);
    const legMesh = new THREE.Mesh(legGeo, ironMat);
    legMesh.position.copy(botPt).addScaledVector(vec, 0.5);
    legMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vec.clone().normalize());
    legMesh.castShadow = true;
    group.add(legMesh);
  }

  // Kasa dawai (wire gauze) dengan pusat seramik putih tahan haba
  const gCanvas = document.createElement("canvas");
  gCanvas.width = 256;
  gCanvas.height = 256;
  const gctx = gCanvas.getContext("2d");
  gctx.fillStyle = "rgba(30, 41, 59, 0.55)";
  gctx.fillRect(0, 0, 256, 256);

  // Jaring dawai halus
  gctx.strokeStyle = "#94a3b8";
  gctx.lineWidth = 3;
  for (let k = 0; k <= 256; k += 16) {
    gctx.beginPath(); gctx.moveTo(k, 0); gctx.lineTo(k, 256); gctx.stroke();
    gctx.beginPath(); gctx.moveTo(0, k); gctx.lineTo(256, k); gctx.stroke();
  }
  // Pusat seramik putih
  gctx.fillStyle = "rgba(241, 245, 249, 0.92)";
  gctx.beginPath();
  gctx.arc(128, 128, 74, 0, Math.PI * 2);
  gctx.fill();
  gctx.strokeStyle = "#cbd5e1";
  gctx.lineWidth = 4;
  gctx.stroke();

  const gauzeTex = applySRGB(new THREE.CanvasTexture(gCanvas));
  const gauzeGeo = new THREE.BoxGeometry(2.05, 0.032, 2.05);
  const gauzeMat = new THREE.MeshStandardMaterial({
    map: gauzeTex,
    roughness: 0.55,
    metalness: 0.45,
    transparent: true
  });
  const gauzeMesh = new THREE.Mesh(gauzeGeo, gauzeMat);
  gauzeMesh.position.y = ringY + 0.068;
  gauzeMesh.receiveShadow = true;
  group.add(gauzeMesh);

  function setGauzeVisible(v) {
    gauzeMesh.visible = !!v;
  }

  function setHighlight(active) {
    ironMat.emissive = new THREE.Color(active ? 0xf59e0b : 0x000000);
    ironMat.emissiveIntensity = active ? 0.35 : 0;
  }

  return { group, topY: ringY + 0.084, ringY, setGauzeVisible, setHighlight, hitObject: group };
}

/**
 * 9. PENUNU BUNSEN (Bunsen Burner) dengan nyalaan api biru/kuning beranimasi & cahaya haba.
 */
function createBunsenBurner() {
  const group = new THREE.Group();
  group.name = "PenunuBunsen";

  const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.72 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.28, metalness: 0.85 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.88 });

  // Tapak berat penunu Bunsen
  const baseMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.14, 28), baseMat);
  baseMesh.position.y = 0.07;
  baseMesh.castShadow = true;
  group.add(baseMesh);

  // Salur masuk gas sisi
  const inlet = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.42, 14), brassMat);
  inlet.rotation.z = Math.PI / 2;
  inlet.position.set(-0.28, 0.22, 0);
  group.add(inlet);

  // Kolar udara boleh laras
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.22, 20), brassMat);
  collar.position.y = 0.32;
  group.add(collar);

  // Cerobong tegak penunu
  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.095, 1.05, 24), steelMat);
  chimney.position.y = 0.88;
  chimney.castShadow = true;
  group.add(chimney);

  // Kumpulan nyalaan api berlapis (biru tidak berkilau + teras sian + hujung kuning halus)
  const flameGroup = new THREE.Group();
  flameGroup.position.set(0, 1.40, 0);
  flameGroup.visible = false;

  const outerFlameGeo = new THREE.ConeGeometry(0.18, 0.72, 24, 1, true);
  outerFlameGeo.translate(0, 0.36, 0);
  const outerFlameMat = new THREE.MeshBasicMaterial({
    color: 0x3b82f6,
    transparent: true,
    opacity: 0.58,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const outerFlame = new THREE.Mesh(outerFlameGeo, outerFlameMat);
  flameGroup.add(outerFlame);

  const innerFlameGeo = new THREE.ConeGeometry(0.10, 0.42, 20, 1, true);
  innerFlameGeo.translate(0, 0.21, 0);
  const innerFlameMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const innerFlame = new THREE.Mesh(innerFlameGeo, innerFlameMat);
  flameGroup.add(innerFlame);

  const tipFlameGeo = new THREE.ConeGeometry(0.08, 0.32, 16, 1, true);
  tipFlameGeo.translate(0, 0.56, 0);
  const tipFlameMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const tipFlame = new THREE.Mesh(tipFlameGeo, tipFlameMat);
  flameGroup.add(tipFlame);

  const flameLight = new THREE.PointLight(0x60a5fa, 1.4, 4.5);
  flameLight.position.set(0, 0.35, 0);
  flameGroup.add(flameLight);

  group.add(flameGroup);

  let isLit = false;

  function setLit(lit) {
    isLit = !!lit;
    flameGroup.visible = isLit;
  }

  function updateFlame(elapsedSec) {
    if (!isLit) return;
    const f1 = Math.sin(elapsedSec * 22) * 0.08 + Math.cos(elapsedSec * 37) * 0.05;
    const f2 = Math.cos(elapsedSec * 29) * 0.06;
    outerFlame.scale.set(1 + f2, 1 + f1, 1 - f2);
    innerFlame.scale.set(1 - f2 * 0.5, 1 + f1 * 0.7, 1 + f2 * 0.5);
    tipFlame.scale.set(0.95 + f1, 1 + f1 * 1.4, 0.95 + f1);
    tipFlameMat.opacity = 0.36 + Math.abs(Math.sin(elapsedSec * 19)) * 0.24;
    flameLight.intensity = 1.25 + Math.sin(elapsedSec * 27) * 0.25;
  }

  function setHighlight(active) {
    collar.material.emissive = new THREE.Color(active ? 0xf59e0b : 0x000000);
    collar.material.emissiveIntensity = active ? 0.6 : 0;
  }

  return { group, setLit, isLit: () => isLit, updateFlame, setHighlight, hitObject: group };
}

/**
 * 10. TERMOMETER MAKMAL (0 °C – 110 °C) dengan turus alkohol merah dinamik & skala beresolusi tinggi.
 */
function createThermometer(options = {}) {
  const group = new THREE.Group();
  group.name = "Termometer";

  const maxTemp = Number(options && options.maxTemp) || 110;
  const stemH = 2.65;
  const bulbY = 0.08;
  const zeroY = 0.36;
  const maxY = 2.46; // maxTemp °C
  const tempSpanY = maxY - zeroY; // 2.10 unit untuk 0..maxTemp °C

  function getYForTemp(tempC) {
    const clamped = Math.max(0, Math.min(maxTemp, tempC));
    return zeroY + (clamped / maxTemp) * tempSpanY;
  }

  // Bebuli alkohol merah di bawah
  const redMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    roughness: 0.22,
    metalness: 0.05,
    emissive: 0x881337,
    emissiveIntensity: 0.25
  });
  const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.058, 18, 14), redMat);
  bulbMesh.scale.set(0.85, 1.35, 0.85);
  bulbMesh.position.y = bulbY;
  group.add(bulbMesh);

  // Badan kaca termometer
  const glassMat = createGlassMaterial({ color: 0xf8fafc, opacity: 0.42, roughness: 0.06 });
  const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, stemH, 20), glassMat);
  stemMesh.position.y = bulbY + stemH / 2 + 0.04;
  stemMesh.renderOrder = 5;
  group.add(stemMesh);

  // Turus cecair merah dalam kapilari
  const colMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.0, 12), redMat);
  colMesh.renderOrder = 4;
  group.add(colMesh);

  // Skala suhu 0 - 110 °C pada bahagian hadapan termometer
  const tCanvas = document.createElement("canvas");
  tCanvas.width = 256;
  tCanvas.height = 1024;
  const tctx = tCanvas.getContext("2d");
  // Latar belakang enamel putih halus di sebelah belakang
  tctx.clearRect(0, 0, 256, 1024);
  tctx.fillStyle = "rgba(248, 250, 252, 0.85)";
  tctx.fillRect(0, 0, 62, 1024);
  tctx.fillRect(194, 0, 62, 1024);

  const cx = 128;
  const topPx = 70;
  const botPx = 940;
  const spanPx = botPx - topPx;
  const majorDeg = maxTemp > 200 ? 40 : 10;
  const minorDeg = maxTemp > 200 ? 10 : 2;
  for (let deg = 0; deg <= maxTemp; deg += minorDeg) {
    const y = botPx - (deg / maxTemp) * spanPx;
    const isMajor = deg % majorDeg === 0;
    const halfW = isMajor ? 26 : 14;
    tctx.strokeStyle = "#0f172a";
    tctx.lineWidth = isMajor ? 4 : 2;
    tctx.beginPath();
    tctx.moveTo(cx - halfW, y);
    tctx.lineTo(cx + 8, y);
    tctx.stroke();

    if (isMajor) {
      tctx.font = "700 26px 'JetBrains Mono', monospace";
      tctx.textAlign = "left";
      tctx.textBaseline = "middle";
      tctx.lineWidth = 4;
      tctx.strokeStyle = "rgba(255,255,255,0.92)";
      tctx.strokeText(`${deg}`, cx + 12, y);
      tctx.fillStyle = "#0f172a";
      tctx.fillText(`${deg}`, cx + 12, y);
    }
  }
  tctx.font = "800 26px 'Plus Jakarta Sans', sans-serif";
  tctx.textAlign = "center";
  tctx.fillStyle = "#e11d48";
  tctx.fillText("°C", cx, 36);

  const tTex = applySRGB(new THREE.CanvasTexture(tCanvas));
  const scaleMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.047, 0.047, 2.42, 24, 1, true),
    new THREE.MeshBasicMaterial({ map: tTex, transparent: true, depthWrite: false })
  );
  scaleMesh.position.y = zeroY + tempSpanY / 2 - 0.02;
  scaleMesh.rotation.y = Math.PI;
  scaleMesh.renderOrder = 6;
  group.add(scaleMesh);

  let currentTemp = 28.0;
  function setTemperature(tempC) {
    currentTemp = Math.max(0, Math.min(maxTemp, tempC));
    const topY = getYForTemp(currentTemp);
    const colH = Math.max(0.04, topY - bulbY);
    colMesh.scale.set(1, colH, 1);
    colMesh.position.y = bulbY + colH / 2;
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0xf43f5e : 0x000000);
    glassMat.emissiveIntensity = active ? 0.45 : 0;
  }

  setTemperature(28.0);

  return { group, setTemperature, getYForTemp, getTemperature: () => currentTemp, setHighlight, hitObject: group };
}

/**
 * 11. JAM RANDIK DIGITAL 3D (Interactive Lab Stopwatch) dengan paparan LCD langsung.
 */
function createStopwatch3D() {
  const group = new THREE.Group();
  group.name = "JamRandik";

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.35 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3, metalness: 0.2 });
  const redBtnMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.35, metalness: 0.2 });

  // Sarung jam randik condong menghadap pengguna
  const pivot = new THREE.Group();
  pivot.position.set(0, 0.36, 0);
  pivot.rotation.x = -0.45;
  group.add(pivot);

  const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.16, 32), bodyMat);
  casing.rotation.x = Math.PI / 2;
  casing.castShadow = true;
  pivot.add(casing);

  // Gelang bezel
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.035, 12, 32), accentMat);
  bezel.position.z = 0.075;
  pivot.add(bezel);

  // Butang atas (Mula/Berhenti) & butang sisi (Set Semula)
  const topBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.14, 16), accentMat);
  topBtn.position.set(0, 0.51, 0);
  pivot.add(topBtn);

  const sideBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 14), redBtnMat);
  sideBtn.position.set(0.36, 0.36, 0);
  sideBtn.rotation.z = -Math.PI / 4;
  pivot.add(sideBtn);

  // Skrin LCD dinamik (CanvasTexture)
  const lcdCanvas = document.createElement("canvas");
  lcdCanvas.width = 256;
  lcdCanvas.height = 256;
  const lctx = lcdCanvas.getContext("2d");
  const lcdTex = applySRGB(new THREE.CanvasTexture(lcdCanvas));

  const faceMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.40, 32),
    new THREE.MeshBasicMaterial({ map: lcdTex })
  );
  faceMesh.position.z = 0.085;
  pivot.add(faceMesh);

  let lastDrawn = "";
  function setTime(seconds, running) {
    const txt = `${seconds.toFixed(1)}s`;
    const key = `${txt}|${running ? 1 : 0}`;
    if (key === lastDrawn) return;
    lastDrawn = key;

    lctx.fillStyle = "#020617";
    lctx.fillRect(0, 0, 256, 256);

    // Paparan LCD hijau zamrud
    lctx.fillStyle = running ? "#064e3b" : "#0f172a";
    lctx.beginPath();
    lctx.roundRect(24, 72, 208, 108, 16);
    lctx.fill();
    lctx.strokeStyle = running ? "#34d399" : "#334155";
    lctx.lineWidth = 4;
    lctx.stroke();

    lctx.fillStyle = "#94a3b8";
    lctx.font = "700 18px 'Plus Jakarta Sans', sans-serif";
    lctx.textAlign = "center";
    lctx.fillText("JAM RANDIK / STOPWATCH", 128, 52);

    lctx.fillStyle = running ? "#6ee7b7" : "#f8fafc";
    lctx.font = "700 48px 'JetBrains Mono', monospace";
    lctx.fillText(txt, 128, 140);

    lctx.fillStyle = running ? "#34d399" : "#fbbf24";
    lctx.font = "700 17px 'Plus Jakarta Sans', sans-serif";
    lctx.fillText(running ? "● BERJALAN / RUN" : "■ SEDIA / READY", 128, 208);

    lcdTex.needsUpdate = true;
  }

  function setHighlight(active) {
    accentMat.emissive = new THREE.Color(active ? 0x10b981 : 0x000000);
    accentMat.emissiveIntensity = active ? 0.65 : 0;
  }

  setTime(0.0, false);

  return { group, setTime, setHighlight, hitObject: group };
}

/**
 * 12. MANGKUK PIJAR & SEGI TIGA TANAH LIAT (Crucible & Pipe-Clay Triangle) — Elektrolisis Leburan PbBr₂.
 */
function createCrucibleAndTriangle() {
  const group = new THREE.Group();
  group.name = "MangkukPijar";

  const wireMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.8 });
  const clayMat = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.78, metalness: 0.04 });

  // Segi tiga tanah liat (3 batang dawai dengan sarung tanah liat putih)
  const triR = 0.88;
  const verts = [];
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
    verts.push(new THREE.Vector3(Math.cos(a) * triR, 0.03, Math.sin(a) * triR));
  }
  for (let i = 0; i < 3; i++) {
    const p1 = verts[i];
    const p2 = verts[(i + 1) % 3];
    const vec = new THREE.Vector3().subVectors(p2, p1);
    const len = vec.length();
    const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vec.clone().normalize());

    const wMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, len + 0.12, 8), wireMat);
    wMesh.position.copy(mid);
    wMesh.quaternion.copy(quat);
    group.add(wMesh);

    const sleeveMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, len * 0.62, 14), clayMat);
    sleeveMesh.position.copy(mid);
    sleeveMesh.quaternion.copy(quat);
    group.add(sleeveMesh);
  }

  // Mangkuk pijar porselin putih (LatheGeometry) duduk kemas dalam segi tiga tanah liat
  const porcelainMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.2,
    metalness: 0.02,
    clearcoat: 0.75,
    side: THREE.DoubleSide
  });
  const crucPts = [
    new THREE.Vector2(0.001, -0.04),
    new THREE.Vector2(0.32, -0.04),
    new THREE.Vector2(0.38, 0.04),
    new THREE.Vector2(0.56, 0.72),
    new THREE.Vector2(0.62, 0.78),
    new THREE.Vector2(0.57, 0.80),
    new THREE.Vector2(0.50, 0.72),
    new THREE.Vector2(0.33, 0.06),
    new THREE.Vector2(0.001, 0.06)
  ];
  const crucMesh = new THREE.Mesh(new THREE.LatheGeometry(crucPts, 36), porcelainMat);
  crucMesh.castShadow = true;
  group.add(crucMesh);

  // Bahan PbBr₂ di dalam mangkuk pijar (berubah daripada pepejal putih -> leburan jernih kekuningan)
  const solidColor = new THREE.Color(0xf8fafc);
  const moltenColor = new THREE.Color(0xfef3c7);
  const pbbr2Mat = new THREE.MeshPhysicalMaterial({
    color: solidColor.clone(),
    roughness: 0.9,
    metalness: 0.0,
    transparent: true,
    opacity: 0.98
  });
  const pbbr2Pts = [
    new THREE.Vector2(0.001, 0.07),
    new THREE.Vector2(0.33, 0.07),
    new THREE.Vector2(0.46, 0.50),
    new THREE.Vector2(0.001, 0.50)
  ];
  const pbbr2Mesh = new THREE.Mesh(new THREE.LatheGeometry(pbbr2Pts, 32), pbbr2Mat);
  group.add(pbbr2Mesh);

  // Butiran pepejal putih serbuk PbBr₂ (kelihatan semasa pepejal, mengecil apabila melebur)
  const grainsGroup = new THREE.Group();
  const grainMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
  const grainGeo = new THREE.DodecahedronGeometry(0.065, 0);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.25;
    const rad = (i % 4) * 0.095 + 0.05;
    const gm = new THREE.Mesh(grainGeo, grainMat);
    gm.position.set(Math.cos(a) * rad, 0.50 + (i % 3) * 0.015, Math.sin(a) * rad);
    gm.rotation.set(i, i * 0.7, 0);
    grainsGroup.add(gm);
  }
  group.add(grainsGroup);

  // Titisan / globul leburan plumbum kelabu berkilat di katod (+) -> katod pada x = +0.22
  const leadMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.14,
    metalness: 0.94
  });
  const leadGlobule = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), leadMat);
  leadGlobule.scale.set(1.25, 0.55, 1.15);
  leadGlobule.position.set(0.20, 0.13, 0.02);
  leadGlobule.visible = false;
  group.add(leadGlobule);

  function setMeltFraction(frac) {
    const f = Math.max(0, Math.min(1, frac));
    pbbr2Mat.color.copy(solidColor).lerp(moltenColor, f);
    pbbr2Mat.roughness = 0.9 - f * 0.78;
    pbbr2Mat.opacity = 0.98 - f * 0.26;
    grainsGroup.visible = f < 0.85;
    const gs = Math.max(0.05, 1 - f * 1.15);
    grainsGroup.scale.set(1, gs, 1);
    grainsGroup.position.y = -f * 0.06;
  }

  function setLeadDeposit(frac) {
    const f = Math.max(0, Math.min(1, frac));
    leadGlobule.visible = f > 0.04;
    const s = 0.25 + f * 0.95;
    leadGlobule.scale.set(1.25 * s, 0.55 * s, 1.15 * s);
  }

  function setHighlight(active) {
    porcelainMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    porcelainMat.emissiveIntensity = active ? 0.3 : 0;
  }

  setMeltFraction(0);

  return { group, setMeltFraction, setLeadDeposit, setHighlight, hitObject: group };
}

/**
 * 13. SEL ELEKTROLITIK KACA (Electrolytic Cell Vessel) dengan elektrolit dinamik.
 */
function createElectrolyticVessel() {
  const group = new THREE.Group();
  group.name = "SelElektrolitik";

  const glassMat = createGlassMaterial({ color: 0xf0f9ff, opacity: 0.34, roughness: 0.05 });
  const cellPts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.92, 0.0),
    new THREE.Vector2(0.98, 0.06),
    new THREE.Vector2(0.98, 1.56),
    new THREE.Vector2(1.04, 1.62),
    new THREE.Vector2(0.99, 1.64)
  ];
  const cellMesh = new THREE.Mesh(new THREE.LatheGeometry(cellPts, 44), glassMat);
  cellMesh.castShadow = true;
  cellMesh.renderOrder = 6;
  group.add(cellMesh);

  // Cecair elektrolit di dalam sel
  const liqGeo = new THREE.CylinderGeometry(0.94, 0.93, 1.05, 40);
  const liqMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    roughness: 0.14,
    metalness: 0.0,
    transparent: true,
    opacity: 0.56,
    ior: 1.33,
    depthWrite: false
  });
  const liqMesh = new THREE.Mesh(liqGeo, liqMat);
  liqMesh.position.y = 0.56;
  liqMesh.renderOrder = 3;
  group.add(liqMesh);

  function setElectrolyte(colorObj, opacity) {
    liqMat.color.copy(colorObj);
    liqMat.opacity = opacity;
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.35 : 0;
  }

  return { group, setElectrolyte, setHighlight, hitObject: group };
}

/**
 * 14. ELEKTROD KARBON & KLIP BUAYA (Carbon Electrode with Alligator Clip & Copper Deposit Sleeve).
 */
function createCarbonElectrode(polarity = "anode") {
  const group = new THREE.Group();
  const isAnode = polarity === "anode";
  group.name = isAnode ? "ElektrodAnod" : "ElektrodKatod";

  // Rod grafit karbon gelap
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.72,
    metalness: 0.22
  });
  const rodH = 1.65;
  const rodMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, rodH, 20), carbonMat);
  rodMesh.position.y = rodH / 2;
  rodMesh.castShadow = true;
  group.add(rodMesh);

  // Lapisan enapan perang kuprum (Cu) pada bahagian bawah katod semasa elektrolisis CuSO₄
  const cuMat = new THREE.MeshStandardMaterial({
    color: 0xc2410c,
    roughness: 0.32,
    metalness: 0.82
  });
  const cuSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.085, 0.82, 20), cuMat);
  cuSleeve.position.y = 0.43;
  cuSleeve.visible = false;
  group.add(cuSleeve);

  // Klip buaya berpenebat (Merah = Anod +, Biru/Hitam = Katod -)
  const clipCol = isAnode ? 0xdc2626 : 0x1d4ed8;
  const clipMat = new THREE.MeshStandardMaterial({ color: clipCol, roughness: 0.42, metalness: 0.15 });
  const metalClipMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.88 });

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.18), metalClipMat);
  jaw.position.set(0, rodH - 0.06, 0);
  group.add(jaw);

  const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 0.26, 14), clipMat);
  boot.position.set(isAnode ? -0.14 : 0.14, rodH + 0.02, 0);
  boot.rotation.z = isAnode ? Math.PI / 2.6 : -Math.PI / 2.6;
  group.add(boot);

  // Tag lencana (+ ANOD / - KATOD)
  const tCanvas = document.createElement("canvas");
  tCanvas.width = 192;
  tCanvas.height = 72;
  const tctx = tCanvas.getContext("2d");
  tctx.fillStyle = isAnode ? "#991b1b" : "#1e3a8a";
  tctx.beginPath();
  tctx.roundRect(4, 4, 184, 64, 14);
  tctx.fill();
  tctx.strokeStyle = isAnode ? "#fca5a5" : "#93c5fd";
  tctx.lineWidth = 4;
  tctx.stroke();
  tctx.fillStyle = "#ffffff";
  tctx.font = "800 28px 'Space Grotesk', sans-serif";
  tctx.textAlign = "center";
  tctx.textBaseline = "middle";
  tctx.fillText(isAnode ? "+ ANOD / ANODE" : "− KATOD / CATHODE", 96, 38);

  const tagTex = applySRGB(new THREE.CanvasTexture(tCanvas));
  const tagMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.58, 0.22),
    new THREE.MeshBasicMaterial({ map: tagTex, transparent: true, side: THREE.DoubleSide })
  );
  tagMesh.position.set(isAnode ? -0.26 : 0.26, rodH + 0.26, 0.08);
  group.add(tagMesh);

  function setCopperDeposit(frac) {
    const f = Math.max(0, Math.min(1, frac));
    cuSleeve.visible = f > 0.03;
    const radScale = 0.85 + f * 0.35;
    cuSleeve.scale.set(radScale, 0.35 + f * 0.65, radScale);
  }

  return {
    group,
    setCopperDeposit,
    wireAttachLocal: new THREE.Vector3(isAnode ? -0.22 : 0.22, rodH + 0.05, 0)
  };
}

/**
 * 15. AMMETER ANALOG + DIGITAL (0.0 – 2.0 A) dengan jarum penunjuk 3D beranimasi.
 */
function createAmmeter() {
  const group = new THREE.Group();
  group.name = "Ammeter";

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.35 });
  const housing = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.18, 0.82), bodyMat);
  housing.position.y = 0.59;
  housing.castShadow = true;
  group.add(housing);

  // Terminal merah (+) dan hitam (-) di bahagian bawah hadapan
  const redTerm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 }));
  redTerm.rotation.x = Math.PI / 2;
  redTerm.position.set(-0.36, 0.18, 0.46);
  group.add(redTerm);

  const blkTerm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 }));
  blkTerm.rotation.x = Math.PI / 2;
  blkTerm.position.set(0.36, 0.18, 0.46);
  group.add(blkTerm);

  // Muka dail skala ammeter (0.0 - 2.0 A)
  const dCanvas = document.createElement("canvas");
  dCanvas.width = 512;
  dCanvas.height = 360;
  const dctx = dCanvas.getContext("2d");
  const dialTex = applySRGB(new THREE.CanvasTexture(dCanvas));

  const faceMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 0.78),
    new THREE.MeshBasicMaterial({ map: dialTex })
  );
  faceMesh.position.set(0, 0.70, 0.415);
  group.add(faceMesh);

  // Jarum penunjuk fizikal 3D merah
  const needlePivot = new THREE.Group();
  needlePivot.position.set(0, 0.43, 0.428);
  const needleMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.022, 0.46, 0.012),
    new THREE.MeshBasicMaterial({ color: 0xe11d48 })
  );
  needleMesh.position.y = 0.22;
  needlePivot.add(needleMesh);
  const capMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
  );
  capMesh.rotation.x = Math.PI / 2;
  needlePivot.add(capMesh);
  group.add(needlePivot);

  let targetAmps = 0;
  let currentAmps = 0;
  let lastDialTxt = "";

  function drawDial(amps) {
    const txt = `${amps.toFixed(2)} A`;
    if (txt === lastDialTxt) return;
    lastDialTxt = txt;

    dctx.fillStyle = "#f8fafc";
    dctx.fillRect(0, 0, 512, 360);
    dctx.strokeStyle = "#cbd5e1";
    dctx.lineWidth = 10;
    dctx.strokeRect(5, 5, 502, 350);

    const cx = 256, cy = 285, r = 195;
    // Lengkok skala
    dctx.strokeStyle = "#0f172a";
    dctx.lineWidth = 4;
    dctx.beginPath();
    dctx.arc(cx, cy, r, Math.PI * 1.18, Math.PI * 1.82);
    dctx.stroke();

    // Senggatan 0.0 hingga 2.0 A
    for (let i = 0; i <= 20; i++) {
      const frac = i / 20;
      const ang = Math.PI * (1.18 + frac * 0.64);
      const isMaj = i % 5 === 0;
      const rIn = r - (isMaj ? 24 : 13);
      dctx.strokeStyle = isMaj ? "#0f172a" : "#64748b";
      dctx.lineWidth = isMaj ? 5 : 2.5;
      dctx.beginPath();
      dctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      dctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
      dctx.stroke();

      if (isMaj) {
        const val = (i / 10).toFixed(1);
        dctx.fillStyle = "#0f172a";
        dctx.font = "800 26px 'JetBrains Mono', monospace";
        dctx.textAlign = "center";
        dctx.textBaseline = "middle";
        dctx.fillText(val, cx + Math.cos(ang) * (r - 48), cy + Math.sin(ang) * (r - 48));
      }
    }

    dctx.fillStyle = "#1d4ed8";
    dctx.font = "800 44px 'Space Grotesk', sans-serif";
    dctx.textAlign = "center";
    dctx.fillText("A", cx, 180);

    // Paparan bacaan digital kecil di bawah A
    dctx.fillStyle = "#0f172a";
    dctx.beginPath();
    dctx.roundRect(166, 205, 180, 48, 10);
    dctx.fill();
    dctx.fillStyle = amps > 0.05 ? "#34d399" : "#94a3b8";
    dctx.font = "700 28px 'JetBrains Mono', monospace";
    dctx.fillText(txt, cx, 236);

    dialTex.needsUpdate = true;
  }

  function setTargetCurrent(amps) {
    targetAmps = Math.max(0, Math.min(2.0, amps));
  }

  function updateNeedle(dt) {
    currentAmps += (targetAmps - currentAmps) * Math.min(1, dt * 7.5);
    // Sudut jarum: 0 A -> +0.32*PI (kiri), 2.0 A -> -0.32*PI (kanan)
    const frac = currentAmps / 2.0;
    needlePivot.rotation.z = (0.32 - frac * 0.64) * Math.PI;
    drawDial(currentAmps);
  }

  drawDial(0);
  needlePivot.rotation.z = 0.32 * Math.PI;

  return {
    group,
    setTargetCurrent,
    updateNeedle,
    getCurrent: () => currentAmps,
    posTermLocal: new THREE.Vector3(-0.36, 0.18, 0.52),
    negTermLocal: new THREE.Vector3(0.36, 0.18, 0.52)
  };
}

/**
 * 16. PEK BATERI 6V & SUIS PISAU INTERAKTIF (Dry Cell Battery Pack & Knife Switch).
 */
function createBatteryAndSwitch() {
  const group = new THREE.Group();
  group.name = "BateriDanSuis";

  // Pek Bateri 6V (4 sel kering dalam pemegang)
  const holderMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.2 });
  const cellMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35, metalness: 0.3 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.85 });

  const batGroup = new THREE.Group();
  batGroup.position.set(0, 0, -0.55);
  const holder = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 0.92), holderMat);
  holder.position.y = 0.11;
  holder.castShadow = true;
  batGroup.add(holder);

  for (let i = 0; i < 4; i++) {
    const cx = -0.48 + i * 0.32;
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.72, 18), cellMat);
    cell.rotation.x = Math.PI / 2;
    cell.position.set(cx, 0.28, 0);
    batGroup.add(cell);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 12), goldMat);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(cx, 0.28, 0.38);
    batGroup.add(cap);
  }

  // Label 6V pada pemegang bateri
  const bCanvas = document.createElement("canvas");
  bCanvas.width = 256;
  bCanvas.height = 80;
  const bctx = bCanvas.getContext("2d");
  bctx.fillStyle = "#1e293b";
  bctx.fillRect(0, 0, 256, 80);
  bctx.fillStyle = "#facc15";
  bctx.font = "800 32px 'Space Grotesk', sans-serif";
  bctx.textAlign = "center";
  bctx.fillText("BATERI / BATTERY 6V DC", 128, 52);
  const bTex = applySRGB(new THREE.CanvasTexture(bCanvas));
  const bLbl = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.32), new THREE.MeshBasicMaterial({ map: bTex }));
  bLbl.position.set(0, 0.44, 0);
  bLbl.rotation.x = -Math.PI / 2;
  batGroup.add(bLbl);
  group.add(batGroup);

  // Suis Pisau Interaktif di hadapan bateri
  const swGroup = new THREE.Group();
  swGroup.name = "SuisLitar";
  swGroup.position.set(0, 0, 0.55);

  const swBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.58), holderMat);
  swBase.position.y = 0.07;
  swBase.castShadow = true;
  swGroup.add(swBase);

  const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.28, metalness: 0.88 });
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.14), brassMat);
  postL.position.set(-0.36, 0.22, 0);
  swGroup.add(postL);
  const postR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.14), brassMat);
  postR.position.set(0.36, 0.22, 0);
  swGroup.add(postR);

  // Bilah suis berengsel + pemegang merah
  const bladePivot = new THREE.Group();
  bladePivot.position.set(-0.36, 0.26, 0);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.08), brassMat);
  blade.position.x = 0.38;
  bladePivot.add(blade);
  const handleMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.38, metalness: 0.1 });
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.26, 14), handleMat);
  handle.position.set(0.84, 0.08, 0);
  handle.rotation.z = -0.35;
  bladePivot.add(handle);
  swGroup.add(bladePivot);

  group.add(swGroup);

  let targetClosed = false;
  bladePivot.rotation.z = 0.72; // terbuka asal

  function setSwitchClosed(closed) {
    targetClosed = !!closed;
  }

  function updateSwitch(dt) {
    const goal = targetClosed ? 0.0 : 0.72;
    bladePivot.rotation.z += (goal - bladePivot.rotation.z) * Math.min(1, dt * 10);
  }

  function setHighlight(active) {
    handleMat.emissive = new THREE.Color(active ? 0xfb7185 : 0x000000);
    handleMat.emissiveIntensity = active ? 0.65 : 0;
  }

  return {
    group,
    switchHitObject: swGroup,
    setSwitchClosed,
    updateSwitch,
    setHighlight,
    batNegLocal: new THREE.Vector3(-0.62, 0.24, -0.55),
    batPosLocal: new THREE.Vector3(0.62, 0.24, -0.55),
    swLeftLocal: new THREE.Vector3(-0.36, 0.24, 0.55),
    swRightLocal: new THREE.Vector3(0.36, 0.24, 0.55)
  };
}

/**
 * 17. WAYAR PENYAMBUNG LENGKUNG (Insulated Connecting Wire via TubeGeometry).
 */
function createWireTube(pointsVec3, colorHex = 0xdc2626, radius = 0.024) {
  const curve = new THREE.CatmullRomCurve3(pointsVec3);
  const geo = new THREE.TubeGeometry(curve, 24, radius, 8, false);
  const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.45, metalness: 0.1 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  return mesh;
}

/**
 * 18. TABUNG UJI TERBALIK PENGUMPULAN GAS (Inverted Water-Filled Test Tube).
 */
function createInvertedTestTube(tagText = "Gas") {
  const group = new THREE.Group();
  group.name = `TabungUji_${tagText}`;

  const tubeH = 1.65;
  const rOut = 0.165;
  const rIn = 0.142;

  const glassMat = createGlassMaterial({ color: 0xf0f9ff, opacity: 0.36, roughness: 0.05 });

  // Profil tabung uji terbalik: mulut terbuka di y = 0, kubah tertutup di y = tubeH
  const pts = [
    new THREE.Vector2(rOut + 0.02, 0.0),
    new THREE.Vector2(rOut, 0.03),
    new THREE.Vector2(rOut, tubeH - rOut)
  ];
  for (let i = 1; i <= 10; i++) {
    const ang = (i / 10) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.cos(ang) * rOut, tubeH - rOut + Math.sin(ang) * rOut));
  }
  const tubeMesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), glassMat);
  tubeMesh.renderOrder = 6;
  group.add(tubeMesh);

  // Turus air di dalam tabung uji (menurun apabila gas terkumpul di kubah atas!)
  const maxWaterH = tubeH - rOut - 0.06;
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false
  });
  const waterMesh = new THREE.Mesh(new THREE.CylinderGeometry(rIn, rIn, 1.0, 24), waterMat);
  waterMesh.renderOrder = 3;
  group.add(waterMesh);

  // Poket gas berkilau halus di bahagian atas tabung uji apabila gas terkumpul
  const gasMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.0,
    depthWrite: false
  });
  const gasMesh = new THREE.Mesh(new THREE.CylinderGeometry(rIn * 0.98, rIn * 0.98, 1.0, 20), gasMat);
  gasMesh.renderOrder = 4;
  group.add(gasMesh);

  let gasFrac = 0;

  function setGasFraction(frac) {
    gasFrac = Math.max(0, Math.min(0.88, frac));
    const waterH = Math.max(0.06, maxWaterH * (1 - gasFrac));
    waterMesh.scale.set(1, waterH, 1);
    waterMesh.position.y = 0.03 + waterH / 2;

    const gasH = Math.max(0.02, maxWaterH * gasFrac);
    gasMesh.visible = gasFrac > 0.03;
    gasMesh.scale.set(1, gasH, 1);
    gasMesh.position.y = 0.03 + waterH + gasH / 2;
    gasMat.opacity = Math.min(0.24, gasFrac * 0.28);
  }

  function setWaterColor(colorObj) {
    waterMat.color.copy(colorObj);
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.45 : 0;
  }

  setGasFraction(0);

  return { group, setGasFraction, getGasFraction: () => gasFrac, setWaterColor, setHighlight, hitObject: group };
}

/**
 * 19. KAYU UJI BERBARA & MENYALA (Interactive Wooden Splint for O₂ & H₂ Tests).
 */
function createWoodenSplint(options = {}) {
  const group = new THREE.Group();
  group.name = "KayuUji";

  // Batang kayu nipis (hujung ujian pada x = 0, batang memanjang ke +x)
  const woodMat = new THREE.MeshStandardMaterial({ color: 0xd9a066, roughness: 0.82 });
  const stick = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.026, 0.052), woodMat);
  stick.position.set(0.76, 0, 0);
  group.add(stick);

  // Tangan bersarung tangan makmal memegang hujung kayu uji
  if (options.withHand !== false) {
    const splintHand = createLabHand({ side: "right", pose: "pinch", scale: 0.62 });
    splintHand.group.position.set(1.22, 0.01, 0.0);
    splintHand.group.rotation.set(0.15, 0.12, -0.10);
    group.add(splintHand.group);
  }

  // Hujung kayu uji berbara (merah menyala)
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0x292524,
    roughness: 0.9,
    emissive: new THREE.Color(0x000000),
    emissiveIntensity: 0
  });
  const tipMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.056), emberMat);
  tipMesh.position.set(0.04, 0, 0);
  group.add(tipMesh);

  // Nyalaan api kayu uji (menyala / menyala semula)
  const flameGroup = new THREE.Group();
  flameGroup.position.set(0.0, 0.02, 0);
  flameGroup.visible = false;

  const fOutGeo = new THREE.ConeGeometry(0.085, 0.34, 16);
  fOutGeo.translate(0, 0.17, 0);
  const fOutMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const fOut = new THREE.Mesh(fOutGeo, fOutMat);
  flameGroup.add(fOut);

  const fInGeo = new THREE.ConeGeometry(0.045, 0.20, 14);
  fInGeo.translate(0, 0.10, 0);
  const fInMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const fIn = new THREE.Mesh(fInGeo, fInMat);
  flameGroup.add(fIn);

  const fLight = new THREE.PointLight(0xfb923c, 1.4, 3.8);
  fLight.position.set(0, 0.16, 0);
  flameGroup.add(fLight);
  group.add(flameGroup);

  // Kilatan bunyi 'POP!' (untuk ujian gas hidrogen H₂)
  const popGeo = new THREE.SphereGeometry(0.24, 18, 14);
  const popMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const popFlash = new THREE.Mesh(popGeo, popMat);
  popFlash.visible = false;
  group.add(popFlash);

  let mode = "off"; // 'off' | 'glowing' | 'burning' | 'relight' | 'pop'
  let popAge = 0;

  function setMode(m) {
    mode = m;
    if (m === "pop") {
      popAge = 0;
      popFlash.visible = true;
    } else {
      popFlash.visible = false;
    }
    if (m === "glowing") {
      emberMat.emissive.setHex(0xef4444);
      emberMat.emissiveIntensity = 1.6;
      flameGroup.visible = false;
    } else if (m === "burning" || m === "relight") {
      emberMat.emissive.setHex(0xf97316);
      emberMat.emissiveIntensity = 1.2;
      flameGroup.visible = true;
    } else {
      emberMat.emissive.setHex(0x000000);
      emberMat.emissiveIntensity = 0;
      flameGroup.visible = false;
    }
  }

  function updateSplint(elapsedSec, dt) {
    if (mode === "glowing") {
      emberMat.emissiveIntensity = 1.35 + Math.sin(elapsedSec * 9) * 0.45;
    } else if (mode === "burning") {
      const k = 1 + Math.sin(elapsedSec * 24) * 0.12;
      flameGroup.scale.set(0.85, 0.9 * k, 0.85);
    } else if (mode === "relight") {
      // Menyala semula dengan marak (oksigen tulen!)
      const k = 1 + Math.sin(elapsedSec * 28) * 0.16;
      flameGroup.scale.set(1.45, 1.65 * k, 1.45);
      fLight.intensity = 2.4;
    } else if (mode === "pop") {
      popAge += dt;
      const p = Math.min(1, popAge / 0.55);
      const s = 0.4 + p * 2.2;
      popFlash.scale.set(s, s, s);
      popMat.opacity = (1 - p) * 0.95;
      if (p >= 1) {
        popFlash.visible = false;
        setMode("off"); // api padam selepas bunyi 'pop'!
      }
    }
  }

  return { group, setMode, updateSplint, hitObject: group };
}

/**
 * 20. ROD KACA (Glass Stirring Rod) dengan hablur ujian tepu pada hujung bawah.
 */
function createGlassRod() {
  const group = new THREE.Group();
  group.name = "RodKaca";

  const glassMat = createGlassMaterial({ color: 0xe0f2fe, opacity: 0.52, roughness: 0.05 });
  const rodH = 1.85;
  const rodMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, rodH, 16), glassMat);
  rodMesh.position.y = rodH / 2;
  group.add(rodMesh);

  // Hablur biru halus pada hujung rod kaca semasa ujian ketepuan (Langkah 4)
  const tipCrystals = new THREE.Group();
  const cMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    roughness: 0.12,
    metalness: 0.1,
    clearcoat: 1.0,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35
  });
  const cGeo = new THREE.OctahedronGeometry(0.035, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const cm = new THREE.Mesh(cGeo, cMat);
    cm.scale.set(0.8, 1.3, 0.7);
    cm.position.set(Math.cos(a) * 0.038, 0.06 + (i % 3) * 0.035, Math.sin(a) * 0.038);
    cm.rotation.set(i, i * 0.8, 0.4);
    tipCrystals.add(cm);
  }
  tipCrystals.visible = false;
  group.add(tipCrystals);

  function setCrystalTip(v) {
    tipCrystals.visible = !!v;
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.55 : 0;
  }

  return { group, setCrystalTip, setHighlight, hitObject: group };
}

/**
 * 21. CORONG TURAS KACA (Filter Funnel) — duduk kemas pada leher kelalang kon.
 */
function createFilterFunnel() {
  const group = new THREE.Group();
  group.name = "CorongTuras";

  const glassMat = createGlassMaterial({ color: 0xf0f9ff, opacity: 0.42, roughness: 0.06 });
  const pts = [
    new THREE.Vector2(0.055, 0.0),
    new THREE.Vector2(0.062, 0.52),
    new THREE.Vector2(0.48, 1.16),
    new THREE.Vector2(0.51, 1.19)
  ];
  const mesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 36), glassMat);
  mesh.renderOrder = 6;
  group.add(mesh);

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.45 : 0;
  }

  return { group, setHighlight, hitObject: group };
}

/**
 * 22. KERTAS TURAS BERLIPAT (Folded Filter Paper Cone) dengan baki turasan hitam CuO / hablur biru.
 */
function createFilterPaper() {
  const group = new THREE.Group();
  group.name = "KertasTuras";

  const paperMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.88,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const conePts = [
    new THREE.Vector2(0.015, 0.54),
    new THREE.Vector2(0.455, 1.24)
  ];
  const coneMesh = new THREE.Mesh(new THREE.LatheGeometry(conePts, 32), paperMat);
  coneMesh.renderOrder = 4;
  group.add(coneMesh);

  // Baki turasan hitam (CuO berlebihan) di dalam kon kertas turas
  const resMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.94, side: THREE.DoubleSide });
  const resPts = [
    new THREE.Vector2(0.018, 0.56),
    new THREE.Vector2(0.24, 0.89),
    new THREE.Vector2(0.001, 0.88)
  ];
  const residueMesh = new THREE.Mesh(new THREE.LatheGeometry(resPts, 24), resMat);
  residueMesh.visible = false;
  residueMesh.renderOrder = 5;
  group.add(residueMesh);

  // Hablur biru CuSO₄·5H₂O yang dituras pada Langkah 6
  const blueCrysGroup = new THREE.Group();
  const cMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 1.0
  });
  const cGeo = new THREE.OctahedronGeometry(0.07, 0);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const r = i < 3 ? 0.04 : 0.11;
    const cm = new THREE.Mesh(cGeo, cMat);
    cm.scale.set(1.2, 0.75, 0.9);
    cm.position.set(Math.cos(a) * r, 0.72 + (i % 3) * 0.04, Math.sin(a) * r);
    cm.rotation.set(i * 0.5, i * 0.9, 0.3);
    blueCrysGroup.add(cm);
  }
  blueCrysGroup.visible = false;
  group.add(blueCrysGroup);

  function setResidue(frac) {
    const f = Math.max(0, Math.min(1, frac));
    residueMesh.visible = f > 0.03;
    const s = 0.35 + f * 0.65;
    residueMesh.scale.set(s, s, s);
  }

  function setBlueCrystals(frac) {
    const f = Math.max(0, Math.min(1, frac));
    blueCrysGroup.visible = f > 0.03;
    blueCrysGroup.scale.setScalar(0.3 + f * 0.75);
  }

  function setHighlight(active) {
    paperMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    paperMat.emissiveIntensity = active ? 0.35 : 0;
  }

  return { group, setResidue, setBlueCrystals, setHighlight, hitObject: group };
}

/**
 * 23. MANGKUK PENYEJAT PORSELIN (Evaporating Dish) dengan larutan biru menyejat, wap & hablur rombus CuSO₄·5H₂O.
 */
function createEvaporatingDish() {
  const group = new THREE.Group();
  group.name = "MangkukPenyejat";

  const porcelainMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.18,
    metalness: 0.02,
    clearcoat: 0.8,
    side: THREE.DoubleSide
  });

  // Profil mangkuk penyejat porselin lebar cetek (LatheGeometry)
  const pts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.56, 0.14),
    new THREE.Vector2(0.76, 0.44),
    new THREE.Vector2(0.81, 0.47),
    new THREE.Vector2(0.75, 0.48),
    new THREE.Vector2(0.52, 0.19),
    new THREE.Vector2(0.32, 0.06),
    new THREE.Vector2(0.001, 0.06)
  ];
  const dishMesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 44), porcelainMat);
  dishMesh.castShadow = true;
  group.add(dishMesh);

  // Cecair biru larutan CuSO₄ dalam mangkuk penyejat (paras menurun daripada penuh -> 1/3 tepu)
  const liqMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.76,
    ior: 1.33,
    depthWrite: false
  });
  const liqDisc = new THREE.Mesh(new THREE.CircleGeometry(0.68, 36), liqMat);
  liqDisc.rotation.x = -Math.PI / 2;
  liqDisc.position.y = 0.36;
  liqDisc.visible = false;
  liqDisc.renderOrder = 3;
  group.add(liqDisc);

  // Hablur rombus biru berkilau CuSO₄·5H₂O yang membesar semasa penyejukan (Langkah 5)
  const crystalsGroup = new THREE.Group();
  const crysMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    roughness: 0.1,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    emissive: 0x0369a1,
    emissiveIntensity: 0.28
  });
  const rhombGeo = new THREE.OctahedronGeometry(0.11, 0);
  const crysSpecs = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + (i % 3) * 0.2;
    const rad = i < 4 ? 0.08 + i * 0.03 : 0.18 + (i % 4) * 0.085;
    const cm = new THREE.Mesh(rhombGeo, crysMat);
    cm.position.set(Math.cos(a) * rad, 0.11 + (i % 3) * 0.02, Math.sin(a) * rad);
    cm.rotation.set(0.3 + i * 0.4, i * 0.7, 0.25);
    const baseScale = new THREE.Vector3(1.35, 0.65, 0.85).multiplyScalar(0.75 + (i % 4) * 0.18);
    cm.scale.copy(baseScale);
    crystalsGroup.add(cm);
    crysSpecs.push({ mesh: cm, baseScale });
  }
  crystalsGroup.visible = false;
  group.add(crystalsGroup);

  // Wap penyejatan halus naik daripada mangkuk penyejat
  const steamArr = [];
  const stGeo = new THREE.SphereGeometry(0.08, 10, 8);
  for (let i = 0; i < 12; i++) {
    const sm = new THREE.Mesh(
      stGeo,
      new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0, depthWrite: false })
    );
    sm.visible = false;
    group.add(sm);
    steamArr.push({ mesh: sm, yOff: i / 12, ang: i * 1.4 });
  }
  let steamAmt = 0;

  function setLiquidLevel(frac) {
    const f = Math.max(0, Math.min(1, frac));
    liqDisc.visible = f > 0.02;
    // Paras y: 0.14 (1/3 tepu) hingga 0.38 (penuh)
    const y = 0.09 + f * 0.29;
    const r = 0.34 + f * 0.34;
    liqDisc.position.y = y;
    liqDisc.scale.set(r / 0.68, r / 0.68, 1);
    // Semakin tepu (f rendah), warna biru semakin pekat!
    const deepBlue = new THREE.Color(0x0369a1);
    const medBlue = new THREE.Color(0x0284c7);
    liqMat.color.copy(deepBlue).lerp(medBlue, f);
    liqMat.opacity = 0.88 - f * 0.18;
  }

  function setCrystalGrowth(frac) {
    const f = Math.max(0, Math.min(1, frac));
    crystalsGroup.visible = f > 0.02;
    for (const c of crysSpecs) {
      c.mesh.scale.copy(c.baseScale).multiplyScalar(0.12 + f * 0.95);
    }
  }

  function setSteam(amt) {
    steamAmt = Math.max(0, Math.min(1, amt));
    if (steamAmt <= 0.01) steamArr.forEach((s) => { s.mesh.visible = false; });
  }

  function updateSteam(dt) {
    if (steamAmt <= 0.01) return;
    for (const s of steamArr) {
      s.yOff = (s.yOff + dt * (0.45 + steamAmt * 0.5)) % 1.0;
      s.ang += dt * 1.1;
      const h = s.yOff;
      s.mesh.visible = true;
      s.mesh.position.set(Math.cos(s.ang) * (0.14 + h * 0.22), 0.42 + h * 1.25, Math.sin(s.ang) * (0.14 + h * 0.22));
      const sc = 0.6 + h * 1.6;
      s.mesh.scale.set(sc, sc * 0.85, sc);
      s.mesh.material.opacity = Math.sin(h * Math.PI) * 0.32 * steamAmt;
    }
  }

  function setHighlight(active) {
    porcelainMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    porcelainMat.emissiveIntensity = active ? 0.35 : 0;
  }

  return { group, setLiquidLevel, setCrystalGrowth, setSteam, updateSteam, setHighlight, hitObject: group };
}

/**
 * 24. VOLTMETER DIGITAL (0.00 – 5.00 V) dengan paparan LCD beresolusi tinggi & terminal (+)/(−).
 */
function createVoltmeter() {
  const group = new THREE.Group();
  group.name = "VoltmeterDigital";

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.38, metalness: 0.35 });
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.45 });

  // Badan voltmeter condong menghadap pengguna
  const housing = new THREE.Mesh(new THREE.BoxGeometry(1.52, 1.15, 0.84), bodyMat);
  housing.position.y = 0.58;
  housing.castShadow = true;
  group.add(housing);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.82, 0.06), bezelMat);
  trim.position.set(0, 0.72, 0.41);
  group.add(trim);

  // Terminal hitam (−, kiri) dan merah (+, kanan)
  const negTerm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.072, 0.18, 16),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35 })
  );
  negTerm.rotation.x = Math.PI / 2;
  negTerm.position.set(-0.42, 0.18, 0.48);
  group.add(negTerm);

  const posTerm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.072, 0.18, 16),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
  );
  posTerm.rotation.x = Math.PI / 2;
  posTerm.position.set(0.42, 0.18, 0.48);
  group.add(posTerm);

  // Paparan skrin LCD digital dinamik
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext("2d");
  const tex = applySRGB(new THREE.CanvasTexture(canvas));

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.26, 0.72),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  screenMesh.position.set(0, 0.72, 0.445);
  group.add(screenMesh);

  let targetV = 0;
  let displayV = 0;
  let lastKey = "";

  function drawLCD(v, active) {
    const valStr = `${v > 0.005 ? "+" : ""}${v.toFixed(2)} V`;
    const key = `${valStr}|${active ? 1 : 0}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, 512, 300);
    ctx.strokeStyle = active ? "#10b981" : "#334155";
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 284);

    // Header
    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 24px 'Space Grotesk', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("VOLTMETER DIGITAL", 28, 48);

    ctx.fillStyle = active ? "#34d399" : "#f59e0b";
    ctx.font = "700 20px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(active ? "● LITAR / CLOSED" : "○ TIADA ARUS / OPEN", 484, 48);

    // Nilai voltan besar
    ctx.fillStyle = active ? "#6ee7b7" : "#64748b";
    ctx.font = "700 94px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(valStr, 256, 162);

    // Label kekutuban bawah
    ctx.font = "700 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "#93c5fd";
    ctx.textAlign = "left";
    ctx.fillText("(−) ANOD / ANODE", 32, 262);
    ctx.fillStyle = "#fca5a5";
    ctx.textAlign = "right";
    ctx.fillText("KATOD / CATHODE (+)", 480, 262);

    tex.needsUpdate = true;
  }

  function setTargetVoltage(volts) {
    targetV = Math.max(0, volts);
  }

  function updateDisplay(dt) {
    displayV += (targetV - displayV) * Math.min(1, dt * 8.5);
    if (Math.abs(displayV - targetV) < 0.004) displayV = targetV;
    drawLCD(displayV, displayV > 0.05);
  }

  drawLCD(0, false);

  return {
    group,
    setTargetVoltage,
    updateDisplay,
    getVoltage: () => displayV,
    negTermLocal: new THREE.Vector3(-0.42, 0.18, 0.54),
    posTermLocal: new THREE.Vector3(0.42, 0.18, 0.54)
  };
}

/**
 * 25. TITIAN GARAM TIUB-U (U-Tube Salt Bridge berisi agar-agar KNO₃ + kapas).
 */
function createSaltBridge(spanHalfX = 1.15, legHeight = 1.15) {
  const group = new THREE.Group();
  group.name = "TitianGaram";

  // Lengkung tiub-U terbalik merentangi dua bikar
  const pts = [
    new THREE.Vector3(-spanHalfX, 0.0, 0),
    new THREE.Vector3(-spanHalfX, legHeight * 0.72, 0),
    new THREE.Vector3(-spanHalfX * 0.85, legHeight, 0),
    new THREE.Vector3(0, legHeight + 0.12, 0),
    new THREE.Vector3(spanHalfX * 0.85, legHeight, 0),
    new THREE.Vector3(spanHalfX, legHeight * 0.72, 0),
    new THREE.Vector3(spanHalfX, 0.0, 0)
  ];
  const curve = new THREE.CatmullRomCurve3(pts);

  // Sarung kaca luar tiub-U
  const glassMat = createGlassMaterial({ color: 0xf0f9ff, opacity: 0.42, roughness: 0.05 });
  const outerTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.115, 16, false), glassMat);
  outerTube.renderOrder = 6;
  group.add(outerTube);

  // Gel agar-agar KNO₃ putih lut cahaya di dalam tiub-U
  const gelMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.35,
    metalness: 0.0,
    transparent: true,
    opacity: 0.78
  });
  const innerGel = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.088, 14, false), gelMat);
  innerGel.renderOrder = 4;
  group.add(innerGel);

  // Penyumbat kapas putih di kedua-dua hujung tiub-U
  const cottonMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96 });
  const plugL = new THREE.Mesh(new THREE.SphereGeometry(0.10, 12, 10), cottonMat);
  plugL.scale.set(0.95, 1.2, 0.95);
  plugL.position.set(-spanHalfX, 0.02, 0);
  group.add(plugL);

  const plugR = plugL.clone();
  plugR.position.set(spanHalfX, 0.02, 0);
  group.add(plugR);

  // Label kecil "Titian Garam KNO₃" di bahagian atas lengkung
  const lCanvas = document.createElement("canvas");
  lCanvas.width = 256;
  lCanvas.height = 64;
  const lctx = lCanvas.getContext("2d");
  lctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  lctx.beginPath();
  lctx.roundRect(4, 4, 248, 56, 12);
  lctx.fill();
  lctx.strokeStyle = "#38bdf8";
  lctx.lineWidth = 4;
  lctx.stroke();
  lctx.fillStyle = "#e0f2fe";
  lctx.font = "800 22px 'Plus Jakarta Sans', sans-serif";
  lctx.textAlign = "center";
  lctx.textBaseline = "middle";
  lctx.fillText("Titian Garam / Salt Bridge", 128, 34);

  const lTex = applySRGB(new THREE.CanvasTexture(lCanvas));
  const lMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 0.28),
    new THREE.MeshBasicMaterial({ map: lTex, transparent: true, side: THREE.DoubleSide })
  );
  lMesh.position.set(0, legHeight + 0.34, 0.06);
  group.add(lMesh);

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.55 : 0;
  }

  return { group, setHighlight, hitObject: group };
}

/**
 * 26. CAWAN POLISTIRENA BERPENUTUP (Insulated Polystyrene Calorimeter Cup with Lid) — Termokimia T5 Bab 3.
 */
function createPolystyreneCup() {
  const group = new THREE.Group();
  group.name = "CawanPolistirena";

  // Tekstur buih polistirena halus
  const fCanvas = document.createElement("canvas");
  fCanvas.width = 256;
  fCanvas.height = 256;
  const fctx = fCanvas.getContext("2d");
  fctx.fillStyle = "#f8fafc";
  fctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const x = (i * 59) % 256;
    const y = (i * 97 + Math.floor(i / 6) * 17) % 256;
    fctx.fillStyle = i % 2 === 0 ? "rgba(203,213,225,0.35)" : "rgba(255,255,255,0.5)";
    fctx.beginPath();
    fctx.arc(x, y, 3.2, 0, Math.PI * 2);
    fctx.fill();
  }
  const foamTex = applySRGB(new THREE.CanvasTexture(fCanvas));
  foamTex.wrapS = THREE.RepeatWrapping;
  foamTex.wrapT = THREE.RepeatWrapping;
  foamTex.repeat.set(3, 2);

  const foamMat = new THREE.MeshStandardMaterial({
    map: foamTex,
    color: 0xf8fafc,
    roughness: 0.9,
    metalness: 0.0,
    side: THREE.DoubleSide
  });

  // Profil cawan polistirena berdinding penebat haba (LatheGeometry)
  const cupPts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.50, 0.0),
    new THREE.Vector2(0.54, 0.05),
    new THREE.Vector2(0.70, 1.38),
    new THREE.Vector2(0.76, 1.44),
    new THREE.Vector2(0.74, 1.48),
    new THREE.Vector2(0.64, 1.44),
    new THREE.Vector2(0.47, 0.09),
    new THREE.Vector2(0.001, 0.09)
  ];
  const cupMesh = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 40), foamMat);
  cupMesh.castShadow = true;
  cupMesh.receiveShadow = true;
  group.add(cupMesh);

  // Cecair di dalam cawan polistirena (0 -> 25 -> 50 cm³)
  const liqMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    roughness: 0.14,
    metalness: 0.0,
    transparent: true,
    opacity: 0.65,
    ior: 1.33
  });
  const liqMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.47, 1.0, 32), liqMat);
  liqMesh.visible = false;
  group.add(liqMesh);

  // Penutup penebat berlubang tengah untuk termometer
  const lidGroup = new THREE.Group();
  const lidPts = [
    new THREE.Vector2(0.09, 0.0),
    new THREE.Vector2(0.76, 0.0),
    new THREE.Vector2(0.78, 0.07),
    new THREE.Vector2(0.72, 0.09),
    new THREE.Vector2(0.09, 0.09)
  ];
  const lidMesh = new THREE.Mesh(new THREE.LatheGeometry(lidPts, 36), foamMat);
  lidMesh.castShadow = true;
  lidGroup.add(lidMesh);

  const collarMesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.095, 0.018, 10, 20),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5 })
  );
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.y = 0.09;
  lidGroup.add(collarMesh);

  lidGroup.position.set(1.42, 0.0, 0.25); // Terbuka di sisi tanpa bertindih tapak cawan
  group.add(lidGroup);

  let lidClosed = false;
  const LID_OPEN_POS = new THREE.Vector3(1.42, 0.0, 0.25);
  const LID_CLOSED_POS = new THREE.Vector3(0.0, 1.44, 0.0);

  function setLiquidVolume(volCm3) {
    const v = Math.max(0, Math.min(60, volCm3));
    liqMesh.visible = v > 0.5;
    const frac = v / 50.0;
    const h = 0.12 + frac * 0.72;
    liqMesh.scale.set(0.84 + frac * 0.16, h, 0.84 + frac * 0.16);
    liqMesh.position.y = 0.09 + h / 2;
  }

  function setWarmTint(level01) {
    const t = Math.max(0, Math.min(1, level01));
    liqMat.color.copy(new THREE.Color(0xdbeafe)).lerp(new THREE.Color(0xfecdd3), t * 0.45);
    liqMat.emissive = new THREE.Color(0xf43f5e);
    liqMat.emissiveIntensity = t * 0.18;
  }

  function setLidClosed(closed) {
    lidClosed = !!closed;
  }

  function updateLid(dt) {
    const target = lidClosed ? LID_CLOSED_POS : LID_OPEN_POS;
    lidGroup.position.lerp(target, Math.min(1, dt * 8));
  }

  function setHighlight(active) {
    foamMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    foamMat.emissiveIntensity = active ? 0.25 : 0;
  }

  return { group, setLiquidVolume, setWarmTint, setLidClosed, updateLid, setHighlight, hitObject: group };
}

/**
 * 27. JALUR GETAH BOLEH REGANG (Deformable Rubber Strip with Bulldog Clips) — Polimer T5 Bab 4.
 * Titik pangkal (y = 0) ialah klip gantung atas; jalur memanjang ke bawah sepanjang paksi -Y.
 */
function createRubberStrip(options = {}) {
  const baseLengthCm = options.baseLengthCm || 5.0;
  const cmScale = options.cmScale || 0.28; // 1 cm = 0.28 unit 3D (5 cm = 1.40 unit)
  const initialColor = options.color !== undefined ? options.color : 0xf3e5ab;
  const pointerSide = options.pointerSide || 1; // +1 tunjuk ke kanan, -1 tunjuk ke kiri
  const tagText = options.tagText || "";

  const group = new THREE.Group();
  group.name = options.name || "JalurGetah";

  const clipMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.72 });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.88 });

  // Klip bulldog atas pada y = 0
  const topClip = new THREE.Group();
  const topJaw = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.11), clipMetalMat);
  topJaw.position.y = 0.06;
  topJaw.castShadow = true;
  topClip.add(topJaw);
  const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.015, 8, 18), wireMat);
  topRing.position.y = 0.18;
  topClip.add(topRing);
  group.add(topClip);

  // Label kecil di atas klip jika diberikan
  if (tagText) {
    const tCanvas = document.createElement("canvas");
    tCanvas.width = 256;
    tCanvas.height = 72;
    const tctx = tCanvas.getContext("2d");
    tctx.fillStyle = "rgba(15, 23, 42, 0.92)";
    tctx.beginPath();
    tctx.roundRect(4, 4, 248, 64, 12);
    tctx.fill();
    tctx.strokeStyle = options.tagBorder || "#38bdf8";
    tctx.lineWidth = 4;
    tctx.stroke();
    tctx.fillStyle = "#f8fafc";
    tctx.font = "800 22px 'Plus Jakarta Sans', sans-serif";
    tctx.textAlign = "center";
    tctx.fillText(tagText, 128, 44);
    const tTex = applySRGB(new THREE.CanvasTexture(tCanvas));
    const tagMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 0.26),
      new THREE.MeshBasicMaterial({ map: tTex, transparent: true, side: THREE.DoubleSide })
    );
    tagMesh.position.set(0, 0.42, 0.04);
    group.add(tagMesh);
  }

  // Tekstur permukaan getah halus
  const rCanvas = document.createElement("canvas");
  rCanvas.width = 128;
  rCanvas.height = 256;
  const rctx = rCanvas.getContext("2d");
  rctx.fillStyle = "#ffffff";
  rctx.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 420; i++) {
    const x = (i * 37) % 128;
    const y = (i * 71) % 256;
    rctx.fillStyle = i % 2 === 0 ? "rgba(0,0,0,0.045)" : "rgba(255,255,255,0.06)";
    rctx.fillRect(x, y, 3, 2);
  }
  const rubberTex = applySRGB(new THREE.CanvasTexture(rCanvas));

  const stripMat = new THREE.MeshStandardMaterial({
    color: initialColor,
    map: rubberTex,
    roughness: 0.72,
    metalness: 0.04
  });

  // Geometri jalur berpusat di bahagian atas (top at y = 0, memanjang ke y = -1)
  const stripGeo = new THREE.BoxGeometry(0.24, 1.0, 0.045);
  stripGeo.translate(0, -0.5, 0);
  const stripMesh = new THREE.Mesh(stripGeo, stripMat);
  stripMesh.castShadow = true;
  stripMesh.receiveShadow = true;
  group.add(stripMesh);

  // Klip bawah + cangkuk pemberat + penunjuk skala pembaris
  const bottomClip = new THREE.Group();
  const botJaw = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.12, 0.10), clipMetalMat);
  botJaw.position.y = -0.05;
  botJaw.castShadow = true;
  bottomClip.add(botJaw);

  const botHook = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 16), wireMat);
  botHook.position.y = -0.15;
  bottomClip.add(botHook);

  // Jarum penunjuk ufuk ke arah pembaris tepat pada paras hujung jalur (y = 0 dalam ruang bottomClip)
  const ptrMat = new THREE.MeshBasicMaterial({ color: options.pointerColor || 0xf43f5e });
  const ptrBar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.022, 0.022), ptrMat);
  ptrBar.position.set(pointerSide * 0.24, 0, 0.03);
  bottomClip.add(ptrBar);
  const ptrTip = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.09, 10), ptrMat);
  ptrTip.rotation.z = pointerSide > 0 ? -Math.PI / 2 : Math.PI / 2;
  ptrTip.position.set(pointerSide * 0.39, 0, 0.03);
  bottomClip.add(ptrTip);

  group.add(bottomClip);

  let currentCm = baseLengthCm;
  const colRaw = new THREE.Color(0xf3e5ab);
  const colVulc = new THREE.Color(0xd99b52);

  function setLengthCm(cm) {
    currentCm = Math.max(2.0, Math.min(11.0, cm));
    const worldLen = currentCm * cmScale;
    const stretchRatio = currentCm / baseLengthCm;
    const lateralScale = 1 / Math.sqrt(Math.max(0.65, stretchRatio));
    stripMesh.scale.set(lateralScale, worldLen, Math.max(0.75, lateralScale));
    bottomClip.position.y = -worldLen;
  }

  function setVulcanizedVisual(level01) {
    const t = Math.max(0, Math.min(1, level01));
    stripMat.color.copy(colRaw).lerp(colVulc, t);
    stripMat.roughness = 0.78 - t * 0.24;
  }

  function setPointerVisible(vis) {
    ptrBar.visible = !!vis;
    ptrTip.visible = !!vis;
  }

  function setHighlight(active) {
    stripMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    stripMat.emissiveIntensity = active ? 0.45 : 0;
  }

  setLengthCm(baseLengthCm);

  return {
    group,
    setLengthCm,
    setVulcanizedVisual,
    setPointerVisible,
    setHighlight,
    getLengthCm: () => currentCm,
    getHookLocalY: () => -(currentCm * cmScale) - 0.19,
    hitObject: group
  };
}

/**
 * 28. PEMBARIS MILIMETER MENEGAK (Vertical Millimeter Ruler 0–10 cm) — Polimer T5 Bab 4.
 * Garis 0.0 cm sejajar tepat pada y = 0 dalam ruang tempatan, dan 10.0 cm pada y = -10 * cmScale.
 */
function createRuler(options = {}) {
  const maxCm = options.maxCm || 10;
  const cmScale = options.cmScale || 0.28;
  const bottomUp = !!options.bottomUp;
  const valueMultiplier = Number(options.valueMultiplier) || 1;
  const marginTop = 0.18;
  const marginBot = 0.22;
  const totalHeight = maxCm * cmScale + marginTop + marginBot;
  const width = 0.42;

  const group = new THREE.Group();
  group.name = "PembarisMilimeter";

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Latar belakang pembaris kayu/plastik makmal kuning krim berkontras tinggi
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(0, 0, 256, 1024);
  ctx.strokeStyle = "#b45309";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 1016);

  const pxPerUnit = 1024 / totalHeight;
  const zeroY = bottomUp ? (1024 - marginBot * pxPerUnit) : (marginTop * pxPerUnit);

  // Senggatan 0.0 cm hingga maxCm (setiap 0.1 cm = 1 mm)
  const totalMm = Math.round(maxCm * 10);
  for (let mm = 0; mm <= totalMm; mm++) {
    const deltaPx = (mm / 10) * cmScale * pxPerUnit;
    const y = bottomUp ? (zeroY - deltaPx) : (zeroY + deltaPx);
    const isCm = mm % 10 === 0;
    const isHalf = mm % 5 === 0 && !isCm;
    const tickLen = isCm ? 56 : isHalf ? 36 : 20;

    ctx.strokeStyle = isCm ? "#0f172a" : "#334155";
    ctx.lineWidth = isCm ? 4.5 : isHalf ? 3 : 1.8;

    // Senggatan sebelah kiri
    ctx.beginPath();
    ctx.moveTo(8, y);
    ctx.lineTo(8 + tickLen, y);
    ctx.stroke();

    // Senggatan sebelah kanan
    ctx.beginPath();
    ctx.moveTo(248, y);
    ctx.lineTo(248 - tickLen, y);
    ctx.stroke();

    if (isCm) {
      const cmVal = Math.round((mm / 10) * valueMultiplier * 10) / 10;
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 34px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(cmVal), 128, y);
    }
  }

  // Unit "cm"
  ctx.fillStyle = "#b45309";
  ctx.font = "800 26px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("cm", 128, bottomUp ? 28 : 1024 - 22);

  const tex = applySRGB(new THREE.CanvasTexture(canvas));
  const frontMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.08 });
  const sideMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55, metalness: 0.05 });

  const bodyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(width, totalHeight, 0.06),
    [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat]
  );
  // Apabila bottomUp=true, 0 cm berada di local y = 0 dan pembaris memanjang ke ATAS (+y) supaya tidak menembusi meja!
  bodyMesh.position.y = bottomUp ? (totalHeight / 2 - marginBot) : (marginTop - totalHeight / 2);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  return { group, maxCm, cmScale, hitObject: group };
}

/**
 * 29. PEMBERAT BERSLOT 50 g (Brass Slotted Weight with Hook) — Polimer T5 Bab 4.
 * Titik pangkal (y = 0) berada di hujung atas cangkuk supaya mudah digantung pada klip bawah jalur getah.
 */
function createSlottedWeight(massLabel = "50 g") {
  const group = new THREE.Group();
  group.name = `Pemberat_${massLabel}`;

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4a017,
    roughness: 0.28,
    metalness: 0.82
  });
  const darkBrassMat = new THREE.MeshStandardMaterial({
    color: 0x78560a,
    roughness: 0.42,
    metalness: 0.68
  });

  // Cangkuk atas pada y = 0
  const hookArc = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 10, 20, Math.PI * 1.45), brassMat);
  hookArc.position.set(0, -0.05, 0);
  hookArc.rotation.z = -Math.PI * 0.22;
  group.add(hookArc);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.16, 12), brassMat);
  stem.position.y = -0.17;
  group.add(stem);

  // Badan silinder pemberat berslot
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.36, 28), brassMat);
  body.position.y = -0.42;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Alur slot gelap di sisi
  const slotRing = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.37, 0.24), darkBrassMat);
  slotRing.position.set(0, -0.42, -0.12);
  group.add(slotRing);

  // Tapak berpinggir sedikit lebar
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 28), brassMat);
  foot.position.y = -0.60;
  foot.castShadow = true;
  group.add(foot);

  // Label "50 g" pada bahagian hadapan pemberat
  const lCanvas = document.createElement("canvas");
  lCanvas.width = 160;
  lCanvas.height = 80;
  const lctx = lCanvas.getContext("2d");
  lctx.fillStyle = "rgba(15,23,42,0.88)";
  lctx.beginPath();
  lctx.roundRect(8, 10, 144, 60, 10);
  lctx.fill();
  lctx.fillStyle = "#fde047";
  lctx.font = "800 36px 'JetBrains Mono', monospace";
  lctx.textAlign = "center";
  lctx.fillText(massLabel, 80, 52);
  const lTex = applySRGB(new THREE.CanvasTexture(lCanvas));
  const lblMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.226, 0.226, 0.18, 20, 1, true, -0.68, 1.36),
    new THREE.MeshBasicMaterial({ map: lTex, transparent: true })
  );
  lblMesh.position.y = -0.42;
  group.add(lblMesh);

  function setHighlight(active) {
    brassMat.emissive = new THREE.Color(active ? 0xfacc15 : 0x000000);
    brassMat.emissiveIntensity = active ? 0.45 : 0;
  }

  return { group, setHighlight, height: 0.63, hitObject: group };
}

/**
 * 30. PENIMBANG ELEKTRONIK DIGITAL (Electronic Balance 0.00 g) — T4 Bab 3 Formula Empirik.
 */
function createElectronicBalance() {
  const group = new THREE.Group();
  group.name = "PenimbangElektronik";

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.38, metalness: 0.12 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.25 });
  const panMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.22, metalness: 0.88 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.22, 1.55), bodyMat);
  base.position.y = 0.11;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.14, 0.42), darkMat);
  bezel.position.set(0, 0.12, 0.62);
  bezel.rotation.x = -0.35;
  group.add(bezel);

  // Piring penimbang keluli tahan karat di bahagian atas
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.54, 0.05, 32), panMat);
  pan.position.set(0, 0.25, -0.06);
  pan.castShadow = true;
  pan.receiveShadow = true;
  group.add(pan);

  // Skrin LCD dinamik (0.00 g)
  const lcdCanvas = document.createElement("canvas");
  lcdCanvas.width = 256;
  lcdCanvas.height = 96;
  const lctx = lcdCanvas.getContext("2d");
  const lcdTex = applySRGB(new THREE.CanvasTexture(lcdCanvas));
  const lcdMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.28),
    new THREE.MeshBasicMaterial({ map: lcdTex })
  );
  lcdMesh.position.set(0, 0.16, 0.855);
  lcdMesh.rotation.x = -0.35;
  group.add(lcdMesh);

  let lastStr = "";
  function setMass(grams) {
    const val = Math.max(0, Number(grams) || 0);
    const txt = `${val.toFixed(2)} g`;
    if (txt === lastStr) return;
    lastStr = txt;
    lctx.fillStyle = "#062e23";
    lctx.fillRect(0, 0, 256, 96);
    lctx.strokeStyle = "#10b981";
    lctx.lineWidth = 4;
    lctx.strokeRect(4, 4, 248, 88);
    lctx.fillStyle = "#34d399";
    lctx.font = "800 44px 'JetBrains Mono', monospace";
    lctx.textAlign = "right";
    lctx.textBaseline = "middle";
    lctx.fillText(txt, 236, 52);
    lcdTex.needsUpdate = true;
  }

  function setHighlight(active) {
    panMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    panMat.emissiveIntensity = active ? 0.35 : 0;
  }

  setMass(0);

  return { group, setMass, setHighlight, panTopY: 0.275, panCenterZ: -0.06, hitObject: group };
}

/**
 * 31. TAKUNG KACA BERISI AIR (Glass Water Trough) — Kumpulan 1 (T4 B4) & Sesaran Air (T4 B7).
 */
function createGlassTrough(radius = 1.15, height = 0.72) {
  const group = new THREE.Group();
  group.name = "TakungKaca";

  const glassMat = createGlassMaterial({ color: 0xeef8ff, opacity: 0.34, roughness: 0.06 });
  const pts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(radius * 0.96, 0.0),
    new THREE.Vector2(radius, 0.05),
    new THREE.Vector2(radius, height),
    new THREE.Vector2(radius + 0.04, height + 0.03)
  ];
  const shell = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), glassMat);
  shell.castShadow = true;
  shell.renderOrder = 5;
  group.add(shell);

  const waterH = height * 0.72;
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd, roughness: 0.1, metalness: 0.0,
    transparent: true, opacity: 0.45, ior: 1.33, depthWrite: false
  });
  const waterMesh = new THREE.Mesh(new THREE.CylinderGeometry(radius - 0.03, radius - 0.04, waterH, 36), waterMat);
  waterMesh.position.y = 0.04 + waterH / 2;
  waterMesh.renderOrder = 3;
  group.add(waterMesh);

  function setWaterColor(colorHex, opacity) {
    waterMat.color.setHex(colorHex);
    if (typeof opacity === "number") waterMat.opacity = opacity;
  }

  return { group, waterSurfaceY: 0.04 + waterH, radius, setWaterColor, hitObject: group };
}

/**
 * 32. SALUR PENGHANTAR KACA & PENYUMBAT GETAH (Delivery Tube with Rubber Stopper) — T4 B7 Sesaran Air.
 */
function createDeliveryTube(points) {
  const group = new THREE.Group();
  group.name = "SalurPenghantar";

  const vecs = (points || [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.75, 0),
    new THREE.Vector3(1.1, 0.95, 0),
    new THREE.Vector3(2.1, 0.35, 0)
  ]).map((p) => (p.isVector3 ? p : new THREE.Vector3(p[0], p[1], p[2])));

  const curve = new THREE.CatmullRomCurve3(vecs);
  const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.032, 12, false);
  const tubeMesh = new THREE.Mesh(tubeGeo, createGlassMaterial({ opacity: 0.58 }));
  tubeMesh.renderOrder = 5;
  group.add(tubeMesh);

  const stopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.145, 0.22, 22),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
  );
  stopper.position.copy(vecs[0]);
  group.add(stopper);

  return { group, curve, hitObject: group };
}

/**
 * 33. BEKAS KUPRUM / KALORIMETER (Copper Can) — T5 Bab 11 (SP 11.2.4) Haba Pembakaran Alkohol.
 */
function createCopperCan() {
  const group = new THREE.Group();
  group.name = "BekasKuprum";

  const radius = 0.62;
  const height = 1.24;
  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97736,
    roughness: 0.24,
    metalness: 0.86,
    side: THREE.DoubleSide
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x9a4a1d,
    roughness: 0.36,
    metalness: 0.78,
    side: THREE.BackSide
  });

  // Badan silinder logam kuprum + tapak
  const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.98, height, 40, 1, true), copperMat);
  body.position.y = height / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const innerWall = new THREE.Mesh(new THREE.CylinderGeometry(radius - 0.015, radius * 0.96, height - 0.02, 36, 1, true), innerMat);
  innerWall.position.y = height / 2;
  group.add(innerWall);

  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.98, radius * 0.98, 0.035, 36), copperMat);
  bottom.position.y = 0.018;
  bottom.castShadow = true;
  group.add(bottom);

  // Lapisan jelaga nipis di bawah bekas kuprum semasa pembakaran
  const sootMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.98, metalness: 0.0, transparent: true, opacity: 0.0 });
  const sootDisc = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.92, 28), sootMat);
  sootDisc.rotation.x = Math.PI / 2;
  sootDisc.position.y = -0.002;
  group.add(sootDisc);

  // Bibir gulung kuprum di bahagian atas
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.012, 0.026, 12, 36), copperMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = height;
  group.add(rim);

  // Label hadapan "Bekas Kuprum"
  const lCan = document.createElement("canvas");
  lCan.width = 256;
  lCan.height = 112;
  const lctx = lCan.getContext("2d");
  lctx.fillStyle = "rgba(15,23,42,0.84)";
  lctx.beginPath();
  lctx.roundRect(8, 10, 240, 92, 14);
  lctx.fill();
  lctx.strokeStyle = "#f59e0b";
  lctx.lineWidth = 4;
  lctx.stroke();
  lctx.fillStyle = "#fef3c7";
  lctx.font = "800 30px 'Space Grotesk', sans-serif";
  lctx.textAlign = "center";
  lctx.fillText("Bekas Kuprum", 128, 52);
  lctx.fillStyle = "#7dd3fc";
  lctx.font = "700 22px 'JetBrains Mono', monospace";
  lctx.fillText("Kalorimeter", 128, 84);
  const lTex = applySRGB(new THREE.CanvasTexture(lCan));
  const lbl = new THREE.Mesh(
    new THREE.CylinderGeometry(radius + 0.008, radius + 0.008, 0.36, 28, 1, true, -0.68, 1.36),
    new THREE.MeshBasicMaterial({ map: lTex, transparent: true })
  );
  lbl.position.y = height * 0.48;
  group.add(lbl);

  // Air suling di dalam bekas kuprum
  const maxWaterH = height * 0.78;
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.08,
    metalness: 0.0,
    transparent: true,
    opacity: 0.62,
    ior: 1.33
  });
  const waterMesh = new THREE.Mesh(new THREE.CylinderGeometry(radius - 0.028, radius - 0.032, 1.0, 32), waterMat);
  waterMesh.visible = false;
  waterMesh.renderOrder = 3;
  group.add(waterMesh);

  function setWaterLevel(frac) {
    const f = Math.max(0, Math.min(1, frac));
    waterMesh.visible = f > 0.01;
    const h = Math.max(0.02, f * maxWaterH);
    waterMesh.scale.set(1, h, 1);
    waterMesh.position.y = 0.04 + h / 2;
  }

  function setSoot(alpha01) {
    sootMat.opacity = Math.max(0, Math.min(0.85, alpha01));
  }

  function setHighlight(active) {
    copperMat.emissive = new THREE.Color(active ? 0xf59e0b : 0x000000);
    copperMat.emissiveIntensity = active ? 0.35 : 0;
  }

  return { group, setWaterLevel, setSoot, setHighlight, topY: height, radius, hitObject: group };
}

/**
 * 34. PELITA ALKOHOL DENGAN SUMBU & PENUTUP (Spirit Lamp) — T5 Bab 11 (SP 11.2.4).
 */
function createSpiritLamp(alcoholLabel = "Metanol", liquidHex = 0xe0f2fe) {
  const group = new THREE.Group();
  group.name = "PelitaAlkohol";

  const glassMat = createGlassMaterial({ color: 0xf0f9ff, opacity: 0.42, roughness: 0.07 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.28, metalness: 0.85 });
  const wickMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.95 });
  const charredMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.95 });

  // Badan kaca pelita (LatheGeometry bulat-bahu klasik)
  const pts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.36, 0.0),
    new THREE.Vector2(0.42, 0.07),
    new THREE.Vector2(0.42, 0.46),
    new THREE.Vector2(0.34, 0.62),
    new THREE.Vector2(0.15, 0.70),
    new THREE.Vector2(0.15, 0.84)
  ];
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 36), glassMat);
  body.castShadow = true;
  body.renderOrder = 5;
  group.add(body);

  // Cecair alkohol di dalam pelita (3/4 penuh)
  const fuelMat = new THREE.MeshPhysicalMaterial({
    color: liquidHex,
    roughness: 0.1,
    transparent: true,
    opacity: 0.56,
    ior: 1.36,
    depthWrite: false
  });
  const fuelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.0, 30), fuelMat);
  fuelMesh.renderOrder = 3;
  group.add(fuelMesh);

  // Kolar loyang & pemegang sumbu
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.12, 24), brassMat);
  collar.position.y = 0.86;
  group.add(collar);

  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.16, 18), brassMat);
  holder.position.y = 0.96;
  group.add(holder);

  // Sumbu kapas (terendam ke dalam alkohol + terjulur keluar di atas)
  const wickInner = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.88, 14), wickMat);
  wickInner.position.y = 0.48;
  group.add(wickInner);

  const wickTip = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.16, 14), charredMat);
  wickTip.position.y = 1.08;
  group.add(wickTip);

  // Penutup pelita (dipasang semasa menimbang bagi mengelak penyejatan alkohol)
  const capGroup = new THREE.Group();
  const capBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.155, 0.28, 22), brassMat);
  capBody.position.y = 1.05;
  capGroup.add(capBody);
  const capKnob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 12), brassMat);
  capKnob.position.y = 1.21;
  capGroup.add(capKnob);
  group.add(capGroup);

  // Nyalaan api pelita (lapisan teras biru + nyalaan kuning-jingga + cahaya dinamik)
  const flameGroup = new THREE.Group();
  flameGroup.position.set(0, 1.15, 0);
  const outerFlameMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.86 });
  const outerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.46, 18), outerFlameMat);
  outerFlame.position.y = 0.21;
  flameGroup.add(outerFlame);

  const innerFlameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 });
  const innerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.24, 16), innerFlameMat);
  innerFlame.position.y = 0.11;
  flameGroup.add(innerFlame);

  const flameLight = new THREE.PointLight(0xfb923c, 1.8, 4.5);
  flameLight.position.set(0, 0.24, 0);
  flameGroup.add(flameLight);
  flameGroup.visible = false;
  group.add(flameGroup);

  // Label alkohol boleh dikemas kini
  const lCan = document.createElement("canvas");
  lCan.width = 256;
  lCan.height = 96;
  const lctx = lCan.getContext("2d");
  const lTex = applySRGB(new THREE.CanvasTexture(lCan));
  const lbl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.428, 0.428, 0.24, 24, 1, true, -0.78, 1.56),
    new THREE.MeshBasicMaterial({ map: lTex, transparent: true })
  );
  lbl.position.y = 0.30;
  lbl.renderOrder = 6;
  group.add(lbl);

  function setLabel(nameText, formulaText) {
    lctx.clearRect(0, 0, 256, 96);
    lctx.fillStyle = "rgba(15,23,42,0.88)";
    lctx.beginPath();
    lctx.roundRect(8, 8, 240, 80, 12);
    lctx.fill();
    lctx.strokeStyle = "#38bdf8";
    lctx.lineWidth = 4;
    lctx.stroke();
    lctx.fillStyle = "#f8fafc";
    lctx.font = "800 28px 'Space Grotesk', sans-serif";
    lctx.textAlign = "center";
    lctx.fillText(nameText || "Alkohol", 128, 44);
    if (formulaText) {
      lctx.fillStyle = "#fde68a";
      lctx.font = "700 21px 'JetBrains Mono', monospace";
      lctx.fillText(formulaText, 128, 74);
    }
    lTex.needsUpdate = true;
  }

  function setFuelLevel(frac) {
    const f = Math.max(0.05, Math.min(1, frac));
    const h = 0.48 * f;
    fuelMesh.scale.set(1, h, 1);
    fuelMesh.position.y = 0.05 + h / 2;
  }

  let isLit = false;
  function setCapOn(on) {
    capGroup.visible = !!on;
    if (on) {
      isLit = false;
      flameGroup.visible = false;
    }
  }

  function setLit(lit) {
    isLit = !!lit;
    if (isLit) capGroup.visible = false;
    flameGroup.visible = isLit;
  }

  function updateFlame(elapsed, sootiness = 0) {
    if (!isLit) return;
    const flick = 1 + Math.sin(elapsed * 22) * 0.08 + Math.cos(elapsed * 37) * 0.05;
    outerFlame.scale.set(1 + Math.sin(elapsed * 18) * 0.05, flick, 1);
    innerFlame.scale.set(1, 0.96 + Math.cos(elapsed * 26) * 0.07, 1);
    outerFlameMat.color.setHex(sootiness > 0.5 ? 0xf59e0b : 0xf97316);
    flameLight.intensity = 1.65 + Math.sin(elapsed * 25) * 0.35;
  }

  function setHighlight(active) {
    brassMat.emissive = new THREE.Color(active ? 0xf59e0b : 0x000000);
    brassMat.emissiveIntensity = active ? 0.4 : 0;
  }

  setLabel(alcoholLabel, "");
  setFuelLevel(0.75);
  setCapOn(true);

  return { group, setLit, setCapOn, setFuelLevel, setLabel, updateFlame, setHighlight, topY: 1.24, hitObject: group };
}

/**
 * 35. PENGADANG ANGIN (3-Panel Lab Windshield) — T5 Bab 11 (SP 11.2.4) Haba Pembakaran.
 */
function createWindshield() {
  const group = new THREE.Group();
  group.name = "PengadangAngin";

  const panelH = 2.25;
  const panelW = 2.45;
  const sideW = 1.68;
  const thick = 0.05;

  const shieldMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.42,
    metalness: 0.62
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.5,
    metalness: 0.5
  });

  // Panel belakang
  const back = new THREE.Mesh(new THREE.BoxGeometry(panelW, panelH, thick), shieldMat);
  back.position.set(0, panelH / 2, -1.25);
  back.receiveShadow = true;
  back.castShadow = true;
  group.add(back);

  // Panel kiri & kanan (menghadap ke hadapan terbuka supaya susunan radas jelas dilihat)
  const left = new THREE.Mesh(new THREE.BoxGeometry(thick, panelH, sideW), shieldMat);
  left.position.set(-panelW / 2 - 0.16, panelH / 2, -0.44);
  left.rotation.y = 0.22;
  left.castShadow = true;
  left.receiveShadow = true;
  group.add(left);

  const right = new THREE.Mesh(new THREE.BoxGeometry(thick, panelH, sideW), shieldMat);
  right.position.set(panelW / 2 + 0.16, panelH / 2, -0.44);
  right.rotation.y = -0.22;
  right.castShadow = true;
  right.receiveShadow = true;
  group.add(right);

  // Bingkai label kecil "PENGADANG ANGIN" di bahagian atas panel belakang
  const sCan = document.createElement("canvas");
  sCan.width = 512;
  sCan.height = 64;
  const sctx = sCan.getContext("2d");
  sctx.fillStyle = "#1e293b";
  sctx.fillRect(0, 0, 512, 64);
  sctx.fillStyle = "#e2e8f0";
  sctx.font = "800 28px 'Space Grotesk', sans-serif";
  sctx.textAlign = "center";
  sctx.textBaseline = "middle";
  sctx.fillText("PENGADANG ANGIN (KURANGKAN KEHILANGAN HABA)", 256, 33);
  const sTex = applySRGB(new THREE.CanvasTexture(sCan));
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.24), new THREE.MeshBasicMaterial({ map: sTex }));
  banner.position.set(0, panelH - 0.18, -1.215);
  group.add(banner);

  // Engsel sudut
  [-1, 1].forEach((dir) => {
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, panelH, 12), trimMat);
    hinge.position.set(dir * (panelW / 2), panelH / 2, -1.25);
    group.add(hinge);
  });

  function setVisible(v) {
    group.visible = !!v;
  }

  function setHighlight(active) {
    shieldMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    shieldMat.emissiveIntensity = active ? 0.28 : 0;
  }

  return { group, setVisible, setHighlight, hitObject: group };
}

/**
 * 36. KELALANG VOLUMETRIK 100 cm³ (Volumetric Flask with Meniscus Calibration Ring & Stopper) — T4 Bab 6 SP 6.6.2.
 */
function createVolumetricFlask(volumeLabel = "100 cm³") {
  const group = new THREE.Group();
  group.name = "KelalangVolumetrik";

  const glassMat = createGlassMaterial({
    color: 0xf0f9ff,
    opacity: 0.36,
    roughness: 0.05
  });

  // Profil kelalang volumetrik (tapak rata, perut bentuk pir, leher panjang tirus hingga y = 2.68)
  const pts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.62, 0.14),
    new THREE.Vector2(0.65, 0.44),
    new THREE.Vector2(0.50, 0.82),
    new THREE.Vector2(0.24, 1.15),
    new THREE.Vector2(0.135, 1.38),
    new THREE.Vector2(0.132, 2.58),
    new THREE.Vector2(0.168, 2.68),
    new THREE.Vector2(0.142, 2.69)
  ];
  const flaskMesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), glassMat);
  flaskMesh.castShadow = true;
  flaskMesh.renderOrder = 6;
  group.add(flaskMesh);

  // Gelang tanda senggatan penentukuran (100 cm³) pada leher kelalang (markY = 2.04)
  const markY = 2.04;
  const markRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.136, 0.009, 10, 32),
    new THREE.MeshBasicMaterial({ color: 0xf8fafc })
  );
  markRing.rotation.x = Math.PI / 2;
  markRing.position.y = markY;
  markRing.renderOrder = 7;
  group.add(markRing);

  // Label bercetak pada perut kelalang volumetrik
  const lblCanvas = document.createElement("canvas");
  lblCanvas.width = 256;
  lblCanvas.height = 144;
  const lctx = lblCanvas.getContext("2d");
  lctx.clearRect(0, 0, 256, 144);
  lctx.fillStyle = "rgba(248,250,252,0.92)";
  lctx.beginPath();
  lctx.roundRect(14, 12, 228, 120, 14);
  lctx.fill();
  lctx.strokeStyle = "#0284c7";
  lctx.lineWidth = 5;
  lctx.stroke();
  lctx.fillStyle = "#0f172a";
  lctx.font = "800 38px 'Space Grotesk', sans-serif";
  lctx.textAlign = "center";
  lctx.fillText(volumeLabel, 128, 64);
  lctx.fillStyle = "#0284c7";
  lctx.font = "700 20px 'JetBrains Mono', monospace";
  lctx.fillText("20 °C • ±0.10 cm³", 128, 104);

  const lblTex = applySRGB(new THREE.CanvasTexture(lblCanvas));
  const lblMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.656, 0.612, 0.36, 24, 1, true, -0.58, 1.16),
    new THREE.MeshBasicMaterial({ map: lblTex, transparent: true })
  );
  lblMesh.position.y = 0.44;
  lblMesh.renderOrder = 7;
  group.add(lblMesh);

  // Cecair di dalam perut kelalang (0..88 cm³)
  const liqMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    roughness: 0.10,
    transparent: true,
    opacity: 0.50,
    ior: 1.33,
    depthWrite: false
  });
  const bulbPts = [
    new THREE.Vector2(0.001, 0.03),
    new THREE.Vector2(0.43, 0.03),
    new THREE.Vector2(0.59, 0.16),
    new THREE.Vector2(0.61, 0.44),
    new THREE.Vector2(0.47, 0.80),
    new THREE.Vector2(0.22, 1.12),
    new THREE.Vector2(0.115, 1.35),
    new THREE.Vector2(0.001, 1.35)
  ];
  const bulbLiq = new THREE.Mesh(new THREE.LatheGeometry(bulbPts, 32), liqMat);
  bulbLiq.visible = false;
  bulbLiq.renderOrder = 3;
  group.add(bulbLiq);

  // Turus cecair di dalam leher kelalang (88..104 cm³)
  const neckLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 1.0, 24), liqMat);
  neckLiq.visible = false;
  neckLiq.renderOrder = 3;
  group.add(neckLiq);

  // Permukaan meniskus cekung (dasar cekung meniskus berada tepat pada y = markY apabila vol = 100.0 cm³!)
  const menPts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.055, 0.006),
    new THREE.Vector2(0.092, 0.022),
    new THREE.Vector2(0.114, 0.048)
  ];
  const meniscusMesh = new THREE.Mesh(
    new THREE.LatheGeometry(menPts, 28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
  );
  meniscusMesh.visible = false;
  meniscusMesh.renderOrder = 5;
  group.add(meniscusMesh);

  // Penyumbat polipropilena biru (boleh dipasang & ditanggalkan)
  const stopperGroup = new THREE.Group();
  const stopMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.42, metalness: 0.08 });
  const stopPlug = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.108, 0.28, 22), stopMat);
  stopPlug.position.y = 2.62;
  stopperGroup.add(stopPlug);
  const stopTop = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.16, 0.14, 24), stopMat);
  stopTop.position.y = 2.80;
  stopperGroup.add(stopTop);
  stopperGroup.visible = false;
  group.add(stopperGroup);

  let currentVol = 0;

  function setVolumeCm3(volCm3, colorObj) {
    currentVol = Math.max(0, Math.min(104, Number(volCm3) || 0));
    if (colorObj) liqMat.color.copy(colorObj);

    if (currentVol <= 0.5) {
      bulbLiq.visible = false;
      neckLiq.visible = false;
      meniscusMesh.visible = false;
      return;
    }

    const bulbFrac = Math.min(1, currentVol / 88);
    bulbLiq.visible = true;
    bulbLiq.scale.set(1, Math.max(0.06, bulbFrac), 1);

    if (currentVol > 88) {
      // 88 cm³ -> y = 1.35; 100 cm³ -> y = markY (2.04); 104 cm³ -> y = 2.27
      const neckFrac = (currentVol - 88) / 12; // 1.0 pada tepat 100.0 cm³
      const topY = 1.35 + neckFrac * (markY - 1.35);
      const h = Math.max(0.03, topY - 1.33);
      neckLiq.visible = true;
      neckLiq.scale.set(1, h, 1);
      neckLiq.position.y = 1.33 + h / 2;
      meniscusMesh.visible = true;
      meniscusMesh.position.y = topY;
    } else {
      neckLiq.visible = false;
      meniscusMesh.visible = false;
    }
  }

  function setStopper(closed) {
    stopperGroup.visible = !!closed;
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.45 : 0;
  }

  return {
    group,
    markY,
    mouthY: 2.68,
    setVolumeCm3,
    getVolumeCm3: () => currentVol,
    setStopper,
    setHighlight,
    hitObject: group
  };
}

/**
 * 37. BOTOL PENCUCI AIR SULING (Lab Wash Bottle with Bent Spout & Spray Jet) — T4 Bab 6 SP 6.6.2.
 */
function createWashBottle(labelText = "Air Suling") {
  const group = new THREE.Group();
  group.name = "BotolPencuci";

  const plasticMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1f5f9,
    roughness: 0.34,
    metalness: 0.02,
    transparent: true,
    opacity: 0.72
  });

  // Badan botol plastik lut cahaya
  const bodyPts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.32, 0.0),
    new THREE.Vector2(0.35, 0.05),
    new THREE.Vector2(0.35, 1.05),
    new THREE.Vector2(0.16, 1.28),
    new THREE.Vector2(0.16, 1.40)
  ];
  const bodyMesh = new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 28), plasticMat);
  bodyMesh.castShadow = true;
  bodyMesh.renderOrder = 4;
  group.add(bodyMesh);

  // Air suling dalam botol pencuci
  const waterMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.315, 0.315, 0.76, 24),
    new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.56, roughness: 0.12, depthWrite: false })
  );
  waterMesh.position.y = 0.42;
  waterMesh.renderOrder = 3;
  group.add(waterMesh);

  // Penutup skru biru
  const capMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.42 });
  const capMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 20), capMat);
  capMesh.position.y = 1.44;
  group.add(capMesh);

  // Muncung salur bengkok ke kiri (-x) untuk menyembur air suling
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.50, 0),
    new THREE.Vector3(0, 1.82, 0),
    new THREE.Vector3(-0.32, 1.92, 0),
    new THREE.Vector3(-0.62, 1.72, 0)
  ]);
  const spoutMesh = new THREE.Mesh(
    new THREE.TubeGeometry(spoutCurve, 24, 0.024, 10, false),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 })
  );
  group.add(spoutMesh);

  // Pancutan air suling daripada muncung botol pencuci
  const jetCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, 1.72, 0),
    new THREE.Vector3(-0.88, 1.52, 0),
    new THREE.Vector3(-1.05, 1.05, 0)
  ]);
  const jetMesh = new THREE.Mesh(
    new THREE.TubeGeometry(jetCurve, 18, 0.014, 8, false),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.85 })
  );
  jetMesh.visible = false;
  group.add(jetMesh);

  // Label "Air Suling H₂O"
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "rgba(248,250,252,0.94)";
  ctx.beginPath();
  ctx.roundRect(8, 10, 240, 108, 12);
  ctx.fill();
  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = "#0f172a";
  ctx.font = "800 32px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(labelText, 128, 56);
  ctx.fillStyle = "#0284c7";
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillText("H₂O (Botol Pencuci)", 128, 92);
  const tex = applySRGB(new THREE.CanvasTexture(c));
  const lbl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.356, 0.356, 0.42, 24, 1, true, -0.9, 1.8),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true })
  );
  lbl.position.y = 0.56;
  lbl.renderOrder = 5;
  group.add(lbl);

  function setSpraying(active) {
    jetMesh.visible = !!active;
  }

  function setHighlight(active) {
    capMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    capMat.emissiveIntensity = active ? 0.55 : 0;
  }

  return { group, setSpraying, setHighlight, hitObject: group };
}

/**
 * 38. TIUB-U KACA (Glass U-Tube with Electrolyte Bridge & Left/Right Arm Layers) — T5 Bab 1 SP 9.1.1.
 */
function createUTube() {
  const group = new THREE.Group();
  group.name = "TiubU";

  // Lengkung berbentuk U (lengan kiri x = -0.78, lengkung bawah y = 0.25, lengan kanan x = +0.78, mulut y = 2.05)
  const uPts = [
    new THREE.Vector3(-0.78, 2.05, 0),
    new THREE.Vector3(-0.78, 0.85, 0),
    new THREE.Vector3(-0.62, 0.34, 0),
    new THREE.Vector3(0.0, 0.20, 0),
    new THREE.Vector3(0.62, 0.34, 0),
    new THREE.Vector3(0.78, 0.85, 0),
    new THREE.Vector3(0.78, 2.05, 0)
  ];
  const uCurve = new THREE.CatmullRomCurve3(uPts);
  const glassMat = createGlassMaterial({ color: 0xf0f9ff, opacity: 0.38, roughness: 0.05 });
  const outerTube = new THREE.Mesh(new THREE.TubeGeometry(uCurve, 64, 0.175, 24, false), glassMat);
  outerTube.renderOrder = 6;
  group.add(outerTube);

  // Bibir mulut kiri & kanan
  [-0.78, 0.78].forEach((mx) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.018, 10, 24), glassMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(mx, 2.05, 0);
    group.add(rim);
  });

  // Lapisan bawah: Asid Sulfurik Cair (titian elektrolit di bahagian lengkung bawah)
  const acidPts = [
    new THREE.Vector3(-0.78, 1.05, 0),
    new THREE.Vector3(-0.75, 0.62, 0),
    new THREE.Vector3(-0.56, 0.34, 0),
    new THREE.Vector3(0.0, 0.22, 0),
    new THREE.Vector3(0.56, 0.34, 0),
    new THREE.Vector3(0.75, 0.62, 0),
    new THREE.Vector3(0.78, 1.05, 0)
  ];
  const acidCurve = new THREE.CatmullRomCurve3(acidPts);
  const acidMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.12,
    transparent: true,
    opacity: 0.45,
    depthWrite: false
  });
  const acidMesh = new THREE.Mesh(new THREE.TubeGeometry(acidCurve, 44, 0.145, 18, false), acidMat);
  acidMesh.visible = false;
  acidMesh.renderOrder = 3;
  group.add(acidMesh);

  // Lapisan lengan kiri (cth: FeSO₄ hijau muda -> kuning/perang Fe³⁺)
  const leftMat = new THREE.MeshPhysicalMaterial({
    color: 0x86efac,
    roughness: 0.12,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });
  const leftArmLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.72, 22), leftMat);
  leftArmLiq.position.set(-0.78, 1.42, 0);
  leftArmLiq.visible = false;
  leftArmLiq.renderOrder = 4;
  group.add(leftArmLiq);

  // Lapisan lengan kanan (cth: KMnO₄ berasid ungu -> tidak berwarna Mn²⁺)
  const rightMat = new THREE.MeshPhysicalMaterial({
    color: 0x7e22ce,
    roughness: 0.12,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const rightArmLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.72, 22), rightMat);
  rightArmLiq.position.set(0.78, 1.42, 0);
  rightArmLiq.visible = false;
  rightArmLiq.renderOrder = 4;
  group.add(rightArmLiq);

  function setAcidBridge(visible) {
    acidMesh.visible = !!visible;
  }

  function setLeftArm(visible, colorObj, opacity) {
    leftArmLiq.visible = !!visible;
    if (colorObj) leftMat.color.copy(colorObj);
    if (typeof opacity === "number") leftMat.opacity = opacity;
  }

  function setRightArm(visible, colorObj, opacity) {
    rightArmLiq.visible = !!visible;
    if (colorObj) rightMat.color.copy(colorObj);
    if (typeof opacity === "number") rightMat.opacity = opacity;
  }

  function setHighlight(active) {
    glassMat.emissive = new THREE.Color(active ? 0x38bdf8 : 0x000000);
    glassMat.emissiveIntensity = active ? 0.45 : 0;
  }

  return {
    group,
    leftX: -0.78,
    rightX: 0.78,
    mouthY: 2.05,
    setAcidBridge,
    setLeftArm,
    setRightArm,
    setHighlight,
    hitObject: group
  };
}

/**
 * 41. KERTAS LITMUS 3D DUA-ZONA DENGAN PENYEPIT & LENCANA PERUBAHAN WARNA KETARA.
 * Bahagian atas mengekalkan warna asal kering sebagai rujukan kontras, manakala
 * bahagian bawah (zon terdedah/lembap) bertukar warna secara progresif dan bercahaya
 * (cth. Merah -> Biru, Biru -> Merah, atau Biru -> Merah -> Putih Luntur bagi Cl₂).
 */
function createLitmusPaper(options = {}) {
  const width = typeof options.width === "number" ? options.width : 0.17;
  const height = typeof options.height === "number" ? options.height : 0.56;
  const tweezersSide = options.tweezersSide || "right"; // 'right' | 'top' | 'none'
  const withTag = options.withTag !== false;
  const tagOffset = options.tagOffset || [0, height * 0.68, 0.08];

  const NAMED_COLORS = {
    red: 0xef4444,
    blue: 0x2563eb,
    white: 0xf8fafc,
    bleached: 0xf8fafc
  };
  function resolveHex(val) {
    if (typeof val === "string") return NAMED_COLORS[val.toLowerCase()] || 0xef4444;
    if (typeof val === "number") return val;
    return 0xef4444;
  }

  const initHex = resolveHex(options.initialColor || "red");
  const origCol = new THREE.Color(initHex);
  const midCol = new THREE.Color();
  const targetCol = new THREE.Color();
  const curBotCol = new THREE.Color(initHex);

  const group = new THREE.Group();
  group.name = "KertasLitmus3D";

  // Bingkai halus nipis di belakang kertas supaya bentuk kertas sentiasa jelas pada latar gelap
  const backingMesh = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.022, height + 0.022, 0.008),
    new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.72 })
  );
  backingMesh.position.z = -0.006;
  group.add(backingMesh);

  const halfH = height * 0.5;
  const topMat = new THREE.MeshStandardMaterial({
    color: initHex,
    emissive: new THREE.Color(initHex),
    emissiveIntensity: 0.30,
    roughness: 0.72,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const botMat = new THREE.MeshStandardMaterial({
    color: initHex,
    emissive: new THREE.Color(initHex),
    emissiveIntensity: 0.32,
    roughness: 0.65,
    metalness: 0.02,
    side: THREE.DoubleSide
  });

  // Bahagian atas: kekal warna asal sebagai perbandingan visual
  const topHalf = new THREE.Mesh(new THREE.BoxGeometry(width, halfH, 0.015), topMat);
  topHalf.position.y = halfH * 0.5;
  topHalf.renderOrder = 8;
  group.add(topHalf);

  // Bahagian bawah: zon bertindak balas (bertukar warna secara ketara!)
  const botHalf = new THREE.Mesh(new THREE.BoxGeometry(width, halfH, 0.016), botMat);
  botHalf.position.y = -halfH * 0.5;
  botHalf.renderOrder = 8;
  group.add(botHalf);

  // Jalur sempadan lembap halus di tengah kertas (kesan kapilari)
  const bandMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0 });
  const wetBand = new THREE.Mesh(new THREE.BoxGeometry(width + 0.006, 0.026, 0.020), bandMat);
  wetBand.position.y = 0;
  wetBand.renderOrder = 9;
  group.add(wetBand);

  // Penyepit logam (forceps) memegang hujung atas kertas litmus
  if (tweezersSide !== "none") {
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.86 });
    const gripLen = 0.54;
    if (tweezersSide === "top") {
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, gripLen, 10), metalMat);
      armL.position.set(-0.028, height * 0.5 + gripLen * 0.44, 0.01);
      armL.rotation.z = -0.05;
      group.add(armL);
      const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, gripLen, 10), metalMat);
      armR.position.set(0.028, height * 0.5 + gripLen * 0.44, -0.01);
      armR.rotation.z = 0.05;
      group.add(armR);
      if (options.withHand !== false) {
        const hand = createLabHand({ side: "right", pose: "pinch", scale: 0.58 });
        hand.group.position.set(0.03, height * 0.5 + gripLen * 0.72, 0.02);
        hand.group.rotation.set(0.10, 0.18, 0.25);
        group.add(hand.group);
      }
    } else {
      const dir = tweezersSide === "left" ? -1 : 1;
      const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.016, gripLen, 10), metalMat);
      arm1.rotation.z = Math.PI / 2;
      arm1.position.set(dir * (width * 0.5 + gripLen * 0.44), height * 0.34, 0.012);
      group.add(arm1);
      const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.016, gripLen, 10), metalMat);
      arm2.rotation.z = Math.PI / 2;
      arm2.position.set(dir * (width * 0.5 + gripLen * 0.44), height * 0.34, -0.012);
      group.add(arm2);
      if (options.withHand !== false) {
        const hand = createLabHand({ side: dir > 0 ? "right" : "left", pose: "pinch", scale: 0.58 });
        hand.group.position.set(dir * (width * 0.5 + gripLen * 0.76), height * 0.34, 0.01);
        hand.group.rotation.set(0.12, dir > 0 ? 0.10 : -0.10, dir > 0 ? -0.12 : 0.12);
        group.add(hand.group);
      }
    }
  }

  // Lencana 3D langsung menunjukkan status perubahan warna (cth. "MERAH → BIRU!")
  let tagMesh = null;
  let tagCtx = null;
  let tagTex = null;
  let lastTagKey = "";
  if (withTag) {
    const tCanvas = document.createElement("canvas");
    tCanvas.width = 384;
    tCanvas.height = 96;
    tagCtx = tCanvas.getContext("2d");
    tagTex = applySRGB(new THREE.CanvasTexture(tCanvas));
    tagMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 0.23),
      new THREE.MeshBasicMaterial({ map: tagTex, transparent: true, side: THREE.DoubleSide, depthTest: false })
    );
    tagMesh.position.set(tagOffset[0], tagOffset[1], tagOffset[2]);
    tagMesh.renderOrder = 15;
    group.add(tagMesh);
  }

  function setTag(text, borderHex = "#38bdf8", bgHex = "rgba(15,23,42,0.92)") {
    if (!tagCtx || !tagTex) return;
    if (!text) {
      tagMesh.visible = false;
      return;
    }
    tagMesh.visible = true;
    const key = `${text}|${borderHex}|${bgHex}`;
    if (key === lastTagKey) return;
    lastTagKey = key;

    tagCtx.clearRect(0, 0, 384, 96);
    tagCtx.fillStyle = bgHex;
    tagCtx.beginPath();
    tagCtx.roundRect(6, 6, 372, 84, 18);
    tagCtx.fill();
    tagCtx.strokeStyle = borderHex;
    tagCtx.lineWidth = 6;
    tagCtx.stroke();
    tagCtx.fillStyle = "#ffffff";
    tagCtx.font = "800 30px 'Space Grotesk', sans-serif";
    tagCtx.textAlign = "center";
    tagCtx.textBaseline = "middle";
    tagCtx.fillText(text, 192, 50);
    tagTex.needsUpdate = true;
  }

  function setOriginalColor(hexOrName) {
    const h = resolveHex(hexOrName);
    origCol.setHex(h);
    curBotCol.setHex(h);
    topMat.color.copy(origCol);
    topMat.emissive.copy(origCol);
    topMat.emissiveIntensity = 0.30;
    botMat.color.copy(origCol);
    botMat.emissive.copy(origCol);
    botMat.emissiveIntensity = 0.32;
    bandMat.opacity = 0.0;
  }

  function setReactionProgress(t, targetHexOrName, midHexOrNull = null) {
    const p = Math.max(0, Math.min(1, t));
    targetCol.setHex(resolveHex(targetHexOrName));
    if (midHexOrNull !== null && midHexOrNull !== undefined) {
      midCol.setHex(resolveHex(midHexOrNull));
      if (p <= 0.5) {
        curBotCol.copy(origCol).lerp(midCol, p * 2);
      } else {
        curBotCol.copy(midCol).lerp(targetCol, (p - 0.5) * 2);
      }
    } else {
      curBotCol.copy(origCol).lerp(targetCol, p);
    }
    botMat.color.copy(curBotCol);
    botMat.emissive.copy(curBotCol);
    const pulse = Math.sin(p * Math.PI);
    botMat.emissiveIntensity = 0.36 + pulse * 0.42 + p * 0.14;
    bandMat.color.copy(curBotCol);
    bandMat.opacity = p > 0.05 ? Math.min(0.65, p * 0.65) : 0.0;
  }

  // Warna & label asal
  setOriginalColor(initHex);
  if (withTag) {
    const isBlue = initHex === 0x2563eb;
    setTag(isBlue ? "LITMUS BIRU" : "LITMUS MERAH", isBlue ? "#60a5fa" : "#f87171");
  }

  return {
    group,
    topMat,
    botMat,
    tagMesh,
    setOriginalColor,
    setReactionProgress,
    setTag
  };
}

/**
 * 42. MODEL TANGAN MAKMAL BERSARUNG TANGAN NITRIL BIRU & LENGAN KOT MAKMAL PUTIH.
 * Titik asal (0, 0, 0) ialah titik genggaman/cubitan supaya mudah dilekatkan pada sebarang radas.
 * Menyokong gaya: 'pinch' (penitis/litmus/rod/kayu uji), 'grip' (bikar/tabung/kelalang), 'press' (suis/pili), 'open'.
 */
function createLabHand(options = {}) {
  const side = options.side === "left" ? "left" : "right";
  const baseScale = typeof options.scale === "number" ? options.scale : 0.78;
  const initPose = options.pose || "grip";

  const root = new THREE.Group();
  root.name = side === "left" ? "TanganMakmalKiri" : "TanganMakmalKanan";

  // Kumpulan dalaman dicerminkan secara mendatar bagi tangan kiri
  const rig = new THREE.Group();
  rig.scale.set(side === "left" ? -baseScale : baseScale, baseScale, baseScale);
  root.add(rig);

  const gloveMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.40,
    metalness: 0.04,
    emissive: new THREE.Color(0x0369a1),
    emissiveIntensity: 0.14
  });
  const gloveJointMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    roughness: 0.46,
    metalness: 0.04,
    emissive: new THREE.Color(0x0369a1),
    emissiveIntensity: 0.12
  });
  const cuffTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.48,
    metalness: 0.05
  });
  const coatMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.72,
    metalness: 0.02
  });

  // Tapak tangan berkontur (berpusat di +X di belakang titik genggaman 0,0,0)
  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.30, 0.12), gloveMat);
  palm.position.set(0.34, -0.01, 0.02);
  palm.castShadow = true;
  rig.add(palm);

  // Tepi tapak tangan bulat supaya kelihatan organik
  const palmEdgeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.38, 12), gloveMat);
  palmEdgeTop.rotation.z = Math.PI / 2;
  palmEdgeTop.position.set(0.34, 0.135, 0.02);
  rig.add(palmEdgeTop);
  const palmEdgeBot = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.060, 0.36, 12), gloveMat);
  palmEdgeBot.rotation.z = Math.PI / 2;
  palmEdgeBot.position.set(0.35, -0.155, 0.02);
  rig.add(palmEdgeBot);

  // Pergelangan tangan & gelang hujung sarung tangan nitril
  const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.150, 0.26, 16), gloveMat);
  wrist.rotation.z = Math.PI / 2;
  wrist.position.set(0.62, -0.01, 0.02);
  wrist.castShadow = true;
  rig.add(wrist);

  const gloveCuff = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.020, 10, 20), cuffTrimMat);
  gloveCuff.rotation.y = Math.PI / 2;
  gloveCuff.position.set(0.75, -0.01, 0.02);
  rig.add(gloveCuff);

  // Lengan kot makmal putih (memberi identiti ahli kimia yang sangat jelas!)
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.205, 0.52, 18), coatMat);
  sleeve.rotation.z = Math.PI / 2;
  sleeve.position.set(1.01, -0.01, 0.02);
  sleeve.castShadow = true;
  rig.add(sleeve);

  // 4 Jari berengsel (telunjuk, tengah, manis, kelinking) — masing-masing 2 ruas
  // Konvensyen paksi Three.js bagi vektor (-L, 0, 0):
  //   rot.z > 0 -> melengkung ke BAWAH (-Y); rot.z < 0 -> ke ATAS (+Y)
  //   rot.y > 0 -> melengkung ke DEPAN (+Z); rot.y < 0 -> ke BELAKANG (-Z)
  const fingerSpecs = [
    { y: 0.105, len1: 0.145, len2: 0.115, rad: 0.036 }, // Telunjuk
    { y: 0.030, len1: 0.160, len2: 0.125, rad: 0.038 }, // Tengah
    { y: -0.045, len1: 0.145, len2: 0.110, rad: 0.035 }, // Manis
    { y: -0.115, len1: 0.115, len2: 0.095, rad: 0.031 }  // Kelinking
  ];
  const fingers = [];
  for (const fs of fingerSpecs) {
    const basePivot = new THREE.Group();
    basePivot.position.set(0.16, fs.y, -0.02);

    const knuckle = new THREE.Mesh(new THREE.SphereGeometry(fs.rad * 1.04, 10, 8), gloveJointMat);
    basePivot.add(knuckle);

    const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(fs.rad * 0.92, fs.rad, fs.len1, 10), gloveMat);
    seg1.rotation.z = Math.PI / 2;
    seg1.position.x = -fs.len1 * 0.5;
    basePivot.add(seg1);

    const midPivot = new THREE.Group();
    midPivot.position.set(-fs.len1, 0, 0);
    const midJoint = new THREE.Mesh(new THREE.SphereGeometry(fs.rad * 0.92, 10, 8), gloveJointMat);
    midPivot.add(midJoint);

    const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(fs.rad * 0.78, fs.rad * 0.9, fs.len2, 10), gloveMat);
    seg2.rotation.z = Math.PI / 2;
    seg2.position.x = -fs.len2 * 0.5;
    midPivot.add(seg2);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(fs.rad * 0.80, 10, 8), gloveMat);
    tip.position.x = -fs.len2;
    midPivot.add(tip);

    basePivot.add(midPivot);
    rig.add(basePivot);
    fingers.push({ basePivot, midPivot });
  }

  // Ibu jari bertentangan (opposable thumb) di sisi hadapan bawah tapak tangan -> mencubit tepat pada (0, 0, 0)!
  const thumbBase = new THREE.Group();
  thumbBase.position.set(0.24, -0.085, 0.065);
  const tSeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.046, 0.145, 10), gloveMat);
  tSeg1.rotation.z = Math.PI / 2;
  tSeg1.position.x = -0.0725;
  thumbBase.add(tSeg1);

  const thumbMid = new THREE.Group();
  thumbMid.position.set(-0.145, 0, 0);
  const tSeg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.040, 0.115, 10), gloveMat);
  tSeg2.rotation.z = Math.PI / 2;
  tSeg2.position.x = -0.0575;
  thumbMid.add(tSeg2);
  const tTip = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), gloveMat);
  tTip.position.x = -0.115;
  thumbMid.add(tTip);
  thumbBase.add(thumbMid);
  rig.add(thumbBase);

  let currentPose = "";
  function setPose(poseName) {
    if (poseName === currentPose) return;
    currentPose = poseName;
    if (poseName === "pinch") {
      // Telunjuk melengkung ke BAWAH (+rz) & ibu jari naik ke ATAS (-rz) -> bertemu tepat di (0, 0, 0)!
      fingers[0].basePivot.rotation.set(0, 0.08, 0.30);
      fingers[0].midPivot.rotation.set(0, 0.08, 0.42);
      for (let i = 1; i < 4; i++) {
        fingers[i].basePivot.rotation.set(0, 0.65, 0.06);
        fingers[i].midPivot.rotation.set(0, 0.95, 0);
      }
      thumbBase.position.set(0.24, -0.085, 0.065);
      thumbBase.rotation.set(0, -0.22, -0.34);
      thumbMid.rotation.set(0, -0.18, -0.12);
    } else if (poseName === "press") {
      // Jari telunjuk lurus menunjuk tepat ke (0, 0, 0), 3 jari lain digenggam ke dalam tapak tangan
      fingers[0].basePivot.rotation.set(0, 0.06, 0.34);
      fingers[0].midPivot.rotation.set(0, 0.04, 0.06);
      for (let i = 1; i < 4; i++) {
        fingers[i].basePivot.rotation.set(0, 0.95, 0);
        fingers[i].midPivot.rotation.set(0, 1.15, 0);
      }
      thumbBase.position.set(0.24, -0.075, 0.075);
      thumbBase.rotation.set(0, -0.55, -0.12);
      thumbMid.rotation.set(0, -0.45, 0);
    } else if (poseName === "open") {
      for (let i = 0; i < 4; i++) {
        fingers[i].basePivot.rotation.set(0, 0.08, 0);
        fingers[i].midPivot.rotation.set(0, 0.10, 0);
      }
      thumbBase.position.set(0.24, -0.085, 0.065);
      thumbBase.rotation.set(0, -0.15, -0.18);
      thumbMid.rotation.set(0, -0.10, 0);
    } else {
      // 'grip' — 4 jari memeluk belakang silinder (-Z -> +Z) & ibu jari memeluk hadapan (+Z -> 0) mengelilingi (0, 0, 0)
      for (let i = 0; i < 4; i++) {
        fingers[i].basePivot.rotation.set(0, 0.36, 0);
        fingers[i].midPivot.rotation.set(0, 0.68, 0);
      }
      thumbBase.position.set(0.23, 0.065, 0.085);
      thumbBase.rotation.set(0, -0.26, 0.08);
      thumbMid.rotation.set(0, -0.38, 0.04);
    }
  }

  setPose(initPose);
  return { group: root, setPose };
}

/**
 * 43. PENGAWAL TANGAN MAKMAL AUTOMATIK (AutoLabHand).
 * Mengesan secara automatik apabila mana-mana radas berdaftar digerakkan atau diklik (pulse),
 * lalu menggerakkan tangan bersarung tangan biru mendekati radas, menggenggam/mengendalikan radas,
 * dan berundur dengan licin apabila selesai supaya tidak menghalang pandangan.
 */
function createAutoLabHand(scene, options = {}) {
  const defaultScale = typeof options.scale === "number" ? options.scale : 0.76;
  const hand = createLabHand({ side: options.side || "right", pose: "grip", scale: defaultScale });
  hand.group.visible = false;
  scene.add(hand.group);

  const items = [];
  let activeItem = null;
  let lingerTimer = 0;
  let alpha = 0;
  let pulseObj = null;
  let pulseTimer = 0;
  let pulseCustom = null;

  const tmpPos = new THREE.Vector3();
  const tmpPrev = new THREE.Vector3();
  const tmpGoal = new THREE.Vector3();
  const tmpApproach = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const tmpEuler = new THREE.Euler();
  const curPos = new THREE.Vector3();

  function isObjVisibleInTree(obj) {
    let cur = obj;
    while (cur) {
      if (cur.visible === false) return false;
      cur = cur.parent;
    }
    return true;
  }

  function register(obj, cfg = {}) {
    if (!obj) return;
    obj.updateMatrixWorld(true);
    const p = new THREE.Vector3();
    obj.getWorldPosition(p);
    const q = new THREE.Quaternion();
    obj.getWorldQuaternion(q);
    items.push({
      obj,
      offset: cfg.offset ? new THREE.Vector3(...cfg.offset) : new THREE.Vector3(0, 0.25, 0),
      rot: cfg.rot || [0.1, 0.15, 0],
      pose: cfg.pose || "grip",
      scale: typeof cfg.scale === "number" ? cfg.scale : 1.0,
      priority: cfg.priority || 1,
      activeFn: typeof cfg.activeFn === "function" ? cfg.activeFn : null,
      trackMotion: cfg.trackMotion !== false,
      lingerSec: typeof cfg.lingerSec === "number" ? Math.max(0, cfg.lingerSec) : 0.42,
      lastPos: p,
      lastQuat: q,
      initialized: false
    });
  }

  function clear() {
    pulseObj = null;
    pulseTimer = 0;
    pulseCustom = null;
    activeItem = null;
    lingerTimer = 0;
    alpha = 0;
    hand.group.visible = false;
  }

  function pulse(obj, durationSec = 1.25, customCfg = null) {
    if (!obj) return;
    pulseObj = obj;
    pulseTimer = Math.max(0.4, durationSec);
    pulseCustom = customCfg;
  }

  function update(dt) {
    const stepDt = Math.min(0.1, Math.max(0.001, dt || 0.016));
    let best = null;
    let bestScore = -1;

    // 1. Semak pulse manual dahulu (cth. klik suis, buka pili buret, nyala penunu)
    if (pulseTimer > 0 && pulseObj && isObjVisibleInTree(pulseObj)) {
      pulseTimer = Math.max(0, pulseTimer - stepDt);
      const found = items.find((it) => it.obj === pulseObj);
      best = found || {
        obj: pulseObj,
        offset: (pulseCustom && pulseCustom.offset) ? new THREE.Vector3(...pulseCustom.offset) : new THREE.Vector3(0, 0.25, 0),
        rot: (pulseCustom && pulseCustom.rot) || [0.12, 0.15, -0.08],
        pose: (pulseCustom && pulseCustom.pose) || "press",
        scale: (pulseCustom && pulseCustom.scale) || 1.0
      };
      bestScore = 999;
    }

    // 2. Semak radas yang sedang aktif atau sedang bergerak/berputar secara fizikal
    for (const it of items) {
      if (!isObjVisibleInTree(it.obj)) {
        it.initialized = false;
        continue;
      }
      it.obj.updateMatrixWorld(true);
      it.obj.getWorldPosition(tmpPos);
      it.obj.getWorldQuaternion(tmpQuat);

      let moving = false;
      if (it.initialized) {
        const dp = tmpPos.distanceTo(it.lastPos);
        const dq = 1 - Math.abs(tmpQuat.dot(it.lastQuat));
        if (dp > 0.0035 || dq > 0.0004) moving = true;
      } else {
        it.initialized = true;
      }
      it.lastPos.copy(tmpPos);
      it.lastQuat.copy(tmpQuat);

      const forcedActive = it.activeFn ? !!it.activeFn() : false;
      const motionActive = it.trackMotion !== false ? moving : false;
      if (forcedActive || motionActive) {
        const sc = it.priority + (forcedActive ? 10 : 0);
        if (sc > bestScore) {
          bestScore = sc;
          best = it;
        }
      }
    }

    if (best) {
      activeItem = best;
      lingerTimer = typeof best.lingerSec === "number" ? best.lingerSec : 0.42;
      alpha = Math.min(1, alpha + stepDt * 6.5);
    } else if (lingerTimer > 0 && activeItem && isObjVisibleInTree(activeItem.obj)) {
      lingerTimer = Math.max(0, lingerTimer - stepDt);
      alpha = Math.min(1, alpha + stepDt * 3.0);
    } else {
      alpha = Math.max(0, alpha - stepDt * 4.2);
      if (alpha <= 0.01) {
        hand.group.visible = false;
        activeItem = null;
        return;
      }
    }

    if (!activeItem) {
      hand.group.visible = false;
      return;
    }

    activeItem.obj.updateMatrixWorld(true);
    tmpGoal.copy(activeItem.offset).applyMatrix4(activeItem.obj.matrixWorld);
    tmpApproach.copy(tmpGoal).add(tmpPrev.set(0.85, 0.28, 0.36));

    const ease = 1 - Math.pow(1 - alpha, 3);
    curPos.lerpVectors(tmpApproach, tmpGoal, ease);
    hand.group.position.copy(curPos);
    tmpEuler.set(activeItem.rot[0], activeItem.rot[1], activeItem.rot[2]);
    hand.group.rotation.copy(tmpEuler);
    hand.group.scale.setScalar(activeItem.scale || 1.0);
    hand.setPose(activeItem.pose || "grip");
    hand.group.visible = true;
  }

  return { hand, register, pulse, clear, update };
}

/**
 * 44. PAPAN LABEL 3D BERKONTRAS TINGGI & TAJAM (High-DPI Crisp Lab Sign).
 */
const _labelSignRegistry = new Set();
let _labelsGlobalVisible = true;

function setAllLabelsVisible(visible) {
  _labelsGlobalVisible = !!visible;
  _labelSignRegistry.forEach((m) => {
    if (m) m.visible = _labelsGlobalVisible;
  });
}

function getLabelsVisible() {
  return _labelsGlobalVisible;
}

function createLabelSign(title, subtitle = "", options = {}) {
  const w = typeof options.width === "number" ? options.width : 1.25;
  const h = typeof options.height === "number" ? options.height : (subtitle ? 0.40 : 0.28);
  const borderColor = options.borderColor || "#38bdf8";
  const bgColor = options.bgColor || "rgba(11, 19, 36, 0.94)";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = subtitle ? 164 : 114;
  const ctx = canvas.getContext("2d");
  const tex = applySRGB(new THREE.CanvasTexture(canvas));

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  mesh.renderOrder = 12;
  mesh.userData.isLabLabelSign = true;
  mesh.visible = _labelsGlobalVisible;
  _labelSignRegistry.add(mesh);

  function setText(newTitle, newSub = "", newBorder = borderColor) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.roundRect(6, 6, canvas.width - 12, canvas.height - 12, 22);
    ctx.fill();
    ctx.strokeStyle = newBorder;
    ctx.lineWidth = 7;
    ctx.stroke();

    const maxTextW = canvas.width - 36;
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 38px 'Space Grotesk', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (newSub) {
      ctx.fillText(newTitle, canvas.width / 2, canvas.height * 0.36, maxTextW);
      ctx.fillStyle = newBorder;
      ctx.font = "700 26px 'Space Grotesk', sans-serif";
      ctx.fillText(newSub, canvas.width / 2, canvas.height * 0.72, maxTextW);
    } else {
      ctx.fillText(newTitle, canvas.width / 2, canvas.height * 0.52, maxTextW);
    }
    tex.needsUpdate = true;
  }

  setText(title, subtitle, borderColor);
  return { mesh, setText };
}

/**
 * Pembersihan memori GPU secara menyeluruh (geometri, bahan & tekstur) semasa komponen dinyahlekap.
 */
function disposeObject3D(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj && obj.userData && obj.userData.isLabLabelSign) {
      _labelSignRegistry.delete(obj);
    }
    if (obj.geometry) {
      obj.geometry.dispose();
    }
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        for (const key of Object.keys(m)) {
          const val = m[key];
          if (val && typeof val === "object" && val.isTexture) {
            val.dispose();
          }
        }
        m.dispose();
      }
    }
  });
}

  const API = {
    createStudioEnvironment,
    createGlassMaterial,
    createLabBench,
    createWhiteTile,
    createRetortStand,
    createBurette,
    createConicalFlask,
    createBeaker,
    createPipetteWithRack,
    createDropperBottle,
    createDropletMesh,
    createCrossPaper,
    createMeasuringCylinder,
    createTripodAndGauze,
    createBunsenBurner,
    createThermometer,
    createStopwatch3D,
    createCrucibleAndTriangle,
    createElectrolyticVessel,
    createCarbonElectrode,
    createAmmeter,
    createBatteryAndSwitch,
    createWireTube,
    createInvertedTestTube,
    createWoodenSplint,
    createGlassRod,
    createFilterFunnel,
    createFilterPaper,
    createEvaporatingDish,
    createVoltmeter,
    createSaltBridge,
    createPolystyreneCup,
    createRubberStrip,
    createRuler,
    createSlottedWeight,
    createElectronicBalance,
    createGlassTrough,
    createDeliveryTube,
    createCopperCan,
    createSpiritLamp,
    createWindshield,
    createVolumetricFlask,
    createWashBottle,
    createUTube,
    createLitmusPaper,
    createLabHand,
    createAutoLabHand,
    createLabelSign,
    setAllLabelsVisible,
    getLabelsVisible,
    disposeObject3D
  };

  global.KIMIA_APPARATUS_3D = API;
})(window);
