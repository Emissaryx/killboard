import { gql } from '@apollo/client';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import type { GetMyCharacterTomeQuery } from '@/__generated__/graphql';
import { useSignedInQuery } from '@/auth/useSignedInQuery';
import { ErrorMessage } from '@/components/global/ErrorMessage';

export const MY_CHARACTER_TOME = gql`
  query GetMyCharacterTome($id: ID!) {
    me {
      character(id: $id) {
        tomeUnlocks {
          id
          name
          description
        }
      }
    }
  }
`;

export const MyCharacterTome = ({ id }: { id: string }): ReactElement => {
  const { t } = useTranslation('pages');
  const { data, loading, error } = useSignedInQuery<GetMyCharacterTomeQuery>(
    MY_CHARACTER_TOME,
    { variables: { id } },
  );

  if (loading) {
    return <progress className="progress" />;
  }
  if (error != null) {
    return <ErrorMessage name={error.name} message={error.message} />;
  }

  const unlocks = data?.me.character?.tomeUnlocks ?? [];
  if (unlocks.length === 0) {
    return <p>{t('myCharacter.tome.none')}</p>;
  }

  return (
    <>
      <p className="mb-3">
        {t('myCharacter.tome.count', { count: unlocks.length })}
      </p>
      <table className="table is-fullwidth is-striped is-narrow">
        <thead>
          <tr>
            <th>{t('myCharacter.tome.entry')}</th>
            <th>{t('myCharacter.tome.description')}</th>
          </tr>
        </thead>
        <tbody>
          {unlocks.map((unlock) => (
            <tr key={unlock.id}>
              <td>{unlock.name}</td>
              <td>{unlock.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};
