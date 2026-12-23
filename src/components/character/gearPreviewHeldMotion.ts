import type { Object3D } from 'three';

export type MiscHeldMotionRow = {
  action: string;
  type: number;
  target: number;
};
export type HeldMotionEvent = {
  time: number;
  type: string;
  parameter: string;
};
export type HeldMotionOrder = { time: number; type: number; target: number };
export type HeldMotionState = { hidden: boolean; stowed: boolean };
export type HeldMotionBaseline = ReadonlyMap<number, HeldMotionState>;

/**
 * WARDEV's combat motion processor (0x58ed38–0x58ee39) routes off-hand draw and
 * holster events to Main Hand for the Great Axe (4) and Staff (6) matrix kinds.
 */
export const heldMotionRowsForWeaponPose = (
  rows: readonly MiscHeldMotionRow[],
  rangedDrawn: boolean,
  mainHandKind = 0,
): MiscHeldMotionRow[] =>
  rows.map((row) => {
    const action = row.action.toLowerCase();
    if (rangedDrawn && ['draw_main', 'holster_main'].includes(action)) {
      return { ...row, target: 3 };
    }
    if (
      !rangedDrawn &&
      (mainHandKind === 4 || mainHandKind === 6) &&
      ['draw_off', 'holster_off'].includes(action)
    ) {
      return { ...row, target: 1 };
    }
    return row;
  });

export type HeldTransition = {
  temporary: Set<string>;
  stowed: Set<number>;
};
const heldSlots = [0, 1, 2, 3, 4];

/** Adapted from Wartool castHeldOrders.ts for player preview hide/show/stow/retrieve events. */
export const heldMotionOrders = (
  events: HeldMotionEvent[],
  rows: MiscHeldMotionRow[],
  actionEnd: number | null,
  baseline?: HeldMotionBaseline,
  inherited: ReadonlySet<string> = new Set(),
): HeldMotionOrder[] => {
  const orders: HeldMotionOrder[] = [];
  const active = new Map<string, MiscHeldMotionRow[]>();
  const combat: HeldMotionOrder[] = [];
  for (const name of inherited) {
    const matching = rows.filter((row) => row.action.toLowerCase() === name);
    active.set(name, matching);
    for (const { type, target } of matching)
      orders.push({ time: 0, type, target });
  }
  const undo = (name: string, time: number) => {
    const rowsForEvent = active.get(name);
    if (!rowsForEvent) return;
    active.delete(name);
    // Release only this temporary override. Other active overrides and the
    // equipment's initial stow state still apply.
    const remaining = [...active.values()]
      .flat()
      .map(({ type, target }) => ({ time, type, target }));
    const restored = heldMotionStateAt(
      [...combat, ...remaining],
      time,
      baseline,
    );
    for (const row of rowsForEvent) {
      const slots = row.target === 0 ? heldSlots : [row.target - 1];
      const types = slots.map((slot) => {
        const state = restored.get(slot);
        return row.type <= 2 ? (state?.hidden ? 1 : 2) : state?.stowed ? 3 : 4;
      });
      if (types.every((type) => type === types[0]))
        orders.push({ time, type: types[0], target: row.target });
      else
        slots.forEach((slot, i) =>
          orders.push({ time, type: types[i], target: slot + 1 }),
        );
    }
  };

  for (const event of [...events].sort((a, b) => a.time - b.time)) {
    const type = event.type.toLowerCase();
    const name = event.parameter.toLowerCase();
    if (type === 'combat') {
      const played = rows.filter((row) => row.action.toLowerCase() === name);
      for (const row of played) {
        if (row.type >= 1 && row.type <= 4) {
          const order = {
            time: event.time,
            type: row.type,
            target: row.target,
          };
          orders.push(order);
          combat.push(order);
        }
      }
      continue;
    }
    if (type === 'misc_off') {
      undo(name, event.time);
      continue;
    }
    if (type !== 'misc_on' && type !== 'misc') continue;
    const played = rows.filter((row) => row.action.toLowerCase() === name);
    for (const row of played) {
      if (row.type >= 1 && row.type <= 4)
        orders.push({ time: event.time, type: row.type, target: row.target });
    }
    active.set(name, played);
  }
  if (actionEnd != null)
    for (const name of active.keys()) undo(name, actionEnd);
  return orders;
};

/** Returns Wartool's held-slot state at an animation time. Target 0 addresses every slot. */
export const heldMotionStateAt = (
  orders: HeldMotionOrder[],
  time: number,
  baseline?: HeldMotionBaseline,
): Map<number, HeldMotionState> => {
  const state = new Map(
    heldSlots.map((slot) => [
      slot,
      { ...(baseline?.get(slot) ?? { hidden: false, stowed: false }) },
    ]),
  );
  for (const order of orders) {
    if (order.time > time) continue;
    for (const slot of order.target === 0 ? heldSlots : [order.target - 1]) {
      const held = state.get(slot);
      if (!held) continue;
      if (order.type === 1 || order.type === 2) held.hidden = order.type === 1;
      else if (order.type === 3 || order.type === 4)
        held.stowed = order.type === 3;
    }
  }
  return state;
};

/** Mirrors Wartool CastScene.poseHeld: hide models or move their Root to a stow/held bone. */
export const poseHeldMotionItems = (
  body: Object3D,
  orders: HeldMotionOrder[],
  time: number,
  baseline?: HeldMotionBaseline,
) => {
  if (orders.length === 0 && !baseline) return;
  const states = heldMotionStateAt(orders, time, baseline);
  const items: Object3D[] = [];
  body.traverse((object) => {
    if (typeof object.userData.heldSlot === 'number') items.push(object);
  });
  for (const item of items) {
    const state = states.get(Number(item.userData.heldSlot));
    item.visible = state?.hidden !== true;
    const wanted =
      state?.stowed === true && typeof item.userData.stowBone === 'string'
        ? item.userData.stowBone
        : item.userData.heldBone;
    if (typeof wanted === 'string' && item.parent?.name !== wanted)
      body.getObjectByName(wanted)?.add(item);
  }
  body.updateMatrixWorld(true);
};

type MotionClip = { userData?: Record<string, unknown>; duration: number };

const readMotion = (clip: MotionClip, metadata?: Record<string, unknown>) => {
  const extras = { ...clip.userData, ...metadata };
  const events = Array.isArray(extras.war_events)
    ? extras.war_events.flatMap((entry): HeldMotionEvent[] => {
        if (entry == null || typeof entry !== 'object') return [];
        const value = entry as Record<string, unknown>;
        return typeof value.start === 'number' &&
          typeof value.type === 'string' &&
          typeof value.parameter === 'string' &&
          ['combat', 'misc_on', 'misc_off', 'misc'].includes(
            value.type.toLowerCase(),
          )
          ? [
              {
                time: value.start,
                type: value.type,
                parameter: value.parameter,
              },
            ]
          : [];
      })
    : [];
  const actionEnd =
    typeof extras.war_duration === 'number' &&
    Number.isFinite(extras.war_duration)
      ? extras.war_duration
      : null;
  return { events: events.sort((a, b) => a.time - b.time), actionEnd };
};

export const clipHeldMotionOrders = (
  clip: MotionClip,
  rows: MiscHeldMotionRow[],
  metadata?: Record<string, unknown>,
) => {
  const { events, actionEnd } = readMotion(clip, metadata);
  return heldMotionOrders(events, rows, actionEnd);
};

// Start each pose from equipment state. Carry a previous override only if
// this clip explicitly releases it, or draws an already holstered item.
export const prepareHeldMotion = (
  clip: MotionClip,
  rows: MiscHeldMotionRow[],
  metadata: Record<string, unknown> | undefined,
  equipment: HeldMotionBaseline,
  previous?: HeldTransition,
) => {
  const { events, actionEnd } = readMotion(clip, metadata);
  const baseline = new Map(equipment);
  const inherited = new Set<string>();
  for (const event of events) {
    const name = event.parameter.toLowerCase();
    if (
      event.type.toLowerCase() === 'misc_off' &&
      previous?.temporary.has(name)
    )
      inherited.add(name);
  }
  const combat = heldMotionOrders(
    events.filter((event) => event.type.toLowerCase() === 'combat'),
    rows,
    null,
  );
  for (const [slot, state] of equipment) {
    const first = combat.find(
      (order) =>
        order.target === slot + 1 && (order.type === 3 || order.type === 4),
    );
    if (first?.type === 4 && previous?.stowed.has(slot))
      baseline.set(slot, { ...state, stowed: true });
  }
  const orders = heldMotionOrders(events, rows, actionEnd, baseline, inherited);
  const transitionAt = (time: number): HeldTransition => {
    const temporary = new Set(inherited);
    for (const event of events) {
      if (event.time > time) break;
      const name = event.parameter.toLowerCase(),
        type = event.type.toLowerCase();
      if (type === 'misc_on' || type === 'misc') temporary.add(name);
      if (type === 'misc_off') temporary.delete(name);
    }
    if (actionEnd != null && time >= actionEnd) temporary.clear();
    const stowed = new Set<number>();
    for (const [slot, state] of heldMotionStateAt(combat, time, baseline))
      if (state.stowed) stowed.add(slot);
    return { temporary, stowed };
  };
  return { orders, baseline, transitionAt, inherited: inherited.size > 0 };
};
