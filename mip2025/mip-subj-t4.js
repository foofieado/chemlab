/* ==========================================================================
   Mutiara ChemLab — MIP 2025 JPNT (Modul Intervensi Pembelajaran SPM 2025)
   Bank Soalan Subjektif (Struktur & Esei) Tingkatan 4 (35 Soalan • Bab 2–8)
   Lengkap dengan Rajah Soalan SVG, Rajah Skema SVG, Jadual & Audit Ralat KSSM
   ========================================================================== */

(function () {
  "use strict";

  window.MIP2025_SUBJ = window.MIP2025_SUBJ || [];

  /* ==================== HELPER RAJAH SVG SUBJEKTIF T4 ==================== */
  const SVG_ATOM_Q_SCH = `<svg viewBox="0 0 210 190" class="cq-svg" role="img" aria-label="Struktur atom Q (11p, 12n, 2.8.1)">
    <rect width="210" height="190" rx="10" fill="#ffffff"/>
    <circle cx="105" cy="92" r="70" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="105" cy="92" r="50" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="105" cy="92" r="30" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <circle cx="105" cy="92" r="18" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
    <text x="105" y="89" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">11p</text>
    <text x="105" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">12n</text>
    <g fill="#0284c7">
      <circle cx="105" cy="62" r="3.5"/><circle cx="105" cy="122" r="3.5"/>
      <circle cx="101" cy="42" r="3.2"/><circle cx="109" cy="42" r="3.2"/>
      <circle cx="101" cy="142" r="3.2"/><circle cx="109" cy="142" r="3.2"/>
      <circle cx="55" cy="88" r="3.2"/><circle cx="55" cy="96" r="3.2"/>
      <circle cx="155" cy="88" r="3.2"/><circle cx="155" cy="96" r="3.2"/>
      <circle cx="105" cy="22" r="4" fill="#dc2626"/>
    </g>
    <text x="105" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Atom Q (2.8.1)</text>
  </svg>`;

  const SVG_HEATING_LAURIC = `<svg viewBox="0 0 340 190" class="cq-svg" role="img" aria-label="Graf 2 Lengkung pemanasan asid laurik">
    <rect width="340" height="190" rx="10" fill="#ffffff"/>
    <line x1="76" y1="152" x2="288" y2="152" stroke="#0f172a" stroke-width="2"/><polygon points="292,152 284,148 284,156" fill="#0f172a"/>
    <line x1="76" y1="152" x2="76" y2="30" stroke="#0f172a" stroke-width="2"/><polygon points="76,26 72,34 80,34" fill="#0f172a"/>
    <polyline points="76,120 124,78 202,78 246,40" fill="none" stroke="#0284c7" stroke-width="2.6"/>
    <line x1="76" y1="78" x2="124" y2="78" stroke="#dc2626" stroke-dasharray="4 3" stroke-width="1.4"/>
    <text x="64" y="82" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">T₁</text>
    <text x="64" y="124" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">T₀</text>
    <text x="90" y="118" font-size="12" font-weight="800" fill="#0f172a">W</text>
    <text x="122" y="94" font-size="12" font-weight="800" fill="#0f172a">X</text>
    <text x="200" y="94" font-size="12" font-weight="800" fill="#0f172a">Y</text>
    <text x="228" y="48" font-size="12" font-weight="800" fill="#0f172a">Z</text>
    <text x="76" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Suhu / Temperature (°C)</text>
    <text x="294" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Masa / Time (s)</text>
    <text x="170" y="182" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Graf 2 / Graph 2</text>
  </svg>`;

  const SVG_COOLING_SCH = `<svg viewBox="0 0 320 175" class="cq-svg" role="img" aria-label="Skema graf penyejukan asid laurik">
    <rect width="320" height="175" rx="10" fill="#ffffff"/>
    <line x1="70" y1="142" x2="278" y2="142" stroke="#0f172a" stroke-width="2"/><polygon points="282,142 274,138 274,146" fill="#0f172a"/>
    <line x1="70" y1="142" x2="70" y2="26" stroke="#0f172a" stroke-width="2"/><polygon points="70,22 66,30 74,30" fill="#0f172a"/>
    <polyline points="70,40 108,82 184,82 224,122" fill="none" stroke="#059669" stroke-width="2.6"/>
    <line x1="70" y1="82" x2="108" y2="82" stroke="#dc2626" stroke-dasharray="4 3"/>
    <line x1="70" y1="122" x2="224" y2="122" stroke="#64748b" stroke-dasharray="4 3"/>
    <text x="60" y="86" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">T₁</text>
    <text x="60" y="126" text-anchor="end" font-size="11.5" font-weight="700" fill="#0f172a">T₀</text>
    <text x="70" y="14" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Suhu / Temp (°C)</text>
    <text x="275" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Masa / Time (s)</text>
  </svg>`;

  const SVG_THREE_STATES = `<svg viewBox="0 0 420 140" class="cq-svg" role="img" aria-label="Rajah 3 Tiga keadaan jirim P ais, Q air, R stim">
    <rect width="420" height="140" rx="10" fill="#ffffff"/>
    <!-- P: Kiub ais -->
    <g stroke="#0284c7" stroke-width="1.8" fill="#e0f2fe">
      <rect x="34" y="48" width="38" height="38" rx="5"/><rect x="66" y="34" width="38" height="38" rx="5"/><rect x="78" y="54" width="38" height="38" rx="5"/>
    </g>
    <text x="75" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">P (Ais / Ice)</text>
    <!-- Q: Gelas air -->
    <path d="M180 28 L186 96 H234 L240 28 Z" fill="#bae6fd" stroke="#0f172a" stroke-width="1.8"/>
    <ellipse cx="210" cy="42" rx="28" ry="5" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.2"/>
    <text x="210" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Q (Air / Water)</text>
    <!-- R: Cerek + Stim -->
    <path d="M324 94 H386 Q390 52 355 50 Q320 52 324 94 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M326 68 L306 54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    <g fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"><circle cx="294" cy="44" r="9"/><circle cx="284" cy="34" r="11"/><circle cx="304" cy="28" r="10"/></g>
    <text x="345" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">R (Stim / Steam)</text>
    <text x="210" y="133" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 3 / Diagram 3</text>
  </svg>`;

  const SVG_LIMONENE = `<svg viewBox="0 0 260 195" class="cq-svg" role="img" aria-label="Rajah 2 Formula struktur limonena C10H16">
    <rect width="260" height="195" rx="10" fill="#ffffff"/>
    <polygon points="130,52 172,72 172,112 130,132 88,112 88,72" fill="none" stroke="#0f172a" stroke-width="2"/>
    <line x1="133" y1="58" x2="167" y2="75" stroke="#dc2626" stroke-width="2"/>
    <line x1="130" y1="52" x2="130" y2="28" stroke="#0f172a" stroke-width="2"/>
    <line x1="130" y1="132" x2="130" y2="152" stroke="#0f172a" stroke-width="2"/>
    <line x1="127" y1="154" x2="104" y2="168" stroke="#dc2626" stroke-width="2"/>
    <line x1="131" y1="158" x2="108" y2="172" stroke="#dc2626" stroke-width="2"/>
    <line x1="134" y1="154" x2="158" y2="168" stroke="#0f172a" stroke-width="2"/>
    <g font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">
      <text x="130" y="22">CH₃</text><text x="130" y="48">C</text>
      <text x="184" y="75">CH</text><text x="186" y="116">CH₂</text>
      <text x="72" y="75">H₂C</text><text x="72" y="116">H₂C</text>
      <text x="130" y="128">CH</text><text x="130" y="156">C</text>
      <text x="94" y="180">CH₂</text><text x="170" y="180">CH₃</text>
    </g>
    <text x="130" y="192" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Rajah 2: Limonena / Limonene</text>
  </svg>`;

  const SVG_MGO_BALANCES = `<svg viewBox="0 0 460 150" class="cq-svg" role="img" aria-label="Rajah 3.1 Bacaan neraca elektronik eksperimen MgO">
    <rect width="460" height="150" rx="10" fill="#ffffff"/>
    <!-- Balance 1 -->
    <path d="M40 34 L48 64 H104 L112 34 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <ellipse cx="76" cy="34" rx="38" ry="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="26" y="68" width="100" height="36" rx="4" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.8"/>
    <text x="76" y="91" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">14.6303 g</text>
    <text x="76" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Mangkuk pijar + penutup</text>
    <!-- Balance 2 -->
    <path d="M194 34 L202 64 H258 L266 34 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <ellipse cx="230" cy="34" rx="38" ry="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M214 56 Q222 44 230 56 Q238 44 246 56" fill="none" stroke="#475569" stroke-width="2.2"/>
    <rect x="180" y="68" width="100" height="36" rx="4" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8"/>
    <text x="230" y="91" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">17.0303 g</text>
    <text x="230" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">+ Pita magnesium / Mg</text>
    <!-- Balance 3 -->
    <path d="M348 34 L356 64 H412 L420 34 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <ellipse cx="384" cy="34" rx="38" ry="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="364" y="54" width="40" height="8" rx="3" fill="#cbd5e1" stroke="#334155"/>
    <rect x="334" y="68" width="100" height="36" rx="4" fill="#dcfce7" stroke="#0f172a" stroke-width="1.8"/>
    <text x="384" y="91" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">18.6303 g</text>
    <text x="384" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">+ Magnesium oksida / MgO</text>
    <text x="230" y="142" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 3.1 / Diagram 3.1</text>
  </svg>`;

  const SVG_PT_PARTIAL = `<svg viewBox="0 0 420 155" class="cq-svg" role="img" aria-label="Rajah 1 Sebahagian Jadual Berkala Unsur P Q R S T U">
    <rect width="420" height="155" rx="10" fill="#ffffff"/>
    <g font-size="11" font-weight="700" fill="#475569" text-anchor="middle">
      <text x="48" y="20">1</text><text x="82" y="20">2</text>
      <text x="218" y="20">13</text><text x="252" y="20">14</text><text x="286" y="20">15</text><text x="320" y="20">16</text><text x="354" y="20">17</text><text x="388" y="20">18</text>
    </g>
    <!-- Sel-sel Jadual Berkala -->
    <g fill="#f8fafc" stroke="#0f172a" stroke-width="1.5">
      <rect x="31" y="26" width="34" height="26"/><rect x="371" y="26" width="34" height="26"/>
      <rect x="31" y="52" width="34" height="26"/><rect x="65" y="52" width="34" height="26"/>
      <rect x="201" y="52" width="34" height="26"/><rect x="235" y="52" width="34" height="26"/><rect x="269" y="52" width="34" height="26"/><rect x="303" y="52" width="34" height="26"/><rect x="337" y="52" width="34" height="26"/><rect x="371" y="52" width="34" height="26"/>
      <rect x="31" y="78" width="34" height="26"/><rect x="65" y="78" width="34" height="26"/>
      <rect x="201" y="78" width="34" height="26"/><rect x="235" y="78" width="34" height="26"/><rect x="269" y="78" width="34" height="26"/><rect x="303" y="78" width="34" height="26"/><rect x="337" y="78" width="34" height="26"/><rect x="371" y="78" width="34" height="26"/>
      <rect x="31" y="104" width="374" height="24"/>
    </g>
    <g font-size="14" font-weight="800" fill="#0284c7" text-anchor="middle">
      <text x="48" y="44">P</text><text x="48" y="96">Q</text>
      <text x="252" y="70">R</text><text x="354" y="70">S</text>
      <text x="218" y="96">T</text><text x="320" y="96">U</text>
    </g>
    <text x="210" y="146" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 1 / Diagram 1</text>
  </svg>`;

  const SVG_LI_NA = `<svg viewBox="0 0 360 165" class="cq-svg" role="img" aria-label="Rajah 4.1 Susunan elektron Litium dan Natrium">
    <rect width="360" height="165" rx="10" fill="#ffffff"/>
    <!-- Litium (2.1) -->
    <circle cx="105" cy="72" r="44" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="105" cy="72" r="24" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <circle cx="105" cy="72" r="7" fill="#0f172a"/>
    <g font-size="13" font-weight="800" fill="#0284c7" text-anchor="middle"><text x="81" y="76">×</text><text x="129" y="76">×</text><text x="149" y="76" fill="#dc2626">×</text></g>
    <text x="105" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Litium / Lithium (2.1)</text>
    <!-- Natrium (2.8.1) -->
    <circle cx="255" cy="72" r="54" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="255" cy="72" r="36" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="255" cy="72" r="18" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <circle cx="255" cy="72" r="7" fill="#0f172a"/>
    <g font-size="11" font-weight="800" fill="#0284c7" text-anchor="middle">
      <text x="237" y="76">×</text><text x="273" y="76">×</text>
      <text x="251" y="40">×</text><text x="259" y="40">×</text>
      <text x="251" y="112">×</text><text x="259" y="112">×</text>
      <text x="219" y="72">×</text><text x="219" y="80">×</text>
      <text x="291" y="72">×</text><text x="291" y="80">×</text>
      <text x="309" y="76" fill="#dc2626">×</text>
    </g>
    <text x="255" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Natrium / Sodium (2.8.1)</text>
    <text x="180" y="158" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 4.1 / Diagram 4.1</text>
  </svg>`;

  const SVG_NACL_IONIC = `<svg viewBox="0 0 360 155" class="cq-svg" role="img" aria-label="Rajah 2.1 Sebatian ion natrium klorida NaCl">
    <rect width="360" height="155" rx="10" fill="#ffffff"/>
    <!-- Na+ -->
    <path d="M52 22 H40 V126 H52 M140 22 H152 V126 H140" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="157" y="28" font-size="14" font-weight="800" fill="#dc2626">+</text>
    <circle cx="96" cy="74" r="38" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="96" cy="74" r="22" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="96" y="79" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Na</text>
    <!-- Cl- -->
    <path d="M196 18 H184 V130 H196 M304 18 H316 V130 H304" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="322" y="28" font-size="16" font-weight="800" fill="#2563eb">−</text>
    <circle cx="250" cy="74" r="46" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="250" cy="74" r="31" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="250" cy="74" r="17" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="250" y="79" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Cl</text>
    <text x="96" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">[Na]⁺ (2.8)</text>
    <text x="250" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">[Cl]⁻ (2.8.8)</text>
  </svg>`;

  const SVG_SET_AB_COND = `<svg viewBox="0 0 440 190" class="cq-svg" role="img" aria-label="Rajah 3.1 Kekonduksian elektrik Set A cecair XCl4 vs Set B larutan YCl">
    <rect width="440" height="190" rx="10" fill="#ffffff"/>
    <rect x="175" y="10" width="90" height="28" rx="5" fill="#fef3c7" stroke="#0f172a" stroke-width="1.5"/>
    <text x="220" y="28" text-anchor="middle" font-size="11.5" font-weight="700">Klorin / Cl₂</text>
    <line x1="175" y1="36" x2="108" y2="62" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="265" y1="36" x2="332" y2="62" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Set A: XCl4 (mentol padam) -->
    <rect x="64" y="64" width="88" height="24" rx="5" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.5"/>
    <text x="108" y="80" text-anchor="middle" font-size="11.5" font-weight="800">Cecair XCl₄</text>
    <path d="M76 116 V96 H140 V116" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="140" cy="106" r="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M58 122 V164 H158 V122" fill="#f8fafc" stroke="#0f172a" stroke-width="1.7"/>
    <rect x="72" y="114" width="8" height="38" fill="#334155"/><rect x="136" y="114" width="8" height="38" fill="#334155"/>
    <text x="108" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#64748b">SET A (Mentol padam)</text>
    <!-- Set B: YCl (mentol menyala) -->
    <rect x="288" y="64" width="88" height="24" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
    <text x="332" y="80" text-anchor="middle" font-size="11.5" font-weight="800">Akueus YCl</text>
    <path d="M300 116 V96 H364 V116" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="364" cy="106" r="8" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
    <path d="M282 122 V164 H382 V122" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.7"/>
    <rect x="296" y="114" width="8" height="38" fill="#334155"/><rect x="360" y="114" width="8" height="38" fill="#334155"/>
    <text x="332" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">SET B (Mentol menyala)</text>
  </svg>`;

  const SVG_TR2_CO2 = `<svg viewBox="0 0 380 140" class="cq-svg" role="img" aria-label="Rajah 5.1 Susunan elektron molekul TR2 (CO2)">
    <rect width="380" height="140" rx="10" fill="#ffffff"/>
    <!-- R kiri (2.6) -->
    <circle cx="110" cy="68" r="44" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="110" cy="68" r="22" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="110" y="73" text-anchor="middle" font-size="15" font-weight="800">R</text>
    <!-- T tengah (2.4) -->
    <circle cx="190" cy="68" r="44" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="190" cy="68" r="22" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="190" y="73" text-anchor="middle" font-size="15" font-weight="800">T</text>
    <!-- R kanan (2.6) -->
    <circle cx="270" cy="68" r="44" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="270" cy="68" r="22" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="270" y="73" text-anchor="middle" font-size="15" font-weight="800">R</text>
    <!-- 2 pasang elektron dikongsi pada setiap pertindihan -->
    <g fill="#dc2626">
      <circle cx="150" cy="56" r="3.2"/><circle cx="150" cy="64" r="3.2"/><circle cx="150" cy="72" r="3.2"/><circle cx="150" cy="80" r="3.2"/>
      <circle cx="230" cy="56" r="3.2"/><circle cx="230" cy="64" r="3.2"/><circle cx="230" cy="72" r="3.2"/><circle cx="230" cy="80" r="3.2"/>
    </g>
    <g fill="#0284c7">
      <circle cx="106" cy="24" r="3"/><circle cx="114" cy="24" r="3"/><circle cx="106" cy="112" r="3"/><circle cx="114" cy="112" r="3"/>
      <circle cx="266" cy="24" r="3"/><circle cx="274" cy="24" r="3"/><circle cx="266" cy="112" r="3"/><circle cx="274" cy="112" r="3"/>
      <circle cx="110" cy="46" r="2.8"/><circle cx="110" cy="90" r="2.8"/><circle cx="190" cy="46" r="2.8"/><circle cx="190" cy="90" r="2.8"/><circle cx="270" cy="46" r="2.8"/><circle cx="270" cy="90" r="2.8"/>
    </g>
    <text x="190" y="132" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 5.1: Molekul TR₂ / Molecule TR₂</text>
  </svg>`;

  const SVG_TITR_H2SO4 = `<svg viewBox="0 0 360 190" class="cq-svg" role="img" aria-label="Rajah 2.1 Pentitratan H2SO4 dan NaOH">
    <rect width="360" height="190" rx="10" fill="#ffffff"/>
    <rect x="116" y="16" width="16" height="86" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="112" y1="88" x2="136" y2="88" stroke="#dc2626" stroke-width="3"/>
    <path d="M114 126 L98 168 H150 L134 126 Z" fill="#fef08a" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="124" cy="112" r="2.5" fill="#0284c7"/>
    <line x1="132" y1="48" x2="176" y2="48" stroke="#0f172a" stroke-width="1.2"/>
    <text x="182" y="46" font-size="11" font-weight="700" fill="#0f172a">Asid sulfurik 0.5 mol dm⁻³</text>
    <text x="182" y="59" font-size="10" font-style="italic" fill="#475569">Sulphuric acid 0.5 mol dm⁻³</text>
    <line x1="142" y1="146" x2="176" y2="134" stroke="#0f172a" stroke-width="1.2"/>
    <text x="182" y="128" font-size="11" font-weight="700" fill="#0f172a">25 cm³ NaOH 0.5 mol dm⁻³</text>
    <text x="182" y="142" font-size="10.5" font-weight="700" fill="#d97706">+ metil jingga / methyl orange</text>
    <text x="180" y="184" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 2.1 / Diagram 2.1</text>
  </svg>`;

  const SVG_CONT_VAR_GRAPH = `<svg viewBox="0 0 380 205" class="cq-svg" role="img" aria-label="Rajah 2 Graf kaedah perubahan berterusan PbCrO4">
    <rect width="380" height="205" rx="10" fill="#ffffff"/>
    <line x1="68" y1="162" x2="320" y2="162" stroke="#0f172a" stroke-width="2"/><polygon points="324,162 316,158 316,166" fill="#0f172a"/>
    <line x1="68" y1="162" x2="68" y2="28" stroke="#0f172a" stroke-width="2"/><polygon points="68,24 64,32 72,32" fill="#0f172a"/>
    <!-- Grid halus -->
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="68" y1="142" x2="306" y2="142"/><line x1="68" y1="122" x2="306" y2="122"/><line x1="68" y1="102" x2="306" y2="102"/><line x1="68" y1="82" x2="306" y2="82"/><line x1="68" y1="62" x2="306" y2="62"/><line x1="68" y1="42" x2="306" y2="42"/>
    </g>
    <!-- Garis graf -->
    <polyline points="68,162 218,42 278,42" fill="none" stroke="#0284c7" stroke-width="2.6"/>
    <line x1="218" y1="42" x2="218" y2="162" stroke="#dc2626" stroke-dasharray="4 3" stroke-width="1.5"/>
    <g fill="#dc2626"><circle cx="98" cy="138" r="3"/><circle cx="128" cy="114" r="3"/><circle cx="158" cy="90" r="3"/><circle cx="188" cy="66" r="3"/><circle cx="218" cy="42" r="3.5"/><circle cx="248" cy="42" r="3"/><circle cx="278" cy="42" r="3"/></g>
    <g font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="end">
      <text x="60" y="46">3.0</text><text x="60" y="66">2.5</text><text x="60" y="86">2.0</text><text x="60" y="106">1.5</text><text x="60" y="126">1.0</text><text x="60" y="146">0.5</text><text x="60" y="166">0</text>
    </g>
    <g font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">
      <text x="98" y="176">1</text><text x="128" y="176">2</text><text x="158" y="176">3</text><text x="188" y="176">4</text><text x="218" y="176" fill="#dc2626">5</text><text x="248" y="176">6</text><text x="278" y="176">7</text>
    </g>
    <text x="68" y="14" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Tinggi mendakan / Height (cm)</text>
    <text x="200" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Isi padu K₂CrO₄ / Volume of K₂CrO₄ (cm³)</text>
  </svg>`;

  const SVG_SALT_Q_FLOW = `<svg viewBox="0 0 460 190" class="cq-svg" role="img" aria-label="Rajah 4.2 Carta alir tindak balas garam biru Q">
    <rect width="460" height="190" rx="10" fill="#ffffff"/>
    <rect x="14" y="18" width="108" height="40" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="68" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Pepejal biru Q</text>
    <text x="68" y="49" text-anchor="middle" font-size="9.5" font-style="italic" fill="#1d4ed8">Blue solid Q</text>
    <line x1="122" y1="38" x2="174" y2="38" stroke="#0f172a" stroke-width="1.7"/><polygon points="178,38 171,34 171,42" fill="#0f172a"/>
    <text x="150" y="28" text-anchor="middle" font-size="9" font-weight="700">TB I (Δ)</text>
    <rect x="180" y="18" width="104" height="40" rx="6" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
    <text x="232" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Pepejal hitam R</text>
    <text x="232" y="49" text-anchor="middle" font-size="9.5" font-style="italic" fill="#e2e8f0">Black solid R</text>
    <text x="292" y="42" font-size="13" font-weight="800">+</text>
    <rect x="304" y="18" width="144" height="40" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <text x="376" y="35" text-anchor="middle" font-size="9.8" font-weight="700" fill="#92400e">Gas perang + Gas tak</text>
    <text x="376" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">berwarna (NO₂ + O₂)</text>
    <!-- TB II -->
    <line x1="232" y1="58" x2="232" y2="112" stroke="#0f172a" stroke-width="1.7"/><polygon points="232,116 228,109 236,109" fill="#0f172a"/>
    <text x="242" y="84" font-size="9.5" font-weight="700" fill="#0284c7">TB II: + HCl(ak)</text>
    <rect x="180" y="118" width="124" height="40" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
    <text x="242" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Larutan akueus biru T</text>
    <text x="242" y="148" text-anchor="middle" font-size="9" font-style="italic" fill="#0369a1">Blue aqueous sol. T</text>
    <!-- TB III -->
    <line x1="180" y1="138" x2="128" y2="138" stroke="#0f172a" stroke-width="1.7"/><polygon points="124,138 131,134 131,142" fill="#0f172a"/>
    <text x="152" y="128" text-anchor="middle" font-size="9" font-weight="700">TB III (+ X)</text>
    <rect x="14" y="116" width="108" height="46" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
    <text x="68" y="133" text-anchor="middle" font-size="9.8" font-weight="700" fill="#14532d">Mendakan hijau Y</text>
    <text x="68" y="147" text-anchor="middle" font-size="9" fill="#166534">+ Larutan akueus Z</text>
    <text x="230" y="182" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 4.2 / Diagram 4.2</text>
  </svg>`;

  const SVG_H2O2_RATE_CURVE = `<svg viewBox="0 0 360 185" class="cq-svg" role="img" aria-label="Rajah 4 Graf penguraian H2O2 dengan dan tanpa mangkin">
    <rect width="360" height="185" rx="10" fill="#ffffff"/>
    <line x1="72" y1="146" x2="292" y2="146" stroke="#0f172a" stroke-width="2"/><polygon points="296,146 288,142 288,150" fill="#0f172a"/>
    <line x1="72" y1="146" x2="72" y2="30" stroke="#0f172a" stroke-width="2"/><polygon points="72,26 68,34 76,34" fill="#0f172a"/>
    <!-- Lengkung A (dengan mangkin, lebih curam, aras sama) -->
    <path d="M72 146 Q94 64 148 56 L268 56" fill="none" stroke="#059669" stroke-width="2.6"/>
    <text x="108" y="74" font-size="14" font-weight="800" fill="#059669">A</text>
    <!-- Lengkung B (tanpa mangkin, lebih landai, aras sama) -->
    <path d="M72 146 Q140 82 222 56 L268 56" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="6 3"/>
    <text x="172" y="102" font-size="14" font-weight="800" fill="#0284c7">B</text>
    <text x="72" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Isi padu gas O₂ (cm³)</text>
    <text x="314" y="148" font-size="10.5" font-weight="700" fill="#0f172a">Masa (s)</text>
    <text x="180" y="176" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 4 / Diagram 4</text>
  </svg>`;

  const SVG_CATALYST_PROFILE_SCH = `<svg viewBox="0 0 360 185" class="cq-svg" role="img" aria-label="Skema profil tenaga eksotermik H2O2 dengan dan tanpa mangkin">
    <rect width="360" height="185" rx="10" fill="#ffffff"/>
    <line x1="60" y1="154" x2="320" y2="154" stroke="#0f172a" stroke-width="1.8"/><polygon points="324,154 316,150 316,158" fill="#0f172a"/>
    <line x1="60" y1="154" x2="60" y2="24" stroke="#0f172a" stroke-width="1.8"/><polygon points="60,20 56,28 64,28" fill="#0f172a"/>
    <!-- Aras bahan & hasil -->
    <line x1="60" y1="88" x2="112" y2="88" stroke="#0f172a" stroke-width="2"/>
    <line x1="242" y1="138" x2="306" y2="138" stroke="#0f172a" stroke-width="2"/>
    <text x="88" y="80" text-anchor="middle" font-size="11" font-weight="700">2H₂O₂</text>
    <text x="276" y="130" text-anchor="middle" font-size="11" font-weight="700">2H₂O + O₂</text>
    <!-- Tanpa mangkin (E'a lebih tinggi) -->
    <path d="M112 88 Q168 8 242 138" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <!-- Dengan mangkin (Ea lebih rendah) -->
    <path d="M112 88 Q168 46 242 138" fill="none" stroke="#059669" stroke-width="2.4" stroke-dasharray="5 3"/>
    <line x1="168" y1="88" x2="168" y2="42" stroke="#dc2626" stroke-width="1.4"/><text x="150" y="54" font-size="11" font-weight="800" fill="#dc2626">E'ₐ</text>
    <line x1="184" y1="88" x2="184" y2="62" stroke="#059669" stroke-width="1.4"/><text x="194" y="72" font-size="11" font-weight="800" fill="#059669">Eₐ</text>
    <text x="60" y="14" text-anchor="middle" font-size="10.5" font-weight="700">Tenaga / Energy</text>
    <text x="210" y="172" text-anchor="middle" font-size="10.5" font-weight="700">Lintasan tindak balas / Reaction pathway</text>
  </svg>`;

  const SVG_ALLOY_BRASS = `<svg viewBox="0 0 430 155" class="cq-svg" role="img" aria-label="Rajah 1 Susunan atom kuprum tulen kepada loyang">
    <rect width="430" height="155" rx="10" fill="#ffffff"/>
    <!-- Logam tulen (teratur) -->
    <g fill="#f8fafc" stroke="#0f172a" stroke-width="1.5">
      <circle cx="48" cy="40" r="10"/><circle cx="68" cy="40" r="10"/><circle cx="88" cy="40" r="10"/><circle cx="108" cy="40" r="10"/><circle cx="128" cy="40" r="10"/>
      <circle cx="48" cy="60" r="10"/><circle cx="68" cy="60" r="10"/><circle cx="88" cy="60" r="10"/><circle cx="108" cy="60" r="10"/><circle cx="128" cy="60" r="10"/>
      <circle cx="48" cy="80" r="10"/><circle cx="68" cy="80" r="10"/><circle cx="88" cy="80" r="10"/><circle cx="108" cy="80" r="10"/><circle cx="128" cy="80" r="10"/>
      <circle cx="48" cy="100" r="10"/><circle cx="68" cy="100" r="10"/><circle cx="88" cy="100" r="10"/><circle cx="108" cy="100" r="10"/><circle cx="128" cy="100" r="10"/>
    </g>
    <text x="88" y="128" text-anchor="middle" font-size="11" font-weight="700">Kuprum tulen / Pure Cu</text>
    <!-- Panah Proses X -->
    <line x1="158" y1="70" x2="232" y2="70" stroke="#0f172a" stroke-width="2.2"/><polygon points="236,70 228,65 228,75" fill="#0f172a"/>
    <text x="195" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">Proses X</text>
    <!-- Loyang (tidak teratur + atom Y besar/berbeza) -->
    <g fill="#f8fafc" stroke="#0f172a" stroke-width="1.5">
      <circle cx="268" cy="44" r="10"/><circle cx="290" cy="40" r="10"/><circle cx="314" cy="44" r="10"/><circle cx="338" cy="42" r="10"/><circle cx="360" cy="46" r="10"/>
      <circle cx="264" cy="66" r="10"/><circle cx="310" cy="66" r="10"/><circle cx="358" cy="68" r="10"/>
      <circle cx="272" cy="88" r="10"/><circle cx="294" cy="88" r="10"/><circle cx="334" cy="90" r="10"/><circle cx="356" cy="92" r="10"/>
      <circle cx="268" cy="106" r="10"/><circle cx="292" cy="106" r="10"/><circle cx="316" cy="106" r="10"/><circle cx="342" cy="106" r="10"/>
    </g>
    <circle cx="286" cy="66" r="13" fill="#0f172a"/><circle cx="334" cy="66" r="13" fill="#0f172a"/>
    <text x="386" y="34" font-size="10.5" font-weight="700" fill="#dc2626">Atom Y (Zn)</text>
    <text x="315" y="132" text-anchor="middle" font-size="11" font-weight="700">Loyang / Brass</text>
    <text x="215" y="148" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Rajah 1 / Diagram 1</text>
  </svg>`;

  window.MIP2025_SUBJ.push(
    /* ==================== MODUL 1 — T4 BAB 2: JIRIM & STRUKTUR ATOM (3 SOALAN) ==================== */
    {
      id: "mip25-k2-t4-b2-1",
      chapterId: "T4-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 2: Struktur Atom & Isotop (Soalan 1)§§Chapter 2: Atomic Structure & Isotopes (Q1)",
      intro: "Jadual 1 menunjukkan nombor proton dan bilangan neutron bagi empat atom P, Q, R dan S. Huruf bukan simbol sebenar unsur.§§Table 1 shows the proton number and number of neutrons of four atoms P, Q, R and S. Letters are not actual element symbols.",
      table: {
        caption: "Jadual 1 / Table 1",
        headers: ["Atom§§Atom", "Nombor proton§§Proton number", "Bilangan neutron§§Number of neutrons"],
        rows: [
          ["P", "10", "10"],
          ["Q", "11", "12"],
          ["R", "11", "13"],
          ["S", "12", "12"]
        ]
      },
      parts: [
        {
          id: "mip25-t4b2-1a",
          label: "(a) Apakah yang dimaksudkan dengan nombor proton? (b) Namakan zarah subatom bercas positif dalam atom.§§(a) What is meant by proton number? (b) Name the positively charged subatomic particle in an atom.",
          marks: 2,
          points: [
            "(a) Bilangan proton di dalam nukleus sesuatu atom (1m)§§(a) Number of protons in the nucleus of an atom (1m)",
            "(b) Proton (1m)§§(b) Proton (1m)"
          ],
          examinerNote: "Wajib menyebut 'di dalam nukleus sesuatu atom' bagi definisi nombor proton.§§Must include 'in the nucleus of an atom' for proton number."
        },
        {
          id: "mip25-t4b2-1c",
          label: "(c)(i) Nyatakan nombor nukleon bagi atom P. (ii) Nyatakan bilangan elektron bagi atom S.§§(c)(i) State the nucleon number of atom P. (ii) State the number of electrons of atom S.",
          marks: 2,
          points: [
            "(i) Nombor nukleon P = 10 + 10 = 20 (1m)§§(i) Nucleon number of P = 10 + 10 = 20 (1m)",
            "(ii) Bilangan elektron atom neutral S = bilangan proton = 12 (1m)§§(ii) Number of electrons in neutral atom S = number of protons = 12 (1m)"
          ],
          examinerNote: "Nombor nukleon = bilangan proton + bilangan neutron.§§Nucleon number = protons + neutrons."
        },
        {
          id: "mip25-t4b2-1d",
          label: "(d) Unsur-unsur manakah merupakan isotop? Terangkan. (e) Nyatakan satu kegunaan atom R (Na-24) dalam kehidupan harian.§§(d) Which atoms are isotopes? Explain. (e) State one use of atom R (Na-24) in daily life.",
          marks: 3,
          points: [
            "(d) Q dan R (1m)§§(d) Q and R (1m)",
            "Atom-atom unsur sama yang mempunyai bilangan proton sama (11) tetapi bilangan neutron berbeza (12 dan 13) (1m)§§Atoms of the same element with the same number of protons (11) but different numbers of neutrons (12 and 13) (1m)",
            "(e) Mengesan kebocoran paip bawah tanah (1m)§§(e) To detect leaks in underground pipes (1m)"
          ],
          examinerNote: "Atom R mempunyai 11 proton + 13 neutron = Natrium-24 (Na-24).§§Atom R has 11p + 13n = Sodium-24."
        },
        {
          id: "mip25-t4b2-1f",
          label: "(f) Berdasarkan Jadual 1: (i) Tulis perwakilan piawai bagi atom Q. (ii) Tulis susunan elektron bagi ion Q. (iii) Lukiskan struktur atom bagi atom Q.§§(f) Based on Table 1: (i) Write the standard representation of atom Q. (ii) Write the electron arrangement of ion Q. (iii) Draw the atomic structure of atom Q.",
          marks: 4,
          schemeSvg: SVG_ATOM_Q_SCH,
          points: [
            "(i) ²³₁₁Q (nombor nukleon 23 di atas kiri, nombor proton 11 di bawah kiri) (1m)§§(i) ²³₁₁Q (nucleon number 23 top-left, proton number 11 bottom-left) (1m)",
            "(ii) Ion Q⁺: 2.8 (1m)§§(ii) Ion Q⁺: 2.8 (1m)",
            "(iii) Lukisan struktur atom Q: Nukleus dilabel '11p, 12n' (1m) + 3 petala dengan susunan elektron 2.8.1 (1m)§§(iii) Atomic structure drawing of Q: Nucleus labelled '11p, 12n' (1m) + 3 shells with electron arrangement 2.8.1 (1m)"
          ],
          examinerNote: "Perhatikan perbezaan soalan: 'struktur atom' wajib tulis bilangan p dan n di dalam nukleus!§§Note: 'atomic structure' must show proton and neutron counts inside the nucleus!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b2-2",
      chapterId: "T4-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 2: Zarah Jirim & Lengkung Pemanasan Asid Laurik (Soalan 2)§§Chapter 2: Matter & Lauric Acid Heating Curve (Q2)",
      intro: "Jadual 2 menunjukkan tiga bahan dan formula kimianya, manakala Graf 2 menunjukkan lengkung pemanasan asid laurik, C₁₂H₂₄O₂.§§Table 2 shows three substances and their formulae, while Graph 2 shows the heating curve of lauric acid, C₁₂H₂₄O₂.",
      table: {
        caption: "Jadual 2 / Table 2",
        headers: ["Bahan§§Substance", "Formula kimia§§Chemical formula"],
        rows: [
          ["Air§§Water", "H₂O"],
          ["Magnesium§§Magnesium", "Mg"],
          ["Plumbum(II) bromida§§Lead(II) bromide", "PbBr₂"]
        ]
      },
      svg: SVG_HEATING_LAURIC,
      parts: [
        {
          id: "mip25-t4b2-2a",
          label: "(a) Berdasarkan Jadual 2: (i) Nyatakan satu bahan yang wujud sebagai atom. (ii) Bahan manakah mempunyai takat lebur paling rendah? (iii) Apakah keadaan jirim magnesium pada suhu bilik? (iv) Mengapakah PbBr₂ boleh mengkonduksikan elektrik dalam keadaan lebur?§§(a) Based on Table 2: (i) State one substance existing as atoms. (ii) Which has the lowest melting point? (iii) What is the state of matter of magnesium at room temperature? (iv) Why can molten PbBr₂ conduct electricity?",
          marks: 4,
          points: [
            "(i) Magnesium / Mg (1m)§§(i) Magnesium / Mg (1m)",
            "(ii) Air / H₂O (1m)§§(ii) Water / H₂O (1m)",
            "(iii) Pepejal (1m) [Nota Audit: Skema PDF asal tersalah tulis 'Atom'; soalan menanya 'keadaan jirim' → Pepejal.]§§(iii) Solid (1m) [Audit Note: Original PDF scheme wrongly wrote 'Atom'; question asks 'state of matter' → Solid.]",
            "(iv) Mempunyai ion-ion (Pb²⁺ dan Br⁻) yang bebas bergerak (1m)§§(iv) Has free-moving ions (Pb²⁺ and Br⁻) (1m)"
          ],
          examinerNote: "Jangan keliru antara 'jenis zarah' (atom/molekul/ion) dengan 'keadaan jirim' (pepejal/cecair/gas).§§Do not confuse 'type of particle' with 'state of matter'."
        },
        {
          id: "mip25-t4b2-2b",
          label: "(b) Berdasarkan Graf 2: (i) Maksud takat lebur. (ii) Takat lebur asid laurik. (iii) Pergerakan zarah pada peringkat WX. (iv) Susunan zarah pada YZ. (v) Kaedah pemanasan sesuai (takat lebur 43.0 °C). (vi) Lakar graf penyejukan hingga T₀. (vii) Keadaan asid laurik pada suhu bilik.§§(b) Based on Graph 2: (i) Meaning of melting point. (ii) Melting point of lauric acid. (iii) Particle movement at WX. (iv) Particle arrangement at YZ. (v) Suitable heating method (m.p. 43.0 °C). (vi) Sketch cooling curve to T₀. (vii) State at room temperature.",
          marks: 8,
          schemeSvg: SVG_COOLING_SCH,
          points: [
            "(i) Suhu malar apabila suatu bahan bertukar daripada pepejal kepada cecair pada tekanan tertentu (1m)§§(i) Constant temperature when a substance changes from solid to liquid at a specific pressure (1m)",
            "(ii) T₁ °C (1m)§§(ii) T₁ °C (1m)",
            "(iii) Zarah menyerap tenaga haba, tenaga kinetik bertambah dan bergetar lebih cepat pada kedudukan tetap (1m)§§(iii) Particles absorb heat, kinetic energy increases and vibrate faster at fixed positions (1m)",
            "(iv) Cecair: zarah tersusun rapat tetapi tidak teratur (1m)§§(iv) Liquid: particles closely packed but not orderly arranged (1m)",
            "(v) Kukus air (water bath) untuk pemanasan sekata (1m)§§(v) Water bath for even heating (1m)",
            "(vi) Graf penyejukan: paksi Suhu (°C) vs Masa (s) berlabel (1m) + lengkung menurun dengan garis mendatar malar pada T₁ hingga T₀ (1m)§§(vi) Cooling curve: labelled axes (1m) + downward curve with flat plateau at T₁ down to T₀ (1m)",
            "(vii) Pepejal (suhu bilik ≈ 25 °C < 43.0 °C) (1m)§§(vii) Solid (room temp ≈ 25 °C < 43.0 °C) (1m)"
          ],
          examinerNote: "Pastikan garis mendatar pada graf penyejukan sejajar dengan T₁ dan berakhir pada T₀.§§Ensure the flat plateau aligns with T₁ and ends at T₀."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b2-3",
      chapterId: "T4-B2",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 4,
      topic: "Bab 2: Teori Kinetik Jirim & Isotop Magnesium (Esei • Soalan 3)§§Chapter 2: Kinetic Theory & Magnesium Isotopes (Essay • Q3)",
      intro: "Rajah 3 menunjukkan tiga keadaan jirim P, Q dan R, manakala Jadual 3 menunjukkan maklumat tiga isotop magnesium.§§Diagram 3 shows three states of matter P, Q and R, while Table 3 shows information on three magnesium isotopes.",
      svg: SVG_THREE_STATES,
      table: {
        caption: "Jadual 3 / Table 3",
        headers: ["Isotop§§Isotope", "Nombor proton§§Proton number", "Kelimpahan semula jadi§§Natural abundance"],
        rows: [
          ["Magnesium-24", "12", "79.00%"],
          ["Magnesium-25", "12", "10.00%"],
          ["Magnesium-26", "12", "11.00%"]
        ]
      },
      parts: [
        {
          id: "mip25-t4b2-3a",
          label: "(a)(i) Nyatakan keadaan jirim bagi P, Q dan R. (ii) Dengan teori kinetik jirim, terangkan perubahan P→Q, P→R dan R→P meliputi proses, kandungan tenaga dan daya tarikan antara zarah.§§(a)(i) State the state of matter for P, Q and R. (ii) Using kinetic theory, explain changes P→Q, P→R and R→P including process, energy content and attraction forces.",
          marks: 12,
          points: [
            "(i) P: Pepejal (1m); Q: Cecair (1m); R: Gas (1m)§§(i) P: Solid (1m); Q: Liquid (1m); R: Gas (1m)",
            "(ii) P → Q (Peleburan / Melting): Haba diserap, tenaga kinetik meningkat, daya tarikan kuat antara zarah pepejal diatasi menjadi sederhana kuat dalam cecair (3m)§§(ii) P → Q (Melting): Heat absorbed, kinetic energy increases, strong solid forces overcome to moderately strong in liquid (3m)",
            "P → R (Pemejalwapan / Sublimation): Haba diserap, tenaga kinetik meningkat mendadak, daya tarikan kuat antara zarah pepejal diatasi sepenuhnya menjadi sangat lemah dalam gas (3m)§§P → R (Sublimation): Heat absorbed, kinetic energy increases greatly, strong forces overcome completely to very weak in gas (3m)",
            "R → P (Pemendapan / Deposition): Haba dibebaskan, tenaga kinetik menurun mendadak, daya tarikan sangat lemah antara zarah gas menjadi sangat kuat membentuk pepejal (3m) [Nota Audit: Skema PDF asal tersilap menulis Pembekuan/Pendidihan/Kondensasi — telah dibetulkan sepenuhnya.]§§R → P (Deposition): Heat released, kinetic energy decreases drastically, very weak gas forces become strong forming solid (3m) [Audit Note: Original PDF scheme wrongly listed Freezing/Boiling/Condensation — fully corrected.]"
          ],
          examinerNote: "Audit penting: Perhatikan P = Pepejal, Q = Cecair, R = Gas; jangan terkeliru arah perubahan keadaan jirim!§§Key audit: P = Solid, Q = Liquid, R = Gas; match each phase-change name accurately!"
        },
        {
          id: "mip25-t4b2-3b",
          label: "(b)(i) Maksud kelimpahan semula jadi, jenis zarah & keadaan fizik Mg pada suhu bilik. (ii) Bilangan neutron dan elektron bagi Mg-24, Mg-25, Mg-26. (iii) Lukis struktur atom Mg-25. (iv) Hitung JAR bagi magnesium.§§(b)(i) Meaning of natural abundance, particle type & physical state of Mg. (ii) Neutrons & electrons for Mg-24, Mg-25, Mg-26. (iii) Draw atomic structure of Mg-25. (iv) Calculate RAM of Mg.",
          marks: 10,
          points: [
            "(i) Kelimpahan semula jadi ialah peratusan isotop yang wujud dalam suatu sampel semula jadi unsur (1m); Zarah: Atom (1m); Keadaan fizik: Pepejal (1m)§§(i) Natural abundance is the percentage of isotopes present in a natural sample of an element (1m); Particle: Atom (1m); State: Solid (1m)",
            "(ii) Mg-24: 12n, 12e (1m); Mg-25: 13n, 12e (1m); Mg-26: 14n, 12e (1m)§§(ii) Mg-24: 12n, 12e (1m); Mg-25: 13n, 12e (1m); Mg-26: 14n, 12e (1m)",
            "(iii) Struktur atom Mg-25: Nukleus dilabel '12p, 13n' (1m) + 3 petala berisi susunan elektron 2.8.2 (1m)§§(iii) Atomic structure of Mg-25: Nucleus '12p, 13n' (1m) + 3 shells with 2.8.2 electrons (1m)",
            "(iv) JAR Mg = [(79.0×24) + (10.0×25) + (11.0×26)] / 100 (1m) = 24.32 (1m)§§(iv) RAM Mg = [(79.0×24) + (10.0×25) + (11.0×26)] / 100 (1m) = 24.32 (1m)"
          ],
          examinerNote: "Semua isotop magnesium mempunyai bilangan elektron yang SAMA (12), hanya bilangan neutron berbeza.§§All Mg isotopes have the SAME electron count (12); only neutron count differs."
        }
      ]
    },

    /* ==================== MODUL 2 — T4 BAB 3: KONSEP MOL & FORMULA (3 SOALAN) ==================== */
    {
      id: "mip25-k2-t4-b3-1",
      chapterId: "T4-B3",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 3: Persamaan Kimia & Stoikiometri CaCO₃ (Soalan 1)§§Chapter 3: Chemical Equations & CaCO₃ Stoichiometry (Q1)",
      intro: "Stalaktit dan stalagmit di dalam gua batu kapur terdiri daripada sebatian kalsium karbonat.§§Stalactites and stalagmites found in limestone caves are made of calcium carbonate.",
      parts: [
        {
          id: "mip25-t4b3-1ab",
          label: "(a) Nyatakan formula kimia bagi kalsium karbonat. (b) Tulis persamaan kimia seimbang bagi tindak balas kalsium karbonat dengan asid hidroklorik. (c) Tafsirkan persamaan daripada aspek kualitatif dan kuantitatif.§§(a) State the chemical formula of calcium carbonate. (b) Write the balanced chemical equation with hydrochloric acid. (c) Interpret qualitatively and quantitatively.",
          marks: 6,
          points: [
            "(a) CaCO₃ (1m)",
            "(b) CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O (formula betul 1m + seimbang 1m)§§(b) CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O (correct formulae 1m + balanced 1m)",
            "(c) Kualitatif: Bahan tindak balas ialah pepejal CaCO₃ dan larutan akueus HCl (1m); Hasil ialah larutan CaCl₂, gas CO₂ dan cecair H₂O (1m)§§(c) Qualitative: Reactants are solid CaCO₃ and aqueous HCl (1m); Products are aqueous CaCl₂, CO₂ gas and liquid H₂O (1m)",
            "Kuantitatif: 1 mol CaCO₃ bertindak balas dengan 2 mol HCl menghasilkan 1 mol CaCl₂, 1 mol gas CO₂ dan 1 mol H₂O (1m)§§Quantitative: 1 mol CaCO₃ reacts with 2 mol HCl to produce 1 mol CaCl₂, 1 mol CO₂ gas and 1 mol H₂O (1m)"
          ],
          examinerNote: "Tafsiran kualitatif menyebut bahan & hasil (+ keadaan fizik); kuantitatif menyebut nisbah mol.§§Qualitative states reactants/products; quantitative states mole ratio."
        },
        {
          id: "mip25-t4b3-1de",
          label: "(d) 10 g pepejal CaCO₃ dimasukkan ke dalam 10 cm³ HCl 1.0 mol dm⁻³. Hitungkan isi padu gas CO₂ terbebas pada STP. [JAR: Ca=40, C=12, O=16; Vm STP = 22.4 dm³] (e) Nyatakan jenis zarah dan keadaan fizik CaCO₃ pada suhu bilik.§§(d) 10 g solid CaCO₃ is placed in 10 cm³ of 1.0 mol dm⁻³ HCl. Calculate volume of CO₂ released at STP. (e) State the type of particle and physical state of CaCO₃ at room temperature.",
          marks: 5,
          points: [
            "(d) Bil. mol CaCO₃ = 10 / 100 = 0.10 mol; Bil. mol HCl = (1.0 × 10)/1000 = 0.01 mol (HCl ialah bahan pengehad!) (1m)§§(d) Moles CaCO₃ = 10 / 100 = 0.10 mol; Moles HCl = 0.01 mol (HCl is limiting!) (1m)",
            "Nisbah 2 mol HCl : 1 mol CO₂ → 0.01 mol HCl menghasilkan 0.005 mol CO₂ (1m)§§Ratio 2 mol HCl : 1 mol CO₂ → 0.01 mol HCl yields 0.005 mol CO₂ (1m)",
            "Isi padu CO₂ = 0.005 × 22.4 = 0.112 dm³ (112 cm³) (1m) [Nota Audit: Jika HCl berlebihan, 0.10 mol CaCO₃ → 2.24 dm³; skema PDF asal tersilap kira 0.1 × 22.4 = 0.224 dm³ dan mengabaikan HCl sebagai pengehad.]§§Volume of CO₂ = 0.005 × 22.4 = 0.112 dm³ (1m) [Audit Note: Original PDF scheme miscalculated 0.1 × 22.4 as 0.224 and overlooked HCl as limiting reactant.]",
            "(e) Jenis zarah: Ion (1m); Keadaan fizik: Pepejal (1m)§§(e) Type of particle: Ion (1m); Physical state: Solid (1m)"
          ],
          examinerNote: "Sentiasa semak bahan pengehad apabila jisim/mol KEDUA-DUA bahan tindak balas diberikan!§§Always check the limiting reactant when amounts of BOTH reactants are given!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b3-2",
      chapterId: "T4-B3",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 3: Formula Molekul, Formula Empirik & Peratus Komposisi Limonena (Soalan 2)§§Chapter 3: Molecular/Empirical Formula & % Composition of Limonene (Q2)",
      intro: "Rajah 2 menunjukkan formula struktur bagi sebatian limonena yang terdapat dalam buah-buahan sitrus seperti oren dan lemon.§§Diagram 2 shows the structural formula of limonene found in citrus fruits such as oranges and lemons.",
      svg: SVG_LIMONENE,
      parts: [
        {
          id: "mip25-t4b3-2ab",
          label: "(a) Apakah definisi bagi formula molekul? (b) Nyatakan formula molekul dan formula empirik bagi limonena.§§(a) Define molecular formula. (b) State the molecular formula and empirical formula of limonene.",
          marks: 3,
          points: [
            "(a) Formula kimia yang menunjukkan bilangan sebenar atom setiap unsur dalam satu molekul suatu sebatian (1m)§§(a) Chemical formula showing the actual number of atoms of each element in one molecule of a compound (1m)",
            "(b) Formula molekul: C₁₀H₁₆ (1m); Formula empirik: C₅H₈ (1m)§§(b) Molecular formula: C₁₀H₁₆ (1m); Empirical formula: C₅H₈ (1m)"
          ],
          examinerNote: "Kira teliti semua atom C (6 dalam gelang + 4 cabang = 10) dan H (16) daripada formula struktur.§§Count all C (6 ring + 4 branch = 10) and H (16) atoms carefully."
        },
        {
          id: "mip25-t4b3-2cd",
          label: "(c) Banding dan bezakan formula molekul dan formula empirik dari segi jenis unsur, bilangan atom setiap unsur dan jisim molekul relatif. (d) Hitungkan peratus komposisi unsur karbon dalam limonena. [JAR: C=12, H=1]§§(c) Compare and contrast both formulae in terms of elements, atom counts and relative mass. (d) Calculate percentage composition of carbon in limonene.",
          marks: 5,
          points: [
            "(c) Persamaan: Kedua-duanya mengandungi unsur yang sama iaitu karbon dan hidrogen (1m)§§(c) Similarity: Both contain the same elements, carbon and hydrogen (1m)",
            "Perbezaan bilangan atom: Formula molekul mempunyai 10 atom C dan 16 atom H manakala formula empirik mempunyai 5 atom C dan 8 atom H (1m)§§Difference in atoms: Molecular has 10 C & 16 H whereas empirical has 5 C & 8 H (1m)",
            "Perbezaan jisim relatif: Jisim molekul relatif C₁₀H₁₆ (136) ialah dua kali ganda jisim formula empirik C₅H₈ (68) (1m)§§Difference in relative mass: RMM of C₁₀H₁₆ (136) is twice the empirical formula mass of C₅H₈ (68) (1m)",
            "(d) % C = [10(12) / (10(12) + 16(1))] × 100% = (120 / 136) × 100% (1m) = 88.24% (1m)§§(d) % C = (120 / 136) × 100% (1m) = 88.24% (1m)"
          ],
          examinerNote: "Wajib menjawab ketiga-tiga aspek dalam (c) — jenis unsur, bilangan atom dan jisim relatif.§§Address all three comparison criteria in (c)."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b3-3",
      chapterId: "T4-B3",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 3: Eksperimen Formula Empirik MgO & CuO (Soalan 3)§§Chapter 3: Empirical Formula Experiments of MgO & CuO (Q3)",
      intro: "Rajah 3.1 menunjukkan bacaan jisim eksperimen penentuan formula empirik magnesium oksida, manakala bahagian (c) melibatkan penurunan kuprum(II) oksida dengan gas hidrogen.§§Diagram 3.1 shows mass readings for determining the empirical formula of magnesium oxide, while part (c) involves reducing copper(II) oxide with hydrogen gas.",
      svg: SVG_MGO_BALANCES,
      parts: [
        {
          id: "mip25-t4b3-3ab",
          label: "(a) Nyatakan definisi formula empirik. (b)(i) Tujuan membuka dan menutup penutup mangkuk pijar berselang-seli. (ii) Pemerhatian semasa pemanasan Mg. (iii) Hitung formula empirik MgO daripada Rajah 3.1. [JAR: Mg=24, O=16]§§(a) Define empirical formula. (b)(i) Purpose of opening and closing the crucible lid alternately. (ii) Observation during heating Mg. (iii) Calculate empirical formula of MgO.",
          marks: 8,
          points: [
            "(a) Formula kimia yang menunjukkan nisbah teringkas bilangan atom setiap unsur dalam suatu sebatian (1m)§§(a) Chemical formula showing the simplest ratio of atoms of each element in a compound (1m)",
            "(b)(i) Membuka penutup: membenarkan gas oksigen masuk untuk pembakaran lengkap Mg (1m); Menutup penutup: mengelakkan kehilangan wasap putih magnesium oksida (1m)§§(b)(i) Opening: allows oxygen in for complete combustion (1m); Closing: prevents escape of white MgO fumes (1m)",
            "(ii) Magnesium terbakar dengan nyalaan putih terang dan menghasilkan serbuk putih (1m)§§(ii) Magnesium burns with a bright white flame forming a white powder (1m)",
            "(iii) Jisim Mg = 17.0303 − 14.6303 = 2.4 g; Jisim O = 18.6303 − 17.0303 = 1.6 g (1m) → Mol Mg = 2.4/24 = 0.1 mol; Mol O = 1.6/16 = 0.1 mol (1m) → Nisbah teringkas 1 : 1 (1m) → Formula empirik: MgO (1m)§§(iii) Mass Mg = 2.4 g, O = 1.6 g (1m) → Mol Mg = 0.1, O = 0.1 (1m) → Simplest ratio 1 : 1 (1m) → Formula: MgO (1m)"
          ],
          examinerNote: "Tunjukkan jadual 4 baris (Jisim, Mol, Nisbah teringkas, Formula) untuk skor penuh 4/4 markah!§§Show the 4-row calculation table for full 4/4 marks!"
        },
        {
          id: "mip25-t4b3-3c",
          label: "(c) Bagi eksperimen CuO + gas hidrogen: (i) Tujuan penggunaan gas hidrogen. (ii) Persamaan kimia seimbang. (iii) Nyatakan satu logam lain yang sesuai menggantikan kuprum dan terangkan sebabnya.§§(c) For the CuO + hydrogen gas experiment: (i) Purpose of hydrogen gas. (ii) Balanced chemical equation. (iii) State one other suitable metal to replace copper and explain why.",
          marks: 5,
          points: [
            "(i) Menyingkirkan oksigen daripada kuprum(II) oksida (menurunkan CuO kepada Cu) (1m)§§(i) To remove oxygen from copper(II) oxide (reduce CuO to Cu) (1m)",
            "(ii) CuO + H₂ → Cu + H₂O (formula betul 1m + seimbang 1m)§§(ii) CuO + H₂ → Cu + H₂O (correct formulae 1m + balanced 1m)",
            "(iii) Plumbum / stanum (timah) / ferum (1m); Logam tersebut kurang reaktif daripada hidrogen, maka hidrogen dapat menyingkirkan oksigen daripada oksida logam tersebut (1m)§§(iii) Lead / tin / iron (1m); Less reactive than hydrogen, so hydrogen can remove oxygen from its metal oxide (1m)"
          ],
          examinerNote: "Jangan tulis Mg, Zn atau Al untuk kaedah gas hidrogen kerana logam tersebut lebih reaktif daripada hidrogen!§§Never list Mg, Zn or Al for the hydrogen reduction method!"
        }
      ]
    },

    /* ==================== MODUL 3 — T4 BAB 4: JADUAL BERKALA UNSUR (4 SOALAN) ==================== */
    {
      id: "mip25-k2-t4-b4-1",
      chapterId: "T4-B4",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 4: Penyusunan Unsur & Saiz Atom Merentasi Kala (Soalan 1)§§Chapter 4: Periodic Table Arrangement & Atomic Size Across Period (Q1)",
      intro: "Rajah 1 menunjukkan sebahagian daripada Jadual Berkala Unsur. P, Q, R, S, T dan U bukan simbol sebenar unsur.§§Diagram 1 shows part of the Periodic Table. P, Q, R, S, T and U are not actual element symbols.",
      svg: SVG_PT_PARTIAL,
      parts: [
        {
          id: "mip25-t4b4-1abc",
          label: "(a) Nyatakan prinsip asas penyusunan unsur dalam Jadual Berkala Unsur. (b) Unsur manakah logam Kumpulan 1? (c) Jika U mempunyai nombor nukleon 32 dan nombor proton 16: (i) tulis susunan elektron atom U, (ii) lukis rajah struktur atom U.§§(a) State the basic principle of arranging elements. (b) Which element is a Group 1 metal? (c) If U has nucleon number 32 and proton number 16: (i) write electron arrangement, (ii) draw atomic structure of U.",
          marks: 5,
          points: [
            "(a) Mengikut tertib pertambahan nombor proton (1m)§§(a) In increasing order of proton number (1m)",
            "(b) Q (atau P dan Q dalam lajur Kumpulan 1; Q ialah logam alkali Kumpulan 1) (1m)§§(b) Q (Group 1 alkali metal) (1m)",
            "(c)(i) 2.8.6 (1m)",
            "(c)(ii) Lukisan struktur atom U: Nukleus dilabel '16p, 16n' (1m) + 3 petala berisi susunan elektron 2.8.6 (1m)§§(c)(ii) Atomic structure of U: Nucleus '16p, 16n' (1m) + 3 shells with 2.8.6 electrons (1m)"
          ],
          examinerNote: "Nombor neutron U = 32 − 16 = 16.§§Neutrons of U = 32 − 16 = 16."
        },
        {
          id: "mip25-t4b4-1d",
          label: "(d) Bandingkan saiz atom bagi unsur R dan unsur S. Jelaskan jawapan anda.§§(d) Compare the atomic size of element R and element S. Explain your answer.",
          marks: 3,
          points: [
            "Saiz atom S lebih kecil daripada saiz atom R (1m)§§Atomic size of S is smaller than atom R (1m)",
            "Bilangan proton / cas positif nukleus atom S lebih besar daripada atom R (kedua-duanya mempunyai 2 petala) (1m)§§Number of protons / positive nuclear charge of atom S is greater than atom R (both have 2 shells) (1m)",
            "Daya tarikan nukleus atom S terhadap elektron pada petala lebih kuat, menarik elektron lebih rapat ke nukleus (1m) [Nota Audit: Skema PDF asal tersilap tukar R dan S dalam huraian — telah dibetulkan.]§§Nuclear attraction of atom S on shell electrons is stronger, pulling electrons closer to the nucleus (1m) [Audit Note: Original PDF scheme accidentally swapped R and S in explanation — corrected.]"
          ],
          examinerNote: "Merentasi Kala 2 dari kiri (R) ke kanan (S): nombor proton bertambah → tarikan nukleus bertambah → saiz atom mengecil.§§Across Period 2 left to right: proton number increases → stronger nuclear attraction → smaller atomic radius."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b4-2",
      chapterId: "T4-B4",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 4: Kumpulan 17 — Halogen (Soalan 2)§§Chapter 4: Group 17 — Halogens (Q2)",
      intro: "Jadual 2 menunjukkan keadaan fizik unsur Kumpulan 17 pada suhu bilik (Cl = Gas, Br = Cecair, I = Pepejal). Wul ferum panas bertindak balas dengan klorin membentuk sebatian halida perang.§§Table 2 shows the physical states of Group 17 elements at room temperature (Cl = Gas, Br = Liquid, I = Solid). Hot iron wool reacts with chlorine to form a brown halide.",
      parts: [
        {
          id: "mip25-t4b4-2ab",
          label: "(a) Nyatakan nama lain bagi Kumpulan 17. (b) Nyatakan jenis zarah bromin. (c)(i) Tulis persamaan kimia tindak balas ferum panas dengan klorin. (ii) Hitung jisim sebatian halida terbentuk daripada 2.8 g ferum. [JAR: Fe=56, Cl=35.5]§§(a) State another name for Group 17. (b) Type of bromine particle. (c)(i) Chemical equation for hot iron + chlorine. (ii) Calculate mass of halide formed from 2.8 g iron.",
          marks: 7,
          points: [
            "(a) Halogen (1m) | (b) Molekul (dwiatom Br₂) (1m)§§(a) Halogens (1m) | (b) Molecules (diatomic Br₂) (1m)",
            "(c)(i) 2Fe + 3Cl₂ → 2FeCl₃ (formula betul 1m + seimbang 1m)§§(c)(i) 2Fe + 3Cl₂ → 2FeCl₃ (correct formulae 1m + balanced 1m)",
            "(c)(ii) Mol Fe = 2.8 / 56 = 0.05 mol (1m) → Nisbah 2 : 2 → 0.05 mol FeCl₃ (1m) → Jisim FeCl₃ = 0.05 × [56 + 3(35.5)] = 0.05 × 162.5 = 8.125 g (1m)§§(c)(ii) Mol Fe = 0.05 mol (1m) → 0.05 mol FeCl₃ (1m) → Mass = 0.05 × 162.5 = 8.125 g (1m)"
          ],
          examinerNote: "Hasil ferum + klorin ialah ferum(III) klorida (FeCl₃, perang), BUKAN FeCl₂!§§Iron + chlorine forms iron(III) chloride (FeCl₃, brown), NOT FeCl₂!"
        },
        {
          id: "mip25-t4b4-2d",
          label: "(d) Terangkan mengapa keadaan fizik unsur Kumpulan 17 berubah daripada gas (klorin) kepada pepejal (iodin).§§(d) Explain why the physical state of Group 17 elements changes from chlorine (gas) to iodine (solid).",
          marks: 3,
          points: [
            "Takat lebur dan takat didih semakin meningkat apabila menuruni kumpulan daripada klorin ke iodin (1m)§§Melting and boiling points increase going down the group from chlorine to iodine (1m)",
            "Saiz molekul semakin bertambah, maka daya tarikan van der Waals antara molekul semakin kuat (1m)§§Molecular size increases, so intermolecular van der Waals forces become stronger (1m)",
            "Lebih banyak tenaga haba diperlukan untuk mengatasi daya tarikan antara molekul (1m)§§More heat energy is needed to overcome the intermolecular forces (1m)"
          ],
          examinerNote: "Wajib menyebut 'daya tarikan van der Waals antara molekul', bukan ikatan kovalen!§§Must mention 'intermolecular van der Waals forces', never covalent bonds!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b4-3",
      chapterId: "T4-B4",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 4,
      topic: "Bab 4: Sifat Oksida Kala 3 & Kereaktifan Kumpulan 17 (Esei • Soalan 3)§§Chapter 4: Period 3 Oxides & Group 17 Reactivity (Essay • Q3)",
      intro: "Unsur X dan Y berada dalam Kala 3. Oksida X larut dalam HNO₃ sahaja (Set I) dan tiada perubahan dalam NaOH (Set II). Oksida Y larut dalam kedua-dua HNO₃ (Set III) dan NaOH (Set IV). Bahagian (b): Unsur P dan Q dalam Kumpulan 17 (Q = 2.8.7, R = 2.8.8); P bertindak balas lebih cergas dengan wul besi panas berbanding Q.§§Elements X and Y are in Period 3. Oxide X dissolves only in HNO₃ (Set I) and not in NaOH (Set II). Oxide Y dissolves in both HNO₃ and NaOH. Part (b): Group 17 elements P and Q (Q = 2.8.7, R = 2.8.8); P reacts more vigorously with hot iron wool than Q.",
      parts: [
        {
          id: "mip25-t4b4-3a",
          label: "(a)(i) Maksud kala & sebab X, Y dalam Kala 3. (ii) Jika formula oksida X ialah X₂O, tentukan kumpulan X & persamaan kimia Set I. (iii) Jika 10 cm³ HNO₃ 0.1 mol dm⁻³ digunakan, hitung jisim X₂O yang larut [JAR: X=23, O=16]. (iv) Terangkan sifat oksida X dan oksida Y.§§(a)(i) Meaning of period & why X, Y are in Period 3. (ii) Group of X if oxide is X₂O & equation for Set I. (iii) Mass of X₂O dissolved by 10 cm³ of 0.1 M HNO₃. (iv) Explain properties of oxide X and Y.",
          marks: 12,
          points: [
            "(i) Kala ialah baris mengufuk dalam Jadual Berkala Unsur (1m); X dan Y mempunyai 3 petala berisi elektron (1m)§§(i) Period is a horizontal row (1m); X and Y have 3 shells occupied with electrons (1m)",
            "(ii) Kumpulan 1 (1m); X₂O + 2HNO₃ → 2XNO₃ + H₂O (2m)§§(ii) Group 1 (1m); X₂O + 2HNO₃ → 2XNO₃ + H₂O (2m)",
            "(iii) Mol HNO₃ = (0.1×10)/1000 = 0.001 mol (1m) → Nisbah 2 : 1 → 0.0005 mol X₂O (1m) → Jisim = 0.0005 × [2(23)+16] = 0.031 g (1m)§§(iii) Mol HNO₃ = 0.001 mol (1m) → 0.0005 mol X₂O (1m) → Mass = 0.0005 × 62 = 0.031 g (1m)",
            "(iv) Oksida X bertindak balas dengan asid sahaja → oksida bes (2m); Oksida Y bertindak balas dengan kedua-dua asid dan alkali → oksida amfoterik (2m)§§(iv) Oxide X reacts with acid only → basic oxide (2m); Oxide Y reacts with both acid and alkali → amphoteric oxide (2m)"
          ],
          examinerNote: "Sifat oksida Kala 3 merentasi kiri ke kanan: Oksida bes (Na₂O, MgO) → Amfoterik (Al₂O₃) → Oksida asid (SiO₂, P₄O₁₀, SO₂, Cl₂O₇).§§Period 3 oxides across left to right: Basic → Amphoteric → Acidic."
        },
        {
          id: "mip25-t4b4-3b",
          label: "(b)(i) Tulis susunan elektron atom P, bandingkan kereaktifan P dan Q dengan ferum dan terangkan. (ii) Ramalkan pemerhatian jika R (2.8.8) dialirkan melalui wul besi panas dan terangkan.§§(b)(i) Write electron arrangement of P, compare reactivity of P and Q with iron and explain. (ii) Predict and explain observation if R (2.8.8) is passed over hot iron wool.",
          marks: 8,
          points: [
            "(i) Susunan elektron P = 2.7 (1m); P lebih reaktif daripada Q (1m); Saiz atom P lebih kecil daripada Q (1m); Daya tarikan nukleus atom P terhadap elektron lebih kuat (1m); Atom P lebih mudah menerima 1 elektron membentuk ion halida (1m)§§(i) P = 2.7 (1m); P more reactive than Q (1m); Smaller atomic size (1m); Stronger nuclear attraction (1m); Easier to accept 1 electron (1m)",
            "(ii) Tiada perubahan (1m); Atom R telah mencapai susunan elektron oktet stabil (1m); Tidak menderma, menerima atau berkongsi elektron / lengai secara kimia (1m)§§(ii) No change (1m); Atom R has achieved stable octet (1m); Chemically inert (1m)"
          ],
          examinerNote: "Bagi Kumpulan 17, kereaktifan MENURUN menuruni kumpulan (F > Cl > Br > I) kerana kebolehan menerima elektron berkurang.§§In Group 17, reactivity DECREASES down the group."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b4-4",
      chapterId: "T4-B4",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 4,
      topic: "Bab 4: Kumpulan 1 — Logam Alkali & Aktiviti Makmal (Esei • Soalan 4)§§Chapter 4: Group 1 — Alkali Metals & Lab Activity (Essay • Q4)",
      intro: "Rajah 4.1 menunjukkan susunan elektron bagi litium dan natrium daripada Kumpulan 1.§§Diagram 4.1 shows the electron arrangements of lithium and sodium from Group 1.",
      svg: SVG_LI_NA,
      parts: [
        {
          id: "mip25-t4b4-4a",
          label: "(a)(i) Maksud kumpulan, nama lain Kumpulan 1 dan sebab Li & Na dalam Kumpulan 1. (ii) Banding dan terangkan takat lebur dan takat didih Li dan Na.§§(a)(i) Meaning of group, other name of Group 1 and why Li & Na are in Group 1. (ii) Compare and explain melting/boiling points of Li and Na.",
          marks: 7,
          points: [
            "(i) Kumpulan ialah lajur menegak dalam Jadual Berkala (1m); Logam alkali (1m); Kedua-duanya mempunyai 1 elektron valens (1m)§§(i) Vertical column (1m); Alkali metals (1m); Both have 1 valence electron (1m)",
            "(ii) Takat lebur & didih Na lebih rendah daripada Li (1m); Saiz atom Na lebih besar daripada Li (1m); Ikatan logam antara atom Na lebih lemah (1m); Sedikit tenaga haba diperlukan untuk memutuskan ikatan logam (1m)§§(ii) Na has lower m.p./b.p. than Li (1m); Larger atomic size (1m); Weaker metallic bond (1m); Less heat needed (1m)"
          ],
          examinerNote: "Logam Kumpulan 1 diikat oleh ikatan logam — jangan tulis 'daya van der Waals' untuk logam!§§Group 1 metals have metallic bonds — never write 'van der Waals' for metals!"
        },
        {
          id: "mip25-t4b4-4bc",
          label: "(b) 4.6 g natrium bertindak balas dengan gas oksigen berlebihan menghasilkan pepejal putih. Tulis persamaan kimia dan hitung isi padu O₂ diperlukan pada suhu bilik [JAR Na=23; Vm=24 dm³]. (c) Huraikan aktiviti makmal untuk menunjukkan perubahan kereaktifan Kumpulan 1 dengan air, beserta pemerhatian dan penerangan.§§(b) 4.6 g Na reacts with excess O₂. Write equation and calculate volume of O₂ at room conditions. (c) Describe lab activity showing Group 1 reactivity with water, observations and explanation.",
          marks: 13,
          points: [
            "(b) 4Na + O₂ → 2Na₂O (2m); Mol Na = 4.6 / 23 = 0.20 mol (1m) → Nisbah 4 : 1 → 0.05 mol O₂ (1m) → Isi padu O₂ = 0.05 × 24 = 1.2 dm³ (1m) [Nota Audit: Skema PDF asal tersilap guna 2.3 g (0.6 dm³) sedangkan soalan menyatakan 4.6 g → 1.2 dm³.]§§(b) 4Na + O₂ → 2Na₂O (2m); Mol Na = 4.6/23 = 0.20 mol (1m) → 0.05 mol O₂ (1m) → Volume = 1.2 dm³ (1m) [Audit Note: Original PDF scheme used 2.3 g instead of 4.6 g.]",
            "(c) Prosedur: Potong cebisan kecil Li, keringkan minyak parafin pada kertas turas, letak perlahan atas permukaan air dalam besen guna forsep, catat pemerhatian & ulang dengan Na dan K (4m)§§(c) Procedure: Cut small piece of Li, blot paraffin oil on filter paper, place gently on water in basin with forceps, record observations & repeat with Na and K (4m)",
            "Pemerhatian: Li bergerak perlahan (desisan); Na bergerak pantas & nyalaan kuning; K bergerak sangat pantas dengan nyalaan ungu dan bunyi letupan kecil (1m)§§Observations: Li moves slowly; Na moves fast with yellow flame; K moves very vigorously with lilac/purple flame (1m)",
            "Penerangan: Menuruni Kumpulan 1, saiz atom bertambah (1m), daya tarikan nukleus terhadap elektron valens melemah (1m), atom lebih mudah melepaskan 1 elektron valens (1m)§§Explanation: Down Group 1, atomic size increases (1m), nuclear attraction weakens (1m), valence electron is lost more easily (1m)"
          ],
          examinerNote: "Sentiasa gunakan minyak parafin + forsep dalam prosedur keselamatan logam Kumpulan 1!§§Always include removing paraffin oil & using forceps!"
        }
      ]
    },

    /* ==================== MODUL 4 — T4 BAB 5: IKATAN KIMIA (5 SOALAN) ==================== */
    {
      id: "mip25-k2-t4-b5-1",
      chapterId: "T4-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 5: Formula Sebatian & Lukisan Susunan Elektron QT₄ (Soalan 1)§§Chapter 5: Compound Formulae & Electron Arrangement QT₄ (Q1)",
      intro: "Jadual 1 menunjukkan nombor proton bagi tiga unsur: Q = 6, R = 12 dan T = 17.§§Table 1 shows the proton numbers of three elements: Q = 6, R = 12 and T = 17.",
      parts: [
        {
          id: "mip25-t4b5-1abcd",
          label: "(a) Tulis susunan elektron bagi atom R dan ion T. (b) Tulis formula sebatian antara R dan T. (c) Nyatakan satu sifat fizik sebatian kovalen QT₄. (d) Lukis susunan elektron bagi sebatian QT₄.§§(a) Write electron arrangement of atom R and ion T. (b) Formula of compound between R and T. (c) One physical property of covalent QT₄. (d) Draw electron arrangement of QT₄.",
          marks: 6,
          points: [
            "(a) Atom R (p=12): 2.8.2 (1m) [Nota Audit: Skema PDF asal tersilap tulis 2.8.1]; Ion T⁻ (p=17, terima 1e⁻): 2.8.8 (1m)§§(a) Atom R: 2.8.2 (1m) [Audit Note: Original PDF scheme wrongly wrote 2.8.1]; Ion T⁻: 2.8.8 (1m)",
            "(b) RT₂ (R²⁺ dan 2T⁻) (1m)§§(b) RT₂ (1m)",
            "(c) Takat lebur & takat didih rendah / tidak mengkonduksikan elektrik / tidak larut dalam air tetapi larut dalam pelarut organik (1m)§§(c) Low m.p./b.p. / cannot conduct electricity / insoluble in water (1m)",
            "(d) Lukisan QT₄: 1 atom Q (2.4) di tengah berkongsi 1 pasang elektron dengan setiap 4 atom T (2.8.7) — nukleus dilabel (1m) + semua petala & 4 pasang perkongsian elektron tepat (1m)§§(d) Drawing of QT₄: Central Q sharing 1 pair with each of 4 T atoms — nuclei (1m) + all shells & shared pairs correct (1m)"
          ],
          examinerNote: "Pastikan SEMUA petala atom T (3 petala: 2.8.7 → berkongsi menjadi 2.8.8) dilukis kerana soalan meminta 'susunan elektron', bukan struktur Lewis!§§Draw ALL electron shells for 'electron arrangement' questions!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b5-2",
      chapterId: "T4-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 5: Ikatan Ion NaCl & Kekonduksian Propanol (Soalan 2)§§Chapter 5: Ionic Bond NaCl & Conductivity of Propanol (Q2)",
      intro: "Rajah 2.1 menunjukkan sebatian ion natrium klorida (NaCl). Bahagian (c) merujuk kepada propan-1-ol (CH₃CH₂CH₂OH) dalam pembasmi kuman tangan.§§Diagram 2.1 shows ionic sodium chloride (NaCl). Part (c) refers to propan-1-ol (CH₃CH₂CH₂OH) in hand sanitiser.",
      svg: SVG_NACL_IONIC,
      parts: [
        {
          id: "mip25-t4b5-2ab",
          label: "(a)(i) Mengapakah argon (2.8.8) stabil dan tidak reaktif? (ii) Namakan satu unsur lain yang sama kestabilannya. (b)(i) Bagaimanakah ion Na⁺ dan ion Cl⁻ terbentuk? (ii) Namakan daya antara kedua-dua ion.§§(a)(i) Why is argon (2.8.8) stable? (ii) Name one other element with similar stability. (b)(i) How are Na⁺ and Cl⁻ formed? (ii) Name the force between ions.",
          marks: 5,
          points: [
            "(a)(i) Petala valens atom argon telah diisi penuh / mencapai susunan elektron oktet yang stabil (1m)§§(a)(i) Valence shell is completely filled / achieved stable octet (1m)",
            "(a)(ii) Helium / Neon / Kripton / Xenon (mana-mana Kumpulan 18) (1m)§§(a)(ii) Any Group 18 element (He, Ne, Kr, Xe) (1m)",
            "(b)(i) Atom Na menderma 1 elektron (1m); Atom Cl menerima 1 elektron (1m)§§(b)(i) Na atom donates 1 electron (1m); Cl atom receives 1 electron (1m)",
            "(b)(ii) Daya tarikan elektrostatik yang kuat (1m)§§(b)(ii) Strong electrostatic force of attraction (1m)"
          ],
          examinerNote: "Tulis 'daya tarikan elektrostatik' bagi ikatan ion.§§Write 'electrostatic attraction force' for ionic bonds."
        },
        {
          id: "mip25-t4b5-2c",
          label: "(c) Sebatian X (propan-1-ol, CH₃CH₂CH₂OH) dalam pembasmi kuman tangan: (i) Adakah sebatian X dapat mengkonduksikan arus elektrik? (ii) Terangkan jawapan anda.§§(c) Compound X (propan-1-ol) in hand sanitiser: (i) Can compound X conduct electricity? (ii) Explain your answer.",
          marks: 3,
          points: [
            "(i) Tidak (1m)§§(i) No (1m)",
            "(ii) Sebatian X ialah sebatian kovalen yang terdiri daripada molekul neutral (1m); Tiada ion-ion bebas bergerak untuk membawa cas elektrik (1m)§§(ii) Covalent compound consisting of neutral molecules (1m); No free-moving ions to carry electric charges (1m)"
          ],
          examinerNote: "Kunci 2 markah bagi soalan kekonduksian sebatian kovalen: 'molekul neutral' + 'tiada ion bebas bergerak'.§§2-mark key: 'neutral molecules' + 'no free-moving ions'."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b5-3",
      chapterId: "T4-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 5: Kekonduksian Elektrik Sebatian Ion vs Kovalen (Soalan 3)§§Chapter 5: Electrical Conductivity of Ionic vs Covalent Compounds (Q3)",
      intro: "Rajah 3.1 menunjukkan kekonduksian elektrik bagi cecair XCl₄ (Set A) dan larutan akueus YCl (Set B). Susunan elektron: X = 2.4, Y = 2.8.1, Cl = 2.8.7.§§Diagram 3.1 shows electrical conductivity of liquid XCl₄ (Set A) and aqueous YCl (Set B). Electron arrangements: X = 2.4, Y = 2.8.1, Cl = 2.8.7.",
      svg: SVG_SET_AB_COND,
      parts: [
        {
          id: "mip25-t4b5-3a",
          label: "(a)(i) Jenis zarah dalam gas klorin. (ii) Jenis ikatan dalam gas klorin. (iii) Banding dan terangkan pemerhatian Set A dan Set B.§§(a)(i) Type of particles in chlorine gas. (ii) Type of bond in chlorine gas. (iii) Compare and explain observations in Set A and Set B.",
          marks: 5,
          points: [
            "(i) Molekul (1m) | (ii) Ikatan kovalen tunggal (1m)§§(i) Molecules (1m) | (ii) Single covalent bond (1m)",
            "(iii) Set A: Mentol tidak menyala (tidak mengkonduksikan elektrik) kerana cecair XCl₄ ialah sebatian kovalen terdiri daripada molekul neutral tanpa ion bebas bergerak (1.5m)§§(iii) Set A: Bulb does not light up (no conduction) because XCl₄ consists of neutral molecules with no free-moving ions (1.5m)",
            "Set B: Mentol menyala (mengkonduksikan elektrik) kerana larutan akueus YCl ialah sebatian ion yang mengandungi ion-ion Y⁺ dan Cl⁻ yang bebas bergerak (1.5m)§§Set B: Bulb lights up (conducts electricity) because aqueous YCl contains free-moving Y⁺ and Cl⁻ ions (1.5m)"
          ],
          examinerNote: "Sentiasa nyatakan pemerhatian mentol menyala / tidak menyala sebelum menerangkan kehadiran ion.§§Always state the bulb observation first."
        },
        {
          id: "mip25-t4b5-3b",
          label: "(b)(i) Lukis susunan elektron sebatian larut air (YCl) dan sebatian larut pelarut organik (XCl₄). (ii) Bandingkan takat lebur dan takat didih kedua-dua sebatian.§§(b)(i) Draw electron arrangements of the water-soluble compound (YCl) and organic-solvent-soluble compound (XCl₄). (ii) Compare their melting and boiling points.",
          marks: 5,
          points: [
            "(i) Sebatian larut air (YCl, ionik): [Y(2.8)]⁺ [Cl(2.8.8)]⁻ — nukleus, petala & cas betul (2m)§§(i) Water-soluble (YCl, ionic): [Y(2.8)]⁺ [Cl(2.8.8)]⁻ (2m)",
            "Sebatian larut pelarut organik (XCl₄, kovalen): 1 atom X berkongsi 1 pasang elektron dengan 4 atom Cl (2m)§§Organic-soluble (XCl₄, covalent): 1 X sharing 1 pair with each of 4 Cl atoms (2m)",
            "(ii) Takat lebur dan takat didih YCl lebih tinggi daripada XCl₄ (1m)§§(ii) Melting and boiling points of YCl are higher than XCl₄ (1m)"
          ],
          examinerNote: "Sebatian ion larut dalam air; sebatian kovalen ringkas larut dalam pelarut organik.§§Ionic dissolves in water; simple covalent dissolves in organic solvents."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b5-4",
      chapterId: "T4-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 4,
      topic: "Bab 5: Ikatan Datif, Ikatan Logam & Struktur Kovalen (Esei • Soalan 4)§§Chapter 5: Dative Bond, Metallic Bond & Covalent Structures (Essay • Q4)",
      intro: "Soalan ini merangkumi pembentukan ikatan datif dalam ion hidroksonium (H₃O⁺), ikatan logam dalam magnesium (²⁴₁₂Mg) serta perbezaan struktur molekul ringkas dengan struktur molekul gergasi.§§This question covers dative bond formation in hydroxonium ion (H₃O⁺), metallic bonding in magnesium (²⁴₁₂Mg), and simple vs giant covalent structures.",
      parts: [
        {
          id: "mip25-t4b5-4a",
          label: "(a)(i) Maksud ikatan datif. (ii) Huraikan pembentukan ikatan datif dalam ion H₃O⁺. (iii) Cadang dan lukiskan satu sebatian/ion lain yang mempunyai ikatan datif.§§(a)(i) Meaning of dative bond. (ii) Describe dative bond formation in H₃O⁺. (iii) Suggest and draw another ion/compound with a dative bond.",
          marks: 8,
          points: [
            "(i) Ikatan kovalen di mana pasangan elektron yang dikongsi berasal daripada satu atom sahaja (1m)§§(i) Covalent bond where the shared pair of electrons comes from one atom only (1m)",
            "(ii) Dalam H₂O, atom O telah mencapai oktet dan H mencapai duplet (1m); Ion H⁺ tidak mempunyai elektron pada petala (1m); Untuk mencapai susunan duplet stabil (1m), atom O berkongsi 1 pasangan elektron bebas dengan ion H⁺ membentuk H₃O⁺ (1m)§§(ii) In H₂O, O has octet and H has duplet (1m); H⁺ has no electrons (1m); To achieve stability (1m), O shares one lone pair with H⁺ to form H₃O⁺ (1m)",
            "(iii) Ion ammonium, NH₄⁺ (1m) + lukisan struktur Lewis/susunan elektron [NH₄]⁺ dengan anak panah/pasangan datif dan cas '+' (2m)§§(iii) Ammonium ion, NH₄⁺ (1m) + Lewis/electron diagram with dative bond and '+' charge (2m)"
          ],
          examinerNote: "Jangan lupa kurungan siku [ ] dan tanda cas '+' apabila melukis ion NH₄⁺ atau H₃O⁺!§§Never forget square brackets [ ] and '+' charge on NH₄⁺ or H₃O⁺!"
        },
        {
          id: "mip25-t4b5-4bc",
          label: "(b)(i) Namakan ikatan X dalam magnesium dan daya tarikan terbentuk. (ii) Bagaimanakah logam Mg mengkonduksikan elektrik dalam keadaan pepejal? (c)(i) Berikan satu contoh molekul ringkas dan satu contoh molekul gergasi. (ii) Nyatakan tiga perbezaan dari segi daya tarikan, ikatan kimia dan takat lebur/didih.§§(b)(i) Name bond X in Mg and attraction force. (ii) How does solid Mg conduct electricity? (c)(i) One example each of simple & giant covalent molecules. (ii) Three differences in forces, bonding & m.p./b.p.",
          marks: 12,
          points: [
            "(b)(i) Ikatan logam (1m); Daya tarikan elektrostatik antara lautan elektron dengan ion logam positif (1m)§§(b)(i) Metallic bond (1m); Electrostatic attraction between sea of electrons and positive metal ions (1m)",
            "(b)(ii) Elektron valens atom Mg dinyahsetempatkan (1m) dan bergerak bebas membentuk lautan elektron (1m); Elektron bebas membawa cas dari terminal negatif ke positif (1m)§§(b)(ii) Valence electrons are delocalised (1m) forming a sea of electrons (1m) which move freely to carry charges (1m)",
            "(c)(i) Molekul ringkas: CO₂ / H₂O / CH₄ (1m); Molekul gergasi: SiO₂ / intan / grafit (1m)§§(c)(i) Simple: CO₂/H₂O (1m); Giant: SiO₂/diamond (1m)",
            "(c)(ii) Ringkas: daya tarikan van der Waals lemah antara molekul, sedikit haba diperlukan, takat lebur/didih rendah (2.5m); Gergasi: tiada daya van der Waals tetapi rangkaian ikatan kovalen sangat kuat antara atom, banyak haba diperlukan, takat lebur/didih amat tinggi (2.5m)§§(c)(ii) Simple: weak intermolecular van der Waals, low m.p./b.p. (2.5m); Giant: strong covalent network, very high m.p./b.p. (2.5m)"
          ],
          examinerNote: "Penggunaan istilah 'dinyahsetempatkan' (delocalised) dan 'lautan elektron' (sea of electrons) sangat penting!§§Keywords: 'delocalised' and 'sea of electrons'!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b5-5",
      chapterId: "T4-B5",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 4,
      topic: "Bab 5: Pembentukan Sebatian Ion & Kovalen, Ikatan Hidrogen & Datif (Esei • Soalan 5)§§Chapter 5: Ionic/Covalent Formation, Hydrogen & Dative Bonds (Essay • Q5)",
      intro: "Rajah 5.1 menunjukkan molekul TR₂. Jadual 5.2 memberikan susunan elektron W = 2.4, X = 2.8.7 dan Y = 2.8.8.2.§§Diagram 5.1 shows molecule TR₂. Table 5.2 gives electron arrangements W = 2.4, X = 2.8.7 and Y = 2.8.8.2.",
      svg: SVG_TR2_CO2,
      parts: [
        {
          id: "mip25-t4b5-5ab",
          label: "(a) Berdasarkan Rajah 5.1, terangkan kedudukan unsur R dalam Jadual Berkala Unsur. (b) Menggunakan Jadual 5.2, terangkan pembentukan DUA sebatian yang berbeza jenis ikatannya (WX₄ dan YX₂). (c) Lukis dan label ikatan hidrogen antara molekul H₂O serta struktur Lewis ikatan datif dalam H₃O⁺.§§(a) Explain position of R in Periodic Table. (b) Explain formation of TWO compounds with different bond types (WX₄ and YX₂). (c) Draw & label hydrogen bond between H₂O molecules and Lewis structure of dative bond in H₃O⁺.",
          marks: 20,
          points: [
            "(a) Susunan elektron atom R ialah 2.6 → mempunyai 6 elektron valens, maka Kumpulan 16 (2m); mempunyai 2 petala berisi elektron, maka Kala 2 (2m)§§(a) R is 2.6 → 6 valence electrons, Group 16 (2m); 2 occupied shells, Period 2 (2m)",
            "(b) Sebatian Kovalen (W & X): Untuk mencapai oktet stabil, atom W (2.4) perlu 4e⁻ dan atom X (2.8.7) perlu 1e⁻; 1 atom W menyumbang 4e⁻ untuk berkongsi dengan 4 atom X (masing-masing 1e⁻) membentuk 4 ikatan kovalen tunggal; formula WX₄ (6m)§§(b) Covalent (W & X): To achieve octet, W (2.4) needs 4e⁻, X (2.8.7) needs 1e⁻; 1 W shares 4e⁻ with 4 X atoms forming 4 single covalent bonds → WX₄ (6m)",
            "Sebatian Ion (Y & X): Untuk mencapai oktet stabil, atom Y (2.8.8.2) menderma 2e⁻ membentuk ion Y²⁺ (2.8.8); 2 atom X masing-masing menerima 1e⁻ membentuk 2 ion X⁻ (2.8.8); Ion Y²⁺ dan X⁻ tertarik oleh daya tarikan elektrostatik kuat membentuk formula YX₂ (6m)§§Ionic (Y & X): Y (2.8.8.2) donates 2e⁻ → Y²⁺; 2 X atoms each gain 1e⁻ → 2 X⁻; Strong electrostatic attraction → YX₂ (6m)",
            "(c) Lukisan 2 molekul H₂O dengan garis putus-putus antara atom H dan atom O dilabel 'Ikatan hidrogen' (2m) + Struktur Lewis [H₃O]⁺ dengan anak panah dari pasangan bebas O ke H⁺ dilabel 'Ikatan datif' (2m)§§(c) 2 H₂O molecules with dotted line between H and O labelled 'Hydrogen bond' (2m) + Lewis [H₃O]⁺ with arrow from O lone pair to H⁺ labelled 'Dative bond' (2m)"
          ],
          examinerNote: "Esei 12 markah pembentukan ikatan sangat popular dalam SPM Kertas 2 — hafal 6 langkah standard bagi ionik dan kovalen!§§This 12-mark bonding essay is an SPM Paper 2 favourite — master the 6-point template!"
        }
      ]
    },

    /* ==================== MODUL 5 — T4 BAB 6A: ASID & BES (5 SOALAN) ==================== */
    {
      id: "mip25-k2-t4-b6a-1",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 6A: Nilai pH, Kemolaran Alkali & Peneutralan (Soalan 1)§§Chapter 6A: pH Values, Alkali Molarity & Neutralisation (Q1)",
      intro: "Jadual 1 menunjukkan nilai pH bagi empat larutan sama kepekatan: W (pH 1), X (pH 5), Y (pH 7), Z (pH 14).§§Table 1 shows pH values of four equimolar solutions: W (pH 1), X (pH 5), Y (pH 7), Z (pH 14).",
      parts: [
        {
          id: "mip25-t4b6a-1abcd",
          label: "(a) Nyatakan satu larutan berasid. (b) Larutan yang menukarkan litmus merah kepada biru. (c) Tentukan kemolaran larutan Z (alkali kuat monoprotik). (d) Tulis persamaan kimia antara larutan Z (cth: NaOH) dengan asid sulfurik.§§(a) State one acidic solution. (b) Solution turning red litmus blue. (c) Determine molarity of solution Z. (d) Chemical equation of solution Z (e.g. NaOH) with sulphuric acid.",
          marks: 6,
          points: [
            "(a) W atau X (1m) | (b) Z (1m)§§(a) W or X (1m) | (b) Z (1m)",
            "(c) pOH = 14.0 − 14.0 = 0 (1m) → −log[OH⁻] = 0 → [OH⁻] = 10⁰ = 1.0 mol dm⁻³ (1m)§§(c) pOH = 0 (1m) → [OH⁻] = 10⁰ = 1.0 mol dm⁻³ (1m)",
            "(d) 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O (formula betul 1m + seimbang 1m) [Nota Audit: Z ialah alkali kuat ber-pH 14 (NaOH/KOH), bukan NH₃ lemah.]§§(d) 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O (2m) [Audit Note: Z at pH 14 is a strong alkali like NaOH/KOH, not weak NH₃.]"
          ],
          examinerNote: "Gunakan hubungan pH + pOH = 14 dan [OH⁻] = 10⁻ᵖᴼᴴ.§§Use pH + pOH = 14 and [OH⁻] = 10⁻ᵖᴼᴴ."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b6a-2",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 6A: Pentitratan H₂SO₄–NaOH & Peranan Air Alkali (Soalan 2)§§Chapter 6A: H₂SO₄–NaOH Titration & Role of Water in Alkali (Q2)",
      intro: "Rajah 2.1 menunjukkan pentitratan 25 cm³ NaOH 0.5 mol dm⁻³ dengan H₂SO₄ 0.5 mol dm⁻³ menggunakan metil jingga. Bahagian (b): Eksperimen I (palet NaOH kering + litmus merah → tiada perubahan) vs Eksperimen II (larutan NaOH + litmus merah → bertukar biru).§§Diagram 2.1 shows titration of 25 cm³ of 0.5 M NaOH with 0.5 M H₂SO₄ using methyl orange. Part (b): Dry NaOH pellets vs aqueous NaOH on red litmus paper.",
      svg: SVG_TITR_H2SO4,
      parts: [
        {
          id: "mip25-t4b6a-2a",
          label: "(a)(i) Maksud asid. (ii) Perubahan warna metil jingga pada takat akhir. (iii) Persamaan kimia tindak balas. (iv) Hitung isi padu H₂SO₄ diperlukan. (b) Terangkan perbezaan pemerhatian Eksperimen I dan II.§§(a)(i) Meaning of acid. (ii) Colour change of methyl orange at end-point. (iii) Chemical equation. (iv) Volume of H₂SO₄ needed. (b) Explain difference between Experiments I and II.",
          marks: 8,
          points: [
            "(a)(i) Bahan kimia yang mengion dalam air untuk menghasilkan ion hidrogen, H⁺ (1m)§§(a)(i) Chemical that ionises in water to produce hydrogen ions, H⁺ (1m)",
            "(ii) Kuning kepada jingga (1m)§§(ii) Yellow to orange (1m)",
            "(iii) H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O (2m)",
            "(iv) MₐVₐ / MᵦVᵦ = 1/2 → (0.5 × Vₐ) / (0.5 × 25) = 1/2 → Vₐ = 12.5 cm³ (2m)",
            "(b) Eksperimen I: Tiada air, maka NaOH tidak bercerai kepada ion OH⁻ bebas → tiada sifat alkali (1m); Eksperimen II: Dengan kehadiran air, NaOH terurai menghasilkan ion hidroksida (OH⁻) bebas yang menunjukkan sifat alkali (1m)§§(b) Exp I: No water, no free OH⁻ ions (1m); Exp II: Water allows NaOH to dissociate into free OH⁻ ions showing alkaline properties (1m)"
          ],
          examinerNote: "Metil jingga: Kuning (alkali) → Jingga (neutral/takat akhir) → Merah (asid).§§Methyl orange: Yellow (alkali) → Orange (end-point) → Red (acid)."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b6a-3",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 6A: Asid Kuat vs Lemah, Nilai pH & Aplikasi Peneutralan (Soalan 3)§§Chapter 6A: Strong vs Weak Acid, pH & Neutralisation (Q3)",
      intro: "Jadual 3 menunjukkan tiga larutan: Asid sulfurik (0.5 M, pH 1), Asid etanoik (0.5 M, pH 5), dan Natrium hidroksida (x M, pH 13).§§Table 3 shows three solutions: Sulphuric acid (0.5 M, pH 1), Ethanoic acid (0.5 M, pH 5), and Sodium hydroxide (x M, pH 13).",
      parts: [
        {
          id: "mip25-t4b6a-3ab",
          label: "(a)(i) Maksud alkali kuat. (ii)-(iii) Larutan berkepekatan ion H⁺ tertinggi & sebabnya. (iv) Persamaan H₂SO₄ + NaOH. (v) Hitung kemolaran x bagi NaOH (pH 13). (vi) Terangkan perbezaan pH asid sulfurik dan asid etanoik. (b) Cadangkan bahan di rumah merawat sengatan lebah dan sebabnya.§§(a)(i) Meaning of strong alkali. (ii)-(iii) Highest [H⁺] & reason. (iv) Equation H₂SO₄ + NaOH. (v) Molarity x of NaOH (pH 13). (vi) Explain pH difference of H₂SO₄ vs CH₃COOH. (b) Home remedy for bee sting & reason.",
          marks: 10,
          points: [
            "(a)(i) Alkali yang mengion lengkap dalam air menghasilkan kepekatan ion hidroksida, OH⁻ yang tinggi (1m)§§(a)(i) Alkali that ionises completely in water producing high [OH⁻] (1m)",
            "(ii)-(iii) Asid sulfurik (1m) kerana mempunyai nilai pH paling rendah (pH 1) — semakin rendah pH, semakin tinggi kepekatan ion H⁺ (1m)§§(ii)-(iii) Sulphuric acid (1m) — lowest pH means highest [H⁺] (1m)",
            "(iv) H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O (2m) | (v) pOH = 14−13 = 1 → x = 10⁻¹ = 0.1 mol dm⁻³ (1m)",
            "(vi) Asid sulfurik ialah asid kuat yang mengion lengkap menghasilkan [H⁺] tinggi (1m); Asid etanoik ialah asid lemah yang mengion separa menghasilkan [H⁺] rendah (1m)§§(vi) H₂SO₄ is a strong acid ionising completely (high [H⁺]) (1m); CH₃COOH is a weak acid ionising partially (low [H⁺]) (1m)",
            "(b) Serbuk penaik (NaHCO₃) / ubat gigi (1m) kerana bersifat alkali untuk meneutralkan sengatan lebah yang berasid (1m)§§(b) Baking soda / toothpaste (1m) — alkaline to neutralise acidic bee sting (1m)"
          ],
          examinerNote: "Ingat: Sengatan lebah = ASID (rawat dengan alkali lemah/serbuk penaik); Sengatan penyengat = ALKALI (rawat dengan asid lemah/cuka).§§Bee sting = ACID (treat with baking soda); Wasp sting = ALKALI (treat with vinegar)."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b6a-4",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 4,
      topic: "Bab 6A: Peranan Air dalam Keasidan & Pencairan Alkali (Esei • Soalan 4)§§Chapter 6A: Role of Water in Acidity & Dilution of Alkali (Essay • Q4)",
      intro: "Eksperimen I: Pita Mg + HCl dalam pelarut X → gelembung gas tidak berwarna & Mg melarut. Eksperimen II: Pita Mg + HCl dalam pelarut Y → tiada perubahan. Jadual 4: NaOH 0.1 M (pH 13), 0.01 M (pH 12), 0.001 M (pH 11).§§Exp I: Mg ribbon + HCl in solvent X → colourless gas bubbles & Mg dissolves. Exp II: HCl in solvent Y → no change. Table 4: NaOH 0.1/0.01/0.001 M → pH 13/12/11.",
      parts: [
        {
          id: "mip25-t4b6a-4ab",
          label: "(a)(i) Namakan pelarut X dan pelarut Y. (ii) Banding dan terangkan pemerhatian Eksperimen I dan II. (b)(i) Nama gas terhasil. (ii) Persamaan kimia Mg + HCl. (iii) Hitung jisim Mg bertindak balas lengkap dengan 50 cm³ HCl 1.0 mol dm⁻³ [JAR: Mg=24].§§(a)(i) Name solvents X and Y. (ii) Compare & explain Exp I and II. (b)(i) Gas produced. (ii) Equation Mg + HCl. (iii) Mass of Mg reacting with 50 cm³ of 1.0 M HCl.",
          marks: 12,
          points: [
            "(a)(i) X = Air; Y = Propanon / metilbenzena / pelarut organik (2m)§§(a)(i) X = Water; Y = Propanone / methylbenzene / organic solvent (2m)",
            "(ii) Eksp I: Tindak balas berlaku kerana HCl mengion dalam air menghasilkan ion H⁺ bebas yang bertindak balas dengan Mg (2m); Eksp II: Tiada tindak balas kerana HCl kekal sebagai molekul kovalen dalam pelarut organik tanpa ion H⁺ (2m)§§(ii) Exp I: HCl ionises in water producing free H⁺ ions (2m); Exp II: HCl remains neutral molecules in organic solvent without H⁺ ions (2m)",
            "(b)(i) Gas hidrogen (1m); (ii) Mg + 2HCl → MgCl₂ + H₂ (2m)",
            "(iii) Mol HCl = (1.0×50)/1000 = 0.05 mol (1m) → Nisbah 2 HCl : 1 Mg → 0.025 mol Mg (1m) → Jisim Mg = 0.025 × 24 = 0.6 g (1m) [Nota Audit: Skema PDF asal tersilap menggunakan H₂SO₄ dan ×120 (=6 g)! Telah dibetulkan kepada HCl dan 0.6 g.]§§(iii) Mol HCl = 0.05 mol (1m) → 0.025 mol Mg (1m) → Mass = 0.6 g (1m) [Audit Note: Original PDF scheme mistakenly used H₂SO₄ and ×120 (=6 g); corrected to HCl & 0.6 g.]"
          ],
          examinerNote: "Pastikan nisbah mol 2HCl : 1Mg dipatuhi (jangan terlepas faktor 2!).§§Always apply the 2HCl : 1Mg mole ratio!"
        },
        {
          id: "mip25-t4b6a-4cd",
          label: "(c) Cadangkan bahan merawat sengatan penyengat (beralkali) dan terangkan. (d)(i) Formula NaOH. (ii) Nama & formula ion mempengaruhi pH alkali serta hubungannya dengan pH. (iii) Adakah pH alkali berubah apabila ditambah air suling? Jelaskan.§§(c) Suggest remedy for alkaline wasp sting & explain. (d)(i) Formula of NaOH. (ii) Ion affecting alkali pH & relationship. (iii) Does pH change upon adding distilled water? Explain.",
          marks: 8,
          points: [
            "(c) Cuka (asid etanoik) (1m) kerana bersifat asid lemah yang meneutralkan sengatan penyengat beralkali tanpa mencederakan kulit (1m)§§(c) Vinegar (1m) — weak acid neutralises alkaline wasp sting safely (1m)",
            "(d)(i) NaOH (1m); (ii) Ion hidroksida, OH⁻ (2m); Semakin tinggi kepekatan ion OH⁻, semakin tinggi nilai pH (1m)§§(d)(i) NaOH (1m); (ii) Hydroxide ion, OH⁻ (2m); Higher [OH⁻], higher pH (1m)",
            "(iii) Ya, nilai pH berkurang (1m) kerana penambahan air suling merendahkan kepekatan ion OH⁻ per unit isi padu (1m)§§(iii) Yes, pH decreases (1m) because dilution lowers [OH⁻] per unit volume (1m)"
          ],
          examinerNote: "Air suling menambah isi padu larutan, maka kepekatan (bukan bilangan mol) ion OH⁻ berkurang!§§Distilled water decreases concentration (not moles) of OH⁻!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b6a-5",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 4,
      topic: "Bab 6A: Asid Etanoik Glasial, Pencairan & Kualiti Baja Ammonium (Esei • Soalan 5)§§Chapter 6A: Glacial Ethanoic Acid, Dilution & Fertiliser Quality (Essay • Q5)",
      intro: "Jadual 5 membandingkan HCl 0.1 M (pH 1) dengan asid oksalik 0.1 M (pH 3). Rajah 5.1 membandingkan asid etanoik glasial (Tabung X) dengan asid etanoik glasial + air (Tabung Y) bersama Mg. Rajah 5.2 menunjukkan pentitratan NH₃ dengan H₂SO₄.§§Table 5 compares 0.1 M HCl (pH 1) & oxalic acid (pH 3). Diagram 5.1 compares glacial ethanoic acid (Tube X) vs + water (Tube Y) with Mg. Diagram 5.2 shows NH₃ + H₂SO₄ titration.",
      parts: [
        {
          id: "mip25-t4b6a-5ab",
          label: "(a)(i) Maksud asid kuat. (ii) Mengapakah pH HCl < asid oksalik? (iii) Kemolaran HCl pH 1.0. (b)(i) Kesan ke atas litmus biru dalam Tabung X dan Y serta penerangan. (ii) Persamaan tindak balas dalam Tabung Y. (iii) 50 cm³ air ditambah ke 50 cm³ asid etanoik 1.0 M; hitung kemolaran baharu.§§(a) Strong acid meaning, pH comparison, molarity of pH 1.0 HCl. (b) Blue litmus in Tubes X & Y, equation in Y, dilution molarity.",
          marks: 12,
          points: [
            "(a)(i) Asid yang mengion lengkap dalam air menghasilkan [H⁺] tinggi (1m); (ii) HCl mengion lengkap menghasilkan [H⁺] lebih tinggi; semakin tinggi [H⁺], semakin rendah pH (2m); (iii) 0.1 mol dm⁻³ (1m)§§(a) Complete ionisation (1m); Higher [H⁺] → lower pH (2m); 0.1 mol dm⁻³ (1m)",
            "(b)(i) Tabung X: Tiada perubahan pada litmus biru kerana tiada air, tiada ion H⁺ (2m); Tabung Y: Litmus biru bertukar merah kerana asid mengion dalam air menghasilkan ion H⁺ (2m)§§(b)(i) Tube X: No change, no H⁺ (2m); Tube Y: Blue litmus turns red due to H⁺ ions (2m)",
            "(b)(ii) Mg + 2CH₃COOH → (CH₃COO)₂Mg + H₂ (2m)",
            "(b)(iii) M₁V₁ = M₂V₂ → 1.0 × 50 = M₂ × (50 + 50) → M₂ = 0.5 mol dm⁻³ (2m)"
          ],
          examinerNote: "Perhatikan isi padu akhir V₂ = 50 + 50 = 100 cm³ apabila 50 cm³ air ditambah kepada 50 cm³ larutan!§§Final volume V₂ = 50 + 50 = 100 cm³!"
        },
        {
          id: "mip25-t4b6a-5c",
          label: "(c)(i) Persamaan kimia H₂SO₄ + NH₃. (ii) 25 cm³ NH₃ 0.2 mol dm⁻³ dititratkan dengan H₂SO₄ 0.1 mol dm⁻³; hitung isi padu H₂SO₄. (iii) Bandingkan peratus jisim nitrogen bagi urea (CH₄N₂O) dan ammonium sulfat ((NH₄)₂SO₄) dan tentukan baja terbaik [JAR: C=12, N=14, H=1, O=16, S=32].§§(c)(i) Equation H₂SO₄ + NH₃. (ii) Volume of 0.1 M H₂SO₄ to neutralise 25 cm³ 0.2 M NH₃. (iii) Compare % N in urea vs ammonium sulphate & determine best fertiliser.",
          marks: 8,
          points: [
            "(i) H₂SO₄ + 2NH₃ → (NH₄)₂SO₄ (2m)",
            "(ii) (0.1 × Vₐ) / (0.2 × 25) = 1/2 → Vₐ = 25.0 cm³ (2m)",
            "(iii) % N dalam (NH₄)₂SO₄ = (28/132)×100% = 21.21% (1m); % N dalam urea CH₄N₂O = (28/60)×100% = 46.67% (1m); Urea ialah baja lebih baik (1m) kerana peratus jisim nitrogen lebih tinggi (1m)§§(iii) % N in (NH₄)₂SO₄ = 21.21% (1m); % N in urea = 46.67% (1m); Urea is better (1m) due to higher % N by mass (1m)"
          ],
          examinerNote: "Pastikan mengira JMR (NH₄)₂SO₄ = 2(14+4) + 32 + 4(16) = 132 dan urea = 12 + 4 + 28 + 16 = 60.§§Verify RMM: (NH₄)₂SO₄ = 132, urea = 60."
        }
      ]
    },

    /* ==================== MODUL 6 — T4 BAB 6B: GARAM (5 SOALAN) ==================== */
    {
      id: "mip25-k2-t4-b6b-1",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 6B: Keterlarutan Garam & Penguraian Terma CuCO₃ (Soalan 1)§§Chapter 6B: Salt Solubility & Thermal Decomposition of CuCO₃ (Q1)",
      intro: "Tiga garam makmal ialah kalsium sulfat, magnesium nitrat dan kuprum(II) karbonat. 24.8 g pepejal kuprum(II) karbonat dipanaskan dengan kuat.§§Three lab salts are calcium sulphate, magnesium nitrate and copper(II) carbonate. 24.8 g of solid copper(II) carbonate is heated strongly.",
      parts: [
        {
          id: "mip25-t4b6b-1abc",
          label: "(a) Formula kimia magnesium nitrat. (b) Keterlarutan kalsium sulfat dalam air. (c)(i) Pemerhatian pemanasan CuCO₃. (ii) Persamaan kimia penguraian CuCO₃. (iii) Hitung isi padu maksimum gas CO₂ terbebas pada keadaan bilik [JAR: Cu=64, C=12, O=16; Vm=24 dm³].§§(a) Formula of magnesium nitrate. (b) Solubility of CaSO₄ in water. (c)(i) Observation on heating CuCO₃. (ii) Equation. (iii) Max volume of CO₂ at room conditions.",
          marks: 8,
          points: [
            "(a) Mg(NO₃)₂ (1m)",
            "(b) Tidak larut (atau sedikit larut) dalam air (1m) [Nota Audit: Skema PDF asal tersilap tulis 'Larut dalam air' — dalam jadual keterlarutan garam KSSM, PBC (PbSO₄, BaSO₄, CaSO₄) ialah garam sulfat TAK TERLARUTKAN!]§§(b) Insoluble (or slightly soluble) in water (1m) [Audit Note: Original PDF scheme wrongly wrote 'Soluble' — in KSSM solubility rules, PbSO₄, BaSO₄, CaSO₄ are INSOLUBLE!]",
            "(c)(i) Pepejal hijau bertukar menjadi pepejal hitam (1m); (ii) CuCO₃ → CuO + CO₂ (2m)§§(c)(i) Green solid turns black (1m); (ii) CuCO₃ → CuO + CO₂ (2m)",
            "(c)(iii) Mol CuCO₃ = 24.8 / (64+12+48) = 24.8 / 124 = 0.20 mol (1m) → 0.20 mol CO₂ (1m) → Isi padu = 0.20 × 24 = 4.8 dm³ (1m) [Nota Audit: Skema PDF asal tersilap guna 26 g!]§§(c)(iii) Mol CuCO₃ = 24.8 / 124 = 0.20 mol (1m) → 0.20 mol CO₂ (1m) → Volume = 4.8 dm³ (1m) [Audit Note: Original PDF scheme wrongly used 26 g!]"
          ],
          examinerNote: "Ingat mnemonik sulfat tak larut: PBC (Plumbum(II), Barium, Kalsium sulfat).§§Mnemonic for insoluble sulphates: PBC (Lead(II), Barium, Calcium sulphate)."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b6b-2",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 6B: Kaedah Perubahan Berterusan — Persamaan Ion PbCrO₄ (Soalan 2)§§Chapter 6B: Continuous Variation Method — Ionic Equation PbCrO₄ (Q2)",
      intro: "Tujuh tabung uji masing-masing diisi 5 cm³ larutan plumbum(II) nitrat 1.0 mol dm⁻³, lalu ditambah 1 hingga 7 cm³ larutan kalium kromat(VI) 1.0 mol dm⁻³. Rajah 2 menunjukkan graf tinggi mendakan melawan isi padu K₂CrO₄.§§Seven test tubes each contain 5 cm³ of 1.0 M Pb(NO₃)₂, with 1 to 7 cm³ of 1.0 M K₂CrO₄ added. Diagram 2 shows precipitate height vs volume of K₂CrO₄.",
      svg: SVG_CONT_VAR_GRAPH,
      parts: [
        {
          id: "mip25-t4b6b-2abcde",
          label: "(a) Warna mendakan terbentuk. (b) Isi padu K₂CrO₄ bertindak balas lengkap dengan 5 cm³ Pb(NO₃)₂. (c) Bilangan mol ion kromat(VI) bertindak balas lengkap dengan 1 mol ion Pb²⁺. (d) Tulis persamaan ion. (e) Mengapakah tinggi mendakan malar pada tabung uji 5, 6 dan 7?§§(a) Precipitate colour. (b) Volume of K₂CrO₄ reacting completely. (c) Moles of CrO₄²⁻ per 1 mol Pb²⁺. (d) Ionic equation. (e) Why height is constant in tubes 5, 6, 7?",
          marks: 6,
          points: [
            "(a) Kuning (1m) | (b) 5 cm³ (1m)§§(a) Yellow (1m) | (b) 5 cm³ (1m)",
            "(c) Mol Pb²⁺ = (1.0×5)/1000 = 0.005 mol; Mol CrO₄²⁻ = (1.0×5)/1000 = 0.005 mol (1m) → Nisbah 1 : 1 → 1 mol ion CrO₄²⁻ (1m)§§(c) Mol Pb²⁺ = 0.005; Mol CrO₄²⁻ = 0.005 (1m) → 1 mol CrO₄²⁻ (1m)",
            "(d) Pb²⁺ + CrO₄²⁻ → PbCrO₄ (1m) | (e) Semua ion Pb²⁺ telah bertindak balas lengkap (1m)§§(d) Pb²⁺ + CrO₄²⁻ → PbCrO₄ (1m) | (e) All Pb²⁺ ions have reacted completely (1m)"
          ],
          examinerNote: "Nota Audit: Nama yang betul ialah kalium kromat(VI), bukan kromat(VII).§§Audit Note: Correct name is potassium chromate(VI), not chromate(VII)."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b6b-3",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 6B: Penyediaan Garam Terlarutkan Kaedah I vs Kaedah II (Soalan 3)§§Chapter 6B: Preparation of Soluble Salts Method I vs Method II (Q3)",
      intro: "Kaedah I menitrasi 50 cm³ larutan S hidroksida (x mol dm⁻³) dengan 50 cm³ HNO₃ 1.0 mol dm⁻³. Kaedah II memanaskan 50 cm³ HNO₃ 1.0 mol dm⁻³ dengan serbuk logam oksida T (formula TO) berlebihan.§§Method I titrates 50 cm³ of x M S hydroxide with 50 cm³ of 1.0 M HNO₃. Method II heats 50 cm³ of 1.0 M HNO₃ with excess metal oxide powder TO.",
      parts: [
        {
          id: "mip25-t4b6b-3abcd",
          label: "(a) Maksud garam. (b) Cadangkan nama garam bagi Kaedah I dan Kaedah II. (c) Hitung kepekatan larutan S hidroksida (monobes) dalam Kaedah I. (d)(i) Persamaan kimia bagi TO + HNO₃. (ii) Hitung jisim garam T(NO₃)₂ terhasil [JAR: T=24, O=16, N=14, H=1].§§(a) Meaning of salt. (b) Suggest salt names for Method I & II. (c) Concentration of S hydroxide. (d)(i) Equation TO + HNO₃. (ii) Mass of T(NO₃)₂ formed.",
          marks: 10,
          points: [
            "(a) Sebatian ion yang terbentuk apabila ion hidrogen daripada asid digantikan dengan ion logam atau ion ammonium (1m)§§(a) Ionic compound formed when H⁺ ions from acid are replaced by metal or ammonium ions (1m)",
            "(b) Kaedah I: Natrium nitrat / Kalium nitrat (1m); Kaedah II: Magnesium nitrat / Zink nitrat / Kuprum(II) nitrat (1m)§§(b) Method I: Sodium/Potassium nitrate (1m); Method II: Magnesium/Zinc/Copper(II) nitrate (1m)",
            "(c) (1.0×50) / (Mᵦ×50) = 1/1 → Mᵦ = 1.0 mol dm⁻³ (2m)",
            "(d)(i) TO + 2HNO₃ → T(NO₃)₂ + H₂O (2m)",
            "(d)(ii) Mol HNO₃ = (1.0×50)/1000 = 0.05 mol (1m) → 0.025 mol T(NO₃)₂ (1m) → Jisim = 0.025 × [24 + 2(14 + 48)] = 0.025 × 148 = 3.7 g (1m)§§(d)(ii) Mol HNO₃ = 0.05 (1m) → 0.025 mol T(NO₃)₂ (1m) → Mass = 0.025 × 148 = 3.7 g (1m)"
          ],
          examinerNote: "Garam ANaK → Kaedah I (pentitratan); Garam terlarutkan lain → Kaedah II (oksida/karbonat/logam berlebihan + asid).§§ANaK salts → Method I; other soluble salts → Method II."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b6b-4",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 4,
      topic: "Bab 6B: Kulit Telur + Cuka, Air Liat & Carta Alir Garam Q (Esei • Soalan 4)§§Chapter 6B: Eggshell + Vinegar, Hard Water & Salt Q Flowchart (Essay • Q4)",
      intro: "Bahagian (a): Telur (CaCO₃) direndam dalam cuka (CH₃COOH) membebaskan gas L. Bahagian (b): Air Sungai X mengandungi 10% ion Ca²⁺. Bahagian (c): Rajah 4.2 menunjukkan siri tindak balas garam biru Q.§§Part (a): Eggshell (CaCO₃) in vinegar releases gas L. Part (b): River X contains 10% Ca²⁺ ions. Part (c): Diagram 4.2 shows reactions of blue solid Q.",
      svg: SVG_SALT_Q_FLOW,
      parts: [
        {
          id: "mip25-t4b6b-4ab",
          label: "(a) Tulis persamaan kimia CaCO₃ + cuka, kenal pasti sebatian M dan gas L, serta huraikan ujian pengesahan gas L. (b) Wajarkan sama ada tindakan mencuci baju guna sabun dan air Sungai X (mengandungi ion Ca²⁺) adalah betul.§§(a) Equation CaCO₃ + vinegar, identify M & gas L, and verify gas L. (b) Justify washing clothes with soap in River X water containing Ca²⁺.",
          marks: 9,
          points: [
            "(a) 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O (2m); M = Kalsium etanoat (1m); Gas L = Karbon dioksida (1m); Alirkan gas L ke dalam air kapur → air kapur menjadi keruh (2m)§§(a) Equation (2m); M = Calcium ethanoate (1m); L = CO₂ (1m); Bubble gas into limewater → turns chalky (2m)",
            "(b) Tidak betul (1m); Air Sungai X ialah air liat mengandungi ion Ca²⁺ (1m); Anion sabun bertindak balas dengan ion Ca²⁺ membentuk kekat tak larut yang mengurangkan keberkesanan cucian (1m)§§(b) Not right (1m); River X is hard water containing Ca²⁺ (1m); Soap anions react with Ca²⁺ forming insoluble scum (1m)"
          ],
          examinerNote: "Jangan tulis 'putih' untuk air kapur — istilah skema SPM ialah 'air kapur menjadi keruh'!§§SPM scheme keyword: 'limewater turns chalky / cloudy'!"
        },
        {
          id: "mip25-t4b6b-4c",
          label: "(c)(i) Kenal pasti pepejal biru Q, pepejal hitam R dan larutan biru T. (ii) Nama tindak balas III dan cadangkan larutan garam X untuk menghasilkan mendakan hijau Y. (iii) Huraikan penyediaan mendakan hijau Y beserta persamaan kimia seimbang.§§(c)(i) Identify Q, R and T. (ii) Name reaction III and suggest salt solution X. (iii) Describe preparation of green precipitate Y with balanced equation.",
          marks: 12,
          points: [
            "(i) Q = Kuprum(II) nitrat, Cu(NO₃)₂ (1m); R = Kuprum(II) oksida, CuO (1m); T = Kuprum(II) klorida, CuCl₂ (1m)§§(i) Q = Copper(II) nitrate (1m); R = Copper(II) oxide (1m); T = Copper(II) chloride (1m)",
            "(ii) Tindak balas penguraian ganda dua / pemendakan (1m); Larutan natrium karbonat, Na₂CO₃ / kalium karbonat, K₂CO₃ (1m)§§(ii) Double decomposition / precipitation (1m); Sodium/potassium carbonate solution (1m)",
            "(iii) Prosedur: Sukat 50 cm³ CuCl₂ 0.5 M ke dalam bikar (1m); Tambah 50 cm³ Na₂CO₃ 0.5 M dan kacau (1m); Turas campuran untuk mengumpul mendakan hijau CuCO₃ (1m); Bilas baki dengan air suling (1m); Keringkan antara dua kertas turas (1m); Persamaan: CuCl₂ + Na₂CO₃ → CuCO₃ + 2NaCl (2m) [Nota Audit: Persamaan skema PDF asal kurang pekali 2 pada NaCl — telah diseimbangkan.]§§(iii) Procedure: Mix 50 cm³ CuCl₂ + 50 cm³ Na₂CO₃, stir, filter, rinse with distilled water, dry between filter papers (5m); Equation: CuCl₂ + Na₂CO₃ → CuCO₃ + 2NaCl (2m) [Audit Note: Balanced missing '2' on NaCl.]"
          ],
          examinerNote: "Pastikan persamaan penguraian ganda dua seimbang (2NaCl) dan sertakan langkah bilas + kering antara kertas turas!§§Always balance 2NaCl and include rinsing & drying between filter papers!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b6b-5",
      chapterId: "T4-B6",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 4,
      topic: "Bab 6B: Analisis Kualitatif Kation & Tindakan Haba Garam Zink (Esei • Soalan 5)§§Chapter 6B: Qualitative Cation Analysis & Heating Zinc Salts (Essay • Q5)",
      intro: "Jadual 5.1 menunjukkan ujian NaOH dan NH₃ ke atas larutan P, Q, R, S, T. Jadual 5.2 menunjukkan pemanasan garam zink P (baki R kuning panas/putih sejuk + gas A keruhkan air kapur) dan garam zink Q (baki R + gas perang B + gas C nyalakan kayu uji berbara).§§Table 5.1 shows NaOH/NH₃ tests on P–T. Table 5.2 shows heating zinc salts P and Q.",
      table: {
        caption: "Jadual 5.1 / Table 5.1",
        headers: ["Larutan§§Solution", "+ NH₃ berlebihan§§+ Excess NH₃", "+ NaOH berlebihan§§+ Excess NaOH"],
        rows: [
          ["P", "Mendakan hijau tak larut§§Green ppt insoluble", "Mendakan hijau tak larut§§Green ppt insoluble"],
          ["Q", "Mendakan perang tak larut§§Brown ppt insoluble", "Mendakan perang tak larut§§Brown ppt insoluble"],
          ["R", "Mendakan biru larut (biru tua)§§Blue ppt soluble (dark blue)", "Mendakan biru tak larut§§Blue ppt insoluble"],
          ["S", "Mendakan putih tak larut§§White ppt insoluble", "Mendakan putih larut§§White ppt soluble"],
          ["T", "Mendakan putih tak larut§§White ppt insoluble", "Mendakan putih tak larut§§White ppt insoluble"]
        ]
      },
      parts: [
        {
          id: "mip25-t4b6b-5a",
          label: "(a)(i) Kenal pasti kation dalam larutan P, Q dan R. (ii) Terangkan bagaimana membezakan antara ion plumbum(II), Pb²⁺ dengan ion aluminium, Al³⁺ (keduanya sepadan sifat larutan S).§§(a)(i) Identify cations in P, Q and R. (ii) Describe a chemical test to differentiate Pb²⁺ and Al³⁺ ions.",
          marks: 6,
          points: [
            "(i) P = Fe²⁺ (1m); Q = Fe³⁺ (1m); R = Cu²⁺ (1m)",
            "(ii) Tambah larutan kalium iodida (KI) ke dalam dua tabung uji berasingan berisi larutan Pb²⁺ dan Al³⁺ (1m); Mendakan kuning (PbI₂) terbentuk dalam tabung uji mengandungi ion Pb²⁺ (1m); Tiada perubahan/tiada mendakan dalam tabung uji mengandungi ion Al³⁺ (1m) [Nota Audit: Skema PDF asal tersilap guna NaOH/NH₃ yang TIDAK dapat membezakan Pb²⁺ dan Al³⁺! Telah dibetulkan menggunakan ujian pengesahan KI.]§§(ii) Add potassium iodide (KI) solution separately (1m); Yellow precipitate (PbI₂) forms for Pb²⁺ (1m); No precipitate for Al³⁺ (1m) [Audit Note: Original PDF wrongly used NaOH/NH₃ which cannot distinguish Pb²⁺ from Al³⁺! Corrected to KI confirmatory test.]"
          ],
          examinerNote: "PERANGKAP KLASIK SPM: Pb²⁺ dan Al³⁺ memberi keputusan SAMA dengan NaOH dan NH₃ — mesti guna KI (mendakan kuning PbI₂) atau HCl/H₂SO₄ cair!§§CLASSIC SPM TRAP: Always use KI (yellow PbI₂) to distinguish Pb²⁺ from Al³⁺!"
        },
        {
          id: "mip25-t4b6b-5c",
          label: "(b) Berdasarkan Jadual 5.2: Kenal pasti baki R, gas A, B, C, garam P dan garam Q; tulis persamaan penguraian garam P; dan huraikan ujian kimia mengesahkan kation (Zn²⁺) dan anion (NO₃⁻) dalam garam Q.§§(b) Identify residue R, gases A, B, C, salts P & Q; write decomposition equation of P; describe confirmatory tests for cation & anion in Q.",
          marks: 14,
          points: [
            "R = Zink oksida (ZnO); A = Karbon dioksida (CO₂); B = Nitrogen dioksida (NO₂); C = Oksigen (O₂); P = Zink karbonat (ZnCO₃); Q = Zink nitrat (Zn(NO₃)₂) (6m)§§R = ZnO; A = CO₂; B = NO₂; C = O₂; P = ZnCO₃; Q = Zn(NO₃)₂ (6m)",
            "Persamaan garam P: ZnCO₃ → ZnO + CO₂ (2m)",
            "Ujian Kation (Zn²⁺): Larutkan Q dalam air, tambah larutan NH₃ (atau NaOH) sehingga berlebihan → mendakan putih terbentuk dan LARUT dalam kedua-dua NaOH dan NH₃ berlebihan (2m)§§Cation test (Zn²⁺): Dissolve Q, add excess NH₃ (or NaOH) → white precipitate soluble in excess (2m)",
            "Ujian Anion (NO₃⁻): Tambah 2 cm³ H₂SO₄ cair + 2 cm³ FeSO₄(ak) dan goncang; condongkan tabung uji dan titiskan H₂SO₄ pekat perlahan di dinding tabung uji → cincin perang terbentuk (4m)§§Anion test (NO₃⁻): Add dilute H₂SO₄ + FeSO₄(aq), tilt tube and add conc. H₂SO₄ down the wall → brown ring forms (4m)"
          ],
          examinerNote: "Untuk mengesahkan Zn²⁺ secara pasti, mendakan putih mesti larut dalam larutan NH₃ berlebihan (bukan NaOH sahaja).§§Confirm Zn²⁺ specifically via solubility in excess NH₃!"
        }
      ]
    },

    /* ==================== MODUL 7 — T4 BAB 7: KADAR TINDAK BALAS (5 SOALAN) ==================== */
    {
      id: "mip25-k2-t4-b7-1",
      chapterId: "T4-B7",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 7: Faktor Saiz Bahan Tindak Balas (Soalan 1)§§Chapter 7: Effect of Particle Size (Q1)",
      intro: "Eksperimen I: X g kepingan zink + asid nitrik 0.5 M berlebihan mengambil masa 5 minit menghasilkan 50 cm³ gas. Eksperimen II: X g serbuk zink mengambil masa 3 minit menghasilkan 50 cm³ gas.§§Exp I: X g zinc strip + excess 0.5 M HNO₃ takes 5 min for 50 cm³ gas. Exp II: X g zinc powder takes 3 min for 50 cm³ gas.",
      parts: [
        {
          id: "mip25-t4b7-1abcd",
          label: "(a) Maksud kadar tindak balas. (b) Persamaan kimia zink + asid nitrik. (c) Faktor yang mempengaruhi kadar tindak balas. (d) Hitung kadar tindak balas purata (cm³ s⁻¹) bagi Eksperimen I dan II.§§(a) Meaning of rate of reaction. (b) Equation Zn + HNO₃. (c) Factor affecting rate. (d) Average rate in cm³ s⁻¹ for Exp I & II.",
          marks: 6,
          points: [
            "(a) Perubahan kuantiti bahan tindak balas atau hasil tindak balas per unit masa (1m)§§(a) Change in quantity of reactant or product per unit time (1m)",
            "(b) Zn + 2HNO₃ → Zn(NO₃)₂ + H₂ (2m)",
            "(c) Saiz bahan tindak balas (zink) / jumlah luas permukaan (1m)§§(c) Size of reactant (zinc) / total surface area (1m)",
            "(d) Eksp I = 50 / (5×60) = 50 / 300 = 0.167 cm³ s⁻¹ (1m); Eksp II = 50 / (3×60) = 50 / 180 = 0.278 cm³ s⁻¹ (1m)§§(d) Exp I = 50/300 = 0.167 cm³ s⁻¹ (1m); Exp II = 50/180 = 0.278 cm³ s⁻¹ (1m)"
          ],
          examinerNote: "Tukar minit kepada saat (×60) jika unit diminta cm³ s⁻¹ (atau nyatakan 10.0 & 16.7 cm³ min⁻¹ dengan unit jelas).§§Always state matching units (cm³ s⁻¹ or cm³ min⁻¹)."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b7-2",
      chapterId: "T4-B7",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 7: Faktor Suhu & Lakaran Graf Dwi-Lengkung (Soalan 2)§§Chapter 7: Temperature Factor & Dual-Curve Sketch (Q2)",
      intro: "1.5 g pita magnesium bertindak balas dengan asid hidroklorik berlebihan: Eksperimen I pada 40 °C (larut lengkap dalam 60 s) dan Eksperimen II pada 50 °C (larut lengkap dalam 30 s). [JAR: Mg=24; Vm bilik=24 dm³]§§1.5 g Mg ribbon reacts with excess HCl: Exp I at 40 °C (60 s) and Exp II at 50 °C (30 s).",
      parts: [
        {
          id: "mip25-t4b7-2ab",
          label: "(a)(i) Nama gas terbebas. (ii) Persamaan kimia Mg + HCl. (iii) Hitung isi padu maksimum gas pada keadaan bilik. (b) Lakar graf isi padu gas melawan masa bagi Eksperimen I dan II pada paksi sama.§§(a)(i) Gas released. (ii) Equation Mg + HCl. (iii) Maximum gas volume at room conditions. (b) Sketch curves for Exp I & II on the same axes.",
          marks: 8,
          schemeSvg: SVG_H2O2_RATE_CURVE,
          points: [
            "(a)(i) Gas hidrogen (1m) | (ii) Mg + 2HCl → MgCl₂ + H₂ (2m)",
            "(iii) Mol Mg = 1.5 / 24 = 0.0625 mol (1m) → 0.0625 mol H₂ (1m) → Isi padu = 0.0625 × 24 = 1.5 dm³ / 1500 cm³ (1m)§§(iii) Mol Mg = 0.0625 mol (1m) → 0.0625 mol H₂ (1m) → Volume = 1.5 dm³ / 1500 cm³ (1m)",
            "(b) Paksi berlabel 'Isi padu gas (cm³)' dan 'Masa (s)' (1m); Lengkung II (50 °C) lebih curam daripada lengkung I (40 °C) tetapi kedua-duanya mendatar pada isi padu maksimum SAMA (1500 cm³) (1m)§§(b) Labelled axes (1m); Curve II steeper than Curve I, both plateauing at SAME max volume 1500 cm³ (1m)"
          ],
          examinerNote: "Jisim Mg (bahan pengehad) sama dalam kedua-dua eksperimen, maka isi padu maksimum gas H₂ adalah SAMA (1500 cm³).§§Same mass of limiting Mg → SAME maximum gas volume!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b7-3",
      chapterId: "T4-B7",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 7: Sesaran Air, Plot Graf & Kadar Tindak Balas Seketika (Soalan 3)§§Chapter 7: Water Displacement, Graph & Instantaneous Rate (Q3)",
      intro: "CaCO₃ berlebihan bertindak balas dengan HCl. Gas CO₂ dikumpul dalam buret pada sela 30 saat seperti dalam Jadual 3.§§Excess CaCO₃ reacts with HCl. CO₂ gas collected in a burette every 30 s is shown in Table 3.",
      table: {
        caption: "Jadual 3 / Table 3",
        headers: ["Masa / s", "0", "30", "60", "90", "120", "150", "180"],
        rows: [["Isi padu CO₂ (cm³)", "0.00", "23.00", "35.00", "42.00", "44.00", "44.00", "44.00"]]
      },
      parts: [
        {
          id: "mip25-t4b7-3abc",
          label: "(a) Lukis susunan radas berlabel bagi eksperimen ini. (b) Kriteria memplot graf isi padu CO₂ melawan masa. (c)(i) Kadar tindak balas pada 90 s (kecerunan tangen). (ii) Ramalkan kadar pada 105 s. (iii) Terangkan perbezaannya.§§(a) Labelled apparatus set-up. (b) Graph plotting criteria. (c)(i) Rate at 90 s (tangent gradient). (ii) Predict rate at 105 s. (iii) Explain the difference.",
          marks: 10,
          points: [
            "(a) Kelalang kon berisi CaCO₃ + HCl bertutup penyumbat + salur penghantar masuk ke bawah buret telangkup berisi air dalam besen (1m) + label HCl, CaCO₃, air, buret (1m)§§(a) Functional water-displacement diagram (1m) + labels (1m)",
            "(b) Paksi berunit betul (1m) + skala seragam > 50% kertas graf (1m) + semua 7 titik diplot tepat (1m) + lengkung licin mendatar mulai 120 s (1m)§§(b) Labelled axes with units, uniform scale, all points plotted, smooth curve (4m)",
            "(c)(i) Lukis garis tangen menyentuh lengkung pada t = 90 s (1m); Kecerunan ΔV/Δt dalam julat 0.10–0.17 cm³ s⁻¹ (1m)§§(c)(i) Tangent drawn at 90 s (1m); Gradient in range 0.10–0.17 cm³ s⁻¹ (1m)",
            "(c)(ii) Berkurang / lebih rendah daripada kadar pada 90 s (1m); (iii) Kepekatan asid hidroklorik (bilangan ion H⁺ per unit isi padu) semakin berkurang apabila masa bertambah (1m)§§(c)(ii) Lower than at 90 s (1m); (iii) Concentration of HCl decreases over time (1m)"
          ],
          examinerNote: "Kadar seketika (pada t tertentu) WAJIB dicari melalui kecerunan tangen, bukan V/t!§§Instantaneous rate MUST be found from tangent gradient, never V/t!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b7-4",
      chapterId: "T4-B7",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 4,
      topic: "Bab 7: Teori Perlanggaran (Kepekatan) & Profil Tenaga Mangkin H₂O₂ (Esei • Soalan 4)§§Chapter 7: Collision Theory (Conc.) & Catalyst Energy Profile (Essay • Q4)",
      intro: "Bahagian (a): Serbuk Zn + 20 cm³ HCl 1.0 M (Set I: 20 s untuk 50 cm³ H₂) vs 50 cm³ HCl 0.4 M (Set II: 50 s untuk 50 cm³ H₂). Bahagian (b): Rajah 4 menunjukkan penguraian H₂O₂ bagi Set A dan Set B.§§Part (a): Zn powder + 20 cm³ 1.0 M HCl (Set I: 20 s) vs 50 cm³ 0.4 M HCl (Set II: 50 s). Part (b): Diagram 4 shows H₂O₂ decomposition curves A and B.",
      svg: SVG_H2O2_RATE_CURVE,
      parts: [
        {
          id: "mip25-t4b7-4a",
          label: "(a)(i) Nyatakan maksud kadar tindak balas bagi eksperimen ini, faktor terlibat dan persamaan kimia seimbang. (ii) Hitung kadar purata Set I & II dan bandingkan menggunakan Teori Perlanggaran.§§(a)(i) Meaning of rate, factor, and balanced equation. (ii) Calculate average rates of Set I & II and compare using Collision Theory.",
          marks: 10,
          points: [
            "(i) Perubahan isi padu gas hidrogen per unit masa (1m); Faktor: Kepekatan asid hidroklorik (1m); Zn + 2HCl → ZnCl₂ + H₂ (2m)§§(i) Change in volume of H₂ per unit time (1m); Concentration of HCl (1m); Zn + 2HCl → ZnCl₂ + H₂ (2m)",
            "(ii) Set I = 50/20 = 2.5 cm³ s⁻¹ (1m); Set II = 50/50 = 1.0 cm³ s⁻¹ (1m)",
            "Kadar Set I > Set II (1m); Kepekatan HCl / bilangan ion H⁺ per unit isi padu dalam Set I lebih tinggi (1m); Frekuensi perlanggaran antara ion H⁺ dan atom Zn lebih tinggi (1m); Frekuensi perlanggaran BERKESAN lebih tinggi (1m)§§Rate Set I > Set II (1m); Higher [H⁺] per unit volume (1m); Higher collision frequency between H⁺ and Zn atoms (1m); Higher frequency of EFFECTIVE collisions (1m)"
          ],
          examinerNote: "Wajib namakan zarah spesifik ('ion H⁺ dan atom zink') dalam jawapan Teori Perlanggaran SPM!§§Always name exact colliding particles ('H⁺ ions and Zn atoms')!"
        },
        {
          id: "mip25-t4b7-4b",
          label: "(b)(i) Set manakah menggunakan mangkin dan namakan mangkin bagi penguraian H₂O₂? (ii) Lukis gambar rajah profil tenaga eksotermik (label Eₐ bermangkin & E'ₐ tanpa mangkin) dan terangkan kesan mangkin menggunakan Teori Perlanggaran.§§(b)(i) Which set uses catalyst & name the catalyst for H₂O₂? (ii) Draw exothermic energy profile (Eₐ catalysed, E'ₐ uncatalysed) and explain using Collision Theory.",
          marks: 10,
          schemeSvg: SVG_CATALYST_PROFILE_SCH,
          points: [
            "(i) Set A (1m); Mangan(IV) oksida, MnO₂ (1m)§§(i) Set A (1m); Manganese(IV) oxide, MnO₂ (1m)",
            "(ii) Profil tenaga eksotermik: Paksi 'Tenaga' berlabel, aras bahan 2H₂O₂ lebih tinggi daripada hasil 2H₂O + O₂, puncak Eₐ (bermangkin) lebih rendah daripada E'ₐ (tanpa mangkin) (4m) [Nota Audit: Skema PDF asal tersilap label 'Zn + 2HCl' pada profil tenaga H₂O₂ — telah dibetulkan kepada 2H₂O₂ → 2H₂O + O₂.]§§(ii) Exothermic profile: 2H₂O₂ higher than 2H₂O + O₂, catalysed Eₐ lower than uncatalysed E'ₐ (4m) [Audit Note: Fixed wrong Zn+2HCl label from PDF.]",
            "Teori Perlanggaran: Mangkin menyediakan lintasan alternatif dengan tenaga pengaktifan (Eₐ) lebih rendah (1m); Lebih banyak molekul H₂O₂ dapat mencapai/mengatasi Eₐ (1m); Frekuensi perlanggaran berkesan antara molekul H₂O₂ meningkat (1m); Kadar tindak balas meningkat (1m)§§Collision Theory: Catalyst provides alternative pathway with lower Eₐ (1m); More H₂O₂ molecules overcome Eₐ (1m); Higher effective collision frequency (1m); Higher rate (1m)"
          ],
          examinerNote: "Mangkin TIDAK mengubah ΔH dan TIDAK meningkatkan tenaga kinetik zarah — ia hanya merendahkan Eₐ!§§Catalyst lowers Eₐ only; it does NOT change ΔH or kinetic energy!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b7-5",
      chapterId: "T4-B7",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 4,
      topic: "Bab 7: Kepekatan Asid & Reka Bentuk Eksperimen Faktor Saiz (Esei • Soalan 5)§§Chapter 7: Acid Concentration & Designing Particle Size Experiment (Essay • Q5)",
      intro: "Eksperimen I: Serbuk logam P berlebihan + 50 cm³ asid Q 1.0 M (10 s untuk 30 cm³ H₂). Eksperimen II: Serbuk logam P berlebihan + 100 cm³ asid Q 0.5 M (20 s untuk 30 cm³ H₂).§§Exp I: Excess metal P powder + 50 cm³ 1.0 M acid Q (10 s for 30 cm³ H₂). Exp II: Excess metal P + 100 cm³ 0.5 M acid Q (20 s for 30 cm³ H₂).",
      parts: [
        {
          id: "mip25-t4b7-5a",
          label: "(a)(i) Cadangkan contoh logam P & asid Q serta tulis persamaan kimia. (ii) Hitung kadar purata Eksp I & II. (iii) Terangkan perbezaan kadar menggunakan Teori Perlanggaran.§§(a)(i) Suggest metal P & acid Q + equation. (ii) Calculate average rates. (iii) Explain difference using Collision Theory.",
          marks: 10,
          points: [
            "(i) P = Magnesium / Zink (1m); Q = Asid hidroklorik / asid sulfurik (1m); Contoh: Mg + 2HCl → MgCl₂ + H₂ (2m)§§(i) P = Mg/Zn (1m); Q = HCl/H₂SO₄ (1m); Mg + 2HCl → MgCl₂ + H₂ (2m)",
            "(ii) Eksp I = 30/10 = 3.0 cm³ s⁻¹ (1m); Eksp II = 30/20 = 1.5 cm³ s⁻¹ (1m)",
            "(iii) Kadar Eksp I > Eksp II; Kepekatan asid Q (bil. ion H⁺ per unit isi padu) Eksp I lebih tinggi; Frekuensi perlanggaran ion H⁺ dengan atom Mg lebih tinggi; Frekuensi perlanggaran berkesan lebih tinggi (4m)§§(iii) Rate I > II; Higher [H⁺] per unit volume; Higher collision frequency; Higher effective collision frequency (4m)"
          ],
          examinerNote: "Bilangan mol asid sama (0.05 mol), tetapi kepekatan Eksp I dua kali ganda Eksp II!§§Same moles (0.05 mol), double concentration in Exp I!"
        },
        {
          id: "mip25-t4b7-5b",
          label: "(b) Huraikan satu eksperimen makmal untuk mengkaji bagaimana faktor SAIZ bahan tindak balas mempengaruhi kadar tindak balas.§§(b) Describe a laboratory experiment to investigate how particle SIZE affects the rate of reaction.",
          marks: 10,
          points: [
            "Bahan: Ketulan besar & ketulan kecil kalsium karbonat (CaCO₃) + asid hidroklorik 0.5 mol dm⁻³ (1m)§§Materials: Large & small marble chips (CaCO₃) + 0.5 M HCl (1m)",
            "Prosedur: Isi buret dengan air dan telangkupkan dalam besen air, rekod bacaan awal buret; Timbang 2.0 g ketulan besar CaCO₃ dalam kelalang kon; Tuang 50 cm³ HCl 0.5 M, tutup cepat dengan penyumbat bersalur penghantar & mula jam randik; Catat bacaan buret setiap 30 s; Ulang dengan 2.0 g ketulan kecil CaCO₃ (6m)§§Procedure: Inverted burette water displacement, 2.0 g large chips + 50 cm³ 0.5 M HCl, record burette every 30 s, repeat with 2.0 g small chips (6m)",
            "Penjadualan data (Masa s, Bacaan buret cm³, Isi padu CO₂ cm³ bagi Eksp I & II) (2m) + Lakaran graf (lengkung ketulan kecil lebih curam → kadar lebih tinggi) (1m)§§Data tables (2m) + Sketched graph showing steeper curve for small chips (1m)"
          ],
          examinerNote: "Pastikan jisim CaCO₃, isi padu dan kepekatan HCl DIMALARKAN dengan nilai konkrit!§§Always state concrete values for fixed mass, volume & concentration!"
        }
      ]
    },

    /* ==================== MODUL 8 — T4 BAB 8: BAHAN BUATAN INDUSTRI (5 SOALAN) ==================== */
    {
      id: "mip25-k2-t4-b8-1",
      chapterId: "T4-B8",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 8: Pengaloian Kuprum kepada Loyang (Soalan 1)§§Chapter 8: Alloying Copper into Brass (Q1)",
      intro: "Rajah 1 menunjukkan proses penukaran kuprum tulen kepada loyang melalui Proses X dengan penambahan Atom Y.§§Diagram 1 shows converting pure copper into brass via Process X by adding Atom Y.",
      svg: SVG_ALLOY_BRASS,
      parts: [
        {
          id: "mip25-t4b8-1abcd",
          label: "(a) Maksud aloi. (b) Nama bagi atom Y. (c)(i) Nama proses X & (ii) tujuannya. (d)(i) Perbezaan kekerasan loyang vs kuprum tulen. (ii) Perbezaan saiz & susunan atom. (iii) Kesan apabila daya dikenakan.§§(a) Meaning of alloy. (b) Name of atom Y. (c) Process X & purpose. (d) Hardness, atom size/arrangement & effect when force is applied.",
          marks: 9,
          points: [
            "(a) Campuran dua atau lebih unsur di mana unsur utamanya ialah logam (1m) | (b) Zink (1m)§§(a) Mixture of two or more elements where the main element is a metal (1m) | (b) Zinc (1m)",
            "(c)(i) Pengaloian (1m) | (ii) Menambah kekerasan / kekuatan / tahan kakisan / memperbaiki rupa (1m)§§(c)(i) Alloying (1m) | (ii) Increase hardness / corrosion resistance / appearance (1m)",
            "(d)(i) Loyang lebih keras daripada kuprum tulen (1m) | (ii) Loyang: saiz atom berbeza, susunan tidak teratur (1m); Kuprum tulen: saiz atom sama, susunan teratur (1m)§§(d)(i) Brass is harder (1m) | (ii) Brass: different sizes, disorderly (1m); Pure Cu: same size, orderly (1m)",
            "(d)(iii) Loyang: lapisan atom sukar menggelongsor (1m); Kuprum tulen: lapisan atom mudah menggelongsor di atas satu sama lain (1m)§§(d)(iii) Brass: layers resist sliding (1m); Pure Cu: layers slide easily (1m)"
          ],
          examinerNote: "Loyang = Kuprum + Zink; Gangsa = Kuprum + Stanum (Timah). Jangan tertukar!§§Brass = Cu + Zn; Bronze = Cu + Sn!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b8-2",
      chapterId: "T4-B8",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 8: Jenis-jenis Kaca & Pengiraan Komposisi (Soalan 2)§§Chapter 8: Types of Glass & Composition Calculation (Q2)",
      intro: "Jadual 2 menunjukkan kegunaan tiga jenis kaca: Kaca X (Bikar), Kaca Y (Botol air), Kaca Z (Kanta teleskop).§§Table 2 shows uses of three glass types: Glass X (Beaker), Glass Y (Water bottle), Glass Z (Telescope lens).",
      parts: [
        {
          id: "mip25-t4b8-2abcde",
          label: "(a) Bahan utama pembuatan kaca. (b) Jenis kaca diperbuat daripada satu bahan sahaja. (c) Bahan yang merendahkan takat lebur Kaca Y & kelebihannya. (d)(i) Istilah sifat tidak mudah retak apabila dikenakan tegangan terma. (ii) Hitung jisim silika (80%), boron oksida (15%) dan alumina (5%) dalam 1 kg Kaca X. (e) Pilih kaca terbaik bagi kanta kaca mata (plumbum vs polikarbonat) & wajarkan.§§(a) Main substance in glass. (b) Single-substance glass. (c) Low-m.p. additive in Glass Y & advantage. (d)(i) Term for thermal stress resistance. (ii) Mass of components in 1 kg Glass X. (e) Best lens material & justify.",
          marks: 10,
          points: [
            "(a) Silika / silikon dioksida, SiO₂ (1m) | (b) Kaca silika terlakur (Kaca Z) (1m)§§(a) Silica, SiO₂ (1m) | (b) Fused silica glass (1m)",
            "(c) Natrium karbonat / soda (1m) → kaca mudah dibentuk dan diacu (1m)§§(c) Sodium carbonate / soda (1m) → easily moulded/shaped (1m)",
            "(d)(i) Pekali pengembangan terma yang rendah (1m); (ii) Silika = 800 g (1m), Boron oksida = 150 g (1m), Alumina = 50 g (1m)§§(d)(i) Low thermal expansion coefficient (1m); (ii) 800 g, 150 g, 50 g (3m)",
            "(e) Kaca polikarbonat (1m) kerana lebih ringan, tahan lasak dan tidak mudah pecah berbanding kaca plumbum yang berat (1m)§§(e) Polycarbonate glass (1m) — lighter, impact-resistant and shatterproof (1m)"
          ],
          examinerNote: "1 kg = 1000 g; Kaca X = borosilikat, Kaca Y = soda kapur, Kaca Z = silika terlakur.§§X = borosilicate, Y = soda-lime, Z = fused silica."
        }
      ]
    },
    {
      id: "mip25-k2-t4-b8-3",
      chapterId: "T4-B8",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "A",
      form: 4,
      topic: "Bab 8: Seramik Tradisional vs Seramik Termaju (Soalan 3)§§Chapter 8: Traditional vs Advanced Ceramics (Q3)",
      intro: "Rajah 3 menunjukkan dua kegunaan seramik: Seramik A (pasu/mangkuk tanah liat) dan Seramik B (cakera brek kenderaan).§§Diagram 3 shows Ceramic A (clay pottery bowls) and Ceramic B (vehicle brake discs).",
      parts: [
        {
          id: "mip25-t4b8-3abcd",
          label: "(a)(i) Komponen utama seramik tradisional. (ii) Satu sifat asas seramik. (b) Kelaskan Seramik A dan Seramik B. (c) Bahan ditambah dalam Seramik B dan sifatnya. (d) Pilih seramik sesuai untuk cakera brek & wajarkan.§§(a) Main component & basic property. (b) Classify A & B. (c) Material in B & property. (d) Choose brake disc ceramic & justify.",
          marks: 8,
          points: [
            "(a)(i) Tanah liat / kaolin (aluminosilikat) (1m) | (ii) Penebat haba/elektrik, keras, tahan kakisan, takat lebur tinggi (1m)§§(a)(i) Clay / kaolin (1m) | (ii) Heat/electrical insulator, hard, high m.p. (1m)",
            "(b) A: Seramik tradisional (1m); B: Seramik termaju (1m)§§(b) A: Traditional ceramic (1m); B: Advanced ceramic (1m)",
            "(c) Silikon karbida, SiC (1m); Sangat keras dan kuat (1m)§§(c) Silicon carbide, SiC (1m); Very hard and strong (1m)",
            "(d) Seramik B (1m) kerana tahan kejutan terma dan tahan rintangan haba tinggi akibat geseran brek (1m)§§(d) Ceramic B (1m) because it resists thermal shock and high friction heat (1m)"
          ],
          examinerNote: "Kunci seramik termaju cakera brek: silikon karbida + tahan kejutan terma!§§Keywords: silicon carbide + thermal shock resistant!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b8-4",
      chapterId: "T4-B8",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "B",
      form: 4,
      topic: "Bab 8: Keluli, Konkrit Diperkukuhkan & Bahan Komposit Kereta (Esei • Soalan 4)§§Chapter 8: Steel, Reinforced Concrete & Car Composites (Essay • Q4)",
      intro: "Rajah 4.1 menunjukkan susunan atom ferum tulen (Bahan A) dan aloi ferum + atom X (Bahan B). Rajah 4.2 menunjukkan cermin tingkap, badan kereta dan bampar sebuah kereta.§§Diagram 4.1 shows pure iron (A) vs iron alloy (B) with atom X. Diagram 4.2 shows a car's window screen, body and bumper.",
      parts: [
        {
          id: "mip25-t4b8-4ab",
          label: "(a)(i) Maksud aloi, nama atom X dan bahan B. (ii) Banding dan terangkan kekerasan Bahan A dan B. (iii) Bahan Q (Bahan B + konkrit) dan dua sifatnya. (b)(i) Bahan komposit bagi cermin tingkap dan bampar beserta bahan matriks & bahan pengukuhannya. (ii) Aloi bagi badan kereta, satu kelebihan & lukisan susunan atomnya.§§(a) Alloy meaning, X & B, hardness comparison, Material Q + properties. (b) Car window & bumper composites (matrix + reinforcement), body alloy + atom diagram.",
          marks: 20,
          points: [
            "(a)(i) Aloi = campuran 2+ unsur dengan logam sebagai unsur utama (1m); X = Karbon (1m); B = Keluli (1m)§§(a)(i) Alloy definition (1m); X = Carbon (1m); B = Steel (1m)",
            "(a)(ii) Bahan B lebih keras (1m); Saiz atom karbon berbeza daripada atom ferum (1m); Mengganggu susunan teratur atom ferum (1m); Lapisan atom sukar menggelongsor apabila daya dikenakan (1m)§§(a)(ii) B is harder; different atom sizes disrupt orderly layers; resists sliding (4m)",
            "(a)(iii) Konkrit diperkukuhkan (1m); Kekuatan mampatan & regangan tinggi, tahan kakisan (2m)§§(a)(iii) Reinforced concrete (1m); High compressive/tensile strength & corrosion resistant (2m)",
            "(b)(i) Cermin tingkap: Kaca fotokromik — Matriks: Kaca, Pengukuhan: AgCl/CuCl (3m); Bampar: Kaca gentian — Matriks: Plastik, Pengukuhan: Gentian kaca (3m)§§(b)(i) Window: Photochromic glass (Glass + AgCl/CuCl) (3m); Bumper: Fibre glass (Plastic + glass fibre) (3m)",
            "(b)(ii) Keluli (1m); Lebih keras / kuat / tahan kakisan (1m); Lukisan susunan atom aloi dengan atom kecil (karbon) di celah atom besar (ferum) berlabel (2m)§§(b)(ii) Steel (1m); Harder/stronger (1m); Labelled alloy atom diagram (2m)"
          ],
          examinerNote: "Pastikan melabel 'Atom ferum' dan 'Atom karbon' pada lukisan susunan atom keluli!§§Always label 'Iron atom' and 'Carbon atom' on steel diagrams!"
        }
      ]
    },
    {
      id: "mip25-k2-t4-b8-5",
      chapterId: "T4-B8",
      year: "MIP 2025 JPNT",
      source: "MIP 2025 JPNT",
      section: "C",
      form: 4,
      topic: "Bab 8: Bahan Komposit & Eksperimen Kekerasan Aloi (Esei • Soalan 5)§§Chapter 8: Composite Materials & Alloy Hardness Experiment (Essay • Q5)",
      intro: "Jadual 5 menyenaraikan komposisi X (Seramik Termaju), Plastik + gentian kaca (Y), dan Kaca + Z (Kaca fotokromik). Bahagian (b): Sudu logam tulen mudah dibengkokkan tetapi sudu aloi sukar dibengkokkan.§§Table 5 lists X (Advanced ceramic), Plastic + glass fibre (Y), and Glass + Z (Photochromic glass). Part (b): Pure metal spoon bends easily whereas alloy spoon does not.",
      parts: [
        {
          id: "mip25-t4b8-5ab",
          label: "(a)(i) Maksud bahan komposit. (ii) Nyatakan X, Y, Z dan sifat setiap bahan. (iii) Terangkan mekanisme kaca fotokromik menjadi gelap dan lutsinar semula. (b)(i) Banding bezakan aloi dan logam tulen (kekerasan, jenis, saiz & susunan atom). (ii) Huraikan eksperimen makmal membandingkan kekerasan aloi (gangsa) dengan logam tulennya (kuprum).§§(a) Composite meaning, X/Y/Z & properties, photochromic mechanism. (b) Compare alloy vs pure metal & describe lab experiment comparing bronze vs copper hardness.",
          marks: 20,
          points: [
            "(a)(i) Gabungan dua atau lebih bahan bukan homogen (matriks + pengukuhan) menghasilkan sifat lebih baik (1m)§§(a)(i) Combination of 2+ non-homogeneous materials with superior properties (1m)",
            "(ii) X: Oksida/karbida/nitrida (tahan kejutan terma) (2m); Y: Kaca gentian (kekuatan regangan tinggi, ringan) (2m); Z: AgCl/CuCl (menjadi gelap bila terkena cahaya UV) (2m)§§(ii) X, Y, Z & properties (6m)",
            "(iii) Menyerap sinar UV (1m); Apabila terkena cahaya, ion Ag⁺ membentuk atom Ag yang menghalang cahaya/menjadikan kaca gelap (1m); Apabila malap, CuCl memangkinkan tindak balas berbalik menjadi lutsinar semula (1m)§§(iii) Absorbs UV; forms Ag atoms darkening glass; CuCl catalyses reversal in dim light (3m)",
            "(b)(i) Aloi vs Logam tulen: Keras vs Lembut; >1 jenis atom vs 1 jenis atom; Saiz atom berbeza vs sama; Susunan tidak teratur vs teratur (4m)§§(b)(i) 4 comparison points (4m)",
            "(b)(ii) Eksperimen: Lekat bebola keluli pada blok gangsa dengan pita selofan; Gantung pemberat 1 kg setinggi 50 cm pada kaki retort; Jatuhkan pemberat ke atas bebola keluli; Ukur diameter lekukan; Ulang pada blok kuprum; Diameter lekukan pada gangsa lebih kecil → gangsa lebih keras (6m)§§(b)(ii) Drop 1 kg weight from 50 cm onto steel ball taped on bronze vs copper block, measure dent diameter; smaller dent on bronze proves alloy is harder (6m)"
          ],
          examinerNote: "Diameter lekukan KECIL = logam LEBIH KERAS (jangan terbalik!).§§Smaller dent diameter = HARDER metal!"
        }
      ]
    }
  );
})();
