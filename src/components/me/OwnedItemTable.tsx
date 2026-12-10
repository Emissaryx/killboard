import { gql } from '@apollo/client';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type {
  ItemListEntryFragment,
  ItemLocation,
  ItemRarity,
} from '@/__generated__/graphql';
import { itemFigureClass } from '@/itemUtils';
import { HoverPopupTrigger } from '@/components/global/HoverPopupTrigger';
import { ItemPopupTrigger } from '@/components/item/ItemPopupTrigger';
import { ITEM_FRAGMENT } from '@/components/item/ItemListEntryFragment';
import { useInventoryItemRarities } from './ownedItemRarityFallback';

export const OWNED_ITEM_FRAGMENT = gql`
  fragment OwnedItemEntry on OwnedItem {
    character {
      id
      name
    }
    location
    bank
    slot
    count
    item {
      ...ItemListEntry
    }
  }
  ${ITEM_FRAGMENT}
`;

export type OwnedItemEntry = {
  character: { id: string; name: string };
  location: ItemLocation;
  bank?: string | null;
  slot: number;
  count: number;
  item: Pick<ItemListEntryFragment, 'id' | 'name' | 'iconUrl'> & {
    itemSet?: { id: string } | null;
    rarity?: ItemRarity | null;
  };
};

/** Where an item is, as a player would say it: the bank's name for an extra bank. */
export const useLocationLabel = (): ((
  item: Pick<OwnedItemEntry, 'location' | 'bank'>,
) => string) => {
  const { t } = useTranslation('pages');
  return (item) =>
    item.bank ?? t(`myItems.location.${item.location.toLowerCase()}`);
};

const OwnedItemIcon = ({
  item,
  rarity,
  useBasicTooltip,
}: {
  item: OwnedItemEntry['item'];
  rarity: ItemRarity | null | undefined;
  useBasicTooltip: boolean;
}): ReactElement => {
  const icon = (
    <Link to={`/item/${item.id}`}>
      <figure
        className={`${rarity == null ? '' : itemFigureClass({ rarity, itemSet: item.itemSet })} [item-figure] image is-64x64 m-0`}
      >
        <img src={item.iconUrl} alt={item.name} />
      </figure>
    </Link>
  );

  return useBasicTooltip && rarity == null ? (
    <HoverPopupTrigger
      placement="right-start"
      offset={[0, 6]}
      content={<span className="item-popup-tooltip">{item.name}</span>}
    >
      {icon}
    </HoverPopupTrigger>
  ) : (
    <ItemPopupTrigger itemId={item.id} placement="right-start" offset={[0, 6]}>
      {icon}
    </ItemPopupTrigger>
  );
};

export const OwnedItemTable = ({
  items,
  showCharacter,
  inventoryFallback = false,
}: {
  items: readonly OwnedItemEntry[];
  showCharacter: boolean;
  inventoryFallback?: boolean;
}): ReactElement => {
  const { t } = useTranslation('pages');
  const locationLabel = useLocationLabel();
  const inventoryRarities = useInventoryItemRarities(
    items.map(({ item }) => item.id),
    inventoryFallback,
  );

  return (
    <div className="table-container">
      <table className="table is-fullwidth is-striped is-hoverable is-narrow">
        <thead>
          <tr>
            <th aria-label={t('myItems.icon')} />
            <th>{t('myItems.item')}</th>
            <th className="has-text-right">{t('myItems.count')}</th>
            {showCharacter && <th>{t('myItems.character')}</th>}
            <th>{t('myItems.where')}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((entry) => (
            <tr
              key={`${entry.character.id}-${entry.location}-${entry.bank ?? ''}-${entry.slot}`}
            >
              <td>
                <OwnedItemIcon
                  item={entry.item}
                  rarity={
                    inventoryFallback
                      ? inventoryRarities[entry.item.id]
                      : entry.item.rarity
                  }
                  useBasicTooltip={inventoryFallback}
                />
              </td>
              <td className="is-vcentered">
                <Link to={`/item/${entry.item.id}`}>{entry.item.name}</Link>
              </td>
              <td className="is-vcentered has-text-right">{entry.count}</td>
              {showCharacter && (
                <td className="is-vcentered">
                  <Link to={`/profile/${entry.character.id}`}>
                    {entry.character.name}
                  </Link>
                </td>
              )}
              <td className="is-vcentered">{locationLabel(entry)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
