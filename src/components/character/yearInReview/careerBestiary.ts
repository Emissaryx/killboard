// Made by scripts/tome_bestiary.py from the client's bestiary.

import { Career } from '@/__generated__/graphql';

export type BestiaryEntry = {
  /** The species name, such as "Chaos, Chosen". */
  name: string;
  /** The engraved portrait, framed. */
  image: string;
  /** The first lore entry, by paragraph. */
  lore: string[];
};

/** Each career's entry in the Tome of Knowledge's bestiary. */
export const careerBestiary: Record<Career, BestiaryEntry> = {
  [Career.Chosen]: {
    name: 'Chaos, Chosen',
    image: '/images/tome/bestiary/chosen.webp',
    lore: [
      'A Chosen Champion of Tzeentch is a sight to behold. Warped by the blessings of the Lord of Change, these hulking behemoths have the power and size to match even the mightiest of mortal creatures. Their thick Chaos armor can ward off punishing blows, while the fell weapons they wield can cleave through the heaviest defenses.',
      'These "blessings" come at a price: the Chosen is beholden to Tzeentch, and must constantly strive to earn his favor. For the Chosen of Tzeentch, this means more than mere slaughter and death. In order to earn the grace of the Changer of Ways, the Chosen must apply guile and trickery as much as brute force. Only through careful planning and deliberate carnage can a Chosen of Tzeentch find the true favor of his god.',
    ],
  },
  [Career.Magus]: {
    name: 'Chaos, Magus',
    image: '/images/tome/bestiary/magus.webp',
    lore: [
      'Unlike the Wizards of the empire or the learned mages of the Elves, the spell-binders found amongst the barbarian hordes of the north are receive little in the way of traditional training in their art. Those selected by the Dark Gods to receive the ability to cast spells are held in high esteem by the tribesmen of the north, for they have been singled out and granted vast and terrible powers. For generations, these sorcerers have served as advisors to the tribes, interpreting the will of the gods as well as calling forth the daemonic allies from the Realm of Chaos. It is also not uncommon for especially powerful Magi to simply usurp control of a war host should they feel it would better facilitate their own ends and the ambitions of the gods.',
    ],
  },
  [Career.Marauder]: {
    name: 'Chaos, Marauder',
    image: '/images/tome/bestiary/marauder.webp',
    lore: [
      "There are many considerations that a warrior must consider when he faces the vast hordes of Chaos' mortal followers. While a pious Witch Hunter must match wits with a cunning cultist that is adept at hiding within the folds of civilized society, a field commander that must do battle with a teeming force of savages from the north contends with warriors that have been fighting since they were able to stand. None can say how many of these barbarous warriors exist, for the tribes that they are gathered into constantly battle one another.",
    ],
  },
  [Career.Zealot]: {
    name: 'Chaos, Zealot',
    image: '/images/tome/bestiary/zealot.webp',
    lore: [
      'The Ruinous Powers have many gifts to offer their mortal followers and enemies alike. Some of them are quite terrible, but some of them powerful. Zealots are among the most devout of the followers of the gods of Chaos, and it is they who are called upon to convey the will of Chaos to their minions. It is Zealots who mark the followers of their patron deity, and who are charged with spreading their faith to the vulnerable and needy masses. They are not subtle cultists, but zealous preachers, and they offer open obedience to their dark masters.',
    ],
  },
  [Career.WitchElf]: {
    name: 'Dark Elf, Witch Elves',
    image: '/images/tome/bestiary/witch-elf.webp',
    lore: [
      'Which Elves can be found wherever the forces of the Witch King gather en masse for war. A warrior cult that is exclusively comprised of females, the Witch Elves eschew any form of armor. Instead, they rely on their natural litheness and celerity to avoid enemy attacks. To these vicious killers, the battlefield is a sanctified place for offering up the deaths of their foes to Khaine, the Elf god of war.',
    ],
  },
  [Career.DiscipleOfKhaine]: {
    name: 'Dark Elf, Disciple of Khaine',
    image: '/images/tome/bestiary/disciple-of-khaine.webp',
    lore: [
      "The devotees of this unique cult can trace their origins to the Dark Elf city of Clar Karond. According to legend, the Noble houses of this decadent city would offer members of their own families to the blood-slicked alters of Khaine in hopes of garnering their war god's favor before setting out to sea on raids. Some of these would-be victims were set aside to learn the arts of assassination, while others were singled out for enigmatic purposes known only to the Hag Queens of the Witch Elf temples.",
    ],
  },
  [Career.BlackGuard]: {
    name: 'Dark Elf, Blackguard',
    image: '/images/tome/bestiary/black-guard.webp',
    lore: [
      'To a race given to raiding and pillaging as an accepted and encouraged societal norm, the twisted Dark Elves that form the ranks of the Black Guard espouse yet another characteristic: hate. At his very core, every member of the Dark Elf warrior elite nurses a bitter hatred that borders on madness. No living thing is exempt from this loathing, and though fueled by such intense emotion, he is not found wanting in matters of discipline. To the contrary, the iron will of the Witch King, combined with countless years of training, has focused his deeply-rooted maliciousness, and molded this hard-bitten Elf and his cohorts into a cadre of fighters feared the world over.',
    ],
  },
  [Career.Sorcerer]: {
    name: 'Dark Elf, Sorcerer',
    image: '/images/tome/bestiary/sorcerer.webp',
    lore: [
      'All Elves are attuned to the ebb and flow of magic. With training and patience, the High Elves have learned to weave the eight Winds of Magic into potent spells to serve various needs. The Dark Elves of Naggaroth see the mastery of magic quite differently. To these steel-willed arcanists, the ambient magic that exists in the world is to be dominated and manipulated as they see fit. Skill of magic gained through patience, subtlety, and discipline is considered a crutch for those without the will to hammer the Winds of Magic into servitude.',
    ],
  },
  [Career.Engineer]: {
    name: 'Dwarf, Engineer',
    image: '/images/tome/bestiary/engineer.webp',
    lore: [
      'Dwarfs are consummate craftsmen. Their reverence for the past, combined with their innate sense of perfectionism, makes even the smallest change or innovation to these ancient processes a frightening prospect for most Dwarfs.',
      'This is not the case for Engineers.',
      'Engineers embrace the relatively "new" arts of gun-making and machinery. "New" is a relative term, of course, given that such contraptions have only been around for a few thousand years.',
    ],
  },
  [Career.Slayer]: {
    name: 'Dwarf, Slayer',
    image: '/images/tome/bestiary/slayer.webp',
    lore: [
      'Grim, determined and fearless, the Slayers are Dwarfs who have given up their former lives in a doom-laden quest to seek a glorious death in battle against a worthy opponent. In this way, they seek to atone for some shameful act in the past and reclaim their lost honor.',
    ],
  },
  [Career.IronBreaker]: {
    name: 'Dwarf, Ironbreaker',
    image: '/images/tome/bestiary/iron-breaker.webp',
    lore: [
      'The Ironbreaker is the quintessential Dwarf: gruff, quarrelsome, and taciturn. He is also your best friend on the field of battle, as any blow struck against his allies is a Grudge that is guaranteed to be repaid in kind. Covered from head to toe in famed gromril armor, and bearing a rune-forged axe, he is a steadfast defender. This Dwarf is proof against even the most powerful attacks, standing by his allies and ensuring their safety amidst the swirling chaos of battle. It is said that there are few warriors in the world who can boast they are as tough as an Ironbreaker and none that can prove it.',
    ],
  },
  [Career.RunePriest]: {
    name: 'Dwarf, Runepriest',
    image: '/images/tome/bestiary/rune-priest.webp',
    lore: [
      "Dwarfs don't go in for magic. Unlike humans and their allies, Dwarfs are extremely resistant to magic, and they are prevented from feeling or manipulating its flow. Runes, on the other hand, are a whole different story.",
      'Runes have an old power. Their carving is a ritual so refined that the results are as predictable as rocks rolling down hill. The keepers of this art are the Runepriests, adepts and sages who spend their lives learning the language and usage of runes. With their craft, they can create effects of stunning power, accosting their foes with the might of the earth itself. They can also harden their allies against the most damaging attacks, as well as heal their wounds.',
    ],
  },
  [Career.BrightWizard]: {
    name: 'Empire, Bright Wizard',
    image: '/images/tome/bestiary/bright-wizard.webp',
    lore: [
      'The Bright Wizard is a master of destruction by magic, and a specialist in fire. Fire is at the heart of his every ability, and indeed at the heart of the Wizard himself. Using the power of Aqshy, the mystical Wind of fire, he can lay waste to swaths of enemies, or incinerate select foes with white hot energy. His magic feeds upon itself, upon the enemy, and upon the Wizard. Embracing the fires within his mind, the Bright Wizard himself is engulfed in flame. He directs this inferno against his foes, filling them with searing power until they burst, incinerated by arcane flames so hot they threaten to ignite the air itself.',
    ],
  },
  [Career.KnightOfTheBlazingSun]: {
    name: 'Empire, Knight of the Blazing Sun',
    image: '/images/tome/bestiary/knight-of-the-blazing-sun.webp',
    lore: [
      'The Knights of the Blazing Sun are an order of templars devoted to the cult of Myrmidia, goddess of warfare and protector of civilization. While the order began in the southern portions of the Old World, its members have spread throughout the Empire in recent centuries. Each Knight has spent a lifetime in both physical and mental training, and it is the latter that differentiates them from other warriors in the Old World. Though they are fierce, the Knights of the Blazing Sun rarely travel in large units. In small groups and individually, the Knights of the Blazing Sun travel the Empire seeking opportunities to test their skills, serve as advisors and commanders, and prove themselves on the battlefield.',
    ],
  },
  [Career.WarriorPriest]: {
    name: 'Empire, Warrior Priest',
    image: '/images/tome/bestiary/warrior-priest.webp',
    lore: [
      'A Warrior Priest of Sigmar is a fearsome master of battle and tireless defender of the faith. These holy warriors are the hammer of the church, serving to defend the Empire and further the goals of the church. A deadly melee fighter, the Warrior Priest relies on the blessings of his god to protect him in combat. His zeal for battle further reinforces his Righteous Fury, spreading that strength to his companions and allies. With the might of the divine strengthening his arm and protecting the faithful, the Warrior Priest is a lethal combatant and potent supporting character all at the same time.',
    ],
  },
  [Career.WitchHunter]: {
    name: 'Empire, Witch Hunter',
    image: '/images/tome/bestiary/witch-hunter.webp',
    lore: [
      "The Witch Hunter is a tireless foe of Chaos, dark magic and witchery of all kinds. As the taint of Chaos continues to spread, and more people are drawn to the dark arts, the Witch Hunters' role has become increasingly important to the Empire. Fast, cunning, and deadly, they dispense merciless judgment upon any who serve Chaos. While the people of the Empire agree that the Witch Hunters' work is critically important, rare is the citizen who does not feel pangs of dread when they lay eyes upon one. It is understood that most Witch Hunters would sooner burn an entire village to the ground than see a single follower of Chaos go free.",
    ],
  },
  [Career.Shaman]: {
    name: 'Goblin, Shaman',
    image: '/images/tome/bestiary/shaman.webp',
    lore: [
      "He's got Waaagh!, and he's not afraid to use it! What more can you say about a lad who gets the big Waaagh! going when the boyz roll out? The Shaman channels the primal bloodlust of the greenskins into effects both beneficial and baleful. He keeps the lads up and running far beyond their normal capabilities, and calls the wrath of the twin deities, Gork and Mork, down upon his enemies. One feeds the other, and around he goes, delivering a deadly combination of healing magic and stomping, pummeling power with nary a pause.",
    ],
  },
  [Career.SquigHerder]: {
    name: 'Goblin, Squig Herder',
    image: '/images/tome/bestiary/squig-herder.webp',
    lore: [
      "One-on-one, a Squig is no match for the likes of a Slayer or Ironbreaker. The problem isn't the match, it's the numbers. The toothy embrace of a pack of Squigs has brought down many a hearty warrior, and a Squig pack is never more effective than in the hands of an expert Herder. Using tools ranging from pipes to goads to bits of giblets, the Squig Herder drives his minions into a killing frenzy while fighting safely behind the lines. The Herder's own ranged fire combines with the attacks of his minions, challenging any foe.",
    ],
  },
  [Career.BlackOrc]: {
    name: 'Orc, Black Orc',
    image: '/images/tome/bestiary/black-orc.webp',
    lore: [
      "Armed and armored to fight in the thick of melee, the Black Orc matches physical hardiness with a brawler's fighting style that makes him the heart of any war band. With choppa and shield in hand, he can face down any foe, but it is his unique approach to fighting that makes him as deadly with his fists as with either of those tools. He'll knock you down so you can't fight back, and then kick you while you're down. There's no honor among greenskins, there's no such thing as a fair fight, and that's the way he likes it!",
    ],
  },
  [Career.Choppa]: {
    name: 'Orc, Choppa',
    image: '/images/tome/bestiary/choppa.webp',
    lore: [
      "Even the most stable Orc is only a hair's breadth from coming unglued in the heat of battle. It is to the great relief of their opponents and allies alike that most of them manage to keep it together. There are some Orcs that can't be bothered with that sort of thing. These are simple creatures: simply violent, simply well-armed, simply a bloody nightmare to keep from running blindly into the fray. They are among the deadliest of opponents one will ever face in the heat of a melee. These are Choppas, named for their weapon, and their frenzy is to be feared.",
    ],
  },
  [Career.Archmage]: {
    name: 'High Elf, Archmage',
    image: '/images/tome/bestiary/archmage.webp',
    lore: [
      'It is little wonder that the greatest reliquary of Elven magical knowledge also serves to warehouse the finest works of art and literature the world has ever seen. The White Tower of Saphery is not to be mistaken for a simple museum, for it serves as a place of higher learning for the most scholarly of pursuits. It is here that Elves deemed worthy to learn the ancient ways of magic are sent.',
    ],
  },
  [Career.WhiteLion]: {
    name: 'High Elf, White Lion',
    image: '/images/tome/bestiary/white-lion.webp',
    lore: [
      'Given their slight build and inhuman grace, it easy to understand why a casual observer might think an Elf would be less capable in the arts of war compared to stout Dwarfs or robust Humans. The woodsmen of Chrace completely dispel such misconceptions. If their physical presence does not suffice, the monstrous predatory cats these Elves travel with tend to reinforce the point.',
    ],
  },
  [Career.ShadowWarrior]: {
    name: 'High Elf, Shadow Warrior',
    image: '/images/tome/bestiary/shadow-warrior.webp',
    lore: [
      "When Malekith rose up in treacherous revolt against the Phoenix King and his servants, the majority of his followers came from the area of Ulthuan known as Nagarythe. Before the civil war that irrevocably divided the Elven people, Nagarythe is said to have been the greatest of all the kingdoms of Ulthuan. It was from Nagarythe that the first Phoenix King, Aenarion the Defender, held court. There were some Elves of Nagarythe that believed Malekith unfit to rule, and chose instead to support Bel-Shanaar as Aenarion's successor.",
      "Though he was eventually defeated and forced to flee the lands of his birth, Malekith was not without resources. At the end of the civil war, the Sorceresses in the Witch King's service cast a spell that tore fragments of Ulthuan free, thereby forming the Black Arks. The resulting damage to the Island continent resulted in most of Nagarythe being swallowed by the sea, and the Elves that lived there became disinherited nomads.",
    ],
  },
  [Career.SwordMaster]: {
    name: 'High Elf, Swordmaster',
    image: '/images/tome/bestiary/sword-master.webp',
    lore: [
      'It was under the Scholar-King Bel-Korhadris that the White Tower of Saphery was first designed and constructed. Gathering the foremost architects, artisans, and magicians of his age, Bel-Korhadris dedicated vast resources into building what he envisioned as a massive repository of Elven knowledge. His endeavor would take near a millennia to complete, but when finished it would stand as a gathering place for the greatest minds to share the most esoteric histories and lore. The completion of the White Tower ushered in what would later be known as the Second Golden age. It is from this glorious era that the Swordmasters can trace their origins.',
    ],
  },
};
