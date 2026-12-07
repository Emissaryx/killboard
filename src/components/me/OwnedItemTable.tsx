import { gql } from '@apollo/client';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type {
  ItemListEntryFragment,
  ItemLocation,
} from '@/__generated__/graphql';
import { ItemIconWithPopup } from '@/components/item/ItemIconWithPopup';
import { ITEM_FRAGMENT } from '@/components/item/ItemListEntryFragment';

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
  item: ItemListEntryFragment;
};

/** Where an item is, as a player would say it: the bank's name for an extra bank. */
export const useLocationLabel = (): ((
  item: Pick<OwnedItemEntry, 'location' | 'bank'>,
) => string) => {
  const { t } = useTranslation('pages');
  return (item) =>
    item.bank ?? t(`myItems.location.${item.location.toLowerCase()}`);
};

export const OwnedItemTable = ({
  items,
  showCharacter,
}: {
  items: readonly OwnedItemEntry[];
  showCharacter: boolean;
}): ReactElement => {
  const { t } = useTranslation('pages');
  const locationLabel = useLocationLabel();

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
                <ItemIconWithPopup item={entry.item} />
              </td>
              <td className="is-vcentered">
                <Link to={`/item/${entry.item.id}`}>{entry.item.name}</Link>
              </td>
              <td className="is-vcentered has-text-right">{entry.count}</td>
              {showCharacter && (
                <td className="is-vcentered">
                  <Link to={`/my-characters/${entry.character.id}`}>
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
