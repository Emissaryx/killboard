import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useLocation, useParams } from 'react-router';
import { ErrorMessage } from '@/components/global/ErrorMessage';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { QueryPagination } from '@/components/global/QueryPagination';
import { searchPath } from '@/components/global/searchScope';
import type { SearchGuildsQuery } from '../__generated__/graphql';
import { type ReactElement, useState } from 'react';
import clsx from 'clsx';

export const SEARCH_GUILD = gql`
  query SearchGuilds(
    $query: String!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    guilds(
      where: { name: { contains: $query } }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      nodes {
        id
        name
        level
        leader {
          id
          level
          name
          renownRank
        }
        members {
          totalCount
        }
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
      totalCount
    }
  }
`;

/** Old guild search links now open the guild scope of the search page. */
export const SearchGuildRedirect = (): ReactElement => {
  const { query = '' } = useParams();
  const { hash } = useLocation();
  return <Navigate to={`${searchPath(query, 'guilds')}${hash}`} replace />;
};

export const GuildSearchResults = ({
  query,
}: {
  query: string;
}): ReactElement => {
  const [perPage, setPerPage] = useState(25);

  const { t } = useTranslation(['common', 'pages']);
  const { loading, error, data, refetch } = useQuery<SearchGuildsQuery>(
    SEARCH_GUILD,
    {
      variables: { first: perPage, query },
    },
  );
  const { width } = useWindowDimensions();
  const isMobile = width <= 768;

  const guilds = data?.guilds;

  if (loading) {
    return <progress className="progress" aria-label={t('common:loading')} />;
  }
  if (error) {
    return <ErrorMessage name={error.name} message={error.message} />;
  }
  if (guilds?.nodes == null) {
    return <ErrorMessage customText={t('common:notFound')} />;
  }

  return (
    <>
      <p className="help search-result-count">
        {t('pages:searchPage.matchCount', { count: guilds.totalCount })}
      </p>
      <div className="table-container">
        <table
          className={clsx(
            'table',
            'is-striped',
            'is-hoverable',
            isMobile ? 'is-narrow' : 'is-fullwidth',
          )}
        >
          <thead>
            <tr>
              <th>{t('pages:searchPageGuild.guild')}</th>
              <th>{t('pages:searchPageGuild.leader')}</th>
              <th>{t('pages:searchPageGuild.members')}</th>
              <th>{t('pages:searchPageGuild.level')}</th>
            </tr>
          </thead>
          <tbody>
            {guilds.nodes.length === 0 ? (
              <tr>
                <td colSpan={4}>{t('common:notFound')}</td>
              </tr>
            ) : (
              guilds.nodes.map((guild) => (
                <tr key={guild.id}>
                  <td>
                    <Link to={`/guild/${guild.id}`}>{guild.name}</Link>
                  </td>
                  <td>
                    <Link to={`/character/${guild.leader?.id}`}>
                      {guild.leader?.name}
                    </Link>
                  </td>
                  <td>{guild.members?.totalCount}</td>
                  <td>{guild.level}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <QueryPagination
        layout="footer"
        pageInfo={guilds.pageInfo}
        perPage={perPage}
        onPerPageChange={setPerPage}
        refetch={refetch}
      />
    </>
  );
};
