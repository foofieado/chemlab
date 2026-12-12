---
name: pwa-deploy-optimizer
description: >-
  Guides Progressive Web App (PWA) implementation, offline caching, asset loading
  performance optimization, cache-busting, and GitHub Pages subpath deployment
  (/ChemLab/) for Mutiara ChemLab without breaking zero-build static hosting or
  file:// compatibility. Use when adding or updating manifest.webmanifest, sw.js
  Service Worker, icons, script lazy-loading, image compression, or GitHub Pages
  release workflows.
---

# PWA, Performance & GitHub Pages Deployment Optimizer

Use this skill when optimizing Mutiara ChemLab's load speed, implementing or updating PWA offline support, managing cache-busting versions, or preparing releases for **GitHub Pages** (`https://foofieado.github.io/ChemLab/`).

## 1. Hosting & Architecture Constraints

Mutiara ChemLab is a **100% static HTML/CSS/JS** application deployed directly from the `main` branch root (`/`) on GitHub Pages under a repository subpath (`/ChemLab/`):

- **Zero build step:** No bundler, no `npm install`, no TypeScript compilation required to run or deploy.
- **Relative paths ONLY:** Every `<script>`, `<link>`, manifest `start_url`/`scope`, icon `src`, image `src`, and Service Worker cached asset path MUST be relative (`./styles.css`, `./app.js`, `./assets/...`, `./src/components/3d-lab/...`). Root-absolute paths like `/app.js` or `/sw.js` will 404 on `https://foofieado.github.io/ChemLab/`.
- **`file://` fallback safety:** Guard `navigator.serviceWorker.register("./sw.js")` behind `if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1"))` so teachers opening `index.html` directly from a USB drive or local folder see zero errors.
- **Preserve `localStorage` state keys:** Never break `LS_KEY` / `PREV_LS_KEYS` migrations, `mutiaraChemLab_lang`, or `mutiaraChemLab_pbdOfflineQueue` in [app.js](../../../app.js).

## 2. Current Payload Profile & Optimization Priorities

[index.html](../../../index.html) currently loads ~70 synchronous `<script>` tags (~6.2 MB uncompressed):
- **42 Three.js 3D lab modules** (`src/components/3d-lab/*Lab3D.js`: ~2.3 MB) + `ApparatusLibrary.js` (177 KB) + `three.min.js` (608 KB) + `OrbitControls.js` (27 KB)
- **13 ChemQuest packs** (`chemquest/cq-*.js`: ~1.6 MB)
- **Core scripts** (`simulations.js` 750 KB, `data.js` 447 KB, `app.js` 346 KB, `notes-t4.js` 161 KB, `notes-t5.js` 122 KB, `quizzes-bank.js` 127 KB, `curriculum-kssm.js` 114 KB, `styles.css` 156 KB)
- **Static assets** (`assets/infografik-elektrokimia.jpg` 474 KB) + external Google Fonts (`Plus Jakarta Sans`, `Space Grotesk`, `JetBrains Mono`)

### High-Impact Optimizations
1. **On-Demand Lazy Loading (Biggest First-Load Win):**
   - Lazy-load `three.min.js`, `OrbitControls.js`, `ApparatusLibrary.js`, and individual `*Lab3D.js` modules only when a student opens the **Simulasi / 3D Lab** tab or clicks a specific experiment, via a promise-based `<script>` loader with deduplication and clean loading spinner UI.
   - Lazy-load `chemquest/cq-t4-b*.js` / `cq-t5-b*.js` per active chapter (or on search/quiz tab entry) instead of blocking initial parse on all 13 packs.
   - Keep core bootstrap (`bilingual.js`, `data.js`, `curriculum-kssm.js`, `app.js`) minimal so First Contentful Paint is fast on school lab PCs and 3G/4G student phones.
2. **Image & Font Hygiene:**
   - Compress infographics in `assets/` (WebP with JPG fallback or optimized JPG <= 200 KB) and add `loading="lazy" decoding="async"` on non-hero `<img>` tags.
   - Keep Google Fonts non-blocking (`display=swap`) with strong system fallback stacks so the portal works 100% offline in school labs without internet.
3. **Cache-Busting Consistency:**
   - Whenever editing any CSS/JS file, bump its `?v=XX` query string in [index.html](../../../index.html) so browsers and GitHub Pages CDN edges pick up changes without forcing students to press `Ctrl+F5`.

## 3. PWA Implementation Checklist (`manifest.webmanifest` + `sw.js`)

When adding or maintaining PWA installability and offline support:

### A. Web App Manifest (`manifest.webmanifest`)
- Link from [index.html](../../../index.html): `<link rel="manifest" href="./manifest.webmanifest" />`
- Use relative scope & start URL that work on GitHub Pages subpath:
  - `"start_url": "./"`
  - `"scope": "./"`
  - `"display": "standalone"`
  - `"theme_color": "#071124"`, `"background_color": "#070D19"`
- Provide real PNG icons (`192x192`, `512x512`, plus `"purpose": "maskable"`) and `<link rel="apple-touch-icon" href="./assets/icon-192.png">` (inline `data:image/svg+xml` favicons alone do not satisfy Chrome/Android PWA install criteria).
- Ensure launching with `?school=WEE1015` persists school code in `localStorage` so subsequent launches from the home-screen PWA icon remember the student's school!

### B. Service Worker (`sw.js` at repo root)
- **Versioned cache name:** e.g. `const CACHE_NAME = "mutiara-chemlab-v76";` — bump on every release and delete older `mutiara-chemlab-*` caches in the `activate` event.
- **CRITICAL Network-Only Exclusions (NEVER Cache These):**
  - All `script.google.com` and `script.googleusercontent.com` requests (GAS PBD `POST`/`GET` sync and `?action=ping` / `?action=config` must always hit the network or fall back to `mutiaraChemLab_pbdOfflineQueue` in `localStorage`).
  - All `POST` / non-`GET` requests.
  - External PhET Colorado `<iframe>` embeds (allow network pass-through).
- **Caching Strategy for Same-Origin Assets:**
  - **Precache on `install`:** App shell (`./`, `./index.html`, `./styles.css`, core JS files, manifest, icons).
  - **Stale-While-Revalidate (or Cache-First for immutable vendor libs):** Local `.js`, `.css`, `src/components/3d-lab/*`, `chemquest/*`, and `assets/*` — strip or match `?v=` cleanly and return cached `./index.html` for offline navigation requests (`request.mode === "navigate"`).
  - **Safe Updates:** Notify the user via toast when a new Service Worker version is ready (or `skipWaiting()` + `clients.claim()` carefully without interrupting an in-progress quiz/3D lab).

## 4. Pre-Deployment Verification Checklist (GitHub Pages)

Before pushing to `main`:
1. Confirm zero root-absolute URLs (`href="/..."`, `src="/..."`, `fetch("/...")`) exist in HTML, CSS, JS, `manifest.webmanifest`, or `sw.js`.
2. Verify all modified files have bumped `?v=XX` in [index.html](../../../index.html) and matching `CACHE_NAME` in `sw.js` (if present).
3. Run `node --check` on all modified JS files (`app.js`, `sw.js`, etc.) and validate JSON syntax of `manifest.webmanifest`.
4. Test locally over HTTP (e.g., `npx serve .` or VS Code Live Server) AND verify:
   - Offline mode (DevTools → Network → Offline): portal reloads cleanly, 3D labs work with local Three.js, and submitting a quiz queues to `mutiaraChemLab_pbdOfflineQueue` without errors.
   - Online recovery: queued PBD records flush to Google Apps Script automatically.
   - Smart link launch (`?school=WEE1015&lang=dlp`) works without Service Worker swallowing query parameters.
