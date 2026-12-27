export type Rounded = { kept: string; keptDigit: string; nextDigit: string; up: boolean; result: string };

/** Rounds the way the book does, on the digits as typed, so 1.005 to 2 places gives 1.01. */
export function roundOff(input: string, places: number): Rounded | null {
  const m = /^(-?)(\d{1,9})(?:\.(\d{0,9}))?$/.exec(input.trim());
  if (!m) return null;
  const [, sign, whole, frac = ""] = m;
  const digits = frac.padEnd(places + 1, "0");
  const keptDigits = whole + digits.slice(0, places);
  const nextDigit = digits[places];
  const up = Number(nextDigit) >= 5;
  const n = (BigInt(keptDigits) + (up ? 1n : 0n)).toString().padStart(places + 1, "0");
  const put = (d: string) => sign + (places ? `${d.slice(0, -places)}.${d.slice(-places)}` : d);
  return { kept: put(keptDigits), keptDigit: keptDigits.at(-1)!, nextDigit, up, result: put(n) };
}
