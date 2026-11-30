/* ==========================================================================
   ChemQuest 2025 — Tingkatan 4 Bab 5: Ikatan Kimia
   Sumber: ChemQuest 2025 T4 K1 Bab 05 (Cikgu Adura)
   ========================================================================== */

(function () {
  window.CHEMQUEST_2025 = window.CHEMQUEST_2025 || [];
  window.CHEMQUEST_2025.push(
    {
      id: "cq25-t4-b5-01",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu-20",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 20 menunjukkan pembentukan ion natrium.",
      svg: `<svg viewBox="0 0 380 150" class="cq-svg" role="img" aria-label="Pembentukan ion natrium daripada atom natrium">
        <rect width="380" height="150" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.5">
          <circle cx="80" cy="78" r="14"/><circle cx="80" cy="78" r="28"/><circle cx="80" cy="78" r="44"/><circle cx="80" cy="78" r="60"/>
          <circle cx="290" cy="78" r="14"/><circle cx="290" cy="78" r="28"/><circle cx="290" cy="78" r="44"/>
          <path d="M236 22 H228 V134 H236 M344 22 H352 V134 H344" stroke-width="1.8"/>
          <line x1="158" y1="78" x2="206" y2="78" stroke-width="2"/><polygon points="206,73 216,78 206,83" fill="#0f172a"/>
        </g>
        <g fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">
          <text x="80" y="83">Na</text><text x="290" y="83">Na</text><text x="361" y="30" font-size="16">+</text>
        </g>
        <g fill="#0f172a">
          <circle cx="80" cy="50" r="3"/><circle cx="80" cy="106" r="3"/>
          <circle cx="76" cy="34" r="3"/><circle cx="84" cy="34" r="3"/><circle cx="76" cy="122" r="3"/><circle cx="84" cy="122" r="3"/>
          <circle cx="36" cy="74" r="3"/><circle cx="36" cy="82" r="3"/><circle cx="124" cy="74" r="3"/><circle cx="124" cy="82" r="3"/>
          <circle cx="140" cy="78" r="3.2"/>
          <circle cx="290" cy="50" r="3"/><circle cx="290" cy="106" r="3"/>
          <circle cx="286" cy="34" r="3"/><circle cx="294" cy="34" r="3"/><circle cx="286" cy="122" r="3"/><circle cx="294" cy="122" r="3"/>
          <circle cx="246" cy="74" r="3"/><circle cx="246" cy="82" r="3"/><circle cx="334" cy="74" r="3"/><circle cx="334" cy="82" r="3"/>
        </g>
      </svg>`,
      questionAfter: "Antara berikut, manakah persamaan setengah bagi pembentukan ion natrium?",
      options: [
        "Na → Na⁺ + e",
        "Na + e → Na⁺",
        "Na⁺ → Na + e",
        "Na⁺ + e → Na"
      ],
      correctIndex: 0,
      explanation: "Atom natrium (susunan elektron 2.8.1) menderma 1 elektron valens untuk mencapai susunan elektron oktet yang stabil (2.8), membentuk ion Na⁺: Na → Na⁺ + e."
    },
    {
      id: "cq25-t4-b5-02",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu MPP2-05",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 5 menunjukkan pembentukan suatu sebatian.",
      svg: `<svg viewBox="0 0 430 130" class="cq-svg" role="img" aria-label="Pemindahan elektron membentuk ion positif dan ion negatif">
        <rect width="430" height="130" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.3">
          <circle cx="52" cy="68" r="16"/><circle cx="52" cy="68" r="28"/><circle cx="52" cy="68" r="40"/>
          <circle cx="164" cy="68" r="16"/><circle cx="164" cy="68" r="28"/>
          <path d="M92 64 Q112 36 134 62" stroke-width="1.4"/><polygon points="131,64 137,65 135,59" fill="#0f172a"/>
          <line x1="205" y1="68" x2="232" y2="68" stroke-width="2.2"/><polygon points="232,63 242,68 232,73" fill="#0f172a"/>
          <circle cx="290" cy="68" r="16"/><circle cx="290" cy="68" r="28"/>
          <path d="M256 26 H250 V110 H256 M324 26 H330 V110 H324" stroke-width="1.6"/>
          <circle cx="378" cy="68" r="16"/><circle cx="378" cy="68" r="28"/>
          <path d="M344 26 H338 V110 H344 M412 26 H418 V110 H412" stroke-width="1.6"/>
        </g>
        <g fill="#0f172a">
          <circle cx="52" cy="68" r="6"/><circle cx="164" cy="68" r="6"/><circle cx="290" cy="68" r="6"/><circle cx="378" cy="68" r="6"/>
          <circle cx="52" cy="52" r="2.3"/><circle cx="52" cy="84" r="2.3"/>
          <circle cx="49" cy="40" r="2.3"/><circle cx="55" cy="40" r="2.3"/><circle cx="49" cy="96" r="2.3"/><circle cx="55" cy="96" r="2.3"/>
          <circle cx="24" cy="65" r="2.3"/><circle cx="24" cy="71" r="2.3"/><circle cx="80" cy="65" r="2.3"/><circle cx="80" cy="71" r="2.3"/>
          <circle cx="92" cy="68" r="2.6"/>
          <circle cx="290" cy="52" r="2.3"/><circle cx="290" cy="84" r="2.3"/>
          <circle cx="287" cy="40" r="2.3"/><circle cx="293" cy="40" r="2.3"/><circle cx="287" cy="96" r="2.3"/><circle cx="293" cy="96" r="2.3"/>
          <circle cx="262" cy="65" r="2.3"/><circle cx="262" cy="71" r="2.3"/><circle cx="318" cy="65" r="2.3"/><circle cx="318" cy="71" r="2.3"/>
          <circle cx="350" cy="64" r="2.6"/>
        </g>
        <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
          <text x="112" y="72">+</text><text x="335" y="32" font-size="13">+</text><text x="423" y="32" font-size="14">−</text>
          <text x="164" y="55">×</text><text x="164" y="88">×</text><text x="160" y="43">×</text><text x="168" y="43">×</text>
          <text x="160" y="100">×</text><text x="168" y="100">×</text><text x="192" y="67">×</text><text x="192" y="75">×</text><text x="136" y="72">×</text>
          <text x="378" y="55">×</text><text x="378" y="88">×</text><text x="374" y="43">×</text><text x="382" y="43">×</text>
          <text x="374" y="100">×</text><text x="382" y="100">×</text><text x="406" y="67">×</text><text x="406" y="75">×</text><text x="350" y="75">×</text>
        </g>
      </svg>`,
      questionAfter: "Apakah jenis ikatan yang membentuk sebatian tersebut?",
      options: [
        "Ikatan kovalen",
        "Ikatan logam",
        "Ikatan datif",
        "Ikatan ion"
      ],
      correctIndex: 3,
      explanation: "Rajah menunjukkan pemindahan 1 elektron valens daripada atom logam (2.8.1) kepada atom bukan logam (2.7) membentuk kation bercas + dan anion bercas −, iaitu ikatan ion."
    },
    {
      id: "cq25-t4-b5-03",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Selangor-03",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Antara ikatan kimia yang berikut, manakah terbentuk melalui pemindahan elektron?",
      options: [
        "Ikatan ion",
        "Ikatan datif",
        "Ikatan logam",
        "Ikatan kovalen"
      ],
      correctIndex: 0,
      explanation: "Ikatan ion terbentuk melalui pemindahan elektron daripada atom logam kepada atom bukan logam."
    },
    {
      id: "cq25-t4-b5-04",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Melaka-20",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 7 menunjukkan kedudukan atom X dan Y dalam Jadual Berkala Unsur.",
      svg: `<svg viewBox="0 0 380 96" class="cq-svg" role="img" aria-label="Kedudukan X di Kumpulan 1 Kala 2 dan Y di Kumpulan 16 Kala 2">
        <rect width="380" height="96" rx="8" fill="#ffffff"/>
        <g fill="#f8fafc" stroke="#0f172a" stroke-width="1">
          <rect x="10" y="10" width="20" height="19"/><rect x="350" y="10" width="20" height="19"/>
          <rect x="10" y="29" width="20" height="19" fill="#e0f2fe"/><rect x="30" y="29" width="20" height="19"/>
          <rect x="250" y="29" width="20" height="19"/><rect x="270" y="29" width="20" height="19"/><rect x="290" y="29" width="20" height="19"/>
          <rect x="310" y="29" width="20" height="19" fill="#fef3c7"/><rect x="330" y="29" width="20" height="19"/><rect x="350" y="29" width="20" height="19"/>
          <rect x="10" y="48" width="20" height="19"/><rect x="30" y="48" width="20" height="19"/>
          <rect x="250" y="48" width="20" height="19"/><rect x="270" y="48" width="20" height="19"/><rect x="290" y="48" width="20" height="19"/>
          <rect x="310" y="48" width="20" height="19"/><rect x="330" y="48" width="20" height="19"/><rect x="350" y="48" width="20" height="19"/>
          <rect x="10" y="67" width="360" height="19"/>
          <path d="M30 67V86 M50 67V86 M70 67V86 M90 67V86 M110 67V86 M130 67V86 M150 67V86 M170 67V86 M190 67V86 M210 67V86 M230 67V86 M250 67V86 M270 67V86 M290 67V86 M310 67V86 M330 67V86 M350 67V86"/>
        </g>
        <g fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">
          <text x="20" y="43">X</text><text x="320" y="43">Y</text>
        </g>
      </svg>`,
      questionAfter: "Antara rajah berikut yang manakah mewakili sebatian yang terbentuk apabila X bertindak balas dengan Y?",
      options: [
        "Sebatian ion XY ([X]⁺ [Y]²⁻)",
        "Sebatian kovalen berkongsi elektron (Y–X–Y–X)",
        "Sebatian ion X₂Y ([X]⁺ [Y]²⁻ [X]⁺)",
        "Sebatian kovalen X₂Y (X–Y–X)"
      ],
      optionSvgs: [
        `<svg viewBox="0 0 210 105" class="cq-svg" role="img" aria-label="Satu ion X+ dan satu ion Y2-">
          <rect width="210" height="105" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.4">
            <circle cx="48" cy="54" r="10"/><circle cx="48" cy="54" r="24"/>
            <path d="M24 18 H18 V90 H24 M72 18 H78 V90 H72"/>
            <circle cx="140" cy="54" r="10"/><circle cx="140" cy="54" r="22"/><circle cx="140" cy="54" r="36"/>
            <path d="M104 14 H96 V94 H104 M176 14 H184 V94 H176"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="48" y="58">X</text><text x="84" y="25">+</text><text x="48" y="34">×</text><text x="48" y="82">×</text>
            <text x="140" y="58">Y</text><text x="195" y="25">2−</text><text x="104" y="52">×</text><text x="104" y="62">×</text>
          </g>
          <g fill="#0f172a">
            <circle cx="140" cy="32" r="2.6"/><circle cx="140" cy="76" r="2.6"/>
            <circle cx="136" cy="18" r="2.6"/><circle cx="144" cy="18" r="2.6"/><circle cx="136" cy="90" r="2.6"/><circle cx="144" cy="90" r="2.6"/>
            <circle cx="176" cy="50" r="2.6"/><circle cx="176" cy="58" r="2.6"/>
          </g>
        </svg>`,
        `<svg viewBox="0 0 210 105" class="cq-svg" role="img" aria-label="Perkongsian kovalen Y-X-Y-X">
          <rect width="210" height="105" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <circle cx="44" cy="54" r="18"/><circle cx="44" cy="54" r="30"/>
            <circle cx="88" cy="54" r="19"/>
            <circle cx="132" cy="54" r="18"/><circle cx="132" cy="54" r="30"/>
            <circle cx="176" cy="54" r="19"/>
          </g>
          <g fill="#0f172a" font-size="10" font-weight="700" text-anchor="middle">
            <text x="44" y="58">Y</text><text x="88" y="58">X</text><text x="132" y="58">Y</text><text x="176" y="58">X</text>
            <text x="69" y="57">×</text><text x="105" y="57">×</text><text x="157" y="57">×</text>
          </g>
          <g fill="#0f172a">
            <circle cx="44" cy="36" r="2.2"/><circle cx="44" cy="72" r="2.2"/><circle cx="40" cy="24" r="2.2"/><circle cx="48" cy="24" r="2.2"/>
            <circle cx="40" cy="84" r="2.2"/><circle cx="48" cy="84" r="2.2"/><circle cx="14" cy="50" r="2.2"/><circle cx="14" cy="58" r="2.2"/>
            <circle cx="76" cy="54" r="2.2"/><circle cx="99" cy="54" r="2.2"/>
            <circle cx="132" cy="36" r="2.2"/><circle cx="132" cy="72" r="2.2"/><circle cx="128" cy="24" r="2.2"/><circle cx="136" cy="24" r="2.2"/>
            <circle cx="128" cy="84" r="2.2"/><circle cx="136" cy="84" r="2.2"/><circle cx="164" cy="54" r="2.2"/>
          </g>
        </svg>`,
        `<svg viewBox="0 0 250 105" class="cq-svg" role="img" aria-label="Dua ion X+ dan satu ion Y2-">
          <rect width="250" height="105" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.4">
            <circle cx="36" cy="54" r="9"/><circle cx="36" cy="54" r="20"/>
            <path d="M16 20 H11 V88 H16 M56 20 H61 V88 H56"/>
            <circle cx="120" cy="54" r="9"/><circle cx="120" cy="54" r="20"/><circle cx="120" cy="54" r="34"/>
            <path d="M86 15 H79 V93 H86 M154 15 H161 V93 H154"/>
            <circle cx="206" cy="54" r="9"/><circle cx="206" cy="54" r="20"/>
            <path d="M186 20 H181 V88 H186 M226 20 H231 V88 H226"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="36" y="58">X</text><text x="68" y="25">+</text><text x="36" y="38">×</text><text x="36" y="78">×</text>
            <text x="120" y="58">Y</text><text x="171" y="25">2−</text><text x="86" y="52">×</text><text x="86" y="62">×</text>
            <text x="206" y="58">X</text><text x="238" y="25">+</text><text x="206" y="38">×</text><text x="206" y="78">×</text>
          </g>
          <g fill="#0f172a">
            <circle cx="120" cy="34" r="2.4"/><circle cx="120" cy="74" r="2.4"/>
            <circle cx="116" cy="20" r="2.4"/><circle cx="124" cy="20" r="2.4"/><circle cx="116" cy="88" r="2.4"/><circle cx="124" cy="88" r="2.4"/>
            <circle cx="154" cy="50" r="2.4"/><circle cx="154" cy="58" r="2.4"/>
          </g>
        </svg>`,
        `<svg viewBox="0 0 210 105" class="cq-svg" role="img" aria-label="Perkongsian kovalen X-Y-X">
          <rect width="210" height="105" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.4">
            <circle cx="52" cy="54" r="9"/><circle cx="52" cy="54" r="22"/>
            <circle cx="105" cy="54" r="9"/><circle cx="105" cy="54" r="22"/><circle cx="105" cy="54" r="36"/>
            <circle cx="158" cy="54" r="9"/><circle cx="158" cy="54" r="22"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="52" y="58">X</text><text x="105" y="58">Y</text><text x="158" y="58">X</text>
            <text x="73" y="58">×</text><text x="137" y="58">×</text>
          </g>
          <g fill="#0f172a">
            <circle cx="67" cy="54" r="2.6"/><circle cx="143" cy="54" r="2.6"/>
            <circle cx="105" cy="32" r="2.5"/><circle cx="105" cy="76" r="2.5"/>
            <circle cx="101" cy="18" r="2.5"/><circle cx="109" cy="18" r="2.5"/><circle cx="101" cy="90" r="2.5"/><circle cx="109" cy="90" r="2.5"/>
          </g>
        </svg>`
      ],
      correctIndex: 2,
      explanation: "X berada di Kumpulan 1 Kala 2 (susunan elektron 2.1, menderma 1 elektron membentuk X⁺) dan Y di Kumpulan 16 Kala 2 (susunan elektron 2.6, menerima 2 elektron membentuk Y²⁻). Dua atom X menderma elektron kepada satu atom Y membentuk sebatian ion X₂Y ([X]⁺ [Y]²⁻ [X]⁺)."
    },
    {
      id: "cq25-t4-b5-05",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Kedah-37",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 13 menunjukkan perwakilan piawai bagi atom Y dan Z.",
      svg: `<svg viewBox="0 0 280 68" class="cq-svg" role="img" aria-label="Perwakilan piawai atom Y (24, 12) dan atom Z (35.5, 17)">
        <rect width="280" height="68" rx="8" fill="#ffffff"/>
        <g fill="#f8fafc" stroke="#0f172a" stroke-width="1.4">
          <rect x="30" y="12" width="90" height="44" rx="4"/><rect x="160" y="12" width="90" height="44" rx="4"/>
        </g>
        <g fill="#0f172a" font-weight="700">
          <text x="48" y="30" font-size="13" text-anchor="middle">24</text><text x="48" y="49" font-size="13" text-anchor="middle">12</text>
          <text x="82" y="43" font-size="24" text-anchor="middle">Y</text>
          <text x="182" y="30" font-size="13" text-anchor="middle">35.5</text><text x="182" y="49" font-size="13" text-anchor="middle">17</text>
          <text x="220" y="43" font-size="24" text-anchor="middle">Z</text>
        </g>
      </svg>`,
      questionAfter: "Antara yang berikut, manakah betul bagi sebatian yang terbentuk?",
      options: [
        "Sebatian ion | Y₂Z | 83.5 g mol⁻¹",
        "Sebatian kovalen | Y₂Z | 83.5 g mol⁻¹",
        "Sebatian kovalen | YZ₂ | 95 g mol⁻¹",
        "Sebatian ion | YZ₂ | 95 g mol⁻¹"
      ],
      optionTableHeaders: ["Jenis sebatian", "Formula molekul", "Jisim molar / g mol⁻¹"],
      optionTableRows: [
        ["Sebatian ion", "Y₂Z", "83.5"],
        ["Sebatian kovalen", "Y₂Z", "83.5"],
        ["Sebatian kovalen", "YZ₂", "95"],
        ["Sebatian ion", "YZ₂", "95"]
      ],
      correctIndex: 3,
      explanation: "Y (2.8.2, logam) membentuk Y²⁺ dan Z (2.8.7, bukan logam) membentuk Z⁻. Sebatian ion YZ₂ terbentuk dengan jisim molar = 24 + 2(35.5) = 95 g mol⁻¹."
    },
    {
      id: "cq25-t4-b5-06",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-01-08",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 4 menunjukkan perwakilan piawai bagi atom unsur T.",
      svg: `<svg viewBox="0 0 180 68" class="cq-svg" role="img" aria-label="Perwakilan piawai atom unsur T dengan nombor nukleon 23 dan nombor proton 11">
        <rect width="180" height="68" rx="8" fill="#ffffff"/>
        <rect x="48" y="12" width="84" height="44" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>
        <g fill="#0f172a" font-weight="700" text-anchor="middle">
          <text x="66" y="30" font-size="13">23</text><text x="66" y="49" font-size="13">11</text>
          <text x="102" y="43" font-size="24">T</text>
        </g>
      </svg>`,
      questionAfter: "Antara yang berikut, atom unsur Q manakah yang akan membentuk sebatian ion dengan unsur T dengan formula kimia yang betul?",
      options: [
        "¹²₆Q | T₂Q₃",
        "¹²₆Q | QT₄",
        "¹⁶₈Q | QT₂",
        "¹⁶₈Q | T₂Q"
      ],
      optionTableHeaders: ["Unsur Q", "Formula kimia"],
      optionTableRows: [
        ["¹²₆Q", "T₂Q₃"],
        ["¹²₆Q", "QT₄"],
        ["¹⁶₈Q", "QT₂"],
        ["¹⁶₈Q", "T₂Q"]
      ],
      correctIndex: 3,
      explanation: "Atom T (nombor proton 11, susunan 2.8.1) membentuk ion T⁺. Atom Q (nombor proton 8, susunan 2.6) menerima 2 elektron membentuk ion Q²⁻, menghasilkan sebatian ion T₂Q."
    },
    {
      id: "cq25-t4-b5-07",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-KL-16",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 4 menunjukkan susunan elektron bagi sebatian yang terbentuk apabila unsur T dan unsur Q bertindak balas.",
      svg: `<svg viewBox="0 0 360 132" class="cq-svg" role="img" aria-label="Susunan elektron sebatian ion T+ Q2- T+">
        <rect width="360" height="132" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.5">
          <circle cx="56" cy="58" r="24"/>
          <path d="M28 16 H20 V100 H28 M84 16 H92 V100 H84"/>
          <circle cx="176" cy="58" r="18"/><circle cx="176" cy="58" r="34"/>
          <path d="M138 14 H128 V102 H138 M214 14 H224 V102 H214"/>
          <circle cx="296" cy="58" r="24"/>
          <path d="M268 16 H260 V100 H268 M324 16 H332 V100 H324"/>
        </g>
        <g fill="#0f172a">
          <circle cx="56" cy="58" r="6"/><circle cx="32" cy="58" r="3.2"/><circle cx="80" cy="58" r="3.2"/>
          <circle cx="176" cy="58" r="6"/><circle cx="176" cy="40" r="3"/><circle cx="176" cy="76" r="3"/>
          <circle cx="142" cy="54" r="3.2"/><circle cx="210" cy="54" r="3.2"/>
          <circle cx="296" cy="58" r="6"/><circle cx="272" cy="58" r="3.2"/><circle cx="320" cy="58" r="3.2"/>
        </g>
        <g fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">
          <text x="100" y="24">+</text><text x="235" y="24">2−</text><text x="340" y="24">+</text>
          <text x="171" y="28">×</text><text x="181" y="28">×</text><text x="171" y="96">×</text><text x="181" y="96">×</text>
          <text x="142" y="66">×</text><text x="210" y="66">×</text>
          <text x="56" y="122">T⁺</text><text x="176" y="122">Q²⁻</text><text x="296" y="122">T⁺</text>
        </g>
      </svg>`,
      questionAfter: "Apakah kumpulan bagi unsur Q dalam Jadual Berkala Unsur?",
      options: [
        "2",
        "8",
        "16",
        "18"
      ],
      correctIndex: 2,
      explanation: "Ion Q²⁻ mempunyai susunan elektron 2.8 selepas menerima 2 elektron daripada dua atom T. Maka atom neutral Q mempunyai susunan elektron 2.6 (6 elektron valens), terletak dalam Kumpulan 16."
    },
    {
      id: "cq25-t4-b5-08",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Melaka-38",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 15 menunjukkan susunan elektron bagi atom P dan Q.",
      svg: `<svg viewBox="0 0 340 140" class="cq-svg" role="img" aria-label="Susunan elektron atom P (2.8.1) dan atom Q (2.6)">
        <rect width="340" height="140" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.5">
          <circle cx="92" cy="70" r="14"/><circle cx="92" cy="70" r="27"/><circle cx="92" cy="70" r="41"/><circle cx="92" cy="70" r="55"/>
          <circle cx="248" cy="70" r="14"/><circle cx="248" cy="70" r="27"/><circle cx="248" cy="70" r="43"/>
        </g>
        <g fill="#0f172a" font-size="16" font-weight="700" text-anchor="middle">
          <text x="92" y="76">P</text><text x="248" y="76">Q</text>
        </g>
        <g fill="#0f172a">
          <circle cx="92" cy="43" r="3"/><circle cx="92" cy="97" r="3"/>
          <circle cx="62" cy="42" r="3"/><circle cx="69" cy="36" r="3"/><circle cx="115" cy="36" r="3"/><circle cx="122" cy="42" r="3"/>
          <circle cx="62" cy="98" r="3"/><circle cx="69" cy="104" r="3"/><circle cx="115" cy="104" r="3"/><circle cx="122" cy="98" r="3"/>
          <circle cx="131" cy="109" r="3.4"/>
          <circle cx="248" cy="43" r="3"/><circle cx="248" cy="97" r="3"/>
          <circle cx="218" cy="40" r="3.2"/><circle cx="225" cy="34" r="3.2"/>
          <circle cx="271" cy="34" r="3.2"/><circle cx="278" cy="40" r="3.2"/>
          <circle cx="212" cy="92" r="3.2"/><circle cx="220" cy="100" r="3.2"/>
        </g>
      </svg>`,
      questionAfter: "Antara berikut yang manakah benar apabila P bertindak balas dengan Q?",
      options: [
        "Atom P dan Q berkongsi elektron",
        "Sebatian yang terbentuk mempunyai takat didih yang rendah",
        "Sebatian terbentuk mempunyai formula P₂Q",
        "Sebatian terbentuk boleh mengkonduksikan arus elektrik dalam keadaan leburan sahaja"
      ],
      correctIndex: 2,
      explanation: "Atom P (2.8.1) menderma 1 elektron membentuk ion P⁺ manakala atom Q (2.6) menerima 2 elektron membentuk ion Q²⁻, menghasilkan sebatian ion P₂Q. Sebatian ion mengkonduksikan elektrik dalam keadaan leburan dan larutan akueus."
    },
    {
      id: "cq25-t4-b5-09",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-MRSM-19",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 7 menunjukkan susunan elektron bagi atom X dan Y.",
      svg: `<svg viewBox="0 0 320 130" class="cq-svg" role="img" aria-label="Susunan elektron atom X (2.1) dan atom Y (2.7)">
        <rect width="320" height="130" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.5">
          <circle cx="88" cy="65" r="13"/><circle cx="88" cy="65" r="28"/><circle cx="88" cy="65" r="46"/>
          <circle cx="232" cy="65" r="13"/><circle cx="232" cy="65" r="28"/><circle cx="232" cy="65" r="46"/>
        </g>
        <g fill="#0f172a" font-size="15" font-weight="700" text-anchor="middle">
          <text x="88" y="70">X</text><text x="232" y="70">Y</text>
        </g>
        <g fill="#0f172a">
          <circle cx="88" cy="37" r="3.4"/><circle cx="88" cy="93" r="3.4"/><circle cx="134" cy="65" r="3.6"/>
          <circle cx="232" cy="37" r="3.4"/><circle cx="232" cy="93" r="3.4"/>
          <circle cx="227" cy="19" r="3.4"/><circle cx="237" cy="19" r="3.4"/>
          <circle cx="227" cy="111" r="3.4"/><circle cx="237" cy="111" r="3.4"/>
          <circle cx="186" cy="60" r="3.4"/><circle cx="186" cy="70" r="3.4"/><circle cx="278" cy="65" r="3.4"/>
        </g>
      </svg>`,
      questionAfter: "Atom X dan Y bergabung untuk membentuk satu sebatian.\nApakah jenis ikatan dan formula kimia sebatian itu?",
      options: [
        "Ion | XY",
        "Ion | XY₂",
        "Kovalen | XY₂",
        "Kovalen | XY"
      ],
      optionTableHeaders: ["Jenis ikatan", "Formula Kimia"],
      optionTableRows: [
        ["Ion", "XY"],
        ["Ion", "XY₂"],
        ["Kovalen", "XY₂"],
        ["Kovalen", "XY"]
      ],
      correctIndex: 0,
      explanation: "Atom X (2.1, logam) menderma 1 elektron membentuk X⁺ dan atom Y (2.7, bukan logam) menerima 1 elektron membentuk Y⁻. Maka terbentuk ikatan ion dengan formula kimia XY."
    },
    {
      id: "cq25-t4-b5-10",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Selangor-35",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 14 menunjukkan susunan elektron dalam sebatian JL.",
      svg: `<svg viewBox="0 0 340 144" class="cq-svg" role="img" aria-label="Susunan elektron sebatian ion J+ (2) dan L- (2.8.8)">
        <rect width="340" height="144" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.5">
          <circle cx="72" cy="74" r="12"/><circle cx="72" cy="74" r="28"/>
          <path d="M40 16 H32 V132 H40 M104 16 H112 V132 H104"/>
          <circle cx="222" cy="74" r="12"/><circle cx="222" cy="74" r="24"/><circle cx="222" cy="74" r="39"/><circle cx="222" cy="74" r="54"/>
          <path d="M162 16 H154 V132 H162 M282 16 H290 V132 H282"/>
        </g>
        <g fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">
          <text x="72" y="79">J</text><text x="121" y="24" font-size="15">+</text>
          <text x="72" y="50">×</text><text x="72" y="106">×</text>
          <text x="222" y="79">L</text><text x="299" y="24" font-size="16">−</text>
          <text x="222" y="54">×</text><text x="222" y="102">×</text>
          <text x="217" y="39">×</text><text x="227" y="39">×</text><text x="217" y="117">×</text><text x="227" y="117">×</text>
          <text x="183" y="73">×</text><text x="183" y="83">×</text><text x="261" y="73">×</text><text x="261" y="83">×</text>
          <text x="217" y="24">×</text><text x="227" y="24">×</text><text x="217" y="132">×</text><text x="227" y="132">×</text>
          <text x="168" y="73">×</text><text x="168" y="83">×</text><text x="276" y="73">×</text><text x="276" y="83">×</text>
        </g>
      </svg>`,
      questionAfter: "Unsur-unsur manakah yang diwakili oleh J dan L?",
      options: [
        "Litium | Sulfur",
        "Litium | Klorin",
        "Berilium | Oksigen",
        "Magnesium | Oksigen"
      ],
      optionTableHeaders: ["J", "L"],
      optionTableRows: [
        ["Litium", "Sulfur"],
        ["Litium", "Klorin"],
        ["Berilium", "Oksigen"],
        ["Magnesium", "Oksigen"]
      ],
      correctIndex: 1,
      explanation: "Ion J⁺ mempunyai susunan elektron 2, maka atom J ialah 2.1 (Litium, nombor proton 3). Ion L⁻ mempunyai susunan elektron 2.8.8, maka atom L ialah 2.8.7 (Klorin, nombor proton 17)."
    },
    {
      id: "cq25-t4-b5-11",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-NegeriSembilan-27",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Antara pasangan ion berikut, yang manakah mempunyai bilangan elektron yang sama?\n[Nombor proton: O = 8, Na = 11, Mg = 12, Al = 13, Cl = 17, Ca = 20]",
      options: [
        "Na⁺ dan Al³⁺",
        "Cl⁻ dan O²⁻",
        "Na⁺ dan Ca²⁺",
        "Mg²⁺ dan Cl⁻"
      ],
      correctIndex: 0,
      explanation: "Ion Na⁺ mempunyai 11 − 1 = 10 elektron dan ion Al³⁺ mempunyai 13 − 3 = 10 elektron (kedua-duanya mempunyai susunan elektron 2.8)."
    },
    {
      id: "cq25-t4-b5-12",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Kedah-10",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Antara yang berikut, yang manakah sebatian ion?",
      options: [
        "MgCl₂",
        "CO₂",
        "NH₃",
        "CH₄"
      ],
      correctIndex: 0,
      explanation: "MgCl₂ terbentuk daripada gabungan unsur logam (magnesium) dan unsur bukan logam (klorin) melalui pemindahan elektron, manakala CO₂, NH₃ dan CH₄ ialah sebatian kovalen."
    },
    {
      id: "cq25-t4-b5-13",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Pahang-04",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Antara bahan berikut, yang manakah merupakan sebatian ion?",
      options: [
        "Metanol",
        "Karbon dioksida",
        "Natrium oksida",
        "Tetraklorometana"
      ],
      correctIndex: 2,
      explanation: "Natrium oksida (Na₂O) terbentuk antara logam natrium dan bukan logam oksigen melalui pemindahan elektron, menjadikannya sebatian ion."
    },
    {
      id: "cq25-t4-b5-14",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SBP-21",
      slot: "ChemQuest 2025 • 5.2 Ikatan Ion",
      question: "Rajah 21 menunjukkan perwakilan piawai bagi atom unsur natrium dan unsur oksigen.",
      svg: `<svg viewBox="0 0 280 68" class="cq-svg" role="img" aria-label="Perwakilan piawai atom natrium (23, 11) dan atom oksigen (16, 8)">
        <rect width="280" height="68" rx="8" fill="#ffffff"/>
        <g fill="#f8fafc" stroke="#0f172a" stroke-width="1.4">
          <rect x="28" y="12" width="92" height="44" rx="4"/><rect x="160" y="12" width="92" height="44" rx="4"/>
        </g>
        <g fill="#0f172a" font-weight="700" text-anchor="middle">
          <text x="48" y="30" font-size="13">23</text><text x="48" y="49" font-size="13">11</text>
          <text x="86" y="43" font-size="22">Na</text>
          <text x="180" y="30" font-size="13">16</text><text x="180" y="49" font-size="13">8</text>
          <text x="216" y="43" font-size="22">O</text>
        </g>
      </svg>`,
      questionAfter: "Antara yang berikut, pernyataan manakah yang menerangkan bagaimana ikatan terbentuk apabila kedua-dua unsur bertindak balas?",
      options: [
        "Satu atom Na menderma satu elektron kepada satu atom O",
        "Dua atom Na menderma dua elektron masing-masing kepada satu atom O",
        "Satu atom O menerima satu elektron masing-masing daripada dua atom Na",
        "Satu atom O berkongsi dua pasang elektron dengan satu atom Na"
      ],
      correctIndex: 2,
      explanation: "Atom O (susunan elektron 2.6) memerlukan 2 elektron untuk mencapai susunan oktet, maka satu atom O menerima 1 elektron masing-masing daripada dua atom Na (2.8.1) membentuk Na₂O."
    },
    {
      id: "cq25-t4-b5-15",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Pahang-31",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Unsur X bertindak balas dengan unsur Y untuk membentuk suatu sebatian kovalen yang mempunyai formula XY₂.\nSusunan elektron bagi atom Y ialah 2.8.7.\nAntara berikut, yang manakah susunan elektron yang mungkin bagi atom X?",
      options: [
        "2.8.1",
        "2.8.2",
        "2.8.4",
        "2.8.6"
      ],
      correctIndex: 3,
      explanation: "Atom Y (2.8.7) ialah bukan logam yang memerlukan 1 elektron. Untuk membentuk sebatian kovalen XY₂, atom X mestilah bukan logam yang menyumbang 2 elektron untuk dikongsi, iaitu mempunyai 6 elektron valens (2.8.6)."
    },
    {
      id: "cq25-t4-b5-16",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Kedah-03",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Bagaimanakah ikatan kovalen terbentuk?",
      options: [
        "Melalui pemindahan elektron antara atom logam dengan atom bukan logam",
        "Melalui perkongsian elektron antara atom-atom bukan logam",
        "Melalui pemindahan elektron antara atom-atom bukan logam",
        "Melalui perkongsian elektron antara atom logam dengan atom bukan logam"
      ],
      correctIndex: 1,
      explanation: "Ikatan kovalen terbentuk melalui perkongsian elektron antara atom-atom bukan logam bagi mencapai susunan elektron duplet atau oktet yang stabil."
    },
    {
      id: "cq25-t4-b5-17",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set01-19",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Rajah 3 menunjukkan susunan elektron bagi atom E.",
      svg: `<svg viewBox="0 0 180 130" class="cq-svg" role="img" aria-label="Susunan elektron atom E (2.5)">
        <rect width="180" height="130" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.5">
          <circle cx="90" cy="65" r="16"/><circle cx="90" cy="65" r="32"/><circle cx="90" cy="65" r="48"/>
        </g>
        <text x="90" y="71" font-size="16" font-weight="700" text-anchor="middle" fill="#0f172a">E</text>
        <g fill="#0f172a">
          <circle cx="90" cy="33" r="4"/><circle cx="90" cy="97" r="4"/>
          <circle cx="90" cy="17" r="4"/><circle cx="44" cy="51" r="4"/><circle cx="136" cy="51" r="4"/>
          <circle cx="62" cy="104" r="4"/><circle cx="118" cy="104" r="4"/>
        </g>
      </svg>`,
      questionAfter: "Berapa pasang elektron yang terlibat untuk membentuk molekul E?",
      options: [
        "2",
        "3",
        "4",
        "5"
      ],
      correctIndex: 1,
      explanation: "Atom E mempunyai susunan elektron 2.5 dan memerlukan 3 elektron lagi untuk mencapai oktet. Maka dua atom E berkongsi 3 pasang elektron (ikatan kovalen ganda tiga) membentuk molekul E₂."
    },
    {
      id: "cq25-t4-b5-18",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-NegeriSembilan-17",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Rajah 5 menunjukkan susunan elektron bagi atom X dan atom Y. X dan Y bukan simbol sebenar bagi unsur tersebut.",
      svg: `<svg viewBox="0 0 360 148" class="cq-svg" role="img" aria-label="Susunan elektron atom X (2.4) dan atom Y (2.8.7)">
        <rect width="360" height="148" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.3">
          <rect x="12" y="10" width="154" height="128" rx="4"/><rect x="166" y="10" width="182" height="128" rx="4"/>
          <circle cx="89" cy="68" r="24"/><circle cx="89" cy="68" r="42"/>
          <circle cx="257" cy="68" r="22"/><circle cx="257" cy="68" r="37"/><circle cx="257" cy="68" r="52"/>
        </g>
        <g fill="#0f172a">
          <circle cx="89" cy="68" r="7"/><circle cx="257" cy="68" r="7"/>
          <circle cx="89" cy="44" r="2.8"/><circle cx="89" cy="92" r="2.8"/>
          <circle cx="89" cy="26" r="2.8"/><circle cx="89" cy="110" r="2.8"/><circle cx="47" cy="68" r="2.8"/><circle cx="131" cy="68" r="2.8"/>
          <circle cx="257" cy="46" r="2.6"/><circle cx="257" cy="90" r="2.6"/>
          <circle cx="253" cy="31" r="2.6"/><circle cx="261" cy="31" r="2.6"/><circle cx="253" cy="105" r="2.6"/><circle cx="261" cy="105" r="2.6"/>
          <circle cx="220" cy="64" r="2.6"/><circle cx="220" cy="72" r="2.6"/><circle cx="294" cy="64" r="2.6"/><circle cx="294" cy="72" r="2.6"/>
          <circle cx="253" cy="16" r="2.6"/><circle cx="261" cy="16" r="2.6"/><circle cx="253" cy="120" r="2.6"/><circle cx="261" cy="120" r="2.6"/>
          <circle cx="205" cy="64" r="2.6"/><circle cx="205" cy="72" r="2.6"/><circle cx="309" cy="68" r="2.6"/>
        </g>
        <g fill="#0f172a" font-size="13" font-weight="700">
          <text x="22" y="130">X</text><text x="176" y="130">Y</text>
        </g>
      </svg>`,
      questionAfter: "Pasangan formula dan jenis sebatian yang manakah adalah betul?",
      options: [
        "XY₄ | Ion",
        "XY₄ | Kovalen",
        "X₄Y | Ion",
        "X₄Y | Kovalen"
      ],
      optionTableHeaders: ["Formula", "Jenis sebatian"],
      optionTableRows: [
        ["XY₄", "Ion"],
        ["XY₄", "Kovalen"],
        ["X₄Y", "Ion"],
        ["X₄Y", "Kovalen"]
      ],
      correctIndex: 1,
      explanation: "Atom X (2.4, bukan logam) memerlukan 4 elektron manakala atom Y (2.8.7, bukan logam) memerlukan 1 elektron. Satu atom X berkongsi elektron dengan 4 atom Y membentuk sebatian kovalen XY₄."
    },
    {
      id: "cq25-t4-b5-19",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-NegeriSembilan-05",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Antara bahan berikut, yang manakah merupakan sebatian kovalen?",
      options: [
        "Natrium oksida",
        "Karbon dioksida",
        "Argentum klorida",
        "Kalsium karbonat"
      ],
      correctIndex: 1,
      explanation: "Karbon dioksida (CO₂) terbentuk melalui perkongsian elektron antara atom bukan logam karbon dan oksigen, menjadikannya sebatian kovalen."
    },
    {
      id: "cq25-t4-b5-20",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Kelantan-03",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Rajah 1 menunjukkan struktur Lewis bagi sebatian X.",
      svg: `<svg viewBox="0 0 280 96" class="cq-svg" role="img" aria-label="Struktur Lewis Q=P=Q dengan dua ikatan ganda dua">
        <rect width="280" height="96" rx="8" fill="#ffffff"/>
        <g fill="#0f172a" font-weight="700" text-anchor="middle">
          <text x="68" y="64" font-size="34">Q</text><text x="140" y="64" font-size="34">P</text><text x="212" y="64" font-size="34">Q</text>
          <text x="61" y="30" font-size="16">×</text><text x="75" y="30" font-size="16">×</text>
          <text x="41" y="48" font-size="16">×</text><text x="41" y="65" font-size="16">×</text>
          <text x="97" y="48" font-size="16">×</text><text x="97" y="65" font-size="16">×</text>
          <text x="183" y="48" font-size="16">×</text><text x="183" y="65" font-size="16">×</text>
          <text x="205" y="30" font-size="16">×</text><text x="219" y="30" font-size="16">×</text>
          <text x="239" y="48" font-size="16">×</text><text x="239" y="65" font-size="16">×</text>
        </g>
        <g fill="#0f172a">
          <circle cx="111" cy="43" r="4"/><circle cx="111" cy="60" r="4"/>
          <circle cx="169" cy="43" r="4"/><circle cx="169" cy="60" r="4"/>
        </g>
      </svg>`,
      questionAfter: "Antara berikut yang manakah nombor proton yang betul bagi pasangan atom yang membina sebatian X?",
      options: [
        "Atom P: 4 | Atom Q: 6",
        "Atom P: 6 | Atom Q: 8",
        "Atom P: 12 | Atom Q: 16",
        "Atom P: 14 | Atom Q: 6"
      ],
      optionTableHeaders: ["Atom P", "Atom Q"],
      optionTableRows: [
        ["4", "6"],
        ["6", "8"],
        ["12", "16"],
        ["14", "6"]
      ],
      correctIndex: 1,
      explanation: "Daripada struktur Lewis, atom P mempunyai 4 elektron valens (•) iaitu susunan 2.4 (nombor proton 6) dan atom Q mempunyai 6 elektron valens (×) iaitu susunan 2.6 (nombor proton 8)."
    },
    {
      id: "cq25-t4-b5-21",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-MRSM-05",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Antara berikut, yang manakah menunjukkan struktur Lewis bagi molekul hidrogen klorida?\n[Nombor proton: H = 1, Cl = 17]",
      options: [
        "Struktur Lewis H–Cl dengan 1 pasangan berkongsi dan 3 pasangan bebas pada Cl",
        "Struktur H–Cl dengan 1 pasangan berkongsi tanpa pasangan elektron bebas",
        "Rajah susunan elektron lengkap semua petala bagi molekul HCl",
        "Struktur ion [H]⁺ [Cl]⁻ dengan pemindahan elektron"
      ],
      optionSvgs: [
        `<svg viewBox="0 0 180 86" class="cq-svg" role="img" aria-label="Struktur Lewis HCl dengan 3 pasangan elektron bebas pada Cl">
          <rect width="180" height="86" rx="6" fill="#ffffff"/>
          <g fill="#0f172a" font-weight="700" text-anchor="middle">
            <text x="58" y="54" font-size="28">H</text><text x="114" y="54" font-size="28">Cl</text>
            <text x="82" y="54" font-size="14">×</text>
            <text x="108" y="25" font-size="14">×</text><text x="120" y="25" font-size="14">×</text>
            <text x="108" y="75" font-size="14">×</text><text x="120" y="75" font-size="14">×</text>
            <text x="142" y="42" font-size="14">×</text><text x="142" y="56" font-size="14">×</text>
          </g>
          <circle cx="82" cy="36" r="3.4" fill="#0f172a"/>
        </svg>`,
        `<svg viewBox="0 0 180 86" class="cq-svg" role="img" aria-label="H dan Cl berkongsi sepasang elektron tanpa elektron bebas">
          <rect width="180" height="86" rx="6" fill="#ffffff"/>
          <g fill="#0f172a" font-weight="700" text-anchor="middle">
            <text x="58" y="54" font-size="28">H</text><text x="114" y="54" font-size="28">Cl</text>
            <text x="82" y="54" font-size="14">×</text>
          </g>
          <circle cx="82" cy="36" r="3.4" fill="#0f172a"/>
        </svg>`,
        `<svg viewBox="0 0 210 120" class="cq-svg" role="img" aria-label="Rajah petala penuh molekul HCl">
          <rect width="210" height="120" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <circle cx="52" cy="60" r="13"/><circle cx="52" cy="60" r="28"/>
            <circle cx="132" cy="60" r="14"/><circle cx="132" cy="60" r="27"/><circle cx="132" cy="60" r="40"/><circle cx="132" cy="60" r="53"/>
          </g>
          <g fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">
            <text x="52" y="65">H</text><text x="132" y="65">Cl</text>
            <text x="79" y="68" font-size="11">×</text>
            <text x="132" y="36" font-size="10">×</text><text x="132" y="90" font-size="10">×</text>
            <text x="128" y="23" font-size="10">×</text><text x="136" y="23" font-size="10">×</text>
            <text x="128" y="103" font-size="10">×</text><text x="136" y="103" font-size="10">×</text>
            <text x="93" y="59" font-size="10">×</text><text x="93" y="67" font-size="10">×</text>
            <text x="171" y="59" font-size="10">×</text><text x="171" y="67" font-size="10">×</text>
            <text x="128" y="11" font-size="10">×</text><text x="136" y="11" font-size="10">×</text>
            <text x="128" y="116" font-size="10">×</text><text x="136" y="116" font-size="10">×</text>
            <text x="184" y="59" font-size="10">×</text><text x="184" y="67" font-size="10">×</text>
          </g>
          <circle cx="79" cy="54" r="3" fill="#0f172a"/>
        </svg>`,
        `<svg viewBox="0 0 180 86" class="cq-svg" role="img" aria-label="Struktur ion H+ dan Cl-">
          <rect width="180" height="86" rx="6" fill="#ffffff"/>
          <path d="M26 20 H20 V68 H26 M58 20 H64 V68 H58 M88 18 H82 V70 H88 M148 18 H154 V70 H148" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <g fill="#0f172a" font-weight="700" text-anchor="middle">
            <text x="42" y="52" font-size="22">H</text><text x="70" y="26" font-size="13">+</text>
            <text x="118" y="52" font-size="22">Cl</text><text x="162" y="26" font-size="14">−</text>
            <text x="113" y="28" font-size="12">×</text><text x="123" y="28" font-size="12">×</text>
            <text x="113" y="69" font-size="12">×</text><text x="123" y="69" font-size="12">×</text>
            <text x="142" y="42" font-size="12">×</text><text x="142" y="54" font-size="12">×</text>
            <text x="94" y="54" font-size="12">×</text>
          </g>
          <circle cx="94" cy="39" r="3" fill="#0f172a"/>
        </svg>`
      ],
      correctIndex: 0,
      explanation: "Struktur Lewis hanya menunjukkan elektron valens sahaja. Atom H (1 elektron valens) berkongsi sepasang elektron dengan atom Cl (7 elektron valens), meninggalkan 3 pasangan elektron bebas pada Cl."
    },
    {
      id: "cq25-t4-b5-22",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-02-13",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Rajah 5 menunjukkan atom-atom bagi unsur X dan Y.",
      svg: `<svg viewBox="0 0 320 128" class="cq-svg" role="img" aria-label="Susunan elektron atom X (2.4) dan atom Y (2.6)">
        <rect width="320" height="128" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.3">
          <circle cx="88" cy="64" r="14"/><circle cx="88" cy="64" r="30"/><circle cx="88" cy="64" r="46"/>
          <circle cx="232" cy="64" r="14"/><circle cx="232" cy="64" r="30"/><circle cx="232" cy="64" r="46"/>
        </g>
        <g fill="#0f172a" font-size="14" font-weight="700" text-anchor="middle">
          <text x="88" y="69">X</text><text x="232" y="69">Y</text>
        </g>
        <g fill="#0f172a">
          <circle cx="88" cy="34" r="3.4"/><circle cx="88" cy="94" r="3.4"/>
          <circle cx="88" cy="18" r="3.4"/><circle cx="88" cy="110" r="3.4"/><circle cx="42" cy="64" r="3.4"/><circle cx="134" cy="64" r="3.4"/>
          <circle cx="232" cy="34" r="3.4"/><circle cx="232" cy="94" r="3.4"/>
          <circle cx="232" cy="18" r="3.4"/><circle cx="232" cy="110" r="3.4"/>
          <circle cx="192" cy="41" r="3.4"/><circle cx="192" cy="87" r="3.4"/><circle cx="272" cy="41" r="3.4"/><circle cx="272" cy="87" r="3.4"/>
        </g>
      </svg>`,
      questionAfter: "Apakah jenis ikatan yang akan terbentuk antara atom X dan atom Y?",
      options: [
        "Ikatan datif",
        "Ikatan ion",
        "Ikatan kovalen",
        "Ikatan logam"
      ],
      correctIndex: 2,
      explanation: "Atom X (2.4) dan atom Y (2.6) kedua-duanya ialah unsur bukan logam yang berkongsi elektron untuk membentuk ikatan kovalen."
    },
    {
      id: "cq25-t4-b5-23",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Perlis-24",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Rajah 8 menunjukkan satu ilustrasi perbualan antara atom P dan atom Q.",
      svg: `<svg viewBox="0 0 380 144" class="cq-svg" role="img" aria-label="Perbualan atom P di Kumpulan 14 dan atom Q di Kumpulan 17">
        <rect width="380" height="144" rx="8" fill="#ffffff"/>
        <circle cx="52" cy="48" r="22" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
        <text x="52" y="54" font-size="16" font-weight="700" text-anchor="middle" fill="#0f172a">P</text>
        <path d="M90 16 H274 V60 H108 L84 68 L96 54 V16 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
        <g fill="#0f172a" font-size="11.5" font-weight="600">
          <text x="102" y="35">Saya berada dalam Kumpulan 14</text>
          <text x="102" y="50">dalam Jadual Berkala Unsur</text>
        </g>
        <circle cx="328" cy="100" r="22" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
        <text x="328" y="106" font-size="16" font-weight="700" text-anchor="middle" fill="#0f172a">Q</text>
        <path d="M104 82 H290 V126 H276 L300 132 L286 118 V82 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
        <g fill="#0f172a" font-size="11.5" font-weight="600">
          <text x="116" y="101">Saya berada dalam Kumpulan 17</text>
          <text x="116" y="116">dalam Jadual Berkala Unsur</text>
        </g>
      </svg>`,
      questionAfter: "Apakah jenis ikatan kimia yang akan terbentuk antara atom P dan atom Q?",
      options: [
        "Ion",
        "Logam",
        "Datif",
        "Kovalen"
      ],
      correctIndex: 3,
      explanation: "Unsur Kumpulan 14 (4 elektron valens) dan unsur Kumpulan 17 (7 elektron valens) kedua-duanya bukan logam, maka mereka berkongsi elektron membentuk ikatan kovalen."
    },
    {
      id: "cq25-t4-b5-24",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu MPP2-06",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Antara berikut, bahan manakah yang dipadankan dengan betul dengan jenis ikatan kovalen masing-masing?\n[Nombor proton: H = 1, N = 7, O = 8, Cl = 17]",
      options: [
        "Hidrogen | Ganda dua",
        "Klorin | Tunggal",
        "Nitrogen | Ganda dua",
        "Oksigen | Ganda tiga"
      ],
      optionTableHeaders: ["Bahan", "Jenis ikatan kovalen"],
      optionTableRows: [
        ["Hidrogen", "Ganda dua"],
        ["Klorin", "Tunggal"],
        ["Nitrogen", "Ganda dua"],
        ["Oksigen", "Ganda tiga"]
      ],
      correctIndex: 1,
      explanation: "Atom klorin (2.8.7) berkongsi 1 pasang elektron membentuk ikatan kovalen tunggal (Cl–Cl). Hidrogen ialah tunggal (H–H), oksigen ialah ganda dua (O=O), dan nitrogen ialah ganda tiga (N≡N)."
    },
    {
      id: "cq25-t4-b5-25",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu MPP2-39",
      slot: "ChemQuest 2025 • 5.3 Ikatan Kovalen",
      question: "Rajah 39 menunjukkan susunan elektron bagi sebatian yang terbentuk antara atom W dengan atom Y.",
      svg: `<svg viewBox="0 0 340 130" class="cq-svg" role="img" aria-label="Susunan elektron kovalen Y=W=Y">
        <rect width="340" height="130" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.5">
          <circle cx="94" cy="65" r="12"/><circle cx="94" cy="65" r="26"/><circle cx="94" cy="65" r="46"/>
          <circle cx="170" cy="65" r="12"/><circle cx="170" cy="65" r="26"/><circle cx="170" cy="65" r="46"/>
          <circle cx="246" cy="65" r="12"/><circle cx="246" cy="65" r="26"/><circle cx="246" cy="65" r="46"/>
        </g>
        <g fill="#0f172a" font-size="14" font-weight="700" text-anchor="middle">
          <text x="94" y="70">Y</text><text x="170" y="70">W</text><text x="246" y="70">Y</text>
          <text x="94" y="43">×</text><text x="94" y="95">×</text><text x="89" y="23">×</text><text x="99" y="23">×</text>
          <text x="48" y="65">×</text><text x="48" y="74">×</text>
          <text x="132" y="54">×</text><text x="132" y="74">×</text>
          <text x="208" y="54">×</text><text x="208" y="74">×</text>
          <text x="246" y="43">×</text><text x="246" y="95">×</text><text x="241" y="23">×</text><text x="251" y="23">×</text>
          <text x="292" y="65">×</text><text x="292" y="74">×</text>
        </g>
        <g fill="#0f172a">
          <circle cx="170" cy="39" r="3"/><circle cx="170" cy="91" r="3"/>
          <circle cx="132" cy="61" r="3"/><circle cx="132" cy="80" r="3"/>
          <circle cx="208" cy="61" r="3"/><circle cx="208" cy="80" r="3"/>
        </g>
      </svg>`,
      questionAfter: "Atom Y juga membentuk satu sebatian dengan atom Z. Antara yang berikut, yang manakah susunan elektron bagi sebatian yang terbentuk?\n[Nombor proton Z = 11]",
      options: [
        "Sebatian ion Z₂Y: [Z (2.8)]⁺ [Y (2.8)]²⁻ [Z (2.8)]⁺",
        "Sebatian kovalen Z–Y–Z berkongsi elektron",
        "Sebatian ion ZY₂: [Y (2.8)]⁻ [Z (2.8)]²⁺ [Y (2.8)]⁻",
        "Sebatian kovalen Y=Z=Y berkongsi dua pasang elektron"
      ],
      optionSvgs: [
        `<svg viewBox="0 0 260 100" class="cq-svg" role="img" aria-label="Dua ion Z+ (2.8) dan satu ion Y2- (2.8)">
          <rect width="260" height="100" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <circle cx="42" cy="52" r="9"/><circle cx="42" cy="52" r="19"/><circle cx="42" cy="52" r="30"/>
            <path d="M12 16 H7 V88 H12 M72 16 H77 V88 H72"/>
            <circle cx="130" cy="52" r="9"/><circle cx="130" cy="52" r="19"/><circle cx="130" cy="52" r="30"/>
            <path d="M100 16 H94 V88 H100 M160 16 H166 V88 H160"/>
            <circle cx="218" cy="52" r="9"/><circle cx="218" cy="52" r="19"/><circle cx="218" cy="52" r="30"/>
            <path d="M188 16 H183 V88 H188 M248 16 H253 V88 H248"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="42" y="56">Z</text><text x="84" y="23">+</text>
            <text x="130" y="56">Y</text><text x="175" y="23">2−</text>
            <text x="218" y="56">Z</text><text x="256" y="23">+</text>
            <text x="130" y="37">×</text><text x="130" y="75">×</text>
            <text x="126" y="25">×</text><text x="134" y="25">×</text><text x="126" y="86">×</text><text x="134" y="86">×</text>
            <text x="100" y="56">×</text><text x="160" y="56">×</text>
          </g>
          <g fill="#0f172a">
            <circle cx="42" cy="33" r="2.2"/><circle cx="42" cy="71" r="2.2"/><circle cx="38" cy="22" r="2.2"/><circle cx="46" cy="22" r="2.2"/>
            <circle cx="38" cy="82" r="2.2"/><circle cx="46" cy="82" r="2.2"/><circle cx="12" cy="49" r="2.2"/><circle cx="12" cy="55" r="2.2"/>
            <circle cx="72" cy="49" r="2.2"/><circle cx="72" cy="55" r="2.2"/>
            <circle cx="100" cy="47" r="2.4"/><circle cx="160" cy="47" r="2.4"/>
            <circle cx="218" cy="33" r="2.2"/><circle cx="218" cy="71" r="2.2"/><circle cx="214" cy="22" r="2.2"/><circle cx="222" cy="22" r="2.2"/>
            <circle cx="214" cy="82" r="2.2"/><circle cx="222" cy="82" r="2.2"/><circle cx="188" cy="49" r="2.2"/><circle cx="188" cy="55" r="2.2"/>
            <circle cx="248" cy="49" r="2.2"/><circle cx="248" cy="55" r="2.2"/>
          </g>
        </svg>`,
        `<svg viewBox="0 0 240 100" class="cq-svg" role="img" aria-label="Perkongsian kovalen Z-Y-Z">
          <rect width="240" height="100" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <circle cx="56" cy="50" r="10"/><circle cx="56" cy="50" r="22"/><circle cx="56" cy="50" r="36"/>
            <circle cx="120" cy="50" r="10"/><circle cx="120" cy="50" r="20"/><circle cx="120" cy="50" r="34"/>
            <circle cx="184" cy="50" r="10"/><circle cx="184" cy="50" r="22"/><circle cx="184" cy="50" r="36"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="56" y="54">Z</text><text x="120" y="54">Y</text><text x="184" y="54">Z</text>
            <text x="89" y="50">×</text><text x="151" y="50">×</text>
            <text x="116" y="20">×</text><text x="124" y="20">×</text><text x="116" y="88">×</text><text x="124" y="88">×</text>
          </g>
          <g fill="#0f172a">
            <circle cx="89" cy="56" r="2.4"/><circle cx="151" cy="56" r="2.4"/>
            <circle cx="56" cy="28" r="2"/><circle cx="56" cy="72" r="2"/><circle cx="184" cy="28" r="2"/><circle cx="184" cy="72" r="2"/>
          </g>
        </svg>`,
        `<svg viewBox="0 0 260 100" class="cq-svg" role="img" aria-label="Dua ion Y- dan satu ion Z2+">
          <rect width="260" height="100" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <circle cx="42" cy="52" r="9"/><circle cx="42" cy="52" r="19"/><circle cx="42" cy="52" r="30"/>
            <path d="M12 16 H7 V88 H12 M72 16 H77 V88 H72"/>
            <circle cx="130" cy="52" r="9"/><circle cx="130" cy="52" r="19"/><circle cx="130" cy="52" r="30"/>
            <path d="M100 16 H94 V88 H100 M160 16 H166 V88 H160"/>
            <circle cx="218" cy="52" r="9"/><circle cx="218" cy="52" r="19"/><circle cx="218" cy="52" r="30"/>
            <path d="M188 16 H183 V88 H188 M248 16 H253 V88 H248"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="42" y="56">Y</text><text x="84" y="23">−</text>
            <text x="130" y="56">Z</text><text x="175" y="23">2+</text>
            <text x="218" y="56">Y</text><text x="256" y="23">−</text>
          </g>
          <g fill="#0f172a">
            <circle cx="130" cy="33" r="2.2"/><circle cx="130" cy="71" r="2.2"/><circle cx="126" cy="22" r="2.2"/><circle cx="134" cy="22" r="2.2"/>
            <circle cx="126" cy="82" r="2.2"/><circle cx="134" cy="82" r="2.2"/><circle cx="100" cy="49" r="2.2"/><circle cx="100" cy="55" r="2.2"/>
            <circle cx="160" cy="49" r="2.2"/><circle cx="160" cy="55" r="2.2"/>
          </g>
        </svg>`,
        `<svg viewBox="0 0 240 100" class="cq-svg" role="img" aria-label="Perkongsian kovalen Y=Z=Y">
          <rect width="240" height="100" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <circle cx="56" cy="50" r="10"/><circle cx="56" cy="50" r="21"/><circle cx="56" cy="50" r="35"/>
            <circle cx="120" cy="50" r="10"/><circle cx="120" cy="50" r="21"/><circle cx="120" cy="50" r="35"/>
            <circle cx="184" cy="50" r="10"/><circle cx="184" cy="50" r="21"/><circle cx="184" cy="50" r="35"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="56" y="54">Y</text><text x="120" y="54">Z</text><text x="184" y="54">Y</text>
            <text x="52" y="18">×</text><text x="60" y="18">×</text><text x="180" y="18">×</text><text x="188" y="18">×</text>
          </g>
          <g fill="#0f172a">
            <circle cx="88" cy="46" r="2.4"/><circle cx="88" cy="54" r="2.4"/><circle cx="152" cy="46" r="2.4"/><circle cx="152" cy="54" r="2.4"/>
            <circle cx="120" cy="29" r="2.2"/><circle cx="120" cy="71" r="2.2"/>
          </g>
        </svg>`
      ],
      correctIndex: 0,
      explanation: "Daripada Rajah 39, atom Y mempunyai susunan elektron 2.6 (oksigen). Atom Z (nombor proton 11, susunan 2.8.1) ialah logam natrium yang menderma 1 elektron membentuk Z⁺ (2.8). Maka dua ion Z⁺ dan satu ion Y²⁻ membentuk sebatian ion Z₂Y."
    },
    {
      id: "cq25-t4-b5-26",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-01-09",
      slot: "ChemQuest 2025 • 5.4 Ikatan Hidrogen",
      question: "Antara yang berikut, ilustrasi manakah yang menunjukkan pembentukan ikatan hidrogen antara molekul?",
      options: [
        "Ikatan hidrogen antara atom O dengan atom H dalam dua molekul air (H₂O)",
        "Ikatan antara dua molekul hidrogen klorida (HCl)",
        "Ikatan antara dua molekul metana (CH₄)",
        "Ikatan antara atom H dengan atom H dalam dua molekul metanol (CH₃OH)"
      ],
      optionSvgs: [
        `<svg viewBox="0 0 210 92" class="cq-svg" role="img" aria-label="Ikatan hidrogen antara O dan H bagi dua molekul air">
          <rect width="210" height="92" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.4">
            <line x1="48" y1="36" x2="34" y2="54"/><line x1="56" y1="36" x2="70" y2="54"/>
            <line x1="126" y1="30" x2="140" y2="48"/><line x1="158" y1="30" x2="146" y2="48"/>
            <line x1="62" y1="32" x2="112" y2="26" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
          </g>
          <g fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">
            <text x="52" y="36">O</text><text x="30" y="65">H</text><text x="74" y="65">H</text>
            <text x="122" y="30">H</text><text x="143" y="59">O</text><text x="164" y="30">H</text>
          </g>
          <text x="105" y="83" font-size="10.5" font-weight="600" text-anchor="middle" fill="#2563eb">Ikatan hidrogen</text>
        </svg>`,
        `<svg viewBox="0 0 210 92" class="cq-svg" role="img" aria-label="Dua molekul HCl dengan garis putus-putus">
          <rect width="210" height="92" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <rect x="28" y="14" width="68" height="22" rx="4"/><rect x="28" y="54" width="68" height="22" rx="4"/>
            <line x1="50" y1="25" x2="66" y2="25"/><line x1="50" y1="65" x2="66" y2="65"/>
            <line x1="62" y1="36" x2="62" y2="54" stroke-dasharray="3 3"/>
          </g>
          <g fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">
            <text x="42" y="29">H</text><text x="78" y="29">Cl</text>
            <text x="42" y="69">H</text><text x="78" y="69">Cl</text>
            <text x="150" y="48" font-size="10.5" font-weight="600">Ikatan hidrogen</text>
          </g>
        </svg>`,
        `<svg viewBox="0 0 210 92" class="cq-svg" role="img" aria-label="Dua molekul CH4 dengan garis putus-putus">
          <rect width="210" height="92" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <line x1="48" y1="54" x2="36" y2="42"/><line x1="48" y1="54" x2="62" y2="42"/><line x1="48" y1="54" x2="36" y2="66"/><line x1="48" y1="54" x2="62" y2="66"/>
            <line x1="120" y1="34" x2="108" y2="22"/><line x1="120" y1="34" x2="134" y2="22"/><line x1="120" y1="34" x2="108" y2="46"/><line x1="120" y1="34" x2="134" y2="46"/>
            <line x1="72" y1="42" x2="96" y2="38" stroke-dasharray="3 3"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="48" y="58">C</text><text x="30" y="40">H</text><text x="68" y="40">H</text><text x="30" y="75">H</text><text x="68" y="75">H</text>
            <text x="120" y="38">C</text><text x="102" y="21">H</text><text x="140" y="21">H</text><text x="102" y="54">H</text><text x="140" y="54">H</text>
            <text x="135" y="80" font-size="10.5" font-weight="600">Ikatan hidrogen</text>
          </g>
        </svg>`,
        `<svg viewBox="0 0 210 92" class="cq-svg" role="img" aria-label="Dua molekul metanol dengan garis putus-putus antara H dan H">
          <rect width="210" height="92" rx="6" fill="#ffffff"/>
          <g fill="none" stroke="#0f172a" stroke-width="1.3">
            <line x1="34" y1="44" x2="48" y2="54"/><line x1="58" y1="54" x2="72" y2="54"/>
            <line x1="138" y1="46" x2="154" y2="38"/><line x1="164" y1="38" x2="178" y2="32"/>
            <line x1="88" y1="54" x2="122" y2="54" stroke-dasharray="3 3"/>
          </g>
          <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
            <text x="26" y="46">CH₃</text><text x="54" y="58">O</text><text x="80" y="58">H</text>
            <text x="130" y="58">H</text><text x="144" y="42">C</text><text x="160" y="42">O</text><text x="186" y="35">H</text>
            <text x="105" y="82" font-size="10.5" font-weight="600">Ikatan hidrogen</text>
          </g>
        </svg>`
      ],
      correctIndex: 0,
      explanation: "Ikatan hidrogen hanya terbentuk antara atom hidrogen yang terikat secara kovalen kepada atom N, O atau F dengan atom N, O atau F pada molekul lain (seperti antara atom O dan atom H dalam molekul air, H₂O)."
    },
    {
      id: "cq25-t4-b5-27",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Selangor-20",
      slot: "ChemQuest 2025 • 5.4 Ikatan Hidrogen",
      question: "Rajah 7 menunjukkan struktur Lewis bagi molekul air.",
      svg: `<svg viewBox="0 0 240 88" class="cq-svg" role="img" aria-label="Struktur Lewis molekul air H2O dengan dua pasangan elektron bebas">
        <rect width="240" height="88" rx="8" fill="#ffffff"/>
        <g fill="#0f172a" font-weight="700" text-anchor="middle">
          <text x="54" y="54" font-size="28">H</text><text x="120" y="54" font-size="28">O</text><text x="186" y="54" font-size="28">H</text>
          <text x="95" y="52" font-size="18">×</text><text x="145" y="52" font-size="18">×</text>
          <text x="113" y="25" font-size="16">×</text><text x="127" y="25" font-size="16">×</text>
          <text x="113" y="76" font-size="16">×</text><text x="127" y="76" font-size="16">×</text>
        </g>
        <g fill="#0f172a">
          <circle cx="80" cy="46" r="4"/><circle cx="160" cy="46" r="4"/>
        </g>
      </svg>`,
      questionAfter: "Berapakah bilangan maksimum ikatan hidrogen yang boleh dibentuk oleh molekul air?",
      options: [
        "1",
        "2",
        "3",
        "4"
      ],
      correctIndex: 3,
      explanation: "Satu molekul air (H₂O) mempunyai 2 atom hidrogen dan 2 pasangan elektron bebas pada atom oksigen. Maka satu molekul air boleh membentuk maksimum 4 ikatan hidrogen dengan empat molekul air bersebelahan."
    },
    {
      id: "cq25-t4-b5-28",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Melaka-13",
      slot: "ChemQuest 2025 • 5.4 Ikatan Hidrogen",
      question: "Berikut adalah maklumat mengenai sifat fizik etanol.\n\nEtanol adalah sebatian kovalen yang larut dalam air.\n\nAntara pernyataan berikut, yang manakah benar menerangkan maklumat tersebut?",
      options: [
        "Ikatan hidrogen terbentuk antara atom hidrogen dengan atom oksigen pada molekul etanol yang lain.",
        "Ikatan hidrogen terbentuk apabila etanol larut dalam air dan membentuk ion hidroksonium.",
        "Ikatan hidrogen terbentuk apabila etanol mengion dalam air membentuk ion hidrogen.",
        "Ikatan hidrogen terbentuk apabila atom hidrogen daripada molekul etanol membentuk daya tarikan dengan atom oksigen daripada molekul air."
      ],
      correctIndex: 3,
      explanation: "Etanol (C₂H₅OH) larut dalam air kerana atom hidrogen pada kumpulan –OH etanol membentuk ikatan hidrogen dengan atom oksigen pada molekul air (dan sebaliknya)."
    },
    {
      id: "cq25-t4-b5-29",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-NegeriSembilan-30",
      slot: "ChemQuest 2025 • 5.4 Ikatan Hidrogen",
      question: "Takat didih bagi asid etanoik dan sulfur dioksida ialah 118 °C dan −10 °C masing-masing.\nPernyataan berikut yang manakah terbaik menjelaskan perbezaan tersebut?",
      options: [
        "Ikatan hidrogen wujud antara molekul asid etanoik tetapi tidak wujud antara molekul sulfur dioksida.",
        "Daya tarikan van der Waals antara molekul asid etanoik lebih kuat berbanding sulfur dioksida.",
        "Darjah pengionan asid etanoik dalam air lebih rendah berbanding sulfur dioksida",
        "Saiz molekul asid etanoik lebih besar berbanding molekul sulfur dioksida"
      ],
      correctIndex: 0,
      explanation: "Molekul asid etanoik (CH₃COOH) mempunyai kumpulan –OH yang membolehkan pembentukan ikatan hidrogen yang kuat antara molekul, manakala molekul sulfur dioksida (SO₂) hanya ditarik oleh daya van der Waals yang lemah."
    },
    {
      id: "cq25-t4-b5-30",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-KL-09",
      slot: "ChemQuest 2025 • 5.5 Ikatan Datif",
      question: "Rajah 3 menunjukkan pembentukan ikatan bagi membentuk ion hidroksonium.",
      svg: `<svg viewBox="0 0 380 116" class="cq-svg" role="img" aria-label="Pembentukan ion hidroksonium H3O+ daripada H2O dan H+">
        <rect width="380" height="116" rx="8" fill="#ffffff"/>
        <g fill="#0f172a" font-weight="700" text-anchor="middle">
          <text x="88" y="34" font-size="24">H</text>
          <text x="42" y="76" font-size="24">H</text><text x="88" y="76" font-size="24">O</text>
          <text x="134" y="74" font-size="20">+</text><text x="166" y="76" font-size="24">H⁺</text>
          <text x="82" y="49" font-size="13">×</text><text x="64" y="65" font-size="13">×</text>
          <text x="292" y="34" font-size="24">H</text>
          <text x="246" y="76" font-size="24">H</text><text x="292" y="76" font-size="24">O</text><text x="336" y="76" font-size="24">H</text>
          <text x="286" y="49" font-size="13">×</text><text x="268" y="65" font-size="13">×</text>
          <text x="366" y="24" font-size="16">+</text>
        </g>
        <g fill="#0f172a">
          <circle cx="94" cy="45" r="2.8"/><circle cx="64" cy="74" r="2.8"/>
          <circle cx="108" cy="63" r="2.8"/><circle cx="108" cy="73" r="2.8"/>
          <circle cx="83" cy="88" r="2.8"/><circle cx="93" cy="88" r="2.8"/>
          <circle cx="298" cy="45" r="2.8"/><circle cx="268" cy="74" r="2.8"/>
          <circle cx="314" cy="63" r="2.8"/><circle cx="314" cy="73" r="2.8"/>
          <circle cx="287" cy="88" r="2.8"/><circle cx="297" cy="88" r="2.8"/>
        </g>
        <g fill="none" stroke="#0f172a" stroke-width="1.6">
          <line x1="188" y1="68" x2="214" y2="68"/><polygon points="214,63 223,68 214,73" fill="#0f172a"/>
          <path d="M236 12 H228 V102 H236 M350 12 H358 V102 H350"/>
        </g>
      </svg>`,
      questionAfter: "Antara yang berikut, yang manakah jenis ikatan kimia yang terlibat dalam sebatian ini?",
      options: [
        "Ion",
        "Datif",
        "Hidrogen",
        "Logam"
      ],
      correctIndex: 1,
      explanation: "Atom oksigen dalam molekul air (H₂O) menyumbangkan satu pasangan elektron bebas untuk dikongsi bersama ion hidrogen (H⁺) bagi membentuk ikatan datif dalam ion hidroksonium (H₃O⁺)."
    },
    {
      id: "cq25-t4-b5-31",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-02-14",
      slot: "ChemQuest 2025 • 5.5 Ikatan Datif",
      question: "Antara pernyataan berikut, yang manakah betul tentang pembentukan ikatan datif?",
      options: [
        "Ammonia apabila larut dalam air tidak boleh membentuk ikatan datif.",
        "Sepasang elektron yang dikongsi berasal daripada satu atom sahaja.",
        "Dikenali juga sebagai ikatan logam.",
        "Merupakan sejenis ikatan ion."
      ],
      correctIndex: 1,
      explanation: "Ikatan datif (ikatan koordinat) ialah sejenis ikatan kovalen di mana pasangan elektron yang dikongsi berasal daripada satu atom sahaja."
    },
    {
      id: "cq25-t4-b5-32",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Perak-07",
      slot: "ChemQuest 2025 • 5.5 Ikatan Datif",
      question: "Antara berikut, pernyataan yang manakah menerangkan tentang ikatan datif?",
      options: [
        "Ikatan kovalen yang terbentuk apabila hanya satu atom berkongsi elektron",
        "Ikatan kovalen yang terbentuk apabila elektron dipindahkan daripada satu atom sahaja",
        "Ikatan kovalen yang terbentuk apabila pasangan elektron dikongsi oleh dua atom bukan logam",
        "Ikatan kovalen yang terbentuk apabila pasangan elektron dikongsi berasal daripada satu atom sahaja"
      ],
      correctIndex: 3,
      explanation: "Ikatan datif ditakrifkan sebagai ikatan kovalen yang terbentuk apabila pasangan elektron yang dikongsi berasal daripada satu atom sahaja."
    },
    {
      id: "cq25-t4-b5-33",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set02-03",
      slot: "ChemQuest 2025 • 5.6 Ikatan Logam",
      question: "Apakah yang dimaksudkan dengan ikatan logam?",
      options: [
        "Daya tarikan antara proton dengan neutron",
        "Daya tarikan antara atom logam yang neutral",
        "Daya tarikan elektrostatik antara ion logam yang bercas positif dengan lautan elektron",
        "Daya tarikan elektrostatik antara ion logam yang bercas positif dengan ion bukan logam yang bercas negatif"
      ],
      correctIndex: 2,
      explanation: "Ikatan logam ialah daya tarikan elektrostatik antara ion logam bercas positif dengan lautan elektron (elektron dinyahsetempatkan)."
    },
    {
      id: "cq25-t4-b5-34",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Kedah-20",
      slot: "ChemQuest 2025 • 5.6 Ikatan Logam",
      question: "Rajah 4 menunjukkan pembentukan suatu ikatan dalam suatu bahan.",
      svg: `<svg viewBox="0 0 400 120" class="cq-svg" role="img" aria-label="Pembentukan ikatan logam: atom logam melepaskan elektron valens membentuk ion logam positif dalam lautan elektron">
        <rect width="400" height="120" rx="8" fill="#ffffff"/>
        <rect x="206" y="18" width="96" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <g fill="#ffffff" stroke="#0f172a" stroke-width="1.3">
          <circle cx="96" cy="34" r="9"/><circle cx="122" cy="34" r="9"/><circle cx="148" cy="34" r="9"/>
          <circle cx="96" cy="60" r="9"/><circle cx="122" cy="60" r="9"/><circle cx="148" cy="60" r="9"/>
          <circle cx="96" cy="86" r="9"/><circle cx="122" cy="86" r="9"/><circle cx="148" cy="86" r="9"/>
          <circle cx="226" cy="36" r="9"/><circle cx="254" cy="36" r="9"/><circle cx="282" cy="36" r="9"/>
          <circle cx="226" cy="60" r="9"/><circle cx="254" cy="60" r="9"/><circle cx="282" cy="60" r="9"/>
          <circle cx="226" cy="84" r="9"/><circle cx="254" cy="84" r="9"/><circle cx="282" cy="84" r="9"/>
        </g>
        <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
          <text x="96" y="38">+</text><text x="122" y="38">+</text><text x="148" y="38">+</text>
          <text x="96" y="64">+</text><text x="122" y="64">+</text><text x="148" y="64">+</text>
          <text x="96" y="90">+</text><text x="122" y="90">+</text><text x="148" y="90">+</text>
          <text x="226" y="40">+</text><text x="254" y="40">+</text><text x="282" y="40">+</text>
          <text x="226" y="64">+</text><text x="254" y="64">+</text><text x="282" y="64">+</text>
          <text x="226" y="88">+</text><text x="254" y="88">+</text><text x="282" y="88">+</text>
        </g>
        <g fill="#2563eb">
          <circle cx="107" cy="28" r="2.4"/><circle cx="133" cy="28" r="2.4"/><circle cx="159" cy="28" r="2.4"/>
          <circle cx="107" cy="54" r="2.4"/><circle cx="133" cy="54" r="2.4"/><circle cx="159" cy="54" r="2.4"/>
          <circle cx="107" cy="80" r="2.4"/><circle cx="133" cy="80" r="2.4"/><circle cx="159" cy="80" r="2.4"/>
          <circle cx="214" cy="48" r="2.5"/><circle cx="240" cy="24" r="2.5"/><circle cx="268" cy="48" r="2.5"/>
          <circle cx="240" cy="72" r="2.5"/><circle cx="268" cy="96" r="2.5"/><circle cx="294" cy="70" r="2.5"/>
          <circle cx="216" cy="94" r="2.5"/><circle cx="266" cy="24" r="2.5"/><circle cx="242" cy="48" r="2.5"/>
        </g>
        <g stroke="#0f172a" stroke-width="1.5" fill="none">
          <line x1="172" y1="60" x2="192" y2="60"/><polygon points="192,55 200,60 192,65" fill="#0f172a"/>
          <line x1="78" y1="54" x2="104" y2="54" stroke-width="1"/>
          <line x1="286" y1="34" x2="310" y2="34" stroke-width="1"/>
          <line x1="296" y1="74" x2="310" y2="86" stroke-width="1"/>
        </g>
        <g fill="#0f172a" font-size="10.5" font-weight="600">
          <text x="10" y="52">Elektron</text><text x="10" y="65">valens</text>
          <text x="314" y="30">Ion logam</text><text x="314" y="43">bercas positif</text>
          <text x="314" y="88">Lautan</text><text x="314" y="101">elektron</text>
        </g>
      </svg>`,
      questionAfter: "Pernyataan manakah menerangkan pembentukan ikatan dalam Rajah 4?",
      options: [
        "Logam perlu berkongsi elektron antara satu sama lain",
        "Logam perlu mendermakan elektron valensnya",
        "Daya tarikan elektrostatik antara lautan elektron dan ion logam bercas positif",
        "Daya tarikan elektrostatik antara ion positif dan ion negatif dalam logam"
      ],
      correctIndex: 2,
      explanation: "Rajah menunjukkan pembentukan ikatan logam, iaitu daya tarikan elektrostatik antara lautan elektron yang dinyahsetempatkan dengan ion logam bercas positif."
    },
    {
      id: "cq25-t4-b5-35",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-KL-06",
      slot: "ChemQuest 2025 • 5.6 Ikatan Logam",
      question: "Antara pernyataan yang berikut, yang manakah benar tentang ikatan logam?",
      options: [
        "Pemindahan elektron antara logam dengan bukan logam",
        "Perkongsian elektron antara atom-atom bukan logam",
        "Daya tarikan antara atom hidrogen yang terikat dengan satu atom yang lebih elektronegatif dalam molekul lain",
        "Daya elektrostatik antara lautan elektron dengan ion logam bercas positif."
      ],
      correctIndex: 3,
      explanation: "Ikatan logam ialah daya elektrostatik antara lautan elektron dengan ion logam bercas positif. (A ialah ikatan ion, B ialah ikatan kovalen, dan C ialah ikatan hidrogen.)"
    },
    {
      id: "cq25-t4-b5-36",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Melaka-23",
      slot: "ChemQuest 2025 • 5.6 Ikatan Logam",
      question: "Antara pernyataan berikut, yang manakah menerangkan mengapa \"lautan elektron\" boleh mengalirkan arus elektrik?",
      options: [
        "Elektron-elektron hanya bergetar di tempat asal",
        "Elektron-elektron boleh bergerak bebas dan membawa cas",
        "Logam mempunyai susunan zarah yang padat dan berlapis",
        "Arus elektrik dihasilkan oleh pergerakan ion logam"
      ],
      correctIndex: 1,
      explanation: "Elektron dinyahsetempatkan dalam lautan elektron boleh bergerak bebas merentasi struktur logam dan membawa cas elektrik apabila dibekalkan beza keupayaan."
    },
    {
      id: "cq25-t4-b5-37",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SBP-03",
      slot: "ChemQuest 2025 • 5.6 Ikatan Logam",
      question: "\"Elektron yang bebas bergerak dan tidak dimiliki oleh mana-mana atom atau ion\".\nApakah istilah yang betul bagi penyataan ini?",
      options: [
        "Elektron valens",
        "Ikatan logam",
        "Lautan elektron",
        "Elektron dinyahsetempatkan"
      ],
      correctIndex: 3,
      explanation: "Elektron valens yang bebas bergerak dan tidak dimiliki oleh mana-mana atom atau ion logam tertentu dikenali sebagai elektron dinyahsetempatkan."
    },
    {
      id: "cq25-t4-b5-38",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set01-04",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Zink klorida adalah sebatian ion. Bahan manakah yang boleh melarutkan zink klorida?",
      options: [
        "Air",
        "Etanol",
        "Heksana",
        "Metilbenzena"
      ],
      correctIndex: 0,
      explanation: "Kebanyakan sebatian ion seperti zink klorida (ZnCl₂) larut dalam air tetapi tidak larut dalam pelarut organik seperti etanol, heksana dan metilbenzena."
    },
    {
      id: "cq25-t4-b5-39",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Perak-16",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Antara berikut, bahan yang manakah boleh larut dalam air?",
      options: [
        "Benzena, C₆H₆",
        "Heksana, C₆H₁₄",
        "Glukosa, C₆H₁₂O₆",
        "Naftalena, C₁₀H₈"
      ],
      correctIndex: 2,
      explanation: "Glukosa (C₆H₁₂O₆) mempunyai kumpulan hidroksil (–OH) yang dapat membentuk ikatan hidrogen dengan molekul air, menjadikannya larut dalam air."
    },
    {
      id: "cq25-t4-b5-40",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set02-19",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Jadual 3 menunjukkan nombor proton bagi enam jenis unsur P, Q, R, S, T dan U.",
      table: {
        caption: "Jadual 3",
        headers: ["Unsur", "P", "Q", "R", "S", "T", "U"],
        rows: [
          ["Nombor proton", "1", "6", "8", "11", "12", "17"]
        ]
      },
      questionAfter: "Antara pasangan unsur berikut, yang manakah menghasilkan bahan yang larut dalam air?",
      options: [
        "P dan Q",
        "P dan R",
        "R dan T",
        "S dan U"
      ],
      correctIndex: 3,
      explanation: "Unsur S (nombor proton 11, natrium) dan unsur U (nombor proton 17, klorin) bertindak balas membentuk sebatian ion natrium klorida (NaCl) yang larut dalam air."
    },
    {
      id: "cq25-t4-b5-41",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-JUJ-Set02-39",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Jadual 6 di bawah menunjukkan sifat-sifat bagi unsur X, Y dan Z.",
      table: {
        caption: "Jadual 6",
        headers: ["Unsur", "Sifat"],
        rows: [
          ["X", "Bertindak balas dengan air membentuk larutan bersifat alkali."],
          ["Y", "Unsur yang paling banyak dijumpai di bumi."],
          ["Z", "Wujud dalam bentuk dwiatom dan juga dikenali sebagai halogen."]
        ]
      },
      questionAfter: "Sebatian M terbentuk dari tindak balas antara atom X dan atom Z manakala sebatian N terbentuk dari tindak balas antara atom Y dan atom Z. Sebatian yang manakah mempunyai takat lebur yang lebih tinggi?",
      options: [
        "Sebatian N kerana mempunyai daya elektrostatik yang kuat.",
        "Sebatian M kerana mempunyai daya elektrostatik yang kuat.",
        "Sebatian N kerana mempunyai daya tarikan antara molekul yang kuat.",
        "Sebatian M kerana mempunyai daya tarikan antara molekul yang kuat."
      ],
      correctIndex: 1,
      explanation: "Unsur X ialah logam alkali (Kumpulan 1) dan Z ialah halogen (Kumpulan 17), maka sebatian M ialah sebatian ion dengan daya tarikan elektrostatik yang kuat antara ion-ion, menghasilkan takat lebur yang tinggi berbanding sebatian kovalen N."
    },
    {
      id: "cq25-t4-b5-42",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Kelantan-01",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Rajah 16 menunjukkan perbandingan kekonduksian elektrik bagi dua bahan dalam keadaan pepejal.",
      svg: `<svg viewBox="0 0 380 170" class="cq-svg" role="img" aria-label="Perbandingan kekonduksian elektrik Set I serbuk kuprum(II) klorida dan Set II kepingan kuprum">
        <rect width="380" height="170" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.3">
          <rect x="8" y="8" width="180" height="154" rx="4"/><rect x="192" y="8" width="180" height="154" rx="4"/>
          <line x1="8" y1="26" x2="188" y2="26"/><line x1="192" y1="26" x2="372" y2="26"/>
          <polyline points="80,82 80,44 92,44"/><polyline points="116,82 116,68 148,68 148,44 108,44"/>
          <line x1="92" y1="36" x2="92" y2="52"/><line x1="97" y1="40" x2="97" y2="48" stroke-width="2.2"/>
          <line x1="103" y1="36" x2="103" y2="52"/><line x1="108" y1="40" x2="108" y2="48" stroke-width="2.2"/>
          <circle cx="148" cy="56" r="8" fill="#ffffff"/><path d="M144 56 Q148 51 152 56"/>
          <path d="M58 94 V126 Q58 134 66 134 H130 Q138 134 138 126 V94"/>
          <rect x="76" y="82" width="8" height="38" fill="#e2e8f0"/><rect x="112" y="82" width="8" height="38" fill="#e2e8f0"/>
          <path d="M60 112 H136 V126 Q136 132 130 132 H66 Q60 132 60 126 Z" fill="#cbd5e1" stroke="none"/>
          <polyline points="262,102 262,84 220,84 220,44 274,44"/>
          <polyline points="306,102 306,84 342,84 342,44 290,44"/>
          <line x1="274" y1="36" x2="274" y2="52"/><line x1="279" y1="40" x2="279" y2="48" stroke-width="2.2"/>
          <line x1="285" y1="36" x2="285" y2="52"/><line x1="290" y1="40" x2="290" y2="48" stroke-width="2.2"/>
          <circle cx="342" cy="60" r="8" fill="#fef08a"/><path d="M338 60 Q342 55 346 60"/>
          <path d="M353 52 L359 48 M354 60 H361 M353 68 L359 72 M342 48 V43 M342 72 V77" stroke="#eab308" stroke-width="1.4"/>
          <rect x="252" y="102" width="64" height="14" fill="#fed7aa"/>
        </g>
        <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
          <text x="98" y="21">Set I</text><text x="282" y="21">Set II</text>
          <text x="98" y="152">Serbuk kuprum(II) klorida</text>
          <text x="282" y="138">Kepingan kuprum</text>
        </g>
      </svg>`,
      questionAfter: "Antara berikut, yang manakah penjelasan terbaik bagi pemerhatian yang ditunjukkan dalam Rajah 16?",
      options: [
        "Set I: Litar tidak lengkap | Set II: Litar dilengkapkan",
        "Set I: Kuprum(II) klorida adalah sebatian kovalen | Set II: Kepingan kuprum adalah logam",
        "Set I: Kuprum(II) klorida dalam bentuk molekul neutral | Set II: Terdapat ion kuprum(II) yang bergerak bebas",
        "Set I: Tiada ion-ion kuprum(II) klorida yang bebas bergerak dalam pepejal. | Set II: Terdapat elektron-elektron yang bebas bergerak dalam lautan elektron"
      ],
      optionTableHeaders: ["Set I", "Set II"],
      optionTableRows: [
        ["Litar tidak lengkap", "Litar dilengkapkan"],
        ["Kuprum(II) klorida adalah sebatian kovalen", "Kepingan kuprum adalah logam"],
        ["Kuprum(II) klorida dalam bentuk molekul neutral", "Terdapat ion kuprum(II) yang bergerak bebas"],
        ["Tiada ion-ion kuprum(II) klorida yang bebas bergerak dalam pepejal.", "Terdapat elektron-elektron yang bebas bergerak dalam lautan elektron"]
      ],
      correctIndex: 3,
      explanation: "Dalam keadaan pepejal, ion-ion dalam kuprum(II) klorida terikat pada kedudukan tetap dan tidak bebas bergerak (mentol tidak menyala), manakala logam kuprum mempunyai elektron dinyahsetempatkan yang bebas bergerak dalam lautan elektron (mentol menyala)."
    },
    {
      id: "cq25-t4-b5-43",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-01-10",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Sekumpulan murid menjalankan satu eksperimen untuk mengkaji kekonduksian elektrik bahan X. Jadual 2 menunjukkan keputusan eksperimen tersebut.",
      table: {
        caption: "Jadual 2",
        headers: ["Bahan", "Pemerhatian"],
        rows: [
          ["Pepejal X", "Mentol tidak menyala"],
          ["Pepejal X + Air", "Mentol menyala"]
        ]
      },
      questionAfter: "Apakah bahan X?",
      options: [
        "Naftalena",
        "Asetamida",
        "Magnesium klorida",
        "Silikon dioksida"
      ],
      correctIndex: 2,
      explanation: "Magnesium klorida (MgCl₂) ialah sebatian ion yang larut dalam air. Ia tidak mengkonduksi elektrik dalam keadaan pepejal tetapi mengkonduksi elektrik dalam larutan akueus kerana kehadiran ion-ion bebas bergerak."
    },
    {
      id: "cq25-t4-b5-44",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-MRSM-06",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Antara berikut, bahan manakah boleh mengkonduksikan elektrik pada suhu bilik?",
      options: [
        "Kuprum",
        "Glukosa",
        "Silikon dioksida",
        "Natrium klorida"
      ],
      correctIndex: 0,
      explanation: "Kuprum ialah logam yang mempunyai elektron dinyahsetempatkan yang bebas bergerak, maka ia boleh mengkonduksikan elektrik dalam keadaan pepejal pada suhu bilik. Natrium klorida wujud sebagai pepejal pada suhu bilik dan tidak mengkonduksikan elektrik."
    },
    {
      id: "cq25-t4-b5-45",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu MPP2-22",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Jadual 22 menunjukkan keputusan daripada satu eksperimen untuk mengkaji kekonduksian elektrik suatu bahan.",
      svg: `<svg viewBox="0 0 340 166" class="cq-svg" role="img" aria-label="Jadual 22 bacaan ammeter 0 A bagi keadaan pepejal dan leburan">
        <rect width="340" height="166" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.2">
          <rect x="12" y="10" width="316" height="146" rx="4"/>
          <line x1="12" y1="36" x2="328" y2="36"/><line x1="12" y1="96" x2="328" y2="96"/><line x1="146" y1="10" x2="146" y2="156"/>
          <path d="M180 68 Q236 42 292 68" stroke-width="1.6"/>
          <line x1="236" y1="88" x2="184" y2="67" stroke="#dc2626" stroke-width="2"/>
          <circle cx="236" cy="88" r="3" fill="#0f172a"/>
          <path d="M180 128 Q236 102 292 128" stroke-width="1.6"/>
          <line x1="236" y1="148" x2="184" y2="127" stroke="#dc2626" stroke-width="2"/>
          <circle cx="236" cy="148" r="3" fill="#0f172a"/>
        </g>
        <g fill="#0f172a" font-size="11.5" font-weight="700">
          <text x="22" y="27">Keadaan fizikal bahan</text><text x="160" y="27">Pemerhatian (Ammeter)</text>
          <text x="22" y="70" font-weight="600">Pepejal</text><text x="22" y="130" font-weight="600">Leburan</text>
        </g>
        <g fill="#0f172a" font-size="10" font-weight="700" text-anchor="middle">
          <text x="176" y="62">0</text><text x="216" y="50">1</text><text x="256" y="50">2</text><text x="296" y="62">3</text>
          <text x="176" y="122">0</text><text x="216" y="110">1</text><text x="256" y="110">2</text><text x="296" y="122">3</text>
        </g>
      </svg>`,
      questionAfter: "Antara yang berikut, manakah menerangkan keputusan tersebut?",
      options: [
        "Takat lebur bahan itu adalah tinggi",
        "Bahan itu terdiri daripada molekul neutral",
        "Tiada kehadiran air dalam bahan itu",
        "Bahan itu terdiri daripada ion dalam kedudukan yang tetap."
      ],
      correctIndex: 1,
      explanation: "Jarum ammeter kekal pada bacaan 0 dalam kedua-dua keadaan pepejal dan leburan. Ini menunjukkan bahan tersebut ialah sebatian kovalen yang terdiri daripada molekul neutral tanpa ion atau elektron yang bebas bergerak."
    },
    {
      id: "cq25-t4-b5-46",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Kelantan-24",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Jadual 3 menunjukkan perbandingan sifat fizik sebatian Q dan sebatian R.",
      table: {
        caption: "Jadual 3",
        headers: ["Sifat fizik", "Sebatian Q", "Sebatian R"],
        rows: [
          ["Takat lebur dan takat didih", "Rendah", "Tinggi"],
          ["Kekonduksian elektrik", "Tidak mengalirkan elektrik dalam semua keadaan", "Tidak mengalirkan elektrik dalam semua keadaan"],
          ["Ketelarutan dalam air", "Tak larut air", "Tak larut air"]
        ]
      },
      questionAfter: "Antara yang berikut, yang manakah mungkin sebatian Q dan R?",
      options: [
        "Q: Heksana | R: Silikon dioksida",
        "Q: Natrium klorida | R: Kalsium karbonat",
        "Q: Hidrogen sulfat | R: Kalium hidroksida",
        "Q: Naftalena | R: Kuprum(II) oksida"
      ],
      optionTableHeaders: ["Sebatian Q", "Sebatian R"],
      optionTableRows: [
        ["Heksana", "Silikon dioksida"],
        ["Natrium klorida", "Kalsium karbonat"],
        ["Hidrogen sulfat", "Kalium hidroksida"],
        ["Naftalena", "Kuprum(II) oksida"]
      ],
      correctIndex: 0,
      explanation: "Sebatian Q ialah sebatian kovalen molekul ringkas (heksana) yang bertakat lebur rendah, tidak larut dalam air dan tidak mengkonduksikan elektrik. Sebatian R ialah sebatian kovalen molekul gergasi (silikon dioksida) yang bertakat lebur tinggi, tidak larut dalam air dan tidak mengalirkan elektrik dalam semua keadaan."
    },
    {
      id: "cq25-t4-b5-47",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SarawakSet-02-22",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Maklumat yang berikut menunjukkan sifat-sifat sebatian Q.\n\n• Takat lebur yang tinggi\n• Tidak larut dalam air\n• Mengalirkan arus elektrik di dalam keadaan lebur\n\nApakah sebatian Q?",
      options: [
        "Ammonia",
        "Silikon dioksida",
        "Natrium klorida",
        "Plumbum(II) bromida"
      ],
      correctIndex: 3,
      explanation: "Plumbum(II) bromida (PbBr₂) ialah sebatian ion yang mempunyai takat lebur tinggi, tidak larut dalam air, tetapi mengkonduksikan elektrik dalam keadaan leburan kerana mempunyai ion Pb²⁺ dan Br⁻ yang bebas bergerak."
    },
    {
      id: "cq25-t4-b5-48",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-SBP-08",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Rajah 8 menunjukkan susunan elektron bagi satu sebatian.",
      svg: `<svg viewBox="0 0 320 132" class="cq-svg" role="img" aria-label="Susunan elektron sebatian ion (2.8)+ dan (2.8.8)-">
        <rect width="320" height="132" rx="8" fill="#ffffff"/>
        <g fill="none" stroke="#0f172a" stroke-width="1.4">
          <circle cx="80" cy="68" r="22"/><circle cx="80" cy="68" r="38"/>
          <path d="M38 18 H30 V118 H38 M122 18 H130 V118 H122"/>
          <circle cx="222" cy="68" r="18"/><circle cx="222" cy="68" r="32"/><circle cx="222" cy="68" r="46"/>
          <path d="M172 16 H164 V120 H172 M272 16 H280 V120 H272"/>
        </g>
        <g fill="#0f172a">
          <circle cx="80" cy="68" r="8"/><circle cx="222" cy="68" r="8"/>
          <circle cx="80" cy="46" r="2.6"/><circle cx="80" cy="90" r="2.6"/>
          <circle cx="76" cy="30" r="2.6"/><circle cx="84" cy="30" r="2.6"/><circle cx="76" cy="106" r="2.6"/><circle cx="84" cy="106" r="2.6"/>
          <circle cx="42" cy="64" r="2.6"/><circle cx="42" cy="72" r="2.6"/><circle cx="118" cy="64" r="2.6"/><circle cx="118" cy="72" r="2.6"/>
          <circle cx="218" cy="22" r="2.6"/>
        </g>
        <g fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">
          <text x="139" y="26" font-size="15">+</text><text x="289" y="26" font-size="16">−</text>
          <text x="222" y="54">×</text><text x="222" y="90">×</text>
          <text x="218" y="40">×</text><text x="226" y="40">×</text><text x="218" y="104">×</text><text x="226" y="104">×</text>
          <text x="190" y="67">×</text><text x="190" y="75">×</text><text x="254" y="67">×</text><text x="254" y="75">×</text>
          <text x="226" y="25">×</text><text x="218" y="118">×</text><text x="226" y="118">×</text>
          <text x="176" y="67">×</text><text x="176" y="75">×</text><text x="268" y="67">×</text><text x="268" y="75">×</text>
        </g>
      </svg>`,
      questionAfter: "Antara yang berikut, bahan manakah yang boleh melarutkan sebatian itu?",
      options: [
        "Air",
        "Etanol",
        "Heksana",
        "Metilbenzena"
      ],
      correctIndex: 0,
      explanation: "Rajah menunjukkan sebatian ion (NaCl: ion Na⁺ 2.8 dan ion Cl⁻ 2.8.8). Sebatian ion umumnya larut dalam air tetapi tidak larut dalam pelarut organik."
    },
    {
      id: "cq25-t4-b5-49",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Terengganu MPP2-20",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Sebatian X mempunyai sifat-sifat berikut:\n• Takat lebur dan takat didih yang tinggi\n• Larut dalam air\n• Mengkonduksi elektrik dalam larutan akueus\nApakah X?",
      options: [
        "Natrium klorida",
        "Naftalena",
        "Aluminium",
        "Glukosa"
      ],
      correctIndex: 0,
      explanation: "Sifat-sifat yang disenaraikan ialah ciri khas sebatian ion terlarut air, iaitu natrium klorida (NaCl)."
    },
    {
      id: "cq25-t4-b5-50",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Perlis-14",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Antara yang berikut, pernyataan manakah yang betul tentang ikatan kimia?\n\nI Ikatan hidrogen merupakan sejenis ikatan kovalen yang mana pasangan elektron yang dikongsi berasal daripada satu atom sahaja\nII Daya tarikan elektrostatik antara lautan elektron dan ion logam bercas positif membentuk ikatan logam\nIII Ikatan ion terbentuk melalui pemindahan elektron antara atom logam dengan atom bukan logam\nIV Ikatan kovalen tunggal terbentuk apabila dua atom berkongsi dua pasang elektron",
      options: [
        "I dan II",
        "I dan IV",
        "II dan III",
        "III dan IV"
      ],
      correctIndex: 2,
      explanation: "Pernyataan II (takrif ikatan logam) dan III (takrif ikatan ion) adalah betul. Pernyataan I merujuk kepada ikatan datif, manakala IV merujuk kepada ikatan kovalen ganda dua."
    },
    {
      id: "cq25-t4-b5-51",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Perak-03",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Unsur X dan unsur Y masing-masing terletak dalam Kumpulan 1 dan Kumpulan 16 dalam Jadual Berkala Unsur. Unsur X bertindak balas dengan unsur Y untuk membentuk suatu sebatian.\nApakah formula kimia bagi sebatian itu?",
      options: [
        "XY",
        "XY₂",
        "X₂Y",
        "X₂Y₃"
      ],
      correctIndex: 2,
      explanation: "Unsur X (Kumpulan 1) menderma 1 elektron membentuk ion X⁺ dan unsur Y (Kumpulan 16) menerima 2 elektron membentuk ion Y²⁻. Maka formula sebatian ion yang terbentuk ialah X₂Y."
    },
    {
      id: "cq25-t4-b5-52",
      chapterId: "T4-B5",
      source: "ChemQuest 2025",
      paperRef: "2025-Perlis-23",
      slot: "ChemQuest 2025 • 5.7 Sebatian Ion dan Sebatian Kovalen",
      question: "Rajah 7 menunjukkan sebahagian daripada Jadual Berkala Unsur.",
      svg: `<svg viewBox="0 0 320 104" class="cq-svg" role="img" aria-label="Jadual Berkala Unsur dengan X di Kumpulan 2 Kala 2 dan Y di Kumpulan 17 Kala 3">
        <rect width="320" height="104" rx="8" fill="#ffffff"/>
        <g fill="#f8fafc" stroke="#0f172a" stroke-width="1.2">
          <rect x="20" y="10" width="26" height="20"/><rect x="274" y="10" width="26" height="20"/>
          <rect x="20" y="30" width="26" height="20"/><rect x="46" y="30" width="26" height="20" fill="#e0f2fe"/>
          <rect x="144" y="30" width="26" height="20"/><rect x="170" y="30" width="26" height="20"/><rect x="196" y="30" width="26" height="20"/>
          <rect x="222" y="30" width="26" height="20"/><rect x="248" y="30" width="26" height="20"/><rect x="274" y="30" width="26" height="20"/>
          <rect x="20" y="50" width="26" height="20"/><rect x="46" y="50" width="26" height="20"/>
          <rect x="144" y="50" width="26" height="20"/><rect x="170" y="50" width="26" height="20"/><rect x="196" y="50" width="26" height="20"/>
          <rect x="222" y="50" width="26" height="20"/><rect x="248" y="50" width="26" height="20" fill="#fef3c7"/><rect x="274" y="50" width="26" height="20"/>
          <rect x="20" y="70" width="26" height="20"/><rect x="46" y="70" width="26" height="20"/>
          <rect x="72" y="70" width="72" height="20"/>
          <rect x="144" y="70" width="26" height="20"/><rect x="170" y="70" width="26" height="20"/><rect x="196" y="70" width="26" height="20"/>
          <rect x="222" y="70" width="26" height="20"/><rect x="248" y="70" width="26" height="20"/><rect x="274" y="70" width="26" height="20"/>
        </g>
        <g fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">
          <text x="59" y="45">X</text><text x="261" y="65">Y</text>
        </g>
      </svg>`,
      questionAfter: "Sebatian yang manakah mungkin terbentuk apabila unsur X bertindak balas dengan unsur Y?",
      options: [
        "XY₂",
        "X₂Y",
        "XY₃",
        "XY"
      ],
      correctIndex: 0,
      explanation: "Unsur X berada dalam Kumpulan 2 (membentuk ion X²⁺) dan unsur Y berada dalam Kumpulan 17 (membentuk ion Y⁻). Apabila X bertindak balas dengan Y, sebatian ion berformula XY₂ terbentuk."
    }
  );
})();
