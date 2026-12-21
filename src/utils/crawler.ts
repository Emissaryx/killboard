// Matches the user agents of search and AI crawlers, which name themselves
// with words like "bot", "spider" or "crawler" (ExaSearchBot, Reflectionbot,
// Baiduspider-render, meta-externalagent and so on). Headless browsers such
// as the project's own Playwright checks do not match.
const CRAWLER_PATTERN =
  /bot\b|bot\/|spider|crawl|slurp|externalagent|facebookexternalhit|bingpreview|lighthouse/i;

/** Whether a user agent belongs to a crawler rather than a person's browser. */
export const isCrawler = (
  userAgent: string = globalThis.navigator?.userAgent ?? '',
): boolean => CRAWLER_PATTERN.test(userAgent);
