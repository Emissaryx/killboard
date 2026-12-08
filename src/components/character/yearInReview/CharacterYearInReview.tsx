import type { ReactElement, ReactNode } from 'react';
import type { AccountCharacter } from './accountYearInReviewStats';
import {
  SECTIONS,
  type TomeSection,
  YearInReviewTome,
  tomeSections,
} from './YearInReviewTome';
import {
  dungeonLoadingScreens,
  scenarioLoadingScreens,
  zoneLoadingScreens,
} from './loadingScreens';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { getInstanceRunFamily } from '@/components/instance_run/instanceRunFamilies';
import { careerIcon } from '@/utils';
import { bestiaryOf, bestiaryPages } from './BestiaryPages';
import { type MonthMetric, characterYearFacts } from './characterYearFacts';
import { CitySiegesPage } from './CitySiegesPage';
import { liveEventsPages } from './LiveEventsPages';
import { warStoryPages } from './WarStoryPages';
import { DeedList, DeedsPage, deedPageId, deedsFrom } from './DeedsPages';
import {
  formatCompact,
  formatCount,
  formatNumber,
  percent,
} from './yearInReviewFormat';
import {
  type CharacterYearPart,
  type CharacterYearInReview as YearInReviewData,
  type YearInReviewDungeons,
  useCharacterYearInReview,
} from './useCharacterYearInReview';
import { type YearInReviewProgress, useOpenSections } from './useLazyParts';
import {
  type Battlefield,
  type Ranked,
  type RoleFocus,
  type RoleMetric,
  type ScenarioStats,
  YEAR_IN_REVIEW_YEAR,
  type YearInReviewBattleSplit,
  type YearInReviewCharacterRef,
  type YearInReviewDungeon,
  peakIndex,
  roleFocusMetric,
  roleMetrics,
  rvrBattlefields,
  scaleToTotal,
} from './yearInReviewStats';
import { playerName } from './playerName';
import './CharacterYearInReview.scss';

export { formatCompact, formatNumber, percent } from './yearInReviewFormat';

/** Turns a count from a sample into an estimate of the full year. */
const estimateFrom =
  (sampled: number, total: number) =>
  (count: number): string =>
    sampled < total
      ? `≈ ${formatNumber(scaleToTotal(count, sampled, total))}`
      : formatNumber(count);

export const YearInReviewCard = ({
  title,
  className = '',
  note,
  children,
}: {
  title: string;
  className?: string;
  note?: string | null;
  children: ReactNode;
}): ReactElement => (
  <WarhammerPanel
    as="article"
    heading={title}
    headingLevel="h3"
    className={`year-in-review-card ${className}`.trim()}
  >
    {children}
    {note && <p className="year-in-review-note">{note}</p>}
  </WarhammerPanel>
);

/**
 * Holds a section's place while its pages are gathered, or says they could
 * not be.
 */
export const SectionLoading = ({
  title,
  progress,
  failed = false,
}: {
  title: string;
  progress: YearInReviewProgress;
  failed?: boolean;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  return (
    <YearInReviewCard title={title} className="year-in-review-waiting">
      {failed ? (
        <p className="year-in-review-empty">
          {t('pages:yearInReview.tome.failed')}
        </p>
      ) : (
        <>
          <p>{t('pages:yearInReview.loading')}</p>
          <progress
            className="progress is-warning"
            value={progress.done}
            max={Math.max(progress.total, 1)}
          />
        </>
      )}
    </YearInReviewCard>
  );
};

const CharacterLine = ({
  character,
  count,
  unit,
}: {
  character: YearInReviewCharacterRef;
  count: number;
  unit: (count: number) => string;
}): ReactElement => (
  <li className="year-in-review-rank-row">
    <img
      className="year-in-review-career"
      src={careerIcon(character.career)}
      alt=""
      width={24}
      height={24}
    />
    <Link to={`/character/${character.id}`}>{playerName(character.name)}</Link>
    <span className="year-in-review-rank-count">
      {formatNumber(count)} {unit(count)}
    </span>
  </li>
);

export const CharacterRanking = ({
  ranked,
  unit,
  empty,
}: {
  ranked: Ranked<YearInReviewCharacterRef>[];
  /** What is counted, worded for the count. */
  unit: (count: number) => string;
  empty: string;
}): ReactElement => {
  if (ranked.length === 0)
    return <p className="year-in-review-empty">{empty}</p>;
  const [first, ...rest] = ranked;
  return (
    <>
      <div className="year-in-review-spotlight">
        <img
          src={careerIcon(first.item.career)}
          alt=""
          width={48}
          height={48}
        />
        <div>
          <Link
            className="year-in-review-spotlight-name"
            to={`/character/${first.item.id}`}
          >
            {playerName(first.item.name)}
          </Link>
          <span className="year-in-review-spotlight-count">
            {formatNumber(first.count)} {unit(first.count)}
          </span>
        </div>
      </div>
      {rest.length > 0 && (
        <ol className="year-in-review-rank-list" start={2}>
          {rest.map((r) => (
            <CharacterLine
              key={r.item.id}
              character={r.item}
              count={r.count}
              unit={unit}
            />
          ))}
        </ol>
      )}
    </>
  );
};

export const BarStrip = ({
  values,
  labels,
  highlight,
}: {
  values: number[];
  labels: string[];
  highlight: number | null;
}): ReactElement => {
  const max = Math.max(1, ...values);
  return (
    <div className="year-in-review-bars" role="list">
      {values.map((value, index) => (
        <div
          key={labels[index]}
          role="listitem"
          className={`year-in-review-bar${index === highlight ? ' is-peak' : ''}`}
          title={`${labels[index]}: ${formatNumber(value)}`}
        >
          <span
            className="year-in-review-bar-fill"
            style={{ height: `${(value / max) * 100}%` }}
          />
          <span className="year-in-review-bar-label">{labels[index]}</span>
        </div>
      ))}
    </div>
  );
};

const metricLabelKey: Record<RoleMetric, string> = {
  damage: 'pages:yearInReview.damage',
  healingOthers: 'pages:yearInReview.healing',
  protectionOthers: 'pages:yearInReview.protection',
};

/** The campaign's zones where the most kills and deaths were. */
export const BattlefieldsCard = ({
  battlefields,
  zoneNames,
  children,
}: {
  battlefields: Battlefield[];
  zoneNames: Record<string, string>;
  /** Anything to add under the zones. */
  children?: ReactNode;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const name = (zone: number) => zoneNames[zone] ?? `#${zone}`;
  return (
    <YearInReviewCard title={t('pages:yearInReview.battlefields')}>
      {battlefields[0] && (
        <p className="year-in-review-lead">
          {t('pages:yearInReview.battlefieldLead', {
            zone: name(battlefields[0].zone),
          })}
        </p>
      )}
      <ol className="year-in-review-rank-list">
        {battlefields.map((field) => (
          <li key={field.zone} className="year-in-review-rank-row">
            <Link to={`/zone/${field.zone}`}>{name(field.zone)}</Link>
            <span className="year-in-review-rank-count">
              {t('pages:yearInReview.battlefieldKills', {
                count: field.kills,
                value: formatNumber(field.kills),
              })}
              {', '}
              {t('pages:yearInReview.battlefieldDeaths', {
                count: field.deaths,
                value: formatNumber(field.deaths),
              })}
            </span>
          </li>
        ))}
      </ol>
      {children}
    </YearInReviewCard>
  );
};

/** The loading screen of the zone fought in most, for the tome's campaign. */
export const battlefieldBackdrop = (
  battlefields: Battlefield[],
  zoneNames: Record<string, string>,
): TomeSection['backdrop'] => {
  const top = battlefields[0];
  const screen = top && zoneLoadingScreens[top.zone];
  return top && screen
    ? {
        src: `/images/tome/loading/${screen}.webp`,
        caption: zoneNames[top.zone] ?? `#${top.zone}`,
      }
    : null;
};

/** The loading screen of a scenario, if the client has one. */
export const scenarioBackdrop = (
  scenario: { id: string | null; name: string } | undefined,
): TomeSection['backdrop'] => {
  const screen =
    scenario?.id == null ? undefined : scenarioLoadingScreens[scenario.id];
  return scenario && screen
    ? { src: `/images/tome/loading/${screen}.webp`, caption: scenario.name }
    : null;
};

/**
 * The loading screen of a dungeon, whose id is a whole dungeon's key (such
 * as `gunbad`) or an instance's.
 */
export const dungeonBackdrop = (
  dungeon: YearInReviewDungeon | undefined,
): TomeSection['backdrop'] => {
  const screen =
    dungeon &&
    dungeonLoadingScreens[
      getInstanceRunFamily(dungeon.id)?.ids[0] ?? dungeon.id
    ];
  return dungeon && screen
    ? { src: `/images/tome/loading/${screen}.webp`, caption: dungeon.name }
    : null;
};

/** How the year's damage, healing and protection split between RvR and scenarios. */
export const BattleSplitCard = ({
  battle,
  focus,
  scenariosPlayed,
}: {
  battle: YearInReviewBattleSplit;
  focus: RoleFocus;
  /** A scenario is recorded as one skirmish per fight, so count the games. */
  scenariosPlayed: number;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const { rvr, scenarios } = battle;
  const leadMetric = roleFocusMetric[focus];
  const leadTotal = rvr[leadMetric] + scenarios[leadMetric];
  const rows = roleMetrics.filter((m) => rvr[m] + scenarios[m] > 0);

  return (
    <YearInReviewCard title={t('pages:yearInReview.split.title')}>
      {leadTotal > 0 && (
        <p className="year-in-review-lead">
          {t(`pages:yearInReview.split.lead.${focus}`, {
            share: percent(rvr[leadMetric], leadTotal),
          })}
        </p>
      )}
      <div className="year-in-review-split" role="table">
        <div className="year-in-review-split-row is-head" role="row">
          <span role="columnheader" />
          <span role="columnheader">{t('pages:yearInReview.split.rvr')}</span>
          <span role="columnheader" aria-hidden />
          <span role="columnheader">
            {t('pages:yearInReview.split.scenarios')}
          </span>
        </div>
        {rows.map((metric) => {
          const total = rvr[metric] + scenarios[metric];
          return (
            <div
              key={metric}
              className={`year-in-review-split-row${metric === leadMetric ? ' is-lead' : ''}`}
              role="row"
            >
              <span role="rowheader">{t(metricLabelKey[metric])}</span>
              <span role="cell">{formatCompact(rvr[metric])}</span>
              <span
                role="cell"
                className="year-in-review-split-bar"
                title={`${percent(rvr[metric], total)} / ${percent(scenarios[metric], total)}`}
              >
                <span style={{ width: `${(rvr[metric] / total) * 100}%` }} />
              </span>
              <span role="cell">{formatCompact(scenarios[metric])}</span>
            </div>
          );
        })}
        <div className="year-in-review-split-row is-count" role="row">
          <span role="rowheader">{t('pages:yearInReview.split.fought')}</span>
          <span role="cell">{formatNumber(rvr.skirmishes)}</span>
          <span role="cell" aria-hidden />
          <span role="cell">{formatNumber(scenariosPlayed)}</span>
        </div>
        <div className="year-in-review-split-row is-count" role="row">
          <span role="rowheader">{t('pages:yearInReview.deaths')}</span>
          <span role="cell">{formatNumber(rvr.deaths)}</span>
          <span role="cell" aria-hidden />
          <span role="cell">{formatNumber(scenarios.deaths)}</span>
        </div>
      </div>
    </YearInReviewCard>
  );
};

/**
 * Scenarios played: how many, how many won, the hours and medals, and the
 * favourite scenario, with anything to add under it.
 */
export const ScenariosCard = ({
  scenarios,
  total,
  sampled,
  children,
}: {
  scenarios: Pick<
    ScenarioStats,
    | 'played'
    | 'decided'
    | 'won'
    | 'secondsPlayed'
    | 'medals'
    | 'favourite'
    | 'topAllies'
  >;
  /** Every scenario of the year, when the rest are counted from a sample. */
  total: number;
  sampled: boolean;
  children?: ReactNode;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const winRate =
    scenarios.decided > 0 ? (scenarios.won / scenarios.decided) * 100 : null;
  return (
    <YearInReviewCard
      title={t('pages:yearInReview.scenarios')}
      className="is-wide"
      note={
        sampled
          ? t('pages:yearInReview.scenarioSampleNote', {
              sampled: formatNumber(scenarios.played),
              total: formatNumber(total),
            })
          : null
      }
    >
      {/* First, as it names the scenario pictured across the spread. */}
      {scenarios.favourite[0] && (
        <p className="year-in-review-lead">
          {t('pages:yearInReview.favouriteScenario')}
          <br />
          {t('pages:yearInReview.favouriteScenarioName', {
            name: scenarios.favourite[0].item.name,
            count: scenarios.favourite[0].count,
          })}
        </p>
      )}
      {scenarios.played === 0 ? (
        <p className="year-in-review-empty">
          {t('pages:yearInReview.noScenarios', { year: YEAR_IN_REVIEW_YEAR })}
        </p>
      ) : (
        <div className="year-in-review-scenarios">
          <dl className="year-in-review-facts">
            <div>
              <dt>{t('pages:yearInReview.played')}</dt>
              <dd>{formatNumber(total)}</dd>
            </div>
            <div>
              <dt>{t('pages:yearInReview.winRate')}</dt>
              <dd>{winRate == null ? '–' : `${winRate.toFixed(0)}%`}</dd>
            </div>
            <div>
              <dt>{t('pages:yearInReview.hoursPlayed')}</dt>
              <dd>{formatNumber(scenarios.secondsPlayed / 3600)}</dd>
            </div>
            <div>
              <dt>{t('pages:yearInReview.medals')}</dt>
              <dd>{formatNumber(scenarios.medals)}</dd>
            </div>
          </dl>
          <div className="year-in-review-scenario-side">{children}</div>
          {/* Those who fought beside them most, below their scenarios. */}
          <div className="year-in-review-allies">
            <h4 className="year-in-review-subheading">
              {t('pages:yearInReview.warband')}
            </h4>
            <CharacterRanking
              ranked={scenarios.topAllies}
              unit={(count) => t('pages:yearInReview.scenariosUnit', { count })}
              empty={t('pages:yearInReview.none')}
            />
          </div>
        </div>
      )}
    </YearInReviewCard>
  );
};

/** Dungeons listed with their fastest clear, the most cleared first. */
const MAX_FASTEST_CLEARS = 4;

const formatClearTime = (seconds: number): string => {
  const total = Math.round(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = total % 60;
  return hours > 0
    ? `${hours}h ${String(minutes).padStart(2, '0')}m`
    : `${minutes}m ${String(rest).padStart(2, '0')}s`;
};

export const DungeonCard = ({
  dungeons,
}: {
  dungeons: YearInReviewDungeons;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const favourite = dungeons.favourite[0];
  const boss = dungeons.topBosses[0];
  const estimate = estimateFrom(dungeons.runsFetched, dungeons.totalRuns);
  // Some dungeons record no boss fights, so lead with clears for those.
  const leadsWithBosses = dungeons.bossesDefeated > 0;

  return (
    <YearInReviewCard
      title={t('pages:yearInReview.dungeons.title')}
      className="is-wide"
      note={
        dungeons.sampled
          ? t('pages:yearInReview.dungeons.sampleNote', {
              sampled: formatNumber(dungeons.runsFetched),
              total: formatNumber(dungeons.totalRuns),
            })
          : null
      }
    >
      {/* First, as it names the dungeon pictured across the spread. */}
      {favourite && (
        <p className="year-in-review-lead">
          {t('pages:yearInReview.dungeons.favourite')}
          <br />
          {t('pages:yearInReview.dungeons.favouriteName', {
            name: favourite.item.name,
            count: favourite.count,
            runs: estimate(favourite.count),
          })}
        </p>
      )}
      {dungeons.totalRuns === 0 ? (
        <p className="year-in-review-empty">
          {t('pages:yearInReview.dungeons.none', {
            year: YEAR_IN_REVIEW_YEAR,
          })}
        </p>
      ) : (
        <div className="year-in-review-scenarios">
          <div>
            <p className="year-in-review-big">
              {leadsWithBosses
                ? estimate(dungeons.bossesDefeated)
                : estimate(dungeons.cleared)}
            </p>
            <p className="year-in-review-big-caption">
              {t(
                leadsWithBosses
                  ? 'pages:yearInReview.dungeons.bossesDefeated'
                  : 'pages:yearInReview.dungeons.clearedCaption',
              )}
            </p>
            <dl className="year-in-review-facts">
              <div>
                <dt>{t('pages:yearInReview.dungeons.runs')}</dt>
                <dd>{estimate(dungeons.runs)}</dd>
              </div>
              {leadsWithBosses && (
                <div>
                  <dt>{t('pages:yearInReview.dungeons.cleared')}</dt>
                  <dd>{estimate(dungeons.cleared)}</dd>
                </div>
              )}
              {leadsWithBosses && (
                <div>
                  <dt>{t('pages:yearInReview.dungeons.distinctBosses')}</dt>
                  <dd>{formatNumber(dungeons.distinctBosses)}</dd>
                </div>
              )}
              <div>
                <dt>{t('pages:yearInReview.hoursPlayed')}</dt>
                <dd>{estimate(dungeons.secondsInside / 3600)}</dd>
              </div>
              <div>
                <dt>{t('pages:yearInReview.deaths')}</dt>
                <dd>{estimate(dungeons.deaths)}</dd>
              </div>
            </dl>
          </div>
          <div className="year-in-review-scenario-side">
            {boss && (
              <p className="year-in-review-aside">
                {t('pages:yearInReview.dungeons.topBoss', {
                  name: boss.item,
                  count: boss.count,
                  times: estimate(boss.count),
                })}
              </p>
            )}
            {dungeons.fastestClears.length > 0 && (
              <div>
                <p className="year-in-review-aside">
                  {t('pages:yearInReview.dungeons.fastest')}
                </p>
                <ol className="year-in-review-rank-list">
                  {dungeons.fastestClears
                    .slice(0, MAX_FASTEST_CLEARS)
                    .map((visit) => (
                      <li
                        key={visit.dungeon.id}
                        className="year-in-review-rank-row"
                      >
                        <Link
                          to={{
                            pathname: `/instance-run/${visit.run.id}`,
                            search:
                              visit.segments.length > 1
                                ? `?runs=${encodeURIComponent(
                                    visit.segments.map((r) => r.id).join(','),
                                  )}`
                                : '',
                          }}
                        >
                          {visit.dungeon.name}
                        </Link>
                        <span className="year-in-review-rank-count">
                          {formatClearTime(visit.seconds)}
                        </span>
                      </li>
                    ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      )}
    </YearInReviewCard>
  );
};

/** The months' names, short enough for a bar's label. */
const shortMonths = (language: string): string[] =>
  Array.from({ length: 12 }, (_, m) =>
    new Intl.DateTimeFormat(language, { month: 'short' }).format(
      new Date(Date.UTC(2000, m, 15)),
    ),
  );

type WarProps = {
  /** Null when the server could not count them. */
  skirmishes: number | null;
  caption: string;
  kills: number;
  deaths: number;
  soloKills: number;
  /** Anything to add under the facts, such as links. */
  children?: ReactNode;
};

/**
 * The year at war in brief: the fighting itself, as the scenarios, dungeons
 * and months have sections of their own. The account's book tallies it on
 * the title page, under the diamonds, as the game's title page tallies the
 * tome.
 */
export const WarTally = ({
  skirmishes,
  caption,
  kills,
  deaths,
  soloKills,
  children,
}: WarProps): ReactElement => {
  const { t } = useTranslation(['pages']);
  const kdr = deaths > 0 ? kills / deaths : null;
  return (
    <>
      <p className="year-in-review-big">{formatCount(skirmishes)}</p>
      <p className="year-in-review-big-caption">{caption}</p>
      <dl className="year-in-review-facts">
        <div>
          <dt>{t('pages:yearInReview.slain')}</dt>
          <dd>{formatNumber(kills)}</dd>
        </div>
        <div>
          <dt>{t('pages:yearInReview.deaths')}</dt>
          <dd>{formatNumber(deaths)}</dd>
        </div>
        <div>
          <dt>{t('pages:yearInReview.ratio')}</dt>
          <dd>{kdr == null ? '–' : kdr.toFixed(2)}</dd>
        </div>
        <div>
          <dt>{t('pages:yearInReview.soloKills')}</dt>
          <dd>{formatNumber(soloKills)}</dd>
        </div>
      </dl>
      {children && <p className="year-in-review-aside">{children}</p>}
    </>
  );
};

/** The year at war in brief, facing a character's title page. */
export const WarCard = (props: WarProps): ReactElement => {
  const { t } = useTranslation(['pages']);
  return (
    <YearInReviewCard
      title={t('pages:yearInReview.account.war')}
      className="is-hero"
    >
      <WarTally {...props} />
    </YearInReviewCard>
  );
};

/** The year month by month, with its busiest month named. */
export const MonthsCard = ({
  values,
  metric,
}: {
  values: number[];
  metric: MonthMetric;
}): ReactElement => {
  const { t, i18n } = useTranslation(['pages']);
  const peak = peakIndex(values);
  return (
    <YearInReviewCard
      title={t('pages:yearInReview.months')}
      className="is-wide"
    >
      {peak != null && (
        <p className="year-in-review-lead">
          {t(`pages:yearInReview.peakMonth.${metric}`, {
            month: new Intl.DateTimeFormat(i18n.language, {
              month: 'long',
            }).format(new Date(Date.UTC(2000, peak, 15))),
            count: values[peak],
            value: formatNumber(values[peak]),
          })}
        </p>
      )}
      <BarStrip
        values={values}
        labels={shortMonths(i18n.language)}
        highlight={peak}
      />
    </YearInReviewCard>
  );
};

/** The hours of the day fought in, with the busiest hour and weekday. */
export const HoursCard = ({
  hours,
  weekdays,
  fromScenarios = false,
  note,
}: {
  /** Index 0–23, local time. */
  hours: number[];
  /** Index 0 (Sunday) – 6. */
  weekdays: number[];
  /** Counted from when scenarios started rather than from the fighting. */
  fromScenarios?: boolean;
  note: string;
}): ReactElement => {
  const { t, i18n } = useTranslation(['pages']);
  const peakHour = peakIndex(hours);
  const peakWeekday = peakIndex(weekdays);
  return (
    <YearInReviewCard
      title={t('pages:yearInReview.hours')}
      className="is-wide"
      note={note}
    >
      {peakHour != null && (
        <p className="year-in-review-lead">
          {t(
            fromScenarios
              ? 'pages:yearInReview.peakHourScenarios'
              : 'pages:yearInReview.peakHour',
            {
              hour: String(peakHour).padStart(2, '0'),
              day:
                peakWeekday == null
                  ? ''
                  : new Intl.DateTimeFormat(i18n.language, {
                      weekday: 'long',
                    }).format(new Date(Date.UTC(2000, 0, 2 + peakWeekday))),
            },
          )}
        </p>
      )}
      <BarStrip
        values={hours}
        labels={hours.map((_, h) => String(h).padStart(2, '0'))}
        highlight={peakHour}
      />
    </YearInReviewCard>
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
  | 'liveEvents';

const YearInReviewReport = ({
  data,
  character,
  back,
  settled,
  failed,
  progress,
  request,
}: {
  data: YearInReviewData;
  character: AccountCharacter;
  back?: string;
  settled: (part: CharacterYearPart) => boolean;
  failed: Partial<Record<CharacterYearPart, Error>>;
  progress: YearInReviewProgress;
  request: (parts: readonly CharacterYearPart[]) => void;
}): ReactElement => {
  const { t } = useTranslation(['pages', 'enums']);
  const { totals, kills, attackers, scenarios } = data;

  // What each section is drawn from. What the character mostly did comes
  // from their battle totals, or their scenarios when those are missing.
  const focusFrom: CharacterYearPart[] =
    settled('battle') && data.battle == null
      ? ['battle', 'scenarios']
      : ['battle'];
  const needs = (section: string): CharacterYearPart[] => {
    switch (section as Section) {
      case 'warStory':
        return ['warStory', 'server'];
      case 'hours':
        // Someone who never killed or died goes by when they played
        // scenarios.
        return [
          'kills',
          ...focusFrom,
          ...(settled('kills') && !kills.hours.some((count) => count > 0)
            ? (['scenarios'] as const)
            : []),
        ];
      case 'deeds':
        return ['battle', 'scenarios'];
      case 'campaign':
        return ['kills', 'sieges', ...focusFrom];
      case 'foes':
        return ['kills', 'attackers'];
      case 'scenarios':
        return ['scenarios', 'attackers', ...focusFrom];
      case 'dungeons':
        return ['dungeons'];
      case 'liveEvents':
        return ['liveEvents'];
      default:
        return [];
    }
  };
  const onOpen = useOpenSections(needs, request);
  const ready = (section: Section) => needs(section).every(settled);

  const dungeonRuns = data.dungeonRuns ?? 0;
  if (totals.kills + totals.deaths + totals.scenarios + dungeonRuns === 0) {
    return (
      <WarhammerPanel className="year-in-review-quiet">
        <p>{t('pages:yearInReview.quietYear', { year: data.year })}</p>
      </WarhammerPanel>
    );
  }

  const { focus, hasKills, monthMetric, monthValues, roleTotals } =
    characterYearFacts(data, character.career);
  // The deeds open on what the character mostly did.
  const deeds = deedsFrom(roleFocusMetric[focus]);

  // The hours of war count kills and deaths alike, so healers and tanks
  // have them too; only someone who never killed or died goes by the times
  // they started scenarios.
  const hoursFromFights =
    kills.hours.some((count) => count > 0) || scenarios.played === 0;
  const hourValues = hoursFromFights ? kills.hours : scenarios.hours;
  const scenarioNote = data.scenariosSampled
    ? t('pages:yearInReview.scenarioSampleNote', {
        sampled: formatNumber(scenarios.played),
        total: formatNumber(totals.scenarios),
      })
    : t('pages:yearInReview.role.source', { count: scenarios.played });
  // Kills on a scenario scoreboard are mostly shared by the whole side, so
  // the best game is the one with the most of the character's role stat.
  const bestGame = scenarios.roles[roleFocusMetric[focus]].best;

  const battlefields = rvrBattlefields(kills.topZones, kills.deathZones);
  const campaignBackdrop = battlefieldBackdrop(battlefields, data.zoneNames);

  const listed: Omit<TomeSection<Section>, 'pages'>[] = [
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
      backdrop: campaignBackdrop,
    },
    { id: 'foes', bookmark: 'bestiary', title: t(`${SECTIONS}.foes`) },
    {
      id: 'scenarios',
      bookmark: 'glyph',
      title: t(`${SECTIONS}.scenarios`),
      backdrop: scenarioBackdrop(scenarios.favourite[0]?.item),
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
        { account: false, year: data.year, server: data.server },
        t,
      )
    : []) {
    add('warStory', page.id, page.title, page.content, page);
  }

  // The deeds as the account's book lays them out, a spread each, with the
  // character's best scenarios for the deed where the account lists its
  // characters.
  for (const deed of deeds) {
    add(
      'deeds',
      deedPageId[deed],
      t(`${SECTIONS}.deeds`),
      <DeedsPage
        totals={roleTotals}
        split={data.battle}
        sides={scenarios.played > 0 ? data.deeds.sides : null}
        deed={deed}
      />,
    );
    add(
      'deeds',
      `${deedPageId[deed]}-games`,
      t('pages:yearInReview.account.deeds.games', {
        deed: t(`pages:yearInReview.account.deeds.${deed}.name`),
      }),
      <DeedList
        rows={data.deeds.best[deed].map(({ scenario, value }) => ({
          key: scenario.id,
          name: <Link to={`/scenario/${scenario.id}`}>{scenario.name}</Link>,
          value,
        }))}
        deed={deed}
        empty={t('pages:yearInReview.account.deeds.noGames')}
      />,
    );
  }
  add(
    'hours',
    'months',
    t('pages:yearInReview.months'),
    <MonthsCard values={monthValues} metric={monthMetric} />,
  );
  if (peakIndex(hourValues) != null) {
    add(
      'hours',
      'hours',
      t('pages:yearInReview.hours'),
      <HoursCard
        hours={hourValues}
        weekdays={hoursFromFights ? kills.weekdays : scenarios.weekdays}
        fromScenarios={!hoursFromFights}
        note={
          hoursFromFights ? t('pages:yearInReview.hoursNote') : scenarioNote
        }
      />,
    );
  }
  // The campaign opens on the loading screen of the zone fought in most.
  if (battlefields.length > 0) {
    add(
      'campaign',
      'battlefields',
      t('pages:yearInReview.battlefields'),
      <BattlefieldsCard battlefields={battlefields} zoneNames={data.zoneNames}>
        {kills.topVictimGuilds.length > 0 && (
          <p className="year-in-review-aside">
            {t('pages:yearInReview.feud')}{' '}
            <Link to={`/guild/${kills.topVictimGuilds[0].item.id}`}>
              {kills.topVictimGuilds[0].item.name}
            </Link>
          </p>
        )}
      </BattlefieldsCard>,
    );
  }
  // The city sieges, if any were fought, facing RvR and scenarios.
  if (data.sieges) {
    add(
      'campaign',
      'sieges',
      t('pages:yearInReview.sieges.title'),
      <CitySiegesPage sieges={data.sieges} account={false} />,
    );
  }
  if (data.battle) {
    add(
      'campaign',
      'split',
      t('pages:yearInReview.split.title'),
      <BattleSplitCard
        battle={data.battle}
        focus={focus}
        scenariosPlayed={totals.scenarios}
      />,
    );
  }
  // Foes: the career hunted most, then the one that hunted them most, each
  // on its own spread as the bestiary lays out a species; then the players
  // they killed most facing those who killed them most.
  const bestiary = bestiaryOf(kills.topVictimCareers);
  if (bestiary) {
    for (const page of bestiaryPages(
      bestiary,
      t('pages:yearInReview.account.hunted'),
    )) {
      add('foes', page.id, page.title, page.content);
    }
  }
  const nemesis = attackers && bestiaryOf(attackers.topKillerCareers);
  if (nemesis) {
    for (const page of bestiaryPages(
      nemesis,
      t('pages:yearInReview.account.nemesis'),
      'nemesis',
    )) {
      add('foes', page.id, page.title, page.content, {
        opens: page.id === 'nemesis',
      });
    }
  }
  if (hasKills) {
    add(
      'foes',
      'prey',
      t('pages:yearInReview.prey'),
      <YearInReviewCard title={t('pages:yearInReview.prey')}>
        <CharacterRanking
          ranked={kills.topVictims}
          unit={(count) => t('pages:yearInReview.killsUnit', { count })}
          empty={t('pages:yearInReview.none')}
        />
      </YearInReviewCard>,
      { opens: true },
    );
  }
  if (attackers) {
    add(
      'foes',
      'nemeses',
      t('pages:yearInReview.nemesis'),
      <YearInReviewCard title={t('pages:yearInReview.nemesis')}>
        <CharacterRanking
          ranked={attackers.nemeses}
          unit={(count) => t('pages:yearInReview.deathsUnit', { count })}
          empty={t('pages:yearInReview.none')}
        />
      </YearInReviewCard>,
      { opens: !hasKills },
    );
  }
  add(
    'scenarios',
    'scenarios',
    t('pages:yearInReview.scenarios'),
    <ScenariosCard
      scenarios={scenarios}
      total={totals.scenarios}
      sampled={data.scenariosSampled}
    >
      {bestGame && (
        <p className="year-in-review-aside">
          {t(`pages:yearInReview.role.${focus}.best`, {
            value: formatCompact(bestGame.value),
            name: bestGame.scenario.name,
          })}
          <br />
          <Link to={`/scenario/${bestGame.scenario.id}`}>
            {t('pages:yearInReview.viewScoreboard')}
          </Link>
        </p>
      )}
    </ScenariosCard>,
  );
  // Those they killed alongside, after their scenarios.
  if (hasKills && attackers) {
    add(
      'scenarios',
      'companions',
      t('pages:yearInReview.companions'),
      <YearInReviewCard title={t('pages:yearInReview.companions')}>
        <CharacterRanking
          ranked={attackers.companions}
          unit={(count) => t('pages:yearInReview.sharedKillsUnit', { count })}
          empty={t('pages:yearInReview.soloWolf')}
        />
      </YearInReviewCard>,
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
  if (data.liveEvents) {
    for (const page of liveEventsPages(
      data.liveEvents,
      { account: false, year: data.year },
      t,
    )) {
      add('liveEvents', page.id, page.title, page.content);
    }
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
      runningHead={character.name}
      back={
        back == null
          ? undefined
          : { to: back, label: t('pages:yearInReview.account.back') }
      }
      cover={{
        year: data.year,
        kicker: t('pages:yearInReview.tome.journalOf'),
        name: character.name,
        subtitle: t('pages:yearInReview.tome.characterLine', {
          level: character.level,
          career: t(`enums:career.${character.career}`),
          renown: character.renownRank,
        }),
        career: character.career,
        facing: (
          <WarCard
            skirmishes={totals.skirmishes}
            caption={t('pages:yearInReview.skirmishesJoined')}
            kills={totals.kills}
            deaths={totals.deaths}
            soloKills={totals.soloKills}
          >
            <Link to={`/character/${character.id}`}>
              {t('pages:yearInReview.account.characterPage', {
                name: character.name,
              })}
            </Link>
            <br />
            <Link to={`/character/${character.id}/kills`}>
              {t('pages:yearInReview.allKills')}
            </Link>
          </WarCard>
        ),
      }}
      sections={book.sections()}
    />
  );
};

/** One character's year, as a tome of its own. */
export const CharacterYearInReview = ({
  character,
  back,
}: {
  character: AccountCharacter;
  /** Where the tome's back arrow goes, such as the account's book. */
  back?: string;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const { data, failed, progress, request, settled } = useCharacterYearInReview(
    character.id,
    YEAR_IN_REVIEW_YEAR,
  );
  const error = failed.cover ?? null;

  return (
    <section className="character-year-in-review">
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
        <YearInReviewReport
          data={data}
          character={character}
          back={back}
          settled={settled}
          failed={failed}
          progress={progress}
          request={request}
        />
      )}
    </section>
  );
};
