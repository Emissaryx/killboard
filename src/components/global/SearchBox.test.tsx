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

  it('searches everything by default', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <Location />
        <SearchBox />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('combobox', { name: 'Search in' }),
    ).toHaveTextContent('Everything');
    await user.type(screen.getByRole('searchbox'), 'Sacellum');
    await user.keyboard('{Enter}');
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Sacellum',
    );
  });

  it('submits the chosen type when the search icon is clicked', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <Location />
        <SearchBox />
      </MemoryRouter>,
    );

    await chooseScope(user, 'Players');
    // Choosing a type away from a results page doesn't search by itself.
    expect(screen.getByTestId('location')).toHaveTextContent('/');
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'Bright Wizard' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Bright%20Wizard?scope=players',
    );
  });

  it('submits guild searches with the guild scope', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Location />
        <SearchBox scope="guilds" />
      </MemoryRouter>,
    );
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
        <SearchBox initialQuery="Sacellum" />
      </MemoryRouter>,
    );
    await chooseScope(user, 'Guilds');
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Sacellum?scope=guilds',
    );
    await chooseScope(user, 'Everything');
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/search/Sacellum',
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
