import { gql } from '@apollo/client';
import type { ApolloClient } from '@apollo/client';
import type {
  GetYearInReviewScenarioSpotsQuery,
  GetYearInReviewWarStoryQuery,
  WarStoryKillFragment,
  WarStorySpotFragment,
} from '@/__generated__/graphql';
import type { MapSetupBounds } from '@/components/map/coordinates';
import type {
  YearInReviewCharacterRef,
  YearInReviewGuildRef,
} from './yearInReviewStats';

const WAR_STORY_KILL_FRAGMENT = gql`
  fragment WarStoryKill on Kill {
    id
    time
    position {
      zoneId
      x
      y
      zone {
        name
      }
      mapSetup {
        nwCornerX
        nwCornerY
        seCornerX
        seCornerY
      }
    }
    scenario {
      id
      name
    }
    victim {
      level
      renownRank
      character {
        id
        name
        career
      }
      guild {
        id
        name
      }
    }
    attackers {
      damagePercent
      level
      renownRank
      character {
        id
        name
        career
      }
      guild {
        id
        name
      }
    }
    deathblow {
      id
    }
    damageSources {
      __typename
      ... on PlayerKillDamage {
        attacker {
          id
        }
        abilities {
          ability {
            name
            iconUrl
          }
          damageAmount
        }
      }
    }
  }
`;

const WAR_STORY = gql`
  query GetYearInReviewWarStory(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
    $scenarios: ScenarioRecordFilterInput!
  ) {
    firstKill: kills(last: 1, where: $kills) {
      nodes {
        ...WarStoryKill
      }
    }
    firstDeath: kills(last: 1, where: $deaths) {
      nodes {
        ...WarStoryKill
      }
    }
    firstScenario: scenarios(last: 1, where: $scenarios) {
      nodes {
        id
        startTime
        endTime
        winner
        points
        scenario {
          id
          name
          zone {
            id
            name
          }
        }
        scoreboardEntries {
          team
          kills
          deaths
          deathBlows
          damage
          healing
          protection
          character {
            id
            name
            career
          }
        }
      }
    }
  }

  ${WAR_STORY_KILL_FRAGMENT}
`;

const WAR_STORY_SPOT_FRAGMENT = gql`
  fragment WarStorySpot on Kill {
    position {
      zoneId
      x
      y
      mapSetup {
        nwCornerX
        nwCornerY
        seCornerX
        seCornerY
      }
    }
  }
`;

/** Where a character killed and fell in one scenario. */
const WAR_STORY_SCENARIO_SPOTS = gql`
  query GetYearInReviewScenarioSpots(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
  ) {
    kills(first: 50, where: $kills) {
      nodes {
        ...WarStorySpot
      }
    }
    deaths: kills(first: 50, where: $deaths) {
      nodes {
        ...WarStorySpot
      }
    }
  }

  ${WAR_STORY_SPOT_FRAGMENT}
`;

export type StoryFighter = {
  character: YearInReviewCharacterRef;
  level: number;
  renownRank: number;
  guild: YearInReviewGuildRef | null;
};

/** A point on a zone's map, in percent of the map from its top left. */
export type MapPoint = { left: number; top: number };

export type StoryPlace = {
  zoneId: string;
  zoneName: string | null;
  point: MapPoint | null;
};

export type StoryAbility = { name: string; iconUrl: string | null };

export type StoryKill = {
  id: string;
  time: Date;
  place: StoryPlace | null;
  /** The scenario it happened in, if any. */
  scenario: { id: string; name: string } | null;
  victim: StoryFighter;
  /**
   * For a kill, the account's character who made it; for a death, whoever
   * struck the killing blow.
   */
  attacker: StoryFighter | null;
  /** The attacker's most damaging ability; null when it was auto attack. */
  ability: StoryAbility | null;
  /** Everyone else who joined in, most damage first. */
  others: YearInReviewCharacterRef[];
};

export type StoryScenario = {
  /** The game's record, for its scoreboard. */
  id: string;
  /** Which scenario it was. */
  scenarioId: string;
  name: string;
  start: Date;
  minutes: number | null;
  won: boolean | null;
  /** The final score, the character's side first; null if not recorded. */
  score: { ours: number; theirs: number } | null;
  /** Which of the account's characters fought it. */
  character: YearInReviewCharacterRef;
  kills: number;
  deaths: number;
  deathBlows: number;
  damage: number;
  healing: number;
  place: {
    zoneId: string;
    zoneName: string | null;
    /** Where the character's foes fell to their killing blows. */
    kills: MapPoint[];
    /** Where the character fell. */
    deaths: MapPoint[];
  } | null;
};

export type WarStory = {
  firstKill: StoryKill | null;
  firstDeath: StoryKill | null;
  firstScenario: StoryScenario | null;
};

/** Where a world position is on its zone's map image. */
export const mapPoint = (
  x: number,
  y: number,
  bounds: MapSetupBounds,
): MapPoint | null => {
  const width = bounds.seCornerX - bounds.nwCornerX;
  const height = bounds.seCornerY - bounds.nwCornerY;
  if (width <= 0 || height <= 0) return null;
  const left = ((x - bounds.nwCornerX) / width) * 100;
  const top = ((y - bounds.nwCornerY) / height) * 100;
  return left >= 0 && left <= 100 && top >= 0 && top <= 100
    ? { left, top }
    : null;
};

type KillAttacker = WarStoryKillFragment['attackers'][number];

const fighter = (attacker: KillAttacker): StoryFighter => ({
  character: attacker.character,
  level: attacker.level,
  renownRank: attacker.renownRank,
  guild: attacker.guild ?? null,
});

/** The ability that did an attacker the most damage in a kill. */
const topAbility = (
  kill: WarStoryKillFragment,
  characterId: string,
): StoryAbility | null => {
  const abilities = kill.damageSources.flatMap((source) =>
    source.__typename === 'PlayerKillDamage' &&
    source.attacker?.id === characterId
      ? source.abilities
      : [],
  );
  const [top] = abilities.toSorted((a, b) => b.damageAmount - a.damageAmount);
  return top?.ability?.name
    ? { name: top.ability.name, iconUrl: top.ability.iconUrl ?? null }
    : null;
};

/**
 * One of the account's characters' first kill or death of the year. For a
 * kill, `ids` picks which attacker was the account's.
 */
export const toStoryKill = (
  kill: WarStoryKillFragment,
  ids: readonly string[],
  side: 'kill' | 'death',
): StoryKill => {
  const attackers = kill.attackers.toSorted(
    (a, b) => b.damagePercent - a.damagePercent,
  );
  const attacker =
    side === 'kill'
      ? attackers.find((a) => ids.includes(a.character.id))
      : (attackers.find((a) => a.character.id === kill.deathblow?.id) ??
        attackers[0]);
  const { position } = kill;
  return {
    id: kill.id,
    time: new Date(kill.time),
    place: position
      ? {
          zoneId: position.zoneId,
          zoneName: position.zone?.name ?? null,
          point: position.mapSetup
            ? mapPoint(position.x, position.y, position.mapSetup)
            : null,
        }
      : null,
    scenario: kill.scenario ?? null,
    victim: {
      character: kill.victim.character,
      level: kill.victim.level,
      renownRank: kill.victim.renownRank,
      guild: kill.victim.guild ?? null,
    },
    attacker: attacker ? fighter(attacker) : null,
    ability: attacker ? topAbility(kill, attacker.character.id) : null,
    others: attackers.filter((a) => a !== attacker).map((a) => a.character),
  };
};

type ScenarioNode = NonNullable<
  NonNullable<GetYearInReviewWarStoryQuery['firstScenario']>['nodes']
>[number];

/** Where the character killed and fell in their first scenario. */
export type ScenarioSpots = {
  kills: readonly WarStorySpotFragment[];
  deaths: readonly WarStorySpotFragment[];
};

/** A scenario's score, `points` being Order's then Destruction's. */
export const scoreOf = (
  points: unknown,
  team: unknown,
): StoryScenario['score'] => {
  if (!Array.isArray(points) || points.length !== 2) return null;
  const [order, destruction] = points.map(Number);
  if (!Number.isFinite(order) || !Number.isFinite(destruction)) return null;
  if (team === 0) return { ours: order, theirs: destruction };
  if (team === 1) return { ours: destruction, theirs: order };
  return null;
};

/** The scoreboard entry of whichever of the characters `ids` fought it. */
const entryOf = (scenario: ScenarioNode, ids: readonly string[]) =>
  scenario.scoreboardEntries.find((e) => ids.includes(e.character.id));

export const toStoryScenario = (
  scenario: ScenarioNode,
  ids: readonly string[],
  spots: ScenarioSpots | null,
): StoryScenario | null => {
  const entry = entryOf(scenario, ids);
  if (!entry) return null;
  const start = new Date(scenario.startTime);
  const end = scenario.endTime ? new Date(scenario.endTime) : null;
  const zone = scenario.scenario.zone;
  const all = [...(spots?.kills ?? []), ...(spots?.deaths ?? [])];
  const bounds = all.find((spot) => spot.position?.mapSetup)?.position
    ?.mapSetup;
  const zoneId =
    zone?.id ?? all.find((spot) => spot.position)?.position?.zoneId;
  const points = (list: readonly WarStorySpotFragment[]): MapPoint[] =>
    bounds
      ? list.flatMap(({ position }) => {
          const point =
            position && position.zoneId === zoneId
              ? mapPoint(position.x, position.y, bounds)
              : null;
          return point ? [point] : [];
        })
      : [];
  return {
    id: scenario.id,
    scenarioId: scenario.scenario.id,
    name: scenario.scenario.name,
    start,
    minutes: end ? (end.getTime() - start.getTime()) / 60_000 : null,
    won:
      scenario.winner === 0 || scenario.winner === 1
        ? scenario.winner === entry.team
        : null,
    score: scoreOf(scenario.points, entry.team),
    character: entry.character,
    kills: entry.kills,
    deaths: entry.deaths,
    deathBlows: entry.deathBlows,
    damage: entry.damage,
    healing: entry.healing,
    place: zoneId
      ? {
          zoneId,
          zoneName: zone?.name ?? null,
          kills: points(spots?.kills ?? []),
          deaths: points(spots?.deaths ?? []),
        }
      : null,
  };
};

const idFilter = (ids: readonly string[]) =>
  ids.length === 1 ? { eq: ids[0] } : { in: [...ids] };

/** Where one character killed and fell in a scenario. */
const loadScenarioSpots = async (
  client: ApolloClient,
  scenario: ScenarioNode,
  characterId: string,
): Promise<ScenarioSpots> => {
  const start = new Date(scenario.startTime);
  // A scenario without an end lasts at most its 15 minutes and change.
  const end = scenario.endTime
    ? new Date(scenario.endTime)
    : new Date(start.getTime() + 30 * 60_000);
  const where = {
    scenarioId: { eq: scenario.scenario.id },
    time: { gte: start.toISOString(), lte: end.toISOString() },
  };
  const { data } = await client.query<GetYearInReviewScenarioSpotsQuery>({
    query: WAR_STORY_SCENARIO_SPOTS,
    variables: {
      kills: { ...where, killerCharacterId: { eq: characterId } },
      deaths: { ...where, victimCharacterId: { eq: characterId } },
    },
  });
  return {
    kills: data?.kills?.nodes ?? [],
    deaths: data?.deaths?.nodes ?? [],
  };
};

/**
 * The first kill, death and scenario of the year of any of the characters
 * `ids`. The server lists newest first, so the last of each is the first.
 */
export const loadWarStory = async (
  client: ApolloClient,
  ids: readonly string[],
  year: number,
): Promise<WarStory> => {
  const time = {
    gte: new Date(Date.UTC(year, 0, 1)).toISOString(),
    lt: new Date(Date.UTC(year + 1, 0, 1)).toISOString(),
  };
  const characters = idFilter(ids);
  const { data } = await client.query<GetYearInReviewWarStoryQuery>({
    query: WAR_STORY,
    variables: {
      kills: { killerCharacterId: characters, time },
      deaths: { victimCharacterId: characters, time },
      scenarios: {
        startTime: time,
        scoreboardEntries: { some: { characterId: characters } },
      },
    },
  });
  const kill = data?.firstKill?.nodes?.at(-1);
  const death = data?.firstDeath?.nodes?.at(-1);
  const scenario = data?.firstScenario?.nodes?.at(-1);
  const entry = scenario ? entryOf(scenario, ids) : undefined;
  // The map is a nicety: the page still tells of the scenario without it.
  const spots =
    scenario && entry
      ? await loadScenarioSpots(client, scenario, entry.character.id).catch(
          () => null,
        )
      : null;
  return {
    firstKill: kill ? toStoryKill(kill, ids, 'kill') : null,
    firstDeath: death ? toStoryKill(death, ids, 'death') : null,
    firstScenario: scenario ? toStoryScenario(scenario, ids, spots) : null,
  };
};
