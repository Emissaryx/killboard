import { useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { Link } from 'react-router';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { getCareerRealm } from '@/components/kill/careerRealm';
import { careerIcon } from '@/utils';
import type { TomeBackdrop, TomePage } from './YearInReviewTome';
import {
  dungeonLoadingScreens,
  scenarioLoadingScreens,
  zoneLoadingScreens,
} from './loadingScreens';
import {
  type MapPoint,
  type StoryFighter,
  type StoryKill,
  type StoryScenario,
  type WarStory,
} from './warStory';
import type { ServerYear } from './serverYear';
import { InitialParagraph } from './TomeInitial';
import { formatCompact, formatNumber } from './yearInReviewFormat';
import type { YearInReviewCharacterRef } from './yearInReviewStats';
import { playerName } from './playerName';

const KEY = 'pages:yearInReview.warStory';

const SKULL = '/images/maps/icons/skull_red.png';
const playerMarker = (character: YearInReviewCharacterRef): string =>
  getCareerRealm(character.career) === 'order'
    ? '/images/maps/icons/map/OrderPlayer.webp'
    : '/images/maps/icons/map/DestructionPlayer.webp';

type Pin = { point: MapPoint; icon: string };

/**
 * A zone's map as the tome draws one: the map inside the carved frame of
 * TomeWindowMapDef. Shows nothing when there is no picture of the zone.
 */
export const TomeMap = ({
  zoneId,
  label,
  pins,
}: {
  zoneId: string;
  label: string;
  pins: readonly Pin[];
}): ReactElement | null => {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return (
    <figure className="tome-map">
      <div className="tome-map-display">
        <img
          src={`/images/maps/${zoneId}.webp`}
          alt={label}
          onError={() => setMissing(true)}
        />
        {pins.map(({ point, icon }, index) => (
          <img
            // Pins don't move once drawn.
            // oxlint-disable-next-line react/no-array-index-key
            key={index}
            className="tome-map-pin"
            src={icon}
            alt=""
            style={{ left: `${point.left}%`, top: `${point.top}%` }}
          />
        ))}
      </div>
    </figure>
  );
};

const useWhen = () => {
  const { i18n } = useTranslation();
  return (time: Date): string =>
    new Intl.DateTimeFormat(i18n.language, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    }).format(time);
};

const CharacterName = ({
  character,
}: {
  character: YearInReviewCharacterRef;
}): ReactElement => (
  <Link to={`/character/${character.id}`}>{playerName(character.name)}</Link>
);

/** One of your own characters: their name, then their career's icon. */
const OwnName = ({
  character,
}: {
  character: YearInReviewCharacterRef;
}): ReactElement => {
  const { t } = useTranslation(['enums']);
  const career = t(`enums:career.${character.career}`);
  return (
    <span className="tome-story-name">
      <CharacterName character={character} />
      <img src={careerIcon(character.career)} alt={career} title={career} />
    </span>
  );
};

/** A foe: their career's icon, their name, then who they are. */
const Foe = ({ foe }: { foe: StoryFighter }): ReactElement => {
  const { t } = useTranslation(['pages', 'enums']);
  const career = t(`enums:career.${foe.character.career}`);
  return (
    <div className="year-in-review-spotlight tome-story-foe">
      <div>
        <span className="tome-story-name">
          <img
            src={careerIcon(foe.character.career)}
            alt={career}
            title={career}
          />
          <Link
            className="year-in-review-spotlight-name"
            to={`/character/${foe.character.id}`}
          >
            {playerName(foe.character.name)}
          </Link>
        </span>
        <span className="year-in-review-spotlight-count">
          {t('pages:yearInReview.tome.characterLine', {
            level: foe.level,
            career,
            renown: foe.renownRank,
          })}
        </span>
        {foe.guild && (
          <Link
            className="year-in-review-spotlight-count"
            to={`/guild/${foe.guild.id}`}
          >
            {foe.guild.name}
          </Link>
        )}
      </div>
    </div>
  );
};

/** A page of the story, titled as the review's other pages are. */
const StoryCard = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): ReactElement => (
  <WarhammerPanel
    as="article"
    heading={title}
    headingLevel="h3"
    className="year-in-review-card tome-story"
  >
    {children}
  </WarhammerPanel>
);

/** What the war story turns to first, for its prologue to lead into. */
export type StoryOpening = 'kill' | 'death' | 'scenario';

/**
 * Opens the war story before its first page, as a chapter of the War
 * Journal opens: the year's war, and what the whole server fought of it.
 */
export const StoryProloguePage = ({
  title,
  year,
  server,
}: {
  title: string;
  year: number;
  /** Left out when it could not be counted. */
  server: ServerYear | null;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const key = `${KEY}.prologue`;
  return (
    <StoryCard title={title}>
      <div className="tome-story-prologue">
        <InitialParagraph>{t(`${key}.opening`, { year })}</InitialParagraph>
      </div>
      {server && (
        <>
          <p className="tome-story-where">{t(`${key}.server`)}</p>
          <dl className="year-in-review-facts tome-story-facts">
            <div>
              <dt>{t(`${key}.kills`)}</dt>
              <dd>{formatNumber(server.kills)}</dd>
            </div>
            <div>
              <dt>{t(`${key}.scenarios`)}</dt>
              <dd>{formatNumber(server.scenarios)}</dd>
            </div>
            <div>
              <dt>{t(`${key}.dungeonRuns`)}</dt>
              <dd>{formatNumber(server.dungeonRuns)}</dd>
            </div>
          </dl>
        </>
      )}
    </StoryCard>
  );
};

/** Faces the prologue: whose part these pages record, and how it began. */
export const StoryYoursPage = ({
  first,
  account,
}: {
  first: StoryOpening;
  /** In the account's book, the characters are spoken of together. */
  account: boolean;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const context = account ? 'account' : undefined;
  return (
    <div className="tome-story-prologue is-facing">
      <InitialParagraph>
        {t(`${KEY}.prologue.yours`, { context })}
      </InitialParagraph>
      <p>{t(`${KEY}.prologue.${first}`, { context })}</p>
    </div>
  );
};

/** How many of the others who joined in are named. */
const OTHERS_NAMED = 3;

/**
 * The first kill or death of the year, told as the War Journal tells a
 * chapter: when, the map of where, and who.
 */
export const StoryKillPage = ({
  title,
  kill,
  side,
  account,
}: {
  title: string;
  kill: StoryKill;
  side: 'kill' | 'death';
  /** In the account's book, which character it was is named. */
  account: boolean;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const when = useWhen();
  const key = `${KEY}.${side}`;
  const foe = side === 'kill' ? kill.victim : kill.attacker;
  const ours = side === 'kill' ? kill.attacker : kill.victim;
  const { place } = kill;
  const where = kill.scenario?.name ?? place?.zoneName;
  const others = kill.others.slice(0, OTHERS_NAMED);
  const facts = [
    ...(account && ours
      ? [
          {
            label: t(`${key}.who`),
            value: <OwnName character={ours.character} />,
          },
        ]
      : []),
    ...(foe
      ? [
          {
            label: t(`${KEY}.with`),
            value: kill.ability ? (
              <span className="tome-story-ability">
                {kill.ability.name}
                {kill.ability.iconUrl && (
                  <img src={kill.ability.iconUrl} alt="" />
                )}
              </span>
            ) : (
              t(`${KEY}.auto`)
            ),
          },
        ]
      : []),
    ...(others.length > 0
      ? [
          {
            label: t(`${key}.others`),
            value: others.map((character, index) => (
              <span key={character.id}>
                {index > 0 && ', '}
                <CharacterName character={character} />
              </span>
            )),
          },
        ]
      : []),
  ];
  return (
    <StoryCard title={title}>
      <Link
        className="tome-story-when"
        to={`/kill/${kill.id}`}
        title={t(`${KEY}.readKill`)}
      >
        {when(kill.time)}
      </Link>
      {place && (
        <TomeMap
          key={place.zoneId}
          zoneId={place.zoneId}
          label={where ?? ''}
          pins={place.point ? [{ point: place.point, icon: SKULL }] : []}
        />
      )}
      {where && <p className="tome-story-where">{where}</p>}
      {foe ? (
        <Foe foe={foe} />
      ) : (
        <p className="year-in-review-empty">{t(`${key}.noPlayer`)}</p>
      )}
      {facts.length > 0 && (
        <dl className="year-in-review-facts tome-story-facts">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </StoryCard>
  );
};

const result = (won: boolean | null): 'won' | 'lost' | 'unknown' =>
  won == null ? 'unknown' : won ? 'won' : 'lost';

/** The first scenario of the year, on its map. */
export const StoryScenarioPage = ({
  title,
  scenario,
  account,
}: {
  title: string;
  scenario: StoryScenario;
  account: boolean;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const when = useWhen();
  const key = `${KEY}.scenario`;
  const { place } = scenario;
  const pins: Pin[] = place
    ? [
        ...place.deaths.map((point) => ({
          point,
          icon: playerMarker(scenario.character),
        })),
        ...place.kills.map((point) => ({ point, icon: SKULL })),
      ]
    : [];
  const minutes =
    scenario.minutes == null ? null : Math.max(1, Math.round(scenario.minutes));
  const facts = [
    ...(account
      ? [
          {
            label: t(`${key}.who`),
            value: <OwnName character={scenario.character} />,
          },
        ]
      : []),
    { label: t(`${key}.kills`), value: formatNumber(scenario.kills) },
    { label: t(`${key}.deaths`), value: formatNumber(scenario.deaths) },
    { label: t(`${key}.damage`), value: formatCompact(scenario.damage) },
    { label: t(`${key}.healing`), value: formatCompact(scenario.healing) },
  ];
  return (
    <StoryCard title={title}>
      <Link
        className="tome-story-when"
        to={`/scenario/${scenario.id}`}
        title={t(`${key}.read`)}
      >
        {when(scenario.start)}
      </Link>
      {place && (
        <TomeMap
          key={place.zoneId}
          zoneId={place.zoneId}
          label={scenario.name}
          pins={pins}
        />
      )}
      <p className="tome-story-where">{scenario.name}</p>
      <p className="tome-story-result">
        {minutes == null
          ? t(`${key}.${result(scenario.won)}`)
          : t(`${key}.${result(scenario.won)}In`, { count: minutes })}
        {scenario.score && (
          <>
            {' · '}
            <span className="tome-story-score">
              {t(`${key}.score`, {
                ours: formatNumber(scenario.score.ours),
                theirs: formatNumber(scenario.score.theirs),
              })}
            </span>
          </>
        )}
      </p>
      {pins.length > 0 && (
        <p className="tome-story-legend">
          {place && place.kills.length > 0 && (
            <span>
              <img src={SKULL} alt="" /> {t(`${key}.killedHere`)}
            </span>
          )}
          {place && place.deaths.length > 0 && (
            <span>
              <img src={playerMarker(scenario.character)} alt="" />{' '}
              {t(`${key}.fellHere`)}
            </span>
          )}
        </p>
      )}
      <dl className="year-in-review-facts tome-story-facts is-numbers">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </StoryCard>
  );
};

/**
 * The loading screen of where something happened: the scenario's, or else
 * the zone's or dungeon's, if the client has one.
 */
export const storyBackdrop = (
  where: string | null | undefined,
  zoneId: string | undefined,
  scenarioId: string | undefined,
): TomeBackdrop | null => {
  const screen =
    (scenarioId && scenarioLoadingScreens[scenarioId]) ||
    (zoneId && (zoneLoadingScreens[zoneId] ?? dungeonLoadingScreens[zoneId])) ||
    null;
  return screen && where
    ? { src: `/images/tome/loading/${screen}.webp`, caption: where }
    : null;
};

/**
 * The war story's pages: a prologue over a spread, then the year's first
 * blood, kill or death, whichever came first, then the other, then the
 * first scenario.
 */
export const warStoryPages = (
  story: WarStory,
  {
    account,
    year,
    server,
  }: {
    /** In the account's book, the characters are spoken of together. */
    account: boolean;
    year: number;
    /** The whole server's year, null when it could not be counted. */
    server: ServerYear | null;
  },
  t: TFunction,
): TomePage[] => {
  const firsts = [
    story.firstKill && { side: 'kill' as const, kill: story.firstKill },
    story.firstDeath && { side: 'death' as const, kill: story.firstDeath },
  ]
    .filter((first) => first != null)
    .toSorted((a, b) => a.kill.time.getTime() - b.kill.time.getTime());
  const first: StoryOpening | null =
    firsts[0]?.side ?? (story.firstScenario ? 'scenario' : null);
  const prologue = t(`${KEY}.prologue.title`);
  return [
    ...(first
      ? [
          {
            id: 'prologue',
            title: prologue,
            content: (
              <StoryProloguePage title={prologue} year={year} server={server} />
            ),
          },
          {
            id: 'prologue-yours',
            title: prologue,
            content: <StoryYoursPage first={first} account={account} />,
          },
        ]
      : []),
    ...firsts.map(({ side, kill }) => {
      const title = t(`${KEY}.${side}.title`);
      return {
        id: side === 'kill' ? 'first-kill' : 'first-death',
        title,
        // Each on its own spread, facing a picture of where it happened.
        alone: true,
        backdrop: storyBackdrop(
          kill.scenario?.name ?? kill.place?.zoneName,
          kill.place?.zoneId,
          kill.scenario?.id,
        ),
        content: (
          <StoryKillPage
            title={title}
            kill={kill}
            side={side}
            account={account}
          />
        ),
      };
    }),
    ...(story.firstScenario
      ? [
          {
            id: 'first-scenario',
            title: t(`${KEY}.scenario.title`),
            alone: true,
            backdrop: storyBackdrop(
              story.firstScenario.name,
              story.firstScenario.place?.zoneId,
              story.firstScenario.scenarioId,
            ),
            content: (
              <StoryScenarioPage
                title={t(`${KEY}.scenario.title`)}
                scenario={story.firstScenario}
                account={account}
              />
            ),
          },
        ]
      : []),
  ];
};
