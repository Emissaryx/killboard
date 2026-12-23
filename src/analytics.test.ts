import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  contentGroup,
  resetErrorTracking,
  resetPageViewTracking,
  setSignedIn,
  trackApiError,
  trackEvent,
  trackPageView,
  trackSearch,
} from './analytics';

const gtag = vi.fn();

beforeEach(() => {
  globalThis.gtag = gtag;
  resetPageViewTracking();
  resetErrorTracking();
});

afterEach(() => {
  gtag.mockReset();
  globalThis.gtag = undefined;
});

describe('contentGroup', () => {
  it('names the section of a route', () => {
    expect(contentGroup('/character/:id/kills')).toBe('character');
    expect(contentGroup('/items/armor-sets')).toBe('items');
    expect(contentGroup('/zone_heatmap/:id')).toBe('zone-heatmap');
    expect(contentGroup('/')).toBe('home');
    expect(contentGroup('(not found)')).toBe('(not found)');
  });
});

describe('trackEvent', () => {
  it('does nothing without gtag', () => {
    globalThis.gtag = undefined;
    expect(() => trackEvent('search')).not.toThrow();
  });

  it('never lets a failing gtag break the page', () => {
    gtag.mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(() => trackEvent('search')).not.toThrow();
  });

  it('clips long values to the GA4 limit and drops undefined ones', () => {
    trackEvent('search', { search_term: 'x'.repeat(150), extra: undefined });
    expect(gtag).toHaveBeenCalledWith('event', 'search', {
      search_term: 'x'.repeat(100),
    });
  });
});

describe('trackPageView', () => {
  it('sends the route pattern as title and content group', () => {
    trackPageView({
      key: 'a',
      routePattern: '/character/:id/kills',
      url: 'https://killboard.example/character/5/kills',
    });
    expect(gtag).toHaveBeenCalledWith('set', {
      page_title: '/character/:id/kills',
      content_group: 'character',
    });
    expect(gtag).toHaveBeenCalledWith('event', 'page_view', {
      page_title: '/character/:id/kills',
      page_location: 'https://killboard.example/character/5/kills',
      content_group: 'character',
    });
  });

  it('sends one page view per navigation, referring to the previous page', () => {
    trackPageView({ key: 'a', routePattern: '/', url: 'https://k.example/' });
    trackPageView({ key: 'a', routePattern: '/', url: 'https://k.example/' });
    trackPageView({
      key: 'b',
      routePattern: '/kills',
      url: 'https://k.example/kills',
    });

    const pageViews = gtag.mock.calls.filter((call) => call[1] === 'page_view');
    expect(pageViews).toHaveLength(2);
    expect(pageViews[1][2]).toMatchObject({
      page_referrer: 'https://k.example/',
    });
  });
});

describe('trackApiError', () => {
  it('reports each failure once as an exception', () => {
    const failure = {
      operationName: 'GetKills',
      kind: 'network',
      message: 'Failed to fetch',
    } as const;
    trackApiError(failure);
    trackApiError(failure);

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith('event', 'exception', {
      description: 'GetKills: Failed to fetch',
      fatal: false,
      error_operation: 'GetKills',
      error_kind: 'network',
    });
  });
});

describe('named events', () => {
  it('sends searches with their scope', () => {
    trackSearch('Grimbold', 'players');
    expect(gtag).toHaveBeenCalledWith('event', 'search', {
      search_term: 'Grimbold',
      search_scope: 'players',
    });
  });

  it('sets the signed-in user property', () => {
    setSignedIn(true);
    expect(gtag).toHaveBeenCalledWith('set', 'user_properties', {
      signed_in: 'yes',
    });
  });
});
