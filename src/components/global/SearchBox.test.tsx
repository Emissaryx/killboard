import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SearchBox } from './SearchBox';
import { SearchGuildRedirect } from '@/pages/SearchGuild';
import { parseSearchScope, searchPath } from './searchScope';

class TestResizeObserver {
  observe(): void {}

  unobserve(): void {}

  disconnect(): void {}
}

beforeEach(() => vi.stubGlobal('ResizeObserver', TestResizeObserver));
afterEach(() => vi.unstubAllGlobals());

const Location = () => {
  const location = useLocation();
  return (
    <output data-testid="location">{`${location.pathname}${location.search}`}</output>
  );
};

const chooseScope = async (
  user: ReturnType<typeof userEvent.setup>,
  label: string,
) => {
  await user.click(screen.getByRole('combobox', { name: 'Search in' }));
  await user.click(screen.getByRole('option', { name: label }));
};

describe('SearchBox explicit submission', () => {
  afterEach(() => vi.useRealTimers());

  it('does not execute a search when typing, even after a long pause', async () => {
    vi.useFakeTimers();
    render(
      <MemoryRouter initialEntries={['/']}>
        <Location />
        <SearchBox />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'e' },
    });
    await act(async () => vi.advanceTimersByTimeAsync(60_000));

    expect(screen.getByTestId('location')).toHaveTextContent('/');
  });

  it('searches everything from outside the search page, with no type dropdown', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <Location />
        <SearchBox />
      </MemoryRouter>,
    );
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
    await user.type(screen.getByRole('searchbox'), 'Sacellum');
    await user.keyboard('{Enter}');
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Sacellum',
    );
  });

  it('reports submitted searches to analytics', async () => {
    const gtag = vi.fn();
    globalThis.gtag = gtag;
    try {
      const user = userEvent.setup();
      render(
        <MemoryRouter initialEntries={['/']}>
          <SearchBox />
        </MemoryRouter>,
      );
      await user.type(screen.getByRole('searchbox'), '  Sacellum ');
      await user.keyboard('{Enter}');
      expect(gtag).toHaveBeenCalledWith('event', 'search', {
        search_term: 'Sacellum',
        search_scope: 'all',
      });
    } finally {
      globalThis.gtag = undefined;
    }
  });

  it('keeps the shown type when searching again from the search page', () => {
    render(
      <MemoryRouter initialEntries={['/search/Goblin?scope=guilds']}>
        <Location />
        <SearchBox initialQuery="Goblin" scope="guilds" />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('combobox', { name: 'Search in' }),
    ).toHaveTextContent('Guilds');
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'Goblin Workers Union' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Goblin%20Workers%20Union?scope=guilds',
    );
  });

  it('reruns the shown search when the type changes on a results page', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/search/Sacellum']}>
        <Location />
        <SearchBox initialQuery="Sacellum" scope="all" />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('combobox', { name: 'Search in' }),
    ).toHaveTextContent('Everything');
    await chooseScope(user, 'Guilds');
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Sacellum?scope=guilds',
    );
    await chooseScope(user, 'Players');
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Sacellum?scope=players',
    );
  });
});

describe('search scope', () => {
  it('falls back to everything for missing or unknown scopes', () => {
    expect(parseSearchScope(null)).toBe('all');
    expect(parseSearchScope('items')).toBe('all');
    expect(parseSearchScope('players')).toBe('players');
    expect(parseSearchScope('guilds')).toBe('guilds');
  });

  it('builds result paths', () => {
    expect(searchPath('a b', 'all')).toBe('/search/a%20b');
    expect(searchPath('a b', 'guilds')).toBe('/search/a%20b?scope=guilds');
  });

  it('redirects old guild search links to the guild scope', () => {
    render(
      <MemoryRouter initialEntries={['/search/guild/Goblin%20Workers']}>
        <Routes>
          <Route
            path="/search/guild/:query"
            element={<SearchGuildRedirect />}
          />
          <Route path="/search/:query" element={<Location />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Goblin%20Workers?scope=guilds',
    );
  });
});
