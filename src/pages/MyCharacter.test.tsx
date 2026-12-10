import { GraphQLError } from 'graphql';
import { MockedProvider } from '@apollo/client/testing/react';
import { render, screen, waitFor, within } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  Career,
  EquipSlot,
  ItemLocation,
  ItemRarity,
  ItemType,
} from '@/__generated__/graphql';
import { signOut } from '@/auth/auth';
import { storeTestUser } from '@/auth/testUser';
import { createCache } from '@/apolloCache';
import { MY_CHARACTER_INFLUENCE } from '@/components/me/MyCharacterInfluence';
import { MY_CHARACTER_ITEMS } from '@/components/me/MyCharacterItems';
import { MY_CHARACTER_QUESTS } from '@/components/me/MyCharacterQuests';
import {
  MY_CHARACTER_ITEMS_RARITY_FALLBACK,
  MY_ITEMS_RARITY_FALLBACK,
  buildInventoryItemRarityQuery,
} from '@/components/me/ownedItemRarityFallback';
import { MY_CHARACTER, MyCharacter, type MyCharacterTab } from './MyCharacter';
import { MY_ITEMS, MyItems } from './MyItems';

const signIn = () => storeTestUser({ accessToken: 'token' });

const character = {
  __typename: 'Character' as const,
  id: '7',
  name: 'Grimgor',
  career: Career.BlackOrc,
  level: 30,
  renownRank: 40,
};

const sheet = (owned: Record<string, unknown> | null) => ({
  request: { query: MY_CHARACTER, variables: { id: '7' } },
  maxUsageCount: Number.POSITIVE_INFINITY,
  result: {
    data: {
      me: {
        __typename: 'Viewer',
        character:
          owned == null
            ? null
            : {
                __typename: 'OwnedCharacter',
                character,
                money: 1_234_567,
                playedTime: 3 * 3600 + 25 * 60,
                xp: 500,
                xpForLevel: 2000,
                restXp: 0,
                renown: 10,
                renownForRank: 100,
                backpackSlots: 64,
                bankSlots: 96,
                lastLoggedIn: null,
                online: true,
                ...owned,
              },
      },
    },
  },
});

const item = (id: string, name: string) => ({
  __typename: 'Item' as const,
  id,
  iconUrl: `/icon/${id}`,
  name,
  careerRestriction: [],
  raceRestriction: [],
  uniqueEquipped: false,
  description: '',
  type: ItemType.Sword,
  slot: EquipSlot.MainHand,
  rarity: ItemRarity.Common,
  armor: 0,
  dps: 0,
  speed: 0,
  levelRequirement: 1,
  renownRankRequirement: 0,
  itemLevel: 1,
  talismanSlots: 0,
  itemSet: null,
  abilities: [],
  buffs: [],
  stats: [],
});

const owned = (
  name: string,
  location: ItemLocation,
  slot: number,
  bank: string | null = null,
  characterName = 'Grimgor',
) => ({
  __typename: 'OwnedItem' as const,
  character: {
    __typename: 'Character' as const,
    id: characterName === 'Grimgor' ? '7' : '8',
    name: characterName,
  },
  location,
  bank,
  slot,
  count: 1,
  item: item(`${slot}${name.length}`, name),
});

const ownedSummary = (
  id: string,
  name: string,
  location: ItemLocation,
  slot: number,
  bank: string | null = null,
) => ({
  __typename: 'OwnedItem' as const,
  character: {
    __typename: 'Character' as const,
    id: '7',
    name: 'Grimgor',
  },
  location,
  bank,
  slot,
  count: 1,
  item: {
    __typename: 'Item' as const,
    id,
    name,
    iconUrl: `/icon/${id}`,
    itemSet: null,
  },
});

const itemRaritySerializationError =
  'ItemRarity cannot coerce the runtime value of type `Common.Enums.ItemRarity` into the result value format.';

const inventoryRarityMocks = (ids: string[]) => {
  const batch = buildInventoryItemRarityQuery(ids);
  return [
    {
      request: { query: batch.query, variables: batch.variables },
      result: {
        data: Object.fromEntries(
          ids.map((id, index) => [
            batch.aliases[index],
            id === '11396'
              ? null
              : {
                  __typename: 'Item' as const,
                  id,
                  rarity: ItemRarity.Utility,
                },
          ]),
        ),
        errors: ids.flatMap((id, index) =>
          id === '11396'
            ? [
                new GraphQLError(itemRaritySerializationError, {
                  path: [batch.aliases[index], 'rarity'],
                }),
              ]
            : [],
        ),
      },
    },
  ];
};

const renderPage = (
  mocks: ComponentProps<typeof MockedProvider>['mocks'],
  path: string,
  tab: MyCharacterTab = 'items',
  cache = createCache(),
) =>
  render(
    <MockedProvider cache={cache} mocks={mocks}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/profile/items" element={<MyItems />} />
          <Route path="/profile/:id" element={<MyCharacter tab={tab} />} />
          <Route
            path="/profile/:id/:section"
            element={<MyCharacter tab={tab} />}
          />
        </Routes>
      </MemoryRouter>
    </MockedProvider>,
  );

describe('My Character', () => {
  beforeEach(() => {
    localStorage.clear();
    signOut();
  });

  it('asks to sign in', () => {
    renderPage([], '/profile/7');

    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
  });

  it("shows the character's sheet and its items by where they are", async () => {
    signIn();
    renderPage(
      [
        sheet({}),
        {
          request: { query: MY_CHARACTER_ITEMS, variables: { id: '7' } },
          result: {
            data: {
              me: {
                __typename: 'Viewer',
                character: {
                  __typename: 'OwnedCharacter',
                  items: [
                    owned('Potion', ItemLocation.Backpack, 3),
                    owned('Sword', ItemLocation.Equipped, 10),
                    owned('Trophy', ItemLocation.Bank, 1, 'Vault'),
                  ],
                },
              },
            },
          },
        },
      ],
      '/profile/7',
    );

    expect(await screen.findByText('Online now')).toBeInTheDocument();
    expect(screen.getByText('500 / 2000')).toBeInTheDocument();
    expect(screen.getByText('3 h 25 min')).toBeInTheDocument();
    expect(screen.getByText('Backpack 64, bank 96')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Public profile' }),
    ).toHaveAttribute('href', '/character/7');

    await screen.findAllByRole('link', { name: 'Sword' });
    expect(
      screen
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(['Equipped', 'Backpack', 'Vault']);
  });

  it('falls back to isolated rarities when one owned item cannot serialize', async () => {
    signIn();
    const cache = createCache();
    renderPage(
      [
        sheet({}),
        {
          request: { query: MY_CHARACTER_ITEMS, variables: { id: '7' } },
          result: {
            data: {
              me: {
                __typename: 'Viewer',
                character: {
                  __typename: 'OwnedCharacter',
                  items: null,
                },
              },
            },
            errors: [
              new GraphQLError(itemRaritySerializationError, {
                path: ['me', 'character', 'items', 1, 'item', 'rarity'],
              }),
            ],
          },
        },
        {
          request: {
            query: MY_CHARACTER_ITEMS_RARITY_FALLBACK,
            variables: { id: '7' },
          },
          result: {
            data: {
              me: {
                __typename: 'Viewer',
                character: {
                  __typename: 'OwnedCharacter',
                  items: [
                    ownedSummary(
                      '11396',
                      "Gaffer's Gravybomb",
                      ItemLocation.Bank,
                      2,
                      'Vault',
                    ),
                    ownedSummary(
                      '112',
                      "Skarsnik's Waaaghat",
                      ItemLocation.Backpack,
                      1,
                    ),
                  ],
                },
              },
            },
          },
        },
        ...inventoryRarityMocks(['112']),
        ...inventoryRarityMocks(['11396']),
      ],
      '/profile/7',
      'items',
      cache,
    );

    const working = await screen.findByText("Skarsnik's Waaaghat");
    const broken = screen.getByText("Gaffer's Gravybomb");
    expect(working).toHaveAttribute('href', '/item/112');
    expect(broken).toHaveAttribute('href', '/item/11396');
    expect(working.closest('tr')).toHaveTextContent('Backpack');
    expect(broken.closest('tr')).toHaveTextContent('Vault');
    expect(
      screen
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(['Backpack', 'Vault']);
    await waitFor(() =>
      expect(working.closest('tr')?.querySelector('figure')).toHaveClass(
        'item-figure-utility',
      ),
    );
    expect(broken.closest('tr')?.querySelector('figure')).not.toHaveClass(
      'item-figure-utility',
    );
    expect(
      screen.queryByText(/ItemRarity cannot coerce/),
    ).not.toBeInTheDocument();
    expect(
      cache.diff({
        query: MY_CHARACTER,
        variables: { id: '7' },
        optimistic: false,
      }).complete,
    ).toBe(true);
  });

  it("says so for a character that isn't the user's", async () => {
    signIn();
    renderPage([sheet(null)], '/profile/7');

    expect(
      await screen.findByText("This character isn't on your accounts."),
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Items' })).toBeNull();
  });

  it('lists active quests with their progress and completed ones', async () => {
    signIn();
    renderPage(
      [
        sheet({}),
        {
          request: { query: MY_CHARACTER_QUESTS, variables: { id: '7' } },
          result: {
            data: {
              me: {
                __typename: 'Viewer',
                character: {
                  __typename: 'OwnedCharacter',
                  quests: [
                    {
                      __typename: 'CharacterQuest',
                      done: false,
                      completedAt: null,
                      quest: { __typename: 'Quest', id: '5', name: 'Rats' },
                      objectives: [
                        {
                          __typename: 'CharacterQuestObjective',
                          count: 4,
                          objective: {
                            __typename: 'QuestObjective',
                            description: 'Kill rats',
                            count: 10,
                          },
                        },
                      ],
                    },
                    {
                      __typename: 'CharacterQuest',
                      done: true,
                      completedAt: '2026-01-02T03:04:05Z',
                      quest: { __typename: 'Quest', id: '6', name: 'Done' },
                      objectives: [],
                    },
                  ],
                },
              },
            },
          },
        },
      ],
      '/profile/7/quests',
      'quests',
    );

    expect(await screen.findByText('Kill rats (4/10)')).toBeInTheDocument();
    expect(screen.getByText('1 active quest')).toBeInTheDocument();
    expect(screen.getByText('1 completed quest')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Done' })).toHaveAttribute(
      'href',
      '/quest/6',
    );
  });

  it('shows which influence rewards are claimed or ready', async () => {
    signIn();
    renderPage(
      [
        sheet({}),
        {
          request: { query: MY_CHARACTER_INFLUENCE, variables: { id: '7' } },
          result: {
            data: {
              me: {
                __typename: 'Viewer',
                character: {
                  __typename: 'OwnedCharacter',
                  influences: [
                    {
                      __typename: 'CharacterInfluence',
                      influence: 350,
                      tier1Claimed: true,
                      tier2Claimed: false,
                      tier3Claimed: false,
                      chapter: {
                        __typename: 'Chapter',
                        id: '1',
                        name: 'Chapter 1',
                        tier1Influence: 100,
                        tier2Influence: 300,
                        tier3Influence: 600,
                        warJournalEntries: [
                          {
                            __typename: 'WarJournalEntry',
                            id: '40',
                            storyline: {
                              __typename: 'WarJournalStoryline',
                              id: '4',
                            },
                          },
                        ],
                      },
                    },
                    {
                      __typename: 'CharacterInfluence',
                      influence: 900,
                      tier1Claimed: true,
                      tier2Claimed: true,
                      tier3Claimed: true,
                      chapter: {
                        __typename: 'Chapter',
                        id: '2',
                        name: 'Chapter 2',
                        tier1Influence: 100,
                        tier2Influence: 300,
                        tier3Influence: 600,
                        warJournalEntries: [],
                      },
                    },
                    {
                      __typename: 'CharacterInfluence',
                      influence: 0,
                      tier1Claimed: false,
                      tier2Claimed: false,
                      tier3Claimed: false,
                      chapter: null,
                    },
                  ],
                },
              },
            },
          },
        },
      ],
      '/profile/7/influence',
      'influence',
    );

    const chapter = await screen.findByRole('link', { name: 'Chapter 1' });
    expect(chapter).toHaveAttribute('href', '/storylines/4/40');
    const row = chapter.closest('tr')!;
    expect(within(row).getByText('Claimed')).toBeInTheDocument();
    expect(within(row).getByText('Ready to claim')).toBeInTheDocument();
    expect(within(row).getByText('350 / 600')).toBeInTheDocument();
    // Influence past the chapter's last reward is shown as the last reward's.
    const finished = screen.getByText('Chapter 2').closest('tr')!;
    expect(within(finished).getByText('600 / 600')).toBeInTheDocument();
    // A chapter the world no longer has isn't listed.
    expect(screen.getAllByRole('row')).toHaveLength(3);
  });

  it('signs out when the token lacks the character data scope', async () => {
    signIn();
    renderPage(
      [
        {
          request: { query: MY_CHARACTER, variables: { id: '7' } },
          result: {
            errors: [
              new GraphQLError('not authorized', {
                extensions: { code: 'AUTH_NOT_AUTHORIZED' },
              }),
            ],
          },
        },
      ],
      '/profile/7',
    );

    expect(
      await screen.findByRole('button', { name: 'Sign in' }),
    ).toBeInTheDocument();
  });
});

describe('Find items', () => {
  beforeEach(() => {
    localStorage.clear();
    signOut();
  });

  it('asks for a search first', () => {
    signIn();
    renderPage([], '/profile/items');

    expect(
      screen.getByText(
        'Search the items of all your characters: equipped, carried and banked.',
      ),
    ).toBeInTheDocument();
  });

  it("lists the matches with each one's character and place", async () => {
    signIn();
    renderPage(
      [
        {
          request: { query: MY_ITEMS, variables: { search: 'sword' } },
          result: {
            data: {
              me: {
                __typename: 'Viewer',
                items: [
                  owned('Sword', ItemLocation.Equipped, 10),
                  owned('Sword', ItemLocation.Bank, 2, null, 'Alt'),
                ],
              },
            },
          },
        },
      ],
      '/profile/items?search=sword',
    );

    const alt = await screen.findByRole('link', { name: 'Alt' });
    const row = alt.closest('tr')!;
    expect(within(row).getByText('Bank')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Grimgor' })).toHaveAttribute(
      'href',
      '/profile/7',
    );
  });

  it('uses the rarity-safe inventory fallback and keeps searchable items visible', async () => {
    signIn();
    renderPage(
      [
        {
          request: { query: MY_ITEMS, variables: { search: 'Gravybomb' } },
          result: {
            data: { me: { __typename: 'Viewer', items: null } },
            errors: [
              new GraphQLError(itemRaritySerializationError, {
                path: ['me', 'items', 0, 'item', 'rarity'],
              }),
            ],
          },
        },
        {
          request: {
            query: MY_ITEMS_RARITY_FALLBACK,
            variables: { search: 'Gravybomb' },
          },
          result: {
            data: {
              me: {
                __typename: 'Viewer',
                items: [
                  ownedSummary(
                    '112',
                    "Skarsnik's Waaaghat",
                    ItemLocation.Backpack,
                    1,
                  ),
                  ownedSummary(
                    '11396',
                    "Gaffer's Gravybomb",
                    ItemLocation.Bank,
                    2,
                  ),
                ],
              },
            },
          },
        },
        ...inventoryRarityMocks(['112', '11396']),
      ],
      '/profile/items?search=Gravybomb',
    );

    const working = await screen.findByText("Skarsnik's Waaaghat");
    const broken = screen.getByText("Gaffer's Gravybomb");
    expect(working).toHaveAttribute('href', '/item/112');
    expect(broken).toHaveAttribute('href', '/item/11396');
    expect(broken.closest('tr')).toHaveTextContent('Bank');
    expect(
      screen.queryByText(/ItemRarity cannot coerce/),
    ).not.toBeInTheDocument();
  });
});
