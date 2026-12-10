import { gql } from '@apollo/client';
import { type FormEvent, type ReactElement, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router';
import type {
  GetMyItemsQuery,
  GetMyItemsRarityFallbackQuery,
} from '@/__generated__/graphql';
import { isAuthError, useSignedInQuery } from '@/auth/useSignedInQuery';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { SignInPanel } from '@/components/me/SignInPanel';
import {
  MY_ITEMS_RARITY_FALLBACK,
  isItemRaritySerializationError,
} from '@/components/me/ownedItemRarityFallback';
import {
  OWNED_ITEM_FRAGMENT,
  OwnedItemTable,
} from '@/components/me/OwnedItemTable';

export const MY_ITEMS = gql`
  query GetMyItems($search: String!) {
    me {
      items(where: { item: { name: { contains: $search } } }) {
        ...OwnedItemEntry
      }
    }
  }
  ${OWNED_ITEM_FRAGMENT}
`;

// Shorter searches match most of what a player has, and every match comes
// with its whole item.
const MIN_SEARCH_LENGTH = 2;

export const MyItems = (): ReactElement => {
  const { t } = useTranslation('pages');
  const [params, setParams] = useSearchParams();
  const search = params.get('search')?.trim() ?? '';
  const [input, setInput] = useState(search);
  const searching = search.length >= MIN_SEARCH_LENGTH;

  const { session, signIn, data, loading, error, code } =
    useSignedInQuery<GetMyItemsQuery>(MY_ITEMS, {
      variables: { search },
      skip: !searching,
    });
  const raritySerializationError = isItemRaritySerializationError(error);
  const fallback = useSignedInQuery<GetMyItemsRarityFallbackQuery>(
    MY_ITEMS_RARITY_FALLBACK,
    {
      variables: { search },
      skip: !searching || !raritySerializationError,
      fetchPolicy: 'no-cache',
    },
  );

  if (session == null) {
    return <SignInPanel heading={t('myItems.title')} onSignIn={signIn} />;
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = input.trim();
    setParams(value === '' ? {} : { search: value });
  };

  const items = data?.me.items ?? [];
  const displayedItems = raritySerializationError
    ? (fallback.data?.me.items ?? [])
    : items;

  return (
    <div className="container is-max-widescreen mt-4">
      <nav className="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li>
            <Link to="/profile">{t('myCharacters.title')}</Link>
          </li>
          <li className="is-active">
            <Link to="/profile/items">{t('myItems.title')}</Link>
          </li>
        </ul>
      </nav>
      <WarhammerPanel heading={t('myItems.title')}>
        <form className="field has-addons mb-4" onSubmit={handleSubmit}>
          <div className="control is-expanded">
            <input
              className="input"
              type="search"
              aria-label={t('myItems.search')}
              placeholder={t('myItems.searchPlaceholder')}
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
          </div>
          <div className="control">
            <button type="submit" className="button">
              {t('myItems.search')}
            </button>
          </div>
        </form>
        {!searching && <p>{t('myItems.prompt')}</p>}
        {(loading || (raritySerializationError && fallback.loading)) && (
          <progress className="progress" />
        )}
        {error != null && !isAuthError(code) && !raritySerializationError && (
          <ErrorMessage name={error.name} message={error.message} />
        )}
        {raritySerializationError && searching && fallback.error != null && (
          <ErrorMessage
            name={fallback.error.name}
            message={fallback.error.message}
          />
        )}
        {!raritySerializationError &&
          searching &&
          data != null &&
          displayedItems.length === 0 && (
            <p>{t('myItems.noMatches', { search })}</p>
          )}
        {raritySerializationError &&
          searching &&
          fallback.data != null &&
          displayedItems.length === 0 && (
            <p>{t('myItems.noMatches', { search })}</p>
          )}
        {searching && displayedItems.length > 0 && (
          <OwnedItemTable
            items={displayedItems}
            showCharacter
            inventoryFallback={raritySerializationError}
          />
        )}
      </WarhammerPanel>
    </div>
  );
};
