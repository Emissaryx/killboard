import { type ReactElement, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { careerIcon } from '@/utils';
import { bestiaryOf, bestiaryPages } from './BestiaryPages';
import { CitySiegesPage } from './CitySiegesPage';
import { liveEventsPages } from './LiveEventsPages';
import { warStoryPages } from './WarStoryPages';
import { DeedList, DeedsPage, deedPageId } from './DeedsPages';
import {
  type AccountCharacter,
  type AccountDeed,
  type AccountYearSummary,
  accountDeeds,
  characterBattles,
  deedRanking,
  uncountedDeeds,
} from './accountYearInReviewStats';
import {
  BattleSplitCard,
  BattlefieldsCard,
  CharacterRanking,
  DungeonCard,
  HoursCard,
  MonthsCard,
  ScenariosCard,
  SectionLoading,
  WarTally,
  YearInReviewCard,
  battlefieldBackdrop,
  dungeonBackdrop,
  formatNumber,
  scenarioBackdrop,
} from './CharacterYearInReview';
import {
  type AccountYearInReview as AccountYearInReviewData,
  type AccountYearPart,
  useAccountYearInReview,
} from './useAccountYearInReview';
import { type YearInReviewProgress, useOpenSections } from './useLazyParts';
import { addBattleTotals, peakIndex } from './yearInReviewStats';
import {
  SECTIONS,
  type TomeSection,
  YearInReviewTome,
  tomeSections,
} from './YearInReviewTome';
import { playerName } from './playerName';
import './CharacterYearInReview.scss';

/** Where the account's review lives. */
export const ACCOUNT_PATH = '/profile/year-in-review';

/**
 * Where one character's own review lives: by its place on the account
 * (counted from 1), so the address doesn't name the character.
 */
export const characterReviewPath = (position: number): string =>
  `${ACCOUNT_PATH}/${position}`;

/** Where each of the account's characters' own review lives. */
type ReviewPaths = ReadonlyMap<string, string>;

const CharacterName = ({
  character,
  paths,
}: {
  character: AccountCharacter;
  paths: ReviewPaths;
}): ReactElement => (
  <span className="year-in-review-character-name">
    <img
      className="year-in-review-career"
      src={careerIcon(character.career)}
      alt=""
      width={24}
      height={24}
    />
    {paths.has(character.id) ? (
      <Link to={paths.get(character.id) ?? ''}>
        {playerName(character.name)}
      </Link>
    ) : (
      playerName(character.name)
    )}
  </span>
);

/** Characters on a page, with the note on those who didn't fight. */
export const CHARACTERS_ON_PAGE = 15;

/**
 * The account's characters, busiest first, each opening their own book:
 * the first facing the title page, the rest on as many pages as they need,
 * and those who didn't fight counted under the last.
 */
export const charactersPages = (
  summary: AccountYearSummary,
): AccountYearSummary['active'][] => {
  const pages = [summary.active.slice(0, CHARACTERS_ON_PAGE)];
  for (
    let first = CHARACTERS_ON_PAGE;
    first < summary.active.length;
    first += CHARACTERS_ON_PAGE
  ) {
    pages.push(summary.active.slice(first, first + CHARACTERS_ON_PAGE));
  }
  return pages;
};

const CharactersTable = ({
  characters,
  idle,
  year,
  paths,
}: {
  characters: AccountYearSummary['active'];
  /** Characters who didn't fight, counted under the table when given. */
  idle: number | null;
  year: number;
  paths: ReviewPaths;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const key = 'pages:yearInReview.account';

  return (
    <div className="tome-characters">
      <table className="table is-fullwidth is-narrow year-in-review-table">
        <thead>
          <tr>
            <th>{t(`${key}.character`)}</th>
            <th className="has-text-right">
              {t('pages:yearInReview.skirmishes')}
            </th>
            <th className="has-text-right">{t(`${key}.kills`)}</th>
            <th className="has-text-right">{t('pages:yearInReview.deaths')}</th>
          </tr>
        </thead>
        <tbody>
          {characters.map((entry) => {
            const battles = characterBattles(entry);
            return (
              <tr key={entry.character.id}>
                <td>
                  <CharacterName character={entry.character} paths={paths} />
                </td>
                <td className="has-text-right">
                  {battles == null ? '–' : formatNumber(battles)}
                </td>
                <td className="has-text-right">{formatNumber(entry.kills)}</td>
                <td className="has-text-right">{formatNumber(entry.deaths)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {idle != null && idle > 0 && (
        <p className="year-in-review-note">
          {t(`${key}.idle`, { count: idle, year })}
        </p>
      )}
    </div>
  );
};

/** The characters by the chosen deed, numbered as the Rewards page lists. */
const DeedRanksPage = ({
  summary,
  deed,
  paths,
}: {
  summary: AccountYearSummary;
  deed: AccountDeed;
  paths: ReviewPaths;
}): ReactElement => {
  const { t, i18n } = useTranslation(['pages']);
  const uncounted = uncountedDeeds(summary.active);
  return (
    <>
      <DeedList
        rows={deedRanking(summary.active, deed).map(({ year, value }) => ({
          key: year.character.id,
          name: <CharacterName character={year.character} paths={paths} />,
          value,
        }))}
        deed={deed}
        empty={t('pages:yearInReview.account.deeds.none')}
      />
      {uncounted.length > 0 && (
        <p className="year-in-review-note">
          {t('pages:yearInReview.account.deeds.uncounted', {
            names: new Intl.ListFormat(i18n.language, {
              type: 'conjunction',
            }).format(uncounted.map((year) => playerName(year.character.name))),
          })}
        </p>
      )}
    </>
  );
};

type Section =
  | 'warStory'
  | 'hours'
  | 'deeds'
  | 'campaign'
  | 'foes'
  | 'scenarios'
  | 'dungeons'
  | 'characters'
  | 'liveEvents';

/** What each of the account's sections is drawn from, past the first part. */
const sectionNeeds: Record<Section, AccountYearPart[]> = {
  warStory: ['warStory', 'server'],
  hours: ['months'],
  deeds: ['scenarios'],
  campaign: ['sieges'],
  foes: ['foes'],
  scenarios: ['scenarios'],
  dungeons: ['dungeons'],
  characters: [],
  liveEvents: ['liveEvents'],
};
const needs = (section: string): AccountYearPart[] =>
  sectionNeeds[section as Section] ?? [];

const AccountYearInReviewReport = ({
  data,
  name,
  year,
  paths,
  settled,
  failed,
  progress,
  request,
}: {
  data: AccountYearInReviewData;
  name: string | null;
  year: number;
  paths: ReviewPaths;
  settled: (part: AccountYearPart) => boolean;
  failed: Partial<Record<AccountYearPart, Error>>;
  progress: YearInReviewProgress;
  request: (parts: readonly AccountYearPart[]) => void;
}): ReactElement => {
  const { t } = useTranslation(['pages', 'enums']);
  const key = 'pages:yearInReview.account';
  const onOpen = useOpenSections(needs, request);
  const ready = (section: Section) => needs(section).every(settled);

  if (data.active.length === 0) {
    return (
      <WarhammerPanel className="year-in-review-quiet">
        <p>{t(`${key}.quietYear`, { year })}</p>
      </WarhammerPanel>
    );
  }

  const months = data.monthlyBattles;

  const listed: Omit<TomeSection<Section>, 'pages'>[] = [
    // The characters past those facing the title page, straight after it.
    {
      id: 'characters',
      bookmark: 'group',
      title: t(`${SECTIONS}.characters`),
    },
    {
      id: 'warStory',
      bookmark: 'chapters',
      title: t(`${SECTIONS}.warStory`),
    },
    { id: 'hours', bookmark: 'lore', title: t(`${SECTIONS}.hours`) },
    { id: 'deeds', bookmark: 'achievements', title: t(`${SECTIONS}.deeds`) },
    {
      id: 'campaign',
      bookmark: 'keep',
      title: t(`${SECTIONS}.campaign`),
      backdrop: battlefieldBackdrop(data.battlefields, data.zoneNames),
    },
    { id: 'foes', bookmark: 'bestiary', title: t(`${SECTIONS}.foes`) },
    {
      id: 'scenarios',
      bookmark: 'glyph',
      title: t(`${SECTIONS}.scenarios`),
      // The most played scenario's loading screen.
      backdrop: scenarioBackdrop(data.scenarioStats?.favourite[0]?.item),
    },
    {
      id: 'dungeons',
      bookmark: 'skull',
      title: t(`${SECTIONS}.dungeons`),
      // The most run dungeon's loading screen.
      backdrop: dungeonBackdrop(data.dungeons?.favourite[0]?.item),
    },
    // Last, behind the game's own live event plaque.
    {
      id: 'liveEvents',
      bookmark: 'events',
      title: t(`${SECTIONS}.liveEvents`),
    },
  ];
  const book = tomeSections(listed);
  // A section's pages go in once what they are drawn from has loaded.
  const add: typeof book.add = (section, ...page) => {
    if (ready(section)) book.add(section, ...page);
  };

  // The year's firsts: first blood, kill or death, then the other, then the
  // first scenario.
  for (const page of data.warStory
    ? warStoryPages(
        data.warStory,
        { account: true, year, server: data.server },
        t,
      )
    : []) {
    add('warStory', page.id, page.title, page.content, page);
  }

  // The year over all the characters, tallied on the title page.
  const warTally = (
    <WarTally
      skirmishes={data.battles}
      caption={t(`${key}.battlesCaption`, { count: data.active.length })}
      kills={data.kills}
      deaths={data.deaths}
      soloKills={data.soloKills}
    />
  );
  // The characters facing the title page, and any more after it.
  const [coverCharacters = [], ...moreCharacters] = charactersPages(data);
  const idleOn = (last: boolean) => (last ? data.idle : null);
  moreCharacters.forEach((characters, i) => {
    add(
      'characters',
      i === 0 ? 'characters' : `characters-${i + 1}`,
      t(`${key}.characters`),
      <CharactersTable
        characters={characters}
        idle={idleOn(i === moreCharacters.length - 1)}
        year={year}
        paths={paths}
      />,
    );
  });

  // A spread for each deed, the characters ranked by it facing it.
  if (data.battle) {
    const totals = addBattleTotals(data.battle.rvr, data.battle.scenarios);
    for (const deed of accountDeeds) {
      add(
        'deeds',
        deedPageId[deed],
        t(`${SECTIONS}.deeds`),
        <DeedsPage
          totals={totals}
          split={data.battle}
          sides={data.scenarioSides}
          deed={deed}
        />,
      );
      add(
        'deeds',
        `${deedPageId[deed]}-ranks`,
        t(`${key}.deeds.${deed}.name`),
        <DeedRanksPage summary={data} deed={deed} paths={paths} />,
      );
    }
  }
  if (months) {
    add(
      'hours',
      'months',
      t('pages:yearInReview.months'),
      <MonthsCard values={months} metric="skirmishes" />,
    );
  }
  if (data.liveEvents) {
    for (const page of liveEventsPages(
      data.liveEvents,
      { account: true, year },
      t,
    )) {
      add('liveEvents', page.id, page.title, page.content);
    }
  }
  // Foes: the career they killed most, then the one that killed them most,
  // each on its own spread as the bestiary lays out a species; then the
  // players they killed most facing those who killed them most.
  const bestiary = bestiaryOf(data.victimCareers);
  if (bestiary) {
    for (const page of bestiaryPages(bestiary, t(`${key}.hunted`))) {
      add('foes', page.id, page.title, page.content);
    }
  }
  const nemesis = data.killerCareers && bestiaryOf(data.killerCareers);
  if (nemesis) {
    for (const page of bestiaryPages(nemesis, t(`${key}.nemesis`), 'nemesis')) {
      add('foes', page.id, page.title, page.content, {
        opens: page.id === 'nemesis',
      });
    }
  }
  const hasPrey = data.prey != null && data.prey.length > 0;
  if (data.prey && hasPrey) {
    add(
      'foes',
      'prey',
      t('pages:yearInReview.prey'),
      <YearInReviewCard title={t('pages:yearInReview.prey')}>
        <CharacterRanking
          ranked={data.prey}
          unit={(count) => t('pages:yearInReview.killsUnit', { count })}
          empty={t('pages:yearInReview.none')}
        />
      </YearInReviewCard>,
      { opens: true },
    );
  }
  if (data.nemeses && data.nemeses.length > 0) {
    add(
      'foes',
      'nemeses',
      t('pages:yearInReview.nemesis'),
      <YearInReviewCard title={t('pages:yearInReview.nemesis')}>
        <CharacterRanking
          ranked={data.nemeses}
          unit={(count) => t('pages:yearInReview.deathsUnit', { count })}
          empty={t('pages:yearInReview.none')}
        />
      </YearInReviewCard>,
      { opens: !hasPrey },
    );
  }
  if (data.scenarioStats) {
    add(
      'scenarios',
      'scenarios',
      t('pages:yearInReview.scenarios'),
      <ScenariosCard
        scenarios={data.scenarioStats}
        total={data.scenarios}
        sampled={data.scenarioStats.sampled}
      />,
    );
  }
  if (data.dungeons) {
    add(
      'dungeons',
      'dungeons',
      t('pages:yearInReview.dungeons.title'),
      <DungeonCard dungeons={data.dungeons} />,
    );
  }
  // The campaign opens on the loading screen of the zone fought in most.
  if (data.battlefields.length > 0) {
    add(
      'campaign',
      'battlefields',
      t('pages:yearInReview.battlefields'),
      <BattlefieldsCard
        battlefields={data.battlefields}
        zoneNames={data.zoneNames}
      />,
    );
  }
  // The city sieges, if any were fought, facing RvR and scenarios.
  if (data.sieges) {
    add(
      'campaign',
      'sieges',
      t('pages:yearInReview.sieges.title'),
      <CitySiegesPage sieges={data.sieges} account />,
    );
  }
  if (data.battle) {
    add(
      'campaign',
      'split',
      t('pages:yearInReview.split.title'),
      <BattleSplitCard
        battle={data.battle}
        focus="damage"
        scenariosPlayed={data.scenarios}
      />,
    );
  }
  if (peakIndex(data.hours) != null) {
    add(
      'hours',
      'hours',
      t('pages:yearInReview.hours'),
      <HoursCard
        hours={data.hours}
        weekdays={data.weekdays}
        note={t('pages:yearInReview.hoursNote')}
      />,
    );
  }

  for (const { id, title } of listed) {
    if (!ready(id)) {
      book.waiting(
        id,
        <SectionLoading
          title={title}
          progress={progress}
          failed={needs(id).some((part) => failed[part])}
        />,
      );
    }
  }

  return (
    <YearInReviewTome
      onOpen={onOpen}
      runningHead={t(`${key}.title`, { year })}
      cover={{
        year,
        kicker: t('pages:yearInReview.tome.journalOf'),
        name,
        tally: warTally,
        // Each character, opening their own book, facing the title page.
        facing: (
          <CharactersTable
            characters={coverCharacters}
            idle={idleOn(moreCharacters.length === 0)}
            year={year}
            paths={paths}
          />
        ),
      }}
      sections={book.sections()}
    />
  );
};

/** The year of all the signed-in player's characters together. */
export const AccountYearInReview = ({
  characters,
  name = null,
  year,
}: {
  /**
   * A stable array, in the order their reviews are addressed by: the year
   * loads again whenever it changes.
   */
  characters: readonly AccountCharacter[];
  /** The account's name, written on the title page. */
  name?: string | null;
  year: number;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const { data, failed, progress, request, settled } = useAccountYearInReview(
    characters,
    year,
  );
  const error = failed.base ?? null;
  const paths = useMemo<ReviewPaths>(
    () => new Map(characters.map((c, i) => [c.id, characterReviewPath(i + 1)])),
    [characters],
  );

  return (
    <section className="account-year-in-review">
      {error && <ErrorMessage name={error.name} message={error.message} />}

      {!error && !data && (
        <WarhammerPanel className="year-in-review-loading">
          <p>{t('pages:yearInReview.loading')}</p>
          <progress
            className="progress is-warning"
            value={progress.done}
            max={Math.max(progress.total, 1)}
          />
        </WarhammerPanel>
      )}

      {data && (
        <AccountYearInReviewReport
          data={data}
          name={name}
          year={year}
          paths={paths}
          settled={settled}
          failed={failed}
          progress={progress}
          request={request}
        />
      )}
    </section>
  );
};
