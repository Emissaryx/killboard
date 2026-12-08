/**
 * The server renames a deleted, banned or renamed character to the first
 * letters of its name followed by eight hex digits of when it happened
 * (`Gko5EA990D5`). Player names are letters only, so the hex digits can't
 * be part of a real name.
 */
const RETIRED = /^(\p{L}+?)(?=[0-9A-F]*\d)[0-9A-F]{8}$/u;

/** A character's name as the year in review shows it, without that code. */
export const playerName = (name: string): string =>
  RETIRED.exec(name)?.[1] ?? name;
