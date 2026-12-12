/* ==========================================================================
   Mutiara ChemLab — Enjin Paparan Bahasa Pintar (BM | EN | DLP)
   Menyokong pemisah "§§" bagi format bertingkat SPM (BM di atas, *English* di bawah),
   format sebaris (inline), serta togol 3-mod: BM (lalai), EN, dan DLP.
   ========================================================================== */

(function (global) {
  "use strict";

  const SEP = "§§";
  const LANG_LS_KEY = "mutiaraChemLab_lang";
  const VALID_LANGS = ["bm", "en", "dlp"];

  function readSavedLang() {
    try {
      const saved = global.localStorage.getItem(LANG_LS_KEY);
      if (VALID_LANGS.includes(saved)) return saved;
    } catch (_) {}
    return "bm";
  }

  let activeLang = readSavedLang();

  function applyLangToDocument(mode) {
    const htmlEl = global.document && global.document.documentElement;
    if (!htmlEl) return;
    htmlEl.setAttribute("data-lang", mode);
    htmlEl.setAttribute("translate", "no");
    htmlEl.classList.add("notranslate");
    htmlEl.lang = mode === "en" ? "en" : "ms";
  }

  // Terapkan mod bahasa serta-merta sebelum paparan DOM siap untuk elak kelipan
  applyLangToDocument(activeLang);

  function getLang() {
    return activeLang;
  }

  function setLang(mode) {
    const valid = VALID_LANGS.includes(mode) ? mode : "bm";
    activeLang = valid;
    try {
      global.localStorage.setItem(LANG_LS_KEY, valid);
    } catch (_) {}
    applyLangToDocument(valid);
    return valid;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escWithBr(str) {
    return esc(str).replace(/\n/g, "<br>");
  }

  function bmOnly(str) {
    const s = String(str ?? "");
    if (!s.includes(SEP)) return s;
    if (s.includes("\n" + SEP + "\n")) {
      return s.split("\n" + SEP + "\n")[0].trim();
    }
    return s
      .split("\n")
      .map((line) => {
        const idx = line.indexOf(SEP);
        return idx === -1 ? line : line.slice(0, idx).trim();
      })
      .join("\n");
  }

  function enOnly(str) {
    const s = String(str ?? "");
    if (!s.includes(SEP)) return "";
    if (s.includes("\n" + SEP + "\n")) {
      return s.split("\n" + SEP + "\n").slice(1).join("\n").trim();
    }
    return s
      .split("\n")
      .map((line) => {
        const idx = line.indexOf(SEP);
        return idx === -1 ? "" : line.slice(idx + SEP.length).trim();
      })
      .filter(Boolean)
      .join("\n");
  }

  function plain(str, forceMode) {
    const s = String(str ?? "");
    if (!s.includes(SEP)) return s;
    const mode = VALID_LANGS.includes(forceMode) ? forceMode : activeLang;
    if (mode === "bm") return bmOnly(s);
    if (mode === "en") return enOnly(s) || bmOnly(s);
    if (s.includes("\n" + SEP + "\n")) {
      const parts = s.split("\n" + SEP + "\n");
      return parts.map((p) => p.trim()).filter(Boolean).join(" / ");
    }
    return s
      .split("\n")
      .map((line) => {
        const idx = line.indexOf(SEP);
        if (idx === -1) return line;
        const bm = line.slice(0, idx).trim();
        const en = line.slice(idx + SEP.length).trim();
        return en ? `${bm} / ${en}` : bm;
      })
      .join("\n");
  }

  function attr(str) {
    return esc(plain(str));
  }

  function inline(str, withSlash) {
    const s = String(str ?? "");
    if (!s.includes(SEP)) return esc(s);
    const idx = s.indexOf(SEP);
    const bm = s.slice(0, idx).trim();
    const en = s.slice(idx + SEP.length).trim();
    if (!en) return esc(bm);
    const sepHtml = withSlash
      ? `<span class="bi-sep"> / </span>`
      : `<span class="bi-sep"> </span>`;
    return `<span class="bi-bm-inline">${esc(bm)}</span>${sepHtml}<em class="bi-en-inline">${esc(en)}</em>`;
  }

  function html(str, opts) {
    const s = String(str ?? "");
    if (!s) return "";
    const options = opts || {};
    if (options.inline) return inline(s, options.slash);

    if (!s.includes(SEP)) {
      return s.includes("\n") ? escWithBr(s) : esc(s);
    }

    // Format blok bertingkat penuh: BM block \n§§\n EN block
    if (s.includes("\n" + SEP + "\n")) {
      const idx = s.indexOf("\n" + SEP + "\n");
      const bm = s.slice(0, idx).trim();
      const en = s.slice(idx + SEP.length + 2).trim();
      return `<span class="bi-bm-block">${escWithBr(bm)}</span>` +
        (en ? `<span class="bi-en-block">${escWithBr(en)}</span>` : "");
    }

    // Format berbilang baris (cth: poin peluru / contoh berpandu)
    if (s.includes("\n")) {
      const lines = s.split("\n");
      return lines
        .map((line) => {
          const idx = line.indexOf(SEP);
          if (idx === -1) {
            return `<span class="bi-row">${esc(line)}</span>`;
          }
          const bm = line.slice(0, idx).trim();
          const en = line.slice(idx + SEP.length).trim();
          return `<span class="bi-row"><span class="bi-bm">${esc(bm)}</span>${
            en ? `<span class="bi-en">${esc(en)}</span>` : ""
          }</span>`;
        })
        .join("");
    }

    // Format satu baris bertingkat gaya Kertas SPM (BM di atas, *EN* di bawah)
    const idx = s.indexOf(SEP);
    const bm = s.slice(0, idx).trim();
    const en = s.slice(idx + SEP.length).trim();
    if (!en) return esc(bm);
    return `<span class="bi-bm">${esc(bm)}</span><span class="bi-en">${esc(en)}</span>`;
  }

  function pair(bm, en, asInline, withSlash) {
    if (!en) return esc(bm);
    if (asInline) {
      const sepHtml = withSlash
        ? `<span class="bi-sep"> / </span>`
        : `<span class="bi-sep"> </span>`;
      return `<span class="bi-bm-inline">${esc(bm)}</span>${sepHtml}<em class="bi-en-inline">${esc(en)}</em>`;
    }
    return `<span class="bi-bm">${esc(bm)}</span><span class="bi-en">${esc(en)}</span>`;
  }

  function pairHtml(bmHtml, enHtml, asInline, withSlash) {
    if (!enHtml) return String(bmHtml ?? "");
    if (asInline) {
      const sepHtml = withSlash
        ? `<span class="bi-sep"> / </span>`
        : `<span class="bi-sep"> </span>`;
      return `<span class="bi-bm-inline">${bmHtml}</span>${sepHtml}<em class="bi-en-inline">${enHtml}</em>`;
    }
    return `<span class="bi-bm">${bmHtml}</span><span class="bi-en">${enHtml}</span>`;
  }

  function sub(bm, en) {
    if (!en) return esc(bm);
    return `<span class="bi-lbl"><span class="bi-bm">${esc(bm)}</span><em class="bi-en-sub">${esc(en)}</em></span>`;
  }

  function en(text) {
    return `<em class="bi-en-inline">${esc(text)}</em>`;
  }

  function enBlock(text) {
    return `<span class="bi-en">${esc(text)}</span>`;
  }

  /* ==========================================================================
     PENORMALAN DOM AUTOMATIK UNTUK TEKS DWIBAHASA SEDIA ADA (MOD BM / EN / DLP)
     Membungkus teks BM yang mendahului .bi-en / .bi-en-inline / .bi-en-sub secara
     automatik supaya mod 'EN' dapat menyembunyikan BM tanpa mengubah modul 3D/simulasi.
     ========================================================================== */
  let isNormalizing = false;
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "SVG", "CANVAS", "IFRAME", "CODE", "PRE", "TEXTAREA"]);

  function isStructuredBiNode(node) {
    if (!node || node.nodeType !== 1) return false;
    const cl = node.classList;
    return (
      cl.contains("bi-bm") ||
      cl.contains("bi-bm-inline") ||
      cl.contains("bi-bm-block") ||
      cl.contains("bi-bm-auto") ||
      cl.contains("bi-sep") ||
      cl.contains("bi-en") ||
      cl.contains("bi-en-inline") ||
      cl.contains("bi-en-sub") ||
      cl.contains("bi-en-block")
    );
  }

  function normalizeSingleEnNode(enEl) {
    if (!enEl || enEl.dataset.biNorm === "1") return;
    enEl.dataset.biNorm = "1";
    const parent = enEl.parentNode;
    if (!parent || SKIP_TAGS.has(parent.tagName)) return;

    const prev = enEl.previousSibling;
    if (!prev) return;

    if (prev.nodeType === 1) {
      if (isStructuredBiNode(prev)) return;
      if (prev.tagName === "SPAN" && !prev.className && !prev.querySelector(".bi-en, .bi-en-inline, .bi-en-sub")) {
        prev.classList.add("bi-bm-auto");
      }
      return;
    }

    if (prev.nodeType !== 3) return;
    const raw = prev.nodeValue || "";
    if (!raw) return;

    // Jika nod sebelumnya hanyalah ruang kosong selepas .bi-bm, bungkus sebagai .bi-sep
    if (!raw.trim()) {
      const prevPrev = prev.previousSibling;
      if (prevPrev && prevPrev.nodeType === 1 && isStructuredBiNode(prevPrev)) {
        const sepSpan = global.document.createElement("span");
        sepSpan.className = "bi-sep";
        sepSpan.textContent = raw;
        parent.replaceChild(sepSpan, prev);
      }
      return;
    }

    // Hanya bungkus jika mengandungi aksara huruf BM
    if (!/[A-Za-zÀ-ÿ]/.test(raw)) return;

    const enText = (enEl.textContent || "").trim();
    let match = raw.match(/^([^A-Za-zÀ-ÿ]*)([\s\S]+?)(\s*)$/);
    if (!match) return;

    let prefix = match[1];
    let bmText = match[2];
    let trail = match[3];

    // Jika awalan mengandungi nombor yang turut wujud di permulaan teks EN (cth: "24 Perangkap" + "24 Traps"),
    // kekalkan nombor tersebut dalam teks BM agar tidak berganda dalam mod EN.
    const numInPrefix = prefix.match(/\d+/);
    if (numInPrefix && enText.startsWith(numInPrefix[0])) {
      const symMatch = raw.match(/^([^A-Za-z0-9À-ÿ]*)(.+?)(\s*)$/);
      if (symMatch) {
        prefix = symMatch[1];
        bmText = symMatch[2];
        trail = symMatch[3];
      }
    }

    const frag = global.document.createDocumentFragment();
    if (prefix) frag.appendChild(global.document.createTextNode(prefix));
    const bmSpan = global.document.createElement("span");
    bmSpan.className = "bi-bm-auto";
    bmSpan.textContent = bmText;
    frag.appendChild(bmSpan);
    if (trail) {
      const sepSpan = global.document.createElement("span");
      sepSpan.className = "bi-sep";
      sepSpan.textContent = trail;
      frag.appendChild(sepSpan);
    }
    parent.replaceChild(frag, prev);
  }

  function normalizeDom(root) {
    if (isNormalizing || !global.document) return;
    const target = root || global.document.body;
    if (!target || target.nodeType !== 1) return;
    isNormalizing = true;
    try {
      const nodes = target.querySelectorAll(".bi-en:not([data-bi-norm]), .bi-en-inline:not([data-bi-norm]), .bi-en-sub:not([data-bi-norm])");
      for (let i = 0; i < nodes.length; i++) {
        normalizeSingleEnNode(nodes[i]);
      }
    } finally {
      isNormalizing = false;
    }
  }

  function initAutoNormalizer() {
    if (!global.document || !global.document.body) return;
    normalizeDom(global.document.body);
    if (typeof MutationObserver !== "function") return;
    const obs = new MutationObserver((mutations) => {
      if (isNormalizing) return;
      for (let i = 0; i < mutations.length; i++) {
        const added = mutations[i].addedNodes;
        for (let j = 0; j < added.length; j++) {
          const n = added[j];
          if (n.nodeType !== 1 || SKIP_TAGS.has(n.tagName)) continue;
          if (n.matches && n.matches(".bi-en, .bi-en-inline, .bi-en-sub")) {
            isNormalizing = true;
            try { normalizeSingleEnNode(n); } finally { isNormalizing = false; }
          } else if (n.querySelector) {
            normalizeDom(n);
          }
        }
      }
    });
    obs.observe(global.document.body, { childList: true, subtree: true });
  }

  if (global.document) {
    if (global.document.readyState === "loading") {
      global.document.addEventListener("DOMContentLoaded", initAutoNormalizer);
    } else {
      initAutoNormalizer();
    }
  }

  const API = {
    SEP,
    LANG_LS_KEY,
    getLang,
    setLang,
    esc,
    plain,
    attr,
    bmOnly,
    enOnly,
    inline,
    html,
    pair,
    pairHtml,
    sub,
    en,
    enBlock,
    normalizeDom
  };

  global.BI = API;
  global.KIMIA_BI = API;
})(window);
