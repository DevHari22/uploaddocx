"use client";
import { useEffect, useRef, useState, type PointerEvent, type MouseEvent } from "react";
import { boxStyle, pagePoint } from "@/lib/crop";
import { type Line, linesIn, paragraphAt, type Pick } from "@/lib/paragraph";
import { Icon } from "./Icon";

export type PickAction = /** in Tanglish */ "explain" | "english" | "ask";
type Props = { linesUrl: string; page: number; pick: Pick | null; /** The buttons are not needed while the tutor talks about the passage. */ quiet: boolean; busy: boolean; mic: boolean; onPick: (p: Pick | null) => void; onAction: (a: PickAction) => void };
const MOST = 40;

/** Lets the student select text on the picture of a book page: a tap or click takes a paragraph, dragging the mouse takes every line it touches. */
export function PagePicker({ linesUrl, page, pick, quiet, busy, mic, onPick, onAction }: Props) {
  const [book, setBook] = useState<Record<string, Line[]>>({});
  const [drag, setDrag] = useState<Line[] | null>(null);
  const from = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
  useEffect(() => {
    let live = true;
    fetch(linesUrl).then((r) => (r.ok ? r.json() : {})).then((b) => { if (live) setBook(b); }).catch(() => { /* the page can still be read */ });
    return () => { live = false; };
  }, [linesUrl]);
  const lines = book[page] ?? [];
  const at = (e: PointerEvent | MouseEvent) => { const r = e.currentTarget.getBoundingClientRect(); return pagePoint((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };

  function down(e: PointerEvent<HTMLDivElement>) {
    from.current = null;
    if (e.pointerType !== "mouse" || e.button) return;
    const [x, y] = at(e);
    from.current = { x, y, px: e.clientX, py: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const f = from.current;
    if (!f || !e.buttons) return;
    if (!f.moved && Math.hypot(e.clientX - f.px, e.clientY - f.py) < 7) return;
    f.moved = true;
    const [x, y] = at(e);
    setDrag(linesIn(lines, [Math.min(f.x, x), Math.min(f.y, y), Math.max(f.x, x), Math.max(f.y, y)]).slice(0, MOST));
  }
  function click(e: MouseEvent<HTMLDivElement>) {
    const moved = from.current?.moved;
    from.current = null;
    const [x, y] = at(e), got = moved ? drag ?? [] : paragraphAt(lines, x, y).slice(0, MOST);
    setDrag(null);
    onPick(got.length ? { page, lines: got } : null);
  }

  const marked = drag ?? (pick?.page === page ? pick.lines : []);
  const top = Math.min(...marked.map((l) => l[1])), end = Math.max(...marked.map((l) => l[3]));
  const left = Math.min(...marked.map((l) => l[0])), right = Math.max(...marked.map((l) => l[2]));
  const s = marked.length ? boxStyle([left, top, right - left, end - top]) : null;
  const below = end < 80;
  return (
    <>
      <div className="picker" onPointerDown={down} onPointerMove={move} onPointerCancel={() => { from.current = null; setDrag(null); }} onClick={click}>
        {marked.map((l) => <i key={`${l[0]}-${l[1]}`} style={boxStyle([l[0] - 0.4, l[1] - 0.1, l[2] - l[0] + 0.8, l[3] - l[1] + 0.2])} />)}
      </div>
      {s && !drag && !quiet && (
        <div className="pick-bar" role="toolbar" aria-label="Selected text"
          style={{ left: `clamp(var(--half), calc(${s.left} + ${s.width} / 2), calc(100% - var(--half)))`, ...(below ? { top: `calc(${s.top} + ${s.height} + 8px)` } : { bottom: `calc(100% - ${s.top} + 8px)` }) }}>
          <button type="button" disabled={busy} onClick={() => onAction("explain")}>Explain</button>
          <button type="button" disabled={busy} onClick={() => onAction("english")}>In English</button>
          <button type="button" disabled={busy} onClick={() => onAction("ask")}><Icon name={mic ? "mic" : "chat"} size={17} />Ask</button>
          <button type="button" aria-label="Remove the selection" onClick={() => onPick(null)}><Icon name="close" size={16} /></button>
        </div>
      )}
    </>
  );
}
