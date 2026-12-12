/* ==========================================================================
   Mutiara ChemLab — Klinik Asas & Misi Lulus Kimia SPM (Pelajar Pemulihan)
   Direka khas untuk pelajar yang belum menguasai asas (TP1–TP2 → Lulus/Kredit)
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
  const biSub = (bm, en) =>
    window.BI ? window.BI.sub(bm, en) : escapeHtml(en ? `${bm} / ${en}` : bm);
  const biAttr = (str) => (window.BI ? window.BI.attr(str) : escapeHtml(str));

  const FLASHCARDS = [
    {
      id: "fc1",
      front: "Susunan elektron atom Natrium (Nombor proton = 11)?§§Electron arrangement of a Sodium atom (Proton number = 11)?",
      back: "2.8.1 (3 petala = Kala 3; 1 e⁻ valens = Kumpulan 1)§§2.8.1 (3 shells = Period 3; 1 valence e⁻ = Group 1)"
    },
    {
      id: "fc2",
      front: "Susunan elektron atom Klorin (Nombor proton = 17)?§§Electron arrangement of a Chlorine atom (Proton number = 17)?",
      back: "2.8.7 (3 petala = Kala 3; 7 + 10 = Kumpulan 17)§§2.8.7 (3 shells = Period 3; 7 + 10 = Group 17)"
    },
    {
      id: "fc3",
      front: "Apakah cas bagi ion Natrium, Magnesium & Aluminium?§§What are the charges of Sodium, Magnesium & Aluminium ions?",
      back: "Na⁺ (+1), Mg²⁺ (+2), Al³⁺ (+3) — Logam sentiasa MENDERMA elektron (+)§§Na⁺ (+1), Mg²⁺ (+2), Al³⁺ (+3) — Metals always DONATE electrons (+)"
    },
    {
      id: "fc4",
      front: "Apakah formula & cas bagi ion Sulfat, Nitrat & Karbonat?§§What are the formulae & charges of Sulphate, Nitrate & Carbonate ions?",
      back: "Sulfat: SO₄²⁻  |  Nitrat: NO₃⁻  |  Karbonat: CO₃²⁻§§Sulphate: SO₄²⁻  |  Nitrate: NO₃⁻  |  Carbonate: CO₃²⁻"
    },
    {
      id: "fc5",
      front: "Apakah formula & cas bagi ion Hidroksida & Ammonium?§§What are the formulae & charges of Hydroxide & Ammonium ions?",
      back: "Hidroksida: OH⁻ (−1)  |  Ammonium: NH₄⁺ (+1)§§Hydroxide: OH⁻ (−1)  |  Ammonium: NH₄⁺ (+1)"
    },
    {
      id: "fc6",
      front: "Apakah formula kimia bagi Magnesium Klorida (Mg²⁺ + Cl⁻)?§§What is the chemical formula of Magnesium Chloride (Mg²⁺ + Cl⁻)?",
      back: "MgCl₂ (Silang nombor 2 dan 1 tanpa tanda cas)§§MgCl₂ (Cross the numbers 2 and 1 without the charge signs)"
    },
    {
      id: "fc7",
      front: "Apakah formula kimia bagi Aluminium Oksida (Al³⁺ + O²⁻)?§§What is the chemical formula of Aluminium Oxide (Al³⁺ + O²⁻)?",
      back: "Al₂O₃ (Silang 3 dan 2 → Al₂O₃)§§Al₂O₃ (Cross 3 and 2 → Al₂O₃)"
    },
    {
      id: "fc8",
      front: "Apakah maksud Isotop (Kata kunci markah penuh)?§§What is the meaning of Isotopes (Full-marks keywords)?",
      back: "Atom-atom bagi unsur SAMA yang mempunyai bilangan PROTON sama tetapi bilangan NEUTRON berbeza.§§Atoms of the SAME element with the same number of PROTONS but different numbers of NEUTRONS."
    },
    {
      id: "fc9",
      front: "Apakah 3 rumus Mol paling asas wajib hafal?§§What are the 3 most basic Mole formulae you must memorise?",
      back: "1) n = Jisim ÷ Jisim molar§§1) n = Mass ÷ Molar mass\n2) n = MV ÷ 1000§§2) n = MV ÷ 1000\n3) n = Isi padu gas ÷ 24 dm³ (bilik)§§3) n = Volume of gas ÷ 24 dm³ (room conditions)"
    },
    {
      id: "fc10",
      front: "Mengapa leburan PbBr₂ (sebatian ion) mengkonduksi elektrik?§§Why does molten PbBr₂ (ionic compound) conduct electricity?",
      back: "Kerana mengandungi ION-ION YANG BEBAS BERGERAK (JANGAN tulis elektron bebas!).§§Because it contains FREELY MOVING IONS (DO NOT write free electrons!)."
    },
    {
      id: "fc11",
      front: "Apakah formula hafalan keterlarutan garam (NO ANaK)?§§What is the memory formula for salt solubility (NO ANaK)?",
      back: "Semua garam Nitrat (NO₃⁻), Ammonium (NH₄⁺), Natrium (Na⁺) & Kalium (K⁺) LARUT dalam air!§§All Nitrate (NO₃⁻), Ammonium (NH₄⁺), Sodium (Na⁺) & Potassium (K⁺) salts are SOLUBLE in water!"
    },
    {
      id: "fc12",
      front: "Apakah warna baki ZnO, PbO dan CuO semasa panas & sejuk?§§What are the colours of ZnO, PbO and CuO residues when hot & cold?",
      back: "ZnO: Kuning panas / Putih sejuk§§ZnO: Yellow when hot / White when cold\nPbO: Perang panas / Kuning sejuk§§PbO: Brown when hot / Yellow when cold\nCuO: Hitam§§CuO: Black"
    },
    {
      id: "fc13",
      front: "Bagaimana menguji gas H₂, O₂ dan CO₂?§§How to test for H₂, O₂ and CO₂ gases?",
      back: "H₂: Kayu uji bernyala → bunyi 'POP'§§H₂: Lighted wooden splinter → 'POP' sound\nO₂: Kayu uji berbara → menyala semula§§O₂: Glowing wooden splinter → relights\nCO₂: Air kapur → keruh§§CO₂: Limewater → turns cloudy/chalky"
    },
    {
      id: "fc14",
      front: "Mengapa aloi (gangsa) lebih keras daripada logam tulen (kuprum)?§§Why is an alloy (bronze) harder than a pure metal (copper)?",
      back: "Atom asing berlainan saiz mengganggu susunan teratur dan menghalang lapisan atom menggelongsor.§§Foreign atoms of different sizes disrupt the orderly arrangement and prevent layers of atoms from sliding over one another."
    },
    {
      id: "fc15",
      front: "Bezakan Eksotermik vs Endotermik (1 ayat mudah)?§§Differentiate Exothermic vs Endothermic (1 simple sentence)?",
      back: "Eksotermik: BEBASKAN haba, suhu NAIK, ΔH negatif (−).§§Exothermic: RELEASES heat, temperature RISES, ΔH negative (−).\nEndotermik: SERAP haba, suhu TURUN, ΔH positif (+).§§Endothermic: ABSORBS heat, temperature DROPS, ΔH positive (+)."
    }
  ];

  const BALANCING_EXERCISES = [
    {
      id: "b1",
      title: "1. Logam + Asid§§1. Metal + Acid",
      parts: ["Mg", "HCl", "MgCl₂", "H₂"],
      ans: [1, 2, 1, 1],
      atoms: (c) => [
        { sym: "Mg", l: c[0], r: c[2] },
        { sym: "H", l: c[1], r: 2 * c[3] },
        { sym: "Cl", l: c[1], r: 2 * c[2] }
      ]
    },
    {
      id: "b2",
      title: "2. Pembakaran Magnesium§§2. Combustion of Magnesium",
      parts: ["Mg", "O₂", "MgO"],
      ans: [2, 1, 2],
      atoms: (c) => [
        { sym: "Mg", l: c[0], r: c[2] },
        { sym: "O", l: 2 * c[1], r: c[2] }
      ]
    },
    {
      id: "b3",
      title: "3. Natrium + Air (Kumpulan 1)§§3. Sodium + Water (Group 1)",
      parts: ["Na", "H₂O", "NaOH", "H₂"],
      ans: [2, 2, 2, 1],
      atoms: (c) => [
        { sym: "Na", l: c[0], r: c[2] },
        { sym: "H", l: 2 * c[1], r: c[2] + 2 * c[3] },
        { sym: "O", l: c[1], r: c[2] }
      ]
    },
    {
      id: "b4",
      title: "4. Peneutralan Asid Sulfurik + NaOH§§4. Neutralisation of Sulphuric Acid + NaOH",
      parts: ["H₂SO₄", "NaOH", "Na₂SO₄", "H₂O"],
      ans: [1, 2, 1, 2],
      atoms: (c) => [
        { sym: "H", l: 2 * c[0] + c[1], r: 2 * c[3] },
        { sym: "S", l: c[0], r: c[2] },
        { sym: "Na", l: c[1], r: 2 * c[2] },
        { sym: "O", l: 4 * c[0] + c[1], r: 4 * c[2] + c[3] }
      ]
    },
    {
      id: "b5",
      title: "5. Asid + Karbonat Logam§§5. Acid + Metal Carbonate",
      parts: ["CaCO₃", "HCl", "CaCl₂", "H₂O", "CO₂"],
      ans: [1, 2, 1, 1, 1],
      atoms: (c) => [
        { sym: "Ca", l: c[0], r: c[2] },
        { sym: "C", l: c[0], r: c[4] },
        { sym: "H", l: c[1], r: 2 * c[3] },
        { sym: "Cl", l: c[1], r: 2 * c[2] },
        { sym: "O", l: 3 * c[0], r: c[3] + 2 * c[4] }
      ]
    },
    {
      id: "b6",
      title: "6. Pemendakan Plumbum(II) Iodida§§6. Precipitation of Lead(II) Iodide",
      parts: ["Pb(NO₃)₂", "KI", "PbI₂", "KNO₃"],
      ans: [1, 2, 1, 2],
      atoms: (c) => [
        { sym: "Pb", l: c[0], r: c[2] },
        { sym: "K", l: c[1], r: c[3] },
        { sym: "I", l: c[1], r: 2 * c[2] },
        { sym: "NO₃", l: 2 * c[0], r: c[3] }
      ]
    }
  ];

  const BASIC_DRILLS = [
    {
      id: "bd1",
      topic: "Asas Atom§§Atomic Basics",
      q: "Suatu atom neutral mempunyai 12 proton. Berapakah bilangan elektronnya?§§A neutral atom has 12 protons. What is its number of electrons?",
      hint: "Dalam atom neutral, bilangan elektron SENTIASA SAMA dengan bilangan proton.§§In a neutral atom, the number of electrons is ALWAYS EQUAL to the number of protons.",
      options: ["6", "10", "12", "24"],
      ans: 2,
      exp: "Tahniah! Atom neutral mempunyai bilangan elektron = bilangan proton = 12.§§Well done! A neutral atom has number of electrons = number of protons = 12."
    },
    {
      id: "bd2",
      topic: "Susunan Elektron§§Electron Arrangement",
      q: "Nombor proton bagi magnesium ialah 12. Apakah susunan elektron bagi atom magnesium?§§The proton number of magnesium is 12. What is the electron arrangement of a magnesium atom?",
      hint: "Petala 1 muat 2 elektron, Petala 2 muat 8 elektron, baki masuk Petala 3 (2 + 8 + ? = 12).§§Shell 1 holds 2 electrons, Shell 2 holds 8 electrons, and the remainder goes into Shell 3 (2 + 8 + ? = 12).",
      options: ["2.8.2", "2.8.1", "2.6.4", "2.2.8"],
      ans: 0,
      exp: "Tepat! 2 + 8 + 2 = 12 → Susunan elektron Mg ialah 2.8.2.§§Spot on! 2 + 8 + 2 = 12 → The electron arrangement of Mg is 2.8.2."
    },
    {
      id: "bd3",
      topic: "Kumpulan & Kala§§Group & Period",
      q: "Atom X mempunyai susunan elektron 2.8.1. Di Kumpulan dan Kala manakah unsur X berada?§§Atom X has an electron arrangement of 2.8.1. In which Group and Period is element X located?",
      hint: "Kala = bilangan nombor/petala (ada 3 petala). Kumpulan = nombor terakhir (1).§§Period = number of shells (3 shells). Group = last number (1).",
      options: [
        "Kumpulan 3, Kala 1§§Group 3, Period 1",
        "Kumpulan 1, Kala 3§§Group 1, Period 3",
        "Kumpulan 11, Kala 3§§Group 11, Period 3",
        "Kumpulan 1, Kala 2§§Group 1, Period 2"
      ],
      ans: 1,
      exp: "Bagus! Ada 3 petala (Kala 3) dan 1 elektron valens (Kumpulan 1).§§Good job! It has 3 shells (Period 3) and 1 valence electron (Group 1)."
    },
    {
      id: "bd4",
      topic: "Isotop§§Isotopes",
      q: "Atom P (6p, 6n) dan Atom Q (6p, 8n) ialah isotop kerana mempunyai...§§Atom P (6p, 6n) and Atom Q (6p, 8n) are isotopes because they have...",
      hint: "Lihat nombor 'p' (sama) dan nombor 'n' (berbeza).§§Look at the 'p' number (same) and the 'n' number (different).",
      options: [
        "Bilangan neutron sama, proton berbeza§§Same number of neutrons, different protons",
        "Bilangan proton sama, neutron berbeza§§Same number of protons, different neutrons",
        "Bilangan elektron berbeza§§Different number of electrons",
        "Jisim sama§§Same mass"
      ],
      ans: 1,
      exp: "Betul! Isotop = proton sama (6), neutron berbeza (6 vs 8).§§Correct! Isotopes = same protons (6), different neutrons (6 vs 8)."
    },
    {
      id: "bd5",
      topic: "Kaedah Silang Formula§§Cross-Method Formula",
      q: "Apakah formula kimia sebatian yang terbentuk daripada ion Ca²⁺ dan ion Cl⁻?§§What is the chemical formula of the compound formed from Ca²⁺ ions and Cl⁻ ions?",
      hint: "Silangkan nombor cas sahaja (2 pergi ke Cl, 1 pergi ke Ca).§§Cross only the charge numbers (2 goes to Cl, 1 goes to Ca).",
      options: ["CaCl", "Ca₂Cl", "CaCl₂", "Ca₂Cl₂"],
      ans: 2,
      exp: "Syabas! Silang 2 dan 1 menghasilkan CaCl₂ (kalsium klorida).§§Bravo! Crossing 2 and 1 gives CaCl₂ (calcium chloride)."
    },
    {
      id: "bd6",
      topic: "Hitung JMR§§Calculate RMM",
      q: "Hitungkan Jisim Molekul Relatif (JMR) bagi air, H₂O. [JAR: H = 1, O = 16]§§Calculate the Relative Molecular Mass (RMM) of water, H₂O. [RAM: H = 1, O = 16]",
      hint: "Ada 2 atom H dan 1 atom O → (2 × 1) + 16.§§There are 2 H atoms and 1 O atom → (2 × 1) + 16.",
      options: ["17", "18", "20", "34"],
      ans: 1,
      exp: "Tepat sekali! JMR H₂O = 2(1) + 16 = 18.§§Exactly right! RMM of H₂O = 2(1) + 16 = 18."
    },
    {
      id: "bd7",
      topic: "Mol 1 Langkah§§1-Step Mole",
      q: "Hitungkan bilangan mol bagi 36 g air, H₂O. [JMR H₂O = 18]§§Calculate the number of moles of 36 g of water, H₂O. [RMM of H₂O = 18]",
      hint: "Guna rumus paling asas: Bilangan mol = Jisim ÷ Jisim molar (nilai berangka = JMR).§§Use the most basic formula: Number of moles = Mass ÷ Molar mass (numerical value = RMM).",
      options: ["0.5 mol", "1.0 mol", "2.0 mol", "18.0 mol"],
      ans: 2,
      exp: "Cemerlang! n = 36 ÷ 18 = 2.0 mol.§§Excellent! n = 36 ÷ 18 = 2.0 mol."
    },
    {
      id: "bd8",
      topic: "Ikatan Kimia§§Chemical Bonds",
      q: "Natrium (logam) bertindak balas dengan klorin (bukan logam) membentuk NaCl. Apakah jenis ikatan kimia dalam NaCl?§§Sodium (metal) reacts with chlorine (non-metal) to form NaCl. What type of chemical bond is in NaCl?",
      hint: "Logam + Bukan logam = Ikatan Ion. Bukan logam + Bukan logam = Ikatan Kovalen.§§Metal + Non-metal = Ionic Bond. Non-metal + Non-metal = Covalent Bond.",
      options: [
        "Ikatan ion§§Ionic bond",
        "Ikatan kovalen§§Covalent bond",
        "Ikatan hidrogen§§Hydrogen bond",
        "Ikatan logam§§Metallic bond"
      ],
      ans: 0,
      exp: "Betul! Logam + bukan logam sentiasa membentuk ikatan ion.§§Correct! Metal + non-metal always forms an ionic bond."
    },
    {
      id: "bd9",
      topic: "Asid & Alkali§§Acids & Alkalis",
      q: "Apakah perubahan warna kertas litmus apabila dicelup ke dalam larutan asid?§§What is the colour change of litmus paper when dipped into an acidic solution?",
      hint: "Ingat: ASID → MERAH (Biru tukar Merah).§§Remember: ACID → RED (Blue turns Red).",
      options: [
        "Merah kepada biru§§Red to blue",
        "Biru kepada merah§§Blue to red",
        "Tiada perubahan§§No change",
        "Kuning kepada hijau§§Yellow to green"
      ],
      ans: 1,
      exp: "Tepat! Asid menukarkan kertas litmus biru kepada merah (kerana ada ion H⁺).§§Spot on! Acids turn blue litmus paper red (due to the presence of H⁺ ions)."
    },
    {
      id: "bd10",
      topic: "Ujian Gas Asas§§Basic Gas Tests",
      q: "Gas X mengeruhkan air kapur apabila dialirkan melaluinya. Apakah gas X?§§Gas X turns limewater cloudy when bubbled through it. What is gas X?",
      hint: "Air kapur keruh ialah ujian khas bagi gas daripada tindak balas karbonat!§§Cloudy limewater is the specific test for the gas released from carbonate reactions!",
      options: [
        "Gas hidrogen, H₂§§Hydrogen gas, H₂",
        "Gas oksigen, O₂§§Oxygen gas, O₂",
        "Gas karbon dioksida, CO₂§§Carbon dioxide gas, CO₂",
        "Gas ammonia, NH₃§§Ammonia gas, NH₃"
      ],
      ans: 2,
      exp: "Bagus! Karbon dioksida (CO₂) mengeruhkan air kapur.§§Good! Carbon dioxide (CO₂) turns limewater cloudy."
    },
    {
      id: "bd11",
      topic: "Keterlarutan Garam§§Solubility of Salts",
      q: "Antara garam berikut, yang manakah LARUT dalam air?§§Which of the following salts is SOLUBLE in water?",
      hint: "Ingat formula NO ANaK — semua garam Nitrat, Ammonium, Natrium dan Kalium LARUT!§§Remember the NO ANaK rule — all Nitrate, Ammonium, Sodium and Potassium salts are SOLUBLE!",
      options: [
        "Plumbum(II) sulfat, PbSO₄§§Lead(II) sulphate, PbSO₄",
        "Argentum klorida, AgCl§§Silver chloride, AgCl",
        "Kalsium karbonat, CaCO₃§§Calcium carbonate, CaCO₃",
        "Natrium karbonat, Na₂CO₃§§Sodium carbonate, Na₂CO₃"
      ],
      ans: 3,
      exp: "Syabas! Na₂CO₃ mengandungi natrium (Na⁺ dalam NO ANaK), maka ia larut dalam air.§§Well done! Na₂CO₃ contains sodium (Na⁺ in NO ANaK), so it is soluble in water."
    },
    {
      id: "bd12",
      topic: "Aloi (T4 Bab 8)§§Alloys (F4 Ch 8)",
      q: "Mengapakah gangsa (aloi) lebih keras daripada kuprum tulen?§§Why is bronze (an alloy) harder than pure copper?",
      hint: "Aloi ada atom asing berlainan saiz yang menghalang lapisan atom daripada...§§An alloy has foreign atoms of different sizes that prevent layers of atoms from...",
      options: [
        "Atom gangsa lebih kecil§§Bronze atoms are smaller",
        "Atom asing menghalang lapisan atom logam daripada menggelongsor§§Foreign atoms prevent layers of metal atoms from sliding over one another",
        "Gangsa tidak mengandungi logam§§Bronze does not contain metals",
        "Gangsa mempunyai takat lebur rendah§§Bronze has a low melting point"
      ],
      ans: 1,
      exp: "Markah penuh SPM! Atom asing berlainan saiz menghalang lapisan atom daripada menggelongsor.§§Full SPM marks! Foreign atoms of different sizes prevent layers of atoms from sliding over each other."
    },
    {
      id: "bd13",
      topic: "Sebatian Karbon (T5)§§Carbon Compounds (F5)",
      q: "Antara bahan berikut, yang manakah merupakan hidrokarbon TAK TEPU (ada ikatan ganda dua C=C)?§§Which of the following substances is an UNSATURATED hydrocarbon (has a C=C double bond)?",
      hint: "Nama berakhir dengan '-ena' ialah Alkena (tak tepu). '-ana' ialah Alkana (tepu).§§Names ending in '-ene' ('-ena') are Alkenes (unsaturated). '-ane' ('-ana') are Alkanes (saturated).",
      options: [
        "Metana§§Methane",
        "Etana§§Ethane",
        "Etena§§Ethene",
        "Propana§§Propane"
      ],
      ans: 2,
      exp: "Tepat! Etena (-ena) ialah alkena yang mempunyai ikatan ganda dua C=C.§§Correct! Ethene (-ene) is an alkene that has a C=C double bond."
    },
    {
      id: "bd14",
      topic: "Termokimia (T5)§§Thermochemistry (F5)",
      q: "Apabila pepejal NaOH dilarutkan dalam air, suhu air NAIK daripada 27 °C kepada 34 °C. Apakah jenis tindak balas ini?§§When solid NaOH dissolves in water, the water temperature RISES from 27 °C to 34 °C. What type of reaction is this?",
      hint: "Suhu NAIK bermakna haba dibebaskan ke air (Eksotermik).§§Temperature RISING means heat is released into the water (Exothermic).",
      options: [
        "Tindak balas eksotermik§§Exothermic reaction",
        "Tindak balas endotermik§§Endothermic reaction",
        "Tindak balas pempolimeran§§Polymerisation reaction",
        "Tindak balas penapaian§§Fermentation reaction"
      ],
      ans: 0,
      exp: "Betul! Suhu naik = haba dibebaskan = tindak balas EKSOTERMIK (ΔH negatif).§§Correct! Temperature rises = heat released = EXOTHERMIC reaction (ΔH negative)."
    },
    {
      id: "bd15",
      topic: "Polimer & Lateks (T5)§§Polymers & Latex (F5)",
      q: "Bahan manakah yang ditambah ke dalam lateks segar untuk MENGGUMPALKAN lateks dengan cepat?§§Which substance is added to fresh latex to COAGULATE it rapidly?",
      hint: "Asid menggumpalkan lateks; alkali (ammonia) menghalang penggumpalan.§§Acid coagulates latex; alkali (ammonia) prevents coagulation.",
      options: [
        "Larutan ammonia§§Ammonia solution",
        "Air suling§§Distilled water",
        "Asid etanoik§§Ethanoic acid",
        "Minyak parafin§§Paraffin oil"
      ],
      ans: 2,
      exp: "Cemerlang! Asid etanoik (ion H⁺) meneutralkan cas negatif membran protein dan menggumpalkan lateks.§§Excellent! Ethanoic acid (H⁺ ions) neutralises the negative charges on the protein membrane and coagulates the latex."
    }
  ];

  const PLAN_7_DAYS = [
    {
      id: "d1",
      day: "Hari 1§§Day 1",
      title: "Kuasai Atom & Susunan Elektron (Z = 1–20)§§Master Atoms & Electron Arrangements (Z = 1–20)",
      task: "Fahami p, n, e⁻, tulis susunan elektron (2.8.8.2) & tentukan Kumpulan/Kala. Cuba Simulator Jadual Berkala T4 Bab 4.§§Understand p, n, e⁻, write electron arrangements (2.8.8.2) & determine Group/Period. Try the F4 Ch 4 Periodic Table Simulator.",
      ch: "T4-B2"
    },
    {
      id: "d2",
      day: "Hari 2§§Day 2",
      title: "Hafal 20 Ion Emas & Bina Formula Kimia§§Memorise 20 Golden Ions & Build Chemical Formulae",
      task: "Latih 15 Kad Imbas di Tab 1 & bina 10 formula menggunakan Bengkel Kaedah Silang di Tab 2.§§Practise all 15 Flashcards in Tab 1 & build 10 formulae using the Cross-Method Workshop in Tab 2.",
      ch: "T4-B3"
    },
    {
      id: "d3",
      day: "Hari 3§§Day 3",
      title: "Imbangkan Persamaan & Kira Mol 1 Langkah§§Balance Equations & Calculate 1-Step Moles",
      task: "Selesaikan semua 6 persamaan di Bengkel Tab 2 & cuba Kalkulator Mol (Jisim ↔ Mol).§§Solve all 6 equations in Tab 2 Workshop & try the Mole Calculator (Mass ↔ Moles).",
      ch: "T4-B3"
    },
    {
      id: "d4",
      day: "Hari 4§§Day 4",
      title: "Skor Markah Mudah: Ikatan, Asid & Garam§§Score Easy Marks: Bonding, Acids & Salts",
      task: "Hafal perbezaan Sebatian Ion vs Kovalen, formula NO ANaK/HPA/PBC dan 4 ujian gas utama.§§Memorise Ionic vs Covalent differences, NO ANaK/HPA/PBC solubility rules and the 4 key gas tests.",
      ch: "T4-B6"
    },
    {
      id: "d5",
      day: "Hari 5§§Day 5",
      title: "Markah Lulus Wajib: Kadar, Aloi & Redoks Asas§§Must-Have Pass Marks: Rate, Alloys & Basic Redox",
      task: "Hafal 4 faktor kadar tindak balas, sebab aloi lebih keras dan konsep E° (anod lebih negatif).§§Memorise the 4 factors of reaction rate, why alloys are harder and the E° concept (more negative anode).",
      ch: "T4-B7"
    },
    {
      id: "d6",
      day: "Hari 6§§Day 6",
      title: "Teras Tingkatan 5: Organik, Termokimia & Polimer§§Form 5 Core: Organic, Thermochemistry & Polymers",
      task: "Bezakan alkana vs alkena (Br₂), kira Q = mcθ mudah, penggumpalan lateks & sabun vs detergen.§§Differentiate alkanes vs alkenes (Br₂), calculate simple Q = mcθ, latex coagulation & soap vs detergent.",
      ch: "T5-B3"
    },
    {
      id: "d7",
      day: "Hari 7§§Day 7",
      title: "Ujian Keyakinan: Misi Lulus 15/15 + Kertas 1§§Confidence Test: Pass Mission 15/15 + Paper 1",
      task: "Dapatkan sekurang-kurangnya 12/15 dalam Misi Lulus (Tab 3), kemudian cuba 15 soalan pertama Kertas 1 SPM!§§Score at least 12/15 in the Pass Mission (Tab 3), then attempt the first 15 SPM Paper 1 questions!",
      ch: "T4-B6"
    }
  ];

  let activeTab = "asas";
  let fcIdx = 0;
  let fcFlipped = false;
  let crossCat = "Mg|2|Magnesium|Magnesium";
  let crossAni = "Cl|1|klorida|chloride";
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
            <span class="hero-pill pill-lime">${biPair("RUANG KHAS PEMULIHAN & PENGUKUHAN ASAS", "REMEDIAL & FOUNDATION CLINIC", true, true)}</span>
            <span class="hero-pill pill-amber">${biPair("TP1–TP2 → LULUS & KREDIT SPM", "TP1–TP2 → SPM PASS & CREDIT", true, true)}</span>
          </div>
          <h1 class="chapter-title" style="margin-top:0.4rem;">${biPair("🆘 Klinik Asas & Misi Lulus Kimia SPM", "Basic Clinic & SPM Chemistry Pass Mission")}</h1>
          <p class="chapter-desc">${biPair(
            "Tidak tahu hendak mula dari mana? Jangan risau — mula perlahan-lahan daripada 5 batu asas di sini. Tiada istilah rumit, lengkap dengan kad imbas, bengkel formula dan latihan berpetunjuk!",
            "Not sure where to start? Don't worry — start gently from the 5 core pillars here. No complicated jargon, complete with flashcards, a formula workshop and guided drills!"
          )}</p>
        </div>
        <div class="readout-card" style="min-width:165px;text-align:center;">
          <span>${biPair("MISI LULUS", "PASS MISSION", true, true)}</span>
          <strong style="font-size:1.35rem;color:#c8ff2e;">${correctCount} / ${BASIC_DRILLS.length}</strong>
          <small style="color:#cbd5e1;font-size:0.72rem;">${biPair(`Kad Hafal: ${knownCards}/15 • Pelan: ${planDone}/7`, `Cards: ${knownCards}/15 • Plan: ${planDone}/7`, false)}</small>
        </div>
      </section>

      <div class="card" style="padding:0.75rem 1rem;">
        <div class="subtab-bar" style="width:100%;justify-content:flex-start;flex-wrap:wrap;">
          <button data-ctab="asas" class="subtab-btn ${activeTab === "asas" ? "active" : ""}" type="button">${biSub(`🧱 1. Lima Batu Asas & Kad Imbas (${knownCards}/15)`, `1. Five Core Pillars & Flashcards (${knownCards}/15)`)}</button>
          <button data-ctab="bengkel" class="subtab-btn ${activeTab === "bengkel" ? "active" : ""}" type="button">${biSub("🧩 2. Bengkel Formula & Persamaan", "2. Formula & Equation Workshop")}</button>
          <button data-ctab="misi" class="subtab-btn ${activeTab === "misi" ? "active" : ""}" type="button">${biSub(`🎯 3. Misi Lulus 15 Soalan (${correctCount}/15)`, `3. 15-Question Pass Mission (${correctCount}/15)`)}</button>
          <button data-ctab="pelan" class="subtab-btn ${activeTab === "pelan" ? "active" : ""}" type="button">${biSub(`🗓️ 4. Pelan 7 Hari (${planDone}/7)`, `4. 7-Day Plan (${planDone}/7)`)}</button>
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
              <span class="sp-chip">${biPair(`KAD IMBAS PANTAS (${fcIdx + 1} / ${FLASHCARDS.length})`, `QUICK FLASHCARD (${fcIdx + 1} / ${FLASHCARDS.length})`, true, true)}</span>
              <h3 style="margin-top:0.3rem;">${biPair("Klik Kad untuk Selak Jawapan", "Click Card to Flip Answer")}</h3>
            </div>
            <label class="check-pill ${isKnown ? "checked" : ""}" style="cursor:pointer;">
              <input id="fcKnownChk" type="checkbox" ${isKnown ? "checked" : ""} />
              <span>${isKnown ? biPair("✓ Saya Sudah Hafal", "Memorised", true, true) : biPair("Tanda Sudah Hafal", "Mark as Memorised", true, true)}</span>
            </label>
          </div>
          <div id="fcCardBox" class="flashcard-box ${fcFlipped ? "flipped" : ""}" role="button" tabindex="0">
            <span class="hero-pill ${fcFlipped ? "pill-lime" : "pill-amber"}">${
              fcFlipped
                ? biPair("JAWAPAN & KATA KUNCI", "ANSWER & KEYWORDS", true, true)
                : biPair("SOALAN ASAS (KLIK UNTUK SELAK)", "BASIC QUESTION (CLICK TO FLIP)", true, true)
            }</span>
            <p style="font-size:1.08rem;font-weight:800;margin-top:0.65rem;">${biHtml(fcFlipped ? card.back : card.front)}</p>
          </div>
          <div class="btn-row" style="justify-content:space-between;">
            <button id="fcPrev" class="btn btn-light btn-sm" type="button">&larr; ${biPair("Kad Sebelum", "Previous", true, true)}</button>
            <button id="fcFlipBtn" class="btn btn-brand btn-sm" type="button">🔄 ${biPair("Selak Kad", "Flip Card", true, true)}</button>
            <button id="fcNext" class="btn btn-lime btn-sm" type="button">${biPair("Kad Seterusnya", "Next Card", true, true)} &rarr;</button>
          </div>
        </div>

        <div class="grid-2">
          <article class="card stack-sm">
            <span class="sp-chip">${biPair("BATU ASAS 1", "CORE PILLAR 1", true, true)}</span>
            <h3>${biPair("Susunan Elektron (2.8.8.2) & Kumpulan/Kala", "Electron Arrangement (2.8.8.2) & Group/Period")}</h3>
            <p class="muted-text">
              <span class="bi-bm-block">• Setiap petala (bulatan di sekeliling nukleus) ada had muatan elektron bagi 20 unsur pertama SPM: <strong>Petala 1</strong> muat maksimum <strong>2 elektron</strong>, <strong>Petala 2</strong> maksimum <strong>8 elektron</strong>, dan <strong>Petala 3</strong> maksimum <strong>8 elektron</strong>.<br/>• <strong>Contoh Natrium (11 elektron):</strong> Isi 2 di Petala 1, 8 di Petala 2, baki 1 di Petala 3 → <strong>2.8.1</strong>. Ada 3 petala = <strong>Kala 3</strong>; nombor terakhir ialah 1 = <strong>Kumpulan 1</strong>.<br/>• <strong>Petua Kumpulan:</strong> Jika nombor terakhir ialah <strong>3 hingga 8</strong>, <strong>tambah 10</strong> (contoh: Klorin 2.8.7 → 7 + 10 = <strong>Kumpulan 17</strong>).</span>
              <span class="bi-en-block">• Each shell around the nucleus has a maximum capacity for the first 20 SPM elements: <strong>Shell 1</strong> holds max <strong>2 electrons</strong>, <strong>Shell 2</strong> max <strong>8 electrons</strong>, and <strong>Shell 3</strong> max <strong>8 electrons</strong>.<br/>• <strong>Sodium example (11 electrons):</strong> Fill 2 in Shell 1, 8 in Shell 2, remaining 1 in Shell 3 → <strong>2.8.1</strong>. 3 shells = <strong>Period 3</strong>; last digit is 1 = <strong>Group 1</strong>.<br/>• <strong>Group tip:</strong> If the last digit is <strong>3 to 8</strong>, <strong>add 10</strong> (e.g. Chlorine 2.8.7 → 7 + 10 = <strong>Group 17</strong>).</span>
            </p>
          </article>
          <article class="card stack-sm">
            <span class="sp-chip">${biPair("BATU ASAS 2", "CORE PILLAR 2", true, true)}</span>
            <h3>${biPair("20 Ion Emas Wajib Hafal", "20 Golden Ions to Memorise")}</h3>
            <p class="muted-text">
              <span class="bi-bm-block">• <strong>Ion Positif (+) — kebanyakannya logam:</strong><br/>&nbsp;&nbsp;<strong>+1:</strong> Na⁺, K⁺, H⁺, NH₄⁺ &nbsp;|&nbsp; <strong>+2:</strong> Mg²⁺, Ca²⁺, Zn²⁺, Cu²⁺, Fe²⁺, Pb²⁺ &nbsp;|&nbsp; <strong>+3:</strong> Al³⁺, Fe³⁺<br/>• <strong>Ion Negatif (−) — bukan logam &amp; kumpulan ion:</strong><br/>&nbsp;&nbsp;<strong>−1:</strong> Cl⁻, Br⁻, I⁻, OH⁻, NO₃⁻ &nbsp;|&nbsp; <strong>−2:</strong> O²⁻, SO₄²⁻, CO₃²⁻</span>
              <span class="bi-en-block">• <strong>Positive Ions / Cations (+) — mostly metals:</strong> +1 (Na⁺, K⁺, H⁺, NH₄⁺) | +2 (Mg²⁺, Ca²⁺, Zn²⁺, Cu²⁺, Fe²⁺, Pb²⁺) | +3 (Al³⁺, Fe³⁺)<br/>• <strong>Negative Ions / Anions (−) — non-metals &amp; polyatomic ions:</strong> −1 (Cl⁻, Br⁻, I⁻, OH⁻, NO₃⁻) | −2 (O²⁻, SO₄²⁻, CO₃²⁻)</span>
            </p>
          </article>
          <article class="card stack-sm">
            <span class="sp-chip">${biPair("BATU ASAS 3", "CORE PILLAR 3", true, true)}</span>
            <h3>${biPair("3 Rahsia Mengimbangkan Persamaan Kimia", "3 Secrets to Balancing Chemical Equations")}</h3>
            <p class="muted-text">
              <span class="bi-bm-block">1. Kira bilangan setiap jenis atom di sebelah kiri (bahan tindak balas) dan sebelah kanan (hasil tindak balas).<br/>2. Hanya letak nombor besar (pekali) di <strong>HADAPAN</strong> formula kimia.<br/>3. <strong>JANGAN SEKALI-KALI</strong> ubah nombor kecil di bawah formula (contoh: H₂O mesti kekal H₂O!).</span>
              <span class="bi-en-block">1. Count the number of each type of atom on the left (reactants) and right (products).<br/>2. Only place large numbers (coefficients) IN <strong>FRONT</strong> of chemical formulae.<br/>3. <strong>NEVER</strong> change the small subscript numbers in a formula (e.g. H₂O must stay H₂O!).</span>
            </p>
          </article>
          <article class="card stack-sm">
            <span class="sp-chip">${biPair("BATU ASAS 4", "CORE PILLAR 4", true, true)}</span>
            <h3>${biPair("3 Rumus Mol Paling Mudah", "3 Easiest Mole Formulae")}</h3>
            <div class="eq-box" style="font-size:0.82rem;">
              ${biHtml(
                "1) Bilangan mol, n = Jisim (g) ÷ Jisim molar (g mol⁻¹)§§1) Number of moles, n = Mass (g) ÷ Molar mass (g mol⁻¹)\n" +
                "2) Bilangan mol, n = (Kemolaran, M × Isi padu, V cm³) ÷ 1000§§2) Number of moles, n = (Molarity, M × Volume, V cm³) ÷ 1000\n" +
                "3) Bilangan mol, n = Isi padu gas (dm³) ÷ 24 dm³ (keadaan bilik)§§3) Number of moles, n = Volume of gas (dm³) ÷ 24 dm³ (room conditions)"
              )}
            </div>
          </article>
        </div>

        <article class="card stack-sm">
          <span class="hero-pill pill-pink">${biPair("BATU ASAS 5: BANK MARKAH PERCUMA LULUS SPM", "CORE PILLAR 5: FREE MARKS BANK TO PASS SPM", true, true)}</span>
          <h3>${biPair("Hafal Akronim Emas Ini = Selamat 15–20 Markah Peperiksaan!", "Memorise These Golden Acronyms = Secure 15–20 Exam Marks!")}</h3>
          <div class="grid-3">
            <div class="info-tile">
              <strong class="label">${biPair("Garam Terlarutkan: NO ANaK", "Soluble Salts: NO ANaK", true, true)}</strong>
              <span class="bi-bm-block">Semua garam <strong>N</strong>itrat, <strong>A</strong>mmonium, <strong>Na</strong>trium &amp; <strong>K</strong>alium TERLARUTKAN dalam air! Garam tak terlarutkan: Klorida <strong>HPA</strong> (Hg, Pb, Ag); Sulfat <strong>PBC</strong> (Pb, Ba, Ca).</span>
              <span class="bi-en-block">All <strong>N</strong>itrate, <strong>A</strong>mmonium, <strong>Na</strong> (Sodium) &amp; <strong>K</strong> (Potassium) salts are SOLUBLE in water! Insoluble salts: Chlorides <strong>HPA</strong> (Hg, Pb, Ag); Sulphates <strong>PBC</strong> (Pb, Ba, Ca).</span>
            </div>
            <div class="info-tile">
              <strong class="label">${biPair("Kation NaOH: ZAP", "NaOH Cations: ZAP", true, true)}</strong>
              <span class="bi-bm-block">Ion <strong>Z</strong>n²⁺, <strong>A</strong>l³⁺ dan <strong>P</strong>b²⁺ membentuk mendakan putih yang <strong>LARUT</strong> dalam larutan NaOH berlebihan. Hanya <strong>Zn²⁺</strong> larut dalam larutan ammonia (NH₃) berlebihan!</span>
              <span class="bi-en-block"><strong>Z</strong>n²⁺, <strong>A</strong>l³⁺ and <strong>P</strong>b²⁺ ions form white precipitates that are <strong>SOLUBLE</strong> in excess NaOH solution. Only <strong>Zn²⁺</strong> dissolves in excess ammonia (NH₃) solution!</span>
            </div>
            <div class="info-tile">
              <strong class="label">${biPair("Redoks: Pengoksidaan & Penurunan", "Redox: Oxidation & Reduction", true, true)}</strong>
              <span class="bi-bm-block"><strong>Pengoksidaan</strong> = menderma elektron / nombor pengoksidaan meningkat; <strong>Penurunan</strong> = menerima elektron / nombor pengoksidaan menurun.</span>
              <span class="bi-en-block"><strong>Oxidation</strong> = donates electrons / oxidation number increases; <strong>Reduction</strong> = accepts electrons / oxidation number decreases.</span>
            </div>
          </div>
        </article>
      `;
    } else if (activeTab === "bengkel") {
      const [cSym, cChgStr, cNameBm, cNameEn] = crossCat.split("|");
      const [aSym, aChgStr, aNameBm, aNameEn] = crossAni.split("|");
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
      const atomsEqual = atomStatus.every((a) => a.l === a.r);
      const activeCoeffs = balCoeffs.slice(0, ex.parts.length);
      const coeffGcd = activeCoeffs.reduce((acc, v) => gcd(acc, v));
      const allBalanced = atomsEqual && coeffGcd === 1;

      bodyHtml = `
        <div class="card stack-md">
          <div>
            <span class="sp-chip">${biPair("BENGKEL A: KAEDAH SILANG FORMULA", "WORKSHOP A: CROSS-METHOD FORMULA BUILDER", true, true)}</span>
            <h3 style="margin-top:0.3rem;">${biPair("Bina Formula Kimia Langkah Demi Langkah", "Build Chemical Formulae Step by Step")}</h3>
          </div>
          <div class="grid-2">
            <div>
              <small><strong>${biPair("Pilih Ion Positif (Kation)", "Choose Positive Ion (Cation)", true, true)}</strong></small>
              <select id="clCatSel" class="select-field">
                <option value="Na|1|Natrium|Sodium" ${crossCat === "Na|1|Natrium|Sodium" ? "selected" : ""}>Natrium / Sodium, Na⁺ (+1)</option>
                <option value="K|1|Kalium|Potassium" ${crossCat === "K|1|Kalium|Potassium" ? "selected" : ""}>Kalium / Potassium, K⁺ (+1)</option>
                <option value="NH4|1|Ammonium|Ammonium" ${crossCat === "NH4|1|Ammonium|Ammonium" ? "selected" : ""}>Ammonium, NH₄⁺ (+1)</option>
                <option value="Mg|2|Magnesium|Magnesium" ${crossCat === "Mg|2|Magnesium|Magnesium" ? "selected" : ""}>Magnesium, Mg²⁺ (+2)</option>
                <option value="Ca|2|Kalsium|Calcium" ${crossCat === "Ca|2|Kalsium|Calcium" ? "selected" : ""}>Kalsium / Calcium, Ca²⁺ (+2)</option>
                <option value="Zn|2|Zink|Zinc" ${crossCat === "Zn|2|Zink|Zinc" ? "selected" : ""}>Zink / Zinc, Zn²⁺ (+2)</option>
                <option value="Cu|2|Kuprum(II)|Copper(II)" ${crossCat === "Cu|2|Kuprum(II)|Copper(II)" ? "selected" : ""}>Kuprum(II) / Copper(II), Cu²⁺ (+2)</option>
                <option value="Al|3|Aluminium|Aluminium" ${crossCat === "Al|3|Aluminium|Aluminium" ? "selected" : ""}>Aluminium, Al³⁺ (+3)</option>
                <option value="Fe|3|Ferum(III)|Iron(III)" ${crossCat === "Fe|3|Ferum(III)|Iron(III)" ? "selected" : ""}>Ferum(III) / Iron(III), Fe³⁺ (+3)</option>
              </select>
            </div>
            <div>
              <small><strong>${biPair("Pilih Ion Negatif (Anion)", "Choose Negative Ion (Anion)", true, true)}</strong></small>
              <select id="clAniSel" class="select-field">
                <option value="Cl|1|klorida|chloride" ${crossAni === "Cl|1|klorida|chloride" ? "selected" : ""}>Klorida / Chloride, Cl⁻ (−1)</option>
                <option value="OH|1|hidroksida|hydroxide" ${crossAni === "OH|1|hidroksida|hydroxide" ? "selected" : ""}>Hidroksida / Hydroxide, OH⁻ (−1)</option>
                <option value="NO3|1|nitrat|nitrate" ${crossAni === "NO3|1|nitrat|nitrate" ? "selected" : ""}>Nitrat / Nitrate, NO₃⁻ (−1)</option>
                <option value="O|2|oksida|oxide" ${crossAni === "O|2|oksida|oxide" ? "selected" : ""}>Oksida / Oxide, O²⁻ (−2)</option>
                <option value="SO4|2|sulfat|sulphate" ${crossAni === "SO4|2|sulfat|sulphate" ? "selected" : ""}>Sulfat / Sulphate, SO₄²⁻ (−2)</option>
                <option value="CO3|2|karbonat|carbonate" ${crossAni === "CO3|2|karbonat|carbonate" ? "selected" : ""}>Karbonat / Carbonate, CO₃²⁻ (−2)</option>
              </select>
            </div>
          </div>
          <div class="sim-dark-stage stack-sm">
            <div class="grid-3">
              <div class="sim-subpanel"><small style="color:#fbbf24;">${biPair("Langkah 1: Tulis Cas", "Step 1: Write Charges", true, true)}</small><strong style="display:block;font-size:1.05rem;margin-top:0.2rem;">${cSym.replace("4", "₄")} (${cChg}+) &nbsp;+&nbsp; ${aDisp} (${aChg}−)</strong></div>
              <div class="sim-subpanel"><small style="color:#38bdf8;">${biPair("Langkah 2: Silang & Ringkas", "Step 2: Cross & Simplify", true, true)}</small><strong style="display:block;font-size:1.05rem;margin-top:0.2rem;">${biPair("Nisbah", "Ratio", true, true)} = ${subC} : ${subA} ${d > 1 ? `(${biPair(`bahagi ${d}`, `÷ ${d}`, true, true)})` : ""}</strong></div>
              <div class="sim-subpanel" style="border-color:#c8ff2e;"><small style="color:#c8ff2e;">${biPair("Langkah 3: Formula Akhir", "Step 3: Final Formula", true, true)}</small><strong style="display:block;font-size:1.25rem;color:#c8ff2e;margin-top:0.2rem;">${finalFormula}</strong></div>
            </div>
            <p style="font-size:0.86rem;color:#cbd5e1;">${biPair("Nama sebatian", "Compound name", true, true)}: <strong style="color:#fff;">${biPair(`${cNameBm} ${aNameBm}`, `${cNameEn || cNameBm} ${aNameEn || aNameBm}`, true, true)}</strong>${(aPoly && subA > 1) || (cSym === "NH4" && subC > 1) ? `<span style="display:block;margin-top:0.2rem;">${biPair("(Perhatikan tanda kurungan kerana ion poliatom melebihi 1!)", "(Notice the brackets because there is more than 1 polyatomic ion!)", true, true)}</span>` : ""}</p>
          </div>
        </div>

        <div class="card stack-md">
          <div class="card-header" style="margin-bottom:0">
            <div>
              <span class="sp-chip">${biPair("BENGKEL B: LATIHAN MENGIMBANGKAN PERSAMAAN KIMIA", "WORKSHOP B: BALANCING CHEMICAL EQUATIONS", true, true)}</span>
              <h3 style="margin-top:0.3rem;">${biPair("Laraskan Pekali Hingga Semua Atom Kiri = Kanan", "Adjust Coefficients Until All Left Atoms = Right Atoms")}</h3>
            </div>
            <button id="balSolveBtn" class="btn btn-pink btn-sm" type="button">💡 ${biPair("Tunjuk Jawapan", "Show Answer", true, true)}</button>
          </div>
          <div class="btn-row">
            ${BALANCING_EXERCISES.map((b, i) => `<button data-bi="${i}" class="btn btn-sm ${i === balIdx ? "btn-lime" : "btn-light"} cl-bal-pick" type="button">${biInline(b.title, true)}</button>`).join("")}
          </div>
          <div class="sim-dark-stage stack-md">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0.55rem;font-size:1.05rem;font-weight:800;">
              ${ex.parts
                .map((part, pi) => {
                  const arrowBefore = (ex.parts.length === 3 && pi === 2) || (ex.parts.length >= 4 && pi === 2);
                  const plusBefore = pi > 0 && !arrowBefore;
                  return `${arrowBefore ? '<span style="color:#c8ff2e;font-size:1.3rem;">→</span>' : plusBefore ? '<span>+</span>' : ""}
                    <span style="display:inline-flex;align-items:center;gap:0.3rem;background:#1e293b;padding:0.35rem 0.6rem;border-radius:10px;border:1.5px solid #334155;">
                      <select data-ci="${pi}" class="cl-coeff-sel" aria-label="${biAttr(`Pekali bagi ${part}§§Coefficient for ${part}`)}" style="background:#0f172a;color:#c8ff2e;border:1px solid #475569;border-radius:6px;padding:0.2rem 0.35rem;font-weight:800;">
                        ${[1, 2, 3, 4].map((v) => `<option value="${v}" ${balCoeffs[pi] === v ? "selected" : ""}>${v}</option>`).join("")}
                      </select>
                      <span>${part}</span>
                    </span>`;
                })
                .join("")}
            </div>
            <div class="btn-row" style="justify-content:center;">
              ${atomStatus.map((a) => `<span class="hero-pill ${a.l === a.r ? "pill-lime" : "pill-pink"}">${a.sym}: ${biPair(`Kiri ${a.l} ${a.l === a.r ? "=" : "≠"} Kanan ${a.r}`, `Left ${a.l} ${a.l === a.r ? "=" : "≠"} Right ${a.r}`, true, true)}</span>`).join("")}
            </div>
            <div class="sim-subpanel" style="text-align:center;border-color:${allBalanced ? "#22c55e" : "#f59e0b"};">
              <strong style="color:${allBalanced ? "#c8ff2e" : "#fbbf24"};">${
                allBalanced
                  ? biPair("🎉 TAHNIAH! Persamaan kimia sudah SEIMBANG dalam nisbah nombor bulat teringkas!", "CONGRATULATIONS! The chemical equation is BALANCED in the simplest whole-number ratio!")
                  : atomsEqual
                    ? biPair(`Atom sudah sama, tetapi ringkaskan semua pekali dengan membahagi ${coeffGcd} kepada nisbah nombor bulat teringkas (keperluan SPM)!`, `Atoms match, but simplify all coefficients by dividing by ${coeffGcd} to the simplest whole-number ratio (SPM requirement)!`)
                    : biPair("Belum seimbang — cuba laraskan pekali di hadapan formula sehingga semua pil menjadi HIJAU.", "Not balanced yet — adjust the coefficients in front of the formulae until all pills turn GREEN.")
              }</strong>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === "misi") {
      bodyHtml = `
        <div class="card stack-sm">
          <div class="quiz-toolbar" style="border:none;padding:0;background:transparent;box-shadow:none;">
            <div>
              <strong>${biPair("Kemajuan Misi Lulus Asas (TP1–TP2):", "Basic Pass Mission Progress (TP1–TP2):", true, true)}</strong>
              <span class="hero-pill pill-lime" style="margin-left:0.4rem;">${correctCount} / ${BASIC_DRILLS.length} ${biPair("Betul", "Correct", true, true)} (${pct}%)</span>
            </div>
            <div class="btn-row">
              <button id="clSyncBtn" class="btn btn-brand btn-sm" type="button">☁️ ${biPair("Hantar Skor Klinik Asas", "Submit Clinic Score", true, true)}</button>
              <button id="clResetDrill" class="btn btn-danger btn-sm" type="button">🔄 ${biPair("Cuba Semula Misi", "Retry Mission", true, true)}</button>
            </div>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.max(4, pct)}%"></div></div>
        </div>
        ${BASIC_DRILLS.map((q, idx) => {
          const picked = state.clinicQuizAnswers[q.id];
          const isAns = picked !== undefined;
          const hintOpen = !!shownHints[q.id];
          return `
            <article class="card stack-sm" data-cl-card="${q.id}">
              <div class="card-header" style="margin-bottom:0">
                <div class="btn-row">
                  <span class="sp-chip">${biPair(`MISI ${idx + 1}`, `MISSION ${idx + 1}`, true, true)}</span>
                  <span class="hero-pill pill-amber">${biInline(q.topic, true)}</span>
                </div>
                <div class="btn-row">
                  ${!isAns ? `<button type="button" data-hint-id="${q.id}" class="btn btn-light btn-sm cl-hint-btn">💡 ${hintOpen ? biPair("Sembunyi Petunjuk", "Hide Hint", true, true) : biPair("Perlukan Petunjuk?", "Need a Hint?", true, true)}</button>` : ""}
                  ${isAns ? (picked === q.ans ? `<span class="hero-pill pill-lime">${biPair("✓ Hebat!", "Great!", true, true)}</span>` : `<span class="hero-pill pill-pink">${biPair("Cuba Fahami", "Study This", true, true)}</span>`) : ""}
                </div>
              </div>
              <p style="font-weight:700;font-size:0.96rem;">${biHtml(q.q)}</p>
              ${hintOpen && !isAns ? `<div class="tip-box"><strong>💡 ${biPair("Petunjuk Guru:", "Teacher's Hint:", true, true)}</strong> ${biHtml(q.hint)}</div>` : ""}
              <div class="option-grid">
                ${q.options
                  .map((opt, oi) => {
                    let cls = "opt-btn";
                    if (isAns) {
                      if (oi === q.ans) cls += " correct";
                      else if (oi === picked) cls += " wrong";
                    }
                    return `<button type="button" data-dqid="${q.id}" data-doi="${oi}" class="${cls} cl-drill-opt"><span class="opt-key">${String.fromCharCode(65 + oi)}</span><span>${biHtml(opt)}</span></button>`;
                  })
                  .join("")}
              </div>
              ${isAns ? `<div class="def-box"><strong>${biPair("Bimbingan Guru:", "Teacher's Guidance:", true, true)}</strong> ${biHtml(q.exp)}</div>` : ""}
            </article>
          `;
        }).join("")}
      `;
    } else {
      bodyHtml = `
        <div class="card stack-sm">
          <span class="hero-pill pill-lime">${biPair("PELAN PEMULIHAN 20–30 MINIT SEHARI", "20–30 MIN/DAY REMEDIAL PLAN", true, true)}</span>
          <h3>${biPair("Pelan 7 Hari: Dari Tidak Faham Asas → Lulus & Kredit SPM", "7-Day Plan: From Weak Basics → SPM Pass & Credit")}</h3>
          <p class="muted-text">${biPair("Ikut satu langkah setiap hari mengikut turutan. Tandakan kotak semak setiap kali selesai!", "Follow one step each day in order. Tick the checkbox every time you complete a day!")}</p>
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
                      <span class="sp-chip">${biInline(d.day, true)}</span>
                      <strong style="${done ? "text-decoration:line-through;opacity:0.65;" : ""}">${biHtml(d.title)}</strong>
                    </div>
                    <p class="muted-text" style="font-size:0.84rem;">${biHtml(d.task)}</p>
                  </div>
                </label>
                <button type="button" data-jump-ch="${d.ch}" class="btn btn-lime btn-sm cl-jump-btn">${biPair("Buka Bab", "Open Chapter", true, true)} &rarr;</button>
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
        b.addEventListener("click", () => {
          const qid = b.dataset.hintId;
          const cardEl = b.closest("[data-cl-card]");
          const beforeTop = cardEl ? cardEl.getBoundingClientRect().top : null;
          const prevY = window.scrollY;
          shownHints[qid] = !shownHints[qid];
          rerender();
          const newCard = container.querySelector(`[data-cl-card="${qid}"]`);
          if (newCard && beforeTop !== null) {
            const deltaY = newCard.getBoundingClientRect().top - beforeTop;
            if (Math.abs(deltaY) > 1) window.scrollBy(0, deltaY);
          } else {
            window.scrollTo({ top: prevY, behavior: "auto" });
          }
        });
      });
      const clSyncBtn = container.querySelector("#clSyncBtn");
      if (clSyncBtn) {
        clSyncBtn.addEventListener("click", () => {
          const curCor = BASIC_DRILLS.filter((q) => state.clinicQuizAnswers[q.id] === q.ans).length;
          const curPct = Math.round((curCor / BASIC_DRILLS.length) * 100);
          if (typeof window.KIMIA_AUTO_SYNC_PBD === "function") {
            window.KIMIA_AUTO_SYNC_PBD({
              idAktiviti: "KLINIK_ASAS_15",
              jenisAktiviti: "Klinik Asas",
              tajukBab: "Klinik Asas & Misi Lulus (15 Soalan)",
              skorPeratus: curPct,
              promptIfMissing: true
            });
          }
        });
      }
      container.querySelectorAll(".cl-drill-opt").forEach((b) => {
        b.addEventListener("click", () => {
          const qid = b.dataset.dqid;
          const cardEl = b.closest("[data-cl-card]");
          const beforeTop = cardEl ? cardEl.getBoundingClientRect().top : null;
          const prevY = window.scrollY;
          state.clinicQuizAnswers[qid] = +b.dataset.doi;
          persistStore(); onUpdateBadge();
          const ansCnt = BASIC_DRILLS.filter((q) => state.clinicQuizAnswers[q.id] !== undefined).length;
          if (ansCnt === BASIC_DRILLS.length && typeof window.KIMIA_AUTO_SYNC_PBD === "function") {
            const curCor = BASIC_DRILLS.filter((q) => state.clinicQuizAnswers[q.id] === q.ans).length;
            const curPct = Math.round((curCor / BASIC_DRILLS.length) * 100);
            window.KIMIA_AUTO_SYNC_PBD({
              idAktiviti: "KLINIK_ASAS_15",
              jenisAktiviti: "Klinik Asas",
              tajukBab: "Klinik Asas & Misi Lulus (15 Soalan)",
              skorPeratus: curPct
            });
          }
          rerender();
          const newCard = container.querySelector(`[data-cl-card="${qid}"]`);
          if (newCard && beforeTop !== null) {
            const deltaY = newCard.getBoundingClientRect().top - beforeTop;
            if (Math.abs(deltaY) > 1) window.scrollBy(0, deltaY);
          } else {
            window.scrollTo({ top: prevY, behavior: "auto" });
          }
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

  function setTab(tabId) {
    if (["asas", "bengkel", "misi", "pelan"].includes(tabId)) {
      activeTab = tabId;
    }
  }

  window.KIMIA_CLINIC = {
    TOTAL_DRILLS: BASIC_DRILLS.length,
    getScore: (answers) => BASIC_DRILLS.filter((q) => answers && answers[q.id] === q.ans).length,
    setTab,
    render
  };
})();
