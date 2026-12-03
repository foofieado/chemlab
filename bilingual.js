/* ==========================================================================
   Mutiara ChemLab — Enjin Paparan Dwibahasa Gaya Kertas SPM (BM + English Italic)
   Menyokong pemisah "§§" bagi format bertingkat SPM (BM di atas, *English* di bawah)
   serta format sebaris (inline) untuk butang, tab dan menu ringkas.
   ========================================================================== */

(function (global) {
  "use strict";

  const SEP = "§§";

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

  function plain(str) {
    const s = String(str ?? "");
    if (!s.includes(SEP)) return s;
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

  function inline(str, withSlash) {
    const s = String(str ?? "");
    if (!s.includes(SEP)) return esc(s);
    const idx = s.indexOf(SEP);
    const bm = s.slice(0, idx).trim();
    const en = s.slice(idx + SEP.length).trim();
    if (!en) return esc(bm);
    const sepHtml = withSlash ? ` <span class="bi-sep">/</span> ` : " ";
    return `${esc(bm)}${sepHtml}<em class="bi-en-inline">${esc(en)}</em>`;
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
      const sepHtml = withSlash ? ` <span class="bi-sep">/</span> ` : " ";
      return `${esc(bm)}${sepHtml}<em class="bi-en-inline">${esc(en)}</em>`;
    }
    return `<span class="bi-bm">${esc(bm)}</span><span class="bi-en">${esc(en)}</span>`;
  }

  function sub(bm, en) {
    if (!en) return esc(bm);
    return `<span class="bi-lbl"><span>${esc(bm)}</span><em class="bi-en-sub">${esc(en)}</em></span>`;
  }

  function en(text) {
    return `<em class="bi-en-inline">${esc(text)}</em>`;
  }

  function enBlock(text) {
    return `<span class="bi-en">${esc(text)}</span>`;
  }

  const API = {
    SEP,
    esc,
    plain,
    attr,
    bmOnly,
    enOnly,
    inline,
    html,
    pair,
    sub,
    en,
    enBlock
  };

  global.BI = API;
  global.KIMIA_BI = API;
})(window);
