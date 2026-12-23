import { describe, expect, it } from 'vitest';
import eventIndex from '../../../public/gear-preview/held-motion-events.v1.json';
import {
  type HeldTransition,
  clipHeldMotionOrders,
  heldMotionOrders,
  heldMotionRowsForWeaponPose,
  heldMotionStateAt,
  prepareHeldMotion,
} from './gearPreviewHeldMotion';

describe('source event driven weapon transitions', () => {
  const rows = eventIndex.rows;

  it('retrieves the main hand at the original Draw_main combat event time', () => {
    expect(
      clipHeldMotionOrders(
        {
          duration: 1,
          userData: {
            war_duration: 1,
            war_events: [
              { start: 0.5, type: 'combat', parameter: 'Draw_main' },
            ],
          },
        },
        rows,
      ),
    ).toEqual([{ time: 0.5, type: 4, target: 1 }]);
  });

  it('keeps the main hand stowed after the Holster_main event', () => {
    expect(
      clipHeldMotionOrders(
        {
          duration: 1,
          userData: {
            war_duration: 1,
            war_events: [
              { start: 0.45, type: 'combat', parameter: 'Holster_main' },
            ],
          },
        },
        rows,
      ),
    ).toEqual([{ time: 0.45, type: 3, target: 1 }]);
  });

  it('does not treat unrelated combat events as held-slot operations', () => {
    expect(
      heldMotionOrders(
        [{ time: 0.25, type: 'combat', parameter: 'hit_main' }],
        rows,
        1,
      ),
    ).toEqual([]);
  });

  it('preserves the captured stowed attachment before the draw event', () => {
    expect(
      heldMotionStateAt(
        [{ time: 0.5, type: 4, target: 1 }],
        0.25,
        new Map([[0, { hidden: false, stowed: true }]]),
      ).get(0),
    ).toEqual({ hidden: false, stowed: true });
  });

  it('routes main-hand combat mappings to the drawn ranged slot for ranged poses', () => {
    expect(
      heldMotionRowsForWeaponPose(
        [
          { action: 'draw_main', type: 4, target: 1 },
          { action: 'holster_main', type: 3, target: 1 },
          { action: 'draw_off', type: 4, target: 2 },
        ],
        true,
      ),
    ).toEqual([
      { action: 'draw_main', type: 4, target: 3 },
      { action: 'holster_main', type: 3, target: 3 },
      { action: 'draw_off', type: 4, target: 2 },
    ]);
    expect(
      heldMotionRowsForWeaponPose(
        [{ action: 'draw_main', type: 4, target: 1 }],
        false,
      ),
    ).toEqual([{ action: 'draw_main', type: 4, target: 1 }]);
  });

  it.each([4, 6])(
    'routes combat off-hand events to main hand for native matrix kind %i',
    (kind) => {
      const events = [
        { time: 0.25, type: 'combat', parameter: 'Holster_off' },
        { time: 0.5, type: 'combat', parameter: 'Draw_off' },
      ];
      const orders = heldMotionOrders(
        events,
        heldMotionRowsForWeaponPose(rows, false, kind),
        1,
      );
      expect(heldMotionStateAt(orders, 0.25).get(0)?.stowed).toBe(true);
      expect(heldMotionStateAt(orders, 0.5).get(0)?.stowed).toBe(false);
      expect(heldMotionStateAt(orders, 0.25).get(1)?.stowed).toBe(false);
    },
  );

  it('preserves true off-hand events with a one-handed main weapon', () => {
    const orders = heldMotionOrders(
      [{ time: 0.25, type: 'combat', parameter: 'Holster_off' }],
      heldMotionRowsForWeaponPose(rows, false, 1),
      1,
    );
    expect(orders).toEqual([{ time: 0.25, type: 3, target: 2 }]);
  });

  it('keeps the ranged weapon held until the mapped draw event fires', () => {
    const rangedRows = heldMotionRowsForWeaponPose(
      [{ action: 'draw_main', type: 4, target: 1 }],
      true,
    );
    const baseline = new Map([[2, { hidden: false, stowed: true }]]);
    const orders = [{ time: 0.25, type: 4, target: rangedRows[0].target }];
    expect(heldMotionStateAt(orders, 0.24, baseline).get(2)).toEqual({
      hidden: false,
      stowed: true,
    });
    expect(heldMotionStateAt(orders, 0.25, baseline).get(2)).toEqual({
      hidden: false,
      stowed: false,
    });
  });
});

describe('held equipment across authentic animation boundaries', () => {
  const rows = eventIndex.rows;
  const equipment = new Map([
    [0, { hidden: false, stowed: false }],
    [1, { hidden: false, stowed: false }],
    [2, { hidden: false, stowed: true }],
  ]);
  // Animation set 3, dw, emm_bu_spl_base_t-in and -out, held events only.
  const entry = {
    duration: 1,
    userData: {
      war_duration: 1,
      war_events: [{ start: 0, type: 'misc_on', parameter: 'stow' }],
    },
  };
  const exit = {
    duration: 1,
    userData: {
      war_duration: 1,
      war_events: [{ start: 0.9166667, type: 'misc_off', parameter: 'stow' }],
    },
  };
  const ready = { duration: 2 };
  const begin = (
    clip: Parameters<typeof prepareHeldMotion>[0],
    previous?: HeldTransition,
  ) => prepareHeldMotion(clip, rows, undefined, equipment, previous);
  const at = (motion: ReturnType<typeof begin>, time: number) =>
    heldMotionStateAt(motion.orders, time, motion.baseline);

  it('keeps both items hidden until the matching exit event, even after an entry loop', () => {
    const inside = begin(entry);
    const leaving = begin(exit, inside.transitionAt(0.4));
    for (const slot of [0, 1]) {
      expect(at(inside, 0.4).get(slot)?.hidden).toBe(true);
      expect(at(leaving, 0.91666).get(slot)?.hidden).toBe(true);
      expect(at(leaving, 0.9166667).get(slot)).toEqual(equipment.get(slot));
    }
    expect(at(leaving, 0.98).get(2)).toEqual(equipment.get(2));
    expect(at(begin(exit, leaving.transitionAt(0.98)), 0)).toEqual(
      at(begin(ready), 0),
    );
  });
  it('clears temporary visibility on interruption and ignores an unmatched exit', () => {
    const prior = begin(entry).transitionAt(0.3);
    expect(at(begin(ready, prior), 0)).toEqual(at(begin(ready), 0));
    expect(begin(exit).orders).toEqual([]);
  });
  it('releases temporary attachment overrides to the original inactive stance', () => {
    const orders = heldMotionOrders(
      [
        { time: 0.2, type: 'misc_on', parameter: 'draw_ranged' },
        { time: 0.6, type: 'misc_off', parameter: 'draw_ranged' },
      ],
      rows,
      1,
      equipment,
    );
    expect(heldMotionStateAt(orders, 0.4, equipment).get(2)?.stowed).toBe(
      false,
    );
    expect(heldMotionStateAt(orders, 0.6, equipment).get(2)).toEqual(
      equipment.get(2),
    );
  });
  it('preserves intentional Dwarf hws holster to draw continuity but resets an interrupted pose', () => {
    const holster = begin({
      duration: 1.0416666,
      userData: {
        war_events: [
          { start: 0.5, type: 'combat', parameter: 'holster_main' },
          { start: 0.7916667, type: 'combat', parameter: 'holster_off' },
        ],
      },
    });
    expect(at(holster, 0.57).get(0)?.stowed).toBe(true);
    expect(at(holster, 0.57).get(1)?.stowed).toBe(false);
    expect(at(begin(ready, holster.transitionAt(0.57)), 0)).toEqual(
      at(begin(ready), 0),
    );
    const draw = begin(
      {
        duration: 1,
        userData: {
          war_events: [
            { start: 0.25, type: 'combat', parameter: 'draw_off' },
            { start: 0.375, type: 'combat', parameter: 'draw_main' },
          ],
        },
      },
      holster.transitionAt(0.9),
    );
    expect(at(draw, 0)).toEqual(at(holster, 0.9));
    expect(at(draw, 0.25).get(1)?.stowed).toBe(false);
    expect(at(draw, 0.25).get(0)?.stowed).toBe(true);
    expect(at(draw, 0.375)).toEqual(at(begin(ready), 0));
  });
});
