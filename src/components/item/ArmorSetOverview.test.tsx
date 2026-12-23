import { MockedProvider } from '@apollo/client/testing/react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { Career, EquipSlot, ItemRarity, Stat } from '@/__generated__/graphql';
import { ARMOR_SET_OVERVIEW, ArmorSetOverview } from './ArmorSetOverview';

vi.mock('@/data/armorSetVariants.json', () => ({
  default: {
    SWORD_MASTER: {
      MALE: { '4008': 'sword-master/male/4008.png' },
      FEMALE: { '4008': 'sword-master/female/4008.png' },
    },
    BLACK_ORC: { MALE: { '4492': 'black-orc/4492.png' } },
  },
}));

const item = (
  id: string,
  name: string,
  slot: EquipSlot,
  careerRestriction: Career[],
  overrides: Record<string, unknown> = {},
) => ({
  __typename: 'Item',
  id,
  name,
  iconUrl: `${id}.png`,
  modelId: id,
  basePrimaryDye: null,
  baseSecondaryDye: null,
  slot,
  rarity: ItemRarity.Rare,
  armor: 100,
  levelRequirement: 16,
  renownRankRequirement: 0,
  careerRestriction,
  stats: [
    {
      __typename: 'ItemStat',
      stat: Stat.Toughness,
      value: 5,
      percentage: false,
    },
  ],
  soldByVendors: { __typename: 'VendorItemConnection', nodes: [] },
  ...overrides,
});

// Apollo's cache asks for __typename, so the mocked response includes it.
const result = {
  data: {
    secondary: null,
    armorSets: [
      {
        __typename: 'ArmorSet',
        id: '2',
        tier: 2,
        itemSets: [
          {
            __typename: 'ItemSet',
            id: '4032',
            name: "Obliterator Defender's Kit",
            level: 20,
            items: [
              item('430056', 'Obliterator Platecoat', EquipSlot.Body, [
                Career.SwordMaster,
              ]),
              item('430152', 'Obliterator Taen', EquipSlot.Helm, [
                Career.SwordMaster,
              ]),
            ],
            bonuses: [
              {
                __typename: 'ItemSetBonus',
                itemsRequired: 2,
                bonus: {
                  __typename: 'ItemStat',
                  stat: Stat.Wounds,
                  value: 12,
                  percentage: false,
                },
              },
            ],
          },
          // Returned for Sword Master only because of its shared jewellery.
          {
            __typename: 'ItemSet',
            id: '4033',
            name: 'Obliterator Devotee Kit',
            level: 20,
            items: [
              item('430057', 'Obliterator Carcass-Guard', EquipSlot.Body, [
                Career.Zealot,
              ]),
              item('430999', 'Shared Charm', EquipSlot.Jewellery1, []),
            ],
            bonuses: [],
          },
        ],
      },
      {
        __typename: 'ArmorSet',
        id: '1',
        tier: 1,
        itemSets: [
          {
            __typename: 'ItemSet',
            id: '4008',
            name: "Decimator Defender's Kit",
            level: 10,
            items: [
              item('430008', 'Decimator Platecoat', EquipSlot.Body, [
                Career.SwordMaster,
              ]),
            ],
            bonuses: [],
          },
        ],
      },
      { __typename: 'ArmorSet', id: '20', tier: 4, itemSets: [] },
    ],
  },
};

const renderOverview = (career?: Career) =>
  render(
    <MockedProvider
      mocks={[
        {
          request: {
            query: ARMOR_SET_OVERVIEW,
            variables: { career: Career.SwordMaster, secondaryItem: '436440' },
          },
          result,
        },
      ]}
    >
      <MemoryRouter>
        <ArmorSetOverview career={career} />
      </MemoryRouter>
    </MockedProvider>,
  );

describe('ArmorSetOverview', () => {
  it('marks partial totals with a compact explanatory asterisk', async () => {
    const set = {
      __typename: 'ItemSet',
      id: '7119',
      name: 'Vanquisher High Mage Robes',
      level: 60,
      items: [
        item('1', 'Vanquisher Body', EquipSlot.Body, [Career.SwordMaster], {
          soldByVendors: {
            __typename: 'VendorItemConnection',
            nodes: [
              {
                __typename: 'VendorItem',
                price: 25,
                requiredItems: [
                  {
                    __typename: 'VendorItemRequiredItem',
                    count: 1,
                    item: {
                      __typename: 'Item',
                      id: '208470',
                      name: 'War Crest',
                      iconUrl: 'crest.png',
                    },
                  },
                ],
              },
            ],
          },
        }),
        item('3348', 'Vanquisher Wrap', EquipSlot.Boots, [Career.SwordMaster]),
      ],
      bonuses: [],
    };
    render(
      <MockedProvider
        mocks={[
          {
            request: {
              query: ARMOR_SET_OVERVIEW,
              variables: {
                career: Career.SwordMaster,
                secondaryItem: '436440',
              },
            },
            result: {
              data: {
                armorSets: [
                  {
                    __typename: 'ArmorSet',
                    id: '19',
                    tier: 4,
                    itemSets: [set],
                  },
                ],
                secondary: null,
              },
            },
          },
        ]}
      >
        <MemoryRouter>
          <ArmorSetOverview career={Career.SwordMaster} />
        </MemoryRouter>
      </MockedProvider>,
    );
    const tooltip = 'Partial total — one or more items have no listed cost.';
    const marker = await screen.findByLabelText(tooltip);
    expect(marker).toHaveTextContent('*');
    expect(screen.queryByText('(partial)')).toBeNull();
    expect(marker.closest('th')).toHaveClass('armor-set-cost-cell');
  });

  it('switches both image sizes and falls back only to a matching hosted model', async () => {
    renderOverview(Career.SwordMaster);
    const controls = await screen.findByRole('group', {
      name: 'Preview model',
    });
    const male = within(controls).getByRole('button', { name: 'Male' });
    const female = within(controls).getByRole('button', { name: 'Female' });
    expect(male).toHaveAttribute('aria-pressed', 'true');
    const card = screen.getByText('Decimator').closest('article')!;
    const image = () =>
      within(card).getByAltText('Decimator armor preview for Swordmaster');
    expect(image()).toHaveAttribute('loading', 'lazy');
    fireEvent.error(image());
    expect(image()).toHaveAttribute(
      'src',
      'https://images.returnofreckoning.com/killboard/armor-sets/sword-master/4008.png',
    );
    fireEvent.click(female);
    expect(female).toHaveAttribute('aria-pressed', 'true');
    expect(male).toHaveAttribute('aria-pressed', 'false');
    const url =
      'https://images.returnofreckoning.com/killboard/armor-sets/sword-master/female/4008.png';
    expect(image()).toHaveAttribute('src', url);
    fireEvent.load(image());
    fireEvent.click(image());
    expect(within(screen.getByRole('dialog')).getByRole('img')).toHaveAttribute(
      'src',
      url,
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Close armor preview' }),
    );
    fireEvent.error(image());
    expect(
      screen.getByRole('img', {
        name: 'Decimator armor preview for Swordmaster',
      }),
    ).toHaveTextContent('Rendered preview unavailable');
  });
  it.each([false, true])(
    'keeps both Sovereign specializations distinct when Monarch is published: %s',
    async (published) => {
      const primary = {
        __typename: 'ItemSet',
        id: '4492',
        name: "King's Ransom War Boyz' Kit",
        level: 80,
        items: [
          item('435380', 'Sovereign Eadplate of da Warboss', EquipSlot.Helm, [
            Career.BlackOrc,
          ]),
        ],
        bonuses: [],
      };
      const secondary = {
        ...primary,
        id: '4684',
        name: published
          ? "Monarch War Boyz' Kit"
          : "King's Bounty War Boyz' Kit",
        items: [
          item(
            '436528',
            `${published ? 'Monarch' : 'Sovereign'} Feetsplate of da Painboss`,
            EquipSlot.Boots,
            [Career.BlackOrc],
            { armor: 245 },
          ),
        ],
      };
      const armorSets = [
        { __typename: 'ArmorSet', id: '19', tier: 4, itemSets: [primary] },
      ];
      if (published)
        armorSets.push({
          __typename: 'ArmorSet',
          id: '42',
          tier: 4,
          itemSets: [secondary],
        });
      render(
        <MockedProvider
          mocks={[
            {
              request: {
                query: ARMOR_SET_OVERVIEW,
                variables: { career: Career.BlackOrc, secondaryItem: '436528' },
              },
              result: {
                data: {
                  armorSets,
                  secondary: {
                    __typename: 'Item',
                    id: '436528',
                    itemSet: secondary,
                  },
                },
              },
            },
          ]}
        >
          <MemoryRouter>
            <ArmorSetOverview career={Career.BlackOrc} />
          </MemoryRouter>
        </MockedProvider>,
      );
      const cards = await screen.findAllByRole('article');
      expect(cards).toHaveLength(2);
      const main = screen.getByText('Sovereign').closest('article')!;
      const off = screen.getByText('Monarch').closest('article')!;
      expect(main.id).toBe('set-4492');
      expect(off.id).toBe('set-4684');
      expect(within(off).getByRole('link')).toHaveAttribute(
        'href',
        '/item/436528',
      );
      expect(within(main).getByRole('link')).toHaveAttribute(
        'href',
        '/item/435380',
      );
      expect(within(off).getByRole('img')).toHaveAttribute(
        'src',
        within(main).getByRole('img').getAttribute('src'),
      );
      expect(within(off).getByRole('cell', { name: '245' })).toBeVisible();
      expect(screen.queryByRole('group', { name: 'Preview model' })).toBeNull();
    },
  );

  it('counts the selected cloak in the totals without hiding its alternative', async () => {
    const set = {
      __typename: 'ItemSet',
      id: '3104',
      name: 'Beastlord',
      level: 40,
      bonuses: [],
      items: [
        item('1981', 'Cloak', EquipSlot.Back, [Career.BlackOrc]),
        item('1982', 'Mantle', EquipSlot.Back, [Career.BlackOrc], {
          armor: 300,
        }),
      ],
    };
    render(
      <MockedProvider
        mocks={[
          {
            request: {
              query: ARMOR_SET_OVERVIEW,
              variables: { career: Career.BlackOrc, secondaryItem: '436528' },
            },
            result: {
              data: {
                armorSets: [
                  {
                    __typename: 'ArmorSet',
                    id: '26',
                    tier: 4,
                    itemSets: [set],
                  },
                ],
                secondary: null,
              },
            },
          },
        ]}
      >
        <MemoryRouter>
          <ArmorSetOverview career={Career.BlackOrc} />
        </MemoryRouter>
      </MockedProvider>,
    );
    const cloak = await screen.findByRole('radio', {
      name: 'Include Cloak in totals',
    });
    expect(cloak).toBeChecked();
    const footer = screen.getByText('Total').closest('tr')!;
    expect(within(footer).getByText('100')).toBeVisible();
    fireEvent.click(
      screen.getByRole('radio', { name: 'Include Mantle in totals' }),
    );
    expect(within(footer).getByText('300')).toBeVisible();
    expect(cloak).not.toBeChecked();
  });
  it('asks for a career before loading sets', () => {
    renderOverview();
    expect(
      screen.getByText('Choose a career to see its armor sets by tier.'),
    ).toBeInTheDocument();
  });

  it("groups the career's armor sets by tier", async () => {
    renderOverview(Career.SwordMaster);

    const tiers = await screen.findAllByRole('heading', { level: 2 });
    expect(tiers.map((heading) => heading.textContent)).toEqual([
      'Tier 11 set',
      'Tier 21 set',
    ]);
    expect(screen.getByRole('link', { name: /Tier 1/ })).toHaveAttribute(
      'href',
      '#tier-1',
    );

    const tierTwo = screen.getByRole('heading', {
      level: 2,
      name: /Tier 2/,
    }).parentElement!;
    expect(
      within(tierTwo)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(['Obliterator']);
    const setPiece = within(tierTwo).getByText('Obliterator Taen');
    expect(setPiece).toBeInTheDocument();
    expect(setPiece).toHaveClass('item-name-item-set');
    expect(setPiece).not.toHaveClass('item-name-rare');
    expect(
      within(tierTwo).getByText('2 pieces', { exact: false }),
    ).toBeTruthy();
    expect(within(tierTwo).getByText('+12 Wounds')).toBeInTheDocument();
  });

  it('leaves out sets made for another career', async () => {
    renderOverview(Career.SwordMaster);

    await screen.findByText('Decimator Platecoat');
    expect(screen.queryByText('Obliterator Carcass-Guard')).toBeNull();
    expect(screen.queryByText('Shared Charm')).toBeNull();
  });
});
