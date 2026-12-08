"""Make the tome's Live events bookmark and emblem from the game's own art.

The in-game tome keeps live events behind a gold plaque rather than a cloth
flag: BookmarkSpecialEvents and its rollover, 99x92 at 883,957 and 883,1049
of eatemplate_parchmentwindowskin/textures/EA_Tome01_d5.dds (as
parchmentskintextures.xml slices it), which tomewindow.xml uses for its
LiveEventBookmark. The game has no MiniSection emblem for live events:
gamedefs.lua gives the section only a large icon, NewEventsAlertSymbol (71x74
at 667,824 of the same atlas), so the emblem at the foot of the section's
pages is that, shrunk to the emblems' 25x26.

    python scripts/tome_live_events.py <INTERFACE.MYP folder>
"""

import sys
from pathlib import Path

from PIL import Image

TOME = Path(__file__).resolve().parent.parent / 'public' / 'images' / 'tome'
ATLAS = 'interface/default/eatemplate_parchmentwindowskin/textures/ea_tome01_d5.dds'
PLAQUE = (883, 957, 99, 92)
ROLLOVER = (883, 1049, 99, 92)
SECTION_ICON = (667, 824, 71, 74)
EMBLEM = (25, 26)


def crop(atlas: Image.Image, slice_: tuple[int, int, int, int]) -> Image.Image:
    left, top, width, height = slice_
    return atlas.crop((left, top, left + width, top + height))


def main() -> None:
    atlas = Image.open(Path(sys.argv[1]) / ATLAS).convert('RGBA')
    crop(atlas, PLAQUE).save(TOME / 'bookmark-events.png', optimize=True)
    crop(atlas, ROLLOVER).save(TOME / 'bookmark-events-hover.png', optimize=True)
    # The section icon has the emblems' shape, so it shrinks straight to them.
    crop(atlas, SECTION_ICON).resize(EMBLEM, Image.LANCZOS).save(
        TOME / 'emblem-events.png', optimize=True
    )


if __name__ == '__main__':
    main()
