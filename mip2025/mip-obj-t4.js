/* ==========================================================================
   Mutiara ChemLab — MIP 2025 JPNT (Modul Intervensi Pembelajaran SPM 2025)
   Bank Soalan Objektif Tingkatan 4 (80 Soalan • Bab 2 hingga Bab 8)
   Lengkap dengan Rajah SVG Prosedural, Jadual & Audit Ralat Kimia KSSM
   ========================================================================== */

(function () {
  "use strict";

  window.MIP2025_OBJ = window.MIP2025_OBJ || [];

  const SVG_T4_B2_Q5 = `<svg viewBox="0 0 360 220" class="cq-svg" role="img" aria-label="Rajah 5 Struktur Atom">
    <rect width="360" height="220" rx="10" fill="#ffffff"/>
    <circle cx="175" cy="112" r="78" fill="none" stroke="#0f172a" stroke-width="2"/>
    <circle cx="175" cy="112" r="52" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="175" cy="112" r="24" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Nukleus: 3 proton (gelap) + 4 neutron (putih) -->
    <circle cx="168" cy="105" r="5.5" fill="#1e40af" stroke="#0f172a" stroke-width="1"/>
    <circle cx="182" cy="108" r="5.5" fill="#1e40af" stroke="#0f172a" stroke-width="1"/>
    <circle cx="172" cy="119" r="5.5" fill="#1e40af" stroke="#0f172a" stroke-width="1"/>
    <circle cx="177" cy="99" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="163" cy="115" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="184" cy="120" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="174" cy="128" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <!-- Elektron petala 1 (2 elektron) -->
    <circle cx="175" cy="60" r="6" fill="#0284c7" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="175" cy="164" r="6" fill="#0284c7" stroke="#0f172a" stroke-width="1.2"/>
    <!-- Elektron valens petala 2 (1 elektron - C) -->
    <circle cx="175" cy="34" r="6.5" fill="#0284c7" stroke="#0f172a" stroke-width="1.2"/>
    <!-- Garis label A, B, C, D -->
    <line x1="123" y1="100" x2="72" y2="100" stroke="#0f172a" stroke-width="1.4"/>
    <text x="58" y="105" font-size="14" font-weight="700" fill="#0f172a">A</text>
    <line x1="152" y1="126" x2="72" y2="126" stroke="#0f172a" stroke-width="1.4"/>
    <text x="58" y="131" font-size="14" font-weight="700" fill="#0f172a">B</text>
    <line x1="183" y1="34" x2="282" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="290" y="39" font-size="14" font-weight="700" fill="#0f172a">C</text>
    <line x1="182" y1="60" x2="282" y2="96" stroke="#0f172a" stroke-width="1.4"/>
    <text x="290" y="101" font-size="14" font-weight="700" fill="#0f172a">D</text>
    <text x="180" y="208" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 5 / Diagram 5</text>
  </svg>`;

  const SVG_T4_B2_Q7 = `<svg viewBox="0 0 180 110" class="cq-svg" role="img" aria-label="Perwakilan piawai isotop Uranium-238">
    <rect width="180" height="110" rx="8" fill="#ffffff"/>
    <rect x="42" y="12" width="96" height="84" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="54" y="36" font-size="17" font-weight="700" fill="#0f172a">238</text>
    <text x="54" y="84" font-size="17" font-weight="700" fill="#0f172a">92</text>
    <text x="104" y="66" text-anchor="middle" font-size="38" font-weight="800" fill="#0f172a">U</text>
  </svg>`;

  const SVG_T4_B3_Q5 = `<svg viewBox="0 0 460 200" class="cq-svg" role="img" aria-label="Rajah 4 Susunan radas formula empirik kuprum(II) oksida">
    <rect width="460" height="200" rx="10" fill="#ffffff"/>
    <!-- Tabung didih kiri (air) -->
    <rect x="92" y="54" width="28" height="96" rx="12" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="92" y="54" width="28" height="44" fill="#ffffff" stroke="none"/>
    <path d="M92 54 V138 A14 14 0 0 0 120 138 V54" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="90" y="50" width="32" height="14" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Tabung didih kanan (Zn + HCl) -->
    <rect x="304" y="54" width="28" height="96" rx="12" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="304" y="54" width="28" height="46" fill="#ffffff" stroke="none"/>
    <path d="M304 54 V138 A14 14 0 0 0 332 138 V54" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="302" y="50" width="32" height="14" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <g fill="#64748b"><circle cx="312" cy="142" r="3"/><circle cx="320" cy="144" r="3"/><circle cx="316" cy="136" r="3"/><circle cx="324" cy="138" r="2.5"/></g>
    <!-- Tiub pembakaran mengufuk -->
    <path d="M106 118 V32 H318 V74" fill="none" stroke="#0f172a" stroke-width="5"/>
    <path d="M106 118 V32 H318 V74" fill="none" stroke="#ffffff" stroke-width="2.5"/>
    <!-- Serbuk CuO -->
    <ellipse cx="212" cy="34" rx="14" ry="4.5" fill="#1e293b"/>
    <!-- Pelita etanol + bongkah kayu -->
    <rect x="172" y="84" width="80" height="66" rx="4" fill="#92400e" stroke="#0f172a" stroke-width="1.6"/>
    <ellipse cx="212" cy="72" rx="18" ry="12" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M212 60 Q206 48 212 40 Q218 48 212 60 Z" fill="#f97316" stroke="#ea580c" stroke-width="1"/>
    <!-- Label -->
    <line x1="218" y1="30" x2="296" y2="18" stroke="#0f172a" stroke-width="1.1"/>
    <text x="300" y="18" font-size="11" font-weight="700" fill="#0f172a">Serbuk kuprum(II) oksida</text>
    <text x="300" y="30" font-size="10" font-style="italic" fill="#475569">Copper(II) oxide powder</text>
    <line x1="194" y1="68" x2="78" y2="48" stroke="#0f172a" stroke-width="1.1"/>
    <text x="12" y="45" font-size="11" font-weight="700" fill="#0f172a">Etanol / Ethanol</text>
    <line x1="92" y1="118" x2="64" y2="118" stroke="#0f172a" stroke-width="1.1"/>
    <text x="16" y="118" font-size="11" font-weight="700" fill="#0f172a">Air / Water</text>
    <line x1="332" y1="114" x2="358" y2="114" stroke="#0f172a" stroke-width="1.1"/>
    <text x="362" y="112" font-size="10.5" font-weight="700" fill="#0f172a">Asid hidroklorik</text>
    <text x="362" y="123" font-size="9.5" font-style="italic" fill="#475569">Hydrochloric acid</text>
    <line x1="330" y1="142" x2="358" y2="146" stroke="#0f172a" stroke-width="1.1"/>
    <text x="362" y="146" font-size="10.5" font-weight="700" fill="#0f172a">Ketulan zink</text>
    <text x="362" y="157" font-size="9.5" font-style="italic" fill="#475569">Zinc granules</text>
    <text x="230" y="186" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 4 / Diagram 4</text>
  </svg>`;

  const SVG_T4_B3_Q6 = `<svg viewBox="0 0 360 190" class="cq-svg" role="img" aria-label="Rajah 5 Susunan radas formula empirik magnesium oksida">
    <rect width="360" height="190" rx="10" fill="#ffffff"/>
    <!-- Tungku kaki tiga -->
    <line x1="142" y1="86" x2="218" y2="86" stroke="#0f172a" stroke-width="3"/>
    <line x1="154" y1="86" x2="140" y2="162" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="206" y1="86" x2="220" y2="162" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Mangkuk pijar + penutup -->
    <path d="M156 50 L164 84 H196 L204 50 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <ellipse cx="180" cy="48" rx="26" ry="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="180" cy="42" r="3" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <!-- Pita magnesium bergulung -->
    <path d="M168 78 Q174 68 180 78 Q186 68 192 78" fill="none" stroke="#475569" stroke-width="2.2"/>
    <!-- Penunu Bunsen -->
    <rect x="176" y="114" width="8" height="40" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="166" y="154" width="28" height="8" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M180 114 Q173 100 180 88 Q187 100 180 114 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>
    <!-- Label -->
    <line x1="198" y1="44" x2="246" y2="34" stroke="#0f172a" stroke-width="1.2"/>
    <text x="252" y="34" font-size="11" font-weight="700" fill="#0f172a">Penutup / Lid</text>
    <line x1="201" y1="68" x2="246" y2="68" stroke="#0f172a" stroke-width="1.2"/>
    <text x="252" y="68" font-size="11" font-weight="700" fill="#0f172a">Mangkuk pijar</text>
    <text x="252" y="80" font-size="10" font-style="italic" fill="#475569">Crucible</text>
    <line x1="170" y1="74" x2="112" y2="68" stroke="#0f172a" stroke-width="1.2"/>
    <text x="18" y="66" font-size="11" font-weight="700" fill="#0f172a">Pita magnesium</text>
    <text x="18" y="78" font-size="10" font-style="italic" fill="#475569">Magnesium ribbon</text>
    <text x="180" y="182" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 5 / Diagram 5</text>
  </svg>`;

  const SVG_T4_B4_Q7 = `<svg viewBox="0 0 460 190" class="cq-svg" role="img" aria-label="Rajah 7 Tindak balas unsur Kumpulan 17 dengan wul besi">
    <rect width="460" height="190" rx="10" fill="#ffffff"/>
    <!-- Tiub pembakaran -->
    <rect x="115" y="64" width="160" height="24" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="108" y="62" width="14" height="28" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <rect x="266" y="62" width="14" height="28" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Wul besi -->
    <path d="M170 76 Q178 66 186 76 Q194 66 202 76 Q210 68 216 78 Q195 85 170 76 Z" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
    <!-- Gas klorin masuk -->
    <path d="M72 76 H104" stroke="#0284c7" stroke-width="2.2"/>
    <polygon points="104,76 96,72 96,80" fill="#0284c7"/>
    <!-- Penunu Bunsen -->
    <rect x="190" y="114" width="8" height="36" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
    <rect x="176" y="150" width="36" height="8" rx="2" fill="#475569"/>
    <path d="M194 114 Q187 100 194 90 Q201 100 194 114 Z" fill="#f97316"/>
    <!-- Salur penghantar ke bikar NaOH -->
    <path d="M280 76 H328 V138" fill="none" stroke="#0f172a" stroke-width="3.5"/>
    <path d="M280 76 H328 V138" fill="none" stroke="#ffffff" stroke-width="1.5"/>
    <path d="M304 102 V154 H352 V102" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="304" y1="118" x2="352" y2="118" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3"/>
    <!-- Label -->
    <text x="12" y="72" font-size="11" font-weight="700" fill="#0f172a">Gas klorin</text>
    <text x="12" y="84" font-size="10" font-style="italic" fill="#475569">Chlorine gas</text>
    <line x1="194" y1="68" x2="194" y2="38" stroke="#0f172a" stroke-width="1.1"/>
    <text x="194" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Wul besi</text>
    <text x="194" y="35" text-anchor="middle" font-size="10" font-style="italic" fill="#475569">Iron wool</text>
    <line x1="352" y1="130" x2="366" y2="130" stroke="#0f172a" stroke-width="1.1"/>
    <text x="370" y="122" font-size="10.5" font-weight="700" fill="#0f172a">Larutan NaOH</text>
    <text x="370" y="134" font-size="9.5" font-style="italic" fill="#475569">Sodium hydroxide</text>
    <text x="370" y="144" font-size="9.5" font-style="italic" fill="#475569">solution</text>
    <text x="230" y="180" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 7 / Diagram 7</text>
  </svg>`;

  const SVG_T4_B4_Q8 = `<svg viewBox="0 0 460 190" class="cq-svg" role="img" aria-label="Rajah 8 Ujian sifat oksida X">
    <rect width="460" height="190" rx="10" fill="#ffffff"/>
    <rect x="14" y="10" width="432" height="156" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="250" y1="10" x2="250" y2="166" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="14" y1="38" x2="446" y2="38" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="14" y1="102" x2="446" y2="102" stroke="#0f172a" stroke-width="1.4"/>
    <text x="132" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Susunan radas / Apparatus</text>
    <text x="348" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Pemerhatian / Observation</text>
    <!-- Tabung uji 1 -->
    <path d="M54 44 V86 A10 10 0 0 0 74 86 V44" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="55" y="44" width="18" height="18" fill="#ffffff"/>
    <circle cx="64" cy="88" r="4" fill="#0f172a"/>
    <text x="90" y="64" font-size="10.5" font-weight="700" fill="#0f172a">Asid nitrik / Nitric acid</text>
    <text x="90" y="88" font-size="10.5" font-weight="700" fill="#0f172a">Oksida X / Oxide X</text>
    <text x="348" y="68" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0f172a">Tiada perubahan</text>
    <text x="348" y="83" text-anchor="middle" font-size="10.5" font-style="italic" fill="#475569">No change</text>
    <!-- Tabung uji 2 -->
    <path d="M54 108 V150 A10 10 0 0 0 74 150 V108" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="55" y="108" width="18" height="18" fill="#ffffff"/>
    <circle cx="64" cy="152" r="4" fill="#0f172a"/>
    <text x="90" y="128" font-size="10.5" font-weight="700" fill="#0f172a">NaOH(ak) / NaOH(aq)</text>
    <text x="90" y="152" font-size="10.5" font-weight="700" fill="#0f172a">Oksida X / Oxide X</text>
    <text x="348" y="124" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Pepejal putih larut menjadi</text>
    <text x="348" y="138" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">larutan tidak berwarna</text>
    <text x="348" y="152" text-anchor="middle" font-size="10" font-style="italic" fill="#475569">White solid dissolves (colourless)</text>
    <text x="230" y="182" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 8 / Diagram 8</text>
  </svg>`;

  const SVG_T4_B5_Q2 = `<svg viewBox="0 0 440 165" class="cq-svg" role="img" aria-label="Rajah 2 Susunan elektron sebatian ion Q2R">
    <rect width="440" height="165" rx="10" fill="#ffffff"/>
    <!-- Ion Q+ kiri -->
    <path d="M36 22 H24 V134 H36 M112 22 H124 V134 H112" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="128" y="28" font-size="14" font-weight="800" fill="#dc2626">+</text>
    <circle cx="74" cy="78" r="38" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="74" cy="78" r="22" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="74" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">Q</text>
    <g fill="#0f172a">
      <circle cx="74" cy="56" r="3"/><circle cx="74" cy="100" r="3"/>
      <circle cx="70" cy="40" r="3"/><circle cx="78" cy="40" r="3"/>
      <circle cx="70" cy="116" r="3"/><circle cx="78" cy="116" r="3"/>
      <circle cx="36" cy="74" r="3"/><circle cx="36" cy="82" r="3"/>
      <circle cx="112" cy="74" r="3"/><circle cx="112" cy="82" r="3"/>
    </g>
    <!-- Ion R2- tengah -->
    <path d="M174 22 H162 V134 H174 M252 22 H264 V134 H252" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="268" y="28" font-size="13" font-weight="800" fill="#2563eb">2−</text>
    <circle cx="213" cy="78" r="38" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="213" cy="78" r="22" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="213" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">R</text>
    <g font-size="12" font-weight="800" fill="#0284c7" text-anchor="middle">
      <text x="213" y="60">×</text><text x="213" y="104">×</text>
      <text x="209" y="44">×</text><text x="209" y="120">×</text>
      <text x="175" y="78">×</text><text x="175" y="88">×</text>
      <text x="251" y="78">×</text><text x="251" y="88">×</text>
    </g>
    <g fill="#0f172a"><circle cx="218" cy="40" r="3.2"/><circle cx="218" cy="116" r="3.2"/></g>
    <!-- Ion Q+ kanan -->
    <path d="M316 22 H304 V134 H316 M392 22 H404 V134 H392" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="408" y="28" font-size="14" font-weight="800" fill="#dc2626">+</text>
    <circle cx="354" cy="78" r="38" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="354" cy="78" r="22" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="354" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">Q</text>
    <g fill="#0f172a">
      <circle cx="354" cy="56" r="3"/><circle cx="354" cy="100" r="3"/>
      <circle cx="350" cy="40" r="3"/><circle cx="358" cy="40" r="3"/>
      <circle cx="350" cy="116" r="3"/><circle cx="358" cy="116" r="3"/>
      <circle cx="316" cy="74" r="3"/><circle cx="316" cy="82" r="3"/>
      <circle cx="392" cy="74" r="3"/><circle cx="392" cy="82" r="3"/>
    </g>
    <text x="220" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 2 / Diagram 2</text>
  </svg>`;

  const SVG_T4_B5_Q7 = `<svg viewBox="0 0 380 185" class="cq-svg" role="img" aria-label="Rajah 7 Susunan elektron atom X (2.4) dan Y (2.8.7)">
    <rect width="380" height="185" rx="10" fill="#ffffff"/>
    <!-- Atom X (2.4) -->
    <circle cx="110" cy="84" r="42" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="110" cy="84" r="24" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <circle cx="110" cy="84" r="6" fill="#0f172a"/>
    <g fill="#0284c7">
      <circle cx="110" cy="60" r="3.5"/><circle cx="110" cy="108" r="3.5"/>
      <circle cx="110" cy="42" r="3.5"/><circle cx="110" cy="126" r="3.5"/>
      <circle cx="68" cy="84" r="3.5"/><circle cx="152" cy="84" r="3.5"/>
    </g>
    <text x="110" y="154" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">X (2.4)</text>
    <!-- Atom Y (2.8.7) -->
    <circle cx="265" cy="84" r="56" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="265" cy="84" r="38" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="265" cy="84" r="20" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <circle cx="265" cy="84" r="6" fill="#0f172a"/>
    <g fill="#0f172a">
      <circle cx="265" cy="64" r="3"/><circle cx="265" cy="104" r="3"/>
      <circle cx="261" cy="46" r="3"/><circle cx="269" cy="46" r="3"/>
      <circle cx="261" cy="122" r="3"/><circle cx="269" cy="122" r="3"/>
      <circle cx="227" cy="80" r="3"/><circle cx="227" cy="88" r="3"/>
      <circle cx="303" cy="80" r="3"/><circle cx="303" cy="88" r="3"/>
      <circle cx="261" cy="28" r="3"/><circle cx="269" cy="28" r="3"/>
      <circle cx="261" cy="140" r="3"/><circle cx="269" cy="140" r="3"/>
      <circle cx="321" cy="80" r="3"/><circle cx="321" cy="88" r="3"/>
      <circle cx="209" cy="84" r="3.5" fill="#dc2626"/>
    </g>
    <text x="265" y="158" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Y (2.8.7)</text>
    <text x="190" y="178" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 7 / Diagram 7</text>
  </svg>`;

  const SVG_T4_B5_Q8 = `<svg viewBox="0 0 420 185" class="cq-svg" role="img" aria-label="Rajah 8 Ikatan hidrogen antara selulosa kertas dan air">
    <rect width="420" height="185" rx="10" fill="#ffffff"/>
    <!-- Permukaan selulosa kertas -->
    <path d="M55 112 L345 148 V158 H55 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
    <text x="140" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Selulosa kertas / Cellulose in paper</text>
    <!-- Kumpulan -OH selulosa -->
    <g stroke="#0f172a" stroke-width="1.4" fill="#ffffff">
      <line x1="125" y1="120" x2="125" y2="104"/><circle cx="125" cy="96" r="9"/><line x1="118" y1="90" x2="108" y2="82"/><circle cx="102" cy="78" r="8"/>
      <line x1="218" y1="132" x2="218" y2="112"/><circle cx="218" cy="104" r="9"/><line x1="224" y1="96" x2="232" y2="86"/><circle cx="236" cy="80" r="8"/>
      <line x1="292" y1="140" x2="292" y2="122"/><circle cx="292" cy="114" r="9"/><line x1="292" y1="105" x2="292" y2="92"/><circle cx="292" cy="84" r="8"/>
    </g>
    <g font-size="10" font-weight="700" text-anchor="middle" fill="#0f172a">
      <text x="125" y="100">O</text><text x="102" y="82">H</text>
      <text x="218" y="108">O</text><text x="236" y="84">H</text>
      <text x="292" y="118">O</text><text x="292" y="88">H</text>
    </g>
    <!-- Molekul air -->
    <ellipse cx="242" cy="48" rx="34" ry="26" fill="none" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <g stroke="#0f172a" stroke-width="1.4" fill="#e0f2fe">
      <line x1="242" y1="54" x2="228" y2="38"/><line x1="242" y1="54" x2="256" y2="38"/>
      <circle cx="242" cy="54" r="9"/><circle cx="228" cy="36" r="8"/><circle cx="256" cy="36" r="8"/>
    </g>
    <g font-size="10" font-weight="700" text-anchor="middle" fill="#0f172a">
      <text x="242" y="58">O</text><text x="228" y="40">H</text><text x="256" y="40">H</text>
    </g>
    <!-- Ikatan Hidrogen T (garis putus merah) -->
    <line x1="238" y1="72" x2="241" y2="63" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="3 2"/>
    <line x1="210" y1="52" x2="236" y2="66" stroke="#dc2626" stroke-width="1.2"/>
    <text x="148" y="44" font-size="11.5" font-weight="700" fill="#dc2626">Ikatan T</text>
    <text x="148" y="57" font-size="10.5" font-style="italic" fill="#dc2626">Bond T</text>
    <text x="210" y="178" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 8 / Diagram 8</text>
  </svg>`;

  const SVG_T4_B5_Q10 = `<svg viewBox="0 0 360 135" class="cq-svg" role="img" aria-label="Rajah 10 Pembentukan ikatan datif NH3 kepada BF3">
    <rect width="360" height="135" rx="10" fill="#ffffff"/>
    <g font-size="16" font-weight="800" fill="#0f172a">
      <text x="58" y="34">H</text><text x="58" y="68">H</text><text x="58" y="102">H</text>
      <text x="132" y="68">N</text>
      <text x="218" y="68">B</text>
      <text x="284" y="34">F</text><text x="284" y="68">F</text><text x="284" y="102">F</text>
    </g>
    <g stroke="#0f172a" stroke-width="2">
      <line x1="78" y1="32" x2="126" y2="58"/><line x1="78" y1="62" x2="126" y2="62"/><line x1="78" y1="94" x2="126" y2="68"/>
      <line x1="236" y1="58" x2="278" y2="34"/><line x1="236" y1="62" x2="278" y2="62"/><line x1="236" y1="68" x2="278" y2="94"/>
    </g>
    <!-- Pasangan elektron bebas pada N -->
    <circle cx="152" cy="58" r="2.8" fill="#dc2626"/><circle cx="152" cy="68" r="2.8" fill="#dc2626"/>
    <!-- Anak panah lengkung ikatan datif -->
    <path d="M158 68 Q186 94 214 74" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <polygon points="216,72 206,74 211,81" fill="#dc2626"/>
    <text x="180" y="124" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 10 / Diagram 10</text>
  </svg>`;

  const SVG_T4_B6B_Q2 = `<svg viewBox="0 0 460 165" class="cq-svg" role="img" aria-label="Rajah 2 Penyediaan garam terlarutkan melalui pentitratan">
    <rect width="460" height="165" rx="10" fill="#ffffff"/>
    <!-- Langkah 1: Pentitratan -->
    <line x1="82" y1="18" x2="82" y2="132" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="56" y1="132" x2="118" y2="132" stroke="#0f172a" stroke-width="2.4"/>
    <rect x="92" y="24" width="10" height="58" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="82" y1="44" x2="106" y2="44" stroke="#0f172a" stroke-width="2"/>
    <path d="M90 98 L80 128 H114 L104 98 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="1.5"/>
    <text x="10" y="48" font-size="9.5" font-weight="700" fill="#0f172a">Larutan asid</text>
    <text x="10" y="59" font-size="8.5" font-style="italic" fill="#475569">Acid solution</text>
    <text x="10" y="114" font-size="9.5" font-weight="700" fill="#0f172a">Larutan alkali</text>
    <text x="10" y="125" font-size="8.5" font-style="italic" fill="#475569">Alkaline sol.</text>
    <!-- Anak panah 1 -->
    <path d="M124 114 H148" stroke="#0f172a" stroke-width="1.8"/><polygon points="150,114 143,110 143,118" fill="#0f172a"/>
    <!-- Langkah 2: Penyejatan -->
    <path d="M168 88 Q196 106 224 88 Z" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="168" y1="98" x2="224" y2="98" stroke="#0f172a" stroke-width="2"/>
    <line x1="176" y1="98" x2="168" y2="132" stroke="#0f172a" stroke-width="2"/>
    <line x1="216" y1="98" x2="224" y2="132" stroke="#0f172a" stroke-width="2"/>
    <path d="M196 126 Q191 114 196 104 Q201 114 196 126 Z" fill="#f97316"/>
    <text x="196" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Larutan garam</text>
    <text x="196" y="53" text-anchor="middle" font-size="8.5" font-style="italic" fill="#475569">Salt solution</text>
    <!-- Anak panah 2 -->
    <path d="M234 114 H258" stroke="#0f172a" stroke-width="1.8"/><polygon points="260,114 253,110 253,118" fill="#0f172a"/>
    <!-- Langkah 3: Penyejukan -->
    <path d="M270 108 Q298 124 326 108 Z" fill="#dbeafe" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Anak panah 3 -->
    <path d="M334 114 H356" stroke="#0f172a" stroke-width="1.8"/><polygon points="358,114 351,110 351,118" fill="#0f172a"/>
    <!-- Langkah 4: Penurasan hablur -->
    <polygon points="374,56 410,56 392,86" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="372" y="96" width="40" height="36" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="428" y1="30" x2="428" y2="132" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="364" y1="132" x2="438" y2="132" stroke="#0f172a" stroke-width="2.2"/>
    <text x="392" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Hablur</text>
    <text x="392" y="45" text-anchor="middle" font-size="8.5" font-style="italic" fill="#475569">Crystals</text>
    <text x="230" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 2 / Diagram 2</text>
  </svg>`;

  const SVG_T4_B6B_Q10 = `<svg viewBox="0 0 430 170" class="cq-svg" role="img" aria-label="Rajah 10 Carta alir ujian pengesahan larutan Y">
    <rect width="430" height="170" rx="10" fill="#ffffff"/>
    <!-- Kotak Larutan Y -->
    <rect x="26" y="20" width="110" height="44" rx="6" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
    <text x="81" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Larutan Y</text>
    <text x="81" y="54" text-anchor="middle" font-size="10.5" font-style="italic" fill="#475569">Solution Y</text>
    <!-- Panah kanan: BaCl2 -->
    <line x1="136" y1="42" x2="258" y2="42" stroke="#0f172a" stroke-width="1.7"/>
    <polygon points="262,42 254,38 254,46" fill="#0f172a"/>
    <text x="198" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">BaCl₂ (ak/aq)</text>
    <rect x="264" y="20" width="142" height="44" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <text x="335" y="39" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Mendakan putih</text>
    <text x="335" y="54" text-anchor="middle" font-size="10.5" font-style="italic" fill="#475569">White precipitate</text>
    <!-- Panah bawah: NaOH -->
    <line x1="81" y1="64" x2="81" y2="104" stroke="#0f172a" stroke-width="1.7"/>
    <polygon points="81,108 77,100 85,100" fill="#0f172a"/>
    <text x="130" y="90" font-size="11" font-weight="700" fill="#0284c7">NaOH (ak/aq)</text>
    <rect x="26" y="108" width="132" height="42" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="92" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Mendakan biru</text>
    <text x="92" y="140" text-anchor="middle" font-size="10.5" font-style="italic" fill="#1d4ed8">Blue precipitate</text>
    <!-- Panah pepenjuru: Pb(NO3)2 -->
    <line x1="128" y1="64" x2="256" y2="124" stroke="#0f172a" stroke-width="1.7"/>
    <polygon points="260,126 251,126 255,119" fill="#0f172a"/>
    <text x="228" y="96" font-size="11" font-weight="700" fill="#0284c7">Pb(NO₃)₂ (ak/aq)</text>
    <rect x="262" y="108" width="144" height="42" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <text x="334" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Mendakan putih</text>
    <text x="334" y="140" text-anchor="middle" font-size="10.5" font-style="italic" fill="#475569">White precipitate</text>
    <text x="215" y="165" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 10 / Diagram 10</text>
  </svg>`;

  const SVG_T4_B7_Q10 = `<svg viewBox="0 0 360 190" class="cq-svg" role="img" aria-label="Rajah 10 Graf isi padu gas CO2 melawan masa bagi lengkung P dan Q">
    <rect width="360" height="190" rx="10" fill="#ffffff"/>
    <!-- Paksi -->
    <line x1="72" y1="146" x2="288" y2="146" stroke="#0f172a" stroke-width="2"/>
    <polygon points="292,146 284,142 284,150" fill="#0f172a"/>
    <line x1="72" y1="146" x2="72" y2="34" stroke="#0f172a" stroke-width="2"/>
    <polygon points="72,30 68,38 76,38" fill="#0f172a"/>
    <!-- Lengkung P (lebih landai, isi padu maksimum lebih tinggi) -->
    <path d="M72 146 Q116 74 188 62 L262 62" fill="none" stroke="#0284c7" stroke-width="2.5"/>
    <text x="218" y="54" font-size="14" font-weight="800" fill="#0284c7">P</text>
    <!-- Lengkung Q (lebih curam di awal, isi padu maksimum lebih rendah) -->
    <path d="M72 146 Q84 106 116 102 L262 102" fill="none" stroke="#dc2626" stroke-width="2.5"/>
    <text x="218" y="95" font-size="14" font-weight="800" fill="#dc2626">Q</text>
    <!-- Label paksi -->
    <text x="72" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Isi padu gas CO₂ (cm³)</text>
    <text x="72" y="29" text-anchor="middle" font-size="9.5" font-style="italic" fill="#475569">Volume of CO₂ gas (cm³)</text>
    <text x="318" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Masa (s)</text>
    <text x="318" y="156" text-anchor="middle" font-size="9.5" font-style="italic" fill="#475569">Time (s)</text>
    <text x="60" y="156" font-size="11" font-weight="700" fill="#0f172a">0</text>
    <text x="180" y="180" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 10 / Diagram 10</text>
  </svg>`;

  const SVG_T4_B8_Q3 = `<svg viewBox="0 0 360 125" class="cq-svg" role="img" aria-label="Rajah 3 Badan kapal terbang daripada Aloi X">
    <rect width="360" height="125" rx="10" fill="#ffffff"/>
    <!-- Siluet kapal terbang -->
    <path d="M68 62 Q95 48 165 50 L256 44 L290 22 L302 24 L282 52 L292 60 L250 66 L194 70 L132 82 L114 82 L152 66 L90 68 Q68 68 68 62 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <path d="M168 50 L198 34 L216 35 L196 50" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="146" y1="68" x2="146" y2="92" stroke="#dc2626" stroke-width="1.6"/>
    <text x="146" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">Aloi X / Alloy X</text>
    <text x="275" y="114" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Rajah 3 / Diagram 3</text>
  </svg>`;

  const SVG_T4_B8_Q5 = `<svg viewBox="0 0 320 155" class="cq-svg" role="img" aria-label="Rajah 5 Murid silau cahaya matahari melalui kaca tingkap">
    <rect width="320" height="155" rx="10" fill="#ffffff"/>
    <rect x="34" y="14" width="158" height="114" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Tingkap -->
    <rect x="116" y="22" width="66" height="58" fill="#fef9c3" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="149" y1="22" x2="149" y2="80" stroke="#0f172a" stroke-width="1.2"/>
    <!-- Matahari + sinar -->
    <circle cx="166" cy="36" r="9" fill="#f59e0b" stroke="#d97706" stroke-width="1.5"/>
    <line x1="156" y1="44" x2="96" y2="84" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="162" y1="48" x2="110" y2="92" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
    <!-- Meja & murid ringkas -->
    <rect x="44" y="96" width="128" height="8" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>
    <circle cx="80" cy="68" r="11" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M64 96 Q80 78 96 96" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
    <!-- Label -->
    <line x1="182" y1="42" x2="212" y2="42" stroke="#0f172a" stroke-width="1.2"/>
    <text x="218" y="40" font-size="11.5" font-weight="700" fill="#0f172a">Kaca tingkap</text>
    <text x="218" y="53" font-size="10.5" font-style="italic" fill="#475569">Window glass</text>
    <text x="160" y="146" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Rajah 5 / Diagram 5</text>
  </svg>`;

  const SVG_T4_B8_Q9 = `<svg viewBox="0 0 430 140" class="cq-svg" role="img" aria-label="Rajah 9 Pembentukan bahan komposit konkrit gentian">
    <rect width="430" height="140" rx="10" fill="#ffffff"/>
    <text x="135" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Komponen asal / Original components</text>
    <text x="345" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Bahan komposit / Composite</text>
    <!-- Konkrit -->
    <rect x="28" y="30" width="84" height="62" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.8"/>
    <g fill="#cbd5e1" stroke="#334155" stroke-width="1"><circle cx="42" cy="44" r="6"/><circle cx="62" cy="46" r="5"/><circle cx="84" cy="42" r="6"/><circle cx="98" cy="54" r="5"/><circle cx="46" cy="64" r="6"/><circle cx="68" cy="66" r="6"/><circle cx="88" cy="70" r="5"/><circle cx="42" cy="80" r="5"/><circle cx="62" cy="82" r="5"/><circle cx="96" cy="82" r="5"/></g>
    <text x="70" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Konkrit</text>
    <text x="70" y="121" text-anchor="middle" font-size="10" font-style="italic" fill="#475569">Concrete</text>
    <text x="128" y="66" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">+</text>
    <!-- Kaca gentian -->
    <rect x="144" y="30" width="84" height="62" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
    <g stroke="#0284c7" stroke-width="1.8" fill="none">
      <path d="M152 42 Q166 36 180 42 T218 42"/><path d="M152 54 Q166 48 180 54 T218 54"/>
      <path d="M152 68 Q166 62 180 68 T218 68"/><path d="M152 80 Q166 74 180 80 T218 80"/>
    </g>
    <text x="186" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Kaca gentian</text>
    <text x="186" y="121" text-anchor="middle" font-size="10" font-style="italic" fill="#475569">Fibre glass</text>
    <line x1="238" y1="61" x2="282" y2="61" stroke="#0f172a" stroke-width="2"/>
    <polygon points="286,61 278,56 278,66" fill="#0f172a"/>
    <!-- Konkrit gentian -->
    <rect x="296" y="30" width="96" height="62" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8"/>
    <g fill="#cbd5e1" stroke="#334155" stroke-width="1"><circle cx="312" cy="44" r="6"/><circle cx="336" cy="48" r="5"/><circle cx="360" cy="44" r="6"/><circle cx="378" cy="56" r="5"/><circle cx="318" cy="68" r="6"/><circle cx="344" cy="70" r="6"/><circle cx="372" cy="74" r="5"/><circle cx="330" cy="82" r="5"/></g>
    <g stroke="#0284c7" stroke-width="1.6" fill="none"><path d="M302 48 Q330 40 386 48"/><path d="M302 64 Q330 56 386 64"/><path d="M302 80 Q330 72 386 80"/></g>
    <text x="344" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Konkrit gentian</text>
    <text x="344" y="121" text-anchor="middle" font-size="10" font-style="italic" fill="#475569">Fibre concrete</text>
    <text x="215" y="136" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Rajah 9 / Diagram 9</text>
  </svg>`;

  window.MIP2025_OBJ.push(
    /* ==================== MODUL 1 — T4 BAB 2: JIRIM DAN STRUKTUR ATOM (10 SOALAN) ==================== */
    {
      id: "mip25-t4-b2-01",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S1",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Apakah proses yang berlaku apabila hablur iodin dipanaskan pada suhu dan tekanan bilik?§§What is the process when iodine crystals are heated at room temperature and pressure?",
      options: [
        "Peleburan§§Melting",
        "Pembekuan§§Freezing",
        "Penyejatan§§Evaporation",
        "Pemejalwapan§§Sublimation"
      ],
      correctIndex: 3,
      explanation: "Hablur iodin berubah secara terus daripada keadaan pepejal kepada wap (gas) berwarna ungu apabila dipanaskan tanpa melalui keadaan cecair. Proses ini ialah pemejalwapan.§§Iodine crystals change directly from the solid state to purple vapour (gas) when heated without passing through the liquid state. This process is sublimation."
    },
    {
      id: "mip25-t4-b2-02",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S2",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Pilih pasangan yang betul mengenai proses dan perubahan keadaan jirim.§§Choose the correct match between the change in the state of matter and the process.",
      optionTableHeaders: ["Perubahan keadaan jirim§§Change in state of matter", "Proses§§Process"],
      optionTableRows: [
        ["Pepejal → Cecair§§Solid → Liquid", "Pendidihan§§Boiling"],
        ["Pepejal → Gas§§Solid → Gas", "Kondensasi§§Condensation"],
        ["Cecair → Pepejal§§Liquid → Solid", "Pembekuan§§Freezing"],
        ["Gas → Cecair§§Gas → Liquid", "Pemejalwapan§§Sublimation"]
      ],
      options: [
        "Pepejal → Cecair : Pendidihan§§Solid → Liquid : Boiling",
        "Pepejal → Gas : Kondensasi§§Solid → Gas : Condensation",
        "Cecair → Pepejal : Pembekuan§§Liquid → Solid : Freezing",
        "Gas → Cecair : Pemejalwapan§§Gas → Liquid : Sublimation"
      ],
      correctIndex: 2,
      explanation: "Pembekuan menukarkan cecair kepada pepejal. Pepejal → cecair ialah peleburan, pepejal → gas ialah pemejalwapan, dan gas → cecair ialah kondensasi.§§Freezing converts a liquid to a solid. Solid → liquid is melting, solid → gas is sublimation, and gas → liquid is condensation."
    },
    {
      id: "mip25-t4-b2-03",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S3",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Jadual 3 menunjukkan takat lebur dan takat didih bagi bahan-bahan K, L, M dan N.§§Table 3 shows the melting points and boiling points of substances K, L, M and N.",
      table: {
        caption: "Jadual 3 / Table 3",
        headers: ["Bahan§§Substance", "Takat lebur (°C)§§Melting point (°C)", "Takat didih (°C)§§Boiling point (°C)"],
        rows: [
          ["K", "197", "268"],
          ["L", "150", "170"],
          ["M", "80", "130"],
          ["N", "8", "17"]
        ]
      },
      questionAfter: "Bahan manakah adalah cecair pada suhu 100 °C?§§Which substance is a liquid at 100 °C?",
      options: ["K", "L", "M", "N"],
      correctIndex: 2,
      explanation: "Suatu bahan berada dalam keadaan cecair apabila suhu berada di antara takat lebur dengan takat didihnya. Bagi bahan M: 80 °C < 100 °C < 130 °C, maka M ialah cecair pada 100 °C. (K dan L pepejal; N gas).§§A substance is a liquid when the temperature lies between its melting point and boiling point. For M: 80 °C < 100 °C < 130 °C, so M is a liquid at 100 °C. (K and L are solids; N is a gas)."
    },
    {
      id: "mip25-t4-b2-04",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S4",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Antara berikut, yang manakah menunjukkan jenis zarah yang betul bagi setiap bahan?§§Which of the following shows the correct type of particle for each substance?",
      optionTableHeaders: ["Bahan§§Substance", "Jenis zarah§§Type of particle"],
      optionTableRows: [
        ["Natrium§§Sodium", "Atom§§Atom"],
        ["Silikon dioksida§§Silicon dioxide", "Ion§§Ion"],
        ["Sulfur (pepejal monoatom / molekul S₈)§§Sulphur", "Ion§§Ion"],
        ["Ammonia§§Ammonia", "Ion§§Ion"]
      ],
      options: [
        "Natrium : Atom§§Sodium : Atom",
        "Silikon dioksida : Ion§§Silicon dioxide : Ion",
        "Sulfur : Ion§§Sulphur : Ion",
        "Ammonia : Ion§§Ammonia : Ion"
      ],
      correctIndex: 0,
      explanation: "Natrium ialah unsur logam yang terdiri daripada atom. Silikon dioksida (SiO₂) dan ammonia (NH₃) ialah sebatian kovalen (molekul/rangkaian kovalen), bukan ion. [Nota Audit: Tajuk lajur yang tertukar dalam PDF asal telah dibetulkan.]§§Sodium is a metallic element consisting of atoms. Silicon dioxide (SiO₂) and ammonia (NH₃) are covalent substances, not ionic. [Audit Note: Swapped column headers in the original PDF were corrected.]"
    },
    {
      id: "mip25-t4-b2-05",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S5",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Rajah 5 menunjukkan struktur suatu atom.§§Diagram 5 shows the structure of an atom.",
      svg: SVG_T4_B2_Q5,
      questionAfter: "Antara A, B, C dan D, yang manakah merupakan elektron valens?§§Which of A, B, C or D is a valence electron?",
      options: ["A", "B", "C", "D"],
      correctIndex: 2,
      explanation: "Elektron valens ialah elektron yang terletak pada petala terluar sesuatu atom. Dalam Rajah 5, C ialah elektron tunggal pada petala paling luar (petala kedua).§§A valence electron is an electron located in the outermost shell of an atom. In Diagram 5, C is the single electron in the outermost shell (second shell)."
    },
    {
      id: "mip25-t4-b2-06",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S6",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Berdasarkan maklumat yang diberi bagi Atom Q (Susunan elektron: 2.8.5; Bilangan neutron: 16), apakah nombor nukleon atom Q?§§Based on the information given for Atom Q (Electron arrangement: 2.8.5; Number of neutrons: 16), what is the nucleon number of atom Q?",
      options: ["31", "33", "35", "36"],
      correctIndex: 0,
      explanation: "Bilangan elektron = 2 + 8 + 5 = 15, maka bilangan proton = 15. Nombor nukleon = bilangan proton + bilangan neutron = 15 + 16 = 31.§§Number of electrons = 2 + 8 + 5 = 15, so number of protons = 15. Nucleon number = number of protons + number of neutrons = 15 + 16 = 31."
    },
    {
      id: "mip25-t4-b2-07",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S7",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Berapakah bilangan neutron dalam isotop uranium berikut?§§What is the number of neutrons in the following uranium isotope?",
      svg: SVG_T4_B2_Q7,
      options: ["330", "238", "146", "92"],
      correctIndex: 2,
      explanation: "Nombor nukleon (A) = 238 dan nombor proton (Z) = 92. Bilangan neutron = A − Z = 238 − 92 = 146.§§Nucleon number (A) = 238 and proton number (Z) = 92. Number of neutrons = A − Z = 238 − 92 = 146."
    },
    {
      id: "mip25-t4-b2-08",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S8",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Kaedah penyinaran gama adalah selamat dan berkesan untuk mensterilkan ikan dan makanan. Isotop manakah yang sesuai digunakan bagi tujuan ini?§§Gamma irradiation is a safe and effective method for sterilising fish and food. Which isotope is suitable for this purpose?",
      options: [
        "Natrium-24§§Sodium-24",
        "Kobalt-60§§Cobalt-60",
        "Hidrogen-3§§Hydrogen-3",
        "Karbon-14§§Carbon-14"
      ],
      correctIndex: 1,
      explanation: "Kobalt-60 membebaskan sinar gama untuk membunuh bakteria dalam makanan (pensterilan makanan) dan memusnahkan sel kanser (radioterapi). Natrium-24 mengesan kebocoran paip; Karbon-14 menganggar usia fosil.§§Cobalt-60 emits gamma rays to kill bacteria in food (food sterilisation) and destroy cancer cells (radiotherapy). Sodium-24 detects pipe leaks; Carbon-14 estimates the age of fossils."
    },
    {
      id: "mip25-t4-b2-09",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S9",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Ion Y³⁺ mempunyai 14 neutron dan 10 elektron. Antara berikut, yang manakah menunjukkan nombor proton dan nombor nukleon bagi atom Y?§§Ion Y³⁺ has 14 neutrons and 10 electrons. Which of the following shows the proton number and nucleon number of atom Y?",
      optionTableHeaders: ["Nombor proton§§Proton number", "Nombor nukleon§§Nucleon number"],
      optionTableRows: [
        ["10", "14"],
        ["10", "27"],
        ["13", "14"],
        ["13", "27"]
      ],
      options: [
        "Nombor proton = 10, Nombor nukleon = 14§§Proton number = 10, Nucleon number = 14",
        "Nombor proton = 10, Nombor nukleon = 27§§Proton number = 10, Nucleon number = 27",
        "Nombor proton = 13, Nombor nukleon = 14§§Proton number = 13, Nucleon number = 14",
        "Nombor proton = 13, Nombor nukleon = 27§§Proton number = 13, Nucleon number = 27"
      ],
      correctIndex: 3,
      explanation: "Ion Y³⁺ terbentuk apabila atom Y menderma 3 elektron. Maka bilangan elektron atom Y = 10 + 3 = 13 → nombor proton = 13. Nombor nukleon = 13 + 14 = 27.§§Ion Y³⁺ is formed when atom Y donates 3 electrons. Thus atom Y has 10 + 3 = 13 electrons → proton number = 13. Nucleon number = 13 + 14 = 27."
    },
    {
      id: "mip25-t4-b2-10",
      chapterId: "T4-B2",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M1-S10",
      slot: "MIP 2025 • Bab 2: Jirim & Struktur Atom§§MIP 2025 • Ch 2: Matter & Atomic Structure",
      question: "Unsur G ialah agen penurunan. Antara susunan elektron berikut, yang manakah adalah unsur G?§§Element G is a reducing agent. Which of the following electron arrangements belongs to element G?",
      options: ["2.8.2", "2.8.6", "2.8.7", "2.8.8"],
      correctIndex: 0,
      explanation: "Agen penurunan menderma elektron (mengalami pengoksidaan). Unsur dengan susunan elektron 2.8.2 (magnesium) mempunyai 2 elektron valens yang mudah didermakan untuk mencapai oktet stabil.§§A reducing agent donates electrons (undergoes oxidation). An element with electron arrangement 2.8.2 (magnesium) has 2 valence electrons which are easily donated to achieve a stable octet."
    },

    /* ==================== MODUL 2 — T4 BAB 3: KONSEP MOL, FORMULA & PERSAMAAN KIMIA (10 SOALAN) ==================== */
    {
      id: "mip25-t4-b3-01",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S1",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Berapakah bilangan zarah dalam 1 mol sebatian?§§How many particles are in 1 mol of a compound?",
      options: ["6.02 × 10²³", "1.00 × 10²³", "3.01 × 10²³", "6.02 × 10²²"],
      correctIndex: 0,
      explanation: "1 mol sebarang bahan mengandungi pemalar Avogadro (Nₐ) zarah, iaitu 6.02 × 10²³ zarah.§§1 mole of any substance contains the Avogadro constant (Nₐ) of particles, which is 6.02 × 10²³ particles."
    },
    {
      id: "mip25-t4-b3-02",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S2",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Apakah yang dimaksudkan dengan formula kimia?§§What is meant by a chemical formula?",
      options: [
        "Bilangan zarah dalam sebatian.§§Number of particles in a compound.",
        "Simbol unsur dalam Jadual Berkala Unsur.§§Element symbols in the Periodic Table of Elements.",
        "Perwakilan sesuatu bahan kimia menggunakan huruf bagi mewakili unsur dan nombor subskrip bagi mewakili bilangan atom.§§A representation of a chemical substance using letters to represent elements and subscript numbers to represent the number of atoms.",
        "Formula kimia yang menunjukkan bilangan atom sebenar setiap unsur dalam satu molekul.§§A chemical formula that shows the actual number of atoms of each element in one molecule."
      ],
      correctIndex: 2,
      explanation: "Formula kimia ialah perwakilan bahan kimia menggunakan simbol huruf unsur dan nombor subskrip bagi bilangan atom setiap unsur. (Pilihan D ialah definisi khusus bagi formula molekul).§§A chemical formula is a representation of a chemical substance using element letter symbols and subscript numbers for the number of atoms of each element. (Option D is the specific definition of molecular formula)."
    },
    {
      id: "mip25-t4-b3-03",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S3",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Persamaan kimia menunjukkan tindak balas antara pita magnesium dengan oksigen apabila dipanaskan: 2Mg + O₂ → 2MgO. Jika 48 g Mg digunakan, berapakah bilangan mol MgO yang terbentuk? [JAR: Mg = 24]§§The chemical equation shows the reaction between magnesium ribbon and oxygen when heated: 2Mg + O₂ → 2MgO. If 48 g of Mg is used, how many moles of MgO are formed? [RAM: Mg = 24]",
      options: ["1 mol", "2 mol", "3 mol", "4 mol"],
      correctIndex: 1,
      explanation: "Bilangan mol Mg = 48 / 24 = 2 mol. Daripada persamaan 2Mg : 2MgO (nisbah 1 : 1), maka bilangan mol MgO yang terbentuk = 2 mol.§§Number of moles of Mg = 48 / 24 = 2 mol. From the equation 2Mg : 2MgO (ratio 1 : 1), thus the number of moles of MgO formed = 2 mol."
    },
    {
      id: "mip25-t4-b3-04",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S4",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Persamaan kimia berikut tidak seimbang: ___H₂ + ___O₂ → ___H₂O. Pilih persamaan yang betul dan seimbang.§§The following chemical equation is unbalanced: ___H₂ + ___O₂ → ___H₂O. Choose the correct and balanced equation.",
      options: [
        "H₂ + O₂ → H₂O",
        "2H₂ + 2O₂ → 2H₂O",
        "H₂ + O₂ → 2H₂O",
        "2H₂ + O₂ → 2H₂O"
      ],
      correctIndex: 3,
      explanation: "2H₂ + O₂ → 2H₂O seimbang dengan 4 atom H dan 2 atom O di sebelah kiri dan kanan. [Nota Audit: Kunci jawapan PDF asal tersalah anjak kepada B; jawapan sebenar ialah D.]§§2H₂ + O₂ → 2H₂O is balanced with 4 H atoms and 2 O atoms on both sides. [Audit Note: The original PDF answer key was shifted to B; the true answer is D.]"
    },
    {
      id: "mip25-t4-b3-05",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S5",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Rajah 4 menunjukkan susunan radas bagi eksperimen menentukan formula empirik kuprum(II) oksida.§§Diagram 4 shows the apparatus set-up for determining the empirical formula of copper(II) oxide.",
      svg: SVG_T4_B3_Q5,
      questionAfter: "Gas manakah digunakan untuk menyingkirkan oksigen di dalam oksida logam semasa pemanasan?§§Which gas is used to remove oxygen from the metal oxide during heating?",
      options: [
        "Karbon dioksida§§Carbon dioxide",
        "Hidrogen§§Hydrogen",
        "Oksigen§§Oxygen",
        "Nitrogen§§Nitrogen"
      ],
      correctIndex: 1,
      explanation: "Tindak balas ketulan zink dengan asid hidroklorik menghasilkan gas hidrogen (H₂) yang menurunkan CuO panas: CuO + H₂ → Cu + H₂O. [Nota Audit: Kunci jawapan PDF asal tersalah anjak kepada C; jawapan sebenar ialah B.]§§Reaction of zinc granules with hydrochloric acid produces hydrogen gas (H₂) which reduces hot CuO: CuO + H₂ → Cu + H₂O. [Audit Note: Original PDF key shifted to C; true answer is B.]"
    },
    {
      id: "mip25-t4-b3-06",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S6",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Rajah 5 menunjukkan susunan radas bagi eksperimen menentukan formula empirik magnesium oksida.§§Diagram 5 shows the apparatus set-up for determining the empirical formula of magnesium oxide.",
      svg: SVG_T4_B3_Q6,
      questionAfter: "Apakah pemerhatian utama semasa magnesium dipanaskan di dalam mangkuk pijar?§§What is the main observation when magnesium is heated in a crucible?",
      options: [
        "Magnesium mencair dan bertukar menjadi gas.§§Magnesium melts and turns into gas.",
        "Magnesium terbakar dengan nyalaan biru.§§Magnesium burns with a blue flame.",
        "Magnesium terbakar dengan nyalaan putih terang dan membentuk serbuk putih.§§Magnesium burns with a bright white flame and forms a white powder.",
        "Magnesium bertukar menjadi pepejal hitam.§§Magnesium turns into a black solid."
      ],
      correctIndex: 2,
      explanation: "Magnesium terbakar dengan nyalaan putih berkilau/terang menghasilkan wasap putih dan baki serbuk putih magnesium oksida (MgO). [Nota Audit: Kunci jawapan PDF asal tersalah anjak kepada B; jawapan sebenar ialah C.]§§Magnesium burns with a bright white flame producing white fumes and a white powder residue of magnesium oxide (MgO). [Audit Note: Original PDF key shifted to B; true answer is C.]"
    },
    {
      id: "mip25-t4-b3-07",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S7",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Sebatian X mengandungi 40% unsur karbon, 6.7% unsur hidrogen dan 53.3% unsur oksigen. Hitung formula empirik bagi sebatian X. [JAR: C = 12, H = 1, O = 16]§§Compound X contains 40% carbon, 6.7% hydrogen and 53.3% oxygen. Calculate the empirical formula of compound X. [RAM: C = 12, H = 1, O = 16]",
      options: ["C₂H₄O", "CH₂O", "C₃H₆O₃", "C₄H₈O₄"],
      correctIndex: 1,
      explanation: "Mol C = 40/12 = 3.33; Mol H = 6.7/1 = 6.7; Mol O = 53.3/16 = 3.33. Nisbah teringkas C : H : O = 1 : 2 : 1 → formula empirik ialah CH₂O. [Nota Audit: Kunci jawapan PDF asal tersalah anjak kepada C; jawapan sebenar ialah B.]§§Moles C = 40/12 = 3.33; H = 6.7/1 = 6.7; O = 53.3/16 = 3.33. Simplest ratio C : H : O = 1 : 2 : 1 → empirical formula is CH₂O. [Audit Note: Original PDF key shifted to C; true answer is B.]"
    },
    {
      id: "mip25-t4-b3-08",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S8",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Satu sebatian organik mempunyai formula empirik CH₂O dan jisim molarnya ialah 180 g mol⁻¹. Apakah formula molekul bagi sebatian tersebut? [JAR: C = 12, H = 1, O = 16]§§An organic compound has the empirical formula CH₂O and its molar mass is 180 g mol⁻¹. What is the molecular formula of the compound? [RAM: C = 12, H = 1, O = 16]",
      options: ["C₂H₄O₂", "C₃H₆O₃", "C₆H₁₂O₆", "C₄H₈O₄"],
      correctIndex: 2,
      explanation: "Jisim formula empirik CH₂O = 12 + 2(1) + 16 = 30. Maka n = 180 / 30 = 6 → (CH₂O)₆ = C₆H₁₂O₆. [Nota Audit: Kunci jawapan PDF asal tersalah anjak kepada B; jawapan sebenar ialah C.]§§Empirical formula mass of CH₂O = 12 + 2(1) + 16 = 30. Thus n = 180 / 30 = 6 → (CH₂O)₆ = C₆H₁₂O₆. [Audit Note: Original PDF key shifted to B; true answer is C.]"
    },
    {
      id: "mip25-t4-b3-09",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S9",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Persamaan kimia menunjukkan tindak balas: 2Al + 3Cl₂ → 2AlCl₃. Jika 5.4 g aluminium bertindak balas sepenuhnya, apakah jisim aluminium klorida yang terbentuk? [JAR: Al = 27, Cl = 35.5]§§The chemical equation shows the reaction: 2Al + 3Cl₂ → 2AlCl₃. If 5.4 g of aluminium reacts completely, what mass of aluminium chloride is formed? [RAM: Al = 27, Cl = 35.5]",
      options: ["26.7 g", "53.4 g", "80.1 g", "40.0 g"],
      correctIndex: 0,
      explanation: "Mol Al = 5.4 / 27 = 0.2 mol. Nisbah 2Al : 2AlCl₃ (1 : 1) → 0.2 mol AlCl₃. Jisim molar AlCl₃ = 27 + 3(35.5) = 133.5 g mol⁻¹. Jisim = 0.2 × 133.5 = 26.7 g.§§Moles of Al = 5.4 / 27 = 0.2 mol. Ratio 1 : 1 → 0.2 mol AlCl₃. Molar mass = 27 + 3(35.5) = 133.5 g mol⁻¹. Mass = 0.2 × 133.5 = 26.7 g."
    },
    {
      id: "mip25-t4-b3-10",
      chapterId: "T4-B3",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M2-S10",
      slot: "MIP 2025 • Bab 3: Konsep Mol & Formula§§MIP 2025 • Ch 3: Mole Concept & Formulae",
      question: "Antara berikut, yang manakah merupakan persamaan kimia seimbang bagi tindak balas antara natrium dengan air?§§Which of the following is the balanced chemical equation for the reaction between sodium and water?",
      options: [
        "2Na + 2H₂O → 2NaOH + H₂",
        "Na + H₂O → NaOH + H₂O",
        "Na + H₂O → NaOH + H₂",
        "2Na + H₂O → 2NaOH + H₂"
      ],
      correctIndex: 0,
      explanation: "2Na + 2H₂O → 2NaOH + H₂ mempunyai bilangan atom seimbang di kedua-dua belah (2 Na, 4 H, 2 O). [Nota Audit: Kunci jawapan PDF asal tersalah kepada D (tidak seimbang); jawapan sebenar ialah A.]§§2Na + 2H₂O → 2NaOH + H₂ has balanced atoms on both sides (2 Na, 4 H, 2 O). [Audit Note: Original PDF key wrongly listed D (unbalanced); true answer is A.]"
    },

    /* ==================== MODUL 3 — T4 BAB 4: JADUAL BERKALA UNSUR (10 SOALAN) ==================== */
    {
      id: "mip25-t4-b4-01",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S1",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Pernyataan berikut menunjukkan idea seorang saintis dalam menyusun unsur: \"Unsur-unsur disusun mengikut Hukum Oktaf\". Saintis manakah yang mengemukakan idea tersebut?§§The statement shows a scientist's idea in arranging elements: \"Elements are arranged according to the Law of Octaves\". Which scientist proposed this idea?",
      options: ["Antoine Lavoisier", "Dmitri Mendeleev", "John Newlands", "Johann W. Dobereiner"],
      correctIndex: 2,
      explanation: "John Newlands menyusun unsur mengikut pertambahan jisim atom dan mendapati sifat unsur berulang pada setiap unsur kelapan (Hukum Oktaf). Dobereiner = Triad; Mendeleev = tempat kosong unsur belum ditemui.§§John Newlands arranged elements in increasing atomic mass and noticed properties repeated every eighth element (Law of Octaves). Dobereiner = Triads; Mendeleev = gaps for undiscovered elements."
    },
    {
      id: "mip25-t4-b4-02",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S2",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Nombor proton bagi atom P ialah 13 dan nombor nukleonnya ialah 27. Nyatakan kedudukan unsur P dalam Jadual Berkala Unsur.§§The proton number of atom P is 13 and its nucleon number is 27. State the position of element P in the Periodic Table of Elements.",
      optionTableHeaders: ["Kumpulan§§Group", "Kala§§Period"],
      optionTableRows: [
        ["14", "3"],
        ["13", "3"],
        ["13", "4"],
        ["3", "13"]
      ],
      options: [
        "Kumpulan 14, Kala 3§§Group 14, Period 3",
        "Kumpulan 13, Kala 3§§Group 13, Period 3",
        "Kumpulan 13, Kala 4§§Group 13, Period 4",
        "Kumpulan 3, Kala 13§§Group 3, Period 13"
      ],
      correctIndex: 1,
      explanation: "Nombor proton 13 → susunan elektron 2.8.3. Mempunyai 3 elektron valens → Kumpulan 13 (3 + 10); mempunyai 3 petala berisi elektron → Kala 3.§§Proton number 13 → electron arrangement 2.8.3. It has 3 valence electrons → Group 13 (3 + 10); 3 shells occupied with electrons → Period 3."
    },
    {
      id: "mip25-t4-b4-03",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S3",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Antara berikut, gas manakah yang lengai secara kimia?§§Which of the following gases is chemically inert?",
      options: [
        "Nitrogen§§Nitrogen",
        "Klorin§§Chlorine",
        "Oksigen§§Oxygen",
        "Helium§§Helium"
      ],
      correctIndex: 3,
      explanation: "Helium (Kumpulan 18) telah mencapai susunan elektron duplet (2) yang stabil, maka ia tidak menderma, menerima atau berkongsi elektron dan bersifat lengai secara kimia.§§Helium (Group 18) has achieved a stable duplet electron arrangement (2), so it does not donate, accept or share electrons and is chemically inert."
    },
    {
      id: "mip25-t4-b4-04",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S4",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Jadual 4 menunjukkan susunan elektron bagi atom-atom W, X, Y dan Z.§§Table 4 shows the electron arrangements of atoms W, X, Y and Z.",
      table: {
        caption: "Jadual 4 / Table 4",
        headers: ["Atom§§Atom", "Susunan elektron§§Electron arrangement"],
        rows: [
          ["X", "2.1"],
          ["Y", "2.8.1"],
          ["Z", "2.8.8.1"],
          ["W", "2.8.8"]
        ]
      },
      questionAfter: "Unsur manakah yang bertindak balas paling cergas dengan air?§§Which element reacts most vigorously with water?",
      options: ["X", "Y", "Z", "W"],
      correctIndex: 2,
      explanation: "X (Li), Y (Na) dan Z (K) ialah unsur Kumpulan 1. Apabila menuruni Kumpulan 1, saiz atom bertambah, tarikan nukleus terhadap elektron valens semakin lemah dan atom Z (2.8.8.1) paling mudah menderma elektron valens. (W ialah gas adi lengai).§§X (Li), Y (Na) and Z (K) are Group 1 elements. Going down Group 1, atomic size increases, nuclear attraction on the valence electron weakens, so atom Z (2.8.8.1) loses its valence electron most easily. (W is an inert noble gas)."
    },
    {
      id: "mip25-t4-b4-05",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S5",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Antara berikut, pernyataan manakah yang menerangkan sebab takat lebur dan takat didih unsur Kumpulan 1 berkurang apabila menuruni kumpulan?§§Which statement explains why the melting and boiling points of Group 1 elements decrease going down the group?",
      options: [
        "Saiz atom berkurang.§§Atomic size decreases.",
        "Sedikit tenaga haba diperlukan untuk memutuskan ikatan logam yang semakin lemah.§§Less heat energy is needed to overcome the weaker metallic bond.",
        "Ikatan logam menjadi semakin kuat apabila menuruni kumpulan.§§The metallic bond becomes stronger going down the group.",
        "Lebih banyak haba diperlukan untuk memutuskan ikatan logam.§§More heat is needed to break the metallic bond."
      ],
      correctIndex: 1,
      explanation: "Menuruni Kumpulan 1, saiz atom bertambah menyebabkan ikatan logam antara atom logam menjadi semakin lemah. Oleh itu, semakin sedikit tenaga haba diperlukan untuk mengatasinya.§§Going down Group 1, atomic size increases, making the metallic bond between metal atoms weaker. Therefore, less heat energy is needed to overcome it."
    },
    {
      id: "mip25-t4-b4-06",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S6",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Mengapakah silikon dipilih sebagai bahan utama dalam penghasilan mikrocip elektronik?§§Why is silicon chosen as the main material in the production of electronic microchips?",
      options: [
        "Tahan haba dan mempunyai sifat semikonduktor.§§Heat resistant and has semiconductor properties.",
        "Boleh menyimpan tenaga elektrik dalam kuantiti yang besar.§§Able to store large quantities of electrical energy.",
        "Murah dan mudah diperolehi.§§Cheap and easily obtained.",
        "Mempunyai sifat logam yang mulur.§§Has ductile metallic properties."
      ],
      correctIndex: 0,
      explanation: "Silikon (Kala 3, Kumpulan 14) ialah separa logam (metaloid) yang mempunyai sifat semikonduktor dan tahan suhu tinggi, menjadikannya sesuai untuk mikrocip elektronik.§§Silicon (Period 3, Group 14) is a metalloid with semiconductor properties and high heat resistance, making it ideal for electronic microchips."
    },
    {
      id: "mip25-t4-b4-07",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S7",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Rajah 7 menunjukkan susunan radas bagi tindak balas unsur Kumpulan 17 dengan wul besi panas, dan Jadual 7 menunjukkan pemerhatian bagi klorin dan bromin.§§Diagram 7 shows the apparatus set-up for the reaction of Group 17 elements with hot iron wool, and Table 7 shows the observations for chlorine and bromine.",
      svg: SVG_T4_B4_Q7,
      table: {
        caption: "Jadual 7 / Table 7",
        headers: ["Jenis unsur§§Type of element", "Pemerhatian§§Observation"],
        rows: [
          ["Klorin§§Chlorine", "Terbakar sangat cergas dengan nyalaan sangat terang§§Burns very vigorously with a very bright flame"],
          ["Bromin§§Bromine", "Terbakar cergas dengan nyalaan terang§§Burns vigorously with a bright flame"]
        ]
      },
      questionAfter: "Pernyataan manakah yang paling tepat menerangkan mengapa pemerhatian dalam Jadual 7 berbeza?§§Which statement most accurately explains why the observations in Table 7 are different?",
      options: [
        "Atom klorin lebih mudah menerima elektron.§§Chlorine atom accepts an electron more easily.",
        "Daya tarikan nukleus atom bromin terhadap elektron lebih kuat.§§The nuclear attraction of bromine atom towards electrons is stronger.",
        "Saiz atom klorin lebih besar daripada atom bromin.§§The atomic size of chlorine is larger than bromine.",
        "Atom bromin lebih mudah membebaskan elektron.§§Bromine atom releases an electron more easily."
      ],
      correctIndex: 0,
      explanation: "Saiz atom klorin lebih kecil daripada bromin, maka daya tarikan nukleus atom klorin terhadap elektron lebih kuat dan atom klorin lebih mudah menarik/menerima 1 elektron untuk mencapai oktet stabil.§§Chlorine has a smaller atomic size than bromine, so its nuclear attraction towards electrons is stronger and it accepts 1 electron more easily to achieve a stable octet."
    },
    {
      id: "mip25-t4-b4-08",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S8",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Rajah 8 menunjukkan susunan radas dan pemerhatian bagi aktiviti mengkaji sifat oksida X.§§Diagram 8 shows the apparatus set-up and observations for studying the property of oxide X.",
      svg: SVG_T4_B4_Q8,
      questionAfter: "Apakah sifat oksida X?§§What is the property of oxide X?",
      options: [
        "Oksida amfoterik§§Amphoteric oxide",
        "Oksida bes§§Basic oxide",
        "Oksida asid§§Acidic oxide",
        "Oksida neutral§§Neutral oxide"
      ],
      correctIndex: 2,
      explanation: "Oksida X hanya bertindak balas dan larut dalam alkali (NaOH) tetapi tidak bertindak balas dengan asid nitrik. Ini membuktikan oksida X bersifat oksida asid (contoh: SiO₂ / P₄O₁₀).§§Oxide X reacts and dissolves only in alkali (NaOH) but does not react with nitric acid. This proves oxide X is an acidic oxide (e.g. SiO₂ / P₄O₁₀)."
    },
    {
      id: "mip25-t4-b4-09",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S9",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Jadual 9 menunjukkan unsur peralihan yang terdapat dalam batu permata. Antara berikut, yang manakah merupakan ciri istimewa unsur peralihan?\nI. Membentuk ion/sebatian berwarna\nII. Takat lebur dan takat didih tinggi\nIII. Permukaan berkilat\nIV. Bertindak sebagai mangkin§§Table 9 shows transition elements found in gemstones. Which of the following are special characteristics of transition elements?\nI. Form coloured ions/compounds\nII. High melting and boiling points\nIII. Shiny surface\nIV. Act as catalysts",
      table: {
        caption: "Jadual 9 / Table 9",
        headers: ["Batu Permata§§Gemstone", "Unsur peralihan§§Transition Element"],
        rows: [
          ["Delima§§Ruby", "Kromium§§Chromium"],
          ["Nilam§§Sapphire", "Ferum, Titanium§§Iron, Titanium"],
          ["Kecubung§§Amethyst", "Mangan§§Manganese"]
        ]
      },
      options: [
        "I dan II§§I and II",
        "II dan III§§II and III",
        "I dan IV§§I and IV",
        "III dan IV§§III and IV"
      ],
      correctIndex: 2,
      explanation: "Ciri istimewa unsur peralihan (yang membezakannya daripada logam biasa) ialah: membentuk ion/sebatian berwarna (I), bertindak sebagai mangkin (IV), mempunyai lebih daripada satu nombor pengoksidaan, dan membentuk ion kompleks. (II dan III ialah sifat umum semua logam). [Nota Audit: Terjemahan 'Delima' dibetulkan daripada 'Pomegranate' kepada 'Ruby'.]§§Special characteristics of transition elements are forming coloured ions (I), acting as catalysts (IV), having variable oxidation numbers, and forming complex ions. (II and III are general metal properties). [Audit Note: 'Delima' corrected from 'Pomegranate' to 'Ruby'.]"
    },
    {
      id: "mip25-t4-b4-10",
      chapterId: "T4-B4",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M3-S10",
      slot: "MIP 2025 • Bab 4: Jadual Berkala Unsur§§MIP 2025 • Ch 4: Periodic Table",
      question: "Mengapakah pada suhu bilik, silikon wujud sebagai pepejal manakala klorin wujud sebagai gas?\nI. Silikon mempunyai ikatan logam yang lemah\nII. Silikon mempunyai takat lebur dan takat didih sangat tinggi\nIII. Molekul klorin memerlukan lebih banyak haba untuk mengatasi daya van der Waals\nIV. Molekul klorin memerlukan sedikit tenaga haba untuk mengatasi daya van der Waals yang lemah§§Why does silicon exist as a solid while chlorine exists as a gas at room temperature?\nI. Silicon has weak metallic bonds\nII. Silicon has very high melting and boiling points\nIII. Chlorine molecules need more heat to overcome van der Waals forces\nIV. Chlorine molecules need little heat energy to overcome weak van der Waals forces",
      options: [
        "II dan IV§§II and IV",
        "I dan III§§I and III",
        "II dan III§§II and III",
        "I dan IV§§I and IV"
      ],
      correctIndex: 0,
      explanation: "Silikon membentuk struktur kovalen gergasi dengan takat lebur/didih amat tinggi (II), manakala klorin (Cl₂) ialah molekul ringkas dengan daya tarikan van der Waals yang sangat lemah memerlukan sedikit haba untuk diatasi (IV).§§Silicon forms a giant covalent structure with very high melting/boiling points (II), whereas chlorine (Cl₂) is a simple molecule with very weak van der Waals forces requiring little heat energy to overcome (IV)."
    },

    /* ==================== MODUL 4 — T4 BAB 5: IKATAN KIMIA (10 SOALAN) ==================== */
    {
      id: "mip25-t4-b5-01",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S1",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Sebatian manakah yang terbentuk melalui pemindahan elektron?§§Which compound is formed by transferring electrons?",
      options: [
        "Oksigen, O₂§§Oxygen, O₂",
        "Natrium oksida, Na₂O§§Sodium oxide, Na₂O",
        "Karbon dioksida, CO₂§§Carbon dioxide, CO₂",
        "Hidrogen peroksida, H₂O₂§§Hydrogen peroxide, H₂O₂"
      ],
      correctIndex: 1,
      explanation: "Natrium oksida (Na₂O) ialah sebatian ion yang terbentuk melalui pemindahan elektron daripada atom logam (Na) kepada atom bukan logam (O). O₂, CO₂ dan H₂O₂ ialah sebatian kovalen (perkongsian elektron).§§Sodium oxide (Na₂O) is an ionic compound formed by electron transfer from metal atoms (Na) to non-metal atoms (O). O₂, CO₂ and H₂O₂ are covalent (electron sharing)."
    },
    {
      id: "mip25-t4-b5-02",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S2",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Rajah 2 menunjukkan susunan elektron bagi satu sebatian kimia.§§Diagram 2 shows the electron arrangement of a chemical compound.",
      svg: SVG_T4_B5_Q2,
      questionAfter: "Apakah unsur yang diwakili oleh Q dan R?§§What are the elements represented by Q and R?",
      optionTableHeaders: ["Q", "R"],
      optionTableRows: [
        ["Natrium§§Sodium", "Oksigen§§Oxygen"],
        ["Oksigen§§Oxygen", "Natrium§§Sodium"],
        ["Magnesium§§Magnesium", "Fluorin§§Fluorine"],
        ["Fluorin§§Fluorine", "Magnesium§§Magnesium"]
      ],
      options: [
        "Q: Natrium, R: Oksigen§§Q: Sodium, R: Oxygen",
        "Q: Oksigen, R: Natrium§§Q: Oxygen, R: Sodium",
        "Q: Magnesium, R: Fluorin§§Q: Magnesium, R: Fluorine",
        "Q: Fluorin, R: Magnesium§§Q: Fluorine, R: Magnesium"
      ],
      correctIndex: 0,
      explanation: "Ion Q⁺ mempunyai susunan elektron 2.8 → atom asal Q ialah 2.8.1 (Natrium, Na). Ion R²⁻ mempunyai susunan 2.8 (menerima 2 elektron) → atom asal R ialah 2.6 (Oksigen, O). Sebatian ialah Na₂O.§§Ion Q⁺ has electron arrangement 2.8 → original atom Q is 2.8.1 (Sodium, Na). Ion R²⁻ has 2.8 (gained 2 electrons) → original atom R is 2.6 (Oxygen, O). Compound is Na₂O."
    },
    {
      id: "mip25-t4-b5-03",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S3",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Susunan elektron atom M ialah 2.8.1 dan susunan elektron atom X ialah 2.6. Unsur M dan unsur X bertindak balas membentuk satu sebatian. Antara berikut, yang manakah benar tentang tindak balas itu?§§The electron arrangement of atom M is 2.8.1 and atom X is 2.6. Elements M and X react to form a compound. Which of the following is true about the reaction?",
      options: [
        "Atom X menderma 2 elektron.§§Atom X donates 2 electrons.",
        "Suatu sebatian ion terhasil.§§An ionic compound is formed.",
        "Atom M menerima 1 elektron.§§Atom M receives 1 electron.",
        "Sebatian yang terbentuk mempunyai formula kimia MX₂.§§The compound formed has chemical formula MX₂."
      ],
      correctIndex: 1,
      explanation: "Atom logam M (2.8.1) menderma 1 elektron membentuk M⁺; atom bukan logam X (2.6) menerima 2 elektron daripada dua atom M membentuk X²⁻. Sebatian ion berformula M₂X terhasil.§§Metal atom M (2.8.1) donates 1 electron to form M⁺; non-metal atom X (2.6) receives 2 electrons from two M atoms to form X²⁻. An ionic compound with formula M₂X is formed."
    },
    {
      id: "mip25-t4-b5-04",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S4",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Unsur X bertindak balas dengan unsur L untuk membentuk suatu sebatian kovalen berformula XL₂. Susunan elektron bagi atom L ialah 2.8.7. Apakah susunan elektron yang mungkin bagi atom X?§§Element X reacts with element L to form a covalent compound with formula XL₂. The electron arrangement of atom L is 2.8.7. What is a possible electron arrangement of atom X?",
      options: ["2.8.6", "2.8.4", "2.8.2", "2.8.1"],
      correctIndex: 0,
      explanation: "Atom L (2.8.7) memerlukan 1 elektron untuk oktet. Oleh kerana formula sebatian kovalen ialah XL₂, satu atom X berkongsi 2 elektron dengan dua atom L, maka X memerlukan 2 elektron (6 elektron valens → 2.8.6).§§Atom L (2.8.7) needs 1 electron for an octet. Since the covalent formula is XL₂, one atom X shares 2 electrons with two L atoms, so X needs 2 electrons (6 valence electrons → 2.8.6)."
    },
    {
      id: "mip25-t4-b5-05",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S5",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Atom Y mempunyai 4 petala mengandungi elektron. Apabila unsur Y bertindak balas dengan gas klorin, sebatian berformula YCl terbentuk. Antara berikut, yang manakah unsur Y? [Nombor proton: Na = 11, Si = 14, K = 19, Ca = 20]§§An atom of element Y has 4 shells containing electrons. When element Y reacts with chlorine gas, a compound with formula YCl is formed. Which of the following is element Y? [Proton number: Na = 11, Si = 14, K = 19, Ca = 20]",
      options: ["Na", "Si", "K", "Ca"],
      correctIndex: 2,
      explanation: "Formula YCl bermakna ion ialah Y⁺ (1 elektron valens) dan 4 petala bermakna Kala 4 → susunan elektron 2.8.8.1 (nombor proton 19 = Kalium, K).§§Formula YCl indicates ion Y⁺ (1 valence electron) and 4 shells means Period 4 → electron arrangement 2.8.8.1 (proton number 19 = Potassium, K)."
    },
    {
      id: "mip25-t4-b5-06",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S6",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Sebatian R mempunyai takat lebur dan takat didih yang tinggi, larut dalam air tetapi tidak larut dalam pelarut organik, serta mengkonduksikan elektrik dalam keadaan lebur atau larutan akueus. Apakah R?§§Compound R has high melting and boiling points, is soluble in water but insoluble in organic solvents, and conducts electricity in molten or aqueous state. What is R?",
      options: [
        "Karbon monoksida§§Carbon monoxide",
        "Natrium klorida§§Sodium chloride",
        "Naftalena§§Naphthalene",
        "Asetamida§§Acetamide"
      ],
      correctIndex: 1,
      explanation: "Semua sifat tersebut ialah sifat fizik sebatian ion. Natrium klorida (NaCl) ialah sebatian ion, manakala CO, naftalena dan asetamida ialah sebatian kovalen ringkas.§§All these properties belong to an ionic compound. Sodium chloride (NaCl) is ionic, whereas CO, naphthalene and acetamide are simple covalent compounds."
    },
    {
      id: "mip25-t4-b5-07",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S7",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Rajah 7 menunjukkan susunan elektron bagi atom X dan atom Y. X dan Y bukan simbol sebenar unsur tersebut.§§Diagram 7 shows the electron arrangements of atoms X and Y. X and Y are not the actual symbols of the elements.",
      svg: SVG_T4_B5_Q7,
      questionAfter: "Pasangan formula dan jenis sebatian manakah yang betul?§§Which pair of formula and type of compound is correct?",
      optionTableHeaders: ["Formula§§Formula", "Jenis sebatian§§Type of compound"],
      optionTableRows: [
        ["XY₄", "Ion§§Ionic"],
        ["XY₄", "Kovalen§§Covalent"],
        ["X₄Y", "Ion§§Ionic"],
        ["X₄Y", "Kovalen§§Covalent"]
      ],
      options: [
        "XY₄ — Ion§§XY₄ — Ionic",
        "XY₄ — Kovalen§§XY₄ — Covalent",
        "X₄Y — Ion§§X₄Y — Ionic",
        "X₄Y — Kovalen§§X₄Y — Covalent"
      ],
      correctIndex: 1,
      explanation: "Atom X (2.4, karbon) dan atom Y (2.8.7, klorin) ialah bukan logam. Satu atom X menyumbang 4 elektron untuk berkongsi dengan empat atom Y (masing-masing menyumbang 1 elektron) → sebatian kovalen XY₄.§§Atom X (2.4, carbon) and atom Y (2.8.7, chlorine) are non-metals. One atom X shares 4 electrons with four atoms Y (each sharing 1 electron) → covalent compound XY₄."
    },
    {
      id: "mip25-t4-b5-08",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S8",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Rajah 8 menunjukkan ikatan T yang terbentuk antara selulosa kertas dengan molekul air pada jari.§§Diagram 8 shows bond T formed between cellulose in paper and a water molecule on a finger.",
      svg: SVG_T4_B5_Q8,
      questionAfter: "Apakah ikatan T?§§What is bond T?",
      options: [
        "Ikatan ion§§Ionic bond",
        "Ikatan datif§§Dative bond",
        "Ikatan kovalen§§Covalent bond",
        "Ikatan hidrogen§§Hydrogen bond"
      ],
      correctIndex: 3,
      explanation: "Ikatan T ialah ikatan hidrogen yang terbentuk antara atom hidrogen (yang terikat dengan atom O yang elektronegatif dalam selulosa) dengan atom oksigen daripada molekul air.§§Bond T is a hydrogen bond formed between a hydrogen atom (bonded to an electronegative O atom in cellulose) and the oxygen atom of a water molecule."
    },
    {
      id: "mip25-t4-b5-09",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S9",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Antara berikut, pernyataan manakah yang menerangkan ikatan datif?§§Which of the following statements explains a dative bond?",
      options: [
        "Atom hidrogen berkongsi elektron dengan atom hidrogen lain untuk membentuk H₂.§§A hydrogen atom shares electrons with another hydrogen atom to form H₂.",
        "Atom hidrogen menerima satu elektron daripada atom natrium untuk membentuk NaH.§§A hydrogen atom receives one electron from a sodium atom to form NaH.",
        "Ion hidrogen berkongsi sepasang elektron yang disumbangkan oleh atom oksigen sahaja untuk membentuk H₃O⁺.§§A hydrogen ion shares a pair of electrons contributed by the oxygen atom only to form H₃O⁺.",
        "Atom hidrogen berkongsi elektron dengan atom oksigen untuk membentuk H₂O.§§Hydrogen atoms share electrons with an oxygen atom to form H₂O."
      ],
      correctIndex: 2,
      explanation: "Ikatan datif (ikatan koordinat) ialah ikatan kovalen di mana pasangan elektron yang dikongsi berasal daripada satu atom sahaja, contohnya pasangan elektron bebas atom O dalam H₂O dikongsi dengan ion H⁺ membentuk H₃O⁺.§§A dative (coordinate) bond is a covalent bond where the shared electron pair comes from one atom only, e.g. the lone pair on O in H₂O shared with H⁺ to form H₃O⁺."
    },
    {
      id: "mip25-t4-b5-10",
      chapterId: "T4-B5",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M4-S10",
      slot: "MIP 2025 • Bab 5: Ikatan Kimia§§MIP 2025 • Ch 5: Chemical Bonds",
      question: "Rajah 10 menunjukkan pembentukan sejenis ikatan antara molekul NH₃ dengan BF₃.§§Diagram 10 shows the formation of a type of bond between NH₃ and BF₃ molecules.",
      svg: SVG_T4_B5_Q10,
      questionAfter: "Antara berikut, pernyataan manakah yang betul tentang ikatan itu?§§Which of the following statements is correct about the bond?",
      options: [
        "Pemindahan elektron antara atom logam dengan atom bukan logam.§§Transfer of electrons between metal atoms and non-metal atoms.",
        "Daya elektrostatik antara lautan elektron dengan ion logam bercas positif.§§Electrostatic forces between the sea of electrons and positively-charged metal ions.",
        "Perkongsian pasangan elektron antara atom bukan logam yang berasal daripada satu atom sahaja.§§Sharing of an electron pair between non-metal atoms coming from one atom only.",
        "Daya tarikan antara atom hidrogen yang terikat dengan atom elektronegatif dalam molekul lain.§§Attraction force between a hydrogen atom bonded to a highly electronegative atom in another molecule."
      ],
      correctIndex: 2,
      explanation: "Rajah 10 menunjukkan pembentukan ikatan datif: atom N dalam NH₃ menyumbangkan pasangan elektron bebasnya kepada atom B dalam BF₃.§§Diagram 10 shows dative bond formation: the N atom in NH₃ contributes its lone pair of electrons to the B atom in BF₃."
    },

    /* ==================== MODUL 5 — T4 BAB 6A: ASID DAN BES (10 SOALAN) ==================== */
    {
      id: "mip25-t4-b6a-01",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S1",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Antara berikut, yang manakah adalah asid diprotik?§§Which of the following is a diprotic acid?",
      options: [
        "Asid hidroklorik, HCl§§Hydrochloric acid, HCl",
        "Asid fosforik, H₃PO₄§§Phosphoric acid, H₃PO₄",
        "Asid sulfurik, H₂SO₄§§Sulphuric acid, H₂SO₄",
        "Asid etanoik, CH₃COOH§§Ethanoic acid, CH₃COOH"
      ],
      correctIndex: 2,
      explanation: "Asid sulfurik (H₂SO₄) ialah asid diprotik kerana 1 molekul asid mengion dalam air menghasilkan 2 ion hidrogen, H⁺. (HCl dan CH₃COOH monoprotik; H₃PO₄ triprotik).§§Sulphuric acid (H₂SO₄) is a diprotic acid because 1 molecule ionises in water to produce 2 hydrogen ions, H⁺. (HCl & CH₃COOH monoprotic; H₃PO₄ triprotic)."
    },
    {
      id: "mip25-t4-b6a-02",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S2",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Nyatakan maksud asid.§§State the meaning of acid.",
      options: [
        "Bahan kimia yang mengion di dalam air untuk menghasilkan ion hidroksida, OH⁻.§§A chemical substance that ionises in water to produce hydroxide ions, OH⁻.",
        "Bahan kimia yang mengion di dalam air untuk menghasilkan ion hidrogen, H⁺.§§A chemical substance that ionises in water to produce hydrogen ions, H⁺.",
        "Bahan yang mengion membentuk molekul air.§§A substance that ionises to form water molecules.",
        "Bahan kimia yang mengion di dalam air untuk menghasilkan atom hidrogen.§§A chemical substance that ionises in water to produce hydrogen atoms."
      ],
      correctIndex: 1,
      explanation: "Asid ialah bahan kimia yang mengion di dalam air untuk menghasilkan ion hidrogen, H⁺ (perhatikan: 'ion hidrogen', bukan 'atom hidrogen'!).§§An acid is a chemical substance that ionises in water to produce hydrogen ions, H⁺ (note: 'hydrogen ions', not 'hydrogen atoms'!)."
    },
    {
      id: "mip25-t4-b6a-03",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S3",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Pilih padanan yang betul bagi asid kuat dan asid lemah.§§Choose the correct match for a strong acid and a weak acid.",
      optionTableHeaders: ["Asid kuat§§Strong acid", "Asid lemah§§Weak acid"],
      optionTableRows: [
        ["Asid etanoik§§Ethanoic acid", "Asid hidroklorik§§Hydrochloric acid"],
        ["Asid hidroklorik§§Hydrochloric acid", "Asid nitrik§§Nitric acid"],
        ["Asid metanoik§§Methanoic acid", "Asid etanoik§§Ethanoic acid"],
        ["Asid hidroklorik§§Hydrochloric acid", "Asid etanoik§§Ethanoic acid"]
      ],
      options: [
        "Asid kuat: Asid etanoik | Asid lemah: Asid hidroklorik§§Strong: Ethanoic acid | Weak: Hydrochloric acid",
        "Asid kuat: Asid hidroklorik | Asid lemah: Asid nitrik§§Strong: Hydrochloric acid | Weak: Nitric acid",
        "Asid kuat: Asid metanoik | Asid lemah: Asid etanoik§§Strong: Methanoic acid | Weak: Ethanoic acid",
        "Asid kuat: Asid hidroklorik | Asid lemah: Asid etanoik§§Strong: Hydrochloric acid | Weak: Ethanoic acid"
      ],
      correctIndex: 3,
      explanation: "Asid hidroklorik (HCl) mengion lengkap dalam air (asid kuat), manakala asid etanoik (CH₃COOH) mengion separa dalam air (asid lemah).§§Hydrochloric acid (HCl) ionises completely in water (strong acid), whereas ethanoic acid (CH₃COOH) ionises partially in water (weak acid)."
    },
    {
      id: "mip25-t4-b6a-04",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S4",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Bes ialah bahan yang bertindak balas dengan asid untuk menghasilkan garam dan air sahaja. Pilih persamaan kimia seimbang yang mewakili tindak balas antara bes tak terlarutkan (oksida logam) dengan asid.§§A base reacts with an acid to produce salt and water only. Select the balanced chemical equation representing the reaction of an insoluble metal oxide base with an acid.",
      options: [
        "Mg(p) + 2HCl(ak) → MgCl₂(ak) + H₂(g)§§Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)",
        "BaCl₂(ak) + MgSO₄(ak) → BaSO₄(p) + MgCl₂(ak)§§BaCl₂(aq) + MgSO₄(aq) → BaSO₄(s) + MgCl₂(aq)",
        "2HCl(ak) + CaCO₃(p) → CaCl₂(ak) + H₂O(ce) + CO₂(g)§§2HCl(aq) + CaCO₃(s) → CaCl₂(aq) + H₂O(l) + CO₂(g)",
        "MgO(p) + H₂SO₄(ak) → MgSO₄(ak) + H₂O(ce)§§MgO(s) + H₂SO₄(aq) → MgSO₄(aq) + H₂O(l)"
      ],
      correctIndex: 3,
      explanation: "Magnesium oksida (MgO) ialah bes (oksida logam) yang bertindak balas dengan asid sulfurik menghasilkan garam (MgSO₄) dan air (H₂O) sahaja. [Nota Audit: Pilihan C diselaraskan supaya hanya D menghasilkan garam + air sahaja secara tidak ambigu.]§§Magnesium oxide (MgO) is a metal oxide base reacting with sulphuric acid to yield salt (MgSO₄) and water (H₂O) only. [Audit Note: Option C clarified so D is uniquely unambiguous.]"
    },
    {
      id: "mip25-t4-b6a-05",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S5",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Pilih pernyataan yang betul tentang alkali kuat.§§Choose the correct statement about a strong alkali.",
      options: [
        "Mempunyai nilai pH 8.§§Has a pH value of 8.",
        "Mempunyai rasa masam.§§Has a sour taste.",
        "Mempunyai kepekatan ion hidrogen, H⁺ yang tinggi.§§Has a high concentration of hydrogen ions, H⁺.",
        "Menunjukkan warna ungu di dalam penunjuk universal.§§Shows a purple colour in universal indicator."
      ],
      correctIndex: 3,
      explanation: "Alkali kuat (pH 12–14) mengion lengkap menghasilkan kepekatan ion OH⁻ yang tinggi dan menukarkan penunjuk universal kepada warna ungu.§§A strong alkali (pH 12–14) ionises completely to produce a high concentration of OH⁻ ions and turns universal indicator purple."
    },
    {
      id: "mip25-t4-b6a-06",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S6",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Berapakah nilai pH bagi asid hidroklorik dengan kepekatan ion hidrogen, H⁺ sebanyak 0.1 mol dm⁻³?§§What is the pH value of hydrochloric acid with a hydrogen ion, H⁺ concentration of 0.1 mol dm⁻³?",
      options: ["0.1", "1.0", "0.01", "0.001"],
      correctIndex: 1,
      explanation: "pH = −log₁₀[H⁺] = −log₁₀(0.1) = −log₁₀(10⁻¹) = 1.0.§§pH = −log₁₀[H⁺] = −log₁₀(0.1) = −log₁₀(10⁻¹) = 1.0."
    },
    {
      id: "mip25-t4-b6a-07",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S7",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Berapakah kepekatan dalam unit g dm⁻³ bagi larutan yang terhasil apabila 12 g pepejal natrium klorida dilarutkan ke dalam 250 cm³ air suling?§§What is the concentration in g dm⁻³ of the solution formed when 12 g of solid sodium chloride is dissolved in 250 cm³ of distilled water?",
      options: ["48 g dm⁻³", "4.8 g dm⁻³", "0.48 g dm⁻³", "0.048 g dm⁻³"],
      correctIndex: 0,
      explanation: "Isi padu = 250 / 1000 = 0.25 dm³. Kepekatan = jisim / isi padu = 12 g / 0.25 dm³ = 48 g dm⁻³. [Nota Audit: Kunci jawapan PDF asal tersalah tulis B (4.8); jawapan sebenar ialah A (48 g dm⁻³).]§§Volume = 250 / 1000 = 0.25 dm³. Concentration = 12 g / 0.25 dm³ = 48 g dm⁻³. [Audit Note: Original PDF key wrongly listed B (4.8); true answer is A (48 g dm⁻³).]"
    },
    {
      id: "mip25-t4-b6a-08",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S8",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Berapakah kemolaran baharu bagi asid nitrik, HNO₃ yang terhasil jika 25 cm³ asid nitrik 2.0 mol dm⁻³ dicairkan untuk menghasilkan 200 cm³ larutan?§§What is the new molarity of nitric acid, HNO₃ produced when 25 cm³ of 2.0 mol dm⁻³ nitric acid is diluted to make 200 cm³ of solution?",
      options: ["25 mol dm⁻³", "2.50 mol dm⁻³", "0.25 mol dm⁻³", "0.025 mol dm⁻³"],
      correctIndex: 2,
      explanation: "M₁V₁ = M₂V₂ → (2.0)(25) = M₂(200) → M₂ = 50 / 200 = 0.25 mol dm⁻³. [Nota Audit: Kunci jawapan PDF asal tersalah tulis D (0.025); jawapan sebenar ialah C (0.25 mol dm⁻³).]§§M₁V₁ = M₂V₂ → (2.0)(25) = M₂(200) → M₂ = 50 / 200 = 0.25 mol dm⁻³. [Audit Note: Original PDF key wrongly listed D (0.025); true answer is C (0.25 mol dm⁻³).]"
    },
    {
      id: "mip25-t4-b6a-09",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S9",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Berapakah isi padu asid hidroklorik 0.5 mol dm⁻³ yang diperlukan untuk meneutralkan 100 cm³ larutan natrium hidroksida, NaOH 0.5 mol dm⁻³?§§What is the volume of 0.5 mol dm⁻³ hydrochloric acid needed to neutralise 100 cm³ of 0.5 mol dm⁻³ sodium hydroxide solution, NaOH?",
      options: ["10 dm³", "10 cm³", "100 dm³", "100 cm³"],
      correctIndex: 3,
      explanation: "HCl + NaOH → NaCl + H₂O (nisbah 1 : 1). MₐVₐ = MᵦVᵦ → 0.5 × Vₐ = 0.5 × 100 → Vₐ = 100 cm³.§§HCl + NaOH → NaCl + H₂O (1 : 1 ratio). MₐVₐ = MᵦVᵦ → 0.5 × Vₐ = 0.5 × 100 → Vₐ = 100 cm³."
    },
    {
      id: "mip25-t4-b6a-10",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M5-S10",
      slot: "MIP 2025 • Bab 6A: Asid & Bes§§MIP 2025 • Ch 6A: Acids & Bases",
      question: "Persamaan peneutralan: HCl + KOH → KCl + H₂O. Berapakah kemolaran bagi 25 cm³ kalium hidroksida, KOH yang diperlukan untuk meneutralkan 50 cm³ larutan asid hidroklorik 0.5 mol dm⁻³?§§Neutralisation equation: HCl + KOH → KCl + H₂O. What is the molarity of 25 cm³ of potassium hydroxide, KOH required to neutralise 50 cm³ of 0.5 mol dm⁻³ hydrochloric acid?",
      options: ["0.1 mol dm⁻³", "0.5 mol dm⁻³", "1.0 mol dm⁻³", "10 mol dm⁻³"],
      correctIndex: 2,
      explanation: "Nisbah 1 : 1 → MₐVₐ = MᵦVᵦ → (0.5)(50) = Mᵦ(25) → Mᵦ = 25 / 25 = 1.0 mol dm⁻³. [Nota Audit: Kunci jawapan PDF asal tersalah tulis A (0.1); jawapan sebenar ialah C (1.0 mol dm⁻³).]§§1 : 1 ratio → MₐVₐ = MᵦVᵦ → (0.5)(50) = Mᵦ(25) → Mᵦ = 25 / 25 = 1.0 mol dm⁻³. [Audit Note: Original PDF key wrongly listed A (0.1); true answer is C (1.0 mol dm⁻³).]"
    },

    /* ==================== MODUL 6 — T4 BAB 6B: GARAM (10 SOALAN) ==================== */
    {
      id: "mip25-t4-b6b-01",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S1",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Persamaan berikut mewakili tindak balas antara logam zink dengan asid sulfurik: Zn + H₂SO₄ → garam + hidrogen. Apakah nama garam dan keterlarutannya dalam air?§§The equation represents the reaction between zinc metal and sulphuric acid: Zn + H₂SO₄ → salt + hydrogen. What is the name of the salt and its solubility in water?",
      optionTableHeaders: ["Nama garam§§Name of salt", "Keterlarutan dalam air§§Solubility in water"],
      optionTableRows: [
        ["Zink oksida§§Zinc oxide", "Larut§§Soluble"],
        ["Zink sulfat§§Zinc sulphate", "Larut§§Soluble"],
        ["Zink sulfat§§Zinc sulphate", "Tidak larut§§Insoluble"],
        ["Zink oksida§§Zinc oxide", "Tidak larut§§Insoluble"]
      ],
      options: [
        "Zink oksida — Larut§§Zinc oxide — Soluble",
        "Zink sulfat — Larut§§Zinc sulphate — Soluble",
        "Zink sulfat — Tidak larut§§Zinc sulphate — Insoluble",
        "Zink oksida — Tidak larut§§Zinc oxide — Insoluble"
      ],
      correctIndex: 1,
      explanation: "Zn + H₂SO₄ → ZnSO₄ + H₂. Garam yang terhasil ialah zink sulfat dan ia larut dalam air (semua garam sulfat larut kecuali PbSO₄, BaSO₄ dan CaSO₄).§§Zn + H₂SO₄ → ZnSO₄ + H₂. The salt formed is zinc sulphate and it is soluble in water (all sulphates are soluble except PbSO₄, BaSO₄ and CaSO₄)."
    },
    {
      id: "mip25-t4-b6b-02",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S2",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Rajah 2 menunjukkan susunan radas bagi penyediaan suatu garam melalui pentitratan, penyejatan, penyejukan dan penurasan.§§Diagram 2 shows the apparatus set-up for preparing a salt via titration, evaporation, cooling and filtration.",
      svg: SVG_T4_B6B_Q2,
      questionAfter: "Garam manakah disediakan melalui kaedah ini?§§Which salt is prepared through this method?",
      options: [
        "Zink sulfat§§Zinc sulphate",
        "Magnesium nitrat§§Magnesium nitrate",
        "Natrium sulfat§§Sodium sulphate",
        "Kuprum(II) nitrat§§Copper(II) nitrate"
      ],
      correctIndex: 2,
      explanation: "Kaedah pentitratan asid + alkali digunakan khas untuk menyediakan garam terlarutkan bagi kation ANaK (Ammonium, Natrium, Kalium) seperti natrium sulfat (Na₂SO₄).§§Acid-alkali titration is specifically used to prepare soluble salts of ammonium, sodium and potassium (ANaK), such as sodium sulphate (Na₂SO₄)."
    },
    {
      id: "mip25-t4-b6b-03",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S3",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Pemanasan Q nitrat menghasilkan Q oksida yang berwarna perang semasa panas dan kuning semasa sejuk. Apakah Q?§§Heating of Q nitrate produces Q oxide which is brown when hot and yellow when cold. What is Q?",
      options: ["Pb", "Zn", "Mg", "Al"],
      correctIndex: 0,
      explanation: "Plumbum(II) oksida (PbO) berwarna perang semasa panas dan kuning semasa sejuk. (Zink oksida, ZnO berwarna kuning semasa panas dan putih semasa sejuk).§§Lead(II) oxide (PbO) is brown when hot and yellow when cold. (Zinc oxide, ZnO is yellow when hot and white when cold)."
    },
    {
      id: "mip25-t4-b6b-04",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S4",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Larutan S ditambahkan kepada larutan plumbum(II) nitrat. Mendakan kuning terbentuk dalam tindak balas ini. Apakah larutan S?§§Solution S is added to lead(II) nitrate solution. A yellow precipitate is formed in this reaction. What is solution S?",
      options: [
        "Natrium sulfat§§Sodium sulphate",
        "Natrium iodida§§Sodium iodide",
        "Natrium klorida§§Sodium chloride",
        "Natrium karbonat§§Sodium carbonate"
      ],
      correctIndex: 1,
      explanation: "Ion Pb²⁺ bertindak balas dengan ion iodida (I⁻) daripada natrium iodida membentuk mendakan kuning plumbum(II) iodida: Pb²⁺ + 2I⁻ → PbI₂(p).§§Pb²⁺ ions react with iodide ions (I⁻) from sodium iodide to form a yellow precipitate of lead(II) iodide: Pb²⁺ + 2I⁻ → PbI₂(s)."
    },
    {
      id: "mip25-t4-b6b-05",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S5",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Persamaan berikut mewakili tindak balas penguraian ganda dua: Ba(NO₃)₂(ak) + K₂SO₄(ak) → BaSO₄(p) + 2KNO₃(ak). Antara berikut, yang manakah persamaan ion bagi tindak balas ini?§§The equation represents a double decomposition reaction: Ba(NO₃)₂(aq) + K₂SO₄(aq) → BaSO₄(s) + 2KNO₃(aq). Which is the ionic equation for this reaction?",
      options: [
        "Ba²⁺ + SO₄²⁻ → BaSO₄",
        "BaSO₄ → Ba²⁺ + SO₄²⁻",
        "K⁺ + NO₃⁻ → KNO₃",
        "KNO₃ → K⁺ + NO₃⁻"
      ],
      correctIndex: 0,
      explanation: "Hanya ion yang membentuk mendakan tak larut BaSO₄(p) dikekalkan dalam persamaan ion; ion K⁺ dan NO₃⁻ ialah ion pemerhati yang disingkirkan.§§Only the ions forming the insoluble precipitate BaSO₄(s) remain in the ionic equation; K⁺ and NO₃⁻ are spectator ions and are cancelled out."
    },
    {
      id: "mip25-t4-b6b-06",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S6",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Persamaan manakah yang mewakili tindak balas penguraian ganda dua yang menghasilkan mendakan?§§Which equation represents a double decomposition reaction that forms a precipitate?",
      options: [
        "ZnCl₂ + Na₂SO₄ → ZnSO₄ + 2NaCl",
        "ZnCl₂ + 2KNO₃ → Zn(NO₃)₂ + 2KCl",
        "CuSO₄ + Mg(NO₃)₂ → Cu(NO₃)₂ + MgSO₄",
        "CuSO₄ + K₂CO₃ → CuCO₃ + K₂SO₄"
      ],
      correctIndex: 3,
      explanation: "Kuprum(II) karbonat (CuCO₃) ialah garam karbonat tak terlarutkan (mendakan hijau). Semua hasil dalam A, B dan C adalah garam terlarutkan.§§Copper(II) carbonate (CuCO₃) is an insoluble carbonate salt (green precipitate). All products in A, B and C are soluble salts."
    },
    {
      id: "mip25-t4-b6b-07",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S7",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Seorang pelajar dikehendaki mengesahkan kehadiran ion nitrat dalam larutan X. Apakah reagen yang sesuai dan pemerhatian yang dijangkakan?§§A student is required to confirm the presence of nitrate ions in solution X. What are the suitable reagents and expected observation?",
      optionTableHeaders: ["Reagen§§Reagent", "Pemerhatian§§Observation"],
      optionTableRows: [
        ["Asid hidroklorik cair§§Dilute hydrochloric acid", "Gas mengeruhkan air kapur§§Gas turns lime water chalky"],
        ["Asid nitrik cair + larutan AgNO₃§§Dilute nitric acid + AgNO₃ solution", "Mendakan putih terbentuk§§White precipitate formed"],
        ["Asid hidroklorik cair + larutan BaCl₂§§Dilute HCl + BaCl₂ solution", "Mendakan putih terbentuk§§White precipitate formed"],
        ["Asid sulfurik cair, larutan FeSO₄ dan asid sulfurik pekat§§Dilute H₂SO₄, FeSO₄ solution & conc. H₂SO₄", "Cincin perang terbentuk§§Brown ring is formed"]
      ],
      options: [
        "HCl cair → air kapur keruh§§Dilute HCl → lime water chalky",
        "HNO₃ cair + AgNO₃ → mendakan putih§§Dilute HNO₃ + AgNO₃ → white precipitate",
        "HCl cair + BaCl₂ → mendakan putih§§Dilute HCl + BaCl₂ → white precipitate",
        "H₂SO₄ cair + FeSO₄ + H₂SO₄ pekat → cincin perang§§Dilute H₂SO₄ + FeSO₄ + conc. H₂SO₄ → brown ring"
      ],
      correctIndex: 3,
      explanation: "Ujian pengesahan ion nitrat (NO₃⁻) ialah Ujian Cincin Perang menggunakan asid sulfurik cair, larutan ferum(II) sulfat, dan titisan asid sulfurik pekat secara perlahan di dinding tabung uji.§§The confirmatory test for nitrate ions (NO₃⁻) is the Brown Ring Test using dilute H₂SO₄, FeSO₄ solution, and concentrated H₂SO₄ added slowly down the side of the tilted test tube."
    },
    {
      id: "mip25-t4-b6b-08",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S8",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Jadual 8 menunjukkan pemerhatian bagi dua ujian kation ke atas larutan Q.§§Table 8 shows the observations for two cation tests on solution Q.",
      table: {
        caption: "Jadual 8 / Table 8",
        headers: ["Ujian§§Test", "Pemerhatian§§Observation"],
        rows: [
          ["I: Tambah larutan NaOH sehingga berlebihan§§I: Add NaOH solution until excess", "Mendakan putih tidak larut dalam NaOH berlebihan§§White precipitate insoluble in excess NaOH"],
          ["II: Tambah larutan NH₃ sehingga berlebihan§§II: Add NH₃ solution until excess", "Mendakan putih tidak larut dalam NH₃ berlebihan§§White precipitate insoluble in excess NH₃"]
        ]
      },
      questionAfter: "Ion manakah yang hadir dalam larutan Q?§§Which ion is present in solution Q?",
      options: ["Zn²⁺", "Mg²⁺", "Pb²⁺", "Ca²⁺"],
      correctIndex: 1,
      explanation: "Ion Mg²⁺ membentuk mendakan putih Mg(OH)₂ yang tidak larut dalam kedua-dua NaOH berlebihan dan NH₃ berlebihan. (Ca²⁺ tidak membentuk mendakan dengan NH₃; Zn²⁺ dan Pb²⁺ larut dalam NaOH berlebihan).§§Mg²⁺ ions form white Mg(OH)₂ precipitate insoluble in both excess NaOH and excess NH₃. (Ca²⁺ forms no precipitate with NH₃; Zn²⁺ and Pb²⁺ dissolve in excess NaOH)."
    },
    {
      id: "mip25-t4-b6b-09",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S9",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Lim memanaskan garam Y dan mendapati bakinya berwarna kuning semasa panas dan putih semasa sejuk. Dua gas terbebas iaitu gas K menyalakan kayu uji berbara dan gas L berwarna perang. Pernyataan manakah betul tentang pemanasan garam Y?§§Lim heats salt Y and finds the residue is yellow when hot and white when cold. Two gases are liberated: gas K rekindles a glowing wooden splinter and gas L is brown. Which statement is correct?",
      options: [
        "Gas K ialah gas hidrogen.§§Gas K is hydrogen gas.",
        "Pemanasan garam Y menghasilkan zink oksida.§§Heating salt Y produces zinc oxide.",
        "Gas L ialah gas bromin.§§Gas L is bromine gas.",
        "Garam Y ialah zink sulfat.§§Salt Y is zinc sulphate."
      ],
      correctIndex: 1,
      explanation: "Baki kuning (panas) dan putih (sejuk) ialah zink oksida (ZnO). Gas K ialah O₂ dan gas L berwarna perang ialah NO₂, maka garam Y ialah zink nitrat, Zn(NO₃)₂.§§Residue yellow when hot and white when cold is zinc oxide (ZnO). Gas K is O₂ and brown gas L is NO₂, so salt Y is zinc nitrate, Zn(NO₃)₂."
    },
    {
      id: "mip25-t4-b6b-10",
      chapterId: "T4-B6",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M6-S10",
      slot: "MIP 2025 • Bab 6B: Garam & Analisis Ion§§MIP 2025 • Ch 6B: Salts & Ion Analysis",
      question: "Rajah 10 menunjukkan keputusan satu siri ujian kimia yang dijalankan terhadap larutan Y.§§Diagram 10 shows the results of a series of chemical tests carried out on solution Y.",
      svg: SVG_T4_B6B_Q10,
      questionAfter: "Berdasarkan Rajah 10, yang manakah mungkin larutan Y?§§Based on Diagram 10, which could be solution Y?",
      options: [
        "Kuprum(II) klorida§§Copper(II) chloride",
        "Zink klorida§§Zinc chloride",
        "Kuprum(II) sulfat§§Copper(II) sulphate",
        "Zink sulfat§§Zinc sulphate"
      ],
      correctIndex: 2,
      explanation: "Mendakan biru dengan NaOH mengesahkan ion Cu²⁺. Mendakan putih dengan BaCl₂ (BaSO₄) dan Pb(NO₃)₂ (PbSO₄) mengesahkan ion sulfat, SO₄²⁻. Maka larutan Y ialah kuprum(II) sulfat.§§Blue precipitate with NaOH confirms Cu²⁺. White precipitates with BaCl₂ (BaSO₄) and Pb(NO₃)₂ (PbSO₄) confirm SO₄²⁻. Thus solution Y is copper(II) sulphate."
    },

    /* ==================== MODUL 7 — T4 BAB 7: KADAR TINDAK BALAS (10 SOALAN) ==================== */
    {
      id: "mip25-t4-b7-01",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S1",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Proses manakah yang mempunyai kadar tindak balas yang paling tinggi?§§Which process has the highest rate of reaction?",
      options: [
        "Pengaratan§§Rusting",
        "Respirasi§§Respiration",
        "Pembakaran§§Combustion",
        "Fotosintesis§§Photosynthesis"
      ],
      correctIndex: 2,
      explanation: "Pembakaran (combustion) ialah tindak balas cepat yang berlaku serta-merta dengan pembebasan haba dan cahaya, berbanding pengaratan, respirasi dan fotosintesis yang perlahan.§§Combustion is a fast reaction that occurs almost instantaneously releasing heat and light, unlike rusting, respiration and photosynthesis which are slow."
    },
    {
      id: "mip25-t4-b7-02",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S2",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Antara berikut, manakah akan bertindak balas paling cepat dengan asid hidroklorik?§§Which of the following will react the fastest with hydrochloric acid?",
      options: [
        "Serbuk marmar pada 25 °C§§Powdered marble at 25 °C",
        "Ketulan marmar pada 40 °C§§Marble chips at 40 °C",
        "Serbuk marmar pada 40 °C§§Powdered marble at 40 °C",
        "Ketulan marmar pada 25 °C§§Marble chips at 25 °C"
      ],
      correctIndex: 2,
      explanation: "Gabungan saiz bahan tindak balas paling kecil (serbuk → jumlah luas permukaan paling besar) DAN suhu paling tinggi (40 °C → tenaga kinetik tertinggi) menghasilkan kadar tindak balas paling tinggi.§§Combining the smallest particle size (powder → largest total surface area) AND the highest temperature (40 °C → highest kinetic energy) gives the highest rate of reaction."
    },
    {
      id: "mip25-t4-b7-03",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S3",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Antara berikut, yang manakah ciri mangkin?§§Which of the following is a characteristic of a catalyst?",
      options: [
        "Mangkin adalah khusus dalam tindak balasnya.§§A catalyst is specific in its reaction.",
        "Mangkin mempengaruhi kuantiti hasil tindak balas.§§A catalyst influences the quantity of products.",
        "Sifat kimia mangkin berubah di akhir tindak balas.§§The chemical property of a catalyst changes at the end of the reaction.",
        "Banyak mangkin diperlukan untuk mempengaruhi kadar tindak balas.§§A large amount of catalyst is needed to affect the rate of reaction."
      ],
      correctIndex: 0,
      explanation: "Mangkin adalah khusus (spesifik) bagi tindak balas tertentu, diperlukan dalam kuantiti sedikit, tidak mengubah kuantiti hasil, dan kekal tidak berubah secara kimia pada akhir tindak balas.§§A catalyst is specific to a reaction, needed only in small amounts, does not alter product yield, and remains chemically unchanged at the end."
    },
    {
      id: "mip25-t4-b7-04",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S4",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Dalam tindak balas antara zink dengan asid hidroklorik, faktor yang manakah mempengaruhi kadar tindak balas?§§In the reaction between zinc and hydrochloric acid, which factor affects the rate of reaction?",
      options: [
        "Isi padu asid hidroklorik§§Volume of hydrochloric acid",
        "Jumlah luas permukaan zink§§Total surface area of zinc",
        "Tekanan tindak balas§§Pressure of the reaction",
        "Mangan(II) oksida sebagai mangkin§§Manganese(II) oxide as catalyst"
      ],
      correctIndex: 1,
      explanation: "Jumlah luas permukaan pepejal zink (saiz bahan tindak balas) mempengaruhi frekuensi perlanggaran. (Isi padu asid tidak mengubah kepekatan; tekanan hanya mempengaruhi gas; mangkin Zn + asid ialah larutan CuSO₄).§§Total surface area of solid zinc (reactant size) affects collision frequency. (Volume does not change concentration; pressure only affects gases; CuSO₄ solution catalyses Zn + acid)."
    },
    {
      id: "mip25-t4-b7-05",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S5",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Persamaan berikut menunjukkan tindak balas: CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Kaedah manakah yang sesuai untuk menentukan kadar tindak balas itu?§§The equation shows the reaction: CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Which method is suitable to determine its rate of reaction?",
      options: [
        "Perubahan suhu larutan dengan masa.§§Change in temperature of solution with time.",
        "Perubahan isi padu gas karbon dioksida dengan masa.§§Change in volume of carbon dioxide gas with time.",
        "Perubahan jisim air dengan masa.§§Change in mass of water with time.",
        "Perubahan kepekatan asid hidroklorik dengan masa.§§Change in concentration of hydrochloric acid with time."
      ],
      correctIndex: 1,
      explanation: "Tindak balas ini membebaskan gas CO₂ yang mudah disukat menggunakan kaedah sesaran air ke bawah dalam buret pada sela masa tetap.§§This reaction releases CO₂ gas, which is easily measured via downward displacement of water in a burette at fixed time intervals."
    },
    {
      id: "mip25-t4-b7-06",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S6",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Apabila beberapa titik larutan kuprum(II) sulfat ditambah kepada campuran serbuk zink dan asid sulfurik cair, kadar tindak balas meningkat. Pernyataan manakah yang terbaik menjelaskan sebabnya?§§When a few drops of copper(II) sulphate solution are added to zinc powder and dilute sulphuric acid, the rate of reaction increases. Which statement best explains why?",
      options: [
        "Merendahkan tenaga pengaktifan melalui lintasan alternatif.§§Lowers the activation energy via an alternative pathway.",
        "Meningkatkan frekuensi perlanggaran antara zarah.§§Increases the collision frequency between particles.",
        "Meningkatkan kepekatan ion sulfat dalam campuran.§§Increases the concentration of sulphate ions in the mixture.",
        "Menjadikan orientasi perlanggaran lebih sesuai.§§Makes the orientation of collisions more favourable."
      ],
      correctIndex: 0,
      explanation: "Larutan kuprum(II) sulfat bertindak sebagai mangkin yang menyediakan lintasan tindak balas alternatif dengan tenaga pengaktifan (Eₐ) lebih rendah, supaya lebih banyak zarah dapat mengatasi Eₐ.§§Copper(II) sulphate solution acts as a catalyst providing an alternative pathway with lower activation energy (Eₐ), so more colliding particles can overcome Eₐ."
    },
    {
      id: "mip25-t4-b7-07",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S7",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Jadual 7 menunjukkan data isi padu gas yang dikumpulkan daripada suatu eksperimen.§§Table 7 shows the volume of gas collected from an experiment.",
      table: {
        caption: "Jadual 7 / Table 7",
        headers: ["Masa (min)§§Time (min)", "0", "1", "2", "3", "4", "5", "6"],
        rows: [
          ["Isi padu gas (cm³)§§Volume of gas (cm³)", "0", "15", "20", "24", "27", "30", "30"]
        ]
      },
      questionAfter: "Hitungkan kadar tindak balas purata keseluruhan.§§Calculate the overall average rate of reaction.",
      options: ["4 cm³ min⁻¹", "5 cm³ min⁻¹", "6 cm³ min⁻¹", "8 cm³ min⁻¹"],
      correctIndex: 2,
      explanation: "Tindak balas tamat pada minit ke-5 (isi padu gas malar 30 cm³ mulai minit ke-5). Kadar purata keseluruhan = 30 cm³ / 5 min = 6 cm³ min⁻¹. (Jangan bahagi dengan 6 min!).§§Reaction ends at the 5th minute (volume remains constant at 30 cm³ from minute 5). Overall average rate = 30 cm³ / 5 min = 6 cm³ min⁻¹. (Do not divide by 6 min!)."
    },
    {
      id: "mip25-t4-b7-08",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S8",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Jadual 8 menunjukkan jumlah isi padu gas hidrogen yang dikumpulkan pada sela masa tetap bagi tindak balas antara zink dengan asid sulfurik.§§Table 8 shows the volume of hydrogen gas collected at regular intervals for the reaction between zinc and sulphuric acid.",
      table: {
        caption: "Jadual 8 / Table 8",
        headers: ["Masa (min)§§Time (min)", "0", "1.0", "2.0", "3.0", "4.0", "5.0"],
        rows: [
          ["Isi padu gas H₂ (cm³)§§Volume of H₂ gas (cm³)", "0", "5.5", "10.0", "14.0", "17.5", "20.0"]
        ]
      },
      questionAfter: "Berapakah kadar tindak balas purata dari minit kedua hingga minit keempat?§§What is the average rate of reaction from the second minute to the fourth minute?",
      options: ["3.75 cm³ min⁻¹", "4.17 cm³ min⁻¹", "12.5 cm³ min⁻¹", "17.5 cm³ min⁻¹"],
      correctIndex: 0,
      explanation: "Kadar purata (min 2 hingga min 4) = (17.5 − 10.0) / (4.0 − 2.0) = 7.5 / 2.0 = 3.75 cm³ min⁻¹. [Nota Audit: Teks BM asal menyebut 'karbon dioksida' secara silap; telah diselaraskan kepada 'gas hidrogen'.]§§Average rate (min 2 to min 4) = (17.5 − 10.0) / (4.0 − 2.0) = 7.5 / 2.0 = 3.75 cm³ min⁻¹. [Audit Note: Original BM text wrongly said 'carbon dioxide'; corrected to 'hydrogen gas'.]"
    },
    {
      id: "mip25-t4-b7-09",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S9",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Dengan meningkatkan suhu larutan bahan tindak balas, kadar tindak balas meningkat. Pernyataan manakah yang paling tepat menerangkan sebabnya?§§By increasing the temperature of a reactant solution, the rate of reaction increases. Which statement best explains this?",
      options: [
        "Tenaga haba meningkat, perlanggaran zarah sahaja meningkat.§§Heat energy increases, collisions alone increase.",
        "Tenaga pengaktifan meningkat, perlanggaran zarah meningkat.§§Activation energy increases, collisions increase.",
        "Tenaga kinetik zarah meningkat, frekuensi perlanggaran berkesan antara zarah meningkat.§§Kinetic energy of particles increases, frequency of effective collisions increases.",
        "Tenaga pergerakan meningkat, tenaga pengaktifan menurun.§§Movement energy increases, activation energy decreases."
      ],
      correctIndex: 2,
      explanation: "Suhu tinggi meningkatkan tenaga kinetik zarah → zarah bergerak lebih laju → lebih banyak zarah mencapai tenaga pengaktifan (Eₐ) → frekuensi perlanggaran berkesan meningkat.§§Higher temperature increases kinetic energy → particles move faster → more particles achieve activation energy (Eₐ) → frequency of effective collisions increases."
    },
    {
      id: "mip25-t4-b7-10",
      chapterId: "T4-B7",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M7-S10",
      slot: "MIP 2025 • Bab 7: Kadar Tindak Balas§§MIP 2025 • Ch 7: Rate of Reaction",
      question: "Rajah 10 menunjukkan graf isi padu gas karbon dioksida melawan masa. Lengkung P diperoleh daripada ketulan kalsium karbonat berlebihan dengan 25 cm³ asid hidroklorik 0.1 mol dm⁻³.§§Diagram 10 shows the graph of volume of CO₂ gas against time. Curve P is obtained from excess calcium carbonate chips with 25 cm³ of 0.1 mol dm⁻³ hydrochloric acid.",
      svg: SVG_T4_B7_Q10,
      questionAfter: "Larutan manakah yang akan menghasilkan lengkung Q apabila bertindak balas dengan kalsium karbonat berlebihan?§§Which solution will produce curve Q when reacted with excess calcium carbonate?",
      options: [
        "25 cm³ asid hidroklorik 0.15 mol dm⁻³§§25 cm³ of 0.15 mol dm⁻³ hydrochloric acid",
        "20 cm³ asid hidroklorik 0.15 mol dm⁻³§§20 cm³ of 0.15 mol dm⁻³ hydrochloric acid",
        "15 cm³ asid hidroklorik 0.15 mol dm⁻³§§15 cm³ of 0.15 mol dm⁻³ hydrochloric acid",
        "10 cm³ asid hidroklorik 0.25 mol dm⁻³§§10 cm³ of 0.25 mol dm⁻³ hydrochloric acid"
      ],
      correctIndex: 2,
      explanation: "Lengkung P: mol HCl = (0.1 × 25)/1000 = 0.0025 mol. Lengkung Q mempunyai kecerunan awal LEBIH CURAM (kepekatan > 0.1 M) dan isi padu maksimum LEBIH RENDAH (mol HCl < 0.0025 mol). Hanya C memberi 0.15 M (> 0.1 M) dan mol = (0.15 × 15)/1000 = 0.00225 mol (< 0.0025 mol). (Pilihan D memberi 0.0025 mol = isi padu sama dengan P!). [Nota Audit: Kunci jawapan PDF asal tersalah D; jawapan tepat ialah C.]§§Curve P: mol HCl = 0.0025 mol. Curve Q has a STEEPER initial gradient (> 0.1 M) and LOWER maximum volume (< 0.0025 mol). Only C gives 0.15 M and 0.00225 mol (< 0.0025 mol). (D gives 0.0025 mol = same plateau as P!). [Audit Note: Original PDF key wrongly listed D; true answer is C.]"
    },

    /* ==================== MODUL 8 — T4 BAB 8: BAHAN BUATAN DALAM INDUSTRI (10 SOALAN) ==================== */
    {
      id: "mip25-t4-b8-01",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S1",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Pasangan bahan komposit dan komponen manakah yang dipadankan dengan betul?§§Which pair of composite material and component is matched correctly?",
      optionTableHeaders: ["Bahan Komposit§§Composite Material", "Komponen§§Component"],
      optionTableRows: [
        ["Konkrit diperkukuhkan§§Reinforced concrete", "Konkrit + kaca gentian§§Concrete + fibre glass"],
        ["Kaca gentian§§Fibre glass", "Plastik + kaca gentian§§Plastic + fibre glass"],
        ["Kaca fotokromik§§Photochromic glass", "Kaca + argentum klorida§§Glass + silver chloride"],
        ["Gentian optik§§Optical fibre", "Kaca + plastik sahaja§§Glass + plastic only"]
      ],
      options: [
        "Konkrit diperkukuhkan : Konkrit + kaca gentian§§Reinforced concrete : Concrete + fibre glass",
        "Kaca gentian : Plastik + kaca gentian§§Fibre glass : Plastic + fibre glass",
        "Kaca fotokromik : Kaca + argentum klorida§§Photochromic glass : Glass + silver chloride",
        "Gentian optik : Kaca + plastik sahaja§§Optical fibre : Glass + plastic only"
      ],
      correctIndex: 2,
      explanation: "Kaca fotokromik terdiri daripada matriks kaca yang digabungkan dengan hablur halus argentum klorida (AgCl) / kuprum(I) klorida (CuCl) sebagai bahan pengukuhan. (Konkrit diperkukuhkan menggunakan tetulang keluli).§§Photochromic glass consists of a glass matrix combined with fine crystals of silver chloride (AgCl) / copper(I) chloride (CuCl). (Reinforced concrete uses steel bars)."
    },
    {
      id: "mip25-t4-b8-02",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S2",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Pasangan unsur manakah yang menghasilkan suatu aloi?§§Which pair of elements produces an alloy?",
      options: [
        "Magnesium dan sulfur§§Magnesium and sulphur",
        "Kuprum dan stanum§§Copper and tin",
        "Argentum dan fosforus§§Silver and phosphorus",
        "Plumbum dan boron§§Lead and boron"
      ],
      correctIndex: 1,
      explanation: "Kuprum (90%) + stanum (10%) menghasilkan aloi gangsa (bronze). Aloi ialah campuran dua atau lebih unsur dengan unsur utamanya ialah logam.§§Copper (90%) + tin (10%) produces the alloy bronze. An alloy is a mixture of two or more elements where the main element is a metal."
    },
    {
      id: "mip25-t4-b8-03",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S3",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Badan kapal terbang dalam Rajah 3 dibina daripada aloi X (duralumin).§§The body of the aeroplane in Diagram 3 is made of alloy X (duralumin).",
      svg: SVG_T4_B8_Q3,
      questionAfter: "Apakah sifat utama bagi aloi X yang menjadikannya sesuai untuk tujuan tersebut?§§What is the main characteristic of alloy X that makes it suitable?",
      options: [
        "Ringan sahaja§§Light only",
        "Berkilat§§Shiny",
        "Kuat dan ringan§§Strong and light",
        "Keras dan berat§§Hard and heavy"
      ],
      correctIndex: 2,
      explanation: "Duralumin (Al + Cu + Mg + Mn) mempunyai ketumpatan rendah (ringan), kuat dan tahan kakisan — amat sesuai untuk rangka dan badan kapal terbang.§§Duralumin (Al + Cu + Mg + Mn) has low density (light), is strong and corrosion-resistant — ideal for aircraft bodies."
    },
    {
      id: "mip25-t4-b8-04",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S4",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Apakah jenis kaca yang terbentuk daripada silika (SiO₂) tanpa campuran bahan lain?§§What type of glass is formed from silica (SiO₂) without any other added substances?",
      options: [
        "Kaca silika terlakur§§Fused silica glass",
        "Kaca borosilikat§§Borosilicate glass",
        "Kaca plumbum§§Lead crystal glass",
        "Kaca soda kapur§§Soda-lime glass"
      ],
      correctIndex: 0,
      explanation: "Kaca silika terlakur diperbuat 100% daripada silika tulen (SiO₂) sahaja; ia mempunyai takat lebur sangat tinggi (1800 °C) dan digunakan untuk kanta teleskop.§§Fused silica glass is made purely from silica (SiO₂) alone; it has a very high melting point (1800 °C) and is used in telescope lenses."
    },
    {
      id: "mip25-t4-b8-05",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S5",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Seorang murid berasa silau dengan cahaya matahari ketika mengulang kaji pelajaran seperti dalam Rajah 5. Dia menukar kaca tingkapnya kepada kaca baharu yang mengandungi bahan T.§§A student is dazzled by sunlight while revising as shown in Diagram 5. She replaces the window glass with new glass containing substance T.",
      svg: SVG_T4_B8_Q5,
      questionAfter: "Apakah bahan T?§§What is substance T?",
      options: [
        "Plumbum(II) oksida§§Lead(II) oxide",
        "Boron oksida§§Boron oxide",
        "Argentum klorida§§Silver chloride",
        "Kalsium karbonat§§Calcium carbonate"
      ],
      correctIndex: 2,
      explanation: "Kaca fotokromik mengandungi hablur argentum klorida (AgCl) yang sensitif terhadap cahaya UV — ia menjadi gelap apabila cahaya terang (membentuk atom Ag) untuk melindungi daripada silau.§§Photochromic glass contains UV-sensitive silver chloride (AgCl) crystals — it darkens in bright light (forming Ag atoms) to protect against glare."
    },
    {
      id: "mip25-t4-b8-06",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S6",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Bahan L mengandungi itrium(III) karbonat, kuprum(II) karbonat, barium karbonat dan oksigen (superkonduktor YBCO). Ciri manakah menjadikan L sesuai dalam mesin MRI?\nI. Bertindak sebagai supermagnet\nII. Tiada rintangan elektrik pada suhu amat rendah\nIII. Lelasan lebih tinggi\nIV. Lengai secara kimia§§Substance L contains yttrium(III) carbonate, copper(II) carbonate, barium carbonate and oxygen (YBCO superconductor). Which characteristics make L suitable for MRI machines?\nI. Acts as a supermagnet\nII. Zero electrical resistance at very low temperatures\nIII. Higher abrasion\nIV. Chemically inert",
      options: [
        "I dan II§§I and II",
        "I dan IV§§I and IV",
        "II dan III§§II and III",
        "III dan IV§§III and IV"
      ],
      correctIndex: 0,
      explanation: "Superkonduktor YBCO mengalirkan arus elektrik dengan rintangan sifar pada suhu sangat rendah (II) bagi menjana medan magnet amat kuat / supermagnet (I) dalam mesin MRI dan kereta api Maglev.§§YBCO superconductor conducts electricity with zero resistance at very low temperatures (II) to generate extremely strong magnetic fields / supermagnets (I) in MRI machines and Maglev trains."
    },
    {
      id: "mip25-t4-b8-07",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S7",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Penghantaran data, suara dan imej secara berkesan dalam format digital bagi komunikasi moden memerlukan satu bahan yang sesuai. Apakah bahan itu?§§Effective transmission of data, voice and images in digital format for modern communication requires a suitable material. What is that material?",
      options: [
        "Kuprum§§Copper",
        "Aluminium§§Aluminium",
        "Gentian optik§§Fibre optic",
        "Superkonduktor§§Superconductor"
      ],
      correctIndex: 2,
      explanation: "Gentian optik menghantar maklumat dalam bentuk isyarat cahaya berkapasiti tinggi dengan kadar kehilangan isyarat amat rendah bagi telekomunikasi digital dan internet. [Nota Audit: Kunci jawapan PDF asal tersalah tulis D (Superkonduktor); jawapan sebenar ialah C (Gentian optik).]§§Fibre optic transmits data as high-capacity light signals with minimal signal loss for digital telecommunications and internet. [Audit Note: Original PDF key wrongly listed D; true answer is C.]"
    },
    {
      id: "mip25-t4-b8-08",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S8",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Sejenis kaca industri mempunyai rintangan haba yang tinggi, pekali pengembangan terma rendah dan tahan kakisan kimia (kaca borosilikat). Apakah bahan-bahan yang digunakan untuk menghasilkannya?\nI. Silika\nII. Magnesium oksida\nIII. Plumbum\nIV. Boron oksida§§An industrial glass has high heat resistance, low thermal expansion coefficient and chemical corrosion resistance (borosilicate glass). Which substances are used to produce it?\nI. Silica\nII. Magnesium oxide\nIII. Lead\nIV. Boron oxide",
      options: [
        "I dan III§§I and III",
        "I dan IV§§I and IV",
        "II dan III§§II and III",
        "II dan IV§§II and IV"
      ],
      correctIndex: 1,
      explanation: "Kaca borosilikat diperbuat daripada silika (I), boron oksida (IV), natrium oksida dan aluminium oksida — sesuai untuk radas kaca makmal (bikar, kelalang kon) dan peralatan memasak Pyrex.§§Borosilicate glass is made from silica (I), boron oxide (IV), sodium oxide and aluminium oxide — ideal for lab glassware (beakers, conical flasks) and Pyrex cookware."
    },
    {
      id: "mip25-t4-b8-09",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S9",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Rajah 9 menunjukkan pembentukan bahan komposit konkrit gentian daripada komponen asalnya.§§Diagram 9 shows the formation of the composite material fibre concrete from its original components.",
      svg: SVG_T4_B8_Q9,
      questionAfter: "Berdasarkan Rajah 9, mengapakah konkrit gentian lebih banyak digunakan dalam pembinaan berbanding konkrit biasa?§§Based on Diagram 9, why is fibre concrete used more in construction compared to ordinary concrete?",
      options: [
        "Zarah kaca gentian tidak boleh meregang dan menjadikannya rapuh.§§Fibre glass particles cannot stretch and make it brittle.",
        "Zarah konkrit dan kaca gentian mudah menggelongsor menjadikannya lembut.§§Concrete and fibre glass particles slide easily making it soft.",
        "Gentian kaca mengukuhkan struktur matriks konkrit menjadikannya lebih kuat dan tahan regangan.§§Glass fibres reinforce the concrete matrix structure, making it stronger with higher tensile strength.",
        "Zarah konkrit tersebar di dalam kaca gentian dan menjadikannya mudah lebur.§§Concrete particles disperse inside fibre glass making it melt easily."
      ],
      correctIndex: 2,
      explanation: "Dalam konkrit gentian, gentian kaca bertindak sebagai bahan pengukuhan yang mengikat dan menetapkan kedudukan matriks konkrit supaya bahan komposit lebih kuat dan tidak mudah retak di bawah tegasan regangan. [Nota Audit: Kunci jawapan PDF asal D kurang tepat secara sains bahan; C menepati prinsip matriks + bahan pengukuhan KSSM.]§§In fibre concrete, glass fibres act as the reinforcing material holding the concrete matrix together, increasing strength and crack resistance under tension. [Audit Note: Original PDF key D was inaccurate; C aligns with KSSM matrix + reinforcement principles.]"
    },
    {
      id: "mip25-t4-b8-10",
      chapterId: "T4-B8",
      form: 4,
      source: "MIP 2025 JPNT",
      paperRef: "MIP2025-M8-S10",
      slot: "MIP 2025 • Bab 8: Bahan Buatan Industri§§MIP 2025 • Ch 8: Manufactured Substances",
      question: "Mengapakah seramik termaju silikon karbida (SiC) sesuai digunakan dalam pembuatan cakera brek kenderaan?§§Why is the advanced ceramic silicon carbide (SiC) suitable for making vehicle brake discs?",
      options: [
        "Lengai secara kimia sahaja§§Chemically inert only",
        "Penebat haba yang baik sahaja§§Good heat insulator only",
        "Keras, kuat dan tahan kejutan terma§§Hard, strong and resistant to thermal shock",
        "Bertindak sebagai superkonduktor§§Acts as a superconductor"
      ],
      correctIndex: 2,
      explanation: "Silikon karbida sangat keras, kuat dan tahan kejutan terma (tidak retak walaupun suhu berubah secara mendadak akibat geseran membrek).§§Silicon carbide is extremely hard, strong and resistant to thermal shock (does not crack despite sudden temperature changes from braking friction)."
    }
  );
})();
