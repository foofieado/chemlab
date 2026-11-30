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

  const LS_KEY = "kimiaKssmDigital_v67_hud";
  const PREV_LS_KEYS = ["kimiaKssmDigital_v56_all46_amali_3d", "kimiaKssmDigital_v55_std_solution_3d", "kimiaKssmDigital_v54_alkali_chem_3d", "kimiaKssmDigital_v53_acid_chem_3d", "kimiaKssmDigital_v52_ph_conc_3d", "kimiaKssmDigital_v51_acid_alkali_water_3d", "kimiaKssmDigital_v50_period3_oxides_3d", "kimiaKssmDigital_v49_solubility_temp_3d", "kimiaKssmDigital_v48_heat_salt_3d", "kimiaKssmDigital_v47_elec_factors_3d", "kimiaKssmDigital_v46_heat_combustion_3d", "kimiaKssmDigital_v45_latex_soap_3d", "kimiaKssmDigital_v44_heat_prec_disp_3d", "kimiaKssmDigital_v43_ester_ox_3d", "kimiaKssmDigital_v42_all_kssm_3d", "kimiaKssmDigital_v41_rusting_3d", "kimiaKssmDigital_v40_qual_analysis_3d", "kimiaKssmDigital_v39_vulcanization_3d", "kimiaKssmDigital_v38_heat_neut_3d", "kimiaKssmDigital_v37_rate_conc_3d", "kimiaKssmDigital_v36_galvanic_3d", "kimiaKssmDigital_v35_salt_prep_3d", "kimiaKssmDigital_v34_electrolysis_3d", "kimiaKssmDigital_v33_rate_temp_3d", "kimiaKssmDigital_v32_titration_3d", "kimiaKssmDigital_v31_chemquest_full", "kimiaKssmDigital_v30_chemquest_2025", "kimiaKssmDigital_v29_iupac_amali_mobile", "kimiaKssmDigital_v28_t5_all_sims", "kimiaKssmDigital_v27_t5b1_redox", "kimiaKssmDigital_v26_ionic_eq_sim", "kimiaKssmDigital_v25_b8_materials", "kimiaKssmDigital_v24_b7_acid_graph", "kimiaKssmDigital_v23_b7_rate", "kimiaKssmDigital_v22_gas_anion", "kimiaKssmDigital_v21_bond_sim", "kimiaKssmDigital_v20_kssm_eq", "kimiaKssmDigital_v19_ux_kssm", "kimiaKssmDigital_v18_rajah_kssm", "kimiaKssmDigital_v17_audit_kssm", "kimiaKssmDigital_v16_istilah_kssm", "kimiaKssmDigital_v15_spm_skema", "kimiaKssmDigital_v14_spm_trials", "kimiaKssmDigital_v13_spm_complete", "kimiaKssmDigital_v12_amali_bruv", "kimiaKssmDigital_v11_bento_visual"];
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
  const initialSettings = Object.assign(
    {},
    DEFAULT_SETTINGS,
    { themeColor: "blue", darkMode: true },
    saved?.settings || {},
    isFreshHudMigration ? { darkMode: true, themeColor: "blue" } : {}
  );
  if (["KimiaKSSM Digital", "AlkimiaLab", "Alkimia Mutiara"].includes(initialSettings.siteTitle)) {
    initialSettings.siteTitle = DEFAULT_SETTINGS.siteTitle;
  }
  if (initialSettings.siteSubtitle === "Panitia Kimia — Portal Pembelajaran Interaktif") {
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
    mode: "student",
    studentSubView: "chapter",
    selectedForm: 4,
    selectedChapterId: "T4-B2",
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
          clinicPlanChecks: state.clinicPlanChecks
        })
      );
      const badge = document.getElementById("cloudStatusBadge");
      if (badge) badge.innerHTML = `<span class="status-dot"></span><span>Disimpan</span>`;
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const getChapterById = (id) => CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];

  function showToast(msg, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = `toast ${type === "error" ? "error" : ""}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function showConfirmModal(title, message, onOk) {
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmMessage").textContent = message;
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

    // Penyelarasan mod paparan peranti (Auto / Laptop / Telefon Pintar) & bar sisi boleh lipat
    const devMode = s.deviceView || "auto";
    html.classList.remove("device-laptop", "device-mobile");
    if (devMode === "laptop") html.classList.add("device-laptop");
    else if (devMode === "mobile") html.classList.add("device-mobile");

    html.classList.toggle("sidebar-collapsed", !!s.sidebarCollapsed);
    const sbColBtn = document.getElementById("sidebarCollapseBtn");
    if (sbColBtn) {
      sbColBtn.classList.toggle("is-collapsed", !!s.sidebarCollapsed);
      sbColBtn.setAttribute("aria-expanded", String(!s.sidebarCollapsed));
      sbColBtn.title = s.sidebarCollapsed ? "Luaskan Bar Sisi Bab" : "Kecilkan Bar Sisi (Mod Fokus Penuh)";
    }

    document.querySelectorAll("[data-device-mode]").forEach((b) => {
      const m = b.dataset.deviceMode;
      const isAct = (devMode === "mobile" && m === "mobile") || (devMode !== "mobile" && m === "laptop");
      b.classList.toggle("active", isAct);
    });
    document.querySelectorAll("#themePickerPopover [data-pick-device]").forEach((b) => {
      b.classList.toggle("btn-brand", b.dataset.pickDevice === devMode);
    });

    document.getElementById("headerSiteTitle").textContent = s.siteTitle;
    document.getElementById("headerSiteSubtitle").textContent = s.siteSubtitle;
    document.getElementById("footerSiteTitle").textContent = s.siteTitle;
    document.title = `${s.siteTitle} — ${s.siteSubtitle}`;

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
    tEl.textContent = title;
    bEl.innerHTML = bodyHtml;
    modal.classList.remove("hidden");
  }

  function openAmaliScheme(a) {
    if (!a) return;
    openSchemeModal(`Skema Amali • SP ${a.spCode} (T${a.form})`, `
      <div class="def-box"><strong>Tajuk:</strong> ${escapeHtml(a.title)}</div>
      <div class="grid-2">
        <div class="info-tile"><strong class="label">Tujuan</strong>${escapeHtml(a.tujuan || "—")}</div>
        <div class="info-tile"><strong class="label">Pernyataan Masalah</strong>${escapeHtml(a.masalah || "—")}</div>
      </div>
      <div class="tip-box"><strong>Hipotesis (Skema):</strong> ${escapeHtml(a.hipotesis || "—")}</div>
      <div class="grid-3">
        <div class="info-tile tile-pm"><strong class="label">PM</strong>${escapeHtml(a.pm || "—")}</div>
        <div class="info-tile tile-pb"><strong class="label">PB</strong>${escapeHtml(a.pb || "—")}</div>
        <div class="info-tile tile-pd"><strong class="label">PD</strong>${escapeHtml(a.pd || "—")}</div>
      </div>
      <div class="def-box" style="border-left-color:#10B981;"><strong>Kesimpulan / Pemerhatian Skema SPM:</strong> ${escapeHtml(a.kesimpulan || "—")}</div>
    `);
  }

  function openQuizScheme(q, qNum) {
    if (!q) return;
    const letter = String.fromCharCode(65 + (q.correctIndex || 0));
    const optText = Array.isArray(q.options) && q.options[q.correctIndex] ? q.options[q.correctIndex] : `Pilihan ${letter}`;
    openSchemeModal(`Skema Soalan ${qNum || ""}`, `
      <div class="info-tile"><strong class="label">Soalan</strong>${escapeHtml(q.question || "")}</div>
      <div class="tip-box" style="font-size:1rem;"><strong>✓ Jawapan Tepat: ${letter}</strong> — ${escapeHtml(optText)}</div>
      <div class="def-box"><strong>Penjelasan Skema SPM:</strong> ${escapeHtml(q.explanation || "Tiada penjelasan tambahan.")}</div>
    `);
  }

  function renderSidebar() {
    document.getElementById("btnForm4").classList.toggle("active", state.selectedForm === 4);
    document.getElementById("btnForm5").classList.toggle("active", state.selectedForm === 5);
    const btnFormAll = document.getElementById("btnFormAll");
    if (btnFormAll) btnFormAll.classList.toggle("active", state.selectedForm === "ALL");

    const sbLbl = document.getElementById("sidebarFormLabel");
    if (sbLbl) {
      sbLbl.textContent = state.selectedForm === 4
        ? "⚛️ BAB TINGKATAN 4 (1.0–8.0)"
        : state.selectedForm === 5
          ? "⚛️ BAB TINGKATAN 5 (1.0–5.0)"
          : "⚛️ SEMUA BAB KSSM (T4 & T5)";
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
    if (diagBadge && window.KIMIA_PRO) {
      const diagPct = window.KIMIA_PRO.computeDiagnostics(state, CHAPTERS, SPM_BANK).overallMastery;
      diagBadge.textContent = `${diagPct}%`;
      const diagBar = document.getElementById("diagQuickBar");
      if (diagBar) diagBar.style.width = `${Math.max(4, diagPct)}%`;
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

    document.getElementById("sidebarStatsText").textContent = `${doneAmali}/${totalAmali} Amali`;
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
            <small>${aCount} Amali &bull; ${sCount} Simulasi &bull; ${qCount} Kuiz</small>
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
            <span class="mcp-title">${escapeHtml(ch.title)}</span>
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
        () => {
          state.studentSubView = "basicClinic";
          renderSidebar();
          renderWorkspace();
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
    document.getElementById("wsFormBadge").textContent = `Tingkatan ${ch.form}`;
    document.getElementById("wsChapterCode").textContent = `Bab ${ch.code}`;
    document.getElementById("wsThemeBadge").textContent = `Tema: ${ch.theme}`;
    document.getElementById("wsChapterTitle").textContent = ch.title;
    document.getElementById("wsChapterDesc").textContent = ch.desc;

    const chNotes = state.notes.filter((n) => n.chapterId === ch.id);
    const chAmali = state.amali.filter((a) => a.chapterId === ch.id);
    const chSims = state.simulations.filter((s) => s.chapterId === ch.id);
    const chQuests = state.questions.filter((q) => q.chapterId === ch.id);
    const chMods = state.modules.filter((m) => m.chapterId === ch.id);

    document.getElementById("countNota").textContent = chNotes.length;
    document.getElementById("countAmali").textContent = chAmali.length;
    document.getElementById("countSimulasi").textContent = chSims.length;
    document.getElementById("countModul").textContent = chQuests.length;
    document.getElementById("countBahan").textContent = chMods.length;
    document.getElementById("countSpm").textContent = SPM_BANK.kertas1.length + SPM_BANK.kertas2.length + SPM_BANK.kertas3.length + state.spmPapers.length;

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
          <strong>${escapeHtml(title || "Infografik Visual")}</strong>
          <button type="button" class="icon-btn sm" id="closeLightboxBtn" aria-label="Tutup">✕</button>
        </div>
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title || "Infografik")}" />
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
              <span class="visual-badge">${escapeHtml(vis.badge || "RAJAH")}</span>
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
              <span class="visual-badge">${escapeHtml(vis.badge || "INFOGRAFIK")}</span>
              <span class="visual-title">${escapeHtml(vis.title)}</span>
            </div>
            <button type="button" class="btn btn-light btn-sm no-print lightbox-trigger-btn" data-lb-src="${escapeHtml(vis.src)}" data-lb-title="${escapeHtml(vis.title)}">🔍 Besarkan</button>
          </div>
          <div class="infographic-wrap lightbox-trigger-btn" data-lb-src="${escapeHtml(vis.src)}" data-lb-title="${escapeHtml(vis.title)}">
            <img src="${escapeHtml(vis.src)}" alt="${escapeHtml(vis.title)}" class="infographic-img" loading="lazy" />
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
            <span class="mm-badge">🧠 PETA MINDA</span>
            <span class="mm-title">${escapeHtml(mm.title || "Peta Konsep")}</span>
          </div>
          ${mm.root ? `<div class="mm-root-wrap"><div class="mm-root">${escapeHtml(mm.root)}</div></div>` : ""}
          <div class="mm-branches">
            ${mm.branches
              .map(
                (b) => `
              <div class="mm-branch mm-${escapeHtml(b.color || "lime")}">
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
            <span class="mm-badge">🔀 CARTA ALIR</span>
            <span class="mm-title">${escapeHtml(mm.title || "Aliran Proses")}</span>
          </div>
          <div class="mm-flow">
            ${mm.steps
              .map(
                (st, idx) => `
              ${idx > 0 ? `<div class="mm-arrow" aria-hidden="true">&rarr;</div>` : ""}
              <div class="mm-step">
                <span class="mm-step-num">LANGKAH ${idx + 1}</span>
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
        const parenIdx = s.indexOf(" (");
        if (parenIdx > 0) return [s.slice(0, parenIdx), s.slice(parenIdx + 1)];
        const words = s.split(/\s+/);
        if (words.length <= 1) return [s, ""];
        const mid = Math.ceil(words.length / 2);
        return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
      };
      return `
        <div class="mindmap-box">
          <div class="mm-header">
            <span class="mm-badge">🔺 SEGI TIGA FORMULA</span>
            <span class="mm-title">${escapeHtml(mm.title || "Hubungan Formula")}</span>
          </div>
          <div class="mm-tri-grid">
            ${mm.triangles
              .map((t) => {
                const [top1, top2] = splitTwoLines(t.top);
                const [left1, left2] = splitTwoLines(t.left);
                const [right1, right2] = splitTwoLines(t.right);
                return `
              <div class="mm-tri-card">
                <span class="mm-tri-name">${escapeHtml(t.name)}</span>
                <svg viewBox="0 0 260 212" class="mm-tri-svg" role="img" aria-label="${escapeHtml(t.name)}: ${escapeHtml(t.top)} = ${escapeHtml(t.left)} darab ${escapeHtml(t.right)}">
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
                      ? `<text x="130" y="84" text-anchor="middle" class="tri-txt-top">${escapeHtml(top1)}</text>
                         <text x="130" y="98" text-anchor="middle" class="tri-txt-top-sub">${escapeHtml(top2)}</text>`
                      : `<text x="130" y="90" text-anchor="middle" class="tri-txt-top">${escapeHtml(top1)}</text>`
                  }
                  <!-- Teks Bawah Kiri -->
                  ${
                    left2
                      ? `<text x="76" y="155" text-anchor="middle" class="tri-txt-bot">${escapeHtml(left1)}</text>
                         <text x="74" y="170" text-anchor="middle" class="tri-txt-bot-sub">${escapeHtml(left2)}</text>`
                      : `<text x="76" y="162" text-anchor="middle" class="tri-txt-bot">${escapeHtml(left1)}</text>`
                  }
                  <!-- Teks Bawah Kanan -->
                  ${
                    right2
                      ? `<text x="184" y="155" text-anchor="middle" class="tri-txt-bot">${escapeHtml(right1)}</text>
                         <text x="186" y="170" text-anchor="middle" class="tri-txt-bot-sub">${escapeHtml(right2)}</text>`
                      : `<text x="184" y="162" text-anchor="middle" class="tri-txt-bot">${escapeHtml(right1)}</text>`
                  }
                </svg>
              </div>
            `;
              })
              .join("")}
          </div>
          <p class="mm-tri-guide">💡 <strong>Cara guna:</strong> Tutup kuantiti yang hendak dicari — garisan melintang bermaksud <strong>bahagi (÷)</strong> dan garisan menegak bermaksud <strong>darab (×)</strong>.</p>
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

  function formatInlineHighlight(line) {
    const safe = escapeHtml(line);
    const colonIdx = safe.indexOf(":");
    if (colonIdx > 0 && colonIdx <= 68 && !safe.slice(0, colonIdx).includes("→") && !safe.slice(0, colonIdx).includes("=")) {
      const head = safe.slice(0, colonIdx + 1);
      const rest = safe.slice(colonIdx + 1);
      return `<strong class="lead-key">${head}</strong>${rest}`;
    }
    return safe;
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
        const segments = trimmed.split(/\s*\|\s*/).map((s) => s.trim()).filter(Boolean);
        segments.forEach((seg) => parts.push(seg));
      });
    if (!parts.length) return "";
    const isFormulaOrEq =
      /[⇌]|(^[A-Za-z0-9()₀-₉⁺⁻\s]+→)|(\b[A-Z][a-z]?[₀-₉]*\s*\+)|(\b(pH|pOH|JAR|JMR|JFR|Q|ΔH|E°sel|M₁V₁|n|Kadar)\s*=)/m.test(text);
    const boxTitle = customTitle
      ? escapeHtml(customTitle)
      : isFormulaOrEq
        ? "⚗️ Persamaan Kimia &amp; Rumus Penting"
        : "📋 Ringkasan &amp; Panduan Penting";
    const rowsHtml = parts
      .map((line) => {
        const safe = escapeHtml(line);
        const colonIdx = safe.indexOf(":");
        if (colonIdx > 0 && colonIdx <= 62 && !safe.slice(0, colonIdx).includes("→")) {
          return `<div class="eq-line"><span class="eq-label">${safe.slice(0, colonIdx + 1)}</span> <span class="eq-formula">${safe.slice(colonIdx + 1).trim()}</span></div>`;
        }
        return `<div class="eq-line"><span class="eq-formula">${safe}</span></div>`;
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
    const lines = String(rawContent).split(/\n+/).map((l) => l.trim()).filter(Boolean);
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
    const lines = String(rawExample).split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const bodyHtml = lines
      .map((line) => {
        const isBullet = line.startsWith("•") || line.startsWith("- ");
        const clean = isBullet ? line.replace(/^[•\-]\s*/, "") : line;
        return `<div class="worked-line ${isBullet ? "is-bullet" : ""}">${formatInlineHighlight(clean)}</div>`;
      })
      .join("");
    return `
      <details class="note-subacc worked-acc">
        <summary>
          <span>📝 Contoh Pengiraan &amp; Jawapan Berstruktur SPM</span>
          <span class="subacc-hint">Klik untuk lihat langkah</span>
        </summary>
        <div class="worked-box worked-inner">${bodyHtml}</div>
      </details>
    `;
  }

  function renderNotesTab(container, notes) {
    if (!notes.length) {
      container.innerHTML = renderEmpty("Tiada nota bagi bab ini", "Guru boleh menambah nota baharu melalui Mod Guru.");
      return;
    }
    const readCount = notes.filter((n) => state.notesRead[n.id]).length;
    const indexHtml = `
      <div class="card note-toc-card stack-sm no-print">
        <div class="card-header" style="margin-bottom:0">
          <div>
            <span class="micro-label">SENARAI SUBTOPIK BAB INI (${notes.length} TOPIK)</span>
            <p class="muted-text" style="font-size:0.8rem;margin-top:0.15rem;">Klik mana-mana subtopik di bawah untuk membaca secara tersusun satu demi satu.</p>
          </div>
          <div class="btn-row">
            <span class="hero-pill pill-lime">✓ Dibaca: ${readCount} / ${notes.length}</span>
            <button id="toggleAllNotesBtn" class="btn btn-light btn-sm" type="button" data-expanded="false">📂 Buka Semua</button>
            <button id="printNotesBtn" class="btn btn-light btn-sm" type="button">🖨 Cetak / PDF</button>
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
                    ${n.spCode ? `<small>${escapeHtml(n.spCode)}</small>` : ""}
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
                    <span>🎯 Objektif Pembelajaran (${n.objectives.length})</span>
                    <span class="subacc-hint">Klik untuk lihat</span>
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

          return `
            <details id="note-card-${n.id}" class="card note-card ${isRead ? "note-card-done" : ""}" ${isOpenByDefault ? "open" : ""}>
              <summary class="note-card-summary">
                <div class="note-summary-left">
                  <span class="note-index-badge">${idx + 1}</span>
                  <div>
                    ${n.spCode ? `<span class="sp-chip soft" style="font-size:0.68rem;padding:0.14rem 0.52rem;">${escapeHtml(n.spCode)}</span>` : ""}
                    <h3 class="note-summary-title">${escapeHtml(n.subtopic)}</h3>
                  </div>
                </div>
                <div class="note-summary-right no-print">
                  <label class="check-pill ${isRead ? "checked" : ""}" onclick="event.stopPropagation()">
                    <input type="checkbox" data-note-read="${n.id}" class="note-read-chk" ${isRead ? "checked" : ""} />
                    <span>${isRead ? "✓ Sudah Baca" : "Tanda Baca"}</span>
                  </label>
                  <span class="note-chevron" aria-hidden="true">▾</span>
                </div>
              </summary>
              <div class="note-card-body">
                ${objectivesHtml}
                ${n.definition ? `<div class="def-box"><span class="box-kicker">📌 Konsep Utama</span><p>${escapeHtml(n.definition)}</p></div>` : ""}
                ${eqHtml}
                ${visualHtml}
                ${mindMapHtml}
                ${bodyHtml ? `<div class="note-section-wrap"><span class="section-kicker">📖 Isi Penting &amp; Huraian</span>${bodyHtml}</div>` : ""}
                ${tablesHtml}
                ${workedHtml}
                ${n.spmTip ? `<div class="tip-box"><span class="box-kicker tip-kicker">🎯 Fokus Skema &amp; Tip Skor A+ SPM</span><p>${escapeHtml(n.spmTip)}</p></div>` : ""}
                <div class="note-card-footer no-print">
                  <button type="button" data-mark-next="${n.id}" ${nextNote ? `data-next-id="${nextNote.id}"` : ""} class="btn ${isRead ? "btn-light" : "btn-lime"} btn-sm note-done-next-btn">
                    ${nextNote ? (isRead ? `Seterusnya: ${escapeHtml(nextNote.subtopic.slice(0, 34))}${nextNote.subtopic.length > 34 ? "…" : ""} →` : "✓ Selesai &amp; Buka Topik Seterusnya →") : (isRead ? "✓ Topik Terakhir Selesai" : "✓ Tandakan Selesai Dibaca")}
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
        toggleAllBtn.textContent = shouldOpen ? "📁 Ringkaskan Semua" : "📂 Buka Semua";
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
          showToast("Tahniah! Semua nota dalam bab ini telah disemak.");
        }
      });
    });
  }

  /* ========================================================================
     TAB 2: AMALI WAJIB + SENARAI INDUK 44 AMALI
     ======================================================================== */
  function renderAmaliTab(container, amaliList) {
    if (!amaliList.length) {
      container.innerHTML = renderEmpty("Tiada amali wajib dalam bab ini", "Guru boleh menambah amali melalui Mod Guru.");
      return;
    }
    const k3Html = `
      <details class="amali-card">
        <summary>
          <div>
            <span class="hero-pill pill-amber">WAJIB TAHU KERTAS 3</span>
            <h3 style="margin-top:0.4rem;">📋 Panduan Skor A+ Ujian Amali Sains (Kertas 3 Kimia SPM)</h3>
          </div>
          <span class="sp-chip soft">Buka Panduan</span>
        </summary>
        <div class="amali-body">
          <div class="grid-2">
            <div class="info-tile"><strong class="label">1. Definisi Secara Operasi (DSO)</strong>Nyatakan <strong>apa yang diperhatikan/diukur</strong> (PB) apabila <strong>apa yang dilakukan</strong> (PM).</div>
            <div class="info-tile"><strong class="label">2. Tempat Perpuluhan Jadual</strong>Bacaan buret: <strong>2 tempat perpuluhan</strong> (24.50 cm³); Termometer / jam randik: <strong>1 tempat perpuluhan</strong> (31.5 °C).</div>
            <div class="info-tile"><strong class="label">3. Graf &amp; Kecerunan Tangen</strong>Paksi berlabel dengan unit, skala seragam (&ge; 50% kertas graf), segi tiga tangen besar dan tunjukkan Δy / Δx.</div>
            <div class="info-tile"><strong class="label">4. Langkah Berjaga-jaga</strong>Bilas buret dengan asid dan pipet dengan alkali; kacau campuran termokimia dengan termometer dan catat suhu maksimum serta-merta.</div>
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
                  <span class="sp-chip">SP ${escapeHtml(a.spCode)}</span>
                  <div>
                    <span class="micro-label">AMALI WAJIB BIL. ${a.bil} &bull; ${escapeHtml(a.theme)}</span>
                    <h3 style="font-size:1rem;margin-top:0.2rem;">${escapeHtml(a.title)}</h3>
                  </div>
                </div>
                <div class="btn-row" onclick="event.stopPropagation()">
                  ${state.teacherUnlocked ? `<button type="button" class="btn btn-scheme btn-sm amali-scheme-btn" data-scheme-amali="${a.id}" title="Buka Skema Amali (Mod Guru)">📋 Lihat Skema</button>` : ""}
                  <label class="check-pill ${done ? "checked" : ""}">
                    <input type="checkbox" data-amali-check="${a.id}" class="amali-done-chk" ${done ? "checked" : ""} />
                    <span>${done ? "✓ Selesai" : "Tanda"}</span>
                  </label>
                </div>
              </summary>
              <div class="amali-body">
                <div class="grid-2">
                  <div class="info-tile"><strong class="label">Tujuan</strong>${escapeHtml(a.tujuan)}</div>
                  <div class="info-tile"><strong class="label">Pernyataan Masalah</strong>${escapeHtml(a.masalah)}</div>
                </div>
                <div class="tip-box"><strong>Hipotesis:</strong> ${escapeHtml(a.hipotesis)}</div>
                <div class="grid-3">
                  <div class="info-tile tile-pm"><strong class="label">Dimanipulasikan (PM)</strong>${escapeHtml(a.pm)}</div>
                  <div class="info-tile tile-pb"><strong class="label">Bergerak Balas (PB)</strong>${escapeHtml(a.pb)}</div>
                  <div class="info-tile tile-pd"><strong class="label">Dimalarkan (PD)</strong>${escapeHtml(a.pd)}</div>
                </div>
                <div class="info-tile"><strong class="label">Bahan &amp; Radas</strong>${escapeHtml(a.bahanRadas)}</div>
                <div class="info-tile">
                  <strong class="label">Prosedur Eksperimen (Langkah Demi Langkah)</strong>
                  <div class="amali-step-list">
                    ${(a.prosedur || "").split("\n").map((s) => s.trim()).filter(Boolean).map((step, i) => `
                      <div class="amali-step-row">
                        <span class="amali-step-num">${i + 1}</span>
                        <span>${escapeHtml(step.replace(/^\d+\.\s*/, ""))}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>
                <div class="def-box"><strong>Kesimpulan / Pemerhatian:</strong> ${escapeHtml(a.kesimpulan)}</div>
                <div>
                  <button type="button" data-amali-sim-btn="${a.id}" data-sim-key="${simKey}" class="btn btn-brand amali-launch-sim-btn">🔬 Jalankan Simulasi Makmal Interaktif &amp; Visual Prosedur</button>
                  <div id="amali-sim-box-${a.id}" class="hidden stack-sm" style="margin-top:0.85rem;"></div>
                </div>
              </div>
            </details>
          `;
        })
        .join("");

    container.querySelectorAll(".amali-done-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        state.amaliCompleted[chk.dataset.amaliCheck] = chk.checked;
        persistStore();
        renderSidebar();
        renderWorkspace();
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
          btn.textContent = "🔬 Jalankan Simulasi Makmal Interaktif & Visual Prosedur";
          return;
        }
        box.classList.remove("hidden");
        btn.textContent = "✕ Tutup Simulasi Makmal";
        const amaliObj = state.amali.find((x) => x.id === amaliId);
        if (simKey && SIMS.SIM_HANDLERS[simKey]) {
          box.innerHTML = `<div id="amali-app-${amaliId}"></div><div id="amali-step-${amaliId}"></div>`;
          SIMS.SIM_HANDLERS[simKey](box.querySelector(`#amali-app-${amaliId}`), amaliObj);
          if (amaliObj) SIMS.mountProceduralAmaliSim(box.querySelector(`#amali-step-${amaliId}`), amaliObj);
        } else if (amaliObj) {
          SIMS.mountProceduralAmaliSim(box, amaliObj);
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
            <span class="hero-pill pill-lime">SENARAI INDUK DSKP KSSM</span>
            <span class="hero-pill pill-ink">100% SIMULASI 3D</span>
          </div>
          <h1 class="chapter-title master-hero-title">${totalCount} Amali Wajib &amp; Aktiviti Makmal Kimia (T4 &amp; T5)</h1>
          <p class="chapter-desc master-hero-desc">Klik mana-mana kad eksperimen untuk membuka prosedur &amp; makmal 3D, atau tandakan selesai terus pada kad.</p>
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
            <span class="hud-radial-kicker">SELESAI</span>
            <strong id="hudAmaliFraction" class="hud-radial-frac">${doneCount} / ${totalCount}</strong>
            <small>Amali DSKP</small>
          </div>
        </div>
      </section>

      <div class="card master-filter-bar">
        <div class="master-filter-row-top">
          <!-- Cip Status Sekali Klik (Quick Chips) -->
          <div class="status-chip-group" role="group" aria-label="Penapis Status Pantas">
            <button type="button" class="quick-status-chip ${mf.status === "ALL" ? "active" : ""}" data-status-chip="ALL">Semua (${totalCount})</button>
            <button type="button" class="quick-status-chip chip-done ${mf.status === "DONE" ? "active" : ""}" data-status-chip="DONE">✓ Selesai (${doneCount})</button>
            <button type="button" class="quick-status-chip chip-pend ${mf.status === "PENDING" ? "active" : ""}" data-status-chip="PENDING">⏳ Belum Selesai (${totalCount - doneCount})</button>
          </div>

          <div class="master-inline-selects">
            <select id="mfForm" class="select-field" aria-label="Tapis Tingkatan">
              <option value="ALL">Semua Tingkatan (${totalCount})</option>
              <option value="4" ${mf.form === "4" ? "selected" : ""}>Tingkatan 4 (${t4Count})</option>
              <option value="5" ${mf.form === "5" ? "selected" : ""}>Tingkatan 5 (${t5Count})</option>
            </select>
            <select id="mfTheme" class="select-field" aria-label="Tapis Tema">
              <option value="ALL">Semua Tema</option>
              ${themes.map((t) => `<option value="${escapeHtml(t)}" ${mf.theme === t ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
            </select>
            <button type="button" id="mfResetFiltersBtn" class="btn btn-light btn-sm" title="Set semula semua tapisan">↺ Reset Penapis</button>
          </div>

          <!-- Elemen selaras tersembunyi untuk keserasian ID sedia ada (#mfStatus & #mfQuery disegerakkan dengan carian atas) -->
          <select id="mfStatus" class="hud-hidden-sync" aria-hidden="true" tabindex="-1">
            <option value="ALL" ${mf.status === "ALL" ? "selected" : ""}>Semua</option>
            <option value="DONE" ${mf.status === "DONE" ? "selected" : ""}>Selesai</option>
            <option value="PENDING" ${mf.status === "PENDING" ? "selected" : ""}>Belum Selesai</option>
          </select>
          <input id="mfQuery" type="text" value="${escapeHtml(mf.query)}" class="hud-hidden-sync" aria-hidden="true" tabindex="-1" />
        </div>

        <div class="master-view-toolbar">
          <span class="master-count-chip">Menunjukkan <strong>${filtered.length}</strong> daripada <strong>${totalCount}</strong> aktiviti${mf.query.trim() ? ` &bull; Carian: "${escapeHtml(mf.query.trim())}"` : ""}</span>
          <div class="view-toggle-group" role="group" aria-label="Mod Paparan Kad">
            <button type="button" class="vt-btn ${viewMode === "grid" ? "active" : ""}" data-master-view="grid" title="Paparan Grid">⊞ <span>Grid</span></button>
            <button type="button" class="vt-btn ${viewMode === "list" ? "active" : ""}" data-master-view="list" title="Paparan Senarai">☰ <span>Senarai</span></button>
          </div>
        </div>
      </div>

      <div class="master-amali-collection ${viewMode === "grid" ? "is-grid" : "is-list"}">
        ${
          filtered
            .map((a) => {
              const done = !!state.amaliCompleted[a.id];
              const isT4 = String(a.form) === "4";
              return `
                <article class="amali-hud-card ${done ? "is-done" : ""}" data-goto-ch="${a.chapterId}" data-goto-amali="${a.id}" tabindex="0" role="button" aria-label="Buka ${escapeHtml(a.title)}">
                  <div class="ahc-top">
                    <div class="ahc-badges">
                      <span class="ahc-form-badge ${isT4 ? "t4" : "t5"}">T${a.form}</span>
                      <span class="ahc-sp-badge">SP ${escapeHtml(a.spCode)}</span>
                      <span class="ahc-theme-badge">${escapeHtml(a.theme)}</span>
                    </div>
                    <span class="ahc-3d-tag" title="Simulasi Makmal 3D Tersedia">3D</span>
                  </div>

                  <h3 class="ahc-title">${escapeHtml(a.title)}</h3>

                  <div class="ahc-foot">
                    <label class="ahc-done-toggle ${done ? "checked" : ""}" title="Tandakan eksperimen ini sebagai selesai">
                      <input type="checkbox" data-master-chk="${a.id}" class="master-amali-chk" ${done ? "checked" : ""} />
                      <span class="ahc-chk-box" aria-hidden="true">${done ? "✓" : ""}</span>
                      <span>${done ? "Selesai" : "Tandakan Selesai"}</span>
                    </label>

                    <div class="btn-row">
                      ${state.teacherUnlocked ? `<button type="button" data-scheme-amali="${a.id}" class="btn btn-scheme btn-sm master-scheme-btn" title="Lihat Skema Amali (Mod Guru)">📋 Lihat Skema</button>` : ""}
                      <button data-goto-ch="${a.chapterId}" data-goto-amali="${a.id}" class="btn btn-lime btn-sm goto-amali-btn" type="button">Buka &rarr;</button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join("") || `<div class="card muted-text" style="padding:2rem;text-align:center;">Tiada aktiviti sepadan dengan tapisan anda. Klik <strong>Reset Penapis</strong> untuk papar semula semua.</div>`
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
        state.amaliCompleted[chk.dataset.masterChk] = chk.checked;
        persistStore();
        renderSidebar();
        renderMasterAmaliView(container);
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
      container.innerHTML = renderEmpty("Tiada simulasi bagi bab ini", "Guru boleh menambah pautan simulasi PhET/HTML melalui Mod Guru.");
      return;
    }

    container.innerHTML = sims
      .map((s) => {
        if (s.type === "embed") {
          return `
            <div class="card stack-sm">
              <div class="card-header" style="margin-bottom:0">
                <div>
                  <span class="hero-pill pill-pink">SIMULASI INTERAKTIF PHET COLORADO</span>
                  <h3 style="margin-top:0.35rem;">${escapeHtml(s.title)}</h3>
                </div>
                <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-brand btn-sm">Buka Skrin Penuh ↗</a>
              </div>
              <p class="muted-text">${escapeHtml(s.desc)}</p>
              <iframe src="${escapeHtml(s.url)}" title="${escapeHtml(s.title)}" class="phet-frame" loading="lazy" allowfullscreen></iframe>
            </div>
          `;
        }
        return `
          <div class="card stack-sm">
            <div>
              <span class="hero-pill pill-lime">SIMULASI RADAS MAKMAL INTERAKTIF</span>
              <h3 style="margin-top:0.35rem;">${escapeHtml(s.title)}</h3>
              <p class="muted-text" style="margin-top:0.2rem;">${escapeHtml(s.desc)}</p>
            </div>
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
              const showCap = cap && !/^Rajah\s+[A-D]$/i.test(cap.trim());
              return `
                <button data-qid="${q.id}" data-oi="${oi}" class="${cls} quiz-opt-btn" type="button">
                  <div class="cq-opt-visual-head">
                    <span class="opt-key">${String.fromCharCode(65 + oi)}</span>
                    ${showCap ? `<span>${escapeHtml(cap)}</span>` : `<span class="muted-text" style="font-size:0.78rem;">Pilihan ${String.fromCharCode(65 + oi)}</span>`}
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
                <th style="width:44px;">Pilihan</th>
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
      container.innerHTML = renderEmpty("Tiada soalan kuiz bagi bab ini", "Guru boleh menambah soalan melalui Mod Guru.");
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
              <button type="button" data-q-src="ALL" class="subtab-btn ${state.activeQuizSourceFilter === "ALL" ? "active" : ""}">Semua Soalan (${quests.length})</button>
              <button type="button" data-q-src="CQ25" class="subtab-btn ${state.activeQuizSourceFilter === "CQ25" ? "active" : ""}">🧪 ChemQuest 2025 (${cqCount})</button>
              <button type="button" data-q-src="BASE" class="subtab-btn ${state.activeQuizSourceFilter === "BASE" ? "active" : ""}">📘 Kuiz Asas KSSM (${baseCount})</button>
            </div>
            <div class="btn-row">
              <select id="quizStatusFilterSel" class="select-field" style="width:auto;padding:0.38rem 0.7rem;font-size:0.8rem;">
                <option value="ALL" ${state.activeQuizStatusFilter === "ALL" ? "selected" : ""}>Semua Status (${slotFiltered.length})</option>
                <option value="UNANSWERED" ${state.activeQuizStatusFilter === "UNANSWERED" ? "selected" : ""}>Belum Dijawab (${unansweredCount})</option>
                <option value="WRONG" ${state.activeQuizStatusFilter === "WRONG" ? "selected" : ""}>Semak Yang Salah (${wrongCount})</option>
              </select>
              <select id="quizPageSizeSel" class="select-field" style="width:auto;padding:0.38rem 0.7rem;font-size:0.8rem;">
                <option value="15" ${pageSize === 15 ? "selected" : ""}>15 / halaman</option>
                <option value="30" ${pageSize === 30 ? "selected" : ""}>30 / halaman</option>
                <option value="9999" ${pageSize === 9999 ? "selected" : ""}>Tunjuk Semua</option>
              </select>
            </div>
          </div>
        `
        : "";

    const slotFilterHtml =
      slots.length > 1
        ? `
          <div class="slot-filter-bar">
            <button type="button" data-slot-filter="ALL" class="slot-filter-btn ${state.activeQuizSlotFilter === "ALL" ? "active" : ""}">Semua Subtopik (${sourceFiltered.length})</button>
            ${slots
              .map((sl) => {
                const cnt = sourceFiltered.filter((q) => q.slot === sl).length;
                const shortLabel = sl.replace(/^ChemQuest 2025 •\s*/i, "");
                return `<button type="button" data-slot-filter="${escapeHtml(sl)}" class="slot-filter-btn ${state.activeQuizSlotFilter === sl ? "active" : ""}">${escapeHtml(shortLabel)} (${cnt})</button>`;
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
          <span class="muted-text" style="font-size:0.8rem;">Menunjukkan soalan <strong>${startIdx + 1}–${Math.min(startIdx + pagedQuests.length, visibleQuests.length)}</strong> daripada <strong>${visibleQuests.length}</strong></span>
          <div class="cq-pager-btns">
            <button type="button" class="cq-page-btn" data-qpage="${state.quizPage - 1}" ${state.quizPage <= 1 ? "disabled" : ""}>&larr; Sebelum</button>
            ${pageNums
              .map((p) =>
                p === "..."
                  ? `<span class="muted-text" style="padding:0 0.25rem;">…</span>`
                  : `<button type="button" class="cq-page-btn ${p === state.quizPage ? "active" : ""}" data-qpage="${p}">${p}</button>`
              )
              .join("")}
            <button type="button" class="cq-page-btn" data-qpage="${state.quizPage + 1}" ${state.quizPage >= totalPages ? "disabled" : ""}>Seterusnya &rarr;</button>
          </div>
        </div>
      `;
    };

    const barHtml = `
      <div class="card stack-sm">
        <div class="quiz-toolbar" style="border:none;padding:0;box-shadow:none;background:transparent;">
          <div>
            <strong>Skor Penilaian Kendiri Bab Ini:</strong>
            <span class="hero-pill pill-lime" style="margin-left:0.4rem;">${correct} / ${answered} Betul (${quests.length} soalan)</span>
          </div>
          <button id="resetChQuizBtn" class="btn btn-danger btn-sm" type="button">🔄 Ulang Kuiz Bab Ini</button>
        </div>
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
                    <span class="sp-chip">SOALAN ${qNum}</span>
                    ${isCq ? `<span class="cq-source-badge">ChemQuest 2025</span>` : ""}
                    ${q.paperRef ? `<span class="cq-ref-badge">${escapeHtml(q.paperRef)}</span>` : ""}
                    ${slotLabel ? `<span class="hero-pill pill-amber">${escapeHtml(slotLabel)}</span>` : ""}
                  </div>
                  <div class="btn-row">
                    ${state.teacherUnlocked ? `<button type="button" class="btn btn-scheme btn-sm quiz-scheme-btn" data-scheme-qid="${q.id}" data-scheme-qnum="${qNum}" title="Buka Skema Jawapan (Mod Guru)">📋 Lihat Skema</button>` : ""}
                    ${
                      isAns
                        ? picked === q.correctIndex
                          ? `<span class="hero-pill pill-lime">✓ Tepat</span>`
                          : `<span class="hero-pill pill-pink">✕ Cuba Fahami Penjelasan</span>`
                        : ""
                    }
                  </div>
                </div>
                <p class="cq-q-text">${escapeHtml(q.question)}</p>
                ${q.svg ? `<div class="cq-diagram-box">${q.svg}</div>` : ""}
                ${q.table ? renderQuizTableHtml(q.table) : ""}
                ${q.questionAfter ? `<p class="cq-q-after">${escapeHtml(q.questionAfter)}</p>` : ""}
                ${renderQuizOptionsHtml(q, picked, isAns)}
                ${isAns ? `<div class="def-box"><strong>Penjelasan:</strong> ${escapeHtml(q.explanation)}</div>` : ""}
              </article>
            `;
          })
          .join("")
      : renderEmpty("Tiada soalan bagi penapis ini", "Cuba tukar penapis status atau subtopik di atas.");

    container.innerHTML = barHtml + pagerHtml + cardsHtml + (totalPages > 1 ? pagerHtml : "");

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

    container.querySelector("#resetChQuizBtn").addEventListener("click", () => {
      quests.forEach((q) => delete state.quizAnswers[q.id]);
      persistStore();
      renderWorkspace();
    });
    container.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      const pick = () => {
        state.quizAnswers[btn.dataset.qid] = +btn.dataset.oi;
        persistStore();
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
    if (!w) { showToast("Benarkan tetingkap pop-up untuk mencetak lembaran ulang kaji.", "error"); return; }
    w.document.write(`<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8"><title>Modul Ulang Kaji — ${escapeHtml(ch.title)}</title>
      <style>body{font-family:Segoe UI,Arial,sans-serif;max-width:820px;margin:24px auto;padding:0 16px;color:#111;line-height:1.5}
      h1{border-bottom:3px solid #1e3a8a;padding-bottom:8px}h2{background:#eef2ff;padding:6px 10px;border-left:4px solid #1e3a8a;margin-top:20px}
      .box{border:1px solid #cbd5e1;border-radius:6px;padding:10px 12px;margin:10px 0}.eq{font-family:Consolas,monospace;background:#f8fafc;padding:6px 8px;border-radius:4px;margin:6px 0}
      @media print{.noprint{display:none}}</style></head><body>
      <div class="noprint" style="margin-bottom:14px;"><button onclick="window.print()" style="padding:8px 16px;font-weight:700;cursor:pointer;">🖨 Cetak / Simpan sebagai PDF</button></div>
      <h1>Modul Ulang Kaji Kimia KSSM: Tingkatan ${ch.form} Bab ${escapeHtml(ch.code)} — ${escapeHtml(ch.title)}</h1>
      <p><strong>Tema:</strong> ${escapeHtml(ch.theme)} &bull; ${escapeHtml(ch.desc)}</p>
      <h2>1. Ringkasan Nota &amp; Rumus Utama (${chNotes.length} Topik)</h2>
      ${chNotes.map((n) => `<div class="box"><strong>${escapeHtml(n.spCode || "")} — ${escapeHtml(n.subtopic)}</strong>${n.definition ? `<p><em>Definisi:</em> ${escapeHtml(n.definition)}</p>` : ""}${n.equation ? `<div class="eq">${escapeHtml(n.equation)}</div>` : ""}${n.spmTip ? `<p><strong>Tip SPM:</strong> ${escapeHtml(n.spmTip)}</p>` : ""}</div>`).join("")}
      <h2>2. Senarai Amali Wajib &amp; Prosedur (${chAmali.length} Amali)</h2>
      ${chAmali.map((a) => `<div class="box"><strong>SP ${escapeHtml(a.spCode)}: ${escapeHtml(a.title)}</strong><p><strong>Hipotesis:</strong> ${escapeHtml(a.hipotesis)}</p><p><strong>Bahan &amp; Radas:</strong> ${escapeHtml(a.bahanRadas)}</p><p style="white-space:pre-line;"><strong>Prosedur:</strong>\n${escapeHtml(a.prosedur)}</p><p><strong>Kesimpulan:</strong> ${escapeHtml(a.kesimpulan)}</p></div>`).join("") || "<p>Tiada amali wajib khusus dalam bab ini.</p>"}
      <h2>3. Latihan Pengukuhan Pantas (${chQuests.length} Soalan)</h2>
      ${chQuests.map((q, i) => `<div class="box"><p><strong>${i + 1}. ${escapeHtml(q.question)}</strong></p><ol type="A">${q.options.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ol></div>`).join("")}
      <p style="font-size:0.8rem;color:#475569;margin-top:20px;"><strong>Skema Jawapan Latihan:</strong> ${chQuests.map((q, i) => `${i + 1}: ${String.fromCharCode(65 + q.correctIndex)}`).join(" | ")}</p>
      </body></html>`);
    w.document.close();
  }

  function renderDownloadModulesTab(container, mods) {
    if (!mods.length) {
      container.innerHTML = renderEmpty("Tiada modul bagi bab ini", "Guru boleh menambah pautan modul melalui Mod Guru.");
      return;
    }
    container.innerHTML = mods
      .map(
        (m) => `
        <div class="card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
          <div style="flex:1;min-width:240px;">
            <span class="sp-chip">${escapeHtml(m.format)}</span>
            <h3 style="margin-top:0.45rem;">${escapeHtml(m.title)}</h3>
            <p class="muted-text" style="margin-top:0.25rem;">${escapeHtml(m.desc)}</p>
          </div>
          <div class="btn-row">
            <button type="button" data-print-mod-ch="${escapeHtml(m.chapterId)}" class="btn btn-lime btn-sm print-mod-sheet-btn">🖨 Jana &amp; Cetak Lembaran PDF</button>
            ${
              m.url
                ? `<a href="${escapeHtml(m.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-brand btn-sm">⬇ Fail Guru ↗</a>`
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
            <span class="hero-pill pill-pink">BANK SOALAN PEPERIKSAAN SEBENAR &amp; KLON</span>
            <h3 style="margin-top:0.4rem;">Soalan Tahun Lepas &amp; Percubaan SPM Kimia</h3>
          </div>
          <div class="subtab-bar">
            <button data-spm-sub="kertas1" class="subtab-btn ${sub === "kertas1" ? "active" : ""}" type="button">Kertas 1: Objektif (${SPM_BANK.kertas1.length})</button>
            <button data-spm-sub="kertas2" class="subtab-btn ${sub === "kertas2" ? "active" : ""}" type="button">Kertas 2: Struktur &amp; Esei (${SPM_BANK.kertas2.length})</button>
            <button data-spm-sub="kertas3" class="subtab-btn ${sub === "kertas3" ? "active" : ""}" type="button">Kertas 3: Amali 4541/3 (${SPM_BANK.kertas3.length})</button>
            <button data-spm-sub="papers" class="subtab-btn ${sub === "papers" ? "active" : ""}" type="button">Set Percubaan Negeri (${state.spmPapers.length})</button>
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
        const wrongTopics = [...new Set(filtered.filter((q) => activePicks[q.id] !== q.answer).map((q) => `T${q.form} ${q.topic}`))];
        examResultBanner = `
          <div class="card stack-sm" style="border:2px solid var(--brand-600);background:var(--brand-50);">
            <div class="card-header" style="margin-bottom:0;">
              <div>
                <span class="hero-pill ${gr.pill}">KEPUTUSAN SIMULASI PEPERIKSAAN KERTAS 1 (4541/1)</span>
                <h3 style="margin-top:0.35rem;">Skor Anda: ${cor} / ${filtered.length} (${pct}%) &mdash; Gred ${gr.g} (${gr.label})</h3>
              </div>
              <button id="spmExamRetryBtn" class="btn btn-brand btn-sm" type="button">🔄 Ulang Peperiksaan</button>
            </div>
            <p class="muted-text" style="font-size:0.86rem;"><strong>Topik perlu diulang kaji (${wrongTopics.length}):</strong> ${wrongTopics.length ? escapeHtml(wrongTopics.slice(0, 8).join(" • ")) + (wrongTopics.length > 8 ? ` (+${wrongTopics.length - 8} lagi)` : "") : "Tiada! Semua jawapan tepat — tahniah!"}</p>
          </div>
        `;
      }

      bodyHtml = `
        <div class="card" style="padding:0.75rem 1rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;">
          <div class="btn-row">
            <button id="spmModePracticeBtn" class="btn btn-sm ${!isExam ? "btn-brand" : "btn-light"}" type="button">📖 Mod Latihan (Semak Serta-Merta)</button>
            <button id="spmModeExamBtn" class="btn btn-sm ${isExam ? "btn-pink" : "btn-light"}" type="button">🎯 Mod Peperiksaan Sebenar (40 Soalan &bull; 75 Min)</button>
          </div>
          ${isExam && !state.spmK1ExamSubmitted ? `<button id="spmExamSubmitBtn" class="btn btn-lime btn-sm" type="button">✅ Hantar &amp; Semak Kertas 1 (${ans}/${filtered.length})</button>` : ""}
        </div>
        ${examResultBanner}
        <div class="quiz-toolbar">
          <div class="btn-row">
            ${
              isExam
                ? `<span class="hero-pill pill-pink">MOD DEWAN PEPERIKSAAN 4541/1</span><span class="sp-chip soft">Dijawab: ${ans} / ${filtered.length}</span>`
                : `
                  <select id="spmK1Year" class="select-field" style="width:auto;">
                    <option value="all">Semua Tahun</option>
                    <option value="2024" ${state.spmK1FilterYear === "2024" ? "selected" : ""}>SPM 2024 (Klon)</option>
                    <option value="2023" ${state.spmK1FilterYear === "2023" ? "selected" : ""}>SPM 2023</option>
                    <option value="2022" ${state.spmK1FilterYear === "2022" ? "selected" : ""}>SPM 2022</option>
                    <option value="2021" ${state.spmK1FilterYear === "2021" ? "selected" : ""}>SPM 2021</option>
                  </select>
                  <select id="spmK1Form" class="select-field" style="width:auto;">
                    <option value="all">T4 &amp; T5</option>
                    <option value="4" ${state.spmK1FilterForm === "4" ? "selected" : ""}>Tingkatan 4</option>
                    <option value="5" ${state.spmK1FilterForm === "5" ? "selected" : ""}>Tingkatan 5</option>
                  </select>
                `
            }
          </div>
          <div class="btn-row">
            ${!isExam || state.spmK1ExamSubmitted ? `<span class="hero-pill pill-lime">Skor: ${cor} / ${isExam ? filtered.length : ans} (${filtered.length})</span>` : `<span class="hero-pill pill-amber">Jawapan Disorok Hingga Dihantar</span>`}
            <span class="hero-pill pill-ink" id="spmTimerTxt">⏱ ${fmt}</span>
            <button id="spmTimerBtn" class="btn btn-light btn-sm" type="button">${spmTimerHandle ? "Jeda" : isExam ? "Sambung Masa" : "Mula Pemasa"}</button>
            <button id="spmResetK1" class="btn btn-danger btn-sm" type="button">Ulang</button>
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
                  <span class="sp-chip">SOALAN ${i + 1}</span>
                  <span class="hero-pill pill-amber">SPM ${q.year}</span>
                  <span class="sp-chip soft">T${q.form} &bull; ${escapeHtml(q.topic)}</span>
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
                ${reveal ? `<div class="def-box"><strong>Langkah Kerja &amp; Penjelasan:</strong> ${escapeHtml(q.explanation)}</div>` : ""}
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
            <option value="all">Semua Bahagian (A, B &amp; C)</option>
            <option value="A" ${state.spmK2FilterSection === "A" ? "selected" : ""}>Bahagian A (Struktur)</option>
            <option value="B" ${state.spmK2FilterSection === "B" ? "selected" : ""}>Bahagian B (Esei Respons Terhad)</option>
            <option value="C" ${state.spmK2FilterSection === "C" ? "selected" : ""}>Bahagian C (Esei Eksperimen)</option>
          </select>
          <span class="hero-pill pill-lime">Markah Semak Kendiri: ${earnedM} / ${totalM} markah</span>
        </div>
        ${filtered
          .map((q, idx) => {
            const sumM = q.parts.reduce((a, p) => a + p.marks, 0);
            return `
              <article class="card stack-sm">
                <div class="card-header" style="margin-bottom:0">
                  <div class="btn-row">
                    <span class="sp-chip">BAHAGIAN ${q.section}</span>
                    <span class="hero-pill pill-pink">${q.year}</span>
                    <span class="sp-chip soft">T${q.form} &bull; ${escapeHtml(q.topic)}</span>
                  </div>
                  <span class="hero-pill pill-amber">${sumM} markah</span>
                </div>
                <p style="font-weight:700;white-space:pre-line;">${idx + 1}. ${escapeHtml(q.intro)}</p>
                ${q.parts
                  .map(
                    (part) => `
                    <div class="k2-part stack-sm">
                      <div class="card-header" style="margin-bottom:0">
                        <strong>${escapeHtml(part.label)}</strong>
                        <span class="sp-chip soft">[${part.marks}m]</span>
                      </div>
                      <textarea class="textarea-field" placeholder="Taip draf jawapan, persamaan kimia atau pengiraan anda di sini..."></textarea>
                      <div>
                        <button type="button" class="btn btn-brand btn-sm toggle-k2-btn" data-target="sch-${part.id}">Tunjuk Skema Jawapan Rasmi</button>
                      </div>
                      <div id="sch-${part.id}" class="k2-scheme hidden">
                        <strong>Skema Pemarkahan (Tandakan poin yang betul):</strong>
                        ${part.points
                          .map((pt, pi) => {
                            const key = `${part.id}-${pi}`;
                            return `<label class="scheme-item"><input type="checkbox" data-k2-chk="${key}" ${state.spmK2Checks[key] ? "checked" : ""} /><span><strong>P${pi + 1}:</strong> ${escapeHtml(pt)}</span></label>`;
                          })
                          .join("")}
                        <div class="tip-box" style="margin-top:0.65rem;"><strong>Nota Pemeriksa:</strong> ${escapeHtml(part.examinerNote)}</div>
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
            <strong>Latih Tubi Ujian Amali Sains (Kimia 4541/3):</strong>
            <span class="muted-text" style="margin-left:0.35rem;">Fokus DSO, tempat perpuluhan radas, pemboleh ubah &amp; langkah berjaga-jaga.</span>
          </div>
          <span class="hero-pill pill-lime">Markah Kertas 3: ${earnedK3} / ${totalK3} markah</span>
        </div>
        ${SPM_BANK.kertas3
          .map((q, idx) => {
            const sumM = q.parts.reduce((a, p) => a + p.marks, 0);
            return `
              <article class="card stack-sm">
                <div class="card-header" style="margin-bottom:0">
                  <div class="btn-row">
                    <span class="sp-chip">KERTAS 3 AMALI</span>
                    <span class="hero-pill pill-amber">${escapeHtml(q.year)}</span>
                    <span class="sp-chip soft">T${q.form} &bull; ${escapeHtml(q.topic)}</span>
                  </div>
                  <span class="hero-pill pill-lime">${sumM} markah</span>
                </div>
                <p style="font-weight:700;white-space:pre-line;">${idx + 1}. ${escapeHtml(q.intro)}</p>
                ${q.parts
                  .map(
                    (part) => `
                    <div class="k2-part stack-sm">
                      <div class="card-header" style="margin-bottom:0">
                        <strong>${escapeHtml(part.label)}</strong>
                        <span class="sp-chip soft">[${part.marks}m]</span>
                      </div>
                      <textarea class="textarea-field" placeholder="Taip jawapan Kertas 3 anda (pastikan DSO & tempat perpuluhan tepat)..."></textarea>
                      <div>
                        <button type="button" class="btn btn-brand btn-sm toggle-k2-btn" data-target="sch-${part.id}">Tunjuk Skema Kertas 3</button>
                      </div>
                      <div id="sch-${part.id}" class="k2-scheme hidden">
                        <strong>Skema Pemarkahan Amali (Tandakan poin betul):</strong>
                        ${part.points
                          .map((pt, pi) => {
                            const key = `${part.id}-${pi}`;
                            return `<label class="scheme-item"><input type="checkbox" data-k3-chk="${key}" ${state.spmK3Checks[key] ? "checked" : ""} /><span><strong>P${pi + 1}:</strong> ${escapeHtml(pt)}</span></label>`;
                          })
                          .join("")}
                        <div class="tip-box" style="margin-top:0.65rem;"><strong>Nota Pemeriksa Kertas 3:</strong> ${escapeHtml(part.examinerNote)}</div>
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
              <option value="all">Semua Tahun (${state.spmPapers.length} Set)</option>
              ${years.map((y) => `<option value="${escapeHtml(y)}" ${state.spmPapersFilterYear === y ? "selected" : ""}>Percubaan ${escapeHtml(y)}</option>`).join("")}
            </select>
            <input id="spmPapersSearch" type="text" value="${escapeHtml(state.spmPapersQuery || "")}" placeholder="Cari negeri / SBP / MRSM..." class="input-field" style="width:220px;" />
          </div>
          <div class="btn-row">
            <span class="hero-pill pill-lime">Dipapar: ${filteredPapers.length} / ${state.spmPapers.length} Set</span>
            <a href="https://gurubesar.my/himpunan-percubaan-spm-kimia/" target="_blank" rel="noopener noreferrer" class="btn btn-pink btn-sm">🌐 Direktori GuruBesar.my ↗</a>
          </div>
        </div>
        ${
          filteredPapers
            .map((p) => {
              const files = Array.isArray(p.files) && p.files.length ? p.files : [];
              const soalanBtns = files
                .filter((f) => f.kind !== "skema")
                .map((f) => `<a href="${escapeHtml(f.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-brand btn-sm">📄 ${escapeHtml(f.label)} ↗</a>`)
                .join("");
              const skemaBtns = files
                .filter((f) => f.kind === "skema")
                .map((f) => `<a href="${escapeHtml(f.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-lime btn-sm">✅ ${escapeHtml(f.label)} ↗</a>`)
                .join("");
              const fallbackBtns = !files.length
                ? `${p.questionUrl ? `<a href="${escapeHtml(p.questionUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-brand btn-sm">📄 Soalan ↗</a>` : `<span class="sp-chip soft">Pautan belum diisi guru</span>`}
                   ${p.schemeUrl ? `<a href="${escapeHtml(p.schemeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-lime btn-sm">✅ Skema Jawapan ↗</a>` : ""}`
                : "";
              return `
          <div class="card stack-sm">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <div style="flex:1;min-width:240px;">
                <div class="btn-row" style="margin-bottom:0.35rem;">
                  <span class="hero-pill pill-amber">${escapeHtml(p.year)}</span>
                  <span class="sp-chip soft">${escapeHtml(p.state)}</span>
                  <span class="sp-chip">${escapeHtml(p.paperType)}</span>
                </div>
                <h3>${escapeHtml(p.title)}</h3>
                <p class="muted-text" style="margin-top:0.2rem;">${escapeHtml(p.desc)}</p>
              </div>
              ${p.pageUrl ? `<a href="${escapeHtml(p.pageUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-light btn-sm">Halaman Sumber ↗</a>` : ""}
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
            .join("") || renderEmpty("Tiada set percubaan sepadan", "Cuba tukar penapis tahun atau kata kunci carian negeri.")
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
            showToast("Masa tamat! Kertas 1 telah disemak automatik.");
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
          btn.textContent = hid ? "Tunjuk Skema Jawapan Rasmi" : "Sembunyikan Skema Jawapan";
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
          btn.textContent = hid ? "Tunjuk Skema Kertas 3" : "Sembunyikan Skema Kertas 3";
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

    if (tab === "settings") {
      const s = state.settings;
      area.innerHTML = `
        <div class="card stack-md" style="max-width:720px;">
          <h3>Tetapan Tema, Antara Muka &amp; Sandaran Data</h3>
          <div class="stack-sm">
            <div><small><strong>Tajuk Portal</strong></small><input id="setTitle" type="text" value="${escapeHtml(s.siteTitle)}" class="input-field" /></div>
            <div><small><strong>Subtajuk Portal</strong></small><input id="setSub" type="text" value="${escapeHtml(s.siteSubtitle)}" class="input-field" /></div>
            <div class="grid-2">
              <div>
                <small><strong>Warna Tema</strong></small>
                <select id="setColor" class="select-field">
                  <option value="blue" ${s.themeColor === "blue" ? "selected" : ""}>Biru Nilam &amp; Zamrud (Lalai)</option>
                  <option value="emerald" ${s.themeColor === "emerald" ? "selected" : ""}>Hijau Zamrud Saintifik</option>
                  <option value="purple" ${s.themeColor === "purple" ? "selected" : ""}>Ungu Penunjuk</option>
                  <option value="rose" ${s.themeColor === "rose" ? "selected" : ""}>Merah Ros</option>
                  <option value="amber" ${s.themeColor === "amber" ? "selected" : ""}>Ambar Senja</option>
                  <option value="sepia" ${s.themeColor === "sepia" ? "selected" : ""}>Kertas Buku Teks (Sepia Fokus)</option>
                </select>
              </div>
              <div>
                <small><strong>Saiz Fon</strong></small>
                <select id="setFont" class="select-field">
                  <option value="sm" ${s.fontSize === "sm" ? "selected" : ""}>Kecil</option>
                  <option value="md" ${s.fontSize === "md" ? "selected" : ""}>Sederhana (Lalai)</option>
                  <option value="lg" ${s.fontSize === "lg" ? "selected" : ""}>Besar</option>
                </select>
              </div>
            </div>
          </div>
          <div class="btn-row">
            <button id="saveSettingsBtn" class="btn btn-brand" type="button">💾 Simpan Tetapan</button>
            <button id="exportJsonBtn" class="btn btn-lime" type="button">⬇ Eksport Sandaran (.json)</button>
            <label class="btn btn-light" style="cursor:pointer;">
              ⬆ Import Sandaran (.json)
              <input id="importJsonInput" type="file" accept=".json" class="hidden" />
            </label>
            <button id="resetAllDataBtn" class="btn btn-danger" type="button">🔄 Set Semula Lalai</button>
          </div>
        </div>
      `;
      area.querySelector("#saveSettingsBtn").addEventListener("click", () => {
        state.settings.siteTitle = area.querySelector("#setTitle").value.trim() || DEFAULT_SETTINGS.siteTitle;
        state.settings.siteSubtitle = area.querySelector("#setSub").value.trim() || DEFAULT_SETTINGS.siteSubtitle;
        state.settings.themeColor = area.querySelector("#setColor").value;
        state.settings.fontSize = area.querySelector("#setFont").value;
        persistStore(); applyThemeAndSettings(); showToast("Tetapan portal berjaya disimpan!");
      });
      area.querySelector("#exportJsonBtn").addEventListener("click", () => {
        const blob = new Blob([window.localStorage.getItem(LS_KEY) || JSON.stringify(state)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `mutiara-chemlab-sandaran-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        showToast("Fail sandaran JSON berjaya dimuat turun!");
      });
      area.querySelector("#importJsonInput").addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            window.localStorage.setItem(LS_KEY, JSON.stringify(parsed));
            showToast("Sandaran berjaya diimport! Memuat semula...");
            setTimeout(() => window.location.reload(), 600);
          } catch (_) {
            showToast("Fail JSON tidak sah.", "error");
          }
        };
        reader.readAsText(file);
      });
      area.querySelector("#resetAllDataBtn").addEventListener("click", () => {
        showConfirmModal("Set Semula Data?", "Semua perubahan guru dan rekod pelajar akan dikembalikan kepada data lalai.", () => {
          window.localStorage.removeItem(LS_KEY);
          window.location.reload();
        });
      });
      return;
    }

    const chOpts = CHAPTERS.map((c) => `<option value="${c.id}">T${c.form} Bab ${c.code} — ${escapeHtml(c.title)}</option>`).join("");
    let formHtml = "", items = [];

    if (tab === "notes") {
      items = state.notes;
      formHtml = `
        <div class="grid-2">
          <div><small><strong>Bab</strong></small><select id="cmsNoteCh" class="select-field">${chOpts}</select></div>
          <div><small><strong>Kod SP</strong></small><input id="cmsNoteSp" type="text" placeholder="1.1.1" class="input-field"/></div>
        </div>
        <input id="cmsNoteTitle" type="text" placeholder="Tajuk subtopik nota..." class="input-field"/>
        <input id="cmsNoteDef" type="text" placeholder="Definisi / Konsep utama..." class="input-field"/>
        <input id="cmsNoteEq" type="text" placeholder="Rumus / Persamaan kimia..." class="input-field"/>
        <textarea id="cmsNoteBody" class="textarea-field" placeholder="Huraian isi kandungan nota..."></textarea>
        <input id="cmsNoteTip" type="text" placeholder="Tip skor A+ SPM (pilihan)..." class="input-field"/>
        <div><button id="cmsAddNoteBtn" class="btn btn-lime" type="button">+ Tambah Nota</button></div>
      `;
    } else if (tab === "amali") {
      items = state.amali;
      formHtml = `
        <div class="grid-2">
          <div><small><strong>Bab</strong></small><select id="cmsAmaliCh" class="select-field">${chOpts}</select></div>
          <div><small><strong>Kod SP</strong></small><input id="cmsAmaliSp" type="text" placeholder="cth: 6.7.2" class="input-field"/></div>
        </div>
        <input id="cmsAmaliTitle" type="text" placeholder="Tajuk eksperimen / aktiviti..." class="input-field"/>
        <div class="grid-2">
          <input id="cmsAmaliTujuan" type="text" placeholder="Tujuan eksperimen..." class="input-field"/>
          <input id="cmsAmaliHipo" type="text" placeholder="Hipotesis..." class="input-field"/>
        </div>
        <textarea id="cmsAmaliPros" class="textarea-field" placeholder="Prosedur ringkas (satu langkah per baris)..."></textarea>
        <div><button id="cmsAddAmaliBtn" class="btn btn-lime" type="button">+ Tambah Amali</button></div>
      `;
    } else if (tab === "simulations") {
      items = state.simulations;
      formHtml = `
        <div class="grid-2">
          <div><small><strong>Bab</strong></small><select id="cmsSimCh" class="select-field">${chOpts}</select></div>
          <div><small><strong>Pautan Embed (PhET / HTML5)</strong></small><input id="cmsSimUrl" type="url" placeholder="https://phet.colorado.edu/..." class="input-field"/></div>
        </div>
        <input id="cmsSimTitle" type="text" placeholder="Tajuk simulasi..." class="input-field"/>
        <input id="cmsSimDesc" type="text" placeholder="Huraian ringkas simulasi..." class="input-field"/>
        <div><button id="cmsAddSimBtn" class="btn btn-lime" type="button">+ Tambah Simulasi Embed</button></div>
      `;
    } else if (tab === "questions") {
      items = state.questions;
      formHtml = `
        <select id="cmsQCh" class="select-field">${chOpts}</select>
        <input id="cmsQText" type="text" placeholder="Tulis soalan kuiz..." class="input-field"/>
        <div class="grid-2">
          <input id="cmsQOpt0" type="text" placeholder="Pilihan A" class="input-field"/>
          <input id="cmsQOpt1" type="text" placeholder="Pilihan B" class="input-field"/>
          <input id="cmsQOpt2" type="text" placeholder="Pilihan C" class="input-field"/>
          <input id="cmsQOpt3" type="text" placeholder="Pilihan D" class="input-field"/>
        </div>
        <div class="grid-2">
          <select id="cmsQAns" class="select-field"><option value="0">Jawapan: A</option><option value="1">Jawapan: B</option><option value="2">Jawapan: C</option><option value="3">Jawapan: D</option></select>
          <input id="cmsQExp" type="text" placeholder="Penjelasan jawapan..." class="input-field"/>
        </div>
        <div><button id="cmsAddQBtn" class="btn btn-lime" type="button">+ Tambah Soalan Kuiz</button></div>
      `;
    } else if (tab === "modules") {
      items = state.modules;
      formHtml = `
        <div class="grid-2">
          <select id="cmsModCh" class="select-field">${chOpts}</select>
          <input id="cmsModFmt" type="text" value="PDF / Lembaran Kerja" class="input-field"/>
        </div>
        <input id="cmsModTitle" type="text" placeholder="Tajuk modul..." class="input-field"/>
        <input id="cmsModUrl" type="url" placeholder="Pautan Muat Turun (Google Drive / PDF)" class="input-field"/>
        <input id="cmsModDesc" type="text" placeholder="Penerangan modul..." class="input-field"/>
        <div><button id="cmsAddModBtn" class="btn btn-lime" type="button">+ Tambah Modul</button></div>
      `;
    } else if (tab === "spm") {
      items = state.spmPapers;
      formHtml = `
        <div class="grid-3">
          <input id="cmsSpmYear" type="text" value="2025" placeholder="Tahun" class="input-field"/>
          <input id="cmsSpmState" type="text" placeholder="Negeri / SBP / MRSM" class="input-field"/>
          <input id="cmsSpmPaper" type="text" value="Set Lengkap (K1 & K2)" class="input-field"/>
        </div>
        <input id="cmsSpmTitle" type="text" placeholder="Tajuk set percubaan SPM..." class="input-field"/>
        <div class="grid-2">
          <input id="cmsSpmQUrl" type="url" placeholder="Pautan Kertas Soalan (https://...)" class="input-field"/>
          <input id="cmsSpmSUrl" type="url" placeholder="Pautan Skema Pemarkahan (https://...)" class="input-field"/>
        </div>
        <div><button id="cmsAddSpmBtn" class="btn btn-lime" type="button">+ Tambah Set Percubaan SPM</button></div>
      `;
    }

    area.innerHTML = `
      <div class="card stack-sm">
        <h3>Tambah Kandungan Baharu</h3>
        ${formHtml}
      </div>
      <div class="card" style="padding:0;overflow:hidden;">
        <div style="padding:0.95rem 1.1rem;"><strong>Senarai Sedia Ada (${items.length})</strong></div>
        <div class="cms-list">
          ${items
            .map((it) => {
              const label = it.subtopic || it.title || it.question || it.id;
              const badge = it.chapterId || it.year || "";
              return `
                <div class="cms-row">
                  <div style="min-width:0;">
                    ${badge ? `<span class="sp-chip soft" style="margin-right:0.4rem;">${escapeHtml(badge)}</span>` : ""}
                    <strong>${escapeHtml(label)}</strong>
                  </div>
                  <button data-del-id="${it.id}" class="btn btn-danger btn-sm cms-del-btn" type="button">Padam</button>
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
      if (!title) return showToast("Sila isi tajuk subtopik.", "error");
      state.notes.unshift({ id: "n_" + Date.now(), chapterId: area.querySelector("#cmsNoteCh").value, spCode: area.querySelector("#cmsNoteSp").value.trim(), subtopic: title, definition: area.querySelector("#cmsNoteDef").value.trim(), equation: area.querySelector("#cmsNoteEq").value.trim(), content: area.querySelector("#cmsNoteBody").value.trim(), spmTip: area.querySelector("#cmsNoteTip").value.trim() });
      persistStore(); renderTeacherCms(); showToast("Nota baharu ditambah!");
    });
    bindAdd("#cmsAddAmaliBtn", () => {
      const title = area.querySelector("#cmsAmaliTitle").value.trim();
      if (!title) return showToast("Sila isi tajuk amali.", "error");
      const ch = getChapterById(area.querySelector("#cmsAmaliCh").value);
      state.amali.push({ id: "a_" + Date.now(), bil: state.amali.length + 1, form: ch.form, theme: ch.theme, spCode: area.querySelector("#cmsAmaliSp").value.trim() || ch.code, chapterId: ch.id, title, tujuan: area.querySelector("#cmsAmaliTujuan").value.trim(), masalah: "-", hipotesis: area.querySelector("#cmsAmaliHipo").value.trim(), pm: "-", pb: "-", pd: "-", bahanRadas: "-", prosedur: area.querySelector("#cmsAmaliPros").value.trim(), kesimpulan: "-" });
      persistStore(); renderTeacherCms(); showToast("Amali baharu ditambah!");
    });
    bindAdd("#cmsAddSimBtn", () => {
      const title = area.querySelector("#cmsSimTitle").value.trim();
      const url = area.querySelector("#cmsSimUrl").value.trim();
      if (!title || !url) return showToast("Sila isi tajuk dan pautan URL simulasi.", "error");
      state.simulations.push({ id: "s_" + Date.now(), chapterId: area.querySelector("#cmsSimCh").value, title, type: "embed", builtinKey: "", url, desc: area.querySelector("#cmsSimDesc").value.trim() });
      persistStore(); renderTeacherCms(); showToast("Simulasi embed ditambah!");
    });
    bindAdd("#cmsAddQBtn", () => {
      const q = area.querySelector("#cmsQText").value.trim();
      if (!q) return showToast("Sila isi teks soalan.", "error");
      const newQ = { id: "q_" + Date.now(), chapterId: area.querySelector("#cmsQCh").value, question: q, options: [0, 1, 2, 3].map((i) => area.querySelector(`#cmsQOpt${i}`).value.trim() || `Pilihan ${i + 1}`), correctIndex: +area.querySelector("#cmsQAns").value, explanation: area.querySelector("#cmsQExp").value.trim() || "Jawapan tepat mengikut KSSM." };
      state.questions.push(newQ);
      state.customQuestions.push(newQ);
      persistStore(); renderTeacherCms(); showToast("Soalan kuiz ditambah!");
    });
    bindAdd("#cmsAddModBtn", () => {
      const title = area.querySelector("#cmsModTitle").value.trim();
      if (!title) return showToast("Sila isi tajuk modul.", "error");
      state.modules.unshift({ id: "m_" + Date.now(), chapterId: area.querySelector("#cmsModCh").value, title, format: area.querySelector("#cmsModFmt").value.trim() || "PDF", desc: area.querySelector("#cmsModDesc").value.trim(), url: area.querySelector("#cmsModUrl").value.trim() });
      persistStore(); renderTeacherCms(); showToast("Modul baharu ditambah!");
    });
    bindAdd("#cmsAddSpmBtn", () => {
      const title = area.querySelector("#cmsSpmTitle").value.trim();
      if (!title) return showToast("Sila isi tajuk set percubaan.", "error");
      state.spmPapers.unshift({ id: "spm_" + Date.now(), year: area.querySelector("#cmsSpmYear").value.trim() || "2025", state: area.querySelector("#cmsSpmState").value.trim() || "Negeri", title, paperType: area.querySelector("#cmsSpmPaper").value.trim() || "Set Lengkap", desc: "Set kertas percubaan SPM Kimia KSSM.", questionUrl: area.querySelector("#cmsSpmQUrl").value.trim(), schemeUrl: area.querySelector("#cmsSpmSUrl").value.trim() });
      persistStore(); renderTeacherCms(); showToast("Set Percubaan SPM ditambah!");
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
        persistStore(); renderTeacherCms(); showToast("Item berjaya dipadam.");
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
        hits.push({ label: `${n.spCode ? n.spCode + ": " : ""}${n.subtopic}`, tag: "Nota", chId: n.chapterId, tab: "nota", noteId: n.id });
      }
    });
    state.questions.forEach((qu) => {
      if (((qu.question || "") + " " + (qu.questionAfter || "") + " " + (qu.slot || "") + " " + (qu.paperRef || "") + " " + (qu.source || "") + " " + (qu.explanation || "")).toLowerCase().includes(q)) {
        hits.push({ label: `${qu.paperRef ? "[" + qu.paperRef + "] " : qu.slot ? qu.slot + " — " : ""}${qu.question.slice(0, 72)}`, tag: qu.source === "ChemQuest 2025" ? "ChemQuest" : "Kuiz", chId: qu.chapterId, tab: "modul" });
      }
    });
    state.amali.forEach((a) => { if ((a.title + " " + a.spCode).toLowerCase().includes(q)) hits.push({ label: `SP ${a.spCode}: ${a.title}`, tag: "Amali", chId: a.chapterId, tab: "amali" }); });
    state.simulations.forEach((s) => { if ((s.title + " " + s.desc).toLowerCase().includes(q)) hits.push({ label: s.title, tag: "Simulasi", chId: s.chapterId, tab: "simulasi" }); });
    SPM_BANK.kertas1.forEach((k) => { if ((k.prompt + " " + k.topic).toLowerCase().includes(q)) hits.push({ label: `SPM ${k.year}: ${k.topic}`, tag: "SPM K1", chId: state.selectedChapterId, tab: "spm", sub: "kertas1" }); });
    SPM_BANK.kertas2.forEach((k) => { if ((k.intro + " " + k.topic).toLowerCase().includes(q)) hits.push({ label: `${k.year}: ${k.topic}`, tag: "SPM K2", chId: state.selectedChapterId, tab: "spm", sub: "kertas2" }); });

    targetEl.innerHTML =
      hits
        .slice(0, 12)
        .map((h, i) => `<button data-idx="${i}" class="sr-item" type="button"><span>${escapeHtml(h.label)}</span><span class="sr-tag">${h.tag}</span></button>`)
        .join("") || `<div style="padding:1rem;text-align:center;" class="muted-text">Tiada hasil ditemui.</div>`;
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
        <div class="tip-box"><strong>Tip Pantas E°:</strong> Lebih <strong>NEGATIF</strong> → Agen Penurunan lebih kuat (Anod sel kimia, mudah teroksida). Lebih <strong>POSITIF</strong> → Agen Pengoksidaan lebih kuat (Katod sel kimia, mudah diturunkan). Rumus: <code>E°sel = E°katod − E°anod</code>.</div>
        <div class="note-table-wrap"><table class="note-table"><thead><tr><th>Setengah Persamaan Penurunan (25 °C, 1.0 mol dm⁻³)</th><th>Nilai E° (V)</th></tr></thead><tbody>
          ${e0Rows.map((r) => `<tr><td style="font-family:var(--font-mono);">${r[0]}</td><td><strong>${r[1]}</strong></td></tr>`).join("")}
        </tbody></table></div>
      `;
    } else if (tabKey === "ion") {
      body.innerHTML = `
        <div class="grid-2">
          <div class="info-tile"><strong class="label">Kation Lazim</strong>H⁺, Li⁺, Na⁺, K⁺, Ag⁺, NH₄⁺ (+1)<br/>Mg²⁺, Ca²⁺, Ba²⁺, Zn²⁺, Pb²⁺, Cu²⁺, Fe²⁺ (+2)<br/>Al³⁺, Fe³⁺, Cr³⁺ (+3)</div>
          <div class="info-tile"><strong class="label">Anion &amp; Poliatom Wajib Hafal</strong>Cl⁻, Br⁻, I⁻, OH⁻, NO₃⁻, CH₃COO⁻, MnO₄⁻ (−1)<br/>O²⁻, S²⁻, SO₄²⁻, SO₃²⁻, CO₃²⁻, Cr₂O₇²⁻, S₂O₃²⁻ (−2)<br/>N³⁻, PO₄³⁻ (−3)</div>
        </div>
        <div class="def-box"><strong>Keterlarutan Garam (Formula Hafalan SPM):</strong><br/>• <strong>NO ANaK</strong> (Nitrat NO₃⁻, Ammonium NH₄⁺, Natrium Na⁺, Kalium K⁺): <strong>SEMUA LARUT</strong>.<br/>• <strong>Klorida (Cl⁻):</strong> Semua larut KECUALI <strong>HPA</strong> (Hg₂Cl₂, PbCl₂, AgCl).<br/>• <strong>Sulfat (SO₄²⁻):</strong> Semua larut KECUALI <strong>PBC</strong> (PbSO₄, BaSO₄, CaSO₄).<br/>• <strong>Karbonat (CO₃²⁻):</strong> Semua TAK TERLARUTKAN kecuali Na₂CO₃, K₂CO₃ dan (NH₄)₂CO₃.</div>
        <div class="tip-box"><strong>Warna Oksida Panas / Sejuk:</strong> ZnO (Kuning panas → Putih sejuk) | PbO (Perang panas → Kuning sejuk) | CuO (Hitam) | Fe²⁺ (Hijau pucat) | Fe³⁺ (Perang/kuning) | Cu²⁺ (Biru).</div>
      `;
    } else if (tabKey === "qa") {
      body.innerHTML = `
        <div class="note-table-wrap"><table class="note-table"><thead><tr><th>Kation</th><th>Sedikit NaOH</th><th>NaOH Berlebihan</th><th>Sedikit NH₃</th><th>NH₃ Berlebihan</th><th>Ujian Pengesahan</th></tr></thead><tbody>
          <tr><td><strong>Ca²⁺</strong></td><td>Mendakan putih</td><td>Tidak larut</td><td>Tiada perubahan</td><td>Tiada perubahan</td><td>Tiada mendakan dengan NH₃</td></tr>
          <tr><td><strong>Mg²⁺</strong></td><td>Mendakan putih</td><td>Tidak larut</td><td>Mendakan putih</td><td>Tidak larut</td><td>—</td></tr>
          <tr><td><strong>Al³⁺</strong></td><td>Mendakan putih</td><td><strong>Larut (ZAP)</strong></td><td>Mendakan putih</td><td>Tidak larut</td><td>Tiada mendakan kuning dgn KI</td></tr>
          <tr><td><strong>Pb²⁺</strong></td><td>Mendakan putih</td><td><strong>Larut (ZAP)</strong></td><td>Mendakan putih</td><td>Tidak larut</td><td>+ KI → <strong>Mendakan kuning PbI₂</strong></td></tr>
          <tr><td><strong>Zn²⁺</strong></td><td>Mendakan putih</td><td><strong>Larut (ZAP)</strong></td><td>Mendakan putih</td><td><strong>Larut (Unik!)</strong></td><td>Larut dalam kedua-dua berlebihan</td></tr>
          <tr><td><strong>Cu²⁺</strong></td><td>Mendakan biru</td><td>Tidak larut</td><td>Mendakan biru</td><td><strong>Larut → Biru tua</strong></td><td>Kompleks [Cu(NH₃)₄]²⁺</td></tr>
          <tr><td><strong>Fe²⁺</strong></td><td>Hijau kotor</td><td>Tidak larut</td><td>Hijau kotor</td><td>Tidak larut</td><td>+ K₃Fe(CN)₆ → <strong>Biru tua</strong></td></tr>
          <tr><td><strong>Fe³⁺</strong></td><td>Perang</td><td>Tidak larut</td><td>Perang</td><td>Tidak larut</td><td>+ KSCN → <strong>Merah darah</strong></td></tr>
          <tr><td><strong>NH₄⁺</strong></td><td>Tiada mendakan</td><td>Panaskan → NH₃</td><td>Tiada perubahan</td><td>Tiada perubahan</td><td>+ Reagen Nessler → <strong>Perang</strong></td></tr>
        </tbody></table></div>
        <div class="info-tile"><strong class="label">Ujian 4 Anion &amp; 8 Gas Penting</strong>• <strong>CO₃²⁻:</strong> + HCl → CO₂ keruhkan air kapur | <strong>Cl⁻:</strong> + HNO₃ + AgNO₃ → mendakan putih AgCl | <strong>SO₄²⁻:</strong> + HCl + BaCl₂ → mendakan putih BaSO₄ | <strong>NO₃⁻:</strong> + H₂SO₄ cair + FeSO₄ + H₂SO₄ pekat → Cincin Perang.<br/>• <strong>Gas:</strong> O₂ (berbara menyala), H₂ (bunyi 'pop'), CO₂ (air kapur keruh), NH₃ (litmus merah → biru), Cl₂ (litmus biru → merah → luntur), HCl (+ NH₃ pekat → wasap putih), SO₂ (nyahwarna KMnO₄), NO₂ (perang, litmus biru → merah).</div>
      `;
    } else {
      body.innerHTML = `
        <div class="eq-box" style="white-space:pre-line;line-height:1.65;"><strong>Peta Saling Pertukaran Sebatian Karbon:</strong>
Alkana ◄──[Penghidrogenan: H₂, Ni, 180 °C]── Alkena
Alkena ──[Penghidratan: Stim, H₃PO₄, 300 °C, 60 atm]──► Alkohol
Alkohol ──[Pendehidratan: Serpihan porselin / Al₂O₃ panas]──► Alkena + H₂O
Glukosa ──[Penapaian: Enzim zimase yis, 30 °C]──► Etanol + CO₂
Alkohol ──[Pengoksidaan: KMnO₄ / K₂Cr₂O₇ berasid, refluks]──► Asid Karboksilik
Alkohol + Asid Karboksilik ──[Pengesteran: H₂SO₄ pekat, panas]──► Ester + H₂O</div>
        <div class="info-tile"><strong class="label">Himpunan Rumus Pengiraan Wajib SPM</strong>
          • <code>n = Jisim / Jisim molar = Bil. Zarah / (6.02 × 10²³) = Isi padu gas / 24 (bilik) atau 22.4 (STP)</code><br/>
          • <code>n = MV / 1000</code> &nbsp;|&nbsp; Pencairan: <code>M₁V₁ = M₂V₂</code> &nbsp;|&nbsp; Pentitratan: <code>(M<sub>a</sub>V<sub>a</sub>) / (M<sub>b</sub>V<sub>b</sub>) = a / b</code><br/>
          • <code>pH = −log[H⁺]</code> &nbsp;|&nbsp; <code>pOH = −log[OH⁻]</code> &nbsp;|&nbsp; <code>pH + pOH = 14</code><br/>
          • Termokimia: <code>Q = mcθ</code> (c = 4.2 J g⁻¹ °C⁻¹) &nbsp;|&nbsp; <code>ΔH = ±(Q/1000) ÷ n</code> &nbsp;|&nbsp; <code>Nilai Bahan Api = Haba pembakaran ÷ Jisim molar</code>
        </div>
      `;
    }
  }

  function updateViewMode() {
    const isT = state.mode === "teacher";
    document.getElementById("studentView").classList.toggle("hidden", isT);
    document.getElementById("teacherView").classList.toggle("hidden", !isT);
    document.getElementById("modeSwitchLabel").textContent = isT ? "Mod Pelajar" : "Mod Guru";
    if (isT) renderTeacherCms();
  }

  function bindEvents() {
    document.getElementById("confirmCancelBtn").addEventListener("click", () => { document.getElementById("confirmModal").classList.add("hidden"); confirmCallback = null; });
    document.getElementById("confirmOkBtn").addEventListener("click", () => { document.getElementById("confirmModal").classList.add("hidden"); if (typeof confirmCallback === "function") confirmCallback(); confirmCallback = null; });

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

    // Penukar Antara Muka Laptop / Telefon Pintar (Topbar & Popover Tema)
    function setDeviceViewMode(mode) {
      const valid = ["auto", "laptop", "mobile"].includes(mode) ? mode : "auto";
      state.settings.deviceView = valid;
      closeMobileSidebar();
      persistStore();
      applyThemeAndSettings();
      // Cetus semula resize supaya semua kanvas 3D Three.js menyelaraskan saiz serta-merta
      setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
      const lbls = { auto: "Auto (Mengikut Skrin)", laptop: "Antara Muka Laptop 💻", mobile: "Antara Muka Telefon Pintar 📱" };
      showToast(`Paparan ditukar kepada: ${lbls[valid]}`);
    }
    document.querySelectorAll("[data-device-mode]").forEach((b) => {
      b.addEventListener("click", () => setDeviceViewMode(b.dataset.deviceMode));
    });
    document.querySelectorAll("#themePickerPopover [data-pick-device]").forEach((b) => {
      b.addEventListener("click", () => setDeviceViewMode(b.dataset.pickDevice));
    });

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
    const THEME_NAMES = { blue: "Biru Nilam", emerald: "Zamrud", purple: "Ungu Penunjuk", rose: "Merah Ros", amber: "Ambar Senja", sepia: "Kertas Buku" };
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
          showToast(`Tema ditukar kepada: ${THEME_NAMES[b.dataset.pickTheme] || b.dataset.pickTheme}`);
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
        const labels = { sm: "Kecil", md: "Sederhana", lg: "Besar" };
        const curr = state.settings.fontSize || "md";
        const next = order[(order.indexOf(curr) + 1) % order.length];
        state.settings.fontSize = next;
        persistStore();
        applyThemeAndSettings();
        showToast(`Saiz teks ditukar kepada: ${labels[next]}`);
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
    if (btnDiag) btnDiag.addEventListener("click", () => { state.studentSubView = "diagReport"; closeMobileSidebar(); renderSidebar(); renderWorkspace(); window.scrollTo({ top: 0, behavior: "smooth" }); });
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
        updateViewMode(); showToast("Berjaya masuk ke Mod Guru!");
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
  });
})();
