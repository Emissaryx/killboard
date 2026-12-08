"""The Tome of Knowledge's bestiary entries for the player careers.

The Year in Review lays out the most hunted career as the game's bestiary
lays out a species: its name, its engraved portrait and its lore. This takes
the portraits from INTERFACE.MYP (interfacecore/tome/bestiary) to
public/images/tome/bestiary/, and the names and lore from DATA.MYP's English
strings (data/strings/english/tome/bestiary) to careerBestiary.ts.

    python scripts/tome_bestiary.py <Data-Master folder>
"""

import csv
import json
import re
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'images' / 'tome' / 'bestiary'
TABLE = ROOT / 'src' / 'components' / 'character' / 'yearInReview' / 'careerBestiary.ts'

# The bestiary's species for each career, by its id in species.csv.
CAREERS = {
    'CHOSEN': 14,
    'MAGUS': 15,
    'MARAUDER': 16,
    'ZEALOT': 17,
    'WITCH_ELF': 31,
    'DISCIPLE_OF_KHAINE': 32,
    'BLACK_GUARD': 33,
    'SORCERER': 34,
    'ENGINEER': 42,
    'SLAYER': 43,
    'IRON_BREAKER': 44,
    'RUNE_PRIEST': 45,
    'BRIGHT_WIZARD': 48,
    'KNIGHT_OF_THE_BLAZING_SUN': 49,
    'WARRIOR_PRIEST': 50,
    'WITCH_HUNTER': 51,
    'SHAMAN': 63,
    'SQUIG_HERDER': 64,
    'BLACK_ORC': 92,
    'CHOPPA': 93,
    'ARCHMAGE': 75,
    'WHITE_LION': 76,
    'SHADOW_WARRIOR': 77,
    'SWORD_MASTER': 78,
}


def read_strings(path: Path) -> dict[int, str]:
    """A string table: an id and a tab before each line's text."""
    table: dict[int, str] = {}
    for line in path.read_text(encoding='utf-16').splitlines():
        key, _, text = line.partition('\t')
        if key.strip().isdigit():
            table[int(key)] = text.strip()
    return table


def main(data: Path) -> None:
    bestiary = data / 'INTERFACE.MYP' / 'interface' / 'interfacecore' / 'tome' / 'bestiary'
    strings = data / 'DATA.MYP' / 'data' / 'strings' / 'english' / 'tome' / 'bestiary'
    with open(bestiary / 'species.csv', newline='', encoding='utf-8') as f:
        images = {int(row['#ID']): row['Image'] for row in csv.DictReader(f)}
    names = read_strings(strings / 'species_names.txt')
    lore = read_strings(strings / 'species_text_level_01.txt')

    OUT.mkdir(parents=True, exist_ok=True)
    entries = []
    for career, species in CAREERS.items():
        image = bestiary / 'images' / images[species].lower()
        stem = career.lower().replace('_', '-')
        Image.open(image).convert('RGB').save(OUT / f'{stem}.webp', quality=85, method=6)
        paragraphs = [p.strip() for p in re.split(r'<P>|<BR>', lore[species]) if p.strip()]
        entries.append(
            f'  [Career.{"".join(w.title() for w in career.split("_"))}]: {{\n'
            f'    name: {json.dumps(names[species])},\n'
            f"    image: '/images/tome/bestiary/{stem}.webp',\n"
            f'    lore: {json.dumps(paragraphs, ensure_ascii=False)},\n'
            '  },\n'
        )

    TABLE.write_text(
        "// Made by scripts/tome_bestiary.py from the client's bestiary.\n\n"
        "import { Career } from '@/__generated__/graphql';\n\n"
        'export type BestiaryEntry = {\n'
        '  /** The species name, such as "Chaos, Chosen". */\n'
        '  name: string;\n'
        '  /** The engraved portrait, framed. */\n'
        '  image: string;\n'
        '  /** The first lore entry, by paragraph. */\n'
        '  lore: string[];\n'
        '};\n\n'
        "/** Each career's entry in the Tome of Knowledge's bestiary. */\n"
        'export const careerBestiary: Record<Career, BestiaryEntry> = {\n'
        + ''.join(entries)
        + '};\n',
        encoding='utf-8',
        newline='\n',
    )


if __name__ == '__main__':
    main(Path(sys.argv[1]))
