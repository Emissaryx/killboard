import type { ReactElement } from 'react';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { careerIcon } from '@/utils';
import type { CitySiegeYear } from './citySieges';
import { formatCompact, formatNumber } from './yearInReviewFormat';
import { playerName } from './playerName';

const KEY = 'pages:yearInReview.sieges';

/**
 * The year's city sieges: how many were fought, won and lost and in which
 * cities, then the finest, where they placed best on their side.
 */
export const CitySiegesPage = ({
  sieges,
  account,
}: {
  sieges: CitySiegeYear;
  /** Names the character who fought the finest siege. */
  account: boolean;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const { finest } = sieges;
  return (
    <WarhammerPanel
      as="article"
      heading={t(`${KEY}.title`)}
      headingLevel="h3"
      className="year-in-review-card tome-sieges"
    >
      <p className="year-in-review-big">{formatNumber(sieges.fought)}</p>
      <p className="year-in-review-big-caption">
        {t(`${KEY}.caption`, { count: sieges.fought })}
      </p>
      <dl className="year-in-review-facts">
        <div>
          <dt>{t(`${KEY}.won`)}</dt>
          <dd>{formatNumber(sieges.won)}</dd>
        </div>
        <div>
          <dt>{t(`${KEY}.lost`)}</dt>
          <dd>{formatNumber(sieges.lost)}</dd>
        </div>
        {sieges.cities.map((city) => (
          <div key={city.name}>
            <dt>{city.name}</dt>
            <dd>{formatNumber(city.count)}</dd>
          </div>
        ))}
      </dl>
      {finest && (
        <>
          <h4 className="year-in-review-subheading">{t(`${KEY}.finest`)}</h4>
          <p className="year-in-review-lead">
            <Link to={`/scenario/${finest.id}`}>
              {t(`${KEY}.when`, {
                city: finest.city,
                date: format(new Date(finest.startTime), 'd MMMM'),
              })}
            </Link>
            {' · '}
            {t(finest.won ? `${KEY}.victory` : `${KEY}.defeat`)}
          </p>
          <dl className="year-in-review-facts">
            {account && (
              <div>
                <dt>{t(`${KEY}.character`)}</dt>
                <dd className="tome-sieges-character">
                  <img
                    className="year-in-review-career"
                    src={careerIcon(finest.character.career)}
                    alt=""
                    width={24}
                    height={24}
                  />
                  {playerName(finest.character.name)}
                </dd>
              </div>
            )}
            <div>
              <dt>{t('pages:yearInReview.slain')}</dt>
              <dd>{formatNumber(finest.kills)}</dd>
            </div>
            <div>
              <dt>{t('pages:yearInReview.deaths')}</dt>
              <dd>{formatNumber(finest.deaths)}</dd>
            </div>
            <div>
              <dt>{t(`${KEY}.deeds.${finest.deed}`)}</dt>
              <dd>{formatCompact(finest.value)}</dd>
            </div>
            <div>
              <dt>{t(`${KEY}.place.${finest.deed}`)}</dt>
              <dd>
                {t(`${KEY}.placeOf`, {
                  rank: finest.rank,
                  count: finest.side,
                })}
              </dd>
            </div>
          </dl>
        </>
      )}
    </WarhammerPanel>
  );
};
