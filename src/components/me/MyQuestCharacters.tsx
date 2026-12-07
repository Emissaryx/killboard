import { gql } from '@apollo/client';
import { format } from 'date-fns';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { GetMyQuestCharactersQuery } from '@/__generated__/graphql';
import { useSignedInQuery } from '@/auth/useSignedInQuery';
import { CareerIcon } from '@/components/CareerIcon';

export const MY_QUEST_CHARACTERS = gql`
  query GetMyQuestCharacters($id: ID!) {
    quest(id: $id) {
      id
      myCharacters {
        character {
          id
          name
          career
        }
        done
        completedAt
        objectives {
          count
          objective {
            description
            count
          }
        }
      }
    }
  }
`;

/** On a quest's page, which of the signed-in user's characters have it, and how far they got. */
export const MyQuestCharacters = ({
  questId,
}: {
  questId: string;
}): ReactElement | null => {
  const { t } = useTranslation('pages');
  const { session, data } = useSignedInQuery<GetMyQuestCharactersQuery>(
    MY_QUEST_CHARACTERS,
    { variables: { id: questId } },
  );

  const characters = data?.quest?.myCharacters;
  if (session == null || characters == null) {
    return null;
  }

  return (
    <>
      <div className="is-size-4 is-family-secondary has-text-info mt-3">
        {t('myLookups.yourCharacters')}
      </div>
      {characters.length === 0 ? (
        <p>{t('myLookups.noQuest')}</p>
      ) : (
        <ul>
          {characters.map((entry) => (
            <li key={entry.character.id} className="mb-2">
              <span className="icon-text">
                <CareerIcon career={entry.character.career} />
                <Link to={`/my-characters/${entry.character.id}/quests`}>
                  {entry.character.name}
                </Link>
              </span>
              {': '}
              {entry.done &&
                (entry.completedAt == null
                  ? t('myLookups.completed')
                  : t('myLookups.completedAt', {
                      date: format(new Date(entry.completedAt), 'PPp'),
                    }))}
              {!entry.done &&
                entry.objectives
                  .map(
                    (objective) =>
                      `${objective.objective.description} ${t(
                        'myCharacter.quests.progress',
                        {
                          count: objective.count,
                          needed: objective.objective.count,
                        },
                      )}`,
                  )
                  .join(', ')}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
