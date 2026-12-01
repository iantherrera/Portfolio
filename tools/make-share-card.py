"""Rebuild public/images/share-card.jpg.

The card exists because summary_large_image crops to about 1.91:1, and the
headshot is square — a shared link was cutting into a face. It is assembled from
the same parts as the site so the two read as one thing: the ground colour, the
32px blueprint grid, the accent, and the portrait with its hairline.

Run from the repository root with Pillow installed:

    python tools/make-share-card.py

Regenerate it whenever the headshot, the role or the headline changes.
"""
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEADSHOT = os.path.join(ROOT, 'public', 'images', 'headshot.jpg')
OUT = os.path.join(ROOT, 'public', 'images', 'share-card.jpg')

W, H = 1200, 630                      # 1.905:1, what the platforms crop to
MARGIN = 70
PORTRAIT = 430

# src/assets/base.css, so the card cannot drift from the site's palette
BG = (11, 26, 43)                     # --bg
ACCENT = (79, 195, 247)               # --accent
TEXT = (220, 233, 245)                # --text
DIM = (127, 160, 190)                 # --text-dim
HAIRLINE = (43, 82, 120)              # --line-strong
GRID_ALPHA = 20                       # --grid is .08 on screen; a little more reads at card size

NAME = 'Ian Herrera'
ROLE = 'FULL-STACK SOFTWARE ENGINEER'
HEADLINE = ('Resilient web applications', 'that stay correct under load')

FONT_DIRS = (
    'C:/Windows/Fonts/',
    '/System/Library/Fonts/Supplemental/',
    '/Library/Fonts/',
    '/usr/share/fonts/truetype/',
)


def font(candidates, size):
    for directory in FONT_DIRS:
        for name in candidates:
            try:
                return ImageFont.truetype(directory + name, size)
            except OSError:
                continue

    # Pillow's default is a 10px bitmap face. Falling back to it would emit a
    # card with unreadable type and no error at all, so stop and say why.
    raise SystemExit(
        'None of these fonts were found: %s.\n'
        'Searched: %s\n'
        'Install one, or edit the candidate list at the top of this script.'
        % (', '.join(candidates), ', '.join(FONT_DIRS))
    )


card = Image.new('RGB', (W, H), BG)

# Blueprint grid, drawn on its own layer so the alpha is the site's, not a blend
grid = Image.new('RGBA', (W, H), (0, 0, 0, 0))
pen = ImageDraw.Draw(grid)
for x in range(0, W, 32):
    pen.line([(x, 0), (x, H)], fill=(*ACCENT, GRID_ALPHA))
for y in range(0, H, 32):
    pen.line([(0, y), (W, y)], fill=(*ACCENT, GRID_ALPHA))
card = Image.alpha_composite(card.convert('RGBA'), grid).convert('RGB')

draw = ImageDraw.Draw(card)

portrait = Image.open(HEADSHOT).convert('RGB').resize((PORTRAIT, PORTRAIT), Image.LANCZOS)
px, py = W - PORTRAIT - MARGIN, (H - PORTRAIT) // 2
card.paste(portrait, (px, py))
draw.rectangle([px, py, px + PORTRAIT - 1, py + PORTRAIT - 1], outline=HAIRLINE, width=1)

name_font = font(['calibrib.ttf', 'segoeuib.ttf'], 76)
line_font = font(['calibri.ttf', 'segoeui.ttf'], 33)

draw.text((MARGIN, 212), NAME, font=name_font, fill=TEXT)

# The role is letter-spaced, which Pillow has no notion of, so it is drawn a
# character at a time — and measured, because an unmeasured tracked line ran
# under the portrait and cut "ENGINEER" in half the first time.
COLUMN = px - 40 - MARGIN


def tracked_width(text, fnt, tracking):
    return sum(draw.textlength(ch, font=fnt) for ch in text) + tracking * (len(text) - 1)


role_font, tracking = None, 0
for size in (27, 25, 23, 21):
    role_font = font(['consola.ttf', 'cour.ttf'], size)
    fitted = next((t for t in (8, 6, 4, 2, 0)
                   if tracked_width(ROLE, role_font, t) <= COLUMN), None)
    if fitted is not None:
        tracking = fitted
        break

assert tracked_width(ROLE, role_font, tracking) <= COLUMN, 'role line overruns the portrait'

cursor = MARGIN
for ch in ROLE:
    draw.text((cursor, 310), ch, font=role_font, fill=ACCENT)
    cursor += draw.textlength(ch, font=role_font) + tracking

draw.line([(MARGIN, 372), (MARGIN + 92, 372)], fill=ACCENT, width=3)
draw.text((MARGIN, 404), HEADLINE[0], font=line_font, fill=DIM)
draw.text((MARGIN, 446), HEADLINE[1], font=line_font, fill=DIM)

card.save(OUT, 'JPEG', quality=88, optimize=True, progressive=True)
print('wrote %s — %dx%d, %d KB' % (OUT, W, H, os.path.getsize(OUT) / 1024))
