import { gql } from '@apollo/client';
import { useApolloClient } from '@apollo/client/react';
import { parse } from 'graphql';
import { useEffect, useState } from 'react';
import type { ItemRarity } from '@/__generated__/graphql';

const ITEM_RARITY_SERIALIZATION_MESSAGE =
  'ItemRarity cannot coerce the runtime value of type `Common.Enums.ItemRarity`';

export const isItemRaritySerializationError = (
  error: Error | null | undefined,
): boolean =>
  error?.message.includes(ITEM_RARITY_SERIALIZATION_MESSAGE) ?? false;

export const OWNED_ITEM_RARITY_FALLBACK_FRAGMENT = gql`
  fragment OwnedItemRarityFallback on OwnedItem {
    character {
      id
      name
    }
    location
    bank
    slot
    count
    item {
      id
      name
      iconUrl
      itemSet {
        id
      }
    }
  }
`;

export const MY_CHARACTER_ITEMS_RARITY_FALLBACK = gql`
  query GetMyCharacterItemsRarityFallback($id: ID!) {
    me {
      character(id: $id) {
        items {
          ...OwnedItemRarityFallback
        }
      }
    }
  }

  ${OWNED_ITEM_RARITY_FALLBACK_FRAGMENT}
`;

export const MY_ITEMS_RARITY_FALLBACK = gql`
  query GetMyItemsRarityFallback($search: String!) {
    me {
      items(where: { item: { name: { contains: $search } } }) {
        ...OwnedItemRarityFallback
      }
    }
  }

  ${OWNED_ITEM_RARITY_FALLBACK_FRAGMENT}
`;

export const buildInventoryItemRarityQuery = (itemIds: readonly string[]) => {
  const variableDefinitions = itemIds
    .map((_, index) => `$id${index}: ID!`)
    .join(', ');
  const fields = itemIds
    .map((_, index) => `item${index}: item(id: $id${index}) { id rarity }`)
    .join('\n');

  return {
    query: parse(
      `query InventoryItemRarities(${variableDefinitions}) { ${fields} }`,
    ),
    variables: Object.fromEntries(
      itemIds.map((id, index) => [`id${index}`, id]),
    ),
    aliases: itemIds.map((_, index) => `item${index}`),
  };
};

type InventoryItemRarityBatch = Record<
  string,
  { id: string; rarity: ItemRarity } | null
>;

const BATCH_SIZE = 25;
const REQUEST_DELAY_MS = 250;

export const useInventoryItemRarities = (
  itemIds: readonly string[],
  enabled: boolean,
): Record<string, ItemRarity | null> => {
  const client = useApolloClient();
  const itemIdsKey = enabled ? JSON.stringify([...new Set(itemIds)]) : '';
  const [rarities, setRarities] = useState<Record<string, ItemRarity | null>>(
    {},
  );

  useEffect(() => {
    const ids: string[] = itemIdsKey ? JSON.parse(itemIdsKey) : [];
    let active = true;

    if (ids.length === 0) {
      setRarities({});
      return () => {
        active = false;
      };
    }

    setRarities({});

    void (async () => {
      const result: Record<string, ItemRarity | null> = {};

      for (let offset = 0; offset < ids.length; offset += BATCH_SIZE) {
        if (!active) return;

        const batch = ids.slice(offset, offset + BATCH_SIZE);
        const { query, variables, aliases } =
          buildInventoryItemRarityQuery(batch);

        try {
          const response = await client.query<
            InventoryItemRarityBatch,
            Record<string, string>
          >({
            query,
            variables,
            errorPolicy: 'all',
            fetchPolicy: 'no-cache',
          });

          if (
            response.error != null &&
            !isItemRaritySerializationError(response.error)
          ) {
            throw response.error;
          }

          batch.forEach((id, index) => {
            result[id] = response.data?.[aliases[index]]?.rarity ?? null;
          });
        } catch {
          batch.forEach((id) => {
            result[id] = null;
          });
        }

        if (active) {
          setRarities({ ...result });
        }

        if (offset + BATCH_SIZE < ids.length) {
          await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY_MS));
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [client, itemIdsKey]);

  return rarities;
};
