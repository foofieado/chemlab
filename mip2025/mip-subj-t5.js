/* ==========================================================================
   Mutiara ChemLab — MIP 2025 JPNT (Modul Intervensi Pembelajaran SPM 2025)
   Bank Soalan Subjektif (Struktur & Esei) Tingkatan 5 (27 Soalan • Bab 1–5)
   Lengkap dengan Rajah Soalan SVG, Rajah Skema SVG, Jadual & Audit Ralat KSSM
   ========================================================================== */

(function () {
  "use strict";

  window.MIP2025_SUBJ = window.MIP2025_SUBJ || [];

  /* ==================== HELPER RAJAH SVG SUBJEKTIF T5 ==================== */

  /* --- MODUL 9 (T5-B1): KESEIMBANGAN REDOKS --- */
  const SVG_T5B1_Q1 = `<svg viewBox="0 0 380 185" class="cq-svg" role="img" aria-label="Rajah 1 Kepingan kuprum di dalam larutan argentum nitrat">
    <rect width="380" height="185" rx="10" fill="#ffffff"/>
    <path d="M55 34 V142 Q55 152 65 152 H175 Q185 152 185 142 V34" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <rect x="57" y="76" width="126" height="74" rx="4" fill="#e0f2fe"/>
    <line x1="57" y1="76" x2="183" y2="76" stroke="#0284c7" stroke-width="1.5"/>
    <rect x="112" y="24" width="16" height="114" rx="2" fill="#d97706" stroke="#92400e" stroke-width="1.6"/>
    <g fill="#94a3b8" stroke="#475569" stroke-width="0.9">
      <circle cx="110" cy="108" r="3"/><circle cx="130" cy="114" r="3"/><circle cx="110" cy="126" r="3.2"/><circle cx="130" cy="130" r="3"/>
    </g>
    <line x1="128" y1="42" x2="196" y2="42" stroke="#0f172a" stroke-width="1.2"/>
    <text x="200" y="46" font-size="11" font-weight="700" fill="#0f172a">Kepingan kuprum / Copper strip</text>
    <line x1="168" y1="108" x2="196" y2="108" stroke="#0f172a" stroke-width="1.2"/>
    <text x="200" y="106" font-size="11" font-weight="700" fill="#0369a1">Larutan argentum nitrat, AgNO₃</text>
    <text x="200" y="120" font-size="10.2" fill="#475569">Silver nitrate solution</text>
    <rect x="196" y="132" width="174" height="40" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="204" y="148" font-size="10" font-weight="700" fill="#0f172a">E°(Cu²⁺/Cu) = +0.34 V</text>
    <text x="204" y="164" font-size="10" font-weight="700" fill="#0f172a">E°(Ag⁺/Ag) = +0.80 V</text>
    <text x="120" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Rajah 1 / Diagram 1</text>
  </svg>`;

  const SVG_T5B1_Q2 = `<svg viewBox="0 0 380 205" class="cq-svg" role="img" aria-label="Rajah 2 Tiub-U pemindahan elektron antara FeSO₄ dan K₂Cr₂O₇ berasid">
    <rect width="380" height="205" rx="10" fill="#ffffff"/>
    <circle cx="190" cy="28" r="16" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <text x="190" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">G</text>
    <polyline points="174,28 118,28 118,64" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <polyline points="206,28 262,28 262,64" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M98 62 V144 Q98 176 130 176 H250 Q282 176 282 144 V62" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <path d="M138 62 V136 Q138 144 146 144 H234 Q242 144 242 136 V62" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <rect x="100" y="88" width="36" height="54" fill="#bbf7d0"/>
    <rect x="244" y="88" width="36" height="54" fill="#fed7aa"/>
    <path d="M100 142 Q100 174 130 174 H250 Q280 174 280 142 H242 Q242 146 234 146 H146 Q138 146 138 142 Z" fill="#e2e8f0"/>
    <rect x="114" y="64" width="8" height="62" rx="1" fill="#334155"/>
    <rect x="258" y="64" width="8" height="62" rx="1" fill="#334155"/>
    <text x="90" y="76" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">Elektrod X</text>
    <text x="290" y="76" font-size="11" font-weight="800" fill="#0f172a">Elektrod Y</text>
    <text x="90" y="114" text-anchor="end" font-size="10.2" font-weight="700" fill="#15803d">FeSO₄(ak)</text>
    <text x="290" y="110" font-size="10.2" font-weight="700" fill="#c2410c">K₂Cr₂O₇</text>
    <text x="290" y="123" font-size="9.5" fill="#c2410c">berasid / acidified</text>
    <text x="190" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Asid sulfurik cair, H₂SO₄</text>
    <text x="190" y="195" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Rajah 2 / Diagram 2</text>
  </svg>`;

  const SVG_T5B1_Q3 = `<svg viewBox="0 0 420 205" class="cq-svg" role="img" aria-label="Rajah 3 Sel kimia Al dengan elektrod gas klorin Pt">
    <rect width="420" height="205" rx="10" fill="#ffffff"/>
    <circle cx="210" cy="28" r="16" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <text x="210" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7">V</text>
    <polyline points="194,28 96,28 96,68" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <polyline points="226,28 318,28 318,68" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M134 114 V58 H282 V114" fill="none" stroke="#64748b" stroke-width="12" stroke-linecap="round"/>
    <path d="M134 114 V58 H282 V114" fill="none" stroke="#f1f5f9" stroke-width="8" stroke-linecap="round"/>
    <text x="208" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Titian garam / Salt bridge</text>
    <path d="M50 86 V158 H162 V86" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="52" y="106" width="108" height="50" fill="#e0f2fe"/>
    <rect x="88" y="68" width="16" height="72" fill="#94a3b8" stroke="#334155" stroke-width="1.4"/>
    <text x="74" y="80" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">Al</text>
    <text x="106" y="172" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0369a1">Al(NO₃)₃ 1.0 mol dm⁻³</text>
    <path d="M254 86 V158 H372 V86" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="256" y="106" width="114" height="50" fill="#fef9c3"/>
    <rect x="304" y="68" width="28" height="72" fill="none" stroke="#475569" stroke-width="1.4"/>
    <line x1="318" y1="68" x2="318" y2="128" stroke="#0f172a" stroke-width="2"/>
    <rect x="311" y="124" width="14" height="14" fill="#cbd5e1" stroke="#334155"/>
    <line x1="332" y1="86" x2="368" y2="86" stroke="#15803d" stroke-width="2"/>
    <text x="372" y="84" font-size="9.5" font-weight="700" fill="#15803d">Cl₂(g)</text>
    <text x="372" y="96" font-size="9" fill="#475569">1 atm</text>
    <text x="312" y="172" text-anchor="middle" font-size="9.8" font-weight="700" fill="#854d0e">NaCl 1.0 mol dm⁻³ (Pt)</text>
    <text x="210" y="194" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f172a">E°(Al³⁺/Al) = −1.66 V | E°(Cl₂/Cl⁻) = +1.36 V</text>
  </svg>`;

  const SVG_T5B1_Q4 = `<svg viewBox="0 0 430 205" class="cq-svg" role="img" aria-label="Rajah 4 Sel A sel kimia Zn-Ag disambung kepada Sel B elektrolisis HCl">
    <rect width="430" height="205" rx="10" fill="#ffffff"/>
    <polyline points="82,70 82,28 360,28 360,70" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <polyline points="148,70 148,48 294,48 294,70" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Cell A -->
    <path d="M46 82 V160 H188 V82" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="48" y="102" width="138" height="56" fill="#e0f2fe"/>
    <rect x="116" y="90" width="58" height="62" rx="4" fill="#f8fafc" stroke="#64748b" stroke-dasharray="4 2" stroke-width="1.5"/>
    <rect x="76" y="70" width="12" height="74" fill="#64748b" stroke="#1e293b"/>
    <rect x="142" y="70" width="12" height="74" fill="#cbd5e1" stroke="#334155"/>
    <text x="72" y="66" text-anchor="end" font-size="10.5" font-weight="800" fill="#0f172a">Zn</text>
    <text x="160" y="66" font-size="10.5" font-weight="800" fill="#0f172a">Ag</text>
    <text x="117" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">Sel A / Cell A</text>
    <text x="117" y="190" text-anchor="middle" font-size="9.5" fill="#475569">ZnSO₄ | Pasu berliang | AgNO₃</text>
    <!-- Cell B -->
    <path d="M256 82 V160 H396 V82" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="258" y="102" width="136" height="56" fill="#fef3c7"/>
    <rect x="288" y="70" width="12" height="74" fill="#1e293b"/>
    <rect x="354" y="70" width="12" height="74" fill="#1e293b"/>
    <text x="294" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">C (kiri)</text>
    <text x="360" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">C (kanan)</text>
    <text x="326" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">Sel B / Cell B</text>
    <text x="326" y="190" text-anchor="middle" font-size="9.5" fill="#475569">Asid hidroklorik / HCl(ak)</text>
  </svg>`;

  const SVG_T5B1_Q5 = `<svg viewBox="0 0 360 200" class="cq-svg" role="img" aria-label="Rajah 5 Elektrolisis asid hidroklorik cair 0.0001 mol dm-3">
    <rect width="360" height="200" rx="10" fill="#ffffff"/>
    <!-- Battery -->
    <line x1="168" y1="24" x2="168" y2="44" stroke="#dc2626" stroke-width="2.4"/>
    <line x1="176" y1="29" x2="176" y2="39" stroke="#0f172a" stroke-width="3.2"/>
    <line x1="184" y1="24" x2="184" y2="44" stroke="#dc2626" stroke-width="2.4"/>
    <line x1="192" y1="29" x2="192" y2="39" stroke="#0f172a" stroke-width="3.2"/>
    <text x="158" y="28" font-size="11" font-weight="800" fill="#dc2626">+</text>
    <text x="198" y="28" font-size="11" font-weight="800" fill="#0f172a">−</text>
    <polyline points="168,34 114,34 114,158 142,158 142,126" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <polyline points="192,34 246,34 246,158 218,158 218,126" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Cell -->
    <path d="M122 86 V150 H238 V86" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="124" y="102" width="112" height="46" fill="#e0f2fe"/>
    <!-- Inverted test tubes -->
    <path d="M132 128 V68 Q132 60 142 60 Q152 60 152 68 V128" fill="#f8fafc" fill-opacity="0.7" stroke="#334155" stroke-width="1.5"/>
    <path d="M208 128 V68 Q208 60 218 60 Q228 60 228 68 V128" fill="#f8fafc" fill-opacity="0.7" stroke="#334155" stroke-width="1.5"/>
    <rect x="139" y="114" width="6" height="32" fill="#1e293b"/>
    <rect x="215" y="114" width="6" height="32" fill="#1e293b"/>
    <text x="92" y="76" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">Elektrod kiri</text>
    <text x="92" y="90" text-anchor="end" font-size="9.5" fill="#475569">(Anod / Anode)</text>
    <text x="268" y="76" font-size="10" font-weight="700" fill="#0284c7">Elektrod kanan</text>
    <text x="268" y="90" font-size="9.5" fill="#475569">(Katod / Cathode)</text>
    <text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">HCl 0.0001 mol dm⁻³ (Elektrod karbon)</text>
    <text x="180" y="191" text-anchor="middle" font-size="10.5" fill="#475569">Rajah 5 / Diagram 5</text>
  </svg>`;

  const SVG_T5B1_Q6 = `<svg viewBox="0 0 360 190" class="cq-svg" role="img" aria-label="Rajah 6 Penyaduran kunci besi dengan logam kuprum">
    <rect width="360" height="190" rx="10" fill="#ffffff"/>
    <rect x="148" y="16" width="64" height="24" rx="5" fill="#fef3c7" stroke="#d97706" stroke-dasharray="4 2" stroke-width="1.5"/>
    <text x="180" y="32" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Sel kering?</text>
    <polyline points="148,28 118,28 118,68" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <polyline points="212,28 242,28 242,68" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M84 78 V152 H276 V78" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="86" y="96" width="188" height="54" fill="#bae6fd"/>
    <!-- Copper plate -->
    <rect x="110" y="68" width="16" height="68" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>
    <text x="74" y="88" text-anchor="end" font-size="10.5" font-weight="700" fill="#92400e">Kepingan Cu</text>
    <!-- Iron key -->
    <circle cx="242" cy="84" r="10" fill="none" stroke="#475569" stroke-width="3.5"/>
    <line x1="242" y1="94" x2="242" y2="136" stroke="#475569" stroke-width="4"/>
    <line x1="242" y1="120" x2="252" y2="120" stroke="#475569" stroke-width="3"/>
    <line x1="242" y1="130" x2="252" y2="130" stroke="#475569" stroke-width="3"/>
    <text x="284" y="88" font-size="10.5" font-weight="700" fill="#334155">Kunci besi</text>
    <text x="284" y="102" font-size="9.5" fill="#475569">Iron key</text>
    <text x="180" y="169" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Larutan kuprum(II) sulfat, CuSO₄</text>
    <text x="180" y="183" text-anchor="middle" font-size="10.2" fill="#475569">Rajah 6 / Diagram 6</text>
  </svg>`;

  const SVG_T5B1_Q7_SCH = `<svg viewBox="0 0 380 185" class="cq-svg" role="img" aria-label="Skema Rajah Pengaratan Besi Titisan Air">
    <rect width="380" height="185" rx="10" fill="#ffffff"/>
    <rect x="35" y="114" width="310" height="42" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
    <text x="190" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Kepingan Besi / Iron Plate (Fe)</text>
    <path d="M88 114 Q190 22 292 114 Z" fill="#bae6fd" fill-opacity="0.72" stroke="#0284c7" stroke-width="2"/>
    <text x="190" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Titisan air / Water droplet</text>
    <text x="190" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">Anod (−): Fe → Fe²⁺ + 2e⁻</text>
    <text x="48" y="64" font-size="9.8" font-weight="700" fill="#b45309">Karat (Fe₂O₃·xH₂O)</text>
    <text x="266" y="48" font-size="9.5" font-weight="700" fill="#15803d">Katod (+): O₂ + 2H₂O + 4e⁻</text>
    <text x="284" y="61" font-size="9.5" font-weight="700" fill="#15803d">→ 4OH⁻</text>
    <path d="M180 124 Q130 124 106 116" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
    <path d="M200 124 Q250 124 274 116" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
    <text x="190" y="175" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569">Skema Pengaratan: Anod di tengah titisan, Katod di pinggir (kaya O₂)</text>
  </svg>`;

  const SVG_T5B1_Q8 = `<svg viewBox="0 0 380 185" class="cq-svg" role="img" aria-label="Rajah 8 Elektrolisis larutan KCl pekat 2.0 mol dm-3">
    <rect width="380" height="185" rx="10" fill="#ffffff"/>
    <line x1="112" y1="22" x2="112" y2="42" stroke="#dc2626" stroke-width="2.4"/>
    <line x1="120" y1="27" x2="120" y2="37" stroke="#0f172a" stroke-width="3.2"/>
    <text x="102" y="26" font-size="11" font-weight="800" fill="#dc2626">+</text>
    <text x="126" y="26" font-size="11" font-weight="800" fill="#0f172a">−</text>
    <polyline points="112,32 74,32 74,78" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <polyline points="120,32 158,32 158,78" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M46 84 V154 H186 V84" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="48" y="102" width="136" height="50" fill="#dcfce7"/>
    <rect x="69" y="76" width="10" height="62" fill="#1e293b"/>
    <rect x="153" y="76" width="10" height="62" fill="#1e293b"/>
    <text x="74" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Anod (C)</text>
    <text x="158" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">Katod (C)</text>
    <text x="116" y="172" text-anchor="middle" font-size="10.2" font-weight="700" fill="#166534">KCl pekat 2.0 mol dm⁻³</text>
    <rect x="200" y="34" width="168" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="284" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Nilai E° / Standard E°</text>
    <text x="210" y="76" font-size="9.8" fill="#0f172a">K⁺ + e⁻ ⇌ K (−2.92 V)</text>
    <text x="210" y="96" font-size="9.8" fill="#0f172a">2H⁺ + 2e⁻ ⇌ H₂ (0.00 V)</text>
    <text x="210" y="116" font-size="9.8" fill="#0f172a">O₂+2H₂O+4e⁻ ⇌ 4OH⁻ (+0.40 V)</text>
    <text x="210" y="136" font-size="9.8" fill="#0f172a">Cl₂ + 2e⁻ ⇌ 2Cl⁻ (+1.36 V)</text>
  </svg>`;

  /* --- MODUL 10 (T5-B2): SEBATIAN KARBON --- */
  const SVG_T5B2_Q1 = `<svg viewBox="0 0 430 195" class="cq-svg" role="img" aria-label="Rajah 1.1 Turus penyulingan berperingkat dan Rajah 1.2 Kondenser Liebig">
    <rect width="430" height="195" rx="10" fill="#ffffff"/>
    <!-- Left: Fractionating column -->
    <rect x="44" y="24" width="66" height="136" rx="14" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/>
    <line x1="44" y1="54" x2="110" y2="54" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="44" y1="88" x2="110" y2="88" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="44" y1="122" x2="110" y2="122" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="110" y1="40" x2="136" y2="40" stroke="#0284c7" stroke-width="2"/>
    <text x="140" y="43" font-size="9.5" font-weight="700" fill="#0284c7">Gas petroleum</text>
    <line x1="110" y1="72" x2="136" y2="72" stroke="#0f172a" stroke-width="1.6"/>
    <text x="140" y="75" font-size="9.5" font-weight="700" fill="#0f172a">Petrol / Nafta</text>
    <line x1="110" y1="106" x2="136" y2="106" stroke="#0f172a" stroke-width="1.6"/>
    <text x="140" y="109" font-size="9.5" font-weight="700" fill="#0f172a">Kerosin / Diesel</text>
    <line x1="110" y1="142" x2="136" y2="142" stroke="#78350f" stroke-width="2"/>
    <text x="140" y="145" font-size="9.5" font-weight="700" fill="#78350f">Bitumen (&gt;350°C)</text>
    <text x="77" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Rajah 1.1</text>
    <!-- Right: Liebig condenser -->
    <line x1="242" y1="58" x2="392" y2="112" stroke="#0f172a" stroke-width="2.2"/>
    <polygon points="264,54 374,94 366,114 256,74" fill="#bae6fd" fill-opacity="0.55" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="364" y1="112" x2="364" y2="138" stroke="#0284c7" stroke-width="2"/>
    <rect x="334" y="140" width="66" height="20" rx="4" fill="#fef3c7" stroke="#d97706"/>
    <text x="367" y="153" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Air masuk?</text>
    <line x1="274" y1="58" x2="274" y2="34" stroke="#0284c7" stroke-width="2"/>
    <rect x="242" y="14" width="66" height="20" rx="4" fill="#fef3c7" stroke="#d97706"/>
    <text x="275" y="27" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Air keluar?</text>
    <text x="322" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Rajah 1.2 (Kondenser Liebig)</text>
  </svg>`;

  const SVG_T5B2_Q2 = `<svg viewBox="0 0 380 110" class="cq-svg" role="img" aria-label="Rajah 2 Penghidratan butena kepada alkohol Q">
    <rect width="380" height="110" rx="10" fill="#ffffff"/>
    <rect x="22" y="34" width="104" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <text x="74" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Butena (C₄H₈)</text>
    <line x1="130" y1="54" x2="236" y2="54" stroke="#0f172a" stroke-width="2.2"/>
    <polygon points="242,54 232,48 232,60" fill="#0f172a"/>
    <text x="184" y="42" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0284c7">Penghidratan / Hydration</text>
    <text x="184" y="70" text-anchor="middle" font-size="9.5" fill="#475569">+ H₂O(g), H₃PO₄, 300 °C, 60 atm</text>
    <rect x="246" y="34" width="112" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
    <text x="302" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">Alkohol Q</text>
    <text x="190" y="98" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569">Rajah 2 / Diagram 2 (Diaudit: Penghidratan)</text>
  </svg>`;

  const SVG_T5B2_Q2_SCH = `<svg viewBox="0 0 400 135" class="cq-svg" role="img" aria-label="Skema isomer butanol: butan-1-ol dan butan-2-ol">
    <rect width="400" height="135" rx="10" fill="#ffffff"/>
    <rect x="12" y="14" width="180" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="102" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">Butan-1-ol</text>
    <text x="102" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">CH₃−CH₂−CH₂−CH₂−OH</text>
    <text x="102" y="100" text-anchor="middle" font-size="9.5" fill="#475569">(−OH pada karbon pertama)</text>
    <rect x="208" y="14" width="180" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="298" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#16a34a">Butan-2-ol</text>
    <text x="298" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">CH₃−CH₂−CH(OH)−CH₃</text>
    <text x="298" y="100" text-anchor="middle" font-size="9.5" fill="#475569">(−OH pada karbon kedua)</text>
  </svg>`;

  const SVG_T5B2_Q3 = `<svg viewBox="0 0 410 115" class="cq-svg" role="img" aria-label="Rajah 3 Carta alir penapaian glukosa dan pengoksidaan kepada asid etanoik">
    <rect width="410" height="115" rx="10" fill="#ffffff"/>
    <rect x="12" y="32" width="106" height="44" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/>
    <text x="65" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Glukosa + Yis</text>
    <text x="65" y="65" text-anchor="middle" font-size="9.5" fill="#475569">Glucose + Yeast</text>
    <line x1="120" y1="54" x2="156" y2="54" stroke="#0f172a" stroke-width="2"/>
    <polygon points="162,54 152,48 152,60" fill="#0f172a"/>
    <rect x="164" y="32" width="76" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
    <text x="202" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">Bahan P</text>
    <line x1="242" y1="54" x2="288" y2="54" stroke="#0f172a" stroke-width="2"/>
    <polygon points="294,54 284,48 284,60" fill="#0f172a"/>
    <text x="268" y="42" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9333ea">+ KMnO₄/H⁺</text>
    <rect x="296" y="32" width="102" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
    <text x="347" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">Asid etanoik</text>
    <text x="347" y="65" text-anchor="middle" font-size="9.5" fill="#991b1b">Ethanoic acid</text>
    <text x="205" y="102" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569">Rajah 3 / Diagram 3</text>
  </svg>`;

  const SVG_T5B2_Q3_SCH = `<svg viewBox="0 0 360 120" class="cq-svg" role="img" aria-label="Skema formula struktur metil butanoat">
    <rect width="360" height="120" rx="10" fill="#ffffff"/>
    <text x="180" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Metil butanoat / Methyl butanoate (C₃H₇COOCH₃)</text>
    <text x="180" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">CH₃ − CH₂ − CH₂ − C(=O) − O − CH₃</text>
    <rect x="174" y="76" width="84" height="22" rx="5" fill="#fef3c7" stroke="#d97706"/>
    <text x="216" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Kumpulan −COO−</text>
  </svg>`;

  const SVG_T5B2_Q4 = `<svg viewBox="0 0 430 165" class="cq-svg" role="img" aria-label="Rajah 4 Lima hidrokarbon A, B, C, D dan E">
    <rect width="430" height="165" rx="10" fill="#ffffff"/>
    <g font-size="10.5" font-weight="700" fill="#0f172a">
      <rect x="12" y="14" width="128" height="60" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="20" y="32" fill="#dc2626">A (Butana)</text>
      <text x="20" y="54">CH₃−CH₂−CH₂−CH₃</text>
      <rect x="150" y="14" width="132" height="60" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="158" y="32" fill="#0284c7">B (C₄H₈ bercabang)</text>
      <text x="158" y="54">CH₂=C(CH₃)−CH₃</text>
      <rect x="292" y="14" width="126" height="60" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="300" y="32" fill="#7c3aed">C (C₅H₁₀)</text>
      <text x="300" y="54">CH₃−CH=CH−C₂H₅</text>
      <rect x="64" y="88" width="140" height="60" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="72" y="106" fill="#0284c7">D (C₄H₈)</text>
      <text x="72" y="128">CH₂=CH−CH₂−CH₃</text>
      <rect x="224" y="88" width="140" height="60" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="232" y="106" fill="#0284c7">E (C₄H₈)</text>
      <text x="232" y="128">CH₃−CH=CH−CH₃</text>
    </g>
  </svg>`;

  const SVG_T5B2_Q5 = `<svg viewBox="0 0 410 175" class="cq-svg" role="img" aria-label="Rajah 5 Carta tindak balas glukosa kepada P, Q dan R">
    <rect width="410" height="175" rx="10" fill="#ffffff"/>
    <rect x="148" y="12" width="114" height="32" rx="7" fill="#f1f5f9" stroke="#334155" stroke-width="1.6"/>
    <text x="205" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Glukosa / Glucose</text>
    <line x1="205" y1="44" x2="205" y2="70" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="205,74 200,66 210,66" fill="#0f172a"/>
    <text x="264" y="62" font-size="9.5" font-weight="700" fill="#475569">Penapaian / Fermentation</text>
    <rect x="160" y="76" width="90" height="32" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
    <text x="205" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">Sebatian P</text>
    <line x1="160" y1="92" x2="104" y2="128" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="250" y1="92" x2="306" y2="128" stroke="#0f172a" stroke-width="1.8"/>
    <text x="86" y="106" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9333ea">Tindak balas I (KMnO₄/H⁺)</text>
    <text x="326" y="106" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ea580c">Pendehidratan</text>
    <rect x="38" y="128" width="116" height="34" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
    <text x="96" y="149" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Sebatian R</text>
    <rect x="256" y="128" width="116" height="34" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
    <text x="314" y="149" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Gas Q</text>
  </svg>`;

  const SVG_T5B2_Q5_SCH = `<svg viewBox="0 0 410 170" class="cq-svg" role="img" aria-label="Skema susunan radas pendehidratan etanol kepada gas etena">
    <rect width="410" height="170" rx="10" fill="#ffffff"/>
    <!-- Boiling tube -->
    <rect x="28" y="64" width="156" height="28" rx="12" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="34" y="68" width="38" height="20" rx="6" fill="#cbd5e1"/>
    <text x="53" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">Wul kaca + etanol</text>
    <g fill="#d97706"><circle cx="110" cy="82" r="4"/><circle cx="122" cy="80" r="4"/><circle cx="134" cy="82" r="4"/></g>
    <text x="122" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">Serpihan porselin</text>
    <!-- Heat -->
    <polygon points="122,98 115,118 129,118" fill="#f97316"/>
    <text x="122" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Panaskan / Heat</text>
    <!-- Delivery tube & trough -->
    <polyline points="184,78 232,78 232,126 286,126" fill="none" stroke="#0f172a" stroke-width="2"/>
    <path d="M248 92 V146 H376 V92" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="250" y="106" width="124" height="38" fill="#bae6fd"/>
    <path d="M294 128 V52 Q294 42 312 42 Q330 42 330 52 V128" fill="#f0fdf4" fill-opacity="0.8" stroke="#16a34a" stroke-width="1.8"/>
    <text x="312" y="76" text-anchor="middle" font-size="9.8" font-weight="800" fill="#166534">Gas etena</text>
    <text x="312" y="89" text-anchor="middle" font-size="9" fill="#166534">(C₂H₄)</text>
    <text x="312" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Sesaran air / Water displacement</text>
  </svg>`;

  /* --- MODUL 11 (T5-B3): TERMOKIMIA --- */
  const SVG_T5B3_Q1 = `<svg viewBox="0 0 380 175" class="cq-svg" role="img" aria-label="Rajah 1 Gambar rajah aras tenaga pembakaran metanol">
    <rect width="380" height="175" rx="10" fill="#ffffff"/>
    <line x1="62" y1="146" x2="62" y2="24" stroke="#0f172a" stroke-width="2"/>
    <polygon points="62,18 57,28 67,28" fill="#0f172a"/>
    <text x="48" y="34" text-anchor="end" font-size="10.5" font-weight="800" fill="#0f172a">Tenaga</text>
    <line x1="88" y1="54" x2="236" y2="54" stroke="#dc2626" stroke-width="2.4"/>
    <text x="162" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">CH₃OH + 3/2 O₂</text>
    <line x1="162" y1="56" x2="162" y2="122" stroke="#0284c7" stroke-width="2"/>
    <polygon points="162,128 156,118 168,118" fill="#0284c7"/>
    <text x="252" y="92" font-size="11" font-weight="800" fill="#dc2626">ΔH = −728 kJ mol⁻¹</text>
    <line x1="108" y1="130" x2="256" y2="130" stroke="#16a34a" stroke-width="2.4"/>
    <text x="182" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">CO₂ + 2H₂O</text>
    <text x="190" y="168" text-anchor="middle" font-size="10" fill="#475569">Rajah 1 (Diaudit seimbang: 2H₂O)</text>
  </svg>`;

  const SVG_T5B3_Q2_SCH = `<svg viewBox="0 0 360 165" class="cq-svg" role="img" aria-label="Skema aras tenaga peneutralan HCl dan NaOH">
    <rect width="360" height="165" rx="10" fill="#ffffff"/>
    <line x1="56" y1="142" x2="56" y2="22" stroke="#0f172a" stroke-width="2"/>
    <polygon points="56,16 51,26 61,26" fill="#0f172a"/>
    <text x="44" y="30" text-anchor="end" font-size="10.2" font-weight="800" fill="#0f172a">Tenaga</text>
    <line x1="82" y1="50" x2="210" y2="50" stroke="#dc2626" stroke-width="2.4"/>
    <text x="146" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">HCl + NaOH</text>
    <line x1="146" y1="52" x2="146" y2="116" stroke="#0284c7" stroke-width="2"/>
    <polygon points="146,122 140,112 152,112" fill="#0284c7"/>
    <text x="226" y="88" font-size="11" font-weight="800" fill="#dc2626">ΔH = −50.4 kJ mol⁻¹</text>
    <line x1="104" y1="124" x2="232" y2="124" stroke="#16a34a" stroke-width="2.4"/>
    <text x="168" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">NaCl + H₂O</text>
  </svg>`;

  const SVG_T5B3_Q3 = `<svg viewBox="0 0 360 180" class="cq-svg" role="img" aria-label="Rajah 3 Cawan polistirena peneutralan HNO₃ dan NaOH">
    <rect width="360" height="180" rx="10" fill="#ffffff"/>
    <polygon points="118,54 202,54 190,148 130,148" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
    <polygon points="124,96 196,96 189,146 131,146" fill="#bae6fd"/>
    <rect x="157" y="18" width="6" height="112" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
    <circle cx="160" cy="128" r="5" fill="#dc2626"/>
    <line x1="160" y1="74" x2="160" y2="124" stroke="#dc2626" stroke-width="2"/>
    <text x="218" y="42" font-size="10.2" font-weight="700" fill="#dc2626">Termometer (28.0 → 34.0 °C)</text>
    <text x="218" y="82" font-size="10.2" font-weight="700" fill="#0f172a">Cawan polistirena</text>
    <text x="218" y="114" font-size="9.8" font-weight="700" fill="#0369a1">25 cm³ 1.0 M HNO₃</text>
    <text x="218" y="128" font-size="9.8" font-weight="700" fill="#0369a1">+ 25 cm³ 1.0 M NaOH</text>
    <text x="160" y="168" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569">Rajah 3 / Diagram 3</text>
  </svg>`;

  const SVG_T5B3_Q3_SCH = `<svg viewBox="0 0 360 160" class="cq-svg" role="img" aria-label="Skema aras tenaga pelarutan CaCl₂">
    <rect width="360" height="160" rx="10" fill="#ffffff"/>
    <line x1="54" y1="138" x2="54" y2="20" stroke="#0f172a" stroke-width="2"/>
    <polygon points="54,14 49,24 59,24" fill="#0f172a"/>
    <text x="42" y="28" text-anchor="end" font-size="10" font-weight="800" fill="#0f172a">Tenaga</text>
    <line x1="80" y1="48" x2="196" y2="48" stroke="#dc2626" stroke-width="2.4"/>
    <text x="138" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">CaCl₂(p)</text>
    <line x1="138" y1="50" x2="138" y2="112" stroke="#0284c7" stroke-width="2"/>
    <polygon points="138,118 132,108 144,108" fill="#0284c7"/>
    <text x="210" y="84" font-size="11" font-weight="800" fill="#dc2626">ΔH = −85 kJ mol⁻¹</text>
    <line x1="94" y1="120" x2="236" y2="120" stroke="#16a34a" stroke-width="2.4"/>
    <text x="165" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Ca²⁺(ak) + 2Cl⁻(ak)</text>
  </svg>`;

  const SVG_T5B3_Q4 = `<svg viewBox="0 0 390 175" class="cq-svg" role="img" aria-label="Rajah 4 Gambar rajah aras tenaga pembakaran propanol">
    <rect width="390" height="175" rx="10" fill="#ffffff"/>
    <line x1="58" y1="146" x2="58" y2="22" stroke="#0f172a" stroke-width="2"/>
    <polygon points="58,16 53,26 63,26" fill="#0f172a"/>
    <text x="46" y="30" text-anchor="end" font-size="10.2" font-weight="800" fill="#0f172a">Tenaga</text>
    <line x1="84" y1="52" x2="238" y2="52" stroke="#dc2626" stroke-width="2.4"/>
    <text x="161" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">C₃H₇OH + 9/2 O₂</text>
    <line x1="161" y1="54" x2="161" y2="120" stroke="#0284c7" stroke-width="2"/>
    <polygon points="161,126 155,116 167,116" fill="#0284c7"/>
    <text x="248" y="90" font-size="11" font-weight="800" fill="#dc2626">ΔH = −1800 kJ mol⁻¹</text>
    <line x1="100" y1="128" x2="254" y2="128" stroke="#16a34a" stroke-width="2.4"/>
    <text x="177" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">3CO₂ + 4H₂O</text>
    <text x="195" y="166" text-anchor="middle" font-size="10" fill="#475569">Rajah 4 / Diagram 4</text>
  </svg>`;

  const SVG_T5B3_Q4_SCH = `<svg viewBox="0 0 380 185" class="cq-svg" role="img" aria-label="Skema susunan radas menentukan haba pembakaran alkohol">
    <rect width="380" height="185" rx="10" fill="#ffffff"/>
    <!-- Tripod & copper can -->
    <rect x="130" y="38" width="84" height="58" rx="4" fill="#fed7aa" stroke="#b45309" stroke-width="2"/>
    <rect x="132" y="56" width="80" height="38" fill="#bae6fd"/>
    <rect x="169" y="14" width="6" height="72" rx="3" fill="#f8fafc" stroke="#334155"/>
    <circle cx="172" cy="84" r="4" fill="#dc2626"/>
    <line x1="118" y1="98" x2="226" y2="98" stroke="#334155" stroke-width="2.5"/>
    <line x1="126" y1="98" x2="112" y2="162" stroke="#334155" stroke-width="2.2"/>
    <line x1="218" y1="98" x2="232" y2="162" stroke="#334155" stroke-width="2.2"/>
    <!-- Spirit lamp -->
    <polygon points="172,102 165,120 179,120" fill="#f97316"/>
    <rect x="150" y="122" width="44" height="28" rx="6" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="140" y="150" width="64" height="12" fill="#d97706" stroke="#78350f"/>
    <!-- Windshield -->
    <line x1="86" y1="46" x2="86" y2="162" stroke="#64748b" stroke-width="3" stroke-dasharray="5 3"/>
    <line x1="258" y1="46" x2="258" y2="162" stroke="#64748b" stroke-width="3" stroke-dasharray="5 3"/>
    <text x="270" y="48" font-size="9.5" font-weight="700" fill="#b45309">Tin kuprum + air</text>
    <text x="270" y="64" font-size="9.5" font-weight="700" fill="#dc2626">Termometer</text>
    <text x="270" y="106" font-size="9.5" font-weight="700" fill="#475569">Penghadang angin</text>
    <text x="270" y="138" font-size="9.5" font-weight="700" fill="#0369a1">Pelita berisi alkohol</text>
    <text x="270" y="156" font-size="9.5" font-weight="700" fill="#78350f">Bongkah kayu</text>
  </svg>`;

  const SVG_T5B3_Q5 = `<svg viewBox="0 0 420 175" class="cq-svg" role="img" aria-label="Rajah 5 Perbandingan aras tenaga eksotermik A dan endotermik B">
    <rect width="420" height="175" rx="10" fill="#ffffff"/>
    <!-- A: Exothermic -->
    <text x="106" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">Rajah 5A (Eksotermik)</text>
    <line x1="36" y1="146" x2="36" y2="30" stroke="#0f172a" stroke-width="2"/>
    <polygon points="36,24 31,34 41,34" fill="#0f172a"/>
    <line x1="54" y1="54" x2="146" y2="54" stroke="#dc2626" stroke-width="2.2"/>
    <text x="100" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Bahan / Reactants</text>
    <line x1="100" y1="56" x2="100" y2="118" stroke="#0284c7" stroke-width="1.8"/>
    <polygon points="100,124 95,114 105,114" fill="#0284c7"/>
    <text x="108" y="92" font-size="10.2" font-weight="800" fill="#dc2626">ΔH = −x kJ mol⁻¹</text>
    <line x1="66" y1="126" x2="158" y2="126" stroke="#16a34a" stroke-width="2.2"/>
    <text x="112" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Hasil / Products</text>
    <!-- B: Endothermic -->
    <text x="314" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">Rajah 5B (Endotermik)</text>
    <line x1="234" y1="146" x2="234" y2="30" stroke="#0f172a" stroke-width="2"/>
    <polygon points="234,24 229,34 239,34" fill="#0f172a"/>
    <line x1="252" y1="126" x2="344" y2="126" stroke="#16a34a" stroke-width="2.2"/>
    <text x="298" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Bahan / Reactants</text>
    <line x1="298" y1="124" x2="298" y2="62" stroke="#0284c7" stroke-width="1.8"/>
    <polygon points="298,56 293,66 303,66" fill="#0284c7"/>
    <text x="306" y="92" font-size="10.2" font-weight="800" fill="#0284c7">ΔH = +y kJ mol⁻¹</text>
    <line x1="264" y1="54" x2="356" y2="54" stroke="#dc2626" stroke-width="2.2"/>
    <text x="310" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Hasil / Products</text>
    <text x="210" y="166" text-anchor="middle" font-size="9.5" fill="#475569">Audit: Tanda ΔH bagi Rajah 5B dibetulkan kepada +y kJ mol⁻¹</text>
  </svg>`;

  /* --- MODUL 12 (T5-B4): POLIMER --- */
  const SVG_T5B4_Q1 = `<svg viewBox="0 0 380 185" class="cq-svg" role="img" aria-label="Rajah 1 Eksperimen kekenyalan jalur getah A dan B dengan pemberat 1 kg">
    <rect width="380" height="185" rx="10" fill="#ffffff"/>
    <line x1="48" y1="24" x2="332" y2="24" stroke="#334155" stroke-width="4"/>
    <line x1="190" y1="24" x2="190" y2="168" stroke="#334155" stroke-width="4"/>
    <line x1="154" y1="168" x2="226" y2="168" stroke="#334155" stroke-width="5"/>
    <!-- Rubber A -->
    <rect x="108" y="26" width="12" height="72" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1.4"/>
    <rect x="96" y="98" width="36" height="28" rx="4" fill="#64748b" stroke="#1e293b"/>
    <text x="114" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">1 kg</text>
    <text x="114" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">Getah A</text>
    <!-- Rubber B -->
    <rect x="260" y="26" width="12" height="96" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
    <rect x="248" y="122" width="36" height="28" rx="4" fill="#64748b" stroke="#1e293b"/>
    <text x="266" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">1 kg</text>
    <text x="266" y="166" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Getah B</text>
  </svg>`;

  const SVG_T5B4_Q2 = `<svg viewBox="0 0 420 135" class="cq-svg" role="img" aria-label="Rajah 2.2 Pempolimeran kondensasi bahan A dan bahan B menghasilkan terilena">
    <rect width="420" height="135" rx="10" fill="#ffffff"/>
    <rect x="12" y="28" width="122" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
    <text x="73" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Bahan A</text>
    <text x="73" y="68" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f172a">HO−CH₂−CH₂−OH</text>
    <text x="146" y="62" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">+</text>
    <rect x="158" y="28" width="144" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
    <text x="230" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Bahan B</text>
    <text x="230" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">HOOC−C₆H₄−COOH</text>
    <line x1="306" y1="57" x2="334" y2="57" stroke="#0f172a" stroke-width="2"/>
    <polygon points="340,57 330,51 330,63" fill="#0f172a"/>
    <rect x="342" y="28" width="68" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
    <text x="376" y="53" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">Terilena</text>
    <text x="376" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">+ H₂O</text>
    <text x="210" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">Rajah 2.2 / Diagram 2.2 (Pempolimeran Kondensasi)</text>
  </svg>`;

  const SVG_T5B4_Q2_SCH = `<svg viewBox="0 0 420 120" class="cq-svg" role="img" aria-label="Skema unit berulang polipropena dan terilena">
    <rect width="420" height="120" rx="10" fill="#ffffff"/>
    <rect x="12" y="14" width="180" height="92" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="102" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#0284c7">Polipropena (Tambahan)</text>
    <text x="102" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">−[−CH₂−CH(CH₃)−]ₙ−</text>
    <text x="102" y="90" text-anchor="middle" font-size="9" fill="#475569">n CH₂=CH(CH₃) →</text>
    <rect x="204" y="14" width="204" height="92" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="306" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#16a34a">Terilena (Unit Berulang)</text>
    <text x="306" y="66" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f172a">−[−O−CH₂CH₂−O−CO−C₆H₄−CO−]ₙ−</text>
    <text x="306" y="90" text-anchor="middle" font-size="9" fill="#475569">Pautan ester (−COO−)</text>
  </svg>`;

  const SVG_T5B4_Q3 = `<svg viewBox="0 0 430 145" class="cq-svg" role="img" aria-label="Rajah 3.1 Struktur rantai polimer A termoplastik, B termoset, C elastomer">
    <rect width="430" height="145" rx="10" fill="#ffffff"/>
    <!-- A: Thermoplastic -->
    <rect x="12" y="16" width="128" height="112" rx="8" fill="#f8fafc" stroke="#0284c7" stroke-width="1.5"/>
    <path d="M26 48 Q56 36 86 48 T128 48" fill="none" stroke="#0284c7" stroke-width="2.6"/>
    <path d="M26 76 Q56 64 86 76 T128 76" fill="none" stroke="#0284c7" stroke-width="2.6"/>
    <line x1="68" y1="45" x2="68" y2="60" stroke="#0284c7" stroke-width="2"/>
    <text x="76" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Polimer A</text>
    <!-- B: Thermoset -->
    <rect x="151" y="16" width="128" height="112" rx="8" fill="#f8fafc" stroke="#dc2626" stroke-width="1.5"/>
    <line x1="166" y1="44" x2="264" y2="44" stroke="#dc2626" stroke-width="2.6"/>
    <line x1="166" y1="68" x2="264" y2="68" stroke="#dc2626" stroke-width="2.6"/>
    <line x1="166" y1="92" x2="264" y2="92" stroke="#dc2626" stroke-width="2.6"/>
    <g stroke="#991b1b" stroke-width="2">
      <line x1="184" y1="44" x2="184" y2="68"/><line x1="215" y1="44" x2="215" y2="68"/><line x1="246" y1="44" x2="246" y2="68"/>
      <line x1="198" y1="68" x2="198" y2="92"/><line x1="232" y1="68" x2="232" y2="92"/>
    </g>
    <text x="215" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">Polimer B</text>
    <!-- C: Elastomer -->
    <rect x="290" y="16" width="128" height="112" rx="8" fill="#f8fafc" stroke="#16a34a" stroke-width="1.5"/>
    <path d="M304 46 Q334 34 364 46 T404 46" fill="none" stroke="#16a34a" stroke-width="2.6"/>
    <path d="M304 82 Q334 70 364 82 T404 82" fill="none" stroke="#16a34a" stroke-width="2.6"/>
    <line x1="352" y1="44" x2="352" y2="79" stroke="#f59e0b" stroke-width="2.4"/>
    <text x="354" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">Polimer C</text>
  </svg>`;

  /* --- MODUL 13 (T5-B5): BAHAN KONSUMER & INDUSTRI --- */
  const SVG_T5B5_Q3 = `<svg viewBox="0 0 400 130" class="cq-svg" role="img" aria-label="Rajah 3b Struktur anion sabun bahagian P hidrofobik dan Q hidrofilik">
    <rect width="400" height="130" rx="10" fill="#ffffff"/>
    <polyline points="34,64 58,44 82,64 106,44 130,64 154,44 178,64 202,44 226,64 250,44 274,64" fill="none" stroke="#0f172a" stroke-width="2.6"/>
    <circle cx="304" cy="64" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
    <text x="304" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">COO⁻</text>
    <line x1="34" y1="92" x2="270" y2="92" stroke="#d97706" stroke-width="2"/>
    <text x="152" y="110" text-anchor="middle" font-size="10.8" font-weight="800" fill="#b45309">Bahagian P (Rantai hidrokarbon)</text>
    <line x1="280" y1="96" x2="328" y2="96" stroke="#2563eb" stroke-width="2"/>
    <text x="304" y="112" text-anchor="middle" font-size="10.8" font-weight="800" fill="#1d4ed8">Bahagian Q</text>
    <text x="200" y="24" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">Anion Sabun: CH₃(CH₂)₁₄COO⁻</text>
  </svg>`;

  const SVG_T5B5_Q5_SCH = `<svg viewBox="0 0 380 185" class="cq-svg" role="img" aria-label="Skema susunan radas rawatan air sisa melalui elektro-penggumpalan">
    <rect width="380" height="185" rx="10" fill="#ffffff"/>
    <line x1="176" y1="20" x2="176" y2="40" stroke="#dc2626" stroke-width="2.4"/>
    <line x1="184" y1="25" x2="184" y2="35" stroke="#0f172a" stroke-width="3.2"/>
    <text x="166" y="25" font-size="11" font-weight="800" fill="#dc2626">+</text>
    <text x="190" y="25" font-size="11" font-weight="800" fill="#0f172a">−</text>
    <polyline points="176,30 132,30 132,74" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <polyline points="184,30 228,30 228,74" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M92 80 V154 H268 V80" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="94" y="96" width="172" height="56" fill="#bae6fd"/>
    <rect x="126" y="72" width="12" height="68" fill="#1e293b"/>
    <rect x="222" y="72" width="12" height="68" fill="#1e293b"/>
    <!-- Floc / Sludge -->
    <g fill="#78350f" fill-opacity="0.75">
      <circle cx="152" cy="144" r="5"/><circle cx="176" cy="146" r="6"/><circle cx="204" cy="145" r="5"/>
    </g>
    <text x="82" y="90" text-anchor="end" font-size="9.8" font-weight="700" fill="#dc2626">Anod (Karbon)</text>
    <text x="278" y="90" font-size="9.8" font-weight="700" fill="#0284c7">Katod (Karbon)</text>
    <text x="278" y="114" font-size="9.5" font-weight="700" fill="#0369a1">Air sisa (ion Cu²⁺)</text>
    <text x="278" y="142" font-size="9.5" font-weight="700" fill="#78350f">Flok / Enap cemar</text>
    <text x="180" y="174" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">Skema Elektro-penggumpalan / Electrocoagulation</text>
  </svg>`;

  /* ==================== BANK 27 SOALAN SUBJEKTIF TINGKATAN 5 ==================== */
  window.MIP2025_SUBJ.push(

    /* ==================== MODUL 9 — T5 BAB 1: KESEIMBANGAN REDOKS (8 SOALAN) ==================== */
    {
      id: "mip25-k2-t5-b1-1",
      chapterId: "T5-B1",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 1: Penyesaran Logam Cu & AgNO₃ (Soalan 1)§§Chapter 1: Metal Displacement Cu & AgNO₃ (Q1)",
      intro: "Rajah 1 menunjukkan susunan radas bagi tindak balas penyesaran logam apabila kepingan kuprum direndam dalam larutan argentum nitrat.§§Diagram 1 shows the apparatus set-up for a metal displacement reaction when a copper strip is immersed in silver nitrate solution.",
      svg: SVG_T5B1_Q1,
      parts: [
        {
          id: "mip25-t5b1-1abc",
          label: "(a) Nyatakan logam yang disesarkan. (b) Nyatakan bahan yang dioksidakan dan agen pengoksidaan. (c) Tulis persamaan ion bagi tindak balas ini.§§(a) State the displaced metal. (b) State the oxidised substance and the oxidising agent. (c) Write the ionic equation for this reaction.",
          marks: 4,
          points: [
            "(a) Argentum / Ag (1m)§§(a) Silver / Ag (1m)",
            "(b) Bahan dioksidakan: Kuprum / Cu (1m); Agen pengoksidaan: Ion argentum / Ag⁺ (1m)§§(b) Oxidised substance: Copper / Cu (1m); Oxidising agent: Silver ion / Ag⁺ (1m)",
            "(c) 2Ag⁺ + Cu → 2Ag + Cu²⁺ (1m)"
          ],
          examinerNote: "Pastikan persamaan ion seimbang dari segi bilangan atom dan jumlah cas (+2 di kedua-dua belah).§§Ensure the ionic equation is balanced for both atoms and total charge (+2 on both sides)."
        },
        {
          id: "mip25-t5b1-1de",
          label: "(d) Nyatakan perubahan warna larutan dan sebabnya. (e) Terangkan mengapa kepingan kuprum menjadi semakin nipis berdasarkan nilai E°.§§(d) State the colour change of the solution and explain why. (e) Explain why the copper strip becomes thinner based on E° values.",
          marks: 5,
          points: [
            "(d) Larutan tidak berwarna bertukar menjadi biru (1m) kerana ion kuprum(II), Cu²⁺ terbentuk (1m)§§(d) Colourless solution turns blue (1m) because copper(II) ions, Cu²⁺ are formed (1m)",
            "(e) Nilai E°(Cu²⁺/Cu) = +0.34 V lebih negatif / kurang positif berbanding E°(Ag⁺/Ag) = +0.80 V (1m)§§(e) E°(Cu²⁺/Cu) = +0.34 V is less positive than E°(Ag⁺/Ag) = +0.80 V (1m)",
            "Atom kuprum lebih mudah membebaskan elektron / dioksidakan membentuk ion Cu²⁺: Cu → Cu²⁺ + 2e⁻ (2m) [Nota Audit: Versi BI PDF asal tersilap menulis 'zinc metal' — telah dibetulkan kepada 'copper strip'.]§§Copper atoms release electrons more easily / are oxidised to Cu²⁺ ions: Cu → Cu²⁺ + 2e⁻ (2m) [Audit Note: Original PDF EN mistakenly wrote 'zinc metal' — fixed to 'copper strip'.]"
          ],
          examinerNote: "Bandingkan nilai E° dengan tepat menggunakan istilah 'lebih negatif / kurang positif' dan nyatakan arah pemindahan elektron.§§Compare E° values precisely using 'less positive / more negative' and specify electron loss."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b1-2",
      chapterId: "T5-B1",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 1: Pemindahan Elektron pada Suatu Jarak — Tiub-U (Soalan 2)§§Chapter 1: Electron Transfer at a Distance — U-Tube (Q2)",
      intro: "Rajah 2 menunjukkan pemindahan elektron pada suatu jarak antara larutan ferum(II) sulfat dengan larutan kalium dikromat(VI) berasid.§§Diagram 2 shows electron transfer at a distance between iron(II) sulphate solution and acidified potassium dichromate(VI) solution.",
      svg: SVG_T5B1_Q2,
      parts: [
        {
          id: "mip25-t5b1-2abc",
          label: "(a) Nyatakan maksud tindak balas redoks. (b) Nyatakan bahan yang dioksidakan. (c) Nyatakan arah pengaliran elektron pada litar luar.§§(a) State the meaning of redox reaction. (b) State the oxidised substance. (c) State the direction of electron flow in the external circuit.",
          marks: 3,
          points: [
            "(a) Tindak balas kimia di mana pengoksidaan dan penurunan berlaku secara serentak (1m)§§(a) A chemical reaction where oxidation and reduction occur simultaneously (1m)",
            "(b) Ion ferum(II) / Fe²⁺ (atau larutan ferum(II) sulfat) (1m)§§(b) Iron(II) ion / Fe²⁺ (or iron(II) sulphate solution) (1m)",
            "(c) Dari elektrod X ke elektrod Y melalui litar luar (1m)§§(c) From electrode X to electrode Y through the external circuit (1m)"
          ],
          examinerNote: "Elektron sentiasa mengalir dari agen penurunan (elektrod X / Fe²⁺) ke agen pengoksidaan (elektrod Y / Cr₂O₇²⁻).§§Electrons always flow from the reducing agent (X / Fe²⁺) to the oxidising agent (Y / Cr₂O₇²⁻)."
        },
        {
          id: "mip25-t5b1-2de",
          label: "(d) Bagi K₂Cr₂O₇ berasid: (i) perubahan warna, (ii) jenis tindak balas, (iii) setengah persamaan, (iv) hitung nombor pengoksidaan Cr dalam Cr₂O₇²⁻. (e) Nyatakan pemerhatian pada larutan di X dan ujian kimia untuk mengesahkan ion yang terhasil.§§(d) For acidified K₂Cr₂O₇: (i) colour change, (ii) type of reaction, (iii) half-equation, (iv) calculate oxidation number of Cr in Cr₂O₇²⁻. (e) State observation at X and chemical test to verify the ion formed.",
          marks: 8,
          points: [
            "(d)(i) Jingga bertukar menjadi hijau (1m); (ii) Penurunan / Reduction (1m)§§(d)(i) Orange turns green (1m); (ii) Reduction (1m)",
            "(iii) Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (1m)",
            "(iv) 2x + 7(−2) = −2 → 2x = +12 → x = +6 (2m)",
            "(e) Larutan hijau bertukar menjadi perang (1m). Tambahkan larutan NaOH / NH₃(ak) sehingga berlebihan (1m) → mendakan perang terbentuk dan tidak larut dalam berlebihan (1m)§§(e) Green solution turns brown (1m). Add NaOH / NH₃(aq) until in excess (1m) → brown precipitate insoluble in excess (1m)"
          ],
          examinerNote: "Nombor pengoksidaan wajib ditulis dengan tanda '+' di hadapan (+6, bukan 6 sahaja).§§Oxidation numbers must include the '+' sign (+6, not just 6)."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b1-3",
      chapterId: "T5-B1",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 1: Sel Kimia Piawai Al | Cl₂(g)/Pt & Nilai E°sel (Soalan 3)§§Chapter 1: Standard Chemical Cell Al | Cl₂(g)/Pt & E°cell (Q3)",
      intro: "Rajah 3 menunjukkan susunan radas bagi satu sel kimia yang terdiri daripada setengah sel aluminium dan setengah sel gas klorin pada keadaan piawai.§§Diagram 3 shows a chemical cell made of an aluminium half-cell and a chlorine gas half-cell under standard conditions.",
      svg: SVG_T5B1_Q3,
      parts: [
        {
          id: "mip25-t5b1-3ab",
          label: "(a) Nyatakan dua keadaan piawai bagi sel kimia tersebut. (b)(i) Kenal pasti terminal negatif dan terminal positif. (ii) Tulis setengah persamaan pengoksidaan dan penurunan. (iii) Tulis notasi sel. (iv) Hitung nilai E°sel.§§(a) State two standard conditions for this chemical cell. (b)(i) Identify the negative and positive terminals. (ii) Write the oxidation and reduction half-equations. (iii) Write the cell notation. (iv) Calculate E°cell.",
          marks: 10,
          points: [
            "(a) Kepekatan larutan elektrolit 1.0 mol dm⁻³, tekanan gas 1 atm, suhu 25 °C (298 K), elektrod platinum lengai (mana-mana 2, 2m)§§(a) Electrolyte concentration 1.0 mol dm⁻³, gas pressure 1 atm, temperature 25 °C (298 K), inert platinum electrode (any 2, 2m)",
            "(b)(i) Terminal negatif: Aluminium / Al (1m); Terminal positif: Platinum / Pt (1m)§§(b)(i) Negative terminal: Aluminium / Al (1m); Positive terminal: Platinum / Pt (1m)",
            "(ii) Pengoksidaan: Al → Al³⁺ + 3e⁻ (1m); Penurunan: Cl₂ + 2e⁻ → 2Cl⁻ (1m)§§(ii) Oxidation: Al → Al³⁺ + 3e⁻ (1m); Reduction: Cl₂ + 2e⁻ → 2Cl⁻ (1m)",
            "(iii) Al(p) | Al³⁺(ak, 1.0 mol dm⁻³) || Cl₂(g, 1 atm), Cl⁻(ak, 1.0 mol dm⁻³) | Pt(p) (2m)§§(iii) Al(s) | Al³⁺(aq, 1.0 mol dm⁻³) || Cl₂(g, 1 atm), Cl⁻(aq, 1.0 mol dm⁻³) | Pt(s) (2m)",
            "(iv) E°sel = E°(katod) − E°(anod) = (+1.36) − (−1.66) = +3.02 V (2m)"
          ],
          examinerNote: "Dalam notasi sel, setengah sel pengoksidaan (anod) sentiasa di sebelah KIRI dan koma memisahkan spesis dalam fasa larutan/gas di katod Pt.§§In cell notation, the oxidation half-cell (anode) is always on the LEFT; include Pt(s) at the right end."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b1-4",
      chapterId: "T5-B1",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 1: Gabungan Sel Kimia (Sel A) & Sel Elektrolisis (Sel B) (Soalan 4)§§Chapter 1: Combined Galvanic Cell A & Electrolytic Cell B (Q4)",
      intro: "Rajah 4 menunjukkan Sel A (sel kimia Zn-Ag dengan pasu berliang) yang membekalkan arus elektrik kepada Sel B (elektrolisis HCl dengan elektrod karbon).§§Diagram 4 shows Cell A (Zn-Ag chemical cell with porous pot) supplying electric current to Cell B (electrolysis of HCl with carbon electrodes).",
      svg: SVG_T5B1_Q4,
      parts: [
        {
          id: "mip25-t5b1-4abc",
          label: "(a) Kenal pasti terminal positif bagi Sel A dan anod bagi Sel B. (b) Nyatakan perubahan tenaga dalam Sel A dan Sel B. (c) Nyatakan fungsi pasu berliang dalam Sel A.§§(a) Identify the positive terminal of Cell A and the anode of Cell B. (b) State the energy changes in Cell A and Cell B. (c) State the function of the porous pot in Cell A.",
          marks: 5,
          points: [
            "(a) Terminal positif Sel A: Elektrod argentum (Ag) (1m); Anod Sel B: Elektrod karbon kiri yang disambung ke Ag (1m)§§(a) Positive terminal of Cell A: Silver electrode (Ag) (1m); Anode of Cell B: Left carbon electrode connected to Ag (1m)",
            "(b) Sel A: Tenaga kimia → tenaga elektrik (1m); Sel B: Tenaga elektrik → tenaga kimia (1m)§§(b) Cell A: Chemical energy → electrical energy (1m); Cell B: Electrical energy → chemical energy (1m)",
            "(c) Membenarkan pergerakan ion melaluinya untuk melengkapkan litar (1m)§§(c) Allows ions to move through it to complete the circuit (1m)"
          ],
          examinerNote: "Anod sel elektrolisis (Sel B) sentiasa disambung terus ke terminal POSITIF sel kimia (Sel A).§§The anode of the electrolytic cell (Cell B) is always connected to the POSITIVE terminal of the galvanic cell (Cell A)."
        },
        {
          id: "mip25-t5b1-4d",
          label: "(d) Merujuk Sel A: (i) pemerhatian pada elektrod zink, (ii) setengah persamaan di elektrod zink, (iii) pemerhatian pada elektrod argentum, (iv) setengah persamaan di elektrod argentum.§§(d) Referring to Cell A: (i) observation at zinc electrode, (ii) half-equation at zinc electrode, (iii) observation at silver electrode, (iv) half-equation at silver electrode.",
          marks: 4,
          points: [
            "(i) Elektrod zink menjadi semakin nipis / melarut (1m)§§(i) Zinc electrode becomes thinner / dissolves (1m)",
            "(ii) Zn → Zn²⁺ + 2e⁻ (1m)",
            "(iii) Elektrod argentum menjadi semakin tebal / pepejal kelabu berkilat terenap (1m) [Nota Audit: Teks PDF asal tersilap menulis 'kuprum' walhal Rajah 4 dan skema menggunakan Argentum/Ag — telah dibetulkan.]§§(iii) Silver electrode becomes thicker / shiny grey solid deposited (1m) [Audit Note: Original PDF text wrongly wrote 'copper' while Diagram 4 & scheme use Silver/Ag — fixed.]",
            "(iv) Ag⁺ + e⁻ → Ag (1m)"
          ],
          examinerNote: "Zn lebih elektropositif daripada Ag, maka Zn ialah anod (−) dan Ag ialah katod (+).§§Zn is more electropositive than Ag, so Zn is the anode (−) and Ag is the cathode (+)."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b1-5",
      chapterId: "T5-B1",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 1: Elektrolisis HCl Cair 0.0001 mol dm⁻³ vs CuCl₂ Cair (Soalan 5)§§Chapter 1: Electrolysis of Dilute 0.0001 M HCl vs Dilute CuCl₂ (Q5)",
      intro: "Rajah 5 menunjukkan susunan radas bagi elektrolisis larutan asid hidroklorik cair 0.0001 mol dm⁻³ menggunakan elektrod karbon.§§Diagram 5 shows the apparatus set-up for electrolysis of 0.0001 mol dm⁻³ dilute hydrochloric acid using carbon electrodes.",
      svg: SVG_T5B1_Q5,
      parts: [
        {
          id: "mip25-t5b1-5ab",
          label: "(a) Nyatakan maksud elektrolisis. (b)(i) Elektrod manakah anod? (ii) Namakan hasil pada anod. (iii) Tulis setengah persamaan di anod dan katod. (iv) Huraikan ujian kimia untuk mengesahkan gas di anod.§§(a) State the meaning of electrolysis. (b)(i) Which electrode is the anode? (ii) Name the product at the anode. (iii) Write the half-equations at anode and cathode. (iv) Describe a chemical test to verify the gas at the anode.",
          marks: 7,
          points: [
            "(a) Proses penguraian sesuatu sebatian dalam keadaan lebur atau larutan akueus kepada unsur juzuknya apabila arus elektrik mengalir melaluinya (1m)§§(a) Decomposition of a compound in molten state or aqueous solution into its constituent elements when an electric current flows through it (1m)",
            "(b)(i) Elektrod karbon sebelah kiri (disambung ke terminal positif bateri) (1m)§§(b)(i) Left carbon electrode (connected to positive terminal of battery) (1m)",
            "(ii) Gas oksigen (1m)§§(ii) Oxygen gas (1m)",
            "(iii) Anod: 4OH⁻ → 2H₂O + O₂ + 4e⁻ (1m); Katod: 2H⁺ + 2e⁻ → H₂ (1m)§§(iii) Anode: 4OH⁻ → 2H₂O + O₂ + 4e⁻ (1m); Cathode: 2H⁺ + 2e⁻ → H₂ (1m)",
            "(iv) Masukkan kayu uji berbara ke dalam tabung uji (1m); kayu uji berbara menyala semula (1m) [Nota Audit: Skema BI PDF asal tersilap menulis 'burning wooden splinter' — telah dibetulkan kepada 'glowing wooden splinter'.]§§(iv) Insert a glowing wooden splinter into the test tube (1m); the glowing wooden splinter relights (1m) [Audit Note: Original PDF EN scheme wrongly wrote 'burning wooden splinter' — fixed to 'glowing wooden splinter'.]"
          ],
          examinerNote: "Ingat: O₂ → kayu uji berbara menyala semula; H₂ → kayu uji menyala menghasilkan bunyi 'pop'.§§Remember: O₂ → glowing splinter relights; H₂ → lighted splinter gives 'pop' sound."
        },
        {
          id: "mip25-t5b1-5c",
          label: "(c) Asid hidroklorik digantikan dengan larutan kuprum(II) klorida 0.0001 mol dm⁻³. (i) Namakan hasil di katod. (ii) Terangkan jawapan di (c)(i) berdasarkan nilai E°.§§(c) Hydrochloric acid is replaced with 0.0001 mol dm⁻³ copper(II) chloride solution. (i) Name the product at the cathode. (ii) Explain your answer in (c)(i) based on E° values.",
          marks: 3,
          points: [
            "(i) Logam kuprum / Copper (1m)",
            "(ii) Ion Cu²⁺ dan H⁺ tertarik ke katod. Nilai E°(Cu²⁺/Cu) = +0.34 V lebih positif berbanding E°(H⁺/H₂) = 0.00 V (1m), maka ion Cu²⁺ dipilih untuk dinyahcas membentuk kuprum (1m)§§(ii) Cu²⁺ and H⁺ ions are attracted to the cathode. E°(Cu²⁺/Cu) = +0.34 V is more positive than E°(H⁺/H₂) = 0.00 V (1m), so Cu²⁺ ions are selectively discharged to form copper (1m)"
          ],
          examinerNote: "Di katod (penurunan), kation dengan nilai E° yang LEBIH POSITIF dipilih untuk dinyahcas.§§At the cathode (reduction), the cation with the MORE POSITIVE E° value is selectively discharged."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b1-6",
      chapterId: "T5-B1",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 1: Penyaduran Logam — Kunci Besi dengan Kuprum (Soalan 6)§§Chapter 1: Electroplating — Iron Key with Copper (Q6)",
      intro: "Rajah 6 menunjukkan susunan radas tidak lengkap untuk menyadur sebatang kunci besi dengan logam kuprum.§§Diagram 6 shows an incomplete apparatus set-up to electroplate an iron key with copper metal.",
      svg: SVG_T5B1_Q6,
      parts: [
        {
          id: "mip25-t5b1-6abcdef",
          label: "(a) Bagaimanakah simbol sel kering mesti disambungkan pada Rajah 6? (b) Nyatakan perubahan tenaga. (c) Nyatakan satu tujuan penyaduran. (d) Tulis setengah persamaan di anod dan katod. (e) Ramalkan keamatan warna biru larutan CuSO₄. (f) Cadangkan dua cara mendapatkan saduran yang sekata dan licin.§§(a) How must the dry cell be connected in Diagram 6? (b) State the energy change. (c) State one purpose of electroplating. (d) Write the half-equations at anode and cathode. (e) Predict the intensity of the blue CuSO₄ solution. (f) Suggest two ways to obtain an even, smooth plating.",
          marks: 8,
          points: [
            "(a) Terminal positif (+) disambungkan kepada kepingan kuprum (anod) dan terminal negatif (−) disambungkan kepada kunci besi (katod) (1m)§§(a) Positive terminal (+) connected to copper plate (anode) and negative terminal (−) connected to iron key (cathode) (1m)",
            "(b) Tenaga elektrik → tenaga kimia (1m); (c) Mencegah pengaratan / menjadikan permukaan lebih menarik dan berkilat (1m)§§(b) Electrical → chemical energy (1m); (c) Prevent corrosion / more attractive shiny appearance (1m)",
            "(d) Anod (Cu): Cu → Cu²⁺ + 2e⁻ (1m); Katod (Kunci besi): Cu²⁺ + 2e⁻ → Cu (1m)§§(d) Anode (Cu): Cu → Cu²⁺ + 2e⁻ (1m); Cathode (Iron key): Cu²⁺ + 2e⁻ → Cu (1m)",
            "(e) Keamatan warna biru kekal tidak berubah (kadar pengionan atom Cu di anod sama dengan kadar nyahcas ion Cu²⁺ di katod) (1m)§§(e) Intensity of blue colour remains unchanged (rate of Cu ionisation equals rate of Cu²⁺ discharge) (1m)",
            "(f) Menggunakan arus elektrik kecil / memutarkan kunci besi perlahan-lahan / menggosok kunci dengan kertas pasir sebelum eksperimen (mana-mana 2, 2m)§§(f) Use a small electric current / rotate the key slowly / clean key with sandpaper beforehand (any 2, 2m)"
          ],
          examinerNote: "Objek yang hendak disadur SENTIASA dijadikan KATOD (−) dan logam penyadur dijadikan ANOD (+).§§The object to be plated is ALWAYS the CATHODE (−) and the plating metal is the ANODE (+)."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b1-7",
      chapterId: "T5-B1",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 5,
      topic: "Bab 1: Mekanisme Pengaratan Besi, Perlindungan Logam Korban & Aloi (Soalan 7 — Esei)§§Chapter 1: Rusting Mechanism, Sacrificial Protection & Alloys (Q7 — Essay)",
      intro: "Pelantar minyak luar pesisir dan tin makanan menggunakan kaedah kimia berbeza bagi mencegah pengaratan besi.§§Offshore oil rigs and food cans use different chemical methods to prevent rusting of iron.",
      parts: [
        {
          id: "mip25-t5b1-7ab",
          label: "(a) Terangkan bagaimana kakisan kaki keluli pelantar minyak di dasar laut dicegah menggunakan kaedah logam korban. (5m) (b) Terangkan bagaimana penyaduran stanum (timah) melindungi tin makanan daripada berkarat. (3m)§§(a) Explain how corrosion of offshore oil rig steel legs is prevented using sacrificial metal protection. (5m) (b) Explain how tin plating protects food cans from rusting. (3m)",
          marks: 8,
          points: [
            "(a) Blok logam yang lebih elektropositif daripada besi (seperti magnesium / zink / aluminium) disambungkan kepada kaki keluli (2m)§§(a) Blocks of a metal more electropositive than iron (such as magnesium / zinc / aluminium) are attached to the steel legs (2m)",
            "Logam korban (cth. Mg/Zn) lebih mudah membebaskan elektron / dioksidakan daripada besi (1m): Zn → Zn²⁺ + 2e⁻ (1m)§§The sacrificial metal (e.g. Mg/Zn) loses electrons / is oxidised more easily than iron (1m): Zn → Zn²⁺ + 2e⁻ (1m)",
            "Logam korban terkakis bagi menggantikan besi, sekali gus melindungi struktur keluli (1m)§§The sacrificial metal corrodes instead of iron, protecting the steel structure (1m)",
            "(b) Lapisan stanum membentuk salutan oksida pelindung yang menghalang permukaan besi daripada bersentuhan dengan oksigen dan air (2m). Stanum tidak toksik dan selamat untuk makanan (1m)§§(b) Tin forms a protective oxide layer shielding iron from oxygen and water (2m). Tin is non-toxic and food-safe (1m)"
          ],
          examinerNote: "Berhati-hati: Jika lapisan stanum tercalar, besi akan berkarat LEBIH CEPAT kerana besi lebih elektropositif daripada stanum.§§Note: If tin coating is scratched, iron rusts FASTER because iron is more electropositive than tin."
        },
        {
          id: "mip25-t5b1-7cd",
          label: "(c) Nyatakan syarat pengaratan besi. Dengan gambar rajah berlabel titisan air pada kepingan besi, huraikan mekanisme pengaratan di anod dan katod termasuk perubahan nombor pengoksidaan besi. (8m) (d) Nyatakan dua contoh aloi serta kegunaan hariannya. (4m)§§(c) State the conditions for rusting. With a labelled water-droplet diagram on an iron plate, describe the rusting mechanism at anode and cathode including oxidation number change of iron. (8m) (d) State two alloys and their daily uses. (4m)",
          marks: 12,
          schemeSvg: SVG_T5B1_Q7_SCH,
          points: [
            "(c) Syarat pengaratan: Kehadiran oksigen dan air (1m)§§(c) Conditions for rusting: Presence of oxygen and water (1m)",
            "Rajah berlabel: Kepingan besi + titisan air + anod di tengah + katod di pinggir + arah pengaliran elektron (2m)§§Labelled diagram: Iron plate + water droplet + anode at centre + cathode at edge + electron flow (2m)",
            "Di anod (tengah titisan, kurang O₂): Atom Fe dioksidakan: Fe → Fe²⁺ + 2e⁻ (1m)§§At anode (centre, low O₂): Fe atoms are oxidised: Fe → Fe²⁺ + 2e⁻ (1m)",
            "Di katod (pinggir titisan, kaya O₂): O₂ diturunkan: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (1m)§§At cathode (edge, high O₂): O₂ is reduced: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (1m)",
            "Ion Fe²⁺ bertindak balas dengan OH⁻ membentuk Fe(OH)₂ yang dioksidakan lanjut oleh O₂ kepada karat, Fe₂O₃·xH₂O (2m); nombor pengoksidaan Fe meningkat daripada 0 kepada +3 (1m)§§Fe²⁺ combines with OH⁻ forming Fe(OH)₂ which is further oxidised by O₂ to rust, Fe₂O₃·xH₂O (2m); oxidation number of Fe increases from 0 to +3 (1m)",
            "(d) Contoh: Keluli nirkarat — kutleri/peralatan pembedahan (2m); Duralumin — badan pesawat (2m) [atau gangsa/loyang/piuter]§§(d) Examples: Stainless steel — cutlery/surgical tools (2m); Duralumin — aircraft bodies (2m) [or bronze/brass/pewter]"
          ],
          examinerNote: "Pastikan persamaan penuh di anod, katod, serta formula karat terhidrat Fe₂O₃·xH₂O ditulis lengkap!§§Include anode & cathode half-equations plus the hydrated rust formula Fe₂O₃·xH₂O."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b1-8",
      chapterId: "T5-B1",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 5,
      topic: "Bab 1: Faktor Pemilihan Ion dalam Elektrolisis (Kepekatan, E° & Jenis Elektrod) (Soalan 8 — Esei)§§Chapter 1: Factors Affecting Selective Discharge in Electrolysis (Q8 — Essay)",
      intro: "Rajah 8 menunjukkan elektrolisis larutan kalium klorida pekat 2.0 mol dm⁻³ menggunakan elektrod karbon. Jadual 8 membandingkan Eksperimen I (elektrod kuprum dalam CuSO₄ 0.5 mol dm⁻³) dengan Eksperimen II (elektrod karbon dalam H₂SO₄ 0.0001 mol dm⁻³). [Nota Audit: PDF asal tidak konsisten antara NaCl dan KCl 0.001 M — telah diselaraskan kepada KCl pekat 2.0 mol dm⁻³ agar nyahcas Cl⁻ tepat secara kimia.]§§Diagram 8 shows electrolysis of concentrated 2.0 mol dm⁻³ KCl solution using carbon electrodes. Table 8 compares Experiment I (copper electrodes in 0.5 M CuSO₄) and Experiment II (carbon electrodes in 0.0001 M H₂SO₄).",
      svg: SVG_T5B1_Q8,
      table: {
        headers: ["Eksperimen / Experiment", "Elektrolit / Electrolyte", "Jenis Elektrod / Electrodes"],
        rows: [
          ["I", "Larutan CuSO₄ 0.5 mol dm⁻³", "Elektrod kuprum (aktif) / Copper (active)"],
          ["II", "Larutan H₂SO₄ 0.0001 mol dm⁻³", "Elektrod karbon (lengai) / Carbon (inert)"]
        ]
      },
      parts: [
        {
          id: "mip25-t5b1-8ab",
          label: "(a) Nyatakan faktor pemilihan ion di anod dan katod bagi Rajah 8. (2m) (b) Terangkan proses elektrolisis Rajah 8 meliputi ion tertarik, ion dinyahcas, sebab pemilihan dan setengah persamaan di anod dan katod. (10m)§§(a) State the factors determining selective discharge at anode and cathode in Diagram 8. (2m) (b) Explain the electrolysis in Diagram 8 including ions attracted, ions discharged, reasons and half-equations. (10m)",
          marks: 12,
          points: [
            "(a) Anod: Kepekatan larutan elektrolit (1m); Katod: Nilai keupayaan elektrod piawai, E° (1m)§§(a) Anode: Concentration of electrolyte (1m); Cathode: Standard electrode potential, E° value (1m)",
            "(b) Anod: Ion Cl⁻ dan OH⁻ tertarik (1m). Ion Cl⁻ dipilih untuk dinyahcas (1m) kerana kepekatan ion Cl⁻ jauh lebih tinggi daripada OH⁻ (1m). Setengah persamaan: 2Cl⁻ → Cl₂ + 2e⁻ (1m). Hasil: Gas klorin kuning kehijauan (1m)§§(b) Anode: Cl⁻ and OH⁻ ions attracted (1m). Cl⁻ is discharged (1m) due to higher concentration than OH⁻ (1m). Half-eq: 2Cl⁻ → Cl₂ + 2e⁻ (1m). Product: Greenish-yellow chlorine gas (1m)",
            "Katod: Ion K⁺ dan H⁺ tertarik (1m). Ion H⁺ dipilih untuk dinyahcas (1m) kerana nilai E°(H⁺/H₂) = 0.00 V lebih positif berbanding E°(K⁺/K) = −2.92 V (1m). Setengah persamaan: 2H⁺ + 2e⁻ → H₂ (1m). Hasil: Gas hidrogen tidak berwarna (1m)§§Cathode: K⁺ and H⁺ ions attracted (1m). H⁺ is discharged (1m) as E°(H⁺/H₂) = 0.00 V is more positive than E°(K⁺/K) = −2.92 V (1m). Half-eq: 2H⁺ + 2e⁻ → H₂ (1m). Product: Colourless hydrogen gas (1m)"
          ],
          examinerNote: "Ingat: Faktor kepekatan hanya mempengaruhi pemilihan ANION halida (Cl⁻, Br⁻, I⁻) di anod, BUKAN kation di katod!§§Concentration factor only affects halide ANIONS (Cl⁻, Br⁻, I⁻) at the anode, NEVER cations at the cathode!"
        },
        {
          id: "mip25-t5b1-8cd",
          label: "(c) Berdasarkan Jadual 8, bandingkan hasil di anod serta tulis setengah persamaan anod bagi Eksperimen I dan Eksperimen II. (6m) (d) Tulis setengah persamaan di katod bagi elektrolisis larutan natrium klorida akueus. (2m)§§(c) Based on Table 8, compare the anode products and write the anode half-equations for Exp I and Exp II. (6m) (d) Write the cathode half-equation for electrolysis of aqueous sodium chloride.",
          marks: 8,
          points: [
            "(c) Exp I: Kuprum ialah elektrod aktif — tiada anion dinyahcas; atom Cu di anod mengion membentuk ion Cu²⁺ (anod semakin nipis) (2m): Cu → Cu²⁺ + 2e⁻ (1m)§§(c) Exp I: Copper is an active electrode — no anion discharged; Cu atoms ionise to Cu²⁺ ions (anode thins) (2m): Cu → Cu²⁺ + 2e⁻ (1m)",
            "Exp II: Karbon ialah elektrod lengai — ion OH⁻ dipilih untuk dinyahcas (E° lebih negatif daripada SO₄²⁻) menghasilkan gas oksigen (2m): 4OH⁻ → 2H₂O + O₂ + 4e⁻ (1m)§§Exp II: Carbon is inert — OH⁻ is selectively discharged producing oxygen gas (2m): 4OH⁻ → 2H₂O + O₂ + 4e⁻ (1m)",
            "(d) 2H⁺ + 2e⁻ → H₂ (2m)"
          ],
          examinerNote: "Tiga faktor utama elektrolisis KSSM: (1) Nilai E°, (2) Kepekatan larutan (halida), (3) Jenis elektrod (aktif vs lengai).§§Three KSSM electrolysis factors: (1) E° value, (2) Concentration (halides), (3) Type of electrode (active vs inert)."
        }
      ]
    },

    /* ==================== MODUL 10 — T5 BAB 2: SEBATIAN KARBON (6 SOALAN) ==================== */
    {
      id: "mip25-k2-t5-b2-1",
      chapterId: "T5-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 2: Penyulingan Berperingkat Petroleum & Peretakan (Soalan 1)§§Chapter 2: Fractional Distillation of Petroleum & Cracking (Q1)",
      intro: "Rajah 1.1 menunjukkan menara penyulingan berperingkat minyak mentah di kilang penapisan, manakala Rajah 1.2 menunjukkan kondenser Liebig di makmal.§§Diagram 1.1 shows a crude oil fractional distillation column, while Diagram 1.2 shows a laboratory Liebig condenser.",
      svg: SVG_T5B2_Q1,
      parts: [
        {
          id: "mip25-t5b2-1abcd",
          label: "(a) Namakan proses dalam Rajah 1.1. (b) Nyatakan satu sifat fizik pecahan yang dikumpulkan di bahagian atas menara. (c) Pada Rajah 1.2, nyatakan bahagian manakah 'Air masuk' dan 'Air keluar'. (d) Peretakan heptana (C₇H₁₆) menghasilkan etena dan pentana. Tulis persamaan kimia seimbang.§§(a) Name the process in Diagram 1.1. (b) State one physical property of fractions collected at the top. (c) In Diagram 1.2, state where 'Water in' and 'Water out' belong. (d) Cracking of heptane (C₇H₁₆) produces ethene and pentane. Write the balanced chemical equation.",
          marks: 6,
          points: [
            "(a) Penyulingan berperingkat / Fractional distillation (1m)",
            "(b) Takat didih rendah / mudah terbakar / kurang likat / warna lebih cerah (mana-mana 1, 1m)§§(b) Low boiling point / easily flammable / less viscous / lighter colour (any 1, 1m)",
            "(c) Air masuk: Salur bahagian BAWAH (1m); Air keluar: Salur bahagian ATAS (1m) — memastikan penyejukan penuh kondenser§§(c) Water in: BOTTOM inlet (1m); Water out: TOP outlet (1m) — ensures complete cooling",
            "(d) C₇H₁₆ → C₂H₄ + C₅H₁₂ (formula betul 1m + seimbang 1m)"
          ],
          examinerNote: "Dalam peretakan, jumlah atom C dan H di sebelah kanan mesti sama dengan alkana rantai panjang asal (2+5=7 C; 4+12=16 H).§§In cracking, total C and H atoms on the right must equal the original long-chain alkane."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b2-2",
      chapterId: "T5-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 2: Penghidratan Butena, Isomer Alkohol & Pengoksidaan (Soalan 2)§§Chapter 2: Hydration of Butene, Alcohol Isomers & Oxidation (Q2)",
      intro: "Rajah 2 menunjukkan penukaran butena kepada alkohol Q melalui proses penghidratan. [Nota Audit: Rajah 2 dalam PDF asal tersilap melabel 'Pendehidratan / Dehydration' — telah dibetulkan kepada Penghidratan / Hydration.]§§Diagram 2 shows the conversion of butene to alcohol Q via hydration. [Audit Note: Original PDF Diagram 2 wrongly labelled 'Dehydration' — fixed to Hydration.]",
      svg: SVG_T5B2_Q2,
      parts: [
        {
          id: "mip25-t5b2-2a",
          label: "(a) Bagi Alkohol Q: (i) tulis formula am, (ii) tulis formula molekul, (iii) lukis dan namakan dua isomer Q, (iv) nyatakan satu sifat fizik Q.§§(a) For Alcohol Q: (i) write the general formula, (ii) write the molecular formula, (iii) draw and name two isomers of Q, (iv) state one physical property of Q.",
          marks: 5,
          schemeSvg: SVG_T5B2_Q2_SCH,
          points: [
            "(i) CₙH₂ₙ₊₁OH, n = 1, 2, 3... (1m); (ii) C₄H₉OH (1m)",
            "(iii) Mana-mana 2 isomer lengkap dengan nama IUPAC: butan-1-ol, butan-2-ol, 2-metilpropan-1-ol atau 2-metilpropan-2-ol (2m)§§(iii) Any 2 isomers with IUPAC names: butan-1-ol, butan-2-ol, 2-methylpropan-1-ol or 2-methylpropan-2-ol (2m)",
            "(iv) Cecair tidak berwarna pada suhu bilik / mudah meruap / larut sedikit dalam air (1m)§§(iv) Colourless liquid at room temperature / volatile / slightly soluble in water (1m)"
          ],
          examinerNote: "Pastikan setiap atom karbon mempunyai tepat 4 ikatan kovalen dan kumpulan −OH ditunjukkan jelas!§§Ensure every carbon atom has exactly 4 covalent bonds and the −OH group is clearly drawn!"
        },
        {
          id: "mip25-t5b2-2b",
          label: "(b) Alkohol Q (butan-1-ol) dipanaskan dengan larutan kalium manganat(VII) berasid membentuk sebatian R. (i) Namakan sebatian R dan tulis formulanya. (ii) Tulis persamaan kimia pengoksidaan Q kepada R.§§(b) Alcohol Q (butan-1-ol) is heated with acidified potassium manganate(VII) solution to form compound R. (i) Name compound R and write its formula. (ii) Write the chemical equation for oxidation of Q to R.",
          marks: 3,
          points: [
            "(i) Asid butanoik / Butanoic acid, C₃H₇COOH (CH₃CH₂CH₂COOH) (1m)",
            "(ii) C₄H₉OH + 2[O] → C₃H₇COOH + H₂O (formula betul 1m + seimbang 1m)"
          ],
          examinerNote: "Pengoksidaan alkohol primer memerlukan 2[O] dan sentiasa menghasilkan asid karboksilik + air (H₂O).§§Oxidation of primary alcohol requires 2[O] and always yields carboxylic acid + water (H₂O)."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b2-3",
      chapterId: "T5-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 2: Penapaian Glukosa, Pengoksidaan & Pengesteran (Soalan 3)§§Chapter 2: Fermentation of Glucose, Oxidation & Esterification (Q3)",
      intro: "Rajah 3 menunjukkan carta alir penghasilan bahan P daripada glukosa dan seterusnya pengoksidaan kepada asid etanoik.§§Diagram 3 shows a flowchart for producing substance P from glucose and its subsequent oxidation to ethanoic acid.",
      svg: SVG_T5B2_Q3,
      parts: [
        {
          id: "mip25-t5b2-3ab",
          label: "(a)(i) Namakan proses penghasilan P dan namakan bahan P. (ii) Tulis persamaan kimia penghasilan P. (iii) Nyatakan satu sifat fizik P. (b) Asid butanoik dipanaskan dengan metanol bermangkin asid sulfurik pekat: (i) namakan tindak balas, (ii) nyatakan pemerhatian apabila campuran dituang ke dalam air, (iii) lukis formula struktur metil butanoat.§§(a)(i) Name the process producing P and name P. (ii) Write the chemical equation for producing P. (iii) State one physical property of P. (b) Butanoic acid is heated with methanol using conc. H₂SO₄: (i) name the reaction, (ii) state observation when poured into water, (iii) draw structural formula of methyl butanoate.",
          marks: 10,
          schemeSvg: SVG_T5B2_Q3_SCH,
          points: [
            "(a)(i) Penapaian / Fermentation (1m); P = Etanol / Ethanol (1m)",
            "(ii) C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (2m)",
            "(iii) Cecair tidak berwarna / larut dalam air / mudah meruap (1m)§§(iii) Colourless liquid / soluble in water / volatile (1m)",
            "(b)(i) Pengesteran / Esterification (1m)",
            "(ii) Dua lapisan cecair tidak berwarna terbentuk (lapisan ester terapung di atas air kerana tidak larut dalam air) + bau wangi buah-buahan (2m)§§(ii) Two colourless liquid layers formed (ester floats on water as it is insoluble) + sweet fruity smell (2m)",
            "(iii) Formula struktur metil butanoat: CH₃−CH₂−CH₂−C(=O)−O−CH₃ (2m)"
          ],
          examinerNote: "Nama ester = [bahagian alkohol: metil] + [bahagian asid karboksilik: butanoat].§§Ester name = [alcohol part: methyl] + [carboxylic acid part: butanoate]."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b2-4",
      chapterId: "T5-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 5,
      topic: "Bab 2: Isomer Hidrokarbon, Ujian Air Bromin, Peratus Karbon & Penghidrogenan (Soalan 4 — Esei)§§Chapter 2: Hydrocarbon Isomers, Bromine Water Test, % Carbon & Hydrogenation (Q4 — Essay)",
      intro: "Rajah 4 menunjukkan formula struktur bagi lima hidrokarbon A, B, C, D dan E. Jadual 4 menunjukkan empat sebatian karbon W (C₄H₁₀), X (C₄H₈), Y (C₃H₇COOH) dan Z (C₄H₉OH).§§Diagram 4 shows five hydrocarbons A–E. Table 4 shows four carbon compounds W (C₄H₁₀), X (C₄H₈), Y (C₃H₇COOH) and Z (C₄H₉OH).",
      svg: SVG_T5B2_Q4,
      table: {
        headers: ["Sebatian / Compound", "W", "X", "Y", "Z"],
        rows: [
          ["Formula Molekul", "C₄H₁₀", "C₄H₈", "C₃H₇COOH", "C₄H₉OH"]
        ]
      },
      parts: [
        {
          id: "mip25-t5b2-4a",
          label: "(a)(i) Kenal pasti tiga hidrokarbon yang merupakan isomer antara satu sama lain dalam Rajah 4 dan namakan mengikut IUPAC. (3m) (ii) Huraikan ujian kimia untuk membezakan A dan E. (3m)§§(a)(i) Identify three hydrocarbons that are isomers of each other in Diagram 4 and give their IUPAC names. (3m) (ii) Describe a chemical test to distinguish A and E. (3m)",
          marks: 6,
          points: [
            "(i) B: 2-metilprop-1-ena (1m); D: but-1-ena (1m); E: but-2-ena (1m) — semuanya mempunyai formula molekul sama C₄H₈§§(i) B: 2-methylprop-1-ene (1m); D: but-1-ene (1m); E: but-2-ene (1m) — all share molecular formula C₄H₈",
            "(ii) Tambahkan beberapa titik air bromin (perang) ke dalam tabung uji berasingan berisi A dan E dan goncangkan (1m)§§(ii) Add a few drops of brown bromine water to separate test tubes containing A and E and shake (1m)",
            "Sebatian E (alkena) menyahwarnakan warna perang air bromin menjadi tidak berwarna (1m); Sebatian A (alkana) tidak mengubah warna perang air bromin (1m)§§Compound E (alkene) decolourises brown bromine water to colourless (1m); Compound A (alkane) causes no change (1m)"
          ],
          examinerNote: "C bukan isomer kepada B/D/E kerana C mempunyai 5 atom karbon (C₅H₁₀), manakala A ialah C₄H₁₀.§§C is not an isomer of B/D/E as it has 5 carbons (C₅H₁₀), while A is C₄H₁₀."
        },
        {
          id: "mip25-t5b2-4bc",
          label: "(b)(i) Nyatakan siri homolog dan kumpulan berfungsi bagi W, Y dan Z. (6m) (ii) Hitung peratus karbon mengikut jisim bagi W dan X, dan nyatakan manakah menghasilkan lebih banyak jelaga. (4m) (iii) Tulis persamaan pembakaran lengkap X. (2m) (c) Nyatakan keadaan untuk menukarkan X kepada W melalui penghidrogenan. (2m)§§(b)(i) State homologous series and functional group of W, Y and Z. (6m) (ii) Calculate % carbon by mass in W and X, and state which produces more soot. (4m) (iii) Write complete combustion equation of X. (2m) (c) State conditions to convert X to W by hydrogenation. (2m)",
          marks: 14,
          points: [
            "(b)(i) W: Alkana — ikatan kovalen tunggal C−C (2m); Y: Asid karboksilik — kumpulan karboksil, −COOH (2m); Z: Alkohol — kumpulan hidroksil, −OH (2m)§§(b)(i) W: Alkane — single C−C bond (2m); Y: Carboxylic acid — carboxyl group, −COOH (2m); Z: Alcohol — hydroxyl group, −OH (2m)",
            "(ii) %C dalam W (C₄H₁₀, JMR=58) = (48/58) × 100% = 82.76% (1m); %C dalam X (C₄H₈, JMR=56) = (48/56) × 100% = 85.71% (1m)§§(ii) %C in W (C₄H₁₀, RMM=58) = 82.76% (1m); %C in X (C₄H₈, RMM=56) = 85.71% (1m)",
            "X (butena) menghasilkan nyalaan lebih berjelaga kerana peratus karbon mengikut jisim lebih tinggi daripada W (2m)§§X (butene) produces a sootier flame because its percentage of carbon by mass is higher than W (2m)",
            "(iii) C₄H₈ + 6O₂ → 4CO₂ + 4H₂O (2m)",
            "(c) Mangkin nikel (atau platinum) (1m) pada suhu 180 °C (1m)§§(c) Nickel (or platinum) catalyst (1m) at 180 °C (1m)"
          ],
          examinerNote: "Semasa membandingkan kejelagaan, WAJIB tunjukkan pengiraan % karbon mengikut jisim bagi kedua-dua bahan.§§When comparing sootiness, ALWAYS show % carbon by mass calculations for both compounds."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b2-5",
      chapterId: "T5-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 5,
      topic: "Bab 2: Penukaran Glukosa → Etanol → Etena / Asid Etanoik & Stoikiometri (Soalan 5 — Esei)§§Chapter 2: Glucose → Ethanol → Ethene / Ethanoic Acid & Stoichiometry (Q5 — Essay)",
      intro: "Rajah 5 menunjukkan siri tindak balas bermula daripada penapaian glukosa menghasilkan sebatian P, diikuti pengoksidaan kepada R dan pendehidratan kepada gas Q.§§Diagram 5 shows a reaction series starting from fermentation of glucose to compound P, followed by oxidation to R and dehydration to gas Q.",
      svg: SVG_T5B2_Q5,
      parts: [
        {
          id: "mip25-t5b2-5a",
          label: "(a)(i) Namakan Tindak balas I. Nyatakan formula am, formula molekul dan formula struktur bagi P, Q dan R. (10m) (ii) 7.0 g gas Q dibakar lengkap dalam oksigen berlebihan. Hitung isi padu gas CO₂ terbebas pada keadaan bilik. [JAR: C=12, H=1; Vm = 24 dm³ mol⁻¹] (5m)§§(a)(i) Name Reaction I. State general formula, molecular formula and structural formula for P, Q and R. (10m) (ii) 7.0 g of gas Q is burnt completely in excess oxygen. Calculate volume of CO₂ released at room conditions. (5m)",
          marks: 15,
          points: [
            "(a)(i) Tindak balas I: Pengoksidaan / Oxidation (1m) [Nota Audit: Skema PDF asal menyenaraikan nama siri homolog sebagai 'formula am' — telah dibetulkan kepada formula am tepat.]§§(a)(i) Reaction I: Oxidation (1m) [Audit Note: Original PDF scheme listed series names instead of general formulae — corrected.]",
            "P (Etanol): Formula am CₙH₂ₙ₊₁OH, formula molekul C₂H₅OH, struktur CH₃−CH₂−OH (3m)§§P (Ethanol): General CₙH₂ₙ₊₁OH, molecular C₂H₅OH, structural CH₃−CH₂−OH (3m)",
            "Q (Etena): Formula am CₙH₂ₙ, formula molekul C₂H₄, struktur CH₂=CH₂ (3m)§§Q (Ethene): General CₙH₂ₙ, molecular C₂H₄, structural CH₂=CH₂ (3m)",
            "R (Asid etanoik): Formula am CₙH₂ₙ₊₁COOH, formula molekul CH₃COOH, struktur CH₃−C(=O)−OH (3m)§§R (Ethanoic acid): General CₙH₂ₙ₊₁COOH, molecular CH₃COOH, structural CH₃−C(=O)−OH (3m)",
            "(ii) C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (2m); Bil. mol C₂H₄ = 7.0 / 28 = 0.25 mol (1m); Bil. mol CO₂ = 2 × 0.25 = 0.50 mol (1m); Isi padu CO₂ = 0.50 × 24 = 12.0 dm³ (1m)§§(ii) C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (2m); Moles C₂H₄ = 7.0 / 28 = 0.25 mol (1m); Moles CO₂ = 0.50 mol (1m); Volume CO₂ = 0.50 × 24 = 12.0 dm³ (1m)"
          ],
          examinerNote: "JMR C₂H₄ = 2(12) + 4(1) = 28 g mol⁻¹. Jangan lupa nisbah mol 1 C₂H₄ : 2 CO₂!§§RMM of C₂H₄ = 28 g mol⁻¹. Don't forget the 1 C₂H₄ : 2 CO₂ mole ratio!"
        },
        {
          id: "mip25-t5b2-5b",
          label: "(b)(i) Lukis gambar rajah berlabel susunan radas bagi pendehidratan P kepada gas Q. (2m) (ii) Tulis persamaan kimia Tindak balas I dan nyatakan satu agen pengoksidaan alternatif bagi KMnO₄ berasid. (3m)§§(b)(i) Draw a labelled apparatus diagram for dehydration of P to gas Q. (2m) (ii) Write the chemical equation for Reaction I and state an alternative oxidising agent to acidified KMnO₄. (3m)",
          marks: 5,
          schemeSvg: SVG_T5B2_Q5_SCH,
          points: [
            "(i) Rajah berfungsi: Tabung didih mengandungi wul kaca direndam etanol + serpihan porselin (dipanaskan) + salur penghantar ke besen air mengumpul GAS ETENA (2m) [Nota Audit: Skema PDF asal tersilap melabel gas terkumpul sebagai 'Etanol' — dibetulkan kepada Gas etena.]§§(i) Functional diagram: Boiling tube with glass wool soaked in ethanol + porcelain chips (heated) + delivery tube collecting ETHENE GAS over water (2m) [Audit Note: Original PDF scheme wrongly labelled collected gas as 'Ethanol' — fixed to Ethene gas.]",
            "(ii) C₂H₅OH + 2[O] → CH₃COOH + H₂O (2m); Agen alternatif: Larutan kalium dikromat(VI) berasid, K₂Cr₂O₇/H⁺ (1m)§§(ii) C₂H₅OH + 2[O] → CH₃COOH + H₂O (2m); Alternative agent: Acidified potassium dichromate(VI) solution (1m)"
          ],
          examinerNote: "Serpihan porselin (Al₂O₃) bertindak sebagai mangkin pendehidratan dan mesti dipanaskan kuat!§§Porcelain chips (Al₂O₃) act as the dehydration catalyst and must be heated strongly!"
        }
      ]
    },
    {
      id: "mip25-k2-t5-b2-6",
      chapterId: "T5-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 5,
      topic: "Bab 2: Formula Empirik, Stoikiometri Pembakaran Butena & Penyediaan Ester (Soalan 6 — Esei)§§Chapter 2: Empirical Formula, Butene Combustion & Ester Preparation (Q6 — Essay)",
      intro: "Hidrokarbon tepu L mempunyai formula empirik C₂H₅ dan jisim molekul relatif 58. Hidrokarbon tak tepu K mempunyai bilangan atom karbon yang sama dengan L.§§Saturated hydrocarbon L has an empirical formula of C₂H₅ and relative molecular mass of 58. Unsaturated hydrocarbon K has the same number of carbon atoms as L.",
      parts: [
        {
          id: "mip25-t5b2-6ab",
          label: "(a)(i) Nyatakan maksud formula empirik dan tentukan formula molekul L. (2m) (ii) Nyatakan formula molekul ahli berturutan M dan satu sifat kimianya. (2m) (b)(i) Huraikan ujian kimia membezakan K dan L. (2m) (ii) 28 g hidrokarbon K dibakar lengkap dalam oksigen. Hitung isi padu gas CO₂ pada keadaan bilik. [JAR: C=12, H=1; Vm = 24 dm³] (4m)§§(a)(i) State the meaning of empirical formula and determine molecular formula of L. (2m) (ii) State molecular formula of consecutive member M and one chemical property. (2m) (b)(i) Describe a chemical test to distinguish K and L. (2m) (ii) 28 g of K is burnt completely in oxygen. Calculate volume of CO₂ at room conditions. (4m)",
          marks: 10,
          points: [
            "(a)(i) Formula empirik ialah formula kimia yang menunjukkan nisbah paling ringkas bilangan atom setiap unsur dalam suatu sebatian (1m). (2×12 + 5×1)n = 58 → 29n = 58 → n = 2 → Formula molekul L = C₄H₁₀ (1m)§§(a)(i) Empirical formula shows the simplest whole-number ratio of atoms of each element in a compound (1m). 29n = 58 → n = 2 → Molecular formula of L = C₄H₁₀ (1m)",
            "(ii) M = C₃H₈ atau C₅H₁₂ (1m); sifat kimia: mengalami pembakaran / penukargantian dengan halogen di bawah cahaya UV (1m)§§(ii) M = C₃H₈ or C₅H₁₂ (1m); chemical property: undergoes combustion / substitution with halogens under UV light (1m)",
            "(b)(i) Goncangkan K dan L secara berasingan dengan air bromin (1m). K (C₄H₈) menyahwarnakan air bromin perang manakala L (C₄H₁₀) tiada perubahan (1m)§§(b)(i) Shake K and L separately with bromine water (1m). K (C₄H₈) decolourises brown bromine water while L (C₄H₁₀) shows no change (1m)",
            "(ii) K ialah C₄H₈ (JMR = 56). C₄H₈ + 6O₂ → 4CO₂ + 4H₂O (1m). Bil. mol K = 28 / 56 = 0.50 mol (1m). Bil. mol CO₂ = 4 × 0.50 = 2.0 mol (1m). Isi padu CO₂ = 2.0 × 24 = 48.0 dm³ (1m) [Nota Audit: Skema PDF asal tersilap menggunakan C₂H₄ dan mendapat 24 dm³ — telah dibetulkan tepat kepada C₄H₈ → 48.0 dm³!]§§(ii) K is C₄H₈ (RMM = 56). C₄H₈ + 6O₂ → 4CO₂ + 4H₂O (1m). Moles K = 28/56 = 0.50 mol (1m). Moles CO₂ = 2.0 mol (1m). Volume CO₂ = 2.0 × 24 = 48.0 dm³ (1m) [Audit Note: Original PDF scheme wrongly used C₂H₄ giving 24 dm³ — corrected to C₄H₈ → 48.0 dm³!]"
          ],
          examinerNote: "Audit kritikal: L ialah butana (C₄H₁₀), maka hidrokarbon tak tepu K dengan bilangan C sama ialah butena (C₄H₈, JMR 56), menghasilkan 4 mol CO₂ per mol K!§§Critical audit: L is C₄H₁₀, so K is C₄H₈ (RMM 56), yielding 4 mol CO₂ per mol K!"
        },
        {
          id: "mip25-t5b2-6c",
          label: "(c) Huraikan eksperimen makmal untuk menyediakan ester A daripada asid etanoik (CH₃COOH) dan propan-1-ol (C₃H₇OH). Sertakan prosedur, pemerhatian, persamaan kimia dan nama IUPAC ester A. (10m)§§(c) Describe a laboratory experiment to prepare ester A from ethanoic acid (CH₃COOH) and propan-1-ol (C₃H₇OH). Include procedure, observations, chemical equation and IUPAC name of ester A. (10m)",
          marks: 10,
          points: [
            "Prosedur: Sukat 2 cm³ asid etanoik glasial dan 2 cm³ propan-1-ol ke dalam tabung didih (2m). Tambahkan beberapa titik asid sulfurik pekat perlahan-lahan sebagai mangkin (1m)§§Procedure: Measure 2 cm³ glacial ethanoic acid and 2 cm³ propan-1-ol into a boiling tube (2m). Add a few drops of conc. H₂SO₄ slowly as catalyst (1m)",
            "Panaskan campuran secara perlahan di atas nyalaan kecil / kukus air selama 2–3 minit (1m). Tuangkan campuran ke dalam bikar berisi air sejuk (1m)§§Heat mixture gently over a small flame / water bath for 2–3 minutes (1m). Pour mixture into a beaker of cold water (1m)",
            "Pemerhatian: Bau wangi buah-buahan terhasil (1m) dan lapisan cecair berminyak tidak berwarna terapung di permukaan air (1m)§§Observations: Sweet fruity smell detected (1m) and colourless oily layer floats on water (1m)",
            "Persamaan kimia: CH₃COOH + C₃H₇OH → CH₃COOC₃H₇ + H₂O (2m) [Nota Audit: Skema PDF asal tersilap formula 'C₃H₅OH + C₂H₅COOH → C₂H₅COOC₂H₅' — telah dibetulkan sepenuhnya.]§§Chemical equation: CH₃COOH + C₃H₇OH → CH₃COOC₃H₇ + H₂O (2m) [Audit Note: Original PDF scheme had garbled formula — fully corrected.]",
            "Nama IUPAC ester A: Propil etanoat / Propyl ethanoate (1m)"
          ],
          examinerNote: "Asid sulfurik pekat bertindak sebagai mangkin dan agen pendehidratan; tuang ke dalam air untuk mengasingkan ester yang tidak larut.§§Conc. H₂SO₄ acts as catalyst; pouring into water separates the insoluble ester layer."
        }
      ]
    },

    /* ==================== MODUL 11 — T5 BAB 3: TERMOKIMIA (5 SOALAN) ==================== */
    {
      id: "mip25-k2-t5-b3-1",
      chapterId: "T5-B3",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 3: Haba Pembakaran Metanol & Pengiraan Suhu (Soalan 1)§§Chapter 3: Heat of Combustion of Methanol & Temperature Rise (Q1)",
      intro: "Rajah 1 menunjukkan gambar rajah aras tenaga bagi pembakaran lengkap metanol, CH₃OH. [Nota Audit: Persamaan PDF asal 'CO₂ + H₂O' tidak seimbang — telah dibetulkan kepada 'CO₂ + 2H₂O'.]§§Diagram 1 shows the energy level diagram for complete combustion of methanol, CH₃OH. [Audit Note: Original PDF equation 'CO₂ + H₂O' was unbalanced — fixed to 'CO₂ + 2H₂O'.]",
      svg: SVG_T5B3_Q1,
      parts: [
        {
          id: "mip25-t5b3-1abc",
          label: "(a) Nyatakan maksud haba tindak balas. (b) Nyatakan jenis tindak balas berdasarkan Rajah 1. (c) 2.56 g metanol dibakar lengkap untuk memanaskan 500 cm³ air. Hitung (i) haba yang dibebaskan, (ii) perubahan suhu air. [JAR: C=12, H=1, O=16; c = 4.2 J g⁻¹ °C⁻¹]§§(a) State the meaning of heat of reaction. (b) State the type of reaction from Diagram 1. (c) 2.56 g of methanol is completely burnt to heat 500 cm³ of water. Calculate (i) heat released, (ii) temperature change of water.",
          marks: 6,
          points: [
            "(a) Perubahan haba apabila satu mol bahan bertindak balas atau satu mol hasil terbentuk (1m)§§(a) Heat change when one mole of reactant reacts or one mole of product is formed (1m)",
            "(b) Tindak balas eksotermik / Exothermic reaction (1m)",
            "(c)(i) JMR CH₃OH = 32; Bil. mol = 2.56 / 32 = 0.08 mol (1m); Haba dibebaskan = 0.08 × 728 = 58.24 kJ (58 240 J) (1m)§§(c)(i) RMM CH₃OH = 32; Moles = 2.56/32 = 0.08 mol (1m); Heat released = 0.08 × 728 = 58.24 kJ (58 240 J) (1m)",
            "(ii) Q = mcθ → 58 240 = 500 × 4.2 × θ (1m) → θ = 58 240 / 2100 = 27.7 °C (1m)"
          ],
          examinerNote: "Tukar kJ kepada J (×1000) sebelum memasukkan ke dalam rumus Q = mcθ!§§Always convert kJ to J (×1000) before substituting into Q = mcθ!"
        }
      ]
    },
    {
      id: "mip25-k2-t5-b3-2",
      chapterId: "T5-B3",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 3: Haba Peneutralan Asid Kuat & Alkali Kuat (Soalan 2)§§Chapter 3: Heat of Neutralisation — Strong Acid & Strong Alkali (Q2)",
      intro: "Jadual 2.1 menunjukkan keputusan eksperimen peneutralan antara 25 cm³ asid X 1.0 mol dm⁻³ dengan 25 cm³ alkali Y 1.0 mol dm⁻³ menghasilkan larutan NaCl dan air.§§Table 2.1 shows experimental results for neutralisation between 25 cm³ of 1.0 M acid X and 25 cm³ of 1.0 M alkali Y producing NaCl solution and water.",
      table: {
        headers: ["Parameter", "Nilai / Value"],
        rows: [
          ["Suhu awal purata / Initial average temperature", "29.0 °C"],
          ["Suhu tertinggi campuran / Highest temperature", "35.0 °C"],
          ["Hasil tindak balas / Products", "NaCl(ak) + H₂O(ce)"]
        ]
      },
      parts: [
        {
          id: "mip25-t5b3-2ab",
          label: "(a)(i) Nyatakan maksud haba peneutralan. (ii) Kenal pasti asid X dan alkali Y. (iii) Hitung haba peneutralan bagi tindak balas ini. (b) Lukis gambar rajah aras tenaga bagi tindak balas ini.§§(a)(i) State the meaning of heat of neutralisation. (ii) Identify acid X and alkali Y. (iii) Calculate the heat of neutralisation. (b) Draw the energy level diagram for this reaction.",
          marks: 8,
          schemeSvg: SVG_T5B3_Q2_SCH,
          points: [
            "(a)(i) Perubahan haba apabila 1 mol air terbentuk daripada tindak balas peneutralan antara asid dan alkali (1m)§§(a)(i) Heat change when 1 mol of water is formed from the reaction between an acid and an alkali (1m)",
            "(ii) Asid X: Asid hidroklorik / HCl (1m); Alkali Y: Natrium hidroksida / NaOH (1m)§§(ii) Acid X: Hydrochloric acid / HCl (1m); Alkali Y: Sodium hydroxide / NaOH (1m)",
            "(iii) θ = 35.0 − 29.0 = 6.0 °C; Q = (25 + 25) × 4.2 × 6.0 = 1260 J = 1.26 kJ (1m); Bil. mol H₂O = (1.0 × 25)/1000 = 0.025 mol (1m); ΔH = −(1.26 / 0.025) = −50.4 kJ mol⁻¹ (1m)",
            "(b) Gambar rajah aras tenaga eksotermik: paksi Tenaga menegak, aras bahan (HCl + NaOH) lebih tinggi daripada aras hasil (NaCl + H₂O), anak panah ke bawah, ΔH = −50.4 kJ mol⁻¹ (2m)§§(b) Exothermic energy level diagram: vertical Energy axis, reactants higher than products, downward arrow, ΔH = −50.4 kJ mol⁻¹ (2m)"
          ],
          examinerNote: "Pastikan tanda negatif (−) dan unit kJ mol⁻¹ ditulis lengkap pada nilai ΔH!§§Always include the negative sign (−) and unit kJ mol⁻¹ for exothermic ΔH!"
        }
      ]
    },
    {
      id: "mip25-k2-t5-b3-3",
      chapterId: "T5-B3",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 3: Peneutralan HNO₃ vs H₂SO₄ & Aras Tenaga CaCl₂ (Soalan 3)§§Chapter 3: Neutralisation HNO₃ vs H₂SO₄ & CaCl₂ Energy Level (Q3)",
      intro: "Rajah 3 menunjukkan tindak balas antara 25 cm³ asid nitrik 1.0 mol dm⁻³ dengan 25 cm³ larutan natrium hidroksida 1.0 mol dm⁻³ di dalam cawan polistirena. Suhu meningkat daripada 28.0 °C kepada 34.0 °C.§§Diagram 3 shows the reaction between 25 cm³ of 1.0 M nitric acid and 25 cm³ of 1.0 M NaOH in a polystyrene cup. Temperature rises from 28.0 °C to 34.0 °C.",
      svg: SVG_T5B3_Q3,
      parts: [
        {
          id: "mip25-t5b3-3abc",
          label: "(a) Nyatakan maksud haba peneutralan bagi eksperimen ini. (b) Cadangkan radas pengganti cawan polistirena. (c)(i) Hitung haba yang dibebaskan. (ii) Hitung haba peneutralan.§§(a) State the meaning of heat of neutralisation for this experiment. (b) Suggest a replacement apparatus for the polystyrene cup. (c)(i) Calculate heat released. (ii) Calculate heat of neutralisation.",
          marks: 6,
          points: [
            "(a) Haba yang dibebaskan apabila 1 mol air terbentuk daripada tindak balas antara asid nitrik dan larutan natrium hidroksida (1m)§§(a) Heat released when 1 mol of water is formed from reaction between nitric acid and sodium hydroxide (1m)",
            "(b) Cawan plastik / cawan kertas (penebat haba yang baik) (1m)§§(b) Plastic cup / paper cup (good heat insulator) (1m)",
            "(c)(i) Q = 50 × 4.2 × (34.0 − 28.0) = 1260 J (1m)",
            "(ii) Bil. mol H₂O = (1.0 × 25)/1000 = 0.025 mol (1m); ΔH = −(1.26 / 0.025) = −50.4 kJ mol⁻¹ (2m)"
          ],
          examinerNote: "Jangan guna bikar kaca sebagai pengganti utama kerana kaca lebih mudah membebaskan haba ke persekitaran.§§Avoid glass beakers as a substitute since glass conducts heat out faster."
        },
        {
          id: "mip25-t5b3-3de",
          label: "(d) Eksperimen diulangi menggantikan HNO₃ dengan 25 cm³ asid sulfurik 1.0 mol dm⁻³. Ramalkan nilai haba peneutralan dan beri sebab. (e) Pelarutan kalsium klorida membebaskan 85 kJ mol⁻¹. Lukis gambar rajah aras tenaganya.§§(d) HNO₃ is replaced by 25 cm³ of 1.0 M H₂SO₄. Predict the heat of neutralisation and explain why. (e) Dissolution of CaCl₂ releases 85 kJ mol⁻¹. Draw its energy level diagram.",
          marks: 4,
          schemeSvg: SVG_T5B3_Q3_SCH,
          points: [
            "(d) Nilai haba peneutralan kekal sama (−50.4 kJ mol⁻¹) (1m) kerana kedua-duanya asid kuat & alkali kuat dan haba peneutralan dikira per 1 mol air yang terbentuk (NaOH ialah bahan pengehad: 0.025 mol H₂O) (1m)§§(d) Remains the same (−50.4 kJ mol⁻¹) (1m) because both are strong acid + strong alkali and heat of neutralisation is per 1 mol of water formed (NaOH is limiting: 0.025 mol H₂O) (1m)",
            "(e) Gambar rajah aras tenaga eksotermik: CaCl₂(p) di aras atas → Ca²⁺(ak) + 2Cl⁻(ak) di aras bawah dengan ΔH = −85 kJ mol⁻¹ (2m)§§(e) Exothermic energy level diagram: CaCl₂(s) on top → Ca²⁺(aq) + 2Cl⁻(aq) below with ΔH = −85 kJ mol⁻¹ (2m)"
          ],
          examinerNote: "Walaupun H₂SO₄ dwibes, nilai ΔH peneutralan tetap ~−57 kJ mol⁻¹ (atau −50.4 dalam eksperimen ini) kerana ditakrifkan per 1 mol H₂O!§§Even though H₂SO₄ is diprotic, ΔH of neutralisation is defined per 1 mol of H₂O formed!"
        }
      ]
    },
    {
      id: "mip25-k2-t5-b3-4",
      chapterId: "T5-B3",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 5,
      topic: "Bab 3: Haba Pembakaran Propanol, Radas & Nilai Bahan Api (Soalan 4 — Esei)§§Chapter 3: Heat of Combustion of Propanol, Apparatus & Fuel Value (Q4 — Essay)",
      intro: "Rajah 4 menunjukkan gambar rajah aras tenaga pembakaran propanol. Jadual 4 menunjukkan haba pembakaran etanol (−1380 kJ mol⁻¹) dan gas hidrogen (−286 kJ mol⁻¹). [Nota Audit: Unit Jadual 4 PDF asal tersilap menulis 'kJ g⁻¹' — telah dibetulkan kepada 'kJ mol⁻¹'.]§§Diagram 4 shows the energy level diagram for combustion of propanol. Table 4 gives molar heats of combustion for ethanol (−1380 kJ mol⁻¹) and hydrogen (−286 kJ mol⁻¹).",
      svg: SVG_T5B3_Q4,
      table: {
        headers: ["Bahan Api / Fuel", "Formula", "JMR / RMM", "Haba Pembakaran (kJ mol⁻¹)"],
        rows: [
          ["Etanol / Ethanol", "C₂H₅OH", "46", "−1380"],
          ["Gas hidrogen / Hydrogen", "H₂", "2", "−286"]
        ]
      },
      parts: [
        {
          id: "mip25-t5b3-4a",
          label: "(a)(i) Nyatakan maksud haba pembakaran. (1m) (ii) Nyatakan empat maklumat yang boleh diperoleh daripada Rajah 4. (4m) (iii) Lukis gambar rajah berlabel susunan radas menentukan haba pembakaran propanol. (3m)§§(a)(i) State the meaning of heat of combustion. (1m) (ii) State four pieces of information from Diagram 4. (4m) (iii) Draw a labelled apparatus diagram to determine heat of combustion of propanol. (3m)",
          marks: 8,
          schemeSvg: SVG_T5B3_Q4_SCH,
          points: [
            "(i) Haba yang dibebaskan apabila 1 mol bahan dibakar dengan lengkap dalam oksigen berlebihan (1m)§§(i) Heat released when 1 mol of a substance is completely burnt in excess oxygen (1m)",
            "(ii) (1) Tindak balas adalah eksotermik; (2) 1 mol propanol membakar lengkap membebaskan 1800 kJ haba; (3) Jumlah tenaga bahan (C₃H₇OH + 9/2 O₂) lebih tinggi daripada hasil (3CO₂ + 4H₂O); (4) Suhu persekitaran meningkat (4m)§§(ii) (1) Exothermic reaction; (2) Complete combustion of 1 mol propanol releases 1800 kJ; (3) Energy of reactants > products; (4) Surrounding temperature increases (4m)",
            "(iii) Rajah berfungsi berlabel: Tin kuprum + air + termometer + pelita berisi propanol + bongkah kayu + penghadang angin (3m)§§(iii) Labelled functional diagram: Copper can + water + thermometer + spirit lamp with propanol + wooden block + windshield (3m)"
          ],
          examinerNote: "Jangan lukis kasa dawai di bawah tin kuprum kerana kasa dawai menyerap sebahagian haba pembakaran!§§Do NOT draw wire gauze beneath the copper can as wire gauze absorbs combustion heat!"
        },
        {
          id: "mip25-t5b3-4bc",
          label: "(b)(i) 3.0 g propanol dibakar untuk memanaskan 500 cm³ air. Hitung kenaikan suhu air. [JMR C₃H₇OH = 60] (4m) (ii) Bandingkan haba pembakaran propanol (−1800 kJ mol⁻¹) dengan metanol (−728 kJ mol⁻¹) dan terangkan. (4m) (c)(i) Hitung nilai bahan api etanol dan hidrogen. (2m) (ii) Bahan api manakah lebih baik? Beri dua sebab. (2m)§§(b)(i) 3.0 g propanol heats 500 cm³ water. Calculate temperature rise. (4m) (ii) Compare heats of combustion of propanol vs methanol and explain. (4m) (c)(i) Calculate fuel values of ethanol and hydrogen. (2m) (ii) Which fuel is better? Give two reasons. (2m)",
          marks: 12,
          points: [
            "(b)(i) Bil. mol propanol = 3.0 / 60 = 0.05 mol (1m); Q = 0.05 × 1800 = 90 kJ = 90 000 J (1m); θ = 90 000 / (500 × 4.2) = 42.9 °C (2m)",
            "(ii) Haba pembakaran propanol lebih tinggi daripada metanol (1m) kerana bilangan atom karbon dan hidrogen per molekul propanol lebih banyak (1m). Pembakaran 1 mol propanol menghasilkan lebih banyak molekul CO₂ dan H₂O (1m), membebaskan lebih banyak tenaga haba semasa pembentukan ikatan (1m)§§(ii) Propanol has higher heat of combustion (1m) due to more C and H atoms per molecule (1m), producing more CO₂ and H₂O molecules (1m) and releasing more heat during bond formation (1m)",
            "(c)(i) Nilai bahan api etanol = 1380 / 46 = 30.0 kJ g⁻¹ (1m); Nilai bahan api hidrogen = 286 / 2 = 143.0 kJ g⁻¹ (1m)§§(c)(i) Fuel value ethanol = 30.0 kJ g⁻¹ (1m); Fuel value hydrogen = 143.0 kJ g⁻¹ (1m)",
            "(ii) Gas hidrogen (1m) — nilai bahan api jauh lebih tinggi dan hasil pembakarannya hanyalah air (mesra alam / tidak mencemarkan udara) (1m)§§(ii) Hydrogen gas (1m) — much higher fuel value and burns cleanly producing only water (non-polluting) (1m)"
          ],
          examinerNote: "Nilai bahan api (kJ g⁻¹) = Haba pembakaran (kJ mol⁻¹) ÷ Jisim molar (g mol⁻¹).§§Fuel value (kJ g⁻¹) = Heat of combustion (kJ mol⁻¹) ÷ Molar mass (g mol⁻¹)."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b3-5",
      chapterId: "T5-B3",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 5,
      topic: "Bab 3: Eksotermik vs Endotermik & Peneutralan NaOH vs NH₃ (Soalan 5 — Esei)§§Chapter 3: Exothermic vs Endothermic & NaOH vs NH₃ Neutralisation (Q5 — Essay)",
      intro: "Rajah 5 membandingkan gambar rajah aras tenaga bagi tindak balas A dan B. [Nota Audit: Tanda ΔH pada Rajah 5B PDF asal '−y' telah dibetulkan kepada '+y kJ mol⁻¹'.]§§Diagram 5 compares the energy level diagrams of reactions A and B. [Audit Note: Original PDF Diagram 5B sign '−y' was corrected to '+y kJ mol⁻¹'.]",
      svg: SVG_T5B3_Q5,
      parts: [
        {
          id: "mip25-t5b3-5a",
          label: "(a) Bandingkan tindak balas dalam Rajah 5A dan 5B dari segi jenis tindak balas, perubahan suhu, kandungan tenaga bahan vs hasil, pemutusan/pembentukan ikatan serta satu contoh setiap satu. (7m)§§(a) Compare reactions 5A and 5B in terms of reaction type, temperature change, energy content of reactants vs products, bond breaking/forming and one example each. (7m)",
          marks: 7,
          points: [
            "Jenis: 5A eksotermik (membebaskan haba); 5B endotermik (menyerap haba) (2m)§§Type: 5A exothermic (releases heat); 5B endothermic (absorbs heat) (2m)",
            "Suhu persekitaran: 5A meningkat; 5B menurun (1m)§§Surrounding temperature: 5A rises; 5B drops (1m)",
            "Kandungan tenaga: 5A bahan > hasil; 5B bahan < hasil (1m)§§Energy content: 5A reactants > products; 5B reactants < products (1m)",
            "Tenaga ikatan: 5A tenaga dibebaskan membentuk ikatan > tenaga diserap memutus ikatan; 5B sebaliknya (1m)§§Bond energy: 5A heat released forming bonds > heat absorbed breaking bonds; 5B vice versa (1m)",
            "Contoh: 5A peneutralan/pembakaran (1m); 5B pelarutan NH₄NO₃ / penguraian terma CaCO₃ (1m)§§Examples: 5A neutralisation/combustion (1m); 5B dissolving NH₄NO₃ / thermal decomposition of CaCO₃ (1m)"
          ],
          examinerNote: "Gunakan jadual perbandingan sebelah-menyebelah untuk jawapan esei perbandingan agar markah maksimum terjamin.§§Use a side-by-side comparison table in essay questions to secure full marks."
        },
        {
          id: "mip25-t5b3-5b",
          label: "(b) 50 cm³ NaOH 1.0 mol dm⁻³ dicampur dengan 50 cm³ HCl 1.0 mol dm⁻³; suhu meningkat daripada 29.0 °C ke 35.5 °C. (i) Nyatakan definisi haba peneutralan. (1m) (ii) Hitung haba peneutralan. (6m) (iii) Mengapakah nilai eksperimen lebih rendah daripada nilai teori (−57.3 kJ mol⁻¹)? (1m) (iv) Nyatakan ciri gambar rajah aras tenaganya. (2m) (v) Terangkan perubahan nilai haba peneutralan jika NaOH diganti dengan larutan ammonia, NH₃. (3m)§§(b) 50 cm³ 1.0 M NaOH + 50 cm³ 1.0 M HCl; temp rises 29.0 → 35.5 °C. (i) Define heat of neutralisation. (ii) Calculate ΔH. (iii) Why is experimental value lower than −57.3 kJ mol⁻¹? (iv) Describe its energy level diagram. (v) Explain change in ΔH if NaOH is replaced with NH₃.",
          marks: 13,
          points: [
            "(i) Perubahan haba apabila 1 mol air terbentuk daripada tindak balas asid dan alkali (1m)§§(i) Heat change when 1 mol of water is formed from acid-alkali neutralisation (1m)",
            "(ii) θ = 35.5 − 29.0 = 6.5 °C (1m); m = 100 g (1m); Q = 100 × 4.2 × 6.5 = 2730 J = 2.73 kJ (1m); n = (1.0 × 50)/1000 = 0.05 mol (1m); ΔH = −(2.73 / 0.05) = −54.6 kJ mol⁻¹ (2m)",
            "(iii) Sebahagian haba terbebas hilang ke persekitaran / diserap oleh cawan dan termometer (1m)§§(iii) Some heat released is lost to surroundings / absorbed by the cup and thermometer (1m)",
            "(iv) Aras tenaga HCl + NaOH di atas, NaCl + H₂O di bawah, anak panah ke bawah dilabel ΔH = −54.6 kJ mol⁻¹ (2m)§§(iv) HCl + NaOH higher than NaCl + H₂O, downward arrow labelled ΔH = −54.6 kJ mol⁻¹ (2m)",
            "(v) Magnitud haba peneutralan lebih rendah (cth. −51.5 kJ mol⁻¹) (1m) kerana NH₃ ialah alkali lemah yang mengion separa dalam air (1m). Sebahagian haba peneutralan diserap untuk mengionkan molekul NH₃ sepenuhnya (1m)§§(v) Lower magnitude (e.g. −51.5 kJ mol⁻¹) (1m) because NH₃ is a weak alkali that ionises partially in water (1m). Some heat is absorbed to ionise NH₃ molecules completely (1m)"
          ],
          examinerNote: "Konsep wajib KSSM: Asid lemah / alkali lemah mengion separa → sebahagian haba diserap untuk pengionan lengkap → ΔH kurang eksotermik!§§Key KSSM concept: Weak acid/alkali ionises partially → part of heat is absorbed for complete ionisation → less exothermic ΔH!"
        }
      ]
    },

    /* ==================== MODUL 12 — T5 BAB 4: POLIMER (3 SOALAN) ==================== */
    {
      id: "mip25-k2-t5-b4-1",
      chapterId: "T5-B4",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 4: Kekenyalan Getah Tervulkan vs Getah Tidak Tervulkan (Soalan 1)§§Chapter 4: Elasticity of Vulcanised vs Unvulcanised Rubber (Q1)",
      intro: "Rajah 1 dan Jadual 1 menunjukkan eksperimen membandingkan kekenyalan jalur getah A dan jalur getah B apabila digantung pemberat 1 kg dan kemudiannya dialihkan.§§Diagram 1 and Table 1 show an experiment comparing the elasticity of rubber strips A and B with a 1 kg load.",
      svg: SVG_T5B4_Q1,
      table: {
        headers: ["Jalur Getah", "Panjang Awal (cm)", "Panjang + 1 kg (cm)", "Panjang Selepas Alih (cm)"],
        rows: [
          ["Getah A", "10.00", "15.00", "10.00"],
          ["Getah B", "10.00", "18.50", "14.50"]
        ]
      },
      parts: [
        {
          id: "mip25-t5b4-1abcdef",
          label: "(a) Nyatakan maksud polimer. (b) Namakan monomer getah asli. (c) Kenal pasti getah A dan getah B. (d) Terangkan mengapa getah A lebih kenyal daripada getah B. (e) Jalur manakah putus dahulu jika pemberat ditambah? (f) Nyatakan dua kelebihan pemvulkanan tanpa sulfur (sinaran/peroksida).§§(a) Define polymer. (b) Name the monomer of natural rubber. (c) Identify rubber A and rubber B. (d) Explain why rubber A is more elastic than B. (e) Which strip snaps first if load increases? (f) State two advantages of sulphur-free (radiation) vulcanisation.",
          marks: 10,
          points: [
            "(a) Molekul berantai panjang yang terbentuk daripada gabungan banyak unit ulangan kecil (monomer) secara ikatan kovalen (1m)§§(a) Long-chain molecule formed by joining many small repeating units (monomers) covalently (1m)",
            "(b) Isoprena / 2-metilbut-1,3-diena (1m)§§(b) Isoprene / 2-methylbut-1,3-diene (1m)",
            "(c) A: Getah tervulkan (1m); B: Getah tidak tervulkan / getah asli (1m)§§(c) A: Vulcanised rubber (1m); B: Unvulcanised natural rubber (1m)",
            "(d) Getah A mengandungi rangkai silang sulfur antara rantai polimernya (1m). Rangkai silang menghalang rantai polimer daripada menggelongsor antara satu sama lain apabila diregang (1m) dan menarik rantai kembali ke panjang asal (10.00 cm) apabila beban dialih (1m)§§(d) Rubber A has sulphur cross-links between polymer chains (1m) preventing chains from sliding past each other when stretched (1m) and pulling them back to original length (10.00 cm) (1m)",
            "(e) Getah B (1m)",
            "(f) Bebas sulfur / mesra alam / kurang menyebabkan alahan kulit (mana-mana 2, 2m)§§(f) Sulphur-free / eco-friendly / hypoallergenic (any 2, 2m)"
          ],
          examinerNote: "Kata kunci wajib: 'rangkai silang sulfur menghalang rantai polimer daripada menggelongsor'.§§Key phrase: 'sulphur cross-links prevent polymer chains from sliding past each other'."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b4-2",
      chapterId: "T5-B4",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 4: Pempolimeran Tambahan (Polipropena) & Kondensasi (Terilena) (Soalan 2)§§Chapter 4: Addition (Polypropene) & Condensation (Terylene) Polymerisation (Q2)",
      intro: "Kereta api mainan plastik dan tali diperbuat daripada polipropena (pempolimeran tambahan). Rajah 2.2 pula menunjukkan pempolimeran kondensasi antara Bahan A dan Bahan B menghasilkan terilena.§§Plastic toy trains and ropes are made of polypropene (addition polymerisation). Diagram 2.2 shows condensation polymerisation of Substance A and Substance B producing terylene.",
      svg: SVG_T5B4_Q2,
      parts: [
        {
          id: "mip25-t5b4-2ab",
          label: "(a)(i) Namakan monomer bagi polipropena. (ii) Nyatakan satu sifat polipropena yang sesuai untuk mainan plastik. (iii) Tulis persamaan pempolimeran tambahan bagi polipropena. (b)(i) Namakan Bahan A dan Bahan B. (ii) Lukis unit berulang terilena. (iii) Nyatakan satu kegunaan terilena.§§(a)(i) Name the monomer of polypropene. (ii) State one suitable property of polypropene for toys. (iii) Write the addition polymerisation equation for polypropene. (b)(i) Name Substance A and B. (ii) Draw the repeating unit of terylene. (iii) State one use of terylene.",
          marks: 10,
          schemeSvg: SVG_T5B4_Q2_SCH,
          points: [
            "(a)(i) Propena / Propene (1m); (ii) Polipropena kuat / tahan lama / ringan / tidak mudah pecah (2m)§§(a)(i) Propene (1m); (ii) Polypropene is strong / durable / lightweight (2m)",
            "(iii) n CH₂=CH(CH₃) → −[−CH₂−CH(CH₃)−]ₙ− (2m)",
            "(b)(i) Bahan A: Etana-1,2-diol (1,2-etanadiol) (1m); Bahan B: Asid tereftalik (asid benzena-1,4-dikarboksilik) (1m)§§(b)(i) Substance A: Ethane-1,2-diol (1m); Substance B: Terephthalic acid (1m)",
            "(ii) Unit berulang terilena: −[−O−CH₂−CH₂−O−C(=O)−C₆H₄−C(=O)−]ₙ− dengan pautan ester −COO− jelas (2m)§§(ii) Repeating unit of terylene with clear ester linkage −COO− (2m)",
            "(iii) Fabrik pakaian / botol plastik / jaring ikan / tali (1m)§§(iii) Clothing fabric / plastic bottles / fishing nets / ropes (1m)"
          ],
          examinerNote: "Pempolimeran kondensasi sentiasa melibatkan 2 monomer berlainan kumpulan berfungsi dan menyingkirkan molekul kecil seperti H₂O atau HCl.§§Condensation polymerisation involves monomers with 2 functional groups and eliminates a small molecule like H₂O or HCl."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b4-3",
      chapterId: "T5-B4",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 5,
      topic: "Bab 4: Pengelasan Polimer, Penggumpalan Lateks & Pencemaran Plastik (Soalan 3 — Esei)§§Chapter 4: Polymer Classification, Latex Coagulation & Plastic Pollution (Q3 — Essay)",
      intro: "Rajah 3.1 menunjukkan struktur rantai polimer A, B dan C. Jadual 3.2 menunjukkan pemerhatian apabila bahan A ditambahkan ke dalam lateks (Bikar X) berbanding bahan B (Bikar Y).§§Diagram 3.1 shows polymer chain structures A, B and C. Table 3.2 shows observations when substance A (Beaker X) vs substance B (Beaker Y) is added to latex.",
      svg: SVG_T5B4_Q3,
      table: {
        headers: ["Bikar / Beaker", "Campuran / Mixture", "Pemerhatian / Observation"],
        rows: [
          ["X", "Lateks + Bahan A", "Lateks kekal cair / Remains liquid"],
          ["Y", "Lateks + Bahan B", "Lateks menggumpal menjadi pepejal / Coagulates to solid"]
        ]
      },
      parts: [
        {
          id: "mip25-t5b4-3a",
          label: "(a) Nyatakan jenis polimer, satu ciri dan satu contoh bagi Polimer A, B dan C dalam Rajah 3.1. (6m)§§(a) State the polymer type, one characteristic and one example for Polymers A, B and C in Diagram 3.1. (6m)",
          marks: 6,
          points: [
            "Polimer A: Termoplastik — boleh diacu berulang kali apabila dipanaskan (tiada rangkai silang); contoh polietena / PVC / nilon (2m)§§Polymer A: Thermoplastic — can be remoulded on heating (no cross-links); e.g. polyethene / PVC / nylon (2m)",
            "Polimer B: Termoset — keras, tahan haba, tidak boleh diacu semula (banyak rangkai silang); contoh bakelit / melamina (2m)§§Polymer B: Thermoset — rigid, heat-resistant, cannot be remoulded (dense cross-links); e.g. bakelite / melamine (2m)",
            "Polimer C: Elastomer — boleh diregang dan kembali ke bentuk asal (sedikit rangkai silang); contoh getah tervulkan / silikon / SBR (2m)§§Polymer C: Elastomer — elastic, returns to original shape (few cross-links); e.g. vulcanised rubber / silicone / SBR (2m)"
          ],
          examinerNote: "Kenal pasti rantai polimer daripada rangkai silang: Tiada = Termoplastik; Banyak/padat = Termoset; Sedikit = Elastomer.§§Identify by cross-links: None = Thermoplastic; Dense = Thermoset; Few = Elastomer."
        },
        {
          id: "mip25-t5b4-3bc",
          label: "(b) Cadangkan Bahan A dan Bahan B dalam Jadual 3.2 dan terangkan mekanisme ionik bagi pemerhatian dalam Bikar X dan Bikar Y. (10m) (c) Terangkan bagaimana pembuangan plastik mencemarkan alam sekitar dan cadangkan langkah mengatasinya. (4m)§§(b) Suggest Substances A and B in Table 3.2 and explain the ionic mechanism in Beakers X and Y. (10m) (c) Explain how plastic disposal pollutes the environment and suggest solutions. (4m)",
          marks: 14,
          points: [
            "(b) Bahan A = Larutan ammonia, NH₃(ak) (1m); Bahan B = Asid metanoik / asid etanoik (1m)§§(b) Substance A = Ammonia solution (1m); Substance B = Methanoic / ethanoic acid (1m)",
            "Bikar Y (Penggumpalan): Membran protein zarah getah bercas negatif (1m). Ion H⁺ daripada asid meneutralkan cas negatif pada membran protein (1m). Zarah getah neutral berlanggar antara satu sama lain sehingga membran protein pecah (1m). Molekul polimer getah keluar dan bergabung/berbelit menyebabkan lateks menggumpal (1m)§§Beaker Y (Coagulation): Negatively charged protein membranes (1m). H⁺ ions from acid neutralise negative charges (1m). Neutral rubber particles collide and rupture membranes (1m). Rubber polymers escape and entangle causing coagulation (1m)",
            "Bikar X (Mencegah penggumpalan): Bakteria di udara mengoksidakan protein lateks membentuk asid laktik (ion H⁺) (1m). Ion hidroksida, OH⁻ daripada larutan ammonia meneutralkan ion H⁺ daripada asid bakteria (2m). Membran protein kekal bercas negatif dan saling menolak, maka lateks kekal cair (1m)§§Beaker X (Preventing coagulation): Airborne bacteria produce lactic acid (H⁺) (1m). OH⁻ ions from ammonia neutralise H⁺ ions (2m). Protein membranes stay negatively charged and repel each other, so latex stays liquid (1m)",
            "(c) Plastik tidak terbiodegradasi — menyumbat longkang/banjir kilat, membunuh hidupan akuatik dan pembakaran terbuka membebaskan gas toksik (2m). Langkah: 3R (kurang, guna semula, kitar semula), guna plastik terbiodegradasi (PLA) dan pirolisis (2m)§§(c) Non-biodegradable — clogs drains, harms aquatic life, open burning emits toxic gases (2m). Solutions: 3R, biodegradable plastics (PLA), pyrolysis (2m)"
          ],
          examinerNote: "Mekanisme penggumpalan lateks adalah antara soalan esei 8–10 markah PALING kerap keluar dalam SPM KSSM!§§Latex coagulation mechanism is one of the highest-frequency 8–10 mark essay questions in SPM KSSM!"
        }
      ]
    },

    /* ==================== MODUL 13 — T5 BAB 5: BAHAN KONSUMER & INDUSTRI (5 SOALAN) ==================== */
    {
      id: "mip25-k2-t5-b5-1",
      chapterId: "T5-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 5: Lemak, Minyak & Penghidrogenan kepada Marjerin (Soalan 1)§§Chapter 5: Fats, Oils & Hydrogenation to Margarine (Q1)",
      intro: "Minyak sayuran cecair boleh ditukarkan kepada marjerin pepejal melalui proses industri di kilang makanan.§§Liquid vegetable oil can be converted into solid margarine through an industrial process.",
      parts: [
        {
          id: "mip25-t5b5-1abc",
          label: "(a) Nyatakan maksud lemak. (b) Nyatakan satu perbezaan sumber antara lemak dan minyak. (c) Minyak sayuran ditukarkan kepada marjerin: (i) namakan proses, (ii) nyatakan mangkin dan suhu, (iii) terangkan perubahan struktur kimia yang berlaku.§§(a) State the meaning of fat. (b) State one difference in source between fat and oil. (c) Vegetable oil is converted to margarine: (i) name the process, (ii) state catalyst and temperature, (iii) explain the chemical structural change.",
          marks: 6,
          points: [
            "(a) Ester yang terbentuk daripada tindak balas antara asid lemak dan gliserol (1m)§§(a) Ester formed from the reaction between fatty acids and glycerol (1m)",
            "(b) Lemak berasal daripada haiwan manakala minyak berasal daripada tumbuhan (1m)§§(b) Fats come from animals whereas oils come from plants (1m)",
            "(c)(i) Penghidrogenan / Hydrogenation (1m); (ii) Mangkin nikel pada suhu 180 °C (1m)§§(c)(i) Hydrogenation (1m); (ii) Nickel catalyst at 180 °C (1m)",
            "(iii) Ikatan ganda dua C=C dalam lemak tak tepu terbuka dan atom hidrogen ditambahkan merentasi rantai karbon membentuk lemak tepu (ikatan tunggal C−C) yang berkeadaan pepejal (2m)§§(iii) C=C double bonds in unsaturated oil break open and hydrogen atoms add across the carbon chain forming saturated fat (C−C single bonds) which is solid (2m)"
          ],
          examinerNote: "Pertambahan jisim molekul dan ketepuan ikatan C−C meningkatkan takat lebur minyak menjadi pepejal marjerin.§§Saturation of C=C bonds increases melting point, turning liquid oil into solid margarine."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b5-2",
      chapterId: "T5-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 5: Ubat Moden & Bahan Asas Kosmetik (Soalan 2)§§Chapter 5: Modern Medicines & Basic Cosmetic Ingredients (Q2)",
      intro: "Jadual 2.1 menunjukkan tiga jenis ubat moden X, Y dan Z manakala Jadual 2.2 menunjukkan tiga bahan asas kosmetik A, B dan C.§§Table 2.1 shows three modern medicines X, Y and Z while Table 2.2 shows three basic cosmetic ingredients A, B and C.",
      table: {
        headers: ["Kod / Code", "Fungsi / Function"],
        rows: [
          ["Ubat X", "Melegakan kesakitan / Relieves pain"],
          ["Ubat Y", "Membunuh atau merencat bakteria / Kills or inhibits bacteria"],
          ["Ubat Z", "Merawat pesakit psikosis / Treats psychosis"],
          ["Kosmetik A / B / C", "A: Kekal kelembapan | B: Bau harum | C: Sekatakan air & minyak"]
        ]
      },
      parts: [
        {
          id: "mip25-t5b5-2abc",
          label: "(a) Nyatakan jenis ubat moden X, Y dan Z. (b)(i) Beri satu contoh bagi X dan Y. (ii) Nyatakan satu kesan sampingan jika X atau Y diambil tanpa nasihat doktor. (c)(i) Nyatakan maksud kosmetik. (ii) Namakan bahan asas kosmetik A, B dan C.§§(a) State the types of modern medicines X, Y and Z. (b)(i) Give one example for X and Y. (ii) State one side effect if misused. (c)(i) Define cosmetics. (ii) Name cosmetic ingredients A, B and C.",
          marks: 9,
          points: [
            "(a) X: Analgesik (1m); Y: Antimikrob / Antibiotik (1m); Z: Ubat psikotik / Psikoterapeutik (1m) [Nota Audit: Skema PDF asal menulis nama penyakit 'Psikosis' — dibetulkan kepada Ubat psikotik.]§§(a) X: Analgesic (1m); Y: Antimicrobial / Antibiotic (1m); Z: Psychotic medicine (1m) [Audit Note: Original PDF scheme wrote the illness 'Psychosis' — fixed to Psychotic medicine.]",
            "(b)(i) Contoh X: Aspirin / parasetamol / kodeina (1m); Contoh Y: Penisilin / streptomisin (1m)§§(b)(i) X: Aspirin / paracetamol / codeine (1m); Y: Penicillin / streptomycin (1m)",
            "(ii) Aspirin: ulser perut / pendarahan dalaman (atau antibiotik: kerintangan bakteria / alahan maut) (1m)§§(ii) Aspirin: stomach ulcers / internal bleeding (or antibiotic: bacterial resistance / fatal allergy) (1m)",
            "(c)(i) Bahan atau produk yang digunakan secara luaran untuk membersih, melindungi atau mencantikkan penampilan seseorang (1m)§§(c)(i) Products applied externally to cleanse, protect or enhance personal appearance (1m)",
            "(ii) A: Pelembap / Moisturiser; B: Pewangi / Fragrance; C: Pengemulsi / Emulsifier (2m)"
          ],
          examinerNote: "Pastikan tidak tertukar antara nama penyakit (psikosis) dengan kategori ubat (ubat psikotik / psikoterapeutik).§§Never confuse the illness name (psychosis) with the medicine class (psychotic medicine)."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b5-3",
      chapterId: "T5-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 5,
      topic: "Bab 5: Saponifikasi, Struktur Anion Sabun & Keberkesanan dalam Air Liat (Soalan 3)§§Chapter 5: Saponification, Soap Anion & Hard Water Effectiveness (Q3)",
      intro: "Sabun kalium palmitat dihasilkan melalui pendidihan minyak kelapa sawit dengan alkali pekat. Rajah 3b menunjukkan struktur anion sabun tersebut. Jadual 3 membandingkan cucian agen W (CH₃(CH₂)₁₆COO⁻) dan X (CH₃(CH₂)₁₁OSO₃⁻) dalam air liat.§§Potassium palmitate soap is made by boiling palm oil with concentrated alkali. Diagram 3b shows its soap anion. Table 3 compares cleansing agents W and X in hard water.",
      svg: SVG_T5B5_Q3,
      table: {
        headers: ["Agen Pencuci", "Formula Anion", "Keputusan dalam Air Liat / Hard Water"],
        rows: [
          ["W", "CH₃(CH₂)₁₆COO⁻", "Kesan gris kekal + kekat putih terbentuk"],
          ["X", "CH₃(CH₂)₁₁OSO₃⁻", "Kesan gris hilang / Stain removed"]
        ]
      },
      parts: [
        {
          id: "mip25-t5b5-3abc",
          label: "(a)(i) Namakan proses penyediaan sabun. (ii) Nyatakan formula alkali bagi menghasilkan kalium palmitat. (iii) Namakan garam sabun tersebut. (b) Nyatakan sifat bahagian P dan Q dalam Rajah 3b. (c)(i) Kenal pasti jenis agen pencuci W dan X. (ii) Terangkan mengapa X lebih berkesan daripada W dalam air liat.§§(a)(i) Name the soap-making process. (ii) State the alkali formula to make potassium palmitate. (iii) Name the soap salt. (b) State properties of parts P and Q in Diagram 3b. (c)(i) Identify W and X. (ii) Explain why X is more effective than W in hard water.",
          marks: 10,
          points: [
            "(a)(i) Saponifikasi / Saponification (1m); (ii) KOH (1m); (iii) Kalium palmitat / Potassium palmitate (1m)",
            "(b) P: Hidrofobik (larut dalam minyak/gris, tidak larut dalam air) (1m); Q: Hidrofilik (larut dalam air) (1m)§§(b) P: Hydrophobic (soluble in oil/grease, insoluble in water) (1m); Q: Hidrofilic / Hydrophilic (soluble in water) (1m)",
            "(c)(i) W: Sabun / Soap (1m); X: Detergen / Detergent (1m)",
            "(ii) Air liat mengandungi ion Ca²⁺ dan Mg²⁺ (1m). Anion sabun (W) bertindak balas dengan Ca²⁺/Mg²⁺ membentuk mendakan tidak larut (kekat/scum) yang mengurangkan keberkesanan cucian (1m). Anion detergen (X) membentuk garam kalsium/magnesium yang larut dalam air (tiada kekat), maka kekal berkesan (1m)§§(ii) Hard water contains Ca²⁺ and Mg²⁺ ions (1m). Soap anion (W) reacts with Ca²⁺/Mg²⁺ forming insoluble scum (1m). Detergent anion (X) forms soluble Ca/Mg salts (no scum), remaining effective (1m)"
          ],
          examinerNote: "Kenal pasti detergen daripada kumpulan sulfat (−OSO₃⁻) atau sulfonat (−SO₃⁻), manakala sabun mempunyai kumpulan karboksilat (−COO⁻).§§Identify detergents by sulphate (−OSO₃⁻) or sulphonate (−SO₃⁻) groups, vs soap's carboxylate (−COO⁻)."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b5-4",
      chapterId: "T5-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 5,
      topic: "Bab 5: Ubat Tradisional vs Moden, Ubat Psikotik & Kosmetik Terlarang (Soalan 4 — Esei)§§Chapter 5: Traditional vs Modern Medicine, Psychotic Drugs & Banned Cosmetics (Q4 — Essay)",
      intro: "Pengguna sering memilih antara ubat tradisional (contohnya halia) dan ubat moden (contohnya kapsul rawatan gangguan mental), selain pelbagai produk kosmetik harian.§§Consumers often choose between traditional medicines (e.g. ginger) and modern medicines (e.g. capsules for mental disorders), alongside daily cosmetics.",
      parts: [
        {
          id: "mip25-t5b5-4ab",
          label: "(a) Nyatakan maksud ubat dan bandingkan ubat tradisional dengan ubat moden dari segi sumber, keberkesanan dan dos. (4m) (b)(i) Nyatakan dua kegunaan halia sebagai ubat tradisional. (2m) (ii) Namakan jenis ubat moden bagi rawatan gangguan mental, satu contoh dan satu kesan sampingannya. (3m)§§(a) Define medicine and compare traditional vs modern medicine by source, effectiveness and dosage. (4m) (b)(i) State two uses of ginger as traditional medicine. (2m) (ii) Name the modern medicine type for mental disorder, one example and one side effect. (3m)",
          marks: 9,
          points: [
            "(a) Ubat ialah bahan kimia yang digunakan untuk mencegah, merawat atau melegakan penyakit (1m). Perbandingan: Sumber — tradisional (tumbuhan/haiwan semula jadi) vs moden (sintetik makmal/ekstrak tulen); Keberkesanan — tradisional perlahan vs moden cepat & diuji secara klinikal; Dos — tradisional tidak tepat vs moden tetap & tepat (3m)§§(a) Medicine is a chemical used to prevent, cure or relieve illness (1m). Comparison: Source — natural vs synthetic; Effectiveness — slower vs rapid/clinically tested; Dosage — imprecise vs exact (3m)",
            "(b)(i) Halia: Membuang angin dalam badan / memanaskan badan / mencegah selsema (mana-mana 2, 2m)§§(b)(i) Ginger: Removes wind from body / warms body / prevents colds (any 2, 2m)",
            "(ii) Ubat psikotik (1m); Contoh: Haloperidol / klorpromazin / klozapin (1m); Kesan sampingan: Pergerakan wajah/badan luar biasa / menggeletar / kaku (1m)§§(ii) Psychotic medicine (1m); Example: Haloperidol / chlorpromazine / clozapine (1m); Side effect: Abnormal facial/body movements / tremors (1m)"
          ],
          examinerNote: "Ingat 3 contoh ubat psikotik dalam buku teks KSSM: haloperidol, klorpromazin, klozapin.§§Remember the 3 KSSM textbook psychotic drugs: haloperidol, chlorpromazine, clozapine."
        },
        {
          id: "mip25-t5b5-4c",
          label: "(c)(i) Huraikan tiga jenis kosmetik berserta fungsi dan contoh setiap satu. (9m) (ii) Nyatakan satu bahan kimia terlarang dalam kosmetik haram dan kesan sampingannya. (2m)§§(c)(i) Describe three types of cosmetics with their function and an example each. (9m) (ii) State one banned chemical in illegal cosmetics and its side effect. (2m)",
          marks: 11,
          points: [
            "(i) 1. Kosmetik rias (Make-up): Mencantikkan wajah/penampilan — cth. gincu, bedak asas, maskara (3m)§§(i) 1. Make-up cosmetics: Beautify face/appearance — e.g. lipstick, foundation, mascara (3m)",
            "2. Kosmetik perawatan (Treatment): Merawat dan melindungi kulit/rambut — cth. krim pelembap, pelindung matahari, pencuci muka (3m)§§2. Treatment cosmetics: Treat and protect skin/hair — e.g. moisturiser, sunscreen, facial cleanser (3m)",
            "3. Pewangi (Fragrance): Memberi haruman menyegarkan — cth. minyak wangi, deodoran (3m)§§3. Fragrances: Provide pleasant scent — e.g. perfume, deodorant (3m)",
            "(ii) Merkuri — merosakkan buah pinggang dan sistem saraf (atau hidrokuinon/tretinoin/betametason — kerengsaan kulit/kulit nipis) (2m)§§(ii) Mercury — kidney and nervous system damage (or hydroquinone/tretinoin — skin irritation/thinning) (2m)"
          ],
          examinerNote: "Tiga kategori kosmetik KSSM: Rias (Make-up), Perawatan (Treatment) dan Pewangi (Fragrance).§§Three KSSM cosmetic classes: Make-up, Treatment, and Fragrance."
        }
      ]
    },
    {
      id: "mip25-k2-t5-b5-5",
      chapterId: "T5-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 5,
      topic: "Bab 5: Teknologi Hijau (Elektro-penggumpalan Air Sisa) & Bahan Tambah Makanan (Soalan 5 — Esei)§§Chapter 5: Green Technology (Wastewater Electrocoagulation) & Food Additives (Q5 — Essay)",
      intro: "Pengurusan air larut resap tapak pelupusan sampah menggunakan kaedah teknologi hijau. Jeruk mangga pula mengandungi ramuan: mangga segar, gula, asid benzoik dan perisa.§§Landfill leachate management applies green technology. Pickled mango contains: fresh mango, sugar, benzoic acid and flavouring.",
      parts: [
        {
          id: "mip25-t5b5-5a",
          label: "(a)(i) Nyatakan maksud teknologi hijau. (1m) (ii) Terangkan rawatan air larut resap melalui kaedah elektro-penggumpalan serta kelebihan dan manfaat hasilnya. (5m) (iii) Huraikan aktiviti makmal elektro-penggumpalan air sisa mengandungi ion Cu²⁺ menggunakan elektrod karbon (sertakan gambar rajah berlabel, prosedur dan setengah persamaan di katod). (7m)§§(a)(i) Define green technology. (1m) (ii) Explain landfill leachate treatment via electrocoagulation, its advantages and benefits. (5m) (iii) Describe a lab electrocoagulation activity on Cu²⁺ wastewater using carbon electrodes (include diagram, procedure and cathode half-equation). (7m)",
          marks: 13,
          schemeSvg: SVG_T5B5_Q5_SCH,
          points: [
            "(i) Pembangunan dan aplikasi produk, peralatan serta sistem untuk memelihara alam sekitar dan meminimumkan kesan negatif aktiviti manusia (1m)§§(i) Development and application of products, equipment and systems to conserve the environment and minimise negative human impact (1m)",
            "(ii) Kaedah: Elektro-penggumpalan / Electrocoagulation (1m) [Nota Audit: Versi BI PDF asal tersilap menterjemah sebagai 'Electro-welding' — telah dibetulkan kepada 'Electrocoagulation'.] Kelebihan: Menggumpalkan bahan cemar membentuk flok/enap cemar yang mudah diasingkan daripada air (2m). Manfaat: Enap cemar boleh dijadikan baja pertanian dan air terawat boleh diguna semula untuk pengairan/pencucian (2m)§§(ii) Method: Electrocoagulation (1m) [Audit Note: Original PDF EN mistranslated as 'Electro-welding' — fixed to 'Electrocoagulation'.] Advantage: Coagulates pollutants into floc/sludge easily separated from water (2m). Benefits: Sludge used as fertiliser; treated water reused for irrigation (2m)",
            "(iii) Rajah berlabel: Bikar berisi air sisa (Cu²⁺), 2 elektrod karbon, bateri dan wayar penyambung (2m). Prosedur: Celupkan kedua-dua elektrod karbon ke dalam bikar berisi sampel air sisa, sambungkan ke bateri 6 V selama 15 minit, perhatikan pembentukan enap cemar/flok dan turaskan campuran (3m). Setengah persamaan katod: Cu²⁺ + 2e⁻ → Cu (2m)§§(iii) Labelled diagram: Beaker with wastewater (Cu²⁺), 2 carbon electrodes, battery, wires (2m). Procedure: Dip both carbon electrodes into wastewater, connect 6 V battery for 15 min, observe floc/sludge formation and filter mixture (3m). Cathode half-eq: Cu²⁺ + 2e⁻ → Cu (2m)"
          ],
          examinerNote: "Istilah rasmi KSSM DLP ialah 'Electrocoagulation' (bukan electro-welding!).§§Official KSSM DLP term is 'Electrocoagulation' (never electro-welding!)."
        },
        {
          id: "mip25-t5b5-5b",
          label: "(b)(i) Nyatakan maksud bahan tambah makanan. (1m) (ii) Kenal pasti dua bahan tambah makanan dalam jeruk mangga serta jenis dan fungsinya. (4m) (iii) Ramuan manakah tidak sesuai untuk pesakit diabetes dan cadangkan satu pengganti. (2m)§§(b)(i) Define food additive. (1m) (ii) Identify two food additives in pickled mango, their types and functions. (4m) (iii) Which ingredient is unsuitable for diabetics and suggest a substitute. (2m)",
          marks: 7,
          points: [
            "(i) Bahan semula jadi atau sintetik yang ditambahkan ke dalam makanan untuk mencegah kerosakan atau memperbaiki rupa, rasa atau tekstur (1m)§§(i) Natural or synthetic substance added to food to prevent spoilage or improve appearance, taste or texture (1m)",
            "(ii) 1. Asid benzoik — Pengawet: melambatkan atau merencat pertumbuhan bakteria dan kulat supaya makanan tahan lebih lama (2m)§§(ii) 1. Benzoic acid — Preservative: slows/inhibits bacterial and fungal growth for longer shelf life (2m)",
            "2. Perisa — Agen perisa: mengembalikan atau meningkatkan rasa makanan yang hilang semasa pemprosesan (2m)§§2. Flavouring — Flavouring agent: restores or enhances flavour lost during processing (2m)",
            "(iii) Tidak sesuai: Gula (1m); Pengganti: Stevia / aspartam / sorbitol (pemanis tanpa kalori) (1m)§§(iii) Unsuitable: Sugar (1m); Substitute: Stevia / aspartame / sorbitol (1m)"
          ],
          examinerNote: "Gula juga bertindak sebagai pengawet semula jadi dalam jeruk, namun pesakit diabetes perlu menggantikannya dengan stevia atau aspartam.§§Sugar acts as a natural preservative too, but diabetics should replace it with stevia or aspartame."
        }
      ]
    }
  );
})();
