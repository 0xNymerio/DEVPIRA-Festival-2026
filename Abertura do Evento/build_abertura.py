"""Gera DEVPIRA2026-Abertura.pptx (16:9) no padrão visual do Guia do Palestrante."""
from pathlib import Path
from PIL import Image, ImageOps
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.dml import MSO_LINE

HERE = Path(__file__).parent
A = HERE / "assets"

BG = RGBColor(0x0A, 0x0A, 0x0A)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
GREY = RGBColor(0x9A, 0x9A, 0x9A)
SOFT = RGBColor(0xCC, 0xCC, 0xCC)
CARD = RGBColor(0x17, 0x17, 0x17)
ORANGE = RGBColor(0xD9, 0x5F, 0x36)
BLUE = RGBColor(0x6A, 0x9F, 0xD0)
YELLOW = RGBColor(0xF5, 0xC1, 0x28)
GREEN = RGBColor(0x85, 0xB5, 0x47)
ACCENTS = [ORANGE, BLUE, YELLOW, GREEN]

H = "Oswald"
MONO = "JetBrains Mono"
BODY = "Archivo"

# O arquivo "DEVPIRA10Branco.png" é preto sobre fundo branco. Converte em linhas brancas com alpha.
logo10 = A / "devpira10-branco-alpha.png"
if not logo10.exists():
    g = Image.open(A / "devpira10-branco.png").convert("L")
    out = Image.new("RGBA", g.size, (255, 255, 255, 0))
    out.putalpha(ImageOps.invert(g))
    out.save(logo10)

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
SW, SH = prs.slide_width, prs.slide_height
BLANK = prs.slide_layouts[6]


def new_slide():
    s = prs.slides.add_slide(BLANK)
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = BG
    return s


def text(slide, x, y, w, h, runs, size, font, color=WHITE, bold=False,
         align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, spacing=None):
    """runs: str ou lista de (texto, cor)."""
    tb = slide.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = anchor
    p = tf.paragraphs[0]
    p.alignment = align
    if spacing:
        p.line_spacing = spacing
    if isinstance(runs, str):
        runs = [(runs, color)]
    for t, c in runs:
        r = p.add_run()
        r.text = t
        r.font.size = Pt(size)
        r.font.name = font
        r.font.bold = bold
        r.font.color.rgb = c
    return tb


def header(slide, cmd, title):
    text(slide, Inches(0.7), Inches(0.55), Inches(10), Inches(0.35), cmd, 14, MONO, GREEN)
    text(slide, Inches(0.7), Inches(0.95), Inches(10.5), Inches(1.0), title, 44, H, WHITE, bold=True)
    slide.shapes.add_picture(str(A / "devpira-wordmark.png"), Inches(10.9), Inches(0.4), height=Inches(0.95))


def tagline(slide, x, y, size=13):
    parts = []
    for i, (t, c) in enumerate(zip(["DESIGN", "TECH", "AGILIDADE", "PESSOAS"], ACCENTS)):
        if i:
            parts.append(("   •   ", WHITE))
        parts.append((t, c))
    text(slide, x, y, Inches(8), Inches(0.4), parts, size, MONO, bold=True)


def placeholder(slide, label):
    box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.7), Inches(2.3), Inches(11.93), Inches(4.4))
    box.adjustments[0] = 0.03
    box.fill.background()
    box.line.color.rgb = RGBColor(0x55, 0x55, 0x55)
    box.line.width = Pt(1.5)
    box.line.dash_style = MSO_LINE.DASH
    tf = box.text_frame
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    r = p.add_run()
    r.text = label
    r.font.size = Pt(18)
    r.font.name = MONO
    r.font.color.rgb = GREY


def card(slide, x, y, w, h, kicker, title, body, accent):
    c = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x, y, w, h)
    c.adjustments[0] = 0.05
    c.fill.solid()
    c.fill.fore_color.rgb = CARD
    c.line.fill.background()
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x + Inches(0.3), y + Inches(0.3), Inches(0.5), Inches(0.06))
    bar.fill.solid(); bar.fill.fore_color.rgb = accent; bar.line.fill.background()
    text(slide, x + Inches(0.3), y + Inches(0.5), w - Inches(0.6), Inches(0.3), kicker, 12, MONO, accent, bold=True)
    text(slide, x + Inches(0.3), y + Inches(0.9), w - Inches(0.6), Inches(0.7), title, 22, H, WHITE, bold=True)
    text(slide, x + Inches(0.3), y + Inches(2.1), w - Inches(0.6), h - Inches(2.3), body, 15, BODY, SOFT, spacing=1.15)


def notes(slide, t):
    slide.notes_slide.notes_text_frame.text = t


# 1. CAPA ---------------------------------------------------------------
s = new_slide()
gh = Inches(6.4)
s.shapes.add_picture(str(A / "git-graph.png"), Inches(10.3), Inches(0.95), width=int(gh * 215 / 510), height=gh)

text(s, Inches(0.75), Inches(2.55), Inches(9), Inches(0.35),
     '~/devpira $ git checkout -b "festival-2026"', 15, MONO, GREEN)
text(s, Inches(0.75), Inches(3.0), Inches(9.8), Inches(1.0), "DEVPIRA FESTIVAL 2026", 44, H, WHITE, bold=True)
text(s, Inches(0.75), Inches(4.2), Inches(9), Inches(0.6), "EDIÇÃO 10 ANOS", 28, H, WHITE, bold=True)
tagline(s, Inches(0.75), Inches(5.2))
text(s, Inches(0.75), Inches(6.7), Inches(8), Inches(0.3),
     "Sábado, 5 de dezembro de 2026  •  Faculdade Anhanguera de Piracicaba", 12, MONO, GREY)
s.shapes.add_picture(str(A / "devpira-wordmark.png"), Inches(11.2), Inches(0.35), height=Inches(0.8))
notes(s, "Slide de espera: fica aberto até o início da abertura.")

# 2. FESTIVAL 10 ANOS -----------------------------------------------------
s = new_slide()
text(s, Inches(0.7), Inches(0.55), Inches(8), Inches(0.35), "$ git tag v10", 14, MONO, GREEN)
s.shapes.add_picture(str(logo10), Inches(7.4), Inches(0.9), height=Inches(5.7))
text(s, Inches(0.7), Inches(1.9), Inches(6.5), Inches(1.6), "10 ANOS", 66, H, WHITE, bold=True)
text(s, Inches(0.7), Inches(3.5), Inches(6.5), Inches(0.9), "DEVPIRA FESTIVAL", 32, H, WHITE, bold=True)
text(s, Inches(0.7), Inches(4.5), Inches(6.2), Inches(0.9),
     "Uma década conectando pessoas e tecnologia em Piracicaba.", 18, BODY, SOFT, spacing=1.15)
tagline(s, Inches(0.7), Inches(5.7))
notes(s, "Texto de apoio é sugestão. Ajustar conforme a fala.")

# 3. ANHANGUERA ----------------------------------------------------------
s = new_slide()
header(s, "$ git remote -v", "ONDE ESTAMOS")
lw = Inches(4.2)
s.shapes.add_picture(str(A / "anhanguera.png"), (SW - lw) // 2, Inches(2.9), width=lw, height=int(lw * 725 / 1084))
notes(s, "Agradecer a Anhanguera por receber o evento.")

# 4-6. LOGOS ---------------------------------------------------------------
import io


def logo_grid(slide, rows, x0=Inches(0.7), y0=Inches(2.3), w=Inches(11.93), h=Inches(4.5), max_h=Inches(1.25), max_w=Inches(3.0)):
    """rows: lista de listas de arquivos em assets/. Cada linha é centralizada."""
    rh = h // len(rows)
    for ri, row in enumerate(rows):
        cw = w // len(row)
        for ci, name in enumerate(row):
            im = Image.open(A / name).convert("RGBA")
            im = im.crop(im.getchannel("A").getbbox())
            ratio = im.width / im.height
            bw, bh = min(max_w, int(cw * 0.8)), min(max_h, int(rh * 0.8))
            pw, ph = (bw, int(bw / ratio)) if bw / ratio <= bh else (int(bh * ratio), bh)
            buf = io.BytesIO(); im.save(buf, "PNG"); buf.seek(0)
            cx = x0 + ci * cw + (cw - pw) // 2
            cy = y0 + ri * rh + (rh - ph) // 2
            slide.shapes.add_picture(buf, cx, cy, width=pw, height=ph)


for cmd, title, rows, note, big in [
    ("$ git log --institutions", "INSTITUIÇÕES APOIADORAS",
     [["Parque-Tecnologico-Piracicaba.png", "PECEGE.png"],
      ["Fabrica-de-Inovacao-Limeira.png", "PiN-Piracicaba.png"]],
     "Parque Tecnológico, PECEGE, Fábrica de Inovação, PiN.", True),
    ("$ git log --sponsors", "PATROCINADORES",
     [["QI-patrocinio.png", "ACBr.png"]],
     "Quati Tecnologia e ACBr.", True),
    ("$ git log --communities", "COMUNIDADES",
     [["AWS-User-Group-Campinas.png", "AWS-User-Group-Piracicaba.png", "Agile-Brazil.png", "Agile-Campinas.png", "Caipira-Agil.png"],
      ["DOUG.png", "Dev-Month-Canal-NET.png", "Azure-na-Pratica.png", "DevItape.png", "DevLimeira.png"],
      ["DevRioClaro.png", "GDG-Campinas.png", "Grafana.png", "VemSerDev.png"]],
     "14 comunidades.", False),
]:
    s = new_slide()
    header(s, cmd, title)
    logo_grid(s, rows, max_h=Inches(2.0 if big else 1.25), max_w=Inches(4.2 if big else 3.0), h=Inches(4.5))
    notes(s, note)
# 7-8. ITALO e CDX (imagens prontas, tela cheia) -----------------------------
for img in ("slide-italo.png", "slide-cdx27.png"):
    s = new_slide()
    s.shapes.add_picture(str(A / img), 0, 0, width=SW, height=SH)

# 8b. LOJA PARCEIRA (Red Bridge) -------------------------------------------------
s = new_slide()
header(s, "$ git log --partners", "LOJA PARCEIRA")
lh = Inches(4.6)
s.shapes.add_picture(str(A / "red-bridge.png"), Inches(1.6), Inches(2.3), height=lh, width=int(lh * 823 / 1400))
RX = Inches(6.2)
text(s, RX, Inches(3.0), Inches(6.5), Inches(0.3), "PRESENÇA CONFIRMADA", 14, MONO, ORANGE, bold=True)
text(s, RX, Inches(3.45), Inches(6.5), Inches(1.0), "Red Bridge", 54, H, WHITE, bold=True)
text(s, RX, Inches(4.35), Inches(6.5), Inches(0.5), "Card Store", 24, H, SOFT)
text(s, RX, Inches(5.1), Inches(6.5), Inches(0.9), "Loja parceira presente no evento.", 20, BODY, WHITE, spacing=1.15)
notes(s, "Red Bridge Card Store: loja parceira presente no evento.")
# 9. ALMOÇO --------------------------------------------------------------------
s = new_slide()
header(s, "$ git fetch --food-options", "ALMOÇO")
fw, fh = Inches(4.75), Inches(5.2)
fl = s.shapes.add_picture(str(A / "brasa-e-prosa.jpg"), Inches(0.7), Inches(1.95), height=fh)
RX = Inches(6.1)
text(s, RX, Inches(2.0), Inches(6.5), Inches(0.3), "DESTAQUE // EM FRENTE À FACULDADE", 13, MONO, ORANGE, bold=True)
text(s, RX, Inches(2.4), Inches(6.5), Inches(0.9), "Brasa e Prosa", 44, H, WHITE, bold=True)
text(s, RX, Inches(3.25), Inches(6.5), Inches(0.4), "Restaurante & Espetaria", 18, BODY, SOFT)
for k, line in enumerate(["Preparado para receber todo mundo",
                          "Almoço especial: R$ 20,00 por prato",
                          "Rua Santa Catarina, 986"]):
    text(s, RX, Inches(3.85) + k * Inches(0.42), Inches(6.5), Inches(0.4),
         [("› ", YELLOW), (line, WHITE)], 18, BODY, WHITE)
text(s, RX, Inches(5.25), Inches(6.5), Inches(0.3), "OUTRAS OPÇÕES NA REGIÃO", 13, MONO, BLUE, bold=True)
chips = [("Cantina", "na Anhanguera", ORANGE),
         ("Outros Restaurantes", "aqui na frente mesmo", BLUE),
         ("McDonald's e mercado", "próximos ao local", GREEN)]
cw2, g2 = Inches(2.05), Inches(0.15)
for k, (t1, t2, acc) in enumerate(chips):
    x = RX + k * (cw2 + g2)
    c = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x, Inches(5.65), cw2, Inches(1.05))
    c.adjustments[0] = 0.1
    c.fill.solid(); c.fill.fore_color.rgb = CARD; c.line.fill.background()
    b = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, Inches(5.85), Inches(0.07), Inches(0.65))
    b.fill.solid(); b.fill.fore_color.rgb = acc; b.line.fill.background()
    text(s, x + Inches(0.25), Inches(5.8), cw2 - Inches(0.35), Inches(0.5), t1, 14, H, WHITE, bold=True, spacing=1.0)
    text(s, x + Inches(0.25), Inches(6.3), cw2 - Inches(0.35), Inches(0.3), t2, 11, BODY, GREY)
text(s, RX, Inches(6.9), Inches(6.5), Inches(0.3), "Horário do almoço: 11:50 às 13:30", 13, MONO, YELLOW, bold=True)
notes(s, "Destaque: Brasa e Prosa, em frente à Anhanguera, preparado para receber todos. Horário a definir.")
# 10. TRILHAS ---------------------------------------------------------------------
s = new_slide()
header(s, "$ git branch --list", "TRILHAS")
SALAS = [" Aqui no auditório"] + [" Bloco C"] * 6
trilhas = ["Inteligência Artificial", "IA Agêntica", "Agilidade & Fluxo", "Produto & Valor",
           "Arquitetura & Infra", "Carreira, Web & Fundamentos", "Workshops"]
cw, ch, gap = Inches(3.75), Inches(1.55), Inches(0.34)
for i, t in enumerate(trilhas):
    x = Inches(0.7) + (i % 3) * (cw + gap)
    y = Inches(2.25) + (i // 3) * (ch + Inches(0.3))
    c = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x, y, cw, ch)
    c.adjustments[0] = 0.08
    c.fill.solid(); c.fill.fore_color.rgb = CARD; c.line.fill.background()
    acc = ACCENTS[i % 4]
    bar = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, y + Inches(0.25), Inches(0.09), ch - Inches(0.5))
    bar.fill.solid(); bar.fill.fore_color.rgb = acc; bar.line.fill.background()
    text(s, x + Inches(0.35), y + Inches(0.28), cw - Inches(0.6), Inches(0.3), f"{i + 1:02d} //{SALAS[i]}", 12, MONO, acc, bold=True)
    text(s, x + Inches(0.35), y + Inches(0.65), cw - Inches(0.6), Inches(0.8), t, 22, H, WHITE, bold=True, spacing=1.0)
notes(s, "Salas e horários por trilha: a definir.")

# 11. BOM EVENTO ----------------------------------------------------------------------
s = new_slide()
s.shapes.add_picture(str(A / "devpira-wordmark.png"), Inches(11.2), Inches(0.35), height=Inches(0.8))
text(s, Inches(0.75), Inches(2.4), Inches(11), Inches(0.35), "~/devpira $ git merge --no-ff devpira-10-anos", 15, MONO, GREEN)
text(s, Inches(0.75), Inches(2.9), Inches(11.5), Inches(1.6), "BOM EVENTO!", 80, H, WHITE, bold=True)
text(s, Inches(0.75), Inches(4.5), Inches(11), Inches(0.6), "DEVPIRA FESTIVAL 2026  •  EDIÇÃO 10 ANOS", 24, H, WHITE, bold=True)
tagline(s, Inches(0.75), Inches(5.3))

out = HERE / "DEVPIRA2026-Abertura.pptx"
prs.save(out)
print("salvo:", out)
