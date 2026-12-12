# -*- coding: utf-8 -*-
"""
Mutiara ChemLab — Enjin Pembina Modul Lengkap Kimia KSSM (Zero -> Mahir SPM)
Institusi: Panitia Kimia, SMK Mutiara, W.P. Labuan (Kod Sekolah: WEE1015)

Membaca data/t4-b*.json (Single Source of Truth) dan menjana:
  1. Semakan automatik JSI (nisbah 5:3:2, taburan PK01-KK05, jumlah markah)
  2. Dokumen DOCX boleh sunting:
       - SMKM_Kimia_T4_BabX_Murid.docx
       - SMKM_Kimia_T4_BabX_Skema_Guru.docx
       - SMKM_Kimia_T4_BabX_JSU.docx
  3. Dokumen PDF sedia cetak (A4) melalui Microsoft Edge Headless:
       - SMKM_Kimia_T4_BabX_Murid.pdf
       - SMKM_Kimia_T4_BabX_Skema_Guru.pdf
       - SMKM_Kimia_T4_BabX_JSU.pdf
  4. Fail data web Mutiara ChemLab:
       - modul-smkm/modul-smkm-t4.js
"""

import json
import html as html_lib
import pathlib
import re
import subprocess
import sys
from collections import Counter

import docx
from docx.shared import Cm, Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

ROOT = pathlib.Path(r"C:\Users\user\kimia-spm-web\modul-smkm")
DATA_DIR = ROOT / "data"
ASSETS_DIR = ROOT / "assets"
OUT_T4 = ROOT / "output" / "T4"
OUT_T5 = ROOT / "output" / "T5"
HTML_CACHE = ROOT / "output" / "_html_cache"
OUT_T4.mkdir(parents=True, exist_ok=True)
OUT_T5.mkdir(parents=True, exist_ok=True)
HTML_CACHE.mkdir(parents=True, exist_ok=True)

EDGE_EXE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

CONSTRUCT_LABELS = {
    "PK01": ("Mengingat", "Recall"),
    "KK01": ("Memahami", "Understanding"),
    "KK02": ("Mengaplikasi", "Applying"),
    "KK03": ("Menganalisis", "Analyzing"),
    "KK04": ("Menilai", "Evaluating"),
    "KK05": ("Mencipta", "Creating"),
}

CONSTRUCT_ORDER = ["PK01", "KK01", "KK02", "KK03", "KK04", "KK05"]


# ============================================================================
# 1. VALIDATOR JSI & INTEGRITI KIMIA
# ============================================================================
def validate_chapter(data, path):
    errors = []
    cid = data.get("meta", {}).get("chapterId", path.name)

    # Kertas 1 checks (supports 1x=20 or 3x=60)
    k1 = data.get("bahagian2_kertas1", [])
    if len(k1) not in (20, 60):
        errors.append(f"[{cid}] Kertas 1 perlu 20 atau 60 soalan (ada {len(k1)})")
    mult = max(1, len(k1) // 20) if len(k1) in (20, 60) else 1

    # Bahagian 1 checks
    b1 = data.get("bahagian1_pemantapan", [])
    if len(b1) != 4 * mult:
        errors.append(f"[{cid}] Bahagian 1 perlu {4 * mult} latihan (ada {len(b1)})")

    lv = Counter(q.get("level") for q in k1)
    if (lv["R"], lv["S"], lv["T"]) != (10 * mult, 6 * mult, 4 * mult):
        errors.append(
            f"[{cid}] Nisbah R:S:T K1 mesti {10*mult}:{6*mult}:{4*mult} (5:3:2), "
            f"tetapi dapat R={lv['R']}, S={lv['S']}, T={lv['T']}"
        )
    cs = Counter(q.get("constructCode") for q in k1)
    if (cs["PK01"], cs["KK01"], cs["KK02"], cs["KK03"]) != (8 * mult, 7 * mult, 4 * mult, 1 * mult):
        errors.append(
            f"[{cid}] Konstruk K1 disasarkan PK01={8*mult}, KK01={7*mult}, KK02={4*mult}, KK03={1*mult}; dapat {dict(cs)}"
        )

    # Check per-set 20-item JSI balance when mult > 1
    if len(k1) == 20 * mult:
        for s_idx in range(mult):
            chunk = k1[s_idx * 20 : (s_idx + 1) * 20]
            slv = Counter(q.get("level") for q in chunk)
            scs = Counter(q.get("constructCode") for q in chunk)
            if (slv["R"], slv["S"], slv["T"]) != (10, 6, 4):
                errors.append(f"[{cid}] K1 Set {s_idx+1} R:S:T={slv['R']}:{slv['S']}:{slv['T']} (mesti 10:6:4)")
            if (scs["PK01"], scs["KK01"], scs["KK02"], scs["KK03"]) != (8, 7, 4, 1):
                errors.append(f"[{cid}] K1 Set {s_idx+1} konstruk={dict(scs)} (mesti PK01=8,KK01=7,KK02=4,KK03=1)")

    seen_stems = set()
    for idx, q in enumerate(k1, 1):
        if q.get("no") != idx:
            errors.append(f"[{cid}] K1 item ke-{idx} mempunyai no={q.get('no')} (mesti {idx})")
        norm_stem = re.sub(r"\s+", " ", str(q.get("stem_bm", "")).strip().lower())
        if norm_stem in seen_stems:
            errors.append(f"[{cid}] K1 Q{idx} stem bertindih (duplikat): {norm_stem[:70]}")
        seen_stems.add(norm_stem)
        if q.get("answer") not in ("A", "B", "C", "D"):
            errors.append(f"[{cid}] K1 Q{idx} jawapan tidak sah: {q.get('answer')}")
        if len(q.get("options", [])) != 4:
            errors.append(f"[{cid}] K1 Q{idx} mesti ada 4 pilihan A-D")
        if q.get("diagram") and not (ASSETS_DIR / f"{q['diagram']}.png").exists():
            errors.append(f"[{cid}] K1 Q{idx} rajah tiada: {q['diagram']}")

    # Kertas 2 Bahagian A
    k2a = data.get("bahagian3_k2_struktur", [])
    if len(k2a) != 4 * mult:
        errors.append(f"[{cid}] K2 Bahagian A perlu {4 * mult} soalan struktur (ada {len(k2a)})")
    for idx, q in enumerate(k2a, 1):
        if q.get("no") != idx:
            errors.append(f"[{cid}] K2A item ke-{idx} mempunyai no={q.get('no')} (mesti {idx})")
        sub_sum = sum(p.get("marks", 0) for p in q.get("parts", []))
        if sub_sum != q.get("totalMarks"):
            errors.append(f"[{cid}] K2A S{idx} jumlah sub-markah ({sub_sum}) != totalMarks ({q.get('totalMarks')})")
        c_sum = sum(q.get("constructMarks", {}).values())
        if c_sum != q.get("totalMarks"):
            errors.append(f"[{cid}] K2A S{idx} jumlah constructMarks ({c_sum}) != totalMarks ({q.get('totalMarks')})")
        for p in q.get("parts", []):
            sch_sum = sum(s.get("m", 0) for s in p.get("scheme", []))
            if sch_sum != p.get("marks"):
                errors.append(f"[{cid}] K2A S{idx}({p.get('label')}) skema ({sch_sum}) != marks ({p.get('marks')})")
        if q.get("diagram") and not (ASSETS_DIR / f"{q['diagram']}.png").exists():
            errors.append(f"[{cid}] K2A S{idx} rajah tiada: {q['diagram']}")
        if idx % 4 == 0:
            qc = q.get("constructMarks", {})
            if (qc.get("KK04", 0) + qc.get("KK05", 0)) < 2:
                errors.append(f"[{cid}] K2A Soalan {idx} (10m) mesti mengandungi elemen KK04 (Menilai) atau KK05 (Mencipta)")

    # Kertas 2 Bahagian B & C
    k2bc = data.get("bahagian4_k2_esei", [])
    if len(k2bc) != 2 * mult:
        errors.append(f"[{cid}] K2 Bahagian B & C perlu {2 * mult} soalan esei (ada {len(k2bc)})")
    sec_counts = Counter(q.get("section") for q in k2bc)
    if sec_counts["B"] != mult or sec_counts["C"] != mult:
        errors.append(f"[{cid}] K2 Esei mesti ada {mult} Bahagian B dan {mult} Bahagian C (dapat {dict(sec_counts)})")
    for idx, q in enumerate(k2bc, 1):
        sec = q.get("section", "?")
        expected_no = len(k2a) + idx
        if q.get("no") != expected_no:
            errors.append(f"[{cid}] K2 Bahagian {sec} item ke-{idx} mempunyai no={q.get('no')} (mesti {expected_no})")
        sub_sum = sum(p.get("marks", 0) for p in q.get("parts", []))
        if sub_sum != 20 or q.get("totalMarks") != 20:
            errors.append(f"[{cid}] K2 Bahagian {sec} S{q.get('no')} mesti 20 markah (sub_sum={sub_sum}, total={q.get('totalMarks')})")
        c_sum = sum(q.get("constructMarks", {}).values())
        if c_sum != 20:
            errors.append(f"[{cid}] K2 Bahagian {sec} S{q.get('no')} constructMarks ({c_sum}) != 20")
        for p in q.get("parts", []):
            sch_sum = sum(s.get("m", 0) for s in p.get("scheme", []))
            if sch_sum != p.get("marks"):
                errors.append(f"[{cid}] K2 Bhg {sec} S{q.get('no')}({p.get('label')}) skema ({sch_sum}) != marks ({p.get('marks')})")
        if q.get("diagram") and not (ASSETS_DIR / f"{q['diagram']}.png").exists():
            errors.append(f"[{cid}] K2 Bahagian {sec} S{q.get('no')} rajah tiada: {q['diagram']}")

    if errors:
        raise ValueError("RALAT VALIDASI JSI/MODUL:\n  - " + "\n  - ".join(errors))


# ============================================================================
# 2. UTILITI DOCX STYLING
# ============================================================================
def _set_cell_shading(cell, hex_color):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def _set_cell_margins(cell, top=80, bottom=80, left=110, right=110):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for m, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{m}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def _set_table_borders(table, color="94A3B8", sz="4"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:bottom w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:right w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideH w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideV w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'</w:tblBorders>'
    )
    tblPr.append(borders)


def _set_cell_borders_custom(cell, top=None, bottom=None, left=None, right=None):
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = OxmlElement("w:tcBorders")
    for side, spec in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        if spec is None:
            continue
        val, sz, color = spec
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:val"), val)
        if val != "nil" and val != "none":
            node.set(qn("w:sz"), str(sz))
            node.set(qn("w:space"), "0")
            node.set(qn("w:color"), color)
        tcBorders.append(node)
    tcPr.append(tcBorders)


def _set_table_borderless(table):
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/>'
        f'<w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/>'
        f'<w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/>'
        f'<w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/>'
        f'<w:insideH w:val="none" w:sz="0" w:space="0" w:color="auto"/>'
        f'<w:insideV w:val="none" w:sz="0" w:space="0" w:color="auto"/>'
        f'</w:tblBorders>'
    )
    tblPr.append(borders)


def _new_doc(landscape=False, spm_exam=False):
    d = docx.Document()
    sec = d.sections[0]
    if landscape:
        sec.orientation = docx.enum.section.WD_ORIENT.LANDSCAPE
        sec.page_width = Cm(29.7)
        sec.page_height = Cm(21.0)
        sec.top_margin = Cm(1.4)
        sec.bottom_margin = Cm(1.4)
        sec.left_margin = Cm(1.5)
        sec.right_margin = Cm(1.5)
    else:
        sec.page_width = Cm(21.0)
        sec.page_height = Cm(29.7)
        sec.top_margin = Cm(1.8)
        sec.bottom_margin = Cm(1.8)
        sec.left_margin = Cm(1.8)
        sec.right_margin = Cm(1.8)
    normal = d.styles["Normal"]
    normal.font.name = "Times New Roman" if spm_exam else "Calibri"
    normal.font.size = Pt(10.5 if spm_exam else 10)
    normal.font.color.rgb = RGBColor(0x00, 0x00, 0x00)
    normal.paragraph_format.space_after = Pt(2.5)
    normal.paragraph_format.line_spacing = 1.15
    return d


def _add_header_footer(doc, meta, doc_kind, spm_exam=False):
    sec = doc.sections[0]
    if spm_exam:
        sec.different_first_page_header_footer = True
        hdr = sec.header.paragraphs[0]
        hdr.alignment = WD_ALIGN_PARAGRAPH.LEFT
        r1 = hdr.add_run("4541/1 & 4541/2")
        r1.bold = True; r1.font.name = "Times New Roman"; r1.font.size = Pt(9.5); r1.font.color.rgb = RGBColor(0x00, 0x00, 0x00)
        r2 = hdr.add_run(f"\t\tKIMIA T{meta['form']} BAB {meta['chapterNo']} ({doc_kind})")
        r2.font.name = "Times New Roman"; r2.font.size = Pt(9); r2.font.color.rgb = RGBColor(0x11, 0x11, 0x11)

        ftr = sec.footer.paragraphs[0]
        ftr.alignment = WD_ALIGN_PARAGRAPH.LEFT
        rf1 = ftr.add_run("4541 © Panitia Kimia SMK Mutiara, W.P. Labuan (WEE1015)\t\t")
        rf1.font.name = "Times New Roman"; rf1.font.size = Pt(8.5); rf1.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
        rf2 = ftr.add_run("[Lihat halaman sebelah")
        rf2.bold = True; rf2.font.name = "Times New Roman"; rf2.font.size = Pt(8.5); rf2.font.color.rgb = RGBColor(0x00, 0x00, 0x00)
        return

    hdr = sec.header.paragraphs[0]
    hdr.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r = hdr.add_run(f"PANITIA KIMIA • SMK MUTIARA, W.P. LABUAN (WEE1015)  |  T{meta['form']} BAB {meta['chapterNo']} ({doc_kind})")
    r.font.size = Pt(8)
    r.font.color.rgb = RGBColor(0x47, 0x55, 0x69)

    ftr = sec.footer.paragraphs[0]
    ftr.alignment = WD_ALIGN_PARAGRAPH.CENTER
    rf = ftr.add_run(f"Modul Lengkap Kimia KSSM (Zero → Mahir SPM) • {meta['title_bm']} / {meta['title_en']} • Mutiara ChemLab")
    rf.font.size = Pt(8)
    rf.font.color.rgb = RGBColor(0x64, 0x74, 0x8B)


def _add_rich_runs(p, text, base_italic=False, base_color=None, font_size=10, font_name=None):
    """Support **bold** inline markers for LPM keywords."""
    clean_text = re.sub(r"`([^`]+)`", r"\1", str(text or ""))
    parts = re.split(r"(\*\*[^*]+\*\*)", clean_text)
    for part in parts:
        if not part:
            continue
        is_bold = part.startswith("**") and part.endswith("**")
        clean = part[2:-2] if is_bold else part
        run = p.add_run(clean)
        run.bold = is_bold
        run.italic = base_italic
        run.font.size = Pt(font_size)
        if font_name:
            run.font.name = font_name
        if base_color:
            run.font.color.rgb = base_color


def _add_bilingual(container, bm, en="", bold_bm=False, size=10, space_after=3, indent_cm=0, spm_exam=False):
    p = container.add_paragraph()
    p.paragraph_format.space_after = Pt(space_after)
    if indent_cm:
        p.paragraph_format.left_indent = Cm(indent_cm)
    fname = "Times New Roman" if spm_exam else None
    bm_col = RGBColor(0x00, 0x00, 0x00) if spm_exam else RGBColor(0x0F, 0x17, 0x2A)
    en_col = RGBColor(0x1F, 0x29, 0x37) if spm_exam else RGBColor(0x33, 0x41, 0x55)
    if bold_bm:
        r = p.add_run(re.sub(r"`([^`]+)`", r"\1", str(bm or "")))
        r.bold = True
        r.font.size = Pt(size)
        if fname:
            r.font.name = fname
        r.font.color.rgb = bm_col
    else:
        _add_rich_runs(p, bm, base_italic=False, base_color=bm_col, font_size=size, font_name=fname)
    if en:
        p.add_run("\n")
        _add_rich_runs(p, en, base_italic=True, base_color=en_col, font_size=max(size - 0.5, 8.5), font_name=fname)
    return p


def _add_spm_section_header_docx(doc, title_bm, title_en="", subtitle_bm="", subtitle_en="", marks_tag=""):
    """Formal monochrome LPM SPM section header (ink-saving black border)."""
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Cm(17.4)
    _set_table_borders(tbl, "000000", "8")
    cell = tbl.cell(0, 0)
    _set_cell_shading(cell, "F3F4F6")
    _set_cell_margins(cell, top=80, bottom=80, left=120, right=120)
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(1)
    r1 = p.add_run(title_bm)
    r1.bold = True; r1.font.name = "Times New Roman"; r1.font.size = Pt(11.5); r1.font.color.rgb = RGBColor(0x00, 0x00, 0x00)
    if marks_tag:
        rm = p.add_run(f"   [{marks_tag}]")
        rm.bold = True; rm.font.name = "Times New Roman"; rm.font.size = Pt(10.5)
    if title_en:
        p.add_run("\n")
        r2 = p.add_run(title_en)
        r2.italic = True; r2.font.name = "Times New Roman"; r2.font.size = Pt(10); r2.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    if subtitle_bm:
        p2 = doc.add_paragraph()
        p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p2.paragraph_format.space_before = Pt(3)
        p2.paragraph_format.space_after = Pt(4)
        rs1 = p2.add_run(subtitle_bm)
        rs1.bold = True; rs1.font.name = "Times New Roman"; rs1.font.size = Pt(9.5)
        if subtitle_en:
            p2.add_run("\n")
            rs2 = p2.add_run(subtitle_en)
            rs2.italic = True; rs2.font.name = "Times New Roman"; rs2.font.size = Pt(9)
    else:
        sp = doc.add_paragraph()
        sp.paragraph_format.space_after = Pt(2)


def _add_spm_cover_docx(doc, meta, doc_code, subtitle_bm, subtitle_en, k1_total, k2a_total, k2bc_total, is_student=True):
    """Authentic LPM SPM 4541/1 & 4541/2 Front Cover Page (Page 1)."""
    # Top row: Paper code left, Exam label right
    top_t = doc.add_table(rows=1, cols=2)
    top_t.alignment = WD_TABLE_ALIGNMENT.CENTER
    top_t.autofit = False
    top_t.columns[0].width = Cm(8.7)
    top_t.columns[1].width = Cm(8.7)
    _set_table_borderless(top_t)
    p_l = top_t.cell(0, 0).paragraphs[0]
    rl = p_l.add_run(doc_code)
    rl.bold = True; rl.font.name = "Times New Roman"; rl.font.size = Pt(12)
    p_r = top_t.cell(0, 1).paragraphs[0]
    p_r.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    rr = p_r.add_run("MODUL PEPERIKSAAN SPM" if is_student else "PERATURAN PEMARKAHAN")
    rr.bold = True; rr.font.name = "Times New Roman"; rr.font.size = Pt(11)

    if is_student:
        # Candidate Info Box (Authentic SPM 4541 style)
        ct = doc.add_table(rows=2, cols=2)
        ct.alignment = WD_TABLE_ALIGNMENT.CENTER
        ct.autofit = False
        ct.columns[0].width = Cm(11.4)
        ct.columns[1].width = Cm(6.0)
        _set_table_borders(ct, "000000", "6")
        info = [
            ("NAMA / NAME: ....................................................................................", "KELAS / CLASS: ........................."),
            ("NO. KAD PENGENALAN / I.C. NO.: ...............................................", "TARIKH / DATE: ........................."),
        ]
        for ri, row_vals in enumerate(info):
            for ci, val in enumerate(row_vals):
                c = ct.cell(ri, ci)
                _set_cell_margins(c, 65, 65, 90, 90)
                r = c.paragraphs[0].add_run(val)
                r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(9.5)

    # Central Official Masthead
    pm = doc.add_paragraph()
    pm.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pm.paragraph_format.space_before = Pt(16)
    pm.paragraph_format.space_after = Pt(10)
    lines = [
        ("PANITIA KIMIA\n", True, False, 11.5),
        ("SEKOLAH MENENGAH KEBANGSAAN MUTIARA, W.P. LABUAN (WEE1015)\n\n", True, False, 11),
        ("MODUL PENTAKSIRAN BERFORMAT PEPERIKSAAN SPM\n", True, False, 11.5),
        ("KIMIA\n", True, False, 18),
        ("CHEMISTRY\n\n", True, True, 14),
        (f"TINGKATAN {meta['form']}  •  BAB {meta['chapterNo']}: {meta['title_bm'].upper()}\n", True, False, 12),
        (f"Form {meta['form']}  •  Chapter {meta['chapterNo']}: {meta['title_en']}\n", False, True, 11),
        (f"\n{subtitle_bm}  /  {subtitle_en}", True, False, 10),
    ]
    for txt, is_b, is_i, sz in lines:
        run = pm.add_run(txt)
        run.bold = is_b; run.italic = is_i
        run.font.name = "Times New Roman"; run.font.size = Pt(sz)

    # Formal "JANGAN BUKA" Rule Box
    jt = doc.add_table(rows=1, cols=1)
    jt.alignment = WD_TABLE_ALIGNMENT.CENTER
    jt.autofit = False
    jt.columns[0].width = Cm(17.4)
    _set_table_borders(jt, "000000", "10")
    jc = jt.cell(0, 0)
    _set_cell_margins(jc, 80, 80, 120, 120)
    jp = jc.paragraphs[0]
    jp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if is_student:
        jr1 = jp.add_run("JANGAN BUKA KERTAS PEPERIKSAAN INI SEHINGGA DIBERITAHU\n")
        jr1.bold = True; jr1.font.name = "Times New Roman"; jr1.font.size = Pt(10.5)
        jr2 = jp.add_run("DO NOT OPEN THIS EXAMINATION PAPER UNTIL TOLD TO DO SO")
        jr2.bold = True; jr2.italic = True; jr2.font.name = "Times New Roman"; jr2.font.size = Pt(9.8)
    else:
        jr1 = jp.add_run("PERATURAN PEMARKAHAN INI ADALAH UNTUK KEGUNAAN GURU & PEMERIKSA SAHAJA\n")
        jr1.bold = True; jr1.font.name = "Times New Roman"; jr1.font.size = Pt(10.5)
        jr2 = jp.add_run("THIS MARKING SCHEME IS FOR TEACHERS' & EXAMINERS' USE ONLY — LPM KEYWORDS IN BOLD")
        jr2.bold = True; jr2.italic = True; jr2.font.name = "Times New Roman"; jr2.font.size = Pt(9.5)

    if is_student:
        # Instructions + Examiner Mark Summary side-by-side (Authentic SPM Cover!)
        doc.add_paragraph().paragraph_format.space_after = Pt(4)
        pi = doc.add_paragraph()
        pi.paragraph_format.space_after = Pt(3)
        ri1 = pi.add_run("ARAHAN KEPADA CALON  /  ")
        ri1.bold = True; ri1.font.name = "Times New Roman"; ri1.font.size = Pt(10)
        ri2 = pi.add_run("INSTRUCTIONS TO CANDIDATES")
        ri2.bold = True; ri2.italic = True; ri2.font.name = "Times New Roman"; ri2.font.size = Pt(9.5)

        instr = [
            ("1. Kertas modul ini adalah dalam dwibahasa (Bahasa Melayu dan Bahasa Inggeris).",
             "This module paper is bilingual (Bahasa Melayu and English)."),
            ("2. Modul ini mengandungi 5 bahagian bertingkat: Bahagian 0 (Nota Poket), Bahagian 1 (Pemantapan Asas), Bahagian 2 (Kertas 1: 4541/1), Bahagian 3 (Kertas 2 Bahagian A: 4541/2) dan Bahagian 4 (Kertas 2 Bahagian B & C: 4541/2).",
             "This module consists of 5 progressive sections: Section 0 (Pocket Notes), Section 1 (Foundation Drills), Section 2 (Paper 1: 4541/1), Section 3 (Paper 2 Section A: 4541/2) and Section 4 (Paper 2 Sections B & C: 4541/2)."),
            ("3. Bagi Kertas 1, hitamkan satu jawapan sahaja bagi setiap soalan pada Borang Jawapan Objektif (OMR) yang disediakan.",
             "For Paper 1, blacken only one answer for each question on the Objective Answer Sheet (OMR) provided."),
            ("4. Bagi Kertas 2 Bahagian A, tulis jawapan anda pada ruang yang disediakan. Bagi Bahagian B dan C, tulis jawapan pada kertas tulis yang disediakan.",
             "For Paper 2 Section A, write your answers in the spaces provided. For Sections B and C, write your answers on the writing paper provided."),
            ("5. Anda dibenarkan menggunakan kalkulator saintifik yang tidak boleh diprogram. Tunjukkan langkah kerja pengiraan dengan jelas.",
             "You may use a non-programmable scientific calculator. Show your calculation working clearly."),
        ]
        for bm_i, en_i in instr:
            _add_bilingual(doc, bm_i, en_i, size=9.2, space_after=2, indent_cm=0.3, spm_exam=True)

        # Cover Examiner's Use Summary Table
        doc.add_paragraph().paragraph_format.space_after = Pt(4)
        pe = doc.add_paragraph()
        pe.alignment = WD_ALIGN_PARAGRAPH.CENTER
        re1 = pe.add_run("Untuk Kegunaan Pemeriksa  /  ")
        re1.bold = True; re1.font.name = "Times New Roman"; re1.font.size = Pt(9.5)
        re2 = pe.add_run("For Examiner's Use")
        re2.bold = True; re2.italic = True; re2.font.name = "Times New Roman"; re2.font.size = Pt(9)

        et = doc.add_table(rows=5, cols=4)
        et.alignment = WD_TABLE_ALIGNMENT.CENTER
        et.autofit = False
        _set_table_borders(et, "000000", "6")
        col_w = [Cm(5.8), Cm(4.2), Cm(3.7), Cm(3.7)]
        hdrs = ["Bahagian / Section", "Soalan / Questions", "Markah Penuh /\nFull Marks", "Markah Diperoleh /\nMarks Obtained"]
        for ci, h in enumerate(hdrs):
            c = et.cell(0, ci)
            c.width = col_w[ci]
            _set_cell_shading(c, "F3F4F6")
            _set_cell_margins(c, 45, 45, 65, 65)
            c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            r = c.paragraphs[0].add_run(h)
            r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(8.8)
        rows_ex = [
            ("Kertas 1 (4541/1)", f"Soalan 1 – {k1_total} (Set 1–3)", str(k1_total), ""),
            ("Kertas 2 • Bahagian A (4541/2)", "Soalan 1 – 12 (Set 1–3)", str(k2a_total), ""),
            ("Kertas 2 • Bahagian B & C (4541/2)", "Soalan 13 – 18 (Set 1–3)", str(k2bc_total), ""),
            ("JUMLAH KESELURUHAN / TOTAL", "", str(k1_total + k2a_total + k2bc_total), ""),
        ]
        for ri, rvals in enumerate(rows_ex, 1):
            for ci, val in enumerate(rvals):
                c = et.cell(ri, ci)
                c.width = col_w[ci]
                if ri == 4:
                    _set_cell_shading(c, "F3F4F6")
                _set_cell_margins(c, 45, 45, 65, 65)
                if ci >= 1:
                    c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
                r = c.paragraphs[0].add_run(val)
                r.bold = (ri == 4 or ci == 2)
                r.font.name = "Times New Roman"; r.font.size = Pt(8.8)

    # DSKP alignment footer on cover
    p_sp = doc.add_paragraph()
    p_sp.paragraph_format.space_before = Pt(8)
    r_sk = p_sp.add_run("Penjajaran Standard Kandungan DSKP KSSM: ")
    r_sk.bold = True; r_sk.font.name = "Times New Roman"; r_sk.font.size = Pt(8.5)
    r_skv = p_sp.add_run(" • ".join(meta.get("skList", [])))
    r_skv.font.name = "Times New Roman"; r_skv.font.size = Pt(8.5)
    doc.add_page_break()


def _add_diagram_docx(container, diagram_id, caption_bm="", caption_en="", width_cm=11.8):
    img_path = ASSETS_DIR / f"{diagram_id}.png"
    if not img_path.exists():
        return
    p = container.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(2)
    run = p.add_run()
    run.add_picture(str(img_path), width=Cm(width_cm))
    if caption_bm or caption_en:
        pc = container.add_paragraph()
        pc.alignment = WD_ALIGN_PARAGRAPH.CENTER
        pc.paragraph_format.space_after = Pt(4)
        r1 = pc.add_run(caption_bm)
        r1.bold = True; r1.font.name = "Times New Roman"; r1.font.size = Pt(8.8)
        if caption_en:
            pc.add_run("\n")
            r2 = pc.add_run(caption_en)
            r2.italic = True; r2.font.name = "Times New Roman"; r2.font.size = Pt(8.5)


def _add_answer_lines_docx(container, n_lines=2, marks=None, line_chars=82, spm_exam=True):
    for i in range(n_lines):
        p = container.add_paragraph()
        p.paragraph_format.left_indent = Cm(0.55)
        p.paragraph_format.space_after = Pt(4)
        line_str = "." * line_chars
        if marks is not None and i == n_lines - 1:
            mlbl = "markah" if marks > 1 else "markah"
            elbl = "marks" if marks > 1 else "mark"
            r = p.add_run("." * max(36, line_chars - 24) + "  ")
            r.font.name = "Times New Roman" if spm_exam else "Calibri"; r.font.size = Pt(9.5)
            rm = p.add_run(f"[{marks} {mlbl} / ")
            rm.bold = True; rm.font.name = "Times New Roman" if spm_exam else "Calibri"; rm.font.size = Pt(9)
            rme = p.add_run(f"{marks} {elbl}]")
            rme.bold = True; rme.italic = True; rme.font.name = "Times New Roman" if spm_exam else "Calibri"; rme.font.size = Pt(8.8)
            continue
        r = p.add_run(line_str)
        r.font.name = "Times New Roman" if spm_exam else "Calibri"; r.font.size = Pt(9.5)


def _add_draw_box_docx(container, label_bm, label_en="", height_lines=5, marks=None, width_cm=13.4):
    tbl = container.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Cm(width_cm)
    _set_table_borders(tbl, "000000", "6")
    c = tbl.cell(0, 0)
    _set_cell_margins(c, top=60, bottom=60, left=90, right=90)
    p = c.paragraphs[0]
    r1 = p.add_run(label_bm)
    r1.bold = True; r1.font.name = "Times New Roman"; r1.font.size = Pt(8.8)
    if label_en:
        r2 = p.add_run(f" / {label_en}")
        r2.italic = True; r2.font.name = "Times New Roman"; r2.font.size = Pt(8.5)
    for _ in range(height_lines):
        c.add_paragraph("")
    if marks is not None:
        pm = c.add_paragraph()
        pm.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        rm = pm.add_run(f"[{marks} markah / {marks} {'marks' if marks > 1 else 'mark'}]")
        rm.bold = True; rm.font.name = "Times New Roman"; rm.font.size = Pt(8.8)


def _add_set_divider_docx(doc, set_no, title_bm, title_en):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(5)
    r1 = p.add_run(f"—  SET {set_no}: {title_bm.upper()}  —")
    r1.bold = True; r1.font.name = "Times New Roman"; r1.font.size = Pt(10.5)
    if title_en:
        p.add_run("\n")
        r2 = p.add_run(title_en)
        r2.italic = True; r2.font.name = "Times New Roman"; r2.font.size = Pt(9.2)


def _add_omr_sheet_docx(doc, k1_total):
    """Printable SPM 4541/1 Objective Answer Sheet (OMR) 1..60."""
    doc.add_page_break()
    _add_spm_section_header_docx(
        doc,
        f"BORANG JAWAPAN OBJEKTIF (OMR) — KERTAS 1 (4541/1)",
        f"OBJECTIVE ANSWER SHEET (OMR) — PAPER 1 ({k1_total} ITEMS)",
        "Hitamkan ruang jawapan yang betul menggunakan pensel 2B.",
        "Blacken the correct answer space using a 2B pencil."
    )
    cols_grp = 3 if k1_total >= 40 else 2
    per_col = (k1_total + cols_grp - 1) // cols_grp
    t = doc.add_table(rows=1 + per_col, cols=cols_grp * 2)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    _set_table_borders(t, "000000", "4")
    for g in range(cols_grp):
        c_no = t.cell(0, g * 2)
        c_opt = t.cell(0, g * 2 + 1)
        _set_cell_shading(c_no, "F3F4F6"); _set_cell_shading(c_opt, "F3F4F6")
        _set_cell_margins(c_no, 35, 35, 45, 45); _set_cell_margins(c_opt, 35, 35, 55, 55)
        c_no.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        c_opt.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        r1 = c_no.paragraphs[0].add_run("No.")
        r1.bold = True; r1.font.name = "Times New Roman"; r1.font.size = Pt(8.5)
        r2 = c_opt.paragraphs[0].add_run(f"Set {g+1}  ( A  B  C  D )")
        r2.bold = True; r2.font.name = "Times New Roman"; r2.font.size = Pt(8.5)
    for row_i in range(per_col):
        for g in range(cols_grp):
            qno = g * per_col + row_i + 1
            c_no = t.cell(1 + row_i, g * 2)
            c_opt = t.cell(1 + row_i, g * 2 + 1)
            _set_cell_margins(c_no, 28, 28, 40, 40); _set_cell_margins(c_opt, 28, 28, 55, 55)
            c_no.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            c_opt.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            if qno <= k1_total:
                rn = c_no.paragraphs[0].add_run(str(qno))
                rn.bold = True; rn.font.name = "Times New Roman"; rn.font.size = Pt(8.5)
                ro = c_opt.paragraphs[0].add_run("Ⓐ   Ⓑ   Ⓒ   Ⓓ")
                ro.font.name = "Segoe UI Symbol"; ro.font.size = Pt(9.5)


# ============================================================================
# 3. PENJANA DOCX — MODUL PELAJAR (FORMAT RASMI PEPERIKSAAN SPM 4541)
# ============================================================================
def build_student_docx(data, out_path):
    meta = data["meta"]
    k1_list = data.get("bahagian2_kertas1", [])
    k2a_list = data.get("bahagian3_k2_struktur", [])
    k2bc_list = data.get("bahagian4_k2_esei", [])
    k1_total = len(k1_list)
    k2a_total = sum(q["totalMarks"] for q in k2a_list)
    k2bc_total = sum(q["totalMarks"] for q in k2bc_list)
    mult = max(1, k1_total // 20)

    doc = _new_doc(landscape=False, spm_exam=True)
    _add_header_footer(doc, meta, "KERTAS SOALAN SPM", spm_exam=True)
    _add_spm_cover_docx(
        doc, meta, "4541/1 & 4541/2",
        "KERTAS SOALAN & BUKU KERJA PELAJAR (DWIBAHASA)",
        "STUDENT EXAMINATION MODULE (BILINGUAL)",
        k1_total, k2a_total, k2bc_total, is_student=True
    )

    # --- BAHAGIAN 0: NOTA POKET & FORMULA WAJIB ---
    b0 = data["bahagian0_nota_poket"]
    _add_spm_section_header_docx(
        doc, "BAHAGIAN 0: NOTA POKET, PETA KONSEP & FORMULA WAJIB",
        "SECTION 0: POCKET NOTES, CONCEPT MAP & ESSENTIAL FORMULAE"
    )
    if b0.get("diagram"):
        _add_diagram_docx(doc, b0["diagram"], b0.get("diagramCaption_bm", ""), b0.get("diagramCaption_en", ""), width_cm=13.2)

    tbl = doc.add_table(rows=1, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    _set_table_borders(tbl, "000000", "4")
    hdrs = ["Konsep / Istilah Utama (Key Concept)", "Huraian Ringkas & Kata Kunci LPM (Concise Explanation)"]
    for ci, h in enumerate(hdrs):
        c = tbl.cell(0, ci)
        _set_cell_shading(c, "F3F4F6")
        _set_cell_margins(c, 60, 60, 90, 90)
        r = c.paragraphs[0].add_run(h)
        r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(9.2)
    for item in b0.get("concepts", []):
        row = tbl.add_row()
        c0, c1 = row.cells[0], row.cells[1]
        _set_cell_margins(c0, 55, 55, 85, 85)
        _set_cell_margins(c1, 55, 55, 85, 85)
        c0.paragraphs[0].text = ""
        _add_bilingual(c0, item["term_bm"], item["term_en"], bold_bm=True, size=9.2, space_after=1, spm_exam=True)
        c1.paragraphs[0].text = ""
        _add_bilingual(c1, item["desc_bm"], item["desc_en"], bold_bm=False, size=9.2, space_after=1, spm_exam=True)

    if b0.get("formulas"):
        pf = doc.add_paragraph()
        pf.paragraph_format.space_before = Pt(6)
        rf = pf.add_run("Formula, Persamaan & Unit Wajib (Essential Formulae & Units):")
        rf.bold = True; rf.font.name = "Times New Roman"; rf.font.size = Pt(9.8)
        for fm in b0["formulas"]:
            _add_bilingual(doc, f"• {fm['bm']}", fm.get("en", ""), size=9.3, space_after=2, indent_cm=0.4, spm_exam=True)

    # --- BAHAGIAN 1: PEMANTAPAN ASAS (TP1-TP2) ---
    doc.add_page_break()
    _add_spm_section_header_docx(
        doc, "BAHAGIAN 1: LATIHAN PEMANTAPAN ASAS (TP1–TP2)",
        "SECTION 1: FOUNDATION SCAFFOLDING DRILLS (TP1–TP2)"
    )
    for idx, drill in enumerate(data.get("bahagian1_pemantapan", []), 1):
        if mult > 1 and (idx - 1) % 4 == 0:
            if idx > 1:
                doc.add_page_break()
            s_no = ((idx - 1) // 4) + 1
            _add_set_divider_docx(doc, s_no, f"Pemantapan Asas (Latihan {idx}–{idx+3})", f"Foundation Drills {idx}–{idx+3}")
        _add_bilingual(doc, f"Latihan {idx}: {drill['title_bm']}", f"Drill {idx}: {drill['title_en']}", bold_bm=True, size=10, space_after=2, spm_exam=True)
        _add_bilingual(doc, drill["instruction_bm"], drill["instruction_en"], size=9.5, space_after=4, spm_exam=True)
        dtype = drill.get("type")
        if dtype == "choice_words":
            for si, st in enumerate(drill.get("items", []), 1):
                _add_bilingual(doc, f"({si}) {st['bm']}", st.get("en", ""), size=9.8, space_after=3, indent_cm=0.4, spm_exam=True)
        elif dtype == "fill_table":
            headers = drill.get("headers", [])
            rows = drill.get("rows", [])
            t = doc.add_table(rows=1 + len(rows), cols=len(headers))
            t.alignment = WD_TABLE_ALIGNMENT.CENTER
            _set_table_borders(t, "000000", "4")
            for ci, h in enumerate(headers):
                c = t.cell(0, ci)
                _set_cell_shading(c, "F3F4F6")
                _set_cell_margins(c, 55, 55, 80, 80)
                r = c.paragraphs[0].add_run(h)
                r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(9)
            for ri, rv in enumerate(rows, 1):
                for ci, val in enumerate(rv):
                    c = t.cell(ri, ci)
                    _set_cell_margins(c, 60, 60, 80, 80)
                    r = c.paragraphs[0].add_run(str(val))
                    r.font.name = "Times New Roman"; r.font.size = Pt(9)
            doc.add_paragraph().paragraph_format.space_after = Pt(2)
        elif dtype == "draw_guided":
            for box in drill.get("boxes", []):
                _add_draw_box_docx(doc, box["label_bm"], box.get("label_en", ""), height_lines=5, width_cm=15.6)
                doc.add_paragraph().paragraph_format.space_after = Pt(2)
        else:
            for si, st in enumerate(drill.get("items", []), 1):
                _add_bilingual(doc, f"({si}) {st['bm']}", st.get("en", ""), size=9.8, space_after=2, indent_cm=0.4, spm_exam=True)
                _add_answer_lines_docx(doc, st.get("lines", 1), line_chars=96)

    # --- BAHAGIAN 2: KERTAS 1 (4541/1 — SOALAN OBJEKTIF) ---
    doc.add_page_break()
    _add_spm_section_header_docx(
        doc,
        f"KERTAS 1 (4541/1) — SOALAN OBJEKTIF",
        f"PAPER 1 (4541/1) — OBJECTIVE QUESTIONS ({k1_total} ITEMS • JSI 5:3:2)",
        "Jawab semua soalan. Setiap soalan diikuti oleh empat pilihan jawapan, A, B, C dan D. Pilih satu jawapan yang terbaik.",
        "Answer all questions. Each question is followed by four alternative answers, A, B, C and D. Choose the best answer.",
        marks_tag=f"{k1_total} markah / marks"
    )
    for idx_q, q in enumerate(k1_list):
        if mult > 1 and idx_q % 20 == 0:
            if idx_q > 0:
                doc.add_page_break()
            s_no = (idx_q // 20) + 1
            _add_set_divider_docx(doc, s_no, f"Kertas 1 • 4541/1 (Soalan {idx_q+1}–{idx_q+20})", f"Paper 1 Set {s_no} (Questions {idx_q+1}–{idx_q+20})")
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(5)
        p.paragraph_format.space_after = Pt(2)
        p.paragraph_format.left_indent = Cm(0.75)
        p.paragraph_format.first_line_indent = Cm(-0.75)
        rn = p.add_run(f"{q['no']}.\t")
        rn.bold = True; rn.font.name = "Times New Roman"; rn.font.size = Pt(10.2)
        _add_rich_runs(p, q["stem_bm"], font_size=10.2, font_name="Times New Roman")
        if q.get("stem_en"):
            p.add_run("\n")
            _add_rich_runs(p, q["stem_en"], base_italic=True, font_size=9.6, font_name="Times New Roman")
        if q.get("diagram"):
            _add_diagram_docx(doc, q["diagram"], q.get("diagramCaption_bm", ""), q.get("diagramCaption_en", ""), width_cm=11.0)
        if q.get("statements"):
            for st in q["statements"]:
                _add_bilingual(doc, st["bm"], st.get("en", ""), size=9.6, space_after=1.5, indent_cm=1.1, spm_exam=True)
        # Check if options are short enough for authentic 2x2 SPM grid
        max_opt_len = max(len(o.get("bm", "")) + (len(o.get("en", "")) if o.get("en") != o.get("bm") else 0) for o in q["options"])
        if max_opt_len <= 42:
            ot = doc.add_table(rows=2, cols=2)
            ot.alignment = WD_TABLE_ALIGNMENT.CENTER
            ot.autofit = False
            _set_table_borderless(ot)
            for oi, opt in enumerate(q["options"]):
                ltr = chr(65 + oi)
                c = ot.cell(oi // 2, oi % 2)
                c.width = Cm(8.0)
                _set_cell_margins(c, 18, 18, 80, 40)
                po = c.paragraphs[0]
                po.paragraph_format.space_after = Pt(1)
                rl = po.add_run(f"{ltr}   ")
                rl.bold = True; rl.font.name = "Times New Roman"; rl.font.size = Pt(9.8)
                _add_rich_runs(po, opt["bm"], font_size=9.8, font_name="Times New Roman")
                if opt.get("en") and opt["en"] != opt["bm"]:
                    po.add_run("\n     ")
                    _add_rich_runs(po, opt["en"], base_italic=True, font_size=9.2, font_name="Times New Roman")
        else:
            for oi, opt in enumerate(q["options"]):
                ltr = chr(65 + oi)
                po = doc.add_paragraph()
                po.paragraph_format.left_indent = Cm(1.35)
                po.paragraph_format.first_line_indent = Cm(-0.55)
                po.paragraph_format.space_after = Pt(1.5)
                rl = po.add_run(f"{ltr}\t")
                rl.bold = True; rl.font.name = "Times New Roman"; rl.font.size = Pt(9.8)
                _add_rich_runs(po, opt["bm"], font_size=9.8, font_name="Times New Roman")
                if opt.get("en") and opt["en"] != opt["bm"]:
                    po.add_run("\n")
                    _add_rich_runs(po, opt["en"], base_italic=True, font_size=9.2, font_name="Times New Roman")

    # Add printable OMR Sheet at end of Paper 1
    _add_omr_sheet_docx(doc, k1_total)

    # --- BAHAGIAN 3: KERTAS 2 BAHAGIAN A (4541/2 — STRUKTUR + RUANGAN PEMERIKSA) ---
    doc.add_page_break()
    _add_spm_section_header_docx(
        doc,
        "KERTAS 2 (4541/2) — BAHAGIAN A (SOALAN STRUKTUR)",
        "PAPER 2 (4541/2) — SECTION A (STRUCTURED QUESTIONS)",
        "Jawab semua soalan dalam bahagian ini pada ruang yang disediakan.",
        "Answer all questions in this section in the spaces provided.",
        marks_tag=f"{k2a_total} markah / marks"
    )
    for idx_q, q in enumerate(k2a_list):
        if mult > 1 and idx_q % 4 == 0:
            if idx_q > 0:
                doc.add_page_break()
            s_no = (idx_q // 4) + 1
            _add_set_divider_docx(doc, s_no, f"Kertas 2 Bahagian A • 4541/2 (Soalan {idx_q+1}–{idx_q+4} • 30 markah)", f"Paper 2 Section A Set {s_no} (Q{idx_q+1}–Q{idx_q+4} • 30 marks)")
        # Authentic SPM 4541/2 Two-Column Table: Left = Question & Answer Space (14.6cm), Right = For Examiner's Use (2.8cm)
        qt = doc.add_table(rows=2, cols=2)
        qt.alignment = WD_TABLE_ALIGNMENT.CENTER
        qt.autofit = False
        _set_table_borderless(qt)
        w_left, w_right = Cm(14.5), Cm(2.9)

        # Row 0: Question Stimulus + Examiner Column Header
        c_stim = qt.cell(0, 0); c_stim.width = w_left
        c_exh = qt.cell(0, 1); c_exh.width = w_right
        _set_cell_margins(c_stim, 50, 40, 20, 120)
        _set_cell_margins(c_exh, 50, 40, 70, 20)
        _set_cell_borders_custom(c_exh, left=("single", 6, "000000"), bottom=("single", 4, "000000"))

        p_ex = c_exh.paragraphs[0]
        p_ex.alignment = WD_ALIGN_PARAGRAPH.CENTER
        rex1 = p_ex.add_run("Untuk Kegunaan\nPemeriksa\n")
        rex1.bold = True; rex1.font.name = "Times New Roman"; rex1.font.size = Pt(7.8)
        rex2 = p_ex.add_run("For Examiner's\nUse")
        rex2.italic = True; rex2.font.name = "Times New Roman"; rex2.font.size = Pt(7.3)

        ps = c_stim.paragraphs[0]
        ps.paragraph_format.space_after = Pt(3)
        rh = ps.add_run(f"{q['no']}   ")
        rh.bold = True; rh.font.name = "Times New Roman"; rh.font.size = Pt(11)
        _add_rich_runs(ps, q["stimulus_bm"], font_size=10, font_name="Times New Roman")
        if q.get("stimulus_en"):
            ps.add_run("\n      ")
            _add_rich_runs(ps, q["stimulus_en"], base_italic=True, font_size=9.4, font_name="Times New Roman")
        if q.get("diagram"):
            _add_diagram_docx(c_stim, q["diagram"], q.get("diagramCaption_bm", ""), q.get("diagramCaption_en", ""), width_cm=11.4)
        if q.get("table"):
            td = q["table"]
            t = c_stim.add_table(rows=1 + len(td["rows"]), cols=len(td["headers"]))
            t.alignment = WD_TABLE_ALIGNMENT.CENTER
            _set_table_borders(t, "000000", "4")
            for ci, h in enumerate(td["headers"]):
                c = t.cell(0, ci)
                _set_cell_shading(c, "F3F4F6")
                _set_cell_margins(c, 45, 45, 65, 65)
                r = c.paragraphs[0].add_run(h)
                r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(8.8)
            for ri, rv in enumerate(td["rows"], 1):
                for ci, val in enumerate(rv):
                    c = t.cell(ri, ci)
                    _set_cell_margins(c, 40, 40, 65, 65)
                    r = c.paragraphs[0].add_run(str(val))
                    r.font.name = "Times New Roman"; r.font.size = Pt(8.8)

        # Row 1: Sub-parts left, Examiner score boxes right
        c_parts = qt.cell(1, 0); c_parts.width = w_left
        c_boxes = qt.cell(1, 1); c_boxes.width = w_right
        _set_cell_margins(c_parts, 30, 50, 20, 120)
        _set_cell_margins(c_boxes, 30, 50, 70, 20)
        _set_cell_borders_custom(c_boxes, left=("single", 6, "000000"), bottom=("single", 8, "000000"))
        _set_cell_borders_custom(c_parts, bottom=("single", 8, "000000"))
        c_parts.paragraphs[0].text = ""
        c_boxes.paragraphs[0].text = ""

        for pi_idx, part in enumerate(q["parts"]):
            _add_bilingual(c_parts, f"({part['label']}) {part['bm']}", part.get("en", ""), size=9.8, space_after=2, indent_cm=0.35, spm_exam=True)
            btype = part.get("answerBox", "lines")
            if btype == "drawBox":
                _add_draw_box_docx(c_parts, "Ruangan Lukisan / Rajah", "Drawing / Diagram Space", height_lines=5, marks=part["marks"], width_cm=13.0)
            elif btype == "calcBox":
                _add_draw_box_docx(c_parts, "Ruangan Jalan Kira", "Calculation Space", height_lines=4, marks=part["marks"], width_cm=13.0)
            else:
                _add_answer_lines_docx(c_parts, part.get("lines", max(2, part["marks"])), marks=part["marks"], line_chars=74, spm_exam=True)

            # Right examiner box entry for this sub-part
            pb = c_boxes.add_paragraph()
            pb.alignment = WD_ALIGN_PARAGRAPH.CENTER
            pb.paragraph_format.space_before = Pt(6 if pi_idx > 0 else 2)
            pb.paragraph_format.space_after = Pt(8)
            rb1 = pb.add_run(f"{q['no']}({part['label']})   ")
            rb1.font.name = "Times New Roman"; rb1.font.size = Pt(8.2)
            rb2 = pb.add_run(f"[   /{part['marks']}]")
            rb2.bold = True; rb2.font.name = "Times New Roman"; rb2.font.size = Pt(8.5)

        # Total box at bottom of examiner column
        ptot = c_boxes.add_paragraph()
        ptot.alignment = WD_ALIGN_PARAGRAPH.CENTER
        ptot.paragraph_format.space_before = Pt(8)
        rt1 = ptot.add_run(f"Jumlah S{q['no']}\n")
        rt1.bold = True; rt1.font.name = "Times New Roman"; rt1.font.size = Pt(8.2)
        rt2 = ptot.add_run(f"[      / {q['totalMarks']}]")
        rt2.bold = True; rt2.font.name = "Times New Roman"; rt2.font.size = Pt(9.2)

        sp_q = doc.add_paragraph()
        sp_q.paragraph_format.space_after = Pt(4)

    # --- BAHAGIAN 4: KERTAS 2 BAHAGIAN B & C (4541/2 — ESEI) ---
    doc.add_page_break()
    _add_spm_section_header_docx(
        doc,
        "KERTAS 2 (4541/2) — BAHAGIAN B & BAHAGIAN C (SOALAN ESEI)",
        "PAPER 2 (4541/2) — SECTION B & SECTION C (ESSAY QUESTIONS)",
        "Jawab soalan dalam bahagian ini pada kertas tulis yang disediakan.",
        "Answer the questions in this section on the writing paper provided.",
        marks_tag=f"{k2bc_total} markah / marks"
    )
    for idx_q, q in enumerate(k2bc_list):
        if mult > 1 and idx_q % 2 == 0:
            if idx_q > 0:
                doc.add_page_break()
            s_no = (idx_q // 2) + 1
            _add_set_divider_docx(doc, s_no, f"Kertas 2 Bahagian B & C • 4541/2 (40 markah)", f"Paper 2 Sections B & C Set {s_no} (40 marks)")
        # Formal Section B / Section C Centered Heading
        psec = doc.add_paragraph()
        psec.alignment = WD_ALIGN_PARAGRAPH.CENTER
        psec.paragraph_format.space_before = Pt(6)
        psec.paragraph_format.space_after = Pt(3)
        rsec1 = psec.add_run(f"Bahagian {q['section']}  /  ")
        rsec1.bold = True; rsec1.font.name = "Times New Roman"; rsec1.font.size = Pt(11)
        rsec2 = psec.add_run(f"Section {q['section']}")
        rsec2.bold = True; rsec2.italic = True; rsec2.font.name = "Times New Roman"; rsec2.font.size = Pt(10.5)
        rsec3 = psec.add_run("   [20 markah / marks]")
        rsec3.bold = True; rsec3.font.name = "Times New Roman"; rsec3.font.size = Pt(9.8)

        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(4)
        p.paragraph_format.space_after = Pt(3)
        rh = p.add_run(f"{q['no']}   ")
        rh.bold = True; rh.font.name = "Times New Roman"; rh.font.size = Pt(11)
        _add_rich_runs(p, q["stimulus_bm"], font_size=10, font_name="Times New Roman")
        if q.get("stimulus_en"):
            p.add_run("\n      ")
            _add_rich_runs(p, q["stimulus_en"], base_italic=True, font_size=9.4, font_name="Times New Roman")
        if q.get("diagram"):
            _add_diagram_docx(doc, q["diagram"], q.get("diagramCaption_bm", ""), q.get("diagramCaption_en", ""), width_cm=11.8)
        if q.get("table"):
            td = q["table"]
            t = doc.add_table(rows=1 + len(td["rows"]), cols=len(td["headers"]))
            t.alignment = WD_TABLE_ALIGNMENT.CENTER
            _set_table_borders(t, "000000", "4")
            for ci, h in enumerate(td["headers"]):
                c = t.cell(0, ci)
                _set_cell_shading(c, "F3F4F6")
                _set_cell_margins(c, 50, 50, 70, 70)
                r = c.paragraphs[0].add_run(h)
                r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(8.8)
            for ri, rv in enumerate(td["rows"], 1):
                for ci, val in enumerate(rv):
                    c = t.cell(ri, ci)
                    _set_cell_margins(c, 45, 45, 70, 70)
                    r = c.paragraphs[0].add_run(str(val))
                    r.font.name = "Times New Roman"; r.font.size = Pt(8.8)
        for part in q["parts"]:
            _add_bilingual(
                doc,
                f"({part['label']}) {part['bm']}   [{part['marks']} markah]",
                f"{part.get('en', '')}   [{part['marks']} {'marks' if part['marks'] > 1 else 'mark'}]" if part.get("en") else "",
                size=9.8, space_after=3, indent_cm=0.55, spm_exam=True
            )
        _add_answer_lines_docx(doc, 4, line_chars=96, spm_exam=True)

    # Official SPM End of Paper
    pend = doc.add_paragraph()
    pend.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pend.paragraph_format.space_before = Pt(14)
    re1 = pend.add_run("KERTAS PEPERIKSAAN TAMAT\n")
    re1.bold = True; re1.font.name = "Times New Roman"; re1.font.size = Pt(11)
    re2 = pend.add_run("END OF QUESTION PAPER")
    re2.bold = True; re2.italic = True; re2.font.name = "Times New Roman"; re2.font.size = Pt(10)

    doc.save(out_path)


# ============================================================================
# 4. PENJANA DOCX — PERATURAN PEMARKAHAN GURU (FORMAT RASMI LPM 4541)
# ============================================================================
def build_teacher_docx(data, out_path):
    meta = data["meta"]
    k1_list = data.get("bahagian2_kertas1", [])
    k2a_list = data.get("bahagian3_k2_struktur", [])
    k2bc_list = data.get("bahagian4_k2_esei", [])
    k1_total = len(k1_list)
    k2a_total = sum(q["totalMarks"] for q in k2a_list)
    k2bc_total = sum(q["totalMarks"] for q in k2bc_list)

    doc = _new_doc(landscape=False, spm_exam=True)
    _add_header_footer(doc, meta, "PERATURAN PEMARKAHAN LPM", spm_exam=True)
    _add_spm_cover_docx(
        doc, meta, "4541/1 & 4541/2 (PP)",
        "PERATURAN PEMARKAHAN & PANDUAN CARA JAWAB SPM (LPM)",
        "TEACHER MARKING SCHEME & SPM ANSWERING GUIDE",
        k1_total, k2a_total, k2bc_total, is_student=False
    )

    # Cara Jawab SPM box
    guide = data.get("cara_jawab_spm", {})
    if guide:
        _add_spm_section_header_docx(
            doc, "PANDUAN KHAS: CARA JAWAB SPM & KESILAPAN LAZIM CALON",
            "SPECIAL GUIDE: SPM LPM ANSWERING TEMPLATES & COMMON PITFALLS"
        )
        for tp in guide.get("templates", []):
            _add_bilingual(doc, f"• {tp['title_bm']}: {tp['pattern_bm']}", f"{tp['title_en']}: {tp['pattern_en']}", size=9.4, space_after=3, spm_exam=True)
        pm = doc.add_paragraph()
        pm.paragraph_format.space_before = Pt(4)
        rm = pm.add_run("Kesilapan Lazim Calon (Elakkan Hilang Markah) / Common Student Mistakes:")
        rm.bold = True; rm.font.name = "Times New Roman"; rm.font.size = Pt(9.6)
        for ms in guide.get("mistakes", []):
            _add_bilingual(doc, f"✗ {ms['bm']}", ms.get("en", ""), size=9.3, space_after=2, indent_cm=0.4, spm_exam=True)

    # Skema Bahagian 1
    _add_spm_section_header_docx(doc, "SKEMA BAHAGIAN 1: PEMANTAPAN ASAS (TP1–TP2)", "MARKING SCHEME SECTION 1: FOUNDATION DRILLS")
    for idx, drill in enumerate(data.get("bahagian1_pemantapan", []), 1):
        _add_bilingual(doc, f"Latihan {idx}: {drill['title_bm']}", f"Drill {idx}: {drill['title_en']}", bold_bm=True, size=9.8, space_after=2, spm_exam=True)
        for ans in drill.get("answers", []):
            _add_bilingual(doc, f"• {ans['bm']}", ans.get("en", ""), size=9.2, space_after=2, indent_cm=0.4, spm_exam=True)

    # Skema Bahagian 2: Kertas 1 (Quick Key Grid + Explanations)
    doc.add_page_break()
    _add_spm_section_header_docx(
        doc, f"PERATURAN PEMARKAHAN KERTAS 1 (4541/1 — {k1_total} ITEM)",
        f"PAPER 1 MARKING SCHEME — QUICK OMR KEY & EXPLANATIONS"
    )
    # Compact Quick OMR Key Grid (6 pairs per row)
    pq = doc.add_paragraph()
    rq = pq.add_run("Ringkasan Kunci Jawapan Pantas (Quick OMR Answer Key):")
    rq.bold = True; rq.font.name = "Times New Roman"; rq.font.size = Pt(9.5)
    gcols = 6
    grows = (k1_total + gcols - 1) // gcols
    kt = doc.add_table(rows=grows, cols=gcols)
    kt.alignment = WD_TABLE_ALIGNMENT.CENTER
    _set_table_borders(kt, "000000", "4")
    for idx_q, q in enumerate(k1_list):
        ri = idx_q % grows
        ci = idx_q // grows
        c = kt.cell(ri, ci)
        _set_cell_margins(c, 25, 25, 45, 45)
        c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = c.paragraphs[0].add_run(f"{q['no']}.  {q['answer']}")
        r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(8.8)

    doc.add_paragraph().paragraph_format.space_after = Pt(4)
    t = doc.add_table(rows=1, cols=5)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    _set_table_borders(t, "000000", "4")
    for ci, h in enumerate(["No.", "Kunci", "Konstruk / Aras", "SP", "Penjelasan / Explanation"]):
        c = t.cell(0, ci)
        _set_cell_shading(c, "F3F4F6")
        _set_cell_margins(c, 50, 50, 65, 65)
        r = c.paragraphs[0].add_run(h)
        r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(8.8)
    for q in k1_list:
        row = t.add_row()
        vals = [str(q["no"]), q["answer"], f"{q['constructCode']} ({q['level']})", q.get("sp", "-")]
        for ci, v in enumerate(vals):
            c = row.cells[ci]
            _set_cell_margins(c, 40, 40, 60, 60)
            c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            r = c.paragraphs[0].add_run(v)
            r.bold = (ci == 1); r.font.name = "Times New Roman"; r.font.size = Pt(8.6)
        ce = row.cells[4]
        _set_cell_margins(ce, 40, 40, 60, 60)
        ce.paragraphs[0].text = ""
        _add_bilingual(ce, q["explanation_bm"], q.get("explanation_en", ""), size=8.6, space_after=1, spm_exam=True)

    # Skema Bahagian 3 & 4: Kertas 2 (Authentic LPM 4-column Marking Table)
    doc.add_page_break()
    _add_spm_section_header_docx(
        doc, "PERATURAN PEMARKAHAN KERTAS 2 (4541/2 — BAHAGIAN A, B & C)",
        "PAPER 2 MARKING SCHEME (SECTIONS A, B & C — LPM MARK ALLOCATION)"
    )
    all_k2 = [("Bahagian A • Soalan", q) for q in k2a_list] + \
             [(f"Bahagian {q['section']} • Soalan", q) for q in k2bc_list]
    for prefix, q in all_k2:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(7)
        p.paragraph_format.space_after = Pt(2)
        rh = p.add_run(f"{prefix} {q['no']}   [{q['totalMarks']} markah / marks]")
        rh.bold = True; rh.font.name = "Times New Roman"; rh.font.size = Pt(10.5)

        stbl = doc.add_table(rows=1, cols=4)
        stbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        stbl.autofit = False
        _set_table_borders(stbl, "000000", "4")
        scols = [Cm(1.6), Cm(12.8), Cm(1.5), Cm(1.5)]
        for ci, h in enumerate(["No.", "Kriteria Pemarkahan / Marking Criteria (Kata Kunci Bold)", "Sub", "Jumlah"]):
            c = stbl.cell(0, ci)
            c.width = scols[ci]
            _set_cell_shading(c, "F3F4F6")
            _set_cell_margins(c, 40, 40, 55, 55)
            c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER if ci != 1 else WD_ALIGN_PARAGRAPH.LEFT
            r = c.paragraphs[0].add_run(h)
            r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(8.5)
        for part in q["parts"]:
            row = stbl.add_row()
            for ci in range(4):
                row.cells[ci].width = scols[ci]
                _set_cell_margins(row.cells[ci], 40, 40, 55, 55)
            row.cells[0].paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            rl = row.cells[0].paragraphs[0].add_run(f"({part['label']})\n{part['constructCode']}")
            rl.bold = True; rl.font.name = "Times New Roman"; rl.font.size = Pt(8.4)
            cm = row.cells[1]
            cm.paragraphs[0].text = ""
            for pt_item in part.get("scheme", []):
                _add_bilingual(cm, f"• {pt_item['bm']}", pt_item.get("en", ""), size=8.8, space_after=1.5, spm_exam=True)
            row.cells[2].paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            rsub = row.cells[2].paragraphs[0].add_run("\n".join(str(pt_item["m"]) for pt_item in part.get("scheme", [])))
            rsub.font.name = "Times New Roman"; rsub.font.size = Pt(8.6)
            row.cells[3].paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            rtot = row.cells[3].paragraphs[0].add_run(str(part["marks"]))
            rtot.bold = True; rtot.font.name = "Times New Roman"; rtot.font.size = Pt(9)

    doc.save(out_path)


# ============================================================================
# 5. PENJANA DOCX — JSU RASMI (IKUT FORMAT TEPAT JSU P1.docx & JSU P2.docx)
# ============================================================================
def build_jsu_docx(data, out_path):
    meta = data["meta"]
    doc = _new_doc(landscape=True)
    _add_header_footer(doc, meta, "JADUAL SPESIFIKASI UJIAN (JSU)")

    # Title banner
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r1 = p.add_run(f"JADUAL SPESIFIKASI UJIAN (JSU) — PANITIA KIMIA SMK MUTIARA, W.P. LABUAN (WEE1015)\n")
    r1.bold = True; r1.font.size = Pt(12); r1.font.color.rgb = RGBColor(0x0F, 0x17, 0x2A)
    r2 = p.add_run(f"TINGKATAN {meta['form']} • BAB {meta['chapterNo']}: {meta['title_bm']} / {meta['title_en']}")
    r2.bold = True; r2.font.size = Pt(10.5); r2.font.color.rgb = RGBColor(0x03, 0x69, 0xA1)

    # --- JSU KERTAS 1 (6 Lajur Tepat JSU P1.docx) ---
    k1 = data["bahagian2_kertas1"]
    lv = Counter(q["level"] for q in k1)
    cs = Counter(q["constructCode"] for q in k1)
    p1 = doc.add_paragraph()
    p1.paragraph_format.space_before = Pt(6)
    r = p1.add_run(f"1. JSU KIMIA KERTAS 1 (OBJEKTIF — {len(k1)} ITEM)\n")
    r.bold = True; r.font.size = Pt(10.5); r.font.color.rgb = RGBColor(0x0F, 0x17, 0x2A)
    rsum = p1.add_run(
        f"Aras Kesukaran — R (Rendah): {lv['R']} (50%)  |  S (Sederhana): {lv['S']} (30%)  |  T (Tinggi): {lv['T']} (20%)  •  Nisbah R : S : T = 5 : 3 : 2\n"
        f"Konstruk — PK01 Mengingat: {cs['PK01']}  |  KK01 Memahami: {cs['KK01']}  |  KK02 Mengaplikasi: {cs['KK02']}  |  KK03 Menganalisis: {cs['KK03']}"
    )
    rsum.font.size = Pt(8.8); rsum.font.color.rgb = RGBColor(0x33, 0x41, 0x55)

    t1 = doc.add_table(rows=1, cols=6)
    t1.alignment = WD_TABLE_ALIGNMENT.CENTER
    _set_table_borders(t1, "64748B")
    cols1 = ["NO.", "Konstruk / Construct", "Aras / Level", "Topik & SP / Topic & LS", "Item / Item", "Jawapan / Key"]
    for ci, h in enumerate(cols1):
        c = t1.cell(0, ci)
        _set_cell_shading(c, "0F172A")
        _set_cell_margins(c, 50, 50, 65, 65)
        rr = c.paragraphs[0].add_run(h)
        rr.bold = True; rr.font.size = Pt(8.5); rr.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    for q in k1:
        row = t1.add_row()
        cbm, cen = CONSTRUCT_LABELS[q["constructCode"]]
        vals = [
            str(q["no"]),
            f"{q['constructCode']} {cbm} / {cen}",
            q["level"],
            f"Bab {meta['chapterNo']} (SP {q.get('sp', '-')}) — {q.get('subtopic_bm', '')} / {q.get('subtopic_en', '')}",
            q["itemType"],
            q["answer"],
        ]
        for ci, v in enumerate(vals):
            c = row.cells[ci]
            _set_cell_margins(c, 40, 40, 60, 60)
            rr = c.paragraphs[0].add_run(v)
            rr.font.size = Pt(8.3)
            if ci in (0, 2, 5):
                c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
                rr.bold = True

    # --- JSU KERTAS 2 (9 Lajur Tepat JSU P2.docx) ---
    doc.add_page_break()
    p2 = doc.add_paragraph()
    r2h = p2.add_run("2. JSU KIMIA KERTAS 2 (STRUKTUR BAHAGIAN A + ESEI BAHAGIAN B & C)\n")
    r2h.bold = True; r2h.font.size = Pt(10.5); r2h.font.color.rgb = RGBColor(0x0F, 0x17, 0x2A)

    t2 = doc.add_table(rows=2, cols=9)
    t2.alignment = WD_TABLE_ALIGNMENT.CENTER
    _set_table_borders(t2, "64748B")
    # Row 0 headers
    t2.cell(0, 0).merge(t2.cell(1, 0))
    t2.cell(0, 1).merge(t2.cell(1, 1))
    t2.cell(0, 2).merge(t2.cell(0, 7))
    t2.cell(0, 8).merge(t2.cell(1, 8))
    hdr_top = [(0, "BIL /\nNo"), (1, "TOPIK / TAJUK KECIL &\nSTANDARD PEMBELAJARAN"),
               (2, "KONSTRUK / KEMAHIRAN (CONSTRUCT / SKILL)"), (8, "JUMLAH /\nTOTAL")]
    for ci, txt in hdr_top:
        c = t2.cell(0, ci)
        _set_cell_shading(c, "0F172A")
        _set_cell_margins(c, 50, 50, 60, 60)
        c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        rr = c.paragraphs[0].add_run(txt)
        rr.bold = True; rr.font.size = Pt(8.3); rr.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    for idx_c, code in enumerate(CONSTRUCT_ORDER):
        c = t2.cell(1, 2 + idx_c)
        _set_cell_shading(c, "1E293B")
        _set_cell_margins(c, 45, 45, 45, 45)
        c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        cbm, cen = CONSTRUCT_LABELS[code]
        rr = c.paragraphs[0].add_run(f"{code}\n{cbm}\n({cen})")
        rr.bold = True; rr.font.size = Pt(7.6); rr.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

    def _add_sec_row(label):
        r = t2.add_row()
        r.cells[0].merge(r.cells[8])
        _set_cell_shading(r.cells[0], "E0F2FE")
        _set_cell_margins(r.cells[0], 45, 45, 80, 80)
        rr = r.cells[0].paragraphs[0].add_run(label)
        rr.bold = True; rr.font.size = Pt(8.5); rr.font.color.rgb = RGBColor(0x03, 0x69, 0xA1)

    totals = Counter()
    grand_total = 0

    _add_sec_row("BAHAGIAN / PART A : Struktur / Structured Items")
    for q in data["bahagian3_k2_struktur"]:
        row = t2.add_row()
        row.cells[0].paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        row.cells[0].paragraphs[0].add_run(str(q["no"])).font.size = Pt(8.4)
        sp_txt = ", ".join(q.get("spList", []))
        c1 = row.cells[1]
        c1.paragraphs[0].text = ""
        _add_bilingual(c1, f"SP {sp_txt}: {q['jsuDesc_bm']}", q.get("jsuDesc_en", ""), size=8.1, space_after=1)
        cm = q["constructMarks"]
        for ci, code in enumerate(CONSTRUCT_ORDER):
            val = cm.get(code, 0)
            totals[code] += val
            cell = row.cells[2 + ci]
            cell.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            cell.paragraphs[0].add_run(str(val) if val else "-").font.size = Pt(8.4)
        grand_total += q["totalMarks"]
        row.cells[8].paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        rt = row.cells[8].paragraphs[0].add_run(str(q["totalMarks"]))
        rt.bold = True; rt.font.size = Pt(8.6)

    b_essays = [q for q in data["bahagian4_k2_esei"] if q["section"] == "B"]
    c_essays = [q for q in data["bahagian4_k2_esei"] if q["section"] == "C"]
    for sec_lbl, grp in [
        ("BAHAGIAN / PART B : Item Respons Terhad / Restricted Response Essay (20 markah setiap satu)", b_essays),
        ("BAHAGIAN / PART C : Item Respons Terbuka / Open Response Essay (20 markah setiap satu)", c_essays),
    ]:
        if grp:
            _add_sec_row(sec_lbl)
        for q in grp:
            row = t2.add_row()
            row.cells[0].paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            row.cells[0].paragraphs[0].add_run(str(q["no"])).font.size = Pt(8.4)
            sp_txt = ", ".join(q.get("spList", []))
            c1 = row.cells[1]
            c1.paragraphs[0].text = ""
            _add_bilingual(c1, f"SP {sp_txt}: {q['jsuDesc_bm']}", q.get("jsuDesc_en", ""), size=8.1, space_after=1)
            cm = q["constructMarks"]
            for ci, code in enumerate(CONSTRUCT_ORDER):
                val = cm.get(code, 0)
                totals[code] += val
                cell = row.cells[2 + ci]
                cell.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
                cell.paragraphs[0].add_run(str(val) if val else "-").font.size = Pt(8.4)
            grand_total += q["totalMarks"]
            row.cells[8].paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            rt = row.cells[8].paragraphs[0].add_run(str(q["totalMarks"]))
            rt.bold = True; rt.font.size = Pt(8.6)

    # Total row
    rtot = t2.add_row()
    _set_cell_shading(rtot.cells[0], "F1F5F9")
    _set_cell_shading(rtot.cells[1], "F1F5F9")
    rtot.cells[1].paragraphs[0].add_run("JUMLAH / TOTAL").bold = True
    for ci, code in enumerate(CONSTRUCT_ORDER):
        c = rtot.cells[2 + ci]
        _set_cell_shading(c, "F1F5F9")
        c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        rr = c.paragraphs[0].add_run(str(totals[code]))
        rr.bold = True; rr.font.size = Pt(8.8)
    ct = rtot.cells[8]
    _set_cell_shading(ct, "CCFBF1")
    ct.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
    rr = ct.paragraphs[0].add_run(str(grand_total))
    rr.bold = True; rr.font.size = Pt(9.2)

    doc.save(out_path)


# ============================================================================
# 6. PENJANA HTML -> PDF SEDIA CETAK (A4) MELALUI EDGE HEADLESS
# ============================================================================
def _fmt_html(txt):
    clean = re.sub(r"`([^`]+)`", r"\1", str(txt or ""))
    s = html_lib.escape(clean)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = s.replace("\n", "<br/>")
    return s


def _img_uri(diagram_id):
    p = ASSETS_DIR / f"{diagram_id}.png"
    return p.as_uri() if p.exists() else ""


def _spm_exam_css(meta, doc_code, doc_label):
    hdr_right = f"KIMIA T{meta['form']} BAB {meta['chapterNo']} • {doc_label}"
    return f"""
@page {{
  size: A4 portrait;
  margin: 19mm 15mm 19mm 15mm;
  @top-left {{ content: "{doc_code}"; font-family: 'Times New Roman', Georgia, serif; font-size: 9.5pt; font-weight: 700; color: #000; border-bottom: 0.7pt solid #000; padding-bottom: 3px; white-space: nowrap; vertical-align: bottom; }}
  @top-center {{ content: ""; border-bottom: 0.7pt solid #000; padding-bottom: 3px; }}
  @top-right {{ content: "{hdr_right}"; font-family: 'Times New Roman', Georgia, serif; font-size: 8.8pt; font-weight: 700; color: #111; border-bottom: 0.7pt solid #000; padding-bottom: 3px; white-space: nowrap; vertical-align: bottom; }}
  @bottom-left {{ content: "4541 © Panitia Kimia SMK Mutiara (WEE1015)"; font-family: 'Times New Roman', Georgia, serif; font-size: 8.2pt; color: #111; border-top: 0.7pt solid #000; padding-top: 3px; white-space: nowrap; vertical-align: top; }}
  @bottom-center {{ content: counter(page); font-family: 'Times New Roman', Georgia, serif; font-size: 9pt; font-weight: 700; color: #000; border-top: 0.7pt solid #000; padding-top: 3px; vertical-align: top; }}
  @bottom-right {{ content: "[Lihat halaman sebelah"; font-family: 'Times New Roman', Georgia, serif; font-size: 8.4pt; font-weight: 700; color: #000; border-top: 0.7pt solid #000; padding-top: 3px; white-space: nowrap; vertical-align: top; }}
}}
@page :first {{
  margin: 14mm 15mm 14mm 15mm;
  @top-left {{ content: none; border: none; }}
  @top-center {{ content: none; border: none; }}
  @top-right {{ content: none; border: none; }}
  @bottom-left {{ content: none; border: none; }}
  @bottom-center {{ content: none; border: none; }}
  @bottom-right {{ content: none; border: none; }}
}}
* {{ box-sizing: border-box; }}
body {{ font-family: 'Times New Roman', Georgia, 'Liberation Serif', serif; color: #000; font-size: 10.2pt; line-height: 1.38; margin: 0; background: #fff; }}
.page-break {{ page-break-before: always; }}
.spm-top-row {{ display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }}
.spm-code {{ font-size: 12.5pt; font-weight: 700; letter-spacing: 0.4px; }}
.spm-sulit {{ font-size: 10.5pt; font-weight: 700; border: 1.5px solid #000; padding: 2px 10px; letter-spacing: 0.6px; }}
.cand-table {{ width: 100%; border-collapse: collapse; margin-bottom: 12px; font-size: 9.4pt; }}
.cand-table td {{ border: 1px solid #000; padding: 6px 9px; font-weight: 700; }}
.spm-masthead {{ text-align: center; margin: 14px 0 12px; }}
.spm-masthead .panel {{ font-size: 11pt; font-weight: 700; letter-spacing: 0.5px; }}
.spm-masthead .school {{ font-size: 10.5pt; font-weight: 700; margin-top: 2px; }}
.spm-masthead .mod-tag {{ font-size: 10.5pt; font-weight: 700; margin-top: 10px; letter-spacing: 0.4px; }}
.spm-masthead .subj-bm {{ font-size: 20pt; font-weight: 700; letter-spacing: 2px; margin-top: 4px; }}
.spm-masthead .subj-en {{ font-size: 13.5pt; font-weight: 700; font-style: italic; letter-spacing: 1px; margin-bottom: 8px; }}
.spm-masthead .ch-bm {{ font-size: 12pt; font-weight: 700; margin-top: 6px; }}
.spm-masthead .ch-en {{ font-size: 10.8pt; font-style: italic; margin-top: 2px; }}
.spm-masthead .kind {{ display: inline-block; margin-top: 8px; border-top: 1px solid #000; border-bottom: 1px solid #000; padding: 3px 14px; font-size: 9.5pt; font-weight: 700; }}
.jangan-buka {{ border: 1.8px solid #000; text-align: center; padding: 8px 12px; margin: 10px 0 12px; }}
.jangan-buka .bm {{ font-size: 10.5pt; font-weight: 700; letter-spacing: 0.4px; }}
.jangan-buka .en {{ font-size: 9.6pt; font-weight: 700; font-style: italic; margin-top: 2px; }}
.arahan-box {{ margin: 8px 0 12px; font-size: 9.3pt; }}
.arahan-box h4 {{ margin: 0 0 5px; font-size: 9.8pt; text-decoration: underline; }}
.arahan-item {{ margin: 3px 0 4px 16px; text-indent: -16px; }}
.en-sub {{ display: block; font-style: italic; color: #1f2937; font-size: 9.4pt; margin-top: 1px; }}
.en-inline {{ font-style: italic; color: #1f2937; font-size: 9.3pt; }}
.dskp-foot {{ margin-top: 10px; padding-top: 6px; border-top: 1px dashed #000; font-size: 8.4pt; color: #111; }}
.spm-sec-hdr {{ border: 1.5px solid #000; background: #f3f4f6; text-align: center; padding: 7px 12px; margin: 4px 0 8px; page-break-after: avoid; }}
.spm-sec-hdr .bm {{ font-size: 11.5pt; font-weight: 700; letter-spacing: 0.3px; }}
.spm-sec-hdr .en {{ display: block; font-size: 9.8pt; font-style: italic; margin-top: 1px; }}
.spm-sec-inst {{ text-align: center; font-size: 9.4pt; margin: 0 0 10px; page-break-after: avoid; }}
.spm-sec-inst .bm {{ font-weight: 700; }}
.spm-sec-inst .en {{ display: block; font-style: italic; }}
.set-bar {{ text-align: center; border-top: 1px solid #000; border-bottom: 1px solid #000; padding: 4px 8px; margin: 8px 0 10px; font-weight: 700; font-size: 10pt; page-break-after: avoid; background: #fafafa; }}
.set-bar em {{ font-weight: 400; font-size: 9.2pt; }}
table.std {{ width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 9.2pt; }}
table.std thead {{ display: table-header-group; }}
table.std tr {{ page-break-inside: avoid; }}
table.std th {{ background: #f3f4f6; color: #000; border: 1px solid #000; padding: 5px 7px; text-align: left; font-weight: 700; }}
table.std td {{ border: 1px solid #000; padding: 4px 6px; vertical-align: top; }}
table.std td.ctr, table.std th.ctr {{ text-align: center; }}
.diagram-box {{ text-align: center; margin: 7px 0; page-break-inside: avoid; }}
.diagram-box img {{ max-width: 82%; max-height: 210px; border: 1px solid #000; padding: 3px; background: #fff; }}
.diagram-cap {{ font-size: 8.6pt; color: #000; margin-top: 3px; font-weight: 700; }}
.q-block {{ margin-bottom: 10px; page-break-inside: avoid; }}
.k1-q {{ display: table; width: 100%; margin-bottom: 9px; page-break-inside: avoid; }}
.k1-no {{ display: table-cell; width: 26px; font-weight: 700; vertical-align: top; }}
.k1-body {{ display: table-cell; vertical-align: top; }}
.k1-stmts {{ margin: 4px 0 4px 12px; font-size: 9.7pt; }}
.k1-opts {{ margin: 4px 0 0 4px; }}
.k1-opts.grid2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 3px 16px; }}
.k1-opt {{ display: flex; gap: 8px; margin: 2px 0; align-items: flex-start; }}
.k1-opt .ltr {{ font-weight: 700; min-width: 14px; }}
/* Authentic SPM 4541/2 Examiner Margin Layout */
table.k2a-wrap {{ width: 100%; border-collapse: collapse; margin: 6px 0 12px; border-bottom: 1.5px solid #000; }}
table.k2a-wrap > tbody > tr > td {{ vertical-align: top; padding: 4px 0; }}
td.k2a-main {{ width: 83%; padding-right: 12px !important; }}
td.k2a-exam {{ width: 17%; border-left: 1.2px solid #000; padding-left: 8px !important; text-align: center; }}
.exam-hdr {{ font-size: 7.8pt; font-weight: 700; line-height: 1.2; border-bottom: 1px solid #000; padding-bottom: 4px; margin-bottom: 6px; }}
.exam-hdr em {{ font-weight: 400; display: block; }}
.exam-box {{ display: inline-flex; align-items: center; justify-content: center; gap: 4px; margin: 4px 0; font-size: 8.5pt; }}
.exam-sq {{ display: inline-block; width: 32px; height: 22px; border: 1px solid #000; vertical-align: middle; }}
.exam-total {{ margin-top: 10px; padding-top: 6px; border-top: 1px dashed #000; font-size: 8.5pt; font-weight: 700; }}
.exam-total-box {{ display: inline-block; width: 58px; height: 24px; border: 1.5px solid #000; line-height: 22px; margin-top: 3px; text-align: right; padding-right: 5px; font-weight: 700; }}
.k2a-part {{ margin: 6px 0 8px 18px; page-break-inside: avoid; }}
.ans-line {{ border-bottom: 1px dotted #000; height: 21px; margin: 2px 0 2px 10px; position: relative; }}
.ans-marks {{ float: right; font-size: 8.6pt; font-weight: 700; color: #000; background: #fff; padding-left: 6px; margin-top: 4px; }}
.draw-box {{ border: 1.2px solid #000; min-height: 88px; padding: 5px 8px; margin: 5px 0 8px 10px; font-size: 8.5pt; position: relative; }}
.draw-box .marks-tag {{ position: absolute; right: 8px; bottom: 5px; font-weight: 700; }}
.essay-sec-title {{ text-align: center; font-weight: 700; font-size: 11pt; margin: 10px 0 6px; border-bottom: 1px solid #000; padding-bottom: 3px; page-break-after: avoid; }}
.essay-part {{ margin: 6px 0 8px 20px; page-break-inside: avoid; }}
.essay-marks {{ display: block; text-align: right; font-weight: 700; font-size: 9pt; margin-top: 2px; }}
.end-paper {{ text-align: center; margin-top: 20px; padding-top: 10px; border-top: 1.5px solid #000; font-weight: 700; font-size: 11pt; letter-spacing: 0.6px; }}
.end-paper em {{ display: block; font-size: 9.8pt; margin-top: 2px; }}
/* OMR Sheet */
table.omr {{ width: 100%; border-collapse: collapse; font-size: 8.8pt; }}
table.omr th {{ background: #f3f4f6; border: 1px solid #000; padding: 4px; text-align: center; }}
table.omr td {{ border: 1px solid #000; padding: 2.5px 4px; text-align: center; }}
.omr-b {{ display: inline-block; width: 15px; height: 15px; line-height: 13px; border: 1px solid #000; border-radius: 50%; font-size: 7.5pt; font-weight: 700; margin: 0 2px; }}
/* Teacher Scheme Boxes */
.lpm-box {{ border: 1.2px solid #000; border-left: 4px solid #000; padding: 7px 10px; margin: 6px 0; background: #fafafa; }}
.mistake-box {{ border: 1.2px solid #000; border-left: 4px double #000; padding: 7px 10px; margin: 6px 0; }}
.formula-box {{ border: 1.2px solid #000; padding: 7px 10px; margin: 6px 0; background: #fafafa; }}
.quick-key {{ width: 100%; border-collapse: collapse; margin: 6px 0 12px; font-size: 9pt; }}
.quick-key td {{ border: 1px solid #000; padding: 3px 6px; text-align: center; font-weight: 700; }}
"""


PRINT_CSS = """
@page { size: A4 portrait; margin: 15mm 14mm 16mm 14mm; }
@page landscape_page { size: A4 landscape; margin: 12mm 13mm 13mm 13mm; }
* { box-sizing: border-box; }
body { font-family: 'Segoe UI', 'Calibri', Arial, sans-serif; color: #0f172a; font-size: 9.8pt; line-height: 1.42; margin: 0; }
.landscape { page: landscape_page; }
.cover { background: linear-gradient(135deg, #0f172a, #0369a1); color: #fff; padding: 14px 18px; border-radius: 8px; text-align: center; margin-bottom: 10px; }
.cover .school { font-size: 8.8pt; letter-spacing: 0.6px; color: #bae6fd; font-weight: 700; }
.cover .ch-title { font-size: 12pt; font-weight: 800; color: #fef08a; }
.dskp-bar { background: #f0f9ff; border-left: 4px solid #0284c7; padding: 6px 10px; font-size: 8.5pt; margin-bottom: 10px; border-radius: 0 5px 5px 0; }
.en-sub { display: block; font-style: italic; color: #475569; font-size: 9pt; margin-top: 1px; }
table.std { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 8.8pt; }
table.std thead { display: table-header-group; }
table.std tr { page-break-inside: avoid; }
table.std th { background: #e0f2fe; color: #0f172a; border: 1px solid #94a3b8; padding: 5px 7px; text-align: left; font-weight: 700; }
table.std.dark-hdr th { background: #0f172a; color: #fff; }
table.std td { border: 1px solid #94a3b8; padding: 4px 6px; vertical-align: top; }
table.std.compact { font-size: 8.1pt; }
table.std.compact th, table.std.compact td { padding: 3px 6px; line-height: 1.25; }
table.std td.ctr, table.std th.ctr { text-align: center; }
.page-break { page-break-before: always; }
.sec-subrow td { background: #e0f2fe !important; font-weight: 800; color: #0369a1; }
.tot-row td { background: #f1f5f9 !important; font-weight: 800; }
"""


def _render_html_to_pdf(html_str, html_path, pdf_path):
    html_path.write_text(html_str, encoding="utf-8")
    r = subprocess.run(
        [EDGE_EXE, "--headless=new", "--disable-gpu", "--no-sandbox",
         f"--print-to-pdf={pdf_path}", "--no-pdf-header-footer", html_path.as_uri()],
        capture_output=True, text=True, timeout=90
    )
    if r.returncode != 0 or not pdf_path.exists():
        raise RuntimeError(f"Gagal menjana PDF {pdf_path.name}: {r.stderr[:300]}")


def _diagram_html(did, cbm="", cen=""):
    uri = _img_uri(did)
    if not uri:
        return ""
    cap = f"{_fmt_html(cbm)}" + (f"<br/><em>{_fmt_html(cen)}</em>" if cen else "")
    return f'<div class="diagram-box"><img src="{uri}" alt="{html_lib.escape(did)}"/>' + (f'<div class="diagram-cap">{cap}</div>' if cap else '') + '</div>'


def _omr_sheet_html(k1_total):
    cols_grp = 3 if k1_total >= 40 else 2
    per_col = (k1_total + cols_grp - 1) // cols_grp
    hdr = "".join(f"<th style='width:6%;'>No.</th><th>Set {g+1} — Jawapan / <em>Answer</em></th>" for g in range(cols_grp))
    rows = []
    for ri in range(per_col):
        cells = []
        for g in range(cols_grp):
            qno = g * per_col + ri + 1
            if qno <= k1_total:
                cells.append(f"<td><strong>{qno}</strong></td><td><span class='omr-b'>A</span><span class='omr-b'>B</span><span class='omr-b'>C</span><span class='omr-b'>D</span></td>")
            else:
                cells.append("<td></td><td></td>")
        rows.append("<tr>" + "".join(cells) + "</tr>")
    return f"""
    <div class="page-break"></div>
    <div class="spm-sec-hdr"><span class="bm">BORANG JAWAPAN OBJEKTIF (OMR) — KERTAS 1 (4541/1)</span><span class="en">OBJECTIVE ANSWER SHEET (OMR) — PAPER 1 ({k1_total} ITEMS)</span></div>
    <div class="spm-sec-inst"><span class="bm">Hitamkan satu ruang jawapan sahaja bagi setiap soalan menggunakan pensel 2B.</span><span class="en">Blacken only one answer space for each question using a 2B pencil.</span></div>
    <table class="omr"><thead><tr>{hdr}</tr></thead><tbody>{''.join(rows)}</tbody></table>
    """


def build_student_pdf(data, out_pdf, cache_html):
    meta = data["meta"]
    k1_list = data.get("bahagian2_kertas1", [])
    k2a_list = data.get("bahagian3_k2_struktur", [])
    k2bc_list = data.get("bahagian4_k2_esei", [])
    k1_total = len(k1_list)
    k2a_total = sum(q["totalMarks"] for q in k2a_list)
    k2bc_total = sum(q["totalMarks"] for q in k2bc_list)
    grand_total = k1_total + k2a_total + k2bc_total
    mult = max(1, k1_total // 20)

    css = _spm_exam_css(meta, "4541/1 & 4541/2", "KERTAS SOALAN SPM")
    parts = [f"<!DOCTYPE html><html lang='ms'><head><meta charset='utf-8'/><style>{css}</style></head><body>"]

    # PAGE 1: AUTHENTIC SPM 4541 COVER SHEET
    parts.append(f"""
    <div class="spm-top-row">
      <div class="spm-code">4541/1 &amp; 4541/2</div>
      <div class="spm-sulit">MODUL PEPERIKSAAN SPM</div>
    </div>
    <table class="cand-table">
      <tr><td style="width:65%;">NAMA / <em>NAME</em>: ....................................................................................</td><td>KELAS / <em>CLASS</em>: ...........................</td></tr>
      <tr><td>NO. KAD PENGENALAN / <em>I.C. NO.</em>: .............................................</td><td>TARIKH / <em>DATE</em>: ...........................</td></tr>
    </table>
    <div class="spm-masthead">
      <div class="panel">PANITIA KIMIA</div>
      <div class="school">SEKOLAH MENENGAH KEBANGSAAN MUTIARA, W.P. LABUAN (WEE1015)</div>
      <div class="mod-tag">MODUL PENTAKSIRAN BERFORMAT PEPERIKSAAN SPM</div>
      <div class="subj-bm">KIMIA</div>
      <div class="subj-en">CHEMISTRY</div>
      <div class="ch-bm">TINGKATAN {meta['form']} &bull; BAB {meta['chapterNo']}: {html_lib.escape(meta['title_bm'].upper())}</div>
      <div class="ch-en">Form {meta['form']} &bull; Chapter {meta['chapterNo']}: {html_lib.escape(meta['title_en'])}</div>
      <div class="kind">KERTAS SOALAN &amp; BUKU KERJA PELAJAR (DWIBAHASA) / <em>STUDENT EXAMINATION MODULE</em></div>
    </div>
    <div class="jangan-buka">
      <div class="bm">JANGAN BUKA KERTAS PEPERIKSAAN INI SEHINGGA DIBERITAHU</div>
      <div class="en">DO NOT OPEN THIS EXAMINATION PAPER UNTIL TOLD TO DO SO</div>
    </div>
    <div class="arahan-box">
      <h4>ARAHAN KEPADA CALON / <em>INSTRUCTIONS TO CANDIDATES</em></h4>
      <div class="arahan-item">1. Kertas modul ini adalah dalam dwibahasa (Bahasa Melayu dan Bahasa Inggeris).<span class="en-sub">This module paper is bilingual (Bahasa Melayu and English).</span></div>
      <div class="arahan-item">2. Modul ini merangkumi 5 bahagian bertingkat: <strong>Bahagian 0</strong> (Nota Poket), <strong>Bahagian 1</strong> (Pemantapan Asas), <strong>Bahagian 2</strong> (Kertas 1: 4541/1), <strong>Bahagian 3</strong> (Kertas 2 Bahagian A: 4541/2) dan <strong>Bahagian 4</strong> (Kertas 2 Bahagian B &amp; C: 4541/2).<span class="en-sub">This module comprises 5 progressive sections: Section 0 (Pocket Notes), Section 1 (Foundation Drills), Section 2 (Paper 1: 4541/1), Section 3 (Paper 2 Section A: 4541/2) and Section 4 (Paper 2 Sections B &amp; C: 4541/2).</span></div>
      <div class="arahan-item">3. Bagi Kertas 1, hitamkan satu jawapan sahaja bagi setiap soalan pada <strong>Borang Jawapan Objektif (OMR)</strong> yang disediakan.<span class="en-sub">For Paper 1, blacken only one answer for each question on the Objective Answer Sheet (OMR) provided.</span></div>
      <div class="arahan-item">4. Bagi Kertas 2 Bahagian A, tulis jawapan anda pada ruang yang disediakan. Bagi Bahagian B dan C, tulis jawapan pada kertas tulis yang disediakan.<span class="en-sub">For Paper 2 Section A, write your answers in the spaces provided. For Sections B and C, write your answers on the writing paper provided.</span></div>
      <div class="arahan-item">5. Anda dibenarkan menggunakan kalkulator saintifik yang tidak boleh diprogram. Tunjukkan langkah pengiraan dengan jelas.<span class="en-sub">You may use a non-programmable scientific calculator. Show all calculation steps clearly.</span></div>
    </div>
    <div style="text-align:center;font-weight:700;font-size:9.4pt;margin:10px 0 4px;">Untuk Kegunaan Pemeriksa / <em>For Examiner's Use</em></div>
    <table class="std">
      <thead>
        <tr>
          <th style="width:36%;">Bahagian / <em>Section</em></th>
          <th class="ctr" style="width:26%;">Soalan / <em>Questions</em></th>
          <th class="ctr" style="width:19%;">Markah Penuh /<br/><em>Full Marks</em></th>
          <th class="ctr" style="width:19%;">Markah Diperoleh /<br/><em>Marks Obtained</em></th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Kertas 1 (4541/1) — Objektif</td><td class="ctr">Soalan 1 – {k1_total} (Set 1–3)</td><td class="ctr"><strong>{k1_total}</strong></td><td class="ctr"></td></tr>
        <tr><td>Kertas 2 (4541/2) — Bahagian A (Struktur)</td><td class="ctr">Soalan 1 – {len(k2a_list)} (Set 1–3)</td><td class="ctr"><strong>{k2a_total}</strong></td><td class="ctr"></td></tr>
        <tr><td>Kertas 2 (4541/2) — Bahagian B &amp; C (Esei)</td><td class="ctr">Soalan {len(k2a_list)+1} – {len(k2a_list)+len(k2bc_list)} (Set 1–3)</td><td class="ctr"><strong>{k2bc_total}</strong></td><td class="ctr"></td></tr>
        <tr style="background:#f3f4f6;"><td><strong>JUMLAH KESELURUHAN / <em>TOTAL</em></strong></td><td class="ctr"></td><td class="ctr"><strong>{grand_total}</strong></td><td class="ctr"></td></tr>
      </tbody>
    </table>
    <div class="dskp-foot"><strong>Penjajaran Standard Kandungan DSKP KSSM:</strong> {' &bull; '.join(html_lib.escape(s) for s in meta.get('skList', []))}</div>
    """)

    # BAHAGIAN 0: NOTA POKET
    parts.append('<div class="page-break"></div>')
    b0 = data["bahagian0_nota_poket"]
    parts.append('<div class="spm-sec-hdr"><span class="bm">BAHAGIAN 0: NOTA POKET, PETA KONSEP &amp; FORMULA WAJIB</span><span class="en">SECTION 0: POCKET NOTES, CONCEPT MAP &amp; ESSENTIAL FORMULAE</span></div>')
    if b0.get("diagram"):
        parts.append(_diagram_html(b0["diagram"], b0.get("diagramCaption_bm", ""), b0.get("diagramCaption_en", "")))
    parts.append('<table class="std"><thead><tr><th style="width:28%;">Konsep / Istilah Utama (<em>Key Concept</em>)</th><th>Huraian Ringkas &amp; Kata Kunci LPM (<em>Concise Explanation</em>)</th></tr></thead><tbody>')
    for item in b0.get("concepts", []):
        parts.append(f"<tr><td><strong>{_fmt_html(item['term_bm'])}</strong><span class='en-sub'>{_fmt_html(item['term_en'])}</span></td><td>{_fmt_html(item['desc_bm'])}<span class='en-sub'>{_fmt_html(item['desc_en'])}</span></td></tr>")
    parts.append("</tbody></table>")
    if b0.get("formulas"):
        parts.append('<div class="formula-box"><strong>Formula, Persamaan &amp; Unit Wajib (<em>Essential Formulae &amp; Units</em>):</strong>')
        for fm in b0["formulas"]:
            parts.append(f"<div style='margin-top:3px;'>&bull; {_fmt_html(fm['bm'])}" + (f" <span class='en-inline'>/ {_fmt_html(fm['en'])}</span>" if fm.get("en") else "") + "</div>")
        parts.append("</div>")

    # BAHAGIAN 1: PEMANTAPAN ASAS
    parts.append('<div class="page-break"></div>')
    parts.append('<div class="spm-sec-hdr"><span class="bm">BAHAGIAN 1: LATIHAN PEMANTAPAN ASAS (TP1–TP2)</span><span class="en">SECTION 1: FOUNDATION SCAFFOLDING DRILLS (TP1–TP2)</span></div>')
    for idx, drill in enumerate(data.get("bahagian1_pemantapan", []), 1):
        if mult > 1 and (idx - 1) % 4 == 0:
            if idx > 1:
                parts.append('<div class="page-break"></div>')
            s_no = ((idx - 1) // 4) + 1
            parts.append(f"<div class='set-bar'>SET {s_no} — PEMANTAPAN ASAS (LATIHAN {idx}–{idx+3}) &nbsp;/&nbsp; <em>Foundation Set {s_no} (Drills {idx}–{idx+3})</em></div>")
        parts.append(f"<div class='q-block'><strong>Latihan {idx}: {_fmt_html(drill['title_bm'])}</strong><span class='en-sub'>Drill {idx}: {_fmt_html(drill['title_en'])}</span>")
        parts.append(f"<div style='margin:3px 0 5px;'>{_fmt_html(drill['instruction_bm'])}<span class='en-sub'>{_fmt_html(drill['instruction_en'])}</span></div>")
        dtype = drill.get("type")
        if dtype == "choice_words":
            for si, st in enumerate(drill.get("items", []), 1):
                parts.append(f"<div style='margin:4px 0 4px 14px;'>({si}) {_fmt_html(st['bm'])}<span class='en-sub'>{_fmt_html(st.get('en',''))}</span></div>")
        elif dtype == "fill_table":
            parts.append('<table class="std"><thead><tr>' + "".join(f"<th>{_fmt_html(h)}</th>" for h in drill["headers"]) + "</tr></thead><tbody>")
            for rv in drill["rows"]:
                parts.append("<tr>" + "".join(f"<td style='height:26px;'>{_fmt_html(v)}</td>" for v in rv) + "</tr>")
            parts.append("</tbody></table>")
        elif dtype == "draw_guided":
            for box in drill.get("boxes", []):
                parts.append(f"<div class='draw-box'><strong>{_fmt_html(box['label_bm'])}</strong> / <em>{_fmt_html(box.get('label_en',''))}</em></div>")
        else:
            for si, st in enumerate(drill.get("items", []), 1):
                parts.append(f"<div style='margin:4px 0 2px 14px;'>({si}) {_fmt_html(st['bm'])}<span class='en-sub'>{_fmt_html(st.get('en',''))}</span></div>")
                for _ in range(st.get("lines", 1)):
                    parts.append('<div class="ans-line"></div>')
        parts.append("</div>")

    # BAHAGIAN 2: KERTAS 1 (4541/1 — SOALAN OBJEKTIF)
    parts.append('<div class="page-break"></div>')
    parts.append(f"""
    <div class="spm-sec-hdr">
      <span class="bm">KERTAS 1 (4541/1) — SOALAN OBJEKTIF &nbsp; [{k1_total} markah / marks]</span>
      <span class="en">PAPER 1 (4541/1) — OBJECTIVE QUESTIONS ({k1_total} ITEMS • JSI RATIO 5:3:2)</span>
    </div>
    <div class="spm-sec-inst">
      <span class="bm">Jawab semua soalan. Setiap soalan diikuti oleh empat pilihan jawapan, A, B, C dan D. Pilih satu jawapan yang terbaik.</span>
      <span class="en">Answer all questions. Each question is followed by four alternative answers, A, B, C and D. Choose the best answer.</span>
    </div>
    """)
    for idx_q, q in enumerate(k1_list):
        if mult > 1 and idx_q % 20 == 0:
            if idx_q > 0:
                parts.append('<div class="page-break"></div>')
            s_no = (idx_q // 20) + 1
            parts.append(f"<div class='set-bar'>SET {s_no} — KERTAS 1 • 4541/1 (SOALAN {idx_q+1}–{idx_q+20}) &nbsp;/&nbsp; <em>Paper 1 Set {s_no} (Q{idx_q+1}–Q{idx_q+20})</em></div>")
        parts.append(f"<div class='k1-q'><div class='k1-no'>{q['no']}</div><div class='k1-body'>")
        parts.append(f"<div>{_fmt_html(q['stem_bm'])}<span class='en-sub'>{_fmt_html(q.get('stem_en',''))}</span></div>")
        if q.get("diagram"):
            parts.append(_diagram_html(q["diagram"], q.get("diagramCaption_bm", ""), q.get("diagramCaption_en", "")))
        if q.get("statements"):
            parts.append('<div class="k1-stmts">')
            for st in q["statements"]:
                parts.append(f"<div>{_fmt_html(st['bm'])}<span class='en-sub' style='margin-left:18px;'>{_fmt_html(st.get('en',''))}</span></div>")
            parts.append('</div>')
        max_len = max(len(o.get("bm", "")) + (len(o.get("en", "")) if o.get("en") != o.get("bm") else 0) for o in q["options"])
        cls_grid = "k1-opts grid2" if max_len <= 44 else "k1-opts"
        parts.append(f'<div class="{cls_grid}">')
        for oi, opt in enumerate(q["options"]):
            ltr = chr(65 + oi)
            en_s = f"<span class='en-sub'>{_fmt_html(opt['en'])}</span>" if opt.get("en") and opt["en"] != opt["bm"] else ""
            parts.append(f"<div class='k1-opt'><span class='ltr'>{ltr}</span><span>{_fmt_html(opt['bm'])}{en_s}</span></div>")
        parts.append("</div></div></div>")

    # Printable OMR Sheet
    parts.append(_omr_sheet_html(k1_total))

    # BAHAGIAN 3: KERTAS 2 BAHAGIAN A (4541/2 — WITH EXAMINER MARGIN COLUMN!)
    parts.append('<div class="page-break"></div>')
    parts.append(f"""
    <div class="spm-sec-hdr">
      <span class="bm">KERTAS 2 (4541/2) — BAHAGIAN A &nbsp; [{k2a_total} markah / marks]</span>
      <span class="en">PAPER 2 (4541/2) — SECTION A (STRUCTURED QUESTIONS)</span>
    </div>
    <div class="spm-sec-inst">
      <span class="bm">Jawab semua soalan dalam bahagian ini pada ruang yang disediakan.</span>
      <span class="en">Answer all questions in this section in the spaces provided.</span>
    </div>
    """)
    for idx_q, q in enumerate(k2a_list):
        if mult > 1 and idx_q % 4 == 0:
            if idx_q > 0:
                parts.append('<div class="page-break"></div>')
            s_no = (idx_q // 4) + 1
            parts.append(f"<div class='set-bar'>SET {s_no} — KERTAS 2 BAHAGIAN A • 4541/2 (SOALAN {idx_q+1}–{idx_q+4} • 30 markah) &nbsp;/&nbsp; <em>Section A Set {s_no}</em></div>")

        # Build Examiner Margin Column boxes
        ex_boxes = ['<div class="exam-hdr">Untuk Kegunaan<br/>Pemeriksa<em>For Examiner\'s<br/>Use</em></div>']
        for part in q["parts"]:
            ex_boxes.append(f'<div class="exam-box"><span>{q["no"]}({html_lib.escape(part["label"])})</span><span class="exam-sq"></span></div>')
        ex_boxes.append(f'<div class="exam-total">Jumlah / <em>Total</em><br/><span class="exam-total-box">/ {q["totalMarks"]}</span></div>')

        # Build Main Question Column
        main_buf = []
        main_buf.append(f"<div><strong style='font-size:11pt;'>{q['no']}</strong> &nbsp; {_fmt_html(q['stimulus_bm'])}<span class='en-sub' style='margin-left:18px;'>{_fmt_html(q.get('stimulus_en',''))}</span></div>")
        if q.get("diagram"):
            main_buf.append(_diagram_html(q["diagram"], q.get("diagramCaption_bm", ""), q.get("diagramCaption_en", "")))
        if q.get("table"):
            td = q["table"]
            main_buf.append('<table class="std"><thead><tr>' + "".join(f"<th>{_fmt_html(h)}</th>" for h in td["headers"]) + "</tr></thead><tbody>")
            for rv in td["rows"]:
                main_buf.append("<tr>" + "".join(f"<td>{_fmt_html(v)}</td>" for v in rv) + "</tr>")
            main_buf.append("</tbody></table>")
        for part in q["parts"]:
            elbl = "marks" if part["marks"] > 1 else "mark"
            main_buf.append(f"<div class='k2a-part'><div><strong>({html_lib.escape(part['label'])})</strong> {_fmt_html(part['bm'])}<span class='en-sub'>{_fmt_html(part.get('en',''))}</span></div>")
            btype = part.get("answerBox", "lines")
            if btype == "drawBox":
                main_buf.append(f"<div class='draw-box'>Ruangan Lukisan / <em>Drawing Space</em><span class='marks-tag'>[{part['marks']} markah / <em>{part['marks']} {elbl}</em>]</span></div>")
            elif btype == "calcBox":
                main_buf.append(f"<div class='draw-box'>Ruangan Jalan Kira / <em>Calculation Space</em><span class='marks-tag'>[{part['marks']} markah / <em>{part['marks']} {elbl}</em>]</span></div>")
            else:
                nl = part.get("lines", max(2, part["marks"]))
                for li in range(nl):
                    mtag = f"<span class='ans-marks'>[{part['marks']} markah / <em>{part['marks']} {elbl}</em>]</span>" if li == nl - 1 else ""
                    main_buf.append(f"<div class='ans-line'>{mtag}</div>")
            main_buf.append("</div>")

        parts.append(f"""
        <table class="k2a-wrap">
          <tbody>
            <tr>
              <td class="k2a-main">{''.join(main_buf)}</td>
              <td class="k2a-exam">{''.join(ex_boxes)}</td>
            </tr>
          </tbody>
        </table>
        """)

    # BAHAGIAN 4: KERTAS 2 BAHAGIAN B & C (4541/2 — ESEI)
    parts.append('<div class="page-break"></div>')
    parts.append(f"""
    <div class="spm-sec-hdr">
      <span class="bm">KERTAS 2 (4541/2) — BAHAGIAN B &amp; BAHAGIAN C &nbsp; [{k2bc_total} markah / marks]</span>
      <span class="en">PAPER 2 (4541/2) — SECTION B &amp; SECTION C (ESSAY QUESTIONS)</span>
    </div>
    <div class="spm-sec-inst">
      <span class="bm">Jawab soalan dalam bahagian ini pada kertas tulis yang disediakan.</span>
      <span class="en">Answer the questions in this section on the writing paper provided.</span>
    </div>
    """)
    for idx_q, q in enumerate(k2bc_list):
        if mult > 1 and idx_q % 2 == 0:
            if idx_q > 0:
                parts.append('<div class="page-break"></div>')
            s_no = (idx_q // 2) + 1
            parts.append(f"<div class='set-bar'>SET {s_no} — KERTAS 2 BAHAGIAN B &amp; C • 4541/2 (40 markah) &nbsp;/&nbsp; <em>Sections B &amp; C Set {s_no}</em></div>")
        parts.append(f"<div class='essay-sec-title'>Bahagian {q['section']} / <em>Section {q['section']}</em> &nbsp; [20 markah / <em>20 marks</em>]</div>")
        parts.append(f"<div style='margin-top:6px;'><strong style='font-size:11pt;'>{q['no']}</strong> &nbsp; {_fmt_html(q['stimulus_bm'])}<span class='en-sub' style='margin-left:18px;'>{_fmt_html(q.get('stimulus_en',''))}</span></div>")
        if q.get("diagram"):
            parts.append(_diagram_html(q["diagram"], q.get("diagramCaption_bm", ""), q.get("diagramCaption_en", "")))
        if q.get("table"):
            td = q["table"]
            parts.append('<table class="std"><thead><tr>' + "".join(f"<th>{_fmt_html(h)}</th>" for h in td["headers"]) + "</tr></thead><tbody>")
            for rv in td["rows"]:
                parts.append("<tr>" + "".join(f"<td>{_fmt_html(v)}</td>" for v in rv) + "</tr>")
            parts.append("</tbody></table>")
        for part in q["parts"]:
            elbl = "marks" if part["marks"] > 1 else "mark"
            parts.append(
                f"<div class='essay-part'>"
                f"<strong>({html_lib.escape(part['label'])})</strong> {_fmt_html(part['bm'])}"
                f"<span class='en-sub'>{_fmt_html(part.get('en',''))}</span>"
                f"<span class='essay-marks'>[{part['marks']} markah / <em>{part['marks']} {elbl}</em>]</span>"
                f"</div>"
            )
        for _ in range(4):
            parts.append('<div class="ans-line"></div>')

    parts.append('<div class="end-paper">KERTAS PEPERIKSAAN TAMAT<em>END OF QUESTION PAPER</em></div>')
    parts.append("</body></html>")
    _render_html_to_pdf("\n".join(parts), cache_html, out_pdf)


def build_teacher_pdf(data, out_pdf, cache_html):
    meta = data["meta"]
    k1_list = data.get("bahagian2_kertas1", [])
    k2a_list = data.get("bahagian3_k2_struktur", [])
    k2bc_list = data.get("bahagian4_k2_esei", [])
    k1_total = len(k1_list)

    css = _spm_exam_css(meta, "4541/1 & 4541/2 (PP)", "PERATURAN PEMARKAHAN")
    parts = [f"<!DOCTYPE html><html lang='ms'><head><meta charset='utf-8'/><style>{css}</style></head><body>"]
    parts.append(f"""
    <div class="spm-top-row">
      <div class="spm-code">4541/1 &amp; 4541/2 (PP)</div>
      <div class="spm-sulit">PERATURAN PEMARKAHAN</div>
    </div>
    <div class="spm-masthead">
      <div class="panel">PANITIA KIMIA • SEKOLAH MENENGAH KEBANGSAAN MUTIARA, W.P. LABUAN (WEE1015)</div>
      <div class="subj-bm" style="font-size:17pt;">PERATURAN PEMARKAHAN</div>
      <div class="subj-en" style="font-size:12pt;">MARKING SCHEME &amp; SPM LPM ANSWERING GUIDE</div>
      <div class="ch-bm">TINGKATAN {meta['form']} &bull; BAB {meta['chapterNo']}: {html_lib.escape(meta['title_bm'].upper())}</div>
      <div class="ch-en">Form {meta['form']} &bull; Chapter {meta['chapterNo']}: {html_lib.escape(meta['title_en'])}</div>
    </div>
    <div class="jangan-buka">
      <div class="bm">PERATURAN PEMARKAHAN INI ADALAH UNTUK KEGUNAAN GURU &amp; PEMERIKSA SAHAJA</div>
      <div class="en">FOR TEACHERS' &amp; EXAMINERS' USE ONLY — MANDATORY LPM KEYWORDS ARE PRINTED IN BOLD</div>
    </div>
    """)

    guide = data.get("cara_jawab_spm", {})
    if guide:
        parts.append('<div class="spm-sec-hdr"><span class="bm">PANDUAN CARA JAWAB SPM &amp; KESILAPAN LAZIM CALON</span><span class="en">SPM LPM ANSWERING TEMPLATES &amp; COMMON PITFALLS</span></div>')
        parts.append('<div class="lpm-box"><strong>Template Ayat &amp; Kata Kunci Wajib (<em>Mandatory LPM Keywords</em>):</strong>')
        for tp in guide.get("templates", []):
            parts.append(f"<div style='margin-top:4px;'>&bull; <strong>{_fmt_html(tp['title_bm'])}:</strong> {_fmt_html(tp['pattern_bm'])}<span class='en-sub'>{_fmt_html(tp['title_en'])}: {_fmt_html(tp['pattern_en'])}</span></div>")
        parts.append("</div>")
        parts.append('<div class="mistake-box"><strong>Kesilapan Lazim Calon (Elakkan Hilang Markah) / <em>Common Mistakes</em>:</strong>')
        for ms in guide.get("mistakes", []):
            parts.append(f"<div style='margin-top:3px;'>✗ {_fmt_html(ms['bm'])}<span class='en-sub'>{_fmt_html(ms.get('en',''))}</span></div>")
        parts.append("</div>")

    parts.append('<div class="spm-sec-hdr"><span class="bm">SKEMA BAHAGIAN 1: PEMANTAPAN ASAS (TP1–TP2)</span><span class="en">SECTION 1: FOUNDATION DRILLS ANSWERS</span></div>')
    for idx, drill in enumerate(data.get("bahagian1_pemantapan", []), 1):
        parts.append(f"<div class='q-block'><strong>Latihan {idx}: {_fmt_html(drill['title_bm'])}</strong>")
        for ans in drill.get("answers", []):
            parts.append(f"<div style='margin:2px 0 2px 14px;'>&bull; {_fmt_html(ans['bm'])}" + (f" <span class='en-inline'>/ {_fmt_html(ans['en'])}</span>" if ans.get("en") else "") + "</div>")
        parts.append("</div>")

    # Quick OMR Key Grid + Detailed K1 Scheme
    parts.append('<div class="page-break"></div>')
    parts.append(f'<div class="spm-sec-hdr"><span class="bm">PERATURAN PEMARKAHAN KERTAS 1 (4541/1 — {k1_total} ITEM)</span><span class="en">PAPER 1 MARKING SCHEME — QUICK OMR KEY &amp; EXPLANATIONS</span></div>')
    gcols = 6
    grows = (k1_total + gcols - 1) // gcols
    qk_rows = []
    for ri in range(grows):
        tds = []
        for ci in range(gcols):
            idx_q = ci * grows + ri
            if idx_q < k1_total:
                q = k1_list[idx_q]
                tds.append(f"<td>{q['no']}. {q['answer']}</td>")
            else:
                tds.append("<td></td>")
        qk_rows.append("<tr>" + "".join(tds) + "</tr>")
    parts.append('<div style="font-weight:700;margin:4px 0;">Ringkasan Kunci Jawapan Pantas (<em>Quick OMR Answer Key</em>):</div>')
    parts.append('<table class="quick-key"><tbody>' + "".join(qk_rows) + "</tbody></table>")

    parts.append('<table class="std"><thead><tr><th class="ctr" style="width:6%;">No.</th><th class="ctr" style="width:7%;">Kunci</th><th class="ctr" style="width:14%;">Konstruk / Aras</th><th class="ctr" style="width:9%;">SP</th><th>Penjelasan / <em>Explanation</em></th></tr></thead><tbody>')
    for q in k1_list:
        parts.append(f"<tr><td class='ctr'><strong>{q['no']}</strong></td><td class='ctr'><strong>{q['answer']}</strong></td><td class='ctr'>{q['constructCode']} ({q['level']})</td><td class='ctr'>{html_lib.escape(q.get('sp','-'))}</td><td>{_fmt_html(q['explanation_bm'])}<span class='en-sub'>{_fmt_html(q.get('explanation_en',''))}</span></td></tr>")
    parts.append("</tbody></table>")

    # Kertas 2 Official LPM 4-Column Marking Scheme Table
    parts.append('<div class="page-break"></div>')
    parts.append('<div class="spm-sec-hdr"><span class="bm">PERATURAN PEMARKAHAN KERTAS 2 (4541/2 — BAHAGIAN A, B &amp; C)</span><span class="en">PAPER 2 MARKING SCHEME (SECTIONS A, B &amp; C — LPM ALLOCATION)</span></div>')
    all_k2 = [("Bahagian A • Soalan", q) for q in k2a_list] + \
             [(f"Bahagian {q['section']} • Soalan", q) for q in k2bc_list]
    for prefix, q in all_k2:
        parts.append(f"<div style='margin:10px 0 4px;font-weight:700;font-size:10.5pt;page-break-after:avoid;'>{prefix} {q['no']} &nbsp; [{q['totalMarks']} markah / <em>{q['totalMarks']} marks</em>]</div>")
        parts.append('<table class="std"><thead><tr><th class="ctr" style="width:9%;">No.</th><th>Kriteria Pemarkahan / <em>Marking Criteria</em> (Kata Kunci Wajib Bold)</th><th class="ctr" style="width:7%;">Sub</th><th class="ctr" style="width:9%;">Jumlah</th></tr></thead><tbody>')
        for part in q["parts"]:
            crit = "".join(f"<div style='margin-bottom:3px;'>&bull; {_fmt_html(pt['bm'])}<span class='en-sub'>{_fmt_html(pt.get('en',''))}</span></div>" for pt in part.get("scheme", []))
            subs = "<br/>".join(str(pt["m"]) for pt in part.get("scheme", []))
            parts.append(f"<tr><td class='ctr'><strong>({html_lib.escape(part['label'])})</strong><br/><span style='font-size:7.8pt;'>{part['constructCode']}<br/>Aras {part['level']}</span></td><td>{crit}</td><td class='ctr'>{subs}</td><td class='ctr'><strong>{part['marks']}</strong></td></tr>")
        parts.append("</tbody></table>")

    parts.append('<div class="end-paper">PERATURAN PEMARKAHAN TAMAT<em>END OF MARKING SCHEME</em></div>')
    parts.append("</body></html>")
    _render_html_to_pdf("\n".join(parts), cache_html, out_pdf)


def build_jsu_pdf(data, out_pdf, cache_html):
    meta = data["meta"]
    k1 = data["bahagian2_kertas1"]
    lv = Counter(q["level"] for q in k1)
    cs = Counter(q["constructCode"] for q in k1)
    parts = [f"<!DOCTYPE html><html lang='ms'><head><meta charset='utf-8'/><style>{PRINT_CSS}</style></head><body class='landscape'>"]
    parts.append(f"""
    <div class="cover" style="padding:10px 16px;">
      <div class="school">JADUAL SPESIFIKASI UJIAN (JSU) • PANITIA KIMIA SMK MUTIARA, W.P. LABUAN (WEE1015)</div>
      <div class="ch-title">TINGKATAN {meta['form']} • BAB {meta['chapterNo']}: {html_lib.escape(meta['title_bm'].upper())} / {html_lib.escape(meta['title_en'])}</div>
    </div>
    <div class="dskp-bar">
      <strong>1. JSU KERTAS 1 ({len(k1)} ITEM)</strong> &nbsp;|&nbsp;
      <strong>Aras:</strong> R={lv['R']} (50%), S={lv['S']} (30%), T={lv['T']} (20%) &rarr; <strong>Nisbah 5:3:2</strong> &nbsp;|&nbsp;
      <strong>Konstruk:</strong> PK01={cs['PK01']}, KK01={cs['KK01']}, KK02={cs['KK02']}, KK03={cs['KK03']}
    </div>
    <table class="std dark-hdr compact">
      <thead><tr><th class="ctr" style="width:5%;">NO.</th><th style="width:22%;">Konstruk / Construct</th><th class="ctr" style="width:7%;">Aras</th><th>Topik &amp; SP / Topic &amp; LS</th><th class="ctr" style="width:14%;">Item / Item</th><th class="ctr" style="width:7%;">Kunci</th></tr></thead>
      <tbody>
    """)
    for q in k1:
        cbm, cen = CONSTRUCT_LABELS[q["constructCode"]]
        parts.append(f"<tr><td class='ctr'><strong>{q['no']}</strong></td><td>{q['constructCode']} {cbm} / <em>{cen}</em></td><td class='ctr'><strong>{q['level']}</strong></td><td>Bab {meta['chapterNo']} (SP {html_lib.escape(q.get('sp','-'))}) — {_fmt_html(q.get('subtopic_bm',''))} / <em>{_fmt_html(q.get('subtopic_en',''))}</em></td><td class='ctr'>{html_lib.escape(q['itemType'])}</td><td class='ctr'><strong>{q['answer']}</strong></td></tr>")
    parts.append("</tbody></table>")

    parts.append('<div class="page-break"></div>')
    parts.append(f"""
    <div class="dskp-bar"><strong>2. JSU KERTAS 2 (STRUKTUR BAHAGIAN A + ESEI BAHAGIAN B &amp; C)</strong> — Format Rasmi JSU P2 SMK Mutiara</div>
    <table class="std dark-hdr">
      <thead>
        <tr>
          <th class="ctr" rowspan="2" style="width:5%;">BIL /<br/>No</th>
          <th rowspan="2">TOPIK / TAJUK KECIL &amp; STANDARD PEMBELAJARAN</th>
          <th class="ctr" colspan="6">KONSTRUK / KEMAHIRAN (CONSTRUCT / SKILL)</th>
          <th class="ctr" rowspan="2" style="width:8%;">JUMLAH /<br/>TOTAL</th>
        </tr>
        <tr>
          <th class="ctr" style="width:8%;">PK01<br/>Mengingat</th>
          <th class="ctr" style="width:8%;">KK01<br/>Memahami</th>
          <th class="ctr" style="width:8%;">KK02<br/>Mengaplikasi</th>
          <th class="ctr" style="width:8%;">KK03<br/>Menganalisis</th>
          <th class="ctr" style="width:8%;">KK04<br/>Menilai</th>
          <th class="ctr" style="width:8%;">KK05<br/>Mencipta</th>
        </tr>
      </thead>
      <tbody>
        <tr class="sec-subrow"><td colspan="9">BAHAGIAN / PART A : Struktur / Structured Items</td></tr>
    """)
    totals = Counter()
    grand = 0
    for q in data["bahagian3_k2_struktur"]:
        cm = q["constructMarks"]
        for c in CONSTRUCT_ORDER:
            totals[c] += cm.get(c, 0)
        grand += q["totalMarks"]
        cells = "".join(f"<td class='ctr'>{cm.get(c,0) if cm.get(c,0) else '-'}</td>" for c in CONSTRUCT_ORDER)
        parts.append(f"<tr><td class='ctr'><strong>{q['no']}</strong></td><td><strong>SP {', '.join(q.get('spList',[]))}:</strong> {_fmt_html(q['jsuDesc_bm'])}<span class='en-sub'>{_fmt_html(q.get('jsuDesc_en',''))}</span></td>{cells}<td class='ctr'><strong>{q['totalMarks']}</strong></td></tr>")
    b_essays = [q for q in data["bahagian4_k2_esei"] if q["section"] == "B"]
    c_essays = [q for q in data["bahagian4_k2_esei"] if q["section"] == "C"]
    for lbl, grp in [
        ("BAHAGIAN / PART B : Item Respons Terhad / Restricted Response Essay (20m setiap satu)", b_essays),
        ("BAHAGIAN / PART C : Item Respons Terbuka / Open Response Essay (20m setiap satu)", c_essays),
    ]:
        if grp:
            parts.append(f'<tr class="sec-subrow"><td colspan="9">{lbl}</td></tr>')
        for q in grp:
            cm = q["constructMarks"]
            for c in CONSTRUCT_ORDER:
                totals[c] += cm.get(c, 0)
            grand += q["totalMarks"]
            cells = "".join(f"<td class='ctr'>{cm.get(c,0) if cm.get(c,0) else '-'}</td>" for c in CONSTRUCT_ORDER)
            parts.append(f"<tr><td class='ctr'><strong>{q['no']}</strong></td><td><strong>SP {', '.join(q.get('spList',[]))}:</strong> {_fmt_html(q['jsuDesc_bm'])}<span class='en-sub'>{_fmt_html(q.get('jsuDesc_en',''))}</span></td>{cells}<td class='ctr'><strong>{q['totalMarks']}</strong></td></tr>")

    tot_cells = "".join(f"<td class='ctr'>{totals[c]}</td>" for c in CONSTRUCT_ORDER)
    parts.append(f'<tr class="tot-row"><td></td><td>JUMLAH MARKAH / TOTAL MARKS</td>{tot_cells}<td class="ctr" style="background:#ccfbf1 !important;">{grand}</td></tr>')
    parts.append("</tbody></table></body></html>")
    _render_html_to_pdf("\n".join(parts), cache_html, out_pdf)


# ============================================================================
# 7. ORKESTRATOR UTAMA + PENJANA DATA WEB JS
# ============================================================================
def build_all(target_files=None):
    if target_files:
        files = [pathlib.Path(f) for f in target_files]
    else:
        files = sorted(DATA_DIR.glob("t4-b*.json")) + sorted(DATA_DIR.glob("t5-b*.json"))

    if not files:
        print("Tiada fail data JSON ditemui dalam", DATA_DIR)
        return

    touched_forms = set()
    for fp in files:
        data = json.loads(fp.read_text(encoding="utf-8"))
        validate_chapter(data, fp)
        meta = data["meta"]
        cid = meta["chapterId"]
        form_no = meta["form"]
        ch_no = meta["chapterNo"]
        touched_forms.add(form_no)
        out_dir = OUT_T4 if form_no == 4 else OUT_T5
        prefix = f"SMKM_Kimia_T{form_no}_Bab{ch_no}"

        student_docx = out_dir / f"{prefix}_Murid.docx"
        teacher_docx = out_dir / f"{prefix}_Skema_Guru.docx"
        jsu_docx = out_dir / f"{prefix}_JSU.docx"

        student_pdf = out_dir / f"{prefix}_Murid.pdf"
        teacher_pdf = out_dir / f"{prefix}_Skema_Guru.pdf"
        jsu_pdf = out_dir / f"{prefix}_JSU.pdf"

        build_student_docx(data, student_docx)
        build_teacher_docx(data, teacher_docx)
        build_jsu_docx(data, jsu_docx)

        build_student_pdf(data, student_pdf, HTML_CACHE / f"{prefix}_Murid.html")
        build_teacher_pdf(data, teacher_pdf, HTML_CACHE / f"{prefix}_Skema_Guru.html")
        build_jsu_pdf(data, jsu_pdf, HTML_CACHE / f"{prefix}_JSU.html")

        print(f"[OK] {cid}: DOCX (3) + PDF (3) berjaya dijana & lulus validasi JSI 5:3:2.")

    # Regenerate form-specific JS web bundles for every touched form
    for form_no in sorted(touched_forms):
        all_bundle = {}
        for fp in sorted(DATA_DIR.glob(f"t{form_no}-b*.json")):
            d = json.loads(fp.read_text(encoding="utf-8"))
            m = d["meta"]
            pfx = f"SMKM_Kimia_T{m['form']}_Bab{m['chapterNo']}"
            d["downloads"] = {
                "studentDocx": f"modul-smkm/output/T{m['form']}/{pfx}_Murid.docx",
                "studentPdf": f"modul-smkm/output/T{m['form']}/{pfx}_Murid.pdf",
                "teacherDocx": f"modul-smkm/output/T{m['form']}/{pfx}_Skema_Guru.docx",
                "teacherPdf": f"modul-smkm/output/T{m['form']}/{pfx}_Skema_Guru.pdf",
                "jsuDocx": f"modul-smkm/output/T{m['form']}/{pfx}_JSU.docx",
                "jsuPdf": f"modul-smkm/output/T{m['form']}/{pfx}_JSU.pdf",
            }
            all_bundle[m["chapterId"]] = d

        js_out = ROOT / f"modul-smkm-t{form_no}.js"
        js_content = (
            f"/* Auto-generated by build_modul.py — Mutiara ChemLab Modul SMK Mutiara (T{form_no}) */\n"
            "(function(){\n"
            "  window.MODUL_SMKM_DATA = Object.assign(window.MODUL_SMKM_DATA || {}, "
            + json.dumps(all_bundle, ensure_ascii=False, separators=(",", ":"))
            + ");\n})();\n"
        )
        js_out.write_text(js_content, encoding="utf-8")
        print(f"[OK] Web bundle dikemas kini: {js_out} ({len(all_bundle)} bab)")


if __name__ == "__main__":
    args = sys.argv[1:]
    build_all(args if args else None)
