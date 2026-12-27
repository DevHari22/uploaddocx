"""Render textbook pages to WebP for the reader, and save their text for the AI tutor.

Usage: python render-pages.py <book.pdf> <out-dir> <first-pdf-page> <last-pdf-page> <pdf-page-of-book-page-1> [<pages.json> <lines.json>]
Needs: pip install pymupdf pillow
The crop must match PAGE_CROP in src/lib/crop.ts.
"""
import json
import re
import sys
import pymupdf

CROP = (11, 8, 89, 94)  # left, top, right, bottom in % of the PDF page (cuts printer marks)

pdf, out, first, last, base = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:6])
doc = pymupdf.open(pdf)
text, lines = {}, {}
clean = lambda t: t.replace("\x07", "")  # a stray control character in some headings
for n in range(first, last + 1):
    page = doc[n - 1]
    w, h = page.rect.width, page.rect.height
    clip = pymupdf.Rect(w * CROP[0] / 100, h * CROP[1] / 100, w * CROP[2] / 100, h * CROP[3] / 100)
    page.get_pixmap(dpi=210, clip=clip).pil_save(f"{out}/{n - base + 1}.webp", quality=76)
    # Where each printed line is, in % of the PDF page: check-content.ts uses it to prove that every line is explained.
    lines[n - base + 1] = [
        [round(v, 1) for v in (l["bbox"][0] / w * 100, l["bbox"][1] / h * 100, l["bbox"][2] / w * 100, l["bbox"][3] / h * 100)] + [t]
        for b in page.get_text("dict", clip=clip)["blocks"] for l in b.get("lines", []) if (t := clean("".join(s["text"] for s in l["spans"])).strip())
    ]
    text[n - base + 1] = re.sub(r"\s*\n\s*", "\n", re.sub(r"[^\S\n]+", " ", clean(page.get_text(clip=clip)))).strip()
if len(sys.argv) > 6:
    with open(sys.argv[6], "w", encoding="utf-8") as f:
        json.dump(text, f, ensure_ascii=False, indent=1)
if len(sys.argv) > 7:
    with open(sys.argv[7], "w", encoding="utf-8") as f:
        f.write("{\n" + ",\n".join(f'"{k}": {json.dumps(v, ensure_ascii=False)}' for k, v in lines.items()) + "\n}\n")
print("pages", first - base + 1, "to", last - base + 1)
