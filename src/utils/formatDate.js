const formatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
});

/**
 * Format an ISO date string ("2026-05-14") for display ("May 14, 2026").
 * Returns the raw input when it cannot be parsed.
 */
export function formatDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? String(isoDate) : formatter.format(date);
}
