/* ==========================================================================
   Mutiara ChemLab — Pengawal Antaramuka Telefon Pintar (Mobile-First UX)
   Menyelaras Drawer Tetapan (⚙️), Topeng Tatal Tab Bab, Kad Jadual MCQ DLP,
   serta Penambahbaikan Kanvas 3D Anti Scroll-Trap merentasi semua 42 Makmal 3D.
   ========================================================================== */
(function (global) {
  "use strict";

  let sheetFormFilter = 4;
  let profileBannerDismissed = false;
  let labelsVisible = true;

  function isMobileViewport() {
    return !!(global.matchMedia && global.matchMedia("(max-width: 768px)").matches);
  }

  function getApi() {
    return global.CHEMLAB_MOBILE_API || null;
  }

  function getLang() {
    return document.documentElement.getAttribute("data-lang") || "bm";
  }

  /* ==================== 1. BOTTOM SHEETS (TETAPAN & BAB) ==================== */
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
    const lang = getLang();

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
        const subTitle =
          lang === "dlp" && titleEn
            ? titleEn
            : c.theme
              ? String(c.theme).split("§§")[lang === "en" ? 1 : 0] || String(c.theme).split("§§")[0]
              : "";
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
    const lang = getLang();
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

  /* ==================== 2. TOPENG TATAL TAB BAB (.ws-tabs) ==================== */
  function syncWsTabsFade() {
    const shell = document.getElementById("wsTabsScrollShell");
    if (!shell) return;
    const nav = shell.querySelector(".ws-tabs");
    if (!nav) return;
    if (!isMobileViewport()) {
      nav.scrollLeft = 0;
      shell.classList.add("is-scrolled-end");
      return;
    }
    const maxScroll = nav.scrollWidth - nav.clientWidth;
    const atEnd = maxScroll <= 4 || nav.scrollLeft >= maxScroll - 6;
    shell.classList.toggle("is-scrolled-end", atEnd);
  }

  function scrollActiveWsTabIntoView() {
    if (!isMobileViewport()) return;
    const activeTab = document.querySelector("#chapterWorkspaceView .ws-tab-btn.active");
    if (activeTab && typeof activeTab.scrollIntoView === "function") {
      try {
        activeTab.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
      } catch (_) {}
    }
    setTimeout(syncWsTabsFade, 180);
  }

  /* ==================== 3. SINKRONISASI DATA-LABEL JADUAL MCQ ==================== */
  function extractVisibleHeaderLabel(th, rawHeader) {
    const BI = global.CHEMLAB_BI;
    const lang = getLang();
    if (rawHeader && BI && typeof BI.plain === "function") {
      return BI.plain(rawHeader, lang).replace(/\s+/g, " ").trim();
    }
    if (!th) return "";
    // Baca teks yang dipaparkan mengikut mod BM / EN / DLP
    const clone = th.cloneNode(true);
    if (lang === "bm") {
      clone.querySelectorAll(".bi-en, .bi-en-inline, .bi-en-sub, .bi-sep").forEach((n) => n.remove());
    } else if (lang === "en") {
      clone.querySelectorAll(".bi-bm, .bi-bm-inline, .bi-sep").forEach((n) => n.remove());
    } else {
      clone.querySelectorAll(".bi-en, .bi-en-inline, .bi-en-sub").forEach((n) => {
        n.insertAdjacentText("beforebegin", " / ");
      });
    }
    return (clone.textContent || "").replace(/\s*\/\s*\/\s*/g, " / ").replace(/\s+/g, " ").trim();
  }

  function syncQuizOptionTables(root) {
    const scope = root || document;
    scope.querySelectorAll(".cq-opt-table").forEach((tbl) => {
      const ths = Array.from(tbl.querySelectorAll("thead th"));
      if (!ths.length) return;
      const labels = ths.map((th) => extractVisibleHeaderLabel(th, ""));
      tbl.querySelectorAll("tbody tr.cq-opt-row").forEach((tr) => {
        const tds = Array.from(tr.children);
        tds.forEach((td, idx) => {
          if (idx === 0 || td.classList.contains("cq-key-cell")) return;
          const raw = td.getAttribute("data-header-raw");
          const lbl = raw
            ? extractVisibleHeaderLabel(ths[idx], raw)
            : labels[idx] || "";
          if (lbl) td.setAttribute("data-label", lbl);
        });
      });
    });
  }

  /* ==================== 4. PENAMBAHBAIKAN KANVAS 3D MERENTASI 42 MAKMAL ==================== */
  function getLockLabelHtml(isInteractive) {
    if (isInteractive) {
      return `🔒 <span class="bi-bm-inline">Kunci 3D</span><span class="bi-sep"> / </span><em class="bi-en-inline">Lock 3D</em>`;
    }
    return `👆 <span class="bi-bm-inline">Interaksi 3D</span><span class="bi-sep"> / </span><em class="bi-en-inline">Interact 3D</em>`;
  }

  function syncCamBarPosition(shell, stage, camBar) {
    if (!shell || !stage || !camBar) return;
    if (!camBar._mobOrigParent) {
      camBar._mobOrigParent = camBar.parentNode;
      camBar._mobOrigNext = camBar.nextSibling;
    }
    if (isMobileViewport()) {
      // Letakkan pil pratetap kamera terus di bawah kanvas 3D
      if (stage.nextElementSibling !== camBar) {
        stage.insertAdjacentElement("afterend", camBar);
      }
      camBar.classList.add("mob-3d-cam-bar");
    } else {
      camBar.classList.remove("mob-3d-cam-bar");
      if (camBar._mobOrigParent && camBar.parentNode !== camBar._mobOrigParent) {
        if (camBar._mobOrigNext && camBar._mobOrigNext.parentNode === camBar._mobOrigParent) {
          camBar._mobOrigParent.insertBefore(camBar, camBar._mobOrigNext);
        } else {
          camBar._mobOrigParent.appendChild(camBar);
        }
      }
    }
  }

  function wrapProcedureParagraphs(root) {
    if (!root) return;
    const isMob = isMobileViewport();

    // 1. Paragraf prosedur panjang di dalam kad tindakan makmal 3D (cth: #n3ActionCard > p)
    root.querySelectorAll(".mob-3d-shell [id$='ActionCard'], .mob-3d-shell .tit3d-controls-col, .mob-3d-shell [class$='-card']").forEach((card) => {
      const firstBtn = card.querySelector("button");
      if (!firstBtn) return;
      const directPs = Array.from(card.children).filter((el) => el.tagName === "P" && (el.textContent || "").trim().length >= 80);
      if (!directPs.length || card.querySelector(":scope > .mob-proc-acc")) return;

      const det = document.createElement("details");
      det.className = "mob-proc-acc";
      det.open = !isMob;
      const sum = document.createElement("summary");
      sum.innerHTML = `<span>📋 <span class="bi-bm-inline">Lihat Prosedur</span><span class="bi-sep"> / </span><em class="bi-en-inline">View Procedure</em></span>`;
      const body = document.createElement("div");
      body.className = "mob-proc-acc-body";
      directPs[0].parentNode.insertBefore(det, directPs[0]);
      directPs.forEach((p) => body.appendChild(p));
      det.appendChild(sum);
      det.appendChild(body);
    });

    // 2. Senarai langkah panjang Amali Wajib (.amali-step-list)
    root.querySelectorAll(".amali-body .amali-step-list").forEach((listEl) => {
      const tile = listEl.closest(".info-tile");
      if (!tile || tile.querySelector(".mob-proc-acc")) return;
      const det = document.createElement("details");
      det.className = "mob-proc-acc";
      det.open = !isMob;
      const sum = document.createElement("summary");
      sum.innerHTML = `<span>📋 <span class="bi-bm-inline">Lihat Prosedur</span><span class="bi-sep"> / </span><em class="bi-en-inline">View Procedure</em></span>`;
      const body = document.createElement("div");
      body.className = "mob-proc-acc-body";
      listEl.parentNode.insertBefore(det, listEl);
      body.appendChild(listEl);
      det.appendChild(sum);
      det.appendChild(body);
    });

    // Selaraskan keadaan buka/lipat apabila saiz skrin berubah antara telefon & desktop
    root.querySelectorAll(".mob-proc-acc").forEach((det) => {
      if (!det.dataset.mobUserToggled) {
        det.open = !isMob;
      }
      if (!det.dataset.mobToggleWired) {
        det.dataset.mobToggleWired = "1";
        det.addEventListener("toggle", () => {
          det.dataset.mobUserToggled = "1";
        });
      }
    });
  }

  function syncHudDockPosition(stage, camBar, hudEl) {
    if (!stage || !hudEl) return;
    if (hudEl.classList.contains("tit3d-meniscus-hud")) return;
    if (!hudEl._mobOrigParent) {
      hudEl._mobOrigParent = hudEl.parentNode;
      hudEl._mobOrigNext = hudEl.nextSibling;
    }
    if (isMobileViewport()) {
      const anchor = camBar && camBar.parentNode === stage.parentNode ? camBar : stage;
      if (anchor.nextElementSibling !== hudEl) {
        anchor.insertAdjacentElement("afterend", hudEl);
      }
      hudEl.classList.add("mob-3d-docked-hud");
    } else {
      hudEl.classList.remove("mob-3d-docked-hud");
      if (hudEl._mobOrigParent && hudEl.parentNode !== hudEl._mobOrigParent) {
        if (hudEl._mobOrigNext && hudEl._mobOrigNext.parentNode === hudEl._mobOrigParent) {
          hudEl._mobOrigParent.insertBefore(hudEl, hudEl._mobOrigNext);
        } else {
          hudEl._mobOrigParent.appendChild(hudEl);
        }
      }
    }
  }

  function enhance3DStages(root) {
    const scope = root || document;
    const candidates = scope.querySelectorAll(
      ".tit3d-viewport-wrap, .v3d-stage-wrap, [class*='-stage']"
    );

    candidates.forEach((stage) => {
      if (stage.classList.contains("sim-dark-stage")) return;
      if (!stage.querySelector("canvas")) return;
      stage.classList.add("mob-3d-stage");

      const shell =
        stage.closest(".tit3d-shell, [class*='-shell']") ||
        stage.parentElement;
      if (shell) shell.classList.add("mob-3d-shell");

      const camBar = shell
        ? shell.querySelector(".tit3d-cam-bar, [class*='-cam-bar']")
        : null;
      if (camBar) {
        syncCamBarPosition(shell, stage, camBar);
      }

      const hudEl =
        stage._mobHudEl ||
        stage.querySelector(":scope > [class$='-hud']") ||
        (shell ? shell.querySelector(".mob-3d-docked-hud") : null);
      if (hudEl) {
        stage._mobHudEl = hudEl;
        syncHudDockPosition(stage, camBar, hudEl);
      }

      if (!stage.querySelector(":scope > .mob-3d-corner-bar")) {
        const bar = document.createElement("div");
        bar.className = "mob-3d-corner-bar no-print";
        bar.innerHTML = `
          <button type="button" class="mob-3d-ctrl-btn" data-mob-3d-lock aria-pressed="false">${getLockLabelHtml(false)}</button>
          <button type="button" class="mob-3d-ctrl-btn mob-3d-icon-only active" data-mob-3d-labels aria-pressed="true" title="Tunjuk / Sembunyi Label 3D / Toggle 3D Labels" aria-label="Toggle 3D Labels">🏷️</button>
          <button type="button" class="mob-3d-ctrl-btn mob-3d-icon-only" data-mob-3d-fs aria-pressed="false" title="Skrin Penuh / Fullscreen" aria-label="Fullscreen">⛶</button>
        `;
        stage.appendChild(bar);

        const lockBtn = bar.querySelector("[data-mob-3d-lock]");
        const lblBtn = bar.querySelector("[data-mob-3d-labels]");
        const fsBtn = bar.querySelector("[data-mob-3d-fs]");

        lockBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const active = stage.classList.toggle("mob-3d-interactive");
          lockBtn.classList.toggle("active", active);
          lockBtn.setAttribute("aria-pressed", String(active));
          lockBtn.innerHTML = getLockLabelHtml(active);
        });

        lblBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          labelsVisible = !labelsVisible;
          if (global.KIMIA_APPARATUS_3D && typeof global.KIMIA_APPARATUS_3D.setAllLabelsVisible === "function") {
            global.KIMIA_APPARATUS_3D.setAllLabelsVisible(labelsVisible);
          }
          document.querySelectorAll(".mob-3d-stage").forEach((st) => {
            st.classList.toggle("mob-3d-labels-hidden", !labelsVisible);
            const b = st.querySelector("[data-mob-3d-labels]");
            if (b) {
              b.classList.toggle("active", labelsVisible);
              b.setAttribute("aria-pressed", String(labelsVisible));
            }
          });
        });

        fsBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const isCssFs = stage.classList.contains("mob-3d-fs-active");
          const isNativeFs = document.fullscreenElement === stage;

          if (isNativeFs) {
            if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
            fsBtn.classList.remove("active");
            fsBtn.setAttribute("aria-pressed", "false");
            return;
          }
          if (isCssFs) {
            stage.classList.remove("mob-3d-fs-active");
            document.body.style.overflow = "";
            fsBtn.classList.remove("active");
            fsBtn.setAttribute("aria-pressed", "false");
            setTimeout(() => global.dispatchEvent(new Event("resize")), 60);
            return;
          }

          // Aktifkan Interaksi 3D secara automatik semasa Skrin Penuh
          if (!stage.classList.contains("mob-3d-interactive")) {
            stage.classList.add("mob-3d-interactive");
            lockBtn.classList.add("active");
            lockBtn.setAttribute("aria-pressed", "true");
            lockBtn.innerHTML = getLockLabelHtml(true);
          }

          if (typeof stage.requestFullscreen === "function") {
            stage.requestFullscreen().then(() => {
              fsBtn.classList.add("active");
              fsBtn.setAttribute("aria-pressed", "true");
              setTimeout(() => global.dispatchEvent(new Event("resize")), 80);
            }).catch(() => {
              stage.classList.add("mob-3d-fs-active");
              document.body.style.overflow = "hidden";
              fsBtn.classList.add("active");
              fsBtn.setAttribute("aria-pressed", "true");
              setTimeout(() => global.dispatchEvent(new Event("resize")), 80);
            });
          } else {
            stage.classList.add("mob-3d-fs-active");
            document.body.style.overflow = "hidden";
            fsBtn.classList.add("active");
            fsBtn.setAttribute("aria-pressed", "true");
            setTimeout(() => global.dispatchEvent(new Event("resize")), 80);
          }
        });
      }
    });

    wrapProcedureParagraphs(scope);
  }

  /* ==================== 5. PENYELARASAN CHROME & ACARA ==================== */
  function syncChrome() {
    const api = getApi();
    const st = api ? api.getState() : null;

    if (st) {
      // Segerak sorotan 5-tab dok bawah (Nota | Amali | Simulasi | Kuiz | Profil)
      const profModal = document.getElementById("studentProfileModal");
      const profOpen = !!(profModal && !profModal.classList.contains("hidden"));
      document.querySelectorAll("#mobileBottomNav [data-mbn]").forEach((btn) => {
        const act = btn.dataset.mbn;
        let on = false;
        if (act === "profil") {
          on = profOpen;
        } else if (st.studentSubView === "chapter") {
          on = st.activeWsTab === act;
        }
        btn.classList.toggle("active", on);
      });

      // Sepanduk peringatan profil nipis (tidak menyekat skrin telefon pada lawatan pertama)
      const banner = document.getElementById("mobileProfileBanner");
      if (banner) {
        const p = st.studentProfile || {};
        const hasProfile = !!(p.name && p.className && p.schoolCode);
        const showBanner =
          isMobileViewport() &&
          !hasProfile &&
          !st.guestTeacherMode &&
          !profileBannerDismissed &&
          st.mode === "student";
        banner.classList.toggle("hidden", !showBanner);
      }
    }

    syncMoreSheetControls();
    syncWsTabsFade();
    scrollActiveWsTabIntoView();
    setTimeout(() => {
      syncQuizOptionTables(document);
      enhance3DStages(document);
    }, 80);
  }

  function wireEvents() {
    // Butang Tetapan ⚙️ di Bar Atas -> buka Drawer Tetapan Telefon
    const settingsBtn = document.getElementById("mobSettingsBtn");
    if (settingsBtn) settingsBtn.addEventListener("click", openMoreSheet);

    // Fokus kotak carian apabila butang carian mudah alih diketik
    const mobSrch = document.getElementById("mobileSearchToggle");
    if (mobSrch) {
      mobSrch.addEventListener("click", () => {
        setTimeout(() => {
          const bar = document.getElementById("mobileSearchBar");
          const inp = document.getElementById("mobileSearchInput");
          if (bar && !bar.classList.contains("hidden") && inp) inp.focus();
        }, 30);
      });
    }

    // Sepanduk Profil Nipis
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

    // Pemilih Bab & Tutup Bottom Sheets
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

    // Jubin tindakan dalam Drawer Tetapan -> pautkan ke butang sedia ada app.js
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

    // Kawalan Bahasa (BM / EN / DLP), Mod Terang/Gelap & Saiz Teks (Aa) dalam Drawer Tetapan
    document.querySelectorAll("#mobileMoreSheet [data-mob-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = document.querySelector(`#langToggleGroup [data-lang-mode="${btn.dataset.mobLang}"]`);
        if (t) t.click();
        setTimeout(() => {
          syncMoreSheetControls();
          syncQuizOptionTables(document);
          syncChrome();
        }, 40);
      });
    });
    document.querySelectorAll("#mobileMoreSheet [data-mob-dark]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = document.querySelector(`#themePickerPopover [data-pick-dark="${btn.dataset.mobDark}"]`);
        if (t) t.click();
        setTimeout(syncMoreSheetControls, 40);
      });
    });
    document.querySelectorAll("#mobileMoreSheet [data-mob-font]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = document.querySelector(`#themePickerPopover [data-pick-font="${btn.dataset.mobFont}"]`);
        if (t) t.click();
        setTimeout(syncMoreSheetControls, 40);
      });
    });

    // Topeng pudar kanan untuk 6 tab bab
    const wsNav = document.querySelector("#wsTabsScrollShell .ws-tabs");
    if (wsNav) {
      wsNav.addEventListener("scroll", syncWsTabsFade, { passive: true });
    }

    // Escape tutup bottom sheet & keluar mod skrin penuh CSS 3D
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeAllSheets();
      document.querySelectorAll(".mob-3d-stage.mob-3d-fs-active").forEach((st) => {
        st.classList.remove("mob-3d-fs-active");
        document.body.style.overflow = "";
        const fb = st.querySelector("[data-mob-3d-fs]");
        if (fb) {
          fb.classList.remove("active");
          fb.setAttribute("aria-pressed", "false");
        }
        setTimeout(() => global.dispatchEvent(new Event("resize")), 60);
      });
    });

    document.addEventListener("fullscreenchange", () => {
      document.querySelectorAll(".mob-3d-stage").forEach((st) => {
        const fb = st.querySelector("[data-mob-3d-fs]");
        if (fb) {
          const on = document.fullscreenElement === st;
          fb.classList.toggle("active", on);
          fb.setAttribute("aria-pressed", String(on));
        }
      });
      setTimeout(() => global.dispatchEvent(new Event("resize")), 80);
    });

    // Pemerhati DOM (throttled agar tidak terbantut oleh animasi simulasi rAF)
    if (global.MutationObserver) {
      let enhanceTimer = null;
      const scheduleEnhance = (mutations) => {
        if (enhanceTimer) return;
        if (mutations && mutations.every((m) => m.target && m.target.closest && m.target.closest(".mob-3d-corner-bar, .mob-3d-docked-hud"))) {
          return;
        }
        enhanceTimer = setTimeout(() => {
          enhanceTimer = null;
          syncQuizOptionTables(document);
          enhance3DStages(document);
          syncWsTabsFade();
        }, 70);
      };

      ["workspaceContent", "masterAmaliView"].forEach((id) => {
        const host = document.getElementById(id);
        if (host) {
          new MutationObserver(scheduleEnhance).observe(host, { childList: true, subtree: true });
        }
      });

      // Segerak data-label jadual MCQ apabila bahasa (BM/EN/DLP) atau tema berubah
      new MutationObserver(() => {
        syncQuizOptionTables(document);
        syncMoreSheetControls();
        syncWsTabsFade();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang", "class"] });

      // Segerak status aktif dok bawah apabila modal Profil dibuka/ditutup
      const profModal = document.getElementById("studentProfileModal");
      if (profModal) {
        new MutationObserver(() => syncChrome()).observe(profModal, { attributes: true, attributeFilter: ["class"] });
      }
    }

    const saveProf = document.getElementById("saveStudentProfileBtn");
    if (saveProf) saveProf.addEventListener("click", () => setTimeout(syncChrome, 80));

    global.addEventListener("resize", () => {
      syncChrome();
      enhance3DStages(document);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireEvents();
    setTimeout(() => {
      syncChrome();
      syncQuizOptionTables(document);
      enhance3DStages(document);
    }, 60);
  });

  global.CHEMLAB_MOBILE_UX = {
    openChapterSheet,
    openMoreSheet,
    closeAllSheets,
    syncChrome,
    syncQuizOptionTables,
    enhance3DStages,
    isMobileViewport,
  };
})(window);
