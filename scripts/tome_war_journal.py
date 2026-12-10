"""The Tome of Knowledge's War Journal art, for the Year in Review's war story.

The tome keeps a character's story under its Chapters flag
(TomeWindow.Sections.SECTION_CHAPTERS), and draws a zone's map in a carved
frame: TomeWindowMapDef (eatemplate_parchmentwindowskin/source/
tomemaptemplates.xml), 450 x 450 with the map inset 20 on each side under
WorldMapScrollWorkFrame (source/worldmaptemplates.xml). That frame is four
corners and two spans of EA_BigMap01_d5.dds, which this puts together into
one picture, as the game lays them out, so the page can draw it whole.

    python scripts/tome_war_journal.py <INTERFACE.MYP folder>
"""

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / 'public' / 'images' / 'tome'
SKIN = Path('interface/default/eatemplate_parchmentwindowskin/textures')

# textures/parchmentskintextures.xml, EA_Tome
FLAGS = {
    'bookmark-chapters.png': (0, 911, 86, 65),  # BookmarkChapters
    'bookmark-chapters-hover.png': (86, 911, 86, 65),  # -ROLLOVER
    'emblem-chapters.png': (999, 906, 25, 26),  # MiniSection-Chapters
}

# textures/parchmentskintextures.xml, EA_BigMap01_d5
TOP_LEFT = (798, 1, 116, 129)
TOP_RIGHT = (914, 30, 80, 128)
BOTTOM_LEFT = (826, 148, 88, 129)
BOTTOM_RIGHT = (942, 177, 81, 128)
ACROSS = (914, 1, 91, 29)  # MapBorder-HorizontalSpan
DOWN = (798, 130, 28, 91)  # MapBorder-VerticalSpan
WIDTH, HEIGHT = 450, 450  # TomeWindowMapDef


def crop(atlas: Image.Image, rect: tuple[int, int, int, int]) -> Image.Image:
    x, y, width, height = rect
    return atlas.crop((x, y, x + width, y + height))


def map_frame(atlas: Image.Image) -> Image.Image:
    """WorldMapScrollWorkFrame at TomeWindowMapDef's size."""
    frame = Image.new('RGBA', (WIDTH, HEIGHT))
    across = crop(atlas, ACROSS)
    down = crop(atlas, DOWN)

    # The resize images repeat their middle slice along the span.
    def span_across(start: int, end: int, y: int) -> None:
        for x in range(start, end, across.width):
            frame.alpha_composite(
                across.crop((0, 0, min(across.width, end - x), across.height)),
                (x, y),
            )

    def span_down(start: int, end: int, x: int) -> None:
        for y in range(start, end, down.height):
            frame.alpha_composite(
                down.crop((0, 0, down.width, min(down.height, end - y))), (x, y)
            )

    top_left, top_right = crop(atlas, TOP_LEFT), crop(atlas, TOP_RIGHT)
    bottom_left = crop(atlas, BOTTOM_LEFT)
    bottom_right = crop(atlas, BOTTOM_RIGHT)
    span_across(top_left.width, WIDTH - top_right.width, 0)
    span_down(top_left.height, HEIGHT - bottom_left.height, 0)
    span_down(top_right.height, HEIGHT - bottom_right.height, WIDTH - down.width)
    # The bottom span reaches one pixel under the bottom right corner.
    span_across(
        bottom_left.width, WIDTH - bottom_right.width + 1, HEIGHT - across.height
    )
    frame.alpha_composite(top_left, (0, 0))
    frame.alpha_composite(top_right, (WIDTH - top_right.width, 0))
    frame.alpha_composite(bottom_left, (0, HEIGHT - bottom_left.height))
    frame.alpha_composite(
        bottom_right, (WIDTH - bottom_right.width, HEIGHT - bottom_right.height)
    )
    return frame


def main(interface: Path) -> None:
    tome = Image.open(interface / SKIN / 'EA_Tome01_d5.dds').convert('RGBA')
    for name, rect in FLAGS.items():
        crop(tome, rect).save(TARGET / name, optimize=True)
        print(f'wrote {name}')
    big_map = Image.open(interface / SKIN / 'EA_BigMap01_d5.dds').convert('RGBA')
    map_frame(big_map).save(TARGET / 'map-frame.png', optimize=True)
    print('wrote map-frame.png')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]))
