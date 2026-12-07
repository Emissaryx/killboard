import { GraphQLError } from 'graphql';
import { MockedProvider } from '@apollo/client/testing/react';
import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { Career } from '@/__generated__/graphql';
import { refreshSession, signOut } from '@/auth/auth';
import { MY_CHARACTERS, MyCharacters } from './MyCharacters';

const signIn = () => {
  localStorage.setItem(
    'killboard.auth.session',
    JSON.stringify({ accessToken: 'token', expiresAt: Date.now() + 3_600_000 }),
  );
  refreshSession();
};

const character = (id: string, name: string) => ({
  __typename: 'Character' as const,
  id,
  name,
  career: Career.BlackOrc,
  level: 40,
  renownRank: 80,
});

const gameAccounts = (
  accounts: {
    name: string | null;
    characters: ReturnType<typeof character>[];
  }[],
) => ({
  request: { query: MY_CHARACTERS },
  result: {
    data: {
      me: {
        __typename: 'Viewer',
        gameAccounts: accounts.map((account) => ({
          __typename: 'GameAccount',
          ...account,
        })),
      },
    },
  },
});

// Each account's characters come sorted by name from the API.
const twoAccounts = () =>
  gameAccounts([
    { name: 'Main', characters: [character('2', 'Zed')] },
    { name: null, characters: [] },
    { name: 'Alt', characters: [character('1', 'Abe')] },
  ]);

// The character links in page order.
const names = () =>
  screen
    .getAllByRole('link')
    .filter(
      (link) =>
        link.getAttribute('href')?.startsWith('/my-characters/') &&
        link.getAttribute('href') !== '/my-characters/items',
    )
    .map((link) => link.textContent);

const renderPage = (
  mocks: ComponentProps<typeof MockedProvider>['mocks'] = [],
  path = '/my-characters',
) =>
  render(
    <MockedProvider mocks={mocks}>
      <MemoryRouter initialEntries={[path]}>
        <MyCharacters />
      </MemoryRouter>
    </MockedProvider>,
  );

describe('My Characters', () => {
  beforeEach(() => {
    localStorage.clear();
    signOut();
  });

  it('asks a signed-out visitor to sign in', () => {
    renderPage();

    expect(
      screen.getByText(
        'Sign in with your Return of Reckoning account to see your characters.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('lists the characters of a single account without view tabs', async () => {
    signIn();
    renderPage([
      gameAccounts([{ name: 'Main', characters: [character('1', 'Grimgor')] }]),
    ]);

    const link = await screen.findByRole('link', { name: 'Grimgor' });
    expect(link).toHaveAttribute('href', '/my-characters/1');
    expect(
      screen.getByRole('button', { name: 'Sign out' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'By account' })).toBeNull();
  });

  it('groups the characters by account', async () => {
    signIn();
    renderPage([twoAccounts()]);

    expect(
      await screen.findByRole('heading', { name: 'Main' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Account 2' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('No characters on this account yet.'),
    ).toBeInTheDocument();
    expect(names()).toEqual(['Zed', 'Abe']);
    expect(screen.getByRole('link', { name: 'By account' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('lists every character in one list by name', async () => {
    signIn();
    renderPage([twoAccounts()], '/my-characters?view=all');

    await screen.findByRole('link', { name: 'Abe' });
    expect(screen.queryByRole('heading', { name: 'Main' })).toBeNull();
    expect(names()).toEqual(['Abe', 'Zed']);
    expect(
      screen.getByRole('link', { name: 'All characters' }),
    ).toHaveAttribute('aria-current', 'page');
  });

  it('says so when the accounts cannot be read', async () => {
    signIn();
    renderPage([
      {
        request: { query: MY_CHARACTERS },
        result: {
          errors: [
            new GraphQLError('unavailable', {
              extensions: { code: 'GAME_ACCOUNTS_UNAVAILABLE' },
            }),
          ],
        },
      },
    ]);

    expect(
      await screen.findByText(
        "Your accounts can't be read right now. Try again shortly.",
      ),
    ).toBeInTheDocument();
  });

  it('signs out when the token is no longer accepted', async () => {
    signIn();
    renderPage([
      {
        request: { query: MY_CHARACTERS },
        result: {
          errors: [
            new GraphQLError('not signed in', {
              extensions: { code: 'AUTH_NOT_AUTHENTICATED' },
            }),
          ],
        },
      },
    ]);

    expect(
      await screen.findByRole('button', { name: 'Sign in' }),
    ).toBeInTheDocument();
  });
});
