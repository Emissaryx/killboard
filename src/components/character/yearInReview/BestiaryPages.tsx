import type { ReactElement, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { Career } from '@/__generated__/graphql';
import { careerIcon } from '@/utils';
import { type BestiaryEntry, careerBestiary } from './careerBestiary';
import { formatNumber } from './yearInReviewFormat';
import type { Ranked } from './yearInReviewStats';

/**
 * About how much lore fits under the portrait, in characters, by how many
 * lines the name takes. Measured against every career's entry.
 */
export const loreRoom = (name: string): number =>
  name.length >= 20 ? 325 : 380;

/** A new paragraph takes about this much room, for its spacing. */
const PARAGRAPH_BREAK = 45;

/**
 * Splits lore between the two pages as the game flows it on from under the
 * portrait: word by word, as much as fits, and the rest on the facing page,
 * carrying on mid-sentence.
 */
export const splitLore = (
  paragraphs: readonly string[],
  room: number,
): [string[], string[]] => {
  const left: string[] = [];
  const right: string[] = [];
  let used = 0;
  for (const paragraph of paragraphs) {
    if (right.length > 0) {
      right.push(paragraph);
      continue;
    }
    const words = paragraph.split(' ');
    let fits = 0;
    let length = used === 0 ? 0 : used + PARAGRAPH_BREAK;
    while (fits < words.length && length + words[fits].length <= room) {
      length += words[fits].length + 1;
      fits += 1;
    }
    if (fits > 0) left.push(words.slice(0, fits).join(' '));
    if (fits < words.length) right.push(words.slice(fits).join(' '));
    used = length;
  }
  return [left, right];
};

/**
 * About how much lore fits over the next most hunted careers on the facing
 * page, in characters; more pushes them onto a page of their own.
 */
const FACING_ROOM = 680;

const loreLength = (paragraphs: readonly string[]): number =>
  paragraphs.reduce((sum, paragraph) => sum + paragraph.length, 0) +
  Math.max(0, paragraphs.length - 1) * PARAGRAPH_BREAK;

export type Bestiary = {
  top: Ranked<Career>;
  species: BestiaryEntry;
  /** The lore that fits under the portrait. */
  under: string[];
  /** The rest of the lore, for the facing page. */
  after: string[];
  /** The next most hunted careers, listed where the game lists its tasks. */
  others: Ranked<Career>[];
};

/** The most hunted career's bestiary entry, if any career was hunted. */
export const bestiaryOf = (
  careers: readonly Ranked<Career>[],
): Bestiary | null => {
  const [top, ...rest] = careers;
  if (!top) return null;
  const species = careerBestiary[top.item];
  const [under, after] = splitLore(species.lore, loreRoom(species.name));
  return { top, species, under, after, others: rest.slice(0, 3) };
};

/**
 * Which bestiary entry this is: the career the characters killed most, or
 * the one that killed them most.
 */
export type BestiaryKind = 'hunted' | 'nemesis';

const Lore = ({ paragraphs }: { paragraphs: string[] }): ReactElement => (
  <>
    {paragraphs.map((paragraph) => (
      <p className="tome-bestiary-lore" key={paragraph}>
        {paragraph}
      </p>
    ))}
  </>
);

/**
 * A career laid out as the Tome of Knowledge's bestiary lays out a species:
 * its name, kills, portrait and lore.
 */
const BestiaryEntryPage = ({
  bestiary: { top, species, under },
  kind,
}: {
  bestiary: Bestiary;
  kind: BestiaryKind;
}): ReactElement => {
  const { t } = useTranslation(['pages', 'enums']);
  const key = `pages:yearInReview.bestiary.${kind}`;
  return (
    <article className="tome-bestiary">
      <p className="tome-bestiary-kicker">{t(`${key}.heading`)}</p>
      <h3 className="tome-bestiary-name">{species.name}</h3>
      <p className="tome-bestiary-kills">
        {t(`${key}.count`, { value: formatNumber(top.count) })}
      </p>
      <img
        className="tome-bestiary-portrait"
        src={species.image}
        alt={t(`enums:career.${top.item}`)}
        width={256}
        height={256}
      />
      <Lore paragraphs={under} />
    </article>
  );
};

/** The next careers, laid out like the bestiary's tasks. */
const AlsoHunted = ({
  others,
  kind,
}: {
  others: Ranked<Career>[];
  kind: BestiaryKind;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const key = `pages:yearInReview.bestiary.${kind}`;
  return (
    <>
      <img className="tome-diamonds" src="/images/tome/diamonds.png" alt="" />
      <table className="year-in-review-table tome-bestiary-tasks">
        <thead>
          <tr>
            <th>{t(`${key}.also`)}</th>
            <th className="has-text-right">{t(`${key}.countColumn`)}</th>
          </tr>
        </thead>
        <tbody>
          {others.map((career) => (
            <tr key={career.item}>
              <td>
                <span className="tome-bestiary-career">
                  <img
                    src={careerIcon(career.item)}
                    alt=""
                    width={32}
                    height={32}
                  />
                  {careerBestiary[career.item].name}
                </span>
              </td>
              <td className="has-text-right">{formatNumber(career.count)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

/**
 * The bestiary's pages for a career: the entry, then the rest of its lore
 * and the next careers on the facing page. Those go on a page of their own
 * when the lore leaves no room for them, as the game runs an entry on over
 * as many pages as it needs. The pages' ids start with the kind.
 */
export const bestiaryPages = (
  bestiary: Bestiary,
  title: string,
  kind: BestiaryKind = 'hunted',
): { id: string; title: string; content: ReactNode }[] => {
  const { after, others, species } = bestiary;
  const together = loreLength(after) <= FACING_ROOM;
  const pages: { id: string; title: string; content: ReactNode }[] = [
    {
      id: kind,
      title,
      content: <BestiaryEntryPage bestiary={bestiary} kind={kind} />,
    },
  ];
  if (after.length > 0 || (together && others.length > 0)) {
    pages.push({
      id: `${kind}-lore`,
      title: species.name,
      content: (
        <div className="tome-bestiary">
          <Lore paragraphs={after} />
          {together && others.length > 0 && (
            <AlsoHunted others={others} kind={kind} />
          )}
        </div>
      ),
    });
  }
  if (!together && others.length > 0) {
    pages.push({
      id: `${kind}-more`,
      title: species.name,
      content: (
        <div className="tome-bestiary">
          <AlsoHunted others={others} kind={kind} />
        </div>
      ),
    });
  }
  return pages;
};
