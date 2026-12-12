# -*- coding: utf-8 -*-
"""
Mutiara ChemLab — Penjana Rajah Kimia Beresolusi Tinggi (300 DPI)
Menjana rajah vektor/graf bersih menggunakan Matplotlib untuk Modul SMK Mutiara
(DOCX, PDF & Paparan Web).
"""

import pathlib
import math
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches

ASSETS_DIR = pathlib.Path(r"C:\Users\user\kimia-spm-web\modul-smkm\assets")
ASSETS_DIR.mkdir(parents=True, exist_ok=True)

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "font.size": 9.5,
    "axes.edgecolor": "#1e293b",
    "axes.linewidth": 1.1,
})

NAVY = "#0f172a"
BLUE = "#0369a1"
TEAL = "#0f766e"
RED = "#b91c1c"
AMBER = "#b45309"
SLATE = "#475569"
LIGHT_BG = "#f8fafc"
LIGHT_BLUE = "#e0f2fe"
LIGHT_TEAL = "#ccfbf1"
LIGHT_AMBER = "#fef3c7"


def _save(fig, name):
    out = ASSETS_DIR / f"{name}.png"
    fig.savefig(out, dpi=240, bbox_inches="tight", facecolor="white")
    plt.close(fig)
    return out


# ============================================================================
# T4 BAB 1: PENGENALAN KEPADA KIMIA
# ============================================================================
def gen_t4_b1_scientific_method():
    fig, ax = plt.subplots(figsize=(7.2, 2.5))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 3.2)
    ax.axis("off")
    steps = [
        ("1. Pemerhatian\nObservation", 0.2, 1.85),
        ("2. Inferens &\nMasalah\nInference", 2.15, 1.85),
        ("3. Hipotesis\nHypothesis", 4.1, 1.85),
        ("4. Pemboleh Ubah\n& Rancang\nVariables", 6.05, 1.85),
        ("5. Eksperimen\nExperiment", 8.0, 1.85),
        ("6. Kumpul &\nTafsir Data\nData Analysis", 6.05, 0.25),
        ("7. Kesimpulan\nConclusion", 3.6, 0.25),
        ("8. Laporan\nReport", 1.15, 0.25),
    ]
    for label, x, y in steps:
        box = patches.FancyBboxPatch(
            (x, y), 1.72, 1.0, boxstyle="round,pad=0.06,rounding_size=0.14",
            facecolor=LIGHT_BLUE if y > 1 else LIGHT_TEAL, edgecolor=BLUE if y > 1 else TEAL, linewidth=1.3
        )
        ax.add_patch(box)
        ax.text(x + 0.86, y + 0.5, label, ha="center", va="center", fontsize=7.8, fontweight="bold", color=NAVY)
    arrows = [
        ((1.95, 2.35), (2.12, 2.35)),
        ((3.90, 2.35), (4.07, 2.35)),
        ((5.85, 2.35), (6.02, 2.35)),
        ((7.80, 2.35), (7.97, 2.35)),
        ((8.86, 1.82), (7.82, 0.75)),
        ((6.02, 0.75), (5.38, 0.75)),
        ((3.57, 0.75), (2.93, 0.75)),
    ]
    for (x1, y1), (x2, y2) in arrows:
        ax.annotate("", xy=(x2, y2), xytext=(x1, y1), arrowprops=dict(arrowstyle="->", color=NAVY, lw=1.4))
    ax.set_title("Carta Alir Kaedah Saintifik / Flowchart of Scientific Method", fontsize=10, fontweight="bold", color=NAVY, pad=6)
    return _save(fig, "t4_b1_scientific_method")


def gen_t4_b1_solubility_graph():
    fig, ax = plt.subplots(figsize=(5.6, 3.3))
    temps = np.array([20, 30, 40, 50, 60, 70, 80])
    sol_x = np.array([32, 46, 64, 85, 110, 138, 169])
    sol_y = np.array([36, 36.3, 36.6, 37.0, 37.3, 37.8, 38.4])
    ax.plot(temps, sol_x, "o-", color=BLUE, lw=2.1, markersize=5.5, label="Garam X (KNO₃) / Salt X")
    ax.plot(temps, sol_y, "s--", color=TEAL, lw=2.0, markersize=5.2, label="Garam Y (NaCl) / Salt Y")
    ax.set_xlabel("Suhu air / Temperature of water (°C)", fontweight="bold", color=NAVY)
    ax.set_ylabel("Keterlarutan / Solubility\n(g per 100 g air / water)", fontweight="bold", color=NAVY)
    ax.set_title("Kesan Suhu terhadap Keterlarutan Garam / Effect of Temperature on Salt Solubility", fontsize=9.5, fontweight="bold", color=NAVY)
    ax.set_xlim(15, 85)
    ax.set_ylim(0, 185)
    ax.grid(True, linestyle=":", alpha=0.6)
    ax.legend(frameon=True, facecolor="white", edgecolor="#cbd5e1", fontsize=8.5)
    return _save(fig, "t4_b1_solubility_graph")


def gen_t4_b1_storage_lab():
    fig, ax = plt.subplots(figsize=(6.8, 2.8))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 3.6)
    ax.axis("off")
    items = [
        ("Bahan Reaktif\n(Na, K, Li)\nReactive Metals", "Disimpan dalam\nminyak parafin\nStored in paraffin oil", 0.2, "#fee2e2", RED),
        ("Hidrokarbon &\nPelarut Organik\nOrganic Solvents", "Jauh dari api;\nkabinet berventilasi\nAway from heat/flame", 2.65, LIGHT_AMBER, AMBER),
        ("Bahan Terurai oleh\nCahaya (AgNO₃, H₂O₂)\nLight-sensitive", "Botol kaca gelap\n(amber/coklat)\nDark amber bottle", 5.1, LIGHT_BLUE, BLUE),
        ("Logam Berat &\nBahan Toksik\nHeavy Metals", "Bekas berlabel;\nkabinet berkunci\nLocked cabinet", 7.55, LIGHT_TEAL, TEAL),
    ]
    for title, desc, x, bg, ec in items:
        rect = patches.FancyBboxPatch((x, 0.35), 2.25, 2.65, boxstyle="round,pad=0.06,rounding_size=0.14",
                                      facecolor=bg, edgecolor=ec, lw=1.4)
        ax.add_patch(rect)
        ax.text(x + 1.125, 2.35, title, ha="center", va="center", fontsize=8, fontweight="bold", color=NAVY)
        ax.plot([x + 0.2, x + 2.05], [1.65, 1.65], color=ec, lw=0.8, alpha=0.6)
        ax.text(x + 1.125, 0.98, desc, ha="center", va="center", fontsize=7.6, color=NAVY)
    ax.set_title("Kaedah Penyimpanan Bahan Kimia Makmal / Laboratory Chemical Storage Methods", fontsize=9.8, fontweight="bold", color=NAVY, pad=4)
    return _save(fig, "t4_b1_storage_lab")


# ============================================================================
# T4 BAB 2: JIRIM DAN STRUKTUR ATOM
# ============================================================================
def gen_t4_b2_heating_curve():
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    t = [0, 2, 5, 8]
    T = [30, 80, 80, 105]
    ax.plot(t, T, color=BLUE, lw=2.5)
    ax.scatter(t, T, color=RED, zorder=5, s=38)
    labels = [("A", (0, 30), (-12, -10)), ("B", (2, 80), (-8, 8)), ("C", (5, 80), (6, -13)), ("D", (8, 105), (-6, 8))]
    for lbl, (x, y), (dx, dy) in labels:
        ax.annotate(lbl, (x, y), xytext=(dx, dy), textcoords="offset points", fontweight="bold", fontsize=10, color=RED)
    ax.axhline(80, color=SLATE, linestyle="--", lw=1.0, alpha=0.7)
    ax.text(0.15, 82.5, "Takat lebur / Melting point = 80 °C", fontsize=8, color=SLATE, style="italic")
    ax.text(0.55, 52, "Pepejal\nSolid", fontsize=8, color=TEAL, fontweight="bold")
    ax.text(2.7, 70, "Pepejal + Cecair\nSolid + Liquid", fontsize=8, color=AMBER, fontweight="bold")
    ax.text(6.0, 96, "Cecair\nLiquid", fontsize=8, color=BLUE, fontweight="bold")
    ax.set_xlabel("Masa / Time (min)", fontweight="bold", color=NAVY)
    ax.set_ylabel("Suhu / Temperature (°C)", fontweight="bold", color=NAVY)
    ax.set_title("Lengkung Pemanasan Naftalena, C₁₀H₈ / Heating Curve of Naphthalene", fontsize=9.6, fontweight="bold", color=NAVY)
    ax.set_xlim(-0.4, 8.8)
    ax.set_ylim(20, 118)
    ax.grid(True, linestyle=":", alpha=0.55)
    return _save(fig, "t4_b2_heating_curve")


def gen_t4_b2_cooling_curve():
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    t = [0, 2.2, 5.4, 8.0]
    T = [95, 79, 79, 45]
    ax.plot(t, T, color=TEAL, lw=2.5)
    ax.scatter(t, T, color=RED, zorder=5, s=38)
    for lbl, (x, y), (dx, dy) in [("P", (0, 95), (6, 4)), ("Q", (2.2, 79), (4, 8)), ("R", (5.4, 79), (6, 6)), ("S", (8.0, 45), (-12, -12))]:
        ax.annotate(lbl, (x, y), xytext=(dx, dy), textcoords="offset points", fontweight="bold", fontsize=10, color=RED)
    ax.axhline(79, color=SLATE, linestyle="--", lw=1.0, alpha=0.7)
    ax.text(5.55, 81.5, "Takat beku = 79 °C\nFreezing point", fontsize=8, color=SLATE, style="italic")
    ax.set_xlabel("Masa / Time (min)", fontweight="bold", color=NAVY)
    ax.set_ylabel("Suhu / Temperature (°C)", fontweight="bold", color=NAVY)
    ax.set_title("Lengkung Penyejukan Asetamida / Cooling Curve of Acetamide", fontsize=9.6, fontweight="bold", color=NAVY)
    ax.set_xlim(-0.4, 8.8)
    ax.set_ylim(35, 105)
    ax.grid(True, linestyle=":", alpha=0.55)
    return _save(fig, "t4_b2_cooling_curve")


def _draw_atom_on_ax(ax, symbol, shells, title, radius_step=0.32):
    ax.set_aspect("equal")
    ax.axis("off")
    max_r = 0.28 + len(shells) * radius_step + 0.18
    ax.set_xlim(-max_r, max_r)
    ax.set_ylim(-max_r - 0.15, max_r + 0.25)
    nuc = patches.Circle((0, 0), 0.24, facecolor=LIGHT_BLUE, edgecolor=BLUE, lw=1.6)
    ax.add_patch(nuc)
    ax.text(0, 0, symbol, ha="center", va="center", fontsize=10.5, fontweight="bold", color=NAVY)
    for si, count in enumerate(shells, 1):
        r = 0.24 + si * radius_step
        ring = patches.Circle((0, 0), r, fill=False, edgecolor=SLATE, lw=1.15)
        ax.add_patch(ring)
        for k in range(count):
            ang = math.pi / 2 - 2 * math.pi * k / count
            ex, ey = r * math.cos(ang), r * math.sin(ang)
            ax.plot(ex, ey, "x", color=RED, markersize=5.5, markeredgewidth=1.6)
    ax.text(0, -max_r - 0.05, title, ha="center", va="top", fontsize=8.5, fontweight="bold", color=NAVY)


def gen_t4_b2_atom_diagrams():
    fig, axes = plt.subplots(1, 3, figsize=(7.4, 2.7))
    _draw_atom_on_ax(axes[0], "12p\n12n", [2, 8, 2], "Atom Mg (2.8.2)")
    _draw_atom_on_ax(axes[1], "17p\n18n", [2, 8, 7], "Atom Cl (2.8.7)")
    _draw_atom_on_ax(axes[2], "6p\n8n", [2, 4], "Isotop C-14 (2.4)")
    fig.suptitle("Struktur Atom & Susunan Elektron / Atomic Structure & Electron Arrangement", fontsize=9.8, fontweight="bold", color=NAVY, y=0.98)
    return _save(fig, "t4_b2_atom_diagrams")


def gen_t4_b2_states_particles():
    fig, axes = plt.subplots(1, 3, figsize=(6.9, 2.4))
    titles = ["Pepejal / Solid\n(Rapat & teratur)", "Cecair / Liquid\n(Rapat, tidak teratur)", "Gas / Gas\n(Berjauhan & rawak)"]
    for idx, ax in enumerate(axes):
        ax.set_xlim(0, 4)
        ax.set_ylim(0, 4)
        ax.set_aspect("equal")
        ax.set_xticks([])
        ax.set_yticks([])
        for sp in ax.spines.values():
            sp.set_edgecolor(NAVY)
            sp.set_linewidth(1.3)
        if idx == 0:
            for r in range(4):
                for c in range(4):
                    ax.add_patch(patches.Circle((0.65 + c * 0.9, 0.65 + r * 0.9), 0.38, facecolor="#38bdf8", edgecolor=BLUE, lw=1.1))
        elif idx == 1:
            pts = [(0.6, 0.6), (1.45, 0.55), (2.3, 0.68), (3.15, 0.58),
                   (0.95, 1.38), (1.85, 1.42), (2.75, 1.35), (3.45, 1.45),
                   (0.65, 2.2), (1.55, 2.28), (2.45, 2.15), (3.25, 2.3)]
            for x, y in pts:
                ax.add_patch(patches.Circle((x, y), 0.36, facecolor="#34d399", edgecolor=TEAL, lw=1.1))
        else:
            pts = [(0.7, 3.2), (2.8, 3.3), (1.6, 2.1), (3.3, 1.4), (0.8, 0.9), (2.2, 0.7)]
            for x, y in pts:
                ax.add_patch(patches.Circle((x, y), 0.34, facecolor="#fbbf24", edgecolor=AMBER, lw=1.1))
        ax.set_title(titles[idx], fontsize=8.3, fontweight="bold", color=NAVY, pad=5)
    return _save(fig, "t4_b2_states_particles")


# ============================================================================
# T4 BAB 3: KONSEP MOL, FORMULA & PERSAMAAN KIMIA
# ============================================================================
def gen_t4_b3_mole_bridge():
    fig, ax = plt.subplots(figsize=(7.2, 2.8))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 3.5)
    ax.axis("off")
    boxes = [
        ("JISIM / MASS\n(g)", 0.2, 1.25, LIGHT_BLUE, BLUE),
        ("BILANGAN MOL\nNO. OF MOLES\n(mol)", 3.85, 1.1, "#dbeafe", "#1d4ed8"),
        ("BILANGAN ZARAH\nNO. OF PARTICLES\n(atom/molekul/ion)", 7.45, 2.05, LIGHT_TEAL, TEAL),
        ("ISI PADU GAS\nVOLUME OF GAS\n(dm³)", 7.45, 0.2, LIGHT_AMBER, AMBER),
    ]
    for txt, x, y, bg, ec in boxes:
        w = 2.35 if x > 3 else 2.05
        h = 1.2 if "BILANGAN MOL" in txt else 1.05
        ax.add_patch(patches.FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.06,rounding_size=0.14",
                                            facecolor=bg, edgecolor=ec, lw=1.5))
        ax.text(x + w / 2, y + h / 2, txt, ha="center", va="center", fontsize=8, fontweight="bold", color=NAVY)
    # Arrows Mass <-> Mol
    ax.annotate("", xy=(3.82, 1.92), xytext=(2.28, 1.92), arrowprops=dict(arrowstyle="->", color=BLUE, lw=1.6))
    ax.text(3.05, 2.15, "÷ Jisim molar", ha="center", fontsize=7.6, color=BLUE, fontweight="bold")
    ax.annotate("", xy=(2.28, 1.52), xytext=(3.82, 1.52), arrowprops=dict(arrowstyle="->", color=RED, lw=1.6))
    ax.text(3.05, 1.25, "× Jisim molar", ha="center", fontsize=7.6, color=RED, fontweight="bold")
    # Arrows Mol <-> Particles
    ax.annotate("", xy=(7.42, 2.65), xytext=(6.25, 2.0), arrowprops=dict(arrowstyle="->", color=TEAL, lw=1.5))
    ax.text(6.65, 2.62, "× Nₐ", fontsize=7.8, color=TEAL, fontweight="bold")
    ax.annotate("", xy=(6.25, 1.78), xytext=(7.42, 2.38), arrowprops=dict(arrowstyle="->", color=SLATE, lw=1.4))
    ax.text(6.88, 1.95, "÷ Nₐ", fontsize=7.8, color=SLATE, fontweight="bold")
    # Arrows Mol <-> Gas Volume
    ax.annotate("", xy=(7.42, 0.85), xytext=(6.25, 1.48), arrowprops=dict(arrowstyle="->", color=AMBER, lw=1.5))
    ax.text(6.65, 1.28, "× Vₘ", fontsize=7.8, color=AMBER, fontweight="bold")
    ax.annotate("", xy=(6.25, 1.25), xytext=(7.42, 0.58), arrowprops=dict(arrowstyle="->", color=SLATE, lw=1.4))
    ax.text(6.62, 0.55, "÷ Vₘ", fontsize=7.8, color=SLATE, fontweight="bold")
    ax.text(5.0, 0.02, "Nₐ = 6.02 × 10²³ mol⁻¹  |  Vₘ = 24 dm³ mol⁻¹ (Keadaan bilik) atau 22.4 dm³ mol⁻¹ (STP)",
            ha="center", fontsize=7.5, color=SLATE, style="italic")
    ax.set_title("Jambatan Mol Kimia SPM / SPM Chemistry Mole Bridge", fontsize=9.8, fontweight="bold", color=NAVY, pad=4)
    return _save(fig, "t4_b3_mole_bridge")


def gen_t4_b3_empirical_methods():
    fig, axes = plt.subplots(1, 2, figsize=(7.4, 3.0))
    # Method I: Crucible MgO
    ax = axes[0]
    ax.set_xlim(0, 6); ax.set_ylim(0, 5); ax.axis("off")
    # Tripod
    ax.plot([1.5, 4.5], [2.2, 2.2], color=NAVY, lw=2)
    ax.plot([1.8, 1.4], [2.2, 0.4], color=NAVY, lw=1.8)
    ax.plot([4.2, 4.6], [2.2, 0.4], color=NAVY, lw=1.8)
    # Crucible
    cruc = patches.Polygon([[2.1, 3.4], [3.9, 3.4], [3.55, 2.25], [2.45, 2.25]], facecolor=LIGHT_BLUE, edgecolor=NAVY, lw=1.5)
    ax.add_patch(cruc)
    ax.plot([1.95, 4.05], [3.5, 3.5], color=NAVY, lw=2.2)
    ax.add_patch(patches.Circle((3.0, 3.68), 0.14, facecolor="white", edgecolor=NAVY, lw=1.3))
    # Mg ribbon
    ax.plot([2.55, 2.8, 3.1, 3.4], [2.5, 2.75, 2.5, 2.75], color=SLATE, lw=2.2)
    # Heat arrow
    ax.annotate("", xy=(3.0, 2.05), xytext=(3.0, 1.05), arrowprops=dict(arrowstyle="->", color=RED, lw=2.2))
    ax.text(3.0, 0.72, "Panaskan / Heat", ha="center", color=RED, fontweight="bold", fontsize=8.5)
    ax.text(4.25, 3.55, "Penutup\nLid", fontsize=7.6, color=NAVY)
    ax.text(4.15, 2.75, "Mangkuk pijar\nCrucible", fontsize=7.6, color=NAVY)
    ax.text(0.25, 2.85, "Pita Mg\nMg ribbon", fontsize=7.6, color=BLUE, fontweight="bold")
    ax.annotate("", xy=(2.5, 2.65), xytext=(1.35, 2.95), arrowprops=dict(arrowstyle="->", color=BLUE, lw=1.1))
    ax.set_title("Kaedah I / Method I\n(Logam reaktif / Reactive: Mg, Zn, Al)", fontsize=8.8, fontweight="bold", color=NAVY)

    # Method II: Combustion tube CuO + H2
    ax = axes[1]
    ax.set_xlim(0, 7); ax.set_ylim(0, 5); ax.axis("off")
    # Glass tube
    ax.add_patch(patches.Rectangle((1.2, 2.6), 4.6, 0.75, facecolor=LIGHT_TEAL, edgecolor=NAVY, lw=1.5))
    # Porcelain dish + CuO
    ax.add_patch(patches.Polygon([[2.9, 2.85], [4.1, 2.85], [3.9, 2.62], [3.1, 2.62]], facecolor="#334155", edgecolor=NAVY, lw=1.2))
    # H2 flow in & out
    ax.annotate("", xy=(1.2, 2.97), xytext=(0.15, 2.97), arrowprops=dict(arrowstyle="->", color=BLUE, lw=2.0))
    ax.text(0.65, 3.55, "Gas H₂ kering\nDry H₂ gas", ha="center", fontsize=7.6, color=BLUE, fontweight="bold")
    ax.annotate("", xy=(6.85, 2.97), xytext=(5.8, 2.97), arrowprops=dict(arrowstyle="->", color=AMBER, lw=1.8))
    ax.text(6.15, 3.65, "H₂ berlebihan\ndibakar\nExcess H₂ burnt", ha="center", fontsize=7.2, color=AMBER, fontweight="bold")
    # Heat
    ax.annotate("", xy=(3.5, 2.45), xytext=(3.5, 1.3), arrowprops=dict(arrowstyle="->", color=RED, lw=2.2))
    ax.text(3.5, 0.95, "Panaskan / Heat", ha="center", color=RED, fontweight="bold", fontsize=8.5)
    ax.text(3.5, 4.05, "Kuprum(II) oksida, CuO\nCopper(II) oxide", ha="center", fontsize=7.8, color=NAVY, fontweight="bold")
    ax.annotate("", xy=(3.5, 2.9), xytext=(3.5, 3.85), arrowprops=dict(arrowstyle="->", color=NAVY, lw=1.1))
    ax.set_title("Kaedah II / Method II\n(Logam kurang reaktif daripada H₂: Cu, Pb, Sn)", fontsize=8.8, fontweight="bold", color=NAVY)
    return _save(fig, "t4_b3_empirical_methods")


# ============================================================================
# T4 BAB 4: JADUAL BERKALA UNSUR
# ============================================================================
def gen_t4_b4_periodic_excerpt():
    fig, ax = plt.subplots(figsize=(7.4, 3.0))
    ax.set_xlim(0, 18.6)
    ax.set_ylim(0, 5.2)
    ax.axis("off")
    # Draw simplified Periods 1-4, Groups 1-18 grid
    cols = list(range(1, 19))
    for g in cols:
        ax.text(g - 0.2, 4.82, str(g), ha="center", va="center", fontsize=7.2, fontweight="bold", color=BLUE)
    for p in range(1, 5):
        ax.text(0.1, 4.65 - p, f"K{p}", ha="center", va="center", fontsize=7.5, fontweight="bold", color=TEAL)
    # Cells present in standard PT
    present = set()
    present.update([(1, 1), (1, 18)])
    for p in (2, 3):
        for g in (1, 2, 13, 14, 15, 16, 17, 18):
            present.add((p, g))
    for g in range(1, 19):
        present.add((4, g))
    labels = {
        (1, 18): ("P", LIGHT_TEAL),
        (2, 1): ("Q", LIGHT_AMBER),
        (2, 17): ("R", "#fee2e2"),
        (3, 1): ("S", LIGHT_AMBER),
        (3, 13): ("T", LIGHT_BLUE),
        (3, 16): ("U", LIGHT_BLUE),
        (3, 17): ("W", "#fee2e2"),
        (3, 18): ("X", LIGHT_TEAL),
        (4, 1): ("Y", LIGHT_AMBER),
        (4, 8): ("V", "#ede9fe"),
    }
    for (p, g) in present:
        x = g - 0.65
        y = 4.2 - p
        lbl, bg = labels.get((p, g), ("", "white"))
        ax.add_patch(patches.Rectangle((x, y), 0.92, 0.88, facecolor=bg, edgecolor="#64748b", lw=0.85))
        if lbl:
            ax.text(x + 0.46, y + 0.44, lbl, ha="center", va="center", fontsize=9.2, fontweight="bold", color=NAVY)
    ax.set_title("Sebahagian Jadual Berkala Unsur (Huruf bukan simbol sebenar) / Part of the Periodic Table", fontsize=9.5, fontweight="bold", color=NAVY, pad=4)
    return _save(fig, "t4_b4_periodic_excerpt")


# ============================================================================
# T4 BAB 5: IKATAN KIMIA
# ============================================================================
def gen_t4_b5_ionic_covalent():
    fig, axes = plt.subplots(1, 2, figsize=(7.4, 3.0))
    # Left: Na+ Cl- ionic
    ax = axes[0]
    ax.set_aspect("equal"); ax.axis("off"); ax.set_xlim(-2.6, 2.8); ax.set_ylim(-1.6, 1.6)
    # Na+ ion (2.8)
    cx1 = -1.25
    ax.add_patch(patches.Circle((cx1, 0), 0.22, facecolor=LIGHT_AMBER, edgecolor=AMBER, lw=1.3))
    ax.text(cx1, 0, "Na", ha="center", va="center", fontsize=9, fontweight="bold", color=NAVY)
    for r, n in [(0.48, 2), (0.82, 8)]:
        ax.add_patch(patches.Circle((cx1, 0), r, fill=False, edgecolor=SLATE, lw=1.1))
        for k in range(n):
            ang = math.pi / 2 - 2 * math.pi * k / n
            ax.plot(cx1 + r * math.cos(ang), r * math.sin(ang), "x", color=RED, ms=4.5, mew=1.4)
    ax.text(cx1 + 0.96, 0.92, "+", fontsize=11, fontweight="bold", color=RED)
    # Bracket Na+
    for sx in [-0.95, 0.95]:
        pass
    ax.plot([cx1 - 0.94, cx1 - 1.04, cx1 - 1.04, cx1 - 0.94], [0.95, 0.95, -0.95, -0.95], color=NAVY, lw=1.2)
    ax.plot([cx1 + 0.88, cx1 + 0.98, cx1 + 0.98, cx1 + 0.88], [0.95, 0.95, -0.95, -0.95], color=NAVY, lw=1.2)

    # Cl- ion (2.8.8)
    cx2 = 1.2
    ax.add_patch(patches.Circle((cx2, 0), 0.22, facecolor=LIGHT_BLUE, edgecolor=BLUE, lw=1.3))
    ax.text(cx2, 0, "Cl", ha="center", va="center", fontsize=9, fontweight="bold", color=NAVY)
    for r, n, sym in [(0.45, 2, "o"), (0.75, 8, "o"), (1.05, 8, "mix")]:
        ax.add_patch(patches.Circle((cx2, 0), r, fill=False, edgecolor=SLATE, lw=1.1))
        for k in range(n):
            ang = math.pi / 2 - 2 * math.pi * k / n
            px, py = cx2 + r * math.cos(ang), r * math.sin(ang)
            if sym == "mix" and k == 0:
                ax.plot(px, py, "x", color=RED, ms=5.0, mew=1.6)
            else:
                ax.plot(px, py, "o", color=BLUE, ms=4.0)
    ax.plot([cx2 - 1.15, cx2 - 1.25, cx2 - 1.25, cx2 - 1.15], [1.15, 1.15, -1.15, -1.15], color=NAVY, lw=1.2)
    ax.plot([cx2 + 1.12, cx2 + 1.22, cx2 + 1.22, cx2 + 1.12], [1.15, 1.15, -1.15, -1.15], color=NAVY, lw=1.2)
    ax.text(cx2 + 1.28, 1.12, "−", fontsize=12, fontweight="bold", color=BLUE)
    ax.set_title("Sebatian Ion / Ionic Compound (NaCl)\nPemindahan elektron / Electron transfer", fontsize=8.8, fontweight="bold", color=NAVY)

    # Right: CO2 double covalent bond
    ax = axes[1]
    ax.set_aspect("equal"); ax.axis("off"); ax.set_xlim(-2.6, 2.6); ax.set_ylim(-1.6, 1.6)
    for cx, lbl, bg, ec in [(-1.2, "O", LIGHT_BLUE, BLUE), (0, "C", LIGHT_TEAL, TEAL), (1.2, "O", LIGHT_BLUE, BLUE)]:
        ax.add_patch(patches.Circle((cx, 0), 0.22, facecolor=bg, edgecolor=ec, lw=1.3))
        ax.text(cx, 0, lbl, ha="center", va="center", fontsize=9.5, fontweight="bold", color=NAVY)
        ax.add_patch(patches.Circle((cx, 0), 0.78, fill=False, edgecolor=SLATE, lw=1.15))
    # Shared 4 electrons on each side
    for sx in [-0.6, 0.6]:
        ax.plot(sx, 0.22, "x", color=RED, ms=5, mew=1.5)
        ax.plot(sx, 0.07, "o", color=BLUE, ms=4.2)
        ax.plot(sx, -0.07, "x", color=RED, ms=5, mew=1.5)
        ax.plot(sx, -0.22, "o", color=BLUE, ms=4.2)
    # Lone pairs on O
    for ox in [-1.98, 1.98]:
        ax.plot(ox, 0.14, "o", color=BLUE, ms=4.2)
        ax.plot(ox, -0.14, "o", color=BLUE, ms=4.2)
    for ox in [-1.2, 1.2]:
        ax.plot(ox - 0.1, 0.78, "o", color=BLUE, ms=4.2)
        ax.plot(ox + 0.1, 0.78, "o", color=BLUE, ms=4.2)
    ax.set_title("Sebatian Kovalen / Covalent Compound (CO₂)\nPerkongsian 2 pasang e⁻ / Double covalent bond", fontsize=8.8, fontweight="bold", color=NAVY)
    return _save(fig, "t4_b5_ionic_covalent")


# ============================================================================
# T4 BAB 6: ASID, BES DAN GARAM
# ============================================================================
def gen_t4_b6_titration_setup():
    fig, ax = plt.subplots(figsize=(5.5, 3.6))
    ax.set_xlim(0, 6); ax.set_ylim(0, 6); ax.axis("off")
    # Retort stand
    ax.plot([1.0, 1.0], [0.4, 5.5], color=NAVY, lw=3)
    ax.plot([0.5, 3.8], [0.4, 0.4], color=NAVY, lw=4)
    ax.plot([1.0, 2.85], [4.2, 4.2], color=SLATE, lw=2.2)
    # Burette
    ax.add_patch(patches.Rectangle((2.85, 2.7), 0.32, 2.6, facecolor=LIGHT_BLUE, edgecolor=NAVY, lw=1.4))
    ax.plot([3.01, 3.01], [2.25, 2.7], color=NAVY, lw=1.5)
    ax.plot([2.78, 3.24], [2.5, 2.5], color=RED, lw=2.2)  # tap
    # Drop
    ax.add_patch(patches.Circle((3.01, 2.02), 0.06, facecolor=BLUE))
    # Conical flask
    flask = patches.Polygon([[2.85, 1.85], [3.17, 1.85], [3.17, 1.55], [3.75, 0.55], [2.27, 0.55], [2.85, 1.55]],
                            facecolor="#fce7f3", edgecolor=NAVY, lw=1.5)
    ax.add_patch(flask)
    ax.add_patch(patches.Rectangle((2.0, 0.42), 2.0, 0.12, facecolor="white", edgecolor=SLATE, lw=1.0))  # white tile
    # Labels
    ax.text(3.6, 4.7, "Buret / Burette\n(Asid hidroklorik, HCl)", fontsize=8, fontweight="bold", color=BLUE)
    ax.annotate("", xy=(3.2, 4.6), xytext=(3.55, 4.7), arrowprops=dict(arrowstyle="->", color=BLUE))
    ax.text(3.85, 1.45, "Kelalang kon / Conical flask\n(25.0 cm³ NaOH +\nfenolftalein / phenolphthalein)", fontsize=7.8, fontweight="bold", color="#9d174d")
    ax.annotate("", xy=(3.35, 1.15), xytext=(3.82, 1.35), arrowprops=dict(arrowstyle="->", color="#9d174d"))
    ax.text(4.15, 0.48, "Jubin putih / White tile", fontsize=7.5, color=SLATE)
    ax.set_title("Susunan Radas Pentitratan Asid-Bes / Acid-Base Titration Apparatus", fontsize=9.3, fontweight="bold", color=NAVY)
    return _save(fig, "t4_b6_titration_setup")


# ============================================================================
# T4 BAB 7: KADAR TINDAK BALAS
# ============================================================================
def gen_t4_b7_rate_curves():
    fig, ax = plt.subplots(figsize=(5.9, 3.5))
    t = np.linspace(0, 180, 200)
    v1 = 48 * (1 - np.exp(-t / 45))
    v2 = 48 * (1 - np.exp(-t / 20))
    ax.plot(t, v1, color=BLUE, lw=2.3, label="Eksperimen I (Ketulan Zn / Zn granules, 30 °C)")
    ax.plot(t, v2, color=RED, lw=2.3, linestyle="--", label="Eksperimen II (Serbuk Zn / Zn powder, 30 °C)")
    ax.axhline(48, color=SLATE, linestyle=":", lw=1.1)
    ax.text(130, 49.5, "Isi padu maksimum = 48.0 cm³", fontsize=7.8, color=SLATE)
    # Tangent at t=30 on Exp I
    t0 = 30
    y0 = 48 * (1 - np.exp(-t0 / 45))
    slope = (48 / 45) * np.exp(-t0 / 45)
    ts = np.array([5, 65])
    ax.plot(ts, y0 + slope * (ts - t0), color=TEAL, lw=1.6, linestyle="-.", label="Tangen pada t = 30 s / Tangent at 30 s")
    ax.scatter([t0], [y0], color=TEAL, s=36, zorder=5)
    ax.set_xlabel("Masa / Time (s)", fontweight="bold", color=NAVY)
    ax.set_ylabel("Isi padu gas H₂ / Volume of H₂ gas (cm³)", fontweight="bold", color=NAVY)
    ax.set_title("Graf Isi Padu Gas H₂ Melawan Masa / Volume of H₂ Gas vs Time", fontsize=9.4, fontweight="bold", color=NAVY)
    ax.set_xlim(0, 185); ax.set_ylim(0, 56)
    ax.grid(True, linestyle=":", alpha=0.55)
    ax.legend(fontsize=7.6, loc="lower right", frameon=True, facecolor="white")
    return _save(fig, "t4_b7_rate_curves")


def gen_t4_b7_energy_profile():
    fig, ax = plt.subplots(figsize=(5.8, 3.4))
    x = np.linspace(0, 10, 300)
    # Smooth exothermic curve without and with catalyst
    base = 3.2 - 1.7 / (1 + np.exp(-1.5 * (x - 5.2)))
    bump_no_cat = 3.4 * np.exp(-((x - 4.8) / 1.45) ** 2)
    bump_cat = 1.8 * np.exp(-((x - 4.8) / 1.45) ** 2)
    y_no = base + bump_no_cat
    y_cat = base + bump_cat
    ax.plot(x, y_no, color=BLUE, lw=2.3, label="Tanpa mangkin / Without catalyst (Ea)")
    ax.plot(x, y_cat, color=RED, lw=2.3, linestyle="--", label="Dengan mangkin MnO₂ / With catalyst (Ea')")
    ax.text(0.3, 3.45, "Bahan tindak balas\nReactants (2H₂O₂)", fontsize=8, fontweight="bold", color=NAVY)
    ax.text(7.2, 1.75, "Hasil tindak balas\nProducts (2H₂O + O₂)", fontsize=8, fontweight="bold", color=NAVY)
    ax.annotate("", xy=(4.8, 5.75), xytext=(4.8, 3.2), arrowprops=dict(arrowstyle="<->", color=BLUE, lw=1.4))
    ax.text(5.0, 4.9, "Eₐ", fontsize=9.5, fontweight="bold", color=BLUE)
    ax.annotate("", xy=(3.85, 4.05), xytext=(3.85, 3.2), arrowprops=dict(arrowstyle="<->", color=RED, lw=1.4))
    ax.text(3.35, 3.65, "Eₐ'", fontsize=9.5, fontweight="bold", color=RED)
    ax.set_xlabel("Lintasan tindak balas / Reaction path", fontweight="bold", color=NAVY)
    ax.set_ylabel("Tenaga / Energy", fontweight="bold", color=NAVY)
    ax.set_title("Gambar Rajah Profil Tenaga (Penguraian H₂O₂) / Energy Profile Diagram", fontsize=9.3, fontweight="bold", color=NAVY)
    ax.set_xticks([]); ax.set_yticks([])
    ax.set_xlim(0, 10); ax.set_ylim(0.8, 6.6)
    ax.legend(fontsize=7.8, loc="upper right", frameon=True)
    return _save(fig, "t4_b7_energy_profile")


# ============================================================================
# T4 BAB 8: BAHAN BUATAN DALAM INDUSTRI
# ============================================================================
def gen_t4_b8_alloy_atoms():
    fig, axes = plt.subplots(1, 2, figsize=(7.2, 2.7))
    # Pure metal
    ax = axes[0]
    ax.set_xlim(0, 6); ax.set_ylim(0, 3.8); ax.set_aspect("equal"); ax.axis("off")
    for r in range(3):
        for c in range(5):
            ax.add_patch(patches.Circle((0.9 + c * 1.0, 0.8 + r * 1.0), 0.45, facecolor="#93c5fd", edgecolor=BLUE, lw=1.2))
    ax.annotate("", xy=(5.6, 2.8), xytext=(0.2, 2.8), arrowprops=dict(arrowstyle="->", color=RED, lw=2.0))
    ax.text(2.9, 3.45, "Daya / Force (Lapisan mudah menggelongsor)", ha="center", fontsize=7.6, color=RED, fontweight="bold")
    ax.set_title("Logam Tulen / Pure Metal (Kuprum / Copper)\nAtom sama saiz, tersusun teratur", fontsize=8.7, fontweight="bold", color=NAVY)

    # Alloy
    ax = axes[1]
    ax.set_xlim(0, 6); ax.set_ylim(0, 3.8); ax.set_aspect("equal"); ax.axis("off")
    coords = [
        (0.85, 0.8, 0.43, "#93c5fd", BLUE), (1.75, 0.82, 0.43, "#93c5fd", BLUE),
        (2.8, 0.9, 0.56, "#fbbf24", AMBER), (3.85, 0.8, 0.43, "#93c5fd", BLUE), (4.75, 0.82, 0.43, "#93c5fd", BLUE),
        (0.95, 1.75, 0.43, "#93c5fd", BLUE), (1.88, 1.85, 0.43, "#93c5fd", BLUE),
        (3.7, 1.82, 0.43, "#93c5fd", BLUE), (4.65, 1.78, 0.43, "#93c5fd", BLUE),
        (1.05, 2.7, 0.43, "#93c5fd", BLUE), (2.15, 2.82, 0.56, "#fbbf24", AMBER),
        (3.2, 2.72, 0.43, "#93c5fd", BLUE), (4.15, 2.75, 0.43, "#93c5fd", BLUE), (5.05, 2.68, 0.43, "#93c5fd", BLUE),
    ]
    for x, y, rad, bg, ec in coords:
        ax.add_patch(patches.Circle((x, y), rad, facecolor=bg, edgecolor=ec, lw=1.2))
    ax.text(2.8, 0.9, "Sn", ha="center", va="center", fontsize=7.5, fontweight="bold", color=NAVY)
    ax.text(2.15, 2.82, "Sn", ha="center", va="center", fontsize=7.5, fontweight="bold", color=NAVY)
    ax.set_title("Aloi / Alloy (Gangsa / Bronze: Cu + Sn)\nAtom asing mengganggu susunan teratur", fontsize=8.7, fontweight="bold", color=NAVY)
    return _save(fig, "t4_b8_alloy_atoms")


GENERATORS = {
    "t4_b1_scientific_method": gen_t4_b1_scientific_method,
    "t4_b1_solubility_graph": gen_t4_b1_solubility_graph,
    "t4_b1_storage_lab": gen_t4_b1_storage_lab,
    "t4_b2_heating_curve": gen_t4_b2_heating_curve,
    "t4_b2_cooling_curve": gen_t4_b2_cooling_curve,
    "t4_b2_atom_diagrams": gen_t4_b2_atom_diagrams,
    "t4_b2_states_particles": gen_t4_b2_states_particles,
    "t4_b3_mole_bridge": gen_t4_b3_mole_bridge,
    "t4_b3_empirical_methods": gen_t4_b3_empirical_methods,
    "t4_b4_periodic_excerpt": gen_t4_b4_periodic_excerpt,
    "t4_b5_ionic_covalent": gen_t4_b5_ionic_covalent,
    "t4_b6_titration_setup": gen_t4_b6_titration_setup,
    "t4_b7_rate_curves": gen_t4_b7_rate_curves,
    "t4_b7_energy_profile": gen_t4_b7_energy_profile,
    "t4_b8_alloy_atoms": gen_t4_b8_alloy_atoms,
}


def generate_all():
    paths = {}
    for key, fn in GENERATORS.items():
        paths[key] = fn()
    return paths


# ============================================================================
# T5 BAB 1: KESEIMBANGAN REDOKS
# ============================================================================
def gen_t5_b1_utube_redox():
    fig, ax = plt.subplots(figsize=(6.8, 3.2))
    ax.set_xlim(0, 10); ax.set_ylim(0, 5.2); ax.axis("off")
    # U-tube outline
    ax.plot([2.2, 2.2, 7.8, 7.8], [4.1, 0.8, 0.8, 4.1], color=NAVY, lw=2.2)
    ax.plot([3.3, 3.3, 6.7, 6.7], [4.1, 1.7, 1.7, 4.1], color=NAVY, lw=2.2)
    # Solutions
    ax.add_patch(patches.Rectangle((2.23, 1.7), 1.04, 1.7, facecolor="#bbf7d0", edgecolor="none"))  # FeSO4 green
    ax.add_patch(patches.Rectangle((6.73, 1.7), 1.04, 1.7, facecolor="#d8b4fe", edgecolor="none"))  # KMnO4 purple
    ax.add_patch(patches.Rectangle((2.23, 0.83), 5.54, 0.85, facecolor="#e0f2fe", edgecolor="none"))  # H2SO4
    # Carbon electrodes
    ax.add_patch(patches.Rectangle((2.65, 2.2), 0.22, 2.2, facecolor="#334155", edgecolor=NAVY, lw=1.0))
    ax.add_patch(patches.Rectangle((7.13, 2.2), 0.22, 2.2, facecolor="#334155", edgecolor=NAVY, lw=1.0))
    # Wire & Galvanometer
    ax.plot([2.76, 2.76, 4.55], [4.4, 4.85, 4.85], color=NAVY, lw=1.5)
    ax.plot([7.24, 7.24, 5.45], [4.4, 4.85, 4.85], color=NAVY, lw=1.5)
    ax.add_patch(patches.Circle((5.0, 4.85), 0.35, facecolor="white", edgecolor=NAVY, lw=1.5))
    ax.text(5.0, 4.85, "G", ha="center", va="center", fontweight="bold", fontsize=10, color=RED)
    # Electron flow arrow
    ax.annotate("", xy=(6.5, 4.98), xytext=(3.5, 4.98), arrowprops=dict(arrowstyle="->", color=RED, lw=1.8))
    ax.text(5.0, 5.12, "Aliran elektron (e⁻) / Electron flow", ha="center", fontsize=7.8, color=RED, fontweight="bold")
    # Labels
    ax.text(0.15, 3.0, "Terminal (−) / Anod\nFe²⁺ → Fe³⁺ + e⁻\n(Pengoksidaan)\nFeSO₄ (hijau→perang)", fontsize=7.5, fontweight="bold", color=TEAL)
    ax.annotate("", xy=(2.2, 2.8), xytext=(1.9, 2.8), arrowprops=dict(arrowstyle="->", color=TEAL))
    ax.text(8.0, 3.0, "Terminal (+) / Katod\nMnO₄⁻ + 8H⁺ + 5e⁻\n→ Mn²⁺ + 4H₂O\n(Penurunan: ungu→jernih)", fontsize=7.4, fontweight="bold", color="#6b21a8")
    ax.text(5.0, 1.22, "Asid sulfurik cair, H₂SO₄ (Jambatan garam)", ha="center", fontsize=7.8, fontweight="bold", color=BLUE)
    ax.set_title("Pemindahan Elektron pada Suatu Jarak (Tiub-U) / Electron Transfer at a Distance", fontsize=9.4, fontweight="bold", color=NAVY, pad=4)
    return _save(fig, "t5_b1_utube_redox")


def gen_t5_b1_galvanic_cell():
    fig, ax = plt.subplots(figsize=(6.8, 3.2))
    ax.set_xlim(0, 10); ax.set_ylim(0, 5.2); ax.axis("off")
    # Left beaker Zn/ZnSO4
    ax.add_patch(patches.Rectangle((1.2, 0.7), 2.5, 2.3, facecolor="#f1f5f9", edgecolor=NAVY, lw=1.6))
    ax.add_patch(patches.Rectangle((1.24, 0.74), 2.42, 1.5, facecolor="#e2e8f0", edgecolor="none"))
    ax.add_patch(patches.Rectangle((1.85, 1.2), 0.35, 2.4, facecolor="#94a3b8", edgecolor=NAVY, lw=1.2))
    # Right beaker Cu/CuSO4
    ax.add_patch(patches.Rectangle((6.3, 0.7), 2.5, 2.3, facecolor="#f1f5f9", edgecolor=NAVY, lw=1.6))
    ax.add_patch(patches.Rectangle((6.34, 0.74), 2.42, 1.5, facecolor="#bae6fd", edgecolor="none"))
    ax.add_patch(patches.Rectangle((7.8, 1.2), 0.35, 2.4, facecolor="#d97706", edgecolor=NAVY, lw=1.2))
    # Salt bridge
    ax.plot([3.1, 3.1, 6.9, 6.9], [1.7, 3.4, 3.4, 1.7], color=TEAL, lw=9, solid_capstyle="round", alpha=0.35)
    ax.plot([3.1, 3.1, 6.9, 6.9], [1.7, 3.4, 3.4, 1.7], color=TEAL, lw=1.4)
    ax.text(5.0, 3.62, "Titian garam (KNO₃) / Salt bridge", ha="center", fontsize=7.8, fontweight="bold", color=TEAL)
    # Circuit + Voltmeter
    ax.plot([2.02, 2.02, 4.55], [3.6, 4.65, 4.65], color=NAVY, lw=1.5)
    ax.plot([7.97, 7.97, 5.45], [3.6, 4.65, 4.65], color=NAVY, lw=1.5)
    ax.add_patch(patches.Circle((5.0, 4.65), 0.35, facecolor="white", edgecolor=NAVY, lw=1.5))
    ax.text(5.0, 4.65, "V", ha="center", va="center", fontweight="bold", fontsize=10, color=BLUE)
    ax.annotate("", xy=(6.6, 4.82), xytext=(3.4, 4.82), arrowprops=dict(arrowstyle="->", color=RED, lw=1.8))
    ax.text(5.0, 4.98, "e⁻  (E°sel = +0.34 − (−0.76) = +1.10 V)", ha="center", fontsize=7.8, color=RED, fontweight="bold")
    # Labels
    ax.text(2.45, 0.3, "ZnSO₄ (1.0 M)\nAnod (−): E° = −0.76 V\nZn → Zn²⁺ + 2e⁻", ha="center", fontsize=7.4, fontweight="bold", color=NAVY)
    ax.text(7.55, 0.3, "CuSO₄ (1.0 M)\nKatod (+): E° = +0.34 V\nCu²⁺ + 2e⁻ → Cu", ha="center", fontsize=7.4, fontweight="bold", color=BLUE)
    ax.text(1.55, 3.7, "Zn (−)", fontsize=8.2, fontweight="bold", color=NAVY)
    ax.text(8.2, 3.7, "Cu (+)", fontsize=8.2, fontweight="bold", color=AMBER)
    ax.set_title("Sel Kimia Daniell (Zn | Zn²⁺ || Cu²⁺ | Cu) / Daniell Chemical Cell", fontsize=9.4, fontweight="bold", color=NAVY, pad=4)
    return _save(fig, "t5_b1_galvanic_cell")


def gen_t5_b1_electroplating():
    fig, ax = plt.subplots(figsize=(5.8, 3.2))
    ax.set_xlim(0, 8); ax.set_ylim(0, 5.0); ax.axis("off")
    # Beaker
    ax.add_patch(patches.Rectangle((1.6, 0.6), 4.8, 2.7, facecolor="#f8fafc", edgecolor=NAVY, lw=1.6))
    ax.add_patch(patches.Rectangle((1.64, 0.64), 4.72, 1.9, facecolor="#bae6fd", edgecolor="none"))
    # Anode Cu plate
    ax.add_patch(patches.Rectangle((2.4, 1.1), 0.45, 2.5, facecolor="#d97706", edgecolor=NAVY, lw=1.3))
    # Cathode Iron key/spoon
    ax.add_patch(patches.Rectangle((5.2, 1.1), 0.32, 2.5, facecolor="#64748b", edgecolor=NAVY, lw=1.3))
    ax.add_patch(patches.Circle((5.36, 1.25), 0.25, facecolor="#94a3b8", edgecolor=NAVY, lw=1.2))
    # Battery
    ax.plot([2.62, 2.62, 3.65], [3.6, 4.45, 4.45], color=NAVY, lw=1.5)
    ax.plot([5.36, 5.36, 4.35], [3.6, 4.45, 4.45], color=NAVY, lw=1.5)
    ax.plot([3.65, 3.65], [4.15, 4.75], color=RED, lw=2.5)   # + long
    ax.plot([3.9, 3.9], [4.3, 4.6], color=NAVY, lw=3.0)     # - short
    ax.plot([4.1, 4.1], [4.15, 4.75], color=RED, lw=2.5)
    ax.plot([4.35, 4.35], [4.3, 4.6], color=NAVY, lw=3.0)
    ax.text(3.35, 4.68, "+", fontsize=11, fontweight="bold", color=RED)
    ax.text(4.5, 4.68, "−", fontsize=12, fontweight="bold", color=BLUE)
    # Labels
    ax.text(0.15, 2.5, "Anod (+)\nKepingan Cu\nCu → Cu²⁺ + 2e⁻\n(Menipis)", fontsize=7.5, fontweight="bold", color=AMBER)
    ax.text(6.55, 2.5, "Katod (−)\nKunci besi\nCu²⁺ + 2e⁻ → Cu\n(Enapan perang)", fontsize=7.5, fontweight="bold", color=NAVY)
    ax.text(4.0, 0.25, "Elektrolit: Larutan CuSO₄ 0.5 mol dm⁻³ (Kepekatan biru kekal)", ha="center", fontsize=7.8, fontweight="bold", color=BLUE)
    ax.set_title("Penyaduran Kunci Besi dengan Logam Kuprum / Electroplating an Iron Key with Copper", fontsize=9.1, fontweight="bold", color=NAVY)
    return _save(fig, "t5_b1_electroplating")


def gen_t5_b1_rusting_droplet():
    fig, ax = plt.subplots(figsize=(6.4, 3.0))
    ax.set_xlim(0, 9); ax.set_ylim(0, 4.5); ax.axis("off")
    # Iron bar
    ax.add_patch(patches.Rectangle((0.6, 0.5), 7.8, 1.3, facecolor="#94a3b8", edgecolor=NAVY, lw=1.6))
    ax.text(4.5, 0.72, "Permukaan Logam Besi / Iron Surface (Fe)", ha="center", fontsize=8.3, fontweight="bold", color="white")
    # Water droplet (arc)
    theta = np.linspace(0, np.pi, 100)
    wx = 4.5 + 2.8 * np.cos(theta)
    wy = 1.8 + 1.85 * np.sin(theta)
    ax.fill(wx, wy, color="#e0f2fe", alpha=0.85, edgecolor=BLUE, lw=1.6)
    # Rust deposits at edges
    ax.add_patch(patches.Ellipse((2.1, 1.95), 0.85, 0.35, facecolor="#b45309", alpha=0.85))
    ax.add_patch(patches.Ellipse((6.9, 1.95), 0.85, 0.35, facecolor="#b45309", alpha=0.85))
    # Labels
    ax.text(4.5, 2.15, "Anod (−): Pengoksidaan\nFe(p) → Fe²⁺(ak) + 2e⁻", ha="center", fontsize=7.8, fontweight="bold", color=RED)
    ax.annotate("", xy=(2.4, 1.5), xytext=(4.2, 1.5), arrowprops=dict(arrowstyle="->", color=RED, lw=1.6))
    ax.annotate("", xy=(6.6, 1.5), xytext=(4.8, 1.5), arrowprops=dict(arrowstyle="->", color=RED, lw=1.6))
    ax.text(3.3, 1.25, "e⁻", fontsize=8.5, fontweight="bold", color=RED)
    ax.text(5.7, 1.25, "e⁻", fontsize=8.5, fontweight="bold", color=RED)
    ax.text(1.5, 3.65, "Katod (+): Penurunan\nO₂ + 2H₂O + 4e⁻ → 4OH⁻", ha="center", fontsize=7.6, fontweight="bold", color=BLUE)
    ax.annotate("", xy=(2.2, 2.4), xytext=(1.7, 3.25), arrowprops=dict(arrowstyle="->", color=BLUE, lw=1.2))
    ax.text(7.5, 3.55, "Karat / Rust\nFe₂O₃·xH₂O\n(Pepejal perang)", ha="center", fontsize=7.6, fontweight="bold", color=AMBER)
    ax.annotate("", xy=(6.95, 2.15), xytext=(7.4, 3.05), arrowprops=dict(arrowstyle="->", color=AMBER, lw=1.2))
    ax.text(4.5, 3.95, "Titisan Air / Water Droplet (H₂O + O₂)", ha="center", fontsize=8.2, fontweight="bold", color=BLUE)
    ax.set_title("Mekanisme Pengaratan Besi / Mechanism of Rusting of Iron", fontsize=9.5, fontweight="bold", color=NAVY)
    return _save(fig, "t5_b1_rusting_droplet")


# ============================================================================
# T5 BAB 2: SEBATIAN KARBON
# ============================================================================
def gen_t5_b2_organic_map():
    fig, ax = plt.subplots(figsize=(7.4, 3.3))
    ax.set_xlim(0, 10.4); ax.set_ylim(0, 4.8); ax.axis("off")
    nodes = [
        ("ALKANA / ALKANE\nCₙH₂ₙ₊₂ (C₂H₆)", 0.2, 2.8, LIGHT_AMBER, AMBER),
        ("ALKENA / ALKENE\nCₙH₂ₙ (C₂H₄)", 3.7, 2.8, "#fee2e2", RED),
        ("ALKOHOL / ALCOHOL\nCₙH₂ₙ₊₁OH (C₂H₅OH)", 7.3, 2.8, LIGHT_BLUE, BLUE),
        ("ASID KARBOKSILIK\nCₙH₂ₙ₊₁COOH\n(CH₃COOH)", 7.3, 0.35, LIGHT_TEAL, TEAL),
        ("ESTER\nRCOOR'\n(CH₃COOC₂H₅)", 3.7, 0.35, "#ede9fe", "#7c3aed"),
    ]
    for txt, x, y, bg, ec in nodes:
        ax.add_patch(patches.FancyBboxPatch((x, y), 2.75, 1.35, boxstyle="round,pad=0.06,rounding_size=0.14",
                                            facecolor=bg, edgecolor=ec, lw=1.5))
        ax.text(x + 1.375, y + 0.675, txt, ha="center", va="center", fontsize=7.8, fontweight="bold", color=NAVY)
    # Alkene -> Alkane (Hydrogenation)
    ax.annotate("", xy=(3.0, 3.45), xytext=(3.68, 3.45), arrowprops=dict(arrowstyle="->", color=AMBER, lw=1.7))
    ax.text(3.34, 4.15, "Penghidrogenan\n+ H₂, Ni, 180 °C", ha="center", fontsize=7.0, fontweight="bold", color=AMBER)
    # Alkene <-> Alcohol (Hydration / Dehydration)
    ax.annotate("", xy=(7.28, 3.75), xytext=(6.48, 3.75), arrowprops=dict(arrowstyle="->", color=BLUE, lw=1.6))
    ax.text(6.88, 4.25, "Penghidratan\n+ H₂O(g), H₃PO₄\n300 °C, 60 atm", ha="center", fontsize=6.7, fontweight="bold", color=BLUE)
    ax.annotate("", xy=(6.48, 3.15), xytext=(7.28, 3.15), arrowprops=dict(arrowstyle="->", color=RED, lw=1.6))
    ax.text(6.88, 2.52, "Pendehidratan\n− H₂O, Al₂O₃/porselin", ha="center", fontsize=6.7, fontweight="bold", color=RED)
    # Alcohol -> Carboxylic Acid (Oxidation)
    ax.annotate("", xy=(8.68, 1.75), xytext=(8.68, 2.78), arrowprops=dict(arrowstyle="->", color=TEAL, lw=1.7))
    ax.text(9.62, 2.25, "Pengoksidaan\nKMnO₄ / K₂Cr₂O₇\nberasid, refluks", ha="center", fontsize=6.8, fontweight="bold", color=TEAL)
    # Carboxylic Acid + Alcohol -> Ester
    ax.annotate("", xy=(6.50, 1.02), xytext=(7.28, 1.02), arrowprops=dict(arrowstyle="->", color="#7c3aed", lw=1.7))
    ax.text(6.89, 1.55, "Pengesteran\n+ Alkohol,\nH₂SO₄ pekat", ha="center", fontsize=6.8, fontweight="bold", color="#7c3aed")
    ax.set_title("Peta Saling Pertukaran Siri Homolog KSSM / Organic Homologous Interconversion Map", fontsize=9.4, fontweight="bold", color=NAVY)
    return _save(fig, "t5_b2_organic_map")


def gen_t5_b2_dehydration_setup():
    fig, ax = plt.subplots(figsize=(6.8, 2.8))
    ax.set_xlim(0, 10); ax.set_ylim(0, 4.4); ax.axis("off")
    # Horizontal boiling tube
    ax.add_patch(patches.Rectangle((0.6, 2.15), 4.0, 0.85, facecolor="#f8fafc", edgecolor=NAVY, lw=1.6))
    # Glass wool soaked with ethanol
    ax.add_patch(patches.Rectangle((0.7, 2.22), 1.0, 0.7, facecolor=LIGHT_BLUE, edgecolor=BLUE, lw=1.0, hatch="///"))
    # Porcelain chips
    for cx, cy in [(2.6, 2.35), (2.9, 2.42), (3.2, 2.34), (3.45, 2.45)]:
        ax.add_patch(patches.Circle((cx, cy), 0.14, facecolor="#cbd5e1", edgecolor=SLATE, lw=1.0))
    # Heat arrow
    ax.annotate("", xy=(3.05, 2.05), xytext=(3.05, 1.1), arrowprops=dict(arrowstyle="->", color=RED, lw=2.2))
    ax.text(3.05, 0.78, "Panaskan kuat / Heat strongly", ha="center", fontsize=7.6, color=RED, fontweight="bold")
    # Delivery tube into water trough + inverted test tube
    ax.plot([4.6, 5.6, 5.6, 7.25, 7.25], [2.58, 2.58, 1.2, 1.2, 1.65], color=NAVY, lw=1.8)
    ax.add_patch(patches.Rectangle((5.9, 0.5), 3.3, 1.5, facecolor="#e0f2fe", edgecolor=NAVY, lw=1.5))
    ax.add_patch(patches.Rectangle((6.9, 1.35), 0.85, 2.2, facecolor="white", edgecolor=NAVY, lw=1.5))
    ax.add_patch(patches.Rectangle((6.93, 1.38), 0.79, 0.65, facecolor="#bae6fd", edgecolor="none"))
    # Gas bubbles
    for bx, by in [(7.28, 1.8), (7.38, 2.05), (7.22, 2.35)]:
        ax.add_patch(patches.Circle((bx, by), 0.08, facecolor=LIGHT_AMBER, edgecolor=AMBER))
    # Labels
    ax.text(1.2, 3.45, "Wul kaca direndam\netanol / Glass wool\nsoaked in ethanol", ha="center", fontsize=7.3, fontweight="bold", color=BLUE)
    ax.text(3.1, 3.45, "Serpihan porselin\n(Al₂O₃ — mangkin)\nPorcelain chips", ha="center", fontsize=7.3, fontweight="bold", color=NAVY)
    ax.text(7.35, 3.85, "Gas etena, C₂H₄\nEthene gas", ha="center", fontsize=7.8, fontweight="bold", color=AMBER)
    ax.text(8.5, 0.85, "Air / Water", fontsize=7.5, color=BLUE, fontweight="bold")
    ax.set_title("Susunan Radas Pendehidratan Etanol / Dehydration of Ethanol Apparatus", fontsize=9.3, fontweight="bold", color=NAVY)
    return _save(fig, "t5_b2_dehydration_setup")


# ============================================================================
# T5 BAB 3: TERMOKIMIA
# ============================================================================
def gen_t5_b3_energy_levels():
    fig, axes = plt.subplots(1, 2, figsize=(7.2, 3.1))
    # Exothermic
    ax = axes[0]
    ax.set_xlim(0, 6); ax.set_ylim(0, 5); ax.axis("off")
    ax.annotate("", xy=(0.7, 4.6), xytext=(0.7, 0.5), arrowprops=dict(arrowstyle="->", color=NAVY, lw=1.5))
    ax.text(0.45, 4.4, "Tenaga\nEnergy", ha="center", fontsize=7.8, fontweight="bold", color=NAVY)
    ax.plot([1.2, 3.2], [3.6, 3.6], color=BLUE, lw=2.4)
    ax.text(2.2, 3.85, "H⁺(ak) + OH⁻(ak)\n(Bahan / Reactants)", ha="center", fontsize=7.8, fontweight="bold", color=BLUE)
    ax.plot([3.4, 5.5], [1.4, 1.4], color=TEAL, lw=2.4)
    ax.text(4.45, 0.85, "H₂O(ce)\n(Hasil / Products)", ha="center", fontsize=7.8, fontweight="bold", color=TEAL)
    ax.annotate("", xy=(3.5, 1.45), xytext=(3.1, 3.55), arrowprops=dict(arrowstyle="->", color=RED, lw=2.0))
    ax.text(4.45, 2.55, "ΔH = −57 kJ mol⁻¹\n(Haba dibebaskan)", ha="center", fontsize=8.0, fontweight="bold", color=RED)
    ax.set_title("Tindak Balas Eksotermik / Exothermic\n(Suhu meningkat / Temp rises)", fontsize=8.9, fontweight="bold", color=NAVY)

    # Endothermic
    ax = axes[1]
    ax.set_xlim(0, 6); ax.set_ylim(0, 5); ax.axis("off")
    ax.annotate("", xy=(0.7, 4.6), xytext=(0.7, 0.5), arrowprops=dict(arrowstyle="->", color=NAVY, lw=1.5))
    ax.text(0.45, 4.4, "Tenaga\nEnergy", ha="center", fontsize=7.8, fontweight="bold", color=NAVY)
    ax.plot([1.2, 3.2], [1.4, 1.4], color=BLUE, lw=2.4)
    ax.text(2.2, 0.85, "NH₄NO₃(p) + Air\n(Bahan / Reactants)", ha="center", fontsize=7.8, fontweight="bold", color=BLUE)
    ax.plot([3.4, 5.5], [3.6, 3.6], color=TEAL, lw=2.4)
    ax.text(4.45, 3.85, "NH₄⁺(ak) + NO₃⁻(ak)\n(Hasil / Products)", ha="center", fontsize=7.8, fontweight="bold", color=TEAL)
    ax.annotate("", xy=(3.5, 3.55), xytext=(3.1, 1.45), arrowprops=dict(arrowstyle="->", color=AMBER, lw=2.0))
    ax.text(4.55, 2.45, "ΔH = +26 kJ mol⁻¹\n(Haba diserap)", ha="center", fontsize=8.0, fontweight="bold", color=AMBER)
    ax.set_title("Tindak Balas Endotermik / Endothermic\n(Suhu menurun / Temp drops)", fontsize=8.9, fontweight="bold", color=NAVY)
    return _save(fig, "t5_b3_energy_levels")


def gen_t5_b3_combustion_apparatus():
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    ax.set_xlim(0, 8); ax.set_ylim(0, 5.5); ax.axis("off")
    # Wind shield
    ax.plot([1.5, 1.5], [0.5, 4.4], color=SLATE, lw=2.5, linestyle="--")
    ax.plot([6.5, 6.5], [0.5, 4.4], color=SLATE, lw=2.5, linestyle="--")
    # Tripod + copper can
    ax.plot([2.4, 5.6], [2.45, 2.45], color=NAVY, lw=2.0)
    ax.plot([2.7, 2.2], [2.45, 0.5], color=NAVY, lw=1.8)
    ax.plot([5.3, 5.8], [2.45, 0.5], color=NAVY, lw=1.8)
    ax.add_patch(patches.Rectangle((3.0, 2.5), 2.0, 1.75, facecolor="#fed7aa", edgecolor="#c2410c", lw=1.6))
    ax.add_patch(patches.Rectangle((3.05, 2.55), 1.9, 1.15, facecolor="#bae6fd", edgecolor="none"))
    # Thermometer
    ax.plot([4.0, 4.0], [2.9, 5.0], color=RED, lw=2.0)
    ax.add_patch(patches.Circle((4.0, 2.85), 0.1, facecolor=RED))
    # Spirit lamp + flame
    ax.add_patch(patches.Rectangle((3.45, 0.55), 1.1, 0.95, facecolor=LIGHT_TEAL, edgecolor=TEAL, lw=1.4))
    ax.plot([4.0, 4.0], [1.5, 1.85], color=NAVY, lw=2.2)
    ax.add_patch(patches.Polygon([[3.85, 1.85], [4.15, 1.85], [4.0, 2.38]], facecolor="#f97316", edgecolor=RED, lw=1.0))
    # Labels
    ax.text(4.35, 4.75, "Termometer / Thermometer", fontsize=7.8, fontweight="bold", color=RED)
    ax.text(5.3, 3.55, "Tin kuprum +\n200 cm³ air", fontsize=7.8, fontweight="bold", color="#c2410c")
    ax.text(6.65, 2.6, "Penghadang\nangin\nWind shield", fontsize=7.4, fontweight="bold", color=SLATE)
    ax.text(5.1, 0.95, "Pelita spirit +\nAlkohol (cth. etanol)", fontsize=7.6, fontweight="bold", color=TEAL)
    ax.set_title("Susunan Radas Menentukan Haba Pembakaran Alkohol / Heat of Combustion Setup", fontsize=9.1, fontweight="bold", color=NAVY)
    return _save(fig, "t5_b3_combustion_apparatus")


# ============================================================================
# T5 BAB 4: POLIMER
# ============================================================================
def gen_t5_b4_vulcanised_rubber():
    fig, axes = plt.subplots(1, 2, figsize=(7.2, 2.7))
    x = np.linspace(0.4, 5.6, 120)
    # Unvulcanised
    ax = axes[0]
    ax.set_xlim(0, 6); ax.set_ylim(0, 3.6); ax.axis("off")
    for y0 in [0.9, 1.8, 2.7]:
        ax.plot(x, y0 + 0.16 * np.sin(3.5 * x + y0), color=BLUE, lw=2.2)
    ax.annotate("", xy=(5.6, 3.25), xytext=(0.4, 3.25), arrowprops=dict(arrowstyle="<->", color=RED, lw=1.6))
    ax.text(3.0, 3.4, "Rantai mudah menggelongsor / Chains slide easily", ha="center", fontsize=7.4, color=RED, fontweight="bold")
    ax.set_title("Getah Tidak Tervulkan / Unvulcanised Rubber\n(Lembut, kurang kenyal, mudah teroksida)", fontsize=8.5, fontweight="bold", color=NAVY)

    # Vulcanised
    ax = axes[1]
    ax.set_xlim(0, 6); ax.set_ylim(0, 3.6); ax.axis("off")
    for y0 in [0.9, 1.8, 2.7]:
        ax.plot(x, y0 + 0.16 * np.sin(3.5 * x + y0), color=TEAL, lw=2.2)
    # Sulphur cross-links
    for cx, y1, y2 in [(1.5, 0.95, 1.82), (3.1, 1.78, 2.72), (4.5, 0.92, 1.85), (2.2, 1.82, 2.68)]:
        ax.plot([cx, cx], [y1, y2], color=AMBER, lw=2.5)
        ax.text(cx, (y1 + y2) / 2, "S-S", ha="center", va="center", fontsize=6.8, fontweight="bold",
                bbox=dict(boxstyle="round,pad=0.12", facecolor="#fef3c7", edgecolor=AMBER, lw=0.8), color=NAVY)
    ax.text(3.0, 3.35, "Rangkai silang sulfur (–S–S–) menghalang gelongsoran", ha="center", fontsize=7.3, color=AMBER, fontweight="bold")
    ax.set_title("Getah Tervulkan / Vulcanised Rubber\n(Lebih keras, lebih kenyal, tahan haba & pengoksidaan)", fontsize=8.5, fontweight="bold", color=NAVY)
    return _save(fig, "t5_b4_vulcanised_rubber")


# ============================================================================
# T5 BAB 5: KIMIA KONSUMER DAN INDUSTRI
# ============================================================================
def gen_t5_b5_soap_action():
    fig, ax = plt.subplots(figsize=(7.0, 2.9))
    ax.set_xlim(0, 10); ax.set_ylim(0, 4.2); ax.axis("off")
    # Left: Single soap anion structure
    ax.add_patch(patches.FancyBboxPatch((0.2, 0.5), 4.3, 3.1, boxstyle="round,pad=0.06,rounding_size=0.14",
                                        facecolor="#f8fafc", edgecolor=SLATE, lw=1.2))
    xs = np.linspace(0.6, 3.1, 40)
    ys = 2.15 + 0.18 * np.sin(10 * xs)
    ax.plot(xs, ys, color=AMBER, lw=2.5)
    ax.add_patch(patches.Circle((3.45, 2.15), 0.38, facecolor=LIGHT_BLUE, edgecolor=BLUE, lw=1.8))
    ax.text(3.45, 2.15, "COO⁻", ha="center", va="center", fontsize=7.0, fontweight="bold", color=NAVY)
    ax.text(1.85, 2.85, "Ekor hidrofobik (R–)\nLarut dalam gris/minyak\nHydrophobic tail", ha="center", fontsize=7.3, fontweight="bold", color=AMBER)
    ax.text(3.45, 1.2, "Kepala hidrofilik\nLarut dalam air\nHydrophilic head", ha="center", fontsize=7.3, fontweight="bold", color=BLUE)
    ax.text(2.35, 3.35, "Struktur Anion Sabun / Soap Anion", ha="center", fontsize=8.2, fontweight="bold", color=NAVY)

    # Right: Micelle lifting grease droplet
    ax.add_patch(patches.FancyBboxPatch((5.0, 0.5), 4.8, 3.1, boxstyle="round,pad=0.06,rounding_size=0.14",
                                        facecolor="#e0f2fe", edgecolor=BLUE, lw=1.2))
    cx, cy = 7.4, 2.05
    ax.add_patch(patches.Circle((cx, cy), 0.62, facecolor="#f59e0b", edgecolor=AMBER, lw=1.4))
    ax.text(cx, cy, "Gris /\nGrease", ha="center", va="center", fontsize=7.4, fontweight="bold", color="white")
    for k in range(10):
        ang = 2 * math.pi * k / 10
        x1, y1 = cx + 0.55 * math.cos(ang), cy + 0.55 * math.sin(ang)
        x2, y2 = cx + 1.15 * math.cos(ang), cy + 1.15 * math.sin(ang)
        ax.plot([x1, x2], [y1, y2], color=AMBER, lw=1.8)
        ax.add_patch(patches.Circle((x2, y2), 0.14, facecolor=LIGHT_BLUE, edgecolor=BLUE, lw=1.2))
        ax.text(x2, y2, "−", ha="center", va="center", fontsize=7, fontweight="bold", color=NAVY)
    ax.text(7.4, 3.38, "Titisan Gris Dikelilingi Anion Sabun (Tolakan Cas Negatif)", ha="center", fontsize=7.6, fontweight="bold", color=NAVY)
    ax.set_title("Struktur & Tindakan Pencucian Sabun / Structure & Cleansing Action of Soap", fontsize=9.3, fontweight="bold", color=NAVY)
    return _save(fig, "t5_b5_soap_action")


GENERATORS.update({
    "t5_b1_utube_redox": gen_t5_b1_utube_redox,
    "t5_b1_galvanic_cell": gen_t5_b1_galvanic_cell,
    "t5_b1_electroplating": gen_t5_b1_electroplating,
    "t5_b1_rusting_droplet": gen_t5_b1_rusting_droplet,
    "t5_b2_organic_map": gen_t5_b2_organic_map,
    "t5_b2_dehydration_setup": gen_t5_b2_dehydration_setup,
    "t5_b3_energy_levels": gen_t5_b3_energy_levels,
    "t5_b3_combustion_apparatus": gen_t5_b3_combustion_apparatus,
    "t5_b4_vulcanised_rubber": gen_t5_b4_vulcanised_rubber,
    "t5_b5_soap_action": gen_t5_b5_soap_action,
})


if __name__ == "__main__":
    res = generate_all()
    print(f"Generated {len(res)} high-DPI chemistry diagrams in {ASSETS_DIR}")
