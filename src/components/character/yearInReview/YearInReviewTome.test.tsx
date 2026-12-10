import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { YearInReviewTome } from './YearInReviewTome';

const Where = () => {
  const location = useLocation();
  return <output>{location.pathname + location.search}</output>;
};

const renderAt = (
  path: string,
  back?: { to: string; label: string },
  onOpen?: (sectionIds: string[]) => void,
) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="/review"
          element={
            <>
              <YearInReviewTome
                runningHead="Your year"
                back={back}
                onOpen={onOpen}
                cover={{
                  year: 2026,
                  heading: 'Your 2026 in Review',
                  facts: [{ label: 'Skirmishes', value: '43' }],
                }}
                sections={[
                  {
                    id: 'deeds',
                    title: 'Deeds of war',
                    bookmark: 'achievements',
                    pages: [
                      {
                        id: 'war',
                        title: 'Your war',
                        content: <p>War page</p>,
                      },
                      {
                        id: 'champions',
                        title: 'Champions',
                        content: <p>Champions page</p>,
                      },
                    ],
                  },
                  {
                    id: 'hours',
                    title: 'The hours',
                    bookmark: 'lore',
                    pages: [
                      {
                        id: 'hours',
                        title: 'Hour of war',
                        content: <p>Hours page</p>,
                      },
                    ],
                  },
                  {
                    id: 'scenarios',
                    title: 'Scenarios',
                    bookmark: 'glyph',
                    backdrop: {
                      src: '/images/tome/loading/zone_106.webp',
                      caption: 'Nordenwatch',
                    },
                    pages: [
                      {
                        id: 'games',
                        title: 'Scenarios',
                        content: <p>Scenarios page</p>,
                      },
                      {
                        id: 'wins',
                        title: 'Wins',
                        content: <p>Wins page</p>,
                      },
                    ],
                  },
                ]}
              />
              <Where />
            </>
          }
        />
      </Routes>
    </MemoryRouter>,
  );

const hrefs = (name: string) =>
  screen
    .getAllByRole('link', { name })
    .map((link) => link.getAttribute('href'));

/** A section whose middle page opens a topic, at the page given. */
const renderOpensAt = (page: string) =>
  render(
    <MemoryRouter initialEntries={[`/review?page=${page}`]}>
      <Routes>
        <Route
          path="/review"
          element={
            <YearInReviewTome
              runningHead="Your year"
              cover={{ year: 2026, facts: [] }}
              sections={[
                {
                  id: 'foes',
                  title: 'Foes',
                  bookmark: 'bestiary',
                  pages: [
                    { id: 'a', title: 'A', content: <p>A page</p> },
                    {
                      id: 'b',
                      title: 'B',
                      content: <p>B page</p>,
                      opens: true,
                    },
                    { id: 'c', title: 'C', content: <p>C page</p> },
                  ],
                },
              ]}
            />
          }
        />
      </Routes>
    </MemoryRouter>,
  );

describe('YearInReviewTome', () => {
  it('gives a page alone a spread of its own, facing its picture', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/review?page=fall']}>
        <Routes>
          <Route
            path="/review"
            element={
              <YearInReviewTome
                runningHead="Your year"
                cover={{ year: 2026, facts: [] }}
                sections={[
                  {
                    id: 'story',
                    title: 'War story',
                    bookmark: 'chapters',
                    pages: [
                      {
                        id: 'fall',
                        title: 'First fall',
                        content: <p>Fall page</p>,
                        alone: true,
                        backdrop: {
                          src: '/images/tome/loading/zone_103.webp',
                          caption: 'Praag',
                        },
                      },
                      { id: 'a', title: 'A', content: <p>A page</p> },
                      { id: 'b', title: 'B', content: <p>B page</p> },
                    ],
                  },
                ]}
              />
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Fall page')).toBeInTheDocument();
    expect(screen.queryByText('A page')).toBeNull();
    expect(screen.getByText('Praag')).toBeInTheDocument();
    expect(container.querySelector('.tome-spread')).toHaveClass('has-backdrop');
    // The section's emblem stays at the foot of the left page, off the picture.
    expect(
      [...container.querySelectorAll('.tome-emblem')].map(
        (emblem) => emblem.closest('.tome-page')?.className,
      ),
    ).toEqual(['tome-page is-left']);
    // The pages after it pair up as usual.
    expect(
      screen.getAllByRole('link', { name: 'Next page' })[1],
    ).toHaveAttribute('href', '/review?page=a');
  });

  it('starts a page that opens a topic on a new spread', () => {
    // A faces a blank page rather than B.
    const first = renderOpensAt('a');
    expect(screen.getByText('A page')).toBeInTheDocument();
    expect(screen.queryByText('B page')).toBeNull();
    first.unmount();
    // B opens the next spread, with C facing it.
    renderOpensAt('b');
    expect(screen.getByText('B page')).toBeInTheDocument();
    expect(screen.getByText('C page')).toBeInTheDocument();
    expect(screen.queryByText('A page')).toBeNull();
  });

  it('opens on the title page, with the way into the book', () => {
    renderAt('/review');

    expect(
      screen.getByRole('heading', { name: 'The Tome of War 2026' }),
    ).toBeInTheDocument();
    expect(screen.getByText('43')).toBeInTheDocument();
    // A phone's way on to the facing page, then the way into the book.
    expect(hrefs('Next page')).toEqual([
      '/review?page=title-facing',
      '/review?page=war',
    ]);
    // Only a phone's, from the facing page back to the title.
    expect(hrefs('Previous page')).toEqual(['/review']);
  });

  it("turns a phone to the title spread's facing page", () => {
    const { container } = renderAt('/review?page=title-facing');

    const tome = container.querySelector('.tome');
    expect(tome).toHaveClass('is-cover');
    expect(tome).toHaveClass('is-on-right');
    expect(
      screen.getByRole('heading', { name: 'The Tome of War 2026' }),
    ).toBeInTheDocument();
  });

  it('readies only the first section from the facing page', () => {
    const onOpen = vi.fn();
    renderAt('/review?page=title-facing', undefined, onOpen);

    expect(onOpen).toHaveBeenLastCalledWith(['deeds']);
  });

  it("writes whose journal it is, as the game's title page does", () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/review']}>
        <Routes>
          <Route
            path="/review"
            element={
              <YearInReviewTome
                runningHead="Your year"
                cover={{
                  year: 2026,
                  kicker: 'Journal and Compendium of',
                  name: 'Grimgor',
                  subtitle: '3 characters at war',
                }}
                sections={[]}
              />
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    const page = container.querySelector('.tome-title-page');
    expect(
      [...(page?.children ?? [])].slice(1).map((child) => child.className),
    ).toEqual(['tome-kicker', 'tome-name', 'tome-diamonds', 'tome-subtitle']);
    expect(screen.getByText('Grimgor')).toBeInTheDocument();
  });

  it('tallies the year under the diamonds, with another page facing it', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/review']}>
        <Routes>
          <Route
            path="/review"
            element={
              <YearInReviewTome
                runningHead="Your year"
                cover={{
                  year: 2026,
                  name: 'Grimgor',
                  tally: <p>43 skirmishes</p>,
                  facing: <p>Your characters</p>,
                }}
                sections={[]}
              />
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    const page = container.querySelector('.tome-title-page');
    expect(page?.lastElementChild).toHaveTextContent('43 skirmishes');
    expect(page).not.toHaveTextContent('Your characters');
    expect(screen.getByText('Your characters')).toBeInTheDocument();
  });

  it('shows the page in the address with the one facing it', () => {
    renderAt('/review?page=champions');

    expect(screen.getByText('War page')).toBeInTheDocument();
    expect(screen.getByText('Champions page')).toBeInTheDocument();
    expect(screen.queryByText('Hours page')).toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('turns a spread at a time, or a page at a time on a phone', () => {
    renderAt('/review?page=champions');

    // The left page's way back, then the right page's (a phone's).
    expect(hrefs('Previous page')).toEqual(['/review', '/review?page=war']);
    // The left page's way on (a phone's), then the right page's.
    expect(hrefs('Next page')).toEqual([
      '/review?page=champions',
      '/review?page=hours',
    ]);
  });

  it('has a bookmark for each section', () => {
    renderAt('/review?page=champions');

    expect(screen.getByRole('link', { name: 'Deeds of war' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(screen.getByRole('link', { name: 'The hours' })).toHaveAttribute(
      'href',
      '/review?page=hours',
    );
    expect(screen.getByRole('link', { name: 'Introduction' })).toHaveAttribute(
      'href',
      '/review',
    );
  });

  it('starts each section on a new spread', () => {
    renderAt('/review?page=hours');

    expect(screen.getByText('Hours page')).toBeInTheDocument();
    expect(screen.queryByText('Scenarios page')).toBeNull();
    for (const link of screen.getAllByRole('link', { name: 'Next page' })) {
      expect(link).toHaveAttribute('href', '/review?page=games');
    }
  });

  it("draws a section's picture across its first spread", () => {
    const { container } = renderAt('/review?page=games');

    expect(screen.getByText('Nordenwatch')).toBeInTheDocument();
    expect(screen.queryByText('Wins page')).toBeNull();
    for (const page of container.querySelectorAll('.tome-page')) {
      expect(page.getAttribute('style')).toContain(
        '/images/tome/loading/zone_106.webp',
      );
    }
  });

  it("puts the section's other pages on the tome's own", () => {
    const { container } = renderAt('/review?page=wins');

    expect(screen.getByText('Wins page')).toBeInTheDocument();
    expect(screen.queryByText('Scenarios page')).toBeNull();
    expect(container.querySelector('[style]')).toBeNull();
  });

  it('turns back to the title page from the first spread', () => {
    renderAt('/review?page=war');

    expect(
      screen.getAllByRole('link', { name: 'Previous page' })[0],
    ).toHaveAttribute('href', '/review');
  });

  it('turns spreads with the arrow keys', () => {
    renderAt('/review?page=war');

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByRole('status')).toHaveTextContent('/review?page=hours');
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByRole('status')).toHaveTextContent(
      '/review?page=champions',
    );
  });

  it('turns a leaf over as the game does, back the other way', () => {
    const { container } = renderAt('/review?page=war');
    const leaf = () => container.querySelector('.tome-flip');
    const spread = () => container.querySelector('.tome-spread');

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    const forward = leaf();
    expect(forward).not.toHaveClass('is-back');
    // Into another section, the game's slower turn.
    expect(spread()).toHaveClass('is-multi');

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    // A new leaf, so the animation plays again.
    expect(leaf()).not.toBe(forward);
    expect(leaf()).toHaveClass('is-back');
  });

  it('has a way back to the book it belongs to, when given one', () => {
    renderAt('/review?page=hours', {
      to: '/account',
      label: 'All your characters',
    });

    expect(
      screen.getByRole('link', { name: 'All your characters' }),
    ).toHaveAttribute('href', '/account');
  });

  it('has no way back to another book unless given one', () => {
    renderAt('/review');

    expect(
      screen.queryByRole('link', { name: 'All your characters' }),
    ).toBeNull();
  });

  it("finds a section's first page by the section's id", () => {
    renderAt('/review?page=scenarios');

    expect(screen.getByText('Scenarios page')).toBeInTheDocument();
    expect(screen.getByText('Nordenwatch')).toBeInTheDocument();
  });

  it('says which section is open, and the next to have it ready', () => {
    const onOpen = vi.fn();
    renderAt('/review?page=champions', undefined, onOpen);

    expect(onOpen).toHaveBeenLastCalledWith(['deeds', 'hours']);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(onOpen).toHaveBeenLastCalledWith(['hours', 'scenarios']);
  });

  it("fetches the next section's picture before it is turned to", () => {
    const fetched: string[] = [];
    vi.stubGlobal(
      'Image',
      class {
        set src(value: string) {
          fetched.push(value);
        }
      },
    );
    try {
      renderAt('/review?page=war');
      expect(fetched).toEqual([]);

      renderAt('/review?page=hours');
      expect(fetched).toEqual(['/images/tome/loading/zone_106.webp']);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('readies the first section from the title page', () => {
    const onOpen = vi.fn();
    renderAt('/review', undefined, onOpen);

    expect(onOpen).toHaveBeenLastCalledWith(['deeds']);
  });

  it('asks for every section when the address names a page not in the book yet', () => {
    const onOpen = vi.fn();
    renderAt('/review?page=first-kill', undefined, onOpen);

    expect(onOpen).toHaveBeenLastCalledWith(['deeds', 'hours', 'scenarios']);
  });

  it('ends without a next page', () => {
    renderAt('/review?page=wins');

    expect(screen.queryByRole('link', { name: 'Next page' })).toBeNull();
  });
});
