// Google Analytics 4 events. gtag.js is loaded from index.html with automatic
// page views turned off; this module sends them itself so each carries the
// route it matched. Every call is a no-op where gtag is missing (tests, ad
// blockers).

declare global {
  var gtag: ((...args: unknown[]) => void) | undefined;
}

// GA4 drops event parameter values past 100 characters.
const MAX_VALUE_LENGTH = 100;

type Params = Record<string, string | number | boolean | undefined>;

const send = (...args: unknown[]): void => {
  if (typeof globalThis.gtag !== 'function') {
    return;
  }
  try {
    globalThis.gtag(...args);
  } catch {
    // Analytics must never break the page.
  }
};

const clip = (value: string): string => value.slice(0, MAX_VALUE_LENGTH);

/** Sends a GA4 event. Prefer the named helpers below for recommended events. */
export const trackEvent = (name: string, params: Params = {}): void => {
  const clipped: Params = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      clipped[key] = typeof value === 'string' ? clip(value) : value;
    }
  }
  send('event', name, clipped);
};

/**
 * The section a route belongs to, sent as GA4's built-in content group:
 * `/character/:id/kills` → `character`, `/` → `home`.
 */
export const contentGroup = (routePattern: string): string => {
  const first = routePattern.split('/').find(Boolean);
  if (first == null || first.startsWith(':')) {
    return 'home';
  }
  return first.replaceAll('_', '-');
};

let lastPageKey: string | null = null;
let lastPageUrl: string | null = null;

/**
 * Sends a page view for an in-app navigation. `routePattern` is the matched
 * route (e.g. `/character/:id/kills`) and goes out as the page title, so the
 * standard Pages report groups every character, guild or item page together
 * instead of listing one row per id. Later events on the page inherit the
 * title and content group.
 */
export const trackPageView = ({
  key,
  routePattern,
  url = globalThis.location?.href,
}: {
  /** The router location key: repeated calls for one navigation are dropped. */
  key: string;
  routePattern: string;
  url?: string;
}): void => {
  if (key === lastPageKey) {
    return;
  }
  lastPageKey = key;
  const pageTitle = routePattern;
  const group = contentGroup(routePattern);
  send('set', { page_title: pageTitle, content_group: group });
  trackEvent('page_view', {
    page_title: pageTitle,
    page_location: url,
    // GA otherwise reports the external referrer on every in-app page.
    page_referrer: lastPageUrl ?? undefined,
    content_group: group,
  });
  lastPageUrl = url ?? null;
};

/** For tests: forgets the last page view. */
export const resetPageViewTracking = (): void => {
  lastPageKey = null;
  lastPageUrl = null;
};

export const trackSearch = (searchTerm: string, scope: string): void =>
  trackEvent('search', { search_term: searchTerm, search_scope: scope });

export const trackLogin = (): void =>
  trackEvent('login', { method: 'waraccounts' });

export const trackLogout = (): void => trackEvent('logout');

/** Whether the visitor is signed in, as a user property. */
export const setSignedIn = (signedIn: boolean): void =>
  send('set', 'user_properties', { signed_in: signedIn ? 'yes' : 'no' });

export type ShareMethod = 'clipboard' | 'share_sheet' | 'download';

export const trackShare = (
  method: ShareMethod,
  contentType: string,
  itemId?: string,
): void =>
  trackEvent('share', {
    method,
    content_type: contentType,
    item_id: itemId,
  });

export const trackFilterReset = (): void => trackEvent('filter_reset');

const reportedErrors = new Set<string>();

/**
 * Reports a failed API request once per operation and message per page
 * load, as GA4's `exception` event.
 */
export const trackApiError = ({
  operationName,
  kind,
  message,
}: {
  operationName: string;
  kind: 'graphql' | 'network';
  message: string;
}): void => {
  const id = `${operationName}\n${kind}\n${message}`;
  if (reportedErrors.has(id)) {
    return;
  }
  reportedErrors.add(id);
  trackEvent('exception', {
    description: `${operationName}: ${message}`,
    fatal: false,
    error_operation: operationName,
    error_kind: kind,
  });
};

/** For tests: forgets which errors were reported. */
export const resetErrorTracking = (): void => reportedErrors.clear();
