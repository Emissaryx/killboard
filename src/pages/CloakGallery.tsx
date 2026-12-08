import { gql } from '@apollo/client';
import { useApolloClient, useQuery } from '@apollo/client/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  WarhammerFilterPanel,
  WarhammerSelect,
} from '@/components/global/WarhammerFormControls';
import {
  Career,
  type CloakGalleryDropSourcesQuery,
  type CloakGalleryDropSourcesQueryVariables,
  type CloakGalleryPageQuery,
  type CloakGalleryPageQueryVariables,
  type CloakGalleryQuestRewardsQuery,
  type CloakGalleryQuestRewardsQueryVariables,
  type CloakGallerySourcesQuery,
  type CloakGallerySourcesQueryVariables,
  Gender,
  ItemRarity,
  Race,
  Realm,
} from '@/__generated__/graphql';
import cloakGalleryReferenceScope from '@/data/cloakGalleryReferenceScope.json';
import cloakGalleryWikiSources from '@/data/cloakGalleryWikiSources.json';
import type { WarhammerOption } from '@/components/global/WarhammerFormControls';
import { vendorCreatureWithRecordedLocation } from '@/components/item/vendorCreature';
import {
  type ItemAcquisitionSource,
  itemAcquisitionCategoryLabels,
  orderItemAcquisitionSources,
} from '@/components/item/itemAcquisition';
import { getCareerRealm } from '@/components/kill/careerRealm';
import { careerIcon } from '@/utils';
import { itemNameClass } from '@/itemUtils';
import './CloakGallery.scss';

const CLOAKS = gql`
  query CloakGalleryPage($itemIds: [ID!]!, $first: Int!, $after: String) {
    items(where: { id: { in: $itemIds } }, first: $first, after: $after) {
      nodes {
        id
        name
        rarity
        modelId
        dyeable
        basePrimaryDye {
          id
        }
        baseSecondaryDye {
          id
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

const CLOAK_SOURCES = gql`
  query CloakGallerySources($itemIds: [ID!]!, $first: Int!) {
    items(where: { id: { in: $itemIds } }, first: $first) {
      nodes {
        id
        rewardedFromQuests(first: 3) {
          totalCount
          nodes {
            id
            name
            raceRestriction
            careerRestriction
            type {
              isTome
              isRvR
              isPlayerKill
            }
            starterCreatures {
              id
              name
              realm
            }
          }
        }
        rewardedFromChapters(first: 3) {
          totalCount
          nodes {
            id
            name
            rewards {
              realm
              item {
                id
                raceRestriction
                careerRestriction
              }
            }
          }
        }
        soldByVendors(first: 3) {
          totalCount
          nodes {
            creatures {
              id
              name
              realm
              spawns {
                id
              }
            }
          }
        }
        dropsFromCreatures(first: 2) {
          totalCount
          nodes {
            id
            name
            realm
          }
        }
        dropsFromGameObjects(first: 2) {
          totalCount
          nodes {
            id
            name
          }
        }
      }
    }
  }
`;

const CLOAK_QUESTS = gql`
  query CloakGalleryQuestRewards($itemId: ID!, $first: Int!, $after: String) {
    item(id: $itemId) {
      id
      rewardedFromQuests(first: $first, after: $after) {
        nodes {
          id
          name
          raceRestriction
          careerRestriction
          type {
            isTome
            isRvR
            isPlayerKill
          }
          starterCreatures {
            id
            name
            realm
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
`;

const CLOAK_DROPS = gql`
  query CloakGalleryDropSources(
    $itemId: ID!
    $first: Int!
    $creatureAfter: String
    $gameObjectAfter: String
    $includeCreatures: Boolean!
    $includeGameObjects: Boolean!
  ) {
    item(id: $itemId) {
      id
      dropsFromCreatures(first: $first, after: $creatureAfter)
        @include(if: $includeCreatures) {
        nodes {
          id
          name
          title
          realm
          spawns {
            zone {
              id
              name
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
      dropsFromGameObjects(first: $first, after: $gameObjectAfter)
        @include(if: $includeGameObjects) {
        nodes {
          id
          name
          spawns {
            zone {
              id
              name
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
`;

const CLOAK_VENDOR_LIST = gql`
  query CloakGalleryVendorList($itemId: ID!, $first: Int!, $after: String) {
    item(id: $itemId) {
      id
      soldByVendors(first: $first, after: $after) {
        nodes {
          creatures {
            id
            name
            realm
            spawns {
              id
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
`;

const raceChoices: readonly [Race, string, Career, readonly Gender[]][] = [
  [Race.Dwarf, 'Dwarf', Career.IronBreaker, [Gender.Male, Gender.Female]],
  [
    Race.Empire,
    'Empire',
    Career.KnightOfTheBlazingSun,
    [Gender.Male, Gender.Female],
  ],
  [Race.HighElf, 'High Elf', Career.SwordMaster, [Gender.Male, Gender.Female]],
  [Race.Orc, 'Orc', Career.BlackOrc, [Gender.Male]],
  [Race.Goblin, 'Goblin', Career.Shaman, [Gender.Male]],
  [Race.Chaos, 'Chaos', Career.Magus, [Gender.Male, Gender.Female]],
  [Race.DarkElf, 'Dark Elf', Career.Sorcerer, [Gender.Male, Gender.Female]],
];

const bodyCodeByRaceGender: Record<string, CloakBody> = {
  [`${Race.Dwarf}:${Gender.Male}`]: 'dwm',
  [`${Race.Dwarf}:${Gender.Female}`]: 'dwf',
  [`${Race.Empire}:${Gender.Male}`]: 'emm',
  [`${Race.Empire}:${Gender.Female}`]: 'emf',
  [`${Race.HighElf}:${Gender.Male}`]: 'hem',
  [`${Race.HighElf}:${Gender.Female}`]: 'hef',
  [`${Race.Orc}:${Gender.Male}`]: 'orm',
  [`${Race.Goblin}:${Gender.Male}`]: 'gom',
  [`${Race.Chaos}:${Gender.Male}`]: 'cmm',
  [`${Race.Chaos}:${Gender.Female}`]: 'cmf',
  [`${Race.DarkElf}:${Gender.Male}`]: 'dem',
  [`${Race.DarkElf}:${Gender.Female}`]: 'def',
};

type CloakItem = NonNullable<
  NonNullable<CloakGalleryPageQuery['items']>['nodes']
>[number];
type CloakBody = keyof typeof cloakGalleryReferenceScope.bodies;
type CloakSources = NonNullable<
  NonNullable<CloakGallerySourcesQuery['items']>['nodes']
>[number];
type CloakQuest = NonNullable<
  NonNullable<
    NonNullable<CloakGalleryQuestRewardsQuery['item']>['rewardedFromQuests']
  >['nodes']
>[number];
type CloakVendor = {
  id: string;
  name: string;
  realm: Realm | null;
  spawns: Array<{ id: string }>;
};
const cloakQuestEligibility = (
  quest: CloakQuest,
  race: Race,
  career: Career,
  realm: Realm,
) => {
  if (
    (quest.raceRestriction.length > 0 &&
      !quest.raceRestriction.includes(race)) ||
    (quest.careerRestriction.length > 0 &&
      !quest.careerRestriction.includes(career))
  )
    return { eligible: false, unknownRealm: false };
  const realms = new Set(
    quest.starterCreatures
      .map((creature) => creature.realm)
      .filter((value): value is Realm => value != null),
  );
  const unknownRealm =
    quest.starterCreatures.length === 0 ||
    quest.starterCreatures.some((creature) => creature.realm == null);
  const compatible =
    realms.size > 1 || realms.has(Realm.Neutral) || realms.has(realm);
  const knownOppositeOnly = realms.size === 1 && !compatible && !unknownRealm;
  return {
    eligible: !knownOppositeOnly,
    unknownRealm: unknownRealm && !compatible,
  };
};
type CloakGalleryCard = {
  key: string;
  item: CloakItem;
  identicalItems: CloakItem[];
  origins: string[];
};
type CloakGallerySort =
  | 'name-asc'
  | 'name-desc'
  | 'source'
  | 'rarity-desc'
  | 'rarity-asc'
  | 'dyeable-first';
type CloakGalleryRenderManifest = {
  schemaVersion: 2;
  status: 'complete';
  appearanceCount: 1404;
  imageCount: 2808;
  background: '#252525';
  items: Array<{
    key: string;
    renderKey?: string;
    appearanceKey?: string;
    body: CloakBody;
    itemId: string;
    modelId: number;
    worn: string;
    isolated: string;
    background: '#252525';
    width: 640;
    height: 760;
    aliases: Array<{ itemId: string }>;
  }>;
};

type CloakAppearanceImages = { worn: string; isolated: string };
const CLOAK_GALLERY_IMAGE_BASE =
  'https://images.returnofreckoning.com/killboard/cloak-gallery/';

const cloakAppearanceKey = (item: CloakItem) =>
  item.modelId == null
    ? `item:${item.id}`
    : `model:${item.modelId}:dye:${item.dyeable}:primary:${item.basePrimaryDye?.id ?? 'none'}:secondary:${item.baseSecondaryDye?.id ?? 'none'}`;
const uniqueCloakAppearanceCount = (items: CloakItem[]) =>
  new Set(items.map(cloakAppearanceKey)).size;
const formatCatalogueOrigin = (origin: string) =>
  origin
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => `${word[0].toLocaleUpperCase()}${word.slice(1)}`)
    .join(' ');
const liveEventOriginSlugs = new Set([
  'april-fools',
  'daemon-moon-bleeding',
  'daemon-moon-decaying',
  'daemon-moon-rising',
  'eastern-wyvern-hunt',
  'eastern-wyvern-le',
  'feast-of-shoika',
  'goldtooth-s-great-feast',
  'hexensnacht',
  'keg-end',
  'march-of-the-greenskins',
  'night-of-masks',
  'night-of-murder',
  'pie-week',
  'return-of-reckoning-10th-anniversary',
  'return-of-reckoning-anniversary',
  'rise-of-the-tomb-kings',
  'seas-of-slaughter',
  'sigmartag',
  'twilight-s-tide',
  'waking-day',
  'warhammer-18th-anniversary',
  'wild-hunt',
]);
const simpleCatalogueOrigin = (origin: string) => {
  const key = origin
    .trim()
    .toLocaleLowerCase()
    .replace(/[\s_]+/g, '-');
  if (key === 'other' || !liveEventOriginSlugs.has(key)) return null;
  return {
    category: 'liveEvent' as const,
    label: formatCatalogueOrigin(key),
  };
};

type CloakVendorListResult = {
  item?: {
    soldByVendors?: {
      nodes?: Array<{ creatures: CloakVendor[] }> | null;
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
    } | null;
  } | null;
};

const CloakVendorDetails = ({
  itemId,
  previewVendors,
  selectedRealm,
}: {
  itemId: string;
  previewVendors: CloakVendor[];
  selectedRealm: Realm;
}) => {
  const client = useApolloClient();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [vendorRecords, setVendorRecords] = useState<CloakVendor[] | null>(
    null,
  );
  const [failed, setFailed] = useState(false);
  const loadVendors = async () => {
    setLoading(true);
    setFailed(false);
    try {
      const all: CloakVendor[] = [];
      let after: string | null = null;
      let hasNextPage = true;
      while (hasNextPage) {
        const response = await client.query<
          CloakVendorListResult,
          { itemId: string; first: number; after: string | null }
        >({
          query: CLOAK_VENDOR_LIST,
          variables: { itemId, first: 10, after },
          fetchPolicy: 'network-only',
        });
        const page: CloakVendorListResult = response.data ?? {};
        const connection:
          | NonNullable<
              NonNullable<CloakVendorListResult['item']>['soldByVendors']
            >
          | null
          | undefined = page.item?.soldByVendors;
        all.push(
          ...(connection?.nodes ?? []).flatMap((offer) => offer.creatures),
        );
        hasNextPage = connection?.pageInfo.hasNextPage ?? false;
        after = connection?.pageInfo.endCursor ?? null;
        if (hasNextPage && !after) throw new Error('Missing vendor cursor');
      }
      setVendorRecords(all);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };
  const onToggle = (event: React.SyntheticEvent<HTMLDetailsElement>) => {
    const isOpen = event.currentTarget.open;
    setOpen(isOpen);
    if (isOpen && vendorRecords == null && !loading) void loadVendors();
  };
  const shownVendors = useMemo(() => {
    const candidates = vendorRecords
      ? vendorRecords.filter(
          (vendor) =>
            vendor.realm === selectedRealm ||
            vendor.realm === Realm.Neutral ||
            vendor.realm == null,
        )
      : previewVendors;
    const grouped = new Map<string, CloakVendor[]>();
    for (const vendor of candidates) {
      const key = vendor.name.trim().toLocaleLowerCase();
      grouped.set(key, [...(grouped.get(key) ?? []), vendor]);
    }
    return [...grouped.values()].map((aliases) =>
      vendorCreatureWithRecordedLocation(aliases)!,
    );
  }, [previewVendors, selectedRealm, vendorRecords]);
  const vendorCount = vendorRecords == null ? null : shownVendors.length;
  return (
    <details
      className="cloak-gallery-page__vendors"
      onToggle={onToggle}
      open={open}
    >
      <summary>
        {vendorCount == null
          ? 'Available from Vendors'
          : `Available from Vendors (${vendorCount})`}
      </summary>
      {loading && <p role="status">Loading vendors…</p>}
      {failed && (
        <p role="alert">
          Vendor list unavailable.{' '}
          <button onClick={() => void loadVendors()}>Retry</button>
        </p>
      )}
      {vendorRecords != null && !shownVendors.length && (
        <p>No vendors listed.</p>
      )}
      <ul>
        {shownVendors.map((vendor) => (
          <li key={vendor.id}>
            <Link to={`/creature/${vendor.id}`}>{vendor.name}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
};

const CloakQuestDetails = ({
  itemId,
  race,
  career,
  realm,
}: {
  itemId: string;
  race: Race;
  career: Career;
  realm: Realm;
}) => {
  const client = useApolloClient();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [questRecords, setQuestRecords] = useState<CloakQuest[] | null>(null);
  const loadQuests = async () => {
    setLoading(true);
    setFailed(false);
    try {
      const all: CloakQuest[] = [];
      let after: string | null = null;
      let hasNextPage = true;
      while (hasNextPage) {
        const result = await client.query<
          CloakGalleryQuestRewardsQuery,
          CloakGalleryQuestRewardsQueryVariables
        >({
          query: CLOAK_QUESTS,
          variables: { itemId, first: 50, after },
          fetchPolicy: 'network-only',
        });
        const page: CloakGalleryQuestRewardsQuery = result.data ?? {
          item: null,
        };
        const connection = page.item?.rewardedFromQuests;
        all.push(...(connection?.nodes ?? []));
        hasNextPage = connection?.pageInfo.hasNextPage ?? false;
        after = connection?.pageInfo.endCursor ?? null;
        if (hasNextPage && !after) throw new Error('Missing quest cursor');
      }
      setQuestRecords(all);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };
  const quests = (questRecords ?? []).filter(
    (quest) => cloakQuestEligibility(quest, race, career, realm).eligible,
  );
  const onToggle = (event: React.SyntheticEvent<HTMLDetailsElement>) => {
    const isOpen = event.currentTarget.open;
    setOpen(isOpen);
    if (isOpen && questRecords == null && !loading) void loadQuests();
  };
  return (
    <details
      className="cloak-gallery-page__quest-details"
      onToggle={onToggle}
      open={open}
    >
      <summary>
        {questRecords == null
          ? 'Quest Reward'
          : `Quest Reward (${quests.length})`}
      </summary>
      {loading && <p role="status">Loading…</p>}
      {failed && (
        <p role="alert">
          Quest list unavailable.{' '}
          <button type="button" onClick={() => void loadQuests()}>
            Retry
          </button>
        </p>
      )}
      {questRecords != null && quests.length === 0 && <p>Source Unknown</p>}
      <ul>
        {quests.map((quest) => (
          <li key={quest.id}>
            <Link to={`/quest/${quest.id}`}>{quest.name}</Link>
            {quest.type.isTome && <span> · Tome of Knowledge</span>}
            {quest.type.isRvR && <span> · RvR</span>}
            {quest.starterCreatures.length > 0 ? (
              <div>
                Questgiver:{' '}
                {quest.starterCreatures.map((creature, index) => (
                  <span key={creature.id}>
                    {index > 0 ? ', ' : ''}
                    <Link to={`/creature/${creature.id}`}>{creature.name}</Link>
                  </span>
                ))}
              </div>
            ) : (
              <div>Questgiver unknown</div>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
};

type CloakCreatureDrop = NonNullable<
  NonNullable<
    NonNullable<CloakGalleryDropSourcesQuery['item']>['dropsFromCreatures']
  >['nodes']
>[number];
type CloakGameObjectDrop = NonNullable<
  NonNullable<
    NonNullable<CloakGalleryDropSourcesQuery['item']>['dropsFromGameObjects']
  >['nodes']
>[number];

const CloakDropDetails = ({
  itemId,
  selectedRealm,
  creatureDropCount,
  gameObjectDropCount,
}: {
  itemId: string;
  selectedRealm: Realm;
  creatureDropCount: number;
  gameObjectDropCount: number;
}) => {
  const client = useApolloClient();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [creatureDrops, setCreatureDrops] = useState<
    CloakCreatureDrop[] | null
  >(null);
  const [gameObjectDrops, setGameObjectDrops] = useState<
    CloakGameObjectDrop[] | null
  >(null);
  const loadDrops = async () => {
    setLoading(true);
    setFailed(false);
    try {
      const creatures: CloakCreatureDrop[] = [];
      const gameObjects: CloakGameObjectDrop[] = [];
      let creatureAfter: string | null = null;
      let gameObjectAfter: string | null = null;
      let includeCreatures = true;
      let includeGameObjects = true;
      while (includeCreatures || includeGameObjects) {
        const result = await client.query<
          CloakGalleryDropSourcesQuery,
          CloakGalleryDropSourcesQueryVariables
        >({
          query: CLOAK_DROPS,
          variables: {
            itemId,
            first: 10,
            creatureAfter,
            gameObjectAfter,
            includeCreatures,
            includeGameObjects,
          },
          fetchPolicy: 'network-only',
        });
        const page: CloakGalleryDropSourcesQuery = result.data ?? {
          item: null,
        };
        const creatureConnection = page.item?.dropsFromCreatures;
        const gameObjectConnection = page.item?.dropsFromGameObjects;
        creatures.push(...(creatureConnection?.nodes ?? []));
        gameObjects.push(...(gameObjectConnection?.nodes ?? []));
        includeCreatures = creatureConnection?.pageInfo.hasNextPage ?? false;
        includeGameObjects =
          gameObjectConnection?.pageInfo.hasNextPage ?? false;
        creatureAfter = creatureConnection?.pageInfo.endCursor ?? null;
        gameObjectAfter = gameObjectConnection?.pageInfo.endCursor ?? null;
        if (
          (includeCreatures && !creatureAfter) ||
          (includeGameObjects && !gameObjectAfter)
        )
          throw new Error('Missing drop-source cursor');
      }
      setCreatureDrops(creatures);
      setGameObjectDrops(gameObjects);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };
  const eligibleCreatures = (creatureDrops ?? []).filter(
    (creature) =>
      creature.realm === selectedRealm ||
      creature.realm === Realm.Neutral ||
      creature.realm == null,
  );
  const dropCount = eligibleCreatures.length + (gameObjectDrops?.length ?? 0);
  const onToggle = (event: React.SyntheticEvent<HTMLDetailsElement>) => {
    const isOpen = event.currentTarget.open;
    setOpen(isOpen);
    if (isOpen && creatureDrops == null && gameObjectDrops == null && !loading)
      void loadDrops();
  };
  return (
    <details
      className="cloak-gallery-page__drop-details"
      onToggle={onToggle}
      open={open}
    >
      <summary>
        {creatureDrops == null || gameObjectDrops == null
          ? [
              creatureDropCount > 0 ? 'Creature Drops' : '',
              gameObjectDropCount > 0 ? 'Source Unknown' : '',
            ]
              .filter(Boolean)
              .join(' · ')
          : [
              eligibleCreatures.length > 0
                ? `Creature Drops (${eligibleCreatures.length})`
                : '',
              (gameObjectDrops?.length ?? 0) > 0
                ? `Source Unknown (${gameObjectDrops?.length ?? 0})`
                : '',
            ]
              .filter(Boolean)
              .join(' · ')}
      </summary>
      {loading && <p role="status">Loading…</p>}
      {failed && (
        <p role="alert">
          Drop list unavailable.{' '}
          <button type="button" onClick={() => void loadDrops()}>
            Retry
          </button>
        </p>
      )}
      {creatureDrops != null && gameObjectDrops != null && dropCount === 0 && (
        <p>Source Unknown</p>
      )}
      <ul>
        {eligibleCreatures.map((creature) => {
          const zones = [
            ...new Set(creature.spawns.map(({ zone }) => zone.name)),
          ];
          return (
            <li key={`creature:${creature.id}`}>
              <Link to={`/creature/${creature.id}`}>{creature.name}</Link>
              {zones.length > 0 && <span> · {zones.join(', ')}</span>}
            </li>
          );
        })}
        {(gameObjectDrops ?? []).map((gameObject) => {
          const zones = [
            ...new Set(gameObject.spawns.map(({ zone }) => zone.name)),
          ];
          return (
            <li key={`gameobject:${gameObject.id}`}>
              <Link to={`/gameobject/${gameObject.id}`}>{gameObject.name}</Link>
              {zones.length > 0 && <span> · {zones.join(', ')}</span>}
            </li>
          );
        })}
      </ul>
    </details>
  );
};

const CloakAcquisitionSummary = ({
  sources,
}: {
  sources: ItemAcquisitionSource[];
}) => {
  const summarySources = sources.filter(
    (source) =>
      source.category === 'chapterInfluence' ||
      source.category === 'unknown' ||
      source.category === 'liveEvent' ||
      source.category === 'tomeUnlock',
  );
  if (!summarySources.length) return null;
  return (
    <div className="cloak-gallery-page__acquisition-summary">
      {summarySources.map((source) => (
        <p key={`${source.category}:${source.label}`}>
          {source.category === 'liveEvent' ? (
            <>Live Event{source.label ? ` · ${source.label}` : ''}</>
          ) : source.category === 'tomeUnlock' ? (
            <>
              Tome of Knowledge ·{' '}
              {source.href ? (
                <a href={source.href} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              ) : (
                source.label
              )}
            </>
          ) : source.category === 'chapterInfluence' ? (
            <>Chapter Reward · {source.label}</>
          ) : (
            <>Source Unknown</>
          )}
        </p>
      ))}
    </div>
  );
};

const CloakGallery = () => {
  const { t } = useTranslation('pages');
  const client = useApolloClient();
  const [race, setRace] = useState<Race>(Race.Orc);
  const [gender, setGender] = useState<Gender>(Gender.Male);
  const [chaosBodyGroup, setChaosBodyGroup] = useState<
    'chosen-marauder' | 'zealot-magus'
  >('zealot-magus');
  const [search, setSearch] = useState('');
  const [dyeableOnly, setDyeableOnly] = useState(false);
  const [origin, setOrigin] = useState('All');
  const [sort, setSort] = useState<CloakGallerySort>('name-asc');
  const [featuredCloak, setFeaturedCloak] = useState('');
  const [renderImages, setRenderImages] = useState<
    Record<string, CloakAppearanceImages>
  >({});
  const [sourcesById, setSourcesById] = useState<Record<string, CloakSources>>(
    {},
  );
  const requestedSourceIds = useRef(new Set<string>());
  const inFlightCatalogueBodies = useRef(new Set<CloakBody>());
  const completeCatalogueBodies = useRef(new Set<CloakBody>());
  const [catalogueCompleteFor, setCatalogueCompleteFor] =
    useState<CloakBody | null>(null);
  const [catalogueLoadFailedFor, setCatalogueLoadFailedFor] =
    useState<CloakBody | null>(null);

  useEffect(() => {
    let active = true;
    void fetch('/gear-preview/cloak-gallery/war69-complete/manifest.json')
      .then((response) => {
        if (!response.ok) throw new Error('Cloak render manifest unavailable.');
        return response.json() as Promise<CloakGalleryRenderManifest>;
      })
      .then((manifest) => {
        if (
          !active ||
          manifest.schemaVersion !== 2 ||
          manifest.status !== 'complete' ||
          manifest.background !== '#252525' ||
          manifest.appearanceCount !== 1404 ||
          manifest.imageCount !== 2808 ||
          !Array.isArray(manifest.items)
        )
          return;
        const scopeByBody = cloakGalleryReferenceScope.bodies;
        const entriesByBody = new Map<CloakBody, typeof manifest.items>();
        for (const entry of manifest.items) {
          const bodyEntries = entriesByBody.get(entry.body) ?? [];
          bodyEntries.push(entry);
          entriesByBody.set(entry.body, bodyEntries);
        }
        const validManifest = Object.keys(scopeByBody).every((body) => {
          const bodyCode = body as CloakBody;
          const expectedModels = new Set(
            scopeByBody[bodyCode].map(({ modelId }) => modelId),
          );
          const entries = entriesByBody.get(bodyCode) ?? [];
          const manifestModels = new Set(entries.map(({ modelId }) => modelId));
          return (
            entries.length === 108 &&
            manifestModels.size === 108 &&
            [...expectedModels].every((modelId) =>
              manifestModels.has(modelId),
            ) &&
            entries.every(
              (entry) =>
                entry.background === '#252525' &&
                entry.width === 640 &&
                entry.height === 760 &&
                scopeByBody[bodyCode].some(
                  (approved) =>
                    approved.modelId === entry.modelId &&
                    (approved.itemId === entry.itemId ||
                      entry.aliases.some(
                        (alias) => alias.itemId === approved.itemId,
                      )),
                ),
            )
          );
        });
        if (!validManifest || manifest.items.length !== 1404) return;
        const images: Record<string, CloakAppearanceImages> = {};
        for (const entry of manifest.items)
          images[`${entry.body}|${entry.modelId}`] = {
            worn: new URL(entry.worn, CLOAK_GALLERY_IMAGE_BASE).toString(),
            isolated: new URL(entry.isolated, CLOAK_GALLERY_IMAGE_BASE).toString(),
          };
        setRenderImages(images);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const selectedRace = raceChoices.find(([value]) => value === race);
  const sampleCareer =
    race === Race.Chaos
      ? chaosBodyGroup === 'chosen-marauder'
        ? Career.Chosen
        : Career.Magus
      : (selectedRace?.[2] ?? Career.BlackOrc);
  const eligibleGenders =
    race === Race.Chaos && chaosBodyGroup === 'chosen-marauder'
      ? [Gender.Male]
      : (selectedRace?.[3] ?? [Gender.Male]);
  const genderIndex = gender === Gender.Female ? 2 : 1;
  const selectedRealm =
    getCareerRealm(sampleCareer) === 'order' ? Realm.Order : Realm.Destruction;
  const selectedBody =
    race === Race.Chaos && chaosBodyGroup === 'chosen-marauder'
      ? 'cwm'
      : (bodyCodeByRaceGender[`${race}:${gender}`] ?? 'orm');
  const curatedBodyEntries = cloakGalleryReferenceScope.bodies[selectedBody];
  const curatedItemIds = useMemo(
    () => curatedBodyEntries.map(({ itemId }) => itemId),
    [curatedBodyEntries],
  );
  const { data, loading, error, fetchMore } = useQuery<
    CloakGalleryPageQuery,
    CloakGalleryPageQueryVariables
  >(CLOAKS, {
    variables: { itemIds: curatedItemIds, first: 50, after: null },
    fetchPolicy: 'cache-first',
    notifyOnNetworkStatusChange: true,
  });
  const items = data?.items?.nodes ?? [];
  useEffect(() => {
    if (loading || !data?.items) return;
    if (completeCatalogueBodies.current.has(selectedBody)) {
      setCatalogueCompleteFor(selectedBody);
      return;
    }
    if (catalogueLoadFailedFor === selectedBody) return;
    if (inFlightCatalogueBodies.current.has(selectedBody)) return;
    inFlightCatalogueBodies.current.add(selectedBody);
    setCatalogueCompleteFor(null);
    void (async () => {
      try {
        let connection = data.items;
        while (connection?.pageInfo.hasNextPage) {
          const after = connection.pageInfo.endCursor;
          if (!after)
            throw new Error('Cloak catalogue page cursor unavailable.');
          const page = await fetchMore({
            variables: { after },
            updateQuery: (previous, { fetchMoreResult }) => {
              if (!fetchMoreResult?.items || !previous.items) return previous;
              const previousNodes = previous.items.nodes ?? [];
              const nextNodes = fetchMoreResult.items.nodes ?? [];
              const seen = new Set(previousNodes.map((item) => item.id));
              return {
                ...fetchMoreResult,
                items: {
                  ...fetchMoreResult.items,
                  nodes: [
                    ...previousNodes,
                    ...nextNodes.filter((item) => !seen.has(item.id)),
                  ],
                },
              };
            },
          });
          if (!page.data.items)
            throw new Error('Cloak catalogue page unavailable.');
          connection = page.data.items;
        }
        completeCatalogueBodies.current.add(selectedBody);
        setCatalogueCompleteFor(selectedBody);
      } catch {
        setCatalogueLoadFailedFor(selectedBody);
      } finally {
        inFlightCatalogueBodies.current.delete(selectedBody);
      }
    })();
  }, [
    catalogueLoadFailedFor,
    data?.items?.nodes,
    fetchMore,
    loading,
    selectedBody,
  ]);
  const catalogueReady = catalogueCompleteFor === selectedBody;
  const itemIds = useMemo(() => items.map(({ id }) => id), [items]);
  const itemIdsKey = itemIds.join(',');
  useEffect(() => {
    const pendingIds = itemIds.filter(
      (id) => !requestedSourceIds.current.has(id),
    );
    if (!pendingIds.length) return;
    const batches = Array.from(
      { length: Math.ceil(pendingIds.length / 20) },
      (_, index) => pendingIds.slice(index * 20, (index + 1) * 20),
    );
    for (const id of pendingIds) requestedSourceIds.current.add(id);
    void Promise.all(
      batches.map((batch) =>
        client.query<
          CloakGallerySourcesQuery,
          CloakGallerySourcesQueryVariables
        >({
          query: CLOAK_SOURCES,
          variables: { itemIds: batch, first: batch.length },
          fetchPolicy: 'cache-first',
        }),
      ),
    )
      .then((results) => {
        const sources = results.flatMap(
          (result) => result.data?.items?.nodes ?? [],
        );
        setSourcesById((current) => ({
          ...current,
          ...Object.fromEntries(sources.map((source) => [source.id, source])),
        }));
      })
      .catch(() => {
        for (const id of pendingIds) requestedSourceIds.current.delete(id);
      });
  }, [client, itemIdsKey]);
  const sourceById = new Map(Object.entries(sourcesById));
  const renderKey = (item: CloakItem) =>
    item.modelId == null
      ? `${selectedBody}|item:${item.id}`
      : `${selectedBody}|${item.modelId}`;
  const acquisitionSourcesByItem = (item: CloakItem) => {
    const sources = sourceById.get(item.id);
    const curatedOrigin = curatedBodyEntries.find(
      (entry) => entry.itemId === item.id,
    )?.origin;
    const eventOrigin = curatedOrigin
      ? simpleCatalogueOrigin(curatedOrigin)
      : null;
    const quests = (sources?.rewardedFromQuests?.nodes ?? []).filter(
      (quest) =>
        cloakQuestEligibility(quest, race, sampleCareer, selectedRealm)
          .eligible,
    );
    const chapters = (sources?.rewardedFromChapters?.nodes ?? []).filter(
      (chapter) =>
        chapter.rewards.some(
          (reward) =>
            reward.item.id === item.id &&
            (reward.realm === selectedRealm ||
              reward.realm === Realm.Neutral) &&
            (!reward.item.raceRestriction.length ||
              reward.item.raceRestriction.includes(race)) &&
            (!reward.item.careerRestriction.length ||
              reward.item.careerRestriction.includes(sampleCareer)),
        ),
    );
    const hasReward = quests.length > 0 || chapters.length > 0;
    const records: ItemAcquisitionSource[] = [
      ...quests.map((quest) => ({
        category: 'questReward' as const,
        evidence: 'api' as const,
        label: quest.name,
        role: 'verified-reward' as const,
        href: `/quest/${quest.id}`,
      })),
      ...chapters.map((chapter) => ({
        category: 'chapterInfluence' as const,
        evidence: 'api' as const,
        label: chapter.name ?? 'Chapter',
        role: 'verified-reward' as const,
      })),
      ...cloakGalleryWikiSources.records
        .filter((record) => record.itemId === item.id)
        .map((record) => ({
          category: record.method as 'tomeUnlock',
          evidence: 'wiki' as const,
          label: 'The Cloak Room',
          role: 'verified-reward' as const,
          href: cloakGalleryWikiSources.source,
        })),
      ...((sources?.rewardedFromQuests?.totalCount ?? 0) > 0 &&
      quests.length === 0
        ? [
            {
              category: 'unknown' as const,
              evidence: 'api' as const,
              label: 'Source Unknown',
              role: 'unclassified' as const,
            },
          ]
        : []),
      ...((sources?.rewardedFromChapters?.totalCount ?? 0) > 0 &&
      chapters.length === 0
        ? [
            {
              category: 'unknown' as const,
              evidence: 'api' as const,
              label: 'Source Unknown',
              role: 'unclassified' as const,
            },
          ]
        : []),
      ...((sources?.soldByVendors?.totalCount ?? 0) > 0
        ? [
            {
              category: 'vendorOffer' as const,
              evidence: 'api' as const,
              label: 'Available from Vendors',
              role: 'additional-offer' as const,
            },
          ]
        : []),
      ...((sources?.dropsFromCreatures?.totalCount ?? 0) > 0
        ? [
            {
              category: 'creatureDropUnclassified' as const,
              evidence: 'api' as const,
              label: 'Creature Drops',
              role: hasReward
                ? ('additional-offer' as const)
                : ('unclassified' as const),
            },
          ]
        : []),
      ...((sources?.dropsFromGameObjects?.totalCount ?? 0) > 0
        ? [
            {
              category: 'gameObjectDropUnclassified' as const,
              evidence: 'api' as const,
              label: 'Source Unknown',
              role: hasReward
                ? ('additional-offer' as const)
                : ('unclassified' as const),
            },
          ]
        : []),
      ...(eventOrigin
        ? [
            {
              ...eventOrigin,
              evidence: 'catalogue' as const,
              role: 'catalogue-classification' as const,
            },
          ]
        : []),
    ];
    const hasRecordedApiSource = records.some(
      (source) => source.evidence === 'api',
    );
    if (!hasRecordedApiSource && sourceById.has(item.id))
      records.push({
        category: 'unknown',
        evidence: 'api',
        label: 'Source Unknown',
        role: 'unclassified',
      });
    return orderItemAcquisitionSources(records);
  };
  const originByItem = (item: CloakItem) => {
    const records = acquisitionSourcesByItem(item);
    return [
      ...new Set(
        records.map((record) => {
          const category = itemAcquisitionCategoryLabels[record.category];
          return record.label && record.label !== category
            ? `${category} · ${record.label}`
            : category;
        }),
      ),
    ].sort((a, b) => a.localeCompare(b));
  };

  const eligibleVendors = (
    item: CloakItem,
    sources = sourceById.get(item.id),
  ) => {
    const candidates = (sources?.soldByVendors?.nodes ?? []).flatMap((offer) =>
      (offer.creatures ?? []).filter(
        (creature): creature is CloakVendor =>
          creature.realm === Realm.Neutral ||
          creature.realm === selectedRealm ||
          creature.realm == null,
      ),
    );
    const byName = new Map<string, CloakVendor[]>();
    for (const creature of candidates) {
      const key = creature.name.trim().toLocaleLowerCase();
      byName.set(key, [...(byName.get(key) ?? []), creature]);
    }
    return [...byName.values()].map((aliases) => ({
      ...vendorCreatureWithRecordedLocation(aliases)!,
      eligibilityUnknown: aliases.every((creature) => creature.realm == null),
    }));
  };
  const renderAcquisitionDetails = (item: CloakItem) => {
    const sources = sourceById.get(item.id);
    if (!sources) return <p>Loading sources…</p>;
    const questCount = sources.rewardedFromQuests?.totalCount ?? 0;
    const creatureDropCount = sources.dropsFromCreatures?.totalCount ?? 0;
    const gameObjectDropCount = sources.dropsFromGameObjects?.totalCount ?? 0;
    const vendorCount = sources.soldByVendors?.totalCount ?? 0;
    return (
      <>
        {questCount > 0 && (
          <CloakQuestDetails
            itemId={item.id}
            race={race}
            career={sampleCareer}
            realm={selectedRealm}
          />
        )}
        <CloakAcquisitionSummary sources={acquisitionSourcesByItem(item)} />
        {(creatureDropCount > 0 || gameObjectDropCount > 0) && (
          <CloakDropDetails
            itemId={item.id}
            selectedRealm={selectedRealm}
            creatureDropCount={creatureDropCount}
            gameObjectDropCount={gameObjectDropCount}
          />
        )}
        {vendorCount > 0 && (
          <CloakVendorDetails
            itemId={item.id}
            previewVendors={eligibleVendors(item, sources)}
            selectedRealm={selectedRealm}
          />
        )}
      </>
    );
  };

  const catalogueItems = items.filter((item) => {
    const nameMatches = item.name
      .toLocaleLowerCase()
      .includes(search.trim().toLocaleLowerCase());
    return nameMatches && (!dyeableOnly || item.dyeable);
  });
  const originOptions = useMemo(() => {
    const values = catalogueItems.flatMap((item) => originByItem(item));
    return ['All', ...new Set(values).values()].sort((a, b) =>
      a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b),
    );
  }, [catalogueItems, sourcesById]);

  const originOptionsWithCounts = [
    {
      value: 'All',
      label: `All · ${uniqueCloakAppearanceCount(catalogueItems)}`,
    },
    ...originOptions
      .filter((value) => value !== 'All')
      .map((value) => ({
        value,
        label: `${value} · ${uniqueCloakAppearanceCount(catalogueItems.filter((item) => originByItem(item).includes(value)))}`,
      })),
  ];
  const sortOptions: WarhammerOption[] = [
    { value: 'name-asc', label: t('cloakGallery.sort.nameAsc') },
    { value: 'name-desc', label: t('cloakGallery.sort.nameDesc') },
    { value: 'source', label: t('cloakGallery.sort.source') },
    { value: 'rarity-desc', label: t('cloakGallery.sort.rarityDesc') },
    { value: 'rarity-asc', label: t('cloakGallery.sort.rarityAsc') },
    { value: 'dyeable-first', label: t('cloakGallery.sort.dyeableFirst') },
  ];

  const visibleItems = catalogueItems.filter(
    (item) => origin === 'All' || originByItem(item).includes(origin),
  );

  const featured =
    visibleItems.find((item) => item.id === featuredCloak) ??
    visibleItems.find((item) => renderImages[renderKey(item)]?.worn) ??
    visibleItems[0];
  const appearanceGroups = new Map<string, CloakGalleryCard>();
  for (const item of visibleItems) {
    const appearanceKey = cloakAppearanceKey(item);
    const existing = appearanceGroups.get(appearanceKey);
    if (existing) existing.identicalItems.push(item);
    else
      appearanceGroups.set(appearanceKey, {
        key: appearanceKey,
        item,
        identicalItems: [item],
        origins: [],
      });
  }
  const compareNames = (left: CloakGalleryCard, right: CloakGalleryCard) =>
    left.item.name.localeCompare(right.item.name, undefined, {
      sensitivity: 'base',
    });
  const rarityRank: Record<ItemRarity, number> = {
    [ItemRarity.Utility]: 0,
    [ItemRarity.Common]: 1,
    [ItemRarity.Uncommon]: 2,
    [ItemRarity.Rare]: 3,
    [ItemRarity.VeryRare]: 4,
    [ItemRarity.Mythic]: 5,
  };
  const compareCards = (left: CloakGalleryCard, right: CloakGalleryCard) => {
    if (sort === 'name-desc') return compareNames(right, left);
    if (sort === 'dyeable-first') {
      const dyeableOrder =
        Number(right.item.dyeable) - Number(left.item.dyeable);
      return dyeableOrder || compareNames(left, right);
    }
    if (sort === 'rarity-desc' || sort === 'rarity-asc') {
      const rarityOrder =
        rarityRank[right.item.rarity] - rarityRank[left.item.rarity];
      const orderedRarity = sort === 'rarity-desc' ? rarityOrder : -rarityOrder;
      return orderedRarity || compareNames(left, right);
    }
    if (sort === 'source') {
      const leftSource = left.origins[0] ?? 'Other';
      const rightSource = right.origins[0] ?? 'Other';
      const sourceOrder = leftSource.localeCompare(rightSource, undefined, {
        sensitivity: 'base',
      });
      return sourceOrder || compareNames(left, right);
    }
    return compareNames(left, right);
  };
  const sortCards = (cards: CloakGalleryCard[]) =>
    [...cards].sort(compareCards);
  const cardsByOrigin = new Map<string, CloakGalleryCard[]>();
  const cards = [...appearanceGroups.values()];
  const displayedAppearanceCount = new Set(cards.map((card) => card.key)).size;
  for (const card of cards) {
    card.origins = [...new Set(card.identicalItems.flatMap(originByItem))];
  }
  if (sort === 'source') {
    for (const card of cards) {
      for (const group of card.origins.length ? card.origins : ['Other']) {
        cardsByOrigin.set(group, [...(cardsByOrigin.get(group) ?? []), card]);
      }
    }
    for (const [group, groupCards] of cardsByOrigin)
      cardsByOrigin.set(group, sortCards(groupCards));
  } else {
    cardsByOrigin.set('Cloaks', sortCards(cards));
  }

  return (
    <main
      className="container is-max-widescreen equipment-page cloak-gallery-page mt-2"
      data-body-code={selectedBody}
    >
      <nav className="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/items">Database</Link>
          </li>
          <li className="is-active">
            <span aria-current="page">Cloak Gallery</span>
          </li>
        </ul>
      </nav>
      <header className="equipment-page-heading">
        <h1 className="title is-3">{t('cloakGallery.title')}</h1>
        <p>
          {loading && !items.length
            ? 'Loading cloaks…'
            : !catalogueReady
              ? 'Loading cloaks…'
              : `${displayedAppearanceCount} cloak appearances for ${race}`}
        </p>
      </header>
      <WarhammerFilterPanel className="cloak-gallery-page__eligibility">
        <fieldset>
          <legend>Worn by</legend>
          <div className="cloak-gallery-page__race-picker">
            {raceChoices.map(([value, label, career, genders]) => (
              <button
                key={value}
                type="button"
                className={race === value ? 'is-selected' : ''}
                aria-pressed={race === value}
                title={label}
                onClick={() => {
                  setRace(value);
                  if (
                    value === Race.Chaos &&
                    chaosBodyGroup === 'chosen-marauder'
                  ) {
                    setGender(Gender.Male);
                  } else if (!genders.includes(gender)) {
                    setGender(genders[0]);
                  }
                }}
              >
                <img src={careerIcon(career)} alt="" />
                <span>{label}</span>
              </button>
            ))}
          </div>
          {race === Race.Chaos && (
            <div
              className="cloak-gallery-page__chaos-bodies"
              role="group"
              aria-label="Chaos body selection"
            >
              {(
                [
                  ['chosen-marauder', 'Chosen / Marauder'],
                  ['zealot-magus', 'Zealot / Magus'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={chaosBodyGroup === value ? 'is-selected' : ''}
                  aria-pressed={chaosBodyGroup === value}
                  onClick={() => {
                    setChaosBodyGroup(value);
                    if (value === 'chosen-marauder') setGender(Gender.Male);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          <div className="cloak-gallery-page__gender field has-addons">
            {[Gender.Male, Gender.Female].map((value) => (
              <p className="control" key={value}>
                <button
                  className={`button is-small ${gender === value ? 'is-warning' : ''}`}
                  type="button"
                  aria-pressed={gender === value}
                  disabled={!eligibleGenders.includes(value)}
                  onClick={() => setGender(value)}
                >
                  {value}
                </button>
              </p>
            ))}
          </div>
        </fieldset>
      </WarhammerFilterPanel>
      <section
        className="cloak-gallery-page__featured"
        aria-label="Featured cloak"
      >
        {featured && (
          <article>
            <div>
              <p className="has-text-grey">Featured cloak</p>
              <h2 className="title is-4">{featured.name}</h2>
              {renderAcquisitionDetails(featured)}
              <Link
                to={`/character/645193/gear-preview#gearpreview=animate=0&career=${sampleCareer}&gender=${genderIndex}&item_BACK=${featured.id}`}
              >
                Try on
              </Link>
            </div>
            <CloakRenderImage
              item={featured}
              image={renderImages[renderKey(featured)]?.worn}
              isolatedImage={renderImages[renderKey(featured)]?.isolated}
            />
          </article>
        )}
      </section>

      <WarhammerFilterPanel className="cloak-gallery-page__filters">
        <div className="cloak-gallery-page__filter-row">
          <WarhammerSelect
            id="cloak-gallery-origin"
            label="Acquisition Source"
            value={origin}
            options={originOptionsWithCounts}
            onChange={setOrigin}
            layout="inline"
          />
          <WarhammerSelect
            id="cloak-gallery-sort"
            label={t('cloakGallery.sortBy')}
            value={sort}
            options={sortOptions}
            onChange={(value) => setSort(value as CloakGallerySort)}
            layout="inline"
          />
          <label className="label" htmlFor="cloak-gallery-search">
            Search cloaks
          </label>
          <input
            className="input"
            id="cloak-gallery-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <label className="checkbox">
            <input
              type="checkbox"
              checked={dyeableOnly}
              onChange={(event) => setDyeableOnly(event.target.checked)}
            />{' '}
            Dyeable
          </label>
        </div>
      </WarhammerFilterPanel>

      {error && <p role="alert">Cloaks could not be loaded. Try refreshing.</p>}
      {!catalogueReady &&
        (catalogueLoadFailedFor === selectedBody ? (
          <p role="alert">
            Could not load cloaks.{' '}
            <button
              type="button"
              onClick={() => setCatalogueLoadFailedFor(null)}
            >
              Retry
            </button>
          </p>
        ) : (
          <p role="status">Loading cloaks…</p>
        ))}
      {catalogueReady && !visibleItems.length && (
        <p>No cloaks match these filters.</p>
      )}
      {catalogueReady && (
        <div className="cloak-gallery-page__groups">
          {[...cardsByOrigin.entries()]
            .toSorted(([left], [right]) =>
              left.localeCompare(right, undefined, { sensitivity: 'base' }),
            )
            .map(([name, cloaks]) => (
              <section key={name} aria-label={name}>
                <h2>
                  {name} <span>{cloaks.length}</span>
                </h2>
                <div className="cloak-gallery-page__grid">
                  {cloaks.map((card) => {
                    const item = card.item;
                    const matchingRenderedItem = card.identicalItems.find(
                      (sourceItem) => renderImages[renderKey(sourceItem)]?.worn,
                    );
                    const previewItem = matchingRenderedItem ?? item;
                    return (
                      <article
                        key={card.key}
                        className={
                          featured?.id === item.id ? 'is-featured' : ''
                        }
                      >
                        <button
                          type="button"
                          className="cloak-gallery-page__image-button"
                          aria-label={`Feature ${item.name}`}
                          onClick={() => setFeaturedCloak(item.id)}
                        >
                          <CloakRenderImage
                            item={previewItem}
                            image={renderImages[renderKey(previewItem)]?.worn}
                            isolatedImage={
                              renderImages[renderKey(previewItem)]?.isolated
                            }
                          />
                        </button>
                        <h3 className={itemNameClass(item)}>{item.name}</h3>
                        {renderAcquisitionDetails(item)}
                        {card.identicalItems.length > 1 && (
                          <details className="cloak-gallery-page__other-sources">
                            <summary>
                              {card.identicalItems.length - 1} other matching
                              item
                              {card.identicalItems.length === 2 ? '' : 's'}
                            </summary>
                            <ul>
                              {card.identicalItems
                                .slice(1)
                                .map((sourceItem) => (
                                  <li key={sourceItem.id}>
                                    <strong
                                      className={itemNameClass(sourceItem)}
                                    >
                                      {sourceItem.name}
                                    </strong>
                                    {' · '}
                                    {renderAcquisitionDetails(sourceItem)}
                                  </li>
                                ))}
                            </ul>
                          </details>
                        )}
                        {item.dyeable && (
                          <span className="cloak-gallery-page__dyeable">
                            Dyeable
                          </span>
                        )}
                        <Link
                          to={`/character/645193/gear-preview#gearpreview=animate=0&career=${sampleCareer}&gender=${genderIndex}&item_BACK=${item.id}`}
                        >
                          Try on
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
        </div>
      )}
    </main>
  );
};

const CloakRenderImage = ({
  item,
  image,
  isolatedImage,
}: {
  item: CloakItem;
  image?: string;
  isolatedImage?: string;
}) => (
  <figure className="cloak-gallery-page__render">
    {image ? (
      <>
        <img
          className="cloak-gallery-page__worn-image"
          src={image}
          alt={`${item.name} worn from behind`}
          loading="lazy"
          onLoad={(event) => {
            event.currentTarget.parentElement?.setAttribute(
              'data-worn-ready',
              'true',
            );
          }}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
        {isolatedImage && (
          <img
            className="cloak-gallery-page__isolated-image"
            src={isolatedImage}
            alt={`${item.name} isolated cloak`}
            loading="lazy"
            aria-hidden="true"
            onLoad={(event) => {
              event.currentTarget.parentElement?.setAttribute(
                'data-isolated-ready',
                'true',
              );
            }}
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        )}
      </>
    ) : (
      <figcaption>Image coming soon</figcaption>
    )}
  </figure>
);

export { CloakGallery };
