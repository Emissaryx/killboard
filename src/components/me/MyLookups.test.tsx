import { MockedProvider } from '@apollo/client/testing/react';
import { render, screen } from '@testing-library/react';
import type { ComponentProps, ReactElement } from 'react';
import { MemoryRouter } from 'react-router';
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
import { MY_CHARACTER_TOME, MyCharacterTome } from './MyCharacterTome';
import { MY_ITEM_HOLDERS, MyItemHolders } from './MyItemHolders';
import { MY_QUEST_CHARACTERS, MyQuestCharacters } from './MyQuestCharacters';

const signIn = () => storeTestUser({ accessToken: 'token' });

const renderWith = (
  mocks: ComponentProps<typeof MockedProvider>['mocks'],
  element: ReactElement,
) =>
  render(
    <MockedProvider mocks={mocks}>
      <MemoryRouter>{element}</MemoryRouter>
    </MockedProvider>,
  );

const character = (id: string, name: string) => ({
  __typename: 'Character' as const,
  id,
  name,
  career: Career.BlackOrc,
});

describe("the user's characters on public things", () => {
  beforeEach(() => {
    localStorage.clear();
    signOut();
  });

  it('shows nothing while signed out', () => {
    const { container } = renderWith([], <MyItemHolders itemId="100" />);

    expect(container).toBeEmptyDOMElement();
  });

  it("lists where the user's characters have an item", async () => {
    signIn();
    renderWith(
      [
        {
          request: { query: MY_ITEM_HOLDERS, variables: { id: '100' } },
          result: {
            data: {
              item: {
                __typename: 'Item',
                id: '100',
                myItems: [
                  {
                    __typename: 'OwnedItem',
                    character: {
                      __typename: 'Character',
                      id: '7',
                      name: 'Grimgor',
                    },
                    location: ItemLocation.Bank,
                    bank: null,
                    slot: 3,
                    count: 2,
                    item: {
                      __typename: 'Item',
                      id: '100',
                      iconUrl: '/icon/100',
                      name: 'Sword',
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
                    },
                  },
                ],
              },
            },
          },
        },
      ],
      <MyItemHolders itemId="100" />,
    );

    expect(
      await screen.findByRole('link', { name: 'Grimgor' }),
    ).toHaveAttribute('href', '/profile/7');
    expect(screen.getByText('Bank')).toBeInTheDocument();
  });

  it("shows how far the user's characters got with a quest", async () => {
    signIn();
    renderWith(
      [
        {
          request: { query: MY_QUEST_CHARACTERS, variables: { id: '5' } },
          result: {
            data: {
              quest: {
                __typename: 'Quest',
                id: '5',
                myCharacters: [
                  {
                    __typename: 'CharacterQuest',
                    character: character('7', 'Grimgor'),
                    done: false,
                    completedAt: null,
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
                    character: character('8', 'Alt'),
                    done: true,
                    completedAt: null,
                    objectives: [],
                  },
                ],
              },
            },
          },
        },
      ],
      <MyQuestCharacters questId="5" />,
    );

    const grimgor = await screen.findByRole('link', { name: 'Grimgor' });
    expect(grimgor.closest('li')).toHaveTextContent('Kill rats (4/10)');
    expect(
      screen.getByRole('link', { name: 'Alt' }).closest('li'),
    ).toHaveTextContent('Completed');
  });

  it("lists the user's other characters with each Tome unlock, a page at a time", async () => {
    signIn();
    renderWith(
      [
        {
          request: {
            query: MY_CHARACTER_TOME,
            variables: { id: '7', first: 25 },
          },
          result: {
            data: {
              me: {
                __typename: 'Viewer',
                character: {
                  __typename: 'OwnedCharacter',
                  tomeUnlocks: {
                    __typename: 'TomeUnlocksConnection',
                    totalCount: 30,
                    pageInfo: {
                      __typename: 'PageInfo',
                      hasNextPage: true,
                      hasPreviousPage: false,
                      startCursor: 'MA==',
                      endCursor: 'MjQ=',
                    },
                    nodes: [
                      {
                        __typename: 'TomeOfKnowledgeEntry',
                        id: '20',
                        name: 'Unlock',
                        description: 'Did a thing',
                        myCharacters: [
                          { __typename: 'Character', id: '7', name: 'Grimgor' },
                          { __typename: 'Character', id: '8', name: 'Alt' },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      ],
      <MyCharacterTome id="7" />,
    );

    expect(await screen.findByRole('link', { name: 'Alt' })).toHaveAttribute(
      'href',
      '/profile/8/tome',
    );
    expect(screen.queryByRole('link', { name: 'Grimgor' })).toBeNull();
    // The count is of all the unlocks, not this page's.
    expect(screen.getByText('30 unlocks')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Next/ })).toBeEnabled();
  });
});
