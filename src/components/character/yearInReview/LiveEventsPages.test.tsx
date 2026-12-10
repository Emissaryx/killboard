import { render, screen, within } from '@testing-library/react';
import i18n from 'i18next';
import { describe, expect, it } from 'vitest';
import {
  EVENTS_ON_FIRST_PAGE,
  EVENTS_ON_PAGE,
  liveEventsPages,
  when,
} from './LiveEventsPages';
import type { LiveEventsYear } from './liveEvents';

const t = i18n.t.bind(i18n);

const NOW = Date.parse('2026-12-08T12:00:00Z');

const year = (count: number): LiveEventsYear =>
  Array.from({ length: count }, (_, i) => ({
    event: {
      id: String(i + 1),
      name: `Event ${i + 1}`,
      startTime: '2026-03-13T12:00:00Z',
      endTime: '2026-03-16T12:00:00Z',
    },
    progress: [null],
  }));

describe('when', () => {
  it("gives an event's days", () => {
    expect(when('2026-03-13T12:00:00Z', '2026-03-16T12:00:00Z')).toBe(
      '13–16 Mar',
    );
    expect(when('2026-06-12T12:00:00Z', '2026-07-03T12:00:00Z')).toBe(
      '12 Jun–3 Jul',
    );
    expect(when('2026-10-27T12:00:00Z', '2026-10-27T12:00:00Z')).toBe('27 Oct');
  });
});

describe('liveEventsPages', () => {
  it('runs the events on over as many pages as they need', () => {
    const pages = liveEventsPages(
      year(EVENTS_ON_FIRST_PAGE + EVENTS_ON_PAGE + 1),
      { account: true, year: 2026, now: NOW },
      t,
    );

    expect(pages.map((page) => page.id)).toEqual([
      'live-events',
      'live-events-2',
      'live-events-3',
    ]);
  });

  it('gives how many characters completed each event, of those that took part', () => {
    const events: LiveEventsYear = [
      {
        event: {
          id: '59',
          name: 'Hexensnacht',
          startTime: '2026-01-16T12:00:00Z',
          endTime: '2026-01-26T12:00:00Z',
        },
        progress: [
          { reached: 3, stages: 3, completed: true },
          { reached: 1, stages: 3, completed: false },
          null,
        ],
      },
      {
        event: {
          id: '8',
          name: 'The Struggle for Nordenwatch',
          startTime: '2026-12-11T12:00:00Z',
          endTime: '2026-12-14T12:00:00Z',
        },
        progress: [null, null, null],
      },
    ];
    const [page] = liveEventsPages(
      events,
      { account: true, year: 2026, now: NOW },
      t,
    );
    render(<>{page.content}</>);

    expect(
      screen.getByText(
        "Your characters completed 1 of the year's 2 live events.",
        {
          exact: false,
        },
      ),
    ).toBeInTheDocument();
    const done = screen.getByText('Hexensnacht').closest('tr')!;
    expect(done).toHaveClass('is-completed');
    expect(within(done).getByText('1 of 2')).toBeInTheDocument();
    const toCome = screen
      .getByText('The Struggle for Nordenwatch')
      .closest('tr')!;
    expect(within(toCome).getByText('To come')).toBeInTheDocument();
  });

  it("gives a character's reward stages reached", () => {
    const events: LiveEventsYear = [
      {
        event: {
          id: '31',
          name: 'Daemon Moon Rising',
          startTime: '2026-10-30T12:00:00Z',
          endTime: '2026-11-09T12:00:00Z',
        },
        progress: [{ reached: 2, stages: 3, completed: false }],
      },
    ];
    const [page] = liveEventsPages(
      events,
      { account: false, year: 2026, now: NOW },
      t,
    );
    render(<>{page.content}</>);

    const row = screen.getByText('Daemon Moon Rising').closest('tr')!;
    expect(row).not.toHaveClass('is-completed');
    expect(within(row).getByText('2 / 3')).toBeInTheDocument();
  });
});
