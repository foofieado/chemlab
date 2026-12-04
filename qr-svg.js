/* ==========================================================================
   ChemLab Offline QR Code SVG Generator (ISO/IEC 18004, Byte Mode, ECC-L)
   Sifar kebergantungan luaran — berfungsi 100% walaupun di makmal sekolah
   tanpa akses API luar.
   ========================================================================== */
(function (global) {
  "use strict";

  // Kapasiti data (Byte mode, ECC Level L) & parameter blok RS bagi Versi 1–14
  // [totalCodewords, ecPerBlock, numBlocksGroup1, dataCwGroup1, numBlocksGroup2, dataCwGroup2]
  const VERSION_SPECS_L = [
    null,
    [26, 7, 1, 19, 0, 0],     // V1  (21x21)  max 17 bytes
    [44, 10, 1, 34, 0, 0],    // V2  (25x25)  max 32 bytes
    [70, 15, 1, 55, 0, 0],    // V3  (29x29)  max 53 bytes
    [100, 20, 1, 80, 0, 0],   // V4  (33x33)  max 78 bytes
    [134, 26, 1, 108, 0, 0],  // V5  (37x37)  max 106 bytes
    [172, 18, 2, 68, 0, 0],   // V6  (41x41)  max 134 bytes
    [196, 20, 2, 78, 0, 0],   // V7  (45x45)  max 154 bytes
    [242, 24, 2, 97, 0, 0],   // V8  (49x49)  max 192 bytes
    [292, 30, 2, 116, 0, 0],  // V9  (53x53)  max 230 bytes
    [346, 18, 2, 68, 2, 69],  // V10 (57x57)  max 271 bytes
    [404, 20, 4, 81, 0, 0],   // V11 (61x61)  max 321 bytes
    [466, 24, 2, 92, 2, 93],  // V12 (65x65)  max 367 bytes
    [532, 26, 4, 107, 0, 0],  // V13 (69x69)  max 425 bytes
    [581, 30, 3, 115, 1, 116] // V14 (73x73)  max 458 bytes
  ];

  const ALIGNMENT_CENTERS = [
    [],
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66]
  ];

  // Jadual log & exp dalam GF(256) dengan polinomial primitif 0x11d
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGalois() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      for (let j = 0; j < ecLen - 1; j++) res[j] = res[j + 1];
      res[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return res;
  }

  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(String(str)));
    }
    const bytes = [];
    const s = unescape(encodeURIComponent(String(str)));
    for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i) & 0xff);
    return bytes;
  }

  function chooseVersion(byteLen) {
    for (let v = 1; v < VERSION_SPECS_L.length; v++) {
      const spec = VERSION_SPECS_L[v];
      const totalDataCw = spec[2] * spec[3] + spec[4] * spec[5];
      const countBits = v <= 9 ? 8 : 16;
      const neededBits = 4 + countBits + byteLen * 8;
      if (neededBits <= totalDataCw * 8) return v;
    }
    return -1;
  }

  function buildDataCodewords(bytes, version) {
    const spec = VERSION_SPECS_L[version];
    const totalDataCw = spec[2] * spec[3] + spec[4] * spec[5];
    const totalDataBits = totalDataCw * 8;
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Mod Byte (0100)
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    // Penamat (hingga 4 bit sifar)
    const termLen = Math.min(4, totalDataBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const cw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      cw.push(b);
    }
    const padBytes = [0xec, 0x11];
    let pIdx = 0;
    while (cw.length < totalDataCw) {
      cw.push(padBytes[pIdx % 2]);
      pIdx++;
    }
    return cw;
  }

  function interleaveBlocks(dataCw, version) {
    const [, ecPerBlock, g1Count, g1Len, g2Count, g2Len] = VERSION_SPECS_L[version];
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1Count; i++) {
      const blk = dataCw.slice(offset, offset + g1Len);
      offset += g1Len;
      dataBlocks.push(blk);
      ecBlocks.push(rsComputeRemainder(blk, ecPerBlock));
    }
    for (let i = 0; i < g2Count; i++) {
      const blk = dataCw.slice(offset, offset + g2Len);
      offset += g2Len;
      dataBlocks.push(blk);
      ecBlocks.push(rsComputeRemainder(blk, ecPerBlock));
    }

    const result = [];
    const maxDataLen = Math.max(g1Len, g2Len);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) result.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        result.push(ecBlocks[b][i]);
      }
    }
    return result;
  }

  function computeFormatBits(eccLevelBits, maskPattern) {
    const data = (eccLevelBits << 3) | maskPattern;
    let rem = data;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    return ((data << 10) | rem) ^ 0x5412;
  }

  function computeVersionBits(version) {
    let rem = version;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    return (version << 12) | rem;
  }

  function makeMatrix(version, codewords) {
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, val) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        modules[r][c] = val ? 1 : 0;
        isFunc[r][c] = 1;
      }
    };

    // Corak Pencari (Finder Patterns) + Pemisah
    const drawFinder = (cr, cc) => {
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          const r = cr + dy;
          const c = cc + dx;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dist = Math.max(Math.abs(dx), Math.abs(dy));
          setFunc(r, c, dist !== 2 && dist !== 4);
        }
      }
    };
    drawFinder(3, 3);
    drawFinder(3, size - 4);
    drawFinder(size - 4, 3);

    // Corak Pemasaan (Timing Patterns)
    for (let i = 0; i < size; i++) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }

    // Corak Penjajaran (Alignment Patterns)
    const centers = ALIGNMENT_CENTERS[version] || [];
    for (let i = 0; i < centers.length; i++) {
      for (let j = 0; j < centers.length; j++) {
        const cr = centers[i];
        const cc = centers[j];
        if ((i === 0 && j === 0) || (i === 0 && j === centers.length - 1) || (i === centers.length - 1 && j === 0)) {
          continue;
        }
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            const dist = Math.max(Math.abs(dx), Math.abs(dy));
            setFunc(cr + dy, cc + dx, dist !== 1);
          }
        }
      }
    }

    // Rizab kawasan Maklumat Format & Modul Gelap
    for (let i = 0; i <= 5; i++) setFunc(8, i, 0);
    setFunc(8, 7, 0);
    setFunc(8, 8, 0);
    setFunc(7, 8, 0);
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, 0);
    for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, 0);
    for (let i = 8; i < 15; i++) setFunc(size - 15 + i, 8, 0);
    setFunc(size - 8, 8, 1); // Modul gelap wajib

    // Maklumat Versi (Versi >= 7)
    if (version >= 7) {
      const vBits = computeVersionBits(version);
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >>> i) & 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // Letak bit data secara zig-zag dari kanan bawah
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const upward = ((right + 1) & 2) === 0;
          const y = upward ? size - 1 - vert : vert;
          if (!isFunc[y][x] && bitIdx < totalBits) {
            const cwByte = codewords[bitIdx >>> 3];
            modules[y][x] = (cwByte >>> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
        }
      }
    }

    const maskPredicates = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
      (r, c) => (((r * c) % 2 + (r * c) % 3) % 2) === 0,
      (r, c) => (((r + c) % 2 + (r * c) % 3) % 2) === 0
    ];

    const applyMaskAndFormat = (maskIdx) => {
      const grid = modules.map((row) => new Uint8Array(row));
      const pred = maskPredicates[maskIdx];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && pred(r, c)) grid[r][c] ^= 1;
        }
      }
      // Format bits (ECC Level L = 01)
      const fmt = computeFormatBits(0b01, maskIdx);
      for (let i = 0; i <= 5; i++) grid[8][i] = (fmt >>> i) & 1;
      grid[8][7] = (fmt >>> 6) & 1;
      grid[8][8] = (fmt >>> 7) & 1;
      grid[7][8] = (fmt >>> 8) & 1;
      for (let i = 9; i < 15; i++) grid[14 - i][8] = (fmt >>> i) & 1;
      for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = (fmt >>> i) & 1;
      for (let i = 8; i < 15; i++) grid[size - 15 + i][8] = (fmt >>> i) & 1;
      grid[size - 8][8] = 1;
      return grid;
    };

    const calcPenalty = (grid) => {
      let score = 0;
      // N1: 5+ modul warna sama berturutan
      for (let r = 0; r < size; r++) {
        let runColor = grid[r][0], runLen = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === runColor) {
            runLen++;
            if (runLen === 5) score += 3;
            else if (runLen > 5) score += 1;
          } else { runColor = grid[r][c]; runLen = 1; }
        }
      }
      for (let c = 0; c < size; c++) {
        let runColor = grid[0][c], runLen = 1;
        for (let r = 1; r < size; r++) {
          if (grid[r][c] === runColor) {
            runLen++;
            if (runLen === 5) score += 3;
            else if (runLen > 5) score += 1;
          } else { runColor = grid[r][c]; runLen = 1; }
        }
      }
      // N2: Blok 2x2 warna sama
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = grid[r][c];
          if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;
        }
      }
      // N4: Imbangan gelap/terang
      let dark = 0;
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) dark += grid[r][c];
      const k = Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5);
      score += k * 10;
      return score;
    };

    let bestGrid = null;
    let bestPenalty = Infinity;
    for (let m = 0; m < 8; m++) {
      const candidate = applyMaskAndFormat(m);
      const p = calcPenalty(candidate);
      if (p < bestPenalty) {
        bestPenalty = p;
        bestGrid = candidate;
      }
    }
    return bestGrid;
  }

  function encodeMatrix(text) {
    const bytes = toUtf8Bytes(text);
    const version = chooseVersion(bytes.length);
    if (version < 0) return null;
    const dataCw = buildDataCodewords(bytes, version);
    const allCw = interleaveBlocks(dataCw, version);
    return makeMatrix(version, allCw);
  }

  function renderSvg(text, opts) {
    const o = opts || {};
    const matrix = encodeMatrix(text);
    if (!matrix) return "";
    const n = matrix.length;
    const quiet = o.quietZone != null ? o.quietZone : 4;
    const total = n + quiet * 2;
    const sizePx = o.size || 240;
    const fg = o.fg || "#0f172a";
    const bg = o.bg || "#ffffff";

    let pathD = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) {
          pathD += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${total}" height="${total}" fill="${bg}"/><path d="${pathD}" fill="${fg}"/></svg>`;
  }

  function downloadPng(text, filename, sizePx) {
    const matrix = encodeMatrix(text);
    if (!matrix || typeof document === "undefined") return false;
    const n = matrix.length;
    const quiet = 4;
    const total = n + quiet * 2;
    const px = sizePx || 640;
    const scale = Math.max(4, Math.floor(px / total));
    const dim = total * scale;
    const canvas = document.createElement("canvas");
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = "#0f172a";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = filename || "chemlab-qr.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    return true;
  }

  global.CHEMLAB_QR = {
    encodeMatrix,
    renderSvg,
    downloadPng
  };
})(typeof window !== "undefined" ? window : globalThis);
