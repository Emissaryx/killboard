import { domToBlob } from 'modern-screenshot';

/** The book's width in the picture: its widest on the site, two pages. */
export const SHARE_WIDTH = 1240;
/** The room around the book, and under it for the caption. */
const SHARE_MARGIN = 24;

/** What only works on the page itself, left out of the picture. */
const INTERACTIVE = ['.tome-flip', '.tome-turn', '.tome-back'];

/**
 * A copy of the book open at its current spread, laid out at full desktop
 * width whatever the screen (so a phone's one page shows with the one
 * facing it), without its page turns, and captioned.
 */
export const shareableSpread = (
  tome: HTMLElement,
  caption: string,
): HTMLElement => {
  const frame = document.createElement('div');
  frame.className = 'tome-share-frame';
  frame.style.width = `${SHARE_WIDTH + 2 * SHARE_MARGIN}px`;
  frame.style.padding = `${SHARE_MARGIN}px`;

  const book = tome.cloneNode(true) as HTMLElement;
  book.classList.add('is-share');
  book.classList.remove('is-on-right');
  for (const selector of INTERACTIVE) {
    for (const element of book.querySelectorAll(selector)) element.remove();
  }
  frame.append(book);

  const line = document.createElement('p');
  line.className = 'tome-share-caption';
  line.textContent = caption;
  frame.append(line);
  return frame;
};

const PSEUDOS = ['::before', '::after'] as const;
const CSS_URL = /url\("?([^")]+)"?\)/g;
const SHARE_IMAGE = 'data-share-image';

const asDataUrl = async (url: string): Promise<string> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(reader.result as string));
    reader.addEventListener('error', () => reject(reader.error));
    reader.readAsDataURL(blob);
  });
};

/**
 * Pictures drawn by `::before` and `::after`, such as a zone's loading screen
 * or the diamonds under a heading, which the capture would leave out: a style
 * sheet that gives each its picture inline.
 */
const inlinePseudoImages = async (
  frame: HTMLElement,
): Promise<HTMLStyleElement> => {
  const fetched = new Map<string, Promise<string>>();
  const fetchOnce = (url: string) => {
    let data = fetched.get(url);
    if (!data) {
      data = asDataUrl(url);
      fetched.set(url, data);
    }
    return data;
  };

  const rules: Promise<string>[] = [];
  let count = 0;
  for (const element of [frame, ...frame.querySelectorAll<HTMLElement>('*')]) {
    for (const pseudo of PSEUDOS) {
      const image = getComputedStyle(element, pseudo).backgroundImage;
      const urls = [...image.matchAll(CSS_URL)].map((match) => match[1]);
      if (urls.length === 0) continue;
      if (!element.hasAttribute(SHARE_IMAGE)) {
        element.setAttribute(SHARE_IMAGE, String(count++));
      }
      const id = element.getAttribute(SHARE_IMAGE);
      rules.push(
        Promise.all(urls.map(fetchOnce)).then((data) => {
          let index = 0;
          const inlined = image.replace(
            CSS_URL,
            () => `url("${data[index++]}")`,
          );
          return `[${SHARE_IMAGE}="${id}"]${pseudo} { background-image: ${inlined} !important; }`;
        }),
      );
    }
  }

  const style = document.createElement('style');
  const written = await Promise.all(rules);
  style.textContent = written.join('\n');
  document.head.append(style);
  return style;
};

/** The open spread as a PNG, ready to paste into Discord. */
export const spreadImage = async (
  tome: HTMLElement,
  caption: string,
): Promise<Blob> => {
  const frame = shareableSpread(tome, caption);
  // Laid out in the page, where the book's styles apply, but out of sight.
  const stage = document.createElement('div');
  stage.className = 'tome-share-stage';
  stage.append(frame);
  document.body.append(stage);
  let inlined: HTMLStyleElement | undefined;
  try {
    const [style] = await Promise.all([
      inlinePseudoImages(frame),
      ...[...frame.querySelectorAll('img')].map((image) =>
        image.decode().catch(() => undefined),
      ),
    ]);
    inlined = style;
    return await domToBlob(frame, { type: 'image/png', scale: 1 });
  } finally {
    inlined?.remove();
    stage.remove();
  }
};
