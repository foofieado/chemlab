/* ==========================================================================
   Mutiara ChemLab (SMK Mutiara, Labuan) — Modul Pematuhan Kurikulum KSSM:
   1. Penjajaran DSKP (Standard Kandungan & Standard Pembelajaran) 13 Bab T4 & T5
   2. Pemetaan Tahap Penguasaan PBD (TP1 - TP6) & Intervensi Automatik Klinik Asas
   3. Keselamatan Makmal & Pelupusan Sisa Bahan Kimia (46 Amali Wajib Piawaian KPM)
   4. Penjana Laporan Eviden Panitia Kimia (CSV & Cetak PDF Rasmi SMK Mutiara)
   ========================================================================== */

(function (global) {
  "use strict";

  const BI = global.BI;
  const esc = (s) => (BI ? BI.esc(s) : String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"));
  const biPlain = (s, m) => (BI ? BI.plain(s, m) : String(s ?? ""));
  const biBm = (s) => (BI ? BI.bmOnly(s) : String(s ?? ""));
  const biHtml = (s) => (BI ? BI.html(s) : esc(s));
  const biInline = (s, slash) => (BI ? BI.inline(s, slash) : esc(s));
  const biPair = (bm, en, asInline, slash) => (BI ? BI.pair(bm, en, asInline, slash) : esc(bm));

  /* ========================================================================
     0. KOD SEKOLAH RASMI, KONFIGURASI KELAS WEE1015 & ENDPOINT GAS WEB APP
     ======================================================================== */
  const DEFAULT_SCHOOL_CODE = "WEE1015";
  const DEFAULT_SCHOOL_NAME = "SMK Mutiara, W.P. Labuan";
  const DEFAULT_GAS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbw4DY9PEPlhhbRrnn3kR9KUKTtAithAKZI0cLaJCOR71RIvA5XNbO0xmRAlExYTog3d/exec";
  const DEFAULT_SMKM_CLASSES = {
    t4: ["4 AL-BUKHARI", "4 AL-GHAZALI", "4 AL-KHAWARIZMI", "4 AS-SYAFIE", "4 IBNU SINA", "4 HEBAT"],
    t5: ["5 AL-BUKHARI", "5 AL-GHAZALI", "5 AL-KHAWARIZMI", "5 AS-SYAFIE", "5 IBNU SINA"]
  };

  function parseClassListString(str, fallbackArr) {
    const parsed = String(str ?? "")
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    const unique = [...new Set(parsed)];
    return unique.length ? unique : [...(fallbackArr || [])];
  }

  /**
   * Menyeragamkan input Kod Sekolah: membuang simbol '@' dan ruang kosong,
   * serta menukarkan semua huruf kepada huruf besar.
   * Contoh: "WEE@1015" / "wee 1015" -> "WEE1015".
   */
  function normalisasiKodSekolah(kod) {
    return String(kod ?? "")
      .replace(/[@\s]+/g, "")
      .trim()
      .toUpperCase();
  }

  /**
   * Menyeragamkan nama kelas: buang ruang berganda & huruf besar.
   */
  function normalisasiNamaKelas(kelas) {
    return String(kelas ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .toUpperCase();
  }

  /**
   * Kunci perbandingan longgar nama kelas (cth: "4 SAINS 1" == "4SAINS1").
   */
  function kelasMatchKey(kelas) {
    return String(kelas ?? "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  }

  function resolveGasUrlFromParams(gasRaw, gasIdRaw) {
    const g = String(gasRaw || "").trim();
    if (g && /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec/i.test(g)) return g;
    const id = String(gasIdRaw || "").trim();
    if (id && /^[A-Za-z0-9_-]{20,}$/.test(id)) {
      return `https://script.google.com/macros/s/${id}/exec`;
    }
    return "";
  }

  function extractGasScriptId(url) {
    const m = String(url || "").trim().match(/\/macros\/s\/([A-Za-z0-9_-]+)\/exec/i);
    return m ? m[1] : "";
  }

  function getSchoolProfile(kod, stateOrProfiles) {
    const norm = normalisasiKodSekolah(kod);
    const profiles = stateOrProfiles?.settings?.schoolProfilesByCode
      || stateOrProfiles?.schoolProfilesByCode
      || stateOrProfiles
      || {};
    const custom = (norm && profiles && typeof profiles === "object" && profiles[norm]) ? profiles[norm] : {};
    const isDefault = norm === DEFAULT_SCHOOL_CODE;
    const defaultName = isDefault ? DEFAULT_SCHOOL_NAME : (norm ? `Sekolah (${norm})` : "");
    return {
      code: norm || DEFAULT_SCHOOL_CODE,
      name: String(custom.name || "").trim() || defaultName,
      ppdState: String(custom.ppdState || "").trim() || (isDefault ? "Wilayah Persekutuan Labuan" : ""),
      logoDataUrl: String(custom.logoDataUrl || "").trim(),
      headPanelName: String(custom.headPanelName || "").trim(),
      principalName: String(custom.principalName || "").trim(),
      teacherName: String(custom.teacherName || "").trim(),
      gasUrl: String(custom.gasUrl || "").trim(),
      pinHash: String(custom.pinHash || "").trim(),
      hasCustomName: !!String(custom.name || "").trim()
    };
  }

  function getSchoolLabel(kod, stateOrProfiles) {
    const norm = normalisasiKodSekolah(kod);
    if (!norm) return "";
    return getSchoolProfile(norm, stateOrProfiles).name;
  }

  function getUrlParams() {
    try {
      const params = new URLSearchParams(global.location ? global.location.search : "");
      const rawSchool = params.get("school") || "";
      const normalized = normalisasiKodSekolah(rawSchool);
      const rawLang = String(params.get("lang") || "").trim().toLowerCase();
      const lang = ["bm", "en", "dlp"].includes(rawLang) ? rawLang : "";
      const gas = resolveGasUrlFromParams(params.get("gas"), params.get("gasId"));
      return {
        raw: rawSchool,
        normalized,
        hasParam: !!normalized,
        school: normalized,
        name: String(params.get("name") || "").trim(),
        ppd: String(params.get("ppd") || "").trim(),
        kelas: normalisasiNamaKelas(params.get("kelas") || params.get("class") || ""),
        lang,
        gas,
        gasId: String(params.get("gasId") || "").trim(),
        bab: String(params.get("bab") || params.get("ch") || "").trim().toUpperCase(),
        tab: String(params.get("tab") || "").trim().toLowerCase(),
        view: String(params.get("view") || "").trim().toLowerCase(),
        mode: String(params.get("mode") || "").trim().toLowerCase()
      };
    } catch (_) {
      return { raw: "", normalized: "", hasParam: false, school: "", name: "", ppd: "", kelas: "", lang: "", gas: "", gasId: "", bab: "", tab: "", view: "", mode: "" };
    }
  }

  function getUrlSchoolParam() {
    const p = getUrlParams();
    return { raw: p.raw, normalized: p.normalized, hasParam: p.hasParam };
  }

  global.normalisasiKodSekolah = normalisasiKodSekolah;

  /* ========================================================================
     1. PENJAJARAN DSKP KSSM KIMIA TINGKATAN 4 & TINGKATAN 5 (13 BAB)
     ======================================================================== */
  const DEFAULT_DSKP = {
    "T4-B1": {
      skList: [
        {
          code: "1.1",
          title: "Perkembangan Bidang Kimia dan Kepentingan dalam Kehidupan§§Development in Chemistry Field and Its Importance in Daily Life",
          sps: [
            { code: "1.1.1", text: "Menyatakan maksud kimia.§§State the meaning of chemistry." },
            { code: "1.1.2", text: "Memberikan contoh bahan kimia yang lazim digunakan dalam kehidupan harian.§§State examples of chemicals commonly used in daily life." },
            { code: "1.1.3", text: "Menjana idea tentang perkembangan bidang kimia dan sumbangan teknologi kimia kepada manusia.§§Generate ideas on the development of chemistry field and the contributions of chemical technology towards mankind." },
            { code: "1.1.4", text: "Memberikan contoh kerjaya yang berkaitan dengan bidang kimia.§§State examples of careers related to chemistry field." }
          ]
        },
        {
          code: "1.2",
          title: "Penyiasatan Saintifik dalam Kimia§§Scientific Investigation in Chemistry",
          sps: [
            { code: "1.2.1", text: "Mereka bentuk eksperimen untuk menguji hipotesis.§§Design an experiment to test a hypothesis." },
            { code: "1.2.2", text: "Mengeksperimen kesan suhu terhadap keterlarutan garam dalam air dengan menggunakan kaedah saintifik.§§Investigate through experiment the effect of temperature on the solubility of salt in water using a scientific method." }
          ]
        },
        {
          code: "1.3",
          title: "Penggunaan, Pengurusan dan Pengendalian Radas serta Bahan Kimia§§Usage, Management and Handling of Apparatus and Materials",
          sps: [
            { code: "1.3.1", text: "Menerangkan tentang jenis dan fungsi alat pelindung diri serta keselamatan di dalam makmal.§§Explain the types and functions of personal protective equipment and safety in the laboratory." },
            { code: "1.3.2", text: "Menunjuk cara kaedah pengurusan dan pengendalian radas serta bahan kimia.§§Demonstrate methods of managing and handling apparatus and chemical substances." },
            { code: "1.3.3", text: "Berkomunikasi tentang langkah pengurusan kemalangan di dalam makmal.§§Communicate about emergency management procedure in laboratory." }
          ]
        }
      ]
    },
    "T4-B2": {
      skList: [
        {
          code: "2.1",
          title: "Konsep Asas Jirim§§Basic Concepts of Matter",
          sps: [
            { code: "2.1.1", text: "Memerihal jirim dan perubahan keadaan jirim berdasarkan teori kinetik jirim.§§Describe matter and changes in the states of matter based on the kinetic theory of matter." },
            { code: "2.1.2", text: "Menerangkan perubahan keadaan jirim.§§Explain the changes in the states of matter." },
            { code: "2.1.3", text: "Menentukan takat lebur dan takat beku naftalena melalui aktiviti.§§Determine the melting point and freezing point of naphthalene through activity." }
          ]
        },
        {
          code: "2.2",
          title: "Perkembangan Model Atom§§The Development of the Atomic Model",
          sps: [
            { code: "2.2.1", text: "Menyatakan zarah subatom dalam pelbagai atom unsur.§§State the subatomic particles in atoms of various elements." },
            { code: "2.2.2", text: "Membanding dan membezakan jisim relatif dan cas relatif bagi proton, elektron dan neutron.§§Compare and contrast the relative mass and relative charge of proton, electron and neutron." },
            { code: "2.2.3", text: "Membuat urutan model struktur atom berdasarkan Model Atom Dalton, Thomson, Rutherford, Bohr dan Chadwick.§§Sequence the atomic structure models based on Atomic Models of Dalton, Thomson, Rutherford, Bohr and Chadwick." }
          ]
        },
        {
          code: "2.3",
          title: "Struktur Atom§§Atomic Structure",
          sps: [
            { code: "2.3.1", text: "Mendefinisi nombor proton dan nombor nukleon.§§Define proton number and nucleon number." },
            { code: "2.3.2", text: "Menentukan nombor nukleon, nombor proton dan bilangan elektron dalam sesuatu atom.§§Determine the nucleon number, proton number and number of electrons in an atom." },
            { code: "2.3.3", text: "Menulis perwakilan piawai bagi atom.§§Write standard representation for an atom." },
            { code: "2.3.4", text: "Membina rajah struktur atom dan susunan elektron.§§Construct an atomic structure diagram and electron arrangement." }
          ]
        },
        {
          code: "2.4",
          title: "Isotop dan Penggunaannya§§Isotopes and Their Uses",
          sps: [
            { code: "2.4.1", text: "Mendeduksi maksud isotop.§§Deduce the meaning of isotopes." },
            { code: "2.4.2", text: "Menghitung jisim atom relatif bagi isotop.§§Calculate the relative atomic mass of isotopes." },
            { code: "2.4.3", text: "Mewajarkan penggunaan isotop dalam pelbagai bidang.§§Justify the usage of isotopes in various fields." }
          ]
        }
      ]
    },
    "T4-B3": {
      skList: [
        {
          code: "3.1",
          title: "Jisim Atom Relatif dan Jisim Molekul Relatif§§Relative Atomic Mass and Relative Molecular Mass",
          sps: [
            { code: "3.1.1", text: "Mengkonsepsi jisim atom relatif dan jisim molekul relatif berdasarkan skala karbon-12.§§Conceptualise relative atomic mass and relative molecular mass based on the carbon-12 scale." },
            { code: "3.1.2", text: "Menghitung jisim molekul relatif dan jisim formula relatif.§§Calculate relative molecular mass and relative formula mass." }
          ]
        },
        {
          code: "3.2",
          title: "Konsep Mol§§Mole Concept",
          sps: [
            { code: "3.2.1", text: "Mentakrifkan mol dan menghubungkaitkan pemalar Avogadro (Nₐ), bilangan zarah dan bilangan mol.§§Define mole and relate Avogadro constant (Nₐ), number of particles and number of moles." },
            { code: "3.2.2–3.2.5", text: "Menghubungkaitkan bilangan mol dengan jisim molar dan isi padu molar gas pada STP dan keadaan bilik.§§Relate number of moles with molar mass and molar volume of gas at STP and room conditions." },
            { code: "3.2.6–3.2.7", text: "Menyelesaikan masalah penghitungan melibatkan bilangan zarah, bilangan mol, jisim dan isi padu gas.§§Solve numerical problems involving number of particles, number of moles, mass and volume of gases." }
          ]
        },
        {
          code: "3.3",
          title: "Formula Kimia§§Chemical Formula",
          sps: [
            { code: "3.3.1", text: "Menyatakan maksud formula kimia, formula empirik dan formula molekul.§§State the meaning of chemical formula, empirical formula and molecular formula." },
            { code: "3.3.2–3.3.3", text: "Menentukan formula empirik magnesium oksida (MgO) dan kuprum(II) oksida (CuO) melalui aktiviti.§§Determine the empirical formula of magnesium oxide (MgO) and copper(II) oxide (CuO) through activities." },
            { code: "3.3.4–3.3.5", text: "Menyelesaikan masalah berkaitan formula empirik, formula molekul dan membina formula kimia sebatian.§§Solve numerical problems related to empirical/molecular formulae and construct chemical formulae of compounds." }
          ]
        },
        {
          code: "3.4",
          title: "Persamaan Kimia§§Chemical Equation",
          sps: [
            { code: "3.4.1", text: "Menulis persamaan kimia yang seimbang.§§Write balanced chemical equations." },
            { code: "3.4.2–3.4.3", text: "Mentafsir persamaan kimia secara kualitatif dan kuantitatif serta menyelesaikan masalah stoikiometri.§§Interpret chemical equations qualitatively and quantitatively and solve stoichiometry problems." }
          ]
        }
      ]
    },
    "T4-B4": {
      skList: [
        {
          code: "4.1–4.2",
          title: "Perkembangan & Susunan Jadual Berkala Unsur Moden§§Development & Arrangement in the Modern Periodic Table",
          sps: [
            { code: "4.1.1–4.1.2", text: "Menghuraikan sejarah perkembangan Jadual Berkala Unsur dan mendeduksi prinsip asas penyusunannya.§§Describe the historical development of the Periodic Table and deduce the basic principle of its arrangement." },
            { code: "4.2.1–4.2.2", text: "Memerihal Jadual Berkala Unsur moden dan merumuskan hubungan nombor proton dengan kedudukan unsur.§§Describe the modern Periodic Table and summarise the relationship between proton number and position of elements." }
          ]
        },
        {
          code: "4.3–4.5",
          title: "Unsur Kumpulan 18, Kumpulan 1 & Kumpulan 17§§Elements in Group 18, Group 1 & Group 17",
          sps: [
            { code: "4.3.1–4.3.3", text: "Menghubungkaitkan sifat lengai Kumpulan 18 dengan kestabilan susunan elektron duplet/oktet dan kegunaannya.§§Relate inertness of Group 18 with stable duplet/octet electron arrangement and their uses." },
            { code: "4.4.1–4.4.4", text: "Mengkaji sifat fizik, sifat kimia (dengan air, O₂, Cl₂) serta perubahan kereaktifan menuruni Kumpulan 1.§§Investigate physical properties, chemical properties (with water, O₂, Cl₂) and reactivity trend down Group 1." },
            { code: "4.5.1–4.5.4", text: "Mengkaji sifat fizik, sifat kimia (dengan air, ferum, NaOH) serta perubahan kereaktifan menuruni Kumpulan 17.§§Investigate physical properties, chemical properties (with water, iron, NaOH) and reactivity trend down Group 17." }
          ]
        },
        {
          code: "4.6–4.7",
          title: "Unsur dalam Kala 3 & Unsur Peralihan§§Elements in Period 3 & Transition Elements",
          sps: [
            { code: "4.6.1–4.6.3", text: "Menghuraikan trend sifat fizik dan mengeksperimen perubahan sifat oksida (bes → amfoterik → asid) merentasi Kala 3.§§Describe physical trends and experiment the change in oxide properties (basic → amphoteric → acidic) across Period 3." },
            { code: "4.7.1–4.7.3", text: "Mengenal pasti kedudukan unsur peralihan serta menerangkan 4 ciri istimewa (warna, nombor pengoksidaan, ion kompleks, mangkin).§§Identify transition elements and explain 4 special characteristics (coloured ions, variable oxidation states, complex ions, catalysts)." }
          ]
        }
      ]
    },
    "T4-B5": {
      skList: [
        {
          code: "5.1–5.3",
          title: "Asas Pembentukan Sebatian, Ikatan Ion & Ikatan Kovalen§§Basics of Compound Formation, Ionic & Covalent Bonds",
          sps: [
            { code: "5.1.1", text: "Menerangkan asas pembentukan sebatian untuk mencapai susunan elektron duplet/oktet yang stabil.§§Explain the basics of compound formation to achieve stable duplet/octet electron arrangements." },
            { code: "5.2.1", text: "Menerangkan dengan contoh pembentukan ikatan ion (pemindahan elektron antara logam dengan bukan logam).§§Explain with examples the formation of ionic bonds (electron transfer between metals and non-metals)." },
            { code: "5.3.1–5.3.2", text: "Menerangkan pembentukan ikatan kovalen (tunggal, ganda dua, ganda tiga) dan membandingkannya dengan ikatan ion.§§Explain the formation of covalent bonds (single, double, triple) and compare them with ionic bonds." }
          ]
        },
        {
          code: "5.4–5.6",
          title: "Ikatan Hidrogen, Ikatan Datif & Ikatan Logam§§Hydrogen Bond, Dative Bond & Metallic Bond",
          sps: [
            { code: "5.4.1–5.4.2", text: "Menerangkan pembentukan ikatan hidrogen (H dengan N, O, F) dan kesannya terhadap sifat fizik bahan.§§Explain the formation of hydrogen bonds (H with N, O, F) and their effects on physical properties." },
            { code: "5.5.1", text: "Menerangkan dengan contoh pembentukan ikatan datif (ikatan koordinat, cth: NH₄⁺ dan H₃O⁺).§§Explain with examples the formation of dative/coordinate bonds (e.g. NH₄⁺ and H₃O⁺)." },
            { code: "5.6.1–5.6.2", text: "Menerangkan pembentukan ikatan logam (lautan elektron ternyahsetempat) dan kekonduksian elektrik logam.§§Explain metallic bond formation (sea of delocalised electrons) and electrical conductivity of metals." }
          ]
        },
        {
          code: "5.7",
          title: "Sebatian Ion dan Sebatian Kovalen§§Ionic and Covalent Compounds",
          sps: [
            { code: "5.7.1", text: "Mengeksperimen untuk mengkaji perbezaan sifat sebatian ion dan sebatian kovalen (kekonduksian elektrik, keterlarutan, takat lebur).§§Investigate through experiment the differences in properties of ionic and covalent compounds." },
            { code: "5.7.2", text: "Menerangkan kegunaan sebatian ion dan sebatian kovalen dalam kehidupan harian.§§Explain the uses of ionic and covalent compounds in daily life." }
          ]
        }
      ]
    },
    "T4-B6": {
      skList: [
        {
          code: "6.1–6.4",
          title: "Peranan Air, Nilai pH, Kekuatan & Sifat Kimia Asid dan Alkali§§Role of Water, pH Value, Strength & Chemical Properties of Acids and Alkalis",
          sps: [
            { code: "6.1.1–6.1.3", text: "Mendefinisi asid, bes dan alkali serta mengeksperimen peranan air dalam menunjukkan sifat keasidan dan kealkalian.§§Define acids, bases and alkalis and experiment the role of water in showing acidic and alkaline properties." },
            { code: "6.2.1–6.2.3", text: "Menghitung nilai pH dan pOH serta mengeksperimen hubungan nilai pH dengan kepekatan ion H⁺ dan OH⁻.§§Calculate pH/pOH values and experiment the relationship between pH and H⁺/OH⁻ concentration." },
            { code: "6.3.1–6.4.2", text: "Membezakan asid/alkali kuat dan lemah serta merumuskan tindak balas kimia asid dan alkali.§§Distinguish strong/weak acids and alkalis and summarise their chemical reactions." }
          ]
        },
        {
          code: "6.5–6.7",
          title: "Kepekatan, Larutan Piawai & Peneutralan (Pentitratan)§§Concentration, Standard Solution & Neutralisation (Titration)",
          sps: [
            { code: "6.5.1–6.5.2", text: "Menyatakan maksud kepekatan (g dm⁻³ & mol dm⁻³) dan menyelesaikan masalah penghitungan kemolaran.§§State the meaning of concentration (g dm⁻³ & mol dm⁻³) and solve molarity calculation problems." },
            { code: "6.6.1–6.6.3", text: "Menyediakan larutan piawai daripada pepejal dan melalui kaedah pencairan (M₁V₁ = M₂V₂).§§Prepare standard solutions from solid and via dilution method (M₁V₁ = M₂V₂)." },
            { code: "6.7.1–6.7.3", text: "Menjalankan pentitratan asid-bes untuk menentukan takat akhir dan menyelesaikan masalah peneutralan.§§Conduct acid-base titration to determine end point and solve neutralisation problems." }
          ]
        },
        {
          code: "6.8–6.11",
          title: "Garam, Penyediaan Garam, Tindakan Haba & Analisis Kualitatif§§Salts, Salt Preparation, Action of Heat & Qualitative Analysis",
          sps: [
            { code: "6.8.1–6.9.4", text: "Mengeksperimen keterlarutan garam, menyediakan garam terlarutkan & tak terlarutkan serta membina persamaan ion (kaedah perubahan berterusan).§§Experiment salt solubility, prepare soluble & insoluble salts and construct ionic equations (continuous variation)." },
            { code: "6.10.1–6.10.2", text: "Memerihal ujian pengesahan gas dan mengeksperimen kesan haba ke atas garam karbonat serta garam nitrat.§§Describe confirmatory gas tests and experiment the effect of heat on carbonate and nitrate salts." },
            { code: "6.11.1–6.11.2", text: "Menjalankan ujian anion (CO₃²⁻, Cl⁻, SO₄²⁻, NO₃⁻), ujian kation (NaOH & NH₃) dan ujian pengesahan Fe²⁺, Fe³⁺, Pb²⁺, NH₄⁺.§§Carry out anion tests, cation tests (NaOH & NH₃) and confirmatory tests for Fe²⁺, Fe³⁺, Pb²⁺, NH₄⁺." }
          ]
        }
      ]
    },
    "T4-B7": {
      skList: [
        {
          code: "7.1",
          title: "Penentuan Kadar Tindak Balas§§Determining Rate of Reaction",
          sps: [
            { code: "7.1.1–7.1.3", text: "Mengelaskan tindak balas cepat/perlahan, menerangkan maksud kadar tindak balas dan mengenal pasti perubahan yang boleh diperhatikan.§§Classify fast/slow reactions, explain rate of reaction and identify observable changes." },
            { code: "7.1.4–7.1.5", text: "Menentukan kadar tindak balas purata dan kadar tindak balas pada masa tertentu (tangen graf) serta menyelesaikan masalah.§§Determine average rate and instantaneous rate (graph tangent) and solve numerical problems." }
          ]
        },
        {
          code: "7.2–7.3",
          title: "Faktor yang Mempengaruhi Kadar Tindak Balas & Aplikasinya§§Factors Affecting Rate of Reaction & Applications",
          sps: [
            { code: "7.2.1", text: "Mengeksperimen kesan saiz bahan tindak balas, kepekatan, suhu dan kehadiran mangkin terhadap kadar tindak balas.§§Investigate through experiments the effects of size, concentration, temperature and catalyst on rate of reaction." },
            { code: "7.3.1", text: "Menerangkan aplikasi faktor yang mempengaruhi kadar tindak balas dalam kehidupan harian dan industri (cth: Proses Haber, Proses Sentuh).§§Explain applications of factors affecting rate of reaction in daily life and industry." }
          ]
        },
        {
          code: "7.4",
          title: "Teori Perlanggaran§§Collision Theory",
          sps: [
            { code: "7.4.1–7.4.2", text: "Memerihal Teori Perlanggaran, tenaga pengaktifan (Eₐ) dan menerangkan kesan faktor kadar menggunakan frekuensi perlanggaran berkesan.§§Describe Collision Theory, activation energy (Eₐ) and explain rate factors using frequency of effective collisions." },
            { code: "7.4.3", text: "Mentafsir gambar rajah profil tenaga bagi tindak balas eksotermik dan endotermik (dengan dan tanpa mangkin).§§Interpret energy profile diagrams for exothermic and endothermic reactions (with and without catalyst)." }
          ]
        }
      ]
    },
    "T4-B8": {
      skList: [
        {
          code: "8.1",
          title: "Aloi dan Kepentingannya§§Alloy and Its Importance",
          sps: [
            { code: "8.1.1", text: "Memerihal dengan contoh aloi (gangsa, loyang, keluli, duralumin, piuter) dan komposisinya.§§Describe examples of alloys and their compositions." },
            { code: "8.1.2–8.1.3", text: "Mengeksperimen perbandingan kekerasan serta ketahanan kakisan aloi dengan logam tulen dan mewajarkan penggunaannya.§§Compare hardness and corrosion resistance of alloys vs pure metals through experiment and justify their uses." }
          ]
        },
        {
          code: "8.2–8.4",
          title: "Kaca, Seramik & Bahan Komposit§§Glass, Ceramic & Composite Materials",
          sps: [
            { code: "8.2.1", text: "Memerihal jenis kaca (silika terlakur, soda kapur, borosilikat, plumbum), sifat dan kegunaannya.§§Describe types of glass, their properties and uses." },
            { code: "8.3.1–8.3.3", text: "Memerihal seramik tradisional dan seramik termaju serta kegunaannya dalam pelbagai bidang.§§Describe traditional and advanced ceramics and their applications." },
            { code: "8.4.1–8.4.3", text: "Menyatakan maksud bahan komposit (konkrit diperkukuhkan, gentian kaca, gentian optik, kaca fotokromik, superkonduktor) dan membandingkan sifatnya.§§State composite materials and compare their properties with original components." }
          ]
        }
      ]
    },
    "T5-B1": {
      skList: [
        {
          code: "9.1",
          title: "Pengoksidaan dan Penurunan§§Oxidation and Reduction",
          sps: [
            { code: "9.1.1", text: "Memerihal tindak balas redoks melalui penambahan/kehilangan oksigen, hidrogen, pemindahan elektron dan perubahan nombor pengoksidaan.§§Describe redox reactions via oxygen, hydrogen, electron transfer and oxidation number changes." },
            { code: "9.1.2–9.1.3", text: "Menerangkan pertukaran ion Fe²⁺ ↔ Fe³⁺ serta tindak balas penyesaran logam dan penyesaran halogen.§§Explain conversion of Fe²⁺ ↔ Fe³⁺ ions and displacement reactions of metals and halogens." }
          ]
        },
        {
          code: "9.2–9.3",
          title: "Keupayaan Elektrod Piawai (E°) & Sel Kimia§§Standard Electrode Potential (E°) & Chemical Cell",
          sps: [
            { code: "9.2.1–9.2.2", text: "Memerihal keupayaan elektrod piawai (E°) dan menentukan agen pengoksidaan serta agen penurunan berdasarkan nilai E°.§§Describe standard electrode potential (E°) and determine oxidising/reducing agents using E° values." },
            { code: "9.3.1", text: "Menerangkan tindak balas redoks dalam sel kimia, menulis notasi sel dan menghitung voltan sel (E°sel = E°katod − E°anod).§§Explain redox in chemical cells, write cell notation and calculate cell voltage." }
          ]
        },
        {
          code: "9.4–9.6",
          title: "Sel Elektrolisis, Pengekstrakan Logam & Pengaratan§§Electrolytic Cell, Extraction of Metals & Rusting",
          sps: [
            { code: "9.4.1–9.4.5", text: "Mengkaji elektrolisis sebatian lebur & larutan akueus (faktor E°, kepekatan, jenis elektrod), penyaduran dan penulenan logam.§§Investigate electrolysis of molten & aqueous solutions, electroplating and purification of metals." },
            { code: "9.5.1–9.5.2", text: "Menerangkan pengekstrakan logam (elektrolisis bauksit, penurunan bijih besi dengan karbon dalam relau bagas, tindak balas termit).§§Explain extraction of metals via electrolysis, carbon reduction in blast furnace and thermite reaction." },
            { code: "9.6.1–9.6.2", text: "Memerihal mekanisme kakisan/pengaratan besi dan mengeksperimen cara mencegah pengaratan (perlindungan korban, pengaloian).§§Describe mechanism of iron rusting and experiment methods to prevent rusting." }
          ]
        }
      ]
    },
    "T5-B2": {
      skList: [
        {
          code: "10.1–10.2",
          title: "Jenis Sebatian Karbon & Siri Homolog§§Types of Carbon Compounds & Homologous Series",
          sps: [
            { code: "10.1.1–10.1.2", text: "Memahami sebatian karbon (organik/tak organik, hidrokarbon tepu/tak tepu) dan penyulingan berperingkat petroleum.§§Understand carbon compounds and fractional distillation of petroleum." },
            { code: "10.2.1–10.2.3", text: "Menerangkan 6 siri homolog (alkana, alkena, alkuna, alkohol, asid karboksilik, ester): formula am, kumpulan berfungsi, penamaan IUPAC & sifat fizik.§§Explain 6 homologous series: general formula, functional group, IUPAC naming & physical properties." }
          ]
        },
        {
          code: "10.3",
          title: "Sifat Kimia dan Saling Pertukaran antara Siri Homolog§§Chemical Properties and Interconversion between Homologous Series",
          sps: [
            { code: "10.3.1", text: "Memerihal sifat kimia alkana (pembakaran, penukargantian), alkena (penambahan, pempolimeran), alkohol (penapaian, penghidratan, pengoksidaan, pendehidratan) dan asid karboksilik.§§Describe chemical properties of alkanes, alkenes, alcohols and carboxylic acids." },
            { code: "10.3.2", text: "Menjalankan aktiviti pengesteran (alkohol + asid karboksilik → ester + air) dengan mangkin asid sulfurik pekat.§§Carry out esterification (alcohol + carboxylic acid → ester + water) with concentrated H₂SO₄ catalyst." }
          ]
        },
        {
          code: "10.4",
          title: "Isomer dan Penamaan Mengikut IUPAC§§Isomers and Naming Based on IUPAC",
          sps: [
            { code: "10.4.1–10.4.3", text: "Memerihal keisomeran struktur, membina dan menamakan isomer bagi alkana, alkena, alkuna dan alkohol mengikut sistem IUPAC serta kegunaan siri homolog.§§Describe structural isomerism, construct and name isomers using IUPAC rules and explain uses." }
          ]
        }
      ]
    },
    "T5-B3": {
      skList: [
        {
          code: "11.1",
          title: "Perubahan Haba dalam Tindak Balas§§Heat Change in Reactions",
          sps: [
            { code: "11.1.1–11.1.2", text: "Mendeduksi tindak balas eksotermik (ΔH negatif) dan endotermik (ΔH positif) melalui aktiviti serta mentafsir gambar rajah aras tenaga.§§Deduce exothermic and endothermic reactions through activities and interpret energy level diagrams." },
            { code: "11.1.3", text: "Menghubungkaitkan perubahan haba tindak balas dengan pemutusan dan pembentukan ikatan kimia.§§Relate heat change in reactions with bond breaking and bond formation." }
          ]
        },
        {
          code: "11.2–11.3",
          title: "Haba Tindak Balas & Aplikasi dalam Kehidupan Harian§§Heat of Reaction & Applications in Daily Life",
          sps: [
            { code: "11.2.1–11.2.2", text: "Menentukan haba pemendakan dan haba penyesaran melalui aktiviti makmal serta menghitung ΔH menggunakan Q = mcθ.§§Determine heat of precipitation and heat of displacement via lab activities and calculate ΔH using Q = mcθ." },
            { code: "11.2.3–11.2.4", text: "Membandingkan haba peneutralan (asid/alkali kuat vs lemah) dan menentukan haba pembakaran alkohol.§§Compare heat of neutralisation and determine heat of combustion of alcohols." },
            { code: "11.3.1–11.3.2", text: "Menyatakan contoh aplikasi tindak balas eksotermik/endotermik (pek panas/sejuk) dan menganalisis nilai bahan api.§§State applications (hot/cold packs) and analyse fuel values." }
          ]
        }
      ]
    },
    "T5-B4": {
      skList: [
        {
          code: "12.1",
          title: "Polimer§§Polymer",
          sps: [
            { code: "12.1.1–12.1.2", text: "Menerangkan polimer semula jadi/sintetik serta menjalankan pempolimeran penambahan dan pempolimeran kondensasi (sintesis nilon).§§Explain natural/synthetic polymers and carry out addition & condensation polymerisation (nylon synthesis)." },
            { code: "12.1.3", text: "Mewajarkan penggunaan polimer dalam kehidupan harian dan impak pencemaran polimer sintetik.§§Justify uses of polymers and environmental impact of synthetic polymers." }
          ]
        },
        {
          code: "12.2–12.3",
          title: "Getah Asli & Getah Sintetik§§Natural Rubber & Synthetic Rubber",
          sps: [
            { code: "12.2.1–12.2.2", text: "Menerangkan monomer isoprena, struktur lateks, mengeksperimen penggumpalan lateks serta penghasilan produk getah.§§Explain isoprene monomer, latex structure, experiment coagulation of latex and production of rubber products." },
            { code: "12.2.3–12.2.4", text: "Menjalankan proses pemvulkanan getah (rangkai silang sulfur) dan mengkaji perbandingan sifat kekenyalan getah tervulkan vs tak tervulkan.§§Carry out vulcanisation of rubber (sulphur cross-links) and compare elasticity of vulcanised vs unvulcanised rubber." },
            { code: "12.3.1–12.3.2", text: "Menerangkan jenis, ciri dan kegunaan getah sintetik (neoprena, SBR, silikon, tiokol, getah nitril).§§Explain types, characteristics and uses of synthetic rubbers." }
          ]
        }
      ]
    },
    "T5-B5": {
      skList: [
        {
          code: "13.1–13.2",
          title: "Minyak & Lemak dan Bahan Pencuci (Sabun & Detergen)§§Oils & Fats and Cleaning Agents (Soap & Detergent)",
          sps: [
            { code: "13.1.1–13.1.3", text: "Membandingkan minyak dan lemak (tepu vs tak tepu), penukaran lemak tak tepu kepada tepu (penghidrogenan) dan kegunaannya.§§Compare oils and fats (saturated vs unsaturated), hydrogenation and their uses." },
            { code: "13.2.1–13.2.3", text: "Menghuraikan saponifikasi penyediaan sabun, tindakan pencucian sabun/detergen serta membandingkan keberkesanan dalam air liat.§§Describe saponification, cleansing action of soap/detergent and compare effectiveness in hard water." }
          ]
        },
        {
          code: "13.3–13.4",
          title: "Bahan Tambah Makanan, Ubat-ubatan & Bahan Kosmetik§§Food Additives, Medicines & Cosmetics",
          sps: [
            { code: "13.3.1–13.3.2", text: "Menghuraikan jenis bahan tambah makanan (pengawet, pengantioksida, perisa, penstabil, pengemulsi, pemekat, pewarna) dan mewajarkan penggunaannya.§§Describe types of food additives and justify their uses." },
            { code: "13.4.1–13.4.4", text: "Menerangkan ubat tradisional & moden (analgesik, antimikrob, psikotik, antialergi, kortikosteroid) serta bahan asas dan keselamatan kosmetik.§§Explain traditional & modern medicines and basic ingredients/safety of cosmetics." }
          ]
        },
        {
          code: "13.5–13.6",
          title: "Nanoteknologi & Teknologi Hijau dalam Pengurusan Sisa Industri§§Nanotechnology & Green Technology in Industrial Waste Management",
          sps: [
            { code: "13.5.1–13.5.3", text: "Menerangkan maksud nanoteknologi, struktur dan kegunaan grafen serta aplikasinya dalam semikonduktor, perubatan dan kosmetik.§§Explain nanotechnology, structure/uses of graphene and its applications." },
            { code: "13.6.1–13.6.3", text: "Menerangkan Teknologi Hijau, rawatan air sisa (elektrokoagulasi) dan pengurusan sisa pepejal/e-sisa secara lestari.§§Explain Green Technology, wastewater treatment (electrocoagulation) and sustainable waste management." }
          ]
        }
      ]
    }
  };

  /* ========================================================================
     2. PEMETAAN TAHAP PENGUASAAN PBD (TP1 - TP6) & INTERVENSI KLINIK ASAS
     ======================================================================== */
  const CHAPTER_CLINIC_MAP = {
    "T4-B1": { tab: "asas", topic: "Batu Asas 1: Konsep Jirim & Keselamatan Makmal§§Pillar 1: Basic Matter & Lab Safety" },
    "T4-B2": { tab: "asas", topic: "Batu Asas 1 & Kad Imbas Struktur Atom / Susunan Elektron§§Pillar 1 & Atomic Structure / Electron Arrangement Flashcards" },
    "T4-B3": { tab: "bengkel", topic: "Bengkel Formula (Kaedah Silang) & Pengimbang Persamaan Kimia§§Formula Workshop (Cross-Over) & Equation Balancer" },
    "T4-B4": { tab: "asas", topic: "Batu Asas 2 & Kad Imbas Kumpulan 1, 17 & Jadual Berkala§§Pillar 2 & Periodic Table Flashcards" },
    "T4-B5": { tab: "asas", topic: "Batu Asas 2: Ikatan Ion vs Kovalen & Kad Imbas Ion§§Pillar 2: Ionic vs Covalent Bonds & Ion Flashcards" },
    "T4-B6": { tab: "bengkel", topic: "Bengkel Formula Garam/Ion & Batu Asas 5 (Keterlarutan NO ANaK)§§Salt/Ion Formula Workshop & Pillar 5 (NO ANaK Solubility)" },
    "T4-B7": { tab: "misi", topic: "Misi Lulus 15 Soalan (Kadar Tindak Balas & Kata Kunci Skema)§§15-Question Pass Mission (Rate of Reaction & Scheme Keywords)" },
    "T4-B8": { tab: "asas", topic: "Kad Imbas Aloi, Kaca, Seramik & Bahan Komposit§§Alloys, Glass, Ceramics & Composites Flashcards" },
    "T5-B1": { tab: "bengkel", topic: "Batu Asas 5 (OIL RIG / Redoks) & Bengkel Persamaan Ion§§Pillar 5 (OIL RIG / Redox) & Ionic Equation Workshop" },
    "T5-B2": { tab: "misi", topic: "Misi Lulus 15 Soalan (Siri Homolog & Pengesteran)§§15-Question Pass Mission (Homologous Series & Esterification)" },
    "T5-B3": { tab: "misi", topic: "Misi Lulus 15 Soalan (Pengiraan Q = mcθ & Tanda ΔH)§§15-Question Pass Mission (Q = mcθ & ΔH Sign)" },
    "T5-B4": { tab: "asas", topic: "Kad Imbas Polimer, Lateks & Pemvulkanan Getah§§Polymers, Latex & Rubber Vulcanisation Flashcards" },
    "T5-B5": { tab: "pelan", topic: "Pelan 7 Hari Lulus Kimia & Semakan Sabun/Detergen§§7-Day Pass Plan & Soap/Detergent Review" }
  };

  function getPbdBand(pct) {
    const score = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    if (score <= 39) {
      return {
        band: "TP1 - TP2",
        exact: score < 20 ? "TP1" : "TP2",
        shortLabel: "Pemulihan / Klinik Asas§§Remedial / Basic Clinic",
        actionText: "Murid berada pada tahap asas (TP1–TP2). Disyorkan melengkapkan modul Klinik Asas & kad imbas sebelum mengulang kuiz.§§Student is at foundational level (TP1–TP2). Complete Basic Clinic & flashcards before retrying quizzes.",
        tier: "low",
        pillClass: "pill-pink",
        badgeClass: "tp-badge-low"
      };
    }
    if (score <= 69) {
      return {
        band: "TP3 - TP4",
        exact: score < 55 ? "TP3" : "TP4",
        shortLabel: "Pengukuhan & Aplikasi§§Reinforcement & Application",
        actionText: "Murid menguasai konsep asas (TP3–TP4). Teruskan latihan aplikasi, simulasi Amali Wajib 3D dan semakan persamaan kimia.§§Student grasps core concepts (TP3–TP4). Continue application drills, 3D compulsory labs and equation practice.",
        tier: "mid",
        pillClass: "pill-amber",
        badgeClass: "tp-badge-mid"
      };
    }
    return {
      band: "TP5 - TP6",
      exact: score < 85 ? "TP5" : "TP6",
      shortLabel: "Pengayaan & KBAT§§Enrichment & HOTS",
      actionText: "Penguasaan cemerlang (TP5–TP6)! Fokus pada soalan KBAT Kertas 2/3 SPM dan elakkan 24 perangkap kata kunci pemeriksa.§§Excellent mastery (TP5–TP6)! Focus on Paper 2/3 HOTS questions and avoid the 24 examiner keyword traps.",
      tier: "high",
      pillClass: "pill-lime",
      badgeClass: "tp-badge-high"
    };
  }

  function getChapterClinicIntervention(chapterId) {
    return CHAPTER_CLINIC_MAP[chapterId] || {
      tab: "asas",
      topic: "Klinik Asas & Misi Lulus Kimia SPM§§Basic Clinic & SPM Chemistry Pass Mission"
    };
  }

  /* ========================================================================
     3. KESELAMATAN MAKMAL & PELUPUSAN SISA BAHAN KIMIA (46 AMALI WAJIB KPM)
     ======================================================================== */
  const AMALI_SAFETY_MAP = {
    a_t4_01: {
      risk: "asas",
      hazards: "Air panas (80 °C) dan radas kaca panas daripada penunu Bunsen berisiko menyebabkan lecuran haba.§§Hot water (80 °C) and heated glassware from Bunsen burner pose thermal burn hazards.",
      ppe: "Gogal keselamatan, kot makmal dan penyepit bikar/sarung tangan tahan haba apabila mengendalikan bikar panas.§§Safety goggles, lab coat and beaker tongs/heat-resistant gloves when handling hot beakers.",
      disposal: "Sejukkan larutan garam tepu terlebih dahulu sebelum dituang ke dalam sinki bersama aliran air paip yang banyak (Piawaian KPM: garam bukan toksik).§§Cool saturated salt solution before pouring down the sink with plenty of running tap water (MOE standard: non-toxic salt)."
    },
    a_t4_02: {
      risk: "tinggi",
      hazards: "Naftalena (C₁₀H₈) bersifat mudah terbakar dan menghasilkan wap toksik/merengsa jika terhidu berterusan; jangan panaskan naftalena secara terus atas api.§§Naphthalene (C₁₀H₈) is flammable and emits toxic/irritating vapours if inhaled; never heat directly over an open flame.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan dijalankan di ruang berventilasi baik atau kebuk wasap.§§Safety goggles, nitrile gloves, lab coat and conduct in a well-ventilated area or fume chamber.",
      disposal: "JANGAN buang naftalena cair ke dalam sinki (membeku & menyumbat paip serta mencemar air). Biarkan membeku dalam tabung didih dan simpan/kumpul dalam botol sisa pepejal organik berlabel.§§DO NOT pour molten naphthalene into the sink. Allow to solidify and collect in a labelled solid organic waste container."
    },
    a_t4_03: {
      risk: "sederhana",
      hazards: "Pita magnesium terbakar dengan nyalaan putih amat terang (sinaran UV merosakkan retina) serta mangkuk pijar panas bersuhu tinggi.§§Magnesium ribbon burns with blinding bright white light (UV eye hazard) and crucible becomes extremely hot.",
      ppe: "Gogal keselamatan, kot makmal, penyepit mangkuk pijar; elakkan merenung terus nyalaan magnesium yang sedang terbakar.§§Safety goggles, lab coat, crucible tongs; never stare directly at burning magnesium flame.",
      disposal: "Biarkan mangkuk pijar sejuk sepenuhnya di atas alas seramik. Kumpul serbuk putih MgO ke dalam bekas sisa pepejal bukan organik berlabel (bukan ke dalam sinki).§§Allow crucible to cool completely on ceramic mat. Collect white MgO powder into a labelled inorganic solid waste bin."
    },
    a_t4_04: {
      risk: "tinggi",
      hazards: "Gas hidrogen (H₂) amat mudah terbakar dan meletup jika bercampur udara; asid hidroklorik cair bersifat mengakis; kuprum(II) oksida berbahaya jika terhidu.§§Hydrogen gas (H₂) is highly flammable/explosive with air; dilute HCl is corrosive; copper(II) oxide dust is harmful if inhaled.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan skrin keselamatan; alirkan H₂ sehingga semua udara disingkirkan sebelum menyalakan api.§§Safety goggles, nitrile gloves, lab coat and safety screen; flush all air with H₂ before igniting.",
      disposal: "Sisa asid daripada penjana H₂ dineutralkan dengan NaHCO₃ sebelum dicairkan; logam kuprum & sisa CuO dikumpul ke dalam botol sisa logam berat berlabel KPM.§§Neutralise residual acid with NaHCO₃ before diluting; collect copper/CuO solids in a labelled MOE heavy metal waste bottle."
    },
    a_t4_05: {
      risk: "tinggi",
      hazards: "Logam alkali (Li, Na, K) sangat reaktif dengan air/kelembapan (percikan api & letupan kecil), menghasilkan larutan alkali mengakis; gas Cl₂ amat beracun.§§Alkali metals (Li, Na, K) react violently with water (sparks/explosions) forming corrosive alkalis; Cl₂ gas is highly toxic.",
      ppe: "Gogal keselamatan, pelindung muka/skrin keselamatan, sarung tangan nitril, forsep (JANGAN sentuh dengan tangan) dan WAJIB kebuk wasap bagi tindak balas Cl₂.§§Safety goggles, safety shield, nitrile gloves, forceps (NEVER touch by hand) and MANDATORY fume chamber for Cl₂.",
      disposal: "Potong saiz sebesar kacang hijau sahaja. Neutralkan larutan hidroksida (LiOH/NaOH/KOH) dengan asid cair (pH 6–8) sebelum dituang ke sinki; baki logam alkali mesti dikembalikan ke dalam minyak parafin.§§Use pea-sized pieces only. Neutralise hydroxide solutions (pH 6–8) before draining; return unused metals into paraffin oil."
    },
    a_t4_06: {
      risk: "sederhana",
      hazards: "Asid nitrik (HNO₃) dan natrium hidroksida (NaOH) bersifat mengakis; oksida bukan logam (P₄O₁₀, SO₂) merengsa salur pernafasan dan mata.§§Nitric acid (HNO₃) and NaOH are corrosive; non-metal oxides (P₄O₁₀, SO₂) irritate eyes and respiratory tract.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan kebuk wasap semasa menguji oksida sulfur/fosforus.§§Safety goggles, nitrile gloves, lab coat and fume chamber when testing sulphur/phosphorus oxides.",
      disposal: "Campurkan sisa larutan asid dan alkali untuk meneutralkan (uji pH 6–8) sebelum dilupus dengan air mengalir; pepejal oksida tidak larut (SiO₂, Al₂O₃) dibuang ke tong sisa pepejal berlabel.§§Neutralise acidic and alkaline filtrates (pH 6–8) before flushing; place insoluble oxide solids into labelled solid waste."
    },
    a_t4_07: {
      risk: "tinggi",
      hazards: "Leburan plumbum(II) bromida (PbBr₂) mengandungi logam berat toksik dan membebaskan wap bromin perang beracun; pelarut organik (propanon/sikloheksana) mudah terbakar.§§Molten PbBr₂ contains toxic heavy metal and releases toxic brown bromine fumes; organic solvents are highly flammable.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan WAJIB kebuk wasap semasa memanaskan PbBr₂; jauhkan pelarut organik daripada nyalaan api.§§Safety goggles, nitrile gloves, lab coat and MANDATORY fume chamber for heating PbBr₂; keep organic solvents away from flames.",
      disposal: "Kumpul sisa pepejal PbBr₂ dalam botol sisa logam berat berlabel (larangan keras ke sinki); tuang sisa pelarut organik ke dalam botol sisa pelarut organik berlabel KPM.§§Collect PbBr₂ in labelled heavy-metal waste; pour organic solvents into labelled MOE organic waste bottle (never sink)."
    },
    a_t4_08: {
      risk: "sederhana",
      hazards: "Pepejal asid oksalik (C₂H₂O₄) berbahaya jika tertelan/merengsa kulit; pelet natrium hidroksida (NaOH) bersifat mengakis kuat dan membebaskan haba (eksotermik) apabila larut dalam air.§§Solid oxalic acid (C₂H₂O₄) is harmful/irritant; solid sodium hydroxide (NaOH) pellets are strongly corrosive and dissolve exothermically in water.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal; kendalikan pelet NaOH dan pepejal asid oksalik menggunakan spatula kering (elakkan sentuhan tangan).§§Safety goggles, nitrile gloves, lab coat; handle NaOH pellets and solid oxalic acid with a dry spatula (avoid skin contact).",
      disposal: "Cairkan dan neutralkan baki larutan asid oksalik dan NaOH (pH 6–8) sebelum dituang ke dalam sinki bersama air mengalir yang banyak.§§Dilute and neutralise leftover oxalic acid and NaOH solutions (pH 6–8) before flushing down the sink with excess running water."
    },
    a_t4_09: {
      risk: "sederhana",
      hazards: "Asid hidroklorik (HCl) dan natrium hidroksida (NaOH) bersifat mengakis kepada kulit dan mata apabila tercicir.§§Hydrochloric acid (HCl) and sodium hydroxide (NaOH) are corrosive to skin and eyes.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; gunakan pengisi pipet (JANGAN sedut dengan mulut).§§Safety goggles, nitrile gloves and lab coat; use pipette filler (NEVER pipette by mouth).",
      disposal: "Campurkan baki larutan asid dan alkali bagi tujuan peneutralan (pH 6–8) sebelum dituang ke dalam sinki bersama air mengalir yang banyak.§§Combine leftover acid and alkali solutions to neutralise (pH 6–8) before flushing down the sink with excess water."
    },
    a_t4_10: {
      risk: "sederhana",
      hazards: "Asid cair (HCl/HNO₃/H₂SO₄) bersifat mengakis; tindak balas dengan logam reaktif menghasilkan gas H₂ mudah terbakar; kuprum(II) oksida berbahaya jika tertelan.§§Dilute acids are corrosive; reaction with reactive metals evolves flammable H₂ gas; CuO is harmful if swallowed.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; halakan mulut tabung uji menjauhi muka semasa pemanasan.§§Safety goggles, nitrile gloves and lab coat; point test tube mouth away from face during heating.",
      disposal: "Sisa larutan garam kuprum (Cu²⁺) WAJIB dikumpul ke dalam botol sisa logam berat berlabel; baki asid lain dineutralkan dengan NaHCO₃ sebelum dicairkan.§§Copper salt (Cu²⁺) solutions MUST go into labelled heavy-metal waste bottle; neutralise other acid residues before diluting."
    },
    a_t4_11: {
      risk: "sederhana",
      hazards: "Larutan alkali (NaOH/KOH) bersifat mengakis (berisiko merosakkan kornea); pemanasan dengan garam ammonium membebaskan gas ammonia (NH₃) berbau sengit dan merengsa.§§Alkalis are corrosive (severe eye hazard); heating with ammonium salts liberates pungent, irritating NH₃ gas.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal; lakukan pemanasan garam ammonium di ruang berventilasi baik/kebuk wasap.§§Safety goggles, nitrile gloves, lab coat; heat ammonium mixtures in a well-ventilated area or fume chamber.",
      disposal: "Kumpul mendakan hidroksida logam berat (Cu(OH)₂, Fe(OH)₂, Fe(OH)₃) ke dalam botol sisa logam berat berlabel; neutralkan baki alkali dengan asid cair sebelum dilupus.§§Collect heavy-metal hydroxide precipitates in labelled heavy-metal waste; neutralise excess alkali before draining."
    },
    a_t4_12: {
      risk: "sederhana",
      hazards: "Pepejal NaOH/Na₂CO₃ bersifat mengakis/merengsa (pelarutan NaOH membebaskan haba eksotermik); radas kelalang volumetrik kaca halus mudah pecah.§§Solid NaOH/Na₂CO₃ is corrosive/irritant (dissolving NaOH is exothermic); glass volumetric flasks are fragile.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal; gunakan spatula kering dan pengisi pipet semasa pencairan.§§Safety goggles, nitrile gloves, lab coat; use dry spatula and pipette filler during dilution.",
      disposal: "Simpan larutan piawai berlabel untuk kegunaan pentitratan kelas; baki larutan alkali yang tidak digunakan dineutralkan (pH 6–8) sebelum dibuang ke sinki dengan air mengalir.§§Label and store standard solution for class titration; neutralise unused alkali (pH 6–8) before draining with running water."
    },
    a_t4_13: {
      risk: "sederhana",
      hazards: "Asid nitrik/hidroklorik dan larutan KOH bersifat mengakis; penunjuk fenolftalein mengandungi pelarut alkohol mudah terbakar; buret kaca panjang mudah patah.§§Nitric/hydrochloric acid and KOH are corrosive; phenolphthalein contains flammable alcohol; glass burettes are fragile.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal; guna corong turas rendah paras mata semasa mengisi buret dan guna pengisi pipet.§§Safety goggles, nitrile gloves, lab coat; fill burette below eye level with funnel and use pipette filler.",
      disposal: "Larutan hasil pentitratan yang telah neutral (pH ~7) boleh dituang ke sinki bersama air mengalir; neutralkan lebihan asid/KOH dalam buret sebelum dicuci.§§Neutralised titration mixtures (pH ~7) can be flushed with running water; neutralise leftover burette acid/KOH before rinsing."
    },
    a_t4_14: {
      risk: "sederhana",
      hazards: "Sebahagian garam ujian (plumbum(II) nitrat, barium klorida, kuprum(II) sulfat) mengandungi ion logam berat yang toksik kepada manusia dan hidupan akuatik.§§Some test salts (Pb(NO₃)₂, BaCl₂, CuSO₄) contain heavy metal ions toxic to humans and aquatic life.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; basuh tangan bersih selepas selesai eksperimen.§§Safety goggles, nitrile gloves and lab coat; wash hands thoroughly after the experiment.",
      disposal: "ASINGKAN dan tuang semua larutan/pepejal garam logam berat (Pb²⁺, Ba²⁺, Cu²⁺, Ag⁺) ke dalam botol sisa logam berat berlabel KPM. JANGAN tuang ke dalam sinki.§§SEGREGATE all heavy-metal salts (Pb²⁺, Ba²⁺, Cu²⁺, Ag⁺) into labelled MOE heavy-metal waste bottle. NEVER pour into sink."
    },
    a_t4_15: {
      risk: "sederhana",
      hazards: "Asid sulfurik/nitrik panas bersifat sangat mengakis; larutan CuSO₄ adalah toksik kepada persekitaran; mangkuk penyejat dan bikar panas berisiko melecur.§§Hot sulphuric/nitric acid is highly corrosive; CuSO₄ is environmentally toxic; hot evaporating dishes pose burn hazards.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan penyepit mangkuk penyejat semasa penyejatan/penghabluran.§§Safety goggles, nitrile gloves, lab coat and evaporating dish tongs during evaporation/crystallisation.",
      disposal: "Simpan hablur garam tulen dalam botol spesimen berlabel; turasan sisa garam kuprum/zink dikumpul ke dalam botol sisa logam berat berlabel KPM.§§Store pure salt crystals in labelled specimen bottles; collect residual Cu/Zn filtrates in labelled MOE heavy-metal waste."
    },
    a_t4_16: {
      risk: "tinggi",
      hazards: "Plumbum(II) nitrat (Pb(NO₃)₂) dan plumbum(II) iodida (PbI₂) adalah bahan toksik logam berat (berbahaya jika tertelan/terserap); barium/argentum juga toksik.§§Lead(II) nitrate and lead(II) iodide are toxic heavy metal compounds; barium/silver salts are also toxic.",
      ppe: "Gogal keselamatan, sarung tangan nitril wajib, kot makmal; elakkan sentuhan kulit dan basuh tangan dengan sabun selepas amali.§§Safety goggles, mandatory nitrile gloves, lab coat; avoid skin contact and wash hands with soap afterwards.",
      disposal: "Kumpul kertas turas berisi mendakan PbI₂/BaSO₄/AgCl dan semua hasil turasan ke dalam bekas sisa logam berat berlabel KPM untuk pelupusan sisa terjadual.§§Collect filter papers with PbI₂/BaSO₄/AgCl precipitate and all filtrates into labelled MOE scheduled heavy-metal waste containers."
    },
    a_t4_17: {
      risk: "tinggi",
      hazards: "Larutan Pb(NO₃)₂ dan mendakan kuning PbI₂ mengandungi logam berat plumbum (Pb²⁺) yang toksik dan terkumpul secara biologi (bioakumulasi).§§Pb(NO₃)₂ solution and yellow PbI₂ precipitate contain toxic lead (Pb²⁺) heavy metal that bioaccumulates.",
      ppe: "Gogal keselamatan, sarung tangan nitril wajib, kot makmal; guna pengisi pipet/buret dan elak tumpahan atas meja.§§Safety goggles, mandatory nitrile gloves, lab coat; use pipette filler/burette and avoid bench spills.",
      disposal: "Tuang KESEMUA kandungan 7 tabung uji (mendakan PbI₂ dan larutan berlebihan) ke dalam botol sisa logam berat plumbum berlabel KPM. Larangan mutlak membuang ke sinki!§§Pour ALL contents of the 7 test tubes into the labelled MOE lead heavy-metal waste bottle. Strictly prohibited in sink!"
    },
    a_t4_18: {
      risk: "tinggi",
      hazards: "Pemanasan garam nitrat (Pb(NO₃)₂, Cu(NO₃)₂) membebaskan gas nitrogen dioksida (NO₂) berwarna perang yang sangat beracun dan mengakis paru-paru; baki oksida plumbum toksik.§§Heating nitrate salts releases highly toxic brown NO₂ gas (corrosive to lungs); lead oxide residue is toxic.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal, pemegang tabung uji dan WAJIB dijalankan di dalam kebuk wasap bagi garam nitrat.§§Safety goggles, nitrile gloves, lab coat, test tube holder and MANDATORY fume chamber for nitrate salts.",
      disposal: "Biarkan tabung uji sejuk; kumpul baki oksida logam berat (PbO, CuO, ZnO) ke dalam botol sisa pepejal logam berat berlabel KPM; jangan buang ke tong sampah biasa.§§Cool test tubes; collect heavy-metal oxide residues (PbO, CuO, ZnO) into labelled MOE heavy-metal solid waste."
    },
    a_t4_19: {
      risk: "tinggi",
      hazards: "Menggunakan asid pekat (H₂SO₄ pekat dalam ujian cincin perang NO₃⁻), asid nitrik, AgNO₃ (menghitamkan kulit), BaCl₂, Pb(NO₃)₂ dan larutan ammonia berbau sengit.§§Uses concentrated H₂SO₄ (brown ring test), HNO₃, AgNO₃ (stains skin), BaCl₂, Pb(NO₃)₂ and pungent NH₃ solution.",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal dan kebuk wasap semasa mengendalikan H₂SO₄ pekat dan ujian gas.§§Mandatory safety goggles, nitrile gloves, lab coat and fume chamber for conc. H₂SO₄ and gas tests.",
      disposal: "Asingkan semua sisa ujian kation/anion yang mengandungi logam berat (Pb²⁺, Cu²⁺, Ag⁺, Ba²⁺, Fe²⁺/³⁺) ke dalam botol sisa logam berat berlabel; neutralkan sisa asid terlebih dahulu.§§Segregate all heavy-metal test residues (Pb²⁺, Cu²⁺, Ag⁺, Ba²⁺, Fe²⁺/³⁺) into labelled heavy-metal waste; neutralise acidic wastes first."
    },
    a_t4_20: {
      risk: "sederhana",
      hazards: "Asid hidroklorik/sulfurik cair bersifat mengakis; tindak balas dengan logam reaktif membebaskan gas H₂ mudah terbakar.§§Dilute HCl/H₂SO₄ is corrosive; reaction with reactive metals evolves flammable H₂ gas.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; jauhkan nyalaan api daripada buret/kelalang gas H₂.§§Safety goggles, nitrile gloves and lab coat; keep flames away from H₂ gas delivery apparatus.",
      disposal: "Turas baki pepejal logam/marmar (CaCO₃) ke tong sisa pepejal; neutralkan larutan berasid dengan NaHCO₃ (pH 6–8) sebelum dibilas ke sinki dengan air mengalir.§§Filter unreacted metal/marble chips to solid waste; neutralise acidic solution with NaHCO₃ before flushing with water."
    },
    a_t4_21: {
      risk: "tinggi",
      hazards: "Tindak balas Na₂S₂O₃ + H₂SO₄ membebaskan gas sulfur dioksida (SO₂) yang beracun/mencetuskan asma; H₂O₂ (ujian mangkin MnO₂) adalah pengoksida kuat yang melunturkan kulit.§§Na₂S₂O₃ + H₂SO₄ releases toxic SO₂ gas (asthma trigger); H₂O₂ (with MnO₂ catalyst) is a strong oxidiser that burns skin.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal; WAJIB ruang berventilasi baik/kebuk wasap (terutama bagi murid asma) semasa eksperimen Na₂S₂O₃.§§Safety goggles, nitrile gloves, lab coat; MANDATORY ventilation/fume chamber (caution for asthmatic students) for Na₂S₂O₃.",
      disposal: "Turas mendakan sulfur kuning & serbuk mangkin MnO₂ ke dalam bekas sisa pepejal berlabel; neutralkan larutan berasid dengan Na₂CO₃ sebelum dilupus dengan air mengalir.§§Filter yellow sulphur precipitate & MnO₂ catalyst into labelled solid waste; neutralise acidic filtrate before draining."
    },
    a_t4_22: {
      risk: "asas",
      hazards: "Pemberat 1 kg yang digantung pada ketinggian 50 cm berisiko mencederakan jari atau kaki jika terjatuh secara tidak sengaja.§§Suspended 1 kg weight dropped from 50 cm poses crush/impact hazard to fingers and feet.",
      ppe: "Gogal keselamatan, kasut makmal bertutup penuh dan kot makmal; pastikan tangan berada jauh dari zon hentaman pemberat.§§Safety goggles, closed-toe lab shoes and lab coat; keep hands clear of the weight drop zone.",
      disposal: "Tiada sisa bahan kimia toksik. Bersihkan bongkah kuprum/gangsa dan bebola keluli, keringkan serta simpan semula ke dalam dulang radas makmal.§§No toxic chemical waste. Clean, dry and return copper/bronze blocks and steel balls to lab apparatus tray."
    },
    a_t5_01: {
      risk: "tinggi",
      hazards: "Asid sulfurik cair (mengakis), air bromin/air klorin (wap beracun & merengsa) serta larutan kalium dikromat(VI) berasid (K₂Cr₂O₇ bersifat karsinogenik/logam berat Cr⁶⁺).§§Dilute H₂SO₄ (corrosive), bromine/chlorine water (toxic vapours) and acidified K₂Cr₂O₇ (carcinogenic heavy metal Cr⁶⁺).",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal dan dijalankan di dalam kebuk wasap apabila menggunakan air bromin atau K₂Cr₂O₇.§§Mandatory safety goggles, nitrile gloves, lab coat and conduct in fume chamber when using bromine water or K₂Cr₂O₇.",
      disposal: "JANGAN tuang sisa K₂Cr₂O₇, KMnO₄ atau air bromin ke sinki. Kumpulkan semua kandungan tiub-U ke dalam botol sisa pengoksida/logam berat berlabel KPM.§§NEVER pour K₂Cr₂O₇, KMnO₄ or bromine water into sink. Collect all U-tube contents into labelled MOE oxidiser/heavy-metal waste."
    },
    a_t5_02: {
      risk: "tinggi",
      hazards: "Air bromin (Br₂) mengeluarkan wap toksik dan membakar kulit; serbuk zink halus mudah terbakar; NaOH pekat bersifat mengakis.§§Bromine water emits toxic vapours and burns skin; fine zinc powder is flammable; NaOH is corrosive.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan guna penitis di dalam kebuk wasap semasa menambah air bromin.§§Safety goggles, nitrile gloves, lab coat and dispense bromine water inside a fume chamber.",
      disposal: "Kumpul semua campuran ion ferum, zink dan bromin ke dalam botol sisa larutan tak organik/logam berat berlabel KPM.§§Collect all iron, zinc and bromine mixtures into a labelled MOE inorganic/heavy-metal waste bottle."
    },
    a_t5_03: {
      risk: "tinggi",
      hazards: "Air klorin dan air bromin beracun; pelarut 1,1,1-trikloroetana / sikloheksana adalah bahan meruap mudah terbakar/toksik; larutan Cu(NO₃)₂ & AgNO₃ ialah logam berat.§§Chlorine/bromine water is toxic; 1,1,1-trichloroethane/cyclohexane is volatile/flammable; Cu(NO₃)₂ & AgNO₃ are heavy metals.",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal dan WAJIB kebuk wasap bagi ujian penyesaran halogen; jauhkan daripada nyalaan api.§§Mandatory safety goggles, nitrile gloves, lab coat and fume chamber for halogen displacement; keep away from flames.",
      disposal: "Asingkan lapisan organik berhalogen ke dalam botol sisa pelarut organik berhalogen; sisa larutan garam Cu²⁺/Pb²⁺/Ag⁺ ke botol sisa logam berat berlabel KPM.§§Segregate halogenated organic layer into halogenated organic waste; Cu²⁺/Pb²⁺/Ag⁺ solutions into heavy-metal waste."
    },
    a_t5_04: {
      risk: "sederhana",
      hazards: "Larutan elektrolit garam logam berat (CuSO₄, ZnSO₄, Pb(NO₃)₂, FeSO₄) toksik kepada hidupan akuatik; tepi kepingan logam tajam boleh melukakan jari.§§Heavy-metal electrolytes (CuSO₄, ZnSO₄, Pb(NO₃)₂) are aquatic toxins; sharp metal strip edges may cut fingers.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; gosok kepingan logam dengan kertas pasir secara berhati-hati.§§Safety goggles, nitrile gloves and lab coat; sand metal strips carefully.",
      disposal: "Tapis dan simpan elektrolit untuk kegunaan semula kelas atau tuang baki larutan logam berat ke dalam botol sisa logam berat berlabel KPM (bukan ke sinki).§§Store electrolytes for reuse or dispose leftover heavy-metal solutions into labelled MOE heavy-metal waste (not sink)."
    },
    a_t5_05: {
      risk: "tinggi",
      hazards: "Elektrolisis leburan PbBr₂ membebaskan gas bromin (Br₂) berwarna perang yang sangat beracun dan mengakis; leburan plumbum bersuhu tinggi (~400 °C) dan logam berat toksik.§§Electrolysis of molten PbBr₂ evolves highly toxic brown Br₂ gas; molten lead is ~400 °C and toxic.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan WAJIB 100% dijalankan di dalam kebuk wasap yang berfungsi dengan cermin penutup diturunkan.§§Safety goggles, nitrile gloves, lab coat and 100% MANDATORY inside a working fume chamber with sash lowered.",
      disposal: "Matikan bekalan elektrik dan sejukkan mangkuk pijar sepenuhnya. Kumpul pepejal Pb dan PbBr₂ ke dalam bekas sisa logam berat plumbum berlabel KPM.§§Switch off power and cool crucible completely. Collect Pb and PbBr₂ solids in labelled MOE lead waste container."
    },
    a_t5_06: {
      risk: "tinggi",
      hazards: "Elektrolisis HCl pekat / KI / NaCl pekat membebaskan gas klorin (Cl₂) beracun dan gas H₂ mudah terbakar; larutan CuSO₄ adalah logam berat.§§Electrolysis of conc. HCl/NaCl evolves toxic Cl₂ gas and flammable H₂; CuSO₄ is a heavy metal.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan kebuk wasap bagi elektrolisis halida pekat; matikan suis sebelum menyentuh elektrod.§§Safety goggles, nitrile gloves, lab coat and fume chamber for concentrated halide electrolysis; switch off before touching electrodes.",
      disposal: "Tuang sisa CuSO₄ ke botol sisa logam berat; neutralkan sisa asid HCl/H₂SO₄ dengan NaHCO₃ sebelum dicairkan dan dibilas dengan air mengalir.§§Pour CuSO₄ into heavy-metal waste; neutralise residual HCl/H₂SO₄ with NaHCO₃ before diluting and flushing."
    },
    a_t5_07: {
      risk: "sederhana",
      hazards: "Larutan kuprum(II) sulfat (CuSO₄) merbahaya jika tertelan dan toksik kepada hidupan air; arus elektrik DC dan klip buaya boleh menyebabkan litar pintas.§§CuSO₄ solution is harmful if swallowed and toxic to aquatic life; DC supply poses short-circuit risk.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; pastikan tangan kering semasa melaraskan reostat dan bekalan kuasa.§§Safety goggles, nitrile gloves and lab coat; keep hands dry when adjusting rheostat/power supply.",
      disposal: "Simpan semula larutan CuSO₄ ke dalam botol stok berlabel jika masih bersih, atau lupuskan ke dalam botol sisa logam berat kuprum berlabel KPM.§§Return clean CuSO₄ to labelled stock bottle, or dispose into labelled MOE copper heavy-metal waste bottle."
    },
    a_t5_08: {
      risk: "sederhana",
      hazards: "Campuran panas larutan NaOH 0.5 M + NaCl 0.5 M + KCl 0.05 M bersifat mengakis dan berisiko melecur; hujung dawai kuprum dan dawai besi tajam boleh melukakan jari.§§Hot mixture of 0.5 M NaOH + 0.5 M NaCl + 0.05 M KCl is corrosive and scalding; sharp copper and iron wire ends may cut fingers.",
      ppe: "Gogal keselamatan, sarung tangan nitril, kot makmal dan pemegang bikar semasa menuang larutan panas.§§Safety goggles, nitrile gloves, lab coat and beaker tongs when pouring hot solution.",
      disposal: "Keluarkan dawai logam ke tong sisa logam; neutralkan larutan beralkali dan kumpulkan mendakan/sisa ion kuprum (Cu²⁺) ke dalam botol sisa logam berat berlabel KPM.§§Remove metal wires to solid metal waste; neutralise alkaline solution and collect copper ion (Cu²⁺) precipitate/residues in labelled MOE heavy-metal waste."
    },
    a_t5_09: {
      risk: "sederhana",
      hazards: "Larutan agar-agar panas, penunjuk fenolftalein (beralkohol) dan kalium heksasianoferat(III); kepingan logam Mg, Zn, Sn, Cu mempunyai bucu tajam.§§Hot agar, alcoholic phenolphthalein and K₃Fe(CN)₆; Mg, Zn, Sn, Cu strips have sharp edges.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal.§§Safety goggles, nitrile gloves and lab coat.",
      disposal: "Keluarkan paku dan kepingan logam untuk kitar semula/sisa logam; buang pepejal agar-agar ke dalam tong sisa pepejal berlabel KPM (elak sinki).§§Remove nails/metal strips for solid metal waste; dispose solidified agar in labelled MOE solid waste (not sink)."
    },
    a_t5_10: {
      risk: "tinggi",
      hazards: "Heksana, heksena dan etanol amat mudah terbakar (wap meruap); air bromin dan KMnO₄ berasid mengakis/toksik; asid etanoik glasial mengakis.§§Hexane, hexene and ethanol are highly flammable; bromine water & acidified KMnO₄ are toxic/corrosive; glacial ethanoic acid is corrosive.",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal dan kebuk wasap; jauhkan botol heksana/heksena/etanol daripada sebarang nyalaan terbuka.§§Mandatory safety goggles, nitrile gloves, lab coat and fume chamber; keep hexane/hexene/ethanol well away from flames.",
      disposal: "Tuang KESEMUA sisa hidrokarbon (heksana/heksena) dan campuran bromin ke dalam botol sisa pelarut organik berlabel KPM. Larangan mutlak ke dalam sinki!§§Pour ALL hydrocarbon and bromine mixtures into labelled MOE organic solvent waste bottle. Strictly prohibited in sink!"
    },
    a_t5_11: {
      risk: "tinggi",
      hazards: "Asid sulfurik pekat (H₂SO₄) sangat mengakis dan membebaskan haba kuat dengan air; etanol dan asid etanoik glasial mudah terbakar dan merengsa mata/kulit.§§Concentrated H₂SO₄ is severely corrosive; ethanol and glacial ethanoic acid are flammable and corrosive.",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal; tambah H₂SO₄ pekat titik demi titik secara perlahan dan panaskan secara lembut (elak mendidih meluap).§§Mandatory goggles, nitrile gloves, lab coat; add conc. H₂SO₄ drop by drop slowly and heat gently.",
      disposal: "Sejukkan campuran ester, tuang ke dalam bikar berisi air sejuk dan neutralkan asid dengan NaHCO₃ sebelum mengumpulkan lapisan ester organik ke dalam botol sisa organik berlabel.§§Cool ester mixture, pour into cold water, neutralise acid with NaHCO₃ and collect organic ester layer in labelled organic waste."
    },
    a_t5_12: {
      risk: "sederhana",
      hazards: "Pepejal natrium hidroksida (NaOH, mengakis/eksotermik), kalsium klorida kontang (CaCl₂, merengsa/eksotermik), ammonium nitrat (NH₄NO₃, pengoksida/merengsa) dan natrium tiosulfat (Na₂S₂O₃); cawan polistirena mudah terbalik jika dikacau kasar.§§Solid NaOH (corrosive/exothermic), anhydrous CaCl₂ (irritant/exothermic), NH₄NO₃ (oxidiser/irritant) and Na₂S₂O₃; polystyrene cups tip easily.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; guna termometer secara cermat (JANGAN ketuk dasar cawan).§§Safety goggles, nitrile gloves and lab coat; stir gently with thermometer.",
      disposal: "Neutralkan campuran berasid/beralkali (pH 6–8) sebelum dituang ke sinki bersama air mengalir; cuci cawan polistirena untuk kegunaan semula.§§Neutralise acidic/alkaline mixtures (pH 6–8) before draining with running water; rinse polystyrene cups for reuse."
    },
    a_t5_13: {
      risk: "tinggi",
      hazards: "Argentum nitrat (AgNO₃) bersifat mengakis, pengoksida dan meninggalkan kesan hitam kekal pada kulit serta toksik kepada hidupan akuatik.§§Silver nitrate (AgNO₃) is corrosive, oxidising, stains skin black permanently and is toxic to aquatic life.",
      ppe: "Gogal keselamatan, sarung tangan nitril wajib dan kot makmal untuk mengelak sentuhan langsung dengan AgNO₃.§§Safety goggles, mandatory nitrile gloves and lab coat to prevent direct contact with AgNO₃.",
      disposal: "Kumpulkan kesemua mendakan AgCl dan sisa larutan Ag⁺ ke dalam botol sisa logam berat argentum berlabel KPM (JANGAN buang ke sinki). Sisa MgCO₃ dibuang ke tong pepejal.§§Collect all AgCl precipitate and Ag⁺ filtrates in labelled MOE silver waste bottle (NEVER sink). Put MgCO₃ in solid waste."
    },
    a_t5_14: {
      risk: "sederhana",
      hazards: "Larutan kuprum(II) sulfat (CuSO₄) berbahaya jika tertelan dan toksik kepada persekitaran akuatik; serbuk Mg dan Zn mudah terbakar jika terdedah api.§§CuSO₄ solution is harmful and an aquatic toxin; Mg and Zn powders are flammable near open flames.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; jauhkan serbuk logam daripada api.§§Safety goggles, nitrile gloves and lab coat; keep metal powders away from flames.",
      disposal: "Turas pepejal kuprum perang & lebihan Zn/Mg ke dalam bekas sisa pepejal logam; tuang turasan ZnSO₄/MgSO₄/CuSO₄ ke dalam botol sisa logam berat berlabel KPM.§§Filter copper/metal solids into metal solid waste; pour filtrates into labelled MOE heavy-metal waste bottle."
    },
    a_t5_15: {
      risk: "sederhana",
      hazards: "Asid kuat (HCl/HNO₃), asid lemah (CH₃COOH) dan alkali (NaOH/KOH) bersifat mengakis kepada kulit dan mata.§§Strong acids, weak acids and alkalis are corrosive to skin and eyes.",
      ppe: "Gogal keselamatan, sarung tangan nitril dan kot makmal; sukat asid/alkali dengan silinder penyukat secara berhati-hati.§§Safety goggles, nitrile gloves and lab coat; measure acids/alkalis carefully.",
      disposal: "Campuran hasil peneutralan (pH ~7) adalah garam terlarutkan tidak berbahaya dan boleh dituang ke sinki bersama aliran air yang banyak.§§Neutralised mixtures (pH ~7) contain harmless soluble salts and may be flushed down the sink with excess water."
    },
    a_t5_16: {
      risk: "tinggi",
      hazards: "Alkohol (metanol, etanol, propanol, butanol) AMAT MUDAH TERBAKAR; metanol juga bersifat toksik jika terhidu atau terserap kulit; tin kuprum menjadi panas.§§Alcohols (methanol, ethanol, propanol, butanol) are HIGHLY FLAMMABLE; methanol is toxic; copper can becomes hot.",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal; padamkan pelita dengan penutup (JANGAN tiup) dan jauhkan botol stok alkohol dari meja pembakaran.§§Mandatory goggles, nitrile gloves, lab coat; extinguish spirit lamp with cap (NEVER blow) and keep stock bottles far away.",
      disposal: "Tutup ketat pelita spirit untuk simpanan semula; baki alkohol yang tercemar dikumpul ke dalam botol sisa pelarut organik mudah terbakar berlabel KPM (JANGAN tuang ke sinki).§§Cap spirit lamps tightly for storage; pour contaminated alcohols into labelled MOE flammable organic waste (never sink)."
    },
    a_t5_17: {
      risk: "tinggi",
      hazards: "1,6-diaminoheksana (mengakis/merengsa) dan dekanadioil diklorida dalam sikloheksana (sangat mengakis, mengeluarkan wasap HCl beracun & pelarut mudah terbakar).§§1,6-diaminohexane (corrosive) and decanedioyl dichloride in cyclohexane (severely corrosive, HCl fumes & flammable solvent).",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal, forsep dan WAJIB dijalankan di dalam kebuk wasap; jauhkan daripada sumber api.§§Mandatory safety goggles, nitrile gloves, lab coat, forceps and MANDATORY fume chamber; keep away from ignition sources.",
      disposal: "Basuh bebenang nilon dengan air & NaHCO₃ sebelum dipegang; tuang baki lapisan organik/reagen ke dalam botol sisa pelarut organik berhalogen berlabel KPM.§§Rinse nylon thread with water & NaHCO₃ before touching; pour remaining reagents into labelled MOE halogenated organic waste."
    },
    a_t5_18: {
      risk: "sederhana",
      hazards: "Asid etanoik (CH₃COOH) bersifat mengakis dan larutan ammonia (NH₃) mengeluarkan wap sengit yang merengsa mata dan hidung; lateks boleh mencetuskan alahan.§§Ethanoic acid is corrosive; ammonia solution emits pungent irritating fumes; latex may cause allergies.",
      ppe: "Gogal keselamatan, sarung tangan nitril (bebas lateks), kot makmal dan ruang berventilasi baik/kebuk wasap.§§Safety goggles, nitrile (latex-free) gloves, lab coat and well-ventilated area/fume chamber.",
      disposal: "JANGAN buang lateks cecair ke dalam sinki (menggumpal & menyumbat paip!). Gumpalkan baki lateks dengan asid cair, toskan air dan buang ketulan getah ke tong sisa pepejal berlabel.§§NEVER pour liquid latex into sink (clogs pipes!). Coagulate leftover latex with dilute acid and place solid rubber into solid waste bin."
    },
    a_t5_19: {
      risk: "tinggi",
      hazards: "Disulfur diklorida (S₂Cl₂) dalam larutan metilbenzena/heksana amat mengakis, berbau tengik, bertindak balas dengan lembapan menghasilkan HCl/SO₂ dan pelarut mudah terbakar.§§Disulphur dichloride (S₂Cl₂) in methylbenzene/hexane is severely corrosive, pungent, reacts with moisture (HCl/SO₂) and flammable.",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal, penyepit dan WAJIB 100% di dalam kebuk wasap; elak sebarang nyalaan api.§§Mandatory goggles, nitrile gloves, lab coat, tongs and 100% MANDATORY fume chamber; no open flames.",
      disposal: "Keringkan jalur getah tervulkan dalam kebuk wasap; kumpul sisa larutan S₂Cl₂/pelarut ke dalam botol sisa pelarut organik berhalogen berlabel KPM (larangan keras ke sinki).§§Dry vulcanised rubber strip in fume chamber; dispose S₂Cl₂/solvent into labelled MOE halogenated organic waste."
    },
    a_t5_20: {
      risk: "asas",
      hazards: "Jalur getah yang diregang dengan pemberat berisiko putus dan melibas ke arah mata/muka secara mengejut.§§Stretched rubber strips under weights may snap suddenly toward eyes/face.",
      ppe: "Gogal keselamatan wajib (pelindung libasan getah), kasut makmal bertutup dan kot makmal.§§Mandatory safety goggles (snap protection), closed-toe shoes and lab coat.",
      disposal: "Tiada sisa kimia cecair. Kumpul jalur getah terpakai ke dalam tong sisa pepejal makmal dan simpan semula pemberat serta kaki retort.§§No liquid chemical waste. Dispose used rubber strips in lab solid waste bin and store weights/retort stand."
    },
    a_t5_21: {
      risk: "tinggi",
      hazards: "Larutan natrium hidroksida pekat (NaOH 5 mol dm⁻³) AMAT MENGAKIS (berisiko merosakkan mata dan kulit dengan teruk); campuran minyak panas boleh memercik ketika dididihkan.§§Concentrated NaOH (5 mol dm⁻³) is SEVERELY CORROSIVE (serious eye/skin burn risk); boiling oil mixture may spatter.",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal; kacau berterusan dengan rod kaca dan halakan bukaan bikar menjauhi muka.§§Mandatory safety goggles, nitrile gloves, lab coat; stir continuously and keep face clear of boiling beaker.",
      disposal: "JANGAN guna sabun hasil makmal pada kulit/muka (mungkin mengandungi baki alkali pekat). Neutralkan baki turasan beralkali (pH 6–8) sebelum dituang ke sinki dengan air mengalir; buang sisa minyak ke bekas sisa organik.§§DO NOT use lab-made soap on skin. Neutralise alkaline filtrate (pH 6–8) before draining; dispose excess oil in organic waste."
    },
    a_t5_22: {
      risk: "asas",
      hazards: "Larutan magnesium sulfat (air liat), sabun dan detergen boleh menyebabkan kerengsaan ringan jika terkena mata dan menjadikan lantai licin jika tumpah.§§Magnesium sulphate (hard water), soap and detergent may cause mild eye irritation and slip hazards if spilled.",
      ppe: "Gogal keselamatan, kot makmal dan sarung tangan nitril; lap segera sebarang tumpahan cecair di lantai/meja.§§Safety goggles, lab coat and nitrile gloves; wipe up any spills immediately.",
      disposal: "Sisa larutan sabun, detergen dan MgSO₄ cair tidak toksik dan boleh dibilas ke dalam sinki bersama aliran air paip yang banyak; keringkan kain ujian untuk sisa pepejal.§§Dilute soap, detergent and MgSO₄ mixtures are non-toxic and may be flushed down the sink with excess water."
    },
    a_t5_23: {
      risk: "tinggi",
      hazards: "Petroleum mentah dan pecahan sulingan (terutama 30–80 °C) AMAT MUDAH TERBAKAR dan meruap; wap hidrokarbon berbahaya jika terhidu; radas kaca penyulingan panas.§§Crude petroleum and distillate fractions (30–80 °C) are HIGHLY FLAMMABLE and volatile; hydrocarbon vapours are harmful.",
      ppe: "Gogal keselamatan wajib, sarung tangan nitril, kot makmal; pastikan sambungan kondenser ketat, masukkan serpihan porselin dan jalankan di ruang berventilasi/kebuk wasap.§§Mandatory goggles, nitrile gloves, lab coat; ensure tight condenser joints, add porcelain chips and use fume chamber.",
      disposal: "JANGAN tuang petroleum mentah atau pecahan sulingan ke dalam sinki! Kumpul semua pecahan cecair dan baki kelalang ke dalam botol sisa hidrokarbon/pelarut organik berlabel KPM.§§NEVER pour petroleum or fractions into sink! Collect all liquid fractions into labelled MOE hydrocarbon organic waste bottle."
    },
    a_t5_24: {
      risk: "sederhana",
      hazards: "Asid etanoik (penggumpal) bersifat mengakis; lateks segar boleh menyebabkan alahan kulit dan melekat kuat pada radas/pakaian.§§Ethanoic acid (coagulant) is corrosive; fresh latex may cause skin allergy and adheres strongly to clothing/apparatus.",
      ppe: "Gogal keselamatan, sarung tangan nitril (bebas lateks) dan kot makmal.§§Safety goggles, nitrile (latex-free) gloves and lab coat.",
      disposal: "JANGAN tuang baki lateks ke dalam sinki! Gumpalkan lebihan lateks dengan asid etanoik cair, bilas acuan selepas getah ditanggalkan, dan buang sisa pepejal getah ke tong sisa pepejal.§§NEVER pour leftover latex into sink! Coagulate excess latex with dilute acid and place solid rubber in solid waste bin."
    }
  };

  function getAmaliSafetyProfile(amali) {
    if (!amali) return null;
    if (AMALI_SAFETY_MAP[amali.id]) return AMALI_SAFETY_MAP[amali.id];
    const hay = `${amali.title || ""} ${amali.bahanRadas || ""} ${amali.prosedur || ""}`.toLowerCase();
    const isHigh = /pekat|bromin|klorin|plumbum|pb|naftalena|petroleum|alkohol|heksana|nilon|sulfur|s2cl2|s₂cl₂|kebuk/.test(hay);
    return {
      risk: isHigh ? "tinggi" : "sederhana",
      hazards: isHigh
        ? "Melibatkan bahan kimia mengakis, mudah terbakar atau berwap toksik. Elakkan sentuhan terus pada kulit dan penyedutan wap.§§Involves corrosive, flammable or toxic-vapour chemicals. Avoid direct skin contact and vapour inhalation."
        : "Melibatkan bahan kimia makmal dan radas kaca/haba. Berhati-hati terhadap percikan bahan kimia dan risiko lecuran atau kaca pecah.§§Involves lab chemicals and glassware/heating. Watch out for splashes, thermal burns and broken glass.",
      ppe: isHigh
        ? "Gogal keselamatan wajib, sarung tangan nitril, kot makmal dan dijalankan di dalam kebuk wasap jika melibatkan gas/wap.§§Mandatory safety goggles, nitrile gloves, lab coat and conduct inside fume chamber if gases/vapours evolve."
        : "Gogal keselamatan, sarung tangan nitril, kot makmal dan kasut bertutup penuh sepanjang eksperimen.§§Safety goggles, nitrile gloves, lab coat and closed-toe shoes throughout the experiment.",
      disposal: "Asingkan sisa logam berat dan pelarut organik ke dalam botol sisa berlabel KPM. Neutralkan sisa asid/alkali (pH 6–8) sebelum dibilas ke sinki dengan air mengalir yang banyak.§§Segregate heavy-metal and organic solvent wastes into labelled MOE waste bottles. Neutralise acid/alkali wastes (pH 6–8) before flushing with excess water."
    };
  }

  function renderAmaliSafetyBox(amali) {
    const prof = getAmaliSafetyProfile(amali);
    if (!prof) return "";
    const riskBadge =
      prof.risk === "tinggi"
        ? `<span class="safety-risk-pill risk-high">${biPair("RISIKO TINGGI • KEBUK WASAP / KAWALAN KETAT", "HIGH RISK • FUME CHAMBER / STRICT CONTROL", true)}</span>`
        : prof.risk === "sederhana"
          ? `<span class="safety-risk-pill risk-mid">${biPair("RISIKO SEDERHANA • PPE WAJIB", "MODERATE RISK • PPE MANDATORY", true)}</span>`
          : `<span class="safety-risk-pill risk-low">${biPair("PROSEDUR KESELAMATAN ASAS", "STANDARD SAFETY PROCEDURE", true)}</span>`;

    return `
      <div class="safety-box safety-${prof.risk}" role="note" aria-label="Langkah Berjaga-jaga & Pengurusan Sisa Bahan Kimia">
        <div class="safety-box-head">
          <div class="safety-title-wrap">
            <span class="safety-warn-ico" aria-hidden="true">⚠️</span>
            <strong>${biPair("Langkah Berjaga-jaga & Pengurusan Sisa Bahan Kimia", "Safety Precautions & Chemical Waste Management", true)}</strong>
          </div>
          ${riskBadge}
        </div>
        <div class="safety-grid">
          <div class="safety-item">
            <span class="safety-lbl">☣️ ${biPair("Bahan Berbahaya & Risiko", "Hazardous Materials & Risks", true)}</span>
            <p>${biHtml(prof.hazards)}</p>
          </div>
          <div class="safety-item">
            <span class="safety-lbl">🥽 ${biPair("PPE Wajib & Kawalan", "Mandatory PPE & Controls", true)}</span>
            <p>${biHtml(prof.ppe)}</p>
          </div>
          <div class="safety-item">
            <span class="safety-lbl">♻️ ${biPair("Pelupusan Sisa (Piawaian KPM)", "Waste Disposal (MOE Standard)", true)}</span>
            <p>${biHtml(prof.disposal)}</p>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     4. PENJANA LAPORAN EVIDEN PANITIA KIMIA (CSV & CETAK PDF RASMI SMK MUTIARA)
     ======================================================================== */
  function csvCell(val) {
    const s = String(val ?? "").replace(/\r?\n/g, " ");
    if (/[",]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  function buildPanitiaSummaryData(state, chapters, spmBank) {
    const diag = global.KIMIA_PRO
      ? global.KIMIA_PRO.computeDiagnostics(state, chapters, spmBank)
      : { rows: [], overallMastery: 0, overallPbdPct: 0, readNotes: 0, totalNotes: 0, doneAmali: 0, totalAmali: 0, corQuiz: 0, totalQuiz: 0, clinicScore: 0, clinicTotal: 15, k1Cor: 0, k1Total: 0, k2Earned: 0, k2Total: 0, k3Earned: 0, k3Total: 0 };

    const pbdOverall = getPbdBand(diag.overallPbdPct != null ? diag.overallPbdPct : diag.overallMastery);
    const chapterEvidence = chapters.map((ch) => {
      const row = diag.rows.find((r) => r.ch.id === ch.id) || { readNotes: 0, totalNotes: 0, doneAmali: 0, totalAmali: 0, corQuests: 0, totalQuests: 0, mastery: 0 };
      const simsCount = state.simulations.filter((s) => s.chapterId === ch.id).length;
      const modsCount = state.modules.filter((m) => m.chapterId === ch.id).length;
      const dskp = DEFAULT_DSKP[ch.id] || { skList: [] };
      const customNote = state.dskpTeacherNotes?.[ch.id] || "";
      const customSps = Array.isArray(state.dskpCustomSps?.[ch.id]) ? state.dskpCustomSps[ch.id] : [];
      const skCount = dskp.skList.length;
      const spCount = dskp.skList.reduce((acc, sk) => acc + sk.sps.length, 0) + customSps.length;
      const tp = getPbdBand(row.mastery);
      const hasAllMaterials = row.totalNotes > 0 && modsCount > 0 && row.totalQuests > 0;
      return {
        ch,
        skCount,
        spCount,
        hasTeacherSpNote: !!customNote.trim(),
        readNotes: row.readNotes,
        totalNotes: row.totalNotes,
        doneAmali: row.doneAmali,
        totalAmali: row.totalAmali,
        simsCount,
        corQuests: row.corQuests,
        totalQuests: row.totalQuests,
        modsCount,
        mastery: row.mastery,
        tp,
        uploadStatus: hasAllMaterials ? "Lengkap" : "Perlu Tambahan"
      };
    });

    const tpDist = {
      low: chapterEvidence.filter((r) => r.tp.tier === "low").length,
      mid: chapterEvidence.filter((r) => r.tp.tier === "mid").length,
      high: chapterEvidence.filter((r) => r.tp.tier === "high").length
    };

    return { diag, pbdOverall, chapterEvidence, tpDist };
  }

  function exportPanitiaCsv(state, chapters, spmBank, schoolInfo) {
    const { diag, pbdOverall, chapterEvidence, tpDist } = buildPanitiaSummaryData(state, chapters, spmBank);
    const activeCode = normalisasiKodSekolah(schoolInfo?.code || state?.pbdFilterSchool || state?.studentProfile?.schoolCode) || DEFAULT_SCHOOL_CODE;
    const prof = Object.assign({}, getSchoolProfile(activeCode, state), schoolInfo || {});
    const schoolTitleUpper = String(prof.name || DEFAULT_SCHOOL_NAME).toUpperCase();
    const today = new Date().toISOString().slice(0, 10);
    const lines = [];

    lines.push([`LAPORAN EVIDEN & KEMAJUAN PANITIA KIMIA — ${schoolTitleUpper} (KOD SEKOLAH: ${prof.code})`].map(csvCell).join(","));
    lines.push(["Tarikh Dijana", today, "Kod Sekolah", prof.code, "Nama Sekolah", prof.name, "PPD / Negeri", prof.ppdState || "—", "Portal", biBm(state.settings?.siteTitle || "ChemLab KSSM")].map(csvCell).join(","));
    lines.push([
      "Purata Penguasaan Keseluruhan (%)",
      `${diag.overallPbdPct != null ? diag.overallPbdPct : diag.overallMastery}%`,
      "Anggaran Tahap Penguasaan PBD",
      `${pbdOverall.band} (${pbdOverall.exact} • ${biBm(pbdOverall.shortLabel)})`,
      "Liputan Amali Wajib",
      `${diag.doneAmali}/${diag.totalAmali}`,
      "Skor Klinik Asas",
      `${diag.clinicScore}/${diag.clinicTotal}`
    ].map(csvCell).join(","));
    lines.push([
      "Pecahan Bab Mengikut TP PBD",
      `TP1-TP2 (Pemulihan): ${tpDist.low} bab`,
      `TP3-TP4 (Pengukuhan): ${tpDist.mid} bab`,
      `TP5-TP6 (Pengayaan): ${tpDist.high} bab`
    ].map(csvCell).join(","));
    lines.push("");

    lines.push(["BAHAGIAN 1: STATUS MUAT NAIK BAHAN, PENJAJARAN DSKP & DIAGNOSTIK 13 BAB"].map(csvCell).join(","));
    lines.push([
      "Tingkatan", "Kod Bab", "Tajuk Bab", "Bil. SK/SP DSKP", "Nota SP Guru",
      "Nota (Dibaca/Jumlah)", "Amali Wajib (Selesai/Jumlah)", "Bil. Simulasi",
      "Kuiz (Betul/Jumlah)", "Bahan & Modul", "Status Muat Naik",
      "Penguasaan (%)", "Julat PBD (TP)", "Cadangan TP (idMe)", "Kategori Intervensi"
    ].map(csvCell).join(","));

    chapterEvidence.forEach((r) => {
      lines.push([
        `T${r.ch.form}`,
        `Bab ${r.ch.code}`,
        biBm(r.ch.title),
        `${r.skCount} SK / ${r.spCount} SP`,
        r.hasTeacherSpNote ? "Ada Catatan" : "Lalai DSKP",
        `${r.readNotes}/${r.totalNotes}`,
        `${r.doneAmali}/${r.totalAmali}`,
        r.simsCount,
        `${r.corQuests}/${r.totalQuests}`,
        r.modsCount,
        r.uploadStatus,
        `${r.mastery}%`,
        r.tp.band,
        r.tp.exact,
        biBm(r.tp.shortLabel)
      ].map(csvCell).join(","));
    });

    lines.push("");
    lines.push(["BAHAGIAN 2: REKOD LIPUTAN 46 AMALI WAJIB KSSM & PEMATUHAN KESELAMATAN KPM"].map(csvCell).join(","));
    lines.push(["Bil.", "Tingkatan", "Bab", "Kod SP", "Tajuk Amali Wajib", "Status Pelaksanaan", "Tahap Risiko KPM"].map(csvCell).join(","));

    state.amali.forEach((a, idx) => {
      const done = !!state.amaliCompleted[a.id];
      const safety = getAmaliSafetyProfile(a);
      const riskTxt = safety?.risk === "tinggi" ? "Tinggi (Kebuk Wasap)" : safety?.risk === "sederhana" ? "Sederhana (PPE Wajib)" : "Asas";
      lines.push([
        idx + 1,
        `T${a.form}`,
        a.chapterId,
        `SP ${a.spCode}`,
        biBm(a.title),
        done ? "Selesai" : "Belum Selesai",
        riskTxt
      ].map(csvCell).join(","));
    });

    const csvContent = "\uFEFF" + lines.join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `laporan-eviden-panitia-kimia-${prof.code.toLowerCase()}-${today}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function openPanitiaPrintReport(state, chapters, spmBank, schoolInfo) {
    const { diag, pbdOverall, chapterEvidence, tpDist } = buildPanitiaSummaryData(state, chapters, spmBank);
    const activeCode = normalisasiKodSekolah(schoolInfo?.code || state?.pbdFilterSchool || state?.studentProfile?.schoolCode) || DEFAULT_SCHOOL_CODE;
    const prof = Object.assign({}, getSchoolProfile(activeCode, state), schoolInfo || {});
    const portalName = biBm(state?.settings?.siteTitle || "ChemLab KSSM");
    const w = global.open("", "_blank");
    if (!w) return false;

    const todayStr = new Date().toLocaleDateString("ms-MY", { day: "2-digit", month: "long", year: "numeric" });
    const amaliPct = diag.totalAmali ? Math.round((diag.doneAmali / diag.totalAmali) * 100) : 0;
    const clinicPct = diag.clinicTotal ? Math.round((diag.clinicScore / diag.clinicTotal) * 100) : 0;
    const totalModules = state.modules.length;
    const totalSims = state.simulations.length;
    const totalSpmPapers = state.spmPapers.length;
    const t4Amali = state.amali.filter((a) => String(a.form) === "4");
    const t5Amali = state.amali.filter((a) => String(a.form) === "5");
    const t4Done = t4Amali.filter((a) => state.amaliCompleted[a.id]).length;
    const t5Done = t5Amali.filter((a) => state.amaliCompleted[a.id]).length;
    const overallScore = diag.overallPbdPct != null ? diag.overallPbdPct : diag.overallMastery;

    const fallbackSvg = `<svg viewBox="0 0 64 64" width="58" height="58" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs>
      <rect width="64" height="64" rx="14" fill="url(#lg)"/>
      <ellipse cx="32" cy="32" rx="26" ry="10" fill="none" stroke="rgba(165,243,252,0.55)" stroke-width="1.6" transform="rotate(-26 32 32)"/>
      <path d="M23 11H41M26 11V24L14.5 47C13 50 15.2 53.5 18.6 53.5H45.4C48.8 53.5 51 50 49.5 47L38 24V11" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M19 39.5H45L48.3 46.2C49.2 48.2 47.8 50.5 45.4 50.5H18.6C16.2 50.5 14.8 48.2 15.7 46.2L19 39.5Z" fill="#67e8f9"/>
      <circle cx="27" cy="45" r="2.4" fill="#0f172a"/><circle cx="36" cy="42.8" r="2" fill="#ffffff"/>
    </svg>`;
    const logoMarkup = prof.logoDataUrl && /^data:image\//i.test(prof.logoDataUrl)
      ? `<img src="${prof.logoDataUrl}" alt="Logo ${esc(prof.name)}" style="width:60px;height:60px;object-fit:contain;border-radius:10px;border:1px solid #cbd5e1;padding:2px;background:#fff;" />`
      : fallbackSvg;
    const schoolFullHeading = prof.ppdState && !prof.name.toLowerCase().includes(prof.ppdState.toLowerCase())
      ? `${prof.name}, ${prof.ppdState}`
      : prof.name;

    w.document.write(`<!DOCTYPE html>
<html lang="ms">
<head>
  <meta charset="UTF-8" />
  <title>Fail Eviden Panitia Kimia — ${esc(prof.name)} (${esc(prof.code)})</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; max-width: 900px; margin: 18px auto; padding: 0 18px 28px; color: #0f172a; line-height: 1.45; font-size: 12.5px; }
    .print-toolbar { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 14px; }
    .btn { background: #0284c7; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 13px; }
    .btn-sec { background: #e2e8f0; color: #0f172a; }
    .letterhead { display: flex; align-items: center; gap: 14px; border-bottom: 3px double #0f172a; padding-bottom: 12px; margin-bottom: 14px; }
    .lh-text h1 { margin: 0; font-size: 17px; letter-spacing: 0.02em; color: #0f172a; text-transform: uppercase; }
    .lh-text h2 { margin: 2px 0 0; font-size: 13.5px; color: #0369a1; font-weight: 700; }
    .lh-text p { margin: 2px 0 0; font-size: 11px; color: #475569; }
    .lh-meta { margin-left: auto; text-align: right; font-size: 11px; color: #334155; }
    .lh-meta strong { display: block; color: #0f172a; font-size: 12px; }
    .doc-title { background: #f1f5f9; border-left: 4px solid #0284c7; padding: 8px 12px; border-radius: 4px; margin-bottom: 14px; }
    .doc-title strong { font-size: 13.5px; display: block; color: #0f172a; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; }
    .kpi { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; background: #fff; text-align: center; }
    .kpi small { display: block; font-size: 10px; text-transform: uppercase; color: #475569; font-weight: 700; }
    .kpi strong { display: block; font-size: 17px; color: #0369a1; margin: 2px 0; }
    .kpi span { font-size: 10.5px; color: #334155; }
    h3 { font-size: 13px; color: #0f172a; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 4px; margin: 16px 0 8px; text-transform: uppercase; letter-spacing: 0.02em; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; margin-bottom: 12px; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 7px; text-align: left; vertical-align: top; }
    th { background: #eff6ff; color: #1e3a8a; font-weight: 700; }
    .pill { display: inline-block; padding: 1px 6px; border-radius: 999px; font-weight: 700; font-size: 10px; white-space: nowrap; }
    .p-low { background: #ffe4e6; color: #be123c; }
    .p-mid { background: #fef3c7; color: #b45309; }
    .p-high { background: #d1fae5; color: #047857; }
    .p-ok { background: #e0f2fe; color: #0369a1; }
    .amali-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; font-size: 10.5px; }
    .amali-row { display: flex; gap: 6px; border-bottom: 1px dotted #cbd5e1; padding: 3px 0; align-items: baseline; }
    .chk { font-weight: 800; width: 16px; flex-shrink: 0; }
    .chk-y { color: #059669; }
    .chk-n { color: #94a3b8; }
    .tp-box { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; }
    .tp-card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; }
    .sig-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; margin-top: 26px; page-break-inside: avoid; }
    .sig-line { margin-top: 42px; border-top: 1px solid #334155; padding-top: 4px; font-size: 11px; }
    @media print { .print-toolbar { display: none !important; } body { margin: 0; padding: 0; } .page-break { page-break-before: always; } }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <button class="btn" onclick="window.print()">🖨️ Cetak / Simpan sebagai PDF</button>
    <button class="btn btn-sec" onclick="window.close()">✕ Tutup</button>
  </div>

  <header class="letterhead">
    ${logoMarkup}
    <div class="lh-text">
      <h1>${esc(schoolFullHeading)}</h1>
      <h2>PANITIA KIMIA &bull; PORTAL DIGITAL ${esc(portalName.toUpperCase())} (KSSM 4541)</h2>
      <p>Ringkasan Rasmi Fail Panitia, Pematuhan DSKP, Liputan 46 Amali Wajib &amp; Analisis PBD</p>
    </div>
    <div class="lh-meta">
      <strong>FAIL EVIDEN PANITIA</strong>
      <span>Kod Sekolah: <strong>${esc(prof.code)}</strong></span><br/>
      <span>Tarikh Cetakan: ${esc(todayStr)}</span><br/>
      <span>Kod Mata Pelajaran: Kimia 4541</span>
    </div>
  </header>

  <div class="doc-title">
    <strong>LAPORAN RINGKASAN EVIDEN PELAKSANAAN KURIKULUM KIMIA KSSM (TINGKATAN 4 &amp; 5)</strong>
    <span>Dokumen ini dijana secara automatik daripada rekod aktif ${esc(portalName)} (${esc(prof.code)}) untuk semakan Fail Panitia, SKPM Kualiti@Sekolah dan pemantauan PBD.</span>
  </div>

  <div class="kpi-grid">
    <div class="kpi">
      <small>Liputan Amali Wajib</small>
      <strong>${diag.doneAmali} / ${diag.totalAmali}</strong>
      <span>${amaliPct}% Selesai (T4: ${t4Done}/${t4Amali.length} &bull; T5: ${t5Done}/${t5Amali.length})</span>
    </div>
    <div class="kpi">
      <small>Anggaran PBD Keseluruhan</small>
      <strong>${pbdOverall.exact} (${pbdOverall.band})</strong>
      <span>${overallScore}% &bull; ${esc(biBm(pbdOverall.shortLabel))}</span>
    </div>
    <div class="kpi">
      <small>Repositori Bahan Digital</small>
      <strong>${diag.totalNotes} Nota</strong>
      <span>${totalSims} Simulasi &bull; ${totalModules} Modul &bull; ${totalSpmPapers} Set SPM</span>
    </div>
    <div class="kpi">
      <small>Bank Kuiz &amp; Klinik Asas</small>
      <strong>${diag.corQuiz} / ${diag.totalQuiz}</strong>
      <span>Klinik Asas: ${diag.clinicScore}/${diag.clinicTotal} (${clinicPct}%)</span>
    </div>
  </div>

  <h3>1. Pecahan Pencapaian Diagnostik &amp; Pemetaan Tahap Penguasaan PBD (TP1 – TP6)</h3>
  <div class="tp-box">
    <div class="tp-card" style="border-left:4px solid #e11d48;">
      <span class="pill p-low">TP1 – TP2 (0% – 39%)</span>
      <div style="font-size:15px;font-weight:800;margin:4px 0;">${tpDist.low} / ${chapters.length} Bab</div>
      <small>Pemulihan / Intervensi Klinik Asas &amp; Kad Imbas</small>
    </div>
    <div class="tp-card" style="border-left:4px solid #d97706;">
      <span class="pill p-mid">TP3 – TP4 (40% – 69%)</span>
      <div style="font-size:15px;font-weight:800;margin:4px 0;">${tpDist.mid} / ${chapters.length} Bab</div>
      <small>Pengukuhan Konsep, Persamaan &amp; Amali 3D</small>
    </div>
    <div class="tp-card" style="border-left:4px solid #059669;">
      <span class="pill p-high">TP5 – TP6 (70% – 100%)</span>
      <div style="font-size:15px;font-weight:800;margin:4px 0;">${tpDist.high} / ${chapters.length} Bab</div>
      <small>Pengayaan, KBAT Kertas 2/3 &amp; 24 Perangkap Skema</small>
    </div>
  </div>

  <h3>2. Status Muat Naik Bahan, Penjajaran DSKP &amp; Diagnostik Mengikut Bab (13 Bab)</h3>
  <table>
    <thead>
      <tr>
        <th>Bab</th>
        <th>Tajuk Bab (KSSM)</th>
        <th>DSKP (SK/SP)</th>
        <th>Nota</th>
        <th>Amali</th>
        <th>Simulasi</th>
        <th>Kuiz</th>
        <th>Modul</th>
        <th>Status Bahan</th>
        <th>Diagnostik &amp; TP</th>
      </tr>
    </thead>
    <tbody>
      ${chapterEvidence.map((r) => {
        const tpCls = r.tp.tier === "high" ? "p-high" : r.tp.tier === "mid" ? "p-mid" : "p-low";
        return `
        <tr>
          <td><strong>T${r.ch.form} B${esc(r.ch.code)}</strong></td>
          <td>${esc(biBm(r.ch.title))}${r.hasTeacherSpNote ? '<br/><small style="color:#0369a1;">✓ Catatan SP Guru</small>' : ""}</td>
          <td>${r.skCount} SK / ${r.spCount} SP</td>
          <td>${r.readNotes}/${r.totalNotes}</td>
          <td>${r.doneAmali}/${r.totalAmali}</td>
          <td>${r.simsCount}</td>
          <td>${r.corQuests}/${r.totalQuests}</td>
          <td>${r.modsCount}</td>
          <td><span class="pill ${r.uploadStatus === "Lengkap" ? "p-ok" : "p-mid"}">${r.uploadStatus}</span></td>
          <td><strong>${r.mastery}%</strong> <span class="pill ${tpCls}">${r.tp.exact}</span></td>
        </tr>`;
      }).join("")}
    </tbody>
  </table>

  <div class="page-break"></div>
  <h3>3. Senarai Semak Liputan 46 Amali Wajib KSSM &amp; Pematuhan Keselamatan Makmal KPM</h3>
  <p style="margin:0 0 8px;color:#475569;font-size:11px;">Setiap amali wajib dilengkapi panduan prosedur, simulasi makmal 3D dan blok amaran langkah berjaga-jaga serta pengurusan sisa bahan kimia mengikut piawaian KPM.</p>
  <div class="amali-grid">
    ${state.amali.map((a, i) => {
      const done = !!state.amaliCompleted[a.id];
      return `<div class="amali-row">
        <span class="chk ${done ? "chk-y" : "chk-n"}">${done ? "☑" : "☐"}</span>
        <span><strong>${i + 1}. [T${a.form} SP ${esc(a.spCode)}]</strong> ${esc(biBm(a.title))}</span>
      </div>`;
    }).join("")}
  </div>

  <div class="sig-grid">
    <div>
      <strong>Disediakan oleh:</strong>
      <div class="sig-line">
        ${prof.headPanelName ? `<strong>${esc(prof.headPanelName)}</strong><br/>` : ""}
        <strong>Ketua Panitia Kimia</strong><br/>
        ${esc(schoolFullHeading)} (${esc(prof.code)})<br/>
        Tarikh: ________________________
      </div>
    </div>
    <div>
      <strong>Disemak &amp; Disahkan oleh:</strong>
      <div class="sig-line">
        ${prof.principalName ? `<strong>${esc(prof.principalName)}</strong><br/>` : ""}
        <strong>Pengetua / GKMP Sains &amp; Matematik</strong><br/>
        ${esc(schoolFullHeading)} (${esc(prof.code)})<br/>
        Tarikh: ________________________
      </div>
    </div>
  </div>
</body>
</html>`);
    w.document.close();
    return true;
  }

  function openClassPbdPrintReport(opts) {
    const o = opts || {};
    const kodSekolah = normalisasiKodSekolah(o.kodSekolah) || DEFAULT_SCHOOL_CODE;
    const namaSekolah = o.namaSekolah || getSchoolLabel(kodSekolah);
    const ppdState = String(o.ppdState || "").trim();
    const logoDataUrl = String(o.logoDataUrl || "").trim();
    const headPanelName = String(o.headPanelName || "").trim();
    const teacherName = String(o.teacherName || "").trim();
    const portalTitle = String(o.portalTitle || "ChemLab KSSM").trim();
    const schoolFullHeading = ppdState && !namaSekolah.toLowerCase().includes(ppdState.toLowerCase())
      ? `${namaSekolah}, ${ppdState}`
      : namaSekolah;
    const kelasLabel = o.kelasLabel || "Semua Kelas";
    const records = Array.isArray(o.records) ? o.records : [];
    const total = records.length;
    const roundScore = (r) => Math.max(0, Math.min(100, Math.round(Number(r.skorPeratus ?? r.overallPbdPct ?? 0) || 0)));
    const lowCnt = records.filter((r) => roundScore(r) < 40).length;
    const midCnt = records.filter((r) => {
      const s = roundScore(r);
      return s >= 40 && s < 70;
    }).length;
    const highCnt = records.filter((r) => roundScore(r) >= 70).length;
    const tpCounts = { TP1: 0, TP2: 0, TP3: 0, TP4: 0, TP5: 0, TP6: 0 };
    records.forEach((r) => {
      const s = Number(r.skorPeratus ?? r.overallPbdPct ?? 0);
      const exact = r.tpTunggal || getPbdBand(s).exact;
      if (tpCounts[exact] != null) tpCounts[exact]++;
    });
    const pctOf = (n) => (total > 0 ? Math.round((n / total) * 100) : 0);
    const todayStr = new Date().toLocaleDateString("ms-MY", { day: "2-digit", month: "long", year: "numeric" });

    const w = global.open("", "_blank");
    if (!w) return false;

    const fallbackSvg = `<svg viewBox="0 0 64 64" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="lgp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs>
      <rect width="64" height="64" rx="14" fill="url(#lgp)"/>
      <path d="M23 11H41M26 11V24L14.5 47C13 50 15.2 53.5 18.6 53.5H45.4C48.8 53.5 51 50 49.5 47L38 24V11" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M19 39.5H45L48.3 46.2C49.2 48.2 47.8 50.5 45.4 50.5H18.6C16.2 50.5 14.8 48.2 15.7 46.2L19 39.5Z" fill="#67e8f9"/>
    </svg>`;
    const logoMarkup = logoDataUrl && /^data:image\//i.test(logoDataUrl)
      ? `<img src="${logoDataUrl}" alt="Logo ${esc(namaSekolah)}" style="width:56px;height:56px;object-fit:contain;border-radius:10px;border:1px solid #cbd5e1;padding:2px;background:#fff;" />`
      : fallbackSvg;

    w.document.write(`<!DOCTYPE html>
<html lang="ms">
<head>
  <meta charset="UTF-8" />
  <title>Pelaporan PBD Kelas (idMe) — ${esc(namaSekolah)} (${esc(kodSekolah)})</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; max-width: 920px; margin: 18px auto; padding: 0 18px 28px; color: #0f172a; line-height: 1.45; font-size: 12px; }
    .bar { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 12px; }
    .btn { background: #0284c7; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 12.5px; }
    .btn-sec { background: #e2e8f0; color: #0f172a; }
    .lh { display: flex; align-items: center; gap: 14px; border-bottom: 3px double #0f172a; padding-bottom: 10px; margin-bottom: 12px; }
    .lh h1 { margin: 0; font-size: 16px; text-transform: uppercase; }
    .lh h2 { margin: 2px 0 0; font-size: 12.5px; color: #0369a1; }
    .lh-meta { margin-left: auto; text-align: right; font-size: 11px; color: #334155; }
    .tp-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 12px 0 8px; }
    .tp-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; text-align: center; }
    .tp-box small { display: block; font-size: 10px; text-transform: uppercase; font-weight: 700; color: #475569; }
    .tp-box strong { display: block; font-size: 16px; margin: 2px 0; }
    .idme-strip { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin: 0 0 12px; }
    .idme-cell { border: 1px solid #cbd5e1; border-radius: 6px; padding: 5px 6px; text-align: center; background: #f8fafc; font-size: 11px; }
    .idme-cell strong { display: block; font-size: 13px; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; margin-top: 10px; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 6px; text-align: left; vertical-align: top; }
    th { background: #eff6ff; color: #1e3a8a; font-weight: 700; }
    .pill { display: inline-block; padding: 2px 7px; border-radius: 999px; font-weight: 700; font-size: 10px; white-space: nowrap; }
    .p-low { background: #ffe4e6; color: #be123c; }
    .p-mid { background: #fef3c7; color: #b45309; }
    .p-high { background: #d1fae5; color: #047857; }
    .sigs { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; margin-top: 28px; page-break-inside: avoid; }
    .sig-line { margin-top: 40px; border-top: 1px solid #334155; padding-top: 4px; font-size: 11px; }
    @media print { .bar { display: none !important; } body { margin: 0; padding: 0; } }
  </style>
</head>
<body>
  <div class="bar">
    <button class="btn" onclick="window.print()">🖨️ Cetak / Simpan PDF (Fail Panitia &amp; idMe)</button>
    <button class="btn btn-sec" onclick="window.close()">✕ Tutup</button>
  </div>
  <header class="lh">
    ${logoMarkup}
    <div>
      <h1>${esc(schoolFullHeading)} (${esc(kodSekolah)})</h1>
      <h2>PELAPORAN PENTAKSIRAN BILIK DARJAH (PBD) KIMIA KSSM 4541 — RUJUKAN idMe</h2>
      <div style="font-size:11px;color:#475569;">Kelas: <strong>${esc(kelasLabel)}</strong> &bull; Dijana melalui ${esc(portalTitle)}</div>
    </div>
    <div class="lh-meta">
      <strong>FAIL PANITIA KIMIA</strong><br/>
      <span>Tarikh: ${esc(todayStr)}</span><br/>
      <span>Jumlah Murid: ${total}</span>
    </div>
  </header>

  <div class="tp-grid">
    <div class="tp-box"><small>Jumlah Murid</small><strong style="color:#0369a1;">${total}</strong><span>Kelas: ${esc(kelasLabel)}</span></div>
    <div class="tp-box" style="border-left:4px solid #e11d48;"><small>TP1 – TP2 (Pemulihan)</small><strong style="color:#be123c;">${lowCnt} (${pctOf(lowCnt)}%)</strong><span>Skor 0% – 39%</span></div>
    <div class="tp-box" style="border-left:4px solid #d97706;"><small>TP3 – TP4 (Pengukuhan)</small><strong style="color:#b45309;">${midCnt} (${pctOf(midCnt)}%)</strong><span>Skor 40% – 69%</span></div>
    <div class="tp-box" style="border-left:4px solid #059669;"><small>TP5 – TP6 (Pengayaan)</small><strong style="color:#047857;">${highCnt} (${pctOf(highCnt)}%)</strong><span>Skor 70% – 100%</span></div>
  </div>

  <div class="idme-strip">
    ${["TP1", "TP2", "TP3", "TP4", "TP5", "TP6"].map((tp) => `<div class="idme-cell"><span>${tp} (idMe)</span><strong>${tpCounts[tp]}</strong></div>`).join("")}
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:4%;">Bil</th>
        <th style="width:23%;">Nama Murid</th>
        <th style="width:12%;">Kelas</th>
        <th style="width:23%;">Bab / Aktiviti Terkini</th>
        <th style="width:8%;">Skor</th>
        <th style="width:9%;">Amali</th>
        <th style="width:11%;">Julat PBD</th>
        <th style="width:10%;">TP idMe</th>
      </tr>
    </thead>
    <tbody>
      ${
        records.length
          ? records.map((r, i) => {
              const skor = Number(r.skorPeratus ?? r.overallPbdPct ?? 0);
              const band = getPbdBand(skor);
              const cls = band.tier === "high" ? "p-high" : band.tier === "mid" ? "p-mid" : "p-low";
              const actLabel = [r.jenisAktiviti, r.tajukBab].filter(Boolean).join(" — ") || "Diagnostik PBD";
              const singleTp = r.tpTunggal || band.exact;
              return `<tr>
                <td>${i + 1}</td>
                <td><strong>${esc(r.namaMurid || r.studentName || "—")}</strong>${r.bilAktiviti > 1 ? `<br/><small style="color:#475569;">(${r.bilAktiviti} aktiviti direkod)</small>` : ""}</td>
                <td>${esc(r.kelas || r.className || "—")}</td>
                <td>${esc(actLabel)}</td>
                <td><strong>${skor}%</strong></td>
                <td>${Number(r.bilAmaliSelesai ?? r.amaliDone ?? 0)} / 46</td>
                <td><span class="pill ${cls}">${esc(r.tahapPenguasaan || band.band)}</span></td>
                <td><strong><span class="pill ${cls}">${esc(singleTp)}</span></strong></td>
              </tr>`;
            }).join("")
          : `<tr><td colspan="8" style="text-align:center;padding:18px;color:#64748b;">Tiada rekod murid bagi tapisan ini.</td></tr>`
      }
    </tbody>
  </table>

  <div class="sigs">
    <div>
      <strong>Disediakan oleh:</strong>
      <div class="sig-line">${teacherName ? `<strong>${esc(teacherName)}</strong><br/>` : ""}<strong>Guru Mata Pelajaran Kimia</strong><br/>${esc(schoolFullHeading)} (${esc(kodSekolah)})<br/>Tarikh: ________________________</div>
    </div>
    <div>
      <strong>Disemak &amp; Disahkan oleh:</strong>
      <div class="sig-line">${headPanelName ? `<strong>${esc(headPanelName)}</strong><br/>` : ""}<strong>Ketua Panitia Kimia / GKMP Sains</strong><br/>${esc(schoolFullHeading)} (${esc(kodSekolah)})<br/>Tarikh: ________________________</div>
    </div>
  </div>
</body>
</html>`);
    w.document.close();
    return true;
  }

  global.KIMIA_KSSM = {
    DEFAULT_SCHOOL_CODE,
    DEFAULT_SCHOOL_NAME,
    DEFAULT_GAS_WEBAPP_URL,
    DEFAULT_SMKM_CLASSES,
    parseClassListString,
    normalisasiKodSekolah,
    normalisasiNamaKelas,
    kelasMatchKey,
    resolveGasUrlFromParams,
    extractGasScriptId,
    getSchoolProfile,
    getSchoolLabel,
    getUrlParams,
    getUrlSchoolParam,
    DEFAULT_DSKP,
    CHAPTER_CLINIC_MAP,
    AMALI_SAFETY_MAP,
    getPbdBand,
    getChapterClinicIntervention,
    getAmaliSafetyProfile,
    renderAmaliSafetyBox,
    buildPanitiaSummaryData,
    exportPanitiaCsv,
    openPanitiaPrintReport,
    openClassPbdPrintReport
  };
})(window);
