import { gql } from '@apollo/client';
import { Fragment, type ReactElement, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { GetMyCharacterTomeQuery } from '@/__generated__/graphql';
import { useSignedInQuery } from '@/auth/useSignedInQuery';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { QueryPagination } from '@/components/global/QueryPagination';

export const MY_CHARACTER_TOME = gql`
  query GetMyCharacterTome(
    $id: ID!
    $first: Int
    $after: String
    $last: Int
    $before: String
  ) {
    me {
      character(id: $id) {
        tomeUnlocks(
          first: $first
          after: $after
          last: $last
          before: $before
        ) {
          totalCount
          pageInfo {
            hasNextPage
            hasPreviousPage
            startCursor
            endCursor
          }
          nodes {
            id
            name
            description
            myCharacters {
              id
              name
            }
          }
        }
      }
    }
  }
`;

export const MyCharacterTome = ({ id }: { id: string }): ReactElement => {
  const { t } = useTranslation('pages');
  const [perPage, setPerPage] = useState(25);
  const { data, loading, error, refetch } =
    useSignedInQuery<GetMyCharacterTomeQuery>(MY_CHARACTER_TOME, {
      variables: { id, first: perPage },
    });

  if (loading) {
    return <progress className="progress" />;
  }
  if (error != null) {
    return <ErrorMessage name={error.name} message={error.message} />;
  }

  const tomeUnlocks = data?.me.character?.tomeUnlocks;
  const unlocks = tomeUnlocks?.nodes ?? [];
  if (tomeUnlocks == null || tomeUnlocks.totalCount === 0) {
    return <p>{t('myCharacter.tome.none')}</p>;
  }

  return (
    <>
      <p className="mb-3">
        {t('myCharacter.tome.count', { count: tomeUnlocks.totalCount })}
      </p>
      <table className="table is-fullwidth is-striped is-narrow">
        <thead>
          <tr>
            <th>{t('myCharacter.tome.entry')}</th>
            <th>{t('myCharacter.tome.description')}</th>
            <th>{t('myCharacter.tome.alsoUnlockedBy')}</th>
          </tr>
        </thead>
        <tbody>
          {unlocks.map((unlock) => (
            <tr key={unlock.id}>
              <td>{unlock.name}</td>
              <td>{unlock.description}</td>
              <td>
                {(unlock.myCharacters ?? [])
                  .filter((character) => character.id !== id)
                  .map((character, index) => (
                    <Fragment key={character.id}>
                      {index > 0 && ', '}
                      <Link to={`/profile/${character.id}/tome`}>
                        {character.name}
                      </Link>
                    </Fragment>
                  ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <QueryPagination
        layout="footer"
        paginationId="my-character-tome"
        pageInfo={tomeUnlocks.pageInfo}
        totalCount={tomeUnlocks.totalCount}
        perPage={perPage}
        onPerPageChange={setPerPage}
        refetch={refetch}
      />
    </>
  );
};
