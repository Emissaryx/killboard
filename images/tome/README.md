# Tome of Knowledge art

The Year in Review is laid out like the in-game Tome of Knowledge. These files are crops of the Return of Reckoning client's parchment window skin, `INTERFACE.MYP/interface/default/eatemplate_parchmentwindowskin/textures/EA_Tome01_d5.dds`, at the slices `textures/parchmentskintextures.xml` gives them:

| File | Slice | Atlas rectangle |
| --- | --- | --- |
| `book-left.webp`, `book-right.webp` | `TomeBook`, split at the spine | 0,0 1024×750 |
| `title.webp` | `TomeTitleImage` | 223,824 443×357 |
| `turn-prev.png`, `turn-prev-hover.png` | `PageTurnLeft`, `-ROLLOVER` | 0,1325 / 0,1400 96×75 |
| `turn-next.png`, `turn-next-hover.png` | `PageTurnRight`, `-ROLLOVER` | 98,1325 / 98,1400 96×75 |
| `bookmark-home.png`, `bookmark-home-hover.png` | `BookmarkHome`, `-ROLLOVER` | 0,750 / 111,750 111×96 |
| `bookmark-achievements.png`, `bookmark-achievements-hover.png` | `BookmarkAchievements`, `-ROLLOVER` | 0,977 / 86,977 86×65 |
| `bookmark-rewards.png`, `bookmark-rewards-hover.png` | `BookmarkRewards`, `-ROLLOVER` | 0,1042 / 86,1042 86×65 |
| `bookmark-chapters.png`, `bookmark-chapters-hover.png` | `BookmarkChapters`, `-ROLLOVER` | 0,911 / 86,911 86×65 |
| `bookmark-lore.png`, `bookmark-lore-hover.png` | `BookmarkLore`, `-ROLLOVER` | 0,1110 / 86,1110 86×65 |
| `bookmark-bestiary.png`, `bookmark-bestiary-hover.png` | `BookmarkBestiary`, `-ROLLOVER` | 0,1177 / 86,1177 86×65 |
| `emblem-achievements.png`, `-bestiary`, `-lore`, `-rewards` | `MiniSection-Achievements`, `-Bestiary`, `-Lore`, `-Rewards` | 999,776–854 25×26 |
| `emblem-chapters.png` | `MiniSection-Chapters` | 999,906 25×26 |
| `diamonds.png` | `id3Diamonds` | 790,750 42×14 |

On a phone, which shows one page at a time, the left page also turns on and the right page back, on the spine's side where the book has no curled corner. `turn-next-arrow.png`, `turn-prev-arrow.png` and their `-hover` files are just the red arrows of the two buttons above, without the curl, made by `python scripts/tome_turn_arrows.py`.

`back.png`, `back-hover.png` and `back-pressed.png` are the tome's back button, `EA_Button_DefaultBigLeftArrow`: 30×56 slices at 482,0, 482,56 and 482,112 of `eatemplate_defaultwindowskin/textures/EA_Shared01_32b.dds` (`source/defaultbutton.xml`).

The book halves and title image are WebP; the rest keep their original pixels as PNG.

The game has no flags for some of the book's sections, so `bookmark-keep`, `-swords`, `-skull`, `-group` and `-glyph` (with their `-hover` and `emblem-` files) are made in the same style by `scripts/tome_bookmarks.py`. Their cloth is the game's `BookmarkChapters`, `BookmarkArmory` and `BookmarkQuests` flags (0,911, 0,1242 and 0,846, 86×65, kept in `scripts/data/tome`) and the Rewards flag above; the keep's is the Chapters cloth dyed a dark brown, apart from the War story's teal and the Introduction's green. Their shapes come from other game art (the group of three from the menu bar's selected Grouping button), from Wrath of Heroes' scenario icons and, for the War glyph, from thewarcamp.com's vector drawing of it. The script says where each shape comes from; run `python scripts/tome_bookmarks.py` to make them again.

`bestiary/` holds the bestiary's engraved portrait of each player career, from `INTERFACE.MYP/interface/interfacecore/tome/bestiary/images/` (`species.csv` names each species' image). Their names and lore come from `DATA.MYP/data/strings/english/tome/bestiary/` (`species_names.txt` and `species_text_level_01.txt`). Run `python scripts/tome_bestiary.py <Data-Master folder>` to make them and `careerBestiary.ts` again.

`scroll-closed.png` and `scroll-open.png` are the Rewards page's scrolls (`tomewindow_rewards.xml`, `TomeScrollClosed` and `TomeScrollOpen` in `eatemplate_parchmentwindowskin/source/parchmentimagedefs.xml`): the `ScrollCollapsed` slice at 308,1412 (102×50) of `eatemplate_parchmentwindowskin/textures/EA_Tome01_d5.dds`, and `ScrollTop`, `ScrollMiddle` and `ScrollBottom` (401 wide, 49, 59 and 63 high from 224,1191) stacked into one image, so it stretches as a single border-image with the game's top and bottom sizes.

`loading/` holds loading screens from `INTERFACE.MYP/interface/interfacecore/tome/loadingscreens/images/`, which the game draws as an open book. Each is cropped to its pages inside the knotwork bands along their top and bottom, and faded into the parchment across a section's first spread, with its first page on the blank left side: the Scenarios section on the most played scenario's screen, the Campaign on the screen of the zone with the most kills and deaths, and Dungeons on the most run dungeon's screen. `loadingscreens/scenarios.csv`, `zones.csv` and `screens.csv` say which screen belongs to each scenario and zone; the zones are those on the zones index (`src/components/zone/zoneList.ts`) and the dungeon instances in `src/utils/instanceGroups.ts`, whose ids are their zones' ids. The client has no screen for Phoenix Gate, Blood of the Black Cairn, Karaz-a-Karak Gates or Eight Peaks Gates, which keep the plain pages. Run `python scripts/tome_loading_screens.py <INTERFACE.MYP folder>` to make them and `loadingScreens.ts` again.

The war story is kept under the game's own Chapters flag, where the tome keeps a character's War Journal. `map-frame.png` is the carved frame the tome draws a zone's map in: `WorldMapScrollWorkFrame` (`eatemplate_parchmentwindowskin/source/worldmaptemplates.xml`) at the size of `TomeWindowMapDef` (`source/tomemaptemplates.xml`), 450×450 with the map inset 20 on each side, put together from its four corners and two spans in `textures/EA_BigMap01_d5.dds` (the `MapBorder-` slices of `textures/parchmentskintextures.xml`) into one picture, so it draws without seams. The maps under it are the site's zone maps (`/images/maps/`), with the game's red skull and realm player markers as pins. Run `python scripts/tome_war_journal.py <INTERFACE.MYP folder>` to make the frame, the Chapters flags and the emblem again.

`page-flip.webp` is the tome's page-turn animation, `TomePageFlipAnim` in `ea_tomeofknowledge/source/tomewindow_coredefs.xml`, which inherits `BookAnimDef` (`eatemplate_parchmentwindowskin/source/parchmentanimationdefs.xml`): six 342×328 frames of `ea_legacytemplates/textures/anim_tomepageflipping.dds`, in two rows of three in the texture and one row here. As `tomewindow.lua` plays it, a leaf turns in 6 frames at 18 a second within a section and at 12 a second when going to another section, mirrored when turning back, at the size and place `tomewindow.xml` anchors it to the book; the new pages fade in over half a second once it has turned. Run `python scripts/tome_page_flip.py <INTERFACE.MYP folder>` to make it again.

`initials/` holds the woodcut initials the game opens a page of text on: icons 20065 to 20173 in `INTERFACE.MYP/interface/default/eatemplate_icons/textures/`, 64×64, each numbered 20000 plus the letter's code page 437 code (A to Z, and the accented capitals; where code page 437 has only the small letter, as for È, Á, Í, Ó and Ú, its icon). The war story's prologue opens both its pages on them. Run `python scripts/tome_initials.py <INTERFACE.MYP folder>` to make them again.

`bookmark-events.png` and `bookmark-events-hover.png` are the Live events section's flag: the tome's gold plaque for its live events, `BookmarkSpecialEvents` and its rollover (99×92 at 883,957 and 883,1049 of `eatemplate_parchmentwindowskin/textures/EA_Tome01_d5.dds`), which `tomewindow.xml` uses for its `LiveEventBookmark`. The game has no small emblem for the section, only its large icon in `gamedefs.lua`'s `TomeSectionIcons`, `NewEventsAlertSymbol` (71×74 at 667,824 of the same texture), so `emblem-events.png` is that shrunk to the emblems' 25×26. Run `python scripts/tome_live_events.py <INTERFACE.MYP folder>` to make them again.

`cronospro-regular.ttf` and `cronospro-italic.ttf` are the client's journal text font, from `INTERFACE.MYP/interface/interfacecore/fonts/`. The headings use the Age of Reckoning and Caslon Antique VL fonts already served from `/gear-preview/ui/`.

The layout follows `ea_tomeofknowledge/source/tomewindow.xml` and `tomewindow_coredefs.xml`: two 500px pages with a 30px gutter, bookmarks down the left of the book (the home flag at 80px, then one every 70px from 180px), page-turn buttons in the bottom corners, and the section's emblem at the foot of each page where the game draws it in place of a page number. The text colours are the parchment skin's `TOKText`, `TOKTextHeaders` and `TOKTextButton` colours from `source/parchmenttextdefs.xml`.
