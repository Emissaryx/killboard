import type { PartLoaders } from './useLazyParts';

/** A part as it was kept, with when. */
export type KeptPart = { savedAt: number; value: unknown };

/** Where loaded parts are kept between visits. */
export type PartStore = {
  get: (key: string) => Promise<KeptPart | undefined>;
  set: (key: string, part: KeptPart) => Promise<void>;
};

/**
 * Change when what a part holds changes, so parts kept by an earlier
 * version of the page are not read as the new shape.
 */
const CACHE_VERSION = 2;

/** How long a kept part is shown before it is loaded again. */
export const KEEP_PARTS_MS = 12 * 60 * 60 * 1000;

const DATABASE = 'killboard-year-in-review';
const PARTS = 'parts';

/** Settles with the request's result, or rejects with its error. */
const settle = <T>(request: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    request.addEventListener('success', () => resolve(request.result));
    request.addEventListener('error', () =>
      reject(request.error ?? new Error('Failed')),
    );
  });

let database: Promise<IDBDatabase> | null = null;

const openDatabase = (): Promise<IDBDatabase> => {
  database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.addEventListener('upgradeneeded', () => {
      request.result.createObjectStore(PARTS);
    });
    request.addEventListener('success', () => resolve(request.result));
    request.addEventListener('error', () =>
      reject(request.error ?? new Error('The parts were not opened')),
    );
    // Another tab holds an older version open.
    request.addEventListener('blocked', () =>
      reject(new Error('The parts were not opened')),
    );
  }).catch((err: unknown) => {
    database = null;
    throw err;
  });
  return database;
};

/**
 * The browser's IndexedDB, which keeps the parts as they are, dates
 * included, and has room for a long year's scenarios. Reads nothing and
 * keeps nothing where it is not available, as in private windows of some
 * browsers.
 */
export const browserPartStore: PartStore = {
  get: async (key) => {
    if (typeof indexedDB === 'undefined') return undefined;
    try {
      const db = await openDatabase();
      const store = db.transaction(PARTS, 'readonly').objectStore(PARTS);
      return (await settle(store.get(key))) as KeptPart | undefined;
    } catch {
      return undefined;
    }
  },
  set: async (key, part) => {
    if (typeof indexedDB === 'undefined') return;
    try {
      const db = await openDatabase();
      const store = db.transaction(PARTS, 'readwrite').objectStore(PARTS);
      await settle(store.put(part, key));
    } catch {
      // Not kept: it loads again next time.
    }
  },
};

/**
 * Whether a part loaded in full: parts and their entries are null where
 * they failed or took too long, and those are better asked for again.
 */
const loadedInFull = (value: unknown): boolean =>
  value != null &&
  (!Array.isArray(value) || value.every((entry) => entry != null));

type KeepOptions<P> = {
  /** What the parts belong to: the book, its characters and year. */
  key: string;
  store?: PartStore;
  /** Further checks that a part loaded in full. */
  complete?: { [K in keyof P]?: (value: P[K]) => boolean };
  now?: () => number;
};

/**
 * The `loaders`, reading each part from `store` when it was kept there in
 * the last {@link KEEP_PARTS_MS}, and keeping each part loaded in full, so
 * the book opens again at once.
 */
export const keptLoaders = <P extends object>(
  loaders: PartLoaders<P>,
  {
    key,
    store = browserPartStore,
    complete = {},
    now = Date.now,
  }: KeepOptions<P>,
): PartLoaders<P> => {
  const kept = {} as PartLoaders<P>;
  for (const part of Object.keys(loaders) as (keyof P & string)[]) {
    const partKey = `v${CACHE_VERSION}:${key}:${part}`;
    const isComplete = complete[part];
    kept[part] = async (context) => {
      const known = await store.get(partKey);
      if (known && now() - known.savedAt < KEEP_PARTS_MS) {
        return known.value as P[typeof part];
      }
      const value = await loaders[part](context);
      if (loadedInFull(value) && (isComplete?.(value) ?? true)) {
        void store.set(partKey, { savedAt: now(), value });
      }
      return value;
    };
  }
  return kept;
};
