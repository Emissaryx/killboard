"""The woodcut initials the tome opens its prose with.

The client keeps a carved initial for each letter among its icons
(eatemplate_icons/textures): icon 20000 plus the letter's code in the DOS
code page (CP437), so A is 20065 and Z 20090, with the accented capitals,
¿ and ¡ after them up to 20173. Where CP437 has no capital, the lowercase
letter's code is used: È is 20138, as è is 138. This writes each of them to
public/images/tome/initials/<id>.png, as the page shows them
(tomeInitials.tsx).

    python scripts/tome_initials.py <INTERFACE.MYP folder>
"""

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'images' / 'tome' / 'initials'
FIRST, LAST = 20065, 20173


def main() -> None:
    icons = Path(sys.argv[1]) / 'interface' / 'default' / 'eatemplate_icons' / 'textures'
    OUT.mkdir(parents=True, exist_ok=True)
    written = 0
    for icon in sorted(icons.glob('*.dds')):
        if not icon.stem.isdigit() or not FIRST <= int(icon.stem) <= LAST:
            continue
        Image.open(icon).convert('RGBA').save(OUT / f'{icon.stem}.png', optimize=True)
        written += 1
    print(f'{written} initials written to {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
