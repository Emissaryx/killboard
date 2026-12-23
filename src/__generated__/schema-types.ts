export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Any: { input: any; output: any; }
  Byte: { input: any; output: any; }
  DateTime: { input: any; output: any; }
  Duration: { input: any; output: any; }
  Long: { input: any; output: any; }
  Short: { input: any; output: any; }
  URL: { input: any; output: any; }
  UnsignedByte: { input: any; output: any; }
  UnsignedInt: { input: any; output: any; }
  UnsignedLong: { input: any; output: any; }
  UnsignedShort: { input: any; output: any; }
};

export type Ability = SearchContent & {
  __typename?: 'Ability';
  /** @deprecated Use 'info' field instead. */
  abilityType: AbilityType;
  /** @deprecated Use 'info' field instead. */
  actionPointCost: Scalars['UnsignedByte']['output'];
  /** @deprecated Use 'info' field instead. */
  castTime: Scalars['UnsignedInt']['output'];
  /** @deprecated Use 'info' field instead. */
  cooldown: Scalars['UnsignedInt']['output'];
  description?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use 'info' field instead. */
  iconUrl: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  info: AbilityInfo;
  /** @deprecated Use 'info' field instead. */
  labels: Array<Maybe<Scalars['String']['output']>>;
  /** @deprecated Use 'info' field instead. */
  minLevel: Scalars['UnsignedByte']['output'];
  /** @deprecated Use 'info' field instead. */
  minRange: Scalars['UnsignedShort']['output'];
  /** @deprecated Use 'info' field instead. */
  moraleCost: Scalars['UnsignedShort']['output'];
  /** @deprecated Use 'info' field instead. */
  moraleLevel: Scalars['UnsignedByte']['output'];
  name?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use 'info' field instead. */
  range: Scalars['UnsignedShort']['output'];
  /** @deprecated Use 'info' field instead. */
  specialization: Scalars['UnsignedByte']['output'];
};

export type AbilityInfo = SearchContent & {
  __typename?: 'AbilityInfo';
  abilityType: AbilityType;
  actionPointCost: Scalars['UnsignedByte']['output'];
  castTime: Scalars['UnsignedInt']['output'];
  cooldown: Scalars['UnsignedInt']['output'];
  description?: Maybe<Scalars['String']['output']>;
  iconUrl: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  labels: Array<Maybe<Scalars['String']['output']>>;
  minLevel: Scalars['UnsignedByte']['output'];
  minRange: Scalars['UnsignedShort']['output'];
  moraleCost: Scalars['UnsignedShort']['output'];
  moraleLevel: Scalars['UnsignedByte']['output'];
  name?: Maybe<Scalars['String']['output']>;
  range: Scalars['UnsignedShort']['output'];
  /** Mastery path */
  specialization: Scalars['UnsignedByte']['output'];
};


export type AbilityInfoDescriptionArgs = {
  stats: CharacterStatsInput;
};

/** Ability information */
export type AbilityKillDamage = {
  __typename?: 'AbilityKillDamage';
  /** Ability information, if null it was auto attack damage */
  ability?: Maybe<AbilityInfo>;
  /** Total damage dealt by this ability */
  damageAmount: Scalars['UnsignedInt']['output'];
};

export enum AbilityType {
  /** Regular abilities */
  Default = 'DEFAULT',
  /** Unused */
  First = 'FIRST',
  /** Granted abilities */
  Granted = 'GRANTED',
  Guild = 'GUILD',
  /** Morale abilities */
  Morale = 'MORALE',
  /** Passive buffs */
  Passive = 'PASSIVE',
  /** Pet abilities */
  Pet = 'PET',
  /** Tactics */
  Tactic = 'TACTIC',
  TauntGuard = 'TAUNT_GUARD'
}

export type ActiveCharacterHourFilterInput = {
  and?: InputMaybe<Array<ActiveCharacterHourFilterInput>>;
  /** Career */
  career?: InputMaybe<CareerLineOperationFilterInput>;
  /** Character Id */
  characterId?: InputMaybe<IdOperationFilterInput>;
  /** Level during the hour */
  level?: InputMaybe<UnsignedByteOperationFilterInput>;
  or?: InputMaybe<Array<ActiveCharacterHourFilterInput>>;
  /** Realm of the career */
  realm?: InputMaybe<CareerRealmOperationFilterInput>;
};

export type ActiveCharactersPoint = {
  __typename?: 'ActiveCharactersPoint';
  /** Number of active Destruction characters */
  destruction: Scalars['Int']['output'];
  /** Start of the hour (UTC) */
  hour: Scalars['DateTime']['output'];
  /** Number of active Order characters */
  order: Scalars['Int']['output'];
  /** Number of active characters */
  total: Scalars['Int']['output'];
};

/** Defines when a policy shall be executed. */
export enum ApplyPolicy {
  /** After the resolver was executed. */
  AfterResolver = 'AFTER_RESOLVER',
  /** Before the resolver was executed. */
  BeforeResolver = 'BEFORE_RESOLVER',
  /** The policy is applied in the validation step before the execution. */
  Validation = 'VALIDATION'
}

/** Player Archetypes */
export enum Archetype {
  Healer = 'HEALER',
  MeleeDps = 'MELEE_DPS',
  RangedDps = 'RANGED_DPS',
  Tank = 'TANK'
}

/** An armor set in the Old World Armory, with one item set for each career */
export type ArmorSet = {
  __typename?: 'ArmorSet';
  id: Scalars['ID']['output'];
  /** The item sets of this armor set, lowest level first */
  itemSets: Array<ItemSet>;
  /** Armory tier of the set (1-8) */
  tier: Scalars['UnsignedByte']['output'];
};


/** An armor set in the Old World Armory, with one item set for each career */
export type ArmorSetItemSetsArgs = {
  usableByCareer?: InputMaybe<Career>;
};

/** Holds information about one attacker in a kill */
export type Attacker = {
  __typename?: 'Attacker';
  /** Character information */
  character: Character;
  /** Amount of the total damage done by this attacker */
  damagePercent: Scalars['UnsignedByte']['output'];
  /** Guild at the time of the kill */
  guild?: Maybe<Guild>;
  /** Level at the time of the kill */
  level: Scalars['UnsignedByte']['output'];
  /** Renown rank at the time of the kill */
  renownRank: Scalars['UnsignedByte']['output'];
};

export type BattlefieldObjective = Location & SearchContent & {
  __typename?: 'BattlefieldObjective';
  /** The unique identifier of the battlefield objective. */
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  position: Position;
};

/** A battlefield objective's pin on a zone's map */
export type BattlefieldObjectiveMapPoint = Location & MapPoint & {
  __typename?: 'BattlefieldObjectiveMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  allowGutter: Scalars['Boolean']['output'];
  /** Icon set of an objective's or keep's states */
  iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** The battlefield objective */
  objective?: Maybe<BattlefieldObjective>;
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
};

/** A bomb target's pin on a zone's map */
export type BombTargetMapPoint = Location & MapPoint & {
  __typename?: 'BombTargetMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  allowGutter: Scalars['Boolean']['output'];
  /** Icon set of an objective's or keep's states */
  iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
  /** Realm of the bomb target; NEUTRAL is both */
  realm?: Maybe<Realm>;
};

export type BooleanOperationFilterInput = {
  eq?: InputMaybe<Scalars['Boolean']['input']>;
  neq?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Player Careers */
export enum Career {
  /** Archmage */
  Archmage = 'ARCHMAGE',
  /** Black Guard */
  BlackGuard = 'BLACK_GUARD',
  /** Black Orc */
  BlackOrc = 'BLACK_ORC',
  /** Bright Wizard */
  BrightWizard = 'BRIGHT_WIZARD',
  /** Choppa */
  Choppa = 'CHOPPA',
  /** Chosen */
  Chosen = 'CHOSEN',
  /** Disciple of Khaine */
  DiscipleOfKhaine = 'DISCIPLE_OF_KHAINE',
  /** Engineer */
  Engineer = 'ENGINEER',
  /** Iron Breaker */
  IronBreaker = 'IRON_BREAKER',
  /** Knight of the Blazing Sun */
  KnightOfTheBlazingSun = 'KNIGHT_OF_THE_BLAZING_SUN',
  /** Magus */
  Magus = 'MAGUS',
  /** Marauder */
  Marauder = 'MARAUDER',
  /** Rune Priest */
  RunePriest = 'RUNE_PRIEST',
  /** Shadow Warrior */
  ShadowWarrior = 'SHADOW_WARRIOR',
  /** Shaman */
  Shaman = 'SHAMAN',
  /** Slayer */
  Slayer = 'SLAYER',
  /** Sorceress */
  Sorcerer = 'SORCERER',
  /** Squig Herder */
  SquigHerder = 'SQUIG_HERDER',
  /** Sword Master */
  SwordMaster = 'SWORD_MASTER',
  /** Warrior Priest */
  WarriorPriest = 'WARRIOR_PRIEST',
  /** White Lion */
  WhiteLion = 'WHITE_LION',
  /** Witch Elf */
  WitchElf = 'WITCH_ELF',
  /** Witch Hunter */
  WitchHunter = 'WITCH_HUNTER',
  /** Zealot */
  Zealot = 'ZEALOT'
}

/** A career and the number of matching kills it took part in */
export type CareerKillCount = {
  __typename?: 'CareerKillCount';
  /** Career */
  career: Career;
  /** Number of matching kills */
  count: Scalars['Int']['output'];
};

export type CareerLineOperationFilterInput = {
  eq?: InputMaybe<Career>;
  in?: InputMaybe<Array<Career>>;
  neq?: InputMaybe<Career>;
  nin?: InputMaybe<Array<Career>>;
};

export enum CareerMask {
  Archmage = 'ARCHMAGE',
  Blackguard = 'BLACKGUARD',
  BlackOrc = 'BLACK_ORC',
  BrightWizard = 'BRIGHT_WIZARD',
  Choppa = 'CHOPPA',
  Chosen = 'CHOSEN',
  DiscipleOfKhaine = 'DISCIPLE_OF_KHAINE',
  Engineer = 'ENGINEER',
  Ironbreaker = 'IRONBREAKER',
  Knight = 'KNIGHT',
  Magus = 'MAGUS',
  Marauder = 'MARAUDER',
  RunePriest = 'RUNE_PRIEST',
  ShadowWarrior = 'SHADOW_WARRIOR',
  Shaman = 'SHAMAN',
  Slayer = 'SLAYER',
  Sorcerer = 'SORCERER',
  SquigHerder = 'SQUIG_HERDER',
  SwordMaster = 'SWORD_MASTER',
  WarriorPriest = 'WARRIOR_PRIEST',
  WhiteLion = 'WHITE_LION',
  WitchElf = 'WITCH_ELF',
  WitchHunter = 'WITCH_HUNTER',
  Zealot = 'ZEALOT'
}

export type CareerMaskFlagsInput = {
  isArchmage?: InputMaybe<Scalars['Boolean']['input']>;
  isBlackOrc?: InputMaybe<Scalars['Boolean']['input']>;
  isBlackguard?: InputMaybe<Scalars['Boolean']['input']>;
  isBrightWizard?: InputMaybe<Scalars['Boolean']['input']>;
  isChoppa?: InputMaybe<Scalars['Boolean']['input']>;
  isChosen?: InputMaybe<Scalars['Boolean']['input']>;
  isDiscipleOfKhaine?: InputMaybe<Scalars['Boolean']['input']>;
  isEngineer?: InputMaybe<Scalars['Boolean']['input']>;
  isIronbreaker?: InputMaybe<Scalars['Boolean']['input']>;
  isKnight?: InputMaybe<Scalars['Boolean']['input']>;
  isMagus?: InputMaybe<Scalars['Boolean']['input']>;
  isMarauder?: InputMaybe<Scalars['Boolean']['input']>;
  isRunePriest?: InputMaybe<Scalars['Boolean']['input']>;
  isShadowWarrior?: InputMaybe<Scalars['Boolean']['input']>;
  isShaman?: InputMaybe<Scalars['Boolean']['input']>;
  isSlayer?: InputMaybe<Scalars['Boolean']['input']>;
  isSorcerer?: InputMaybe<Scalars['Boolean']['input']>;
  isSquigHerder?: InputMaybe<Scalars['Boolean']['input']>;
  isSwordMaster?: InputMaybe<Scalars['Boolean']['input']>;
  isWarriorPriest?: InputMaybe<Scalars['Boolean']['input']>;
  isWhiteLion?: InputMaybe<Scalars['Boolean']['input']>;
  isWitchElf?: InputMaybe<Scalars['Boolean']['input']>;
  isWitchHunter?: InputMaybe<Scalars['Boolean']['input']>;
  isZealot?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CareerMaskOperationFilterInput = {
  eq?: InputMaybe<CareerMaskFlagsInput>;
  in?: InputMaybe<Array<CareerMaskFlagsInput>>;
  neq?: InputMaybe<CareerMaskFlagsInput>;
  nin?: InputMaybe<Array<CareerMaskFlagsInput>>;
};

export type CareerRealmOperationFilterInput = {
  eq?: InputMaybe<Realm>;
  in?: InputMaybe<Array<Realm>>;
  neq?: InputMaybe<Realm>;
  nin?: InputMaybe<Array<Realm>>;
};

export type Chapter = SearchContent & {
  __typename?: 'Chapter';
  id: Scalars['ID']['output'];
  /** The signed-in user's characters with influence in the chapter, by name. Needs a signed-in user with the game_accounts:read and character_data:read scopes. */
  myCharacters?: Maybe<Array<CharacterInfluence>>;
  name?: Maybe<Scalars['String']['output']>;
  /** Rewards for reaching the chapter's influence tiers. At each tier the player picks one of the rewards their career can use */
  rewards: Array<ChapterInfluenceReward>;
  /** Influence the chapter's first reward takes */
  tier1Influence: Scalars['UnsignedInt']['output'];
  /** Influence the chapter's second reward takes */
  tier2Influence: Scalars['UnsignedInt']['output'];
  /** Influence the chapter's third reward takes */
  tier3Influence: Scalars['UnsignedInt']['output'];
  /** War Journal entries the chapter's influence is earned in */
  warJournalEntries: Array<WarJournalEntry>;
};


export type ChapterMyCharactersArgs = {
  where?: InputMaybe<CharacterInfluenceFilterInput>;
};


export type ChapterRewardsArgs = {
  career?: InputMaybe<Career>;
};

/** An item offered for reaching a chapter's influence tier; the player takes one of the tier's rewards */
export type ChapterInfluenceReward = {
  __typename?: 'ChapterInfluenceReward';
  /** Number of the item given */
  count: Scalars['UnsignedShort']['output'];
  item: Item;
  realm: Realm;
  /** Influence tier (1, 2 or 3) that offers it */
  tier: Scalars['UnsignedByte']['output'];
};

/** A chapter's pin on a zone's map */
export type ChapterMapPoint = Location & MapPoint & {
  __typename?: 'ChapterMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  allowGutter: Scalars['Boolean']['output'];
  /** Chapter number */
  chapterNumber: Scalars['UnsignedByte']['output'];
  /** Icon set of an objective's or keep's states */
  iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
  /** Race of the chapter; also gives its realm */
  race?: Maybe<Faction>;
  /** Highest rank the chapter is for; null is no upper end */
  rankMax?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Lowest rank the chapter is for */
  rankMin: Scalars['UnsignedByte']['output'];
  /** Realm the chapter's ranks are for; NEUTRAL is both */
  realm?: Maybe<Realm>;
  /** Services shown on the tooltip */
  services: Array<HubService>;
};

/** Info about a character */
export type Character = SearchContent & {
  __typename?: 'Character';
  /** The art records the client draws the character's own appearance with (its body before any gear), limited to what this character shows. Each equipped item's are on the item, `items.figurePart` */
  appearanceModel: CharacterAppearanceModel;
  /** Appearance chosen at character creation or the barber (face, hair, colours and racial features), one value each, in the order the client sends them */
  appearanceTraits: Array<Scalars['Int']['output']>;
  /** Career/Class of the character */
  career: Career;
  /** Gender (body type) */
  gender: Gender;
  /** Current Guild membership */
  guildMembership?: Maybe<GuildMember>;
  /** Character Id */
  id: Scalars['ID']['output'];
  /** Items equipped by the character */
  items: Array<CharacterItem>;
  /** Current Level */
  level: Scalars['UnsignedByte']['output'];
  /** Body model chosen at character creation */
  modelId: Scalars['ID']['output'];
  /** First name */
  name: Scalars['String']['output'];
  /** Race */
  race: Race;
  /** Scenario ratings for the character */
  ratings: Array<CharacterRating>;
  /** Current Renown Rank */
  renownRank: Scalars['UnsignedByte']['output'];
  /** The scenarios the character played that started from `from` up to `to`, at most 366 days, each with the character's own scoreboard entry and how their side and the enemy did, and the teammates they played with most. */
  scenarioGames: CharacterScenarioGames;
  /** Whether the character shows its cloak */
  showCloak: Scalars['Boolean']['output'];
  /** Whether the character's cloak shows its guild's heraldry */
  showCloakHeraldry: Scalars['Boolean']['output'];
  /** Whether the character shows its helm */
  showHelm: Scalars['Boolean']['output'];
  /** The character's skirmish scoreboard entries added up a month at a time (UTC), RvR and scenarios apart, over the days from `from` up to `to`. A skirmish counts on the day it ended, within about half an hour of being listed. Days are taken whole, so pass UTC midnights, such as the first of a month. Only months with skirmishes are listed, in order. */
  skirmishMonths: Array<CharacterSkirmishMonth>;
  /** The character's skirmish scoreboard entries added up over the skirmishes matching `where`, for example a period, or only RvR with `scenarioId: { eq: "0" }`. */
  skirmishTotals: SkirmishScoreboardTotals;
};


/** Info about a character */
export type CharacterScenarioGamesArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
};


/** Info about a character */
export type CharacterSkirmishMonthsArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
};


/** Info about a character */
export type CharacterSkirmishTotalsArgs = {
  where?: InputMaybe<SkirmishFilterInput>;
};

/** The art records the client draws a character's own appearance with, its body before any gear: the character art of its model, and the figure parts its appearance traits pick. Each item's part is on the item, `CharacterItem.figurePart`. */
export type CharacterAppearanceModel = {
  __typename?: 'CharacterAppearanceModel';
  /** The character art of the character's model; null when the model names none or the database lacks it */
  characterArt?: Maybe<ModelCharacterArt>;
  /** Name of the character art the character's model is drawn with (monnifs.csv), such as `CMF_Magus_Nude_01`; null when the model names none. When `characterArt` is null, the database lacks it */
  characterArtName?: Maybe<Scalars['String']['output']>;
  /** The figure parts of the character art the character shows, in the art's order: those always drawn, and of each choice group the option the character's appearance traits pick */
  figureParts: Array<ModelFigurePart>;
  /** Ids of figure parts the character art asks for that the database lacks, left out of `figureParts` */
  missingFigurePartIds: Array<Scalars['ID']['output']>;
};

export type CharacterFilterInput = {
  and?: InputMaybe<Array<CharacterFilterInput>>;
  /** Character career */
  careerLine?: InputMaybe<CareerLineOperationFilterInput>;
  /** Character level */
  level?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Character name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<CharacterFilterInput>>;
  /** Character renown rank */
  renownRank?: InputMaybe<UnsignedByteOperationFilterInput>;
};

/** A character's influence in one chapter, and which of its rewards it has claimed */
export type CharacterInfluence = {
  __typename?: 'CharacterInfluence';
  /** The chapter; null if it is no longer in the world data */
  chapter?: Maybe<Chapter>;
  /** Id of the chapter, also when the chapter is no longer in the world data */
  chapterId: Scalars['ID']['output'];
  character: Character;
  /** Influence gained in the chapter */
  influence: Scalars['UnsignedInt']['output'];
  /** Whether the character has claimed the chapter's first reward */
  tier1Claimed: Scalars['Boolean']['output'];
  /** Whether the character has claimed the chapter's second reward */
  tier2Claimed: Scalars['Boolean']['output'];
  /** Whether the character has claimed the chapter's third reward */
  tier3Claimed: Scalars['Boolean']['output'];
};

/** Filters of a character's influence in chapters */
export type CharacterInfluenceFilterInput = {
  and?: InputMaybe<Array<CharacterInfluenceFilterInput>>;
  /** Id of the chapter */
  chapterId?: InputMaybe<IdOperationFilterInput>;
  /** The character */
  character?: InputMaybe<CharacterFilterInput>;
  /** Influence gained in the chapter */
  influence?: InputMaybe<UnsignedIntOperationFilterInput>;
  or?: InputMaybe<Array<CharacterInfluenceFilterInput>>;
  /** Whether the first reward is claimed */
  tier1Claimed?: InputMaybe<BooleanOperationFilterInput>;
  /** Whether the second reward is claimed */
  tier2Claimed?: InputMaybe<BooleanOperationFilterInput>;
  /** Whether the third reward is claimed */
  tier3Claimed?: InputMaybe<BooleanOperationFilterInput>;
};

export type CharacterItem = {
  __typename?: 'CharacterItem';
  /** Item whose look the equipped item takes instead of its own (its model), as the character is drawn; null when it shows its own */
  alternateAppearance?: Maybe<Item>;
  /** Slot where the item is equipped */
  equipSlot: EquipSlot;
  /** The figure part the item is drawn with on the character, whether or not its helm or cloak is shown, with the art switches, textures and tint sets it uses; null when it has none or the database lacks it */
  figurePart?: Maybe<ModelFigurePart>;
  /** Name of the figure part the item is drawn with on the character, as its look's object names it for the character's career (objects.csv), such as `CM_Armor_MA_01_Body`; null for an item without one, such as a held weapon. When `figurePart` is null, the database lacks it */
  figurePartName?: Maybe<Scalars['String']['output']>;
  /** Item info */
  item: Item;
  /** Primary dye applied to the item; null when undyed, so it shows the item's basePrimaryDye */
  primaryDye?: Maybe<Dye>;
  /** Secondary dye applied to the item; null when undyed, so it shows the item's baseSecondaryDye */
  secondaryDye?: Maybe<Dye>;
  talismans: Array<Item>;
  /** Where on the character a trophy is attached, as the client numbers them; null off trophy slots */
  trophyLocation?: Maybe<Scalars['Int']['output']>;
  /** Which attachment point of the trophy location it hangs from; null off trophy slots */
  trophyLocationIndex?: Maybe<Scalars['Int']['output']>;
};

/** A character and the number of matching kills they took part in */
export type CharacterKillCount = {
  __typename?: 'CharacterKillCount';
  /** Character information, null if the character no longer exists */
  character?: Maybe<Character>;
  /** Number of matching kills */
  count: Scalars['Int']['output'];
};

/** A character's progress in a live event, as its live event window shows it in game */
export type CharacterLiveEvent = {
  __typename?: 'CharacterLiveEvent';
  character: Character;
  /** When the character last made progress in the event; null if that wasn't recorded */
  lastProgressedAt?: Maybe<Scalars['DateTime']['output']>;
  liveEvent: LiveEvent;
  /** The character's progress: the share of the event's tasks it has done, out of the last stage's threshold, so a stage is reached when this is at least its threshold */
  progress: Scalars['UnsignedInt']['output'];
  /** The event's three reward stages, in order */
  stages: Array<CharacterLiveEventStage>;
  /** The event's tasks for the character's realm, career and race, by id */
  tasks: Array<CharacterLiveEventTask>;
  /** How many of the event's tasks (those that count) the character has done */
  tasksCompleted: Scalars['UnsignedInt']['output'];
  /** How many of the event's tasks count towards its progress for the character */
  tasksTotal: Scalars['UnsignedInt']['output'];
};

/** A reward stage of a live event, and whether the character has reached and claimed it */
export type CharacterLiveEventStage = {
  __typename?: 'CharacterLiveEventStage';
  /** Whether the character has claimed the stage's reward */
  claimed: Scalars['Boolean']['output'];
  /** Whether the character's progress has reached the stage */
  reached: Scalars['Boolean']['output'];
  /** The progress it takes to reach the stage */
  threshold: Scalars['UnsignedInt']['output'];
};

/** A live event task, with how far the character has got */
export type CharacterLiveEventTask = {
  __typename?: 'CharacterLiveEventTask';
  /** How far the character has got: times done for a task without sub-tasks, sub-tasks done for one with them */
  current: Scalars['UnsignedInt']['output'];
  /** Whether the character has done the task */
  done: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  /** The sub-tasks shown to the character: some only once started or done, and hidden ones never */
  subTasks: Array<CharacterLiveEventTask>;
  /** What the task asks for; null until the task is revealed, some time into the event */
  summary?: Maybe<Scalars['String']['output']>;
  /** Whether the task is only shown, and doesn't count towards the event's progress */
  textOnly: Scalars['Boolean']['output'];
  /** The task's title; null until the task is revealed, some time into the event */
  title?: Maybe<Scalars['String']['output']>;
  /** What current goes up to: the times it takes (1 until the task is revealed), or the sub-tasks that count */
  total: Scalars['UnsignedInt']['output'];
};

/** A quest a character is on or has handed in */
export type CharacterQuest = {
  __typename?: 'CharacterQuest';
  character: Character;
  /** When the character handed the quest in; null if it hasn't, or if that wasn't recorded */
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the character has handed the quest in */
  done: Scalars['Boolean']['output'];
  /** The quest's objectives in order, each with how far the character has got */
  objectives: Array<CharacterQuestObjective>;
  /** The quest; null if it is no longer in the world data */
  quest?: Maybe<Quest>;
};

/** Filters of a character's quests */
export type CharacterQuestFilterInput = {
  and?: InputMaybe<Array<CharacterQuestFilterInput>>;
  /** The character */
  character?: InputMaybe<CharacterFilterInput>;
  /** When the character handed the quest in */
  completedAt?: InputMaybe<DateTimeOperationFilterInput>;
  /** Whether the character has handed the quest in */
  done?: InputMaybe<BooleanOperationFilterInput>;
  or?: InputMaybe<Array<CharacterQuestFilterInput>>;
  /** Id of the quest */
  questId?: InputMaybe<IdOperationFilterInput>;
};

/** An objective of a character's quest, with how far the character has got */
export type CharacterQuestObjective = {
  __typename?: 'CharacterQuestObjective';
  /** Times the character has done it so far (the objective's count is how many it takes) */
  count: Scalars['Int']['output'];
  objective: QuestObjective;
};

/** A character's scenario rating */
export type CharacterRating = {
  __typename?: 'CharacterRating';
  /** Character information */
  character: Character;
  /** When the character's last match rated by this rating ended, if known */
  latestMatch?: Maybe<Scalars['DateTime']['output']>;
  /** Mu */
  mu: Scalars['Float']['output'];
  rating: Scalars['Float']['output'];
  /** Rating type */
  ratingType: RatingType;
  /** Season ID; 0 for the perpetual ratings */
  seasonId: Scalars['ID']['output'];
  /** Sigma */
  sigma: Scalars['Float']['output'];
};

export type CharacterRatingFilterInput = {
  and?: InputMaybe<Array<CharacterRatingFilterInput>>;
  characterId?: InputMaybe<IdOperationFilterInput>;
  mu?: InputMaybe<FloatOperationFilterInput>;
  or?: InputMaybe<Array<CharacterRatingFilterInput>>;
  ratingType?: InputMaybe<RatingTypeOperationFilterInput>;
  seasonId?: InputMaybe<IdOperationFilterInput>;
  sigma?: InputMaybe<FloatOperationFilterInput>;
};

export type CharacterRatingSortInput = {
  mu?: InputMaybe<SortEnumType>;
  sigma?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type CharacterRatingsConnection = {
  __typename?: 'CharacterRatingsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<CharacterRatingsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CharacterRating>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type CharacterRatingsEdge = {
  __typename?: 'CharacterRatingsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CharacterRating;
};

/** One of a character's scenarios, with how their side and the enemy did */
export type CharacterScenarioGame = {
  __typename?: 'CharacterScenarioGame';
  /** Damage */
  damage: ScenarioSide;
  /** Death blows */
  deathBlows: ScenarioSide;
  /** The character's own scoreboard entry */
  entry: ScenarioScoreboardEntry;
  /** Healing of others */
  healingOthers: ScenarioSide;
  /** Protection of others */
  protectionOthers: ScenarioSide;
  /** The scenario */
  scenario: ScenarioRecord;
};

/** A character's scenarios over a period */
export type CharacterScenarioGames = {
  __typename?: 'CharacterScenarioGames';
  /** The character's teammates in the most of the scenarios, most first */
  allies: Array<ScenarioAlly>;
  /** The scenarios, in the order they started */
  games: Array<CharacterScenarioGame>;
};


/** A character's scenarios over a period */
export type CharacterScenarioGamesAlliesArgs = {
  first?: Scalars['Int']['input'];
};

export type CharacterSeasonStatsFilterInput = {
  and?: InputMaybe<Array<CharacterSeasonStatsFilterInput>>;
  or?: InputMaybe<Array<CharacterSeasonStatsFilterInput>>;
};

/** A character's skirmish scoreboard entries of one month added up */
export type CharacterSkirmishMonth = {
  __typename?: 'CharacterSkirmishMonth';
  /** Start of the month (UTC) */
  month: Scalars['DateTime']['output'];
  /** The month's RvR skirmishes */
  rvr: SkirmishScoreboardTotals;
  /** The month's scenario skirmishes */
  scenarios: SkirmishScoreboardTotals;
};

export type CharacterSortInput = {
  level?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
  renownRank?: InputMaybe<SortEnumType>;
};

export type CharacterStatsInput = {
  /** BallisticSkill */
  ballisticSkill: Scalars['Int']['input'];
  /** Intelligence */
  intelligence: Scalars['Int']['input'];
  /** Ability Level */
  level: Scalars['UnsignedByte']['input'];
  /** Main hand weapon DPS */
  mainHand: Scalars['Float']['input'];
  /** Off hand weapon DPS */
  offHand: Scalars['Float']['input'];
  /** Ranged weapon DPS */
  ranged: Scalars['Float']['input'];
  /** Strength */
  strength: Scalars['Int']['input'];
  /** Willpower */
  willpower: Scalars['Int']['input'];
};

/** A connection to a list of items. */
export type CharactersConnection = {
  __typename?: 'CharactersConnection';
  /** A list of edges. */
  edges?: Maybe<Array<CharactersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Character>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type CharactersEdge = {
  __typename?: 'CharactersEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Character;
};

/** A capital city, which can be sieged */
export type City = {
  __typename?: 'City';
  /** The unique identifier of the city */
  id: Scalars['ID']['output'];
  /** The name of the city */
  name: Scalars['String']['output'];
  /** The realm the city belongs to */
  realm: Realm;
};

export type CitySiegeEvent = Event & {
  __typename?: 'CitySiegeEvent';
  endTime?: Maybe<Scalars['DateTime']['output']>;
  name: Scalars['String']['output'];
  startTime: Scalars['DateTime']['output'];
};

/** A city siege started or ended. The realm that wins more of its instances wins it, the defenders on a tie */
export type CitySiegeLogEntry = EventLogEntry & {
  __typename?: 'CitySiegeLogEntry';
  /** The city sieged */
  city?: Maybe<City>;
  /** Realm that defended the city */
  defendingRealm?: Maybe<Realm>;
  /** How many of the siege's instances Destruction won; null when it started */
  destructionInstanceWins?: Maybe<Scalars['Int']['output']>;
  /** Unique identifier of the entry */
  id: Scalars['ID']['output'];
  /** How many of the siege's instances Order won; null when it started */
  orderInstanceWins?: Maybe<Scalars['Int']['output']>;
  /** The city's rating after the siege, 1 to 5; null when it started */
  rating?: Maybe<Scalars['Byte']['output']>;
  /** Realm that attacked, when it started; realm that won, when it ended */
  realm?: Maybe<Realm>;
  /** When the siege started, in its end's entry; null if the server restarted during it */
  siegeStart?: Maybe<Scalars['DateTime']['output']>;
  /** When it happened */
  time: Scalars['DateTime']['output'];
  /** What happened */
  type: EventLogType;
  /** Zone it happened in, if it happened in one */
  zone?: Maybe<Zone>;
};

/** A colour as red, green and blue (0-255) and an intensity */
export type ColorValue = {
  __typename?: 'ColorValue';
  /** Blue, 0-255 */
  blue: Scalars['Int']['output'];
  /** Green, 0-255 */
  green: Scalars['Int']['output'];
  /** Red, green and blue as #rrggbb */
  hex: Scalars['String']['output'];
  /** Intensity, as the client data gives it */
  intensity: Scalars['Int']['output'];
  /** Red, 0-255 */
  red: Scalars['Int']['output'];
};

export enum CraftingItemType {
  Container = 'CONTAINER',
  ContainerDye = 'CONTAINER_DYE',
  ContainerEssence = 'CONTAINER_ESSENCE',
  Curio = 'CURIO',
  Extender = 'EXTENDER',
  Fixer = 'FIXER',
  Fragment = 'FRAGMENT',
  Golddust = 'GOLDDUST',
  Goldweed = 'GOLDWEED',
  GoldEssence = 'GOLD_ESSENCE',
  MagicEssence = 'MAGIC_ESSENCE',
  MainIngredient = 'MAIN_INGREDIENT',
  Multiplier = 'MULTIPLIER',
  Pigment = 'PIGMENT',
  Quicksilver = 'QUICKSILVER',
  Stabilizer = 'STABILIZER',
  Stimulant = 'STIMULANT',
  TalismanContainer = 'TALISMAN_CONTAINER'
}

export type Creature = SearchContent & {
  __typename?: 'Creature';
  id: Scalars['ID']['output'];
  /** The loot groups that can drop from this creature, from the loot tables (not from drops seen), in the order they are rolled: when killed, then when butchered or scavenged. Groups that depend on the looter (a quest, a live event, a requirement) are included and say so */
  lootTable: Array<LootTableGroup>;
  modelName: Scalars['String']['output'];
  name: Scalars['String']['output'];
  /** War Journal entries whose NPC (npcName) is this creature */
  namedInWarJournalEntries: Array<WarJournalEntry>;
  /** Tome of Knowledge Noteworthy Person the creature is; null for none */
  noteworthyPerson?: Maybe<NoteworthyPerson>;
  questsFinisher: Array<Quest>;
  questsStarter: Array<Quest>;
  realm?: Maybe<Realm>;
  spawns: Array<CreatureSpawn>;
  /** Title shown under the creature's name; null for none */
  title?: Maybe<Scalars['String']['output']>;
  /** Items sold by this creature */
  vendorItems?: Maybe<VendorItemsConnection>;
  /** War Journal entry (chapter) the creature is part of; null for none */
  warJournalEntry?: Maybe<WarJournalEntry>;
};


export type CreatureLootTableArgs = {
  includeGeneral?: Scalars['Boolean']['input'];
};


export type CreatureVendorItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type CreatureFilterInput = {
  and?: InputMaybe<Array<CreatureFilterInput>>;
  /** Name */
  name?: InputMaybe<StringOperationFilterInput>;
  /** Tome of Knowledge Noteworthy Person the creature is; null for none */
  noteworthyPersonId?: InputMaybe<IdOperationFilterInput>;
  or?: InputMaybe<Array<CreatureFilterInput>>;
  /** Realm */
  realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Title shown under the creature's name */
  title?: InputMaybe<StringOperationFilterInput>;
  /** War Journal entry (chapter) the creature is part of; null for none */
  warJournalEntryId?: InputMaybe<IdOperationFilterInput>;
  /** Zones */
  zones?: InputMaybe<ListIdOperationFilterInput>;
};

/** Damage dealt by a creature */
export type CreatureKillDamage = KillDamageSource & {
  __typename?: 'CreatureKillDamage';
  /** By ability */
  abilities: Array<AbilityKillDamage>;
  /** The creature doing the damage */
  attacker?: Maybe<Creature>;
  /** Damage amount */
  damageAmount: Scalars['UnsignedInt']['output'];
};

export type CreatureSortInput = {
  id?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
  /** Realm */
  realm?: InputMaybe<SortEnumType>;
  /** Title shown under the creature's name */
  title?: InputMaybe<SortEnumType>;
  /** Zone */
  zone?: InputMaybe<SortEnumType>;
};

export type CreatureSpawn = {
  __typename?: 'CreatureSpawn';
  creature: Creature;
  id: Scalars['ID']['output'];
  /** Position Info */
  position: Position;
  /** Zone Info */
  zone: Zone;
};

/** A connection to a list of items. */
export type CreaturesConnection = {
  __typename?: 'CreaturesConnection';
  /** A list of edges. */
  edges?: Maybe<Array<CreaturesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Creature>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type CreaturesEdge = {
  __typename?: 'CreaturesEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Creature;
};

export type DateTimeOperationFilterInput = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  neq?: InputMaybe<Scalars['DateTime']['input']>;
  ngt?: InputMaybe<Scalars['DateTime']['input']>;
  ngte?: InputMaybe<Scalars['DateTime']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  nlt?: InputMaybe<Scalars['DateTime']['input']>;
  nlte?: InputMaybe<Scalars['DateTime']['input']>;
};

/** How the values of a sample are spread, over the whole sample rather than a page of it */
export type Distribution = {
  __typename?: 'Distribution';
  /** The sample counted in bins of a width, aligned to multiples of it, from the bin of the smallest value to the bin of the largest (empty bins between them included). At most 200 bins. */
  histogram: Array<HistogramBin>;
  /** Largest value; null if the sample is empty */
  max?: Maybe<Scalars['Float']['output']>;
  /** Mean of the values; null if the sample is empty */
  mean?: Maybe<Scalars['Float']['output']>;
  /** Smallest value; null if the sample is empty */
  min?: Maybe<Scalars['Float']['output']>;
  /** The value below which each fraction of the sample lies, interpolated linearly between the two closest values (as SQL's PERCENTILE_CONT). Empty if the sample is. */
  percentiles: Array<Percentile>;
  /** Number of values in the sample */
  sampleCount: Scalars['Int']['output'];
};


/** How the values of a sample are spread, over the whole sample rather than a page of it */
export type DistributionHistogramArgs = {
  binWidth: Scalars['Float']['input'];
};


/** How the values of a sample are spread, over the whole sample rather than a page of it */
export type DistributionPercentilesArgs = {
  at?: Array<Scalars['Float']['input']>;
};

/** A connection to a list of items. */
export type DropsFromCreaturesConnection = {
  __typename?: 'DropsFromCreaturesConnection';
  /** A list of edges. */
  edges?: Maybe<Array<DropsFromCreaturesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Creature>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type DropsFromCreaturesEdge = {
  __typename?: 'DropsFromCreaturesEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Creature;
};

/** A connection to a list of items. */
export type DropsFromGameObjectsConnection = {
  __typename?: 'DropsFromGameObjectsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<DropsFromGameObjectsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<GameObject>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type DropsFromGameObjectsEdge = {
  __typename?: 'DropsFromGameObjectsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: GameObject;
};

export type DurationOperationFilterInput = {
  eq?: InputMaybe<Scalars['Duration']['input']>;
  gt?: InputMaybe<Scalars['Duration']['input']>;
  gte?: InputMaybe<Scalars['Duration']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Duration']['input']>>>;
  lt?: InputMaybe<Scalars['Duration']['input']>;
  lte?: InputMaybe<Scalars['Duration']['input']>;
  neq?: InputMaybe<Scalars['Duration']['input']>;
  ngt?: InputMaybe<Scalars['Duration']['input']>;
  ngte?: InputMaybe<Scalars['Duration']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Duration']['input']>>>;
  nlt?: InputMaybe<Scalars['Duration']['input']>;
  nlte?: InputMaybe<Scalars['Duration']['input']>;
};

/** A colour of the client's equipment palette (tintpalette_equipment.csv), which items are coloured and dyed with */
export type Dye = {
  __typename?: 'Dye';
  /** Diffuse colour */
  diffuse: ColorValue;
  /** Dye id */
  id: Scalars['ID']['output'];
  /** Dye name */
  name: Scalars['String']['output'];
  /** Price in brass of the dye at dye merchants; null when they don't sell it */
  price?: Maybe<Scalars['Int']['output']>;
  /** Races the palette marks the dye for (its race columns, whose use in the client is unconfirmed) */
  races: Array<Race>;
  /** Specular colour */
  specular: ColorValue;
};

/** Character equipment slots */
export enum EquipSlot {
  Back = 'BACK',
  Belt = 'BELT',
  Body = 'BODY',
  Boots = 'BOOTS',
  EitherHand = 'EITHER_HAND',
  Event = 'EVENT',
  Gloves = 'GLOVES',
  Helm = 'HELM',
  Jewellery1 = 'JEWELLERY1',
  Jewellery2 = 'JEWELLERY2',
  Jewellery3 = 'JEWELLERY3',
  Jewellery4 = 'JEWELLERY4',
  MainHand = 'MAIN_HAND',
  None = 'NONE',
  OffHand = 'OFF_HAND',
  Pocket1 = 'POCKET1',
  Pocket2 = 'POCKET2',
  RangedWeapon = 'RANGED_WEAPON',
  Shoulder = 'SHOULDER',
  Standard = 'STANDARD',
  Trophy1 = 'TROPHY1',
  Trophy2 = 'TROPHY2',
  Trophy3 = 'TROPHY3',
  Trophy4 = 'TROPHY4',
  Trophy5 = 'TROPHY5'
}

export type EquipSlotOperationFilterInput = {
  eq?: InputMaybe<EquipSlot>;
  in?: InputMaybe<Array<EquipSlot>>;
  neq?: InputMaybe<EquipSlot>;
  nin?: InputMaybe<Array<EquipSlot>>;
};

export type Event = {
  endTime?: Maybe<Scalars['DateTime']['output']>;
  name: Scalars['String']['output'];
  startTime: Scalars['DateTime']['output'];
};

/** A connection to a list of items. */
export type EventLogConnection = {
  __typename?: 'EventLogConnection';
  /** A list of edges. */
  edges?: Maybe<Array<EventLogEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<EventLogEntry>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type EventLogEdge = {
  __typename?: 'EventLogEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: EventLogEntry;
};

/** Something that happened on the server, such as a keep taken or a scenario ended. Each kind of entry is a type of its own with what only it has */
export type EventLogEntry = {
  /** Unique identifier of the entry */
  id: Scalars['ID']['output'];
  /** Realm that did it or won, if one did; each type of entry says which */
  realm?: Maybe<Realm>;
  /** When it happened */
  time: Scalars['DateTime']['output'];
  /** What happened */
  type: EventLogType;
  /** Zone it happened in, if it happened in one */
  zone?: Maybe<Zone>;
};

export type EventLogEntryFilterInput = {
  and?: InputMaybe<Array<EventLogEntryFilterInput>>;
  /** Instance of the scenario it is about */
  instanceId?: InputMaybe<IdOperationFilterInput>;
  or?: InputMaybe<Array<EventLogEntryFilterInput>>;
  /** Realm that did it or won */
  realm?: InputMaybe<NullableOfRealmsOperationFilterInput>;
  /** When it happened */
  time?: InputMaybe<DateTimeOperationFilterInput>;
  /** What happened */
  type?: InputMaybe<EventLogTypeOperationFilterInput>;
  /** Zone it happened in */
  zoneId?: InputMaybe<IdOperationFilterInput>;
};

/** What an event log entry tells happened */
export enum EventLogType {
  /** A city siege ended; the entry's realm won */
  CitySiegeEnded = 'CITY_SIEGE_ENDED',
  /** A city siege started; the entry's realm attacks */
  CitySiegeStarted = 'CITY_SIEGE_STARTED',
  /** The siege of a fortress ended; the entry's realm won */
  FortressSiegeEnded = 'FORTRESS_SIEGE_ENDED',
  /** The siege of a fortress started; the entry's realm attacks */
  FortressSiegeStarted = 'FORTRESS_SIEGE_STARTED',
  /** A realm took a keep by killing its lord; the entry's realm took it */
  KeepCaptured = 'KEEP_CAPTURED',
  /** A live event ended */
  LiveEventEnded = 'LIVE_EVENT_ENDED',
  /** A live event started */
  LiveEventStarted = 'LIVE_EVENT_STARTED',
  /** A scenario ended; the entry's realm won, none for a draw */
  ScenarioEnded = 'SCENARIO_ENDED',
  /** A scenario started. It is logged when the scenario ends, so it can appear after entries newer than it */
  ScenarioStarted = 'SCENARIO_STARTED',
  /** A Zandri expedition ended; the entry's realm won, none if it closed without a winner */
  ZandriExpeditionEnded = 'ZANDRI_EXPEDITION_ENDED',
  /** A Zandri expedition started */
  ZandriExpeditionStarted = 'ZANDRI_EXPEDITION_STARTED',
  /** An RvR zone opened for capture */
  ZoneContested = 'ZONE_CONTESTED',
  /** An RvR zone locked; the entry's realm won it, none for a draw */
  ZoneLocked = 'ZONE_LOCKED'
}

export type EventLogTypeOperationFilterInput = {
  eq?: InputMaybe<EventLogType>;
  in?: InputMaybe<Array<EventLogType>>;
  neq?: InputMaybe<EventLogType>;
  nin?: InputMaybe<Array<EventLogType>>;
};

/** A race as the map points name it: greenskins are one race */
export enum Faction {
  Chaos = 'CHAOS',
  DarkElf = 'DARK_ELF',
  Dwarf = 'DWARF',
  Empire = 'EMPIRE',
  Greenskin = 'GREENSKIN',
  HighElf = 'HIGH_ELF'
}

export type FallKillDamage = KillDamageSource & {
  __typename?: 'FallKillDamage';
  /** Ability information */
  ability?: Maybe<AbilityInfo>;
  /** Damage amount */
  damageAmount: Scalars['UnsignedInt']['output'];
};

export type FloatOperationFilterInput = {
  eq?: InputMaybe<Scalars['Float']['input']>;
  gt?: InputMaybe<Scalars['Float']['input']>;
  gte?: InputMaybe<Scalars['Float']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Float']['input']>>>;
  lt?: InputMaybe<Scalars['Float']['input']>;
  lte?: InputMaybe<Scalars['Float']['input']>;
  neq?: InputMaybe<Scalars['Float']['input']>;
  ngt?: InputMaybe<Scalars['Float']['input']>;
  ngte?: InputMaybe<Scalars['Float']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Float']['input']>>>;
  nlt?: InputMaybe<Scalars['Float']['input']>;
  nlte?: InputMaybe<Scalars['Float']['input']>;
};

/** A fortress at the end of a tier 4 campaign */
export type Fortress = {
  __typename?: 'Fortress';
  /** The unique identifier of the fortress */
  id: Scalars['ID']['output'];
  /** The name of the fortress */
  name: Scalars['String']['output'];
  /** The realm that defends the fortress */
  realm: Realm;
  /** The zone the fortress is in */
  zone?: Maybe<Zone>;
};

/** The siege of a fortress started or ended */
export type FortressSiegeLogEntry = EventLogEntry & {
  __typename?: 'FortressSiegeLogEntry';
  /** Realm that defended the fortress */
  defendingRealm?: Maybe<Realm>;
  /** The fortress sieged */
  fortress?: Maybe<Fortress>;
  /** Unique identifier of the entry */
  id: Scalars['ID']['output'];
  /** Realm that attacked, when it started; realm that won, when it ended */
  realm?: Maybe<Realm>;
  /** When it happened */
  time: Scalars['DateTime']['output'];
  /** What happened */
  type: EventLogType;
  /** Zone it happened in, if it happened in one */
  zone?: Maybe<Zone>;
};

/** One of the signed-in user's game accounts */
export type GameAccount = {
  __typename?: 'GameAccount';
  /** The account's characters, by name */
  characters: Array<Character>;
  /** The name the user signs in to the game with, when their account gives it */
  name?: Maybe<Scalars['String']['output']>;
};

export type GameObject = SearchContent & {
  __typename?: 'GameObject';
  id: Scalars['ID']['output'];
  /** The loot groups that can drop from this game object when used, from the loot tables (not from drops seen), in the order they are rolled. Groups that depend on the looter (a quest, a live event, a requirement) are included and say so */
  lootTable: Array<LootTableGroup>;
  modelName?: Maybe<Scalars['String']['output']>;
  /** The name of the Game Object */
  name: Scalars['String']['output'];
  questsFinisher: Array<Quest>;
  questsStarter: Array<Quest>;
  spawns: Array<GameObjectSpawn>;
};


export type GameObjectLootTableArgs = {
  includeGeneral?: Scalars['Boolean']['input'];
};

export type GameObjectProtoFilterInput = {
  and?: InputMaybe<Array<GameObjectProtoFilterInput>>;
  /** Name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<GameObjectProtoFilterInput>>;
};

export type GameObjectProtoSortInput = {
  id?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
};

export type GameObjectSpawn = {
  __typename?: 'GameObjectSpawn';
  gameObject?: Maybe<GameObject>;
  id: Scalars['ID']['output'];
  /** Position Info */
  position: Position;
  /** Zone Info */
  zone: Zone;
};

/** A connection to a list of items. */
export type GameObjectsConnection = {
  __typename?: 'GameObjectsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<GameObjectsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<GameObject>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type GameObjectsEdge = {
  __typename?: 'GameObjectsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: GameObject;
};

/** Character gender (body type) */
export enum Gender {
  /** Female */
  Female = 'FEMALE',
  /** Male */
  Male = 'MALE'
}

export type Guild = SearchContent & {
  __typename?: 'Guild';
  /** Recruiting brief description */
  briefDescription: Scalars['String']['output'];
  /** Recruiting description */
  description: Scalars['String']['output'];
  /** Guild heraldry */
  heraldry: GuildHeraldry;
  /** Guild Id */
  id: Scalars['ID']['output'];
  /** Guild leader */
  leader?: Maybe<Character>;
  /** Guild level */
  level: Scalars['UnsignedByte']['output'];
  /** Guild members */
  members?: Maybe<MembersConnection>;
  /** Guild name */
  name: Scalars['String']['output'];
  /** Guild ranks */
  ranks: Array<GuildRank>;
  /** Guild realm */
  realm: Realm;
};


export type GuildMembersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type GuildFeudFilterInput = {
  guild1Id: Scalars['ID']['input'];
  guild2Id: Scalars['ID']['input'];
};

export type GuildFilterInput = {
  and?: InputMaybe<Array<GuildFilterInput>>;
  /** Guild level */
  level?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Guild name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<GuildFilterInput>>;
  /** Guild realm */
  realm?: InputMaybe<RealmsOperationFilterInput>;
};

export type GuildHeraldry = {
  __typename?: 'GuildHeraldry';
  /**
   * Primary Color
   * @deprecated Use primaryColor instead, which has the colour's values
   */
  color1: Scalars['Int']['output'];
  /**
   * Secondary Color
   * @deprecated Use secondaryColor instead, which has the colour's values
   */
  color2: Scalars['Int']['output'];
  /**
   * Emblem
   * @deprecated Use emblemDetails instead
   */
  emblem: Scalars['Int']['output'];
  /** Emblem */
  emblemDetails?: Maybe<HeraldryEmblem>;
  /**
   * Pattern
   * @deprecated Use patternDetails instead
   */
  pattern: Scalars['Int']['output'];
  /** Background pattern */
  patternDetails?: Maybe<HeraldryPattern>;
  /** Primary colour */
  primaryColor?: Maybe<HeraldryColor>;
  /** Secondary colour */
  secondaryColor?: Maybe<HeraldryColor>;
  /** Shape */
  shape: Scalars['Int']['output'];
};

export type GuildInfoSortInput = {
  level?: InputMaybe<SortEnumType>;
  memberCount?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
};

/** A guild and the number of matching kills it took part in */
export type GuildKillCount = {
  __typename?: 'GuildKillCount';
  /** Number of matching kills */
  count: Scalars['Int']['output'];
  /** Guild information, null if the guild no longer exists */
  guild?: Maybe<Guild>;
};

export type GuildMember = {
  __typename?: 'GuildMember';
  /** Character info */
  character: Character;
  /** Guild */
  guild: Guild;
  /** Guild rank */
  rank: GuildRank;
};

export type GuildRank = {
  __typename?: 'GuildRank';
  /** Rank name */
  name: Scalars['String']['output'];
  /** Rank id */
  rank: Scalars['UnsignedByte']['output'];
};

/** A guild that fought the guild asked about, with the kills between them */
export type GuildRival = {
  __typename?: 'GuildRival';
  /** Members of the guild asked about killed by members of the rival guild */
  deaths: Scalars['Int']['output'];
  /** The rival guild, null if it no longer exists */
  guild?: Maybe<Guild>;
  /** Id of the rival guild */
  guildId: Scalars['ID']['output'];
  /** Members of the rival guild killed by members of the guild asked about */
  kills: Scalars['Int']['output'];
};

export enum GuildRivalOrder {
  /** The guilds that killed the guild asked about the most */
  Deaths = 'DEATHS',
  /** The guilds the guild asked about killed the most */
  Kills = 'KILLS'
}

/** A connection to a list of items. */
export type GuildsConnection = {
  __typename?: 'GuildsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<GuildsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Guild>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type GuildsEdge = {
  __typename?: 'GuildsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Guild;
};

/** A colour of guild heraldry (heraldry_colors.csv) */
export type HeraldryColor = {
  __typename?: 'HeraldryColor';
  /** Diffuse colour */
  diffuse: ColorValue;
  /** Colour id */
  id: Scalars['ID']['output'];
  /** Internal name; not shown in game */
  name: Scalars['String']['output'];
  /** Races the heraldry editor offers the colour to */
  races: Array<Race>;
  /** Specular colour */
  specular: ColorValue;
};

/** An emblem of guild heraldry (heraldry_emblems.csv) */
export type HeraldryEmblem = {
  __typename?: 'HeraldryEmblem';
  /** Figleaf figure part the client draws for the emblem; null for one it doesn't offer */
  figurePartId?: Maybe<Scalars['ID']['output']>;
  /** Groups the variants of one emblem (Ahriman - 01 to 04 share one); its use in the client is unconfirmed */
  group: Scalars['Int']['output'];
  /** Emblem id */
  id: Scalars['ID']['output'];
  /** Internal name; not shown in game */
  name: Scalars['String']['output'];
  /** Races the heraldry editor offers the emblem to */
  races: Array<Race>;
};

/** A background pattern of guild heraldry (heraldry_patterns.csv), drawn on one banner shape */
export type HeraldryPattern = {
  __typename?: 'HeraldryPattern';
  /** Figleaf figure part the client draws for the pattern; null for one it doesn't offer */
  figurePartId?: Maybe<Scalars['ID']['output']>;
  /** Pattern id */
  id: Scalars['ID']['output'];
  /** Internal name; not shown in game */
  name: Scalars['String']['output'];
  /** Races the heraldry editor offers the pattern to */
  races: Array<Race>;
  /** Banner shape (1-5) the pattern is drawn on */
  shape: Scalars['Int']['output'];
};

export type HistogramBin = {
  __typename?: 'HistogramBin';
  /** Number of values in the bin */
  count: Scalars['Int']['output'];
  /** Smallest value in the bin */
  from: Scalars['Float']['output'];
  /** The bin's values are below this */
  to: Scalars['Float']['output'];
};

/** A service a chapter's or war camp's map pin lists */
export enum HubService {
  ApprenticeCareerTrainer = 'APPRENTICE_CAREER_TRAINER',
  ApprenticeRenownTrainer = 'APPRENTICE_RENOWN_TRAINER',
  Auctioneer = 'AUCTIONEER',
  CareerTrainer = 'CAREER_TRAINER',
  CraftSupplyMerchant = 'CRAFT_SUPPLY_MERCHANT',
  FlightMaster = 'FLIGHT_MASTER',
  GeneralMerchants = 'GENERAL_MERCHANTS',
  Healer = 'HEALER',
  KillCollector = 'KILL_COLLECTOR',
  Mailbox = 'MAILBOX',
  Quartermaster = 'QUARTERMASTER',
  RallyMaster = 'RALLY_MASTER',
  RecruitsEmblemMerchant = 'RECRUITS_EMBLEM_MERCHANT',
  RecruitsMedallionMerchant = 'RECRUITS_MEDALLION_MERCHANT',
  RenownGearMerchant = 'RENOWN_GEAR_MERCHANT',
  RenownTrainer = 'RENOWN_TRAINER',
  SiegeWeaponMerchant = 'SIEGE_WEAPON_MERCHANT',
  TradeskillTrainers = 'TRADESKILL_TRAINERS'
}

export type Icon = {
  __typename?: 'Icon';
  /** Icon Id */
  id: Scalars['ID']['output'];
  /** Name */
  name: Scalars['String']['output'];
  /** URL to image file */
  url?: Maybe<Scalars['String']['output']>;
};

export type IdOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
};

export type InfluenceEntryFilterInput = {
  and?: InputMaybe<Array<InfluenceEntryFilterInput>>;
  /** Name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<InfluenceEntryFilterInput>>;
};

export type InfluenceEntrySortInput = {
  id?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
};

export type Instance = SearchContent & {
  __typename?: 'Instance';
  /** Encounters */
  encounters?: Maybe<Array<Maybe<InstanceEncounter>>>;
  /** Id */
  id: Scalars['ID']['output'];
  /** Name */
  name: Scalars['String']['output'];
  /** Zone information */
  zone: Zone;
};

export type InstanceEncounter = {
  __typename?: 'InstanceEncounter';
  /** Id */
  id: Scalars['ID']['output'];
  /** Name */
  name: Scalars['String']['output'];
};

export type InstanceEncounterRun = {
  __typename?: 'InstanceEncounterRun';
  /** If the encounter was completed */
  completed: Scalars['Boolean']['output'];
  /** Total deaths during the run */
  deaths: Scalars['Int']['output'];
  /** Duration of the run in seconds */
  duration: Scalars['Duration']['output'];
  /** Encounter info */
  encounter?: Maybe<InstanceEncounter>;
  /** The Id of the encounter */
  encounterId: Scalars['ID']['output'];
  /** End time of the run */
  end: Scalars['DateTime']['output'];
  /** The unique id of the run */
  id: Scalars['ID']['output'];
  /** Instance information */
  instance: Instance;
  /** The Id of the instance */
  instanceId: Scalars['ID']['output'];
  /** The Id of the instance run */
  instanceRunId: Scalars['ID']['output'];
  /** Scoreboard entries */
  scoreboardEntries: Array<InstanceEncounterRunScoreboardEntry>;
  /** Start time of the run */
  start: Scalars['DateTime']['output'];
};

export type InstanceEncounterRunFilterInput = {
  and?: InputMaybe<Array<InstanceEncounterRunFilterInput>>;
  averageItemRating?: InputMaybe<FloatOperationFilterInput>;
  completed?: InputMaybe<BooleanOperationFilterInput>;
  encounterId?: InputMaybe<IdOperationFilterInput>;
  end?: InputMaybe<DateTimeOperationFilterInput>;
  id?: InputMaybe<IdOperationFilterInput>;
  instanceId?: InputMaybe<IdOperationFilterInput>;
  maxItemRating?: InputMaybe<UnsignedIntOperationFilterInput>;
  minItemRating?: InputMaybe<UnsignedIntOperationFilterInput>;
  or?: InputMaybe<Array<InstanceEncounterRunFilterInput>>;
  scoreboardEntryCount?: InputMaybe<IntOperationFilterInput>;
  start?: InputMaybe<DateTimeOperationFilterInput>;
  totalDeaths?: InputMaybe<LongOperationFilterInput>;
};

export type InstanceEncounterRunScoreboardEntry = {
  __typename?: 'InstanceEncounterRunScoreboardEntry';
  /** Archetype at the time of the run */
  archetype: Archetype;
  /** Career at the time of the run */
  career: Career;
  /** Character information */
  character: Character;
  /** Damage */
  damage: Scalars['UnsignedInt']['output'];
  /** Damage Received */
  damageReceived: Scalars['UnsignedInt']['output'];
  /** Deaths */
  deaths: Scalars['UnsignedInt']['output'];
  /** Guild at the time of the run */
  guild?: Maybe<Guild>;
  /** Healing */
  healing: Scalars['UnsignedInt']['output'];
  /** Healing of others */
  healingOthers: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  healingReceived: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  healingSelf: Scalars['UnsignedInt']['output'];
  /** Total item rating */
  itemRating: Scalars['UnsignedInt']['output'];
  /** Damage contributing to kills */
  killDamage: Scalars['UnsignedInt']['output'];
  /** Level at the time of the run */
  level: Scalars['UnsignedByte']['output'];
  /** Damage Prevented */
  protection: Scalars['UnsignedInt']['output'];
  /** Protection of others */
  protectionOthers: Scalars['UnsignedInt']['output'];
  /** Protection Received */
  protectionReceived: Scalars['UnsignedInt']['output'];
  /** Protection of self */
  protectionSelf: Scalars['UnsignedInt']['output'];
  /** Renown rank at the time of the run */
  renownRank: Scalars['UnsignedByte']['output'];
  /** Resurrections */
  resurrectionsDone: Scalars['UnsignedInt']['output'];
};

export type InstanceEncounterRunSortInput = {
  end?: InputMaybe<SortEnumType>;
  start?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type InstanceEncounterRunsConnection = {
  __typename?: 'InstanceEncounterRunsConnection';
  /** Average deaths of all matching runs */
  averageDeaths: Scalars['Float']['output'];
  /** Average duration of all matching runs */
  averageDuration: Scalars['Duration']['output'];
  /** Number of completed runs of all matching runs */
  completedCount: Scalars['Int']['output'];
  /** A list of edges. */
  edges?: Maybe<Array<InstanceEncounterRunsEdge>>;
  /** Max duration of all matching runs */
  maxDuration: Scalars['Duration']['output'];
  /** Median deaths of all matching runs */
  medianDeaths: Scalars['Int']['output'];
  /** Median duration of all matching runs */
  medianDuration: Scalars['Duration']['output'];
  /** Min duration of all matching runs */
  minDuration: Scalars['Duration']['output'];
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<InstanceEncounterRun>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type InstanceEncounterRunsEdge = {
  __typename?: 'InstanceEncounterRunsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: InstanceEncounterRun;
};

/** How the recorded runs of an instance encounter over a period went, counted over all of them rather than a page of runs. A run is one attempt at the encounter, ending in a kill (completed) or a wipe. */
export type InstanceEncounterSummary = {
  __typename?: 'InstanceEncounterSummary';
  /** Recorded runs in the period, completed or not */
  attempts: Scalars['Int']['output'];
  /** Recorded runs in the period that completed the encounter */
  completed: Scalars['Int']['output'];
  /** Deaths of all players in each summarised run */
  deaths: Distribution;
  /** Duration of the summarised runs, in seconds */
  durationSeconds: Distribution;
  /** The encounter */
  encounter?: Maybe<InstanceEncounter>;
  /** Id of the encounter within the instance */
  encounterId: Scalars['ID']['output'];
  /** Id of the instance */
  instanceId: Scalars['ID']['output'];
  /** Runs summarised: the completed ones, or every attempt when wipes are included */
  runs: Scalars['Int']['output'];
  /** Summarised runs without a recorded scoreboard, left out of deaths */
  unknownDeaths: Scalars['Int']['output'];
  /** Summarised runs without a recorded end, left out of durationSeconds */
  unknownDurations: Scalars['Int']['output'];
};

export type InstanceFilterInput = {
  and?: InputMaybe<Array<InstanceFilterInput>>;
  id?: InputMaybe<IdOperationFilterInput>;
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<InstanceFilterInput>>;
};

export type InstanceRun = {
  __typename?: 'InstanceRun';
  /** If all encounters have been completed */
  completed: Scalars['Boolean']['output'];
  /** Total deaths during the run */
  deaths: Scalars['Int']['output'];
  /** Duration of the run in seconds */
  duration: Scalars['Duration']['output'];
  /** Encounters */
  encounters: Array<InstanceEncounterRun>;
  /** End time of the run */
  end: Scalars['DateTime']['output'];
  /** The unique id of the run */
  id: Scalars['ID']['output'];
  /** Instance information */
  instance: Instance;
  /** The id of the instance */
  instanceId: Scalars['ID']['output'];
  /** Scoreboard entries */
  scoreboardEntries: Array<InstanceRunScoreboardEntry>;
  /** Start time of the run */
  start: Scalars['DateTime']['output'];
};

export type InstanceRunFilterInput = {
  and?: InputMaybe<Array<InstanceRunFilterInput>>;
  averageItemRating?: InputMaybe<FloatOperationFilterInput>;
  completed?: InputMaybe<BooleanOperationFilterInput>;
  completedEncounters?: InputMaybe<IntOperationFilterInput>;
  end?: InputMaybe<DateTimeOperationFilterInput>;
  id?: InputMaybe<IdOperationFilterInput>;
  instanceId?: InputMaybe<IdOperationFilterInput>;
  maxItemRating?: InputMaybe<UnsignedIntOperationFilterInput>;
  minItemRating?: InputMaybe<UnsignedIntOperationFilterInput>;
  or?: InputMaybe<Array<InstanceRunFilterInput>>;
  scoreboardEntryCount?: InputMaybe<IntOperationFilterInput>;
  start?: InputMaybe<DateTimeOperationFilterInput>;
  totalDeaths?: InputMaybe<LongOperationFilterInput>;
};

export type InstanceRunScoreboardEntry = {
  __typename?: 'InstanceRunScoreboardEntry';
  /** Archetype at the time of the run */
  archetype: Archetype;
  /** Career at the time of the run */
  career: Career;
  /** Character information */
  character: Character;
  /** Damage */
  damage: Scalars['UnsignedInt']['output'];
  /** Damage Received */
  damageReceived: Scalars['UnsignedInt']['output'];
  /** Deaths */
  deaths: Scalars['UnsignedInt']['output'];
  /** Guild at the time of the run */
  guild?: Maybe<Guild>;
  /** Healing */
  healing: Scalars['UnsignedInt']['output'];
  /** Healing of others */
  healingOthers: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  healingReceived: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  healingSelf: Scalars['UnsignedInt']['output'];
  /** Total item rating */
  itemRating: Scalars['UnsignedInt']['output'];
  /** Damage contributing to kills */
  killDamage: Scalars['UnsignedInt']['output'];
  /** Level at the time of the run */
  level: Scalars['UnsignedByte']['output'];
  /** Damage Prevented */
  protection: Scalars['UnsignedInt']['output'];
  /** Protection of others */
  protectionOthers: Scalars['UnsignedInt']['output'];
  /** Protection Received */
  protectionReceived: Scalars['UnsignedInt']['output'];
  /** Protection of self */
  protectionSelf: Scalars['UnsignedInt']['output'];
  /** Renown rank at the time of the run */
  renownRank: Scalars['UnsignedByte']['output'];
  /** Resurrections */
  resurrectionsDone: Scalars['UnsignedInt']['output'];
};

export type InstanceRunSortInput = {
  end?: InputMaybe<SortEnumType>;
  start?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type InstanceRunsConnection = {
  __typename?: 'InstanceRunsConnection';
  /** Average deaths of all matching runs */
  averageDeaths: Scalars['Float']['output'];
  /** Average duration of all matching runs */
  averageDuration: Scalars['Duration']['output'];
  /** Number of completed runs of all matching runs */
  completedCount: Scalars['Int']['output'];
  /** A list of edges. */
  edges?: Maybe<Array<InstanceRunsEdge>>;
  /** Max duration of all matching runs */
  maxDuration: Scalars['Duration']['output'];
  /** Median deaths of all matching runs */
  medianDeaths: Scalars['Int']['output'];
  /** Median duration of all matching runs */
  medianDuration: Scalars['Duration']['output'];
  /** Min duration of all matching runs */
  minDuration: Scalars['Duration']['output'];
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<InstanceRun>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type InstanceRunsEdge = {
  __typename?: 'InstanceRunsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: InstanceRun;
};

export type InstanceSortInput = {
  id?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type InstancesConnection = {
  __typename?: 'InstancesConnection';
  /** A list of edges. */
  edges?: Maybe<Array<InstancesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Instance>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type InstancesEdge = {
  __typename?: 'InstancesEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Instance;
};

export type IntOperationFilterInput = {
  eq?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  neq?: InputMaybe<Scalars['Int']['input']>;
  ngt?: InputMaybe<Scalars['Int']['input']>;
  ngte?: InputMaybe<Scalars['Int']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  nlt?: InputMaybe<Scalars['Int']['input']>;
  nlte?: InputMaybe<Scalars['Int']['input']>;
};

export type Item = SearchContent & {
  __typename?: 'Item';
  abilities: Array<Ability>;
  /** Armor value, block rating on shields */
  armor: Scalars['UnsignedShort']['output'];
  /** Dye the item shows in its primary channel when undyed; for a dye item, the dye it applies (null removes dye) */
  basePrimaryDye?: Maybe<Dye>;
  /** Dye the item shows in its secondary channel when undyed */
  baseSecondaryDye?: Maybe<Dye>;
  buffs: Array<Ability>;
  careerRestriction: Array<Career>;
  /** Description */
  description: Scalars['String']['output'];
  /** Weapon DPS */
  dps: Scalars['UnsignedShort']['output'];
  /** Creatures that drop this item */
  dropsFromCreatures?: Maybe<DropsFromCreaturesConnection>;
  /** Game Objects that drop this item */
  dropsFromGameObjects?: Maybe<DropsFromGameObjectsConnection>;
  /** Whether the item can be dyed */
  dyeable: Scalars['Boolean']['output'];
  iconUrl: Scalars['URL']['output'];
  /** Id */
  id: Scalars['ID']['output'];
  /** Item level */
  itemLevel: Scalars['UnsignedByte']['output'];
  itemSet?: Maybe<ItemSet>;
  /** Level requirement */
  levelRequirement: Scalars['UnsignedByte']['output'];
  /** Model ID */
  modelId?: Maybe<Scalars['ID']['output']>;
  /** Where the signed-in user's characters have the item: equipped, carried or banked, by character. Needs a signed-in user with the game_accounts:read and character_data:read scopes. */
  myItems?: Maybe<Array<OwnedItem>>;
  /** Name */
  name: Scalars['String']['output'];
  raceRestriction: Array<Race>;
  /** Rarity level */
  rarity: ItemRarity;
  /** Renown rank requirement */
  renownRankRequirement: Scalars['UnsignedByte']['output'];
  /** Chapters that reward this item */
  rewardedFromChapters?: Maybe<RewardedFromChaptersConnection>;
  /** Quests that reward this item */
  rewardedFromQuests?: Maybe<RewardedFromQuestsConnection>;
  /** Character equipment slot */
  slot: EquipSlot;
  /** Vendors that sell this item */
  soldByVendors?: Maybe<SoldByVendorsConnection>;
  /** Weapon speed */
  speed: Scalars['UnsignedShort']['output'];
  stats: Array<ItemStat>;
  /** Number of talisman slots */
  talismanSlots: Scalars['UnsignedByte']['output'];
  /** Whether the item is a two-handed weapon; an alternate appearance must match it */
  twoHanded: Scalars['Boolean']['output'];
  /** Type */
  type: ItemType;
  /** Unique equipped */
  uniqueEquipped: Scalars['Boolean']['output'];
  /** Whether a character can use or equip the item, and the requirements it doesn't meet, as the game checks them; null when there is no such character */
  usableBy?: Maybe<ItemUsability>;
  /** Vendors that trade this item. What they sell can be narrowed with the where filter (for example where: { item: { slot: { eq: BODY } } }) */
  usedToPurchase?: Maybe<UsedToPurchaseConnection>;
};


export type ItemDropsFromCreaturesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemDropsFromGameObjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemMyItemsArgs = {
  where?: InputMaybe<OwnedItemFilterInput>;
};


export type ItemRewardedFromChaptersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemRewardedFromQuestsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemSoldByVendorsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ItemUsableByArgs = {
  characterId: Scalars['ID']['input'];
};


export type ItemUsedToPurchaseArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  usableByCareer?: InputMaybe<Career>;
  where?: InputMaybe<VendorItemFilterInput>;
};

export enum ItemBindType {
  /** Bound to account on equip */
  AccountBindOnEquip = 'ACCOUNT_BIND_ON_EQUIP',
  /** Bound to account on pickup */
  AccountBindOnPickup = 'ACCOUNT_BIND_ON_PICKUP',
  /** Bound to character on equip */
  BindOnEquip = 'BIND_ON_EQUIP',
  /** Bound to character on pickup */
  BindOnPickup = 'BIND_ON_PICKUP',
  /** Not Bound */
  None = 'NONE'
}

export enum ItemExpirationTimeType {
  /** Time offset is absolute (i.e. unix timestamp) */
  Absolute = 'ABSOLUTE',
  /** Time offset is when a live event ends. */
  LiveEvent = 'LIVE_EVENT',
  /** Time offset is relative to current time */
  Relative = 'RELATIVE',
  /** This will expire on a hardcoded time (after next zandri expedition) */
  ZandriExpedition = 'ZANDRI_EXPEDITION'
}

export enum ItemExpirationType {
  /** Normal non expiring items */
  NonExpiring = 'NON_EXPIRING',
  /** Expire stats on equip */
  OnEquip = 'ON_EQUIP',
  /** Expire starts on pickup */
  OnPickup = 'ON_PICKUP'
}

/** Item filtering options */
export type ItemFilterInput = {
  and?: InputMaybe<Array<ItemFilterInput>>;
  /** Armor value, block rating on shields */
  armor?: InputMaybe<UnsignedShortOperationFilterInput>;
  /** Description */
  description?: InputMaybe<StringOperationFilterInput>;
  /** Weapon DPS */
  dps?: InputMaybe<UnsignedShortOperationFilterInput>;
  /** Item Id */
  id?: InputMaybe<IdOperationFilterInput>;
  /** Item level */
  itemLevel?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Level requirement */
  levelRequirement?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ItemFilterInput>>;
  /** Rarity level */
  rarity?: InputMaybe<ItemRarityOperationFilterInput>;
  /** Renown rank requirement */
  renownRankRequirement?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Character equipment slot */
  slot?: InputMaybe<EquipSlotOperationFilterInput>;
  /** Weapon speed */
  speed?: InputMaybe<UnsignedShortOperationFilterInput>;
  /** Stats, for example stats: { some: { stat: { eq: STRENGTH } } }; items with several stats with and: [{ stats: ... }, { stats: ... }] */
  stats?: InputMaybe<ListFilterInputTypeOfItemStatFilterInput>;
  /** Number of talisman slots */
  talismanSlots?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Type */
  type?: InputMaybe<ItemTypeOperationFilterInput>;
  /** Unique equipped */
  uniqueEquipped?: InputMaybe<BooleanOperationFilterInput>;
};

/** Where a character keeps an item */
export enum ItemLocation {
  Backpack = 'BACKPACK',
  Bank = 'BANK',
  Crafting = 'CRAFTING',
  Currency = 'CURRENCY',
  Equipped = 'EQUIPPED',
  Overflow = 'OVERFLOW',
  Quest = 'QUEST'
}

export type ItemLocationOperationFilterInput = {
  eq?: InputMaybe<ItemLocation>;
  in?: InputMaybe<Array<ItemLocation>>;
  neq?: InputMaybe<ItemLocation>;
  nin?: InputMaybe<Array<ItemLocation>>;
};

export enum ItemRarity {
  Common = 'COMMON',
  Mythic = 'MYTHIC',
  Rare = 'RARE',
  Uncommon = 'UNCOMMON',
  Utility = 'UTILITY',
  VeryRare = 'VERY_RARE'
}

export type ItemRarityOperationFilterInput = {
  eq?: InputMaybe<ItemRarity>;
  in?: InputMaybe<Array<ItemRarity>>;
  neq?: InputMaybe<ItemRarity>;
  nin?: InputMaybe<Array<ItemRarity>>;
};

export type ItemSet = SearchContent & {
  __typename?: 'ItemSet';
  /** The Old World Armory armor set this item set belongs to, if any */
  armorSet?: Maybe<ArmorSet>;
  bonuses: Array<ItemSetBonus>;
  id: Scalars['ID']['output'];
  items: Array<Item>;
  level: Scalars['UnsignedByte']['output'];
  name: Scalars['String']['output'];
};

export type ItemSetBonus = {
  __typename?: 'ItemSetBonus';
  bonus: ItemSetBonusValue;
  itemsRequired: Scalars['UnsignedByte']['output'];
};

export type ItemSetBonusValue = Ability | ItemStat;

/** Item sorting options */
export type ItemSortInput = {
  /** Armor value, block rating on shields */
  armor?: InputMaybe<SortEnumType>;
  /** Description */
  description?: InputMaybe<SortEnumType>;
  /** Weapon DPS */
  dps?: InputMaybe<SortEnumType>;
  /** Item Id */
  id?: InputMaybe<SortEnumType>;
  /** Item level */
  itemLevel?: InputMaybe<SortEnumType>;
  /** Level requirement */
  levelRequirement?: InputMaybe<SortEnumType>;
  /** Name */
  name?: InputMaybe<SortEnumType>;
  /** Rarity level */
  rarity?: InputMaybe<SortEnumType>;
  /** Renown rank requirement */
  renownRankRequirement?: InputMaybe<SortEnumType>;
  /** Character equipment slot */
  slot?: InputMaybe<SortEnumType>;
  /** Weapon speed */
  speed?: InputMaybe<SortEnumType>;
  /** Number of talisman slots */
  talismanSlots?: InputMaybe<SortEnumType>;
  /** Type */
  type?: InputMaybe<SortEnumType>;
};

export type ItemStat = {
  __typename?: 'ItemStat';
  /** Percentage */
  percentage: Scalars['Boolean']['output'];
  /** Stat */
  stat: Stat;
  /** Value */
  value: Scalars['Short']['output'];
};

export type ItemStatFilterInput = {
  and?: InputMaybe<Array<ItemStatFilterInput>>;
  or?: InputMaybe<Array<ItemStatFilterInput>>;
  /** If the value is a percentage rather than a flat amount */
  percentage?: InputMaybe<BooleanOperationFilterInput>;
  /** Stat the item modifies */
  stat?: InputMaybe<StatsOperationFilterInput>;
  /** Amount added to the stat */
  value?: InputMaybe<ShortOperationFilterInput>;
};

export enum ItemType {
  Accessory = 'ACCESSORY',
  AdvancedMount = 'ADVANCED_MOUNT',
  Axe = 'AXE',
  BasicMount = 'BASIC_MOUNT',
  BasicShield = 'BASIC_SHIELD',
  Bow = 'BOW',
  Charm = 'CHARM',
  Crafting = 'CRAFTING',
  Crossbow = 'CROSSBOW',
  Currency = 'CURRENCY',
  Dagger = 'DAGGER',
  Dye = 'DYE',
  Enhancement = 'ENHANCEMENT',
  ExpertShield = 'EXPERT_SHIELD',
  Gun = 'GUN',
  Hammer = 'HAMMER',
  HeavyArmor = 'HEAVY_ARMOR',
  Lance = 'LANCE',
  LightArmor = 'LIGHT_ARMOR',
  Marketing = 'MARKETING',
  MediumArmor = 'MEDIUM_ARMOR',
  MediumRobe = 'MEDIUM_ROBE',
  None = 'NONE',
  Pistol = 'PISTOL',
  Potion = 'POTION',
  Quest = 'QUEST',
  RefinerTool = 'REFINER_TOOL',
  RepeatingCrossbow = 'REPEATING_CROSSBOW',
  Robe = 'ROBE',
  Salvaging = 'SALVAGING',
  Shield = 'SHIELD',
  Siege = 'SIEGE',
  Spear = 'SPEAR',
  Staff = 'STAFF',
  Sword = 'SWORD',
  Teleport = 'TELEPORT',
  TeleportGroup = 'TELEPORT_GROUP',
  TreasureChest = 'TREASURE_CHEST',
  TreasureKey = 'TREASURE_KEY',
  Trophy = 'TROPHY'
}

export type ItemTypeOperationFilterInput = {
  eq?: InputMaybe<ItemType>;
  in?: InputMaybe<Array<ItemType>>;
  neq?: InputMaybe<ItemType>;
  nin?: InputMaybe<Array<ItemType>>;
};

/** A requirement of an item a character doesn't meet */
export enum ItemUnusableReason {
  /** The item is for other careers */
  Career = 'CAREER',
  /** The character's level is below the item's */
  Level = 'LEVEL',
  /** The item is for other races */
  Race = 'RACE',
  /** The character's renown rank is below the item's */
  RenownRank = 'RENOWN_RANK',
  /** The character's career lacks a skill the item needs, such as a weapon or armour type */
  Skill = 'SKILL',
  /** The item needs a Tome of Knowledge unlock to equip that the character doesn't have */
  TomeOfKnowledge = 'TOME_OF_KNOWLEDGE'
}

/** Whether a character can use an item, and why not */
export type ItemUsability = {
  __typename?: 'ItemUsability';
  character: Character;
  /** The item's requirements the character doesn't meet; empty when it can use the item */
  reasons: Array<ItemUnusableReason>;
  /** True when the character meets all the item's requirements, so it can use or equip it */
  usable: Scalars['Boolean']['output'];
};

/** A connection to a list of items. */
export type ItemsConnection = {
  __typename?: 'ItemsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<ItemsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Item>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type ItemsEdge = {
  __typename?: 'ItemsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Item;
};

export type Keep = Location & SearchContent & {
  __typename?: 'Keep';
  /** The realm that holds the keep now. */
  currentRealm: Realm;
  /** The unique identifier of the keep. */
  id: Scalars['ID']['output'];
  /** The name of the keep. */
  name: Scalars['String']['output'];
  position: Position;
  /** The realm the keep belongs to when its campaign starts. */
  realm: Realm;
};

/** A realm took a keep by killing its lord */
export type KeepCapturedLogEntry = EventLogEntry & {
  __typename?: 'KeepCapturedLogEntry';
  /** Unique identifier of the entry */
  id: Scalars['ID']['output'];
  /** The keep taken */
  keep?: Maybe<Keep>;
  /** The guild that had claimed the keep and lost it; null if none had */
  lostByGuild?: Maybe<Guild>;
  /** Realm that took the keep */
  realm?: Maybe<Realm>;
  /** When it happened */
  time: Scalars['DateTime']['output'];
  /** What happened */
  type: EventLogType;
  /** Zone it happened in, if it happened in one */
  zone?: Maybe<Zone>;
};

/** A keep's pin on a zone's map */
export type KeepMapPoint = Location & MapPoint & {
  __typename?: 'KeepMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  allowGutter: Scalars['Boolean']['output'];
  /** Icon set of an objective's or keep's states */
  iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** The keep */
  keep?: Maybe<Keep>;
  /** Live event the pin shows during only; null is always */
  liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** Objective whose state the pin shows */
  objective?: Maybe<Objective>;
  /**
   * Objective whose state the pin shows
   * @deprecated Use objective instead
   */
  objectiveId?: Maybe<Scalars['ID']['output']>;
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
};

export type Kill = {
  __typename?: 'Kill';
  /** List of all enemy players contributing to the kill */
  attackers: Array<Attacker>;
  /**
   * Damage by attacker and source
   * @deprecated Use 'damageSources' instead
   */
  damage: Array<KillDamage>;
  /** Damage by attacker and source */
  damageSources: Array<KillDamageSource>;
  /** The player who landed the killing blow */
  deathblow?: Maybe<Character>;
  /** Kill Id */
  id: Scalars['ID']['output'];
  /** Scenario instance, null if not in a scenario */
  instance?: Maybe<ScenarioRecord>;
  /** Specifies the instance of a scenario this kill happened in */
  instanceId?: Maybe<Scalars['ID']['output']>;
  /** Position of the victim at the time of the kill */
  position: Position;
  /** Scenario, null if not in a scenario */
  scenario?: Maybe<Scenario>;
  /**
   * ScenarioId, 0 if not in a scenario
   * @deprecated No longer supported
   */
  scenarioId?: Maybe<Scalars['ID']['output']>;
  /** Scenario information */
  scenarioRecord?: Maybe<ScenarioRecord>;
  /** Skirmish information */
  skirmish?: Maybe<Skirmish>;
  /** UTC Timestamp */
  time: Scalars['DateTime']['output'];
  /** The renown the kill was worth, shared out among the killers by damage: after the victim's recent deaths, NPC damage and the victim's renown worth, but before each killer's own modifiers, such as Against All Odds. 0 if it gave none. Kills before December 2026 have the base renown for the victim's rank and level instead, and the oldest ones 0. */
  totalRenown: Scalars['UnsignedInt']['output'];
  /** The victim */
  victim: Victim;
};

export type KillDamage = {
  __typename?: 'KillDamage';
  /** Ability information */
  ability?: Maybe<AbilityInfo>;
  /** The character doing the damage */
  attacker?: Maybe<Character>;
  /** Type of attacker */
  attackerType: KillDamageAttackerType;
  /** Damage amount */
  damageAmount: Scalars['UnsignedInt']['output'];
  /** Type of damage source */
  damageType: KillDamageSourceType;
};

export enum KillDamageAttackerType {
  Other = 'OTHER',
  Player = 'PLAYER'
}

export type KillDamageSource = {
  /** Damage amount */
  damageAmount: Scalars['UnsignedInt']['output'];
};

export enum KillDamageSourceType {
  Ability = 'ABILITY',
  FallDamage = 'FALL_DAMAGE',
  Other = 'OTHER'
}

export type KillFilterInput = {
  and?: InputMaybe<Array<KillFilterInput>>;
  /** Percent of the total damage done by the killer */
  damagePercent?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Specifies the instance of a scenario this kill happened in */
  instanceId?: InputMaybe<IdOperationFilterInput>;
  killerCareer?: InputMaybe<CareerLineOperationFilterInput>;
  killerCharacterId?: InputMaybe<IdOperationFilterInput>;
  killerGuildId?: InputMaybe<IdOperationFilterInput>;
  killerLevel?: InputMaybe<UnsignedByteOperationFilterInput>;
  killerRenownRank?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Number of assists */
  numAssists?: InputMaybe<UnsignedIntOperationFilterInput>;
  or?: InputMaybe<Array<KillFilterInput>>;
  /** ScenarioId, 0 if not in a scenario */
  scenarioId?: InputMaybe<IdOperationFilterInput>;
  /** Id of the skirmish the kill happened in */
  skirmishId?: InputMaybe<IdOperationFilterInput>;
  /** UTC Timestamp */
  time?: InputMaybe<DateTimeOperationFilterInput>;
  victimCareer?: InputMaybe<CareerLineOperationFilterInput>;
  victimCharacterId?: InputMaybe<IdOperationFilterInput>;
  victimGuildId?: InputMaybe<IdOperationFilterInput>;
  victimLevel?: InputMaybe<UnsignedByteOperationFilterInput>;
  victimRenownRank?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Zone Id */
  zoneId?: InputMaybe<IdOperationFilterInput>;
};

export type KillGuildLeaderboardEntry = {
  __typename?: 'KillGuildLeaderboardEntry';
  /** Number of deaths */
  deaths: Scalars['Int']['output'];
  /** Guild information */
  guild: Guild;
  /** Number of kills */
  kills: Scalars['Int']['output'];
  /** Rank */
  rank: Scalars['Int']['output'];
};

export type KillHourFilterInput = {
  and?: InputMaybe<Array<KillHourFilterInput>>;
  /** Career of the killer */
  killerCareer?: InputMaybe<CareerLineOperationFilterInput>;
  /** Realm of the killer */
  killerRealm?: InputMaybe<CareerRealmOperationFilterInput>;
  or?: InputMaybe<Array<KillHourFilterInput>>;
  /** Whether the killer did all the damage */
  solo?: InputMaybe<BooleanOperationFilterInput>;
  /** Career of the victim */
  victimCareer?: InputMaybe<CareerLineOperationFilterInput>;
  /** Realm of the victim */
  victimRealm?: InputMaybe<CareerRealmOperationFilterInput>;
};

export type KillLeaderboardEntry = {
  __typename?: 'KillLeaderboardEntry';
  /** Character information */
  character: Character;
  /** Number of deaths */
  deaths: Scalars['Int']['output'];
  /** Number of kills */
  kills: Scalars['Int']['output'];
  /** Rank */
  rank: Scalars['Int']['output'];
};

/** A connection to a list of items. */
export type KillsConnection = {
  __typename?: 'KillsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<KillsEdge>>;
  /** The number of matching kills in each hour of the week, in UTC: 168 counts, where index `day * 24 + hour` holds day 0 (Sunday) to 6 (Saturday). Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  hourOfWeekHistogram?: Maybe<Array<Scalars['Int']['output']>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Kill>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The careers of the characters who took part in the most matching kills, with the killing blow or an assist. A kill counts once for each attacker, so two attackers of one career count it twice. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  topAttackerCareers?: Maybe<Array<CareerKillCount>>;
  /** The characters who took part in the most matching kills, with the killing blow or an assist, counted once per kill. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  topAttackers?: Maybe<Array<CharacterKillCount>>;
  /** The careers killed most often among the matching kills. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  topVictimCareers?: Maybe<Array<CareerKillCount>>;
  /** The guilds of the characters killed most often among the matching kills, leaving out victims without a guild. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  topVictimGuilds?: Maybe<Array<GuildKillCount>>;
  /** The characters killed most often among the matching kills. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  topVictims?: Maybe<Array<CharacterKillCount>>;
  /** The zones with the most matching kills. Null unless the filter limits the kills to one killer or victim character or guild, or with `in` to at most 100 of them. */
  topZones?: Maybe<Array<ZoneKillCount>>;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};


/** A connection to a list of items. */
export type KillsConnectionTopAttackerCareersArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopAttackersArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopVictimCareersArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopVictimGuildsArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopVictimsArgs = {
  first?: Scalars['Int']['input'];
};


/** A connection to a list of items. */
export type KillsConnectionTopZonesArgs = {
  first?: Scalars['Int']['input'];
};

/** An edge in a connection. */
export type KillsEdge = {
  __typename?: 'KillsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Kill;
};

export type KillsHeatmapPoint = {
  __typename?: 'KillsHeatmapPoint';
  count: Scalars['UnsignedInt']['output'];
  x: Scalars['UnsignedInt']['output'];
  y: Scalars['UnsignedInt']['output'];
};

export type KillsPoint = {
  __typename?: 'KillsPoint';
  /** Number of kills made by Destruction characters */
  destruction: Scalars['Int']['output'];
  /** Start of the hour (UTC) */
  hour: Scalars['DateTime']['output'];
  /** Number of kills made by Order characters */
  order: Scalars['Int']['output'];
  /** Number of kills */
  total: Scalars['Int']['output'];
};

/** Major or minor landmark */
export enum LandmarkImportance {
  Major = 'MAJOR',
  Minor = 'MINOR'
}

/** A landmark's pin on a zone's map */
export type LandmarkMapPoint = Location & MapPoint & SearchContent & {
  __typename?: 'LandmarkMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  allowGutter: Scalars['Boolean']['output'];
  /** Description of the landmark; null for none */
  description?: Maybe<Scalars['String']['output']>;
  /** War Journal glyphs the landmark needs */
  glyphs: Array<Scalars['UnsignedShort']['output']>;
  /** Icon set of an objective's or keep's states */
  iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  id: Scalars['ID']['output'];
  /** Major or minor landmark */
  importance: LandmarkImportance;
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
  /** Special kind of landmark, given to the map tooltip */
  specialType?: Maybe<Scalars['UnsignedShort']['output']>;
};

/** A connection to a list of items. */
export type LeaderboardConnection = {
  __typename?: 'LeaderboardConnection';
  /** A list of edges. */
  edges?: Maybe<Array<LeaderboardEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<RankedLeaderboardCharacter>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type LeaderboardEdge = {
  __typename?: 'LeaderboardEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: RankedLeaderboardCharacter;
};

export type ListFilterInputTypeOfItemStatFilterInput = {
  all?: InputMaybe<ItemStatFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<ItemStatFilterInput>;
  some?: InputMaybe<ItemStatFilterInput>;
};

export type ListFilterInputTypeOfScenarioScoreboardEntryFilterInput = {
  all?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
  some?: InputMaybe<ScenarioScoreboardEntryFilterInput>;
};

export type ListFilterInputTypeOfSkirmishScoreboardEntryFilterInput = {
  all?: InputMaybe<SkirmishScoreboardEntryFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<SkirmishScoreboardEntryFilterInput>;
  some?: InputMaybe<SkirmishScoreboardEntryFilterInput>;
};

export type ListIdOperationFilterInput = {
  all?: InputMaybe<IdOperationFilterInput>;
  any?: InputMaybe<Scalars['Boolean']['input']>;
  none?: InputMaybe<IdOperationFilterInput>;
  some?: InputMaybe<IdOperationFilterInput>;
};

export type LiveEvent = Event & SearchContent & {
  __typename?: 'LiveEvent';
  endTime: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  /** What kind of live event it is, as the server runs it */
  kind: LiveEventKind;
  name: Scalars['String']['output'];
  startTime: Scalars['DateTime']['output'];
};

export type LiveEventFilterInput = {
  and?: InputMaybe<Array<LiveEventFilterInput>>;
  /** When it ends */
  endTime?: InputMaybe<DateTimeOperationFilterInput>;
  /** Live event Id */
  id?: InputMaybe<IdOperationFilterInput>;
  /** What kind of live event it is, as the server runs it */
  kind?: InputMaybe<LiveEventKindOperationFilterInput>;
  /** Name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<LiveEventFilterInput>>;
  /** When it starts */
  startTime?: InputMaybe<DateTimeOperationFilterInput>;
};

/** What kind of live event it is, as the server runs it (not from its name or dates) */
export enum LiveEventKind {
  /** A live event, shown in the live event window with its tasks and rewards */
  LiveEvent = 'LIVE_EVENT',
  /** A weekend warfront: its scenarios are shown as a weekend warfront rather than a live event in the scenario queue */
  WeekendWarfront = 'WEEKEND_WARFRONT',
  /** A week-long event, such as the weekly ranked and RvR warfronts: its scenarios are shown as weekly in the scenario queue */
  Weekly = 'WEEKLY'
}

export type LiveEventKindOperationFilterInput = {
  eq?: InputMaybe<LiveEventKind>;
  in?: InputMaybe<Array<LiveEventKind>>;
  neq?: InputMaybe<LiveEventKind>;
  nin?: InputMaybe<Array<LiveEventKind>>;
};

/** A live event started or ended */
export type LiveEventLogEntry = EventLogEntry & {
  __typename?: 'LiveEventLogEntry';
  /** Unique identifier of the entry */
  id: Scalars['ID']['output'];
  /** The live event, if it is still there */
  liveEvent?: Maybe<LiveEvent>;
  /** Id of the live event, which is there even if the live event no longer is */
  liveEventId: Scalars['ID']['output'];
  /** No realm */
  realm?: Maybe<Realm>;
  /** When it happened */
  time: Scalars['DateTime']['output'];
  /** What happened */
  type: EventLogType;
  /** Zone it happened in, if it happened in one */
  zone?: Maybe<Zone>;
};

export type Location = {
  /** Name */
  name: Scalars['String']['output'];
  /** Position */
  position: Position;
};

export type LongOperationFilterInput = {
  eq?: InputMaybe<Scalars['Long']['input']>;
  gt?: InputMaybe<Scalars['Long']['input']>;
  gte?: InputMaybe<Scalars['Long']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  lt?: InputMaybe<Scalars['Long']['input']>;
  lte?: InputMaybe<Scalars['Long']['input']>;
  neq?: InputMaybe<Scalars['Long']['input']>;
  ngt?: InputMaybe<Scalars['Long']['input']>;
  ngte?: InputMaybe<Scalars['Long']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Long']['input']>>>;
  nlt?: InputMaybe<Scalars['Long']['input']>;
  nlte?: InputMaybe<Scalars['Long']['input']>;
};

export enum LootTableEvent {
  /** Gathered from the corpse with the Butchering skill, after it has been looted */
  Butcher = 'BUTCHER',
  /** Got by using the game object */
  Interact = 'INTERACT',
  /** Looted from the corpse after a kill */
  Kill = 'KILL',
  /** Gathered from the corpse with the Scavenging skill, after it has been looted, if it can't be butchered */
  Scavenge = 'SCAVENGE'
}

/** A loot group that can drop from a creature or game object. When it is looted, the group is rolled dropCount times plus 0 to dropCountRandomExtra more; each roll drops one of its items with the group's drop chance. */
export type LootTableGroup = {
  __typename?: 'LootTableGroup';
  /** Chance (0-1) that a roll drops an item */
  dropChance: Scalars['Float']['output'];
  /** Number of rolls */
  dropCount: Scalars['Int']['output'];
  /** Up to this many more rolls, picked evenly from 0 */
  dropCountRandomExtra: Scalars['Int']['output'];
  /** How the items are got */
  event: LootTableEvent;
  /** When the group applies to the looter (it is rolled, whether or not it drops anything), the groups after it in the list aren't rolled */
  exclusive: Scalars['Boolean']['output'];
  /** Each item it drops is given to every member of the looter's group nearby who can use it */
  grantedToWholeGroup: Scalars['Boolean']['output'];
  /** The group drops only for looters who meet a further requirement */
  hasRequirement: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  /** The items it can drop here, most likely first */
  items: Array<LootTableItem>;
  /** The group drops only while this live event runs */
  liveEvent?: Maybe<LiveEvent>;
  /** The group drops only for looters with this quest active */
  requiredQuest?: Maybe<Quest>;
  /** The group drops only for looters on this quest objective */
  requiredQuestObjectiveId?: Maybe<Scalars['ID']['output']>;
  /** True if the group is for this creature, one of its creature groups or this game object; false if it drops from any that its rank, level and zone allow */
  specific: Scalars['Boolean']['output'];
};

/** An item a loot group can drop */
export type LootTableItem = {
  __typename?: 'LootTableItem';
  /** Chance (0-1) that the item is the one picked when a roll of the group drops something, averaged over the levels the creature can have */
  chance: Scalars['Float']['output'];
  /** Chance (0-1) that a roll of the group gives this item: the group's drop chance times the item's chance. The looter's loot chance bonuses aren't included */
  dropChance: Scalars['Float']['output'];
  item: Item;
  /** Highest level (capped at the level cap) of the looted unit the item drops from */
  maxLevel: Scalars['UnsignedByte']['output'];
  /** Lowest level (capped at the level cap) of the looted unit the item drops from */
  minLevel: Scalars['UnsignedByte']['output'];
  /** Weight of the item when the group picks one of the items for the looted unit's level */
  weight: Scalars['Float']['output'];
};

/** A point of a zone's map (its mappoints.xml): a pin, a zone transition or a text point. Each kind is a type of its own */
export type MapPoint = {
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
};

export type MapSetup = {
  __typename?: 'MapSetup';
  /** The unique id of the map setup */
  id: Scalars['ID']['output'];
  /** The NW corner X coordinate of the map */
  nwCornerX: Scalars['Int']['output'];
  /** The NW corner Y coordinate of the map */
  nwCornerY: Scalars['Int']['output'];
  /** The SE corner X coordinate of the map */
  seCornerX: Scalars['Int']['output'];
  /** The SE corner Y coordinate of the map */
  seCornerY: Scalars['Int']['output'];
};

/** Side of its point a map text is drawn from */
export enum MapTextAnchor {
  Center = 'CENTER',
  Left = 'LEFT',
  Right = 'RIGHT'
}

/** A connection to a list of items. */
export type MembersConnection = {
  __typename?: 'MembersConnection';
  /** A list of edges. */
  edges?: Maybe<Array<MembersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<GuildMember>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type MembersEdge = {
  __typename?: 'MembersEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: GuildMember;
};

/** The character art a character's model is drawn with */
export type ModelCharacterArt = {
  __typename?: 'ModelCharacterArt';
  /** Character art id */
  id: Scalars['ID']['output'];
  /** Source file name of the character art, such as `cmf_magus_nude_01.characterart` */
  name?: Maybe<Scalars['String']['output']>;
  /** The character art record as the dev API returns it: its race and gender, its figure parts with their choice groups and options, part choices, colour choices and colour entries */
  record: Scalars['Any']['output'];
};

/** A figure part a character is drawn with, with the art switches it uses, and the textures and tint sets it draws the character's race and gender with. Records are the world database's as the dev API returns them, fields and raw values (state masks, art switch value columns, tint set colours) as they are; one the database lacks is left out. */
export type ModelFigurePart = {
  __typename?: 'ModelFigurePart';
  /** The art switch records the part's decals and geometries use, by id (0 is an id too), each with its mesh, decal or colour values for every race and gender */
  artSwitches: Array<Scalars['Any']['output']>;
  /** Figure part id */
  id: Scalars['ID']['output'];
  /** Source file name of the figure part, such as `cm_armor_ma_01_body.figpart` */
  name?: Maybe<Scalars['String']['output']>;
  /** The figure part record: its decals, geometries and attachments, with their raw state masks */
  record: Scalars['Any']['output'];
  /** The textures the part's decals draw the character with: of each layer, its art switch's value for the character's race and gender, else its texture for the character's gender. For a model without character art, those of every race and gender */
  textures: Array<ModelTexture>;
  /** The tint set records of the part's decals: those whose mask, colour and tint are among `textures`, as the client matches a decal's */
  tintSets: Array<Scalars['Any']['output']>;
};

/** A texture of a figure part */
export type ModelTexture = {
  __typename?: 'ModelTexture';
  /** Id the records give the texture's source file */
  id: Scalars['ID']['output'];
  /** Source file name of the texture, such as `cm_armor_ma_01_body.png` */
  name: Scalars['String']['output'];
};

/** An entry of the Tome of Knowledge's Noteworthy Persons */
export type NoteworthyPerson = {
  __typename?: 'NoteworthyPerson';
  /** Creatures that are the person */
  creatures: Array<Creature>;
  /** Id of the entry */
  id: Scalars['ID']['output'];
  /** Name of the person */
  name?: Maybe<Scalars['String']['output']>;
  /** Realm shown the entry; NEUTRAL is both */
  realm: Realm;
  /** Text of the entry */
  text?: Maybe<Scalars['String']['output']>;
  /** Zone the entry is listed under; null for none */
  zone?: Maybe<Zone>;
};

export type NullableOfRealmsOperationFilterInput = {
  eq?: InputMaybe<Realm>;
  in?: InputMaybe<Array<InputMaybe<Realm>>>;
  neq?: InputMaybe<Realm>;
  nin?: InputMaybe<Array<InputMaybe<Realm>>>;
};

export type NullableOfTomeSectionOperationFilterInput = {
  eq?: InputMaybe<TomeOfKnowledgeSection>;
  in?: InputMaybe<Array<InputMaybe<TomeOfKnowledgeSection>>>;
  neq?: InputMaybe<TomeOfKnowledgeSection>;
  nin?: InputMaybe<Array<InputMaybe<TomeOfKnowledgeSection>>>;
};

/** An objective of any kind: battlefield, keep, city or scenario (the objectives table) */
export type Objective = {
  __typename?: 'Objective';
  /** Objective id */
  id: Scalars['ID']['output'];
  /** Whether it is a battlefield (RvR) objective */
  isBattlefield: Scalars['Boolean']['output'];
  /** Whether it is a city objective */
  isCity: Scalars['Boolean']['output'];
  /** Objective level */
  level: Scalars['Int']['output'];
  /** Objective name */
  name: Scalars['String']['output'];
  /** Zone the objective is in; null for none */
  zone?: Maybe<Zone>;
  /** Percent of zone control the objective grants Destruction */
  zoneControlPercentDestruction: Scalars['Int']['output'];
  /** Percent of zone control the objective grants Order */
  zoneControlPercentOrder: Scalars['Int']['output'];
};

/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacter = {
  __typename?: 'OwnedCharacter';
  /** Slots in the backpack, those bought included */
  backpackSlots: Scalars['Int']['output'];
  /** Slots in the bank, those bought included */
  bankSlots: Scalars['Int']['output'];
  /** The character as anyone may see it */
  character: Character;
  /** Influence gained in each chapter the character has any, by chapter */
  influences: Array<CharacterInfluence>;
  /** The character's items, equipped, carried and banked, by name */
  items: Array<OwnedItem>;
  /** When the character last entered the world; null if it never has */
  lastLoggedIn?: Maybe<Scalars['DateTime']['output']>;
  /** The character's progress in the live events it has taken part in since they last started, latest first; live events that aren't enabled or are hidden are left out */
  liveEvents: Array<CharacterLiveEvent>;
  /** Money carried, in brass: 100 brass is a silver, 100 silver a gold */
  money: Scalars['UnsignedInt']['output'];
  /** Whether the character is in the world now */
  online: Scalars['Boolean']['output'];
  /** Time played, in seconds */
  playedTime: Scalars['UnsignedInt']['output'];
  /** The character's quests: those it is on by quest, then those it handed in, latest first */
  quests: Array<CharacterQuest>;
  /** Renown gained towards the next renown rank */
  renown: Scalars['UnsignedInt']['output'];
  /** Renown the current renown rank takes to the next; null at the last rank */
  renownForRank?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Rested experience: experience the character gains doubled, up to this much */
  restXp: Scalars['UnsignedInt']['output'];
  /** Tome of Knowledge entries the character has unlocked, by id; an unlock of an entry no longer in the world data is left out */
  tomeUnlocks?: Maybe<TomeUnlocksConnection>;
  /** Experience gained towards the next level */
  xp: Scalars['UnsignedInt']['output'];
  /** Experience the current level takes to the next; null at the last level */
  xpForLevel?: Maybe<Scalars['UnsignedInt']['output']>;
};


/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacterInfluencesArgs = {
  where?: InputMaybe<CharacterInfluenceFilterInput>;
};


/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacterItemsArgs = {
  where?: InputMaybe<OwnedItemFilterInput>;
};


/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacterQuestsArgs = {
  where?: InputMaybe<CharacterQuestFilterInput>;
};


/** One of the signed-in user's characters, with what only its owner may see */
export type OwnedCharacterTomeUnlocksArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<TomeOfKnowledgeEntryFilterInput>;
};

/** An item one of the signed-in user's characters has, and where it is */
export type OwnedItem = {
  __typename?: 'OwnedItem';
  /** For an item in one of the character's extra banks, that bank's name; null otherwise */
  bank?: Maybe<Scalars['String']['output']>;
  /** Whether it is bound to the character */
  bound: Scalars['Boolean']['output'];
  /** The character that has it */
  character: Character;
  /** How many there are in the stack */
  count: Scalars['Int']['output'];
  /** The slot it is equipped in; null when it isn't equipped */
  equipSlot?: Maybe<EquipSlot>;
  item: Item;
  /** Where the character keeps it */
  location: ItemLocation;
  /** Primary dye applied to it; null when undyed */
  primaryDye?: Maybe<Dye>;
  /** Secondary dye applied to it; null when undyed */
  secondaryDye?: Maybe<Dye>;
  /** Its slot there, from 0 (for an equipped item, its equipment slot) */
  slot: Scalars['Int']['output'];
  /** Talismans slotted in it */
  talismans: Array<Item>;
};

/** Filters of the items the signed-in user's characters have */
export type OwnedItemFilterInput = {
  and?: InputMaybe<Array<OwnedItemFilterInput>>;
  /** The extra bank it is in; null when it isn't in one */
  bank?: InputMaybe<StringOperationFilterInput>;
  /** Whether it is bound to the character */
  bound?: InputMaybe<BooleanOperationFilterInput>;
  /** The character that has it */
  character?: InputMaybe<CharacterFilterInput>;
  /** How many there are in the stack */
  count?: InputMaybe<IntOperationFilterInput>;
  /** The item */
  item?: InputMaybe<ItemFilterInput>;
  /** Where the character keeps it */
  location?: InputMaybe<ItemLocationOperationFilterInput>;
  or?: InputMaybe<Array<OwnedItemFilterInput>>;
};

/** Information about pagination in a connection. */
export type PageInfo = {
  __typename?: 'PageInfo';
  /** When paginating forwards, the cursor to continue. */
  endCursor?: Maybe<Scalars['String']['output']>;
  /** Indicates whether more edges exist following the set defined by the clients arguments. */
  hasNextPage: Scalars['Boolean']['output'];
  /** Indicates whether more edges exist prior the set defined by the clients arguments. */
  hasPreviousPage: Scalars['Boolean']['output'];
  /** When paginating backwards, the cursor to continue. */
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type Percentile = {
  __typename?: 'Percentile';
  /** Fraction of the sample, from 0 to 1 */
  at: Scalars['Float']['output'];
  /** The value below which that fraction of the sample lies */
  value: Scalars['Float']['output'];
};

export type PlayerFeudFilterInput = {
  player1Id: Scalars['ID']['input'];
  player2Id: Scalars['ID']['input'];
};

/** Damage dealt by a player */
export type PlayerKillDamage = KillDamageSource & {
  __typename?: 'PlayerKillDamage';
  /** By ability */
  abilities: Array<AbilityKillDamage>;
  /** The character doing the damage */
  attacker?: Maybe<Character>;
  /** Amount of damage dealt */
  damageAmount: Scalars['UnsignedInt']['output'];
};

export type Position = {
  __typename?: 'Position';
  /** The map setup of the zone */
  mapSetup?: Maybe<MapSetup>;
  /** Zone X position */
  x: Scalars['UnsignedShort']['output'];
  /** Zone Y position */
  y: Scalars['UnsignedShort']['output'];
  /** Z position */
  z: Scalars['UnsignedShort']['output'];
  /** Zone Info */
  zone?: Maybe<Zone>;
  /** ZoneId */
  zoneId: Scalars['ID']['output'];
};

export type PublicQuest = Location & SearchContent & {
  __typename?: 'PublicQuest';
  difficulty: PublicQuestDifficulty;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  position: Position;
  type: PublicQuestType;
};

export enum PublicQuestDifficulty {
  Easy = 'EASY',
  Hard = 'HARD',
  Medium = 'MEDIUM',
  VeryHard = 'VERY_HARD'
}

/** A public quest's pin on a zone's map */
export type PublicQuestMapPoint = Location & MapPoint & {
  __typename?: 'PublicQuestMapPoint';
  /** Where Destruction's pin is, when the map shows a neutral quest to each realm at its own place */
  destructionPosition?: Maybe<Position>;
  /** Difficulty of the public quest */
  difficulty: PublicQuestDifficulty;
  /** Icon set of the pin */
  iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the public quest */
  id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Live event the public quest runs during only; null is always */
  liveEvent?: Maybe<LiveEvent>;
  /** Name of the public quest */
  name: Scalars['String']['output'];
  /** Highest group size the tooltip suggests; null is no upper end */
  playersMax?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Lowest group size the tooltip suggests */
  playersMin: Scalars['UnsignedByte']['output'];
  /** Where the pin is; Order's when Destruction has a pin of its own */
  position: Position;
  /** Highest rank the tooltip shows the quest for; null is no upper end */
  rankMax?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Lowest rank the tooltip shows the quest for */
  rankMin: Scalars['UnsignedByte']['output'];
  /** Realm that may take part; NEUTRAL is both */
  realm?: Maybe<Realm>;
  /** Rewards the tooltip shows; null is none given */
  rewards?: Maybe<PublicQuestRewards>;
};

/** Rewards a public quest's map tooltip shows */
export enum PublicQuestRewards {
  Advanced = 'ADVANCED',
  Basic = 'BASIC',
  Normal = 'NORMAL'
}

export enum PublicQuestType {
  CitySiege = 'CITY_SIEGE',
  Fortress = 'FORTRESS',
  Keep = 'KEEP',
  LiveEvent = 'LIVE_EVENT',
  None = 'NONE',
  PublicQuest = 'PUBLIC_QUEST'
}

export type Query = {
  __typename?: 'Query';
  /** Get an ability by its ID. */
  ability?: Maybe<AbilityInfo>;
  /** Number of characters participating in one or more kills, per hour. The period is expanded to whole hours and can be at most 31 days. Recent hours are only included once they have been processed, which happens shortly after they end. The characters counted can be narrowed with the where filter (for example where: { realm: { eq: ORDER }, level: { gte: 40 } }). */
  activeCharactersSeries: Array<ActiveCharactersPoint>;
  /** Get one Old World Armory armor set by Id */
  armorSet?: Maybe<ArmorSet>;
  /** The Old World Armory's armor sets, by tier */
  armorSets: Array<ArmorSet>;
  /** Get one character */
  character?: Maybe<Character>;
  /** Query for CharacterRatings matching a filter */
  characterRatings?: Maybe<CharacterRatingsConnection>;
  /** Query for characters matching a filter */
  characters?: Maybe<CharactersConnection>;
  /** Get one creature */
  creature?: Maybe<Creature>;
  /** Query for creatures matching a filter */
  creatures?: Maybe<CreaturesConnection>;
  /** What has happened on the server, newest first: zones locked and contested, keeps taken, fortress and city sieges, live events, scenarios, Zandri expeditions. A cursor is its entry rather than a position, so new entries do not shift the pages after it */
  eventLog?: Maybe<EventLogConnection>;
  events: Array<Event>;
  /** Get one game object */
  gameObject?: Maybe<GameObject>;
  /** Query for game objects matching a filter */
  gameObjects?: Maybe<GameObjectsConnection>;
  /** Get one guild */
  guild?: Maybe<Guild>;
  /** The guilds a guild fought over a period, with the kills each way between them, counted by the killer's and the victim's guild at the time of the kill (assists aren't counted). The period can be at most 366 days. */
  guildRivals: Array<GuildRival>;
  /** Query for guilds matching a filter */
  guilds?: Maybe<GuildsConnection>;
  /** Get information on an instance */
  instance?: Maybe<Instance>;
  /** Get information on an instance encounter run */
  instanceEncounterRun?: Maybe<InstanceEncounterRun>;
  /** Query for instance encounter runs matching a filter */
  instanceEncounterRuns?: Maybe<InstanceEncounterRunsConnection>;
  /** How the runs of an instance's encounters that started in a period went: their counts, and how their durations and deaths are spread, over every recorded run rather than a page of them. One summary per encounter, in encounter order, including encounters without runs in the period. The period can be at most 366 days. */
  instanceEncounterSummaries: Array<InstanceEncounterSummary>;
  /** Get information on an instance run */
  instanceRun?: Maybe<InstanceRun>;
  /** Query for instance runs matching a filter */
  instanceRuns?: Maybe<InstanceRunsConnection>;
  /** Query for instances matching a filter */
  instances?: Maybe<InstancesConnection>;
  /** Get one item by Id */
  item?: Maybe<Item>;
  /** Query for items matching a filter */
  items?: Maybe<ItemsConnection>;
  /** Get one kill */
  kill?: Maybe<Kill>;
  /** Query for kills matching a filter */
  kills?: Maybe<KillsConnection>;
  /** Where kills happened on the map of a zone or a scenario instance, counted in a 64 by 64 grid over the map. Either zoneId or instanceId is needed; the kills counted can be narrowed with the where filter (for example where: { time: { gte: "2008-09-18T00:00:00Z" } }) */
  killsHeatmap: Array<KillsHeatmapPoint>;
  /** Number of kills recorded per hour, counting every kill rather than the characters taking part in them (see activeCharactersSeries for those). The period is expanded to whole hours and can be at most 31 days. Recent hours are only included once they have been counted, which happens shortly after they end, so an hour without a point hasn't been counted yet, while a point with a total of 0 is an hour without kills. The kills counted can be narrowed with the where filter (for example where: { killerRealm: { eq: ORDER }, victimCareer: { eq: CHOSEN }, solo: { eq: true } }). */
  killsSeries: Array<KillsPoint>;
  /** Get one live event, if it is enabled */
  liveEvent?: Maybe<LiveEvent>;
  /** The enabled live events that run at some point during a period (they start before it ends and end after it starts), earliest first. The period can be at most 366 days. The live events returned can be narrowed with the where filter (for example where: { kind: { eq: WEEKEND_WARFRONT } }). */
  liveEvents: Array<LiveEvent>;
  /** The signed-in user. Needs a WarAccounts access token with the game_accounts:read scope (Authorization: Bearer). */
  me: Viewer;
  monthlyGuildKillLeaderboard: Array<KillGuildLeaderboardEntry>;
  monthlyKillLeaderboard: Array<KillLeaderboardEntry>;
  /** Get one guild */
  quest?: Maybe<Quest>;
  /** Query for quests matching a filter */
  quests?: Maybe<QuestsConnection>;
  /** A month of the Deathmatch leaderboard by id; this month without one */
  rankedMonth?: Maybe<RankedMonth>;
  /** The months of the Deathmatch leaderboard, this one first and back to the first that has a board */
  rankedMonths: Array<RankedMonth>;
  /**
   * A ranked season by id; the one in progress without one, if there is one
   * @deprecated The leaderboard is monthly now: use rankedMonth
   */
  rankedSeason?: Maybe<RankedSeason>;
  /**
   * The ranked seasons, kept as they ended
   * @deprecated The leaderboard is monthly now: use rankedMonths
   */
  rankedSeasons: Array<RankedSeason>;
  /** Get scenario result from instance id */
  scenario?: Maybe<ScenarioRecord>;
  /** Query for scenario records matching a filter */
  scenarios?: Maybe<ScenarioRecordsConnection>;
  /** Unified search */
  search?: Maybe<SearchConnection>;
  /** Get one skirmish */
  skirmish?: Maybe<Skirmish>;
  /** Query for skirmishes records matching a filter */
  skirmishes?: Maybe<SkirmishesConnection>;
  /** Query for Tome of Knowledge Achievement entries matching a filter */
  tomeOfKnowledgeAchievementEntries?: Maybe<TomeOfKnowledgeAchievementEntriesConnection>;
  /** Get one Tome of Knowledge Achievement entry by Id */
  tomeOfKnowledgeAchievementEntry?: Maybe<TomeOfKnowledgeAchievementEntry>;
  /** Get one Tome of Knowledge Achievement subtype by Id */
  tomeOfKnowledgeAchievementSubType?: Maybe<TomeOfKnowledgeAchievementType>;
  /** Get one Tome of Knowledge Achievement type by Id */
  tomeOfKnowledgeAchievementType?: Maybe<TomeOfKnowledgeAchievementType>;
  /** Query for Tome of Knowledge Achievement subtypes matching a filter */
  tomeOfKnowledgeAchievementTypes: Array<TomeOfKnowledgeAchievementType>;
  /** Query for Tome of Knowledge entries matching a filter */
  tomeOfKnowledgeEntries?: Maybe<TomeOfKnowledgeEntriesConnection>;
  /** Get one Tome of Knowledge entry by Id */
  tomeOfKnowledgeEntry?: Maybe<TomeOfKnowledgeEntry>;
  /** Get top skirmishes in last seven days */
  topSkirmishes: Array<Skirmish>;
  /** Query for War Journal entries matching a filter */
  warJournalEntries?: Maybe<Array<Maybe<WarJournalEntry>>>;
  /** Get one War Journal Entry by Id */
  warJournalEntry?: Maybe<WarJournalEntry>;
  /** Get one War Journal Storyline by Id */
  warJournalStoryline?: Maybe<WarJournalStoryline>;
  /** Query for War Journal Storylines matching a filter */
  warJournalStorylines: Array<WarJournalStoryline>;
  weeklyGuildKillLeaderboard: Array<KillGuildLeaderboardEntry>;
  weeklyKillLeaderboard: Array<KillLeaderboardEntry>;
  /** Get one Zone by Id */
  zone?: Maybe<Zone>;
};


export type QueryAbilityArgs = {
  id: Scalars['ID']['input'];
};


export type QueryActiveCharactersSeriesArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
  where?: InputMaybe<ActiveCharacterHourFilterInput>;
};


export type QueryArmorSetArgs = {
  id: Scalars['ID']['input'];
};


export type QueryArmorSetsArgs = {
  tier?: InputMaybe<Scalars['UnsignedByte']['input']>;
};


export type QueryCharacterArgs = {
  id: Scalars['ID']['input'];
};


export type QueryCharacterRatingsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CharacterRatingSortInput>>;
  where?: InputMaybe<CharacterRatingFilterInput>;
};


export type QueryCharactersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CharacterSortInput>>;
  where?: InputMaybe<CharacterFilterInput>;
};


export type QueryCreatureArgs = {
  id: Scalars['ID']['input'];
};


export type QueryCreaturesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CreatureSortInput>>;
  where?: InputMaybe<CreatureFilterInput>;
};


export type QueryEventLogArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<EventLogEntryFilterInput>;
};


export type QueryGameObjectArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGameObjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<GameObjectProtoSortInput>>;
  where?: InputMaybe<GameObjectProtoFilterInput>;
};


export type QueryGuildArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGuildRivalsArgs = {
  from: Scalars['DateTime']['input'];
  guildId: Scalars['ID']['input'];
  limit?: Scalars['Int']['input'];
  orderBy?: GuildRivalOrder;
  rivalGuildId?: InputMaybe<Scalars['ID']['input']>;
  to: Scalars['DateTime']['input'];
};


export type QueryGuildsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<GuildInfoSortInput>>;
  where?: InputMaybe<GuildFilterInput>;
};


export type QueryInstanceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryInstanceEncounterRunArgs = {
  id: Scalars['ID']['input'];
};


export type QueryInstanceEncounterRunsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<InstanceEncounterRunSortInput>>;
  where?: InputMaybe<InstanceEncounterRunFilterInput>;
};


export type QueryInstanceEncounterSummariesArgs = {
  encounterIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  from: Scalars['DateTime']['input'];
  includeWipes?: Scalars['Boolean']['input'];
  instanceId: Scalars['ID']['input'];
  to: Scalars['DateTime']['input'];
};


export type QueryInstanceRunArgs = {
  id: Scalars['ID']['input'];
};


export type QueryInstanceRunsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  characterId?: InputMaybe<Scalars['ID']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<InstanceRunSortInput>>;
  where?: InputMaybe<InstanceRunFilterInput>;
};


export type QueryInstancesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<InstanceSortInput>>;
  where?: InputMaybe<InstanceFilterInput>;
};


export type QueryItemArgs = {
  id: Scalars['ID']['input'];
};


export type QueryItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ItemSortInput>>;
  usableByCareer?: InputMaybe<Career>;
  usableByCharacter?: InputMaybe<Scalars['ID']['input']>;
  where?: InputMaybe<ItemFilterInput>;
};


export type QueryKillArgs = {
  id: Scalars['ID']['input'];
  includeAssists?: Scalars['Boolean']['input'];
};


export type QueryKillsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  includeAssists?: InputMaybe<Scalars['Boolean']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<KillFilterInput>;
};


export type QueryKillsHeatmapArgs = {
  instanceId?: InputMaybe<Scalars['ID']['input']>;
  where?: InputMaybe<KillFilterInput>;
  zoneId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryKillsSeriesArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
  where?: InputMaybe<KillHourFilterInput>;
};


export type QueryLiveEventArgs = {
  id: Scalars['ID']['input'];
};


export type QueryLiveEventsArgs = {
  from: Scalars['DateTime']['input'];
  to: Scalars['DateTime']['input'];
  where?: InputMaybe<LiveEventFilterInput>;
};


export type QueryMonthlyGuildKillLeaderboardArgs = {
  month: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};


export type QueryMonthlyKillLeaderboardArgs = {
  month: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};


export type QueryQuestArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQuestsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<QuestSortInput>>;
  where?: InputMaybe<QuestFilterInput>;
};


export type QueryRankedMonthArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryRankedSeasonArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryScenarioArgs = {
  id: Scalars['ID']['input'];
};


export type QueryScenariosArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<ScenarioRecordFilterInput>;
};


export type QuerySearchArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
};


export type QuerySkirmishArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySkirmishesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<SkirmishFilterInput>;
};


export type QueryTomeOfKnowledgeAchievementEntriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<TomeOfKnowledgeAchievementEntryFilterInput>;
};


export type QueryTomeOfKnowledgeAchievementEntryArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTomeOfKnowledgeAchievementSubTypeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTomeOfKnowledgeAchievementTypeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTomeOfKnowledgeEntriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<TomeOfKnowledgeEntryFilterInput>;
};


export type QueryTomeOfKnowledgeEntryArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWarJournalEntriesArgs = {
  where?: InputMaybe<WarJournalEntryFilterInput>;
};


export type QueryWarJournalEntryArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWarJournalStorylineArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWarJournalStorylinesArgs = {
  where?: InputMaybe<WarJournalStorylineFilterInput>;
};


export type QueryWeeklyGuildKillLeaderboardArgs = {
  week: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};


export type QueryWeeklyKillLeaderboardArgs = {
  week: Scalars['Int']['input'];
  year: Scalars['Int']['input'];
};


export type QueryZoneArgs = {
  id: Scalars['ID']['input'];
};

/** Info about a quest */
export type Quest = SearchContent & {
  __typename?: 'Quest';
  /** Available to careers */
  careerRestriction: Array<Career>;
  /** Number of choice rewards */
  choiceCount: Scalars['UnsignedByte']['output'];
  /** Description */
  description?: Maybe<Scalars['String']['output']>;
  /** Expiration time */
  expireTime?: Maybe<Scalars['Duration']['output']>;
  /** Gold reward (in copper coins) */
  gold: Scalars['UnsignedInt']['output'];
  /** Id of the quest */
  id: Scalars['ID']['output'];
  /** Journal Entry Text */
  journalEntry?: Maybe<Scalars['String']['output']>;
  /** Maximum level */
  maxLevel: Scalars['UnsignedByte']['output'];
  /** Maximum renown */
  maxRenown: Scalars['UnsignedByte']['output'];
  /** Minimum level */
  minLevel: Scalars['UnsignedByte']['output'];
  /** Minimum renown */
  minRenown: Scalars['UnsignedByte']['output'];
  /** The signed-in user's characters that are on the quest or have handed it in, by name. Needs a signed-in user with the game_accounts:read and character_data:read scopes. */
  myCharacters?: Maybe<Array<CharacterQuest>>;
  /** Name */
  name: Scalars['String']['output'];
  /** Objectives */
  objectives: Array<QuestObjective>;
  /** Available to races */
  raceRestriction: Array<Race>;
  /** Repeatable time, if repeatable type is set */
  repeatableTime: Scalars['Duration']['output'];
  /** Repeatable type */
  repeatableType: QuestRepeatableType;
  /** Choice rewards */
  rewardsChoice: Array<QuestReward>;
  /** Given rewards */
  rewardsGiven: Array<QuestReward>;
  /** Creatures starting quest */
  starterCreatures: Array<Creature>;
  /** Quest Type */
  type: QuestTypeFlagsFlags;
  /** War Journal entry (chapter) the quest is part of; null for none */
  warJournalEntry?: Maybe<WarJournalEntry>;
  /** XP Reward */
  xp: Scalars['UnsignedInt']['output'];
};


/** Info about a quest */
export type QuestMyCharactersArgs = {
  where?: InputMaybe<CharacterQuestFilterInput>;
};

export type QuestFilterInput = {
  and?: InputMaybe<Array<QuestFilterInput>>;
  careerRestriction?: InputMaybe<CareerMaskOperationFilterInput>;
  expireTime?: InputMaybe<DurationOperationFilterInput>;
  /** Money Reward in copper coins */
  gold?: InputMaybe<UnsignedIntOperationFilterInput>;
  id?: InputMaybe<IdOperationFilterInput>;
  /** Minimum level to accept quest */
  minLevel?: InputMaybe<UnsignedByteOperationFilterInput>;
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<QuestFilterInput>>;
  raceRestriction?: InputMaybe<RaceMaskOperationFilterInput>;
  /** Realm of the NPCs that give the quest; NEUTRAL if none do or they are of more than one realm */
  realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Repeat time for the quest if repeatableType is not None */
  repeatableTime?: InputMaybe<DurationOperationFilterInput>;
  repeatableType?: InputMaybe<QuestRepeatableTypeOperationFilterInput>;
  type?: InputMaybe<QuestTypeFlagsOperationFilterInput>;
  /** War Journal entry (chapter) the quest is part of; null for none */
  warJournalEntryId?: InputMaybe<IdOperationFilterInput>;
  /** XP Reward */
  xp?: InputMaybe<UnsignedIntOperationFilterInput>;
};

/** Info about a quest objective */
export type QuestObjective = {
  __typename?: 'QuestObjective';
  /** Number of times the objective needs to be done */
  count: Scalars['UnsignedInt']['output'];
  /** Objective description */
  description: Scalars['String']['output'];
};

export enum QuestRepeatableType {
  /** Repeatable */
  Done = 'DONE',
  /** Not repeatable */
  None = 'NONE',
  /** Each Week */
  Weekly = 'WEEKLY'
}

export type QuestRepeatableTypeOperationFilterInput = {
  eq?: InputMaybe<QuestRepeatableType>;
  in?: InputMaybe<Array<QuestRepeatableType>>;
  neq?: InputMaybe<QuestRepeatableType>;
  nin?: InputMaybe<Array<QuestRepeatableType>>;
};

/** Info about a quest reward */
export type QuestReward = {
  __typename?: 'QuestReward';
  /** Number of items rewarded */
  count: Scalars['UnsignedShort']['output'];
  /** Item rewarded */
  item: Item;
};

export type QuestSortInput = {
  careerRestriction?: InputMaybe<SortEnumType>;
  /** Money Reward in copper coins */
  gold?: InputMaybe<SortEnumType>;
  id?: InputMaybe<SortEnumType>;
  /** Minimum level to accept quest */
  minLevel?: InputMaybe<SortEnumType>;
  name?: InputMaybe<SortEnumType>;
  raceRestriction?: InputMaybe<SortEnumType>;
  type?: InputMaybe<SortEnumType>;
  /** XP Reward */
  xp?: InputMaybe<SortEnumType>;
};

export enum QuestTypeFlags {
  Epic = 'EPIC',
  Group = 'GROUP',
  None = 'NONE',
  PlayerKill = 'PLAYER_KILL',
  RvR = 'RV_R',
  Tome = 'TOME',
  Travel = 'TRAVEL'
}

export type QuestTypeFlagsFlags = {
  __typename?: 'QuestTypeFlagsFlags';
  isEpic: Scalars['Boolean']['output'];
  isGroup: Scalars['Boolean']['output'];
  isNone: Scalars['Boolean']['output'];
  isPlayerKill: Scalars['Boolean']['output'];
  isRvR: Scalars['Boolean']['output'];
  isTome: Scalars['Boolean']['output'];
  isTravel: Scalars['Boolean']['output'];
};

export type QuestTypeFlagsFlagsInput = {
  isEpic?: InputMaybe<Scalars['Boolean']['input']>;
  isGroup?: InputMaybe<Scalars['Boolean']['input']>;
  isNone?: InputMaybe<Scalars['Boolean']['input']>;
  isPlayerKill?: InputMaybe<Scalars['Boolean']['input']>;
  isRvR?: InputMaybe<Scalars['Boolean']['input']>;
  isTome?: InputMaybe<Scalars['Boolean']['input']>;
  isTravel?: InputMaybe<Scalars['Boolean']['input']>;
};

export type QuestTypeFlagsOperationFilterInput = {
  eq?: InputMaybe<QuestTypeFlagsFlagsInput>;
  in?: InputMaybe<Array<QuestTypeFlagsFlagsInput>>;
  neq?: InputMaybe<QuestTypeFlagsFlagsInput>;
  nin?: InputMaybe<Array<QuestTypeFlagsFlagsInput>>;
};

/** A connection to a list of items. */
export type QuestsConnection = {
  __typename?: 'QuestsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<QuestsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Quest>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuestsEdge = {
  __typename?: 'QuestsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Quest;
};

/** Player Races */
export enum Race {
  Chaos = 'CHAOS',
  DarkElf = 'DARK_ELF',
  Dwarf = 'DWARF',
  Empire = 'EMPIRE',
  Goblin = 'GOBLIN',
  HighElf = 'HIGH_ELF',
  Orc = 'ORC'
}

export enum RaceMask {
  Chaos = 'CHAOS',
  DarkElf = 'DARK_ELF',
  Dwarf = 'DWARF',
  Empire = 'EMPIRE',
  Goblin = 'GOBLIN',
  HighElf = 'HIGH_ELF',
  Orc = 'ORC'
}

export type RaceMaskFlagsInput = {
  isChaos?: InputMaybe<Scalars['Boolean']['input']>;
  isDarkElf?: InputMaybe<Scalars['Boolean']['input']>;
  isDwarf?: InputMaybe<Scalars['Boolean']['input']>;
  isEmpire?: InputMaybe<Scalars['Boolean']['input']>;
  isGoblin?: InputMaybe<Scalars['Boolean']['input']>;
  isHighElf?: InputMaybe<Scalars['Boolean']['input']>;
  isOrc?: InputMaybe<Scalars['Boolean']['input']>;
};

export type RaceMaskOperationFilterInput = {
  eq?: InputMaybe<RaceMaskFlagsInput>;
  in?: InputMaybe<Array<RaceMaskFlagsInput>>;
  neq?: InputMaybe<RaceMaskFlagsInput>;
  nin?: InputMaybe<Array<RaceMaskFlagsInput>>;
};

export type RankedLeaderboardCharacter = {
  __typename?: 'RankedLeaderboardCharacter';
  /** Rank within career */
  careerRank: Scalars['UnsignedInt']['output'];
  character: Character;
  /** Draws */
  draws: Scalars['UnsignedInt']['output'];
  guild?: Maybe<Guild>;
  /** Losses */
  losses: Scalars['UnsignedInt']['output'];
  /** Matches played on the board */
  matches: Scalars['UnsignedInt']['output'];
  /** Matches still to play to be ranked (0 once ranked) */
  matchesNeeded: Scalars['UnsignedInt']['output'];
  /** Rank; 0 while not ranked yet */
  rank: Scalars['UnsignedInt']['output'];
  /** Rating */
  rating: Scalars['UnsignedInt']['output'];
  /** Rating type */
  ratingType: RankedLeaderboardRatingType;
  /** Renown rank after last match in season */
  renownRank: Scalars['UnsignedByte']['output'];
  /** Season ID, or the month's (RankedMonth) on a DEATHMATCH board */
  seasonId: Scalars['ID']['output'];
  /** Wins */
  wins: Scalars['UnsignedInt']['output'];
};

export enum RankedLeaderboardRatingType {
  Deathmatch = 'DEATHMATCH',
  RankedGroup = 'RANKED_GROUP',
  RankedSolo = 'RANKED_SOLO'
}

/** A calendar month (UTC) of the Deathmatch leaderboard, ranked by the perpetual Deathmatch rating among the characters with 5 ranked matches that month */
export type RankedMonth = {
  __typename?: 'RankedMonth';
  /** Whether this is the month in progress, whose ratings still change */
  current: Scalars['Boolean']['output'];
  end: Scalars['DateTime']['output'];
  /** Month ID */
  id: Scalars['ID']['output'];
  /** The month's top 20 characters, by rank; the others are only shown to their own players (me.rankedLeaderboard) */
  leaderboard: Array<RankedLeaderboardCharacter>;
  /** The ranked matches a character plays in the month to be ranked */
  minimumMatches: Scalars['Int']['output'];
  /** The month's name, as "December 2026" */
  name: Scalars['String']['output'];
  start: Scalars['DateTime']['output'];
};

export type RankedSeason = {
  __typename?: 'RankedSeason';
  end: Scalars['DateTime']['output'];
  /** Season ID */
  id: Scalars['ID']['output'];
  /** The board's top 20 characters, by rank; the others are only shown to their own players (me.rankedLeaderboard) */
  leaderboard?: Maybe<LeaderboardConnection>;
  /** Is main season or off season */
  mainSeason: Scalars['Boolean']['output'];
  /** Season name */
  name: Scalars['String']['output'];
  start: Scalars['DateTime']['output'];
};


export type RankedSeasonLeaderboardArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  type: RankedLeaderboardRatingType;
  where?: InputMaybe<CharacterSeasonStatsFilterInput>;
};

export enum RatingType {
  Casual = 'CASUAL',
  City = 'CITY',
  Deathmatch = 'DEATHMATCH',
  RankedGroup = 'RANKED_GROUP',
  RankedSolo = 'RANKED_SOLO'
}

export type RatingTypeOperationFilterInput = {
  eq?: InputMaybe<RatingType>;
  in?: InputMaybe<Array<RatingType>>;
  neq?: InputMaybe<RatingType>;
  nin?: InputMaybe<Array<RatingType>>;
};

export enum Realm {
  /** Destruction */
  Destruction = 'DESTRUCTION',
  /** No realm */
  Neutral = 'NEUTRAL',
  /** Order */
  Order = 'ORDER'
}

export type RealmsOperationFilterInput = {
  eq?: InputMaybe<Realm>;
  in?: InputMaybe<Array<Realm>>;
  neq?: InputMaybe<Realm>;
  nin?: InputMaybe<Array<Realm>>;
};

/** A connection to a list of items. */
export type RewardedFromChaptersConnection = {
  __typename?: 'RewardedFromChaptersConnection';
  /** A list of edges. */
  edges?: Maybe<Array<RewardedFromChaptersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Chapter>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type RewardedFromChaptersEdge = {
  __typename?: 'RewardedFromChaptersEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Chapter;
};

/** A connection to a list of items. */
export type RewardedFromQuestsConnection = {
  __typename?: 'RewardedFromQuestsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<RewardedFromQuestsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Quest>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type RewardedFromQuestsEdge = {
  __typename?: 'RewardedFromQuestsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Quest;
};

export type Scenario = SearchContent & {
  __typename?: 'Scenario';
  /** The unique id of the scenario */
  id: Scalars['ID']['output'];
  /** The name of the scenario */
  name: Scalars['String']['output'];
  /** Zone information */
  zone: Zone;
};

/** A teammate and how many of a character's scenarios they were in */
export type ScenarioAlly = {
  __typename?: 'ScenarioAlly';
  /** Character information, null if the character no longer exists */
  character?: Maybe<Character>;
  /** Number of the scenarios */
  count: Scalars['Int']['output'];
};

export enum ScenarioEnabledType {
  AlwaysEnabled = 'ALWAYS_ENABLED',
  ByCommand = 'BY_COMMAND',
  Developer = 'DEVELOPER',
  Disabled = 'DISABLED',
  Normal = 'NORMAL'
}

/** A scenario started or ended. Both are logged when it ends, so its start can appear after newer entries */
export type ScenarioLogEntry = EventLogEntry & {
  __typename?: 'ScenarioLogEntry';
  /** Unique identifier of the entry */
  id: Scalars['ID']['output'];
  /** Destruction's points at the end; null when it started */
  pointsDestruction?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Order's points at the end; null when it started */
  pointsOrder?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Queue the match was made from */
  queueType?: Maybe<ScenarioQueueType>;
  /** Realm that won, when it ended; none for a draw */
  realm?: Maybe<Realm>;
  /** The scenario played */
  scenario?: Maybe<Scenario>;
  /** The match's record with its scoreboard, if it was recorded */
  scenarioRecord?: Maybe<ScenarioRecord>;
  /** Tier the match was played in */
  tier?: Maybe<Scalars['Byte']['output']>;
  /** When it happened */
  time: Scalars['DateTime']['output'];
  /** What happened */
  type: EventLogType;
  /** Whether a team surrendered; null when it started */
  wasSurrender?: Maybe<Scalars['Boolean']['output']>;
  /** Zone it happened in, if it happened in one */
  zone?: Maybe<Zone>;
};

export enum ScenarioQueueType {
  /** City Sieges */
  CitySiege = 'CITY_SIEGE',
  /** Ranked 6v6 Deathmatch scenarios, of solos and groups from both realms */
  Deathmatch = 'DEATHMATCH',
  /** Group Ranked scenarios */
  GroupRanked = 'GROUP_RANKED',
  /** Discordant scenarios */
  Solo = 'SOLO',
  /** Solo Ranked scenarios */
  SoloRanked = 'SOLO_RANKED',
  /** Normal scenarios */
  Standard = 'STANDARD'
}

export type ScenarioRecord = {
  __typename?: 'ScenarioRecord';
  /** The end time of the scenario */
  endTime: Scalars['DateTime']['output'];
  /** Scenario instance Id */
  id: Scalars['ID']['output'];
  /** The kills that occurred in the scenario */
  kills: Array<Kill>;
  /** Total number of deaths in the scenario */
  numDeaths: Scalars['Long']['output'];
  /** Total number of players in the scenario */
  numPlayers: Scalars['Int']['output'];
  /** Points for each team, 0 is order, 1 is destruction */
  points: Array<Maybe<Scalars['UnsignedInt']['output']>>;
  /** Queue type */
  queueType: Scalars['UnsignedByte']['output'];
  /** Scenario information */
  scenario: Scenario;
  /** Scenario Id */
  scenarioId: Scalars['ID']['output'];
  /** Scoreboard entries */
  scoreboardEntries: Array<ScenarioScoreboardEntry>;
  /** The skirmishes that occurred in the scenario */
  skirmishes: Array<Skirmish>;
  /** The start time of the scenario */
  startTime: Scalars['DateTime']['output'];
  /** Scenario tier */
  tier: Scalars['UnsignedByte']['output'];
  /** If the scenario was ended by surrender */
  wasSurrender: Scalars['Boolean']['output'];
  /** Winning team, 0 is order, 1 is destruction */
  winner?: Maybe<Scalars['UnsignedByte']['output']>;
};

export type ScenarioRecordFilterInput = {
  and?: InputMaybe<Array<ScenarioRecordFilterInput>>;
  /** The end time of the scenario */
  endTime?: InputMaybe<DateTimeOperationFilterInput>;
  /** Scenario instance Id */
  id?: InputMaybe<IdOperationFilterInput>;
  /** Total number of deaths in the scenario */
  numDeaths?: InputMaybe<LongOperationFilterInput>;
  /** Total number of players in the scenario */
  numPlayers?: InputMaybe<IntOperationFilterInput>;
  or?: InputMaybe<Array<ScenarioRecordFilterInput>>;
  /** Queue type */
  queueType?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** Scenario Id */
  scenarioId?: InputMaybe<IdOperationFilterInput>;
  /** Scoreboard entries */
  scoreboardEntries?: InputMaybe<ListFilterInputTypeOfScenarioScoreboardEntryFilterInput>;
  /** The start time of the scenario */
  startTime?: InputMaybe<DateTimeOperationFilterInput>;
  /** Scenario tier */
  tier?: InputMaybe<UnsignedByteOperationFilterInput>;
  /** If scenario ended by surrender */
  wasSurrender?: InputMaybe<BooleanOperationFilterInput>;
  /** Winning team, 0 is order, 1 is destruction */
  winner?: InputMaybe<UnsignedByteOperationFilterInput>;
};

/** A connection to a list of items. */
export type ScenarioRecordsConnection = {
  __typename?: 'ScenarioRecordsConnection';
  /** Average duration of all matching scenarios */
  averageDuration: Scalars['Duration']['output'];
  /** Average number of kills of all matching scenarios */
  averageKills: Scalars['Float']['output'];
  /** Average number of players of all matching scenarios */
  averagePlayers: Scalars['Float']['output'];
  /** A list of edges. */
  edges?: Maybe<Array<ScenarioRecordsEdge>>;
  /** Max duration of all matching scenarios */
  maxDuration: Scalars['Duration']['output'];
  /** Max number of kills of all matching scenarios */
  maxKills: Scalars['Float']['output'];
  /** Max number of players of all matching scenarios */
  maxPlayers: Scalars['Float']['output'];
  /** Median duration of all matching scenarios */
  medianDuration: Scalars['Duration']['output'];
  /** Median number of kills of all matching scenarios */
  medianKills: Scalars['Float']['output'];
  /** Median number of players of all matching scenarios */
  medianPlayers: Scalars['Float']['output'];
  /** Min duration of all matching scenarios */
  minDuration: Scalars['Duration']['output'];
  /** Min number of kills of all matching scenarios */
  minKills: Scalars['Float']['output'];
  /** Min number of players of all matching scenarios */
  minPlayers: Scalars['Float']['output'];
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ScenarioRecord>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
  /** Number of unique characters across all matching scenarios */
  uniqueCharacters: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type ScenarioRecordsEdge = {
  __typename?: 'ScenarioRecordsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ScenarioRecord;
};

export type ScenarioScoreboardEntry = {
  __typename?: 'ScenarioScoreboardEntry';
  /** Character information */
  character: Character;
  /** Damage contributing to kills of creatures */
  creatureKillDamage: Scalars['UnsignedInt']['output'];
  /** Damage */
  damage: Scalars['UnsignedInt']['output'];
  /** Damage Received */
  damageReceived: Scalars['UnsignedInt']['output'];
  /** Death blows */
  deathBlows: Scalars['UnsignedInt']['output'];
  /** Deaths */
  deaths: Scalars['UnsignedInt']['output'];
  /** Guild at the time of the scenario */
  guild?: Maybe<Guild>;
  /** Healing */
  healing: Scalars['UnsignedInt']['output'];
  /** Healing of others */
  healingOthers: Scalars['UnsignedInt']['output'];
  /** Healing Received */
  healingReceived: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  healingSelf: Scalars['UnsignedInt']['output'];
  /** If the player has been in a guild premade (6 or more players of the same guild) during the scenario */
  isGuildPremade: Scalars['Boolean']['output'];
  /** Damage contributing to kills */
  killDamage: Scalars['UnsignedInt']['output'];
  /** Kills */
  kills: Scalars['UnsignedInt']['output'];
  /** Solo Kills */
  killsSolo: Scalars['UnsignedInt']['output'];
  /** Level at the time of the scenario */
  level: Scalars['UnsignedByte']['output'];
  /** Medals earned during the scenario */
  medals: Scalars['UnsignedInt']['output'];
  /** Objective Score */
  objectiveScore: Scalars['UnsignedInt']['output'];
  /** The premade the player queued in, numbered from 1 and unique within the scenario across both teams; null if no one else in the scenario queued in the player's group */
  premadeGroup?: Maybe<Scalars['UnsignedByte']['output']>;
  /** How many players in the scenario queued in the player's group, the player included: 1 if they queued alone, null if the scenario was recorded before premades were */
  premadeSize?: Maybe<Scalars['UnsignedByte']['output']>;
  /** The warband the player queued in, numbered from 1 and unique within the scenario across both teams, when the warband's players in the scenario are in two or more of its groups; null otherwise */
  premadeWarband?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Damage Prevented */
  protection: Scalars['UnsignedInt']['output'];
  /** Protection of others */
  protectionOthers: Scalars['UnsignedInt']['output'];
  /** Protection Received */
  protectionReceived: Scalars['UnsignedInt']['output'];
  /** Protection of self */
  protectionSelf: Scalars['UnsignedInt']['output'];
  /** If true the player left the scenario before it ended */
  quitter: Scalars['Boolean']['output'];
  /** Renown rank at the time of the scenario */
  renownRank: Scalars['UnsignedByte']['output'];
  /** Resurrections */
  resurrectionsDone: Scalars['UnsignedInt']['output'];
  /** The team of the player. Normally Order=0, Destruction=1. */
  team: Scalars['UnsignedByte']['output'];
};

export type ScenarioScoreboardEntryFilterInput = {
  and?: InputMaybe<Array<ScenarioScoreboardEntryFilterInput>>;
  /** Character Id */
  characterId?: InputMaybe<IdOperationFilterInput>;
  /** Guild Id */
  guildId?: InputMaybe<IdOperationFilterInput>;
  /** If there's at least 6 or more players from the same guild in the scenario */
  isGuildPremade?: InputMaybe<BooleanOperationFilterInput>;
  /** If the entry is on the winning team */
  isWinner?: InputMaybe<BooleanOperationFilterInput>;
  or?: InputMaybe<Array<ScenarioScoreboardEntryFilterInput>>;
  /** How many players in the scenario queued in the player's group: 1 if alone, null if recorded before premades were */
  premadeSize?: InputMaybe<UnsignedByteOperationFilterInput>;
};

/** A score on a scenario's scoreboard, as a character's side and the enemy had it */
export type ScenarioSide = {
  __typename?: 'ScenarioSide';
  /** The most on the other side */
  enemyBest: Scalars['Long']['output'];
  /** The most of the character's teammates, them left out */
  teamBest: Scalars['Long']['output'];
  /** The character's side added up, them included */
  teamTotal: Scalars['Long']['output'];
};

export enum ScenarioType {
  CaptureTheFlag = 'CAPTURE_THE_FLAG',
  CitySiege = 'CITY_SIEGE',
  DaemonBall = 'DAEMON_BALL',
  Deathmatch = 'DEATHMATCH',
  Domination = 'DOMINATION',
  DominationDragonsBane = 'DOMINATION_DRAGONS_BANE',
  DominationEc = 'DOMINATION_EC',
  DominationForge = 'DOMINATION_FORGE',
  DominationKhaine = 'DOMINATION_KHAINE',
  DominationPush = 'DOMINATION_PUSH',
  DominationPushCenter = 'DOMINATION_PUSH_CENTER',
  DominationTwistingTower = 'DOMINATION_TWISTING_TOWER',
  DoubleDomination = 'DOUBLE_DOMINATION',
  DropBomb = 'DROP_BOMB',
  DropPart = 'DROP_PART',
  FlagDomination = 'FLAG_DOMINATION',
  FlagDominationCreatureBoss = 'FLAG_DOMINATION_CREATURE_BOSS',
  MonsterDefend = 'MONSTER_DEFEND',
  Murderball = 'MURDERBALL',
  PickUpGroupRandom = 'PICK_UP_GROUP_RANDOM',
  Random6V6 = 'RANDOM6V6',
  ReverseDaemonBall = 'REVERSE_DAEMON_BALL',
  RotatingKingOfTheHill = 'ROTATING_KING_OF_THE_HILL',
  Scripted = 'SCRIPTED'
}

/** A connection to a list of items. */
export type ScoreboardEntriesConnection = {
  __typename?: 'ScoreboardEntriesConnection';
  /** A list of edges. */
  edges?: Maybe<Array<ScoreboardEntriesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SkirmishScoreboardEntry>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type ScoreboardEntriesEdge = {
  __typename?: 'ScoreboardEntriesEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SkirmishScoreboardEntry;
};

/** A connection to a list of items. */
export type SearchConnection = {
  __typename?: 'SearchConnection';
  /** A list of edges. */
  edges?: Maybe<Array<SearchEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SearchContent>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

export type SearchContent = {
  /** Id of the content */
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

/** An edge in a connection. */
export type SearchEdge = {
  __typename?: 'SearchEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SearchContent;
};

export type ShortOperationFilterInput = {
  eq?: InputMaybe<Scalars['Short']['input']>;
  gt?: InputMaybe<Scalars['Short']['input']>;
  gte?: InputMaybe<Scalars['Short']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Short']['input']>>>;
  lt?: InputMaybe<Scalars['Short']['input']>;
  lte?: InputMaybe<Scalars['Short']['input']>;
  neq?: InputMaybe<Scalars['Short']['input']>;
  ngt?: InputMaybe<Scalars['Short']['input']>;
  ngte?: InputMaybe<Scalars['Short']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Short']['input']>>>;
  nlt?: InputMaybe<Scalars['Short']['input']>;
  nlte?: InputMaybe<Scalars['Short']['input']>;
};

export type Skirmish = {
  __typename?: 'Skirmish';
  /** UTC Timestamp of Skirmish end */
  endTime: Scalars['DateTime']['output'];
  /** Heatmap of kills that happened during this skirmish primary zone */
  heatmap: Array<KillsHeatmapPoint>;
  /** Skirmish Id */
  id: Scalars['ID']['output'];
  /** Scenario instance, null if not in a scenario */
  instance?: Maybe<ScenarioRecord>;
  /** Damage leading to player kills in this skirmish */
  killDamage: Array<SkirmishKillDamage>;
  /** Damage leading to player kills in this skirmish from a specific character */
  killDamageByCharacter: Array<SkirmishKillDamage>;
  /** Kills that happened during this skirmish */
  kills?: Maybe<KillsConnection>;
  /** Total number of kills that happened during this skirmish */
  numberOfKills: Scalars['Int']['output'];
  /** Total number of kills that happened during this skirmish for Destruction */
  numberOfKillsDestruction: Scalars['Int']['output'];
  /** Total number of kills that happened during this skirmish for Order */
  numberOfKillsOrder: Scalars['Int']['output'];
  /** Total number of players that participated in this skirmish */
  numberOfPlayers: Scalars['Int']['output'];
  /** Total number of destruction players that participated in this skirmish */
  numberOfPlayersDestruction: Scalars['Int']['output'];
  /** Total number of order players that participated in this skirmish */
  numberOfPlayersOrder: Scalars['Int']['output'];
  /** Primary Zone Info */
  primaryZone?: Maybe<Zone>;
  /** Primary Zone Area Info */
  primaryZoneArea?: Maybe<ZoneArea>;
  /** Scenario, null if not in a scenario */
  scenario?: Maybe<Scenario>;
  /** Scoreboard entries */
  scoreboardEntries?: Maybe<ScoreboardEntriesConnection>;
  /** UTC Timestamp of Skirmish start */
  startTime: Scalars['DateTime']['output'];
  /** Top guilds by kills */
  topGuildsByKills: Array<SkirmishTopGuild>;
  /** Top guilds by players */
  topGuildsByPlayers: Array<SkirmishTopGuild>;
};


export type SkirmishKillDamageByCharacterArgs = {
  id: Scalars['ID']['input'];
};


export type SkirmishKillsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type SkirmishScoreboardEntriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SkirmishScoreboardEntrySortInput>>;
};

export type SkirmishFilterInput = {
  and?: InputMaybe<Array<SkirmishFilterInput>>;
  /** End time */
  endTime?: InputMaybe<DateTimeOperationFilterInput>;
  /** Scenario instance */
  instanceId?: InputMaybe<IdOperationFilterInput>;
  /** Total number of kills */
  numberOfKills?: InputMaybe<IntOperationFilterInput>;
  /** Total number of kills for destruction */
  numberOfKillsDestruction?: InputMaybe<IntOperationFilterInput>;
  /** Total number of kills for order */
  numberOfKillsOrder?: InputMaybe<IntOperationFilterInput>;
  /** Total number of players */
  numberOfPlayers?: InputMaybe<IntOperationFilterInput>;
  /** Total number of players destruction */
  numberOfPlayersDestruction?: InputMaybe<IntOperationFilterInput>;
  /** Total number of players order */
  numberOfPlayersOrder?: InputMaybe<IntOperationFilterInput>;
  or?: InputMaybe<Array<SkirmishFilterInput>>;
  /** Primary Area */
  primaryAreaId?: InputMaybe<IdOperationFilterInput>;
  /** Primary Zone */
  primaryZoneId?: InputMaybe<IdOperationFilterInput>;
  /** Scenario Id */
  scenarioId?: InputMaybe<IdOperationFilterInput>;
  /** Scoreboard entries, for example scoreboardEntries: { some: { characterId: { eq: 1 } } } */
  scoreboardEntries?: InputMaybe<ListFilterInputTypeOfSkirmishScoreboardEntryFilterInput>;
  /** Start time */
  startTime?: InputMaybe<DateTimeOperationFilterInput>;
};

/** Damage dealt by a player in a skirmish */
export type SkirmishKillDamage = KillDamageSource & {
  __typename?: 'SkirmishKillDamage';
  /** Ability information */
  ability?: Maybe<AbilityInfo>;
  /** The character doing the damage */
  attacker?: Maybe<Character>;
  /** Type of attacker */
  attackerType: KillDamageAttackerType;
  /** Damage amount */
  damageAmount: Scalars['UnsignedInt']['output'];
  /** Type of damage source */
  damageType: KillDamageSourceType;
};

export type SkirmishScoreboardEntry = {
  __typename?: 'SkirmishScoreboardEntry';
  /** If true the player left the scenario before it ended */
  career: Career;
  /** Character information */
  character: Character;
  /** Damage contributing to kills of creatures */
  creatureKillDamage: Scalars['UnsignedInt']['output'];
  /** Damage */
  damage: Scalars['UnsignedInt']['output'];
  /** Damage Received */
  damageReceived: Scalars['UnsignedInt']['output'];
  /** Death blows */
  deathBlows: Scalars['UnsignedInt']['output'];
  /** Deaths */
  deaths: Scalars['UnsignedInt']['output'];
  /** Guild at the time of the scenario */
  guild?: Maybe<Guild>;
  /** Healing */
  healing: Scalars['UnsignedInt']['output'];
  /** Healing of others */
  healingOthers: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  healingReceived: Scalars['UnsignedInt']['output'];
  /** Healing of self */
  healingSelf: Scalars['UnsignedInt']['output'];
  /** Damage contributing to kills */
  killDamage: Scalars['UnsignedInt']['output'];
  /** Kills */
  kills: Scalars['UnsignedInt']['output'];
  /** Solo Kills */
  killsSolo: Scalars['UnsignedInt']['output'];
  /** Level at the time of the scenario */
  level: Scalars['UnsignedByte']['output'];
  /** Damage Prevented */
  protection: Scalars['UnsignedInt']['output'];
  /** Protection of others */
  protectionOthers: Scalars['UnsignedInt']['output'];
  /** Protection Received */
  protectionReceived: Scalars['UnsignedInt']['output'];
  /** Protection of self */
  protectionSelf: Scalars['UnsignedInt']['output'];
  /** The realm of the player */
  realm: Realm;
  /** Renown rank at the time of the scenario */
  renownRank: Scalars['UnsignedByte']['output'];
  /** Resurrections */
  resurrectionsDone: Scalars['UnsignedInt']['output'];
};

export type SkirmishScoreboardEntryFilterInput = {
  and?: InputMaybe<Array<SkirmishScoreboardEntryFilterInput>>;
  /** Career */
  career?: InputMaybe<CareerLineOperationFilterInput>;
  /** Character Id */
  characterId?: InputMaybe<IdOperationFilterInput>;
  /** Guild Id */
  guildId?: InputMaybe<IdOperationFilterInput>;
  /** Level */
  level?: InputMaybe<UnsignedByteOperationFilterInput>;
  or?: InputMaybe<Array<SkirmishScoreboardEntryFilterInput>>;
  /** Realm */
  realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Renown rank */
  renownRank?: InputMaybe<UnsignedByteOperationFilterInput>;
};

export type SkirmishScoreboardEntrySortInput = {
  creatureKillDamage?: InputMaybe<SortEnumType>;
  damage?: InputMaybe<SortEnumType>;
  deathBlows?: InputMaybe<SortEnumType>;
  deaths?: InputMaybe<SortEnumType>;
  healing?: InputMaybe<SortEnumType>;
  killDamage?: InputMaybe<SortEnumType>;
  kills?: InputMaybe<SortEnumType>;
  level?: InputMaybe<SortEnumType>;
  protection?: InputMaybe<SortEnumType>;
  renownRank?: InputMaybe<SortEnumType>;
};

/** One character's skirmish scoreboard entries added up */
export type SkirmishScoreboardTotals = {
  __typename?: 'SkirmishScoreboardTotals';
  /** Damage */
  damage: Scalars['Long']['output'];
  /** Damage received */
  damageReceived: Scalars['Long']['output'];
  /** Death blows */
  deathBlows: Scalars['Long']['output'];
  /** Deaths */
  deaths: Scalars['Long']['output'];
  /** Healing */
  healing: Scalars['Long']['output'];
  /** Healing of others */
  healingOthers: Scalars['Long']['output'];
  /** Healing received */
  healingReceived: Scalars['Long']['output'];
  /** Healing of self */
  healingSelf: Scalars['Long']['output'];
  /** Kills */
  kills: Scalars['Long']['output'];
  /** Damage prevented */
  protection: Scalars['Long']['output'];
  /** Protection of others */
  protectionOthers: Scalars['Long']['output'];
  /** Protection of self */
  protectionSelf: Scalars['Long']['output'];
  /** Resurrections */
  resurrectionsDone: Scalars['Long']['output'];
  /** Number of skirmishes the character has an entry in */
  skirmishes: Scalars['Int']['output'];
};

export type SkirmishTopGuild = {
  __typename?: 'SkirmishTopGuild';
  /** Value */
  count: Scalars['Int']['output'];
  /** Guild information */
  guild: Guild;
};

/** A connection to a list of items. */
export type SkirmishesConnection = {
  __typename?: 'SkirmishesConnection';
  /**
   * The scoreboard entries of the character given as `characterId`, added up across all matching skirmishes. Null without `characterId`.
   * @deprecated Use Character.skirmishTotals instead
   */
  characterScoreboardTotals?: Maybe<SkirmishScoreboardTotals>;
  /** A list of edges. */
  edges?: Maybe<Array<SkirmishesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Skirmish>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type SkirmishesEdge = {
  __typename?: 'SkirmishesEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Skirmish;
};

/** A connection to a list of items. */
export type SoldByVendorsConnection = {
  __typename?: 'SoldByVendorsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<SoldByVendorsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<VendorItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type SoldByVendorsEdge = {
  __typename?: 'SoldByVendorsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: VendorItem;
};

export enum SortEnumType {
  Asc = 'ASC',
  Desc = 'DESC'
}

export enum Stat {
  ActionPointCost = 'ACTION_POINT_COST',
  ActionPointRegen = 'ACTION_POINT_REGEN',
  AggroRadius = 'AGGRO_RADIUS',
  Agility = 'AGILITY',
  Apothecary = 'APOTHECARY',
  Armor = 'ARMOR',
  ArmorPenetration = 'ARMOR_PENETRATION',
  ArmorPenetrationReduction = 'ARMOR_PENETRATION_REDUCTION',
  AutoAttackDamage = 'AUTO_ATTACK_DAMAGE',
  AutoAttackSpeed = 'AUTO_ATTACK_SPEED',
  BallisticSkill = 'BALLISTIC_SKILL',
  Block = 'BLOCK',
  BlockStrikethrough = 'BLOCK_STRIKETHROUGH',
  BuildTime = 'BUILD_TIME',
  Butchering = 'BUTCHERING',
  Cooldown = 'COOLDOWN',
  CorporealResistance = 'CORPOREAL_RESISTANCE',
  CriticalDamage = 'CRITICAL_DAMAGE',
  CriticalDamageTakenReduction = 'CRITICAL_DAMAGE_TAKEN_REDUCTION',
  CriticalHitRate = 'CRITICAL_HIT_RATE',
  CriticalHitRateReduction = 'CRITICAL_HIT_RATE_REDUCTION',
  Cultivation = 'CULTIVATION',
  DamageAbsorb = 'DAMAGE_ABSORB',
  DismountChance = 'DISMOUNT_CHANCE',
  Disrupt = 'DISRUPT',
  DisruptStrikethrough = 'DISRUPT_STRIKETHROUGH',
  EffectBuff = 'EFFECT_BUFF',
  EffectResist = 'EFFECT_RESIST',
  ElementalResistance = 'ELEMENTAL_RESISTANCE',
  Evade = 'EVADE',
  EvadeStrikethrough = 'EVADE_STRIKETHROUGH',
  Fortitude = 'FORTITUDE',
  GoldLooted = 'GOLD_LOOTED',
  Gravity = 'GRAVITY',
  HateCaused = 'HATE_CAUSED',
  HateReceived = 'HATE_RECEIVED',
  HealingPower = 'HEALING_POWER',
  HealthRegen = 'HEALTH_REGEN',
  HealCritRate = 'HEAL_CRIT_RATE',
  IncomingDamage = 'INCOMING_DAMAGE',
  IncomingDamagePercent = 'INCOMING_DAMAGE_PERCENT',
  IncomingHealPercent = 'INCOMING_HEAL_PERCENT',
  InfluenceReceived = 'INFLUENCE_RECEIVED',
  InfluenceWorth = 'INFLUENCE_WORTH',
  Initiative = 'INITIATIVE',
  Intelligence = 'INTELLIGENCE',
  InteractTime = 'INTERACT_TIME',
  LevitationHeight = 'LEVITATION_HEIGHT',
  LootChance = 'LOOT_CHANCE',
  MagicCritRate = 'MAGIC_CRIT_RATE',
  MagicPower = 'MAGIC_POWER',
  Mastery_1Bonus = 'MASTERY_1_BONUS',
  Mastery_2Bonus = 'MASTERY_2_BONUS',
  Mastery_3Bonus = 'MASTERY_3_BONUS',
  MaxActionPoints = 'MAX_ACTION_POINTS',
  MeleeCritRate = 'MELEE_CRIT_RATE',
  MeleePower = 'MELEE_POWER',
  MinimumRange = 'MINIMUM_RANGE',
  MonetaryWorth = 'MONETARY_WORTH',
  MoraleRegen = 'MORALE_REGEN',
  OffhandDamage = 'OFFHAND_DAMAGE',
  OffhandProcChance = 'OFFHAND_PROC_CHANCE',
  OutgoingDamage = 'OUTGOING_DAMAGE',
  OutgoingDamagePercent = 'OUTGOING_DAMAGE_PERCENT',
  OutgoingHealPercent = 'OUTGOING_HEAL_PERCENT',
  Parry = 'PARRY',
  ParryStrikethrough = 'PARRY_STRIKETHROUGH',
  Radius = 'RADIUS',
  Range = 'RANGE',
  RangedCritRate = 'RANGED_CRIT_RATE',
  RangedPower = 'RANGED_POWER',
  RenownReceived = 'RENOWN_RECEIVED',
  RenownWorth = 'RENOWN_WORTH',
  Salvaging = 'SALVAGING',
  Scavenging = 'SCAVENGING',
  SetbackChance = 'SETBACK_CHANCE',
  SetbackValue = 'SETBACK_VALUE',
  Specialization = 'SPECIALIZATION',
  SpiritResistance = 'SPIRIT_RESISTANCE',
  Stealth = 'STEALTH',
  StealthDetection = 'STEALTH_DETECTION',
  Strength = 'STRENGTH',
  TalismanMaking = 'TALISMAN_MAKING',
  TargetDuration = 'TARGET_DURATION',
  Toughness = 'TOUGHNESS',
  Velocity = 'VELOCITY',
  WeaponSkill = 'WEAPON_SKILL',
  Willpower = 'WILLPOWER',
  Wounds = 'WOUNDS',
  XpReceived = 'XP_RECEIVED',
  XpWorth = 'XP_WORTH'
}

export type StatsOperationFilterInput = {
  eq?: InputMaybe<Stat>;
  in?: InputMaybe<Array<Stat>>;
  neq?: InputMaybe<Stat>;
  nin?: InputMaybe<Array<Stat>>;
};

export type StringOperationFilterInput = {
  and?: InputMaybe<Array<StringOperationFilterInput>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  ncontains?: InputMaybe<Scalars['String']['input']>;
  nendsWith?: InputMaybe<Scalars['String']['input']>;
  neq?: InputMaybe<Scalars['String']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  nstartsWith?: InputMaybe<Scalars['String']['input']>;
  or?: InputMaybe<Array<StringOperationFilterInput>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

/** A text drawn on a zone's map; its name is the text */
export type TextMapPoint = Location & MapPoint & {
  __typename?: 'TextMapPoint';
  /** Side of the point the text is drawn from */
  anchor: MapTextAnchor;
  /** Blue of the text's colour */
  colorB: Scalars['UnsignedByte']['output'];
  /** Green of the text's colour */
  colorG: Scalars['UnsignedByte']['output'];
  /** Red of the text's colour */
  colorR: Scalars['UnsignedByte']['output'];
  /** Font of the text, e.g. font_default_text_giant */
  font: Scalars['String']['output'];
  /** Unique identifier of the map point */
  id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
};

export enum TomeHelpType {
  AdvancedHelp = 'ADVANCED_HELP',
  BeginnerHelp = 'BEGINNER_HELP',
  GameplayHelp = 'GAMEPLAY_HELP',
  None = 'NONE',
  UiHelp = 'UI_HELP'
}

export type TomeHelpTypeOperationFilterInput = {
  eq?: InputMaybe<TomeHelpType>;
  in?: InputMaybe<Array<TomeHelpType>>;
  neq?: InputMaybe<TomeHelpType>;
  nin?: InputMaybe<Array<TomeHelpType>>;
};

/** A connection to a list of items. */
export type TomeOfKnowledgeAchievementEntriesConnection = {
  __typename?: 'TomeOfKnowledgeAchievementEntriesConnection';
  /** A list of edges. */
  edges?: Maybe<Array<TomeOfKnowledgeAchievementEntriesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<TomeOfKnowledgeAchievementEntry>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type TomeOfKnowledgeAchievementEntriesEdge = {
  __typename?: 'TomeOfKnowledgeAchievementEntriesEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: TomeOfKnowledgeAchievementEntry;
};

export type TomeOfKnowledgeAchievementEntry = {
  __typename?: 'TomeOfKnowledgeAchievementEntry';
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  rewards: Array<TomeOfKnowledgeAchievementReward>;
  subType: TomeOfKnowledgeAchievementSubType;
};

export type TomeOfKnowledgeAchievementEntryFilterInput = {
  and?: InputMaybe<Array<TomeOfKnowledgeAchievementEntryFilterInput>>;
  /** Name */
  description?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<TomeOfKnowledgeAchievementEntryFilterInput>>;
  /** SubType */
  tomeAchievementSubTypeId?: InputMaybe<IdOperationFilterInput>;
};

export type TomeOfKnowledgeAchievementReward = {
  id: Scalars['ID']['output'];
};

export type TomeOfKnowledgeAchievementRewardActionCounter = TomeOfKnowledgeAchievementReward & {
  __typename?: 'TomeOfKnowledgeAchievementRewardActionCounter';
  /** Ability Info */
  ability: AbilityInfo;
  id: Scalars['ID']['output'];
};

export type TomeOfKnowledgeAchievementRewardItem = TomeOfKnowledgeAchievementReward & {
  __typename?: 'TomeOfKnowledgeAchievementRewardItem';
  /** Item is automatically added to player inventory */
  autoCreate: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  /** Item info */
  item: Item;
};

export type TomeOfKnowledgeAchievementRewardTitle = TomeOfKnowledgeAchievementReward & {
  __typename?: 'TomeOfKnowledgeAchievementRewardTitle';
  id: Scalars['ID']['output'];
  /** Tome of Knowledge entry */
  title: TomeOfKnowledgeEntry;
};

export type TomeOfKnowledgeAchievementSubType = {
  __typename?: 'TomeOfKnowledgeAchievementSubType';
  description: Scalars['String']['output'];
  entries: Array<TomeOfKnowledgeAchievementEntry>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  type: TomeOfKnowledgeAchievementType;
};

export type TomeOfKnowledgeAchievementType = {
  __typename?: 'TomeOfKnowledgeAchievementType';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  subTypes: Array<TomeOfKnowledgeAchievementSubType>;
};

/** A connection to a list of items. */
export type TomeOfKnowledgeEntriesConnection = {
  __typename?: 'TomeOfKnowledgeEntriesConnection';
  /** A list of edges. */
  edges?: Maybe<Array<TomeOfKnowledgeEntriesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<TomeOfKnowledgeEntry>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type TomeOfKnowledgeEntriesEdge = {
  __typename?: 'TomeOfKnowledgeEntriesEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: TomeOfKnowledgeEntry;
};

export type TomeOfKnowledgeEntry = SearchContent & {
  __typename?: 'TomeOfKnowledgeEntry';
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  /** The signed-in user's characters that have unlocked it, by name. Needs a signed-in user with the game_accounts:read and character_data:read scopes. */
  myCharacters?: Maybe<Array<Character>>;
  name: Scalars['String']['output'];
  realm: Realm;
  xp: Scalars['UnsignedInt']['output'];
};


export type TomeOfKnowledgeEntryMyCharactersArgs = {
  where?: InputMaybe<CharacterFilterInput>;
};

export type TomeOfKnowledgeEntryFilterInput = {
  and?: InputMaybe<Array<TomeOfKnowledgeEntryFilterInput>>;
  /** Description */
  description?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<TomeOfKnowledgeEntryFilterInput>>;
  /** Realm */
  realm?: InputMaybe<RealmsOperationFilterInput>;
  /** Tome of Knowledge section */
  tomeSection?: InputMaybe<NullableOfTomeSectionOperationFilterInput>;
  /** Type */
  type?: InputMaybe<TomeHelpTypeOperationFilterInput>;
  /** XP reward */
  xp?: InputMaybe<UnsignedIntOperationFilterInput>;
};

/** Tome Of Knowledge sections */
export enum TomeOfKnowledgeSection {
  Achievements = 'ACHIEVEMENTS',
  Bestiary = 'BESTIARY',
  GameFaq = 'GAME_FAQ',
  GameManual = 'GAME_MANUAL',
  Help = 'HELP',
  HistoryAndLore = 'HISTORY_AND_LORE',
  LiveEvent = 'LIVE_EVENT',
  NoteworthyPersons = 'NOTEWORTHY_PERSONS',
  OldWorldArmory = 'OLD_WORLD_ARMORY',
  PlayerTitles = 'PLAYER_TITLES',
  Tactics = 'TACTICS',
  Ward = 'WARD',
  WarJournal = 'WAR_JOURNAL',
  ZoneMaps = 'ZONE_MAPS'
}

/** A connection to a list of items. */
export type TomeUnlocksConnection = {
  __typename?: 'TomeUnlocksConnection';
  /** A list of edges. */
  edges?: Maybe<Array<TomeUnlocksEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<TomeOfKnowledgeEntry>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type TomeUnlocksEdge = {
  __typename?: 'TomeUnlocksEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: TomeOfKnowledgeEntry;
};

export enum TradeSkill {
  Apothecary = 'APOTHECARY',
  Butchering = 'BUTCHERING',
  Cultivation = 'CULTIVATION',
  None = 'NONE',
  Salvaging = 'SALVAGING',
  Scavenging = 'SCAVENGING',
  TalismanMaking = 'TALISMAN_MAKING'
}

export type UnsignedByteOperationFilterInput = {
  eq?: InputMaybe<Scalars['UnsignedByte']['input']>;
  gt?: InputMaybe<Scalars['UnsignedByte']['input']>;
  gte?: InputMaybe<Scalars['UnsignedByte']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['UnsignedByte']['input']>>>;
  lt?: InputMaybe<Scalars['UnsignedByte']['input']>;
  lte?: InputMaybe<Scalars['UnsignedByte']['input']>;
  neq?: InputMaybe<Scalars['UnsignedByte']['input']>;
  ngt?: InputMaybe<Scalars['UnsignedByte']['input']>;
  ngte?: InputMaybe<Scalars['UnsignedByte']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['UnsignedByte']['input']>>>;
  nlt?: InputMaybe<Scalars['UnsignedByte']['input']>;
  nlte?: InputMaybe<Scalars['UnsignedByte']['input']>;
};

export type UnsignedIntOperationFilterInput = {
  eq?: InputMaybe<Scalars['UnsignedInt']['input']>;
  gt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  gte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['UnsignedInt']['input']>>>;
  lt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  lte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  neq?: InputMaybe<Scalars['UnsignedInt']['input']>;
  ngt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  ngte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['UnsignedInt']['input']>>>;
  nlt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  nlte?: InputMaybe<Scalars['UnsignedInt']['input']>;
};

export type UnsignedIntOperationFilterInputType = {
  eq?: InputMaybe<Scalars['UnsignedInt']['input']>;
  gt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  gte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['UnsignedInt']['input']>>>;
  lt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  lte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  neq?: InputMaybe<Scalars['UnsignedInt']['input']>;
  ngt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  ngte?: InputMaybe<Scalars['UnsignedInt']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['UnsignedInt']['input']>>>;
  nlt?: InputMaybe<Scalars['UnsignedInt']['input']>;
  nlte?: InputMaybe<Scalars['UnsignedInt']['input']>;
};

export type UnsignedLongOperationFilterInputType = {
  eq?: InputMaybe<Scalars['UnsignedLong']['input']>;
  gt?: InputMaybe<Scalars['UnsignedLong']['input']>;
  gte?: InputMaybe<Scalars['UnsignedLong']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['UnsignedLong']['input']>>>;
  lt?: InputMaybe<Scalars['UnsignedLong']['input']>;
  lte?: InputMaybe<Scalars['UnsignedLong']['input']>;
  neq?: InputMaybe<Scalars['UnsignedLong']['input']>;
  ngt?: InputMaybe<Scalars['UnsignedLong']['input']>;
  ngte?: InputMaybe<Scalars['UnsignedLong']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['UnsignedLong']['input']>>>;
  nlt?: InputMaybe<Scalars['UnsignedLong']['input']>;
  nlte?: InputMaybe<Scalars['UnsignedLong']['input']>;
};

export type UnsignedShortOperationFilterInput = {
  eq?: InputMaybe<Scalars['UnsignedShort']['input']>;
  gt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  gte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['UnsignedShort']['input']>>>;
  lt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  lte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  neq?: InputMaybe<Scalars['UnsignedShort']['input']>;
  ngt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  ngte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['UnsignedShort']['input']>>>;
  nlt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  nlte?: InputMaybe<Scalars['UnsignedShort']['input']>;
};

export type UnsignedShortOperationFilterInputType = {
  eq?: InputMaybe<Scalars['UnsignedShort']['input']>;
  gt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  gte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['UnsignedShort']['input']>>>;
  lt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  lte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  neq?: InputMaybe<Scalars['UnsignedShort']['input']>;
  ngt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  ngte?: InputMaybe<Scalars['UnsignedShort']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['UnsignedShort']['input']>>>;
  nlt?: InputMaybe<Scalars['UnsignedShort']['input']>;
  nlte?: InputMaybe<Scalars['UnsignedShort']['input']>;
};

/** A connection to a list of items. */
export type UsedToPurchaseConnection = {
  __typename?: 'UsedToPurchaseConnection';
  /** A list of edges. */
  edges?: Maybe<Array<UsedToPurchaseEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<VendorItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type UsedToPurchaseEdge = {
  __typename?: 'UsedToPurchaseEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: VendorItem;
};

export type VendorItem = {
  __typename?: 'VendorItem';
  count: Scalars['UnsignedShort']['output'];
  creatures: Array<Creature>;
  item: Item;
  /** Cost in copper coins */
  price: Scalars['UnsignedInt']['output'];
  requiredItems: Array<VendorItemRequiredItem>;
  soldBy: Array<Creature>;
};

export type VendorItemFilterInput = {
  and?: InputMaybe<Array<VendorItemFilterInput>>;
  /** Number of the item sold per purchase */
  count?: InputMaybe<UnsignedShortOperationFilterInput>;
  /** The item sold */
  item?: InputMaybe<ItemFilterInput>;
  or?: InputMaybe<Array<VendorItemFilterInput>>;
  /** Cost in copper coins */
  price?: InputMaybe<UnsignedIntOperationFilterInput>;
};

export type VendorItemRequiredItem = {
  __typename?: 'VendorItemRequiredItem';
  /** Amount needed */
  count: Scalars['UnsignedShort']['output'];
  item: Item;
};

/** A connection to a list of items. */
export type VendorItemsConnection = {
  __typename?: 'VendorItemsConnection';
  /** A list of edges. */
  edges?: Maybe<Array<VendorItemsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<VendorItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type VendorItemsEdge = {
  __typename?: 'VendorItemsEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: VendorItem;
};

/** Holds information about one attacker in a kill */
export type Victim = {
  __typename?: 'Victim';
  /** Character information */
  character: Character;
  /** Guild at the time of the kill */
  guild?: Maybe<Guild>;
  /** Level at the time of the kill */
  level: Scalars['UnsignedByte']['output'];
  /** Renown rank at the time of the kill */
  renownRank: Scalars['UnsignedByte']['output'];
};

/** The signed-in user */
export type Viewer = {
  __typename?: 'Viewer';
  /** One of the user's characters, with what only its owner may see; null if it isn't theirs. Needs the character_data:read scope too. */
  character?: Maybe<OwnedCharacter>;
  /** The characters of all the user's game accounts on this server, in one list by name */
  characters: Array<Character>;
  /** The user's game accounts on this server, in the order their account lists them, each with its characters by name */
  gameAccounts: Array<GameAccount>;
  /** The items of all the user's characters, equipped, carried and banked, by name. Needs the character_data:read scope too. */
  items: Array<OwnedItem>;
  /** The entries of the user's characters on a leaderboard, by rank, ranked or not: a month's Deathmatch board (this month's without an id), or a ranked season's board by its type. Its other entries are shown only if in its top ranks. */
  rankedLeaderboard: Array<RankedLeaderboardCharacter>;
};


/** The signed-in user */
export type ViewerCharacterArgs = {
  id: Scalars['ID']['input'];
};


/** The signed-in user */
export type ViewerItemsArgs = {
  where?: InputMaybe<OwnedItemFilterInput>;
};


/** The signed-in user */
export type ViewerRankedLeaderboardArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
  type?: RankedLeaderboardRatingType;
};

/** Activities in a War Journal entry */
export type WarJournalActivity = {
  __typename?: 'WarJournalActivity';
  activityType: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  /** Map point the activity is: a landmark, chapter or war camp pin; null for none */
  mapPoint?: Maybe<MapPoint>;
  /** Name of the activity */
  name: Scalars['String']['output'];
  /** Objective the activity is: a public quest's (the public quest has the same id) or a battlefield objective; null for none */
  objective?: Maybe<Objective>;
  /** Scenario the activity is; null for none */
  scenario?: Maybe<Scenario>;
  tasks: Array<WarJournalActivityTask>;
  text: Scalars['String']['output'];
  zone?: Maybe<Zone>;
};

/** Tasks in a War Journal activity */
export type WarJournalActivityTask = {
  __typename?: 'WarJournalActivityTask';
  name: Scalars['String']['output'];
  /** Stage (node index) of the activity's objective the task stands for; null for none */
  stage?: Maybe<Scalars['Int']['output']>;
  text: Scalars['String']['output'];
};

/** Entries in the War Journal */
export type WarJournalEntry = SearchContent & {
  __typename?: 'WarJournalEntry';
  activities: Array<WarJournalActivity>;
  area?: Maybe<ZoneArea>;
  /** Creatures that are part of the entry (chapter) */
  creatures: Array<Creature>;
  id: Scalars['ID']['output'];
  /** Rewards for reaching the chapter's influence tiers. At each tier the player picks one of the rewards their career can use */
  influenceRewards: Array<ChapterInfluenceReward>;
  isRvR: Scalars['Boolean']['output'];
  locationText?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  npcName?: Maybe<Scalars['String']['output']>;
  /** Creatures npcName names, in order */
  npcs: Array<Creature>;
  /** Quests that are part of the entry (chapter) */
  quests: Array<Quest>;
  shortTitle?: Maybe<Scalars['String']['output']>;
  storyline: WarJournalStoryline;
  text?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  zone?: Maybe<Zone>;
};


/** Entries in the War Journal */
export type WarJournalEntryInfluenceRewardsArgs = {
  career?: InputMaybe<Career>;
};

export type WarJournalEntryFilterInput = {
  and?: InputMaybe<Array<WarJournalEntryFilterInput>>;
  areaId?: InputMaybe<IdOperationFilterInput>;
  isRvR?: InputMaybe<BooleanOperationFilterInput>;
  /** Name of the entry */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<WarJournalEntryFilterInput>>;
  storylineId?: InputMaybe<IdOperationFilterInput>;
  zoneId?: InputMaybe<IdOperationFilterInput>;
};

/** Storylines in the War Journal */
export type WarJournalStoryline = SearchContent & {
  __typename?: 'WarJournalStoryline';
  entries: Array<WarJournalEntry>;
  id: Scalars['ID']['output'];
  /** Name of the storyline */
  name: Scalars['String']['output'];
  summary: Scalars['String']['output'];
};

export type WarJournalStorylineFilterInput = {
  and?: InputMaybe<Array<WarJournalStorylineFilterInput>>;
  /** Name of the storyline */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<WarJournalStorylineFilterInput>>;
};

/** A war camp's pin on a zone's map */
export type WarcampMapPoint = Location & MapPoint & SearchContent & {
  __typename?: 'WarcampMapPoint';
  /** If false, the pin stays where it falls on a round map, cut to the circle, instead of being moved to its edge */
  allowGutter: Scalars['Boolean']['output'];
  /** Icon set of an objective's or keep's states */
  iconSet?: Maybe<Scalars['UnsignedByte']['output']>;
  /** Unique identifier of the map point */
  id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Live event the pin shows during only; null is always */
  liveEvent?: Maybe<LiveEvent>;
  /** Icon (mapicons.xml); null is the pin type's default (mappointdefaults.csv) */
  mapIcon?: Maybe<Scalars['UnsignedShort']['output']>;
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** Number of the point in its zone (its id in mappoints.xml) */
  number: Scalars['UnsignedShort']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
  /** Race of the war camp; also gives its realm */
  race?: Maybe<Faction>;
  /** Realm of the war camp */
  realm?: Maybe<Realm>;
  /** Services shown on the tooltip */
  services: Array<HubService>;
};

export type ZandriExpeditionEvent = Event & {
  __typename?: 'ZandriExpeditionEvent';
  endTime?: Maybe<Scalars['DateTime']['output']>;
  name: Scalars['String']['output'];
  startTime: Scalars['DateTime']['output'];
};

/** A Zandri expedition started or ended */
export type ZandriExpeditionLogEntry = EventLogEntry & {
  __typename?: 'ZandriExpeditionLogEntry';
  /** When the expedition started, the same in its start and end entries */
  expeditionStart?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier of the entry */
  id: Scalars['ID']['output'];
  /** Destruction's points at the end; null when it started */
  pointsDestruction?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Order's points at the end; null when it started */
  pointsOrder?: Maybe<Scalars['UnsignedInt']['output']>;
  /** Realm that won, when it ended; none if it closed without a winner */
  realm?: Maybe<Realm>;
  /** When it happened */
  time: Scalars['DateTime']['output'];
  /** What happened */
  type: EventLogType;
  /** Zone it happened in, if it happened in one */
  zone?: Maybe<Zone>;
};

export type Zone = SearchContent & {
  __typename?: 'Zone';
  /** The areas of the zone */
  areas: Array<ZoneArea>;
  /** Creatures in the zone */
  creatureSpawns: Array<CreatureSpawn>;
  /** Game objects in the zone */
  gameObjectSpawns: Array<GameObjectSpawn>;
  /** The unique id of the zone */
  id: Scalars['ID']['output'];
  /** Locations in the zone */
  locations: Array<Location>;
  /** The points of the zone's map, in their order in its mappoints.xml; not the pins of a live event that isn't an enabled one, which never show */
  mapPoints: Array<MapPoint>;
  /** The map setup of the zone */
  mapSetup?: Maybe<MapSetup>;
  /** The name of the zone */
  name: Scalars['String']['output'];
  /** War journal entries in the zone */
  warJournalEntries: Array<WarJournalEntry>;
};

export type ZoneArea = {
  __typename?: 'ZoneArea';
  /** Id of the zone area in the zone */
  id: Scalars['ID']['output'];
  /** The map setup of the zone area */
  mapSetup?: Maybe<MapSetup>;
  /** The name of the zone area */
  name?: Maybe<Scalars['String']['output']>;
  /** Zone information */
  zone: Zone;
};

/** A zone and the number of matching kills in it */
export type ZoneKillCount = {
  __typename?: 'ZoneKillCount';
  /** Number of matching kills */
  count: Scalars['Int']['output'];
  /** Zone information */
  zone?: Maybe<Zone>;
  /** Zone Id */
  zoneId: Scalars['ID']['output'];
};

/** An RvR zone locked or opened for capture. A pairing that locks or opens as a whole (tiers 1 to 3) has an entry for each of its zones */
export type ZoneLogEntry = EventLogEntry & {
  __typename?: 'ZoneLogEntry';
  /** Unique identifier of the entry */
  id: Scalars['ID']['output'];
  /** Realm that won the zone, when it locked; none for a draw or when it opened */
  realm?: Maybe<Realm>;
  /** Region the zone's battlefront is in */
  regionId?: Maybe<Scalars['ID']['output']>;
  /** Tier of the campaign the zone is in */
  tier?: Maybe<Scalars['Byte']['output']>;
  /** When it happened */
  time: Scalars['DateTime']['output'];
  /** What happened */
  type: EventLogType;
  /** Zone it happened in, if it happened in one */
  zone?: Maybe<Zone>;
};

/** A zone transition on a zone's map; its name is the text the map shows */
export type ZoneTransitionMapPoint = Location & MapPoint & {
  __typename?: 'ZoneTransitionMapPoint';
  /** Unique identifier of the map point */
  id: Scalars['ID']['output'];
  /** Place of the point in its zone's mappoints.xml; the client numbers the pins in this order */
  index: Scalars['UnsignedShort']['output'];
  /** Internal name of the point */
  name: Scalars['String']['output'];
  /** Where the point is; its zone is not always the zone whose map lists it */
  position: Position;
  /** Zone the transition leads to */
  toZone?: Maybe<Zone>;
};

export enum ZoneType {
  Instance = 'INSTANCE',
  Normal = 'NORMAL',
  Scenario = 'SCENARIO'
}
