import { gql } from '@apollo/client';
import { skipToken, useLazyQuery, useQuery } from '@apollo/client/react';
import { type ReactElement, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router';
import type {
  ArmorSetOverviewQuery,
  ArmorSetOverviewQueryVariables,
  FindArmorSetPreviewCharacterQuery,
} from '@/__generated__/graphql';
import { Career } from '@/__generated__/graphql';
import { GoldPrice } from '@/components/GoldPrice';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { WarhammerFilterPanel } from '@/components/global/WarhammerFormControls';
import { ItemPopupTrigger } from '@/components/item/ItemPopupTrigger';
import {
  type ArmorSetBonus,
  type ArmorSetStatLine,
  type ArmorSetSummary,
  type ArmorSetTableLayout,
  armorSetImages,
  armorSetTableColumnWidths,
  armorSetTableLayout,
  isPercentStat,
  sumTotals,
  summarizeArmorSets,
} from '@/components/armorSets/armorSetSummary';
import armorSetVariants from '@/data/armorSetVariants.json';
import originalImages from '@/data/armorSetPreviewImages.json';
import originalGenders from '@/data/armorSetOriginalGenders.json';
import {
  sovereignSets,
  withSecondarySovereign,
} from '@/components/armorSets/sovereign';
import { itemNameClass, statMultiplier } from '@/itemUtils';
import { armourSetDisplayLabel } from '@/components/character/gearPreviewArmourSetLabel';
import { armorSetGearPreviewUrl } from '@/components/armorSets/armorSetPreview';
import { playerAccessibleItemOffers } from '@/utils/publicItemCosts';
import './ArmorSetOverview.scss';

export const ARMOR_SET_OVERVIEW = gql`
  query ArmorSetOverview($career: Career!, $secondaryItem: ID!) {
    armorSets {
      id
      tier
      itemSets(usableByCareer: $career) {
        ...GalleryItemSet
      }
    }
    secondary: item(id: $secondaryItem) {
      id
      itemSet {
        ...GalleryItemSet
      }
    }
  }

  fragment GalleryItemSet on ItemSet {
    id
    name
    level
    items {
      id
      name
      modelId
      basePrimaryDye {
        id
      }
      baseSecondaryDye {
        id
      }
      iconUrl
      slot
      rarity
      armor
      levelRequirement
      renownRankRequirement
      careerRestriction
      stats {
        stat
        value
        percentage
      }
      soldByVendors(first: 2) {
        nodes {
          price
          requiredItems {
            count
            item {
              id
              name
              iconUrl
            }
          }
        }
      }
    }
    bonuses {
      itemsRequired
      bonus {
        __typename
        ... on ItemStat {
          stat
          value
          percentage
        }
        ... on Ability {
          description
        }
      }
    }
  }
`;

// Keep the Gear Preview destination wired, but hidden until its public release is approved.
const ARMOR_SET_GEAR_PREVIEW_PUBLIC_RELEASED = false;
const singleModelCareers = new Set([
  Career.Slayer,
  Career.BlackOrc,
  Career.Choppa,
  Career.Shaman,
  Career.SquigHerder,
  Career.Chosen,
  Career.Marauder,
  Career.WitchElf,
]);
const variants: Record<
  Career,
  Partial<Record<'MALE' | 'FEMALE', Record<string, string>>>
> = armorSetVariants;

const FIND_ARMOR_SET_PREVIEW_CHARACTER = gql`
  query FindArmorSetPreviewCharacter($career: Career!) {
    characters(where: { careerLine: { eq: $career } }, first: 1) {
      nodes {
        id
        gender
      }
    }
  }
`;

/**
 * Fixed column widths, so every set table on the page lines up. With every
 * column shown (all 11 stats, level and renown) the tables still fit the
 * widescreen container (about 70rem) without scrolling.
 */
const signed = (value: number): string =>
  value > 0 ? `+${value}` : `${value}`;

const StatText = ({ line }: { line: ArmorSetStatLine }): ReactElement => {
  const { t } = useTranslation('enums');
  return (
    <>
      {signed(line.value * statMultiplier(line.stat))}
      {isPercentStat(line) ? '%' : ''} {t(`enums:stat.${line.stat}`)}
    </>
  );
};

const BonusText = ({ bonus }: { bonus: ArmorSetBonus }): ReactElement =>
  bonus.bonus.__typename === 'ItemStat' ? (
    <StatText line={bonus.bonus} />
  ) : (
    <>{bonus.bonus.description}</>
  );

export const ArmorSetPreview = ({
  career,
  set,
  image,
  fallback,
  pending,
  onPreview,
}: {
  career: Career;
  set: Pick<ArmorSetSummary, 'name'>;
  image?: string;
  fallback?: string;
  pending: boolean;
  onPreview: () => void;
}): ReactElement => {
  const { t } = useTranslation('pages');
  const [expanded, setExpanded] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closePreview = () => {
    setExpanded(false);
    opener.current?.focus();
  };
  useEffect(() => {
    if (expanded) closeButton.current?.focus();
  }, [expanded]);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const source = useFallback ? fallback : image;
  useEffect(() => {
    setExpanded(false);
    setImageLoaded(false);
    setImageFailed(false);
    setUseFallback(false);
  }, [image, fallback]);
  const careerName = t(`enums:career.${career}`);
  const imageAlt = t('armorSets.previewImageAlt', {
    set: set.name,
    career: careerName,
  });

  return (
    <aside className="armor-set-preview-column">
      {source && !imageFailed ? (
        <button
          className="armor-set-preview-image-button"
          ref={opener}
          type="button"
          aria-label={t('armorSets.enlargePreview')}
          aria-busy={!imageLoaded}
          onClick={() => setExpanded(true)}
        >
          <span className="armor-set-preview-image-frame">
            {!imageLoaded && (
              <span className="armor-set-preview-loading" role="status">
                <i className="armor-set-preview-spinner" aria-hidden="true" />
                {t('armorSets.previewImageLoading')}
              </span>
            )}
            <img
              className={imageLoaded ? 'is-loaded' : undefined}
              src={source}
              alt={imageAlt}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageLoaded(false);
                if (fallback && source !== fallback) {
                  setUseFallback(true);
                  return;
                }
                setImageFailed(true);
                setExpanded(false);
              }}
            />
          </span>
          <span className="armor-set-preview-enlarge" aria-hidden="true">
            <i className="fas fa-expand" />
          </span>
        </button>
      ) : (
        <div
          className="armor-set-preview-unavailable"
          role="img"
          aria-label={imageAlt}
        >
          <i className="fas fa-shield-halved" aria-hidden="true" />
          <span>{t('armorSets.previewImageUnavailable')}</span>
        </div>
      )}
      {ARMOR_SET_GEAR_PREVIEW_PUBLIC_RELEASED && (
        <button
          className="button is-small is-outlined armor-set-preview-action"
          type="button"
          disabled={pending}
          onClick={onPreview}
        >
          {pending ? t('armorSets.previewingSet') : t('armorSets.previewSet')}
        </button>
      )}
      {expanded && source && (
        <div
          className="armor-set-preview-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={imageAlt}
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreview();
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') closePreview();
            if (event.key === 'Tab') event.preventDefault();
          }}
        >
          <button
            className="button is-small armor-set-preview-close"
            ref={closeButton}
            type="button"
            aria-label={t('armorSets.closePreview')}
            onClick={closePreview}
          >
            ×
          </button>
          <img src={source} alt={imageAlt} />
        </div>
      )}
    </aside>
  );
};

const CostCell = ({
  price,
  currencies,
}: {
  price: number;
  currencies: readonly {
    count: number;
    item: { id: string; name: string; iconUrl: string };
  }[];
}): ReactElement => (
  <span className="armor-set-cost">
    {currencies.map(({ count, item }) => (
      <Link
        key={item.id}
        to={`/item/${item.id}`}
        className="armor-set-currency"
        title={`${count.toLocaleString()} ${item.name}`}
        aria-label={`${count.toLocaleString()} ${item.name}`}
      >
        {count}
        <img src={item.iconUrl} alt={item.name} loading="lazy" />
      </Link>
    ))}
    {price > 0 && <GoldPrice price={price} />}
  </span>
);

const ArmorSetTable = ({
  career,
  set: summary,
  image,
  fallback,
  layout,
  pending,
  onPreview,
}: {
  career: Career;
  set: ArmorSetSummary;
  image?: string;
  fallback?: string;
  layout: ArmorSetTableLayout;
  pending: boolean;
  onPreview: () => void;
}): ReactElement => {
  const { t } = useTranslation(['pages', 'enums']);
  const { statColumns, showRenown, showArmor, showOther, showCost } = layout;
  const [backId, setBackId] = useState<string>();
  const { backOptions } = summary;
  const selected =
    backOptions.find((piece) => piece.id === backId) ?? backOptions[0];
  const set =
    selected && selected !== backOptions[0]
      ? {
          ...summary,
          totals: sumTotals(
            summary.pieces.filter(
              (piece) => !backOptions.includes(piece) || piece === selected,
            ),
            summary.statColumns,
          ),
        }
      : summary;
  const columnWidths = armorSetTableColumnWidths(layout);
  const title = armourSetDisplayLabel([set.name]);

  return (
    <article className="armor-set" id={`set-${set.id}`}>
      <div className="armor-set-preview-layout">
        <ArmorSetPreview
          career={career}
          set={{ name: title }}
          image={image}
          fallback={fallback}
          pending={pending}
          onPreview={onPreview}
        />
        <div className="armor-set-details">
          <header className="armor-set-header">
            <h3>{title}</h3>
            <span className="armor-set-meta">
              {t('pages:armorSets.setLevel', { level: set.level })}
              {' · '}
              {t('pages:armorSets.levelRequirement', {
                level: set.levelRequirement,
              })}
              {set.renownRankRequirement > 0 &&
                ` · ${t('pages:armorSets.renownRequirement', {
                  rank: set.renownRankRequirement,
                })}`}
              {' · '}
              {t('pages:armorSets.pieceCount', {
                count: set.pieces.length - Math.max(0, backOptions.length - 1),
              })}
            </span>
          </header>
          {backOptions.length > 1 && (
            <p className="armor-set-muted">{t('pages:armorSets.chooseBack')}</p>
          )}
          <div className="table-container">
            <table className="table is-narrow is-fullwidth armor-set-table">
              <colgroup>
                <col style={{ width: `${columnWidths.piece}%` }} />
                <col style={{ width: `${columnWidths.number}%` }} />
                {showRenown && (
                  <col style={{ width: `${columnWidths.number}%` }} />
                )}
                {showArmor && (
                  <col style={{ width: `${columnWidths.armor}%` }} />
                )}
                {statColumns.map((stat) => (
                  <col
                    key={stat}
                    style={{ width: `${columnWidths.number}%` }}
                  />
                ))}
                {showOther && (
                  <col style={{ width: `${columnWidths.other}%` }} />
                )}
                {showCost && <col style={{ width: `${columnWidths.cost}%` }} />}
              </colgroup>
              <thead>
                <tr>
                  <th>{t('pages:armorSets.piece')}</th>
                  <th className="has-text-right">
                    {t('pages:armorSets.level')}
                  </th>
                  {showRenown && (
                    <th className="has-text-right">
                      {t('pages:armorSets.renown')}
                    </th>
                  )}
                  {showArmor && (
                    <th className="has-text-right">
                      {t('pages:armorSets.armor')}
                    </th>
                  )}
                  {statColumns.map((stat) => (
                    <th key={stat} className="has-text-right">
                      <abbr title={t(`enums:stat.${stat}`)}>
                        {t(`pages:armorSets.statAbbreviation.${stat}`)}
                      </abbr>
                    </th>
                  ))}
                  {showOther && <th>{t('pages:armorSets.other')}</th>}
                  {showCost && (
                    <th className="armor-set-cost-cell">
                      {t('pages:armorSets.cost')}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {set.pieces.map((piece) => {
                  const cost = playerAccessibleItemOffers(
                    piece.soldByVendors?.nodes,
                  )[0];
                  return (
                    <tr key={piece.id}>
                      <td>
                        {backOptions.length > 1 &&
                          backOptions.includes(piece) && (
                            <input
                              type="radio"
                              name={`back-${set.id}`}
                              checked={selected === piece}
                              aria-label={t('pages:armorSets.includeBack', {
                                name: piece.name,
                              })}
                              onChange={() => setBackId(piece.id)}
                            />
                          )}
                        <ItemPopupTrigger
                          itemId={piece.id}
                          placement="right-start"
                          lazy
                        >
                          <Link
                            to={`/item/${piece.id}`}
                            className="armor-set-piece"
                          >
                            <img src={piece.iconUrl} alt="" loading="lazy" />
                            <span
                              className={itemNameClass({
                                ...piece,
                                itemSet: set.id,
                              })}
                            >
                              {piece.name}
                            </span>
                          </Link>
                        </ItemPopupTrigger>
                      </td>
                      <td className="has-text-right">
                        {piece.levelRequirement}
                      </td>
                      {showRenown && (
                        <td className="has-text-right">
                          {piece.renownRankRequirement || '–'}
                        </td>
                      )}
                      {showArmor && (
                        <td className="has-text-right">{piece.armor || '–'}</td>
                      )}
                      {statColumns.map((stat) => {
                        const value = piece.stats
                          .filter(
                            (line) =>
                              line.stat === stat && !isPercentStat(line),
                          )
                          .reduce((total, line) => total + line.value, 0);
                        return (
                          <td key={stat} className="has-text-right">
                            {value || '–'}
                          </td>
                        );
                      })}
                      {showOther && (
                        <td className="armor-set-other">
                          {piece.stats
                            .filter(
                              (line) =>
                                !statColumns.includes(line.stat) ||
                                isPercentStat(line),
                            )
                            .map((line) => (
                              <span key={`${line.stat}-${line.percentage}`}>
                                <StatText line={line} />
                              </span>
                            ))}
                        </td>
                      )}
                      {showCost && (
                        <td className="armor-set-cost-cell">
                          {cost ? (
                            <CostCell
                              price={cost.price}
                              currencies={cost.requiredItems}
                            />
                          ) : (
                            <span
                              className="armor-set-muted"
                              title={t('pages:armorSets.unknownCost')}
                            >
                              –
                            </span>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <th>{t('pages:armorSets.total')}</th>
                  <th className="has-text-right">{set.levelRequirement}</th>
                  {showRenown && (
                    <th className="has-text-right">
                      {set.renownRankRequirement || '–'}
                    </th>
                  )}
                  {showArmor && (
                    <th className="has-text-right">{set.totals.armor}</th>
                  )}
                  {statColumns.map((stat) => (
                    <th key={stat} className="has-text-right">
                      {set.totals.stats.get(stat) ?? '–'}
                    </th>
                  ))}
                  {showOther && (
                    <th className="armor-set-other">
                      {set.totals.otherStats.map((line) => (
                        <span key={`${line.stat}-${line.percentage}`}>
                          <StatText line={line} />
                        </span>
                      ))}
                    </th>
                  )}
                  {showCost && (
                    <th className="armor-set-cost-cell">
                      {set.totals.price === 0 &&
                      set.totals.currencies.length === 0 ? (
                        <span
                          className="armor-set-muted"
                          title={t('pages:armorSets.unknownCost')}
                        >
                          –
                        </span>
                      ) : (
                        <>
                          <CostCell
                            price={set.totals.price}
                            currencies={set.totals.currencies.map(
                              ({ count, ...item }) => ({ count, item }),
                            )}
                          />
                          {set.totals.costIncomplete && (
                            <abbr
                              className="armor-set-cost-partial"
                              title={t('pages:armorSets.costPartialTooltip')}
                              aria-label={t(
                                'pages:armorSets.costPartialTooltip',
                              )}
                            >
                              *
                            </abbr>
                          )}
                        </>
                      )}
                    </th>
                  )}
                </tr>
              </tfoot>
            </table>
          </div>
          {set.bonuses.length > 0 && (
            <ol className="armor-set-bonuses">
              {set.bonuses.map((bonus, index) => (
                <li key={`${bonus.itemsRequired}-${index}`}>
                  <span className="armor-set-bonus-threshold">
                    {t('pages:armorSets.bonusThreshold', {
                      count: bonus.itemsRequired,
                    })}
                  </span>
                  <span>
                    <BonusText bonus={bonus} />
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </article>
  );
};

/** Armor sets for one career, grouped by tier: a tab of the Equipment page. */
export const ArmorSetOverview = ({
  career,
}: {
  career?: Career;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const navigate = useNavigate();
  const { loading, error, data } = useQuery<
    ArmorSetOverviewQuery,
    ArmorSetOverviewQueryVariables
  >(
    ARMOR_SET_OVERVIEW,
    career
      ? {
          variables: { career, secondaryItem: sovereignSets[career].item },
          // Some vendor offers need items the API can't resolve; keep the
          // partial data and only report a failure when nothing loaded.
          errorPolicy: 'all',
        }
      : skipToken,
  );
  const [findPreviewCharacter, previewCharacterSearch] =
    useLazyQuery<FindArmorSetPreviewCharacterQuery>(
      FIND_ARMOR_SET_PREVIEW_CHARACTER,
      { fetchPolicy: 'network-only' },
    );
  const [previewingSetId, setPreviewingSetId] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState(false);
  const [gender, setGender] = useState<'MALE' | 'FEMALE'>('MALE');
  const { hash } = useLocation();
  // Tier links can be shared, but the sections only exist once data has loaded.
  useEffect(() => {
    if (!loading && hash)
      document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [loading, hash]);
  const tiers =
    career && data
      ? summarizeArmorSets(
          withSecondarySovereign(
            data.armorSets,
            career,
            data.secondary?.itemSet,
          ),
          career,
        )
      : [];
  // One shared column layout keeps every set's table aligned on the page.
  const allSets = tiers.flatMap(({ sets }) => sets);
  const layout = armorSetTableLayout(allSets);
  const previewSet = async (set: ArmorSetSummary) => {
    if (!career) return;
    setPreviewingSetId(set.id);
    setPreviewError(false);
    try {
      const result = await findPreviewCharacter({
        variables: { career },
      });
      const character = result.data?.characters?.nodes?.[0];
      if (!character) {
        setPreviewError(true);
        return;
      }
      void navigate(
        armorSetGearPreviewUrl(character.id, career, character.gender, set),
      );
    } catch {
      setPreviewError(true);
    } finally {
      setPreviewingSetId(null);
    }
  };

  if (!career) {
    return (
      <WarhammerFilterPanel className="equipment-sets-empty">
        <p>{t('pages:armorSets.selectCareerPrompt')}</p>
      </WarhammerFilterPanel>
    );
  }
  if (loading) return <progress className="progress" />;
  if (error && !data)
    return <ErrorMessage name={error.name} message={error.message} />;
  if (tiers.length === 0) {
    return <p className="armor-set-muted">{t('pages:armorSets.noSets')}</p>;
  }

  const available = variants[career];
  const selectedGender = available[gender]
    ? gender
    : available.MALE
      ? 'MALE'
      : 'FEMALE';
  const images = armorSetImages(allSets, career, available[selectedGender]);
  const fallbacks =
    originalGenders[career] === selectedGender
      ? armorSetImages(allSets, career, originalImages[career])
      : undefined;
  return (
    <div className="armor-sets-overview">
      {tiers.length > 1 && (
        <div className="armor-set-controls">
          <nav className="armor-sets-tier-nav">
            {tiers.map(({ tier, sets }) => (
              <a key={tier} href={`#tier-${tier}`}>
                {t('pages:armorSets.tier', { tier })}
                <span>{sets.length}</span>
              </a>
            ))}
          </nav>
          {!singleModelCareers.has(career) && (
            <div
              className="armor-set-gender"
              role="group"
              aria-label={t('pages:armorSets.previewGender')}
            >
              {(['MALE', 'FEMALE'] as const).map((model) => (
                <button
                  key={model}
                  type="button"
                  disabled={!available[model]}
                  title={
                    available[model]
                      ? undefined
                      : t('pages:armorSets.previewImageUnavailable')
                  }
                  aria-pressed={selectedGender === model}
                  onClick={() => setGender(model)}
                >
                  <i
                    aria-hidden="true"
                    className={
                      model === 'MALE' ? 'fas fa-mars' : 'fas fa-venus'
                    }
                  />
                  {model === 'MALE'
                    ? t('pages:armorSets.male')
                    : t('pages:armorSets.female')}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {previewError && (
        <p className="help is-danger" role="alert">
          {t('pages:armorSets.previewSetError')}
        </p>
      )}
      {tiers.map(({ tier, sets }) => (
        <section key={tier} id={`tier-${tier}`} className="armor-sets-tier">
          <h2>
            {t('pages:armorSets.tier', { tier })}
            <span>{t('pages:armorSets.setCount', { count: sets.length })}</span>
          </h2>
          {sets.map((set) => (
            <ArmorSetTable
              career={career}
              key={set.id}
              set={set}
              image={images.get(set.id) ?? fallbacks?.get(set.id)}
              fallback={fallbacks?.get(set.id)}
              layout={layout}
              pending={
                previewingSetId === set.id || previewCharacterSearch.loading
              }
              onPreview={() => void previewSet(set)}
            />
          ))}
        </section>
      ))}
    </div>
  );
};
