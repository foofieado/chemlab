---
name: interactive-chem-sim
description: >-
  Guides creation, upgrading, and debugging of Mutiara ChemLab's Three.js 3D
  virtual chemistry labs (42 *Lab3D.js modules and ApparatusLibrary.js) and
  interactive 2D simulations (simulations.js) covering all 46 KSSM Amali Wajib.
  Use when adding or editing 3D apparatus, lab experiments, WebGL rendering,
  procedural geometry, interactive stoichiometry/graphs, or simulation lifecycle.
---

# Interactive 3D & 2D Chemistry Simulation Guide

Use this skill when building, modifying, or fixing virtual lab experiments in `src/components/3d-lab/` or [simulations.js](../../../simulations.js).

## 1. Core Architecture & Constraints

Mutiara ChemLab is **100% static HTML/CSS/JS** with zero build step and must run identically via `file://`, `localhost`, and GitHub Pages (`https://foofieado.github.io/ChemLab/`):

- **Local Three.js vendor only:** Loaded from `src/components/3d-lab/vendor/three.min.js` and `OrbitControls.js` (`window.THREE`, `THREE.OrbitControls`). Do not introduce external CDN imports or ES module `import` statements that fail on `file://`.
- **100% Procedural 3D Geometry:** Never depend on external `.glb`, `.gltf`, `.obj`, or external texture image files. Build all apparatus procedurally using [ApparatusLibrary.js](../../../src/components/3d-lab/ApparatusLibrary.js) (`window.KIMIA_APPARATUS_3D`, currently 49 reusable builders including `createStudioEnvironment`, `createGlassMaterial`, `createLabBench`, `createRetortStand`, `createBurette`, `createConicalFlask`, `createBunsenBurner`, `createThermometer`, `createStopwatch3D`, `createAutoLabHand`, `createLabelSign`, and `disposeObject3D`).
- **46/46 Amali Coverage:** Every compulsory KSSM experiment in [data.js](../../../data.js) maps through [simulations.js](../../../simulations.js) to one of the 42 `*Lab3D.js` modules (or interactive 2D simulation).

## 2. Standard `*Lab3D.js` Module Pattern

Follow the pattern established by [TitrationLab3D.js](../../../src/components/3d-lab/TitrationLab3D.js):

1. **IIFE & Dependency Guard:**
   ```js
   (function (global) {
     "use strict";
     const THREE = global.THREE;
     const OrbitControls = THREE && THREE.OrbitControls;
     const APP = global.KIMIA_APPARATUS_3D;
     if (!THREE || !OrbitControls || !APP) return;
     // ...
     global.KIMIA_<LAB_KEY>_3D = { mount<Name>Lab3D };
   })(window);
   ```
2. **Bilingual `STEP_META`:** Define numbered experiment steps with `short`, `shortEn`, `title`, `titleEn`, `desc`, and `descEn` (or use `window.BI` helpers so live `BM | EN | DLP` language switching works without closing or resetting the 3D scene).
3. **WebGL Setup & Disposal (Critical — Prevents Context Leaks):**
   - Cap pixel ratio to `Math.min(window.devicePixelRatio || 1, 2)` for smooth rendering on low-spec school PCs and mobile GPUs.
   - Use `createStudioEnvironment(renderer)` for realistic borosilicate glass (`MeshPhysicalMaterial`) and metal reflections.
   - Use `ResizeObserver` (with `window.resize` fallback) so collapsing the sidebar or toggling Projector Mode resizes the WebGL canvas smoothly.
   - Configure `OrbitControls` with damping, reasonable `minDistance`/`maxDistance`, and `maxPolarAngle` so users cannot clip beneath the lab bench, and ensure touch rotate/pinch-zoom work cleanly on phones.
   - **Return a `dispose()` function** from `mount<Name>Lab3D(container)` that:
     - Cancels `requestAnimationFrame`
     - Disconnects `ResizeObserver` and removes all DOM/window listeners
     - Calls `controls.dispose()`
     - Calls `APP.disposeObject3D(scene)` and disposes `envRT`
     - Calls `renderer.dispose()` and removes the canvas
4. **Registering in [simulations.js](../../../simulations.js) & [index.html](../../../index.html):**
   - In [simulations.js](../../../simulations.js), always call `disposeContainer(el)` first, set `el.setAttribute("data-sim-cleanup", "true")`, wrap mounting in `try/catch` with a bilingual WebGL error alert fallback, assign `el._simCleanup = cleanup`, and call `registerDisposer(cleanup)`.
   - In [index.html](../../../index.html), load scripts in strict order: `three.min.js` → `OrbitControls.js` → `ApparatusLibrary.js` → `*Lab3D.js` → `simulations.js`.

## 3. KSSM Chemistry & Pedagogical Fidelity

Every simulation must accurately reflect KSSM Form 4 / Form 5 SPM 4541 chemistry:
- **Quantitative Precision:**
  - Burette readings recorded to **2 decimal places** (e.g., `0.00`, `25.00 cm³`) with parallax-free meniscus zoom view and Rough + Trials 1–3 (`Kasar`, `Ulangan 1–3`) where applicable.
  - Thermometers readable to `0.5 °C` / `1.0 °C`; electronic balances to `0.01 g` or `0.0001 g` per experiment.
  - Real-time 2D Canvas graphs (pH curves, cooling/heating curve of naphthalene with flat freezing/melting plateau, volume of gas vs time with steeper initial gradient for higher concentration/temperature/catalyst/smaller size) must match theoretical chemistry trends.
- **Visual & Colour Accuracy:**
  - Accurate indicator colours: phenolphthalein (colourless in acid/neutral → pink in alkali), methyl orange (red in acid → orange at endpoint → yellow in alkali), universal indicator / litmus.
  - Accurate ion/precipitate & redox colours: $\text{Cu}^{2+}$ (blue), $\text{Fe}^{2+}$ (pale green → brown upon oxidation to $\text{Fe}^{3+}$), $\text{MnO}_4^-$ (purple → colourless), $\text{Cr}_2\text{O}_7^{2-}$ (orange → green), halogen water/organic layer colours, $\text{PbI}_2$ (yellow precipitate), $\text{AgCl}$ (white), $\text{BaSO}_4$ (white).
- **Legible 3D Labels:** Use `createLabelSign` with 512px canvas textures and `applySRGB` so reagent bottles and apparatus remain crisp on classroom LCD projectors.
- **Chemical Summary Panel:** Include accurate SPM observations, balanced chemical equation, ionic equation / half-equations, and safety reminder matching `AMALI_SAFETY_MAP` in [curriculum-kssm.js](../../../curriculum-kssm.js).

## 4. Verification Checklist

1. Bump `?v=XX` on modified `*Lab3D.js`, `ApparatusLibrary.js`, and `simulations.js` in [index.html](../../../index.html).
2. Run a syntax check (`node --check <file>`) on every edited JS file.
3. Verify mounting, stepping through all experiment stages, switching to another chapter/tab, and remounting triggers clean `dispose()` with zero console errors or WebGL context-lost warnings.
4. Test responsive canvas resizing in desktop, Projector Mode (collapsed sidebar), and mobile (`360px`) viewports, plus live `BM | EN | DLP` switching.
