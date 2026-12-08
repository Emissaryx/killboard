import { gql } from '@apollo/client';
import { describe, expect, it } from 'vitest';
import { createCache } from './apolloCache';

const CHARACTERS = gql`
  query Characters {
    me {
      characters {
        id
        name
      }
    }
  }
`;

const CHARACTER = gql`
  query Character($id: ID!) {
    me {
      character(id: $id) {
        id
        name
      }
    }
  }
`;

describe('createCache', () => {
  it("keeps the signed-in user's characters when another part of them loads", () => {
    const cache = createCache();
    cache.writeQuery({
      query: CHARACTERS,
      data: {
        me: {
          __typename: 'Viewer',
          characters: [{ __typename: 'Character', id: '1', name: 'Falinsiel' }],
        },
      },
    });
    cache.writeQuery({
      query: CHARACTER,
      variables: { id: '1' },
      data: {
        me: {
          __typename: 'Viewer',
          character: {
            __typename: 'OwnedCharacter',
            id: '1',
            name: 'Falinsiel',
          },
        },
      },
    });

    expect(cache.readQuery({ query: CHARACTERS })).toEqual({
      me: {
        __typename: 'Viewer',
        characters: [{ __typename: 'Character', id: '1', name: 'Falinsiel' }],
      },
    });
  });
});
