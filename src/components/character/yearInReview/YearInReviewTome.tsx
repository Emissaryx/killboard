import {
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useSearchParams } from 'react-router';
import type { Career } from '@/__generated__/graphql';
import { careerIcon } from '@/utils';
import './YearInReviewTome.scss';

/** One page of the book: a single stat. */
/** A picture of an open book drawn in place of the tome's own pages. */
export type TomeBackdrop = { src: string; caption: string };

export type TomePage = {
  id: string;
  title: string;
  content: ReactNode;
  /**
   * Goes on a spread of its own, on the left page, facing `backdrop` when
   * there is one and a blank page when not.
   */
  alone?: boolean;
  /**
   * Starts a new spread, on its left page, so a topic gets a spread to
   * itself: the page before it then faces a blank page if it has no other.
   */
  opens?: boolean;
  /** For a page alone: the picture to draw across its spread. */
  backdrop?: TomeBackdrop | null;
};

/**
 * The flags down the side of the book, named for their art: the in-game
 * tome's own, and ones made in its style (see scripts/tome_bookmarks.py).
 */
export type TomeBookmark =
  | 'achievements'
  | 'chapters'
  | 'bestiary'
  | 'events'
  | 'glyph'
  | 'group'
  | 'keep'
  | 'lore'
  | 'rewards'
  | 'skull'
  | 'swords';

/** A line of the cover's summary, drawn like the in-game title page's stats. */
export type TomeFact = { label: string; value: string };

/** A part of the book with its own bookmark, like the in-game tome's. */
export type TomeSection<Id extends string = string> = {
  id: Id;
  title: string;
  bookmark: TomeBookmark;
  pages: TomePage[];
  /**
   * A picture of an open book drawn in place of the tome's own pages for
   * the section's first spread, such as a loading screen: the first page
   * goes alone on its blank left page, and the caption says what the
   * picture on the right is. The other pages follow on the tome's own.
   */
  backdrop?: TomeBackdrop | null;
};

/**
 * Collects pages into the sections listed, keeping the sections in that
 * order and the pages in the order they're added. Sections left without a
 * page are left out of the book.
 */
export const tomeSections = <Id extends string>(
  listed: readonly Omit<TomeSection<Id>, 'pages'>[],
) => {
  const pages = new Map<Id, TomePage[]>();
  return {
    add: (
      section: Id,
      id: string,
      title: string,
      content: ReactNode,
      layout?: Pick<TomePage, 'alone' | 'opens' | 'backdrop'>,
    ) => {
      pages.set(section, [
        ...(pages.get(section) ?? []),
        { id, title, content, ...layout },
      ]);
    },
    /**
     * Holds a section's place with one page while its pages load, under
     * the section's own id and title, so `?page=` the section's id finds
     * its first page once they have.
     */
    waiting: (section: Id, content: ReactNode) => {
      const listedSection = listed.find((s) => s.id === section);
      pages.set(section, [
        { id: section, title: listedSection?.title ?? section, content },
      ]);
    },
    sections: (): TomeSection<Id>[] =>
      listed.flatMap((section) => {
        const own = pages.get(section.id);
        return own ? [{ ...section, pages: own }] : [];
      }),
  };
};

export type TomeCover = {
  /** The year on the title scroll. */
  year: number;
  /** Under the scroll, leading into the name, as the game's "Journal and
   * Compendium of". */
  kicker?: string | null;
  /** Whose chronicle it is, written under the scroll. */
  name?: string | null;
  /** A line under the diamonds, where the game starts its tally. */
  subtitle?: string | null;
  /** A tally under the diamonds, as the game's title page tallies the tome. */
  tally?: ReactNode;
  /** The career pictured under the scroll. */
  career?: Career | null;
  heading?: string;
  facts?: TomeFact[];
  /** Faces the title page in place of the heading and facts. */
  facing?: ReactNode;
  /** Anything to add under the facts, such as a link. */
  extra?: ReactNode;
};

/** The search parameter naming the open page. */
export const PAGE_PARAM = 'page';
/** The title spread's right page, which a phone turns to on its own. */
export const COVER_FACING = 'title-facing';

/** Where the sections' titles are kept. */
export const SECTIONS = 'pages:yearInReview.tome.sections';

/** Arrows turn the page unless someone is typing. */
const isTyping = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName));

const Leader = (): ReactElement => (
  <span className="tome-leader" aria-hidden="true" />
);

const TomeFacts = ({ facts }: { facts: TomeFact[] }): ReactElement => (
  <dl className="tome-facts">
    {facts.map((fact) => (
      <div key={fact.label} className="tome-line">
        <dt>{fact.label}</dt>
        <Leader />
        <dd>{fact.value}</dd>
      </div>
    ))}
  </dl>
);

/** Two facing pages, by their place in the book's run of pages. */
type Spread = {
  section: TomeSection;
  left: number;
  right: number | null;
  backdrop: TomeSection['backdrop'];
};

/**
 * A year in review laid out like the Tome of Knowledge: a title page, then
 * each section's pages two to a spread, with a bookmark for each section
 * down the side of the book. The page is kept in the address (`?page=`), so
 * it can be linked to and the browser's back button turns back. A phone
 * shows one page at a time.
 */
export const YearInReviewTome = ({
  runningHead,
  cover,
  sections,
  back,
  onOpen,
}: {
  /** The heading over the pages, such as whose year it is. */
  runningHead: string;
  cover: TomeCover;
  sections: TomeSection[];
  /** The book this one is part of, such as the account's for a character. */
  back?: { to: string; label: string };
  /**
   * Told the sections open, and the one after to be ready for the turn,
   * so their pages can load as they are reached. Told every section when
   * the address names a page not in the book yet.
   */
  onOpen?: (sectionIds: string[]) => void;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const [search] = useSearchParams();
  const navigate = useNavigate();

  const pages = sections.flatMap((section) => section.pages);
  // Each section starts on a new spread, so a lone page faces a blank one.
  const spreads: Spread[] = [];
  let first = 0;
  for (const section of sections) {
    const count = section.pages.length;
    for (let i = 0; i < count;) {
      const page = section.pages[i];
      const pictured = i === 0 && section.backdrop ? section.backdrop : null;
      if (page.alone || pictured) {
        spreads.push({
          section,
          left: first + i,
          right: null,
          backdrop: pictured ?? page.backdrop ?? null,
        });
        i += 1;
      } else {
        const next = section.pages[i + 1];
        const pairs = next != null && !next.alone && !next.opens;
        spreads.push({
          section,
          left: first + i,
          right: pairs ? first + i + 1 : null,
          backdrop: null,
        });
        i += pairs ? 2 : 1;
      }
    }
    first += count;
  }
  const requested = search.get(PAGE_PARAM);
  const pageIndex = pages.findIndex((page) => page.id === requested);
  // A section's id finds its first page, as it does while it loads.
  const sectionStart = (id: string | null): number => {
    let start = 0;
    for (const s of sections) {
      if (s.id === id) return s.pages.length > 0 ? start : -1;
      start += s.pages.length;
    }
    return -1;
  };
  const index = pageIndex === -1 ? sectionStart(requested) : pageIndex;
  const spread =
    index === -1
      ? null
      : (spreads.find((s) => s.left === index || s.right === index) ?? null);
  const section = spread?.section ?? null;
  const backdrop = spread?.backdrop ?? null;

  // Turned to like the in-game tome (TomeWindow.PlayFlipAnim): a leaf
  // turns over the book, forwards or back, and the new pages fade in after
  // it. Moving to another section turns several leaves, more slowly. The
  // game turns the book open the same way.
  // A spread is known by its section and how far into it, so the turn
  // doesn't play again when pages load in, here or before it.
  const sectionId = section?.id ?? null;
  const sectionIndex = section ? sections.indexOf(section) : -1;
  const offset = spread ? spread.left - sectionStart(sectionId) : -1;
  const at = `${sectionId}:${offset}`;
  const [turned, setTurned] = useState({
    at,
    place: [sectionIndex, offset],
    section: sectionId,
    flip: { count: 0, back: false, multi: true },
  });
  if (turned.at !== at) {
    const [wasSection, wasOffset] = turned.place;
    setTurned({
      at,
      place: [sectionIndex, offset],
      section: sectionId,
      flip: {
        count: turned.flip.count + 1,
        back:
          sectionIndex < wasSection ||
          (sectionIndex === wasSection && offset < wasOffset),
        multi: sectionId !== turned.section,
      },
    });
  }
  const { flip } = turned;

  // The open section and the next one; the first from the title page; all
  // of them for a page the book doesn't have yet.
  const opening = (() => {
    if (spread) {
      const after = sections[sectionIndex + 1];
      return after ? [spread.section.id, after.id] : [spread.section.id];
    }
    if (requested != null && requested !== COVER_FACING) {
      return sections.map((s) => s.id);
    }
    return sections.length > 0 ? [sections[0].id] : [];
  })().join(',');
  useEffect(() => {
    if (onOpen && opening) onOpen(opening.split(','));
  }, [onOpen, opening]);

  // The pictures of those sections, fetched ahead: a loading screen is a
  // large picture, which fetched only once its spread opened came in well
  // after the page had turned.
  const readying = opening.split(',');
  const pictures = [
    ...new Set(
      spreads
        .filter((s) => readying.includes(s.section.id) && s.backdrop)
        .map((s) => s.backdrop?.src ?? ''),
    ),
  ].join(',');
  const fetched = useRef(new Map<string, HTMLImageElement>());
  useEffect(() => {
    if (!pictures) return;
    for (const src of pictures.split(',')) {
      if (fetched.current.has(src)) continue;
      const image = new Image();
      image.src = src;
      fetched.current.set(src, image);
    }
  }, [pictures]);

  const hrefFor = (id: string | null): string => {
    const next = new URLSearchParams(search);
    if (id == null) next.delete(PAGE_PARAM);
    else next.set(PAGE_PARAM, id);
    const query = next.toString();
    return query ? `?${query}` : '?';
  };
  const pageHref = (target: number): string =>
    hrefFor(target < 0 ? null : pages[target].id);
  // The spread before and after; a phone also turns between its two pages.
  const last = spread ? (spread.right ?? spread.left) : -1;
  const previous = spread ? pageHref(spread.left - 1) : null;
  const next = last + 1 < pages.length ? pageHref(last + 1) : null;
  const toRight = !spread
    ? hrefFor(COVER_FACING)
    : spread.right != null
      ? pageHref(spread.right)
      : next;
  const toLeft = spread ? pageHref(spread.left) : hrefFor(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (isTyping(event.target)) return;
      const to =
        event.key === 'ArrowLeft'
          ? previous
          : event.key === 'ArrowRight'
            ? next
            : null;
      if (to == null) return;
      event.preventDefault();
      void navigate(to);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, next, previous]);

  const turn = (
    direction: 'previous' | 'next',
    to: string | null,
    phoneOnly = false,
  ) => {
    const className = `tome-turn is-${direction}${phoneOnly ? ' is-phone' : ''}`;
    return to == null ? (
      <span className={`${className} is-empty`} />
    ) : (
      <Link
        className={className}
        to={to}
        aria-label={t(`pages:yearInReview.tome.${direction}`)}
      />
    );
  };

  const statPage = (i: number | null) =>
    i == null ? null : (
      <div className="tome-stat-page" key={pages[i].id}>
        {pages[i].content}
      </div>
    );

  // Lettered on the scroll like the in-game "the TOME of KNOWLEDGE", with
  // the small words tucked in beside the large ones.
  const titlePage = (
    <div className="tome-title-page">
      <div className="tome-title-scroll">
        <img src="/images/tome/title.webp" alt="" />
        <h2 className="tome-title-text">
          <span className="is-sr-only">
            {t('pages:yearInReview.tome.title', { year: cover.year })}
          </span>
          <span className="tome-title-lettering" aria-hidden="true">
            <span className="tome-title-line">
              <small className="is-the">
                {t('pages:yearInReview.tome.titleThe')}
              </small>
              {t('pages:yearInReview.tome.titleMain')}
              <small className="is-of">
                {t('pages:yearInReview.tome.titleOf')}
              </small>
            </span>
            <span className="tome-title-line">
              {t('pages:yearInReview.tome.titleEnd', { year: cover.year })}
            </span>
          </span>
        </h2>
      </div>
      {cover.kicker && <p className="tome-kicker">{cover.kicker}</p>}
      {cover.name && (
        <p className="tome-name">
          {cover.career && (
            <img
              className="tome-title-career"
              src={careerIcon(cover.career)}
              alt=""
              width={32}
              height={32}
            />
          )}
          {cover.name}
        </p>
      )}
      <img className="tome-diamonds" src="/images/tome/diamonds.png" alt="" />
      {cover.subtitle && <p className="tome-subtitle">{cover.subtitle}</p>}
      {cover.tally && (
        <div className="tome-stat-page tome-title-tally">{cover.tally}</div>
      )}
    </div>
  );

  const summaryPage = cover.facing ? (
    <div className="tome-stat-page">{cover.facing}</div>
  ) : (
    <>
      {cover.heading && <h2 className="tome-heading">{cover.heading}</h2>}
      <img className="tome-diamonds" src="/images/tome/diamonds.png" alt="" />
      {cover.facts && <TomeFacts facts={cover.facts} />}
      {cover.extra && <p className="tome-extra">{cover.extra}</p>}
    </>
  );

  const isCover = spread == null;
  const onRight = isCover ? requested === COVER_FACING : index === spread.right;
  // Where the game numbers its pages, it shows the section's emblem: on a
  // loading screen's spread, under the left page's text only.
  const emblem = section && (
    <img
      className="tome-emblem"
      src={`/images/tome/emblem-${section.bookmark}.png`}
      alt=""
    />
  );
  const rightTitle = !spread
    ? runningHead
    : spread.right != null
      ? pages[spread.right].title
      : '';
  const pageStyle = backdrop
    ? ({ '--tome-backdrop': `url(${backdrop.src})` } as CSSProperties)
    : undefined;

  return (
    <div
      className={`tome${isCover ? ' is-cover' : ''}${onRight ? ' is-on-right' : ''}`}
    >
      <nav
        className="tome-bookmarks"
        aria-label={t('pages:yearInReview.tome.bookmarks')}
      >
        <Link
          className="tome-bookmark is-home"
          to={hrefFor(null)}
          title={t('pages:yearInReview.tome.home')}
          aria-label={t('pages:yearInReview.tome.home')}
          aria-current={isCover ? 'page' : undefined}
        />
        {sections.map((entry) => (
          <Link
            key={entry.id}
            className={`tome-bookmark is-${entry.bookmark}`}
            to={hrefFor(entry.pages[0].id)}
            title={entry.title}
            aria-label={entry.title}
            aria-current={entry.id === section?.id ? 'true' : undefined}
          />
        ))}
      </nav>

      <div
        className={`tome-spread${backdrop ? ' has-backdrop' : ''}${flip.multi ? ' is-multi' : ''}`}
        aria-live="polite"
      >
        <span
          key={flip.count}
          className={`tome-flip${flip.back ? ' is-back' : ''}`}
          aria-hidden="true"
        />
        <section
          className="tome-page is-left"
          style={pageStyle}
          key={`left-${flip.count}`}
        >
          {back && (
            <Link
              className="tome-back"
              to={back.to}
              title={back.label}
              aria-label={back.label}
            />
          )}
          <p className="tome-running-head">
            {section ? section.title : runningHead}
          </p>
          <div className="tome-page-body">
            {spread ? statPage(spread.left) : titlePage}
          </div>
          <div className="tome-page-foot">
            {turn('previous', previous)}
            {emblem}
            {/* On a phone only one page shows, so it turns both ways. */}
            {turn('next', toRight, true)}
          </div>
        </section>

        <section
          className="tome-page is-right"
          style={pageStyle}
          key={`right-${flip.count}`}
        >
          <p className="tome-running-head">
            <span>{rightTitle}</span>
          </p>
          <div className="tome-page-body">
            {spread ? statPage(spread.right) : summaryPage}
            {/* Its picture has no room for a heading. */}
            {backdrop && <p className="is-sr-only">{backdrop.caption}</p>}
          </div>
          <div className="tome-page-foot">
            {turn('previous', toLeft, true)}
            {spread?.right != null && !backdrop && emblem}
            {turn('next', next)}
          </div>
        </section>
      </div>
    </div>
  );
};
