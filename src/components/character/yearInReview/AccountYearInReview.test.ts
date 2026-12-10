import { describe, expect, it } from 'vitest';
import { CHARACTERS_ON_PAGE, charactersPages } from './AccountYearInReview';
import type { AccountYearSummary } from './accountYearInReviewStats';

const summary = (count: number) =>
  ({
    active: Array.from({ length: count }, (_, i) => ({
      character: { id: String(i) },
    })),
  }) as unknown as AccountYearSummary;

describe('charactersPages', () => {
  it('lists them all facing the title page when they fit', () => {
    const pages = charactersPages(summary(CHARACTERS_ON_PAGE));

    expect(pages.map((page) => page.length)).toEqual([CHARACTERS_ON_PAGE]);
  });

  it('runs the rest on over as many pages as they need', () => {
    const count = 2 * CHARACTERS_ON_PAGE + 1;
    const pages = charactersPages(summary(count));

    expect(pages.map((page) => page.length)).toEqual([
      CHARACTERS_ON_PAGE,
      CHARACTERS_ON_PAGE,
      1,
    ]);
    expect(pages.flat().map((entry) => entry.character.id)).toEqual(
      Array.from({ length: count }, (_, i) => String(i)),
    );
  });
});
