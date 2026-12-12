#!/usr/bin/env python3
"""
Generate a 100% native editable 16:9 PowerPoint deck (OPD2030_CareFlow_Presentation.pptx)
from the CareFlow OPD 2030 presentation, images, speaker notes, and Agentic AI workflows.

Structure (22 slides):
  - Slides 1–16: Main storytelling presentation (exact copy & visuals from _build/slides.js)
  - Slide 17:    End-to-End Agentic AI Architecture Overview (native editable diagram + tech stack)
  - Slides 18–22: Appendix A1–A5 — Stage-by-Stage Agentic Workflow Diagrams (native editable nodes & decisions)
"""
import os
from PIL import Image
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
IMG_DIR = os.path.join(BASE_DIR, "images")
OUT_PATH = os.path.join(BASE_DIR, "OPD2030_CareFlow_Presentation.pptx")
LIVE_URL = "https://vikimanishdev.github.io/opd2030-careflow/"

# Palette (matches CareFlow light-teal theme)
C_BG      = RGBColor(0xF8, 0xFA, 0xFC)
C_WHITE   = RGBColor(0xFF, 0xFF, 0xFF)
C_INK     = RGBColor(0x0F, 0x17, 0x2A)
C_SLATE   = RGBColor(0x47, 0x55, 0x69)
C_MUTED   = RGBColor(0x64, 0x74, 0x8B)
C_LINE    = RGBColor(0xE2, 0xE8, 0xF0)

C_TEAL    = RGBColor(0x0F, 0x76, 0x6E)
C_TEAL_L  = RGBColor(0xCC, 0xFB, 0xF1)
C_TEAL_BG = RGBColor(0xF0, 0xFD, 0xFA)

C_RED     = RGBColor(0xDC, 0x26, 0x26)
C_RED_L   = RGBColor(0xFE, 0xE2, 0xE2)
C_RED_BG  = RGBColor(0xFE, 0xF2, 0xF2)

C_AMBER   = RGBColor(0xD9, 0x77, 0x06)
C_AMBER_L = RGBColor(0xFE, 0xF3, 0xC7)

C_BLUE    = RGBColor(0x25, 0x63, 0xEB)
C_BLUE_L  = RGBColor(0xDB, 0xEA, 0xFE)

C_INDIGO  = RGBColor(0x4F, 0x46, 0xE5)
C_INDIGO_L= RGBColor(0xE0, 0xE7, 0xFF)

C_PURPLE  = RGBColor(0x7C, 0x3A, 0xED)
C_PURPLE_L= RGBColor(0xED, 0xE9, 0xFE)

C_ROSE    = RGBColor(0xE1, 0x1D, 0x48)

FONT = "Calibri"


def set_bg(slide, color=C_BG):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_rect(slide, x, y, w, h, fill=C_WHITE, line=C_LINE, line_pt=1.0, radius=True):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE
    sh = slide.shapes.add_shape(shape_type, Inches(x), Inches(y), Inches(w), Inches(h))
    if radius and len(sh.adjustments) > 0:
        sh.adjustments[0] = 0.08
    if fill is None:
        sh.fill.background()
    else:
        sh.fill.solid()
        sh.fill.fore_color.rgb = fill
    if line is None:
        sh.line.fill.background()
    else:
        sh.line.color.rgb = line
        sh.line.width = Pt(line_pt)
    sh.shadow.inherit = False
    return sh


def add_tb(slide, x, y, w, h, text="", size=14, bold=False, color=C_INK,
           align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, italic=False):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    tf.margin_left = tf.margin_right = Pt(2)
    tf.margin_top = tf.margin_bottom = Pt(2)
    p = tf.paragraphs[0]
    p.alignment = align
    r = p.add_run()
    r.text = text
    r.font.name = FONT
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.italic = italic
    r.font.color.rgb = color
    return tb


def add_rich_para(tf, segments, size=13, align=PP_ALIGN.LEFT, space_after=4, first=False, bullet=False):
    p = tf.paragraphs[0] if first else tf.add_paragraph()
    p.alignment = align
    p.space_after = Pt(space_after)
    if bullet:
        r0 = p.add_run()
        r0.text = "•  "
        r0.font.name = FONT
        r0.font.size = Pt(size)
        r0.font.bold = True
        r0.font.color.rgb = C_TEAL
    for seg in segments:
        txt = seg[0]
        bold = seg[1] if len(seg) > 1 else False
        col = seg[2] if len(seg) > 2 else C_INK
        r = p.add_run()
        r.text = txt
        r.font.name = FONT
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.color.rgb = col
    return p


def add_pill(slide, x, y, w, h, text, bg=C_TEAL_L, fg=C_TEAL, size=10.5, bold=True):
    sh = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    if len(sh.adjustments) > 0:
        sh.adjustments[0] = 0.5
    sh.fill.solid()
    sh.fill.fore_color.rgb = bg
    sh.line.fill.background()
    sh.shadow.inherit = False
    tf = sh.text_frame
    tf.word_wrap = False
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    tf.margin_left = tf.margin_right = Pt(6)
    tf.margin_top = tf.margin_bottom = Pt(1)
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    r = p.add_run()
    r.text = text
    r.font.name = FONT
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.color.rgb = fg
    return sh


def add_cta(slide, x, y, w, h, label, url, bg=C_TEAL):
    sh = add_pill(slide, x, y, w, h, label, bg=bg, fg=C_WHITE, size=11.5, bold=True)
    sh.click_action.hyperlink.address = url
    return sh


def add_header(slide, badge_text, kicker_text, badge_bg=C_TEAL_L, badge_fg=C_TEAL):
    # Subtle top accent bar
    add_rect(slide, 0, 0, 13.333, 0.07, fill=badge_fg, line=None, radius=False)
    bw = max(1.15, len(badge_text) * 0.105 + 0.35)
    add_pill(slide, 0.6, 0.32, bw, 0.32, badge_text.upper(), bg=badge_bg, fg=badge_fg, size=9.5, bold=True)
    add_tb(slide, 0.6 + bw + 0.14, 0.34, 8.5, 0.3, kicker_text.upper(), size=10, bold=True, color=C_MUTED)
    add_tb(slide, 10.6, 0.34, 2.13, 0.3, "OPD 2030 · CareFlow", size=10, bold=True, color=C_TEAL, align=PP_ALIGN.RIGHT)


def add_footer(slide, source_text, slide_num, total_slides):
    add_rect(slide, 0.6, 6.95, 12.133, 0.015, fill=C_LINE, line=None, radius=False)
    add_tb(slide, 0.6, 7.00, 11.2, 0.38, source_text, size=8.5, color=C_MUTED)
    add_tb(slide, 11.9, 7.00, 0.83, 0.32, f"{slide_num} / {total_slides}", size=9.5, bold=True, color=C_SLATE, align=PP_ALIGN.RIGHT)


def add_notes(slide, text):
    if not text:
        return
    ns = slide.notes_slide
    tf = ns.notes_text_frame
    tf.text = text


def add_photo_card(slide, img_name, caption, x=8.25, y=1.38, w=4.48, h=5.20):
    # Outer white frame card
    add_rect(slide, x, y, w, h, fill=C_WHITE, line=C_LINE, line_pt=1.2, radius=True)
    img_path = os.path.join(IMG_DIR, img_name)
    img_h_max = h - 0.68
    img_w_max = w - 0.24
    if os.path.exists(img_path):
        with Image.open(img_path) as im:
            iw, ih = im.size
        ratio = iw / ih
        box_ratio = img_w_max / img_h_max
        if ratio > box_ratio:
            pw = img_w_max
            ph = pw / ratio
        else:
            ph = img_h_max
            pw = ph * ratio
        px = x + (w - pw) / 2
        py = y + 0.12 + (img_h_max - ph) / 2
        slide.shapes.add_picture(img_path, Inches(px), Inches(py), width=Inches(pw), height=Inches(ph))
    add_tb(slide, x + 0.14, y + h - 0.54, w - 0.28, 0.46, caption, size=9.5, italic=True,
           color=C_SLATE, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)


def add_title_two_tone(slide, x, y, w, h, line1, line2, accent=C_TEAL, size=29):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
    p1 = tf.paragraphs[0]
    p1.space_after = Pt(2)
    r1 = p1.add_run()
    r1.text = line1
    r1.font.name = FONT
    r1.font.size = Pt(size)
    r1.font.bold = True
    r1.font.color.rgb = C_INK
    if line2:
        p2 = tf.add_paragraph()
        r2 = p2.add_run()
        r2.text = line2
        r2.font.name = FONT
        r2.font.size = Pt(size)
        r2.font.bold = True
        r2.font.color.rgb = accent
    return tb


def add_story_beats(slide, beats, mode="prob", start_y=1.88, card_h=1.34, gap=0.14, w=7.35):
    """
    beats: list of dicts {title, body (list of segments OR list of bullet-segment-lists), tech (optional str)}
    """
    accent = C_RED if mode == "prob" else C_TEAL
    badge_bg = C_RED if mode == "prob" else C_TEAL
    # Vertical connector line
    line_h = len(beats) * card_h + (len(beats) - 1) * gap - 0.6
    add_rect(slide, 0.78, start_y + 0.32, 0.03, max(0.5, line_h), fill=C_RED_L if mode == "prob" else C_TEAL_L, line=None, radius=False)

    y = start_y
    for i, b in enumerate(beats, 1):
        # Card
        add_rect(slide, 1.05, y, w - 0.45, card_h, fill=C_WHITE, line=C_LINE, line_pt=1.0, radius=True)
        # Number circle
        circ = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(0.60), Inches(y + 0.14), Inches(0.38), Inches(0.38))
        circ.fill.solid()
        circ.fill.fore_color.rgb = badge_bg
        circ.line.fill.background()
        circ.shadow.inherit = False
        tfc = circ.text_frame
        tfc.vertical_anchor = MSO_ANCHOR.MIDDLE
        pc = tfc.paragraphs[0]
        pc.alignment = PP_ALIGN.CENTER
        rc = pc.add_run()
        rc.text = str(i)
        rc.font.name = FONT
        rc.font.size = Pt(11.5)
        rc.font.bold = True
        rc.font.color.rgb = C_WHITE

        # Beat title
        add_tb(slide, 1.22, y + 0.08, w - 0.78, 0.30, b["title"], size=13, bold=True, color=accent)
        # Thin divider
        add_rect(slide, 1.22, y + 0.38, w - 0.80, 0.012, fill=C_LINE, line=None, radius=False)

        # Beat body
        tb = slide.shapes.add_textbox(Inches(1.22), Inches(y + 0.42), Inches(w - 0.80), Inches(card_h - 0.46))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = Pt(1)
        if b.get("bullets"):
            for bi, segs in enumerate(b["bullets"]):
                add_rich_para(tf, segs, size=11.5, space_after=2, first=(bi == 0), bullet=True)
        else:
            add_rich_para(tf, b["body"], size=12, space_after=2, first=True)

        if b.get("tech"):
            p_tech = tf.add_paragraph()
            p_tech.space_before = Pt(2)
            rt = p_tech.add_run()
            rt.text = "⚡ " + b["tech"]
            rt.font.name = FONT
            rt.font.size = Pt(9.5)
            rt.font.bold = True
            rt.font.color.rgb = C_TEAL

        y += card_h + gap


def build_deck():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]
    TOTAL = 23

    # =========================================================================
    # SLIDE 1: HERO
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s, C_TEAL_BG)
    hero_img = os.path.join(IMG_DIR, "hero_topview.jpg")
    if os.path.exists(hero_img):
        s.shapes.add_picture(hero_img, Inches(0), Inches(0), width=Inches(13.333), height=Inches(7.5))
        # Soft translucent white veil so dark text pops crisply
        veil = add_rect(s, 0, 0, 13.333, 7.5, fill=C_WHITE, line=None, radius=False)
        # Set 82% opacity via XML
        from pptx.oxml import parse_xml
        from pptx.oxml.ns import nsdecls
        spPr = veil._element.spPr
        solidFill = spPr.find('{http://schemas.openxmlformats.org/drawingml/2006/main}solidFill')
        if solidFill is not None:
            srgb = solidFill.find('{http://schemas.openxmlformats.org/drawingml/2006/main}srgbClr')
            if srgb is not None:
                srgb.append(parse_xml(f'<a:alpha {nsdecls("a")} val="82000"/>'))

    add_rect(s, 0, 0, 13.333, 0.08, fill=C_TEAL, line=None, radius=False)
    add_pill(s, 5.25, 1.05, 2.83, 0.40, "OPD 2030  ·  CAREFLOW", bg=C_TEAL_L, fg=C_TEAL, size=11, bold=True)

    tb = s.shapes.add_textbox(Inches(1.1), Inches(1.75), Inches(11.133), Inches(2.2))
    tf = tb.text_frame
    tf.word_wrap = True
    p1 = tf.paragraphs[0]
    p1.alignment = PP_ALIGN.CENTER
    r1 = p1.add_run()
    r1.text = "4 minutes of care."
    r1.font.name = FONT; r1.font.size = Pt(54); r1.font.bold = True; r1.font.color.rgb = C_INK
    p2 = tf.add_paragraph()
    p2.alignment = PP_ALIGN.CENTER
    r2 = p2.add_run()
    r2.text = "90 minutes of waiting."
    r2.font.name = FONT; r2.font.size = Pt(54); r2.font.bold = True; r2.font.color.rgb = C_TEAL

    add_tb(s, 2.1, 4.05, 9.133, 0.85,
           "CareFlow uses AI agents to give patients their time back—without changing how doctors work.",
           size=18, color=C_SLATE, align=PP_ALIGN.CENTER)

    stages = [
        ("1 · Booking", C_TEAL, C_TEAL_L),
        ("2 · Check-In", C_BLUE, C_BLUE_L),
        ("3 · Triage & Safety", C_PURPLE, C_PURPLE_L),
        ("4 · Doctor & Lab", C_AMBER, C_AMBER_L),
        ("5 · Pharmacy & Impact", C_ROSE, C_RED_L),
    ]
    sx = 1.15
    for label, fg, bg in stages:
        add_pill(s, sx, 4.92, 2.1, 0.42, label, bg=bg, fg=fg, size=11, bold=True)
        sx += 2.23

    add_tb(s, 0.8, 5.52, 11.733, 0.38,
           "Presented by:  Dhanashree Awhad  ·  Sandhya M  ·  Jahnavi Manjunath  ·  Vignesh Thanulingam  ·  Ashish Mokadam",
           size=12.5, bold=True, color=C_INK, align=PP_ALIGN.CENTER)

    add_cta(s, 4.95, 6.08, 3.43, 0.44, "▶  Open Interactive Web Demo & Agent View", LIVE_URL, bg=C_TEAL)
    add_footer(s, "Basis: OPD 2030 study (n = 1,000 Indian OPD visits); externally validated by Datta (IJCM 2024, Kolkata, n = 432, 98.6m wait).", 1, TOTAL)
    add_notes(s, "Speaker 1 (Dhanashree): Good afternoon, everyone. Let me start with a simple question: why does a patient spend nearly 90 minutes waiting in a hospital for just 4 minutes with a doctor? That is the problem we are solving with OPD 2030 — CareFlow, an Agentic AI experience that gives patients their time back without forcing doctors to change how they work.")

    # =========================================================================
    # SLIDE 2: PROBLEM & STUDY (n = 1,000)
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Introduction", "The Problem & Study We Made (n = 1,000 Visits)")
    add_title_two_tone(s, 0.6, 0.82, 12.1, 1.05, "Every desk runs fast.", "Patients lose 94 minutes between them.", accent=C_RED, size=30)

    # Stacked proportional time bar (total = 97.7 min)
    segs = [
        ("Check-in", 14.9, RGBColor(0x94, 0xA3, 0xB8)),
        ("Lobby queue", 47.6, RGBColor(0xDC, 0x26, 0x26)),
        ("Triage", 4.7, RGBColor(0xF5, 0x9E, 0x0B)),
        ("Doctor exam", 3.9, C_TEAL),
        ("Paperwork", 5.9, RGBColor(0x64, 0x74, 0x8B)),
        ("Pharmacy", 20.7, RGBColor(0xE1, 0x1D, 0x48)),
    ]
    total_m = sum(x[1] for x in segs)
    bx, bw_tot = 0.6, 12.133
    for name, val, col in segs:
        sw = bw_tot * (val / total_m)
        sh = add_rect(s, bx, 2.08, sw - 0.03, 0.62, fill=col, line=None, radius=False)
        if sw > 0.72:
            tf = sh.text_frame
            tf.vertical_anchor = MSO_ANCHOR.MIDDLE
            p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
            r = p.add_run(); r.text = f"~{round(val)}m"
            r.font.name = FONT; r.font.size = Pt(11); r.font.bold = True; r.font.color.rgb = C_WHITE
        bx += sw

    # Legend row
    lx = 0.6
    for name, val, col in segs:
        add_rect(s, lx, 2.82, 0.14, 0.14, fill=col, line=None, radius=False)
        add_tb(s, lx + 0.18, 2.77, 1.82, 0.26, f"{name} (~{round(val)}m)", size=10, bold=(name == "Doctor exam"),
               color=C_TEAL if name == "Doctor exam" else C_SLATE)
        lx += 2.02

    # 3 KPI metric cards
    kpis = [
        ("AVERAGE OPD VISIT", "~98 min", "For just a ~4 min doctor exam", C_RED),
        ("SENIOR COMPLEX VISITS", "1 in 4", "Average ~148 min end-to-end", C_AMBER),
        ("REVENUE & SLOT LOSS", "21.6%", "No-shows + 15–20% pharmacy leakage", C_RED),
    ]
    kx = 0.6
    for lbl, big, sub, col in kpis:
        add_rect(s, kx, 3.30, 3.88, 2.15, fill=C_WHITE, line=C_LINE, line_pt=1.2, radius=True)
        add_tb(s, kx + 0.22, 3.48, 3.44, 0.30, lbl, size=10, bold=True, color=C_MUTED)
        add_tb(s, kx + 0.22, 3.84, 3.44, 0.85, big, size=40, bold=True, color=col)
        add_tb(s, kx + 0.22, 4.82, 3.44, 0.45, sub, size=12.5, color=C_SLATE)
        kx += 4.12

    # Evidence banner
    add_rect(s, 0.6, 5.75, 12.133, 0.82, fill=C_TEAL_BG, line=C_TEAL_L, line_pt=1.2, radius=True)
    tb = s.shapes.add_textbox(Inches(0.82), Inches(5.88), Inches(11.7), Inches(0.56))
    tf = tb.text_frame; tf.word_wrap = True
    add_rich_para(tf, [
        ("📚  Published Indian OPD evidence: ", True, C_TEAL),
        ("Datta (IJCM 2024, Kolkata, n = 432) ", True, C_INK),
        ("observed a ", False, C_INK),
        ("~99 min mean wait", True, C_INK),
        ("—closely matching our 1,000-visit study.", False, C_INK),
    ], size=13, first=True)

    add_footer(s, "Source: OPD 2030 Master Dataset (n = 1,000 OPD visits across 7 specialties); external benchmark: Datta, IJCM 2024 (n = 432).", 2, TOTAL)
    add_notes(s, "Speaker 1 (Dhanashree): We analyzed 1,000 outpatient visits and validated against published research from Kolkata (Datta, IJCM 2024, n=432). An average visit takes ~98 minutes for a 4-minute doctor exam—and 1 in 4 complex senior visits stretch to ~148 minutes. The problem is not medical skill; it is the disconnected handoffs between counters.")

    # =========================================================================
    # SLIDE 3: OUR VISION
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Introduction", "A Better Way Forward")
    add_title_two_tone(s, 0.6, 0.82, 7.4, 1.10, "What if the hospital worked", "around the patient?", accent=C_TEAL, size=31)
    add_tb(s, 0.6, 2.02, 7.35, 0.90,
           "With AI, Agentic AI, and Analytical Models working quietly behind the scenes—and humans firmly in charge—we turn a ~98-minute maze into a calm, connected journey.",
           size=14, color=C_SLATE)

    pillars = [
        ("🤖", "Agentic AI", "Thinks and acts ahead of every handoff.", C_INDIGO, C_INDIGO_L),
        ("📊", "Analytics", "Spots delays and risks before they hit.", C_TEAL, C_TEAL_L),
        ("❤️", "Human Care", "Doctors stay focused; families feel safe.", C_ROSE, C_RED_L),
    ]
    px = 0.6
    for ico, ttl, desc, fg, bg in pillars:
        add_rect(s, px, 3.12, 2.34, 2.05, fill=C_WHITE, line=C_LINE, line_pt=1.1, radius=True)
        add_pill(s, px + 0.18, 3.30, 0.56, 0.52, ico, bg=bg, fg=fg, size=18)
        add_tb(s, px + 0.18, 3.94, 1.98, 0.34, ttl, size=14, bold=True, color=C_INK)
        add_tb(s, px + 0.18, 4.30, 1.98, 0.72, desc, size=11.5, color=C_SLATE)
        px += 2.50

    add_rect(s, 0.6, 5.42, 7.34, 1.10, fill=C_TEAL_BG, line=C_TEAL_L, line_pt=1.2, radius=True)
    tb = s.shapes.add_textbox(Inches(0.80), Inches(5.58), Inches(6.95), Inches(0.80))
    tf = tb.text_frame; tf.word_wrap = True
    add_rich_para(tf, [
        ("✨  Next: ", True, C_TEAL),
        ("Follow ", False, C_INK),
        ("Raghavan (72) & Divya ", True, C_INK),
        ("live—stage by stage, from both the ", False, C_INK),
        ("Patient Experience ", True, C_TEAL),
        ("and ", False, C_INK),
        ("Hospital Operations ", True, C_TEAL),
        ("lens.", False, C_INK),
    ], size=13, first=True)

    add_photo_card(s, "intro_journey.jpg", "A calm, connected outpatient journey—let us see how it works")
    add_footer(s, "Basis: Human-in-the-loop Agentic AI combining K-Means (K = 3), Erlang-C/DES, clinical range rules & on-premise MedGemma safety checks.", 3, TOTAL)
    add_notes(s, "Speaker 1 (Dhanashree): Our solution connects the entire outpatient journey across 5 stages—combining Agentic AI, predictive analytics, and human oversight. AI handles coordination while doctors and nurses remain responsible for every clinical decision.")

    # =========================================================================
    # SLIDE 4: STAGE 1 PROBLEM
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 1", "Booking · The Problem Today", C_RED_L, C_RED)
    add_title_two_tone(s, 0.6, 0.80, 7.4, 0.90, "The frustration starts", "at home.", accent=C_RED, size=30)
    add_story_beats(s, [
        {"title": "9 AM at home", "body": [
            ("Divya fights long English forms & phone menus while caring for her dizzy father—over ", False),
            ("30%", True, C_RED), (" give up mid-booking.", False)]},
        {"title": "Wrong doctor, packed mornings", "body": [
            ("7.9%", True, C_RED), (" book the wrong specialty, and ", False),
            ("46%", True, C_RED), (" of patients pile into the same 9–11 AM rush.", False)]},
        {"title": "Empty slots on visit day", "body": [
            ("21.6%", True, C_RED), (" of appointments become no-shows—jumping to ", False),
            ("36.6%", True, C_RED), (" when booked a week ahead.", False)]},
    ], mode="prob", start_y=1.88, card_h=1.42, gap=0.18)
    add_photo_card(s, "booking_home.jpg", "Divya struggles with long English forms while caring for her father")
    add_footer(s, "Source: OPD 2030 Dataset (n = 589 pre-booked: 21.6% avg no-show, 36.6% at 7d lead; n = 1,000: 46% in 9–11 AM, 7.9% wrong specialty).", 4, TOTAL)
    add_notes(s, "Speaker 1 (Dhanashree): Picture 9 AM in Chennai. Raghavan is 72, with fever and dizziness. His daughter Divya hits long English forms and confusing menus. Nearly half of patients pile into 9–11 AM, 7.9% book the wrong specialty, and 21.6% become no-shows.")

    # =========================================================================
    # SLIDE 5: STAGE 1 SOLUTION
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 1", "Booking · How CareFlow Flows", C_TEAL_L, C_TEAL)
    add_title_two_tone(s, 0.6, 0.78, 7.4, 0.95, "Book by voice in local languages.", "The hospital prepares before they leave.", accent=C_TEAL, size=25)
    add_story_beats(s, [
        {"title": "30-sec local-language voice booking", "body": [
            ("Divya speaks naturally—no autonomous diagnosis (uncertain cases go to a nurse) and a ", False),
            ("wheelchair is pre-booked", True, C_INK), (".", False)]},
        {"title": "Honest choices if 10/10 full", "body": [
            ("Never auto-switches doctors: offers a same-day peer, waitlist, or coordinator—plus optional paid ", False),
            ("Express Assistance (+₹299)", True, C_INK), (".", False)]},
        {"title": "Higher conversion, fewer no-shows", "body": [
            ("24h reminders, 2-day window & auto-released cancellations target no-shows ", False),
            ("21.6% → 10.7%", True, C_TEAL), (" and wrong routing ", False),
            ("7.9% → <2%", True, C_TEAL), (".", False)]},
    ], mode="sol", start_y=1.82, card_h=1.34, gap=0.14)
    add_cta(s, 1.05, 6.26, 2.75, 0.44, "▶  Open Live Demo: Booking", LIVE_URL + "#demo/1")
    add_cta(s, 3.95, 6.26, 2.75, 0.44, "◇  View Stage 1 Agent Graph", LIVE_URL + "#agent/2", bg=C_INDIGO)
    add_photo_card(s, "booking_calm.jpg", "Calm 30-second voice booking at home—zero forms")
    add_footer(s, "Basis: Modelled no-show target (21.6% → 10.7%, simulation not live outcome) backed by Oikonomidi (JAMIA 2023); 12-wk supervised pilot targets.", 5, TOTAL)
    add_notes(s, "Speaker 1 (Dhanashree): With CareFlow, Divya speaks in her local language. CareFlow captures symptoms, reserves a wheelchair, enforces a 2-day window to cut no-shows, and never switches doctors without consent. Flash Demo Step 2 (10/10 Roster Full toggle), then hand off to Sandhya.")

    # =========================================================================
    # SLIDE 6: STAGE 2 PROBLEM
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 2", "Check-In · The Problem Today", C_RED_L, C_RED)
    add_title_two_tone(s, 0.6, 0.80, 7.4, 0.90, "Crowded lobby.", "Lost on arrival.", accent=C_RED, size=30)
    add_story_beats(s, [
        {"title": "Stuck at registration", "body": [
            ("Tired seniors wait ", False), ("~15 min", True, C_RED),
            (" in paper registration lines while front-desk staff repeat basic entry.", False)]},
        {"title": "Lost in the corridors", "body": [
            ("No clear guidance to accessible washrooms, senior lounge, canteen, or the right doctor room.", False)]},
        {"title": "Mixed queues, long waits", "body": [
            ("1 in 4", True, C_RED), (" complex senior visits drag to ", False), ("~148 min", True, C_RED),
            (", and ", False), ("5.8%", True, C_RED), (" walk out before seeing a doctor.", False)]},
    ], mode="prob", start_y=1.88, card_h=1.42, gap=0.18)
    add_photo_card(s, "raghavan_waiting.jpg", "Seniors in wheelchairs wait in mixed queues with zero orientation")
    add_footer(s, "Source: OPD 2030 Dataset (n = 1,000: 14.9m avg check-in, 5.8% LWBS; K-Means Cluster 3 = 24.1% of visits averaging 147.7m TAT).", 6, TOTAL)
    add_notes(s, "Speaker 2 (Sandhya): Arrival is one of the most anxious moments for a senior patient. Today Raghavan waits ~15 minutes at registration with no idea which gate, lounge, or washroom to use—and mixed queues stretch 1 in 4 senior visits to ~148 minutes.")

    # =========================================================================
    # SLIDE 7: STAGE 2 SOLUTION
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 2", "Check-In · How CareFlow Flows", C_BLUE_L, C_BLUE)
    add_title_two_tone(s, 0.6, 0.78, 7.4, 0.95, "Scan once. Feel safe.", "Live map + 3 smart lanes.", accent=C_TEAL, size=28)
    add_story_beats(s, [
        {"title": "1-second QR scan at Gate 1", "body": [
            ("Dual booking reserves slot + wheelchair concierge (Erlang-C & DES capacity); check-in drops ", False),
            ("~15 min → ~2 min", True, C_TEAL), (".", False)]},
        {"title": "Live hospital map & directions", "body": [
            ("Phone & lobby kiosk guide Divya to Cabin 04, senior lounge, washrooms, canteen & help desk.", False)]},
        {"title": "K-Means 3-lane routing", "body": [
            ("Separates quick refills from senior visits—cutting walk-outs ", False),
            ("5.8% → <1%", True, C_TEAL), (" and senior visits ", False), ("~148m → ~76m", True, C_TEAL), (".", False)]},
    ], mode="sol", start_y=1.82, card_h=1.34, gap=0.14)
    add_cta(s, 1.05, 6.26, 2.95, 0.44, "▶  Open Live Demo: Check-In & Map", LIVE_URL + "#demo/3")
    add_cta(s, 4.15, 6.26, 2.75, 0.44, "◇  View Stage 2 Agent Graph", LIVE_URL + "#agent/4", bg=C_INDIGO)
    add_photo_card(s, "gate_checkin.jpg", "Instant QR check-in, wheelchair welcome & guided navigation")
    add_footer(s, "Basis: K-Means (K = 3) lane simulation + Erlang-C/DES concierge model on n = 1,000 visits (check-in 14.9 → 2.3m; senior TAT 147.7 → 75.8m; LWBS <1%).", 7, TOTAL)
    add_notes(s, "Speaker 2 (Sandhya): Through dual booking we reserve both the doctor slot and wheelchair concierge capacity (modeled with Erlang-C & Discrete Event Simulation, tracking concierge turnaround and wheelchair occupancy separately). Open Demo Steps 3–4 (Visit Pass, Directions, Gate Admin, Agent View), then hand off to Jahnavi.")

    # =========================================================================
    # SLIDE 8: STAGE 3 PROBLEM
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 3", "Triage · The Problem Today", C_RED_L, C_RED)
    add_title_two_tone(s, 0.6, 0.80, 7.4, 0.90, "Repeating history.", "Missing daily pills.", accent=C_RED, size=30)
    add_story_beats(s, [
        {"title": "Repeating the story again", "body": [
            ("Divya digs through thick plastic folders in a noisy lobby to re-explain symptoms and daily medications.", False)]},
        {"title": "Missing senior medicines", "body": [
            ("26.7%", True, C_RED), (" of seniors arrive with missing medicine history (", False),
            ("2.9×", True, C_RED), (" higher), while ", False), ("66.1%", True, C_RED), (" prefer local languages.", False)]},
        {"title": "Wasted cabin time & late flags", "body": [
            ("Doctors lose ", False), ("~2 min", True, C_RED),
            (" re-asking history inside the room, and high-risk vitals are spotted late.", False)]},
    ], mode="prob", start_y=1.88, card_h=1.42, gap=0.18)
    add_photo_card(s, "triage_folder.jpg", "Digging through messy folders to recall daily medications at triage")
    add_footer(s, "Source: OPD 2030 Dataset (n = 1,000: 60+ missing meds 26.7% vs <60 9.2% = 2.9×; 66.1% prefer local languages vs 33.9% English).", 8, TOTAL)
    add_notes(s, "Speaker 3 (Jahnavi): At triage, families hit the exact same frustration again—repeating history while digging through old folders. Seniors are nearly 3× more likely to arrive with missing medication lists, and 66% of caregivers prefer local languages.")

    # =========================================================================
    # SLIDE 9: STAGE 3 SOLUTION
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 3", "Triage · How CareFlow Flows", C_PURPLE_L, C_PURPLE)
    add_title_two_tone(s, 0.6, 0.78, 7.4, 0.95, "Tell us once.", "The doctor knows before the door opens.", accent=C_TEAL, size=25)
    add_story_beats(s, [
        {"title": "Tell us once, never twice", "body": [
            ("Home symptoms, daily BP pill & local-language preference are already waiting on the nurse's tablet.", False)]},
        {"title": "Plain clinical range rules (no AI guessing)", "body": [
            ("1-tap vitals flag high-risk readings immediately—lifting accuracy ", False),
            ("75% → 95%+", True, C_TEAL), (" and cutting missing meds ", False), ("<5%", True, C_TEAL), (".", False)]},
        {"title": "Calm queue updates from Nurse Station", "body": [
            ("If a doctor is delayed, families get 3 clear mobile options & a lobby kiosk notice; cabin re-check drops ", False),
            ("2m → 30s", True, C_TEAL), (".", False)]},
    ], mode="sol", start_y=1.82, card_h=1.34, gap=0.14)
    add_cta(s, 1.05, 6.26, 2.75, 0.44, "▶  Open Live Demo: Triage", LIVE_URL + "#demo/4")
    add_cta(s, 3.95, 6.26, 2.75, 0.44, "◇  View Stage 3 Agent Graph", LIVE_URL + "#agent/4", bg=C_INDIGO)
    add_photo_card(s, "triage_calm.jpg", "1-tap vitals & pre-loaded history—no paper folders needed")
    add_footer(s, "Basis: Pre-loaded intake + deterministic clinical range rules (no AI diagnosis); simulated missing meds 26.7% → <5% & cabin rework 2m → 30s.", 9, TOTAL)
    add_notes(s, "Speaker 3 (Jahnavi): Our rule is tell us once, never twice. Plain clinical range rules flag danger vitals immediately—never AI guessing. Demo Triage Nurse BP stepper, Nurse Station 1-tap delay broadcast, Divya's 3-option delay panel, Lobby Kiosk, and Agent View recovery loop, then hand off to Vignesh.")

    # =========================================================================
    # SLIDE 10: STAGE 4 PROBLEM
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 4", "Doctor & Lab · Today Inside Cabin 04", C_RED_L, C_RED)
    add_title_two_tone(s, 0.6, 0.76, 7.4, 0.88, "Inside Cabin 04,", "paper comes before the patient.", accent=C_RED, size=27)

    # Single-stat doctor stress callout
    add_rect(s, 0.6, 1.66, 7.35, 0.48, fill=C_RED_BG, line=C_RED_L, line_pt=1.0, radius=True)
    tb = s.shapes.add_textbox(Inches(0.78), Inches(1.74), Inches(7.0), Inches(0.34))
    tf = tb.text_frame; tf.word_wrap = True
    add_rich_para(tf, [
        ("🩺  ", False, C_RED), ("67%", True, C_RED),
        (" of Indian doctors face high clinical stress—with heavy paperwork a leading cause of burnout.", False, C_INK),
    ], size=11.5, first=True)

    add_story_beats(s, [
        {"title": "When Raghavan walks in", "body": [
            ("Before a warm welcome or eye contact, Dr. Arvind is stuck flipping through old reports—leaving Raghavan feeling ", False),
            ("unheard in his own exam", True, C_INK), (".", False)]},
        {"title": "Writing the prescription", "bullets": [
            [("Paperwork eats ", False), ("~6 min", True, C_RED), (" (", False), ("~10 min", True, C_RED), (" for seniors) vs a ", False), ("~4 min", True, C_INK), (" exam", False)],
            [("Scanned into plain PDFs with ", False), ("3.7%", True, C_RED), (" error risk & no live pharmacy stock check", False)],
        ]},
        {"title": "Two hours later, lab results arrive", "bullets": [
            [("A positive test pulls a tired senior back into a ", False), ("second queue", True, C_RED)],
            [("Local disease clusters (", False), ("25.8%", True, C_RED), (" of cases from one pincode) go unseen", False)],
        ]},
    ], mode="prob", start_y=2.26, card_h=1.34, gap=0.14)
    add_photo_card(s, "doctor_paperpad.jpg", "Comparing loose paper reports & vitals while the family waits")
    add_footer(s, "Source: Grover et al., Indian J Psychiatry (67% high stress among Indian doctors, paperwork a leading driver); OPD 2030 Dataset (n = 1,000: 3.9m exam vs 5.9m/9.8m paperwork; 3.7% Rx error).", 10, TOTAL)
    add_notes(s, "Speaker 4 (Vignesh): For Raghavan, Dr. Arvind is his first doctor today—for Dr. Arvind, Raghavan might be his 20th or 30th patient before noon. 67% of Indian doctors face high clinical stress with paperwork a leading cause of burnout. Before a warm welcome or eye contact, he is buried in old folders, paperwork takes 6–10 minutes for a 4-minute exam, and positive lab tests force seniors back into a second queue.")

    # =========================================================================
    # SLIDE 11: STAGE 4 SOLUTION
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 4", "Doctor & Lab · How CareFlow Flows", C_AMBER_L, C_AMBER)
    add_title_two_tone(s, 0.6, 0.76, 7.4, 0.88, "One glance. One photo.", "Zero repeat lines.", accent=C_TEAL, size=27)
    add_story_beats(s, [
        {"title": "Before the door opens", "bullets": [
            [("15-sec brief: ", True, C_INK), ("history, allergies, own-word symptoms & live vitals", False)],
            [("Flags ", False), ("any local disease-cluster alert", True, C_INK), ("—protecting ", False), ("100%", True, C_TEAL), (" of the ", False), ("~4 min exam", True, C_TEAL)],
        ], "tech": "FHIR • Gemini 4 Pro + LangGraph summary • 7-day pincode cluster rule"},
        {"title": "One photo of Dr. Arvind's paper pad", "bullets": [
            [("Digitizes handwriting, swaps ", False), ("pharmacy stock", True, C_INK), (" in-room & guides to ", False), ("Lab or Pharmacy", True, C_INK)],
            [("Private AI runs ", False), ("dosage & allergy safety checks", True, C_INK), (" inside the hospital", False)],
        ], "tech": "Gemini Vision + Pydantic • RxNorm stock API • On-prem MedGemma (vLLM)"},
        {"title": "Two hours later, if lab turns positive", "bullets": [
            [("1-tap remote medicine update & anonymous ", False), ("Govt alert", True, C_INK), (" (zero second queue)", False)],
            [("Cuts paperwork ", False), ("62% (~6 → ~2m)", True, C_TEAL), (", errors ", False), ("<0.5%", True, C_TEAL), (", ", False), ("freeing capacity to attend more patients in a day", True, C_INK)],
        ], "tech": "HL7 / FHIR LIS • Anonymized IDSP report • FastAPI + WhatsApp API"},
    ], mode="sol", start_y=1.72, card_h=1.40, gap=0.12)
    add_cta(s, 1.05, 6.32, 2.95, 0.44, "▶  Open Live Demo: Doctor & Lab", LIVE_URL + "#demo/5")
    add_cta(s, 4.15, 6.32, 2.75, 0.44, "◇  View Stage 4 Agent Graph", LIVE_URL + "#agent/6", bg=C_INDIGO)
    add_photo_card(s, "pad_snap_tablet.jpg", "1-tap pad capture while Dr. Arvind keeps full eye contact")
    add_footer(s, "FHIR/HL7: Healthcare data standards · RxNorm: Drug-name lookup · MedGemma: On-prem medical AI · LIS: Lab Information System · IDSP: Govt disease surveillance portal | Basis: −62% paperwork, <0.5% Rx error.", 11, TOTAL)
    add_notes(s, "Speaker 4 (Vignesh): We don't force Dr. Arvind onto a keyboard. FHIR + Gemini 4 Pro via LangGraph give a 3-line brief; 1 photo via Gemini Vision + Pydantic + RxNorm digitizes handwriting & swaps stock; on-prem MedGemma runs private dosage/allergy checks with zero data leaving the hospital; HL7/FHIR + anonymized IDSP + WhatsApp close the lab loop remotely. Demo Steps 5–7 + Agent View, then hand off to Ashish.")

    # =========================================================================
    # SLIDE 12: STAGE 5 PROBLEM
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 5", "Pharmacy · The Problem Today", C_RED_L, C_RED)
    add_title_two_tone(s, 0.6, 0.80, 7.4, 0.90, "The consultation is over.", "The waiting isn't.", accent=C_RED, size=30)
    add_story_beats(s, [
        {"title": "Another queue after the doctor", "body": [
            ("Even after a long visit, Divya still queues an average of ", False), ("~21 min", True, C_RED), (" at the pharmacy counter.", False)]},
        {"title": "Out-of-stock surprises", "body": [
            ("If a brand is unavailable, families make another stop outside—and the hospital misses filling the prescription in-house.", False)]},
        {"title": "Unclear next steps at home", "body": [
            ("Tired caregivers easily forget verbal dosage and warning-sign instructions after leaving.", False)]},
    ], mode="prob", start_y=1.88, card_h=1.42, gap=0.18)
    add_photo_card(s, "pharmacy_queue.jpg", "Even after seeing the doctor, families face another queue for medicines")
    add_footer(s, "Source: OPD 2030 Dataset (n = 1,000: 20.7m avg pharmacy wait; 83.1% baseline in-house pharmacy capture).", 12, TOTAL)
    add_notes(s, "Speaker 5 (Ashish): The consultation is over, but the waiting isn't. Divya still queues ~21 minutes at the pharmacy, risks out-of-stock surprises, and leaves with verbal instructions that are easy to forget.")

    # =========================================================================
    # SLIDE 13: STAGE 5 SOLUTION
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 5", "Pharmacy · How CareFlow Flows", C_RED_L, C_ROSE)
    add_title_two_tone(s, 0.6, 0.78, 7.4, 0.95, "One prescription.", "Two ways to get medicines.", accent=C_TEAL, size=29)
    add_story_beats(s, [
        {"title": "Pick up here (Counter P-14)", "body": [
            ("Pharmacist checks stock and prepares the bag so Divya collects it while ", False), ("Raghavan stays seated", True, C_INK), (".", False)]},
        {"title": "Or buy outside (Patient choice)", "body": [
            ("Zero hospital pharmacy charge or lock-in—Divya keeps the exact same signed prescription.", False)]},
        {"title": "Same care plan & follow-up either way", "body": [
            ("Local-language App & WhatsApp home plan + Day-3 check-in that routes ", False),
            ("“Worse” to a nurse for review", True, C_TEAL), (".", False)]},
    ], mode="sol", start_y=1.82, card_h=1.34, gap=0.14)
    add_cta(s, 1.05, 6.26, 2.75, 0.44, "▶  Open Live Demo: Pharmacy", LIVE_URL + "#demo/8")
    add_cta(s, 3.95, 6.26, 2.75, 0.44, "◇  View Stage 5 Agent Graph", LIVE_URL + "#agent/8", bg=C_INDIGO)
    add_photo_card(s, "pharmacy_pickup.jpg", "Prepared bag ready at Counter P-14 while Raghavan stays seated")
    add_footer(s, "Basis: Patient-choice pharmacy flow — buying outside never changes the prescription, care plan, or access to follow-up.", 13, TOTAL)
    add_notes(s, "Speaker 5 (Ashish): One prescription, two ways to get medicines—pick up here at Counter P-14 while Raghavan stays seated, or buy outside with zero lock-in. Both paths keep the exact same care plan and Day-3 nurse escalation. Demo Steps 8–9 + Agent View.")

    # =========================================================================
    # SLIDE 14: STAGE 5 PHARMACY IMPACT
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 5", "Pharmacy Impact · Merged 1,000-Visit Dataset", C_RED_L, C_ROSE)
    add_title_two_tone(s, 0.6, 0.82, 12.1, 1.05, "Less time in the queue.", "More prescriptions filled here.", accent=C_TEAL, size=31)

    p_kpis = [
        ("AVERAGE PHARMACY WAIT", "~21 min", "~3 min", "Pre-packed at Counter P-14"),
        ("VISITS USING HOSPITAL PHARMACY", "83.1%", "94.5%", "Higher convenience, zero lock-in"),
        ("CAPTURE WHEN BRAND OUT OF STOCK", "47.5%", "82.5%", "In-room generic swap via RxNorm"),
    ]
    kx = 0.6
    for lbl, frm, to, sub in p_kpis:
        add_rect(s, kx, 2.25, 3.88, 3.05, fill=C_WHITE, line=C_LINE, line_pt=1.2, radius=True)
        add_tb(s, kx + 0.24, 2.45, 3.40, 0.42, lbl, size=10, bold=True, color=C_MUTED)
        add_tb(s, kx + 0.24, 2.95, 3.40, 0.40, f"{frm}  →", size=17, color=C_SLATE)
        add_tb(s, kx + 0.24, 3.38, 3.40, 0.95, to, size=44, bold=True, color=C_TEAL)
        add_tb(s, kx + 0.24, 4.55, 3.40, 0.50, sub, size=12, color=C_SLATE)
        kx += 4.12

    add_rect(s, 0.6, 5.65, 12.133, 0.85, fill=C_TEAL_BG, line=C_TEAL_L, line_pt=1.2, radius=True)
    tb = s.shapes.add_textbox(Inches(0.84), Inches(5.82), Inches(11.65), Inches(0.54))
    tf = tb.text_frame; tf.word_wrap = True
    add_rich_para(tf, [
        ("📊  Baseline vs. simulation, based on the merged 1,000-visit dataset. ", True, C_TEAL),
        ("Modeled operational impact—not yet measured in a live hospital.", False, C_INK),
    ], size=13, first=True)

    add_footer(s, "Caption: Baseline vs. simulation, based on the merged 1,000-visit dataset (20.7 → 3.4 min pharmacy wait; 83.1% → 94.5% capture).", 14, TOTAL)
    add_notes(s, "Speaker 5 (Ashish): In our 1,000-visit simulation, average pharmacy wait drops from ~21 to ~3 minutes, hospital pharmacy usage rises from 83.1% to 94.5%, and even when a brand is out of stock, capture jumps from 47.5% to 82.5%.")

    # =========================================================================
    # SLIDE 15: END-TO-END IMPACT, 500-OPD MODEL & PROGRESSIVE ROLLOUT (50/50)
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Stage 5", "All Five Stages · Modeled Impact & Rollout", C_RED_L, C_ROSE)
    add_title_two_tone(s, 0.6, 0.78, 12.1, 0.72, "About 47 minutes saved per visit on average.", "", accent=C_TEAL, size=29)

    # Left panel: horizontal time-saved bars
    add_rect(s, 0.6, 1.56, 6.0, 5.18, fill=C_WHITE, line=C_LINE, line_pt=1.2, radius=True)
    add_tb(s, 0.85, 1.72, 5.5, 0.34, "⏱  Time Saved by Stage (1,000-Visit Simulation)", size=12, bold=True, color=C_INK)

    bars = [
        ("Check-in", "~15 → ~2m", 12.6, "−13 min"),
        ("Lobby queue", "~48 → ~35m", 12.2, "−12 min"),
        ("Triage", "~5 → ~3m", 1.4, "−1 min"),
        ("Paperwork", "~6 → ~2m", 3.7, "−4 min"),
        ("Pharmacy", "~21 → ~3m", 17.3, "−17 min"),
    ]
    by = 2.18
    for lbl, rng, saved, stag in bars:
        add_tb(s, 0.85, by, 1.38, 0.28, lbl, size=11, bold=True, color=C_INK)
        add_tb(s, 0.85, by + 0.24, 1.38, 0.24, rng, size=9, color=C_MUTED)
        # Track
        add_rect(s, 2.28, by + 0.08, 4.05, 0.38, fill=C_BG, line=C_LINE, line_pt=0.6, radius=True)
        # Fill
        fw = max(0.85, 4.05 * (saved / 17.3))
        bar_sh = add_rect(s, 2.28, by + 0.08, fw, 0.38, fill=C_TEAL, line=None, radius=True)
        tfb = bar_sh.text_frame; tfb.vertical_anchor = MSO_ANCHOR.MIDDLE
        pb = tfb.paragraphs[0]; pb.alignment = PP_ALIGN.RIGHT
        rb = pb.add_run(); rb.text = stag + "  "
        rb.font.name = FONT; rb.font.size = Pt(10); rb.font.bold = True; rb.font.color.rgb = C_WHITE
        by += 0.66

    # Bottom green summary pill inside left panel
    add_rect(s, 0.85, 5.62, 5.50, 0.92, fill=C_TEAL_BG, line=C_TEAL_L, line_pt=1.2, radius=True)
    add_tb(s, 1.05, 5.72, 2.6, 0.42, "~98 → ~50 min", size=20, bold=True, color=C_TEAL)
    add_tb(s, 1.05, 6.14, 2.6, 0.28, "Full visit (all 5 stages)", size=10, color=C_SLATE)
    add_tb(s, 3.75, 5.76, 2.40, 0.60, "~4 min doctor exam\n100% protected", size=11.5, bold=True, color=C_INK, align=PP_ALIGN.RIGHT)

    # Right top panel: Illustrative 500-OPD/day Model
    add_rect(s, 6.82, 1.56, 5.91, 2.45, fill=C_WHITE, line=C_LINE, line_pt=1.2, radius=True)
    add_tb(s, 7.05, 1.72, 3.9, 0.34, "💰  Illustrative 500-OPD/day Model", size=12, bold=True, color=C_INK)
    add_pill(s, 11.10, 1.72, 1.42, 0.30, "Not yet realised", bg=C_AMBER_L, fg=C_AMBER, size=9, bold=True)
    rois = [
        ("~₹26L", "Setup Capex\n(+₹9L/yr Opex)"),
        ("~₹78.75L", "Projected annual\nnet contribution"),
        ("~4.5 mo", "Estimated\npayback"),
    ]
    rx = 7.05
    for big, cap in rois:
        add_rect(s, rx, 2.22, 1.74, 1.56, fill=C_BG, line=C_LINE, line_pt=0.8, radius=True)
        add_tb(s, rx + 0.08, 2.38, 1.58, 0.56, big, size=22, bold=True, color=C_TEAL, align=PP_ALIGN.CENTER)
        add_tb(s, rx + 0.08, 3.00, 1.58, 0.64, cap, size=9.5, color=C_SLATE, align=PP_ALIGN.CENTER)
        rx += 1.86

    # Right bottom panel: Progressive A/B Rollout
    add_rect(s, 6.82, 4.22, 5.91, 2.52, fill=C_WHITE, line=C_LINE, line_pt=1.2, radius=True)
    add_tb(s, 7.05, 4.38, 3.9, 0.34, "🚀  Progressive A/B Rollout", size=12, bold=True, color=C_INK)
    add_pill(s, 11.35, 4.38, 1.17, 0.30, "Pilot-first", bg=C_TEAL_L, fg=C_TEAL, size=9, bold=True)
    phases = [
        ("WEEKS 1–4", "A/B Pilot", "1 OPD wing in\nshadow mode"),
        ("WEEKS 5–12", "Stage Rollout", "Safety gates &\ninstant rollback"),
        ("MONTH 4+", "Scale", "Hospital-wide\nguardrail dashboard"),
    ]
    rx = 7.05
    for wk, ttl, desc in phases:
        add_rect(s, rx, 4.88, 1.74, 1.66, fill=C_TEAL_BG, line=C_TEAL_L, line_pt=0.9, radius=True)
        add_tb(s, rx + 0.08, 5.00, 1.58, 0.26, wk, size=9, bold=True, color=C_TEAL, align=PP_ALIGN.CENTER)
        add_tb(s, rx + 0.08, 5.30, 1.58, 0.36, ttl, size=13, bold=True, color=C_INK, align=PP_ALIGN.CENTER)
        add_tb(s, rx + 0.08, 5.72, 1.58, 0.68, desc, size=9.5, color=C_SLATE, align=PP_ALIGN.CENTER)
        rx += 1.86

    add_footer(s, "Source: All-five-stage simulation on n = 1,000 OPD visits (97.7 → 50.5m full visit; 3.9m exam untouched); 500-OPD/day financial model to be validated in A/B pilot.", 15, TOTAL)
    add_notes(s, "Speaker 5 (Ashish): Across all five stages—not pharmacy alone—patients save ~47 minutes per visit (~98 → ~50 min) while keeping the 4-minute exam untouched. For a 500-OPD/day hospital, our illustrative model shows ~₹26L setup, ~₹78.75L projected annual contribution, and ~4.5-month payback—validated safely via a 3-phase progressive A/B rollout.")

    # =========================================================================
    # SLIDE 16: CLOSE
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "OPD 2030", "CareFlow · Closing")
    add_title_two_tone(s, 0.6, 0.96, 7.4, 1.45, "4 minutes of care.", "Home in under an hour.", accent=C_TEAL, size=38)

    items = [
        ("🏡", "Raghavan is resting comfortably ", "at home—zero repeat queues."),
        ("💊", "Medicines & a clear home plan ", "ready in Divya's local language."),
        ("🩺", "A nurse one tap away ", "if symptoms ever change."),
    ]
    cy = 2.68
    for ico, btxt, rtxt in items:
        add_rect(s, 0.6, cy, 7.35, 0.72, fill=C_WHITE, line=C_LINE, line_pt=1.0, radius=True)
        add_pill(s, 0.76, cy + 0.14, 0.46, 0.44, ico, bg=C_TEAL_BG, fg=C_TEAL, size=15)
        tb = s.shapes.add_textbox(Inches(1.36), Inches(cy + 0.16), Inches(6.42), Inches(0.42))
        tf = tb.text_frame; tf.word_wrap = True
        add_rich_para(tf, [(btxt, True, C_INK), (rtxt, False, C_SLATE)], size=13.5, first=True)
        cy += 0.86

    add_rect(s, 0.6, 5.32, 7.35, 0.70, fill=C_TEAL_BG, line=C_TEAL_L, line_pt=1.2, radius=True)
    tb = s.shapes.add_textbox(Inches(0.80), Inches(5.48), Inches(6.95), Inches(0.42))
    tf = tb.text_frame; tf.word_wrap = True
    add_rich_para(tf, [("✨  Same doctors. Same paper pad. ", True, C_TEAL), ("Time given back to every family.", False, C_INK)], size=13.5, first=True)

    add_tb(s, 0.6, 6.18, 7.35, 0.50, "Thank you. Questions?", size=22, bold=True, color=C_TEAL)
    add_photo_card(s, "home_calm.jpg", "Same doctors. Same paper pad. Time given back to every family.")
    add_footer(s, "OPD 2030 · CareFlow — Baseline vs. simulation on merged 1,000-visit dataset & published Indian OPD benchmarks.", 16, TOTAL)
    add_notes(s, "Speaker 5 (Ashish): We started with 4 minutes of care and 90 minutes of waiting. With CareFlow, it's 4 minutes of care—and home in under an hour. Same doctors. Same paper pad. Time given back to every family. Thank you—we're happy to take your questions.")

    # =========================================================================
    # SLIDE 17: END-TO-END AGENTIC AI ARCHITECTURE OVERVIEW (NATIVE EDITABLE)
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Architecture", "End-to-End Agentic AI & Analytics Pipeline", C_INDIGO_L, C_INDIGO)
    add_title_two_tone(s, 0.6, 0.78, 12.1, 0.72, "AI coordinates every handoff. Humans own every clinical decision.", "", accent=C_INDIGO, size=24)

    # Legend pills
    leg = [
        ("● AI Agent", C_INDIGO_L, C_INDIGO),
        ("● Analytics / Rule", C_TEAL_L, C_TEAL),
        ("◆ Decision Gate", C_PURPLE_L, C_PURPLE),
        ("✋ Human Check", C_AMBER_L, C_AMBER),
    ]
    lx = 0.6
    for txt, bg, fg in leg:
        add_pill(s, lx, 1.52, 1.85, 0.32, txt, bg=bg, fg=fg, size=9.5, bold=True)
        lx += 1.98
    add_cta(s, 9.75, 1.50, 2.98, 0.36, "◇  Open Interactive Agent View", LIVE_URL + "#agent/1", bg=C_INDIGO)

    # 5 Stage Columns
    cols = [
        ("1 · Booking", C_TEAL, [
            ("Voice/Chat Intake", "Gemini 4 Flash + Sarvam ASR", C_INDIGO_L, C_INDIGO),
            ("Specialty + No-Show", "Slot risk & 2-day window", C_TEAL_L, C_TEAL),
            ("◆ 10/10 Roster Full?", "Never auto-switches doctor", C_PURPLE_L, C_PURPLE),
            ("✋ Patient / Coord.", "Confirms choice & QR pass", C_AMBER_L, C_AMBER),
        ]),
        ("2 · Check-In", C_BLUE, [
            ("QR Gate Scan", "OpenCV + JWT verify", C_BLUE_L, C_BLUE),
            ("3-Lane + Concierge", "K-Means (K=3) + Erlang-C/DES", C_TEAL_L, C_TEAL),
            ("◆ Concierge Busy?", "Failover C03 → C04 standby", C_PURPLE_L, C_PURPLE),
            ("✋ Gate Concierge", "Escorts wheelchair to lounge", C_AMBER_L, C_AMBER),
        ]),
        ("3 · Triage & Safety", C_PURPLE, [
            ("Pre-Loaded Intake", "Zero repeat questions", C_BLUE_L, C_BLUE),
            ("Vitals Range Rules", "Deterministic (no AI guess)", C_TEAL_L, C_TEAL),
            ("◆ Doctor Delayed?", "3-option mobile + kiosk alert", C_PURPLE_L, C_PURPLE),
            ("✋ Triage Nurse", "Confirms vitals & broadcasts", C_AMBER_L, C_AMBER),
        ]),
        ("4 · Doctor & Lab", C_AMBER, [
            ("15-Sec Brief + OCR", "Gemini 4 Pro/Vision + Pydantic", C_INDIGO_L, C_INDIGO),
            ("Cluster + Stock + Dose", "Pincode rule · RxNorm · MedGemma", C_TEAL_L, C_TEAL),
            ("◆ Out of Stock / Pos?", "In-room swap · IDSP draft", C_PURPLE_L, C_PURPLE),
            ("✋ Dr. Arvind Sign-Off", "OAuth2/HPR mandatory gate", C_AMBER_L, C_AMBER),
        ]),
        ("5 · Pharmacy & Home", C_ROSE, [
            ("Order & Stock Sync", "Redis Streams + Counter P-14", C_BLUE_L, C_BLUE),
            ("Care Plan + Day-3", "Gemini 4 Flash + WhatsApp API", C_INDIGO_L, C_INDIGO),
            ("◆ Pick Up / Worse?", "Choice branch · Nurse alert", C_PURPLE_L, C_PURPLE),
            ("✋ Pharmacist / Nurse", "Prepares bag · Reviews Worse", C_AMBER_L, C_AMBER),
        ]),
    ]
    cx = 0.6
    for idx, (stitle, scol, nodes) in enumerate(cols):
        add_rect(s, cx, 2.02, 2.26, 4.10, fill=C_WHITE, line=C_LINE, line_pt=1.1, radius=True)
        add_rect(s, cx, 2.02, 2.26, 0.40, fill=scol, line=None, radius=False)
        add_tb(s, cx + 0.08, 2.08, 2.10, 0.30, stitle, size=11, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
        ny = 2.52
        for ntitle, nsub, nbg, nfg in nodes:
            add_rect(s, cx + 0.12, ny, 2.02, 0.78, fill=nbg, line=nfg, line_pt=0.9, radius=True)
            add_tb(s, cx + 0.18, ny + 0.06, 1.90, 0.30, ntitle, size=9.5, bold=True, color=nfg, align=PP_ALIGN.CENTER)
            add_tb(s, cx + 0.18, ny + 0.36, 1.90, 0.38, nsub, size=8.2, color=C_INK, align=PP_ALIGN.CENTER)
            ny += 0.88
        if idx < 4:
            add_tb(s, cx + 2.24, 3.85, 0.24, 0.40, "→", size=18, bold=True, color=C_TEAL, align=PP_ALIGN.CENTER)
        cx += 2.47

    # Tech stack bar
    add_rect(s, 0.6, 6.26, 12.133, 0.56, fill=C_INK, line=None, radius=True)
    add_tb(s, 0.80, 6.36, 11.73, 0.36,
           "TECH STACK:   Python 3.13+  ·  LangGraph  ·  FastAPI  ·  scikit-learn / pandas  ·  Gemini 4 Pro & Vision  ·  MedGemma On-Prem (vLLM)  ·  FHIR R4 / HL7 v2  ·  PostgreSQL + Redis  ·  WhatsApp Cloud API",
           size=9.5, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)

    add_footer(s, "Architecture Overview: Deterministic rules where rules suffice; cloud AI with PII stripped; on-premise MedGemma for sensitive clinical checks.", 17, TOTAL)
    add_notes(s, "Architecture Overview Slide: Shows all 5 stages side-by-side with exact node roles—AI Agents (Indigo), Analytics/Rules (Teal), Decision Gates (Purple), and Mandatory Human Checks (Amber). Use during Q&A or as a summary reference.")

    # =========================================================================
    # SLIDES 18–22: APPENDIX A1–A5 (STAGE-BY-STAGE NATIVE AGENT WORKFLOWS)
    # =========================================================================
    def add_agent_slide(slide_num, app_id, stage_label, title, url_hash, main_nodes, branch_title, branches, stack_note, note_text):
        sl = prs.slides.add_slide(blank)
        set_bg(sl)
        add_header(sl, f"Appendix {app_id}", f"{stage_label} · Agentic Workflow & Decisions", C_INDIGO_L, C_INDIGO)
        add_title_two_tone(sl, 0.6, 0.78, 9.2, 0.65, title, "", accent=C_INDIGO, size=24)
        add_cta(sl, 9.95, 0.82, 2.78, 0.40, "◇  Open Live Agent View", LIVE_URL + url_hash, bg=C_INDIGO)

        # Top main horizontal flow
        n = len(main_nodes)
        gap = 0.28
        nw = (12.133 - gap * (n - 1)) / n
        nx = 0.6
        for i, (kind, lbl, sub, tech) in enumerate(main_nodes):
            bg, fg = {
                "agent": (C_INDIGO_L, C_INDIGO),
                "model": (C_TEAL_L, C_TEAL),
                "rule":  (C_BLUE_L, C_BLUE),
                "dec":   (C_PURPLE_L, C_PURPLE),
                "human": (C_AMBER_L, C_AMBER),
            }[kind]
            shape_kind = MSO_SHAPE.DIAMOND if kind == "dec" else MSO_SHAPE.ROUNDED_RECTANGLE
            sh = sl.shapes.add_shape(shape_kind, Inches(nx), Inches(1.68), Inches(nw), Inches(1.85))
            if kind != "dec" and len(sh.adjustments) > 0:
                sh.adjustments[0] = 0.1
            sh.fill.solid(); sh.fill.fore_color.rgb = bg
            sh.line.color.rgb = fg; sh.line.width = Pt(1.5)
            sh.shadow.inherit = False

            pad = 0.28 if kind == "dec" else 0.12
            add_tb(sl, nx + pad, 1.82, nw - 2 * pad, 0.30, kind.upper(), size=8.5, bold=True, color=fg, align=PP_ALIGN.CENTER)
            add_tb(sl, nx + pad, 2.12, nw - 2 * pad, 0.48, lbl, size=11.5, bold=True, color=C_INK, align=PP_ALIGN.CENTER)
            add_tb(sl, nx + pad, 2.60, nw - 2 * pad, 0.45, sub, size=9.2, color=C_SLATE, align=PP_ALIGN.CENTER)
            add_tb(sl, nx + 0.06, 3.60, nw - 0.12, 0.36, tech, size=8.2, bold=True, color=C_MUTED, align=PP_ALIGN.CENTER)

            if i < n - 1:
                add_tb(sl, nx + nw, 2.38, gap, 0.40, "→", size=18, bold=True, color=C_TEAL, align=PP_ALIGN.CENTER)
            nx += nw + gap

        # Decision branches box
        add_rect(sl, 0.6, 4.18, 12.133, 2.02, fill=C_WHITE, line=C_LINE, line_pt=1.2, radius=True)
        add_tb(sl, 0.85, 4.30, 11.6, 0.34, f"◆  {branch_title}", size=12, bold=True, color=C_PURPLE)
        bn = len(branches)
        bw = (11.63 - 0.22 * (bn - 1)) / bn
        bx = 0.85
        for b_tag, b_ttl, b_desc, b_fg, b_bg in branches:
            add_rect(sl, bx, 4.74, bw, 1.28, fill=b_bg, line=b_fg, line_pt=1.0, radius=True)
            add_tb(sl, bx + 0.12, 4.82, bw - 0.24, 0.26, b_tag.upper(), size=8.5, bold=True, color=b_fg)
            add_tb(sl, bx + 0.12, 5.08, bw - 0.24, 0.32, b_ttl, size=11.5, bold=True, color=C_INK)
            add_tb(sl, bx + 0.12, 5.42, bw - 0.24, 0.52, b_desc, size=9.5, color=C_SLATE)
            bx += bw + 0.22

        # Bottom tech strip
        add_rect(sl, 0.6, 6.32, 12.133, 0.48, fill=C_TEAL_BG, line=C_TEAL_L, line_pt=1.0, radius=True)
        add_tb(sl, 0.82, 6.40, 11.7, 0.32, "⚡  " + stack_note, size=9.5, bold=True, color=C_TEAL)

        add_footer(sl, f"Appendix {app_id} · CareFlow Agentic Workflow — Interactive node-decision view live at {LIVE_URL}{url_hash}", slide_num, TOTAL)
        add_notes(sl, note_text)

    # A1: Stage 1 Booking Agent
    add_agent_slide(
        18, "A1", "Stage 1 · Booking", "Booking & Transparent Roster-Full Agent", "#agent/2",
        [
            ("agent", "Voice/Chat Intake", "Local-language symptoms & wheelchair flag", "Gemini 4 Flash · Sarvam ASR"),
            ("model", "Specialty & Risk", "Routes dept + checks 2-day window & red flags", "scikit-learn · clinical rules"),
            ("dec",   "10/10 Roster Full?", "Never auto-switches preferred doctor", "Live slot availability API"),
            ("human", "Divya Confirms", "Picks slot / Express (+₹299) → QR Pass", "WhatsApp Cloud API · QR"),
        ],
        "Decision Guardrail: When Preferred Doctor Is 10/10 Full (Zero Auto-Switching)",
        [
            ("Option A · Keep Doctor", "Waitlist & Auto-Release", "Today's auto-released cancellation slot or Tomorrow (max 2-day booking window).", C_TEAL, C_TEAL_BG),
            ("Option B · Alternative", "Verified Peer Doctors", "Shows Dr. Priya Nair / Dr. Rohan Mehta profiles & fees transparently via carousel.", C_BLUE, C_BLUE_L),
            ("Option C · Human Escalation", "Coordinator Callback", "Routes intake summary directly to the human front-desk booking coordinator.", C_AMBER, C_AMBER_L),
        ],
        "Python 3.13+ · LangGraph · Gemini 4 Flash · Sarvam ASR · Live Roster API · 24h WhatsApp Reminder Scheduler",
        "Appendix A1: Stage 1 Booking Agent showing voice intake, red-flag check, transparent 3-way Roster Full branching, and human confirmation."
    )

    # A2: Stage 2 Check-In & Concierge Dispatch Agent
    add_agent_slide(
        19, "A2", "Stage 2 · Check-In", "Dual-Booking Arrival & Concierge Dispatch Agent", "#agent/4",
        [
            ("rule",  "QR Gate Scan", "Verifies Token #A-14 in 1.2s at Gate 1", "OpenCV QR · JWT verify"),
            ("model", "K-Means + Erlang-C", "3-lane routing + concierge/wheelchair capacity", "scikit-learn · Erlang-C · DES"),
            ("dec",   "Concierge Free?", "Checks live escort & wheelchair pool", "Redis real-time state"),
            ("human", "Gate Concierge", "Meets family at Gate 1 → escorts to Cabin 04", "Gate Tablet · WebSocket"),
        ],
        "Decision Guardrail: Real-Time Resource Exception & Dual-Resource Tracking",
        [
            ("Normal Path (95% Target)", "Pickup in ~45 sec", "Assigned concierge C03 greets Raghavan at Gate 1 with wheelchair; live map synced to phone & kiosk.", C_TEAL, C_TEAL_BG),
            ("Failover Path", "Backup Standby C04 (~90s)", "If C03 is delayed, agent auto-activates standby concierge C04 and updates Divya's live ETA.", C_AMBER, C_AMBER_L),
            ("Dual-Resource Rule", "Concierge ≠ Wheelchair", "Concierge returns after drop-off; wheelchair stays tied to Raghavan until visit completion.", C_BLUE, C_BLUE_L),
        ],
        "K-Means (K = 3) · Erlang-C Staffing Model · Discrete Event Simulation (DES) · OpenCV QR · WebSocket · Interactive Hospital Map",
        "Appendix A2: Stage 2 Check-In & Concierge Dispatch Agent with Erlang-C/DES dual-resource planning and C03→C04 failover."
    )

    # A3: Stage 3 Triage & Doctor-Delay Recovery Agent
    add_agent_slide(
        20, "A3", "Stage 3 · Triage & Safety", "Deterministic Vitals & Doctor-Delay Recovery Agent", "#agent/4",
        [
            ("rule",  "Pre-Loaded Intake", "Symptoms, BP pill & language auto-loaded", "FHIR MedicationStatement"),
            ("rule",  "Clinical Range Rules", "Deterministic BP/SpO2/Temp flags (no AI)", "Hardcoded clinical thresholds"),
            ("dec",   "Doctor Delayed?", "Nurse Station 1-tap delay broadcast", "Queue state · WebSocket"),
            ("human", "Nurse & Family", "Nurse broadcasts; Divya chooses next step", "Nurse Station · Mobile · Kiosk"),
        ],
        "Decision Guardrail: 1-Tap Delay Broadcast & Calm Family Recovery Loop",
        [
            ("Choice 1 · Switch Doctor", "Verified Peer Option", "Shows eligible same-specialty doctor saving ~20 min—only if Divya approves.", C_TEAL, C_TEAL_BG),
            ("Choice 2 · Reschedule", "Another Time / Day", "Rebooks comfortably without losing Raghavan's pre-loaded triage vitals.", C_BLUE, C_BLUE_L),
            ("Choice 3 · Wait + Kiosk", "Honest Live Range (p50/p80)", "Lobby kiosk shows generic apology notice; Divya tracks updated wait range calmly.", C_AMBER, C_AMBER_L),
        ],
        "Deterministic Clinical Rules (Zero AI Diagnosis) · FHIR Observation · Quantile Wait Estimator (p50/p80) · WebSocket · Lobby Kiosk",
        "Appendix A3: Stage 3 Triage & Safety Agent highlighting deterministic vitals rules and the Nurse Station doctor-delay recovery loop."
    )

    # A4: Stage 4 Doctor Cabin, On-Prem MedGemma & Async Lab Agent
    add_agent_slide(
        21, "A4", "Stage 4 · Doctor & Lab", "Paper Pad OCR, On-Prem MedGemma & Async Lab Agent", "#agent/6",
        [
            ("agent", "15-Sec Brief & OCR", "3-line summary + handwritten pad digitization", "Gemini 4 Pro/Vision · Pydantic"),
            ("model", "Stock & Safety Check", "RxNorm stock swap + private dosage/allergy check", "RxNorm · MedGemma (vLLM)"),
            ("dec",   "Stock Out / Lab Pos?", "In-room generic swap · IDSP + async update", "HL7/FHIR LIS · Pincode rule"),
            ("human", "Dr. Arvind Sign-Off", "Mandatory 1-tap HPR approval (every action)", "OAuth2 · HPR ID · Audit Log"),
        ],
        "Decision Guardrails: Privacy-First Clinical Safety & Async Lab Loop",
        [
            ("In-Room Stock Swap", "RxNorm Generic Match", "Vertin out of stock caught inside Cabin 04 → 1-tap swap to Betahistine before patient leaves.", C_TEAL, C_TEAL_BG),
            ("On-Prem MedGemma", "Zero Data Leaves Hospital", "Runs locally via vLLM using Beers Criteria; flags dosage/allergy risks—100% doctor's call.", C_INDIGO, C_INDIGO_L),
            ("Async Lab & IDSP", "Remote Update OR Admit", "Positive HL7/FHIR result drafts anonymous IDSP pincode report; doctor updates meds remotely or admits.", C_AMBER, C_AMBER_L),
        ],
        "LangGraph · Gemini 4 Pro & Vision · Pydantic · RxNorm API · MedGemma On-Prem (vLLM) · HL7 v2 / FHIR R4 LIS · IDSP · FastAPI · WhatsApp API",
        "Appendix A4: Stage 4 Doctor & Lab Agent showing Gemini Vision + Pydantic OCR, RxNorm stock check, on-prem MedGemma privacy, and mandatory doctor sign-off."
    )

    # A5: Stage 5 Pharmacy Choice & Day-3 Follow-Up Agent
    add_agent_slide(
        22, "A5", "Stage 5 · Pharmacy & Home", "Patient-Choice Pharmacy & Day-3 Follow-Up Agent", "#agent/8",
        [
            ("rule",  "Signed Rx Received", "Stock check & Counter P-14 queue sync", "Pharmacy API · Redis Streams"),
            ("dec",   "Pick Up or Outside?", "Divya chooses freely (synced both screens)", "Shared patient-choice flag"),
            ("agent", "Care Plan & Day-3", "Local-language App + WhatsApp check-in", "Gemini 4 Flash · WhatsApp API"),
            ("human", "Pharmacist / Nurse", "Prepares bag · Nurse reviews 'Worse' reply", "Pharmacist & Nurse Desks"),
        ],
        "Decision Guardrails: Zero Lock-In Pharmacy Choice & Day-3 Escalation",
        [
            ("Pick Up Here", "Counter P-14 Pre-Pack", "Pharmacist prepares bag while Raghavan stays seated; optional UPI payment → same care plan.", C_TEAL, C_TEAL_BG),
            ("Buy Outside", "Zero Hospital Charge", "Hides hospital payment; Divya keeps signed prescription, care plan, and follow-up unchanged.", C_BLUE, C_BLUE_L),
            ("Day-3 Check-In", "Better / Same / Worse", "Better → logged · Same → Day-5 check-in · Worse → routed to Follow-Up Nurse Desk for review.", C_AMBER, C_AMBER_L),
        ],
        "Pharmacy API · Redis Streams · WhatsApp Cloud API · Gemini 4 Flash (Local-Language Care Plan) · Deterministic Escalation Rules · Pilot Validation",
        "Appendix A5: Stage 5 Pharmacy & Follow-Up Agent showing patient choice (Pick up vs Buy outside) and Day-3 nurse escalation."
    )

    # =========================================================================
    # SLIDE 23: APPENDIX A6 — K-MEANS (k=3) & PROCESS MINING ANALYTICS PROOF
    # =========================================================================
    s = prs.slides.add_slide(blank)
    set_bg(s)
    add_header(s, "Appendix A6", "Quantitative Proof · K-Means (k = 3) & Process Mining (n = 1,000 Visits)", C_TEAL_L, C_TEAL)
    add_title_two_tone(s, 0.6, 0.74, 12.1, 0.62, "24.8% High-Friction Senior visits drive 67% non-clinical cabin drag.", "", accent=C_TEAL, size=23)

    chart_path = os.path.join(IMG_DIR, "stage4_kmeans_chart.jpg")
    add_rect(s, 0.6, 1.44, 12.133, 4.72, fill=C_WHITE, line=C_LINE, line_pt=1.1, radius=True)
    if os.path.exists(chart_path):
        with Image.open(chart_path) as im:
            iw, ih = im.size
        ratio = iw / ih
        max_w, max_h = 11.85, 4.50
        if ratio > max_w / max_h:
            pw, ph = max_w, max_w / ratio
        else:
            ph, pw = max_h, max_h * ratio
        s.shapes.add_picture(chart_path, Inches(0.6 + (12.133 - pw) / 2), Inches(1.44 + (4.72 - ph) / 2), width=Inches(pw), height=Inches(ph))

    add_rect(s, 0.6, 6.26, 12.133, 0.56, fill=C_TEAL_BG, line=C_TEAL_L, line_pt=1.0, radius=True)
    add_tb(s, 0.82, 6.34, 11.7, 0.38,
           "📊  Quick Follow-up: 33.4% (5.8m)   ·   Standard Consult: 41.8% (10.4m)   ·   High-Friction Senior/Complex: 24.8% (14.5m, 75% senior)   →   Target saves 3.7m/visit (~30.6 hrs/day at 500 OPD/day).",
           size=9.5, bold=True, color=C_TEAL, align=PP_ALIGN.CENTER)
    add_footer(s, "Reproducible Python script included: stage4_opd_kmeans_analysis.py (scikit-learn StandardScaler + KMeans k=3, random_state=42).", 23, TOTAL)
    add_notes(s, "Appendix A6: K-Means (k=3) & Process Mining visual proof on n=1,000 Indian OPD visits from stage4_opd_kmeans_analysis.py.")

    prs.save(OUT_PATH)
    print(f"Successfully generated {OUT_PATH} ({len(prs.slides)} slides)")


if __name__ == "__main__":
    build_deck()
