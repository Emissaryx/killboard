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

const renderPage = (
  mocks: ComponentProps<typeof MockedProvider>['mocks'] = [],
) =>
  render(
    <MockedProvider mocks={mocks}>
      <MemoryRouter initialEntries={['/my-characters']}>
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

  it("lists the signed-in user's characters", async () => {
    signIn();
    renderPage([
      {
        request: { query: MY_CHARACTERS },
        result: {
          data: {
            me: {
              __typename: 'Viewer',
              characters: [
                {
                  __typename: 'Character',
                  id: '1',
                  name: 'Grimgor',
                  career: Career.BlackOrc,
                  level: 40,
                  renownRank: 80,
                },
              ],
            },
          },
        },
      },
    ]);

    const link = await screen.findByRole('link', { name: 'Grimgor' });
    expect(link).toHaveAttribute('href', '/character/1');
    expect(
      screen.getByRole('button', { name: 'Sign out' }),
    ).toBeInTheDocument();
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
