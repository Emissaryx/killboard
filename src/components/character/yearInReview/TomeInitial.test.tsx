import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InitialParagraph, initialSrc } from './TomeInitial';

describe('initialSrc', () => {
  it("finds the game's woodcut initial for a letter", () => {
    expect(initialSrc('I')).toBe('/images/tome/initials/20073.png');
    expect(initialSrc('o')).toBe('/images/tome/initials/20079.png');
    expect(initialSrc('É')).toBe('/images/tome/initials/20144.png');
  });

  it('has none for a digit or a quote', () => {
    expect(initialSrc('2')).toBeNull();
    expect(initialSrc('"')).toBeNull();
  });
});

describe('InitialParagraph', () => {
  it('draws the first letter and still reads the whole text', () => {
    const { container } = render(
      <InitialParagraph>Of all those battles</InitialParagraph>,
    );
    const paragraph = container.querySelector('p');
    expect(paragraph?.querySelector('img')?.getAttribute('src')).toBe(
      '/images/tome/initials/20079.png',
    );
    expect(paragraph?.textContent).toBe('Of all those battles');
  });

  it('keeps plain text when there is no initial for it', () => {
    const { container } = render(
      <InitialParagraph>2026 began</InitialParagraph>,
    );
    expect(container.querySelector('img')).toBeNull();
    expect(container.textContent).toBe('2026 began');
  });
});
