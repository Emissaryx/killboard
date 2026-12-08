import { type ApolloClient, gql } from '@apollo/client';
import type {
  GetYearInReviewCharacterLiveEventsQuery,
  GetYearInReviewLiveEventsQuery,
} from '@/__generated__/graphql';

/** One of the year's live events. */
export type YearLiveEvent = {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
};

/** How far a character got in one of the year's live events. */
export type LiveEventProgress = {
  /** Reward stages reached, of `stages`. */
  reached: number;
  stages: number;
  /** Whether the character reached the last stage. */
  completed: boolean;
};

/**
 * The year's live events, earliest first, each with every character's
 * progress in it, in the order of the characters asked for: null for one
 * that took no part.
 */
export type LiveEventsYear = {
  event: YearLiveEvent;
  progress: (LiveEventProgress | null)[];
}[];

const YEAR_LIVE_EVENTS = gql`
  query GetYearInReviewLiveEvents($from: DateTime!, $to: DateTime!) {
    liveEvents(from: $from, to: $to) {
      id
      name
      startTime
      endTime
    }
  }
`;

const CHARACTER_LIVE_EVENTS = gql`
  query GetYearInReviewCharacterLiveEvents($id: ID!) {
    me {
      character(id: $id) {
        liveEvents {
          liveEvent {
            id
          }
          lastProgressedAt
          stages {
            reached
          }
        }
      }
    }
  }
`;

/**
 * The live events the game runs once in a while, such as its seasonal
 * festivals; the weekly RvR, dungeon and scenario events are numbered from
 * 200 up.
 */
const MAX_EVENT_ID = 100;

/**
 * The Weekend Warfronts, a scenario or zone opened up for a weekend, which
 * the world data subtitles "Weekend Warfront" and the API cannot yet tell
 * apart from the live events proper.
 */
const WEEKEND_WARFRONTS = new Set([
  4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 24, 25, 29, 32,
  33, 43, 45, 46, 47, 48, 49, 51, 52, 58, 60, 61, 62, 64, 66,
]);

const time = (at: string) => Date.parse(at);

/** Characters asked about at once. */
const CHARACTERS_AT_ONCE = 4;

/**
 * Loads the live events that started in `year` and how far each character
 * got in them. The game keeps a character's progress only for an event's
 * latest run, so progress made outside the year's run, such as in the next
 * year's, is left out rather than counted for this one.
 */
export const loadLiveEvents = async (
  client: ApolloClient,
  year: number,
  characterIds: readonly string[],
): Promise<LiveEventsYear> => {
  const from = new Date(Date.UTC(year, 0, 1)).toISOString();
  const to = new Date(Date.UTC(year + 1, 0, 1)).toISOString();
  const { data } = await client.query<GetYearInReviewLiveEventsQuery>({
    query: YEAR_LIVE_EVENTS,
    variables: { from, to },
  });
  if (!data?.liveEvents) throw new Error('The live events were not loaded');
  const events = data.liveEvents
    .filter(
      (event) =>
        Number(event.id) < MAX_EVENT_ID &&
        !WEEKEND_WARFRONTS.has(Number(event.id)) &&
        time(event.startTime) >= time(from) &&
        time(event.startTime) < time(to),
    )
    .toSorted((a, b) => time(a.startTime) - time(b.startTime));

  const progress: Map<string, LiveEventProgress>[] = [];
  for (let at = 0; at < characterIds.length; at += CHARACTERS_AT_ONCE) {
    progress.push(
      ...(await Promise.all(
        characterIds.slice(at, at + CHARACTERS_AT_ONCE).map(async (id) => {
          const { data: own } =
            await client.query<GetYearInReviewCharacterLiveEventsQuery>({
              query: CHARACTER_LIVE_EVENTS,
              variables: { id },
              // The character's own data: sent signed in, never cached.
              context: { auth: true },
              fetchPolicy: 'network-only',
            });
          const entries = own?.me.character?.liveEvents;
          if (!entries) throw new Error('A character was not loaded');
          const starts = new Map(
            events.map((event) => [event.id, event.startTime]),
          );
          const byEvent = new Map<string, LiveEventProgress>();
          for (const entry of entries) {
            const start = starts.get(entry.liveEvent.id);
            const progressed = entry.lastProgressedAt;
            if (
              start == null ||
              progressed == null ||
              time(progressed) < time(start) ||
              time(progressed) >= time(to)
            ) {
              continue;
            }
            const reached = entry.stages.filter((s) => s.reached).length;
            byEvent.set(entry.liveEvent.id, {
              reached,
              stages: entry.stages.length,
              completed:
                entry.stages.length > 0 &&
                entry.stages.at(-1)?.reached === true,
            });
          }
          return byEvent;
        }),
      )),
    );
  }

  return events.map((event) => ({
    event,
    progress: progress.map((byEvent) => byEvent.get(event.id) ?? null),
  }));
};
