/* ==========================================================================
   Mutiara ChemLab — MIP 2025 JPNT (Modul Intervensi Pembelajaran SPM 2025)
   Bank Soalan Objektif Tingkatan 5 (60 Soalan • Bab 1 hingga Bab 5)
   Lengkap dengan Rajah SVG Prosedural, Pilihan Visual & Audit Ralat KSSM
   ========================================================================== */

(function () {
  "use strict";

  window.MIP2025_OBJ = window.MIP2025_OBJ || [];

  const SVG_T5_B1_Q1 = `<svg viewBox="0 0 220 96" class="cq-svg" role="img" aria-label="Rajah 1 Formula kimia PbO2">
    <rect width="220" height="96" rx="10" fill="#ffffff"/>
    <rect x="44" y="14" width="132" height="58" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="110" y="53" text-anchor="middle" font-size="32" font-weight="800" fill="#0f172a">PbO<tspan dy="6" font-size="20">2</tspan></text>
    <text x="110" y="88" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 1 / Diagram 1</text>
  </svg>`;

  const SVG_T5_B1_Q3 = `<svg viewBox="0 0 450 200" class="cq-svg" role="img" aria-label="Rajah 3 Tiub-U KMnO4 berasid dan FeSO4">
    <rect width="450" height="200" rx="10" fill="#ffffff"/>
    <!-- Galvanometer & wayar -->
    <path d="M188 76 V28 H262 V76" fill="none" stroke="#0f172a" stroke-width="2"/>
    <circle cx="225" cy="28" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <text x="225" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">G</text>
    <!-- Tiub-U -->
    <path d="M172 64 V134 A53 53 0 0 0 278 134 V64" fill="none" stroke="#0f172a" stroke-width="22" stroke-linecap="round"/>
    <path d="M172 64 V134 A53 53 0 0 0 278 134 V64" fill="none" stroke="#f8fafc" stroke-width="18"/>
    <!-- Larutan -->
    <path d="M172 88 V134 A53 53 0 0 0 278 134 V88" fill="none" stroke="#e2e8f0" stroke-width="16"/>
    <line x1="172" y1="88" x2="172" y2="122" stroke="#86efac" stroke-width="15"/>
    <line x1="278" y1="88" x2="278" y2="122" stroke="#c084fc" stroke-width="15"/>
    <!-- Elektrod grafit -->
    <rect x="169" y="54" width="6" height="58" fill="#334155" stroke="#0f172a" stroke-width="1"/>
    <rect x="275" y="54" width="6" height="58" fill="#334155" stroke="#0f172a" stroke-width="1"/>
    <!-- Label -->
    <line x1="162" y1="98" x2="132" y2="92" stroke="#0f172a" stroke-width="1.2"/>
    <text x="12" y="88" font-size="10.5" font-weight="700" fill="#0f172a">Larutan ferum(II) sulfat</text>
    <text x="12" y="100" font-size="9.5" font-style="italic" fill="#475569">Iron(II) sulphate sol.</text>
    <line x1="184" y1="158" x2="134" y2="158" stroke="#0f172a" stroke-width="1.2"/>
    <text x="18" y="154" font-size="10.5" font-weight="700" fill="#0f172a">Asid sulfurik cair</text>
    <text x="18" y="166" font-size="9.5" font-style="italic" fill="#475569">Dilute sulphuric acid</text>
    <line x1="282" y1="62" x2="312" y2="48" stroke="#0f172a" stroke-width="1.2"/>
    <text x="316" y="46" font-size="10.5" font-weight="700" fill="#0f172a">Elektrod grafit</text>
    <text x="316" y="58" font-size="9.5" font-style="italic" fill="#475569">Graphite electrodes</text>
    <line x1="288" y1="102" x2="312" y2="102" stroke="#0f172a" stroke-width="1.2"/>
    <text x="316" y="98" font-size="10.5" font-weight="700" fill="#0f172a">KMnO₄ berasid</text>
    <text x="316" y="110" font-size="9.5" font-style="italic" fill="#475569">Acidified KMnO₄</text>
    <line x1="274" y1="156" x2="312" y2="156" stroke="#0f172a" stroke-width="1.2"/>
    <text x="316" y="156" font-size="10.5" font-weight="700" fill="#0f172a">Tiub-U / U-tube</text>
    <text x="225" y="190" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 3 / Diagram 3</text>
  </svg>`;

  const SVG_T5_B1_Q6 = `<svg viewBox="0 0 430 185" class="cq-svg" role="img" aria-label="Rajah 6 Sel kimia ringkas Zn-Cu">
    <rect width="430" height="185" rx="10" fill="#ffffff"/>
    <!-- Litar + Voltmeter -->
    <path d="M118 72 V30 H188 V72" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="153" cy="30" r="13" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="153" y="35" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">V</text>
    <!-- Bikar -->
    <path d="M92 84 V152 H214 V84" fill="#bae6fd" stroke="#0f172a" stroke-width="2"/>
    <rect x="94" y="84" width="118" height="16" fill="#ffffff"/>
    <!-- Elektrod -->
    <rect x="112" y="68" width="12" height="68" fill="#64748b" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="182" y="68" width="12" height="68" fill="#b45309" stroke="#0f172a" stroke-width="1.4"/>
    <text x="48" y="86" font-size="11" font-weight="700" fill="#0f172a">Zink / Zinc</text>
    <text x="224" y="86" font-size="11" font-weight="700" fill="#0f172a">Kuprum / Copper</text>
    <text x="224" y="128" font-size="10.5" font-weight="700" fill="#0f172a">Larutan CuSO₄</text>
    <text x="224" y="140" font-size="9.5" font-style="italic" fill="#475569">Copper(II) sulphate</text>
    <!-- Kotak E0 -->
    <rect x="266" y="16" width="154" height="58" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="274" y="32" font-size="10" font-weight="700" fill="#0f172a">Diberi / Given:</text>
    <text x="274" y="48" font-size="10" fill="#0f172a">Zn²⁺ + 2e⁻ ⇌ Zn  E° = −0.76 V</text>
    <text x="274" y="64" font-size="10" fill="#0f172a">Cu²⁺ + 2e⁻ ⇌ Cu  E° = +0.34 V</text>
    <text x="153" y="174" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 6 / Diagram 6</text>
  </svg>`;

  const SVG_T5_B1_Q9 = `<svg viewBox="0 0 450 190" class="cq-svg" role="img" aria-label="Rajah 9 Sel kimia Daniell jambatan garam">
    <rect width="450" height="190" rx="10" fill="#ffffff"/>
    <!-- Voltmeter & wayar -->
    <path d="M148 76 V28 H282 V76" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="215" cy="28" r="13" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="215" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">V</text>
    <!-- Bikar kiri (Cu / CuSO4) -->
    <path d="M116 86 V152 H194 V86" fill="#bae6fd" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="118" y="86" width="74" height="16" fill="#ffffff"/>
    <rect x="142" y="68" width="12" height="68" fill="#b45309" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Bikar kanan (Zn / ZnSO4) -->
    <path d="M236 86 V152 H314 V86" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="238" y="86" width="74" height="16" fill="#ffffff"/>
    <rect x="276" y="68" width="12" height="68" fill="#64748b" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Jambatan garam -->
    <path d="M178 124 V74 Q178 64 188 64 H242 Q252 64 252 74 V124" fill="none" stroke="#0f172a" stroke-width="10"/>
    <path d="M178 124 V74 Q178 64 188 64 H242 Q252 64 252 74 V124" fill="none" stroke="#fef3c7" stroke-width="7"/>
    <!-- Label -->
    <text x="12" y="82" font-size="10.5" font-weight="700" fill="#0f172a">Kepingan kuprum</text>
    <text x="12" y="93" font-size="9.5" font-style="italic" fill="#475569">Copper plate</text>
    <text x="12" y="130" font-size="10.5" font-weight="700" fill="#0f172a">Larutan CuSO₄</text>
    <text x="322" y="82" font-size="10.5" font-weight="700" fill="#0f172a">Kepingan zink</text>
    <text x="322" y="93" font-size="9.5" font-style="italic" fill="#475569">Zinc plate</text>
    <text x="322" y="130" font-size="10.5" font-weight="700" fill="#0f172a">Larutan ZnSO₄</text>
    <text x="304" y="24" font-size="9.5" font-weight="700" fill="#0f172a">E°(Zn²⁺/Zn) = −0.76 V</text>
    <text x="304" y="38" font-size="9.5" font-weight="700" fill="#0f172a">E°(Cu²⁺/Cu) = +0.34 V</text>
    <text x="215" y="176" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 9 / Diagram 9</text>
  </svg>`;

  const SVG_T5_B1_Q10 = `<svg viewBox="0 0 380 155" class="cq-svg" role="img" aria-label="Rajah 10 Tindak balas penyesaran kuprum dalam larutan X nitrat">
    <rect width="380" height="155" rx="10" fill="#ffffff"/>
    <path d="M84 22 V112 A18 18 0 0 0 120 112 V22" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
    <rect x="86" y="22" width="32" height="34" fill="#ffffff"/>
    <line x1="94" y1="122" x2="112" y2="74" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>
    <line x1="120" y1="68" x2="144" y2="68" stroke="#0f172a" stroke-width="1.2"/>
    <text x="148" y="66" font-size="11" font-weight="700" fill="#0f172a">Larutan X nitrat</text>
    <text x="148" y="78" font-size="10" font-style="italic" fill="#475569">X nitrate solution</text>
    <line x1="108" y1="104" x2="144" y2="108" stroke="#0f172a" stroke-width="1.2"/>
    <text x="148" y="108" font-size="11" font-weight="700" fill="#0f172a">Kepingan kuprum</text>
    <text x="148" y="120" font-size="10" font-style="italic" fill="#475569">Copper strip</text>
    <rect x="242" y="18" width="128" height="58" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="250" y="34" font-size="10" font-weight="700" fill="#0f172a">Diberi / Given:</text>
    <text x="250" y="49" font-size="10" fill="#0f172a">Cu²⁺/Cu = +0.34 V</text>
    <text x="250" y="64" font-size="10" fill="#0f172a">X⁺/X = +0.80 V</text>
    <text x="190" y="146" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 10 / Diagram 10</text>
  </svg>`;

  const SVG_T5_B1_Q14 = `<svg viewBox="0 0 280 165" class="cq-svg" role="img" aria-label="Rajah 3 Sel elektrolisis elektrod karbon">
    <rect width="280" height="165" rx="10" fill="#ffffff"/>
    <!-- Litar + bateri + mentol -->
    <path d="M88 78 V24 H122 M146 24 H176 V78" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="122" y1="14" x2="122" y2="34" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="128" y1="19" x2="128" y2="29" stroke="#0f172a" stroke-width="3.2"/>
    <line x1="136" y1="14" x2="136" y2="34" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="142" y1="19" x2="142" y2="29" stroke="#0f172a" stroke-width="3.2"/>
    <text x="114" y="18" font-size="11" font-weight="800" fill="#dc2626">+</text>
    <text x="146" y="18" font-size="11" font-weight="800" fill="#2563eb">−</text>
    <circle cx="176" cy="48" r="9" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
    <!-- Bikar -->
    <path d="M68 88 V142 H196 V88" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
    <rect x="70" y="88" width="124" height="16" fill="#ffffff"/>
    <rect x="82" y="72" width="12" height="58" fill="#334155" stroke="#0f172a" stroke-width="1.3"/>
    <rect x="170" y="72" width="12" height="58" fill="#334155" stroke="#0f172a" stroke-width="1.3"/>
    <line x1="182" y1="112" x2="210" y2="112" stroke="#0f172a" stroke-width="1.2"/>
    <text x="214" y="110" font-size="11" font-weight="700" fill="#0f172a">Karbon</text>
    <text x="214" y="122" font-size="10" font-style="italic" fill="#475569">Carbon</text>
    <text x="140" y="158" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 3 / Diagram 3</text>
  </svg>`;

  const makeElectroplateOptSvg = (leftPos, electrolyteBm, electrolyteEn, swapElectrodes) => `<svg viewBox="0 0 260 155" class="cq-svg" role="img" aria-label="Susunan penyaduran kuprum">
    <rect width="260" height="155" rx="8" fill="#ffffff"/>
    <path d="M72 64 V20 H108 M142 20 H176 V64" fill="none" stroke="#0f172a" stroke-width="1.7"/>
    ${leftPos
      ? `<line x1="108" y1="10" x2="108" y2="30" stroke="#dc2626" stroke-width="2.4"/><line x1="116" y1="15" x2="116" y2="25" stroke="#0f172a" stroke-width="3.4"/><line x1="126" y1="10" x2="126" y2="30" stroke="#0f172a" stroke-width="2.2"/><line x1="134" y1="15" x2="134" y2="25" stroke="#2563eb" stroke-width="3.4"/><text x="96" y="16" font-size="12" font-weight="800" fill="#dc2626">+</text><text x="142" y="16" font-size="12" font-weight="800" fill="#2563eb">−</text>`
      : `<line x1="108" y1="15" x2="108" y2="25" stroke="#2563eb" stroke-width="3.4"/><line x1="116" y1="10" x2="116" y2="30" stroke="#0f172a" stroke-width="2.2"/><line x1="126" y1="15" x2="126" y2="25" stroke="#0f172a" stroke-width="3.4"/><line x1="134" y1="10" x2="134" y2="30" stroke="#dc2626" stroke-width="2.4"/><text x="96" y="16" font-size="12" font-weight="800" fill="#2563eb">−</text><text x="142" y="16" font-size="12" font-weight="800" fill="#dc2626">+</text>`}
    <path d="M52 78 V136 H196 V78" fill="${electrolyteBm.includes("kuprum") ? "#bae6fd" : "#fef3c7"}" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="54" y="78" width="140" height="14" fill="#ffffff"/>
    ${swapElectrodes
      ? `<circle cx="72" cy="96" r="8" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/><line x1="72" y1="104" x2="72" y2="124" stroke="#64748b" stroke-width="4"/><rect x="170" y="64" width="12" height="58" fill="#b45309" stroke="#0f172a" stroke-width="1.3"/>`
      : `<rect x="66" y="64" width="12" height="58" fill="#b45309" stroke="#0f172a" stroke-width="1.3"/><circle cx="176" cy="96" r="8" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/><line x1="176" y1="104" x2="176" y2="124" stroke="#64748b" stroke-width="4"/>`}
    <text x="6" y="76" font-size="9.5" font-weight="700" fill="#0f172a">${swapElectrodes ? "Kunci besi" : "Kuprum"}</text>
    <text x="198" y="88" font-size="9.5" font-weight="700" fill="#0f172a">${swapElectrodes ? "Kuprum" : "Kunci besi"}</text>
    <text x="124" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">${electrolyteBm} / ${electrolyteEn}</text>
  </svg>`;

  const SVG_T5_B1_Q19 = `<svg viewBox="0 0 410 215" class="cq-svg" role="img" aria-label="Rajah 19 Relau bagas pengekstrakan besi Zon 1, 2, 3">
    <rect width="410" height="215" rx="10" fill="#ffffff"/>
    <text x="205" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Bijih besi + arang kok + kalsium karbonat</text>
    <text x="205" y="28" text-anchor="middle" font-size="9.5" font-style="italic" fill="#475569">Iron ore + coke + calcium carbonate</text>
    <line x1="205" y1="32" x2="205" y2="48" stroke="#0f172a" stroke-width="2"/>
    <polygon points="205,50 200,43 210,43" fill="#0f172a"/>
    <!-- Relau -->
    <polygon points="168,52 242,52 258,158 152,158" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <rect x="152" y="158" width="106" height="36" fill="#475569" stroke="#0f172a" stroke-width="2"/>
    <!-- Zon 3, 2, 1 -->
    <line x1="164" y1="88" x2="246" y2="88" stroke="#0f172a" stroke-dasharray="4 3"/>
    <line x1="158" y1="124" x2="252" y2="124" stroke="#0f172a" stroke-dasharray="4 3"/>
    <text x="205" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Zon 3 / Zone 3</text>
    <text x="205" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Zon 2 / Zone 2</text>
    <text x="205" y="145" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Zon 1 / Zone 1</text>
    <!-- Salur udara panas, sanga, leburan besi -->
    <path d="M108 150 H152" stroke="#dc2626" stroke-width="2.2"/><polygon points="152,150 144,146 144,154" fill="#dc2626"/>
    <text x="16" y="148" font-size="10" font-weight="700" fill="#dc2626">Udara panas / Hot air</text>
    <path d="M302 150 H258" stroke="#dc2626" stroke-width="2.2"/><polygon points="258,150 266,146 266,154" fill="#dc2626"/>
    <text x="306" y="148" font-size="10" font-weight="700" fill="#dc2626">Udara panas</text>
    <path d="M258 170 H300" stroke="#0f172a" stroke-width="2.4"/><text x="306" y="174" font-size="10.5" font-weight="700" fill="#0f172a">Sanga / Slag</text>
    <path d="M152 184 H108" stroke="#0f172a" stroke-width="2.4"/><text x="14" y="186" font-size="10.5" font-weight="700" fill="#0f172a">Leburan besi / Molten iron</text>
    <text x="205" y="208" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 19 / Diagram 19</text>
  </svg>`;

  const SVG_T5_B2_Q5 = `<svg viewBox="0 0 420 205" class="cq-svg" role="img" aria-label="Rajah 5 Pengoksidaan etanol secara refluks">
    <rect width="420" height="205" rx="10" fill="#ffffff"/>
    <!-- Kaki retort -->
    <line x1="128" y1="24" x2="128" y2="180" stroke="#0f172a" stroke-width="3"/>
    <line x1="108" y1="180" x2="152" y2="180" stroke="#0f172a" stroke-width="3"/>
    <line x1="128" y1="56" x2="196" y2="56" stroke="#0f172a" stroke-width="2"/>
    <!-- Kondenser Liebig tegak -->
    <rect x="190" y="24" width="18" height="76" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="196" y="14" width="6" height="96" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <line x1="190" y1="84" x2="162" y2="84" stroke="#0284c7" stroke-width="2"/>
    <line x1="208" y1="36" x2="236" y2="36" stroke="#dc2626" stroke-width="2"/>
    <!-- Kelalang dasar bulat dalam kukus air -->
    <path d="M162 114 V146 H236 V114" fill="#dbeafe" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="199" cy="126" r="18" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Tungku kaki tiga + panaskan -->
    <line x1="158" y1="146" x2="240" y2="146" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="168" y1="146" x2="158" y2="180" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="230" y1="146" x2="240" y2="180" stroke="#0f172a" stroke-width="2.2"/>
    <path d="M199 178 V154" stroke="#dc2626" stroke-width="2.2"/><polygon points="199,150 194,158 204,158" fill="#dc2626"/>
    <!-- Label -->
    <text x="242" y="38" font-size="10.5" font-weight="700" fill="#dc2626">Air keluar / Water out</text>
    <text x="242" y="68" font-size="10.5" font-weight="700" fill="#0f172a">Kondenser Liebig</text>
    <text x="242" y="79" font-size="9.5" font-style="italic" fill="#475569">Liebig condenser</text>
    <text x="16" y="84" font-size="10.5" font-weight="700" fill="#0284c7">Air masuk / Water in</text>
    <text x="246" y="122" font-size="10" font-weight="700" fill="#0f172a">Etanol + Agen pengoksidaan</text>
    <text x="246" y="134" font-size="9" font-style="italic" fill="#475569">Ethanol + Oxidising agent</text>
    <text x="246" y="152" font-size="10" font-weight="700" fill="#0f172a">Kukus air / Water bath</text>
    <text x="210" y="198" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 5 / Diagram 5</text>
  </svg>`;

  const SVG_T5_B2_Q7 = `<svg viewBox="0 0 430 220" class="cq-svg" role="img" aria-label="Empat formula struktur hidrokarbon I, II, III dan IV">
    <rect width="430" height="220" rx="10" fill="#ffffff"/>
    <!-- I: Sikloheksana (tepu) -->
    <text x="22" y="24" font-size="13" font-weight="800" fill="#0f172a">I</text>
    <polygon points="105,26 140,46 140,84 105,104 70,84 70,46" fill="none" stroke="#0f172a" stroke-width="2"/>
    <text x="105" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">CH₂</text>
    <text x="155" y="48" font-size="10" font-weight="700" fill="#0f172a">CH₂</text>
    <text x="155" y="88" font-size="10" font-weight="700" fill="#0f172a">CH₂</text>
    <text x="105" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">CH₂</text>
    <text x="45" y="48" font-size="10" font-weight="700" fill="#0f172a">CH₂</text>
    <text x="45" y="88" font-size="10" font-weight="700" fill="#0f172a">CH₂</text>
    <!-- III: 2,2-dimetilpropana (tepu) -->
    <text x="234" y="24" font-size="13" font-weight="800" fill="#0f172a">III</text>
    <text x="318" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">C</text>
    <line x1="318" y1="36" x2="318" y2="54" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="318" y1="74" x2="318" y2="92" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="288" y1="64" x2="308" y2="64" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="328" y1="64" x2="348" y2="64" stroke="#0f172a" stroke-width="1.8"/>
    <text x="318" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">CH₃</text>
    <text x="318" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">CH₃</text>
    <text x="272" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">H₃C</text>
    <text x="366" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">CH₃</text>
    <!-- II: Sikloheksena (tak tepu, C=C) -->
    <text x="22" y="138" font-size="13" font-weight="800" fill="#0f172a">II</text>
    <polygon points="105,134 140,152 140,186 105,204 70,186 70,152" fill="none" stroke="#0f172a" stroke-width="2"/>
    <line x1="76" y1="156" x2="76" y2="182" stroke="#dc2626" stroke-width="2.2"/>
    <line x1="134" y1="156" x2="134" y2="182" stroke="#dc2626" stroke-width="2.2"/>
    <text x="105" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">CH₂</text>
    <text x="105" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">CH₂</text>
    <text x="52" y="173" font-size="9.5" font-weight="700" fill="#dc2626">C=C</text>
    <!-- IV: 2,3-dimetilbut-2-ena (tak tepu, C=C) -->
    <text x="234" y="138" font-size="13" font-weight="800" fill="#0f172a">IV</text>
    <text x="300" y="176" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">C</text>
    <text x="336" y="176" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">C</text>
    <line x1="308" y1="169" x2="328" y2="169" stroke="#dc2626" stroke-width="2"/>
    <line x1="308" y1="175" x2="328" y2="175" stroke="#dc2626" stroke-width="2"/>
    <line x1="292" y1="164" x2="278" y2="150" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="292" y1="180" x2="278" y2="194" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="344" y1="164" x2="358" y2="150" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="344" y1="180" x2="358" y2="194" stroke="#0f172a" stroke-width="1.6"/>
    <text x="266" y="148" font-size="10.5" font-weight="700" fill="#0f172a">H₃C</text>
    <text x="266" y="204" font-size="10.5" font-weight="700" fill="#0f172a">H₃C</text>
    <text x="362" y="148" font-size="10.5" font-weight="700" fill="#0f172a">CH₃</text>
    <text x="362" y="204" font-size="10.5" font-weight="700" fill="#0f172a">CH₃</text>
  </svg>`;

  const SVG_T5_B2_Q9 = `<svg viewBox="0 0 460 148" class="cq-svg" role="img" aria-label="Rajah 9 Carta alir tindak balas glukosa kepada etanol dan gas R">
    <rect width="460" height="148" rx="10" fill="#ffffff"/>
    <rect x="200" y="12" width="110" height="36" rx="6" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
    <text x="255" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Glukosa</text>
    <text x="255" y="41" text-anchor="middle" font-size="10" font-style="italic" fill="#475569">Glucose</text>
    <line x1="255" y1="48" x2="255" y2="74" stroke="#0f172a" stroke-width="1.8"/><polygon points="255,76 251,69 259,69" fill="#0f172a"/>
    <text x="242" y="66" font-size="11" font-weight="700" fill="#0f172a">I</text>
    <rect x="190" y="78" width="130" height="40" rx="6" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <text x="255" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Sebatian N, C₂H₆O</text>
    <text x="255" y="109" text-anchor="middle" font-size="9.5" font-style="italic" fill="#475569">Compound N, C₂H₆O</text>
    <!-- Kiri: Pembakaran -->
    <line x1="190" y1="98" x2="132" y2="98" stroke="#0f172a" stroke-width="1.8"/><polygon points="128,98 135,94 135,102" fill="#0f172a"/>
    <text x="160" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">II</text>
    <text x="156" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Pembakaran</text>
    <rect x="14" y="80" width="112" height="36" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
    <text x="70" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Air + Gas P</text>
    <text x="70" y="109" text-anchor="middle" font-size="9.5" font-style="italic" fill="#475569">Water + Gas P</text>
    <!-- Kanan: Serpihan porselin -->
    <line x1="320" y1="98" x2="372" y2="98" stroke="#0f172a" stroke-width="1.8"/><polygon points="376,98 369,94 369,102" fill="#0f172a"/>
    <text x="348" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">Serpihan porselin</text>
    <text x="348" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">III</text>
    <rect x="378" y="80" width="68" height="36" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
    <text x="412" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Gas R</text>
    <text x="412" y="109" text-anchor="middle" font-size="9.5" font-style="italic" fill="#166534">R Gas</text>
    <text x="230" y="138" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 9 / Diagram 9</text>
  </svg>`;

  const SVG_T5_B3_Q7 = `<svg viewBox="0 0 340 165" class="cq-svg" role="img" aria-label="Rajah 7 Gambar rajah aras tenaga eksotermik Mg + Pb2+">
    <rect width="340" height="165" rx="10" fill="#ffffff"/>
    <line x1="74" y1="138" x2="74" y2="30" stroke="#0f172a" stroke-width="2"/>
    <polygon points="74,24 69,33 79,33" fill="#0f172a"/>
    <text x="74" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Tenaga / Energy</text>
    <!-- Bahan tindak balas (atas) -->
    <line x1="74" y1="54" x2="188" y2="54" stroke="#0f172a" stroke-width="2.2"/>
    <text x="132" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Pb²⁺ + Mg</text>
    <!-- Anak panah turun -->
    <line x1="188" y1="54" x2="188" y2="122" stroke="#dc2626" stroke-width="2"/>
    <polygon points="188,126 183,117 193,117" fill="#dc2626"/>
    <text x="198" y="92" font-size="12.5" font-weight="800" fill="#dc2626">ΔH = −150 kJ mol⁻¹</text>
    <!-- Hasil tindak balas (bawah) -->
    <line x1="188" y1="126" x2="304" y2="126" stroke="#0f172a" stroke-width="2.2"/>
    <text x="246" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Pb + Mg²⁺</text>
    <text x="170" y="156" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 7 / Diagram 7</text>
  </svg>`;

  const SVG_T5_B3_Q9 = `<svg viewBox="0 0 340 165" class="cq-svg" role="img" aria-label="Rajah 9 Gambar rajah aras tenaga peneutralan">
    <rect width="340" height="165" rx="10" fill="#ffffff"/>
    <line x1="74" y1="138" x2="74" y2="30" stroke="#0f172a" stroke-width="2"/>
    <polygon points="74,24 69,33 79,33" fill="#0f172a"/>
    <text x="74" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Tenaga / Energy</text>
    <line x1="74" y1="54" x2="188" y2="54" stroke="#0f172a" stroke-width="2.2"/>
    <text x="132" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">H⁺ + OH⁻</text>
    <line x1="188" y1="54" x2="188" y2="122" stroke="#dc2626" stroke-width="2"/>
    <polygon points="188,126 183,117 193,117" fill="#dc2626"/>
    <text x="198" y="92" font-size="12.5" font-weight="800" fill="#dc2626">ΔH = −57 kJ mol⁻¹</text>
    <line x1="188" y1="126" x2="296" y2="126" stroke="#0f172a" stroke-width="2.2"/>
    <text x="242" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">H₂O</text>
    <text x="170" y="156" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 9 / Diagram 9</text>
  </svg>`;

  const SVG_T5_B4_Q2 = `<svg viewBox="0 0 360 155" class="cq-svg" role="img" aria-label="Rajah 2 Struktur polimer termoset dengan banyak rangkai silang">
    <rect width="360" height="155" rx="10" fill="#ffffff"/>
    <!-- 4 rantai polimer mengufuk -->
    <g stroke="#334155" stroke-width="5" stroke-linecap="round">
      <line x1="48" y1="30" x2="224" y2="30"/><line x1="48" y1="62" x2="224" y2="62"/>
      <line x1="48" y1="94" x2="224" y2="94"/><line x1="48" y1="126" x2="224" y2="126"/>
    </g>
    <!-- Banyak rangkai silang kovalen kuat -->
    <g stroke="#dc2626" stroke-width="4">
      <line x1="86" y1="30" x2="86" y2="62"/><line x1="158" y1="30" x2="158" y2="62"/><line x1="204" y1="30" x2="204" y2="62"/>
      <line x1="68" y1="62" x2="68" y2="94"/><line x1="126" y1="62" x2="126" y2="94"/><line x1="184" y1="62" x2="184" y2="94"/>
      <line x1="96" y1="94" x2="96" y2="126"/><line x1="168" y1="94" x2="168" y2="126"/>
    </g>
    <line x1="168" y1="110" x2="246" y2="110" stroke="#dc2626" stroke-width="1.4"/>
    <text x="252" y="108" font-size="11.5" font-weight="700" fill="#dc2626">Rangkai silang</text>
    <text x="252" y="121" font-size="10.5" font-style="italic" fill="#dc2626">Cross-link</text>
    <text x="180" y="148" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 2 / Diagram 2</text>
  </svg>`;

  const SVG_T5_B4_Q3_OPT = [
    `<svg viewBox="0 0 180 110" class="cq-svg" role="img" aria-label="Polipropena"><rect width="180" height="110" rx="8" fill="#ffffff"/><path d="M52 18 H42 V92 H52 M124 18 H134 V92 H124" fill="none" stroke="#0f172a" stroke-width="2"/><text x="142" y="96" font-size="13" font-weight="800" fill="#0f172a">n</text><line x1="30" y1="54" x2="146" y2="54" stroke="#0f172a" stroke-width="2"/><rect x="64" y="42" width="18" height="22" fill="#ffffff"/><rect x="96" y="42" width="18" height="22" fill="#ffffff"/><text x="73" y="59" text-anchor="middle" font-size="14" font-weight="800">C</text><text x="105" y="59" text-anchor="middle" font-size="14" font-weight="800">C</text><line x1="73" y1="30" x2="73" y2="44" stroke="#0f172a" stroke-width="1.6"/><line x1="73" y1="64" x2="73" y2="78" stroke="#0f172a" stroke-width="1.6"/><line x1="105" y1="30" x2="105" y2="44" stroke="#0f172a" stroke-width="1.6"/><line x1="105" y1="64" x2="105" y2="78" stroke="#0f172a" stroke-width="1.6"/><text x="73" y="26" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="73" y="90" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="105" y="26" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="105" y="90" text-anchor="middle" font-size="12" font-weight="700">CH₃</text></svg>`,
    `<svg viewBox="0 0 180 110" class="cq-svg" role="img" aria-label="Polivinil klorida PVC"><rect width="180" height="110" rx="8" fill="#ffffff"/><path d="M52 18 H42 V92 H52 M124 18 H134 V92 H124" fill="none" stroke="#0f172a" stroke-width="2"/><text x="142" y="96" font-size="13" font-weight="800" fill="#0f172a">n</text><line x1="30" y1="54" x2="146" y2="54" stroke="#0f172a" stroke-width="2"/><rect x="64" y="42" width="18" height="22" fill="#ffffff"/><rect x="96" y="42" width="18" height="22" fill="#ffffff"/><text x="73" y="59" text-anchor="middle" font-size="14" font-weight="800">C</text><text x="105" y="59" text-anchor="middle" font-size="14" font-weight="800">C</text><line x1="73" y1="30" x2="73" y2="44" stroke="#0f172a" stroke-width="1.6"/><line x1="73" y1="64" x2="73" y2="78" stroke="#0f172a" stroke-width="1.6"/><line x1="105" y1="30" x2="105" y2="44" stroke="#0f172a" stroke-width="1.6"/><line x1="105" y1="64" x2="105" y2="78" stroke="#0f172a" stroke-width="1.6"/><text x="73" y="26" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="73" y="90" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="105" y="26" text-anchor="middle" font-size="12" font-weight="700">Cl</text><text x="105" y="90" text-anchor="middle" font-size="12" font-weight="700">H</text></svg>`,
    `<svg viewBox="0 0 180 110" class="cq-svg" role="img" aria-label="Monomer stirena"><rect width="180" height="110" rx="8" fill="#ffffff"/><polygon points="73,10 88,18 88,36 73,44 58,36 58,18" fill="none" stroke="#0f172a" stroke-width="1.8"/><circle cx="73" cy="27" r="9" fill="none" stroke="#0f172a" stroke-width="1.2"/><line x1="73" y1="44" x2="73" y2="58" stroke="#0f172a" stroke-width="1.6"/><text x="73" y="72" text-anchor="middle" font-size="14" font-weight="800">C</text><text x="110" y="72" text-anchor="middle" font-size="14" font-weight="800">C</text><line x1="82" y1="64" x2="100" y2="64" stroke="#dc2626" stroke-width="2"/><line x1="82" y1="70" x2="100" y2="70" stroke="#dc2626" stroke-width="2"/><line x1="73" y1="76" x2="73" y2="90" stroke="#0f172a" stroke-width="1.6"/><line x1="110" y1="42" x2="110" y2="58" stroke="#0f172a" stroke-width="1.6"/><line x1="110" y1="76" x2="110" y2="90" stroke="#0f172a" stroke-width="1.6"/><text x="73" y="102" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="110" y="38" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="110" y="102" text-anchor="middle" font-size="12" font-weight="700">H</text></svg>`,
    `<svg viewBox="0 0 180 110" class="cq-svg" role="img" aria-label="Polimer polistirena"><rect width="180" height="110" rx="8" fill="#ffffff"/><path d="M48 12 H38 V98 H48 M132 12 H142 V98 H132" fill="none" stroke="#0f172a" stroke-width="2"/><text x="149" y="101" font-size="13" font-weight="800" fill="#0f172a">n</text><polygon points="73,10 88,18 88,36 73,44 58,36 58,18" fill="none" stroke="#0f172a" stroke-width="1.8"/><circle cx="73" cy="27" r="9" fill="none" stroke="#0f172a" stroke-width="1.2"/><line x1="28" y1="66" x2="150" y2="66" stroke="#0f172a" stroke-width="2"/><rect x="64" y="55" width="18" height="22" fill="#ffffff"/><rect x="100" y="55" width="18" height="22" fill="#ffffff"/><text x="73" y="72" text-anchor="middle" font-size="14" font-weight="800">C</text><text x="109" y="72" text-anchor="middle" font-size="14" font-weight="800">C</text><line x1="73" y1="44" x2="73" y2="57" stroke="#0f172a" stroke-width="1.6"/><line x1="73" y1="76" x2="73" y2="88" stroke="#0f172a" stroke-width="1.6"/><line x1="109" y1="44" x2="109" y2="57" stroke="#0f172a" stroke-width="1.6"/><line x1="109" y1="76" x2="109" y2="88" stroke="#0f172a" stroke-width="1.6"/><text x="73" y="100" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="109" y="40" text-anchor="middle" font-size="12" font-weight="700">H</text><text x="109" y="100" text-anchor="middle" font-size="12" font-weight="700">H</text></svg>`
  ];

  const SVG_T5_B4_Q4 = `<svg viewBox="0 0 440 105" class="cq-svg" role="img" aria-label="Rajah 4 Struktur polimer nilon">
    <rect width="440" height="105" rx="10" fill="#ffffff"/>
    <path d="M36 16 H26 V84 H36 M398 16 H408 V84 H398" fill="none" stroke="#0f172a" stroke-width="2"/>
    <text x="415" y="88" font-size="14" font-weight="800" fill="#0f172a">n</text>
    <text x="217" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">—NH—(CH₂)₆—NH—C(=O)—(CH₂)₈—C(=O)—</text>
    <text x="217" y="76" text-anchor="middle" font-size="10.5" fill="#0284c7">Ikatan amida (—CONH—) / Amide linkage</text>
    <text x="217" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 4 / Diagram 4</text>
  </svg>`;

  const SVG_T5_B4_Q7 = `<svg viewBox="0 0 300 120" class="cq-svg" role="img" aria-label="Rajah 7 Formula struktur isoprena 2-metilbut-1,3-diena">
    <rect width="300" height="120" rx="10" fill="#ffffff"/>
    <text x="150" y="60" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">CH₂ = C — CH = CH₂</text>
    <line x1="115" y1="66" x2="115" y2="82" stroke="#dc2626" stroke-width="2"/>
    <text x="115" y="96" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">CH₃</text>
    <text x="150" y="114" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 7 / Diagram 7</text>
  </svg>`;

  const SVG_T5_B4_Q8 = `<svg viewBox="0 0 460 155" class="cq-svg" role="img" aria-label="Rajah 8 Getah P tak tervulkan vs Getah Q tervulkan">
    <rect width="460" height="155" rx="10" fill="#ffffff"/>
    <!-- Getah P -->
    <text x="112" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">~CH₂—C(CH₃)=CH—CH₂~</text>
    <text x="112" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">~CH₂—C(CH₃)=CH—CH₂~</text>
    <text x="112" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">Getah P / Rubber P</text>
    <line x1="226" y1="18" x2="226" y2="132" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <!-- Getah Q (rangkai silang sulfur) -->
    <text x="344" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">~CH₂—C(CH₃)—CH—CH₂~</text>
    <text x="344" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">~CH₂—C(CH₃)—CH—CH₂~</text>
    <g stroke="#d97706" stroke-width="2.2">
      <line x1="316" y1="48" x2="316" y2="90"/><line x1="364" y1="48" x2="364" y2="90"/>
    </g>
    <rect x="307" y="56" width="18" height="26" fill="#fef3c7" rx="3"/><text x="316" y="73" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">S-S</text>
    <rect x="355" y="56" width="18" height="26" fill="#fef3c7" rx="3"/><text x="364" y="73" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">S-S</text>
    <text x="344" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">Getah Q / Rubber Q</text>
    <text x="230" y="149" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 8 / Diagram 8</text>
  </svg>`;

  const SVG_T5_B4_Q10 = `<svg viewBox="0 0 380 125" class="cq-svg" role="img" aria-label="Rajah 10 Formula struktur paip PVC">
    <rect width="380" height="125" rx="10" fill="#ffffff"/>
    <ellipse cx="145" cy="54" rx="110" ry="38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <text x="145" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">—CH₂—CH(Cl)—CH₂—CH(Cl)—</text>
    <text x="145" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">Sebatian Z (PVC)</text>
    <!-- Paip air ringkas -->
    <path d="M262 72 H330 Q342 72 342 84 V98 H326 V86 H262 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="304" y="54" width="10" height="18" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="292" y1="54" x2="326" y2="54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    <text x="190" y="116" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 10 / Diagram 10</text>
  </svg>`;

  const SVG_T5_B5_Q2 = `<svg viewBox="0 0 430 110" class="cq-svg" role="img" aria-label="Rajah 2 Formula struktur asid lemak tak tepu">
    <rect width="430" height="110" rx="10" fill="#ffffff"/>
    <rect x="18" y="20" width="84" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
    <text x="215" y="52" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">HO—C(=O)—(CH₂)₄—CH=CH—CH₂—CH=CH—(CH₂)₅—CH₃</text>
    <text x="60" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">—COOH</text>
    <text x="215" y="102" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 2 / Diagram 2</text>
  </svg>`;

  window.MIP2025_OBJ.push(
    /* ==================== MODUL 9 — T5 BAB 1 (9.0): KESEIMBANGAN REDOKS (20 SOALAN) ==================== */
    {
      id: "mip25-t5-b1-01",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S1",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Rajah 1 menunjukkan formula kimia bagi satu sebatian plumbum. Apakah nama IUPAC dan nombor pengoksidaan bagi unsur plumbum dalam sebatian itu?§§Diagram 1 shows the chemical formula of a lead compound. What is the IUPAC name and oxidation number of lead in the compound?",
      svg: SVG_T5_B1_Q1,
      optionTableHeaders: ["Nama sebatian§§Name of compound", "Nombor pengoksidaan Pb§§Oxidation number of Pb"],
      optionTableRows: [
        ["Plumbum oksida§§Lead oxide", "+4"],
        ["Plumbum(IV) oksida§§Lead(IV) oxide", "+4"],
        ["Plumbum(II) oksida§§Lead(II) oxide", "+2"],
        ["Plumbum(I) oksida§§Lead(I) oxide", "+1"]
      ],
      options: [
        "Plumbum oksida, +4§§Lead oxide, +4",
        "Plumbum(IV) oksida, +4§§Lead(IV) oxide, +4",
        "Plumbum(II) oksida, +2§§Lead(II) oxide, +2",
        "Plumbum(I) oksida, +1§§Lead(I) oxide, +1"
      ],
      correctIndex: 1,
      explanation: "Dalam PbO₂: x + 2(−2) = 0 → x = +4. Nama IUPAC menyertakan angka Roman nombor pengoksidaan: Plumbum(IV) oksida. [Nota Audit: Salah cetak PDF asal 'Pb₂O' dan 'kuprum' telah dibetulkan kepada 'PbO₂' dan 'plumbum'.]§§In PbO₂: x + 2(−2) = 0 → x = +4. IUPAC name includes Roman numeral: Lead(IV) oxide. [Audit Note: Original PDF typos 'Pb₂O' and 'copper' were corrected to 'PbO₂' and 'lead'.]"
    },
    {
      id: "mip25-t5-b1-02",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S2",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Persamaan berikut mewakili satu tindak balas redoks: H₂S(g) + Cl₂(g) → S(p) + 2HCl(g). Antara berikut, pasangan manakah yang sepadan dengan tindak balasnya?§§The equation represents a redox reaction: H₂S(g) + Cl₂(g) → S(s) + 2HCl(g). Which pair correctly matches the reactants?",
      optionTableHeaders: ["H₂S", "Cl₂"],
      optionTableRows: [
        ["Mengalami pengoksidaan§§Undergoes oxidation", "Mengalami penurunan§§Undergoes reduction"],
        ["Agen pengoksidaan§§Oxidising agent", "Agen penurunan§§Reducing agent"],
        ["Mengalami penurunan§§Undergoes reduction", "Agen pengoksidaan§§Oxidising agent"],
        ["Agen penurunan§§Reducing agent", "Mengalami pengoksidaan§§Undergoes oxidation"]
      ],
      options: [
        "H₂S: Mengalami pengoksidaan | Cl₂: Mengalami penurunan§§H₂S: Undergoes oxidation | Cl₂: Undergoes reduction",
        "H₂S: Agen pengoksidaan | Cl₂: Agen penurunan§§H₂S: Oxidising agent | Cl₂: Reducing agent",
        "H₂S: Mengalami penurunan | Cl₂: Agen pengoksidaan§§H₂S: Undergoes reduction | Cl₂: Oxidising agent",
        "H₂S: Agen penurunan | Cl₂: Mengalami pengoksidaan§§H₂S: Reducing agent | Cl₂: Undergoes oxidation"
      ],
      correctIndex: 0,
      explanation: "H₂S kehilangan hidrogen (nombor pengoksidaan S naik −2 → 0) maka H₂S mengalami pengoksidaan (agen penurunan). Cl₂ menerima hidrogen (Cl turun 0 → −1) maka Cl₂ mengalami penurunan (agen pengoksidaan).§§H₂S loses hydrogen (S increases −2 → 0), so H₂S undergoes oxidation. Cl₂ gains hydrogen (Cl decreases 0 → −1), so Cl₂ undergoes reduction."
    },
    {
      id: "mip25-t5-b1-03",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S3",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Rajah 3 menunjukkan susunan radas tiub-U bagi tindak balas antara kalium manganat(VII) berasid dengan larutan ferum(II) sulfat.§§Diagram 3 shows the U-tube set-up for the reaction between acidified potassium manganate(VII) and iron(II) sulphate solution.",
      svg: SVG_T5_B1_Q3,
      questionAfter: "Apakah perubahan warna bagi kedua-dua larutan itu?§§What are the colour changes of both solutions?",
      optionTableHeaders: ["Larutan FeSO₄§§Iron(II) sulphate", "KMnO₄ berasid§§Acidified KMnO₄"],
      optionTableRows: [
        ["Hijau kepada perang§§Green to brown", "Ungu kepada tidak berwarna§§Purple to colourless"],
        ["Perang kepada hijau§§Brown to green", "Ungu kepada tidak berwarna§§Purple to colourless"],
        ["Perang kepada hijau§§Brown to green", "Jingga kepada hijau§§Orange to green"],
        ["Hijau kepada perang§§Green to brown", "Jingga kepada hijau§§Orange to green"]
      ],
      options: [
        "FeSO₄: Hijau → perang | KMnO₄: Ungu → tidak berwarna§§FeSO₄: Green → brown | KMnO₄: Purple → colourless",
        "FeSO₄: Perang → hijau | KMnO₄: Ungu → tidak berwarna§§FeSO₄: Brown → green | KMnO₄: Purple → colourless",
        "FeSO₄: Perang → hijau | KMnO₄: Jingga → hijau§§FeSO₄: Brown → green | KMnO₄: Orange → green",
        "FeSO₄: Hijau → perang | KMnO₄: Jingga → hijau§§FeSO₄: Green → brown | KMnO₄: Orange → green"
      ],
      correctIndex: 0,
      explanation: "Ion Fe²⁺ (hijau) dioksidakan kepada ion Fe³⁺ (perang). Ion MnO₄⁻ (ungu) diturunkan kepada ion Mn²⁺ (tidak berwarna).§§Fe²⁺ ions (green) are oxidised to Fe³⁺ ions (brown). MnO₄⁻ ions (purple) are reduced to Mn²⁺ ions (colourless)."
    },
    {
      id: "mip25-t5-b1-04",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S4",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Larutan ion Fe³⁺ boleh ditukarkan kepada ion Fe²⁺ dengan mencampurkan serbuk zink. Bahan manakah yang dapat menggantikan serbuk zink?§§Fe³⁺ ions in solution can be converted to Fe²⁺ ions by adding zinc powder. Which substance can replace zinc powder?",
      options: [
        "Air bromin§§Bromine water",
        "Larutan kalium heksasianoferat(II)§§Potassium hexacyanoferrate(II) solution",
        "Larutan kalium iodida§§Potassium iodide solution",
        "Larutan kalium manganat(VII) berasid§§Acidified potassium manganate(VII) solution"
      ],
      correctIndex: 2,
      explanation: "Penukaran Fe³⁺ → Fe²⁺ ialah penurunan yang memerlukan agen penurunan. Ion iodida (I⁻) daripada larutan kalium iodida ialah agen penurunan (2I⁻ → I₂ + 2e⁻).§§Conversion of Fe³⁺ → Fe²⁺ is reduction requiring a reducing agent. Iodide ions (I⁻) from potassium iodide act as a reducing agent (2I⁻ → I₂ + 2e⁻)."
    },
    {
      id: "mip25-t5-b1-05",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S5",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Satu tindak balas redoks diwakili oleh: X₂(ak) + 2KBr(ak) → 2KX(ak) + Br₂(ak). Unsur X berada dalam Kumpulan 17. Apakah yang diperhatikan jika X₂ digantikan dengan iodin (I₂)?§§A redox reaction is represented by: X₂(aq) + 2KBr(aq) → 2KX(aq) + Br₂(aq). Element X is in Group 17. What is observed if X₂ is replaced with iodine (I₂)?",
      options: [
        "Gas perang terhasil.§§Brown gas is produced.",
        "Tiada perubahan dapat diperhatikan.§§No change is observed.",
        "Larutan tidak berwarna terhasil.§§Colourless solution is produced.",
        "Warna perang larutan iodin dinyahwarnakan.§§Brown colour of iodine solution is decolourised."
      ],
      correctIndex: 1,
      explanation: "Iodin (I₂) ialah agen pengoksidaan lebih lemah daripada bromin (Br₂), maka iodin tidak dapat menyesarkan ion bromida (Br⁻) daripada larutan KBr — tiada perubahan berlaku.§§Iodine (I₂) is a weaker oxidising agent than bromine (Br₂), so iodine cannot displace bromide ions (Br⁻) from KBr — no change occurs."
    },
    {
      id: "mip25-t5-b1-06",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S6",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Rajah 6 menunjukkan susunan radas bagi satu sel kimia ringkas.§§Diagram 6 shows the apparatus set-up of a simple chemical cell.",
      svg: SVG_T5_B1_Q6,
      questionAfter: "Apakah pengubahsuaian yang perlu dilakukan supaya voltmeter memberikan bacaan yang lebih tinggi?§§What modification should be made so that the voltmeter gives a higher reading?",
      options: [
        "Gantikan zink dengan logam yang mempunyai nilai E° lebih negatif (cth: magnesium).§§Replace zinc with a metal that has a more negative E° value (e.g. magnesium).",
        "Gunakan kepingan logam yang lebih lebar.§§Use wider metal plates.",
        "Gantikan zink dengan elektrod karbon.§§Replace zinc with a carbon electrode.",
        "Gunakan larutan aluminium sulfat sebagai elektrolit.§§Use aluminium sulphate solution as electrolyte."
      ],
      correctIndex: 0,
      explanation: "Voltan sel (E°sel = E°katod − E°anod) meningkat apabila perbezaan nilai E° antara kedua-dua elektrod lebih besar. Menggantikan Zn (−0.76 V) dengan Mg (−2.38 V) meningkatkan E°sel daripada 1.10 V kepada 2.72 V.§§Cell voltage (E°cell = E°cathode − E°anode) increases when the difference in E° between the two electrodes is larger. Replacing Zn (−0.76 V) with Mg (−2.38 V) increases E°cell from 1.10 V to 2.72 V."
    },
    {
      id: "mip25-t5-b1-07",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S7",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Antara logam berikut, yang manakah ialah agen penurunan yang paling baik?§§Which of the following metals is the best reducing agent?",
      options: [
        "Plumbum§§Lead",
        "Zink§§Zinc",
        "Kuprum§§Copper",
        "Argentum§§Silver"
      ],
      correctIndex: 1,
      explanation: "Semakin negatif nilai E° logam, semakin mudah atom logam melepaskan elektron dan semakin kuat ia sebagai agen penurunan. Zn (−0.76 V) paling negatif berbanding Pb (−0.13 V), Cu (+0.34 V) dan Ag (+0.80 V).§§The more negative the E° value, the more easily the metal donates electrons and the stronger it is as a reducing agent. Zn (−0.76 V) is the most negative among Pb, Cu and Ag."
    },
    {
      id: "mip25-t5-b1-08",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S8",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Larutan ion Fe²⁺ (hijau) boleh ditukarkan kepada ion Fe³⁺ (perang) melalui tindak balas pengoksidaan. Antara berikut, bahan manakah yang sesuai ditambah ke dalam larutan FeSO₄?§§Fe²⁺ ions (green) can be converted to Fe³⁺ ions (brown) via oxidation. Which substance is suitable to add into FeSO₄ solution?",
      options: [
        "Air bromin§§Bromine water",
        "Serbuk zink§§Zinc powder",
        "Larutan kalium iodida§§Potassium iodide solution",
        "Kepingan magnesium§§Magnesium strip"
      ],
      correctIndex: 0,
      explanation: "Penukaran Fe²⁺ → Fe³⁺ ialah pengoksidaan yang memerlukan agen pengoksidaan seperti air bromin (Br₂ + 2e⁻ → 2Br⁻) atau air klorin. [Nota Audit: Soalan 8 dalam PDF asal mengulangi Soalan 4 secara identik; diolah kepada tindak balas berlawanan Fe²⁺ → Fe³⁺ supaya liputan lengkap tanpa duplikasi.]§§Converting Fe²⁺ → Fe³⁺ is oxidation requiring an oxidising agent such as bromine water. [Audit Note: Original PDF Q8 duplicated Q4 verbatim; refined to the complementary Fe²⁺ → Fe³⁺ conversion.]"
    },
    {
      id: "mip25-t5-b1-09",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S9",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Rajah 9 menunjukkan satu sel kimia Daniell dengan kepingan kuprum dan kepingan zink.§§Diagram 9 shows a Daniell chemical cell with a copper plate and a zinc plate.",
      svg: SVG_T5_B1_Q9,
      questionAfter: "Apakah setengah persamaan yang berlaku di terminal negatif sel kimia itu?§§What is the half-equation occurring at the negative terminal of the chemical cell?",
      options: [
        "Zn → Zn²⁺ + 2e⁻",
        "Zn + Cu²⁺ → Zn²⁺ + Cu",
        "Cu²⁺ + 2e⁻ → Cu",
        "Zn²⁺ + Cu → Zn + Cu²⁺"
      ],
      correctIndex: 0,
      explanation: "Zink mempunyai nilai E° lebih negatif (−0.76 V), maka zink ialah terminal negatif (anod) dan mengalami pengoksidaan: Zn → Zn²⁺ + 2e⁻.§§Zinc has the more negative E° (−0.76 V), so zinc is the negative terminal (anode) and undergoes oxidation: Zn → Zn²⁺ + 2e⁻."
    },
    {
      id: "mip25-t5-b1-10",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S10",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Rajah 10 menunjukkan kepingan kuprum direndam dalam larutan X nitrat. Selepas beberapa minit, larutan tidak berwarna bertukar menjadi biru.§§Diagram 10 shows a copper strip immersed in X nitrate solution. After a few minutes, the colourless solution turns blue.",
      svg: SVG_T5_B1_Q10,
      questionAfter: "Pernyataan manakah yang paling baik menerangkan pemerhatian tersebut?§§Which statement best explains the observation?",
      options: [
        "Ion kuprum(II), Cu²⁺ terhasil.§§Copper(II) ions, Cu²⁺ are formed.",
        "Kepekatan ion X⁺ meningkat.§§Concentration of X⁺ ions increases.",
        "Logam X kehilangan elektron.§§Metal X loses electrons.",
        "Ion kuprum(II) menerima elektron membentuk atom Cu.§§Copper(II) ions receive electrons to form Cu atoms."
      ],
      correctIndex: 0,
      explanation: "E°(Cu²⁺/Cu) = +0.34 V lebih negatif daripada E°(X⁺/X) = +0.80 V, maka kuprum dioksidakan (Cu → Cu²⁺ + 2e⁻). Pembentukan ion Cu²⁺ menjadikan larutan berwarna biru.§§E°(Cu²⁺/Cu) = +0.34 V is more negative than E°(X⁺/X) = +0.80 V, so copper is oxidised (Cu → Cu²⁺ + 2e⁻). Formation of Cu²⁺ ions turns the solution blue."
    },
    {
      id: "mip25-t5-b1-11",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S11",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Apakah maksud elektrolit?§§What is meant by an electrolyte?",
      options: [
        "Bahan yang mengalirkan arus elektrik dalam keadaan pepejal dan larutan akueus serta mengalami perubahan kimia.§§A substance that conducts electricity in solid and aqueous states and undergoes chemical changes.",
        "Bahan yang mengalirkan arus elektrik dalam keadaan pepejal atau leburan dan mengalami perubahan kimia.§§A substance that conducts electricity in solid or molten state and undergoes chemical changes.",
        "Bahan yang dapat mengalirkan arus elektrik dalam keadaan leburan atau larutan akueus dan mengalami perubahan kimia.§§A substance that can conduct electricity in molten state or aqueous solution and undergoes chemical changes.",
        "Bahan yang mengalirkan arus elektrik dalam keadaan leburan atau larutan akueus dan tidak mengalami perubahan kimia.§§A substance that conducts electricity in molten state or aqueous solution without chemical changes."
      ],
      correctIndex: 2,
      explanation: "Elektrolit ialah bahan yang dapat mengkonduksikan elektrik dalam keadaan leburan atau larutan akueus (kerana mempunyai ion-ion bebas bergerak) dan mengalami perubahan kimia (penguraian).§§An electrolyte conducts electricity in molten state or aqueous solution (due to free-moving ions) and undergoes chemical decomposition."
    },
    {
      id: "mip25-t5-b1-12",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S12",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Antara berikut, yang manakah merupakan elektrolit?§§Which of the following is an electrolyte?",
      options: [
        "Naftalena§§Naphthalene",
        "Tetraklorometana§§Tetrachloromethane",
        "Asid sulfurik akueus§§Aqueous sulphuric acid",
        "Sikloheksena§§Cyclohexene"
      ],
      correctIndex: 2,
      explanation: "Asid sulfurik akueus mengion dalam air menghasilkan ion H⁺ dan SO₄²⁻ bebas bergerak (elektrolit). Naftalena, CCl₄ dan sikloheksena ialah sebatian kovalen neutral (bukan elektrolit).§§Aqueous sulphuric acid ionises in water to produce free-moving H⁺ and SO₄²⁻ ions (electrolyte). Naphthalene, CCl₄ and cyclohexene are non-electrolytes."
    },
    {
      id: "mip25-t5-b1-13",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S13",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Hematit (Fe₂O₃) dan magnetit (Fe₃O₄) merupakan bijih galian bagi suatu logam. Apakah logam itu?§§Hematite (Fe₂O₃) and magnetite (Fe₃O₄) are ores of a metal. What is that metal?",
      options: [
        "Besi (Ferum)§§Iron",
        "Aluminium§§Aluminium",
        "Karbon§§Carbon",
        "Titanium§§Titanium"
      ],
      correctIndex: 0,
      explanation: "Hematit (Fe₂O₃) dan magnetit (Fe₃O₄) ialah bijih utama besi yang diekstrak dalam relau bagas. (Bijih aluminium ialah bauksit, Al₂O₃).§§Hematite (Fe₂O₃) and magnetite (Fe₃O₄) are major ores of iron extracted in a blast furnace. (Aluminium ore is bauxite, Al₂O₃)."
    },
    {
      id: "mip25-t5-b1-14",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S14",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Rajah 3 menunjukkan satu sel elektrolisis menggunakan elektrod karbon.§§Diagram 3 shows an electrolytic cell using carbon electrodes.",
      svg: SVG_T5_B1_Q14,
      questionAfter: "Antara sebatian berikut, yang manakah menghasilkan gas oksigen di anod?§§Which of the following produces oxygen gas at the anode?",
      options: [
        "Asid hidroklorik cair§§Dilute hydrochloric acid",
        "Leburan kalsium karbonat§§Molten calcium carbonate",
        "Larutan natrium klorida pekat§§Concentrated sodium chloride solution",
        "Tetraklorometana§§Tetrachloromethane"
      ],
      correctIndex: 0,
      explanation: "Dalam asid hidroklorik cair, ion OH⁻ (E° = +0.40 V) mempunyai nilai E° lebih negatif daripada ion Cl⁻ (+1.36 V), maka OH⁻ dipilih dinyahcas di anod menghasilkan gas O₂: 4OH⁻ → 2H₂O + O₂ + 4e⁻. (NaCl pekat menghasilkan Cl₂).§§In dilute HCl, OH⁻ (+0.40 V) has a less positive E° than Cl⁻ (+1.36 V), so OH⁻ is selectively discharged at the anode to produce O₂ gas. (Concentrated NaCl produces Cl₂)."
    },
    {
      id: "mip25-t5-b1-15",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S15",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Seorang murid ingin menyadur kunci besi dengan logam kuprum. Antara berikut, yang manakah susunan radas yang BETUL?§§A student wants to electroplate an iron key with copper metal. Which of the following is the CORRECT apparatus set-up?",
      optionSvgs: [
        makeElectroplateOptSvg(true, "Asid sulfurik", "Sulphuric acid", false),
        makeElectroplateOptSvg(false, "Larutan kuprum(II) sulfat", "CuSO₄ solution", false),
        makeElectroplateOptSvg(true, "Larutan kuprum(II) sulfat", "CuSO₄ solution", false),
        makeElectroplateOptSvg(true, "Larutan kuprum(II) sulfat", "CuSO₄ solution", true)
      ],
      options: [
        "Anod (+): Kuprum | Katod (−): Kunci besi | Elektrolit: Asid sulfurik§§Anode (+): Copper | Cathode (−): Iron key | Electrolyte: Sulphuric acid",
        "Anod (+): Kunci besi | Katod (−): Kuprum | Elektrolit: Kuprum(II) sulfat§§Anode (+): Iron key | Cathode (−): Copper | Electrolyte: Copper(II) sulphate",
        "Anod (+): Kuprum | Katod (−): Kunci besi | Elektrolit: Kuprum(II) sulfat§§Anode (+): Copper | Cathode (−): Iron key | Electrolyte: Copper(II) sulphate",
        "Anod (+): Kunci besi | Katod (−): Kuprum | Elektrolit: Kuprum(II) sulfat (terbalik)§§Anode (+): Iron key | Cathode (−): Copper | Electrolyte: Copper(II) sulphate (swapped)"
      ],
      correctIndex: 2,
      explanation: "Syarat penyaduran elektrik: (1) Logam penyadur (kuprum) di ANOD (+), (2) Objek disadur (kunci besi) di KATOD (−), (3) Elektrolit mengandungi ion logam penyadur (larutan kuprum(II) sulfat, CuSO₄). Hanya C memenuhi ketiga-tiga syarat!§§Electroplating rules: (1) Plating metal (copper) at ANODE (+), (2) Object (iron key) at CATHODE (−), (3) Electrolyte containing Cu²⁺ ions (copper(II) sulphate). Only C satisfies all three!"
    },
    {
      id: "mip25-t5-b1-16",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S16",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Antara berikut, logam manakah yang mempercepat pengaratan paku besi apabila dililit pada paku besi?§§Which metal accelerates the rusting of an iron nail when coiled around it?",
      options: [
        "Kuprum§§Copper",
        "Magnesium§§Magnesium",
        "Aluminium§§Aluminium",
        "Zink§§Zinc"
      ],
      correctIndex: 0,
      explanation: "Kuprum (E° = +0.34 V) kurang elektropositif daripada besi (−0.44 V), maka atom ferum lebih cenderung menderma elektron (teroksida) dan mempercepat pengaratan besi. Mg, Al dan Zn melambatkan/mencegah pengaratan.§§Copper (+0.34 V) is less electropositive than iron (−0.44 V), causing iron to lose electrons faster and accelerating rusting. Mg, Al and Zn protect iron."
    },
    {
      id: "mip25-t5-b1-17",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S17",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Antara logam berikut, yang manakah diekstrak daripada bijihnya menggunakan kaedah elektrolisis leburan?\nI. Aluminium\nII. Magnesium\nIII. Ferum\nIV. Zink§§Which metals are extracted from their ores using electrolysis of molten compounds?\nI. Aluminium\nII. Magnesium\nIII. Iron\nIV. Zinc",
      options: [
        "I dan II§§I and II",
        "I dan IV§§I and IV",
        "II dan III§§II and III",
        "III dan IV§§III and IV"
      ],
      correctIndex: 0,
      explanation: "Logam yang lebih reaktif daripada karbon dalam Siri Kereaktifan (K, Na, Ca, Mg, Al) diekstrak melalui elektrolisis sebatian leburan. Fe dan Zn (kurang reaktif daripada karbon) diekstrak melalui penurunan oleh karbon.§§Metals more reactive than carbon (K, Na, Ca, Mg, Al) are extracted by electrolysis of molten ores. Fe and Zn (below carbon) are extracted by reduction with carbon."
    },
    {
      id: "mip25-t5-b1-18",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S18",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Antara berikut, pernyataan manakah yang betul bagi pengaratan paku besi?§§Which statement is correct regarding the rusting of an iron nail?",
      options: [
        "Paku besi bertindak sebagai agen pengoksidaan.§§The iron nail acts as an oxidising agent.",
        "Air dan oksigen bertindak sebagai agen penurunan.§§Water and oxygen act as reducing agents.",
        "Atom ferum membebaskan elektron membentuk ion ferum(II), Fe²⁺.§§Iron atoms release electrons to form iron(II) ions, Fe²⁺.",
        "Permukaan besi di tengah titisan air menjadi terminal positif (katod).§§The iron surface at the centre of the water droplet becomes the cathode."
      ],
      correctIndex: 2,
      explanation: "Di tengah titisan air (anod / terminal negatif), atom ferum mengalami pengoksidaan: Fe(p) → Fe²⁺(ak) + 2e⁻. Di pinggir titisan air (katod), oksigen dan air mengalami penurunan.§§At the centre of the water droplet (anode / negative terminal), iron atoms undergo oxidation: Fe(s) → Fe²⁺(aq) + 2e⁻. At the edge (cathode), oxygen and water undergo reduction."
    },
    {
      id: "mip25-t5-b1-19",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S19",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Rajah 19 menunjukkan sebuah relau bagas bagi proses pengekstrakan logam besi.§§Diagram 19 shows a blast furnace for the extraction of iron.",
      svg: SVG_T5_B1_Q19,
      questionAfter: "Antara persamaan berikut, manakah merupakan persamaan kimia penurunan bijih besi yang terlibat dalam Zon 3?§§Which chemical equation represents the reduction of iron ore involved in Zone 3?",
      options: [
        "C + O₂ → CO₂",
        "C + CO₂ → 2CO",
        "CaCO₃ → CaO + CO₂",
        "2Fe₂O₃ + 3C → 4Fe + 3CO₂"
      ],
      correctIndex: 3,
      explanation: "Di Zon 3 (bahagian atas relau bagas), bijih besi (Fe₂O₃) diturunkan oleh karbon dan karbon monoksida kepada besi: 2Fe₂O₃ + 3C → 4Fe + 3CO₂ dan Fe₂O₃ + 3CO → 2Fe + 3CO₂. (Zon 1: C + O₂ → CO₂; Zon 2: C + CO₂ → 2CO).§§In Zone 3 (top of blast furnace), iron(III) oxide is reduced by carbon and carbon monoxide to iron. (Zone 1: C + O₂ → CO₂; Zone 2: C + CO₂ → 2CO)."
    },
    {
      id: "mip25-t5-b1-20",
      chapterId: "T5-B1",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M9-S20",
      slot: "MIP 2025 • Bab 1: Keseimbangan Redoks§§MIP 2025 • Ch 1: Redox Equilibrium",
      question: "Apakah maksud kakisan logam menurut buku teks Kimia KSSM?§§What is the meaning of metal corrosion according to the KSSM Chemistry textbook?",
      options: [
        "Tindak balas pengaratan sahaja di mana logam membebaskan elektron.§§A rusting reaction only where a metal releases electrons.",
        "Tindak balas pemindahan elektron tanpa pengoksidaan.§§An electron transfer reaction without oxidation.",
        "Tindak balas pengoksidaan sahaja tanpa penurunan.§§An oxidation reaction only without reduction.",
        "Tindak balas redoks di mana logam dioksidakan secara spontan apabila atom logam membebaskan elektron membentuk ion logam.§§A redox reaction where a metal is oxidised spontaneously when metal atoms release electrons to form metal ions."
      ],
      correctIndex: 3,
      explanation: "Menurut DSKP & buku teks Kimia KSSM Tingkatan 5, kakisan logam ialah TINDAK BALAS REDOKS di mana logam dioksidakan secara spontan apabila atom logam membebaskan elektron membentuk ion logam. [Nota Audit: Kunci jawapan PDF asal A tidak tepat kerana pengaratan hanyalah kakisan khusus bagi besi; jawapan tepat ialah D.]§§According to the KSSM Form 5 Chemistry textbook, metal corrosion is a REDOX reaction where a metal is oxidised spontaneously as metal atoms lose electrons to form metal ions. [Audit Note: Original PDF key A was inaccurate; true answer is D.]"
    },

    /* ==================== MODUL 10 — T5 BAB 2 (10.0): SEBATIAN KARBON (10 SOALAN) ==================== */
    {
      id: "mip25-t5-b2-01",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S1",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Petrol yang digunakan oleh kenderaan ialah suatu contoh sebatian hidrokarbon. Apakah unsur yang terkandung dalam hidrokarbon?§§Petrol used by vehicles is an example of a hydrocarbon compound. What elements are contained in a hydrocarbon?",
      options: [
        "Karbon dan hidrogen sahaja§§Carbon and hydrogen only",
        "Karbon, hidrogen dan oksigen§§Carbon, hydrogen and oxygen",
        "Karbon, hidrogen dan nitrogen§§Carbon, hydrogen and nitrogen",
        "Karbon, hidrogen, oksigen dan nitrogen§§Carbon, hydrogen, oxygen and nitrogen"
      ],
      correctIndex: 0,
      explanation: "Hidrokarbon ialah sebatian organik yang mengandungi unsur karbon dan hidrogen sahaja.§§A hydrocarbon is an organic compound containing carbon and hydrogen elements only."
    },
    {
      id: "mip25-t5-b2-02",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S2",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Kaedah manakah yang paling sesuai untuk menghasilkan etena (C₂H₄) daripada heptana (C₇H₁₆)?§§Which method is most suitable to produce ethene (C₂H₄) from heptane (C₇H₁₆)?",
      options: [
        "Penyulingan berperingkat§§Fractional distillation",
        "Pengoksidaan§§Oxidation",
        "Pemecahan ikatan ringkas§§Simple bond breaking",
        "Peretakan§§Cracking"
      ],
      correctIndex: 3,
      explanation: "Peretakan (cracking) memecahkan molekul hidrokarbon berantai panjang (C₇H₁₆) kepada molekul hidrokarbon lebih kecil termasuk alkena (C₂H₄) dan alkana (C₅H₁₂).§§Cracking breaks long-chain hydrocarbons (C₇H₁₆) into smaller molecules including alkenes (C₂H₄) and alkanes (C₅H₁₂)."
    },
    {
      id: "mip25-t5-b2-03",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S3",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Antara berikut, yang manakah BUKAN ciri suatu siri homolog?§§Which of the following is NOT a characteristic of a homologous series?",
      options: [
        "Sifat kimia yang sama.§§Same chemical properties.",
        "Formula kimia (formula molekul) yang sama.§§Same chemical (molecular) formula.",
        "Sifat fizik berubah secara beransur-ansur daripada satu ahli kepada ahli berikutnya.§§Physical properties change gradually from one member to the next.",
        "Ahli berturutan berbeza sebanyak satu kumpulan —CH₂—.§§Consecutive members differ by one —CH₂— unit."
      ],
      correctIndex: 1,
      explanation: "Ahli dalam siri homolog mempunyai FORMULA AM yang sama, BUKAN formula kimia/molekul yang sama (contoh: CH₄, C₂H₆, C₃H₈ mempunyai formula molekul berbeza).§§Members of a homologous series share the same GENERAL formula, NOT the same chemical/molecular formula."
    },
    {
      id: "mip25-t5-b2-04",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S4",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Pentanol (C₅H₁₁OH) dan asid butanoik (C₃H₇COOH) digunakan dalam penghasilan ester. Apakah nama dan formula ester yang terhasil?§§Pentanol (C₅H₁₁OH) and butanoic acid (C₃H₇COOH) are used to produce an ester. What is the name and formula of the ester formed?",
      optionTableHeaders: ["Nama ester§§Ester name", "Formula ester§§Formula of ester"],
      optionTableRows: [
        ["Pentil butanoat§§Pentyl butanoate", "C₄H₉COOC₅H₁₁"],
        ["Pentil butanoat§§Pentyl butanoate", "C₃H₇COOC₅H₁₁"],
        ["Butil pentanoat§§Butyl pentanoate", "C₃H₇COOC₄H₉"],
        ["Butil pentanoat§§Butyl pentanoate", "C₄H₉COOC₅H₁₁"]
      ],
      options: [
        "Pentil butanoat — C₄H₉COOC₅H₁₁§§Pentyl butanoate — C₄H₉COOC₅H₁₁",
        "Pentil butanoat — C₃H₇COOC₅H₁₁§§Pentyl butanoate — C₃H₇COOC₅H₁₁",
        "Butil pentanoat — C₃H₇COOC₄H₉§§Butyl pentanoate — C₃H₇COOC₄H₉",
        "Butil pentanoat — C₄H₉COOC₅H₁₁§§Butyl pentanoate — C₄H₉COOC₅H₁₁"
      ],
      correctIndex: 1,
      explanation: "Alkohol (pentanol → pentil, —C₅H₁₁) + asid karboksilik (asid butanoik → butanoat, C₃H₇COO—) menghasilkan pentil butanoat, C₃H₇COOC₅H₁₁.§§Alcohol (pentanol → pentyl, —C₅H₁₁) + carboxylic acid (butanoic acid → butanoate, C₃H₇COO—) produces pentyl butanoate, C₃H₇COOC₅H₁₁."
    },
    {
      id: "mip25-t5-b2-05",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S5",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Rajah 5 menunjukkan tindak balas pengoksidaan etanol menghasilkan asid karboksilik secara refluks.§§Diagram 5 shows the oxidation of ethanol to produce carboxylic acid under reflux.",
      svg: SVG_T5_B2_Q5,
      questionAfter: "Mengapakah kaedah refluks digunakan bagi tindak balas tersebut?§§Why is the reflux method used for this reaction?",
      options: [
        "Takat didih etanol lebih tinggi daripada takat didih air.§§The boiling point of ethanol is higher than water.",
        "Takat didih etanol lebih rendah daripada takat didih air.§§The boiling point of ethanol is lower than water.",
        "Memastikan etanol bertindak balas lengkap dengan agen pengoksidaan tanpa kehilangan wap etanol.§§To ensure ethanol reacts completely with the oxidising agent without loss of ethanol vapour.",
        "Memastikan etanol bertindak balas lengkap dengan asid karboksilik.§§To ensure ethanol reacts completely with carboxylic acid."
      ],
      correctIndex: 2,
      explanation: "Kondenser Liebig tegak mengkondensasikan wap etanol yang mudah meruap kembali ke dalam kelalang supaya etanol bertindak balas secara lengkap dengan agen pengoksidaan.§§The vertical Liebig condenser condenses volatile ethanol vapour back into the flask so ethanol reacts completely with the oxidising agent."
    },
    {
      id: "mip25-t5-b2-06",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S6",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Kebakaran besar berlaku berpunca daripada kebocoran paip gas yang mengandungi gas metana (CH₄). Apakah hasil tindak balas bagi pembakaran lengkap gas metana?§§A large fire occurred due to a leak in a gas pipeline containing methane gas (CH₄). What are the products of complete combustion of methane?",
      options: [
        "Karbon dan hidrogen§§Carbon and hydrogen",
        "Karbon dioksida dan air§§Carbon dioxide and water",
        "Karbon dioksida dan hidrogen§§Carbon dioxide and hydrogen",
        "Karbon dioksida, hidrogen dan nitrogen§§Carbon dioxide, hydrogen and nitrogen"
      ],
      correctIndex: 1,
      explanation: "Pembakaran lengkap sebarang alkana (termasuk metana) dalam oksigen berlebihan menghasilkan karbon dioksida dan air: CH₄ + 2O₂ → CO₂ + 2H₂O.§§Complete combustion of any alkane (including methane) in excess oxygen produces carbon dioxide and water: CH₄ + 2O₂ → CO₂ + 2H₂O."
    },
    {
      id: "mip25-t5-b2-07",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S7",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Antara formula struktur berikut, yang manakah merupakan sebatian hidrokarbon TEPU?§§Which of the following structural formulae represent SATURATED hydrocarbon compounds?",
      svg: SVG_T5_B2_Q7,
      options: [
        "II dan III§§II and III",
        "I dan III§§I and III",
        "III dan IV§§III and IV",
        "I dan IV§§I and IV"
      ],
      correctIndex: 1,
      explanation: "Hidrokarbon tepu hanya mempunyai ikatan kovalen tunggal C—C antara atom karbon (tiada C=C atau C≡C). Struktur I (sikloheksana) dan III (2,2-dimetilpropana) ialah hidrokarbon tepu; II dan IV mempunyai ikatan ganda dua C=C (tak tepu).§§Saturated hydrocarbons contain only C—C single covalent bonds. Structures I (cyclohexane) and III (2,2-dimethylpropane) are saturated; II and IV have C=C double bonds (unsaturated)."
    },
    {
      id: "mip25-t5-b2-08",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S8",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Sikloheksana, C₆H₁₂ merupakan contoh pelarut organik. Bahan manakah yang larut dalam sikloheksana?§§Cyclohexane, C₆H₁₂ is an example of an organic solvent. Which substance is soluble in cyclohexane?",
      options: [
        "Air§§Water",
        "Natrium klorida§§Sodium chloride",
        "Batu kapur§§Limestone",
        "Naftalena§§Naphthalene"
      ],
      correctIndex: 3,
      explanation: "Naftalena (C₁₀H₈) ialah sebatian kovalen bukan polar yang larut dalam pelarut organik seperti sikloheksana ('sejenis melarutkan sejenis'). NaCl dan CaCO₃ ialah sebatian ion.§§Naphthalene (C₁₀H₈) is a non-polar covalent compound soluble in organic solvents like cyclohexane. NaCl and CaCO₃ are ionic."
    },
    {
      id: "mip25-t5-b2-09",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S9",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Rajah 9 menunjukkan carta alir bagi tindak balas sebatian N (C₂H₆O).§§Diagram 9 shows a flow chart for the reactions of compound N (C₂H₆O).",
      svg: SVG_T5_B2_Q9,
      questionAfter: "Apakah formula am bagi gas R yang terbebas?§§What is the general formula of gas R released?",
      options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₊₁OH", "CₙH₂ₙ₊₁COOH"],
      correctIndex: 0,
      explanation: "Penapaian glukosa menghasilkan etanol (N, C₂H₅OH). Pendehidratan etanol menggunakan serpihan porselin panas menghasilkan gas etena (R, C₂H₄) yang tergolong dalam siri homolog alkena dengan formula am CₙH₂ₙ.§§Fermentation of glucose produces ethanol (N). Dehydration of ethanol over hot porcelain chips produces ethene gas (R, C₂H₄), an alkene with general formula CₙH₂ₙ."
    },
    {
      id: "mip25-t5-b2-10",
      chapterId: "T5-B2",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M10-S10",
      slot: "MIP 2025 • Bab 2: Sebatian Karbon§§MIP 2025 • Ch 2: Carbon Compounds",
      question: "Jadual 10 menunjukkan maklumat tentang dua produk sebatian karbon (tidak larut dalam air dan berbau harum buah/bunga).§§Table 10 shows information about two carbon compound products (insoluble in water and pleasant fruity/floral scent).",
      table: {
        caption: "Jadual 10 / Table 10",
        headers: ["Hasil§§Product", "Pemerhatian§§Observation"],
        rows: [
          ["Pengilat kuku jenama X§§Brand X nail polish", "Tidak boleh ditanggalkan dengan sabun dan air (tidak larut air)§§Cannot be removed with soap and water (insoluble in water)"],
          ["Lilin aromatik ros jenama Y§§Brand Y rose aromatic candle", "Ruang bilik dipenuhi bau harum ros apabila dinyalakan§§Room is filled with rose fragrance when lit"]
        ]
      },
      questionAfter: "Formula struktur manakah yang sesuai mewakili sebatian karbon tersebut?§§Which structural formula appropriately represents this carbon compound?",
      options: ["CH₃(CH₂)₁₄COOH", "CH₃COOCH₂CH₃", "CH₃COOH", "CH₃CH₂OH"],
      correctIndex: 1,
      explanation: "Ester (seperti etil etanoat, CH₃COOCH₂CH₃) bersifat tidak larut dalam air, mudah meruap, berbau harum dan digunakan sebagai pelarut pengilat kuku serta pewangi/perisa.§§Esters (such as ethyl ethanoate, CH₃COOCH₂CH₃) are insoluble in water, volatile, pleasant-smelling and used as nail polish solvents and fragrances."
    },

    /* ==================== MODUL 11 — T5 BAB 3 (11.0): TERMOKIMIA (10 SOALAN) ==================== */
    {
      id: "mip25-t5-b3-01",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S1",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Antara bahan kimia berikut, yang manakah akan merendahkan suhu apabila dilarutkan dalam air?§§Which chemical lowers the temperature when dissolved in water?",
      options: [
        "Ammonium nitrat§§Ammonium nitrate",
        "Kalium hidroksida§§Potassium hydroxide",
        "Kuprum(II) sulfat kontang§§Anhydrous copper(II) sulphate",
        "Natrium oksida§§Sodium oxide"
      ],
      correctIndex: 0,
      explanation: "Pelarutan garam ammonium (seperti NH₄NO₃, NH₄Cl) ialah tindak balas endotermik yang menyerap haba daripada air, menyebabkan suhu larutan menurun (digunakan dalam pek sejuk).§§Dissolving ammonium salts (such as NH₄NO₃, NH₄Cl) is endothermic, absorbing heat from water and lowering the temperature (used in cold packs)."
    },
    {
      id: "mip25-t5-b3-02",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S2",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Semua proses berikut membebaskan haba ke persekitaran (eksotermik), KECUALI...§§All of the following processes release heat to the surroundings (exothermic), EXCEPT...",
      options: [
        "Respirasi§§Respiration",
        "Fotosintesis§§Photosynthesis",
        "Pemendapan ais kering§§Deposition of dry ice",
        "Pembakaran§§Combustion"
      ],
      correctIndex: 1,
      explanation: "Fotosintesis ialah tindak balas endotermik kerana tumbuhan menyerap tenaga cahaya/haba daripada persekitaran untuk menukarkan CO₂ dan H₂O kepada glukosa.§§Photosynthesis is an endothermic reaction because plants absorb light/heat energy from the surroundings to convert CO₂ and H₂O into glucose."
    },
    {
      id: "mip25-t5-b3-03",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S3",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Antara berikut, yang manakah betul tentang tindak balas endotermik?§§Which of the following is correct for an endothermic reaction?",
      options: [
        "Bekas menjadi panas.§§The container becomes hotter.",
        "Suhu campuran tindak balas menurun.§§The temperature of the reaction mixture decreases.",
        "Tenaga haba dibebaskan ke persekitaran.§§Heat energy is released to the surroundings.",
        "Tenaga haba ditukar kepada tenaga kinetik.§§Heat energy is converted to kinetic energy."
      ],
      correctIndex: 1,
      explanation: "Tindak balas endotermik menyerap tenaga haba daripada persekitaran menyebabkan suhu campuran menurun dan bekas terasa sejuk.§§An endothermic reaction absorbs heat energy from the surroundings, causing the mixture's temperature to decrease and the container to feel cold."
    },
    {
      id: "mip25-t5-b3-04",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S4",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Antara pernyataan berikut, manakah benar mengenai tindak balas endotermik?§§Which statement is true about an endothermic reaction?",
      options: [
        "Jumlah kandungan tenaga bahan tindak balas lebih tinggi daripada hasil tindak balas.§§Total energy content of reactants is higher than products.",
        "Bekas menjadi semakin panas.§§The container becomes hotter.",
        "Nilai ΔH mempunyai tanda negatif.§§The value of ΔH has a negative sign.",
        "Haba diserap untuk memutuskan ikatan lebih tinggi daripada haba dibebaskan semasa membentuk ikatan baharu.§§Heat absorbed to break bonds is greater than heat released during formation of new bonds."
      ],
      correctIndex: 3,
      explanation: "Dalam tindak balas endotermik (ΔH = +), tenaga haba yang diserap untuk memecahkan ikatan bahan tindak balas melebihi tenaga haba yang dibebaskan semasa pembentukan ikatan hasil tindak balas.§§In an endothermic reaction (ΔH = +), heat absorbed during bond breaking exceeds heat released during bond formation."
    },
    {
      id: "mip25-t5-b3-05",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S5",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Murad menambahkan satu spatula serbuk ammonium nitrat ke dalam bikar berisi 50 cm³ air suling dan mendapati bikar menjadi sejuk. Pernyataan manakah menerangkan pemerhatian tersebut?§§Murad adds a spatula of ammonium nitrate powder into 50 cm³ of distilled water and the beaker becomes cold. Which explains this observation?",
      options: [
        "Tindak balas eksotermik berlaku.§§An exothermic reaction occurs.",
        "Haba diserap daripada air (persekitaran).§§Heat is absorbed from the water (surroundings).",
        "Haba diserap daripada serbuk ammonium nitrat sahaja.§§Heat is absorbed from the ammonium nitrate powder only.",
        "Haba dibebaskan ke dalam air.§§Heat is released into the water."
      ],
      correctIndex: 1,
      explanation: "Pelarutan ammonium nitrat ialah proses endotermik; tenaga haba diserap daripada air dan bikar (persekitaran) sehingga suhu turun dan bikar terasa sejuk.§§Dissolving ammonium nitrate is endothermic; heat energy is absorbed from the water and beaker so the temperature drops."
    },
    {
      id: "mip25-t5-b3-06",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S6",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Tindak balas peneutralan manakah yang menghasilkan nilai haba peneutralan paling tinggi (paling eksotermik)?§§Which neutralisation reaction produces the highest (most exothermic) heat of neutralisation?",
      options: [
        "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O",
        "H₂SO₄ + 2NH₄OH → (NH₄)₂SO₄ + 2H₂O",
        "HNO₃ + NH₄OH → NH₄NO₃ + H₂O",
        "CH₃COOH + NaOH → CH₃COONa + H₂O"
      ],
      correctIndex: 0,
      explanation: "Tindak balas antara asid kuat (H₂SO₄) dengan alkali kuat (NaOH) menghasilkan haba peneutralan tertinggi (≈ −57.3 kJ mol⁻¹) kerana kedua-duanya mengion lengkap — tiada haba diserap untuk mengionkan molekul asid/alkali lemah.§§Strong acid (H₂SO₄) + strong alkali (NaOH) yields the highest heat of neutralisation (≈ −57.3 kJ mol⁻¹) because both ionise completely."
    },
    {
      id: "mip25-t5-b3-07",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S7",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Rajah 7 mewakili gambar rajah aras tenaga bagi tindak balas antara magnesium dengan larutan plumbum(II) nitrat.§§Diagram 7 represents the energy level diagram for the reaction between magnesium and lead(II) nitrate solution.",
      svg: SVG_T5_B3_Q7,
      questionAfter: "Manakah antara pernyataan berikut TIDAK BENAR?§§Which of the following statements is INCORRECT?",
      options: [
        "Tindak balas ini ialah tindak balas eksotermik.§§This is an exothermic reaction.",
        "Tindak balas ini ialah tindak balas endotermik.§§This is an endothermic reaction.",
        "Kuantiti haba yang dibebaskan bagi 1 mol Pb disesarkan ialah 150 kJ.§§The quantity of heat released per 1 mol of Pb displaced is 150 kJ.",
        "Jumlah tenaga bahan tindak balas lebih tinggi daripada jumlah tenaga hasil tindak balas.§§Total energy of reactants is greater than total energy of products."
      ],
      correctIndex: 1,
      explanation: "Aras tenaga bahan lebih tinggi daripada hasil dan ΔH = −150 kJ mol⁻¹ (negatif) → tindak balas ialah EKSOTERMIK, maka pernyataan B (endotermik) adalah TIDAK BENAR. [Nota Audit: Teks BM pilihan D asal bercanggah dengan teks EN; telah diselaraskan supaya B satu-satunya pernyataan salah.]§§Reactants are higher in energy than products and ΔH = −150 kJ mol⁻¹ → EXOTHERMIC, so B is INCORRECT. [Audit Note: Original BM option D conflicted with EN; aligned so B is uniquely incorrect.]"
    },
    {
      id: "mip25-t5-b3-08",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S8",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Jadual 7 menunjukkan haba pembakaran bagi empat jenis alkohol.§§Table 7 shows the heat of combustion for four alcohols.",
      table: {
        caption: "Jadual 7 / Table 7",
        headers: ["Alkohol§§Alcohol", "Formula molekul§§Molecular formula", "Haba pembakaran (kJ mol⁻¹)§§Heat of combustion (kJ mol⁻¹)"],
        rows: [
          ["P", "CH₃OH", "−710"],
          ["Q", "C₂H₅OH", "−1370"],
          ["R", "C₃H₇OH", "−2020"],
          ["S", "C₄H₉OH", "−2670"]
        ]
      },
      questionAfter: "Pernyataan manakah yang menerangkan peningkatan nilai haba pembakaran daripada alkohol P ke alkohol S?§§Which statement explains the increase in heat of combustion from alcohol P to S?",
      options: [
        "Bilangan atom oksigen per molekul bertambah.§§Number of oxygen atoms per molecule increases.",
        "Bilangan atom hidrogen berkurang.§§Number of hydrogen atoms decreases.",
        "Apabila bilangan atom C & H per molekul bertambah, lebih banyak molekul CO₂ dan H₂O terbentuk dan lebih banyak haba dibebaskan.§§As C & H atoms per molecule increase, more CO₂ and H₂O molecules are formed and more heat is released.",
        "Jisim molar alkohol semakin berkurang.§§Molar mass of alcohol decreases."
      ],
      correctIndex: 2,
      explanation: "Semakin banyak atom C dan H per molekul alkohol, semakin banyak molekul CO₂ dan H₂O terhasil semasa pembakaran lengkap, maka semakin banyak tenaga haba dibebaskan apabila ikatan baharu terbentuk.§§More C and H atoms per alcohol molecule produce more CO₂ and H₂O molecules during complete combustion, releasing more heat energy."
    },
    {
      id: "mip25-t5-b3-09",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S9",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Rajah 9 menunjukkan gambar rajah aras tenaga bagi peneutralan asid nitrik dengan larutan natrium hidroksida.§§Diagram 9 shows the energy level diagram for the neutralisation of nitric acid with sodium hydroxide solution.",
      svg: SVG_T5_B3_Q9,
      questionAfter: "Hitungkan jumlah haba yang dibebaskan apabila 50 cm³ asid nitrik 2.0 mol dm⁻³ bertindak balas dengan 50 cm³ larutan natrium hidroksida 2.0 mol dm⁻³.§§Calculate the heat released when 50 cm³ of 2.0 mol dm⁻³ nitric acid reacts with 50 cm³ of 2.0 mol dm⁻³ sodium hydroxide solution.",
      options: ["57.0 kJ", "5.7 kJ", "28.5 kJ", "2.85 kJ"],
      correctIndex: 1,
      explanation: "Bilangan mol H₂O = (2.0 × 50) / 1000 = 0.10 mol. Haba dibebaskan = 0.10 mol × 57 kJ mol⁻¹ = 5.7 kJ.§§Moles of H₂O = (2.0 × 50) / 1000 = 0.10 mol. Heat released = 0.10 mol × 57 kJ mol⁻¹ = 5.7 kJ."
    },
    {
      id: "mip25-t5-b3-10",
      chapterId: "T5-B3",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M11-S10",
      slot: "MIP 2025 • Bab 3: Termokimia§§MIP 2025 • Ch 3: Thermochemistry",
      question: "Apabila 50 cm³ larutan plumbum(II) nitrat 2.0 mol dm⁻³ ditambahkan kepada 50 cm³ larutan natrium sulfat 2.0 mol dm⁻³, suhu bertambah sebanyak 10 °C. Apakah nilai haba pemendakan? [c = 4.2 J g⁻¹ °C⁻¹; ketumpatan = 1.0 g cm⁻³]§§When 50 cm³ of 2.0 mol dm⁻³ lead(II) nitrate is added to 50 cm³ of 2.0 mol dm⁻³ sodium sulphate, the temperature increases by 10 °C. What is the heat of precipitation? [c = 4.2 J g⁻¹ °C⁻¹; density = 1.0 g cm⁻³]",
      options: ["+21 kJ mol⁻¹", "+42 kJ mol⁻¹", "−21 kJ mol⁻¹", "−42 kJ mol⁻¹"],
      correctIndex: 3,
      explanation: "m = 50 + 50 = 100 g; Q = mcθ = 100 × 4.2 × 10 = 4200 J = 4.2 kJ. Mol PbSO₄ = (2.0 × 50) / 1000 = 0.10 mol. Suhu meningkat (eksotermik) → ΔH = −4.2 / 0.10 = −42 kJ mol⁻¹.§§m = 100 g; Q = 100 × 4.2 × 10 = 4.2 kJ. Moles PbSO₄ = 0.10 mol. Exothermic → ΔH = −4.2 / 0.10 = −42 kJ mol⁻¹."
    },

    /* ==================== MODUL 12 — T5 BAB 4 (12.0): POLIMER (10 SOALAN) ==================== */
    {
      id: "mip25-t5-b4-01",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S1",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Bahan yang manakah adalah polimer semula jadi?§§Which substance is a natural polymer?",
      options: [
        "Politena§§Polythene",
        "Poliisoprena (getah asli)§§Polyisoprene (natural rubber)",
        "Polipropena§§Polypropene",
        "Polivinil klorida (PVC)§§Polyvinyl chloride (PVC)"
      ],
      correctIndex: 1,
      explanation: "Poliisoprena (getah asli) ialah polimer semula jadi yang diperoleh daripada lateks pokok getah. Politena, polipropena dan PVC ialah polimer sintetik.§§Polyisoprene (natural rubber) is a natural polymer obtained from rubber tree latex. Polythene, polypropene and PVC are synthetic polymers."
    },
    {
      id: "mip25-t5-b4-02",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S2",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Rajah 2 menunjukkan struktur bagi sejenis polimer termoset dengan banyak rangkai silang.§§Diagram 2 shows the structure of a thermosetting polymer with extensive cross-links.",
      svg: SVG_T5_B4_Q2,
      questionAfter: "Antara berikut, yang manakah benar tentang polimer dalam Rajah 2?§§Which of the following is true about the polymer in Diagram 2?",
      options: [
        "Mempunyai sifat elastik yang tinggi.§§Has high elastic properties.",
        "Boleh diacu semula selepas dipanaskan.§§Can be remoulded after heating.",
        "Tidak dapat diacu semula selepas dipanaskan.§§Cannot be remoulded after heating.",
        "Dapat diregang dan kembali kepada bentuk asal.§§Can be stretched and return to its original shape."
      ],
      correctIndex: 2,
      explanation: "Polimer termoset (seperti bakelit dan melamina) mempunyai banyak rangkai silang kovalen kuat antara rantai polimer, maka ia keras, tahan haba, tidak melebur dan tidak dapat diacu semula apabila dipanaskan.§§Thermosetting polymers (e.g. bakelite, melamine) have extensive strong cross-links, so they cannot be melted or remoulded upon heating."
    },
    {
      id: "mip25-t5-b4-03",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S3",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Gelas minuman pakai buang (polistirena) bersifat ringan dan merupakan penebat haba yang baik. Antara berikut, manakah struktur POLIMER bagi gelas tersebut?§§Disposable beverage cups (polystyrene) are light and good heat insulators. Which is the POLYMER structure of the cup?",
      optionSvgs: SVG_T5_B4_Q3_OPT,
      options: [
        "Polipropena§§Polypropene",
        "Polivinil klorida (PVC)§§Polyvinyl chloride (PVC)",
        "Monomer stirena (ada C=C)§§Styrene monomer (has C=C)",
        "Polistirena (polimer)§§Polystyrene (polymer)"
      ],
      correctIndex: 3,
      explanation: "Gelas minuman penebat haba diperbuat daripada polistirena (D), dengan rantai tunggal C—C berulang dalam tanda kurung [ ]ₙ dan kumpulan fenil (gelang benzena). (C ialah monomer stirena kerana masih mempunyai C=C).§§Heat-insulating cups are made of polystyrene (D), showing repeating C—C single bonds in [ ]ₙ brackets with a benzene ring. (C is styrene monomer with C=C)."
    },
    {
      id: "mip25-t5-b4-04",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S4",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Rajah 4 merupakan struktur polimer bagi nilon. Antara berikut, yang manakah betul tentang tindak balas pempolimeran dan bahan tindak balas bagi nilon?§§Diagram 4 shows the structure of nylon polymer. Which is correct about the polymerisation reaction and reactants for nylon?",
      svg: SVG_T5_B4_Q4,
      optionTableHeaders: ["Tindak balas pempolimeran§§Polymerisation reaction", "Bahan tindak balas§§Reactants"],
      optionTableRows: [
        ["Penambahan§§Addition", "1,2-etanadiol dan asid tereftalik§§1,2-ethanediol and terephthalic acid"],
        ["Penambahan§§Addition", "1,6-heksanadiamina dan dekanadioil diklorida§§1,6-hexanediamine and decanedioyl dichloride"],
        ["Kondensasi§§Condensation", "1,2-etanadiol dan asid tereftalik§§1,2-ethanediol and terephthalic acid"],
        ["Kondensasi§§Condensation", "1,6-heksanadiamina dan dekanadioil diklorida§§1,6-hexanediamine and decanedioyl dichloride"]
      ],
      options: [
        "Penambahan : 1,2-etanadiol + asid tereftalik§§Addition : 1,2-ethanediol + terephthalic acid",
        "Penambahan : 1,6-heksanadiamina + dekanadioil diklorida§§Addition : 1,6-hexanediamine + decanedioyl dichloride",
        "Kondensasi : 1,2-etanadiol + asid tereftalik§§Condensation : 1,2-ethanediol + terephthalic acid",
        "Kondensasi : 1,6-heksanadiamina + dekanadioil diklorida§§Condensation : 1,6-hexanediamine + decanedioyl dichloride"
      ],
      correctIndex: 3,
      explanation: "Nilon ialah poliamida yang dihasilkan melalui pempolimeran kondensasi antara 1,6-heksanadiamina dengan dekanadioil diklorida (menyingkirkan HCl). (Pilihan C menghasilkan poliester terilena).§§Nylon is a polyamide formed by condensation polymerisation of 1,6-hexanediamine and decanedioyl dichloride (eliminating HCl). (C produces terylene polyester)."
    },
    {
      id: "mip25-t5-b4-05",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S5",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Antara pernyataan berikut, yang manakah menerangkan peringkat awal mekanisme penggumpalan lateks apabila asid ditambah?§§Which statement explains the initial step in the coagulation mechanism of latex when an acid is added?",
      options: [
        "Ion hidrogen, H⁺ daripada asid meneutralkan cas negatif pada membran protein zarah getah.§§Hydrogen ions, H⁺ from acid neutralise the negative charges on the protein membranes of rubber particles.",
        "Ion hidroksida daripada asid menambah cas negatif pada membran protein.§§Hydroxide ions from acid increase negative charges on protein membranes.",
        "Ion hidroksida daripada larutan ammonia meneutralkan ion hidrogen daripada asid laktik.§§Hydroxide ions from ammonia solution neutralise hydrogen ions from lactic acid.",
        "Tolakan antara zarah bercas negatif menghalang zarah getah mendekati antara satu sama lain.§§Repulsion between negatively charged particles prevents rubber particles from approaching each other."
      ],
      correctIndex: 0,
      explanation: "Apabila asid ditambah: (1) Ion H⁺ meneutralkan cas negatif pada membran protein → (2) Zarah getah berlanggar dan membran protein pecah → (3) Polimer getah bebas bergabung membentuk gumpalan lateks. (C dan D menerangkan pencegahan penggumpalan).§§When acid is added: (1) H⁺ ions neutralise negative charges on protein membranes → (2) Rubber particles collide and membranes burst → (3) Rubber polymers combine causing coagulation. (C and D explain prevention of coagulation)."
    },
    {
      id: "mip25-t5-b4-06",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S6",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Salah satu kegunaan utama getah ialah tayar kenderaan (bahan X). Apakah bahan yang ditambah ke dalam getah asli melalui proses pemvulkanan supaya lebih kuat, keras dan lebih kenyal?§§One major use of rubber is vehicle tyres (material X). What substance is added to natural rubber via vulcanisation to make it stronger, harder and more elastic?",
      options: [
        "Karbon§§Carbon",
        "Nitrogen§§Nitrogen",
        "Hidrogen§§Hydrogen",
        "Sulfur§§Sulphur"
      ],
      correctIndex: 3,
      explanation: "Pemvulkanan memanaskan getah asli bersama sulfur (atau merendam dalam disulfur diklorida, S₂Cl₂) bagi membentuk rangkai silang sulfur antara rantai polimer getah.§§Vulcanisation heats natural rubber with sulphur (or dips it in disulphur dichloride, S₂Cl₂) to form sulphur cross-links between rubber polymer chains."
    },
    {
      id: "mip25-t5-b4-07",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S7",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Rajah 7 menunjukkan formula struktur bagi monomer getah asli (isoprena).§§Diagram 7 shows the structural formula of the monomer of natural rubber (isoprene).",
      svg: SVG_T5_B4_Q7,
      questionAfter: "Apakah nama sebatian tersebut berdasarkan sistem penamaan IUPAC?§§What is the IUPAC name of this compound?",
      options: [
        "2-metilbutena§§2-methylbutene",
        "3-metilpentena§§3-methylpentene",
        "2-metilbut-1,3-diena§§2-methylbut-1,3-diene",
        "3-metilbut-1,3-diena§§3-methylbut-1,3-diene"
      ],
      correctIndex: 2,
      explanation: "Rantai terpanjang mempunyai 4 karbon (but-) dengan dua ikatan ganda dua pada C1 dan C3 (-1,3-diena) serta cabang metil pada C2 → 2-metilbut-1,3-diena.§§Longest chain has 4 carbons (but-) with two double bonds at C1 and C3 (-1,3-diene) and a methyl branch at C2 → 2-methylbut-1,3-diene."
    },
    {
      id: "mip25-t5-b4-08",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S8",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Rajah 8 menunjukkan struktur bagi getah P (tak tervulkan) dan getah Q (tervulkan).§§Diagram 8 shows the structures of rubber P (unvulcanised) and rubber Q (vulcanised).",
      svg: SVG_T5_B4_Q8,
      questionAfter: "Antara berikut, perbandingan manakah yang benar tentang sifat getah P dan getah Q?§§Which comparison is true about the properties of rubber P and rubber Q?",
      optionTableHeaders: ["Getah P§§Rubber P", "Getah Q§§Rubber Q"],
      optionTableRows: [
        ["Lembut§§Soft", "Keras dan lebih kuat§§Hard and stronger"],
        ["Kalis air§§Waterproof", "Tidak kalis air§§Not waterproof"],
        ["Kenyal§§Elastic", "Tidak kenyal§§Not elastic"],
        ["Lebih tahan pengoksidaan§§More resistant to oxidation", "Reaktif kepada bahan kimia§§Reactive to chemicals"]
      ],
      options: [
        "P: Lembut | Q: Keras dan lebih kuat§§P: Soft | Q: Hard and stronger",
        "P: Kalis air | Q: Tidak kalis air§§P: Waterproof | Q: Not waterproof",
        "P: Kenyal | Q: Tidak kenyal§§P: Elastic | Q: Not elastic",
        "P: Lebih tahan pengoksidaan | Q: Reaktif bahan kimia§§P: More oxidation resistant | Q: Reactive to chemicals"
      ],
      correctIndex: 0,
      explanation: "Getah P (tak tervulkan) bersifat lembut dan kurang tahan haba, manakala getah Q (tervulkan dengan rangkai silang sulfur) lebih keras, lebih kuat, lebih kenyal dan lebih tahan haba serta pengoksidaan.§§Unvulcanised rubber P is soft, whereas vulcanised rubber Q (with sulphur cross-links) is harder, stronger, more elastic and more resistant to heat and oxidation."
    },
    {
      id: "mip25-t5-b4-09",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S9",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Sekumpulan pelajar melawat estet getah dan mahu membawa pulang lateks dalam keadaan cecair ke makmal sekolah. Bahan manakah boleh mengelakkan penggumpalan lateks?§§A group of students want to bring liquid latex back to the school lab. Which substance prevents coagulation of latex?",
      options: [
        "Etanol§§Ethanol",
        "Natrium klorida§§Sodium chloride",
        "Asid metanoik§§Methanoic acid",
        "Larutan ammonia (ammonium hidroksida)§§Ammonia solution (ammonium hydroxide)"
      ],
      correctIndex: 3,
      explanation: "Larutan ammonia (alkali) membekalkan ion OH⁻ yang meneutralkan ion H⁺ daripada asid laktik yang dihasilkan oleh bakteria, supaya zarah getah kekal bercas negatif dan tidak tergumpal.§§Ammonia solution (alkali) supplies OH⁻ ions to neutralise H⁺ ions from lactic acid produced by bacteria, keeping rubber particles negatively charged."
    },
    {
      id: "mip25-t5-b4-10",
      chapterId: "T5-B4",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M12-S10",
      slot: "MIP 2025 • Bab 4: Polimer§§MIP 2025 • Ch 4: Polymers",
      question: "Rajah 10 menunjukkan formula struktur bagi sebatian Z (PVC) yang digunakan untuk membuat paip air.§§Diagram 10 shows the structural formula of compound Z (PVC) used to make water pipes.",
      svg: SVG_T5_B4_Q10,
      questionAfter: "Apakah kelebihan utama paip jenis ini berbanding paip logam?§§What is the main advantage of this type of pipe compared to metal pipes?",
      options: [
        "Lebih kuat dan lebih keras daripada keluli.§§Stronger and harder than steel.",
        "Tidak terkakis / tidak berkarat.§§Does not corrode / rust.",
        "Tidak mudah patah pada sebarang suhu.§§Never breaks at any temperature.",
        "Tahan terhadap tekanan amat tinggi.§§Withstands extremely high pressure."
      ],
      correctIndex: 1,
      explanation: "Paip PVC (polivinil klorida) lengai secara kimia dan tidak terkakis atau berkarat apabila bersentuhan dengan air dan bahan kimia, selain ringan dan murah.§§PVC pipes are chemically inert and do not corrode or rust in contact with water, in addition to being lightweight and inexpensive."
    },

    /* ==================== MODUL 13 — T5 BAB 5 (13.0): BAHAN KONSUMER DAN INDUSTRI (10 SOALAN) ==================== */
    {
      id: "mip25-t5-b5-01",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S1",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Lemak dan minyak dihasilkan daripada tindak balas antara asid lemak dengan gliserol. Apakah nama tindak balas tersebut?§§Fats and oils are produced from the reaction between fatty acids and glycerol. What is the name of this reaction?",
      options: [
        "Peneutralan§§Neutralisation",
        "Pengoksidaan§§Oxidation",
        "Pengesteran§§Esterification",
        "Penurunan§§Reduction"
      ],
      correctIndex: 2,
      explanation: "Lemak/minyak ialah ester semula jadi (trigliserida) yang terbentuk melalui tindak balas pengesteran antara 3 molekul asid lemak (asid karboksilik) dengan 1 molekul gliserol (alkohol).§§Fats/oils are natural esters (triglycerides) formed by esterification between 3 fatty acid molecules and 1 glycerol molecule."
    },
    {
      id: "mip25-t5-b5-02",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S2",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Rajah 2 menunjukkan formula struktur sejenis asid lemak tak tepu.§§Diagram 2 shows the structural formula of an unsaturated fatty acid.",
      svg: SVG_T5_B5_Q2,
      questionAfter: "Apakah nama kumpulan berfungsi bagi asid lemak tepu?§§What is the name of the functional group of a saturated fatty acid?",
      options: [
        "Hidroksil§§Hydroxyl",
        "Karboksil§§Carboxyl",
        "Karboksilat§§Carboxylate",
        "Hidroksida§§Hydroxide"
      ],
      correctIndex: 1,
      explanation: "Asid lemak ialah asid karboksilik berantai panjang, maka kumpulan berfungsinya ialah kumpulan karboksil (—COOH).§§Fatty acids are long-chain carboxylic acids, so their functional group is the carboxyl group (—COOH)."
    },
    {
      id: "mip25-t5-b5-03",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S3",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Apakah yang dimaksudkan dengan sabun?§§What is meant by soap?",
      options: [
        "Garam natrium bagi asid sulfonik.§§Sodium salt of sulphonic acid.",
        "Sebatian ion yang terhasil apabila ion H⁺ digantikan dengan ion logam.§§Ionic compound formed when H⁺ ions are replaced by metal ions.",
        "Garam natrium atau kalium bagi asid lemak.§§Sodium or potassium salt of fatty acids.",
        "Bahan kimia yang mengion dalam air menghasilkan ion hidrogen.§§Chemical that ionises in water to produce hydrogen ions."
      ],
      correctIndex: 2,
      explanation: "Sabun ialah garam natrium atau kalium bagi asid lemak (RCOO⁻Na⁺ / RCOO⁻K⁺). (Pilihan A ialah definisi bagi detergen).§§Soap is the sodium or potassium salt of fatty acids (RCOO⁻Na⁺ / RCOO⁻K⁺). (Option A defines detergent)."
    },
    {
      id: "mip25-t5-b5-04",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S4",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Sehelai baju putih terkena kotoran darah (kotoran berasaskan protein). Apakah bahan tambah yang perlu dimasukkan ke dalam detergen untuk menanggalkan kotoran tersebut?§§A white shirt has a blood stain (protein-based stain). Which additive should be added into detergent to remove the stain?",
      options: [
        "Agen antienapan§§Anti-suspension agent",
        "Agen pemutih§§Whitening agent",
        "Enzim biologi§§Biological enzyme",
        "Pemutih optik§§Optical whitener"
      ],
      correctIndex: 2,
      explanation: "Enzim biologi (seperti protease, amilase dan lipase) menguraikan kotoran organik berprotein seperti darah, telur dan lemak kepada molekul lebih kecil yang mudah larut dalam air.§§Biological enzymes (such as protease, amylase and lipase) break down protein-based stains like blood into smaller water-soluble molecules."
    },
    {
      id: "mip25-t5-b5-05",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S5",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Ikan kering merupakan makanan yang diawet supaya tahan lama. Apakah nama bahan tambah makanan yang lazim digunakan untuk menghasilkannya?§§Dried fish is preserved to last longer. What is the common food additive used to produce it?",
      options: [
        "Natrium nitrit§§Sodium nitrite",
        "Asid benzoik§§Benzoic acid",
        "Cuka§§Vinegar",
        "Garam biasa§§Common salt"
      ],
      correctIndex: 3,
      explanation: "Garam biasa (natrium klorida) bertindak sebagai pengawet semula jadi dalam ikan kering dengan menyingkirkan air daripada sel bakteria melalui osmosis supaya bakteria tidak dapat membiak.§§Common salt (sodium chloride) acts as a natural preservative in dried fish by drawing water out of bacterial cells via osmosis."
    },
    {
      id: "mip25-t5-b5-06",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S6",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Ramasamy mengalami halusinasi dan mendengar bisikan tidak nyata (gejala psikosis). Apakah contoh ubat moden yang mungkin dipreskripsikan oleh doktor?§§Ramasamy experiences hallucinations and unreal whispers (symptoms of psychosis). Which modern medicine might the doctor prescribe?",
      options: [
        "Aspirin§§Aspirin",
        "Klozapin§§Clozapine",
        "Antihistamin§§Antihistamine",
        "Prednisolon§§Prednisolone"
      ],
      correctIndex: 1,
      explanation: "Klozapin (serta haloperidol dan klorpromazin) ialah ubat psikotik (antipsikotik) untuk merawat penyakit mental/psikosis seperti skizofrenia. (Aspirin = analgesik; antihistamin = antialergi; prednisolon = kortikosteroid).§§Clozapine (along with haloperidol and chlorpromazine) is a psychotic medicine used to treat mental disorders/psychosis."
    },
    {
      id: "mip25-t5-b5-07",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S7",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Kosmetik dikelaskan kepada kosmetik rias, kosmetik perawatan dan pewangi. Apakah fungsi kosmetik rias?§§Cosmetics are classified into make-up cosmetics, treatment cosmetics and fragrances. What is the function of make-up cosmetics?",
      options: [
        "Memberikan haruman.§§Gives fragrance.",
        "Memekatkan produk kosmetik.§§Thickens cosmetic products.",
        "Mencantikkan wajah.§§Beautifies the face.",
        "Merawat kulit dan tubuh.§§Treats the skin and body."
      ],
      correctIndex: 2,
      explanation: "Kosmetik rias (bedak, gincu, pemerah pipi, pembayang mata) digunakan untuk mencantikkan wajah. Kosmetik perawatan merawat kulit/tubuh; pewangi memberi haruman.§§Make-up cosmetics (powder, lipstick, blusher, eyeshadow) are used to beautify the face."
    },
    {
      id: "mip25-t5-b5-08",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S8",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Jadual berikut menunjukkan maklumat bagi tiga jenis makanan yang mengandungi bahan tambah makanan X, Y dan Z.§§The table shows information about three foods containing food additives X, Y and Z.",
      table: {
        caption: "Rajah 8 / Diagram 8",
        headers: ["Nanas dalam sirap§§Pineapple in syrup", "Sos tomato§§Tomato sauce", "Aiskrim vanila§§Vanilla ice cream"],
        rows: [
          ["Sumber asli & rasa manis; kepingan nanas segar + bahan X§§Sweet taste; fresh pineapple + additive X", "Sedap & pekat/tahan lama; tomato, gula, garam, tepung jagung + bahan Y§§Thick & long-lasting; tomato, sugar, salt, cornstarch + additive Y", "Lembut & berperisa; susu, vanila, gula, pewarna + bahan Z§§Smooth & creamy; milk, vanilla, sugar, dye + additive Z"]
        ]
      },
      questionAfter: "Padanan manakah yang betul bagi jenis bahan tambah makanan X, Y dan Z?§§Which match is correct for food additives X, Y and Z?",
      optionTableHeaders: ["X", "Y", "Z"],
      optionTableRows: [
        ["Perisa / Pemanis§§Flavouring", "Pemekat§§Thickener", "Penstabil§§Stabiliser"],
        ["Pewarna§§Dye", "Pengawet§§Preservative", "Perisa§§Flavouring"],
        ["Pengantioksida§§Antioxidant", "Pengemulsi§§Emulsifier", "Pewarna§§Dye"],
        ["Pengawet§§Preservative", "Perisa§§Flavouring", "Pemekat§§Thickener"]
      ],
      options: [
        "X: Perisa | Y: Pemekat | Z: Penstabil§§X: Flavouring | Y: Thickener | Z: Stabiliser",
        "X: Pewarna | Y: Pengawet | Z: Perisa§§X: Dye | Y: Preservative | Z: Flavouring",
        "X: Pengantioksida | Y: Pengemulsi | Z: Pewarna§§X: Antioxidant | Y: Emulsifier | Z: Dye",
        "X: Pengawet | Y: Perisa | Z: Pemekat§§X: Preservative | Y: Flavouring | Z: Thickener"
      ],
      correctIndex: 0,
      explanation: "Sirap/pemanis memberi rasa manis (perisa/pemanis, X), pemekat seperti gam xantan/pektin memekatkan sos tomato (Y), dan penstabil seperti gelatin/agar-agar menjadikan tekstur aiskrim lembut dan seragam (Z).§§Flavouring/sweetener sweetens pineapple syrup (X), thickener thickens tomato sauce (Y), and stabiliser gives ice cream a smooth, uniform texture (Z)."
    },
    {
      id: "mip25-t5-b5-09",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S9",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Jadual 9 menunjukkan maklumat tentang dua jenis antimikrob P dan Q.§§Table 9 shows information about two types of antimicrobials P and Q.",
      table: {
        caption: "Jadual 9 / Table 9",
        headers: ["Ubat§§Medicine", "Penerangan§§Remarks"],
        rows: [
          ["P", "Disapu pada luka luar; tidak boleh dimakan§§Applied to external wounds; not to be ingested"],
          ["Q", "Perlu dihabiskan mengikut preskripsi supaya semua bakteria dibunuh§§Must complete full course so all bacteria are killed"]
        ]
      },
      questionAfter: "Padanan manakah yang betul mewakili P dan Q?§§Which pair correctly represents P and Q?",
      optionTableHeaders: ["P", "Q"],
      optionTableRows: [
        ["Antibiotik§§Antibiotic", "Parasetamol§§Paracetamol"],
        ["Kodeina§§Codeine", "Disinfektan§§Disinfectant"],
        ["Disinfektan§§Disinfectant", "Antiseptik§§Antiseptic"],
        ["Antiseptik§§Antiseptic", "Antibiotik§§Antibiotic"]
      ],
      options: [
        "P: Antibiotik | Q: Parasetamol§§P: Antibiotic | Q: Paracetamol",
        "P: Kodeina | Q: Disinfektan§§P: Codeine | Q: Disinfectant",
        "P: Disinfektan | Q: Antiseptik§§P: Disinfectant | Q: Antiseptic",
        "P: Antiseptik | Q: Antibiotik§§P: Antiseptic | Q: Antibiotic"
      ],
      correctIndex: 3,
      explanation: "Antiseptik (P) disapu pada bahagian luar kulit/luka (cth: iodin, hidrogen peroksida). Antibiotik (Q) dimakan/disuntik dan wajib dihabiskan untuk mengelakkan kerintangan bakteria. (Disinfektan untuk objek bukan hidup seperti lantai).§§Antiseptic (P) is applied to external wounds. Antibiotic (Q) must be completed to kill all bacteria and prevent resistance. (Disinfectant is for non-living surfaces)."
    },
    {
      id: "mip25-t5-b5-10",
      chapterId: "T5-B5",
      form: 5,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M13-S10",
      slot: "MIP 2025 • Bab 5: Bahan Konsumer & Industri§§MIP 2025 • Ch 5: Consumer & Industrial",
      question: "Grafen merupakan satu alotrop bagi karbon yang berukuran 0.1 nm dan amat penting dalam nanoteknologi. Antara berikut, yang manakah merupakan sifat fizik bagi grafen?§§Graphene is an allotrope of carbon measuring 0.1 nm and crucial in nanotechnology. Which is a physical property of graphene?",
      options: [
        "Keras dan rapuh§§Hard and brittle",
        "Legap§§Opaque",
        "Kenyal (elastik) serta kuat dan keras§§Elastic as well as strong and hard",
        "Konduktor haba yang lemah§§Poor heat conductor"
      ],
      correctIndex: 2,
      explanation: "Sifat fizik grafen: sangat kuat dan keras, lutsinar, konduktor haba dan elektrik yang sangat baik, kenyal (elastik), tidak telap, dan mempunyai rintangan elektrik amat rendah.§§Physical properties of graphene: very strong and hard, transparent, excellent conductor of heat and electricity, elastic, impermeable, and very low electrical resistance."
    }
  );
})();
