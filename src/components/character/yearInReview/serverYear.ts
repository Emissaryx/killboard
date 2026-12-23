import { type ApolloClient, gql } from '@apollo/client';
import type {
  GetYearInReviewServerKillsQuery,
  GetYearInReviewServerYearQuery,
} from '@/__generated__/graphql';

/** The whole server's war over the year, for the war story's prologue. */
export type ServerYear = {
  kills: number;
  scenarios: number;
  /** Dungeon runs completed, leaving out parts of a dungeon run on their own. */
  dungeonRuns: number;
};

// The kills per hour the server keeps counted, which add up quicker than
// counting the kills themselves.
const SERVER_KILLS = gql`
  query GetYearInReviewServerKills($from: DateTime!, $to: DateTime!) {
    killsSeries(from: $from, to: $to) {
      total
    }
  }
`;

const SERVER_YEAR = gql`
  query GetYearInReviewServerYear(
    $scenarios: ScenarioRecordFilterInput!
    $runs: InstanceRunFilterInput!
  ) {
    scenarios(where: $scenarios, first: 0) {
      totalCount
    }
    instanceRuns(where: $runs, first: 0) {
      totalCount
    }
  }
`;

/**
 * Instances that are only part of a larger dungeon: Gunbad's Nursery, Lab,
 * Squig Boss and Barracks, Bastion Stair's four named bosses, and the
 * Altdorf Sewers and Sacellum wings before their last. A run of one is not
 * a dungeon run of its own; the last wings (169 and 173) count, standing
 * for the whole dungeon, since they come after the others.
 */
export const DUNGEON_PART_INSTANCES = [
  '63',
  '64',
  '65',
  '66',
  '163',
  '164',
  '165',
  '166',
  '152',
  '153',
  '155',
  '156',
];

/** Months counted at once; the server counts at most 31 days at a time. */
const KILL_MONTHS_AT_ONCE = 4;

const range = (from: Date, to: Date) => ({
  gte: from.toISOString(),
  lt: to.toISOString(),
});

/**
 * Counts the kills, scenarios and completed dungeon runs of the whole
 * server over `year`, and only that year, however long after it is read.
 * The kills are added up a month at a time, from the server's kills per
 * hour; it gives at most 31 days of them at once.
 */
export const loadServerYear = async (
  client: ApolloClient,
  year: number,
): Promise<ServerYear> => {
  const months = Array.from({ length: 12 }, (_, month) =>
    range(
      new Date(Date.UTC(year, month, 1)),
      new Date(Date.UTC(year, month + 1, 1)),
    ),
  );
  const time = range(
    new Date(Date.UTC(year, 0, 1)),
    new Date(Date.UTC(year + 1, 0, 1)),
  );
  const rest = client.query<GetYearInReviewServerYearQuery>({
    query: SERVER_YEAR,
    variables: {
      scenarios: { startTime: time },
      runs: {
        start: time,
        completed: { eq: true },
        instanceId: { nin: DUNGEON_PART_INSTANCES },
      },
    },
  });
  let kills = 0;
  for (let at = 0; at < months.length; at += KILL_MONTHS_AT_ONCE) {
    const counts = await Promise.all(
      months.slice(at, at + KILL_MONTHS_AT_ONCE).map(async (month) => {
        const { data } = await client.query<GetYearInReviewServerKillsQuery>({
          query: SERVER_KILLS,
          variables: { from: month.gte, to: month.lt },
        });
        const hours = data?.killsSeries;
        if (hours == null) throw new Error('The kills were not counted');
        return hours.reduce((sum, hour) => sum + hour.total, 0);
      }),
    );
    kills += counts.reduce((sum, count) => sum + count, 0);
  }
  const { data } = await rest;
  const scenarios = data?.scenarios?.totalCount;
  const dungeonRuns = data?.instanceRuns?.totalCount;
  if (scenarios == null || dungeonRuns == null) {
    throw new Error('The scenarios and dungeon runs were not counted');
  }
  return { kills, scenarios, dungeonRuns };
};
