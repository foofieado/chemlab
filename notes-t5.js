/* ==========================================================================
   Mutiara ChemLab — Nota Lengkap Kimia KSSM Tingkatan 5 (Topik 1 – Topik 24)
   Sumber Rasmi Tunggal: Kurikulum Standard Sekolah Menengah (KSSM)
   Disintesis dalam bentuk Peta Minda, Carta Alir, Jadual & Tip Hafalan
   ========================================================================== */

window.KIMIA_NOTES_T5 = [
  /* ===================== BAB 1 (9.0): KESEIMBANGAN REDOKS (Topik 1–8) ===================== */
  {
    id: "kssm-t5-s1",
    chapterId: "T5-B1",
    spCode: "T5 • Topik 1",
    subtopic: "Pertukaran Ion Fe²⁺ kepada Fe³⁺ dan Sebaliknya",
    objectives: [
      "Menyatakan pemerhatian pertukaran Fe²⁺ → Fe³⁺ dan Fe³⁺ → Fe²⁺.",
      "Menulis setengah persamaan pengoksidaan, penurunan dan persamaan ion keseluruhan.",
      "Mengenal pasti bahan dioksidakan, bahan diturunkan, agen pengoksidaan dan agen penurunan.",
      "Menerangkan tindak balas redoks dari segi pemindahan elektron dan perubahan nombor pengoksidaan."
    ],
    definition: "Tindak balas redoks ialah tindak balas kimia di mana pengoksidaan dan penurunan berlaku secara serentak. Pengoksidaan = menderma elektron / nombor pengoksidaan bertambah; Penurunan = menerima elektron / nombor pengoksidaan berkurang.",
    equation: "Fe²⁺ → Fe³⁺:  2Fe²⁺ + Br₂ → 2Fe³⁺ + 2Br⁻   (atau dengan Cl₂: 2Fe²⁺ + Cl₂ → 2Fe³⁺ + 2Cl⁻)\nFe³⁺ → Fe²⁺:  Zn + 2Fe³⁺ → Zn²⁺ + 2Fe²⁺   (boleh ganti Zn dengan serbuk Mg)",
    tables: [
      {
        title: "Jadual 1: Pertukaran Ion Fe²⁺ kepada Ion Fe³⁺ (FeSO₄ + Air Bromin, Br₂)",
        headers: ["Bahan & Fungsi", "Tindak Balas", "Pemerhatian", "Setengah Persamaan", "Penerangan (e⁻ & Nombor Pengoksidaan)"],
        rows: [
          ["Larutan FeSO₄ (Agen penurunan)", "Pengoksidaan", "Warna hijau larutan FeSO₄ bertukar kepada perang", "Fe²⁺ → Fe³⁺ + e⁻", "1. Ion Fe²⁺ menderma e⁻ menghasilkan ion Fe³⁺.\n2. Nombor pengoksidaan Fe bertambah +2 → +3."],
          ["Air bromin, Br₂ (Agen pengoksidaan)", "Penurunan", "Warna perang air bromin bertukar kepada tidak berwarna", "Br₂ + 2e⁻ → 2Br⁻", "1. Molekul Br₂ menerima e⁻ menghasilkan ion Br⁻.\n2. Nombor pengoksidaan Br berkurang 0 → −1."]
        ]
      },
      {
        title: "Jadual 2: Pertukaran Ion Fe³⁺ kepada Ion Fe²⁺ (FeCl₃ + Serbuk Zink, Zn)",
        headers: ["Bahan & Fungsi", "Tindak Balas", "Pemerhatian", "Setengah Persamaan", "Penerangan (e⁻ & Nombor Pengoksidaan)"],
        rows: [
          ["Larutan FeCl₃ (Agen pengoksidaan)", "Penurunan", "Warna perang larutan FeCl₃ bertukar kepada hijau", "Fe³⁺ + e⁻ → Fe²⁺", "1. Ion Fe³⁺ menerima e⁻ menghasilkan ion Fe²⁺.\n2. Nombor pengoksidaan Fe berkurang +3 → +2."],
          ["Serbuk zink, Zn (Agen penurunan)", "Pengoksidaan", "Serbuk zink melarut", "Zn → Zn²⁺ + 2e⁻", "1. Atom Zn menderma e⁻ menghasilkan ion Zn²⁺.\n2. Nombor pengoksidaan Zn bertambah 0 → +2."]
        ]
      }
    ],
    workedExample: "Klon SPM KSSM: Hitung nombor pengoksidaan sulfur dalam FeSO₄.\n• Fe (+2) + S + 4(−2) = 0 → +2 + S − 8 = 0 → S = +6.",
    spmTip: "Ingat terbalik peranan: Bahan yang DIOKSIDAKAN = AGEN PENURUNAN; Bahan yang DITURUNKAN = AGEN PENGOKSIDAAN. Air bromin/air klorin/KMnO₄ berasid tukar Fe²⁺→Fe³⁺; serbuk Zn/Mg tukar Fe³⁺→Fe²⁺."
  },
  {
    id: "kssm-t5-s2",
    chapterId: "T5-B1",
    spCode: "T5 • Topik 2",
    subtopic: "Tindak Balas Penyesaran Logam daripada Larutan Garamnya",
    objectives: [
      "Menyatakan pemerhatian dan inferens penyesaran logam.",
      "Menulis setengah persamaan, persamaan kimia dan persamaan ion keseluruhan.",
      "Menerangkan penyesaran logam dari segi pemindahan elektron dan perubahan nombor pengoksidaan."
    ],
    definition: "Logam yang lebih elektropositif menyesarkan logam yang kurang elektropositif daripada larutan garamnya. (Lebih elektropositif = lebih mudah menderma elektron menjadi ion logam).",
    equation: "Contoh: Mg + 2AgNO₃ → Mg(NO₃)₂ + 2Ag  |  Persamaan ion: Mg + 2Ag⁺ → Mg²⁺ + 2Ag\nTip Hafalan: [MAZ] = Mg, Al, Zn (Lebih elektropositif)  vs  [CuA] = Cu, Ag (Kurang elektropositif)",
    mindMap: {
      type: "tree",
      title: "Peta Minda Tip Hafalan: Penyesaran Logam [MAZ] vs [CuA]",
      root: "Penyesaran Logam",
      branches: [
        {
          label: "Logam Lebih Elektropositif [MAZ]",
          color: "lime",
          items: [
            "Contoh: Mg, Al, Zn (dioksidakan → Agen Penurunan)",
            "Setengah persamaan: M → Mⁿ⁺ + ne⁻ (n.p. 0 → +n)",
            "Pemerhatian: Kepingan logam MENIPIS / Serbuk logam LARUT",
            "Inferens: Atom logam menderma e⁻ membentuk ion logam"
          ]
        },
        {
          label: "Ion Logam Kurang Elektropositif [CuA]",
          color: "pink",
          items: [
            "Contoh: Cu²⁺, Ag⁺ (diturunkan → Agen Pengoksidaan)",
            "Setengah persamaan: Yˣ⁺ + xe⁻ → Y (n.p. +x → 0)",
            "Pemerhatian: Pepejal KELABU terenap (semua logam kecuali Cu) / Pepejal PERANG terenap (bagi Cu)",
            "Inferens: Ion logam menerima e⁻ membentuk atom logam"
          ]
        },
        {
          label: "Nota Khas Larutan Cu²⁺ (Biru)",
          color: "blue",
          items: [
            "Pemerhatian: Keamatan warna biru berkurang / Larutan biru menjadi tidak berwarna (atau hijau jika Fe + CuCl₂)",
            "Inferens: Kepekatan ion Cu²⁺ berkurang kerana ion Cu²⁺ menerima elektron membentuk atom Cu"
          ]
        }
      ]
    },
    workedExample: "Contoh KSSM: Kepingan zink dimasukkan ke dalam larutan kuprum(II) nitrat, Cu(NO₃)₂.\n• Pemerhatian: (1) Kepingan zink menipis, (2) Pepejal perang terenap, (3) Warna biru larutan semakin pudar / menjadi tidak berwarna.\n• Pengoksidaan (Zn, agen penurunan): Zn → Zn²⁺ + 2e⁻ (n.p. Zn: 0 → +2).\n• Penurunan (Cu²⁺, agen pengoksidaan): Cu²⁺ + 2e⁻ → Cu (n.p. Cu: +2 → 0).\n• Persamaan ion keseluruhan: Zn + Cu²⁺ → Zn²⁺ + Cu.\n\nNota: Jika Cu dimasukkan ke dalam ZnSO₄ → TIADA tindak balas kerana Cu kurang elektropositif daripada Zn.",
    spmTip: "Semasa menulis inferens, wajib nyatakan perkataan ATOM dan ION dengan tepat: 'ATOM zink menderma elektron membentuk ION zink' dan 'ION kuprum(II) menerima elektron membentuk ATOM kuprum'."
  },
  {
    id: "kssm-t5-s3",
    chapterId: "T5-B1",
    spCode: "T5 • Topik 3",
    subtopic: "Penyesaran Halogen daripada Larutan Halidanya",
    objectives: [
      "Menyusun kekuatan agen pengoksidaan Cl₂, Br₂, I₂ dalam tertib menaik.",
      "Menyatakan warna halogen dalam larutan akueus dan 1,1,1-trikloroetana.",
      "Menulis setengah persamaan, persamaan ion dan menerangkan penyesaran halogen."
    ],
    definition: "Halogen (Kumpulan 17) cenderung menerima elektron membentuk ion halida (mengalami penurunan dan bertindak sebagai agen pengoksidaan). Halogen yang lebih reaktif (di atas Kumpulan 17) dapat menyesarkan halogen yang kurang reaktif (di bawah) daripada larutan halidanya.",
    equation: "Kekuatan Agen Pengoksidaan (meningkat ke atas):  I₂ < Br₂ < Cl₂ < F₂\nKekuatan Agen Penurunan (meningkat ke bawah):  F⁻ < Cl⁻ < Br⁻ < I⁻\nContoh: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂   |   Br₂ + 2I⁻ → 2Br⁻ + I₂",
    tables: [
      {
        title: "Jadual 1: Warna Halogen dalam Air vs 1,1,1-Trikloroetana",
        headers: ["Halogen", "Warna dalam Larutan Akueus", "Warna dalam 1,1,1-Trikloroetana (CH₃CCl₃)"],
        rows: [
          ["Klorin (Cl₂)", "Kuning pucat", "Tidak berwarna"],
          ["Bromin (Br₂)", "Perang", "Perang"],
          ["Iodin (I₂)", "Perang", "UNGU (ujian pengesahan terbaik I₂!)"]
        ]
      },
      {
        title: "Jadual 2: Matriks Kejayaan Penyesaran Halogen",
        headers: ["Larutan Halida \\ Halogen", "Air Klorin (Cl₂)", "Air Bromin (Br₂)", "Larutan Iodin (I₂)"],
        rows: [
          ["Kalium klorida (KCl)", "✕ Tiada perubahan", "✕ Tiada perubahan", "✕ Tiada perubahan"],
          ["Kalium bromida (KBr)", "✓ Berjaya (Br₂ terhasil)", "✕ Tiada perubahan", "✕ Tiada perubahan"],
          ["Kalium iodida (KI)", "✓ Berjaya (I₂ terhasil)", "✓ Berjaya (I₂ terhasil)", "✕ Tiada perubahan"]
        ]
      }
    ],
    workedExample: "Contoh KSSM: Air klorin (Cl₂) + Larutan kalium bromida (KBr).\n• Pemerhatian: Larutan KBr tidak berwarna → perang; Air klorin kuning pucat → tidak berwarna.\n• Pengoksidaan (KBr — agen penurunan): 2Br⁻ → Br₂ + 2e⁻ (n.p. Br: −1 → 0).\n• Penurunan (Air klorin — agen pengoksidaan): Cl₂ + 2e⁻ → 2Cl⁻ (n.p. Cl: 0 → −1).\n• Persamaan ion keseluruhan: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂.",
    spmTip: "Mengapa 1,1,1-trikloroetana ditambah? Kerana dalam air kedua-dua Br₂ dan I₂ berwarna perang, tetapi dalam lapisan 1,1,1-trikloroetana, Br₂ berwarna PERANG manakala I₂ berwarna UNGU!"
  },
  {
    id: "kssm-t5-s4",
    chapterId: "T5-B1",
    spCode: "T5 • Topik 4",
    subtopic: "Sel Kimia (Sel Voltan / Sel Galvani)",
    objectives: [
      "Mengenal pasti terminal negatif (anod) dan terminal positif (katod) berdasarkan nilai E°.",
      "Menulis setengah persamaan, pemerhatian dan notasi sel.",
      "Menghitung nilai voltan sel (E°sel)."
    ],
    definition: "Sel kimia (sel voltan / sel galvani) ialah sel yang menukarkan tenaga kimia kepada tenaga elektrik menggunakan dua kepingan logam berlainan yang dicelup dalam elektrolit dan disambung dengan wayar penyambung.",
    equation: "Notasi Sel:  Anod(p) | Elektrolit(ak, 1.0 M) || Elektrolit(ak, 1.0 M) | Katod(p)\nVoltan Sel:  E°sel = E°katod (terminal positif) − E°anod (terminal negatif)",
    mindMap: {
      type: "tree",
      title: "Peta Minda: 5 Prinsip Sel Kimia & Sel Daniell",
      root: "Sel Kimia (Kimia → Elektrik)",
      branches: [
        {
          label: "Terminal Negatif = ANOD",
          color: "pink",
          items: [
            "Logam dengan nilai E° LEBIH NEGATIF / kurang positif",
            "Berlaku PENGOKSIDAAN (atom logam derma e⁻)",
            "Elektrod MENIPIS",
            "Elektron mengalir DARI anod KE katod melalui wayar luar"
          ]
        },
        {
          label: "Terminal Positif = KATOD",
          color: "blue",
          items: [
            "Logam dengan nilai E° LEBIH POSITIF / kurang negatif",
            "Berlaku PENURUNAN (ion logam terima e⁻)",
            "Elektrod MENEBAL / pepejal terenap"
          ]
        },
        {
          label: "Sel Daniell",
          color: "lime",
          items: [
            "2 logam berbeza dalam 2 elektrolit berbeza",
            "Disambung dengan TITIAN GARAM atau diasingkan oleh PASU BERLIANG (benarkan ion mengalir melengkapkan litar)",
            "Zn(p) | Zn²⁺(ak, 1.0 M) || Cu²⁺(ak, 1.0 M) | Cu(p)"
          ]
        }
      ]
    },
    tables: [
      {
        title: "Analisis Sel Ringkas Magnesium–Kuprum dalam Larutan CuSO₄",
        headers: ["Aspek", "Elektrod Magnesium (E° = −2.38 V)", "Elektrod Kuprum (E° = +0.34 V)"],
        rows: [
          ["Terminal & Sebab", "Terminal Negatif (Anod) — nilai E° lebih negatif", "Terminal Positif (Katod) — nilai E° lebih positif"],
          ["Tindak Balas & Setengah Persamaan", "Pengoksidaan: Mg → Mg²⁺ + 2e⁻", "Penurunan: Cu²⁺ + 2e⁻ → Cu"],
          ["Pemerhatian", "Elektrod magnesium menipis", "Elektrod kuprum menebal / pepejal perang terenap"],
          ["Inferens", "Atom Mg menderma 2e⁻ membentuk ion Mg²⁺", "Ion Cu²⁺ menerima 2e⁻ membentuk atom Cu"]
        ]
      }
    ],
    workedExample: "Pengiraan E°sel Daniell:\nDiberi Zn²⁺/Zn = −0.76 V dan Cu²⁺/Cu = +0.34 V.\n• Anod (−) = Zn (−0.76 V); Katod (+) = Cu (+0.34 V).\n• Notasi sel: Zn(p) | Zn²⁺(ak, 1.0 mol dm⁻³) || Cu²⁺(ak, 1.0 mol dm⁻³) | Cu(p).\n• E°sel = (+0.34) − (−0.76) = +1.10 V.",
    spmTip: "AWAS tanda! Dalam Sel Kimia, ANOD = negatif (−) dan KATOD = positif (+). Berlawanan dengan Sel Elektrolisis! Tetapi ANOD sentiasa PENGOKSIDAAN dan KATOD sentiasa PENURUNAN dalam KEDUA-DUA sel!"
  },
  {
    id: "kssm-t5-s5",
    chapterId: "T5-B1",
    spCode: "T5 • Topik 5",
    subtopic: "Sel Elektrolisis: Faktor Nilai E°",
    objectives: [
      "Menyatakan 3 faktor pemilihan ion dinyahcas dalam elektrolisis larutan akueus.",
      "Menentukan ion yang dinyahcas di anod dan katod berdasarkan nilai E°.",
      "Menulis setengah persamaan, pemerhatian dan tindak balas redoks yang berlaku."
    ],
    definition: "Elektrolisis ialah proses penguraian sesuatu elektrolit (leburan atau larutan akueus) kepada unsur juzuknya apabila arus elektrik mengalir melaluinya. Dalam larutan akueus, air turut mengion separa (H₂O ⇌ H⁺ + OH⁻).",
    equation: "Anod (+) [Pengoksidaan]: Pilih anion nilai E° LEBIH NEGATIF / kurang positif (cth OH⁻: +0.40 V)\nKatod (−) [Penurunan]: Pilih kation nilai E° LEBIH POSITIF / kurang negatif\nSyarat Faktor E°: Elektrod lengai (karbon / platinum) & larutan halida sangat cair (0.0001–0.01 mol dm⁻³)",
    tables: [
      {
        title: "Analisis Penuh Elektrolisis Larutan CuSO₄ Menggunakan Elektrod Karbon",
        headers: ["Aspek", "Anod (+)", "Katod (−)"],
        rows: [
          ["Ion Hadir dalam Larutan", "Cu²⁺, H⁺, SO₄²⁻, OH⁻", "Cu²⁺, H⁺, SO₄²⁻, OH⁻"],
          ["Ion Tertarik", "SO₄²⁻ (+2.01 V), OH⁻ (+0.40 V)", "Cu²⁺ (+0.34 V), H⁺ (0.00 V)"],
          ["Ion Dipilih Dinyahcas", "OH⁻ (nilai E° kurang positif berbanding SO₄²⁻)", "Cu²⁺ (nilai E° lebih positif berbanding H⁺)"],
          ["Setengah Persamaan", "4OH⁻ → O₂ + 2H₂O + 4e⁻", "Cu²⁺ + 2e⁻ → Cu"],
          ["Pemerhatian & Hasil", "Gelembung gas tidak berwarna (Gas oksigen, O₂)", "Pepejal perang terenap (Logam kuprum, Cu)"],
          ["Tindak Balas", "Pengoksidaan", "Penurunan"]
        ]
      }
    ],
    workedExample: "Elektrolisis Larutan 0.0001 M NaCl / H₂SO₄ / K₂SO₄ cair (elektrod karbon):\n• Di Anod (+): OH⁻ (+0.40 V) kurang positif daripada Cl⁻ (+1.36 V) atau SO₄²⁻ (+2.01 V) → 4OH⁻ → O₂ + 2H₂O + 4e⁻ (Gas O₂ nyalakan kayu uji berbara).\n• Di Katod (−): H⁺ (0.00 V) lebih positif daripada Na⁺ (−2.71 V) atau K⁺ (−2.92 V) → 2H⁺ + 2e⁻ → H₂ (Gas H₂ bunyi 'pop').\n• Nota CuSO₄ elektrod karbon selepas 40 minit: Warna biru larutan semakin pudar kerana kepekatan ion Cu²⁺ berkurang.",
    spmTip: "Hafal setengah persamaan OH⁻ yang sentiasa keluar SPM: 4OH⁻ → O₂ + 2H₂O + 4e⁻ (4, 1, 2, 4)!"
  },
  {
    id: "kssm-t5-s6",
    chapterId: "T5-B1",
    spCode: "T5 • Topik 6",
    subtopic: "Sel Elektrolisis: Faktor Kepekatan Larutan",
    objectives: [
      "Menentukan ion yang dinyahcas di anod apabila larutan halida pekat digunakan.",
      "Menulis setengah persamaan, pemerhatian dan ujian pengesahan gas halogen/hidrogen."
    ],
    definition: "Faktor kepekatan hanya berlaku di ANOD bagi larutan berkepekatan tinggi (M ≥ 0.1 mol dm⁻³) yang mengandungi ION HALIDA (Cl⁻, Br⁻, I⁻) dengan elektrod lengai (karbon/platinum). Di KATOD, pemilihan kation MASIH ditentukan oleh nilai E°!",
    equation: "Anod (Halida pekat):  2Cl⁻ → Cl₂ + 2e⁻  |  2Br⁻ → Br₂ + 2e⁻  |  2I⁻ → I₂ + 2e⁻\nKatod (Masih ikut nilai E°):  2H⁺ + 2e⁻ → H₂  (bagi NaCl / HCl / KI)  atau  Cu²⁺ + 2e⁻ → Cu (bagi CuCl₂)",
    tables: [
      {
        title: "Analisis Penuh Elektrolisis NaCl 1.0 mol dm⁻³ dengan Elektrod Karbon",
        headers: ["Aspek", "Anod (+)", "Katod (−)"],
        rows: [
          ["Ion Tertarik", "Cl⁻, OH⁻", "Na⁺, H⁺"],
          ["Ion Dinyahcas & Sebab", "Ion klorida (Cl⁻) — kepekatan ion Cl⁻ lebih tinggi daripada ion OH⁻", "Ion hidrogen (H⁺) — nilai E° H⁺ (0.00 V) kurang negatif daripada Na⁺ (−2.71 V)"],
          ["Setengah Persamaan", "2Cl⁻ → Cl₂ + 2e⁻ (Pengoksidaan)", "2H⁺ + 2e⁻ → H₂ (Penurunan)"],
          ["Pemerhatian & Hasil", "Gelembung gas kuning kehijauan (Gas klorin, Cl₂)", "Gelembung gas tidak berwarna (Gas hidrogen, H₂)"],
          ["Ujian Pengesahan", "Litmus biru lembap → merah → dilunturkan", "Kayu uji bernyala → bunyi 'pop'"]
        ]
      }
    ],
    workedExample: "Perbandingan Asid Pekat 1.0 M:\n• HCl 1.0 M (ada halida Cl⁻): Anod hasil gas kuning kehijauan Cl₂; Katod hasil H₂.\n• H₂SO₄ / HNO₃ 1.0 M (TIADA halida): Faktor kepekatan TIDAK terpakai → Anod masih nyahcas OH⁻ hasil gas O₂; Katod hasil H₂.\n• KI 1.0 M: Anod hasil larutan perang I₂ (ujian kanji bertukar biru tua); Katod hasil H₂.",
    spmTip: "Perangkap SPM! Jangan guna faktor kepekatan untuk SO₄²⁻ atau NO₃⁻ walaupun kepekatan 1.0 M atau 2.0 M! Faktor kepekatan HANYA untuk ion halida (Cl⁻, Br⁻, I⁻) di anod."
  },
  {
    id: "kssm-t5-s7",
    chapterId: "T5-B1",
    spCode: "T5 • Topik 7",
    subtopic: "Sel Elektrolisis: Faktor Jenis Elektrod (Elektrod Aktif)",
    objectives: [
      "Menerangkan tindak balas di anod dan katod apabila elektrod logam aktif (cth kuprum, argentum) digunakan.",
      "Membezakan perubahan warna elektrolit antara elektrod karbon dan elektrod kuprum."
    ],
    definition: "Apabila elektrod logam aktif (seperti kuprum atau argentum) digunakan dalam larutan garam logamnya sendiri, TIADA anion dipilih untuk dinyahcas di anod — sebaliknya atom logam di anod mengion melarut ke dalam elektrolit.",
    equation: "Anod Aktif (Cu): Cu → Cu²⁺ + 2e⁻ (Menipis)   |   Katod (Cu): Cu²⁺ + 2e⁻ → Cu (Menebal)\nAnod Aktif (Ag): Ag → Ag⁺ + e⁻ (Menipis)    |   Katod (Ag): Ag⁺ + e⁻ → Ag (Menebal)",
    tables: [
      {
        title: "Analisis Elektrolisis CuSO₄ Menggunakan Elektrod Kuprum",
        headers: ["Aspek", "Anod (+) — Elektrod Aktif Cu", "Katod (−) — Elektrod Cu"],
        rows: [
          ["Ion Tertarik", "SO₄²⁻, OH⁻", "Cu²⁺, H⁺"],
          ["Tindak Balas Terpilih & Sebab", "TIADA anion dinyahcas! Atom kuprum mengion kerana anod kuprum ialah elektrod aktif.", "Ion Cu²⁺ dipilih dinyahcas kerana nilai E° Cu²⁺ (+0.34 V) lebih positif daripada H⁺ (0.00 V)."],
          ["Setengah Persamaan", "Cu → Cu²⁺ + 2e⁻ (Pengoksidaan; Cu agen penurunan)", "Cu²⁺ + 2e⁻ → Cu (Penurunan; Cu²⁺ agen pengoksidaan)"],
          ["Pemerhatian", "Elektrod kuprum menipis", "Pepejal perang terenap / elektrod menebal"]
        ]
      }
    ],
    workedExample: "Mengapa warna biru larutan CuSO₄ TIDAK BERUBAH apabila elektrod kuprum digunakan?\n• Kerana kadar pembentukan ion Cu²⁺ di anod adalah SAMA dengan kadar penyahcasan ion Cu²⁺ di katod, maka kepekatan ion Cu²⁺ dalam larutan kekal malar!",
    spmTip: "Elektrod KARBON dan PLATINUM ialah elektrod lengai (tidak menipis di anod). Elektrod logam lain seperti Cu, Ag, Zn, Mg menipis jika dijadikan anod!"
  },
  {
    id: "kssm-t5-s8",
    chapterId: "T5-B1",
    spCode: "T5 • Topik 8",
    subtopic: "Pengaratan Besi & Pencegahannya",
    objectives: [
      "Menyatakan pemerhatian dan inferens kesan logam lain [MAZ] vs [CuA] terhadap pengaratan besi.",
      "Menulis setengah persamaan pengoksidaan dan penurunan bagi pengaratan.",
      "Menghuraikan 3 kaedah pencegahan pengaratan besi."
    ],
    definition: "Pengaratan ialah kakisan logam besi (tindak balas redoks apabila besi bersentuh dengan air dan oksigen). Logam lebih elektropositif daripada besi [MAZ: Mg, Al, Zn] mencegah pengaratan besi; logam kurang elektropositif daripada besi [CuA: Cu, Ag] mempercepat pengaratan besi.",
    equation: "Penurunan (sama bagi kedua-dua kes): O₂ + 2H₂O + 4e⁻ → 4OH⁻\nBesi + Logam lebih elektropositif (Mg/Al/Zn): Mg → Mg²⁺ + 2e⁻ (Besi dilindungi)   |   Besi + Logam kurang elektropositif (Cu/Ag): Fe → Fe²⁺ + 2e⁻ (Besi berkarat)",
    tables: [
      {
        title: "Jadual 1: Eksperimen Agar-agar Panas + Fenolftalein + K₃Fe(CN)₆",
        headers: ["Aspek", "Paku Besi Dililit [MAZ: Mg, Al, Zn]", "Paku Besi Dililit [CuA: Cu, Ag]"],
        rows: [
          ["Pemerhatian", "Tompok MERAH JAMBU terhasil (kehadiran OH⁻)", "Tompok BIRU TUA terhasil (kehadiran ion Fe²⁺)"],
          ["Inferens", "Mg/Al/Zn lebih elektropositif daripada besi. Paku besi TIDAK berkarat.", "Cu/Ag kurang elektropositif daripada besi. Paku besi BERKARAT."],
          ["Pengoksidaan (Agen Penurunan)", "Mg → Mg²⁺ + 2e⁻ (Logam MAZ dioksidakan)", "Fe → Fe²⁺ + 2e⁻ (Besi dioksidakan)"],
          ["Penurunan", "O₂ + 2H₂O + 4e⁻ → 4OH⁻", "O₂ + 2H₂O + 4e⁻ → 4OH⁻"]
        ]
      },
      {
        title: "Jadual 2: 3 Kaedah Pencegahan Pengaratan Besi",
        headers: ["Kaedah", "Contoh & Penerangan Ringkas"],
        rows: [
          ["1. Permukaan Perlindungan", "Cat, gris, lapisan plastik, penggalvanian (lapisan zink), penyaduran timah (stanum), penyaduran kromium — menghalang besi bersentuh dengan air & O₂."],
          ["2. Perlindungan Logam Korban", "Besi disambung kepada logam lebih elektropositif (Mg / Zn / Al) pada tiang jambatan, paip bawah tanah atau badan kapal — logam korban terkakis terlebih dahulu."],
          ["3. Pengaloian", "Besi dialoikan dengan karbon, kromium dan nikel membentuk keluli nirkarat (lapisan kromium oksida tahan kakisan)."]
        ]
      }
    ],
    workedExample: "Ujian Penunjuk dalam Eksperimen Pengaratan:\n• Larutan kalium heksasianoferat(III), K₃Fe(CN)₆: mengesan kehadiran ion Fe²⁺ (tompok biru tua).\n• Fenolftalein: mengesan kehadiran ion hidroksida, OH⁻ (tompok merah jambu).",
    spmTip: "Tip hafalan: [MAZ] (Mg, Al, Zn) = Merah Jambu = Mencegah pengaratan! [CuA] (Cu, Ag) = Biru Tua = Mempercepat pengaratan!"
  },

  /* ===================== BAB 2 (10.0): SEBATIAN KARBON (Topik 9–13) ===================== */
  {
    id: "kssm-t5-s9",
    chapterId: "T5-B2",
    spCode: "T5 • Topik 9",
    subtopic: "Siri Homolog: Alkana, Alkena, Alkuna, Alkohol & Asid Karboksilik",
    objectives: [
      "Menyatakan 5 ciri siri homolog serta kumpulan berfungsi dan formula am setiap siri.",
      "Membina formula molekul, formula struktur dan nama IUPAC bagi 4 ahli pertama setiap siri homolog."
    ],
    definition: "Hidrokarbon ialah sebatian organik yang mengandungi unsur karbon dan hidrogen sahaja. Hidrokarbon tepu mempunyai ikatan tunggal antara atom karbon sahaja (alkana); hidrokarbon tak tepu mempunyai sekurang-kurangnya satu ikatan ganda dua (alkena) atau ganda tiga (alkuna) antara atom karbon.",
    equation: "Nama Induk (C1–C10): 1-Met, 2-Et, 3-Prop, 4-But, 5-Pent, 6-Heks, 7-Hept, 8-Okt, 9-Non, 10-Dek\n5 Ciri Siri Homolog: (1) Formula am sama, (2) Kumpulan berfungsi sama, (3) Sifat kimia sama, (4) Ahli berturutan berbeza CH₂ / JMR=14, (5) Sifat fizik berubah beransur-ansur.",
    tables: [
      {
        title: "Jadual 1: Ringkasan 6 Siri Homolog, Kumpulan Berfungsi & Formula Am",
        headers: ["Siri Homolog", "Kumpulan Berfungsi", "Formula Am", "Akhiran", "Jenis Sebatian"],
        rows: [
          ["Alkana", "Ikatan tunggal (−C−C−)", "CₙH₂ₙ₊₂ (n = 1,2,3..)", "−ana", "Hidrokarbon tepu"],
          ["Alkena", "Ikatan ganda dua (−C=C−)", "CₙH₂ₙ (n = 2,3,4..)", "−ena", "Hidrokarbon tak tepu"],
          ["Alkuna", "Ikatan ganda tiga (−C≡C−)", "CₙH₂ₙ₋₂ (n = 2,3,4..)", "−una", "Hidrokarbon tak tepu"],
          ["Alkohol", "Hidroksil (−OH)", "CₙH₂ₙ₊₁OH (n = 1,2,3..)", "−ol", "Bukan hidrokarbon"],
          ["Asid karboksilik", "Karboksil (−COOH)", "CₙH₂ₙ₊₁COOH (n = 0,1,2,3..)", "−oik", "Bukan hidrokarbon"],
          ["Ester", "Karboksilat (−COO−)", "CₘH₂ₘ₊₁COOCₙH₂ₙ₊₁ (m=0.., n=1..)", "−oat", "Bukan hidrokarbon"]
        ]
      },
      {
        title: "Jadual 2: 4 Ahli Pertama Setiap Siri Homolog",
        headers: ["Bil. Ahli", "Alkana", "Alkena", "Alkuna", "Alkohol", "Asid Karboksilik"],
        rows: [
          ["Ahli ke-1", "Metana (CH₄)", "Etena (C₂H₄)", "Etuna (C₂H₂)", "Metanol (CH₃OH)", "Asid metanoik (HCOOH)"],
          ["Ahli ke-2", "Etana (C₂H₆)", "Propena (C₃H₆)", "Propuna (C₃H₄)", "Etanol (C₂H₅OH)", "Asid etanoik (CH₃COOH)"],
          ["Ahli ke-3", "Propana (C₃H₈)", "But-1-ena (C₄H₈)", "But-1-una (C₄H₆)", "Propan-1-ol (C₃H₇OH)", "Asid propanoik (C₂H₅COOH)"],
          ["Ahli ke-4", "Butana (C₄H₁₀)", "Pent-1-ena (C₅H₁₀)", "Pent-1-una (C₅H₈)", "Butan-1-ol (C₄H₉OH)", "Asid butanoik (C₃H₇COOH)"]
        ]
      }
    ],
    workedExample: "Awas Bilangan Karbon Ahli ke-3 Alkena & Asid Karboksilik!\n• Alkena bermula pada n = 2 (Etena), maka ahli ke-3 ialah But-1-ena (C₄H₈, 4 atom karbon).\n• Asid karboksilik bermula pada n = 0 (HCOOH, 1 karbon), maka ahli ke-3 ialah Asid propanoik (C₂H₅COOH, n = 2, 3 atom karbon).",
    spmTip: "Semasa melukis formula struktur, pastikan setiap atom karbon mempunyai tepat 4 ikatan, oksigen 2 ikatan, dan hidrogen 1 ikatan! Alkohol & asid karboksilik ialah BUKAN hidrokarbon kerana ada atom oksigen."
  },
  {
    id: "kssm-t5-s10",
    chapterId: "T5-B2",
    spCode: "T5 • Topik 10",
    subtopic: "Siri Homolog Ester & Penamaan IUPAC",
    objectives: [
      "Mengenal pasti kumpulan berfungsi karboksilat (−COO−) dan formula am ester.",
      "Membina formula molekul, formula struktur dan menamakan ester berdasarkan alkohol dan asid karboksilik."
    ],
    definition: "Ester ialah sebatian organik bukan hidrokarbon yang mempunyai kumpulan berfungsi karboksilat (−COO−) dan formula am CₘH₂ₘ₊₁COOCₙH₂ₙ₊₁ (m = 0,1,2...; n = 1,2,3...). Nama ester diterbitkan daripada BAHAGIAN ALKOHOL diikuti BAHAGIAN ASID KARBOKSILIK.",
    equation: "Alkohol (gantikan akhiran '−ol' kepada '−il') + Asid karboksilik (tukar '−oik' kepada '−oat')\nContoh: Etanol + Asid etanoik → Etil etanoat (CH₃COOC₂H₅) + H₂O",
    mindMap: {
      type: "flow",
      title: "Panduan Menamakan Ester daripada Formula Struktur",
      steps: [
        { title: "1. Cari −C(=O)−O−", desc: "Potong garis putus-putus tepat di antara C=O dan −O− (pisahkan bahagian asid karboksilik dan bahagian alkohol)" },
        { title: "2. Bahagian C=O (Asid)", desc: "Kira jumlah atom C di bahagian C=O (termasuk C pada C=O) → nama '−oat'" },
        { title: "3. Bahagian −O− (Alkohol)", desc: "Kira jumlah atom C di bahagian −O− → nama '−il'" },
        { title: "4. Susun Nama", desc: "Tulis nama ALKOHOL (−il) DI HADAPAN, diikuti nama ASID (−oat) DI BELAKANG!" }
      ]
    },
    tables: [
      {
        title: "Jadual Penamaan Ester",
        headers: ["Alkohol (→ −il)", "Asid Karboksilik (→ −oat)", "Formula Molekul Ester", "Nama Ester"],
        rows: [
          ["Metanol → Metil", "Asid etanoik → etanoat", "CH₃COOCH₃", "Metil etanoat"],
          ["Etanol → Etil", "Asid etanoik → etanoat", "CH₃COOC₂H₅", "Etil etanoat"],
          ["Propanol → Propil", "Asid etanoik → etanoat", "CH₃COOC₃H₇", "Propil etanoat"],
          ["Metanol → Metil", "Asid butanoik → butanoat", "C₃H₇COOCH₃", "Metil butanoat"],
          ["Etanol → Etil", "Asid butanoik → butanoat", "C₃H₇COOC₂H₅", "Etil butanoat (bau mangga)"],
          ["Propan-1-ol → Propil", "Asid metanoik → metanoat", "HCOOC₃H₇", "Propil metanoat"]
        ]
      }
    ],
    workedExample: "Contoh KSSM: CH₃−C(=O) | −O−CH₂−CH₂−CH₃.\n• Sebelah C=O ada 2 karbon → daripada asid etanoik → etanoat.\n• Sebelah −O− ada 3 karbon → daripada propanol → propil.\n• Nama ester: Propil etanoat.",
    spmTip: "Jangan tertukar urutan! Dalam FORMULA molekul ester (R−COO−R'), bahagian ASID ditulis di KIRI dan ALKOHOL di KANAN; tetapi dalam NAMA ester, ALKOHOL (−il) ditulis di DEPAN dan ASID (−oat) di BELAKANG!"
  },
  {
    id: "kssm-t5-s11",
    chapterId: "T5-B2",
    spCode: "T5 • Topik 11",
    subtopic: "Isomer dan Penamaan IUPAC",
    objectives: [
      "Menyatakan maksud isomer dan keisomeran.",
      "Membina dan menamakan isomer bagi alkana, alkena dan alkohol (sehingga 4 karbon) mengikut IUPAC."
    ],
    definition: "Isomer ialah molekul-molekul yang mempunyai formula molekul yang sama tetapi formula struktur yang berbeza. Keisomeran ialah fenomena suatu sebatian yang mempunyai formula molekul sama tetapi dua atau lebih formula struktur yang berbeza.",
    equation: "Isomer mempunyai: Formula molekul & JMR SAMA, Sifat kimia SAMA (jika siri homolog sama), tetapi Formula struktur & Sifat fizik (takat didih) BERBEZA.",
    tables: [
      {
        title: "Jadual 1: Bilangan Isomer bagi C1 hingga C4",
        headers: ["Bil. Atom Karbon", "Alkana", "Alkena", "Alkohol"],
        rows: [
          ["1 (Met)", "0", "0 (tiada)", "0"],
          ["2 (Et)", "0", "0", "0"],
          ["3 (Prop)", "0", "0", "2 (Propan-1-ol, Propan-2-ol)"],
          ["4 (But)", "2", "3", "4"]
        ]
      },
      {
        title: "Jadual 2: Senarai Lengkap Isomer Utama Kimia KSSM",
        headers: ["Sebatian (Formula)", "Senarai Nama IUPAC Semua Isomer"],
        rows: [
          ["Butana (C₄H₁₀) — 2 isomer", "1. Butana  |  2. 2-metilpropana"],
          ["Butena (C₄H₈) — 3 isomer", "1. But-1-ena  |  2. But-2-ena  |  3. 2-metilpropena"],
          ["Propanol (C₃H₇OH) — 2 isomer", "1. Propan-1-ol  |  2. Propan-2-ol"],
          ["Butanol (C₄H₉OH) — 4 isomer", "1. Butan-1-ol  |  2. Butan-2-ol  |  3. 2-metilpropan-1-ol  |  4. 2-metilpropan-2-ol"]
        ]
      }
    ],
    workedExample: "Cara Penamaan IUPAC KSSM:\n1. 2-metilbut-2-ena: Rantai terpanjang = 4 karbon (but), ikatan ganda dua di antara C2–C3 (but-2-ena), kumpulan alkil metil (−CH₃) pada karbon ke-2.\n2. 2-metilpropan-2-ol: Rantai terpanjang = 3 karbon (propan), kumpulan hidroksil (−OH) pada karbon ke-2 (−2-ol), kumpulan metil pada karbon ke-2.",
    spmTip: "PERINGATAN KERAS KSSM: Apabila melukis kumpulan hidroksil alkohol di bahagian atas/bawah rantai, pastikan ikatan daripada atom karbon dipadankan kepada atom OKSIGEN (C—OH), BUKAN kepada hidrogen (C—HO)!"
  },
  {
    id: "kssm-t5-s12",
    chapterId: "T5-B2",
    spCode: "T5 • Topik 12",
    subtopic: "Penghidrogenan Alkena → Alkana & Kejelagaan Pembakaran",
    objectives: [
      "Membina persamaan kimia bagi penghidrogenan alkena kepada alkana berserta syaratnya.",
      "Membandingkan kejelagaan pembakaran alkana dan alkena dengan menghitung peratus jisim karbon per molekul."
    ],
    definition: "Penghidrogenan (penambahan hidrogen) menukarkan alkena (hidrokarbon tak tepu) kepada alkana (hidrokarbon tepu) dengan kehadiran mangkin Nikel (Ni) atau Platinum (Pt) pada suhu 180 °C.",
    equation: "Penghidrogenan:  CₙH₂ₙ + H₂  ──(Ni / Pt, 180 °C)──▶  CₙH₂ₙ₊₂   (cth: C₂H₄ + H₂ → C₂H₆)\n% Karbon mengikut jisim = [Jisim atom karbon dalam molekul / JMR molekul] × 100%",
    tables: [
      {
        title: "Perbandingan Pembakaran Heksana vs Heksena",
        headers: ["Hidrokarbon", "Jenis Hidrokarbon", "Peratus Karbon Mengikut Jisim per Molekul", "Pemerhatian Kejelagaan"],
        rows: [
          ["Heksana (C₆H₁₄)", "Hidrokarbon tepu (alkana)", "[6(12) / (6(12)+14(1))] × 100% = 72/86 × 100% = 83.72%", "Kurang jelaga dihasilkan"],
          ["Heksena (C₆H₁₂)", "Hidrokarbon tak tepu (alkena)", "[6(12) / (6(12)+12(1))] × 100% = 72/84 × 100% = 85.71%", "Lebih banyak jelaga dihasilkan"]
        ]
      }
    ],
    workedExample: "Klon SPM KSSM: Mengapakah butana (C₄H₁₀) lebih sesuai sebagai bahan api dapur mudah alih berbanding butena (C₄H₈)?\n• % C dalam butana (C₄H₁₀) = [4(12) / (48+10)] × 100% = 82.76%.\n• % C dalam butena (C₄H₈) = [4(12) / (48+8)] × 100% = 85.71%.\n• Peratus karbon mengikut jisim per molekul butana lebih RENDAH daripada butena → pembakaran butana menghasilkan kurang jelaga (nyalaan lebih bersih).",
    spmTip: "Semakin tinggi peratus karbon mengikut jisim per molekul, semakin banyak jelaga dihasilkan semasa pembakaran. Wajib tunjukkan pengiraan % C jika soalan bernilai 3–4 markah!"
  },
  {
    id: "kssm-t5-s13",
    chapterId: "T5-B2",
    spCode: "T5 • Topik 13",
    subtopic: "Carta Alir Pertukaran Siri Homolog: Alkena ⇌ Alkohol → Asid Karboksilik → Ester",
    objectives: [
      "Membina peta minda / carta alir pertukaran antara alkena, alkohol, asid karboksilik dan ester.",
      "Menulis persamaan kimia seimbang beserta reagen dan syarat tindak balas yang tepat."
    ],
    definition: "Ahli-ahli siri homolog boleh ditukarkan antara satu sama lain melalui tindak balas penghidratan, pendehidratan, pengoksidaan dan pengesteran.",
    equation: "Etena + H₂O ⇌ Etanol   |   Etanol + 2[O] → Asid etanoik + H₂O   |   Asid etanoik + Etanol → Etil etanoat + H₂O",
    mindMap: {
      type: "flow",
      title: "Carta Alir Penukaran 4 Siri Homolog",
      steps: [
        { title: "ALKENA (C₂H₄)", desc: "Penghidratan (+ Stim H₂O; H₃PO₄ pekat, 300 °C, 60 atm) →" },
        { title: "ALKOHOL (C₂H₅OH)", desc: "Pendehidratan (serpihan porselin panas) ← balik ke Alkena | Pengoksidaan (+ 2[O]; KMnO₄/K₂Cr₂O₇ berasid) →" },
        { title: "ASID KARBOKSILIK (CH₃COOH)", desc: "Pengesteran (+ Alkohol + H₂SO₄ pekat, panaskan) →" },
        { title: "ESTER (CH₃COOC₂H₅ + H₂O)", desc: "Sebatian berbau harum / buah-buahan" }
      ]
    },
    tables: [
      {
        title: "Jadual Induk 4 Tindak Balas Penukaran (Contoh 2 Karbon)",
        headers: ["Pertukaran", "Nama Tindak Balas", "Reagen & Syarat", "Persamaan Kimia"],
        rows: [
          ["Alkena → Alkohol", "Penghidratan", "Stim (H₂O), Mangkin asid fosforik pekat (H₃PO₄), 300 °C, 60 atm", "C₂H₄ + H₂O → C₂H₅OH"],
          ["Alkohol → Alkena", "Pendehidratan", "Serpihan porselin panas / aluminium oksida (Al₂O₃)", "C₂H₅OH → C₂H₄ + H₂O"],
          ["Alkohol → Asid karboksilik", "Pengoksidaan", "Larutan KMnO₄ berasid (ungu → tak berwarna) ATAU K₂Cr₂O₇ berasid (jingga → hijau)", "C₂H₅OH + 2[O] → CH₃COOH + H₂O"],
          ["Asid + Alkohol → Ester", "Pengesteran", "Mangkin asid sulfurik pekat (H₂SO₄), pemanasan", "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O"]
        ]
      }
    ],
    workedExample: "Penilaian Kendiri KSSM:\n• Penghidratan propena: C₃H₆ + H₂O → C₃H₇OH.\n• Pengoksidaan butanol: C₄H₉OH + 2[O] → C₃H₇COOH + H₂O.\n• Pendehidratan butanol: C₄H₉OH → C₄H₈ + H₂O.\n• Pengesteran asid etanoik + propanol: CH₃COOH + C₃H₇OH → CH₃COOC₃H₇ + H₂O.",
    spmTip: "Awas! Dalam pengoksidaan alkohol kepada asid karboksilik, formula alkil berkurang 1 karbon kerana satu C masuk ke dalam −COOH: C₄H₉OH → C₃H₇COOH (bukan C₄H₉COOH!)."
  },

  /* ===================== BAB 3 (11.0): TERMOKIMIA (Topik 14–19) ===================== */
  {
    id: "kssm-t5-s14",
    chapterId: "T5-B3",
    spCode: "T5 • Topik 14",
    subtopic: "Tindak Balas Eksotermik & Endotermik",
    objectives: [
      "Mengelaskan contoh tindak balas eksotermik dan endotermik.",
      "Melukis gambar rajah aras tenaga bagi kedua-dua tindak balas.",
      "Menyatakan 4 maklumat yang dirumuskan daripada gambar rajah aras tenaga."
    ],
    definition: "Tindak balas eksotermik membebaskan haba ke persekitaran (ΔH negatif, suhu persekitaran meningkat). Tindak balas endotermik menyerap haba daripada persekitaran (ΔH positif, suhu persekitaran menurun).",
    equation: "Eksotermik = Haba dibebaskan ke persekitaran (ΔH = −, Suhu ↑)   |   Endotermik = Haba diserap daripada persekitaran (ΔH = +, Suhu ↓)",
    mindMap: {
      type: "flow",
      title: "5 Langkah Melukis Gambar Rajah Aras Tenaga",
      steps: [
        { title: "1. Paksi Tenaga", desc: "Lukis anak panah menegak ke atas dan labelkan 'Tenaga'" },
        { title: "2. Dua Aras", desc: "Lukis 2 garis melintang (Kiri = Bahan tindak balas; Kanan = Hasil tindak balas)" },
        { title: "3. Anak Panah", desc: "Lukis anak panah dari aras Bahan ke aras Hasil (Turun = Ekso; Naik = Endo)" },
        { title: "4. Formula Bahan/Hasil", desc: "Tulis formula kimia / ion seimbang pada aras masing-masing" },
        { title: "5. Label ΔH", desc: "Tulis ΔH dengan tanda + / −, nilai dan unit kJ mol⁻¹ di sisi anak panah" }
      ]
    },
    tables: [
      {
        title: "Jadual Perbandingan Lengkap Eksotermik vs Endotermik",
        headers: ["Aspek", "Tindak Balas Eksotermik", "Tindak Balas Endotermik"],
        rows: [
          ["Pemindahan Haba & ΔH", "Membebaskan haba ke persekitaran | ΔH = −x kJ mol⁻¹", "Menyerap haba daripada persekitaran | ΔH = +y kJ mol⁻¹"],
          ["Suhu Persekitaran (Bekas & Larutan)", "MENINGKAT (bekas terasa panas)", "MENURUN (bekas terasa sejuk)"],
          ["Jumlah Kandungan Tenaga", "Tenaga bahan tindak balas > Tenaga hasil tindak balas", "Tenaga bahan tindak balas < Tenaga hasil tindak balas"],
          ["Pemutusan vs Pembentukan Ikatan", "Haba diserap (putus ikatan bahan) < Haba dibebaskan (bentuk ikatan hasil)", "Haba diserap (putus ikatan bahan) > Haba dibebaskan (bentuk ikatan hasil)"],
          ["Contoh & Aplikasi KSSM", "Respirasi, pembakaran, peneutralan, melarutkan asid/alkali dalam air, Pek Panas (CaCl₂ kontang + air)", "Fotosintesis, penguraian haba karbonat/nitrat, melarutkan NH₄Cl / Na₂S₂O₃ dalam air, Pek Sejuk (NH₄NO₃ + air)"]
        ]
      }
    ],
    workedExample: "4 Maklumat daripada Gambar Rajah Aras Tenaga HCl + NaOH → NaCl + H₂O, ΔH = −57.3 kJ mol⁻¹:\n1. Tindak balas ini ialah tindak balas eksotermik.\n2. Apabila 1 mol HCl bertindak balas dengan 1 mol NaOH membentuk 1 mol NaCl dan 1 mol H₂O, 57.3 kJ haba dibebaskan ke persekitaran.\n3. Jumlah kandungan tenaga bahan tindak balas lebih tinggi daripada jumlah kandungan tenaga hasil tindak balas.\n4. Tenaga haba yang diserap untuk memutuskan ikatan dalam bahan lebih rendah daripada tenaga haba yang dibebaskan semasa pembentukan ikatan dalam hasil.",
    spmTip: "Semasa melukis gambar rajah aras tenaga, jangan lupa label 'Tenaga' pada paksi menegak dan tanda negatif/positif pada nilai ΔH! Kehilangan tanda − / + hilang markah."
  },
  {
    id: "kssm-t5-s15",
    chapterId: "T5-B3",
    spCode: "T5 • Topik 15",
    subtopic: "Haba Pemendakan",
    objectives: [
      "Menyatakan maksud haba pemendakan.",
      "Menghitung haba pemendakan menggunakan 3 langkah pengiraan KSSM dan melukis gambar rajah aras tenaga."
    ],
    definition: "Haba pemendakan ialah perubahan haba apabila 1 mol mendakan terbentuk daripada ion-ionnya di dalam larutan akueus.",
    equation: "Langkah 1: n = MV / 1000   |   Langkah 2: Q = mcθ   |   Langkah 3: ΔH = ± Q / n  (kJ mol⁻¹)\n[m = jumlah isi padu kedua-dua larutan; c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1 g cm⁻³]",
    mindMap: {
      type: "flow",
      title: "Carta Alir 3 Langkah Pengiraan Termokimia",
      steps: [
        { title: "Langkah 1: Cari Mol (n)", desc: "n = MV/1000 bagi kation & anion (pilih bahan pengehad jika berbeza)" },
        { title: "Langkah 2: Cari Haba (Q)", desc: "Q = mcθ (m = V₁ + V₂; θ = T akhir − purata T awal) → tukar J kepada kJ (÷1000)" },
        { title: "Langkah 3: Cari ΔH", desc: "ΔH = Q / n (Letak tanda '−' jika suhu naik/eksotermik; '+' jika suhu turun/endotermik)" }
      ]
    },
    workedExample: "Contoh 2 KSSM: 50 cm³ AgNO₃ 0.5 M + 50 cm³ NaCl 0.5 M; suhu naik 30.0 °C → 33.0 °C.\n• Persamaan ion: Ag⁺ + Cl⁻ → AgCl\n• Langkah 1: n(Ag⁺) = n(Cl⁻) = (0.5 × 50) / 1000 = 0.025 mol → n(AgCl) = 0.025 mol.\n• Langkah 2: Q = (50 + 50) × 4.2 × (33.0 − 30.0) = 100 × 4.2 × 3.0 = 1260 J = 1.26 kJ.\n• Langkah 3: ΔH = −1.26 / 0.025 = −50.4 kJ mol⁻¹.\n• Persamaan termokimia: AgNO₃ + NaCl → AgCl + NaNO₃   ΔH = −50.4 kJ mol⁻¹.\n\nNota Pemendakan Endotermik (Latihan 2): Pemendakan MgCO₃ menurunkan suhu (28.5 °C → 25.0 °C) → ΔH bertanda POSITIF (+).",
    spmTip: "Menggantikan K₂SO₄ dengan Na₂SO₄ (pada isi padu & kemolaran sama) untuk memendakkan PbSO₄ menghasilkan perubahan suhu yang SAMA kerana persamaan ion sebenar masih sama (Pb²⁺ + SO₄²⁻ → PbSO₄)!"
  },
  {
    id: "kssm-t5-s16",
    chapterId: "T5-B3",
    spCode: "T5 • Topik 16",
    subtopic: "Haba Penyesaran",
    objectives: [
      "Menyatakan maksud haba penyesaran.",
      "Menghitung haba penyesaran logam dan melukis gambar rajah aras tenaga."
    ],
    definition: "Haba penyesaran ialah perubahan haba apabila 1 mol logam disesarkan daripada larutan garamnya oleh logam yang lebih elektropositif.",
    equation: "n = MV / 1000 (daripada larutan garam)  |  Q = mcθ (m = isi padu larutan sahaja)  |  ΔH = − Q / n\nContoh KSSM: Fe + CuSO₄ → FeSO₄ + Cu (ΔH = −250 kJ mol⁻¹)  |  Zn + CuSO₄ → ZnSO₄ + Cu (ΔH = −217 kJ mol⁻¹)",
    content: "• Mengapa serbuk logam (cth Zn / Mg) ditambah secara BERLEBIHAN? Supaya semua ion logam dalam larutan (cth ion Cu²⁺ / Ag⁺) disesarkan dengan lengkap.\n• Dalam Q = mcθ bagi haba penyesaran, jisim m hanya mengambil kira ISI PADU LARUTAN GARAM sahaja (jisim pepejal logam diabaikan).\n• Jika isi padu larutan digandakan (cth 50 cm³ → 100 cm³ pada kepekatan sama), bilangan mol berganda 2× dan haba Q berganda 2×, maka nilai ΔH (haba penyesaran per 1 mol) KEKAL SAMA!",
    workedExample: "Soalan KSSM: Serbuk zink berlebihan + 50 cm³ CuSO₄ 0.2 M; suhu naik 28.0 °C → 38.0 °C.\n• Persamaan ion: Zn + Cu²⁺ → Zn²⁺ + Cu.\n• Langkah 1: n(Cu²⁺) = n(Cu) = (0.2 × 50) / 1000 = 0.01 mol.\n• Langkah 2: Q = 50 × 4.2 × (38.0 − 28.0) = 2100 J = 2.1 kJ.\n• Langkah 3: ΔH = −2.1 / 0.01 = −210 kJ mol⁻¹.",
    spmTip: "Semakin jauh jarak antara dua logam dalam Siri Keupayaan Elektrod Piawai (beza nilai E° lebih besar), semakin tinggi nilai haba penyesaran! (Mg + CuSO₄ > Zn + CuSO₄ > Fe + CuSO₄)."
  },
  {
    id: "kssm-t5-s17",
    chapterId: "T5-B3",
    spCode: "T5 • Topik 17",
    subtopic: "Haba Peneutralan — Pengiraan",
    objectives: [
      "Menyatakan maksud haba peneutralan.",
      "Menghitung haba peneutralan termasuk purata suhu awal dan melukis gambar rajah aras tenaga."
    ],
    definition: "Haba peneutralan ialah perubahan haba apabila 1 mol air terbentuk daripada tindak balas peneutralan antara asid dan alkali.",
    equation: "H⁺(ak) + OH⁻(ak) → H₂O(ce)   |   Purata suhu awal = (T asid + T alkali) / 2\nm = V asid + V alkali   |   Q = mcθ   |   ΔH = − Q / n(H₂O)",
    content: "• Mengapakah nilai haba peneutralan eksperimen (cth −54.6 kJ mol⁻¹) lebih rendah daripada nilai teori (−57.3 kJ mol⁻¹)? Kerana sebahagian haba hilang ke persekitaran dan diserap oleh cawan polistirena serta termometer.\n• Kesan perubahan isi padu separuh (50+50 cm³ → 25+25 cm³ pada kemolaran sama): Kenaikan suhu θ KEKAL SAMA kerana bilangan mol air menjadi separuh tetapi jumlah isi padu larutan yang dipanaskan juga menjadi separuh!",
    workedExample: "Contoh KSSM: 50 cm³ HCl 1.0 M (28.0 °C) + 50 cm³ NaOH 1.0 M (29.0 °C); T maks = 35.0 °C.\n• Langkah 1: n(H⁺) = n(OH⁻) = n(H₂O) = (1.0 × 50) / 1000 = 0.05 mol.\n• Langkah 2: Purata suhu awal = (28.0 + 29.0) / 2 = 28.5 °C → θ = 35.0 − 28.5 = 6.5 °C.\n  Q = (50 + 50) × 4.2 × 6.5 = 2730 J = 2.73 kJ.\n• Langkah 3: ΔH = −2.73 / 0.05 = −54.6 kJ mol⁻¹.",
    spmTip: "Hati-hati dengan definisi: Haba peneutralan merujuk kepada pembentukan '1 MOL AIR', bukan 1 mol asid atau 1 mol garam!"
  },
  {
    id: "kssm-t5-s18",
    chapterId: "T5-B3",
    spCode: "T5 • Topik 18",
    subtopic: "Haba Peneutralan: Perbandingan Kekuatan Asid & Alkali",
    objectives: [
      "Membandingkan haba peneutralan antara asid kuat/lemah dengan alkali kuat/lemah.",
      "Menerangkan mengapa haba peneutralan berkurang apabila asid lemah atau alkali lemah digunakan."
    ],
    definition: "Haba peneutralan dipengaruhi oleh kekuatan asid dan alkali. Haba peneutralan paling tinggi (~−57 kJ mol⁻¹) bagi asid kuat + alkali kuat, dan berkurang apabila melibatkan asid lemah (CH₃COOH) dan/atau alkali lemah (NH₃).",
    mindMap: {
      type: "flow",
      title: "Carta Alir 3 Langkah Penerangan Esei Haba Peneutralan Asid/Alkali Lemah",
      steps: [
        { title: "Langkah 1: Kenal Pasti & Pengionan", desc: "Asid etanoik (asid lemah) / Ammonia (alkali lemah) mengion SEPARA dalam air" },
        { title: "Langkah 2: Haba Diserap Semula", desc: "Sebahagian haba yang dibebaskan semasa peneutralan DISERAP dan digunakan untuk MENGIONKAN molekul asid lemah / alkali lemah dengan LENGKAP dalam air" },
        { title: "Langkah 3: Kesimpulan", desc: "Oleh itu, haba yang dibebaskan (haba peneutralan) menjadi LEBIH RENDAH" }
      ]
    },
    tables: [
      {
        title: "Jadual 4 Pasangan Kekuatan Asid–Alkali & Nilai ΔH",
        headers: ["Pasangan Asid + Alkali", "Persamaan Contoh", "Nilai ΔH (kJ mol⁻¹)", "Penerangan Ringkas"],
        rows: [
          ["Asid kuat + Alkali kuat", "HCl + NaOH → NaCl + H₂O", "−57 kJ mol⁻¹ (Tertinggi)", "Kedua-dua mengion lengkap dalam air; tiada haba diserap untuk pengionan."],
          ["Asid lemah + Alkali kuat", "CH₃COOH + NaOH → CH₃COONa + H₂O", "−55 kJ mol⁻¹", "CH₃COOH mengion separa; sebahagian haba diserap untuk pengionan lengkap CH₃COOH."],
          ["Asid kuat + Alkali lemah", "HCl + NH₃ → NH₄Cl", "−52 kJ mol⁻¹", "NH₃ mengion separa; sebahagian haba diserap untuk pengionan lengkap NH₃."],
          ["Asid lemah + Alkali lemah", "CH₃COOH + NH₃ → CH₃COONH₄", "−50 kJ mol⁻¹ (Terendah)", "Kedua-dua mengion separa; lebih banyak haba diserap untuk pengionan lengkap kedua-duanya."]
        ]
      }
    ],
    workedExample: "Nota Pengelasan KSSM:\n• Asid kuat monoprotik: HCl, HNO₃  |  Asid kuat diprotik: H₂SO₄\n• Asid lemah: CH₃COOH\n• Alkali kuat: NaOH, KOH  |  Alkali lemah: NH₃(ak).\nContoh: Untuk meningkatkan ΔH tindak balas HNO₃ + NH₃ (−52) kepada nilai tertinggi (−57), gantikan alkali lemah NH₃ dengan alkali kuat NaOH atau KOH.",
    spmTip: "Untuk asid kuat diprotik (H₂SO₄) + NaOH: 1 mol H₂SO₄ menghasilkan 2 mol air (114 kJ dibebaskan), tetapi HABA PENEUTRALAN per 1 mol air tetap −57 kJ mol⁻¹!"
  },
  {
    id: "kssm-t5-s19",
    chapterId: "T5-B3",
    spCode: "T5 • Topik 19",
    subtopic: "Haba Pembakaran",
    objectives: [
      "Menyatakan maksud haba pembakaran dan melukis susunan radas eksperimen.",
      "Menghitung haba pembakaran alkohol serta melukis gambar rajah aras tenaga.",
      "Menghubungkaitkan bilangan atom karbon per molekul alkohol dengan nilai haba pembakaran."
    ],
    definition: "Haba pembakaran ialah haba yang dibebaskan apabila 1 mol bahan dibakar dengan lengkap dalam oksigen, O₂ yang berlebihan.",
    equation: "Langkah 1: n = Jisim bahan terbakar / Jisim molar   |   Langkah 2: Q = m air × c × θ   |   Langkah 3: ΔH = − Q / n",
    content: "• Susunan radas wajib: Pelita berisi alkohol di atas bongkah kayu, bekas kuprum (konduktor haba baik) berisi air, termometer, dan PENGADANG ANGIN untuk mengurangkan kehilangan haba ke persekitaran.\n• Trend Siri Homolog Alkohol: Metanol (−725) → Etanol (−1370) → Propanol (−2021) → Butanol (−2670) → Pentanol (−3310 kJ mol⁻¹).\n• Sebab haba pembakaran meningkat menuruni siri alkohol: Apabila BILANGAN ATOM KARBON PER MOLEKUL bertambah, lebih banyak molekul CO₂ dan H₂O terbentuk, maka lebih banyak haba dibebaskan.",
    workedExample: "Contoh KSSM: 1.38 g etanol (Jisim molar = 46 g mol⁻¹) terbakar lengkap menaikkan suhu 200 cm³ air sebanyak 40 °C.\n• Langkah 1: n(C₂H₅OH) = 1.38 / 46 = 0.03 mol.\n• Langkah 2: Q = 200 × 4.2 × 40 = 33 600 J = 33.6 kJ.\n• Langkah 3: ΔH = −33.6 / 0.03 = −1120 kJ mol⁻¹.",
    spmTip: "Dalam Q = mcθ bagi haba pembakaran, m ialah jisim AIR di dalam bekas kuprum (bukan jisim alkohol!). Jisim alkohol yang terbakar hanya digunakan untuk mencari bilangan mol, n."
  },

  /* ===================== BAB 4 (12.0): POLIMER (Topik 20–22) ===================== */
  {
    id: "kssm-t5-s20",
    chapterId: "T5-B4",
    spCode: "T5 • Topik 20",
    subtopic: "Tindak Balas Pempolimeran",
    objectives: [
      "Menyatakan maksud polimer, monomer dan pempolimeran.",
      "Membandingkan pempolimeran penambahan dan pempolimeran kondensasi.",
      "Melukis persamaan tindak balas pempolimeran penambahan (polietena, polipropena, PVC, polistirena)."
    ],
    definition: "Polimer ialah molekul berantai panjang yang terhasil daripada pencantuman banyak ulangan unit asas. Unit asas polimer dinamakan monomer. Tindak balas pencantuman monomer menghasilkan polimer dinamakan pempolimeran.",
    equation: "Pempolimeran Etena:  n C₂H₄ → −(−CH₂−CH₂−)ₙ−  (n = bilangan monomer berulang yang banyak)",
    tables: [
      {
        title: "Jadual 1: Perbandingan Pempolimeran Penambahan vs Kondensasi",
        headers: ["Aspek", "Pempolimeran Penambahan", "Pempolimeran Kondensasi"],
        rows: [
          ["Jenis Monomer", "Melibatkan jenis monomer yang SAMA", "Melibatkan sekurang-kurangnya DUA jenis monomer yang berbeza"],
          ["Kumpulan Berfungsi Monomer", "Memiliki kumpulan berfungsi sama iaitu ikatan ganda dua antara atom karbon (C=C)", "Memiliki DUA kumpulan berfungsi yang berbeza (cth −NH₂ & −COCl / −OH & −COOH)"],
          ["Hasil Tindak Balas", "Polimer SAHAJA (tiada hasil sampingan)", "Polimer + satu hasil sampingan molekul kecil seperti H₂O atau HCl"],
          ["Contoh Polimer KSSM", "Polietena, Polipropena, Polivinil klorida (PVC), Polistirena", "Nilon (1,6-diaminoheksana + dekanadioil diklorida + HCl), Terilena"]
        ]
      },
      {
        title: "Jadual 2: Polimer, Monomer & Kegunaan dalam Kimia KSSM",
        headers: ["Polimer", "Monomer", "Jenis Pempolimeran", "Kegunaan"],
        rows: [
          ["Polietena", "Etena (CH₂=CH₂)", "Penambahan", "Beg plastik, botol plastik"],
          ["Polipropena", "Propena (CH₂=CH−CH₃)", "Penambahan", "Alat mainan kanak-kanak, tali plastik"],
          ["Polivinil klorida (PVC)", "Kloroetena (CH₂=CHCl)", "Penambahan", "Paip air, baju hujan"],
          ["Polistirena", "Stirena (CH₂=CH−C₆H₅)", "Penambahan", "Pembungkus makanan, cawan & pinggan pakai buang"],
          ["Nilon / Terilena", "2 monomer berbeza", "Kondensasi", "Tali nilon, tekstil / pakaian sintetik"]
        ]
      }
    ],
    workedExample: "Cara Melukis Struktur Polimer Penambahan daripada Monomer:\n1. Buka ikatan ganda dua C=C menjadi ikatan tunggal C−C.\n2. Panjangkan dua ikatan di hujung kiri dan kanan menembusi kurungan petak `[ —C—C— ]ₙ`.\n3. Kekalkan semua atom/kumpulan sisi (H, CH₃, Cl atau gelang benzena) pada posisi atas dan bawah.",
    spmTip: "Semasa melukis struktur polimer, JANGAN tertinggal huruf 'n' kecil di penjuru kanan bawah kurungan petak dan garisan ikatan yang menembusi kurungan!"
  },
  {
    id: "kssm-t5-s21",
    chapterId: "T5-B4",
    spCode: "T5 • Topik 21",
    subtopic: "Penggumpalan Lateks & Pencegahannya",
    objectives: [
      "Menghuraikan proses penggumpalan lateks menggunakan asid dan secara semula jadi.",
      "Menghuraikan proses pencegahan penggumpalan lateks menggunakan larutan ammonia."
    ],
    definition: "Zarah getah dalam lateks diselaputi oleh membran protein yang bercas negatif, menyebabkan zarah-zarah getah saling menolak antara satu sama lain dan kekal dalam bentuk cecair.",
    equation: "Gumpal Lateks: Asid metanoik (HCOOH) atau asid etanoik (CH₃COOH) → bekalkan ion H⁺\nCegah Gumpal: Larutan ammonia (NH₃) → bekalkan ion OH⁻",
    mindMap: {
      type: "tree",
      title: "Peta Minda: 3 Mekanisme Lateks",
      root: "Zarah Getah (Membran Protein Bercas Negatif)",
      branches: [
        {
          label: "1. Penggumpalan dengan Asid (Cepat)",
          color: "pink",
          items: [
            "1. Membran protein bercas negatif menyebabkan zarah getah tertolak",
            "2. Ion hidrogen (H⁺) daripada asid meneutralkan cas negatif pada membran protein",
            "3. Zarah-zarah getah berlanggar → membran protein pecah",
            "4. Polimer-polimer getah bergabung → lateks menggumpal"
          ]
        },
        {
          label: "2. Penggumpalan Semula Jadi (Perlahan)",
          color: "blue",
          items: [
            "1. Lateks terdedah kepada udara → bakteria masuk & merembeskan asid laktik",
            "2. Ion H⁺ daripada asid laktik meneutralkan cas negatif membran protein",
            "3. Zarah getah berlanggar → membran protein pecah → polimer bergabung & menggumpal",
            "4. Lebih perlahan kerana kepekatan asid dihasilkan bakteria rendah"
          ]
        },
        {
          label: "3. Pencegahan Penggumpalan (Alkali NH₃)",
          color: "lime",
          items: [
            "1. Larutan ammonia mengandungi ion hidroksida (OH⁻)",
            "2. Ion OH⁻ meneutralkan ion H⁺ daripada asid laktik hasil aktiviti bakteria",
            "3. Membran protein kekal bercas negatif",
            "4. Zarah getah terus menolak → polimer getah tidak boleh bergabung & menggumpal"
          ]
        }
      ]
    },
    workedExample: "Soalan Penilai Kendiri KSSM: Penoreh getah mahu mengumpul lateks dalam bentuk cecair tetapi ia menggumpal selepas beberapa jam. Cadangkan cara mengatasi dan terangkan (3m).\n• Tambah larutan ammonia (NH₃) ke dalam lateks.\n• Ion hidroksida (OH⁻) daripada larutan ammonia meneutralkan ion H⁺ daripada asid laktik yang dihasilkan oleh bakteria.\n• Membran protein kekal bercas negatif, zarah getah menolak antara satu sama lain dan lateks tidak menggumpal.",
    spmTip: "Wajib bezakan: ASID (asid metanoik / asid etanoik) = MENGGUMPALKAN lateks; ALKALI (larutan ammonia) = MENCEGAH penggumpalan / mengekalkan lateks dalam bentuk cecair!"
  },
  {
    id: "kssm-t5-s22",
    chapterId: "T5-B4",
    spCode: "T5 • Topik 22",
    subtopic: "Pemvulkanan Getah",
    objectives: [
      "Menyatakan maksud pemvulkanan dan melukis struktur rangkai silang sulfur getah tervulkan.",
      "Membandingkan 5 sifat getah tervulkan dan getah tak tervulkan berdasarkan kehadiran rangkai silang sulfur."
    ],
    definition: "Pemvulkanan ialah proses penghasilan getah yang lebih kenyal dan berkualiti melalui pembentukan rangkai silang sulfur antara rantai polimer getah. Getah tervulkan dihasilkan dengan memanaskan getah asli bersama sulfur ATAU mencelup kepingan getah asli ke dalam larutan disulfur diklorida, S₂Cl₂.",
    equation: "5 Sifat Utama Getah Tervulkan:\nKekenyalan (lebih kenyal) | Kekuatan (lebih kuat) | Kekerasan (lebih keras) | Ketahanan haba (lebih tahan haba) | Ketahanan pengoksidaan (lebih tahan pengoksidaan)",
    tables: [
      {
        title: "Perbandingan Getah Tak Tervulkan vs Getah Tervulkan",
        headers: ["Ciri-ciri", "Getah Tak Tervulkan (Getah Asli)", "Getah Tervulkan"],
        rows: [
          ["Kekenyalan", "Kurang kenyal (sukar kembali ke panjang asal selepas diregang)", "Lebih kenyal (rangkai silang sulfur halang rantai polimer menggelongsor & tarik kembali ke bentuk asal)"],
          ["Kekerasan", "Lembut", "Lebih keras"],
          ["Kekuatan", "Kurang kuat", "Lebih kuat"],
          ["Ketahanan Haba", "Kurang tahan haba (mudah lembut/melekit)", "Lebih tahan haba"],
          ["Ketahanan Pengoksidaan", "Mudah teroksida (banyak ikatan C=C)", "Lebih tahan pengoksidaan (sulfur mengurangkan bilangan ikatan ganda dua C=C)"],
          ["Persamaan", "Kedua-dua getah merupakan PENEBAT haba dan elektrik.", "Kedua-dua getah merupakan PENEBAT haba dan elektrik."]
        ]
      }
    ],
    workedExample: "Soalan KSSM: Mengapa getah tervulkan sesuai membuat tayar kereta, tapak kasut sukan dan hos getah?\n• Lebih kenyal (kembali ke bentuk asal), lebih keras & kuat, tahan haba tinggi akibat geseran, serta tahan pengoksidaan di udara kerana kehadiran rangkai silang sulfur mengurangkan bilangan ikatan ganda dua C=C.",
    spmTip: "Eksperimen jalur getah A & B dengan pemberat: Jalur yang LEBIH PENDEK (kembali hampir panjang asal) selepas pemberat dilepaskan ialah GETAH TERVULKAN!"
  },

  /* ===================== BAB 5 (13.0): KIMIA KONSUMER & INDUSTRI (Topik 23–24) ===================== */
  {
    id: "kssm-t5-s23",
    chapterId: "T5-B5",
    spCode: "T5 • Topik 23",
    subtopic: "Tindakan Pencucian Sabun dan Detergen",
    objectives: [
      "Mengenal pasti bahagian hidrofobik dan hidrofilik pada anion sabun dan detergen.",
      "Membandingkan keberkesanan tindakan pencucian sabun dan detergen dalam air lembut, air liat dan air berasid."
    ],
    definition: "Kedua-dua anion sabun (R−COO⁻) dan anion detergen (R−OSO₃⁻ atau R−C₆H₄−SO₃⁻) mempunyai dua bahagian: bahagian HIDROFOBIK (ekor hidrokarbon, larut dalam minyak atau gris) dan bahagian HIDROFILIK (bahagian ion bercas negatif, larut dalam air).",
    equation: "Air Liat mengandungi ion kalsium (Ca²⁺) dan ion magnesium (Mg²⁺) [cth: air laut, air telaga]\nAir Berasid mengandungi ion hidrogen (H⁺)",
    tables: [
      {
        title: "Perbandingan Keberkesanan Pencucian Sabun vs Detergen",
        headers: ["Jenis Air", "Sabun (R−COO⁻)", "Detergen (R−OSO₃⁻ / R−C₆H₄−SO₃⁻)"],
        rows: [
          ["Air Lembut (cth: air suling, air paip)", "BERKESAN sebagai agen pencuci (mempunyai bahagian hidrofobik & hidrofilik).", "BERKESAN sebagai agen pencuci (mempunyai bahagian hidrofobik & hidrofilik)."],
          ["Air Liat (ada ion Ca²⁺ & Mg²⁺)", "KURANG BERKESAN. Anion sabun bertindak balas dengan Ca²⁺/Mg²⁺ menghasilkan garam tak terlarutkan → KEKAT terhasil.", "LEBIH BERKESAN. Anion detergen bertindak balas dengan Ca²⁺/Mg²⁺ membentuk garam TERLARUTKAN → TIADA kekat dihasilkan (larut dalam air)."],
          ["Air Berasid (ada ion H⁺)", "TIDAK BERKESAN. Anion sabun bertindak balas dengan ion H⁺ menghasilkan asid organik TAK LARUT.", "BERKESAN. Anion detergen bertindak balas dengan ion H⁺ membentuk asid organik yang LARUT."]
        ]
      }
    ],
    workedExample: "Soalan Aplikasi KSSM: Murid A mencuci baju menggunakan sabun dengan air telaga/air laut tetapi kesan kotoran kekal. Terangkan.\n• Air telaga/air laut ialah air liat yang mengandungi ion Ca²⁺ dan ion Mg²⁺.\n• Anion sabun bertindak balas dengan ion Ca²⁺ dan Mg²⁺ membentuk garam tak terlarutkan iaitu KEKAT, mengurangkan keberkesanan pencucian.\n• Detergen adalah lebih berkesan kerana membentuk garam terlarutkan dan tiada kekat terhasil.",
    spmTip: "Bezakan formula struktur sabun dan detergen: Sabun berakhir dengan −COO⁻Na⁺ (karboksilat); Detergen berakhir dengan −O−SO₃⁻Na⁺ (alkil sulfat) atau −C₆H₄−SO₃⁻Na⁺ (alkilbenzena sulfonat)!"
  },
  {
    id: "kssm-t5-s24",
    chapterId: "T5-B5",
    spCode: "T5 • Topik 24",
    subtopic: "Bahan Tambah Makanan dan Ubat",
    objectives: [
      "Menyatakan 7 jenis bahan tambah makanan, contoh, fungsi, kesan sampingan serta kewajaran penggunaannya.",
      "Membezakan ubat tradisional dan 5 jenis ubat moden berserta contoh, fungsi dan kesan sampingan."
    ],
    definition: "Bahan tambah makanan ialah bahan semula jadi atau sintetik yang ditambah pada makanan untuk menghalang kerosakan atau memperbaiki rupa, rasa atau tekstur. Ubat ialah bahan kimia yang digunakan untuk membantu merawat atau mencegah penyakit (terbahagi kepada ubat tradisional & ubat moden).",
    mindMap: {
      type: "tree",
      title: "Peta Minda: 5 Jenis Ubat Moden & Ubat Tradisional",
      root: "Ubat-ubatan (KSSM Topik 24)",
      branches: [
        {
          label: "Ubat Tradisional (Herba/Haiwan, tak diproses kimia)",
          color: "lime",
          items: [
            "Halia: Singkir angin badan, cegah selesema, panaskan badan",
            "Lidah buaya (Aloe vera): Rawat penyakit kulit, lega luka melecur/terbakar",
            "Ginseng: Bina pertahanan badan, rendah tekanan darah & kolesterol",
            "Asam jawa: Jus lega batuk, cerahkan kulit | Bawang putih: lawan bakteria"
          ]
        },
        {
          label: "Ubat Moden: Analgesik & Antimikrob",
          color: "blue",
          items: [
            "Analgesik (lega sakit): Aspirin (asid → ulser perut, elak untuk kanak-kanak/gastrik), Parasetamol (dos tinggi → rosak hati), Kodeina (lega sakit/batuk/cirit-birit → mengantuk)",
            "Antimikrob: Antibiotik (penisilin, streptomisin — wajib habiskan elak bakteria imun), Antiseptik (H₂O₂, iodin, asid borik — luaran kulit sahaja), Disinfektan (alkohol, formaldehid — objek bukan hidup)"
          ]
        },
        {
          label: "Ubat Moden: Psikotik, Antialergi & Kortikosteroid",
          color: "pink",
          items: [
            "Ubat psikotik (Haloperidol, Klorpromazin, Klozapin): Rawat psikosis | Kesan: pergerakan muka/badan tak normal, kejang & menggeletar",
            "Antialergi (Antihistamin): Lega hidung berair & gatal | Kesan: mengantuk, mulut kering (xerostomia), kabur penglihatan, sembelit",
            "Kortikosteroid (Betamethasone valerate, Prednisolone): Lega radang, bengkak, asma, artritis | Kesan jangka panjang: muka sembap (moon face), darah tinggi, gula darah tinggi"
          ]
        }
      ]
    },
    tables: [
      {
        title: "Jadual 1: 7 Jenis Bahan Tambah Makanan, Fungsi & Contoh",
        headers: ["Jenis Bahan Tambah", "Fungsi Utama", "Contoh dalam Kimia KSSM"],
        rows: [
          ["1. Pengawet", "Menghalang/melambatkan pertumbuhan bakteria atau kulat supaya tahan lebih lama", "Garam (ikan kering), Gula (jem), Cuka (jeruk), Asid benzoik (sos cili), Natrium nitrit/nitrat (sosej), Sulfur dioksida (jus buah)"],
          ["2. Pengantioksida", "Melambatkan pengoksidaan lemak & mencegah ketengikan makanan berminyak", "Asid askorbik (Vit C), Asid sitrik, Tokoferol (Vit E), BHA"],
          ["3. Perisa", "Mengganti rasa hilang, menyedapkan makanan / bau harum, ganti perisa mahal/bermusim", "Mononatrium glutamat (MSG), Aspartam, Sorbitol, Stevia, Ester (etil butanoat)"],
          ["4. Penstabil", "Memberikan tekstur yang seragam dan licin", "Pektin (memekatkan jem), Agar-agar (jeli)"],
          ["5. Pengemulsi", "Membaurkan dua cecair yang tidak bercampur (cth minyak & air)", "Monogliserida, Lesitin"],
          ["6. Pemekat", "Memekatkan cecair", "Kanji, Gelatin, Gam akasia, Gam xantan"],
          ["7. Pewarna", "Menambah atau mengembalikan warna makanan supaya kelihatan menarik dan lazat", "Sebatian azo (kuning/merah/perang/hitam cth Tartrazin), Sebatian trifenil (hijau/biru/lembayung), Karamel (perang)"]
        ]
      },
      {
        title: "Jadual 2: Kesan Sampingan & Kewajaran Bahan Tambah Makanan",
        headers: ["Bahan Tambah", "Kesan Sampingan Kesihatan", "Kewajaran Penggunaan"],
        rows: [
          ["Natrium nitrit / Natrium benzoat", "Kanser", "Wajar: Makanan kekal segar lebih lama, kelihatan menarik, rasa lebih sedap, boleh dinikmati sepanjang tahun."],
          ["Sulfur dioksida", "Alahan (Alergi)", "Tidak wajar: Kesan alahan, asma, ruam dan hiperaktif."],
          ["Tartrazin", "Hiperaktif", "Pesakit diabetes: Gantikan gula dengan pemanis rendah kalori seperti aspartam / sorbitol / stevia."],
          ["Gula / MSG", "Gula → Diabetes | MSG → Sakit kepala, sakit dada, muntah", "Ambil secara sederhana dan periksa label ramuan."]
        ]
      }
    ],
    workedExample: "Soalan KSSM: Mengapakah pesakit radang paru-paru wajib menghabiskan kesemua antibiotik walaupun telah berasa sihat?\n• Untuk memastikan SEMUA bakteria dibunuh sepenuhnya.\n• Jika tidak dihabiskan, bakteria yang masih hidup akan menjadi IMUN (rintang) terhadap antibiotik tersebut dan penyakit akan berulang semula (memerlukan dos lebih kuat).",
    spmTip: "Hafal perbezaan 3 Antimikrob: Antibiotik (makan/suntik lawan bakteria), Antiseptik (sapu pada KULIT luka — jangan dimakan), Disinfektan (objek BUKAN HIDUP seperti lantai/longkang)!"
  }
];
