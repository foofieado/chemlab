/* ==========================================================================
   ChemQuest 2025 — Tingkatan 4 Bab 3: Konsep Mol, Formula dan Persamaan Kimia
   Sumber: ChemQuest 2025 T4 K1 Bab 03 (Cikgu Adura)
   ========================================================================== */

(function () {
  window.CHEMQUEST_2025 = window.CHEMQUEST_2025 || [];
  window.CHEMQUEST_2025.push(
    {
      id: "cq25-t4-b3-01",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-02-02",
      slot: "ChemQuest 2025 • 3.1 Jisim Atom Relatif dan Jisim Molekul Relatif",
      question: "Manakah antara pernyataan yang berikut adalah sebab karbon-12 telah dipilih sebagai rujukan piawai untuk jisim atom relatif dan jisim molekul relatif?",
      options: [
        "Karbon mempunyai tiga isotop.",
        "Karbon merupakan unsur bukan logam.",
        "Karbon adalah pepejal dan lebih senang dikendalikan.",
        "Karbon terletak dalam Kumpulan 14 dalam Jadual Berkala Unsur."
      ],
      correctIndex: 2,
      explanation: "Karbon-12 dipilih sebagai piawai rujukan kerana ia wujud sebagai pepejal pada suhu bilik sehingga mudah dikendalikan, mudah bergabung dengan unsur lain, dan banyak didapati secara semula jadi."
    },
    {
      id: "cq25-t4-b3-02",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Kedah-11",
      slot: "ChemQuest 2025 • 3.1 Jisim Atom Relatif dan Jisim Molekul Relatif",
      question: "Jisim atom relatif suatu unsur ialah bilangan kali jisim satu...",
      options: [
        "atom unsur lebih besar daripada jisim satu atom karbon-12",
        "atom unsur lebih besar daripada jisim satu atom oksigen",
        "atom unsur lebih besar daripada 1/12 jisim satu atom karbon-12",
        "molekul unsur lebih besar daripada 1/12 jisim satu atom karbon-12"
      ],
      correctIndex: 2,
      explanation: "Jisim atom relatif (JAR) suatu unsur ditakrifkan sebagai jisim purata satu atom unsur berbanding dengan 1/12 daripada jisim satu atom karbon-12."
    },
    {
      id: "cq25-t4-b3-03",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-01-03",
      slot: "ChemQuest 2025 • 3.1 Jisim Atom Relatif dan Jisim Molekul Relatif",
      question: "Satu atom unsur Y adalah empat kali lebih berat daripada 1/12 jisim satu atom karbon-12. Apakah jisim atom relatif bagi unsur Y?",
      options: [
        "4",
        "16",
        "24",
        "48"
      ],
      correctIndex: 0,
      explanation: "JAR unsur Y = (Jisim satu atom Y) ÷ (1/12 × jisim satu atom karbon-12) = [4 × (1/12 jisim karbon-12)] ÷ (1/12 jisim karbon-12) = 4."
    },
    {
      id: "cq25-t4-b3-04",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-02-30",
      slot: "ChemQuest 2025 • 3.1 Jisim Atom Relatif dan Jisim Molekul Relatif",
      question: "Jisim molekul relatif bagi ammonium sulfat, (NH₄)₂SO₄ adalah tiga kali ganda lebih berat daripada karbon dioksida. Apakah jisim atom relatif bagi sulfur dalam ammonium sulfat?\n[Jisim atom relatif: H = 1, C = 12, N = 14, O = 16]",
      options: [
        "32",
        "40",
        "52",
        "64"
      ],
      correctIndex: 0,
      explanation: "JMR CO₂ = 12 + 2(16) = 44.\nJMR (NH₄)₂SO₄ = 3 × 44 = 132.\n2(14 + 4×1) + S + 4(16) = 132 → 36 + S + 64 = 132 → S = 132 − 100 = 32."
    },
    {
      id: "cq25-t4-b3-05",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-MRSM-17",
      slot: "ChemQuest 2025 • 3.1 Jisim Atom Relatif dan Jisim Molekul Relatif",
      question: "Rajah 5 menunjukkan perbandingan jisim atom ferum dengan atom nitrogen.",
      svg: `<svg viewBox="0 0 420 150" class="cq-svg" role="img" aria-label="Perbandingan jisim 1 atom Fe dengan 4 atom N pada neraca seimbang">
        <rect x="0" y="0" width="420" height="150" rx="10" fill="#ffffff"/>
        <!-- Tapak tuas seimbang -->
        <rect x="34" y="102" width="352" height="7" rx="2" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Fulkrum segi tiga -->
        <polygon points="210,109 190,140 230,140" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Atom Fe di sebelah kiri -->
        <circle cx="96" cy="64" r="37" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/>
        <text x="96" y="71" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">Fe</text>
        <!-- 4 atom N di sebelah kanan -->
        <circle cx="272" cy="84" r="17" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="272" y="89" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">N</text>
        <circle cx="308" cy="84" r="17" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="308" y="89" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">N</text>
        <circle cx="344" cy="84" r="17" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="344" y="89" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">N</text>
        <circle cx="326" cy="52" r="17" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="326" y="57" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">N</text>
      </svg>`,
      questionAfter: "Antara berikut, manakah yang dapat menggantikan atom nitrogen, N?\n[Jisim atom relatif: Li = 7, N = 14, Mg = 24, Si = 28, S = 32]\nI  2 atom silikon\nII  3 atom magnesium\nIII  4 atom sulfur\nIV  8 atom litium",
      options: [
        "I dan II",
        "I dan IV",
        "II dan III",
        "III dan IV"
      ],
      correctIndex: 1,
      explanation: "Jisim 1 atom Fe = jisim 4 atom N = 4 × 14 = 56.\nSemak pilihan:\n• I: 2 atom Si = 2 × 28 = 56 (Betul)\n• II: 3 atom Mg = 3 × 24 = 72 (Salah)\n• III: 4 atom S = 4 × 32 = 128 (Salah)\n• IV: 8 atom Li = 8 × 7 = 56 (Betul)\nMaka jawapannya ialah I dan IV."
    },
    {
      id: "cq25-t4-b3-06",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Perlis-02",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Apakah yang dimaksudkan dengan pemalar Avogadro?",
      options: [
        "Bilangan zarah dalam satu mol bahan",
        "Tekanan bagi satu mol bahan",
        "Isi padu yang dipenuhi oleh satu mol gas",
        "Jisim bagi satu mol bahan"
      ],
      correctIndex: 0,
      explanation: "Pemalar Avogadro (Nₐ = 6.02 × 10²³ mol⁻¹) ialah bilangan zarah (atom, molekul atau ion) yang terkandung di dalam satu mol sesuatu bahan."
    },
    {
      id: "cq25-t4-b3-07",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set01-17",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Sebatian ion aluminium oksida mempunyai formula Al₂O₃. Berapakah bilangan ion yang terdapat dalam 1 mol sebatian itu?\n[Pemalar Avogadro = 6.02 × 10²³ mol⁻¹]",
      options: [
        "1 × 6.02 × 10²³",
        "1 × 6.02 × 10²³ × 2",
        "1 × 6.02 × 10²³ × 5",
        "1 × 6.02 × 10²³ × 3"
      ],
      correctIndex: 2,
      explanation: "Satu unit formula Al₂O₃ mengandungi 2 ion Al³⁺ dan 3 ion O²⁻, iaitu jumlah 5 ion.\nBilangan ion dalam 1 mol Al₂O₃ = 1 × 6.02 × 10²³ × 5."
    },
    {
      id: "cq25-t4-b3-08",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-02-10",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Suatu sampel klorin mengandungi 7.224 × 10²⁴ atom. Berapakah bilangan mol molekul klorin?\n[Pemalar Avogadro = 6.02 × 10²³ mol⁻¹]",
      options: [
        "2",
        "3",
        "6",
        "12"
      ],
      correctIndex: 2,
      explanation: "Bilangan mol atom Cl = (7.224 × 10²⁴) ÷ (6.02 × 10²³) = 12 mol atom Cl.\nKlorin wujud sebagai molekul dwiatom Cl₂ (2 atom per molekul).\nBilangan mol molekul Cl₂ = 12 ÷ 2 = 6 mol."
    },
    {
      id: "cq25-t4-b3-09",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu-17",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Antara zarah yang berikut, yang manakah bersamaan dengan 1 mol?\n[Jisim atom relatif: H = 1; Pemalar Avogadro, Nₐ = 6.02 × 10²³ mol⁻¹]",
      options: [
        "6.02 × 10²³ molekul hidrogen dalam gas hidrogen",
        "6.02 × 10²³ atom hidrogen dalam gas hidrogen",
        "Bilangan molekul dalam 1 g gas hidrogen",
        "Bilangan atom dalam 1 g gas hidrogen"
      ],
      correctIndex: 0,
      explanation: "Gas hidrogen terdiri daripada molekul dwiatom H₂. Maka 1 mol gas hidrogen mengandungi tepat 6.02 × 10²³ molekul hidrogen (H₂). 1 g gas H₂ hanya bersamaan dengan 0.5 mol molekul H₂."
    },
    {
      id: "cq25-t4-b3-10",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-MRSM-02",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Antara pernyataan berikut, yang manakah benar bagi 0.5 mol gas oksigen?\n[Jisim atom relatif: O = 16; Pemalar Avogadro = 6.02 × 10²³ mol⁻¹; Isi padu molar gas pada keadaan bilik = 24 dm³ mol⁻¹]",
      options: [
        "Jisim molekul relatif ialah 16",
        "Bilangan molekul adalah 6.02 × 10²³",
        "Menempati isi padu 24 cm³ pada keadaan bilik",
        "Mempunyai bilangan atom yang sama dengan satu mol gas helium"
      ],
      correctIndex: 3,
      explanation: "Gas oksigen ialah molekul dwiatom O₂ (JMR = 32).\n• 0.5 mol O₂ mengandungi 0.5 × 2 = 1.0 mol atom O (6.02 × 10²³ atom).\n• 1 mol gas helium (monoatom, He) juga mengandungi 1.0 mol atom He (6.02 × 10²³ atom).\nIsi padunya pada keadaan bilik ialah 0.5 × 24 = 12 dm³ dan bilangan molekulnya ialah 3.01 × 10²³."
    },
    {
      id: "cq25-t4-b3-11",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Pahang-17",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Antara yang berikut, yang manakah mempunyai bilangan atom yang sama dengan 0.5 mol helium?",
      options: [
        "0.1 mol metana, CH₄",
        "0.1 mol metanol, CH₃OH",
        "0.1 mol sulfur trioksida, SO₃",
        "0.1 mol karbon dioksida, CO₂"
      ],
      correctIndex: 0,
      explanation: "0.5 mol helium (monoatom, He) mengandungi 0.5 mol atom.\n• A: 0.1 mol CH₄ (5 atom/molekul) → 0.1 × 5 = 0.5 mol atom (Sama!).\n• B: 0.1 mol CH₃OH (6 atom/molekul) → 0.6 mol atom.\n• C: 0.1 mol SO₃ (4 atom/molekul) → 0.4 mol atom.\n• D: 0.1 mol CO₂ (3 atom/molekul) → 0.3 mol atom."
    },
    {
      id: "cq25-t4-b3-12",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-KL-18",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Berapakah jisim sulfur di dalam 3.45 × 10²² molekul sulfur dioksida, SO₂?\n[Jisim atom relatif: O = 16, S = 32; Nₐ = 6.02 × 10²³ mol⁻¹]",
      options: [
        "1.83 g",
        "1.93 g",
        "2.05 g",
        "3.66 g"
      ],
      correctIndex: 0,
      explanation: "Bilangan mol molekul SO₂ = (3.45 × 10²²) ÷ (6.02 × 10²³) = 0.05731 mol.\nSetiap 1 molekul SO₂ mengandungi 1 atom S, maka bilangan mol S = 0.05731 mol.\nJisim sulfur = 0.05731 mol × 32 g mol⁻¹ = 1.83 g."
    },
    {
      id: "cq25-t4-b3-13",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SBP-27",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Antara yang berikut, yang manakah adalah sama bagi 1 mol gas sulfur dioksida, SO₂ dan 1 mol gas sulfur trioksida, SO₃?",
      options: [
        "Jisim",
        "Bilangan atom",
        "Bilangan molekul",
        "Bilangan elektron"
      ],
      correctIndex: 2,
      explanation: "1 mol mana-mana bahan molekul sentiasa mengandungi bilangan molekul yang sama, iaitu 6.02 × 10²³ molekul. Jisim (64 g berbanding 80 g), bilangan atom (3 mol berbanding 4 mol) dan bilangan elektron adalah berbeza."
    },
    {
      id: "cq25-t4-b3-14",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-MRSM-31",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Rajah 17 menunjukkan formula struktur bagi molekul asetamida.",
      svg: `<svg viewBox="0 0 340 165" class="cq-svg" role="img" aria-label="Formula struktur molekul asetamida CH3CONH2">
        <rect x="0" y="0" width="340" height="165" rx="10" fill="#ffffff"/>
        <!-- Ikatan kovalen -->
        <g stroke="#0f172a" stroke-width="2.2" stroke-linecap="round">
          <!-- H-C kiri -->
          <line x1="78" y1="84" x2="104" y2="84"/>
          <!-- H atas & bawah pada C1 -->
          <line x1="118" y1="44" x2="118" y2="68"/>
          <line x1="118" y1="100" x2="118" y2="124"/>
          <!-- C1-C2 -->
          <line x1="133" y1="84" x2="159" y2="84"/>
          <!-- C2=O ganda dua -->
          <line x1="169" y1="44" x2="169" y2="68"/>
          <line x1="177" y1="44" x2="177" y2="68"/>
          <!-- C2-N -->
          <line x1="188" y1="84" x2="215" y2="84"/>
          <!-- N-H bawah & kanan -->
          <line x1="230" y1="100" x2="230" y2="124"/>
          <line x1="245" y1="84" x2="271" y2="84"/>
        </g>
        <!-- Simbol atom -->
        <g font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle" font-family="Georgia, serif">
          <text x="64" y="92">H</text>
          <text x="118" y="36">H</text>
          <text x="118" y="92">C</text>
          <text x="118" y="146">H</text>
          <text x="173" y="36">O</text>
          <text x="173" y="92">C</text>
          <text x="230" y="92">N</text>
          <text x="230" y="146">H</text>
          <text x="285" y="92">H</text>
        </g>
      </svg>`,
      questionAfter: "Berapakah bilangan atom karbon di dalam 14.75 g asetamida?\n[Jisim atom relatif: H = 1, C = 12, N = 14, O = 16; Pemalar Avogadro = 6.02 × 10²³ mol⁻¹]",
      options: [
        "1.5 × 10²³",
        "3.0 × 10²³",
        "1.2 × 10²⁴",
        "1.4 × 10²⁴"
      ],
      correctIndex: 1,
      explanation: "Daripada formula struktur, formula molekul asetamida ialah C₂H₅NO.\nJisim molar C₂H₅NO = 2(12) + 5(1) + 14 + 16 = 59 g mol⁻¹.\nBilangan mol asetamida = 14.75 ÷ 59 = 0.25 mol.\nSetiap molekul mengandungi 2 atom karbon:\nBilangan atom C = 0.25 × 2 × 6.02 × 10²³ = 3.01 × 10²³ ≈ 3.0 × 10²³."
    },
    {
      id: "cq25-t4-b3-15",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Melaka-19",
      slot: "ChemQuest 2025 • 3.2 Konsep Mol",
      question: "Antara yang berikut, yang manakah mempunyai bilangan atom yang sama dengan 12 dm³ gas ammonia pada suhu bilik?\n[Pemalar Avogadro = 6.02 × 10²³ mol⁻¹; Jisim atom relatif: H = 1, C = 12, N = 14, O = 16, S = 32; Isi padu molar gas pada keadaan bilik = 24 dm³ mol⁻¹]",
      options: [
        "44 g gas karbon dioksida, CO₂",
        "40 g gas sulfur trioksida, SO₃",
        "2.8 g gas nitrogen, N₂",
        "1.0 g gas hidrogen, H₂"
      ],
      correctIndex: 1,
      explanation: "Bilangan mol NH₃ = 12 ÷ 24 = 0.5 mol.\nBilangan mol atom dalam NH₃ (4 atom/molekul) = 0.5 × 4 = 2.0 mol atom.\nSemak setiap pilihan:\n• A: 44 g CO₂ (JMR 44) = 1.0 mol → 1.0 × 3 = 3.0 mol atom.\n• B: 40 g SO₃ (JMR 80) = 0.5 mol → 0.5 × 4 = 2.0 mol atom (Sama!).\n• C: 2.8 g N₂ (JMR 28) = 0.1 mol → 0.1 × 2 = 0.2 mol atom.\n• D: 1.0 g H₂ (JMR 2) = 0.5 mol → 0.5 × 2 = 1.0 mol atom."
    },
    {
      id: "cq25-t4-b3-16",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set02-04",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Maklumat yang manakah diperlukan untuk menentukan formula empirik suatu sebatian?\nI  Jisim atom relatif unsur\nII  Jisim molekul relatif\nIII  Jisim unsur dalam sebatian\nIV  Nombor proton bagi atom unsur",
      options: [
        "I dan II",
        "I dan III",
        "II dan IV",
        "III dan IV"
      ],
      correctIndex: 1,
      explanation: "Formula empirik diperoleh dengan menentukan nisbah mol paling ringkas bagi atom setiap unsur menggunakan: Bilangan mol = Jisim unsur (III) ÷ Jisim atom relatif unsur (I). Jisim molekul relatif hanya diperlukan untuk mencari formula molekul."
    },
    {
      id: "cq25-t4-b3-17",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SBP-15",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Satu eksperimen telah dijalankan untuk menentukan formula empirik bagi satu oksida kuprum. Gas hidrogen dialirkan berterusan sehingga salur kaca disejukkan kepada suhu bilik setelah pemanasan dihentikan. Antara yang berikut, pernyataan manakah yang menerangkan mengapa langkah itu diambil?",
      options: [
        "Mengelakkan kuprum teroksida",
        "Mengeluarkan udara dari salur kaca",
        "Memastikan tindak balas telah lengkap",
        "Mengelakkan titisan air terbentuk pada dinding salur kaca"
      ],
      correctIndex: 0,
      explanation: "Logam kuprum yang masih panas boleh bertindak balas semula dengan oksigen di udara untuk membentuk kuprum(II) oksida. Aliran gas hidrogen yang berterusan semasa penyejukan menghalang udara masuk ke dalam salur kaca dan mengelakkan kuprum panas daripada teroksida semula."
    },
    {
      id: "cq25-t4-b3-18",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Kedah-29",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Rajah 9 menunjukkan susunan radas untuk menentukan formula empirik bagi magnesium oksida.",
      svg: `<svg viewBox="0 0 420 195" class="cq-svg" role="img" aria-label="Susunan radas mangkuk pijar, penutup dan pita magnesium di atas tungku kaki tiga">
        <rect x="0" y="0" width="420" height="195" rx="10" fill="#ffffff"/>
        <!-- Tungku kaki tiga -->
        <line x1="145" y1="100" x2="255" y2="100" stroke="#0f172a" stroke-width="3"/>
        <line x1="160" y1="100" x2="132" y2="180" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="240" y1="100" x2="268" y2="180" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Mangkuk pijar -->
        <path d="M168,54 L175,92 Q200,104 225,92 L232,54 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <!-- Penutup mangkuk pijar -->
        <path d="M162,54 Q200,45 238,54 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="200" cy="46" r="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Gegelung pita magnesium di dalam mangkuk pijar -->
        <path d="M180,84 C183,74 191,74 194,84 C197,74 205,74 208,84 C211,74 219,74 221,84" fill="none" stroke="#334155" stroke-width="2.2"/>
        <!-- Penunu Bunsen -->
        <rect x="195" y="138" width="10" height="36" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="180" y="174" width="40" height="6" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Nyalaan api -->
        <path d="M200,108 C191,122 192,135 200,138 C208,135 209,122 200,108 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
        <path d="M200,120 C196,128 197,135 200,137 C203,135 204,128 200,120 Z" fill="#93c5fd"/>
        <!-- Garis label & teks -->
        <line x1="188" y1="80" x2="122" y2="38" stroke="#0f172a" stroke-width="1.3"/>
        <text x="118" y="34" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">Pita magnesium</text>
        <line x1="234" y1="50" x2="296" y2="42" stroke="#0f172a" stroke-width="1.3"/>
        <text x="302" y="46" font-size="12" font-weight="700" fill="#0f172a">Penutup</text>
        <line x1="227" y1="84" x2="286" y2="118" stroke="#0f172a" stroke-width="1.3"/>
        <text x="292" y="122" font-size="12" font-weight="700" fill="#0f172a">Mangkuk pijar</text>
      </svg>`,
      questionAfter: "Apakah tujuan penutup diangkat dan ditutup dengan cepat sekali sekala semasa pemanasan?",
      options: [
        "Untuk mengelak tekanan dalam mangkuk pijar",
        "Untuk mengelak mangkuk pijar dari retak",
        "Untuk mengelak wasap putih daripada terbebas keluar",
        "Untuk mengelak wap air daripada memasuki mangkuk pijar"
      ],
      correctIndex: 2,
      explanation: "Penutup mangkuk pijar dibuka sekali-sekala untuk membenarkan oksigen masuk bagi memastikan pembakaran lengkap pita magnesium, dan ditutup semula dengan cepat untuk mengelakkan wasap putih magnesium oksida (MgO) daripada terbebas keluar."
    },
    {
      id: "cq25-t4-b3-19",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Kelantan-04",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Rajah 2 menunjukkan sebahagian susunan radas yang digunakan untuk menentukan formula empirik bagi oksida logam Y. Hasil tindak balas tersebut ialah kuprum dan air.",
      svg: `<svg viewBox="0 0 430 190" class="cq-svg" role="img" aria-label="Salur kaca mengandungi oksida logam Y dipanaskan dengan aliran gas hidrogen">
        <rect x="0" y="0" width="430" height="190" rx="10" fill="#ffffff"/>
        <!-- Salur kaca -->
        <line x1="150" y1="68" x2="345" y2="68" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="150" y1="114" x2="345" y2="114" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Pirings / bot porselin -->
        <path d="M210,100 Q245,120 280,100" fill="none" stroke="#0f172a" stroke-width="2"/>
        <!-- Longgokan serbuk oksida logam Y -->
        <path d="M220,106 Q245,80 270,106 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Anak panah aliran gas hidrogen -->
        <text x="98" y="95" text-anchor="end" font-size="13" font-weight="700" fill="#0f172a">Gas hidrogen</text>
        <line x1="106" y1="91" x2="140" y2="91" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="146,91 137,86 137,96" fill="#0f172a"/>
        <!-- Label oksida logam Y -->
        <text x="255" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Oksida logam Y</text>
        <line x1="255" y1="35" x2="255" y2="86" stroke="#0f172a" stroke-width="1.4"/>
        <!-- Anak panah panaskan -->
        <line x1="245" y1="152" x2="245" y2="124" stroke="#dc2626" stroke-width="2.2"/>
        <polygon points="245,117 239,127 251,127" fill="#dc2626"/>
        <text x="245" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">Panaskan</text>
        <!-- Label salur kaca -->
        <line x1="330" y1="114" x2="330" y2="140" stroke="#0f172a" stroke-width="1.4"/>
        <text x="330" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Salur kaca</text>
      </svg>`,
      questionAfter: "Antara berikut, yang manakah benar tentang tindak balas yang ditunjukkan?",
      options: [
        "Oksida logam Y berwarna biru",
        "Oksida logam Y mengalami tindak balas pengoksidaan",
        "2 mol kuprum dan 2 mol air terhasil pada akhir tindak balas",
        "Pepejal berwarna perang tertinggal sebagai baki pada akhir tindak balas"
      ],
      correctIndex: 3,
      explanation: "Oksida logam Y ialah kuprum(II) oksida, CuO (pepejal hitam). Apabila dipanaskan dengan gas hidrogen: CuO(p) + H₂(g) → Cu(p) + H₂O(ce). CuO mengalami penurunan (kehilangan oksigen) menghasilkan logam kuprum, iaitu pepejal berwarna perang yang tertinggal sebagai baki."
    },
    {
      id: "cq25-t4-b3-20",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Perlis-39",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Rajah 16 menunjukkan susunan radas untuk menentukan formula empirik dua jenis oksida logam.",
      svg: `<svg viewBox="0 0 460 350" class="cq-svg" role="img" aria-label="Kaedah I menggunakan mangkuk pijar dengan magnesium dan Kaedah II menggunakan penurunan kuprum(II) oksida dengan gas hidrogen">
        <rect x="0" y="0" width="460" height="350" rx="10" fill="#ffffff"/>
        <!-- ===== KAEDAH I ===== -->
        <rect x="14" y="10" width="432" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <!-- Tungku kaki tiga -->
        <line x1="175" y1="78" x2="285" y2="78" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="190" y1="78" x2="168" y2="122" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="270" y1="78" x2="292" y2="122" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="198" cy="83" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
        <circle cx="262" cy="83" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
        <!-- Mangkuk pijar & penutup -->
        <path d="M196,42 L203,75 Q230,83 257,75 L264,42 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M192,42 Q230,34 268,42 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
        <circle cx="230" cy="35" r="3.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>
        <!-- Gegelung magnesium -->
        <path d="M208,67 C211,56 218,56 221,67 C224,56 231,56 234,67 C237,56 244,56 247,67 C250,56 254,58 255,67" fill="none" stroke="#334155" stroke-width="2"/>
        <!-- Panaskan -->
        <line x1="223" y1="106" x2="223" y2="90" stroke="#dc2626" stroke-width="1.8"/>
        <polygon points="223,84 219,91 227,91" fill="#dc2626"/>
        <line x1="237" y1="106" x2="237" y2="90" stroke="#dc2626" stroke-width="1.8"/>
        <polygon points="237,84 233,91 241,91" fill="#dc2626"/>
        <text x="230" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Panaskan</text>
        <text x="230" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Kaedah I</text>
        <!-- Label Kaedah I -->
        <line x1="199" y1="56" x2="140" y2="56" stroke="#0f172a" stroke-width="1.2"/>
        <text x="135" y="60" text-anchor="end" font-size="11" font-weight="600" fill="#0f172a">Mangkuk pijar</text>
        <line x1="242" y1="36" x2="296" y2="26" stroke="#0f172a" stroke-width="1.2"/>
        <text x="301" y="30" font-size="11" font-weight="600" fill="#0f172a">Penutup mangkuk pijar</text>
        <line x1="252" y1="64" x2="296" y2="64" stroke="#0f172a" stroke-width="1.2"/>
        <text x="301" y="68" font-size="11" font-weight="600" fill="#0f172a">Magnesium</text>

        <!-- ===== KAEDAH II ===== -->
        <rect x="14" y="150" width="432" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <!-- Tabung didih kiri (Air) -->
        <path d="M98,216 L98,296 Q98,308 112,308 Q126,308 126,296 L126,216" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M99,256 L99,296 Q99,307 112,307 Q125,307 125,296 L125,256 Z" fill="#dbeafe"/>
        <line x1="99" y1="256" x2="125" y2="256" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3 2"/>
        <rect x="96" y="212" width="32" height="12" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/>
        <!-- Salur lubang udara & salur kaca kiri -->
        <line x1="106" y1="200" x2="106" y2="236" stroke="#0f172a" stroke-width="2"/>
        <path d="M118,286 L118,194 Q118,184 128,184 L152,184" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Salur getah -->
        <rect x="146" y="180" width="14" height="8" rx="2" fill="#475569"/>
        <!-- Salur kaca mendatar dengan serbuk CuO -->
        <rect x="160" y="179" width="140" height="10" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M216,188 Q230,178 244,188 Z" fill="#1e293b"/>
        <!-- Sambungan ke tabung didih kanan -->
        <path d="M300,184 L322,184 Q332,184 332,194 L332,232" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Tabung didih kanan (Zn + HCl) -->
        <path d="M318,216 L318,296 Q318,308 332,308 Q346,308 346,296 L346,216" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M319,254 L319,296 Q319,307 332,307 Q345,307 345,296 L345,254 Z" fill="#fef3c7"/>
        <line x1="319" y1="254" x2="345" y2="254" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2"/>
        <rect x="316" y="212" width="32" height="12" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/>
        <!-- Ketulan zink -->
        <circle cx="326" cy="299" r="3.5" fill="#64748b"/><circle cx="333" cy="301" r="3.5" fill="#64748b"/>
        <circle cx="339" cy="298" r="3.5" fill="#64748b"/><circle cx="330" cy="294" r="3" fill="#64748b"/>
        <!-- Pelita etanol di atas bongkah kayu -->
        <rect x="192" y="242" width="76" height="64" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
        <path d="M212,242 Q208,220 222,216 L238,216 Q252,220 248,242 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="226" y="209" width="8" height="8" fill="#94a3b8" stroke="#0f172a" stroke-width="1.2"/>
        <path d="M230,192 C225,200 226,208 230,210 C234,208 235,200 230,192 Z" fill="#fb923c" stroke="#ea580c" stroke-width="1.2"/>
        <!-- Label Kaedah II -->
        <text x="150" y="170" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Salur kaca</text>
        <text x="242" y="169" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Serbuk kuprum(II) oksida</text>
        <text x="90" y="190" text-anchor="end" font-size="10" font-weight="600" fill="#0f172a">Salur getah</text>
        <text x="90" y="218" text-anchor="end" font-size="10" font-weight="600" fill="#0f172a">Lubang udara</text>
        <text x="90" y="278" text-anchor="end" font-size="10" font-weight="600" fill="#0f172a">Air</text>
        <text x="274" y="232" font-size="10" font-weight="600" fill="#0f172a">Etanol</text>
        <text x="230" y="319" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Bongkah kayu</text>
        <text x="354" y="208" font-size="10" font-weight="600" fill="#0f172a">Salur kaca</text>
        <text x="354" y="266" font-size="10" font-weight="600" fill="#0f172a">Asid hidroklorik</text>
        <text x="354" y="299" font-size="10" font-weight="600" fill="#0f172a">Ketulan zink</text>
        <text x="230" y="335" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Kaedah II</text>
      </svg>`,
      questionAfter: "Antara berikut yang manakah pernyataan yang terbaik menghuraikan tindak balas logam yang digunakan?",
      options: [
        "Kaedah I: Magnesium lebih reaktif terhadap oksigen | Kaedah II: Kuprum lebih reaktif terhadap oksigen",
        "Kaedah I: Magnesium mudah terbakar | Kaedah II: Kuprum tidak mudah terbakar",
        "Kaedah I: Magnesium lebih reaktif terhadap oksigen | Kaedah II: Kuprum kurang reaktif terhadap oksigen",
        "Kaedah I: Magnesium kurang reaktif terhadap hidrogen | Kaedah II: Kuprum lebih reaktif terhadap hidrogen"
      ],
      optionTableHeaders: ["Kaedah I", "Kaedah II"],
      optionTableRows: [
        ["Magnesium lebih reaktif terhadap oksigen", "Kuprum lebih reaktif terhadap oksigen"],
        ["Magnesium mudah terbakar", "Kuprum tidak mudah terbakar"],
        ["Magnesium lebih reaktif terhadap oksigen", "Kuprum kurang reaktif terhadap oksigen"],
        ["Magnesium kurang reaktif terhadap hidrogen", "Kuprum lebih reaktif terhadap hidrogen"]
      ],
      correctIndex: 2,
      explanation: "Kaedah I (pembakaran terus dalam udara/oksigen) digunakan bagi logam reaktif seperti magnesium yang lebih reaktif terhadap oksigen daripada hidrogen. Kaedah II (penurunan oksida logam oleh gas hidrogen) digunakan bagi logam kurang reaktif seperti kuprum yang kurang reaktif terhadap oksigen daripada hidrogen."
    },
    {
      id: "cq25-t4-b3-21",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-01-04",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Rajah 2 menunjukkan dua kaedah untuk menentukan formula empirik oksida logam.",
      svg: `<svg viewBox="0 0 460 190" class="cq-svg" role="img" aria-label="Kaedah X dengan mangkuk pijar dan Gas Z serta Kaedah Y dengan W oksida dan Gas Q daripada zink dan asid hidroklorik">
        <rect x="0" y="0" width="460" height="190" rx="10" fill="#ffffff"/>
        <!-- Sempadan jadual 2 panel -->
        <rect x="8" y="8" width="444" height="174" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
        <line x1="8" y1="34" x2="452" y2="34" stroke="#94a3b8" stroke-width="1.4"/>
        <line x1="200" y1="8" x2="200" y2="182" stroke="#94a3b8" stroke-width="1.4"/>
        <text x="104" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Kaedah X</text>
        <text x="326" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Kaedah Y</text>

        <!-- Panel kiri: Kaedah X -->
        <line x1="60" y1="106" x2="144" y2="106" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="72" y1="106" x2="56" y2="164" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="132" y1="106" x2="148" y2="164" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M74,62 L81,102 Q102,110 123,102 L130,62 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M70,62 Q102,54 134,62 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="102" cy="55" r="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
        <path d="M84,94 C87,82 93,82 96,94 C99,82 105,82 108,94 C111,82 117,82 120,94" fill="none" stroke="#475569" stroke-width="2"/>
        <line x1="102" y1="146" x2="102" y2="122" stroke="#dc2626" stroke-width="2.2"/>
        <polygon points="102,115 97,124 107,124" fill="#dc2626"/>
        <text x="102" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">Panas</text>
        <text x="18" y="88" font-size="10.5" font-weight="600" fill="#0f172a">M oksida</text>
        <text x="144" y="64" font-size="10.5" font-weight="600" fill="#0f172a">Penutup</text>
        <line x1="132" y1="60" x2="142" y2="60" stroke="#0f172a" stroke-width="1.2"/>
        <text x="148" y="100" font-size="10.5" font-weight="600" fill="#0f172a">Gas Z</text>
        <line x1="146" y1="90" x2="128" y2="78" stroke="#0f172a" stroke-width="1.2"/>

        <!-- Panel kanan: Kaedah Y -->
        <!-- Tabung didih kiri (Zn + HCl) -->
        <path d="M276,92 L276,162 Q276,172 288,172 Q300,172 300,162 L300,92" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
        <path d="M277,128 L277,162 Q277,171 288,171 Q299,171 299,162 L299,128 Z" fill="#fef3c7"/>
        <circle cx="284" cy="165" r="2.8" fill="#64748b"/><circle cx="291" cy="166" r="2.8" fill="#64748b"/>
        <rect x="274" y="88" width="28" height="10" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
        <!-- Salur kaca -->
        <path d="M288,118 L288,76 Q288,68 296,68 L412,68 Q420,68 420,76 L420,126" fill="none" stroke="#0f172a" stroke-width="2"/>
        <!-- Salur pembakaran mendatar dengan W oksida -->
        <rect x="318" y="62" width="76" height="12" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
        <path d="M342,73 Q356,63 370,73 Z" fill="#334155"/>
        <!-- Tabung uji kanan -->
        <path d="M408,92 L408,162 Q408,172 420,172 Q432,172 432,162 L432,92" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
        <rect x="406" y="88" width="28" height="10" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
        <!-- Panas bawah W oksida -->
        <line x1="356" y1="112" x2="356" y2="88" stroke="#dc2626" stroke-width="2.2"/>
        <polygon points="356,81 351,90 361,90" fill="#dc2626"/>
        <text x="356" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">Panas</text>
        <!-- Label Kaedah Y -->
        <text x="356" y="52" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">W oksida</text>
        <text x="242" y="72" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Gas Q</text>
        <text x="236" y="138" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Zink +</text>
        <text x="236" y="151" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Asid hidroklorik</text>
      </svg>`,
      questionAfter: "Antara yang berikut, pernyataan manakah yang betul?\nI  Logam M kurang reaktif terhadap oksigen\nII  Logam W kurang reaktif daripada hidrogen\nIII  Gas Z ialah gas hidrogen manakala gas Q ialah gas oksigen\nIV  Logam M bertindak balas dengan gas Z untuk membentuk oksida logam manakala W oksida bertindak balas dengan gas Q untuk membentuk logam",
      options: [
        "I dan II",
        "I dan III",
        "II dan IV",
        "III dan IV"
      ],
      correctIndex: 2,
      explanation: "Kaedah X memanaskan logam reaktif M (lebih reaktif daripada hidrogen) dengan gas oksigen (Gas Z) membentuk M oksida. Kaedah Y mengalirkan gas hidrogen (Gas Q hasil tindak balas zink + asid hidroklorik) ke atas W oksida yang dipanaskan untuk menurunkannya kepada logam W kerana W kurang reaktif daripada hidrogen. Maka pernyataan II dan IV adalah betul."
    },
    {
      id: "cq25-t4-b3-22",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Selangor-26",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Rajah 8 menunjukkan jenis gula yang terdapat di dalam madu.",
      svg: `<svg viewBox="0 0 430 190" class="cq-svg" role="img" aria-label="Balang madu dan formula struktur molekul glukosa C6H12O6">
        <rect x="0" y="0" width="430" height="190" rx="10" fill="#ffffff"/>
        <!-- Balang madu di sebelah kiri -->
        <rect x="44" y="48" width="66" height="12" rx="4" fill="#d97706" stroke="#0f172a" stroke-width="1.6"/>
        <path d="M48,60 Q32,76 34,114 Q36,144 54,150 L100,150 Q118,144 120,114 Q122,76 106,60 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="1.8"/>
        <ellipse cx="77" cy="96" rx="28" ry="12" fill="#fde68a" opacity="0.55"/>
        <text x="77" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">MADU</text>
        <!-- Pengaut madu -->
        <line x1="22" y1="36" x2="72" y2="36" stroke="#92400e" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="77" cy="36" rx="14" ry="8" fill="#b45309" stroke="#0f172a" stroke-width="1.3"/>
        <!-- Anak panah ke struktur -->
        <line x1="126" y1="100" x2="178" y2="92" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="186,91 175,86 177,97" fill="#0f172a"/>
        <!-- Formula struktur gelang glukosa (C6H12O6) -->
        <!-- Gelang heksagon: C5(255,58), O(322,58), C1(362,100), C2(322,142), C3(255,142), C4(215,100) -->
        <g stroke="#0f172a" stroke-width="2" fill="none">
          <line x1="266" y1="58" x2="310" y2="58"/>
          <line x1="333" y1="65" x2="354" y2="90"/>
          <line x1="354" y1="110" x2="332" y2="134"/>
          <line x1="311" y1="142" x2="266" y2="142"/>
          <line x1="245" y1="134" x2="223" y2="110"/>
          <line x1="223" y1="90" x2="245" y2="65"/>
          <!-- Ikatan substituen -->
          <line x1="255" y1="45" x2="255" y2="30"/>
          <line x1="255" y1="71" x2="255" y2="85"/>
          <line x1="215" y1="87" x2="215" y2="73"/>
          <line x1="215" y1="113" x2="215" y2="127"/>
          <line x1="255" y1="129" x2="255" y2="115"/>
          <line x1="255" y1="155" x2="255" y2="167"/>
          <line x1="322" y1="129" x2="322" y2="115"/>
          <line x1="322" y1="155" x2="322" y2="167"/>
          <line x1="362" y1="87" x2="362" y2="73"/>
          <line x1="362" y1="113" x2="362" y2="127"/>
        </g>
        <!-- Label atom -->
        <g font-size="13.5" font-weight="700" fill="#0f172a" text-anchor="middle">
          <text x="272" y="24">CH₂OH</text>
          <text x="255" y="63">C</text>
          <text x="255" y="99">H</text>
          <text x="322" y="63">O</text>
          <text x="215" y="67">H</text>
          <text x="215" y="105">C</text>
          <text x="212" y="142">HO</text>
          <text x="262" y="110">OH</text>
          <text x="255" y="147">C</text>
          <text x="255" y="180">H</text>
          <text x="322" y="110">H</text>
          <text x="322" y="147">C</text>
          <text x="330" y="180">OH</text>
          <text x="372" y="67">OH</text>
          <text x="362" y="105">C</text>
          <text x="362" y="142">H</text>
        </g>
      </svg>`,
      questionAfter: "Apakah formula empirik bagi gula dalam Rajah 8?",
      options: [
        "CHO",
        "C₂HO",
        "CH₂O",
        "CHO₂"
      ],
      correctIndex: 2,
      explanation: "Daripada struktur molekul glukosa dalam Rajah 8, bilangan atom ialah 6 karbon (C), 12 hidrogen (H) dan 6 oksigen (O), iaitu formula molekul C₆H₁₂O₆.\nNisbah teringkas C : H : O = 6 : 12 : 6 = 1 : 2 : 1.\nMaka formula empiriknya ialah CH₂O."
    },
    {
      id: "cq25-t4-b3-23",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Pahang-10",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Rajah 4 menunjukkan formula struktur propena.",
      svg: `<svg viewBox="0 0 320 165" class="cq-svg" role="img" aria-label="Formula struktur propena C3H6">
        <rect x="0" y="0" width="320" height="165" rx="10" fill="#ffffff"/>
        <g stroke="#0f172a" stroke-width="2.4" stroke-linecap="round">
          <!-- H-C1 -->
          <line x1="74" y1="84" x2="98" y2="84"/>
          <!-- H atas & bawah C1 -->
          <line x1="114" y1="44" x2="114" y2="68"/>
          <line x1="114" y1="100" x2="114" y2="124"/>
          <!-- C1-C2 -->
          <line x1="130" y1="84" x2="154" y2="84"/>
          <!-- H atas C2 -->
          <line x1="170" y1="44" x2="170" y2="68"/>
          <!-- C2=C3 ganda dua -->
          <line x1="186" y1="80" x2="212" y2="80"/>
          <line x1="186" y1="88" x2="212" y2="88"/>
          <!-- H atas & kanan C3 -->
          <line x1="228" y1="44" x2="228" y2="68"/>
          <line x1="244" y1="84" x2="268" y2="84"/>
        </g>
        <g font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle" font-family="Georgia, serif">
          <text x="60" y="92">H</text>
          <text x="114" y="36">H</text>
          <text x="114" y="92">C</text>
          <text x="114" y="146">H</text>
          <text x="170" y="36">H</text>
          <text x="170" y="92">C</text>
          <text x="228" y="36">H</text>
          <text x="228" y="92">C</text>
          <text x="282" y="92">H</text>
        </g>
      </svg>`,
      questionAfter: "Apakah formula empirik bagi propena?",
      options: [
        "CH",
        "CH₂",
        "C₃H₆",
        "C₃H₈"
      ],
      correctIndex: 1,
      explanation: "Formula molekul propena ialah C₃H₆.\nNisbah paling ringkas bagi atom C : H = 3 : 6 = 1 : 2.\nMaka formula empirik bagi propena ialah CH₂."
    },
    {
      id: "cq25-t4-b3-24",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-01-32",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Satu sampel 5.04 g oksida bagi fosforus mengandungi 2.48 g fosforus. Jisim molekul relatif oksida itu ialah 126. Apakah formula molekul oksida bagi fosforus?\n[Jisim atom relatif: O = 16, P = 31]",
      options: [
        "PO₂",
        "P₂O₅",
        "P₂O₄",
        "P₄O₁₀"
      ],
      correctIndex: 2,
      explanation: "Jisim P = 2.48 g; Jisim O = 5.04 − 2.48 = 2.56 g.\nBilangan mol P = 2.48 ÷ 31 = 0.08 mol.\nBilangan mol O = 2.56 ÷ 16 = 0.16 mol.\nNisbah mol P : O = 0.08 : 0.16 = 1 : 2 → Formula empirik = PO₂.\n(PO₂)ₙ = 126 → (31 + 2×16)n = 126 → 63n = 126 → n = 2.\nFormula molekul = (PO₂)₂ = P₂O₄."
    },
    {
      id: "cq25-t4-b3-25",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-KL-03",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "0.40 g logam P bertindak balas dengan fluorin untuk menghasilkan 0.78 g P fluorida. Apakah formula empirik bagi P fluorida?\n[Jisim atom relatif: F = 19, P = 40]",
      options: [
        "PF",
        "PF₂",
        "P₂F",
        "PF₄"
      ],
      correctIndex: 1,
      explanation: "Jisim P = 0.40 g; Jisim F = 0.78 − 0.40 = 0.38 g.\nBilangan mol P = 0.40 ÷ 40 = 0.01 mol.\nBilangan mol F = 0.38 ÷ 19 = 0.02 mol.\nNisbah mol P : F = 0.01 : 0.02 = 1 : 2.\nMaka formula empirik bagi P fluorida ialah PF₂."
    },
    {
      id: "cq25-t4-b3-26",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu-31",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Rajah 31 menunjukkan sebotol minyak wangi yang mengandungi 50 g bahan termasuk ester X. Ester X merupakan pelarut bagi minyak wangi tersebut. 44% daripada jisim bahan tersebut adalah ester X.",
      svg: `<svg viewBox="0 0 430 165" class="cq-svg" role="img" aria-label="Sebotol minyak wangi dengan komposisi ester X iaitu C 12.00 g, H 2.00 g dan O Y g">
        <rect x="0" y="0" width="430" height="165" rx="10" fill="#ffffff"/>
        <!-- Botol minyak wangi -->
        <ellipse cx="92" cy="30" rx="18" ry="11" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="81" y="40" width="22" height="15" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
        <circle cx="92" cy="96" r="42" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M54,104 A39,39 0 0,0 130,104 Z" fill="#fde68a" opacity="0.7"/>
        <rect x="64" y="136" width="56" height="10" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
        <text x="92" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Minyak</text>
        <text x="92" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Wangi</text>
        <!-- Anak panah -->
        <line x1="138" y1="84" x2="188" y2="84" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="196,84 185,78 185,90" fill="#0f172a"/>
        <!-- Kotak komposisi -->
        <rect x="202" y="34" width="206" height="102" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="218" y="59" font-size="13.5" font-weight="700" fill="#0f172a">Komposisi ester X:</text>
        <text x="218" y="83" font-size="13" font-weight="600" fill="#0f172a">C : 12.00 g</text>
        <text x="218" y="104" font-size="13" font-weight="600" fill="#0f172a">H : 2.00 g</text>
        <text x="218" y="125" font-size="13" font-weight="600" fill="#0f172a">O : Y g</text>
      </svg>`,
      questionAfter: "Jisim molekul relatif bagi ester X adalah 88. Apakah formula molekul ester X?\n[Jisim atom relatif: H = 1, C = 12, O = 16]",
      options: [
        "C₂H₄O",
        "C₄H₄O",
        "CH₂O₂",
        "C₄H₈O₂"
      ],
      correctIndex: 3,
      explanation: "Jisim ester X = (44/100) × 50 g = 22.00 g.\nJisim oksigen, Y = 22.00 − 12.00 − 2.00 = 8.00 g.\nBilangan mol:\n• C = 12.00 ÷ 12 = 1.00 mol\n• H = 2.00 ÷ 1 = 2.00 mol\n• O = 8.00 ÷ 16 = 0.50 mol\nNisbah mol C : H : O = 1.00 : 2.00 : 0.50 = 2 : 4 : 1 → Formula empirik = C₂H₄O.\n(C₂H₄O)ₙ = 88 → (24 + 4 + 16)n = 88 → 44n = 88 → n = 2.\nFormula molekul ester X = C₄H₈O₂."
    },
    {
      id: "cq25-t4-b3-27",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-02-36",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Seorang ahli kimia menganalisis sebatian Y yang memberi bau pisang yang matang sepenuhnya. Rajah 14 menunjukkan peratusan bagi unsur-unsur yang terkandung dalam sebatian Y.",
      svg: `<svg viewBox="0 0 320 185" class="cq-svg" role="img" aria-label="Carta pai peratusan unsur dalam sebatian Y: C 64.62%, O 24.61%, H selebihnya">
        <rect x="0" y="0" width="320" height="185" rx="10" fill="#ffffff"/>
        <!-- Carta pai pusat (160, 92), jejari 74 -->
        <!-- Sektor C: 64.62% = 232.6° (dari -145° ke +87.6° ikut jam) -->
        <path d="M160,92 L99.4,49.6 A74,74 0 1,1 163.1,165.9 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Sektor H: 10.77% = 38.8° (dari +87.6° ke +126.4°) -->
        <path d="M160,92 L163.1,165.9 A74,74 0 0,1 116.1,151.6 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Sektor O: 24.61% = 88.6° (dari +126.4° ke +215° / -145°) -->
        <path d="M160,92 L116.1,151.6 A74,74 0 0,1 99.4,49.6 Z" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Label -->
        <text x="192" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <text x="192" y="100" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">64.62%</text>
        <text x="122" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">O</text>
        <text x="122" y="112" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0f172a">24.61%</text>
        <text x="145" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">H</text>
      </svg>`,
      questionAfter: "Tentukan formula empirik dan formula molekul untuk sebatian Y diberi jisim molarnya ialah 130 g mol⁻¹.\n[Jisim atom relatif: H = 1, C = 12, O = 16]",
      options: [
        "Formula empirik: CH₂O₂ | Formula molekul: C₂H₄O₄",
        "Formula empirik: C₇H₁₄O₂ | Formula molekul: C₇H₁₄O₂",
        "Formula empirik: C₇H₇O | Formula molekul: C₇H₁₄O₂",
        "Formula empirik: C₇H₁₄O₂ | Formula molekul: C₁₄H₂₈O₄"
      ],
      optionTableHeaders: ["Formula empirik", "Formula molekul"],
      optionTableRows: [
        ["CH₂O₂", "C₂H₄O₄"],
        ["C₇H₁₄O₂", "C₇H₁₄O₂"],
        ["C₇H₇O", "C₇H₁₄O₂"],
        ["C₇H₁₄O₂", "C₁₄H₂₈O₄"]
      ],
      correctIndex: 1,
      explanation: "Peratus H = 100% − 64.62% − 24.61% = 10.77%.\nBilangan mol (andaikan 100 g sebatian):\n• C = 64.62 ÷ 12 = 5.385 mol\n• H = 10.77 ÷ 1 = 10.77 mol\n• O = 24.61 ÷ 16 = 1.538 mol\nBahagi dengan 1.538: C = 3.5, H = 7, O = 1.\nDarab 2 untuk nombor bulat: C : H : O = 7 : 14 : 2 → Formula empirik = C₇H₁₄O₂.\nJisim molar C₇H₁₄O₂ = 7(12) + 14(1) + 2(16) = 130 g mol⁻¹ → n = 130 ÷ 130 = 1.\nMaka formula molekul = C₇H₁₄O₂."
    },
    {
      id: "cq25-t4-b3-28",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-NegeriSembilan-28",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Rajah 12 menunjukkan struktur molekul bagi vitamin B yang dikenali sebagai tiamina.",
      svg: `<svg viewBox="0 0 460 185" class="cq-svg" role="img" aria-label="Struktur molekul vitamin B tiamina C12H17N4SO+">
        <rect x="0" y="0" width="460" height="185" rx="10" fill="#ffffff"/>
        <!-- Gelang pirimidina (kiri) -->
        <g stroke="#0f172a" stroke-width="1.8" stroke-linecap="round">
          <!-- NH2 ke C atas -->
          <line x1="115" y1="36" x2="115" y2="54"/>
          <!-- C atas = N kiri atas -->
          <line x1="103" y1="70" x2="80" y2="83"/>
          <line x1="106" y1="75" x2="83" y2="88"/>
          <!-- N kiri atas - C kiri bawah -->
          <line x1="72" y1="101" x2="72" y2="124"/>
          <!-- H3C - C kiri bawah -->
          <line x1="60" y1="142" x2="44" y2="152"/>
          <!-- C kiri bawah = N bawah -->
          <line x1="84" y1="140" x2="105" y2="152"/>
          <line x1="81" y1="145" x2="102" y2="157"/>
          <!-- N bawah - CH kanan bawah -->
          <line x1="127" y1="154" x2="147" y2="142"/>
          <!-- CH kanan bawah = C kanan atas -->
          <line x1="155" y1="124" x2="155" y2="101"/>
          <line x1="160" y1="124" x2="160" y2="101"/>
          <!-- C kanan atas - C atas -->
          <line x1="146" y1="84" x2="126" y2="71"/>
          <!-- Jambatan -CH2- ke N+ -->
          <line x1="169" y1="86" x2="188" y2="76"/>
          <line x1="210" y1="76" x2="228" y2="88"/>
          <!-- Gelang tiazolium (kanan) -->
          <!-- N+ ke C(CH3) -->
          <line x1="246" y1="83" x2="264" y2="67"/>
          <!-- CH3 ke C -->
          <line x1="274" y1="36" x2="274" y2="51"/>
          <!-- C = C -->
          <line x1="285" y1="62" x2="314" y2="66"/>
          <line x1="284" y1="67" x2="313" y2="71"/>
          <!-- C - CH2CH2OH -->
          <line x1="335" y1="70" x2="355" y2="70"/>
          <!-- C - S -->
          <line x1="324" y1="82" x2="324" y2="106"/>
          <!-- S - CH -->
          <line x1="313" y1="123" x2="288" y2="134"/>
          <!-- CH = N+ -->
          <line x1="266" y1="128" x2="246" y2="105"/>
          <line x1="271" y1="124" x2="251" y2="101"/>
        </g>
        <!-- Label atom dan kumpulan -->
        <g font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">
          <text x="119" y="30">NH₂</text>
          <text x="115" y="70">C</text>
          <text x="72" y="96">N</text>
          <text x="72" y="140">C</text>
          <text x="32" y="168">H₃C</text>
          <text x="115" y="164">N</text>
          <text x="158" y="140">CH</text>
          <text x="158" y="96">C</text>
          <text x="199" y="74">CH₂</text>
          <text x="238" y="98">N⁺</text>
          <text x="278" y="30">CH₃</text>
          <text x="274" y="68">C</text>
          <text x="324" y="76">C</text>
          <text x="404" y="75">CH₂CH₂OH</text>
          <text x="324" y="122">S</text>
          <text x="276" y="144">CH</text>
        </g>
      </svg>`,
      questionAfter: "Antara berikut yang manakah formula empirik bagi tiamina?",
      options: [
        "C₁₂H₁₇N₄SO",
        "C₁₂H₁₆N₄SO",
        "C₁₃H₁₆N₄SO",
        "C₁₃H₁₇N₃SO"
      ],
      correctIndex: 0,
      explanation: "Kira jumlah setiap atom dalam struktur tiamina:\n• C = 1 (H₃C) + 4 (gelang kiri) + 1 (CH₂) + 1 (CH₃) + 3 (gelang kanan) + 2 (CH₂CH₂OH) = 12\n• H = 3 + 2 + 1 + 2 + 3 + 1 + 5 = 17\n• N = 2 + 1 + 1 = 4\n• S = 1, O = 1\nFormula molekul ialah C₁₂H₁₇N₄SO. Oleh kerana nisbah 12:17:4:1:1 tidak boleh diringkaskan lagi, formula empiriknya juga ialah C₁₂H₁₇N₄SO."
    },
    {
      id: "cq25-t4-b3-29",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu MPP2-31",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "2.8 g unsur X bertindak balas dengan 8 g unsur Y untuk membentuk sebatian yang mempunyai formula XY₂. Berapakah jisim atom relatif bagi unsur X?\n[Jisim atom relatif: Y = 80]",
      options: [
        "14",
        "28",
        "56",
        "100"
      ],
      correctIndex: 2,
      explanation: "Bilangan mol Y = 8 ÷ 80 = 0.10 mol.\nBerdasarkan formula XY₂, nisbah mol X : Y = 1 : 2.\nMaka bilangan mol X = 0.10 ÷ 2 = 0.05 mol.\nJisim atom relatif X = Jisim X ÷ Bilangan mol X = 2.8 ÷ 0.05 = 56."
    },
    {
      id: "cq25-t4-b3-30",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-KL-14",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Jisim molekul relatif bagi M₂(SO₄)₃ ialah 342. Berapakah jisim atom relatif bagi unsur M?\n[Jisim atom relatif: O = 16, S = 32]",
      options: [
        "27",
        "54",
        "118",
        "123"
      ],
      correctIndex: 0,
      explanation: "JMR M₂(SO₄)₃ = 2M + 3[32 + 4(16)] = 342.\n2M + 3(96) = 342 → 2M + 288 = 342 → 2M = 54 → M = 27."
    },
    {
      id: "cq25-t4-b3-31",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Melaka-17",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Suatu sebatian mengandungi unsur P dan unsur Q. Peratus jisim unsur P dalam sebatian itu ialah 25.26%. Formula empirik sebatian itu ialah PQ₂. Jika jisim atom relatif bagi unsur P ialah 24, berapakah jisim atom relatif bagi unsur Q?",
      options: [
        "35.5",
        "36",
        "34.5",
        "37"
      ],
      correctIndex: 0,
      explanation: "Peratus jisim Q = 100% − 25.26% = 74.74%.\nAndaikan 100 g sebatian: Mol P = 25.26 ÷ 24 = 1.0525 mol.\nKerana formula empirik ialah PQ₂, mol Q = 2 × 1.0525 = 2.105 mol.\nJisim atom relatif Q = 74.74 ÷ 2.105 = 35.5."
    },
    {
      id: "cq25-t4-b3-32",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set01-34",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Formula empirik oksida logam adalah MO₂. Jika oksida logam mengandungi 60% logam M, berapakah jisim atom relatif logam M?\n[Jisim atom relatif: O = 16]",
      options: [
        "24",
        "40",
        "48",
        "120"
      ],
      correctIndex: 2,
      explanation: "Peratus M dalam MO₂ = [M ÷ (M + 2×16)] × 100% = 60%.\nM ÷ (M + 32) = 0.6 → M = 0.6M + 19.2 → 0.4M = 19.2 → M = 48."
    },
    {
      id: "cq25-t4-b3-33",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Kelantan-32",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "5.6 g unsur M telah mengalami pengoksidaan dengan menerima 2.4 g oksigen dan membentuk sebatian oksida M dengan formula M₂O₃. Apakah jisim atom relatif bagi M?\n[Jisim atom relatif: O = 16]",
      options: [
        "24",
        "48",
        "56",
        "112"
      ],
      correctIndex: 2,
      explanation: "Bilangan mol O = 2.4 ÷ 16 = 0.15 mol.\nDaripada formula M₂O₃, nisbah mol M : O = 2 : 3.\nBilangan mol M = (2/3) × 0.15 = 0.10 mol.\nJisim atom relatif M = 5.6 ÷ 0.10 = 56."
    },
    {
      id: "cq25-t4-b3-34",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-01-35",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Urea, CO(NH₂)₂ ialah baja yang kaya dengan nitrogen. Hitung peratus jisim nitrogen dalam urea, CO(NH₂)₂.\n[Jisim atom relatif: H = 1, C = 12, N = 14, O = 16]",
      options: [
        "16.24%",
        "28.00%",
        "30.43%",
        "46.67%"
      ],
      correctIndex: 3,
      explanation: "JMR CO(NH₂)₂ = 12 + 16 + 2(14 + 2×1) = 28 + 32 = 60.\nJumlah jisim N dalam 1 molekul urea = 2 × 14 = 28.\nPeratus jisim N = (28 ÷ 60) × 100% = 46.67%."
    },
    {
      id: "cq25-t4-b3-35",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Kedah-18",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Antara formula kimia berikut, yang manakah betul?",
      options: [
        "Li₂O",
        "KBr₂",
        "Al₃Cl",
        "MgNO₃"
      ],
      correctIndex: 0,
      explanation: "Ion litium (Li⁺) dan ion oksida (O²⁻) bergabung membentuk Li₂O yang neutral secara elektrik. Formula yang betul bagi pilihan lain ialah KBr, AlCl₃ dan Mg(NO₃)₂."
    },
    {
      id: "cq25-t4-b3-36",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Selangor-24",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Formula untuk ion sulfat ialah SO₄²⁻ dan ion nitrat ialah NO₃⁻. Jika ion Y dan ion sulfat membentuk sebatian dengan formula YSO₄, nyatakan formula untuk sebatian yang terbentuk oleh ion Y dan ion nitrat.",
      options: [
        "YNO₃",
        "Y₂NO",
        "Y₂NO₃",
        "Y(NO₃)₂"
      ],
      correctIndex: 3,
      explanation: "Dalam YSO₄, cas ion SO₄²⁻ ialah −2, maka cas ion Y mestilah +2 (Y²⁺) supaya sebatian neutral.\nApabila Y²⁺ bergabung dengan ion nitrat NO₃⁻, formula sebatian yang terbentuk ialah Y(NO₃)₂."
    },
    {
      id: "cq25-t4-b3-37",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu-32",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Formula bagi ion sulfat adalah SO₄²⁻ dan ion nitrat adalah NO₃⁻. Jika formula garam sulfat bagi T ialah TSO₄, apakah formula garam nitrat bagi T?",
      options: [
        "T(NO₃)₃",
        "T(NO₃)₂",
        "T₂NO₃",
        "TNO₃"
      ],
      correctIndex: 1,
      explanation: "Daripada formula TSO₄ dengan ion sulfat SO₄²⁻, cas bagi ion logam T ialah +2 (T²⁺).\nApabila T²⁺ bergabung dengan ion nitrat NO₃⁻, formula garam nitratnya ialah T(NO₃)₂."
    },
    {
      id: "cq25-t4-b3-38",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set02-23",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Formula ion bagi unsur Y dan unsur Z adalah seperti berikut.",
      svg: `<svg viewBox="0 0 320 76" class="cq-svg" role="img" aria-label="Formula ion Y3+ dan Z2-">
        <rect x="0" y="0" width="320" height="76" rx="10" fill="#ffffff"/>
        <rect x="36" y="14" width="248" height="48" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="160" y1="14" x2="160" y2="62" stroke="#0f172a" stroke-width="1.6"/>
        <text x="98" y="47" text-anchor="middle" font-size="24" font-weight="700" fill="#0f172a">Y<tspan dy="-9" font-size="14">3+</tspan></text>
        <text x="222" y="47" text-anchor="middle" font-size="24" font-weight="700" fill="#0f172a">Z<tspan dy="-9" font-size="14">2−</tspan></text>
      </svg>`,
      questionAfter: "Antara formula kimia berikut, yang manakah mewakili tindak balas antara Y dan Z?",
      options: [
        "YZ",
        "Y₃Z₂",
        "Y₂Z₃",
        "YZ₂"
      ],
      correctIndex: 2,
      explanation: "Menggunakan kaedah silang cas antara ion Y³⁺ (cas +3) dan ion Z²⁻ (cas −2): 2 ion Y³⁺ (+6) menyeimbangkan 3 ion Z²⁻ (−6). Maka formula kimia sebatian ialah Y₂Z₃."
    },
    {
      id: "cq25-t4-b3-39",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set01-16",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Oksida bagi logam Q mempunyai formula kimia Q₂O₃ dan kalium fosfat mempunyai formula kimia K₃PO₄. Apakah formula fosfat bagi logam Q?",
      options: [
        "QPO₄",
        "Q₂PO₄",
        "Q₃PO₄",
        "Q(PO₄)₃"
      ],
      correctIndex: 0,
      explanation: "Daripada Q₂O₃ (dengan O²⁻), cas ion logam Q ialah +3 (Q³⁺).\nDaripada K₃PO₄ (dengan K⁺), cas ion fosfat ialah −3 (PO₄³⁻).\nKerana magnitud cas adalah sama (3+ dan 3−), formula fosfat bagi logam Q ialah QPO₄."
    },
    {
      id: "cq25-t4-b3-40",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-NegeriSembilan-15",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Sebatian Z terdiri daripada ion plumbum(II) dan ion hidroksida. Antara yang berikut, yang manakah merupakan formula sebatian Z?",
      options: [
        "PbOH",
        "PbOH₂",
        "Pb₂OH",
        "Pb(OH)₂"
      ],
      correctIndex: 3,
      explanation: "Ion plumbum(II) ialah Pb²⁺ dan ion hidroksida ialah OH⁻. Dua ion OH⁻ diperlukan untuk menyeimbangkan satu ion Pb²⁺, maka formulanya ialah Pb(OH)₂."
    },
    {
      id: "cq25-t4-b3-41",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Pahang-23",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "Jadual 1 menunjukkan maklumat bagi atom unsur P dan Q.",
      table: {
        caption: "Jadual 1",
        headers: ["Unsur", "Nombor proton", "Nombor nukleon"],
        rows: [
          ["P", "5", "11"],
          ["Q", "8", "16"]
        ]
      },
      questionAfter: "Apakah formula sebatian yang terbentuk antara unsur P dan Q?",
      options: [
        "PQ₂",
        "P₂Q",
        "P₂Q₃",
        "PQ"
      ],
      correctIndex: 2,
      explanation: "Atom P (nombor proton 5) mempunyai susunan elektron 2.3 (valensi 3).\nAtom Q (nombor proton 8) mempunyai susunan elektron 2.6 (valensi 2).\nDengan menyilang valensi P (3) dan Q (2), formula sebatian yang terbentuk ialah P₂Q₃."
    },
    {
      id: "cq25-t4-b3-42",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Kelantan-06",
      slot: "ChemQuest 2025 • 3.3 Formula Kimia",
      question: "J adalah unsur Kumpulan 1. Apakah formula kimia yang terbentuk apabila J bertindak balas dengan unsur M?\n[Nombor proton M = 16]",
      options: [
        "JM",
        "JM₂",
        "J₂M",
        "J₂M₃"
      ],
      correctIndex: 2,
      explanation: "Unsur J (Kumpulan 1) mempunyai 1 elektron valens dan mendermakan 1 elektron membentuk ion J⁺.\nUnsur M (nombor proton 16) mempunyai susunan elektron 2.8.6 dan menerima 2 elektron membentuk ion M²⁻.\nMaka formula kimia sebatian yang terbentuk ialah J₂M."
    },
    {
      id: "cq25-t4-b3-43",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Perlis-22",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Persamaan kimia manakah yang seimbang?",
      options: [
        "CaCO₃ → CaO + 2CO₂",
        "Zn + 2HCl → ZnCl₂ + H₂",
        "Zn(NO₃)₂ → ZnO + 2NO₂ + O₂",
        "NaOH + H₂SO₄ → Na₂SO₄ + H₂O"
      ],
      correctIndex: 1,
      explanation: "Semakan bilangan atom di kiri dan kanan:\n• B: Zn + 2HCl → ZnCl₂ + H₂ mempunyai 1 Zn, 2 H dan 2 Cl di kedua-dua belah (Seimbang!).\n• A tidak seimbang (C: 1 vs 2), C tidak seimbang (O: 6 vs 7), D tidak seimbang (Na: 1 vs 2)."
    },
    {
      id: "cq25-t4-b3-44",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu MPP2-17",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Persamaan kimia yang manakah seimbang?",
      options: [
        "2H₂O₂ → H₂O + 2O₂",
        "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O",
        "4Fe(NO₃)₃ → 2Fe₂O₃ + 12NO₂ + O₂",
        "2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + Cl₂ + 8H₂O"
      ],
      correctIndex: 1,
      explanation: "Semakan setiap persamaan:\n• B: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O mempunyai C = 4, H = 12 dan O = 14 di kedua-dua belah (Seimbang!).\n• A tidak seimbang (O: 4 vs 5).\n• C tidak seimbang (O: 36 vs 32; sepatutnya 3O₂).\n• D tidak seimbang (Cl: 16 vs 8; sepatutnya 5Cl₂)."
    },
    {
      id: "cq25-t4-b3-45",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set02-31",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Jadual 5 menunjukkan dua atom unsur dan susunan elektronnya. Huruf yang digunakan bukan simbol sebenar bagi unsur tersebut.",
      table: {
        caption: "Jadual 5",
        headers: ["Atom unsur", "Susunan elektron"],
        rows: [
          ["M", "2.8.1"],
          ["N", "2.6"]
        ]
      },
      questionAfter: "Manakah antara berikut merupakan persamaan kimia yang seimbang bagi tindak balas antara unsur M dan N?",
      options: [
        "M + N₂ → M₂N",
        "2M + N₂ → 2MN",
        "4M + N₂ → 2M₂N",
        "4M + 2N → 2M₂N"
      ],
      correctIndex: 2,
      explanation: "M (2.8.1, logam Kumpulan 1) wujud sebagai atom tunggal M dan membentuk ion M⁺. N (2.6, seperti oksigen) wujud sebagai molekul dwiatom N₂ dan membentuk ion N²⁻.\nFormula sebatian ialah M₂N.\nPersamaan kimia seimbang: 4M + N₂ → 2M₂N."
    },
    {
      id: "cq25-t4-b3-46",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set01-35",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Rajah 11 menunjukkan susunan elektron bagi atom P dan atom Q.",
      svg: `<svg viewBox="0 0 420 185" class="cq-svg" role="img" aria-label="Susunan elektron atom P (2.8.1) dan atom Q (2.6)">
        <rect x="0" y="0" width="420" height="185" rx="10" fill="#ffffff"/>
        <!-- Atom P (2.8.1) pusat (115, 92) -->
        <circle cx="115" cy="92" r="20" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="115" y="100" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">P</text>
        <circle cx="115" cy="92" r="38" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="115" cy="92" r="56" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="115" cy="92" r="74" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Petala 1 P (2 elektron) -->
        <circle cx="115" cy="54" r="4.5" fill="#0f172a"/>
        <circle cx="115" cy="130" r="4.5" fill="#0f172a"/>
        <!-- Petala 2 P (8 elektron berpasangan) -->
        <circle cx="132" cy="39" r="4.5" fill="#0f172a"/><circle cx="144" cy="44" r="4.5" fill="#0f172a"/>
        <circle cx="86" cy="44" r="4.5" fill="#0f172a"/><circle cx="77" cy="52" r="4.5" fill="#0f172a"/>
        <circle cx="62" cy="110" r="4.5" fill="#0f172a"/><circle cx="68" cy="121" r="4.5" fill="#0f172a"/>
        <circle cx="158" cy="128" r="4.5" fill="#0f172a"/><circle cx="165" cy="118" r="4.5" fill="#0f172a"/>
        <!-- Petala 3 P (1 elektron) -->
        <circle cx="177" cy="132" r="4.5" fill="#0f172a"/>

        <!-- Atom Q (2.6) pusat (315, 92) -->
        <circle cx="315" cy="92" r="20" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="315" y="100" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">Q</text>
        <circle cx="315" cy="92" r="38" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="315" cy="92" r="58" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Petala 1 Q (2 elektron) -->
        <circle cx="315" cy="54" r="4.5" fill="#0f172a"/>
        <circle cx="315" cy="130" r="4.5" fill="#0f172a"/>
        <!-- Petala 2 Q (6 elektron) -->
        <circle cx="332" cy="37" r="4.5" fill="#0f172a"/><circle cx="344" cy="42" r="4.5" fill="#0f172a"/>
        <circle cx="286" cy="42" r="4.5" fill="#0f172a"/><circle cx="277" cy="50" r="4.5" fill="#0f172a"/>
        <circle cx="260" cy="110" r="4.5" fill="#0f172a"/><circle cx="266" cy="121" r="4.5" fill="#0f172a"/>
      </svg>`,
      questionAfter: "Antara berikut, yang manakah mewakili persamaan kimia bagi pembentukan sebatian bagi atom P dan Q?",
      options: [
        "P + 2Q → PQ₂",
        "2P + Q → P₂Q",
        "P⁺ + Q²⁻ → P₂Q",
        "4P + Q₂ → 2P₂Q"
      ],
      correctIndex: 3,
      explanation: "Atom P mempunyai susunan elektron 2.8.1 (logam Kumpulan 1, membentuk ion P⁺). Atom Q mempunyai susunan elektron 2.6 (bukan logam seperti oksigen, wujud sebagai molekul dwiatom Q₂ dan membentuk ion Q²⁻).\nSebatian yang terbentuk ialah P₂Q.\nPersamaan kimia seimbang: 4P + Q₂ → 2P₂Q."
    },
    {
      id: "cq25-t4-b3-47",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-01-05",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Persamaan berikut mewakili satu tindak balas kimia:\nK₂CO₃(ak) + Ca(NO₃)₂(ak) → CaCO₃(p) + 2KNO₃(ak)\nAntara yang berikut, pernyataan manakah yang betul?",
      options: [
        "Dua mol kalium karbonat bertindak balas dengan satu mol kalsium nitrat",
        "Bahan tindak balas ialah pepejal kalium karbonat dan larutan kalsium nitrat",
        "Hasil tindak balas ialah mendakan kalsium karbonat dan larutan kalium nitrat",
        "Dua mol kalsium karbonat dan satu mol kalium nitrat terbentuk"
      ],
      correctIndex: 2,
      explanation: "Berdasarkan simbol keadaan fizik dalam persamaan:\n• Bahan tindak balas: 1 mol larutan akueus K₂CO₃(ak) + 1 mol larutan akueus Ca(NO₃)₂(ak).\n• Hasil tindak balas: 1 mol mendakan pepejal kalsium karbonat, CaCO₃(p) + 2 mol larutan akueus kalium nitrat, KNO₃(ak)."
    },
    {
      id: "cq25-t4-b3-48",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SBP-18",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Rajah 18 menunjukkan pembentukan ammonium klorida.",
      svg: `<svg viewBox="0 0 430 165" class="cq-svg" role="img" aria-label="Dua tabung didih mengandungi gas hidrogen klorida dan gas ammonia bertemu membentuk wasap putih ammonium klorida">
        <rect x="0" y="0" width="430" height="165" rx="10" fill="#ffffff"/>
        <!-- Awan wasap putih di pertemuan mulut tabung -->
        <path d="M188,36 Q190,22 204,22 Q214,14 226,22 Q242,20 242,36 Q244,48 232,50 L198,50 Q186,48 188,36 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 2"/>
        <!-- Tabung didih kiri (HCl) condong -->
        <g transform="rotate(30 208 46)">
          <path d="M196,46 L196,154 Q196,166 208,166 Q220,166 220,154 L220,46" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        </g>
        <!-- Tabung didih kanan (NH3) condong -->
        <g transform="rotate(-30 222 46)">
          <path d="M210,46 L210,154 Q210,166 222,166 Q234,166 234,154 L234,46" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        </g>
        <!-- Garis label -->
        <line x1="146" y1="68" x2="188" y2="68" stroke="#0f172a" stroke-width="1.3"/>
        <text x="140" y="72" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">Gas hidrogen klorida</text>
        <line x1="242" y1="68" x2="284" y2="68" stroke="#0f172a" stroke-width="1.3"/>
        <text x="290" y="72" font-size="12" font-weight="700" fill="#0f172a">Gas ammonia</text>
      </svg>`,
      questionAfter: "Antara yang berikut, pernyataan manakah yang betul tentang tindak balas itu?",
      options: [
        "1 unit hidrogen klorida bertindak balas dengan 1 unit ammonia menghasilkan 1 unit ammonium klorida",
        "1 mol molekul hidrogen klorida bertindak balas dengan 1 mol molekul ammonia menghasilkan 1 mol ammonium klorida",
        "1 molekul hidrogen klorida bertindak balas dengan 1 molekul ammonia menghasilkan 1 molekul ammonium klorida",
        "0.5 mol molekul hidrogen klorida bertindak balas dengan 1 mol molekul ammonia menghasilkan 1.5 mol ammonium klorida"
      ],
      correctIndex: 1,
      explanation: "Persamaan kimia: HCl(g) + NH₃(g) → NH₄Cl(p).\nSecara kuantitatif, 1 mol molekul hidrogen klorida bertindak balas dengan 1 mol molekul ammonia menghasilkan 1 mol ammonium klorida. (Pilihan C salah kerana ammonium klorida ialah sebatian ion yang terdiri daripada unit formula/ion, bukan molekul)."
    },
    {
      id: "cq25-t4-b3-49",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Melaka-37",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Aiman sedang menyiapkan eksperimen untuk projek sainsnya. Dia membakar jalur logam magnesium dalam udara menggunakan penunu Bunsen. Selepas pembakaran lengkap, dia mendapati serbuk putih telah terbentuk. Dia menggunakan 24 g magnesium semasa eksperimen tersebut.\nBerdasarkan situasi di atas, kira jisim magnesium oksida yang terbentuk.\n[Jisim atom relatif: Mg = 24, O = 16]",
      options: [
        "80 g",
        "32 g",
        "48 g",
        "40 g"
      ],
      correctIndex: 3,
      explanation: "Persamaan kimia: 2Mg + O₂ → 2MgO.\nBilangan mol Mg = 24 ÷ 24 = 1.0 mol.\nDaripada nisbah stoikiometri 2 mol Mg : 2 mol MgO, bilangan mol MgO = 1.0 mol.\nJisim molar MgO = 24 + 16 = 40 g mol⁻¹.\nJisim MgO terbentuk = 1.0 mol × 40 g mol⁻¹ = 40 g."
    },
    {
      id: "cq25-t4-b3-50",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Perlis-32",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Rajah 12 menunjukkan perwakilan piawai bagi unsur Q dan R.",
      svg: `<svg viewBox="0 0 320 110" class="cq-svg" role="img" aria-label="Perwakilan piawai unsur Q dengan nombor nukleon 24 nombor proton 12 dan unsur R dengan nombor nukleon 16 nombor proton 8">
        <rect x="0" y="0" width="320" height="110" rx="10" fill="#ffffff"/>
        <!-- Unsur Q -->
        <text x="90" y="42" text-anchor="end" font-size="16" font-weight="700" fill="#0f172a">24</text>
        <text x="90" y="84" text-anchor="end" font-size="16" font-weight="700" fill="#0f172a">12</text>
        <text x="98" y="76" font-size="52" font-weight="700" fill="#0f172a" font-family="Georgia, serif">Q</text>
        <!-- Unsur R -->
        <text x="210" y="42" text-anchor="end" font-size="16" font-weight="700" fill="#0f172a">16</text>
        <text x="210" y="84" text-anchor="end" font-size="16" font-weight="700" fill="#0f172a">8</text>
        <text x="218" y="76" font-size="52" font-weight="700" fill="#0f172a" font-family="Georgia, serif">R</text>
      </svg>`,
      questionAfter: "0.5 mol unsur Q bertindak balas dengan unsur R membentuk sebatian QR. Berapakah jisim QR yang terbentuk daripada tindak balas tersebut?",
      options: [
        "10.0 g",
        "16.0 g",
        "20.0 g",
        "24.0 g"
      ],
      correctIndex: 2,
      explanation: "Daripada perwakilan piawai: JAR Q = 24 dan JAR R = 16.\nPersamaan tindak balas: 2Q + R₂ → 2QR (nisbah 1 mol Q : 1 mol QR).\nMaka 0.5 mol Q menghasilkan 0.5 mol QR.\nJisim molar QR = 24 + 16 = 40 g mol⁻¹.\nJisim QR = 0.5 mol × 40 g mol⁻¹ = 20.0 g."
    },
    {
      id: "cq25-t4-b3-51",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-SBP-32",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Formula empirik bagi sebatian P adalah CH₂O. Berapakah isi padu gas hidrogen yang terbebas apabila 20 cm³ sebatian P 0.5 mol dm⁻³ bertindak balas dengan zink berlebihan?\n[Jisim atom relatif: H = 1, C = 12, O = 16; Jisim molar sebatian P = 60 g mol⁻¹; Isi padu molar gas = 24 dm³ mol⁻¹ pada keadaan bilik]",
      options: [
        "120 cm³",
        "240 cm³",
        "1200 cm³",
        "2400 cm³"
      ],
      correctIndex: 0,
      explanation: "(CH₂O)ₙ = 60 → (12 + 2 + 16)n = 60 → 30n = 60 → n = 2.\nFormula molekul sebatian P ialah C₂H₄O₂, iaitu asid etanoik (CH₃COOH).\nPersamaan: 2CH₃COOH + Zn → (CH₃COO)₂Zn + H₂.\nBilangan mol CH₃COOH = (0.5 × 20) ÷ 1000 = 0.01 mol.\nDaripada nisbah 2 mol CH₃COOH : 1 mol H₂, bilangan mol H₂ = 0.01 ÷ 2 = 0.005 mol.\nIsi padu gas H₂ = 0.005 mol × 24 dm³ mol⁻¹ = 0.12 dm³ = 120 cm³."
    },
    {
      id: "cq25-t4-b3-52",
      chapterId: "T4-B3",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu MPP2-33",
      slot: "ChemQuest 2025 • 3.4 Persamaan Kimia",
      question: "Rajah 33 menunjukkan eksperimen penentuan formula empirik plumbum(II) oksida.",
      svg: `<svg viewBox="0 0 460 220" class="cq-svg" role="img" aria-label="Susunan radas penurunan 11.15 g plumbum(II) oksida oleh gas hidrogen daripada ketulan zink dan asid hidroklorik 1.0 mol dm-3">
        <rect x="0" y="0" width="460" height="220" rx="10" fill="#ffffff"/>
        <!-- Tabung didih kiri (Air) -->
        <path d="M98,86 L98,178 Q98,192 113,192 Q128,192 128,178 L128,86" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M99,134 L99,178 Q99,191 113,191 Q127,191 127,178 L127,134 Z" fill="#dbeafe"/>
        <line x1="99" y1="134" x2="127" y2="134" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3 2"/>
        <rect x="96" y="82" width="34" height="12" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/>
        <!-- Lubang udara & salur kaca kiri -->
        <line x1="106" y1="66" x2="106" y2="106" stroke="#0f172a" stroke-width="2"/>
        <path d="M119,170 L119,62 Q119,52 129,52 L152,52" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Salur getah -->
        <rect x="146" y="48" width="14" height="8" rx="2" fill="#475569"/>
        <!-- Salur kaca mendatar dengan 11.15 g PbO -->
        <rect x="160" y="47" width="136" height="10" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M214,56 Q228,46 242,56 Z" fill="#ca8a04"/>
        <!-- Sambungan ke tabung didih kanan -->
        <path d="M296,52 L316,52 Q326,52 326,62 L326,108" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Tabung didih kanan (Zn + HCl 1.0 mol dm-3) -->
        <path d="M311,86 L311,178 Q311,192 326,192 Q341,192 341,178 L341,86" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M312,132 L312,178 Q312,191 326,191 Q340,191 340,178 L340,132 Z" fill="#fef3c7"/>
        <line x1="312" y1="132" x2="340" y2="132" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2"/>
        <rect x="309" y="82" width="34" height="12" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/>
        <!-- Ketulan zink -->
        <circle cx="319" cy="182" r="3.5" fill="#64748b"/><circle cx="326" cy="184" r="3.5" fill="#64748b"/>
        <circle cx="333" cy="181" r="3.5" fill="#64748b"/><circle cx="323" cy="176" r="3" fill="#64748b"/>
        <!-- Pelita etanol di atas bongkah kayu -->
        <rect x="190" y="114" width="76" height="76" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
        <path d="M210,114 Q206,92 220,88 L236,88 Q250,92 246,114 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="224" y="80" width="8" height="8" fill="#94a3b8" stroke="#0f172a" stroke-width="1.2"/>
        <path d="M228,62 C223,70 224,78 228,80 C232,78 233,70 228,62 Z" fill="#fb923c" stroke="#ea580c" stroke-width="1.2"/>
        <!-- Label -->
        <text x="150" y="34" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Salur kaca</text>
        <text x="248" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">11.15 g plumbum(II) oksida</text>
        <line x1="228" y1="31" x2="228" y2="48" stroke="#0f172a" stroke-width="1.1"/>
        <text x="90" y="54" text-anchor="end" font-size="10.5" font-weight="600" fill="#0f172a">Salur getah</text>
        <text x="90" y="88" text-anchor="end" font-size="10.5" font-weight="600" fill="#0f172a">Lubang udara</text>
        <text x="90" y="122" text-anchor="end" font-size="10.5" font-weight="600" fill="#0f172a">Salur kaca</text>
        <text x="90" y="164" text-anchor="end" font-size="10.5" font-weight="600" fill="#0f172a">Air</text>
        <text x="272" y="102" font-size="10.5" font-weight="600" fill="#0f172a">Etanol</text>
        <text x="348" y="76" font-size="10.5" font-weight="600" fill="#0f172a">Salur kaca</text>
        <text x="348" y="142" font-size="10" font-weight="600" fill="#0f172a">Asid hidroklorik</text>
        <text x="348" y="155" font-size="10" font-weight="600" fill="#0f172a">1.0 mol dm⁻³</text>
        <text x="348" y="185" font-size="10.5" font-weight="600" fill="#0f172a">Ketulan zink</text>
        <text x="228" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Rajah 33</text>
      </svg>`,
      questionAfter: "Hitung jisim logam kelabu yang terhasil daripada eksperimen ini.\n[Jisim atom relatif: H = 1, O = 16, Pb = 207]",
      options: [
        "0.05 g",
        "0.90 g",
        "10.35 g",
        "11.15 g"
      ],
      correctIndex: 2,
      explanation: "Persamaan tindak balas penurunan: PbO + H₂ → Pb + H₂O.\nJisim molar PbO = 207 + 16 = 223 g mol⁻¹.\nBilangan mol PbO = 11.15 ÷ 223 = 0.05 mol.\nDaripada nisbah 1 mol PbO : 1 mol Pb, bilangan mol logam kelabu (Pb) = 0.05 mol.\nJisim plumbum (Pb) = 0.05 mol × 207 g mol⁻¹ = 10.35 g."
    }
  );
})();
