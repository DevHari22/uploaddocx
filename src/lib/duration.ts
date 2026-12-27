export const minutes = (ms: number) => Math.floor(ms / 60_000);
/** "45 min" or "1 h 20 min". */
export function duration(ms: number) {
  const m = minutes(ms);
  if (m < 1 && ms > 0) return "Under 1 min";
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;
}
