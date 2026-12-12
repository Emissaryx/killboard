import { gql } from '@apollo/client';
import { type ReactElement, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router';
import type { GetMyYearInReviewCharactersQuery } from '@/__generated__/graphql';
import { isAuthError, useSignedInQuery } from '@/auth/useSignedInQuery';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { ShareSpread } from '@/components/character/yearInReview/ShareSpread';
import { WarhammerSelect } from '@/components/global/WarhammerFormControls';
import {
  ACCOUNT_PATH,
  AccountYearInReview,
  characterReviewPath,
} from '@/components/character/yearInReview/AccountYearInReview';
import { CharacterYearInReview } from '@/components/character/yearInReview/CharacterYearInReview';
import { YEAR_IN_REVIEW_YEAR } from '@/components/character/yearInReview/yearInReviewStats';
import '@/components/character/yearInReview/CharacterYearInReview.scss';

export const MY_YEAR_IN_REVIEW_CHARACTERS = gql`
  query GetMyYearInReviewCharacters {
    me {
      gameAccounts {
        name
      }
      characters {
        id
        name
        career
        level
        renownRank
      }
    }
  }
`;

const ALL = 'all';

/**
 * The signed-in player's year: all their characters together, or one of them
 * at `/profile/year-in-review/:position`. A character is addressed by its
 * place on the account, oldest first, rather than its id, so the address
 * doesn't name the character.
 */
export const MyYearInReview = (): ReactElement => {
  const { t, i18n } = useTranslation(['pages']);
  const { position } = useParams();
  const navigate = useNavigate();
  const year = YEAR_IN_REVIEW_YEAR;

  const { session, signIn, data, loading, error, code } =
    useSignedInQuery<GetMyYearInReviewCharactersQuery>(
      MY_YEAR_IN_REVIEW_CHARACTERS,
    );
  // Oldest first, so a new character doesn't move the others' addresses.
  const characters = useMemo(
    () =>
      data?.me.characters.toSorted((a, b) => Number(a.id) - Number(b.id)) ??
      null,
    [data],
  );

  if (session == null) {
    return (
      <div className="container is-max-widescreen mt-4">
        <WarhammerPanel
          heading={t('pages:yearInReview.account.title', { year })}
        >
          <p className="mb-4">
            {t('pages:yearInReview.account.signInPrompt', { year })}
          </p>
          <button type="button" className="button" onClick={signIn}>
            {t('pages:myCharacters.signIn')}
          </button>
        </WarhammerPanel>
      </div>
    );
  }

  // The game's account names, as the tome names the one it belongs to.
  const accountNames =
    data?.me.gameAccounts.flatMap((account) => account.name ?? []) ?? [];
  const accountName =
    accountNames.length > 0
      ? new Intl.ListFormat(i18n.language, { type: 'conjunction' }).format(
          accountNames,
        )
      : null;

  const selected =
    position == null || characters == null || !/^[1-9]\d*$/.test(position)
      ? null
      : (characters[Number(position) - 1] ?? null);

  const title = selected
    ? t('pages:yearInReview.account.characterTitle', {
        name: selected.name,
        year,
      })
    : t('pages:yearInReview.account.title', { year });

  return (
    <div className="container is-max-widescreen mt-4 character-year-in-review my-year-in-review">
      <div className="year-in-review-header">
        <h2 className="year-in-review-title">{title}</h2>
        {characters != null && characters.length > 0 && (
          <div className="year-in-review-switcher">
            {position != null && (
              <Link to={ACCOUNT_PATH}>
                {t('pages:yearInReview.account.back')}
              </Link>
            )}
            {characters.length > 1 && (
              <WarhammerSelect
                id="year-in-review-character"
                label={t('pages:yearInReview.account.character')}
                hideLabel
                layout="inline"
                value={selected?.id ?? ALL}
                options={[
                  { value: ALL, label: t('pages:yearInReview.account.all') },
                  ...characters.map((c) => ({ value: c.id, label: c.name })),
                ]}
                onChange={(value) =>
                  navigate(
                    value === ALL
                      ? ACCOUNT_PATH
                      : characterReviewPath(
                          characters.findIndex((c) => c.id === value) + 1,
                        ),
                  )
                }
              />
            )}
            <ShareSpread caption={title} year={year} />
          </div>
        )}
      </div>

      {/* Only before the book opens: fetching the characters again later
          changes nothing in it, and a bar above it would push it down. */}
      {loading && characters == null && (
        <progress className="progress is-warning" />
      )}
      {error != null && !isAuthError(code) && (
        <ErrorMessage name={error.name} message={error.message} />
      )}

      {characters != null && characters.length === 0 && (
        <WarhammerPanel className="year-in-review-quiet">
          <p>{t('pages:myCharacters.noCharacters')}</p>
        </WarhammerPanel>
      )}

      {characters != null && position != null && selected == null && (
        <WarhammerPanel className="year-in-review-quiet">
          <p className="mb-3">{t('pages:yearInReview.account.notYours')}</p>
          <Link to={ACCOUNT_PATH}>{t('pages:yearInReview.account.back')}</Link>
        </WarhammerPanel>
      )}

      {selected && (
        <CharacterYearInReview
          key={selected.id}
          character={selected}
          back={ACCOUNT_PATH}
        />
      )}

      {characters != null && characters.length > 0 && position == null && (
        <AccountYearInReview
          characters={characters}
          name={accountName}
          year={year}
        />
      )}
    </div>
  );
};
