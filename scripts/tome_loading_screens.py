"""Loading screens for the Year in Review's Scenarios, Campaign and Dungeons.

The client's zone loading screens (interfacecore/tome/loadingscreens) are an
open book: a blank left page and a picture of the zone on the right. This
crops the two pages, inside the book's covers, out of the screen of each
scenario, of each zone on the zones index (src/components/zone/
zoneList.ts) and of each dungeon instance (src/utils/instanceGroups.ts), and
writes them to public/images/tome/loading/, with the tables the page reads
(loadingScreens.ts).

    python scripts/tome_loading_screens.py <INTERFACE.MYP folder>
"""

import csv
import re
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'images' / 'tome' / 'loading'
YEAR_IN_REVIEW = ROOT / 'src' / 'components' / 'character' / 'yearInReview'
TABLE = YEAR_IN_REVIEW / 'loadingScreens.ts'
ZONE_LIST = ROOT / 'src' / 'components' / 'zone' / 'zoneList.ts'
DUNGEONS = ROOT / 'src' / 'utils' / 'instanceGroups.ts'

# Every screen is 2048 × 1024, with the pages between these columns and the
# spine at 1011, and a band of knotwork along their top and bottom edges.
# This keeps the pages inside the bands, to draw over the parchment of the
# tome's own book, about 870 × 712 of its pixels.
PAGES = (384, 48, 1666, 974)
SIZE = (1200, 867)


def crop_screens(
    screens: Path, rows: list[tuple[str, str, str | None]]
) -> dict[str, str]:
    """Writes each row's screen, and returns the image name for each id."""
    table: dict[str, str] = {}
    for key, name, image in rows:
        if not image or not (screens / 'images' / image).exists():
            print(f'no screen for {key} {name}')
            continue
        stem = Path(image).stem
        table[key] = stem
        target = OUT / f'{stem}.webp'
        if target.exists():
            continue
        book = Image.open(screens / 'images' / image).convert('RGB').crop(PAGES)
        book.resize(SIZE, Image.LANCZOS).save(target, quality=80, method=6)
    return table


def ts_table(name: str, doc: str, table: dict[str, str]) -> str:
    lines = ''.join(f"  '{key}': '{stem}',\n" for key, stem in table.items())
    return (
        f'/** {doc} */\n'
        f'export const {name}: Partial<Record<string, string>> = {{\n'
        f'{lines}'
        '};\n'
    )


def read_csv(path: Path) -> list[dict[str, str]]:
    with open(path, newline='', encoding='utf-8') as f:
        return list(csv.DictReader(f))


def main(myp: Path) -> None:
    screens = myp / 'interface' / 'interfacecore' / 'tome' / 'loadingscreens'
    images = {
        row['Screen Id']: row['Image Name']
        for row in read_csv(screens / 'screens.csv')
    }
    scenarios = [
        (row['Zone Id'], row[''], images.get(row['O-Enter']))
        for row in read_csv(screens / 'scenarios.csv')
    ]
    listed = set(re.findall(r"id: '(\d+)'", ZONE_LIST.read_text(encoding='utf-8')))
    zones = [
        (row['Zone Id'], 'zone', images.get(row['Screen #1']))
        for row in read_csv(screens / 'zones.csv')
        if row['Zone Id'] in listed
    ]
    # An instance's id is its zone's id.
    instances = {
        instance
        for ids in re.findall(
            r'instanceIds: \[([^\]]*)\]', DUNGEONS.read_text(encoding='utf-8')
        )
        for instance in re.findall(r'\d+', ids)
    }
    dungeons = [
        (row['Zone Id'], 'dungeon', images.get(row['Screen #1']))
        for row in read_csv(screens / 'zones.csv')
        if row['Zone Id'] in instances
    ]

    OUT.mkdir(parents=True, exist_ok=True)
    TABLE.write_text(
        "// Made by scripts/tome_loading_screens.py from the client's\n"
        '// loadingscreens/scenarios.csv, zones.csv and screens.csv.\n\n'
        + ts_table(
            'scenarioLoadingScreens',
            "Each scenario's loading screen, in public/images/tome/loading.",
            crop_screens(screens, scenarios),
        )
        + '\n'
        + ts_table(
            'zoneLoadingScreens',
            'The loading screen of each zone on the zones index.',
            crop_screens(screens, zones),
        )
        + '\n'
        + ts_table(
            'dungeonLoadingScreens',
            'The loading screen of each dungeon instance.',
            crop_screens(screens, dungeons),
        ),
        encoding='utf-8',
        newline='\n',
    )


if __name__ == '__main__':
    main(Path(sys.argv[1]))
