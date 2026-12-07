import { gql } from '@apollo/client';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import type { GetMyItemHoldersQuery } from '@/__generated__/graphql';
import { useSignedInQuery } from '@/auth/useSignedInQuery';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { OWNED_ITEM_FRAGMENT, OwnedItemTable } from './OwnedItemTable';

export const MY_ITEM_HOLDERS = gql`
  query GetMyItemHolders($id: ID!) {
    item(id: $id) {
      id
      myItems {
        ...OwnedItemEntry
      }
    }
  }
  ${OWNED_ITEM_FRAGMENT}
`;

/** On an item's page, where the signed-in user's characters have it. */
export const MyItemHolders = ({
  itemId,
}: {
  itemId: string;
}): ReactElement | null => {
  const { t } = useTranslation('pages');
  const { session, data } = useSignedInQuery<GetMyItemHoldersQuery>(
    MY_ITEM_HOLDERS,
    { variables: { id: itemId } },
  );

  const items = data?.item?.myItems;
  if (session == null || items == null) {
    return null;
  }

  return (
    <WarhammerPanel className="mb-4" heading={t('myLookups.yourCharacters')}>
      {items.length === 0 ? (
        <p>{t('myLookups.noItem')}</p>
      ) : (
        <OwnedItemTable items={items} showCharacter />
      )}
    </WarhammerPanel>
  );
};
