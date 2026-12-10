"""Makes the Tome of War's own bookmark flags, for sections the game has none for.

The Tome of Knowledge's flags (cut from EA_Tome01_d5.dds; see
public/images/tome/README.md) each carry a silver emblem on dyed cloth. This
paints out the emblem of one of them, kept here in scripts/data/tome, and
draws a new one in the same manner: a silver band with a channel sunk along
its middle, round a shape that leaves the cloth showing inside. It writes the
flag and its hover state (public/images/tome/bookmark-<name>.png, -hover.png)
and the section's small emblem for the foot of the page (emblem-<name>.png),
as the game's MiniSection icons are drawn.

The shapes come from game art: the keep from the map icons in
public/images/maps/icons/map, the swords from the 128px sword party marker
in ART.MYP (art/textures/effects/vfx_ui_partymarkers_sword.dds), and the
skull from Wrath of Heroes' scenario team icons (team_3_grayscale in
eatemplate_scenarioswindowskin/textures/scenarioswindowskin_icons_dxt5.dds,
in the Wrath of Heroes client's INTERFACE.MYP), and the group of three from
the menu bar's selected Grouping button (Grouping-Button-Selected in
ea_menubarwindow/textures/ea_menu01_d5.dds, at 262,142, 73×71), all kept
here as PNG. The War glyph is read from a vector drawing of it,
war-glyph.svg, from thewarcamp.com
(https://thewarcamp.com/wp-content/uploads/2024/05/skull-logo.svg).

Usage: python scripts/tome_bookmarks.py
Needs Pillow and NumPy.
"""

import re
from collections.abc import Callable
from dataclasses import dataclass
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
TOME = ROOT / 'public/images/tome'
ICONS = ROOT / 'public/images/maps/icons/map'
# The game's flags the new ones are made from, and other game art, as PNG.
SOURCES = ROOT / 'scripts/data/tome'

# Drawn this many times larger, then scaled down, for smooth edges.
SCALE = 4
# The game's hover flags are the same art, this much brighter.
HOVER_GAIN = 1.34
# Where the game's emblems sit on an 86×65 flag.
EMBLEM_BOX = (28, 6, 74, 51)


@dataclass
class Emblem:
    name: str
    # The icon the shape is taken from: a map icon, one in SOURCES, or a
    # drawing made here when the game has none that reads at this size.
    icon: str | Callable[[], Image.Image | list[Image.Image]]
    # The game flag whose cloth it goes on.
    cloth: str
    # Brightens and tints the cloth, for a colour no game flag has.
    tint: tuple[float, float, float] | None = None
    # How opaque the icon's pixels must be to make its outline, which
    # leaves out the glow some icons have.
    min_alpha: float = 0.5
    # Marks darker than this are drawn in silver inside the emblem, as the
    # game draws the Bestiary beast's eyes: a skull's eyes and nose.
    marks: float | None = None
    # How much of the marks' fine detail is rounded off; less keeps a small
    # mark, such as a skull's nose.
    mark_smooth: float = 1.6
    # Rounds off the outline's small notches; less keeps a thin pole.
    smooth: float = 1.0
    # Keeps the icon's own holes, such as the War glyph's, with the silver
    # band running round them.
    holes: bool = False
    # Grows or shrinks the emblem within the game's emblem box.
    fit: float = 1.0
    # Narrows the silver band, for a shape too fine for the usual width.
    band: float = 1.0
    # A shape drawn from vectors needs no rounding of pixel steps, which
    # would wear away its finest strokes.
    sharp: bool = False
    # Draws the small emblem in solid silver, a little larger and its
    # strokes a little thicker, for a shape too fine for a band at 25px.
    mini_solid: bool = False


def skull() -> Image.Image:
    """Wrath of Heroes' skull team icon, with the gaps between its teeth cut
    up into the jaw's lower edge so the band runs round each tooth. Its own
    are only fine lines, lost at a flag's size."""
    icon = Image.open(SOURCES / 'woh_team_3_grayscale.png').convert('RGBA')
    k = 4
    image = icon.resize((icon.width * k, icon.height * k), Image.LANCZOS)
    alpha = Image.new('L', image.size)
    alpha.paste(image.getchannel('A').point(lambda v: 255 if v > 127 else 0))
    draw = ImageDraw.Draw(alpha)
    # Between the teeth, which hang from x = 21 to 40 down to y = 62.
    for x in (26.5, 31, 35.5):
        draw.polygon([((x - 1.6) * k, 63 * k), ((x + 1.6) * k, 63 * k), ((x + 0.6) * k, 53 * k), ((x - 0.6) * k, 53 * k)], fill=0)
    image.putalpha(alpha)
    return image


def swords() -> list[Image.Image]:
    """Two of the game's sword party markers (vfx_ui_partymarkers_sword),
    crossed, points up: one behind the other, each with its own band."""
    sword = ImageOps.flip(Image.open(SOURCES / 'vfx_ui_partymarkers_sword.png').convert('RGBA'))
    canvas = Image.new('RGBA', (200, 200))
    canvas.alpha_composite(sword, (36, 36))
    return [canvas.rotate(-38, Image.BICUBIC), canvas.rotate(38, Image.BICUBIC)]


def group() -> list[Image.Image]:
    """The three figures of the menu bar's selected Grouping button, each
    head and body with its own band: the two at the sides behind the one in
    the middle."""
    icon = Image.open(SOURCES / 'ea_menu01_grouping_button_selected.png').convert('RGBA')
    alpha = np.asarray(icon.getchannel('A')) >= 128
    # Each figure stands apart from the others, but for its soft glow.
    label = np.zeros(alpha.shape, dtype=int)
    figures: list[tuple[int, int]] = []
    for y, x in zip(*np.nonzero(alpha)):
        if label[y, x]:
            continue
        figures.append((x, len(figures) + 1))
        label[y, x] = len(figures)
        todo = [(y, x)]
        while todo:
            cy, cx = todo.pop()
            for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                if 0 <= ny < alpha.shape[0] and 0 <= nx < alpha.shape[1] and alpha[ny, nx] and not label[ny, nx]:
                    label[ny, nx] = len(figures)
                    todo.append((ny, nx))
    sizes = {n: (label == n).sum() for _, n in figures}
    # The three largest, by where they stand: left, middle, right.
    three = sorted(sorted(figures, key=lambda f: -sizes[f[1]])[:3])
    left, middle, right = (label == n for _, n in three)
    layers = []
    for figure in (left, right, middle):
        # The head sits on the shoulders, where the figure widens most
        # sharply.
        rows = np.nonzero(figure.any(axis=1))[0]
        widths = figure[rows].sum(axis=1)
        neck = int(rows[np.argmax(np.diff(widths)) + 1])
        head, body = figure.copy(), figure.copy()
        head[neck:] = False
        body[:neck] = False
        for part in (head, body):
            layer = icon.copy()
            layer.putalpha(Image.fromarray(np.where(part, 255, 0).astype(np.uint8)))
            layers.append(layer)
    return layers


def svg_outlines(d: str) -> list[list[tuple[float, float]]]:
    """The closed outlines an SVG path draws, its curves cut into short
    lines. Reads the commands the War glyph uses: M, L, H, V, C, S, Q, Z."""
    tokens = re.findall(r'[MmLlHhVvCcSsQqZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?', d)
    at = 0
    cmd = 'M'
    x = y = start_x = start_y = 0.0
    control: tuple[float, float] | None = None
    outlines: list[list[tuple[float, float]]] = []
    current: list[tuple[float, float]] = []

    def num() -> float:
        nonlocal at
        at += 1
        return float(tokens[at - 1])

    def curve(p0, p1, p2, p3, steps: int = 12) -> list[tuple[float, float]]:
        return [
            tuple(
                (1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t**3 * p3[i]
                for i in (0, 1)
            )
            for t in (k / steps for k in range(1, steps + 1))
        ]

    while at < len(tokens):
        if tokens[at].isalpha():
            cmd = tokens[at]
            at += 1
            if cmd in 'Zz':
                if current:
                    outlines.append(current)
                current, (x, y), control = [], (start_x, start_y), None
                continue
        ox, oy = (x, y) if cmd.islower() else (0.0, 0.0)
        kind = cmd.upper()
        if kind == 'M':
            if current:
                outlines.append(current)
            x, y = ox + num(), oy + num()
            start_x, start_y, current, control = x, y, [(x, y)], None
            # Further pairs after a move are lines.
            cmd = 'l' if cmd.islower() else 'L'
        elif kind == 'L':
            x, y = ox + num(), oy + num()
            current.append((x, y))
            control = None
        elif kind == 'H':
            x = ox + num()
            current.append((x, y))
            control = None
        elif kind == 'V':
            y = oy + num()
            current.append((x, y))
            control = None
        elif kind in 'CS':
            if kind == 'C':
                first = (ox + num(), oy + num())
            else:
                first = (2 * x - control[0], 2 * y - control[1]) if control else (x, y)
            second = (ox + num(), oy + num())
            end = (ox + num(), oy + num())
            current += curve((x, y), first, second, end)
            control, (x, y) = second, end
        elif kind == 'Q':
            q = (ox + num(), oy + num())
            end = (ox + num(), oy + num())
            first = (x + 2 / 3 * (q[0] - x), y + 2 / 3 * (q[1] - y))
            second = (end[0] + 2 / 3 * (q[0] - end[0]), end[1] + 2 / 3 * (q[1] - end[1]))
            current += curve((x, y), first, second, end)
            control, (x, y) = None, end
    if current:
        outlines.append(current)
    return outlines


def war_glyph() -> Image.Image:
    """The Warhammer Online War glyph, from thewarcamp.com's vector
    drawing of it (war-glyph.svg), filled as SVG fills it."""
    svg = (SOURCES / 'war-glyph.svg').read_text(encoding='utf-8')
    box = [float(v) for v in re.search(r'viewBox="([^"]+)"', svg).group(1).split()]
    k = 8
    size = round(box[2] * k), round(box[3] * k)
    drawn = Image.new('1', size)
    for d in re.findall(r'\sd="([^"]+)"', svg):
        # Within a path, an outline inside another cuts a hole in it.
        path = Image.new('1', size)
        for outline in svg_outlines(d):
            part = Image.new('1', size)
            ImageDraw.Draw(part).polygon([((px - box[0]) * k, (py - box[1]) * k) for px, py in outline], fill=1)
            path = ImageChops.logical_xor(path, part)
        drawn = ImageChops.logical_or(drawn, path)
    image = Image.new('RGBA', size, (255, 255, 255, 0))
    image.putalpha(drawn.convert('L'))
    return image


EMBLEMS = [
    Emblem('keep', 'Keep-Grayed', 'chapters', tint=(1.08, 0.6, 0.38), min_alpha=0.9),
    Emblem('swords', swords, 'armory', tint=(3.1, 2.85, 2.45), min_alpha=0.9, smooth=0.5),
    Emblem('skull', skull, 'quests', smooth=0.3, marks=0.3, mark_smooth=0.6),
    Emblem('group', group, 'armory', smooth=0.5),
    Emblem('glyph', war_glyph, 'rewards', smooth=0, holes=True, band=0.72, sharp=True, mini_solid=True),
]


def to_float(image: Image.Image) -> np.ndarray:
    return np.asarray(image.convert('RGBA'), dtype=np.float64) / 255


def to_image(array: np.ndarray) -> Image.Image:
    return Image.fromarray((np.clip(array, 0, 1) * 255).round().astype(np.uint8))


def grow(mask: np.ndarray, radius: int) -> np.ndarray:
    """Dilates (radius > 0) or erodes (radius < 0) a 0–1 mask."""
    if radius == 0:
        return mask
    size = 2 * abs(radius) + 1
    filt = ImageFilter.MaxFilter(size) if radius > 0 else ImageFilter.MinFilter(size)
    image = Image.fromarray((mask * 255).astype(np.uint8)).filter(filt)
    return np.asarray(image, dtype=np.float64) / 255


def blur(array: np.ndarray, radius: float) -> np.ndarray:
    """A Gaussian blur of a 2D array, or of each channel of a 3D one."""
    reach = max(1, int(radius * 3))
    taps = np.exp(-0.5 * (np.arange(-reach, reach + 1) / radius) ** 2)
    taps /= taps.sum()
    out = array
    for axis in (0, 1):
        pad = [(0, 0)] * array.ndim
        pad[axis] = (reach, reach)
        padded = np.pad(out, pad, mode='edge')
        out = sum(
            taps[i] * np.take(padded, range(i, i + array.shape[axis]), axis=axis)
            for i in range(len(taps))
        )
    return out


def bare_cloth(flag: np.ndarray) -> np.ndarray:
    """The flag with its emblem painted out: cloth grown in from around it,
    with the weave of the rest of the flag laid over the patch."""
    rgb, alpha = flag[..., :3], flag[..., 3]
    hi = rgb.max(-1)
    sat = (hi - rgb.min(-1)) / (hi + 1e-3)
    hue_of_cloth = np.median(rgb[(alpha > 0.8) & (sat > 0.25)], axis=0)
    # Silver, the dark edge, and the darker cloth inside the emblem.
    off = np.abs(rgb - hue_of_cloth).sum(-1)
    emblem = (alpha > 0.5) & ((sat < 0.22) | (off > 0.32))
    box = np.zeros_like(alpha, dtype=bool)
    x0, y0, x1, y1 = EMBLEM_BOX
    box[y0 - 3 : y1 + 4, x0 - 3 : x1 + 4] = True
    # The old emblem's darker inside goes too, not only its outline.
    hole = fill_holes(grow((emblem & box).astype(np.float64), 3) > 0.5)
    hole &= box
    known = (alpha > 0.95) & ~hole

    filled = rgb.copy()
    filled[~known] = hue_of_cloth
    for _ in range(300):
        smooth = blur(filled, 1.2)
        filled = np.where(known[..., None], rgb, smooth)

    # Lay the cloth's own texture over the patch: small pieces of the plain
    # cloth around it, blended into each other, keeping only their texture
    # so the colour still comes from the cloth grown in.
    texture = rgb - blur(rgb, 3.0)
    patch = 8
    ys, xs = np.where(known)
    whole = [
        (y, x)
        for y, x in zip(ys, xs)
        if y + patch <= alpha.shape[0] and x + patch <= alpha.shape[1] and known[y : y + patch, x : x + patch].all()
    ]
    rng = np.random.default_rng(7)
    taper = np.outer(np.hanning(patch + 2)[1:-1], np.hanning(patch + 2)[1:-1])
    laid = np.zeros_like(rgb)
    weight = np.zeros_like(alpha)
    hy, hx = np.where(hole)
    for y in range(hy.min() - patch // 2, hy.max() + 1, patch // 2):
        for x in range(hx.min() - patch // 2, hx.max() + 1, patch // 2):
            sy, sx = whole[rng.integers(len(whole))]
            ty, tx = slice(max(y, 0), y + patch), slice(max(x, 0), x + patch)
            cut = (slice(ty.start - y, ty.start - y + laid[ty].shape[0]), slice(tx.start - x, tx.start - x + laid[ty, tx].shape[1]))
            piece = texture[sy : sy + patch, sx : sx + patch][cut]
            w = taper[cut]
            laid[ty, tx] += piece * w[..., None]
            weight[ty, tx] += w
    laid /= np.maximum(weight, 1e-6)[..., None]
    # Feathered into the real cloth at the patch's edge.
    soft = blur(hole.astype(np.float64), 1.0)[..., None]
    filled = np.where(known[..., None], rgb, filled + laid * soft)
    return np.dstack([filled, alpha])


def fill_holes(mask: np.ndarray) -> np.ndarray:
    """The mask with every hole inside it filled: whatever can't be reached
    from the edge without crossing the mask."""
    open_ground = np.pad(~mask, 1, constant_values=True)
    reached = np.zeros_like(open_ground)
    reached[0, :] = reached[-1, :] = reached[:, 0] = reached[:, -1] = True
    while True:
        spread = reached.copy()
        spread[1:] |= reached[:-1]
        spread[:-1] |= reached[1:]
        spread[:, 1:] |= reached[:, :-1]
        spread[:, :-1] |= reached[:, 1:]
        spread &= open_ground
        if (spread == reached).all():
            return ~reached[1:-1, 1:-1]
        reached = spread


def load_icon(emblem: Emblem) -> list[np.ndarray]:
    """The icon's layers, back to front: one, or several for an emblem drawn
    as overlapping pieces, such as crossed swords."""
    if callable(emblem.icon):
        drawn = emblem.icon()
        return [to_float(layer) for layer in (drawn if isinstance(drawn, list) else [drawn])]
    own = SOURCES / f'{emblem.icon}.png'
    return [to_float(Image.open(own if own.exists() else ICONS / f'{emblem.icon}.webp'))]


def icon_shapes(emblem: Emblem, size: tuple[int, int]) -> list[tuple[np.ndarray, np.ndarray]]:
    """The outline and marks of each of the icon's layers, back to front,
    fitted together inside size (w, h) and drawn at that size."""
    layers = load_icon(emblem)
    solids = [icon[..., 3] >= emblem.min_alpha for icon in layers]
    lights = [icon[..., :3] @ np.array([0.299, 0.587, 0.114]) for icon in layers]
    ys, xs = np.where(np.logical_or.reduce(solids))
    crop = (slice(ys.min(), ys.max() + 1), slice(xs.min(), xs.max() + 1))
    h, w = solids[0][crop].shape
    fit = min(size[0] / w, size[1] / h) * emblem.fit
    out_w, out_h = max(1, round(w * fit)), max(1, round(h * fit))
    top, left = (size[1] - out_h) // 2, (size[0] - out_w) // 2

    def enlarge(mask: np.ndarray) -> np.ndarray:
        image = Image.fromarray((mask[crop] * 255).astype(np.uint8))
        big = np.asarray(image.resize((out_w, out_h), Image.LANCZOS), dtype=np.float64) / 255
        canvas = np.zeros((size[1], size[0]))
        # Rounds off the pixel steps of the small icon.
        canvas[top : top + out_h, left : left + out_w] = big if emblem.sharp else blur(big, SCALE * 0.8)
        return canvas > 0.5

    def opened(mask: np.ndarray, radius: int) -> np.ndarray:
        return grow(grow(mask.astype(np.float64), -radius), radius) > 0.5

    # Smaller emblems keep smaller details.
    detail = SCALE * size[1] / (45 * SCALE)
    out = []
    for solid, light in zip(solids, lights):
        shape = enlarge(solid) if emblem.holes else fill_holes(enlarge(solid))
        if emblem.smooth > 0:
            shape = opened(shape, max(1, round(detail * emblem.smooth)))
        marks = np.zeros_like(shape)
        if emblem.marks is not None:
            dark = fill_holes(solid) & (light < emblem.marks)
            marks = opened(enlarge(dark), max(1, round(emblem.mark_smooth * detail)))
            # Clear of the band around the edge.
            marks &= grow(shape.astype(np.float64), -round(4.5 * detail)) > 0.5
        out.append((shape.astype(np.float64), marks.astype(np.float64)))
    return out


def depth(ring: np.ndarray, inner: np.ndarray, steps: int) -> np.ndarray:
    """How far across the band each pixel lies: 0 at its outer edge, 1 at
    its inner edge."""
    from_out = np.zeros_like(ring)
    shrinking = ring + inner
    for _ in range(steps):
        shrinking = grow(shrinking, -1)
        from_out += shrinking
    from_in = np.zeros_like(ring)
    growing = inner
    for _ in range(steps):
        growing = grow(growing, 1)
        from_in += 1 - growing
    return np.clip(from_out / (from_out + from_in + 1e-6), 0, 1)


# The game's silver band is a strip with a channel sunk along its middle:
# its height across the width, from the outer edge in, rises to a ridge,
# drops into the channel and rises to a lower inner ridge.
PROFILE = [
    (0.0, 0.55),
    (0.18, 1.0),
    (0.32, 0.8),
    (0.5, 0.05),
    (0.68, 0.65),
    (0.84, 0.75),
    (1.0, 0.45),
]
# Silver, a little warm where it catches the light.
SILVER = np.array([0.74, 0.73, 0.72])
SHINE = np.array([1.0, 0.96, 0.88])


def silver(ring: np.ndarray, inner: np.ndarray, marks: np.ndarray, band: int) -> np.ndarray:
    """The game's silver band: a strip with a channel down its middle, lit
    from the top left, so the channel's far wall catches the light and its
    near wall falls into shadow. Marks inside are solid silver, domed."""
    t = blur(depth(ring, inner, band + 2), SCALE * 0.3)
    stops = np.array([p for p, _ in PROFILE])
    strip = np.clip(ring - marks, 0, 1)
    height = np.interp(t, stops, np.array([h for _, h in PROFILE])) * strip
    height += blur(marks, SCALE * 0.7) * marks * 0.9
    height = blur(height, SCALE * 0.45)
    gy, gx = np.gradient(height * band)
    # Light from the top left: surfaces sloping up towards it are lit.
    lit = np.clip(-(gx + gy) * 0.5, -1, 1)
    shade = 0.5 + 0.38 * height + 0.32 * lit
    rgb = SILVER * shade[..., None]
    rgb += np.clip(lit - 0.3, 0, 1)[..., None] * SHINE * 0.5
    return np.clip(rgb, 0, 1)


def draw_emblem(
    out: np.ndarray,
    cloth: np.ndarray,
    shape: np.ndarray,
    marks: np.ndarray,
    fill: np.ndarray | None,
    band_px: float = 2.9,
) -> np.ndarray:
    """Draws the emblem over an RGBA canvas of the same size as shape: a
    silver band this many pixels wide, and its marks in silver inside. The
    inside is filled with fill, or with the cloth darkened."""
    band = round(band_px * SCALE)
    inner = np.clip(grow(shape, -band) - marks, 0, 1)
    ring = np.clip(shape - inner, 0, 1)
    out = out.copy()

    def over(rgb: np.ndarray, alpha: np.ndarray) -> None:
        a = alpha[..., None]
        out[..., :3] = out[..., :3] * (1 - a) + rgb * a
        out[..., 3] = out[..., 3] * (1 - alpha) + alpha

    # A soft shadow, falling down and right.
    shadow = np.roll(blur(grow(shape, SCALE), SCALE * 1.2), (SCALE + SCALE // 2, SCALE), axis=(0, 1))
    over(np.zeros_like(out[..., :3]), shadow * 0.35)
    if fill is None:
        # The cloth inside, darkened, its weave still showing.
        over(cloth[..., :3], inner)
    else:
        over(np.broadcast_to(fill, out[..., :3].shape), inner)
    # A thin dark line round the outside.
    outer_edge = np.clip(grow(shape, round(0.8 * SCALE)) - shape, 0, 1)
    over(np.full_like(out[..., :3], 0.1), blur(outer_edge, SCALE * 0.3) * 0.55)
    # Inside, the cloth is shaded softly along the band, as the game's are.
    shading = blur(1 - inner, SCALE * 1.4) * inner
    over(np.zeros_like(out[..., :3]), np.clip(shading * 0.75, 0, 0.6))
    over(silver(ring, inner, marks, band), blur(ring, SCALE * 0.3))
    return out


def upscale(array: np.ndarray) -> np.ndarray:
    h, w = array.shape[:2]
    return to_float(to_image(array).resize((w * SCALE, h * SCALE), Image.LANCZOS))


def downscale(array: np.ndarray, size: tuple[int, int]) -> np.ndarray:
    return to_float(to_image(array).resize(size, Image.LANCZOS))


def make_flag(emblem: Emblem) -> tuple[Image.Image, Image.Image, np.ndarray]:
    # A game flag the book still shows is read from where it is served.
    own = SOURCES / f'bookmark-{emblem.cloth}.png'
    flag = to_float(Image.open(own if own.exists() else TOME / own.name))
    cloth = bare_cloth(flag)
    if emblem.tint is not None:
        cloth[..., :3] = np.clip(cloth[..., :3] * np.array(emblem.tint), 0, 1)
    h, w = cloth.shape[:2]
    x0, y0, x1, y1 = EMBLEM_BOX
    box = (slice(y0 * SCALE, y1 * SCALE), slice(x0 * SCALE, x1 * SCALE))
    alpha = cloth[..., 3] > 0.5
    tone = np.median(cloth[alpha][:, :3], axis=0)
    big = upscale(cloth)
    drawn = big
    for layer_shape, layer_marks in icon_shapes(emblem, ((x1 - x0) * SCALE, (y1 - y0) * SCALE)):
        shape = np.zeros((h * SCALE, w * SCALE))
        marks = np.zeros_like(shape)
        shape[box], marks[box] = layer_shape, layer_marks
        drawn = draw_emblem(drawn, big, shape, marks, None, band_px=2.9 * emblem.band)
    small = downscale(drawn, (w, h))
    small[..., 3] = flag[..., 3]
    hover = small.copy()
    hover[..., :3] = np.clip(hover[..., :3] * HOVER_GAIN, 0, 1)
    return to_image(small), to_image(hover), tone


def make_mini(emblem: Emblem, tone: np.ndarray) -> Image.Image:
    """The emblem alone, filled with the section's colour, as the game's
    25×26 MiniSection icons are."""
    w, h = 25, 26
    pad = (1 if emblem.mini_solid else 2) * SCALE
    box = (slice(pad, -pad), slice(pad, -pad))
    blank = np.zeros((h * SCALE, w * SCALE, 4))
    drawn = blank
    for layer_shape, layer_marks in icon_shapes(emblem, (w * SCALE - 2 * pad, h * SCALE - 2 * pad)):
        shape = np.zeros((h * SCALE, w * SCALE))
        marks = np.zeros_like(shape)
        shape[box], marks[box] = layer_shape, layer_marks
        if emblem.mini_solid:
            shape = grow(shape, 1)
            marks = shape
        drawn = draw_emblem(drawn, blank, shape, marks, np.clip(tone * 1.15, 0, 1), band_px=2.0 * emblem.band)
    return to_image(downscale(drawn, (w, h)))


def main() -> None:
    for emblem in EMBLEMS:
        flag, hover, tone = make_flag(emblem)
        flag.save(TOME / f'bookmark-{emblem.name}.png', optimize=True)
        hover.save(TOME / f'bookmark-{emblem.name}-hover.png', optimize=True)
        make_mini(emblem, tone).save(TOME / f'emblem-{emblem.name}.png', optimize=True)
        print(f'{emblem.name} on {emblem.cloth} cloth')


if __name__ == '__main__':
    main()
