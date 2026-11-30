/* ==========================================================================
   Mutiara ChemLab — Klinik Asas & Misi Lulus Kimia SPM (Pelajar Pemulihan)
   Direka khas untuk pelajar yang belum menguasai asas (TP1–TP2 → Lulus/Kredit)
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

  const FLASHCARDS = [
    { id: "fc1", front: "Susunan elektron atom Natrium (Nombor proton = 11)?", back: "2.8.1 (3 petala = Kala 3; 1 e⁻ valens = Kumpulan 1)" },
    { id: "fc2", front: "Susunan elektron atom Klorin (Nombor proton = 17)?", back: "2.8.7 (3 petala = Kala 3; 7 + 10 = Kumpulan 17)" },
    { id: "fc3", front: "Apakah cas bagi ion Natrium, Magnesium & Aluminium?", back: "Na⁺ (+1), Mg²⁺ (+2), Al³⁺ (+3) — Logam sentiasa MENDERMA elektron (+)" },
    { id: "fc4", front: "Apakah formula & cas bagi ion Sulfat, Nitrat & Karbonat?", back: "Sulfat: SO₄²⁻  |  Nitrat: NO₃⁻  |  Karbonat: CO₃²⁻" },
    { id: "fc5", front: "Apakah formula & cas bagi ion Hidroksida & Ammonium?", back: "Hidroksida: OH⁻ (−1)  |  Ammonium: NH₄⁺ (+1)" },
    { id: "fc6", front: "Apakah formula kimia bagi Magnesium Klorida (Mg²⁺ + Cl⁻)?", back: "MgCl₂ (Silang nombor 2 dan 1 tanpa tanda cas)" },
    { id: "fc7", front: "Apakah formula kimia bagi Aluminium Oksida (Al³⁺ + O²⁻)?", back: "Al₂O₃ (Silang 3 dan 2 → Al₂O₃)" },
    { id: "fc8", front: "Apakah maksud Isotop (Kata kunci markah penuh)?", back: "Atom-atom bagi unsur SAMA yang mempunyai bilangan PROTON sama tetapi bilangan NEUTRON berbeza." },
    { id: "fc9", front: "Apakah 3 rumus Mol paling asas wajib hafal?", back: "1) n = Jisim ÷ Jisim molar\n2) n = MV ÷ 1000\n3) n = Isi padu gas ÷ 24 dm³ (bilik)" },
    { id: "fc10", front: "Mengapa leburan PbBr₂ (sebatian ion) mengkonduksi elektrik?", back: "Kerana mengandungi ION-ION YANG BEBAS BERGERAK (JANGAN tulis elektron bebas!)." },
    { id: "fc11", front: "Apakah formula hafalan keterlarutan garam (NO ANaK)?", back: "Semua garam Nitrat (NO₃⁻), Ammonium (NH₄⁺), Natrium (Na⁺) & Kalium (K⁺) LARUT dalam air!" },
    { id: "fc12", front: "Apakah warna baki ZnO, PbO dan CuO semasa panas & sejuk?", back: "ZnO: Kuning panas / Putih sejuk\nPbO: Perang panas / Kuning sejuk\nCuO: Hitam" },
    { id: "fc13", front: "Bagaimana menguji gas H₂, O₂ dan CO₂?", back: "H₂: Kayu uji bernyala → bunyi 'POP'\nO₂: Kayu uji berbara → menyala semula\nCO₂: Air kapur → keruh" },
    { id: "fc14", front: "Mengapa aloi (gangsa) lebih keras daripada logam tulen (kuprum)?", back: "Atom asing berlainan saiz mengganggu susunan teratur dan menghalang lapisan atom menggelongsor." },
    { id: "fc15", front: "Bezakan Eksotermik vs Endotermik (1 ayat mudah)?", back: "Eksotermik: BEBASKAN haba, suhu NAIK, ΔH negatif (−).\nEndotermik: SERAP haba, suhu TURUN, ΔH positif (+)." }
  ];

  const BALANCING_EXERCISES = [
    { id: "b1", title: "1. Logam + Asid", parts: ["Mg", "HCl", "MgCl₂", "H₂"], ans: [1, 2, 1, 1], atoms: (c) => [
      { sym: "Mg", l: c[0], r: c[2] }, { sym: "H", l: c[1], r: 2 * c[3] }, { sym: "Cl", l: c[1], r: 2 * c[2] }
    ] },
    { id: "b2", title: "2. Pembakaran Magnesium", parts: ["Mg", "O₂", "MgO"], ans: [2, 1, 2], atoms: (c) => [
      { sym: "Mg", l: c[0], r: c[2] }, { sym: "O", l: 2 * c[1], r: c[2] }
    ] },
    { id: "b3", title: "3. Natrium + Air (Kumpulan 1)", parts: ["Na", "H₂O", "NaOH", "H₂"], ans: [2, 2, 2, 1], atoms: (c) => [
      { sym: "Na", l: c[0], r: c[2] }, { sym: "H", l: 2 * c[1], r: c[2] + 2 * c[3] }, { sym: "O", l: c[1], r: c[2] }
    ] },
    { id: "b4", title: "4. Peneutralan Asid Sulfurik + NaOH", parts: ["H₂SO₄", "NaOH", "Na₂SO₄", "H₂O"], ans: [1, 2, 1, 2], atoms: (c) => [
      { sym: "H", l: 2 * c[0] + c[1], r: 2 * c[3] }, { sym: "S", l: c[0], r: c[2] }, { sym: "Na", l: c[1], r: 2 * c[2] }, { sym: "O", l: 4 * c[0] + c[1], r: 4 * c[2] + c[3] }
    ] },
    { id: "b5", title: "5. Asid + Karbonat Logam", parts: ["CaCO₃", "HCl", "CaCl₂", "H₂O", "CO₂"], ans: [1, 2, 1, 1, 1], atoms: (c) => [
      { sym: "Ca", l: c[0], r: c[2] }, { sym: "C", l: c[0], r: c[4] }, { sym: "H", l: c[1], r: 2 * c[3] }, { sym: "Cl", l: c[1], r: 2 * c[2] }, { sym: "O", l: 3 * c[0], r: c[3] + 2 * c[4] }
    ] },
    { id: "b6", title: "6. Pemendakan Plumbum(II) Iodida", parts: ["Pb(NO₃)₂", "KI", "PbI₂", "KNO₃"], ans: [1, 2, 1, 2], atoms: (c) => [
      { sym: "Pb", l: c[0], r: c[2] }, { sym: "K", l: c[1], r: c[3] }, { sym: "I", l: c[1], r: 2 * c[2] }, { sym: "NO₃", l: 2 * c[0], r: c[3] }
    ] }
  ];

  const BASIC_DRILLS = [
    { id: "bd1", topic: "Asas Atom", q: "Suatu atom neutral mempunyai 12 proton. Berapakah bilangan elektronnya?", hint: "Dalam atom neutral, bilangan elektron SENTIASA SAMA dengan bilangan proton.", options: ["6", "10", "12", "24"], ans: 2, exp: "Tahniah! Atom neutral mempunyai bilangan elektron = bilangan proton = 12." },
    { id: "bd2", topic: "Susunan Elektron", q: "Nombor proton bagi magnesium ialah 12. Apakah susunan elektron bagi atom magnesium?", hint: "Petala 1 muat 2 elektron, Petala 2 muat 8 elektron, baki masuk Petala 3 (2 + 8 + ? = 12).", options: ["2.8.2", "2.8.1", "2.6.4", "2.2.8"], ans: 0, exp: "Tepat! 2 + 8 + 2 = 12 → Susunan elektron Mg ialah 2.8.2." },
    { id: "bd3", topic: "Kumpulan & Kala", q: "Atom X mempunyai susunan elektron 2.8.1. Di Kumpulan dan Kala manakah unsur X berada?", hint: "Kala = bilangan nombor/petala (ada 3 petala). Kumpulan = nombor terakhir (1).", options: ["Kumpulan 3, Kala 1", "Kumpulan 1, Kala 3", "Kumpulan 11, Kala 3", "Kumpulan 1, Kala 2"], ans: 1, exp: "Bagus! Ada 3 petala (Kala 3) dan 1 elektron valens (Kumpulan 1)." },
    { id: "bd4", topic: "Isotop", q: "Atom P (6p, 6n) dan Atom Q (6p, 8n) ialah isotop kerana mempunyai...", hint: "Lihat nombor 'p' (sama) dan nombor 'n' (berbeza).", options: ["Bilangan neutron sama, proton berbeza", "Bilangan proton sama, neutron berbeza", "Bilangan elektron berbeza", "Jisim sama"], ans: 1, exp: "Betul! Isotop = proton sama (6), neutron berbeza (6 vs 8)." },
    { id: "bd5", topic: "Kaedah Silang Formula", q: "Apakah formula kimia sebatian yang terbentuk daripada ion Ca²⁺ dan ion Cl⁻?", hint: "Silangkan nombor cas sahaja (2 pergi ke Cl, 1 pergi ke Ca).", options: ["CaCl", "Ca₂Cl", "CaCl₂", "Ca₂Cl₂"], ans: 2, exp: "Syabas! Silang 2 dan 1 menghasilkan CaCl₂ (kalsium klorida)." },
    { id: "bd6", topic: "Hitung JMR", q: "Hitungkan Jisim Molekul Relatif (JMR) bagi air, H₂O. [JAR: H = 1, O = 16]", hint: "Ada 2 atom H dan 1 atom O → (2 × 1) + 16.", options: ["17", "18", "20", "34"], ans: 1, exp: "Tepat sekali! JMR H₂O = 2(1) + 16 = 18." },
    { id: "bd7", topic: "Mol 1 Langkah", q: "Hitungkan bilangan mol bagi 36 g air, H₂O. [JMR H₂O = 18]", hint: "Guna rumus paling asas: Bilangan mol = Jisim ÷ Jisim molar (nilai berangka = JMR).", options: ["0.5 mol", "1.0 mol", "2.0 mol", "18.0 mol"], ans: 2, exp: "Cemerlang! n = 36 ÷ 18 = 2.0 mol." },
    { id: "bd8", topic: "Ikatan Kimia", q: "Natrium (logam) bertindak balas dengan klorin (bukan logam) membentuk NaCl. Apakah jenis ikatan kimia dalam NaCl?", hint: "Logam + Bukan logam = Ikatan Ion. Bukan logam + Bukan logam = Ikatan Kovalen.", options: ["Ikatan ion", "Ikatan kovalen", "Ikatan hidrogen", "Ikatan logam"], ans: 0, exp: "Betul! Logam + bukan logam sentiasa membentuk ikatan ion." },
    { id: "bd9", topic: "Asid & Alkali", q: "Apakah perubahan warna kertas litmus apabila dicelup ke dalam larutan asid?", hint: "Ingat: ASID → MERAH (Biru tukar Merah).", options: ["Merah kepada biru", "Biru kepada merah", "Tiada perubahan", "Kuning kepada hijau"], ans: 1, exp: "Tepat! Asid menukarkan kertas litmus biru kepada merah (kerana ada ion H⁺)." },
    { id: "bd10", topic: "Ujian Gas Asas", q: "Gas X mengeruhkan air kapur apabila dialirkan melaluinya. Apakah gas X?", hint: "Air kapur keruh ialah ujian khas bagi gas daripada tindak balas karbonat!", options: ["Gas hidrogen, H₂", "Gas oksigen, O₂", "Gas karbon dioksida, CO₂", "Gas ammonia, NH₃"], ans: 2, exp: "Bagus! Karbon dioksida (CO₂) mengeruhkan air kapur." },
    { id: "bd11", topic: "Keterlarutan Garam", q: "Antara garam berikut, yang manakah LARUT dalam air?", hint: "Ingat formula NO ANaK — semua garam Nitrat, Ammonium, Natrium dan Kalium LARUT!", options: ["Plumbum(II) sulfat, PbSO₄", "Argentum klorida, AgCl", "Kalsium karbonat, CaCO₃", "Natrium karbonat, Na₂CO₃"], ans: 3, exp: "Syabas! Na₂CO₃ mengandungi natrium (Na⁺ dalam NO ANaK), maka ia larut dalam air." },
    { id: "bd12", topic: "Aloi (T4 Bab 8)", q: "Mengapakah gangsa (aloi) lebih keras daripada kuprum tulen?", hint: "Aloi ada atom asing berlainan saiz yang menghalang lapisan atom daripada...", options: ["Atom gangsa lebih kecil", "Atom asing menghalang lapisan atom logam daripada menggelongsor", "Gangsa tidak mengandungi logam", "Gangsa mempunyai takat lebur rendah"], ans: 1, exp: "Markah penuh SPM! Atom asing berlainan saiz menghalang lapisan atom daripada menggelongsor." },
    { id: "bd13", topic: "Sebatian Karbon (T5)", q: "Antara bahan berikut, yang manakah merupakan hidrokarbon TAK TEPU (ada ikatan ganda dua C=C)?", hint: "Nama berakhir dengan '-ena' ialah Alkena (tak tepu). '-ana' ialah Alkana (tepu).", options: ["Metana", "Etana", "Etena", "Propana"], ans: 2, exp: "Tepat! Etena (-ena) ialah alkena yang mempunyai ikatan ganda dua C=C." },
    { id: "bd14", topic: "Termokimia (T5)", q: "Apabila pepejal NaOH dilarutkan dalam air, suhu air NAIK daripada 27 °C kepada 34 °C. Apakah jenis tindak balas ini?", hint: "Suhu NAIK bermakna haba dibebaskan ke air (Eksotermik).", options: ["Tindak balas eksotermik", "Tindak balas endotermik", "Tindak balas pempolimeran", "Tindak balas penapaian"], ans: 0, exp: "Betul! Suhu naik = haba dibebaskan = tindak balas EKSOTERMIK (ΔH negatif)." },
    { id: "bd15", topic: "Polimer & Lateks (T5)", q: "Bahan manakah yang ditambah ke dalam lateks segar untuk MENGGUMPALKAN lateks dengan cepat?", hint: "Asid menggumpalkan lateks; alkali (ammonia) menghalang penggumpalan.", options: ["Larutan ammonia", "Air suling", "Asid etanoik", "Minyak parafin"], ans: 2, exp: "Cemerlang! Asid etanoik (ion H⁺) meneutralkan cas negatif membran protein dan menggumpalkan lateks." }
  ];

  const PLAN_7_DAYS = [
    { id: "d1", day: "Hari 1", title: "Kuasai Atom & Susunan Elektron (Z = 1–20)", task: "Fahami p, n, e⁻, tulis susunan elektron (2.8.8.2) & tentukan Kumpulan/Kala. Cuba Simulator Jadual Berkala T4 Bab 4.", ch: "T4-B2" },
    { id: "d2", day: "Hari 2", title: "Hafal 12 Ion Emas & Bina Formula Kimia", task: "Latih 15 Kad Imbas di Tab 1 & bina 10 formula menggunakan Bengkel Kaedah Silang di Tab 2.", ch: "T4-B3" },
    { id: "d3", day: "Hari 3", title: "Imbangkan Persamaan & Kira Mol 1 Langkah", task: "Selesaikan semua 6 persamaan di Bengkel Tab 2 & cuba Kalkulator Mol (Jisim ↔ Mol).", ch: "T4-B3" },
    { id: "d4", day: "Hari 4", title: "Skor Markah Mudah: Ikatan, Asid & Garam", task: "Hafal perbezaan Sebatian Ion vs Kovalen, formula NO ANaK/HPA/PBC dan 4 ujian gas utama.", ch: "T4-B6" },
    { id: "d5", day: "Hari 5", title: "Markah Lulus Wajib: Kadar, Aloi & Redoks Asas", task: "Hafal 4 faktor kadar tindak balas, sebab aloi lebih keras dan konsep E° (anod lebih negatif).", ch: "T4-B7" },
    { id: "d6", day: "Hari 6", title: "Teras Tingkatan 5: Organik, Termokimia & Polimer", task: "Bezakan alkana vs alkena (Br₂), kira Q = mcθ mudah, penggumpalan lateks & sabun vs detergen.", ch: "T5-B3" },
    { id: "d7", day: "Hari 7", title: "Ujian Keyakinan: Misi Lulus 15/15 + Kertas 1", task: "Dapatkan sekurang-kurangnya 12/15 dalam Misi Lulus (Tab 3), kemudian cuba 15 soalan pertama Kertas 1 SPM!", ch: "T4-B6" }
  ];

  let activeTab = "asas";
  let fcIdx = 0;
  let fcFlipped = false;
  let crossCat = "Mg|2|Magnesium";
  let crossAni = "Cl|1|klorida";
  let balIdx = 0;
  let balCoeffs = [1, 1, 1, 1, 1];
  let shownHints = {};

  function render(container, state, persistStore, onUpdateBadge, onJumpChapter) {
    if (!state.clinicQuizAnswers) state.clinicQuizAnswers = {};
    if (!state.clinicCardsKnown) state.clinicCardsKnown = {};
    if (!state.clinicPlanChecks) state.clinicPlanChecks = {};

    const correctCount = BASIC_DRILLS.filter((q) => state.clinicQuizAnswers[q.id] === q.ans).length;
    const knownCards = Object.keys(state.clinicCardsKnown).length;
    const planDone = Object.keys(state.clinicPlanChecks).length;
    const pct = Math.round((correctCount / BASIC_DRILLS.length) * 100);

    const headerHtml = `
      <section class="chapter-hero" style="background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 60%,#047857 100%);">
        <div class="chapter-hero-main">
          <div class="badge-row">
            <span class="hero-pill pill-lime">RUANG KHAS PEMULIHAN &amp; PENGUKUHAN ASAS</span>
            <span class="hero-pill pill-amber">TP1–TP2 → LULUS &amp; KREDIT SPM</span>
          </div>
          <h1 class="chapter-title" style="margin-top:0.4rem;">🆘 Klinik Asas &amp; Misi Lulus Kimia SPM</h1>
          <p class="chapter-desc">Tidak tahu hendak mula dari mana? Jangan risau — mula perlahan-lahan daripada 5 batu asas di sini. Tiada istilah rumit, lengkap dengan kad imbas, bengkel formula dan latihan berpetunjuk!</p>
        </div>
        <div class="readout-card" style="min-width:155px;text-align:center;">
          <span>MISI LULUS</span>
          <strong style="font-size:1.35rem;color:#c8ff2e;">${correctCount} / ${BASIC_DRILLS.length}</strong>
          <small style="color:#cbd5e1;font-size:0.72rem;">Kad Hafal: ${knownCards}/15 &bull; Pelan: ${planDone}/7</small>
        </div>
      </section>

      <div class="card" style="padding:0.75rem 1rem;">
        <div class="subtab-bar" style="width:100%;justify-content:flex-start;flex-wrap:wrap;">
          <button data-ctab="asas" class="subtab-btn ${activeTab === "asas" ? "active" : ""}" type="button">🧱 1. Lima Batu Asas &amp; Kad Imbas (${knownCards}/15)</button>
          <button data-ctab="bengkel" class="subtab-btn ${activeTab === "bengkel" ? "active" : ""}" type="button">🧩 2. Bengkel Formula &amp; Persamaan</button>
          <button data-ctab="misi" class="subtab-btn ${activeTab === "misi" ? "active" : ""}" type="button">🎯 3. Misi Lulus 15 Soalan (${correctCount}/15)</button>
          <button data-ctab="pelan" class="subtab-btn ${activeTab === "pelan" ? "active" : ""}" type="button">🗓️ 4. Pelan 7 Hari (${planDone}/7)</button>
        </div>
      </div>
    `;

    let bodyHtml = "";

    if (activeTab === "asas") {
      const card = FLASHCARDS[fcIdx];
      const isKnown = !!state.clinicCardsKnown[card.id];
      bodyHtml = `
        <div class="card stack-md">
          <div class="card-header" style="margin-bottom:0">
            <div>
              <span class="sp-chip">KAD IMBAS PANTAS (${fcIdx + 1} / ${FLASHCARDS.length})</span>
              <h3 style="margin-top:0.3rem;">Klik Kad untuk Selak Jawapan</h3>
            </div>
            <label class="check-pill ${isKnown ? "checked" : ""}" style="cursor:pointer;">
              <input id="fcKnownChk" type="checkbox" ${isKnown ? "checked" : ""} />
              <span>${isKnown ? "✓ Saya Sudah Hafal" : "Tanda Sudah Hafal"}</span>
            </label>
          </div>
          <div id="fcCardBox" class="flashcard-box ${fcFlipped ? "flipped" : ""}" role="button" tabindex="0">
            <span class="hero-pill ${fcFlipped ? "pill-lime" : "pill-amber"}">${fcFlipped ? "JAWAPAN & KATA KUNCI" : "SOALAN ASAS (KLIK UNTUK SELAK)"}</span>
            <p style="font-size:1.08rem;font-weight:800;white-space:pre-line;margin-top:0.65rem;">${escapeHtml(fcFlipped ? card.back : card.front)}</p>
          </div>
          <div class="btn-row" style="justify-content:space-between;">
            <button id="fcPrev" class="btn btn-light btn-sm" type="button">&larr; Kad Sebelum</button>
            <button id="fcFlipBtn" class="btn btn-brand btn-sm" type="button">🔄 Selak Kad</button>
            <button id="fcNext" class="btn btn-lime btn-sm" type="button">Kad Seterusnya &rarr;</button>
          </div>
        </div>

        <div class="grid-2">
          <article class="card stack-sm">
            <span class="sp-chip">BATU ASAS 1</span>
            <h3>Susunan Elektron (2.8.8.2) &amp; Kumpulan/Kala</h3>
            <p class="muted-text">• Setiap petala (bulatan di sekeliling nukleus) ada had muatan elektron bagi 20 unsur pertama SPM: <strong>Petala 1</strong> muat maksimum <strong>2 elektron</strong>, <strong>Petala 2</strong> maksimum <strong>8 elektron</strong>, dan <strong>Petala 3</strong> maksimum <strong>8 elektron</strong>.<br/>• <strong>Contoh Natrium (11 elektron):</strong> Isi 2 di Petala 1, 8 di Petala 2, baki 1 di Petala 3 → <strong>2.8.1</strong>. Ada 3 petala = <strong>Kala 3</strong>; nombor terakhir ialah 1 = <strong>Kumpulan 1</strong>.<br/>• <strong>Petua Kumpulan:</strong> Jika nombor terakhir ialah <strong>3 hingga 8</strong>, <strong>tambah 10</strong> (contoh: Klorin 2.8.7 → 7 + 10 = <strong>Kumpulan 17</strong>).</p>
          </article>
          <article class="card stack-sm">
            <span class="sp-chip">BATU ASAS 2</span>
            <h3>12 Ion Emas Wajib Hafal</h3>
            <p class="muted-text">• <strong>Ion Positif (+) — kebanyakannya logam:</strong><br/>&nbsp;&nbsp;<strong>+1:</strong> Na⁺, K⁺, H⁺, NH₄⁺ &nbsp;|&nbsp; <strong>+2:</strong> Mg²⁺, Ca²⁺, Zn²⁺, Cu²⁺, Fe²⁺, Pb²⁺ &nbsp;|&nbsp; <strong>+3:</strong> Al³⁺, Fe³⁺<br/>• <strong>Ion Negatif (−) — bukan logam &amp; kumpulan ion:</strong><br/>&nbsp;&nbsp;<strong>−1:</strong> Cl⁻, Br⁻, I⁻, OH⁻, NO₃⁻ &nbsp;|&nbsp; <strong>−2:</strong> O²⁻, SO₄²⁻, CO₃²⁻</p>
          </article>
          <article class="card stack-sm">
            <span class="sp-chip">BATU ASAS 3</span>
            <h3>3 Rahsia Mengimbangkan Persamaan Kimia</h3>
            <p class="muted-text">1. Kira bilangan setiap jenis atom di sebelah kiri (bahan tindak balas) dan sebelah kanan (hasil tindak balas).<br/>2. Hanya letak nombor besar (pekali) di <strong>HADAPAN</strong> formula kimia.<br/>3. <strong>JANGAN SEKALI-KALI</strong> ubah nombor kecil di bawah formula (contoh: H₂O mesti kekal H₂O!).</p>
          </article>
          <article class="card stack-sm">
            <span class="sp-chip">BATU ASAS 4</span>
            <h3>3 Rumus Mol Paling Mudah</h3>
            <div class="eq-box" style="font-size:0.82rem;">1) Bilangan mol, n = Jisim (g) ÷ Jisim molar (g mol⁻¹)<br/>2) Bilangan mol, n = (Kemolaran, M × Isi padu, V cm³) ÷ 1000<br/>3) Bilangan mol, n = Isi padu gas (dm³) ÷ 24 dm³ (keadaan bilik)</div>
          </article>
        </div>

        <article class="card stack-sm">
          <span class="hero-pill pill-pink">BATU ASAS 5: BANK MARKAH PERCUMA LULUS SPM</span>
          <h3>Hafal 5 Akronim Ini = Selamat 15–20 Markah Peperiksaan!</h3>
          <div class="grid-3">
            <div class="info-tile"><strong class="label">Garam Terlarutkan: NO ANaK</strong>Semua garam <strong>N</strong>itrat, <strong>A</strong>mmonium, <strong>Na</strong>trium &amp; <strong>K</strong>alium TERLARUTKAN dalam air! Garam tak terlarutkan: Klorida <strong>HPA</strong> (Hg, Pb, Ag); Sulfat <strong>PBC</strong> (Pb, Ba, Ca).</div>
            <div class="info-tile"><strong class="label">Kation NaOH: ZAP</strong>Ion <strong>Z</strong>n²⁺, <strong>A</strong>l³⁺ dan <strong>P</strong>b²⁺ membentuk mendakan putih yang <strong>LARUT</strong> dalam larutan NaOH berlebihan. Hanya <strong>Zn²⁺</strong> larut dalam larutan ammonia (NH₃) berlebihan!</div>
            <div class="info-tile"><strong class="label">Redoks: Pengoksidaan &amp; Penurunan</strong><strong>Pengoksidaan</strong> = menderma elektron / nombor pengoksidaan meningkat; <strong>Penurunan</strong> = menerima elektron / nombor pengoksidaan menurun.</div>
          </div>
        </article>
      `;
    } else if (activeTab === "bengkel") {
      const [cSym, cChgStr, cName] = crossCat.split("|");
      const [aSym, aChgStr, aName] = crossAni.split("|");
      const cChg = +cChgStr, aChg = +aChgStr;
      const gcd = (a, b) => (b ? gcd(b, a % b) : a);
      const d = gcd(cChg, aChg);
      const subC = aChg / d, subA = cChg / d;
      const toSub = (n) => String(n).replace(/2/g, "₂").replace(/3/g, "₃");
      const cPart = cSym === "NH4" && subC > 1 ? `(NH₄)${toSub(subC)}` : `${cSym.replace("4", "₄")}${subC > 1 ? toSub(subC) : ""}`;
      const aDisp = aSym.replace("3", "₃").replace("4", "₄");
      const aPoly = ["OH", "NO3", "SO4", "CO3"].includes(aSym);
      const aPart = aPoly && subA > 1 ? `(${aDisp})${toSub(subA)}` : `${aDisp}${subA > 1 ? toSub(subA) : ""}`;
      const finalFormula = `${cPart}${aPart}`;

      const ex = BALANCING_EXERCISES[balIdx];
      const atomStatus = ex.atoms(balCoeffs);
      const allBalanced = atomStatus.every((a) => a.l === a.r);

      bodyHtml = `
        <div class="card stack-md">
          <div>
            <span class="sp-chip">BENGKEL A: KAEDAH SILANG FORMULA</span>
            <h3 style="margin-top:0.3rem;">Bina Formula Kimia Langkah Demi Langkah</h3>
          </div>
          <div class="grid-2">
            <div>
              <small><strong>Pilih Ion Positif (Kation)</strong></small>
              <select id="clCatSel" class="select-field">
                <option value="Na|1|Natrium" ${crossCat === "Na|1|Natrium" ? "selected" : ""}>Natrium, Na⁺ (+1)</option>
                <option value="K|1|Kalium" ${crossCat === "K|1|Kalium" ? "selected" : ""}>Kalium, K⁺ (+1)</option>
                <option value="NH4|1|Ammonium" ${crossCat === "NH4|1|Ammonium" ? "selected" : ""}>Ammonium, NH₄⁺ (+1)</option>
                <option value="Mg|2|Magnesium" ${crossCat === "Mg|2|Magnesium" ? "selected" : ""}>Magnesium, Mg²⁺ (+2)</option>
                <option value="Ca|2|Kalsium" ${crossCat === "Ca|2|Kalsium" ? "selected" : ""}>Kalsium, Ca²⁺ (+2)</option>
                <option value="Zn|2|Zink" ${crossCat === "Zn|2|Zink" ? "selected" : ""}>Zink, Zn²⁺ (+2)</option>
                <option value="Cu|2|Kuprum(II)" ${crossCat === "Cu|2|Kuprum(II)" ? "selected" : ""}>Kuprum(II), Cu²⁺ (+2)</option>
                <option value="Al|3|Aluminium" ${crossCat === "Al|3|Aluminium" ? "selected" : ""}>Aluminium, Al³⁺ (+3)</option>
                <option value="Fe|3|Ferum(III)" ${crossCat === "Fe|3|Ferum(III)" ? "selected" : ""}>Ferum(III), Fe³⁺ (+3)</option>
              </select>
            </div>
            <div>
              <small><strong>Pilih Ion Negatif (Anion)</strong></small>
              <select id="clAniSel" class="select-field">
                <option value="Cl|1|klorida" ${crossAni === "Cl|1|klorida" ? "selected" : ""}>Klorida, Cl⁻ (−1)</option>
                <option value="OH|1|hidroksida" ${crossAni === "OH|1|hidroksida" ? "selected" : ""}>Hidroksida, OH⁻ (−1)</option>
                <option value="NO3|1|nitrat" ${crossAni === "NO3|1|nitrat" ? "selected" : ""}>Nitrat, NO₃⁻ (−1)</option>
                <option value="O|2|oksida" ${crossAni === "O|2|oksida" ? "selected" : ""}>Oksida, O²⁻ (−2)</option>
                <option value="SO4|2|sulfat" ${crossAni === "SO4|2|sulfat" ? "selected" : ""}>Sulfat, SO₄²⁻ (−2)</option>
                <option value="CO3|2|karbonat" ${crossAni === "CO3|2|karbonat" ? "selected" : ""}>Karbonat, CO₃²⁻ (−2)</option>
              </select>
            </div>
          </div>
          <div class="sim-dark-stage stack-sm">
            <div class="grid-3">
              <div class="sim-subpanel"><small style="color:#fbbf24;">Langkah 1: Tulis Cas</small><strong style="display:block;font-size:1.05rem;margin-top:0.2rem;">${cSym.replace("4", "₄")} (${cChg}+) &nbsp;+&nbsp; ${aDisp} (${aChg}−)</strong></div>
              <div class="sim-subpanel"><small style="color:#38bdf8;">Langkah 2: Silang &amp; Ringkas</small><strong style="display:block;font-size:1.05rem;margin-top:0.2rem;">Nisbah = ${subC} : ${subA} ${d > 1 ? `(bahagi ${d})` : ""}</strong></div>
              <div class="sim-subpanel" style="border-color:#c8ff2e;"><small style="color:#c8ff2e;">Langkah 3: Formula Akhir</small><strong style="display:block;font-size:1.25rem;color:#c8ff2e;margin-top:0.2rem;">${finalFormula}</strong></div>
            </div>
            <p style="font-size:0.86rem;color:#cbd5e1;">Nama sebatian: <strong style="color:#fff;">${cName} ${aName}</strong>${aPoly && subA > 1 ? " (Perhatikan tanda kurungan kerana ion poliatom melebihi 1!)" : ""}</p>
          </div>
        </div>

        <div class="card stack-md">
          <div class="card-header" style="margin-bottom:0">
            <div>
              <span class="sp-chip">BENGKEL B: LATIHAN MENGIMBANGKAN PERSAMAAN KIMIA</span>
              <h3 style="margin-top:0.3rem;">Laraskan Pekali Hingga Semua Atom Kiri = Kanan</h3>
            </div>
            <button id="balSolveBtn" class="btn btn-pink btn-sm" type="button">💡 Tunjuk Jawapan</button>
          </div>
          <div class="btn-row">
            ${BALANCING_EXERCISES.map((b, i) => `<button data-bi="${i}" class="btn btn-sm ${i === balIdx ? "btn-lime" : "btn-light"} cl-bal-pick" type="button">${b.title}</button>`).join("")}
          </div>
          <div class="sim-dark-stage stack-md">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0.55rem;font-size:1.05rem;font-weight:800;">
              ${ex.parts
                .map((part, pi) => {
                  const arrowBefore = (ex.parts.length === 3 && pi === 2) || (ex.parts.length >= 4 && pi === 2);
                  const plusBefore = pi > 0 && !arrowBefore;
                  return `${arrowBefore ? '<span style="color:#c8ff2e;font-size:1.3rem;">→</span>' : plusBefore ? '<span>+</span>' : ""}
                    <span style="display:inline-flex;align-items:center;gap:0.3rem;background:#1e293b;padding:0.35rem 0.6rem;border-radius:10px;border:1.5px solid #334155;">
                      <select data-ci="${pi}" class="cl-coeff-sel" style="background:#0f172a;color:#c8ff2e;border:1px solid #475569;border-radius:6px;padding:0.2rem 0.35rem;font-weight:800;">
                        ${[1, 2, 3, 4].map((v) => `<option value="${v}" ${balCoeffs[pi] === v ? "selected" : ""}>${v}</option>`).join("")}
                      </select>
                      <span>${part}</span>
                    </span>`;
                })
                .join("")}
            </div>
            <div class="btn-row" style="justify-content:center;">
              ${atomStatus.map((a) => `<span class="hero-pill ${a.l === a.r ? "pill-lime" : "pill-pink"}">${a.sym}: Kiri ${a.l} ${a.l === a.r ? "=" : "≠"} Kanan ${a.r}</span>`).join("")}
            </div>
            <div class="sim-subpanel" style="text-align:center;border-color:${allBalanced ? "#22c55e" : "#f59e0b"};">
              <strong style="color:${allBalanced ? "#c8ff2e" : "#fbbf24"};">${allBalanced ? "🎉 TAHNIAH! Persamaan kimia sudah SEIMBANG sepenuhnya!" : "Belum seimbang — cuba laraskan pekali di hadapan formula sehingga semua pil menjadi HIJAU."}</strong>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === "misi") {
      bodyHtml = `
        <div class="card stack-sm">
          <div class="quiz-toolbar" style="border:none;padding:0;background:transparent;box-shadow:none;">
            <div>
              <strong>Kemajuan Misi Lulus Asas (TP1–TP2):</strong>
              <span class="hero-pill pill-lime" style="margin-left:0.4rem;">${correctCount} / ${BASIC_DRILLS.length} Betul (${pct}%)</span>
            </div>
            <button id="clResetDrill" class="btn btn-danger btn-sm" type="button">🔄 Cuba Semula Misi</button>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.max(4, pct)}%"></div></div>
        </div>
        ${BASIC_DRILLS.map((q, idx) => {
          const picked = state.clinicQuizAnswers[q.id];
          const isAns = picked !== undefined;
          const hintOpen = !!shownHints[q.id];
          return `
            <article class="card stack-sm">
              <div class="card-header" style="margin-bottom:0">
                <div class="btn-row">
                  <span class="sp-chip">MISI ${idx + 1}</span>
                  <span class="hero-pill pill-amber">${escapeHtml(q.topic)}</span>
                </div>
                <div class="btn-row">
                  ${!isAns ? `<button type="button" data-hint-id="${q.id}" class="btn btn-light btn-sm cl-hint-btn">💡 ${hintOpen ? "Sembunyi Petunjuk" : "Perlukan Petunjuk?"}</button>` : ""}
                  ${isAns ? (picked === q.ans ? `<span class="hero-pill pill-lime">✓ Hebat!</span>` : `<span class="hero-pill pill-pink">Cuba Fahami</span>`) : ""}
                </div>
              </div>
              <p style="font-weight:700;font-size:0.96rem;">${escapeHtml(q.q)}</p>
              ${hintOpen && !isAns ? `<div class="tip-box"><strong>💡 Petunjuk Guru:</strong> ${escapeHtml(q.hint)}</div>` : ""}
              <div class="option-grid">
                ${q.options
                  .map((opt, oi) => {
                    let cls = "opt-btn";
                    if (isAns) {
                      if (oi === q.ans) cls += " correct";
                      else if (oi === picked) cls += " wrong";
                    }
                    return `<button type="button" data-dqid="${q.id}" data-doi="${oi}" class="${cls} cl-drill-opt"><span class="opt-key">${String.fromCharCode(65 + oi)}</span><span>${escapeHtml(opt)}</span></button>`;
                  })
                  .join("")}
              </div>
              ${isAns ? `<div class="def-box"><strong>Bimbingan Guru:</strong> ${escapeHtml(q.exp)}</div>` : ""}
            </article>
          `;
        }).join("")}
      `;
    } else {
      bodyHtml = `
        <div class="card stack-sm">
          <span class="hero-pill pill-lime">PELAN PEMULIHAN 20–30 MINIT SEHARI</span>
          <h3>Pelan 7 Hari: Dari Tidak Faham Asas → Lulus &amp; Kredit SPM</h3>
          <p class="muted-text">Ikut satu langkah setiap hari mengikut turutan. Tandakan kotak semak setiap kali selesai!</p>
        </div>
        <div class="card stack-sm" style="padding:0.5rem;">
          ${PLAN_7_DAYS.map((d) => {
            const done = !!state.clinicPlanChecks[d.id];
            return `
              <div class="cms-row">
                <label style="display:flex;align-items:flex-start;gap:0.7rem;cursor:pointer;flex:1;">
                  <input type="checkbox" data-plan-id="${d.id}" class="cl-plan-chk" ${done ? "checked" : ""} style="margin-top:4px;width:17px;height:17px;" />
                  <div>
                    <div class="btn-row" style="margin-bottom:0.2rem;">
                      <span class="sp-chip">${d.day}</span>
                      <strong style="${done ? "text-decoration:line-through;opacity:0.65;" : ""}">${escapeHtml(d.title)}</strong>
                    </div>
                    <p class="muted-text" style="font-size:0.84rem;">${escapeHtml(d.task)}</p>
                  </div>
                </label>
                <button type="button" data-jump-ch="${d.ch}" class="btn btn-lime btn-sm cl-jump-btn">Buka Bab &rarr;</button>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    container.innerHTML = headerHtml + bodyHtml;

    const rerender = () => render(container, state, persistStore, onUpdateBadge, onJumpChapter);

    container.querySelectorAll("[data-ctab]").forEach((b) => {
      b.addEventListener("click", () => { activeTab = b.dataset.ctab; rerender(); });
    });

    if (activeTab === "asas") {
      const flip = () => { fcFlipped = !fcFlipped; rerender(); };
      container.querySelector("#fcCardBox").addEventListener("click", flip);
      container.querySelector("#fcFlipBtn").addEventListener("click", flip);
      container.querySelector("#fcPrev").addEventListener("click", () => { fcIdx = (fcIdx - 1 + FLASHCARDS.length) % FLASHCARDS.length; fcFlipped = false; rerender(); });
      container.querySelector("#fcNext").addEventListener("click", () => { fcIdx = (fcIdx + 1) % FLASHCARDS.length; fcFlipped = false; rerender(); });
      container.querySelector("#fcKnownChk").addEventListener("change", (e) => {
        const id = FLASHCARDS[fcIdx].id;
        if (e.target.checked) state.clinicCardsKnown[id] = true; else delete state.clinicCardsKnown[id];
        persistStore(); rerender();
      });
    } else if (activeTab === "bengkel") {
      container.querySelector("#clCatSel").addEventListener("change", (e) => { crossCat = e.target.value; rerender(); });
      container.querySelector("#clAniSel").addEventListener("change", (e) => { crossAni = e.target.value; rerender(); });
      container.querySelectorAll(".cl-bal-pick").forEach((b) => {
        b.addEventListener("click", () => { balIdx = +b.dataset.bi; balCoeffs = [1, 1, 1, 1, 1]; rerender(); });
      });
      container.querySelectorAll(".cl-coeff-sel").forEach((s) => {
        s.addEventListener("change", (e) => { balCoeffs[+s.dataset.ci] = +e.target.value; rerender(); });
      });
      container.querySelector("#balSolveBtn").addEventListener("click", () => {
        balCoeffs = [...BALANCING_EXERCISES[balIdx].ans, 1];
        rerender();
      });
    } else if (activeTab === "misi") {
      container.querySelector("#clResetDrill").addEventListener("click", () => {
        state.clinicQuizAnswers = {}; shownHints = {};
        persistStore(); onUpdateBadge(); rerender();
      });
      container.querySelectorAll(".cl-hint-btn").forEach((b) => {
        b.addEventListener("click", () => { shownHints[b.dataset.hintId] = !shownHints[b.dataset.hintId]; rerender(); });
      });
      container.querySelectorAll(".cl-drill-opt").forEach((b) => {
        b.addEventListener("click", () => {
          state.clinicQuizAnswers[b.dataset.dqid] = +b.dataset.doi;
          persistStore(); onUpdateBadge(); rerender();
        });
      });
    } else {
      container.querySelectorAll(".cl-plan-chk").forEach((cb) => {
        cb.addEventListener("change", () => {
          if (cb.checked) state.clinicPlanChecks[cb.dataset.planId] = true;
          else delete state.clinicPlanChecks[cb.dataset.planId];
          persistStore(); rerender();
        });
      });
      container.querySelectorAll(".cl-jump-btn").forEach((b) => {
        b.addEventListener("click", () => onJumpChapter(b.dataset.jumpCh));
      });
    }
  }

  window.KIMIA_CLINIC = {
    TOTAL_DRILLS: BASIC_DRILLS.length,
    getScore: (answers) => BASIC_DRILLS.filter((q) => answers && answers[q.id] === q.ans).length,
    render
  };
})();
