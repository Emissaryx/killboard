import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation, useNavigate } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { resetPageViewTracking } from './analytics';
import App from './App';

vi.mock('@/components/global/MainNav', () => ({ MainNav: () => null }));
vi.mock('@/pages/Character', async () => {
  const { Link: RouterLink, useParams: useRouteParams } =
    await import('react-router');

  return {
    Character: ({ tab }: { tab: string }) => {
      const { id } = useRouteParams();
      return (
        <div data-testid="character-tab" data-tab={tab}>
          <RouterLink to={`/character/${id}/kills`}>Kills</RouterLink>
          <RouterLink to={`/character/${id}/scenarios`}>Scenarios</RouterLink>
          <RouterLink to={`/character/${id}/skirmishes`}>Skirmishes</RouterLink>
        </div>
      );
    },
  };
});

const HistoryControls = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <>
      <output data-testid="current-path">{location.pathname}</output>
      <button onClick={() => navigate(-1)} type="button">
        Back
      </button>
      <button onClick={() => navigate(1)} type="button">
        Forward
      </button>
    </>
  );
};

describe('character routes', () => {
  it('defaults generic character URLs to Armory and preserves explicit tab routes in history', async () => {
    render(
      <MemoryRouter initialEntries={['/character/1655455']}>
        <HistoryControls />
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByTestId('character-tab')).toHaveAttribute(
      'data-tab',
      'armory',
    );
    expect(screen.getByTestId('current-path')).toHaveTextContent(
      '/character/1655455',
    );

    fireEvent.click(screen.getByRole('link', { name: 'Kills' }));
    expect(screen.getByTestId('character-tab')).toHaveAttribute(
      'data-tab',
      'kills',
    );
    expect(screen.getByTestId('current-path')).toHaveTextContent(
      '/character/1655455/kills',
    );

    fireEvent.click(screen.getByRole('link', { name: 'Scenarios' }));
    expect(screen.getByTestId('character-tab')).toHaveAttribute(
      'data-tab',
      'scenarios',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByTestId('character-tab')).toHaveAttribute(
      'data-tab',
      'kills',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByTestId('character-tab')).toHaveAttribute(
      'data-tab',
      'armory',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Forward' }));
    expect(screen.getByTestId('character-tab')).toHaveAttribute(
      'data-tab',
      'kills',
    );
  });

  it.each([
    ['/character/1655455/kills', 'kills'],
    ['/character/1655455/scenarios', 'scenarios'],
    ['/character/1655455/skirmishes', 'skirmishes'],
  ])('keeps %s mapped to %s', async (path, tab) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );
    expect(await screen.findByTestId('character-tab')).toHaveAttribute(
      'data-tab',
      tab,
    );
  });
});

describe('page views', () => {
  beforeEach(() => resetPageViewTracking());
  afterEach(() => {
    globalThis.gtag = undefined;
    resetPageViewTracking();
  });

  it('names the matched route, once per navigation', async () => {
    const gtag = vi.fn();
    globalThis.gtag = gtag;
    render(
      <MemoryRouter initialEntries={['/character/1655455']}>
        <App />
      </MemoryRouter>,
    );
    fireEvent.click(await screen.findByRole('link', { name: 'Kills' }));

    const titles = gtag.mock.calls
      .filter((call) => call[0] === 'event' && call[1] === 'page_view')
      .map((call) => (call[2] as { page_title: string }).page_title);
    expect(titles).toEqual(['/character/:id', '/character/:id/kills']);
  });
});
