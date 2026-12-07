import { gql } from '@apollo/client';
import { format } from 'date-fns';
import type { ReactElement, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';
import type { GetMyCharacterQuery } from '@/__generated__/graphql';
import { isAuthError, useSignedInQuery } from '@/auth/useSignedInQuery';
import { CareerIcon } from '@/components/CareerIcon';
import { GoldPrice } from '@/components/GoldPrice';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import '@/components/global/WarhammerProfileStyles.scss';
import { MyCharacterInfluence } from '@/components/me/MyCharacterInfluence';
import { MyCharacterItems } from '@/components/me/MyCharacterItems';
import { MyCharacterQuests } from '@/components/me/MyCharacterQuests';
import { MyCharacterTome } from '@/components/me/MyCharacterTome';
import { SignInPanel } from '@/components/me/SignInPanel';

export const MY_CHARACTER = gql`
  query GetMyCharacter($id: ID!) {
    me {
      character(id: $id) {
        character {
          id
          name
          career
          level
          renownRank
        }
        money
        playedTime
        xp
        xpForLevel
        restXp
        renown
        renownForRank
        backpackSlots
        bankSlots
        lastLoggedIn
        online
      }
    }
  }
`;

export type MyCharacterTab = 'items' | 'quests' | 'influence' | 'tome';

const TABS: MyCharacterTab[] = ['items', 'quests', 'influence', 'tome'];

const Stat = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}): ReactElement => (
  <div className="column is-one-third-desktop is-half-tablet">
    <p className="heading">{label}</p>
    <div>{children}</div>
  </div>
);

const Progress = ({
  value,
  max,
}: {
  value: number;
  max: number | null | undefined;
}): ReactElement =>
  max == null ? (
    <span>{value}</span>
  ) : (
    <>
      <progress
        className="progress is-small is-primary mb-1"
        value={Math.min(value, max)}
        max={max}
      />
      <span>
        {value} / {max}
      </span>
    </>
  );

export const MyCharacter = ({ tab }: { tab: MyCharacterTab }): ReactElement => {
  const { t } = useTranslation('pages');
  const { id = '' } = useParams();
  const { session, signIn, data, loading, error, code } =
    useSignedInQuery<GetMyCharacterQuery>(MY_CHARACTER, { variables: { id } });

  if (session == null) {
    return <SignInPanel heading={t('myCharacters.title')} onSignIn={signIn} />;
  }

  const owned = data?.me.character;
  const character = owned?.character;
  const hours = Math.floor((owned?.playedTime ?? 0) / 3600);
  const minutes = Math.floor(((owned?.playedTime ?? 0) % 3600) / 60);

  return (
    <div className="container is-max-widescreen mt-4">
      <nav className="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li>
            <Link to="/my-characters">{t('myCharacters.title')}</Link>
          </li>
          <li className="is-active">
            <Link to={`/my-characters/${id}`}>{character?.name ?? id}</Link>
          </li>
        </ul>
      </nav>
      <WarhammerPanel
        heading={
          character == null ? (
            t('myCharacter.title')
          ) : (
            <span className="icon-text">
              <CareerIcon career={character.career} />
              {character.name}
            </span>
          )
        }
        headingContent={
          character != null && (
            <Link className="button" to={`/character/${character.id}`}>
              {t('myCharacter.publicProfile')}
            </Link>
          )
        }
      >
        {loading && <progress className="progress" />}
        {error != null && !isAuthError(code) && (
          <ErrorMessage name={error.name} message={error.message} />
        )}
        {data != null && owned == null && <p>{t('myCharacter.notYours')}</p>}
        {owned != null && character != null && (
          <div className="columns is-multiline">
            <Stat label={t('myCharacter.level', { level: character.level })}>
              <Progress value={owned.xp} max={owned.xpForLevel} />
              {owned.restXp > 0 && (
                <div className="is-size-7">
                  {t('myCharacter.restXp', { restXp: owned.restXp })}
                </div>
              )}
            </Stat>
            <Stat
              label={t('myCharacter.renownRank', {
                renownRank: character.renownRank,
              })}
            >
              <Progress value={owned.renown} max={owned.renownForRank} />
            </Stat>
            <Stat label={t('myCharacter.money')}>
              {owned.money === 0 ? '0' : <GoldPrice price={owned.money} />}
            </Stat>
            <Stat label={t('myCharacter.playedTime')}>
              {t('myCharacter.playedTimeValue', { hours, minutes })}
            </Stat>
            <Stat label={t('myCharacter.slots')}>
              {t('myCharacter.slotsValue', {
                backpack: owned.backpackSlots,
                bank: owned.bankSlots,
              })}
            </Stat>
            <Stat label={t('myCharacter.lastLoggedIn')}>
              {owned.online ? (
                <span className="tag is-success">
                  {t('myCharacter.online')}
                </span>
              ) : owned.lastLoggedIn == null ? (
                t('myCharacter.never')
              ) : (
                format(new Date(owned.lastLoggedIn), 'PPp')
              )}
            </Stat>
          </div>
        )}
      </WarhammerPanel>
      {owned != null && (
        <>
          <nav
            className="tabs is-boxed warhammer-profile-tabs mt-4"
            aria-label={t('myCharacter.sections')}
          >
            <ul>
              {TABS.map((option) => (
                <li
                  className={option === tab ? 'is-active' : undefined}
                  key={option}
                >
                  <Link
                    to={
                      option === 'items'
                        ? `/my-characters/${id}`
                        : `/my-characters/${id}/${option}`
                    }
                    aria-current={option === tab ? 'page' : undefined}
                  >
                    <span className="warhammer-tab-label">
                      {t(`myCharacter.tab.${option}`)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <WarhammerPanel>
            {tab === 'items' && <MyCharacterItems id={id} />}
            {tab === 'quests' && <MyCharacterQuests id={id} />}
            {tab === 'influence' && <MyCharacterInfluence id={id} />}
            {tab === 'tome' && <MyCharacterTome id={id} />}
          </WarhammerPanel>
        </>
      )}
    </div>
  );
};
