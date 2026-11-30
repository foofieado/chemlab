/* ==========================================================================
   Mutiara ChemLab (SMK Mutiara, Labuan) — Modul Pro SPM 100%:
   1. Jadual Berkala Unsur Rasmi & JAR (Lampiran SPM)
   2. Bank 24 Perangkap Skema Pemeriksa SPM (Jangan Tulis -> Tulis)
   3. Kad Laporan Prestasi & Diagnostik 13 Bab (Boleh Cetak)
   ========================================================================== */

(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSpmGrade(pct) {
    if (pct >= 90) return { g: "A+", label: "Cemerlang Tertinggi", pill: "pill-lime" };
    if (pct >= 80) return { g: "A", label: "Cemerlang Tinggi", pill: "pill-lime" };
    if (pct >= 70) return { g: "A-", label: "Cemerlang", pill: "pill-lime" };
    if (pct >= 65) return { g: "B+", label: "Kepujian Tertinggi", pill: "pill-amber" };
    if (pct >= 60) return { g: "B", label: "Kepujian Tinggi", pill: "pill-amber" };
    if (pct >= 55) return { g: "C+", label: "Kepujian Atas", pill: "pill-amber" };
    if (pct >= 50) return { g: "C", label: "Kepujian", pill: "pill-amber" };
    if (pct >= 45) return { g: "D", label: "Lulus Atas", pill: "pill-pink" };
    if (pct >= 40) return { g: "E", label: "Lulus", pill: "pill-pink" };
    return { g: "G", label: "Perlu Pemulihan (Klinik Asas)", pill: "pill-pink" };
  }

  /* ==================== 1. JADUAL BERKALA & JAR RASMI SPM ==================== */
  // [Z, Sym, Name, JAR, Group, Period, Config, Type]
  const SPM_ELEMENTS = [
    [1, "H", "Hidrogen", "1", 1, 1, "1", "nm"],
    [2, "He", "Helium", "4", 18, 1, "2", "ng"],
    [3, "Li", "Litium", "7", 1, 2, "2.1", "am"],
    [4, "Be", "Berilium", "9", 2, 2, "2.2", "ae"],
    [5, "B", "Boron", "11", 13, 2, "2.3", "mt"],
    [6, "C", "Karbon", "12", 14, 2, "2.4", "nm"],
    [7, "N", "Nitrogen", "14", 15, 2, "2.5", "nm"],
    [8, "O", "Oksigen", "16", 16, 2, "2.6", "nm"],
    [9, "F", "Fluorin", "19", 17, 2, "2.7", "hl"],
    [10, "Ne", "Neon", "20", 18, 2, "2.8", "ng"],
    [11, "Na", "Natrium", "23", 1, 3, "2.8.1", "am"],
    [12, "Mg", "Magnesium", "24", 2, 3, "2.8.2", "ae"],
    [13, "Al", "Aluminium", "27", 13, 3, "2.8.3", "pm"],
    [14, "Si", "Silikon", "28", 14, 3, "2.8.4", "mt"],
    [15, "P", "Fosforus", "31", 15, 3, "2.8.5", "nm"],
    [16, "S", "Sulfur", "32", 16, 3, "2.8.6", "nm"],
    [17, "Cl", "Klorin", "35.5", 17, 3, "2.8.7", "hl"],
    [18, "Ar", "Argon", "40", 18, 3, "2.8.8", "ng"],
    [19, "K", "Kalium", "39", 1, 4, "2.8.8.1", "am"],
    [20, "Ca", "Kalsium", "40", 2, 4, "2.8.8.2", "ae"],
    [21, "Sc", "Skandium", "45", 3, 4, "Peralihan", "tm"],
    [22, "Ti", "Titanium", "48", 4, 4, "Peralihan", "tm"],
    [23, "V", "Vanadium", "51", 5, 4, "Peralihan", "tm"],
    [24, "Cr", "Kromium", "52", 6, 4, "Peralihan", "tm"],
    [25, "Mn", "Mangan", "55", 7, 4, "Peralihan", "tm"],
    [26, "Fe", "Ferum", "56", 8, 4, "Peralihan", "tm"],
    [27, "Co", "Kobalt", "59", 9, 4, "Peralihan", "tm"],
    [28, "Ni", "Nikel", "59", 10, 4, "Peralihan", "tm"],
    [29, "Cu", "Kuprum", "64", 11, 4, "Peralihan", "tm"],
    [30, "Zn", "Zink", "65", 12, 4, "Peralihan", "tm"],
    [31, "Ga", "Galium", "70", 13, 4, "Logam", "pm"],
    [32, "Ge", "Germanium", "73", 14, 4, "Separa logam", "mt"],
    [33, "As", "Arsenik", "75", 15, 4, "Separa logam", "mt"],
    [34, "Se", "Selenium", "79", 16, 4, "Bukan logam", "nm"],
    [35, "Br", "Bromin", "80", 17, 4, "Halogen", "hl"],
    [36, "Kr", "Kripton", "84", 18, 4, "Gas adi", "ng"]
  ];

  const EXTRA_SPM_JAR = [
    [47, "Ag", "Argentum", "108", 11, 5, "Logam Peralihan"],
    [50, "Sn", "Stanum (Timah)", "119", 14, 5, "Logam"],
    [53, "I", "Iodin", "127", 17, 5, "Halogen (Kumpulan 17)"],
    [56, "Ba", "Barium", "137", 2, 6, "Logam Alkali Bumi"],
    [78, "Pt", "Platinum", "195", 10, 6, "Elektrod Lengai"],
    [79, "Au", "Aurum (Emas)", "197", 11, 6, "Logam Peralihan"],
    [80, "Hg", "Merkuri", "201", 12, 6, "Logam Cecair"],
    [82, "Pb", "Plumbum", "207", 14, 6, "Logam"]
  ];

  function renderPeriodicRef(bodyEl) {
    const gridCells = [];
    for (let p = 1; p <= 4; p++) {
      for (let g = 1; g <= 18; g++) {
        const el = SPM_ELEMENTS.find((e) => e[5] === p && e[4] === g);
        if (el) {
          gridCells.push(
            `<button type="button" class="spm-pt-cell pt-t-${el[7]}" data-z="${el[0]}" title="${el[2]} (JAR=${el[3]})">
              <span class="pt-z">${el[0]}</span>
              <strong>${el[1]}</strong>
              <span class="pt-ar">${el[3]}</span>
            </button>`
          );
        } else {
          gridCells.push(`<div class="spm-pt-empty"></div>`);
        }
      }
    }

    bodyEl.innerHTML = `
      <div class="tip-box"><strong>Panduan Rasmi 4541:</strong> Nombor di atas = <strong>Nombor Proton (Z)</strong>; Nombor di bawah = <strong>Jisim Atom Relatif (JAR)</strong>. Klik mana-mana unsur untuk melihat susunan elektron, kumpulan dan kala!</div>
      <div id="spmPtInspector" class="def-box" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;">
        <div><strong>Natrium (Na)</strong> &bull; Z = <strong>11</strong> &bull; JAR = <strong>23</strong></div>
        <div class="btn-row"><span class="sp-chip">Susunan e⁻: 2.8.1</span><span class="sp-chip soft">Kumpulan 1, Kala 3</span></div>
      </div>
      <div class="spm-pt-wrap">
        <div class="spm-pt-grid">${gridCells.join("")}</div>
      </div>
      <div class="info-tile">
        <strong class="label">Unsur Berat Kerap Diuji dalam Pengiraan SPM (Kala 5 &amp; 6)</strong>
        <div class="btn-row" style="margin-top:0.35rem;">
          ${EXTRA_SPM_JAR.map((e) => `<button type="button" class="btn btn-light btn-sm spm-extra-el" data-ez="${e[0]}"><strong>${e[1]}</strong> (${e[2]}) = ${e[3]}</button>`).join("")}
        </div>
      </div>
      <div class="note-table-wrap">
        <table class="note-table">
          <thead><tr><th colspan="6">Jadual Pantas JAR Paling Kerap Digunakan (Hafal Untuk Laju Mengira)</th></tr></thead>
          <tbody>
            <tr><td><strong>H</strong> = 1</td><td><strong>C</strong> = 12</td><td><strong>N</strong> = 14</td><td><strong>O</strong> = 16</td><td><strong>Na</strong> = 23</td><td><strong>Mg</strong> = 24</td></tr>
            <tr><td><strong>Al</strong> = 27</td><td><strong>S</strong> = 32</td><td><strong>Cl</strong> = 35.5</td><td><strong>K</strong> = 39</td><td><strong>Ca</strong> = 40</td><td><strong>Fe</strong> = 56</td></tr>
            <tr><td><strong>Cu</strong> = 64</td><td><strong>Zn</strong> = 65</td><td><strong>Br</strong> = 80</td><td><strong>Ag</strong> = 108</td><td><strong>I</strong> = 127</td><td><strong>Pb</strong> = 207</td></tr>
          </tbody>
        </table>
      </div>
    `;

    const insp = bodyEl.querySelector("#spmPtInspector");
    const showInfo = (z, sym, name, ar, g, p, cfg) => {
      insp.innerHTML = `
        <div><strong>${escapeHtml(name)} (${escapeHtml(sym)})</strong> &bull; Nombor Proton = <strong>${z}</strong> &bull; JAR = <strong>${ar}</strong></div>
        <div class="btn-row"><span class="sp-chip">Susunan: ${escapeHtml(cfg)}</span><span class="sp-chip soft">Kumpulan ${g}, Kala ${p}</span></div>
      `;
    };

    bodyEl.querySelectorAll(".spm-pt-cell").forEach((b) => {
      b.addEventListener("click", () => {
        const el = SPM_ELEMENTS.find((x) => x[0] === +b.dataset.z);
        if (el) showInfo(el[0], el[1], el[2], el[3], el[4], el[5], el[6]);
      });
    });
    bodyEl.querySelectorAll(".spm-extra-el").forEach((b) => {
      b.addEventListener("click", () => {
        const el = EXTRA_SPM_JAR.find((x) => x[0] === +b.dataset.ez);
        if (el) showInfo(el[0], el[1], el[2], el[3], el[4], el[5], el[6]);
      });
    });
  }

  /* ==================== 2. BANK 24 PERANGKAP SKEMA PEMERIKSA SPM ==================== */
  const EXAMINER_TRAPS = [
    { cat: "Asas & Ikatan", topic: "Konduksi Sebatian Ion", wrong: "Leburan PbBr₂ mengkonduksi elektrik kerana ada elektron bebas bergerak.", right: "Leburan PbBr₂ mengkonduksi elektrik kerana mengandungi ION-ION YANG BEBAS BERGERAK." },
    { cat: "Asas & Ikatan", topic: "Takat Lebur Sebatian Kovalen", wrong: "Naftalena ada takat lebur rendah kerana ikatan kovalennya lemah.", right: "DAYA TARIKAN ANTARA MOLEKUL (daya van der Waals) yang lemah — bukan ikatan kovalen dalam molekul!" },
    { cat: "Asas & Ikatan", topic: "Maksud Isotop", wrong: "Unsur yang sama tetapi nombor jisim berbeza.", right: "Atom-atom bagi unsur yang sama dengan BILANGAN PROTON sama tetapi BILANGAN NEUTRON berbeza." },
    { cat: "Asas & Ikatan", topic: "Formula Empirik MgO", wrong: "Buka penutup mangkuk pijar sekali-sekala supaya Mg cepat terbakar.", right: "Buka penutup sekali-sekala untuk membenarkan OKSIGEN MASUK, dan tutup segera untuk mengelakkan WASAP PUTIH MgO TERLEPAS." },
    { cat: "Asas & Ikatan", topic: "Kereaktifan Kumpulan 1", wrong: "Kalium lebih reaktif daripada natrium kerana atom lebih besar.", right: "Saiz atom bertambah → daya tarikan nukleus terhadap elektron valens semakin lemah → LEBIH MUDAH MENDERMA satu elektron valens." },
    { cat: "Asas & Ikatan", topic: "Kereaktifan Kumpulan 17", wrong: "Klorin lebih reaktif daripada bromin kerana lebih senang derma elektron.", right: "Saiz atom lebih kecil → daya tarikan nukleus terhadap elektron valens lebih kuat → LEBIH MUDAH MENERIMA satu elektron." },
    { cat: "Asid, Garam & QA", topic: "Sifat Asid dalam Pelarut Organik", wrong: "HCl dalam propanon tidak berasid kerana tiada air.", right: "HCl wujud sebagai MOLEKUL NEUTRAL dalam propanon dan TIDAK MENGION menghasilkan ion hidrogen, H⁺." },
    { cat: "Asid, Garam & QA", topic: "Perbezaan Asid Kuat vs Lemah", wrong: "Asid kuat mempunyai pH rendah dan lebih pekat.", right: "Asid kuat MENGION LENGKAP dalam air menghasilkan KEPEKATAN ION H⁺ YANG LEBIH TINGGI (bukan kerana pekat!)." },
    { cat: "Asid, Garam & QA", topic: "Pemerhatian Mendakan & Warna", wrong: "Larutan menjadi tidak berwarna / terbentuk mendakan.", right: "Nyatakan WARNA ASAL → WARNA AKHIR (cth: biru kepada tidak berwarna) dan WARNA MENDAKAN (cth: mendakan putih terbentuk)." },
    { cat: "Asid, Garam & QA", topic: "Ujian Gas O₂ vs H₂", wrong: "Uji dengan kayu uji → menyala / bunyi pop.", right: "O₂: kayu uji BERBARA menyala semula. H₂: kayu uji BERNYALA menghasilkan bunyi 'pop'." },
    { cat: "Asid, Garam & QA", topic: "Persamaan Ion Pemendakan", wrong: "Menulis garam terlarutkan sebagai ion tidak seimbang atau tidak membatalkan ion pemerhati.", right: "Contoh PbI₂: Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p). Pastikan cas kiri = cas kanan (0 = 0)." },
    { cat: "Kadar & Bahan", topic: "Teori Perlanggaran (Saiz)", wrong: "Serbuk CaCO₃ kecil jadi lebih cepat bertindak balas.", right: "Saiz lebih kecil → JUMLAH LUAS PERMUKAAN TERDEDAH bertambah → frekuensi perlanggaran bertambah → FREKUENSI PERLANGGARAN BERKESAN bertambah → kadar tindak balas lebih tinggi." },
    { cat: "Kadar & Bahan", topic: "Fungsi Mangkin", wrong: "Mangkin mempercepatkan tindak balas dan menambah hasil gas.", right: "Mangkin menyediakan LINTASAN TINDAK BALAS ALTERNATIF DENGAN TENAGA PENGAKTIFAN LEBIH RENDAH. Jumlah hasil tindak balas TIDAK BERUBAH!" },
    { cat: "Kadar & Bahan", topic: "Definisi Kadar Tindak Balas", wrong: "Perubahan kuantiti bahan atau hasil tindak balas.", right: "Perubahan kuantiti bahan atau hasil tindak balas PER UNIT MASA (wajib ada 'per unit masa'!)." },
    { cat: "Kadar & Bahan", topic: "Kekerasan Aloi (Gangsa/Keluli)", wrong: "Aloi ada atom asing yang buat ia lebih kuat dan rapat.", right: "Kehadiran atom asing BERLAINAN SAIZ mengganggu susunan teratur atom logam tulen dan MENGHALANG LAPISAN ATOM DARIPADA MENGGELONGSOR apabila daya dikenakan." },
    { cat: "Redoks & Termokimia", topic: "Penentuan Anod & Katod Sel Kimia", wrong: "Anod sentiasa elektrod positif.", right: "SEL KIMIA: Anod = terminal NEGATIF (nilai E° lebih negatif, pengoksidaan). ELEKTROLISIS: Anod = terminal POSITIF. Ingat: ANOD SENTIASA PENGOKSIDAAN!" },
    { cat: "Redoks & Termokimia", topic: "Faktor Kepekatan (Elektrolisis)", wrong: "Ion Cl⁻ dipilih dinyahcas kerana lebih rendah dalam siri E°.", right: "Dalam HCl / NaCl PEKAT, ion Cl⁻ dipilih dinyahcas di anod kerana KEPEKATAN ION Cl⁻ LEBIH TINGGI daripada ion OH⁻." },
    { cat: "Redoks & Termokimia", topic: "Pengaratan Besi (K₃Fe(CN)₆)", wrong: "Tompok biru tua menunjukkan kehadiran ion Fe³⁺.", right: "Larutan kalium heksasianoferat(III) mengesan kehadiran ION FERUM(II), Fe²⁺ (tompok biru tua = pengaratan berlaku)." },
    { cat: "Redoks & Termokimia", topic: "Tanda ΔH & Unit Termokimia", wrong: "Haba peneutralan = 57.3 kJ (lupa tanda − dan mol⁻¹).", right: "Tulis tanda (− eksotermik / + endotermik) dan unit tepat: ΔH = −57.3 kJ mol⁻¹." },
    { cat: "Redoks & Termokimia", topic: "Jisim Larutan dalam Q = mcθ", wrong: "Gunakan jisim pepejal Zn (cth 5 g) sebagai m dalam Q = mcθ.", right: "m ialah JISIM LARUTAN AKUEUS (1 cm³ = 1 g). Contoh: 50 cm³ CuSO₄ → m = 50 g!" },
    { cat: "Organik & Kertas 3", topic: "Ujian Bezakan Alkana vs Alkena", wrong: "Alkena bertindak balas dengan air bromin menjadi jernih.", right: "Alkena MENYAHWARNAKAN warna PERANG air bromin kepada TIDAK BERWARNA (jangan tulis 'jernih'!)." },
    { cat: "Organik & Kertas 3", topic: "Penamaan Ester", wrong: "Etanol + Asid propanoik → Propil etanoat.", right: "Nama alkohol jadi bahagian depan (-il), asid karboksilik jadi belakang (-oat) → ETIL PROPANOAT." },
    { cat: "Organik & Kertas 3", topic: "Tempat Perpuluhan Kertas 3", wrong: "Buret tulis 24.5 cm³; termometer tulis 31 °C.", right: "Buret WAJIB 2 tempat perpuluhan (24.50 cm³); Termometer & Jam randik WAJIB 1 tempat perpuluhan (31.0 °C, 25.0 s) secara seragam!" },
    { cat: "Organik & Kertas 3", topic: "Definisi Secara Operasi (DSO)", wrong: "Kadar tindak balas ialah kelajuan gas terhasil.", right: "Nyatakan APA YANG DILAKUKAN + APA YANG DIPERHATIKAN/DIUKUR. Contoh: Masa yang diambil untuk tanda 'X' tidak kelihatan apabila asid ditambah kepada larutan natrium tiosulfat." }
  ];

  let trapCatFilter = "SEMUA";

  function renderExaminerTrapsRef(bodyEl) {
    const cats = ["SEMUA", ...new Set(EXAMINER_TRAPS.map((t) => t.cat))];
    const list = trapCatFilter === "SEMUA" ? EXAMINER_TRAPS : EXAMINER_TRAPS.filter((t) => t.cat === trapCatFilter);

    bodyEl.innerHTML = `
      <div class="tip-box"><strong>Rahsia Skor A+ SPM:</strong> Ramai calon kehilangan 10–15 markah bukan kerana tidak tahu jawapan, tetapi kerana <strong>terlepas kata kunci rasmi skema pemeriksa</strong>. Semak 24 perangkap utama ini sebelum masuk dewan!</div>
      <div class="btn-row">
        ${cats.map((c) => `<button type="button" data-trap-cat="${escapeHtml(c)}" class="btn btn-sm ${c === trapCatFilter ? "btn-brand" : "btn-light"} trap-cat-btn">${escapeHtml(c)}</button>`).join("")}
      </div>
      <div class="note-table-wrap">
        <table class="note-table">
          <thead>
            <tr>
              <th style="width:20%;">Topik</th>
              <th style="width:38%;">❌ Jangan Tulis (0 Markah / Ditolak)</th>
              <th style="width:42%;">✅ Tulis Kata Kunci Skema Penuh</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map(
                (t) => `
              <tr>
                <td><strong>${escapeHtml(t.topic)}</strong><br/><small class="muted-text">${escapeHtml(t.cat)}</small></td>
                <td class="trap-bad">${escapeHtml(t.wrong)}</td>
                <td class="trap-good">${escapeHtml(t.right)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    bodyEl.querySelectorAll(".trap-cat-btn").forEach((b) => {
      b.addEventListener("click", () => {
        trapCatFilter = b.dataset.trapCat;
        renderExaminerTrapsRef(bodyEl);
      });
    });
  }

  /* ==================== 3. KAD LAPORAN PRESTASI & DIAGNOSTIK 13 BAB ==================== */
  function computeDiagnostics(state, chapters, spmBank) {
    const rows = chapters.map((ch) => {
      const chNotes = state.notes.filter((n) => n.chapterId === ch.id);
      const readNotes = chNotes.filter((n) => state.notesRead[n.id]).length;
      const chAmali = state.amali.filter((a) => a.chapterId === ch.id);
      const doneAmali = chAmali.filter((a) => state.amaliCompleted[a.id]).length;
      const chQuests = state.questions.filter((q) => q.chapterId === ch.id);
      const ansQuests = chQuests.filter((q) => state.quizAnswers[q.id] !== undefined).length;
      const corQuests = chQuests.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;

      const notePct = chNotes.length ? (readNotes / chNotes.length) * 100 : 100;
      const amaliPct = chAmali.length ? (doneAmali / chAmali.length) * 100 : 100;
      const quizPct = chQuests.length ? (corQuests / chQuests.length) * 100 : 100;
      // Weighted: 50% quiz mastery, 25% notes read, 25% amali completed
      const mastery = Math.round(quizPct * 0.5 + notePct * 0.25 + amaliPct * 0.25);

      return {
        ch,
        readNotes, totalNotes: chNotes.length,
        doneAmali, totalAmali: chAmali.length,
        ansQuests, corQuests, totalQuests: chQuests.length,
        mastery
      };
    });

    const overallMastery = rows.length ? Math.round(rows.reduce((s, r) => s + r.mastery, 0) / rows.length) : 0;
    const totalNotes = state.notes.length;
    const readNotes = state.notes.filter((n) => state.notesRead[n.id]).length;
    const totalAmali = state.amali.length;
    const doneAmali = state.amali.filter((a) => state.amaliCompleted[a.id]).length;
    const totalQuiz = state.questions.length;
    const corQuiz = state.questions.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;

    const k1Total = spmBank.kertas1.length;
    const k1Cor = spmBank.kertas1.filter((q) => state.spmK1Answers[q.id] === q.answer).length;
    let k2Total = 0, k2Earned = 0;
    spmBank.kertas2.forEach((q) => q.parts.forEach((p) => { k2Total += p.marks; p.points.forEach((_, pi) => { if (state.spmK2Checks[`${p.id}-${pi}`]) k2Earned++; }); }));
    let k3Total = 0, k3Earned = 0;
    spmBank.kertas3.forEach((q) => q.parts.forEach((p) => { k3Total += p.marks; p.points.forEach((_, pi) => { if (state.spmK3Checks[`${p.id}-${pi}`]) k3Earned++; }); }));

    const clinicScore = window.KIMIA_CLINIC ? window.KIMIA_CLINIC.getScore(state.clinicQuizAnswers) : 0;
    const clinicTotal = window.KIMIA_CLINIC ? window.KIMIA_CLINIC.TOTAL_DRILLS : 15;

    const weakest = [...rows].sort((a, b) => a.mastery - b.mastery).slice(0, 3);

    return {
      rows, overallMastery, totalNotes, readNotes, totalAmali, doneAmali,
      totalQuiz, corQuiz, k1Total, k1Cor, k2Total, k2Earned, k3Total, k3Earned,
      clinicScore, clinicTotal, weakest
    };
  }

  function openPrintableDiagnostic(diag) {
    const grade = getSpmGrade(diag.overallMastery);
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8"><title>Kad Laporan Prestasi Kimia SPM</title>
      <style>
        body{font-family:'Segoe UI',Arial,sans-serif;max-width:820px;margin:20px auto;padding:0 18px;color:#0f172a;line-height:1.5;}
        h1{color:#1e3a8a;margin:0 0 4px;font-size:1.35rem;}
        .meta{display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f8fafc;border:1px solid #cbd5e1;padding:10px 14px;border-radius:8px;margin:12px 0;font-size:0.9rem;}
        .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0;}
        .kpi{border:1px solid #cbd5e1;border-radius:8px;padding:10px;text-align:center;}
        .kpi strong{display:block;font-size:1.2rem;color:#1d4ed8;}
        table{width:100%;border-collapse:collapse;font-size:0.86rem;margin-top:10px;}
        th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left;}
        th{background:#eff6ff;color:#1e3a8a;}
        .sig{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:26px;font-size:0.86rem;}
        .btn{background:#1d4ed8;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:700;cursor:pointer;float:right;}
        @media print{.btn{display:none;}}
      </style></head><body>
      <button class="btn" onclick="window.print()">🖨 Cetak / Simpan PDF</button>
      <h1>Kad Laporan Prestasi &amp; Diagnostik Kimia SPM (4541)</h1>
      <p style="margin:0;color:#475569;">Mutiara ChemLab &bull; Panitia Kimia SMK Mutiara, Labuan — Analisis Penguasaan 13 Bab &amp; Kesediaan Peperiksaan</p>
      <div class="meta">
        <div><strong>Nama Pelajar:</strong> _________________________________</div>
        <div><strong>Tingkatan / Kelas:</strong> _____________________</div>
        <div><strong>Tarikh Cetakan:</strong> ${new Date().toLocaleDateString("ms-MY")}</div>
        <div><strong>Gred Anggaran Semasa:</strong> <strong>${grade.g} (${diag.overallMastery}% — ${grade.label})</strong></div>
      </div>
      <div class="kpis">
        <div class="kpi"><small>Nota Dibaca</small><strong>${diag.readNotes} / ${diag.totalNotes}</strong></div>
        <div class="kpi"><small>Amali Wajib</small><strong>${diag.doneAmali} / ${diag.totalAmali}</strong></div>
        <div class="kpi"><small>Kuiz Topikal Betul</small><strong>${diag.corQuiz} / ${diag.totalQuiz}</strong></div>
        <div class="kpi"><small>Klinik Asas &amp; K1 SPM</small><strong>${diag.clinicScore}/${diag.clinicTotal} &bull; ${diag.k1Cor}/${diag.k1Total}</strong></div>
      </div>
      <p><strong>Keutamaan Ulang Kaji (3 Bab Paling Lemah):</strong> ${diag.weakest.map((r) => `T${r.ch.form} Bab ${r.ch.code} ${r.ch.title} (${r.mastery}%)`).join(" | ")}</p>
      <table>
        <thead><tr><th>Bab</th><th>Tajuk</th><th>Nota</th><th>Amali</th><th>Kuiz Betul</th><th>Penguasaan</th></tr></thead>
        <tbody>
          ${diag.rows.map((r) => `<tr><td><strong>T${r.ch.form} B${r.ch.code}</strong></td><td>${escapeHtml(r.ch.title)}</td><td>${r.readNotes}/${r.totalNotes}</td><td>${r.doneAmali}/${r.totalAmali}</td><td>${r.corQuests}/${r.totalQuests}</td><td><strong>${r.mastery}%</strong></td></tr>`).join("")}
        </tbody>
      </table>
      <div class="sig">
        <div>Disemak oleh Guru Kimia:<br/><br/><br/>____________________________<br/>Tarikh:</div>
        <div>Disahkan oleh Ibu Bapa / Penjaga:<br/><br/><br/>____________________________<br/>Tarikh:</div>
      </div>
      </body></html>`);
    w.document.close();
  }

  function renderDiagnosticView(container, state, chapters, spmBank, onJumpChapter, onOpenTraps, onOpenClinic) {
    const diag = computeDiagnostics(state, chapters, spmBank);
    const grade = getSpmGrade(diag.overallMastery);

    container.innerHTML = `
      <section class="chapter-hero" style="background:linear-gradient(135deg,#0f172a 0%,#312e81 55%,#1d4ed8 100%);">
        <div class="chapter-hero-main">
          <div class="badge-row">
            <span class="hero-pill pill-lime">DIAGNOSTIK 13 BAB KSSM</span>
            <span class="hero-pill ${grade.pill}">GRED ANGGARAN: ${grade.g} (${grade.label})</span>
          </div>
          <h1 class="chapter-title" style="margin-top:0.4rem;">📊 Kad Laporan Prestasi &amp; Diagnostik Pelajar</h1>
          <p class="chapter-desc">Pantau penguasaan setiap bab Tingkatan 4 &amp; Tingkatan 5 secara masa nyata, kenal pasti bab paling lemah untuk diulang kaji dahulu, dan cetak laporan untuk semakan guru atau ibu bapa.</p>
        </div>
        <div class="btn-row">
          <button id="diagPrintBtn" class="btn btn-lime" type="button">🖨 Cetak Kad Laporan</button>
          <button id="diagTrapsBtn" class="btn btn-light btn-sm" type="button">⚠️ Semak 24 Perangkap Skema</button>
        </div>
      </section>

      <div class="grid-4">
        <div class="card" style="text-align:center;padding:1rem;">
          <small class="muted-text">PENGUASAAN KESELURUHAN</small>
          <strong style="display:block;font-size:1.7rem;color:var(--brand-600);margin:0.2rem 0;">${diag.overallMastery}%</strong>
          <span class="hero-pill ${grade.pill}">Gred ${grade.g}</span>
        </div>
        <div class="card" style="text-align:center;padding:1rem;">
          <small class="muted-text">NOTA &amp; AMALI WAJIB</small>
          <strong style="display:block;font-size:1.35rem;margin:0.25rem 0;">${diag.readNotes}/${diag.totalNotes} Nota</strong>
          <span class="sp-chip soft">${diag.doneAmali}/${diag.totalAmali} Amali Selesai</span>
        </div>
        <div class="card" style="text-align:center;padding:1rem;">
          <small class="muted-text">KUIZ TOPIKAL &amp; KLINIK ASAS</small>
          <strong style="display:block;font-size:1.35rem;margin:0.25rem 0;">${diag.corQuiz}/${diag.totalQuiz} Betul</strong>
          <span class="sp-chip soft">Klinik Asas: ${diag.clinicScore}/${diag.clinicTotal}</span>
        </div>
        <div class="card" style="text-align:center;padding:1rem;">
          <small class="muted-text">BANK SPM (K1 / K2 / K3)</small>
          <strong style="display:block;font-size:1.25rem;margin:0.25rem 0;">K1: ${diag.k1Cor}/${diag.k1Total}</strong>
          <span class="sp-chip soft">K2: ${diag.k2Earned}/${diag.k2Total}m &bull; K3: ${diag.k3Earned}/${diag.k3Total}m</span>
        </div>
      </div>

      <div class="card stack-sm">
        <div class="card-header" style="margin-bottom:0;">
          <div>
            <span class="hero-pill pill-pink">KEUTAMAAN ULANG KAJI SEGERA</span>
            <h3 style="margin-top:0.35rem;">3 Bab Paling Lemah Anda Sekarang</h3>
          </div>
          ${diag.overallMastery < 45 ? `<button id="diagClinicJump" class="btn btn-brand btn-sm" type="button">🆘 Masuk Klinik Asas Dahulu &rarr;</button>` : ""}
        </div>
        <div class="grid-3">
          ${diag.weakest
            .map(
              (r) => `
            <div class="info-tile" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.55rem;">
              <div>
                <div class="btn-row" style="margin-bottom:0.3rem;">
                  <span class="sp-chip">T${r.ch.form} Bab ${r.ch.code}</span>
                  <span class="hero-pill pill-pink">${r.mastery}%</span>
                </div>
                <strong>${escapeHtml(r.ch.title)}</strong>
                <p class="muted-text" style="font-size:0.8rem;margin-top:0.2rem;">Nota: ${r.readNotes}/${r.totalNotes} &bull; Kuiz: ${r.corQuests}/${r.totalQuests} &bull; Amali: ${r.doneAmali}/${r.totalAmali}</p>
              </div>
              <button type="button" data-diag-ch="${r.ch.id}" class="btn btn-lime btn-sm diag-jump-btn">Ulang Kaji Bab Ini &rarr;</button>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card stack-sm">
        <h3>Analisis Lengkap Kesemua 13 Bab (Tingkatan 4 &amp; Tingkatan 5)</h3>
        <div class="note-table-wrap">
          <table class="note-table">
            <thead>
              <tr>
                <th>Bab</th>
                <th>Tajuk</th>
                <th>Nota Dibaca</th>
                <th>Amali Wajib</th>
                <th>Kuiz Betul</th>
                <th>Tahap Penguasaan</th>
                <th>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              ${diag.rows
                .map((r) => {
                  const pill = r.mastery >= 70 ? "pill-lime" : r.mastery >= 40 ? "pill-amber" : "pill-pink";
                  return `
                  <tr>
                    <td><strong>T${r.ch.form} B${r.ch.code}</strong></td>
                    <td>${escapeHtml(r.ch.title)}</td>
                    <td>${r.readNotes} / ${r.totalNotes}</td>
                    <td>${r.doneAmali} / ${r.totalAmali}</td>
                    <td>${r.corQuests} / ${r.totalQuests}</td>
                    <td>
                      <div style="display:flex;align-items:center;gap:0.5rem;min-width:130px;">
                        <div class="progress-track" style="flex:1;height:8px;"><div class="progress-fill" style="width:${Math.max(4, r.mastery)}%;"></div></div>
                        <span class="hero-pill ${pill}" style="padding:0.15rem 0.5rem;">${r.mastery}%</span>
                      </div>
                    </td>
                    <td><button type="button" data-diag-ch="${r.ch.id}" class="btn btn-light btn-sm diag-jump-btn">Buka &rarr;</button></td>
                  </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelector("#diagPrintBtn").addEventListener("click", () => openPrintableDiagnostic(diag));
    container.querySelector("#diagTrapsBtn").addEventListener("click", () => onOpenTraps());
    const clBtn = container.querySelector("#diagClinicJump");
    if (clBtn) clBtn.addEventListener("click", () => onOpenClinic());
    container.querySelectorAll(".diag-jump-btn").forEach((b) => {
      b.addEventListener("click", () => onJumpChapter(b.dataset.diagCh));
    });
  }

  window.KIMIA_PRO = {
    getSpmGrade,
    computeDiagnostics,
    renderPeriodicRef,
    renderExaminerTrapsRef,
    renderDiagnosticView
  };
})();
