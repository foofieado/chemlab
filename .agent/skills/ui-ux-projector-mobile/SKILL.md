---
name: ui-ux-projector-mobile
description: >-
  Guides UI/UX design, CSS styling, and responsive layout work in Mutiara ChemLab
  for three target environments: Classroom LCD Projector Mode, low-spec school lab
  PCs, and student smartphones (<= 768px), including BM/EN/DLP bilingual rendering
  and A4 print views. Use when editing index.html, styles.css, bilingual UI strings,
  themes, navigation bars, modals, or print layouts.
---

# UI/UX — Classroom Projector, Lab PC & Mobile Optimization

Use this skill whenever adding, modifying, or auditing visual components, layouts, themes, typography, or responsive behavior in Mutiara ChemLab ([index.html](../../../index.html), [styles.css](../../../styles.css), [bilingual.js](../../../bilingual.js), [app.js](../../../app.js)).

## 1. Three Mandatory Target Environments

Every UI change must remain legible, fast, and overflow-free across all three environments:

### A. Classroom LCD Projector Mode (`html.projector-mode`)
Activated via `#projectorModeBtn` in [app.js](../../../app.js), which simultaneously applies:
- High-contrast **Lab Paper** light theme (`html:not(.dark)[data-theme="sepia"]`, warm paper `#f6efe0` / `#fffdf7` surface, `#1c140d` ink, `#cbb796` borders)
- Enlarged root font scale (`html.font-scale-lg` = `18px`, vs `md` `16px` / `sm` `14px`)
- Collapsed sidebar (`html.sidebar-collapsed`) for full-width workspace (`max-width: 100%`)

**Rules:**
- Maintain strong contrast (target WCAG AAA >= 7:1 for body text and chemical equations) so rows at the back of a brightly lit classroom/lab can read without squinting.
- Never rely on faint translucent borders or pastel-on-white text; use crisp `1.5px` solid borders in light/sepia modes.
- Keep `html.projector-mode` overrides compatible with the v68 projector & sepia rules near the bottom of [styles.css](../../../styles.css) (check cascade specificity carefully because `html:not(.dark)[data-theme="sepia"]` uses `!important` on core cards/surfaces).
- Ensure toggling Projector Mode off restores `projectorPrevSettings` cleanly without resetting active simulations or form state.

### B. Low-Spec School Lab PCs (Obsidian Dark HUD)
- Dark mode (`html.dark`) uses `#070D19` / `#0E182D` surfaces with cyan/emerald accents.
- **Performance rule:** Avoid expensive `backdrop-filter: blur(...)` on scrolling cards, sidebars, and large containers. Keep `background-attachment: scroll` so low-end lab PCs scroll at 60 fps.
- Preserve keyboard productivity: `Ctrl+K` quick search (`#globalSearchInput`), `Escape` to close modals/popovers, and collapsible sidebar (`#sidebarCollapseBtn`).

### C. Student Smartphones (`<= 768px` & `<= 520px`)
- **Navigation architecture:**
  - `#mobileBottomNav` (`Bab | Nota | Amali | 3D Lab | Kuiz`) MUST be visible (`display: grid !important`) only at `<= 768px` and hidden (`display: none !important`) at `>= 769px`.
  - `#mobileChapterStrip` provides horizontal swipeable chapter pills on mobile.
  - `.cmd-cluster` in the topbar scrolls horizontally (`overflow-x: auto; -webkit-overflow-scrolling: touch`) without breaking header layout.
- **Touch & Safe-Area Rules:**
  - Interactive controls (`.btn`, `.ws-tab-btn`, `.opt-btn`, `.ch-nav-btn`, radio/quiz options) must maintain `min-height: 44px` on mobile.
  - Floating bottom elements (`.back-to-top`, `.toast-container`) and `.workspace` / `.footer` bottom padding must clear `#mobileBottomNav` using `env(safe-area-inset-bottom, 0px)`.
  - Modals must fit within `max-width: calc(100vw - 1.2rem)` with zero horizontal page overflow (`overflow-x`).
  - Chemical equations, data tables, and Periodic Table grids must wrap or sit inside horizontally scrollable wrappers so they never push the viewport wider than `100vw`.

## 2. Smart Bilingual (`BM | EN | DLP`) UI Rules

Mutiara ChemLab uses `<html data-lang="bm|en|dlp" translate="no" class="notranslate">` controlled by [bilingual.js](../../../bilingual.js).

- **Static HTML:** Use paired spans so CSS switches languages instantaneously without re-rendering:
  - Block/stacked (SPM paper style): `<span class="bi-bm">...</span><span class="bi-en">...</span>`
  - Sub-label: `<span class="bi-bm">...</span><em class="bi-en-sub">...</em>`
  - Inline: `<span class="bi-bm-inline">...</span><span class="bi-sep"> </span><em class="bi-en-inline">...</em>`
- **Dynamic JS strings:** Use the `§§` delimiter (`"BM text§§English text"`) and render through `BI.html()`, `BI.inline()`, `BI.pair()`, or `BI.attr()` / `BI.plain()` (for `title`, `aria-label`, `placeholder`, and canvas text).
- **Never hardcode single-language labels** in new UI controls unless they are universal symbols/codes (e.g., `TP1–TP6`, `HCl`, `WEE1015`).
- Test all 3 modes (`BM`, `EN`, `DLP`) to ensure buttons do not wrap awkwardly or clip in `DLP` (the widest mode).

## 3. Themes & Print Views

- Support all 6 colour themes (`data-theme`: `blue`, `emerald`, `purple`, `rose`, `amber`, `sepia`) in both light and dark modes via CSS custom properties (`--bg`, `--surface`, `--ink`, `--muted`, `--border`, `--brand-*`).
- Add `.no-print` to decorative/interactive chrome (topbar, ambient background, mobile bottom nav, back-to-top, toasts).
- Preserve clean A4 print formatting (`@media print` in [styles.css](../../../styles.css) and standalone print templates in [curriculum-kssm.js](../../../curriculum-kssm.js)) for **Pelaporan PBD Kelas (`idMe`)** and **Fail Eviden Panitia Kimia**.

## 4. Verification Checklist

Before finishing any UI/UX edit:
1. Bump the cache-busting query string on `styles.css?v=XX` (and `app.js?v=XX` if JS changed) in [index.html](../../../index.html).
2. Inspect CSS rules at the bottom of [styles.css](../../../styles.css) to confirm new styles are not overridden by earlier/later `!important` blocks.
3. Verify at **360px** (mobile), **768px** (tablet/breakpoint), **1024px**, and **1366px** (classroom laptop/projector):
   - Zero horizontal scroll on `<body>`.
   - `#mobileBottomNav` hidden on desktop, visible with safe clearance on mobile.
   - `Mod Projektor` ON/OFF contrast, text size (`A+`), and sidebar collapse/restore.
   - All 3 language modes (`BM`, `EN`, `DLP`) render without clipped labels or raw `§§` tokens.
