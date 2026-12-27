"use client";
import { type PointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

type Side = "l" | "r";
type Pick = { side: Side; i: number };
type Props = { left: string[]; right: string[]; value: number[] | null; onChange: (v: number[]) => void; labelledBy: string; /** Finished: right, or the correct answer is shown. */ result?: "right" | "shown" };

/** Match the following: tap an item and then its partner, or drag a line between them. */
export function MatchBoard({ left, right, value, onChange, labelledBy, result }: Props) {
  const pairs = value ?? left.map(() => -1), locked = !!result;
  const board = useRef<HTMLDivElement>(null), items = useRef(new Map<string, HTMLButtonElement>());
  const [ends, setEnds] = useState<Record<string, [number, number]>>({});
  const [pick, setPick] = useState<Pick | null>(null);
  const [loose, setLoose] = useState<[number, number] | null>(null); // where a dragged line ends now
  const drag = useRef<{ x: number; y: number; from: Pick; on: boolean } | null>(null), dragged = useRef(false);

  // The dots at the inner edges of the cards. They move when the text wraps in another way.
  const measure = useCallback(() => {
    const next: Record<string, [number, number]> = {};
    for (const [k, e] of items.current) next[k] = [k[0] === "l" ? e.offsetLeft + e.offsetWidth : e.offsetLeft, e.offsetTop + e.offsetHeight / 2];
    setEnds(next);
  }, []);
  useLayoutEffect(measure, [measure]);
  useEffect(() => { const o = new ResizeObserver(measure); if (board.current) o.observe(board.current); return () => o.disconnect(); }, [measure]);

  function join(a: Pick, b: Pick) {
    const l = a.side === "l" ? a.i : b.i, r = a.side === "l" ? b.i : a.i;
    onChange(pairs.map((x, i) => (i === l ? r : x === r ? -1 : x)));
    setPick(null);
  }
  function tap(p: Pick) {
    if (dragged.current) { dragged.current = false; return; }
    if (locked) return;
    if (pick && pick.side !== p.side) join(pick, p);
    else setPick(pick?.i === p.i ? null : p);
  }
  function down(e: PointerEvent, from: Pick) { dragged.current = false; if (!locked && e.button === 0) drag.current = { x: e.clientX, y: e.clientY, from, on: false }; }
  function moveTo(e: PointerEvent<HTMLButtonElement>) {
    const g = drag.current;
    if (!g || !board.current) return;
    if (!g.on) {
      if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 8) return;
      g.on = true; e.currentTarget.setPointerCapture(e.pointerId); setPick(g.from);
    }
    const b = board.current.getBoundingClientRect();
    setLoose([e.clientX - b.left, e.clientY - b.top]);
  }
  function up(e: PointerEvent) {
    const g = drag.current; drag.current = null; setLoose(null);
    if (!g?.on) return;
    dragged.current = true; setTimeout(() => { dragged.current = false; });
    const to = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-mb]");
    const side = to?.dataset.mb?.[0] as Side | undefined;
    if (to && side && side !== g.from.side && board.current?.contains(to)) join(g.from, { side, i: Number(to.dataset.mb!.slice(1)) }); else setPick(null);
  }
  const drop = () => { drag.current = null; setLoose(null); setPick(null); };
  const curve = ([x, y]: [number, number], [x2, y2]: [number, number]) => { const m = (x2 - x) * 0.5; return `M${x} ${y}C${x + m} ${y} ${x2 - m} ${y2} ${x2} ${y2}`; };

  const card = (side: Side, i: number, text: string) => {
    const l = side === "l" ? i : pairs.indexOf(i), joined = side === "l" ? pairs[i] >= 0 : l >= 0;
    const partner = joined ? (side === "l" ? right[pairs[i]] : left[l]) : "";
    const on = pick?.side === side && pick.i === i;
    return (
      <button key={side + i} type="button" data-mb={side + i} ref={(e) => { if (e) items.current.set(side + i, e); else items.current.delete(side + i); }}
        className={`mb-card ${side === "l" ? "mb-left" : "mb-right"} ${joined ? `mb-c${l % 8} mb-joined` : ""} ${on ? "mb-on" : ""} ${pick && pick.side !== side ? "mb-open" : ""}`}
        aria-pressed={on} aria-disabled={locked} aria-label={`${text}${joined ? `, joined to ${partner}` : ""}`}
        onClick={() => tap({ side, i })} onPointerDown={(e) => down(e, { side, i })} onPointerMove={moveTo} onPointerUp={up} onPointerCancel={drop}>
        <span>{text}</span><i aria-hidden="true">{side === "l" ? i + 1 : joined ? l + 1 : ""}</i>
      </button>
    );
  };
  const done = pairs.filter((x) => x >= 0).length, from = pick && ends[pick.side + pick.i];
  return (
    <div className={`mb ${result === "right" ? "mb-won" : result ? "mb-shown" : ""}`}>
      {!locked && <p className="mb-help"><span aria-live="polite">{pick ? "Now tap its partner on the other side." : done === left.length ? "All joined. You can still change a line." : "Tap an item, then its partner. Or drag a line."}</span>
        {done > 0 && <button type="button" onClick={() => { setPick(null); onChange(left.map(() => -1)); }}><Icon name="trash" size={15} />Clear lines</button>}</p>}
      <div className="mb-board" ref={board} role="group" aria-labelledby={labelledBy}>
        <div className="mb-col">{left.map((t, i) => card("l", i, t))}</div>
        <div className="mb-col">{right.map((t, i) => card("r", i, t))}</div>
        <svg className="mb-lines" aria-hidden="true">
          {pairs.map((r, l) => r >= 0 && ends[`l${l}`] && ends[`r${r}`] && <path key={`${l}-${r}-${result ?? ""}`} className={`mb-line mb-c${l % 8}`} pathLength={1} style={{ animationDelay: result ? `${l * 0.12}s` : "0s" }} d={curve(ends[`l${l}`], ends[`r${r}`])} />)}
          {loose && from && <path className="mb-loose" d={`M${from[0]} ${from[1]}L${loose[0]} ${loose[1]}`} />}
        </svg>
      </div>
    </div>
  );
}
