/* ==========================================================================
   Mutiara ChemLab — Paparan Interaktif Modul Lengkap SMK Mutiara (Zero → Mahir)
   Panitia Kimia, SMK Mutiara, W.P. Labuan (WEE1015)
   Menyokong: BM | EN | DLP, Mod Terang/Gelap/Projektor, Auto-Semak K1 + JSI,
   Skema LPM [1m] & Muat Turun DOCX/PDF (Murid, Skema Guru, JSU).
   ========================================================================== */
(function (global) {
  "use strict";

  const SUPPORTED_CHAPTERS = new Set([
    "T4-B1", "T4-B2", "T4-B3", "T4-B4", "T4-B5", "T4-B6", "T4-B7", "T4-B8",
    "T5-B1", "T5-B2", "T5-B3", "T5-B4", "T5-B5"
  ]);
  const LOAD_PROMISES = {};
  const BUNDLE_VER = "84";

  function hasChapter(chapterId) {
    return SUPPORTED_CHAPTERS.has(chapterId) || !!(global.MODUL_SMKM_DATA && global.MODUL_SMKM_DATA[chapterId]);
  }

  function ensureLoaded(chapterId) {
    if (global.MODUL_SMKM_DATA && global.MODUL_SMKM_DATA[chapterId]) {
      return Promise.resolve(true);
    }
    const form = String(chapterId || "").startsWith("T5-") ? "t5" : (String(chapterId || "").startsWith("T4-") ? "t4" : null);
    if (!form) return Promise.resolve(false);
    if (LOAD_PROMISES[form]) return LOAD_PROMISES[form];
    LOAD_PROMISES[form] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `modul-smkm/modul-smkm-${form}.js?v=${BUNDLE_VER}`;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => {
        delete LOAD_PROMISES[form];
        reject(new Error(`Gagal memuatkan modul-smkm-${form}.js`));
      };
      document.head.appendChild(s);
    });
    return LOAD_PROMISES[form];
  }

  const STATE = {
    subtab: {},       // chapterId -> "b0"|"b1"|"b2"|"b3"|"b4"|"jsu"
    setFilter: {},    // `${chapterId}:${sec}` -> "set1"|"set2"|"set3"|"all"
    k1Focus: {},      // chapterId -> boolean (1-question-per-screen Focus Mode)
    k1FocusIdx: {},   // chapterId -> index inside active slice
    k1Picks: {},      // chapterId -> { qNo: "A"|"B"|"C"|"D" }
    k1Revealed: {},   // chapterId -> boolean (reveal all)
    b1Revealed: {},   // chapterId -> { drillIdx: boolean }
    k2Revealed: {},   // chapterId -> { key: boolean }
  };

  function isK1FocusMode(cid) {
    if (typeof STATE.k1Focus[cid] === "boolean") return STATE.k1Focus[cid];
    return !!(global.matchMedia && global.matchMedia("(max-width: 768px)").matches);
  }

  function getSetFilter(cid, sec, total, chunkSize) {
    const key = `${cid}:${sec}`;
    if (total <= chunkSize) return "all";
    return STATE.setFilter[key] || "set1";
  }

  function sliceBySet(items, filterVal, chunkSize) {
    if (filterVal === "all" || items.length <= chunkSize) return items.map((it, i) => ({ item: it, origIdx: i }));
    const setNum = parseInt(filterVal.replace("set", ""), 10) || 1;
    const start = (setNum - 1) * chunkSize;
    return items.slice(start, start + chunkSize).map((it, i) => ({ item: it, origIdx: start + i }));
  }

  function renderSetBar(cid, sec, total, chunkSize, unitBm, unitEn) {
    if (total <= chunkSize) return "";
    const numSets = Math.ceil(total / chunkSize);
    const active = getSetFilter(cid, sec, total, chunkSize);
    const pills = [];
    for (let s = 1; s <= numSets; s++) {
      const a = (s - 1) * chunkSize + 1;
      const b = Math.min(s * chunkSize, total);
      const val = `set${s}`;
      pills.push(`
        <button type="button" class="smkm-set-pill ${active === val ? "active" : ""}" data-ch="${esc(cid)}" data-sec="${esc(sec)}" data-set="${val}">
          Set ${s} <small>(${a}–${b})</small>
        </button>
      `);
    }
    pills.push(`
      <button type="button" class="smkm-set-pill ${active === "all" ? "active" : ""}" data-ch="${esc(cid)}" data-sec="${esc(sec)}" data-set="all">
        ${biInline(`Semua (${total} ${unitBm})`, `All (${total} ${unitEn})`)}
      </button>
    `);
    return `<div class="smkm-set-bar">${pills.join("")}</div>`;
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmt(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br/>");
  }

  function biBlock(bm, en, cls) {
    const bmHtml = `<span class="bi-bm">${fmt(bm)}</span>`;
    const enHtml = en && en !== bm ? `<span class="bi-en">${fmt(en)}</span>` : "";
    return `<span class="${cls || ""}">${bmHtml}${enHtml}</span>`;
  }

  function biInline(bm, en) {
    if (!en || en === bm) return `<span class="bi-bm-inline">${fmt(bm)}</span>`;
    return `<span class="bi-bm-inline">${fmt(bm)}</span><span class="bi-sep"> / </span><em class="bi-en-inline">${fmt(en)}</em>`;
  }

  function renderDiagram(did, cbm, cen) {
    if (!did) return "";
    return `
      <figure class="smkm-diagram">
        <img src="modul-smkm/assets/${esc(did)}.png" alt="${esc(did)}" loading="lazy" />
        ${cbm || cen ? `<figcaption>${biInline(cbm || "", cen || "")}</figcaption>` : ""}
      </figure>
    `;
  }

  function renderDataTable(tbl) {
    if (!tbl || !tbl.headers) return "";
    return `
      <div class="smkm-table-wrap">
        <table class="smkm-table">
          <thead><tr>${tbl.headers.map((h) => `<th>${fmt(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${(tbl.rows || []).map((r) => `<tr>${r.map((c) => `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderB0(mod) {
    const b0 = mod.bahagian0_nota_poket || {};
    return `
      <div class="smkm-panel">
        <div class="smkm-panel-head">
          <h4>🧭 ${biInline("Bahagian 0: Peta Konsep, Nota Poket & Formula Wajib", "Section 0: Concept Map, Pocket Notes & Essential Formulae")}</h4>
          <span class="sp-chip soft">TP1 → TP6</span>
        </div>
        ${renderDiagram(b0.diagram, b0.diagramCaption_bm, b0.diagramCaption_en)}
        <div class="smkm-table-wrap">
          <table class="smkm-table">
            <thead>
              <tr>
                <th style="width:28%;">${biInline("Konsep / Istilah Utama", "Key Concept / Term")}</th>
                <th>${biInline("Huraian Ringkas & Kata Kunci LPM", "Concise Explanation & LPM Keywords")}</th>
              </tr>
            </thead>
            <tbody>
              ${(b0.concepts || [])
                .map(
                  (c) => `
                  <tr>
                    <td><strong>${biBlock(c.term_bm, c.term_en)}</strong></td>
                    <td>${biBlock(c.desc_bm, c.desc_en)}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        ${
          (b0.formulas || []).length
            ? `<div class="smkm-formula-card">
                <div class="smkm-subhead">📐 ${biInline("Formula, Persamaan & Unit Wajib", "Essential Formulae, Equations & Units")}</div>
                <ul class="smkm-list">
                  ${b0.formulas.map((f) => `<li>${biInline(f.bm, f.en)}</li>`).join("")}
                </ul>
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderB1(mod, cid) {
    const drills = mod.bahagian1_pemantapan || [];
    const revMap = STATE.b1Revealed[cid] || {};
    const curSet = getSetFilter(cid, "b1", drills.length, 4);
    const shown = sliceBySet(drills, curSet, 4);
    return `
      <div class="smkm-panel">
        <div class="smkm-panel-head">
          <h4>🌱 ${biInline(`Bahagian 1: Pemantapan Asas (${drills.length} Latihan • TP1–TP2)`, `Section 1: Foundation Drills (${drills.length} Drills • TP1–TP2)`)}</h4>
          <span class="sp-chip soft">PCSK Style</span>
        </div>
        ${renderSetBar(cid, "b1", drills.length, 4, "latihan", "drills")}
        ${shown
          .map(({ item: d, origIdx: idx }) => {
            const open = !!revMap[idx];
            let bodyHtml = "";
            if (d.type === "fill_table") {
              bodyHtml = renderDataTable({ headers: d.headers, rows: d.rows });
            } else if (d.type === "draw_guided") {
              bodyHtml = `<div class="smkm-draw-grid">${(d.boxes || [])
                .map((b) => `<div class="smkm-draw-box"><strong>${biInline(b.label_bm, b.label_en)}</strong><span>✏️ ${biInline("Ruangan lakaran / jawapan pelajar (gunakan versi cetak atau buku nota)", "Student sketching box (use printable copy or notebook)")}</span></div>`)
                .join("")}</div>`;
            } else {
              bodyHtml = `<ol class="smkm-drill-list">${(d.items || [])
                .map((it) => `<li>${biBlock(it.bm, it.en)}</li>`)
                .join("")}</ol>`;
            }
            return `
              <div class="smkm-card">
                <div class="smkm-card-top">
                  <strong>${biInline(`Latihan ${idx + 1}: ${d.title_bm}`, `Drill ${idx + 1}: ${d.title_en}`)}</strong>
                  <button type="button" class="btn btn-light btn-sm smkm-toggle-b1" data-ch="${esc(cid)}" data-idx="${idx}">
                    ${open ? "🙈 " + biInline("Sembunyi Jawapan", "Hide Answers") : "👁️ " + biInline("Semak Jawapan", "Check Answers")}
                  </button>
                </div>
                <p class="muted-text" style="margin:0.35rem 0 0.6rem;">${biBlock(d.instruction_bm, d.instruction_en)}</p>
                ${bodyHtml}
                ${
                  open
                    ? `<div class="smkm-scheme-box">
                        <div class="smkm-subhead">✅ ${biInline("Jawapan Pemantapan Asas", "Foundation Drill Answers")}</div>
                        <ul class="smkm-list">
                          ${(d.answers || []).map((a) => `<li>${biInline(a.bm, a.en)}</li>`).join("")}
                        </ul>
                      </div>`
                    : ""
                }
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderB2(mod, cid) {
    const k1 = mod.bahagian2_kertas1 || [];
    const picks = STATE.k1Picks[cid] || {};
    const revAll = !!STATE.k1Revealed[cid];
    const curSet = getSetFilter(cid, "b2", k1.length, 20);
    const shown = sliceBySet(k1, curSet, 20);
    const focusOn = isK1FocusMode(cid);
    let focusIdx = STATE.k1FocusIdx[cid] || 0;
    if (focusIdx >= shown.length) focusIdx = Math.max(0, shown.length - 1);
    if (focusIdx < 0) focusIdx = 0;
    STATE.k1FocusIdx[cid] = focusIdx;
    const renderItems = focusOn && shown.length ? [shown[focusIdx]] : shown;
    const pct = shown.length ? Math.round(((focusIdx + 1) / shown.length) * 100) : 0;

    let answered = 0;
    let correct = 0;
    const byLevel = { R: [0, 0], S: [0, 0], T: [0, 0] };
    k1.forEach((q) => {
      byLevel[q.level][1]++;
      if (picks[q.no]) {
        answered++;
        if (picks[q.no] === q.answer) {
          correct++;
          byLevel[q.level][0]++;
        }
      }
    });

    return `
      <div class="smkm-panel">
        <div class="smkm-panel-head">
          <h4>🎯 ${biInline(`Bahagian 2: Kertas 1 — ${k1.length} Soalan Objektif (Nisbah JSI 5:3:2)`, `Section 2: Paper 1 — ${k1.length} Objective Items (JSI Ratio 5:3:2)`)}</h4>
          <div class="btn-row">
            <span class="sp-chip">${biInline("Skor", "Score")}: ${correct}/${k1.length} (${answered}/${k1.length})</span>
            <button type="button" class="btn btn-brand btn-sm smkm-k1-reveal" data-ch="${esc(cid)}">
              ${revAll ? "🙈 " + biInline("Tutup Skema", "Hide Key") : "🗝️ " + biInline("Buka Semua Jawapan", "Reveal All")}
            </button>
            <button type="button" class="btn btn-light btn-sm smkm-k1-reset" data-ch="${esc(cid)}">↺ ${biInline("Set Semula", "Reset")}</button>
          </div>
        </div>

        <div class="smkm-jsi-strip">
          <span><strong>Aras R (Rendah):</strong> ${byLevel.R[0]}/${byLevel.R[1]}</span>
          <span><strong>Aras S (Sederhana):</strong> ${byLevel.S[0]}/${byLevel.S[1]}</span>
          <span><strong>Aras T (Tinggi):</strong> ${byLevel.T[0]}/${byLevel.T[1]}</span>
        </div>

        <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.35rem;">
          <div style="flex:1 1 auto;min-width:0;">${renderSetBar(cid, "b2", k1.length, 20, "soalan", "items")}</div>
          <button type="button" class="smkm-focus-toggle ${focusOn ? "active" : ""}" data-ch="${esc(cid)}">
            ${focusOn ? "📋 " + biInline("Mod Senarai", "List View") : "📱 " + biInline("Mod Fokus (1 Soalan)", "Focus Mode (1 Q)")}
          </button>
        </div>

        ${
          focusOn && shown.length
            ? `<div class="smkm-focus-progress">
                <div class="smkm-focus-progress-meta">
                  <span>${biInline(`Soalan ${focusIdx + 1} daripada ${shown.length}`, `Question ${focusIdx + 1} of ${shown.length}`)}</span>
                  <span>${pct}%</span>
                </div>
                <div class="smkm-focus-track"><div class="smkm-focus-fill" style="width:${pct}%"></div></div>
              </div>`
            : ""
        }

        <div class="smkm-q-stack">
          ${renderItems
            .map(({ item: q }) => {
              const chosen = picks[q.no];
              const showRes = !!chosen || revAll;
              return `
                <div class="smkm-card">
                  <div class="smkm-card-top">
                    <div class="smkm-q-stem"><strong>${q.no}.</strong> ${biBlock(q.stem_bm, q.stem_en)}</div>
                    <div class="smkm-badges">
                      <span class="sp-chip soft">${esc(q.constructCode)}</span>
                      <span class="sp-chip soft">Aras ${esc(q.level)}</span>
                      <span class="sp-chip soft">SP ${esc(q.sp || "-")}</span>
                    </div>
                  </div>
                  ${renderDiagram(q.diagram, q.diagramCaption_bm, q.diagramCaption_en)}
                  ${
                    (q.statements || []).length
                      ? `<div class="smkm-stmts">${q.statements.map((st) => `<div>${biInline(st.bm, st.en)}</div>`).join("")}</div>`
                      : ""
                  }
                  <div class="smkm-opts">
                    ${q.options
                      .map((opt, oi) => {
                        const ltr = String.fromCharCode(65 + oi);
                        let cls = "smkm-opt-btn";
                        if (showRes) {
                          if (ltr === q.answer) cls += " is-correct";
                          else if (ltr === chosen) cls += " is-wrong";
                        }
                        return `
                          <button type="button" class="${cls}" data-ch="${esc(cid)}" data-qno="${q.no}" data-ltr="${ltr}">
                            <span class="opt-key">${ltr}</span>
                            <span class="opt-txt">${biInline(opt.bm, opt.en)}</span>
                          </button>
                        `;
                      })
                      .join("")}
                  </div>
                  ${
                    showRes
                      ? `<div class="smkm-exp ${chosen === q.answer || !chosen ? "ok" : "bad"}">
                          <strong>${biInline(`Jawapan: ${q.answer}`, `Answer: ${q.answer}`)}</strong> — ${biBlock(q.explanation_bm, q.explanation_en)}
                        </div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
        ${
          focusOn && shown.length
            ? `<div class="smkm-focus-nav">
                <button type="button" class="btn btn-light smkm-focus-prev" data-ch="${esc(cid)}" ${focusIdx <= 0 ? "disabled" : ""}>◀ ${biInline("Sebelum", "Prev")}</button>
                <span class="smkm-focus-count">${focusIdx + 1} / ${shown.length}</span>
                <button type="button" class="btn btn-brand smkm-focus-next" data-ch="${esc(cid)}" ${focusIdx >= shown.length - 1 ? "disabled" : ""}>${biInline("Seterusnya", "Next")} ▶</button>
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderK2List(questions, cid, prefix, titleBm, titleEn, showGuide, mod, chunkSize) {
    const revMap = STATE.k2Revealed[cid] || {};
    const guide = mod.cara_jawab_spm || {};
    const csz = chunkSize || 4;
    const curSet = getSetFilter(cid, prefix, questions.length, csz);
    const shown = sliceBySet(questions, curSet, csz);
    return `
      <div class="smkm-panel">
        <div class="smkm-panel-head">
          <h4>📝 ${biInline(titleBm, titleEn)}</h4>
        </div>
        ${
          showGuide && (guide.templates || []).length
            ? `<div class="smkm-guide-grid">
                <div class="smkm-lpm-card">
                  <div class="smkm-subhead">🏆 ${biInline("Template Ayat & Kata Kunci Wajib LPM", "Mandatory LPM Sentence Templates & Keywords")}</div>
                  <ul class="smkm-list">
                    ${guide.templates.map((t) => `<li><strong>${biInline(t.title_bm, t.title_en)}:</strong> ${biBlock(t.pattern_bm, t.pattern_en)}</li>`).join("")}
                  </ul>
                </div>
                <div class="smkm-mistake-card">
                  <div class="smkm-subhead">⚠️ ${biInline("Kesilapan Lazim Calon (Elakkan Hilang Markah)", "Common Candidate Mistakes (Avoid Losing Marks)")}</div>
                  <ul class="smkm-list">
                    ${(guide.mistakes || []).map((m) => `<li>${biBlock(m.bm, m.en)}</li>`).join("")}
                  </ul>
                </div>
              </div>`
            : ""
        }
        ${renderSetBar(cid, prefix, questions.length, csz, "soalan", "questions")}
        ${shown
          .map(({ item: q }) => {
            const key = `${prefix}-${q.no}`;
            const open = !!revMap[key];
            const secLabel = q.section ? `Bahagian ${q.section} • Soalan ${q.no}` : `Soalan ${q.no}`;
            const secLabelEn = q.section ? `Section ${q.section} • Question ${q.no}` : `Question ${q.no}`;
            return `
              <div class="smkm-card">
                <div class="smkm-card-top">
                  <div>
                    <strong style="font-size:1.02rem;">${biInline(secLabel, secLabelEn)}</strong>
                    <span class="sp-chip" style="margin-left:0.5rem;">${q.totalMarks} ${biInline("markah", "marks")}</span>
                    ${(q.spList || []).length ? `<span class="sp-chip soft" style="margin-left:0.35rem;">SP ${esc(q.spList.join(", "))}</span>` : ""}
                  </div>
                  <button type="button" class="btn btn-lime btn-sm smkm-toggle-k2" data-ch="${esc(cid)}" data-k2key="${esc(key)}">
                    ${open ? "🙈 " + biInline("Sembunyi Skema LPM", "Hide LPM Scheme") : "📋 " + biInline("Skema LPM [1m]", "LPM Scheme [1m]")}
                  </button>
                </div>
                <div style="margin:0.5rem 0;">${biBlock(q.stimulus_bm, q.stimulus_en)}</div>
                ${renderDiagram(q.diagram, q.diagramCaption_bm, q.diagramCaption_en)}
                ${renderDataTable(q.table)}
                <div class="smkm-parts">
                  ${(q.parts || [])
                    .map(
                      (p) => `
                      <div class="smkm-part-item">
                        <div class="smkm-part-q">
                          <strong>(${esc(p.label)})</strong> ${biBlock(p.bm, p.en)}
                          <span class="smkm-part-meta">[${p.marks}m • ${esc(p.constructCode)} • Aras ${esc(p.level)}]</span>
                        </div>
                        ${
                          open
                            ? `<div class="smkm-scheme-box">
                                ${(p.scheme || [])
                                  .map(
                                    (s) => `
                                    <div class="smkm-scheme-row">
                                      <span>• ${biBlock(s.bm, s.en)}</span>
                                      <span class="smkm-m-pill">[${s.m}m]</span>
                                    </div>`
                                  )
                                  .join("")}
                              </div>`
                            : ""
                        }
                      </div>`
                    )
                    .join("")}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderJsuDownloads(mod, cid) {
    const dl = mod.downloads || {};
    const k1 = mod.bahagian2_kertas1 || [];
    const k2a = mod.bahagian3_k2_struktur || [];
    const k2bc = mod.bahagian4_k2_esei || [];
    const lvCounts = { R: 0, S: 0, T: 0 };
    k1.forEach((q) => { if (lvCounts[q.level] !== undefined) lvCounts[q.level]++; });
    const curJsuSet = getSetFilter(cid, "jsuk1", k1.length, 20);
    const shownK1 = sliceBySet(k1, curJsuSet, 20);
    const codes = ["PK01", "KK01", "KK02", "KK03", "KK04", "KK05"];
    const totals = { PK01: 0, KK01: 0, KK02: 0, KK03: 0, KK04: 0, KK05: 0 };
    let grand = 0;
    [...k2a, ...k2bc].forEach((q) => {
      grand += q.totalMarks;
      codes.forEach((c) => {
        totals[c] += (q.constructMarks && q.constructMarks[c]) || 0;
      });
    });

    return `
      <div class="smkm-panel">
        <div class="smkm-panel-head">
          <h4>📥 ${biInline("Muat Turun Modul Boleh Cetak (DOCX & PDF) — SMK Mutiara", "Download Printable Modules (DOCX & PDF) — SMK Mutiara")}</h4>
          <span class="sp-chip soft">WEE1015</span>
        </div>

        <div class="smkm-dl-grid">
          <div class="smkm-dl-card">
            <div class="smkm-dl-title">📘 ${biInline("Buku Kerja Pelajar (Lengkap 5 Bahagian)", "Student Workbook (Complete 5 Sections)")}</div>
            <p class="muted-text">${biInline(`Nota poket, ${(mod.bahagian1_pemantapan || []).length} latihan asas, ${k1.length} soalan K1, ${k2a.length} struktur & ${k2bc.length} esei dengan ruangan jawapan.`, `Pocket notes, ${(mod.bahagian1_pemantapan || []).length} foundation drills, ${k1.length} P1 items, ${k2a.length} structured & ${k2bc.length} essays with answer spaces.`)}</p>
            <div class="btn-row">
              <a class="btn btn-lime btn-sm" href="${esc(dl.studentPdf)}" target="_blank" rel="noopener">📄 PDF</a>
              <a class="btn btn-brand btn-sm" href="${esc(dl.studentDocx)}" download>📝 Word (DOCX)</a>
            </div>
          </div>
          <div class="smkm-dl-card">
            <div class="smkm-dl-title">🗝️ ${biInline("Skema Jawapan Guru & Panduan LPM", "Teacher Marking Scheme & LPM Guide")}</div>
            <p class="muted-text">${biInline("Kunci jawapan K1, agihan [1m] K2, kata kunci wajib LPM & kesilapan lazim calon.", "P1 answer key, P2 [1m] allocation, mandatory LPM keywords & common mistakes.")}</p>
            <div class="btn-row">
              <a class="btn btn-lime btn-sm" href="${esc(dl.teacherPdf)}" target="_blank" rel="noopener">📄 PDF</a>
              <a class="btn btn-brand btn-sm" href="${esc(dl.teacherDocx)}" download>📝 Word (DOCX)</a>
            </div>
          </div>
          <div class="smkm-dl-card">
            <div class="smkm-dl-title">📊 ${biInline("Jadual Spesifikasi Ujian (JSU K1 & K2)", "Test Specification Table (JSU P1 & P2)")}</div>
            <p class="muted-text">${biInline("Mengikut format rasmi JSU P1 & JSU P2 Panitia Kimia SMK Mutiara (nisbah 5:3:2).", "Follows official SMK Mutiara Chemistry Panel JSU P1 & P2 format (5:3:2 ratio).")}</p>
            <div class="btn-row">
              <a class="btn btn-lime btn-sm" href="${esc(dl.jsuPdf)}" target="_blank" rel="noopener">📄 PDF</a>
              <a class="btn btn-brand btn-sm" href="${esc(dl.jsuDocx)}" download>📝 Word (DOCX)</a>
            </div>
          </div>
        </div>

        <h5 style="margin:1.1rem 0 0.45rem;">📊 ${biInline("Ringkasan JSU Kertas 2 (Format Rasmi JSU P2)", "Paper 2 JSU Summary (Official JSU P2 Format)")}</h5>
        <div class="smkm-table-wrap">
          <table class="smkm-table">
            <thead>
              <tr>
                <th>Bil</th>
                <th>${biInline("Bahagian & Subtopik / SP", "Section & Subtopic / LS")}</th>
                <th>PK01</th><th>KK01</th><th>KK02</th><th>KK03</th><th>KK04</th><th>KK05</th>
                <th>${biInline("Jumlah", "Total")}</th>
              </tr>
            </thead>
            <tbody>
              ${[...k2a, ...k2bc]
                .map(
                  (q) => `
                  <tr>
                    <td style="text-align:center;"><strong>${q.section ? `Bhg ${q.section} S${q.no}` : `Bhg A S${q.no}`}</strong></td>
                    <td><strong>SP ${esc((q.spList || []).join(", "))}:</strong> ${biBlock(q.jsuDesc_bm, q.jsuDesc_en)}</td>
                    ${codes.map((c) => `<td style="text-align:center;">${(q.constructMarks && q.constructMarks[c]) || "-"}</td>`).join("")}
                    <td style="text-align:center;"><strong>${q.totalMarks}</strong></td>
                  </tr>`
                )
                .join("")}
              <tr class="smkm-tot-row">
                <td colspan="2"><strong>JUMLAH MARKAH / TOTAL MARKS</strong></td>
                ${codes.map((c) => `<td style="text-align:center;"><strong>${totals[c]}</strong></td>`).join("")}
                <td style="text-align:center;"><strong>${grand}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h5 style="margin:1.1rem 0 0.45rem;">📋 ${biInline(`JSU Kertas 1 (${k1.length} Soalan • Nisbah R:S:T = ${lvCounts.R}:${lvCounts.S}:${lvCounts.T} / 5:3:2)`, `Paper 1 JSU (${k1.length} Items • R:S:T = ${lvCounts.R}:${lvCounts.S}:${lvCounts.T} / 5:3:2)`)}</h5>
        ${renderSetBar(cid, "jsuk1", k1.length, 20, "item", "items")}
        <div class="smkm-table-wrap">
          <table class="smkm-table">
            <thead>
              <tr>
                <th>No</th><th>${biInline("Konstruk", "Construct")}</th><th>${biInline("Aras", "Level")}</th>
                <th>${biInline("SP & Subtopik", "LS & Subtopic")}</th><th>${biInline("Jenis Item", "Item Type")}</th><th>${biInline("Kunci", "Key")}</th>
              </tr>
            </thead>
            <tbody>
              ${shownK1
                .map(
                  ({ item: q }) => `
                  <tr>
                    <td style="text-align:center;"><strong>${q.no}</strong></td>
                    <td>${esc(q.constructCode)}</td>
                    <td style="text-align:center;"><strong>${esc(q.level)}</strong></td>
                    <td><strong>SP ${esc(q.sp || "-")}:</strong> ${biInline(q.subtopic_bm || "", q.subtopic_en || "")}</td>
                    <td style="text-align:center;">${esc(q.itemType)}</td>
                    <td style="text-align:center;"><strong>${esc(q.answer)}</strong></td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        ${
          focusOn && shown.length
            ? `<div class="smkm-focus-nav">
                <button type="button" class="btn btn-light smkm-focus-prev" data-ch="${esc(cid)}" ${focusIdx <= 0 ? "disabled" : ""}>◀ ${biInline("Sebelum", "Prev")}</button>
                <span class="smkm-focus-count">${focusIdx + 1} / ${shown.length}</span>
                <button type="button" class="btn btn-brand smkm-focus-next" data-ch="${esc(cid)}" ${focusIdx >= shown.length - 1 ? "disabled" : ""}>${biInline("Seterusnya", "Next")} ▶</button>
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderInto(hostEl, chapterId) {
    if (!hostEl || !hasChapter(chapterId)) return false;
    const db = global.MODUL_SMKM_DATA || {};
    const mod = db[chapterId];
    if (!mod) {
      hostEl.dataset.smkmLoading = chapterId;
      hostEl.innerHTML = `
        <section class="smkm-modul-shell card" style="text-align:center;padding:1.6rem 1rem;">
          <div style="font-size:1.5rem;margin-bottom:0.35rem;">⏳</div>
          <strong>${biInline("Memuatkan Modul Lengkap SMK Mutiara (Skala 3× • 60 K1 + 18 K2)...", "Loading Complete SMK Mutiara Module (3× Scale • 60 P1 + 18 P2)...")}</strong>
          <p class="muted-text" style="margin:0.35rem 0 0;">${biInline("Dimuatkan atas permintaan untuk kelajuan paparan maksimum.", "Loaded on demand for maximum page speed.")}</p>
        </section>
      `;
      ensureLoaded(chapterId)
        .then(() => {
          if (hostEl.isConnected && hostEl.dataset.smkmLoading === chapterId) {
            delete hostEl.dataset.smkmLoading;
            renderInto(hostEl, chapterId);
          }
        })
        .catch(() => {
          if (hostEl.isConnected && hostEl.dataset.smkmLoading === chapterId) {
            hostEl.innerHTML = `
              <section class="smkm-modul-shell card" style="text-align:center;padding:1.4rem 1rem;">
                <strong>⚠️ ${biInline("Gagal memuatkan data modul.", "Failed to load module data.")}</strong>
                <div style="margin-top:0.65rem;">
                  <button type="button" class="btn btn-brand btn-sm smkm-retry-load">↻ ${biInline("Cuba Lagi", "Retry")}</button>
                </div>
              </section>
            `;
            const retryBtn = hostEl.querySelector(".smkm-retry-load");
            if (retryBtn) retryBtn.addEventListener("click", () => renderInto(hostEl, chapterId));
          }
        });
      return true;
    }

    const activeSub = STATE.subtab[chapterId] || "b0";
    const meta = mod.meta;
    const b1Len = (mod.bahagian1_pemantapan || []).length;
    const k1Len = (mod.bahagian2_kertas1 || []).length;
    const k2aLen = (mod.bahagian3_k2_struktur || []).length;
    const k2bcLen = (mod.bahagian4_k2_esei || []).length;
    const tabs = [
      { id: "b0", ico: "🧭", bm: "0. Nota Poket", en: "0. Pocket Notes" },
      { id: "b1", ico: "🌱", bm: `1. Pemantapan Asas (${b1Len})`, en: `1. Foundation (${b1Len})` },
      { id: "b2", ico: "🎯", bm: `2. Kertas 1 (${k1Len})`, en: `2. Paper 1 (${k1Len})` },
      { id: "b3", ico: "📝", bm: `3. K2 Struktur (${k2aLen})`, en: `3. P2 Structured (${k2aLen})` },
      { id: "b4", ico: "🏆", bm: `4. K2 Esei (${k2bcLen})`, en: `4. P2 Essay (${k2bcLen})` },
      { id: "jsu", ico: "📥", bm: "5. JSU & Muat Turun", en: "5. JSU & Downloads" },
    ];

    let body = "";
    if (activeSub === "b0") body = renderB0(mod);
    else if (activeSub === "b1") body = renderB1(mod, chapterId);
    else if (activeSub === "b2") body = renderB2(mod, chapterId);
    else if (activeSub === "b3")
      body = renderK2List(mod.bahagian3_k2_struktur || [], chapterId, "k2a", `Bahagian 3: Kertas 2 Bahagian A — ${k2aLen} Soalan Struktur Bertingkat`, `Section 3: Paper 2 Section A — ${k2aLen} Progressive Structured Questions`, false, mod, 4);
    else if (activeSub === "b4")
      body = renderK2List(mod.bahagian4_k2_esei || [], chapterId, "k2bc", `Bahagian 4: Kertas 2 Bahagian B & C — ${k2bcLen} Esei 20m & Cara Jawab SPM`, `Section 4: Paper 2 Sections B & C — ${k2bcLen} Essays & SPM Guide`, true, mod, 2);
    else body = renderJsuDownloads(mod, chapterId);

    hostEl.innerHTML = `
      <section class="smkm-modul-shell card">
        <div class="smkm-hero">
          <div>
            <span class="sp-chip">🏫 PANITIA KIMIA • SMK MUTIARA, W.P. LABUAN (WEE1015)</span>
            <h3 style="margin:0.45rem 0 0.2rem;">${biInline(`Modul Lengkap Zero → Mahir SPM: Bab ${meta.chapterNo} (${meta.title_bm})`, `Complete Zero → SPM Mastery Module: Chapter ${meta.chapterNo} (${meta.title_en})`)}</h3>
            <p class="muted-text" style="margin:0;">${biInline("Dwibahasa (BM + English) • Selaras DSKP KSSM, JSU 5:3:2 & Skema Pemeriksa LPM", "Bilingual (BM + English) • Aligned with KSSM DSKP, JSU 5:3:2 & LPM Scheme")}</p>
          </div>
          <div class="btn-row">
            <a class="btn btn-lime btn-sm" href="${esc(mod.downloads.studentPdf)}" target="_blank" rel="noopener">📄 ${biInline("PDF Murid", "Student PDF")}</a>
            <a class="btn btn-brand btn-sm" href="${esc(mod.downloads.studentDocx)}" download>📝 ${biInline("DOCX Murid", "Student DOCX")}</a>
          </div>
        </div>

        <div class="smkm-subtabs" role="tablist">
          ${tabs
            .map(
              (t) => `
              <button type="button" class="smkm-subtab-btn ${activeSub === t.id ? "active" : ""}" data-ch="${esc(chapterId)}" data-sub="${t.id}">
                <span>${t.ico}</span> ${biInline(t.bm, t.en)}
              </button>`
            )
            .join("")}
        </div>

        <div class="smkm-body">${body}</div>
      </section>
    `;

    // Wire events
    hostEl.querySelectorAll(".smkm-subtab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.subtab[chapterId] = btn.dataset.sub;
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-set-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.setFilter[`${chapterId}:${btn.dataset.sec}`] = btn.dataset.set;
        if (btn.dataset.sec === "b2") STATE.k1FocusIdx[chapterId] = 0;
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-focus-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.k1Focus[chapterId] = !isK1FocusMode(chapterId);
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-focus-prev").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.k1FocusIdx[chapterId] = Math.max(0, (STATE.k1FocusIdx[chapterId] || 0) - 1);
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-focus-next").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.k1FocusIdx[chapterId] = (STATE.k1FocusIdx[chapterId] || 0) + 1;
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-toggle-b1").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.b1Revealed[chapterId] = STATE.b1Revealed[chapterId] || {};
        const i = btn.dataset.idx;
        STATE.b1Revealed[chapterId][i] = !STATE.b1Revealed[chapterId][i];
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.k1Picks[chapterId] = STATE.k1Picks[chapterId] || {};
        STATE.k1Picks[chapterId][btn.dataset.qno] = btn.dataset.ltr;
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-k1-reveal").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.k1Revealed[chapterId] = !STATE.k1Revealed[chapterId];
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-k1-reset").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.k1Picks[chapterId] = {};
        STATE.k1Revealed[chapterId] = false;
        renderInto(hostEl, chapterId);
      });
    });

    hostEl.querySelectorAll(".smkm-toggle-k2").forEach((btn) => {
      btn.addEventListener("click", () => {
        STATE.k2Revealed[chapterId] = STATE.k2Revealed[chapterId] || {};
        const k = btn.dataset.k2key;
        STATE.k2Revealed[chapterId][k] = !STATE.k2Revealed[chapterId][k];
        renderInto(hostEl, chapterId);
      });
    });

    return true;
  }

  global.MODUL_SMKM_UI = { renderInto, hasChapter, ensureLoaded };
})(window);
