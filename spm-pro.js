/* ==========================================================================
   Mutiara ChemLab (SMK Mutiara, Labuan) — Modul Pro SPM 100%:
   1. Jadual Berkala Unsur Rasmi & JAR (Lampiran SPM)
   2. Bank 24 Perangkap Skema Pemeriksa SPM (Jangan Tulis -> Tulis)
   3. Kad Laporan Prestasi & Diagnostik 13 Bab (Boleh Cetak)
   Paparan Dwibahasa Gaya Kertas SPM (Bahasa Melayu + English Italic)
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

  const biHtml = (str) => (window.BI ? window.BI.html(str) : escapeHtml(str));
  const biInline = (str, withSlash) => (window.BI ? window.BI.inline(str, withSlash) : escapeHtml(str));
  const biPair = (bm, en, asInline, withSlash) =>
    window.BI ? window.BI.pair(bm, en, asInline, withSlash) : escapeHtml(en ? `${bm} / ${en}` : bm);
  const biAttr = (str) => (window.BI ? window.BI.attr(str) : escapeHtml(str));

  function getSpmGrade(pct) {
    if (pct >= 90) return { g: "A+", label: "Cemerlang Tertinggi§§Highest Distinction", pill: "pill-lime" };
    if (pct >= 80) return { g: "A", label: "Cemerlang Tinggi§§High Distinction", pill: "pill-lime" };
    if (pct >= 70) return { g: "A-", label: "Cemerlang§§Distinction", pill: "pill-lime" };
    if (pct >= 65) return { g: "B+", label: "Kepujian Tertinggi§§Highest Credit", pill: "pill-amber" };
    if (pct >= 60) return { g: "B", label: "Kepujian Tinggi§§High Credit", pill: "pill-amber" };
    if (pct >= 55) return { g: "C+", label: "Kepujian Atas§§Upper Credit", pill: "pill-amber" };
    if (pct >= 50) return { g: "C", label: "Kepujian§§Credit", pill: "pill-amber" };
    if (pct >= 45) return { g: "D", label: "Lulus Atas§§Upper Pass", pill: "pill-pink" };
    if (pct >= 40) return { g: "E", label: "Lulus§§Pass", pill: "pill-pink" };
    return { g: "G", label: "Perlu Pemulihan (Klinik Asas)§§Needs Remedial (Basic Clinic)", pill: "pill-pink" };
  }

  /* ==================== 1. JADUAL BERKALA & JAR RASMI SPM ==================== */
  // [Z, Sym, Name, JAR, Group, Period, Config, Type]
  const SPM_ELEMENTS = [
    [1, "H", "Hidrogen§§Hydrogen", "1", 1, 1, "1", "nm"],
    [2, "He", "Helium", "4", 18, 1, "2", "ng"],
    [3, "Li", "Litium§§Lithium", "7", 1, 2, "2.1", "am"],
    [4, "Be", "Berilium§§Beryllium", "9", 2, 2, "2.2", "ae"],
    [5, "B", "Boron", "11", 13, 2, "2.3", "mt"],
    [6, "C", "Karbon§§Carbon", "12", 14, 2, "2.4", "nm"],
    [7, "N", "Nitrogen", "14", 15, 2, "2.5", "nm"],
    [8, "O", "Oksigen§§Oxygen", "16", 16, 2, "2.6", "nm"],
    [9, "F", "Fluorin§§Fluorine", "19", 17, 2, "2.7", "hl"],
    [10, "Ne", "Neon", "20", 18, 2, "2.8", "ng"],
    [11, "Na", "Natrium§§Sodium", "23", 1, 3, "2.8.1", "am"],
    [12, "Mg", "Magnesium", "24", 2, 3, "2.8.2", "ae"],
    [13, "Al", "Aluminium", "27", 13, 3, "2.8.3", "pm"],
    [14, "Si", "Silikon§§Silicon", "28", 14, 3, "2.8.4", "mt"],
    [15, "P", "Fosforus§§Phosphorus", "31", 15, 3, "2.8.5", "nm"],
    [16, "S", "Sulfur§§Sulphur", "32", 16, 3, "2.8.6", "nm"],
    [17, "Cl", "Klorin§§Chlorine", "35.5", 17, 3, "2.8.7", "hl"],
    [18, "Ar", "Argon", "40", 18, 3, "2.8.8", "ng"],
    [19, "K", "Kalium§§Potassium", "39", 1, 4, "2.8.8.1", "am"],
    [20, "Ca", "Kalsium§§Calcium", "40", 2, 4, "2.8.8.2", "ae"],
    [21, "Sc", "Skandium§§Scandium", "45", 3, 4, "Peralihan§§Transition metal", "tm"],
    [22, "Ti", "Titanium", "48", 4, 4, "Peralihan§§Transition metal", "tm"],
    [23, "V", "Vanadium", "51", 5, 4, "Peralihan§§Transition metal", "tm"],
    [24, "Cr", "Kromium§§Chromium", "52", 6, 4, "Peralihan§§Transition metal", "tm"],
    [25, "Mn", "Mangan§§Manganese", "55", 7, 4, "Peralihan§§Transition metal", "tm"],
    [26, "Fe", "Ferum§§Iron", "56", 8, 4, "Peralihan§§Transition metal", "tm"],
    [27, "Co", "Kobalt§§Cobalt", "59", 9, 4, "Peralihan§§Transition metal", "tm"],
    [28, "Ni", "Nikel§§Nickel", "59", 10, 4, "Peralihan§§Transition metal", "tm"],
    [29, "Cu", "Kuprum§§Copper", "64", 11, 4, "Peralihan§§Transition metal", "tm"],
    [30, "Zn", "Zink§§Zinc", "65", 12, 4, "Peralihan§§Transition metal", "tm"],
    [31, "Ga", "Galium§§Gallium", "70", 13, 4, "Logam§§Metal", "pm"],
    [32, "Ge", "Germanium", "73", 14, 4, "Separa logam§§Metalloid", "mt"],
    [33, "As", "Arsenik§§Arsenic", "75", 15, 4, "Separa logam§§Metalloid", "mt"],
    [34, "Se", "Selenium", "79", 16, 4, "Bukan logam§§Non-metal", "nm"],
    [35, "Br", "Bromin§§Bromine", "80", 17, 4, "Halogen", "hl"],
    [36, "Kr", "Kripton§§Krypton", "84", 18, 4, "Gas adi§§Noble gas", "ng"]
  ];

  const EXTRA_SPM_JAR = [
    [47, "Ag", "Argentum§§Silver", "108", 11, 5, "Logam Peralihan§§Transition Metal"],
    [50, "Sn", "Stanum (Timah)§§Tin", "119", 14, 5, "Logam§§Metal"],
    [53, "I", "Iodin§§Iodine", "127", 17, 5, "Halogen (Kumpulan 17)§§Halogen (Group 17)"],
    [56, "Ba", "Barium", "137", 2, 6, "Logam Alkali Bumi§§Alkaline Earth Metal"],
    [78, "Pt", "Platinum", "195", 10, 6, "Elektrod Lengai§§Inert Electrode"],
    [79, "Au", "Aurum (Emas)§§Gold", "197", 11, 6, "Logam Peralihan§§Transition Metal"],
    [80, "Hg", "Merkuri§§Mercury", "201", 12, 6, "Logam Cecair§§Liquid Metal"],
    [82, "Pb", "Plumbum§§Lead", "207", 14, 6, "Logam§§Metal"]
  ];

  function renderPeriodicRef(bodyEl) {
    const gridCells = [];
    for (let p = 1; p <= 4; p++) {
      for (let g = 1; g <= 18; g++) {
        const el = SPM_ELEMENTS.find((e) => e[5] === p && e[4] === g);
        if (el) {
          gridCells.push(
            `<button type="button" class="spm-pt-cell pt-t-${el[7]}" data-z="${el[0]}" title="${biAttr(el[2])} (JAR / RAM = ${el[3]})">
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
      <div class="tip-box">
        <span class="bi-bm-block"><strong>Panduan Rasmi 4541:</strong> Nombor di atas = <strong>Nombor Proton (Z)</strong>; Nombor di bawah = <strong>Jisim Atom Relatif (JAR)</strong>. Klik mana-mana unsur untuk melihat susunan elektron, kumpulan dan kala!</span>
        <span class="bi-en-block"><strong>Official 4541 Guide:</strong> Top number = <strong>Proton Number (Z)</strong>; Bottom number = <strong>Relative Atomic Mass (RAM)</strong>. Click any element to view its electron arrangement, group and period!</span>
      </div>
      <div id="spmPtInspector" class="def-box" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;">
        <div><strong>${biInline("Natrium§§Sodium", true)} (Na)</strong> &bull; Z = <strong>11</strong> &bull; ${biPair("JAR", "RAM", true, true)} = <strong>23</strong></div>
        <div class="btn-row"><span class="sp-chip">${biPair("Susunan e⁻", "e⁻ Config", true, true)}: 2.8.1</span><span class="sp-chip soft">${biPair("Kumpulan 1, Kala 3", "Group 1, Period 3", true, true)}</span></div>
      </div>
      <div class="spm-pt-wrap">
        <div class="spm-pt-grid">${gridCells.join("")}</div>
      </div>
      <div class="info-tile">
        <strong class="label">${biPair("Unsur Berat Kerap Diuji dalam Pengiraan SPM (Kala 5 & 6)", "Heavy Elements Frequently Tested in SPM Calculations (Periods 5 & 6)", true, true)}</strong>
        <div class="btn-row" style="margin-top:0.35rem;">
          ${EXTRA_SPM_JAR.map((e) => `<button type="button" class="btn btn-light btn-sm spm-extra-el" data-ez="${e[0]}"><strong>${e[1]}</strong> (${biInline(e[2], true)}) = ${e[3]}</button>`).join("")}
        </div>
      </div>
      <div class="note-table-wrap">
        <table class="note-table">
          <thead><tr><th colspan="6">${biPair("Jadual Pantas JAR Paling Kerap Digunakan (Hafal Untuk Laju Mengira)", "Quick RAM Reference Table (Memorise for Faster Calculations)")}</th></tr></thead>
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
        <div><strong>${biInline(name, true)} (${escapeHtml(sym)})</strong> &bull; ${biPair("Nombor Proton", "Proton Number", true, true)} = <strong>${z}</strong> &bull; ${biPair("JAR", "RAM", true, true)} = <strong>${ar}</strong></div>
        <div class="btn-row"><span class="sp-chip">${biPair("Susunan / Jenis", "Config / Type", true, true)}: ${biInline(cfg, true)}</span><span class="sp-chip soft">${biPair(`Kumpulan ${g}, Kala ${p}`, `Group ${g}, Period ${p}`, true, true)}</span></div>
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
    {
      cat: "Asas & Ikatan§§Basics & Bonding",
      topic: "Konduksi Sebatian Ion§§Conduction of Ionic Compounds",
      wrong: "Leburan PbBr₂ mengkonduksi elektrik kerana ada elektron bebas bergerak.§§Molten PbBr₂ conducts electricity because it has free-moving electrons.",
      right: "Leburan PbBr₂ mengkonduksi elektrik kerana mengandungi ION-ION YANG BEBAS BERGERAK.§§Molten PbBr₂ conducts electricity because it contains FREELY MOVING IONS."
    },
    {
      cat: "Asas & Ikatan§§Basics & Bonding",
      topic: "Takat Lebur Sebatian Kovalen§§Melting Point of Covalent Compounds",
      wrong: "Naftalena ada takat lebur rendah kerana ikatan kovalennya lemah.§§Naphthalene has a low melting point because its covalent bonds are weak.",
      right: "DAYA TARIKAN ANTARA MOLEKUL (daya van der Waals) yang lemah — bukan ikatan kovalen dalam molekul!§§Weak INTERMOLECULAR FORCES OF ATTRACTION (van der Waals forces) — not the covalent bonds within the molecule!"
    },
    {
      cat: "Asas & Ikatan§§Basics & Bonding",
      topic: "Maksud Isotop§§Meaning of Isotopes",
      wrong: "Unsur yang sama tetapi nombor jisim berbeza.§§Same element but different mass number.",
      right: "Atom-atom bagi unsur yang sama dengan BILANGAN PROTON sama tetapi BILANGAN NEUTRON berbeza.§§Atoms of the same element with the SAME NUMBER OF PROTONS but DIFFERENT NUMBERS OF NEUTRONS."
    },
    {
      cat: "Asas & Ikatan§§Basics & Bonding",
      topic: "Formula Empirik MgO§§Empirical Formula of MgO",
      wrong: "Buka penutup mangkuk pijar sekali-sekala supaya Mg cepat terbakar.§§Open the crucible lid occasionally so that Mg burns faster.",
      right: "Buka penutup sekali-sekala untuk membenarkan OKSIGEN MASUK, dan tutup segera untuk mengelakkan WASAP PUTIH MgO TERLEPAS.§§Open the lid occasionally to allow OXYGEN TO ENTER, and close immediately to prevent WHITE FUMES OF MgO FROM ESCAPING."
    },
    {
      cat: "Asas & Ikatan§§Basics & Bonding",
      topic: "Kereaktifan Kumpulan 1§§Reactivity of Group 1",
      wrong: "Kalium lebih reaktif daripada natrium kerana atom lebih besar.§§Potassium is more reactive than sodium because its atom is bigger.",
      right: "Saiz atom bertambah → daya tarikan nukleus terhadap elektron valens semakin lemah → LEBIH MUDAH MENDERMA satu elektron valens.§§Atomic size increases → attraction force of the nucleus on the valence electron becomes weaker → EASIER TO DONATE one valence electron."
    },
    {
      cat: "Asas & Ikatan§§Basics & Bonding",
      topic: "Kereaktifan Kumpulan 17§§Reactivity of Group 17",
      wrong: "Klorin lebih reaktif daripada bromin kerana lebih senang derma elektron.§§Chlorine is more reactive than bromine because it donates electrons more easily.",
      right: "Saiz atom lebih kecil → daya tarikan nukleus terhadap elektron valens lebih kuat → LEBIH MUDAH MENERIMA satu elektron.§§Smaller atomic size → stronger attraction force of the nucleus on the valence electrons → EASIER TO ACCEPT one electron."
    },
    {
      cat: "Asid, Garam & QA§§Acids, Salts & QA",
      topic: "Sifat Asid dalam Pelarut Organik§§Acid Properties in Organic Solvent",
      wrong: "HCl dalam propanon tidak berasid kerana tiada air.§§HCl in propanone is not acidic because there is no water.",
      right: "HCl wujud sebagai MOLEKUL NEUTRAL dalam propanon dan TIDAK MENGION menghasilkan ion hidrogen, H⁺.§§HCl exists as NEUTRAL MOLECULES in propanone and DOES NOT IONISE to produce hydrogen ions, H⁺."
    },
    {
      cat: "Asid, Garam & QA§§Acids, Salts & QA",
      topic: "Perbezaan Asid Kuat vs Lemah§§Strong Acid vs Weak Acid",
      wrong: "Asid kuat mempunyai pH rendah dan lebih pekat.§§A strong acid has a low pH and is more concentrated.",
      right: "Asid kuat MENGION LENGKAP dalam air menghasilkan KEPEKATAN ION H⁺ YANG LEBIH TINGGI (bukan kerana pekat!).§§A strong acid IONISES COMPLETELY in water to produce a HIGHER CONCENTRATION OF H⁺ IONS (not because it is concentrated!)."
    },
    {
      cat: "Asid, Garam & QA§§Acids, Salts & QA",
      topic: "Pemerhatian Mendakan & Warna§§Precipitate & Colour Observations",
      wrong: "Larutan menjadi tidak berwarna / terbentuk mendakan.§§The solution becomes colourless / a precipitate is formed.",
      right: "Nyatakan WARNA ASAL → WARNA AKHIR (cth: biru kepada tidak berwarna) dan WARNA MENDAKAN (cth: mendakan putih terbentuk).§§State the INITIAL COLOUR → FINAL COLOUR (e.g. blue to colourless) and the COLOUR OF THE PRECIPITATE (e.g. white precipitate is formed)."
    },
    {
      cat: "Asid, Garam & QA§§Acids, Salts & QA",
      topic: "Ujian Gas O₂ vs H₂§§Gas Test for O₂ vs H₂",
      wrong: "Uji dengan kayu uji → menyala / bunyi pop.§§Test with a wooden splinter → lights up / 'pop' sound.",
      right: "O₂: kayu uji BERBARA menyala semula. H₂: kayu uji BERNYALA menghasilkan bunyi 'pop'.§§O₂: GLOWING wooden splinter relights. H₂: LIGHTED wooden splinter produces a 'pop' sound."
    },
    {
      cat: "Asid, Garam & QA§§Acids, Salts & QA",
      topic: "Persamaan Ion Pemendakan§§Ionic Equation for Precipitation",
      wrong: "Menulis garam terlarutkan sebagai ion tidak seimbang atau tidak membatalkan ion pemerhati.§§Writing soluble salts as unbalanced ions or failing to cancel spectator ions.",
      right: "Contoh PbI₂: Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p). Pastikan cas kiri = cas kanan (0 = 0).§§Example PbI₂: Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s). Ensure total charge on left = right (0 = 0)."
    },
    {
      cat: "Kadar & Bahan§§Rate & Materials",
      topic: "Teori Perlanggaran (Saiz)§§Collision Theory (Size)",
      wrong: "Serbuk CaCO₃ kecil jadi lebih cepat bertindak balas.§§CaCO₃ powder is small so it reacts faster.",
      right: "Saiz lebih kecil → JUMLAH LUAS PERMUKAAN TERDEDAH bertambah → frekuensi perlanggaran bertambah → FREKUENSI PERLANGGARAN BERKESAN bertambah → kadar tindak balas lebih tinggi.§§Smaller size → TOTAL EXPOSED SURFACE AREA increases → frequency of collisions increases → FREQUENCY OF EFFECTIVE COLLISIONS increases → higher rate of reaction."
    },
    {
      cat: "Kadar & Bahan§§Rate & Materials",
      topic: "Fungsi Mangkin§§Function of a Catalyst",
      wrong: "Mangkin mempercepatkan tindak balas dan menambah hasil gas.§§A catalyst speeds up the reaction and increases the amount of gas produced.",
      right: "Mangkin menyediakan LINTASAN TINDAK BALAS ALTERNATIF DENGAN TENAGA PENGAKTIFAN LEBIH RENDAH. Jumlah hasil tindak balas TIDAK BERUBAH!§§A catalyst provides an ALTERNATIVE REACTION PATHWAY WITH LOWER ACTIVATION ENERGY. The total amount of product DOES NOT CHANGE!"
    },
    {
      cat: "Kadar & Bahan§§Rate & Materials",
      topic: "Definisi Kadar Tindak Balas§§Definition of Rate of Reaction",
      wrong: "Perubahan kuantiti bahan atau hasil tindak balas.§§Change in quantity of reactant or product.",
      right: "Perubahan kuantiti bahan atau hasil tindak balas PER UNIT MASA (wajib ada 'per unit masa'!).§§Change in quantity of reactant or product PER UNIT TIME ('per unit time' is mandatory!)."
    },
    {
      cat: "Kadar & Bahan§§Rate & Materials",
      topic: "Kekerasan Aloi (Gangsa/Keluli)§§Hardness of Alloys (Bronze/Steel)",
      wrong: "Aloi ada atom asing yang buat ia lebih kuat dan rapat.§§Alloys have foreign atoms that make them stronger and closer together.",
      right: "Kehadiran atom asing BERLAINAN SAIZ mengganggu susunan teratur atom logam tulen dan MENGHALANG LAPISAN ATOM DARIPADA MENGGELONGSOR apabila daya dikenakan.§§The presence of foreign atoms of DIFFERENT SIZES disrupts the orderly arrangement of pure metal atoms and PREVENTS LAYERS OF ATOMS FROM SLIDING over each other when a force is applied."
    },
    {
      cat: "Redoks & Termokimia§§Redox & Thermochemistry",
      topic: "Penentuan Anod & Katod Sel Kimia§§Identifying Anode & Cathode in Chemical Cells",
      wrong: "Anod sentiasa elektrod positif.§§The anode is always the positive electrode.",
      right: "SEL KIMIA: Anod = terminal NEGATIF (nilai E° lebih negatif, pengoksidaan). ELEKTROLISIS: Anod = terminal POSITIF. Ingat: ANOD SENTIASA PENGOKSIDAAN!§§CHEMICAL CELL: Anode = NEGATIVE terminal (more negative E°, oxidation). ELECTROLYSIS: Anode = POSITIVE terminal. Remember: OXIDATION ALWAYS OCCURS AT THE ANODE!"
    },
    {
      cat: "Redoks & Termokimia§§Redox & Thermochemistry",
      topic: "Faktor Kepekatan (Elektrolisis)§§Concentration Factor (Electrolysis)",
      wrong: "Ion Cl⁻ dipilih dinyahcas kerana lebih rendah dalam siri E°.§§Cl⁻ ion is selectively discharged because it is lower in the E° series.",
      right: "Dalam HCl / NaCl PEKAT, ion Cl⁻ dipilih dinyahcas di anod kerana KEPEKATAN ION Cl⁻ LEBIH TINGGI daripada ion OH⁻.§§In CONCENTRATED HCl / NaCl, Cl⁻ ion is selectively discharged at the anode because the CONCENTRATION OF Cl⁻ IONS IS HIGHER than OH⁻ ions."
    },
    {
      cat: "Redoks & Termokimia§§Redox & Thermochemistry",
      topic: "Pengaratan Besi (K₃Fe(CN)₆)§§Rusting of Iron (K₃Fe(CN)₆)",
      wrong: "Tompok biru tua menunjukkan kehadiran ion Fe³⁺.§§Dark blue spots indicate the presence of Fe³⁺ ions.",
      right: "Larutan kalium heksasianoferat(III) mengesan kehadiran ION FERUM(II), Fe²⁺ (tompok biru tua = pengaratan berlaku).§§Potassium hexacyanoferrate(III) solution detects the presence of IRON(II) IONS, Fe²⁺ (dark blue spots = rusting occurs)."
    },
    {
      cat: "Redoks & Termokimia§§Redox & Thermochemistry",
      topic: "Tanda ΔH & Unit Termokimia§§Sign of ΔH & Thermochemistry Units",
      wrong: "Haba peneutralan = 57.3 kJ (lupa tanda − dan mol⁻¹).§§Heat of neutralisation = 57.3 kJ (omitted − sign and mol⁻¹).",
      right: "Tulis tanda (− eksotermik / + endotermik) dan unit tepat: ΔH = −57.3 kJ mol⁻¹.§§Write the sign (− exothermic / + endothermic) and exact unit: ΔH = −57.3 kJ mol⁻¹."
    },
    {
      cat: "Redoks & Termokimia§§Redox & Thermochemistry",
      topic: "Jisim Larutan dalam Q = mcθ§§Mass of Solution in Q = mcθ",
      wrong: "Gunakan jisim pepejal Zn (cth 5 g) sebagai m dalam Q = mcθ.§§Using the mass of solid Zn (e.g. 5 g) as m in Q = mcθ.",
      right: "m ialah JISIM LARUTAN AKUEUS (1 cm³ = 1 g). Contoh: 50 cm³ CuSO₄ → m = 50 g!§§m is the MASS OF THE AQUEOUS SOLUTION (1 cm³ = 1 g). Example: 50 cm³ of CuSO₄ → m = 50 g!"
    },
    {
      cat: "Organik & Kertas 3§§Organic & Paper 3",
      topic: "Ujian Bezakan Alkana vs Alkena§§Test to Distinguish Alkane vs Alkene",
      wrong: "Alkena bertindak balas dengan air bromin menjadi jernih.§§Alkene reacts with bromine water to become clear.",
      right: "Alkena MENYAHWARNAKAN warna PERANG air bromin kepada TIDAK BERWARNA (jangan tulis 'jernih'!).§§Alkene DECOLOURISES BROWN bromine water to COLOURLESS (never write 'clear'!)."
    },
    {
      cat: "Organik & Kertas 3§§Organic & Paper 3",
      topic: "Penamaan Ester§§Naming of Esters",
      wrong: "Etanol + Asid propanoik → Propil etanoat.§§Ethanol + Propanoic acid → Propyl ethanoate.",
      right: "Nama alkohol jadi bahagian depan (-il), asid karboksilik jadi belakang (-oat) → ETIL PROPANOAT.§§The alcohol name forms the first part (-yl), carboxylic acid forms the second part (-oate) → ETHYL PROPANOATE."
    },
    {
      cat: "Organik & Kertas 3§§Organic & Paper 3",
      topic: "Tempat Perpuluhan Kertas 3§§Decimal Places in Paper 3",
      wrong: "Buret tulis 24.5 cm³; termometer tulis 31 °C.§§Writing burette reading as 24.5 cm³; thermometer as 31 °C.",
      right: "Buret WAJIB 2 tempat perpuluhan (24.50 cm³); Termometer & Jam randik WAJIB 1 tempat perpuluhan (31.0 °C, 25.0 s) secara seragam!§§Burette MUST be 2 decimal places (24.50 cm³); Thermometer & Stopwatch MUST be 1 decimal place (31.0 °C, 25.0 s) consistently!"
    },
    {
      cat: "Organik & Kertas 3§§Organic & Paper 3",
      topic: "Definisi Secara Operasi (DSO)§§Operational Definition",
      wrong: "Kadar tindak balas ialah kelajuan gas terhasil.§§Rate of reaction is the speed at which gas is produced.",
      right: "Nyatakan APA YANG DILAKUKAN + APA YANG DIPERHATIKAN/DIUKUR. Contoh: Masa yang diambil untuk tanda 'X' tidak kelihatan apabila asid ditambah kepada larutan natrium tiosulfat.§§State WHAT IS DONE + WHAT IS OBSERVED/MEASURED. Example: The time taken for the 'X' mark to disappear from view when acid is added to sodium thiosulphate solution."
    }
  ];

  let trapCatFilter = "SEMUA";

  function renderExaminerTrapsRef(bodyEl) {
    const cats = ["SEMUA", ...new Set(EXAMINER_TRAPS.map((t) => t.cat))];
    const list = trapCatFilter === "SEMUA" ? EXAMINER_TRAPS : EXAMINER_TRAPS.filter((t) => t.cat === trapCatFilter);

    bodyEl.innerHTML = `
      <div class="tip-box">
        <span class="bi-bm-block"><strong>Rahsia Skor A+ SPM:</strong> Ramai calon kehilangan 10–15 markah bukan kerana tidak tahu jawapan, tetapi kerana <strong>terlepas kata kunci rasmi skema pemeriksa</strong>. Semak 24 perangkap utama ini sebelum masuk dewan!</span>
        <span class="bi-en-block"><strong>Secret to Scoring A+ in SPM:</strong> Many candidates lose 10–15 marks not because they don't know the answer, but because they <strong>miss official marking scheme keywords</strong>. Review these 24 key traps before entering the exam hall!</span>
      </div>
      <div class="btn-row">
        ${cats.map((c) => `<button type="button" data-trap-cat="${escapeHtml(c)}" class="btn btn-sm ${c === trapCatFilter ? "btn-brand" : "btn-light"} trap-cat-btn">${c === "SEMUA" ? biInline("SEMUA§§ALL", true) : biInline(c, true)}</button>`).join("")}
      </div>
      <div class="note-table-wrap">
        <table class="note-table">
          <thead>
            <tr>
              <th style="width:20%;">${biPair("Topik", "Topic")}</th>
              <th style="width:38%;">${biPair("❌ Jangan Tulis (0 Markah / Ditolak)", "Do Not Write (0 Marks / Rejected)")}</th>
              <th style="width:42%;">${biPair("✅ Tulis Kata Kunci Skema Penuh", "Write Full Marking Scheme Keywords")}</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map(
                (t) => `
              <tr>
                <td><strong>${biHtml(t.topic)}</strong><small class="muted-text" style="display:block;margin-top:0.2rem;">${biInline(t.cat, true)}</small></td>
                <td class="trap-bad">${biHtml(t.wrong)}</td>
                <td class="trap-good">${biHtml(t.right)}</td>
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

  /* ==================== 3. KAD LAPORAN PRESTASI & DIAGNOSTIK 13 BAB (PBD TP1–TP6) ==================== */
  function getPbdFallback(pct) {
    if (window.KIMIA_KSSM && typeof window.KIMIA_KSSM.getPbdBand === "function") {
      return window.KIMIA_KSSM.getPbdBand(pct);
    }
    const s = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    if (s <= 39) return { band: "TP1 - TP2", exact: s < 20 ? "TP1" : "TP2", shortLabel: "Pemulihan / Klinik Asas§§Remedial / Basic Clinic", actionText: "", tier: "low", pillClass: "pill-pink", badgeClass: "tp-badge-low" };
    if (s <= 69) return { band: "TP3 - TP4", exact: s < 55 ? "TP3" : "TP4", shortLabel: "Pengukuhan & Aplikasi§§Reinforcement & Application", actionText: "", tier: "mid", pillClass: "pill-amber", badgeClass: "tp-badge-mid" };
    return { band: "TP5 - TP6", exact: s < 85 ? "TP5" : "TP6", shortLabel: "Pengayaan & KBAT§§Enrichment & HOTS", actionText: "", tier: "high", pillClass: "pill-lime", badgeClass: "tp-badge-high" };
  }

  function getInterventionFallback(chId) {
    if (window.KIMIA_KSSM && typeof window.KIMIA_KSSM.getChapterClinicIntervention === "function") {
      return window.KIMIA_KSSM.getChapterClinicIntervention(chId);
    }
    return { tab: "asas", topic: "Klinik Asas & Misi Lulus§§Basic Clinic & Pass Mission" };
  }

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
      const tp = getPbdFallback(mastery);
      const intervention = getInterventionFallback(ch.id);

      return {
        ch,
        readNotes, totalNotes: chNotes.length,
        doneAmali, totalAmali: chAmali.length,
        ansQuests, corQuests, totalQuests: chQuests.length,
        mastery,
        tp,
        intervention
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
    const pointMarkWeight = (pt) => {
      const m = String(pt || "").match(/\((\d+)m\)/);
      return m ? +m[1] : 1;
    };
    let k2Total = 0, k2Earned = 0;
    spmBank.kertas2.forEach((q) => q.parts.forEach((p) => { k2Total += p.marks; p.points.forEach((pt, pi) => { if (state.spmK2Checks[`${p.id}-${pi}`]) k2Earned += pointMarkWeight(pt); }); }));
    let k3Total = 0, k3Earned = 0;
    spmBank.kertas3.forEach((q) => q.parts.forEach((p) => { k3Total += p.marks; p.points.forEach((pt, pi) => { if (state.spmK3Checks[`${p.id}-${pi}`]) k3Earned += pointMarkWeight(pt); }); }));

    const clinicScore = window.KIMIA_CLINIC ? window.KIMIA_CLINIC.getScore(state.clinicQuizAnswers) : 0;
    const clinicTotal = window.KIMIA_CLINIC ? window.KIMIA_CLINIC.TOTAL_DRILLS : 15;
    const clinicCardsKnown = Object.keys(state.clinicCardsKnown || {}).length;
    const clinicPlanDone = Object.keys(state.clinicPlanChecks || {}).length;
    const clinicCompletionPct = Math.min(
      100,
      Math.round(((clinicScore / Math.max(1, clinicTotal)) * 0.6 + (clinicCardsKnown / 15) * 0.25 + (clinicPlanDone / 7) * 0.15) * 100)
    );

    // Gabungan skor PBD berdasarkan pencapaian kuiz/bab & penyelesaian Klinik Asas
    const overallPbdPct = Math.round(overallMastery * 0.75 + clinicCompletionPct * 0.25);
    const pbd = getPbdFallback(overallPbdPct);
    const weakest = [...rows].sort((a, b) => a.mastery - b.mastery).slice(0, 3);

    return {
      rows, overallMastery, overallPbdPct, pbd,
      totalNotes, readNotes, totalAmali, doneAmali,
      totalQuiz, corQuiz, k1Total, k1Cor, k2Total, k2Earned, k3Total, k3Earned,
      clinicScore, clinicTotal, clinicCompletionPct, weakest
    };
  }

  function openPrintableDiagnostic(diag) {
    const grade = getSpmGrade(diag.overallPbdPct);
    const pbd = diag.pbd || getPbdFallback(diag.overallPbdPct);
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8"><title>Kad Laporan Prestasi &amp; PBD Kimia SPM</title>
      <style>
        body{font-family:'Segoe UI',Arial,sans-serif;max-width:840px;margin:20px auto;padding:0 18px;color:#0f172a;line-height:1.5;}
        h1{color:#1e3a8a;margin:0 0 4px;font-size:1.35rem;}
        .bi-bm,.bi-bm-inline{display:inline;}
        .bi-en{display:block;font-style:italic;font-weight:400;font-size:0.86em;color:#475569;margin-top:0.1rem;}
        .bi-en-inline{font-style:italic;font-weight:400;font-size:0.9em;color:#475569;}
        .bi-sep{opacity:0.45;font-style:normal;margin:0 0.12em;}
        .meta{display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f8fafc;border:1px solid #cbd5e1;padding:10px 14px;border-radius:8px;margin:12px 0;font-size:0.9rem;}
        .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0;}
        .kpi{border:1px solid #cbd5e1;border-radius:8px;padding:10px;text-align:center;}
        .kpi strong{display:block;font-size:1.15rem;color:#1d4ed8;}
        table{width:100%;border-collapse:collapse;font-size:0.84rem;margin-top:10px;}
        th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left;vertical-align:top;}
        th{background:#eff6ff;color:#1e3a8a;}
        .sig{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:26px;font-size:0.86rem;}
        .btn{background:#1d4ed8;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:700;cursor:pointer;float:right;}
        @media print{.btn{display:none;}}
      </style></head><body>
      <button class="btn" onclick="window.print()">🖨 ${biPair("Cetak / Simpan PDF", "Print / Save PDF", true, true)}</button>
      <h1>${biPair("Kad Laporan Prestasi, Diagnostik & PBD Kimia SPM (4541)", "SPM Chemistry (4541) Performance, Diagnostic & PBD Report Card")}</h1>
      <p style="margin:0;color:#475569;">${biPair("Mutiara ChemLab • Panitia Kimia SMK Mutiara, Labuan — Analisis Penguasaan 13 Bab & Tahap Penguasaan PBD (TP1–TP6)", "Mutiara ChemLab • Chemistry Panel SMK Mutiara, Labuan — 13-Chapter Mastery & PBD Band Analysis (TP1–TP6)")}</p>
      <div class="meta">
        <div><strong>${biPair("Nama Pelajar", "Student Name", true, true)}:</strong> ___________________________</div>
        <div><strong>${biPair("Tingkatan / Kelas", "Form / Class", true, true)}:</strong> __________________</div>
        <div><strong>${biPair("Tarikh Cetakan", "Print Date", true, true)}:</strong> ${new Date().toLocaleDateString("ms-MY")}</div>
        <div><strong>${biPair("Anggaran PBD & Gred", "Estimated PBD & Grade", true, true)}:</strong> <strong>${pbd.band} (${diag.overallPbdPct}%) &bull; Gred ${grade.g}</strong></div>
      </div>
      <div class="kpis">
        <div class="kpi"><small>${biPair("Anggaran PBD", "Estimated PBD")}</small><strong>${pbd.band}</strong><small>${biInline(pbd.shortLabel, true)}</small></div>
        <div class="kpi"><small>${biPair("Nota & Amali", "Notes & Labs")}</small><strong>${diag.readNotes}/${diag.totalNotes} &bull; ${diag.doneAmali}/${diag.totalAmali}</strong></div>
        <div class="kpi"><small>${biPair("Kuiz Topikal Betul", "Topical Quiz Correct")}</small><strong>${diag.corQuiz} / ${diag.totalQuiz}</strong></div>
        <div class="kpi"><small>${biPair("Klinik Asas & K1 SPM", "Basic Clinic & SPM P1")}</small><strong>${diag.clinicScore}/${diag.clinicTotal} (${diag.clinicCompletionPct}%) &bull; ${diag.k1Cor}/${diag.k1Total}</strong></div>
      </div>
      <p><strong>${biPair("Keutamaan Ulang Kaji (3 Bab Paling Lemah)", "Revision Priority (3 Weakest Chapters)", true, true)}:</strong> ${diag.weakest.map((r) => `T${r.ch.form} Bab ${r.ch.code} ${biInline(r.ch.title, true)} (${r.mastery}% • ${r.tp.band})`).join(" | ")}</p>
      <table>
        <thead><tr><th>${biPair("Bab", "Ch")}</th><th>${biPair("Tajuk", "Title")}</th><th>${biPair("Nota", "Notes")}</th><th>${biPair("Amali", "Practicals")}</th><th>${biPair("Kuiz Betul", "Quiz Correct")}</th><th>${biPair("Penguasaan & PBD", "Mastery & PBD")}</th></tr></thead>
        <tbody>
          ${diag.rows.map((r) => `<tr><td><strong>T${r.ch.form} B${r.ch.code}</strong></td><td>${biHtml(r.ch.title)}</td><td>${r.readNotes}/${r.totalNotes}</td><td>${r.doneAmali}/${r.totalAmali}</td><td>${r.corQuests}/${r.totalQuests}</td><td><strong>${r.mastery}% (${r.tp.band})</strong></td></tr>`).join("")}
        </tbody>
      </table>
      <div class="sig">
        <div>${biPair("Disemak oleh Guru Kimia:", "Checked by Chemistry Teacher:")}<br/><br/>____________________________<br/>${biPair("Tarikh", "Date", true, true)}:</div>
        <div>${biPair("Disahkan oleh Ibu Bapa / Penjaga:", "Verified by Parent / Guardian:")}<br/><br/>____________________________<br/>${biPair("Tarikh", "Date", true, true)}:</div>
      </div>
      </body></html>`);
    w.document.close();
  }

  function renderDiagnosticView(container, state, chapters, spmBank, onJumpChapter, onOpenTraps, onOpenClinic) {
    const diag = computeDiagnostics(state, chapters, spmBank);
    const pbd = diag.pbd;
    const grade = getSpmGrade(diag.overallPbdPct);
    const primaryWeak = diag.weakest[0];
    const primaryInt = primaryWeak ? primaryWeak.intervention : getInterventionFallback("T4-B2");

    container.innerHTML = `
      <section class="chapter-hero" style="background:linear-gradient(135deg,#0f172a 0%,#312e81 55%,#1d4ed8 100%);">
        <div class="chapter-hero-main">
          <div class="badge-row">
            <span class="hero-pill pill-lime">${biPair("DIAGNOSTIK & PBD 13 BAB KSSM", "13-CHAPTER KSSM DIAGNOSTICS & PBD", true, true)}</span>
            <span class="hero-pill ${pbd.pillClass}">${biPair("ANGGARAN PBD", "ESTIMATED PBD", true, true)}: ${pbd.band} (${biInline(pbd.shortLabel, true)})</span>
            <span class="hero-pill pill-white">${biPair("GRED SPM", "SPM GRADE", true, true)}: ${grade.g}</span>
          </div>
          <h1 class="chapter-title" style="margin-top:0.4rem;">${biPair("📊 Kad Laporan Prestasi & Tahap Penguasaan PBD (TP1–TP6)", "Student Performance & PBD Mastery Report Card (TP1–TP6)")}</h1>
          <p class="chapter-desc">${biPair(
            "Pantau anggaran Tahap Penguasaan PBD (TP1 hingga TP6) berdasarkan pencapaian skor kuiz dan penyelesaian Klinik Asas, lengkap dengan cadangan intervensi automatik bagi setiap bab.",
            "Track estimated PBD Mastery Level (TP1 to TP6) based on quiz scores and Basic Clinic completion, with automatic intervention recommendations for every chapter."
          )}</p>
        </div>
        <div class="btn-row">
          <button id="diagPrintBtn" class="btn btn-lime" type="button">🖨 ${biPair("Cetak Kad Laporan", "Print Report Card", true, true)}</button>
          <button id="diagTrapsBtn" class="btn btn-light btn-sm" type="button">⚠️ ${biPair("Semak 24 Perangkap Skema", "Review 24 Examiner Traps", true, true)}</button>
        </div>
      </section>

      <div class="grid-4">
        <div class="card" style="text-align:center;padding:1rem;">
          <small class="muted-text">${biPair("ANGGARAN TAHAP PENGUASAAN PBD", "ESTIMATED PBD MASTERY LEVEL")}</small>
          <strong style="display:block;font-size:1.55rem;color:var(--brand-600);margin:0.2rem 0;">${pbd.band} <span style="font-size:0.95rem;opacity:0.85;">(${diag.overallPbdPct}%)</span></strong>
          <span class="tp-pill ${pbd.badgeClass}">${biInline(pbd.shortLabel, true)}</span>
        </div>
        <div class="card" style="text-align:center;padding:1rem;">
          <small class="muted-text">${biPair("NOTA & AMALI WAJIB", "NOTES & COMPULSORY PRACTICALS")}</small>
          <strong style="display:block;font-size:1.35rem;margin:0.25rem 0;">${diag.readNotes}/${diag.totalNotes} ${biPair("Nota", "Notes", true, true)}</strong>
          <span class="sp-chip soft">${diag.doneAmali}/${diag.totalAmali} ${biPair("Amali Selesai", "Practicals Done", true, true)}</span>
        </div>
        <div class="card" style="text-align:center;padding:1rem;">
          <small class="muted-text">${biPair("KUIZ TOPIKAL & KLINIK ASAS", "TOPICAL QUIZ & BASIC CLINIC")}</small>
          <strong style="display:block;font-size:1.35rem;margin:0.25rem 0;">${diag.corQuiz}/${diag.totalQuiz} ${biPair("Betul", "Correct", true, true)}</strong>
          <span class="sp-chip soft">${biPair("Klinik Asas", "Basic Clinic", true, true)}: ${diag.clinicScore}/${diag.clinicTotal} (${diag.clinicCompletionPct}%)</span>
        </div>
        <div class="card" style="text-align:center;padding:1rem;">
          <small class="muted-text">${biPair("BANK SPM (K1 / K2 / K3)", "SPM BANK (P1 / P2 / P3)")}</small>
          <strong style="display:block;font-size:1.25rem;margin:0.25rem 0;">K1/P1: ${diag.k1Cor}/${diag.k1Total}</strong>
          <span class="sp-chip soft">K2/P2: ${diag.k2Earned}/${diag.k2Total}m &bull; K3/P3: ${diag.k3Earned}/${diag.k3Total}m</span>
        </div>
      </div>

      <!-- Kad Pemetaan PBD TP1-TP6 & Intervensi Automatik -->
      <div class="card stack-sm pbd-mapping-card">
        <div class="card-header" style="margin-bottom:0;">
          <div>
            <span class="sp-chip">${biPair("PEMETAAN PBD KSSM KIMIA", "KSSM CHEMISTRY PBD MAPPING", true, true)}</span>
            <h3 style="margin-top:0.35rem;">${biPair("Skala Tahap Penguasaan (TP1 – TP6) & Cadangan Intervensi Automatik", "Mastery Level Scale (TP1 – TP6) & Automatic Intervention Plan")}</h3>
          </div>
          <span class="tp-pill ${pbd.badgeClass}">${biPair("Tahap Semasa", "Current Level", true, true)}: ${pbd.band}</span>
        </div>
        <div class="pbd-tier-grid">
          <div class="pbd-tier-tile tier-low ${pbd.tier === "low" ? "is-active" : ""}">
            <div class="pbd-tier-head"><strong>TP1 – TP2</strong><span>0% – 39%</span></div>
            <div class="pbd-tier-name">${biInline("Pemulihan / Klinik Asas§§Remedial / Basic Clinic", true)}</div>
            <small>${biHtml("Fokus pada 5 batu asas, kad imbas formula/ion dan latihan berpandu Misi Lulus.§§Focus on 5 core pillars, formula/ion flashcards and guided Pass Mission drills.")}</small>
          </div>
          <div class="pbd-tier-tile tier-mid ${pbd.tier === "mid" ? "is-active" : ""}">
            <div class="pbd-tier-head"><strong>TP3 – TP4</strong><span>40% – 69%</span></div>
            <div class="pbd-tier-name">${biInline("Pengukuhan & Aplikasi§§Reinforcement & Application", true)}</div>
            <small>${biHtml("Kukuhkan persamaan kimia, pengiraan mol/pH/ΔH dan lengkapkan simulasi 46 Amali Wajib.§§Strengthen chemical equations, mole/pH/ΔH calculations and 46 3D Compulsory Labs.")}</small>
          </div>
          <div class="pbd-tier-tile tier-high ${pbd.tier === "high" ? "is-active" : ""}">
            <div class="pbd-tier-head"><strong>TP5 – TP6</strong><span>70% – 100%</span></div>
            <div class="pbd-tier-name">${biInline("Pengayaan & KBAT§§Enrichment & HOTS", true)}</div>
            <small>${biHtml("Kuasai soalan KBAT Kertas 2/3, reka bentuk eksperimen dan 24 perangkap kata kunci SPM.§§Master Paper 2/3 HOTS questions, experimental design and 24 SPM keyword traps.")}</small>
          </div>
        </div>
        <div class="pbd-intervention-banner tier-${pbd.tier}">
          <div class="pbd-int-body">
            <strong>${pbd.tier === "low" ? "🆘 " : pbd.tier === "mid" ? "🧭 " : "🏆 "}${biPair("Cadangan Intervensi Automatik", "Automatic Intervention Recommendation", true, true)} (${pbd.band})</strong>
            <p>${biHtml(pbd.actionText)}</p>
            ${pbd.tier === "low" && primaryWeak ? `<p class="muted-text" style="font-size:0.82rem;margin-top:0.2rem;">${biPair("Topik Klinik Asas Disyorkan", "Recommended Basic Clinic Topic", true, true)}: <strong>${biInline(primaryInt.topic, true)}</strong></p>` : ""}
          </div>
          <div class="btn-row">
            ${
              pbd.tier === "low"
                ? `<button type="button" id="diagAutoClinicBtn" data-clinic-tab="${primaryInt.tab}" class="btn btn-brand btn-sm">🆘 ${biPair("Buka Topik Klinik Asas Berkaitan", "Open Related Basic Clinic Topic", true, true)} &rarr;</button>`
                : pbd.tier === "mid"
                  ? `<button type="button" data-diag-ch="${primaryWeak ? primaryWeak.ch.id : "T4-B2"}" class="btn btn-brand btn-sm diag-jump-btn">🧪 ${biPair("Kukuhkan Bab Keutamaan", "Reinforce Priority Chapter", true, true)} &rarr;</button>`
                  : `<button type="button" id="diagAutoTrapsBtn" class="btn btn-lime btn-sm">⚠️ ${biPair("Cabaran KBAT & 24 Perangkap Skema", "HOTS & 24 Examiner Traps", true, true)} &rarr;</button>`
            }
          </div>
        </div>
      </div>

      <div class="card stack-sm">
        <div class="card-header" style="margin-bottom:0;">
          <div>
            <span class="hero-pill pill-pink">${biPair("KEUTAMAAN ULANG KAJI SEGERA", "URGENT REVISION PRIORITY", true, true)}</span>
            <h3 style="margin-top:0.35rem;">${biPair("3 Bab Paling Lemah Anda Sekarang", "Your 3 Weakest Chapters Right Now")}</h3>
          </div>
          ${diag.overallPbdPct < 40 ? `<button id="diagClinicJump" class="btn btn-brand btn-sm" type="button">🆘 ${biPair("Masuk Klinik Asas Dahulu", "Enter Basic Clinic First", true, true)} &rarr;</button>` : ""}
        </div>
        <div class="grid-3">
          ${diag.weakest
            .map(
              (r) => `
            <div class="info-tile" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.55rem;">
              <div>
                <div class="btn-row" style="margin-bottom:0.3rem;">
                  <span class="sp-chip">${biPair(`T${r.ch.form} Bab ${r.ch.code}`, `F${r.ch.form} Ch ${r.ch.code}`, true, true)}</span>
                  <span class="tp-pill ${r.tp.badgeClass}">${r.tp.band} &bull; ${r.mastery}%</span>
                </div>
                <strong>${biHtml(r.ch.title)}</strong>
                <p class="muted-text" style="font-size:0.8rem;margin-top:0.2rem;">${biPair("Nota", "Notes", true, true)}: ${r.readNotes}/${r.totalNotes} &bull; ${biPair("Kuiz", "Quiz", true, true)}: ${r.corQuests}/${r.totalQuests} &bull; ${biPair("Amali", "Practicals", true, true)}: ${r.doneAmali}/${r.totalAmali}</p>
                ${r.tp.tier === "low" ? `<p style="font-size:0.78rem;margin-top:0.35rem;color:var(--brand-600);"><strong>🆘 ${biPair("Intervensi", "Intervention", true, true)}:</strong> ${biInline(r.intervention.topic, true)}</p>` : ""}
              </div>
              <div class="btn-row">
                <button type="button" data-diag-ch="${r.ch.id}" class="btn btn-lime btn-sm diag-jump-btn">${biPair("Ulang Kaji Bab", "Revise Chapter", true, true)} &rarr;</button>
                ${r.tp.tier === "low" ? `<button type="button" data-diag-clinic-tab="${r.intervention.tab}" class="btn btn-light btn-sm diag-clinic-link">🆘 ${biPair("Klinik Asas", "Basic Clinic", true, true)}</button>` : ""}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card stack-sm">
        <h3>${biPair("Analisis Lengkap Kesemua 13 Bab (Tingkatan 4 & Tingkatan 5)", "Complete Analysis of All 13 Chapters (Form 4 & Form 5)")}</h3>
        <div class="note-table-wrap">
          <table class="note-table">
            <thead>
              <tr>
                <th>${biPair("Bab", "Chapter")}</th>
                <th>${biPair("Tajuk", "Title")}</th>
                <th>${biPair("Nota Dibaca", "Notes Read")}</th>
                <th>${biPair("Amali Wajib", "Practicals")}</th>
                <th>${biPair("Kuiz Betul", "Quiz Correct")}</th>
                <th>${biPair("Penguasaan & PBD (TP1–TP6)", "Mastery & PBD (TP1–TP6)")}</th>
                <th>${biPair("Tindakan / Intervensi", "Action / Intervention")}</th>
              </tr>
            </thead>
            <tbody>
              ${diag.rows
                .map((r) => `
                  <tr>
                    <td><strong>T${r.ch.form} B${r.ch.code}</strong></td>
                    <td>${biHtml(r.ch.title)}</td>
                    <td>${r.readNotes} / ${r.totalNotes}</td>
                    <td>${r.doneAmali} / ${r.totalAmali}</td>
                    <td>${r.corQuests} / ${r.totalQuests}</td>
                    <td>
                      <div style="display:flex;align-items:center;gap:0.45rem;min-width:170px;flex-wrap:wrap;">
                        <div class="progress-track" style="flex:1;min-width:60px;height:8px;"><div class="progress-fill" style="width:${Math.max(4, r.mastery)}%;"></div></div>
                        <span class="tp-pill ${r.tp.badgeClass}">${r.tp.band} (${r.mastery}%)</span>
                      </div>
                    </td>
                    <td>
                      <div class="btn-row">
                        <button type="button" data-diag-ch="${r.ch.id}" class="btn btn-light btn-sm diag-jump-btn">${biPair("Buka", "Open", true, true)} &rarr;</button>
                        ${r.tp.tier === "low" ? `<button type="button" data-diag-clinic-tab="${r.intervention.tab}" class="btn btn-brand btn-sm diag-clinic-link" title="${biAttr(r.intervention.topic)}">🆘 ${biPair("Klinik", "Clinic", true, true)}</button>` : ""}
                      </div>
                    </td>
                  </tr>`)
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelector("#diagPrintBtn").addEventListener("click", () => openPrintableDiagnostic(diag));
    container.querySelector("#diagTrapsBtn").addEventListener("click", () => onOpenTraps());
    const autoTraps = container.querySelector("#diagAutoTrapsBtn");
    if (autoTraps) autoTraps.addEventListener("click", () => onOpenTraps());
    const clBtn = container.querySelector("#diagClinicJump");
    if (clBtn) clBtn.addEventListener("click", () => onOpenClinic("asas"));
    const autoClBtn = container.querySelector("#diagAutoClinicBtn");
    if (autoClBtn) autoClBtn.addEventListener("click", () => onOpenClinic(autoClBtn.dataset.clinicTab || "asas"));
    container.querySelectorAll(".diag-clinic-link").forEach((b) => {
      b.addEventListener("click", () => onOpenClinic(b.dataset.diagClinicTab || "asas"));
    });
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
