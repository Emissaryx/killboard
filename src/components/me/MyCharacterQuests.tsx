import { gql } from '@apollo/client';
import { format } from 'date-fns';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { GetMyCharacterQuestsQuery } from '@/__generated__/graphql';
import { useSignedInQuery } from '@/auth/useSignedInQuery';
import { ErrorMessage } from '@/components/global/ErrorMessage';

export const MY_CHARACTER_QUESTS = gql`
  query GetMyCharacterQuests($id: ID!) {
    me {
      character(id: $id) {
        quests {
          done
          completedAt
          quest {
            id
            name
          }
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
  }
`;

type CharacterQuest = NonNullable<
  GetMyCharacterQuestsQuery['me']['character']
>['quests'][number];

const QuestName = ({ quest }: { quest: CharacterQuest }): ReactElement =>
  quest.quest == null ? (
    <span>?</span>
  ) : (
    <Link to={`/quest/${quest.quest.id}`}>{quest.quest.name}</Link>
  );

export const MyCharacterQuests = ({ id }: { id: string }): ReactElement => {
  const { t } = useTranslation('pages');
  const { data, loading, error } = useSignedInQuery<GetMyCharacterQuestsQuery>(
    MY_CHARACTER_QUESTS,
    { variables: { id } },
  );

  if (loading) {
    return <progress className="progress" />;
  }
  if (error != null) {
    return <ErrorMessage name={error.name} message={error.message} />;
  }

  const quests = data?.me.character?.quests ?? [];
  const active = quests.filter((quest) => !quest.done);
  const done = quests.filter((quest) => quest.done);

  return (
    <>
      <section className="mb-5">
        <h3 className="title is-6 mb-2">
          {t('myCharacter.quests.active', { count: active.length })}
        </h3>
        {active.length === 0 ? (
          <p>{t('myCharacter.quests.noneActive')}</p>
        ) : (
          <table className="table is-fullwidth is-striped is-narrow">
            <thead>
              <tr>
                <th>{t('myCharacter.quests.quest')}</th>
                <th>{t('myCharacter.quests.objectives')}</th>
              </tr>
            </thead>
            <tbody>
              {active.map((quest, index) => (
                <tr key={quest.quest?.id ?? `#${index}`}>
                  <td>
                    <QuestName quest={quest} />
                  </td>
                  <td>
                    {quest.objectives.map((objective, objectiveIndex) => (
                      <div
                        key={objectiveIndex}
                        className={
                          objective.count >= objective.objective.count
                            ? 'has-text-success'
                            : undefined
                        }
                      >
                        {objective.objective.description}{' '}
                        {t('myCharacter.quests.progress', {
                          count: objective.count,
                          needed: objective.objective.count,
                        })}
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <section>
        <h3 className="title is-6 mb-2">
          {t('myCharacter.quests.done', { count: done.length })}
        </h3>
        {done.length === 0 ? (
          <p>{t('myCharacter.quests.noneDone')}</p>
        ) : (
          <table className="table is-fullwidth is-striped is-narrow">
            <thead>
              <tr>
                <th>{t('myCharacter.quests.quest')}</th>
                <th>{t('myCharacter.quests.completedAt')}</th>
              </tr>
            </thead>
            <tbody>
              {done.map((quest, index) => (
                <tr key={quest.quest?.id ?? `#${index}`}>
                  <td>
                    <QuestName quest={quest} />
                  </td>
                  <td>
                    {quest.completedAt == null
                      ? '—'
                      : format(new Date(quest.completedAt), 'PPp')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
};
