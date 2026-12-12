/* ==========================================================================
   Mutiara ChemLab — Pengawal Antaramuka Telefon Pintar (ChemLab Pocket App)
   Menyelaras Bar Atas 1-Baris, Bottom Sheet Pemilih Bab, Menu Utiliti,
   Sepanduk Profil Tidak Mengganggu & Penukar Lab 3D tanpa menyentuh isi web.
   ========================================================================== */
(function (global) {
  "use strict";

  let sheetFormFilter = 4;
  let profileBannerDismissed = false;

  const TAB_LABELS = {
    nota: { bm: "📖 Nota & Peta Minda", en: "📖 Notes & Mind Maps" },
    bahan: { bm: "🎯 Modul Lengkap 3×", en: "🎯 Complete 3× Module" },
    modul: { bm: "✅ Kuiz Latihan", en: "✅ Practice Quizzes" },
    amali: { bm: "🧪 Amali Wajib", en: "🧪 Compulsory Labs" },
    simulasi: { bm: "🔬 Simulasi & 3D Lab", en: "🔬 Simulations & 3D Labs" },
    spm: { bm: "📄 Soalan & Percubaan SPM", en: "📄 SPM Papers & Trials" },
  };

  function isMobileViewport() {
    return global.matchMedia && global.matchMedia("(max-width: 768px)").matches;
  }

  function getApi() {
    return global.CHEMLAB_MOBILE_API || null;
  }

  function closeAllSheets() {
    const cs = document.getElementById("mobileChapterSheet");
    const ms = document.getElementById("mobileMoreSheet");
    if (cs) cs.classList.add("hidden");
    if (ms) ms.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openChapterSheet() {
    closeAllSheets();
    const api = getApi();
    const curState = api ? api.getState() : null;
    if (curState && curState.selectedChapterId) {
      sheetFormFilter = String(curState.selectedChapterId).startsWith("T5") ? 5 : 4;
    }
    renderChapterSheetList();
    const cs = document.getElementById("mobileChapterSheet");
    if (cs) {
      cs.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }
  }

  function renderChapterSheetList() {
    const listEl = document.getElementById("mobChapterSheetList");
    if (!listEl) return;
    const chapters = (global.KIMIA_DATA && global.KIMIA_DATA.CHAPTERS) || [];
    const api = getApi();
    const activeId = api ? api.getState().selectedChapterId : "";
    const lang = document.documentElement.getAttribute("data-lang") || "bm";

    document.querySelectorAll("#mobileChapterSheet .mob-form-tab").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.mobForm) === sheetFormFilter);
    });

    const filtered = chapters.filter((c) => c.form === sheetFormFilter);
    listEl.innerHTML = filtered
      .map((c) => {
        const parts = String(c.title || "").split("§§");
        const titleBm = parts[0] || c.title;
        const titleEn = parts[1] || "";
        const displayTitle = lang === "en" && titleEn ? titleEn : titleBm;
        const subTitle = lang === "dlp" && titleEn ? titleEn : (c.theme ? String(c.theme).split("§§")[lang === "en" ? 1 : 0] || String(c.theme).split("§§")[0] : "");
        const active = c.id === activeId;
        return `
          <button type="button" class="mob-ch-item ${active ? "active" : ""}" data-pick-ch="${c.id}">
            <span class="mob-ch-item-code">T${c.form} B${c.code.replace(".0", "")}</span>
            <span class="mob-ch-item-title">
              ${displayTitle}
              ${subTitle ? `<small>${subTitle}</small>` : ""}
            </span>
            <span>${active ? "✓" : "›"}</span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-pick-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.pickCh;
        closeAllSheets();
        if (api && api.selectChapterById) {
          api.selectChapterById(cid);
        }
        syncChrome();
      });
    });
  }

  function openMoreSheet() {
    closeAllSheets();
    syncMoreSheetControls();
    const ms = document.getElementById("mobileMoreSheet");
    if (ms) {
      ms.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }
  }

  function syncMoreSheetControls() {
    const lang = document.documentElement.getAttribute("data-lang") || "bm";
    const isDark = document.documentElement.classList.contains("dark");
    const fontCls = document.documentElement.classList.contains("font-scale-lg")
      ? "lg"
      : document.documentElement.classList.contains("font-scale-sm")
        ? "sm"
        : "md";

    document.querySelectorAll("#mobileMoreSheet [data-mob-lang]").forEach((b) => {
      b.classList.toggle("active", b.dataset.mobLang === lang);
    });
    document.querySelectorAll("#mobileMoreSheet [data-mob-dark]").forEach((b) => {
      b.classList.toggle("active", (b.dataset.mobDark === "true") === isDark);
    });
    document.querySelectorAll("#mobileMoreSheet [data-mob-font]").forEach((b) => {
      b.classList.toggle("active", b.dataset.mobFont === fontCls);
    });

    const api = getApi();
    const p = api ? api.getState().studentProfile : null;
    const profLbl = document.getElementById("mobMoreProfileSub");
    if (profLbl) {
      profLbl.textContent = p && p.name ? `${p.name} (${p.className || p.schoolCode || ""})` : "Belum diisi / Not set";
    }
  }

  function syncChrome() {
    const api = getApi();
    const st = api ? api.getState() : null;
    const chapters = (global.KIMIA_DATA && global.KIMIA_DATA.CHAPTERS) || [];
    const ch = st ? chapters.find((c) => c.id === st.selectedChapterId) : chapters[0];
    const lang = document.documentElement.getAttribute("data-lang") || "bm";

    // 1. Update Mobile App Bar chapter pill
    const badgeEl = document.getElementById("mobAppBarBadge");
    const nameEl = document.getElementById("mobAppBarTitle");
    if (ch && badgeEl && nameEl) {
      badgeEl.textContent = `T${ch.form} B${String(ch.code || "").replace(".0", "")}`;
      const parts = String(ch.title || "").split("§§");
      nameEl.textContent = lang === "en" && parts[1] ? parts[1] : parts[0];
    }

    // 2. Update Mobile Language button
    const langBtn = document.getElementById("mobLangBtn");
    if (langBtn) langBtn.textContent = lang.toUpperCase();

    // 3. Update Mobile Context Bar label & Lab 2-pill switcher
    const ctxLbl = document.getElementById("mobCtxTabLabel");
    const labSw = document.getElementById("mobileLabSwitcher");
    if (st) {
      const tabInfo = TAB_LABELS[st.activeWsTab] || TAB_LABELS.nota;
      if (ctxLbl) {
        ctxLbl.textContent = lang === "en" ? tabInfo.en : tabInfo.bm;
      }
      if (labSw) {
        const isLab = st.studentSubView === "chapter" && (st.activeWsTab === "amali" || st.activeWsTab === "simulasi");
        labSw.classList.toggle("hidden", !isLab);
        labSw.querySelectorAll("[data-mob-lab]").forEach((b) => {
          b.classList.toggle("active", b.dataset.mobLab === st.activeWsTab);
        });
      }

      // 4. Sync 5-tab bottom nav active highlight
      document.querySelectorAll("#mobileBottomNav [data-mbn]").forEach((btn) => {
        const act = btn.dataset.mbn;
        let on = false;
        if (st.studentSubView === "chapter") {
          if (act === "lab") on = st.activeWsTab === "amali" || st.activeWsTab === "simulasi";
          else if (act === "more") on = st.activeWsTab === "spm";
          else on = st.activeWsTab === act;
        } else {
          on = act === "more";
        }
        btn.classList.toggle("active", on);
      });

      // 5. Sync Slim Profile Banner (non-blocking mobile onboarding)
      const banner = document.getElementById("mobileProfileBanner");
      if (banner) {
        const p = st.studentProfile || {};
        const hasProfile = !!(p.name && p.className && p.schoolCode);
        const showBanner = isMobileViewport() && !hasProfile && !st.guestTeacherMode && !profileBannerDismissed && st.mode === "student";
        banner.classList.toggle("hidden", !showBanner);
      }
    }
  }

  function wireEvents() {
    // Chapter picker trigger
    const chBtn = document.getElementById("mobChapterTrigger");
    if (chBtn) chBtn.addEventListener("click", openChapterSheet);

    // Search trigger -> toggle existing #mobileSearchBar
    const srchBtn = document.getElementById("mobSearchBtn");
    if (srchBtn) {
      srchBtn.addEventListener("click", () => {
        const bar = document.getElementById("mobileSearchBar");
        if (!bar) return;
        bar.classList.toggle("hidden");
        if (!bar.classList.contains("hidden")) {
          const inp = document.getElementById("mobileSearchInput");
          if (inp) inp.focus();
        }
      });
    }

    // 1-tap language cycler BM -> EN -> DLP
    const langBtn = document.getElementById("mobLangBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const order = ["bm", "en", "dlp"];
        const cur = document.documentElement.getAttribute("data-lang") || "bm";
        const next = order[(order.indexOf(cur) + 1) % order.length];
        const target = document.querySelector(`#langToggleGroup [data-lang-mode="${next}"]`);
        if (target) target.click();
        setTimeout(syncChrome, 30);
      });
    }

    // Top-right ⋮ More button
    const moreTop = document.getElementById("mobMoreTopBtn");
    if (moreTop) moreTop.addEventListener("click", openMoreSheet);

    // Context bar Prev / Next / DSKP toggle
    const ctxPrev = document.getElementById("mobCtxPrevBtn");
    const ctxNext = document.getElementById("mobCtxNextBtn");
    const dskpToggle = document.getElementById("mobDskpToggle");
    if (ctxPrev) ctxPrev.addEventListener("click", () => { const b = document.getElementById("prevChapterBtn"); if (b) b.click(); setTimeout(syncChrome, 30); });
    if (ctxNext) ctxNext.addEventListener("click", () => { const b = document.getElementById("nextChapterBtn"); if (b) b.click(); setTimeout(syncChrome, 30); });
    if (dskpToggle) {
      dskpToggle.addEventListener("click", () => {
        const bar = document.getElementById("chapterDskpBar");
        if (!bar) return;
        const opened = bar.classList.toggle("mob-dskp-open");
        dskpToggle.classList.toggle("active", opened);
        const det = bar.querySelector("details");
        if (det) det.open = opened;
      });
    }

    // Lab 2-pill switcher (Amali Wajib | Simulasi 3D)
    document.querySelectorAll("#mobileLabSwitcher [data-mob-lab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const api = getApi();
        if (api && api.switchTab) api.switchTab(btn.dataset.mobLab);
        syncChrome();
      });
    });

    // Slim Profile Banner buttons
    const pbFill = document.getElementById("mobProfileFillBtn");
    const pbClose = document.getElementById("mobProfileDismissBtn");
    if (pbFill) {
      pbFill.addEventListener("click", () => {
        if (typeof global.openStudentProfileModalGlobal === "function") {
          global.openStudentProfileModalGlobal();
        }
      });
    }
    if (pbClose) {
      pbClose.addEventListener("click", () => {
        profileBannerDismissed = true;
        syncChrome();
      });
    }

    // Chapter sheet form tabs & backdrop close
    document.querySelectorAll("#mobileChapterSheet .mob-form-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        sheetFormFilter = Number(btn.dataset.mobForm) || 4;
        renderChapterSheetList();
      });
    });
    document.querySelectorAll("[data-close-mob-sheet]").forEach((el) => {
      el.addEventListener("click", closeAllSheets);
    });
    ["mobileChapterSheet", "mobileMoreSheet"].forEach((id) => {
      const bd = document.getElementById(id);
      if (bd) {
        bd.addEventListener("click", (e) => {
          if (e.target === bd) closeAllSheets();
        });
      }
    });

    // More sheet action tiles -> delegate cleanly to existing app.js controls
    document.querySelectorAll("#mobileMoreSheet [data-mob-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.mobAction;
        closeAllSheets();
        const api = getApi();
        if (act === "spm" && api && api.switchTab) api.switchTab("spm");
        else if (act === "masterAmali") { const b = document.getElementById("btnMasterAmali"); if (b) b.click(); }
        else if (act === "clinic") { const b = document.getElementById("btnBasicClinic"); if (b) b.click(); }
        else if (act === "diag") { const b = document.getElementById("btnDiagReport"); if (b) b.click(); }
        else if (act === "spmRef") { const b = document.getElementById("openSpmRefBtn"); if (b) b.click(); }
        else if (act === "profile") {
          if (typeof global.openStudentProfileModalGlobal === "function") global.openStudentProfileModalGlobal();
        }
        else if (act === "share") { const b = document.getElementById("shareChapterLinkBtn"); if (b) b.click(); }
        else if (act === "theme") { const b = document.getElementById("themePickerBtn"); if (b) b.click(); }
        else if (act === "teacher") { const b = document.getElementById("modeSwitchBtn"); if (b) b.click(); }
        setTimeout(syncChrome, 40);
      });
    });

    // More sheet inline display controls (Language, Dark/Light, Font Size)
    document.querySelectorAll("#mobileMoreSheet [data-mob-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = document.querySelector(`#langToggleGroup [data-lang-mode="${btn.dataset.mobLang}"]`);
        if (t) t.click();
        setTimeout(() => { syncMoreSheetControls(); syncChrome(); }, 30);
      });
    });
    document.querySelectorAll("#mobileMoreSheet [data-mob-dark]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = document.querySelector(`#themePickerPopover [data-pick-dark="${btn.dataset.mobDark}"]`);
        if (t) t.click();
        setTimeout(syncMoreSheetControls, 30);
      });
    });
    document.querySelectorAll("#mobileMoreSheet [data-mob-font]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = document.querySelector(`#themePickerPopover [data-pick-font="${btn.dataset.mobFont}"]`);
        if (t) t.click();
        setTimeout(syncMoreSheetControls, 30);
      });
    });

    // Escape closes sheets
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllSheets();
    });

    // Re-sync whenever workspace title/lang changes or profile saved
    const titleEl = document.getElementById("wsChapterTitle");
    if (titleEl && global.MutationObserver) {
      new MutationObserver(() => syncChrome()).observe(titleEl, { childList: true, subtree: true, characterData: true });
    }
    const saveProf = document.getElementById("saveStudentProfileBtn");
    if (saveProf) saveProf.addEventListener("click", () => setTimeout(syncChrome, 80));
    global.addEventListener("resize", syncChrome);
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireEvents();
    setTimeout(syncChrome, 30);
  });

  global.CHEMLAB_MOBILE_UX = {
    openChapterSheet,
    openMoreSheet,
    closeAllSheets,
    syncChrome,
    isMobileViewport,
  };
})(window);
