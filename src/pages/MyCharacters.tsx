import { CombinedGraphQLErrors, gql } from '@apollo/client';
import { useApolloClient, useQuery } from '@apollo/client/react';
import { type ReactElement, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { GetMyCharactersQuery } from '@/__generated__/graphql';
import { refreshSession } from '@/auth/auth';
import { useAuth } from '@/auth/useAuth';
import { CareerIcon } from '@/components/CareerIcon';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';

export const MY_CHARACTERS = gql`
  query GetMyCharacters {
    me {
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

const errorCode = (error: unknown): unknown =>
  CombinedGraphQLErrors.is(error)
    ? error.errors[0]?.extensions?.code
    : undefined;

export const MyCharacters = (): ReactElement => {
  const { t } = useTranslation(['pages', 'common']);
  const client = useApolloClient();
  const { session, signIn, signOut } = useAuth();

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

  const characters = data?.me.characters ?? [];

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
        {data != null && characters.length === 0 && (
          <p>{t('pages:myCharacters.noCharacters')}</p>
        )}
        {characters.length > 0 && (
          <table className="table is-fullwidth is-striped is-hoverable">
            <thead>
              <tr>
                <th>{t('pages:myCharacters.name')}</th>
                <th className="has-text-right">
                  {t('pages:myCharacters.level')}
                </th>
                <th className="has-text-right">
                  {t('pages:myCharacters.renownRank')}
                </th>
              </tr>
            </thead>
            <tbody>
              {characters.map((character) => (
                <tr key={character.id}>
                  <td>
                    <span className="icon-text">
                      <CareerIcon career={character.career} />
                      <Link to={`/character/${character.id}`}>
                        {character.name}
                      </Link>
                    </span>
                  </td>
                  <td className="has-text-right">{character.level}</td>
                  <td className="has-text-right">{character.renownRank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </WarhammerPanel>
    </div>
  );
};
