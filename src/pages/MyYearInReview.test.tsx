import { InMemoryCache, gql } from '@apollo/client';
import type { MockLink } from '@apollo/client/testing';
import { MockedProvider } from '@apollo/client/testing/react';
import { act, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Career } from '@/__generated__/graphql';
import { signOut } from '@/auth/auth';
import { storeTestUser } from '@/auth/testUser';
import { MY_YEAR_IN_REVIEW_CHARACTERS, MyYearInReview } from './MyYearInReview';

vi.mock(
  '@/components/character/yearInReview/CharacterYearInReview',
  async (importOriginal) => ({
    ...(await importOriginal<object>()),
    CharacterYearInReview: ({ character }: { character: { id: string } }) => (
      <p>Review of {character.id}</p>
    ),
  }),
);

vi.mock(
  '@/components/character/yearInReview/AccountYearInReview',
  async (importOriginal) => ({
    ...(await importOriginal<object>()),
    AccountYearInReview: ({
      characters,
      name,
    }: {
      characters: readonly { name: string }[];
      name: string | null;
    }) => (
      <>
        <p>Review of {characters.map((c) => c.name).join(' and ')}</p>
        <p>Journal of {name}</p>
      </>
    ),
  }),
);

const signIn = () => storeTestUser({ accessToken: 'token' });

const character = (id: string, name: string) => ({
  __typename: 'Character' as const,
  id,
  name,
  career: Career.BlackOrc,
  level: 40,
  renownRank: 80,
});

const myCharacters = {
  request: { query: MY_YEAR_IN_REVIEW_CHARACTERS },
  result: {
    data: {
      me: {
        __typename: 'Viewer',
        gameAccounts: [
          { __typename: 'GameAccount', name: 'Grimgor' },
          { __typename: 'GameAccount', name: 'Skarsnik' },
        ],
        characters: [character('1501025', 'Abe'), character('890250', 'Zed')],
      },
    },
  },
};

const renderAt = (
  path: string,
  {
    mocks = [myCharacters],
    cache = new InMemoryCache(),
  }: { mocks?: MockLink.MockedResponse[]; cache?: InMemoryCache } = {},
) =>
  render(
    <MockedProvider mocks={mocks} cache={cache}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/profile/year-in-review" element={<MyYearInReview />} />
          <Route
            path="/profile/year-in-review/:position"
            element={<MyYearInReview />}
          />
        </Routes>
      </MemoryRouter>
    </MockedProvider>,
  );

describe('MyYearInReview', () => {
  beforeEach(() => {
    signOut();
  });

  it('asks a signed-out visitor to sign in', () => {
    renderAt('/profile/year-in-review');

    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
    expect(
      screen.getByText(/your 2026 across all your characters/),
    ).toBeInTheDocument();
  });

  it('reviews all the signed-in player’s characters together', async () => {
    signIn();
    renderAt('/profile/year-in-review');

    expect(
      await screen.findByText('Review of Zed and Abe'),
    ).toBeInTheDocument();
    // The tome's title page names the game accounts it covers.
    expect(
      screen.getByText('Journal of Grimgor and Skarsnik'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Your 2026 in Review' }),
    ).toBeInTheDocument();
  });

  it('reviews one of the player’s characters, found by its place on the account', async () => {
    signIn();
    renderAt('/profile/year-in-review/2');

    expect(await screen.findByText('Review of 1501025')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Abe: 2026 in Review' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'All your characters' }),
    ).toHaveAttribute('href', '/profile/year-in-review');
  });

  it('does not look characters up by id', async () => {
    signIn();
    renderAt('/profile/year-in-review/890250');

    expect(
      await screen.findByText("That character isn't on your account."),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Review of/)).not.toBeInTheDocument();
  });

  it('shows it loading only until the book opens', async () => {
    signIn();
    const cache = new InMemoryCache();
    renderAt('/profile/year-in-review', {
      cache,
      mocks: [myCharacters, { ...myCharacters, delay: 100 }],
    });

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(
      await screen.findByText('Review of Zed and Abe'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();

    // Another query under `me` that drops the characters from the cache sends
    // the page to fetch them again, with the book already open.
    act(() => {
      cache.writeQuery({
        query: gql`
          query OtherPartOfMe {
            me {
              character(id: "1") {
                liveEvents {
                  lastProgressedAt
                }
              }
            }
          }
        `,
        data: {
          me: {
            __typename: 'Viewer',
            character: { __typename: 'OwnedCharacter', liveEvents: [] },
          },
        },
      });
    });

    // While the characters are on their way again.
    await act(() => new Promise((resolve) => setTimeout(resolve, 20)));
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(screen.getByText('Review of Zed and Abe')).toBeInTheDocument();
    await waitFor(() =>
      expect(
        cache.readQuery({ query: MY_YEAR_IN_REVIEW_CHARACTERS }),
      ).not.toBeNull(),
    );
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });
});
