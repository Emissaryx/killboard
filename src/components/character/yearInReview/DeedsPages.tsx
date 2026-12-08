import type { ReactElement, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router';
import {
  type AccountDeed,
  type ScenarioSides,
  accountDeeds,
} from './accountYearInReviewStats';
import { PAGE_PARAM } from './YearInReviewTome';
import { formatCompact, formatNumber, percent } from './yearInReviewFormat';
import type { RoleTotals, YearInReviewBattleSplit } from './yearInReviewStats';

/** Each deed's page in Deeds of war; its facing page adds a suffix. */
export const deedPageId: Record<AccountDeed, string> = {
  damage: 'damage',
  healingOthers: 'healing',
  protectionOthers: 'protection',
  deathBlows: 'death-blows',
};

/** The deeds in the order their pages turn, from the one to open on. */
export const deedsFrom = (first: AccountDeed): AccountDeed[] => [
  first,
  ...accountDeeds.filter((deed) => deed !== first),
];

export const formatDeed = (deed: AccountDeed, value: number): string =>
  deed === 'deathBlows' ? formatNumber(value) : formatCompact(value);

/** Where each deed's title and caption are, as the role pages word them. */
const deedFlavour: Record<AccountDeed, string> = {
  damage: 'pages:yearInReview.role.damage',
  healingOthers: 'pages:yearInReview.role.healer',
  protectionOthers: 'pages:yearInReview.role.tank',
  deathBlows: 'pages:yearInReview.account.deeds.deathBlows',
};

/** What each role page adds under its total, by deed. */
const deedFacts = (
  deed: AccountDeed,
  total: RoleTotals,
): [label: string, value: string][] => {
  switch (deed) {
    case 'healingOthers': {
      return [
        [
          'pages:yearInReview.role.resurrections',
          formatNumber(total.resurrectionsDone),
        ],
        [
          'pages:yearInReview.role.selfHealing',
          formatCompact(total.healingSelf),
        ],
      ];
    }
    case 'protectionOthers': {
      return [
        [
          'pages:yearInReview.role.damageTaken',
          formatCompact(total.damageReceived),
        ],
        [
          'pages:yearInReview.role.damageTakenPerDeath',
          total.deaths > 0
            ? formatCompact(total.damageReceived / total.deaths)
            : '–',
        ],
      ];
    }
    case 'damage': {
      // Death blows have their own deed.
      return [
        ['pages:yearInReview.role.scenarioKills', formatNumber(total.kills)],
      ];
    }
    case 'deathBlows': {
      return [
        ['pages:yearInReview.role.scenarioKills', formatNumber(total.kills)],
        ['pages:yearInReview.deaths', formatNumber(total.deaths)],
      ];
    }
  }
};

/**
 * The deeds of war, laid out as the tome's Rewards page lays out titles,
 * tactics, items and cards: each deed by a closed scroll, and this page's
 * written up on the open scroll below them.
 */
export const DeedsPage = ({
  totals,
  split,
  sides,
  deed,
}: {
  /** Every skirmish of the year, or the scenarios when they can't be added up. */
  totals: RoleTotals;
  /** The year split between open RvR and scenarios, when known. */
  split: YearInReviewBattleSplit | null;
  /** Null when the scenarios could not all be loaded. */
  sides: ScenarioSides | null;
  deed: AccountDeed;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const [search] = useSearchParams();
  const key = 'pages:yearInReview.account.deeds';
  const flavour = deedFlavour[deed];
  const side = sides && sides.deeds[deed].played > 0 ? sides.deeds[deed] : null;
  const facts = [
    ...(split
      ? [
          {
            label: t(`${key}.rvr`),
            value: formatDeed(deed, split.rvr[deed]),
          },
          {
            label: t(`${key}.scenarios`),
            value: formatDeed(deed, split.scenarios[deed]),
          },
        ]
      : []),
    ...(side
      ? [
          {
            label: t(`${flavour}.share`),
            value: percent(side.total, side.teamTotal),
          },
          {
            label: t(`${flavour}.beat`),
            value: percent(side.beatEnemyBest, side.contested),
          },
        ]
      : []),
    ...deedFacts(deed, totals).map(([label, value]) => ({
      label: t(label),
      value,
    })),
  ];
  // Each deed has its own page, so its scroll turns to it.
  const hrefFor = (to: AccountDeed): string => {
    const next = new URLSearchParams(search);
    next.set(PAGE_PARAM, deedPageId[to]);
    return `?${next.toString()}`;
  };
  return (
    <div className="tome-rewards">
      <ul className="tome-rewards-types">
        {accountDeeds.map((entry) => (
          <li key={entry}>
            <Link
              className="tome-rewards-type"
              to={hrefFor(entry)}
              aria-current={entry === deed ? 'true' : undefined}
            >
              <img src="/images/tome/scroll-closed.png" alt="" />
              {t(`${key}.${entry}.name`)}
            </Link>
          </li>
        ))}
      </ul>
      <div className="tome-rewards-scroll">
        <h3 className="tome-rewards-name">{t(`${flavour}.title`)}</h3>
        <img className="tome-diamonds" src="/images/tome/diamonds.png" alt="" />
        <p className="year-in-review-big">{formatDeed(deed, totals[deed])}</p>
        <p className="year-in-review-big-caption">{t(`${flavour}.caption`)}</p>
        {side && (
          <p className="year-in-review-lead">
            {t(`${flavour}.top`, {
              top: formatNumber(side.topOnTeam),
              played: formatNumber(side.played),
            })}
          </p>
        )}
        <dl className="year-in-review-facts">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export type DeedRow = { key: string; name: ReactNode; value: number };

/** The best at the chosen deed, numbered as the Rewards page lists. */
export const DeedList = ({
  rows,
  deed,
  empty,
}: {
  rows: readonly DeedRow[];
  deed: AccountDeed;
  empty: string;
}): ReactElement =>
  rows.length === 0 ? (
    <p className="tome-rewards-empty">{empty}</p>
  ) : (
    <ol className="tome-rewards-list">
      {rows.map(({ key, name, value }, index) => (
        <li key={key}>
          <span className="tome-rewards-number">{index + 1}:</span>
          {name}
          <span className="tome-rewards-value">{formatDeed(deed, value)}</span>
        </li>
      ))}
    </ol>
  );
