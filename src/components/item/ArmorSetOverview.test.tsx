import { MockedProvider } from '@apollo/client/testing/react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { Career, EquipSlot, ItemRarity, Stat } from '@/__generated__/graphql';
import { ARMOR_SET_OVERVIEW, ArmorSetOverview } from './ArmorSetOverview';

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
            variables: { career: Career.SwordMaster },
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
    expect(within(tierTwo).getByText('Obliterator Taen')).toBeInTheDocument();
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
