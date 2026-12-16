/// <reference types="node" />
import { readFileSync } from 'node:fs';
import index from '../../../public/gear-preview/old-world-armour-index.v1.json';
import { describe, expect, it } from 'vitest';
import {
  armourCandidateIds,
  dedupeSetsByMembership,
  snapshotArmourCandidates,
} from './gearPreviewSetMembership';

describe('supplemental armour membership', () => {
  it.each(Object.entries(index.careers))(
    'resolves all 38 API sets from the existing %s snapshot',
    (career, client) => {
      type Row = {
        id: string;
        itemSet?: { id: string; items: { id: string }[] } | null;
      };
      const snapshot = JSON.parse(
        readFileSync(
          `public/gear-preview/catalogues/v1/${career}.json`,
          'utf8',
        ),
      ) as {
        armor: Row[];
        indexedArmourCandidateRows: Row[];
        indexedArmourRelatedMemberRows: Row[];
        indexedArmourMissingCandidateIds: string[];
      };
      const clientIds = client.sets.flatMap((set) => set.itemIds);
      const ids = armourCandidateIds(career, clientIds);
      expect(new Set(ids).size).toBe(ids.length);
      const rows = snapshotArmourCandidates(ids, snapshot);
      expect(rows).toBeDefined();
      const members = [
        ...(rows?.values() ?? []),
        ...snapshot.indexedArmourRelatedMemberRows,
      ];
      const byId = new Map(members.map((row) => [row.id, row]));
      const sets = new Map(
        members.flatMap((row) =>
          row.itemSet ? [[row.itemSet.id, row.itemSet] as const] : [],
        ),
      );
      expect(sets.size).toBe(38);
      for (const set of sets.values()) {
        expect(
          set.items.every((item) => byId.has(item.id)),
          set.id,
        ).toBe(true);
      }
      expect(ids.filter((id) => !rows?.has(id))).toEqual(
        snapshot.indexedArmourMissingCandidateIds,
      );
    },
  );

  it('falls back to live data if the snapshot lacks a supplemental member', () => {
    expect(
      snapshotArmourCandidates(['one', 'two'], {
        indexedArmourCandidateRows: [],
        indexedArmourMissingCandidateIds: [],
        armor: [{ id: 'one' }],
      }),
    ).toBeUndefined();
  });
});

describe('armour set aliases', () => {
  it('merges duplicate entries only when every member item ID matches', () => {
    const source = [
      {
        id: 'braggart',
        name: 'Braggart',
        membershipIds: ['body-a', 'boots-a'],
      },
      {
        id: 'braggart-alias',
        name: 'Braggart Alias',
        membershipIds: ['boots-a', 'body-a'],
      },
      {
        id: 'decimator',
        name: 'Decimator',
        membershipIds: ['body-b', 'boots-b'],
      },
    ];

    expect(dedupeSetsByMembership(source)).toEqual([
      {
        ...source[0],
        aliases: ['braggart', 'braggart-alias'],
      },
      {
        ...source[2],
        aliases: ['decimator'],
      },
    ]);
  });
});
