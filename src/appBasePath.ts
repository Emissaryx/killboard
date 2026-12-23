const KILLBOARD_MOUNT_PATH = '/killboard';

/** The Pages origin still serves the app at its own root. */
export const appBasePath = (pathname: string): string =>
  pathname === KILLBOARD_MOUNT_PATH ||
  pathname.startsWith(`${KILLBOARD_MOUNT_PATH}/`)
    ? KILLBOARD_MOUNT_PATH
    : '';
