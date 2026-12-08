/**
 * The number of a numeric id, as the API gives ids (`ID`s, strings) and the
 * client's own data (model and zone indexes) keys them as numbers.
 */
export const idNumber = (id: string | number): number => Number(id);

/** {@link idNumber} of an id that may be missing. */
export const optionalIdNumber = (
  id: string | number | null | undefined,
): number | null => (id == null ? null : Number(id));
