import { gql } from '@apollo/client';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { GetMyCharacterInfluenceQuery } from '@/__generated__/graphql';
import { useSignedInQuery } from '@/auth/useSignedInQuery';
import { ErrorMessage } from '@/components/global/ErrorMessage';

export const MY_CHARACTER_INFLUENCE = gql`
  query GetMyCharacterInfluence($id: ID!) {
    me {
      character(id: $id) {
        influences {
          influence
          tier1Claimed
          tier2Claimed
          tier3Claimed
          chapter {
            id
            name
            tier1Influence
            tier2Influence
            tier3Influence
            warJournalEntries {
              id
              storyline {
                id
              }
            }
          }
        }
      }
    }
  }
`;

type Tier = 'claimed' | 'ready' | 'locked';

const tierState = (
  claimed: boolean,
  influence: number,
  needed: number,
): Tier => {
  if (claimed) {
    return 'claimed';
  }
  return influence >= needed ? 'ready' : 'locked';
};

const TIER_CLASS: Record<Tier, string | undefined> = {
  claimed: 'has-text-success',
  ready: 'has-text-warning',
  locked: undefined,
};

export const MyCharacterInfluence = ({ id }: { id: string }): ReactElement => {
  const { t } = useTranslation('pages');
  const { data, loading, error } =
    useSignedInQuery<GetMyCharacterInfluenceQuery>(MY_CHARACTER_INFLUENCE, {
      variables: { id },
    });

  if (loading) {
    return <progress className="progress" />;
  }
  if (error != null) {
    return <ErrorMessage name={error.name} message={error.message} />;
  }

  // Influence in a chapter the world no longer has means nothing to show.
  const influences = (data?.me.character?.influences ?? []).filter(
    (entry) => entry.chapter != null,
  );
  if (influences.length === 0) {
    return <p>{t('myCharacter.influence.none')}</p>;
  }

  return (
    <table className="table is-fullwidth is-striped is-narrow">
      <thead>
        <tr>
          <th>{t('myCharacter.influence.chapter')}</th>
          <th>{t('myCharacter.influence.influence')}</th>
          {[1, 2, 3].map((tier) => (
            <th key={tier}>{t('myCharacter.influence.tier', { tier })}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {influences.map((entry, index) => {
          const chapter = entry.chapter;
          const tiers =
            chapter == null
              ? []
              : [
                  {
                    claimed: entry.tier1Claimed,
                    needed: chapter.tier1Influence,
                  },
                  {
                    claimed: entry.tier2Claimed,
                    needed: chapter.tier2Influence,
                  },
                  {
                    claimed: entry.tier3Claimed,
                    needed: chapter.tier3Influence,
                  },
                ];
          const max = chapter?.tier3Influence ?? 0;
          // The server doesn't always stop counting at the chapter's last
          // reward.
          const influence =
            max > 0 ? Math.min(entry.influence, max) : entry.influence;
          // A chapter's influence is earned in its War Journal entry.
          const journalEntry = chapter?.warJournalEntries[0];
          const name = chapter?.name ?? '?';

          return (
            <tr key={chapter?.id ?? `#${index}`}>
              <td>
                {journalEntry == null ? (
                  name
                ) : (
                  <Link
                    to={`/storylines/${journalEntry.storyline.id}/${journalEntry.id}`}
                  >
                    {name}
                  </Link>
                )}
              </td>
              <td>
                {max > 0 ? (
                  <>
                    <progress
                      className="progress is-small is-primary mb-1"
                      value={influence}
                      max={max}
                    />
                    {influence} / {max}
                  </>
                ) : (
                  influence
                )}
              </td>
              {tiers.map(({ claimed, needed }, tier) => {
                const state = tierState(claimed, influence, needed);
                return (
                  <td key={tier} className={TIER_CLASS[state]}>
                    {t(`myCharacter.influence.${state}`)}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
