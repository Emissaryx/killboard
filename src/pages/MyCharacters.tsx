import { CombinedGraphQLErrors, gql } from '@apollo/client';
import { useApolloClient, useQuery } from '@apollo/client/react';
import { type ReactElement, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router';
import type { GetMyCharactersQuery } from '@/__generated__/graphql';
import { refreshSession } from '@/auth/auth';
import { useAuth } from '@/auth/useAuth';
import { CareerIcon } from '@/components/CareerIcon';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import '@/components/global/WarhammerProfileStyles.scss';

export const MY_CHARACTERS = gql`
  query GetMyCharacters {
    me {
      gameAccounts {
        name
        characters {
          id
          name
          career
          level
          renownRank
        }
      }
    }
  }
`;

type MyCharacter =
  GetMyCharactersQuery['me']['gameAccounts'][number]['characters'][number];

type View = 'accounts' | 'all';

const CharacterTable = ({
  characters,
}: {
  characters: readonly MyCharacter[];
}): ReactElement => {
  const { t } = useTranslation('pages');

  return (
    <table className="table is-fullwidth is-striped is-hoverable">
      <thead>
        <tr>
          <th>{t('myCharacters.name')}</th>
          <th className="has-text-right">{t('myCharacters.level')}</th>
          <th className="has-text-right">{t('myCharacters.renownRank')}</th>
        </tr>
      </thead>
      <tbody>
        {characters.map((character) => (
          <tr key={character.id}>
            <td>
              <span className="icon-text">
                <CareerIcon career={character.career} />
                <Link to={`/character/${character.id}`}>{character.name}</Link>
              </span>
            </td>
            <td className="has-text-right">{character.level}</td>
            <td className="has-text-right">{character.renownRank}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const errorCode = (error: unknown): unknown =>
  CombinedGraphQLErrors.is(error)
    ? error.errors[0]?.extensions?.code
    : undefined;

export const MyCharacters = (): ReactElement => {
  const { t } = useTranslation(['pages', 'common']);
  const client = useApolloClient();
  const { session, signIn, signOut } = useAuth();
  const [search] = useSearchParams();
  const view: View = search.get('view') === 'all' ? 'all' : 'accounts';

  const { data, loading, error } = useQuery<GetMyCharactersQuery>(
    MY_CHARACTERS,
    {
      skip: session == null,
      context: { auth: true },
      // Never show one user's characters to the next one signing in here.
      fetchPolicy: 'network-only',
    },
  );

  const code = errorCode(error);

  // The account service no longer accepts the token: sign in again.
  useEffect(() => {
    if (code === 'AUTH_NOT_AUTHENTICATED' || code === 'AUTH_NOT_AUTHORIZED') {
      signOut();
    }
  }, [code, signOut]);

  // Show the signed-out view as soon as the token runs out.
  useEffect(() => {
    if (session == null) {
      return undefined;
    }
    const timer = setTimeout(
      refreshSession,
      Math.max(0, session.expiresAt - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [session]);

  const handleSignOut = () => {
    signOut();
    client.cache.evict({ fieldName: 'me' });
    client.cache.gc();
  };

  if (session == null) {
    return (
      <div className="container is-max-widescreen mt-4">
        <WarhammerPanel heading={t('pages:myCharacters.title')}>
          <p className="mb-4">{t('pages:myCharacters.signInPrompt')}</p>
          <button type="button" className="button" onClick={signIn}>
            {t('pages:myCharacters.signIn')}
          </button>
        </WarhammerPanel>
      </div>
    );
  }

  const accounts = data?.me.gameAccounts ?? [];
  const allCharacters = accounts
    .flatMap((account) => account.characters)
    .toSorted((a, b) => a.name.localeCompare(b.name));
  const grouped = accounts.length > 1 && view === 'accounts';

  return (
    <div className="container is-max-widescreen mt-4">
      <WarhammerPanel
        heading={t('pages:myCharacters.title')}
        headingContent={
          <button type="button" className="button" onClick={handleSignOut}>
            {t('pages:myCharacters.signOut')}
          </button>
        }
      >
        {loading && <progress className="progress" />}
        {code === 'GAME_ACCOUNTS_UNAVAILABLE' && (
          <div className="notification is-warning">
            {t('pages:myCharacters.accountsUnavailable')}
          </div>
        )}
        {error != null &&
          code !== 'GAME_ACCOUNTS_UNAVAILABLE' &&
          code !== 'AUTH_NOT_AUTHENTICATED' &&
          code !== 'AUTH_NOT_AUTHORIZED' && (
            <ErrorMessage name={error.name} message={error.message} />
          )}
        {accounts.length > 1 && (
          <nav
            className="tabs is-boxed warhammer-profile-tabs"
            aria-label={t('pages:myCharacters.views')}
          >
            <ul>
              {(['accounts', 'all'] as const).map((option) => (
                <li
                  className={option === view ? 'is-active' : undefined}
                  key={option}
                >
                  <Link
                    to={option === 'all' ? '?view=all' : '?'}
                    aria-current={option === view ? 'page' : undefined}
                  >
                    <span className="warhammer-tab-label">
                      {t(`pages:myCharacters.view.${option}`)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {data != null && allCharacters.length === 0 && !grouped && (
          <p>{t('pages:myCharacters.noCharacters')}</p>
        )}
        {grouped &&
          accounts.map((account, index) => (
            <section className="mb-5" key={account.name ?? `#${index}`}>
              <h3 className="title is-6 mb-2">
                {account.name ??
                  t('pages:myCharacters.unnamedAccount', { number: index + 1 })}
              </h3>
              {account.characters.length > 0 ? (
                <CharacterTable characters={account.characters} />
              ) : (
                <p>{t('pages:myCharacters.noCharactersOnAccount')}</p>
              )}
            </section>
          ))}
        {!grouped && allCharacters.length > 0 && (
          <CharacterTable characters={allCharacters} />
        )}
      </WarhammerPanel>
    </div>
  );
};
