export const formatNumber = (value: number): string =>
  new Intl.NumberFormat().format(Math.round(value));

export const formatCount = (value: number | null): string =>
  value == null ? '–' : formatNumber(value);

export const formatCompact = (value: number): string =>
  new Intl.NumberFormat(undefined, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);

export const percent = (part: number, whole: number): string =>
  whole > 0 ? `${Math.round((part / whole) * 100)}%` : '–';
