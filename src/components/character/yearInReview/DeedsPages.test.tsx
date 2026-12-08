import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { DeedsPage, deedsFrom } from './DeedsPages';

describe('deedsFrom', () => {
  it('turns from the deed to open on through the rest in order', () => {
    expect(deedsFrom('protectionOthers')).toEqual([
      'protectionOthers',
      'damage',
      'healingOthers',
      'deathBlows',
    ]);
  });
});

describe('DeedsPage', () => {
  it("links each deed's scroll to its own page", () => {
    render(
      <MemoryRouter initialEntries={['/review?page=deeds']}>
        <DeedsPage
          totals={{
            damage: 1000,
            healingOthers: 2000,
            protectionOthers: 300,
            kills: 4,
            deathBlows: 2,
            deaths: 5,
            healingSelf: 60,
            damageReceived: 700,
            resurrectionsDone: 1,
          }}
          split={null}
          sides={null}
          deed="healingOthers"
        />
      </MemoryRouter>,
    );

    const healing = screen.getByRole('link', { name: 'Healing' });
    expect(healing).toHaveAttribute('href', '/review?page=healing');
    expect(healing).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('link', { name: 'Death blows' })).toHaveAttribute(
      'href',
      '/review?page=death-blows',
    );
  });
});
