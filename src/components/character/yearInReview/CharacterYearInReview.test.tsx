import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DungeonCard, dungeonBackdrop } from './CharacterYearInReview';

describe('dungeonBackdrop', () => {
  it("opens on a single instance's loading screen", () => {
    expect(dungeonBackdrop({ id: '260', name: 'The Lost Vale' })).toEqual({
      src: '/images/tome/loading/zone_260.webp',
      caption: 'The Lost Vale',
    });
  });

  it("opens a dungeon of several instances on its first wing's screen", () => {
    expect(
      dungeonBackdrop({ id: 'altdorf-sewers', name: 'Altdorf Sewers' }),
    ).toEqual({
      src: '/images/tome/loading/zone_169.webp',
      caption: 'Altdorf Sewers',
    });
  });

  it('has no picture for a dungeon without a screen, or no dungeon', () => {
    expect(dungeonBackdrop({ id: '9999', name: 'Nowhere' })).toBeNull();
    expect(dungeonBackdrop(undefined)).toBeNull();
  });
});

describe('DungeonCard', () => {
  it('names the favourite dungeon first, before the counts', () => {
    render(
      <DungeonCard
        dungeons={{
          runs: 12,
          cleared: 9,
          bossesDefeated: 30,
          distinctBosses: 5,
          secondsInside: 36_000,
          deaths: 4,
          favourite: [{ item: { id: '260', name: 'The Lost Vale' }, count: 8 }],
          topBosses: [],
          fastestClears: [],
          runsFetched: 20,
          totalRuns: 20,
          sampled: false,
        }}
      />,
    );

    const lead = screen.getByText(/^Favourite dungeon:/);
    expect(lead).toHaveTextContent('The Lost Vale (8 runs).');
    const firstFact = screen.getByText('30');
    expect(
      lead.compareDocumentPosition(firstFact) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
