/* ==========================================================================
   Mutiara ChemLab — Semua 18 Simulasi Radas Makmal Interaktif + Prosedur Amali
   Termasuk Versi Dinaik Taraf:
   • Pentitratan (Lengkung pH Canvas + 3 Asid + 3 Penunjuk + Titisan)
   • Analisis Kualitatif Ion (Tabung Uji Visual + NaOH/NH3 + Cabaran Ion Misteri)
   • Kadar Tindak Balas (Perlanggaran Zarah 2D + Graf Dwi-Lengkung Eksp I vs II)
   ========================================================================== */

(function () {
  "use strict";

  const ELEMENTS_36 = window.KIMIA_DATA.ELEMENTS_36;
  let activeCollisionRaf = null;
  const activeDisposers = new Set();

  function registerDisposer(fn) {
    if (typeof fn === "function") activeDisposers.add(fn);
  }

  function disposeContainer(container) {
    if (!container) return;
    const targets = [container, ...container.querySelectorAll("[data-sim-cleanup]")];
    targets.forEach((node) => {
      if (typeof node._simCleanup === "function") {
        const fn = node._simCleanup;
        node._simCleanup = null;
        activeDisposers.delete(fn);
        try { fn(); } catch (_) {}
      }
    });
  }

  function stopCollisionAnimation() {
    if (activeCollisionRaf) {
      cancelAnimationFrame(activeCollisionRaf);
      activeCollisionRaf = null;
    }
  }

  function stopAnimations() {
    stopCollisionAnimation();
    activeDisposers.forEach((fn) => {
      try { fn(); } catch (_) {}
    });
    activeDisposers.clear();
  }

  function mountTitration3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_TITRATION_3D;
    if (!api || typeof api.mountTitrationLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountTitrationLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Pentitratan:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountRateTemp3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_RATE_TEMP_3D;
    if (!api || typeof api.mountRateTempLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountRateTempLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Kadar Tindak Balas:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountElectrolysis3DSim(el, amaliObj) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_ELECTROLYSIS_3D;
    if (!api || typeof api.mountElectrolysisLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    const startMode = amaliObj && amaliObj.spCode === "9.4.3" ? "aq_cuso4" : "molten_pbbr2";
    let disposeInstance = null;
    try {
      disposeInstance = api.mountElectrolysisLab3D(el, startMode);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Elektrolisis:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountSaltPrep3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_SALT_PREP_3D;
    if (!api || typeof api.mountSaltPrepLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountSaltPrepLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Penyediaan Garam CuSO4:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountGalvanic3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_GALVANIC_3D;
    if (!api || typeof api.mountGalvanicLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountGalvanicLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Sel Kimia:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountRateConc3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_RATE_CONC_3D;
    if (!api || typeof api.mountRateConcLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountRateConcLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Kesan Kepekatan:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountHeatNeut3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_HEAT_NEUT_3D;
    if (!api || typeof api.mountHeatNeutLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountHeatNeutLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Haba Peneutralan:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountVulcanization3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_VULCANIZATION_3D;
    if (!api || typeof api.mountVulcanizationLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountVulcanizationLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Pemvulkanan Getah:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountQualAnalysis3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_QUAL_ANALYSIS_3D;
    if (!api || typeof api.mountQualitativeAnalysisLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountQualitativeAnalysisLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Analisis Kualitatif:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountRusting3DSim(el) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");

    const api = window.KIMIA_RUSTING_3D;
    if (!api || typeof api.mountRustingLab3D !== "function") {
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Enjin 3D (Three.js) Belum Tersedia <em class="bi-en-inline">3D Engine (Three.js) Not Available Yet</em></strong>
            <p>Pastikan folder <code>src/components/3d-lab/</code> telah dimuat naik sepenuhnya dan muat semula halaman (Ctrl+F5).<span class="bi-en">Ensure the <code>src/components/3d-lab/</code> folder is fully loaded and reload the page (Ctrl+F5).</span></p>
          </div>
        </div>
      `;
      return;
    }

    let disposeInstance = null;
    try {
      disposeInstance = api.mountRustingLab3D(el);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Pengaratan Besi:", err);
      el.innerHTML = `
        <div class="sim-dark-stage stack-sm">
          <div class="tit3d-alert error">
            <strong>⚠️ Ralat Memulakan Makmal 3D (WebGL) <em class="bi-en-inline">Error Starting 3D Lab (WebGL)</em></strong>
            <p>${escapeHtml(err && err.message ? err.message : "Sila pastikan WebGL aktif pada pelayar anda.§§Please ensure WebGL is enabled in your browser.")}</p>
          </div>
        </div>
      `;
      return;
    }

    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function mountGeneric3DSim(el, globalKey, mountFnName, label) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");
    const api = window[globalKey];
    if (!api || typeof api[mountFnName] !== "function") {
      el.innerHTML = `<div class="sim-dark-stage stack-sm"><div class="tit3d-alert error"><strong>⚠️ Enjin 3D (${biInline(label)}) Belum Tersedia <em class="bi-en-inline">3D Engine Unavailable</em></strong><p>Sila muat semula halaman (Ctrl+F5).<span class="bi-en">Please reload the page (Ctrl+F5).</span></p></div></div>`;
      return;
    }
    let disposeInstance = null;
    try {
      disposeInstance = api[mountFnName](el);
    } catch (err) {
      console.error(`Gagal memulakan Simulasi 3D ${biPlain(label)}:`, err);
      el.innerHTML = `<div class="sim-dark-stage stack-sm"><div class="tit3d-alert error"><strong>⚠️ Ralat WebGL <em class="bi-en-inline">WebGL Error</em> (${biInline(label)})</strong><p>${escapeHtml(err && err.message ? err.message : "Ralat WebGL§§WebGL Error")}</p></div></div>`;
      return;
    }
    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  const mountAlkaneAlkene3DSim = (el) => mountGeneric3DSim(el, "KIMIA_ALKANE_ALKENE_3D", "mountAlkaneAlkeneLab3D", "Alkana vs Alkena§§Alkanes vs Alkenes");
  const mountNaphthalene3DSim = (el) => mountGeneric3DSim(el, "KIMIA_NAPHTHALENE_3D", "mountNaphthaleneLab3D", "Naftalena§§Naphthalene");
  const mountEmpFormula3DSim = (el) => mountGeneric3DSim(el, "KIMIA_EMP_FORMULA_3D", "mountEmpFormulaLab3D", "Formula Empirik§§Empirical Formula");
  const mountGroup1173DSim = (el) => mountGeneric3DSim(el, "KIMIA_GROUP1_17_3D", "mountGroup117Lab3D", "Kumpulan 1 & 17§§Group 1 & 17");
  const mountIonicCov3DSim = (el) => mountGeneric3DSim(el, "KIMIA_IONIC_COV_3D", "mountIonicCovLab3D", "Sebatian Ion & Kovalen§§Ionic & Covalent Compounds");
  const mountRateSizeCat3DSim = (el) => mountGeneric3DSim(el, "KIMIA_RATE_SIZE_CAT_3D", "mountRateSizeCatLab3D", "Saiz & Mangkin§§Size & Catalyst");
  const mountDisplacement3DSim = (el) => mountGeneric3DSim(el, "KIMIA_DISPLACEMENT_3D", "mountDisplacementLab3D", "Penyesaran Logam & Halogen§§Metal & Halogen Displacement");
  const mountEsterOx3DSim = (el) => mountGeneric3DSim(el, "KIMIA_ESTER_OX_3D", "mountEsterOxLab3D", "Pengoksidaan Etanol & Ester§§Ethanol Oxidation & Ester");
  const mountHeatPrecDisp3DSim = (el) => mountGeneric3DSim(el, "KIMIA_HEAT_PREC_DISP_3D", "mountHeatPrecDispLab3D", "Haba Pemendakan & Penyesaran§§Heat of Precipitation & Displacement");
  const mountLatex3DSim = (el) => mountGeneric3DSim(el, "KIMIA_LATEX_SOAP_3D", "mountLatexLab3D", "Penggumpalan Lateks§§Coagulation of Latex");
  const mountSoapDetergent3DSim = (el) => mountGeneric3DSim(el, "KIMIA_LATEX_SOAP_3D", "mountSoapDetergentLab3D", "Sabun vs Detergen§§Soap vs Detergent");
  const mountHeatCombustion3DSim = (el) => mountGeneric3DSim(el, "KIMIA_HEAT_COMBUSTION_3D", "mountHeatCombustionLab3D", "Haba Pembakaran Alkohol§§Heat of Combustion of Alcohol");
  const mountHeatSalt3DSim = (el) => mountGeneric3DSim(el, "KIMIA_HEAT_SALT_3D", "mountHeatSaltLab3D", "Kesan Haba ke atas Garam§§Effect of Heat on Salts");
  const mountSolubilityTemp3DSim = (el) => mountGeneric3DSim(el, "KIMIA_SOLUBILITY_TEMP_3D", "mountSolubilityTempLab3D", "Kesan Suhu terhadap Keterlarutan Garam§§Effect of Temperature on Salt Solubility");
  const mountPeriod3Oxides3DSim = (el) => mountGeneric3DSim(el, "KIMIA_PERIOD3_OXIDES_3D", "mountPeriod3OxidesLab3D", "Sifat Kimia Oksida Kala 3§§Chemical Properties of Period 3 Oxides");
  const mountAcidAlkaliWater3DSim = (el) => mountGeneric3DSim(el, "KIMIA_ACID_ALKALI_WATER_3D", "mountAcidAlkaliWaterLab3D", "Peranan Air dalam Sifat Asid & Alkali§§Role of Water in Acid & Alkali Properties");
  const mountPhConcentration3DSim = (el) => mountGeneric3DSim(el, "KIMIA_PH_CONC_3D", "mountPhConcentrationLab3D", "Hubungan Nilai pH dengan Kepekatan Ion H⁺ & OH⁻§§Relationship Between pH Value and H⁺ & OH⁻ Ion Concentration");
  const mountAcidChem3DSim = (el) => mountGeneric3DSim(el, "KIMIA_ACID_CHEM_3D", "mountAcidChemLab3D", "Sifat Kimia Asid (Aktiviti 6.4)§§Chemical Properties of Acids (Activity 6.4)");
  const mountAlkaliChem3DSim = (el) => mountGeneric3DSim(el, "KIMIA_ALKALI_CHEM_3D", "mountAlkaliChemLab3D", "Sifat Kimia Alkali (Aktiviti 6.5)§§Chemical Properties of Alkalis (Activity 6.5)");
  const mountStdSolution3DSim = (el) => mountGeneric3DSim(el, "KIMIA_STD_SOLUTION_3D", "mountStdSolutionLab3D", "Penyediaan Larutan Piawai (Aktiviti 6.7 & 6.8)§§Preparation of Standard Solution (Activity 6.7 & 6.8)");
  const mountSaltSolubility3DSim = (el) => mountGeneric3DSim(el, "KIMIA_SALT_SOLUBILITY_3D", "mountSaltSolubilityLab3D", "Keterlarutan Garam dalam Air (Eksp 6.5)§§Solubility of Salts in Water (Exp 6.5)");
  const mountInsolubleSalt3DSim = (el) => mountGeneric3DSim(el, "KIMIA_INSOLUBLE_SALT_3D", "mountInsolubleSaltLab3D", "Penyediaan Garam Tak Terlarutkan (Akt 6.24)§§Preparation of Insoluble Salt (Act 6.24)");
  const mountContinuousVar3DSim = (el) => mountGeneric3DSim(el, "KIMIA_CONT_VAR_3D", "mountContinuousVarLab3D", "Kaedah Perubahan Berterusan PbI₂ (Eksp 6.6)§§Continuous Variation Method PbI₂ (Exp 6.6)");
  const mountAlloyHardness3DSim = (el) => mountGeneric3DSim(el, "KIMIA_ALLOY_HARDNESS_3D", "mountAlloyHardnessLab3D", "Kekerasan Aloi vs Logam Tulen (Eksp 8.1)§§Hardness of Alloy vs Pure Metal (Exp 8.1)");
  const mountUTubeRedox3DSim = (el) => mountGeneric3DSim(el, "KIMIA_UTUBE_REDOX_3D", "mountUTubeRedoxLab3D", "Pemindahan Elektron pada Suatu Jarak (Tiub-U)§§Transfer of Electrons at a Distance (U-Tube)");
  const mountIronIon3DSim = (el) => mountGeneric3DSim(el, "KIMIA_IRON_ION_3D", "mountIronIonConversionLab3D", "Pertukaran Ion Fe²⁺ ↔ Fe³⁺ (Akt 1B)§§Conversion of Fe²⁺ ↔ Fe³⁺ Ions (Act 1B)");
  const mountMetalCorrosion3DSim = (el) => mountGeneric3DSim(el, "KIMIA_METAL_CORROSION_3D", "mountMetalCorrosionLab3D", "Kakisan Logam Kuprum & Besi (Eksp 1D)§§Corrosion of Copper & Iron Metals (Exp 1D)");
  const mountPetroleumDistill3DSim = (el) => mountGeneric3DSim(el, "KIMIA_PETROLEUM_DISTILL_3D", "mountPetroleumDistillLab3D", "Penyulingan Berperingkat Petroleum (Akt 2A)§§Fractional Distillation of Petroleum (Act 2A)");
  const mountExoEndo3DSim = (el) => mountGeneric3DSim(el, "KIMIA_EXO_ENDO_3D", "mountExoEndoLab3D", "Tindak Balas Eksotermik & Endotermik (Akt 3A)§§Exothermic & Endothermic Reactions (Act 3A)");
  const mountNylonSynthesis3DSim = (el) => mountGeneric3DSim(el, "KIMIA_NYLON_SYNTHESIS_3D", "mountNylonSynthesisLab3D", "Pempolimeran Kondensasi Nilon (Akt 4A)§§Condensation Polymerisation of Nylon (Act 4A)");
  const mountLatexDipping3DSim = (el) => mountGeneric3DSim(el, "KIMIA_LATEX_DIPPING_3D", "mountLatexDippingLab3D", "Penghasilan Produk Lateks Celupan Acuan (Akt 4B)§§Production of Mould-Dipped Latex Product (Act 4B)");
  const mountSaponification3DSim = (el) => mountGeneric3DSim(el, "KIMIA_SAPONIFICATION_3D", "mountSaponificationLab3D", "Penyediaan Sabun Komersial Saponifikasi (SP 13.2.2)§§Commercial Soap Saponification Preparation (SP 13.2.2)");
  function mountSaltPrepSmart(el, amaliObj) {
    if (amaliObj && amaliObj.spCode === "6.9.3") return mountInsolubleSalt3DSim(el);
    return mountSaltSolubility3DSim(el);
  }
  function mountRedoxSmart(el, amaliObj) {
    if (amaliObj && amaliObj.spCode === "9.1.2") return mountIronIon3DSim(el);
    return mountUTubeRedox3DSim(el);
  }
  function mountPolimerSmart(el, amaliObj) {
    if (amaliObj && amaliObj.spCode === "12.2.2b") return mountLatexDipping3DSim(el);
    return mountNylonSynthesis3DSim(el);
  }
  function mountAcidAlkaliChemSmart(el, amaliObj) {
    if (amaliObj && amaliObj.spCode === "6.4.2") return mountAlkaliChem3DSim(el);
    return mountAcidChem3DSim(el);
  }
  function mountElectrolysisFactors3DSim(el, amaliObj) {
    if (!el) return;
    disposeContainer(el);
    el.setAttribute("data-sim-cleanup", "true");
    const api = window.KIMIA_ELECTROLYSIS_FACTORS_3D;
    if (!api || typeof api.mountElectrolysisFactorsAppLab3D !== "function") {
      el.innerHTML = `<div class="sim-dark-stage stack-sm"><div class="tit3d-alert error"><strong>⚠️ Enjin 3D (Faktor &amp; Aplikasi Elektrolisis) Belum Tersedia <em class="bi-en-inline">3D Engine (Electrolysis Factors &amp; Applications) Unavailable</em></strong><p>Sila muat semula halaman (Ctrl+F5).<span class="bi-en">Please reload the page (Ctrl+F5).</span></p></div></div>`;
      return;
    }
    const startMod = amaliObj && amaliObj.spCode === "9.4.5" ? "plate" : "conc";
    let disposeInstance = null;
    try {
      disposeInstance = api.mountElectrolysisFactorsAppLab3D(el, startMod);
    } catch (err) {
      console.error("Gagal memulakan Simulasi 3D Faktor & Aplikasi Elektrolisis:", err);
      el.innerHTML = `<div class="sim-dark-stage stack-sm"><div class="tit3d-alert error"><strong>⚠️ Ralat WebGL (Elektrolisis 4 Modul) <em class="bi-en-inline">WebGL Error (4-Module Electrolysis)</em></strong><p>${escapeHtml(err && err.message ? err.message : "Ralat WebGL§§WebGL Error")}</p></div></div>`;
      return;
    }
    const cleanup = () => {
      if (typeof disposeInstance === "function") {
        const d = disposeInstance;
        disposeInstance = null;
        try { d(); } catch (_) {}
      }
    };
    el._simCleanup = cleanup;
    registerDisposer(cleanup);
  }

  function escapeRaw(str) {
    if (window.BI && typeof window.BI.esc === "function") return window.BI.esc(str);
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function biPlain(str) {
    if (window.BI && typeof window.BI.plain === "function") return window.BI.plain(str);
    return String(str ?? "").replace(/§§/g, " / ");
  }

  function biInline(str, withSlash) {
    if (window.BI && typeof window.BI.inline === "function") return window.BI.inline(str, withSlash);
    return escapeRaw(biPlain(str));
  }

  function escapeHtml(str) {
    if (window.BI && typeof window.BI.html === "function") return window.BI.html(str);
    return escapeRaw(str);
  }

  /* ------------------------------------------------------------------------
     SIMULATOR PROSEDUR LANGKAH DEMI LANGKAH INTERAKTIF (UNTUK SEMUA 46 AMALI WAJIB)
     ------------------------------------------------------------------------ */
  function mountProceduralAmaliSim(el, amaliObj) {
    const rawSteps = (
      amaliObj.prosedur ||
      "1. Sediakan radas dan bahan kimia mengikut piawaian keselamatan.§§1. Prepare apparatus and chemicals according to safety standards.\n2. Jalankan eksperimen dan rekod pemerhatian.§§2. Carry out the experiment and record observations.\n3. Buat kesimpulan berdasarkan data.§§3. Make a conclusion based on the data."
    )
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const rawItems = (() => {
      const src = amaliObj.bahanRadas || "Bikar, silinder penyukat, rod kaca§§Beaker, measuring cylinder, glass rod";
      const sepIdx = src.indexOf("§§");
      if (sepIdx === -1) {
        return src.split(/[,|;]/).map((s) => s.trim()).filter(Boolean).slice(0, 10);
      }
      const bmArr = src.slice(0, sepIdx).split(/[,|;]/).map((s) => s.trim()).filter(Boolean);
      const enArr = src.slice(sepIdx + 2).split(/[,|;]/).map((s) => s.trim()).filter(Boolean);
      return bmArr.slice(0, 10).map((bm, i) => (enArr[i] ? `${bm}§§${enArr[i]}` : bm));
    })();

    const fullText = `${amaliObj.title || ""} ${amaliObj.bahanRadas || ""} ${amaliObj.prosedur || ""} ${amaliObj.tujuan || ""}`.toLowerCase();

    // Kesan jenis radas utama amali supaya visual benar-benar sepadan dengan eksperimen sebenar!
    function detectScene() {
      if (/buret|pipet|pentitratan|fenolftalein|metil jingga/.test(fullText)) return "titration";
      if (/tanda\s*['"]?x['"]?|tiosulfat|jam randik/.test(fullText)) return "rate_x";
      if (/kalorimeter|polistirena|haba\s+(pemendakan|penyesaran|peneutralan|pembakaran)|eksotermik|endotermik/.test(fullText)) return "calorimeter";
      if (/pemberat|bebola keluli|lekukan|kekerasan|aloi|gangsa/.test(fullText)) return "hardness_alloy";
      if (/kondenser|penyulingan|petroleum|penapaian|ester|refluks/.test(fullText)) return "organic_distill";
      if (/voltmeter|elektrolisis|elektrod|tiub-u|titian garam|bateri|penyaduran|penulenan|pengaratan/.test(fullText)) return "electrochem";
      if (/penunu bunsen|mangkuk pijar|kukus air|panaskan|didihkan|lebur|beku|naftalena|salur penghantar|air kapur|kayu uji/.test(fullText)) return "heating_gas";
      return "beaker_testtube";
    }

    const sceneType = detectScene();
    const SCENE_NAMES = {
      titration: "Susunan Radas Pentitratan (Buret + Kelalang Kon)§§Titration Apparatus Set-up (Burette + Conical Flask)",
      rate_x: "Susunan Radas Kadar Tindak Balas (Tanda 'X' + Jam Randik)§§Rate of Reaction Apparatus Set-up ('X' Mark + Stopwatch)",
      calorimeter: "Susunan Radas Termokimia (Cawan Polistirena + Termometer)§§Thermochemistry Apparatus Set-up (Polystyrene Cup + Thermometer)",
      hardness_alloy: "Susunan Radas Ujian Kekerasan (Pemberat + Bebola Keluli)§§Hardness Test Apparatus Set-up (Weight + Steel Ball)",
      organic_distill: "Susunan Radas Penyulingan / Organik (Kondenser Liebig)§§Distillation / Organic Apparatus Set-up (Liebig Condenser)",
      electrochem: "Susunan Radas Elektrokimia (Elektrod + Litar Elektrik)§§Electrochemistry Apparatus Set-up (Electrodes + Electric Circuit)",
      heating_gas: "Susunan Radas Pemanasan & Ujian Gas (Penunu Bunsen)§§Heating & Gas Test Apparatus Set-up (Bunsen Burner)",
      beaker_testtube: "Susunan Radas Makmal (Bikar, Silinder & Tabung Uji)§§Laboratory Apparatus Set-up (Beaker, Cylinder & Test Tube)"
    };

    let curStep = 0;
    let checkedItems = {};
    let showVars = false;
    let autoTimer = null;

    function clearAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function getStepFlags(stepTxt) {
      const t = stepTxt.toLowerCase();
      return {
        heat: /panas|didih|bakar|nyala|lebur|api|bunsen|kukus/.test(t),
        pour: /tuang|tambah|titis|sukat|masukkan|campur|pipet|alir/.test(t),
        stir: /kacau|goncang|pusar/.test(t),
        filter: /turas|bilas|kering/.test(t),
        measure: /rekod|catat|ukur|timbang|baca|suhu|masa|diameter|voltan/.test(t),
        gas: /gas|gelembung|air kapur|kayu uji|buak/.test(t),
        precip: /mendakan|keruh|gumpal|pepejal|enapan|kekat/.test(t),
        color: /warna|biru|hijau|merah|kuning|ungu|perang|jingga|jernih/.test(t)
      };
    }

    function getStepWhyAndTip(stepTxt, idx, total) {
      const f = getStepFlags(stepTxt);
      if (f.heat) return `🔥 <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Pemanasan membekalkan tenaga haba/tenaga kinetik untuk memulakan tindak balas atau mengubah keadaan fizik. Panaskan secara perlahan dan seragam (gunakan kukus air bagi bahan organik mudah terbakar seperti etanol).<span class="bi-en">Heating supplies heat/kinetic energy to initiate the reaction or change physical state. Heat gently and evenly (use a water bath for flammable organic substances such as ethanol).</span>`;
      if (f.filter) return `🧪 <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Penurasan mengasingkan pepejal (baki turasan) daripada cecair (hasil turasan). Bilas baki turasan dengan sedikit air suling untuk menyingkirkan bendasing/ion larut yang melekat.<span class="bi-en">Filtration separates solids (residue) from liquid (filtrate). Rinse the residue with a little distilled water to remove adhering impurities/soluble ions.</span>`;
      if (f.measure && /suhu|termometer/.test(stepTxt.toLowerCase())) return `🌡️ <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Kacau larutan perlahan-lahan menggunakan termometer dan rekod suhu tertinggi/terendah serta-merta dengan <strong>1 tempat perpuluhan</strong> (cth. 34.5 °C).<span class="bi-en">Stir the solution gently with the thermometer and record the highest/lowest temperature immediately to 1 decimal place (e.g. 34.5 °C).</span>`;
      if (f.measure && /buret|pipet/.test(stepTxt.toLowerCase())) return `📏 <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Bilas buret dengan asid dan pipet dengan alkali dahulu. Baca bahagian bawah meniskus pada aras mata dan rekod kepada <strong>2 tempat perpuluhan</strong> (cth. 24.50 cm³).<span class="bi-en">Rinse the burette with acid and pipette with alkali first. Read the bottom of the meniscus at eye level and record to 2 decimal places (e.g. 24.50 cm³).</span>`;
      if (f.measure) return `⏱️ <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Rekod bacaan alat pengukur pada aras mata bagi mengelakkan ralat paralaks, dan ulang sekurang-kurangnya 2–3 kali untuk mendapatkan nilai purata yang jitu.<span class="bi-en">Record measuring instrument readings at eye level to avoid parallax error, and repeat at least 2–3 times to obtain an accurate average value.</span>`;
      if (f.gas) return `💨 <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Perhatikan pembuakan gelembung gas dan uji serta-merta (H₂: kayu uji bernyala bunyi 'pop'; O₂: kayu uji berbara menyala; CO₂: air kapur keruh; Cl₂: litmus biru lembap merah lalu luntur).<span class="bi-en">Observe effervescence of gas bubbles and test immediately (H₂: lighted splinter gives 'pop' sound; O₂: glowing splinter relights; CO₂: limewater turns cloudy; Cl₂: damp blue litmus turns red then bleaches).</span>`;
      if (f.precip) return `⚪ <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Nyatakan <strong>warna mendakan</strong> (cth. mendakan putih / biru / perang) dan uji sama ada larut dalam reagen berlebihan jika berkaitan.<span class="bi-en">State the colour of the precipitate (e.g. white / blue / brown precipitate) and test whether it dissolves in excess reagent if applicable.</span>`;
      if (f.stir) return `🥄 <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Pengacauan/penggoncangan memastikan bahan tindak balas bercampur sekata dan zarah bertembung dengan cekap di seluruh larutan.<span class="bi-en">Stirring/shaking ensures reactants mix uniformly and particles collide effectively throughout the solution.</span>`;
      if (f.pour) return `🧫 <strong>Bayangan &amp; Tip Kertas 3 <em class="bi-en-inline">Paper 3 Hint &amp; Tip</em>:</strong> Sukat isi padu/jisim bahan dengan tepat seperti yang ditetapkan (pemboleh ubah dimalarkan) supaya perbandingan eksperimen adil.<span class="bi-en">Measure the volume/mass of substances accurately as specified (constant variable) so the experimental comparison is fair.</span>`;
      if (idx === total - 1) return `✅ <strong>Langkah Akhir <em class="bi-en-inline">Final Step</em>:</strong> Bandingkan semua pemerhatian yang direkodkan dengan hipotesis awal untuk membuat kesimpulan saintifik yang tepat.<span class="bi-en">Compare all recorded observations with the initial hypothesis to draw an accurate scientific conclusion.</span>`;
      return `🔬 <strong>Bayangan Prosedur <em class="bi-en-inline">Procedure Hint</em>:</strong> Pastikan susunan radas kemas, kedap (jika melibatkan gas) dan mematuhi langkah keselamatan makmal sebelum meneruskan ke langkah seterusnya.<span class="bi-en">Ensure the apparatus set-up is neat, airtight (if gas is involved) and complies with laboratory safety measures before proceeding to the next step.</span>`;
    }

    function renderApparatusSvg(stepIdx, total, flags) {
      const pct = (stepIdx + 1) / total;
      const isLast = stepIdx === total - 1;
      const liqCol = isLast ? "#34d399" : (flags.precip ? "#fde047" : (flags.color ? "#a855f7" : "#38bdf8"));
      let inner = "";

      if (sceneType === "titration") {
        const dropOn = flags.pour || stepIdx > 0;
        const flaskCol = isLast ? "#f8fafc" : (stepIdx >= total - 2 ? "#fbcfe8" : "#f472b6");
        inner = `
          <line x1="42" y1="16" x2="42" y2="152" stroke="#94a3b8" stroke-width="4"/>
          <line x1="22" y1="152" x2="112" y2="152" stroke="#94a3b8" stroke-width="4"/>
          <line x1="42" y1="42" x2="114" y2="42" stroke="#cbd5e1" stroke-width="3"/>
          <!-- Buret -->
          <rect x="114" y="14" width="14" height="66" rx="2" fill="rgba(56,189,248,0.22)" stroke="#e2e8f0" stroke-width="1.8"/>
          <rect x="116" y="${Math.round(22 + pct * 36)}" width="10" height="${Math.round(56 - pct * 36)}" fill="#38bdf8" fill-opacity="0.72"/>
          <line x1="121" y1="80" x2="121" y2="92" stroke="#e2e8f0" stroke-width="2"/>
          ${dropOn ? `<circle cx="121" cy="99" r="2.8" fill="#38bdf8"/>` : ""}
          <!-- Kelalang Kon -->
          <path d="M111 104 L131 104 L148 148 L94 148 Z" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
          <path d="M102 128 L140 128 L146 146 L96 146 Z" fill="${flaskCol}" fill-opacity="0.78"/>
          <rect x="86" y="149" width="70" height="5" fill="#f8fafc"/>
          <text x="150" y="48" fill="#7dd3fc" font-size="7.8" font-weight="700">Buret / Burette</text>
          <text x="212" y="122" text-anchor="middle" fill="#fde68a" font-size="7.6" font-weight="700">${isLast ? "Takat Akhir / End-point" : "Kelalang Kon / Flask"}</text>
          <text x="212" y="134" text-anchor="middle" fill="#fde68a" font-size="7.6" font-weight="700">${isLast ? "Dicapai! / Reached!" : "+ Penunjuk / Indicator"}</text>
        `;
      } else if (sceneType === "rate_x") {
        const cloudOp = Math.min(0.95, 0.1 + pct * 0.85);
        inner = `
          <rect x="52" y="138" width="96" height="12" rx="2" fill="#f8fafc"/>
          <text x="100" y="148" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900" opacity="${Math.max(0.08, 1 - cloudOp)}">✕</text>
          <path d="M88 46 L112 46 L136 136 L64 136 Z" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
          <path d="M72 98 L128 98 L134 134 L66 134 Z" fill="#fef08a" fill-opacity="${cloudOp.toFixed(2)}"/>
          <circle cx="204" cy="86" r="28" fill="#1e293b" stroke="#c8ff2e" stroke-width="2.2"/>
          <line x1="204" y1="86" x2="${204 + Math.round(Math.sin(pct * 4.5) * 18)}" y2="${86 - Math.round(Math.cos(pct * 4.5) * 18)}" stroke="#c8ff2e" stroke-width="2.5"/>
          <text x="204" y="128" text-anchor="middle" fill="#fde68a" font-size="7.8" font-weight="700">Jam / Timer: ${Math.round(pct * 42)}.0 s</text>
          <text x="138" y="34" text-anchor="middle" fill="#c8ff2e" font-size="7.8" font-weight="700">${isLast ? "Tanda 'X' Hilang / 'X' Mark Hidden!" : "Sulfur makin keruh / More cloudy"}</text>
        `;
      } else if (sceneType === "calorimeter") {
        const mercH = Math.round(32 + pct * 44);
        inner = `
          <path d="M76 52 L88 142 L152 142 L164 52 Z" fill="rgba(226,232,240,0.16)" stroke="#f8fafc" stroke-width="2.5"/>
          <path d="M84 86 L91 140 L149 140 L156 86 Z" fill="${isLast ? "rgba(239,68,68,0.48)" : "rgba(56,189,248,0.38)"}"/>
          <rect x="117" y="18" width="6" height="106" rx="3" fill="#e2e8f0"/>
          <rect x="118.5" y="${124 - mercH}" width="3" height="${mercH}" fill="#ef4444"/>
          <circle cx="120" cy="124" r="5" fill="#ef4444"/>
          <text x="180" y="64" fill="#fde68a" font-size="7.8" font-weight="700">Termometer / Thermometer</text>
          <text x="180" y="80" fill="#c8ff2e" font-size="9" font-weight="800">${(27 + pct * 7.5).toFixed(1)} °C</text>
          <text x="138" y="156" text-anchor="middle" fill="#cbd5e1" font-size="7.6">Cawan Polistirena / Polystyrene Cup</text>
        `;
      } else if (sceneType === "hardness_alloy") {
        const dropY = flags.measure || isLast ? 102 : (stepIdx === 0 ? 34 : 62);
        inner = `
          <line x1="48" y1="16" x2="48" y2="152" stroke="#94a3b8" stroke-width="4"/>
          <line x1="28" y1="152" x2="180" y2="152" stroke="#94a3b8" stroke-width="4"/>
          <line x1="48" y1="22" x2="128" y2="22" stroke="#cbd5e1" stroke-width="3"/>
          <line x1="128" y1="22" x2="128" y2="${dropY}" stroke="#fde047" stroke-width="1.8" stroke-dasharray="3 2"/>
          <rect x="108" y="${dropY}" width="40" height="24" rx="4" fill="#475569" stroke="#e2e8f0" stroke-width="1.8"/>
          <text x="128" y="${dropY + 15}" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="800">1 kg</text>
          <circle cx="128" cy="131" r="6" fill="#cbd5e1"/>
          <rect x="86" y="136" width="84" height="15" rx="3" fill="#d97706" stroke="#fde68a"/>
          <text x="216" y="88" text-anchor="middle" fill="#c8ff2e" font-size="7.6" font-weight="700">${isLast ? "Ukur / Measure" : "Jatuhkan / Drop"}</text>
          <text x="216" y="100" text-anchor="middle" fill="#c8ff2e" font-size="7.6" font-weight="700">${isLast ? "Lekukan / Dent" : "Pemberat 1 kg"}</text>
        `;
      } else if (sceneType === "organic_distill") {
        inner = `
          <circle cx="62" cy="116" r="24" fill="rgba(250,204,21,0.34)" stroke="#e2e8f0" stroke-width="2"/>
          <rect x="55" y="54" width="14" height="40" fill="none" stroke="#e2e8f0" stroke-width="2"/>
          <line x1="62" y1="18" x2="62" y2="76" stroke="#f8fafc" stroke-width="2.5"/>
          <circle cx="62" cy="76" r="3.5" fill="#ef4444"/>
          ${flags.heat || stepIdx >= 1 ? `<path d="M62 162 Q52 150 62 141 Q72 150 62 162 Z" fill="#f97316"/>` : ""}
          <line x1="69" y1="68" x2="188" y2="110" stroke="#cbd5e1" stroke-width="4"/>
          <rect x="92" y="80.5" width="76" height="18" rx="4" transform="rotate(19.4 130 89.5)" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.6"/>
          <rect x="184" y="110" width="38" height="36" rx="4" fill="${liqCol}" fill-opacity="0.55" stroke="#e2e8f0" stroke-width="1.8"/>
          <text x="142" y="54" text-anchor="middle" fill="#7dd3fc" font-size="7.5">Kondenser / Liebig Condenser</text>
          <text x="196" y="156" text-anchor="middle" fill="#c8ff2e" font-size="7.4" font-weight="700">Hasil Sulingan / Distillate</text>
        `;
      } else if (sceneType === "electrochem") {
        const flowOn = stepIdx >= 1;
        inner = `
          <rect x="34" y="76" width="76" height="66" rx="4" fill="rgba(56,189,248,0.25)" stroke="#e2e8f0" stroke-width="2"/>
          <rect x="164" y="76" width="76" height="66" rx="4" fill="rgba(52,211,153,0.25)" stroke="#e2e8f0" stroke-width="2"/>
          <rect x="64" y="56" width="12" height="66" rx="2" fill="#94a3b8" stroke="#f8fafc"/>
          <rect x="196" y="56" width="12" height="66" rx="2" fill="#d97706" stroke="#fde68a"/>
          <path d="M70 56 L70 28 L202 28 L202 56" fill="none" stroke="${flowOn ? "#c8ff2e" : "#64748b"}" stroke-width="2.5" class="${flowOn ? "electron-flow-right" : ""}"/>
          <circle cx="136" cy="28" r="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <text x="136" y="32" text-anchor="middle" fill="#c8ff2e" font-size="10" font-weight="800">V/⚡</text>
          <path d="M98 92 Q136 62 176 92" fill="none" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/>
          ${flags.gas ? `<circle cx="70" cy="84" r="3" fill="#fff"/><circle cx="202" cy="84" r="3" fill="#fff"/>` : ""}
          <text x="138" y="156" text-anchor="middle" fill="#c8ff2e" font-size="7.4" font-weight="700">${flowOn ? "Litar Lengkap — Redoks / Complete Circuit" : "Susun Elektrod / Set Up Electrodes"}</text>
        `;
      } else if (sceneType === "heating_gas") {
        inner = `
          <rect x="52" y="42" width="40" height="72" rx="16" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
          <rect x="54" y="74" width="36" height="38" rx="14" fill="${liqCol}" fill-opacity="0.72"/>
          ${flags.heat || stepIdx >= 1 ? `<path d="M72 148 Q58 130 72 116 Q86 130 72 148 Z" fill="#f97316"/><path d="M72 146 Q65 134 72 124 Q79 134 72 146 Z" fill="#38bdf8"/>` : ""}
          <path d="M72 42 L72 22 L196 22 L196 106" fill="none" stroke="#94a3b8" stroke-width="2.4"/>
          <rect x="178" y="64" width="36" height="74" rx="14" fill="${isLast || flags.gas ? "rgba(226,232,240,0.62)" : "rgba(56,189,248,0.22)"}" stroke="#e2e8f0" stroke-width="2"/>
          ${flags.gas || isLast ? `<circle cx="192" cy="108" r="3" fill="#fff"/><circle cx="200" cy="94" r="2.8" fill="#fff"/><circle cx="195" cy="80" r="3.2" fill="#fff"/>` : ""}
          <text x="76" y="160" text-anchor="middle" fill="#fde68a" font-size="7.3">${flags.heat ? "Panaskan / Heating" : "Tabung Didih / Tube"}</text>
          <text x="196" y="152" text-anchor="middle" fill="#c8ff2e" font-size="7.3" font-weight="700">${flags.gas ? "Uji Gas / Gas Test" : "Pemerhatian / Observe"}</text>
        `;
      } else {
        const fillH = Math.round(24 + pct * 44);
        inner = `
          <rect x="20" y="140" width="236" height="6" rx="2" fill="#64748b"/>
          <path d="M46 52 L46 136 L112 136 L112 52" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
          <rect x="48" y="${134 - fillH}" width="62" height="${fillH}" fill="${liqCol}" fill-opacity="0.58"/>
          ${flags.pour ? `<line x1="79" y1="22" x2="79" y2="${134 - fillH}" stroke="#38bdf8" stroke-width="3" stroke-dasharray="4 3"/>` : ""}
          ${flags.stir ? `<line x1="60" y1="32" x2="96" y2="128" stroke="#f8fafc" stroke-width="3"/>` : ""}
          <!-- Rak Tabung Uji -->
          <rect x="148" y="48" width="22" height="82" rx="10" fill="none" stroke="#e2e8f0" stroke-width="2"/>
          <rect x="150" y="84" width="18" height="44" rx="8" fill="${isLast ? "#c8ff2e" : "#fb923c"}" fill-opacity="0.82"/>
          <rect x="194" y="48" width="22" height="82" rx="10" fill="none" stroke="#e2e8f0" stroke-width="2"/>
          <rect x="196" y="84" width="18" height="44" rx="8" fill="${flags.precip ? "#fde047" : "#38bdf8"}" fill-opacity="0.72"/>
          ${flags.gas ? `<circle cx="159" cy="76" r="2.8" fill="#fff"/><circle cx="163" cy="64" r="2.5" fill="#fff"/>` : ""}
          <rect x="136" y="96" width="92" height="4" fill="#94a3b8"/>
          <text x="138" y="158" text-anchor="middle" fill="#c8ff2e" font-size="7.5" font-weight="700">${flags.filter ? "Turas &amp; Bilas / Filter &amp; Rinse" : flags.precip ? "Mendakan Terbentuk / Precipitate!" : "Pemerhatian / Observation"}</text>
        `;
      }

      return `
        <svg viewBox="0 0 276 168" style="width:100%;max-width:276px;height:auto;display:block;">
          ${inner}
        </svg>
      `;
    }

    function renderStep() {
      const isLast = curStep === rawSteps.length - 1;
      const pct = Math.round(((curStep + 1) / rawSteps.length) * 100);
      const flags = getStepFlags(rawSteps[curStep]);
      const tipHtml = getStepWhyAndTip(rawSteps[curStep], curStep, rawSteps.length);
      const checkedCount = Object.values(checkedItems).filter(Boolean).length;

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="card-header" style="margin-bottom:0">
            <div>
              <span class="hero-pill pill-lime">Meja Makmal Maya Interaktif <em class="bi-en-inline">Interactive Virtual Lab Bench</em> &bull; SP ${escapeRaw(amaliObj.spCode)}</span>
              <small style="display:block;color:#94a3b8;margin-top:0.25rem;font-size:0.77rem;">${biInline(SCENE_NAMES[sceneType])}</small>
            </div>
            <span style="font-family:var(--font-mono);font-size:0.78rem;color:#c8ff2e;font-weight:700;">Langkah <em class="bi-en-inline">Step</em> ${curStep + 1} / ${rawSteps.length} (${pct}%)</span>
          </div>

          <!-- Bar Kemajuan + Stepper Boleh Klik -->
          <div class="progress-track" style="height:8px;background:#1e293b;border-color:#334155;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="amali-stepper-bar">
            ${rawSteps.map((_, idx) => `<button type="button" data-st="${idx}" class="amali-step-pill ${idx === curStep ? "active" : idx < curStep ? "done" : ""} proc-st-pill">${idx < curStep ? "✓ " : ""}L${idx + 1}</button>`).join("")}
          </div>

          <div class="sim-grid" style="grid-template-columns:0.46fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="display:flex;flex-direction:column;align-items:center;gap:0.4rem;background:#020617;">
              ${renderApparatusSvg(curStep, rawSteps.length, flags)}
              <div style="display:flex;flex-wrap:wrap;gap:0.3rem;justify-content:center;">
                ${flags.heat ? `<span class="hero-pill pill-amber">🔥 Pemanasan <em class="bi-en-inline">Heating</em></span>` : ""}
                ${flags.pour ? `<span class="hero-pill pill-pink">🧪 Tambah/Sukat <em class="bi-en-inline">Add/Measure</em></span>` : ""}
                ${flags.gas ? `<span class="hero-pill pill-lime">💨 Gas/Gelembung <em class="bi-en-inline">Gas/Bubbles</em></span>` : ""}
                ${flags.precip ? `<span class="hero-pill pill-amber">⚪ Mendakan <em class="bi-en-inline">Precipitate</em></span>` : ""}
                ${flags.measure ? `<span class="hero-pill pill-white">📏 Rekod Data <em class="bi-en-inline">Record Data</em></span>` : ""}
              </div>
            </div>

            <div class="stack-sm">
              <div class="sim-subpanel" style="border-left:4px solid #fbbf24;">
                <strong style="display:block;font-size:0.74rem;color:#fbbf24;text-transform:uppercase;margin-bottom:0.3rem;">Tindakan Prosedur Langkah ${curStep + 1} <em class="bi-en-inline">Procedure Action Step ${curStep + 1}</em>:</strong>
                <p style="font-size:0.92rem;font-weight:700;color:#f8fafc;line-height:1.5;">${escapeHtml(rawSteps[curStep])}</p>
              </div>
              <div class="sim-subpanel" style="font-size:0.81rem;color:#cbd5e1;border-left:4px solid #38bdf8;">
                ${tipHtml}
              </div>
              ${isLast
                ? `<div class="sim-subpanel" style="border-color:#22c55e;background:rgba(22,163,74,0.18);font-size:0.84rem;color:#ecfdf5;"><strong>✅ Pemerhatian &amp; Kesimpulan Amali <em class="bi-en-inline">Observation &amp; Practical Conclusion</em>:</strong> ${escapeHtml(amaliObj.kesimpulan)}</div>`
                : ""}
              <div class="btn-row">
                <button id="procPrevBtn" class="btn btn-dark btn-sm" type="button" ${curStep === 0 ? "disabled" : ""}>&larr; Sebelum <em class="bi-en-inline">Prev</em></button>
                <button id="procNextBtn" class="btn btn-lime btn-sm" type="button">${isLast ? `🔄 Ulang Dari Mula <em class="bi-en-inline">Restart</em>` : `Langkah Seterusnya <em class="bi-en-inline">Next Step</em> &rarr;`}</button>
                <button id="procAutoBtn" class="btn btn-brand btn-sm" type="button">${autoTimer ? `⏸ Henti Auto <em class="bi-en-inline">Stop Auto</em>` : `▶ Auto-Main <em class="bi-en-inline">Auto-Play</em>`}</button>
                <button id="procVarsBtn" class="btn btn-dark btn-sm" type="button">${showVars ? `Sembunyi PM/PB/PD <em class="bi-en-inline">Hide MV/RV/CV</em>` : `📋 Semak PM/PB/PD &amp; Radas <em class="bi-en-inline">Check MV/RV/CV &amp; Apparatus</em>`}</button>
              </div>
            </div>
          </div>

          ${showVars ? `
            <div class="sim-subpanel stack-sm" style="font-size:0.81rem;">
              <div class="grid-3">
                <div><strong style="color:#fde68a;">Dimanipulasikan (PM) <em class="bi-en-inline">Manipulated (MV)</em>:</strong><br/>${escapeHtml(amaliObj.pm)}</div>
                <div><strong style="color:#6ee7b7;">Bergerak Balas (PB) <em class="bi-en-inline">Responding (RV)</em>:</strong><br/>${escapeHtml(amaliObj.pb)}</div>
                <div><strong style="color:#93c5fd;">Dimalarkan (PD) <em class="bi-en-inline">Constant (CV)</em>:</strong><br/>${escapeHtml(amaliObj.pd)}</div>
              </div>
              <div style="border-top:1px solid #334155;padding-top:0.55rem;">
                <strong style="color:#c8ff2e;display:block;margin-bottom:0.35rem;">🧰 Senarai Semak Radas &amp; Bahan <em class="bi-en-inline">Apparatus &amp; Materials Checklist</em> (${checkedCount}/${rawItems.length} disediakan / prepared — klik untuk tanda / click to tick):</strong>
                <div class="btn-row">
                  ${rawItems.map((it, i) => `<button type="button" data-ri="${i}" class="btn btn-sm ${checkedItems[i] ? "btn-lime" : "btn-dark"} proc-rad-chk">${checkedItems[i] ? "✓ " : "○ "}${biInline(it)}</button>`).join("")}
                </div>
              </div>
            </div>
          ` : ""}
        </div>
      `;

      el.querySelector("#procPrevBtn").addEventListener("click", () => {
        clearAuto();
        if (curStep > 0) { curStep--; renderStep(); }
      });
      el.querySelector("#procNextBtn").addEventListener("click", () => {
        clearAuto();
        curStep = isLast ? 0 : curStep + 1;
        renderStep();
      });
      el.querySelector("#procAutoBtn").addEventListener("click", () => {
        if (autoTimer) {
          clearAuto();
          renderStep();
        } else {
          if (curStep >= rawSteps.length - 1) curStep = 0;
          autoTimer = setInterval(() => {
            if (!document.body.contains(el)) { clearAuto(); return; }
            if (curStep < rawSteps.length - 1) { curStep++; renderStep(); }
            else { clearAuto(); renderStep(); }
          }, 2600);
          renderStep();
        }
      });
      el.querySelector("#procVarsBtn").addEventListener("click", () => {
        showVars = !showVars;
        renderStep();
      });
      el.querySelectorAll(".proc-st-pill").forEach((b) => {
        b.addEventListener("click", () => { clearAuto(); curStep = +b.dataset.st; renderStep(); });
      });
      el.querySelectorAll(".proc-rad-chk").forEach((b) => {
        b.addEventListener("click", () => { const idx = +b.dataset.ri; checkedItems[idx] = !checkedItems[idx]; renderStep(); });
      });
    }
    renderStep();
  }

  /* ------------------------------------------------------------------------
     (A) T4 B1: PENGURUSAN SISA MAKMAL
     ------------------------------------------------------------------------ */
  function mountSafetySim(el) {
    const opts = [
      { label: "Hidrogen peroksida, H₂O₂ / Hydrogen peroxide, H₂O₂", ans: "Kepekatan rendah boleh dituang ke singki bersama air yang banyak. Kepekatan tinggi dicairkan dan ditambah natrium sulfit dahulu.§§Low concentration can be poured into the sink with plenty of water. High concentration must be diluted and sodium sulphite added first." },
      { label: "Kaca pecah & sarung tangan getah / Broken glass & rubber gloves", ans: "Mesti dibuang ke dalam bekas khas sisa pepejal makmal (bukan tong sampah biasa).§§Must be disposed of in a special laboratory solid waste container (not ordinary rubbish bins)." },
      { label: "Pelarut organik & hidrokarbon (Alkohol, Benzena) / Organic solvents & hydrocarbons", ans: "Toksik dan mudah terbakar. Simpan dalam bekas khas kaca/plastik berlabel untuk pelupusan terjadual (dilarang buang ke singki).§§Toxic and flammable. Store in labelled glass/plastic special containers for scheduled disposal (never pour into the sink)." },
      { label: "Larutan logam berat (Plumbum, Merkuri, Kuprum) / Heavy metal solutions (Pb, Hg, Cu)", ans: "Masukkan ke dalam beg plastik, sejatkan di dalam kebuk wasap, ikat dan hantar ke pusat pelupusan sisa terjadual.§§Place in a plastic bag, evaporate in a fume chamber, seal and send to a scheduled waste disposal centre." },
      { label: "Tumpahan Merkuri (Termometer Pecah) / Mercury Spill (Broken Thermometer)", ans: "Maklum guru → Sekat kawasan tumpahan → Tabur serbuk sulfur (membentuk HgS stabil tidak meruap) → Hubungi Jabatan Bomba.§§Inform the teacher → Restrict the spill area → Sprinkle sulphur powder (forms stable non-volatile HgS) → Call the Fire Department." }
    ];
    el.innerHTML = `
      <div class="stack-sm">
        <select id="safetySel" class="select-field">
          ${opts.map((o, i) => `<option value="${i}">${escapeRaw(o.label)}</option>`).join("")}
        </select>
        <div id="safetyOut" class="def-box">${escapeHtml(opts[0].ans)}</div>
      </div>
    `;
    el.querySelector("#safetySel").addEventListener("change", (e) => {
      el.querySelector("#safetyOut").innerHTML = escapeHtml(opts[+e.target.value].ans);
    });
  }

  /* ------------------------------------------------------------------------
     (B) T4 B2: EKSPERIMEN TAKAT LEBUR & TAKAT BEKU NAFTALENA
     ------------------------------------------------------------------------ */
  function mountNaphthaleneLabSim(el) {
    let mode = "heat";
    let step = 0;
    const heatData = [
      { t: 0, temp: 62, state: "Pepejal (Suhu meningkat)§§Solid (Temperature rising)", note: "Zarah bergetar semakin pantas pada kedudukan tetap.§§Particles vibrate faster at their fixed positions." },
      { t: 60, temp: 74, state: "Pepejal (Menghampiri 80 °C)§§Solid (Approaching 80 °C)", note: "Tenaga kinetik zarah terus meningkat.§§The kinetic energy of the particles continues to increase." },
      { t: 120, temp: 80, state: "Pepejal + Cecair (Peleburan)§§Solid + Liquid (Melting)", note: "Suhu kekal MALAR 80 °C kerana tenaga haba yang diserap oleh zarah-zarah digunakan untuk mengatasi daya tarikan antara zarah sehingga pepejal bertukar menjadi cecair.§§Temperature remains CONSTANT at 80 °C because heat energy absorbed by particles is used to overcome the forces of attraction between particles so solid changes to liquid." },
      { t: 180, temp: 80, state: "Pepejal + Cecair (Peleburan)§§Solid + Liquid (Melting)", note: "Suhu kekal MALAR 80 °C sehingga semua pepejal naftalena melebur.§§Temperature remains CONSTANT at 80 °C until all solid naphthalene melts." },
      { t: 240, temp: 88, state: "Cecair (Suhu meningkat)§§Liquid (Temperature rising)", note: "Semua pepejal telah melebur menjadi cecair tidak berwarna.§§All solid has melted into a colourless liquid." }
    ];
    const coolData = [
      { t: 0, temp: 90, state: "Cecair (Dalam kelalang kon)§§Liquid (In conical flask)", note: "Tabung didih dimasukkan ke kelalang kon (jaket udara) supaya penyejukan seragam.§§The boiling tube is placed in a conical flask (air jacket) for uniform cooling." },
      { t: 60, temp: 83, state: "Cecair (Menyejuk)§§Liquid (Cooling)", note: "Naftalena dikacau berterusan dengan termometer untuk memastikan haba dibebaskan secara seragam dan mengelakkan penyejukan lampau.§§Naphthalene is stirred continuously with a thermometer to ensure heat is released evenly and to prevent supercooling." },
      { t: 120, temp: 80, state: "Cecair + Pepejal (Pembekuan)§§Liquid + Solid (Freezing)", note: "Suhu kekal MALAR 80 °C kerana tenaga haba yang hilang ke persekitaran diimbangi oleh tenaga haba yang dibebaskan apabila zarah-zarah menarik antara satu sama lain untuk membentuk pepejal.§§Temperature remains CONSTANT at 80 °C because heat energy lost to the surroundings is balanced by heat energy released when particles attract one another to form a solid." },
      { t: 180, temp: 80, state: "Cecair + Pepejal (Pembekuan)§§Liquid + Solid (Freezing)", note: "Takat beku naftalena = 80.0 °C.§§Freezing point of naphthalene = 80.0 °C." },
      { t: 240, temp: 70, state: "Pepejal (Suhu menurun)§§Solid (Temperature falling)", note: "Semua cecair naftalena telah membeku menjadi pepejal putih.§§All liquid naphthalene has frozen into a white solid." }
    ];

    function render() {
      const arr = mode === "heat" ? heatData : coolData;
      const cur = arr[step];
      const isHeat = mode === "heat";
      const mercuryY = Math.max(18, Math.min(120, 122 - ((cur.temp - 55) / 40) * 90));
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-nm="heat" class="btn btn-sm ${isHeat ? "btn-lime" : "btn-dark"} naph-mode-btn" type="button">🔥 Bahagian A: Pemanasan (Kukus Air) <em class="bi-en-inline">Part A: Heating (Water Bath)</em></button>
            <button data-nm="cool" class="btn btn-sm ${!isHeat ? "btn-lime" : "btn-dark"} naph-mode-btn" type="button">❄️ Bahagian B: Penyejukan (Jaket Udara) <em class="bi-en-inline">Part B: Cooling (Air Jacket)</em></button>
          </div>
          <div class="sim-grid">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 240 215" style="width:220px;height:195px;">
                <rect x="24" y="192" width="190" height="7" fill="#64748b"/>
                <rect x="34" y="16" width="6" height="176" fill="#94a3b8"/>
                <rect x="34" y="55" width="74" height="5" fill="#94a3b8"/>
                ${
                  isHeat
                    ? `<line x1="78" y1="152" x2="70" y2="192" stroke="#cbd5e1" stroke-width="3"/>
                       <line x1="162" y1="152" x2="170" y2="192" stroke="#cbd5e1" stroke-width="3"/>
                       <rect x="74" y="149" width="92" height="4" fill="#94a3b8"/>
                       <rect x="114" y="168" width="12" height="24" fill="#475569"/>
                       <path d="M120 153 Q111 163 120 168 Q129 163 120 153 Z" fill="#38bdf8"/>
                       <path d="M82 86 L82 148 L158 148 L158 86" fill="rgba(56,189,248,0.25)" stroke="#e2e8f0" stroke-width="2"/>`
                    : `<path d="M104 82 L104 100 L72 192 L168 192 L136 100 L136 82" fill="rgba(148,163,184,0.12)" stroke="#e2e8f0" stroke-width="2"/>
                       <text x="120" y="185" text-anchor="middle" fill="#cbd5e1" font-size="7.2">Kelalang kon / Conical flask</text>`
                }
                <rect x="108" y="46" width="24" height="90" rx="10" fill="rgba(255,255,255,0.08)" stroke="#f8fafc" stroke-width="2"/>
                <rect x="110" y="102" width="20" height="32" rx="8" fill="${cur.temp >= 80 ? "rgba(56,189,248,0.58)" : "#f8fafc"}"/>
                <rect x="118" y="14" width="4" height="114" fill="#e2e8f0"/>
                <circle cx="120" cy="128" r="4.5" fill="#ef4444"/>
                <rect x="119" y="${mercuryY}" width="2" height="${128 - mercuryY}" fill="#ef4444"/>
                <text x="165" y="34" fill="#c8ff2e" font-size="11" font-weight="bold">${cur.temp.toFixed(1)} °C</text>
              </svg>
            </div>
            <div class="stack-sm">
              <div class="readout-row">
                <div class="readout-card"><span>MASA <em class="bi-en-inline">TIME</em></span><strong>${cur.t} s</strong></div>
                <div class="readout-card"><span>TERMOMETER <em class="bi-en-inline">THERMOMETER</em></span><strong>${cur.temp.toFixed(1)} °C</strong></div>
              </div>
              <div class="sim-subpanel">
                <strong style="color:#c8ff2e;display:block;margin-bottom:0.25rem;">${biInline(cur.state)}</strong>
                <p style="font-size:0.84rem;color:#cbd5e1;">${escapeHtml(cur.note)}</p>
              </div>
              <div class="btn-row">
                <button id="naphNextBtn" class="btn btn-lime btn-sm" type="button">Langkah Seterusnya (+60 s) <em class="bi-en-inline">Next Step</em> &rarr;</button>
                <button id="naphResetBtn" class="btn btn-dark btn-sm" type="button">🔄 Ulang <em class="bi-en-inline">Reset</em></button>
              </div>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".naph-mode-btn").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.nm; step = 0; render(); }));
      el.querySelector("#naphNextBtn").addEventListener("click", () => { step = (step + 1) % arr.length; render(); });
      el.querySelector("#naphResetBtn").addEventListener("click", () => { step = 0; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (C) T4 B2: PEMBINA ZARAH SUBATOM & JAR ISOTOP
     ------------------------------------------------------------------------ */
  function mountSubatomSim(el) {
    el.innerHTML = `
      <div class="stack-md">
        <div class="grid-3">
          <div class="info-tile">
            <strong class="label">Proton (Z): <span id="spVal">11</span></strong>
            <input id="spIn" type="range" min="1" max="20" value="11" style="width:100%;" />
          </div>
          <div class="info-tile">
            <strong class="label">Neutron (n): <span id="snVal">12</span></strong>
            <input id="snIn" type="range" min="0" max="22" value="12" style="width:100%;" />
          </div>
          <div class="info-tile">
            <strong class="label">Elektron <em class="bi-en-inline">Electron</em> (e⁻): <span id="seVal">10</span></strong>
            <input id="seIn" type="range" min="1" max="20" value="10" style="width:100%;" />
          </div>
        </div>
        <div id="subatomOut" class="sim-dark-stage grid-4"></div>
        <div class="info-tile stack-sm">
          <strong class="label">Kalkulator Jisim Atom Relatif (JAR) Isotop <em class="bi-en-inline">Relative Atomic Mass (RAM) of Isotopes Calculator</em></strong>
          <div class="grid-4">
            <div><small>% Isotop 1 <em class="bi-en-inline">Isotope 1</em></small><input id="isoP1" type="number" step="any" value="75" class="input-field" /></div>
            <div><small>Jisim Isotop 1 <em class="bi-en-inline">Mass 1</em></small><input id="isoM1" type="number" step="any" value="35" class="input-field" /></div>
            <div><small>% Isotop 2 <em class="bi-en-inline">Isotope 2</em></small><input id="isoP2" type="number" step="any" value="25" class="input-field" /></div>
            <div><small>Jisim Isotop 2 <em class="bi-en-inline">Mass 2</em></small><input id="isoM2" type="number" step="any" value="37" class="input-field" /></div>
          </div>
          <div id="isoOut" class="eq-box"></div>
        </div>
      </div>
    `;
    function upd() {
      const p = +el.querySelector("#spIn").value;
      const n = +el.querySelector("#snIn").value;
      const e = +el.querySelector("#seIn").value;
      el.querySelector("#spVal").textContent = p;
      el.querySelector("#snVal").textContent = n;
      el.querySelector("#seVal").textContent = e;
      const found = ELEMENTS_36.find((x) => x.z === p) || { sym: "X" };
      const a = p + n;
      const chg = p - e;
      const chgText = chg === 0
        ? `Atom Neutral <em class="bi-en-inline">Neutral Atom</em>`
        : chg > 0
          ? `Kation <em class="bi-en-inline">Cation</em> (+${chg})`
          : `Anion (${chg})`;
      let rem = e, sh = [];
      [2, 8, 8, 2].forEach((c) => { if (rem > 0) { const t = Math.min(rem, c); sh.push(t); rem -= t; } });
      el.querySelector("#subatomOut").innerHTML = `
        <div class="readout-card"><span>SIMBOL <em class="bi-en-inline">SYMBOL</em></span><strong><sup>${a}</sup><sub>${p}</sub>${found.sym}</strong></div>
        <div class="readout-card"><span>NOMBOR NUKLEON <em class="bi-en-inline">NUCLEON NO.</em></span><strong>${a}</strong></div>
        <div class="readout-card"><span>CAS ZARAH <em class="bi-en-inline">CHARGE</em></span><strong>${chgText}</strong></div>
        <div class="readout-card"><span>SUSUNAN e⁻ <em class="bi-en-inline">e⁻ CONFIG</em></span><strong>${sh.join(".")}</strong></div>
      `;
    }
    function updIso() {
      const p1 = +el.querySelector("#isoP1").value || 0, m1 = +el.querySelector("#isoM1").value || 0;
      const p2 = +el.querySelector("#isoP2").value || 0, m2 = +el.querySelector("#isoM2").value || 0;
      const jar = (p1 * m1 + p2 * m2) / 100;
      el.querySelector("#isoOut").textContent = `JAR / RAM = [(${p1} × ${m1}) + (${p2} × ${m2})] ÷ 100 = ${jar.toFixed(2)}`;
    }
    ["#spIn", "#snIn", "#seIn"].forEach((s) => el.querySelector(s).addEventListener("input", upd));
    ["#isoP1", "#isoM1", "#isoP2", "#isoM2"].forEach((s) => el.querySelector(s).addEventListener("input", updIso));
    upd();
    updIso();
  }

  /* ------------------------------------------------------------------------
     (D) T4 B3: EKSPERIMEN FORMULA EMPIRIK MgO & CuO
     ------------------------------------------------------------------------ */
  function mountEmpFormulaLabSim(el) {
    let mode = "mgo", step = 0;
    const mgoSteps = [
      { title: "1. Timbang mangkuk pijar + penutup kosong§§1. Weigh empty crucible + lid", mass: "24.50 g", note: "Mangkuk pijar dan penutup bersih ditimbang menggunakan penimbang elektronik.§§The clean crucible and lid are weighed using an electronic balance." },
      { title: "2. Timbang mangkuk pijar + penutup + pita Mg§§2. Weigh crucible + lid + Mg ribbon", mass: "26.90 g", note: "Pita magnesium (2.40 g = 0.10 mol) digosok kertas pasir untuk menyingkirkan lapisan oksida.§§Magnesium ribbon (2.40 g = 0.10 mol) is cleaned with sandpaper to remove the oxide layer." },
      { title: "3. Panaskan kuat & buka-tutup penutup sekali-sekala§§3. Heat strongly & lift-close lid occasionally", mass: "28.10 g", note: "Penutup dibuka sekali-sekala supaya O₂ masuk dan ditutup segera mengelak wasap putih MgO terlepas.§§The lid is lifted occasionally to let O₂ enter and closed quickly to prevent white MgO fumes from escaping." },
      { title: "4. Ulang pemanasan, penyejukan & timbang hingga jisim malar§§4. Repeat heating, cooling & weighing to constant mass", mass: "28.50 g", note: "Jisim O = 28.50 − 26.90 = 1.60 g (0.10 mol). Nisbah mol Mg : O = 1 : 1 → Formula empirik: MgO.§§Mass of O = 28.50 − 26.90 = 1.60 g (0.10 mol). Mole ratio Mg : O = 1 : 1 → Empirical formula: MgO." }
    ];
    const cuoSteps = [
      { title: "1. Timbang tiub pembakaran + serbuk hitam CuO§§1. Weigh combustion tube + black CuO powder", mass: "32.00 g (CuO = 8.00 g)", note: "Serbuk hitam kuprum(II) oksida diletakkan di tengah tiub pembakaran.§§Black copper(II) oxide powder is placed in the centre of the combustion tube." },
      { title: "2. Alirkan gas hidrogen (H₂) kering selama 10 saat§§2. Flow dry hydrogen (H₂) gas for 10 seconds", mass: "Singkir udara / Flush air", note: "Udara disingkirkan sepenuhnya sebelum pemanasan bagi mengelakkan letupan campuran H₂ dan O₂.§§Air is completely flushed out before heating to prevent an explosion of the H₂ and O₂ mixture." },
      { title: "3. Panaskan CuO dalam aliran gas H₂ kering§§3. Heat CuO in a flow of dry H₂ gas", mass: "Tukar perang / Turns brown", note: "Serbuk hitam CuO diturunkan kepada logam kuprum perang berkilau dan wap air terkondensasi.§§Black CuO powder is reduced to shiny brown copper metal and water vapour condenses." },
      { title: "4. Sejukkan DALAM aliran H₂ & timbang hingga jisim malar§§4. Cool IN H₂ flow & weigh to constant mass", mass: "30.40 g (Cu = 6.40 g)", note: "Aliran H₂ diteruskan semasa penyejukan supaya Cu panas tidak teroksida semula. Nisbah Cu : O = 1 : 1 → CuO.§§H₂ flow continues during cooling so hot Cu is not re-oxidised. Ratio Cu : O = 1 : 1 → CuO." }
    ];

    function render() {
      const isMg = mode === "mgo";
      const list = isMg ? mgoSteps : cuoSteps;
      const cur = list[step];
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-em="mgo" class="btn btn-sm ${isMg ? "btn-lime" : "btn-dark"} emp-mode-btn" type="button">🔥 SP 3.3.2: MgO</button>
            <button data-em="cuo" class="btn btn-sm ${!isMg ? "btn-lime" : "btn-dark"} emp-mode-btn" type="button">💨 SP 3.3.3: CuO</button>
          </div>
          <div class="sim-grid">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 220 155" style="width:210px;height:150px;">
                ${
                  isMg
                    ? `<path d="M84 48 L92 92 L128 92 L136 48 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
                       <rect x="80" y="${step === 2 ? "36" : "43"}" width="60" height="5" rx="2" fill="#cbd5e1"/>
                       <line x1="78" y1="94" x2="142" y2="94" stroke="#d97706" stroke-width="3.5"/>
                       <line x1="82" y1="94" x2="74" y2="132" stroke="#94a3b8" stroke-width="3"/>
                       <line x1="138" y1="94" x2="146" y2="132" stroke="#94a3b8" stroke-width="3"/>
                       <rect x="104" y="108" width="12" height="24" fill="#475569"/>
                       ${step >= 2 ? '<path d="M110 95 Q102 103 110 108 Q118 103 110 95 Z" fill="#38bdf8"/>' : ""}`
                    : `<rect x="44" y="54" width="144" height="18" rx="4" fill="rgba(56,189,248,0.16)" stroke="#cbd5e1" stroke-width="2"/>
                       <ellipse cx="116" cy="66" rx="18" ry="4" fill="${step >= 2 ? "#d97706" : "#1e293b"}"/>
                       <rect x="110" y="88" width="12" height="32" fill="#475569"/>
                       ${step === 2 ? '<path d="M116 73 Q109 82 116 88 Q123 82 116 73 Z" fill="#fbbf24"/>' : ""}
                       <text x="10" y="67" fill="#c8ff2e" font-size="9" font-weight="bold">H₂ &rarr;</text>`
                }
                <rect x="34" y="135" width="152" height="16" rx="4" fill="#0f172a" stroke="#c8ff2e" stroke-width="1.5"/>
                <text x="110" y="146" text-anchor="middle" fill="#c8ff2e" font-size="8.6" font-weight="bold">${escapeRaw(cur.mass)}</text>
              </svg>
            </div>
            <div class="stack-sm">
              <div class="sim-subpanel">
                <strong style="color:#c8ff2e;display:block;margin-bottom:0.25rem;">${biInline(cur.title)}</strong>
                <p style="font-size:0.84rem;color:#cbd5e1;">${escapeHtml(cur.note)}</p>
              </div>
              <div class="btn-row">
                <button id="empNextBtn" class="btn btn-lime btn-sm" type="button">Langkah Seterusnya <em class="bi-en-inline">Next Step</em> &rarr;</button>
                <button id="empResetBtn" class="btn btn-dark btn-sm" type="button">🔄 Ulang <em class="bi-en-inline">Reset</em></button>
              </div>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".emp-mode-btn").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.em; step = 0; render(); }));
      el.querySelector("#empNextBtn").addEventListener("click", () => { step = (step + 1) % list.length; render(); });
      el.querySelector("#empResetBtn").addEventListener("click", () => { step = 0; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (E) T4 B3: KALKULATOR MOL & KAEDAH SILANG
     ------------------------------------------------------------------------ */
  function mountMolSuiteSim(el) {
    el.innerHTML = `
      <div class="stack-md">
        <div class="grid-3">
          <div>
            <small><strong>Bahan Kimia (Jisim Molar) <em class="bi-en-inline">Chemical (Molar Mass)</em></strong></small>
            <select id="molSub" class="select-field">
              <option value="44">Karbon dioksida / Carbon dioxide, CO₂ (44)</option>
              <option value="18">Air / Water, H₂O (18)</option>
              <option value="58.5">Natrium klorida / Sodium chloride, NaCl (58.5)</option>
              <option value="32">Gas oksigen / Oxygen gas, O₂ (32)</option>
              <option value="2">Gas hidrogen / Hydrogen gas, H₂ (2)</option>
              <option value="24">Magnesium, Mg (24)</option>
            </select>
          </div>
          <div>
            <small><strong>Kuantiti Diketahui <em class="bi-en-inline">Known Quantity</em></strong></small>
            <select id="molType" class="select-field">
              <option value="mass">Jisim / Mass (g)</option>
              <option value="room">Isi Padu Bilik / Room Volume (dm³)</option>
              <option value="stp">Isi Padu STP / STP Volume (dm³)</option>
              <option value="mol">Bilangan Mol / Number of Moles (mol)</option>
            </select>
          </div>
          <div>
            <small><strong>Nilai <em class="bi-en-inline">Value</em></strong></small>
            <input id="molVal" type="number" step="any" value="8.8" class="input-field" />
          </div>
        </div>
        <div id="molOut" class="sim-dark-stage grid-4"></div>
        <div class="info-tile stack-sm">
          <strong class="label">Penjana Formula Sebatian Ion (Kaedah Silang) <em class="bi-en-inline">Ionic Formula Generator (Cross-Over Method)</em></strong>
          <div class="grid-2">
            <select id="catSel" class="select-field">
              <option value="Na|1">Natrium / Sodium, Na⁺ (+1)</option>
              <option value="Mg|2">Magnesium, Mg²⁺ (+2)</option>
              <option value="Al|3">Aluminium, Al³⁺ (+3)</option>
              <option value="Fe|3">Ferum(III) / Iron(III), Fe³⁺ (+3)</option>
              <option value="Cu|2">Kuprum(II) / Copper(II), Cu²⁺ (+2)</option>
              <option value="NH4|1">Ammonium, NH₄⁺ (+1)</option>
            </select>
            <select id="aniSel" class="select-field">
              <option value="Cl|1">Klorida / Chloride, Cl⁻ (−1)</option>
              <option value="O|2">Oksida / Oxide, O²⁻ (−2)</option>
              <option value="OH|1">Hidroksida / Hydroxide, OH⁻ (−1)</option>
              <option value="NO3|1">Nitrat / Nitrate, NO₃⁻ (−1)</option>
              <option value="SO4|2">Sulfat / Sulphate, SO₄²⁻ (−2)</option>
              <option value="CO3|2">Karbonat / Carbonate, CO₃²⁻ (−2)</option>
            </select>
          </div>
          <div id="crossOut" class="eq-box" style="text-align:center;"></div>
        </div>
      </div>
    `;
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    function calcMol() {
      const mm = parseFloat(el.querySelector("#molSub").value) || 1;
      const type = el.querySelector("#molType").value;
      const val = parseFloat(el.querySelector("#molVal").value) || 0;
      const n = type === "mass" ? val / mm : type === "room" ? val / 24 : type === "stp" ? val / 22.4 : val;
      el.querySelector("#molOut").innerHTML = `
        <div class="readout-card"><span>BIL. MOL <em class="bi-en-inline">MOLES</em> (n)</span><strong>${n.toFixed(4)} mol</strong></div>
        <div class="readout-card"><span>JISIM <em class="bi-en-inline">MASS</em></span><strong>${(n * mm).toFixed(2)} g</strong></div>
        <div class="readout-card"><span>GAS (BILIK / STP) <em class="bi-en-inline">ROOM / STP</em></span><strong>${(n * 24).toFixed(2)} / ${(n * 22.4).toFixed(2)} dm³</strong></div>
        <div class="readout-card"><span>BIL. ZARAH <em class="bi-en-inline">PARTICLES</em></span><strong>${(n * 6.02).toFixed(2)} × 10²³</strong></div>
      `;
    }
    function calcCross() {
      const [cSym, cChg] = el.querySelector("#catSel").value.split("|");
      const [aSym, aChg] = el.querySelector("#aniSel").value.split("|");
      const c = +cChg, a = +aChg, d = gcd(c, a);
      const subC = a / d, subA = c / d;
      const polyC = cSym.length > 2 && subC > 1 ? `(${cSym})${subC}` : `${cSym}${subC > 1 ? subC : ""}`;
      const polyA = aSym.length > 1 && /[0-9H]/.test(aSym) && subA > 1 ? `(${aSym})${subA}` : `${aSym}${subA > 1 ? subA : ""}`;
      const formulaUnicode = (polyC + polyA).replace(/[0-9]/g, (ch) => "₀₁₂₃₄₅₆₇₈₉"[+ch]);
      el.querySelector("#crossOut").innerHTML = `Formula Sebatian Ion <em class="bi-en-inline">Ionic Compound Formula</em>: <strong>${escapeRaw(formulaUnicode)}</strong>`;
    }
    ["#molSub", "#molType", "#molVal"].forEach((s) => el.querySelector(s).addEventListener("input", calcMol));
    ["#catSel", "#aniSel"].forEach((s) => el.querySelector(s).addEventListener("change", calcCross));
    calcMol();
    calcCross();
  }

  /* ------------------------------------------------------------------------
     (F) T4 B4 (SP 4.4.2): EKSPERIMEN 4.1 — UNSUR KUMPULAN 1 (AIR, O₂ & Cl₂)
     ------------------------------------------------------------------------ */
  function mountGroup1LabSim(el) {
    const metals = {
      Li: {
        name: "Litium, Li (2.1)§§Lithium, Li (2.1)",
        flameCol: "#ef4444",
        air: {
          obs: "Melebur dan bergerak perlahan di permukaan air dengan bunyi desiran perlahan. Larutan tidak berwarna menukarkan kertas litmus merah → BIRU.§§Melts and moves slowly on the water surface with a gentle hissing sound. Colourless solution turns red litmus paper → BLUE.",
          eq: "2Li(p) + 2H₂O(ce) → 2LiOH(ak) + H₂(g)"
        },
        o2: {
          obs: "Terbakar perlahan-lahan dengan nyalaan MERAH menghasilkan pepejal putih (Li₂O). Pepejal larut dalam air membentuk larutan beralkali (litmus merah → biru).§§Burns slowly with a RED flame producing a white solid (Li₂O). The solid dissolves in water to form an alkaline solution (red litmus → blue).",
          eq: "4Li(p) + O₂(g) → 2Li₂O(p)"
        },
        cl2: {
          obs: "Terbakar perlahan-lahan dengan nyalaan MERAH dalam gas klorin menghasilkan pepejal putih litium klorida.§§Burns slowly with a RED flame in chlorine gas producing white solid lithium chloride.",
          eq: "2Li(p) + Cl₂(g) → 2LiCl(p)"
        },
        why: "Jejari atom paling kecil dalam Kumpulan 1; daya tarikan nukleus terhadap 1 elektron valens paling kuat → paling kurang reaktif antara Li, Na, K.§§Smallest atomic radius in Group 1; strongest nuclear attraction towards 1 valence electron → least reactive among Li, Na, K."
      },
      Na: {
        name: "Natrium, Na (2.8.1)§§Sodium, Na (2.8.1)",
        flameCol: "#facc15",
        air: {
          obs: "Melebur dan bergerak pantas di permukaan air dengan nyalaan kuning. Larutan tidak berwarna menukarkan kertas litmus merah → BIRU.§§Melts and moves rapidly on the water surface with a yellow flame. Colourless solution turns red litmus paper → BLUE.",
          eq: "2Na(p) + 2H₂O(ce) → 2NaOH(ak) + H₂(g)"
        },
        o2: {
          obs: "Terbakar cepat dan terang dengan nyalaan KUNING menghasilkan pepejal putih (Na₂O). Pepejal larut dalam air menukarkan kertas litmus merah → biru.§§Burns quickly and brightly with a YELLOW flame producing a white solid (Na₂O). The solid dissolves in water turning red litmus paper → blue.",
          eq: "4Na(p) + O₂(g) → 2Na₂O(p)"
        },
        cl2: {
          obs: "Terbakar cepat dan terang dengan nyalaan KUNING dalam gas klorin menghasilkan pepejal putih natrium klorida.§§Burns quickly and brightly with a YELLOW flame in chlorine gas producing white solid sodium chloride.",
          eq: "2Na(p) + Cl₂(g) → 2NaCl(p)"
        },
        why: "Saiz atom lebih besar daripada Li; jarak nukleus ke elektron valens lebih jauh → lebih mudah menderma 1 elektron valens.§§Larger atomic size than Li; further distance from nucleus to valence electron → easier to donate 1 valence electron."
      },
      K: {
        name: "Kalium, K (2.8.8.1)§§Potassium, K (2.8.8.1)",
        flameCol: "#c084fc",
        air: {
          obs: "Melebur, bergerak sangat pantas di permukaan air dan menyala dengan nyalaan UNGU serta letupan kecil. Larutan menukarkan kertas litmus merah → BIRU.§§Melts, moves very rapidly on the water surface and burns with a LILAC flame and a small explosion. Solution turns red litmus paper → BLUE.",
          eq: "2K(p) + 2H₂O(ce) → 2KOH(ak) + H₂(g)"
        },
        o2: {
          obs: "Terbakar sangat cepat dan terang dengan nyalaan UNGU menghasilkan pepejal putih (K₂O). Pepejal larut dalam air menukarkan litmus merah → biru.§§Burns very quickly and brightly with a LILAC flame producing a white solid (K₂O). The solid dissolves in water turning red litmus → blue.",
          eq: "4K(p) + O₂(g) → 2K₂O(p)"
        },
        cl2: {
          obs: "Terbakar sangat cepat dan terang dengan nyalaan UNGU dalam gas klorin menghasilkan pepejal putih kalium klorida.§§Burns very quickly and brightly with a LILAC flame in chlorine gas producing white solid potassium chloride.",
          eq: "2K(p) + Cl₂(g) → 2KCl(p)"
        },
        why: "Saiz atom paling besar antara Li, Na, K; tarikan nukleus paling lemah → paling mudah menderma 1 elektron valens (paling reaktif).§§Largest atomic size among Li, Na, K; weakest nuclear attraction → easiest to donate 1 valence electron (most reactive)."
      }
    };
    let sel = "Li";
    let medium = "air";
    function render() {
      const m = metals[sel];
      const cur = m[medium];
      const svgMed = medium === "air" ? "Air / Water" : medium === "o2" ? "Gas O₂ / O₂ Gas" : "Gas Cl₂ / Cl₂ Gas";
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-g1m="air" class="btn btn-sm ${medium === "air" ? "btn-pink" : "btn-dark"} g1-m" type="button">💧 A: Dengan Air <em class="bi-en-inline">With Water</em></button>
            <button data-g1m="o2" class="btn btn-sm ${medium === "o2" ? "btn-pink" : "btn-dark"} g1-m" type="button">🔥 B: Dengan Gas O₂ <em class="bi-en-inline">With O₂ Gas</em></button>
            <button data-g1m="cl2" class="btn btn-sm ${medium === "cl2" ? "btn-pink" : "btn-dark"} g1-m" type="button">☁️ C: Dengan Gas Cl₂ <em class="bi-en-inline">With Cl₂ Gas</em></button>
          </div>
          <div class="grid-3">
            ${Object.keys(metals).map((k) => `<button data-g1="${k}" class="btn btn-sm ${k === sel ? "btn-lime" : "btn-dark"} g1-btn" type="button">${biInline(metals[k].name)}</button>`).join("")}
          </div>
          <div class="sim-grid" style="grid-template-columns:0.42fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 170 140" style="width:155px;height:130px;">
                ${
                  medium === "air"
                    ? `<path d="M22 60 L22 118 L148 118 L148 60" fill="rgba(56,189,248,0.28)" stroke="#e2e8f0" stroke-width="2"/>
                       <ellipse cx="85" cy="70" rx="10" ry="6" fill="#cbd5e1"/>
                       ${sel !== "Li" ? `<path d="M85 44 Q75 58 85 66 Q95 58 85 44 Z" fill="${m.flameCol}"/>` : ""}`
                    : `<rect x="46" y="24" width="78" height="96" rx="4" fill="${medium === "cl2" ? "rgba(250,204,21,0.18)" : "rgba(56,189,248,0.12)"}" stroke="#e2e8f0" stroke-width="2"/>
                       <line x1="85" y1="12" x2="85" y2="82" stroke="#94a3b8" stroke-width="2.5"/>
                       <circle cx="85" cy="84" r="7" fill="#e2e8f0"/>
                       <path d="M85 52 Q72 70 85 82 Q98 70 85 52 Z" fill="${m.flameCol}"/>`
                }
                <text x="85" y="134" text-anchor="middle" fill="#c8ff2e" font-size="8.2" font-weight="bold">${sel} + ${svgMed}</text>
              </svg>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.86rem;">
              <p><strong style="color:#fbbf24;">Pemerhatian <em class="bi-en-inline">Observation</em>:</strong> ${escapeHtml(cur.obs)}</p>
              <div class="eq-box">${escapeRaw(cur.eq)}</div>
              <p style="color:#cbd5e1;font-size:0.81rem;"><strong>Penjelasan Kereaktifan (Li &lt; Na &lt; K) <em class="bi-en-inline">Reactivity Explanation</em>:</strong> ${escapeHtml(m.why)}</p>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".g1-m").forEach((b) => b.addEventListener("click", () => { medium = b.dataset.g1m; render(); }));
      el.querySelectorAll(".g1-btn").forEach((b) => b.addEventListener("click", () => { sel = b.dataset.g1; render(); }));
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (G) T4 B4: JADUAL BERKALA 1-36 + 3 RAJAH PIAWAI KSSM
     ------------------------------------------------------------------------ */
  function mountPeriodicSim(el) {
    let selectedZ = 11;

    function buildShellDiagramSVG({ centerLines, shells, bracketCharge, accentColor }) {
      const cx = 116, cy = 116;
      const radii = [34, 52, 70, 88];
      let shellsSvg = "";
      shells.forEach((count, idx) => {
        const r = radii[idx] || 34 + idx * 18;
        shellsSvg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#64748b" stroke-width="1.4" />`;
        if (count <= 8) {
          const baseAngles = [-Math.PI / 2, Math.PI / 2, 0, Math.PI];
          for (let i = 0; i < count; i++) {
            const pairIndex = Math.floor(i / 2);
            const isSecond = i % 2 === 1;
            const hasPair = isSecond || i + 1 < count;
            const angle = baseAngles[pairIndex % 4] + (hasPair ? (isSecond ? 0.14 : -0.14) : 0);
            const ex = cx + r * Math.cos(angle);
            const ey = cy + r * Math.sin(angle);
            shellsSvg += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="3.6" fill="${accentColor}" stroke="#0f172a" stroke-width="0.9" />`;
          }
        } else {
          // Untuk petala > 8 elektron (cth 9..18 e⁻ bagi Z=21–36), agihkan sekata agar tiada elektron bertindih!
          for (let i = 0; i < count; i++) {
            const angle = -Math.PI / 2 + (2 * Math.PI * i) / count;
            const ex = cx + r * Math.cos(angle);
            const ey = cy + r * Math.sin(angle);
            shellsSvg += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="3.4" fill="${accentColor}" stroke="#0f172a" stroke-width="0.9" />`;
          }
        }
      });
      const centerSvg =
        centerLines.length === 1
          ? `<circle cx="${cx}" cy="${cy}" r="18" fill="#1e293b" stroke="${accentColor}" stroke-width="1.6" />
             <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800">${escapeHtml(centerLines[0])}</text>`
          : `<circle cx="${cx}" cy="${cy}" r="22" fill="#1e293b" stroke="${accentColor}" stroke-width="1.6" />
             <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="800">${escapeHtml(centerLines[0])}</text>
             <text x="${cx}" y="${cy + 9}" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="800">${escapeHtml(centerLines[1])}</text>`;
      let bracketSvg = "";
      if (bracketCharge) {
        const maxR = radii[Math.max(0, shells.length - 1)] || 52;
        const lX = Math.max(10, cx - maxR - 12), rX = cx + maxR + 12;
        const tY = Math.max(12, cy - maxR - 10), bY = Math.min(220, cy + maxR + 10);
        bracketSvg = `
          <path d="M ${lX + 10} ${tY} L ${lX} ${tY} L ${lX} ${bY} L ${lX + 10} ${bY}" fill="none" stroke="#e2e8f0" stroke-width="2" />
          <path d="M ${rX - 10} ${tY} L ${rX} ${tY} L ${rX} ${bY} L ${rX - 10} ${bY}" fill="none" stroke="#e2e8f0" stroke-width="2" />
          <text x="${rX + 4}" y="${tY + 10}" fill="#c8ff2e" font-size="12" font-weight="800">${escapeHtml(bracketCharge)}</text>
        `;
      }
      return `<svg viewBox="0 0 248 232" style="width:100%;max-width:220px;height:192px;display:block;margin:0 auto;">${shellsSvg}${centerSvg}${bracketSvg}</svg>`;
    }

    function getIonData(item) {
      const val = item.cfg[item.cfg.length - 1];
      if (item.grp === 18) {
        const isDuplet = item.cfg.length === 1;
        return {
          hasIon: false,
          formula: "Tiada Ion§§No Ion",
          cfgText: item.cfg.join("."),
          shells: item.cfg,
          charge: "",
          note: `Susunan ${isDuplet ? "duplet" : "oktet"} (${item.cfg.join(".")}) sudah stabil.§§${isDuplet ? "Duplet" : "Octet"} arrangement (${item.cfg.join(".")}) is already stable.`
        };
      }
      if (item.z === 1) return { hasIon: true, formula: "H⁺", cfgText: "0", shells: [], charge: "+", note: "Atom H menderma 1 e⁻ membentuk ion H⁺.§§H atom donates 1 e⁻ to form H⁺ ion." };
      if (item.z === 5) return { hasIon: false, formula: "Ikatan Kovalen§§Covalent Bond", cfgText: item.cfg.join("."), shells: item.cfg, charge: "", note: "Boron ialah metaloid (3 e⁻ valens) yang lazim berkongsi elektron membentuk ikatan kovalen, bukan ion B³⁺.§§Boron is a metalloid (3 valence e⁻) that typically shares electrons to form covalent bonds rather than B³⁺ ions." };
      if (item.grp === 1 || item.grp === 2 || item.grp === 13) {
        const ionShells = item.cfg.slice(0, -1);
        const chg = val === 1 ? "+" : `${val}+`;
        return { hasIon: true, formula: `${item.sym}${chg}`, cfgText: ionShells.join("."), shells: ionShells, charge: chg, note: `Atom ${item.sym} menderma ${val} e⁻ mencapai susunan stabil (${ionShells.join(".")}).§§${item.sym} atom donates ${val} e⁻ to achieve stable arrangement (${ionShells.join(".")}).` };
      }
      if (item.grp === 15 || item.grp === 16 || item.grp === 17) {
        const gain = 8 - val;
        const ionShells = [...item.cfg.slice(0, -1), val + gain];
        const chg = gain === 1 ? "−" : `${gain}−`;
        return { hasIon: true, formula: `${item.sym}${chg}`, cfgText: ionShells.join("."), shells: ionShells, charge: chg, note: `Atom ${item.sym} menerima ${gain} e⁻ mencapai oktet (${ionShells.join(".")}).§§${item.sym} atom accepts ${gain} e⁻ to achieve octet (${ionShells.join(".")}).` };
      }
      if (item.grp === 14) return { hasIon: false, formula: "Ikatan Kovalen§§Covalent Bond", cfgText: item.cfg.join("."), shells: item.cfg, charge: "", note: "4 e⁻ valens — berkongsi elektron membentuk ikatan kovalen.§§4 valence e⁻ — shares electrons to form covalent bonds." };
      if (item.z === 21) {
        return { hasIon: true, formula: "Sc³⁺", cfgText: "2.8.8", shells: [2, 8, 8], charge: "3+", note: `Skandium menderma 3 e⁻ membentuk ion tidak berwarna Sc³⁺ (lazim: ${biPlain(item.ion)}).§§Scandium donates 3 e⁻ to form colourless Sc³⁺ ion (common: ${biPlain(item.ion)}).` };
      }
      const transShells = [...item.cfg.slice(0, -1)];
      const outerVal = item.cfg[item.cfg.length - 1] || 2;
      if (outerVal === 1 && transShells.length > 0) {
        transShells[transShells.length - 1] = Math.max(0, transShells[transShells.length - 1] - 1);
      }
      const isColourlessTrans = item.z === 30;
      return {
        hasIon: true,
        formula: `${item.sym}²⁺`,
        cfgText: transShells.join("."),
        shells: transShells,
        charge: "2+",
        note: isColourlessTrans
          ? `Zink menderma 2 e⁻ membentuk ion tidak berwarna Zn²⁺ (${transShells.join(".")}).§§Zinc donates 2 e⁻ to form colourless Zn²⁺ ion (${transShells.join(".")}).`
          : `Unsur peralihan membentuk ion berwarna (lazim: ${biPlain(item.ion)}; susunan ${item.sym}²⁺: ${transShells.join(".")}).§§Transition element forms coloured ions (common: ${biPlain(item.ion)}; ${item.sym}²⁺ arrangement: ${transShells.join(".")}).`
      };
    }

    function render() {
      const item = ELEMENTS_36.find((x) => x.z === selectedZ) || ELEMENTS_36[0];
      const n = item.a - item.z;
      const ionData = getIonData(item);
      const s1 = buildShellDiagramSVG({ centerLines: [`${item.z}p`, `${n}n`], shells: item.cfg, bracketCharge: "", accentColor: "#38bdf8" });
      const s2 = buildShellDiagramSVG({ centerLines: [item.sym], shells: item.cfg, bracketCharge: "", accentColor: "#c8ff2e" });
      const s3 = ionData.hasIon
        ? buildShellDiagramSVG({ centerLines: [item.sym], shells: ionData.shells, bracketCharge: ionData.charge, accentColor: "#ff2e88" })
        : `<div style="height:185px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0.5rem;"><span class="hero-pill pill-amber">${biInline(ionData.formula)}</span><p style="font-size:0.78rem;color:#cbd5e1;margin-top:0.5rem;">${escapeHtml(ionData.note)}</p></div>`;

      el.innerHTML = `
        <div class="stack-md">
          <div class="pt-grid">
            ${ELEMENTS_36.map((e) => `<button data-z="${e.z}" class="pt-cell ${e.z === selectedZ ? "active" : ""}" type="button"><small>${e.z}</small><strong>${e.sym}</strong></button>`).join("")}
          </div>
          <div class="sim-dark-stage stack-md">
            <div class="sim-grid" style="grid-template-columns:0.42fr 1fr;align-items:center;">
              <div class="sim-subpanel" style="text-align:center;">
                <small style="color:#94a3b8;font-family:var(--font-mono);">A=${item.a} | Z=${item.z}</small>
                <div style="font-family:var(--font-display);font-size:2.4rem;font-weight:800;color:#c8ff2e;line-height:1.1;">${item.sym}</div>
                <strong>${biInline(item.name)}</strong>
              </div>
              <div class="stack-sm" style="font-size:0.86rem;">
                <p><strong style="color:#c8ff2e;">Kumpulan / Kala <em class="bi-en-inline">Group / Period</em>:</strong> Kumpulan ${item.grp}, Kala ${item.per} <em class="bi-en-inline">Group ${item.grp}, Period ${item.per}</em></p>
                <p><strong style="color:#38bdf8;">Zarah Subatom <em class="bi-en-inline">Subatomic Particles</em>:</strong> ${item.z} proton, ${n} neutron, ${item.z} elektron <em class="bi-en-inline">electrons</em></p>
                <p><strong style="color:#fbbf24;">Susunan Elektron <em class="bi-en-inline">Electron Arrangement</em>:</strong> ${item.cfg.join(".")} &nbsp;|&nbsp; <strong style="color:#f472b6;">Ion Lazim <em class="bi-en-inline">Common Ion</em>:</strong> ${biInline(item.ion)}</p>
                <p style="color:#cbd5e1;">${escapeHtml(item.desc)}</p>
              </div>
            </div>
            <div class="grid-3">
              <div class="sim-subpanel" style="text-align:center;">
                <span class="hero-pill pill-white">1. Rajah Struktur Atom <em class="bi-en-inline">Atomic Structure Diagram</em></span>
                ${s1}
                <small style="color:#cbd5e1;">Perwakilan <em class="bi-en-inline">Representation</em>: <strong><sup>${item.a}</sup><sub>${item.z}</sub>${item.sym}</strong></small>
              </div>
              <div class="sim-subpanel" style="text-align:center;">
                <span class="hero-pill pill-lime">2. Rajah Susunan Elektron <em class="bi-en-inline">Electron Arrangement Diagram</em></span>
                ${s2}
                <small style="color:#c8ff2e;">Susunan <em class="bi-en-inline">Arrangement</em>: <strong>${item.cfg.join(".")}</strong></small>
              </div>
              <div class="sim-subpanel" style="text-align:center;">
                <span class="hero-pill pill-pink">3. Rajah Susunan Elektron Ion <em class="bi-en-inline">Ion Electron Arrangement</em></span>
                ${s3}
                <small style="color:#cbd5e1;">${escapeHtml(ionData.note)}</small>
              </div>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".pt-cell").forEach((b) => b.addEventListener("click", () => { selectedZ = +b.dataset.z; render(); }));
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (H) T4 B5: SIMULATOR INTERAKTIF PEMBENTUKAN IKATAN KIMIA (AUTONOMI MURID)
     ------------------------------------------------------------------------ */
  function mountBondSim(el) {
    const SUBS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
    const toSub = (n) => (n <= 1 ? "" : String(n).split("").map((d) => SUBS[+d] || d).join(""));
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

    const SPECIES = [
      // Logam
      { id: "Li", sym: "Li", name: "Litium", nameEn: "Lithium", z: 3, kind: "metal", grp: 1, cfg: [2, 1], val: 1, ionCfg: [2], ionChg: "+", ionSym: "Li⁺", stab: "duplet", stabEn: "duplet" },
      { id: "Na", sym: "Na", name: "Natrium", nameEn: "Sodium", z: 11, kind: "metal", grp: 1, cfg: [2, 8, 1], val: 1, ionCfg: [2, 8], ionChg: "+", ionSym: "Na⁺", stab: "oktet", stabEn: "octet" },
      { id: "K", sym: "K", name: "Kalium", nameEn: "Potassium", z: 19, kind: "metal", grp: 1, cfg: [2, 8, 8, 1], val: 1, ionCfg: [2, 8, 8], ionChg: "+", ionSym: "K⁺", stab: "oktet", stabEn: "octet" },
      { id: "Mg", sym: "Mg", name: "Magnesium", nameEn: "Magnesium", z: 12, kind: "metal", grp: 2, cfg: [2, 8, 2], val: 2, ionCfg: [2, 8], ionChg: "2+", ionSym: "Mg²⁺", stab: "oktet", stabEn: "octet" },
      { id: "Ca", sym: "Ca", name: "Kalsium", nameEn: "Calcium", z: 20, kind: "metal", grp: 2, cfg: [2, 8, 8, 2], val: 2, ionCfg: [2, 8, 8], ionChg: "2+", ionSym: "Ca²⁺", stab: "oktet", stabEn: "octet" },
      { id: "Al", sym: "Al", name: "Aluminium", nameEn: "Aluminium", z: 13, kind: "metal", grp: 13, cfg: [2, 8, 3], val: 3, ionCfg: [2, 8], ionChg: "3+", ionSym: "Al³⁺", stab: "oktet", stabEn: "octet" },
      // Bukan logam
      { id: "H", sym: "H", name: "Hidrogen", nameEn: "Hydrogen", z: 1, kind: "nonmetal", grp: 1, cfg: [1], need: 1, ionCfg: [2], ionChg: "−", ionSym: "H⁻", anionName: "hidrida", anionNameEn: "hydride", stab: "duplet", stabEn: "duplet" },
      { id: "C", sym: "C", name: "Karbon", nameEn: "Carbon", z: 6, kind: "nonmetal", grp: 14, cfg: [2, 4], need: 4, stab: "oktet", stabEn: "octet" },
      { id: "N", sym: "N", name: "Nitrogen", nameEn: "Nitrogen", z: 7, kind: "nonmetal", grp: 15, cfg: [2, 5], need: 3, ionCfg: [2, 8], ionChg: "3−", ionSym: "N³⁻", anionName: "nitrida", anionNameEn: "nitride", stab: "oktet", stabEn: "octet" },
      { id: "O", sym: "O", name: "Oksigen", nameEn: "Oxygen", z: 8, kind: "nonmetal", grp: 16, cfg: [2, 6], need: 2, ionCfg: [2, 8], ionChg: "2−", ionSym: "O²⁻", anionName: "oksida", anionNameEn: "oxide", stab: "oktet", stabEn: "octet" },
      { id: "F", sym: "F", name: "Fluorin", nameEn: "Fluorine", z: 9, kind: "nonmetal", grp: 17, cfg: [2, 7], need: 1, ionCfg: [2, 8], ionChg: "−", ionSym: "F⁻", anionName: "fluorida", anionNameEn: "fluoride", stab: "oktet", stabEn: "octet" },
      { id: "S", sym: "S", name: "Sulfur", nameEn: "Sulphur", z: 16, kind: "nonmetal", grp: 16, cfg: [2, 8, 6], need: 2, ionCfg: [2, 8, 8], ionChg: "2−", ionSym: "S²⁻", anionName: "sulfida", anionNameEn: "sulphide", stab: "oktet", stabEn: "octet" },
      { id: "Cl", sym: "Cl", name: "Klorin", nameEn: "Chlorine", z: 17, kind: "nonmetal", grp: 17, cfg: [2, 8, 7], need: 1, ionCfg: [2, 8, 8], ionChg: "−", ionSym: "Cl⁻", anionName: "klorida", anionNameEn: "chloride", stab: "oktet", stabEn: "octet" },
      // Gas adi
      { id: "He", sym: "He", name: "Helium", nameEn: "Helium", z: 2, kind: "noble", grp: 18, cfg: [2], stab: "duplet", stabEn: "duplet" },
      { id: "Ne", sym: "Ne", name: "Neon", nameEn: "Neon", z: 10, kind: "noble", grp: 18, cfg: [2, 8], stab: "oktet", stabEn: "octet" },
      // Spesies ikatan datif
      { id: "NH3", sym: "NH₃", name: "Molekul Ammonia", nameEn: "Ammonia Molecule", kind: "dative-donor", center: "N", centerName: "nitrogen", centerNameEn: "nitrogen", lonePairs: 1, cfgText: "N (2.5) + 3H (1)", product: "NH₄⁺", productName: "Ion Ammonium", productNameEn: "Ammonium Ion" },
      { id: "H2O", sym: "H₂O", name: "Molekul Air", nameEn: "Water Molecule", kind: "dative-donor", center: "O", centerName: "oksigen", centerNameEn: "oxygen", lonePairs: 2, cfgText: "O (2.6) + 2H (1)", product: "H₃O⁺", productName: "Ion Hidroksonium", productNameEn: "Hydroxonium Ion" },
      { id: "H+", sym: "H⁺", name: "Ion Hidrogen", nameEn: "Hydrogen Ion", kind: "dative-acceptor", cfgText: "0 (tiada elektron / no electrons)" }
    ];

    const byId = (id) => SPECIES.find((s) => s.id === id) || SPECIES[1];

    const PRESETS = [
      { label: "Na + Cl (Ion / Ionic)", a: "Na", b: "Cl" },
      { label: "Mg + Cl (Ion / Ionic)", a: "Mg", b: "Cl" },
      { label: "Al + O (Ion / Ionic)", a: "Al", b: "O" },
      { label: "H + O (Kovalen / Covalent)", a: "H", b: "O" },
      { label: "O + O (Ganda Dua / Double)", a: "O", b: "O" },
      { label: "N + N (Ganda Tiga / Triple)", a: "N", b: "N" },
      { label: "C + O (CO₂)", a: "C", b: "O" },
      { label: "NH₃ + H⁺ (Datif / Dative)", a: "NH3", b: "H+" },
      { label: "H₂O + H⁺ (Datif / Dative)", a: "H2O", b: "H+" },
      { label: "Na + Ne (Gas Adi / Noble)", a: "Na", b: "Ne" }
    ];

    const KNOWN_COV = {
      "H+H": { formula: "H₂", name: "Molekul Hidrogen", nameEn: "Hydrogen Molecule", order: 1, shape: "diatomic" },
      "F+F": { formula: "F₂", name: "Molekul Fluorin", nameEn: "Fluorine Molecule", order: 1, shape: "diatomic" },
      "Cl+Cl": { formula: "Cl₂", name: "Molekul Klorin", nameEn: "Chlorine Molecule", order: 1, shape: "diatomic" },
      "O+O": { formula: "O₂", name: "Molekul Oksigen", nameEn: "Oxygen Molecule", order: 2, shape: "diatomic" },
      "S+S": { formula: "S₂", name: "Molekul Disulfur", nameEn: "Disulphur Molecule", order: 2, shape: "diatomic" },
      "N+N": { formula: "N₂", name: "Molekul Nitrogen", nameEn: "Nitrogen Molecule", order: 3, shape: "diatomic" },
      "H+Cl": { formula: "HCl", name: "Hidrogen Klorida", nameEn: "Hydrogen Chloride", order: 1, shape: "diatomic" },
      "H+F": { formula: "HF", name: "Hidrogen Fluorida", nameEn: "Hydrogen Fluoride", order: 1, shape: "diatomic" },
      "F+Cl": { formula: "ClF", name: "Klorin Monofluorida", nameEn: "Chlorine Monofluoride", order: 1, shape: "diatomic" },
      "H+O": { formula: "H₂O", name: "Molekul Air", nameEn: "Water Molecule", order: 1, shape: "ab2", center: "O", outer: "H" },
      "H+S": { formula: "H₂S", name: "Hidrogen Sulfida", nameEn: "Hydrogen Sulphide", order: 1, shape: "ab2", center: "S", outer: "H" },
      "F+O": { formula: "OF₂", name: "Oksigen Difluorida", nameEn: "Oxygen Difluoride", order: 1, shape: "ab2", center: "O", outer: "F" },
      "Cl+O": { formula: "Cl₂O", name: "Diklorin Monoksida", nameEn: "Dichlorine Monoxide", order: 1, shape: "ab2", center: "O", outer: "Cl" },
      "F+S": { formula: "SF₂", name: "Sulfur Difluorida", nameEn: "Sulphur Difluoride", order: 1, shape: "ab2", center: "S", outer: "F" },
      "Cl+S": { formula: "SCl₂", name: "Sulfur Diklorida", nameEn: "Sulphur Dichloride", order: 1, shape: "ab2", center: "S", outer: "Cl" },
      "C+O": { formula: "CO₂", name: "Karbon Dioksida", nameEn: "Carbon Dioxide", order: 2, shape: "ab2", center: "C", outer: "O" },
      "C+S": { formula: "CS₂", name: "Karbon Disulfida", nameEn: "Carbon Disulphide", order: 2, shape: "ab2", center: "C", outer: "S" },
      "H+N": { formula: "NH₃", name: "Molekul Ammonia", nameEn: "Ammonia Molecule", order: 1, shape: "ab3", center: "N", outer: "H" },
      "F+N": { formula: "NF₃", name: "Nitrogen Trifluorida", nameEn: "Nitrogen Trifluoride", order: 1, shape: "ab3", center: "N", outer: "F" },
      "Cl+N": { formula: "NCl₃", name: "Nitrogen Triklorida", nameEn: "Nitrogen Trichloride", order: 1, shape: "ab3", center: "N", outer: "Cl" },
      "C+H": { formula: "CH₄", name: "Molekul Metana", nameEn: "Methane Molecule", order: 1, shape: "ab4", center: "C", outer: "H" },
      "C+Cl": { formula: "CCl₄", name: "Tetraklorometana", nameEn: "Tetrachloromethane", order: 1, shape: "ab4", center: "C", outer: "Cl" },
      "C+F": { formula: "CF₄", name: "Tetrafluorometana", nameEn: "Tetrafluoromethane", order: 1, shape: "ab4", center: "C", outer: "F" }
    };

    function drawElectronMarker(x, y, type, color) {
      if (type === "x") {
        return `<g stroke="${color}" stroke-width="1.9" stroke-linecap="round"><line x1="${(x - 3.2).toFixed(1)}" y1="${(y - 3.2).toFixed(1)}" x2="${(x + 3.2).toFixed(1)}" y2="${(y + 3.2).toFixed(1)}"/><line x1="${(x + 3.2).toFixed(1)}" y1="${(y - 3.2).toFixed(1)}" x2="${(x - 3.2).toFixed(1)}" y2="${(y + 3.2).toFixed(1)}"/></g>`;
      }
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${color}" stroke="#020617" stroke-width="0.8"/>`;
    }

    function drawIonShellSvg(cx, cy, sym, shells, charge, mult, markerType, markerCol, gainedCount, gainedCol) {
      const radii = [22, 36, 50, 62];
      const maxR = radii[Math.max(0, shells.length - 1)] || 36;
      let out = "";
      shells.forEach((cnt, sIdx) => {
        const r = radii[sIdx] || 22 + sIdx * 14;
        out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#64748b" stroke-width="1.4"/>`;
        const isOuter = sIdx === shells.length - 1;
        for (let i = 0; i < cnt; i++) {
          const angle = -Math.PI / 2 + (2 * Math.PI * i) / cnt;
          const ex = cx + r * Math.cos(angle);
          const ey = cy + r * Math.sin(angle);
          const isGained = isOuter && gainedCount > 0 && i >= cnt - gainedCount;
          out += drawElectronMarker(ex, ey, isGained ? "x" : markerType, isGained ? gainedCol : markerCol);
        }
      });
      out += `<circle cx="${cx}" cy="${cy}" r="14" fill="#1e293b" stroke="${markerCol}" stroke-width="1.5"/>`;
      out += `<text x="${cx}" y="${cy + 4.5}" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">${escapeRaw(sym)}</text>`;
      const bPad = maxR + 10;
      const lx = cx - bPad, rx = cx + bPad, ty = cy - bPad, by = cy + bPad;
      out += `<path d="M${lx + 8},${ty} L${lx},${ty} L${lx},${by} L${lx + 8},${by}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`;
      out += `<path d="M${rx - 8},${ty} L${rx},${ty} L${rx},${by} L${rx - 8},${by}" fill="none" stroke="#cbd5e1" stroke-width="2"/>`;
      out += `<text x="${rx + 4}" y="${ty + 8}" fill="#c8ff2e" font-size="12" font-weight="800">${escapeRaw(charge)}</text>`;
      if (mult > 1) {
        out += `<text x="${lx - 10}" y="${cy + 5}" text-anchor="end" fill="#fbbf24" font-size="15" font-weight="800">${mult}</text>`;
      }
      return out;
    }

    function renderIonicSvg(metal, nonmetal, nM, nX, formula) {
      const leftIon = drawIonShellSvg(160, 108, metal.sym, metal.ionCfg, metal.ionChg, nM, "x", "#38bdf8", 0, "#38bdf8");
      const rightIon = drawIonShellSvg(400, 108, nonmetal.sym, nonmetal.ionCfg, nonmetal.ionChg, nX, "dot", "#34d399", nonmetal.need, "#38bdf8");
      return `
        <svg viewBox="0 0 560 214" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;background:#020617;border-radius:12px;border:1px solid #334155;">
          <text x="280" y="20" text-anchor="middle" fill="#94a3b8" font-size="9" font-weight="700">Sebatian Ion / Ionic Compound: ${escapeRaw(formula)} (× = e⁻ ${escapeRaw(metal.sym)}, • = e⁻ ${escapeRaw(nonmetal.sym)})</text>
          ${leftIon}
          <line x1="242" y1="114" x2="310" y2="114" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="276" y="84" text-anchor="middle" fill="#fbbf24" font-size="7.8" font-weight="800">Tarikan elektrostatik</text>
          <text x="276" y="96" text-anchor="middle" fill="#fbbf24" font-size="7.4" font-weight="700">Strong electrostatic force</text>
          ${rightIon}
          <text x="160" y="196" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="800">${nM > 1 ? nM + " " : ""}Ion ${escapeRaw(metal.ionSym)} (${metal.ionCfg.join(".")})</text>
          <text x="400" y="196" text-anchor="middle" fill="#34d399" font-size="10" font-weight="800">${nX > 1 ? nX + " " : ""}Ion ${escapeRaw(nonmetal.ionSym)} (${nonmetal.ionCfg.join(".")})</text>
        </svg>
      `;
    }

    function renderCovalentSvg(spA, spB, info) {
      const { shape, order, formula } = info;
      if (shape === "poly") {
        return `
          <svg viewBox="0 0 560 214" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;background:#020617;border-radius:12px;border:1px solid #334155;">
            <text x="280" y="34" text-anchor="middle" fill="#94a3b8" font-size="9.2" font-weight="700">Sebatian Kovalen Berbilang Pusat / Multi-Centre Covalent Compound</text>
            <rect x="90" y="56" width="380" height="94" rx="12" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="280" y="96" text-anchor="middle" fill="#c8ff2e" font-size="24" font-weight="800">${escapeRaw(formula)}</text>
            <text x="280" y="124" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Struktur kovalen kompleks (di luar model rajah 1-pusat asas SPM)</text>
            <text x="280" y="139" text-anchor="middle" fill="#94a3b8" font-size="8.6" font-style="italic">Complex covalent structure (beyond single-centre SPM Lewis shell model)</text>
            <text x="280" y="190" text-anchor="middle" fill="#7dd3fc" font-size="8.8" font-weight="700">Cuba pasangan KSSM utama: H₂, O₂, N₂, Cl₂, HCl, H₂O, NH₃, CH₄, CO₂, CCl₄</text>
          </svg>
        `;
      }
      let body = "";
      if (shape === "diatomic") {
        const cx1 = 228, cx2 = 332, cy = 108, r = 64;
        body += `<circle cx="${cx1}" cy="${cy}" r="${r}" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="2"/>`;
        body += `<circle cx="${cx2}" cy="${cy}" r="${r}" fill="rgba(52,211,153,0.08)" stroke="#34d399" stroke-width="2"/>`;
        body += `<text x="${cx1 - 14}" y="${cy + 5}" text-anchor="middle" fill="#f8fafc" font-size="16" font-weight="800">${escapeRaw(spA.sym)}</text>`;
        body += `<text x="${cx2 + 14}" y="${cy + 5}" text-anchor="middle" fill="#f8fafc" font-size="16" font-weight="800">${escapeRaw(spB.sym)}</text>`;
        const ys = order === 1 ? [cy] : order === 2 ? [cy - 14, cy + 14] : [cy - 22, cy, cy + 22];
        ys.forEach((py) => {
          body += drawElectronMarker(274, py, "x", "#38bdf8");
          body += drawElectronMarker(286, py, "dot", "#34d399");
        });
        const remA = (spA.cfg[spA.cfg.length - 1] || 0) - order;
        const remB = (spB.cfg[spB.cfg.length - 1] || 0) - order;
        for (let i = 0; i < remA; i++) {
          const ang = Math.PI * 0.65 + (Math.PI * 0.7 * (i + 0.5)) / Math.max(1, remA);
          body += drawElectronMarker(cx1 + r * Math.cos(ang), cy + r * Math.sin(ang), "x", "#38bdf8");
        }
        for (let i = 0; i < remB; i++) {
          const ang = -Math.PI * 0.35 + (Math.PI * 0.7 * (i + 0.5)) / Math.max(1, remB);
          body += drawElectronMarker(cx2 + r * Math.cos(ang), cy + r * Math.sin(ang), "dot", "#34d399");
        }
      } else if (shape === "ab2") {
        const cSp = byId(info.center), oSp = byId(info.outer);
        const cx = 280, cy = 110, rc = 54, ro = 42, dx = 76;
        body += `<circle cx="${cx}" cy="${cy}" r="${rc}" fill="rgba(52,211,153,0.08)" stroke="#34d399" stroke-width="2"/>`;
        body += `<circle cx="${cx - dx}" cy="${cy}" r="${ro}" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="2"/>`;
        body += `<circle cx="${cx + dx}" cy="${cy}" r="${ro}" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="2"/>`;
        body += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="800">${escapeRaw(cSp.sym)}</text>`;
        body += `<text x="${cx - dx - 10}" y="${cy + 5}" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">${escapeRaw(oSp.sym)}</text>`;
        body += `<text x="${cx + dx + 10}" y="${cy + 5}" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">${escapeRaw(oSp.sym)}</text>`;
        const ys = order === 2 ? [cy - 10, cy + 10] : [cy];
        ys.forEach((py) => {
          body += drawElectronMarker(cx - 46, py - 4, "x", "#38bdf8");
          body += drawElectronMarker(cx - 46, py + 4, "dot", "#34d399");
          body += drawElectronMarker(cx + 46, py - 4, "x", "#38bdf8");
          body += drawElectronMarker(cx + 46, py + 4, "dot", "#34d399");
        });
        const remC = (cSp.cfg[cSp.cfg.length - 1] || 0) - 2 * order;
        if (remC >= 2) { body += drawElectronMarker(cx - 6, cy - rc, "dot", "#34d399") + drawElectronMarker(cx + 6, cy - rc, "dot", "#34d399"); }
        if (remC >= 4) { body += drawElectronMarker(cx - 6, cy + rc, "dot", "#34d399") + drawElectronMarker(cx + 6, cy + rc, "dot", "#34d399"); }
        const remO2 = (oSp.cfg[oSp.cfg.length - 1] || 0) - order;
        for (let i = 0; i < remO2; i++) {
          const angL = Math.PI * 0.58 + (Math.PI * 0.84 * (i + 0.5)) / Math.max(1, remO2);
          const angR = -Math.PI * 0.42 + (Math.PI * 0.84 * (i + 0.5)) / Math.max(1, remO2);
          body += drawElectronMarker(cx - dx + ro * Math.cos(angL), cy + ro * Math.sin(angL), "x", "#38bdf8");
          body += drawElectronMarker(cx + dx + ro * Math.cos(angR), cy + ro * Math.sin(angR), "x", "#38bdf8");
        }
      } else if (shape === "ab3" || shape === "ab4") {
        const cSp = byId(info.center), oSp = byId(info.outer);
        const cx = 280, cy = 110, rc = 38, ro = 25;
        const dirs = shape === "ab3"
          ? [{ dx: -52, dy: 0, baseAng: Math.PI }, { dx: 52, dy: 0, baseAng: 0 }, { dx: 0, dy: 52, baseAng: Math.PI / 2 }]
          : [{ dx: -52, dy: 0, baseAng: Math.PI }, { dx: 52, dy: 0, baseAng: 0 }, { dx: 0, dy: -52, baseAng: -Math.PI / 2 }, { dx: 0, dy: 52, baseAng: Math.PI / 2 }];
        body += `<circle cx="${cx}" cy="${cy}" r="${rc}" fill="rgba(52,211,153,0.08)" stroke="#34d399" stroke-width="2"/>`;
        body += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">${escapeRaw(cSp.sym)}</text>`;
        const remO = (oSp.cfg[oSp.cfg.length - 1] || 0) - order;
        dirs.forEach((d) => {
          const ox = cx + d.dx, oy = cy + d.dy;
          body += `<circle cx="${ox}" cy="${oy}" r="${ro}" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.8"/>`;
          body += `<text x="${ox + (d.dx ? Math.sign(d.dx) * 6 : 0)}" y="${oy + (d.dy ? Math.sign(d.dy) * 7 : 4)}" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">${escapeRaw(oSp.sym)}</text>`;
          const mx = cx + d.dx * 0.63, my = cy + d.dy * 0.63;
          if (d.dx !== 0) {
            body += drawElectronMarker(mx, my - 5, "x", "#38bdf8") + drawElectronMarker(mx, my + 5, "dot", "#34d399");
          } else {
            body += drawElectronMarker(mx - 5, my, "x", "#38bdf8") + drawElectronMarker(mx + 5, my, "dot", "#34d399");
          }
          for (let i = 0; i < remO; i++) {
            const ang = d.baseAng - Math.PI * 0.42 + (Math.PI * 0.84 * (i + 0.5)) / Math.max(1, remO);
            body += drawElectronMarker(ox + ro * Math.cos(ang), oy + ro * Math.sin(ang), "x", "#38bdf8");
          }
        });
        if (shape === "ab3") {
          body += drawElectronMarker(cx - 7, cy - rc, "dot", "#fbbf24") + drawElectronMarker(cx + 7, cy - rc, "dot", "#fbbf24");
          body += `<text x="${cx}" y="${cy - rc - 11}" text-anchor="middle" fill="#fbbf24" font-size="8" font-weight="700">Pasangan e⁻ bebas / Lone pair</text>`;
        }
      }
      const bondCount = shape === "ab4" ? 4 : shape === "ab3" ? 3 : shape === "ab2" ? 2 : 1;
      const totalPairs = bondCount * order;
      return `
        <svg viewBox="0 0 560 214" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;background:#020617;border-radius:12px;border:1px solid #334155;">
          <text x="280" y="20" text-anchor="middle" fill="#94a3b8" font-size="8.8" font-weight="700">Ikatan Kovalen / Covalent Bond: ${escapeRaw(formula)} (${totalPairs} pasang e⁻ dikongsi / shared pair${totalPairs > 1 ? "s" : ""})</text>
          ${body}
          <text x="280" y="201" text-anchor="middle" fill="#c8ff2e" font-size="8.8" font-weight="700">Molekul neutral / Neutral molecule ${escapeRaw(formula)} — duplet / oktet stabil</text>
        </svg>
      `;
    }

    function renderDativeSvg(donor) {
      const isNh3 = donor.id === "NH3";
      return `
        <svg viewBox="0 0 560 214" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;background:#020617;border-radius:12px;border:1px solid #334155;">
          <text x="280" y="20" text-anchor="middle" fill="#94a3b8" font-size="9" font-weight="700">Ikatan Datif / Dative Bond: ${escapeRaw(donor.sym)} + H⁺ → ${escapeRaw(donor.product)}</text>
          <!-- Kiri: Penderma + H+ -->
          <circle cx="112" cy="112" r="36" fill="rgba(52,211,153,0.1)" stroke="#34d399" stroke-width="2"/>
          <text x="112" y="117" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">${escapeRaw(donor.sym)}</text>
          <!-- Pasangan elektron bebas -->
          <circle cx="152" cy="105" r="4" fill="#fbbf24"/>
          <circle cx="152" cy="119" r="4" fill="#fbbf24"/>
          <text x="176" y="70" text-anchor="middle" fill="#fbbf24" font-size="8" font-weight="800">Pasangan bebas / Lone pair</text>
          <line x1="168" y1="75" x2="155" y2="98" stroke="#fbbf24" stroke-width="1.1" stroke-dasharray="2 2"/>
          <!-- Anak panah datif ke H+ -->
          <line x1="162" y1="112" x2="212" y2="112" stroke="#fbbf24" stroke-width="2.6"/>
          <polygon points="218,112 208,106 208,118" fill="#fbbf24"/>
          <circle cx="244" cy="112" r="22" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3"/>
          <text x="244" y="117" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">H⁺</text>
          <text x="244" y="150" text-anchor="middle" fill="#94a3b8" font-size="8">Petala kosong / Empty shell</text>

          <!-- Anak panah tindak balas -->
          <line x1="280" y1="112" x2="314" y2="112" stroke="#e2e8f0" stroke-width="2.4"/>
          <polygon points="320,112 310,106 310,118" fill="#e2e8f0"/>

          <!-- Kanan: Ion hasil [NH4]+ atau [H3O]+ -->
          <path d="M352,48 L340,48 L340,174 L352,174" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
          <path d="M488,48 L500,48 L500,174 L488,174" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
          <text x="506" y="58" fill="#c8ff2e" font-size="16" font-weight="800">+</text>
          <text x="420" y="117" text-anchor="middle" fill="#f8fafc" font-size="17" font-weight="800">${escapeRaw(donor.center)}</text>
          <!-- Ikatan kovalen biasa -->
          <line x1="406" y1="112" x2="376" y2="112" stroke="#34d399" stroke-width="2.4"/><text x="364" y="117" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">H</text>
          <line x1="420" y1="126" x2="420" y2="150" stroke="#34d399" stroke-width="2.4"/><text x="420" y="166" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">H</text>
          ${isNh3 ? `<line x1="420" y1="98" x2="420" y2="74" stroke="#34d399" stroke-width="2.4"/><text x="420" y="66" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">H</text>` : `<circle cx="414" cy="90" r="3.4" fill="#fbbf24"/><circle cx="426" cy="90" r="3.4" fill="#fbbf24"/>`}
          <!-- Anak panah ikatan datif -->
          <line x1="434" y1="112" x2="464" y2="112" stroke="#fbbf24" stroke-width="2.8"/>
          <polygon points="468,112 458,107 458,117" fill="#fbbf24"/>
          <text x="480" y="117" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">H</text>
          <text x="280" y="198" text-anchor="middle" fill="#fbbf24" font-size="8.8" font-weight="800">${escapeRaw(donor.productName)} / ${escapeRaw(donor.productNameEn)} (${escapeRaw(donor.product)}) • (→) = Ikatan Datif / Dative Bond</text>
        </svg>
      `;
    }

    function renderMetallicSvg(spA, spB) {
      const same = spA.id === spB.id;
      let ions = "";
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 5; col++) {
          const x = 140 + col * 70;
          const y = 76 + row * 56;
          const sp = same || (row + col) % 2 === 0 ? spA : spB;
          ions += `<circle cx="${x}" cy="${y}" r="18" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2"/>`;
          ions += `<text x="${x}" y="${y + 4.5}" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="800">${escapeRaw(sp.ionSym)}</text>`;
          ions += `<circle cx="${x + 32}" cy="${y - 18}" r="4.5" fill="#fbbf24"/><text x="${x + 32}" y="${y - 15.5}" text-anchor="middle" fill="#020617" font-size="7" font-weight="800">e⁻</text>`;
        }
      }
      return `
        <svg viewBox="0 0 560 190" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;background:#020617;border-radius:12px;border:1px solid #334155;">
          <text x="280" y="22" text-anchor="middle" fill="#94a3b8" font-size="9" font-weight="700">${same ? `Ikatan Logam / Metallic Bond: ${escapeRaw(spA.name)} / ${escapeRaw(spA.nameEn)} (${escapeRaw(spA.sym)})` : `Aloi / Alloy Mixture (${escapeRaw(spA.sym)} + ${escapeRaw(spB.sym)})`}</text>
          ${ions}
          <text x="280" y="174" text-anchor="middle" fill="#fbbf24" font-size="8.6" font-weight="700">Ion logam (+) dalam lautan e⁻ dinyahsetempatkan / Positive metal ions in sea of delocalised e⁻</text>
        </svg>
      `;
    }

    function renderNobleSvg(noble) {
      const shells = noble.cfg;
      const radii = [26, 48];
      let s = "";
      shells.forEach((cnt, idx) => {
        const r = radii[idx];
        s += `<circle cx="280" cy="100" r="${r}" fill="none" stroke="#34d399" stroke-width="2"/>`;
        for (let i = 0; i < cnt; i++) {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / cnt;
          s += `<circle cx="${(280 + r * Math.cos(a)).toFixed(1)}" cy="${(100 + r * Math.sin(a)).toFixed(1)}" r="4" fill="#34d399"/>`;
        }
      });
      return `
        <svg viewBox="0 0 560 190" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;background:#020617;border-radius:12px;border:1px solid #334155;">
          ${s}
          <circle cx="280" cy="100" r="16" fill="#065f46" stroke="#34d399" stroke-width="2"/>
          <text x="280" y="105" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">${escapeRaw(noble.sym)}</text>
          <text x="280" y="174" text-anchor="middle" fill="#34d399" font-size="8.8" font-weight="800">Gas Adi / Noble Gas ${escapeRaw(noble.name)} (${noble.cfg.join(".")}) — ${noble.stab} / ${noble.stabEn} stabil (Lengai / Inert)</text>
        </svg>
      `;
    }

    function analyzeBond(idA, idB) {
      const A = byId(idA), B = byId(idB);

      // 1. Gas Adi
      if (A.kind === "noble" || B.kind === "noble") {
        const ng = A.kind === "noble" ? A : B;
        return {
          badge: "TIADA IKATAN KIMIA (GAS ADI)§§NO CHEMICAL BOND (NOBLE GAS)",
          badgeClass: "pill-amber",
          formula: "Tiada sebatian terbentuk§§No compound formed",
          eq: `${A.sym} + ${B.sym} → Tiada tindak balas kimia§§${A.sym} + ${B.sym} → No chemical reaction`,
          svg: renderNobleSvg(ng),
          steps: [
            `Atom ${ng.name} (${ng.sym}) ialah unsur Kumpulan 18 (Gas Adi) dengan susunan elektron ${ng.cfg.join(".")}.§§${ng.nameEn} atom (${ng.sym}) is a Group 18 (Noble Gas) element with electron arrangement ${ng.cfg.join(".")}.`,
            `Atom ${ng.sym} telah mencapai susunan elektron ${ng.stab} yang stabil.§§${ng.sym} atom has achieved a stable ${ng.stabEn} electron arrangement.`,
            `Oleh itu, atom ${ng.sym} bersifat lengai secara kimia — ia tidak menderma, tidak menerima dan tidak berkongsi elektron dengan atom lain.§§Therefore, ${ng.sym} atom is chemically inert — it does not donate, accept or share electrons with other atoms.`
          ],
          prop: "Wujud sebagai gas monoatom yang sangat stabil pada suhu bilik.§§Exists as a very stable monoatomic gas at room temperature."
        };
      }

      // 2. Ikatan Datif (Koordinat)
      const isDativePair =
        (A.kind === "dative-donor" && B.kind === "dative-acceptor") ||
        (B.kind === "dative-donor" && A.kind === "dative-acceptor");
      if (isDativePair) {
        const donor = A.kind === "dative-donor" ? A : B;
        return {
          badge: "IKATAN DATIF (IKATAN KOORDINAT)§§DATIVE BOND (COORDINATE BOND)",
          badgeClass: "pill-amber",
          formula: `${donor.product} (${donor.productName})§§${donor.product} (${donor.productNameEn})`,
          eq: `${donor.sym} + H⁺ → ${donor.product}`,
          svg: renderDativeSvg(donor),
          steps: [
            `Dalam ${donor.name.toLowerCase()} (${donor.sym}), atom ${donor.centerName} (${donor.center}) telah mencapai susunan elektron oktet yang stabil dan mempunyai ${donor.lonePairs} pasangan elektron bebas.§§In a ${donor.nameEn.toLowerCase()} (${donor.sym}), the ${donor.centerNameEn} atom (${donor.center}) has achieved a stable octet arrangement and has ${donor.lonePairs} lone pair${donor.lonePairs > 1 ? "s" : ""} of electrons.`,
            `Ion hidrogen (H⁺) tidak mempunyai sebarang elektron di dalam petalanya dan memerlukan 2 elektron untuk mencapai susunan elektron duplet yang stabil.§§The hydrogen ion (H⁺) has no electrons in its shell and requires 2 electrons to achieve a stable duplet arrangement.`,
            `Satu pasangan elektron bebas daripada atom ${donor.centerName} dalam ${donor.sym} dikongsi dengan ion H⁺ untuk membentuk ikatan datif (kedua-dua elektron yang dikongsi berasal daripada atom ${donor.centerName} sahaja).§§One lone pair of electrons from the ${donor.centerNameEn} atom in ${donor.sym} is shared with the H⁺ ion to form a dative bond (both shared electrons come solely from the ${donor.centerNameEn} atom).`,
            `Hasilnya ialah ${donor.productName.toLowerCase()} (${donor.product}) dengan semua atom hidrogen mencapai susunan elektron duplet yang stabil dan atom ${donor.centerName} mengekalkan susunan oktet yang stabil.§§The product is the ${donor.productNameEn.toLowerCase()} (${donor.product}) with all hydrogen atoms achieving a stable duplet arrangement and the ${donor.centerNameEn} atom maintaining a stable octet.`
          ],
          prop: "Dalam gambar rajah struktur, ikatan datif diwakili oleh anak panah (→) dari atom penderma pasangan elektron bebas ke atom/ion penerima.§§In structural diagrams, a dative bond is represented by an arrow (→) from the lone-pair donor atom to the acceptor atom/ion."
        };
      }

      // 3. Spesies datif dipadankan secara tidak serasi
      if (A.kind.startsWith("dative") || B.kind.startsWith("dative")) {
        const bothWaterNh3 = A.kind === "dative-donor" && B.kind === "dative-donor";
        return {
          badge: bothWaterNh3 ? "IKATAN HIDROGEN ANTARA MOLEKUL§§HYDROGEN BOND BETWEEN MOLECULES" : "PADANAN TIDAK MEMBENTUK IKATAN DATIF§§PAIR DOES NOT FORM A DATIVE BOND",
          badgeClass: "pill-pink",
          formula: bothWaterNh3 ? `${A.sym} ··· ${B.sym}` : "Sila pilih padanan serasi§§Please choose a compatible pair",
          eq: bothWaterNh3
            ? `${A.sym} + ${B.sym} → Daya tarikan ikatan hidrogen antara molekul§§${A.sym} + ${B.sym} → Intermolecular hydrogen bond attraction`
            : `Tip Ikatan Datif KSSM: Pilih NH₃ atau H₂O bersama ion H⁺§§KSSM Dative Bond Tip: Choose NH₃ or H₂O with H⁺ ion`,
          svg: "",
          steps: bothWaterNh3
            ? [
                `${A.sym} dan ${B.sym} kedua-duanya ialah molekul neutral yang telah mencapai susunan elektron stabil.§§Both ${A.sym} and ${B.sym} are neutral molecules that have already achieved stable electron arrangements.`,
                `Antara molekul ${A.sym} dan ${B.sym}, terbentuk ikatan hidrogen iaitu daya tarikan antara atom hidrogen (yang terikat secara kovalen dengan atom N/O yang sangat elektronegatif) dengan pasangan elektron bebas pada atom N/O molekul lain.§§Between ${A.sym} and ${B.sym} molecules, hydrogen bonds form as attractions between a hydrogen atom (covalently bonded to electronegative N/O) and a lone pair of electrons on N/O of another molecule.`,
                `Untuk membentuk ikatan datif, padankan molekul ${A.sym} dengan ion H⁺ (yang tiada elektron).§§To form a dative bond, pair ${A.sym} with the H⁺ ion (which has no electrons).`
              ]
            : [
                `Ikatan datif (koordinat) dalam silibus Kimia KSSM Tingkatan 4 memerlukan satu spesies penderma pasangan elektron bebas (seperti NH₃ atau H₂O) dan satu ion penerima tanpa elektron (seperti H⁺).§§A dative (coordinate) bond in the KSSM Form 4 Chemistry syllabus requires a lone-pair donor (such as NH₃ or H₂O) and an electron-deficient acceptor ion (such as H⁺).`,
                `Cuba padankan NH₃ + H⁺ untuk membentuk ion ammonium (NH₄⁺) atau H₂O + H⁺ untuk membentuk ion hidroksonium (H₃O⁺).§§Try pairing NH₃ + H⁺ to form ammonium ion (NH₄⁺) or H₂O + H⁺ to form hydroxonium ion (H₃O⁺).`
              ],
          prop: "Pilih dua atom unsur bagi meneroka ikatan ion/kovalen, atau padankan NH₃/H₂O dengan H⁺ bagi ikatan datif.§§Select two element atoms to explore ionic/covalent bonds, or pair NH₃/H₂O with H⁺ for a dative bond."
        };
      }

      // 4. Logam + Logam
      if (A.kind === "metal" && B.kind === "metal") {
        const same = A.id === B.id;
        return {
          badge: same ? "IKATAN LOGAM§§METALLIC BOND" : "LOGAM + LOGAM (TIADA IKATAN ION / KOVALEN)§§METAL + METAL (NO IONIC / COVALENT BOND)",
          badgeClass: "pill-pink",
          formula: same ? `Logam ${A.name} (${A.sym})§§${A.nameEn} Metal (${A.sym})` : `Aloi / Campuran ${A.sym}–${B.sym}§§Alloy / Mixture ${A.sym}–${B.sym}`,
          eq: same
            ? `${A.sym} → ${A.ionSym} + ${A.val === 1 ? "" : A.val}e⁻ (lautan elektron dinyahsetempatkan / sea of delocalised electrons)`
            : `${A.sym} (Logam / Metal) + ${B.sym} (Logam / Metal) → Tiada pemindahan atau perkongsian e⁻ / No electron transfer or sharing`,
          svg: renderMetallicSvg(A, B),
          steps: same
            ? [
                `Atom logam ${A.name.toLowerCase()} (${A.sym}, susunan ${A.cfg.join(".")}) mudah membebaskan ${A.val} elektron valensnya untuk membentuk ion positif ${A.ionSym}.§§${A.nameEn} metal atoms (${A.sym}, ${A.cfg.join(".")}) readily release their ${A.val} valence electron${A.val > 1 ? "s" : ""} to form positive ions ${A.ionSym}.`,
                `Elektron valens yang dinyahsetempatkan bergerak bebas membentuk lautan elektron bercas negatif.§§The delocalised valence electrons move freely forming a negatively charged sea of electrons.`,
                `Daya tarikan elektrostatik antara lautan elektron bercas negatif dengan ion logam ${A.ionSym} bercas positif membentuk ikatan logam yang kuat.§§Electrostatic attraction between the negatively charged sea of electrons and positive ${A.ionSym} metal ions forms a strong metallic bond.`
              ]
            : [
                `Kedua-dua ${A.name} (${A.sym}) dan ${B.name} (${B.sym}) ialah unsur logam yang cenderung menderma elektron valens.§§Both ${A.nameEn} (${A.sym}) and ${B.nameEn} (${B.sym}) are metals that tend to donate valence electrons.`,
                `Tiada atom bukan logam untuk menerima elektron, maka tiada ikatan ion atau ikatan kovalen terbentuk.§§There is no non-metal atom to accept electrons, so no ionic or covalent bond is formed.`,
                `Apabila dileburkan dan dicampurkan bersama, dua logam ini membentuk campuran fizik yang dipanggil aloi (dipegang oleh ikatan logam).§§When melted and mixed together, these two metals form a physical mixture called an alloy (held by metallic bonds).`
              ],
          prop: "Logam mengkonduksikan elektrik dan haba dengan baik dalam keadaan pepejal kerana terdapat elektron yang dinyahsetempatkan dan bebas bergerak.§§Metals conduct electricity and heat well in the solid state due to delocalised, freely moving electrons."
        };
      }

      // 5. Logam + Bukan Logam
      if ((A.kind === "metal" && B.kind === "nonmetal") || (B.kind === "metal" && A.kind === "nonmetal")) {
        const M = A.kind === "metal" ? A : B;
        const X = A.kind === "nonmetal" ? A : B;
        if (X.id === "C") {
          return {
            badge: "KARBON CENDERUNG MEMBENTUK IKATAN KOVALEN§§CARBON TENDS TO FORM COVALENT BONDS",
            badgeClass: "pill-amber",
            formula: "Tiada sebatian ion ringkas dalam KSSM§§No simple ionic compound in KSSM",
            eq: `Atom C (2.4) mempunyai 4 e⁻ valens — sukar menderma/menerima 4 e⁻§§C atom (2.4) has 4 valence e⁻ — too difficult to donate/accept 4 e⁻`,
            svg: "",
            steps: [
              `Atom karbon (C) mempunyai susunan elektron 2.4 (4 elektron valens).§§A carbon atom (C) has an electron arrangement of 2.4 (4 valence electrons).`,
              `Untuk membentuk ion C⁴⁻ atau C⁴⁺ memerlukan tenaga yang terlalu tinggi, maka dalam silibus Kimia KSSM atom karbon membentuk ikatan kovalen dengan atom bukan logam (cth: CH₄, CO₂, CCl₄).§§Forming C⁴⁻ or C⁴⁺ ions requires too much energy, so in KSSM Chemistry carbon atoms form covalent bonds with non-metal atoms (e.g. CH₄, CO₂, CCl₄).`,
              `Cuba padankan ${M.sym} dengan unsur Kumpulan 17 (F, Cl), Kumpulan 16 (O, S) atau Kumpulan 15 (N) untuk melihat pembentukan ikatan ion.§§Try pairing ${M.sym} with Group 17 (F, Cl), Group 16 (O, S) or Group 15 (N) elements to observe ionic bond formation.`
            ],
            prop: "Ikatan ion lazimnya terbentuk antara logam Kumpulan 1, 2 atau 13 dengan bukan logam Kumpulan 15, 16 atau 17.§§Ionic bonds typically form between Group 1, 2 or 13 metals and Group 15, 16 or 17 non-metals."
          };
        }
        const d = gcd(M.val, X.need);
        const nM = X.need / d;
        const nX = M.val / d;
        const formula = `${M.sym}${toSub(nM)}${X.sym}${toSub(nX)}`;
        const compName = `${M.name} ${X.anionName || X.name.toLowerCase()}`;
        const compNameEn = `${M.nameEn} ${X.anionNameEn || X.nameEn.toLowerCase()}`;
        const mCoeff = nM > 1 ? `${nM} ` : "";
        const xCoeff = nX > 1 ? `${nX} ` : "";
        const totalE = nM * M.val;
        return {
          badge: "IKATAN ION (SEBATIAN ION)§§IONIC BOND (IONIC COMPOUND)",
          badgeClass: "pill-lime",
          formula: `${formula} (${compName})§§${formula} (${compNameEn})`,
          eq: `${M.sym} (${M.cfg.join(".")}) → ${M.ionSym} (${M.ionCfg.join(".")}) + ${M.val === 1 ? "" : M.val}e⁻  |  ${X.sym} (${X.cfg.join(".")}) + ${X.need === 1 ? "" : X.need}e⁻ → ${X.ionSym} (${X.ionCfg.join(".")})`,
          svg: renderIonicSvg(M, X, nM, nX, formula),
          steps: [
            `Atom logam ${M.name.toLowerCase()} (${M.sym}) mempunyai susunan elektron ${M.cfg.join(".")}, manakala atom bukan logam ${X.name.toLowerCase()} (${X.sym}) mempunyai susunan elektron ${X.cfg.join(".")}.§§The ${M.nameEn.toLowerCase()} metal atom (${M.sym}) has electron arrangement ${M.cfg.join(".")}, while the ${X.nameEn.toLowerCase()} non-metal atom (${X.sym}) has electron arrangement ${X.cfg.join(".")}.`,
            `Untuk mencapai susunan elektron yang stabil, ${mCoeff}atom ${M.sym} menderma ${M.val} elektron valens (jumlah ${totalE} elektron dipindahkan) untuk membentuk ion positif ${M.ionSym} dengan susunan elektron ${M.stab} (${M.ionCfg.join(".")}).§§To achieve a stable electron arrangement, ${mCoeff}${M.sym} atom${nM > 1 ? "s" : ""} donate${nM > 1 ? "" : "s"} ${M.val} valence electron${M.val > 1 ? "s" : ""} (total ${totalE} electron${totalE > 1 ? "s" : ""} transferred) to form positive ion ${M.ionSym} with a stable ${M.stabEn} arrangement (${M.ionCfg.join(".")}).`,
            `${xCoeff}atom ${X.sym} menerima ${X.need} elektron untuk membentuk ion negatif ${X.ionSym} dengan susunan elektron ${X.stab} (${X.ionCfg.join(".")}).§§${xCoeff}${X.sym} atom${nX > 1 ? "s" : ""} receive${nX > 1 ? "" : "s"} ${X.need} electron${X.need > 1 ? "s" : ""} to form negative ion ${X.ionSym} with a stable ${X.stabEn} arrangement (${X.ionCfg.join(".")}).`,
            `Ion positif ${M.ionSym} dan ion negatif ${X.ionSym} yang berlainan cas tertarik antara satu sama lain oleh daya tarikan elektrostatik yang kuat, membentuk sebatian ion ${compName.toLowerCase()} berformula ${formula}.§§Oppositely charged ${M.ionSym} and ${X.ionSym} ions attract each other by strong electrostatic forces, forming the ionic compound ${compNameEn.toLowerCase()} with formula ${formula}.`
          ],
          prop: `Sifat sebatian ion ${formula}: Takat lebur & takat didih tinggi (banyak tenaga haba diperlukan untuk mengatasi daya tarikan elektrostatik yang kuat), mengkonduksikan elektrik dalam keadaan leburan atau larutan akueus (ion bebas bergerak), dan kebanyakannya larut dalam air.§§Properties of ionic compound ${formula}: High melting & boiling points (lots of heat energy needed to overcome strong electrostatic forces), conducts electricity in molten or aqueous state (freely moving ions), and mostly soluble in water.`
        };
      }

      // 6. Bukan Logam + Bukan Logam (Ikatan Kovalen)
      if (A.id === "C" && B.id === "C") {
        return {
          badge: "IKATAN KOVALEN (STRUKTUR KOVALEN GERGASI)§§COVALENT BOND (GIANT COVALENT STRUCTURE)",
          badgeClass: "pill-lime",
          formula: "C (Intan / Grafit)§§C (Diamond / Graphite)",
          eq: "Setiap atom C (2.4) berkongsi 4 pasang e⁻ membentuk rangkaian kovalen gergasi§§Each C atom (2.4) shares 4 electron pairs forming a giant covalent network",
          svg: "",
          steps: [
            `Setiap atom karbon (C) mempunyai susunan elektron 2.4 dan memerlukan 4 elektron untuk mencapai susunan elektron oktet yang stabil.§§Each carbon atom (C) has electron arrangement 2.4 and needs 4 electrons to achieve a stable octet arrangement.`,
            `Atom-atom karbon berkongsi elektron secara berterusan membentuk struktur kovalen gergasi seperti intan (setiap C terikat dengan 4 atom C lain) dan grafit (setiap C terikat dengan 3 atom C lain).§§Carbon atoms share electrons continuously to form giant covalent structures such as diamond (each C bonded to 4 C atoms) and graphite (each C bonded to 3 C atoms).`,
            `Struktur kovalen gergasi mempunyai takat lebur dan takat didih yang sangat tinggi kerana banyak tenaga haba diperlukan untuk memutuskan ikatan kovalen yang kuat antara atom.§§Giant covalent structures have very high melting and boiling points because a lot of heat energy is needed to break the strong covalent bonds between atoms.`
          ],
          prop: "Rujuk Buku Teks KSSM T4 Bab 5.7 (Perbandingan Sebatian Kovalen Ringkas vs Struktur Kovalen Gergasi).§§Refer to KSSM Form 4 Textbook Ch. 5.7 (Simple Covalent vs Giant Covalent Structures)."
        };
      }

      const key1 = `${A.id}+${B.id}`;
      const key2 = `${B.id}+${A.id}`;
      const known = KNOWN_COV[key1] || KNOWN_COV[key2];
      let info;
      if (known) {
        info = known;
      } else {
        const cSp = A.need >= B.need ? A : B;
        const oSp = A.need >= B.need ? B : A;
        const d = gcd(cSp.need, oSp.need);
        const nC = oSp.need / d;
        const nO = cSp.need / d;
        const ord = oSp.need;
        info = {
          formula: `${cSp.sym}${toSub(nC)}${oSp.sym}${toSub(nO)}`,
          name: `Sebatian Kovalen (${cSp.name} & ${oSp.name})`,
          nameEn: `Covalent Compound (${cSp.nameEn} & ${oSp.nameEn})`,
          order: Math.min(3, ord),
          shape: nC === 1 && nO === 1 ? "diatomic" : nC === 1 && nO === 2 ? "ab2" : nC === 1 && nO === 3 ? "ab3" : nC === 1 && nO === 4 ? "ab4" : "poly",
          nC,
          nO,
          center: cSp.id,
          outer: oSp.id
        };
      }

      const bondNameMap = { 1: "Ikatan Kovalen Tunggal", 2: "Ikatan Kovalen Ganda Dua", 3: "Ikatan Kovalen Ganda Tiga" };
      const bondNameEnMap = { 1: "Single Covalent Bond", 2: "Double Covalent Bond", 3: "Triple Covalent Bond" };
      const bondSymMap = { 1: "—", 2: "=", 3: "≡" };
      const bondLabel = bondNameMap[info.order] || "Ikatan Kovalen";
      const bondLabelEn = bondNameEnMap[info.order] || "Covalent Bond";
      const sameEl = A.id === B.id;

      let steps;
      let eqText;
      if (sameEl) {
        eqText = `${A.sym} (${A.cfg.join(".")}) + ${A.sym} (${A.cfg.join(".")}) → ${A.sym}${bondSymMap[info.order]}${A.sym} (${info.formula})`;
        steps = [
          `Setiap atom ${A.name.toLowerCase()} (${A.sym}) mempunyai susunan elektron ${A.cfg.join(".")} dan memerlukan ${A.need} elektron lagi untuk mencapai susunan elektron ${A.stab} yang stabil.§§Each ${A.nameEn.toLowerCase()} atom (${A.sym}) has electron arrangement ${A.cfg.join(".")} and requires ${A.need} more electron${A.need > 1 ? "s" : ""} to achieve a stable ${A.stabEn} arrangement.`,
          `Dua atom ${A.sym} masing-masing menyumbangkan ${info.order} elektron untuk berkongsi ${info.order} pasang elektron.§§Two ${A.sym} atoms each contribute ${info.order} electron${info.order > 1 ? "s" : ""} to share ${info.order} pair${info.order > 1 ? "s" : ""} of electrons.`,
          `Perkongsian ${info.order} pasang elektron ini membentuk satu ${bondLabel.toLowerCase()} dalam molekul dwiatom ${info.formula}.§§Sharing ${info.order} electron pair${info.order > 1 ? "s" : ""} forms a ${bondLabelEn.toLowerCase()} in the diatomic molecule ${info.formula}.`,
          `Setiap atom ${A.sym} kini mencapai susunan elektron ${A.stab} yang stabil.§§Each ${A.sym} atom now achieves a stable ${A.stabEn} electron arrangement.`
        ];
      } else if (info.shape === "poly") {
        const cSp = info.center ? byId(info.center) : A;
        const oSp = info.outer ? byId(info.outer) : B;
        const nCenter = info.nC || 2;
        const nOuter = info.nO || 3;
        eqText = `${nCenter}${cSp.sym} (${cSp.cfg.join(".")}) + ${nOuter}${oSp.sym} (${oSp.cfg.join(".")}) → ${info.formula}`;
        steps = [
          `Atom bukan logam ${cSp.name.toLowerCase()} (${cSp.sym}) memerlukan ${cSp.need} elektron dan atom ${oSp.name.toLowerCase()} (${oSp.sym}) memerlukan ${oSp.need} elektron untuk mencapai susunan stabil.§§Non-metal ${cSp.nameEn.toLowerCase()} atom (${cSp.sym}) needs ${cSp.need} e⁻ and ${oSp.nameEn.toLowerCase()} atom (${oSp.sym}) needs ${oSp.need} e⁻ to achieve a stable arrangement.`,
          `Nisbah gabungan teringkas ialah ${nCenter} atom ${cSp.sym} dengan ${nOuter} atom ${oSp.sym} membentuk formula ${info.formula} melalui perkongsian elektron (struktur kovalen berbilang pusat / rangkaian).§§The simplest combining ratio is ${nCenter} ${cSp.sym} atoms to ${nOuter} ${oSp.sym} atoms forming ${info.formula} via electron sharing (multi-centre/network covalent structure).`,
          `Struktur terperinci ${info.formula} melibatkan lebih daripada satu atom pusat dan berada di luar model rajah 1-pusat asas silibus KSSM SPM.§§The detailed structure of ${info.formula} involves multiple central atoms beyond the basic single-centre KSSM SPM diagram model.`
        ];
      } else {
        const cSp = info.center ? byId(info.center) : A;
        const oSp = info.outer ? byId(info.outer) : B;
        const nOuter = info.shape === "ab4" ? 4 : info.shape === "ab3" ? 3 : info.shape === "ab2" ? 2 : 1;
        eqText = `${cSp.sym} (${cSp.cfg.join(".")}) + ${nOuter > 1 ? nOuter + " " : ""}${oSp.sym} (${oSp.cfg.join(".")}) → ${info.formula} (${nOuter} ${bondLabel.toLowerCase()} / ${bondLabelEn.toLowerCase()})`;
        steps = [
          `Atom bukan logam ${cSp.name.toLowerCase()} (${cSp.sym}) mempunyai susunan elektron ${cSp.cfg.join(".")} (memerlukan ${cSp.need} elektron untuk susunan ${cSp.stab}), manakala atom ${oSp.name.toLowerCase()} (${oSp.sym}) mempunyai susunan elektron ${oSp.cfg.join(".")} (memerlukan ${oSp.need} elektron untuk susunan ${oSp.stab}).§§Non-metal ${cSp.nameEn.toLowerCase()} atom (${cSp.sym}) has arrangement ${cSp.cfg.join(".")} (needs ${cSp.need} e⁻ for ${cSp.stabEn}), while ${oSp.nameEn.toLowerCase()} atom (${oSp.sym}) has arrangement ${oSp.cfg.join(".")} (needs ${oSp.need} e⁻ for ${oSp.stabEn}).`,
          `Satu atom ${cSp.sym} menyumbangkan ${cSp.need} elektron manakala ${nOuter} atom ${oSp.sym} masing-masing menyumbangkan ${oSp.need} elektron untuk berkongsi pasangan elektron.§§One ${cSp.sym} atom contributes ${cSp.need} electron${cSp.need > 1 ? "s" : ""} while ${nOuter} ${oSp.sym} atom${nOuter > 1 ? "s" : ""} each contribute ${oSp.need} electron${oSp.need > 1 ? "s" : ""} to share electron pairs.`,
          `Perkongsian ini membentuk ${nOuter} ${bondLabel.toLowerCase()} bagi menghasilkan satu molekul neutral ${info.formula} (${info.name.toLowerCase()}).§§This sharing forms ${nOuter} ${bondLabelEn.toLowerCase()}${nOuter > 1 ? "s" : ""} producing one neutral molecule ${info.formula} (${(info.nameEn || info.name).toLowerCase()}).`,
          `Atom ${cSp.sym} mencapai susunan elektron ${cSp.stab} dan setiap atom ${oSp.sym} mencapai susunan elektron ${oSp.stab} yang stabil.§§The ${cSp.sym} atom achieves a stable ${cSp.stabEn} arrangement and each ${oSp.sym} atom achieves a stable ${oSp.stabEn} arrangement.`
        ];
      }

      return {
        badge: `${bondLabel.toUpperCase()}§§${bondLabelEn.toUpperCase()}`,
        badgeClass: "pill-lime",
        formula: `${info.formula} (${info.name})§§${info.formula} (${info.nameEn || info.name})`,
        eq: eqText,
        svg: renderCovalentSvg(A, B, info),
        steps,
        prop: `Sifat sebatian kovalen ringkas ${info.formula}: Takat lebur & takat didih rendah (sedikit tenaga haba diperlukan untuk mengatasi daya tarikan van der Waals yang lemah antara molekul), tidak mengkonduksikan elektrik (terdiri daripada molekul neutral tanpa ion bebas bergerak), dan lazimnya larut dalam pelarut organik.§§Properties of simple covalent compound ${info.formula}: Low melting & boiling points (little heat energy needed to overcome weak van der Waals forces between molecules), does not conduct electricity (consists of neutral molecules with no free ions), and usually soluble in organic solvents.`
      };
    }

    let selA = "Na";
    let selB = "Cl";

    function renderPicker(slot, selectedId) {
      const groups = [
        { title: "Logam§§Metals", items: SPECIES.filter((s) => s.kind === "metal") },
        { title: "Bukan Logam§§Non-Metals", items: SPECIES.filter((s) => s.kind === "nonmetal") },
        { title: "Gas Adi & Datif§§Noble Gases & Dative", items: SPECIES.filter((s) => s.kind === "noble" || s.kind.startsWith("dative")) }
      ];
      return groups
        .map(
          (g) => `
        <div class="bond-grp">
          <span class="bond-grp-label">${biInline(g.title)}</span>
          <div class="bond-chip-row">
            ${g.items
              .map(
                (s) => `
              <button type="button" data-slot="${slot}" data-sp="${s.id}" class="bond-chip ${selectedId === s.id ? "active" : ""}" title="${escapeRaw(s.name + (s.nameEn && s.nameEn !== s.name ? " / " + s.nameEn : ""))}">
                <strong>${escapeRaw(s.sym)}</strong>
                <small>${s.cfg ? s.cfg.join(".") : s.id === "H+" ? "kosong/empty" : "bebas/lone"}</small>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
        )
        .join("");
    }

    function render() {
      const A = byId(selA);
      const B = byId(selB);
      const res = analyzeBond(selA, selB);
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="bond-presets">
            <span style="font-size:0.74rem;color:#94a3b8;font-weight:700;">Cuba pantas <em class="bi-en-inline">Quick try</em>:</span>
            ${PRESETS.map((p) => `<button type="button" data-pa="${p.a}" data-pb="${p.b}" class="btn btn-dark btn-sm bond-preset-btn" style="padding:0.26rem 0.55rem;font-size:0.72rem;">${escapeRaw(p.label)}</button>`).join("")}
          </div>

          <div class="grid-2">
            <div class="sim-subpanel stack-sm">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:#38bdf8;font-size:0.86rem;">1️⃣ Pilih Atom / Spesies A <em class="bi-en-inline">Choose Atom / Species A</em></strong>
                <span class="hero-pill pill-white">${escapeRaw(A.sym)} (${biInline(A.name + (A.nameEn && A.nameEn !== A.name ? "§§" + A.nameEn : ""))})</span>
              </div>
              ${renderPicker("A", selA)}
            </div>
            <div class="sim-subpanel stack-sm">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:#34d399;font-size:0.86rem;">2️⃣ Pilih Atom / Spesies B <em class="bi-en-inline">Choose Atom / Species B</em></strong>
                <span class="hero-pill pill-white">${escapeRaw(B.sym)} (${biInline(B.name + (B.nameEn && B.nameEn !== B.name ? "§§" + B.nameEn : ""))})</span>
              </div>
              ${renderPicker("B", selB)}
            </div>
          </div>

          <div class="sim-subpanel stack-sm" style="border-color:#3b82f6;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
              <span class="hero-pill ${res.badgeClass}">${biInline(res.badge)}</span>
              <strong style="color:#c8ff2e;font-size:1rem;">${biInline(res.formula)}</strong>
            </div>
            <div class="eq-box">${escapeHtml(res.eq)}</div>
            ${res.svg ? `<div style="margin-top:0.25rem;">${res.svg}</div>` : ""}
            <div class="bond-explain-box">
              <strong style="color:#93c5fd;font-size:0.82rem;display:block;margin-bottom:0.35rem;">📖 Penerangan Pembentukan Ikatan (Skema Kimia KSSM) <em class="bi-en-inline">Bond Formation Explanation (KSSM Chemistry Scheme)</em>:</strong>
              <ol class="bond-steps-list">
                ${res.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join("")}
              </ol>
              <p class="bond-prop-note">💡 ${escapeHtml(res.prop)}</p>
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll(".bond-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.slot === "A") selA = btn.dataset.sp;
          else selB = btn.dataset.sp;
          render();
        });
      });

      el.querySelectorAll(".bond-preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          selA = btn.dataset.pa;
          selB = btn.dataset.pb;
          render();
        });
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     (I) T4 B6: PENTITRATAN ASID-BES (DINAIK TARAF: 3 ASID + 3 PENUNJUK + GRAF pH)
     ------------------------------------------------------------------------ */
  function mountTitrationSim(el) {
    const ACIDS = {
      hcl: {
        eq: "HCl(ak) + NaOH(ak) → NaCl(ak) + H₂O(ce)",
        equiv: 25.0,
        calc: "Nisbah 1 : 1 → V(NaOH) = (0.10 × 25.0 × 1) / (0.10 × 1) = 25.0 cm³§§Ratio 1 : 1 → V(NaOH) = (0.10 × 25.0 × 1) / (0.10 × 1) = 25.0 cm³",
        ph(v) {
          const nA = 2.5, nB = 0.1 * v, tot = 25 + v;
          if (Math.abs(nA - nB) < 1e-5) return 7.0;
          return nA > nB ? Math.max(0.7, -Math.log10((nA - nB) / tot)) : Math.min(13.3, 14 + Math.log10((nB - nA) / tot));
        }
      },
      h2so4: {
        eq: "H₂SO₄(ak) + 2NaOH(ak) → Na₂SO₄(ak) + 2H₂O(ce)",
        equiv: 50.0,
        calc: "Asid diprotik (1 : 2) → V(NaOH) = (0.10 × 25.0 × 2) / (0.10 × 1) = 50.0 cm³§§Diprotic acid (1 : 2) → V(NaOH) = (0.10 × 25.0 × 2) / (0.10 × 1) = 50.0 cm³",
        ph(v) {
          const nH = 5.0, nB = 0.1 * v, tot = 25 + v;
          if (Math.abs(nH - nB) < 1e-5) return 7.0;
          return nH > nB ? Math.max(0.5, -Math.log10((nH - nB) / tot)) : Math.min(13.4, 14 + Math.log10((nB - nH) / tot));
        }
      },
      ch3cooh: {
        eq: "CH₃COOH(ak) + NaOH(ak) → CH₃COONa(ak) + H₂O(ce)",
        equiv: 25.0,
        calc: "Asid lemah + alkali kuat (1 : 1) → Takat akhir pada 25.0 cm³ (pH ≈ 8.7)§§Weak acid + strong alkali (1 : 1) → End point at 25.0 cm³ (pH ≈ 8.7)",
        ph(v) {
          const Ka = 1.8e-5, nA = 2.5, nB = 0.1 * v, tot = 25 + v;
          if (v <= 0.001) return -Math.log10(Math.sqrt(Ka * 0.1));
          if (nB < nA - 0.001) return 4.74 + Math.log10(nB / (nA - nB));
          if (Math.abs(nB - nA) <= 0.001) return 14 + Math.log10(Math.sqrt((1e-14 / Ka) * (nA / tot)));
          return Math.min(13.3, 14 + Math.log10((nB - nA) / tot));
        }
      }
    };

    function indColor(ind, pH) {
      if (ind === "phenolphthalein") {
        if (pH < 8.2) return { fill: "rgba(226,232,240,0.55)", label: "Tidak Berwarna§§Colourless" };
        if (pH < 9.5) return { fill: "#f9a8d4", label: "Merah Jambu Pucat (Takat Akhir!)§§Pale Pink (End Point!)" };
        return { fill: "#ff2e88", label: "Merah Jambu Pekat§§Deep Pink" };
      }
      if (ind === "methylorange") {
        if (pH < 3.2) return { fill: "#ef4444", label: "Merah (Berasid)§§Red (Acidic)" };
        if (pH < 4.5) return { fill: "#fb923c", label: "Jingga (Takat Akhir!)§§Orange (End Point!)" };
        return { fill: "#facc15", label: "Kuning (Neutral/Beralkali)§§Yellow (Neutral/Alkaline)" };
      }
      if (pH < 3) return { fill: "#ef4444", label: "Merah (Asid Kuat)§§Red (Strong Acid)" };
      if (pH < 5.5) return { fill: "#f97316", label: "Jingga (Asid Lemah)§§Orange (Weak Acid)" };
      if (pH < 6.6) return { fill: "#facc15", label: "Kuning§§Yellow" };
      if (pH <= 7.5) return { fill: "#22c55e", label: "Hijau (Neutral)§§Green (Neutral)" };
      if (pH < 10) return { fill: "#0ea5e9", label: "Biru (Alkali Lemah)§§Blue (Weak Alkali)" };
      return { fill: "#7c3aed", label: "Ungu (Alkali Kuat)§§Purple (Strong Alkali)" };
    }

    el.innerHTML = `
      <div class="sim-dark-stage stack-md">
        <div class="grid-2">
          <div>
            <small style="color:#94a3b8;"><strong>Asid dalam Kelalang Kon (25.0 cm³) <em class="bi-en-inline">Acid in Conical Flask (25.0 cm³)</em></strong></small>
            <select class="select-field" id="tAcidSel">
              <option value="hcl">HCl 0.10 mol dm⁻³ (Asid Monoprotik Kuat / Strong Monoprotic Acid)</option>
              <option value="h2so4">H₂SO₄ 0.10 mol dm⁻³ (Asid Diprotik Kuat / Strong Diprotic Acid)</option>
              <option value="ch3cooh">CH₃COOH 0.10 mol dm⁻³ (Asid Lemah / Weak Acid)</option>
            </select>
          </div>
          <div>
            <small style="color:#94a3b8;"><strong>Penunjuk Asid-Bes <em class="bi-en-inline">Acid-Base Indicator</em></strong></small>
            <select class="select-field" id="tIndSel">
              <option value="phenolphthalein">Fenolftalein / Phenolphthalein (Tak berwarna → Merah jambu / Colourless → Pink)</option>
              <option value="methylorange">Metil Jingga / Methyl Orange (Merah → Jingga → Kuning / Red → Orange → Yellow)</option>
              <option value="universal">Penunjuk Semesta / Universal Indicator (pH 1–14)</option>
            </select>
          </div>
        </div>
        <div class="sim-grid">
          <div class="sim-subpanel stack-sm" style="background:#020617;">
            <svg viewBox="0 0 260 270" style="width:100%;max-height:245px;">
              <rect x="26" y="252" width="208" height="8" rx="3" fill="#64748b"/>
              <rect x="42" y="14" width="8" height="238" rx="3" fill="#94a3b8"/>
              <rect x="48" y="64" width="76" height="6" fill="#94a3b8"/>
              <rect x="122" y="12" width="22" height="114" fill="rgba(56,189,248,0.16)" stroke="#e2e8f0" stroke-width="2"/>
              <rect id="tBurLiq" x="124" y="24" width="18" height="100" fill="#38bdf8"/>
              <rect id="tStop" x="116" y="126" width="34" height="8" rx="3" fill="#ff9900"/>
              <circle id="tDrop" cx="133" cy="144" r="3.8" fill="#38bdf8" opacity="0"/>
              <path d="M120 158 L120 178 L86 244 L180 244 L146 178 L146 158" fill="none" stroke="#e2e8f0" stroke-width="2.5"/>
              <path id="tFlaskLiq" d="M102 214 L164 214 L178 243 L88 243 Z" fill="rgba(226,232,240,0.55)"/>
              <rect x="74" y="245" width="118" height="6" rx="2" fill="#f8fafc"/>
              <text id="tSvgPh" x="133" y="233" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">pH 1.00</text>
            </svg>
            <div class="readout-row">
              <div class="readout-card"><span>NaOH DITAMBAH <em class="bi-en-inline">ADDED</em></span><strong id="tVol">0.0 cm³</strong></div>
              <div class="readout-card"><span>WARNA <em class="bi-en-inline">COLOUR</em></span><strong id="tCol" style="font-size:0.78rem;color:#fff;">Tidak Berwarna <em class="bi-en-inline">Colourless</em></strong></div>
            </div>
            <div class="btn-row">
              <button id="tDropBtn" class="btn btn-lime btn-sm" type="button">+0.1 cm³</button>
              <button id="t1Btn" class="btn btn-brand btn-sm" type="button">+1.0 cm³</button>
              <button id="t5Btn" class="btn btn-pink btn-sm" type="button">+5.0 cm³</button>
              <button id="tResetBtn" class="btn btn-dark btn-sm" type="button">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
            </div>
          </div>
          <div class="stack-sm">
            <canvas id="tChart" width="440" height="205" class="sim-canvas"></canvas>
            <div id="tEq" class="eq-box" style="font-size:0.78rem;"></div>
            <div id="tMsg" class="sim-subpanel" style="font-size:0.82rem;"></div>
          </div>
        </div>
      </div>
    `;

    const acidSel = el.querySelector("#tAcidSel");
    const indSel = el.querySelector("#tIndSel");
    const canvas = el.querySelector("#tChart");
    const ctx = canvas.getContext("2d");
    let vol = 0;
    let pts = [];

    function draw() {
      const a = ACIDS[acidSel.value];
      const maxX = a.equiv > 35 ? 60 : 50;
      const w = canvas.width, h = canvas.height;
      const pad = { l: 38, r: 14, t: 14, b: 28 };
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      for (let p = 0; p <= 14; p += 2) {
        const y = pad.t + ((14 - p) / 14) * (h - pad.t - pad.b);
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
        ctx.fillStyle = "#475569"; ctx.font = "600 9px monospace"; ctx.textAlign = "right";
        ctx.fillText(String(p), pad.l - 5, y + 3);
      }
      const xEq = pad.l + (a.equiv / maxX) * (w - pad.l - pad.r);
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "#ff2e88";
      ctx.beginPath(); ctx.moveTo(xEq, pad.t); ctx.lineTo(xEq, h - pad.b); ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = "#111318"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, h - pad.b); ctx.lineTo(w - pad.r, h - pad.b); ctx.stroke();

      if (pts.length > 0) {
        ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.8;
        ctx.beginPath();
        pts.forEach((pt, i) => {
          const x = pad.l + (pt.v / maxX) * (w - pad.l - pad.r);
          const y = pad.t + ((14 - pt.ph) / 14) * (h - pad.t - pad.b);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }
    }

    function update(dropAnim) {
      const a = ACIDS[acidSel.value];
      const maxX = a.equiv > 35 ? 60 : 50;
      const ph = a.ph(vol);
      const ind = indColor(indSel.value, ph);
      const ratio = Math.min(1, vol / maxX);

      el.querySelector("#tBurLiq").setAttribute("y", (24 + ratio * 92).toFixed(1));
      el.querySelector("#tBurLiq").setAttribute("height", Math.max(4, 100 - ratio * 92).toFixed(1));
      el.querySelector("#tFlaskLiq").setAttribute("fill", ind.fill);
      el.querySelector("#tSvgPh").textContent = `pH ${ph.toFixed(2)}`;
      el.querySelector("#tVol").textContent = `${vol.toFixed(1)} cm³`;
      el.querySelector("#tCol").innerHTML = biInline(ind.label);
      el.querySelector("#tEq").innerHTML = `${escapeRaw(a.eq)} &nbsp;|&nbsp; ${biInline(a.calc)}`;

      const diff = Math.abs(vol - a.equiv);
      el.querySelector("#tMsg").innerHTML =
        diff <= 0.25
          ? `<strong style="color:#c8ff2e;">TAKAT AKHIR DICAPAI (${vol.toFixed(1)} cm³)! <em class="bi-en-inline">END POINT REACHED!</em></strong> Peneutralan lengkap tercapai.<span class="bi-en">Complete neutralisation achieved.</span>`
          : vol > a.equiv + 0.25
          ? `<strong style="color:#fb7185;">Terlebih Titrat! <em class="bi-en-inline">Overtitrated!</em></strong> Melebihi takat akhir (${a.equiv.toFixed(1)} cm³). Cuba guna +0.1 cm³.<span class="bi-en">Exceeded end point (${a.equiv.toFixed(1)} cm³). Try using +0.1 cm³.</span>`
          : `Baki <strong>${(a.equiv - vol).toFixed(1)} cm³</strong> ke takat akhir (${a.equiv.toFixed(1)} cm³).<span class="bi-en">Remaining <strong>${(a.equiv - vol).toFixed(1)} cm³</strong> to end point (${a.equiv.toFixed(1)} cm³).</span>`;

      if (dropAnim) {
        const d = el.querySelector("#tDrop");
        d.setAttribute("opacity", "1");
        let y = 142;
        const f = () => { y += 8; d.setAttribute("cy", String(y)); if (y < 214) requestAnimationFrame(f); else d.setAttribute("opacity", "0"); };
        requestAnimationFrame(f);
      }
      draw();
    }

    function add(dv) {
      const a = ACIDS[acidSel.value];
      const maxX = a.equiv > 35 ? 60 : 50;
      const next = Math.min(maxX, +(vol + dv).toFixed(2));
      const steps = dv >= 1 ? Math.ceil(dv / 0.5) : 1;
      for (let i = 1; i <= steps; i++) {
        const v = +(vol + ((next - vol) * i) / steps).toFixed(2);
        pts.push({ v, ph: a.ph(v) });
      }
      vol = next;
      update(true);
    }

    function reset() {
      vol = 0;
      pts = [{ v: 0, ph: ACIDS[acidSel.value].ph(0) }];
      update(false);
    }

    el.querySelector("#tDropBtn").addEventListener("click", () => add(0.1));
    el.querySelector("#t1Btn").addEventListener("click", () => add(1.0));
    el.querySelector("#t5Btn").addEventListener("click", () => add(5.0));
    el.querySelector("#tResetBtn").addEventListener("click", reset);
    acidSel.addEventListener("change", reset);
    indSel.addEventListener("change", () => update(false));
    reset();
  }

  /* ------------------------------------------------------------------------
     (J) T4 B6: ANALISIS KUALITATIF ION (TABUNG UJI NaOH/NH₃ + PENGESAHAN KATION + ANION + pH)
     ------------------------------------------------------------------------ */
  function mountSaltSim(el) {
    const CATIONS = [
      {
        id: "Cu2+", sym: "Cu²⁺", name: "Kuprum(II)§§Copper(II)", sol: "rgba(56,189,248,0.65)", ppt: "#2563eb",
        naohL: { p: true, txt: "Mendakan biru terbentuk.§§Blue precipitate formed.", eq: "Cu²⁺(ak) + 2OH⁻(ak) → Cu(OH)₂(p)" },
        naohE: { p: true, txt: "Mendakan biru TIDAK larut dalam larutan NaOH berlebihan.§§Blue precipitate DOES NOT dissolve in excess NaOH solution.", eq: "Tidak larut dalam NaOH berlebihan§§Insoluble in excess NaOH" },
        nh3L: { p: true, txt: "Mendakan biru terbentuk.§§Blue precipitate formed.", eq: "Cu²⁺(ak) + 2OH⁻(ak) → Cu(OH)₂(p)" },
        nh3E: { p: false, col: "rgba(29,78,216,0.92)", txt: "Mendakan biru LARUT dalam larutan NH₃ berlebihan menghasilkan larutan BIRU TUA!§§Blue precipitate DISSOLVES in excess NH₃ solution forming a DARK BLUE solution!", eq: "Cu(OH)₂(p) + 4NH₃(ak) → [Cu(NH₃)₄]²⁺(ak) + 2OH⁻(ak)" },
        nessler: { p: false, txt: "Tiada mendakan perang terbentuk (bukan ion NH₄⁺).§§No brown precipitate formed (not NH₄⁺ ion).", eq: "Tiada pengesahan positif dengan Reagen Nessler§§No positive confirmation with Nessler's Reagent" },
        k3: { p: false, txt: "Tiada mendakan biru tua terbentuk (bukan ion Fe²⁺).§§No dark blue precipitate formed (not Fe²⁺ ion).", eq: "Tiada pengesahan positif dengan K₃[Fe(CN)₆]§§No positive confirmation with K₃[Fe(CN)₆]" },
        k4: { p: true, pptCol: "#7c2d12", txt: "Mendakan perang kemerahan (bukan mendakan biru tua seperti Fe³⁺).§§Reddish-brown precipitate (not dark blue precipitate like Fe³⁺).", eq: "Pengesahan utama Cu²⁺ ialah larutan biru tua dengan NH₃ berlebihan§§Main confirmation of Cu²⁺ is dark blue solution with excess NH₃" },
        kscn: { p: false, txt: "Tiada larutan merah darah terbentuk (bukan ion Fe³⁺).§§No blood-red solution formed (not Fe³⁺ ion).", eq: "Tiada pengesahan positif dengan KSCN§§No positive confirmation with KSCN" },
        ki: { p: true, pptCol: "#e2e8f0", col: "rgba(180,83,9,0.55)", txt: "Larutan perang I₂ dan mendakan putih CuI (bukan mendakan kuning PbI₂).§§Brown I₂ solution and white CuI precipitate (not yellow PbI₂ precipitate).", eq: "2Cu²⁺ + 4I⁻ → 2CuI(p) + I₂(ak)" }
      },
      {
        id: "Fe2+", sym: "Fe²⁺", name: "Ferum(II)§§Iron(II)", sol: "rgba(187,247,208,0.65)", ppt: "#4d7c0f",
        naohL: { p: true, txt: "Mendakan hijau kotor terbentuk.§§Dirty green precipitate formed.", eq: "Fe²⁺(ak) + 2OH⁻(ak) → Fe(OH)₂(p)" },
        naohE: { p: true, txt: "Mendakan hijau kotor TIDAK larut dalam NaOH berlebihan.§§Dirty green precipitate DOES NOT dissolve in excess NaOH.", eq: "Tidak larut dalam NaOH berlebihan§§Insoluble in excess NaOH" },
        nh3L: { p: true, txt: "Mendakan hijau kotor terbentuk.§§Dirty green precipitate formed.", eq: "Fe²⁺(ak) + 2OH⁻(ak) → Fe(OH)₂(p)" },
        nh3E: { p: true, txt: "Mendakan hijau kotor TIDAK larut dalam NH₃ berlebihan.§§Dirty green precipitate DOES NOT dissolve in excess NH₃.", eq: "Tidak larut dalam NH₃ berlebihan§§Insoluble in excess NH₃" },
        nessler: { p: false, txt: "Tiada mendakan perang terbentuk (bukan ion NH₄⁺).§§No brown precipitate formed (not NH₄⁺ ion).", eq: "Tiada tindak balas positif dengan Reagen Nessler§§No positive reaction with Nessler's Reagent" },
        k3: { p: true, pptCol: "#1e3a8a", col: "rgba(30,58,138,0.75)", txt: "MENDAKAN BIRU TUA terbentuk! Mengesahkan kehadiran ion Fe²⁺.§§DARK BLUE PRECIPITATE formed! Confirms the presence of Fe²⁺ ion.", eq: "Ujian Pengesahan Fe²⁺: + K₃[Fe(CN)₆] → Mendakan biru tua§§Fe²⁺ Confirmatory Test: + K₃[Fe(CN)₆] → Dark blue precipitate" },
        k4: { p: true, pptCol: "#60a5fa", col: "rgba(147,197,253,0.55)", txt: "Mendakan biru muda terbentuk (berbeza dengan biru tua bagi Fe³⁺).§§Light blue precipitate formed (unlike dark blue for Fe³⁺).", eq: "Fe²⁺ + K₄[Fe(CN)₆] → Mendakan biru muda§§Fe²⁺ + K₄[Fe(CN)₆] → Light blue precipitate" },
        kscn: { p: false, col: "rgba(254,202,202,0.45)", txt: "Larutan merah pucat / tiada perubahan ketara (bukan merah darah seperti Fe³⁺).§§Pale red solution / no significant change (not blood-red like Fe³⁺).", eq: "Tiada larutan merah darah (mengesahkan bukan Fe³⁺)§§No blood-red solution (confirms not Fe³⁺)" },
        ki: { p: false, txt: "Tiada mendakan kuning terbentuk (bukan ion Pb²⁺).§§No yellow precipitate formed (not Pb²⁺ ion).", eq: "Tiada mendakan dengan larutan KI§§No precipitate with KI solution" }
      },
      {
        id: "Fe3+", sym: "Fe³⁺", name: "Ferum(III)§§Iron(III)", sol: "rgba(253,224,71,0.55)", ppt: "#9a3412",
        naohL: { p: true, txt: "Mendakan perang terbentuk.§§Brown precipitate formed.", eq: "Fe³⁺(ak) + 3OH⁻(ak) → Fe(OH)₃(p)" },
        naohE: { p: true, txt: "Mendakan perang TIDAK larut dalam NaOH berlebihan.§§Brown precipitate DOES NOT dissolve in excess NaOH.", eq: "Tidak larut dalam NaOH berlebihan§§Insoluble in excess NaOH" },
        nh3L: { p: true, txt: "Mendakan perang terbentuk.§§Brown precipitate formed.", eq: "Fe³⁺(ak) + 3OH⁻(ak) → Fe(OH)₃(p)" },
        nh3E: { p: true, txt: "Mendakan perang TIDAK larut dalam NH₃ berlebihan.§§Brown precipitate DOES NOT dissolve in excess NH₃.", eq: "Tidak larut dalam NH₃ berlebihan§§Insoluble in excess NH₃" },
        nessler: { p: false, txt: "Tiada mendakan perang khas NH₄⁺ terbentuk.§§No characteristic brown precipitate of NH₄⁺ formed.", eq: "Tiada tindak balas positif dengan Reagen Nessler§§No positive reaction with Nessler's Reagent" },
        k3: { p: false, col: "rgba(101,163,13,0.65)", txt: "Larutan perang kehijauan terbentuk (tiada mendakan biru tua — bukan Fe²⁺).§§Greenish-brown solution formed (no dark blue precipitate — not Fe²⁺).", eq: "Fe³⁺ + K₃[Fe(CN)₆] → Larutan perang kehijauan§§Fe³⁺ + K₃[Fe(CN)₆] → Greenish-brown solution" },
        k4: { p: true, pptCol: "#1e3a8a", col: "rgba(30,58,138,0.8)", txt: "MENDAKAN BIRU TUA terbentuk! Mengesahkan kehadiran ion Fe³⁺.§§DARK BLUE PRECIPITATE formed! Confirms the presence of Fe³⁺ ion.", eq: "Ujian Pengesahan Fe³⁺: + K₄[Fe(CN)₆] → Mendakan biru tua§§Fe³⁺ Confirmatory Test: + K₄[Fe(CN)₆] → Dark blue precipitate" },
        kscn: { p: false, col: "rgba(185,28,28,0.92)", txt: "LARUTAN MERAH DARAH terbentuk! Mengesahkan kehadiran ion Fe³⁺.§§BLOOD-RED SOLUTION formed! Confirms the presence of Fe³⁺ ion.", eq: "Ujian Pengesahan Fe³⁺: Fe³⁺(ak) + SCN⁻(ak) → [Fe(SCN)]²⁺(ak) (merah darah / blood-red)" },
        ki: { p: false, col: "rgba(180,83,9,0.65)", txt: "Larutan bertukar perang (I₂ terbentuk), tiada mendakan kuning PbI₂.§§Solution turns brown (I₂ formed), no yellow PbI₂ precipitate.", eq: "2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂(ak)" }
      },
      {
        id: "Zn2+", sym: "Zn²⁺", name: "Zink§§Zinc", sol: "rgba(226,232,240,0.45)", ppt: "#ffffff",
        naohL: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Zn²⁺(ak) + 2OH⁻(ak) → Zn(OH)₂(p)" },
        naohE: { p: false, col: "rgba(226,232,240,0.45)", txt: "Mendakan putih LARUT dalam NaOH berlebihan membentuk larutan tidak berwarna.§§White precipitate DISSOLVES in excess NaOH forming a colourless solution.", eq: "Zn(OH)₂(p) + 2OH⁻(ak) → [Zn(OH)₄]²⁻(ak)" },
        nh3L: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Zn²⁺(ak) + 2OH⁻(ak) → Zn(OH)₂(p)" },
        nh3E: { p: false, col: "rgba(226,232,240,0.45)", txt: "Mendakan putih LARUT dalam NH₃ berlebihan membentuk larutan tidak berwarna (Unik bagi Zn²⁺!).§§White precipitate DISSOLVES in excess NH₃ forming a colourless solution (Unique to Zn²⁺!).", eq: "Zn(OH)₂(p) + 4NH₃(ak) → [Zn(NH₃)₄]²⁺(ak) + 2OH⁻(ak)" },
        nessler: { p: false, txt: "Tiada perubahan diperhatikan (bukan ion NH₄⁺).§§No change observed (not NH₄⁺ ion).", eq: "Tiada tindak balas positif dengan Reagen Nessler§§No positive reaction with Nessler's Reagent" },
        k3: { p: false, txt: "Tiada mendakan biru tua terbentuk (bukan ion Fe²⁺).§§No dark blue precipitate formed (not Fe²⁺ ion).", eq: "Tiada tindak balas positif dengan K₃[Fe(CN)₆]§§No positive reaction with K₃[Fe(CN)₆]" },
        k4: { p: false, txt: "Tiada mendakan biru tua terbentuk (bukan ion Fe³⁺).§§No dark blue precipitate formed (not Fe³⁺ ion).", eq: "Tiada tindak balas positif dengan K₄[Fe(CN)₆]§§No positive reaction with K₄[Fe(CN)₆]" },
        kscn: { p: false, txt: "Tiada larutan merah darah terbentuk (bukan ion Fe³⁺).§§No blood-red solution formed (not Fe³⁺ ion).", eq: "Tiada tindak balas positif dengan KSCN§§No positive reaction with KSCN" },
        ki: { p: false, txt: "Tiada perubahan / tiada mendakan kuning terbentuk (bukan ion Pb²⁺).§§No change / no yellow precipitate formed (not Pb²⁺ ion).", eq: "Tiada mendakan dengan larutan KI§§No precipitate with KI solution" }
      },
      {
        id: "Al3+", sym: "Al³⁺", name: "Aluminium§§Aluminium", sol: "rgba(226,232,240,0.45)", ppt: "#ffffff",
        naohL: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Al³⁺(ak) + 3OH⁻(ak) → Al(OH)₃(p)" },
        naohE: { p: false, col: "rgba(226,232,240,0.45)", txt: "Mendakan putih LARUT dalam NaOH berlebihan membentuk larutan tidak berwarna.§§White precipitate DISSOLVES in excess NaOH forming a colourless solution.", eq: "Al(OH)₃(p) + OH⁻(ak) → [Al(OH)₄]⁻(ak)" },
        nh3L: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Al³⁺(ak) + 3OH⁻(ak) → Al(OH)₃(p)" },
        nh3E: { p: true, txt: "Mendakan putih TIDAK larut dalam NH₃ berlebihan (mungkin Al³⁺ atau Pb²⁺ — jalankan ujian + KI!).§§White precipitate DOES NOT dissolve in excess NH₃ (could be Al³⁺ or Pb²⁺ — run + KI test!).", eq: "Tidak larut dalam NH₃ berlebihan (uji + KI untuk bezakan dengan Pb²⁺)§§Insoluble in excess NH₃ (test + KI to distinguish from Pb²⁺)" },
        nessler: { p: false, txt: "Tiada perubahan diperhatikan (bukan ion NH₄⁺).§§No change observed (not NH₄⁺ ion).", eq: "Tiada tindak balas positif dengan Reagen Nessler§§No positive reaction with Nessler's Reagent" },
        k3: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₃[Fe(CN)₆]§§No positive reaction with K₃[Fe(CN)₆]" },
        k4: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₄[Fe(CN)₆]§§No positive reaction with K₄[Fe(CN)₆]" },
        kscn: { p: false, txt: "Tiada larutan merah darah terbentuk.§§No blood-red solution formed.", eq: "Tiada tindak balas positif dengan KSCN§§No positive reaction with KSCN" },
        ki: { p: false, txt: "TIADA perubahan / tiada mendakan kuning terbentuk — membezakan dan mengesahkan ion Al³⁺ (bukan Pb²⁺)!§§NO change / no yellow precipitate formed — distinguishes and confirms Al³⁺ ion (not Pb²⁺)!", eq: "Tiada mendakan kuning dengan KI (mengesahkan Al³⁺, bukan Pb²⁺)§§No yellow precipitate with KI (confirms Al³⁺, not Pb²⁺)" }
      },
      {
        id: "Pb2+", sym: "Pb²⁺", name: "Plumbum(II)§§Lead(II)", sol: "rgba(226,232,240,0.45)", ppt: "#ffffff",
        naohL: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Pb²⁺(ak) + 2OH⁻(ak) → Pb(OH)₂(p)" },
        naohE: { p: false, col: "rgba(226,232,240,0.45)", txt: "Mendakan putih LARUT dalam NaOH berlebihan membentuk larutan tidak berwarna.§§White precipitate DISSOLVES in excess NaOH forming a colourless solution.", eq: "Pb(OH)₂(p) + 2OH⁻(ak) → [Pb(OH)₄]²⁻(ak)" },
        nh3L: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Pb²⁺(ak) + 2OH⁻(ak) → Pb(OH)₂(p)" },
        nh3E: { p: true, txt: "Mendakan putih TIDAK larut dalam NH₃ berlebihan (mungkin Pb²⁺ atau Al³⁺ — jalankan ujian + KI!).§§White precipitate DOES NOT dissolve in excess NH₃ (could be Pb²⁺ or Al³⁺ — run + KI test!).", eq: "Tidak larut dalam NH₃ berlebihan (uji + KI untuk pengesahan Pb²⁺)§§Insoluble in excess NH₃ (test + KI to confirm Pb²⁺)" },
        nessler: { p: false, txt: "Tiada perubahan diperhatikan (bukan ion NH₄⁺).§§No change observed (not NH₄⁺ ion).", eq: "Tiada tindak balas positif dengan Reagen Nessler§§No positive reaction with Nessler's Reagent" },
        k3: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₃[Fe(CN)₆]§§No positive reaction with K₃[Fe(CN)₆]" },
        k4: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₄[Fe(CN)₆]§§No positive reaction with K₄[Fe(CN)₆]" },
        kscn: { p: false, txt: "Tiada larutan merah darah terbentuk.§§No blood-red solution formed.", eq: "Tiada tindak balas positif dengan KSCN§§No positive reaction with KSCN" },
        ki: { p: true, pptCol: "#facc15", col: "rgba(254,240,138,0.4)", txt: "MENDAKAN KUNING PbI₂ terbentuk! Apabila dipanaskan, mendakan larut membentuk larutan tidak berwarna; apabila disejukkan, hablur kuning berkilau terbentuk semula — mengesahkan ion Pb²⁺!§§YELLOW PRECIPITATE PbI₂ formed! When heated, precipitate dissolves into a colourless solution; on cooling, shiny golden-yellow crystals reform — confirms Pb²⁺ ion!", eq: "Ujian Pengesahan Pb²⁺: Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p) (mendakan kuning / yellow precipitate)" }
      },
      {
        id: "Mg2+", sym: "Mg²⁺", name: "Magnesium§§Magnesium", sol: "rgba(226,232,240,0.45)", ppt: "#ffffff",
        naohL: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Mg²⁺(ak) + 2OH⁻(ak) → Mg(OH)₂(p)" },
        naohE: { p: true, txt: "Mendakan putih TIDAK larut dalam NaOH berlebihan.§§White precipitate DOES NOT dissolve in excess NaOH.", eq: "Tidak larut dalam NaOH berlebihan§§Insoluble in excess NaOH" },
        nh3L: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Mg²⁺(ak) + 2OH⁻(ak) → Mg(OH)₂(p)" },
        nh3E: { p: true, txt: "Mendakan putih TIDAK larut dalam NH₃ berlebihan (membezakan Mg²⁺ daripada Ca²⁺!).§§White precipitate DOES NOT dissolve in excess NH₃ (distinguishes Mg²⁺ from Ca²⁺!).", eq: "Tidak larut dalam NH₃ berlebihan§§Insoluble in excess NH₃" },
        nessler: { p: false, txt: "Tiada perubahan diperhatikan (bukan ion NH₄⁺).§§No change observed (not NH₄⁺ ion).", eq: "Tiada tindak balas positif dengan Reagen Nessler§§No positive reaction with Nessler's Reagent" },
        k3: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₃[Fe(CN)₆]§§No positive reaction with K₃[Fe(CN)₆]" },
        k4: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₄[Fe(CN)₆]§§No positive reaction with K₄[Fe(CN)₆]" },
        kscn: { p: false, txt: "Tiada larutan merah darah terbentuk.§§No blood-red solution formed.", eq: "Tiada tindak balas positif dengan KSCN§§No positive reaction with KSCN" },
        ki: { p: false, txt: "Tiada mendakan kuning terbentuk (bukan ion Pb²⁺).§§No yellow precipitate formed (not Pb²⁺ ion).", eq: "Tiada mendakan dengan larutan KI§§No precipitate with KI solution" }
      },
      {
        id: "Ca2+", sym: "Ca²⁺", name: "Kalsium§§Calcium", sol: "rgba(226,232,240,0.45)", ppt: "#ffffff",
        naohL: { p: true, txt: "Mendakan putih terbentuk.§§White precipitate formed.", eq: "Ca²⁺(ak) + 2OH⁻(ak) → Ca(OH)₂(p)" },
        naohE: { p: true, txt: "Mendakan putih TIDAK larut dalam NaOH berlebihan.§§White precipitate DOES NOT dissolve in excess NaOH.", eq: "Tidak larut dalam NaOH berlebihan§§Insoluble in excess NaOH" },
        nh3L: { p: false, txt: "TIADA perubahan diperhatikan dengan larutan NH₃.§§NO change observed with NH₃ solution.", eq: "Tiada mendakan dengan NH₃ (ciri unik Ca²⁺!)§§No precipitate with NH₃ (unique to Ca²⁺!)" },
        nh3E: { p: false, txt: "TIADA perubahan diperhatikan — mengesahkan ion Ca²⁺!§§NO change observed — confirms Ca²⁺ ion!", eq: "Tiada tindak balas pemendakan dengan NH₃§§No precipitation reaction with NH₃" },
        nessler: { p: false, txt: "Tiada perubahan diperhatikan (bukan ion NH₄⁺).§§No change observed (not NH₄⁺ ion).", eq: "Tiada tindak balas positif dengan Reagen Nessler§§No positive reaction with Nessler's Reagent" },
        k3: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₃[Fe(CN)₆]§§No positive reaction with K₃[Fe(CN)₆]" },
        k4: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₄[Fe(CN)₆]§§No positive reaction with K₄[Fe(CN)₆]" },
        kscn: { p: false, txt: "Tiada larutan merah darah terbentuk.§§No blood-red solution formed.", eq: "Tiada tindak balas positif dengan KSCN§§No positive reaction with KSCN" },
        ki: { p: false, txt: "Tiada mendakan kuning terbentuk (bukan ion Pb²⁺).§§No yellow precipitate formed (not Pb²⁺ ion).", eq: "Tiada mendakan dengan larutan KI§§No precipitate with KI solution" }
      },
      {
        id: "NH4+", sym: "NH₄⁺", name: "Ammonium§§Ammonium", sol: "rgba(226,232,240,0.45)", ppt: "#92400e",
        naohL: { p: false, txt: "TIADA mendakan terbentuk. Apabila dipanaskan, gas ammonia (NH₃) berbau sengit dibebaskan dan menukarkan kertas litmus merah lembap kepada BIRU!§§NO precipitate formed. When heated, pungent ammonia gas (NH₃) is released and turns moist red litmus paper BLUE!", eq: "NH₄⁺(ak) + OH⁻(ak) —(panas / heat)→ NH₃(g) + H₂O(ce)" },
        naohE: { p: false, txt: "TIADA mendakan terbentuk (panaskan untuk membebaskan gas NH₃ yang menukarkan kertas litmus merah lembap kepada biru).§§NO precipitate formed (heat to release NH₃ gas which turns moist red litmus paper blue).", eq: "NH₄⁺(ak) + OH⁻(ak) —(panas / heat)→ NH₃(g) + H₂O(ce)" },
        nh3L: { p: false, txt: "TIADA perubahan diperhatikan dengan larutan NH₃.§§NO change observed with NH₃ solution.", eq: "Tiada mendakan terbentuk§§No precipitate formed" },
        nh3E: { p: false, txt: "TIADA perubahan diperhatikan — jalankan Ujian Pengesahan Reagen Nessler!§§NO change observed — carry out Nessler's Reagent Confirmatory Test!", eq: "Gunakan Reagen Nessler untuk pengesahan NH₄⁺§§Use Nessler's Reagent to confirm NH₄⁺" },
        nessler: { p: true, pptCol: "#92400e", col: "rgba(180,83,9,0.5)", txt: "MENDAKAN PERANG terbentuk! Mengesahkan kehadiran ion ammonium (NH₄⁺).§§BROWN PRECIPITATE formed! Confirms the presence of ammonium ion (NH₄⁺).", eq: "Ujian Pengesahan NH₄⁺: + Reagen Nessler → Mendakan perang§§NH₄⁺ Confirmatory Test: + Nessler's Reagent → Brown precipitate" },
        k3: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₃[Fe(CN)₆]§§No positive reaction with K₃[Fe(CN)₆]" },
        k4: { p: false, txt: "Tiada mendakan biru tua terbentuk.§§No dark blue precipitate formed.", eq: "Tiada tindak balas positif dengan K₄[Fe(CN)₆]§§No positive reaction with K₄[Fe(CN)₆]" },
        kscn: { p: false, txt: "Tiada larutan merah darah terbentuk.§§No blood-red solution formed.", eq: "Tiada tindak balas positif dengan KSCN§§No positive reaction with KSCN" },
        ki: { p: false, txt: "Tiada mendakan kuning terbentuk.§§No yellow precipitate formed.", eq: "Tiada mendakan dengan larutan KI§§No precipitate with KI solution" }
      }
    ];

    const CATION_CONFIRM_REF = {
      "NH₄⁺ (Ion Ammonium / Ammonium Ion)": "Kaedah 1: Tambah beberapa titik Reagen Nessler → Mendakan PERANG terbentuk.  |  Kaedah 2: Tambah NaOH(ak) & panaskan → Gas NH₃ berbau sengit menukarkan kertas litmus merah lembap kepada BIRU.§§Method 1: Add a few drops of Nessler's Reagent → BROWN precipitate forms.  |  Method 2: Add NaOH(aq) & heat → Pungent NH₃ gas turns moist red litmus paper BLUE.",
      "Fe²⁺ (Ion Ferum(II) / Iron(II) Ion)": "Tambah larutan kalium heksasianoferat(III), K₃[Fe(CN)₆] → Mendakan BIRU TUA terbentuk.  |  (Dengan K₄[Fe(CN)₆] → mendakan biru muda).§§Add potassium hexacyanoferrate(III) solution, K₃[Fe(CN)₆] → DARK BLUE precipitate forms.  |  (With K₄[Fe(CN)₆] → light blue precipitate).",
      "Fe³⁺ (Ion Ferum(III) / Iron(III) Ion)": "Kaedah 1: Tambah larutan kalium heksasianoferat(II), K₄[Fe(CN)₆] → Mendakan BIRU TUA terbentuk.  |  Kaedah 2: Tambah larutan kalium tiosianat, KSCN → Larutan MERAH DARAH terbentuk.§§Method 1: Add potassium hexacyanoferrate(II) solution, K₄[Fe(CN)₆] → DARK BLUE precipitate forms.  |  Method 2: Add potassium thiocyanate solution, KSCN → BLOOD-RED solution forms.",
      "Pb²⁺ (Ion Plumbum(II) / Lead(II) Ion)": "Tambah larutan kalium iodida, KI → Mendakan KUNING PbI₂ terbentuk (larut apabila dipanaskan dalam air dan membentuk hablur kuning berkilau apabila disejukkan semula).  |  (Membezakan Pb²⁺ daripada Al³⁺ yang tiada perubahan dengan KI).§§Add potassium iodide solution, KI → YELLOW PbI₂ precipitate forms (dissolves when heated in water and forms shiny yellow crystals on cooling).  |  (Distinguishes Pb²⁺ from Al³⁺ which shows no change with KI)."
    };

    const ANIONS = [
      {
        id: "CO3", sym: "CO₃²⁻", name: "Ion Karbonat§§Carbonate Ion", short: "Karbonat / Carbonate",
        acidLime: { state: "co2", txt: "Pembuakan gas tidak berwarna berlaku. Apabila disalurkan ke dalam air kapur, air kapur bertukar KERUH! Mengesahkan ion CO₃²⁻.§§Effervescence of colourless gas occurs. When passed into limewater, limewater turns CLOUDY! Confirms CO₃²⁻ ion.", eq: "CO₃²⁻(ak) + 2H⁺(ak) → H₂O(ce) + CO₂(g)  |  CO₂ + Ca(OH)₂ → CaCO₃(p) + H₂O" },
        agno3: { state: "fizz", txt: "Pembuakan gas berlaku apabila HNO₃ cair ditambah (menyingkirkan CO₃²⁻), kemudian TIADA mendakan putih AgCl terbentuk apabila AgNO₃ ditambah.§§Effervescence occurs when dilute HNO₃ is added (removes CO₃²⁻), then NO white AgCl precipitate forms when AgNO₃ is added.", eq: "HNO₃ cair menyingkirkan CO₃²⁻ supaya tiada mendakan palsu Ag₂CO₃§§Dilute HNO₃ removes CO₃²⁻ so no false Ag₂CO₃ precipitate forms" },
        bacl2: { state: "fizz", txt: "Pembuakan gas berlaku apabila HCl cair ditambah (menyingkirkan CO₃²⁻), kemudian TIADA mendakan putih BaSO₄ terbentuk apabila BaCl₂ ditambah.§§Effervescence occurs when dilute HCl is added (removes CO₃²⁻), then NO white BaSO₄ precipitate forms when BaCl₂ is added.", eq: "HCl cair menyingkirkan CO₃²⁻ supaya tiada mendakan palsu BaCO₃§§Dilute HCl removes CO₃²⁻ so no false BaCO₃ precipitate forms" },
        ring: { state: "fizz", txt: "Pembuakan gas berlaku dengan H₂SO₄ cair; TIADA cincin perang terbentuk.§§Effervescence occurs with dilute H₂SO₄; NO brown ring formed.", eq: "Tiada cincin perang (bukan ion NO₃⁻)§§No brown ring (not NO₃⁻ ion)" }
      },
      {
        id: "Cl", sym: "Cl⁻", name: "Ion Klorida§§Chloride Ion", short: "Klorida / Chloride",
        acidLime: { state: "none", txt: "TIADA pembuakan gas berlaku dan air kapur kekal jernih (bukan ion CO₃²⁻).§§NO effervescence occurs and limewater remains clear (not CO₃²⁻ ion).", eq: "Tiada tindak balas dengan asid cair§§No reaction with dilute acid" },
        agno3: { state: "whitePpt", txt: "MENDAKAN PUTIH (AgCl) terbentuk serta-merta! Mengesahkan kehadiran ion klorida (Cl⁻).§§WHITE PRECIPITATE (AgCl) forms immediately! Confirms the presence of chloride ion (Cl⁻).", eq: "Ag⁺(ak) + Cl⁻(ak) → AgCl(p) (mendakan putih / white precipitate)" },
        bacl2: { state: "none", txt: "TIADA mendakan terbentuk (larutan kekal tidak berwarna — bukan ion SO₄²⁻).§§NO precipitate formed (solution remains colourless — not SO₄²⁻ ion).", eq: "Tiada mendakan dengan BaCl₂§§No precipitate with BaCl₂" },
        ring: { state: "none", txt: "TIADA cincin perang terbentuk (bukan ion NO₃⁻).§§NO brown ring formed (not NO₃⁻ ion).", eq: "Tiada cincin perang terbentuk§§No brown ring formed" }
      },
      {
        id: "SO4", sym: "SO₄²⁻", name: "Ion Sulfat§§Sulphate Ion", short: "Sulfat / Sulphate",
        acidLime: { state: "none", txt: "TIADA pembuakan gas berlaku dan air kapur kekal jernih (bukan ion CO₃²⁻).§§NO effervescence occurs and limewater remains clear (not CO₃²⁻ ion).", eq: "Tiada tindak balas dengan asid cair§§No reaction with dilute acid" },
        agno3: { state: "none", txt: "TIADA mendakan putih terbentuk (larutan kekal jernih — bukan ion Cl⁻).§§NO white precipitate formed (solution remains clear — not Cl⁻ ion).", eq: "Tiada mendakan dengan AgNO₃§§No precipitate with AgNO₃" },
        bacl2: { state: "whitePpt", txt: "MENDAKAN PUTIH (BaSO₄) terbentuk serta-merta! Mengesahkan kehadiran ion sulfat (SO₄²⁻).§§WHITE PRECIPITATE (BaSO₄) forms immediately! Confirms the presence of sulphate ion (SO₄²⁻).", eq: "Ba²⁺(ak) + SO₄²⁻(ak) → BaSO₄(p) (mendakan putih / white precipitate)" },
        ring: { state: "none", txt: "TIADA cincin perang terbentuk (bukan ion NO₃⁻).§§NO brown ring formed (not NO₃⁻ ion).", eq: "Tiada cincin perang terbentuk§§No brown ring formed" }
      },
      {
        id: "NO3", sym: "NO₃⁻", name: "Ion Nitrat§§Nitrate Ion", short: "Nitrat / Nitrate",
        acidLime: { state: "none", txt: "TIADA pembuakan gas berlaku dan air kapur kekal jernih (bukan ion CO₃²⁻).§§NO effervescence occurs and limewater remains clear (not CO₃²⁻ ion).", eq: "Tiada tindak balas dengan asid cair§§No reaction with dilute acid" },
        agno3: { state: "none", txt: "TIADA mendakan terbentuk (larutan kekal jernih — bukan ion Cl⁻).§§NO precipitate formed (solution remains clear — not Cl⁻ ion).", eq: "Tiada mendakan dengan AgNO₃§§No precipitate with AgNO₃" },
        bacl2: { state: "none", txt: "TIADA mendakan terbentuk (larutan kekal jernih — bukan ion SO₄²⁻).§§NO precipitate formed (solution remains clear — not SO₄²⁻ ion).", eq: "Tiada mendakan dengan BaCl₂§§No precipitate with BaCl₂" },
        ring: { state: "brownRing", txt: "CINCIN PERANG terbentuk pada sempadan antara lapisan larutan FeSO₄ dengan lapisan asid sulfurik pekat! Mengesahkan kehadiran ion nitrat (NO₃⁻).§§BROWN RING forms at the boundary between the FeSO₄ solution layer and concentrated sulphuric acid layer! Confirms the presence of nitrate ion (NO₃⁻).", eq: "Ujian Cincin Perang / Brown Ring Test: NO₃⁻ + FeSO₄ + H₂SO₄ pekat/conc. → [Fe(NO)]²⁺" }
      }
    ];

    let labMode = "cation";
    let active = CATIONS[0];
    let mystery = false;
    let score = 0;

    let activeAni = ANIONS[0];
    let aniMystery = false;
    let aniScore = 0;

    el.innerHTML = `
      <div class="stack-md">
        <div class="sim-dark-stage stack-md">
          <div class="btn-row" style="justify-content:space-between;">
            <div class="btn-row">
              <button id="modeCatTab" class="btn btn-lime btn-sm" type="button">🧪 Makmal Kation (Eksp 6.10 &amp; 6.11) <em class="bi-en-inline">Cation Lab</em></button>
              <button id="modeAniTab" class="btn btn-dark btn-sm" type="button">🧫 Makmal Anion Interaktif (Eksp 6.9) <em class="bi-en-inline">Interactive Anion Lab</em></button>
            </div>
          </div>

          <!-- ==================== PANEL 1: MAKMAL KATION ==================== -->
          <div id="catLabPanel" class="stack-md">
            <div class="card-header" style="margin-bottom:0">
              <span class="hero-pill pill-lime">Tabung Uji Kation (NaOH, NH₃ &amp; Ujian Pengesahan Eksp 6.11) <em class="bi-en-inline">Cation Test Tube &amp; Confirmatory Tests</em></span>
              <button id="cMysBtn" class="btn btn-pink btn-sm" type="button">🎯 Cabaran Kation Misteri <em class="bi-en-inline">Mystery Cation Challenge</em></button>
            </div>
            <div class="sim-grid">
              <div class="sim-subpanel stack-sm" style="background:#020617;">
                <svg viewBox="0 0 220 230" style="width:190px;height:195px;margin:0 auto;display:block;">
                  <rect x="102" y="8" width="16" height="18" rx="8" fill="#ff2e88"/>
                  <path d="M105 25H115V55L112 66H108L105 55Z" fill="#e2e8f0"/>
                  <circle id="cDrop" cx="110" cy="74" r="4" fill="#38bdf8" opacity="0"/>
                  <clipPath id="cClip"><path d="M84 82H136V190C136 204 124 216 110 216C96 216 84 204 84 190Z"/></clipPath>
                  <rect id="cLiq" x="82" y="140" width="56" height="80" fill="rgba(56,189,248,0.65)" clip-path="url(#cClip)"/>
                  <rect id="cPpt" x="82" y="178" width="56" height="42" fill="#2563eb" opacity="0" clip-path="url(#cClip)"/>
                  <path d="M84 80H136V190C136 204.5 124.5 216 110 216C95.5 216 84 204.5 84 190Z" fill="none" stroke="#f8fafc" stroke-width="2.8"/>
                  <rect x="86" y="98" width="48" height="20" rx="4" fill="#fff"/>
                  <text id="cLbl" x="110" y="112" text-anchor="middle" fill="#111318" font-size="11" font-weight="800" font-family="monospace">Cu²⁺</text>
                </svg>
                <small style="color:#94a3b8;font-weight:700;font-size:0.7rem;">1. UJIAN ALKALI (EKSP 6.10) <em class="bi-en-inline">ALKALI TESTS</em>:</small>
                <div class="grid-2">
                  <button id="cNaL" class="btn btn-dark btn-sm" type="button">+ Sedikit NaOH <em class="bi-en-inline">Little</em></button>
                  <button id="cNaE" class="btn btn-lime btn-sm" type="button">+ NaOH Berlebihan <em class="bi-en-inline">Excess</em></button>
                  <button id="cNhL" class="btn btn-dark btn-sm" type="button">+ Sedikit NH₃ <em class="bi-en-inline">Little</em></button>
                  <button id="cNhE" class="btn btn-pink btn-sm" type="button">+ NH₃ Berlebihan <em class="bi-en-inline">Excess</em></button>
                </div>
                <small style="color:#fbbf24;font-weight:700;font-size:0.7rem;margin-top:0.2rem;">2. UJIAN PENGESAHAN KATION (EKSP 6.11) <em class="bi-en-inline">CATION CONFIRMATORY TESTS</em>:</small>
                <div class="grid-2">
                  <button id="cNessler" class="btn btn-dark btn-sm" type="button" title="Ujian pengesahan ion NH₄⁺ / Confirmatory test for NH₄⁺ ion">+ Reagen Nessler <em class="bi-en-inline">Nessler's</em></button>
                  <button id="cKi" class="btn btn-dark btn-sm" type="button" title="Ujian pengesahan ion Pb²⁺ (bezakan dengan Al³⁺) / Confirmatory test for Pb²⁺ ion">+ Larutan KI <em class="bi-en-inline">KI Soln.</em></button>
                  <button id="cK3" class="btn btn-dark btn-sm" type="button" title="Ujian pengesahan ion Fe²⁺ / Confirmatory test for Fe²⁺ ion">+ K₃[Fe(CN)₆]</button>
                  <button id="cK4" class="btn btn-dark btn-sm" type="button" title="Ujian pengesahan ion Fe³⁺ / Confirmatory test for Fe³⁺ ion">+ K₄[Fe(CN)₆]</button>
                </div>
                <div class="grid-2">
                  <button id="cKscn" class="btn btn-dark btn-sm" type="button" title="Ujian pengesahan ion Fe³⁺ / Confirmatory test for Fe³⁺ ion">+ Larutan KSCN <em class="bi-en-inline">KSCN Soln.</em></button>
                  <button id="cWash" class="btn btn-light btn-sm" type="button">🔄 Cuci Tabung Uji <em class="bi-en-inline">Rinse</em></button>
                </div>
              </div>
              <div class="stack-sm">
                <div id="cIonPickWrap" class="stack-sm">
                  <small style="color:#94a3b8;"><strong>Pilih Kation (9 Kation KSSM) <em class="bi-en-inline">Select Cation (9 KSSM Cations)</em>:</strong></small>
                  <div id="cIonGrid" class="ion-grid"></div>
                </div>
                <div id="cMysWrap" class="sim-subpanel stack-sm hidden" style="border-color:#ff2e88;">
                  <div class="card-header" style="margin-bottom:0">
                    <strong style="color:#f472b6;">Teka Ion Misteri X! (Guna NaOH, NH₃ &amp; Ujian Pengesahan) <em class="bi-en-inline">Guess Mystery Ion X!</em></strong>
                    <span id="cMysScore" class="hero-pill pill-lime">Skor <em class="bi-en-inline">Score</em>: 0</span>
                  </div>
                  <div id="cMysGrid" class="ion-grid"></div>
                  <div id="cMysFb" style="font-size:0.82rem;"></div>
                </div>
                <div id="cObs" class="sim-subpanel" style="font-size:0.86rem;"></div>
                <div id="cEq" class="eq-box" style="font-size:0.78rem;">Belum ada tindak balas dijalankan.<span class="bi-en">No reaction carried out yet.</span></div>
              </div>
            </div>
          </div>

          <!-- ==================== PANEL 2: MAKMAL ANION INTERAKTIF ==================== -->
          <div id="aniLabPanel" class="stack-md hidden">
            <div class="card-header" style="margin-bottom:0">
              <span class="hero-pill pill-lime">Makmal Tabung Uji Ujian Pengesahan Anion (Eksp 6.9) <em class="bi-en-inline">Anion Confirmatory Test Lab</em></span>
              <button id="aMysBtn" class="btn btn-pink btn-sm" type="button">🎯 Cabaran Anion Misteri <em class="bi-en-inline">Mystery Anion Challenge</em></button>
            </div>
            <div class="sim-grid">
              <div class="sim-subpanel stack-sm" style="background:#020617;">
                <svg viewBox="0 0 280 226" style="width:100%;max-width:270px;height:200px;margin:0 auto;display:block;">
                  <!-- Pipet / Penitis -->
                  <rect x="78" y="8" width="14" height="16" rx="7" fill="#10b981"/>
                  <path d="M81 24H89V50L86.5 60H83.5L81 50Z" fill="#e2e8f0"/>
                  <circle id="aDrop" cx="85" cy="68" r="3.8" fill="#fbbf24" opacity="0"/>
                  <!-- Tabung Uji Utama -->
                  <clipPath id="aClip"><path d="M58 78H112V186C112 201 100 212 85 212C70 212 58 201 58 186Z"/></clipPath>
                  <rect id="aLiq" x="56" y="132" width="58" height="84" fill="rgba(226,232,240,0.45)" clip-path="url(#aClip)"/>
                  <!-- Lapisan H2SO4 pekat bawah (untuk cincin perang) -->
                  <rect id="aBottomAcid" x="56" y="176" width="58" height="40" fill="rgba(254,243,199,0.55)" opacity="0" clip-path="url(#aClip)"/>
                  <!-- Cincin Perang -->
                  <rect id="aBrownRing" x="56" y="168" width="58" height="11" fill="#78350f" opacity="0" clip-path="url(#aClip)"/>
                  <!-- Mendakan Putih -->
                  <rect id="aPpt" x="56" y="178" width="58" height="38" fill="#ffffff" opacity="0" clip-path="url(#aClip)"/>
                  <!-- Gelembung Pembuakan CO2 -->
                  <g id="aBubbles" opacity="0" fill="#f8fafc">
                    <circle cx="74" cy="176" r="2.6"/><circle cx="88" cy="166" r="3.2"/><circle cx="96" cy="154" r="2.2"/>
                    <circle cx="78" cy="146" r="2.8"/><circle cx="86" cy="138" r="2.4"/><circle cx="92" cy="136" r="2"/>
                  </g>
                  <path d="M58 76H112V186C112 201 100 212 85 212C70 212 58 201 58 186Z" fill="none" stroke="#f8fafc" stroke-width="2.6"/>
                  <rect x="61" y="94" width="48" height="20" rx="4" fill="#fff"/>
                  <text id="aLbl" x="85" y="108" text-anchor="middle" fill="#111318" font-size="10.5" font-weight="800" font-family="monospace">CO₃²⁻</text>

                  <!-- Tiub penghantar + Tabung Uji Air Kapur (kelihatan semasa ujian asid/CO2) -->
                  <g id="aLimeSetup" opacity="0.28">
                    <path d="M100 76 V54 H210 V172" fill="none" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                    <clipPath id="aLimeClip"><path d="M188 106H232V190C232 202 222 212 210 212C198 212 188 202 188 190Z"/></clipPath>
                    <rect id="aLimeLiq" x="186" y="148" width="48" height="68" fill="rgba(226,232,240,0.35)" clip-path="url(#aLimeClip)"/>
                    <path d="M188 104H232V190C232 202 222 212 210 212C198 212 188 202 188 190Z" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
                    <text x="210" y="223" text-anchor="middle" fill="#94a3b8" font-size="7.8" font-weight="700">Air Kapur / Limewater</text>
                  </g>
                </svg>
                <small style="color:#fbbf24;font-weight:700;font-size:0.7rem;">PILIH REAGEN UJIAN ANION (EKSP 6.9) <em class="bi-en-inline">SELECT ANION REAGENT</em>:</small>
                <div class="stack-sm">
                  <button id="aTestAcid" class="btn btn-dark btn-sm" type="button">1. + Asid Cair &amp; Salur ke Air Kapur (Uji CO₃²⁻) <em class="bi-en-inline">Dilute Acid &amp; Limewater</em></button>
                  <button id="aTestAg" class="btn btn-dark btn-sm" type="button">2. + HNO₃ Cair + Larutan AgNO₃ (Uji Cl⁻) <em class="bi-en-inline">Dilute HNO₃ + AgNO₃</em></button>
                  <button id="aTestBa" class="btn btn-dark btn-sm" type="button">3. + HCl Cair + Larutan BaCl₂ (Uji SO₄²⁻) <em class="bi-en-inline">Dilute HCl + BaCl₂</em></button>
                  <button id="aTestRing" class="btn btn-dark btn-sm" type="button">4. + H₂SO₄ Cair + FeSO₄ + H₂SO₄ Pekat (Uji NO₃⁻) <em class="bi-en-inline">Brown Ring Test</em></button>
                  <button id="aWash" class="btn btn-light btn-sm" type="button">🔄 Cuci Tabung Uji Anion <em class="bi-en-inline">Rinse Anion Tube</em></button>
                </div>
              </div>
              <div class="stack-sm">
                <div id="aIonPickWrap" class="stack-sm">
                  <small style="color:#94a3b8;"><strong>Pilih Anion (4 Anion KSSM) <em class="bi-en-inline">Select Anion (4 KSSM Anions)</em>:</strong></small>
                  <div id="aIonGrid" class="ion-grid"></div>
                </div>
                <div id="aMysWrap" class="sim-subpanel stack-sm hidden" style="border-color:#ff2e88;">
                  <div class="card-header" style="margin-bottom:0">
                    <strong style="color:#f472b6;">Teka Anion Misteri Y! <em class="bi-en-inline">Guess Mystery Anion Y!</em></strong>
                    <span id="aMysScore" class="hero-pill pill-lime">Skor <em class="bi-en-inline">Score</em>: 0</span>
                  </div>
                  <div id="aMysGrid" class="ion-grid"></div>
                  <div id="aMysFb" style="font-size:0.82rem;"></div>
                </div>
                <div id="aObs" class="sim-subpanel" style="font-size:0.86rem;"></div>
                <div id="aEq" class="eq-box" style="font-size:0.78rem;">Belum ada ujian anion dijalankan.<span class="bi-en">No anion test carried out yet.</span></div>
                <div class="sim-subpanel" style="font-size:0.78rem;color:#cbd5e1;border-color:#334155;">
                  <strong style="color:#fbbf24;">💡 Tip Skema SPM (Mengapa Asid Cair Ditambah Dahulu?) <em class="bi-en-inline">SPM Scheme Tip (Why Add Dilute Acid First?)</em>:</strong><br/>
                  Asid nitrik cair (sebelum AgNO₃) dan asid hidroklorik cair (sebelum BaCl₂) ditambah terlebih dahulu untuk <strong>menyingkirkan sebarang ion karbonat (CO₃²⁻)</strong> supaya tidak membentuk mendakan putih palsu Ag₂CO₃ atau BaCO₃.
                  <span class="bi-en">Dilute nitric acid (before AgNO₃) and dilute hydrochloric acid (before BaCl₂) are added first to <strong>remove any carbonate ions (CO₃²⁻)</strong> so that false white precipitates of Ag₂CO₃ or BaCO₃ do not form.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid-3">
          <div class="info-tile stack-sm">
            <strong class="label">Rujukan Pengesahan Kation (Eksp 6.11) <em class="bi-en-inline">Cation Confirmation Reference</em></strong>
            <select id="catConfSel" class="select-field">${Object.keys(CATION_CONFIRM_REF).map((k) => `<option value="${k}">${k}</option>`).join("")}</select>
            <div id="catConfOut" class="eq-box" style="font-size:0.8rem;"></div>
          </div>
          <div class="info-tile stack-sm">
            <strong class="label">Rujukan Pengesahan Anion (Eksp 6.9) <em class="bi-en-inline">Anion Confirmation Reference</em></strong>
            <select id="aniQuickSel" class="select-field">${ANIONS.map((a) => `<option value="${a.id}">${a.sym} (${biPlain(a.name)})</option>`).join("")}</select>
            <div id="aniQuickOut" class="eq-box" style="font-size:0.8rem;"></div>
          </div>
          <div class="info-tile stack-sm">
            <strong class="label">Kalkulator pH Asid / Alkali Kuat <em class="bi-en-inline">Strong Acid / Alkali pH Calculator</em></strong>
            <div class="btn-row">
              <select id="phType" class="select-field" style="flex:1;">
                <option value="acid">Asid Kuat / Strong Acid (H⁺)</option>
                <option value="alkali">Alkali Kuat / Strong Alkali (OH⁻)</option>
              </select>
              <input id="phConc" type="number" step="0.001" value="0.1" min="0.00001" max="1" class="input-field" style="width:105px;" />
            </div>
            <div id="phOut" class="eq-box" style="font-size:0.82rem;"></div>
          </div>
        </div>
      </div>
    `;

    // Tab switcher Kation vs Anion
    function setLabMode(m) {
      labMode = m;
      el.querySelector("#catLabPanel").classList.toggle("hidden", m !== "cation");
      el.querySelector("#aniLabPanel").classList.toggle("hidden", m !== "anion");
      el.querySelector("#modeCatTab").className = `btn btn-sm ${m === "cation" ? "btn-lime" : "btn-dark"}`;
      el.querySelector("#modeAniTab").className = `btn btn-sm ${m === "anion" ? "btn-lime" : "btn-dark"}`;
    }
    el.querySelector("#modeCatTab").addEventListener("click", () => setLabMode("cation"));
    el.querySelector("#modeAniTab").addEventListener("click", () => setLabMode("anion"));

    function redactMysteryText(str, isAnion) {
      const cleanPart = (s) => isAnion
        ? s.replace(/\s*Mengesahkan[^!.]+|\s*Confirms[^!.]+/gi, "")
           .replace(/\s*\((bukan|not|AgCl|BaSO₄|menyingkirkan|removes)[^)]*\)/gi, "")
           .replace(/CO₃²⁻|Cl⁻|SO₄²⁻|NO₃⁻|AgCl|BaSO₄/g, "ion")
        : s.replace(/\s*—\s*(mengesahkan|confirms)[^!.]+/gi, "")
           .replace(/\s*\((mengesahkan|confirms|Unik bagi|Unique to|membezakan|distinguishes|mungkin|could be|bukan|not)[^)]*\)/gi, "")
           .replace(/PbI₂|CuI|I₂|NH₃|NH₄⁺|Fe²⁺|Fe³⁺|Pb²⁺|Al³⁺|Zn²⁺|Ca²⁺|Mg²⁺|Cu²⁺/g, "bahan/substance");
      return String(str ?? "").split("§§").map(cleanPart).join("§§");
    }

    // --- KATION LOGIC ---
    function wash() {
      el.querySelector("#cLiq").setAttribute("fill", active.sol);
      el.querySelector("#cLiq").setAttribute("y", "140");
      el.querySelector("#cPpt").setAttribute("opacity", "0");
      el.querySelector("#cLbl").textContent = mystery ? "Ion X?" : active.sym;
      el.querySelector("#cObs").innerHTML = mystery
        ? "Uji <strong>Ion Misteri X</strong> dengan NaOH, NH₃ dan reagen <strong>Ujian Pengesahan Kation</strong> (Nessler, KI, K₃[Fe(CN)₆], K₄[Fe(CN)₆], KSCN), kemudian teka identitinya!<span class=\"bi-en\">Test <strong>Mystery Ion X</strong> with NaOH, NH₃ and <strong>Cation Confirmatory Test</strong> reagents, then guess its identity!</span>"
        : `Larutan ion <strong>${active.sym} (${biInline(active.name)})</strong> sedia diuji. Gunakan butang alkali (NaOH/NH₃) atau butang <strong>Ujian Pengesahan Kation</strong>.<span class="bi-en">Solution of <strong>${active.sym}</strong> ion is ready to test. Use the alkali (NaOH/NH₃) or <strong>Cation Confirmatory Test</strong> buttons.</span>`;
      el.querySelector("#cEq").innerHTML = `Belum ada tindak balas dijalankan.<span class="bi-en">No reaction carried out yet.</span>`;
    }

    function test(key) {
      const r = active[key];
      if (!r) return;
      const d = el.querySelector("#cDrop");
      d.setAttribute("opacity", "1");
      let y = 74;
      const step = () => { y += 9; d.setAttribute("cy", String(y)); if (y < 145) requestAnimationFrame(step); else d.setAttribute("opacity", "0"); };
      requestAnimationFrame(step);

      el.querySelector("#cLiq").setAttribute("y", key.endsWith("E") ? "118" : "130");
      if (r.p) {
        el.querySelector("#cPpt").setAttribute("fill", r.pptCol || active.ppt);
        el.querySelector("#cPpt").setAttribute("opacity", "1");
        el.querySelector("#cLiq").setAttribute("fill", r.col || active.sol);
      } else {
        el.querySelector("#cPpt").setAttribute("opacity", "0");
        el.querySelector("#cLiq").setAttribute("fill", r.col || active.sol);
      }
      const obsTxt = mystery ? redactMysteryText(r.txt, false) : r.txt;
      el.querySelector("#cObs").innerHTML = `<strong>Pemerhatian <em class="bi-en-inline">Observation</em>:</strong> ${escapeHtml(obsTxt)}`;
      el.querySelector("#cEq").innerHTML = mystery
        ? escapeHtml("(Persamaan & identiti ion disembunyikan dalam Mod Misteri)§§(Equation & ion identity hidden in Mystery Mode)")
        : escapeHtml(r.eq);
    }

    const ionGrid = el.querySelector("#cIonGrid");
    CATIONS.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `ion-chip-btn ${c.id === active.id ? "active" : ""}`;
      b.innerHTML = `${c.sym}<small>${biInline(c.name, true)}</small>`;
      b.addEventListener("click", () => {
        active = c;
        ionGrid.querySelectorAll(".ion-chip-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        wash();
      });
      ionGrid.appendChild(b);
    });

    const mysGrid = el.querySelector("#cMysGrid");
    function nextMystery() {
      active = CATIONS[Math.floor(Math.random() * CATIONS.length)];
      el.querySelector("#cMysFb").innerHTML = "";
      wash();
    }
    CATIONS.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ion-chip-btn";
      b.innerHTML = `${c.sym}<small>${biInline(c.name, true)}</small>`;
      b.addEventListener("click", () => {
        const fb = el.querySelector("#cMysFb");
        if (c.id === active.id) {
          score++;
          el.querySelector("#cMysScore").innerHTML = `Skor <em class="bi-en-inline">Score</em>: ${score}`;
          el.querySelector("#cLbl").textContent = active.sym;
          fb.innerHTML = `<span style="color:#c8ff2e;font-weight:800;">TEPAT! <em class="bi-en-inline">CORRECT!</em> Ion X ialah ${active.sym} (${biInline(active.name)}).</span> <button id="nextMysBtn" class="btn btn-lime btn-sm" type="button" style="margin-left:0.4rem;">Seterusnya <em class="bi-en-inline">Next</em> &rarr;</button>`;
          fb.querySelector("#nextMysBtn").addEventListener("click", nextMystery);
        } else {
          fb.innerHTML = `<span style="color:#fb7185;font-weight:700;">Belum tepat — gunakan NaOH, NH₃ dan reagen Ujian Pengesahan Kation!<span class="bi-en">Not quite right — use NaOH, NH₃ and Cation Confirmatory Test reagents!</span></span>`;
        }
      });
      mysGrid.appendChild(b);
    });

    el.querySelector("#cMysBtn").addEventListener("click", (e) => {
      mystery = !mystery;
      el.querySelector("#cIonPickWrap").classList.toggle("hidden", mystery);
      el.querySelector("#cMysWrap").classList.toggle("hidden", !mystery);
      e.currentTarget.innerHTML = mystery
        ? `← Mod Latihan <em class="bi-en-inline">Practice Mode</em>`
        : `🎯 Cabaran Kation Misteri <em class="bi-en-inline">Mystery Cation Challenge</em>`;
      if (mystery) nextMystery(); else { active = CATIONS[0]; wash(); }
    });

    el.querySelector("#cNaL").addEventListener("click", () => test("naohL"));
    el.querySelector("#cNaE").addEventListener("click", () => test("naohE"));
    el.querySelector("#cNhL").addEventListener("click", () => test("nh3L"));
    el.querySelector("#cNhE").addEventListener("click", () => test("nh3E"));
    el.querySelector("#cNessler").addEventListener("click", () => test("nessler"));
    el.querySelector("#cKi").addEventListener("click", () => test("ki"));
    el.querySelector("#cK3").addEventListener("click", () => test("k3"));
    el.querySelector("#cK4").addEventListener("click", () => test("k4"));
    el.querySelector("#cKscn").addEventListener("click", () => test("kscn"));
    el.querySelector("#cWash").addEventListener("click", wash);

    // --- ANION LOGIC ---
    function washAni() {
      el.querySelector("#aLiq").setAttribute("fill", "rgba(226,232,240,0.45)");
      el.querySelector("#aBottomAcid").setAttribute("opacity", "0");
      el.querySelector("#aBrownRing").setAttribute("opacity", "0");
      el.querySelector("#aPpt").setAttribute("opacity", "0");
      el.querySelector("#aBubbles").setAttribute("opacity", "0");
      el.querySelector("#aLimeSetup").setAttribute("opacity", "0.28");
      el.querySelector("#aLimeLiq").setAttribute("fill", "rgba(226,232,240,0.35)");
      el.querySelector("#aLbl").textContent = aniMystery ? "Ion Y?" : activeAni.sym;
      el.querySelector("#aObs").innerHTML = aniMystery
        ? "Uji <strong>Anion Misteri Y</strong> menggunakan 4 reagen di sebelah kiri, kemudian teka identiti anion tersebut!<span class=\"bi-en\">Test <strong>Mystery Anion Y</strong> using the 4 reagents on the left, then guess its identity!</span>"
        : `Larutan mengandungi <strong>${activeAni.sym} (${biInline(activeAni.name)})</strong> sedia diuji. Pilih mana-mana ujian anion di sebelah kiri.<span class="bi-en">Solution containing <strong>${activeAni.sym}</strong> is ready to test. Select any anion test on the left.</span>`;
      el.querySelector("#aEq").innerHTML = `Belum ada ujian anion dijalankan.<span class="bi-en">No anion test carried out yet.</span>`;
    }

    function testAni(key) {
      const r = activeAni[key];
      if (!r) return;
      const d = el.querySelector("#aDrop");
      d.setAttribute("opacity", "1");
      let y = 68;
      const step = () => { y += 9; d.setAttribute("cy", String(y)); if (y < 142) requestAnimationFrame(step); else d.setAttribute("opacity", "0"); };
      requestAnimationFrame(step);

      el.querySelector("#aBottomAcid").setAttribute("opacity", "0");
      el.querySelector("#aBrownRing").setAttribute("opacity", "0");
      el.querySelector("#aPpt").setAttribute("opacity", "0");
      el.querySelector("#aBubbles").setAttribute("opacity", "0");
      el.querySelector("#aLimeSetup").setAttribute("opacity", key === "acidLime" ? "1" : "0.25");
      el.querySelector("#aLimeLiq").setAttribute("fill", "rgba(226,232,240,0.35)");
      el.querySelector("#aLiq").setAttribute("fill", "rgba(226,232,240,0.45)");

      if (r.state === "co2") {
        el.querySelector("#aBubbles").setAttribute("opacity", "1");
        el.querySelector("#aLimeLiq").setAttribute("fill", "rgba(248,250,252,0.92)");
      } else if (r.state === "fizz") {
        el.querySelector("#aBubbles").setAttribute("opacity", "1");
      } else if (r.state === "whitePpt") {
        el.querySelector("#aPpt").setAttribute("opacity", "1");
      } else if (r.state === "brownRing") {
        el.querySelector("#aLiq").setAttribute("fill", "rgba(187,247,208,0.45)");
        el.querySelector("#aBottomAcid").setAttribute("opacity", "1");
        el.querySelector("#aBrownRing").setAttribute("opacity", "1");
      }

      const obsTxt = aniMystery ? redactMysteryText(r.txt, true) : r.txt;
      el.querySelector("#aObs").innerHTML = `<strong>Pemerhatian <em class="bi-en-inline">Observation</em>:</strong> ${escapeHtml(obsTxt)}`;
      el.querySelector("#aEq").innerHTML = aniMystery
        ? escapeHtml("(Persamaan & identiti anion disembunyikan dalam Mod Misteri)§§(Equation & anion identity hidden in Mystery Mode)")
        : escapeHtml(r.eq);
    }

    const aIonGrid = el.querySelector("#aIonGrid");
    ANIONS.forEach((a) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `ion-chip-btn ${a.id === activeAni.id ? "active" : ""}`;
      b.innerHTML = `${a.sym}<small>${escapeRaw(a.short)}</small>`;
      b.addEventListener("click", () => {
        activeAni = a;
        aIonGrid.querySelectorAll(".ion-chip-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        washAni();
      });
      aIonGrid.appendChild(b);
    });

    const aMysGrid = el.querySelector("#aMysGrid");
    function nextAniMystery() {
      activeAni = ANIONS[Math.floor(Math.random() * ANIONS.length)];
      el.querySelector("#aMysFb").innerHTML = "";
      washAni();
    }
    ANIONS.forEach((a) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ion-chip-btn";
      b.innerHTML = `${a.sym}<small>${escapeRaw(a.short)}</small>`;
      b.addEventListener("click", () => {
        const fb = el.querySelector("#aMysFb");
        if (a.id === activeAni.id) {
          aniScore++;
          el.querySelector("#aMysScore").innerHTML = `Skor <em class="bi-en-inline">Score</em>: ${aniScore}`;
          el.querySelector("#aLbl").textContent = activeAni.sym;
          fb.innerHTML = `<span style="color:#c8ff2e;font-weight:800;">TEPAT! <em class="bi-en-inline">CORRECT!</em> Anion Y ialah ${activeAni.sym} (${biInline(activeAni.name)}).</span> <button id="nextAniMysBtn" class="btn btn-lime btn-sm" type="button" style="margin-left:0.4rem;">Seterusnya <em class="bi-en-inline">Next</em> &rarr;</button>`;
          fb.querySelector("#nextAniMysBtn").addEventListener("click", nextAniMystery);
        } else {
          fb.innerHTML = `<span style="color:#fb7185;font-weight:700;">Belum tepat — uji dengan reagen asid/air kapur, AgNO₃, BaCl₂ &amp; ujian cincin perang!<span class="bi-en">Not quite right — test with dilute acid/limewater, AgNO₃, BaCl₂ &amp; brown ring test!</span></span>`;
        }
      });
      aMysGrid.appendChild(b);
    });

    el.querySelector("#aMysBtn").addEventListener("click", (e) => {
      aniMystery = !aniMystery;
      el.querySelector("#aIonPickWrap").classList.toggle("hidden", aniMystery);
      el.querySelector("#aMysWrap").classList.toggle("hidden", !aniMystery);
      e.currentTarget.innerHTML = aniMystery
        ? `← Mod Latihan <em class="bi-en-inline">Practice Mode</em>`
        : `🎯 Cabaran Anion Misteri <em class="bi-en-inline">Mystery Anion Challenge</em>`;
      if (aniMystery) nextAniMystery(); else { activeAni = ANIONS[0]; washAni(); }
    });

    el.querySelector("#aTestAcid").addEventListener("click", () => testAni("acidLime"));
    el.querySelector("#aTestAg").addEventListener("click", () => testAni("agno3"));
    el.querySelector("#aTestBa").addEventListener("click", () => testAni("bacl2"));
    el.querySelector("#aTestRing").addEventListener("click", () => testAni("ring"));
    el.querySelector("#aWash").addEventListener("click", washAni);

    const ANI_REF = {
      CO3: "Tambah asid cair (HCl/HNO₃) → Pembuakan gas CO₂ yang mengeruhkan air kapur.§§Add dilute acid (HCl/HNO₃) → Effervescence of CO₂ gas that turns limewater cloudy.",
      Cl: "Tambah HNO₃ cair + larutan AgNO₃ → Mendakan PUTIH AgCl terbentuk.§§Add dilute HNO₃ + AgNO₃ solution → WHITE AgCl precipitate forms.",
      SO4: "Tambah HCl cair + larutan BaCl₂ → Mendakan PUTIH BaSO₄ terbentuk.§§Add dilute HCl + BaCl₂ solution → WHITE BaSO₄ precipitate forms.",
      NO3: "Tambah H₂SO₄ cair + larutan FeSO₄ + H₂SO₄ pekat perlahan-lahan → CINCIN PERANG terbentuk.§§Add dilute H₂SO₄ + FeSO₄ solution + concentrated H₂SO₄ slowly → BROWN RING forms."
    };

    function updCatConf() { el.querySelector("#catConfOut").innerHTML = escapeHtml(CATION_CONFIRM_REF[el.querySelector("#catConfSel").value]); }
    function updAni() { el.querySelector("#aniQuickOut").innerHTML = escapeHtml(ANI_REF[el.querySelector("#aniQuickSel").value]); }
    function updPh() {
      const t = el.querySelector("#phType").value;
      const c = Math.max(1e-7, parseFloat(el.querySelector("#phConc").value) || 0.1);
      const val = -Math.log10(c);
      el.querySelector("#phOut").textContent = t === "acid" ? `pH = −log(${c}) = ${val.toFixed(2)}` : `pOH = ${val.toFixed(2)}  |  pH = ${(14 - val).toFixed(2)}`;
    }
    el.querySelector("#catConfSel").addEventListener("change", updCatConf);
    el.querySelector("#aniQuickSel").addEventListener("change", updAni);
    el.querySelector("#phType").addEventListener("change", updPh);
    el.querySelector("#phConc").addEventListener("input", updPh);
    wash(); washAni(); updCatConf(); updAni(); updPh();
  }

  /* ------------------------------------------------------------------------
     (K) T4 B7: MAKMAL LENGKAP KADAR TINDAK BALAS (EKSP 7.1–7.4, TANDA 'X', TANGEN & PROFIL Eₐ)
     ------------------------------------------------------------------------ */
  function mountCollisionSim(el) {
    stopCollisionAnimation();
    let activeTab = "collision"; // collision | crossX | energy

    // --- State Tab 1: Perlanggaran & Graf Tangen ---
    let temp = 30, conc = 1.0, sizeMode = "ketulan", catalyst = false;
    let tangentT = 15, showTangent = true;
    let savedExp1 = null;
    let particles = [], bubbles = [], flashes = [];
    let effCount = 0;

    // --- State Tab 2: Makmal Tanda 'X' (Eksp 7.2 & 7.3) ---
    let xConc = 0.20, xTemp = 30;
    let xRunning = false, xElapsed = 0, xTarget = 18;
    let xTimerId = null;
    let xRecords = [];

    // --- State Tab 3: Profil Tenaga (SP 7.4) ---
    let epType = "exo"; // exo | endo
    let epCat = true;

    // --- State Tab 4: Graf Asid Kuat (Berlainan Mol vs Monoprotik & Diprotik) ---
    let expA = { acid: "hcl", m: 0.5, v: 50 };   // Eksp I (default: 50 cm³ HCl 0.5 M)
    let expB = { acid: "h2so4", m: 0.5, v: 50 }; // Eksp II (default: 50 cm³ H₂SO₄ 0.5 M)

    function stopXTimer() {
      if (xTimerId) { clearInterval(xTimerId); xTimerId = null; }
      xRunning = false;
    }

    el.innerHTML = `
      <div class="sim-dark-stage stack-md">
        <div class="btn-row">
          <button id="b7TabCol" class="btn btn-lime btn-sm" type="button">⚗️ Eksp 7.1 &amp; 7.4: Zarah, Graf &amp; Tangen <em class="bi-en-inline">Particles, Graph &amp; Tangent</em></button>
          <button id="b7TabX" class="btn btn-dark btn-sm" type="button">❌ Eksp 7.2 &amp; 7.3: Makmal Tanda 'X' (Na₂S₂O₃) <em class="bi-en-inline">'X' Mark Lab</em></button>
          <button id="b7TabEp" class="btn btn-dark btn-sm" type="button">⚡ SP 7.4: Profil Tenaga &amp; Mangkin (Eₐ) <em class="bi-en-inline">Energy Profile &amp; Catalyst</em></button>
          <button id="b7TabAcid" class="btn btn-dark btn-sm" type="button">📈 Graf Asid Kuat: Mol &amp; Monoprotik/Diprotik <em class="bi-en-inline">Strong Acid Graph</em></button>
        </div>

        <!-- ==================== TAB 1: PERLANGGARAN, DWI-GRAF & TANGEN ==================== -->
        <div id="b7PanelCol" class="stack-md">
          <div class="sim-grid">
            <div class="sim-subpanel stack-sm">
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;"><span>🌡️ Suhu Larutan HCl <em class="bi-en-inline">HCl Temperature</em></span><span id="cTVal" style="color:#c8ff2e;">30 °C</span></div>
                <input id="cT" type="range" min="20" max="70" step="10" value="30" style="width:100%;" />
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;"><span>🧪 Kepekatan Asid HCl (50 cm³) <em class="bi-en-inline">HCl Concentration</em></span><span id="cCVal" style="color:#c8ff2e;">1.0 mol dm⁻³</span></div>
                <input id="cC" type="range" min="0.5" max="2.0" step="0.5" value="1.0" style="width:100%;" />
              </div>
              <div>
                <small style="color:#94a3b8;font-weight:700;display:block;margin-bottom:0.25rem;">🪨 Saiz Pepejal Kalsium Karbonat (CaCO₃ berlebihan) <em class="bi-en-inline">Size of Excess CaCO₃</em>:</small>
                <div class="grid-2">
                  <button data-sz="ketulan" class="btn btn-sm btn-lime c-sz-btn" type="button">Ketulan Besar <em class="bi-en-inline">Large Lumps</em></button>
                  <button data-sz="serbuk" class="btn btn-sm btn-dark c-sz-btn" type="button">Serbuk Halus <em class="bi-en-inline">Fine Powder</em></button>
                </div>
              </div>
              <label style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;font-weight:700;cursor:pointer;padding:0.35rem 0.5rem;background:#0f172a;border-radius:9px;border:1px solid #334155;">
                <span>⚡ Simulasi Kesan Mangkin pada Eₐ <em class="bi-en-inline">Simulate Catalyst Effect on Eₐ</em> <small style="opacity:0.75;">(ilustrasi umum cth. MnO₂ bagi H₂O₂ / CuSO₄ bagi Zn+asid)</small></span>
                <input id="cCat" type="checkbox" style="width:18px;height:18px;" />
              </label>
              <div style="padding-top:0.35rem;border-top:1px dashed #334155;">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;font-weight:700;">
                  <label style="display:flex;align-items:center;gap:0.35rem;cursor:pointer;">
                    <input id="cShowTan" type="checkbox" checked />
                    <span>📐 Garis Tangen pada Masa t <em class="bi-en-inline">Tangent at Time t</em></span>
                  </label>
                  <span id="cTanVal" style="color:#38bdf8;">t = 15 s</span>
                </div>
                <input id="cTanT" type="range" min="5" max="45" step="5" value="15" style="width:100%;" />
              </div>
              <div class="readout-row">
                <div class="readout-card"><span>KADAR PADA MASA t <em class="bi-en-inline">RATE AT t</em></span><strong id="cRateT">—</strong></div>
                <div class="readout-card"><span>KADAR PURATA <em class="bi-en-inline">AVERAGE RATE</em></span><strong id="cRateAvg">—</strong></div>
              </div>
              <div class="btn-row">
                <button id="cSaveExp" class="btn btn-pink btn-sm" style="flex:1;" type="button">📌 Simpan sebagai Eksp I <em class="bi-en-inline">Save as Exp I</em></button>
                <button id="cClrExp" class="btn btn-dark btn-sm" type="button">✕ Padam Eksp I <em class="bi-en-inline">Clear Exp I</em></button>
              </div>
            </div>

            <div class="stack-sm">
              <div style="position:relative;">
                <canvas id="cPartCanvas" width="440" height="172" class="sim-canvas dark"></canvas>
                <span id="cPartBadge" style="position:absolute;top:8px;right:10px;background:rgba(15,23,42,0.85);border:1px solid #334155;color:#c8ff2e;font-family:var(--font-mono);font-size:0.68rem;font-weight:700;padding:0.16rem 0.48rem;border-radius:999px;">Perlanggaran berkesan <em class="bi-en-inline">Effective collisions</em>: 0</span>
              </div>
              <canvas id="cGraphCanvas" width="440" height="196" class="sim-canvas"></canvas>
            </div>
          </div>

          <div id="cTheoryBox" class="sim-subpanel" style="font-size:0.83rem;color:#e2e8f0;line-height:1.6;"></div>
        </div>

        <!-- ==================== TAB 2: MAKMAL TANDA 'X' (EKSP 7.2 & 7.3) ==================== -->
        <div id="b7PanelX" class="stack-md hidden">
          <div class="sim-grid">
            <div class="sim-subpanel stack-sm">
              <strong style="color:#c8ff2e;font-size:0.86rem;">Kawalan Eksperimen Natrium Tiosulfat (Na₂S₂O₃ + H₂SO₄) <em class="bi-en-inline">Sodium Thiosulphate Experiment Controls</em></strong>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;"><span>🧪 Kepekatan Na₂S₂O₃ (Eksp 7.2) <em class="bi-en-inline">Na₂S₂O₃ Concentration</em></span><span id="xCVal" style="color:#c8ff2e;">0.20 mol dm⁻³</span></div>
                <input id="xC" type="range" min="0.04" max="0.20" step="0.04" value="0.20" style="width:100%;" />
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;"><span>🌡️ Suhu Larutan Na₂S₂O₃ (Eksp 7.3) <em class="bi-en-inline">Na₂S₂O₃ Temperature</em></span><span id="xTVal" style="color:#38bdf8;">30 °C</span></div>
                <input id="xT" type="range" min="30" max="50" step="5" value="30" style="width:100%;" />
              </div>
              <div class="readout-row three">
                <div class="readout-card"><span>JAM RANDIK <em class="bi-en-inline">STOPWATCH</em> (t)</span><strong id="xTimeOut">0.0 s</strong></div>
                <div class="readout-card"><span>1 / t (KADAR <em class="bi-en-inline">RATE</em>)</span><strong id="xInvOut">—</strong></div>
                <div class="readout-card"><span>STATUS TANDA 'X' <em class="bi-en-inline">'X' MARK</em></span><strong id="xStatOut" style="font-size:0.82rem;">Jelas <em class="bi-en-inline">Clear</em></strong></div>
              </div>
              <div class="btn-row">
                <button id="xStartBtn" class="btn btn-lime btn-sm" style="flex:1;" type="button">▶ Tuang H₂SO₄ &amp; Mula Jam Randik <em class="bi-en-inline">Pour H₂SO₄ &amp; Start Timer</em></button>
                <button id="xResetBtn" class="btn btn-light btn-sm" type="button">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
              </div>
              <div class="eq-box" style="font-size:0.76rem;">Na₂S₂O₃(ak) + H₂SO₄(ak) → Na₂SO₄(ak) + H₂O(ce) + SO₂(g) + S(p)<br/>Persamaan Ion <em class="bi-en-inline">Ionic Equation</em>: S₂O₃²⁻(ak) + 2H⁺(ak) → S(p) (mendakan kuning / yellow precipitate) + SO₂(g) + H₂O(ce)</div>
            </div>

            <div class="sim-subpanel stack-sm" style="background:#020617;align-items:center;">
              <small style="color:#94a3b8;font-weight:700;">PANDANGAN ATAS KELALANG KON DI ATAS KERTAS BERTANDA 'X' <em class="bi-en-inline">TOP VIEW OF CONICAL FLASK OVER 'X' MARK</em></small>
              <svg viewBox="0 0 240 190" style="width:220px;height:175px;display:block;margin:0 auto;">
                <!-- Kertas putih -->
                <rect x="24" y="14" width="192" height="162" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
                <!-- Tanda X hitam -->
                <g stroke="#0f172a" stroke-width="7" stroke-linecap="round">
                  <line x1="94" y1="68" x2="146" y2="120"/>
                  <line x1="146" y1="68" x2="94" y2="120"/>
                </g>
                <!-- Larutan + Mendakan kuning sulfur yang makin keruh -->
                <circle cx="120" cy="94" r="64" fill="rgba(226,232,240,0.22)" stroke="#38bdf8" stroke-width="3"/>
                <circle id="xSulfurCloud" cx="120" cy="94" r="62" fill="#eab308" opacity="0"/>
                <!-- Mulut kelalang kon (pandangan atas) -->
                <circle cx="120" cy="94" r="22" fill="none" stroke="rgba(148,163,184,0.75)" stroke-width="2" stroke-dasharray="4 3"/>
              </svg>
              <small style="color:#fbbf24;text-align:center;font-size:0.76rem;">Apabila mendakan kuning sulfur (S) cukup banyak, tanda 'X' tidak lagi kelihatan dan jam randik dihentikan.<span class="bi-en">When sufficient yellow sulphur (S) precipitate forms, the 'X' mark is no longer visible and the stopwatch is stopped.</span></small>
            </div>
          </div>

          <div class="sim-subpanel stack-sm">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="color:#93c5fd;font-size:0.84rem;">📊 Jadual Rekod Bacaan Masa (t) &amp; Kadar Tindak Balas (1/t) <em class="bi-en-inline">Time (t) &amp; Rate (1/t) Record Table</em></strong>
              <button id="xClrRecBtn" class="btn btn-dark btn-sm" type="button">Kosongkan Rekod <em class="bi-en-inline">Clear Records</em></button>
            </div>
            <div id="xRecTableWrap" style="font-size:0.8rem;color:#cbd5e1;">Belum ada bacaan direkodkan. Klik <strong>Tuang H₂SO₄ &amp; Mula Jam Randik</strong> pada beberapa kepekatan atau suhu berbeza untuk membandingkan nilai <strong>1/t</strong>!<span class="bi-en">No readings recorded yet. Click <strong>Pour H₂SO₄ &amp; Start Timer</strong> at different concentrations or temperatures to compare <strong>1/t</strong> values!</span></div>
          </div>
        </div>

        <!-- ==================== TAB 3: PROFIL TENAGA & MANGKIN (SP 7.4) ==================== -->
        <div id="b7PanelEp" class="stack-md hidden">
          <div class="btn-row" style="justify-content:space-between;">
            <div class="btn-row">
              <button id="epExoBtn" class="btn btn-lime btn-sm" type="button">🔥 Tindak Balas Eksotermik <em class="bi-en-inline">Exothermic Reaction</em> (ΔH &lt; 0)</button>
              <button id="epEndoBtn" class="btn btn-dark btn-sm" type="button">❄️ Tindak Balas Endotermik <em class="bi-en-inline">Endothermic Reaction</em> (ΔH &gt; 0)</button>
            </div>
            <label style="display:flex;align-items:center;gap:0.45rem;font-size:0.82rem;font-weight:700;cursor:pointer;padding:0.35rem 0.65rem;background:#1e293b;border-radius:10px;border:1px solid #334155;">
              <input id="epCatChk" type="checkbox" checked style="width:17px;height:17px;" />
              <span>⚡ Papar Lintasan Bermangkin (Eₐ') <em class="bi-en-inline">Show Catalysed Pathway</em></span>
            </label>
          </div>
          <div id="epSvgWrap" class="sim-subpanel" style="background:#020617;"></div>
          <div class="grid-2">
            <div id="epExplain" class="sim-subpanel" style="font-size:0.83rem;color:#e2e8f0;line-height:1.6;"></div>
            <div class="sim-subpanel" style="font-size:0.82rem;color:#cbd5e1;line-height:1.58;">
              <strong style="color:#fbbf24;display:block;margin-bottom:0.3rem;">🏭 4 Mangkin Industri Utama dalam KSSM <em class="bi-en-inline">4 Main Industrial Catalysts in KSSM</em>:</strong>
              • <strong>Proses Haber <em class="bi-en-inline">Haber Process</em> (NH₃):</strong> Serbuk ferum / Iron powder (Fe), 450 °C, 200 atm<br/>
              • <strong>Proses Sentuh <em class="bi-en-inline">Contact Process</em> (H₂SO₄):</strong> Vanadium(V) oksida / Vanadium(V) oxide (V₂O₅), 450 °C, 1 atm<br/>
              • <strong>Proses Ostwald <em class="bi-en-inline">Ostwald Process</em> (HNO₃):</strong> Platinum (Pt), 850 °C<br/>
              • <strong>Penghidrogenan Alkena <em class="bi-en-inline">Hydrogenation of Alkenes</em>:</strong> Nikel / Nickel (Ni) / Platinum (Pt), 180 °C
            </div>
          </div>
        </div>

        <!-- ==================== TAB 4: GRAF ASID KUAT (BERLAINAN MOL vs MONOPROTIK & DIPROTIK) ==================== -->
        <div id="b7PanelAcid" class="stack-md hidden">
          <div class="bond-presets">
            <span style="font-size:0.74rem;color:#94a3b8;font-weight:700;">Senario Klasik SPM (Serbuk Zn berlebihan + Asid Kuat) <em class="bi-en-inline">Classic SPM Scenarios (Excess Zn Powder + Strong Acid)</em>:</span>
            <button type="button" data-ap="mono_di_same" class="btn btn-dark btn-sm b7-ap-btn" style="padding:0.26rem 0.55rem;font-size:0.72rem;">1. HCl vs H₂SO₄ (M &amp; V sama <em class="bi-en-inline">same M &amp; V</em>)</button>
            <button type="button" data-ap="mono_di_samev" class="btn btn-dark btn-sm b7-ap-btn" style="padding:0.26rem 0.55rem;font-size:0.72rem;">2. HCl vs H₂SO₄ (Vₘₐₖₛ sama <em class="bi-en-inline">same Vₘₐₓ</em>)</button>
            <button type="button" data-ap="mol_conc" class="btn btn-dark btn-sm b7-ap-btn" style="padding:0.26rem 0.55rem;font-size:0.72rem;">3. HCl Berlainan Kemolaran <em class="bi-en-inline">Different Molarity</em> (M)</button>
            <button type="button" data-ap="mol_vol" class="btn btn-dark btn-sm b7-ap-btn" style="padding:0.26rem 0.55rem;font-size:0.72rem;">4. HCl Berlainan Isi Padu <em class="bi-en-inline">Different Volume</em> (V)</button>
          </div>

          <div class="sim-grid">
            <div class="stack-sm">
              <!-- Kawalan Eksperimen I -->
              <div class="sim-subpanel stack-sm" style="border-color:#38bdf8;">
                <strong style="color:#38bdf8;font-size:0.84rem;">━━ Eksperimen I (Biru) <em class="bi-en-inline">Experiment I (Blue)</em></strong>
                <div class="grid-3">
                  <div>
                    <small style="color:#94a3b8;font-size:0.7rem;">Jenis Asid Kuat <em class="bi-en-inline">Strong Acid Type</em></small>
                    <select id="acAType" class="select-field" style="padding:0.35rem 0.5rem;font-size:0.78rem;">
                      <option value="hcl">HCl (Monoprotik / Monoprotic)</option>
                      <option value="h2so4">H₂SO₄ (Diprotik / Diprotic)</option>
                    </select>
                  </div>
                  <div>
                    <small style="color:#94a3b8;font-size:0.7rem;">Kemolaran <em class="bi-en-inline">Molarity</em> (M)</small>
                    <select id="acAM" class="select-field" style="padding:0.35rem 0.5rem;font-size:0.78rem;">
                      <option value="0.25">0.25 mol dm⁻³</option>
                      <option value="0.5" selected>0.50 mol dm⁻³</option>
                      <option value="0.75">0.75 mol dm⁻³</option>
                      <option value="1.0">1.00 mol dm⁻³</option>
                    </select>
                  </div>
                  <div>
                    <small style="color:#94a3b8;font-size:0.7rem;">Isi Padu <em class="bi-en-inline">Volume</em> (cm³)</small>
                    <select id="acAV" class="select-field" style="padding:0.35rem 0.5rem;font-size:0.78rem;">
                      <option value="25">25 cm³</option>
                      <option value="50" selected>50 cm³</option>
                      <option value="75">75 cm³</option>
                      <option value="100">100 cm³</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Kawalan Eksperimen II -->
              <div class="sim-subpanel stack-sm" style="border-color:#f43f5e;">
                <strong style="color:#fb7185;font-size:0.84rem;">━━ Eksperimen II (Merah Jambu) <em class="bi-en-inline">Experiment II (Pink)</em></strong>
                <div class="grid-3">
                  <div>
                    <small style="color:#94a3b8;font-size:0.7rem;">Jenis Asid Kuat <em class="bi-en-inline">Strong Acid Type</em></small>
                    <select id="acBType" class="select-field" style="padding:0.35rem 0.5rem;font-size:0.78rem;">
                      <option value="hcl">HCl (Monoprotik / Monoprotic)</option>
                      <option value="h2so4" selected>H₂SO₄ (Diprotik / Diprotic)</option>
                    </select>
                  </div>
                  <div>
                    <small style="color:#94a3b8;font-size:0.7rem;">Kemolaran <em class="bi-en-inline">Molarity</em> (M)</small>
                    <select id="acBM" class="select-field" style="padding:0.35rem 0.5rem;font-size:0.78rem;">
                      <option value="0.25">0.25 mol dm⁻³</option>
                      <option value="0.5" selected>0.50 mol dm⁻³</option>
                      <option value="0.75">0.75 mol dm⁻³</option>
                      <option value="1.0">1.00 mol dm⁻³</option>
                    </select>
                  </div>
                  <div>
                    <small style="color:#94a3b8;font-size:0.7rem;">Isi Padu <em class="bi-en-inline">Volume</em> (cm³)</small>
                    <select id="acBV" class="select-field" style="padding:0.35rem 0.5rem;font-size:0.78rem;">
                      <option value="25">25 cm³</option>
                      <option value="50" selected>50 cm³</option>
                      <option value="75">75 cm³</option>
                      <option value="100">100 cm³</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Jadual Perbandingan Kuantitatif -->
              <div id="acSummaryTbl" class="sim-subpanel" style="font-size:0.78rem;"></div>
            </div>

            <div class="stack-sm">
              <canvas id="acGraphCanvas" width="460" height="258" class="sim-canvas"></canvas>
              <div class="eq-box" style="font-size:0.76rem;">Persamaan Ion <em class="bi-en-inline">Ionic Equation</em>: Zn(p) + 2H⁺(ak) → Zn²⁺(ak) + H₂(g)<br/>Asid Monoprotik <em class="bi-en-inline">Monoprotic</em>: HCl(ak) → H⁺(ak) + Cl⁻(ak) &nbsp;|&nbsp; Asid Diprotik <em class="bi-en-inline">Diprotic</em>: H₂SO₄(ak) → 2H⁺(ak) + SO₄²⁻(ak)</div>
            </div>
          </div>

          <!-- Penerangan Penuh Teori Perlanggaran -->
          <div id="acCollisionExplain" class="sim-subpanel" style="font-size:0.84rem;color:#e2e8f0;line-height:1.65;border-color:#3b82f6;"></div>
        </div>
      </div>
    `;

    // --- Tab switching ---
    function setB7Tab(t) {
      activeTab = t;
      el.querySelector("#b7PanelCol").classList.toggle("hidden", t !== "collision");
      el.querySelector("#b7PanelX").classList.toggle("hidden", t !== "crossX");
      el.querySelector("#b7PanelEp").classList.toggle("hidden", t !== "energy");
      el.querySelector("#b7PanelAcid").classList.toggle("hidden", t !== "acid");
      el.querySelector("#b7TabCol").className = `btn btn-sm ${t === "collision" ? "btn-lime" : "btn-dark"}`;
      el.querySelector("#b7TabX").className = `btn btn-sm ${t === "crossX" ? "btn-lime" : "btn-dark"}`;
      el.querySelector("#b7TabEp").className = `btn btn-sm ${t === "energy" ? "btn-lime" : "btn-dark"}`;
      el.querySelector("#b7TabAcid").className = `btn btn-sm ${t === "acid" ? "btn-lime" : "btn-dark"}`;
      if (t === "energy") renderEp();
      if (t === "acid") renderAcidCompare();
    }
    el.querySelector("#b7TabCol").addEventListener("click", () => setB7Tab("collision"));
    el.querySelector("#b7TabX").addEventListener("click", () => setB7Tab("crossX"));
    el.querySelector("#b7TabEp").addEventListener("click", () => setB7Tab("energy"));
    el.querySelector("#b7TabAcid").addEventListener("click", () => setB7Tab("acid"));

    // --- TAB 1 LOGIC: PERLANGGARAN + GRAF + TANGEN ---
    const pCanvas = el.querySelector("#cPartCanvas");
    const pCtx = pCanvas.getContext("2d");
    const gCanvas = el.querySelector("#cGraphCanvas");
    const gCtx = gCanvas.getContext("2d");

    function calcFactor() {
      return (temp / 30) * (conc / 1.0) * (sizeMode === "serbuk" ? 1.6 : 1.0) * (catalyst ? 1.55 : 1.0);
    }

    function volAt(t, f, cVal) {
      const k = 0.045 * f;
      const cap = 50 * cVal; // 50 cm³ untuk 1.0 M, 100 cm³ untuk 2.0 M (skala tetap 120 cm³)
      return cap * (1 - Math.exp(-k * t));
    }

    function slopeAt(t, f, cVal) {
      const k = 0.045 * f;
      const cap = 50 * cVal;
      return cap * k * Math.exp(-k * t);
    }

    function drawGraph() {
      const w = gCanvas.width, h = gCanvas.height;
      const pad = { l: 48, r: 18, t: 22, b: 30 };
      const plotW = w - pad.l - pad.r;
      const plotH = h - pad.t - pad.b;
      const maxV = 115;
      const maxT = 60;
      const toX = (t) => pad.l + (t / maxT) * plotW;
      const toY = (v) => pad.t + ((maxV - v) / maxV) * plotH;

      gCtx.clearRect(0, 0, w, h);
      gCtx.fillStyle = "#ffffff"; gCtx.fillRect(0, 0, w, h);

      // Grid & numeric axis ticks
      gCtx.strokeStyle = "#e2e8f0"; gCtx.lineWidth = 1;
      gCtx.fillStyle = "#64748b"; gCtx.font = "600 9px monospace";
      gCtx.textAlign = "right";
      [0, 25, 50, 75, 100].forEach((v) => {
        const y = toY(v);
        gCtx.beginPath(); gCtx.moveTo(pad.l, y); gCtx.lineTo(w - pad.r, y); gCtx.stroke();
        gCtx.fillText(String(v), pad.l - 5, y + 3);
      });
      gCtx.textAlign = "center";
      [0, 10, 20, 30, 40, 50, 60].forEach((t) => {
        const x = toX(t);
        gCtx.beginPath(); gCtx.moveTo(x, pad.t); gCtx.lineTo(x, h - pad.b); gCtx.stroke();
        gCtx.fillText(String(t), x, h - pad.b + 12);
      });

      // Axes
      gCtx.strokeStyle = "#0f172a"; gCtx.lineWidth = 2;
      gCtx.beginPath(); gCtx.moveTo(pad.l, pad.t); gCtx.lineTo(pad.l, h - pad.b); gCtx.lineTo(w - pad.r, h - pad.b); gCtx.stroke();
      gCtx.fillStyle = "#0f172a"; gCtx.font = "700 9.5px sans-serif";
      gCtx.textAlign = "left"; gCtx.fillText("Isi padu gas CO₂ / CO₂ gas volume (cm³)", 6, 13);
      gCtx.textAlign = "right"; gCtx.fillText("Masa / Time (s)", w - 12, h - 4);

      const drawCurve = (f, cVal, color, dash) => {
        gCtx.save();
        gCtx.strokeStyle = color; gCtx.lineWidth = 3;
        if (dash) gCtx.setLineDash([5, 4]);
        gCtx.beginPath();
        for (let t = 0; t <= maxT; t += 1) {
          const x = toX(t), y = toY(volAt(t, f, cVal));
          if (t === 0) gCtx.moveTo(x, y); else gCtx.lineTo(x, y);
        }
        gCtx.stroke();
        gCtx.restore();
      };

      const factor = calcFactor();
      if (savedExp1) drawCurve(savedExp1.f, savedExp1.c, "#94a3b8", true);
      drawCurve(factor, conc, "#1d4ed8", false);

      // Interactive Tangent Line + Right-angled triangle at tangentT
      if (showTangent) {
        const vt = volAt(tangentT, factor, conc);
        const m = slopeAt(tangentT, factor, conc);
        let t1 = Math.max(0, tangentT - 12);
        let t2 = Math.min(maxT, tangentT + 12);
        let v1 = vt + m * (t1 - tangentT);
        let v2 = vt + m * (t2 - tangentT);
        if (m > 1e-6) {
          if (v1 < 0) { v1 = 0; t1 = tangentT - vt / m; }
          if (v2 > maxV) { v2 = maxV; t2 = tangentT + (maxV - vt) / m; }
        }

        // Right-angled triangle (ΔV / Δt)
        gCtx.save();
        gCtx.strokeStyle = "#059669"; gCtx.lineWidth = 1.6; gCtx.setLineDash([3, 3]);
        gCtx.beginPath();
        gCtx.moveTo(toX(t1), toY(v1));
        gCtx.lineTo(toX(t2), toY(v1));
        gCtx.lineTo(toX(t2), toY(v2));
        gCtx.stroke();
        gCtx.restore();

        // Tangent line
        gCtx.save();
        gCtx.strokeStyle = "#e11d48"; gCtx.lineWidth = 2.2;
        gCtx.beginPath();
        gCtx.moveTo(toX(t1), toY(v1));
        gCtx.lineTo(toX(t2), toY(v2));
        gCtx.stroke();
        gCtx.fillStyle = "#e11d48";
        gCtx.beginPath(); gCtx.arc(toX(tangentT), toY(vt), 4.2, 0, Math.PI * 2); gCtx.fill();
        gCtx.restore();
      }

      // Legend
      gCtx.font = "700 9.5px monospace"; gCtx.textAlign = "right";
      gCtx.fillStyle = "#1d4ed8"; gCtx.fillText("━━ Semasa / Current", w - 18, 14);
      if (savedExp1) { gCtx.fillStyle = "#64748b"; gCtx.fillText("┅┅ Eksp I / Exp I", w - 135, 14); }
    }

    function updateTheoryText() {
      const f = calcFactor();
      const rateAtT = slopeAt(tangentT, f, conc);
      const vMax = 50 * conc;
      const tEnd = Math.min(60, Math.max(8, Math.round(66 / f)));
      const avgRate = vMax / tEnd;

      el.querySelector("#cRateT").textContent = `${rateAtT.toFixed(2)} cm³ s⁻¹`;
      el.querySelector("#cRateAvg").textContent = `${avgRate.toFixed(2)} cm³ s⁻¹`;

      const points = [];
      if (sizeMode === "serbuk") {
        points.push("<strong>Saiz Serbuk Halus (Eksp 7.1):</strong> Jumlah luas permukaan pepejal CaCO₃ yang terdedah kepada perlanggaran <strong>bertambah</strong> → frekuensi perlanggaran antara CaCO₃ dan ion H⁺ bertambah.<span class=\"bi-en\"><strong>Fine Powder Size (Exp 7.1):</strong> Total surface area of solid CaCO₃ exposed to collisions <strong>increases</strong> → frequency of collisions between CaCO₃ and H⁺ ions increases.</span>");
      } else {
        points.push("<strong>Saiz Ketulan Besar:</strong> Jumlah luas permukaan pepejal CaCO₃ yang terdedah lebih kecil → frekuensi perlanggaran lebih rendah.<span class=\"bi-en\"><strong>Large Lump Size:</strong> Total surface area of solid CaCO₃ exposed is smaller → lower collision frequency.</span>");
      }
      if (conc > 1.0) {
        points.push(`<strong>Kepekatan Tinggi (${conc.toFixed(1)} mol dm⁻³):</strong> Bilangan ion H⁺ per unit isi padu bertambah → frekuensi perlanggaran bertambah dan <strong>isi padu maksimum gas (Vₘₐₖₛ = ${vMax.toFixed(0)} cm³) turut bertambah</strong> kerana bilangan mol asid (bahan pengehad) bertambah.<span class="bi-en"><strong>High Concentration (${conc.toFixed(1)} mol dm⁻³):</strong> Number of H⁺ ions per unit volume increases → collision frequency increases and <strong>maximum gas volume (Vₘₐₓ = ${vMax.toFixed(0)} cm³) also increases</strong> as moles of acid (limiting reactant) increase.</span>`);
      } else if (conc < 1.0) {
        points.push(`<strong>Kepekatan Rendah (${conc.toFixed(1)} mol dm⁻³):</strong> Bilangan ion H⁺ per unit isi padu berkurang → kadar lebih rendah dan Vₘₐₖₛ = ${vMax.toFixed(0)} cm³.<span class="bi-en"><strong>Low Concentration (${conc.toFixed(1)} mol dm⁻³):</strong> Number of H⁺ ions per unit volume decreases → lower rate and Vₘₐₓ = ${vMax.toFixed(0)} cm³.</span>`);
      }
      if (temp > 30) {
        points.push(`<strong>Suhu Lebih Tinggi (${temp} °C):</strong> Tenaga kinetik zarah bertambah, zarah bergerak lebih pantas dan lebih banyak zarah mencapai tenaga pengaktifan (Eₐ) → frekuensi perlanggaran berkesan bertambah (Vₘₐₖₛ kekal sama).<span class="bi-en"><strong>Higher Temperature (${temp} °C):</strong> Kinetic energy of particles increases, particles move faster and more particles achieve activation energy (Eₐ) → frequency of effective collisions increases (Vₘₐₓ remains unchanged).</span>`);
      }
      if (catalyst) {
        points.push("<strong>Kehadiran Mangkin (Eksp 7.4):</strong> Mangkin menyediakan <strong>lintasan alternatif dengan tenaga pengaktifan yang lebih rendah (Eₐ')</strong> → lebih banyak zarah berlanggar mencapai Eₐ' → frekuensi perlanggaran berkesan bertambah tanpa mengubah Vₘₐₖₛ.<span class=\"bi-en\"><strong>Presence of Catalyst (Exp 7.4):</strong> Catalyst provides an <strong>alternative pathway with lower activation energy (Eₐ')</strong> → more colliding particles achieve Eₐ' → frequency of effective collisions increases without changing Vₘₐₓ.</span>");
      }
      points.push(`<strong>Kesimpulan Teori Perlanggaran:</strong> Frekuensi perlanggaran berkesan meningkat (${f.toFixed(2)}×) → <strong>kadar tindak balas meningkat</strong> (kecerunan graf lebih curam).<span class="bi-en"><strong>Collision Theory Conclusion:</strong> Frequency of effective collisions increases (${f.toFixed(2)}×) → <strong>rate of reaction increases</strong> (steeper graph gradient).</span>`);

      el.querySelector("#cTheoryBox").innerHTML = `
        <strong style="color:#93c5fd;display:block;margin-bottom:0.35rem;">📖 Penerangan Teori Perlanggaran KSSM (Berdasarkan Tetapan Semasa) <em class="bi-en-inline">KSSM Collision Theory Explanation</em>:</strong>
        <ul style="margin:0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.28rem;">
          ${points.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      `;
    }

    function refresh() {
      el.querySelector("#cTVal").textContent = `${temp} °C`;
      el.querySelector("#cCVal").textContent = `${conc.toFixed(1)} mol dm⁻³`;
      el.querySelector("#cTanVal").textContent = `t = ${tangentT} s`;
      const count = Math.round(18 * conc);
      const spd = 1.15 + ((temp - 20) / 50) * 2.8;
      particles = Array.from({ length: count }, () => {
        const ang = Math.random() * Math.PI * 2;
        return { x: 20 + Math.random() * 400, y: 18 + Math.random() * 112, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd };
      });
      bubbles = []; flashes = []; effCount = 0;
      el.querySelector("#cPartBadge").innerHTML = `Perlanggaran berkesan <em class="bi-en-inline">Effective collisions</em>: 0`;
      drawGraph();
      updateTheoryText();
    }

    function loop() {
      if (!document.body.contains(pCanvas)) { stopXTimer(); return; }
      if (activeTab === "collision") {
        pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        pCtx.fillStyle = "#020617"; pCtx.fillRect(0, 0, pCanvas.width, pCanvas.height);

        // Lukis CaCO3
        pCtx.fillStyle = "#f8fafc";
        if (sizeMode === "ketulan") {
          pCtx.beginPath(); pCtx.arc(170, 144, 22, 0, Math.PI * 2); pCtx.arc(265, 146, 20, 0, Math.PI * 2); pCtx.fill();
        } else {
          for (let i = 0; i < 15; i++) {
            pCtx.beginPath(); pCtx.arc(36 + i * 26, 152 + (i % 2) * 5, 7, 0, Math.PI * 2); pCtx.fill();
          }
        }

        const f = calcFactor();
        particles.forEach((p) => {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 6 || p.x > pCanvas.width - 6) p.vx *= -1;
          if (p.y < 6 || p.y > pCanvas.height - 8) p.vy *= -1;
          const hitCaCO3 = sizeMode === "ketulan"
            ? (Math.hypot(p.x - 170, p.y - 144) < 26 || Math.hypot(p.x - 265, p.y - 146) < 24)
            : (p.y > 140);
          if (hitCaCO3 && Math.random() < 0.06 * f) {
            p.vy = -Math.abs(p.vy);
            effCount++;
            el.querySelector("#cPartBadge").innerHTML = `Perlanggaran berkesan <em class="bi-en-inline">Effective collisions</em>: ${effCount}`;
            flashes.push({ x: p.x, y: p.y, r: 4, a: 1 });
            bubbles.push({ x: p.x, y: p.y - 4, r: 3 });
          }
          pCtx.fillStyle = catalyst ? "#fbbf24" : "#38bdf8";
          pCtx.beginPath(); pCtx.arc(p.x, p.y, 4.4, 0, Math.PI * 2); pCtx.fill();
        });

        bubbles.forEach((b) => { b.y -= 1.6; pCtx.strokeStyle = "#c8ff2e"; pCtx.beginPath(); pCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2); pCtx.stroke(); });
        bubbles = bubbles.filter((b) => b.y > 4);
        flashes.forEach((fl) => { fl.r += 1.2; fl.a -= 0.09; pCtx.strokeStyle = `rgba(244,63,94,${fl.a})`; pCtx.beginPath(); pCtx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2); pCtx.stroke(); });
        flashes = flashes.filter((fl) => fl.a > 0);
      }
      activeCollisionRaf = requestAnimationFrame(loop);
    }

    el.querySelector("#cT").addEventListener("input", (e) => { temp = +e.target.value; refresh(); });
    el.querySelector("#cC").addEventListener("input", (e) => { conc = +e.target.value; refresh(); });
    el.querySelector("#cCat").addEventListener("change", (e) => { catalyst = e.target.checked; refresh(); });
    el.querySelector("#cTanT").addEventListener("input", (e) => { tangentT = +e.target.value; el.querySelector("#cTanVal").textContent = `t = ${tangentT} s`; drawGraph(); updateTheoryText(); });
    el.querySelector("#cShowTan").addEventListener("change", (e) => { showTangent = e.target.checked; drawGraph(); });
    el.querySelector("#cSaveExp").addEventListener("click", () => { savedExp1 = { f: calcFactor(), c: conc }; drawGraph(); });
    el.querySelector("#cClrExp").addEventListener("click", () => { savedExp1 = null; drawGraph(); });
    el.querySelectorAll(".c-sz-btn").forEach((b) => b.addEventListener("click", () => {
      sizeMode = b.dataset.sz;
      el.querySelectorAll(".c-sz-btn").forEach((x) => { x.className = `btn btn-sm ${x.dataset.sz === sizeMode ? "btn-lime" : "btn-dark"} c-sz-btn`; });
      refresh();
    }));

    // --- TAB 2 LOGIC: MAKMAL TANDA 'X' (EKSP 7.2 & 7.3) ---
    function calcTargetXTime() {
      // Berdasarkan data piawai KSSM: pada 0.20 M & 30 °C ≈ 18 s; berkadar songsang dengan kepekatan & suhu
      const tempBoost = Math.pow(1.75, (xTemp - 30) / 10);
      const concBoost = xConc / 0.20;
      return Math.max(3.5, +(18.0 / (concBoost * tempBoost)).toFixed(1));
    }

    function renderXRecords() {
      const wrap = el.querySelector("#xRecTableWrap");
      if (!xRecords.length) {
        wrap.innerHTML = `Belum ada bacaan direkodkan. Klik <strong>Tuang H₂SO₄ &amp; Mula Jam Randik</strong> pada beberapa kepekatan atau suhu berbeza untuk membandingkan nilai <strong>1/t</strong>!<span class="bi-en">No readings recorded yet. Click <strong>Pour H₂SO₄ &amp; Start Timer</strong> at different concentrations or temperatures to compare <strong>1/t</strong> values!</span>`;
        return;
      }
      wrap.innerHTML = `
        <div class="note-table-wrap" style="border-color:#334155;">
          <table class="note-table" style="color:#f8fafc;">
            <thead><tr><th>Eksperimen <em class="bi-en-inline">Exp.</em></th><th>Kepekatan Na₂S₂O₃ <em class="bi-en-inline">Conc.</em> (mol dm⁻³)</th><th>Suhu <em class="bi-en-inline">Temp.</em> (°C)</th><th>Masa tanda 'X' hilang <em class="bi-en-inline">Time for 'X' to disappear</em>, t (s)</th><th>1/t (s⁻¹) — Kadar <em class="bi-en-inline">Rate</em></th></tr></thead>
            <tbody>
              ${xRecords.map((r, i) => `<tr><td>#${i + 1}</td><td>${r.c.toFixed(2)}</td><td>${r.temp}</td><td><strong>${r.t.toFixed(1)}</strong></td><td style="color:#c8ff2e;font-weight:800;">${(1 / r.t).toFixed(4)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    function resetXLab() {
      stopXTimer();
      xElapsed = 0;
      el.querySelector("#xSulfurCloud").setAttribute("opacity", "0");
      el.querySelector("#xTimeOut").textContent = "0.0 s";
      el.querySelector("#xInvOut").textContent = "—";
      el.querySelector("#xStatOut").innerHTML = `Jelas <em class="bi-en-inline">Clear</em>`;
      el.querySelector("#xStatOut").style.color = "#34d399";
      el.querySelector("#xStartBtn").disabled = false;
    }

    el.querySelector("#xC").addEventListener("input", (e) => {
      xConc = +e.target.value;
      el.querySelector("#xCVal").textContent = `${xConc.toFixed(2)} mol dm⁻³`;
      resetXLab();
    });
    el.querySelector("#xT").addEventListener("input", (e) => {
      xTemp = +e.target.value;
      el.querySelector("#xTVal").textContent = `${xTemp} °C`;
      resetXLab();
    });
    el.querySelector("#xResetBtn").addEventListener("click", resetXLab);
    el.querySelector("#xClrRecBtn").addEventListener("click", () => { xRecords = []; renderXRecords(); });

    el.querySelector("#xStartBtn").addEventListener("click", () => {
      if (xRunning) return;
      resetXLab();
      xRunning = true;
      xTarget = calcTargetXTime();
      el.querySelector("#xStartBtn").disabled = true;
      el.querySelector("#xStatOut").innerHTML = `Makin Keruh… <em class="bi-en-inline">Clouding…</em>`;
      el.querySelector("#xStatOut").style.color = "#fbbf24";
      // Simulasi dipercepat 4x supaya murid tidak perlu menunggu terlalu lama, sambil memaparkan masa sebenar (s)
      const simStepRealSec = 0.4;
      xTimerId = setInterval(() => {
        if (!document.body.contains(el)) { stopXTimer(); return; }
        xElapsed = Math.min(xTarget, +(xElapsed + simStepRealSec).toFixed(1));
        const prog = Math.min(1, xElapsed / xTarget);
        el.querySelector("#xSulfurCloud").setAttribute("opacity", (prog * 0.96).toFixed(2));
        el.querySelector("#xTimeOut").textContent = `${xElapsed.toFixed(1)} s`;
        if (xElapsed >= xTarget) {
          stopXTimer();
          el.querySelector("#xStartBtn").disabled = false;
          el.querySelector("#xInvOut").textContent = `${(1 / xTarget).toFixed(4)} s⁻¹`;
          el.querySelector("#xStatOut").innerHTML = `HILANG! ✓ <em class="bi-en-inline">GONE!</em>`;
          el.querySelector("#xStatOut").style.color = "#c8ff2e";
          xRecords.push({ c: xConc, temp: xTemp, t: xTarget });
          renderXRecords();
        }
      }, 100);
    });

    // --- TAB 3 LOGIC: PROFIL TENAGA (SP 7.4) ---
    function renderEp() {
      const isExo = epType === "exo";
      const yReact = isExo ? 115 : 165;
      const yProd = isExo ? 168 : 110;
      const yPeakOrig = 36;
      const yPeakCat = 76;
      // Puncak tepat kubik Bezier (dikira tepat secara matematik)
      const eaX = isExo ? 280 : 313;
      const eaPeakY = isExo ? 53.7 : 52.6;
      const eaCatX = isExo ? 270 : 324.5;
      const eaCatPeakY = isExo ? 86.0 : 84.7;
      const eaArrowX = isExo ? 272 : 276;
      const eaCatArrowX = isExo ? 318 : 325;

      el.querySelector("#epExoBtn").className = `btn btn-sm ${isExo ? "btn-lime" : "btn-dark"}`;
      el.querySelector("#epEndoBtn").className = `btn btn-sm ${!isExo ? "btn-lime" : "btn-dark"}`;

      el.querySelector("#epSvgWrap").innerHTML = `
        <svg viewBox="0 0 600 220" style="width:100%;max-width:600px;height:auto;display:block;margin:0 auto;">
          <line x1="58" y1="196" x2="560" y2="196" stroke="#94a3b8" stroke-width="2"/>
          <line x1="58" y1="196" x2="58" y2="20" stroke="#94a3b8" stroke-width="2"/>
          <polygon points="58,16 53,26 63,26" fill="#94a3b8"/>
          <text x="26" y="110" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-weight="800" transform="rotate(-90 26 110)">Tenaga / Energy</text>
          <text x="310" y="214" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-weight="700">Lintasan Tindak Balas / Reaction Pathway</text>

          <!-- Aras Bahan & Hasil -->
          <line x1="78" y1="${yReact}" x2="178" y2="${yReact}" stroke="#38bdf8" stroke-width="3.2"/>
          <line x1="178" y1="${yReact}" x2="442" y2="${yReact}" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 4"/>
          <text x="128" y="${yReact + 16}" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="800">Bahan / Reactants</text>

          <line x1="418" y1="${yProd}" x2="532" y2="${yProd}" stroke="#34d399" stroke-width="3.2"/>
          <text x="475" y="${yProd + 16}" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="800">Hasil / Products</text>

          <!-- Lengkung tanpa mangkin -->
          <path d="M178,${yReact} C230,${yPeakOrig - 10} 360,${yPeakOrig - 10} 418,${yProd}" fill="none" stroke="#60a5fa" stroke-width="3"/>
          <!-- Garis panduan puncak & Anak panah Ea tepat ke paras puncak -->
          <line x1="${Math.min(eaArrowX, eaX) - 6}" y1="${eaPeakY}" x2="${Math.max(eaArrowX, eaX) + 6}" y2="${eaPeakY}" stroke="#60a5fa" stroke-width="1.1" stroke-dasharray="3 3"/>
          <line x1="${eaArrowX}" y1="${yReact}" x2="${eaArrowX}" y2="${eaPeakY + 7}" stroke="#60a5fa" stroke-width="2"/>
          <polygon points="${eaArrowX},${eaPeakY} ${eaArrowX - 5},${eaPeakY + 9} ${eaArrowX + 5},${eaPeakY + 9}" fill="#60a5fa"/>
          <text x="${eaArrowX - 8}" y="${eaPeakY - 6}" text-anchor="end" fill="#93c5fd" font-size="9.2" font-weight="800">Eₐ (Tanpa mangkin / Uncatalysed)</text>

          ${
            epCat
              ? `
                <!-- Lengkung bermangkin -->
                <path d="M178,${yReact} C235,${yPeakCat - 6} 355,${yPeakCat - 6} 418,${yProd}" fill="none" stroke="#c8ff2e" stroke-width="3" stroke-dasharray="6 4"/>
                <line x1="${Math.min(eaCatArrowX, eaCatX) - 6}" y1="${eaCatPeakY}" x2="${Math.max(eaCatArrowX, eaCatX) + 6}" y2="${eaCatPeakY}" stroke="#c8ff2e" stroke-width="1.1" stroke-dasharray="3 3"/>
                <line x1="${eaCatArrowX}" y1="${yReact}" x2="${eaCatArrowX}" y2="${eaCatPeakY + 7}" stroke="#c8ff2e" stroke-width="2"/>
                <polygon points="${eaCatArrowX},${eaCatPeakY} ${eaCatArrowX - 5},${eaCatPeakY + 9} ${eaCatArrowX + 5},${eaCatPeakY + 9}" fill="#c8ff2e"/>
                <text x="${eaCatArrowX - 6}" y="${isExo ? 105 : 132}" text-anchor="end" fill="#c8ff2e" font-size="9" font-weight="800">Eₐ' (Bermangkin / Catalysed)</text>
              `
              : ""
          }

          <!-- Label ΔH tepat di antara garis aras bahan (putus) dan garis aras hasil -->
          <line x1="428" y1="${yReact}" x2="428" y2="${yProd + (isExo ? -7 : 7)}" stroke="#f43f5e" stroke-width="2.2"/>
          <polygon points="${isExo ? `428,${yProd} 423,${yProd - 8} 433,${yProd - 8}` : `428,${yProd} 423,${yProd + 8} 433,${yProd + 8}`}" fill="#f43f5e"/>
          <text x="436" y="${(yReact + yProd) / 2 + 4}" fill="#fda4af" font-size="8.8" font-weight="800">ΔH (${isExo ? "−" : "+"}) KEKAL / UNCHANGED</text>
        </svg>
      `;

      el.querySelector("#epExplain").innerHTML = `
        <strong style="color:#c8ff2e;display:block;margin-bottom:0.3rem;">⚡ Bagaimana Mangkin Meningkatkan Kadar Tindak Balas? <em class="bi-en-inline">How Does a Catalyst Increase Reaction Rate?</em></strong>
        <ol style="margin:0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.28rem;">
          <li>Mangkin menyediakan satu <strong>lintasan alternatif</strong> dengan <strong>tenaga pengaktifan yang lebih rendah (Eₐ' &lt; Eₐ)</strong>.<span class="bi-en">A catalyst provides an <strong>alternative pathway</strong> with a <strong>lower activation energy (Eₐ' &lt; Eₐ)</strong>.</span></li>
          <li>Lebih banyak zarah yang berlanggar dapat mencapai atau melebihi tenaga pengaktifan yang lebih rendah itu.<span class="bi-en">More colliding particles achieve or exceed that lower activation energy.</span></li>
          <li><strong>Frekuensi perlanggaran berkesan meningkat</strong>, maka kadar tindak balas meningkat.<span class="bi-en"><strong>Frequency of effective collisions increases</strong>, thus the rate of reaction increases.</span></li>
          <li>Mangkin <strong>tidak mengubah ΔH (haba tindak balas)</strong>, kuantiti hasil tindak balas, dan kekal tidak berubah secara kimia pada akhir tindak balas.<span class="bi-en">A catalyst <strong>does not change ΔH (heat of reaction)</strong> or the quantity of products, and remains chemically unchanged at the end of the reaction.</span></li>
        </ol>
      `;
    }

    el.querySelector("#epExoBtn").addEventListener("click", () => { epType = "exo"; renderEp(); });
    el.querySelector("#epEndoBtn").addEventListener("click", () => { epType = "endo"; renderEp(); });
    el.querySelector("#epCatChk").addEventListener("change", (e) => { epCat = e.target.checked; renderEp(); });

    // --- TAB 4 LOGIC: GRAF ASID KUAT BERLAINAN MOL vs MONOPROTIK & DIPROTIK ---
    const acCanvas = el.querySelector("#acGraphCanvas");
    const acCtx = acCanvas.getContext("2d");

    function calcAcidMetrics(cfg) {
      const basicity = cfg.acid === "h2so4" ? 2 : 1;
      const acidName = cfg.acid === "h2so4" ? "Asid sulfurik (H₂SO₄)" : "Asid hidroklorik (HCl)";
      const acidNameEn = cfg.acid === "h2so4" ? "Sulphuric acid (H₂SO₄)" : "Hydrochloric acid (HCl)";
      const acidSym = cfg.acid === "h2so4" ? "H₂SO₄" : "HCl";
      const typeLabel = cfg.acid === "h2so4" ? "Asid diprotik§§Diprotic acid" : "Asid monoprotik§§Monoprotic acid";
      const hConc = cfg.m * basicity;                  // Kepekatan ion H+ (mol dm-3)
      const nAcid = (cfg.m * cfg.v) / 1000;            // Bilangan mol molekul asid
      const nH = nAcid * basicity;                     // Bilangan mol ion H+
      const nH2 = nH / 2;                              // Zn + 2H+ -> Zn2+ + H2
      const vMax = nH2 * 24000;                        // Isi padu maksimum H2 pada keadaan bilik (cm³)
      return { basicity, acidName, acidNameEn, acidSym, typeLabel, hConc, nAcid, nH, nH2, vMax, m: cfg.m, v: cfg.v };
    }

    function renderAcidCompare() {
      const A = calcAcidMetrics(expA);
      const B = calcAcidMetrics(expB);

      // Kemas kini jadual perbandingan kuantitatif
      el.querySelector("#acSummaryTbl").innerHTML = `
        <div class="note-table-wrap" style="border-color:#334155;">
          <table class="note-table" style="color:#f8fafc;font-size:0.76rem;">
            <thead>
              <tr><th>Parameter</th><th style="color:#93c5fd;">Eksp I / Exp I (${A.acidSym})</th><th style="color:#fda4af;">Eksp II / Exp II (${B.acidSym})</th></tr>
            </thead>
            <tbody>
              <tr><td>Jenis Asid Kuat <em class="bi-en-inline">Strong Acid Type</em></td><td>${biInline(A.typeLabel, true)}</td><td>${biInline(B.typeLabel, true)}</td></tr>
              <tr><td>Kepekatan Ion H⁺ <em class="bi-en-inline">H⁺ Conc.</em>, [H⁺]</td><td><strong>${A.hConc.toFixed(2)} mol dm⁻³</strong></td><td><strong>${B.hConc.toFixed(2)} mol dm⁻³</strong></td></tr>
              <tr><td>Bil. Mol Ion H⁺ (Bahan Pengehad <em class="bi-en-inline">Limiting Reactant</em>)</td><td>${A.nH.toFixed(4)} mol</td><td>${B.nH.toFixed(4)} mol</td></tr>
              <tr><td>Isi Padu Maksimum Gas H₂ <em class="bi-en-inline">Max H₂ Volume</em> (Vₘₐₖₛ)</td><td style="color:#38bdf8;font-weight:800;">${A.vMax.toFixed(0)} cm³</td><td style="color:#fb7185;font-weight:800;">${B.vMax.toFixed(0)} cm³</td></tr>
            </tbody>
          </table>
        </div>
      `;

      // Lukis Graf Dwi-Lengkung (Isi padu gas H₂ melawan Masa)
      const w = acCanvas.width, h = acCanvas.height;
      const pad = { l: 54, r: 24, t: 34, b: 34 };
      const plotW = w - pad.l - pad.r;
      const plotH = h - pad.t - pad.b;
      const peakV = Math.max(A.vMax, B.vMax, 300);
      const yCap = Math.ceil((peakV * 1.18) / 100) * 100;
      const maxT = 100;
      const toX = (t) => pad.l + (t / maxT) * plotW;
      const toY = (v) => pad.t + ((yCap - v) / yCap) * plotH;

      acCtx.clearRect(0, 0, w, h);
      acCtx.fillStyle = "#ffffff"; acCtx.fillRect(0, 0, w, h);

      // Grid & ticks
      acCtx.strokeStyle = "#e2e8f0"; acCtx.lineWidth = 1;
      acCtx.fillStyle = "#64748b"; acCtx.font = "600 9px monospace";
      acCtx.textAlign = "right";
      const ySteps = 5;
      for (let i = 0; i <= ySteps; i++) {
        const val = Math.round((yCap / ySteps) * i);
        const y = toY(val);
        acCtx.beginPath(); acCtx.moveTo(pad.l, y); acCtx.lineTo(w - pad.r, y); acCtx.stroke();
        acCtx.fillText(String(val), pad.l - 6, y + 3);
      }
      acCtx.textAlign = "center";
      [0, 20, 40, 60, 80, 100].forEach((t) => {
        const x = toX(t);
        acCtx.beginPath(); acCtx.moveTo(x, pad.t); acCtx.lineTo(x, h - pad.b); acCtx.stroke();
        acCtx.fillText(String(t), x, h - pad.b + 13);
      });

      // Axes
      acCtx.strokeStyle = "#0f172a"; acCtx.lineWidth = 2;
      acCtx.beginPath(); acCtx.moveTo(pad.l, pad.t); acCtx.lineTo(pad.l, h - pad.b); acCtx.lineTo(w - pad.r, h - pad.b); acCtx.stroke();
      acCtx.fillStyle = "#0f172a"; acCtx.font = "700 10px sans-serif";
      acCtx.textAlign = "left"; acCtx.fillText("Isi padu gas H₂ / H₂ gas volume (cm³)", 6, 15);
      acCtx.textAlign = "right"; acCtx.fillText("Masa / Time (s)", w - 16, h - 6);

      // Model kinetik: kecerunan awal berkadar terus dengan [H⁺] (dV/dt pada t=0 ∝ [H⁺]),
      // dan mencapai asimptot tepat pada Vmax masing-masing!
      // v(t) = Vmax * (1 - exp(-(R0 / Vmax) * t))  ==>  v'(0) = R0 ∝ [H⁺]!
      const drawAcidCurve = (M, color, dashLine) => {
        const R0 = 32 * M.hConc; // kecerunan awal tepat berkadar terus dengan [H⁺]
        const k = R0 / Math.max(1, M.vMax);
        // Garis mendatar Vmax
        acCtx.save();
        acCtx.strokeStyle = color; acCtx.lineWidth = 1.2; acCtx.setLineDash([4, 4]);
        acCtx.globalAlpha = 0.55;
        acCtx.beginPath(); acCtx.moveTo(pad.l, toY(M.vMax)); acCtx.lineTo(w - pad.r, toY(M.vMax)); acCtx.stroke();
        acCtx.restore();

        // Lengkung
        acCtx.save();
        acCtx.strokeStyle = color; acCtx.lineWidth = 3.2;
        if (dashLine) acCtx.setLineDash([7, 4]);
        acCtx.beginPath();
        for (let t = 0; t <= maxT; t += 1) {
          const v = M.vMax * (1 - Math.exp(-k * t));
          const x = toX(t), y = toY(v);
          if (t === 0) acCtx.moveTo(x, y); else acCtx.lineTo(x, y);
        }
        acCtx.stroke();
        acCtx.restore();
      };

      const identical = Math.abs(A.hConc - B.hConc) < 1e-6 && Math.abs(A.vMax - B.vMax) < 1e-3;
      drawAcidCurve(A, "#1d4ed8", false);
      drawAcidCurve(B, "#e11d48", identical);

      // Label Vmax kanan
      acCtx.font = "700 9.5px monospace"; acCtx.textAlign = "right";
      acCtx.fillStyle = "#1d4ed8";
      acCtx.fillText(`━━ Eksp I / Exp I (Vmax = ${A.vMax.toFixed(0)} cm³)`, w - 18, 15);
      acCtx.fillStyle = "#e11d48";
      acCtx.fillText(`${identical ? "┅┅" : "━━"} Eksp II / Exp II (Vmax = ${B.vMax.toFixed(0)} cm³)`, w - 18, 28);

      // Penerangan Penuh Berdasarkan Teori Perlanggaran (Skema Esei SPM KSSM)
      const isMonoVsDi = A.basicity !== B.basicity;
      const eps = 1e-6;
      const faster = Math.abs(A.hConc - B.hConc) < eps ? "SAME" : B.hConc > A.hConc ? "II" : "I";
      const higherV = Math.abs(A.nH - B.nH) < eps ? "SAME" : B.nH > A.nH ? "II" : "I";
      const hiRateExp = faster === "II" ? B : A;
      const loRateExp = faster === "II" ? A : B;
      const hiRateLbl = faster === "II" ? "Eksperimen II" : "Eksperimen I";
      const loRateLbl = faster === "II" ? "Eksperimen I" : "Eksperimen II";
      const hiRateLblEn = faster === "II" ? "Experiment II" : "Experiment I";
      const loRateLblEn = faster === "II" ? "Experiment I" : "Experiment II";
      const hiVLbl = higherV === "II" ? "Eksperimen II" : "Eksperimen I";
      const loVLbl = higherV === "II" ? "Eksperimen I" : "Eksperimen II";
      const hiVLblEn = higherV === "II" ? "Experiment II" : "Experiment I";
      const loVLblEn = higherV === "II" ? "Experiment I" : "Experiment II";
      const hiVExp = higherV === "II" ? B : A;
      const loVExp = higherV === "II" ? A : B;
      const ratioConc = loRateExp.hConc > 0 ? (hiRateExp.hConc / loRateExp.hConc).toFixed(2).replace(/\.00$/, "") : "1";
      const ratioMol = loVExp.nH > 0 ? (hiVExp.nH / loVExp.nH).toFixed(2).replace(/\.00$/, "") : "1";

      const essaySteps = [];

      // Poin 1: Pengionan asid kuat (monoprotik vs diprotik)
      if (isMonoVsDi) {
        essaySteps.push(`<strong>1. Perbezaan Pengionan Asid Monoprotik &amp; Asid Diprotik:</strong> Asid hidroklorik (HCl) ialah <strong>asid kuat monoprotik</strong> yang mengion lengkap di dalam air menghasilkan <strong>1 mol ion H⁺</strong> per mol asid (<code>HCl → H⁺ + Cl⁻</code>). Asid sulfurik (H₂SO₄) ialah <strong>asid kuat diprotik</strong> yang mengion lengkap di dalam air menghasilkan <strong>2 mol ion H⁺</strong> per mol asid (<code>H₂SO₄ → 2H⁺ + SO₄²⁻</code>).<span class="bi-en"><strong>1. Ionisation Difference (Monoprotic vs Diprotic Acid):</strong> Hydrochloric acid (HCl) is a <strong>strong monoprotic acid</strong> that ionises completely in water producing <strong>1 mol of H⁺ ions</strong> per mol of acid. Sulphuric acid (H₂SO₄) is a <strong>strong diprotic acid</strong> that ionises completely in water producing <strong>2 mol of H⁺ ions</strong> per mol of acid.</span>`);
      } else {
        const typePlain = biPlain(A.typeLabel);
        essaySteps.push(`<strong>1. Pengionan Lengkap Asid Kuat:</strong> Kedua-dua eksperimen menggunakan ${A.acidName} (${typePlain}) yang mengion lengkap di dalam air menghasilkan ion hidrogen, H⁺ (${A.basicity === 2 ? "<code>H₂SO₄ → 2H⁺ + SO₄²⁻</code>" : "<code>HCl → H⁺ + Cl⁻</code>"}).<span class="bi-en"><strong>1. Complete Ionisation of Strong Acid:</strong> Both experiments use ${A.acidNameEn} which ionises completely in water to produce hydrogen ions, H⁺.</span>`);
      }

      // Poin 2: Perbandingan Kepekatan Ion H+ ([H+])
      if (faster === "SAME") {
        essaySteps.push(`<strong>2. Perbandingan Kepekatan Ion H⁺:</strong> Kepekatan ion H⁺ dalam Eksperimen I (<strong>${A.hConc.toFixed(2)} mol dm⁻³</strong>) dan Eksperimen II (<strong>${B.hConc.toFixed(2)} mol dm⁻³</strong>) adalah <strong>SAMA</strong>.<span class="bi-en"><strong>2. Comparison of H⁺ Ion Concentration:</strong> The concentration of H⁺ ions in Experiment I (<strong>${A.hConc.toFixed(2)} mol dm⁻³</strong>) and Experiment II (<strong>${B.hConc.toFixed(2)} mol dm⁻³</strong>) are the <strong>SAME</strong>.</span>`);
      } else {
        essaySteps.push(`<strong>2. Perbandingan Kepekatan Ion H⁺:</strong> Kepekatan ion H⁺ dalam <strong>${hiRateLbl} (${hiRateExp.hConc.toFixed(2)} mol dm⁻³)</strong> adalah <strong>${ratioConc} kali lebih tinggi</strong> daripada ${loRateLbl} (${loRateExp.hConc.toFixed(2)} mol dm⁻³).<span class="bi-en"><strong>2. Comparison of H⁺ Ion Concentration:</strong> The concentration of H⁺ ions in <strong>${hiRateLblEn} (${hiRateExp.hConc.toFixed(2)} mol dm⁻³)</strong> is <strong>${ratioConc} times higher</strong> than in ${loRateLblEn} (${loRateExp.hConc.toFixed(2)} mol dm⁻³).</span>`);
      }

      // Poin 3: Bilangan ion H+ per unit isi padu
      if (faster === "SAME") {
        essaySteps.push(`<strong>3. Bilangan Zarah per Unit Isi Padu:</strong> Oleh itu, <strong>bilangan ion hidrogen (H⁺) per unit isi padu</strong> bagi kedua-dua eksperimen adalah <strong>sama</strong>.<span class="bi-en"><strong>3. Number of Particles per Unit Volume:</strong> Therefore, the <strong>number of hydrogen ions (H⁺) per unit volume</strong> in both experiments is the <strong>same</strong>.</span>`);
      } else {
        essaySteps.push(`<strong>3. Bilangan Zarah per Unit Isi Padu:</strong> Oleh itu, <strong>bilangan ion hidrogen (H⁺) per unit isi padu</strong> dalam <strong>${hiRateLbl}</strong> adalah <strong>lebih tinggi</strong> daripada ${loRateLbl}.<span class="bi-en"><strong>3. Number of Particles per Unit Volume:</strong> Therefore, the <strong>number of hydrogen ions (H⁺) per unit volume</strong> in <strong>${hiRateLblEn}</strong> is <strong>higher</strong> than in ${loRateLblEn}.</span>`);
      }

      // Poin 4: Frekuensi perlanggaran antara zarah
      if (faster === "SAME") {
        essaySteps.push(`<strong>4. Frekuensi Perlanggaran Antara Zarah:</strong> <strong>Frekuensi perlanggaran antara atom zink (Zn) dengan ion hidrogen (H⁺)</strong> dalam Eksperimen I dan Eksperimen II adalah <strong>sama</strong>.<span class="bi-en"><strong>4. Collision Frequency Between Particles:</strong> The <strong>frequency of collisions between zinc atoms (Zn) and hydrogen ions (H⁺)</strong> in Experiment I and Experiment II is the <strong>same</strong>.</span>`);
      } else {
        essaySteps.push(`<strong>4. Frekuensi Perlanggaran Antara Zarah:</strong> <strong>Frekuensi perlanggaran antara atom zink (Zn) dengan ion hidrogen (H⁺)</strong> dalam <strong>${hiRateLbl}</strong> adalah <strong>lebih tinggi</strong> daripada ${loRateLbl}.<span class="bi-en"><strong>4. Collision Frequency Between Particles:</strong> The <strong>frequency of collisions between zinc atoms (Zn) and hydrogen ions (H⁺)</strong> in <strong>${hiRateLblEn}</strong> is <strong>higher</strong> than in ${loRateLblEn}.</span>`);
      }

      // Poin 5: Frekuensi perlanggaran berkesan & Kadar tindak balas (Kecerunan graf)
      if (faster === "SAME") {
        essaySteps.push(`<strong>5. Frekuensi Perlanggaran Berkesan &amp; Kadar Awal:</strong> <strong>Frekuensi perlanggaran berkesan</strong> adalah <strong>sama</strong>, maka <strong>kadar tindak balas awal</strong> (kecerunan awal lengkung graf) bagi Eksperimen I dan Eksperimen II adalah <strong>sama</strong>.<span class="bi-en"><strong>5. Frequency of Effective Collisions &amp; Initial Rate:</strong> The <strong>frequency of effective collisions</strong> is the <strong>same</strong>, so the <strong>initial rate of reaction</strong> (initial gradient of the curve) for Experiment I and Experiment II is the <strong>same</strong>.</span>`);
      } else {
        const finishesEarlier = hiRateExp.vMax > 0 && loRateExp.vMax > 0 && (hiRateExp.hConc / hiRateExp.vMax) > (loRateExp.hConc / loRateExp.vMax) + 1e-6;
        const finishBm = finishesEarlier ? " dan tindak balas tamat lebih awal" : "";
        const finishEn = finishesEarlier ? " and the reaction finishes earlier" : "";
        essaySteps.push(`<strong>5. Frekuensi Perlanggaran Berkesan &amp; Kadar Awal:</strong> <strong>Frekuensi perlanggaran berkesan</strong> dalam <strong>${hiRateLbl}</strong> adalah <strong>lebih tinggi</strong>, maka <strong>kadar tindak balas awal ${hiRateLbl} adalah lebih tinggi</strong> (lengkung graf <strong>lebih curam</strong>${finishBm}).<span class="bi-en"><strong>5. Frequency of Effective Collisions &amp; Initial Rate:</strong> The <strong>frequency of effective collisions</strong> in <strong>${hiRateLblEn}</strong> is <strong>higher</strong>, so the <strong>initial rate of reaction of ${hiRateLblEn} is higher</strong> (the curve is <strong>steeper</strong>${finishEn}).</span>`);
      }

      // Poin 6: Bilangan mol ion H+ (bahan pengehad) & Isi padu maksimum gas H2 (Vmaks)
      if (higherV === "SAME") {
        essaySteps.push(`<strong>6. Isi Padu Maksimum Gas H₂ (Vₘₐₖₛ):</strong> Oleh sebab serbuk zink adalah berlebihan, ion H⁺ ialah <strong>bahan pengehad</strong>. Bilangan mol ion H⁺ dalam Eksperimen I (<strong>${A.nH.toFixed(4)} mol</strong>) adalah <strong>SAMA</strong> dengan Eksperimen II (<strong>${B.nH.toFixed(4)} mol</strong>). Maka, bilangan mol gas H₂ yang dihasilkan adalah sama dan <strong>isi padu maksimum gas H₂ (Vₘₐₖₛ = ${A.vMax.toFixed(0)} cm³) adalah SAMA</strong> bagi kedua-dua graf.<span class="bi-en"><strong>6. Maximum Volume of H₂ Gas (Vₘₐₓ):</strong> Since zinc powder is in excess, H⁺ ions are the <strong>limiting reactant</strong>. The number of moles of H⁺ ions in Experiment I (<strong>${A.nH.toFixed(4)} mol</strong>) is the <strong>SAME</strong> as in Experiment II (<strong>${B.nH.toFixed(4)} mol</strong>). Thus, the moles of H₂ gas produced are equal and the <strong>maximum volume of H₂ gas (Vₘₐₓ = ${A.vMax.toFixed(0)} cm³) is the SAME</strong> for both graphs.</span>`);
      } else {
        essaySteps.push(`<strong>6. Isi Padu Maksimum Gas H₂ (Vₘₐₖₛ):</strong> Oleh sebab serbuk zink adalah berlebihan, ion H⁺ ialah <strong>bahan pengehad</strong>. Bilangan mol ion H⁺ dalam <strong>${hiVLbl} (${hiVExp.nH.toFixed(4)} mol)</strong> adalah <strong>${ratioMol} kali lebih banyak</strong> daripada ${loVLbl} (${loVExp.nH.toFixed(4)} mol). Maka, <strong>isi padu maksimum gas H₂ (Vₘₐₖₛ) dalam ${hiVLbl} (${hiVExp.vMax.toFixed(0)} cm³) adalah lebih tinggi</strong> berbanding ${loVLbl} (${loVExp.vMax.toFixed(0)} cm³).<span class="bi-en"><strong>6. Maximum Volume of H₂ Gas (Vₘₐₓ):</strong> Since zinc powder is in excess, H⁺ ions are the <strong>limiting reactant</strong>. The number of moles of H⁺ ions in <strong>${hiVLblEn} (${hiVExp.nH.toFixed(4)} mol)</strong> is <strong>${ratioMol} times greater</strong> than in ${loVLblEn} (${loVExp.nH.toFixed(4)} mol). Therefore, the <strong>maximum volume of H₂ gas (Vₘₐₓ) in ${hiVLblEn} (${hiVExp.vMax.toFixed(0)} cm³) is higher</strong> than in ${loVLblEn} (${loVExp.vMax.toFixed(0)} cm³).</span>`);
      }

      el.querySelector("#acCollisionExplain").innerHTML = `
        <strong style="color:#c8ff2e;display:block;margin-bottom:0.45rem;">📖 Penerangan Penuh Berdasarkan Teori Perlanggaran (Format Esei Skema SPM KSSM) <em class="bi-en-inline">Full Collision Theory Explanation (SPM Essay Format)</em>:</strong>
        <div style="display:flex;flex-direction:column;gap:0.42rem;">
          ${essaySteps.map((s) => `<div>${s}</div>`).join("")}
        </div>
      `;
    }

    function syncAcidSelects() {
      el.querySelector("#acAType").value = expA.acid;
      el.querySelector("#acAM").value = String(expA.m);
      el.querySelector("#acAV").value = String(expA.v);
      el.querySelector("#acBType").value = expB.acid;
      el.querySelector("#acBM").value = String(expB.m);
      el.querySelector("#acBV").value = String(expB.v);
    }

    el.querySelector("#acAType").addEventListener("change", (e) => { expA.acid = e.target.value; renderAcidCompare(); });
    el.querySelector("#acAM").addEventListener("change", (e) => { expA.m = +e.target.value; renderAcidCompare(); });
    el.querySelector("#acAV").addEventListener("change", (e) => { expA.v = +e.target.value; renderAcidCompare(); });
    el.querySelector("#acBType").addEventListener("change", (e) => { expB.acid = e.target.value; renderAcidCompare(); });
    el.querySelector("#acBM").addEventListener("change", (e) => { expB.m = +e.target.value; renderAcidCompare(); });
    el.querySelector("#acBV").addEventListener("change", (e) => { expB.v = +e.target.value; renderAcidCompare(); });

    el.querySelectorAll(".b7-ap-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.ap;
        if (k === "mono_di_same") {
          expA = { acid: "hcl", m: 0.5, v: 50 };
          expB = { acid: "h2so4", m: 0.5, v: 50 };
        } else if (k === "mono_di_samev") {
          expA = { acid: "hcl", m: 0.5, v: 50 };
          expB = { acid: "h2so4", m: 0.5, v: 25 };
        } else if (k === "mol_conc") {
          expA = { acid: "hcl", m: 0.5, v: 50 };
          expB = { acid: "hcl", m: 1.0, v: 50 };
        } else if (k === "mol_vol") {
          expA = { acid: "hcl", m: 1.0, v: 25 };
          expB = { acid: "hcl", m: 1.0, v: 50 };
        }
        syncAcidSelects();
        renderAcidCompare();
      });
    });

    refresh();
    renderEp();
    syncAcidSelects();
    renderAcidCompare();
    loop();
  }

  /* ------------------------------------------------------------------------
     (L) T4 B8: PENASIHAT PEMILIHAN BAHAN INDUSTRI (19 CONTOH LENGKAP KSSM + KBAT)
     ------------------------------------------------------------------------ */
  function mountAlloySim(el) {
    const CAT_LABELS = {
      Semua: "Semua§§All",
      Aloi: "Aloi§§Alloy",
      Kaca: "Kaca§§Glass",
      Seramik: "Seramik§§Ceramic",
      Komposit: "Komposit§§Composite"
    };
    const MATERIALS = [
      // === ALOI (6) ===
      {
        cat: "Aloi", app: "Badan pesawat terbang & kereta api laju§§Aircraft bodies & bullet trains",
        mat: "Duralumin§§Duralumin", comp: "93% Aluminium (Al), 3% Kuprum (Cu), 3% Magnesium (Mg), 1% Mangan (Mn)§§93% Aluminium (Al), 3% Copper (Cu), 3% Magnesium (Mg), 1% Manganese (Mn)",
        props: "Ketumpatan rendah (ringan), kuat, keras dan tahan kakisan.§§Low density (light), strong, hard and corrosion-resistant.",
        why: "Kehadiran atom asing (Cu, Mg, Mn) yang berlainan saiz mengganggu susunan teratur atom aluminium dan menghalang lapisan atom daripada menggelongsor apabila dikenakan daya. Hasilnya bahan jauh lebih kuat daripada aluminium tulen tetapi kekal ringan bagi menjimatkan bahan api penerbangan.§§The presence of foreign atoms (Cu, Mg, Mn) of different sizes disrupts the orderly arrangement of aluminium atoms and prevents layers of atoms from sliding over each other when force is applied. The result is a material far stronger than pure aluminium yet light enough to save aviation fuel.",
        vs: "Berbanding aluminium tulen yang terlalu lembut untuk menampung tekanan udara tinggi, atau keluli yang terlalu berat untuk pesawat.§§Compared to pure aluminium which is too soft to withstand high air pressure, or steel which is too heavy for aircraft."
      },
      {
        cat: "Aloi", app: "Landasan kereta api, rangka bangunan & jambatan§§Railway tracks, building frames & bridges",
        mat: "Keluli§§Steel", comp: "98%–99% Ferum (Fe), 1%–2% Karbon (C)§§98%–99% Iron (Fe), 1%–2% Carbon (C)",
        props: "Sangat keras, kuat dan mampu menampung beban berat serta hentakan.§§Very hard, strong and able to support heavy loads and impacts.",
        why: "Atom karbon yang bersaiz lebih kecil mengisi ruang antara atom ferum, mengganggu susunan teratur lapisan atom ferum dan menyukarkan gelongsoran lapisan atom apabila daya tinggi dikenakan.§§Smaller carbon atoms fill the spaces between iron atoms, disrupting the orderly arrangement of iron atom layers and making it difficult for layers to slide over one another under high force.",
        vs: "Berbanding ferum (besi) tulen yang lembut, mudah ditempa dan mudah membengkok di bawah beban berat.§§Compared to pure iron which is soft, malleable and bends easily under heavy loads."
      },
      {
        cat: "Aloi", app: "Alat pembedahan, kutleri (sudu/garpu) & singki dapur§§Surgical instruments, cutlery & kitchen sinks",
        mat: "Keluli Nirkarat§§Stainless Steel", comp: "73% Ferum (Fe), 18% Kromium (Cr), 8% Nikel (Ni), 1% Karbon (C)§§73% Iron (Fe), 18% Chromium (Cr), 8% Nickel (Ni), 1% Carbon (C)",
        props: "Berkilat, keras, kuat dan sangat tahan kakisan (tidak mudah berkarat).§§Shiny, hard, strong and highly resistant to corrosion (does not rust easily).",
        why: "Penambahan kromium dan nikel membentuk lapisan kromium oksida yang nipis, keras dan kalis air/oksigen di permukaan, menghalang besi daripada berkarat walaupun kerap bersentuh dengan air, bahan makanan berasid atau disterilkan berulang kali.§§Adding chromium and nickel forms a thin, hard, water/oxygen-impervious chromium oxide layer on the surface, preventing iron from rusting even with frequent contact with water, acidic food or repeated sterilisation.",
        vs: "Berbanding keluli biasa yang mudah berkarat dalam persekitaran lembap dan boleh mencemarkan makanan atau luka pembedahan.§§Compared to ordinary steel which rusts easily in damp environments and can contaminate food or surgical wounds."
      },
      {
        cat: "Aloi", app: "Pingat, tugu peringatan, loceng & arca luar bangunan§§Medals, monuments, bells & outdoor statues",
        mat: "Gangsa§§Bronze", comp: "90% Kuprum (Cu), 10% Stanum / Timah (Sn)§§90% Copper (Cu), 10% Tin (Sn)",
        props: "Keras, kuat, tahan kakisan cuaca dan mempunyai permukaan berkilat keemasan.§§Hard, strong, resistant to weathering corrosion and has a shiny golden surface.",
        why: "Atom stanum (Sn) yang lebih besar daripada atom kuprum (Cu) mengganggu susunan teratur atom kuprum, menjadikan gangsa jauh lebih keras daripada kuprum tulen serta tahan terhadap pengoksidaan hujan dan udara.§§Larger tin (Sn) atoms disrupt the orderly arrangement of copper (Cu) atoms, making bronze much harder than pure copper and resistant to oxidation by rain and air.",
        vs: "Berbanding kuprum tulen yang lembut dan mudah kemik apabila terhentak.§§Compared to pure copper which is soft and dents easily on impact."
      },
      {
        cat: "Aloi", app: "Alat muzik (trompet/saksofon), tombol pintu, mangga & kunci§§Musical instruments, doorknobs, padlocks & keys",
        mat: "Loyang§§Brass", comp: "70% Kuprum (Cu), 30% Zink (Zn)§§70% Copper (Cu), 30% Zinc (Zn)",
        props: "Keras, kuat, berkilat keemasan, mudah dibentuk dan tahan kakisan.§§Hard, strong, shiny golden, easily shaped and corrosion-resistant.",
        why: "Kehadiran atom zink mengukuhkan struktur atom kuprum supaya tidak mudah haus atau berkarat akibat sentuhan tangan yang lembap, selain menghasilkan sifat akustik (bunyi) yang nyaring untuk alat muzik.§§Zinc atoms strengthen the copper structure so it does not wear or corrode easily from damp hand contact, while giving resonant acoustic properties for musical instruments.",
        vs: "Berbanding besi yang mudah berkarat atau kuprum tulen yang terlalu lembut untuk mekanisme kunci.§§Compared to iron which rusts easily or pure copper which is too soft for lock mechanisms."
      },
      {
        cat: "Aloi", app: "Barangan cenderamata, piala & teko hiasan§§Souvenirs, trophies & decorative teapots",
        mat: "Piuter§§Pewter", comp: "95% Stanum / Timah (Sn), 3.5% Antimoni (Sb), 1.5% Kuprum (Cu)§§95% Tin (Sn), 3.5% Antimony (Sb), 1.5% Copper (Cu)",
        props: "Berkilau seperti perak, kuat, mudah ditempa menjadi ukiran halus dan tahan kakisan.§§Silvery lustre, strong, easily moulded into fine engravings and corrosion-resistant.",
        why: "Penambahan sedikit antimoni dan kuprum meningkatkan kekerasan stanum tulen supaya bentuk ukiran piala/cenderamata kekal kukuh dan tidak mudah kusam.§§Adding small amounts of antimony and copper increases the hardness of pure tin so engraved trophies/souvenirs hold their shape and do not tarnish easily.",
        vs: "Berbanding stanum (timah) tulen yang terlalu lembut untuk mengekalkan bentuk barangan hiasan.§§Compared to pure tin which is too soft to hold the shape of decorative items."
      },

      // === KACA (4) ===
      {
        cat: "Kaca", app: "Kanta teleskop, cermin optik & radas kuarza suhu ultra-tinggi§§Telescope lenses, optical mirrors & ultra-high-temperature quartz ware",
        mat: "Kaca Silika Terlakur§§Fused Silica Glass", comp: "Silika tulen (Silikon dioksida, SiO₂)§§Pure silica (Silicon dioxide, SiO₂)",
        props: "Takat lebur amat tinggi (~1700 °C), tidak mudah mengembang atau mengecut apabila suhu berubah mendadak, dan lut sinar kepada sinar UV.§§Very high melting point (~1700 °C), does not expand or contract easily with sudden temperature changes, and transparent to UV rays.",
        why: "Kestabilan terma yang sangat tinggi menghalang kanta teleskop daripada berubah bentuk apabila suhu persekitaran berubah, memastikan fokus optik sentiasa tepat tanpa retak.§§Very high thermal stability prevents telescope lenses from deforming when ambient temperatures change, keeping optical focus accurate without cracking.",
        vs: "Berbanding kaca soda kapur biasa yang mudah mengembang, herot dan retak pada perubahan suhu melampau.§§Compared to ordinary soda-lime glass which expands, distorts and cracks under extreme temperature changes."
      },
      {
        cat: "Kaca", app: "Botol minuman, balang makanan, cermin tingkap & mentol lampu§§Drink bottles, food jars, windowpanes & light bulbs",
        mat: "Kaca Soda Kapur§§Soda-Lime Glass", comp: "Silika (SiO₂), Natrium karbonat (Na₂CO₃) & Kalsium karbonat (CaCO₃)§§Silica (SiO₂), Sodium carbonate (Na₂CO₃) & Calcium carbonate (CaCO₃)",
        props: "Takat lebur rendah (~1000 °C), mudah dibentuk/ditiup apabila lebur, lut sinar dan murah.§§Low melting point (~1000 °C), easily shaped/blown when molten, transparent and inexpensive.",
        why: "Takat lebur yang rendah menjimatkan tenaga dan kos pengeluaran besar-besaran bagi bekas minuman serta kaca tingkap yang digunakan pada suhu bilik.§§Low melting point saves energy and mass-production costs for beverage containers and window glass used at room temperature.",
        vs: "Tidak sesuai untuk bikar pemanasan makmal kerana mudah retak akibat kejutan haba apabila dipanaskan secara tiba-tiba.§§Unsuitable for laboratory heating beakers because it cracks easily from thermal shock when heated suddenly."
      },
      {
        cat: "Kaca", app: "Bikar, kelalang kon, tabung uji & alat memasak kaca tahan haba§§Beakers, conical flasks, test tubes & heat-resistant glass cookware",
        mat: "Kaca Borosilikat§§Borosilicate Glass", comp: "Silika (SiO₂), Boron oksida (B₂O₃), Natrium oksida (Na₂O) & Aluminium oksida (Al₂O₃)§§Silica (SiO₂), Boron oxide (B₂O₃), Sodium oxide (Na₂O) & Aluminium oxide (Al₂O₃)",
        props: "Pekali pengembangan terma sangat rendah, tahan haba tinggi dan lengai terhadap bahan kimia.§§Very low coefficient of thermal expansion, high heat resistance and chemically inert.",
        why: "Penambahan boron oksida (B₂O₃) merendahkan pengembangan terma kaca supaya radas makmal dan alat memasak tidak mudah retak apabila dipanaskan terus dengan penunu Bunsen atau disejukkan secara mendadak.§§Adding boron oxide (B₂O₃) lowers thermal expansion so laboratory glassware and cookware do not crack easily when heated directly with a Bunsen burner or cooled suddenly.",
        vs: "Berbanding kaca soda kapur yang akan pecah apabila mengalami perubahan suhu yang drastik.§§Compared to soda-lime glass which shatters under drastic temperature changes."
      },
      {
        cat: "Kaca", app: "Prisma optik, kanta kristal, barangan hiasan kristal & perisai sinar-X§§Optical prisms, crystal lenses, decorative crystalware & X-ray shielding",
        mat: "Kaca Plumbum§§Lead Crystal Glass", comp: "Silika (SiO₂), Plumbum(II) oksida (PbO) & Natrium oksida (Na₂O)§§Silica (SiO₂), Lead(II) oxide (PbO) & Sodium oxide (Na₂O)",
        props: "Indeks biasan tinggi, ketumpatan tinggi, sangat berkilau dan mampu menyerap sinaran berbahaya.§§High refractive index, high density, very sparkling and able to absorb harmful radiation.",
        why: "Kehadiran plumbum(II) oksida menggantikan kalsium karbonat menjadikan kaca lebih tumpat dan membiaskan cahaya dengan sangat terang (sesuai untuk prisma dan kristal mewah) serta menghalang sinar-X.§§Lead(II) oxide replacing calcium carbonate makes the glass denser and refracts light brilliantly (ideal for prisms and luxury crystalware) while blocking X-rays.",
        vs: "Berbanding kaca biasa yang kurang berkilau (indeks biasan rendah) dan tidak berupaya menghalang sinaran sinar-X.§§Compared to ordinary glass which has less sparkle (low refractive index) and cannot block X-rays."
      },

      // === SERAMIK (4) ===
      {
        cat: "Seramik", app: "Batu bata binaan, jubin lantai, pasu, tembikar & pinggan mangkuk§§Building bricks, floor tiles, flower pots, pottery & tableware",
        mat: "Seramik Tradisional (Tanah Liat / Kaolin)§§Traditional Ceramic (Clay / Kaolin)", comp: "Aluminosilikat terhidrat (Al₂O₃·2SiO₂·2H₂O)§§Hydrated aluminosilicate (Al₂O₃·2SiO₂·2H₂O)",
        props: "Keras, kuat di bawah mampatan, tahan haba, lengai secara kimia serta penebat haba dan elektrik yang baik.§§Hard, strong under compression, heat-resistant, chemically inert and a good heat and electrical insulator.",
        why: "Tanah liat mudah dibentuk apabila dicampur air dan menjadi keras kekal selepas dibakar pada suhu tinggi. Ia tidak berkarat, mudah dibersihkan dan tahan haba untuk bahan binaan dan perkakas dapur.§§Clay is easily moulded when mixed with water and becomes permanently hard after firing at high temperature. It does not rust, is easy to clean and resists heat for construction materials and kitchenware.",
        vs: "Berbanding logam yang boleh berkarat/mengkonduksikan haba terlalu cepat atau plastik yang mudah melebur apabila terkena makanan panas.§§Compared to metals which can rust/conduct heat too quickly or plastics which melt easily in contact with hot food."
      },
      {
        cat: "Seramik", app: "Cakera brek kereta lumba & cakera pemotong industri§§Racing car brake discs & industrial cutting discs",
        mat: "Seramik Termaju: Silikon Karbida (SiC)§§Advanced Ceramic: Silicon Carbide (SiC)", comp: "Sebatian tak organik Silikon Karbida (SiC)§§Inorganic Silicon Carbide (SiC) compound",
        props: "Sangat keras, tahan geseran melampau dan rintangan tinggi terhadap kejutan haba.§§Extremely hard, resists extreme friction and has high resistance to thermal shock.",
        why: "Geseran semasa membrek pada kelajuan tinggi menghasilkan suhu ekstrem; silikon karbida mengekalkan kekerasan, tidak mudah haus dan tidak meleding atau retak di bawah kejutan haba.§§Friction during high-speed braking generates extreme temperatures; silicon carbide retains hardness, resists wear and does not warp or crack under thermal shock.",
        vs: "Berbanding cakera besi/keluli yang lebih berat, cepat haus dan boleh meleding apabila terlalu panas.§§Compared to iron/steel discs which are heavier, wear out faster and can warp when overheated."
      },
      {
        cat: "Seramik", app: "Implan gigi (korona gigi), sendi tulang tiruan & penebat palam pencucuh§§Dental implants (crowns), artificial bone joints & spark plug insulators",
        mat: "Seramik Termaju: Zirkonia (ZrO₂) / Alumina (Al₂O₃)§§Advanced Ceramic: Zirconia (ZrO₂) / Alumina (Al₂O₃)", comp: "Zirkonium(IV) oksida (ZrO₂) atau Aluminium oksida (Al₂O₃)§§Zirconium(IV) oxide (ZrO₂) or Aluminium oxide (Al₂O₃)",
        props: "Sangat keras, tahan kakisan, lengai secara kimia (bioserasi) dan penebat elektrik unggul.§§Very hard, corrosion-resistant, chemically inert (biocompatible) and superior electrical insulator.",
        why: "Tidak bertindak balas dengan bendalir badan atau makanan berasid, mempunyai rupa semula jadi serta kekuatan mekanikal tinggi untuk menahan daya kunyahan; sifat penebat elektrik dan haba tinggi juga sesuai bagi palam pencucuh enjin.§§Does not react with body fluids or acidic food, has a natural appearance and high mechanical strength to withstand chewing forces; high electrical and thermal insulation also suits engine spark plugs.",
        vs: "Berbanding logam biasa yang boleh terkakis dalam mulut/badan atau mengalirkan haba panas/sejuk terus ke saraf gigi.§§Compared to ordinary metals which can corrode in the mouth/body or conduct hot/cold heat directly to dental nerves."
      },
      {
        cat: "Seramik", app: "Mata gerudi perlombongan & cincin tahan calar§§Mining drill bits & scratch-resistant rings",
        mat: "Seramik Termaju: Tungsten Karbida (WC)§§Advanced Ceramic: Tungsten Carbide (WC)", comp: "Sebatian Tungsten Karbida (WC)§§Tungsten Carbide (WC) compound",
        props: "Kekerasan sangat tinggi, tahan lelasan (calar) dan takat lebur amat tinggi.§§Very high hardness, abrasion (scratch) resistance and extremely high melting point.",
        why: "Mampu menggerudi batuan keras dan logam tanpa cepat tumpul atau berubah bentuk akibat haba geseran tinggi.§§Capable of drilling hard rock and metal without dulling quickly or deforming from high frictional heat.",
        vs: "Berbanding keluli biasa yang cepat tumpul dan lembut pada suhu geseran tinggi.§§Compared to ordinary steel which dulls quickly and softens at high frictional temperatures."
      },

      // === BAHAN KOMPOSIT (5) ===
      {
        cat: "Komposit", app: "Tiang jambatan, empangan & bangunan pencakar langit§§Bridge pillars, dams & skyscrapers",
        mat: "Konkrit yang Diperkukuhkan§§Reinforced Concrete", comp: "Matriks: Konkrit (simen, pasir, batu kelikir) + Pengukuhan: Batang keluli / jejaring dawai§§Matrix: Concrete (cement, sand, gravel) + Reinforcement: Steel rods / wire mesh",
        props: "Kekuatan mampatan tinggi, kekuatan regangan tinggi dan tahan kakisan.§§High compressive strength, high tensile strength and corrosion-resistant.",
        why: "Konkrit tulen kuat menahan daya mampatan tetapi lemah terhadap daya regangan (mudah retak). Gabungan bersama tetulang keluli (kuat menahan regangan) menghasilkan struktur binaan yang mampu menampung beban berat dan gegaran.§§Plain concrete withstands compression well but is weak under tension (cracks easily). Combining it with steel reinforcement (high tensile strength) yields a building structure able to withstand heavy loads and vibrations.",
        vs: "Berbanding konkrit biasa tanpa tetulang yang mudah retak/patah apabila mengalami lenturan.§§Compared to ordinary unreinforced concrete which cracks/breaks easily under bending."
      },
      {
        cat: "Komposit", app: "Badan bot laju, topi keledar keselamatan, tangki air & papan luncur§§Speedboat hulls, safety helmets, water tanks & surfboards",
        mat: "Kaca Gentian§§Fibreglass", comp: "Matriks: Plastik (polimer) + Pengukuhan: Gentian kaca§§Matrix: Plastic (polymer) + Reinforcement: Glass fibres",
        props: "Ringan (ketumpatan rendah), kekuatan regangan tinggi, tahan hentakan, mudah diacukan dan tahan kakisan.§§Light (low density), high tensile strength, impact-resistant, easily moulded and corrosion-resistant.",
        why: "Plastik tulen lemah dan mudah pecah manakala kaca tulen berat dan rapuh. Apabila digabungkan, kaca gentian menjadi ringan, kukuh, kalis air laut serta selamat menyerap hentakan bagi topi keledar dan badan bot.§§Pure plastic is weak and breaks easily while pure glass is heavy and brittle. Combined, fibreglass becomes light, strong, seawater-resistant and safely absorbs impacts for helmets and boat hulls.",
        vs: "Berbanding keluli (berat & berkarat dalam air masin) atau plastik tulen (tidak cukup kuat).§§Compared to steel (heavy & rusts in saltwater) or pure plastic (not strong enough)."
      },
      {
        cat: "Komposit", app: "Kabel internet berkelajuan tinggi, telekomunikasi & endoskop perubatan§§High-speed internet cables, telecommunications & medical endoscopes",
        mat: "Gentian Optik§§Optical Fibre", comp: "Teras: Kaca silika (indeks biasan tinggi) + Pembalut: Kaca/plastik (indeks biasan rendah) + Jaket pelindung plastik§§Core: Silica glass (high refractive index) + Cladding: Glass/plastic (low refractive index) + Plastic protective jacket",
        props: "Menghantar isyarat cahaya pada kelajuan tinggi, kapasiti data besar, kehilangan isyarat minimum dan kebal gangguan elektromagnet.§§Transmits light signals at high speed, large data capacity, minimal signal loss and immune to electromagnetic interference.",
        why: "Perbezaan indeks biasan antara teras dan pembalut membolehkan pantulan dalam penuh berlaku secara berterusan, menghantar data jarak jauh dengan sangat pantas melalui gentian halus yang fleksibel.§§The refractive index difference between core and cladding enables continuous total internal reflection, transmitting long-distance data very rapidly through thin flexible fibres.",
        vs: "Berbanding kabel dawai kuprum yang lebih berat, lebih perlahan dan mudah terganggu oleh gelombang elektromagnet.§§Compared to copper wire cables which are heavier, slower and easily disrupted by electromagnetic waves."
      },
      {
        cat: "Komposit", app: "Kanta cermin mata pintar, cermin kereta & tingkap bangunan moden§§Smart spectacle lenses, car windshields & modern building windows",
        mat: "Kaca Fotokromik§§Photochromic Glass", comp: "Matriks: Kaca + Pengukuhan: Hablur argentum klorida (AgCl) / argentum halida & kuprum(I) klorida (CuCl)§§Matrix: Glass + Reinforcement: Silver chloride (AgCl) / silver halide & copper(I) chloride (CuCl) crystals",
        props: "Menjadi gelap apabila terdedah kepada cahaya matahari (sinar UV) dan kembali lut sinar di tempat malap.§§Darkens when exposed to sunlight (UV rays) and turns transparent again in dim light.",
        why: "Sinar UV menukarkan ion Ag⁺ kepada atom argentum (Ag) yang menghalang laluan cahaya untuk melindungi mata daripada silau dan sinar UV berbahaya; apabila berada di tempat gelap, tindak balas berbalik menjadikan kanta jernih semula.§§UV rays convert Ag⁺ ions into silver atoms (Ag) that block light to protect eyes from glare and harmful UV; in the dark, the reverse reaction turns the lens clear again.",
        vs: "Berbanding kaca tingkap atau cermin mata biasa yang tidak dapat melaras keamatan cahaya secara automatik.§§Compared to ordinary window or spectacle glass which cannot adjust light intensity automatically."
      },
      {
        cat: "Komposit", app: "Kereta api peluru Maglev, mesin MRI hospital & pemecut zarah§§Maglev bullet trains, hospital MRI machines & particle accelerators",
        mat: "Superkonduktor (cth: YBCO)§§Superconductor (e.g. YBCO)", comp: "Bahan komposit seramik superkonduktor — Yttrium Barium Kuprum Oksida (YBCO)§§Superconducting ceramic composite — Yttrium Barium Copper Oxide (YBCO)",
        props: "Rintangan elektrik sifar (0 Ω) pada suhu sangat rendah (suhu genting) tanpa kehilangan tenaga sebagai haba.§§Zero electrical resistance (0 Ω) at very low temperature (critical temperature) with no energy loss as heat.",
        why: "Rintangan sifar membolehkan arus elektrik yang amat besar mengalir secara berterusan untuk menjana medan magnet super kuat bagi mengapungkan kereta api Maglev dan menghasilkan imej pengimejan MRI yang sangat jelas.§§Zero resistance allows huge electric currents to flow continuously to generate super-strong magnetic fields that levitate Maglev trains and produce ultra-clear MRI scans.",
        vs: "Berbanding konduktor kuprum biasa yang mengalami rintangan elektrik dan membazirkan tenaga sebagai haba lampau.§§Compared to ordinary copper conductors which suffer electrical resistance and waste energy as excess heat."
      }
    ];

    let mode = "advisor"; // advisor | quiz
    let catFilter = "Semua";
    let selIdx = 0;
    let quizItem = MATERIALS[0];
    let quizOpts = [];
    let quizAnswered = false;
    let quizScore = 0;
    let quizTotal = 0;

    function pickNewQuiz() {
      const idx = Math.floor(Math.random() * MATERIALS.length);
      quizItem = MATERIALS[idx];
      const others = MATERIALS.filter((_, i) => i !== idx).sort(() => Math.random() - 0.5).slice(0, 3);
      quizOpts = [quizItem, ...others].sort(() => Math.random() - 0.5);
      quizAnswered = false;
    }

    function render() {
      const filtered = catFilter === "Semua" ? MATERIALS : MATERIALS.filter((m) => m.cat === catFilter);
      if (selIdx >= filtered.length) selIdx = 0;
      const cur = filtered[selIdx] || MATERIALS[0];

      const catCounts = {
        Semua: MATERIALS.length,
        Aloi: MATERIALS.filter((m) => m.cat === "Aloi").length,
        Kaca: MATERIALS.filter((m) => m.cat === "Kaca").length,
        Seramik: MATERIALS.filter((m) => m.cat === "Seramik").length,
        Komposit: MATERIALS.filter((m) => m.cat === "Komposit").length
      };

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row" style="justify-content:space-between;">
            <div class="btn-row">
              <button id="alModeAdv" class="btn btn-sm ${mode === "advisor" ? "btn-lime" : "btn-dark"}" type="button">🔍 Penasihat Bahan (${MATERIALS.length} Contoh KSSM) <em class="bi-en-inline">Material Advisor</em></button>
              <button id="alModeQuiz" class="btn btn-sm ${mode === "quiz" ? "btn-lime" : "btn-dark"}" type="button">🎯 Uji Pemilihan &amp; Justifikasi KBAT <em class="bi-en-inline">HOTS Justification Quiz</em></button>
            </div>
            ${mode === "quiz" ? `<span class="hero-pill pill-lime">Skor KBAT <em class="bi-en-inline">HOTS Score</em>: ${quizScore}/${quizTotal}</span>` : ""}
          </div>

          ${
            mode === "advisor"
              ? `
                <div class="btn-row">
                  ${Object.keys(catCounts).map((c) => `<button type="button" data-alcat="${c}" class="btn btn-sm ${catFilter === c ? "btn-pink" : "btn-dark"} al-cat-btn">${biInline(CAT_LABELS[c])} (${catCounts[c]})</button>`).join("")}
                </div>
                <div>
                  <small style="color:#94a3b8;font-weight:700;display:block;margin-bottom:0.3rem;">Pilih Aplikasi Kejuruteraan / Kegunaan Harian <em class="bi-en-inline">Select Engineering Application / Daily Use</em>:</small>
                  <select id="alloySel" class="select-field">${filtered.map((a, i) => `<option value="${i}" ${i === selIdx ? "selected" : ""}>[${biPlain(CAT_LABELS[a.cat] || a.cat)}] ${biPlain(a.app)}</option>`).join("")}</select>
                </div>
                <div class="sim-subpanel stack-sm" style="border-color:#3b82f6;">
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
                    <span class="hero-pill pill-lime">${biInline((CAT_LABELS[cur.cat] || cur.cat).toUpperCase())}</span>
                    <strong style="color:#c8ff2e;font-size:1.05rem;">${biInline(cur.mat)}</strong>
                  </div>
                  <div class="eq-box" style="font-size:0.8rem;">Komposisi / Komponen <em class="bi-en-inline">Composition / Components</em>: ${escapeHtml(cur.comp)}</div>
                  <div class="grid-2" style="font-size:0.83rem;">
                    <div style="background:#0f172a;border:1px solid #334155;border-radius:10px;padding:0.7rem 0.85rem;">
                      <strong style="color:#38bdf8;display:block;margin-bottom:0.2rem;">✨ Sifat Istimewa Bahan <em class="bi-en-inline">Special Properties</em>:</strong>
                      <p style="color:#e2e8f0;line-height:1.55;">${escapeHtml(cur.props)}</p>
                    </div>
                    <div style="background:#0f172a;border:1px solid #334155;border-radius:10px;padding:0.7rem 0.85rem;">
                      <strong style="color:#fbbf24;display:block;margin-bottom:0.2rem;">⚖️ Perbandingan Bahan Asal / Alternatif <em class="bi-en-inline">Comparison vs Original / Alternative</em>:</strong>
                      <p style="color:#cbd5e1;line-height:1.55;">${escapeHtml(cur.vs)}</p>
                    </div>
                  </div>
                  <div style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.35);border-radius:10px;padding:0.75rem 0.9rem;font-size:0.84rem;">
                    <strong style="color:#6ee7b7;display:block;margin-bottom:0.22rem;">📖 Sebab &amp; Justifikasi Pemilihan (Skema Esei SPM KSSM) <em class="bi-en-inline">Reason &amp; Selection Justification</em>:</strong>
                    <p style="color:#f1f5f9;line-height:1.6;">${escapeHtml(cur.why)}</p>
                  </div>
                </div>
              `
              : `
                <div class="sim-subpanel stack-sm" style="border-color:#f59e0b;">
                  <span class="hero-pill pill-amber">SOALAN KBAT PEMILIHAN BAHAN <em class="bi-en-inline">HOTS MATERIAL SELECTION</em></span>
                  <p style="font-size:0.92rem;color:#f8fafc;line-height:1.55;">Seorang jurutera perlu memilih bahan buatan industri yang paling sesuai untuk menghasilkan <em class="bi-en-inline">An engineer needs to select the most suitable manufactured material to make</em>: <strong style="color:#c8ff2e;">${biInline(quizItem.app)}</strong>. Apakah bahan terbaik? <em class="bi-en-inline">What is the best material?</em></p>
                  <div class="grid-2">
                    ${quizOpts
                      .map(
                        (opt, i) => `
                      <button type="button" data-qopt="${i}" class="btn btn-dark btn-sm al-qopt-btn" style="justify-content:flex-start;text-align:left;padding:0.65rem 0.8rem;" ${quizAnswered ? "disabled" : ""}>
                        <span><strong>${String.fromCharCode(65 + i)}.</strong> ${biInline(opt.mat)} <small style="opacity:0.72;">(${biInline(CAT_LABELS[opt.cat] || opt.cat, true)})</small></span>
                      </button>
                    `
                      )
                      .join("")}
                  </div>
                  <div id="alQuizFb"></div>
                </div>
              `
          }
        </div>
      `;

      el.querySelector("#alModeAdv").addEventListener("click", () => { mode = "advisor"; render(); });
      el.querySelector("#alModeQuiz").addEventListener("click", () => { mode = "quiz"; pickNewQuiz(); render(); });

      el.querySelectorAll(".al-cat-btn").forEach((b) => b.addEventListener("click", () => { catFilter = b.dataset.alcat; selIdx = 0; render(); }));
      const selEl = el.querySelector("#alloySel");
      if (selEl) selEl.addEventListener("change", (e) => { selIdx = +e.target.value; render(); });

      el.querySelectorAll(".al-qopt-btn").forEach((b) => {
        b.addEventListener("click", () => {
          if (quizAnswered) return;
          quizAnswered = true;
          quizTotal++;
          const picked = quizOpts[+b.dataset.qopt];
          const ok = picked.mat === quizItem.mat;
          if (ok) quizScore++;
          el.querySelectorAll(".al-qopt-btn").forEach((x) => { x.disabled = true; });
          const fb = el.querySelector("#alQuizFb");
          fb.innerHTML = `
            <div style="margin-top:0.5rem;padding:0.8rem 0.95rem;border-radius:10px;background:${ok ? "rgba(16,185,129,0.16)" : "rgba(244,63,94,0.16)"};border:1px solid ${ok ? "#10b981" : "#f43f5e"};font-size:0.83rem;line-height:1.58;">
              <strong style="color:${ok ? "#6ee7b7" : "#fda4af"};">${ok ? "✓ TEPAT! <em class=\"bi-en-inline\">CORRECT!</em>" : `✕ Kurang tepat. Jawapan terbaik ialah ${biInline(quizItem.mat)} (${biInline(CAT_LABELS[quizItem.cat] || quizItem.cat, true)}). <em class="bi-en-inline">Not quite right.</em>`}</strong>
              <p style="margin-top:0.3rem;color:#f1f5f9;"><strong>Komposisi <em class="bi-en-inline">Composition</em>:</strong> ${escapeHtml(quizItem.comp)}</p>
              <p style="margin-top:0.25rem;color:#f1f5f9;"><strong>Justifikasi SPM <em class="bi-en-inline">SPM Justification</em>:</strong> ${escapeHtml(quizItem.why)}</p>
              <p style="margin-top:0.25rem;color:#cbd5e1;"><strong>Perbandingan <em class="bi-en-inline">Comparison</em>:</strong> ${escapeHtml(quizItem.vs)}</p>
              <button id="alNextQuizBtn" class="btn btn-lime btn-sm" type="button" style="margin-top:0.55rem;">Soalan Seterusnya <em class="bi-en-inline">Next Question</em> →</button>
            </div>
          `;
          fb.querySelector("#alNextQuizBtn").addEventListener("click", () => { pickNewQuiz(); render(); });
        });
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     (M) T5 B1: MAKMAL INTERAKTIF SEL KIMIA RINGKAS & NILAI VOLTAN E°sel (SP 9.3.1)
     ------------------------------------------------------------------------ */
  function mountGalvanicSim(el) {
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    const metals = [
      { sym: "Mg", name: "Magnesium", nameEn: "Magnesium", ion: "Mg²⁺", e: 2, e0: -2.38, col: "#e2e8f0", solCol: "rgba(226,232,240,0.22)", salt: "Mg(NO₃)₂" },
      { sym: "Al", name: "Aluminium", nameEn: "Aluminium", ion: "Al³⁺", e: 3, e0: -1.66, col: "#cbd5e1", solCol: "rgba(226,232,240,0.22)", salt: "Al(NO₃)₃" },
      { sym: "Zn", name: "Zink", nameEn: "Zinc", ion: "Zn²⁺", e: 2, e0: -0.76, col: "#94a3b8", solCol: "rgba(226,232,240,0.22)", salt: "Zn(NO₃)₂" },
      { sym: "Fe", name: "Ferum", nameEn: "Iron", ion: "Fe²⁺", e: 2, e0: -0.44, col: "#64748b", solCol: "rgba(187,247,208,0.28)", salt: "FeSO₄" },
      { sym: "Pb", name: "Plumbum", nameEn: "Lead", ion: "Pb²⁺", e: 2, e0: -0.13, col: "#475569", solCol: "rgba(226,232,240,0.22)", salt: "Pb(NO₃)₂" },
      { sym: "Cu", name: "Kuprum", nameEn: "Copper", ion: "Cu²⁺", e: 2, e0: 0.34, col: "#d97706", solCol: "rgba(56,189,248,0.34)", salt: "CuSO₄" },
      { sym: "Ag", name: "Argentum", nameEn: "Silver", ion: "Ag⁺", e: 1, e0: 0.80, col: "#f8fafc", solCol: "rgba(226,232,240,0.24)", salt: "AgNO₃" }
    ];
    let leftIdx = 2, rightIdx = 5; // Zn + Cu (Sel Daniell lalai)
    let bridgeIn = true;
    let swOn = true;

    function fmtE0(v) { return `${v > 0 ? "+" : ""}${v.toFixed(2)} V`; }

    function render() {
      const L = metals[leftIdx], R = metals[rightIdx];
      const same = leftIdx === rightIdx;
      const active = !same && bridgeIn && swOn;
      const leftIsAnode = L.e0 < R.e0;
      const anod = leftIsAnode ? L : R;
      const katod = leftIsAnode ? R : L;
      const vSel = active ? +(katod.e0 - anod.e0).toFixed(2) : 0;
      const flowCls = !active ? "" : leftIsAnode ? "electron-flow-right" : "electron-flow-left";

      // Imbangkan persamaan ion keseluruhan
      const lcm = (anod.e * katod.e) / gcd(anod.e, katod.e);
      const mA = lcm / anod.e;
      const mK = lcm / katod.e;
      const cA = mA > 1 ? String(mA) : "";
      const cK = mK > 1 ? String(mK) : "";
      const overallEq = `${cA}${anod.sym}(p) + ${cK}${katod.ion}(ak) → ${cA}${anod.ion}(ak) + ${cK}${katod.sym}(p)`;
      const cellNotation = `${anod.sym}(p) | ${anod.ion}(ak, 1.0 mol dm⁻³) || ${katod.ion}(ak, 1.0 mol dm⁻³) | ${katod.sym}(p)`;

      const lWidth = active ? (leftIsAnode ? 9 : 18) : 14;
      const rWidth = active ? (!leftIsAnode ? 9 : 18) : 14;
      const optLabel = (m) => `${m.name === m.nameEn ? m.name : `${m.name} / ${m.nameEn}`} (${m.sym}) / ${m.salt} [${fmtE0(m.e0)}]`;

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="grid-2">
            <div>
              <small style="color:#94a3b8;font-weight:700;">Elektrod &amp; Larutan Kiri <em class="bi-en-inline">Left Electrode &amp; Solution</em></small>
              <select id="gL" class="select-field">${metals.map((m, i) => `<option value="${i}" ${i === leftIdx ? "selected" : ""}>${optLabel(m)}</option>`).join("")}</select>
            </div>
            <div>
              <small style="color:#94a3b8;font-weight:700;">Elektrod &amp; Larutan Kanan <em class="bi-en-inline">Right Electrode &amp; Solution</em></small>
              <select id="gR" class="select-field">${metals.map((m, i) => `<option value="${i}" ${i === rightIdx ? "selected" : ""}>${optLabel(m)}</option>`).join("")}</select>
            </div>
          </div>

          <div class="btn-row">
            <button id="gBridgeBtn" class="btn btn-sm ${bridgeIn ? "btn-lime" : "btn-dark"}" type="button">🌉 Titian Garam <em class="bi-en-inline">Salt Bridge</em> (KNO₃): ${bridgeIn ? "DIPASANG <em class=\"bi-en-inline\">CONNECTED</em>" : "DITANGGALKAN <em class=\"bi-en-inline\">REMOVED</em>"}</button>
            <button id="gSwBtn" class="btn btn-sm ${swOn ? "btn-pink" : "btn-dark"}" type="button">⚡ Suis Litar <em class="bi-en-inline">Circuit Switch</em>: ${swOn ? "TUTUP (ON) <em class=\"bi-en-inline\">CLOSED</em>" : "BUKA (OFF) <em class=\"bi-en-inline\">OPEN</em>"}</button>
          </div>

          <svg viewBox="0 0 480 185" style="width:100%;max-height:205px;background:#020617;border-radius:12px;border:1.5px solid #334155;">
            <!-- Bikar Kiri & Kanan -->
            <rect x="64" y="68" width="112" height="84" rx="7" fill="${L.solCol}" stroke="#94a3b8" stroke-width="2"/>
            <rect x="304" y="68" width="112" height="84" rx="7" fill="${R.solCol}" stroke="#94a3b8" stroke-width="2"/>
            <text x="120" y="144" text-anchor="middle" fill="#cbd5e1" font-size="8.5">${L.salt}(ak/aq)</text>
            <text x="360" y="144" text-anchor="middle" fill="#cbd5e1" font-size="8.5">${R.salt}(ak/aq)</text>

            <!-- Titian Garam -->
            ${
              bridgeIn
                ? `<path d="M150 96 L150 56 L330 56 L330 96" fill="none" stroke="#e2e8f0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
                   <path d="M150 96 L150 56 L330 56 L330 96" fill="none" stroke="#64748b" stroke-width="5" stroke-dasharray="3 3"/>
                   <text x="240" y="48" text-anchor="middle" fill="#94a3b8" font-size="8" font-weight="700">Titian Garam / Salt Bridge (KNO₃)</text>`
                : `<text x="240" y="54" text-anchor="middle" fill="#fb7185" font-size="8.5" font-weight="800">✕ Tiada Titian Garam / No Salt Bridge!</text>`
            }

            <!-- Elektrod Kiri & Kanan (menipis di anod, menebal di katod) -->
            <rect x="${108 - lWidth / 2}" y="42" width="${lWidth}" height="78" rx="2" fill="${L.col}" stroke="#0f172a" stroke-width="1.2"/>
            <rect x="${372 - rWidth / 2}" y="42" width="${rWidth}" height="78" rx="2" fill="${R.col}" stroke="#0f172a" stroke-width="1.2"/>

            <!-- Wayar luar & arah aliran elektron -->
            <polyline points="108,42 108,20 372,20 372,42" fill="none" stroke="${active ? "#c8ff2e" : "#475569"}" stroke-width="2.8" class="${flowCls}"/>
            ${active ? `<text x="172" y="14" text-anchor="middle" fill="#c8ff2e" font-size="9" font-weight="800">${leftIsAnode ? "e⁻ ──▶" : "◀── e⁻"}</text><text x="308" y="14" text-anchor="middle" fill="#c8ff2e" font-size="9" font-weight="800">${leftIsAnode ? "e⁻ ──▶" : "◀── e⁻"}</text>` : ""}

            <!-- Voltmeter -->
            <circle cx="240" cy="20" r="16" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>
            <text x="240" y="24" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="800">${vSel.toFixed(2)}V</text>

            <!-- Label Terminal -->
            <text x="120" y="172" text-anchor="middle" fill="${!active ? "#94a3b8" : leftIsAnode ? "#fda4af" : "#86efac"}" font-size="9.2" font-weight="800">${L.sym} ${same ? "(Sama / Same)" : leftIsAnode ? "(ANOD / ANODE −)" : "(KATOD / CATHODE +)"}</text>
            <text x="360" y="172" text-anchor="middle" fill="${!active ? "#94a3b8" : !leftIsAnode ? "#fda4af" : "#86efac"}" font-size="9.2" font-weight="800">${R.sym} ${same ? "(Sama / Same)" : !leftIsAnode ? "(ANOD / ANODE −)" : "(KATOD / CATHODE +)"}</text>
          </svg>

          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;line-height:1.6;">
            ${
              same
                ? `<p style="color:#fbbf24;font-weight:700;">✕ Kedua-dua elektrod adalah logam yang sama (${L.sym}, E° = ${fmtE0(L.e0)}). Tiada perbezaan keupayaan elektrod piawai (E°sel = 0.00 V), maka tiada pemindahan elektron berlaku.<span class="bi-en">Both electrodes are the same metal (${L.sym}, E° = ${fmtE0(L.e0)}). There is no difference in standard electrode potential (E°cell = 0.00 V), so no electron transfer occurs.</span></p>`
                : !bridgeIn
                  ? `<p style="color:#fb7185;font-weight:700;">✕ Titian garam ditanggalkan! Bacaan voltmeter = 0.00 V. <strong>Sebab:</strong> Titian garam (cth. KNO₃(ak)) wajib ada untuk membenarkan pengaliran ion bagi melengkapkan litar dan mengekalkan keneutralan elektrik dalam kedua-dua sel setengah.<span class="bi-en">Salt bridge removed! Voltmeter reading = 0.00 V. <strong>Reason:</strong> A salt bridge (e.g. KNO₃(aq)) is required to allow ion flow to complete the circuit and maintain electrical neutrality in both half-cells.</span></p>`
                  : !swOn
                    ? `<p style="color:#94a3b8;">Suis litar terbuka. Tutup suis untuk membolehkan elektron mengalir melalui litar luar dari anod ke katod.<span class="bi-en">Circuit switch is open. Close the switch to allow electrons to flow through the external circuit from anode to cathode.</span></p>`
                    : `
                      <div class="readout-row three">
                        <div class="readout-card"><span>VOLTAN SEL <em class="bi-en-inline">CELL VOLTAGE</em> (E°sel)</span><strong>+${vSel.toFixed(2)} V</strong></div>
                        <div class="readout-card"><span>ANOD <em class="bi-en-inline">ANODE</em> (TERMINAL −)</span><strong style="color:#fda4af;">${anod.sym} (${fmtE0(anod.e0)})</strong></div>
                        <div class="readout-card"><span>KATOD <em class="bi-en-inline">CATHODE</em> (TERMINAL +)</span><strong style="color:#86efac;">${katod.sym} (${fmtE0(katod.e0)})</strong></div>
                      </div>
                      <div class="eq-box" style="font-size:0.8rem;">Anod (−) Pengoksidaan <em class="bi-en-inline">Oxidation</em>: ${anod.sym}(p) → ${anod.ion}(ak) + ${anod.e > 1 ? anod.e : ""}e⁻<br/>Katod (+) Penurunan <em class="bi-en-inline">Reduction</em>: ${katod.ion}(ak) + ${katod.e > 1 ? katod.e : ""}e⁻ → ${katod.sym}(p)<br/>Persamaan Ion <em class="bi-en-inline">Ionic Equation</em>: ${overallEq}<br/>Notasi Sel <em class="bi-en-inline">Cell Notation</em>: ${cellNotation}</div>
                      <div style="background:rgba(15,23,42,0.72);border:1px solid #334155;border-radius:10px;padding:0.75rem 0.9rem;color:#e2e8f0;">
                        <strong style="color:#93c5fd;display:block;margin-bottom:0.3rem;">📖 Penerangan &amp; Sebab Mengikut Skema SPM KSSM <em class="bi-en-inline">SPM KSSM Explanation &amp; Reasons</em>:</strong>
                        <ol style="margin:0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.28rem;">
                          <li><strong>Penentuan Terminal:</strong> Nilai E° bagi <strong>${anod.sym} (${fmtE0(anod.e0)}) lebih negatif</strong> daripada <strong>${katod.sym} (${fmtE0(katod.e0)})</strong>. Maka, <strong>${anod.sym}</strong> lebih cenderung menderma elektron dan bertindak sebagai <strong>terminal negatif (Anod)</strong>, manakala <strong>${katod.sym}</strong> ialah <strong>terminal positif (Katod)</strong>.<span class="bi-en"><strong>Terminal Determination:</strong> The E° value of <strong>${anod.sym} (${fmtE0(anod.e0)}) is more negative</strong> than <strong>${katod.sym} (${fmtE0(katod.e0)})</strong>. Thus, <strong>${anod.sym}</strong> has a greater tendency to donate electrons and acts as the <strong>negative terminal (Anode)</strong>, while <strong>${katod.sym}</strong> is the <strong>positive terminal (Cathode)</strong>.</span></li>
                          <li><strong>Di Anod (−):</strong> Atom ${anod.sym} mengalami <strong>pengoksidaan</strong> (menderma ${anod.e}e⁻ membentuk ion ${anod.ion}) → elektrod ${anod.sym} <strong>menipis</strong>. ${anod.sym} ialah <strong>agen penurunan</strong>.<span class="bi-en"><strong>At Anode (−):</strong> ${anod.sym} atoms undergo <strong>oxidation</strong> (donate ${anod.e}e⁻ forming ${anod.ion} ions) → ${anod.sym} electrode <strong>becomes thinner</strong>. ${anod.sym} is the <strong>reducing agent</strong>.</span></li>
                          <li><strong>Aliran Elektron:</strong> Elektron mengalir melalui litar luar dari <strong>elektrod ${anod.sym} (anod) ke elektrod ${katod.sym} (katod)</strong>.<span class="bi-en"><strong>Electron Flow:</strong> Electrons flow through the external circuit from <strong>${anod.sym} electrode (anode) to ${katod.sym} electrode (cathode)</strong>.</span></li>
                          <li><strong>Di Katod (+):</strong> Ion ${katod.ion} menerima ${katod.e}e⁻ dan mengalami <strong>penurunan</strong> membentuk atom ${katod.sym} → enapan logam ${katod.sym} terbentuk dan elektrod ${katod.sym} <strong>menebal</strong>. Ion ${katod.ion} ialah <strong>agen pengoksidaan</strong>.<span class="bi-en"><strong>At Cathode (+):</strong> ${katod.ion} ions accept ${katod.e}e⁻ and undergo <strong>reduction</strong> to form ${katod.sym} atoms → ${katod.sym} metal deposits and ${katod.sym} electrode <strong>becomes thicker</strong>. ${katod.ion} is the <strong>oxidising agent</strong>.</span></li>
                          <li><strong>Pengiraan Voltan:</strong> E°sel = E°katod − E°anod = (${fmtE0(katod.e0)}) − (${fmtE0(anod.e0)}) = <strong>+${vSel.toFixed(2)} V</strong>. Semakin jauh jarak antara dua logam dalam Siri E°, semakin tinggi nilai voltan sel!<span class="bi-en"><strong>Voltage Calculation:</strong> E°cell = E°cathode − E°anode = (${fmtE0(katod.e0)}) − (${fmtE0(anod.e0)}) = <strong>+${vSel.toFixed(2)} V</strong>. The further apart two metals are in the E° series, the higher the cell voltage!</span></li>
                        </ol>
                      </div>
                    `
            }
          </div>
        </div>
      `;
      el.querySelector("#gL").addEventListener("change", (e) => { leftIdx = +e.target.value; render(); });
      el.querySelector("#gR").addEventListener("change", (e) => { rightIdx = +e.target.value; render(); });
      el.querySelector("#gBridgeBtn").addEventListener("click", () => { bridgeIn = !bridgeIn; render(); });
      el.querySelector("#gSwBtn").addEventListener("click", () => { swOn = !swOn; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (N) T5 B1: MAKMAL INTERAKTIF PENGARATAN BESI (EKSP 1E) & ELEKTROLISIS PbBr2 (AKT 1E)
     ------------------------------------------------------------------------ */
  function mountRedoxSuiteSim(el) {
    let mode = "rust", selectedMetal = "Mg", day1 = true;
    let melted = false, pbSw = true;

    const rustData = {
      Kawalan: {
        label: "Fe Sahaja (Kawalan)", e0: "—", coilCol: "none",
        col: "Sedikit tompokan BIRU TUA dan sedikit merah jambu", tubeCol: "#3b82f6",
        status: "BERKARAT SEDERHANA", statusCol: "#fbbf24",
        oxEq: "Fe(p) → Fe²⁺(ak) + 2e⁻", redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
        why: "Tanpa sentuhan logam lain, paku besi mengalami pengaratan biasa apabila bersentuh dengan air dan oksigen terlarut dalam agar-agar. Ion Fe²⁺ dikesan oleh K₃[Fe(CN)₆] menghasilkan sedikit warna biru tua."
      },
      Mg: {
        label: "Fe + Mg", e0: "−2.38 V", coilCol: "#e2e8f0",
        col: "Warna MERAH JAMBU sangat pekat; TIADA tompokan biru tua", tubeCol: "#ec4899",
        status: "BESI DILINDUNGI (TIADA PENGARATAN)", statusCol: "#6ee7b7",
        oxEq: "Mg(p) → Mg²⁺(ak) + 2e⁻  (Mg terkakis menggantikan Fe)", redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
        why: "Magnesium (E° = −2.38 V) jauh lebih elektropositif daripada besi (E° = −0.44 V). Atom Mg lebih cenderung menderma elektron dan dioksidakan terlebih dahulu sebagai logam korban. Tiada ion Fe²⁺ terbentuk (tiada biru tua), manakala ion OH⁻ yang banyak menukarkan fenolftalein kepada merah jambu pekat."
      },
      Zn: {
        label: "Fe + Zn", e0: "−0.76 V", coilCol: "#cbd5e1",
        col: "Warna MERAH JAMBU pekat; TIADA tompokan biru tua", tubeCol: "#f472b6",
        status: "BESI DILINDUNGI (PENGGALVANIAN)", statusCol: "#6ee7b7",
        oxEq: "Zn(p) → Zn²⁺(ak) + 2e⁻  (Zn terkakis menggantikan Fe)", redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
        why: "Zink (E° = −0.76 V) lebih elektropositif daripada besi (E° = −0.44 V). Atom Zn menderma elektron membentuk ion Zn²⁺ lalu mencegah pengoksidaan atom besi. Prinsip ini digunakan dalam penggalvanian bumbung besi dan perlindungan logam korban pada badan kapal."
      },
      Sn: {
        label: "Fe + Sn", e0: "−0.14 V", coilCol: "#94a3b8",
        col: "Tompokan BIRU TUA yang banyak di sekeliling paku besi", tubeCol: "#2563eb",
        status: "PENGARATAN BESI DIPERCEPAT", statusCol: "#fda4af",
        oxEq: "Fe(p) → Fe²⁺(ak) + 2e⁻  (Besi teroksida lebih cepat!)", redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
        why: "Stanum/timah (E° = −0.14 V) kurang elektropositif daripada besi (E° = −0.44 V). Oleh itu, atom besi lebih cenderung menderma elektron dan dioksidakan membentuk banyak ion Fe²⁺ yang bertindak balas dengan K₃[Fe(CN)₆] menghasilkan tompokan biru tua. (Sebab itulah tin makanan bersadur timah cepat berkarat jika tercalar!)"
      },
      Cu: {
        label: "Fe + Cu", e0: "+0.34 V", coilCol: "#d97706",
        col: "Tompokan BIRU TUA SANGAT PEKAT di seluruh paku besi", tubeCol: "#1e3a8a",
        status: "PENGARATAN BESI SANGAT CEPAT", statusCol: "#fb7185",
        oxEq: "Fe(p) → Fe²⁺(ak) + 2e⁻  (Pengoksidaan Fe amat pesat!)", redEq: "O₂(g) + 2H₂O(ce) + 4e⁻ → 4OH⁻(ak)",
        why: "Kuprum (E° = +0.34 V) jauh kurang elektropositif daripada besi (E° = −0.44 V). Perbezaan nilai E° yang besar mempercepat pemindahan elektron daripada besi ke kuprum, menghasilkan kepekatan ion Fe²⁺ yang sangat tinggi (tompokan biru tua amat pekat)."
      }
    };

    function render() {
      const isRust = mode === "rust";
      const d = rustData[selectedMetal];
      const pbActive = melted && pbSw;

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-rm="rust" class="btn btn-sm ${isRust ? "btn-lime" : "btn-dark"} rdx-m" type="button">🧪 Eksp 1E (SP 9.6.2): Pengaratan Paku Besi</button>
            <button data-rm="elec" class="btn btn-sm ${!isRust ? "btn-lime" : "btn-dark"} rdx-m" type="button">⚡ Akt 1E (SP 9.4.2): Elektrolisis Leburan PbBr₂</button>
          </div>
          ${
            isRust
              ? `
                <div class="btn-row" style="justify-content:space-between;">
                  <div class="btn-row">${Object.keys(rustData).map((m) => `<button data-m="${m}" class="btn btn-sm ${m === selectedMetal ? "btn-lime" : "btn-dark"} rust-b" type="button">${rustData[m].label}</button>`).join("")}</div>
                  <button id="rustTimeBtn" class="btn btn-sm ${day1 ? "btn-pink" : "btn-dark"}" type="button">⏱️ ${day1 ? "Selepas 1 Hari" : "0 Jam (Mula)"}</button>
                </div>
                <div class="sim-grid" style="grid-template-columns:0.42fr 1fr;align-items:center;">
                  <div class="sim-subpanel" style="background:#020617;display:flex;flex-direction:column;align-items:center;gap:0.35rem;">
                    <svg viewBox="0 0 150 175" style="width:135px;height:158px;">
                      <rect x="48" y="14" width="54" height="142" rx="27" fill="rgba(255,255,255,0.06)" stroke="#cbd5e1" stroke-width="2.2"/>
                      <rect x="50" y="34" width="50" height="120" rx="25" fill="${day1 ? d.tubeCol : "#e2e8f0"}" fill-opacity="${day1 ? "0.58" : "0.18"}"/>
                      <!-- Kepala & batang paku besi -->
                      <rect x="66" y="42" width="18" height="5" rx="2" fill="#94a3b8"/>
                      <rect x="72" y="47" width="6" height="90" fill="#94a3b8"/>
                      ${d.coilCol !== "none" ? `<path d="M64 72 L86 78 M64 86 L86 92 M64 100 L86 106" stroke="${d.coilCol}" stroke-width="3.5" stroke-linecap="round"/>` : ""}
                      <text x="75" y="170" text-anchor="middle" fill="#cbd5e1" font-size="9" font-weight="700">${d.label}</text>
                    </svg>
                    <small style="color:#94a3b8;font-size:0.72rem;text-align:center;">Agar-agar + Fenolftalein + K₃[Fe(CN)₆]</small>
                  </div>
                  <div class="sim-subpanel stack-sm" style="font-size:0.84rem;line-height:1.58;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
                      <strong style="color:${day1 ? d.statusCol : "#94a3b8"};">${day1 ? d.status : "Eksperimen baru bermula (0 jam)"}</strong>
                      <span class="hero-pill pill-white">E°(Fe) = −0.44 V | E°(${selectedMetal}) = ${d.e0}</span>
                    </div>
                    ${
                      day1
                        ? `
                          <p><strong style="color:#fbbf24;">Pemerhatian Agar-agar:</strong> ${d.col}</p>
                          <div class="eq-box" style="font-size:0.78rem;">Pengoksidaan: ${d.oxEq}<br/>Penurunan: ${d.redEq}</div>
                          <p style="color:#e2e8f0;"><strong>Sebab &amp; Penerangan KSSM:</strong> ${d.why}</p>
                          <small style="color:#93c5fd;">💡 Peranan Penunjuk: <strong>Fenolftalein</strong> mengesan ion OH⁻ (merah jambu); <strong>K₃[Fe(CN)₆]</strong> mengesan ion Fe²⁺ (biru tua).</small>
                        `
                        : `<p style="color:#cbd5e1;">Klik butang <strong>Selepas 1 Hari</strong> untuk melihat warna agar-agar dan menerangkan kesan sentuhan logam ${selectedMetal} ke atas pengaratan besi.</p>`
                    }
                  </div>
                </div>
              `
              : `
                <div class="sim-grid" style="grid-template-columns:0.46fr 1fr;align-items:center;">
                  <div class="sim-subpanel stack-sm" style="background:#020617;align-items:center;">
                    <svg viewBox="0 0 240 190" style="width:220px;height:172px;">
                      <!-- Mangkuk pijar & PbBr2 -->
                      <path d="M68 74 L82 134 L158 134 L172 74 Z" fill="${melted ? "rgba(251,191,36,0.48)" : "#e2e8f0"}" stroke="#cbd5e1" stroke-width="2.2"/>
                      <!-- Elektrod Karbon -->
                      <rect x="94" y="38" width="9" height="78" fill="#475569"/>
                      <rect x="137" y="38" width="9" height="78" fill="#475569"/>
                      <!-- Enapan Pb kelabu di Katod (-) -->
                      ${pbActive ? '<ellipse cx="141" cy="116" rx="10" ry="5" fill="#cbd5e1"/><text x="166" y="114" fill="#cbd5e1" font-size="8.5" font-weight="800">Pb(ce)</text>' : ""}
                      <!-- Gas perang Br2 di Anod (+) -->
                      ${pbActive ? '<g fill="rgba(234,88,12,0.72)"><circle cx="96" cy="64" r="6"/><circle cx="88" cy="52" r="7"/><circle cx="102" cy="48" r="5"/></g><text x="77" y="54" text-anchor="end" fill="#fb923c" font-size="8.5" font-weight="800">Gas Br₂</text>' : ""}
                      <!-- Wayar & Ammeter -->
                      <polyline points="98,38 98,16 141,16 141,38" fill="none" stroke="${pbActive ? "#c8ff2e" : "#475569"}" stroke-width="2.4" class="${pbActive ? "electron-flow-right" : ""}"/>
                      <circle cx="120" cy="16" r="11" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
                      <text x="120" y="20" text-anchor="middle" fill="#fbbf24" font-size="9" font-weight="800">${pbActive ? "A✓" : "0A"}</text>
                      <text x="86" y="148" text-anchor="middle" fill="#fda4af" font-size="8.5" font-weight="800">ANOD (+)</text>
                      <text x="154" y="148" text-anchor="middle" fill="#86efac" font-size="8.5" font-weight="800">KATOD (−)</text>
                      <!-- Penunu Bunsen -->
                      <rect x="114" y="156" width="12" height="24" fill="#475569"/>
                      ${melted ? '<path d="M120 136 Q130 148 120 156 Q110 148 120 136 Z" fill="#38bdf8"/>' : ""}
                      <text x="120" y="187" text-anchor="middle" fill="#c8ff2e" font-size="9" font-weight="800">${pbActive ? "Ammeter terpesong! Arus mengalir" : melted ? "Leburan PbBr₂ (Suis Mati — 0.0 A)" : "Pepejal PbBr₂ (0.0 A)"}</text>
                    </svg>
                    <div class="grid-2" style="width:100%;">
                      <button id="pbHeatBtn" class="btn btn-sm ${melted ? "btn-lime" : "btn-dark"}" type="button">🔥 ${melted ? "Leburan" : "Panaskan"}</button>
                      <button id="pbSwBtn" class="btn btn-sm ${pbSw ? "btn-pink" : "btn-dark"}" type="button">⚡ Suis: ${pbSw ? "ON" : "OFF"}</button>
                    </div>
                  </div>
                  <div class="sim-subpanel stack-sm" style="font-size:0.84rem;line-height:1.6;">
                    ${
                      pbActive
                        ? `
                          <strong style="color:#c8ff2e;">✓ Elektrolisis Leburan PbBr₂ Sedang Berlaku!</strong>
                          <div class="eq-box" style="font-size:0.79rem;">Anod (+) Pengoksidaan: 2Br⁻(ce) → Br₂(g) + 2e⁻ (Gas perang berbau sengit)<br/>Katod (−) Penurunan: Pb²⁺(ce) + 2e⁻ → Pb(ce) (Pepejal kelabu berkilat apabila sejuk)<br/>Persamaan Ion: Pb²⁺ + 2Br⁻ → Pb + Br₂</div>
                          <p style="color:#e2e8f0;"><strong>Sebab &amp; Penerangan KSSM:</strong> Apabila pepejal PbBr₂ dipanaskan hingga lebur, <strong>ion Pb²⁺ dan ion Br⁻ bebas bergerak</strong> membawa cas elektrik. Ion Br⁻ tertarik ke <strong>Anod (+)</strong> lalu menderma elektron (dioksidakan menjadi gas bromin perang, Br₂). Ion Pb²⁺ tertarik ke <strong>Katod (−)</strong> lalu menerima elektron (diturunkan menjadi logam plumbum kelabu, Pb).</p>
                        `
                        : !melted
                          ? `
                            <strong style="color:#fbbf24;">✕ Pepejal PbBr₂ Tidak Mengkonduksikan Elektrik (0.0 A)</strong>
                            <p style="color:#e2e8f0;"><strong>Sebab:</strong> Dalam keadaan pepejal, ion Pb²⁺ dan ion Br⁻ <strong>terikat pada kedudukan tetap</strong> oleh daya tarikan elektrostatik yang kuat dan <strong>tidak dapat bergerak bebas</strong>. Klik <strong>🔥 Panaskan</strong> untuk meleburkan PbBr₂!</p>
                          `
                          : `
                            <strong style="color:#94a3b8;">Suis Bateri Dimatikan (Litar Terbuka — 0.0 A)</strong>
                            <p style="color:#cbd5e1;">Ion Pb²⁺ dan Br⁻ sudah bebas bergerak dalam leburan, tetapi arus elektrik tidak mengalir kerana suis bateri masih dimatikan. Hidupkan suis untuk memulakan elektrolisis!</p>
                          `
                    }
                  </div>
                </div>
              `
          }
        </div>
      `;
      el.querySelectorAll(".rdx-m").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.rm; render(); }));
      el.querySelectorAll(".rust-b").forEach((b) => b.addEventListener("click", () => { selectedMetal = b.dataset.m; render(); }));
      const rt = el.querySelector("#rustTimeBtn"); if (rt) rt.addEventListener("click", () => { day1 = !day1; render(); });
      const ph = el.querySelector("#pbHeatBtn"); if (ph) ph.addEventListener("click", () => { melted = !melted; render(); });
      const ps = el.querySelector("#pbSwBtn"); if (ps) ps.addEventListener("click", () => { pbSw = !pbSw; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (O) T5 B2: SIMULASI STRUKTUR SEBATIAN KARBON & SEMUA ISOMER IUPAC (75 STRUKTUR)
     ------------------------------------------------------------------------ */
  function mountOrganicSim(el) {
    const SERIES_META = {
      alkana: { label: "Alkana (CₙH₂ₙ₊₂)§§Alkanes (CₙH₂ₙ₊₂)", minN: 1, maxN: 6, grp: "Ikatan tunggal C−C§§Single bond C−C", formula: (n) => n === 1 ? "CH₄" : `C${subNum(n)}H${subNum(2 * n + 2)}` },
      alkena: { label: "Alkena (CₙH₂ₙ)§§Alkenes (CₙH₂ₙ)", minN: 2, maxN: 6, grp: "Ikatan ganda dua C=C§§Double bond C=C", formula: (n) => `C${subNum(n)}H${subNum(2 * n)}` },
      alkuna: { label: "Alkuna (CₙH₂ₙ₋₂)§§Alkynes (CₙH₂ₙ₋₂)", minN: 2, maxN: 6, grp: "Ikatan ganda tiga C≡C§§Triple bond C≡C", formula: (n) => `C${subNum(n)}H${subNum(2 * n - 2)}` },
      alkohol: { label: "Alkohol (CₙH₂ₙ₊₁OH)§§Alcohols (CₙH₂ₙ₊₁OH)", minN: 1, maxN: 5, grp: "Kumpulan hidroksil (−OH)§§Hydroxyl group (−OH)", formula: (n) => n === 1 ? "CH₃OH" : `C${subNum(n)}H${subNum(2 * n + 1)}OH` },
      asid: { label: "Asid Karboksilik (CₙH₂ₙ₊₁COOH)§§Carboxylic Acids (CₙH₂ₙ₊₁COOH)", minN: 1, maxN: 5, grp: "Kumpulan karboksil (−COOH)§§Carboxyl group (−COOH)", formula: (n) => n === 1 ? "HCOOH" : (n === 2 ? "CH₃COOH" : `C${subNum(n - 1)}H${subNum(2 * n - 1)}COOH`) },
      ester: { label: "Ester (CₘH₂ₘ₊₁COOCₙH₂ₙ₊₁)§§Esters (CₘH₂ₘ₊₁COOCₙH₂ₙ₊₁)", minN: 2, maxN: 5, grp: "Kumpulan karboksilat (−COO−)§§Carboxylate group (−COO−)", formula: (n) => `C${subNum(n)}H${subNum(2 * n)}O₂` }
    };

    function getPhysicalAnalysis(ser, nVal, iso) {
      const hasBranch = (iso.branches || []).length > 0;
      if (ser === "alkana" || ser === "alkena" || ser === "alkuna") {
        const isoNameLow = String(iso.name || "").toLowerCase();
        let state = nVal <= 4 ? "Gas pada suhu bilik§§Gas at room temperature" : "Cecair pada suhu bilik§§Liquid at room temperature";
        if (isoNameLow.includes("2,2-dimetilpropana")) {
          state = "Gas pada suhu bilik (takat didih 9.5 °C; pencabangan sfera melemahkan daya van der Waals)§§Gas at room temperature (b.p. 9.5 °C; spherical branching weakens van der Waals forces)";
        } else if (isoNameLow.includes("but-2-una")) {
          state = "Cecair pada suhu bilik (takat didih 27.0 °C)§§Liquid at room temperature (b.p. 27.0 °C)";
        }
        const typeTxt = ser === "alkana" ? "Hidrokarbon tepu (hanya ikatan tunggal C−C)" : "Hidrokarbon tak tepu (mempunyai ikatan ganda C=C / C≡C)";
        const typeTxtEn = ser === "alkana" ? "Saturated hydrocarbon (only single C−C bonds)" : "Unsaturated hydrocarbon (has double C=C / triple C≡C bonds)";
        return {
          state,
          sol: "Tidak larut dalam air; larut dalam pelarut organik§§Insoluble in water; soluble in organic solvents",
          bpTrend: `Meningkat apabila n bertambah (${nVal} atom C)${hasBranch ? " — sedikit lebih rendah daripada isomer rantai lurus" : ""}§§Increases as n increases (${nVal} C atoms)${hasBranch ? " — slightly lower than straight-chain isomer" : ""}`,
          why: `<strong>Sebab Sifat Fizik (KSSM Bab 2.2):</strong> ${typeTxt}. Molekul kovalen neutral ini ditarik oleh <strong>daya tarikan antara molekul (daya van der Waals) yang lemah</strong>. Apabila bilangan atom karbon (n) bertambah, saiz molekul bertambah → daya tarikan antara molekul menjadi lebih kuat → lebih banyak tenaga haba diperlukan untuk mengatasinya, maka takat lebur &amp; takat didih meningkat.${hasBranch ? " <em>Nota Isomer Bercabang:</em> Bentuk molekul bercabang lebih padat/sfera sehingga luas permukaan sentuhan antara molekul berkurang, melemahkan sedikit daya van der Waals." : ""}<span class="bi-en"><strong>Physical Property Reason (KSSM Chap 2.2):</strong> ${typeTxtEn}. These neutral covalent molecules are held by <strong>weak intermolecular forces (van der Waals forces)</strong>. As the number of carbon atoms (n) increases, molecular size increases → intermolecular forces become stronger → more heat energy is needed to overcome them, so melting &amp; boiling points increase.${hasBranch ? " <em>Branched Isomer Note:</em> Branched molecules are more compact/spherical, reducing contact surface area between molecules and slightly weakening van der Waals forces." : ""}</span>`
        };
      }
      if (ser === "alkohol") {
        const sol = nVal <= 3 ? "Sangat larut / terlarut campur dalam air§§Very soluble / miscible in water" : "Kurang larut dalam air (bahagian hidrokarbon panjang)§§Less soluble in water (long hydrocarbon chain)";
        return {
          state: "Cecair tidak berwarna, meruap pada suhu bilik§§Colourless liquid, volatile at room temperature",
          sol,
          bpTrend: `Lebih tinggi daripada alkana setara; meningkat apabila n bertambah§§Higher than corresponding alkane; increases as n increases`,
          why: `<strong>Sebab Sifat Fizik (KSSM Bab 2.2):</strong> Kumpulan hidroksil berkutub (<strong>−OH</strong>) membolehkan molekul alkohol membentuk <strong>ikatan hidrogen</strong> sesama molekul (meningkatkan takat didih) dan dengan molekul air (menyebabkan metanol, etanol &amp; propanol larut baik dalam air). Apabila rantai alkil hidrofobik (CₙH₂ₙ₊₁) semakin panjang, keterlarutan dalam air semakin berkurang.<span class="bi-en"><strong>Physical Property Reason (KSSM Chap 2.2):</strong> The polar hydroxyl group (<strong>−OH</strong>) allows alcohol molecules to form <strong>hydrogen bonds</strong> with one another (raising boiling points) and with water molecules (making methanol, ethanol &amp; propanol very soluble in water). As the hydrophobic alkyl chain (CₙH₂ₙ₊₁) grows longer, solubility in water decreases.</span>`
        };
      }
      if (ser === "asid") {
        const sol = nVal <= 4 ? "Larut dalam air (mengion separa → asid lemah)§§Soluble in water (ionises partially → weak acid)" : "Separa larut dalam air§§Partially soluble in water";
        return {
          state: "Cecair tidak berwarna berbau sengit§§Colourless liquid with pungent smell",
          sol,
          bpTrend: `Paling tinggi antara siri homolog setara (ikatan hidrogen kuat pada −COOH)§§Highest among comparable homologous series (strong hydrogen bonding at −COOH)`,
          why: `<strong>Sebab Sifat Fizik (KSSM Bab 2.2):</strong> Kumpulan karboksil (<strong>−COOH</strong>) sangat berkutub dan membentuk ikatan hidrogen yang kuat sesama molekul, menyebabkan takat didih lebih tinggi daripada alkohol berjisim molar setara. Dalam air, molekul asid karboksilik mengion separa menghasilkan ion H⁺ (pH 3–5).<span class="bi-en"><strong>Physical Property Reason (KSSM Chap 2.2):</strong> The carboxyl group (<strong>−COOH</strong>) is strongly polar and forms strong hydrogen bonds between molecules, giving higher boiling points than alcohols of similar molar mass. In water, carboxylic acid molecules ionise partially to produce H⁺ ions (pH 3–5).</span>`
        };
      }
      return {
        state: "Cecair tidak berwarna, meruap & berbau harum buah-buahan§§Colourless, volatile liquid with sweet fruity fragrance",
        sol: "Tidak larut dalam air & kurang tumpat daripada air (terapung)§§Insoluble in water & less dense than water (floats)",
        bpTrend: "Rendah & mudah meruap (tiada kumpulan −OH untuk ikatan hidrogen sesama molekul)§§Low & volatile (no −OH group for intermolecular hydrogen bonding)",
        why: `<strong>Sebab Sifat Fizik &amp; Penamaan Ester (KSSM Bab 2.2–2.3):</strong> Ester terbentuk daripada tindak balas pengesteran antara <strong>asid karboksilik + alkohol</strong> (dengan mangkin H₂SO₄ pekat). Nama IUPAC terdiri daripada 2 bahagian: bahagian pertama (<strong>alkil</strong>) berasal daripada <strong>alkohol</strong>, manakala bahagian kedua (<strong>alkanoat</strong>) berasal daripada <strong>asid karboksilik</strong>. Ester tidak membentuk ikatan hidrogen sesama molekul → takat didih rendah &amp; mudah meruap menyebarkan aroma.<span class="bi-en"><strong>Physical Properties &amp; Ester Naming (KSSM Chap 2.2–2.3):</strong> Esters form from esterification between a <strong>carboxylic acid + alcohol</strong> (with conc. H₂SO₄ catalyst). The IUPAC name has 2 parts: the first part (<strong>alkyl</strong>) comes from the <strong>alcohol</strong>, while the second part (<strong>alkanoate</strong>) comes from the <strong>carboxylic acid</strong>. Esters lack intermolecular hydrogen bonding → low boiling point &amp; volatile aroma.</span>`
      };
    }

    function subNum(num) {
      const map = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
      return String(num).replace(/[0-9]/g, (d) => map[d]);
    }

    const ISOMER_DB = {
      alkana: {
        1: [
          { name: "Metana§§Methane", condensed: "CH₄", mainLen: 1, branches: [], reason: "1 atom karbon (met-) dengan ikatan tunggal sahaja (-ana). Tiada isomer struktur.§§1 carbon atom (meth-) with single bonds only (-ane). No structural isomers." }
        ],
        2: [
          { name: "Etana§§Ethane", condensed: "CH₃−CH₃", mainLen: 2, branches: [], reason: "2 atom karbon (et-) dalam rantai lurus. Tiada isomer struktur.§§2 carbon atoms (eth-) in a straight chain. No structural isomers." }
        ],
        3: [
          { name: "Propana§§Propane", condensed: "CH₃−CH₂−CH₃", mainLen: 3, branches: [], reason: "3 atom karbon (prop-) dalam rantai lurus. Tiada isomer struktur.§§3 carbon atoms (prop-) in a straight chain. No structural isomers." }
        ],
        4: [
          { name: "Butana§§Butane", condensed: "CH₃−CH₂−CH₂−CH₃", mainLen: 4, branches: [], reason: "Rantai terpanjang: 4 karbon (butana) tanpa cabang.§§Longest chain: 4 carbons (butane) with no branches." },
          { name: "2-metilpropana§§2-methylpropane", condensed: "CH₃−CH(CH₃)−CH₃", mainLen: 3, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang: 3 karbon (propana) + 1 cabang metil pada C2 → 2-metilpropana.§§Longest chain: 3 carbons (propane) + 1 methyl branch at C2 → 2-methylpropane." }
        ],
        5: [
          { name: "Pentana§§Pentane", condensed: "CH₃−(CH₂)₃−CH₃", mainLen: 5, branches: [], reason: "Rantai terpanjang: 5 karbon (pentana) tanpa cabang.§§Longest chain: 5 carbons (pentane) with no branches." },
          { name: "2-metilbutana§§2-methylbutane", condensed: "CH₃−CH(CH₃)−CH₂−CH₃", mainLen: 4, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang: 4 karbon (butana) + 1 cabang metil pada C2 (nombor terkecil) → 2-metilbutana.§§Longest chain: 4 carbons (butane) + 1 methyl branch at C2 (lowest number) → 2-methylbutane." },
          { name: "2,2-dimetilpropana§§2,2-dimethylpropane", condensed: "CH₃−C(CH₃)₂−CH₃", mainLen: 3, branches: [{ at: 2, pos: "top", type: "me" }, { at: 2, pos: "bot", type: "me" }], reason: "Rantai terpanjang: 3 karbon (propana) + 2 cabang metil pada C2 → 2,2-dimetilpropana.§§Longest chain: 3 carbons (propane) + 2 methyl branches at C2 → 2,2-dimethylpropane." }
        ],
        6: [
          { name: "Heksana§§Hexane", condensed: "CH₃−(CH₂)₄−CH₃", mainLen: 6, branches: [], reason: "Rantai terpanjang: 6 karbon (heksana) tanpa cabang.§§Longest chain: 6 carbons (hexane) with no branches." },
          { name: "2-metilpentana§§2-methylpentane", condensed: "CH₃−CH(CH₃)−CH₂−CH₂−CH₃", mainLen: 5, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang: 5 karbon (pentana) + cabang metil pada C2 → 2-metilpentana.§§Longest chain: 5 carbons (pentane) + methyl branch at C2 → 2-methylpentane." },
          { name: "3-metilpentana§§3-methylpentane", condensed: "CH₃−CH₂−CH(CH₃)−CH₂−CH₃", mainLen: 5, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Rantai terpanjang: 5 karbon (pentana) + cabang metil pada C3 → 3-metilpentana.§§Longest chain: 5 carbons (pentane) + methyl branch at C3 → 3-methylpentane." },
          { name: "2,2-dimetilbutana§§2,2-dimethylbutane", condensed: "CH₃−C(CH₃)₂−CH₂−CH₃", mainLen: 4, branches: [{ at: 2, pos: "top", type: "me" }, { at: 2, pos: "bot", type: "me" }], reason: "Rantai terpanjang: 4 karbon (butana) + 2 cabang metil pada C2 → 2,2-dimetilbutana.§§Longest chain: 4 carbons (butane) + 2 methyl branches at C2 → 2,2-dimethylbutane." },
          { name: "2,3-dimetilbutana§§2,3-dimethylbutane", condensed: "CH₃−CH(CH₃)−CH(CH₃)−CH₃", mainLen: 4, branches: [{ at: 2, pos: "top", type: "me" }, { at: 3, pos: "bot", type: "me" }], reason: "Rantai terpanjang: 4 karbon (butana) + cabang metil pada C2 dan C3 → 2,3-dimetilbutana.§§Longest chain: 4 carbons (butane) + methyl branches at C2 and C3 → 2,3-dimethylbutane." }
        ]
      },
      alkena: {
        2: [
          { name: "Etena§§Ethene", condensed: "CH₂=CH₂", mainLen: 2, doubleAt: 1, branches: [], reason: "2 atom karbon dengan ikatan C=C (etena). Tiada isomer struktur.§§2 carbon atoms with a C=C bond (ethene). No structural isomers." }
        ],
        3: [
          { name: "Propena§§Propene", condensed: "CH₂=CH−CH₃", mainLen: 3, doubleAt: 1, branches: [], reason: "3 atom karbon dengan C=C pada C1 (propena). Tiada isomer alkena lain.§§3 carbon atoms with C=C at C1 (propene). No other alkene isomers." }
        ],
        4: [
          { name: "But-1-ena§§But-1-ene", condensed: "CH₂=CH−CH₂−CH₃", mainLen: 4, doubleAt: 1, branches: [], reason: "Rantai terpanjang: 4 karbon (but-) dengan ikatan C=C bermula pada C1 → But-1-ena.§§Longest chain: 4 carbons (but-) with C=C starting at C1 → But-1-ene." },
          { name: "But-2-ena§§But-2-ene", condensed: "CH₃−CH=CH−CH₃", mainLen: 4, doubleAt: 2, branches: [], reason: "Rantai terpanjang: 4 karbon (but-) dengan ikatan C=C bermula pada C2 → But-2-ena.§§Longest chain: 4 carbons (but-) with C=C starting at C2 → But-2-ene." },
          { name: "2-metilpropena§§2-methylpropene", condensed: "CH₂=C(CH₃)−CH₃", mainLen: 3, doubleAt: 1, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang mengandungi C=C: 3 karbon (prop-1-ena) + cabang metil pada C2 → 2-metilpropena.§§Longest chain containing C=C: 3 carbons (prop-1-ene) + methyl branch at C2 → 2-methylpropene." }
        ],
        5: [
          { name: "Pent-1-ena§§Pent-1-ene", condensed: "CH₂=CH−CH₂−CH₂−CH₃", mainLen: 5, doubleAt: 1, branches: [], reason: "Rantai terpanjang: 5 karbon (pent-) dengan C=C pada C1 → Pent-1-ena.§§Longest chain: 5 carbons (pent-) with C=C at C1 → Pent-1-ene." },
          { name: "Pent-2-ena§§Pent-2-ene", condensed: "CH₃−CH=CH−CH₂−CH₃", mainLen: 5, doubleAt: 2, branches: [], reason: "Rantai terpanjang: 5 karbon (pent-) dengan C=C pada C2 (nombor terkecil) → Pent-2-ena.§§Longest chain: 5 carbons (pent-) with C=C at C2 (lowest number) → Pent-2-ene." },
          { name: "2-metilbut-1-ena§§2-methylbut-1-ene", condensed: "CH₂=C(CH₃)−CH₂−CH₃", mainLen: 4, doubleAt: 1, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang dengan C=C: 4 karbon (but-1-ena) + metil pada C2 → 2-metilbut-1-ena.§§Longest chain with C=C: 4 carbons (but-1-ene) + methyl at C2 → 2-methylbut-1-ene." },
          { name: "3-metilbut-1-ena§§3-methylbut-1-ene", condensed: "CH₂=CH−CH(CH₃)−CH₃", mainLen: 4, doubleAt: 1, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Penomboran beri keutamaan kepada C=C (C1), maka metil berada pada C3 → 3-metilbut-1-ena.§§Numbering prioritises C=C (C1), so methyl is at C3 → 3-methylbut-1-ene." },
          { name: "2-metilbut-2-ena§§2-methylbut-2-ene", condensed: "CH₃−C(CH₃)=CH−CH₃", mainLen: 4, doubleAt: 2, branches: [{ at: 2, pos: "top", type: "me" }], reason: "C=C pada C2 dari kedua-dua hujung; penomboran dari kiri memberi metil nombor terkecil (C2) → 2-metilbut-2-ena.§§C=C is at C2 from either end; numbering from left gives methyl the lowest number (C2) → 2-methylbut-2-ene." }
        ],
        6: [
          { name: "Heks-1-ena§§Hex-1-ene", condensed: "CH₂=CH−(CH₂)₃−CH₃", mainLen: 6, doubleAt: 1, branches: [], reason: "Rantai terpanjang: 6 karbon dengan C=C pada C1 → Heks-1-ena.§§Longest chain: 6 carbons with C=C at C1 → Hex-1-ene." },
          { name: "Heks-2-ena§§Hex-2-ene", condensed: "CH₃−CH=CH−CH₂−CH₂−CH₃", mainLen: 6, doubleAt: 2, branches: [], reason: "Rantai terpanjang: 6 karbon dengan C=C pada C2 → Heks-2-ena.§§Longest chain: 6 carbons with C=C at C2 → Hex-2-ene." },
          { name: "Heks-3-ena§§Hex-3-ene", condensed: "CH₃−CH₂−CH=CH−CH₂−CH₃", mainLen: 6, doubleAt: 3, branches: [], reason: "Rantai terpanjang: 6 karbon dengan C=C pada C3 → Heks-3-ena.§§Longest chain: 6 carbons with C=C at C3 → Hex-3-ene." },
          { name: "2-metilpent-1-ena§§2-methylpent-1-ene", condensed: "CH₂=C(CH₃)−CH₂−CH₂−CH₃", mainLen: 5, doubleAt: 1, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang (5C, C=C pada C1) + metil pada C2 → 2-metilpent-1-ena.§§Longest chain (5C, C=C at C1) + methyl at C2 → 2-methylpent-1-ene." },
          { name: "3-metilpent-1-ena§§3-methylpent-1-ene", condensed: "CH₂=CH−CH(CH₃)−CH₂−CH₃", mainLen: 5, doubleAt: 1, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Rantai terpanjang (5C, C=C pada C1) + metil pada C3 → 3-metilpent-1-ena.§§Longest chain (5C, C=C at C1) + methyl at C3 → 3-methylpent-1-ene." },
          { name: "4-metilpent-1-ena§§4-methylpent-1-ene", condensed: "CH₂=CH−CH₂−CH(CH₃)−CH₃", mainLen: 5, doubleAt: 1, branches: [{ at: 4, pos: "top", type: "me" }], reason: "Keutamaan penomboran pada C=C (C1), maka metil pada C4 → 4-metilpent-1-ena.§§Numbering priority on C=C (C1), so methyl at C4 → 4-methylpent-1-ene." },
          { name: "2-metilpent-2-ena§§2-methylpent-2-ene", condensed: "CH₃−C(CH₃)=CH−CH₂−CH₃", mainLen: 5, doubleAt: 2, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang (5C, C=C pada C2) + metil pada C2 → 2-metilpent-2-ena.§§Longest chain (5C, C=C at C2) + methyl at C2 → 2-methylpent-2-ene." },
          { name: "3-metilpent-2-ena§§3-methylpent-2-ene", condensed: "CH₃−CH=C(CH₃)−CH₂−CH₃", mainLen: 5, doubleAt: 2, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Rantai terpanjang (5C, C=C pada C2) + metil pada C3 → 3-metilpent-2-ena.§§Longest chain (5C, C=C at C2) + methyl at C3 → 3-methylpent-2-ene." },
          { name: "4-metilpent-2-ena§§4-methylpent-2-ene", condensed: "CH₃−CH=CH−CH(CH₃)−CH₃", mainLen: 5, doubleAt: 2, branches: [{ at: 4, pos: "top", type: "me" }], reason: "Keutamaan penomboran pada C=C (C2, bukan C3), maka metil pada C4 → 4-metilpent-2-ena.§§Numbering priority on C=C (C2, not C3), so methyl at C4 → 4-methylpent-2-ene." },
          { name: "2-etilbut-1-ena§§2-ethylbut-1-ene", condensed: "CH₂=C(C₂H₅)−CH₂−CH₃", mainLen: 4, doubleAt: 1, branches: [{ at: 2, pos: "bot", type: "et" }], reason: "Rantai terpanjang yang MESTI mengandungi C=C ialah 4 karbon (but-1-ena) + cabang etil (−C₂H₅) pada C2 → 2-etilbut-1-ena.§§Longest chain that MUST include C=C is 4 carbons (but-1-ene) + ethyl branch (−C₂H₅) at C2 → 2-ethylbut-1-ene." },
          { name: "2,3-dimetilbut-1-ena§§2,3-dimethylbut-1-ene", condensed: "CH₂=C(CH₃)−CH(CH₃)−CH₃", mainLen: 4, doubleAt: 1, branches: [{ at: 2, pos: "top", type: "me" }, { at: 3, pos: "bot", type: "me" }], reason: "Rantai terpanjang (4C, C=C pada C1) + 2 cabang metil pada C2 & C3 → 2,3-dimetilbut-1-ena.§§Longest chain (4C, C=C at C1) + 2 methyl branches at C2 & C3 → 2,3-dimethylbut-1-ene." },
          { name: "3,3-dimetilbut-1-ena§§3,3-dimethylbut-1-ene", condensed: "CH₂=CH−C(CH₃)₂−CH₃", mainLen: 4, doubleAt: 1, branches: [{ at: 3, pos: "top", type: "me" }, { at: 3, pos: "bot", type: "me" }], reason: "Keutamaan pada C=C (C1), dua cabang metil pada C3 → 3,3-dimetilbut-1-ena.§§Priority on C=C (C1), two methyl branches at C3 → 3,3-dimethylbut-1-ene." },
          { name: "2,3-dimetilbut-2-ena§§2,3-dimethylbut-2-ene", condensed: "CH₃−C(CH₃)=C(CH₃)−CH₃", mainLen: 4, doubleAt: 2, branches: [{ at: 2, pos: "top", type: "me" }, { at: 3, pos: "bot", type: "me" }], reason: "Rantai terpanjang (4C, C=C pada C2) + 2 cabang metil pada C2 & C3 → 2,3-dimetilbut-2-ena.§§Longest chain (4C, C=C at C2) + 2 methyl branches at C2 & C3 → 2,3-dimethylbut-2-ene." }
        ]
      },
      alkuna: {
        2: [
          { name: "Etuna§§Ethyne", condensed: "HC≡CH", mainLen: 2, tripleAt: 1, branches: [], reason: "2 atom karbon dengan ikatan ganda tiga C≡C (etuna). Tiada isomer.§§2 carbon atoms with a triple C≡C bond (ethyne). No isomers." }
        ],
        3: [
          { name: "Propuna§§Propyne", condensed: "HC≡C−CH₃", mainLen: 3, tripleAt: 1, branches: [], reason: "3 atom karbon dengan C≡C pada C1 (propuna). Tiada isomer alkuna lain.§§3 carbon atoms with C≡C at C1 (propyne). No other alkyne isomers." }
        ],
        4: [
          { name: "But-1-una§§But-1-yne", condensed: "HC≡C−CH₂−CH₃", mainLen: 4, tripleAt: 1, branches: [], reason: "Rantai terpanjang: 4 karbon dengan C≡C pada C1 → But-1-una.§§Longest chain: 4 carbons with C≡C at C1 → But-1-yne." },
          { name: "But-2-una§§But-2-yne", condensed: "CH₃−C≡C−CH₃", mainLen: 4, tripleAt: 2, branches: [], reason: "Rantai terpanjang: 4 karbon dengan C≡C pada C2 → But-2-una.§§Longest chain: 4 carbons with C≡C at C2 → But-2-yne." }
        ],
        5: [
          { name: "Pent-1-una§§Pent-1-yne", condensed: "HC≡C−CH₂−CH₂−CH₃", mainLen: 5, tripleAt: 1, branches: [], reason: "Rantai terpanjang: 5 karbon dengan C≡C pada C1 → Pent-1-una.§§Longest chain: 5 carbons with C≡C at C1 → Pent-1-yne." },
          { name: "Pent-2-una§§Pent-2-yne", condensed: "CH₃−C≡C−CH₂−CH₃", mainLen: 5, tripleAt: 2, branches: [], reason: "Rantai terpanjang: 5 karbon dengan C≡C pada C2 → Pent-2-una.§§Longest chain: 5 carbons with C≡C at C2 → Pent-2-yne." },
          { name: "3-metilbut-1-una§§3-methylbut-1-yne", condensed: "HC≡C−CH(CH₃)−CH₃", mainLen: 4, tripleAt: 1, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Keutamaan penomboran pada C≡C (C1), maka cabang metil pada C3 → 3-metilbut-1-una.§§Numbering priority on C≡C (C1), so methyl branch at C3 → 3-methylbut-1-yne." }
        ],
        6: [
          { name: "Heks-1-una§§Hex-1-yne", condensed: "HC≡C−(CH₂)₃−CH₃", mainLen: 6, tripleAt: 1, branches: [], reason: "Rantai terpanjang: 6 karbon dengan C≡C pada C1 → Heks-1-una.§§Longest chain: 6 carbons with C≡C at C1 → Hex-1-yne." },
          { name: "Heks-2-una§§Hex-2-yne", condensed: "CH₃−C≡C−CH₂−CH₂−CH₃", mainLen: 6, tripleAt: 2, branches: [], reason: "Rantai terpanjang: 6 karbon dengan C≡C pada C2 → Heks-2-una.§§Longest chain: 6 carbons with C≡C at C2 → Hex-2-yne." },
          { name: "Heks-3-una§§Hex-3-yne", condensed: "CH₃−CH₂−C≡C−CH₂−CH₃", mainLen: 6, tripleAt: 3, branches: [], reason: "Rantai terpanjang: 6 karbon dengan C≡C pada C3 → Heks-3-una.§§Longest chain: 6 carbons with C≡C at C3 → Hex-3-yne." },
          { name: "3-metilpent-1-una§§3-methylpent-1-yne", condensed: "HC≡C−CH(CH₃)−CH₂−CH₃", mainLen: 5, tripleAt: 1, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Rantai terpanjang (5C, C≡C pada C1) + metil pada C3 → 3-metilpent-1-una.§§Longest chain (5C, C≡C at C1) + methyl at C3 → 3-methylpent-1-yne." },
          { name: "4-metilpent-1-una§§4-methylpent-1-yne", condensed: "HC≡C−CH₂−CH(CH₃)−CH₃", mainLen: 5, tripleAt: 1, branches: [{ at: 4, pos: "top", type: "me" }], reason: "Rantai terpanjang (5C, C≡C pada C1) + metil pada C4 → 4-metilpent-1-una.§§Longest chain (5C, C≡C at C1) + methyl at C4 → 4-methylpent-1-yne." },
          { name: "4-metilpent-2-una§§4-methylpent-2-yne", condensed: "CH₃−C≡C−CH(CH₃)−CH₃", mainLen: 5, tripleAt: 2, branches: [{ at: 4, pos: "top", type: "me" }], reason: "Keutamaan pada C≡C (C2, bukan C3), maka cabang metil pada C4 → 4-metilpent-2-una.§§Priority on C≡C (C2, not C3), so methyl branch at C4 → 4-methylpent-2-yne." },
          { name: "3,3-dimetilbut-1-una§§3,3-dimethylbut-1-yne", condensed: "HC≡C−C(CH₃)₂−CH₃", mainLen: 4, tripleAt: 1, branches: [{ at: 3, pos: "top", type: "me" }, { at: 3, pos: "bot", type: "me" }], reason: "Rantai terpanjang (4C, C≡C pada C1) + 2 metil pada C3 → 3,3-dimetilbut-1-una.§§Longest chain (4C, C≡C at C1) + 2 methyls at C3 → 3,3-dimethylbut-1-yne." }
        ]
      },
      alkohol: {
        1: [
          { name: "Metanol§§Methanol", condensed: "CH₃−OH", mainLen: 1, ohAt: 1, branches: [], reason: "1 atom karbon dengan kumpulan hidroksil (−OH). Tiada isomer alkohol.§§1 carbon atom with hydroxyl group (−OH). No alcohol isomers." }
        ],
        2: [
          { name: "Etanol§§Ethanol", condensed: "CH₃−CH₂−OH", mainLen: 2, ohAt: 1, branches: [], reason: "2 atom karbon dengan −OH pada C1 (etanol). Tiada isomer alkohol lain.§§2 carbon atoms with −OH at C1 (ethanol). No other alcohol isomers." }
        ],
        3: [
          { name: "Propan-1-ol§§Propan-1-ol", condensed: "HO−CH₂−CH₂−CH₃", mainLen: 3, ohAt: 1, branches: [], reason: "Rantai terpanjang: 3 karbon dengan −OH pada C1 → Propan-1-ol.§§Longest chain: 3 carbons with −OH at C1 → Propan-1-ol." },
          { name: "Propan-2-ol§§Propan-2-ol", condensed: "CH₃−CH(OH)−CH₃", mainLen: 3, ohAt: 2, branches: [], reason: "Rantai terpanjang: 3 karbon dengan −OH pada C2 → Propan-2-ol.§§Longest chain: 3 carbons with −OH at C2 → Propan-2-ol." }
        ],
        4: [
          { name: "Butan-1-ol§§Butan-1-ol", condensed: "HO−CH₂−CH₂−CH₂−CH₃", mainLen: 4, ohAt: 1, branches: [], reason: "Rantai terpanjang: 4 karbon dengan −OH pada C1 → Butan-1-ol.§§Longest chain: 4 carbons with −OH at C1 → Butan-1-ol." },
          { name: "Butan-2-ol§§Butan-2-ol", condensed: "CH₃−CH(OH)−CH₂−CH₃", mainLen: 4, ohAt: 2, branches: [], reason: "Rantai terpanjang: 4 karbon dengan −OH pada C2 (nombor terkecil) → Butan-2-ol.§§Longest chain: 4 carbons with −OH at C2 (lowest number) → Butan-2-ol." },
          { name: "2-metilpropan-1-ol§§2-methylpropan-1-ol", condensed: "HO−CH₂−CH(CH₃)−CH₃", mainLen: 3, ohAt: 1, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang dengan −OH: 3 karbon (propan-1-ol) + cabang metil pada C2 → 2-metilpropan-1-ol.§§Longest chain with −OH: 3 carbons (propan-1-ol) + methyl branch at C2 → 2-methylpropan-1-ol." },
          { name: "2-metilpropan-2-ol§§2-methylpropan-2-ol", condensed: "CH₃−C(CH₃)(OH)−CH₃", mainLen: 3, ohAt: 2, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang: 3 karbon dengan kedua-dua −OH dan cabang metil pada C2 → 2-metilpropan-2-ol.§§Longest chain: 3 carbons with both −OH and methyl branch at C2 → 2-methylpropan-2-ol." }
        ],
        5: [
          { name: "Pentan-1-ol§§Pentan-1-ol", condensed: "HO−CH₂−(CH₂)₃−CH₃", mainLen: 5, ohAt: 1, branches: [], reason: "Rantai terpanjang: 5 karbon dengan −OH pada C1 → Pentan-1-ol.§§Longest chain: 5 carbons with −OH at C1 → Pentan-1-ol." },
          { name: "Pentan-2-ol§§Pentan-2-ol", condensed: "CH₃−CH(OH)−CH₂−CH₂−CH₃", mainLen: 5, ohAt: 2, branches: [], reason: "Rantai terpanjang: 5 karbon dengan −OH pada C2 → Pentan-2-ol.§§Longest chain: 5 carbons with −OH at C2 → Pentan-2-ol." },
          { name: "Pentan-3-ol§§Pentan-3-ol", condensed: "CH₃−CH₂−CH(OH)−CH₂−CH₃", mainLen: 5, ohAt: 3, branches: [], reason: "Rantai terpanjang: 5 karbon dengan −OH pada C3 → Pentan-3-ol.§§Longest chain: 5 carbons with −OH at C3 → Pentan-3-ol." },
          { name: "2-metilbutan-1-ol§§2-methylbutan-1-ol", condensed: "HO−CH₂−CH(CH₃)−CH₂−CH₃", mainLen: 4, ohAt: 1, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang (4C, −OH pada C1) + metil pada C2 → 2-metilbutan-1-ol.§§Longest chain (4C, −OH at C1) + methyl at C2 → 2-methylbutan-1-ol." },
          { name: "3-metilbutan-1-ol§§3-methylbutan-1-ol", condensed: "HO−CH₂−CH₂−CH(CH₃)−CH₃", mainLen: 4, ohAt: 1, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Keutamaan penomboran pada −OH (C1), maka metil pada C3 → 3-metilbutan-1-ol.§§Numbering priority on −OH (C1), so methyl at C3 → 3-methylbutan-1-ol." },
          { name: "2-metilbutan-2-ol§§2-methylbutan-2-ol", condensed: "CH₃−C(CH₃)(OH)−CH₂−CH₃", mainLen: 4, ohAt: 2, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang (4C) dengan kedua-dua −OH dan metil pada C2 → 2-metilbutan-2-ol.§§Longest chain (4C) with both −OH and methyl at C2 → 2-methylbutan-2-ol." },
          { name: "3-metilbutan-2-ol§§3-methylbutan-2-ol", condensed: "CH₃−CH(OH)−CH(CH₃)−CH₃", mainLen: 4, ohAt: 2, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Keutamaan penomboran pada −OH (C2, bukan C3), maka metil pada C3 → 3-metilbutan-2-ol.§§Numbering priority on −OH (C2, not C3), so methyl at C3 → 3-methylbutan-2-ol." },
          { name: "2,2-dimetilpropan-1-ol§§2,2-dimethylpropan-1-ol", condensed: "HO−CH₂−C(CH₃)₂−CH₃", mainLen: 3, ohAt: 1, branches: [{ at: 2, pos: "top", type: "me" }, { at: 2, pos: "bot", type: "me" }], reason: "Rantai terpanjang (3C, −OH pada C1) + 2 metil pada C2 → 2,2-dimetilpropan-1-ol.§§Longest chain (3C, −OH at C1) + 2 methyls at C2 → 2,2-dimethylpropan-1-ol." }
        ]
      },
      asid: {
        1: [
          { name: "Asid metanoik§§Methanoic acid", condensed: "H−COOH", mainLen: 1, coohAt: 1, branches: [], reason: "1 atom karbon (karboksil C1). Tiada isomer asid karboksilik.§§1 carbon atom (carboxyl C1). No carboxylic acid isomers." }
        ],
        2: [
          { name: "Asid etanoik§§Ethanoic acid", condensed: "HOOC−CH₃", mainLen: 2, coohAt: 1, branches: [], reason: "2 atom karbon dengan −COOH pada C1. Tiada isomer asid karboksilik.§§2 carbon atoms with −COOH at C1. No carboxylic acid isomers." }
        ],
        3: [
          { name: "Asid propanoik§§Propanoic acid", condensed: "HOOC−CH₂−CH₃", mainLen: 3, coohAt: 1, branches: [], reason: "3 atom karbon dengan −COOH sentiasa pada C1. Tiada isomer asid karboksilik.§§3 carbon atoms with −COOH always at C1. No carboxylic acid isomers." }
        ],
        4: [
          { name: "Asid butanoik§§Butanoic acid", condensed: "HOOC−CH₂−CH₂−CH₃", mainLen: 4, coohAt: 1, branches: [], reason: "Rantai terpanjang: 4 karbon dengan −COOH pada C1 → Asid butanoik.§§Longest chain: 4 carbons with −COOH at C1 → Butanoic acid." },
          { name: "Asid 2-metilpropanoik§§2-methylpropanoic acid", condensed: "HOOC−CH(CH₃)−CH₃", mainLen: 3, coohAt: 1, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang: 3 karbon (−COOH ialah C1) + cabang metil pada C2 → Asid 2-metilpropanoik.§§Longest chain: 3 carbons (−COOH is C1) + methyl branch at C2 → 2-methylpropanoic acid." }
        ],
        5: [
          { name: "Asid pentanoik§§Pentanoic acid", condensed: "HOOC−(CH₂)₃−CH₃", mainLen: 5, coohAt: 1, branches: [], reason: "Rantai terpanjang: 5 karbon dengan −COOH pada C1 → Asid pentanoik.§§Longest chain: 5 carbons with −COOH at C1 → Pentanoic acid." },
          { name: "Asid 2-metilbutanoik§§2-methylbutanoic acid", condensed: "HOOC−CH(CH₃)−CH₂−CH₃", mainLen: 4, coohAt: 1, branches: [{ at: 2, pos: "top", type: "me" }], reason: "Rantai terpanjang: 4 karbon (−COOH ialah C1) + cabang metil pada C2 → Asid 2-metilbutanoik.§§Longest chain: 4 carbons (−COOH is C1) + methyl branch at C2 → 2-methylbutanoic acid." },
          { name: "Asid 3-metilbutanoik§§3-methylbutanoic acid", condensed: "HOOC−CH₂−CH(CH₃)−CH₃", mainLen: 4, coohAt: 1, branches: [{ at: 3, pos: "top", type: "me" }], reason: "Rantai terpanjang: 4 karbon (−COOH ialah C1) + cabang metil pada C3 → Asid 3-metilbutanoik.§§Longest chain: 4 carbons (−COOH is C1) + methyl branch at C3 → 3-methylbutanoic acid." },
          { name: "Asid 2,2-dimetilpropanoik§§2,2-dimethylpropanoic acid", condensed: "HOOC−C(CH₃)₂−CH₃", mainLen: 3, coohAt: 1, branches: [{ at: 2, pos: "top", type: "me" }, { at: 2, pos: "bot", type: "me" }], reason: "Rantai terpanjang: 3 karbon (−COOH ialah C1) + 2 cabang metil pada C2 → Asid 2,2-dimetilpropanoik.§§Longest chain: 3 carbons (−COOH is C1) + 2 methyl branches at C2 → 2,2-dimethylpropanoic acid." }
        ]
      },
      ester: {
        2: [
          { name: "Metil metanoat§§Methyl methanoate", condensed: "HCOOCH₃", acidLen: 1, alcLen: 1, aroma: "Aroma eter lembut / Mild ether aroma", reason: "Terbentuk daripada Metanol (1C → Metil) + Asid metanoik (1C → metanoat) → Metil metanoat.§§Formed from Methanol (1C → Methyl) + Methanoic acid (1C → methanoate) → Methyl methanoate." }
        ],
        3: [
          { name: "Metil etanoat§§Methyl ethanoate", condensed: "CH₃COOCH₃", acidLen: 2, alcLen: 1, aroma: "Bau manis ringan (pelarut gam) / Mild sweet smell (glue solvent)", reason: "Terbentuk daripada Metanol (1C → Metil) + Asid etanoik (2C → etanoat) → Metil etanoat.§§Formed from Methanol (1C → Methyl) + Ethanoic acid (2C → ethanoate) → Methyl ethanoate." },
          { name: "Etil metanoat§§Ethyl methanoate", condensed: "HCOOC₂H₅", acidLen: 1, alcLen: 2, aroma: "Bau rum / raspberi / Rum / raspberry smell", reason: "Terbentuk daripada Etanol (2C → Etil) + Asid metanoik (1C → metanoat) → Etil metanoat (isomer bagi Metil etanoat).§§Formed from Ethanol (2C → Ethyl) + Methanoic acid (1C → methanoate) → Ethyl methanoate (isomer of Methyl ethanoate)." }
        ],
        4: [
          { name: "Etil etanoat§§Ethyl ethanoate", condensed: "CH₃COOC₂H₅", acidLen: 2, alcLen: 2, aroma: "Bau manis buah pir / epal (Aktiviti 2E KSSM) / Sweet pear / apple smell", reason: "Terbentuk daripada Etanol (2C → Etil) + Asid etanoik (2C → etanoat) → Etil etanoat.§§Formed from Ethanol (2C → Ethyl) + Ethanoic acid (2C → ethanoate) → Ethyl ethanoate." },
          { name: "Metil propanoat§§Methyl propanoate", condensed: "C₂H₅COOCH₃", acidLen: 3, alcLen: 1, aroma: "Bau buah-buahan manis / Sweet fruity smell", reason: "Terbentuk daripada Metanol (1C → Metil) + Asid propanoik (3C → propanoat) → Metil propanoat.§§Formed from Methanol (1C → Methyl) + Propanoic acid (3C → propanoate) → Methyl propanoate." },
          { name: "Propil metanoat§§Propyl methanoate", condensed: "HCOOC₃H₇", acidLen: 1, alcLen: 3, aroma: "Bau buah plum / pir / Plum / pear smell", reason: "Terbentuk daripada Propan-1-ol (3C → Propil) + Asid metanoik (1C → metanoat) → Propil metanoat.§§Formed from Propan-1-ol (3C → Propyl) + Methanoic acid (1C → methanoate) → Propyl methanoate." }
        ],
        5: [
          { name: "Propil etanoat§§Propyl ethanoate", condensed: "CH₃COOC₃H₇", acidLen: 2, alcLen: 3, aroma: "Bau buah pir masak / Ripe pear smell", reason: "Terbentuk daripada Propan-1-ol (3C → Propil) + Asid etanoik (2C → etanoat) → Propil etanoat.§§Formed from Propan-1-ol (3C → Propyl) + Ethanoic acid (2C → ethanoate) → Propyl ethanoate." },
          { name: "Etil propanoat§§Ethyl propanoate", condensed: "C₂H₅COOC₂H₅", acidLen: 3, alcLen: 2, aroma: "Bau buah nanas / Pineapple smell", reason: "Terbentuk daripada Etanol (2C → Etil) + Asid propanoik (3C → propanoat) → Etil propanoat.§§Formed from Ethanol (2C → Ethyl) + Propanoic acid (3C → propanoate) → Ethyl propanoate." },
          { name: "Metil butanoat§§Methyl butanoate", condensed: "C₃H₇COOCH₃", acidLen: 4, alcLen: 1, aroma: "Bau epal / nanas / Apple / pineapple smell", reason: "Terbentuk daripada Metanol (1C → Metil) + Asid butanoik (4C → butanoat) → Metil butanoat.§§Formed from Methanol (1C → Methyl) + Butanoic acid (4C → butanoate) → Methyl butanoate." },
          { name: "Butil metanoat§§Butyl methanoate", condensed: "HCOOC₄H₉", acidLen: 1, alcLen: 4, aroma: "Bau buah plum / raspberi / Plum / raspberry smell", reason: "Terbentuk daripada Butan-1-ol (4C → Butil) + Asid metanoik (1C → metanoat) → Butil metanoat.§§Formed from Butan-1-ol (4C → Butyl) + Methanoic acid (1C → methanoate) → Butyl methanoate." }
        ]
      }
    };

    function renderEsterSvg(iso, showNums, expanded) {
      const aL = iso.acidLen;
      const bL = iso.alcLen;
      const totalNodes = aL + 1 + bL; // acid carbons + (-O-) + alcohol carbons
      const dx = totalNodes >= 6 ? 96 : 108;
      const cy = 158;
      const x0 = Math.round(380 - ((totalNodes - 1) * dx) / 2);
      const posX = (idx) => x0 + idx * dx;
      const lines = [];
      const nodes = [];
      const badges = [];
      const drawBond = (x1, y1, x2, y2, order = 1, col = "#94a3b8") => {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const nx = -Math.sin(ang), ny = Math.cos(ang);
        if (order === 1) lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>`);
        else {
          const off = 4;
          lines.push(`<line x1="${x1 + nx * off}" y1="${y1 + ny * off}" x2="${x2 + nx * off}" y2="${y2 + ny * off}" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`);
          lines.push(`<line x1="${x1 - nx * off}" y1="${y1 - ny * off}" x2="${x2 - nx * off}" y2="${y2 - ny * off}" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`);
        }
      };
      const drawAtom = (x, y, txt, fill, stroke, textCol, r = 13) => {
        nodes.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`);
        nodes.push(`<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="${txt.length > 2 ? 9.5 : 12.5}" font-weight="800" fill="${textCol}">${txt}</text>`);
      };
      const drawH = (x1, y1, x2, y2) => {
        drawBond(x1, y1, x2, y2, 1, "#64748b");
        drawAtom(x2, y2, "H", "#1e293b", "#64748b", "#cbd5e1", 10);
      };
      // Highlight boxes for Acid part vs Alcohol part (cukup lebar untuk atom H hujung)
      const acidEndX = posX(aL - 1) + 34;
      const acidStartX = posX(0) - 58;
      const alcStartX = posX(aL) - 22;
      const alcEndX = posX(totalNodes - 1) + 58;
      const acidBoxW = acidEndX - acidStartX;
      const alcBoxW = alcEndX - alcStartX;
      const bgBoxes = `
        <rect x="${acidStartX}" y="42" width="${acidBoxW}" height="214" rx="12" fill="rgba(251,113,133,0.08)" stroke="rgba(251,113,133,0.4)" stroke-dasharray="5 3"/>
        <text x="${(acidStartX + acidEndX) / 2}" y="58" text-anchor="middle" fill="#fda4af" font-size="${acidBoxW < 170 ? "8.5" : "9.5"}" font-weight="700">${acidBoxW < 170 ? "Asid / Acid (−anoat)" : "Bahagian Asid / Acid Part (−anoate)"}</text>
        <rect x="${alcStartX}" y="42" width="${alcBoxW}" height="214" rx="12" fill="rgba(52,211,153,0.08)" stroke="rgba(52,211,153,0.4)" stroke-dasharray="5 3"/>
        <text x="${(alcStartX + alcEndX) / 2}" y="58" text-anchor="middle" fill="#6ee7b7" font-size="${alcBoxW < 170 ? "8.5" : "9.5"}" font-weight="700">${alcBoxW < 170 ? "Alkohol / Alcohol (Alkil−)" : "Bahagian Alkohol / Alcohol Part (Alkyl−)"}</text>
      `;
      // Draw backbone bonds
      for (let k = 0; k < totalNodes - 1; k++) {
        const col = (k === aL - 1 || k === aL) ? "#34d399" : "#94a3b8";
        drawBond(posX(k), cy, posX(k + 1), cy, 1, col);
      }
      // Acid carbons (0 .. aL-1, carbonyl C is at aL-1)
      for (let k = 0; k < aL; k++) {
        const x = posX(k);
        const isCarb = k === aL - 1;
        if (isCarb) {
          drawBond(x, cy, x, cy - 52, 2, "#fb7185");
          drawAtom(x, cy - 52, "O", "#4c0519", "#fb7185", "#fda4af", 12);
          if (aL === 1) {
            if (expanded) drawH(x, cy, x - 42, cy);
          }
          drawAtom(x, cy, (!expanded && aL === 1) ? "CH" : "C", "#4c0519", "#fb7185", "#ffe4e6", 13.5);
        } else {
          const hCnt = k === 0 ? 3 : 2;
          if (expanded) {
            drawH(x, cy, x, cy - 42);
            drawH(x, cy, x, cy + 42);
            if (k === 0) drawH(x, cy, x - 42, cy);
            drawAtom(x, cy, "C", "#0f172a", "#fb7185", "#f8fafc", 13);
          } else {
            drawAtom(x, cy, `CH${subNum(hCnt)}`, "#0f172a", "#fb7185", "#f8fafc", 16);
          }
        }
        if (showNums) {
          const cNum = aL - k;
          badges.push(`<circle cx="${x + 16}" cy="${cy + 20}" r="8.5" fill="#e11d48" stroke="#020617" stroke-width="1.2"/><text x="${x + 16}" y="${cy + 23.2}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800" fill="#fff">${cNum}</text>`);
        }
      }
      // Ester oxygen (-O-) at index aL
      drawAtom(posX(aL), cy, "O", "#064e3b", "#34d399", "#6ee7b7", 13);
      // Alcohol carbons (aL+1 .. totalNodes-1)
      for (let j = 0; j < bL; j++) {
        const idx = aL + 1 + j;
        const x = posX(idx);
        const hCnt = j === bL - 1 ? 3 : 2;
        if (expanded) {
          drawH(x, cy, x, cy - 42);
          drawH(x, cy, x, cy + 42);
          if (j === bL - 1) drawH(x, cy, x + 42, cy);
          drawAtom(x, cy, "C", "#0f172a", "#34d399", "#f8fafc", 13);
        } else {
          drawAtom(x, cy, `CH${subNum(hCnt)}`, "#0f172a", "#34d399", "#f8fafc", 16);
        }
        if (showNums) {
          badges.push(`<circle cx="${x + 16}" cy="${cy + 20}" r="8.5" fill="#059669" stroke="#020617" stroke-width="1.2"/><text x="${x + 16}" y="${cy + 23.2}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800" fill="#fff">${j + 1}</text>`);
        }
      }
      return `
        <svg viewBox="0 0 760 328" style="width:100%;height:auto;display:block;border-radius:12px;background:#020617;border:1px solid #334155;" role="img" aria-label="Formula Struktur Ester / Ester Structural Formula ${escapeRaw(biPlain(iso.name))}">
          ${bgBoxes}
          ${lines.join("")}
          ${nodes.join("")}
          ${badges.join("")}
          <text x="16" y="294" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" fill="#94a3b8">Kumpulan Berfungsi Karboksilat / Carboxylate Group (−COO−): <tspan fill="#34d399" font-weight="700">Alkil / Alkyl (Alkohol)</tspan> + <tspan fill="#fda4af" font-weight="700">Alkanoat / Alkanoate (Asid)</tspan></text>
          <text x="16" y="311" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" fill="#94a3b8">Aroma / Scent: <tspan fill="#fde68a" font-weight="700">${escapeRaw(iso.aroma || "Harum buah-buahan / Sweet fruity")}</tspan></text>
        </svg>
      `;
    }

    function renderOrganicSvg(iso, showNums, expanded) {
      const n = iso.mainLen;
      const dx = n >= 6 ? 94 : 104;
      const cy = 152;
      const x0 = Math.round(380 - ((n - 1) * dx) / 2);
      const cx = (i) => x0 + (i - 1) * dx;
      const lines = [];
      const nodes = [];
      const badges = [];

      const drawBond = (x1, y1, x2, y2, order = 1, color = "#e2e8f0") => {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const nx = -Math.sin(ang), ny = Math.cos(ang);
        if (order === 1) {
          lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>`);
        } else if (order === 2) {
          const off = 4;
          lines.push(`<line x1="${x1 + nx * off}" y1="${y1 + ny * off}" x2="${x2 + nx * off}" y2="${y2 + ny * off}" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>`);
          lines.push(`<line x1="${x1 - nx * off}" y1="${y1 - ny * off}" x2="${x2 - nx * off}" y2="${y2 - ny * off}" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>`);
        } else if (order === 3) {
          const off = 5.5;
          lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.3" stroke-linecap="round"/>`);
          lines.push(`<line x1="${x1 + nx * off}" y1="${y1 + ny * off}" x2="${x2 + nx * off}" y2="${y2 + ny * off}" stroke="${color}" stroke-width="2.3" stroke-linecap="round"/>`);
          lines.push(`<line x1="${x1 - nx * off}" y1="${y1 - ny * off}" x2="${x2 - nx * off}" y2="${y2 - ny * off}" stroke="${color}" stroke-width="2.3" stroke-linecap="round"/>`);
        }
      };

      const drawAtom = (x, y, txt, fill = "#0f172a", stroke = "#38bdf8", textCol = "#f8fafc", r = 13) => {
        nodes.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`);
        nodes.push(`<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="${txt.length > 2 ? 9.5 : 12.5}" font-weight="800" fill="${textCol}">${txt}</text>`);
      };

      const drawH = (x1, y1, x2, y2) => {
        drawBond(x1, y1, x2, y2, 1, "#64748b");
        drawAtom(x2, y2, "H", "#1e293b", "#64748b", "#cbd5e1", 10);
      };

      // 1. Draw parent chain C-C bonds
      for (let i = 1; i < n; i++) {
        const order = iso.doubleAt === i ? 2 : iso.tripleAt === i ? 3 : 1;
        const col = order > 1 ? "#34d399" : "#94a3b8";
        drawBond(cx(i), cy, cx(i + 1), cy, order, col);
      }

      // 2. Process each carbon i = 1..n
      for (let i = 1; i <= n; i++) {
        const x = cx(i);
        const leftOrder = i > 1 ? (iso.doubleAt === i - 1 ? 2 : iso.tripleAt === i - 1 ? 3 : 1) : 0;
        const rightOrder = i < n ? (iso.doubleAt === i ? 2 : iso.tripleAt === i ? 3 : 1) : 0;
        const brs = (iso.branches || []).filter((b) => b.at === i);
        const hasTopBr = brs.some((b) => b.pos === "top");
        const hasBotBr = brs.some((b) => b.pos === "bot");
        let usedTop = hasTopBr;
        let usedBot = hasBotBr;
        let usedLeft = leftOrder > 0;
        let usedRight = rightOrder > 0;
        let usedBonds = leftOrder + rightOrder + brs.length;

        // Carboxyl group (-COOH) on C1
        if (iso.coohAt === i) {
          usedBonds += 3; // =O (2) + -OH (1)
          usedTop = true;
          drawBond(x, cy, x, cy - 52, 2, "#fb7185");
          drawAtom(x, cy - 52, "O", "#4c0519", "#fb7185", "#fda4af", 12);
          usedLeft = true;
          drawBond(x, cy, x - 48, cy, 1, "#34d399");
          drawBond(x - 48, cy, x - 84, cy, 1, "#34d399");
          drawAtom(x - 48, cy, "O", "#064e3b", "#34d399", "#6ee7b7", 12);
          drawAtom(x - 84, cy, "H", "#064e3b", "#34d399", "#d1fae5", 10);
        }

        // Hydroxyl group (-OH)
        if (iso.ohAt === i) {
          usedBonds += 1;
          if (i === 1 && !usedLeft && n > 1) {
            usedLeft = true;
            drawBond(x, cy, x - 48, cy, 1, "#34d399");
            drawBond(x - 48, cy, x - 84, cy, 1, "#34d399");
            drawAtom(x - 48, cy, "O", "#064e3b", "#34d399", "#6ee7b7", 12);
            drawAtom(x - 84, cy, "H", "#064e3b", "#34d399", "#d1fae5", 10);
          } else if (i === 1 && n === 1) {
            usedRight = true;
            drawBond(x, cy, x + 48, cy, 1, "#34d399");
            drawBond(x + 48, cy, x + 84, cy, 1, "#34d399");
            drawAtom(x + 48, cy, "O", "#064e3b", "#34d399", "#6ee7b7", 12);
            drawAtom(x + 84, cy, "H", "#064e3b", "#34d399", "#d1fae5", 10);
          } else if (!usedBot) {
            usedBot = true;
            drawBond(x, cy, x, cy + 50, 1, "#34d399");
            drawBond(x, cy + 50, x, cy + 84, 1, "#34d399");
            drawAtom(x, cy + 50, "O", "#064e3b", "#34d399", "#6ee7b7", 12);
            drawAtom(x, cy + 84, "H", "#064e3b", "#34d399", "#d1fae5", 10);
          } else {
            usedTop = true;
            drawBond(x, cy, x, cy - 50, 1, "#34d399");
            drawBond(x, cy - 50, x, cy - 84, 1, "#34d399");
            drawAtom(x, cy - 50, "O", "#064e3b", "#34d399", "#6ee7b7", 12);
            drawAtom(x, cy - 84, "H", "#064e3b", "#34d399", "#d1fae5", 10);
          }
        }

        // Alkyl branches (methyl or ethyl)
        brs.forEach((b) => {
          const dir = b.pos === "top" ? -1 : 1;
          const by = cy + dir * 56;
          drawBond(x, cy, x, by, 1, "#fbbf24");
          if (b.type === "me") {
            if (expanded) {
              drawH(x, by, x - 28, by);
              drawH(x, by, x + 28, by);
              drawH(x, by, x, by + dir * 28);
              drawAtom(x, by, "C", "#451a03", "#fbbf24", "#fde68a", 12);
            } else {
              drawAtom(x, by, "CH₃", "#451a03", "#fbbf24", "#fde68a", 16);
            }
          } else if (b.type === "et") {
            const by2 = by + dir * 48;
            drawBond(x, by, x, by2, 1, "#fbbf24");
            if (expanded) {
              drawH(x, by, x - 28, by);
              drawH(x, by, x + 28, by);
              drawH(x, by2, x - 28, by2);
              drawH(x, by2, x + 28, by2);
              drawH(x, by2, x, by2 + dir * 27);
              drawAtom(x, by, "C", "#451a03", "#fbbf24", "#fde68a", 11.5);
              drawAtom(x, by2, "C", "#451a03", "#fbbf24", "#fde68a", 11.5);
            } else {
              drawAtom(x, by, "CH₂", "#451a03", "#fbbf24", "#fde68a", 15);
              drawAtom(x, by2, "CH₃", "#451a03", "#fbbf24", "#fde68a", 15);
            }
          }
        });

        // Remaining Hydrogens (exact 4 - usedBonds)
        const hCount = 4 - usedBonds;
        if (expanded) {
          if (hCount === 2 && !usedLeft && rightOrder === 2) {
            // Trigonal planar terminal =CH2 on left
            drawH(x, cy, x - 38, cy - 26);
            drawH(x, cy, x - 38, cy + 26);
          } else if (hCount === 2 && !usedRight && leftOrder === 2) {
            // Trigonal planar terminal =CH2 on right
            drawH(x, cy, x + 38, cy - 26);
            drawH(x, cy, x + 38, cy + 26);
          } else {
            const slots = [];
            if (!usedTop) slots.push([x, cy - 42]);
            if (!usedBot) slots.push([x, cy + 42]);
            if (!usedLeft) slots.push([x - 42, cy]);
            if (!usedRight) slots.push([x + 42, cy]);
            for (let k = 0; k < hCount && k < slots.length; k++) {
              drawH(x, cy, slots[k][0], slots[k][1]);
            }
          }
          drawAtom(x, cy, "C", "#0f172a", "#38bdf8", "#f8fafc", 13);
        } else {
          const lbl = hCount === 0 ? "C" : hCount === 1 ? "CH" : `CH${subNum(hCount)}`;
          drawAtom(x, cy, lbl, "#0f172a", "#38bdf8", "#f8fafc", lbl.length > 2 ? 16 : 14);
        }

        // Parent chain IUPAC carbon numbering badge (1, 2, 3...)
        if (showNums) {
          const numY = !usedTop ? cy - 20 : (!usedBot ? cy + 20 : cy - 20);
          const numX = x + 16;
          badges.push(`<circle cx="${numX}" cy="${numY}" r="8.5" fill="#2563eb" stroke="#020617" stroke-width="1.2"/><text x="${numX}" y="${numY + 3.2}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800" fill="#ffffff">${i}</text>`);
        }
      }

      return `
        <svg viewBox="0 0 760 328" style="width:100%;height:auto;display:block;border-radius:12px;background:#020617;border:1px solid #334155;" role="img" aria-label="Formula Struktur / Structural Formula ${escapeRaw(biPlain(iso.name))}">
          ${lines.join("")}
          ${nodes.join("")}
          ${badges.join("")}
          <text x="16" y="314" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" fill="#94a3b8">Petunjuk / Key: <tspan fill="#38bdf8" font-weight="700">● Rantai utama / Main chain</tspan>  <tspan fill="#fbbf24" font-weight="700">● Cabang alkil / Alkyl branch</tspan>  <tspan fill="#34d399" font-weight="700">● Kumpulan berfungsi / Functional group</tspan>  <tspan fill="#fb7185" font-weight="700">● C=O</tspan></text>
        </svg>
      `;
    }

    let series = "alkena";
    let n = 5;
    let isoIdx = 0;
    let showNums = true;
    let expanded = true;
    let mode = "explore"; // "explore" | "quiz"
    let quizItem = null;
    let quizOpts = [];
    let quizPick = null;
    let quizScore = 0;
    let quizTotal = 0;

    function buildQuizQuestion() {
      const pool = [];
      Object.keys(ISOMER_DB).forEach((sKey) => {
        Object.keys(ISOMER_DB[sKey]).forEach((nKey) => {
          ISOMER_DB[sKey][nKey].forEach((it) => {
            if (+nKey >= 3) pool.push({ sKey, nVal: +nKey, iso: it });
          });
        });
      });
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      const sameSeries = pool.filter((p) => p.sKey === chosen.sKey && p.iso.name !== chosen.iso.name);
      const distractors = [];
      const used = new Set([chosen.iso.name]);
      sameSeries.sort(() => Math.random() - 0.5).forEach((p) => {
        if (distractors.length < 3 && !used.has(p.iso.name)) { used.add(p.iso.name); distractors.push(p.iso.name); }
      });
      while (distractors.length < 3) {
        const rnd = pool[Math.floor(Math.random() * pool.length)];
        if (!used.has(rnd.iso.name)) { used.add(rnd.iso.name); distractors.push(rnd.iso.name); }
      }
      quizItem = chosen;
      quizOpts = [chosen.iso.name, ...distractors].sort(() => Math.random() - 0.5);
      quizPick = null;
    }

    el.innerHTML = `
      <div class="sim-dark-stage stack-md">
        <div class="btn-row" style="justify-content:space-between;align-items:center;">
          <div class="btn-row">
            <button id="orgModeExp" class="btn btn-sm btn-lime" type="button">🔬 Mod Peneroka 6 Siri Homolog &amp; Isomer <em class="bi-en-inline">6 Homologous Series &amp; Isomers Explorer</em></button>
            <button id="orgModeQuiz" class="btn btn-sm btn-dark" type="button">🎯 Mod Kuiz Penamaan IUPAC <em class="bi-en-inline">IUPAC Naming Quiz</em></button>
          </div>
          <div class="btn-row">
            <button id="orgToggleExp" class="btn btn-dark btn-sm" type="button">Struktur Penuh (H) <em class="bi-en-inline">Full Structure</em></button>
            <button id="orgToggleNum" class="btn btn-brand btn-sm" type="button"># Nombor Karbon <em class="bi-en-inline">Carbon No.</em>: ON</button>
          </div>
        </div>

        <div id="orgExploreControls" class="stack-md">
          <div class="grid-2">
            <div>
              <small style="color:#94a3b8;"><strong>1. Pilih Siri Homolog (6 Siri KSSM T5) <em class="bi-en-inline">Select Homologous Series</em></strong></small>
              <select id="orgS" class="select-field" style="margin-top:0.3rem;">
                <option value="alkana">Alkana / Alkanes (CₙH₂ₙ₊₂) — n = 1..6</option>
                <option value="alkena" selected>Alkena / Alkenes (CₙH₂ₙ) — n = 2..6</option>
                <option value="alkuna">Alkuna / Alkynes (CₙH₂ₙ₋₂) — n = 2..6</option>
                <option value="alkohol">Alkohol / Alcohols (CₙH₂ₙ₊₁OH) — n = 1..5</option>
                <option value="asid">Asid Karboksilik / Carboxylic Acids (CₙH₂ₙ₊₁COOH, n = 0,1,2...) — C = 1..5</option>
                <option value="ester">Ester / Esters (CₘH₂ₘ₊₁COOCₙH₂ₙ₊₁) — C = 2..5</option>
              </select>
            </div>
            <div class="sim-subpanel" style="padding:0.65rem 0.9rem;">
              <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;margin-bottom:0.3rem;">
                <span>2. Bilangan Atom Karbon (n) <em class="bi-en-inline">Number of Carbon Atoms</em></span>
                <span id="orgNV" style="color:#34d399;font-family:var(--font-mono);">n = 5</span>
              </div>
              <input id="orgN" type="range" min="2" max="6" value="5" style="width:100%;" />
            </div>
          </div>

          <!-- Bar Pilihan Semua Isomer -->
          <div class="sim-subpanel stack-sm">
            <strong id="orgIsoHeader" style="font-size:0.85rem;color:#f8fafc;">Pilih Isomer Struktur <em class="bi-en-inline">Select Structural Isomer</em>:</strong>
            <div id="orgIsoBtns" class="btn-row"></div>
          </div>
        </div>

        <!-- Kanvas Formula Struktur SVG -->
        <div id="orgSvgWrap"></div>

        <!-- Panel Peneroka -->
        <div id="orgExploreInfo" class="stack-sm">
          <div id="orgOut" class="readout-row three"></div>
          <div id="orgReason" class="sim-subpanel" style="font-size:0.84rem;color:#e2e8f0;border-left:4px solid #34d399;"></div>
          <div id="orgPhys" class="sim-subpanel stack-sm" style="font-size:0.83rem;color:#cbd5e1;border-left:4px solid #38bdf8;"></div>
        </div>

        <!-- Panel Kuiz IUPAC -->
        <div id="orgQuizBox" class="sim-subpanel stack-sm" style="display:none;border-left:4px solid #fbbf24;"></div>
      </div>
    `;

    const selS = el.querySelector("#orgS");
    const rngN = el.querySelector("#orgN");

    function render() {
      el.querySelector("#orgModeExp").className = `btn btn-sm ${mode === "explore" ? "btn-lime" : "btn-dark"}`;
      el.querySelector("#orgModeQuiz").className = `btn btn-sm ${mode === "quiz" ? "btn-lime" : "btn-dark"}`;
      el.querySelector("#orgToggleExp").innerHTML = expanded
        ? `Paparan: Struktur Penuh (H) <em class="bi-en-inline">View: Full Structure</em>`
        : `Paparan: Formula Ringkas <em class="bi-en-inline">View: Condensed</em>`;
      el.querySelector("#orgToggleNum").innerHTML = showNums
        ? `# Nombor IUPAC <em class="bi-en-inline">IUPAC No.</em>: ON`
        : `# Nombor IUPAC <em class="bi-en-inline">IUPAC No.</em>: OFF`;

      if (mode === "quiz") {
        if (!quizItem) buildQuizQuestion();
        el.querySelector("#orgExploreControls").style.display = "none";
        el.querySelector("#orgExploreInfo").style.display = "none";
        const qBox = el.querySelector("#orgQuizBox");
        qBox.style.display = "grid";
        const qMeta = SERIES_META[quizItem.sKey];
        const svgHtml = quizItem.sKey === "ester"
          ? renderEsterSvg(quizItem.iso, showNums, expanded)
          : renderOrganicSvg(quizItem.iso, showNums, expanded);
        el.querySelector("#orgSvgWrap").innerHTML = svgHtml;

        const isCorrect = quizPick === quizItem.iso.name;
        qBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <strong style="color:#fde68a;">🎯 Namakan Sebatian di Atas Mengikut Sistem IUPAC! <em class="bi-en-inline">Name the Compound Above Using IUPAC!</em> (${qMeta.formula(quizItem.nVal)} | ${biInline(qMeta.grp, true)})</strong>
            <span style="font-family:var(--font-mono);font-size:0.82rem;color:#34d399;">Skor <em class="bi-en-inline">Score</em>: ${quizScore}/${quizTotal}</span>
          </div>
          <div class="grid-2">
            ${quizOpts.map((opt) => {
              let cls = "btn-dark";
              if (quizPick !== null) {
                if (opt === quizItem.iso.name) cls = "btn-lime";
                else if (opt === quizPick) cls = "btn-pink";
              }
              return `<button type="button" data-qopt="${escapeRaw(opt)}" class="btn btn-sm ${cls} org-q-opt">${biInline(opt, true)}</button>`;
            }).join("")}
          </div>
          ${quizPick !== null ? `
            <div style="padding:0.7rem 0.85rem;border-radius:10px;background:rgba(15,23,42,0.85);border:1px solid ${isCorrect ? "#22c55e" : "#fb7185"};font-size:0.83rem;color:#e2e8f0;">
              <strong style="color:${isCorrect ? "#4ade80" : "#fda4af"};">${isCorrect ? "✅ Tepat sekali! <em class=\"bi-en-inline\">Spot on!</em>" : `❌ Kurang tepat. Jawapan sebenar <em class="bi-en-inline">Actual answer</em>: ${biInline(quizItem.iso.name, true)}`}</strong>
              <p style="margin:0.35rem 0 0;"><strong>Sebab &amp; Langkah Penamaan IUPAC <em class="bi-en-inline">IUPAC Naming Steps &amp; Reason</em>:</strong><br/>${escapeHtml(quizItem.iso.reason)}</p>
            </div>
            <div><button id="orgNextQ" class="btn btn-brand btn-sm" type="button">➡ Soalan Seterusnya <em class="bi-en-inline">Next Question</em></button></div>
          ` : `<small style="color:#94a3b8;">💡 Tip: Kenal pasti kumpulan berfungsi terlebih dahulu, cari rantai karbon terpanjang yang mengandungi kumpulan berfungsi, dan beri nombor karbon terkecil kepadanya.<span class="bi-en">Tip: Identify the functional group first, find the longest carbon chain containing it, and assign it the lowest carbon number.</span></small>`}
        `;
        qBox.querySelectorAll(".org-q-opt").forEach((b) => {
          b.addEventListener("click", () => {
            if (quizPick !== null) return;
            quizPick = b.dataset.qopt;
            quizTotal++;
            if (quizPick === quizItem.iso.name) quizScore++;
            render();
          });
        });
        const nxt = qBox.querySelector("#orgNextQ");
        if (nxt) nxt.addEventListener("click", () => { buildQuizQuestion(); render(); });
        return;
      }

      el.querySelector("#orgExploreControls").style.display = "grid";
      el.querySelector("#orgExploreInfo").style.display = "grid";
      el.querySelector("#orgQuizBox").style.display = "none";

      const meta = SERIES_META[series];
      rngN.min = meta.minN;
      rngN.max = meta.maxN;
      if (n < meta.minN) n = meta.minN;
      if (n > meta.maxN) n = meta.maxN;
      rngN.value = n;
      el.querySelector("#orgNV").textContent = (series === "asid" || series === "ester")
        ? `C = ${n}${series === "asid" ? ` (n = ${n - 1})` : ""} (${meta.formula(n)})`
        : `n = ${n} (${meta.formula(n)})`;

      const list = ISOMER_DB[series][n] || [];
      if (isoIdx >= list.length) isoIdx = 0;
      const iso = list[isoIdx];

      el.querySelector("#orgIsoHeader").innerHTML =
        list.length > 1
          ? `Semua Isomer Struktur bagi <span style="color:#34d399;">${meta.formula(n)}</span> (${list.length} isomer ditemui — sama formula molekul, berbeza formula struktur):<span class="bi-en">All Structural Isomers for ${meta.formula(n)} (${list.length} isomers found — same molecular formula, different structural formulae):</span>`
          : `Struktur bagi <span style="color:#34d399;">${meta.formula(n)}</span> (Tiada isomer lain dalam siri ini):<span class="bi-en">Structure for ${meta.formula(n)} (No other isomers in this series):</span>`;

      const btnsWrap = el.querySelector("#orgIsoBtns");
      btnsWrap.innerHTML = list
        .map(
          (item, idx) =>
            `<button type="button" data-iso-i="${idx}" class="btn btn-sm ${idx === isoIdx ? "btn-lime" : "btn-dark"} org-iso-btn">${idx + 1}. ${biInline(item.name, true)}</button>`
        )
        .join("");

      btnsWrap.querySelectorAll(".org-iso-btn").forEach((b) => {
        b.addEventListener("click", () => {
          isoIdx = +b.dataset.isoI;
          render();
        });
      });

      el.querySelector("#orgSvgWrap").innerHTML = series === "ester"
        ? renderEsterSvg(iso, showNums, expanded)
        : renderOrganicSvg(iso, showNums, expanded);

      el.querySelector("#orgOut").innerHTML = `
        <div class="readout-card"><span>NAMA IUPAC TEPAT <em class="bi-en-inline">EXACT IUPAC NAME</em></span><strong style="font-size:0.95rem;">${biInline(iso.name, true)}</strong></div>
        <div class="readout-card"><span>FORMULA MOLEKUL / RINGKAS <em class="bi-en-inline">MOLECULAR / CONDENSED</em></span><strong style="font-size:0.9rem;color:#93c5fd;">${meta.formula(n)} &nbsp;|&nbsp; ${iso.condensed}</strong></div>
        <div class="readout-card"><span>KUMPULAN BERFUNGSI <em class="bi-en-inline">FUNCTIONAL GROUP</em></span><strong style="font-size:0.84rem;color:#fde68a;">${biInline(meta.grp)}</strong></div>
      `;
      el.querySelector("#orgReason").innerHTML = `
        <strong style="color:#34d399;">📐 3 Langkah &amp; Sebab Penamaan IUPAC <em class="bi-en-inline">3 Steps &amp; Reason for IUPAC Naming</em>:</strong><br/>${escapeHtml(iso.reason)}
        <div style="margin-top:0.35rem;font-size:0.79rem;color:#94a3b8;"><strong>Prinsip Isomerisme (SP 10.4):</strong> Isomer mempunyai <strong>formula molekul sama</strong> tetapi <strong>formula struktur berbeza</strong> → sifat kimia sama (jika siri homolog sama), tetapi sifat fizik (takat didih/lebur) sedikit berbeza.<span class="bi-en"><strong>Isomerism Principle (SP 10.4):</strong> Isomers have the <strong>same molecular formula</strong> but <strong>different structural formulae</strong> → similar chemical properties (within the same homologous series), but slightly different physical properties (melting/boiling points).</span></div>
      `;
      const phys = getPhysicalAnalysis(series, n, iso);
      el.querySelector("#orgPhys").innerHTML = `
        <div class="grid-3" style="font-size:0.8rem;">
          <div><strong style="color:#38bdf8;">Keadaan Fizik (Suhu Bilik) <em class="bi-en-inline">Physical State</em>:</strong><br/>${escapeHtml(phys.state)}</div>
          <div><strong style="color:#38bdf8;">Trend Takat Didih <em class="bi-en-inline">Boiling Point Trend</em>:</strong><br/>${escapeHtml(phys.bpTrend)}</div>
          <div><strong style="color:#38bdf8;">Keterlarutan Air <em class="bi-en-inline">Water Solubility</em>:</strong><br/>${escapeHtml(phys.sol)}</div>
        </div>
        <p style="margin:0.2rem 0 0;line-height:1.5;">${phys.why}</p>
      `;
    }

    selS.addEventListener("change", () => { series = selS.value; isoIdx = 0; render(); });
    rngN.addEventListener("input", () => { n = +rngN.value; isoIdx = 0; render(); });
    el.querySelector("#orgToggleExp").addEventListener("click", () => { expanded = !expanded; render(); });
    el.querySelector("#orgToggleNum").addEventListener("click", () => { showNums = !showNums; render(); });
    el.querySelector("#orgModeExp").addEventListener("click", () => { mode = "explore"; render(); });
    el.querySelector("#orgModeQuiz").addEventListener("click", () => { mode = "quiz"; if (!quizItem) buildQuizQuestion(); render(); });

    render();
  }

  /* ------------------------------------------------------------------------
     (P) T4 B4 (SP 4.6.2): EKSPERIMEN 4.2 — SIFAT KIMIA OKSIDA UNSUR KALA 3
     ------------------------------------------------------------------------ */
  function mountPeriod3OxidesSim(el) {
    let tab = "air";
    let selA = "Na2O";
    let selB = "MgO";
    const partA = {
      Na2O: { name: "Natrium oksida (Na₂O)", sol: "Pepejal putih larut dalam air membentuk larutan tidak berwarna.", ph: "13.0", col: "#3b82f6", kind: "Oksida Bes", eq: "Na₂O(p) + H₂O(ce) → 2NaOH(ak)" },
      MgO: { name: "Magnesium oksida (MgO)", sol: "Pepejal putih sedikit larut dalam air membentuk larutan tidak berwarna.", ph: "9.0", col: "#38bdf8", kind: "Oksida Bes", eq: "MgO(p) + H₂O(ce) → Mg(OH)₂(ak)" },
      Al2O3: { name: "Aluminium oksida (Al₂O₃)", sol: "Pepejal putih TIDAK larut dalam air (mendap di dasar tabung uji).", ph: "7.0", col: "#94a3b8", kind: "Oksida Amfoterik", eq: "Tidak bertindak balas / tidak larut dalam air" },
      SO2: { name: "Sulfur dioksida (SO₂)", sol: "Gas larut dalam air membentuk larutan berasid tidak berwarna.", ph: "3.0", col: "#ef4444", kind: "Oksida Asid", eq: "SO₂(g) + H₂O(ce) → H₂SO₃(ak)" }
    };
    const partB = {
      MgO: { name: "Magnesium oksida (MgO)", naoh: false, hno3: true, naohTxt: "Tiada perubahan (pepejal putih tidak larut).", hno3Txt: "Larut membentuk larutan tidak berwarna (Mg(NO₃)₂).", kind: "Oksida Bes", eq: "MgO + 2HNO₃ → Mg(NO₃)₂ + H₂O" },
      Al2O3: { name: "Aluminium oksida (Al₂O₃)", naoh: true, hno3: true, naohTxt: "Larut membentuk larutan tidak berwarna (natrium aluminat).", hno3Txt: "Larut membentuk larutan tidak berwarna (Al(NO₃)₃).", kind: "Oksida Amfoterik", eq: "Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O  |  Al₂O₃ + 6HNO₃ → 2Al(NO₃)₃ + 3H₂O" },
      SiO2: { name: "Silikon(IV) oksida (SiO₂)", naoh: true, hno3: false, naohTxt: "Larut perlahan apabila dipanaskan membentuk larutan tidak berwarna (natrium silikat).", hno3Txt: "Tiada perubahan (pepejal putih tidak larut).", kind: "Oksida Asid", eq: "SiO₂ + 2NaOH → Na₂SiO₃ + H₂O" }
    };

    function render() {
      const a = partA[selA];
      const b = partB[selB];
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-p3t="air" class="btn btn-sm ${tab === "air" ? "btn-lime" : "btn-dark"} p3-tab" type="button">💧 Bahagian A: Dengan Air + Meter pH</button>
            <button data-p3t="ab" class="btn btn-sm ${tab === "ab" ? "btn-lime" : "btn-dark"} p3-tab" type="button">🔥 Bahagian B: Dengan NaOH 2.0 M &amp; HNO₃ 2.0 M</button>
          </div>
          ${
            tab === "air"
              ? `<div class="grid-4">${Object.keys(partA).map((k) => `<button data-p3a="${k}" class="btn btn-sm ${k === selA ? "btn-lime" : "btn-dark"} p3-a" type="button">${k.replace(/[0-9]/g, (ch) => "₀₁₂₃₄₅₆₇₈₉"[+ch])}</button>`).join("")}</div>
                 <div class="sim-grid" style="grid-template-columns:0.48fr 1fr;align-items:center;">
                   <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
                     <svg viewBox="0 0 180 165" style="width:165px;height:150px;">
                       <rect x="38" y="24" width="38" height="118" rx="19" fill="rgba(255,255,255,0.06)" stroke="#e2e8f0" stroke-width="2"/>
                       <rect x="40" y="66" width="34" height="74" rx="16" fill="${a.col}" fill-opacity="0.32"/>
                       ${selA === "Al2O3" ? '<ellipse cx="57" cy="134" rx="12" ry="4" fill="#f8fafc"/>' : ""}
                       <rect x="102" y="34" width="62" height="44" rx="6" fill="#0f172a" stroke="${a.col}" stroke-width="2"/>
                       <text x="133" y="52" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="bold">METER pH</text>
                       <text x="133" y="69" text-anchor="middle" fill="#c8ff2e" font-size="14" font-weight="800">pH ${a.ph}</text>
                       <path d="M102 56 L88 56 L88 14 L57 14 L57 115" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                       <text x="90" y="158" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="bold">${a.kind}</text>
                     </svg>
                   </div>
                   <div class="sim-subpanel stack-sm" style="font-size:0.86rem;">
                     <strong style="color:#c8ff2e;">${a.name} + 10 cm³ Air Suling</strong>
                     <p>${a.sol}</p>
                     <div class="eq-box">${a.eq}</div>
                     <p style="color:#fbbf24;font-size:0.82rem;"><strong>Pengelasan:</strong> ${a.kind} (pH ≈ ${a.ph})</p>
                   </div>
                 </div>`
              : `<div class="grid-3">${Object.keys(partB).map((k) => `<button data-p3b="${k}" class="btn btn-sm ${k === selB ? "btn-lime" : "btn-dark"} p3-b" type="button">${partB[k].name}</button>`).join("")}</div>
                 <div class="sim-grid" style="grid-template-columns:0.55fr 1fr;align-items:center;">
                   <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
                     <svg viewBox="0 0 210 165" style="width:195px;height:150px;">
                       <rect x="38" y="24" width="36" height="108" rx="18" fill="rgba(56,189,248,0.14)" stroke="#e2e8f0" stroke-width="2"/>
                       ${!b.naoh ? '<ellipse cx="56" cy="126" rx="11" ry="4" fill="#f8fafc"/>' : ""}
                       <text x="56" y="150" text-anchor="middle" fill="${b.naoh ? "#c8ff2e" : "#fb7185"}" font-size="9" font-weight="bold">NaOH: ${b.naoh ? "LARUT" : "TAK LARUT"}</text>
                       <rect x="134" y="24" width="36" height="108" rx="18" fill="rgba(251,191,36,0.14)" stroke="#e2e8f0" stroke-width="2"/>
                       ${!b.hno3 ? '<ellipse cx="152" cy="126" rx="11" ry="4" fill="#f8fafc"/>' : ""}
                       <text x="152" y="150" text-anchor="middle" fill="${b.hno3 ? "#c8ff2e" : "#fb7185"}" font-size="9" font-weight="bold">HNO₃: ${b.hno3 ? "LARUT" : "TAK LARUT"}</text>
                     </svg>
                   </div>
                   <div class="sim-subpanel stack-sm" style="font-size:0.85rem;">
                     <strong style="color:#c8ff2e;">${b.name} — ${b.kind}</strong>
                     <p><strong>+ 5 cm³ NaOH 2.0 M (panas):</strong> ${b.naohTxt}</p>
                     <p><strong>+ 5 cm³ HNO₃ 2.0 M (panas):</strong> ${b.hno3Txt}</p>
                     <div class="eq-box">${b.eq}</div>
                   </div>
                 </div>`
          }
        </div>
      `;
      el.querySelectorAll(".p3-tab").forEach((btn) => btn.addEventListener("click", () => { tab = btn.dataset.p3t; render(); }));
      el.querySelectorAll(".p3-a").forEach((btn) => btn.addEventListener("click", () => { selA = btn.dataset.p3a; render(); }));
      el.querySelectorAll(".p3-b").forEach((btn) => btn.addEventListener("click", () => { selB = btn.dataset.p3b; render(); }));
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (Q) T4 B5 (SP 5.7.1): EKSPERIMEN 5.1 — SIFAT FIZIK SEBATIAN ION VS KOVALEN
     ------------------------------------------------------------------------ */
  function mountIonicCovLabSim(el) {
    let tab = "cond";
    let sub = "pbbr2";
    let heated = false;
    let sw = true;

    function render() {
      const lightsUp = sw && sub === "pbbr2" && heated;
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-ict="cond" class="btn btn-sm ${tab === "cond" ? "btn-lime" : "btn-dark"} ic-tab" type="button">⚡ A: Kekonduksian Elektrik <em class="bi-en-inline">Electrical Conductivity</em></button>
            <button data-ict="sol" class="btn btn-sm ${tab === "sol" ? "btn-lime" : "btn-dark"} ic-tab" type="button">🧪 B: Keterlarutan Pelarut <em class="bi-en-inline">Solvent Solubility</em></button>
            <button data-ict="mp" class="btn btn-sm ${tab === "mp" ? "btn-lime" : "btn-dark"} ic-tab" type="button">🔥 C: Perbandingan Takat Lebur <em class="bi-en-inline">Melting Point Comparison</em></button>
          </div>
          ${
            tab === "cond"
              ? `<div class="btn-row">
                   <button data-ics="pbbr2" class="btn btn-sm ${sub === "pbbr2" ? "btn-lime" : "btn-dark"} ic-sub" type="button">Sebatian Ion <em class="bi-en-inline">Ionic Compound</em>: PbBr₂</button>
                   <button data-ics="naph" class="btn btn-sm ${sub === "naph" ? "btn-lime" : "btn-dark"} ic-sub" type="button">Sebatian Kovalen <em class="bi-en-inline">Covalent Compound</em>: Naftalena <em class="bi-en-inline">Naphthalene</em></button>
                   <button id="icHeatBtn" class="btn btn-sm ${heated ? "btn-pink" : "btn-dark"}" type="button">${heated ? "🔥 Dipanaskan (Leburan) <em class=\"bi-en-inline\">Heated (Molten)</em>" : "❄️ Keadaan Pepejal <em class=\"bi-en-inline\">Solid State</em>"}</button>
                   <button id="icSwBtn" class="btn btn-sm ${sw ? "btn-lime" : "btn-dark"}" type="button">Suis <em class="bi-en-inline">Switch</em>: ${sw ? "HIDUP <em class=\"bi-en-inline\">ON</em>" : "MATI <em class=\"bi-en-inline\">OFF</em>"}</button>
                 </div>
                 <div class="sim-grid" style="grid-template-columns:0.5fr 1fr;align-items:center;">
                   <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
                     <svg viewBox="0 0 220 175" style="width:205px;height:160px;">
                       <circle cx="110" cy="22" r="14" fill="${lightsUp ? "#fde047" : "#1e293b"}" stroke="${lightsUp ? "#facc15" : "#64748b"}" stroke-width="2.5"/>
                       <text x="110" y="26" text-anchor="middle" fill="${lightsUp ? "#111318" : "#94a3b8"}" font-size="9" font-weight="bold">${lightsUp ? "ON" : "OFF"}</text>
                       <polyline points="92,62 92,22 96,22" fill="none" stroke="#38bdf8" stroke-width="2"/>
                       <polyline points="128,62 128,22 124,22" fill="none" stroke="#38bdf8" stroke-width="2"/>
                       <rect x="89" y="58" width="6" height="58" fill="#475569"/>
                       <rect x="125" y="58" width="6" height="58" fill="#475569"/>
                       <path d="M72 78 L82 124 L138 124 L148 78 Z" fill="${heated ? "rgba(251,191,36,0.42)" : "#e2e8f0"}" stroke="#cbd5e1" stroke-width="2"/>
                       ${heated ? '<path d="M110 126 Q102 135 110 142 Q118 135 110 126 Z" fill="#38bdf8"/><rect x="104" y="142" width="12" height="16" fill="#475569"/>' : ""}
                       <text x="110" y="170" text-anchor="middle" fill="#c8ff2e" font-size="8.2" font-weight="bold">${lightsUp ? "MENTOL MENYALA / BULB LIGHTS UP!" : "Mentol tidak menyala / Bulb does not light"}</text>
                     </svg>
                   </div>
                   <div class="sim-subpanel stack-sm" style="font-size:0.86rem;">
                     <strong style="color:#c8ff2e;">${sub === "pbbr2" ? "Plumbum(II) bromida, PbBr₂ (Sebatian Ion) <em class=\"bi-en-inline\">Lead(II) bromide (Ionic)</em>" : "Naftalena, C₁₀H₈ (Sebatian Kovalen) <em class=\"bi-en-inline\">Naphthalene (Covalent)</em>"} — ${heated ? "Leburan <em class=\"bi-en-inline\">Molten</em>" : "Pepejal <em class=\"bi-en-inline\">Solid</em>"}</strong>
                     <p>${lightsUp
                       ? "Mentol MENYALA terang! Dalam keadaan leburan, ion Pb²⁺ dan ion Br⁻ bebas bergerak untuk membawa cas elektrik.<span class=\"bi-en\">The bulb LIGHTS UP brightly! In the molten state, Pb²⁺ and Br⁻ ions are free to move to carry electric charges.</span>"
                       : sub === "pbbr2"
                         ? (sw
                             ? "Mentol TIDAK menyala. Dalam pepejal, ion Pb²⁺ dan Br⁻ terikat tetap oleh daya elektrostatik kuat dan tidak dapat bergerak bebas.<span class=\"bi-en\">The bulb DOES NOT light up. In solid state, Pb²⁺ and Br⁻ ions are held in fixed positions by strong electrostatic forces and cannot move freely.</span>"
                             : "Suis dimatikan — litar terbuka.<span class=\"bi-en\">Switch is turned off — open circuit.</span>")
                         : "Mentol TIDAK menyala sama ada pepejal mahupun leburan kerana naftalena terdiri daripada molekul neutral tanpa ion bebas bergerak.<span class=\"bi-en\">The bulb DOES NOT light up in either solid or molten state because naphthalene consists of neutral molecules with no free-moving ions.</span>"}</p>
                     <p style="font-size:0.8rem;color:#fbbf24;">⚠️ Langkah berjaga-jaga: Jalankan dalam kebuk wasap (gas bromin beracun &amp; naftalena mudah terbakar).<span class="bi-en">Precaution: Carry out in a fume chamber (bromine gas is toxic &amp; naphthalene is flammable).</span></p>
                   </div>
                 </div>`
              : tab === "sol"
                ? `<div class="grid-2" style="font-size:0.85rem;">
                     <div class="sim-subpanel stack-sm" style="border-color:#38bdf8;">
                       <strong style="color:#38bdf8;">Magnesium klorida, MgCl₂ (Sebatian Ion) <em class="bi-en-inline">Magnesium chloride (Ionic)</em></strong>
                       <p>• <strong>Dalam Air Suling <em class="bi-en-inline">In Distilled Water</em>:</strong> <span style="color:#c8ff2e;font-weight:700;">LARUT <em class="bi-en-inline">SOLUBLE</em></span> membentuk larutan tidak berwarna (molekul air berkutub mengatasi tarikan elektrostatik ion).<span class="bi-en">Forms a colourless solution (polar water molecules overcome the electrostatic attraction between ions).</span></p>
                       <p>• <strong>Dalam Sikloheksana (pelarut organik) <em class="bi-en-inline">In Cyclohexane (organic solvent)</em>:</strong> <span style="color:#fb7185;font-weight:700;">TIDAK LARUT <em class="bi-en-inline">INSOLUBLE</em></span> (pepejal kekal di dasar / solid remains at bottom).</p>
                     </div>
                     <div class="sim-subpanel stack-sm" style="border-color:#fbbf24;">
                       <strong style="color:#fbbf24;">Naftalena, C₁₀H₈ (Sebatian Kovalen) <em class="bi-en-inline">Naphthalene (Covalent)</em></strong>
                       <p>• <strong>Dalam Air Suling <em class="bi-en-inline">In Distilled Water</em>:</strong> <span style="color:#fb7185;font-weight:700;">TIDAK LARUT <em class="bi-en-inline">INSOLUBLE</em></span> (molekul neutral tidak membentuk tarikan dengan air).<span class="bi-en">Neutral molecules do not form attractions with water.</span></p>
                       <p>• <strong>Dalam Sikloheksana (pelarut organik) <em class="bi-en-inline">In Cyclohexane (organic solvent)</em>:</strong> <span style="color:#c8ff2e;font-weight:700;">LARUT <em class="bi-en-inline">SOLUBLE</em></span> membentuk larutan tidak berwarna / forms a colourless solution.</p>
                     </div>
                   </div>`
                : `<div class="grid-2" style="font-size:0.85rem;">
                     <div class="sim-subpanel stack-sm" style="border-color:#ef4444;">
                       <strong style="color:#fda4af;">Magnesium klorida, MgCl₂ (Takat Lebur <em class="bi-en-inline">Melting Point</em> ≈ 714 °C)</strong>
                       <p>Tidak melebur pada pemanasan kukus air. Daya tarikan elektrostatik antara ion Mg²⁺ dan Cl⁻ sangat kuat; banyak tenaga haba diperlukan untuk mengatasinya.<span class="bi-en">Does not melt on water-bath heating. Electrostatic attraction between Mg²⁺ and Cl⁻ ions is very strong; a lot of heat energy is required to overcome it.</span></p>
                     </div>
                     <div class="sim-subpanel stack-sm" style="border-color:#c8ff2e;">
                       <strong style="color:#c8ff2e;">Naftalena, C₁₀H₈ (Takat Lebur <em class="bi-en-inline">Melting Point</em> = 80 °C)</strong>
                       <p>Cepat melebur apabila dipanaskan. Daya tarikan antara molekul (van der Waals) adalah lemah; sedikit tenaga haba sahaja diperlukan untuk mengatasinya.<span class="bi-en">Melts quickly when heated. Intermolecular forces (van der Waals) are weak; only a small amount of heat energy is needed to overcome them.</span></p>
                     </div>
                   </div>`
          }
        </div>
      `;
      el.querySelectorAll(".ic-tab").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.ict; render(); }));
      el.querySelectorAll(".ic-sub").forEach((b) => b.addEventListener("click", () => { sub = b.dataset.ics; render(); }));
      const hb = el.querySelector("#icHeatBtn"); if (hb) hb.addEventListener("click", () => { heated = !heated; render(); });
      const sb = el.querySelector("#icSwBtn"); if (sb) sb.addEventListener("click", () => { sw = !sw; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (R) T4 B6 (SP 6.1.3): EKSPERIMEN 6.1 & 6.2 — PERANAN AIR (ASID & ALKALI)
     ------------------------------------------------------------------------ */
  function mountAcidAlkaliWaterSim(el) {
    let mode = "acid";
    let hasWater = false;

    function render() {
      const isAcid = mode === "acid";
      const litmusCol = isAcid ? (hasWater ? "#ef4444" : "#3b82f6") : (hasWater ? "#3b82f6" : "#ef4444");
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-awm="acid" class="btn btn-sm ${isAcid ? "btn-lime" : "btn-dark"} aw-m" type="button">🧪 Eksp 6.1: Asid Oksalik (C₂H₂O₄)</button>
            <button data-awm="alkali" class="btn btn-sm ${!isAcid ? "btn-lime" : "btn-dark"} aw-m" type="button">🧪 Eksp 6.2: Pelet NaOH</button>
            <button id="awWaterBtn" class="btn btn-sm ${hasWater ? "btn-pink" : "btn-brand"}" type="button">${hasWater ? "🔄 Kosongkan (Keadaan Kering)" : "💧 Tambah 4 cm³ Air Suling & Goncang"}</button>
          </div>
          <div class="sim-grid" style="grid-template-columns:0.45fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 150 175" style="width:140px;height:160px;">
                <rect x="52" y="18" width="46" height="132" rx="23" fill="rgba(255,255,255,0.06)" stroke="#e2e8f0" stroke-width="2.2"/>
                ${hasWater ? '<rect x="54" y="76" width="42" height="72" rx="20" fill="rgba(56,189,248,0.34)"/>' : '<ellipse cx="75" cy="142" rx="15" ry="6" fill="#f8fafc"/>'}
                <rect x="68" y="34" width="14" height="76" rx="2" fill="${litmusCol}" stroke="#0f172a" stroke-width="1"/>
                <text x="75" y="168" text-anchor="middle" fill="#c8ff2e" font-size="9.5" font-weight="bold">${hasWater ? (isAcid ? "Litmus Biru → MERAH" : "Litmus Merah → BIRU") : "Tiada Perubahan Warna"}</text>
              </svg>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.86rem;">
              <strong style="color:#c8ff2e;">${isAcid ? "Pepejal Asid Oksalik + Kertas Litmus Biru" : "Pelet Natrium Hidroksida + Kertas Litmus Merah"} (${hasWater ? "+ 4 cm³ Air Suling" : "Kering / Tanpa Air"})</strong>
              <p>${hasWater ? (isAcid ? "Kertas litmus biru bertukar MERAH! Dengan kehadiran air, asid oksalik mengion menghasilkan ion hidrogen (H⁺) yang bebas bergerak menunjukkan sifat keasidan." : "Kertas litmus merah bertukar BIRU! Dengan kehadiran air, NaOH mengion menghasilkan ion hidroksida (OH⁻) yang bebas bergerak menunjukkan sifat kealkalian.") : (isAcid ? "Kertas litmus biru KEKAL BIRU. Tanpa air, asid oksalik wujud sebagai molekul neutral tanpa ion H⁺." : "Kertas litmus merah KEKAL MERAH. Tanpa air, ion OH⁻ dalam pepejal NaOH terikat tetap dan tidak bebas bergerak.")}</p>
              <div class="eq-box">${isAcid ? (hasWater ? "C₂H₂O₄(ak) ⇌ 2H⁺(ak) + C₂O₄²⁻(ak)" : "C₂H₂O₄(p) — tiada pengionan tanpa air") : (hasWater ? "NaOH(ak) → Na⁺(ak) + OH⁻(ak)" : "NaOH(p) — ion terikat tetap tanpa air")}</div>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".aw-m").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.awm; hasWater = false; render(); }));
      el.querySelector("#awWaterBtn").addEventListener("click", () => { hasWater = !hasWater; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (S) T4 B6 (SP 6.4.1 & 6.4.2): AKTIVITI 6.4 & 6.5 — SIFAT KIMIA ASID & ALKALI
     ------------------------------------------------------------------------ */
  function mountAcidAlkaliChemSim(el, amaliObj) {
    const RXNS = [
      { id: "a1", grp: "asid", title: "6.4A: H₂SO₄ + CuO (Bes)", col: "#2563eb", gas: "", obs: "Pepejal hitam CuO larut menghasilkan larutan BIRU (CuSO₄). Penyejatan & penyejukan menghasilkan hablur biru geometri sekata.", eq: "CuO(p) + H₂SO₄(ak) → CuSO₄(ak) + H₂O(ce)" },
      { id: "a2", grp: "asid", title: "6.4B: HCl + Serbuk Zn (Logam)", col: "rgba(226,232,240,0.45)", gas: "Gelembung gas H₂ → Kayu uji bernyala: BUNYI 'POP'!", obs: "Pembuakan gas tidak berwarna berlaku. Gas terbebas menghasilkan bunyi 'pop' dengan kayu uji bernyala (gas H₂).", eq: "Zn(p) + 2HCl(ak) → ZnCl₂(ak) + H₂(g)" },
      { id: "a3", grp: "asid", title: "6.4C: HNO₃ + CaCO₃ (Karbonat)", col: "rgba(226,232,240,0.45)", gas: "Gas CO₂ dialir ke air kapur → AIR KAPUR KERUH!", obs: "Pembuakan gas berlaku dengan cergas. Gas yang dialirkan ke dalam air kapur mengeruhkan air kapur (gas CO₂).", eq: "CaCO₃(p) + 2HNO₃(ak) → Ca(NO₃)₂(ak) + H₂O(ce) + CO₂(g)" },
      { id: "b1", grp: "alkali", title: "6.5A: NaOH + Asid Benzoik", col: "rgba(226,232,240,0.45)", gas: "", obs: "Pepejal putih asid benzoik larut membentuk larutan tidak berwarna. Penghabluran menghasilkan hablur putih natrium benzoat.", eq: "C₆H₅COOH(p) + NaOH(ak) → C₆H₅COONa(ak) + H₂O(ce)" },
      { id: "b2", grp: "alkali", title: "6.5B: NaOH + NH₄Cl (Panas)", col: "rgba(226,232,240,0.45)", gas: "Gas NH₃ berbau sengit → Litmus merah lembap bertukar BIRU!", obs: "Apabila dipanaskan, gas berbau sengit dibebaskan dan menukarkan kertas litmus merah lembap kepada biru (gas NH₃).", eq: "NaOH(ak) + NH₄Cl(p) → NaCl(ak) + H₂O(ce) + NH₃(g)" },
      { id: "b3", grp: "alkali", title: "6.5C: NaOH + CuSO₄ (Ion Logam)", col: "#1d4ed8", gas: "Mendakan BIRU kuprum(II) hidroksida terbentuk!", obs: "Mendakan biru tidak larut terbentuk serta-merta apabila larutan NaOH dititiskan ke dalam larutan CuSO₄.", eq: "Cu²⁺(ak) + 2OH⁻(ak) → Cu(OH)₂(p)" }
    ];
    let sel = amaliObj && amaliObj.spCode === "6.4.2" ? "b1" : "a1";
    let reacted = false;

    function render() {
      const r = RXNS.find((x) => x.id === sel) || RXNS[0];
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="grid-3">
            ${RXNS.map((x) => `<button data-acr="${x.id}" class="btn btn-sm ${x.id === sel ? "btn-lime" : "btn-dark"} ac-r" type="button">${x.title}</button>`).join("")}
          </div>
          <div class="sim-grid" style="grid-template-columns:0.46fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 170 165" style="width:155px;height:150px;">
                <rect x="60" y="28" width="50" height="114" rx="25" fill="rgba(255,255,255,0.06)" stroke="#e2e8f0" stroke-width="2"/>
                <rect x="62" y="76" width="46" height="64" rx="22" fill="${reacted ? r.col : "rgba(148,163,184,0.22)"}"/>
                ${reacted && r.id === "b3" ? '<ellipse cx="85" cy="132" rx="18" ry="7" fill="#2563eb"/>' : ""}
                ${reacted && (r.id === "a2" || r.id === "a3" || r.id === "b2") ? '<circle cx="78" cy="64" r="4" fill="#c8ff2e"/><circle cx="92" cy="52" r="5" fill="#c8ff2e"/><circle cx="84" cy="40" r="3.5" fill="#fbbf24"/>' : ""}
                <text x="85" y="158" text-anchor="middle" fill="#c8ff2e" font-size="9" font-weight="bold">${reacted ? "Tindak Balas Selesai!" : "Klik 'Jalankan'"}</text>
              </svg>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.86rem;">
              <div class="card-header" style="margin-bottom:0">
                <strong style="color:#c8ff2e;">${r.title}</strong>
                <button id="acRunBtn" class="btn btn-sm ${reacted ? "btn-dark" : "btn-pink"}" type="button">${reacted ? "🔄 Ulang Semula" : "▶ Jalankan Tindak Balas"}</button>
              </div>
              <p>${reacted ? r.obs : "Klik butang 'Jalankan Tindak Balas' untuk mencampurkan bahan dan memerhatikan hasil eksperimen."}</p>
              ${reacted && r.gas ? `<p style="color:#fbbf24;font-weight:700;">🔎 ${r.gas}</p>` : ""}
              <div class="eq-box">${r.eq}</div>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".ac-r").forEach((b) => b.addEventListener("click", () => { sel = b.dataset.acr; reacted = false; render(); }));
      el.querySelector("#acRunBtn").addEventListener("click", () => { reacted = !reacted; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (T) T4 B6 (SP 6.6.2): AKTIVITI 6.7 & 6.8 — LARUTAN PIAWAI & PENCAIRAN
     ------------------------------------------------------------------------ */
  function mountStdSolutionLabSim(el) {
    let mode = "solid";
    let step = 0;
    let mTarget = 0.25, vTarget = 100;
    let m1 = 0.25, m2 = 0.025, v2 = 250;
    const solidSteps = [
      "1. Kira jisim Na₂CO₃ (JFR = 106) menggunakan rumus n = MV/1000 dan jisim = n × 106.",
      "2. Timbang jisim tepat pepejal Na₂CO₃ pada penimbang elektronik dan larutkan dalam 25 cm³ air suling di dalam bikar.",
      "3. Pindahkan larutan ke kelalang volumetrik melalui corong turas. Bilas botol penimbang, bikar & corong dengan air suling dan tuang semua air bilasan ke dalam kelalang.",
      "4. Tambah air suling hingga hampir tanda senggatan, lalu gunakan penitis supaya aras meniskus tepat segaris tanda senggatan.",
      "5. Tutup kelalang volumetrik dengan penyumbat dan terbalikkan beberapa kali sehingga larutan sebati!"
    ];
    const dilSteps = [
      "1. Hitung isi padu larutan stok V₁ yang perlu dipipet menggunakan M₁V₁ = M₂V₂.",
      "2. Bilas pipet dengan sedikit larutan stok Na₂CO₃ (bukan air suling agar tidak mencairkan larutan dalam pipet).",
      "3. Pipetkan tepat V₁ cm³ larutan stok dan pindahkan ke dalam kelalang volumetrik.",
      "4. Tambah air suling hingga hampir tanda senggatan dan tepatkan aras meniskus dengan penitis.",
      "5. Tutup dengan penyumbat dan terbalikkan beberapa kali sehingga larutan piawai cair menjadi sebati!"
    ];

    function render() {
      const isSolid = mode === "solid";
      const list = isSolid ? solidSteps : dilSteps;
      const nMol = (mTarget * vTarget) / 1000;
      const massG = nMol * 106;
      const v1 = m1 > 0 ? (m2 * v2) / m1 : 0;
      const fillRatio = (step + 1) / list.length;
      const liqY = Math.round(145 - fillRatio * 88);
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-stm="solid" class="btn btn-sm ${isSolid ? "btn-lime" : "btn-dark"} st-m" type="button">⚖️ Akt 6.7: Daripada Pepejal Na₂CO₃</button>
            <button data-stm="dil" class="btn btn-sm ${!isSolid ? "btn-lime" : "btn-dark"} st-m" type="button">🧪 Akt 6.8: Kaedah Pencairan (M₁V₁ = M₂V₂)</button>
          </div>
          ${
            isSolid
              ? `<div class="grid-2">
                   <div><small style="color:#94a3b8;">Kepekatan Sasaran, M (mol dm⁻³)</small><input id="stM" type="number" step="0.05" min="0.05" max="2" value="${mTarget}" class="input-field"/></div>
                   <div><small style="color:#94a3b8;">Kelalang Volumetrik, V (cm³)</small><select id="stV" class="select-field"><option value="100" ${vTarget === 100 ? "selected" : ""}>100 cm³</option><option value="250" ${vTarget === 250 ? "selected" : ""}>250 cm³</option><option value="500" ${vTarget === 500 ? "selected" : ""}>500 cm³</option></select></div>
                 </div>`
              : `<div class="grid-3">
                   <div><small style="color:#94a3b8;">Kepekatan Stok, M₁ (M)</small><input id="stM1" type="number" step="0.05" value="${m1}" class="input-field"/></div>
                   <div><small style="color:#94a3b8;">Kepekatan Cair, M₂ (M)</small><input id="stM2" type="number" step="0.005" value="${m2}" class="input-field"/></div>
                   <div><small style="color:#94a3b8;">Isi Padu Akhir, V₂ (cm³)</small><select id="stV2" class="select-field"><option value="100" ${v2 === 100 ? "selected" : ""}>100 cm³</option><option value="250" ${v2 === 250 ? "selected" : ""}>250 cm³</option></select></div>
                 </div>`
          }
          <div class="sim-grid" style="grid-template-columns:0.45fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 180 175" style="width:165px;height:160px;">
                <clipPath id="vfClip"><path d="M80 26 L80 80 L44 148 L136 148 L100 80 L100 26 Z"/></clipPath>
                <rect x="40" y="${liqY}" width="100" height="${150 - liqY}" fill="rgba(56,189,248,0.48)" clip-path="url(#vfClip)"/>
                <path d="M80 26 L80 80 L44 148 L136 148 L100 80 L100 26" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
                <line x1="74" y1="57" x2="106" y2="57" stroke="#fbbf24" stroke-width="2"/>
                <text x="110" y="61" fill="#fbbf24" font-size="8.5" font-weight="bold">Senggatan</text>
                <text x="90" y="168" text-anchor="middle" fill="#c8ff2e" font-size="9.5" font-weight="bold">${isSolid ? `${vTarget} cm³ • ${massG.toFixed(2)} g` : `${v2} cm³ • Pipet ${v1.toFixed(1)} cm³`}</text>
              </svg>
            </div>
            <div class="stack-sm">
              <div class="eq-box">${isSolid ? `n = (${mTarget} × ${vTarget}) ÷ 1000 = ${nMol.toFixed(4)} mol  |  Jisim Na₂CO₃ = ${massG.toFixed(2)} g` : `M₁V₁ = M₂V₂  →  ${m1} × V₁ = ${m2} × ${v2}  →  V₁ = ${v1.toFixed(2)} cm³`}</div>
              <div class="sim-subpanel" style="font-size:0.86rem;">
                <strong style="color:#fbbf24;display:block;margin-bottom:0.25rem;">Langkah ${step + 1} / ${list.length}:</strong>
                <p>${list[step]}</p>
              </div>
              <div class="btn-row">
                <button id="stNextBtn" class="btn btn-lime btn-sm" type="button">${step === list.length - 1 ? "🔄 Ulang Dari Mula" : "Langkah Seterusnya &rarr;"}</button>
              </div>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".st-m").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.stm; step = 0; render(); }));
      el.querySelector("#stNextBtn").addEventListener("click", () => { step = (step + 1) % list.length; render(); });
      if (isSolid) {
        el.querySelector("#stM").addEventListener("input", (e) => { mTarget = Math.max(0.01, +e.target.value || 0.25); render(); });
        el.querySelector("#stV").addEventListener("change", (e) => { vTarget = +e.target.value; render(); });
      } else {
        el.querySelector("#stM1").addEventListener("input", (e) => { m1 = Math.max(0.01, +e.target.value || 0.25); render(); });
        el.querySelector("#stM2").addEventListener("input", (e) => { m2 = Math.max(0.001, +e.target.value || 0.025); render(); });
        el.querySelector("#stV2").addEventListener("change", (e) => { v2 = +e.target.value; render(); });
      }
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (U) T4 B6 (SP 6.9.1 – 6.9.3): KETERLARUTAN & PENYEDIAAN GARAM (6.5, 6.19–6.24)
     ------------------------------------------------------------------------ */
  function mountSaltPrepLabSim(el, amaliObj) {
    let tab = amaliObj && amaliObj.spCode === "6.9.2" ? "sol" : amaliObj && amaliObj.spCode === "6.9.3" ? "insol" : "test";
    const SALTS = [
      { f: "Zn(NO₃)₂", ok: true, rule: "Semua garam nitrat (NO₃⁻) larut dalam air." },
      { f: "NH₄NO₃", ok: true, rule: "Semua garam ammonium & nitrat larut dalam air." },
      { f: "ZnCl₂", ok: true, rule: "Kebanyakan klorida larut (kecuali PbCl₂, AgCl, Hg₂Cl₂)." },
      { f: "PbCl₂", ok: false, rule: "TIDAK LARUT dalam air sejuk (pengecualian HPA; larut bila dipanas)." },
      { f: "MgSO₄", ok: true, rule: "Kebanyakan sulfat larut (kecuali PbSO₄, BaSO₄, CaSO₄)." },
      { f: "PbSO₄", ok: false, rule: "TIDAK LARUT dalam air (pengecualian PBC)." },
      { f: "CaSO₄", ok: false, rule: "TIDAK LARUT / sangat sedikit larut (pengecualian PBC)." },
      { f: "ZnCO₃", ok: false, rule: "TIDAK LARUT — semua karbonat tak larut kecuali Na⁺, K⁺, NH₄⁺." },
      { f: "Na₂CO₃", ok: true, rule: "LARUT — semua garam natrium (Na⁺) larut dalam air." },
      { f: "(NH₄)₂CO₃", ok: true, rule: "LARUT — semua garam ammonium (NH₄⁺) larut dalam air." }
    ];
    const METHODS = [
      { id: "6.19", title: "Akt 6.19: Garam ANaK (KCl)", eq: "KOH + HCl → KCl + H₂O", steps: ["Titratkan 25 cm³ KOH 2.0 M + fenolftalein dengan HCl 2.0 M → dapat isi padu tepat V cm³.", "Ulang campur 25 cm³ KOH + V cm³ HCl TANPA penunjuk.", "Sejat hingga tepu → sejuk → turas hablur KCl → bilas & keringkan."] },
      { id: "6.20", title: "Akt 6.20: Asid + Oksida (Cu(NO₃)₂)", eq: "CuO + 2HNO₃ → Cu(NO₃)₂ + H₂O", steps: ["Panaskan 25 cm³ HNO₃ 2.0 M & tambah serbuk CuO hingga berlebihan.", "Turasan 1: Singkirkan lebihan serbuk hitam CuO.", "Sejat larutan biru hingga tepu (uji rod kaca) → sejuk → Turasan 2 dapat hablur biru."] },
      { id: "6.21", title: "Akt 6.21: Asid + Logam (ZnSO₄)", eq: "Zn + H₂SO₄ → ZnSO₄ + H₂", steps: ["Panaskan 20 cm³ H₂SO₄ 2.0 M & tambah serbuk Zn hingga berlebihan.", "Turasan 1: Singkirkan lebihan serbuk Zn.", "Sejat hasil turasan hingga tepu → sejuk → Turasan 2 dapat hablur putih ZnSO₄."] },
      { id: "6.22", title: "Akt 6.22: Asid + Karbonat (CuSO₄)", eq: "CuCO₃ + H₂SO₄ → CuSO₄ + H₂O + CO₂", steps: ["Panaskan 20 cm³ H₂SO₄ 2.0 M & tambah serbuk hijau CuCO₃ hingga berlebihan.", "Turasan 1: Singkirkan lebihan CuCO₃.", "Sejat hingga tepu → sejuk → Turasan 2 dapat hablur biru CuSO₄."] },
      { id: "6.23", title: "Akt 6.23: Penghabluran Semula", eq: "CuSO₄ tak tulen → CuSO₄ tulen", steps: ["Larutkan hablur CuSO₄ dalam air suling panas secukupnya sahaja.", "Turas larutan panas untuk singkirkan bendasing tak larut.", "Sejat hingga tepu → sejuk → turas, bilas sedikit air & keringkan hablur tulen."] }
    ];
    let saltIdx = 0, mIdx = 0, mStep = 0, insolMixed = false;

    function render() {
      const s = SALTS[saltIdx];
      const m = METHODS[mIdx];
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-spt="test" class="btn btn-sm ${tab === "test" ? "btn-lime" : "btn-dark"} sp-t" type="button">💧 Eksp 6.5: Keterlarutan Garam</button>
            <button data-spt="sol" class="btn btn-sm ${tab === "sol" ? "btn-lime" : "btn-dark"} sp-t" type="button">💎 Akt 6.19–6.23: Garam Terlarutkan</button>
            <button data-spt="insol" class="btn btn-sm ${tab === "insol" ? "btn-lime" : "btn-dark"} sp-t" type="button">⚪ Akt 6.24: Penguraian Ganda Dua (BaSO₄)</button>
          </div>
          ${
            tab === "test"
              ? `<div class="btn-row">${SALTS.map((x, i) => `<button data-si="${i}" class="btn btn-sm ${i === saltIdx ? "btn-lime" : "btn-dark"} sp-s" type="button">${x.f}</button>`).join("")}</div>
                 <div class="sim-subpanel stack-sm" style="border-color:${s.ok ? "#22c55e" : "#fb7185"};font-size:0.86rem;">
                   <strong style="color:${s.ok ? "#c8ff2e" : "#fda4af"};">${s.f} dalam 20 cm³ air suling → ${s.ok ? "✓ LARUT (Larutan tidak berwarna)" : "✕ TIDAK LARUT (Mendap di dasar bikar)"}</strong>
                   <p>${s.rule}</p>
                 </div>`
              : tab === "sol"
                ? `<div class="btn-row">${METHODS.map((x, i) => `<button data-mi="${i}" class="btn btn-sm ${i === mIdx ? "btn-lime" : "btn-dark"} sp-m" type="button">${x.title}</button>`).join("")}</div>
                   <div class="sim-subpanel stack-sm" style="font-size:0.86rem;">
                     <div class="eq-box">${m.eq}</div>
                     <p><strong style="color:#fbbf24;">Peringkat ${mStep + 1} / ${m.steps.length}:</strong> ${m.steps[mStep]}</p>
                     <div><button id="spNextM" class="btn btn-lime btn-sm" type="button">${mStep === m.steps.length - 1 ? "🔄 Ulang Kaedah" : "Peringkat Seterusnya &rarr;"}</button></div>
                   </div>`
                : `<div class="sim-subpanel stack-sm" style="font-size:0.86rem;">
                     <div class="card-header" style="margin-bottom:0">
                       <strong style="color:#c8ff2e;">25 cm³ Na₂SO₄ 2.0 M + 25 cm³ BaCl₂ 2.0 M</strong>
                       <button id="spMixInsol" class="btn btn-sm ${insolMixed ? "btn-dark" : "btn-pink"}" type="button">${insolMixed ? "🔄 Ulang Semula" : "🧪 Campurkan & Kacau"}</button>
                     </div>
                     <p>${insolMixed ? "Mendakan PUTIH barium sulfat (BaSO₄) terbentuk serta-merta! Turas mendakan, bilas dengan air suling (singkirkan NaCl melekat) dan keringkan antara dua kertas turas." : "Klik 'Campurkan & Kacau' untuk menjalankan tindak balas penguraian ganda dua."}</p>
                     <div class="eq-box">BaCl₂(ak) + Na₂SO₄(ak) → BaSO₄(p) + 2NaCl(ak)  |  Ion: Ba²⁺(ak) + SO₄²⁻(ak) → BaSO₄(p)</div>
                   </div>`
          }
        </div>
      `;
      el.querySelectorAll(".sp-t").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.spt; render(); }));
      el.querySelectorAll(".sp-s").forEach((b) => b.addEventListener("click", () => { saltIdx = +b.dataset.si; render(); }));
      el.querySelectorAll(".sp-m").forEach((b) => b.addEventListener("click", () => { mIdx = +b.dataset.mi; mStep = 0; render(); }));
      const nm = el.querySelector("#spNextM"); if (nm) nm.addEventListener("click", () => { mStep = (mStep + 1) % m.steps.length; render(); });
      const mi = el.querySelector("#spMixInsol"); if (mi) mi.addEventListener("click", () => { insolMixed = !insolMixed; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (V) T4 B6 (SP 6.9.4): EKSPERIMEN 6.6 — KAEDAH PERUBAHAN BERTERUSAN (PbI₂)
     ------------------------------------------------------------------------ */
  function mountContinuousVarLabSim(el) {
    let filled = 8;
    const heights = [0.5, 1.0, 1.5, 2.0, 2.5, 2.5, 2.5, 2.5]; // 5 cm³ Pb(NO3)2 0.5 M + 1..8 cm³ KI 1.0 M → lengkap pada 5.0 cm³ KI!

    function render() {
      const tubesSvg = heights
        .map((h, i) => {
          const x = 18 + i * 38;
          const active = i < filled;
          const pptH = active ? Math.round(h * 24) : 0;
          return `
            <rect x="${x}" y="20" width="22" height="106" rx="11" fill="rgba(226,232,240,0.12)" stroke="#e2e8f0" stroke-width="1.6"/>
            ${active ? `<rect x="${x + 2}" y="${124 - pptH}" width="18" height="${pptH}" rx="4" fill="#facc15"/>` : ""}
            <text x="${x + 11}" y="140" text-anchor="middle" fill="#c8ff2e" font-size="8.5" font-weight="bold">T${i + 1}</text>
            <text x="${x + 11}" y="152" text-anchor="middle" fill="#94a3b8" font-size="7.5">${i + 1} cm³</text>
          `;
        })
        .join("");

      const pts = ["34,128"]
        .concat(heights.slice(0, filled).map((h, i) => `${34 + (i + 1) * 30},${128 - h * 34}`))
        .join(" ");

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="card-header" style="margin-bottom:0">
            <span class="hero-pill pill-lime">5.00 cm³ Pb(NO₃)₂ 0.5 M + (1–8 cm³) KI 1.0 M</span>
            <div class="btn-row">
              <button id="cvAdd" class="btn btn-lime btn-sm" type="button">+ Isi Tabung Uji (${filled}/8)</button>
              <button id="cvReset" class="btn btn-dark btn-sm" type="button">🔄 Kosongkan</button>
            </div>
          </div>
          <div class="sim-grid">
            <div class="sim-subpanel" style="background:#020617;">
              <svg viewBox="0 0 330 162" style="width:100%;height:155px;">${tubesSvg}</svg>
            </div>
            <div class="sim-subpanel" style="background:#020617;">
              <svg viewBox="0 0 300 155" style="width:100%;height:155px;">
                <line x1="34" y1="15" x2="34" y2="128" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="34" y1="128" x2="285" y2="128" stroke="#cbd5e1" stroke-width="1.8"/>
                ${filled >= 1 ? `<polyline points="${pts}" fill="none" stroke="#facc15" stroke-width="2.6"/>` : ""}
                <circle cx="34" cy="128" r="2.8" fill="#cbd5e1"/>
                ${heights.slice(0, filled).map((h, i) => `<circle cx="${34 + (i + 1) * 30}" cy="${128 - h * 34}" r="3.5" fill="#ff2e88"/>`).join("")}
                ${filled >= 5 ? '<line x1="184" y1="43" x2="184" y2="128" stroke="#c8ff2e" stroke-dasharray="4,3" stroke-width="1.4"/><text x="184" y="34" text-anchor="middle" fill="#c8ff2e" font-size="8.5" font-weight="bold">Malar pada 5.0 cm³ KI</text>' : ""}
                <text x="6" y="13" fill="#94a3b8" font-size="8.5">Tinggi PbI₂ (cm)</text>
                <text x="160" y="146" text-anchor="middle" fill="#94a3b8" font-size="8.5">Isi padu KI 1.0 M (cm³)</text>
              </svg>
            </div>
          </div>
          <div class="eq-box">n(Pb²⁺) = (0.5 × 5)/1000 = 0.0025 mol  |  n(I⁻) lengkap = (1.0 × 5)/1000 = 0.0050 mol  ⇒  Nisbah 1 : 2  ⇒  Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p)</div>
        </div>
      `;
      el.querySelector("#cvAdd").addEventListener("click", () => { filled = filled >= 8 ? 1 : filled + 1; render(); });
      el.querySelector("#cvReset").addEventListener("click", () => { filled = 1; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (W) T4 B6 (SP 6.10.2): EKSP 6.7, 6.8 & AKT 6.26 — KESAN HABA & MAKMAL UJIAN 8 GAS
     ------------------------------------------------------------------------ */
  function mountHeatGasLabSim(el) {
    let tab = "gas";
    let selSalt = "ZnCO3";
    let heatPhase = "orig"; // orig | hot | cold
    let selGas = "O2";
    let selTest = "";
    let gasMystery = false;
    let gasScore = 0;

    const CO3 = {
      Na2CO3: { label: "Na₂CO₃", orig: "Putih§§White", origCol: "#f8fafc", hot: "Putih (tidak terurai)§§White (does not decompose)", hotCol: "#f8fafc", cold: "Putih§§White", coldCol: "#f8fafc", gas: "Tiada gas dibebaskan (air kapur kekal jernih)§§No gas released (limewater remains clear)", hasCo2: false, hasNo2: false, eq: "Tidak terurai oleh haba (garam karbonat logam sangat reaktif)§§Does not decompose on heating (carbonate salt of very reactive metal)" },
      CaCO3: { label: "CaCO₃", orig: "Putih§§White", origCol: "#f8fafc", hot: "Putih (CaO)§§White (CaO)", hotCol: "#f8fafc", cold: "Putih (CaO)§§White (CaO)", coldCol: "#f8fafc", gas: "Gas CO₂ dibebaskan — mengeruhkan air kapur§§CO₂ gas released — turns limewater cloudy", hasCo2: true, hasNo2: false, eq: "CaCO₃(p) —(panas / heat)→ CaO(p) + CO₂(g)" },
      ZnCO3: { label: "ZnCO₃", orig: "Putih§§White", origCol: "#f8fafc", hot: "KUNING semasa panas (ZnO)§§YELLOW when hot (ZnO)", hotCol: "#facc15", cold: "PUTIH semasa sejuk (ZnO)§§WHITE when cold (ZnO)", coldCol: "#f8fafc", gas: "Gas CO₂ dibebaskan — mengeruhkan air kapur§§CO₂ gas released — turns limewater cloudy", hasCo2: true, hasNo2: false, eq: "ZnCO₃(p) —(panas / heat)→ ZnO(p) + CO₂(g)" },
      PbCO3: { label: "PbCO₃", orig: "Putih§§White", origCol: "#f8fafc", hot: "PERANG semasa panas (PbO)§§BROWN when hot (PbO)", hotCol: "#b45309", cold: "KUNING semasa sejuk (PbO)§§YELLOW when cold (PbO)", coldCol: "#fde047", gas: "Gas CO₂ dibebaskan — mengeruhkan air kapur§§CO₂ gas released — turns limewater cloudy", hasCo2: true, hasNo2: false, eq: "PbCO₃(p) —(panas / heat)→ PbO(p) + CO₂(g)" },
      CuCO3: { label: "CuCO₃", orig: "Hijau§§Green", origCol: "#10b981", hot: "HITAM (CuO)§§BLACK (CuO)", hotCol: "#1e293b", cold: "HITAM (CuO)§§BLACK (CuO)", coldCol: "#1e293b", gas: "Gas CO₂ dibebaskan — mengeruhkan air kapur§§CO₂ gas released — turns limewater cloudy", hasCo2: true, hasNo2: false, eq: "CuCO₃(p) —(panas / heat)→ CuO(p) + CO₂(g)" }
    };
    const NO3 = {
      NaNO3: { label: "NaNO₃", orig: "Putih§§White", origCol: "#f8fafc", hot: "Putih (NaNO₂)§§White (NaNO₂)", hotCol: "#f8fafc", cold: "Putih (NaNO₂)§§White (NaNO₂)", coldCol: "#f8fafc", gas: "Gas O₂ sahaja (kayu uji berbara menyala semula; tiada gas perang)§§O₂ gas only (glowing wooden splinter relights; no brown gas)", hasCo2: false, hasNo2: false, eq: "2NaNO₃(p) —(panas / heat)→ 2NaNO₂(p) + O₂(g)" },
      "Mg(NO3)2": { label: "Mg(NO₃)₂", orig: "Putih§§White", origCol: "#f8fafc", hot: "Putih (MgO)§§White (MgO)", hotCol: "#f8fafc", cold: "Putih (MgO)§§White (MgO)", coldCol: "#f8fafc", gas: "Gas perang NO₂ (litmus biru lembap → merah) + Gas O₂ (kayu uji berbara menyala semula)§§Brown NO₂ gas (moist blue litmus → red) + O₂ gas (glowing splinter relights)", hasCo2: false, hasNo2: true, eq: "2Mg(NO₃)₂(p) —(panas / heat)→ 2MgO(p) + 4NO₂(g) + O₂(g)" },
      "Zn(NO3)2": { label: "Zn(NO₃)₂", orig: "Putih§§White", origCol: "#f8fafc", hot: "KUNING semasa panas (ZnO)§§YELLOW when hot (ZnO)", hotCol: "#facc15", cold: "PUTIH semasa sejuk (ZnO)§§WHITE when cold (ZnO)", coldCol: "#f8fafc", gas: "Gas perang NO₂ + Gas O₂§§Brown NO₂ gas + O₂ gas", hasCo2: false, hasNo2: true, eq: "2Zn(NO₃)₂(p) —(panas / heat)→ 2ZnO(p) + 4NO₂(g) + O₂(g)" },
      "Pb(NO3)2": { label: "Pb(NO₃)₂", orig: "Putih§§White", origCol: "#f8fafc", hot: "PERANG semasa panas (PbO)§§BROWN when hot (PbO)", hotCol: "#b45309", cold: "KUNING semasa sejuk (PbO)§§YELLOW when cold (PbO)", coldCol: "#fde047", gas: "Gas perang NO₂ + Gas O₂ (bunyi keretakan kedengaran)§§Brown NO₂ gas + O₂ gas (crackling sound heard)", hasCo2: false, hasNo2: true, eq: "2Pb(NO₃)₂(p) —(panas / heat)→ 2PbO(p) + 4NO₂(g) + O₂(g)" },
      "Cu(NO3)2": { label: "Cu(NO₃)₂", orig: "Biru§§Blue", origCol: "#3b82f6", hot: "HITAM (CuO)§§BLACK (CuO)", hotCol: "#1e293b", cold: "HITAM (CuO)§§BLACK (CuO)", coldCol: "#1e293b", gas: "Gas perang NO₂ + Gas O₂§§Brown NO₂ gas + O₂ gas", hasCo2: false, hasNo2: true, eq: "2Cu(NO₃)₂(p) —(panas / heat)→ 2CuO(p) + 4NO₂(g) + O₂(g)" }
    };

    const GASES = {
      O2: { sym: "O₂", name: "Gas Oksigen§§Oxygen Gas", short: "Oksigen / Oxygen", col: "rgba(226,232,240,0.12)", colText: "Tidak berwarna, tidak berbau§§Colourless, odourless", src: "Pemanasan kalium klorat(V), KClO₃§§Heating potassium chlorate(V), KClO₃", keyTest: "glow" },
      H2: { sym: "H₂", name: "Gas Hidrogen§§Hydrogen Gas", short: "Hidrogen / Hydrogen", col: "rgba(226,232,240,0.12)", colText: "Tidak berwarna, tidak berbau§§Colourless, odourless", src: "Tindak balas zink dengan asid sulfurik cair§§Reaction of zinc with dilute sulphuric acid", keyTest: "burn" },
      CO2: { sym: "CO₂", name: "Gas Karbon Dioksida§§Carbon Dioxide Gas", short: "Karbon Dioksida / CO₂", col: "rgba(226,232,240,0.12)", colText: "Tidak berwarna, tidak berbau§§Colourless, odourless", src: "Pemanasan zink karbonat, ZnCO₃ / CaCO₃ + asid§§Heating zinc carbonate, ZnCO₃ / CaCO₃ + acid", keyTest: "lime" },
      NH3: { sym: "NH₃", name: "Gas Ammonia§§Ammonia Gas", short: "Ammonia / NH₃", col: "rgba(226,232,240,0.14)", colText: "Tidak berwarna, berbau sengit§§Colourless, pungent smell", src: "Pemanasan campuran NH₄Cl + larutan NaOH§§Heating mixture of NH₄Cl + NaOH solution", keyTest: "litRed" },
      Cl2: { sym: "Cl₂", name: "Gas Klorin§§Chlorine Gas", short: "Klorin / Chlorine", col: "rgba(163,230,53,0.42)", colText: "Kuning kehijauan, berbau sengit§§Greenish-yellow, pungent smell", src: "Pemanasan MnO₂ dengan asid hidroklorik pekat§§Heating MnO₂ with concentrated hydrochloric acid", keyTest: "litBlue" },
      HCl: { sym: "HCl", name: "Gas Hidrogen Klorida§§Hydrogen Chloride Gas", short: "Hidrogen Klorida / HCl", col: "rgba(226,232,240,0.14)", colText: "Tidak berwarna, berbau sengit§§Colourless, pungent smell", src: "Pemanasan NaCl dengan asid sulfurik pekat§§Heating NaCl with concentrated sulphuric acid", keyTest: "nh3Rod" },
      SO2: { sym: "SO₂", name: "Gas Sulfur Dioksida§§Sulphur Dioxide Gas", short: "Sulfur Dioksida / SO₂", col: "rgba(226,232,240,0.14)", colText: "Tidak berwarna, berbau sengit§§Colourless, pungent smell", src: "Pemanasan Na₂SO₃ dengan asid hidroklorik cair§§Heating Na₂SO₃ with dilute hydrochloric acid", keyTest: "kmno4" },
      NO2: { sym: "NO₂", name: "Gas Nitrogen Dioksida§§Nitrogen Dioxide Gas", short: "Nitrogen Dioksida / NO₂", col: "rgba(180,83,9,0.58)", colText: "Perang, berbau sengit§§Brown, pungent smell", src: "Pemanasan kuat plumbum(II) nitrat, Pb(NO₃)₂§§Strong heating of lead(II) nitrate, Pb(NO₃)₂", keyTest: "litBlue" }
    };

    const GAS_TESTS = [
      { id: "glow", label: "🔥 Kayu Uji Berbara <em class=\"bi-en-inline\">Glowing Splinter</em>" },
      { id: "burn", label: "💥 Kayu Uji Bernyala <em class=\"bi-en-inline\">Burning Splinter</em>" },
      { id: "lime", label: "🥛 Salur ke Air Kapur <em class=\"bi-en-inline\">Pass into Limewater</em>" },
      { id: "litRed", label: "🟥 Litmus Merah Lembap <em class=\"bi-en-inline\">Moist Red Litmus</em>" },
      { id: "litBlue", label: "🟦 Litmus Biru Lembap <em class=\"bi-en-inline\">Moist Blue Litmus</em>" },
      { id: "nh3Rod", label: "🧪 Rod Kaca + NH₃ Pekat <em class=\"bi-en-inline\">Glass Rod + Conc. NH₃</em>" },
      { id: "kmno4", label: "🟣 Larutan KMnO₄ Berasid <em class=\"bi-en-inline\">Acidified KMnO₄</em>" }
    ];

    function evalGasTest(gasId, testId) {
      if (!testId) return { pos: false, visual: "idle", obs: "Pilih mana-mana alat ujian di sebelah kiri untuk menguji gas di dalam tabung uji.§§Select any testing tool on the left to test the gas in the test tube." };
      if (testId === "glow") {
        if (gasId === "O2") return { pos: true, visual: "relight", obs: "Kayu uji berbara MENYALA SEMULA dengan terang! (Ujian pengesahan positif bagi gas O₂).§§Glowing wooden splinter RELIGHTS brightly! (Positive confirmatory test for O₂ gas)." };
        return { pos: false, visual: "extinguish", obs: "Kayu uji berbara TIDAK menyala semula / terpadam.§§Glowing wooden splinter DOES NOT relight / extinguishes." };
      }
      if (testId === "burn") {
        if (gasId === "H2") return { pos: true, visual: "pop", obs: "Bunyi 'POP' kedengaran dan nyalaan terpadam! (Ujian pengesahan positif bagi gas H₂).§§A 'POP' sound is heard and the flame extinguishes! (Positive confirmatory test for H₂ gas)." };
        if (gasId === "O2") return { pos: false, visual: "relight", obs: "Nyalaan menjadi lebih marak (gunakan kayu uji berbara untuk ujian pengesahan piawai O₂).§§Flame burns brighter (use a glowing splinter for the standard confirmatory test of O₂)." };
        return { pos: false, visual: "extinguish", obs: "Tiada bunyi 'pop' — kayu uji bernyala terpadam.§§No 'pop' sound — burning wooden splinter extinguishes." };
      }
      if (testId === "lime") {
        if (gasId === "CO2") return { pos: true, visual: "chalky", obs: "Air kapur bertukar KERUH (mendakan putih CaCO₃ terbentuk)! (Ujian pengesahan positif bagi gas CO₂).§§Limewater turns CLOUDY (white CaCO₃ precipitate forms)! (Positive confirmatory test for CO₂ gas)." };
        if (gasId === "SO2") return { pos: false, visual: "chalky", obs: "Air kapur turut bertukar KERUH (mendakan putih CaSO₃ terbentuk) — gunakan ujian pengesahan khusus KMnO₄ berasid untuk membezakan SO₂ daripada CO₂!§§Limewater also turns CLOUDY (white CaSO₃ precipitate forms) — use the acidified KMnO₄ confirmatory test to distinguish SO₂ from CO₂!" };
        return { pos: false, visual: "clearLime", obs: "Air kapur kekal tidak berwarna (tiada perubahan).§§Limewater remains colourless (no change)." };
      }
      if (testId === "litRed") {
        if (gasId === "NH3") return { pos: true, visual: "litToBlue", obs: "Kertas litmus merah lembap bertukar kepada BIRU! (Gas beralkali — ujian pengesahan positif bagi gas NH₃).§§Moist red litmus paper turns BLUE! (Alkaline gas — positive confirmatory test for NH₃ gas)." };
        return { pos: false, visual: "litStayRed", obs: "Kertas litmus merah lembap KEKAL MERAH (tiada perubahan).§§Moist red litmus paper REMAINS RED (no change)." };
      }
      if (testId === "litBlue") {
        if (gasId === "Cl2") return { pos: true, visual: "litBleach", obs: "Kertas litmus biru lembap bertukar kepada MERAH lalu DILUNTURKAN menjadi PUTIH! (Gas kuning kehijauan — mengesahkan gas Cl₂).§§Moist blue litmus paper turns RED and is BLEACHED WHITE! (Greenish-yellow gas — confirms Cl₂ gas)." };
        if (gasId === "NO2") return { pos: true, visual: "litToRed", obs: "Gas PERANG menukarkan kertas litmus biru lembap kepada MERAH! (Gas berasid — mengesahkan gas NO₂).§§BROWN gas turns moist blue litmus paper RED! (Acidic gas — confirms NO₂ gas)." };
        if (gasId === "HCl" || gasId === "SO2" || gasId === "CO2") return { pos: false, visual: "litToRed", obs: "Kertas litmus biru lembap bertukar kepada MERAH (menunjukkan gas berasid — jalankan ujian pengesahan khusus seterusnya!).§§Moist blue litmus paper turns RED (indicates an acidic gas — carry out specific confirmatory test next!)." };
        return { pos: false, visual: "litStayBlue", obs: "Kertas litmus biru lembap KEKAL BIRU (tiada perubahan).§§Moist blue litmus paper REMAINS BLUE (no change)." };
      }
      if (testId === "nh3Rod") {
        if (gasId === "HCl") return { pos: true, visual: "whiteFumes", obs: "WASAP PUTIH TEBAL (NH₄Cl) terbentuk dengan banyak! (Ujian pengesahan positif bagi gas HCl).§§DENSE WHITE FUMES (NH₄Cl) form abundantly! (Positive confirmatory test for HCl gas)." };
        return { pos: false, visual: "rodIdle", obs: "Tiada wasap putih tebal terbentuk.§§No dense white fumes formed." };
      }
      if (testId === "kmno4") {
        if (gasId === "SO2") return { pos: true, visual: "decol", obs: "Warna UNGU larutan kalium manganat(VII) berasid DINYAHWARNAKAN menjadi tidak berwarna! (Ujian pengesahan positif bagi gas SO₂).§§The PURPLE colour of acidified potassium manganate(VII) solution is DECOLOURISED to colourless! (Positive confirmatory test for SO₂ gas)." };
        return { pos: false, visual: "purpleStay", obs: "Warna ungu larutan KMnO₄ berasid KEKAL UNGU (tidak dinyahwarnakan).§§Purple colour of acidified KMnO₄ solution REMAINS PURPLE (not decolourised)." };
      }
      return { pos: false, visual: "idle", obs: "Tiada perubahan diperhatikan.§§No change observed." };
    }

    function renderGasSvg(g, testRes) {
      const v = testRes.visual;
      let toolSvg = "";
      if (v === "relight") {
        toolSvg = `<line x1="94" y1="22" x2="94" y2="122" stroke="#b45309" stroke-width="4" stroke-linecap="round"/><path d="M94 102 Q108 122 94 136 Q80 122 94 102 Z" fill="#f97316"/><path d="M94 110 Q101 122 94 130 Q87 122 94 110 Z" fill="#fde047"/>`;
      } else if (v === "pop") {
        toolSvg = `<line x1="94" y1="18" x2="94" y2="76" stroke="#b45309" stroke-width="4" stroke-linecap="round"/><polygon points="94,54 102,68 118,64 108,76 120,88 104,86 94,98 84,86 68,88 80,76 70,64 86,68" fill="#fbbf24" stroke="#ef4444" stroke-width="1.5"/><text x="94" y="81" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="900">POP!</text>`;
      } else if (v === "extinguish") {
        toolSvg = `<line x1="94" y1="22" x2="94" y2="112" stroke="#b45309" stroke-width="4" stroke-linecap="round"/><circle cx="94" cy="114" r="3.5" fill="#475569"/>`;
      } else if (v === "litToBlue" || v === "litStayRed" || v === "litToRed" || v === "litStayBlue" || v === "litBleach") {
        const topCol = v === "litToBlue" || v === "litStayRed" ? "#ef4444" : "#3b82f6";
        const botCol = v === "litToBlue" ? "#2563eb" : v === "litStayRed" ? "#ef4444" : v === "litToRed" ? "#ef4444" : v === "litBleach" ? "#f8fafc" : "#3b82f6";
        toolSvg = `<rect x="86" y="42" width="16" height="36" rx="2" fill="${topCol}"/><rect x="86" y="78" width="16" height="36" rx="2" fill="${botCol}" stroke="#cbd5e1" stroke-width="0.8"/>`;
      } else if (v === "whiteFumes" || v === "rodIdle") {
        toolSvg = `<line x1="64" y1="42" x2="124" y2="68" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>`;
        if (v === "whiteFumes") {
          toolSvg += `<g fill="rgba(248,250,252,0.82)"><circle cx="84" cy="68" r="14"/><circle cx="102" cy="64" r="16"/><circle cx="94" cy="52" r="13"/><circle cx="114" cy="74" r="12"/></g><text x="94" y="32" text-anchor="middle" fill="#f8fafc" font-size="7.8" font-weight="800">Wasap Putih / White Fumes!</text>`;
        }
      }
      const sideActive = v === "chalky" || v === "clearLime" || v === "decol" || v === "purpleStay";
      const sideLabel = v === "decol" || v === "purpleStay" ? "KMnO₄ Berasid / Acidified" : "Air Kapur / Limewater";
      const sideCol = v === "chalky" ? "rgba(248,250,252,0.92)" : v === "clearLime" ? "rgba(226,232,240,0.3)" : v === "decol" ? "rgba(226,232,240,0.32)" : v === "purpleStay" ? "rgba(147,51,234,0.85)" : "rgba(226,232,240,0.22)";

      return `
        <svg viewBox="0 0 280 218" style="width:100%;max-width:270px;height:192px;margin:0 auto;display:block;">
          <clipPath id="gClip"><path d="M68 72H120V178C120 192 108 204 94 204C80 204 68 192 68 178Z"/></clipPath>
          <rect x="66" y="72" width="56" height="136" fill="${g.col}" clip-path="url(#gClip)"/>
          <path d="M68 70H120V178C120 192 108 204 94 204C80 204 68 192 68 178Z" fill="none" stroke="#f8fafc" stroke-width="2.6"/>
          ${toolSvg}
          <rect x="69" y="148" width="50" height="20" rx="4" fill="#fff"/>
          <text x="94" y="162" text-anchor="middle" fill="#111318" font-size="10.5" font-weight="800" font-family="monospace">${gasMystery ? "Gas Z?" : g.sym}</text>

          <g opacity="${sideActive ? "1" : "0.22"}">
            <path d="M112 72 V48 H212 V168" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <clipPath id="gSideClip"><path d="M190 100H234V184C234 196 224 204 212 204C200 204 190 196 190 184Z"/></clipPath>
            <rect x="188" y="140" width="48" height="68" fill="${sideCol}" clip-path="url(#gSideClip)"/>
            <path d="M190 98H234V184C234 196 224 204 212 204C200 204 190 196 190 184Z" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
            <text x="212" y="215" text-anchor="middle" fill="#cbd5e1" font-size="7.5" font-weight="700">${sideLabel}</text>
          </g>
        </svg>
      `;
    }

    function renderHeatSvg(s) {
      const solidCol = heatPhase === "orig" ? s.origCol : heatPhase === "hot" ? s.hotCol : s.coldCol;
      const showFlame = heatPhase === "hot";
      const showNo2 = showFlame && s.hasNo2;
      const showCo2 = showFlame && s.hasCo2;
      return `
        <svg viewBox="0 0 280 186" style="width:100%;max-width:270px;height:168px;margin:0 auto;display:block;">
          <clipPath id="hClip"><path d="M62 42H112V126C112 138 101 148 87 148C73 148 62 138 62 126Z"/></clipPath>
          ${showNo2 ? `<rect x="60" y="42" width="54" height="106" fill="rgba(180,83,9,0.55)" clip-path="url(#hClip)"/>` : ""}
          <path d="M64 122 Q87 110 110 122 L110 148 L64 148 Z" fill="${solidCol}" clip-path="url(#hClip)"/>
          <path d="M62 40H112V126C112 138 101 148 87 148C73 148 62 138 62 126Z" fill="none" stroke="#f8fafc" stroke-width="2.4"/>
          ${showFlame ? `<path d="M87 152 Q98 168 87 180 Q76 168 87 152 Z" fill="#f97316"/><path d="M87 158 Q92 168 87 175 Q82 168 87 158 Z" fill="#fde047"/>` : `<text x="87" y="170" text-anchor="middle" fill="#94a3b8" font-size="7.5">${heatPhase === "cold" ? "Disejukkan / Cooled" : "Sebelum Dipanaskan / Before Heating"}</text>`}
          ${showNo2 ? `<text x="87" y="72" text-anchor="middle" fill="#fef3c7" font-size="9" font-weight="800">Gas NO₂</text>` : ""}

          <g opacity="${tab === "co3" ? "1" : "0.25"}">
            <path d="M104 42 V24 H210 V132" fill="none" stroke="#94a3b8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            <clipPath id="hLime"><path d="M190 76H230V146C230 156 221 164 210 164C199 164 190 156 190 146Z"/></clipPath>
            <rect x="188" y="114" width="44" height="54" fill="${showCo2 ? "rgba(248,250,252,0.92)" : "rgba(226,232,240,0.32)"}" clip-path="url(#hLime)"/>
            <path d="M190 74H230V146C230 156 221 164 210 164C199 164 190 156 190 146Z" fill="none" stroke="#cbd5e1" stroke-width="2"/>
            <text x="210" y="178" text-anchor="middle" fill="#cbd5e1" font-size="7.8" font-weight="700">Air Kapur / Limewater</text>
          </g>
        </svg>
      `;
    }

    function redactGasObs(str) {
      return String(str ?? "").split("§§").map((part) =>
        part
          .replace(/\s*\((Ujian pengesahan|Positive confirmatory|Gas )[^)]+\)/gi, "")
          .replace(/\s*—\s*(mengesahkan|confirms)[^)]+/gi, "")
          .replace(/O₂|H₂|CO₂|NH₃|Cl₂|HCl|SO₂|NO₂|NH₄Cl|CaCO₃/g, "gas")
      ).join("§§");
    }

    function render() {
      const saltMap = tab === "co3" ? CO3 : NO3;
      if (tab !== "gas" && !saltMap[selSalt]) selSalt = Object.keys(saltMap)[0];
      const s = saltMap[selSalt];
      const g = GASES[selGas];
      const testRes = evalGasTest(selGas, selTest);
      const maskedGasObs = gasMystery ? redactGasObs(testRes.obs) : testRes.obs;

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row" style="justify-content:space-between;">
            <div class="btn-row">
              <button data-hgt="gas" class="btn btn-sm ${tab === "gas" ? "btn-lime" : "btn-dark"} hg-t" type="button">💨 Akt 6.26: Makmal Ujian 8 Gas <em class="bi-en-inline">8-Gas Test Lab</em></button>
              <button data-hgt="co3" class="btn btn-sm ${tab === "co3" ? "btn-lime" : "btn-dark"} hg-t" type="button">🔥 Eksp 6.7: Garam Karbonat <em class="bi-en-inline">Carbonate Salts</em></button>
              <button data-hgt="no3" class="btn btn-sm ${tab === "no3" ? "btn-lime" : "btn-dark"} hg-t" type="button">🔥 Eksp 6.8: Garam Nitrat <em class="bi-en-inline">Nitrate Salts</em></button>
            </div>
            ${tab === "gas" ? `<button id="gMysBtn" class="btn btn-pink btn-sm" type="button">${gasMystery ? "← Mod Latihan <em class=\"bi-en-inline\">Practice Mode</em>" : "🎯 Cabaran Gas Misteri <em class=\"bi-en-inline\">Mystery Gas Challenge</em>"}</button>` : ""}
          </div>
          ${
            tab === "gas"
              ? `
                <div class="sim-grid">
                  <div class="sim-subpanel stack-sm" style="background:#020617;">
                    ${renderGasSvg(g, testRes)}
                    <small style="color:#fbbf24;font-weight:700;font-size:0.7rem;">PILIH KAEDAH UJIAN MAKMAL <em class="bi-en-inline">SELECT LAB TEST METHOD</em>:</small>
                    <div class="grid-2">
                      ${GAS_TESTS.map((t) => `<button data-gt="${t.id}" class="btn btn-sm ${selTest === t.id ? "btn-lime" : "btn-dark"} hg-gt" type="button">${t.label}</button>`).join("")}
                      <button id="gResetTest" class="btn btn-light btn-sm" type="button">🔄 Set Semula Ujian <em class="bi-en-inline">Reset Test</em></button>
                    </div>
                  </div>
                  <div class="stack-sm">
                    ${
                      gasMystery
                        ? `<div class="sim-subpanel stack-sm" style="border-color:#ff2e88;">
                             <div class="card-header" style="margin-bottom:0">
                               <strong style="color:#f472b6;">Teka Gas Misteri Z! <em class="bi-en-inline">Guess Mystery Gas Z!</em></strong>
                               <span class="hero-pill pill-lime">Skor <em class="bi-en-inline">Score</em>: ${gasScore}</span>
                             </div>
                             <div class="ion-grid">${Object.keys(GASES).map((k) => `<button data-gguess="${k}" class="ion-chip-btn hg-guess" type="button">${GASES[k].sym}<small>${escapeRaw(GASES[k].short)}</small></button>`).join("")}</div>
                             <div id="gMysFb" style="font-size:0.82rem;"></div>
                           </div>`
                        : `<div class="stack-sm">
                             <small style="color:#94a3b8;"><strong>Pilih Gas untuk Diuji (8 Gas KSSM) <em class="bi-en-inline">Select Gas to Test (8 KSSM Gases)</em>:</strong></small>
                             <div class="ion-grid">${Object.keys(GASES).map((k) => `<button data-hgg="${k}" class="ion-chip-btn ${k === selGas ? "active" : ""} hg-g" type="button">${GASES[k].sym}<small>${escapeRaw(GASES[k].short)}</small></button>`).join("")}</div>
                           </div>`
                    }
                    <div class="sim-subpanel stack-sm" style="font-size:0.85rem;">
                      <strong style="color:${testRes.pos ? "#c8ff2e" : "#38bdf8"};">${gasMystery ? "Pemerhatian Gas Misteri Z <em class=\"bi-en-inline\">Mystery Gas Z Observation</em>" : `${biInline(g.name)} (${g.sym})`}</strong>
                      <p><strong>Sifat Fizik <em class="bi-en-inline">Physical Properties</em>:</strong> ${escapeHtml(g.colText)}</p>
                      ${gasMystery ? "" : `<p><strong>Cara Penyediaan <em class="bi-en-inline">Preparation</em>:</strong> ${escapeHtml(g.src)}</p>`}
                      <p style="color:${testRes.pos ? "#fbbf24" : "#e2e8f0"};"><strong>Pemerhatian Ujian <em class="bi-en-inline">Test Observation</em>:</strong> ${escapeHtml(maskedGasObs)}</p>
                    </div>
                  </div>
                </div>
              `
              : `
                <div class="btn-row">${Object.keys(saltMap).map((k) => `<button data-hgs="${k}" class="btn btn-sm ${k === selSalt ? "btn-lime" : "btn-dark"} hg-s" type="button">${saltMap[k].label}</button>`).join("")}</div>
                <div class="sim-grid">
                  <div class="sim-subpanel stack-sm" style="background:#020617;">
                    ${renderHeatSvg(s)}
                    <div class="btn-row" style="justify-content:center;">
                      <button data-hp="orig" class="btn btn-sm ${heatPhase === "orig" ? "btn-lime" : "btn-dark"} hg-hp" type="button">1. Asal <em class="bi-en-inline">Original</em></button>
                      <button data-hp="hot" class="btn btn-sm ${heatPhase === "hot" ? "btn-lime" : "btn-dark"} hg-hp" type="button">2. 🔥 Panaskan Kuat <em class="bi-en-inline">Heat Strongly</em></button>
                      <button data-hp="cold" class="btn btn-sm ${heatPhase === "cold" ? "btn-lime" : "btn-dark"} hg-hp" type="button">3. ❄️ Sejukkan <em class="bi-en-inline">Cool</em></button>
                    </div>
                  </div>
                  <div class="sim-subpanel stack-sm" style="font-size:0.86rem;">
                    <strong style="color:#c8ff2e;">Tindakan Haba ke atas ${s.label} <em class="bi-en-inline">Action of Heat on ${s.label}</em></strong>
                    <p><strong>Warna Pepejal Asal <em class="bi-en-inline">Original Solid Colour</em>:</strong> ${escapeHtml(s.orig)}</p>
                    <p><strong>Baki Semasa Panas <em class="bi-en-inline">Residue When Hot</em>:</strong> <span style="color:#fbbf24;">${escapeHtml(s.hot)}</span></p>
                    <p><strong>Baki Semasa Sejuk <em class="bi-en-inline">Residue When Cold</em>:</strong> ${escapeHtml(s.cold)}</p>
                    <p><strong>Ujian Gas Terbebas <em class="bi-en-inline">Gas Released Test</em>:</strong> ${escapeHtml(s.gas)}</p>
                    <div class="eq-box">${escapeHtml(s.eq)}</div>
                  </div>
                </div>
              `
          }
        </div>
      `;

      el.querySelectorAll(".hg-t").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.hgt; heatPhase = "orig"; render(); }));
      el.querySelectorAll(".hg-s").forEach((b) => b.addEventListener("click", () => { selSalt = b.dataset.hgs; heatPhase = "orig"; render(); }));
      el.querySelectorAll(".hg-hp").forEach((b) => b.addEventListener("click", () => { heatPhase = b.dataset.hp; render(); }));
      el.querySelectorAll(".hg-g").forEach((b) => b.addEventListener("click", () => { selGas = b.dataset.hgg; selTest = ""; render(); }));
      el.querySelectorAll(".hg-gt").forEach((b) => b.addEventListener("click", () => { selTest = b.dataset.gt; render(); }));

      const rstBtn = el.querySelector("#gResetTest");
      if (rstBtn) rstBtn.addEventListener("click", () => { selTest = ""; render(); });

      const gMysBtn = el.querySelector("#gMysBtn");
      if (gMysBtn) {
        gMysBtn.addEventListener("click", () => {
          gasMystery = !gasMystery;
          selTest = "";
          if (gasMystery) {
            const keys = Object.keys(GASES);
            selGas = keys[Math.floor(Math.random() * keys.length)];
          } else {
            selGas = "O2";
          }
          render();
        });
      }

      el.querySelectorAll(".hg-guess").forEach((b) => {
        b.addEventListener("click", () => {
          const fb = el.querySelector("#gMysFb");
          if (b.dataset.gguess === selGas) {
            gasScore++;
            const curr = GASES[selGas];
            fb.innerHTML = `<span style="color:#c8ff2e;font-weight:800;">TEPAT! <em class="bi-en-inline">CORRECT!</em> Gas Misteri Z ialah ${biInline(curr.name)} (${curr.sym}).</span> <button id="gNextMys" class="btn btn-lime btn-sm" type="button" style="margin-left:0.4rem;">Gas Seterusnya <em class="bi-en-inline">Next Gas</em> →</button>`;
            fb.querySelector("#gNextMys").addEventListener("click", () => {
              const keys = Object.keys(GASES);
              selGas = keys[Math.floor(Math.random() * keys.length)];
              selTest = "";
              render();
            });
          } else {
            fb.innerHTML = `<span style="color:#fb7185;font-weight:700;">Belum tepat — cuba uji gas dengan kayu uji, air kapur, litmus, rod NH₃ atau KMnO₄!<span class="bi-en">Not quite right — try testing with wooden splinters, limewater, litmus, NH₃ rod or KMnO₄!</span></span>`;
          }
        });
      });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (X) T4 B8 (SP 8.1.2): EKSPERIMEN 8.1 — KEKERASAN ALOI VS LOGAM TULEN
     ------------------------------------------------------------------------ */
  function mountAlloyHardnessLabSim(el) {
    let block = "copper";
    let trials = { copper: [], bronze: [] };
    const samples = { copper: [0.4, 0.3, 0.5], bronze: [0.3, 0.2, 0.4] };

    function render() {
      const list = trials[block];
      const avg = list.length ? (list.reduce((a, b) => a + b, 0) / list.length).toFixed(2) : "—";
      const dentR = list.length ? (block === "copper" ? 13 : 8) : 0;
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-ahb="copper" class="btn btn-sm ${block === "copper" ? "btn-lime" : "btn-dark"} ah-b" type="button">🟫 Bongkah Kuprum Tulen</button>
            <button data-ahb="bronze" class="btn btn-sm ${block === "bronze" ? "btn-lime" : "btn-dark"} ah-b" type="button">🟨 Bongkah Gangsa (Aloi: Cu + Sn)</button>
            <button id="ahDrop" class="btn btn-pink btn-sm" type="button">⬇️ Jatuhkan Pemberat 1 kg (50 cm)</button>
            <button id="ahReset" class="btn btn-dark btn-sm" type="button">🔄 Ulang</button>
          </div>
          <div class="sim-grid" style="grid-template-columns:0.5fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 210 175" style="width:195px;height:160px;">
                <rect x="86" y="${list.length ? 76 : 18}" width="38" height="34" rx="4" fill="#64748b" stroke="#e2e8f0" stroke-width="2"/>
                <text x="105" y="${list.length ? 97 : 39}" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold">1 kg</text>
                <circle cx="105" cy="118" r="7" fill="#cbd5e1" stroke="#0f172a"/>
                <rect x="42" y="124" width="126" height="32" rx="4" fill="${block === "copper" ? "#b45309" : "#ca8a04"}" stroke="#fde68a" stroke-width="1.5"/>
                ${dentR ? `<ellipse cx="105" cy="126" rx="${dentR}" ry="4.5" fill="#0f172a"/>` : ""}
                <text x="105" y="146" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold">${block === "copper" ? "KUPRUM TULEN" : "GANGSA (ALOI)"}</text>
              </svg>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.85rem;">
              <div class="readout-row">
                <div class="readout-card"><span>REKOD UJIAN (cm)</span><strong>${list.length ? list.join(", ") : "Belum dijatuh"}</strong></div>
                <div class="readout-card"><span>PURATA LEKUKAN</span><strong>${avg} cm</strong></div>
              </div>
              <p style="color:#cbd5e1;">${block === "copper" ? "Kuprum tulen: Atom sama saiz tersusun teratur dalam lapisan — mudah menggelongsor apabila dikenakan daya → lekukan lebih BESAR (purata ≈ 0.40 cm)." : "Gangsa (aloi Cu + Sn): Kehadiran atom stanum (Sn) berlainan saiz mengganggu susunan teratur dan menghalang lapisan atom menggelongsor → lekukan lebih KECIL (purata ≈ 0.30 cm) → LEBIH KERAS!"}</p>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".ah-b").forEach((b) => b.addEventListener("click", () => { block = b.dataset.ahb; render(); }));
      el.querySelector("#ahDrop").addEventListener("click", () => {
        if (trials[block].length < 3) trials[block].push(samples[block][trials[block].length]);
        render();
      });
      el.querySelector("#ahReset").addEventListener("click", () => { trials = { copper: [], bronze: [] }; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (Y) T5 B1 (SP 9.1.1–9.1.3): AKTIVITI 1A–1D — MAKMAL REDOKS INTERAKTIF LENGKAP
     ------------------------------------------------------------------------ */
  function mountRedoxReactionsLabSim(el, amaliObj) {
    let tab = amaliObj && amaliObj.spCode === "9.1.2" ? "1b" : amaliObj && amaliObj.spCode === "9.1.3" ? "1c" : "1a";
    let utubePair = "ki_kmno4", utubeOn = false, utubeConfirm = false;
    let feMode = "ox", feStep = 0; // 0: asal, 1: tambah agen, 2: ujian NaOH
    let metalPick = "Mg", saltPick = "Cu";
    let halPick = "Cl2", halidePick = "KBr", halOrgAdded = false;

    const UTUBE_PAIRS = {
      ki_kmno4: {
        name: "KI(ak) + KMnO₄ Berasid",
        lLbl: "KI (−)", rLbl: "KMnO₄ (+)",
        lCol0: "rgba(226,232,240,0.4)", lCol1: "#b45309",
        rCol0: "#9333ea", rCol1: "rgba(226,232,240,0.35)",
        confirmLabel: "🧫 Tambah Larutan Kanji pada Lengan X",
        confirmRes: "Larutan perang bertukar BIRU TUA apabila ditambah larutan kanji — mengesahkan pembentukan iodin (I₂)!",
        eq: "Terminal Negatif X (Pengoksidaan): 2I⁻ → I₂ + 2e⁻\nTerminal Positif Y (Penurunan): MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O",
        obs: "Larutan KI tidak berwarna bertukar PERANG (iodin, I₂ terbentuk). Larutan ungu KMnO₄ berasid dinyahwarnakan menjadi TIDAK BERWARNA (ion Mn²⁺ terbentuk). Jarum galvanometer terpesong.",
        why: "Ion I⁻ bertindak sebagai agen penurunan (menderma elektron kepada elektrod karbon di Lengan X). Elektron mengalir melalui wayar luar dari X ke Y. Di Lengan Y, ion MnO₄⁻ berasid bertindak sebagai agen pengoksidaan (menerima elektron dan diturunkan kepada ion Mn²⁺ tidak berwarna). Asid sulfurik cair di dasar Tiub-U membenarkan pengaliran ion bagi melengkapkan litar."
      },
      fe_k2cr2o7: {
        name: "FeSO₄(ak) + K₂Cr₂O₇ Berasid",
        lLbl: "FeSO₄ (−)", rLbl: "K₂Cr₂O₇ (+)",
        lCol0: "rgba(134,239,172,0.55)", lCol1: "#b45309",
        rCol0: "#f97316", rCol1: "#16a34a",
        confirmLabel: "🧫 Uji Lengan X dengan NaOH(ak)",
        confirmRes: "Mendakan PERANG Fe(OH)₃ terbentuk (tidak larut dalam NaOH berlebihan) — mengesahkan ion Fe²⁺ telah dioksidakan kepada ion Fe³⁺!",
        eq: "Terminal Negatif X (Pengoksidaan): Fe²⁺ → Fe³⁺ + e⁻\nTerminal Positif Y (Penurunan): Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O",
        obs: "Larutan hijau pucat FeSO₄ bertukar PERANG (ion Fe³⁺ terbentuk). Larutan jingga K₂Cr₂O₇ berasid bertukar HIJAU (ion Cr³⁺ terbentuk).",
        why: "Ion Fe²⁺ (agen penurunan) menderma 1 elektron dan dioksidakan kepada ion Fe³⁺ (nombor pengoksidaan +2 → +3). Elektron mengalir melalui litar luar dari X ke Y, di mana ion dikromat(VI) Cr₂O₇²⁻ (agen pengoksidaan) menerima elektron dan diturunkan kepada ion kromium(III), Cr³⁺ yang berwarna hijau."
      },
      fe_br2: {
        name: "FeSO₄(ak) + Air Bromin (Br₂)",
        lLbl: "FeSO₄ (−)", rLbl: "Br₂ (+)",
        lCol0: "rgba(134,239,172,0.55)", lCol1: "#b45309",
        rCol0: "#b45309", rCol1: "rgba(226,232,240,0.35)",
        confirmLabel: "🧫 Uji Lengan X dengan Larutan KSCN",
        confirmRes: "Larutan MERAH DARAH terbentuk serta-merta — mengesahkan kehadiran ion Fe³⁺!",
        eq: "Terminal Negatif X (Pengoksidaan): Fe²⁺ → Fe³⁺ + e⁻\nTerminal Positif Y (Penurunan): Br₂ + 2e⁻ → 2Br⁻",
        obs: "Larutan hijau pucat FeSO₄ bertukar PERANG (ion Fe³⁺). Air bromin perang dinyahwarnakan menjadi TIDAK BERWARNA (ion Br⁻).",
        why: "Ion Fe²⁺ menderma elektron di Lengan X (pengoksidaan), elektron mengalir ke Lengan Y, lalu molekul bromin Br₂ menerima elektron (penurunan) membentuk ion bromida Br⁻ tidak berwarna."
      }
    };

    const METALS_1C = {
      Mg: { name: "Magnesium", e0: -2.38, ion: "Mg²⁺", salt: "Mg(NO₃)₂", solCol: "rgba(226,232,240,0.3)", depCol: "#e2e8f0", depTxt: "kelabu perak" },
      Zn: { name: "Zink", e0: -0.76, ion: "Zn²⁺", salt: "Zn(NO₃)₂", solCol: "rgba(226,232,240,0.3)", depCol: "#94a3b8", depTxt: "kelabu" },
      Fe: { name: "Ferum", e0: -0.44, ion: "Fe²⁺", salt: "FeSO₄", solCol: "rgba(134,239,172,0.45)", depCol: "#64748b", depTxt: "kelabu gelap" },
      Pb: { name: "Plumbum", e0: -0.13, ion: "Pb²⁺", salt: "Pb(NO₃)₂", solCol: "rgba(226,232,240,0.3)", depCol: "#475569", depTxt: "kelabu" },
      Cu: { name: "Kuprum", e0: 0.34, ion: "Cu²⁺", salt: "Cu(NO₃)₂", solCol: "rgba(56,189,248,0.52)", depCol: "#d97706", depTxt: "perang" }
    };

    const HALS = {
      Cl2: { sym: "Cl₂", name: "Air Klorin", e0: 1.36, aqCol: "rgba(254,249,195,0.45)", orgCol: "#fef9c3", orgTxt: "Kuning sangat pucat (hampir tidak berwarna)" },
      Br2: { sym: "Br₂", name: "Air Bromin", e0: 1.07, aqCol: "rgba(180,83,9,0.55)", orgCol: "#b45309", orgTxt: "PERANG" },
      I2: { sym: "I₂", name: "Larutan Iodin", e0: 0.54, aqCol: "rgba(146,64,14,0.65)", orgCol: "#9333ea", orgTxt: "UNGU" }
    };
    const HALIDES = {
      KCl: { sym: "Cl⁻", prodKey: "Cl2", e0: 1.36 },
      KBr: { sym: "Br⁻", prodKey: "Br2", e0: 1.07 },
      KI: { sym: "I⁻", prodKey: "I2", e0: 0.54 }
    };

    function render() {
      const up = UTUBE_PAIRS[utubePair];
      const M = METALS_1C[metalPick], S = METALS_1C[saltPick];
      const mDisp = M.e0 < S.e0;

      const H = HALS[halPick], X = HALIDES[halidePick];
      const hDisp = H.e0 > X.e0;
      const prodH = HALS[X.prodKey];
      const orgLayerCol = hDisp ? prodH.orgCol : H.orgCol;

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-rrt="1a" class="btn btn-sm ${tab === "1a" ? "btn-lime" : "btn-dark"} rr-t" type="button">🔋 1A: Tiub-U (Jarak Jauh)</button>
            <button data-rrt="1b" class="btn btn-sm ${tab === "1b" ? "btn-lime" : "btn-dark"} rr-t" type="button">🧪 1B: Pertukaran Fe²⁺ ↔ Fe³⁺</button>
            <button data-rrt="1c" class="btn btn-sm ${tab === "1c" ? "btn-lime" : "btn-dark"} rr-t" type="button">⚙️ 1C: Penyesaran Logam</button>
            <button data-rrt="1d" class="btn btn-sm ${tab === "1d" ? "btn-lime" : "btn-dark"} rr-t" type="button">🧬 1D: Penyesaran Halogen</button>
          </div>
          ${
            tab === "1a"
              ? `
                <div class="btn-row">${Object.keys(UTUBE_PAIRS).map((k) => `<button data-up="${k}" class="btn btn-sm ${k === utubePair ? "btn-pink" : "btn-dark"} rr-up" type="button">${UTUBE_PAIRS[k].name}</button>`).join("")}</div>
                <div class="sim-grid" style="grid-template-columns:0.48fr 1fr;align-items:center;">
                  <div class="sim-subpanel stack-sm" style="background:#020617;align-items:center;">
                    <svg viewBox="0 0 240 170" style="width:225px;height:156px;">
                      <path d="M55 36 L55 128 Q55 152 120 152 Q185 152 185 128 L185 36" fill="none" stroke="#cbd5e1" stroke-width="24" stroke-linecap="round"/>
                      <path d="M55 36 L55 128 Q55 152 120 152 Q185 152 185 128 L185 36" fill="none" stroke="#1e293b" stroke-width="19" stroke-linecap="round"/>
                      <rect x="46" y="48" width="18" height="46" fill="${utubeOn ? up.lCol1 : up.lCol0}"/>
                      <rect x="176" y="48" width="18" height="46" fill="${utubeOn ? up.rCol1 : up.rCol0}"/>
                      <rect x="52" y="28" width="6" height="46" fill="#64748b"/>
                      <rect x="182" y="28" width="6" height="46" fill="#64748b"/>
                      <polyline points="55,28 55,14 185,14 185,28" fill="none" stroke="${utubeOn ? "#c8ff2e" : "#64748b"}" stroke-width="2.5" class="${utubeOn ? "electron-flow-right" : ""}"/>
                      <circle cx="120" cy="14" r="12" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
                      <text x="120" y="18" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="bold">G${utubeOn ? "→" : ""}</text>
                      <text x="55" y="108" text-anchor="middle" fill="#c8ff2e" font-size="8.5" font-weight="bold">${up.lLbl}</text>
                      <text x="185" y="108" text-anchor="middle" fill="#f472b6" font-size="8.5" font-weight="bold">${up.rLbl}</text>
                      <text x="120" y="166" text-anchor="middle" fill="#94a3b8" font-size="8">H₂SO₄ cair (Titian Garam)</text>
                    </svg>
                    <button id="rrUtubeBtn" class="btn btn-sm ${utubeOn ? "btn-dark" : "btn-lime"}" style="width:100%;" type="button">${utubeOn ? "🔄 Tetap Semula (0 min)" : "▶ Lengkapkan Litar (30 min)"}</button>
                    ${utubeOn ? `<button id="rrUtubeConf" class="btn btn-sm btn-pink" style="width:100%;" type="button">${up.confirmLabel}</button>` : ""}
                  </div>
                  <div class="sim-subpanel stack-sm" style="font-size:0.84rem;line-height:1.58;">
                    ${
                      utubeOn
                        ? `
                          <strong style="color:#c8ff2e;">✓ Elektron Mengalir dari Lengan X (−) → Lengan Y (+)</strong>
                          <p><strong style="color:#fbbf24;">Pemerhatian:</strong> ${up.obs}</p>
                          ${utubeConfirm ? `<p style="background:rgba(16,185,129,0.16);border:1px solid #10b981;padding:0.45rem 0.65rem;border-radius:8px;color:#6ee7b7;"><strong>Ujian Pengesahan:</strong> ${up.confirmRes}</p>` : ""}
                          <div class="eq-box" style="font-size:0.78rem;">${up.eq}</div>
                          <p style="color:#e2e8f0;"><strong>Sebab &amp; Penerangan KSSM:</strong> ${up.why}</p>
                        `
                        : `<p style="color:#cbd5e1;">Klik <strong>▶ Lengkapkan Litar (30 min)</strong> untuk memerhatikan pesongan galvanometer, arah aliran elektron melalui wayar luar, perubahan warna kedua-dua lengan Tiub-U serta sebab tindak balas redoks pada suatu jarak.</p>`
                    }
                  </div>
                </div>
              `
              : tab === "1b"
                ? `
                  <div class="btn-row">
                    <button data-fe="ox" class="btn btn-sm ${feMode === "ox" ? "btn-lime" : "btn-dark"} rr-fe" type="button">Pengoksidaan: Fe²⁺ → Fe³⁺ (FeSO₄ + Air Bromin)</button>
                    <button data-fe="red" class="btn btn-sm ${feMode === "red" ? "btn-lime" : "btn-dark"} rr-fe" type="button">Penurunan: Fe³⁺ → Fe²⁺ (FeCl₃ + Serbuk Zink)</button>
                  </div>
                  <div class="sim-grid" style="grid-template-columns:0.38fr 1fr;align-items:center;">
                    <div class="sim-subpanel stack-sm" style="background:#020617;align-items:center;">
                      <svg viewBox="0 0 130 165" style="width:118px;height:148px;">
                        <clipPath id="feClip"><path d="M40 24H90V128C90 142 79 152 65 152C51 152 40 142 40 128Z"/></clipPath>
                        <rect x="38" y="72" width="54" height="84" fill="${feStep === 0 ? (feMode === "ox" ? "rgba(134,239,172,0.58)" : "rgba(180,83,9,0.68)") : (feMode === "ox" ? "rgba(180,83,9,0.72)" : "rgba(134,239,172,0.62)")}" clip-path="url(#feClip)"/>
                        ${feStep === 2 ? `<rect x="38" y="118" width="54" height="38" fill="${feMode === "ox" ? "#9a3412" : "#4d7c0f"}" clip-path="url(#feClip)"/>` : ""}
                        <path d="M40 22H90V128C90 142 79 152 65 152C51 152 40 142 40 128Z" fill="none" stroke="#f8fafc" stroke-width="2.4"/>
                      </svg>
                      <div class="stack-sm" style="width:100%;">
                        <button data-fes="0" class="btn btn-sm ${feStep === 0 ? "btn-lime" : "btn-dark"} rr-fes" type="button">1. Larutan Asal</button>
                        <button data-fes="1" class="btn btn-sm ${feStep === 1 ? "btn-lime" : "btn-dark"} rr-fes" type="button">2. ${feMode === "ox" ? "+ Air Bromin & Panas" : "+ Serbuk Zn & Turas"}</button>
                        <button data-fes="2" class="btn btn-sm ${feStep === 2 ? "btn-pink" : "btn-dark"} rr-fes" type="button">3. + NaOH (Pengesahan)</button>
                      </div>
                    </div>
                    <div class="sim-subpanel stack-sm" style="font-size:0.84rem;line-height:1.58;">
                      <strong style="color:#c8ff2e;">${feMode === "ox" ? "Pengoksidaan Ion Fe²⁺ (Hijau Pucat) → Ion Fe³⁺ (Perang)" : "Penurunan Ion Fe³⁺ (Perang) → Ion Fe²⁺ (Hijau Pucat)"}</strong>
                      <p><strong style="color:#fbbf24;">Pemerhatian Langkah ${feStep + 1}:</strong> ${
                        feStep === 0
                          ? (feMode === "ox" ? "Larutan ferum(II) sulfat, FeSO₄ berwarna HIJAU PUCAT (kehadiran ion Fe²⁺)." : "Larutan ferum(III) klorida, FeCl₃ berwarna PERANG (kehadiran ion Fe³⁺).")
                          : feStep === 1
                            ? (feMode === "ox" ? "Larutan hijau pucat bertukar menjadi PERANG. Warna perang air bromin dinyahwarnakan." : "Larutan perang bertukar menjadi HIJAU PUCAT. Sebahagian serbuk zink terlarut.")
                            : (feMode === "ox" ? "MENDAKAN PERANG Fe(OH)₃ terbentuk (tidak larut dalam NaOH berlebihan) — mengesahkan kehadiran ion Fe³⁺!" : "MENDAKAN HIJAU KOTOR Fe(OH)₂ terbentuk (tidak larut dalam NaOH berlebihan) — mengesahkan kehadiran ion Fe²⁺!")
                      }</p>
                      <div class="eq-box" style="font-size:0.78rem;">${
                        feMode === "ox"
                          ? "Pengoksidaan: Fe²⁺ → Fe³⁺ + e⁻  (No. pengoksidaan Fe: +2 → +3)\nPenurunan: Br₂ + 2e⁻ → 2Br⁻  (No. pengoksidaan Br: 0 → −1)\nPersamaan Ion: 2Fe²⁺ + Br₂ → 2Fe³⁺ + 2Br⁻"
                          : "Penurunan: Fe³⁺ + e⁻ → Fe²⁺  (No. pengoksidaan Fe: +3 → +2)\nPengoksidaan: Zn → Zn²⁺ + 2e⁻  (No. pengoksidaan Zn: 0 → +2)\nPersamaan Ion: 2Fe³⁺ + Zn → 2Fe²⁺ + Zn²⁺"
                      }</div>
                      <p style="color:#e2e8f0;"><strong>Sebab &amp; Agen Redoks:</strong> ${
                        feMode === "ox"
                          ? "Air bromin (Br₂) ialah <strong>agen pengoksidaan</strong> yang menerima elektron daripada ion Fe²⁺, menyebabkan ion Fe²⁺ (<strong>agen penurunan</strong>) dioksidakan kepada ion Fe³⁺."
                          : "Serbuk zink (Zn) ialah <strong>agen penurunan</strong> yang menderma elektron kepada ion Fe³⁺, menyebabkan ion Fe³⁺ (<strong>agen pengoksidaan</strong>) diturunkan kepada ion Fe²⁺."
                      }</p>
                    </div>
                  </div>
                `
                : tab === "1c"
                  ? `
                    <div class="grid-2">
                      <div><small style="color:#94a3b8;font-weight:700;">Logam Dicelup</small><select id="rrM" class="select-field">${Object.keys(METALS_1C).map((k) => `<option value="${k}" ${metalPick === k ? "selected" : ""}>${METALS_1C[k].name} (${k}) [E° = ${METALS_1C[k].e0 > 0 ? "+" : ""}${METALS_1C[k].e0.toFixed(2)} V]</option>`).join("")}</select></div>
                      <div><small style="color:#94a3b8;font-weight:700;">Larutan Garam 0.5 mol dm⁻³</small><select id="rrS" class="select-field">${Object.keys(METALS_1C).map((k) => `<option value="${k}" ${saltPick === k ? "selected" : ""}>${METALS_1C[k].salt} (${METALS_1C[k].ion}) [E° = ${METALS_1C[k].e0 > 0 ? "+" : ""}${METALS_1C[k].e0.toFixed(2)} V]</option>`).join("")}</select></div>
                    </div>
                    <div class="sim-grid" style="grid-template-columns:0.36fr 1fr;align-items:center;">
                      <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
                        <svg viewBox="0 0 130 155" style="width:120px;height:142px;">
                          <rect x="24" y="42" width="82" height="92" rx="6" fill="${mDisp ? M.solCol : S.solCol}" stroke="#cbd5e1" stroke-width="2"/>
                          <rect x="59" y="18" width="12" height="96" rx="2" fill="${M.depCol}" stroke="#0f172a"/>
                          ${mDisp ? `<rect x="56" y="64" width="18" height="50" rx="4" fill="${S.depCol}" opacity="0.88"/>` : ""}
                          <text x="65" y="148" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-weight="700">${metalPick} dalam ${S.salt}</text>
                        </svg>
                      </div>
                      <div class="sim-subpanel stack-sm" style="border-color:${mDisp ? "#22c55e" : "#64748b"};font-size:0.84rem;line-height:1.58;">
                        <strong style="color:${mDisp ? "#c8ff2e" : "#fbbf24"};">${mDisp ? `✓ PENYESARAN BERLAKU! Logam ${metalPick} menyesarkan ion ${S.ion}` : `✕ TIADA PENYESARAN (${metalPick} tidak dapat menyesarkan ${S.ion})`}</strong>
                        ${
                          mDisp
                            ? `
                              <p><strong style="color:#fbbf24;">Pemerhatian:</strong> Enapan pepejal <strong>${S.depTxt} (${saltPick})</strong> terbentuk pada jalur ${M.name.toLowerCase()}; jalur ${metalPick} menipis.${saltPick === "Cu" ? " Warna biru larutan Cu(NO₃)₂ semakin pudar." : ""}</p>
                              <div class="eq-box" style="font-size:0.78rem;">Pengoksidaan: ${metalPick}(p) → ${M.ion}(ak) + 2e⁻  |  Penurunan: ${S.ion}(ak) + 2e⁻ → ${saltPick}(p)<br/>Persamaan Ion: ${metalPick}(p) + ${S.ion}(ak) → ${M.ion}(ak) + ${saltPick}(p)</div>
                              <p style="color:#e2e8f0;"><strong>Sebab (Berdasarkan Nilai E°):</strong> Nilai E° bagi <strong>${metalPick} (${M.e0 > 0 ? "+" : ""}${M.e0.toFixed(2)} V) lebih negatif</strong> daripada <strong>${saltPick} (${S.e0 > 0 ? "+" : ""}${S.e0.toFixed(2)} V)</strong>. Maka, ${metalPick} <strong>lebih elektropositif</strong> (agen penurunan lebih kuat), lebih cenderung menderma elektron dan menyesarkan ion ${S.ion} daripada larutan garamnya.</p>
                            `
                            : `<p style="color:#e2e8f0;"><strong>Sebab:</strong> Nilai E° bagi <strong>${metalPick} (${M.e0 > 0 ? "+" : ""}${M.e0.toFixed(2)} V)</strong> adalah <strong>lebih positif atau sama</strong> dengan <strong>${saltPick} (${S.e0 > 0 ? "+" : ""}${S.e0.toFixed(2)} V)</strong>. Maka ${metalPick} kurang elektropositif daripada ${saltPick} dan tidak dapat menderma elektron kepada ion ${S.ion}.</p>`
                        }
                      </div>
                    </div>
                  `
                  : `
                    <div class="grid-2">
                      <div><small style="color:#94a3b8;font-weight:700;">Air Halogen (2 cm³)</small><select id="rrH" class="select-field">${Object.keys(HALS).map((k) => `<option value="${k}" ${halPick === k ? "selected" : ""}>${HALS[k].name} (${HALS[k].sym}) [E° = +${HALS[k].e0.toFixed(2)} V]</option>`).join("")}</select></div>
                      <div><small style="color:#94a3b8;font-weight:700;">Larutan Halida 0.5 M (2 cm³)</small><select id="rrX" class="select-field"><option value="KCl" ${halidePick === "KCl" ? "selected" : ""}>Kalium Klorida, KCl (Cl⁻)</option><option value="KBr" ${halidePick === "KBr" ? "selected" : ""}>Kalium Bromida, KBr (Br⁻)</option><option value="KI" ${halidePick === "KI" ? "selected" : ""}>Kalium Iodida, KI (I⁻)</option></select></div>
                    </div>
                    <div class="sim-grid" style="grid-template-columns:0.38fr 1fr;align-items:center;">
                      <div class="sim-subpanel stack-sm" style="background:#020617;align-items:center;">
                        <svg viewBox="0 0 120 150" style="width:105px;height:134px;">
                          <clipPath id="halClip"><path d="M36 16H84V116C84 128 74 136 60 136C46 136 36 128 36 116Z"/></clipPath>
                          <rect x="34" y="48" width="52" height="90" fill="${hDisp ? prodH.aqCol : H.aqCol}" clip-path="url(#halClip)"/>
                          ${halOrgAdded ? `<rect x="34" y="94" width="52" height="44" fill="${orgLayerCol}" clip-path="url(#halClip)"/>` : ""}
                          <path d="M36 14H84V116C84 128 74 136 60 136C46 136 36 128 36 116Z" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
                          <text x="60" y="147" text-anchor="middle" fill="#cbd5e1" font-size="8">${halOrgAdded ? "Lapisan bawah: CH₃CCl₃" : "Lapisan akueus sahaja"}</text>
                        </svg>
                        <button id="rrHalOrgBtn" class="btn btn-sm ${halOrgAdded ? "btn-dark" : "btn-lime"}" style="width:100%;" type="button">${halOrgAdded ? "🔄 Reset Pelarut" : "🧪 + CH₃CCl₃ & Goncang"}</button>
                      </div>
                      <div class="sim-subpanel stack-sm" style="font-size:0.84rem;line-height:1.58;">
                        <strong style="color:${hDisp ? "#c8ff2e" : "#fbbf24"};">${hDisp ? `✓ PENYESARAN BERLAKU! ${H.sym} menyesarkan ion ${X.sym} membentuk ${prodH.sym}` : `✕ TIADA PENYESARAN (${H.sym} tidak dapat menyesarkan ${X.sym})`}</strong>
                        <p><strong style="color:#fbbf24;">Pemerhatian:</strong> ${
                          halOrgAdded
                            ? `Selepas ditambah 1,1,1-trikloroetana (CH₃CCl₃) dan digoncang, lapisan bawah organik berwarna <strong>${hDisp ? `${prodH.orgTxt} (mengesahkan ${prodH.sym} terbentuk)` : `${H.orgTxt} (${H.sym} asal tidak bertindak balas)`}</strong>.`
                            : `Dalam lapisan akueus, warna Br₂ dan I₂ kelihatan hampir sama perang. Klik <strong>🧪 + CH₃CCl₃ &amp; Goncang</strong> untuk membezakan warna halogen dengan tepat!`
                        }</p>
                        ${
                          hDisp
                            ? `<div class="eq-box" style="font-size:0.78rem;">Penurunan: ${H.sym} + 2e⁻ → 2${halPick.replace("2", "")}⁻  |  Pengoksidaan: 2${X.sym} → ${prodH.sym} + 2e⁻<br/>Persamaan Ion: ${H.sym}(ak) + 2${X.sym}(ak) → 2${halPick.replace("2", "")}⁻(ak) + ${prodH.sym}(ak)</div>
                               <p style="color:#e2e8f0;"><strong>Sebab (Nilai E°):</strong> Nilai E° bagi <strong>${H.sym} (+${H.e0.toFixed(2)} V) lebih positif</strong> daripada <strong>${prodH.sym} (+${X.e0.toFixed(2)} V)</strong>. Maka ${H.sym} ialah <strong>agen pengoksidaan lebih kuat</strong> yang lebih cenderung menerima elektron daripada ion ${X.sym} (agen penurunan).</p>`
                            : `<p style="color:#e2e8f0;"><strong>Sebab:</strong> Nilai E° bagi <strong>${H.sym} (+${H.e0.toFixed(2)} V)</strong> adalah kurang positif atau sama dengan <strong>${prodH.sym} (+${X.e0.toFixed(2)} V)</strong>, maka ${H.sym} tidak cukup kuat untuk mengoksidakan ion ${X.sym}.</p>`
                        }
                      </div>
                    </div>
                  `
          }
        </div>
      `;
      el.querySelectorAll(".rr-t").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.rrt; render(); }));
      el.querySelectorAll(".rr-up").forEach((b) => b.addEventListener("click", () => { utubePair = b.dataset.up; utubeOn = false; utubeConfirm = false; render(); }));
      const ub = el.querySelector("#rrUtubeBtn"); if (ub) ub.addEventListener("click", () => { utubeOn = !utubeOn; utubeConfirm = false; render(); });
      const uc = el.querySelector("#rrUtubeConf"); if (uc) uc.addEventListener("click", () => { utubeConfirm = true; render(); });
      el.querySelectorAll(".rr-fe").forEach((b) => b.addEventListener("click", () => { feMode = b.dataset.fe; feStep = 0; render(); }));
      el.querySelectorAll(".rr-fes").forEach((b) => b.addEventListener("click", () => { feStep = +b.dataset.fes; render(); }));
      const rm = el.querySelector("#rrM"); if (rm) rm.addEventListener("change", (e) => { metalPick = e.target.value; render(); });
      const rs = el.querySelector("#rrS"); if (rs) rs.addEventListener("change", (e) => { saltPick = e.target.value; render(); });
      const rh = el.querySelector("#rrH"); if (rh) rh.addEventListener("change", (e) => { halPick = e.target.value; halOrgAdded = false; render(); });
      const rx = el.querySelector("#rrX"); if (rx) rx.addEventListener("change", (e) => { halidePick = e.target.value; halOrgAdded = false; render(); });
      const ho = el.querySelector("#rrHalOrgBtn"); if (ho) ho.addEventListener("click", () => { halOrgAdded = !halOrgAdded; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (Z) T5 B1 (SP 9.4.3 & 9.4.5): AKT 1F, EKSP 1B, AKT 1G & 1H — MAKMAL ELEKTROLISIS AKUEUS
     ------------------------------------------------------------------------ */
  function mountElectrolysisAqLabSim(el, amaliObj) {
    let mode = amaliObj && amaliObj.spCode === "9.4.5" ? "1g" : "1f_cu";
    let swOn = true;
    let gasTestMsg = "";

    const MODES = {
      "1f_cu": {
        label: "1F: CuSO₄ 0.1 M (Elektrod C)§§1F: CuSO₄ 0.1 M (C Electrodes)", factor: "Faktor 1: Nilai E°§§Factor 1: E° Value",
        col: "rgba(37,99,235,0.48)", colAfter: "rgba(96,165,250,0.24)",
        ions: "Cu²⁺, SO₄²⁻, H⁺, OH⁻",
        anodGas: true, katodGas: false, anodThin: false, katodThick: true, activeCu: false,
        anodIon: "OH⁻ dipilih (E° = +0.40 V lebih negatif berbanding SO₄²⁻ +2.01 V)§§OH⁻ is selected (E° = +0.40 V is more negative than SO₄²⁻ +2.01 V)",
        katodIon: "Cu²⁺ dipilih (E° = +0.34 V lebih positif berbanding H⁺ 0.00 V)§§Cu²⁺ is selected (E° = +0.34 V is more positive than H⁺ 0.00 V)",
        anodEq: "4OH⁻(ak) → 2H₂O(ce) + O₂(g) + 4e⁻",
        katodEq: "Cu²⁺(ak) + 2e⁻ → Cu(p)",
        anodObs: "Gelembung gas tidak berwarna O₂ dibebaskan.§§Colourless O₂ gas bubbles are released.",
        katodObs: "Enapan pepejal PERANG kuprum terbentuk pada katod.§§BROWN copper solid deposit forms at the cathode.",
        gasTest: "Ujian Gas Anod: Masukkan kayu uji berbara → kayu uji berbara MENYALA SEMULA (mengesahkan gas O₂).§§Anode Gas Test: Insert a glowing wooden splinter → glowing splinter RELIGHTS (confirms O₂ gas).",
        why: "Keamatan warna biru larutan CuSO₄ SEMAKIN PUDAR kerana kepekatan ion Cu²⁺ berkurang apabila ion Cu²⁺ dinyahcas menjadi atom kuprum di katod.§§The blue intensity of CuSO₄ solution FADES because the concentration of Cu²⁺ ions decreases as Cu²⁺ ions are discharged into copper atoms at the cathode."
      },
      "1f_h2so4": {
        label: "1F: H₂SO₄ 0.1 M (Elektrod C)§§1F: H₂SO₄ 0.1 M (C Electrodes)", factor: "Faktor 1: Nilai E°§§Factor 1: E° Value",
        col: "rgba(226,232,240,0.28)", colAfter: "rgba(226,232,240,0.28)",
        ions: "H⁺, SO₄²⁻, OH⁻",
        anodGas: true, katodGas: true, anodThin: false, katodThick: false, activeCu: false,
        anodIon: "OH⁻ dipilih (E° = +0.40 V lebih negatif berbanding SO₄²⁻ +2.01 V)§§OH⁻ is selected (E° = +0.40 V is more negative than SO₄²⁻ +2.01 V)",
        katodIon: "H⁺ (satu-satunya kation yang hadir)§§H⁺ (the only cation present)",
        anodEq: "4OH⁻(ak) → 2H₂O(ce) + O₂(g) + 4e⁻",
        katodEq: "2H⁺(ak) + 2e⁻ → H₂(g)",
        anodObs: "1 isi padu gas tidak berwarna O₂ dibebaskan.§§1 volume of colourless O₂ gas is released.",
        katodObs: "2 isi padu gas tidak berwarna H₂ dibebaskan.§§2 volumes of colourless H₂ gas are released.",
        gasTest: "Anod: Kayu uji berbara MENYALA SEMULA (O₂)  |  Katod: Kayu uji bernyala menghasilkan bunyi 'POP' (H₂).§§Anode: Glowing splinter RELIGHTS (O₂)  |  Cathode: Burning splinter produces a 'POP' sound (H₂).",
        why: "Bagi setiap 4 mol elektron yang dipindahkan, 2 mol gas H₂ dihasilkan di katod berbanding 1 mol gas O₂ di anod (nisbah isi padu H₂ : O₂ = 2 : 1). Kepekatan H₂SO₄ meningkat kerana molekul air terurai.§§For every 4 mol of electrons transferred, 2 mol of H₂ gas are produced at the cathode vs 1 mol of O₂ gas at the anode (volume ratio H₂ : O₂ = 2 : 1). H₂SO₄ concentration increases as water molecules decompose."
      },
      "1b_conc": {
        label: "1B: HCl 1.0 M Pekat (Elektrod C)§§1B: Conc. 1.0 M HCl (C Electrodes)", factor: "Faktor 2: Kepekatan Ion§§Factor 2: Ion Concentration",
        col: "rgba(250,204,21,0.26)", colAfter: "rgba(250,204,21,0.26)",
        ions: "H⁺, Cl⁻ (kepekatan tinggi / high conc.), OH⁻",
        anodGas: true, katodGas: true, anodThin: false, katodThick: false, activeCu: false,
        anodIon: "Cl⁻ dipilih (walaupun E° Cl⁻ = +1.36 V lebih positif daripada OH⁻ +0.40 V, kepekatan ion Cl⁻ jauh lebih tinggi!)§§Cl⁻ is selected (even though E° of Cl⁻ = +1.36 V is more positive than OH⁻ +0.40 V, the concentration of Cl⁻ ions is much higher!)",
        katodIon: "H⁺ (satu-satunya kation yang hadir)§§H⁺ (the only cation present)",
        anodEq: "2Cl⁻(ak) → Cl₂(g) + 2e⁻",
        katodEq: "2H⁺(ak) + 2e⁻ → H₂(g)",
        anodObs: "Gelembung gas KUNING KEHIJAUAN berbau sengit (Cl₂).§§GREENISH-YELLOW gas bubbles with pungent smell (Cl₂).",
        katodObs: "Gelembung gas tidak berwarna (H₂).§§Colourless gas bubbles (H₂).",
        gasTest: "Anod: Kertas litmus biru lembap bertukar MERAH lalu DILUNTURKAN (Cl₂)  |  Katod: Kayu uji bernyala berbunyi 'POP' (H₂).§§Anode: Moist blue litmus turns RED then BLEACHED (Cl₂)  |  Cathode: Burning splinter gives 'POP' sound (H₂).",
        why: "Faktor kepekatan hanya mempengaruhi pemilihan ion halida (Cl⁻, Br⁻, I⁻) di anod apabila larutan adalah pekat (≥ 1.0 mol dm⁻³).§§The concentration factor only affects halide ions (Cl⁻, Br⁻, I⁻) at the anode when the solution is concentrated (≥ 1.0 mol dm⁻³)."
      },
      "1b_dil": {
        label: "1B: HCl 0.0001 M Cair (Elektrod C)§§1B: Dilute 0.0001 M HCl (C Electrodes)", factor: "Faktor 1: Nilai E° (Cair)§§Factor 1: E° Value (Dilute)",
        col: "rgba(226,232,240,0.24)", colAfter: "rgba(226,232,240,0.24)",
        ions: "H⁺, Cl⁻ (kepekatan amat rendah / very low conc.), OH⁻",
        anodGas: true, katodGas: true, anodThin: false, katodThick: false, activeCu: false,
        anodIon: "OH⁻ dipilih (kepekatan Cl⁻ sangat rendah, maka nilai E° OH⁻ +0.40 V yang lebih negatif daripada Cl⁻ +1.36 V menentukan pemilihan)§§OH⁻ is selected (Cl⁻ concentration is very low, so the more negative E° of OH⁻ +0.40 V vs Cl⁻ +1.36 V determines discharge)",
        katodIon: "H⁺ (satu-satunya kation)§§H⁺ (the only cation)",
        anodEq: "4OH⁻(ak) → 2H₂O(ce) + O₂(g) + 4e⁻",
        katodEq: "2H⁺(ak) + 2e⁻ → H₂(g)",
        anodObs: "Gelembung gas tidak berwarna (O₂).§§Colourless gas bubbles (O₂).",
        katodObs: "Gelembung gas tidak berwarna (H₂).§§Colourless gas bubbles (H₂).",
        gasTest: "Anod: Kayu uji berbara MENYALA SEMULA (O₂)  |  Katod: Kayu uji bernyala berbunyi 'POP' (H₂).§§Anode: Glowing splinter RELIGHTS (O₂)  |  Cathode: Burning splinter gives 'POP' sound (H₂).",
        why: "Bandingkan 1B Pekat vs 1B Cair: apabila kepekatan Cl⁻ diturunkan ke 0.0001 M, pemilihan ion di anod kembali mengikut nilai E° (ion OH⁻ dinyahcas menghasilkan gas O₂, bukan Cl₂).§§Compare 1B Conc. vs 1B Dilute: when Cl⁻ concentration drops to 0.0001 M, ion selection at the anode follows E° values again (OH⁻ is discharged producing O₂ gas instead of Cl₂)."
      },
      "1b_cu_act": {
        label: "1B: CuSO₄ + Elektrod Aktif Cu§§1B: CuSO₄ + Active Cu Electrodes", factor: "Faktor 3: Jenis Elektrod (Aktif)§§Factor 3: Electrode Type (Active)",
        col: "rgba(37,99,235,0.48)", colAfter: "rgba(37,99,235,0.48)",
        ions: "Cu²⁺, SO₄²⁻, H⁺, OH⁻ (Anod & Katod / Anode & Cathode: Logam Kuprum / Copper Metal)",
        anodGas: false, katodGas: false, anodThin: true, katodThick: true, activeCu: true,
        anodIon: "Tiada anion dinyahcas! Atom kuprum (anod aktif) mengion menderma elektron membentuk ion Cu²⁺§§No anion is discharged! Copper atoms (active anode) ionise by donating electrons to form Cu²⁺ ions",
        katodIon: "Cu²⁺ dipilih (E° = +0.34 V lebih positif daripada H⁺ 0.00 V)§§Cu²⁺ is selected (E° = +0.34 V is more positive than H⁺ 0.00 V)",
        anodEq: "Cu(p) → Cu²⁺(ak) + 2e⁻  (Anod Cu menipis / Cu anode thins)",
        katodEq: "Cu²⁺(ak) + 2e⁻ → Cu(p)  (Katod Cu menebal / Cu cathode thickens)",
        anodObs: "Elektrod kuprum (anod) MENIPIS dan jisim berkurang (tiada gas terbebas).§§Copper electrode (anode) BECOMES THINNER and mass decreases (no gas released).",
        katodObs: "Enapan kuprum perang terbentuk; elektrod kuprum (katod) MENEBAL.§§Brown copper deposit forms; copper electrode (cathode) BECOMES THICKER.",
        gasTest: "Tiada gas dibebaskan pada kedua-dua elektrod kerana kuprum ialah elektrod aktif yang mengion di anod.§§No gas is released at either electrode because copper is an active electrode that ionises at the anode.",
        why: "Keamatan warna biru larutan CuSO₄ KEKAL TIDAK BERUBAH kerana kadar pembentukan ion Cu²⁺ di anod adalah SAMA dengan kadar penyahcasan ion Cu²⁺ di katod — kepekatan ion Cu²⁺ kekal malar!§§The blue intensity of CuSO₄ solution REMAINS UNCHANGED because the rate of Cu²⁺ ion formation at the anode EQUALS the rate of Cu²⁺ ion discharge at the cathode — Cu²⁺ concentration remains constant!"
      },
      "1g": {
        label: "1G: Penyaduran Sudu Besi (0.2 A)§§1G: Electroplating Iron Spoon (0.2 A)", factor: "Aplikasi: Penyaduran Logam§§Application: Electroplating",
        col: "rgba(37,99,235,0.48)", colAfter: "rgba(37,99,235,0.48)",
        ions: "Cu²⁺, SO₄²⁻, H⁺, OH⁻ (Anod: Kepingan Cu; Katod: Sudu besi / Anode: Cu plate; Cathode: Iron spoon)",
        anodGas: false, katodGas: false, anodThin: true, katodThick: true, activeCu: true,
        anodIon: "Kepingan kuprum (logam penyadur) di anod mengion membentuk ion Cu²⁺§§Copper plate (plating metal) at the anode ionises to form Cu²⁺ ions",
        katodIon: "Ion Cu²⁺ dinyahcas dan terenap pada sudu besi di katod§§Cu²⁺ ions are discharged and deposited on the iron spoon at the cathode",
        anodEq: "Cu(p) → Cu²⁺(ak) + 2e⁻",
        katodEq: "Cu²⁺(ak) + 2e⁻ → Cu(p)",
        anodObs: "Kepingan kuprum di anod MENIPIS.§§Copper plate at the anode BECOMES THINNER.",
        katodObs: "Sudu besi di katod TERSADUR lapisan kuprum perang berkilat dan sekata.§§Iron spoon at the cathode is PLATED with a shiny, even brown copper layer.",
        gasTest: "Syarat saduran sekata & kuat: (1) Objek disadur MESTI di Katod (−), (2) Logam penyadur di Anod (+), (3) Guna arus kecil (0.2 A) dan putar sudu perlahan-lahan.§§Conditions for even & strong plating: (1) Object to plate MUST be Cathode (−), (2) Plating metal at Anode (+), (3) Use small current (0.2 A) and rotate spoon slowly.",
        why: "Penyaduran melindungi objek besi daripada pengaratan dan menjadikannya lebih cantik. Warna biru larutan CuSO₄ kekal kerana kepekatan ion Cu²⁺ tidak berubah.§§Electroplating protects iron objects from rusting and improves appearance. The blue colour of CuSO₄ remains as Cu²⁺ concentration stays constant."
      },
      "1h": {
        label: "1H: Penulenan Kuprum Tak Tulen§§1H: Purification of Impure Copper", factor: "Aplikasi: Penulenan Logam§§Application: Metal Purification",
        col: "rgba(37,99,235,0.48)", colAfter: "rgba(37,99,235,0.48)",
        ions: "Cu²⁺, NO₃⁻, H⁺, OH⁻ (Anod: Cu tak tulen; Katod: Cu tulen / Anode: Impure Cu; Cathode: Pure Cu)",
        anodGas: false, katodGas: false, anodThin: true, katodThick: true, activeCu: true,
        anodIon: "Atom kuprum pada anod tak tulen mengion menjadi ion Cu²⁺; bendasing tidak larut mendap di dasar bikar§§Copper atoms at impure anode ionise into Cu²⁺ ions; insoluble impurities settle at the bottom of the beaker",
        katodIon: "Ion Cu²⁺ dinyahcas menjadi kuprum tulen pada katod§§Cu²⁺ ions are discharged into pure copper at the cathode",
        anodEq: "Cu(p) → Cu²⁺(ak) + 2e⁻",
        katodEq: "Cu²⁺(ak) + 2e⁻ → Cu(p)",
        anodObs: "Kepingan kuprum tak tulen MENIPIS dan enap cemar (bendasing) terkumpul di bawah anod.§§Impure copper plate BECOMES THINNER and anode sludge (impurities) collects below the anode.",
        katodObs: "Kepingan kuprum tulen MENEBAL dengan enapan kuprum tulen perang.§§Pure copper plate BECOMES THICKER with a brown pure copper deposit.",
        gasTest: "Elektrolit mestilah mengandungi ion logam yang hendak ditulenkan (cth. Cu(NO₃)₂ atau CuSO₄ 1.0 mol dm⁻³).§§The electrolyte must contain ions of the metal to be purified (e.g. 1.0 mol dm⁻³ Cu(NO₃)₂ or CuSO₄).",
        why: "Logam tak tulen MESTI dijadikan Anod (+) dan logam tulen sebagai Katod (−) supaya hanya kuprum tulen terenap pada katod manakala bendasing tertinggal di dasar bikar.§§Impure metal MUST be made Anode (+) and pure metal Cathode (−) so only pure copper deposits on the cathode while impurities remain at the bottom."
      }
    };

    function render() {
      const m = MODES[mode];
      const solFill = swOn ? m.colAfter : m.col;
      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">${Object.keys(MODES).map((k) => `<button data-eam="${k}" class="btn btn-sm ${k === mode ? "btn-lime" : "btn-dark"} ea-m" type="button" style="font-size:0.74rem;">${biInline(MODES[k].label, true)}</button>`).join("")}</div>
          <div class="sim-grid" style="grid-template-columns:0.44fr 1fr;align-items:start;">
            <div class="sim-subpanel stack-sm" style="background:#020617;align-items:center;">
              <svg viewBox="0 0 240 175" style="width:220px;height:160px;">
                <rect x="44" y="48" width="152" height="96" rx="7" fill="${solFill}" stroke="#cbd5e1" stroke-width="2"/>
                <!-- Anod (+) -->
                <rect x="${84 - (swOn && m.anodThin ? 3.5 : 5.5)}" y="34" width="${swOn && m.anodThin ? 7 : 11}" height="84" fill="${m.activeCu ? "#b45309" : "#475569"}"/>
                <!-- Katod (-) -->
                <rect x="${156 - (swOn && m.katodThick ? 7.5 : 5.5)}" y="34" width="${swOn && m.katodThick ? 15 : 11}" height="84" fill="${swOn && m.katodThick ? "#d97706" : "#475569"}"/>
                <!-- Gelembung gas Anod & Katod -->
                ${swOn && m.anodGas ? `<g fill="${mode === "1b_conc" ? "#bef264" : "#f8fafc"}"><circle cx="76" cy="84" r="3"/><circle cx="92" cy="70" r="2.6"/><circle cx="80" cy="58" r="2.8"/></g>` : ""}
                ${swOn && m.katodGas ? `<g fill="#f8fafc"><circle cx="148" cy="88" r="3"/><circle cx="164" cy="76" r="2.8"/><circle cx="152" cy="64" r="3"/><circle cx="162" cy="56" r="2.4"/></g>` : ""}
                <!-- Bendasing penulenan -->
                ${swOn && mode === "1h" ? '<ellipse cx="84" cy="138" rx="18" ry="5" fill="#1e293b"/>' : ""}
                <!-- Wayar & aliran elektron -->
                <polyline points="84,34 84,14 156,14 156,34" fill="none" stroke="${swOn ? "#c8ff2e" : "#475569"}" stroke-width="2.4" class="${swOn ? "electron-flow-right" : ""}"/>
                <text x="120" y="10" text-anchor="middle" fill="#fbbf24" font-size="8.2" font-weight="800">${swOn ? "+ | −  (e⁻ →)" : "Suis Mati / Switch Off"}</text>
                <text x="84" y="160" text-anchor="middle" fill="#fda4af" font-size="8.2" font-weight="800">ANOD / ANODE (+)</text>
                <text x="156" y="160" text-anchor="middle" fill="#86efac" font-size="8.2" font-weight="800">KATOD / CATHODE (−)</text>
              </svg>
              <div class="grid-2" style="width:100%;">
                <button id="eaSw" class="btn btn-sm ${swOn ? "btn-lime" : "btn-dark"}" type="button">⚡ Suis <em class="bi-en-inline">Switch</em>: ${swOn ? "ON" : "OFF"}</button>
                <button id="eaGasTestBtn" class="btn btn-sm btn-pink" type="button">🔥 Uji Gas / Syarat <em class="bi-en-inline">Gas Test / Conditions</em></button>
              </div>
            </div>

            <div class="sim-subpanel stack-sm" style="font-size:0.83rem;line-height:1.58;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.4rem;">
                <strong style="color:#c8ff2e;">${biInline(m.label)}</strong>
                <span class="hero-pill pill-amber">${biInline(m.factor)}</span>
              </div>
              <p><strong style="color:#93c5fd;">Ion Hadir dalam Elektrolit <em class="bi-en-inline">Ions Present in Electrolyte</em>:</strong> ${escapeRaw(m.ions)}</p>
              ${
                swOn
                  ? `
                    <div class="eq-box" style="font-size:0.78rem;">Anod (+) Pengoksidaan <em class="bi-en-inline">Oxidation</em>: ${escapeRaw(m.anodEq)}<br/>Katod (−) Penurunan <em class="bi-en-inline">Reduction</em>: ${escapeRaw(m.katodEq)}</div>
                    <p><strong style="color:#fda4af;">Sebab Pemilihan di Anod (+) <em class="bi-en-inline">Reason for Selection at Anode (+)</em>:</strong> ${escapeHtml(m.anodIon)}<br/><em>Pemerhatian <em class="bi-en-inline">Observation</em>:</em> ${escapeHtml(m.anodObs)}</p>
                    <p><strong style="color:#86efac;">Sebab Pemilihan di Katod (−) <em class="bi-en-inline">Reason for Selection at Cathode (−)</em>:</strong> ${escapeHtml(m.katodIon)}<br/><em>Pemerhatian <em class="bi-en-inline">Observation</em>:</em> ${escapeHtml(m.katodObs)}</p>
                    ${gasTestMsg ? `<p style="background:rgba(245,158,11,0.14);border:1px solid #f59e0b;padding:0.45rem 0.65rem;border-radius:8px;color:#fde68a;"><strong>🔥 ${escapeHtml(gasTestMsg)}</strong></p>` : ""}
                    <p style="color:#fbbf24;font-size:0.81rem;">💡 <strong>Kesan &amp; Kesimpulan <em class="bi-en-inline">Effect &amp; Conclusion</em>:</strong> ${escapeHtml(m.why)}</p>
                  `
                  : `<p style="color:#94a3b8;">Suis bateri dimatikan. Hidupkan suis untuk melihat pergerakan ion, pemilihan ion yang dinyahcas serta sebabnya!<span class="bi-en">Battery switch is off. Turn on the switch to observe ion movement, selective discharge of ions and the reasons!</span></p>`
              }
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll(".ea-m").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.eam; gasTestMsg = ""; render(); }));
      el.querySelector("#eaSw").addEventListener("click", () => { swOn = !swOn; render(); });
      el.querySelector("#eaGasTestBtn").addEventListener("click", () => { gasTestMsg = m.gasTest; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (AA) T5 B2 (SP 10.3.1 & 10.3.2): EKSP 2A & AKT 2B–2E — MAKMAL SEBATIAN KARBON
     ------------------------------------------------------------------------ */
  function mountOrganicLabSim(el, amaliObj) {
    let tab = amaliObj && amaliObj.spCode === "10.1.2" ? "petro" : amaliObj && amaliObj.spCode === "10.3.2" ? "2e" : "2a";
    let petroIdx = 0;
    let petroBurned = false;
    let test2a = "jelaga";
    let run2a = false;
    let fermTemp = 30;
    let fermStep = 1; // 1=Penapaian, 2=Penyulingan 78C, 3=Uji Nyalaan
    let test2c = "ox";
    let oxAgent = "k2cr2o7";
    let run2c = false;
    let confirm2c = false;
    let test2d = "mg";
    let run2d = false;
    let estAlc = "etanol";
    let estAcid = "etanoik";
    let estCat = true;
    let estDone = false;

    const PETRO = [
      { range: "30 °C – 80 °C", name: "Pecahan 1 (Nafta / Petrol Ringan)", hex: "#e0f2fe", visc: "Sangat cair (kelikatan paling rendah)", flame: "#38bdf8", sootLvl: 1, soot: "Nyalaan kuning pucat/kebiruan, SANGAT SEDIKIT jelaga — paling mudah terbakar.", why: "Mengandungi molekul hidrokarbon berantai karbon pendek (jisim molekul kecil) → daya tarikan van der Waals lemah (takat didih rendah), mudah mengalir & peratus jisim karbon rendah → pembakaran hampir lengkap." },
      { range: "80 °C – 120 °C", name: "Pecahan 2 (Kerosin Ringan)", hex: "#fef9c3", visc: "Cair (kelikatan rendah)", flame: "#fde047", sootLvl: 2, soot: "Nyalaan kuning cerah dengan sedikit jelaga.", why: "Rantai karbon lebih panjang sedikit daripada Pecahan 1 → daya tarikan van der Waals lebih kuat, takat didih lebih tinggi & sedikit lebih likat." },
      { range: "120 °C – 160 °C", name: "Pecahan 3 (Kerosin / Diesel Ringan)", hex: "#fde68a", visc: "Agak likat (mengalir lebih perlahan)", flame: "#fb923c", sootLvl: 3, soot: "Nyalaan kuning kejinggaan dengan lebih banyak jelaga hitam.", why: "Saiz molekul lebih besar dan rantai karbon lebih panjang → molekul mudah terbelit (lebih likat) & peratus karbon lebih tinggi menyebabkan pembakaran semakin tidak lengkap." },
      { range: "160 °C – 200 °C", name: "Pecahan 4 (Diesel / Minyak Bahan Api)", hex: "#b45309", visc: "Sangat likat (mengalir amat perlahan)", flame: "#ea580c", sootLvl: 4, soot: "Nyalaan kuning gelap SANGAT BERJELAGA — paling sukar dinyalakan.", why: "Molekul hidrokarbon rantai karbon terpanjang & jisim molekul terbesar → daya tarikan van der Waals paling kuat (takat didih tertinggi), kelikatan tertinggi & % jisim karbon tertinggi menghasilkan banyak zarah karbon (jelaga)." }
    ];

    const D2A = {
      jelaga: {
        title: "A: Kejelagaan Nyalaan (2 cm³ dalam Mangkuk Penyejat + Kertas Turas)",
        btn: "🔥 Nyalakan & Letak Kertas Turas di Atas Nyalaan",
        alkBefore: "Cecair heksana tidak berwarna sedia dinyalakan.",
        akeBefore: "Cecair heksena tidak berwarna sedia dinyalakan.",
        alkAfter: "Nyalaan kuning, <strong>kurang berjelaga</strong> (sedikit kesan hitam pada kertas turas).",
        akeAfter: "Nyalaan kuning <strong>SANGAT BERJELAGA</strong> (banyak jelaga hitam terkumpul pada kertas turas!).",
        eq: "Peratus Jisim Karbon:  Heksana (C₆H₁₄) = (72 ÷ 86) × 100% = 83.72%   |   Heksena (C₆H₁₂) = (72 ÷ 84) × 100% = 85.71%",
        why: "<strong>Sebab Saintifik (Buku Teks T5 Eksp 2A):</strong> Heksena (C₆H₁₂) mempunyai <strong>peratus jisim karbon per molekul yang lebih tinggi (85.71%)</strong> berbanding heksana (83.72%). Semasa pembakaran dalam udara terhad, lebih banyak atom karbon tidak terbakar lengkap lalu membentuk lebih banyak zarah karbon hitam (jelaga)."
      },
      br2: {
        title: "B: Tindak Balas dengan Air Bromin / Br₂ dalam 1,1,1-Trikloroetana",
        btn: "🧪 Titis Air Bromin (Perang) & Goncang",
        alkBefore: "2 cm³ Heksana + beberapa titis air bromin (perang).",
        akeBefore: "2 cm³ Heksena + beberapa titis air bromin (perang).",
        alkAfter: "Warna perang larutan bromin <strong>KEKAL (tiada perubahan)</strong>.",
        akeAfter: "Warna perang larutan bromin <strong>DINYAHWARNAKAN serta-merta</strong> (perang → tidak berwarna)!",
        eq: "Heksena: C₆H₁₂(ce) + Br₂(ce) → C₆H₁₂Br₂(ce) [1,2-dibromoheksana]  |  Heksana: Tiada tindak balas (tanpa cahaya UV)",
        why: "<strong>Sebab Saintifik (KSSM Bab 2.3):</strong> Heksena ialah <strong>hidrokarbon tak tepu</strong> yang mempunyai ikatan kovalen ganda dua (<strong>C=C</strong>). Ikatan C=C terbuka dan menjalani <strong>tindak balas penambahan</strong> dengan molekul bromin. Heksana ialah hidrokarbon tepu (hanya ikatan tunggal C−C yang kuat) maka tiada tindak balas penambahan berlaku."
      },
      kmno4: {
        title: "C: Tindak Balas dengan Larutan KMnO₄ Berasid (Ujian Baeyer)",
        btn: "🧪 Titis KMnO₄ Berasid (Ungu) & Goncang",
        alkBefore: "2 cm³ Heksana + beberapa titis KMnO₄ berasid (ungu).",
        akeBefore: "2 cm³ Heksena + beberapa titis KMnO₄ berasid (ungu).",
        alkAfter: "Warna ungu larutan KMnO₄ berasid <strong>KEKAL (tiada perubahan)</strong>.",
        akeAfter: "Warna ungu larutan KMnO₄ berasid <strong>DINYAHWARNAKAN serta-merta</strong> (ungu → tidak berwarna)!",
        eq: "Heksena: C₆H₁₂(ce) + H₂O(ce) + [O] —(KMnO₄/H⁺)→ C₆H₁₂(OH)₂(ce) [heksana-1,2-diol]",
        why: "<strong>Sebab Saintifik (KSSM Bab 2.3):</strong> KMnO₄ berasid ialah agen pengoksidaan kuat. Heksena (tak tepu) dioksidakan pada ikatan ganda dua <strong>C=C</strong> melalui tindak balas penambahan menghasilkan sebatian <strong>diol</strong> (mengandungi dua kumpulan −OH), sambil ion MnO₄⁻ (ungu) diturunkan kepada ion Mn²⁺ (tidak berwarna)."
      }
    };

    const D2D = {
      mg: { title: "Asid Etanoik + Pita Magnesium (Logam Reaktif)", obs: "Pembuakan gas tidak berwarna berlaku. Apabila kayu uji bernyala didekatkan pada mulut tabung uji, bunyi 'pop' terhasil (gas H₂ disahkan). Pita Mg melarut membentuk larutan tidak berwarna.", eq: "2CH₃COOH(ak) + Mg(p) → (CH₃COO)₂Mg(ak) + H₂(g)", col: "#e0f2fe", gas: "H₂ (Bunyi 'pop')", why: "Asid etanoik mengion separa dalam air menghasilkan ion H⁺. Magnesium yang lebih elektropositif daripada hidrogen menyesarkan ion H⁺ membentuk garam magnesium etanoat dan gas hidrogen." },
      cuo: { title: "Asid Etanoik + Serbuk Kuprum(II) Oksida (Oksida Bes, Dipanaskan)", obs: "Serbuk hitam CuO melarut apabila dipanaskan dan larutan tidak berwarna bertukar menjadi larutan BIRU kuprum(II) etanoat.", eq: "2CH₃COOH(ak) + CuO(p) → (CH₃COO)₂Cu(ak) + H₂O(ce)", col: "#38bdf8", gas: "Tiada gas (Larutan Biru Cu²⁺)", why: "Tindak balas peneutralan antara asid karboksilik dengan oksida logam (bes) menghasilkan garam kuprum(II) etanoat (berwarna biru kerana ion Cu²⁺ terhidrat) dan air." },
      na2co3: { title: "Asid Etanoik + Serbuk Natrium Karbonat (Karbonat Logam)", obs: "Pembuakan gas tidak berwarna berlaku. Apabila dialirkan ke dalam air kapur, air kapur menjadi KERUH (gas CO₂ disahkan).", eq: "2CH₃COOH(ak) + Na₂CO₃(p) → 2CH₃COONa(ak) + H₂O(ce) + CO₂(g)", col: "#f1f5f9", gas: "CO₂ (Air kapur keruh)", why: "Ion H⁺ daripada asid etanoik bertindak balas dengan ion karbonat (CO₃²⁻) menghasilkan garam natrium etanoat, air dan gas karbon dioksida." },
      naoh: { title: "Asid Etanoik + Larutan Natrium Hidroksida (Alkali + Fenolftalein)", obs: "Warna merah jambu larutan NaOH (dengan fenolftalein) bertukar menjadi TIDAK BERWARNA sebaik sahaja asid etanoik mencukupi ditambah.", eq: "CH₃COOH(ak) + NaOH(ak) → CH₃COONa(ak) + H₂O(ce)", col: "#f8fafc", gas: "Peneutralan (Merah jambu → Jernih)", why: "Ion H⁺ daripada asid meneutralkan ion OH⁻ daripada alkali membentuk molekul air (H₂O) dan garam natrium etanoat." }
    };

    const EST_ALC = {
      metanol: { name: "Metanol", form: "CH₃OH", alkyl: "Metil", r: "CH₃" },
      etanol: { name: "Etanol", form: "C₂H₅OH", alkyl: "Etil", r: "C₂H₅" },
      propanol: { name: "Propan-1-ol", form: "C₃H₇OH", alkyl: "Propil", r: "C₃H₇" }
    };
    const EST_ACID = {
      metanoik: { name: "Asid metanoik", form: "HCOOH", anoate: "metanoat", r: "H" },
      etanoik: { name: "Asid etanoik", form: "CH₃COOH", anoate: "etanoat", r: "CH₃" },
      propanoik: { name: "Asid propanoik", form: "C₂H₅COOH", anoate: "propanoat", r: "C₂H₅" }
    };
    const EST_AROMA = {
      "metanol_metanoik": "Aroma eter lembut manis",
      "metanol_etanoik": "Bau manis ringan (aroma gam / pelarut buah)",
      "metanol_propanoik": "Bau buah-buahan tropika manis",
      "etanol_metanoik": "Bau buah raspberi / rum",
      "etanol_etanoik": "Bau manis buah pir / epal (Aktiviti 2E Buku Teks!)",
      "etanol_propanoik": "Bau manis buah nanas",
      "propanol_metanoik": "Bau buah plum / pir",
      "propanol_etanoik": "Bau manis buah pir masak",
      "propanol_propanoik": "Bau buah pir / epal harum"
    };

    function render() {
      const pt = PETRO[petroIdx];
      const a = D2A[test2a];
      const d = D2D[test2d];
      const alcObj = EST_ALC[estAlc];
      const acidObj = EST_ACID[estAcid];
      const esterName = `${alcObj.alkyl} ${acidObj.anoate}`;
      const esterForm = `${acidObj.r}COO${alcObj.r}`;
      const esterAroma = EST_AROMA[`${estAlc}_${estAcid}`] || "Bau harum buah-buahan";

      let bodyHtml = "";
      if (tab === "petro") {
        bodyHtml = `
          <div class="grid-4">
            ${PETRO.map((p, i) => `<button data-pi="${i}" class="btn btn-sm ${i === petroIdx ? "btn-pink" : "btn-dark"} ol-pi" type="button">Pecahan ${i + 1}<br/><small>${p.range}</small></button>`).join("")}
          </div>
          <div class="sim-grid" style="grid-template-columns:0.46fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;flex-direction:column;align-items:center;gap:0.4rem;">
              <svg viewBox="0 0 230 175" style="width:100%;max-width:230px;height:auto;">
                <!-- Kelalang penyulingan + termometer + kondenser -->
                <circle cx="52" cy="126" r="24" fill="rgba(120,53,15,0.65)" stroke="#cbd5e1" stroke-width="2"/>
                <rect x="45" y="60" width="14" height="44" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                <line x1="52" y1="22" x2="52" y2="86" stroke="#f8fafc" stroke-width="2.5"/>
                <circle cx="52" cy="86" r="3.5" fill="#ef4444"/>
                <text x="52" y="16" text-anchor="middle" fill="#fbbf24" font-size="8.5" font-weight="700">${pt.range}</text>
                <!-- Salur ke kondenser Liebig (jaket penyejuk tepat mengelilingi tiub pada (106, 93.6)) -->
                <line x1="59" y1="74" x2="150" y2="112" stroke="#cbd5e1" stroke-width="4"/>
                <rect x="76" y="84.6" width="60" height="18" rx="4" transform="rotate(22.7 106 93.6)" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.5"/>
                <text x="115" y="64" text-anchor="middle" fill="#7dd3fc" font-size="7.5">Kondenser Liebig</text>
                <!-- Mangkuk penerima & Nyalaan -->
                <path d="M148 118 L156 154 L196 154 L204 118 Z" fill="${pt.hex}" fill-opacity="0.82" stroke="#e2e8f0" stroke-width="1.8"/>
                ${petroBurned ? `
                  <path d="M176 116 Q162 94 176 74 Q190 94 176 116 Z" fill="${pt.flame}"/>
                  ${Array.from({ length: pt.sootLvl * 3 }, (_, k) => `<circle cx="${165 + (k * 9) % 24}" cy="${66 - Math.floor(k / 2) * 5.5}" r="${2 + pt.sootLvl * 0.55}" fill="#334155" opacity="0.88"/>`).join("")}
                  <text x="176" y="18" text-anchor="middle" fill="#fda4af" font-size="8.5" font-weight="700">Jelaga: ${"●".repeat(pt.sootLvl)}${"○".repeat(4 - pt.sootLvl)}</text>
                ` : `<text x="176" y="108" text-anchor="middle" fill="#94a3b8" font-size="8">Klik Uji Nyalaan</text>`}
                <text x="52" y="166" text-anchor="middle" fill="#94a3b8" font-size="8">Petroleum Mentah</text>
                <text x="176" y="168" text-anchor="middle" fill="#c8ff2e" font-size="8.5" font-weight="700">Hasil Sulingan</text>
              </svg>
              <button id="olPetroBurn" class="btn btn-sm ${petroBurned ? "btn-brand" : "btn-lime"}" type="button">${petroBurned ? "🔄 Padamkan Nyalaan" : "🔥 Uji Nyalaan & Kejelagaan"}</button>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.85rem;">
              <strong style="color:#c8ff2e;">${pt.name} (${pt.range})</strong>
              <div class="readout-row">
                <div class="readout-card"><span>KELIKATAN</span><strong style="font-size:0.82rem;">${pt.visc}</strong></div>
                <div class="readout-card"><span>KEJELAGAAN NYALAAN</span><strong style="font-size:0.82rem;color:#fde68a;">Tahap ${pt.sootLvl}/4</strong></div>
              </div>
              <p><strong>Pemerhatian Nyalaan:</strong> ${pt.soot}</p>
              <div style="padding:0.6rem 0.75rem;border-radius:10px;background:rgba(15,23,42,0.8);border-left:4px solid #38bdf8;font-size:0.81rem;color:#cbd5e1;">
                <strong style="color:#38bdf8;">💡 Sebab Saintifik (KSSM Akt 2A):</strong> ${pt.why}
                <br/><strong>Nota Radas:</strong> Termometer julat <strong>0–360 °C</strong> digunakan kerana pecahan terakhir mendidih melebihi 110 °C; air sejuk masuk dari <strong>bawah</strong> kondenser Liebig untuk penyejukan lengkap (aliran lawan arus).
              </div>
            </div>
          </div>
        `;
      } else if (tab === "2a") {
        const alkCol = test2a === "jelaga" ? "#e0f2fe" : (test2a === "br2" ? (run2a ? "#b45309" : "#d97706") : (run2a ? "#9333ea" : "#a855f7"));
        const akeCol = test2a === "jelaga" ? "#e0f2fe" : (run2a ? "#e2e8f0" : (test2a === "br2" ? "#d97706" : "#a855f7"));
        bodyHtml = `
          <div class="grid-3">
            <button data-o2a="jelaga" class="btn btn-sm ${test2a === "jelaga" ? "btn-pink" : "btn-dark"} ol-2a" type="button">A: Kejelagaan Nyalaan</button>
            <button data-o2a="br2" class="btn btn-sm ${test2a === "br2" ? "btn-pink" : "btn-dark"} ol-2a" type="button">B: Air Bromin (Br₂)</button>
            <button data-o2a="kmno4" class="btn btn-sm ${test2a === "kmno4" ? "btn-pink" : "btn-dark"} ol-2a" type="button">C: KMnO₄ Berasid</button>
          </div>
          <div class="btn-row" style="justify-content:center;">
            <button id="olRun2a" class="btn btn-sm ${run2a ? "btn-brand" : "btn-lime"}" type="button">${run2a ? "🔄 Ulang Semula (Keadaan Awal)" : a.btn}</button>
          </div>
          <div class="grid-2" style="font-size:0.85rem;">
            <div class="sim-subpanel stack-sm">
              <strong style="color:#93c5fd;">Heksana, C₆H₁₄ (Alkana — Hidrokarbon Tepu)</strong>
              <svg viewBox="0 0 180 118" style="width:100%;max-width:175px;margin:0 auto;display:block;background:#020617;border-radius:10px;">
                ${test2a === "jelaga"
                  ? `<path d="M52 84 Q90 106 128 84 Z" fill="#e2e8f0" opacity="0.85"/>
                     ${run2a ? `<path d="M90 84 Q78 58 90 42 Q102 58 90 84 Z" fill="#fde047"/><rect x="52" y="18" width="76" height="10" rx="2" fill="#f8fafc"/><circle cx="90" cy="23" r="4" fill="#64748b" opacity="0.55"/>` : ""}`
                  : `<rect x="74" y="20" width="32" height="82" rx="14" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                     <rect x="76" y="54" width="28" height="46" rx="12" fill="${alkCol}" fill-opacity="0.82"/>`}
                <text x="90" y="112" text-anchor="middle" fill="#94a3b8" font-size="8.5">${run2a ? (test2a === "jelaga" ? "Sedikit jelaga" : "Warna KEKAL") : "Keadaan awal"}</text>
              </svg>
              <p>${run2a ? a.alkAfter : a.alkBefore}</p>
            </div>
            <div class="sim-subpanel stack-sm" style="border-color:${run2a ? "#c8ff2e" : "#334155"};">
              <strong style="color:#c8ff2e;">Heksena, C₆H₁₂ (Alkena — Hidrokarbon Tak Tepu)</strong>
              <svg viewBox="0 0 180 118" style="width:100%;max-width:175px;margin:0 auto;display:block;background:#020617;border-radius:10px;">
                ${test2a === "jelaga"
                  ? `<path d="M52 84 Q90 106 128 84 Z" fill="#e2e8f0" opacity="0.85"/>
                     ${run2a ? `<path d="M90 84 Q74 52 90 36 Q106 52 90 84 Z" fill="#fb923c"/><rect x="52" y="18" width="76" height="10" rx="2" fill="#f8fafc"/><ellipse cx="90" cy="23" rx="24" ry="4.5" fill="#0f172a"/><circle cx="80" cy="34" r="3" fill="#334155"/><circle cx="98" cy="30" r="3.5" fill="#334155"/>` : ""}`
                  : `<rect x="74" y="20" width="32" height="82" rx="14" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                     <rect x="76" y="54" width="28" height="46" rx="12" fill="${akeCol}" fill-opacity="0.85"/>`}
                <text x="90" y="112" text-anchor="middle" fill="#c8ff2e" font-size="8.5" font-weight="700">${run2a ? (test2a === "jelaga" ? "SANGAT BERJELAGA!" : "DINYAHWARNAKAN!") : "Keadaan awal"}</text>
              </svg>
              <p>${run2a ? a.akeAfter : a.akeBefore}</p>
            </div>
          </div>
          <div class="sim-subpanel stack-sm" style="font-size:0.83rem;border-left:4px solid #c8ff2e;">
            <div class="eq-box">${a.eq}</div>
            <p>${a.why}</p>
          </div>
        `;
      } else if (tab === "2b") {
        const isOpt = fermTemp === 30;
        const isDead = fermTemp === 70;
        bodyHtml = `
          <div class="btn-row" style="justify-content:space-between;align-items:center;">
            <div class="btn-row">
              <button data-ft="20" class="btn btn-sm ${fermTemp === 20 ? "btn-pink" : "btn-dark"} ol-ft" type="button">❄️ Suhu 20 °C (Sejuk)</button>
              <button data-ft="30" class="btn btn-sm ${fermTemp === 30 ? "btn-lime" : "btn-dark"} ol-ft" type="button">✅ Suhu 30 °C (Optimum)</button>
              <button data-ft="70" class="btn btn-sm ${fermTemp === 70 ? "btn-pink" : "btn-dark"} ol-ft" type="button">🔥 Suhu 70 °C (Terlalu Panas)</button>
            </div>
            <div class="btn-row">
              <button data-fs="1" class="btn btn-sm ${fermStep === 1 ? "btn-brand" : "btn-dark"} ol-fs" type="button">1. Penapaian (3 Hari)</button>
              <button data-fs="2" class="btn btn-sm ${fermStep === 2 ? "btn-brand" : "btn-dark"} ol-fs" type="button">2. Penyulingan (78 °C)</button>
              <button data-fs="3" class="btn btn-sm ${fermStep === 3 ? "btn-brand" : "btn-dark"} ol-fs" type="button">3. Ujian Etanol</button>
            </div>
          </div>
          <div class="sim-grid" style="grid-template-columns:0.46fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 220 158" style="width:100%;max-width:220px;">
                ${fermStep === 1 ? `
                  <path d="M36 132 L54 72 L54 50 L72 50 L72 72 L90 132 Z" fill="rgba(254,243,199,0.45)" stroke="#e2e8f0" stroke-width="2"/>
                  <text x="63" y="148" text-anchor="middle" fill="#cbd5e1" font-size="8">Glukosa + Yis (${fermTemp} °C)</text>
                  <path d="M63 50 L63 32 L162 32 L162 115" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                  <rect x="148" y="64" width="28" height="72" rx="12" fill="${isOpt ? "#e2e8f0" : (fermTemp === 20 ? "rgba(226,232,240,0.45)" : "rgba(56,189,248,0.22)")}" stroke="#cbd5e1" stroke-width="2"/>
                  ${isOpt ? `<circle cx="158" cy="108" r="2.8" fill="#fff"/><circle cx="165" cy="96" r="2.5" fill="#fff"/><circle cx="160" cy="84" r="3" fill="#fff"/>` : ""}
                  <text x="162" y="148" text-anchor="middle" fill="${isOpt ? "#c8ff2e" : "#fda4af"}" font-size="7.8" font-weight="700">${isOpt ? "Air kapur KERUH (CO₂)!" : isDead ? "Air kapur JERNIH" : "Keruh perlahan"}</text>
                ` : fermStep === 2 ? `
                  <circle cx="62" cy="112" r="24" fill="rgba(224,242,254,0.4)" stroke="#cbd5e1" stroke-width="2"/>
                  <rect x="55" y="54" width="14" height="36" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                  <line x1="62" y1="24" x2="62" y2="82" stroke="#f8fafc" stroke-width="2.5"/>
                  <circle cx="62" cy="82" r="3" fill="#ef4444"/>
                  <text x="110" y="15" text-anchor="middle" fill="#c8ff2e" font-size="8.8" font-weight="700">T = 78 °C (Takat Didih Etanol)</text>
                  <line x1="69" y1="68" x2="165" y2="105" stroke="#38bdf8" stroke-width="4"/>
                  <rect x="158" y="102" width="34" height="36" rx="4" fill="rgba(224,242,254,0.72)" stroke="#e2e8f0" stroke-width="1.8"/>
                  <text x="175" y="150" text-anchor="middle" fill="#38bdf8" font-size="8" font-weight="700">Etanol Tulen</text>
                ` : `
                  <path d="M68 112 Q110 132 152 112 Z" fill="#e2e8f0" opacity="0.85"/>
                  <path d="M110 112 Q94 74 110 42 Q126 74 110 112 Z" fill="#38bdf8" opacity="0.88"/>
                  <text x="110" y="30" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="700">Nyalaan Biru TANPA Jelaga!</text>
                  <text x="110" y="146" text-anchor="middle" fill="#cbd5e1" font-size="8">Cecair tidak berwarna, meruap &amp; bau etanol</text>
                `}
              </svg>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
              <strong style="color:#c8ff2e;">Aktiviti 2B: Penyediaan Etanol (Penapaian Glukosa &amp; Penyulingan Berperingkat)</strong>
              <p>${isOpt
                ? "✅ <strong>Pada 30 °C (Optimum):</strong> Enzim <strong>zimase</strong> dalam yis aktif menguraikan glukosa kepada etanol dan gas CO₂ (air kapur bertukar keruh). Hasil turasan disuling tepat pada <strong>78 °C</strong>."
                : isDead
                  ? "❌ <strong>Pada 70 °C (Terlalu Panas):</strong> Tiada gelembung gas dan air kapur kekal tidak berwarna. <strong>Sebab:</strong> Suhu melebihi 50 °C <strong>menyahasli (merosakkan struktur) enzim zimase</strong> dalam yis sehingga penapaian berhenti!"
                  : "⚠️ <strong>Pada 20 °C (Terlalu Sejuk):</strong> Enzim zimase kurang aktif → kadar penapaian amat perlahan dan sangat sedikit CO₂/etanol dihasilkan."}</p>
              <div class="eq-box">C₆H₁₂O₆(ak) —(zimase dalam yis, 30 °C, anaerobik)→ 2C₂H₅OH(ak) + 2CO₂(g)</div>
              <p style="font-size:0.8rem;color:#cbd5e1;"><strong>Sebab Penting KSSM:</strong> (1) Mesti dalam keadaan <strong>anaerobik (tiada oksigen)</strong> kerana kehadiran oksigen akan mengoksidakan etanol kepada asid etanoik (masam). (2) Penyulingan berperingkat mengasingkan etanol daripada air kerana <strong>perbezaan takat didih</strong> (Etanol = 78 °C, Air = 100 °C). (3) Etanol terbakar dengan nyalaan biru bersih tanpa jelaga kerana peratus karbonnya rendah (52.2%).</p>
            </div>
          </div>
        `;
      } else if (tab === "2c") {
        const isOx = test2c === "ox";
        const isCr = oxAgent === "k2cr2o7";
        bodyHtml = `
          <div class="grid-2">
            <button data-o2c="ox" class="btn btn-sm ${isOx ? "btn-pink" : "btn-dark"} ol-2c" type="button">A: Pengoksidaan Etanol → Asid Etanoik</button>
            <button data-o2c="deh" class="btn btn-sm ${!isOx ? "btn-pink" : "btn-dark"} ol-2c" type="button">B: Pendehidratan Etanol → Gas Etena</button>
          </div>
          <div class="btn-row" style="justify-content:center;">
            ${isOx ? `
              <button data-oxa="k2cr2o7" class="btn btn-sm ${isCr ? "btn-brand" : "btn-dark"} ol-oxa" type="button">Agen: K₂Cr₂O₇ Berasid (Jingga)</button>
              <button data-oxa="kmno4" class="btn btn-sm ${!isCr ? "btn-brand" : "btn-dark"} ol-oxa" type="button">Agen: KMnO₄ Berasid (Ungu)</button>
            ` : ""}
            <button id="olRun2c" class="btn btn-sm ${run2c ? "btn-brand" : "btn-lime"}" type="button">${run2c ? "🔄 Tetap Semula" : "🔥 Panaskan & Jalankan Tindak Balas"}</button>
            ${run2c ? `<button id="olConf2c" class="btn btn-sm ${confirm2c ? "btn-lime" : "btn-pink"}" type="button">${isOx ? "🧪 Uji Hasil dengan Litmus Biru" : "🧪 Uji Gas dengan Air Bromin"}</button>` : ""}
          </div>
          <div class="sim-grid" style="grid-template-columns:0.46fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 220 150" style="width:100%;max-width:220px;">
                ${isOx ? `
                  <rect x="34" y="42" width="44" height="82" rx="16" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                  <rect x="36" y="76" width="40" height="46" rx="14" fill="${run2c ? (isCr ? "#16a34a" : "#e2e8f0") : (isCr ? "#f97316" : "#9333ea")}" fill-opacity="0.88"/>
                  <path d="M56 42 L56 26 L152 26 L152 94" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                  <rect x="142" y="64" width="36" height="60" rx="14" fill="rgba(56,189,248,0.2)" stroke="#cbd5e1" stroke-width="2"/>
                  ${run2c ? `<rect x="144" y="96" width="32" height="26" rx="12" fill="rgba(226,232,240,0.8)"/>` : ""}
                  ${confirm2c ? `<rect x="161" y="54" width="10" height="48" fill="#ef4444"/><text x="160" y="18" text-anchor="middle" fill="#fda4af" font-size="8" font-weight="700">Biru → Merah!</text>` : ""}
                  <text x="56" y="139" text-anchor="middle" fill="#fde68a" font-size="8" font-weight="700">${run2c ? (isCr ? "Jingga → HIJAU" : "Ungu → JERNIH") : (isCr ? "K₂Cr₂O₇ Jingga" : "KMnO₄ Ungu")}</text>
                  <text x="160" y="139" text-anchor="middle" fill="#93c5fd" font-size="8">Hasil Sulingan (CH₃COOH)</text>
                ` : `
                  <rect x="20" y="56" width="104" height="28" rx="10" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                  <rect x="26" y="60" width="22" height="20" rx="4" fill="#e2e8f0" opacity="0.75"/>
                  <text x="36" y="48" text-anchor="middle" fill="#93c5fd" font-size="7.4">Kapas+Etanol</text>
                  <circle cx="80" cy="70" r="6" fill="#94a3b8"/><circle cx="92" cy="72" r="5" fill="#cbd5e1"/><circle cx="102" cy="68" r="5" fill="#94a3b8"/>
                  <text x="92" y="36" text-anchor="middle" fill="#fde68a" font-size="7.4">Serpihan Porselin</text>
                  ${run2c ? `<path d="M90 112 Q82 96 90 86 Q98 96 90 112 Z" fill="#f97316"/>` : ""}
                  <path d="M124 70 L138 70 L138 34 L165 34 L165 112" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                  <rect x="148" y="44" width="34" height="78" rx="12" fill="${confirm2c ? "#e2e8f0" : (run2c ? "rgba(52,211,153,0.28)" : "rgba(56,189,248,0.18)")}" stroke="#cbd5e1" stroke-width="2"/>
                  <text x="165" y="138" text-anchor="middle" fill="#c8ff2e" font-size="8" font-weight="700">${confirm2c ? "Br₂ DINYAHWARNAKAN!" : run2c ? "Gas Etena (C₂H₄)" : "Tabung Pengumpul"}</text>
                `}
              </svg>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
              <strong style="color:#c8ff2e;">${isOx ? "Pengoksidaan Etanol → Asid Etanoik" : "Pendehidratan Etanol → Gas Etena (C₂H₄)"}</strong>
              <p>${isOx
                ? (run2c
                    ? `${isCr ? "Larutan jingga K₂Cr₂O₇ berasid bertukar <strong>HIJAU</strong> (ion Cr₂O₇²⁻ diturunkan kepada Cr³⁺)." : "Larutan ungu KMnO₄ berasid bertukar <strong>TIDAK BERWARNA</strong> (ion MnO₄⁻ diturunkan kepada Mn²⁺)."} Hasil sulingan berbau sengit seperti cuka.${confirm2c ? " <strong>Ujian Pengesahan:</strong> Kertas litmus biru lembap bertukar <strong>MERAH</strong> → mengesahkan penghasilan asid etanoik!" : ""}`
                    : "Klik 'Panaskan & Jalankan Tindak Balas' untuk memanaskan campuran etanol dengan agen pengoksidaan berasid di bawah refluks/penyulingan.")
                : (run2c
                    ? `Wap etanol melalui serpihan porselin panas lalu terurai menjadi <strong>gas etena (C₂H₄)</strong> tidak berwarna dan wap air.${confirm2c ? " <strong>Ujian Pengesahan:</strong> Gas etena <strong>menyahwarnakan warna perang air bromin</strong> (dan warna ungu KMnO₄ berasid) → mengesahkan kewujudan ikatan ganda dua C=C!" : ""}`
                    : "Klik 'Panaskan & Jalankan Tindak Balas' untuk memanaskan serpihan porselin terlebih dahulu sebelum memanaskan kapas kaca berisi etanol.")}</p>
              <div class="eq-box">${isOx ? "C₂H₅OH(ce) + 2[O] —(K₂Cr₂O₇/KMnO₄ berasid, Δ)→ CH₃COOH(ak) + H₂O(ce)" : "C₂H₅OH(ce) —(serpihan porselin / Al₂O₃ panas)→ C₂H₄(g) + H₂O(ce)"}</div>
              <p style="font-size:0.8rem;color:#cbd5e1;"><strong>Sebab &amp; Langkah Berjaga-jaga KSSM:</strong> ${isOx
                ? "Asid sulfurik pekat membekalkan ion H⁺ bagi mewujudkan medium berasid untuk pengoksidaan lengkap. Campuran dipanaskan secara refluks/air sejuk supaya wap etanol mudah meruap terkondensasi semula dan bertindak balas sepenuhnya."
                : "Serpihan porselin (atau Al₂O₃) bertindak sebagai <strong>mangkin &amp; agen pendehidratan</strong> yang menyingkirkan satu molekul air (H dan OH daripada atom karbon bersebelahan) membentuk ikatan C=C. <em>Penting:</em> Salur penghantar mesti dikeluarkan daripada air <strong>sebelum</strong> api dipadamkan untuk mengelakkan <strong>sedutan balik (suck-back)</strong> air sejuk yang boleh memecahkan tabung didih panas!"}</p>
            </div>
          </div>
        `;
      } else if (tab === "2d") {
        bodyHtml = `
          <div class="grid-4">
            <button data-o2d="mg" class="btn btn-sm ${test2d === "mg" ? "btn-pink" : "btn-dark"} ol-2d" type="button">+ Pita Mg</button>
            <button data-o2d="cuo" class="btn btn-sm ${test2d === "cuo" ? "btn-pink" : "btn-dark"} ol-2d" type="button">+ Serbuk CuO</button>
            <button data-o2d="na2co3" class="btn btn-sm ${test2d === "na2co3" ? "btn-pink" : "btn-dark"} ol-2d" type="button">+ Na₂CO₃</button>
            <button data-o2d="naoh" class="btn btn-sm ${test2d === "naoh" ? "btn-pink" : "btn-dark"} ol-2d" type="button">+ NaOH</button>
          </div>
          <div class="sim-grid" style="grid-template-columns:0.4fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;flex-direction:column;align-items:center;gap:0.45rem;">
              <svg viewBox="0 0 160 135" style="width:150px;">
                <rect x="62" y="18" width="36" height="92" rx="16" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                <rect x="64" y="56" width="32" height="52" rx="14" fill="${run2d ? d.col : (test2d === "naoh" ? "#f472b6" : "#e2e8f0")}" fill-opacity="0.82"/>
                ${run2d && (test2d === "mg" || test2d === "na2co3") ? `<circle cx="74" cy="84" r="3" fill="#fff"/><circle cx="84" cy="70" r="2.5" fill="#fff"/><circle cx="79" cy="48" r="3" fill="#fff"/>` : ""}
                <text x="80" y="126" text-anchor="middle" fill="#c8ff2e" font-size="8.5" font-weight="700">${run2d ? d.gas : "Asid Etanoik (CH₃COOH)"}</text>
              </svg>
              <button id="olRun2d" class="btn btn-sm ${run2d ? "btn-brand" : "btn-lime"}" type="button">${run2d ? "🔄 Ulang Semula" : "🧪 Campur & Uji Hasil"}</button>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
              <strong style="color:#c8ff2e;">${d.title}</strong>
              <p><strong>Pemerhatian:</strong> ${run2d ? d.obs : "Klik butang 'Campur & Uji Hasil' untuk melihat tindak balas asid etanoik."}</p>
              <div class="eq-box">${d.eq}</div>
              <p style="font-size:0.81rem;color:#cbd5e1;"><strong>💡 Sebab Saintifik:</strong> ${d.why}</p>
            </div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="grid-2">
            <div>
              <small style="color:#94a3b8;"><strong>1. Pilih Alkohol (Bahagian Alkil)</strong></small>
              <div class="btn-row" style="margin-top:0.3rem;">
                ${Object.keys(EST_ALC).map((k) => `<button data-ea="${k}" class="btn btn-sm ${estAlc === k ? "btn-lime" : "btn-dark"} ol-ea" type="button">${EST_ALC[k].name}</button>`).join("")}
              </div>
            </div>
            <div>
              <small style="color:#94a3b8;"><strong>2. Pilih Asid Karboksilik (Bahagian Alkanoat)</strong></small>
              <div class="btn-row" style="margin-top:0.3rem;">
                ${Object.keys(EST_ACID).map((k) => `<button data-ec="${k}" class="btn btn-sm ${estAcid === k ? "btn-pink" : "btn-dark"} ol-ec" type="button">${EST_ACID[k].name}</button>`).join("")}
              </div>
            </div>
          </div>
          <div class="btn-row" style="justify-content:center;">
            <button id="olEstCat" class="btn btn-sm ${estCat ? "btn-brand" : "btn-dark"}" type="button">Mangkin H₂SO₄ Pekat: ${estCat ? "ADA (5 Titis)" : "TIADA"}</button>
            <button id="olEstRun" class="btn btn-sm ${estDone ? "btn-brand" : "btn-lime"}" type="button">${estDone ? "🔄 Ulang Semula" : "🔥 Panaskan & Tuang ke Air Sejuk"}</button>
          </div>
          <div class="sim-grid" style="grid-template-columns:0.42fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 180 142" style="width:170px;">
                <rect x="44" y="34" width="92" height="86" rx="4" fill="none" stroke="#e2e8f0" stroke-width="2"/>
                <rect x="46" y="64" width="88" height="54" fill="rgba(56,189,248,0.32)"/>
                ${estDone && estCat ? `
                  <rect x="46" y="50" width="88" height="14" fill="rgba(250,204,21,0.72)"/>
                  <text x="90" y="42" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="700">Lapisan Ester (Terapung!)</text>
                  <text x="90" y="22" text-anchor="middle" fill="#c8ff2e" font-size="8">🍓 ${esterName}</text>
                ` : `<text x="90" y="54" text-anchor="middle" fill="#94a3b8" font-size="8">${estDone && !estCat ? "Tindak balas AMAT perlahan!" : "Bikar Air Sejuk"}</text>`}
                <text x="90" y="96" text-anchor="middle" fill="#bae6fd" font-size="8">Air Sejuk (+ baki asid/alkohol)</text>
                <text x="90" y="135" text-anchor="middle" fill="#cbd5e1" font-size="8">Formula: ${esterForm}</text>
              </svg>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
              <strong style="color:#c8ff2e;">Aktiviti 2E: Pembina Pengesteran → ${esterName} (${esterForm})</strong>
              <p>${estDone
                ? (estCat
                    ? `✅ Terbentuk lapisan cecair tidak berwarna berminyak yang <strong>tidak larut dan kurang tumpat daripada air</strong> (terapung di permukaan) serta menghasilkan <strong>${esterAroma}</strong>!`
                    : "⚠️ <strong>Tanpa H₂SO₄ pekat:</strong> Tindak balas pengesteran berlaku tersangat perlahan dan hampir tiada lapisan ester atau bau harum terbentuk.")
                : "Pilih kombinasi alkohol & asid karboksilik, pastikan mangkin H₂SO₄ pekat ditambah, kemudian klik 'Panaskan & Tuang ke Air Sejuk'."}</p>
              <div class="eq-box">${acidObj.form}(ce) + ${alcObj.form}(ce) —(H₂SO₄ pekat, Δ)→ ${esterForm}(ce) + H₂O(ce)</div>
              <p style="font-size:0.8rem;color:#cbd5e1;"><strong>💡 Sebab Saintifik (KSSM Bab 2.3):</strong> (1) <strong>H₂SO₄ pekat</strong> berfungsi sebagai <strong>mangkin</strong> (mempercepat kadar tindak balas) dan agen pendehidratan. (2) Campuran dituang ke dalam <strong>air sejuk</strong> supaya lebihan asid &amp; alkohol melarut dalam air sementara <strong>ester tulen yang tak larut &amp; kurang tumpat terapung</strong> dan bau manisnya mudah dikesan. (3) Nama ester = <em>[Alkil drp Alkohol] [Alkanoat drp Asid]</em>.</p>
            </div>
          </div>
        `;
      }

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-olt="petro" class="btn btn-sm ${tab === "petro" ? "btn-lime" : "btn-dark"} ol-t" type="button">🛢️ Akt 2A: Petroleum</button>
            <button data-olt="2a" class="btn btn-sm ${tab === "2a" ? "btn-lime" : "btn-dark"} ol-t" type="button">🔥 Eksp 2A: Alkana vs Alkena</button>
            <button data-olt="2b" class="btn btn-sm ${tab === "2b" ? "btn-lime" : "btn-dark"} ol-t" type="button">🧫 Akt 2B: Penapaian</button>
            <button data-olt="2c" class="btn btn-sm ${tab === "2c" ? "btn-lime" : "btn-dark"} ol-t" type="button">⚗️ Akt 2C: Etanol</button>
            <button data-olt="2d" class="btn btn-sm ${tab === "2d" ? "btn-lime" : "btn-dark"} ol-t" type="button">🧪 Akt 2D: Asid Etanoik</button>
            <button data-olt="2e" class="btn btn-sm ${tab === "2e" ? "btn-lime" : "btn-dark"} ol-t" type="button">🍓 Akt 2E: Pengesteran</button>
          </div>
          ${bodyHtml}
        </div>
      `;

      el.querySelectorAll(".ol-t").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.olt; render(); }));
      el.querySelectorAll(".ol-pi").forEach((b) => b.addEventListener("click", () => { petroIdx = +b.dataset.pi; petroBurned = false; render(); }));
      const pb = el.querySelector("#olPetroBurn"); if (pb) pb.addEventListener("click", () => { petroBurned = !petroBurned; render(); });
      el.querySelectorAll(".ol-2a").forEach((b) => b.addEventListener("click", () => { test2a = b.dataset.o2a; run2a = false; render(); }));
      const r2a = el.querySelector("#olRun2a"); if (r2a) r2a.addEventListener("click", () => { run2a = !run2a; render(); });
      el.querySelectorAll(".ol-ft").forEach((b) => b.addEventListener("click", () => { fermTemp = +b.dataset.ft; render(); }));
      el.querySelectorAll(".ol-fs").forEach((b) => b.addEventListener("click", () => { fermStep = +b.dataset.fs; render(); }));
      el.querySelectorAll(".ol-2c").forEach((b) => b.addEventListener("click", () => { test2c = b.dataset.o2c; run2c = false; confirm2c = false; render(); }));
      el.querySelectorAll(".ol-oxa").forEach((b) => b.addEventListener("click", () => { oxAgent = b.dataset.oxa; run2c = false; confirm2c = false; render(); }));
      const r2c = el.querySelector("#olRun2c"); if (r2c) r2c.addEventListener("click", () => { run2c = !run2c; confirm2c = false; render(); });
      const c2c = el.querySelector("#olConf2c"); if (c2c) c2c.addEventListener("click", () => { confirm2c = !confirm2c; render(); });
      el.querySelectorAll(".ol-2d").forEach((b) => b.addEventListener("click", () => { test2d = b.dataset.o2d; run2d = false; render(); }));
      const r2d = el.querySelector("#olRun2d"); if (r2d) r2d.addEventListener("click", () => { run2d = !run2d; render(); });
      el.querySelectorAll(".ol-ea").forEach((b) => b.addEventListener("click", () => { estAlc = b.dataset.ea; estDone = false; render(); }));
      el.querySelectorAll(".ol-ec").forEach((b) => b.addEventListener("click", () => { estAcid = b.dataset.ec; estDone = false; render(); }));
      const ecBtn = el.querySelector("#olEstCat"); if (ecBtn) ecBtn.addEventListener("click", () => { estCat = !estCat; estDone = false; render(); });
      const erBtn = el.querySelector("#olEstRun"); if (erBtn) erBtn.addEventListener("click", () => { estDone = !estDone; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (AB) T5 B3 (SP 11.1–11.3): MAKMAL 5 EKSPERIMEN TERMOKIMIA, RAJAH ARAS TENAGA & NILAI BAHAN API
     ------------------------------------------------------------------------ */
  function mountThermoSim(el, amaliObj) {
    const spMap = { "11.1.1": "3a", "11.2.1": "3b", "11.2.2": "3c", "11.2.3": "e3a", "11.2.4": "e3b", "11.3.1": "fuel" };
    let tab = (amaliObj && spMap[amaliObj.spCode]) || "e3a";
    let pick = 0;
    let mixed = true;
    let volMult = 1; // 1x vs 2x untuk tunjuk konsep KBAT Δθ & ΔH kekal malar
    let calcSign = -1;

    const EXP_DATA = {
      "3a": {
        label: "Akt 3A: Ekso vs Endo",
        items: [
          { name: "NaOH + 20 cm³ Air", t1: 27.0, t2: 34.5, react: "NaOH(p) + Air", prod: "Na⁺(ak) + OH⁻(ak)", type: "EKSOTERMIK (Haba dibebaskan)", info: "Suhu meningkat +7.5 °C; dinding tabung uji berasa PANAS.", why: "Tenaga haba dibebaskan ke persekitaran kerana jumlah tenaga yang dibebaskan semasa penghidratan ion lebih besar daripada tenaga yang diserap untuk memecahkan kekisi ion NaOH." },
          { name: "CaCl₂ kontang + Air", t1: 27.0, t2: 33.0, react: "CaCl₂(p) + Air", prod: "Ca²⁺(ak) + 2Cl⁻(ak)", type: "EKSOTERMIK (Haba dibebaskan)", info: "Suhu meningkat +6.0 °C; dinding tabung uji berasa PANAS.", why: "Tindak balas eksotermik membebaskan haba ke larutan menyebabkan tenaga kinetik molekul air meningkat dan bacaan termometer naik (aplikasi: pek panas segera)." },
          { name: "NH₄NO₃ + 20 cm³ Air", t1: 27.0, t2: 21.5, react: "NH₄NO₃(p) + Air", prod: "NH₄⁺(ak) + NO₃⁻(ak)", type: "ENDOTERMIK (Haba diserap)", info: "Suhu menurun −5.5 °C; dinding tabung uji berasa SEJUK.", why: "Tenaga haba diserap daripada persekitaran (air) kerana tenaga yang diserap untuk memecahkan kekisi ion NH₄NO₃ lebih besar daripada haba penghidratan yang dibebaskan (aplikasi: pek sejuk segera sukan)." },
          { name: "Na₂S₂O₃ + 20 cm³ Air", t1: 27.0, t2: 23.0, react: "Na₂S₂O₃(p) + Air", prod: "2Na⁺(ak) + S₂O₃²⁻(ak)", type: "ENDOTERMIK (Haba diserap)", info: "Suhu menurun −4.0 °C; bekas berasa SEJUK.", why: "Proses pelarutan menyerap tenaga haba daripada larutan persekitaran sehingga suhu larutan menurun." }
        ]
      },
      "3b": {
        label: "Akt 3B: Pemendakan",
        items: [
          { name: "AgNO₃ + NaCl (0.5 M)", t1: 27.0, t2: 30.5, m: 50, n: 0.0125, sign: -1, react: "Ag⁺(ak) + Cl⁻(ak)", prod: "AgCl(p) putih", eq: "Ag⁺(ak) + Cl⁻(ak) → AgCl(p)", why: "Haba pemendakan ialah perubahan haba apabila <strong>1 mol mendakan terbentuk</strong> daripada ion-ionnya dalam larutan akueus. Pembentukan ikatan ion dalam mendakan putih AgCl membebaskan haba (ΔH negatif). <em>Konsep KBAT:</em> Cuba tukar isi padu kepada 2× (50+50 cm³) — Q berganda 2× dan n berganda 2×, maka <strong>perubahan suhu Δθ dan ΔH KEKAL SAMA</strong>!" },
          { name: "Mg(NO₃)₂ + Na₂CO₃ (1.0 M)", t1: 27.5, t2: 25.0, m: 50, n: 0.025, sign: 1, react: "Mg²⁺(ak) + CO₃²⁻(ak)", prod: "MgCO₃(p) putih", eq: "Mg²⁺(ak) + CO₃²⁻(ak) → MgCO₃(p)", why: "Pemendakan magnesium karbonat (MgCO₃) ialah contoh tindak balas pemendakan <strong>endotermik (ΔH positif)</strong> dalam Buku Teks KSSM — tenaga haba diserap daripada larutan untuk memutuskan tarikan antara ion dengan molekul air sebelum mendakan terbentuk." }
        ]
      },
      "3c": {
        label: "Akt 3C: Penyesaran",
        items: [
          { name: "CuSO₄ + Serbuk Mg", t1: 27.0, t2: 43.0, m: 50, n: 0.01, sign: -1, react: "Mg(p) + Cu²⁺(ak)", prod: "Mg²⁺(ak) + Cu(p)", eq: "Mg(p) + Cu²⁺(ak) → Mg²⁺(ak) + Cu(p)", why: "Mg mempunyai nilai E° jauh lebih negatif (−2.38 V) berbanding Cu (+0.34 V). <strong>Semakin jauh jarak kedudukan logam dalam Siri Keupayaan Elektrod Piawai (semakin besar beza nilai E°), semakin banyak haba penyesaran dibebaskan!</strong> Serbuk Mg berlebihan digunakan supaya semua ion Cu²⁺ disesarkan lengkap." },
          { name: "CuSO₄ + Serbuk Zn", t1: 27.0, t2: 37.0, m: 50, n: 0.01, sign: -1, react: "Zn(p) + Cu²⁺(ak)", prod: "Zn²⁺(ak) + Cu(p)", eq: "Zn(p) + Cu²⁺(ak) → Zn²⁺(ak) + Cu(p)", why: "Beza nilai E° antara Zn (−0.76 V) dan Cu (+0.34 V) lebih kecil daripada Mg–Cu, maka haba penyesaran Zn (−210 kJ mol⁻¹) kurang negatif berbanding Mg (−336 kJ mol⁻¹). Cawan polistirena digunakan untuk mengurangkan kehilangan haba ke persekitaran." },
          { name: "CuSO₄ + Serbuk Fe", t1: 27.0, t2: 34.2, m: 50, n: 0.01, sign: -1, react: "Fe(p) + Cu²⁺(ak)", prod: "Fe²⁺(ak) + Cu(p)", eq: "Fe(p) + Cu²⁺(ak) → Fe²⁺(ak) + Cu(p)", why: "Ferum (E° = −0.44 V) paling dekat dengan Cu (+0.34 V) antara ketiga-tiga logam ini → kenaikan suhu paling kecil dan nilai ΔH penyesaran (−151.2 kJ mol⁻¹) paling rendah." }
        ]
      },
      e3a: {
        label: "Eksp 3A: Peneutralan",
        items: [
          { name: "HCl + NaOH (Kuat + Kuat)", t1: 27.0, t2: 33.8, m: 100, n: 0.05, sign: -1, react: "H⁺(ak) + OH⁻(ak)", prod: "H₂O(ce)", eq: "HCl(ak) + NaOH(ak) → NaCl(ak) + H₂O(ce)", why: "<strong>Sebab ΔH tertinggi (~ −57.3 kJ mol⁻¹):</strong> Kedua-dua asid kuat (HCl) dan alkali kuat (NaOH) <strong>mengion LENGKAP</strong> dalam air. Tiada haba diperlukan untuk mengionkan molekul, maka semua haba yang dibebaskan hasil pembentukan 1 mol air (H⁺ + OH⁻ → H₂O) dikesan sepenuhnya." },
          { name: "CH₃COOH + NaOH (Lemah + Kuat)", t1: 26.8, t2: 33.4, m: 100, n: 0.05, sign: -1, react: "CH₃COOH(ak) + NaOH(ak)", prod: "CH₃COONa(ak) + H₂O(ce)", eq: "CH₃COOH(ak) + NaOH(ak) → CH₃COONa(ak) + H₂O(ce)", why: "<strong>Sebab ΔH kurang negatif (~ −55.4 kJ mol⁻¹):</strong> Asid etanoik ialah <strong>asid lemah yang hanya mengion SEPARA</strong> dalam air. Sebahagian tenaga haba yang dibebaskan semasa peneutralan <strong>diserap semula</strong> untuk mengionkan molekul CH₃COOH yang belum mengion secara lengkap!" },
          { name: "HCl + NH₃ (Kuat + Lemah)", t1: 27.0, t2: 33.2, m: 100, n: 0.05, sign: -1, react: "HCl(ak) + NH₃(ak)", prod: "NH₄Cl(ak)", eq: "HCl(ak) + NH₃(ak) → NH₄Cl(ak)", why: "<strong>Sebab ΔH kurang negatif (~ −52.1 kJ mol⁻¹):</strong> Larutan ammonia ialah <strong>alkali lemah yang mengion separa</strong> dalam air. Sebahagian haba peneutralan diserap semula untuk mengionkan molekul NH₃ secara lengkap membentuk ion OH⁻." },
          { name: "CH₃COOH + NH₃ (Lemah + Lemah)", t1: 27.0, t2: 33.0, m: 100, n: 0.05, sign: -1, react: "CH₃COOH(ak) + NH₃(ak)", prod: "CH₃COONH₄(ak)", eq: "CH₃COOH(ak) + NH₃(ak) → CH₃COONH₄(ak)", why: "<strong>Sebab ΔH paling rendah (~ −50.4 kJ mol⁻¹):</strong> Kedua-dua asid dan alkali adalah <strong>lemah</strong> (mengion separa). Lebih banyak haba peneutralan diserap semula untuk mengionkan kedua-dua molekul CH₃COOH dan NH₃." },
          { name: "H₂SO₄ + NaOH (Diprotik Kuat)", t1: 27.0, t2: 40.6, m: 100, n: 0.10, sign: -1, react: "2H⁺(ak) + 2OH⁻(ak)", prod: "2H₂O(ce)", eq: "H₂SO₄(ak) + 2NaOH(ak) → Na₂SO₄(ak) + 2H₂O(ce)", why: "<strong>Konsep KBAT Diprotik:</strong> 50 cm³ H₂SO₄ 1.0 M + 50 cm³ NaOH 2.0 M menghasilkan <strong>2× bilangan mol ion H⁺ &amp; OH⁻ (0.10 mol)</strong> berbanding 50 cm³ HCl 1.0 M + 50 cm³ NaOH 1.0 M (0.05 mol) → 2× mol air terbentuk → kenaikan suhu Δθ berganda (13.6 °C), TETAPI <strong>Haba Peneutralan ΔH per 1 mol air KEKAL −57.1 kJ mol⁻¹</strong>!" }
        ]
      },
      e3b: {
        label: "Eksp 3B: Pembakaran",
        items: [
          { name: "Metanol, CH₃OH (1C)", t1: 27.0, t2: 57.0, m: 200, n: 0.0353, sign: -1, cNum: 1, theory: -726, react: "CH₃OH + 3/2 O₂", prod: "CO₂ + 2H₂O", eq: "CH₃OH(ce) + 3/2 O₂(g) → CO₂(g) + 2H₂O(ce)", why: "Metanol (n = 1) membebaskan haba pembakaran terendah antara 4 alkohol. Perhatikan nilai eksperimen (−714 kJ mol⁻¹) lebih kecil sedikit daripada nilai teori (−726 kJ mol⁻¹) kerana kehilangan haba ke persekitaran, penyerapan haba oleh bekas kuprum dan penyejatan alkohol." },
          { name: "Etanol, C₂H₅OH (2C)", t1: 27.0, t2: 57.0, m: 200, n: 0.0185, sign: -1, cNum: 2, theory: -1376, react: "C₂H₅OH + 3O₂", prod: "2CO₂ + 3H₂O", eq: "C₂H₅OH(ce) + 3O₂(g) → 2CO₂(g) + 3H₂O(ce)", why: "Pertambahan 1 kumpulan −CH₂− daripada metanol ke etanol meningkatkan bilangan molekul CO₂ & H₂O yang terbentuk → lebih banyak ikatan terbentuk → kira-kira +650 kJ mol⁻¹ lebih banyak haba dibebaskan!" },
          { name: "Propan-1-ol, C₃H₇OH (3C)", t1: 27.5, t2: 57.5, m: 200, n: 0.0125, sign: -1, cNum: 3, theory: -2021, react: "C₃H₇OH + 9/2 O₂", prod: "3CO₂ + 4H₂O", eq: "C₃H₇OH(ce) + 9/2 O₂(g) → 3CO₂(g) + 4H₂O(ce)", why: "Semakin banyak atom karbon per molekul alkohol, semakin besar jisim molar dan semakin banyak molekul CO₂ dan H₂O terbentuk semasa pembakaran lengkap → haba pembakaran meningkat secara sekata (linear)." },
          { name: "Butan-1-ol, C₄H₉OH (4C)", t1: 27.5, t2: 57.5, m: 200, n: 0.0095, sign: -1, cNum: 4, theory: -2676, react: "C₄H₉OH + 6O₂", prod: "4CO₂ + 5H₂O", eq: "C₄H₉OH(ce) + 6O₂(g) → 4CO₂(g) + 5H₂O(ce)", why: "Butan-1-ol membebaskan haba pembakaran tertinggi (~ −2653 kJ mol⁻¹) kerana menghasilkan paling banyak CO₂ (4 mol) dan H₂O (5 mol). <em>Langkah kurangkan ralat:</em> Gunakan penghadang angin, elakkan kasa dawai, kacau air berterusan & timbang pelita serta-merta selepas api dipadamkan." }
        ]
      }
    };

    const FUELS = [
      { name: "Hidrogen (H₂)", fv: 143, note: "Tertinggi! Pembakaran bersih hanya hasilkan air (H₂O), tetapi kos tinggi & sukar disimpan (gas mudah meletup)." },
      { name: "Gas Asli / Metana (CH₄)", fv: 55, note: "Tinggi & lebih bersih daripada arang batu; digunakan dalam dapur gas & loji janakuasa." },
      { name: "Petrol (Oktana)", fv: 48, note: "Ketumpatan tenaga tinggi & mudah diangkut (cecair), tetapi sumber tidak boleh baharu & hasilkan CO₂/CO." },
      { name: "Etanol (C₂H₅OH)", fv: 30, note: "Bahan api bio boleh baharu (daripada penapaian tebu/jagung), nyalaan bersih tanpa jelaga." },
      { name: "Arang Batu", fv: 30, note: "Murah dan mudah didapati, tetapi menghasilkan banyak jelaga, CO₂ dan SO₂ (hujan asid)." },
      { name: "Kayu", fv: 20, note: "Nilai bahan api terendah & banyak asap, namun sumber boleh baharu." }
    ];

    function renderEnergySvg(isExo, reactTxt, prodTxt, dhTxt) {
      const rY = isExo ? 44 : 112;
      const pY = isExo ? 112 : 44;
      const col = isExo ? "#fb7185" : "#38bdf8";
      return `
        <svg viewBox="0 0 240 156" style="width:100%;max-width:240px;background:#020617;border-radius:10px;border:1px solid #1e293b;">
          <line x1="28" y1="14" x2="28" y2="142" stroke="#94a3b8" stroke-width="2"/>
          <polygon points="28,10 24,18 32,18" fill="#94a3b8"/>
          <text x="16" y="78" text-anchor="middle" fill="#cbd5e1" font-size="9" font-weight="700" transform="rotate(-90 16 78)">Tenaga</text>
          <!-- Aras Bahan & garis sambungan putus -->
          <line x1="42" y1="${rY}" x2="122" y2="${rY}" stroke="#fde047" stroke-width="2.8"/>
          <line x1="122" y1="${rY}" x2="146" y2="${rY}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
          <text x="82" y="${rY - 7}" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="700">${reactTxt}</text>
          <!-- Aras Hasil -->
          <line x1="126" y1="${pY}" x2="224" y2="${pY}" stroke="#34d399" stroke-width="2.8"/>
          <text x="175" y="${pY + (isExo ? 14 : -7)}" text-anchor="middle" fill="#6ee7b7" font-size="8.5" font-weight="700">${prodTxt}</text>
          <!-- Anak Panah ΔH tepat di antara aras bahan dan aras hasil -->
          <line x1="136" y1="${rY + (isExo ? 3 : -3)}" x2="136" y2="${pY + (isExo ? -7 : 7)}" stroke="${col}" stroke-width="2.5"/>
          <polygon points="${isExo ? `136,${pY - 1} 131,${pY - 9} 141,${pY - 9}` : `136,${pY + 1} 131,${pY + 9} 141,${pY + 9}`}" fill="${col}"/>
          <text x="144" y="81" fill="${col}" font-size="8.6" font-weight="800">${dhTxt}</text>
          <text x="130" y="148" text-anchor="middle" fill="#94a3b8" font-size="8">Rajah Aras Tenaga (${isExo ? "Eksotermik" : "Endotermik"})</text>
        </svg>
      `;
    }

    function render() {
      if (tab === "fuel") {
        el.innerHTML = `
          <div class="sim-dark-stage stack-md">
            <div class="btn-row">
              ${Object.keys(EXP_DATA).map((k) => `<button data-tht="${k}" class="btn btn-sm btn-dark th-t" type="button">${EXP_DATA[k].label}</button>`).join("")}
              <button data-tht="fuel" class="btn btn-sm btn-lime th-t" type="button">🔥 SP 11.3: Nilai Bahan Api &amp; Kalkulator</button>
            </div>
            <div class="sim-subpanel stack-sm">
              <strong style="color:#c8ff2e;">Perbandingan Nilai Bahan Api (Fuel Value, kJ g⁻¹ = |ΔH| ÷ Jisim Molar)</strong>
              <p style="font-size:0.82rem;color:#cbd5e1;"><strong>Definisi KSSM (SP 11.3):</strong> Nilai bahan api ialah kuantiti tenaga haba yang dibebaskan apabila <strong>1 gram</strong> bahan api dibakar lengkap dalam oksigen berlebihan.</p>
              <div class="stack-sm">
                ${FUELS.map((f) => `
                  <div style="background:rgba(15,23,42,0.75);padding:0.55rem 0.75rem;border-radius:10px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.83rem;font-weight:700;">
                      <span style="color:#f8fafc;">${f.name}</span>
                      <span style="color:#c8ff2e;font-family:var(--font-mono);">${f.fv} kJ g⁻¹</span>
                    </div>
                    <div style="height:8px;background:#1e293b;border-radius:99px;margin:0.3rem 0;overflow:hidden;">
                      <div style="height:100%;width:${Math.round((f.fv / 143) * 100)}%;background:linear-gradient(90deg,#38bdf8,#c8ff2e);border-radius:99px;"></div>
                    </div>
                    <small style="color:#94a3b8;font-size:0.77rem;">${f.note}</small>
                  </div>
                `).join("")}
              </div>
              <p style="font-size:0.8rem;color:#fde68a;"><strong>💡 4 Faktor Pemilihan Bahan Api:</strong> (1) Nilai bahan api tinggi, (2) Kos &amp; ketersediaan sumber, (3) Kesan terhadap alam sekitar (kurang jelaga/gas rumah hijau), (4) Keselamatan penyimpanan &amp; pengangkutan.</p>
            </div>
            <div class="sim-subpanel stack-sm">
              <strong style="color:#38bdf8;">Kalkulator Termokimia Tersuai (Q = mcθ &amp; ΔH)</strong>
              <div class="grid-4">
                <div><small style="color:#94a3b8;"><strong>Jisim air/larutan, m (g)</strong></small><input id="thM" type="number" value="100" class="input-field" /></div>
                <div><small style="color:#94a3b8;"><strong>Perubahan suhu, θ (°C)</strong></small><input id="thT" type="number" step="0.5" value="6.8" class="input-field" /></div>
                <div><small style="color:#94a3b8;"><strong>Bilangan mol, n (mol)</strong></small><input id="thN" type="number" step="0.01" value="0.05" class="input-field" /></div>
                <div><small style="color:#94a3b8;"><strong>Jenis Tindak Balas</strong></small>
                  <select id="thSign" class="select-field"><option value="-1" ${calcSign === -1 ? "selected" : ""}>Eksotermik (ΔH = −)</option><option value="1" ${calcSign === 1 ? "selected" : ""}>Endotermik (ΔH = +)</option></select>
                </div>
              </div>
              <div id="thOut" class="eq-box"></div>
            </div>
          </div>
        `;
        el.querySelectorAll(".th-t").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.tht; pick = 0; mixed = true; volMult = 1; render(); }));
        const updCalc = () => {
          const m = parseFloat(el.querySelector("#thM").value) || 0;
          const t = parseFloat(el.querySelector("#thT").value) || 0;
          const n = Math.max(0.0001, parseFloat(el.querySelector("#thN").value) || 0.05);
          calcSign = +el.querySelector("#thSign").value;
          const q = m * 4.2 * t;
          const val = q / 1000 / n;
          el.querySelector("#thOut").innerHTML = `Q = mcθ = ${m} × 4.2 × ${t} = ${q.toFixed(1)} J (${(q / 1000).toFixed(3)} kJ)<br/>ΔH = ${calcSign < 0 ? "−" : "+"}(${(q / 1000).toFixed(3)} ÷ ${n}) = <strong>${calcSign < 0 ? "−" : "+"}${val.toFixed(2)} kJ mol⁻¹</strong>`;
        };
        ["#thM", "#thT", "#thN", "#thSign"].forEach((s) => el.querySelector(s).addEventListener("input", updCalc));
        updCalc();
        return;
      }

      const grp = EXP_DATA[tab];
      if (pick >= grp.items.length) pick = 0;
      const cur = grp.items[pick];
      const mult = tab === "3b" ? volMult : 1;
      const curM = cur.m ? cur.m * mult : 0;
      const curN = cur.n ? cur.n * mult : 0;
      const curT = mixed ? cur.t2 : cur.t1;
      const dt = Math.abs(cur.t2 - cur.t1);
      const isExo = cur.t2 >= cur.t1;
      const qJ = curM ? curM * 4.2 * dt : 0;
      const dh = curN ? (cur.sign * (qJ / 1000)) / curN : 0;
      const mercY = Math.max(18, Math.min(96, 100 - (curT - 15) * 1.6));

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            ${Object.keys(EXP_DATA).map((k) => `<button data-tht="${k}" class="btn btn-sm ${k === tab ? "btn-lime" : "btn-dark"} th-t" type="button">${EXP_DATA[k].label}</button>`).join("")}
            <button data-tht="fuel" class="btn btn-sm btn-dark th-t" type="button">🔥 SP 11.3: Nilai Bahan Api &amp; Kalkulator</button>
          </div>
          <div class="btn-row">
            ${grp.items.map((it, i) => `<button data-thp="${i}" class="btn btn-sm ${i === pick ? "btn-pink" : "btn-dark"} th-p" type="button">${it.name}</button>`).join("")}
          </div>
          <div class="btn-row" style="justify-content:center;">
            <button id="thMixBtn" class="btn btn-sm ${mixed ? "btn-brand" : "btn-lime"}" type="button">${mixed ? "🔄 Tetap Semula ke Suhu Awal (T₁)" : (tab === "e3b" ? "🔥 Nyalakan Pelita Alkohol & Rekod T₂" : "🧪 Campurkan Bahan & Rekod Suhu Akhir (T₂)")}</button>
            ${tab === "3b" ? `<button id="thVolBtn" class="btn btn-sm ${volMult === 2 ? "btn-lime" : "btn-dark"}" type="button">🧪 Uji KBAT Isi Padu: ${volMult === 1 ? "1× (25+25 cm³)" : "2× (50+50 cm³) — Lihat Δθ & ΔH!"}</button>` : ""}
          </div>
          <div class="grid-2" style="align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;flex-direction:column;align-items:center;gap:0.35rem;">
              <svg viewBox="0 0 185 156" style="width:185px;height:152px;">
                ${tab === "e3b"
                  ? `<line x1="22" y1="92" x2="22" y2="140" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/>
                     <line x1="162" y1="92" x2="162" y2="140" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/>
                     <text x="162" y="88" text-anchor="end" fill="#94a3b8" font-size="7">Penghadang angin</text>
                     <rect x="52" y="34" width="80" height="54" rx="4" fill="rgba(56,189,248,0.34)" stroke="#d97706" stroke-width="3"/>
                     ${mixed ? `<path d="M92 90 Q81 103 92 114 Q103 103 92 90 Z" fill="#fbbf24"/>` : ""}
                     <rect x="70" y="114" width="44" height="24" rx="5" fill="#475569" stroke="#cbd5e1"/>`
                  : `<path d="M52 40 L62 132 L122 132 L132 40 Z" fill="rgba(226,232,240,0.12)" stroke="#f8fafc" stroke-width="2.5"/>
                     <path d="M${mult === 2 ? 55 : 57} ${mult === 2 ? 58 : 78} L64 130 L120 130 L${mult === 2 ? 129 : 127} ${mult === 2 ? 58 : 78} Z" fill="${!mixed ? "rgba(148,163,184,0.35)" : (isExo ? "rgba(239,68,68,0.45)" : "rgba(56,189,248,0.45)")}"/>
                     <text x="92" y="124" text-anchor="middle" fill="#cbd5e1" font-size="7.5">Cawan Polistirena</text>`}
                ${tab === "e3b"
                  ? `<rect x="89" y="10" width="6" height="64" rx="3" fill="#e2e8f0"/>
                     <rect x="90.5" y="${Math.max(16, Math.min(68, 70 - (curT - 15) * 1.05)).toFixed(1)}" width="3" height="${(74 - Math.max(16, Math.min(68, 70 - (curT - 15) * 1.05))).toFixed(1)}" fill="#ef4444"/>
                     <circle cx="92" cy="74" r="5" fill="#ef4444"/>`
                  : `<rect x="89" y="14" width="6" height="96" rx="3" fill="#e2e8f0"/>
                     <rect x="90.5" y="${mercY}" width="3" height="${110 - mercY}" fill="${isExo ? "#ef4444" : "#38bdf8"}"/>
                     <circle cx="92" cy="110" r="5" fill="${isExo ? "#ef4444" : "#38bdf8"}"/>`}
                <text x="92" y="150" text-anchor="middle" fill="#c8ff2e" font-size="9.5" font-weight="bold">Suhu: ${curT.toFixed(1)} °C ${mixed ? `(${isExo ? "+" : "−"}${dt.toFixed(1)} °C)` : "(Awal)"}</text>
              </svg>
            </div>
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              ${renderEnergySvg(isExo, cur.react, cur.prod, cur.n ? `ΔH = ${dh > 0 ? "+" : ""}${dh.toFixed(1)} kJ mol⁻¹` : (isExo ? "ΔH negatif (−)" : "ΔH positif (+)"))}
            </div>
          </div>

          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
            <div class="readout-row three">
              <div class="readout-card"><span>SUHU AWAL → AKHIR</span><strong>${cur.t1.toFixed(1)} → ${curT.toFixed(1)} °C</strong></div>
              <div class="readout-card"><span>HABA (Q = mcθ)</span><strong style="color:#93c5fd;">${curM && mixed ? `${qJ.toFixed(0)} J (${(qJ / 1000).toFixed(2)} kJ)` : (mixed ? (isExo ? "Dibebaskan" : "Diserap") : "Belum dicampur")}</strong></div>
              <div class="readout-card"><span>${cur.n ? "HABA TINDAK BALAS (ΔH)" : "JENIS TINDAK BALAS"}</span><strong style="color:${isExo ? "#fda4af" : "#38bdf8"};">${cur.n ? (mixed ? `${dh > 0 ? "+" : ""}${dh.toFixed(1)} kJ mol⁻¹` : "Klik Campur") : (isExo ? "Eksotermik (−)" : "Endotermik (+)")}</strong></div>
            </div>
            ${cur.n
              ? `<div class="eq-box"><strong>Langkah Pengiraan:</strong> Q = ${curM} g × 4.2 J g⁻¹ °C⁻¹ × ${dt.toFixed(1)} °C = ${qJ.toFixed(0)} J &nbsp;|&nbsp; n = ${curN} mol &nbsp;|&nbsp; ΔH = ${dh > 0 ? "+" : ""}${dh.toFixed(1)} kJ mol⁻¹<br/><strong>Persamaan Termokimia:</strong> ${cur.eq} &nbsp;&nbsp; ΔH = ${dh > 0 ? "+" : ""}${dh.toFixed(1)} kJ mol⁻¹</div>`
              : `<p><strong style="color:${isExo ? "#fda4af" : "#38bdf8"};">${cur.type}</strong> — ${cur.info}</p>`}
            <div style="padding:0.6rem 0.78rem;border-radius:10px;background:rgba(15,23,42,0.82);border-left:4px solid ${isExo ? "#fb7185" : "#38bdf8"};font-size:0.82rem;color:#e2e8f0;line-height:1.5;">
              <strong style="color:${isExo ? "#fda4af" : "#7dd3fc"};">💡 Penjelasan &amp; Sebab Mengikut Buku Teks KSSM T5:</strong> ${cur.why}
              <div style="margin-top:0.35rem;color:#94a3b8;font-size:0.78rem;"><strong>Asas Ikatan Kimia:</strong> ${isExo ? "Haba dibebaskan semasa pembentukan ikatan hasil &gt; haba diserap semasa pemecahan ikatan bahan → kandungan tenaga hasil lebih rendah daripada bahan (ΔH &lt; 0)." : "Haba diserap semasa pemecahan ikatan bahan &gt; haba dibebaskan semasa pembentukan ikatan hasil → kandungan tenaga hasil lebih tinggi daripada bahan (ΔH &gt; 0)."}</div>
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll(".th-t").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.tht; pick = 0; mixed = true; volMult = 1; render(); }));
      el.querySelectorAll(".th-p").forEach((b) => b.addEventListener("click", () => { pick = +b.dataset.thp; mixed = true; render(); }));
      const mb = el.querySelector("#thMixBtn"); if (mb) mb.addEventListener("click", () => { mixed = !mixed; render(); });
      const vb = el.querySelector("#thVolBtn"); if (vb) vb.addEventListener("click", () => { volMult = volMult === 1 ? 2 : 1; render(); });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (AC) T5 B4 (SP 12.1–12.3): MAKMAL POLIMER, LATEKS (MIKRO), PEMVULKANAN & GETAH SINTETIK
     ------------------------------------------------------------------------ */
  function mountPolymerSim(el, amaliObj) {
    let tab = amaliObj && amaliObj.spCode === "12.1.2" ? "nylon" : amaliObj && amaliObj.spCode === "12.2.2" ? "latex" : "vulc";
    let polyKind = "kondensasi"; // "penambahan" | "kondensasi"
    let addIdx = 0;
    let nylonPulled = false;
    let beaker = "A";
    let latexTime = "5min"; // "0min" | "5min" | "24h"
    let vulc = false;
    let loadState = "0g"; // "0g" | "50g" | "100g" | "removed"
    let synthIdx = 0;

    const ADD_POLYS = [
      { mon: "Etena (CH₂=CH₂)", pol: "Polietena", eq: "n(CH₂=CH₂) → −[CH₂−CH₂]ₙ−", use: "Beg plastik, botol plastik, filem pembungkus", why: "Ikatan ganda dua C=C pada setiap monomer etena terbuka lalu bergabung secara bersiri membentuk rantai panjang tanpa menyingkirkan sebarang molekul sampingan." },
      { mon: "Propena (CH₂=CH−CH₃)", pol: "Polipropena", eq: "n(CH₂=CHCH₃) → −[CH₂−CH(CH₃)]ₙ−", use: "Paip, bateri kereta, tali, bekas makanan tahan haba", why: "Pempolimeran penambahan membuka ikatan C=C propena. Lebih kuat dan tahan haba lebih tinggi daripada polietena." },
      { mon: "Kloroetena (CH₂=CHCl)", pol: "Polikloroetena (PVC)", eq: "n(CH₂=CHCl) → −[CH₂−CHCl]ₙ−", use: "Paip air, penebat wayar elektrik, kulit tiruan", why: "Monomer kloroetena tak tepu bergabung melalui pembukaan C=C; kehadiran atom Cl menjadikan PVC keras, tahan lasak dan penebat elektrik yang baik." },
      { mon: "2-metilbuta-1,3-diena (Isoprena)", pol: "Poliisoprena (Getah Asli)", eq: "n(C₅H₈) → −[CH₂−C(CH₃)=CH−CH₂]ₙ−", use: "Sarung tangan getah, gelang getah, tapak kasut", why: "Polimer semula jadi hasil pempolimeran penambahan monomer isoprena; masih mengandungi ikatan C=C dalam rantai polimer menyebabkan ia mudah teroksida dan boleh divulkankan." }
    ];

    const LATEX = {
      A: {
        title: "Bikar A: 20 cm³ Lateks + 2 cm³ Asid Etanoik (CH₃COOH)",
        state: (t) => t === "0min" ? "Asid baru dititiskan..." : "MENGGUMPAL SERTA-MERTA (Pepejal Putih)!",
        coag: (t) => t !== "0min",
        note: "<strong>Mekanisme KSSM (Eksp 4A):</strong> (1) Asid etanoik mengion menghasilkan <strong>ion H⁺</strong> bercas positif. (2) Ion H⁺ <strong>meneutralkan cas negatif</strong> pada membran protein zarah getah. (3) Zarah getah neutral tidak lagi saling menolak lalu <strong>berlanggar</strong> antara satu sama lain. (4) Membran protein <strong>pecah</strong> → rantai polimer getah keluar dan <strong>berbelit</strong> membentuk gumpalan pepejal."
      },
      B: {
        title: "Bikar B: 20 cm³ Lateks + 2 cm³ Larutan Ammonia (NH₃)",
        state: () => "KEKAL CECAIR (Tidak Menggumpal walaupun 24 jam!)",
        coag: () => false,
        note: "<strong>Mekanisme Pencegahan KSSM (Eksp 4A):</strong> Larutan ammonia mengandungi <strong>ion hidroksida (OH⁻)</strong> yang <strong>meneutralkan ion H⁺</strong> daripada asid laktik yang dihasilkan oleh bakteria udara. Cas negatif pada membran protein kekal → zarah getah terus <strong>saling menolak</strong> → tiada perlanggaran &amp; lateks kekal cecair!"
      },
      C: {
        title: "Bikar C: 20 cm³ Lateks Sahaja (Kawalan)",
        state: (t) => t === "24h" ? "MENGGUMPAL PERLAHAN (Selepas Semalaman)!" : "Masih Cecair (Bakteria mula membiak)",
        coag: (t) => t === "24h",
        note: "<strong>Sebab Penggumpalan Semula Jadi (KSSM):</strong> Apabila lateks terdedah kepada udara, <strong>bakteria</strong> daripada udara masuk dan bertindak ke atas protein/gula dalam lateks menghasilkan <strong>asid laktik</strong> secara perlahan-lahan. Ion H⁺ daripada asid laktik meneutralkan cas negatif membran protein sehingga lateks menggumpal selepas 1–2 hari."
      }
    };

    const SYNTH_RUBBERS = [
      { name: "Neoprena (Polikloroprena)", props: "Tahan haba, tahan pengoksidaan, tahan minyak & tidak mudah terbakar.", uses: "Tali sawat penghantar, hos petrol, baju selam (wetsuit), sarung tangan industri.", why: "Kehadiran atom klorin (Cl) dalam struktur polimer menjadikannya sangat tahan terhadap minyak, pelarut organik dan api berbanding getah asli yang mudah membengkak dalam minyak." },
      { name: "SBR (Getah Stirena-Butadiena)", props: "Sangat tahan lelasan (haus), tahan haba dan cengkaman kuat pada jalan raya.", uses: "Tayar kenderaan bermotor, tapak kasut sukan.", why: "Kopolimer stirena dan butadiena menghasilkan rangkaian keras yang tahan geseran tinggi di permukaan jalan panas — jauh lebih tahan haus daripada getah asli." },
      { name: "Getah Silikon", props: "Tahan suhu ekstrem (−60 °C hingga 250 °C), lengai secara kimia & biokompatibel.", uses: "Implan perubatan, tiub pembedahan, acuan pembakar kek, bahan kedap automotif.", why: "Tulang belakang ikatan silikon-oksigen (Si−O) sangat kuat dan lengai, maka tidak bertindak balas dengan tisu badan manusia atau terurai pada suhu ketuhar tinggi." },
      { name: "Tiokol (Getah Polisulfida)", props: "Sangat tahan terhadap minyak, petrol dan pelarut organik.", uses: "Hos bahan api, pengedap tangki minyak kapal terbang & kenderaan.", why: "Kandungan sulfur yang tinggi dalam rantai polimer menghalang penembusan molekul pelarut organik/minyak ke dalam struktur getah." },
      { name: "Getah Nitril (NBR)", props: "Sangat tahan terhadap minyak, gris dan bahan kimia; bebas protein lateks.", uses: "Sarung tangan makmal & perubatan (bebas alergi), pengedap O-ring minyak.", why: "Kumpulan nitril (−CN) berkutub menghalang penyerapan minyak tak berkutub serta tidak mencetuskan alahan protein seperti getah asli." }
    ];

    function renderLatexSvg(isCoag, isAcid, isAmmonia) {
      return `
        <svg viewBox="0 0 360 152" style="width:100%;height:auto;background:#020617;border-radius:10px;border:1px solid #1e293b;">
          <!-- Kiri: Makro Bikar -->
          <rect x="20" y="34" width="96" height="92" rx="4" fill="none" stroke="#e2e8f0" stroke-width="2"/>
          ${isCoag
            ? `<rect x="22" y="92" width="92" height="32" fill="rgba(226,232,240,0.22)"/>
               <path d="M32 108 Q44 68 68 74 Q94 64 104 106 Q86 118 66 114 Q42 120 32 108 Z" fill="#fef08a" stroke="#eab308" stroke-width="1.8"/>
               <text x="68" y="96" text-anchor="middle" fill="#422006" font-size="8.5" font-weight="800">GUMPALAN</text>`
            : `<rect x="22" y="64" width="92" height="60" fill="rgba(248,250,252,0.85)"/>
               <text x="68" y="98" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="800">CECAIR LATEKS</text>`}
          <text x="68" y="142" text-anchor="middle" fill="#94a3b8" font-size="8.5">Pemerhatian Makro</text>

          <!-- Panah Zoom Mikro -->
          <line x1="122" y1="80" x2="148" y2="80" stroke="#c8ff2e" stroke-width="2" stroke-dasharray="3 2"/>
          <polygon points="154,80 146,75 146,85" fill="#c8ff2e"/>

          <!-- Kanan: Pandangan Mikro Zarah Getah -->
          <rect x="160" y="14" width="186" height="114" rx="10" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" stroke-width="1.5"/>
          ${isCoag ? `
            <!-- Membran pecah + rantai polimer berbelit -->
            <path d="M188 74 Q208 42 232 68 T276 58 T322 76" fill="none" stroke="#fde047" stroke-width="3.2"/>
            <path d="M184 86 Q216 106 244 74 T294 92 T324 64" fill="none" stroke="#fbbf24" stroke-width="3"/>
            <path d="M202 52 Q238 96 270 50 T312 96" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
            <text x="253" y="32" text-anchor="middle" fill="#fda4af" font-size="8.5" font-weight="700">H⁺ neutralkan (−) → Membran pecah!</text>
            <text x="253" y="118" text-anchor="middle" fill="#fde68a" font-size="8">Rantai polimer berbelit &amp; menggumpal</text>
          ` : `
            <!-- 3 Zarah Getah bercas negatif saling menolak -->
            ${[[202, 68], [260, 52], [306, 86]].map(([cx, cy]) => `
              <circle cx="${cx}" cy="${cy}" r="20" fill="rgba(250,204,21,0.18)" stroke="#38bdf8" stroke-width="2"/>
              <path d="M${cx - 10} ${cy - 4} Q${cx} ${cy - 12} ${cx + 8} ${cy} T${cx - 6} ${cy + 8}" fill="none" stroke="#fde047" stroke-width="2"/>
              <text x="${cx - 22}" y="${cy - 10}" fill="#fb7185" font-size="11" font-weight="800">−</text>
              <text x="${cx + 18}" y="${cy - 10}" fill="#fb7185" font-size="11" font-weight="800">−</text>
              <text x="${cx}" y="${cy + 27}" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="800">−</text>
            `).join("")}
            <text x="253" y="28" text-anchor="middle" fill="#6ee7b7" font-size="8.2" font-weight="700">${isAmmonia ? "OH⁻ neutralkan asid → cas (−) kekal!" : "Zarah bercas (−) saling menolak"}</text>
            <text x="253" y="121" text-anchor="middle" fill="#93c5fd" font-size="7.8">${isAcid ? "Ion H⁺ akan menyerang cas (−)" : "Tiada perlanggaran → kekal cecair"}</text>
          `}
          <text x="253" y="142" text-anchor="middle" fill="#38bdf8" font-size="8.5">Pandangan Mikro Zarah Getah</text>
        </svg>
      `;
    }

    function renderVulcSvg(isVulc, load) {
      const L1 = 5.0;
      const curLen = load === "0g" ? L1
        : load === "50g" ? (isVulc ? 6.6 : 8.8)
        : load === "100g" ? (isVulc ? 8.2 : 11.4)
        : (isVulc ? 5.0 : 6.9); // removed
      const pxLen = Math.round(curLen * 9.5);
      const isStretched = load === "50g" || load === "100g";
      const slipShift = !isVulc && (load === "50g" || load === "100g" || load === "removed") ? (load === "removed" ? 18 : 30) : 0;

      return `
        <svg viewBox="0 0 380 176" style="width:100%;height:auto;background:#020617;border-radius:10px;border:1px solid #1e293b;">
          <!-- Kiri: Ujian Regangan Kaki Retort + Pembaris -->
          <line x1="26" y1="16" x2="26" y2="156" stroke="#94a3b8" stroke-width="4"/>
          <line x1="14" y1="156" x2="96" y2="156" stroke="#94a3b8" stroke-width="4"/>
          <line x1="26" y1="22" x2="88" y2="22" stroke="#cbd5e1" stroke-width="3"/>
          <!-- Pembaris cm -->
          <rect x="114" y="22" width="16" height="122" fill="#1e293b" stroke="#64748b"/>
          ${[0, 2, 4, 6, 8, 10, 12].map((cm) => `<line x1="114" y1="${24 + cm * 9.5}" x2="122" y2="${24 + cm * 9.5}" stroke="#cbd5e1" stroke-width="1"/><text x="134" y="${27 + cm * 9.5}" fill="#94a3b8" font-size="7.5">${cm}</text>`).join("")}
          <!-- Jalur Getah -->
          <rect x="74" y="24" width="${isStretched ? 9 : 12}" height="${pxLen}" rx="3" fill="${isVulc ? "#f97316" : "#fde047"}" stroke="#fff" stroke-width="1"/>
          ${isStretched ? `<rect x="66" y="${24 + pxLen}" width="26" height="18" rx="3" fill="#64748b" stroke="#e2e8f0"/><text x="79" y="${36 + pxLen}" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">${load}</text>` : ""}
          <text x="76" y="169" text-anchor="middle" fill="#c8ff2e" font-size="8.5" font-weight="700">Panjang: ${curLen.toFixed(1)} cm (Asal: 5.0 cm)</text>

          <!-- Kanan: Struktur Mikro Rantai Polimer -->
          <defs><clipPath id="vulcMicroClip"><rect x="166" y="34" width="198" height="104" rx="6"/></clipPath></defs>
          <rect x="162" y="14" width="206" height="140" rx="10" fill="rgba(15,23,42,0.9)" stroke="${isVulc ? "#f97316" : "#fde047"}" stroke-width="1.5"/>
          <text x="265" y="30" text-anchor="middle" fill="${isVulc ? "#fb923c" : "#fde68a"}" font-size="8.8" font-weight="700">${isVulc ? "Getah Tervulkan (Ada Rangkai Silang −S−S−)" : "Getah Asli (Tiada Rangkai Silang Sulfur)"}</text>
          <!-- 3 Rantai Poliisoprena seragam (nod gelombang tepat di x=236, 296) -->
          <g clip-path="url(#vulcMicroClip)">
            <path d="M176 58 Q206 48 236 58 T296 58 T356 58" transform="translate(${slipShift}, 0)" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
            <path d="M176 90 Q206 80 236 90 T296 90 T356 90" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
            <path d="M176 122 Q206 112 236 122 T296 122 T356 122" transform="translate(${Math.round(slipShift * 0.6)}, 0)" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
          </g>
          ${isVulc ? `
            <!-- Rangkai silang sulfur -S-S- tepat pada nod gelombang x=236, 296 & puncak/lembah tepat -->
            ${[[206, 53, 85], [266, 63, 95], [326, 53, 85]].map(([sx, y1, y2]) => `
              <line x1="${sx}" y1="${y1}" x2="${sx}" y2="${y2}" stroke="#facc15" stroke-width="2.6"/>
              <circle cx="${sx}" cy="${y1 + 11}" r="5" fill="#eab308"/><text x="${sx}" y="${y1 + 13.5}" text-anchor="middle" fill="#0f172a" font-size="6.5" font-weight="900">S</text>
              <circle cx="${sx}" cy="${y2 - 10}" r="5" fill="#eab308"/><text x="${sx}" y="${y2 - 7.5}" text-anchor="middle" fill="#0f172a" font-size="6.5" font-weight="900">S</text>
            `).join("")}
            ${[[236, 90, 122], [296, 90, 122]].map(([sx, y1, y2]) => `
              <line x1="${sx}" y1="${y1}" x2="${sx}" y2="${y2}" stroke="#facc15" stroke-width="2.6"/>
              <circle cx="${sx}" cy="${y1 + 11}" r="5" fill="#eab308"/><text x="${sx}" y="${y1 + 13.5}" text-anchor="middle" fill="#0f172a" font-size="6.5" font-weight="900">S</text>
              <circle cx="${sx}" cy="${y2 - 10}" r="5" fill="#eab308"/><text x="${sx}" y="${y2 - 7.5}" text-anchor="middle" fill="#0f172a" font-size="6.5" font-weight="900">S</text>
            `).join("")}
            <text x="265" y="145" text-anchor="middle" fill="#4ade80" font-size="8" font-weight="700">${load === "removed" ? "Kembali tepat ke 5.0 cm (Sangat kenyal!)" : "Rangkai silang sulfur halang rantai menggelongsor!"}</text>
          ` : `
            <text x="265" y="145" text-anchor="middle" fill="#fda4af" font-size="8" font-weight="700">${load === "removed" ? "Kekal 6.9 cm (Rantai tergelongsor kekal!)" : isStretched ? "Rantai polimer menggelongsor bebas!" : "Tiada jambatan sulfur antara rantai"}</text>
          `}
        </svg>
      `;
    }

    function render() {
      const lx = LATEX[beaker];
      const ap = ADD_POLYS[addIdx];
      const sr = SYNTH_RUBBERS[synthIdx];
      let bodyHtml = "";

      if (tab === "nylon") {
        bodyHtml = `
          <div class="grid-2">
            <button data-pk="penambahan" class="btn btn-sm ${polyKind === "penambahan" ? "btn-pink" : "btn-dark"} pl-pk" type="button">1. Pempolimeran Penambahan (C=C)</button>
            <button data-pk="kondensasi" class="btn btn-sm ${polyKind === "kondensasi" ? "btn-pink" : "btn-dark"} pl-pk" type="button">2. Pempolimeran Kondensasi (Akt 4A Nilon)</button>
          </div>
          ${polyKind === "penambahan" ? `
            <div class="btn-row">
              ${ADD_POLYS.map((p, i) => `<button data-ai="${i}" class="btn btn-sm ${i === addIdx ? "btn-lime" : "btn-dark"} pl-ai" type="button">${p.pol}</button>`).join("")}
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
              <strong style="color:#c8ff2e;">Monomer: ${ap.mon} → Polimer: ${ap.pol}</strong>
              <div class="eq-box">${ap.eq}</div>
              <p><strong>Kegunaan:</strong> ${ap.use}</p>
              <p style="font-size:0.81rem;color:#cbd5e1;"><strong>💡 Sebab &amp; Ciri Pempolimeran Penambahan (KSSM SP 12.1.2):</strong> ${ap.why} Formula empirik polimer adalah <strong>sama</strong> dengan monomernya kerana tiada atom hilang.</p>
            </div>
          ` : `
            <div class="sim-grid" style="grid-template-columns:0.46fr 1fr;align-items:center;">
              <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
                <svg viewBox="0 0 200 172" style="width:190px;height:164px;">
                  <rect x="48" y="70" width="104" height="82" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
                  <rect x="50" y="110" width="100" height="40" fill="rgba(56,189,248,0.35)"/>
                  <text x="100" y="128" text-anchor="middle" fill="#bae6fd" font-size="7" font-weight="700">Larutan B</text>
                  <text x="100" y="139" text-anchor="middle" fill="#bae6fd" font-size="6.2">(1,6-diaminoheksana+NaOH)</text>
                  <rect x="50" y="78" width="100" height="32" fill="rgba(250,204,21,0.24)"/>
                  <text x="${nylonPulled ? 74 : 100}" y="92" text-anchor="middle" fill="#fde68a" font-size="7" font-weight="700">Larutan A</text>
                  <text x="${nylonPulled ? 126 : 100}" y="${nylonPulled ? 92 : 102}" text-anchor="middle" fill="#fde68a" font-size="6.1">${nylonPulled ? "(Heksana)" : "(Dekanadioil diklorida)"}</text>
                  <line x1="50" y1="110" x2="150" y2="110" stroke="#f8fafc" stroke-width="3.2"/>
                  ${nylonPulled ? '<line x1="100" y1="28" x2="100" y2="110" stroke="#f8fafc" stroke-width="3.8"/><rect x="52" y="20" width="96" height="8" rx="4" fill="#94a3b8"/><text x="100" y="14" text-anchor="middle" fill="#c8ff2e" font-size="8" font-weight="700">Benang Nilon-6,10 digulung!</text>' : '<text x="100" y="56" text-anchor="middle" fill="#94a3b8" font-size="8">Lapisan putih pada sempadan</text>'}
                  <text x="100" y="166" text-anchor="middle" fill="#c8ff2e" font-size="8" font-weight="700">${nylonPulled ? "Pempolimeran berterusan di sempadan!" : "Dua lapisan tak bercampur (Heksana / Air)"}</text>
                </svg>
              </div>
              <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
                <button id="plNylonBtn" class="btn btn-lime btn-sm" type="button">${nylonPulled ? "🔄 Ulang Semula" : "🧵 Sepit & Putar Rod Kaca Tarik Benang Nilon"}</button>
                <p><strong>Aktiviti 4A (Sintesis Nilon):</strong> Larutan A (dekanadioil diklorida dalam heksana — kurang tumpat, di atas) dituang perlahan ke atas Larutan B (1,6-diaminoheksana + NaOH dalam air — di bawah). Filem nilon terbentuk serta-merta pada <strong>sempadan dua lapisan</strong>!</p>
                <p style="font-size:0.8rem;color:#cbd5e1;"><strong>💡 Sebab Saintifik (KSSM SP 12.1.2):</strong> (1) <strong>Pempolimeran kondensasi</strong> melibatkan dua monomer dengan dua kumpulan berfungsi (kumpulan amina −NH₂ &amp; asil klorida −COCl) sambil <strong>menyingkirkan molekul kecil HCl</strong> (atau H₂O bagi Terilena). (2) <strong>Fungsi NaOH</strong> dalam Larutan B ialah <strong>meneutralkan asid hidroklorik (HCl)</strong> yang terhasil supaya pempolimeran berjalan lancar.</p>
              </div>
            </div>
          `}
        `;
      } else if (tab === "latex") {
        const isCoag = lx.coag(latexTime);
        bodyHtml = `
          <div class="grid-3">
            <button data-lb="A" class="btn btn-sm ${beaker === "A" ? "btn-pink" : "btn-dark"} pl-lb" type="button">Bikar A (+ CH₃COOH)</button>
            <button data-lb="B" class="btn btn-sm ${beaker === "B" ? "btn-lime" : "btn-dark"} pl-lb" type="button">Bikar B (+ NH₃)</button>
            <button data-lb="C" class="btn btn-sm ${beaker === "C" ? "btn-brand" : "btn-dark"} pl-lb" type="button">Bikar C (Kawalan)</button>
          </div>
          <div class="btn-row" style="justify-content:center;">
            <button data-lt="0min" class="btn btn-sm ${latexTime === "0min" ? "btn-lime" : "btn-dark"} pl-lt" type="button">⏱️ 0 Minit (Baru Dicampur)</button>
            <button data-lt="5min" class="btn btn-sm ${latexTime === "5min" ? "btn-lime" : "btn-dark"} pl-lt" type="button">⏱️ Selepas 5 Minit</button>
            <button data-lt="24h" class="btn btn-sm ${latexTime === "24h" ? "btn-lime" : "btn-dark"} pl-lt" type="button">🌙 Selepas 24 Jam (Semalaman)</button>
          </div>
          ${renderLatexSvg(isCoag, beaker === "A", beaker === "B")}
          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;border-left:4px solid ${isCoag ? "#fb7185" : "#4ade80"};">
            <strong style="color:${isCoag ? "#fda4af" : "#4ade80"};">${lx.title} → ${lx.state(latexTime)}</strong>
            <p>${lx.note}</p>
          </div>
        `;
      } else if (tab === "vulc") {
        bodyHtml = `
          <div class="btn-row" style="justify-content:space-between;align-items:center;">
            <div class="btn-row">
              <button id="polyNatBtn" class="btn btn-sm ${!vulc ? "btn-pink" : "btn-dark"}" type="button">Getah Asli (Tak Tervulkan)</button>
              <button id="polyVulBtn" class="btn btn-sm ${vulc ? "btn-lime" : "btn-dark"}" type="button">⚡ Getah Tervulkan (Dicelup S₂Cl₂)</button>
            </div>
            <div class="btn-row">
              <button data-ld="0g" class="btn btn-sm ${loadState === "0g" ? "btn-brand" : "btn-dark"} pl-ld" type="button">0 g (L₁)</button>
              <button data-ld="50g" class="btn btn-sm ${loadState === "50g" ? "btn-brand" : "btn-dark"} pl-ld" type="button">+ Pemberat 50 g</button>
              <button data-ld="100g" class="btn btn-sm ${loadState === "100g" ? "btn-brand" : "btn-dark"} pl-ld" type="button">+ Pemberat 100 g</button>
              <button data-ld="removed" class="btn btn-sm ${loadState === "removed" ? "btn-lime" : "btn-dark"} pl-ld" type="button">🔓 Alihkan Pemberat (Ukur L₃)</button>
            </div>
          </div>
          ${renderVulcSvg(vulc, loadState)}
          <div class="sim-subpanel stack-sm" style="font-size:0.83rem;border-left:4px solid ${vulc ? "#f97316" : "#fde047"};">
            <strong style="color:#c8ff2e;">${vulc ? "Mengapa Getah Tervulkan Jauh Lebih Unggul? (Akt 4C & Eksp 4B)" : "Kelemahan Getah Asli Tak Tervulkan"}</strong>
            <p>${vulc
              ? "Semasa dicelup dalam larutan <strong>disulfur diklorida (S₂Cl₂) dalam metilbenzena</strong> (atau dipanaskan dengan sulfur), atom sulfur ditambah pada ikatan ganda dua C=C membentuk <strong>rangkai silang sulfur (−S−S−)</strong> antara rantai polimer poliisoprena. Apabila diregang, rantai <strong>tidak mudah menggelongsor</strong> dan ditarik kembali ke kedudukan asal selepas daya dialihkan!"
              : "Rantai polimer poliisoprena hanya diikat oleh daya van der Waals yang lemah tanpa rangkai silang. Apabila pemberat digantung, rantai mudah <strong>menggelongsor</strong> antara satu sama lain — selepas pemberat dialihkan, getah tidak kembali sepenuhnya kepada panjang asal (kekal melendut)."}</p>
            <div class="grid-2" style="font-size:0.79rem;color:#cbd5e1;">
              <div>• <strong>Lebih kenyal &amp; keras:</strong> Rangkai silang −S−S− menghalang gelongsoran kekal.<br/>• <strong>Tahan haba lebih tinggi:</strong> Lebih banyak tenaga haba diperlukan untuk memecahkan rangkai silang sulfur.</div>
              <div>• <strong>Tahan pengoksidaan (udara/ozon):</strong> Bilangan ikatan ganda dua <strong>C=C berkurang</strong> kerana telah bertindak balas dengan sulfur.<br/>• <strong>Pemvulkanan Alternatif:</strong> Menggunakan peroksida, sinaran gama atau oksida logam (bebas sulfur).</div>
            </div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="btn-row">
            ${SYNTH_RUBBERS.map((s, i) => `<button data-si="${i}" class="btn btn-sm ${i === synthIdx ? "btn-lime" : "btn-dark"} pl-si" type="button">${s.name.split(" ")[0]}</button>`).join("")}
          </div>
          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;border-left:4px solid #38bdf8;">
            <strong style="color:#c8ff2e;">${sr.name}</strong>
            <div class="grid-2">
              <div><strong style="color:#38bdf8;">Sifat Istimewa:</strong><br/>${sr.props}</div>
              <div><strong style="color:#fde68a;">Kegunaan Utama:</strong><br/>${sr.uses}</div>
            </div>
            <p style="font-size:0.81rem;color:#cbd5e1;"><strong>💡 Sebab Dipilih Mengatasi Getah Asli (KSSM SP 12.3):</strong> ${sr.why}</p>
          </div>
          <div class="sim-subpanel" style="font-size:0.8rem;color:#cbd5e1;border-left:4px solid #22c55e;">
            <strong style="color:#4ade80;">🌍 Isu Kelestarian Polimer Sintetik (SP 12.1.3 &amp; 12.3.2):</strong> Polimer sintetik adalah <strong>tidak terbiodegradasi</strong> (mengambil ratusan tahun untuk mereput, menyumbat saliran &amp; membebaskan gas toksik seperti HCl/dioksin jika dibakar terbuka). <strong>Penyelesaian:</strong> Amalan <strong>3R (Reduce, Reuse, Recycle)</strong>, menghasilkan <strong>polimer terbiodegradasi</strong> (seperti PLA daripada kanji jagung) dan proses <strong>pirolisis</strong> (menguraikan plastik tanpa oksigen kepada bahan api).
          </div>
        `;
      }

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-pt="nylon" class="btn btn-sm ${tab === "nylon" ? "btn-lime" : "btn-dark"} pl-t" type="button">🧵 Akt 4A: Pempolimeran &amp; Nilon</button>
            <button data-pt="latex" class="btn btn-sm ${tab === "latex" ? "btn-lime" : "btn-dark"} pl-t" type="button">🥛 Eksp 4A: Penggumpalan Lateks</button>
            <button data-pt="vulc" class="btn btn-sm ${tab === "vulc" ? "btn-lime" : "btn-dark"} pl-t" type="button">⚡ Akt 4C &amp; Eksp 4B: Pemvulkanan</button>
            <button data-pt="synth" class="btn btn-sm ${tab === "synth" ? "btn-lime" : "btn-dark"} pl-t" type="button">🏭 SP 12.3: Getah Sintetik &amp; 3R</button>
          </div>
          ${bodyHtml}
        </div>
      `;

      el.querySelectorAll(".pl-t").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.pt; render(); }));
      el.querySelectorAll(".pl-pk").forEach((b) => b.addEventListener("click", () => { polyKind = b.dataset.pk; render(); }));
      el.querySelectorAll(".pl-ai").forEach((b) => b.addEventListener("click", () => { addIdx = +b.dataset.ai; render(); }));
      const nb = el.querySelector("#plNylonBtn"); if (nb) nb.addEventListener("click", () => { nylonPulled = !nylonPulled; render(); });
      el.querySelectorAll(".pl-lb").forEach((b) => b.addEventListener("click", () => { beaker = b.dataset.lb; render(); }));
      el.querySelectorAll(".pl-lt").forEach((b) => b.addEventListener("click", () => { latexTime = b.dataset.lt; render(); }));
      const pn = el.querySelector("#polyNatBtn"); if (pn) pn.addEventListener("click", () => { vulc = false; loadState = "0g"; render(); });
      const pv = el.querySelector("#polyVulBtn"); if (pv) pv.addEventListener("click", () => { vulc = true; loadState = "0g"; render(); });
      el.querySelectorAll(".pl-ld").forEach((b) => b.addEventListener("click", () => { loadState = b.dataset.ld; render(); }));
      el.querySelectorAll(".pl-si").forEach((b) => b.addEventListener("click", () => { synthIdx = +b.dataset.si; render(); }));
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (AD) T5 B5 (SP 13.1–13.5): MAKMAL SABUN/DETERGEN, MAKANAN/UBAT, MINYAK & NANOTEKNOLOGI
     ------------------------------------------------------------------------ */
  function mountSoapSim(el) {
    let tab = "water"; // "sapon" | "water" | "foodmed" | "oilnano"
    let sapStep = 1; // 1..4
    let cleanStep = 1; // 1..4
    let water = "liat"; // "lembut" | "liat" | "asid"
    let shaken = true;
    let fmMode = "food"; // "food" | "med"
    let fmIdx = 0;
    let hydrogenated = false;
    let nanoIdx = 0;

    const SAP_STEPS = [
      { n: 1, title: "1. Didihkan Minyak Sawit + NaOH Pekat (Saponifikasi)", desc: "10 cm³ minyak sawit + 50 cm³ larutan NaOH 5.0 mol dm⁻³ dididihkan sambil dikacau selama 10 minit.", eq: "Minyak Sawit (Ester) + 3NaOH —(Δ)→ Gliserol + 3 Garam Natrium Asid Lemak (Sabun)", why: "Saponifikasi ialah proses <strong>hidrolisis beralkali</strong> bagi ester (minyak/lemak) untuk menghasilkan gliserol dan sabun (garam natrium/kalium asid lemak)." },
      { n: 2, title: "2. Tambah Air Suling + Pepejal NaCl (Pemendakan Garam)", desc: "50 cm³ air suling dan 3 spatula pepejal natrium klorida (NaCl) ditambah lalu dididihkan lagi 5 minit.", eq: "NaCl(p) mengurangkan keterlarutan sabun → Sabun putih memendak keluar (Salting Out)", why: "<strong>Soalan Popular SPM!</strong> Pepejal <strong>NaCl</strong> ditambah untuk <strong>mengurangkan keterlarutan sabun</strong> dalam air supaya sabun <strong>memendak keluar</strong> daripada campuran untuk mudah dituras." },
      { n: 3, title: "3. Penyejukan, Penurasan & Pembilasan", desc: "Campuran disejukkan, pepejal sabun putih dituras dan dibilas dengan sedikit air suling sejuk.", eq: "Baki turasan = Pepejal Sabun Tulen (bebas lebihan alkali NaOH & garam NaCl)", why: "Pembilasan dengan sedikit air suling menyingkirkan lebihan NaOH (mengakis) dan baki NaCl yang melekat pada permukaan sabun." },
      { n: 4, title: "4. Ujian Pengesahan Sabun", desc: "Pepejal sabun digoncang dengan air dalam tabung uji → menghasilkan buih putih yang banyak & berasa licin seperti sabun.", eq: "RCOONa(p) —(air)→ RCOO⁻(ak) + Na⁺(ak)", why: "Sabun mengion dalam air menghasilkan anion sabun (RCOO⁻) yang menurunkan tegangan permukaan air dan membentuk buih." }
    ];

    const CLEAN_STEPS = [
      { n: 1, label: "1. Pengionan", desc: "Sabun mengion dalam air menghasilkan anion sabun (ekor hidrofobik + kepala hidrofilik). Ini <strong>menurunkan tegangan permukaan air</strong> supaya air membasahi kain sepenuhnya." },
      { n: 2, label: "2. Penyerapan ke Gris", desc: "<strong>Bahagian ekor hidrofobik</strong> (rantai hidrokarbon tak berkutub) larut ke dalam kotoran gris, manakala <strong>bahagian kepala hidrofilik</strong> (ion karboksilat −COO⁻ berkutub) larut dalam air." },
      { n: 3, label: "3. Pengangkatan & Misel", desc: "Semasa kain digosok/dikocak, anion sabun <strong>mengangkat gris</strong> daripada permukaan kain dan memecahkannya kepada titisan kecil yang dikelilingi anion sabun (membentuk <strong>emulsi / misel</strong>)." },
      { n: 4, label: "4. Tolakan Cas & Bilas", desc: "Permukaan luar titisan gris yang dikelilingi kepala bercas negatif (−) <strong>saling menolak</strong> antara satu sama lain → menghalang gris daripada bergabung dan mendap semula pada kain, lalu mudah dibilas air!" }
    ];

    const WATER_CASES = {
      lembut: {
        title: "Air Lembut (Air Suling — Tiada Ion Ca²⁺/Mg²⁺)",
        soapFoam: 52, detFoam: 56, soapScum: false,
        soapStatus: "BERKESAN (Buih banyak, tiada kekat)",
        detStatus: "BERKESAN (Buih sangat banyak)",
        eq: "Tiada tindak balas pemendakan dengan air lembut.",
        why: "Air lembut tidak mengandungi ion kalsium (Ca²⁺) atau ion magnesium (Mg²⁺). Kedua-dua anion sabun (RCOO⁻) dan anion detergen (ROSO₃⁻) bebas sepenuhnya untuk mengemulsikan kotoran gris."
      },
      liat: {
        title: "Air Liat (Mengandungi Ion Ca²⁺ / Mg²⁺ — cth. Air Laut / MgSO₄)",
        soapFoam: 10, detFoam: 54, soapScum: true,
        soapStatus: "TIDAK BERKESAN! Membentuk KEKAT putih tak larut & sedikit buih.",
        detStatus: "KEKAL BERKESAN! Buih banyak & TIADA kekat terbentuk.",
        eq: "Sabun: 2RCOO⁻(ak) + Mg²⁺(ak) → (RCOO)₂Mg(p) [Kekat tak larut]  |  Detergen: 2ROSO₃⁻(ak) + Mg²⁺(ak) → (ROSO₃)₂Mg(ak) [Larut!]",
        why: "<strong>Sebab Utama KSSM (Eksp 5A):</strong> Dalam air liat, anion sabun bertindak balas dengan ion <strong>Ca²⁺ atau Mg²⁺</strong> membentuk garam tak terlarutkan iaitu <strong>kekat (scum)</strong> yang membazirkan sabun dan mengotorkan fabrik. Sebaliknya, garam kalsium/magnesium bagi detergen adalah <strong>larut dalam air</strong> → detergen kekal berkesan!"
      },
      asid: {
        title: "Air Berasid (Mengandungi Kepekatan Ion H⁺ Tinggi)",
        soapFoam: 12, detFoam: 52, soapScum: true,
        soapStatus: "TIDAK BERKESAN! Membentuk mendakan asid lemak (RCOOH) tak larut.",
        detStatus: "KEKAL BERKESAN! Asid alkil sulfonik larut dalam air.",
        eq: "Sabun: RCOO⁻(ak) + H⁺(ak) → RCOOH(p) [Asid lemak tak larut]",
        why: "<strong>Sebab Saintifik:</strong> Anion sabun bertindak balas dengan ion H⁺ dalam air berasid membentuk molekul <strong>asid lemak berantai panjang</strong> yang tidak larut dalam air, melumpuhkan kuasa pencucian sabun. Detergen pula kekal larut dan aktif dalam keadaan berasid!"
      }
    };

    const FOOD_ADD = [
      { name: "Pengawet", ex: "Natrium benzoat (sos), Natrium nitrit (sosej), Gula/Garam pekat", fn: "Menghalang atau melambatkan pertumbuhan bakteria & kulat supaya makanan tahan lebih lama.", why: "Garam/gula pekat mengeluarkan air daripada mikroorganisma secara osmosis; natrium nitrit mengekalkan warna merah daging tetapi pengambilan berlebihan berisiko karsinogenik." },
      { name: "Pengantioksida", ex: "Asid askorbik (Vitamin C), Tokoferol (Vitamin E), BHA/BHT", fn: "Melambatkan pengoksidaan lemak dan minyak dalam makanan (mengelakkan makanan menjadi tengik).", why: "Minyak tak tepu mudah dioksidakan oleh oksigen udara menghasilkan bau tengik; pengantioksida lebih mudah dioksidakan bagi melindungi makanan." },
      { name: "Perisa", ex: "Mononatrium glutamat (MSG), Aspartam, Ester sintetik (etil butanoat)", fn: "Menambahkan atau menggantikan rasa/aroma makanan yang hilang semasa pemprosesan.", why: "Ester sintetik lebih murah & stabil berbanding ekstrak buah asli; aspartam ialah pemanis rendah kalori untuk pesakit diabetes (elak sukrosa)." },
      { name: "Penstabil & Pengemulsi", ex: "Pektin, Agar-agar (penstabil); Lesitin kuning telur, Monogliserida (pengemulsi)", fn: "Mencampurkan dua cecair yang tidak larut campur (minyak & air) menjadi emulsi seragam dan menghalang pemisahan.", why: "Molekul pengemulsi seperti lesitin mempunyai hujung hidrofilik dan hidrofobik (serupa sabun) yang menstabilkan titisan lemak dalam ais krim & mayonis." },
      { name: "Pemekat & Pewarna", ex: "Kanji, Gelatin, Gam akasia (pemekat); Tartrazina, Karamel, Daun pandan (pewarna)", fn: "Memekatkan tekstur makanan (sos/sup) dan menjadikan warna makanan lebih menarik.", why: "Pewarna semula jadi (pandan, kunyit) lebih selamat; pewarna sintetik tertentu (cth. tartrazina) boleh mencetuskan alahan atau hiperaktif pada kanak-kanak sensitif." }
    ];

    const MEDS = [
      { name: "Analgesik (Ubat Tahan Sakit)", ex: "Aspirin, Parasetamol, Kodeina", fn: "Melegakan kesakitan (sakit kepala, demam, sakit otot) tanpa menyebabkan tidak sedar diri.", why: "<strong>Sebab Langkah Berjaga-jaga (KSSM):</strong> Aspirin bersifat <strong>berasid</strong> → boleh menghakis dinding perut (ulser/pendarahan) dan menyebabkan Sindrom Reye pada kanak-kanak! Maka <strong>Parasetamol</strong> (bersifat neutral) diberi kepada kanak-kanak. Kodeina pula boleh menyebabkan ketagihan." },
      { name: "Antimikrob (Antibiotik & Antiseptik)", ex: "Penisilin, Streptomisin (antibiotik); Hidrogen peroksida, Iodin (antiseptik)", fn: "Membunuh atau merencat pembiakan bakteria (antibiotik untuk jangkitan dalaman; antiseptik untuk luka luaran).", why: "<strong>Soalan Popular SPM!</strong> Pesakit <strong>WAJIB menghabiskan semua dos antibiotik</strong> walaupun sudah sembuh supaya semua bakteria dihapuskan sepenuhnya dan mengelakkan bakteria terselamat membina <strong>kerintangan antibiotik</strong>!" },
      { name: "Ubat Psikotik", ex: "Haloperidol, Klorpromazina, Klozapina", fn: "Merawat penyakit mental seperti skizofrenia (mengurangkan halusinasi & delusi).", why: "Bertindak mengubah keseimbangan neurotransmiter (dopamina) dalam otak; mesti diambil di bawah pengawasan ketat doktor kerana boleh menyebabkan kesan sampingan seperti gegaran otot." },
      { name: "Antialergi & Kortikosteroid", ex: "Antihistamin (loratadina); Kortison, Prednisolon (kortikosteroid)", fn: "Antihistamin melegakan alahan/selesema; Kortikosteroid mengurangkan keradangan teruk (asma, artritis).", why: "Histamin dibebaskan badan semasa tindak balas alahan → antihistamin menyekatnya (sesetengahnya menyebabkan mengantuk). Penggunaan steroid berlebihan melemahkan sistem imun." },
      { name: "Ubat Tradisional", ex: "Halia (angin/loya), Lidah buaya/Aloe vera (luka terbakar), Ginseng (tenaga), Asam jawa (batuk)", fn: "Diperoleh terus daripada sumber semula jadi tumbuhan/haiwan tanpa pemprosesan kimia sintetik.", why: "Kesan sampingan umumnya lebih rendah untuk kegunaan ringan, namun dos bahan aktif tidak sekata dan memerlukan kajian klinikal untuk penyakit kronik." }
    ];

    const NANO_TOPICS = [
      { name: "Grafena (Nanobahan Karbon)", desc: "Satu lapisan tunggal atom karbon tersusun dalam kekisi heksagon (ketebalan 1 atom).", why: "<strong>Sebab Sifat Luar Biasa:</strong> Ikatan kovalen C−C yang sangat kuat + elektron ternyahsetempat menjadikannya <strong>sangat kuat (lebih kuat daripada keluli), ringan, lut sinar dan pengkonduksi haba/elektrik terbaik</strong> (aplikasi: skrin sentuh fleksibel, bateri cas pantas, sensor)." },
      { name: "Nanopartikel TiO₂ & ZnO (Krim Pelindung Suria)", desc: "Zarah titanium dioksida (TiO₂) & zink oksida (ZnO) bersaiz nano (1–100 nm).", why: "<strong>Sebab Dipilih:</strong> Pada saiz nano, zarah menyerap dan memantulkan sinaran UV berbahaya dengan lebih cekap (nisbah luas permukaan kepada isi padu sangat besar) sambil kelihatan <strong>lut sinar pada kulit</strong> (tidak meninggalkan kesan putih tebal seperti krim biasa)." },
      { name: "Teknologi Hijau: Elektrokoagulasi Air Sisa", desc: "Rawatan air sisa industri (cth. sisa kilang minyak sawit / pewarna tekstil) menggunakan elektrod logam (Al / Fe).", why: "<strong>Sebab & Mekanisme (SP 13.6):</strong> Apabila arus elektrik dialirkan, anod logam (Al/Fe) mengion membentuk ion Al³⁺/Fe²⁺ yang bertindak sebagai <strong>penggumpal (koagulan)</strong> meneutralkan zarah pencemar → zarah bergumpal menjadi flok dan mudah diasingkan tanpa menambah bahan kimia berbahaya!" }
    ];

    function renderCleaningSvg(step) {
      return `
        <svg viewBox="0 0 360 132" style="width:100%;height:auto;background:#020617;border-radius:10px;border:1px solid #1e293b;">
          <!-- Fabrik / Permukaan Kain -->
          <rect x="16" y="100" width="328" height="20" rx="4" fill="#334155" stroke="#64748b"/>
          <text x="180" y="114" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-weight="700">Permukaan Fabrik / Kain</text>
          ${step === 1 ? `
            <path d="M126 100 Q180 62 234 100 Z" fill="#ca8a04" stroke="#facc15"/>
            <text x="180" y="92" text-anchor="middle" fill="#422006" font-size="8.5" font-weight="800">GRIS</text>
            ${[70, 120, 240, 290].map((x) => `<line x1="${x}" y1="36" x2="${x}" y2="62" stroke="#fde047" stroke-width="2.5"/><circle cx="${x}" cy="34" r="6" fill="#38bdf8"/><text x="${x}" y="37" text-anchor="middle" fill="#0f172a" font-size="8" font-weight="900">−</text>`).join("")}
            <text x="180" y="18" text-anchor="middle" fill="#7dd3fc" font-size="8.5" font-weight="700">Anion sabun mengion → kurangkan tegangan permukaan air</text>
          ` : step === 2 ? `
            <path d="M126 100 Q180 62 234 100 Z" fill="#ca8a04" stroke="#facc15"/>
            <text x="180" y="95" text-anchor="middle" fill="#422006" font-size="8.2" font-weight="800">GRIS</text>
            ${[[-36, 95], [-18, 89], [0, 87], [18, 89], [36, 95]].map(([dx, y]) => {
              const hx = 180 + dx * 1.45, hy = y - 24;
              return `<line x1="${180 + dx}" y1="${y}" x2="${hx}" y2="${hy}" stroke="#fde047" stroke-width="2.4"/><circle cx="${hx}" cy="${hy}" r="5.5" fill="#38bdf8"/><text x="${hx}" y="${hy + 2.5}" text-anchor="middle" fill="#0f172a" font-size="7.5" font-weight="900">−</text>`;
            }).join("")}
            <text x="180" y="18" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="700">Ekor hidrofobik masuk ke gris; kepala hidrofilik (−) dalam air</text>
          ` : step === 3 ? `
            <circle cx="180" cy="60" r="20" fill="#ca8a04" stroke="#facc15"/>
            <text x="180" y="63" text-anchor="middle" fill="#422006" font-size="8" font-weight="800">MISEL</text>
            ${[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = 180 + Math.cos(rad) * 16, y1 = 60 + Math.sin(rad) * 16;
              const x2 = 180 + Math.cos(rad) * 32, y2 = 60 + Math.sin(rad) * 32;
              return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde047" stroke-width="2.2"/><circle cx="${x2}" cy="${y2}" r="4.8" fill="#38bdf8"/><text x="${x2}" y="${y2 + 2.2}" text-anchor="middle" fill="#0f172a" font-size="7" font-weight="900">−</text>`;
            }).join("")}
            <text x="180" y="16" text-anchor="middle" fill="#4ade80" font-size="8.5" font-weight="700">Kocakan mengangkat &amp; mengemulsikan gris menjadi misel!</text>
          ` : `
            ${[118, 242].map((cx) => `
              <circle cx="${cx}" cy="56" r="16" fill="#ca8a04" stroke="#facc15"/>
              ${[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = cx + Math.cos(rad) * 13, y1 = 56 + Math.sin(rad) * 13;
                const x2 = cx + Math.cos(rad) * 26, y2 = 56 + Math.sin(rad) * 26;
                return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde047" stroke-width="2"/><circle cx="${x2}" cy="${y2}" r="4.5" fill="#38bdf8"/><text x="${x2}" y="${y2 + 2}" text-anchor="middle" fill="#0f172a" font-size="6.8" font-weight="900">−</text>`;
              }).join("")}
            `).join("")}
            <text x="180" y="59" text-anchor="middle" fill="#fb7185" font-size="9" font-weight="800">← TOLAK →</text>
            <text x="180" y="16" text-anchor="middle" fill="#c8ff2e" font-size="8.5" font-weight="700">Cas negatif (−) saling menolak → gris tak mendap semula &amp; dibilas!</text>
          `}
        </svg>
      `;
    }

    function render() {
      let bodyHtml = "";
      if (tab === "sapon") {
        const sp = SAP_STEPS[sapStep - 1];
        const cs = CLEAN_STEPS[cleanStep - 1];
        bodyHtml = `
          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
            <strong style="color:#c8ff2e;">A. Penyediaan Sabun di Makmal (Saponifikasi — SP 13.2.2)</strong>
            <div class="grid-4">
              ${SAP_STEPS.map((s) => `<button data-ss="${s.n}" class="btn btn-sm ${sapStep === s.n ? "btn-lime" : "btn-dark"} sp-ss" type="button">Langkah ${s.n}</button>`).join("")}
            </div>
            <strong style="color:#fde68a;">${sp.title}</strong>
            <p>${sp.desc}</p>
            <div class="eq-box">${sp.eq}</div>
            <p style="font-size:0.81rem;color:#cbd5e1;"><strong>💡 Sebab Saintifik:</strong> ${sp.why}</p>
          </div>
          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
            <strong style="color:#38bdf8;">B. Mekanisme Tindakan Pencucian Sabun &amp; Detergen (4 Fasa Visual)</strong>
            <div class="grid-4">
              ${CLEAN_STEPS.map((c) => `<button data-cs="${c.n}" class="btn btn-sm ${cleanStep === c.n ? "btn-pink" : "btn-dark"} sp-cs" type="button">${c.label}</button>`).join("")}
            </div>
            ${renderCleaningSvg(cleanStep)}
            <p style="font-size:0.82rem;color:#e2e8f0;">${cs.desc}</p>
          </div>
        `;
      } else if (tab === "water") {
        const wc = WATER_CASES[water];
        const sFoam = shaken ? wc.soapFoam : 0;
        const dFoam = shaken ? wc.detFoam : 0;
        bodyHtml = `
          <div class="btn-row" style="justify-content:space-between;align-items:center;">
            <div class="btn-row">
              <button data-w="lembut" class="btn btn-sm ${water === "lembut" ? "btn-lime" : "btn-dark"} w-btn" type="button">💧 Air Lembut</button>
              <button data-w="liat" class="btn btn-sm ${water === "liat" ? "btn-pink" : "btn-dark"} w-btn" type="button">🪨 Air Liat (Ca²⁺ / Mg²⁺)</button>
              <button data-w="asid" class="btn btn-sm ${water === "asid" ? "btn-brand" : "btn-dark"} w-btn" type="button">🍋 Air Berasid (H⁺)</button>
            </div>
            <button id="spShakeBtn" class="btn btn-sm ${shaken ? "btn-brand" : "btn-lime"}" type="button">${shaken ? "🔄 Tetap Semula" : "🫧 Goncang Kedua-dua Tabung Uji"}</button>
          </div>
          <div class="sim-grid" style="grid-template-columns:0.46fr 1fr;align-items:center;">
            <div class="sim-subpanel" style="background:#020617;display:flex;justify-content:center;">
              <svg viewBox="0 0 210 162" style="width:205px;">
                <defs>
                  <clipPath id="soapTubeClip1"><path d="M35 22 V114 C35 125 44 133 56 133 C68 133 77 125 77 114 V22 Z"/></clipPath>
                  <clipPath id="soapTubeClip2"><path d="M133 22 V114 C133 125 142 133 154 133 C166 133 175 125 175 114 V22 Z"/></clipPath>
                </defs>
                <!-- Tabung Uji 1: Sabun -->
                <rect x="34" y="76" width="44" height="58" fill="${shaken && wc.soapScum ? "rgba(226,232,240,0.62)" : "rgba(56,189,248,0.34)"}" clip-path="url(#soapTubeClip1)"/>
                ${sFoam > 0 ? `<rect x="34" y="${76 - Math.min(46, Math.round(sFoam * 0.82))}" width="44" height="${Math.min(46, Math.round(sFoam * 0.82))}" rx="4" fill="rgba(248,250,252,0.88)" clip-path="url(#soapTubeClip1)"/>` : ""}
                <path d="M34 22 V114 C34 126 44 134 56 134 C68 134 78 126 78 114 V22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
                ${shaken && wc.soapScum ? `<circle cx="48" cy="96" r="3" fill="#fff"/><circle cx="62" cy="108" r="3.5" fill="#fff"/><circle cx="54" cy="118" r="3" fill="#fff"/><text x="56" y="106" text-anchor="middle" fill="#be123c" font-size="${water === "asid" ? "6.2" : "7.5"}" font-weight="900">${water === "asid" ? "RCOOH(p)" : "KEKAT!"}</text>` : ""}
                <text x="56" y="150" text-anchor="middle" fill="#fde68a" font-size="9" font-weight="700">Sabun</text>

                <!-- Tabung Uji 2: Detergen -->
                <rect x="132" y="76" width="44" height="58" fill="rgba(56,189,248,0.34)" clip-path="url(#soapTubeClip2)"/>
                ${dFoam > 0 ? `<rect x="132" y="${76 - Math.min(46, Math.round(dFoam * 0.82))}" width="44" height="${Math.min(46, Math.round(dFoam * 0.82))}" rx="4" fill="rgba(248,250,252,0.92)" clip-path="url(#soapTubeClip2)"/>` : ""}
                <path d="M132 22 V114 C132 126 142 134 154 134 C166 134 176 126 176 114 V22" fill="none" stroke="#e2e8f0" stroke-width="2"/>
                <text x="154" y="150" text-anchor="middle" fill="#c8ff2e" font-size="9" font-weight="700">Detergen</text>
              </svg>
            </div>
            <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
              <strong style="color:#c8ff2e;">${wc.title}</strong>
              <div class="grid-2">
                <div style="padding:0.55rem;border-radius:10px;background:rgba(15,23,42,0.75);border:1px solid ${wc.soapScum ? "#fb7185" : "#22c55e"};">
                  <strong style="color:#fbbf24;">Sabun (RCOO⁻Na⁺)</strong><br/>${shaken ? wc.soapStatus : "Klik 'Goncang' untuk menguji."}
                </div>
                <div style="padding:0.55rem;border-radius:10px;background:rgba(15,23,42,0.75);border:1px solid #22c55e;">
                  <strong style="color:#4ade80;">Detergen (ROSO₃⁻Na⁺)</strong><br/>${shaken ? wc.detStatus : "Klik 'Goncang' untuk menguji."}
                </div>
              </div>
              <div class="eq-box">${wc.eq}</div>
              <p style="font-size:0.81rem;color:#cbd5e1;">${wc.why}</p>
              <p style="font-size:0.78rem;color:#94a3b8;"><strong>Bahan Tambah Detergen KSSM:</strong> <em>Enzim biologi</em> (menyingkir kotoran protein/darah), <em>Agen pemutih</em> (natrium perborat), <em>Pencerah optik</em> (kain tampak lebih putih), <em>Pelembut air</em> (natrium tripolifosfat menyingkir Ca²⁺/Mg²⁺).</p>
            </div>
          </div>
        `;
      } else if (tab === "foodmed") {
        const list = fmMode === "food" ? FOOD_ADD : MEDS;
        if (fmIdx >= list.length) fmIdx = 0;
        const cur = list[fmIdx];
        bodyHtml = `
          <div class="grid-2">
            <button data-fmm="food" class="btn btn-sm ${fmMode === "food" ? "btn-lime" : "btn-dark"} sp-fmm" type="button">🍔 SP 13.3: Bahan Tambah Makanan</button>
            <button data-fmm="med" class="btn btn-sm ${fmMode === "med" ? "btn-lime" : "btn-dark"} sp-fmm" type="button">💊 SP 13.4: Ubat-ubatan Moden &amp; Tradisional</button>
          </div>
          <div class="btn-row">
            ${list.map((it, i) => `<button data-fmi="${i}" class="btn btn-sm ${i === fmIdx ? "btn-pink" : "btn-dark"} sp-fmi" type="button">${it.name}</button>`).join("")}
          </div>
          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;border-left:4px solid #c8ff2e;">
            <strong style="color:#c8ff2e;">${cur.name}</strong>
            <p><strong>Contoh Utama KSSM:</strong> ${cur.ex}</p>
            <p><strong>Fungsi:</strong> ${cur.fn}</p>
            <div style="padding:0.55rem 0.75rem;border-radius:10px;background:rgba(15,23,42,0.8);border-left:4px solid #38bdf8;font-size:0.81rem;color:#cbd5e1;">
              ${cur.why}
            </div>
          </div>
        `;
      } else {
        const nt = NANO_TOPICS[nanoIdx];
        bodyHtml = `
          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
              <strong style="color:#c8ff2e;">A. SP 13.1: Minyak &amp; Lemak — Proses Penghidrogenan (Minyak → Marjerin)</strong>
              <button id="spHydroBtn" class="btn btn-sm ${hydrogenated ? "btn-brand" : "btn-lime"}" type="button">${hydrogenated ? "🔄 Kembali ke Minyak Tak Tepu (C=C)" : "⚗️ Tambah H₂ (Mangkin Ni, 180 °C)"}</button>
            </div>
            <svg viewBox="0 0 380 86" style="width:100%;height:auto;background:#020617;border-radius:10px;border:1px solid #1e293b;">
              <text x="190" y="20" text-anchor="middle" fill="${hydrogenated ? "#4ade80" : "#fde68a"}" font-size="9.5" font-weight="800">${hydrogenated ? "LEMAK TEPU / MARJERIN (Pepejal pada suhu bilik)" : "MINYAK SAYURAN TAK TEPU (Cecair pada suhu bilik)"}</text>
              <line x1="70" y1="50" x2="150" y2="50" stroke="#94a3b8" stroke-width="3"/>
              ${hydrogenated
                ? `<line x1="150" y1="50" x2="230" y2="50" stroke="#4ade80" stroke-width="3.5"/>
                   <line x1="150" y1="50" x2="150" y2="70" stroke="#38bdf8" stroke-width="2.5"/><text x="150" y="80" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800">+H</text>
                   <line x1="230" y1="50" x2="230" y2="70" stroke="#38bdf8" stroke-width="2.5"/><text x="230" y="80" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800">+H</text>`
                : `<line x1="150" y1="46" x2="230" y2="46" stroke="#fb7185" stroke-width="3"/><line x1="150" y1="54" x2="230" y2="54" stroke="#fb7185" stroke-width="3"/>
                   <text x="190" y="74" text-anchor="middle" fill="#fda4af" font-size="8.5" font-weight="700">Ikatan Ganda Dua (C=C)</text>`}
              <line x1="230" y1="50" x2="310" y2="50" stroke="#94a3b8" stroke-width="3"/>
              <circle cx="150" cy="50" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="150" y="54" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">C</text>
              <circle cx="230" cy="50" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="230" y="54" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">C</text>
            </svg>
            <p style="font-size:0.81rem;color:#cbd5e1;"><strong>💡 Sebab Perubahan Keadaan Fizik (KSSM SP 13.1):</strong> Apabila gas hidrogen (H₂) ditambah pada <strong>180 °C dengan mangkin Nikel (Ni)</strong>, ikatan ganda dua C=C bertukar kepada ikatan tunggal C−C. <strong>Jisim molekul relatif meningkat</strong> dan rantai tersusun lebih rapat → <strong>daya tarikan van der Waals menjadi lebih kuat</strong> → takat lebur meningkat sehingga minyak cecair bertukar menjadi marjerin pepejal!</p>
          </div>
          <div class="sim-subpanel stack-sm" style="font-size:0.84rem;border-left:4px solid #38bdf8;">
            <strong style="color:#38bdf8;">B. SP 13.5 &amp; 13.6: Aplikasi Nanoteknologi &amp; Teknologi Hijau</strong>
            <div class="btn-row">
              ${NANO_TOPICS.map((n, i) => `<button data-ni="${i}" class="btn btn-sm ${i === nanoIdx ? "btn-lime" : "btn-dark"} sp-ni" type="button">${n.name.split(" (")[0]}</button>`).join("")}
            </div>
            <strong style="color:#fde68a;">${nt.name}</strong>
            <p>${nt.desc}</p>
            <p style="font-size:0.81rem;color:#cbd5e1;">${nt.why}</p>
          </div>
        `;
      }

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row">
            <button data-spt="sapon" class="btn btn-sm ${tab === "sapon" ? "btn-lime" : "btn-dark"} sp-t" type="button">🧼 Saponifikasi &amp; Misel</button>
            <button data-spt="water" class="btn btn-sm ${tab === "water" ? "btn-lime" : "btn-dark"} sp-t" type="button">💧 Eksp 5A: Sabun vs Detergen</button>
            <button data-spt="foodmed" class="btn btn-sm ${tab === "foodmed" ? "btn-lime" : "btn-dark"} sp-t" type="button">🍔💊 Makanan &amp; Ubat</button>
            <button data-spt="oilnano" class="btn btn-sm ${tab === "oilnano" ? "btn-lime" : "btn-dark"} sp-t" type="button">🥗🔬 Minyak &amp; Nanoteknologi</button>
          </div>
          ${bodyHtml}
        </div>
      `;

      el.querySelectorAll(".sp-t").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.spt; render(); }));
      el.querySelectorAll(".sp-ss").forEach((b) => b.addEventListener("click", () => { sapStep = +b.dataset.ss; render(); }));
      el.querySelectorAll(".sp-cs").forEach((b) => b.addEventListener("click", () => { cleanStep = +b.dataset.cs; render(); }));
      el.querySelectorAll(".w-btn").forEach((b) => b.addEventListener("click", () => { water = b.dataset.w; shaken = true; render(); }));
      const sb = el.querySelector("#spShakeBtn"); if (sb) sb.addEventListener("click", () => { shaken = !shaken; render(); });
      el.querySelectorAll(".sp-fmm").forEach((b) => b.addEventListener("click", () => { fmMode = b.dataset.fmm; fmIdx = 0; render(); }));
      el.querySelectorAll(".sp-fmi").forEach((b) => b.addEventListener("click", () => { fmIdx = +b.dataset.fmi; render(); }));
      const hb = el.querySelector("#spHydroBtn"); if (hb) hb.addEventListener("click", () => { hydrogenated = !hydrogenated; render(); });
      el.querySelectorAll(".sp-ni").forEach((b) => b.addEventListener("click", () => { nanoIdx = +b.dataset.ni; render(); }));
    }
    render();
  }

  /* ------------------------------------------------------------------------
     (AB) T4 B6 & T5 B1: MAKMAL INTERAKTIF PEMBINAAN PERSAMAAN ION (4 LANGKAH + POTONG ION PEMERHATI)
     ------------------------------------------------------------------------ */
  function mountIonicEquationLabSim(el) {
    const REACTIONS = [
      {
        id: "neut_hcl", cat: "Peneutralan§§Neutralisation", title: "HCl + NaOH (Peneutralan / Neutralisation)",
        chemEq: "HCl(ak) + NaOH(ak) → NaCl(ak) + H₂O(ce)",
        lhs: [
          { txt: "H⁺(ak)", spec: false }, { txt: "Cl⁻(ak)", spec: true, pair: "Cl" },
          { txt: "Na⁺(ak)", spec: true, pair: "Na" }, { txt: "OH⁻(ak)", spec: false }
        ],
        rhs: [
          { txt: "Na⁺(ak)", spec: true, pair: "Na" }, { txt: "Cl⁻(ak)", spec: true, pair: "Cl" },
          { txt: "H₂O(ce)", spec: false, intact: "Molekul kovalen cecair (ce) tidak mengion§§Liquid covalent molecule (l) does not ionise" }
        ],
        spectators: ["Na⁺(ak)", "Cl⁻(ak)"],
        finalEq: "H⁺(ak) + OH⁻(ak) → H₂O(ce)",
        chargeCheck: "Kiri: (+1) + (−1) = 0  |  Kanan: 0  ✓ Seimbang!§§Left: (+1) + (−1) = 0  |  Right: 0  ✓ Balanced!",
        why: "HCl, NaOH dan NaCl wujud sebagai larutan akueus (ak) yang mengion lengkap dalam air. Molekul air H₂O(ce) ialah sebatian kovalen neutral maka tidak diceraikan. Ion Na⁺ dan Cl⁻ kekal tidak berubah pada kedua-dua belah (ion pemerhati) lalu dipotong.§§HCl, NaOH and NaCl exist as aqueous solutions (aq) that ionise completely in water. Water molecules H₂O(l) are neutral covalent compounds and are not split. Na⁺ and Cl⁻ ions remain unchanged on both sides (spectator ions) and are cancelled.",
        distractors: ["Na⁺(ak) + Cl⁻(ak) → NaCl(ak)", "H⁺(ak) + OH⁻(ak) → 2H⁺(ak) + O²⁻(ak)", "HCl(ak) + OH⁻(ak) → H₂O(ce) + Cl⁻(ak)"]
      },
      {
        id: "neut_h2so4", cat: "Peneutralan§§Neutralisation", title: "H₂SO₄ + 2KOH (Peneutralan Diprotik / Diprotic Neutralisation)",
        chemEq: "H₂SO₄(ak) + 2KOH(ak) → K₂SO₄(ak) + 2H₂O(ce)",
        lhs: [
          { txt: "2H⁺(ak)", spec: false }, { txt: "SO₄²⁻(ak)", spec: true, pair: "SO4" },
          { txt: "2K⁺(ak)", spec: true, pair: "K" }, { txt: "2OH⁻(ak)", spec: false }
        ],
        rhs: [
          { txt: "2K⁺(ak)", spec: true, pair: "K" }, { txt: "SO₄²⁻(ak)", spec: true, pair: "SO4" },
          { txt: "2H₂O(ce)", spec: false, intact: "Cecair kovalen (ce) tidak diceraikan§§Covalent liquid (l) is not split" }
        ],
        spectators: ["2K⁺(ak)", "SO₄²⁻(ak)"],
        finalEq: "H⁺(ak) + OH⁻(ak) → H₂O(ce)   [diringkaskan daripada / simplified from 2H⁺ + 2OH⁻ → 2H₂O]",
        chargeCheck: "Kiri: (+1) + (−1) = 0  |  Kanan: 0  ✓ Pekali diringkaskan kepada nisbah teringkas!§§Left: (+1) + (−1) = 0  |  Right: 0  ✓ Coefficients simplified to lowest ratio!",
        why: "Selepas memotong ion pemerhati 2K⁺ dan SO₄²⁻, kita mendapat 2H⁺ + 2OH⁻ → 2H₂O. Semua pekali mesti dibahagi 2 kepada nisbah nombor bulat teringkas: H⁺(ak) + OH⁻(ak) → H₂O(ce). Semua peneutralan asid kuat + alkali kuat mempunyai persamaan ion yang SAMA!§§After cancelling spectator ions 2K⁺ and SO₄²⁻, we get 2H⁺ + 2OH⁻ → 2H₂O. All coefficients must be divided by 2 to the simplest whole-number ratio: H⁺(aq) + OH⁻(aq) → H₂O(l). All strong acid + strong alkali neutralisations have the SAME ionic equation!",
        distractors: ["2H⁺(ak) + SO₄²⁻(ak) → H₂SO₄(ak)", "2K⁺(ak) + SO₄²⁻(ak) → K₂SO₄(ak)", "2H⁺(ak) + 2OH⁻(ak) → H₂O(ce)"]
      },
      {
        id: "ppt_agcl", cat: "Pemendakan§§Precipitation", title: "AgNO₃ + NaCl → Mendakan AgCl / AgCl Precipitate",
        chemEq: "AgNO₃(ak) + NaCl(ak) → AgCl(p) + NaNO₃(ak)",
        lhs: [
          { txt: "Ag⁺(ak)", spec: false }, { txt: "NO₃⁻(ak)", spec: true, pair: "NO3" },
          { txt: "Na⁺(ak)", spec: true, pair: "Na" }, { txt: "Cl⁻(ak)", spec: false }
        ],
        rhs: [
          { txt: "AgCl(p)", spec: false, intact: "Garam tak terlarutkan / mendakan putih (p) tidak diceraikan§§Insoluble salt / white precipitate (s) is not split" },
          { txt: "Na⁺(ak)", spec: true, pair: "Na" }, { txt: "NO₃⁻(ak)", spec: true, pair: "NO3" }
        ],
        spectators: ["Na⁺(ak)", "NO₃⁻(ak)"],
        finalEq: "Ag⁺(ak) + Cl⁻(ak) → AgCl(p)",
        chargeCheck: "Kiri: (+1) + (−1) = 0  |  Kanan: 0  ✓ Seimbang!§§Left: (+1) + (−1) = 0  |  Right: 0  ✓ Balanced!",
        why: "Argentum klorida AgCl(p) ialah garam tak terlarutkan (mendakan putih), maka ia kekal ditulis sebagai formula penuh AgCl(p) dan tidak diceraikan kepada ion. Ion Na⁺ dan NO₃⁻ ialah ion pemerhati yang dipotong.§§Silver chloride AgCl(s) is an insoluble salt (white precipitate), so it remains written as the full formula AgCl(s) and is not split into ions. Na⁺ and NO₃⁻ ions are spectator ions that are cancelled.",
        distractors: ["Na⁺(ak) + NO₃⁻(ak) → NaNO₃(ak)", "Ag⁺(ak) + Cl⁻(ak) → Ag⁺Cl⁻(ak)", "AgNO₃(ak) + Cl⁻(ak) → AgCl(p) + NO₃⁻(ak)"]
      },
      {
        id: "ppt_pbi2", cat: "Pemendakan§§Precipitation", title: "Pb(NO₃)₂ + 2KI → Mendakan Kuning PbI₂ / Yellow PbI₂ Precipitate",
        chemEq: "Pb(NO₃)₂(ak) + 2KI(ak) → PbI₂(p) + 2KNO₃(ak)",
        lhs: [
          { txt: "Pb²⁺(ak)", spec: false }, { txt: "2NO₃⁻(ak)", spec: true, pair: "NO3" },
          { txt: "2K⁺(ak)", spec: true, pair: "K" }, { txt: "2I⁻(ak)", spec: false }
        ],
        rhs: [
          { txt: "PbI₂(p)", spec: false, intact: "Mendakan kuning tak terlarutkan (p) kekal utuh§§Insoluble yellow precipitate (s) stays intact" },
          { txt: "2K⁺(ak)", spec: true, pair: "K" }, { txt: "2NO₃⁻(ak)", spec: true, pair: "NO3" }
        ],
        spectators: ["2K⁺(ak)", "2NO₃⁻(ak)"],
        finalEq: "Pb²⁺(ak) + 2I⁻(ak) → PbI₂(p)",
        chargeCheck: "Kiri: (+2) + 2(−1) = 0  |  Kanan: 0  ✓ Seimbang!§§Left: (+2) + 2(−1) = 0  |  Right: 0  ✓ Balanced!",
        why: "Satu ion Pb²⁺ bertindak balas dengan dua ion I⁻ (nisbah 1 : 2 seperti dibuktikan dalam Eksperimen 6.6 Kaedah Perubahan Berterusan) membentuk mendakan kuning PbI₂(p). Ion 2K⁺ dan 2NO₃⁻ ialah ion pemerhati.§§One Pb²⁺ ion reacts with two I⁻ ions (1 : 2 ratio as proven in Experiment 6.6 Continuous Variation Method) to form yellow PbI₂(s) precipitate. 2K⁺ and 2NO₃⁻ ions are spectator ions.",
        distractors: ["Pb²⁺(ak) + I⁻(ak) → PbI₂(p)", "Pb²⁺(ak) + I₂⁻(ak) → PbI₂(p)", "2K⁺(ak) + 2NO₃⁻(ak) → 2KNO₃(p)"]
      },
      {
        id: "ppt_baso4", cat: "Pemendakan§§Precipitation", title: "BaCl₂ + Na₂SO₄ → Mendakan Putih BaSO₄ / White BaSO₄ Precipitate",
        chemEq: "BaCl₂(ak) + Na₂SO₄(ak) → BaSO₄(p) + 2NaCl(ak)",
        lhs: [
          { txt: "Ba²⁺(ak)", spec: false }, { txt: "2Cl⁻(ak)", spec: true, pair: "Cl" },
          { txt: "2Na⁺(ak)", spec: true, pair: "Na" }, { txt: "SO₄²⁻(ak)", spec: false }
        ],
        rhs: [
          { txt: "BaSO₄(p)", spec: false, intact: "Garam tak terlarutkan (p) kekal sebagai formula penuh§§Insoluble salt (s) remains as full formula" },
          { txt: "2Na⁺(ak)", spec: true, pair: "Na" }, { txt: "2Cl⁻(ak)", spec: true, pair: "Cl" }
        ],
        spectators: ["2Na⁺(ak)", "2Cl⁻(ak)"],
        finalEq: "Ba²⁺(ak) + SO₄²⁻(ak) → BaSO₄(p)",
        chargeCheck: "Kiri: (+2) + (−2) = 0  |  Kanan: 0  ✓ Seimbang!§§Left: (+2) + (−2) = 0  |  Right: 0  ✓ Balanced!",
        why: "Barium sulfat BaSO₄(p) ialah garam sulfat tak terlarutkan (mendakan putih). Ion 2Na⁺ dan 2Cl⁻ kekal dalam larutan sebagai ion pemerhati dan dipotong.§§Barium sulphate BaSO₄(s) is an insoluble sulphate salt (white precipitate). 2Na⁺ and 2Cl⁻ ions remain in solution as spectator ions and are cancelled.",
        distractors: ["Ba⁺(ak) + SO₄⁻(ak) → BaSO₄(p)", "2Na⁺(ak) + 2Cl⁻(ak) → 2NaCl(p)", "Ba²⁺(ak) + 2SO₄²⁻(ak) → BaSO₄(p)"]
      },
      {
        id: "ppt_cuoh2", cat: "Pemendakan§§Precipitation", title: "CuSO₄ + 2NaOH → Mendakan Biru Cu(OH)₂ / Blue Cu(OH)₂ Precipitate",
        chemEq: "CuSO₄(ak) + 2NaOH(ak) → Cu(OH)₂(p) + Na₂SO₄(ak)",
        lhs: [
          { txt: "Cu²⁺(ak)", spec: false }, { txt: "SO₄²⁻(ak)", spec: true, pair: "SO4" },
          { txt: "2Na⁺(ak)", spec: true, pair: "Na" }, { txt: "2OH⁻(ak)", spec: false }
        ],
        rhs: [
          { txt: "Cu(OH)₂(p)", spec: false, intact: "Hidroksida logam tak terlarutkan (p)§§Insoluble metal hydroxide (s)" },
          { txt: "2Na⁺(ak)", spec: true, pair: "Na" }, { txt: "SO₄²⁻(ak)", spec: true, pair: "SO4" }
        ],
        spectators: ["2Na⁺(ak)", "SO₄²⁻(ak)"],
        finalEq: "Cu²⁺(ak) + 2OH⁻(ak) → Cu(OH)₂(p)",
        chargeCheck: "Kiri: (+2) + 2(−1) = 0  |  Kanan: 0  ✓ Seimbang!§§Left: (+2) + 2(−1) = 0  |  Right: 0  ✓ Balanced!",
        why: "Inilah persamaan ion bagi ujian kation Cu²⁺ dengan larutan NaOH (Eksp 6.10). Mendakan biru Cu(OH)₂(p) tidak larut dalam air, maka tidak diceraikan.§§This is the ionic equation for the Cu²⁺ cation test with NaOH solution (Exp 6.10). The blue precipitate Cu(OH)₂(s) is insoluble in water, so it is not split.",
        distractors: ["Cu²⁺(ak) + OH⁻(ak) → Cu(OH)₂(p)", "Cu⁺(ak) + 2OH⁻(ak) → Cu(OH)₂(p)", "2Na⁺(ak) + SO₄²⁻(ak) → Na₂SO₄(p)"]
      },
      {
        id: "acid_metal", cat: "Asid + Logam§§Acid + Metal", title: "Zn + 2HCl → ZnCl₂ + H₂",
        chemEq: "Zn(p) + 2HCl(ak) → ZnCl₂(ak) + H₂(g)",
        lhs: [
          { txt: "Zn(p)", spec: false, intact: "Pepejal logam (p) tidak diceraikan§§Solid metal (s) is not split" },
          { txt: "2H⁺(ak)", spec: false }, { txt: "2Cl⁻(ak)", spec: true, pair: "Cl" }
        ],
        rhs: [
          { txt: "Zn²⁺(ak)", spec: false }, { txt: "2Cl⁻(ak)", spec: true, pair: "Cl" },
          { txt: "H₂(g)", spec: false, intact: "Gas molekul kovalen (g) tidak diceraikan§§Covalent gas molecule (g) is not split" }
        ],
        spectators: ["2Cl⁻(ak)"],
        finalEq: "Zn(p) + 2H⁺(ak) → Zn²⁺(ak) + H₂(g)",
        chargeCheck: "Kiri: 0 + 2(+1) = +2  |  Kanan: (+2) + 0 = +2  ✓ Seimbang!§§Left: 0 + 2(+1) = +2  |  Right: (+2) + 0 = +2  ✓ Balanced!",
        why: "Pepejal zink Zn(p) dan gas hidrogen H₂(g) bukan larutan akueus, maka kekal tidak diceraikan. Hanya ion klorida 2Cl⁻(ak) merupakan ion pemerhati. Perhatikan jumlah cas di kiri (+2) sama dengan di kanan (+2)!§§Solid zinc Zn(s) and hydrogen gas H₂(g) are not aqueous solutions, so they remain unsplit. Only chloride ions 2Cl⁻(aq) are spectator ions. Notice total charge on the left (+2) equals the right (+2)!",
        distractors: ["Zn(p) + H⁺(ak) → Zn²⁺(ak) + H₂(g)", "Zn²⁺(ak) + 2Cl⁻(ak) → ZnCl₂(ak)", "Zn(p) + 2H⁺(ak) → Zn⁺(ak) + H₂(g)"]
      },
      {
        id: "acid_carb", cat: "Asid + Karbonat§§Acid + Carbonate", title: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂",
        chemEq: "CaCO₃(p) + 2HCl(ak) → CaCl₂(ak) + H₂O(ce) + CO₂(g)",
        lhs: [
          { txt: "CaCO₃(p)", spec: false, intact: "Pepejal karbonat tak terlarutkan (p) tidak diceraikan§§Insoluble carbonate solid (s) is not split" },
          { txt: "2H⁺(ak)", spec: false }, { txt: "2Cl⁻(ak)", spec: true, pair: "Cl" }
        ],
        rhs: [
          { txt: "Ca²⁺(ak)", spec: false }, { txt: "2Cl⁻(ak)", spec: true, pair: "Cl" },
          { txt: "H₂O(ce)", spec: false, intact: "Cecair (ce) tidak diceraikan§§Liquid (l) is not split" },
          { txt: "CO₂(g)", spec: false, intact: "Gas (g) tidak diceraikan§§Gas (g) is not split" }
        ],
        spectators: ["2Cl⁻(ak)"],
        finalEq: "CaCO₃(p) + 2H⁺(ak) → Ca²⁺(ak) + H₂O(ce) + CO₂(g)",
        chargeCheck: "Kiri: 0 + 2(+1) = +2  |  Kanan: (+2) + 0 + 0 = +2  ✓ Seimbang!§§Left: 0 + 2(+1) = +2  |  Right: (+2) + 0 + 0 = +2  ✓ Balanced!",
        why: "Kalsium karbonat CaCO₃(p) ialah pepejal tak terlarutkan, H₂O(ce) ialah cecair dan CO₂(g) ialah gas — kesemuanya tidak diceraikan. Hanya 2Cl⁻(ak) menjadi ion pemerhati.§§Calcium carbonate CaCO₃(s) is an insoluble solid, H₂O(l) is a liquid and CO₂(g) is a gas — none of them are split. Only 2Cl⁻(aq) acts as a spectator ion.",
        distractors: ["CO₃²⁻(ak) + 2H⁺(ak) → Ca²⁺(ak) + CO₂(g)", "CaCO₃(p) + H⁺(ak) → Ca²⁺(ak) + H₂O(ce) + CO₂(g)", "Ca²⁺(ak) + 2Cl⁻(ak) → CaCl₂(p)"]
      },
      {
        id: "acid_oxide", cat: "Asid + Oksida§§Acid + Oxide", title: "CuO + H₂SO₄ → CuSO₄ + H₂O",
        chemEq: "CuO(p) + H₂SO₄(ak) → CuSO₄(ak) + H₂O(ce)",
        lhs: [
          { txt: "CuO(p)", spec: false, intact: "Oksida logam pepejal (p) tak larut air§§Insoluble solid metal oxide (s)" },
          { txt: "2H⁺(ak)", spec: false }, { txt: "SO₄²⁻(ak)", spec: true, pair: "SO4" }
        ],
        rhs: [
          { txt: "Cu²⁺(ak)", spec: false }, { txt: "SO₄²⁻(ak)", spec: true, pair: "SO4" },
          { txt: "H₂O(ce)", spec: false, intact: "Cecair (ce) tidak diceraikan§§Liquid (l) is not split" }
        ],
        spectators: ["SO₄²⁻(ak)"],
        finalEq: "CuO(p) + 2H⁺(ak) → Cu²⁺(ak) + H₂O(ce)",
        chargeCheck: "Kiri: 0 + 2(+1) = +2  |  Kanan: (+2) + 0 = +2  ✓ Seimbang!§§Left: 0 + 2(+1) = +2  |  Right: (+2) + 0 = +2  ✓ Balanced!",
        why: "Kuprum(II) oksida CuO(p) ialah pepejal tak larut dalam air, maka kekal ditulis sebagai CuO(p). Ion sulfat SO₄²⁻(ak) ialah satu-satunya ion pemerhati.§§Copper(II) oxide CuO(s) is an insoluble solid in water, so it remains written as CuO(s). Sulphate ion SO₄²⁻(aq) is the only spectator ion.",
        distractors: ["O²⁻(ak) + 2H⁺(ak) → H₂O(ce) + Cu(p)", "CuO(p) + H⁺(ak) → Cu²⁺(ak) + H₂O(ce)", "Cu²⁺(ak) + SO₄²⁻(ak) → CuSO₄(p)"]
      },
      {
        id: "disp_metal", cat: "Redoks (T5)§§Redox (F5)", title: "Mg + CuSO₄ → MgSO₄ + Cu (Penyesaran Logam / Metal Displacement)",
        chemEq: "Mg(p) + CuSO₄(ak) → MgSO₄(ak) + Cu(p)",
        lhs: [
          { txt: "Mg(p)", spec: false, intact: "Logam pepejal (p)§§Solid metal (s)" },
          { txt: "Cu²⁺(ak)", spec: false }, { txt: "SO₄²⁻(ak)", spec: true, pair: "SO4" }
        ],
        rhs: [
          { txt: "Mg²⁺(ak)", spec: false }, { txt: "SO₄²⁻(ak)", spec: true, pair: "SO4" },
          { txt: "Cu(p)", spec: false, intact: "Enapan logam pepejal (p)§§Solid metal deposit (s)" }
        ],
        spectators: ["SO₄²⁻(ak)"],
        finalEq: "Mg(p) + Cu²⁺(ak) → Mg²⁺(ak) + Cu(p)",
        chargeCheck: "Kiri: 0 + (+2) = +2  |  Kanan: (+2) + 0 = +2  ✓ Seimbang!§§Left: 0 + (+2) = +2  |  Right: (+2) + 0 = +2  ✓ Balanced!",
        why: "Magnesium lebih elektropositif daripada kuprum, maka atom Mg menyesarkan ion Cu²⁺ daripada larutan garamnya. Ion sulfat SO₄²⁻(ak) tidak mengambil bahagian dalam pemindahan elektron (ion pemerhati).§§Magnesium is more electropositive than copper, so Mg atoms displace Cu²⁺ ions from its salt solution. Sulphate ions SO₄²⁻(aq) do not participate in electron transfer (spectator ions).",
        distractors: ["Mg²⁺(ak) + Cu(p) → Mg(p) + Cu²⁺(ak)", "Mg(p) + Cu⁺(ak) → Mg⁺(ak) + Cu(p)", "Mg(p) + SO₄²⁻(ak) → MgSO₄(p)"]
      },
      {
        id: "disp_metal2", cat: "Redoks (T5)§§Redox (F5)", title: "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag",
        chemEq: "Cu(p) + 2AgNO₃(ak) → Cu(NO₃)₂(ak) + 2Ag(p)",
        lhs: [
          { txt: "Cu(p)", spec: false, intact: "Logam pepejal (p)§§Solid metal (s)" },
          { txt: "2Ag⁺(ak)", spec: false }, { txt: "2NO₃⁻(ak)", spec: true, pair: "NO3" }
        ],
        rhs: [
          { txt: "Cu²⁺(ak)", spec: false }, { txt: "2NO₃⁻(ak)", spec: true, pair: "NO3" },
          { txt: "2Ag(p)", spec: false, intact: "Enapan argentum pepejal (p)§§Solid silver deposit (s)" }
        ],
        spectators: ["2NO₃⁻(ak)"],
        finalEq: "Cu(p) + 2Ag⁺(ak) → Cu²⁺(ak) + 2Ag(p)",
        chargeCheck: "Kiri: 0 + 2(+1) = +2  |  Kanan: (+2) + 0 = +2  ✓ Seimbang!§§Left: 0 + 2(+1) = +2  |  Right: (+2) + 0 = +2  ✓ Balanced!",
        why: "Setiap atom Cu menderma 2 elektron membentuk Cu²⁺, maka 2 ion Ag⁺ diperlukan untuk menerima 2 elektron membentuk 2 atom Ag. Ion 2NO₃⁻(ak) ialah ion pemerhati.§§Each Cu atom donates 2 electrons to form Cu²⁺, so 2 Ag⁺ ions are needed to accept 2 electrons to form 2 Ag atoms. 2NO₃⁻(aq) ions are spectator ions.",
        distractors: ["Cu(p) + Ag⁺(ak) → Cu²⁺(ak) + Ag(p)", "Cu²⁺(ak) + 2Ag(p) → Cu(p) + 2Ag⁺(ak)", "Cu(p) + 2NO₃⁻(ak) → Cu(NO₃)₂(p)"]
      },
      {
        id: "disp_hal", cat: "Redoks (T5)§§Redox (F5)", title: "Cl₂ + 2KI → 2KCl + I₂ (Penyesaran Halogen / Halogen Displacement)",
        chemEq: "Cl₂(ak) + 2KI(ak) → 2KCl(ak) + I₂(ak)",
        lhs: [
          { txt: "Cl₂(ak)", spec: false, intact: "Molekul dwiatom kovalen tidak diceraikan§§Diatomic covalent molecule is not split" },
          { txt: "2K⁺(ak)", spec: true, pair: "K" }, { txt: "2I⁻(ak)", spec: false }
        ],
        rhs: [
          { txt: "2K⁺(ak)", spec: true, pair: "K" }, { txt: "2Cl⁻(ak)", spec: false },
          { txt: "I₂(ak)", spec: false, intact: "Molekul dwiatom kovalen tidak diceraikan§§Diatomic covalent molecule is not split" }
        ],
        spectators: ["2K⁺(ak)"],
        finalEq: "Cl₂(ak) + 2I⁻(ak) → 2Cl⁻(ak) + I₂(ak)",
        chargeCheck: "Kiri: 0 + 2(−1) = −2  |  Kanan: 2(−1) + 0 = −2  ✓ Seimbang!§§Left: 0 + 2(−1) = −2  |  Right: 2(−1) + 0 = −2  ✓ Balanced!",
        why: "Cl₂ dan I₂ ialah molekul kovalen neutral maka tidak diceraikan walaupun larut dalam air. Hanya sebatian ion akueus (2KI dan 2KCl) diceraikan kepada ion bebas, dan 2K⁺(ak) dipotong sebagai ion pemerhati.§§Cl₂ and I₂ are neutral covalent molecules so they are not split even when dissolved in water. Only aqueous ionic compounds (2KI and 2KCl) split into free ions, and 2K⁺(aq) is cancelled as a spectator ion.",
        distractors: ["2Cl⁻(ak) + I₂(ak) → Cl₂(ak) + 2I⁻(ak)", "Cl₂(ak) + I⁻(ak) → Cl⁻(ak) + I₂(ak)", "2K⁺(ak) + 2Cl⁻(ak) → 2KCl(p)"]
      }
    ];

    let mode = "learn"; // learn | quiz
    let selIdx = 0;
    let cancelledPairs = new Set();
    let clickMsg = "";

    let quizIdx = 0;
    let quizOpts = [];
    let quizDone = false;
    let quizScore = 0;
    let quizTotal = 0;

    function startQuizItem() {
      quizIdx = Math.floor(Math.random() * REACTIONS.length);
      const r = REACTIONS[quizIdx];
      const cleanFinal = r.finalEq.split("   [")[0];
      quizOpts = [
        { txt: cleanFinal, ok: true },
        ...r.distractors.map((d) => ({ txt: d, ok: false }))
      ].sort(() => Math.random() - 0.5);
      quizDone = false;
    }

    function render() {
      const r = REACTIONS[selIdx];
      const reqPairs = [...new Set(r.lhs.filter((x) => x.spec).map((x) => x.pair))];
      const allCancelled = reqPairs.every((p) => cancelledPairs.has(p));

      const renderIonChips = (list, side) =>
        list
          .map((item, i) => {
            const isCut = item.spec && cancelledPairs.has(item.pair);
            const cls = isCut ? "ieq-chip cut" : item.intact ? "ieq-chip intact" : "ieq-chip ion";
            return `${i > 0 ? `<span class="ieq-plus">+</span>` : ""}<button type="button" data-side="${side}" data-idx="${i}" class="${cls}" title="${item.intact ? escapeRaw(biPlain(item.intact)) : "Klik jika ini ion pemerhati / Click if this is a spectator ion"}">${escapeRaw(item.txt)}</button>`;
          })
          .join("");

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <div class="btn-row" style="justify-content:space-between;">
            <div class="btn-row">
              <button id="ieqModeLearn" class="btn btn-sm ${mode === "learn" ? "btn-lime" : "btn-dark"}" type="button">🔬 Makmal 4 Langkah &amp; Potong Ion Pemerhati <em class="bi-en-inline">4-Step Lab &amp; Cancel Spectators</em></button>
              <button id="ieqModeQuiz" class="btn btn-sm ${mode === "quiz" ? "btn-lime" : "btn-dark"}" type="button">🎯 Latihan Uji Persamaan Ion <em class="bi-en-inline">Ionic Equation Quiz</em></button>
            </div>
            ${mode === "quiz" ? `<span class="hero-pill pill-lime">Skor <em class="bi-en-inline">Score</em>: ${quizScore}/${quizTotal}</span>` : ""}
          </div>

          ${
            mode === "learn"
              ? `
                <div>
                  <small style="color:#94a3b8;font-weight:700;display:block;margin-bottom:0.3rem;">Pilih Tindak Balas Kimia (12 Contoh Wajib SPM KSSM) <em class="bi-en-inline">Select Chemical Reaction (12 Essential SPM Examples)</em>:</small>
                  <select id="ieqSel" class="select-field">${REACTIONS.map((rx, i) => `<option value="${i}" ${i === selIdx ? "selected" : ""}>[${biPlain(rx.cat)}] ${rx.title}</option>`).join("")}</select>
                </div>

                <!-- Langkah 1: Persamaan Kimia Seimbang -->
                <div class="sim-subpanel stack-sm">
                  <span class="hero-pill pill-white">LANGKAH 1: PERSAMAAN KIMIA SEIMBANG &amp; KEADAAN FIZIK <em class="bi-en-inline">STEP 1: BALANCED CHEMICAL EQUATION &amp; STATES</em></span>
                  <div class="eq-box" style="font-size:0.9rem;text-align:center;">${escapeRaw(r.chemEq)}</div>
                  <small style="color:#94a3b8;">Petunjuk: Hanya bahan <strong>larutan akueus (ak)</strong> bagi asid kuat, alkali kuat dan garam terlarutkan diceraikan kepada ion bebas. Bahan <strong>(p)</strong>, <strong>(ce)</strong>, <strong>(g)</strong> dan molekul kovalen <strong>kekal utuh</strong>.<span class="bi-en">Guide: Only <strong>aqueous solutions (aq)</strong> of strong acids, strong alkalis and soluble salts split into free ions. Substances in <strong>(s)</strong>, <strong>(l)</strong>, <strong>(g)</strong> and covalent molecules <strong>stay intact</strong>.</span></small>
                </div>

                <!-- Langkah 2 & 3: Cerai Ion & Potong Ion Pemerhati Secara Interaktif -->
                <div class="sim-subpanel stack-sm" style="border-color:${allCancelled ? "#10b981" : "#3b82f6"};">
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
                    <span class="hero-pill pill-amber">LANGKAH 2 &amp; 3: KLIK ION PEMERHATI UNTUK MEMOTONGNYA <em class="bi-en-inline">STEPS 2 &amp; 3: CLICK SPECTATOR IONS TO CANCEL</em></span>
                    <div class="btn-row">
                      <button id="ieqAutoCut" class="btn btn-lime btn-sm" type="button">✨ Potong Automatik <em class="bi-en-inline">Auto Cancel</em></button>
                      <button id="ieqResetCut" class="btn btn-dark btn-sm" type="button">🔄 Set Semula <em class="bi-en-inline">Reset</em></button>
                    </div>
                  </div>
                  <div class="ieq-workspace">
                    <div class="ieq-side">${renderIonChips(r.lhs, "lhs")}</div>
                    <span class="ieq-arrow">→</span>
                    <div class="ieq-side">${renderIonChips(r.rhs, "rhs")}</div>
                  </div>
                  ${clickMsg ? `<p style="font-size:0.82rem;color:${allCancelled ? "#6ee7b7" : "#fbbf24"};font-weight:700;">${escapeHtml(clickMsg)}</p>` : `<p style="font-size:0.8rem;color:#cbd5e1;">Cari ion yang <strong>sama persis di sebelah kiri dan kanan</strong> (ion pemerhati), kemudian klik ion tersebut untuk memotongnya!<span class="bi-en">Find ions that are <strong>identical on both the left and right sides</strong> (spectator ions), then click them to cancel!</span></p>`}
                </div>

                <!-- Langkah 4: Persamaan Ion Akhir & Semakan Cas -->
                <div class="sim-subpanel stack-sm" style="border-color:${allCancelled ? "#10b981" : "#334155"};background:${allCancelled ? "rgba(16,185,129,0.10)" : "#1e293b"};">
                  <span class="hero-pill ${allCancelled ? "pill-lime" : "pill-pink"}">LANGKAH 4: PERSAMAAN ION AKHIR &amp; SEMAKAN CAS <em class="bi-en-inline">STEP 4: FINAL IONIC EQUATION &amp; CHARGE CHECK</em></span>
                  ${
                    allCancelled
                      ? `
                        <div class="eq-box" style="font-size:0.96rem;text-align:center;border-left-color:#10b981;">${escapeRaw(r.finalEq)}</div>
                        <p style="font-size:0.82rem;color:#6ee7b7;font-weight:700;">✓ Ion pemerhati dipotong <em class="bi-en-inline">Spectator ions cancelled</em>: ${r.spectators.map(escapeRaw).join(", ")}<br/>${escapeHtml(r.chargeCheck)}</p>
                        <p style="font-size:0.83rem;color:#e2e8f0;line-height:1.6;"><strong>Penerangan Buku Teks KSSM <em class="bi-en-inline">KSSM Textbook Explanation</em>:</strong><br/>${escapeHtml(r.why)}</p>
                      `
                      : `<p style="font-size:0.83rem;color:#94a3b8;">Potong semua ion pemerhati (${cancelledPairs.size}/${reqPairs.length} pasangan dipotong) atau klik <strong>Potong Automatik</strong> untuk mendedahkan persamaan ion akhir dan semakan cas.<span class="bi-en">Cancel all spectator ions (${cancelledPairs.size}/${reqPairs.length} pairs cancelled) or click <strong>Auto Cancel</strong> to reveal the final ionic equation and charge check.</span></p>`
                  }
                </div>

                <!-- 3 Peraturan Emas -->
                <div class="sim-subpanel" style="font-size:0.8rem;color:#cbd5e1;line-height:1.58;">
                  <strong style="color:#fbbf24;display:block;margin-bottom:0.25rem;">📌 3 Peraturan Emas Menulis Persamaan Ion SPM <em class="bi-en-inline">3 Golden Rules for Writing SPM Ionic Equations</em>:</strong>
                  1. <strong>Cerai hanya larutan akueus (ak):</strong> Asid kuat, alkali kuat dan garam terlarutkan diurai kepada kation &amp; anion bebas.<span class="bi-en"><strong>Split only aqueous solutions (aq):</strong> Strong acids, strong alkalis and soluble salts dissociate into free cations &amp; anions.</span><br/>
                  2. <strong>JANGAN cerai (p), (ce), (g) &amp; molekul kovalen:</strong> Pepejal logam, mendakan garam tak terlarutkan, air H₂O(ce), gas CO₂/H₂ serta molekul Cl₂/I₂ kekal sebagai formula penuh.<span class="bi-en"><strong>DO NOT split (s), (l), (g) &amp; covalent molecules:</strong> Solid metals, insoluble salt precipitates, water H₂O(l), CO₂/H₂ gases and Cl₂/I₂ molecules remain as full formulae.</span><br/>
                  3. <strong>Semak Atom &amp; Jumlah Cas:</strong> Potong ion pemerhati yang sama di kiri dan kanan, ringkaskan pekali jika perlu, dan pastikan <strong>jumlah cas kiri = jumlah cas kanan</strong>.<span class="bi-en"><strong>Check Atoms &amp; Total Charge:</strong> Cancel identical spectator ions on both sides, simplify coefficients if needed, and ensure <strong>total charge on left = total charge on right</strong>.</span>
                </div>
              `
              : `
                <div class="sim-subpanel stack-sm" style="border-color:#f59e0b;">
                  <span class="hero-pill pill-amber">LATIHAN BINA PERSAMAAN ION <em class="bi-en-inline">IONIC EQUATION PRACTICE</em> (${biInline(REACTIONS[quizIdx].cat.toUpperCase())})</span>
                  <p style="font-size:0.88rem;color:#e2e8f0;">Diberi persamaan kimia seimbang berikut <em class="bi-en-inline">Given the following balanced chemical equation</em>:</p>
                  <div class="eq-box" style="font-size:0.9rem;text-align:center;">${escapeRaw(REACTIONS[quizIdx].chemEq)}</div>
                  <p style="font-size:0.86rem;color:#f8fafc;font-weight:700;">Pilih persamaan ion yang TEPAT <em class="bi-en-inline">Choose the EXACT ionic equation</em>:</p>
                  <div class="stack-sm">
                    ${quizOpts
                      .map(
                        (opt, i) => `
                      <button type="button" data-qidx="${i}" class="btn btn-dark btn-sm ieq-qopt" style="justify-content:flex-start;text-align:left;padding:0.65rem 0.85rem;font-family:var(--font-mono);" ${quizDone ? "disabled" : ""}>
                        <strong>${String.fromCharCode(65 + i)}.</strong>&nbsp; ${escapeRaw(opt.txt)}
                      </button>
                    `
                      )
                      .join("")}
                  </div>
                  <div id="ieqQuizFb"></div>
                </div>
              `
          }
        </div>
      `;

      el.querySelector("#ieqModeLearn").addEventListener("click", () => { mode = "learn"; render(); });
      el.querySelector("#ieqModeQuiz").addEventListener("click", () => { mode = "quiz"; startQuizItem(); render(); });

      const sel = el.querySelector("#ieqSel");
      if (sel) {
        sel.addEventListener("change", (e) => {
          selIdx = +e.target.value;
          cancelledPairs = new Set();
          clickMsg = "";
          render();
        });
      }

      const autoBtn = el.querySelector("#ieqAutoCut");
      if (autoBtn) {
        autoBtn.addEventListener("click", () => {
          reqPairs.forEach((p) => cancelledPairs.add(p));
          clickMsg = "✓ Semua ion pemerhati telah dipotong! Lihat Persamaan Ion Akhir di bawah.§§✓ All spectator ions have been cancelled! See the Final Ionic Equation below.";
          render();
        });
      }
      const resetBtn = el.querySelector("#ieqResetCut");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          cancelledPairs = new Set();
          clickMsg = "";
          render();
        });
      }

      el.querySelectorAll(".ieq-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          const side = btn.dataset.side;
          const idx = +btn.dataset.idx;
          const item = (side === "lhs" ? r.lhs : r.rhs)[idx];
          if (!item) return;
          if (item.spec) {
            cancelledPairs.add(item.pair);
            const doneNow = reqPairs.every((p) => cancelledPairs.has(p));
            clickMsg = doneNow
              ? `✓ Cemerlang! ${item.txt} ialah ion pemerhati dan semua ion pemerhati telah dipotong.§§✓ Excellent! ${item.txt} is a spectator ion and all spectator ions have been cancelled.`
              : `✓ Tepat! ${item.txt} ialah ion pemerhati (sama di kiri & kanan) — dipotong! Cari ion pemerhati seterusnya.§§✓ Correct! ${item.txt} is a spectator ion (same on left & right) — cancelled! Find the next spectator ion.`;
          } else if (item.intact) {
            const parts = String(item.intact).split("§§");
            clickMsg = `✕ ${item.txt} BUKAN ion pemerhati — ${parts[0]}!§§✕ ${item.txt} is NOT a spectator ion — ${parts[1] || parts[0]}!`;
          } else {
            clickMsg = `✕ ${item.txt} BUKAN ion pemerhati — ion ini benar-benar bertindak balas membentuk hasil baru!§§✕ ${item.txt} is NOT a spectator ion — this ion actually reacts to form new products!`;
          }
          render();
        });
      });

      el.querySelectorAll(".ieq-qopt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (quizDone) return;
          quizDone = true;
          quizTotal++;
          const chosen = quizOpts[+btn.dataset.qidx];
          const curr = REACTIONS[quizIdx];
          if (chosen.ok) quizScore++;
          el.querySelectorAll(".ieq-qopt").forEach((x) => { x.disabled = true; });
          const fb = el.querySelector("#ieqQuizFb");
          fb.innerHTML = `
            <div style="margin-top:0.5rem;padding:0.8rem 0.95rem;border-radius:10px;background:${chosen.ok ? "rgba(16,185,129,0.16)" : "rgba(244,63,94,0.16)"};border:1px solid ${chosen.ok ? "#10b981" : "#f43f5e"};font-size:0.83rem;line-height:1.58;">
              <strong style="color:${chosen.ok ? "#6ee7b7" : "#fda4af"};">${chosen.ok ? "✓ TEPAT! <em class=\"bi-en-inline\">CORRECT!</em>" : `✕ Belum tepat. Jawapan tepat <em class="bi-en-inline">Exact answer</em>: ${escapeRaw(curr.finalEq)}`}</strong>
              <p style="margin-top:0.3rem;color:#f1f5f9;"><strong>Ion pemerhati dipotong <em class="bi-en-inline">Spectator ions cancelled</em>:</strong> ${curr.spectators.map(escapeRaw).join(", ")}</p>
              <p style="margin-top:0.25rem;color:#e2e8f0;"><strong>Penerangan <em class="bi-en-inline">Explanation</em>:</strong><br/>${escapeHtml(curr.why)}</p>
              <p style="margin-top:0.25rem;color:#6ee7b7;"><strong>Semakan Cas <em class="bi-en-inline">Charge Check</em>:</strong><br/>${escapeHtml(curr.chargeCheck)}</p>
              <button id="ieqNextQuiz" class="btn btn-lime btn-sm" type="button" style="margin-top:0.55rem;">Soalan Seterusnya <em class="bi-en-inline">Next Question</em> →</button>
            </div>
          `;
          fb.querySelector("#ieqNextQuiz").addEventListener("click", () => { startQuizItem(); render(); });
        });
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     (AE) T5 B2 (SP 10.2 & 10.4): MAKMAL MASTERI PENAMAAN IUPAC DARIPADA STRUKTUR
     (26 SOALAN: ASAS, SEDERHANA & TAHAP TINGGI / PERANGKAP KBAT SPM)
     ------------------------------------------------------------------------ */
  function mountIupacNamingLabSim(el) {
    function subN(num) {
      const m = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
      return String(num).replace(/[0-9]/g, (d) => m[d]);
    }
    const nd = (id, c, r, mainNum = 0, sym = "C", role = "main") => ({ id, c, r, mainNum, sym, role });

    const QUESTIONS = [
      // ==================== TAHAP 1: ASAS (6 SOALAN) ====================
      {
        id: "t1_1", level: 1, series: "Alkana§§Alkanes", formula: "C₄H₁₀", answer: "Butana§§Butane",
        distractors: ["Propana§§Propane", "Pentana§§Pentane", "2-metilpropana§§2-methylpropane"],
        nodes: [nd("a", 1, 1, 1), nd("b", 2, 1, 2), nd("c", 3, 1, 3), nd("d", 4, 1, 4)],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1]],
        steps: [
          "1. Siri Homolog: Hanya mempunyai ikatan tunggal C−C (hidrokarbon tepu) → Siri Alkana (akhiran -ana).§§1. Homologous Series: Contains only single C−C bonds (saturated hydrocarbon) → Alkane series (suffix -ane).",
          "2. Rantai Terpanjang: 4 atom karbon berturutan tanpa cabang → kata akar 'but-'.§§2. Longest Chain: 4 consecutive carbon atoms with no branches → root 'but-'.",
          "3. Gabungan Nama IUPAC: but- + -ana = Butana.§§3. Combined IUPAC Name: but- + -ane = Butane."
        ],
        trap: "Pastikan mengira semua 4 atom karbon pada rantai utama (1=met, 2=et, 3=prop, 4=but, 5=pent, 6=heks).§§Be sure to count all 4 carbon atoms on the main chain (1=meth, 2=eth, 3=prop, 4=but, 5=pent, 6=hex)."
      },
      {
        id: "t1_2", level: 1, series: "Alkena§§Alkenes", formula: "C₅H₁₀", answer: "Pent-1-ena§§Pent-1-ene",
        distractors: ["Pent-4-ena§§Pent-4-ene", "Pent-2-ena§§Pent-2-ene", "Pentana§§Pentane"],
        nodes: [nd("a", 1, 1, 1), nd("b", 2, 1, 2), nd("c", 3, 1, 3), nd("d", 4, 1, 4), nd("e", 5, 1, 5)],
        bonds: [["a", "b", 2], ["b", "c", 1], ["c", "d", 1], ["d", "e", 1]],
        steps: [
          "1. Siri Homolog: Mempunyai ikatan ganda dua C=C → Siri Alkena (akhiran -ena).§§1. Homologous Series: Contains a C=C double bond → Alkene series (suffix -ene).",
          "2. Rantai Terpanjang: 5 atom karbon → kata akar 'pent-'.§§2. Longest Chain: 5 carbon atoms → root 'pent-'.",
          "3. Arah Penomboran: Dari kiri supaya C=C mendapat nombor terkecil (bermula pada C1).§§3. Numbering Direction: From the left so C=C gets the lowest number (starts at C1).",
          "4. Nama IUPAC: Pent-1-ena.§§4. IUPAC Name: Pent-1-ene."
        ],
        trap: "Jangan tulis Pent-4-ena — ikatan C=C sentiasa diberi nombor karbon yang paling kecil!§§Do not write Pent-4-ene — the C=C bond always receives the lowest possible carbon number!"
      },
      {
        id: "t1_3", level: 1, series: "Alkuna§§Alkynes", formula: "C₄H₆", answer: "But-2-una§§But-2-yne",
        distractors: ["But-2-ena§§But-2-ene", "But-1-una§§But-1-yne", "But-3-una§§But-3-yne"],
        nodes: [nd("a", 1, 1, 1), nd("b", 2, 1, 2), nd("c", 3, 1, 3), nd("d", 4, 1, 4)],
        bonds: [["a", "b", 1], ["b", "c", 3], ["c", "d", 1]],
        steps: [
          "1. Siri Homolog: Mempunyai ikatan ganda tiga C≡C → Siri Alkuna (akhiran -una).§§1. Homologous Series: Contains a C≡C triple bond → Alkyne series (suffix -yne).",
          "2. Rantai Terpanjang: 4 atom karbon → kata akar 'but-'.§§2. Longest Chain: 4 carbon atoms → root 'but-'.",
          "3. Kedudukan C≡C: Di antara C2 dan C3 (nombor terkecil = 2).§§3. Position of C≡C: Between C2 and C3 (lowest number = 2).",
          "4. Nama IUPAC: But-2-una.§§4. IUPAC Name: But-2-yne."
        ],
        trap: "Beza akhiran: C−C (-ana), C=C (-ena), C≡C (-una).§§Distinguish suffixes: C−C (-ane), C=C (-ene), C≡C (-yne)."
      },
      {
        id: "t1_4", level: 1, series: "Alkohol§§Alcohols", formula: "C₃H₇OH", answer: "Propan-2-ol§§Propan-2-ol",
        distractors: ["Propan-1-ol§§Propan-1-ol", "2-metiletanol§§2-methylethanol", "Butan-2-ol§§Butan-2-ol"],
        nodes: [nd("a", 1, 1, 1), nd("b", 2, 1, 2), nd("c", 3, 1, 3), nd("o", 2, 2, 0, "O", "fg")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["b", "o", 1]],
        steps: [
          "1. Siri Homolog: Mempunyai kumpulan hidroksil (−OH) → Siri Alkohol (akhiran -ol).§§1. Homologous Series: Contains a hydroxyl group (−OH) → Alcohol series (suffix -ol).",
          "2. Rantai Terpanjang: 3 atom karbon → 'propan-'.§§2. Longest Chain: 3 carbon atoms → 'propan-'.",
          "3. Kedudukan −OH: Terikat pada atom karbon ke-2.§§3. Position of −OH: Attached to the 2nd carbon atom.",
          "4. Nama IUPAC: Propan-2-ol.§§4. IUPAC Name: Propan-2-ol."
        ],
        trap: "Nyatakan nombor kedudukan −OH apabila bilangan karbon ialah 3 atau lebih (Propan-1-ol vs Propan-2-ol).§§State the position number of −OH when there are 3 or more carbons (Propan-1-ol vs Propan-2-ol)."
      },
      {
        id: "t1_5", level: 1, series: "Asid Karboksilik§§Carboxylic Acids", formula: "C₂H₅COOH", answer: "Asid propanoik§§Propanoic acid",
        distractors: ["Asid etanoik§§Ethanoic acid", "Asid butanoik§§Butanoic acid", "Propan-1-ol§§Propan-1-ol"],
        nodes: [nd("a", 1, 1, 3), nd("b", 2, 1, 2), nd("c", 3, 1, 1), nd("o1", 3, 0, 0, "O", "fg"), nd("o2", 4, 1, 0, "O", "fg")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "o1", 2], ["c", "o2", 1]],
        steps: [
          "1. Siri Homolog: Mempunyai kumpulan karboksil (−COOH) → Asid Karboksilik (awalan 'Asid', akhiran '-oik').§§1. Homologous Series: Contains a carboxyl group (−COOH) → Carboxylic Acid (suffix '-oic acid').",
          "2. Rantai Terpanjang: Atom karbon dalam −COOH MESTI dikira sebagai C1! Jumlah = 3 atom karbon → 'propan-'.§§2. Longest Chain: The carbon atom in −COOH MUST be counted as C1! Total = 3 carbon atoms → 'propan-'.",
          "3. Nama IUPAC: Asid propanoik.§§3. IUPAC Name: Propanoic acid."
        ],
        trap: "Kesilapan biasa: Terlupa mengira atom karbon dalam kumpulan −COOH lalu menamakannya Asid etanoik!§§Common mistake: Forgetting to count the carbon atom inside the −COOH group and naming it Ethanoic acid!"
      },
      {
        id: "t1_6", level: 1, series: "Ester§§Esters", formula: "CH₃COOC₂H₅", answer: "Etil etanoat§§Ethyl ethanoate",
        distractors: ["Metil propanoat§§Methyl propanoate", "Propil metanoat§§Propyl methanoate", "Etil metanoat§§Ethyl methanoate"],
        isEster: true,
        nodes: [nd("a", 1, 1, 2, "C", "acid"), nd("b", 2, 1, 1, "C", "acid"), nd("o1", 2, 0, 0, "O", "fg"), nd("o2", 3, 1, 0, "O", "fg"), nd("c", 4, 1, 1, "C", "alc"), nd("d", 5, 1, 2, "C", "alc")],
        bonds: [["a", "b", 1], ["b", "o1", 2], ["b", "o2", 1], ["o2", "c", 1], ["c", "d", 1]],
        steps: [
          "1. Siri Homolog: Mempunyai kumpulan karboksilat (−COO−) → Ester.§§1. Homologous Series: Contains a carboxylate group (−COO−) → Ester.",
          "2. Bahagian Alkohol (terikat pada −O− tunggal): 2 karbon (C−C) → 'Etil'.§§2. Alcohol Part (bonded to single −O−): 2 carbons (C−C) → 'Ethyl'.",
          "3. Bahagian Asid (mengandungi C=O): 2 karbon (C−C=O) → 'etanoat'.§§3. Acid Part (contains C=O): 2 carbons (C−C=O) → 'ethanoate'.",
          "4. Nama IUPAC (Alkil + Alkanoat): Etil etanoat.§§4. IUPAC Name (Alkyl + Alkanoate): Ethyl ethanoate."
        ],
        trap: "Sentiasa tulis nama bahagian ALKOHOL (alkil) dahulu, diikuti bahagian ASID (alkanoat)!§§Always write the ALCOHOL part (alkyl) first, followed by the ACID part (alkanoate)!"
      },

      // ==================== TAHAP 2: SEDERHANA (8 SOALAN) ====================
      {
        id: "t2_1", level: 2, series: "Alkana§§Alkanes", formula: "C₅H₁₂", answer: "2-metilbutana§§2-methylbutane",
        distractors: ["3-metilbutana§§3-methylbutane", "Pentana§§Pentane", "2-metilpropana§§2-methylpropane"],
        nodes: [nd("a", 1, 1, 4), nd("b", 2, 1, 3), nd("c", 3, 1, 2), nd("d", 4, 1, 1), nd("m", 3, 0, 0, "C", "branch")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["c", "m", 1]],
        steps: [
          "1. Rantai Terpanjang: 4 atom karbon → 'butana'.§§1. Longest Chain: 4 carbon atoms → 'butane'.",
          "2. Cabang Alkil: 1 kumpulan metil (−CH₃).§§2. Alkyl Branch: 1 methyl group (−CH₃).",
          "3. Arah Penomboran: Nombor dari KANAN ke KIRI supaya cabang metil mendapat nombor terkecil (C2, bukan C3!).§§3. Numbering Direction: Number from RIGHT to LEFT so the methyl branch gets the lowest number (C2, not C3!).",
          "4. Nama IUPAC: 2-metilbutana.§§4. IUPAC Name: 2-methylbutane."
        ],
        trap: "Perangkap Kanan→Kiri: Pelajar yang menombor secara automatik dari kiri akan tersalah jawab 3-metilbutana!§§Right→Left Trap: Students who automatically number from the left will wrongly answer 3-methylbutane!"
      },
      {
        id: "t2_2", level: 2, series: "Alkena§§Alkenes", formula: "C₅H₁₀", answer: "Pent-2-ena§§Pent-2-ene",
        distractors: ["Pent-3-ena§§Pent-3-ene", "Pent-1-ena§§Pent-1-ene", "2-metilbut-2-ena§§2-methylbut-2-ene"],
        nodes: [nd("a", 1, 1, 5), nd("b", 2, 1, 4), nd("c", 3, 1, 3), nd("d", 4, 1, 2), nd("e", 5, 1, 1)],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 2], ["d", "e", 1]],
        steps: [
          "1. Siri Homolog: Ada ikatan ganda dua C=C → Alkena (-ena).§§1. Homologous Series: Has a C=C double bond → Alkene (-ene).",
          "2. Rantai Terpanjang: 5 karbon → 'pent-'.§§2. Longest Chain: 5 carbons → 'pent-'.",
          "3. Arah Penomboran: Dari KANAN ke KIRI supaya C=C bermula pada C2 (jika dari kiri ia jadi C3 — SALAH!).§§3. Numbering Direction: From RIGHT to LEFT so C=C starts at C2 (from left it would be C3 — WRONG!).",
          "4. Nama IUPAC: Pent-2-ena.§§4. IUPAC Name: Pent-2-ene."
        ],
        trap: "Sentiasa semak penomboran dari kedua-dua hujung untuk memilih lokan C=C paling kecil.§§Always check numbering from both ends to pick the lowest C=C locant."
      },
      {
        id: "t2_3", level: 2, series: "Alkohol§§Alcohols", formula: "C₄H₉OH", answer: "Butan-2-ol§§Butan-2-ol",
        distractors: ["Butan-3-ol§§Butan-3-ol", "Butan-1-ol§§Butan-1-ol", "2-metilpropan-2-ol§§2-methylpropan-2-ol"],
        nodes: [nd("a", 1, 1, 4), nd("b", 2, 1, 3), nd("c", 3, 1, 2), nd("d", 4, 1, 1), nd("o", 3, 2, 0, "O", "fg")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["c", "o", 1]],
        steps: [
          "1. Siri Homolog: Ada kumpulan −OH → Alkohol (-ol).§§1. Homologous Series: Has an −OH group → Alcohol (-ol).",
          "2. Rantai Terpanjang: 4 karbon → 'butan-'.§§2. Longest Chain: 4 carbons → 'butan-'.",
          "3. Arah Penomboran: Dari KANAN ke KIRI supaya karbon yang memegang −OH ialah C2 (bukan C3!).§§3. Numbering Direction: From RIGHT to LEFT so the carbon holding −OH is C2 (not C3!).",
          "4. Nama IUPAC: Butan-2-ol.§§4. IUPAC Name: Butan-2-ol."
        ],
        trap: "Tiada sebatian bernama 'Butan-3-ol' kerana dari hujung bertentangan ia ialah Butan-2-ol.§§There is no compound named 'Butan-3-ol' because from the opposite end it is Butan-2-ol."
      },
      {
        id: "t2_4", level: 2, series: "Alkana§§Alkanes", formula: "C₅H₁₂", answer: "2,2-dimetilpropana§§2,2-dimethylpropane",
        distractors: ["2-dimetilpropana§§2-dimethylpropane", "2,2-metilpropana§§2,2-methylpropane", "2-etilpropana§§2-ethylpropane"],
        nodes: [nd("a", 1, 1, 1), nd("b", 2, 1, 2), nd("c", 3, 1, 3), nd("m1", 2, 0, 0, "C", "branch"), nd("m2", 2, 2, 0, "C", "branch")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["b", "m1", 1], ["b", "m2", 1]],
        steps: [
          "1. Rantai Terpanjang: 3 atom karbon berturutan → 'propana'.§§1. Longest Chain: 3 consecutive carbon atoms → 'propane'.",
          "2. Cabang Alkil: 2 kumpulan metil pada atom karbon yang sama (C2) → gunakan awalan 'di-' dan ulang nombor '2,2-'.§§2. Alkyl Branches: 2 methyl groups on the same carbon (C2) → use prefix 'di-' and repeat number '2,2-'.",
          "3. Nama IUPAC: 2,2-dimetilpropana.§§3. IUPAC Name: 2,2-dimethylpropane."
        ],
        trap: "WAJIB ulang nombor kedudukan ('2,2-dimetil', BUKAN '2-dimetil') dan letak koma antara angka serta sengkang antara angka dan huruf!§§MUST repeat the position number ('2,2-dimethyl', NOT '2-dimethyl') with a comma between digits and a hyphen before letters!"
      },
      {
        id: "t2_5", level: 2, series: "Alkena§§Alkenes", formula: "C₅H₁₀", answer: "3-metilbut-1-ena§§3-methylbut-1-ene",
        distractors: ["2-metilbut-3-ena§§2-methylbut-3-ene", "2-metilbut-1-ena§§2-methylbut-1-ene", "3-metilbut-2-ena§§3-methylbut-2-ene"],
        nodes: [nd("a", 1, 1, 4), nd("b", 2, 1, 3), nd("c", 3, 1, 2), nd("d", 4, 1, 1), nd("m", 2, 0, 0, "C", "branch")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 2], ["b", "m", 1]],
        steps: [
          "1. Rantai Terpanjang (mengandungi C=C): 4 karbon → 'but-ena'.§§1. Longest Chain (containing C=C): 4 carbons → 'but-ene'.",
          "2. Keutamaan Penomboran: Ikatan ganda dua C=C lebih utama daripada cabang metil! Maka nombor dari KANAN (C1=C2).§§2. Numbering Priority: The C=C double bond has priority over the methyl branch! So number from RIGHT (C1=C2).",
          "3. Kedudukan Cabang: Metil berada pada C3.§§3. Branch Position: Methyl is at C3.",
          "4. Nama IUPAC: 3-metilbut-1-ena.§§4. IUPAC Name: 3-methylbut-1-ene."
        ],
        trap: "Kumpulan berfungsi (C=C) SENTIASA mengatasi cabang alkil dalam menentukan arah penomboran!§§The functional group (C=C) ALWAYS takes priority over alkyl branches in determining numbering direction!"
      },
      {
        id: "t2_6", level: 2, series: "Asid Karboksilik§§Carboxylic Acids", formula: "C₃H₇COOH", answer: "Asid 2-metilpropanoik§§2-methylpropanoic acid",
        distractors: ["Asid 2-metiletanoik§§2-methylethanoic acid", "Asid butanoik§§Butanoic acid", "Asid 3-metilpropanoik§§3-methylpropanoic acid"],
        nodes: [nd("a", 1, 1, 3), nd("b", 2, 1, 2), nd("c", 3, 1, 1), nd("m", 2, 0, 0, "C", "branch"), nd("o1", 3, 0, 0, "O", "fg"), nd("o2", 4, 1, 0, "O", "fg")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["b", "m", 1], ["c", "o1", 2], ["c", "o2", 1]],
        steps: [
          "1. Siri Homolog: Kumpulan karboksil (−COOH) sentiasa ditetapkan sebagai C1.§§1. Homologous Series: The carboxyl group (−COOH) is always assigned as C1.",
          "2. Rantai Terpanjang bermula dari C1: 3 karbon → 'Asid propanoik'.§§2. Longest Chain starting from C1: 3 carbons → 'Propanoic acid'.",
          "3. Cabang: 1 kumpulan metil pada C2.§§3. Branch: 1 methyl group at C2.",
          "4. Nama IUPAC: Asid 2-metilpropanoik.§§4. IUPAC Name: 2-methylpropanoic acid."
        ],
        trap: "Karbon pada −COOH adalah C1; tidak perlu tulis nombor '1' bagi asid karboksilik.§§The carbon in −COOH is C1; there is no need to write '1' for carboxylic acids."
      },
      {
        id: "t2_7", level: 2, series: "Ester§§Esters", formula: "C₂H₅COOCH₃", answer: "Metil propanoat§§Methyl propanoate",
        distractors: ["Propil metanoat§§Propyl methanoate", "Etil etanoat§§Ethyl ethanoate", "Metil etanoat§§Methyl ethanoate"],
        isEster: true,
        nodes: [nd("a", 1, 1, 3, "C", "acid"), nd("b", 2, 1, 2, "C", "acid"), nd("c", 3, 1, 1, "C", "acid"), nd("o1", 3, 0, 0, "O", "fg"), nd("o2", 4, 1, 0, "O", "fg"), nd("d", 5, 1, 1, "C", "alc")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "o1", 2], ["c", "o2", 1], ["o2", "d", 1]],
        steps: [
          "1. Kenal pasti ikatan ester (−COO−).§§1. Identify the ester linkage (−COO−).",
          "2. Bahagian terikat pada oksigen tunggal (−O−): 1 karbon (CH₃−) daripada metanol → 'Metil'.§§2. Part bonded to single oxygen (−O−): 1 carbon (CH₃−) from methanol → 'Methyl'.",
          "3. Bahagian mengandungi C=O: 3 karbon (CH₃−CH₂−C=O) daripada asid propanoik → 'propanoat'.§§3. Part containing C=O: 3 carbons (CH₃−CH₂−C=O) from propanoic acid → 'propanoate'.",
          "4. Nama IUPAC: Metil propanoat.§§4. IUPAC Name: Methyl propanoate."
        ],
        trap: "Periksa bahagian mana yang memegang C=O — itulah bahagian asid (-anoat)!§§Check which side holds the C=O — that is the acid part (-anoate)!"
      },
      {
        id: "t2_8", level: 2, series: "Alkuna§§Alkynes", formula: "C₆H₁₀", answer: "4-metilpent-1-una§§4-methylpent-1-yne",
        distractors: ["2-metilpent-4-una§§2-methylpent-4-yne", "4-metilpent-2-una§§4-methylpent-2-yne", "3-metilpent-1-una§§3-methylpent-1-yne"],
        nodes: [nd("a", 1, 1, 5), nd("b", 2, 1, 4), nd("c", 3, 1, 3), nd("d", 4, 1, 2), nd("e", 5, 1, 1), nd("m", 2, 2, 0, "C", "branch")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["d", "e", 3], ["b", "m", 1]],
        steps: [
          "1. Siri Homolog: Ada ikatan ganda tiga C≡C → Alkuna (-una).§§1. Homologous Series: Has a C≡C triple bond → Alkyne (-yne).",
          "2. Rantai Terpanjang (mengandungi C≡C): 5 karbon → 'pent-una'.§§2. Longest Chain (containing C≡C): 5 carbons → 'pent-yne'.",
          "3. Arah Penomboran: Dari KANAN ke KIRI supaya C≡C mendapat nombor terkecil (C1). Cabang metil jatuh pada C4.§§3. Numbering Direction: From RIGHT to LEFT so C≡C gets the lowest number (C1). Methyl branch falls on C4.",
          "4. Nama IUPAC: 4-metilpent-1-una.§§4. IUPAC Name: 4-methylpent-1-yne."
        ],
        trap: "Jangan beri nombor kecil kepada cabang metil sehingga mengabaikan ikatan ganda tiga C≡C!§§Do not give a low number to the methyl branch at the expense of the C≡C triple bond!"
      },

      // ==================== TAHAP 3: KBAT / PERANGKAP SPM (12 SOALAN MEMBINGUNGKAN!) ====================
      {
        id: "t3_1", level: 3, series: "Alkana§§Alkanes", formula: "C₆H₁₄", answer: "3-metilpentana§§3-methylpentane",
        distractors: ["2-etilbutana§§2-ethylbutane", "3-etilbutana§§3-ethylbutane", "2-metilpentana§§2-methylpentane"],
        nodes: [nd("a", 1, 0, 0, "C", "branch"), nd("b", 2, 0, 3), nd("c", 3, 0, 2), nd("d", 4, 0, 1), nd("e", 2, 1, 4), nd("f", 2, 2, 5)],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["b", "e", 1], ["e", "f", 1]],
        steps: [
          "1. AWAS PERANGKAP RANTAI BENGKOK (Bentuk L)! Ramai pelajar hanya baca lurus melintang (4 karbon) lalu menjawab '2-etilbutana' — SALAH!§§1. WATCH OUT FOR BENT CHAIN TRAP (L-Shape)! Many students only read straight across (4 carbons) and answer '2-ethylbutane' — WRONG!",
          "2. Cari rantai karbon berterusan terpanjang (boleh membengkok!): Dari kanan (C1–C2–C3) membengkok ke bawah (C4–C5) = 5 atom karbon ('pentana')!§§2. Find the longest continuous carbon chain (it can bend!): From right (C1–C2–C3) bending down (C4–C5) = 5 carbon atoms ('pentane')!",
          "3. Kumpulan −CH₃ di sebelah kiri sebenarnya ialah cabang metil pada C3.§§3. The −CH₃ group on the left is actually a methyl branch at C3.",
          "4. Nama IUPAC Tepat: 3-metilpentana.§§4. Exact IUPAC Name: 3-methylpentane."
        ],
        trap: "PERANGKAP #1 SPM: '2-etilbutana' TIDAK WUJUD dalam IUPAC! Jika ada cabang etil pada C2, rantai utama sebenarnya membengkok menjadi 5 karbon!§§SPM TRAP #1: '2-ethylbutane' DOES NOT EXIST in IUPAC! If there is an ethyl branch at C2, the main chain actually bends into 5 carbons!"
      },
      {
        id: "t3_2", level: 3, series: "Alkana§§Alkanes", formula: "C₇H₁₆", answer: "2,3-dimetilpentana§§2,3-dimethylpentane",
        distractors: ["3-etil-2-metilbutana§§3-ethyl-2-methylbutane", "2-etil-3-metilbutana§§2-ethyl-3-methylbutane", "3,4-dimetilpentana§§3,4-dimethylpentane"],
        nodes: [nd("a", 1, 1, 0, "C", "branch"), nd("b", 2, 1, 2), nd("g", 2, 0, 1), nd("c", 3, 1, 3), nd("d", 4, 1, 0, "C", "branch"), nd("e", 3, 2, 4), nd("f", 3, 3, 5)],
        bonds: [["a", "b", 1], ["b", "g", 1], ["b", "c", 1], ["c", "d", 1], ["c", "e", 1], ["e", "f", 1]],
        steps: [
          "1. AWAS RANTAI BENGKOK Z! Rantai melintang hanya 4 karbon, tetapi jika turun dari atas (C1) → tengah (C2–C3) → bawah (C4–C5), panjangnya ialah 5 karbon ('pentana')!§§1. WATCH OUT FOR Z-BENT CHAIN! The horizontal chain is only 4 carbons, but going from top (C1) → middle (C2–C3) → bottom (C4–C5) gives 5 carbons ('pentane')!",
          "2. Dua kumpulan −CH₃ (di kiri dan di kanan) ialah cabang metil pada C2 dan C3.§§2. The two −CH₃ groups (left and right) are methyl branches at C2 and C3.",
          "3. Arah Penomboran: Bermula dari atas/kiri memberi lokan (2,3), lebih kecil daripada dari bawah (3,4).§§3. Numbering Direction: Starting from top/left gives locants (2,3), smaller than from bottom (3,4).",
          "4. Nama IUPAC Tepat: 2,3-dimetilpentana.§§4. Exact IUPAC Name: 2,3-dimethylpentane."
        ],
        trap: "Sentiasa jejak semua laluan hujung-ke-hujung yang membengkok sebelum memilih rantai induk!§§Always trace all bent end-to-end paths before choosing the parent chain!"
      },
      {
        id: "t3_3", level: 3, series: "Alkana§§Alkanes", formula: "C₇H₁₆", answer: "3-metilheksana§§3-methylhexane",
        distractors: ["4-metilheksana§§4-methylhexane", "2-etilpentana§§2-ethylpentane", "3-etilpentana§§3-ethylpentane"],
        nodes: [nd("a", 1, 0, 6), nd("b", 1, 1, 5), nd("c", 2, 1, 4), nd("d", 3, 1, 3), nd("e", 4, 1, 0, "C", "branch"), nd("f", 3, 2, 2), nd("g", 4, 2, 1)],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["d", "e", 1], ["d", "f", 1], ["f", "g", 1]],
        steps: [
          "1. AWAS RANTAI BERLIKU (Naik & Turun)! Ikuti rantai berterusan terpanjang: bermula dari hujung kanan bawah (C1–C2) naik ke tengah (C3–C4–C5) dan naik ke kiri atas (C6) = 6 atom karbon ('heksana')!§§1. WATCH OUT FOR WINDING CHAIN! Follow the longest continuous chain: starting from bottom right (C1–C2) up to middle (C3–C4–C5) and up to top left (C6) = 6 carbons ('hexane')!",
          "2. Atom karbon di hujung kanan tengah ialah cabang metil (−CH₃).§§2. The carbon atom at the middle right end is a methyl branch (−CH₃).",
          "3. Arah Penomboran: Dari kanan bawah memberi cabang metil pada C3 (lebih kecil daripada C4 jika dari kiri atas).§§3. Numbering Direction: From bottom right gives methyl branch at C3 (smaller than C4 from top left).",
          "4. Nama IUPAC Tepat: 3-metilheksana.§§4. Exact IUPAC Name: 3-methylhexane."
        ],
        trap: "Jangan tertipu dengan cara molekul dilukis pada kertas — ikatan tunggal C−C boleh berputar dan dilukis bersudut 90°!§§Do not be fooled by how the molecule is drawn on paper — single C−C bonds can rotate and be drawn at 90° angles!"
      },
      {
        id: "t3_4", level: 3, series: "Alkena§§Alkenes", formula: "C₆H₁₂", answer: "2-etilbut-1-ena§§2-ethylbut-1-ene",
        distractors: ["3-metilpent-1-ena§§3-methylpent-1-ene", "3-metilenapentana§§3-methylenepentane", "2-etilbut-2-ena§§2-ethylbut-2-ene"],
        nodes: [nd("a", 1, 1, 4), nd("b", 2, 1, 3), nd("c", 3, 1, 2), nd("d", 4, 1, 0, "C", "branch"), nd("e", 5, 1, 0, "C", "branch"), nd("f", 3, 0, 1)],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["d", "e", 1], ["c", "f", 2]],
        steps: [
          "1. PERANGKAP KBAT TERHEBAT! Ya, memang ada 5 karbon melintang lurus, TETAPI rantai induk alkena WAJIB mengandungi ikatan ganda dua C=C!§§1. ULTIMATE HOTS TRAP! Yes, there are 5 carbons straight across, BUT an alkene parent chain MUST contain the C=C double bond!",
          "2. Rantai terpanjang yang mengandungi C=C bermula di atas (C1=C2) lalu ke kiri (C3–C4) atau kanan = 4 karbon sahaja ('but-1-ena')!§§2. The longest chain containing C=C starts at the top (C1=C2) then goes left (C3–C4) or right = only 4 carbons ('but-1-ene')!",
          "3. Baki 2 karbon di sebelah kanan (−CH₂−CH₃) ialah cabang ETIL pada C2.§§3. The remaining 2 carbons on the right (−CH₂−CH₃) form an ETHYL branch at C2.",
          "4. Nama IUPAC Tepat: 2-etilbut-1-ena.§§4. Exact IUPAC Name: 2-ethylbut-1-ene."
        ],
        trap: "Dalam alkena/alkuna/alkohol, rantai terpanjang MESTI merangkumi kumpulan berfungsi walaupun terdapat rantai tepu yang lebih panjang!§§In alkenes/alkynes/alcohols, the longest chain MUST include the functional group even if a longer saturated chain exists!"
      },
      {
        id: "t3_5", level: 3, series: "Alkena§§Alkenes", formula: "C₆H₁₂", answer: "4-metilpent-2-ena§§4-methylpent-2-ene",
        distractors: ["2-metilpent-3-ena§§2-methylpent-3-ene", "2-metilpent-2-ena§§2-methylpent-2-ene", "4-metilpent-3-ena§§4-methylpent-3-ene"],
        nodes: [nd("a", 1, 1, 5), nd("b", 2, 1, 4), nd("c", 3, 1, 3), nd("d", 4, 1, 2), nd("e", 5, 1, 1), nd("m", 2, 0, 0, "C", "branch")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 2], ["d", "e", 1], ["b", "m", 1]],
        steps: [
          "1. Rantai Terpanjang (dengan C=C): 5 karbon → 'pent-ena'.§§1. Longest Chain (with C=C): 5 carbons → 'pent-ene'.",
          "2. Perangkap Arah Penomboran: Dari kiri, metil = C2 tetapi C=C = C3. Dari KANAN, C=C = C2 dan metil = C4.§§2. Numbering Direction Trap: From left, methyl = C2 but C=C = C3. From RIGHT, C=C = C2 and methyl = C4.",
          "3. Mengikut IUPAC, keutamaan MUTLAK diberi kepada ikatan C=C (nombor 2 < 3)!§§3. Under IUPAC rules, ABSOLUTE priority goes to the C=C bond (2 < 3)!",
          "4. Nama IUPAC Tepat: 4-metilpent-2-ena.§§4. Exact IUPAC Name: 4-methylpent-2-ene."
        ],
        trap: "Pelajar sering keliru dan menulis '2-metilpent-3-ena' kerana melihat cabang metil lebih dekat dengan hujung kiri!§§Students often mistakenly write '2-methylpent-3-ene' because the methyl branch looks closer to the left end!"
      },
      {
        id: "t3_6", level: 3, series: "Alkohol§§Alcohols", formula: "C₅H₁₁OH", answer: "3-metilbutan-2-ol§§3-methylbutan-2-ol",
        distractors: ["2-metilbutan-3-ol§§2-methylbutan-3-ol", "2-metilbutan-2-ol§§2-methylbutan-2-ol", "3-metilbutan-3-ol§§3-methylbutan-3-ol"],
        nodes: [nd("a", 1, 1, 4), nd("b", 2, 1, 3), nd("c", 3, 1, 2), nd("d", 4, 1, 1), nd("m", 2, 0, 0, "C", "branch"), nd("o", 3, 2, 0, "O", "fg")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["b", "m", 1], ["c", "o", 1]],
        steps: [
          "1. Siri Homolog: Ada kumpulan −OH → Alkohol (-ol).§§1. Homologous Series: Has an −OH group → Alcohol (-ol).",
          "2. Rantai Terpanjang: 4 karbon → 'butan-ol'.§§2. Longest Chain: 4 carbons → 'butan-ol'.",
          "3. Keutamaan Penomboran: Kumpulan −OH mengatasi cabang metil → nombor dari KANAN (C2 memegang −OH; C3 memegang metil).§§3. Numbering Priority: −OH group takes priority over methyl branch → number from RIGHT (C2 holds −OH; C3 holds methyl).",
          "4. Nama IUPAC Tepat: 3-metilbutan-2-ol.§§4. Exact IUPAC Name: 3-methylbutan-2-ol."
        ],
        trap: "Jangan tulis '2-metilbutan-3-ol'! Kumpulan hidroksil (−OH) mesti mendapat nombor sekecil mungkin.§§Do not write '2-methylbutan-3-ol'! The hydroxyl group (−OH) must receive the lowest possible number."
      },
      {
        id: "t3_7", level: 3, series: "Alkohol§§Alcohols", formula: "C₅H₁₁OH", answer: "2-metilbutan-2-ol§§2-methylbutan-2-ol",
        distractors: ["2-etilpropan-2-ol§§2-ethylpropan-2-ol", "3-metilbutan-3-ol§§3-methylbutan-3-ol", "Pentan-2-ol§§Pentan-2-ol"],
        nodes: [nd("a", 1, 1, 1), nd("b", 2, 1, 2), nd("c", 3, 1, 0, "C", "branch"), nd("o", 2, 0, 0, "O", "fg"), nd("d", 2, 2, 3), nd("e", 2, 3, 4)],
        bonds: [["a", "b", 1], ["b", "c", 1], ["b", "o", 1], ["b", "d", 1], ["d", "e", 1]],
        steps: [
          "1. AWAS RANTAI BENGKOK ALKOHOL! Garisan melintang hanya 3 karbon, tetapi rantai terpanjang membengkok ke bawah: C1(kiri) → C2(tengah, ada −OH) → C3 → C4(bawah) = 4 karbon ('butan-2-ol')!§§1. WATCH OUT FOR BENT ALCOHOL CHAIN! The horizontal line is only 3 carbons, but the longest chain bends downwards: C1(left) → C2(middle, with −OH) → C3 → C4(bottom) = 4 carbons ('butan-2-ol')!",
          "2. Kumpulan −CH₃ di kanan ialah cabang metil pada C2.§§2. The −CH₃ group on the right is a methyl branch at C2.",
          "3. Kedua-dua −OH dan cabang metil terikat pada C2 (nombor terkecil dari kiri).§§3. Both −OH and the methyl branch are attached to C2 (lowest number from left).",
          "4. Nama IUPAC Tepat: 2-metilbutan-2-ol.§§4. Exact IUPAC Name: 2-methylbutan-2-ol."
        ],
        trap: "Ramai pelajar terjebak menamakannya '2-etilpropan-2-ol' kerana tidak menyambung rantai ke bawah!§§Many students fall into naming it '2-ethylpropan-2-ol' by failing to continue the chain downwards!"
      },
      {
        id: "t3_8", level: 3, series: "Ester§§Esters", formula: "C₂H₅COOC₂H₅", answer: "Etil propanoat§§Ethyl propanoate",
        distractors: ["Propil etanoat§§Propyl ethanoate", "Etil etanoat§§Ethyl ethanoate", "Butil metanoat§§Butyl methanoate"],
        isEster: true,
        nodes: [nd("a", 1, 1, 2, "C", "alc"), nd("b", 2, 1, 1, "C", "alc"), nd("o2", 3, 1, 0, "O", "fg"), nd("c", 4, 1, 1, "C", "acid"), nd("o1", 4, 0, 0, "O", "fg"), nd("d", 5, 1, 2, "C", "acid"), nd("e", 6, 1, 3, "C", "acid")],
        bonds: [["a", "b", 1], ["b", "o2", 1], ["o2", "c", 1], ["c", "o1", 2], ["c", "d", 1], ["d", "e", 1]],
        steps: [
          "1. PERANGKAP ESTER TERBALIK (R'−O−CO−R)! Dalam peperiksaan SPM, ester kerap dilukis dengan bahagian alkohol di KIRI dan C=O di KANAN!§§1. REVERSED ESTER TRAP (R'−O−CO−R)! In SPM exams, esters are often drawn with the alcohol part on the LEFT and C=O on the RIGHT!",
          "2. Cari atom oksigen tunggal (−O−) di kiri: terikat pada 2 karbon (CH₃−CH₂−) daripada etanol → 'Etil'.§§2. Find the single oxygen (−O−) on the left: bonded to 2 carbons (CH₃−CH₂−) from ethanol → 'Ethyl'.",
          "3. Cari kumpulan karbonil (C=O) di kanan: mengandungi 3 karbon (−CO−CH₂−CH₃) daripada asid propanoik → 'propanoat'.§§3. Find the carbonyl (C=O) on the right: contains 3 carbons (−CO−CH₂−CH₃) from propanoic acid → 'propanoate'.",
          "4. Nama IUPAC Tepat (Alkil + Alkanoat): Etil propanoat.§§4. Exact IUPAC Name (Alkyl + Alkanoate): Ethyl propanoate."
        ],
        trap: "JANGAN baca kiri-ke-kanan secara membuta tuli! Sentiasa kenal pasti bahagian −O− (alkohol → alkil) dan bahagian C=O (asid → -anoat)!§§DO NOT read blindly from left to right! Always identify the −O− part (alcohol → alkyl) and the C=O part (acid → -anoate)!"
      },
      {
        id: "t3_9", level: 3, series: "Ester§§Esters", formula: "CH₃COOC₃H₇", answer: "Propil etanoat§§Propyl ethanoate",
        distractors: ["Etil propanoat§§Ethyl propanoate", "Butil metanoat§§Butyl methanoate", "Metil butanoat§§Methyl butanoate"],
        isEster: true,
        nodes: [nd("a", 1, 1, 3, "C", "alc"), nd("b", 2, 1, 2, "C", "alc"), nd("c", 3, 1, 1, "C", "alc"), nd("o2", 4, 1, 0, "O", "fg"), nd("d", 5, 1, 1, "C", "acid"), nd("o1", 5, 0, 0, "O", "fg"), nd("e", 6, 1, 2, "C", "acid")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "o2", 1], ["o2", "d", 1], ["d", "o1", 2], ["d", "e", 1]],
        steps: [
          "1. PERANGKAP ESTER TERBALIK #2! Kumpulan −O− terletak di sebelah kiri kumpulan C=O.§§1. REVERSED ESTER TRAP #2! The −O− group is on the left of the C=O group.",
          "2. Bahagian Alkohol (kiri, terikat pada −O−): 3 atom karbon (CH₃−CH₂−CH₂−) → 'Propil'.§§2. Alcohol Part (left, bonded to −O−): 3 carbon atoms (CH₃−CH₂−CH₂−) → 'Propyl'.",
          "3. Bahagian Asid (kanan, mengandungi C=O): 2 atom karbon (−CO−CH₃) → 'etanoat'.§§3. Acid Part (right, contains C=O): 2 carbon atoms (−CO−CH₃) → 'ethanoate'.",
          "4. Nama IUPAC Tepat: Propil etanoat.§§4. Exact IUPAC Name: Propyl ethanoate."
        ],
        trap: "Pelajar yang tidak memeriksa kedudukan C=O sering tertukar antara Propil etanoat dan Etil propanoat!§§Students who fail to check the C=O position often confuse Propyl ethanoate with Ethyl propanoate!"
      },
      {
        id: "t3_10", level: 3, series: "Alkana§§Alkanes", formula: "C₈H₁₈", answer: "3-etil-2-metilpentana§§3-ethyl-2-methylpentane",
        distractors: ["2-metil-3-etilpentana§§2-methyl-3-ethylpentane", "3-etil-4-metilpentana§§3-ethyl-4-methylpentane", "3-isopropilpentana§§3-isopropylpentane"],
        nodes: [nd("a", 1, 1, 1), nd("b", 2, 1, 2), nd("c", 3, 1, 3), nd("d", 4, 1, 4), nd("e", 5, 1, 5), nd("m", 2, 0, 0, "C", "branch"), nd("f", 3, 2, 0, "C", "branch"), nd("g", 3, 3, 0, "C", "branch")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["d", "e", 1], ["b", "m", 1], ["c", "f", 1], ["f", "g", 1]],
        steps: [
          "1. Rantai Terpanjang: 5 atom karbon → 'pentana'.§§1. Longest Chain: 5 carbon atoms → 'pentane'.",
          "2. Penomboran: Dari kiri memberi cabang pada C2 dan C3 (jumlah 2+3 = 5, lebih kecil daripada kanan 3+4 = 7).§§2. Numbering: From left gives branches at C2 and C3 (sum 2+3 = 5, smaller than right 3+4 = 7).",
          "3. PERANGKAP SUSUNAN ABJAD: Terdapat cabang 'metil' (C2) dan 'etil' (C3). Mengikut IUPAC, cabang MESTI disusun mengikut ABJAD ('e' sebelum 'm'), BUKAN mengikut susunan nombor!§§3. ALPHABETICAL ORDER TRAP: There are 'methyl' (C2) and 'ethyl' (C3) branches. Under IUPAC, branches MUST be listed ALPHABETICALLY ('e' before 'm'), NOT by number order!",
          "4. Nama IUPAC Tepat: 3-etil-2-metilpentana.§§4. Exact IUPAC Name: 3-ethyl-2-methylpentane."
        ],
        trap: "Walaupun nombor 2 lebih kecil daripada 3, huruf 'e' (etil) WAJIB ditulis sebelum huruf 'm' (metil)!§§Even though 2 is smaller than 3, the letter 'e' (ethyl) MUST be written before 'm' (methyl)!"
      },
      {
        id: "t3_11", level: 3, series: "Alkana§§Alkanes", formula: "C₈H₁₈", answer: "2,2,4-trimetilpentana§§2,2,4-trimethylpentane",
        distractors: ["2,4,4-trimetilpentana§§2,4,4-trimethylpentane", "2,4-trimetilpentana§§2,4-trimethylpentane", "2,2-dimetil-4-metilpentana§§2,2-dimethyl-4-methylpentane"],
        nodes: [nd("a", 1, 1, 5), nd("b", 2, 1, 4), nd("c", 3, 1, 3), nd("d", 4, 1, 2), nd("e", 5, 1, 1), nd("m1", 2, 0, 0, "C", "branch"), nd("m2", 4, 0, 0, "C", "branch"), nd("m3", 4, 2, 0, "C", "branch")],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["d", "e", 1], ["b", "m1", 1], ["d", "m2", 1], ["d", "m3", 1]],
        steps: [
          "1. Rantai Terpanjang: 5 atom karbon → 'pentana'.§§1. Longest Chain: 5 carbon atoms → 'pentane'.",
          "2. Cabang: 3 kumpulan metil → gunakan awalan 'tri-' ('trimetil').§§2. Branches: 3 methyl groups → use prefix 'tri-' ('trimethyl').",
          "3. PERANGKAP SET LOKAN TERKECIL: Dari kiri = (2,4,4); dari KANAN = (2,2,4). Pada titik perbezaan pertama, 2 < 4 → WAJIB nombor dari kanan!§§3. LOWEST LOCANT SET TRAP: From left = (2,4,4); from RIGHT = (2,2,4). At the first point of difference, 2 < 4 → MUST number from the right!",
          "4. Nama IUPAC Tepat: 2,2,4-trimetilpentana.§§4. Exact IUPAC Name: 2,2,4-trimethylpentane."
        ],
        trap: "Apabila terdapat cabang pada kedua-dua hujung pada jarak sama (C2), pilih hujung yang mempunyai LEBIH BANYAK cabang!§§When branches appear at equal distance from both ends (C2), choose the end with MORE branches!"
      },
      {
        id: "t3_12", level: 3, series: "Asid Karboksilik§§Carboxylic Acids", formula: "C₄H₉COOH", answer: "Asid 2-metilbutanoik§§2-methylbutanoic acid",
        distractors: ["Asid 2-etilpropanoik§§2-ethylpropanoic acid", "Asid 3-metilbutanoik§§3-methylbutanoic acid", "Asid pentanoik§§Pentanoic acid"],
        nodes: [nd("a", 2, 1, 0, "C", "branch"), nd("b", 3, 1, 2), nd("c", 4, 1, 1), nd("o1", 4, 0, 0, "O", "fg"), nd("o2", 5, 1, 0, "O", "fg"), nd("d", 3, 2, 3), nd("e", 3, 3, 4)],
        bonds: [["a", "b", 1], ["b", "c", 1], ["c", "o1", 2], ["c", "o2", 1], ["b", "d", 1], ["d", "e", 1]],
        steps: [
          "1. PERANGKAP BERGANDA (−COOH di kanan + rantai bengkok ke bawah)! Atom karbon dalam −COOH WAJIB menjadi C1.§§1. DOUBLE TRAP (−COOH on right + downward bent chain)! The carbon atom in −COOH MUST be C1.",
          "2. Jejak rantai terpanjang bermula daripada C1: C1(kanan) → C2(tengah) → C3 → C4(bawah) = 4 atom karbon ('Asid butanoik')!§§2. Trace the longest chain starting from C1: C1(right) → C2(middle) → C3 → C4(bottom) = 4 carbon atoms ('Butanoic acid')!",
          "3. Kumpulan −CH₃ di sebelah kiri ialah cabang metil pada C2.§§3. The −CH₃ group on the left is a methyl branch at C2.",
          "4. Nama IUPAC Tepat: Asid 2-metilbutanoik.§§4. Exact IUPAC Name: 2-methylbutanoic acid."
        ],
        trap: "Ramai menyangka rantai utama cuma 3 karbon melintang lalu menulis 'Asid 2-etilpropanoik' — SALAH!§§Many think the main chain is only 3 horizontal carbons and write '2-ethylpropanoic acid' — WRONG!"
      }
    ];

    function normalizeIupac(str) {
      let s = String(str || "");
      if (s.includes("§§")) s = s.split("§§")[0];
      s = s
        .trim()
        .toLowerCase()
        .replace(/[–—−]/g, "-")
        .replace(/\s*-\s*/g, "-")
        .replace(/\s*,\s*/g, ",")
        .replace(/\s+/g, " ");
      // Sokong padanan nama IUPAC Bahasa Inggeris (cth: "ethanoic acid", "2-methylbutane", "ethyl ethanoate")
      if (/^(.+?)\s+acid$/.test(s)) {
        s = "asid " + s.replace(/\s+acid$/, "");
      }
      return s
        .replace(/methyl/g, "metil")
        .replace(/ethyl/g, "etil")
        .replace(/propyl/g, "propil")
        .replace(/butyl/g, "butil")
        .replace(/pentyl/g, "pentil")
        .replace(/hexyl/g, "heksil")
        .replace(/meth/g, "met")
        .replace(/eth/g, "et")
        .replace(/hex/g, "heks")
        .replace(/oct/g, "okt")
        .replace(/oic\b/g, "oik")
        .replace(/oate\b/g, "oat")
        .replace(/ene\b/g, "ena")
        .replace(/yne\b/g, "una")
        .replace(/ane\b/g, "ana");
    }

    function renderGridStructure(q, reveal, expanded) {
      const cols = q.nodes.map((x) => x.c);
      const rows = q.nodes.map((x) => x.r);
      const minC = Math.min(...cols), maxC = Math.max(...cols);
      const minR = Math.min(...rows), maxR = Math.max(...rows);
      const spanC = maxC - minC + 1;
      const spanR = maxR - minR + 1;
      const stepX = spanC >= 6 ? 104 : 112;
      const stepY = spanR >= 4 ? 84 : 96;
      const svgW = 760;
      const svgH = Math.max(300, spanR * stepY + 110);
      const offX = Math.round((svgW - (spanC - 1) * stepX) / 2);
      const offY = Math.round((svgH - (spanR - 1) * stepY) / 2);

      const mapById = {};
      const pos = {};
      const bondSum = {};
      const adj = {};
      q.nodes.forEach((node) => {
        mapById[node.id] = node;
        pos[node.id] = { x: offX + (node.c - minC) * stepX, y: offY + (node.r - minR) * stepY };
        bondSum[node.id] = 0;
        adj[node.id] = [];
      });
      q.bonds.forEach(([u, v, ord]) => {
        bondSum[u] += ord;
        bondSum[v] += ord;
        adj[u].push(v);
        adj[v].push(u);
      });

      const glows = [];
      const lines = [];
      const atoms = [];
      const badges = [];

      const drawBond = (x1, y1, x2, y2, order, col) => {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const nx = -Math.sin(ang), ny = Math.cos(ang);
        if (order === 1) {
          lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.7" stroke-linecap="round"/>`);
        } else if (order === 2) {
          const d = 4.2;
          lines.push(`<line x1="${x1 + nx * d}" y1="${y1 + ny * d}" x2="${x2 + nx * d}" y2="${y2 + ny * d}" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>`);
          lines.push(`<line x1="${x1 - nx * d}" y1="${y1 - ny * d}" x2="${x2 - nx * d}" y2="${y2 - ny * d}" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>`);
        } else {
          const d = 5.6;
          lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>`);
          lines.push(`<line x1="${x1 + nx * d}" y1="${y1 + ny * d}" x2="${x2 + nx * d}" y2="${y2 + ny * d}" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>`);
          lines.push(`<line x1="${x1 - nx * d}" y1="${y1 - ny * d}" x2="${x2 - nx * d}" y2="${y2 - ny * d}" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>`);
        }
      };

      const drawNode = (x, y, txt, fill, stroke, txtCol, r = 13.5) => {
        atoms.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>`);
        atoms.push(`<text x="${x}" y="${y + 4.3}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="${txt.length > 2 ? 9.5 : 12.5}" font-weight="800" fill="${txtCol}">${txt}</text>`);
      };

      // Draw bonds + reveal highlight along parent chain
      q.bonds.forEach(([u, v, ord]) => {
        const nu = mapById[u], nv = mapById[v];
        const p1 = pos[u], p2 = pos[v];
        const isMainPair = reveal && nu.mainNum > 0 && nv.mainNum > 0 && Math.abs(nu.mainNum - nv.mainNum) === 1 && nu.role === nv.role;
        if (isMainPair) {
          const gCol = q.isEster ? (nu.role === "acid" ? "rgba(251,113,133,0.34)" : "rgba(52,211,153,0.34)") : "rgba(56,189,248,0.34)";
          glows.push(`<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${gCol}" stroke-width="16" stroke-linecap="round"/>`);
        }
        let bCol = "#94a3b8";
        if (ord > 1) bCol = (nu.sym === "O" || nv.sym === "O") ? "#fb7185" : "#34d399";
        else if (nu.sym === "O" || nv.sym === "O") bCol = "#34d399";
        else if (reveal && (nu.role === "branch" || nv.role === "branch")) bCol = "#fbbf24";
        else if (isMainPair) bCol = q.isEster ? (nu.role === "acid" ? "#fda4af" : "#6ee7b7") : "#38bdf8";
        drawBond(p1.x, p1.y, p2.x, p2.y, ord, bCol);
      });

      // Draw atoms + Hydrogens
      q.nodes.forEach((node) => {
        const { x, y } = pos[node.id];
        const maxVal = node.sym === "O" ? 2 : 4;
        const hCnt = Math.max(0, maxVal - bondSum[node.id]);

        if (expanded) {
          // Determine occupied directions
          const used = { L: false, R: false, U: false, D: false };
          adj[node.id].forEach((nbId) => {
            const nb = mapById[nbId];
            if (nb.c < node.c) used.L = true;
            if (nb.c > node.c) used.R = true;
            if (nb.r < node.r) used.U = true;
            if (nb.r > node.r) used.D = true;
          });
          const freeDirs = [];
          if (!used.U) freeDirs.push([0, -1]);
          if (!used.D) freeDirs.push([0, 1]);
          if (!used.L) freeDirs.push([-1, 0]);
          if (!used.R) freeDirs.push([1, 0]);

          const hLen = 34;
          const hCoords = [];
          if (hCnt === 1 && freeDirs.length >= 1) {
            hCoords.push([x + freeDirs[0][0] * hLen, y + freeDirs[0][1] * hLen]);
          } else if (hCnt === 2 && freeDirs.length >= 2) {
            hCoords.push([x + freeDirs[0][0] * hLen, y + freeDirs[0][1] * hLen]);
            hCoords.push([x + freeDirs[1][0] * hLen, y + freeDirs[1][1] * hLen]);
          } else if (hCnt === 2 && freeDirs.length === 1) {
            const [dx, dy] = freeDirs[0];
            if (dx !== 0) {
              hCoords.push([x + dx * 32, y - 20], [x + dx * 32, y + 20]);
            } else {
              hCoords.push([x - 20, y + dy * 32], [x + 20, y + dy * 32]);
            }
          } else if (hCnt === 3 && freeDirs.length >= 3) {
            for (let k = 0; k < 3; k++) hCoords.push([x + freeDirs[k][0] * hLen, y + freeDirs[k][1] * hLen]);
          } else if (hCnt > 0) {
            // Fallback radial spread
            for (let k = 0; k < hCnt; k++) {
              const a = (-Math.PI / 2) + (k * Math.PI * 2) / Math.max(hCnt, 3) + 0.4;
              hCoords.push([x + Math.round(Math.cos(a) * 32), y + Math.round(Math.sin(a) * 32)]);
            }
          }

          hCoords.forEach(([hx, hy]) => {
            drawBond(x, y, hx, hy, 1, "#64748b");
            drawNode(hx, hy, "H", "#1e293b", "#64748b", "#cbd5e1", 9.5);
          });

          const isO = node.sym === "O";
          const fill = isO ? (bondSum[node.id] === 2 && adj[node.id].length === 1 ? "#4c0519" : "#064e3b")
            : (reveal && node.role === "branch" ? "#451a03" : "#0f172a");
          const stroke = isO ? (bondSum[node.id] === 2 && adj[node.id].length === 1 ? "#fb7185" : "#34d399")
            : (reveal && node.role === "branch" ? "#fbbf24" : (reveal && q.isEster && node.role === "acid" ? "#fb7185" : (reveal && q.isEster && node.role === "alc" ? "#34d399" : "#38bdf8")));
          drawNode(x, y, node.sym, fill, stroke, "#f8fafc", 13);
        } else {
          // Condensed mode: CH3, CH2, CH, C, OH, O
          const lbl = node.sym === "O"
            ? (hCnt === 1 ? "OH" : "O")
            : (hCnt === 0 ? "C" : hCnt === 1 ? "CH" : `CH${subN(hCnt)}`);
          const isO = node.sym === "O";
          const fill = isO ? (hCnt === 0 && adj[node.id].length === 1 ? "#4c0519" : "#064e3b")
            : (reveal && node.role === "branch" ? "#451a03" : "#0f172a");
          const stroke = isO ? (hCnt === 0 && adj[node.id].length === 1 ? "#fb7185" : "#34d399")
            : (reveal && node.role === "branch" ? "#fbbf24" : (reveal && q.isEster && node.role === "acid" ? "#fb7185" : (reveal && q.isEster && node.role === "alc" ? "#34d399" : "#38bdf8")));
          drawNode(x, y, lbl, fill, stroke, "#f8fafc", lbl.length >= 3 ? 17 : 14);
        }

        // IUPAC carbon numbering badges (revealed after answer or hint)
        if (reveal && node.mainNum > 0) {
          const bFill = q.isEster ? (node.role === "acid" ? "#e11d48" : "#059669") : "#2563eb";
          badges.push(`<circle cx="${x + 17}" cy="${y - 16}" r="9" fill="${bFill}" stroke="#020617" stroke-width="1.3"/><text x="${x + 17}" y="${y - 12.6}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="800" fill="#fff">${node.mainNum}</text>`);
        }
      });

      const legend = reveal
        ? (q.isEster
            ? `Petunjuk Ester / Ester Key: <tspan fill="#34d399" font-weight="700">● Alkil / Alkyl (−O−)</tspan>  <tspan fill="#fb7185" font-weight="700">● Alkanoat / Alkanoate (C=O)</tspan>`
            : `Petunjuk IUPAC / Key: <tspan fill="#38bdf8" font-weight="700">● Rantai Utama / Main Chain (1,2,3...)</tspan>  <tspan fill="#fbbf24" font-weight="700">● Cabang / Branch</tspan>  <tspan fill="#34d399" font-weight="700">● Kumpulan Berfungsi / Functional Group</tspan>`)
        : `Semak rantai terpanjang (termasuk yang membengkok!) & penomboran terkecil / Check longest chain (incl. bent!) & lowest numbering.`;

      return `
        <svg viewBox="0 0 ${svgW} ${svgH}" style="width:100%;height:auto;display:block;border-radius:12px;background:#020617;border:1px solid #334155;" role="img" aria-label="Struktur Sebatian Karbon Soalan IUPAC / Carbon Compound Structure IUPAC Question">
          ${glows.join("")}
          ${lines.join("")}
          ${atoms.join("")}
          ${badges.join("")}
          <text x="16" y="${svgH - 12}" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" fill="#94a3b8">${legend}</text>
        </svg>
      `;
    }

    let levelFilter = "ALL"; // "ALL" | "1" | "2" | "3"
    let inputMode = "mcq"; // "mcq" | "type"
    let expanded = true;
    let pool = QUESTIONS.slice();
    let qIdx = 0;
    let curOpts = [];
    let answered = false;
    let userAns = "";
    let isCorrect = false;
    let showHint = false;
    let score = 0;
    let attempts = 0;
    let streak = 0;

    function rebuildPool(keepShuffle = true) {
      pool = levelFilter === "ALL" ? QUESTIONS.slice() : QUESTIONS.filter((q) => String(q.level) === levelFilter);
      if (keepShuffle) pool.sort(() => Math.random() - 0.5);
      qIdx = 0;
      loadCurrent();
    }

    function loadCurrent() {
      const q = pool[qIdx];
      curOpts = [q.answer, ...q.distractors].sort(() => Math.random() - 0.5);
      answered = false;
      userAns = "";
      isCorrect = false;
      showHint = false;
    }

    rebuildPool(false);

    function render() {
      const q = pool[qIdx];
      const lvlBadge = q.level === 1
        ? `<span class="hero-pill pill-lime">🟢 Tahap 1: Asas <em class="bi-en-inline">Level 1: Basic</em></span>`
        : q.level === 2
          ? `<span class="hero-pill pill-amber">🟡 Tahap 2: Sederhana <em class="bi-en-inline">Level 2: Intermediate</em></span>`
          : `<span class="hero-pill" style="background:rgba(244,63,94,0.22);color:#fda4af;border-color:rgba(244,63,94,0.45);">🔴 Tahap 3: KBAT / Perangkap SPM <em class="bi-en-inline">Level 3: HOTS / SPM Traps</em></span>`;

      el.innerHTML = `
        <div class="sim-dark-stage stack-md">
          <!-- Bar Kawalan Tahap & Mod -->
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
            <div class="btn-row">
              <button data-lv="ALL" class="btn btn-sm ${levelFilter === "ALL" ? "btn-lime" : "btn-dark"} iup-lv" type="button">Semua <em class="bi-en-inline">All</em> (${QUESTIONS.length})</button>
              <button data-lv="1" class="btn btn-sm ${levelFilter === "1" ? "btn-lime" : "btn-dark"} iup-lv" type="button">🟢 Asas <em class="bi-en-inline">Basic</em> (6)</button>
              <button data-lv="2" class="btn btn-sm ${levelFilter === "2" ? "btn-lime" : "btn-dark"} iup-lv" type="button">🟡 Sederhana <em class="bi-en-inline">Intermediate</em> (8)</button>
              <button data-lv="3" class="btn btn-sm ${levelFilter === "3" ? "btn-pink" : "btn-dark"} iup-lv" type="button">🔴 Tahap Tinggi / Perangkap <em class="bi-en-inline">HOTS / Traps</em> (12)</button>
            </div>
            <div class="btn-row">
              <button id="iupModeBtn" class="btn btn-brand btn-sm" type="button">${inputMode === "mcq" ? "⌨️ Tukar ke Mod Taip Sendiri <em class=\"bi-en-inline\">Switch to Type-In</em>" : "☑️ Tukar ke Aneka Pilihan <em class=\"bi-en-inline\">Switch to MCQ</em>"}</button>
              <button id="iupExpBtn" class="btn btn-dark btn-sm" type="button">${expanded ? "Paparan: Struktur Penuh (H) <em class=\"bi-en-inline\">View: Full</em>" : "Paparan: Ringkas (CH₃/CH₂) <em class=\"bi-en-inline\">View: Condensed</em>"}</button>
            </div>
          </div>

          <!-- Header Status & Skor -->
          <div class="sim-subpanel" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;padding:0.65rem 0.9rem;">
            <div class="btn-row">
              ${lvlBadge}
              <span class="hero-pill pill-white">Soalan <em class="bi-en-inline">Question</em> ${qIdx + 1} / ${pool.length}</span>
              <span class="hero-pill pill-pink">Formula: ${q.formula}</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.82rem;color:#c8ff2e;font-weight:700;">
              Skor <em class="bi-en-inline">Score</em>: ${score}/${attempts} &nbsp;|&nbsp; Rentetan <em class="bi-en-inline">Streak</em>: 🔥 ${streak}
            </div>
          </div>

          <!-- Kanvas SVG Struktur -->
          <div>${renderGridStructure(q, answered || showHint, expanded)}</div>

          <!-- Kawasan Jawapan -->
          <div class="sim-subpanel stack-sm">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.45rem;">
              <strong style="color:#f8fafc;font-size:0.9rem;">Namakan sebatian karbon di atas mengikut sistem penamaan IUPAC <em class="bi-en-inline">Name the carbon compound above using IUPAC naming</em>:</strong>
              ${!answered ? `<button id="iupHintBtn" class="btn btn-dark btn-sm" type="button">${showHint ? "🙈 Sembunyi Sorotan Rantai <em class=\"bi-en-inline\">Hide Chain Highlight</em>" : "💡 Dedah Rantai Utama &amp; Nombor <em class=\"bi-en-inline\">Reveal Main Chain &amp; Numbers</em>"}</button>` : ""}
            </div>

            ${inputMode === "mcq" ? `
              <div class="grid-2">
                ${curOpts.map((opt) => {
                  let cls = "btn-dark";
                  if (answered) {
                    if (opt === q.answer) cls = "btn-lime";
                    else if (opt === userAns) cls = "btn-danger";
                  }
                  return `<button type="button" data-opt="${escapeRaw(opt)}" class="btn btn-sm ${cls} iup-opt" ${answered ? "disabled" : ""} style="justify-content:flex-start;text-align:left;padding:0.68rem 0.9rem;font-size:0.86rem;">${biInline(opt, true)}</button>`;
                }).join("")}
              </div>
            ` : `
              <div class="btn-row" style="align-items:stretch;">
                <input id="iupTypeInput" type="text" class="input-field" style="flex:1;min-width:200px;" placeholder="Taip nama IUPAC (BM/EN, cth: 3-metilpentana / 3-methylpentane)..." value="${escapeRaw(userAns)}" ${answered ? "disabled" : ""} />
                <button id="iupTypeCheck" class="btn btn-lime btn-sm" type="button" ${answered ? "disabled" : ""}>Semak Jawapan <em class="bi-en-inline">Check Answer</em></button>
              </div>
            `}
          </div>

          <!-- Maklum Balas & Penerangan 5 Langkah IUPAC -->
          ${answered ? `
            <div class="sim-subpanel stack-sm" style="border:2px solid ${isCorrect ? "#22c55e" : "#f43f5e"};background:${isCorrect ? "rgba(22,163,74,0.14)" : "rgba(244,63,94,0.14)"};">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
                <strong style="color:${isCorrect ? "#4ade80" : "#fda4af"};font-size:0.95rem;">
                  ${isCorrect ? `✅ TEPAT SEKALI! <em class="bi-en-inline">SPOT ON!</em> Nama IUPAC <em class="bi-en-inline">IUPAC Name</em>: ${biInline(q.answer, true)}` : `❌ Kurang Tepat. Jawapan IUPAC Sebenar <em class="bi-en-inline">Actual IUPAC Answer</em>: ${biInline(q.answer, true)}`}
                </strong>
                <span class="hero-pill pill-white">Siri <em class="bi-en-inline">Series</em>: ${biInline(q.series, true)}</span>
              </div>
              <div style="background:rgba(2,6,23,0.72);padding:0.75rem 0.9rem;border-radius:10px;font-size:0.83rem;color:#e2e8f0;line-height:1.58;">
                <strong style="color:#38bdf8;display:block;margin-bottom:0.3rem;">📐 Penerangan Menyeluruh Penamaan IUPAC <em class="bi-en-inline">Comprehensive IUPAC Naming Explanation</em>:</strong>
                ${q.steps.map((s) => `<p style="margin:0.25rem 0;">${escapeHtml(s)}</p>`).join("")}
              </div>
              <div style="background:rgba(245,158,11,0.14);border-left:4px solid #f59e0b;padding:0.6rem 0.8rem;border-radius:8px;font-size:0.81rem;color:#fde68a;">
                <strong>⚠️ Awas Perangkap SPM <em class="bi-en-inline">Beware SPM Trap</em>:</strong><br/>${escapeHtml(q.trap)}
              </div>
              <div class="btn-row">
                <button id="iupPrevQ" class="btn btn-dark btn-sm" type="button" ${qIdx === 0 ? "disabled" : ""}>&larr; Soalan Sebelum <em class="bi-en-inline">Previous</em></button>
                <button id="iupNextQ" class="btn btn-lime btn-sm" type="button">${qIdx < pool.length - 1 ? "Soalan Seterusnya <em class=\"bi-en-inline\">Next Question</em> &rarr;" : "🔄 Kocok &amp; Mula Pusingan Baharu <em class=\"bi-en-inline\">Shuffle &amp; Restart</em>"}</button>
              </div>
            </div>
          ` : `
            <div class="btn-row" style="justify-content:space-between;">
              <small style="color:#94a3b8;font-size:0.78rem;">💡 Tip: Untuk soalan Tahap 3, rantai terpanjang mungkin <strong>membengkok (L/Z/U)</strong> atau ester ditulis <strong>terbalik (R'−O−CO−R)</strong>!<span class="bi-en">Tip: For Level 3 questions, the longest chain may <strong>bend (L/Z/U)</strong> or esters may be drawn <strong>reversed (R'−O−CO−R)</strong>!</span></small>
              <button id="iupSkipQ" class="btn btn-dark btn-sm" type="button">Langkau <em class="bi-en-inline">Skip</em> &rarr;</button>
            </div>
          `}
        </div>
      `;

      el.querySelectorAll(".iup-lv").forEach((b) => b.addEventListener("click", () => { levelFilter = b.dataset.lv; rebuildPool(true); render(); }));
      el.querySelector("#iupModeBtn").addEventListener("click", () => { inputMode = inputMode === "mcq" ? "type" : "mcq"; render(); });
      el.querySelector("#iupExpBtn").addEventListener("click", () => { expanded = !expanded; render(); });
      const hb = el.querySelector("#iupHintBtn"); if (hb) hb.addEventListener("click", () => { showHint = !showHint; render(); });
      const sk = el.querySelector("#iupSkipQ"); if (sk) sk.addEventListener("click", () => { qIdx = (qIdx + 1) % pool.length; loadCurrent(); render(); });

      function submitAnswer(val) {
        if (answered) return;
        userAns = val;
        answered = true;
        attempts++;
        isCorrect = normalizeIupac(val) === normalizeIupac(q.answer);
        if (isCorrect) { score++; streak++; } else { streak = 0; }
        render();
      }

      el.querySelectorAll(".iup-opt").forEach((b) => b.addEventListener("click", () => submitAnswer(b.dataset.opt)));
      const tBtn = el.querySelector("#iupTypeCheck");
      const tInp = el.querySelector("#iupTypeInput");
      if (tBtn && tInp) {
        tBtn.addEventListener("click", () => { if (tInp.value.trim()) submitAnswer(tInp.value); });
        tInp.addEventListener("keydown", (e) => { if (e.key === "Enter" && tInp.value.trim()) submitAnswer(tInp.value); });
      }
      const prev = el.querySelector("#iupPrevQ"); if (prev) prev.addEventListener("click", () => { if (qIdx > 0) { qIdx--; loadCurrent(); render(); } });
      const nxt = el.querySelector("#iupNextQ");
      if (nxt) nxt.addEventListener("click", () => {
        if (qIdx < pool.length - 1) { qIdx++; loadCurrent(); render(); }
        else { rebuildPool(true); render(); }
      });
    }

    render();
  }

  window.KIMIA_SIMS = {
    stopAnimations,
    disposeContainer,
    mountProceduralAmaliSim,
    AMALI_SIM_MAP: {
      "1.2.2": "solubility_temp_3d", "2.1.3": "naphthalene_3d", "3.3.2": "emp_formula_3d", "3.3.3": "emp_formula_3d",
      "4.4.2": "group1_17_3d", "4.6.2": "period3_oxides_3d", "5.7.1": "ionic_cov_3d",
      "6.1.3": "acid_alkali_water_3d", "6.2.3": "ph_conc_3d", "6.4.1": "acid_chem_3d", "6.4.2": "alkali_chem_3d",
      "6.6.2": "std_solution_3d", "6.7.2": "titration_3d", "6.9.1": "salt_solubility_3d", "6.9.2": "salt_prep_3d",
      "6.9.3": "insoluble_salt_3d", "6.9.4": "continuous_var_3d", "6.10.2": "heat_salt_3d", "6.11.1": "qual_analysis_3d",
      "7.1.3": "rate_size_cat_3d", "7.2.1": "rate_temp_3d", "8.1.2": "alloy_hardness_3d",
      "9.1.1": "utube_redox_3d", "9.1.2": "iron_ion_3d", "9.1.3": "displacement_3d",
      "9.3.1": "galvanic_3d", "9.4.2": "electrolysis_3d", "9.4.3": "electrolysis_factors_3d", "9.4.5": "electrolysis_factors_3d",
      "9.6.1": "metal_corrosion_3d", "9.6.2": "rusting_3d",
      "10.1.2": "petroleum_distill_3d", "10.3.1": "alkane_alkene_3d", "10.3.2": "ester_ox_3d",
      "11.1.1": "exo_endo_3d", "11.2.1": "heat_prec_disp_3d", "11.2.2": "heat_prec_disp_3d", "11.2.3": "heat_neut_3d", "11.2.4": "heat_combustion_3d",
      "12.1.2": "nylon_synthesis_3d", "12.2.2": "latex_3d", "12.2.2b": "latex_dipping_3d", "12.2.3": "vulcanization_3d", "12.2.4": "vulcanization_3d",
      "13.2.2": "saponification_3d", "13.2.3": "soap_detergent_3d"
    },
    SIM_HANDLERS: {
      safety: mountSolubilityTemp3DSim,
      solubility_temp_3d: mountSolubilityTemp3DSim,
      safety_waste: mountSafetySim,
      naphthalene_lab: mountNaphthaleneLabSim,
      subatom: mountSubatomSim,
      emp_formula_lab: mountEmpFormulaLabSim,
      mol: mountMolSuiteSim,
      group1_lab: mountGroup1LabSim,
      period3_oxides: mountPeriod3Oxides3DSim,
      period3_oxides_3d: mountPeriod3Oxides3DSim,
      jadual: mountPeriodicSim,
      ionic_cov_lab: mountIonicCovLabSim,
      ikatan: mountBondSim,
      acid_alkali_water: mountAcidAlkaliWater3DSim,
      acid_alkali_water_3d: mountAcidAlkaliWater3DSim,
      acid_alkali_chem: mountAcidAlkaliChemSmart,
      acid_chem_3d: mountAcidChem3DSim,
      alkali_chem_3d: mountAlkaliChem3DSim,
      alkali_chem_2d: mountAlkaliChem3DSim,
      std_solution_lab: mountStdSolution3DSim,
      std_solution_3d: mountStdSolution3DSim,
      titration_3d: mountTitration3DSim,
      titration: mountTitrationSim,
      salt_prep_3d: mountSaltPrep3DSim,
      salt_prep_lab: mountSaltPrepSmart,
      salt_solubility_3d: mountSaltSolubility3DSim,
      insoluble_salt_3d: mountInsolubleSalt3DSim,
      ionic_eq_lab: mountIonicEquationLabSim,
      continuous_var_lab: mountContinuousVar3DSim,
      continuous_var_3d: mountContinuousVar3DSim,
      heat_gas_lab: mountHeatGasLabSim,
      qual_analysis_3d: mountQualAnalysis3DSim,
      garam: mountPhConcentration3DSim,
      ph_conc_3d: mountPhConcentration3DSim,
      garam_qual_2d: mountSaltSim,
      rate_temp_3d: mountRateTemp3DSim,
      rate_conc_3d: mountRateConc3DSim,
      collision: mountCollisionSim,
      alloy_hardness_lab: mountAlloyHardness3DSim,
      alloy_hardness_3d: mountAlloyHardness3DSim,
      aloi: mountAlloySim,
      redox_reactions_lab: mountRedoxSmart,
      utube_redox_3d: mountUTubeRedox3DSim,
      iron_ion_3d: mountIronIon3DSim,
      galvanic_3d: mountGalvanic3DSim,
      galvanic: mountGalvanicSim,
      electrolysis_3d: mountElectrolysis3DSim,
      electrolysis_aq_lab: mountElectrolysisAqLabSim,
      rusting_3d: mountRusting3DSim,
      redoks_suite: mountMetalCorrosion3DSim,
      metal_corrosion_3d: mountMetalCorrosion3DSim,
      organic_lab: mountPetroleumDistill3DSim,
      petroleum_distill_3d: mountPetroleumDistill3DSim,
      organik: mountOrganicSim,
      iupac_naming_lab: mountIupacNamingLabSim,
      heat_neut_3d: mountHeatNeut3DSim,
      termokimia: mountExoEndo3DSim,
      exo_endo_3d: mountExoEndo3DSim,
      vulcanization_3d: mountVulcanization3DSim,
      alkane_alkene_3d: mountAlkaneAlkene3DSim,
      naphthalene_3d: mountNaphthalene3DSim,
      emp_formula_3d: mountEmpFormula3DSim,
      group1_17_3d: mountGroup1173DSim,
      ionic_cov_3d: mountIonicCov3DSim,
      rate_size_cat_3d: mountRateSizeCat3DSim,
      displacement_3d: mountDisplacement3DSim,
      ester_ox_3d: mountEsterOx3DSim,
      heat_prec_disp_3d: mountHeatPrecDisp3DSim,
      latex_3d: mountLatex3DSim,
      soap_detergent_3d: mountSoapDetergent3DSim,
      heat_combustion_3d: mountHeatCombustion3DSim,
      heat_salt_3d: mountHeatSalt3DSim,
      electrolysis_factors_3d: mountElectrolysisFactors3DSim,
      polimer: mountPolimerSmart,
      nylon_synthesis_3d: mountNylonSynthesis3DSim,
      latex_dipping_3d: mountLatexDipping3DSim,
      konsumer: mountSaponification3DSim,
      saponification_3d: mountSaponification3DSim
    }
  };
})();
