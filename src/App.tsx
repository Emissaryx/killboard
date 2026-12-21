import {
  Route,
  Routes,
  createRoutesFromChildren,
  matchRoutes,
  useLocation,
} from 'react-router';

import './i18n/config';
import React from 'react';
import { MainNav } from '@/components/global/MainNav';
import { RedirectKeepingSearch } from '@/components/global/RedirectKeepingSearch';
import { trackPageView } from '@/analytics';
// Each page is its own chunk, so a visit downloads only the pages it opens
// and a deploy invalidates only the chunks that changed.
const lazyPage = <P extends object>(
  load: () => Promise<React.ComponentType<P>>,
) => React.lazy(async () => ({ default: await load() }));

const Character = lazyPage(() =>
  import('@/pages/Character').then((module) => module.Character),
);
const Home = lazyPage(() =>
  import('@/pages/Home').then((module) => module.Home),
);
const Kill = lazyPage(() =>
  import('@/pages/Kill').then((module) => module.Kill),
);
const Guild = lazyPage(() =>
  import('@/pages/Guild').then((module) => module.Guild),
);
const GuildRegister = lazyPage(() =>
  import('@/pages/GuildRegister').then((module) => module.GuildRegister),
);
const Search = lazyPage(() =>
  import('@/pages/Search').then((module) => module.Search),
);
const SearchGuildRedirect = lazyPage(() =>
  import('@/pages/SearchGuild').then((module) => module.SearchGuildRedirect),
);
const PlayerFeudPage = lazyPage(() =>
  import('@/pages/PlayerFeudPage').then((module) => module.PlayerFeudPage),
);
const GuildFeudPage = lazyPage(() =>
  import('@/pages/GuildFeudPage').then((module) => module.GuildFeudPage),
);
const GuildFeudStart = lazyPage(() =>
  import('@/pages/GuildFeudStart').then((module) => module.GuildFeudStart),
);
const Kills = lazyPage(() =>
  import('@/pages/Kills').then((module) => module.Kills),
);
const ZoneComparison = lazyPage(() =>
  import('@/pages/ZoneComparison').then((module) => module.ZoneComparison),
);
const Activity = lazyPage(() =>
  import('@/pages/Activity').then((module) => module.Activity),
);
const Scenario = lazyPage(() =>
  import('@/pages/Scenario').then((module) => module.Scenario),
);
const ZoneMap = lazyPage(() =>
  import('@/pages/ZoneMap').then((module) => module.ZoneMap),
);
const Zone = lazyPage(() =>
  import('@/pages/Zone').then((module) => module.Zone),
);
const Zones = lazyPage(() =>
  import('@/pages/Zones').then((module) => module.Zones),
);
const Skirmish = lazyPage(() =>
  import('@/pages/Skirmish').then((module) => module.Skirmish),
);
const Item = lazyPage(() =>
  import('@/pages/Item').then((module) => module.Item),
);
const ItemCompare = lazyPage(() =>
  import('@/pages/ItemCompare').then((module) => module.ItemCompare),
);
const GameObjects = lazyPage(() =>
  import('@/pages/GameObjects').then((module) => module.GameObjects),
);
const RankedLeaderboard = lazyPage(() =>
  import('@/pages/RankedLeaderboard').then(
    (module) => module.RankedLeaderboard,
  ),
);
const Items = lazyPage(() =>
  import('@/pages/Items').then((module) => module.Items),
);
const Creatures = lazyPage(() =>
  import('@/pages/Creatures').then((module) => module.Creatures),
);
const Creature = lazyPage(() =>
  import('@/pages/Creature').then((module) => module.Creature),
);
const Quests = lazyPage(() =>
  import('@/pages/Quests').then((module) => module.Quests),
);
const Quest = lazyPage(() =>
  import('@/pages/Quest').then((module) => module.Quest),
);
const InstanceRuns = lazyPage(() =>
  import('@/pages/InstanceRuns').then((module) => module.InstanceRuns),
);
const InstanceRun = lazyPage(() =>
  import('@/pages/InstanceRun').then((module) => module.InstanceRun),
);
const Instances = lazyPage(() =>
  import('@/pages/Instances').then((module) => module.Instances),
);
const InstanceEncounterRun = lazyPage(() =>
  import('@/pages/InstanceEncounterRun').then(
    (module) => module.InstanceEncounterRun,
  ),
);
const GameObject = lazyPage(() =>
  import('@/pages/GameObject').then((module) => module.GameObject),
);
const Storylines = lazyPage(() =>
  import('@/pages/Storylines').then((module) => module.Storylines),
);
const Storyline = lazyPage(() =>
  import('@/pages/Storyline').then((module) => module.Storyline),
);
const StorylineEntry = lazyPage(() =>
  import('@/pages/StorylineEntry').then((module) => module.StorylineEntry),
);
const StorylineActivity = lazyPage(() =>
  import('@/pages/StorylineActivity').then(
    (module) => module.StorylineActivity,
  ),
);
const InstanceStatistics = lazyPage(() =>
  import('@/pages/InstanceStatistics').then(
    (module) => module.InstanceStatistics,
  ),
);
const Instance = lazyPage(() =>
  import('@/pages/Instance').then((module) => module.Instance),
);
const Events = lazyPage(() =>
  import('@/pages/Events').then((module) => module.Events),
);
const CloakGallery = lazyPage(() =>
  import('@/pages/CloakGallery').then((module) => module.CloakGallery),
);
const MyCharacter = lazyPage(() =>
  import('@/pages/MyCharacter').then((module) => module.MyCharacter),
);
const MyCharacters = lazyPage(() =>
  import('@/pages/MyCharacters').then((module) => module.MyCharacters),
);
const MyYearInReview = lazyPage(() =>
  import('@/pages/MyYearInReview').then((module) => module.MyYearInReview),
);
const MyItems = lazyPage(() =>
  import('@/pages/MyItems').then((module) => module.MyItems),
);
const AuthCallback = lazyPage(() =>
  import('@/pages/AuthCallback').then((module) => module.AuthCallback),
);
const GearPreviewPage = lazyPage(() =>
  import('@/pages/GearPreviewPage').then((module) => module.GearPreviewPage),
);

// Every route, kept apart from <Routes> so page views can name the pattern
// they matched.
const appRoutes = (
  <>
    <Route path="/" element={<Home tab="players" />} />
    <Route path="/guilds" element={<Home tab="guilds" />} />
    <Route path="/guild-feud" element={<GuildFeudStart />} />
    <Route path="/guild-register" element={<GuildRegister />} />
    <Route path="/scenarios" element={<Home tab="scenarios" />} />
    <Route path="/kill/:id" element={<Kill />} />
    <Route path="/kills" element={<Kills />} />
    <Route path="/zone-comparison" element={<ZoneComparison />} />
    <Route path="/activity" element={<Activity />} />
    <Route path="/profile" element={<MyCharacters />} />
    <Route path="/profile/items" element={<MyItems />} />
    <Route path="/profile/:id" element={<MyCharacter tab="items" />} />
    <Route path="/profile/:id/quests" element={<MyCharacter tab="quests" />} />
    <Route
      path="/profile/:id/influence"
      element={<MyCharacter tab="influence" />}
    />
    <Route path="/profile/:id/tome" element={<MyCharacter tab="tome" />} />
    <Route path="/profile/year-in-review" element={<MyYearInReview />} />
    <Route
      path="/profile/year-in-review/:position"
      element={<MyYearInReview />}
    />
    <Route path="/auth/callback" element={<AuthCallback />} />
    <Route path="/character/:id" element={<Character tab="armory" />} />
    <Route path="/character/:id/kills" element={<Character tab="kills" />} />
    <Route
      path="/character/:id/scenarios"
      element={<Character tab="scenarios" />}
    />
    <Route
      path="/character/:id/skirmishes"
      element={<Character tab="skirmishes" />}
    />
    <Route path="/character/:id/armory" element={<Character tab="armory" />} />
    <Route path="/character/:id/gear-preview" element={<GearPreviewPage />} />
    <Route
      path="/character/:playerId1/feud/:playerId2"
      element={<PlayerFeudPage />}
    />

    <Route path="/creatures" element={<Creatures />} />
    <Route path="/creature/:id" element={<Creature />} />
    <Route path="/creature/:id/quests" element={<Creature tab="quests" />} />
    <Route
      path="/creature/:id/vendorItems"
      element={<Creature tab="vendorItems" />}
    />
    <Route path="/creature/:id/zone/:zoneId" element={<Creature />} />

    <Route path="/gameobject/:id" element={<GameObject />} />
    <Route path="/gameobject/:id/quests" element={<GameObject />} />
    <Route path="/gameobject/:id/zone/:zoneId" element={<GameObject />} />

    <Route path="/guild/:id" element={<Guild tab="overview" />} />
    <Route path="/guild/:id/kills" element={<Guild tab="kills" />} />
    <Route path="/guild/:id/members" element={<Guild tab="members" />} />
    <Route path="/guild/:id/scenarios" element={<Guild tab="scenarios" />} />
    <Route path="/guild/:id/skirmishes" element={<Guild tab="skirmishes" />} />
    <Route path="/guild/:guildId1/feud/:guildId2" element={<GuildFeudPage />} />

    <Route path="/quests" element={<Quests />} />
    <Route path="/quest/:id" element={<Quest />} />

    <Route path="/search/:query" element={<Search />} />
    <Route path="/search/guild/:query" element={<SearchGuildRedirect />} />

    <Route path="/scenario/:id" element={<Scenario tab="scoreboard" />} />
    <Route path="/scenario/:id/kills" element={<Scenario tab="kills" />} />
    <Route
      path="/scenario/:id/skirmishes"
      element={<Scenario tab="skirmishes" />}
    />
    <Route path="/scenario/:id/map" element={<Scenario tab="map" />} />
    <Route path="/skirmishes" element={<Home tab="skirmishes" />} />
    <Route path="/skirmish/:id" element={<Skirmish tab="scoreboard" />} />
    <Route path="/skirmish/:id/kills" element={<Skirmish tab="kills" />} />
    <Route
      path="/skirmish/:id/damage/:characterId"
      element={<Skirmish tab="characterDamage" />}
    />
    <Route path="/skirmish/:id/damage" element={<Skirmish tab="damage" />} />
    <Route path="/zone_heatmap/:id" element={<ZoneMap />} />
    <Route path="/zones" element={<Zones />} />
    <Route path="/zone/:id" element={<Zone />} />

    <Route path="/cloak-gallery" element={<CloakGallery />} />
    <Route path="/items" element={<Items />} />
    <Route path="/items/armor-sets" element={<Items armorSets />} />
    <Route path="/equipment" element={<RedirectKeepingSearch to="/items" />} />
    <Route
      path="/equipment/armor-sets"
      element={<RedirectKeepingSearch to="/items/armor-sets" />}
    />
    <Route path="/item-compare" element={<ItemCompare />} />
    <Route path="/gameobjects" element={<GameObjects />} />
    <Route path="/item/:id" element={<Item tab="vendors" />} />
    <Route path="/item/:id/purchase" element={<Item tab="purchase" />} />
    <Route path="/item/:id/quests" element={<Item tab="quests" />} />
    <Route
      path="/item/:id/drops/creatures"
      element={<Item tab="creatures" />}
    />
    <Route
      path="/item/:id/drops/objects"
      element={<Item tab="gameObjects" />}
    />
    <Route path="/item/:id/chapters" element={<Item tab="chapters" />} />

    <Route path="/instance-runs" element={<InstanceRuns />} />
    <Route path="/instance-run/:id" element={<InstanceRun />} />
    <Route
      path="/instance-run/:instanceRunId/:id"
      element={<InstanceEncounterRun />}
    />

    <Route path="/instances" element={<Instances />} />
    <Route path="/events" element={<Events />} />
    <Route path="/instance/:id" element={<Instance />} />
    <Route path="/instance-statistics/:id" element={<InstanceStatistics />} />

    <Route path="/storylines" element={<Storylines />} />
    <Route path="/storylines/:id" element={<Storyline />} />
    <Route path="/storylines/:storylineId/:id" element={<StorylineEntry />} />
    <Route
      path="/storylines/:storylineId/:storylineEntryId/:id"
      element={<StorylineActivity />}
    />

    <Route path="/ranked-leaderboard" element={<RankedLeaderboard />} />
  </>
);

const routeObjects = createRoutesFromChildren(appRoutes);

/** The pattern of the deepest route matching a path, e.g. `/kill/:id`. */
const routePatternFor = (pathname: string): string => {
  const matches = matchRoutes(routeObjects, pathname);
  const path = matches?.at(-1)?.route.path;
  return path ?? '(not found)';
};

// Sends a page view to Google Analytics on every navigation.
const usePageViews = () => {
  const location = useLocation();
  React.useEffect(() => {
    trackPageView({
      key: location.key,
      routePattern: routePatternFor(location.pathname),
    });
  }, [location]);
};

const App = () => {
  usePageViews();

  return (
    <>
      <MainNav />
      <React.Suspense fallback={<progress className="progress" />}>
        <Routes>{appRoutes}</Routes>
      </React.Suspense>
    </>
  );
};

export default App;
