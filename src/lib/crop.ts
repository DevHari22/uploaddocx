import type { Box } from "./types";

/** Must match CROP in scripts/render-pages.py: left, top, right, bottom in %. */
const PAGE_CROP = { left: 11, top: 8, right: 89, bottom: 94 };
/** Size of the rendered page images. */
export const PAGE_RATIO = 1490 / 2211;

/** Converts a box on the full PDF page to CSS percentages on the cropped image. */
export function boxStyle([x, y, w, h]: Box) {
  const cw = PAGE_CROP.right - PAGE_CROP.left;
  const ch = PAGE_CROP.bottom - PAGE_CROP.top;
  return {
    left: `${((x - PAGE_CROP.left) / cw) * 100}%`,
    top: `${((y - PAGE_CROP.top) / ch) * 100}%`,
    width: `${(w / cw) * 100}%`,
    height: `${(h / ch) * 100}%`,
  };
}

/** The other way round: a point of the cropped image (0 to 1) as % of the full PDF page. */
export const pagePoint = (x: number, y: number): [number, number] => [PAGE_CROP.left + x * (PAGE_CROP.right - PAGE_CROP.left), PAGE_CROP.top + y * (PAGE_CROP.bottom - PAGE_CROP.top)];
