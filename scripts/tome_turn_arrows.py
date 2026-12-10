"""Make the page-turn arrows without their curled page corner.

On a phone the tome shows one page at a time, so the left page also needs a
way on and the right page a way back, where the book has no curled corner.
These take the red arrow out of the game's PageTurnLeft and PageTurnRight
buttons (public/images/tome/turn-*.png, normal and rollover), leaving the
parchment curl behind, and crop both states to the same box so the arrow
does not move when hovered.

    python scripts/tome_turn_arrows.py
"""

from pathlib import Path

import numpy as np
from PIL import Image

TOME = Path(__file__).resolve().parent.parent / 'public' / 'images' / 'tome'

# How much redder than green and blue a pixel is: the parchment's browns
# stay under the first, the arrow is over the second, and its antialiased
# edge fades out between them.
PARCHMENT_RED = 60
FULL_RED = 120


def arrow(path: Path) -> np.ndarray:
    pixels = np.asarray(Image.open(path).convert('RGBA')).astype(float)
    red = pixels[..., 0] - np.maximum(pixels[..., 1], pixels[..., 2])
    out = pixels.copy()
    out[..., 3] = pixels[..., 3] * np.clip(
        (red - PARCHMENT_RED) / (FULL_RED - PARCHMENT_RED), 0, 1
    )
    return out


def main() -> None:
    for way in ('next', 'prev'):
        states = {
            name: arrow(TOME / f'{name}.png')
            for name in (f'turn-{way}', f'turn-{way}-hover')
        }
        seen = np.any([state[..., 3] > 8 for state in states.values()], axis=0)
        rows = np.flatnonzero(seen.any(axis=1))
        cols = np.flatnonzero(seen.any(axis=0))
        box = (cols[0], rows[0], cols[-1] + 1, rows[-1] + 1)
        for name, state in states.items():
            image = Image.fromarray(state.round().astype(np.uint8), 'RGBA')
            target = TOME / f'{name.replace(way, way + "-arrow")}.png'
            image.crop(box).save(target, optimize=True)
            print(target.name, box)


if __name__ == '__main__':
    main()
