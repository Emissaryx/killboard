import type { ReactElement, ReactNode } from 'react';
import { format } from 'date-fns';
import type { TFunction } from 'i18next';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import type { LiveEventProgress, LiveEventsYear } from './liveEvents';

const KEY = 'pages:yearInReview.liveEvents';

/** Events on the section's first page, under its title and lead. */
export const EVENTS_ON_FIRST_PAGE = 13;
/** Events on each page after it. */
export const EVENTS_ON_PAGE = 17;

/** An event's days: "13–16 Mar", "12 Jun–3 Jul", or one day's "27 Oct". */
export const when = (start: string, end: string): string => {
  const from = new Date(start);
  const to = new Date(end);
  if (format(from, 'yyyyMMdd') === format(to, 'yyyyMMdd')) {
    return format(from, 'd MMM');
  }
  return from.getMonth() === to.getMonth()
    ? `${format(from, 'd')}–${format(to, 'd MMM')}`
    : `${format(from, 'd MMM')}–${format(to, 'd MMM')}`;
};

/** Over all the characters: completed on how many, of those that took part. */
const accountCell = (
  progress: readonly (LiveEventProgress | null)[],
  t: TFunction,
): string => {
  const took = progress.filter((p) => p != null);
  if (took.length === 0) return '–';
  const done = took.filter((p) => p.completed).length;
  return t(`${KEY}.completedOf`, { done, count: took.length });
};

/** One character: the reward stages reached. */
const characterCell = (
  progress: LiveEventProgress | null,
  t: TFunction,
): string =>
  progress == null
    ? '–'
    : t(`${KEY}.stages`, { reached: progress.reached, count: progress.stages });

const EventTable = ({
  events,
  account,
  now,
  t,
}: {
  events: LiveEventsYear;
  account: boolean;
  now: number;
  t: TFunction;
}): ReactElement => (
  <table className="table is-fullwidth is-narrow year-in-review-table tome-live-events">
    <thead>
      <tr>
        <th>{t(`${KEY}.event`)}</th>
        <th>{t(`${KEY}.when`)}</th>
        <th className="has-text-right">
          {t(account ? `${KEY}.completed` : `${KEY}.reached`)}
        </th>
      </tr>
    </thead>
    <tbody>
      {events.map(({ event, progress }) => {
        const done = progress.some((p) => p?.completed);
        return (
          <tr key={event.id} className={done ? 'is-completed' : undefined}>
            <td>{event.name}</td>
            <td className="tome-live-events-when">
              {when(event.startTime, event.endTime)}
            </td>
            <td className="tome-live-events-count">
              {Date.parse(event.startTime) > now
                ? t(`${KEY}.toCome`)
                : account
                  ? accountCell(progress, t)
                  : characterCell(progress[0] ?? null, t)}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
);

/**
 * The year's live events as the tome's last section: the first page leads
 * with how many were completed, and the events run on over as many pages as
 * they need, each with how far the characters got.
 */
export const liveEventsPages = (
  events: LiveEventsYear,
  {
    account,
    year,
    now = Date.now(),
  }: { account: boolean; year: number; now?: number },
  t: TFunction,
): { id: string; title: string; content: ReactNode }[] => {
  const title = t(`${KEY}.title`);
  const context = account ? 'account' : undefined;
  const done = events.filter(({ progress }) =>
    progress.some((p) => p?.completed),
  ).length;
  const chunks = [events.slice(0, EVENTS_ON_FIRST_PAGE)];
  for (
    let at = EVENTS_ON_FIRST_PAGE;
    at < events.length;
    at += EVENTS_ON_PAGE
  ) {
    chunks.push(events.slice(at, at + EVENTS_ON_PAGE));
  }
  return chunks.map((chunk, i) => ({
    id: i === 0 ? 'live-events' : `live-events-${i + 1}`,
    title,
    content:
      i === 0 ? (
        <WarhammerPanel
          as="article"
          heading={title}
          headingLevel="h3"
          className="year-in-review-card"
        >
          <p className="year-in-review-lead">
            {events.length === 0
              ? t(`${KEY}.none`, { year })
              : t(`${KEY}.lead`, { context, done, count: events.length })}
          </p>
          {chunk.length > 0 && (
            <EventTable events={chunk} account={account} now={now} t={t} />
          )}
        </WarhammerPanel>
      ) : (
        <EventTable events={chunk} account={account} now={now} t={t} />
      ),
  }));
};
