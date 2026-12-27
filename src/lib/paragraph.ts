/** Printed lines of a book page: left, top, right, bottom in % of the full PDF page, and the text. */
export type Line = [left: number, top: number, right: number, bottom: number, text: string];
export type Pick = { page: number; lines: Line[] };

const FOOT = 91; // page number and running title
export const printed = (all: Line[]) => all.filter((l) => l[1] < FOOT && l[4].trim());
const sameColumn = (a: Line, b: Line) => (a[0] < 50.5) === (b[0] < 50.5) || (a[0] < 45 && a[2] > 56) || (b[0] < 45 && b[2] > 56);

/** The paragraph at a point of the page. A new one starts with an indent, a number, a gap or after a short last line. */
export function paragraphAt(all: Line[], x: number, y: number): Line[] {
  const far = (l: Line) => Math.max(l[0] - x, 0, x - l[2]) + 2 * Math.max(l[1] - y, 0, y - l[3]);
  const hit = printed(all).sort((a, b) => far(a) - far(b))[0];
  if (!hit || far(hit) > 6) return [];
  const list = printed(all).filter((l) => sameColumn(l, hit)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  const starts = (i: number) => {
    const p = list[i - 1], l = list[i];
    if (!p) return true;
    if (Math.abs(p[1] - l[1]) < 0.9) return false; // side by side on one line
    const next = list[i + 1], high = l[3] - l[1];
    return l[1] - p[3] > high * 0.3 || /^(\(?[0-9ivx]{1,4}[.)]|[a-z]\)|[•➢*-])\s/i.test(l[4]) || (!!next && l[0] - next[0] > 1.5 && Math.abs(next[0] - p[0]) < 1.5) || (l[0] - p[0] > 2 && p[2] < l[2] - 3) || (p[2] < l[2] - 6 && /[.?!:”]$/.test(p[4].trim()));
  };
  let a = list.indexOf(hit), b = a + 1;
  while (!starts(a)) a--;
  while (b < list.length && !starts(b)) b++;
  return list.slice(a, b);
}

/** Every line touched by a box drawn with the mouse. */
export function linesIn(all: Line[], [x1, y1, x2, y2]: [number, number, number, number]): Line[] {
  return printed(all).filter((l) => l[0] < x2 && l[2] > x1 && l[1] + 0.5 < y2 && l[3] - 0.5 > y1).sort((a, b) => Number(a[0] >= 50.5) - Number(b[0] >= 50.5) || a[1] - b[1] || a[0] - b[0]);
}
