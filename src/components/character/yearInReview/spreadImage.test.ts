import { describe, expect, it } from 'vitest';
import { SHARE_WIDTH, shareableSpread } from './spreadImage';

const tome = (): HTMLElement => {
  const element = document.createElement('div');
  element.className = 'tome is-on-right';
  element.innerHTML = `
    <nav class="tome-bookmarks"><a class="tome-bookmark"></a></nav>
    <div class="tome-spread">
      <span class="tome-flip"></span>
      <section class="tome-page is-left">
        <a class="tome-back"></a>
        <div class="tome-page-body">Scenarios</div>
        <div class="tome-page-foot"><a class="tome-turn"></a></div>
      </section>
      <section class="tome-page is-right">
        <div class="tome-page-body">Companions</div>
        <div class="tome-page-foot"><a class="tome-turn"></a></div>
      </section>
    </div>`;
  return element;
};

describe('shareableSpread', () => {
  it('copies the open spread, both pages, without its page turns', () => {
    const original = tome();
    const frame = shareableSpread(original, 'Your 2026 in Review');

    const book = frame.querySelector('.tome');
    expect(book).not.toBe(original);
    expect(book?.classList.contains('is-share')).toBe(true);
    expect(book?.classList.contains('is-on-right')).toBe(false);
    expect(frame.querySelectorAll('.tome-page')).toHaveLength(2);
    expect(frame.querySelectorAll('.tome-bookmark')).toHaveLength(1);
    expect(
      frame.querySelectorAll('.tome-flip, .tome-turn, .tome-back'),
    ).toHaveLength(0);
  });

  it('leaves the book on the page as it was', () => {
    const original = tome();
    shareableSpread(original, 'Your 2026 in Review');

    expect(original.classList.contains('is-on-right')).toBe(true);
    expect(original.querySelectorAll('.tome-turn')).toHaveLength(2);
  });

  it('captions the book, at full width', () => {
    const frame = shareableSpread(tome(), 'Falinsiel: 2026 in Review');

    expect(frame.querySelector('.tome-share-caption')?.textContent).toBe(
      'Falinsiel: 2026 in Review',
    );
    expect(Number.parseInt(frame.style.width, 10)).toBeGreaterThan(SHARE_WIDTH);
  });
});
