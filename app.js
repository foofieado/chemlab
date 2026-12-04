/* ==========================================================================
   Mutiara ChemLab (SMK Mutiara, Labuan) — Pengawal Aplikasi Utama (Pelajar, SPM Bank & Mod Guru)
   ========================================================================== */

(function () {
  "use strict";

  const {
    CHAPTERS,
    DEFAULT_SETTINGS,
    DEFAULT_NOTES,
    DEFAULT_AMALI,
    DEFAULT_SIMULATIONS,
    DEFAULT_QUESTIONS,
    DEFAULT_MODULES,
    DEFAULT_SPM_PAPERS
  } = window.KIMIA_DATA;

  const EXPANDED_NOTES = [
    ...(window.KIMIA_NOTES_T4 || []),
    ...(window.KIMIA_NOTES_T5 || [])
  ];
  const MASTER_DEFAULT_NOTES = EXPANDED_NOTES.length ? EXPANDED_NOTES : DEFAULT_NOTES;

  const QUIZ_BANK = window.KIMIA_QUIZ_BANK || [];
  const CHEMQUEST_BANK = window.CHEMQUEST_2025 || [];
  const BASE_QUESTIONS = QUIZ_BANK.length
    ? [
        ...DEFAULT_QUESTIONS.filter((q) => q.chapterId === "T4-B1"),
        ...QUIZ_BANK
      ]
    : DEFAULT_QUESTIONS;
  const MASTER_DEFAULT_QUESTIONS = [
    ...CHEMQUEST_BANK,
    ...BASE_QUESTIONS
  ];

  const SPM_BANK = {
    kertas1: [...(window.KIMIA_SPM_BANK?.kertas1 || [])],
    kertas2: [
      ...(window.KIMIA_KERTAS2_EXTRA || []),
      ...(window.KIMIA_SPM_BANK?.kertas2 || [])
    ],
    kertas3: [...(window.KIMIA_SPM_BANK?.kertas3 || [])]
  };
  const DIAGRAMS = window.KIMIA_DIAGRAMS || { NOTE_VISUAL_MAP: {}, SVGS: {} };
  const SIMS = window.KIMIA_SIMS;

  const LS_KEY = "kimiaKssmDigital_v69_bilingual";
  const PREV_LS_KEYS = ["kimiaKssmDigital_v67_hud", "kimiaKssmDigital_v56_all46_amali_3d", "kimiaKssmDigital_v55_std_solution_3d", "kimiaKssmDigital_v54_alkali_chem_3d", "kimiaKssmDigital_v53_acid_chem_3d", "kimiaKssmDigital_v52_ph_conc_3d", "kimiaKssmDigital_v51_acid_alkali_water_3d", "kimiaKssmDigital_v50_period3_oxides_3d", "kimiaKssmDigital_v49_solubility_temp_3d", "kimiaKssmDigital_v48_heat_salt_3d", "kimiaKssmDigital_v47_elec_factors_3d", "kimiaKssmDigital_v46_heat_combustion_3d", "kimiaKssmDigital_v45_latex_soap_3d", "kimiaKssmDigital_v44_heat_prec_disp_3d", "kimiaKssmDigital_v43_ester_ox_3d", "kimiaKssmDigital_v42_all_kssm_3d", "kimiaKssmDigital_v41_rusting_3d", "kimiaKssmDigital_v40_qual_analysis_3d", "kimiaKssmDigital_v39_vulcanization_3d", "kimiaKssmDigital_v38_heat_neut_3d", "kimiaKssmDigital_v37_rate_conc_3d", "kimiaKssmDigital_v36_galvanic_3d", "kimiaKssmDigital_v35_salt_prep_3d", "kimiaKssmDigital_v34_electrolysis_3d", "kimiaKssmDigital_v33_rate_temp_3d", "kimiaKssmDigital_v32_titration_3d", "kimiaKssmDigital_v31_chemquest_full", "kimiaKssmDigital_v30_chemquest_2025", "kimiaKssmDigital_v29_iupac_amali_mobile", "kimiaKssmDigital_v28_t5_all_sims", "kimiaKssmDigital_v27_t5b1_redox", "kimiaKssmDigital_v26_ionic_eq_sim", "kimiaKssmDigital_v25_b8_materials", "kimiaKssmDigital_v24_b7_acid_graph", "kimiaKssmDigital_v23_b7_rate", "kimiaKssmDigital_v22_gas_anion", "kimiaKssmDigital_v21_bond_sim", "kimiaKssmDigital_v20_kssm_eq", "kimiaKssmDigital_v19_ux_kssm", "kimiaKssmDigital_v18_rajah_kssm", "kimiaKssmDigital_v17_audit_kssm", "kimiaKssmDigital_v16_istilah_kssm", "kimiaKssmDigital_v15_spm_skema", "kimiaKssmDigital_v14_spm_trials", "kimiaKssmDigital_v13_spm_complete", "kimiaKssmDigital_v12_amali_bruv", "kimiaKssmDigital_v11_bento_visual"];
  let confirmCallback = null;
  let spmTimerHandle = null;
  let spmTimerSec = 0;
  let spmExamRemainSec = 4500;

  const cloneData = (obj) => JSON.parse(JSON.stringify(obj));

  function loadStore() {
    try {
      const raw = window.localStorage.getItem(LS_KEY);
      if (raw) return JSON.parse(raw);
      for (const prevKey of PREV_LS_KEYS) {
        const oldRaw = window.localStorage.getItem(prevKey);
        if (oldRaw) {
          const old = JSON.parse(oldRaw);
          return {
            settings: old.settings,
            notesRead: old.notesRead,
            amaliCompleted: old.amaliCompleted,
            quizAnswers: old.quizAnswers,
            customQuestions: Array.isArray(old.customQuestions) ? old.customQuestions : [],
            deletedQuestionIds: old.deletedQuestionIds || {},
            spmK1Answers: old.spmK1Answers,
            spmK2Checks: old.spmK2Checks,
            spmK3Checks: old.spmK3Checks || {},
            clinicQuizAnswers: old.clinicQuizAnswers || {},
            clinicCardsKnown: old.clinicCardsKnown || {},
            clinicPlanChecks: old.clinicPlanChecks || {}
          };
        }
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  const saved = loadStore();
  const isFreshHudMigration = !window.localStorage.getItem(LS_KEY);
  const storedLang = (() => {
    try {
      const k = window.localStorage.getItem("mutiaraChemLab_lang");
      if (["bm", "en", "dlp"].includes(k)) return k;
    } catch (_) {}
    const fromSettings = saved?.settings?.langMode;
    return ["bm", "en", "dlp"].includes(fromSettings) ? fromSettings : "bm";
  })();
  const initialSettings = Object.assign(
    {},
    DEFAULT_SETTINGS,
    {
      themeColor: "blue",
      darkMode: true,
      langMode: storedLang,
      projectorMode: false,
      projectorPrevSettings: null,
      pbdSyncUrl: "https://script.google.com/macros/s/AKfycbw4DY9PEPlhhbRrnn3kR9KUKTtAithAKZI0cLaJCOR71RIvA5XNbO0xmRAlExYTog3d/exec",
      schoolClasses: {
        t4: ["4 AL-BUKHARI", "4 AL-GHAZALI", "4 AL-KHAWARIZMI", "4 AS-SYAFIE", "4 IBNU SINA", "4 HEBAT"],
        t5: ["5 AL-BUKHARI", "5 AL-GHAZALI", "5 AL-KHAWARIZMI", "5 AS-SYAFIE", "5 IBNU SINA"]
      }
    },
    saved?.settings || {},
    isFreshHudMigration ? { darkMode: true, themeColor: "blue" } : {},
    { langMode: storedLang }
  );
  delete initialSettings.deviceView;
  if (window.BI && typeof window.BI.setLang === "function") {
    window.BI.setLang(initialSettings.langMode);
  }
  if (["KimiaKSSM Digital", "AlkimiaLab", "Alkimia Mutiara"].includes(initialSettings.siteTitle)) {
    initialSettings.siteTitle = DEFAULT_SETTINGS.siteTitle;
  }
  if (initialSettings.siteSubtitle === "Panitia Kimia — Portal Pembelajaran Interaktif" || initialSettings.siteSubtitle === "Panitia Kimia • SMK Mutiara, Labuan") {
    initialSettings.siteSubtitle = DEFAULT_SETTINGS.siteSubtitle;
  }
  const savedCustomQuestions = Array.isArray(saved?.customQuestions) ? saved.customQuestions : [];
  const savedDeletedQIds = Object.assign({}, saved?.deletedQuestionIds || {});
  const initialQuestions = [
    ...cloneData(MASTER_DEFAULT_QUESTIONS).filter((q) => !savedDeletedQIds[q.id]),
    ...cloneData(savedCustomQuestions)
  ];

  let state = {
    settings: initialSettings,
    notes: Array.isArray(saved?.notes) && saved.notes.length ? saved.notes : cloneData(MASTER_DEFAULT_NOTES),
    amali: Array.isArray(saved?.amali) && saved.amali.length ? saved.amali : cloneData(DEFAULT_AMALI),
    simulations: Array.isArray(saved?.simulations) && saved.simulations.length ? saved.simulations : cloneData(DEFAULT_SIMULATIONS),
    questions: initialQuestions,
    customQuestions: cloneData(savedCustomQuestions),
    deletedQuestionIds: savedDeletedQIds,
    modules: Array.isArray(saved?.modules) && saved.modules.length ? saved.modules : cloneData(DEFAULT_MODULES),
    spmPapers: Array.isArray(saved?.spmPapers) && saved.spmPapers.length ? saved.spmPapers : cloneData(DEFAULT_SPM_PAPERS),
    notesRead: Object.assign({}, saved?.notesRead || {}),
    amaliCompleted: Object.assign({}, saved?.amaliCompleted || {}),
    quizAnswers: Object.assign({}, saved?.quizAnswers || {}),
    spmK1Answers: Object.assign({}, saved?.spmK1Answers || {}),
    spmK2Checks: Object.assign({}, saved?.spmK2Checks || {}),
    spmK3Checks: Object.assign({}, saved?.spmK3Checks || {}),
    clinicQuizAnswers: Object.assign({}, saved?.clinicQuizAnswers || {}),
    clinicCardsKnown: Object.assign({}, saved?.clinicCardsKnown || {}),
    clinicPlanChecks: Object.assign({}, saved?.clinicPlanChecks || {}),
    dskpTeacherNotes: Object.assign({}, saved?.dskpTeacherNotes || {}),
    dskpCustomSps: Object.assign({}, saved?.dskpCustomSps || {}),
    studentProfile: (() => {
      const savedProf = saved?.studentProfile || {};
      let urlSchool = "";
      try {
        urlSchool = String(new URLSearchParams(window.location.search).get("school") || "").replace(/[@\s]+/g, "").trim().toUpperCase();
      } catch (_) {}
      return {
        schoolCode: urlSchool || String(savedProf.schoolCode || "").replace(/[@\s]+/g, "").trim().toUpperCase(),
        className: savedProf.className || "",
        name: savedProf.name || ""
      };
    })(),
    pbdRecords: Array.isArray(saved?.pbdRecords) ? saved.pbdRecords : [],
    pbdFilterSchool: String(saved?.pbdFilterSchool || "WEE1015").replace(/[@\s]+/g, "").trim().toUpperCase() || "WEE1015",
    pbdFilterClass: "ALL",
    pbdFilterTp: "ALL",
    mode: "student",
    studentSubView: "chapter",
    selectedForm: 4,
    selectedChapterId: "T4-B2",
    cmsDskpChapterId: "T4-B1",
    activeWsTab: "nota",
    activeQuizSlotFilter: "ALL",
    activeQuizSourceFilter: "ALL",
    activeQuizStatusFilter: "ALL",
    quizPage: 1,
    quizPageSize: 15,
    activeSpmSubTab: "kertas1",
    spmK1FilterYear: "all",
    spmK1FilterForm: "all",
    spmK1ExamMode: false,
    spmK1ExamSubmitted: false,
    spmK1ExamPicks: {},
    spmK2FilterSection: "all",
    spmPapersFilterYear: "all",
    spmPapersQuery: "",
    masterViewMode: "grid",
    activeCmsTab: "notes",
    teacherUnlocked: false,
    masterFilters: { form: "ALL", theme: "ALL", status: "ALL", query: "" }
  };

  function persistStore() {
    try {
      window.localStorage.setItem(
        LS_KEY,
        JSON.stringify({
          settings: state.settings,
          notes: state.notes,
          amali: state.amali,
          simulations: state.simulations,
          customQuestions: state.customQuestions,
          deletedQuestionIds: state.deletedQuestionIds,
          modules: state.modules,
          spmPapers: state.spmPapers,
          notesRead: state.notesRead,
          amaliCompleted: state.amaliCompleted,
          quizAnswers: state.quizAnswers,
          spmK1Answers: state.spmK1Answers,
          spmK2Checks: state.spmK2Checks,
          spmK3Checks: state.spmK3Checks,
          clinicQuizAnswers: state.clinicQuizAnswers,
          clinicCardsKnown: state.clinicCardsKnown,
          clinicPlanChecks: state.clinicPlanChecks,
          dskpTeacherNotes: state.dskpTeacherNotes,
          dskpCustomSps: state.dskpCustomSps,
          studentProfile: state.studentProfile,
          pbdRecords: state.pbdRecords,
          pbdFilterSchool: state.pbdFilterSchool
        })
      );
      const badge = document.getElementById("cloudStatusBadge");
      if (badge) badge.innerHTML = `<span class="status-dot"></span><span>${biPair("Disimpan", "Saved", true)}</span>`;
    } catch (_) {}
  }

  const BI = window.BI;
  const KSSM = window.KIMIA_KSSM;
  const DEFAULT_SCHOOL_CODE = KSSM?.DEFAULT_SCHOOL_CODE || "WEE1015";
  const DEFAULT_SCHOOL_NAME = KSSM?.DEFAULT_SCHOOL_NAME || "SMK Mutiara, W.P. Labuan";
  const DEFAULT_GAS_WEBAPP_URL = KSSM?.DEFAULT_GAS_WEBAPP_URL || "https://script.google.com/macros/s/AKfycbw4DY9PEPlhhbRrnn3kR9KUKTtAithAKZI0cLaJCOR71RIvA5XNbO0xmRAlExYTog3d/exec";
  const DEFAULT_SMKM_CLASSES = KSSM?.DEFAULT_SMKM_CLASSES || {
    t4: ["4 AL-BUKHARI", "4 AL-GHAZALI", "4 AL-KHAWARIZMI", "4 AS-SYAFIE", "4 IBNU SINA", "4 HEBAT"],
    t5: ["5 AL-BUKHARI", "5 AL-GHAZALI", "5 AL-KHAWARIZMI", "5 AS-SYAFIE", "5 IBNU SINA"]
  };
  const OFFLINE_QUEUE_LS_KEY = "mutiaraChemLab_pbdOfflineQueue";

  function getClassesForSchool(kod) {
    const norm = normalisasiKodSekolah(kod);
    if (!norm) return { t4: [], t5: [], hasConfigured: false };
    const byCode = state.settings?.schoolClassesByCode || {};
    if (byCode[norm]) {
      const t4 = Array.isArray(byCode[norm].t4) ? byCode[norm].t4 : [];
      const t5 = Array.isArray(byCode[norm].t5) ? byCode[norm].t5 : [];
      return { t4, t5, hasConfigured: t4.length + t5.length > 0 };
    }
    if (norm === DEFAULT_SCHOOL_CODE) {
      const sc = state.settings?.schoolClasses;
      const t4 = Array.isArray(sc?.t4) ? sc.t4 : [...DEFAULT_SMKM_CLASSES.t4];
      const t5 = Array.isArray(sc?.t5) ? sc.t5 : [...DEFAULT_SMKM_CLASSES.t5];
      return { t4, t5, hasConfigured: t4.length + t5.length > 0 };
    }
    return { t4: [], t5: [], hasConfigured: false };
  }

  function saveClassesForSchool(kod, clsObj) {
    const norm = normalisasiKodSekolah(kod) || DEFAULT_SCHOOL_CODE;
    const cleanArr = (arr) => [...new Set((Array.isArray(arr) ? arr : []).map((x) => String(x || "").trim().toUpperCase()).filter(Boolean))];
    const next = { t4: cleanArr(clsObj?.t4), t5: cleanArr(clsObj?.t5) };
    if (!state.settings.schoolClassesByCode) state.settings.schoolClassesByCode = {};
    state.settings.schoolClassesByCode[norm] = next;
    if (norm === DEFAULT_SCHOOL_CODE) {
      state.settings.schoolClasses = { t4: [...next.t4], t5: [...next.t5] };
    }
    persistStore();
    return next;
  }

  function getSmkmClasses() {
    const res = getClassesForSchool(DEFAULT_SCHOOL_CODE);
    return { t4: res.t4, t5: res.t5 };
  }

  function getActiveGasUrl() {
    const u = (state.settings?.pbdSyncUrl || "").trim();
    return u || DEFAULT_GAS_WEBAPP_URL;
  }

  function readOfflinePbdQueue() {
    try {
      const raw = window.localStorage.getItem(OFFLINE_QUEUE_LS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function writeOfflinePbdQueue(arr) {
    try {
      window.localStorage.setItem(OFFLINE_QUEUE_LS_KEY, JSON.stringify(arr || []));
    } catch (_) {}
  }

  function upsertLocalPbdRecord(payload) {
    if (!payload) return;
    const normCode = normalisasiKodSekolah(payload.kodSekolah || payload.schoolCode || DEFAULT_SCHOOL_CODE);
    const key = `${normCode}|${String(payload.kelas || "").toUpperCase()}|${String(payload.namaMurid || "").toUpperCase()}`;
    const entry = {
      key,
      kodSekolah: normCode,
      schoolCode: normCode,
      namaSekolah: payload.namaSekolah || getSchoolLabel(normCode),
      kelas: String(payload.kelas || "").toUpperCase(),
      className: String(payload.kelas || "").toUpperCase(),
      namaMurid: String(payload.namaMurid || "").toUpperCase(),
      studentName: String(payload.namaMurid || "").toUpperCase(),
      idAktiviti: payload.idAktiviti || "DIAGNOSTIK_PBD",
      jenisAktiviti: payload.jenisAktiviti || "Diagnostik PBD",
      tajukBab: payload.tajukBab || "Keseluruhan 13 Bab",
      skorPeratus: Number(payload.skorPeratus ?? 0),
      overallPbdPct: Number(payload.skorPeratus ?? 0),
      tahapPenguasaan: payload.tahapPenguasaan || (KSSM ? KSSM.getPbdBand(payload.skorPeratus ?? 0).band : "TP1 - TP2"),
      pbdBand: payload.tahapPenguasaan || (KSSM ? KSSM.getPbdBand(payload.skorPeratus ?? 0).band : "TP1 - TP2"),
      bilAmaliSelesai: Number(payload.bilAmaliSelesai ?? 0),
      amaliDone: Number(payload.bilAmaliSelesai ?? 0),
      bilKlinikSelesai: Number(payload.bilKlinikSelesai ?? 0),
      clinicScore: Number(payload.bilKlinikSelesai ?? 0),
      updatedAt: payload.updatedAt || new Date().toISOString()
    };
    const idx = state.pbdRecords.findIndex((r) => r.key === key);
    if (idx >= 0) state.pbdRecords[idx] = entry;
    else state.pbdRecords.unshift(entry);
    persistStore();
  }

  async function flushPbdOfflineQueue(notify) {
    const queue = readOfflinePbdQueue();
    if (!queue.length) return 0;
    const endpoint = getActiveGasUrl();
    if (!endpoint || (typeof navigator !== "undefined" && navigator.onLine === false)) return 0;
    const remaining = [];
    let sent = 0;
    for (const item of queue) {
      try {
        const resp = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(item)
        });
        if (resp && (resp.ok || resp.type === "opaque")) sent++;
        else remaining.push(item);
      } catch (_) {
        remaining.push(item);
      }
    }
    writeOfflinePbdQueue(remaining);
    if (notify && sent > 0) {
      showToast(`☁️ ${sent} rekod luar talian disegerakkan ke awan§§☁️ ${sent} offline records synced to cloud`);
    }
    return sent;
  }

  async function autoSyncPbdActivity(opts) {
    const o = opts || {};
    const prof = state.studentProfile || {};
    const kodSekolah = normalisasiKodSekolah(prof.schoolCode);
    const kelas = String(prof.className || "").trim().toUpperCase();
    const namaMurid = String(prof.name || "").trim().toUpperCase();

    if (!kodSekolah || !kelas || !namaMurid) {
      if (o.promptIfMissing && typeof window.openStudentProfileModalGlobal === "function") {
        showToast("Sila lengkapkan Profil Pelajar dahulu untuk menyegerakkan rekod PBD.§§Please complete Student Profile first to sync PBD.", "error");
        window.openStudentProfileModalGlobal();
      }
      return null;
    }

    const diag = window.KIMIA_PRO
      ? window.KIMIA_PRO.computeDiagnostics(state, CHAPTERS, SPM_BANK)
      : { overallPbdPct: 0, doneAmali: 0, clinicScore: 0 };
    const bilAmaliSelesai = state.amali.filter((a) => state.amaliCompleted[a.id]).length;
    const bilKlinikSelesai = window.KIMIA_CLINIC ? window.KIMIA_CLINIC.getScore(state.clinicQuizAnswers) : 0;
    const skorPeratus = Math.max(0, Math.min(100, Math.round(o.skorPeratus != null ? Number(o.skorPeratus) : (diag.overallPbdPct ?? 0))));
    const tahapPenguasaan = KSSM ? KSSM.getPbdBand(skorPeratus).band : (skorPeratus >= 70 ? "TP5 - TP6" : skorPeratus >= 40 ? "TP3 - TP4" : "TP1 - TP2");

    const payload = {
      kodSekolah,
      namaSekolah: getSchoolLabel(kodSekolah),
      kelas,
      namaMurid,
      idAktiviti: o.idAktiviti || "DIAGNOSTIK_PBD",
      jenisAktiviti: o.jenisAktiviti || "Diagnostik PBD",
      tajukBab: biPlain(o.tajukBab || "Keseluruhan 13 Bab KSSM", "bm"),
      skorPeratus,
      tahapPenguasaan,
      bilAmaliSelesai,
      bilKlinikSelesai
    };

    upsertLocalPbdRecord({ ...payload, updatedAt: new Date().toISOString() });

    const endpoint = getActiveGasUrl();
    if (!endpoint) return payload;

    const isOffline = typeof navigator !== "undefined" && navigator.onLine === false;
    if (isOffline) {
      const q = readOfflinePbdQueue();
      q.push(payload);
      writeOfflinePbdQueue(q);
      if (!o.silent) showToast("📥 Luar talian — rekod PBD disimpan dalam giliran penyegerakan§§📥 Offline — PBD record queued for sync");
      return payload;
    }

    try {
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (resp && (resp.ok || resp.type === "opaque")) {
        if (!o.silent) showToast("☁️ Rekod PBD disegerakkan ke awan§§☁️ PBD record synced to cloud");
        flushPbdOfflineQueue(false);
      } else {
        throw new Error("HTTP " + (resp ? resp.status : "ERR"));
      }
    } catch (_) {
      const q = readOfflinePbdQueue();
      q.push(payload);
      writeOfflinePbdQueue(q);
      if (!o.silent) showToast("📥 Sambungan terganggu — rekod disimpan dalam giliran luar talian§§📥 Connection interrupted — queued offline");
    }
    return payload;
  }

  window.KIMIA_AUTO_SYNC_PBD = autoSyncPbdActivity;
  window.flushPbdOfflineQueue = flushPbdOfflineQueue;

  function normalisasiKodSekolah(kod) {
    if (KSSM && typeof KSSM.normalisasiKodSekolah === "function") {
      return KSSM.normalisasiKodSekolah(kod);
    }
    return String(kod ?? "").replace(/[@\s]+/g, "").trim().toUpperCase();
  }

  function getSchoolLabel(kod) {
    const norm = normalisasiKodSekolah(kod);
    if (!norm) return "";
    if (norm === DEFAULT_SCHOOL_CODE) return DEFAULT_SCHOOL_NAME;
    return `Sekolah (${norm})`;
  }

  function getUrlSchoolInfo() {
    if (KSSM && typeof KSSM.getUrlSchoolParam === "function") {
      return KSSM.getUrlSchoolParam();
    }
    try {
      const raw = new URLSearchParams(window.location.search).get("school");
      const normalized = normalisasiKodSekolah(raw);
      return { raw: raw || "", normalized, hasParam: !!normalized };
    } catch (_) {
      return { raw: "", normalized: "", hasParam: false };
    }
  }

  function escapeRaw(str) {
    return BI
      ? BI.esc(str)
      : String(str ?? "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
  }

  function escapeHtml(str) {
    return BI ? BI.html(str) : escapeRaw(str);
  }

  function biInline(str, withSlash) {
    return BI ? BI.inline(str, withSlash) : escapeRaw(str);
  }

  function biPlain(str) {
    return BI ? BI.plain(str) : String(str ?? "");
  }

  function biAttr(str) {
    return BI ? BI.attr(str) : escapeRaw(str);
  }

  function biPair(bm, en, asInline) {
    return BI ? BI.pair(bm, en, asInline) : escapeRaw(bm);
  }

  function biSub(bm, en) {
    return BI ? BI.sub(bm, en) : escapeRaw(bm);
  }

  function biEn(en) {
    return `<em class="bi-en-inline">${escapeRaw(en)}</em>`;
  }

  function biEnBlock(en) {
    return `<span class="bi-en">${escapeRaw(en)}</span>`;
  }

  const getChapterById = (id) => CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];

  function showToast(msg, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = `toast ${type === "error" ? "error" : ""}`;
    el.innerHTML = escapeHtml(msg);
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function showConfirmModal(title, message, onOk) {
    document.getElementById("confirmTitle").innerHTML = escapeHtml(title);
    document.getElementById("confirmMessage").innerHTML = escapeHtml(message);
    confirmCallback = onOk;
    document.getElementById("confirmModal").classList.remove("hidden");
  }

  function applyThemeAndSettings() {
    const s = state.settings;
    const html = document.documentElement;
    html.classList.toggle("dark", !!s.darkMode);
    if (s.themeColor && s.themeColor !== "blue") html.setAttribute("data-theme", s.themeColor);
    else html.removeAttribute("data-theme");
    html.classList.remove("font-scale-sm", "font-scale-md", "font-scale-lg");
    html.classList.add(`font-scale-${s.fontSize || "md"}`);

    // Pastikan tiada kelas simulasi peranti lama (biarkan CSS responsif kendalikan skrin)
    html.classList.remove("device-laptop", "device-mobile");

    // Penyelarasan Sistem Togol Bahasa Pintar (BM | EN | DLP)
    const langMode = ["bm", "en", "dlp"].includes(s.langMode) ? s.langMode : "bm";
    s.langMode = langMode;
    if (BI && typeof BI.setLang === "function") BI.setLang(langMode);
    else {
      html.setAttribute("data-lang", langMode);
      html.lang = langMode === "en" ? "en" : "ms";
    }
    document.querySelectorAll("#langToggleGroup [data-lang-mode]").forEach((b) => {
      const isAct = b.dataset.langMode === langMode;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-pressed", String(isAct));
    });

    // Kemas kini placeholder carian & modal mengikut bahasa aktif
    const gSearchInp = document.getElementById("globalSearchInput");
    if (gSearchInp) {
      gSearchInp.placeholder = langMode === "en"
        ? "Search notes, 3D labs, formulae, quizzes, SPM..."
        : langMode === "dlp"
          ? "Cari nota, amali 3D, kuiz, SPM... / Search notes, 3D labs..."
          : "Cari nota, amali 3D, formula, kuiz, SPM...";
    }
    const mSearchInp = document.getElementById("mobileSearchInput");
    if (mSearchInp) {
      mSearchInp.placeholder = langMode === "en"
        ? "Search topics, 3D labs, simulations, quizzes..."
        : langMode === "dlp"
          ? "Cari topik, amali 3D, kuiz... / Search topics, 3D labs..."
          : "Cari topik, amali 3D, simulasi, kuiz, SPM...";
    }
    const passInp = document.getElementById("teacherPasscodeInput");
    if (passInp) {
      passInp.placeholder = langMode === "en"
        ? "Enter teacher passcode..."
        : langMode === "dlp"
          ? "Masukkan kata laluan... / Enter passcode..."
          : "Masukkan kata laluan guru...";
    }

    // Penyelarasan Mod Projektor & bar sisi boleh lipat
    const isProjector = !!s.projectorMode;
    html.classList.toggle("projector-mode", isProjector);
    const projBtn = document.getElementById("projectorModeBtn");
    if (projBtn) {
      projBtn.classList.toggle("active", isProjector);
      projBtn.setAttribute("aria-pressed", String(isProjector));
      projBtn.title = isProjector
        ? (langMode === "en"
            ? "Projector Mode ON — Click to restore previous settings"
            : "Mod Projektor AKTIF — Klik semula untuk kembali ke tetapan asal")
        : (langMode === "en"
            ? "Classroom LCD Projector Mode (Lab Paper, A+, Full Width)"
            : "Mod Projektor LCD Kelas (Kertas Makmal, A+, Skrin Penuh)");
    }

    html.classList.toggle("sidebar-collapsed", !!s.sidebarCollapsed);
    const sbColBtn = document.getElementById("sidebarCollapseBtn");
    if (sbColBtn) {
      sbColBtn.classList.toggle("is-collapsed", !!s.sidebarCollapsed);
      sbColBtn.setAttribute("aria-expanded", String(!s.sidebarCollapsed));
      sbColBtn.title = s.sidebarCollapsed
        ? (langMode === "en" ? "Expand Chapter Sidebar" : "Luaskan Bar Sisi Bab")
        : (langMode === "en" ? "Collapse Sidebar (Focus Mode)" : "Kecilkan Bar Sisi (Mod Fokus Penuh)");
    }

    document.getElementById("headerSiteTitle").textContent = biPlain(s.siteTitle);
    document.getElementById("headerSiteSubtitle").innerHTML = biInline(s.siteSubtitle);
    document.getElementById("footerSiteTitle").textContent = biPlain(s.siteTitle);
    document.title = `${biPlain(s.siteTitle)} — ${biPlain(s.siteSubtitle)}`;

    // Segerakkan status aktif pada Panel Pemilih Tema Pelajar
    document.querySelectorAll("#themePickerPopover [data-pick-theme]").forEach((b) => {
      b.classList.toggle("active", b.dataset.pickTheme === (s.themeColor || "blue"));
    });
    document.querySelectorAll("#themePickerPopover [data-pick-dark]").forEach((b) => {
      b.classList.toggle("btn-brand", (b.dataset.pickDark === "true") === !!s.darkMode);
    });
    document.querySelectorAll("#themePickerPopover [data-pick-font]").forEach((b) => {
      b.classList.toggle("btn-brand", b.dataset.pickFont === (s.fontSize || "md"));
    });
  }

  /* ========================================================================
     SIDEBAR & WORKSPACE
     ======================================================================== */
  function closeMobileSidebar() {
    document.getElementById("chapterSidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.add("hidden");
  }

  function openSchemeModal(title, bodyHtml) {
    const modal = document.getElementById("schemeModal");
    const tEl = document.getElementById("schemeModalTitle");
    const bEl = document.getElementById("schemeModalBody");
    if (!modal || !tEl || !bEl) return;
    tEl.innerHTML = escapeHtml(title);
    bEl.innerHTML = bodyHtml;
    modal.classList.remove("hidden");
  }

  function openAmaliScheme(a) {
    if (!a) return;
    openSchemeModal(`Skema Amali • SP ${a.spCode} (T${a.form})§§Experiment Scheme • SP ${a.spCode} (F${a.form})`, `
      <div class="def-box"><strong>Tajuk ${biEn("Title")}:</strong> ${escapeHtml(a.title)}</div>
      <div class="grid-2">
        <div class="info-tile"><strong class="label">Tujuan ${biEn("Aim")}</strong>${escapeHtml(a.tujuan || "—")}</div>
        <div class="info-tile"><strong class="label">Pernyataan Masalah ${biEn("Problem Statement")}</strong>${escapeHtml(a.masalah || "—")}</div>
      </div>
      <div class="tip-box"><strong>Hipotesis (Skema) ${biEn("Hypothesis (Scheme)")}:</strong> ${escapeHtml(a.hipotesis || "—")}</div>
      <div class="grid-3">
        <div class="info-tile tile-pm"><strong class="label">PM ${biEn("MV")}</strong>${escapeHtml(a.pm || "—")}</div>
        <div class="info-tile tile-pb"><strong class="label">PB ${biEn("RV")}</strong>${escapeHtml(a.pb || "—")}</div>
        <div class="info-tile tile-pd"><strong class="label">PD ${biEn("CV")}</strong>${escapeHtml(a.pd || "—")}</div>
      </div>
      <div class="def-box" style="border-left-color:#10B981;"><strong>Kesimpulan / Pemerhatian Skema SPM ${biEn("SPM Scheme Conclusion / Observation")}:</strong> ${escapeHtml(a.kesimpulan || "—")}</div>
    `);
  }

  function openQuizScheme(q, qNum) {
    if (!q) return;
    const letter = String.fromCharCode(65 + (q.correctIndex || 0));
    const optText = Array.isArray(q.options) && q.options[q.correctIndex] ? q.options[q.correctIndex] : `Pilihan ${letter}§§Option ${letter}`;
    openSchemeModal(`Skema Soalan ${qNum || ""}§§Question ${qNum || ""} Scheme`, `
      <div class="info-tile"><strong class="label">Soalan ${biEn("Question")}</strong>${escapeHtml(q.question || "")}</div>
      <div class="tip-box" style="font-size:1rem;"><strong>✓ Jawapan Tepat ${biEn("Correct Answer")}: ${letter}</strong> — ${escapeHtml(optText)}</div>
      <div class="def-box"><strong>Penjelasan Skema SPM ${biEn("SPM Scheme Explanation")}:</strong> ${escapeHtml(q.explanation || "Tiada penjelasan tambahan.§§No additional explanation.")}</div>
    `);
  }

  function renderSidebar() {
    document.getElementById("btnForm4").classList.toggle("active", state.selectedForm === 4);
    document.getElementById("btnForm5").classList.toggle("active", state.selectedForm === 5);
    const btnFormAll = document.getElementById("btnFormAll");
    if (btnFormAll) btnFormAll.classList.toggle("active", state.selectedForm === "ALL");

    const sbLbl = document.getElementById("sidebarFormLabel");
    if (sbLbl) {
      sbLbl.innerHTML = state.selectedForm === 4
        ? `⚛️ ${biPair("BAB TINGKATAN 4 (1.0–8.0)", "FORM 4 CHAPTERS (1.0–8.0)", true)}`
        : state.selectedForm === 5
          ? `⚛️ ${biPair("BAB TINGKATAN 5 (1.0–5.0)", "FORM 5 CHAPTERS (1.0–5.0)", true)}`
          : `⚛️ ${biPair("SEMUA BAB KSSM (T4 & T5)", "ALL KSSM CHAPTERS (F4 & F5)", true)}`;
    }

    const doneAmali = state.amali.filter((a) => state.amaliCompleted[a.id]).length;
    const totalAmali = state.amali.length || 46;
    const amaliPct = Math.round((doneAmali / totalAmali) * 100);
    const spmTotal = SPM_BANK.kertas1.length + SPM_BANK.kertas2.length + SPM_BANK.kertas3.length + state.spmPapers.length;
    document.getElementById("masterAmaliDoneBadge").textContent = `${doneAmali}/${totalAmali}`;
    document.getElementById("sidebarSpmCountBadge").textContent = String(spmTotal);
    const amaliQuickBar = document.getElementById("amaliQuickBar");
    if (amaliQuickBar) amaliQuickBar.style.width = `${Math.max(4, amaliPct)}%`;

    const clBadge = document.getElementById("clinicProgressBadge");
    if (clBadge && window.KIMIA_CLINIC) {
      const clScore = window.KIMIA_CLINIC.getScore(state.clinicQuizAnswers);
      const clTotal = window.KIMIA_CLINIC.TOTAL_DRILLS || 15;
      clBadge.textContent = `${clScore}/${clTotal}`;
      const clBar = document.getElementById("clinicQuickBar");
      if (clBar) clBar.style.width = `${Math.max(4, Math.round((clScore / clTotal) * 100))}%`;
    }
    const diagBadge = document.getElementById("diagOverallBadge");
    const sbPbdBadge = document.getElementById("sidebarPbdBadge");
    if ((diagBadge || sbPbdBadge) && window.KIMIA_PRO) {
      const diag = window.KIMIA_PRO.computeDiagnostics(state, CHAPTERS, SPM_BANK);
      const pbdPct = diag.overallPbdPct != null ? diag.overallPbdPct : diag.overallMastery;
      const pbd = diag.pbd || (KSSM ? KSSM.getPbdBand(pbdPct) : { band: "TP1 - TP2", badgeClass: "tp-badge-low" });
      if (diagBadge) diagBadge.textContent = `${pbdPct}% • ${pbd.band.replace(/\s+/g, "")}`;
      const diagBar = document.getElementById("diagQuickBar");
      if (diagBar) diagBar.style.width = `${Math.max(4, pbdPct)}%`;
      if (sbPbdBadge) {
        sbPbdBadge.textContent = `${pbd.band} (${pbdPct}%)`;
        sbPbdBadge.className = `tp-pill ${pbd.badgeClass}`;
      }
    }

    // Segerakkan paparan widget Profil Pelajar & Kod Sekolah di bar pengepala atas dan bar sisi
    const prof = state.studentProfile || {};
    const normCode = normalisasiKodSekolah(prof.schoolCode);
    const sbProfName = document.getElementById("sidebarProfileName");
    const sbSchoolBadge = document.getElementById("sidebarSchoolCodeBadge");
    const topProfText = document.getElementById("topbarProfileText");
    const topProfBtn = document.getElementById("openStudentProfileBtn");
    if (topProfText) {
      if (prof.name && normCode) {
        const clsPart = prof.className ? ` • ${prof.className}` : "";
        topProfText.textContent = `${prof.name}${clsPart} (${normCode})`;
        if (topProfBtn) topProfBtn.classList.add("has-profile");
      } else {
        topProfText.innerHTML = biPair("Profil Pelajar", "Student Profile", true);
        if (topProfBtn) topProfBtn.classList.remove("has-profile");
      }
    }
    if (sbProfName) {
      sbProfName.innerHTML = prof.name
        ? `${escapeRaw(prof.name)}${prof.className ? ` <small class="muted-text">(${escapeRaw(prof.className)})</small>` : ""}`
        : biPair("Profil Pelajar", "Student Profile", true);
    }
    if (sbSchoolBadge) {
      sbSchoolBadge.textContent = normCode || DEFAULT_SCHOOL_CODE;
      sbSchoolBadge.title = getSchoolLabel(normCode || DEFAULT_SCHOOL_CODE);
    }

    // Serlahkan tab modul atas yang sedang aktif
    const qClinic = document.getElementById("btnBasicClinic");
    const qAmali = document.getElementById("btnMasterAmali");
    const qSpm = document.getElementById("btnSpmQuick");
    const qDiag = document.getElementById("btnDiagReport");
    if (qClinic) qClinic.classList.toggle("active-tile", state.studentSubView === "basicClinic");
    if (qAmali) qAmali.classList.toggle("active-tile", state.studentSubView === "masterAmali");
    if (qSpm) qSpm.classList.toggle("active-tile", state.studentSubView === "chapter" && state.activeWsTab === "spm");
    if (qDiag) qDiag.classList.toggle("active-tile", state.studentSubView === "diagReport");

    document.getElementById("sidebarStatsText").innerHTML = `${doneAmali}/${totalAmali} ${biPair("Amali", "Labs", true)}`;
    document.getElementById("quizProgressBar").style.width = `${Math.max(4, amaliPct)}%`;

    const list = document.getElementById("chapterListContainer");
    const mobileStrip = document.getElementById("mobileChapterStrip");
    const chapters = state.selectedForm === "ALL"
      ? CHAPTERS
      : CHAPTERS.filter((c) => c.form === state.selectedForm);

    const chapterRows = chapters.map((ch) => {
      const isSel = state.studentSubView === "chapter" && state.selectedChapterId === ch.id;
      const chAmali = state.amali.filter((a) => a.chapterId === ch.id);
      const chNotes = state.notes.filter((n) => n.chapterId === ch.id);
      const chQuests = state.questions.filter((q) => q.chapterId === ch.id);
      const aCount = chAmali.length;
      const sCount = state.simulations.filter((s) => s.chapterId === ch.id).length;
      const qCount = chQuests.length;

      const aDone = chAmali.filter((a) => state.amaliCompleted[a.id]).length;
      const nDone = chNotes.filter((n) => state.notesRead[n.id]).length;
      const qDone = chQuests.filter((q) => state.quizAnswers[q.id] !== undefined).length;
      const totalItems = aCount + chNotes.length + Math.min(10, qCount);
      const doneItems = aDone + nDone + Math.min(10, qDone);
      const chPct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

      return { ch, isSel, aCount, sCount, qCount, chPct };
    });

    list.innerHTML = chapterRows
      .map(({ ch, isSel, aCount, sCount, qCount, chPct }) => `
        <button data-ch="${ch.id}" class="ch-nav-btn ${isSel ? "active" : ""}" type="button">
          <span class="ch-code ${ch.form === 4 ? "t4-code" : "t5-code"}">${state.selectedForm === "ALL" ? `T${ch.form} ` : ""}${ch.code}</span>
          <span class="ch-info">
            <span class="ch-title-row">
              <strong>${escapeHtml(ch.title)}</strong>
              <span class="ch-pct-chip">${chPct}%</span>
            </span>
            <small>${aCount} ${biPair("Amali", "Labs", true)} &bull; ${sCount} Sim &bull; ${qCount} ${biPair("Kuiz", "Quiz", true)}</small>
            <span class="ch-mini-track" aria-hidden="true">
              <span class="ch-mini-fill" style="width:${Math.max(4, chPct)}%"></span>
            </span>
          </span>
        </button>
      `)
      .join("");

    if (mobileStrip) {
      mobileStrip.innerHTML = chapterRows
        .map(({ ch, isSel, chPct }) => `
          <button data-ch="${ch.id}" class="mob-ch-pill ${isSel ? "active" : ""}" type="button">
            <span class="mcp-code ${ch.form === 4 ? "t4" : "t5"}">T${ch.form} ${ch.code}</span>
            <span class="mcp-title">${biInline(ch.title)}</span>
            <span class="mcp-bar"><span style="width:${Math.max(6, chPct)}%"></span></span>
          </button>
        `)
        .join("");
    }

    const bindChClick = (btn) => {
      btn.addEventListener("click", () => {
        const ch = getChapterById(btn.dataset.ch);
        if (ch && state.selectedForm !== "ALL") state.selectedForm = ch.form;
        state.studentSubView = "chapter";
        state.selectedChapterId = btn.dataset.ch;
        state.activeQuizSlotFilter = "ALL";
        state.quizPage = 1;
        closeMobileSidebar();
        renderSidebar();
        renderWorkspace();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    };

    list.querySelectorAll(".ch-nav-btn").forEach(bindChClick);
    if (mobileStrip) {
      mobileStrip.querySelectorAll(".mob-ch-pill").forEach(bindChClick);
      const actMob = mobileStrip.querySelector(".mob-ch-pill.active");
      if (actMob) actMob.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function renderWorkspace() {
    SIMS.stopAnimations();
    const diagView = document.getElementById("diagReportView");
    const clinicView = document.getElementById("basicClinicView");
    const masterView = document.getElementById("masterAmaliView");
    const wsView = document.getElementById("chapterWorkspaceView");

    if (state.studentSubView === "diagReport" && diagView && window.KIMIA_PRO) {
      diagView.classList.remove("hidden");
      if (clinicView) clinicView.classList.add("hidden");
      masterView.classList.add("hidden");
      wsView.classList.add("hidden");
      window.KIMIA_PRO.renderDiagnosticView(
        diagView,
        state,
        CHAPTERS,
        SPM_BANK,
        (chId) => {
          const ch = getChapterById(chId);
          state.studentSubView = "chapter";
          state.selectedForm = ch.form;
          state.selectedChapterId = ch.id;
          state.activeWsTab = "nota";
          renderSidebar();
          renderWorkspace();
        },
        () => {
          const m = document.getElementById("spmRefModal");
          if (m) { renderSpmRefTab("traps"); m.classList.remove("hidden"); }
        },
        (clinicTab) => {
          if (clinicTab && window.KIMIA_CLINIC && typeof window.KIMIA_CLINIC.setTab === "function") {
            window.KIMIA_CLINIC.setTab(clinicTab);
          }
          state.studentSubView = "basicClinic";
          renderSidebar();
          renderWorkspace();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      );
      return;
    }

    if (diagView) diagView.classList.add("hidden");

    if (state.studentSubView === "basicClinic" && clinicView && window.KIMIA_CLINIC) {
      clinicView.classList.remove("hidden");
      masterView.classList.add("hidden");
      wsView.classList.add("hidden");
      window.KIMIA_CLINIC.render(clinicView, state, persistStore, renderSidebar, (chId) => {
        const ch = getChapterById(chId);
        state.studentSubView = "chapter";
        state.selectedForm = ch.form;
        state.selectedChapterId = ch.id;
        state.activeWsTab = "nota";
        renderSidebar();
        renderWorkspace();
      });
      return;
    }

    if (clinicView) clinicView.classList.add("hidden");

    if (state.studentSubView === "masterAmali") {
      masterView.classList.remove("hidden");
      wsView.classList.add("hidden");
      renderMasterAmaliView(masterView);
      return;
    }

    masterView.classList.add("hidden");
    wsView.classList.remove("hidden");

    const ch = getChapterById(state.selectedChapterId);
    document.getElementById("wsFormBadge").innerHTML = biPair(`Tingkatan ${ch.form}`, `Form ${ch.form}`, true);
    document.getElementById("wsChapterCode").innerHTML = biPair(`Bab ${ch.code}`, `Chapter ${ch.code}`, true);
    document.getElementById("wsThemeBadge").innerHTML = `${biPair("Tema", "Theme", true)}: ${biInline(ch.theme)}`;
    document.getElementById("wsChapterTitle").innerHTML = escapeHtml(ch.title);
    document.getElementById("wsChapterDesc").innerHTML = escapeHtml(ch.desc);

    renderChapterDskpBar(ch);

    const chNotes = state.notes.filter((n) => n.chapterId === ch.id);
    const chAmali = state.amali.filter((a) => a.chapterId === ch.id);
    const chSims = state.simulations.filter((s) => s.chapterId === ch.id);
    const chQuests = state.questions.filter((q) => q.chapterId === ch.id);
    const chMods = state.modules.filter((m) => m.chapterId === ch.id);
    const spmTotalCount = SPM_BANK.kertas1.length + SPM_BANK.kertas2.length + SPM_BANK.kertas3.length + state.spmPapers.length;

    const setTabBadgeCount = (id, count) => {
      const el = document.getElementById(id);
      if (!el) return;
      const n = Number(count) || 0;
      el.textContent = String(n);
      el.classList.toggle("hidden", n <= 0);
      el.setAttribute("aria-hidden", n <= 0 ? "true" : "false");
    };

    setTabBadgeCount("countNota", chNotes.length);
    setTabBadgeCount("countAmali", chAmali.length);
    setTabBadgeCount("countSimulasi", chSims.length);
    setTabBadgeCount("countModul", chQuests.length);
    setTabBadgeCount("countBahan", chMods.length);
    setTabBadgeCount("countSpm", spmTotalCount);

    document.querySelectorAll(".ws-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeWsTab);
    });
    document.querySelectorAll("#mobileBottomNav [data-mbn]").forEach((btn) => {
      btn.classList.toggle("active", state.studentSubView === "chapter" && btn.dataset.mbn === state.activeWsTab);
    });

    const content = document.getElementById("workspaceContent");
    if (state.activeWsTab === "nota") renderNotesTab(content, chNotes);
    else if (state.activeWsTab === "amali") renderAmaliTab(content, chAmali);
    else if (state.activeWsTab === "simulasi") renderSimulationsTab(content, chSims);
    else if (state.activeWsTab === "modul") renderQuizTab(content, chQuests);
    else if (state.activeWsTab === "bahan") renderDownloadModulesTab(content, chMods);
    else if (state.activeWsTab === "spm") renderSpmHubTab(content);
  }

  const renderEmpty = (title, sub) =>
    `<div class="card" style="text-align:center;padding:2rem;"><h3>${escapeHtml(title)}</h3><p class="muted-text" style="margin-top:0.35rem;">${escapeHtml(sub)}</p></div>`;

  /* ========================================================================
     BAR PENJAJARAN DSKP KSSM (SK & SP) BOLEH KEMBANG / RUNTUH PADA SETIAP BAB
     ======================================================================== */
  function renderChapterDskpBar(ch) {
    const host = document.getElementById("chapterDskpBar");
    if (!host || !KSSM) return;
    const dskp = KSSM.DEFAULT_DSKP?.[ch.id];
    const skList = dskp?.skList || [];
    const customSps = Array.isArray(state.dskpCustomSps?.[ch.id]) ? state.dskpCustomSps[ch.id] : [];
    const teacherNote = (state.dskpTeacherNotes?.[ch.id] || "").trim();
    const totalSp = skList.reduce((acc, sk) => acc + sk.sps.length, 0) + customSps.length;

    host.innerHTML = `
      <details class="dskp-card">
        <summary class="dskp-summary">
          <div class="dskp-sum-left">
            <span class="dskp-ico" aria-hidden="true">📘</span>
            <div>
              <strong class="dskp-sum-title">${biPair("Standard Kandungan (SK) & Standard Pembelajaran (SP)", "Content Standards (CS) & Learning Standards (LS)", true)}</strong>
              <span class="dskp-sum-sub">${biPair(`Penjajaran DSKP KSSM Kimia T${ch.form} • Bab ${ch.code}`, `KSSM Chemistry DSKP Alignment F${ch.form} • Ch ${ch.code}`, true)}</span>
            </div>
          </div>
          <div class="dskp-sum-right">
            <span class="sp-chip">${skList.length} SK &bull; ${totalSp} SP</span>
            ${teacherNote ? `<span class="hero-pill pill-lime">${biPair("✓ Nota SP Guru", "Teacher SP Note", true)}</span>` : ""}
            <span class="dskp-chev" aria-hidden="true">▾</span>
          </div>
        </summary>
        <div class="dskp-body">
          <div class="dskp-sk-grid">
            ${skList
              .map(
                (sk) => `
              <div class="dskp-sk-item">
                <div class="dskp-sk-head">
                  <span class="dskp-sk-code">SK ${escapeRaw(sk.code)}</span>
                  <strong>${escapeHtml(sk.title)}</strong>
                </div>
                <ul class="dskp-sp-list">
                  ${sk.sps
                    .map(
                      (sp) => `
                    <li>
                      <span class="dskp-sp-code">SP ${escapeRaw(sp.code)}</span>
                      <span>${escapeHtml(sp.text)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>`
              )
              .join("")}
          </div>
          ${
            customSps.length
              ? `<div class="dskp-custom-box">
                  <strong class="label">📌 ${biPair("Standard Pembelajaran Tambahan / Fokus Panitia", "Additional Learning Standards / Panel Focus", true)}</strong>
                  <ul class="dskp-sp-list" style="margin-top:0.35rem;">
                    ${customSps
                      .map(
                        (sp) => `
                      <li>
                        <span class="dskp-sp-code">SP ${escapeRaw(sp.code)}</span>
                        <span>${escapeHtml(sp.text)}</span>
                      </li>`
                      )
                      .join("")}
                  </ul>
                </div>`
              : ""
          }
          ${
            teacherNote
              ? `<div class="dskp-teacher-note">
                  <strong class="label">📝 ${biPair("Nota / Catatan SP Guru", "Teacher SP Notes & Remarks", true)}</strong>
                  <p>${escapeHtml(teacherNote)}</p>
                </div>`
              : ""
          }
          ${
            state.teacherUnlocked
              ? `<div class="btn-row" style="justify-content:flex-end;margin-top:0.25rem;">
                  <button type="button" id="jumpEditDskpBtn" class="btn btn-light btn-sm">✏️ ${biPair("Sunting Nota SP Bab Ini (Mod Guru)", "Edit Chapter SP Notes (Teacher Mode)", true)}</button>
                </div>`
              : ""
          }
        </div>
      </details>
    `;

    const editBtn = host.querySelector("#jumpEditDskpBtn");
    if (editBtn) {
      editBtn.addEventListener("click", () => {
        state.cmsDskpChapterId = ch.id;
        state.activeCmsTab = "dskp";
        state.mode = "teacher";
        updateViewMode();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ========================================================================
     TAB 1: NOTA VISUAL, RAJAH SAINTIFIK & PETA MINDA KIMIA KSSM
     ======================================================================== */
  function openImageLightbox(src, title) {
    const existing = document.getElementById("visualLightbox");
    if (existing) existing.remove();
    const overlay = document.createElement("div");
    overlay.id = "visualLightbox";
    overlay.className = "lightbox-backdrop";
    overlay.innerHTML = `
      <div class="lightbox-inner stack-sm">
        <div class="card-header" style="margin-bottom:0;padding:0.2rem 0.4rem;">
          <strong>${escapeHtml(title || "Infografik Visual§§Visual Infographic")}</strong>
          <button type="button" class="icon-btn sm" id="closeLightboxBtn" aria-label="Tutup / Close">✕</button>
        </div>
        <img src="${escapeRaw(src)}" alt="${biAttr(title || "Infografik / Infographic")}" />
      </div>
    `;
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.id === "closeLightboxBtn") overlay.remove();
    });
    document.body.appendChild(overlay);
  }

  function renderVisualBlock(noteId) {
    const vis = DIAGRAMS.NOTE_VISUAL_MAP?.[noteId];
    if (!vis) return "";
    if (vis.type === "svg" && DIAGRAMS.SVGS?.[vis.key]) {
      return `
        <div class="visual-card">
          <div class="visual-head">
            <div class="visual-title-group">
              <span class="visual-badge">${biInline(vis.badge || "RAJAH§§DIAGRAM")}</span>
              <span class="visual-title">${escapeHtml(vis.title)}</span>
            </div>
          </div>
          ${DIAGRAMS.SVGS[vis.key]}
          ${vis.caption ? `<p class="visual-caption">${escapeHtml(vis.caption)}</p>` : ""}
        </div>
      `;
    }
    if (vis.type === "image" && vis.src) {
      return `
        <div class="visual-card">
          <div class="visual-head">
            <div class="visual-title-group">
              <span class="visual-badge">${biInline(vis.badge || "INFOGRAFIK§§INFOGRAPHIC")}</span>
              <span class="visual-title">${escapeHtml(vis.title)}</span>
            </div>
            <button type="button" class="btn btn-light btn-sm no-print lightbox-trigger-btn" data-lb-src="${escapeRaw(vis.src)}" data-lb-title="${escapeRaw(vis.title)}">🔍 Besarkan ${biEn("Zoom")}</button>
          </div>
          <div class="infographic-wrap lightbox-trigger-btn" data-lb-src="${escapeRaw(vis.src)}" data-lb-title="${escapeRaw(vis.title)}">
            <img src="${escapeRaw(vis.src)}" alt="${biAttr(vis.title)}" class="infographic-img" loading="lazy" />
          </div>
          ${vis.caption ? `<p class="visual-caption">${escapeHtml(vis.caption)}</p>` : ""}
        </div>
      `;
    }
    return "";
  }

  function renderMindMap(mm) {
    if (!mm) return "";
    if (mm.type === "tree" && Array.isArray(mm.branches)) {
      return `
        <div class="mindmap-box">
          <div class="mm-header">
            <span class="mm-badge">🧠 PETA MINDA ${biEn("MIND MAP")}</span>
            <span class="mm-title">${escapeHtml(mm.title || "Peta Konsep§§Concept Map")}</span>
          </div>
          ${mm.root ? `<div class="mm-root-wrap"><div class="mm-root">${escapeHtml(mm.root)}</div></div>` : ""}
          <div class="mm-branches">
            ${mm.branches
              .map(
                (b) => `
              <div class="mm-branch mm-${escapeRaw(b.color || "lime")}">
                <span class="mm-branch-label">${escapeHtml(b.label)}</span>
                <ul>
                  ${(b.items || []).map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
                </ul>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }
    if (mm.type === "flow" && Array.isArray(mm.steps)) {
      return `
        <div class="mindmap-box">
          <div class="mm-header">
            <span class="mm-badge">🔀 CARTA ALIR ${biEn("FLOWCHART")}</span>
            <span class="mm-title">${escapeHtml(mm.title || "Aliran Proses§§Process Flow")}</span>
          </div>
          <div class="mm-flow">
            ${mm.steps
              .map(
                (st, idx) => `
              ${idx > 0 ? `<div class="mm-arrow" aria-hidden="true">&rarr;</div>` : ""}
              <div class="mm-step">
                <span class="mm-step-num">LANGKAH ${idx + 1} ${biEn(`STEP ${idx + 1}`)}</span>
                <strong>${escapeHtml(st.title)}</strong>
                <span>${escapeHtml(st.desc)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }
    if (mm.type === "triangle" && Array.isArray(mm.triangles)) {
      const splitTwoLines = (text) => {
        const s = String(text || "").trim();
        if (s.includes("§§")) {
          const idx = s.indexOf("§§");
          return [s.slice(0, idx).trim(), s.slice(idx + 2).trim(), true];
        }
        const parenIdx = s.indexOf(" (");
        if (parenIdx > 0) return [s.slice(0, parenIdx), s.slice(parenIdx + 1), false];
        const words = s.split(/\s+/);
        if (words.length <= 1) return [s, "", false];
        const mid = Math.ceil(words.length / 2);
        return [words.slice(0, mid).join(" "), words.slice(mid).join(" "), false];
      };
      return `
        <div class="mindmap-box">
          <div class="mm-header">
            <span class="mm-badge">🔺 SEGI TIGA FORMULA ${biEn("FORMULA TRIANGLE")}</span>
            <span class="mm-title">${escapeHtml(mm.title || "Hubungan Formula§§Formula Relationships")}</span>
          </div>
          <div class="mm-tri-grid">
            ${mm.triangles
              .map((t) => {
                const [top1, top2, topBi] = splitTwoLines(t.top);
                const [left1, left2, leftBi] = splitTwoLines(t.left);
                const [right1, right2, rightBi] = splitTwoLines(t.right);
                return `
              <div class="mm-tri-card">
                <span class="mm-tri-name">${escapeHtml(t.name)}</span>
                <svg viewBox="0 0 260 212" class="mm-tri-svg" role="img" aria-label="${biAttr(t.name)}: ${biAttr(t.top)} = ${biAttr(t.left)} × ${biAttr(t.right)}">
                  <!-- Bahagian atas (pembilang) -->
                  <polygon points="130,14 65.3,114 194.7,114" class="tri-top-fill"/>
                  <!-- Bahagian bawah (penyebut kiri & kanan) -->
                  <polygon points="65.3,114 130,114 130,198 11,198" class="tri-bot-left"/>
                  <polygon points="130,114 194.7,114 249,198 130,198" class="tri-bot-right"/>
                  <!-- Garisan pembahagi dalaman -->
                  <line x1="65.3" y1="114" x2="194.7" y2="114" class="tri-divider"/>
                  <line x1="130" y1="114" x2="130" y2="198" class="tri-divider"/>
                  <!-- Rangka luar segi tiga -->
                  <polygon points="130,14 249,198 11,198" fill="none" class="tri-outline" stroke-linejoin="round"/>
                  <!-- Lencana operator bahagi & darab -->
                  <circle cx="130" cy="114" r="10.5" class="tri-op-div"/>
                  <text x="130" y="118.2" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">÷</text>
                  <circle cx="130" cy="160" r="10.5" class="tri-op-mul"/>
                  <text x="130" y="164.2" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">×</text>
                  <!-- Teks Atas -->
                  ${
                    top2
                      ? `<text x="130" y="84" text-anchor="middle" class="tri-txt-top">${escapeRaw(top1)}</text>
                         <text x="130" y="98" text-anchor="middle" class="tri-txt-top-sub"${topBi ? ' font-style="italic"' : ""}>${escapeRaw(top2)}</text>`
                      : `<text x="130" y="90" text-anchor="middle" class="tri-txt-top">${escapeRaw(top1)}</text>`
                  }
                  <!-- Teks Bawah Kiri -->
                  ${
                    left2
                      ? `<text x="76" y="155" text-anchor="middle" class="tri-txt-bot">${escapeRaw(left1)}</text>
                         <text x="74" y="170" text-anchor="middle" class="tri-txt-bot-sub"${leftBi ? ' font-style="italic"' : ""}>${escapeRaw(left2)}</text>`
                      : `<text x="76" y="162" text-anchor="middle" class="tri-txt-bot">${escapeRaw(left1)}</text>`
                  }
                  <!-- Teks Bawah Kanan -->
                  ${
                    right2
                      ? `<text x="184" y="155" text-anchor="middle" class="tri-txt-bot">${escapeRaw(right1)}</text>
                         <text x="186" y="170" text-anchor="middle" class="tri-txt-bot-sub"${rightBi ? ' font-style="italic"' : ""}>${escapeRaw(right2)}</text>`
                      : `<text x="184" y="162" text-anchor="middle" class="tri-txt-bot">${escapeRaw(right1)}</text>`
                  }
                </svg>
              </div>
            `;
              })
              .join("")}
          </div>
          <p class="mm-tri-guide">💡 <strong>Cara guna:</strong> Tutup kuantiti yang hendak dicari — garisan melintang bermaksud <strong>bahagi (÷)</strong> dan garisan menegak bermaksud <strong>darab (×)</strong>.<span class="bi-en">How to use: Cover the quantity you want to find — horizontal line means divide (÷) and vertical line means multiply (×).</span></p>
        </div>
      `;
    }
    return "";
  }

  function renderNoteTable(tbl) {
    if (!tbl || !Array.isArray(tbl.headers) || !Array.isArray(tbl.rows)) return "";
    return `
      <div class="note-table-block">
        ${tbl.title ? `<div class="note-table-title">📊 ${escapeHtml(tbl.title)}</div>` : ""}
        <div class="note-table-wrap">
          <table class="note-table">
            <thead>
              <tr>${tbl.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function formatSingleHighlight(part) {
    const safe = escapeRaw(part);
    const colonIdx = safe.indexOf(":");
    if (colonIdx > 0 && colonIdx <= 68 && !safe.slice(0, colonIdx).includes("→") && !safe.slice(0, colonIdx).includes("=")) {
      const head = safe.slice(0, colonIdx + 1);
      const rest = safe.slice(colonIdx + 1);
      return `<strong class="lead-key">${head}</strong>${rest}`;
    }
    return safe;
  }

  function formatInlineHighlight(line) {
    const s = String(line ?? "");
    if (s.includes("§§")) {
      const idx = s.indexOf("§§");
      const bm = s.slice(0, idx).trim();
      const en = s.slice(idx + 2).trim().replace(/^[•\-]\s*/, "");
      return `${formatSingleHighlight(bm)}${en ? `<span class="bi-en">${formatSingleHighlight(en)}</span>` : ""}`;
    }
    return formatSingleHighlight(s);
  }

  function renderEquationBox(rawEq, customTitle) {
    if (!rawEq) return "";
    const text = String(rawEq);
    const parts = [];
    text
      .split(/\n+/)
      .forEach((rawLine) => {
        const trimmed = rawLine.trim();
        if (!trimmed) return;
        if (trimmed.includes("§§")) {
          parts.push(trimmed);
          return;
        }
        const segments = trimmed.split(/\s*\|\s*/).map((s) => s.trim()).filter(Boolean);
        segments.forEach((seg) => parts.push(seg));
      });
    if (!parts.length) return "";
    const isFormulaOrEq =
      /[⇌]|(^[A-Za-z0-9()₀-₉⁺⁻\s]+→)|(\b[A-Z][a-z]?[₀-₉]*\s*\+)|(\b(pH|pOH|JAR|JMR|JFR|Q|ΔH|E°sel|M₁V₁|n|Kadar)\s*=)/m.test(text);
    const boxTitle = customTitle
      ? escapeHtml(customTitle)
      : isFormulaOrEq
        ? `⚗️ Persamaan Kimia &amp; Rumus Penting ${biEn("Chemical Equations & Key Formulae")}`
        : `📋 Ringkasan &amp; Panduan Penting ${biEn("Key Summary & Guide")}`;
    const formatEqPart = (seg) => {
      const safe = escapeRaw(seg);
      const colonIdx = safe.indexOf(":");
      if (colonIdx > 0 && colonIdx <= 62 && !safe.slice(0, colonIdx).includes("→")) {
        return `<span class="eq-label">${safe.slice(0, colonIdx + 1)}</span> <span class="eq-formula">${safe.slice(colonIdx + 1).trim()}</span>`;
      }
      return `<span class="eq-formula">${safe}</span>`;
    };
    const rowsHtml = parts
      .map((line) => {
        if (line.includes("§§")) {
          const idx = line.indexOf("§§");
          const bm = line.slice(0, idx).trim();
          const en = line.slice(idx + 2).trim();
          return `<div class="eq-line">${formatEqPart(bm)}${en ? `<span class="bi-en">${formatEqPart(en)}</span>` : ""}</div>`;
        }
        return `<div class="eq-line">${formatEqPart(line)}</div>`;
      })
      .join("");
    return `
      <div class="eq-box eq-card">
        <div class="eq-box-head">${boxTitle}</div>
        <div class="eq-lines">${rowsHtml}</div>
      </div>
    `;
  }

  function renderFormattedNoteBody(rawContent) {
    if (!rawContent) return "";
    const rawStr = String(rawContent);
    if (rawStr.includes("\n§§\n")) {
      const idx = rawStr.indexOf("\n§§\n");
      const bmBlock = rawStr.slice(0, idx).trim();
      const enBlock = rawStr.slice(idx + 4).trim();
      return `${renderFormattedNoteBody(bmBlock)}<div class="bi-en-block">${renderFormattedNoteBody(enBlock)}</div>`;
    }
    const lines = rawStr.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const hasBullets = lines.some((l) => l.startsWith("•") || l.startsWith("- "));
    if (!hasBullets) {
      return `<div class="note-body">${lines.map((l) => `<p class="note-para">${formatInlineHighlight(l)}</p>`).join("")}</div>`;
    }
    let html = '<div class="note-body"><ul class="note-bullet-list">';
    lines.forEach((line) => {
      const clean = line.replace(/^[•\-]\s*/, "");
      html += `<li>${formatInlineHighlight(clean)}</li>`;
    });
    html += "</ul></div>";
    return html;
  }

  function renderFormattedWorkedBox(rawExample) {
    if (!rawExample) return "";
    const rawStr = String(rawExample);
    let bodyHtml = "";
    if (rawStr.includes("\n§§\n")) {
      const idx = rawStr.indexOf("\n§§\n");
      const renderLines = (blk) => blk.split(/\n+/).map((l) => l.trim()).filter(Boolean).map((line) => {
        const isBullet = line.startsWith("•") || line.startsWith("- ");
        const clean = isBullet ? line.replace(/^[•\-]\s*/, "") : line;
        return `<div class="worked-line ${isBullet ? "is-bullet" : ""}">${formatSingleHighlight(clean)}</div>`;
      }).join("");
      bodyHtml = `<div>${renderLines(rawStr.slice(0, idx).trim())}</div><div class="bi-en-block">${renderLines(rawStr.slice(idx + 4).trim())}</div>`;
    } else {
      const lines = rawStr.split(/\n+/).map((l) => l.trim()).filter(Boolean);
      bodyHtml = lines
        .map((line) => {
          const isBullet = line.startsWith("•") || line.startsWith("- ");
          const clean = isBullet ? line.replace(/^[•\-]\s*/, "") : line;
          return `<div class="worked-line ${isBullet ? "is-bullet" : ""}">${formatInlineHighlight(clean)}</div>`;
        })
        .join("");
    }
    return `
      <details class="note-subacc worked-acc">
        <summary>
          <span>📝 Contoh Pengiraan &amp; Jawapan Berstruktur SPM ${biEn("Worked Examples & SPM Structured Answers")}</span>
          <span class="subacc-hint">Klik untuk lihat langkah ${biEn("Click to view steps")}</span>
        </summary>
        <div class="worked-box worked-inner">${bodyHtml}</div>
      </details>
    `;
  }

  function renderNotesTab(container, notes) {
    if (!notes.length) {
      container.innerHTML = renderEmpty("Tiada nota bagi bab ini§§No notes for this chapter", "Guru boleh menambah nota baharu melalui Mod Guru.§§Teachers can add new notes via Teacher Mode.");
      return;
    }
    const readCount = notes.filter((n) => state.notesRead[n.id]).length;
    const indexHtml = `
      <div class="card note-toc-card stack-sm no-print">
        <div class="card-header" style="margin-bottom:0">
          <div>
            <span class="micro-label">SENARAI SUBTOPIK BAB INI (${notes.length} TOPIK) ${biEn(`SUBTOPICS IN THIS CHAPTER (${notes.length} TOPICS)`)}</span>
            <p class="muted-text" style="font-size:0.8rem;margin-top:0.15rem;">Klik mana-mana subtopik di bawah untuk membaca secara tersusun satu demi satu.<span class="bi-en">Click any subtopic below to study systematically one by one.</span></p>
          </div>
          <div class="btn-row">
            <span class="hero-pill pill-lime">✓ Dibaca ${biEn("Read")}: ${readCount} / ${notes.length}</span>
            <button id="toggleAllNotesBtn" class="btn btn-light btn-sm" type="button" data-expanded="false">📂 Buka Semua ${biEn("Expand All")}</button>
            <button id="printNotesBtn" class="btn btn-light btn-sm" type="button">🖨 Cetak / PDF ${biEn("Print")}</button>
          </div>
        </div>
        <div class="note-toc-grid">
          ${notes
            .map((n, i) => {
              const isRead = !!state.notesRead[n.id];
              return `
                <button type="button" data-jump-note="${n.id}" class="note-toc-item ${isRead ? "done" : ""}">
                  <span class="toc-num">${isRead ? "✓" : i + 1}</span>
                  <span class="toc-text">
                    ${n.spCode ? `<small>${biInline(n.spCode)}</small>` : ""}
                    <strong>${escapeHtml(n.subtopic)}</strong>
                  </span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
    container.innerHTML =
      indexHtml +
      notes
        .map((n, idx) => {
          const isRead = !!state.notesRead[n.id];
          const isOpenByDefault = idx === 0;
          const objectivesHtml =
            Array.isArray(n.objectives) && n.objectives.length
              ? `
                <details class="note-subacc obj-acc">
                  <summary>
                    <span>🎯 Objektif Pembelajaran (${n.objectives.length}) ${biEn("Learning Objectives")}</span>
                    <span class="subacc-hint">Klik untuk lihat ${biEn("Click to view")}</span>
                  </summary>
                  <div class="obj-box obj-inner">
                    <ul class="obj-list">
                      ${n.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
                    </ul>
                  </div>
                </details>
              `
              : "";
          const eqHtml = renderEquationBox(n.equation, n.equationTitle);
          const visualHtml = renderVisualBlock(n.id);
          const mindMapHtml = renderMindMap(n.mindMap);
          const bodyHtml = renderFormattedNoteBody(n.content);
          const tablesList = Array.isArray(n.tables) && n.tables.length ? n.tables : n.table ? [n.table] : [];
          const tablesHtml = tablesList.map(renderNoteTable).join("");
          const workedHtml = renderFormattedWorkedBox(n.workedExample);
          const nextNote = notes[idx + 1];
          const nextShortBm = nextNote ? (BI ? BI.bmOnly(nextNote.subtopic) : nextNote.subtopic).slice(0, 34) : "";

          return `
            <details id="note-card-${n.id}" class="card note-card ${isRead ? "note-card-done" : ""}" ${isOpenByDefault ? "open" : ""}>
              <summary class="note-card-summary">
                <div class="note-summary-left">
                  <span class="note-index-badge">${idx + 1}</span>
                  <div>
                    ${n.spCode ? `<span class="sp-chip soft" style="font-size:0.68rem;padding:0.14rem 0.52rem;">${biInline(n.spCode)}</span>` : ""}
                    <h3 class="note-summary-title">${escapeHtml(n.subtopic)}</h3>
                  </div>
                </div>
                <div class="note-summary-right no-print">
                  <label class="check-pill ${isRead ? "checked" : ""}" onclick="event.stopPropagation()">
                    <input type="checkbox" data-note-read="${n.id}" class="note-read-chk" ${isRead ? "checked" : ""} />
                    <span>${isRead ? `✓ Sudah Baca ${biEn("Read")}` : `Tanda Baca ${biEn("Mark Read")}`}</span>
                  </label>
                  <span class="note-chevron" aria-hidden="true">▾</span>
                </div>
              </summary>
              <div class="note-card-body">
                ${objectivesHtml}
                ${n.definition ? `<div class="def-box"><span class="box-kicker">📌 Konsep Utama ${biEn("Key Concept")}</span><p>${escapeHtml(n.definition)}</p></div>` : ""}
                ${eqHtml}
                ${visualHtml}
                ${mindMapHtml}
                ${bodyHtml ? `<div class="note-section-wrap"><span class="section-kicker">📖 Isi Penting &amp; Huraian ${biEn("Key Points & Explanation")}</span>${bodyHtml}</div>` : ""}
                ${tablesHtml}
                ${workedHtml}
                ${n.spmTip ? `<div class="tip-box"><span class="box-kicker tip-kicker">🎯 Fokus Skema &amp; Tip Skor A+ SPM ${biEn("Marking Scheme Focus & SPM A+ Tip")}</span><p>${escapeHtml(n.spmTip)}</p></div>` : ""}
                <div class="note-card-footer no-print">
                  <button type="button" data-mark-next="${n.id}" ${nextNote ? `data-next-id="${nextNote.id}"` : ""} class="btn ${isRead ? "btn-light" : "btn-lime"} btn-sm note-done-next-btn">
                    ${nextNote ? (isRead ? `Seterusnya ${biEn("Next")}: ${escapeRaw(nextShortBm)}${nextShortBm.length >= 34 ? "…" : ""} →` : `✓ Selesai &amp; Buka Topik Seterusnya ${biEn("Done & Next Topic")} →`) : (isRead ? `✓ Topik Terakhir Selesai ${biEn("Final Topic Completed")}` : `✓ Tandakan Selesai Dibaca ${biEn("Mark as Read")}`)}
                  </button>
                </div>
              </div>
            </details>
          `;
        })
        .join("");

    const openAndFocusNote = (noteId) => {
      const target = container.querySelector(`#note-card-${noteId}`);
      if (!target) return;
      target.open = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    container.querySelectorAll("[data-jump-note]").forEach((btn) => {
      btn.addEventListener("click", () => openAndFocusNote(btn.dataset.jumpNote));
    });

    const toggleAllBtn = container.querySelector("#toggleAllNotesBtn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const shouldOpen = toggleAllBtn.dataset.expanded !== "true";
        container.querySelectorAll("details.note-card").forEach((d) => { d.open = shouldOpen; });
        toggleAllBtn.dataset.expanded = shouldOpen ? "true" : "false";
        toggleAllBtn.innerHTML = shouldOpen
          ? `📁 Ringkaskan Semua ${biEn("Collapse All")}`
          : `📂 Buka Semua ${biEn("Expand All")}`;
      });
    }

    const printBtn = container.querySelector("#printNotesBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        container.querySelectorAll("details.note-card, details.note-subacc").forEach((d) => { d.open = true; });
        window.print();
      });
    }

    container.querySelectorAll(".lightbox-trigger-btn").forEach((el) => {
      el.addEventListener("click", () => {
        openImageLightbox(el.dataset.lbSrc, el.dataset.lbTitle);
      });
    });

    container.querySelectorAll(".note-read-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        if (chk.checked) state.notesRead[chk.dataset.noteRead] = true;
        else delete state.notesRead[chk.dataset.noteRead];
        persistStore();
        renderWorkspace();
      });
    });

    container.querySelectorAll(".note-done-next-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const currId = btn.dataset.markNext;
        const nextId = btn.dataset.nextId;
        state.notesRead[currId] = true;
        persistStore();
        renderWorkspace();
        if (nextId) {
          setTimeout(() => {
            const nextCard = document.querySelector(`#note-card-${nextId}`);
            if (nextCard) {
              document.querySelectorAll("details.note-card").forEach((d) => { d.open = d.id === `note-card-${nextId}`; });
              nextCard.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, 30);
        } else {
          showToast("Tahniah! Semua nota dalam bab ini telah disemak.§§Congratulations! All notes in this chapter have been reviewed.");
        }
      });
    });
  }

  /* ========================================================================
     TAB 2: AMALI WAJIB + SENARAI INDUK 44 AMALI
     ======================================================================== */
  function renderAmaliTab(container, amaliList) {
    if (!amaliList.length) {
      container.innerHTML = renderEmpty("Tiada amali wajib dalam bab ini§§No compulsory experiments in this chapter", "Guru boleh menambah amali melalui Mod Guru.§§Teachers can add experiments via Teacher Mode.");
      return;
    }
    const k3Html = `
      <details class="amali-card">
        <summary>
          <div>
            <span class="hero-pill pill-amber">WAJIB TAHU KERTAS 3 ${biEn("PAPER 3 MUST-KNOW")}</span>
            <h3 style="margin-top:0.4rem;">📋 Panduan Skor A+ Ujian Amali Sains (Kertas 3 Kimia SPM)<span class="bi-en">Guide to Scoring A+ in Practical Science Test (SPM Chemistry Paper 3)</span></h3>
          </div>
          <span class="sp-chip soft">Buka Panduan ${biEn("Open Guide")}</span>
        </summary>
        <div class="amali-body">
          <div class="grid-2">
            <div class="info-tile"><strong class="label">1. Definisi Secara Operasi (DSO) ${biEn("Operational Definition")}</strong>Nyatakan <strong>apa yang diperhatikan/diukur</strong> (PB) apabila <strong>apa yang dilakukan</strong> (PM).<span class="bi-en">State what is observed/measured (RV) when what is done (MV).</span></div>
            <div class="info-tile"><strong class="label">2. Tempat Perpuluhan Jadual ${biEn("Table Decimal Places")}</strong>Bacaan buret: <strong>2 tempat perpuluhan</strong> (24.50 cm³); Termometer / jam randik: <strong>1 tempat perpuluhan</strong> (31.5 °C).<span class="bi-en">Burette reading: 2 decimal places (24.50 cm³); Thermometer / stopwatch: 1 decimal place (31.5 °C).</span></div>
            <div class="info-tile"><strong class="label">3. Graf &amp; Kecerunan Tangen ${biEn("Graph & Tangent Gradient")}</strong>Paksi berlabel dengan unit, skala seragam (&ge; 50% kertas graf), segi tiga tangen besar dan tunjukkan Δy / Δx.<span class="bi-en">Labelled axes with units, uniform scale (≥ 50% of graph paper), large tangent triangle, and show Δy / Δx.</span></div>
            <div class="info-tile"><strong class="label">4. Langkah Berjaga-jaga ${biEn("Precautionary Steps")}</strong>Bilas buret dengan asid dan pipet dengan alkali; kacau campuran termokimia dengan termometer dan catat suhu maksimum serta-merta.<span class="bi-en">Rinse burette with acid and pipette with alkali; stir thermochemistry mixture with thermometer and record maximum temperature immediately.</span></div>
          </div>
        </div>
      </details>
    `;

    container.innerHTML =
      k3Html +
      amaliList
        .map((a) => {
          const done = !!state.amaliCompleted[a.id];
          const simKey = SIMS.AMALI_SIM_MAP[a.spCode] || "";
          return `
            <details class="amali-card ${done ? "done" : ""}">
              <summary>
                <div style="display:flex;gap:0.75rem;align-items:flex-start;">
                  <span class="sp-chip">SP ${escapeRaw(a.spCode)}</span>
                  <div>
                    <span class="micro-label">AMALI WAJIB BIL. ${a.bil} ${biEn(`COMPULSORY LAB NO. ${a.bil}`)} &bull; ${biInline(a.theme)}</span>
                    <h3 style="font-size:1rem;margin-top:0.2rem;">${escapeHtml(a.title)}</h3>
                  </div>
                </div>
                <div class="btn-row" onclick="event.stopPropagation()">
                  ${state.teacherUnlocked ? `<button type="button" class="btn btn-scheme btn-sm amali-scheme-btn" data-scheme-amali="${a.id}" title="Buka Skema Amali (Mod Guru) / Open Lab Scheme">📋 Lihat Skema ${biEn("Scheme")}</button>` : ""}
                  <label class="check-pill ${done ? "checked" : ""}">
                    <input type="checkbox" data-amali-check="${a.id}" class="amali-done-chk" ${done ? "checked" : ""} />
                    <span>${done ? `✓ Selesai ${biEn("Done")}` : `Tanda ${biEn("Mark")}`}</span>
                  </label>
                </div>
              </summary>
              <div class="amali-body">
                <div class="grid-2">
                  <div class="info-tile"><strong class="label">Tujuan ${biEn("Aim")}</strong>${escapeHtml(a.tujuan)}</div>
                  <div class="info-tile"><strong class="label">Pernyataan Masalah ${biEn("Problem Statement")}</strong>${escapeHtml(a.masalah)}</div>
                </div>
                <div class="tip-box"><strong>Hipotesis ${biEn("Hypothesis")}:</strong> ${escapeHtml(a.hipotesis)}</div>
                <div class="grid-3">
                  <div class="info-tile tile-pm"><strong class="label">Dimanipulasikan (PM) ${biEn("Manipulated (MV)")}</strong>${escapeHtml(a.pm)}</div>
                  <div class="info-tile tile-pb"><strong class="label">Bergerak Balas (PB) ${biEn("Responding (RV)")}</strong>${escapeHtml(a.pb)}</div>
                  <div class="info-tile tile-pd"><strong class="label">Dimalarkan (PD) ${biEn("Constant (CV)")}</strong>${escapeHtml(a.pd)}</div>
                </div>
                <div class="info-tile"><strong class="label">Bahan &amp; Radas ${biEn("Materials & Apparatus")}</strong>${escapeHtml(a.bahanRadas)}</div>
                ${KSSM ? KSSM.renderAmaliSafetyBox(a) : ""}
                <div class="info-tile">
                  <strong class="label">Prosedur Eksperimen (Langkah Demi Langkah) ${biEn("Experimental Procedure (Step by Step)")}</strong>
                  <div class="amali-step-list">
                    ${(a.prosedur || "").split("\n").map((s) => s.trim()).filter(Boolean).map((step, i) => `
                      <div class="amali-step-row">
                        <span class="amali-step-num">${i + 1}</span>
                        <span>${escapeHtml(step.replace(/^\d+\.\s*/, ""))}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>
                <div class="def-box"><strong>Kesimpulan / Pemerhatian ${biEn("Conclusion / Observation")}:</strong> ${escapeHtml(a.kesimpulan)}</div>
                <div>
                  <button type="button" data-amali-sim-btn="${a.id}" data-sim-key="${simKey}" class="btn btn-brand amali-launch-sim-btn">🔬 Jalankan Simulasi Makmal Interaktif &amp; Visual Prosedur ${biEn("Launch Interactive 3D Lab & Procedure")}</button>
                  <div id="amali-sim-box-${a.id}" class="hidden stack-sm" style="margin-top:0.85rem;"></div>
                </div>
              </div>
            </details>
          `;
        })
        .join("");

    container.querySelectorAll(".amali-done-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        const amaliId = chk.dataset.amaliCheck;
        state.amaliCompleted[amaliId] = chk.checked;
        persistStore();
        renderSidebar();
        renderWorkspace();
        if (chk.checked) {
          const aObj = state.amali.find((x) => x.id === amaliId);
          const doneCnt = state.amali.filter((x) => state.amaliCompleted[x.id]).length;
          const amaliPct = state.amali.length ? Math.round((doneCnt / state.amali.length) * 100) : 0;
          autoSyncPbdActivity({
            idAktiviti: `AMALI_${amaliId}`,
            jenisAktiviti: "Amali Wajib",
            tajukBab: aObj ? `SP ${aObj.spCode} — ${biPlain(aObj.title, "bm")}` : amaliId,
            skorPeratus: amaliPct
          });
        }
      });
    });

    container.querySelectorAll(".amali-scheme-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const obj = state.amali.find((x) => x.id === btn.dataset.schemeAmali);
        openAmaliScheme(obj);
      });
    });

    container.querySelectorAll(".amali-launch-sim-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const amaliId = btn.dataset.amaliSimBtn;
        const simKey = btn.dataset.simKey;
        const box = container.querySelector(`#amali-sim-box-${amaliId}`);
        if (!box) return;
        if (!box.classList.contains("hidden")) {
          if (SIMS.disposeContainer) SIMS.disposeContainer(box);
          box.innerHTML = "";
          box.classList.add("hidden");
          btn.innerHTML = `🔬 Jalankan Simulasi Makmal Interaktif &amp; Visual Prosedur ${biEn("Launch Interactive 3D Lab & Procedure")}`;
          return;
        }
        box.classList.remove("hidden");
        btn.innerHTML = `✕ Tutup Simulasi Makmal ${biEn("Close Lab Simulation")}`;
        const amaliObj = state.amali.find((x) => x.id === amaliId);
        const safetyPreHtml = amaliObj && KSSM ? KSSM.renderAmaliSafetyBox(amaliObj) : "";
        if (simKey && SIMS.SIM_HANDLERS[simKey]) {
          box.innerHTML = `${safetyPreHtml}<div id="amali-app-${amaliId}"></div><div id="amali-step-${amaliId}"></div>`;
          SIMS.SIM_HANDLERS[simKey](box.querySelector(`#amali-app-${amaliId}`), amaliObj);
          if (amaliObj) SIMS.mountProceduralAmaliSim(box.querySelector(`#amali-step-${amaliId}`), amaliObj);
        } else if (amaliObj) {
          box.innerHTML = `${safetyPreHtml}<div id="amali-proc-${amaliId}"></div>`;
          SIMS.mountProceduralAmaliSim(box.querySelector(`#amali-proc-${amaliId}`), amaliObj);
        }
      });
    });
  }

  function renderMasterAmaliView(container) {
    const mf = state.masterFilters;
    const totalCount = state.amali.length;
    const doneCount = state.amali.filter((a) => state.amaliCompleted[a.id]).length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    const t4Count = state.amali.filter((a) => String(a.form) === "4").length;
    const t5Count = state.amali.filter((a) => String(a.form) === "5").length;
    const themes = [...new Set(state.amali.map((a) => a.theme))];
    const viewMode = state.masterViewMode === "list" ? "list" : "grid";

    const filtered = state.amali.filter((a) => {
      if (mf.form !== "ALL" && String(a.form) !== String(mf.form)) return false;
      if (mf.theme !== "ALL" && a.theme !== mf.theme) return false;
      if (mf.status === "DONE" && !state.amaliCompleted[a.id]) return false;
      if (mf.status === "PENDING" && state.amaliCompleted[a.id]) return false;
      if (mf.query.trim() && !(a.spCode + " " + a.title + " " + a.theme).toLowerCase().includes(mf.query.toLowerCase())) return false;
      return true;
    });

    // Parameter gelang kemajuan bulat SVG (r = 34, C ≈ 213.63)
    const ringR = 34;
    const ringC = 2 * Math.PI * ringR;
    const ringOffset = ringC * (1 - pct / 100);

    container.innerHTML = `
      <section class="chapter-hero master-hero-compact">
        <svg class="hero-molecule-art" viewBox="0 0 260 150" fill="none" aria-hidden="true">
          <polygon points="168,18 204,39 204,81 168,102 132,81 132,39" stroke="rgba(0,240,255,0.28)" stroke-width="2" />
          <circle cx="168" cy="60" r="20" stroke="rgba(16,185,129,0.34)" stroke-width="1.6" stroke-dasharray="4 4" />
          <circle cx="168" cy="18" r="4" fill="#00F0FF" fill-opacity="0.7" />
          <circle cx="204" cy="81" r="4" fill="#10B981" fill-opacity="0.7" />
        </svg>
        <div class="chapter-hero-main">
          <div class="badge-row" style="margin-bottom:0.42rem;">
            <span class="hero-pill pill-lime">SENARAI INDUK DSKP KSSM ${biEn("KSSM MASTER LIST")}</span>
            <span class="hero-pill pill-ink">100% SIMULASI 3D ${biEn("3D SIMULATIONS")}</span>
          </div>
          <h1 class="chapter-title master-hero-title">${totalCount} Amali Wajib &amp; Aktiviti Makmal Kimia (T4 &amp; T5)<span class="bi-en">${totalCount} Compulsory Chemistry Experiments &amp; Lab Activities (F4 &amp; F5)</span></h1>
          <p class="chapter-desc master-hero-desc">Klik mana-mana kad eksperimen untuk membuka prosedur &amp; makmal 3D, atau tandakan selesai terus pada kad.<span class="bi-en">Click any experiment card to open the procedure &amp; 3D lab, or mark it completed directly on the card.</span></p>
        </div>

        <div class="hud-radial-card" aria-label="Kemajuan Amali Wajib ${doneCount} daripada ${totalCount}">
          <div class="hud-radial-wrap">
            <svg class="hud-radial-svg" viewBox="0 0 84 84">
              <defs>
                <linearGradient id="hudAmaliGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#00F0FF" />
                  <stop offset="100%" stop-color="#10B981" />
                </linearGradient>
              </defs>
              <circle class="hud-radial-track" cx="42" cy="42" r="${ringR}" />
              <circle class="hud-radial-fill" cx="42" cy="42" r="${ringR}"
                stroke-dasharray="${ringC.toFixed(2)}"
                stroke-dashoffset="${ringOffset.toFixed(2)}" />
            </svg>
            <div class="hud-radial-center">
              <strong id="hudAmaliPct">${pct}%</strong>
            </div>
          </div>
          <div class="hud-radial-meta">
            <span class="hud-radial-kicker">SELESAI ${biEn("DONE")}</span>
            <strong id="hudAmaliFraction" class="hud-radial-frac">${doneCount} / ${totalCount}</strong>
            <small>Amali DSKP ${biEn("Labs")}</small>
          </div>
        </div>
      </section>

      <div class="card master-filter-bar">
        <div class="master-filter-row-top">
          <!-- Cip Status Sekali Klik (Quick Chips) -->
          <div class="status-chip-group" role="group" aria-label="Penapis Status Pantas / Quick Status Filter">
            <button type="button" class="quick-status-chip ${mf.status === "ALL" ? "active" : ""}" data-status-chip="ALL">Semua ${biEn("All")} (${totalCount})</button>
            <button type="button" class="quick-status-chip chip-done ${mf.status === "DONE" ? "active" : ""}" data-status-chip="DONE">✓ Selesai ${biEn("Done")} (${doneCount})</button>
            <button type="button" class="quick-status-chip chip-pend ${mf.status === "PENDING" ? "active" : ""}" data-status-chip="PENDING">⏳ Belum Selesai ${biEn("Pending")} (${totalCount - doneCount})</button>
          </div>

          <div class="master-inline-selects">
            <select id="mfForm" class="select-field" aria-label="Tapis Tingkatan / Filter Form">
              <option value="ALL">Semua Tingkatan / All Forms (${totalCount})</option>
              <option value="4" ${mf.form === "4" ? "selected" : ""}>Tingkatan 4 / Form 4 (${t4Count})</option>
              <option value="5" ${mf.form === "5" ? "selected" : ""}>Tingkatan 5 / Form 5 (${t5Count})</option>
            </select>
            <select id="mfTheme" class="select-field" aria-label="Tapis Tema / Filter Theme">
              <option value="ALL">Semua Tema / All Themes</option>
              ${themes.map((t) => `<option value="${escapeRaw(t)}" ${mf.theme === t ? "selected" : ""}>${biAttr(t)}</option>`).join("")}
            </select>
            <button type="button" id="mfResetFiltersBtn" class="btn btn-light btn-sm" title="Set semula semua tapisan / Reset all filters">↺ Reset ${biEn("Reset")}</button>
          </div>

          <!-- Elemen selaras tersembunyi untuk keserasian ID sedia ada (#mfStatus & #mfQuery disegerakkan dengan carian atas) -->
          <select id="mfStatus" class="hud-hidden-sync" aria-hidden="true" tabindex="-1">
            <option value="ALL" ${mf.status === "ALL" ? "selected" : ""}>Semua</option>
            <option value="DONE" ${mf.status === "DONE" ? "selected" : ""}>Selesai</option>
            <option value="PENDING" ${mf.status === "PENDING" ? "selected" : ""}>Belum Selesai</option>
          </select>
          <input id="mfQuery" type="text" value="${escapeRaw(mf.query)}" class="hud-hidden-sync" aria-hidden="true" tabindex="-1" />
        </div>

        <div class="master-view-toolbar">
          <span class="master-count-chip">Menunjukkan <strong>${filtered.length}</strong> daripada <strong>${totalCount}</strong> aktiviti ${biEn(`Showing ${filtered.length} of ${totalCount} activities`)}${mf.query.trim() ? ` &bull; Carian ${biEn("Search")}: "${escapeRaw(mf.query.trim())}"` : ""}</span>
          <div class="view-toggle-group" role="group" aria-label="Mod Paparan Kad / Card View Mode">
            <button type="button" class="vt-btn ${viewMode === "grid" ? "active" : ""}" data-master-view="grid" title="Paparan Grid / Grid View">⊞ <span>Grid</span></button>
            <button type="button" class="vt-btn ${viewMode === "list" ? "active" : ""}" data-master-view="list" title="Paparan Senarai / List View">☰ <span>Senarai ${biEn("List")}</span></button>
          </div>
        </div>
      </div>

      <div class="master-amali-collection ${viewMode === "grid" ? "is-grid" : "is-list"}">
        ${
          filtered
            .map((a) => {
              const done = !!state.amaliCompleted[a.id];
              const isT4 = String(a.form) === "4";
              const sProf = KSSM ? KSSM.getAmaliSafetyProfile(a) : null;
              const riskTag = sProf
                ? sProf.risk === "tinggi"
                  ? `<span class="safety-risk-pill risk-high" title="${biAttr(sProf.hazards)}">⚠️ ${biPair("Risiko Tinggi", "High Risk", true)}</span>`
                  : sProf.risk === "sederhana"
                    ? `<span class="safety-risk-pill risk-mid" title="${biAttr(sProf.hazards)}">⚠️ ${biPair("PPE Wajib", "PPE Req.", true)}</span>`
                    : `<span class="safety-risk-pill risk-low" title="${biAttr(sProf.hazards)}">⚠️ ${biPair("KPM Selamat", "MOE Safe", true)}</span>`
                : "";
              return `
                <article class="amali-hud-card ${done ? "is-done" : ""}" data-goto-ch="${a.chapterId}" data-goto-amali="${a.id}" tabindex="0" role="button" aria-label="Buka / Open ${biAttr(a.title)}">
                  <div class="ahc-top">
                    <div class="ahc-badges">
                      <span class="ahc-form-badge ${isT4 ? "t4" : "t5"}">T${a.form}</span>
                      <span class="ahc-sp-badge">SP ${escapeRaw(a.spCode)}</span>
                      <span class="ahc-theme-badge">${biInline(a.theme)}</span>
                      ${riskTag}
                    </div>
                    <span class="ahc-3d-tag" title="Simulasi Makmal 3D Tersedia / 3D Lab Available">3D</span>
                  </div>

                  <h3 class="ahc-title">${escapeHtml(a.title)}</h3>

                  <div class="ahc-foot">
                    <label class="ahc-done-toggle ${done ? "checked" : ""}" title="Tandakan eksperimen ini sebagai selesai / Mark as completed">
                      <input type="checkbox" data-master-chk="${a.id}" class="master-amali-chk" ${done ? "checked" : ""} />
                      <span class="ahc-chk-box" aria-hidden="true">${done ? "✓" : ""}</span>
                      <span>${done ? `Selesai ${biEn("Done")}` : `Tandakan Selesai ${biEn("Mark Done")}`}</span>
                    </label>

                    <div class="btn-row">
                      ${state.teacherUnlocked ? `<button type="button" data-scheme-amali="${a.id}" class="btn btn-scheme btn-sm master-scheme-btn" title="Lihat Skema Amali (Mod Guru) / View Lab Scheme">📋 Skema ${biEn("Scheme")}</button>` : ""}
                      <button data-goto-ch="${a.chapterId}" data-goto-amali="${a.id}" class="btn btn-lime btn-sm goto-amali-btn" type="button">Buka ${biEn("Open")} &rarr;</button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join("") || `<div class="card muted-text" style="padding:2rem;text-align:center;">Tiada aktiviti sepadan dengan tapisan anda. Klik <strong>Reset</strong> untuk papar semula semua.<span class="bi-en">No activities match your filters. Click Reset to show all.</span></div>`
        }
      </div>
    `;

    function openAmaliChapter(chId) {
      const ch = getChapterById(chId);
      if (!ch) return;
      state.studentSubView = "chapter";
      if (state.selectedForm !== "ALL") state.selectedForm = ch.form;
      state.selectedChapterId = ch.id;
      state.activeWsTab = "amali";
      renderSidebar();
      renderWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    container.querySelector("#mfForm").addEventListener("change", (e) => {
      mf.form = e.target.value;
      state.selectedForm = mf.form === "4" ? 4 : mf.form === "5" ? 5 : "ALL";
      renderSidebar();
      renderMasterAmaliView(container);
    });
    container.querySelector("#mfTheme").addEventListener("change", (e) => { mf.theme = e.target.value; renderMasterAmaliView(container); });
    container.querySelector("#mfStatus").addEventListener("change", (e) => { mf.status = e.target.value; renderMasterAmaliView(container); });
    container.querySelector("#mfQuery").addEventListener("input", (e) => { mf.query = e.target.value; renderMasterAmaliView(container); });

    container.querySelectorAll("[data-status-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mf.status = btn.dataset.statusChip;
        renderMasterAmaliView(container);
      });
    });

    const resetBtn = container.querySelector("#mfResetFiltersBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        mf.form = "ALL";
        mf.theme = "ALL";
        mf.status = "ALL";
        mf.query = "";
        state.selectedForm = "ALL";
        const gInp = document.getElementById("globalSearchInput");
        const mInp = document.getElementById("mobileSearchInput");
        const cBtn = document.getElementById("clearSearchBtn");
        if (gInp) gInp.value = "";
        if (mInp) mInp.value = "";
        if (cBtn) cBtn.classList.add("hidden");
        renderSidebar();
        renderMasterAmaliView(container);
      });
    }

    container.querySelectorAll("[data-master-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.masterViewMode = btn.dataset.masterView === "list" ? "list" : "grid";
        renderMasterAmaliView(container);
      });
    });

    container.querySelectorAll(".master-scheme-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const obj = state.amali.find((x) => x.id === btn.dataset.schemeAmali);
        openAmaliScheme(obj);
      });
    });

    container.querySelectorAll(".ahc-done-toggle").forEach((lbl) => {
      lbl.addEventListener("click", (e) => e.stopPropagation());
    });

    container.querySelectorAll(".master-amali-chk").forEach((chk) => {
      chk.addEventListener("click", (e) => e.stopPropagation());
      chk.addEventListener("change", () => {
        const amaliId = chk.dataset.masterChk;
        state.amaliCompleted[amaliId] = chk.checked;
        persistStore();
        renderSidebar();
        renderMasterAmaliView(container);
        if (chk.checked) {
          const aObj = state.amali.find((x) => x.id === amaliId);
          const doneCnt = state.amali.filter((x) => state.amaliCompleted[x.id]).length;
          const amaliPct = state.amali.length ? Math.round((doneCnt / state.amali.length) * 100) : 0;
          autoSyncPbdActivity({
            idAktiviti: `AMALI_${amaliId}`,
            jenisAktiviti: "Amali Wajib",
            tajukBab: aObj ? `SP ${aObj.spCode} — ${biPlain(aObj.title, "bm")}` : amaliId,
            skorPeratus: amaliPct
          });
        }
      });
    });

    container.querySelectorAll(".goto-amali-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openAmaliChapter(btn.dataset.gotoCh);
      });
    });

    container.querySelectorAll(".amali-hud-card").forEach((card) => {
      card.addEventListener("click", () => openAmaliChapter(card.dataset.gotoCh));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openAmaliChapter(card.dataset.gotoCh);
        }
      });
    });
  }

  /* ========================================================================
     TAB 3: SIMULASI (18 BUILT-IN + PHET COLORADO EMBED)
     ======================================================================== */
  function renderSimulationsTab(container, sims) {
    if (!sims.length) {
      container.innerHTML = renderEmpty("Tiada simulasi bagi bab ini§§No simulations for this chapter", "Guru boleh menambah pautan simulasi PhET/HTML melalui Mod Guru.§§Teachers can add PhET/HTML simulation links via Teacher Mode.");
      return;
    }

    container.innerHTML = sims
      .map((s) => {
        if (s.type === "embed") {
          return `
            <div class="card stack-sm">
              <div class="card-header" style="margin-bottom:0">
                <div>
                  <span class="hero-pill pill-pink">SIMULASI INTERAKTIF PHET COLORADO ${biEn("PHET INTERACTIVE SIMULATION")}</span>
                  <h3 style="margin-top:0.35rem;">${escapeHtml(s.title)}</h3>
                </div>
                <a href="${escapeRaw(s.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-brand btn-sm">Buka Skrin Penuh ${biEn("Fullscreen")} ↗</a>
              </div>
              <p class="muted-text">${escapeHtml(s.desc)}</p>
              <iframe src="${escapeRaw(s.url)}" title="${biAttr(s.title)}" class="phet-frame" loading="lazy" allowfullscreen></iframe>
            </div>
          `;
        }
        const matchedAmali = s.builtinKey
          ? state.amali.find((a) => (SIMS.AMALI_SIM_MAP?.[a.spCode] || "") === s.builtinKey && a.chapterId === s.chapterId) ||
            state.amali.find((a) => (SIMS.AMALI_SIM_MAP?.[a.spCode] || "") === s.builtinKey)
          : null;
        const simSafetyHtml = matchedAmali && KSSM ? KSSM.renderAmaliSafetyBox(matchedAmali) : "";
        return `
          <div class="card stack-sm">
            <div>
              <span class="hero-pill pill-lime">SIMULASI RADAS MAKMAL INTERAKTIF ${biEn("INTERACTIVE LAB SIMULATION")}</span>
              <h3 style="margin-top:0.35rem;">${escapeHtml(s.title)}</h3>
              <p class="muted-text" style="margin-top:0.2rem;">${escapeHtml(s.desc)}</p>
            </div>
            ${simSafetyHtml}
            <div id="sim-mount-${s.id}"></div>
          </div>
        `;
      })
      .join("");

    sims.forEach((s) => {
      if (s.type === "builtin" && SIMS.SIM_HANDLERS[s.builtinKey]) {
        const target = container.querySelector(`#sim-mount-${s.id}`);
        if (target) SIMS.SIM_HANDLERS[s.builtinKey](target);
      }
    });
  }

  /* ========================================================================
     TAB 4: KUIZ LATIHAN BAB (PENILAIAN KENDIRI + CHEMQUEST 2025 + RAJAH SVG)
     ======================================================================== */
  function renderQuizTableHtml(tbl) {
    if (!tbl || !Array.isArray(tbl.rows)) return "";
    const headers = Array.isArray(tbl.headers) ? tbl.headers : [];
    return `
      <div class="note-table-block">
        ${tbl.caption ? `<div class="note-table-title">${escapeHtml(tbl.caption)}</div>` : ""}
        <div class="note-table-wrap">
          <table class="note-table">
            ${headers.length ? `<thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>` : ""}
            <tbody>
              ${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderQuizOptionsHtml(q, picked, isAns) {
    if (Array.isArray(q.optionSvgs) && q.optionSvgs.length) {
      return `
        <div class="cq-opt-visual-grid">
          ${q.optionSvgs
            .map((svgMarkup, oi) => {
              let cls = "opt-btn cq-opt-visual";
              if (isAns) {
                if (oi === q.correctIndex) cls += " correct";
                else if (oi === picked) cls += " wrong";
              }
              const cap = Array.isArray(q.options) && q.options[oi] ? q.options[oi] : "";
              const showCap = cap && !/^Rajah\s+[A-D](\s*§§.*)?$/i.test(cap.trim());
              return `
                <button data-qid="${q.id}" data-oi="${oi}" class="${cls} quiz-opt-btn" type="button">
                  <div class="cq-opt-visual-head">
                    <span class="opt-key">${String.fromCharCode(65 + oi)}</span>
                    ${showCap ? `<span>${escapeHtml(cap)}</span>` : `<span class="muted-text" style="font-size:0.78rem;">Pilihan ${String.fromCharCode(65 + oi)} ${biEn(`Option ${String.fromCharCode(65 + oi)}`)}</span>`}
                  </div>
                  <div class="cq-opt-svg-frame">${svgMarkup}</div>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    }

    if (Array.isArray(q.optionTableHeaders) && Array.isArray(q.optionTableRows) && q.optionTableRows.length) {
      return `
        <div class="cq-opt-table-wrap">
          <table class="cq-opt-table">
            <thead>
              <tr>
                <th style="width:44px;">Pilihan<span class="bi-en">Option</span></th>
                ${q.optionTableHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${q.optionTableRows
                .map((row, oi) => {
                  let cls = "cq-opt-row";
                  if (isAns) {
                    if (oi === q.correctIndex) cls += " correct";
                    else if (oi === picked) cls += " wrong";
                  }
                  return `
                    <tr data-qid="${q.id}" data-oi="${oi}" class="${cls} quiz-opt-btn" role="button" tabindex="0">
                      <td class="cq-key-cell"><span class="opt-key">${String.fromCharCode(65 + oi)}</span></td>
                      ${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="option-grid">
        ${(q.options || [])
          .map((opt, oi) => {
            let cls = "opt-btn";
            if (isAns) {
              if (oi === q.correctIndex) cls += " correct";
              else if (oi === picked) cls += " wrong";
            }
            return `<button data-qid="${q.id}" data-oi="${oi}" class="${cls} quiz-opt-btn" type="button"><span class="opt-key">${String.fromCharCode(65 + oi)}</span><span>${escapeHtml(opt)}</span></button>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderQuizTab(container, quests) {
    if (!quests.length) {
      container.innerHTML = renderEmpty("Tiada soalan kuiz bagi bab ini§§No quiz questions for this chapter", "Guru boleh menambah soalan melalui Mod Guru.§§Teachers can add questions via Teacher Mode.");
      return;
    }

    const cqCount = quests.filter((q) => q.source === "ChemQuest 2025").length;
    const baseCount = quests.length - cqCount;

    if (state.activeQuizSourceFilter === "CQ25" && !cqCount) state.activeQuizSourceFilter = "ALL";
    if (state.activeQuizSourceFilter === "BASE" && !baseCount) state.activeQuizSourceFilter = "ALL";

    const sourceFiltered = quests.filter((q) => {
      if (state.activeQuizSourceFilter === "CQ25") return q.source === "ChemQuest 2025";
      if (state.activeQuizSourceFilter === "BASE") return q.source !== "ChemQuest 2025";
      return true;
    });

    const slots = [...new Set(sourceFiltered.map((q) => q.slot).filter(Boolean))];
    if (state.activeQuizSlotFilter !== "ALL" && !slots.includes(state.activeQuizSlotFilter)) {
      state.activeQuizSlotFilter = "ALL";
    }

    const slotFiltered =
      state.activeQuizSlotFilter === "ALL"
        ? sourceFiltered
        : sourceFiltered.filter((q) => q.slot === state.activeQuizSlotFilter);

    const visibleQuests = slotFiltered.filter((q) => {
      const picked = state.quizAnswers[q.id];
      if (state.activeQuizStatusFilter === "UNANSWERED") return picked === undefined;
      if (state.activeQuizStatusFilter === "WRONG") return picked !== undefined && picked !== q.correctIndex;
      return true;
    });

    const answered = quests.filter((q) => state.quizAnswers[q.id] !== undefined).length;
    const correct = quests.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;
    const wrongCount = slotFiltered.filter((q) => state.quizAnswers[q.id] !== undefined && state.quizAnswers[q.id] !== q.correctIndex).length;
    const unansweredCount = slotFiltered.filter((q) => state.quizAnswers[q.id] === undefined).length;

    const pageSize = state.quizPageSize || 15;
    const totalPages = pageSize === 9999 ? 1 : Math.max(1, Math.ceil(visibleQuests.length / pageSize));
    if (state.quizPage > totalPages) state.quizPage = totalPages;
    if (state.quizPage < 1) state.quizPage = 1;
    const startIdx = pageSize === 9999 ? 0 : (state.quizPage - 1) * pageSize;
    const pagedQuests = pageSize === 9999 ? visibleQuests : visibleQuests.slice(startIdx, startIdx + pageSize);

    const sourceBarHtml =
      cqCount > 0 && baseCount > 0
        ? `
          <div class="cq-filter-controls">
            <div class="subtab-bar">
              <button type="button" data-q-src="ALL" class="subtab-btn ${state.activeQuizSourceFilter === "ALL" ? "active" : ""}">Semua Soalan ${biEn("All")} (${quests.length})</button>
              <button type="button" data-q-src="CQ25" class="subtab-btn ${state.activeQuizSourceFilter === "CQ25" ? "active" : ""}">🧪 ChemQuest 2025 (${cqCount})</button>
              <button type="button" data-q-src="BASE" class="subtab-btn ${state.activeQuizSourceFilter === "BASE" ? "active" : ""}">📘 Kuiz Asas KSSM ${biEn("Core Quiz")} (${baseCount})</button>
            </div>
            <div class="btn-row">
              <select id="quizStatusFilterSel" class="select-field" style="width:auto;padding:0.38rem 0.7rem;font-size:0.8rem;">
                <option value="ALL" ${state.activeQuizStatusFilter === "ALL" ? "selected" : ""}>Semua Status / All Status (${slotFiltered.length})</option>
                <option value="UNANSWERED" ${state.activeQuizStatusFilter === "UNANSWERED" ? "selected" : ""}>Belum Dijawab / Unanswered (${unansweredCount})</option>
                <option value="WRONG" ${state.activeQuizStatusFilter === "WRONG" ? "selected" : ""}>Semak Yang Salah / Review Wrong (${wrongCount})</option>
              </select>
              <select id="quizPageSizeSel" class="select-field" style="width:auto;padding:0.38rem 0.7rem;font-size:0.8rem;">
                <option value="15" ${pageSize === 15 ? "selected" : ""}>15 / halaman (page)</option>
                <option value="30" ${pageSize === 30 ? "selected" : ""}>30 / halaman (page)</option>
                <option value="9999" ${pageSize === 9999 ? "selected" : ""}>Tunjuk Semua / Show All</option>
              </select>
            </div>
          </div>
        `
        : "";

    const slotFilterHtml =
      slots.length > 1
        ? `
          <div class="slot-filter-bar">
            <button type="button" data-slot-filter="ALL" class="slot-filter-btn ${state.activeQuizSlotFilter === "ALL" ? "active" : ""}">Semua Subtopik ${biEn("All Subtopics")} (${sourceFiltered.length})</button>
            ${slots
              .map((sl) => {
                const cnt = sourceFiltered.filter((q) => q.slot === sl).length;
                const shortLabel = sl.replace(/^ChemQuest 2025 •\s*/i, "");
                return `<button type="button" data-slot-filter="${escapeRaw(sl)}" class="slot-filter-btn ${state.activeQuizSlotFilter === sl ? "active" : ""}">${biInline(shortLabel)} (${cnt})</button>`;
              })
              .join("")}
          </div>
        `
        : "";

    const buildPagerHtml = () => {
      if (totalPages <= 1) return "";
      const pageNums = [];
      for (let p = 1; p <= totalPages; p++) {
        if (p === 1 || p === totalPages || Math.abs(p - state.quizPage) <= 2) {
          pageNums.push(p);
        } else if (pageNums[pageNums.length - 1] !== "...") {
          pageNums.push("...");
        }
      }
      return `
        <div class="cq-pager-bar">
          <span class="muted-text" style="font-size:0.8rem;">Menunjukkan soalan <strong>${startIdx + 1}–${Math.min(startIdx + pagedQuests.length, visibleQuests.length)}</strong> daripada <strong>${visibleQuests.length}</strong> ${biEn(`Showing questions ${startIdx + 1}–${Math.min(startIdx + pagedQuests.length, visibleQuests.length)} of ${visibleQuests.length}`)}</span>
          <div class="cq-pager-btns">
            <button type="button" class="cq-page-btn" data-qpage="${state.quizPage - 1}" ${state.quizPage <= 1 ? "disabled" : ""}>&larr; Sebelum ${biEn("Prev")}</button>
            ${pageNums
              .map((p) =>
                p === "..."
                  ? `<span class="muted-text" style="padding:0 0.25rem;">…</span>`
                  : `<button type="button" class="cq-page-btn ${p === state.quizPage ? "active" : ""}" data-qpage="${p}">${p}</button>`
              )
              .join("")}
            <button type="button" class="cq-page-btn" data-qpage="${state.quizPage + 1}" ${state.quizPage >= totalPages ? "disabled" : ""}>Seterusnya ${biEn("Next")} &rarr;</button>
          </div>
        </div>
      `;
    };

    const chQuizPct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const chPbd = KSSM ? KSSM.getPbdBand(chQuizPct) : { band: "TP1 - TP2", shortLabel: "Pemulihan / Klinik Asas§§Remedial / Basic Clinic", tier: "low", badgeClass: "tp-badge-low" };
    const chClinicInt = KSSM ? KSSM.getChapterClinicIntervention(state.selectedChapterId) : { tab: "asas", topic: "Klinik Asas§§Basic Clinic" };

    const barHtml = `
      <div class="card stack-sm">
        <div class="quiz-toolbar" style="border:none;padding:0;box-shadow:none;background:transparent;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;">
            <strong>${biPair("Skor Penilaian Kendiri Bab Ini", "Chapter Self-Assessment Score", true)}:</strong>
            <span class="hero-pill pill-lime">${correct} / ${answered} ${biPair("Betul", "Correct", true)} (${answered > 0 ? chQuizPct + "%" : quests.length + " soalan"})</span>
            <span class="tp-pill ${chPbd.badgeClass}" title="${biAttr(chPbd.shortLabel)}">${biPair("Anggaran PBD", "Est. PBD", true)}: ${chPbd.band} &bull; ${biInline(chPbd.shortLabel)}</span>
          </div>
          <div class="btn-row">
            <button id="quizFinishSyncBtn" class="btn btn-brand btn-sm" type="button">☁️ ${biPair("Tamat & Hantar Skor Kuiz", "Finish & Sync Quiz Score", true)}</button>
            <button id="resetChQuizBtn" class="btn btn-danger btn-sm" type="button">🔄 ${biPair("Ulang Kuiz Bab Ini", "Reset Quiz", true)}</button>
          </div>
        </div>
        ${
          chPbd.tier === "low"
            ? `<div class="quiz-pbd-intervention">
                <div>
                  <strong>🆘 ${biPair("Cadangan Intervensi Automatik (TP1–TP2)", "Automatic Intervention (TP1–TP2)", true)}:</strong>
                  <span>${biPair("Kukuhkan asas bab ini dahulu melalui Klinik Asas:", "Build your foundation first via Basic Clinic:", true)} <strong>${biInline(chClinicInt.topic)}</strong></span>
                </div>
                <button type="button" id="quizClinicIntBtn" data-clinic-tab="${chClinicInt.tab}" class="btn btn-brand btn-sm">🆘 ${biPair("Buka Klinik Asas", "Open Basic Clinic", true)} &rarr;</button>
              </div>`
            : ""
        }
        ${sourceBarHtml}
        ${slotFilterHtml}
      </div>
    `;

    const pagerHtml = buildPagerHtml();

    const cardsHtml = pagedQuests.length
      ? pagedQuests
          .map((q, idx) => {
            const qNum = startIdx + idx + 1;
            const picked = state.quizAnswers[q.id];
            const isAns = picked !== undefined;
            const isCq = q.source === "ChemQuest 2025";
            const slotLabel = q.slot ? q.slot.replace(/^ChemQuest 2025 •\s*/i, "") : "";
            return `
              <article class="card stack-sm">
                <div class="card-header" style="margin-bottom:0">
                  <div class="btn-row">
                    <span class="sp-chip">SOALAN ${qNum} ${biEn(`Q${qNum}`)}</span>
                    ${isCq ? `<span class="cq-source-badge">ChemQuest 2025</span>` : ""}
                    ${q.paperRef ? `<span class="cq-ref-badge">${escapeRaw(q.paperRef)}</span>` : ""}
                    ${slotLabel ? `<span class="hero-pill pill-amber">${biInline(slotLabel)}</span>` : ""}
                  </div>
                  <div class="btn-row">
                    ${state.teacherUnlocked ? `<button type="button" class="btn btn-scheme btn-sm quiz-scheme-btn" data-scheme-qid="${q.id}" data-scheme-qnum="${qNum}" title="Buka Skema Jawapan (Mod Guru) / Open Answer Scheme">📋 Skema ${biEn("Scheme")}</button>` : ""}
                    ${
                      isAns
                        ? picked === q.correctIndex
                          ? `<span class="hero-pill pill-lime">✓ Tepat ${biEn("Correct")}</span>`
                          : `<span class="hero-pill pill-pink">✕ Cuba Fahami Penjelasan ${biEn("Review Explanation")}</span>`
                        : ""
                    }
                  </div>
                </div>
                <p class="cq-q-text">${escapeHtml(q.question)}</p>
                ${q.svg ? `<div class="cq-diagram-box">${q.svg}</div>` : ""}
                ${q.table ? renderQuizTableHtml(q.table) : ""}
                ${q.questionAfter ? `<p class="cq-q-after">${escapeHtml(q.questionAfter)}</p>` : ""}
                ${renderQuizOptionsHtml(q, picked, isAns)}
                ${isAns ? `<div class="def-box"><strong>Penjelasan ${biEn("Explanation")}:</strong> ${escapeHtml(q.explanation)}</div>` : ""}
              </article>
            `;
          })
          .join("")
      : renderEmpty("Tiada soalan bagi penapis ini§§No questions for this filter", "Cuba tukar penapis status atau subtopik di atas.§§Try changing the status or subtopic filter above.");

    container.innerHTML = barHtml + pagerHtml + cardsHtml + (totalPages > 1 ? pagerHtml : "");

    const qIntBtn = container.querySelector("#quizClinicIntBtn");
    if (qIntBtn) {
      qIntBtn.addEventListener("click", () => {
        if (window.KIMIA_CLINIC && typeof window.KIMIA_CLINIC.setTab === "function") {
          window.KIMIA_CLINIC.setTab(qIntBtn.dataset.clinicTab || "asas");
        }
        state.studentSubView = "basicClinic";
        renderSidebar();
        renderWorkspace();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    container.querySelectorAll("[data-q-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeQuizSourceFilter = btn.dataset.qSrc;
        state.activeQuizSlotFilter = "ALL";
        state.quizPage = 1;
        renderWorkspace();
      });
    });

    container.querySelectorAll(".quiz-scheme-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const qObj = quests.find((x) => String(x.id) === String(btn.dataset.schemeQid));
        openQuizScheme(qObj, btn.dataset.schemeQnum);
      });
    });

    const statusSel = container.querySelector("#quizStatusFilterSel");
    if (statusSel) {
      statusSel.addEventListener("change", (e) => {
        state.activeQuizStatusFilter = e.target.value;
        state.quizPage = 1;
        renderWorkspace();
      });
    }

    const sizeSel = container.querySelector("#quizPageSizeSel");
    if (sizeSel) {
      sizeSel.addEventListener("change", (e) => {
        state.quizPageSize = +e.target.value || 15;
        state.quizPage = 1;
        renderWorkspace();
      });
    }

    container.querySelectorAll("[data-slot-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeQuizSlotFilter = btn.dataset.slotFilter;
        state.quizPage = 1;
        renderWorkspace();
      });
    });

    container.querySelectorAll("[data-qpage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = +btn.dataset.qpage;
        if (p >= 1 && p <= totalPages) {
          state.quizPage = p;
          renderWorkspace();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    const quizFinishBtn = container.querySelector("#quizFinishSyncBtn");
    if (quizFinishBtn) {
      quizFinishBtn.addEventListener("click", () => {
        const ch = getChapterById(state.selectedChapterId);
        const curAns = quests.filter((q) => state.quizAnswers[q.id] !== undefined).length;
        const curCor = quests.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;
        if (curAns === 0) {
          showToast("Sila jawab sekurang-kurangnya satu soalan kuiz dahulu.§§Please answer at least one quiz question first.", "error");
          return;
        }
        const pct = Math.round((curCor / curAns) * 100);
        autoSyncPbdActivity({
          idAktiviti: `KUIZ_${ch.id}`,
          jenisAktiviti: "Kuiz Latihan",
          tajukBab: `T${ch.form} Bab ${ch.code} — ${biPlain(ch.title, "bm")}`,
          skorPeratus: pct,
          promptIfMissing: true
        });
      });
    }
    container.querySelector("#resetChQuizBtn").addEventListener("click", () => {
      quests.forEach((q) => delete state.quizAnswers[q.id]);
      persistStore();
      renderWorkspace();
    });
    container.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      const pick = () => {
        const prevSlotAns = slotFiltered.filter((q) => state.quizAnswers[q.id] !== undefined).length;
        state.quizAnswers[btn.dataset.qid] = +btn.dataset.oi;
        persistStore();
        renderSidebar();
        const nowSlotAns = slotFiltered.filter((q) => state.quizAnswers[q.id] !== undefined).length;
        const nowChAns = quests.filter((q) => state.quizAnswers[q.id] !== undefined).length;
        if ((nowChAns === quests.length || (nowSlotAns === slotFiltered.length && nowSlotAns > prevSlotAns)) && nowSlotAns > 0) {
          const ch = getChapterById(state.selectedChapterId);
          const curCor = slotFiltered.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;
          const pct = Math.round((curCor / slotFiltered.length) * 100);
          autoSyncPbdActivity({
            idAktiviti: `KUIZ_${ch.id}`,
            jenisAktiviti: "Kuiz Latihan",
            tajukBab: `T${ch.form} Bab ${ch.code} — ${biPlain(ch.title, "bm")}`,
            skorPeratus: pct
          });
        }
        renderWorkspace();
      };
      btn.addEventListener("click", pick);
      if (btn.tagName === "TR") {
        btn.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            pick();
          }
        });
      }
    });
  }

  /* ========================================================================
     TAB 5: MODUL MUAT TURUN & PENJANA LEMBARAN ULANG KAJI CETAK
     ======================================================================== */
  function openPrintableModuleSheet(chapterId) {
    const ch = getChapterById(chapterId);
    const chNotes = state.notes.filter((n) => n.chapterId === chapterId);
    const chAmali = state.amali.filter((a) => a.chapterId === chapterId);
    const chQuests = state.questions.filter((q) => q.chapterId === chapterId).slice(0, 6);
    const w = window.open("", "_blank", "width=900,height=720");
    if (!w) { showToast("Benarkan tetingkap pop-up untuk mencetak lembaran ulang kaji.§§Allow pop-ups to print the revision sheet.", "error"); return; }
    w.document.write(`<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8"><title>Modul Ulang Kaji / Revision Module — ${biAttr(ch.title)}</title>
      <style>body{font-family:Segoe UI,Arial,sans-serif;max-width:820px;margin:24px auto;padding:0 16px;color:#111;line-height:1.5}
      h1{border-bottom:3px solid #1e3a8a;padding-bottom:8px}h2{background:#eef2ff;padding:6px 10px;border-left:4px solid #1e3a8a;margin-top:20px}
      .box{border:1px solid #cbd5e1;border-radius:6px;padding:10px 12px;margin:10px 0}.eq{font-family:Consolas,monospace;background:#f8fafc;padding:6px 8px;border-radius:4px;margin:6px 0}
      .bi-en,.bi-en-block{display:block;font-style:italic;color:#475569;font-size:0.9em;margin-top:2px}.bi-en-inline{font-style:italic;color:#475569;font-size:0.9em}.bi-row{display:block;margin-bottom:4px}
      @media print{.noprint{display:none}}</style></head><body>
      <div class="noprint" style="margin-bottom:14px;"><button onclick="window.print()" style="padding:8px 16px;font-weight:700;cursor:pointer;">🖨 Cetak / Simpan sebagai PDF (Print / Save as PDF)</button></div>
      <h1>Modul Ulang Kaji Kimia KSSM: Tingkatan ${ch.form} Bab ${escapeRaw(ch.code)} — ${escapeHtml(ch.title)}</h1>
      <p><strong>Tema ${biEn("Theme")}:</strong> ${biInline(ch.theme)} &bull; ${escapeHtml(ch.desc)}</p>
      <h2>1. Ringkasan Nota &amp; Rumus Utama (${chNotes.length} Topik) ${biEn("Summary Notes & Key Formulae")}</h2>
      ${chNotes.map((n) => `<div class="box"><strong>${biInline(n.spCode || "")} — ${escapeHtml(n.subtopic)}</strong>${n.definition ? `<p><em>Definisi / Definition:</em> ${escapeHtml(n.definition)}</p>` : ""}${n.equation ? `<div class="eq">${escapeHtml(n.equation)}</div>` : ""}${n.spmTip ? `<p><strong>Tip SPM ${biEn("SPM Tip")}:</strong> ${escapeHtml(n.spmTip)}</p>` : ""}</div>`).join("")}
      <h2>2. Senarai Amali Wajib &amp; Prosedur (${chAmali.length} Amali) ${biEn("Compulsory Experiments & Procedures")}</h2>
      ${chAmali.map((a) => `<div class="box"><strong>SP ${escapeRaw(a.spCode)}: ${escapeHtml(a.title)}</strong><p><strong>Hipotesis ${biEn("Hypothesis")}:</strong> ${escapeHtml(a.hipotesis)}</p><p><strong>Bahan &amp; Radas ${biEn("Materials & Apparatus")}:</strong> ${escapeHtml(a.bahanRadas)}</p><p><strong>Prosedur ${biEn("Procedure")}:</strong><br/>${escapeHtml(a.prosedur)}</p><p><strong>Kesimpulan ${biEn("Conclusion")}:</strong> ${escapeHtml(a.kesimpulan)}</p></div>`).join("") || `<p>Tiada amali wajib khusus dalam bab ini.<span class="bi-en">No specific compulsory experiments in this chapter.</span></p>`}
      <h2>3. Latihan Pengukuhan Pantas (${chQuests.length} Soalan) ${biEn("Quick Reinforcement Practice")}</h2>
      ${chQuests.map((q, i) => `<div class="box"><p><strong>${i + 1}. ${escapeHtml(q.question)}</strong></p><ol type="A">${q.options.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ol></div>`).join("")}
      <p style="font-size:0.8rem;color:#475569;margin-top:20px;"><strong>Skema Jawapan Latihan ${biEn("Practice Answer Scheme")}:</strong> ${chQuests.map((q, i) => `${i + 1}: ${String.fromCharCode(65 + q.correctIndex)}`).join(" | ")}</p>
      </body></html>`);
    w.document.close();
  }

  function renderDownloadModulesTab(container, mods) {
    if (!mods.length) {
      container.innerHTML = renderEmpty("Tiada modul bagi bab ini§§No modules for this chapter", "Guru boleh menambah pautan modul melalui Mod Guru.§§Teachers can add module links via Teacher Mode.");
      return;
    }
    container.innerHTML = mods
      .map(
        (m) => `
        <div class="card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
          <div style="flex:1;min-width:240px;">
            <span class="sp-chip">${biInline(m.format)}</span>
            <h3 style="margin-top:0.45rem;">${escapeHtml(m.title)}</h3>
            <p class="muted-text" style="margin-top:0.25rem;">${escapeHtml(m.desc)}</p>
          </div>
          <div class="btn-row">
            <button type="button" data-print-mod-ch="${escapeRaw(m.chapterId)}" class="btn btn-lime btn-sm print-mod-sheet-btn">🖨 Jana &amp; Cetak Lembaran PDF ${biEn("Print PDF Sheet")}</button>
            ${
              m.url
                ? `<a href="${escapeRaw(m.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-brand btn-sm">⬇ Fail Guru ${biEn("Teacher File")} ↗</a>`
                : ""
            }
          </div>
        </div>
      `
      )
      .join("");

    container.querySelectorAll(".print-mod-sheet-btn").forEach((b) => {
      b.addEventListener("click", () => openPrintableModuleSheet(b.dataset.printModCh));
    });
  }

  /* ========================================================================
     TAB 6: HUB SOALAN TAHUN LEPAS & PERCUBAAN SPM (K1 + K2 + MUAT TURUN)
     ======================================================================== */
  function renderSpmHubTab(container) {
    const sub = state.activeSpmSubTab;
    const headerHtml = `
      <div class="card stack-sm">
        <div class="card-header" style="margin-bottom:0">
          <div>
            <span class="hero-pill pill-pink">BANK SOALAN PEPERIKSAAN SEBENAR &amp; KLON ${biEn("PAST & CLONE EXAM BANK")}</span>
            <h3 style="margin-top:0.4rem;">Soalan Tahun Lepas &amp; Percubaan SPM Kimia<span class="bi-en">SPM Chemistry Past-Year &amp; Trial Questions</span></h3>
          </div>
          <div class="subtab-bar">
            <button data-spm-sub="kertas1" class="subtab-btn ${sub === "kertas1" ? "active" : ""}" type="button">${biSub(`Kertas 1: Objektif (${SPM_BANK.kertas1.length})`, "Paper 1: Objective")}</button>
            <button data-spm-sub="kertas2" class="subtab-btn ${sub === "kertas2" ? "active" : ""}" type="button">${biSub(`Kertas 2: Struktur & Esei (${SPM_BANK.kertas2.length})`, "Paper 2: Structured & Essay")}</button>
            <button data-spm-sub="kertas3" class="subtab-btn ${sub === "kertas3" ? "active" : ""}" type="button">${biSub(`Kertas 3: Amali 4541/3 (${SPM_BANK.kertas3.length})`, "Paper 3: Practical")}</button>
            <button data-spm-sub="papers" class="subtab-btn ${sub === "papers" ? "active" : ""}" type="button">${biSub(`Set Percubaan Negeri (${state.spmPapers.length})`, "State Trial Papers")}</button>
          </div>
        </div>
      </div>
    `;

    let bodyHtml = "";

    if (sub === "kertas1") {
      const isExam = !!state.spmK1ExamMode;
      const filtered = isExam
        ? SPM_BANK.kertas1
        : SPM_BANK.kertas1.filter((q) => {
            const okY = state.spmK1FilterYear === "all" || q.year === state.spmK1FilterYear;
            const okF = state.spmK1FilterForm === "all" || String(q.form) === state.spmK1FilterForm;
            return okY && okF;
          });
      const activePicks = isExam ? state.spmK1ExamPicks : state.spmK1Answers;
      const ans = filtered.filter((q) => activePicks[q.id] !== undefined).length;
      const cor = filtered.filter((q) => activePicks[q.id] === q.answer).length;
      const shownSec = isExam ? spmExamRemainSec : spmTimerSec;
      const fmt = `${String(Math.floor(shownSec / 60)).padStart(2, "0")}:${String(shownSec % 60).padStart(2, "0")}`;

      let examResultBanner = "";
      if (isExam && state.spmK1ExamSubmitted) {
        const pct = filtered.length ? Math.round((cor / filtered.length) * 100) : 0;
        const gr = window.KIMIA_PRO ? window.KIMIA_PRO.getSpmGrade(pct) : { g: "-", label: "", pill: "pill-lime" };
        const wrongTopics = [...new Set(filtered.filter((q) => activePicks[q.id] !== q.answer).map((q) => `T${q.form} ${biPlain(q.topic)}`))];
        examResultBanner = `
          <div class="card stack-sm" style="border:2px solid var(--brand-600);background:var(--brand-50);">
            <div class="card-header" style="margin-bottom:0;">
              <div>
                <span class="hero-pill ${gr.pill}">KEPUTUSAN SIMULASI PEPERIKSAAN KERTAS 1 (4541/1) ${biEn("PAPER 1 EXAM RESULT")}</span>
                <h3 style="margin-top:0.35rem;">Skor Anda ${biEn("Your Score")}: ${cor} / ${filtered.length} (${pct}%) &mdash; Gred ${biEn("Grade")} ${gr.g} (${biInline(gr.label)})</h3>
              </div>
              <button id="spmExamRetryBtn" class="btn btn-brand btn-sm" type="button">🔄 Ulang Peperiksaan ${biEn("Retry Exam")}</button>
            </div>
            <p class="muted-text" style="font-size:0.86rem;"><strong>Topik perlu diulang kaji ${biEn("Topics to revise")} (${wrongTopics.length}):</strong> ${wrongTopics.length ? escapeRaw(wrongTopics.slice(0, 8).join(" • ")) + (wrongTopics.length > 8 ? ` (+${wrongTopics.length - 8})` : "") : `Tiada! Semua jawapan tepat — tahniah! ${biEn("None! All answers correct — congratulations!")}`}</p>
          </div>
        `;
      }

      bodyHtml = `
        <div class="card" style="padding:0.75rem 1rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;">
          <div class="btn-row">
            <button id="spmModePracticeBtn" class="btn btn-sm ${!isExam ? "btn-brand" : "btn-light"}" type="button">📖 Mod Latihan ${biEn("Practice Mode")}</button>
            <button id="spmModeExamBtn" class="btn btn-sm ${isExam ? "btn-pink" : "btn-light"}" type="button">🎯 Mod Peperiksaan Sebenar (40 Soalan &bull; 75 Min) ${biEn("Real Exam Mode")}</button>
          </div>
          ${isExam && !state.spmK1ExamSubmitted ? `<button id="spmExamSubmitBtn" class="btn btn-lime btn-sm" type="button">✅ Hantar &amp; Semak Kertas 1 ${biEn("Submit Paper 1")} (${ans}/${filtered.length})</button>` : ""}
        </div>
        ${examResultBanner}
        <div class="quiz-toolbar">
          <div class="btn-row">
            ${
              isExam
                ? `<span class="hero-pill pill-pink">MOD DEWAN PEPERIKSAAN 4541/1 ${biEn("EXAM HALL MODE")}</span><span class="sp-chip soft">Dijawab ${biEn("Answered")}: ${ans} / ${filtered.length}</span>`
                : `
                  <select id="spmK1Year" class="select-field" style="width:auto;">
                    <option value="all">Semua Tahun / All Years</option>
                    <option value="2024" ${state.spmK1FilterYear === "2024" ? "selected" : ""}>SPM 2024 (Klon / Clone)</option>
                    <option value="2023" ${state.spmK1FilterYear === "2023" ? "selected" : ""}>SPM 2023</option>
                    <option value="2022" ${state.spmK1FilterYear === "2022" ? "selected" : ""}>SPM 2022</option>
                    <option value="2021" ${state.spmK1FilterYear === "2021" ? "selected" : ""}>SPM 2021</option>
                  </select>
                  <select id="spmK1Form" class="select-field" style="width:auto;">
                    <option value="all">T4 &amp; T5 (F4 &amp; F5)</option>
                    <option value="4" ${state.spmK1FilterForm === "4" ? "selected" : ""}>Tingkatan 4 / Form 4</option>
                    <option value="5" ${state.spmK1FilterForm === "5" ? "selected" : ""}>Tingkatan 5 / Form 5</option>
                  </select>
                `
            }
          </div>
          <div class="btn-row">
            ${!isExam || state.spmK1ExamSubmitted ? `<span class="hero-pill pill-lime">Skor ${biEn("Score")}: ${cor} / ${isExam ? filtered.length : ans} (${filtered.length})</span>` : `<span class="hero-pill pill-amber">Jawapan Disorok Hingga Dihantar ${biEn("Hidden Until Submitted")}</span>`}
            <span class="hero-pill pill-ink" id="spmTimerTxt">⏱ ${fmt}</span>
            <button id="spmTimerBtn" class="btn btn-light btn-sm" type="button">${spmTimerHandle ? `Jeda ${biEn("Pause")}` : isExam ? `Sambung Masa ${biEn("Resume")}` : `Mula Pemasa ${biEn("Start Timer")}`}</button>
            <button id="spmResetK1" class="btn btn-danger btn-sm" type="button">Ulang ${biEn("Reset")}</button>
          </div>
        </div>
        ${filtered
          .map((q, i) => {
            const picked = activePicks[q.id];
            const isAns = picked !== undefined;
            const reveal = !isExam ? isAns : state.spmK1ExamSubmitted;
            return `
              <article class="card stack-sm">
                <div class="btn-row">
                  <span class="sp-chip">SOALAN ${i + 1} ${biEn(`Q${i + 1}`)}</span>
                  <span class="hero-pill pill-amber">SPM ${q.year}</span>
                  <span class="sp-chip soft">T${q.form} &bull; ${biInline(q.topic)}</span>
                </div>
                <p style="font-weight:700;">${escapeHtml(q.prompt)}</p>
                ${q.stem ? `<div class="eq-box" style="white-space:pre-line;font-size:0.82rem;">${escapeHtml(q.stem)}</div>` : ""}
                <div class="option-grid">
                  ${q.options
                    .map((opt, oi) => {
                      let cls = "opt-btn";
                      if (reveal) {
                        if (oi === q.answer) cls += " correct";
                        else if (oi === picked) cls += " wrong";
                      } else if (isExam && oi === picked) {
                        cls += " exam-picked";
                      }
                      const disabledAttr = (!isExam && isAns) || (isExam && state.spmK1ExamSubmitted) ? "disabled" : "";
                      return `<button data-sk1="${q.id}" data-oi="${oi}" class="${cls} spm-k1-opt" type="button" ${disabledAttr}><span class="opt-key">${String.fromCharCode(65 + oi)}</span><span>${escapeHtml(opt)}</span></button>`;
                    })
                    .join("")}
                </div>
                ${reveal ? `<div class="def-box"><strong>Langkah Kerja &amp; Penjelasan ${biEn("Working & Explanation")}:</strong> ${escapeHtml(q.explanation)}</div>` : ""}
              </article>
            `;
          })
          .join("")}
      `;
    } else if (sub === "kertas2") {
      const filtered = SPM_BANK.kertas2.filter((q) => state.spmK2FilterSection === "all" || q.section === state.spmK2FilterSection);
      let totalM = 0, earnedM = 0;
      SPM_BANK.kertas2.forEach((q) =>
        q.parts.forEach((p) => {
          totalM += p.marks;
          p.points.forEach((_, pi) => { if (state.spmK2Checks[`${p.id}-${pi}`]) earnedM++; });
        })
      );

      bodyHtml = `
        <div class="quiz-toolbar">
          <select id="spmK2Sec" class="select-field" style="width:auto;">
            <option value="all">Semua Bahagian / All Sections (A, B &amp; C)</option>
            <option value="A" ${state.spmK2FilterSection === "A" ? "selected" : ""}>Bahagian A (Struktur / Structured)</option>
            <option value="B" ${state.spmK2FilterSection === "B" ? "selected" : ""}>Bahagian B (Esei Respons Terhad / Limited Response Essay)</option>
            <option value="C" ${state.spmK2FilterSection === "C" ? "selected" : ""}>Bahagian C (Esei Eksperimen / Experimental Essay)</option>
          </select>
          <span class="hero-pill pill-lime">Markah Semak Kendiri ${biEn("Self-Check Marks")}: ${earnedM} / ${totalM}</span>
        </div>
        ${filtered
          .map((q, idx) => {
            const sumM = q.parts.reduce((a, p) => a + p.marks, 0);
            return `
              <article class="card stack-sm">
                <div class="card-header" style="margin-bottom:0">
                  <div class="btn-row">
                    <span class="sp-chip">BAHAGIAN ${q.section} ${biEn(`SECTION ${q.section}`)}</span>
                    <span class="hero-pill pill-pink">${escapeRaw(q.year)}</span>
                    <span class="sp-chip soft">T${q.form} &bull; ${biInline(q.topic)}</span>
                  </div>
                  <span class="hero-pill pill-amber">${sumM} markah ${biEn("marks")}</span>
                </div>
                <p style="font-weight:700;">${idx + 1}. ${escapeHtml(q.intro)}</p>
                ${q.parts
                  .map(
                    (part) => `
                    <div class="k2-part stack-sm">
                      <div class="card-header" style="margin-bottom:0">
                        <strong>${escapeHtml(part.label)}</strong>
                        <span class="sp-chip soft">[${part.marks}m]</span>
                      </div>
                      <textarea class="textarea-field" placeholder="Taip draf jawapan, persamaan kimia atau pengiraan anda di sini... / Type your draft answer, chemical equation or calculation here..."></textarea>
                      <div>
                        <button type="button" class="btn btn-brand btn-sm toggle-k2-btn" data-target="sch-${part.id}">Tunjuk Skema Jawapan Rasmi ${biEn("Show Official Marking Scheme")}</button>
                      </div>
                      <div id="sch-${part.id}" class="k2-scheme hidden">
                        <strong>Skema Pemarkahan (Tandakan poin yang betul) ${biEn("Marking Scheme (Tick correct points)")}:</strong>
                        ${part.points
                          .map((pt, pi) => {
                            const key = `${part.id}-${pi}`;
                            return `<label class="scheme-item"><input type="checkbox" data-k2-chk="${key}" ${state.spmK2Checks[key] ? "checked" : ""} /><span><strong>P${pi + 1}:</strong> ${escapeHtml(pt)}</span></label>`;
                          })
                          .join("")}
                        <div class="tip-box" style="margin-top:0.65rem;"><strong>Nota Pemeriksa ${biEn("Examiner's Note")}:</strong> ${escapeHtml(part.examinerNote)}</div>
                      </div>
                    </div>
                  `
                  )
                  .join("")}
              </article>
            `;
          })
          .join("")}
      `;
    } else if (sub === "kertas3") {
      let totalK3 = 0, earnedK3 = 0;
      SPM_BANK.kertas3.forEach((q) =>
        q.parts.forEach((p) => {
          totalK3 += p.marks;
          p.points.forEach((_, pi) => { if (state.spmK3Checks[`${p.id}-${pi}`]) earnedK3++; });
        })
      );

      bodyHtml = `
        <div class="quiz-toolbar">
          <div>
            <strong>Latih Tubi Ujian Amali Sains (Kimia 4541/3) ${biEn("Practical Science Test Drill")}:</strong>
            <span class="muted-text" style="margin-left:0.35rem;">Fokus DSO, tempat perpuluhan radas, pemboleh ubah &amp; langkah berjaga-jaga.<span class="bi-en">Focus on operational definitions, apparatus decimal places, variables &amp; precautions.</span></span>
          </div>
          <span class="hero-pill pill-lime">Markah Kertas 3 ${biEn("Paper 3 Marks")}: ${earnedK3} / ${totalK3}</span>
        </div>
        ${SPM_BANK.kertas3
          .map((q, idx) => {
            const sumM = q.parts.reduce((a, p) => a + p.marks, 0);
            return `
              <article class="card stack-sm">
                <div class="card-header" style="margin-bottom:0">
                  <div class="btn-row">
                    <span class="sp-chip">KERTAS 3 AMALI ${biEn("PAPER 3 PRACTICAL")}</span>
                    <span class="hero-pill pill-amber">${biInline(q.year)}</span>
                    <span class="sp-chip soft">T${q.form} &bull; ${biInline(q.topic)}</span>
                  </div>
                  <span class="hero-pill pill-lime">${sumM} markah ${biEn("marks")}</span>
                </div>
                <p style="font-weight:700;">${idx + 1}. ${escapeHtml(q.intro)}</p>
                ${q.parts
                  .map(
                    (part) => `
                    <div class="k2-part stack-sm">
                      <div class="card-header" style="margin-bottom:0">
                        <strong>${escapeHtml(part.label)}</strong>
                        <span class="sp-chip soft">[${part.marks}m]</span>
                      </div>
                      <textarea class="textarea-field" placeholder="Taip jawapan Kertas 3 anda... / Type your Paper 3 answer (ensure accurate operational definition &amp; decimal places)..."></textarea>
                      <div>
                        <button type="button" class="btn btn-brand btn-sm toggle-k2-btn" data-target="sch-${part.id}">Tunjuk Skema Kertas 3 ${biEn("Show Paper 3 Scheme")}</button>
                      </div>
                      <div id="sch-${part.id}" class="k2-scheme hidden">
                        <strong>Skema Pemarkahan Amali (Tandakan poin betul) ${biEn("Practical Marking Scheme (Tick correct points)")}:</strong>
                        ${part.points
                          .map((pt, pi) => {
                            const key = `${part.id}-${pi}`;
                            return `<label class="scheme-item"><input type="checkbox" data-k3-chk="${key}" ${state.spmK3Checks[key] ? "checked" : ""} /><span><strong>P${pi + 1}:</strong> ${escapeHtml(pt)}</span></label>`;
                          })
                          .join("")}
                        <div class="tip-box" style="margin-top:0.65rem;"><strong>Nota Pemeriksa Kertas 3 ${biEn("Paper 3 Examiner's Note")}:</strong> ${escapeHtml(part.examinerNote)}</div>
                      </div>
                    </div>
                  `
                  )
                  .join("")}
              </article>
            `;
          })
          .join("")}
      `;
    } else {
      const years = [...new Set(state.spmPapers.map((p) => String(p.year)))].sort((a, b) => b.localeCompare(a));
      const filteredPapers = state.spmPapers.filter((p) => {
        const okY = state.spmPapersFilterYear === "all" || String(p.year) === state.spmPapersFilterYear;
        const q = (state.spmPapersQuery || "").trim().toLowerCase();
        const okQ = !q || (p.title + " " + p.state + " " + p.year).toLowerCase().includes(q);
        return okY && okQ;
      });

      bodyHtml = `
        <div class="quiz-toolbar">
          <div class="btn-row">
            <select id="spmPapersYear" class="select-field" style="width:auto;">
              <option value="all">Semua Tahun / All Years (${state.spmPapers.length} Set)</option>
              ${years.map((y) => `<option value="${escapeRaw(y)}" ${state.spmPapersFilterYear === y ? "selected" : ""}>Percubaan / Trial ${escapeRaw(y)}</option>`).join("")}
            </select>
            <input id="spmPapersSearch" type="text" value="${escapeRaw(state.spmPapersQuery || "")}" placeholder="Cari negeri / SBP / MRSM... / Search state..." class="input-field" style="width:240px;" />
          </div>
          <div class="btn-row">
            <span class="hero-pill pill-lime">Dipapar ${biEn("Shown")}: ${filteredPapers.length} / ${state.spmPapers.length} Set</span>
            <a href="https://gurubesar.my/himpunan-percubaan-spm-kimia/" target="_blank" rel="noopener noreferrer" class="btn btn-pink btn-sm">🌐 Direktori GuruBesar.my ${biEn("Directory")} ↗</a>
          </div>
        </div>
        ${
          filteredPapers
            .map((p) => {
              const files = Array.isArray(p.files) && p.files.length ? p.files : [];
              const soalanBtns = files
                .filter((f) => f.kind !== "skema")
                .map((f) => `<a href="${escapeRaw(f.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-brand btn-sm">📄 ${biInline(f.label)} ↗</a>`)
                .join("");
              const skemaBtns = files
                .filter((f) => f.kind === "skema")
                .map((f) => `<a href="${escapeRaw(f.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-lime btn-sm">✅ ${biInline(f.label)} ↗</a>`)
                .join("");
              const fallbackBtns = !files.length
                ? `${p.questionUrl ? `<a href="${escapeRaw(p.questionUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-brand btn-sm">📄 Soalan ${biEn("Questions")} ↗</a>` : `<span class="sp-chip soft">Pautan belum diisi guru ${biEn("Link not added yet")}</span>`}
                   ${p.schemeUrl ? `<a href="${escapeRaw(p.schemeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-lime btn-sm">✅ Skema Jawapan ${biEn("Marking Scheme")} ↗</a>` : ""}`
                : "";
              return `
          <div class="card stack-sm">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <div style="flex:1;min-width:240px;">
                <div class="btn-row" style="margin-bottom:0.35rem;">
                  <span class="hero-pill pill-amber">${escapeRaw(p.year)}</span>
                  <span class="sp-chip soft">${biInline(p.state)}</span>
                  <span class="sp-chip">${biInline(p.paperType)}</span>
                </div>
                <h3>${escapeHtml(p.title)}</h3>
                <p class="muted-text" style="margin-top:0.2rem;">${escapeHtml(p.desc)}</p>
              </div>
              ${p.pageUrl ? `<a href="${escapeRaw(p.pageUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-light btn-sm">Halaman Sumber ${biEn("Source")} ↗</a>` : ""}
            </div>
            ${
              files.length
                ? `<div class="stack-sm">
                     ${soalanBtns ? `<div class="btn-row">${soalanBtns}</div>` : ""}
                     ${skemaBtns ? `<div class="btn-row">${skemaBtns}</div>` : ""}
                   </div>`
                : `<div class="btn-row">${fallbackBtns}</div>`
            }
          </div>
        `;
            })
            .join("") || renderEmpty("Tiada set percubaan sepadan§§No matching trial sets", "Cuba tukar penapis tahun atau kata kunci carian negeri.§§Try changing the year filter or state search keyword.")
        }
      `;
    }

    container.innerHTML = headerHtml + bodyHtml;

    container.querySelectorAll("[data-spm-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSpmSubTab = btn.dataset.spmSub;
        renderWorkspace();
      });
    });

    if (sub === "kertas1") {
      const startExamCountdown = () => {
        clearInterval(spmTimerHandle);
        spmTimerHandle = setInterval(() => {
          if (spmExamRemainSec > 0) {
            spmExamRemainSec--;
            const t = document.getElementById("spmTimerTxt");
            if (t) t.textContent = `⏱ ${String(Math.floor(spmExamRemainSec / 60)).padStart(2, "0")}:${String(spmExamRemainSec % 60).padStart(2, "0")}`;
          } else {
            clearInterval(spmTimerHandle);
            spmTimerHandle = null;
            state.spmK1ExamSubmitted = true;
            showToast("Masa tamat! Kertas 1 telah disemak automatik.§§Time is up! Paper 1 has been automatically graded.");
            renderWorkspace();
          }
        }, 1000);
      };

      const modePracBtn = container.querySelector("#spmModePracticeBtn");
      const modeExamBtn = container.querySelector("#spmModeExamBtn");
      if (modePracBtn) modePracBtn.addEventListener("click", () => {
        clearInterval(spmTimerHandle); spmTimerHandle = null;
        state.spmK1ExamMode = false;
        renderWorkspace();
      });
      if (modeExamBtn) modeExamBtn.addEventListener("click", () => {
        state.spmK1ExamMode = true;
        if (!state.spmK1ExamSubmitted && !spmTimerHandle) startExamCountdown();
        renderWorkspace();
      });

      const subExamBtn = container.querySelector("#spmExamSubmitBtn");
      if (subExamBtn) subExamBtn.addEventListener("click", () => {
        clearInterval(spmTimerHandle); spmTimerHandle = null;
        state.spmK1ExamSubmitted = true;
        Object.assign(state.spmK1Answers, state.spmK1ExamPicks);
        persistStore(); renderSidebar(); renderWorkspace();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      const retryExamBtn = container.querySelector("#spmExamRetryBtn");
      if (retryExamBtn) retryExamBtn.addEventListener("click", () => {
        state.spmK1ExamPicks = {}; state.spmK1ExamSubmitted = false; spmExamRemainSec = 4500;
        startExamCountdown(); renderWorkspace();
      });

      const ySel = container.querySelector("#spmK1Year");
      const fSel = container.querySelector("#spmK1Form");
      if (ySel) ySel.addEventListener("change", (e) => { state.spmK1FilterYear = e.target.value; renderWorkspace(); });
      if (fSel) fSel.addEventListener("change", (e) => { state.spmK1FilterForm = e.target.value; renderWorkspace(); });
      container.querySelector("#spmResetK1").addEventListener("click", () => {
        clearInterval(spmTimerHandle); spmTimerHandle = null;
        if (state.spmK1ExamMode) {
          state.spmK1ExamPicks = {}; state.spmK1ExamSubmitted = false; spmExamRemainSec = 4500;
        } else {
          state.spmK1Answers = {}; spmTimerSec = 0; persistStore();
        }
        renderSidebar(); renderWorkspace();
      });
      container.querySelector("#spmTimerBtn").addEventListener("click", () => {
        if (spmTimerHandle) { clearInterval(spmTimerHandle); spmTimerHandle = null; }
        else if (state.spmK1ExamMode) {
          startExamCountdown();
        } else {
          spmTimerHandle = setInterval(() => {
            spmTimerSec++;
            const t = document.getElementById("spmTimerTxt");
            if (t) t.textContent = `⏱ ${String(Math.floor(spmTimerSec / 60)).padStart(2, "0")}:${String(spmTimerSec % 60).padStart(2, "0")}`;
          }, 1000);
        }
        renderWorkspace();
      });
      container.querySelectorAll(".spm-k1-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.spmK1ExamMode) {
            if (state.spmK1ExamSubmitted) return;
            state.spmK1ExamPicks[btn.dataset.sk1] = +btn.dataset.oi;
            renderWorkspace();
          } else {
            state.spmK1Answers[btn.dataset.sk1] = +btn.dataset.oi;
            persistStore();
            renderSidebar();
            renderWorkspace();
          }
        });
      });
    } else if (sub === "kertas2") {
      container.querySelector("#spmK2Sec").addEventListener("change", (e) => { state.spmK2FilterSection = e.target.value; renderWorkspace(); });
      container.querySelectorAll(".toggle-k2-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const box = document.getElementById(btn.dataset.target);
          const hid = box.classList.toggle("hidden");
          btn.innerHTML = hid
            ? `Tunjuk Skema Jawapan Rasmi ${biEn("Show Official Marking Scheme")}`
            : `Sembunyikan Skema Jawapan ${biEn("Hide Marking Scheme")}`;
        });
      });
      container.querySelectorAll("[data-k2-chk]").forEach((cb) => {
        cb.addEventListener("change", () => {
          if (cb.checked) state.spmK2Checks[cb.dataset.k2Chk] = true;
          else delete state.spmK2Checks[cb.dataset.k2Chk];
          persistStore();
          renderWorkspace();
        });
      });
    } else if (sub === "kertas3") {
      container.querySelectorAll(".toggle-k2-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const box = document.getElementById(btn.dataset.target);
          const hid = box.classList.toggle("hidden");
          btn.innerHTML = hid
            ? `Tunjuk Skema Kertas 3 ${biEn("Show Paper 3 Scheme")}`
            : `Sembunyikan Skema Kertas 3 ${biEn("Hide Paper 3 Scheme")}`;
        });
      });
      container.querySelectorAll("[data-k3-chk]").forEach((cb) => {
        cb.addEventListener("change", () => {
          if (cb.checked) state.spmK3Checks[cb.dataset.k3Chk] = true;
          else delete state.spmK3Checks[cb.dataset.k3Chk];
          persistStore();
          renderWorkspace();
        });
      });
    } else {
      const py = container.querySelector("#spmPapersYear");
      const pq = container.querySelector("#spmPapersSearch");
      if (py) py.addEventListener("change", (e) => { state.spmPapersFilterYear = e.target.value; renderWorkspace(); });
      if (pq) pq.addEventListener("input", (e) => {
        state.spmPapersQuery = e.target.value;
        renderWorkspace();
        const nextInput = container.querySelector("#spmPapersSearch");
        if (nextInput) { nextInput.focus(); nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length); }
      });
    }
  }

  /* ========================================================================
     MOD GURU (CMS PENUH + EKSPORT / IMPORT SANDARAN JSON)
     ======================================================================== */
  function renderTeacherCms() {
    document.querySelectorAll(".cms-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cmsTab === state.activeCmsTab);
    });

    const area = document.getElementById("cmsContentArea");
    const tab = state.activeCmsTab;

    if (tab === "pbd") {
      const normSchool = normalisasiKodSekolah(state.pbdFilterSchool) || DEFAULT_SCHOOL_CODE;
      state.pbdFilterSchool = normSchool;
      const isSmkm = normSchool === DEFAULT_SCHOOL_CODE;
      const schoolLabel = getSchoolLabel(normSchool);
      const schoolCls = getClassesForSchool(normSchool);
      const hasConfiguredCls = schoolCls.hasConfigured;
      const activeKelasFilter = state.pbdFilterClass === "ALL" ? "" : String(state.pbdFilterClass || "").trim().toUpperCase();
      const offlineQueueCount = readOfflinePbdQueue().length;

      const normalizedAll = (state.pbdRecords || []).map((r) => ({
        ...r,
        kodSekolah: normalisasiKodSekolah(r.kodSekolah || r.schoolCode || DEFAULT_SCHOOL_CODE),
        kelas: String(r.kelas || r.className || "").toUpperCase(),
        namaMurid: String(r.namaMurid || r.studentName || r.nama || "MURID").toUpperCase(),
        skorPeratus: Number(r.skorPeratus ?? r.overallPbdPct ?? r.skorPbd ?? 0),
        bilAmaliSelesai: Number(r.bilAmaliSelesai ?? r.amaliDone ?? 0),
        bilKlinikSelesai: Number(r.bilKlinikSelesai ?? r.clinicScore ?? 0),
        jenisAktiviti: r.jenisAktiviti || "Diagnostik PBD",
        tajukBab: r.tajukBab || "Keseluruhan 13 Bab",
        tahapPenguasaan: r.tahapPenguasaan || r.pbdBand || (KSSM ? KSSM.getPbdBand(Number(r.skorPeratus ?? r.overallPbdPct ?? 0)).band : "TP1 - TP2")
      }));

      const schoolRecords = normalizedAll.filter((r) => r.kodSekolah === normSchool);
      const filteredRecords = schoolRecords.filter((r) => {
        if (activeKelasFilter) {
          if (hasConfiguredCls && r.kelas !== activeKelasFilter) return false;
          if (!hasConfiguredCls && !r.kelas.includes(activeKelasFilter)) return false;
        }
        const s = r.skorPeratus;
        if (state.pbdFilterTp === "LOW" && s > 39) return false;
        if (state.pbdFilterTp === "MID" && (s < 40 || s > 69)) return false;
        if (state.pbdFilterTp === "HIGH" && s < 70) return false;
        return true;
      });

      const totalRec = filteredRecords.length;
      const lowCnt = filteredRecords.filter((r) => r.skorPeratus <= 39).length;
      const midCnt = filteredRecords.filter((r) => r.skorPeratus >= 40 && r.skorPeratus <= 69).length;
      const highCnt = filteredRecords.filter((r) => r.skorPeratus >= 70).length;
      const pctOf = (n) => (totalRec > 0 ? Math.round((n / totalRec) * 100) : 0);

      const baseLink = `${window.location.origin}${window.location.pathname}`;
      const shareUrl = `${baseLink}?school=${encodeURIComponent(normSchool)}`;

      const classFilterFieldHtml = hasConfiguredCls
        ? `<select id="cmsPbdClassSel" class="select-field">
            <option value="" ${!activeKelasFilter ? "selected" : ""}>Semua Kelas (${schoolRecords.length})</option>
            ${schoolCls.t4.length ? `<optgroup label="Tingkatan 4 (${escapeRaw(normSchool)})">${schoolCls.t4.map((c) => `<option value="${escapeRaw(c)}" ${activeKelasFilter === c ? "selected" : ""}>${escapeRaw(c)}</option>`).join("")}</optgroup>` : ""}
            ${schoolCls.t5.length ? `<optgroup label="Tingkatan 5 (${escapeRaw(normSchool)})">${schoolCls.t5.map((c) => `<option value="${escapeRaw(c)}" ${activeKelasFilter === c ? "selected" : ""}>${escapeRaw(c)}</option>`).join("")}</optgroup>` : ""}
          </select>`
        : `<input id="cmsPbdClassText" type="text" class="input-field auto-upper" value="${escapeRaw(activeKelasFilter)}" placeholder="Semua Kelas / taip nama kelas..." />`;

      area.innerHTML = `
        <div class="card stack-md">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <span class="hero-pill pill-lime">🏫 ${escapeRaw(schoolLabel)} &bull; ${escapeRaw(normSchool)}</span>
              ${offlineQueueCount > 0 ? `<span class="hero-pill pill-amber">📥 ${offlineQueueCount} ${biPair("Giliran Luar Talian", "Offline Queue", true)}</span>` : ""}
              <h3 style="margin-top:0.35rem;">📊 ${biPair("8. Pemantauan PBD Murid (TP1 – TP6)", "8. Student PBD Monitor (TP1 – TP6)")}</h3>
              <p class="muted-text" style="font-size:0.84rem;margin:0.2rem 0 0;">${biPair(
                "Muat data PBD secara langsung daripada Google Sheets Panitia mengikut Kod Sekolah & Kelas, pantau taburan TP1–TP6, serta eksport CSV atau cetak pelaporan kelas untuk sistem idMe.",
                "Fetch live student PBD records from Panitia Google Sheets by School Code & Class, track TP1–TP6 distribution, and export CSV or print class reports for idMe."
              )}</p>
            </div>
            <div class="btn-row">
              <button type="button" id="cmsCopySchoolUrlBtn" class="btn btn-light btn-sm" title="${escapeRaw(shareUrl)}">🔗 ${biPair(`Salin Pautan (?school=${normSchool})`, `Copy Link (?school=${normSchool})`, true)}</button>
              ${offlineQueueCount > 0 ? `<button type="button" id="cmsFlushQueueBtn" class="btn btn-brand btn-sm">☁️ ${biPair(`Segerak Giliran (${offlineQueueCount})`, `Flush Queue (${offlineQueueCount})`, true)}</button>` : ""}
            </div>
          </div>

          <div class="pbd-filter-panel">
            <div class="grid-3">
              <div>
                <label for="cmsPbdSchoolInput"><small><strong>🏫 ${biPair("Kod Sekolah", "School Code", true)}</strong></small></label>
                <div class="school-code-input-row">
                  <input id="cmsPbdSchoolInput" type="text" class="input-field" value="${escapeRaw(normSchool)}" placeholder="WEE1015" />
                  <button type="button" id="cmsPbdResetSmkmBtn" class="btn btn-light btn-sm" title="Tetapkan lalai SMK Mutiara (WEE1015)">WEE1015</button>
                </div>
                <small id="cmsPbdSchoolLabel" class="school-hint-text">✓ ${escapeRaw(normSchool)} — ${escapeRaw(schoolLabel)}</small>
              </div>
              <div>
                <label><small><strong>🏷️ ${biPair("Penapis Kelas", "Class Filter", true)}</strong></small></label>
                ${classFilterFieldHtml}
              </div>
              <div>
                <label for="cmsPbdTpSel"><small><strong>🎯 ${biPair("Tapis Kategori TP", "Filter TP Category", true)}</strong></small></label>
                <select id="cmsPbdTpSel" class="select-field">
                  <option value="ALL" ${state.pbdFilterTp === "ALL" ? "selected" : ""}>Semua TP / All Levels</option>
                  <option value="LOW" ${state.pbdFilterTp === "LOW" ? "selected" : ""}>TP1 – TP2 (0% – 39% • Pemulihan)</option>
                  <option value="MID" ${state.pbdFilterTp === "MID" ? "selected" : ""}>TP3 – TP4 (40% – 69% • Pengukuhan)</option>
                  <option value="HIGH" ${state.pbdFilterTp === "HIGH" ? "selected" : ""}>TP5 – TP6 (70% – 100% • Pengayaan)</option>
                </select>
              </div>
            </div>

            <div class="btn-row" style="margin-top:0.75rem;justify-content:space-between;flex-wrap:wrap;">
              <div class="btn-row">
                <button type="button" id="cmsPbdFetchBtn" class="btn btn-brand">🔄 ${biPair("Muat Data PBD", "Load PBD Data", true)}</button>
                <button type="button" id="cmsRecordCurrentStudentBtn" class="btn btn-light btn-sm">+ ${biPair("Segerak Sesi Semasa", "Sync Current Session", true)}</button>
              </div>
              <div class="btn-row">
                <button type="button" id="cmsPbdExportCsvBtn" class="btn btn-lime btn-sm">📊 ${biPair("Muat Turun Rekod PBD (CSV)", "Download PBD Records (CSV)", true)}</button>
                <button type="button" id="cmsPbdPrintBtn" class="btn btn-light btn-sm">🖨️ ${biPair("Cetak Pelaporan PBD Kelas", "Print Class PBD Report", true)}</button>
              </div>
            </div>

            <!-- Pengurusan Input Kelas Oleh Guru (Tambah / Padam Kelas Bagi Kod Sekolah Aktif) -->
            <details id="cmsClassManagerDetails" class="teacher-class-mgr" ${state.pbdClassMgrOpen ? "open" : ""}>
              <summary class="tcm-summary">
                <span>✏️ <strong>${biPair(`Urus & Tambah Kelas Guru (${normSchool})`, `Manage & Add Classes (${normSchool})`, true)}</strong></span>
                <span class="sp-chip soft">T4: ${schoolCls.t4.length} &bull; T5: ${schoolCls.t5.length}</span>
              </summary>
              <div class="tcm-body stack-sm">
                <div class="tcm-add-row">
                  <select id="cmsNewClassForm" class="select-field" style="width:auto;min-width:140px;">
                    <option value="t4">Tingkatan 4</option>
                    <option value="t5">Tingkatan 5</option>
                  </select>
                  <input id="cmsNewClassInput" type="text" class="input-field auto-upper" placeholder="Taip nama kelas baharu (cth: 4 MUTIARA / 5 SAINS 1)..." />
                  <button type="button" id="cmsAddClassBtn" class="btn btn-lime btn-sm">+ ${biPair("Tambah Kelas", "Add Class", true)}</button>
                  ${isSmkm ? `<button type="button" id="cmsResetClassesInlineBtn" class="btn btn-light btn-sm" title="Pulih senarai lalai WEE1015">↺ ${biPair("Lalai", "Reset", true)}</button>` : ""}
                </div>
                <div class="tcm-groups">
                  <div>
                    <small class="micro-label">TINGKATAN 4 (${schoolCls.t4.length})</small>
                    <div class="tcm-chip-wrap">
                      ${
                        schoolCls.t4.length
                          ? schoolCls.t4.map((c) => `<span class="tcm-chip"><span>${escapeRaw(c)}</span><button type="button" class="tcm-del-btn" data-del-cls-form="t4" data-del-cls-name="${escapeRaw(c)}" aria-label="Padam ${escapeRaw(c)}">✕</button></span>`).join("")
                          : `<span class="muted-text" style="font-size:0.78rem;">Tiada kelas T4 ditambah.</span>`
                      }
                    </div>
                  </div>
                  <div>
                    <small class="micro-label">TINGKATAN 5 (${schoolCls.t5.length})</small>
                    <div class="tcm-chip-wrap">
                      ${
                        schoolCls.t5.length
                          ? schoolCls.t5.map((c) => `<span class="tcm-chip"><span>${escapeRaw(c)}</span><button type="button" class="tcm-del-btn" data-del-cls-form="t5" data-del-cls-name="${escapeRaw(c)}" aria-label="Padam ${escapeRaw(c)}">✕</button></span>`).join("")
                          : `<span class="muted-text" style="font-size:0.78rem;">Tiada kelas T5 ditambah.</span>`
                      }
                    </div>
                  </div>
                </div>
              </div>
            </details>
          </div>

          <!-- Kad Statistik Ringkasan TP -->
          <div class="pbd-summary-cards">
            <div class="pbd-stat-card stat-low">
              <div class="psc-top"><span class="tp-pill tp-badge-low">TP1 – TP2</span><span class="psc-pct">${pctOf(lowCnt)}%</span></div>
              <strong>${lowCnt} ${biPair("Murid", "Students", true)}</strong>
              <small>${biPair("Pemulihan / Intervensi Klinik Asas (0% – 39%)", "Remedial / Basic Clinic Intervention (0% – 39%)", true)}</small>
            </div>
            <div class="pbd-stat-card stat-mid">
              <div class="psc-top"><span class="tp-pill tp-badge-mid">TP3 – TP4</span><span class="psc-pct">${pctOf(midCnt)}%</span></div>
              <strong>${midCnt} ${biPair("Murid", "Students", true)}</strong>
              <small>${biPair("Pengukuhan & Aplikasi (40% – 69%)", "Reinforcement & Application (40% – 69%)", true)}</small>
            </div>
            <div class="pbd-stat-card stat-high">
              <div class="psc-top"><span class="tp-pill tp-badge-high">TP5 – TP6</span><span class="psc-pct">${pctOf(highCnt)}%</span></div>
              <strong>${highCnt} ${biPair("Murid", "Students", true)}</strong>
              <small>${biPair("Pengayaan & KBAT SPM (70% – 100%)", "Enrichment & SPM HOTS (70% – 100%)", true)}</small>
            </div>
          </div>

          <!-- Jadual Rekod Murid -->
          <div class="note-table-wrap">
            <table class="note-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>${biPair("Nama Murid", "Student Name")}</th>
                  <th>${biPair("Kelas", "Class")}</th>
                  <th>${biPair("Bab / Aktiviti Terkini", "Latest Chapter / Activity")}</th>
                  <th>${biPair("Skor (%)", "Score (%)")}</th>
                  <th>${biPair("Bilangan Amali", "Labs Done")}</th>
                  <th>${biPair("Tahap Penguasaan", "Mastery Level")}</th>
                </tr>
              </thead>
              <tbody>
                ${
                  filteredRecords.length
                    ? filteredRecords
                        .map((r, i) => {
                          const pbd = KSSM ? KSSM.getPbdBand(r.skorPeratus) : { band: r.tahapPenguasaan, badgeClass: "tp-badge-low" };
                          const actTxt = [r.jenisAktiviti, r.tajukBab].filter(Boolean).join(" — ");
                          return `
                            <tr>
                              <td>${i + 1}</td>
                              <td><strong>${escapeRaw(r.namaMurid)}</strong></td>
                              <td><span class="sp-chip soft">${escapeRaw(r.kelas || "—")}</span></td>
                              <td>${escapeRaw(actTxt)}</td>
                              <td><strong>${r.skorPeratus}%</strong></td>
                              <td><strong>${r.bilAmaliSelesai}/46</strong></td>
                              <td><span class="tp-pill ${pbd.badgeClass}">${escapeRaw(r.tahapPenguasaan || pbd.band)}</span></td>
                            </tr>`;
                        })
                        .join("")
                    : `<tr><td colspan="7" style="text-align:center;padding:1.5rem;" class="muted-text">${biPair(
                        `Tiada rekod murid bagi Kod Sekolah ${normSchool}${activeKelasFilter ? ` • Kelas ${activeKelasFilter}` : ""}. Klik "Muat Data PBD" untuk mengambil rekod daripada Google Sheets.`,
                        `No student records for School Code ${normSchool}${activeKelasFilter ? ` • Class ${activeKelasFilter}` : ""}. Click "Load PBD Data" to fetch from Google Sheets.`
                      )}</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </div>
      `;

      const schoolInp = area.querySelector("#cmsPbdSchoolInput");
      const schoolLblEl = area.querySelector("#cmsPbdSchoolLabel");
      if (schoolInp) {
        schoolInp.addEventListener("input", () => {
          const n = normalisasiKodSekolah(schoolInp.value) || DEFAULT_SCHOOL_CODE;
          if (schoolLblEl) schoolLblEl.textContent = `✓ ${n} — ${getSchoolLabel(n)}`;
        });
        schoolInp.addEventListener("change", () => {
          const n = normalisasiKodSekolah(schoolInp.value) || DEFAULT_SCHOOL_CODE;
          if (n !== state.pbdFilterSchool) {
            state.pbdFilterSchool = n;
            state.pbdFilterClass = "ALL";
            persistStore();
            renderTeacherCms();
          }
        });
      }
      area.querySelector("#cmsPbdResetSmkmBtn").addEventListener("click", () => {
        state.pbdFilterSchool = DEFAULT_SCHOOL_CODE;
        state.pbdFilterClass = "ALL";
        persistStore();
        renderTeacherCms();
      });
      const classSel = area.querySelector("#cmsPbdClassSel");
      if (classSel) {
        classSel.addEventListener("change", (e) => {
          state.pbdFilterClass = e.target.value || "ALL";
          renderTeacherCms();
        });
      }
      const classTxt = area.querySelector("#cmsPbdClassText");
      if (classTxt) {
        classTxt.addEventListener("change", (e) => {
          const v = e.target.value.trim().toUpperCase();
          state.pbdFilterClass = v || "ALL";
          renderTeacherCms();
        });
      }
      area.querySelector("#cmsPbdTpSel").addEventListener("change", (e) => {
        state.pbdFilterTp = e.target.value;
        renderTeacherCms();
      });
      area.querySelector("#cmsCopySchoolUrlBtn").addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(
            () => showToast(`Pautan disalin: ?school=${normSchool}§§Link copied: ?school=${normSchool}`),
            () => showToast(shareUrl)
          );
        } else {
          showToast(shareUrl);
        }
      });
      const flushBtn = area.querySelector("#cmsFlushQueueBtn");
      if (flushBtn) {
        flushBtn.addEventListener("click", async () => {
          await flushPbdOfflineQueue(true);
          renderTeacherCms();
        });
      }
      area.querySelector("#cmsRecordCurrentStudentBtn").addEventListener("click", async () => {
        if (!state.studentProfile?.name) {
          state.studentProfile = {
            schoolCode: normalisasiKodSekolah(schoolInp.value) || DEFAULT_SCHOOL_CODE,
            className: activeKelasFilter || schoolCls.t4[0] || schoolCls.t5[0] || "4 AL-BUKHARI",
            name: "MURID CONTOH"
          };
        }
        await autoSyncPbdActivity({ idAktiviti: "DIAGNOSTIK_PBD", jenisAktiviti: "Diagnostik PBD", tajukBab: "Ringkasan 13 Bab KSSM" });
        renderTeacherCms();
      });

      // Kawalan Pengurusan Kelas Oleh Guru di Tab 8
      const clsMgrDet = area.querySelector("#cmsClassManagerDetails");
      if (clsMgrDet) {
        clsMgrDet.addEventListener("toggle", () => {
          state.pbdClassMgrOpen = clsMgrDet.open;
        });
      }
      const newClsInp = area.querySelector("#cmsNewClassInput");
      const newClsForm = area.querySelector("#cmsNewClassForm");
      const doAddClass = () => {
        const clsName = String(newClsInp ? newClsInp.value : "").trim().toUpperCase();
        const fKey = newClsForm && newClsForm.value === "t5" ? "t5" : "t4";
        if (!clsName) {
          showToast("Sila taip nama kelas baharu terlebih dahulu.§§Please type a class name first.", "error");
          if (newClsInp) newClsInp.focus();
          return;
        }
        const cur = getClassesForSchool(normSchool);
        const updated = { t4: [...cur.t4], t5: [...cur.t5] };
        if (!updated[fKey].includes(clsName)) updated[fKey].push(clsName);
        saveClassesForSchool(normSchool, updated);
        state.pbdClassMgrOpen = true;
        renderTeacherCms();
        showToast(`Kelas "${clsName}" ditambah bagi ${normSchool}!§§Class "${clsName}" added for ${normSchool}!`);
      };
      const addClsBtn = area.querySelector("#cmsAddClassBtn");
      if (addClsBtn) addClsBtn.addEventListener("click", doAddClass);
      if (newClsInp) {
        newClsInp.addEventListener("input", () => { newClsInp.value = newClsInp.value.toUpperCase(); });
        newClsInp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); doAddClass(); } });
      }
      area.querySelectorAll(".tcm-del-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const fKey = b.dataset.delClsForm === "t5" ? "t5" : "t4";
          const targetName = b.dataset.delClsName;
          const cur = getClassesForSchool(normSchool);
          const updated = {
            t4: fKey === "t4" ? cur.t4.filter((x) => x !== targetName) : [...cur.t4],
            t5: fKey === "t5" ? cur.t5.filter((x) => x !== targetName) : [...cur.t5]
          };
          saveClassesForSchool(normSchool, updated);
          if (state.pbdFilterClass === targetName) state.pbdFilterClass = "ALL";
          state.pbdClassMgrOpen = true;
          renderTeacherCms();
          showToast(`Kelas "${targetName}" dipadam.§§Class "${targetName}" removed.`);
        });
      });
      const resetClsInlineBtn = area.querySelector("#cmsResetClassesInlineBtn");
      if (resetClsInlineBtn) {
        resetClsInlineBtn.addEventListener("click", () => {
          saveClassesForSchool(DEFAULT_SCHOOL_CODE, { t4: [...DEFAULT_SMKM_CLASSES.t4], t5: [...DEFAULT_SMKM_CLASSES.t5] });
          state.pbdClassMgrOpen = true;
          renderTeacherCms();
          showToast("Senarai kelas lalai WEE1015 dipulihkan!§§Default WEE1015 classes restored!");
        });
      }

      area.querySelector("#cmsPbdFetchBtn").addEventListener("click", async () => {
        const normalized = normalisasiKodSekolah(schoolInp.value) || DEFAULT_SCHOOL_CODE;
        state.pbdFilterSchool = normalized;
        schoolInp.value = normalized;
        const curKelas = classSel
          ? classSel.value.trim().toUpperCase()
          : classTxt
            ? classTxt.value.trim().toUpperCase()
            : "";
        state.pbdFilterClass = curKelas || "ALL";
        persistStore();

        const endpoint = getActiveGasUrl();
        const sep = endpoint.includes("?") ? "&" : "?";
        const getUrl = `${endpoint}${sep}kodSekolah=${encodeURIComponent(normalized)}&kelas=${encodeURIComponent(curKelas)}`;

        try {
          const resp = await fetch(getUrl, { method: "GET" });
          if (resp.ok) {
            const data = await resp.json();
            const incoming = Array.isArray(data)
              ? data
              : Array.isArray(data?.data)
                ? data.data
                : Array.isArray(data?.records)
                  ? data.records
                  : [];
            incoming.forEach((rec) => {
              const recCode = normalisasiKodSekolah(rec.kodSekolah || rec.schoolCode || normalized);
              if (recCode !== normalized) return;
              upsertLocalPbdRecord({
                kodSekolah: recCode,
                namaSekolah: rec.namaSekolah || getSchoolLabel(recCode),
                kelas: String(rec.kelas || rec.className || "").toUpperCase(),
                namaMurid: String(rec.namaMurid || rec.studentName || rec.nama || "MURID").toUpperCase(),
                idAktiviti: rec.idAktiviti || "GOOGLE_SHEETS",
                jenisAktiviti: rec.jenisAktiviti || "Rekod PBD",
                tajukBab: rec.tajukBab || rec.aktiviti || "KSSM Kimia",
                skorPeratus: Number(rec.skorPeratus ?? rec.overallPbdPct ?? rec.skorPbd ?? 0),
                tahapPenguasaan: rec.tahapPenguasaan || rec.pbdBand || "",
                bilAmaliSelesai: Number(rec.bilAmaliSelesai ?? rec.amaliDone ?? 0),
                bilKlinikSelesai: Number(rec.bilKlinikSelesai ?? rec.clinicScore ?? 0),
                updatedAt: rec.updatedAt || rec.timestamp || new Date().toISOString()
              });
            });
            showToast(`☁️ Data PBD (${normalized}) dimuat turun (${incoming.length} rekod awan)§§☁️ Loaded PBD data (${normalized}: ${incoming.length} cloud records)`);
          } else {
            showToast(`Memaparkan rekod setempat bagi ${normalized} (HTTP ${resp.status}).§§Showing local records for ${normalized}.`, "error");
          }
        } catch (_) {
          showToast(`Memaparkan rekod setempat bagi ${normalized} (tiada sambungan awan).§§Showing local records for ${normalized}.`);
        }
        renderTeacherCms();
      });

      area.querySelector("#cmsPbdExportCsvBtn").addEventListener("click", () => {
        const csvLines = [
          `"PELAPORAN PEMANTAUAN PBD MURID (idMe) — ${schoolLabel} (${normSchool})"`,
          `"Kelas","${activeKelasFilter || "Semua Kelas"}","TP1-TP2","${lowCnt} (${pctOf(lowCnt)}%)","TP3-TP4","${midCnt} (${pctOf(midCnt)}%)","TP5-TP6","${highCnt} (${pctOf(highCnt)}%)"`,
          `"Bil","Nama Murid","Kelas","Kod Sekolah","Bab / Aktiviti Terkini","Skor (%)","Bilangan Amali","Tahap Penguasaan"`
        ];
        filteredRecords.forEach((r, i) => {
          const pbd = KSSM ? KSSM.getPbdBand(r.skorPeratus) : { band: r.tahapPenguasaan };
          const actTxt = [r.jenisAktiviti, r.tajukBab].filter(Boolean).join(" — ");
          csvLines.push([
            i + 1,
            `"${String(r.namaMurid).replace(/"/g, '""')}"`,
            `"${String(r.kelas || "").replace(/"/g, '""')}"`,
            `"${r.kodSekolah}"`,
            `"${String(actTxt).replace(/"/g, '""')}"`,
            `"${r.skorPeratus}%"`,
            `"${r.bilAmaliSelesai}/46"`,
            `"${r.tahapPenguasaan || pbd.band}"`
          ].join(","));
        });
        const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `rekod-pbd-murid-${normSchool.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        showToast(`Rekod PBD (CSV) bagi ${normSchool} berjaya dimuat turun!§§PBD CSV for ${normSchool} downloaded!`);
      });

      area.querySelector("#cmsPbdPrintBtn").addEventListener("click", () => {
        if (!KSSM || typeof KSSM.openClassPbdPrintReport !== "function") return;
        const okPrint = KSSM.openClassPbdPrintReport({
          kodSekolah: normSchool,
          namaSekolah: schoolLabel,
          kelasLabel: activeKelasFilter || "Semua Kelas",
          records: filteredRecords
        });
        if (!okPrint) showToast("Sila benarkan pop-up untuk mencetak Pelaporan PBD Kelas.§§Please allow pop-ups to print Class PBD Report.", "error");
      });
      return;
    }

    if (tab === "dskp") {
      const selChId = state.cmsDskpChapterId || state.selectedChapterId || "T4-B1";
      const chObj = getChapterById(selChId);
      const chOptsDskp = CHAPTERS.map((c) => `<option value="${c.id}" ${c.id === selChId ? "selected" : ""}>T${c.form} Bab ${c.code} — ${biAttr(c.title)}</option>`).join("");
      const dskpObj = KSSM?.DEFAULT_DSKP?.[selChId] || { skList: [] };
      const curNote = state.dskpTeacherNotes?.[selChId] || "";
      const curCustomSps = Array.isArray(state.dskpCustomSps?.[selChId]) ? state.dskpCustomSps[selChId] : [];

      area.innerHTML = `
        <div class="card stack-md">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <span class="sp-chip">${biPair("PENJAJARAN KURIKULUM KSSM", "KSSM CURRICULUM ALIGNMENT", true)}</span>
              <h3 style="margin-top:0.3rem;">📘 ${biPair("Pengurusan DSKP (SK & SP) & Nota SP Guru", "DSKP (CS & LS) & Teacher SP Notes Manager")}</h3>
            </div>
            <div style="min-width:260px;">
              <select id="cmsDskpChSel" class="select-field">${chOptsDskp}</select>
            </div>
          </div>

          <div class="stack-sm">
            <label for="cmsDskpNoteInput"><small><strong>📝 ${biPair(`Nota / Catatan SP Guru bagi T${chObj.form} Bab ${chObj.code}`, `Teacher SP Notes for F${chObj.form} Ch ${chObj.code}`, true)}</strong></small></label>
            <textarea id="cmsDskpNoteInput" class="textarea-field" rows="3" placeholder="Contoh: Fokus SPM Kertas 2 pada SP 3.3.2 & 3.4.3 — pastikan murid kuasai kaedah silang dan persamaan kimia seimbang.">${escapeRaw(curNote)}</textarea>
            <div class="btn-row">
              <button id="cmsSaveDskpNoteBtn" class="btn btn-brand" type="button">💾 ${biPair("Simpan Nota SP Bab Ini", "Save Chapter SP Note", true)}</button>
              ${curNote ? `<button id="cmsClearDskpNoteBtn" class="btn btn-light btn-sm" type="button">✕ ${biPair("Kosongkan Nota", "Clear Note", true)}</button>` : ""}
            </div>
          </div>

          <div class="info-tile stack-sm">
            <strong class="label">➕ ${biPair("Tambah Standard Pembelajaran (SP) Tambahan / Fokus Panitia", "Add Custom Learning Standard / Panel Focus", true)}</strong>
            <div class="grid-2">
              <input id="cmsAddSpCode" type="text" class="input-field" placeholder="Kod SP (cth: 1.3.4 / Fokus Panitia)" />
              <input id="cmsAddSpText" type="text" class="input-field" placeholder="Pernyataan SP (guna §§ untuk BM§§EN)..." />
            </div>
            <div><button id="cmsAddSpBtn" class="btn btn-lime btn-sm" type="button">+ ${biPair("Tambah SP Tambahan", "Add Custom SP", true)}</button></div>
            ${
              curCustomSps.length
                ? `<div class="cms-list" style="margin-top:0.5rem;">
                    ${curCustomSps
                      .map(
                        (sp) => `
                      <div class="cms-row">
                        <div><span class="dskp-sp-code" style="margin-right:0.4rem;">SP ${escapeRaw(sp.code)}</span><span>${escapeHtml(sp.text)}</span></div>
                        <button type="button" data-del-sp="${sp.id}" class="btn btn-danger btn-sm cms-del-sp-btn">${biPair("Padam", "Delete", true)}</button>
                      </div>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>

          <div class="stack-sm">
            <strong class="micro-label">${biPair(`RUJUKAN RASMI DSKP BAB ${chObj.code} (${dskpObj.skList.length} SK)`, `OFFICIAL DSKP REFERENCE CH ${chObj.code} (${dskpObj.skList.length} CS)`, true)}</strong>
            <div class="dskp-sk-grid">
              ${dskpObj.skList
                .map(
                  (sk) => `
                <div class="dskp-sk-item">
                  <div class="dskp-sk-head"><span class="dskp-sk-code">SK ${escapeRaw(sk.code)}</span><strong>${escapeHtml(sk.title)}</strong></div>
                  <ul class="dskp-sp-list">
                    ${sk.sps.map((sp) => `<li><span class="dskp-sp-code">SP ${escapeRaw(sp.code)}</span><span>${escapeHtml(sp.text)}</span></li>`).join("")}
                  </ul>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;

      area.querySelector("#cmsDskpChSel").addEventListener("change", (e) => {
        state.cmsDskpChapterId = e.target.value;
        renderTeacherCms();
      });
      area.querySelector("#cmsSaveDskpNoteBtn").addEventListener("click", () => {
        const val = area.querySelector("#cmsDskpNoteInput").value.trim();
        if (val) state.dskpTeacherNotes[selChId] = val;
        else delete state.dskpTeacherNotes[selChId];
        persistStore();
        renderTeacherCms();
        showToast("Nota SP guru berjaya disimpan!§§Teacher SP note saved!");
      });
      const clearBtn = area.querySelector("#cmsClearDskpNoteBtn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          delete state.dskpTeacherNotes[selChId];
          persistStore();
          renderTeacherCms();
          showToast("Nota SP dikosongkan.§§SP note cleared.");
        });
      }
      area.querySelector("#cmsAddSpBtn").addEventListener("click", () => {
        const code = area.querySelector("#cmsAddSpCode").value.trim();
        const text = area.querySelector("#cmsAddSpText").value.trim();
        if (!code || !text) return showToast("Sila isi Kod SP dan pernyataan SP.§§Please enter SP code and statement.", "error");
        if (!Array.isArray(state.dskpCustomSps[selChId])) state.dskpCustomSps[selChId] = [];
        state.dskpCustomSps[selChId].push({ id: "sp_" + Date.now(), code, text });
        persistStore();
        renderTeacherCms();
        showToast("SP tambahan berjaya direkodkan!§§Custom SP added!");
      });
      area.querySelectorAll(".cms-del-sp-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.dataset.delSp;
          state.dskpCustomSps[selChId] = (state.dskpCustomSps[selChId] || []).filter((x) => x.id !== id);
          persistStore();
          renderTeacherCms();
          showToast("SP tambahan dipadam.§§Custom SP deleted.");
        });
      });
      return;
    }

    if (tab === "settings") {
      const s = state.settings;
      const panSummary = KSSM ? KSSM.buildPanitiaSummaryData(state, CHAPTERS, SPM_BANK) : null;
      const evDoneAmali = panSummary ? panSummary.diag.doneAmali : 0;
      const evTotalAmali = panSummary ? panSummary.diag.totalAmali : state.amali.length;
      const evReadyCh = panSummary ? panSummary.chapterEvidence.filter((r) => r.uploadStatus === "Lengkap").length : 0;
      const evPbdBand = panSummary ? panSummary.pbdOverall.band : "TP1 - TP2";
      const evPbdPct = panSummary ? (panSummary.diag.overallPbdPct != null ? panSummary.diag.overallPbdPct : panSummary.diag.overallMastery) : 0;

      area.innerHTML = `
        <div class="card stack-md panitia-evidence-card">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <span class="hero-pill pill-lime">${biPair("EVIDEN FAIL PANITIA • SMK MUTIARA, LABUAN", "PANEL EVIDENCE FILE • SMK MUTIARA, LABUAN", true)}</span>
              <h3 style="margin-top:0.35rem;">📂 ${biPair("Laporan Eviden Panitia Kimia", "Chemistry Panel Evidence Report")}</h3>
              <p class="muted-text" style="margin-top:0.2rem;font-size:0.86rem;">${biPair(
                "Jana ringkasan liputan 46 Amali Wajib, status muat naik bahan kesemua 13 bab dan pecahan pencapaian diagnostik PBD (TP1–TP6) dalam format CSV (Excel) atau Cetakan PDF rasmi berlogo sekolah.",
                "Generate coverage summary of all 46 Compulsory Labs, material upload status for all 13 chapters and PBD (TP1–TP6) diagnostic breakdown in CSV or official school-logo PDF/Print view."
              )}</p>
            </div>
          </div>

          <div class="panitia-kpi-strip">
            <div class="pkpi">
              <small>${biPair("Liputan Amali Wajib", "Compulsory Labs Coverage")}</small>
              <strong>${evDoneAmali} / ${evTotalAmali}</strong>
            </div>
            <div class="pkpi">
              <small>${biPair("Status Bahan 13 Bab", "13-Chapter Materials")}</small>
              <strong>${evReadyCh} / ${CHAPTERS.length} ${biPair("Lengkap", "Complete", true)}</strong>
            </div>
            <div class="pkpi">
              <small>${biPair("Anggaran PBD Semasa", "Current PBD Estimate")}</small>
              <strong>${evPbdBand} (${evPbdPct}%)</strong>
            </div>
          </div>

          <div class="btn-row">
            <button id="exportPanitiaCsvBtn" class="btn btn-brand" type="button">📊 ${biPair("Muat Turun Laporan Kemajuan (CSV)", "Download Progress Report (CSV)", true)}</button>
            <button id="printPanitiaReportBtn" class="btn btn-lime" type="button">🖨️ ${biPair("Cetak Ringkasan Fail Panitia (PDF / Print View)", "Print Panel Evidence Summary (PDF / Print View)", true)}</button>
          </div>
        </div>

        <div class="card stack-md" style="max-width:780px;">
          <div>
            <span class="sp-chip">${biPair("KONFIGURASI GOOGLE SHEETS & KELAS WEE1015", "GOOGLE SHEETS & WEE1015 CLASSES CONFIG", true)}</span>
            <h3 style="margin-top:0.35rem;">☁️ ${biPair("Sambungan Web App Google Apps Script & Senarai Kelas SMK Mutiara", "Google Apps Script Web App & SMK Mutiara Class List")}</h3>
          </div>
          <div class="stack-sm">
            <div>
              <label for="setPbdSyncUrl"><small><strong>🔗 ${biPair("URL Web App Google Apps Script (POST & GET PBD)", "Google Apps Script Web App URL (POST & GET PBD)", true)}</strong></small></label>
              <input id="setPbdSyncUrl" type="url" value="${escapeRaw(getActiveGasUrl())}" class="input-field" placeholder="${escapeRaw(DEFAULT_GAS_WEBAPP_URL)}" />
            </div>
            <div>
              <label for="setClassesT4"><small><strong>🏫 ${biPair("Senarai Kelas Tingkatan 4 (WEE1015) — dipisahkan dengan koma", "Form 4 Class List (WEE1015) — comma separated", true)}</strong></small></label>
              <textarea id="setClassesT4" class="textarea-field" rows="2">${escapeRaw(getSmkmClasses().t4.join(", "))}</textarea>
            </div>
            <div>
              <label for="setClassesT5"><small><strong>🏫 ${biPair("Senarai Kelas Tingkatan 5 (WEE1015) — dipisahkan dengan koma", "Form 5 Class List (WEE1015) — comma separated", true)}</strong></small></label>
              <textarea id="setClassesT5" class="textarea-field" rows="2">${escapeRaw(getSmkmClasses().t5.join(", "))}</textarea>
            </div>
          </div>
          <div class="btn-row">
            <button id="saveSchoolSyncSettingsBtn" class="btn btn-brand" type="button">💾 ${biPair("Simpan Tetapan Sekolah & Awan", "Save School & Cloud Settings", true)}</button>
            <button id="resetSmkmClassesBtn" class="btn btn-light btn-sm" type="button">↺ ${biPair("Pulih URL & Kelas Lalai WEE1015", "Restore Default WEE1015 URL & Classes", true)}</button>
          </div>
        </div>

        <div class="card stack-md" style="max-width:780px;">
          <h3>Tetapan Tema, Antara Muka &amp; Sandaran Data<span class="bi-en">Theme, Interface &amp; Data Backup Settings</span></h3>
          <div class="stack-sm">
            <div><small><strong>Tajuk Portal ${biEn("Portal Title")}</strong></small><input id="setTitle" type="text" value="${escapeRaw(s.siteTitle)}" class="input-field" /></div>
            <div><small><strong>Subtajuk Portal ${biEn("Portal Subtitle")}</strong></small><input id="setSub" type="text" value="${escapeRaw(s.siteSubtitle)}" class="input-field" /></div>
            <div class="grid-2">
              <div>
                <small><strong>Warna Tema ${biEn("Theme Colour")}</strong></small>
                <select id="setColor" class="select-field">
                  <option value="blue" ${s.themeColor === "blue" ? "selected" : ""}>Biru Nilam &amp; Zamrud / Quantum Cyan (Lalai)</option>
                  <option value="emerald" ${s.themeColor === "emerald" ? "selected" : ""}>Hijau Zamrud Saintifik / Bio Emerald</option>
                  <option value="purple" ${s.themeColor === "purple" ? "selected" : ""}>Ungu Penunjuk / Purple Plasma</option>
                  <option value="rose" ${s.themeColor === "rose" ? "selected" : ""}>Merah Ros / Rose Indicator</option>
                  <option value="amber" ${s.themeColor === "amber" ? "selected" : ""}>Ambar Senja / Amber Photon</option>
                  <option value="sepia" ${s.themeColor === "sepia" ? "selected" : ""}>Kertas Buku Teks / Lab Paper (Sepia)</option>
                </select>
              </div>
              <div>
                <small><strong>Saiz Fon ${biEn("Font Size")}</strong></small>
                <select id="setFont" class="select-field">
                  <option value="sm" ${s.fontSize === "sm" ? "selected" : ""}>Kecil / Small</option>
                  <option value="md" ${s.fontSize === "md" ? "selected" : ""}>Sederhana / Medium</option>
                  <option value="lg" ${s.fontSize === "lg" ? "selected" : ""}>Besar / Large</option>
                </select>
              </div>
            </div>
          </div>
          <div class="btn-row">
            <button id="saveSettingsBtn" class="btn btn-brand" type="button">💾 Simpan Tetapan ${biEn("Save Settings")}</button>
            <button id="exportJsonBtn" class="btn btn-lime" type="button">⬇ Eksport Sandaran (.json) ${biEn("Export Backup")}</button>
            <label class="btn btn-light" style="cursor:pointer;">
              ⬆ Import Sandaran (.json) ${biEn("Import Backup")}
              <input id="importJsonInput" type="file" accept=".json" class="hidden" />
            </label>
            <button id="resetAllDataBtn" class="btn btn-danger" type="button">🔄 Set Semula Lalai ${biEn("Reset Defaults")}</button>
          </div>
        </div>
      `;
      area.querySelector("#exportPanitiaCsvBtn").addEventListener("click", () => {
        if (!KSSM) return;
        KSSM.exportPanitiaCsv(state, CHAPTERS, SPM_BANK);
        showToast("Laporan Kemajuan Panitia (CSV) berjaya dimuat turun!§§Panel Progress Report (CSV) downloaded!");
      });
      area.querySelector("#printPanitiaReportBtn").addEventListener("click", () => {
        if (!KSSM) return;
        const opened = KSSM.openPanitiaPrintReport(state, CHAPTERS, SPM_BANK);
        if (!opened) showToast("Sila benarkan pop-up pelayar untuk mencetak Ringkasan Fail Panitia.§§Please allow browser pop-ups to print the Panel Summary.", "error");
      });
      area.querySelector("#saveSchoolSyncSettingsBtn").addEventListener("click", () => {
        const newUrl = (area.querySelector("#setPbdSyncUrl").value || "").trim() || DEFAULT_GAS_WEBAPP_URL;
        const parseFn = KSSM?.parseClassListString || ((str, fb) => {
          const arr = String(str || "").split(",").map((x) => x.trim().toUpperCase()).filter(Boolean);
          return arr.length ? [...new Set(arr)] : [...fb];
        });
        state.settings.pbdSyncUrl = newUrl;
        saveClassesForSchool(DEFAULT_SCHOOL_CODE, {
          t4: parseFn(area.querySelector("#setClassesT4").value, DEFAULT_SMKM_CLASSES.t4),
          t5: parseFn(area.querySelector("#setClassesT5").value, DEFAULT_SMKM_CLASSES.t5)
        });
        renderTeacherCms();
        showToast("Tetapan URL Web App & senarai kelas WEE1015 disimpan!§§Web App URL & WEE1015 class list saved!");
      });
      area.querySelector("#resetSmkmClassesBtn").addEventListener("click", () => {
        state.settings.pbdSyncUrl = DEFAULT_GAS_WEBAPP_URL;
        saveClassesForSchool(DEFAULT_SCHOOL_CODE, {
          t4: [...DEFAULT_SMKM_CLASSES.t4],
          t5: [...DEFAULT_SMKM_CLASSES.t5]
        });
        renderTeacherCms();
        showToast("URL rasmi & kelas lalai SMK Mutiara (WEE1015) dipulihkan!§§Default WEE1015 URL & classes restored!");
      });
      area.querySelector("#saveSettingsBtn").addEventListener("click", () => {
        state.settings.siteTitle = area.querySelector("#setTitle").value.trim() || DEFAULT_SETTINGS.siteTitle;
        state.settings.siteSubtitle = area.querySelector("#setSub").value.trim() || DEFAULT_SETTINGS.siteSubtitle;
        state.settings.themeColor = area.querySelector("#setColor").value;
        state.settings.fontSize = area.querySelector("#setFont").value;
        persistStore(); applyThemeAndSettings(); showToast("Tetapan portal berjaya disimpan!§§Portal settings saved successfully!");
      });
      area.querySelector("#exportJsonBtn").addEventListener("click", () => {
        const blob = new Blob([window.localStorage.getItem(LS_KEY) || JSON.stringify(state)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `mutiara-chemlab-sandaran-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        showToast("Fail sandaran JSON berjaya dimuat turun!§§JSON backup file downloaded!");
      });
      area.querySelector("#importJsonInput").addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            window.localStorage.setItem(LS_KEY, JSON.stringify(parsed));
            showToast("Sandaran berjaya diimport! Memuat semula...§§Backup imported! Reloading...");
            setTimeout(() => window.location.reload(), 600);
          } catch (_) {
            showToast("Fail JSON tidak sah.§§Invalid JSON file.", "error");
          }
        };
        reader.readAsText(file);
      });
      area.querySelector("#resetAllDataBtn").addEventListener("click", () => {
        showConfirmModal("Set Semula Data?§§Reset All Data?", "Semua perubahan guru dan rekod pelajar akan dikembalikan kepada data lalai.§§All teacher edits and student records will be restored to defaults.", () => {
          window.localStorage.removeItem(LS_KEY);
          window.location.reload();
        });
      });
      return;
    }

    const chOpts = CHAPTERS.map((c) => `<option value="${c.id}">T${c.form} Bab ${c.code} — ${biAttr(c.title)}</option>`).join("");
    let formHtml = "", items = [];

    if (tab === "notes") {
      items = state.notes;
      formHtml = `
        <div class="grid-2">
          <div><small><strong>Bab ${biEn("Chapter")}</strong></small><select id="cmsNoteCh" class="select-field">${chOpts}</select></div>
          <div><small><strong>Kod SP ${biEn("SP Code")}</strong></small><input id="cmsNoteSp" type="text" placeholder="1.1.1" class="input-field"/></div>
        </div>
        <input id="cmsNoteTitle" type="text" placeholder="Tajuk subtopik nota (gunakan §§ untuk dwibahasa)... / Subtopic title..." class="input-field"/>
        <input id="cmsNoteDef" type="text" placeholder="Definisi / Konsep utama... / Definition / Key concept..." class="input-field"/>
        <input id="cmsNoteEq" type="text" placeholder="Rumus / Persamaan kimia... / Formula / Chemical equation..." class="input-field"/>
        <textarea id="cmsNoteBody" class="textarea-field" placeholder="Huraian isi kandungan nota... / Note content..."></textarea>
        <input id="cmsNoteTip" type="text" placeholder="Tip skor A+ SPM (pilihan)... / SPM A+ tip (optional)..." class="input-field"/>
        <div><button id="cmsAddNoteBtn" class="btn btn-lime" type="button">+ Tambah Nota ${biEn("Add Note")}</button></div>
      `;
    } else if (tab === "amali") {
      items = state.amali;
      formHtml = `
        <div class="grid-2">
          <div><small><strong>Bab ${biEn("Chapter")}</strong></small><select id="cmsAmaliCh" class="select-field">${chOpts}</select></div>
          <div><small><strong>Kod SP ${biEn("SP Code")}</strong></small><input id="cmsAmaliSp" type="text" placeholder="cth / e.g.: 6.7.2" class="input-field"/></div>
        </div>
        <input id="cmsAmaliTitle" type="text" placeholder="Tajuk eksperimen / aktiviti... / Experiment title..." class="input-field"/>
        <div class="grid-2">
          <input id="cmsAmaliTujuan" type="text" placeholder="Tujuan eksperimen... / Aim..." class="input-field"/>
          <input id="cmsAmaliHipo" type="text" placeholder="Hipotesis... / Hypothesis..." class="input-field"/>
        </div>
        <textarea id="cmsAmaliPros" class="textarea-field" placeholder="Prosedur ringkas (satu langkah per baris)... / Brief procedure (one step per line)..."></textarea>
        <div><button id="cmsAddAmaliBtn" class="btn btn-lime" type="button">+ Tambah Amali ${biEn("Add Experiment")}</button></div>
      `;
    } else if (tab === "simulations") {
      items = state.simulations;
      formHtml = `
        <div class="grid-2">
          <div><small><strong>Bab ${biEn("Chapter")}</strong></small><select id="cmsSimCh" class="select-field">${chOpts}</select></div>
          <div><small><strong>Pautan Embed (PhET / HTML5) ${biEn("Embed URL")}</strong></small><input id="cmsSimUrl" type="url" placeholder="https://phet.colorado.edu/..." class="input-field"/></div>
        </div>
        <input id="cmsSimTitle" type="text" placeholder="Tajuk simulasi... / Simulation title..." class="input-field"/>
        <input id="cmsSimDesc" type="text" placeholder="Huraian ringkas simulasi... / Brief description..." class="input-field"/>
        <div><button id="cmsAddSimBtn" class="btn btn-lime" type="button">+ Tambah Simulasi Embed ${biEn("Add Embed Simulation")}</button></div>
      `;
    } else if (tab === "questions") {
      items = state.questions;
      formHtml = `
        <select id="cmsQCh" class="select-field">${chOpts}</select>
        <input id="cmsQText" type="text" placeholder="Tulis soalan kuiz... / Write quiz question..." class="input-field"/>
        <div class="grid-2">
          <input id="cmsQOpt0" type="text" placeholder="Pilihan A / Option A" class="input-field"/>
          <input id="cmsQOpt1" type="text" placeholder="Pilihan B / Option B" class="input-field"/>
          <input id="cmsQOpt2" type="text" placeholder="Pilihan C / Option C" class="input-field"/>
          <input id="cmsQOpt3" type="text" placeholder="Pilihan D / Option D" class="input-field"/>
        </div>
        <div class="grid-2">
          <select id="cmsQAns" class="select-field"><option value="0">Jawapan / Answer: A</option><option value="1">Jawapan / Answer: B</option><option value="2">Jawapan / Answer: C</option><option value="3">Jawapan / Answer: D</option></select>
          <input id="cmsQExp" type="text" placeholder="Penjelasan jawapan... / Answer explanation..." class="input-field"/>
        </div>
        <div><button id="cmsAddQBtn" class="btn btn-lime" type="button">+ Tambah Soalan Kuiz ${biEn("Add Quiz Question")}</button></div>
      `;
    } else if (tab === "modules") {
      items = state.modules;
      formHtml = `
        <div class="grid-2">
          <select id="cmsModCh" class="select-field">${chOpts}</select>
          <input id="cmsModFmt" type="text" value="PDF / Lembaran Kerja§§PDF / Worksheet" class="input-field"/>
        </div>
        <input id="cmsModTitle" type="text" placeholder="Tajuk modul... / Module title..." class="input-field"/>
        <input id="cmsModUrl" type="url" placeholder="Pautan Muat Turun (Google Drive / PDF) / Download Link" class="input-field"/>
        <input id="cmsModDesc" type="text" placeholder="Penerangan modul... / Module description..." class="input-field"/>
        <div><button id="cmsAddModBtn" class="btn btn-lime" type="button">+ Tambah Modul ${biEn("Add Module")}</button></div>
      `;
    } else if (tab === "spm") {
      items = state.spmPapers;
      formHtml = `
        <div class="grid-3">
          <input id="cmsSpmYear" type="text" value="2025" placeholder="Tahun / Year" class="input-field"/>
          <input id="cmsSpmState" type="text" placeholder="Negeri / State / SBP / MRSM" class="input-field"/>
          <input id="cmsSpmPaper" type="text" value="Set Lengkap (K1 & K2)§§Full Set (P1 & P2)" class="input-field"/>
        </div>
        <input id="cmsSpmTitle" type="text" placeholder="Tajuk set percubaan SPM... / SPM trial set title..." class="input-field"/>
        <div class="grid-2">
          <input id="cmsSpmQUrl" type="url" placeholder="Pautan Kertas Soalan / Question Paper URL (https://...)" class="input-field"/>
          <input id="cmsSpmSUrl" type="url" placeholder="Pautan Skema Pemarkahan / Marking Scheme URL (https://...)" class="input-field"/>
        </div>
        <div><button id="cmsAddSpmBtn" class="btn btn-lime" type="button">+ Tambah Set Percubaan SPM ${biEn("Add SPM Trial Set")}</button></div>
      `;
    }

    area.innerHTML = `
      <div class="card stack-sm">
        <h3>Tambah Kandungan Baharu<span class="bi-en">Add New Content</span></h3>
        ${formHtml}
      </div>
      <div class="card" style="padding:0;overflow:hidden;">
        <div style="padding:0.95rem 1.1rem;"><strong>Senarai Sedia Ada (${items.length}) ${biEn("Existing List")}</strong></div>
        <div class="cms-list">
          ${items
            .map((it) => {
              const label = it.subtopic || it.title || it.question || it.id;
              const badge = it.chapterId || it.year || "";
              return `
                <div class="cms-row">
                  <div style="min-width:0;">
                    ${badge ? `<span class="sp-chip soft" style="margin-right:0.4rem;">${escapeRaw(badge)}</span>` : ""}
                    <strong>${escapeHtml(label)}</strong>
                  </div>
                  <button data-del-id="${it.id}" class="btn btn-danger btn-sm cms-del-btn" type="button">Padam ${biEn("Delete")}</button>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    const bindAdd = (sel, fn) => { const b = area.querySelector(sel); if (b) b.addEventListener("click", fn); };
    bindAdd("#cmsAddNoteBtn", () => {
      const title = area.querySelector("#cmsNoteTitle").value.trim();
      if (!title) return showToast("Sila isi tajuk subtopik.§§Please enter a subtopic title.", "error");
      state.notes.unshift({ id: "n_" + Date.now(), chapterId: area.querySelector("#cmsNoteCh").value, spCode: area.querySelector("#cmsNoteSp").value.trim(), subtopic: title, definition: area.querySelector("#cmsNoteDef").value.trim(), equation: area.querySelector("#cmsNoteEq").value.trim(), content: area.querySelector("#cmsNoteBody").value.trim(), spmTip: area.querySelector("#cmsNoteTip").value.trim() });
      persistStore(); renderTeacherCms(); showToast("Nota baharu ditambah!§§New note added!");
    });
    bindAdd("#cmsAddAmaliBtn", () => {
      const title = area.querySelector("#cmsAmaliTitle").value.trim();
      if (!title) return showToast("Sila isi tajuk amali.§§Please enter an experiment title.", "error");
      const ch = getChapterById(area.querySelector("#cmsAmaliCh").value);
      state.amali.push({ id: "a_" + Date.now(), bil: state.amali.length + 1, form: ch.form, theme: ch.theme, spCode: area.querySelector("#cmsAmaliSp").value.trim() || ch.code, chapterId: ch.id, title, tujuan: area.querySelector("#cmsAmaliTujuan").value.trim(), masalah: "-", hipotesis: area.querySelector("#cmsAmaliHipo").value.trim(), pm: "-", pb: "-", pd: "-", bahanRadas: "-", prosedur: area.querySelector("#cmsAmaliPros").value.trim(), kesimpulan: "-" });
      persistStore(); renderTeacherCms(); showToast("Amali baharu ditambah!§§New experiment added!");
    });
    bindAdd("#cmsAddSimBtn", () => {
      const title = area.querySelector("#cmsSimTitle").value.trim();
      const url = area.querySelector("#cmsSimUrl").value.trim();
      if (!title || !url) return showToast("Sila isi tajuk dan pautan URL simulasi.§§Please enter simulation title and URL.", "error");
      state.simulations.push({ id: "s_" + Date.now(), chapterId: area.querySelector("#cmsSimCh").value, title, type: "embed", builtinKey: "", url, desc: area.querySelector("#cmsSimDesc").value.trim() });
      persistStore(); renderTeacherCms(); showToast("Simulasi embed ditambah!§§Embed simulation added!");
    });
    bindAdd("#cmsAddQBtn", () => {
      const q = area.querySelector("#cmsQText").value.trim();
      if (!q) return showToast("Sila isi teks soalan.§§Please enter question text.", "error");
      const newQ = { id: "q_" + Date.now(), chapterId: area.querySelector("#cmsQCh").value, question: q, options: [0, 1, 2, 3].map((i) => area.querySelector(`#cmsQOpt${i}`).value.trim() || `Pilihan ${i + 1}§§Option ${i + 1}`), correctIndex: +area.querySelector("#cmsQAns").value, explanation: area.querySelector("#cmsQExp").value.trim() || "Jawapan tepat mengikut KSSM.§§Correct answer according to KSSM." };
      state.questions.push(newQ);
      state.customQuestions.push(newQ);
      persistStore(); renderTeacherCms(); showToast("Soalan kuiz ditambah!§§Quiz question added!");
    });
    bindAdd("#cmsAddModBtn", () => {
      const title = area.querySelector("#cmsModTitle").value.trim();
      if (!title) return showToast("Sila isi tajuk modul.§§Please enter a module title.", "error");
      state.modules.unshift({ id: "m_" + Date.now(), chapterId: area.querySelector("#cmsModCh").value, title, format: area.querySelector("#cmsModFmt").value.trim() || "PDF", desc: area.querySelector("#cmsModDesc").value.trim(), url: area.querySelector("#cmsModUrl").value.trim() });
      persistStore(); renderTeacherCms(); showToast("Modul baharu ditambah!§§New module added!");
    });
    bindAdd("#cmsAddSpmBtn", () => {
      const title = area.querySelector("#cmsSpmTitle").value.trim();
      if (!title) return showToast("Sila isi tajuk set percubaan.§§Please enter a trial set title.", "error");
      state.spmPapers.unshift({ id: "spm_" + Date.now(), year: area.querySelector("#cmsSpmYear").value.trim() || "2025", state: area.querySelector("#cmsSpmState").value.trim() || "Negeri", title, paperType: area.querySelector("#cmsSpmPaper").value.trim() || "Set Lengkap", desc: "Set kertas percubaan SPM Kimia KSSM.§§KSSM SPM Chemistry trial paper set.", questionUrl: area.querySelector("#cmsSpmQUrl").value.trim(), schemeUrl: area.querySelector("#cmsSpmSUrl").value.trim() });
      persistStore(); renderTeacherCms(); showToast("Set Percubaan SPM ditambah!§§SPM Trial Set added!");
    });

    area.querySelectorAll(".cms-del-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delId;
        if (tab === "notes") state.notes = state.notes.filter((x) => x.id !== id);
        else if (tab === "amali") state.amali = state.amali.filter((x) => x.id !== id);
        else if (tab === "simulations") state.simulations = state.simulations.filter((x) => x.id !== id);
        else if (tab === "questions") {
          state.questions = state.questions.filter((x) => x.id !== id);
          state.customQuestions = state.customQuestions.filter((x) => x.id !== id);
          state.deletedQuestionIds[id] = true;
        }
        else if (tab === "modules") state.modules = state.modules.filter((x) => x.id !== id);
        else if (tab === "spm") state.spmPapers = state.spmPapers.filter((x) => x.id !== id);
        persistStore(); renderTeacherCms(); showToast("Item berjaya dipadam.§§Item deleted successfully.");
      });
    });
  }

  /* ========================================================================
     CARIAN PANTAS & EVENT BINDINGS
     ======================================================================== */
  function runSearch(query, targetEl) {
    const q = query.trim().toLowerCase();
    if (!q) { targetEl.classList.add("hidden"); return; }
    const hits = [];
    state.notes.forEach((n) => {
      const singleTbl = n.table ? n.table.rows.flat().join(" ") : "";
      const multiTbl = Array.isArray(n.tables)
        ? n.tables.map((t) => (t.title || "") + " " + (t.headers || []).join(" ") + " " + (t.rows || []).flat().join(" ")).join(" ")
        : "";
      const objText = Array.isArray(n.objectives) ? n.objectives.join(" ") : "";
      const mmText = n.mindMap ? JSON.stringify(n.mindMap) : "";
      const haystack = (
        (n.subtopic || "") + " " + (n.spCode || "") + " " + (n.definition || "") + " " +
        (n.equation || "") + " " + (n.content || "") + " " + (n.workedExample || "") + " " +
        (n.spmTip || "") + " " + objText + " " + singleTbl + " " + multiTbl + " " + mmText
      ).toLowerCase();
      if (haystack.includes(q)) {
        hits.push({ label: `${n.spCode ? biPlain(n.spCode) + ": " : ""}${biPlain(n.subtopic)}`, tag: "Nota / Notes", chId: n.chapterId, tab: "nota", noteId: n.id });
      }
    });
    state.questions.forEach((qu) => {
      if (((qu.question || "") + " " + (qu.questionAfter || "") + " " + (qu.slot || "") + " " + (qu.paperRef || "") + " " + (qu.source || "") + " " + (qu.explanation || "")).toLowerCase().includes(q)) {
        hits.push({ label: `${qu.paperRef ? "[" + qu.paperRef + "] " : qu.slot ? biPlain(qu.slot) + " — " : ""}${biPlain(qu.question).slice(0, 72)}`, tag: qu.source === "ChemQuest 2025" ? "ChemQuest" : "Kuiz / Quiz", chId: qu.chapterId, tab: "modul" });
      }
    });
    state.amali.forEach((a) => { if ((a.title + " " + a.spCode).toLowerCase().includes(q)) hits.push({ label: `SP ${a.spCode}: ${biPlain(a.title)}`, tag: "Amali / Lab", chId: a.chapterId, tab: "amali" }); });
    state.simulations.forEach((s) => { if ((s.title + " " + s.desc).toLowerCase().includes(q)) hits.push({ label: biPlain(s.title), tag: "Simulasi / Sim", chId: s.chapterId, tab: "simulasi" }); });
    SPM_BANK.kertas1.forEach((k) => { if ((k.prompt + " " + k.topic).toLowerCase().includes(q)) hits.push({ label: `SPM ${k.year}: ${biPlain(k.topic)}`, tag: "SPM K1", chId: state.selectedChapterId, tab: "spm", sub: "kertas1" }); });
    SPM_BANK.kertas2.forEach((k) => { if ((k.intro + " " + k.topic).toLowerCase().includes(q)) hits.push({ label: `${k.year}: ${biPlain(k.topic)}`, tag: "SPM K2", chId: state.selectedChapterId, tab: "spm", sub: "kertas2" }); });

    targetEl.innerHTML =
      hits
        .slice(0, 12)
        .map((h, i) => `<button data-idx="${i}" class="sr-item" type="button"><span>${escapeRaw(h.label)}</span><span class="sr-tag">${escapeRaw(h.tag)}</span></button>`)
        .join("") || `<div style="padding:1rem;text-align:center;" class="muted-text">Tiada hasil ditemui.<span class="bi-en">No results found.</span></div>`;
    targetEl.classList.remove("hidden");

    targetEl.querySelectorAll(".sr-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = hits[+btn.dataset.idx];
        const ch = getChapterById(h.chId);
        state.mode = "student";
        state.studentSubView = "chapter";
        state.selectedForm = ch.form;
        state.selectedChapterId = ch.id;
        state.activeQuizSlotFilter = "ALL";
        state.activeWsTab = h.tab;
        if (h.sub) state.activeSpmSubTab = h.sub;
        targetEl.classList.add("hidden");
        updateViewMode();
        renderSidebar();
        renderWorkspace();
        if (h.noteId) {
          setTimeout(() => {
            const card = document.querySelector(`#note-card-${h.noteId}`);
            if (card) {
              document.querySelectorAll("details.note-card").forEach((d) => { d.open = d.id === `note-card-${h.noteId}`; });
              card.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, 40);
        }
      });
    });
  }

  /* ========================================================================
     MODAL LAMPIRAN RASMI SPM (JADUAL E°, ION/GARAM, KUALITATIF & ORGANIK)
     ======================================================================== */
  function renderSpmRefTab(tabKey) {
    const body = document.getElementById("spmRefBody");
    if (!body) return;
    document.querySelectorAll("#spmRefTabs [data-ref-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.refTab === tabKey);
    });

    if (tabKey === "pt" && window.KIMIA_PRO) {
      window.KIMIA_PRO.renderPeriodicRef(body);
      return;
    }
    if (tabKey === "traps" && window.KIMIA_PRO) {
      window.KIMIA_PRO.renderExaminerTrapsRef(body);
      return;
    }

    if (tabKey === "e0") {
      const e0Rows = [
        ["Li⁺(ak) + e⁻ ⇌ Li(p)", "−3.04"], ["K⁺(ak) + e⁻ ⇌ K(p)", "−2.92"],
        ["Ca²⁺(ak) + 2e⁻ ⇌ Ca(p)", "−2.87"], ["Na⁺(ak) + e⁻ ⇌ Na(p)", "−2.71"],
        ["Mg²⁺(ak) + 2e⁻ ⇌ Mg(p)", "−2.38"], ["Al³⁺(ak) + 3e⁻ ⇌ Al(p)", "−1.66"],
        ["Zn²⁺(ak) + 2e⁻ ⇌ Zn(p)", "−0.76"], ["Fe²⁺(ak) + 2e⁻ ⇌ Fe(p)", "−0.44"],
        ["Ni²⁺(ak) + 2e⁻ ⇌ Ni(p)", "−0.25"], ["Sn²⁺(ak) + 2e⁻ ⇌ Sn(p)", "−0.14"],
        ["Pb²⁺(ak) + 2e⁻ ⇌ Pb(p)", "−0.13"], ["2H⁺(ak) + 2e⁻ ⇌ H₂(g) [EHP]", "0.00"],
        ["Cu²⁺(ak) + 2e⁻ ⇌ Cu(p)", "+0.34"], ["O₂(g) + 2H₂O + 4e⁻ ⇌ 4OH⁻(ak)", "+0.40"],
        ["I₂(p) + 2e⁻ ⇌ 2I⁻(ak)", "+0.54"], ["Fe³⁺(ak) + e⁻ ⇌ Fe²⁺(ak)", "+0.77"],
        ["Ag⁺(ak) + e⁻ ⇌ Ag(p)", "+0.80"], ["Br₂(ce) + 2e⁻ ⇌ 2Br⁻(ak)", "+1.07"],
        ["Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O", "+1.33"], ["Cl₂(g) + 2e⁻ ⇌ 2Cl⁻(ak)", "+1.36"],
        ["MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O", "+1.52"], ["F₂(g) + 2e⁻ ⇌ 2F⁻(ak)", "+2.87"]
      ];
      body.innerHTML = `
        <div class="tip-box"><strong>Tip Pantas E° ${biEn("E° Quick Tip")}:</strong> Lebih <strong>NEGATIF</strong> → Agen Penurunan lebih kuat (Anod sel kimia, mudah teroksida). Lebih <strong>POSITIF</strong> → Agen Pengoksidaan lebih kuat (Katod sel kimia, mudah diturunkan). Rumus: <code>E°sel = E°katod − E°anod</code>.<span class="bi-en">More NEGATIVE → Stronger reducing agent (Chemical cell anode, easily oxidised). More POSITIVE → Stronger oxidising agent (Chemical cell cathode, easily reduced). Formula: E°cell = E°cathode − E°anode.</span></div>
        <div class="note-table-wrap"><table class="note-table"><thead><tr><th>Setengah Persamaan Penurunan (25 °C, 1.0 mol dm⁻³)<span class="bi-en">Reduction Half-Equation (25 °C, 1.0 mol dm⁻³)</span></th><th>Nilai E° (V)<span class="bi-en">E° Value (V)</span></th></tr></thead><tbody>
          ${e0Rows.map((r) => `<tr><td style="font-family:var(--font-mono);">${r[0]}</td><td><strong>${r[1]}</strong></td></tr>`).join("")}
        </tbody></table></div>
      `;
    } else if (tabKey === "ion") {
      body.innerHTML = `
        <div class="grid-2">
          <div class="info-tile"><strong class="label">Kation Lazim ${biEn("Common Cations")}</strong>H⁺, Li⁺, Na⁺, K⁺, Ag⁺, NH₄⁺ (+1)<br/>Mg²⁺, Ca²⁺, Ba²⁺, Zn²⁺, Pb²⁺, Cu²⁺, Fe²⁺ (+2)<br/>Al³⁺, Fe³⁺, Cr³⁺ (+3)</div>
          <div class="info-tile"><strong class="label">Anion &amp; Poliatom Wajib Hafal ${biEn("Must-Know Anions & Polyatomic Ions")}</strong>Cl⁻, Br⁻, I⁻, OH⁻, NO₃⁻, CH₃COO⁻, MnO₄⁻ (−1)<br/>O²⁻, S²⁻, SO₄²⁻, SO₃²⁻, CO₃²⁻, Cr₂O₇²⁻, S₂O₃²⁻ (−2)<br/>N³⁻, PO₄³⁻ (−3)</div>
        </div>
        <div class="def-box"><strong>Keterlarutan Garam (Formula Hafalan SPM) ${biEn("Salt Solubility Rules")}:</strong><br/>• <strong>NO ANaK</strong> (Nitrat NO₃⁻, Ammonium NH₄⁺, Natrium Na⁺, Kalium K⁺): <strong>SEMUA LARUT</strong>. ${biEn("(All Nitrates, Ammonium, Sodium & Potassium salts are SOLUBLE)")}<br/>• <strong>Klorida (Cl⁻) ${biEn("Chlorides")}:</strong> Semua larut KECUALI <strong>HPA</strong> (Hg₂Cl₂, PbCl₂, AgCl). ${biEn("(All soluble EXCEPT Hg₂Cl₂, PbCl₂, AgCl)")}<br/>• <strong>Sulfat (SO₄²⁻) ${biEn("Sulphates")}:</strong> Semua larut KECUALI <strong>PBC</strong> (PbSO₄, BaSO₄, CaSO₄). ${biEn("(All soluble EXCEPT PbSO₄, BaSO₄, CaSO₄)")}<br/>• <strong>Karbonat (CO₃²⁻) ${biEn("Carbonates")}:</strong> Semua TAK TERLARUTKAN kecuali Na₂CO₃, K₂CO₃ dan (NH₄)₂CO₃. ${biEn("(All INSOLUBLE except Na₂CO₃, K₂CO₃ & (NH₄)₂CO₃)")}</div>
        <div class="tip-box"><strong>Warna Oksida Panas / Sejuk ${biEn("Oxide Colours Hot / Cold")}:</strong> ZnO (Kuning panas → Putih sejuk ${biEn("Yellow hot → White cold")}) | PbO (Perang panas → Kuning sejuk ${biEn("Brown hot → Yellow cold")}) | CuO (Hitam ${biEn("Black")}) | Fe²⁺ (Hijau pucat ${biEn("Pale green")}) | Fe³⁺ (Perang/kuning ${biEn("Brown/yellow")}) | Cu²⁺ (Biru ${biEn("Blue")}).</div>
      `;
    } else if (tabKey === "qa") {
      body.innerHTML = `
        <div class="note-table-wrap"><table class="note-table"><thead><tr><th>Kation<span class="bi-en">Cation</span></th><th>Sedikit NaOH<span class="bi-en">Little NaOH</span></th><th>NaOH Berlebihan<span class="bi-en">Excess NaOH</span></th><th>Sedikit NH₃<span class="bi-en">Little NH₃</span></th><th>NH₃ Berlebihan<span class="bi-en">Excess NH₃</span></th><th>Ujian Pengesahan<span class="bi-en">Confirmatory Test</span></th></tr></thead><tbody>
          <tr><td><strong>Ca²⁺</strong></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>Tiada perubahan<span class="bi-en">No change</span></td><td>Tiada perubahan<span class="bi-en">No change</span></td><td>Tiada mendakan dengan NH₃<span class="bi-en">No precipitate with NH₃</span></td></tr>
          <tr><td><strong>Mg²⁺</strong></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>—</td></tr>
          <tr><td><strong>Al³⁺</strong></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td><strong>Larut (ZAP)</strong><span class="bi-en">Soluble</span></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>Tiada mendakan kuning dgn KI<span class="bi-en">No yellow ppt with KI</span></td></tr>
          <tr><td><strong>Pb²⁺</strong></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td><strong>Larut (ZAP)</strong><span class="bi-en">Soluble</span></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>+ KI → <strong>Mendakan kuning PbI₂</strong><span class="bi-en">Yellow ppt PbI₂</span></td></tr>
          <tr><td><strong>Zn²⁺</strong></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td><strong>Larut (ZAP)</strong><span class="bi-en">Soluble</span></td><td>Mendakan putih<span class="bi-en">White ppt</span></td><td><strong>Larut (Unik!)</strong><span class="bi-en">Soluble (Unique!)</span></td><td>Larut dalam kedua-dua berlebihan<span class="bi-en">Soluble in both excesses</span></td></tr>
          <tr><td><strong>Cu²⁺</strong></td><td>Mendakan biru<span class="bi-en">Blue ppt</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>Mendakan biru<span class="bi-en">Blue ppt</span></td><td><strong>Larut → Biru tua</strong><span class="bi-en">Soluble → Dark blue</span></td><td>Kompleks [Cu(NH₃)₄]²⁺<span class="bi-en">Complex ion</span></td></tr>
          <tr><td><strong>Fe²⁺</strong></td><td>Hijau kotor<span class="bi-en">Dirty green</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>Hijau kotor<span class="bi-en">Dirty green</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>+ K₃Fe(CN)₆ → <strong>Biru tua</strong><span class="bi-en">Dark blue ppt</span></td></tr>
          <tr><td><strong>Fe³⁺</strong></td><td>Perang<span class="bi-en">Brown</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>Perang<span class="bi-en">Brown</span></td><td>Tidak larut<span class="bi-en">Insoluble</span></td><td>+ KSCN → <strong>Merah darah</strong><span class="bi-en">Blood-red solution</span></td></tr>
          <tr><td><strong>NH₄⁺</strong></td><td>Tiada mendakan<span class="bi-en">No ppt</span></td><td>Panaskan → NH₃<span class="bi-en">Heat → NH₃</span></td><td>Tiada perubahan<span class="bi-en">No change</span></td><td>Tiada perubahan<span class="bi-en">No change</span></td><td>+ Reagen Nessler → <strong>Perang</strong><span class="bi-en">Nessler's reagent → Brown ppt</span></td></tr>
        </tbody></table></div>
        <div class="info-tile"><strong class="label">Ujian 4 Anion &amp; 8 Gas Penting ${biEn("Tests for 4 Anions & 8 Key Gases")}</strong>• <strong>CO₃²⁻:</strong> + HCl → CO₂ keruhkan air kapur ${biEn("turns limewater chalky")} | <strong>Cl⁻:</strong> + HNO₃ + AgNO₃ → mendakan putih AgCl ${biEn("white ppt")} | <strong>SO₄²⁻:</strong> + HCl + BaCl₂ → mendakan putih BaSO₄ ${biEn("white ppt")} | <strong>NO₃⁻:</strong> + H₂SO₄ cair + FeSO₄ + H₂SO₄ pekat → Cincin Perang ${biEn("Brown ring")}.<br/>• <strong>Gas ${biEn("Gases")}:</strong> O₂ (berbara menyala ${biEn("glowing splinter relights")}), H₂ (bunyi 'pop' ${biEn("'pop' sound")}), CO₂ (air kapur keruh ${biEn("limewater chalky")}), NH₃ (litmus merah → biru ${biEn("red → blue")}), Cl₂ (litmus biru → merah → luntur ${biEn("blue → red → bleached")}), HCl (+ NH₃ pekat → wasap putih ${biEn("white fumes")}), SO₂ (nyahwarna KMnO₄ ${biEn("decolourises KMnO₄")}), NO₂ (perang, litmus biru → merah ${biEn("brown, blue → red")}).</div>
      `;
    } else {
      body.innerHTML = `
        <div class="eq-box" style="white-space:pre-line;line-height:1.65;"><strong>Peta Saling Pertukaran Sebatian Karbon ${biEn("Carbon Compound Interconversion Map")}:</strong>
Alkana / <em>Alkane</em> ◄──[Penghidrogenan / <em>Hydrogenation</em>: H₂, Ni, 180 °C]── Alkena / <em>Alkene</em>
Alkena / <em>Alkene</em> ──[Penghidratan / <em>Hydration</em>: Stim/<em>Steam</em>, H₃PO₄, 300 °C, 60 atm]──► Alkohol / <em>Alcohol</em>
Alkohol / <em>Alcohol</em> ──[Pendehidratan / <em>Dehydration</em>: Serpihan porselin / <em>Porcelain chips</em> / Al₂O₃]──► Alkena + H₂O
Glukosa / <em>Glucose</em> ──[Penapaian / <em>Fermentation</em>: Enzim zimase yis / <em>Yeast zymase</em>, 30 °C]──► Etanol + CO₂
Alkohol / <em>Alcohol</em> ──[Pengoksidaan / <em>Oxidation</em>: KMnO₄ / K₂Cr₂O₇ berasid / <em>acidified</em>, refluks]──► Asid Karboksilik / <em>Carboxylic Acid</em>
Alkohol + Asid Karboksilik ──[Pengesteran / <em>Esterification</em>: H₂SO₄ pekat / <em>conc.</em>, panas]──► Ester + H₂O</div>
        <div class="info-tile"><strong class="label">Himpunan Rumus Pengiraan Wajib SPM ${biEn("Essential SPM Calculation Formulae")}</strong>
          • <code>n = Jisim / Jisim molar</code> ${biEn("(Mass / Molar mass)")} = <code>Bil. Zarah / (6.02 × 10²³)</code> = <code>Isi padu gas / 24 (bilik / r.t.p.) atau 22.4 (STP)</code><br/>
          • <code>n = MV / 1000</code> &nbsp;|&nbsp; Pencairan ${biEn("Dilution")}: <code>M₁V₁ = M₂V₂</code> &nbsp;|&nbsp; Pentitratan ${biEn("Titration")}: <code>(M<sub>a</sub>V<sub>a</sub>) / (M<sub>b</sub>V<sub>b</sub>) = a / b</code><br/>
          • <code>pH = −log[H⁺]</code> &nbsp;|&nbsp; <code>pOH = −log[OH⁻]</code> &nbsp;|&nbsp; <code>pH + pOH = 14</code><br/>
          • Termokimia ${biEn("Thermochemistry")}: <code>Q = mcθ</code> (c = 4.2 J g⁻¹ °C⁻¹) &nbsp;|&nbsp; <code>ΔH = ±(Q/1000) ÷ n</code> &nbsp;|&nbsp; <code>Nilai Bahan Api / Fuel Value = Haba pembakaran ÷ Jisim molar</code>
        </div>
      `;
    }
  }

  function updateViewMode() {
    const isT = state.mode === "teacher";
    document.getElementById("studentView").classList.toggle("hidden", isT);
    document.getElementById("teacherView").classList.toggle("hidden", !isT);
    document.getElementById("modeSwitchLabel").innerHTML = isT
      ? biPair("Mod Pelajar", "Student", true)
      : biPair("Mod Guru", "Teacher", true);
    if (isT) renderTeacherCms();
  }

  function bindEvents() {
    document.getElementById("confirmCancelBtn").addEventListener("click", () => { document.getElementById("confirmModal").classList.add("hidden"); confirmCallback = null; });
    document.getElementById("confirmOkBtn").addEventListener("click", () => { document.getElementById("confirmModal").classList.add("hidden"); if (typeof confirmCallback === "function") confirmCallback(); confirmCallback = null; });

    // ==================== MODAL PROFIL PELAJAR CHEMLAB & MEDAN KELAS DINAMIK ====================
    const profModal = document.getElementById("studentProfileModal");
    const profSchoolInp = document.getElementById("studentSchoolCodeInput");
    const profQuickBtn = document.getElementById("quickPickSmkmBtn");
    const profLockedBadge = document.getElementById("schoolLockedBadge");
    const profSchoolHint = document.getElementById("studentSchoolLabelHint");
    const profClassSel = document.getElementById("studentClassSelect");
    const profClassCustom = document.getElementById("studentClassCustom");
    const profClassOther = document.getElementById("studentClassOtherInput");
    const profNameInp = document.getElementById("studentNameInput");

    function updateProfileSchoolHint(rawVal) {
      const norm = normalisasiKodSekolah(rawVal);
      if (!profSchoolHint) return;
      if (!norm) {
        profSchoolHint.textContent = "Masukkan kod sekolah (cth: WEE1015 / WEE@1015) atau klik pilihan pantas.";
        return;
      }
      profSchoolHint.textContent = `✓ Kod diseragamkan: ${norm} — ${getSchoolLabel(norm)}`;
    }

    function syncProfileClassField(kodVal, currentClassVal) {
      const norm = normalisasiKodSekolah(kodVal);
      const schCls = getClassesForSchool(norm);
      const useDropdown = schCls.hasConfigured;
      const clsUpper = String(currentClassVal || "").trim().toUpperCase();

      if (useDropdown && profClassSel) {
        const allConfigured = [...schCls.t4, ...schCls.t5];
        profClassSel.innerHTML = `
          <option value="">-- Pilih Kelas (${escapeRaw(norm)}) --</option>
          ${schCls.t4.length ? `<optgroup label="Tingkatan 4">${schCls.t4.map((c) => `<option value="${escapeRaw(c)}">${escapeRaw(c)}</option>`).join("")}</optgroup>` : ""}
          ${schCls.t5.length ? `<optgroup label="Tingkatan 5">${schCls.t5.map((c) => `<option value="${escapeRaw(c)}">${escapeRaw(c)}</option>`).join("")}</optgroup>` : ""}
          <option value="__CUSTOM__">Lain-lain (Taip Manual)</option>
        `;
        profClassSel.classList.remove("hidden");
        if (profClassOther) profClassOther.classList.add("hidden");

        if (!clsUpper) {
          profClassSel.value = "";
          if (profClassCustom) { profClassCustom.classList.add("hidden"); profClassCustom.value = ""; }
        } else if (allConfigured.includes(clsUpper)) {
          profClassSel.value = clsUpper;
          if (profClassCustom) { profClassCustom.classList.add("hidden"); profClassCustom.value = ""; }
        } else {
          profClassSel.value = "__CUSTOM__";
          if (profClassCustom) { profClassCustom.classList.remove("hidden"); profClassCustom.value = clsUpper; }
        }
      } else {
        if (profClassSel) profClassSel.classList.add("hidden");
        if (profClassCustom) profClassCustom.classList.add("hidden");
        if (profClassOther) {
          profClassOther.classList.remove("hidden");
          if (clsUpper && !profClassOther.value) profClassOther.value = clsUpper;
        }
      }
    }

    function openStudentProfileModal() {
      if (!profModal) return;
      const urlInfo = getUrlSchoolInfo();
      const savedProf = state.studentProfile || {};
      const activeCode = urlInfo.hasParam
        ? urlInfo.normalized
        : normalisasiKodSekolah(savedProf.schoolCode);

      if (profSchoolInp) {
        profSchoolInp.value = activeCode;
        profSchoolInp.readOnly = urlInfo.hasParam;
        profSchoolInp.classList.toggle("is-locked", urlInfo.hasParam);
      }
      if (profLockedBadge) profLockedBadge.classList.toggle("hidden", !urlInfo.hasParam);
      if (profQuickBtn) profQuickBtn.classList.toggle("hidden", urlInfo.hasParam);

      updateProfileSchoolHint(activeCode);
      if (profClassOther) profClassOther.value = "";
      syncProfileClassField(activeCode, savedProf.className || "");

      if (profNameInp) profNameInp.value = String(savedProf.name || "").toUpperCase();
      profModal.classList.remove("hidden");
    }
    window.openStudentProfileModalGlobal = openStudentProfileModal;

    function saveProfileFromModal() {
      const normCode = normalisasiKodSekolah(profSchoolInp ? profSchoolInp.value : "");
      if (!normCode) {
        showToast("Sila masukkan Kod Sekolah (cth: WEE1015) atau klik SMK Mutiara (WEE1015).§§Please enter a School Code (e.g. WEE1015).", "error");
        if (profSchoolInp) profSchoolInp.focus();
        return null;
      }
      if (profSchoolInp) profSchoolInp.value = normCode;
      let clsVal = "";
      if (getClassesForSchool(normCode).hasConfigured && profClassSel) {
        clsVal = profClassSel.value === "__CUSTOM__"
          ? String(profClassCustom ? profClassCustom.value : "").trim().toUpperCase()
          : String(profClassSel.value || "").trim().toUpperCase();
      } else {
        clsVal = String(profClassOther ? profClassOther.value : "").trim().toUpperCase();
      }
      const nameVal = String(profNameInp ? profNameInp.value : "").trim().toUpperCase();
      if (!clsVal || !nameVal) {
        showToast("Sila pilih/taip kelas dan masukkan nama penuh murid.§§Please select/enter class and student full name.", "error");
        return null;
      }
      state.studentProfile = {
        schoolCode: normCode,
        className: clsVal,
        name: nameVal
      };
      persistStore();
      renderSidebar();
      return state.studentProfile;
    }

    window.submitStudentPbdRecord = async function submitStudentPbdRecord(fromModal) {
      const prof = fromModal ? saveProfileFromModal() : state.studentProfile;
      if (!prof || !normalisasiKodSekolah(prof.schoolCode)) {
        if (!fromModal) openStudentProfileModal();
        return null;
      }
      const res = await autoSyncPbdActivity({
        idAktiviti: "PROFIL_DIAGNOSTIK",
        jenisAktiviti: "Diagnostik PBD",
        tajukBab: "Ringkasan 13 Bab KSSM"
      });
      if (fromModal && profModal) profModal.classList.add("hidden");
      return res;
    };

    const openProfTopBtn = document.getElementById("openStudentProfileBtn");
    const openProfSbBtn = document.getElementById("sidebarProfileWidget");
    const closeProfBtn = document.getElementById("closeStudentProfileBtn");
    if (openProfTopBtn) openProfTopBtn.addEventListener("click", openStudentProfileModal);
    if (openProfSbBtn) openProfSbBtn.addEventListener("click", () => { closeMobileSidebar(); openStudentProfileModal(); });
    if (closeProfBtn && profModal) {
      closeProfBtn.addEventListener("click", () => profModal.classList.add("hidden"));
      profModal.addEventListener("click", (e) => { if (e.target === profModal) profModal.classList.add("hidden"); });
    }
    if (profSchoolInp) {
      profSchoolInp.addEventListener("input", () => {
        updateProfileSchoolHint(profSchoolInp.value);
        syncProfileClassField(profSchoolInp.value, state.studentProfile?.className || "");
      });
      profSchoolInp.addEventListener("blur", () => {
        const norm = normalisasiKodSekolah(profSchoolInp.value);
        if (norm) profSchoolInp.value = norm;
        updateProfileSchoolHint(profSchoolInp.value);
        syncProfileClassField(profSchoolInp.value, state.studentProfile?.className || "");
      });
    }
    if (profQuickBtn && profSchoolInp) {
      profQuickBtn.addEventListener("click", () => {
        profSchoolInp.value = normalisasiKodSekolah(DEFAULT_SCHOOL_CODE);
        updateProfileSchoolHint(profSchoolInp.value);
        syncProfileClassField(profSchoolInp.value, "");
        if (profClassSel) profClassSel.focus();
      });
    }
    if (profClassSel && profClassCustom) {
      profClassSel.addEventListener("change", () => {
        const isCust = profClassSel.value === "__CUSTOM__";
        profClassCustom.classList.toggle("hidden", !isCust);
        if (isCust) profClassCustom.focus();
      });
    }
    [profNameInp, profClassCustom, profClassOther].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", () => {
        const pos = el.selectionStart;
        el.value = el.value.toUpperCase();
        try { el.setSelectionRange(pos, pos); } catch (_) {}
      });
    });
    const saveProfBtn = document.getElementById("saveStudentProfileBtn");
    if (saveProfBtn) {
      saveProfBtn.addEventListener("click", () => {
        const savedP = saveProfileFromModal();
        if (savedP) {
          if (profModal) profModal.classList.add("hidden");
          showToast(`👤 Profil aktif: ${savedP.name} • ${savedP.className} (${savedP.schoolCode})§§👤 Active profile: ${savedP.name} • ${savedP.className} (${savedP.schoolCode})`);
        }
      });
    }
    const submitProfPbdBtn = document.getElementById("submitProfilePbdBtn");
    if (submitProfPbdBtn) {
      submitProfPbdBtn.addEventListener("click", () => window.submitStudentPbdRecord(true));
    }

    window.addEventListener("online", () => flushPbdOfflineQueue(true));

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("chapterSidebar").classList.toggle("open");
      document.getElementById("sidebarBackdrop").classList.toggle("hidden");
    });
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");
    if (closeSidebarBtn) closeSidebarBtn.addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

    // Butang Kecilkan / Luaskan Bar Sisi Desktop (Collapsible Smart Sidebar)
    const sidebarCollapseBtn = document.getElementById("sidebarCollapseBtn");
    if (sidebarCollapseBtn) {
      sidebarCollapseBtn.addEventListener("click", () => {
        state.settings.sidebarCollapsed = !state.settings.sidebarCollapsed;
        persistStore();
        applyThemeAndSettings();
        setTimeout(() => window.dispatchEvent(new Event("resize")), 240);
      });
    }

    // Sistem Togol Bahasa Pintar (BM | EN | DLP) — tanpa merosakkan simulasi 3D aktif
    function setLangMode(mode) {
      const valid = ["bm", "en", "dlp"].includes(mode) ? mode : "bm";
      state.settings.langMode = valid;
      if (BI && typeof BI.setLang === "function") BI.setLang(valid);
      persistStore();
      applyThemeAndSettings();
      if (BI && typeof BI.normalizeDom === "function") BI.normalizeDom(document.body);
      // Kemas kini paparan senarai yang menggunakan <option> teks biasa tanpa menjejaskan kanvas 3D
      if (state.mode === "student" && state.studentSubView === "masterAmali") {
        const mView = document.getElementById("masterAmaliView");
        if (mView) renderMasterAmaliView(mView);
      } else if (state.mode === "teacher") {
        renderTeacherCms();
      }
      const msgMap = {
        bm: "Paparan Bahasa Melayu diaktifkan",
        en: "English display mode enabled",
        dlp: "Mod Dwibahasa DLP (BM + EN) diaktifkan§§DLP Bilingual mode (BM + EN) enabled"
      };
      showToast(msgMap[valid]);
    }
    document.querySelectorAll("#langToggleGroup [data-lang-mode]").forEach((b) => {
      b.addEventListener("click", () => setLangMode(b.dataset.langMode));
    });

    // Butang Togol Pantas Mod Projektor LCD Kelas (Kertas Makmal • Mod Terang • A+ • Runtuh Bar Sisi)
    const projectorBtn = document.getElementById("projectorModeBtn");
    if (projectorBtn) {
      projectorBtn.addEventListener("click", () => {
        if (!state.settings.projectorMode) {
          state.settings.projectorPrevSettings = {
            themeColor: state.settings.themeColor || "blue",
            darkMode: !!state.settings.darkMode,
            fontSize: state.settings.fontSize || "md",
            sidebarCollapsed: !!state.settings.sidebarCollapsed
          };
          state.settings.projectorMode = true;
          state.settings.themeColor = "sepia";
          state.settings.darkMode = false;
          state.settings.fontSize = "lg";
          state.settings.sidebarCollapsed = true;
          closeMobileSidebar();
          persistStore();
          applyThemeAndSettings();
          setTimeout(() => window.dispatchEvent(new Event("resize")), 240);
          showToast("📽️ Mod Projektor diaktifkan (Kertas Makmal • A+ • Ruang Penuh)§§📽️ Projector Mode ON (Lab Paper • A+ • Full Width)");
        } else {
          const prev = state.settings.projectorPrevSettings || {
            themeColor: "blue",
            darkMode: true,
            fontSize: "md",
            sidebarCollapsed: false
          };
          state.settings.projectorMode = false;
          state.settings.themeColor = prev.themeColor || "blue";
          state.settings.darkMode = !!prev.darkMode;
          state.settings.fontSize = prev.fontSize || "md";
          state.settings.sidebarCollapsed = !!prev.sidebarCollapsed;
          state.settings.projectorPrevSettings = null;
          persistStore();
          applyThemeAndSettings();
          setTimeout(() => window.dispatchEvent(new Event("resize")), 240);
          showToast("Mod Projektor dimatikan — tetapan sebelum ini dipulihkan§§Projector Mode OFF — previous settings restored");
        }
      });
    }

    // Pintasan papan kekunci Ctrl+K / '/' untuk carian pantas
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const inp = document.getElementById("globalSearchInput");
        if (inp && inp.offsetParent !== null) {
          inp.focus();
          inp.select();
        } else {
          const mobBar = document.getElementById("mobileSearchBar");
          const mobInp = document.getElementById("mobileSearchInput");
          if (mobBar && mobInp) {
            mobBar.classList.remove("hidden");
            mobInp.focus();
          }
        }
      }
    });

    document.getElementById("brandHomeBtn").addEventListener("click", () => {
      state.mode = "student"; state.studentSubView = "chapter";
      updateViewMode(); renderSidebar(); renderWorkspace();
    });

    document.getElementById("darkModeToggleBtn").addEventListener("click", () => {
      state.settings.darkMode = !state.settings.darkMode;
      persistStore(); applyThemeAndSettings();
    });

    // Pemilih Tema Website Pelajar (6 Tema + Mod Cahaya + Saiz Teks)
    const themeBtn = document.getElementById("themePickerBtn");
    const themePop = document.getElementById("themePickerPopover");
    const closeThemePop = document.getElementById("closeThemePopBtn");
    const THEME_NAMES = {
      blue: "Sian Kuantum§§Quantum Cyan",
      emerald: "Zamrud Bio§§Bio Emerald",
      purple: "Plasma Ungu§§Purple Plasma",
      rose: "Indikator Ros§§Rose Indicator",
      amber: "Foton Ambar§§Amber Photon",
      sepia: "Kertas Makmal§§Lab Paper"
    };
    if (themeBtn && themePop) {
      themeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isHidden = themePop.classList.toggle("hidden");
        themeBtn.setAttribute("aria-expanded", String(!isHidden));
      });
      if (closeThemePop) closeThemePop.addEventListener("click", () => { themePop.classList.add("hidden"); themeBtn.setAttribute("aria-expanded", "false"); });
      document.addEventListener("click", (e) => {
        if (!themePop.classList.contains("hidden") && !themePop.contains(e.target) && e.target !== themeBtn) {
          themePop.classList.add("hidden");
          themeBtn.setAttribute("aria-expanded", "false");
        }
      });
      themePop.querySelectorAll("[data-pick-theme]").forEach((b) => {
        b.addEventListener("click", () => {
          state.settings.themeColor = b.dataset.pickTheme;
          persistStore(); applyThemeAndSettings();
          const tName = THEME_NAMES[b.dataset.pickTheme] || b.dataset.pickTheme;
          showToast(`Tema ditukar kepada: ${BI ? BI.bmOnly(tName) : tName}§§Theme changed to: ${BI ? (BI.enOnly(tName) || tName) : tName}`);
        });
      });
      themePop.querySelectorAll("[data-pick-dark]").forEach((b) => {
        b.addEventListener("click", () => {
          state.settings.darkMode = b.dataset.pickDark === "true";
          persistStore(); applyThemeAndSettings();
        });
      });
      themePop.querySelectorAll("[data-pick-font]").forEach((b) => {
        b.addEventListener("click", () => {
          state.settings.fontSize = b.dataset.pickFont;
          persistStore(); applyThemeAndSettings();
        });
      });
    }

    // Bar Navigasi Bawah Smartphone (Bab / Nota / Amali / Simulasi / Kuiz)
    document.querySelectorAll("#mobileBottomNav [data-mbn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.mbn;
        if (action === "menu") {
          document.getElementById("chapterSidebar").classList.toggle("open");
          document.getElementById("sidebarBackdrop").classList.toggle("hidden");
          return;
        }
        state.mode = "student";
        state.studentSubView = "chapter";
        state.activeWsTab = action;
        closeMobileSidebar();
        updateViewMode();
        renderSidebar();
        renderWorkspace();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const fontCycleBtn = document.getElementById("fontSizeCycleBtn");
    if (fontCycleBtn) {
      fontCycleBtn.addEventListener("click", () => {
        const order = ["sm", "md", "lg"];
        const labelsBm = { sm: "Kecil (A-)", md: "Sederhana (A)", lg: "Besar (A+)" };
        const labelsEn = { sm: "Small (A-)", md: "Medium (A)", lg: "Large (A+)" };
        const curr = state.settings.fontSize || "md";
        const next = order[(order.indexOf(curr) + 1) % order.length];
        state.settings.fontSize = next;
        persistStore();
        applyThemeAndSettings();
        showToast(`Saiz teks ditukar kepada: ${labelsBm[next]}§§Text size changed to: ${labelsEn[next]}`);
      });
    }

    const backToTopBtn = document.getElementById("backToTopBtn");
    if (backToTopBtn) {
      window.addEventListener("scroll", () => {
        backToTopBtn.classList.toggle("hidden", window.scrollY < 320);
      }, { passive: true });
      backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    const spmRefModal = document.getElementById("spmRefModal");
    const openRefBtn = document.getElementById("openSpmRefBtn");
    const closeRefBtn = document.getElementById("closeSpmRefBtn");
    if (openRefBtn && spmRefModal) {
      openRefBtn.addEventListener("click", () => {
        renderSpmRefTab("pt");
        spmRefModal.classList.remove("hidden");
      });
    }
    if (closeRefBtn && spmRefModal) {
      closeRefBtn.addEventListener("click", () => spmRefModal.classList.add("hidden"));
      spmRefModal.addEventListener("click", (e) => { if (e.target === spmRefModal) spmRefModal.classList.add("hidden"); });
    }
    document.querySelectorAll("#spmRefTabs [data-ref-tab]").forEach((btn) => {
      btn.addEventListener("click", () => renderSpmRefTab(btn.dataset.refTab));
    });

    document.getElementById("btnForm4").addEventListener("click", () => {
      state.selectedForm = 4;
      state.activeQuizSlotFilter = "ALL";
      state.quizPage = 1;
      if (state.studentSubView === "masterAmali") {
        state.masterFilters.form = "4";
      } else {
        state.studentSubView = "chapter";
        const curCh = getChapterById(state.selectedChapterId);
        if (!curCh || curCh.form !== 4) state.selectedChapterId = "T4-B1";
      }
      renderSidebar();
      renderWorkspace();
    });
    document.getElementById("btnForm5").addEventListener("click", () => {
      state.selectedForm = 5;
      state.activeQuizSlotFilter = "ALL";
      state.quizPage = 1;
      if (state.studentSubView === "masterAmali") {
        state.masterFilters.form = "5";
      } else {
        state.studentSubView = "chapter";
        const curCh = getChapterById(state.selectedChapterId);
        if (!curCh || curCh.form !== 5) state.selectedChapterId = "T5-B1";
      }
      renderSidebar();
      renderWorkspace();
    });
    const btnFormAll = document.getElementById("btnFormAll");
    if (btnFormAll) {
      btnFormAll.addEventListener("click", () => {
        state.selectedForm = "ALL";
        if (state.studentSubView === "masterAmali") {
          state.masterFilters.form = "ALL";
        }
        renderSidebar();
        renderWorkspace();
      });
    }
    const btnClinic = document.getElementById("btnBasicClinic");
    if (btnClinic) btnClinic.addEventListener("click", () => { state.studentSubView = "basicClinic"; closeMobileSidebar(); renderSidebar(); renderWorkspace(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    const btnDiag = document.getElementById("btnDiagReport");
    const openDiagView = () => { state.studentSubView = "diagReport"; closeMobileSidebar(); renderSidebar(); renderWorkspace(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    if (btnDiag) btnDiag.addEventListener("click", openDiagView);
    const sbDiagWidget = document.getElementById("sidebarDiagWidget");
    if (sbDiagWidget) sbDiagWidget.addEventListener("click", openDiagView);
    document.getElementById("btnMasterAmali").addEventListener("click", () => {
      state.studentSubView = "masterAmali";
      state.masterFilters.form = state.selectedForm === 4 ? "4" : state.selectedForm === 5 ? "5" : "ALL";
      closeMobileSidebar();
      renderSidebar();
      renderWorkspace();
    });
    document.getElementById("btnSpmQuick").addEventListener("click", () => { state.studentSubView = "chapter"; state.activeWsTab = "spm"; closeMobileSidebar(); renderSidebar(); renderWorkspace(); });

    const schemeModal = document.getElementById("schemeModal");
    const closeSchemeBtn = document.getElementById("closeSchemeModalBtn");
    if (closeSchemeBtn && schemeModal) {
      closeSchemeBtn.addEventListener("click", () => schemeModal.classList.add("hidden"));
      schemeModal.addEventListener("click", (e) => { if (e.target === schemeModal) schemeModal.classList.add("hidden"); });
    }

    document.getElementById("prevChapterBtn").addEventListener("click", () => {
      const idx = CHAPTERS.findIndex((c) => c.id === state.selectedChapterId);
      if (idx > 0) { const p = CHAPTERS[idx - 1]; state.selectedForm = p.form; state.selectedChapterId = p.id; state.activeQuizSlotFilter = "ALL"; state.quizPage = 1; renderSidebar(); renderWorkspace(); }
    });
    document.getElementById("nextChapterBtn").addEventListener("click", () => {
      const idx = CHAPTERS.findIndex((c) => c.id === state.selectedChapterId);
      if (idx < CHAPTERS.length - 1) { const n = CHAPTERS[idx + 1]; state.selectedForm = n.form; state.selectedChapterId = n.id; state.activeQuizSlotFilter = "ALL"; state.quizPage = 1; renderSidebar(); renderWorkspace(); }
    });

    document.querySelectorAll(".ws-tab-btn").forEach((b) => b.addEventListener("click", () => { state.activeWsTab = b.dataset.tab; renderWorkspace(); }));
    document.querySelectorAll(".cms-tab-btn").forEach((b) => b.addEventListener("click", () => { state.activeCmsTab = b.dataset.cmsTab; renderTeacherCms(); }));

    document.getElementById("modeSwitchBtn").addEventListener("click", () => {
      if (state.mode === "teacher") { state.mode = "student"; updateViewMode(); }
      else if (state.teacherUnlocked) { state.mode = "teacher"; updateViewMode(); }
      else {
        document.getElementById("teacherPasscodeInput").value = "";
        document.getElementById("authErrorMsg").classList.add("hidden");
        document.getElementById("teacherAuthModal").classList.remove("hidden");
      }
    });
    document.getElementById("backToStudentBtn").addEventListener("click", () => { state.mode = "student"; updateViewMode(); renderWorkspace(); });
    document.getElementById("closeAuthModalBtn").addEventListener("click", () => document.getElementById("teacherAuthModal").classList.add("hidden"));
    const verifyTeacherPasscode = (raw) => {
      const s = String(raw || "").trim();
      let h1 = 2166136261 >>> 0;
      let h2 = 5381 >>> 0;
      for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
        h2 = (Math.imul(h2, 33) ^ c) >>> 0;
      }
      const sig = `${h1.toString(16).padStart(8, "0")}-${h2.toString(16).padStart(8, "0")}`;
      return sig === "309e47a3-0990d52f";
    };
    const attemptTeacherLogin = () => {
      if (verifyTeacherPasscode(document.getElementById("teacherPasscodeInput").value)) {
        state.teacherUnlocked = true; state.mode = "teacher";
        document.getElementById("teacherPasscodeInput").value = "";
        document.getElementById("teacherAuthModal").classList.add("hidden");
        updateViewMode(); showToast("Berjaya masuk ke Mod Guru!§§Successfully entered Teacher Mode!");
      } else {
        document.getElementById("authErrorMsg").classList.remove("hidden");
      }
    };
    document.getElementById("submitAuthBtn").addEventListener("click", attemptTeacherLogin);
    document.getElementById("teacherPasscodeInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") attemptTeacherLogin();
    });

    const gSearch = document.getElementById("globalSearchInput");
    const gPanel = document.getElementById("searchResultsPanel");
    const clearBtn = document.getElementById("clearSearchBtn");
    const syncSmartSearch = (val) => {
      if (state.studentSubView === "masterAmali") {
        state.masterFilters.query = val;
        const mView = document.getElementById("masterAmaliView");
        if (mView) renderMasterAmaliView(mView);
      }
    };
    gSearch.addEventListener("input", () => {
      clearBtn.classList.toggle("hidden", !gSearch.value);
      runSearch(gSearch.value, gPanel);
      syncSmartSearch(gSearch.value);
    });
    clearBtn.addEventListener("click", () => {
      gSearch.value = "";
      clearBtn.classList.add("hidden");
      gPanel.classList.add("hidden");
      syncSmartSearch("");
    });

    document.getElementById("mobileSearchToggle").addEventListener("click", () => document.getElementById("mobileSearchBar").classList.toggle("hidden"));
    document.getElementById("mobileSearchInput").addEventListener("input", (e) => {
      runSearch(e.target.value, document.getElementById("mobileSearchResults"));
      syncSmartSearch(e.target.value);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    applyThemeAndSettings();
    renderSidebar();
    renderWorkspace();
    // Buka modal Profil Pelajar ChemLab secara automatik pada lawatan pertama jika tiada profil lengkap dalam localStorage
    const p = state.studentProfile || {};
    if (!p.name || !p.className || !normalisasiKodSekolah(p.schoolCode)) {
      if (typeof window.openStudentProfileModalGlobal === "function") {
        window.openStudentProfileModalGlobal();
      }
    } else {
      flushPbdOfflineQueue(false);
    }
  });
})();
