import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import i18n from 'i18next';
import { Career } from '@/__generated__/graphql';
import {
  StoryProloguePage,
  StoryScenarioPage,
  StoryYoursPage,
  warStoryPages,
} from './WarStoryPages';
import { formatNumber } from './yearInReviewFormat';
import type { StoryKill, StoryScenario } from './warStory';

const fighter = (id: string) => ({
  character: { id, name: `C${id}`, career: Career.Chosen },
  level: 40,
  renownRank: 70,
  guild: null,
});

const kill = (id: string, time: string): StoryKill => ({
  id,
  time: new Date(time),
  place: { zoneId: '103', zoneName: 'Praag', point: null },
  scenario: null,
  victim: fighter('1'),
  attacker: fighter('2'),
  ability: null,
  others: [],
});

const scenario: StoryScenario = {
  id: 'abc',
  scenarioId: '2005',
  name: 'Thunder Valley',
  start: new Date('2026-01-03T20:00:00Z'),
  minutes: 8.4,
  won: true,
  score: { ours: 500, theirs: 312 },
  character: { id: '1', name: 'C1', career: Career.Zealot },
  kills: 12,
  deaths: 3,
  deathBlows: 4,
  damage: 50_000,
  healing: 9_000,
  place: null,
};

const t = i18n.getFixedT('en');

describe('warStoryPages', () => {
  it('starts with whichever came first, then the other, then the scenario', () => {
    const pages = warStoryPages(
      {
        firstKill: kill('k', '2026-01-05T10:00:00Z'),
        firstDeath: kill('d', '2026-01-02T10:00:00Z'),
        firstScenario: scenario,
      },
      { account: false, year: 2026, server: null },
      t,
    );

    expect(pages.map((page) => page.id)).toEqual([
      'prologue',
      'prologue-yours',
      'first-death',
      'first-kill',
      'first-scenario',
    ]);
    expect(pages.map((page) => page.title)).toEqual([
      'Prologue',
      'Prologue',
      'First fall',
      'First blood',
      'First scenario',
    ]);
  });

  it("puts each on a spread of its own, facing where it happened's loading screen", () => {
    const pages = warStoryPages(
      { firstKill: null, firstDeath: null, firstScenario: scenario },
      { account: false, year: 2026, server: null },
      t,
    );

    expect(pages).toHaveLength(3);
    // The prologue over a spread, then the scenario alone.
    expect(pages.map((page) => page.alone ?? false)).toEqual([
      false,
      false,
      true,
    ]);
    expect(pages[2].backdrop).toEqual({
      src: '/images/tome/loading/zone_005.webp',
      caption: 'Thunder Valley',
    });
  });

  it('leaves out what did not happen', () => {
    expect(
      warStoryPages(
        { firstKill: null, firstDeath: null, firstScenario: null },
        { account: true, year: 2026, server: null },
        t,
      ),
    ).toEqual([]);
  });
});

const facing = (first: 'kill' | 'death', account: boolean) =>
  render(<StoryYoursPage first={first} account={account} />).container
    .textContent;

describe('StoryProloguePage', () => {
  it("counts the whole server's year, when it could be counted", () => {
    const { container } = render(
      <StoryProloguePage
        title="Prologue"
        year={2026}
        server={{ kills: 12_658_274, scenarios: 167_882, dungeonRuns: 76_918 }}
      />,
    );

    expect(container).toHaveTextContent(
      'In 2026 the war for the Old World raged on.',
    );
    expect(screen.getByText('Kills').nextSibling?.textContent).toBe(
      formatNumber(12_658_274),
    );
    expect(
      screen.getByText('Dungeon runs completed').nextSibling?.textContent,
    ).toBe(formatNumber(76_918));
  });

  it('leaves the counts out when they could not be counted', () => {
    render(<StoryProloguePage title="Prologue" year={2026} server={null} />);

    expect(screen.queryByText('Kills')).toBeNull();
  });
});

describe('StoryYoursPage', () => {
  it('tells how the year began, by what came first and whose book it is', () => {
    expect(facing('kill', false)).toContain(
      'Of all those battles, these pages record yours.',
    );
    expect(facing('kill', false)).toContain(
      "the first blood you spilled was the enemy's.",
    );
    expect(facing('death', false)).toContain(
      'The first blood spilled was your own',
    );
    expect(facing('death', true)).toContain(
      'these pages record the ones your characters fought.',
    );
    expect(facing('death', true)).toContain(
      'The first blood spilled was one of your own',
    );
  });
});

describe('StoryScenarioPage', () => {
  it('gives the result with the score, their side first', () => {
    render(
      <MemoryRouter>
        <StoryScenarioPage title="First scenario" scenario={scenario} account />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Victory in 8 minutes/)).toHaveTextContent(
      'Victory in 8 minutes · 500 to 312',
    );
    expect(screen.getByRole('link', { name: 'C1' })).toHaveAttribute(
      'href',
      '/character/1',
    );
  });
});
