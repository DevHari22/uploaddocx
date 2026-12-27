"use client";
import Link from "next/link";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { boxStyle, PAGE_RATIO } from "@/lib/crop";
import type { Box } from "@/lib/types";
import { Icon } from "./Icon";
import { PagePicker } from "./PagePicker";

export type Hotspot = { key: string; n: number; title: string; box: Box; /** Set when another lesson explains this part. */ href?: string };
type Props = {
  /** For selecting a passage of the page. */
  picker: Omit<ComponentProps<typeof PagePicker>, "page"> & { /** Shown until the student has selected something once. */ hint: boolean };
  pageBase: string; pageRange: [first: number, last: number]; page: number; box?: Box;
  /** Changes whenever the book should move to the marked part again. */
  focus: number;
  hotspots: Hotspot[]; activeKey?: string; home?: number;
  onPage: (n: number) => void; onHotspot: (key: string) => void; onHome: () => void;
};
const ZOOMS = [1, 1.35, 1.8, 2.4];

export function BookStage({ pageBase, pageRange: [firstPage, lastPage], page, box, focus, picker, hotspots, activeKey, home, onPage, onHotspot, onHome }: Props) {
  const view = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0);
  const [big, setBig] = useState(false);

  // Zoom 0 shows the whole page. On a phone that is too small to read, so one book column fills the width instead.
  const wide = !!box && box[2] > 45;
  useEffect(() => { if (matchMedia("(max-width:760px)").matches) setZoom(wide ? 0 : 2); }, [wide]);

  useEffect(() => {
    const v = view.current, sheet = v?.firstElementChild as HTMLElement | null;
    if (!v || !sheet) return;
    if (!box) { v.scrollTo({ top: 0, left: 0 }); return; }
    const s = boxStyle(box), pc = (x: string) => parseFloat(x) / 100;
    const w = sheet.offsetWidth, h = sheet.offsetHeight, bh = pc(s.height) * h, bw = pc(s.width) * w;
    const top = sheet.offsetTop + pc(s.top) * h - Math.max(28, (v.clientHeight - 64 - bh) / 2);
    const left = sheet.offsetLeft + pc(s.left) * w - (v.clientWidth - bw) / 2;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.scrollTo({ top, left, behavior: calm ? "auto" : "smooth" });
  }, [box, page, focus, zoom, big]);

  return (
    <section className={`stage ${big ? "tall" : ""}`} aria-label="Your book">
      <div className="stage-view" ref={view} tabIndex={0} aria-label={`Book page ${page}`}>
        <div className="sheet" style={{ "--ratio": PAGE_RATIO, "--zoom": ZOOMS[zoom] } as React.CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={page} src={`${pageBase}/${page}.webp`} alt={`Textbook page ${page}`} draggable={false} />
          {box && picker.pick?.page !== page && <span className="spot" style={boxStyle(box)} />}
          <PagePicker linesUrl={picker.linesUrl} pick={picker.pick} quiet={picker.quiet} busy={picker.busy} mic={picker.mic} onPick={picker.onPick} onAction={picker.onAction} page={page} />
          {hotspots.map((h) => {
            const s = boxStyle(h.box);
            const at = { left: s.left, top: `max(15px, ${s.top})` }; // never cut off at the top edge
            if (h.href) return <Link key={h.href} href={h.href} className="pin far" style={at} aria-label={`Explain: ${h.title} (another lesson)`} title={h.title}>{h.n}</Link>;
            return <button key={h.key} type="button" className={`pin ${h.key === activeKey ? "on" : ""}`} style={at} onClick={() => onHotspot(h.key)} aria-label={`Explain: ${h.title}`} title={h.title}>{h.n}</button>;
          })}
        </div>
      </div>
      {picker.hint && <p className="pick-hint">Select a paragraph to ask about it</p>}
      <div className="stage-bar">
        <button type="button" onClick={() => onPage(page - 1)} disabled={page <= firstPage} aria-label="Previous page"><Icon name="back" /></button>
        <span className="stage-page">Page {page}<small> of {lastPage}</small></span>
        <button type="button" onClick={() => onPage(page + 1)} disabled={page >= lastPage} aria-label="Next page"><Icon name="next" /></button>
        <i />
        <button type="button" onClick={() => setZoom((z) => z - 1)} disabled={zoom === 0} aria-label="Zoom out"><Icon name="minus" /></button>
        <button type="button" onClick={() => setZoom((z) => z + 1)} disabled={zoom === ZOOMS.length - 1} aria-label="Zoom in"><Icon name="plus" /></button>
        <button type="button" className="only-small" aria-pressed={big} onClick={() => setBig(!big)} aria-label={big ? "Make the book smaller" : "Make the book bigger"}><Icon name="expand" /></button>
      </div>
      {home !== undefined && home !== page && <button type="button" className="stage-home" onClick={onHome}>Back to page {home}</button>}
    </section>
  );
}
