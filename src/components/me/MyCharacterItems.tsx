import { gql } from '@apollo/client';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import {
  type GetMyCharacterItemsQuery,
  ItemLocation,
} from '@/__generated__/graphql';
import { useSignedInQuery } from '@/auth/useSignedInQuery';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import {
  OWNED_ITEM_FRAGMENT,
  OwnedItemTable,
  useLocationLabel,
} from './OwnedItemTable';

export const MY_CHARACTER_ITEMS = gql`
  query GetMyCharacterItems($id: ID!) {
    me {
      character(id: $id) {
        items {
          ...OwnedItemEntry
        }
      }
    }
  }
  ${OWNED_ITEM_FRAGMENT}
`;

// The order a player looks through their things in.
const LOCATION_ORDER: ItemLocation[] = [
  ItemLocation.Equipped,
  ItemLocation.Backpack,
  ItemLocation.Bank,
  ItemLocation.Crafting,
  ItemLocation.Currency,
  ItemLocation.Quest,
  ItemLocation.Overflow,
];

export const MyCharacterItems = ({ id }: { id: string }): ReactElement => {
  const { t } = useTranslation('pages');
  const locationLabel = useLocationLabel();
  const { data, loading, error } = useSignedInQuery<GetMyCharacterItemsQuery>(
    MY_CHARACTER_ITEMS,
    { variables: { id } },
  );

  if (loading) {
    return <progress className="progress" />;
  }
  if (error != null) {
    return <ErrorMessage name={error.name} message={error.message} />;
  }

  const items = data?.me.character?.items ?? [];
  if (items.length === 0) {
    return <p>{t('myItems.noItems')}</p>;
  }

  // One section per place, extra banks each under their own name, in slot order.
  const sections = new Map<string, typeof items>();
  for (const item of items.toSorted(
    (a, b) =>
      LOCATION_ORDER.indexOf(a.location) - LOCATION_ORDER.indexOf(b.location) ||
      (a.bank ?? '').localeCompare(b.bank ?? '') ||
      a.slot - b.slot,
  )) {
    const label = locationLabel(item);
    sections.set(label, [...(sections.get(label) ?? []), item]);
  }

  return (
    <>
      {[...sections].map(([label, sectionItems]) => (
        <section className="mb-5" key={label}>
          <h3 className="title is-6 mb-2">{label}</h3>
          <OwnedItemTable items={sectionItems} showCharacter={false} />
        </section>
      ))}
    </>
  );
};
