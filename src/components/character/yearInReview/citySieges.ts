import { type ApolloClient, gql } from '@apollo/client';
import type {
  Career,
  GetYearInReviewCitySiegesQuery,
} from '@/__generated__/graphql';

/** The scenario queue the city sieges are fought in. */
const CITY_SIEGE_QUEUE = 4;

/** The deeds a siege's scoreboard ranks a side by. */
export const SIEGE_DEEDS = ['damage', 'healing', 'protection'] as const;
export type SiegeDeed = (typeof SIEGE_DEEDS)[number];

type SiegeEntry = {
  team: number;
  kills: number;
  deaths: number;
  damage: number;
  healing: number;
  protection: number;
  character: { id: string; name: string; career: Career };
};

/** One city siege fought, as the scoreboard has it. */
export type SiegeRecord = {
  id: string;
  startTime: string;
  winner: number;
  scenario: { name: string };
  scoreboardEntries: SiegeEntry[];
};

/**
 * The siege a character did best in: a victory if they had one, then by
 * their place on their side.
 */
export type FinestSiege = {
  /** The siege's scoreboard. */
  id: string;
  startTime: string;
  city: string;
  won: boolean;
  character: SiegeEntry['character'];
  kills: number;
  deaths: number;
  deed: SiegeDeed;
  value: number;
  /** Their place on their side for the deed, from 1. */
  rank: number;
  side: number;
};

/** The year's city sieges, over one character or several. */
export type CitySiegeYear = {
  fought: number;
  won: number;
  lost: number;
  /** Each city, most fought first. */
  cities: { name: string; count: number }[];
  finest: FinestSiege | null;
};

const YEAR_CITY_SIEGES = gql`
  query GetYearInReviewCitySieges(
    $where: ScenarioRecordFilterInput!
    $after: String
  ) {
    scenarios(where: $where, first: 50, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        id
        startTime
        winner
        scenario {
          name
        }
        scoreboardEntries {
          team
          kills
          deaths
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
`;

/** Sieges are fought a few times a week; enough pages for every one. */
const MAX_PAGES = 10;

/**
 * Sums up the sieges some of the characters fought in: how many, won and
 * lost, in which cities, and the finest: of their victories, or failing
 * those their defeats, the one where one of them placed best on their side
 * for damage, healing or protection.
 */
export const citySiegeYear = (
  sieges: readonly SiegeRecord[],
  characterIds: readonly string[],
): CitySiegeYear | null => {
  const ours = new Set(characterIds);
  let won = 0;
  const cities = new Map<string, number>();
  let finest: FinestSiege | null = null;
  let fought = 0;

  for (const siege of sieges) {
    const entry = siege.scoreboardEntries.find((e) => ours.has(e.character.id));
    if (!entry) continue;
    fought += 1;
    const isWon = siege.winner === entry.team;
    if (isWon) won += 1;
    const city = siege.scenario.name;
    cities.set(city, (cities.get(city) ?? 0) + 1);

    const side = siege.scoreboardEntries.filter((e) => e.team === entry.team);
    for (const deed of SIEGE_DEEDS) {
      const value = entry[deed];
      if (value <= 0) continue;
      const rank = 1 + side.filter((e) => e[deed] > value).length;
      const better =
        !finest ||
        (isWon && !finest.won) ||
        (isWon === finest.won &&
          (rank < finest.rank ||
            (rank === finest.rank && value > finest.value)));
      if (better) {
        finest = {
          id: siege.id,
          startTime: siege.startTime,
          city,
          won: isWon,
          character: entry.character,
          kills: entry.kills,
          deaths: entry.deaths,
          deed,
          value,
          rank,
          side: side.length,
        };
      }
    }
  }

  if (fought === 0) return null;
  return {
    fought,
    won,
    lost: fought - won,
    cities: [...cities]
      .map(([name, count]) => ({ name, count }))
      .toSorted((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
    finest,
  };
};

/**
 * Loads the city sieges any of the characters fought in `year`, summed up,
 * or null if they fought none.
 */
export const loadCitySieges = async (
  client: ApolloClient,
  year: number,
  characterIds: readonly string[],
): Promise<CitySiegeYear | null> => {
  const where = {
    queueType: { eq: CITY_SIEGE_QUEUE },
    startTime: {
      gte: new Date(Date.UTC(year, 0, 1)).toISOString(),
      lt: new Date(Date.UTC(year + 1, 0, 1)).toISOString(),
    },
    scoreboardEntries: {
      some: { characterId: { in: [...characterIds] } },
    },
  };
  const sieges: SiegeRecord[] = [];
  let after: string | null = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const result: { data?: GetYearInReviewCitySiegesQuery } =
      await client.query<GetYearInReviewCitySiegesQuery>({
        query: YEAR_CITY_SIEGES,
        variables: { where, after },
      });
    const connection = result.data?.scenarios;
    if (!connection) throw new Error('The city sieges were not loaded');
    sieges.push(...(connection.nodes ?? []));
    if (!connection.pageInfo.hasNextPage) break;
    after = connection.pageInfo.endCursor ?? null;
  }
  return citySiegeYear(sieges, characterIds);
};
