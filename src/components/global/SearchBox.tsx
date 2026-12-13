import type { FormEvent, ReactElement } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';
import { trackSearch } from '@/analytics';
import { WarhammerSelect } from '@/components/global/WarhammerFormControls';
import {
  SEARCH_SCOPES,
  type SearchScope,
  searchPath,
} from '@/components/global/searchScope';
import './SearchBox.scss';

export const SearchBox = ({
  initialQuery,
  scope: initialScope,
}: {
  /** The query being shown, on a results page. */
  initialQuery?: string;
  /**
   * The type being shown, on a results page. Only then is the type dropdown
   * shown; searches started anywhere else cover everything.
   */
  scope?: SearchScope;
}): ReactElement => {
  const { t } = useTranslation('components');
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState(initialQuery ?? '');
  const [scope, setScope] = useState<SearchScope>(initialScope ?? 'all');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setQuery(initialQuery ?? '');
  }, [initialQuery]);
  useEffect(() => {
    setScope(initialScope ?? 'all');
  }, [initialScope]);

  useEffect(() => {
    const state = location.state;
    if (
      typeof state === 'object' &&
      state !== null &&
      'focusSearch' in state &&
      state.focusSearch === true
    ) {
      input.current?.focus();
    }
  }, [location.key, location.state]);

  const applyQuery = (value: string, nextScope: SearchScope): void => {
    const normalized = value.trim();
    if (!normalized) {
      return;
    }
    trackSearch(normalized, nextScope);
    void navigate(searchPath(normalized, nextScope), {
      state: { focusSearch: true },
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    applyQuery(query, scope);
  };

  const scopeOptions = SEARCH_SCOPES.map((value) => ({
    value,
    label: t(`searchBox.scopes.${value}`),
  }));

  return (
    <form onSubmit={handleSubmit} role="search">
      <div className="search-box mb-4">
        <p className="control has-icons-left search-box-query">
          <input
            ref={input}
            className="input"
            type="search"
            aria-label={t('searchBox.placeholder') ?? ''}
            placeholder={t('searchBox.placeholder') ?? ''}
            value={query}
            onChange={(event) => {
              setQuery(event.currentTarget.value);
            }}
          />
          <button
            className="icon is-small is-left search-box-submit"
            type="submit"
            aria-label={t('searchBox.submit') ?? ''}
            title={t('searchBox.submit') ?? ''}
            style={{
              background: 'transparent',
              border: 0,
              color: 'inherit',
              cursor: 'pointer',
              pointerEvents: 'auto',
            }}
          >
            <i className="fas fa-search" />
          </button>
        </p>
        {initialScope !== undefined && (
          <div className="search-box-scope">
            <WarhammerSelect
              id="search-box-scope"
              label={t('searchBox.scope')}
              hideLabel
              value={scope}
              options={scopeOptions}
              onChange={(value) => {
                const nextScope = value as SearchScope;
                setScope(nextScope);
                applyQuery(query, nextScope);
              }}
            />
          </div>
        )}
      </div>
    </form>
  );
};
