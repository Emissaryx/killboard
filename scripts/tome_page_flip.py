"""The Tome of Knowledge's page-turn animation, for the Year in Review.

The client turns the tome's pages with an AnimatedImage, TomePageFlipAnim
(ea_tomeofknowledge/source/tomewindow_coredefs.xml), which inherits
BookAnimDef (eatemplate_parchmentwindowskin/source/parchmentanimationdefs.xml):
six 342 × 328 frames of the texture anim_book, in two rows of three, which
ea_legacytemplates names as Textures/anim_tomepageflipping.dds. This lays the
frames out in one row, so a page can step through them, and writes
public/images/tome/page-flip.webp.

    python scripts/tome_page_flip.py <INTERFACE.MYP folder>
"""

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / 'public' / 'images' / 'tome' / 'page-flip.webp'
TEXTURE = Path(
    'interface/default/ea_legacytemplates/textures/anim_tomepageflipping.dds'
)

# BookAnimDef's AnimFrames, in order. The third column runs two pixels past
# the 1024-pixel texture; those stay clear.
FRAME = (342, 328)
FRAMES = [(0, 0), (342, 0), (684, 0), (0, 328), (342, 328), (684, 328)]


def main(interface: Path) -> None:
    atlas = Image.open(interface / TEXTURE).convert('RGBA')
    width, height = FRAME
    strip = Image.new('RGBA', (width * len(FRAMES), height))
    for index, (x, y) in enumerate(FRAMES):
        strip.paste(atlas.crop((x, y, x + width, y + height)), (index * width, 0))
    strip.save(TARGET, quality=85, method=6)
    print(f'wrote {TARGET.relative_to(ROOT)}')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]))
